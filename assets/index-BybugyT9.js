(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rf="174",tr={ROTATE:0,DOLLY:1,PAN:2},Qa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pg=0,Ud=1,Rg=2,m0=1,Lg=2,oa=3,Go=0,po=1,yo=2,er=0,Tr=1,Sr=2,Nd=3,Fd=4,g0=5,Sa=100,Ig=101,Dg=102,zg=103,Ug=104,Ng=200,x0=201,Fg=202,Bg=203,hh=204,tc=205,Og=206,kg=207,Vg=208,Gg=209,Hg=210,Wg=211,Xg=212,Yg=213,qg=214,zu=0,Uu=1,Nu=2,pl=3,Fu=4,Bu=5,Ou=6,ku=7,v0=0,Zg=1,jg=2,nr=0,Kg=1,$g=2,Qg=3,_0=4,Jg=5,tx=6,ex=7,M0=300,ml=301,gl=302,Vu=303,Gu=304,vh=306,ba=1e3,Ys=1001,Hu=1002,qs=1003,nx=1004,wc=1005,Ps=1006,kh=1007,Ja=1008,Ko=1009,y0=1010,w0=1011,ec=1012,Lf=1013,ir=1014,ha=1015,Ml=1016,If=1017,Df=1018,xl=1020,S0=35902,b0=1021,E0=1022,Do=1023,T0=1024,A0=1025,Ar=1026,vl=1027,_h=1028,zf=1029,C0=1030,Uf=1031,Nf=1033,ih=33776,sh=33777,oh=33778,ah=33779,Wu=35840,Xu=35841,Yu=35842,qu=35843,Zu=36196,ju=37492,Ku=37496,$u=37808,Qu=37809,Ju=37810,tf=37811,ef=37812,nf=37813,sf=37814,of=37815,af=37816,rf=37817,lf=37818,cf=37819,hf=37820,uf=37821,rh=36492,ff=36494,df=36495,P0=36283,pf=36284,mf=36285,gf=36286,ix=3200,R0=3201,L0=0,I0=1,Io="",Vs="srgb",sr="srgb-linear",uh="linear",Xi="srgb",kr=7680,Bd=519,sx=512,ox=513,ax=514,D0=515,rx=516,lx=517,cx=518,hx=519,xf=35044,ra=35048,Od="300 es",Ea=2e3,fh=2001;class Cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const Js=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kd=1234567;const $l=Math.PI/180,nc=180/Math.PI;function Ca(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Js[i&255]+Js[i>>8&255]+Js[i>>16&255]+Js[i>>24&255]+"-"+Js[t&255]+Js[t>>8&255]+"-"+Js[t>>16&15|64]+Js[t>>24&255]+"-"+Js[e&63|128]+Js[e>>8&255]+"-"+Js[e>>16&255]+Js[e>>24&255]+Js[n&255]+Js[n>>8&255]+Js[n>>16&255]+Js[n>>24&255]).toLowerCase()}function Jn(i,t,e){return Math.max(t,Math.min(e,i))}function Ff(i,t){return(i%t+t)%t}function ux(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fx(i,t,e){return i!==t?(e-i)/(t-i):0}function Ql(i,t,e){return(1-e)*i+e*t}function dx(i,t,e,n){return Ql(i,t,1-Math.exp(-e*n))}function px(i,t=1){return t-Math.abs(Ff(i,t*2)-t)}function mx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gx(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xx(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vx(i,t){return i+Math.random()*(t-i)}function _x(i){return i*(.5-Math.random())}function Mx(i){i!==void 0&&(kd=i);let t=kd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yx(i){return i*$l}function wx(i){return i*nc}function Sx(i){return(i&i-1)===0&&i!==0}function bx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ex(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tx(i,t,e,n,s){const o=Math.cos,a=Math.sin,r=o(e/2),l=a(e/2),c=o((t+n)/2),h=a((t+n)/2),d=o((t-n)/2),p=a((t-n)/2),x=o((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(r*h,l*d,l*p,r*c);break;case"YZY":i.set(l*p,r*h,l*d,r*c);break;case"ZXZ":i.set(l*d,l*p,r*h,r*c);break;case"XZX":i.set(r*h,l*v,l*x,r*c);break;case"YXY":i.set(l*x,r*h,l*v,r*c);break;case"ZYZ":i.set(l*v,l*x,r*h,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const he={DEG2RAD:$l,RAD2DEG:nc,generateUUID:Ca,clamp:Jn,euclideanModulo:Ff,mapLinear:ux,inverseLerp:fx,lerp:Ql,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:vx,randFloatSpread:_x,seededRandom:Mx,degToRad:yx,radToDeg:wx,isPowerOfTwo:Sx,ceilPowerOfTwo:bx,floorPowerOfTwo:Ex,setQuaternionFromProperEuler:Tx,normalize:Ui,denormalize:jo};class un{constructor(t=0,e=0){un.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jn(this.x,t.x,e.x),this.y=Jn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jn(this.x,t,e),this.y=Jn(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*s+t.x,this.y=o*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jn{constructor(t,e,n,s,o,a,r,l,c){jn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c)}set(t,e,n,s,o,a,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],x=n[5],v=n[8],_=s[0],f=s[3],m=s[6],E=s[1],C=s[4],y=s[7],P=s[2],I=s[5],U=s[8];return o[0]=a*_+r*E+l*P,o[3]=a*f+r*C+l*I,o[6]=a*m+r*y+l*U,o[1]=c*_+h*E+d*P,o[4]=c*f+h*C+d*I,o[7]=c*m+h*y+d*U,o[2]=p*_+x*E+v*P,o[5]=p*f+x*C+v*I,o[8]=p*m+x*y+v*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*r*c-n*o*h+n*r*l+s*o*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*a-r*c,p=r*l-h*o,x=c*o-a*l,v=e*d+n*p+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(r*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*o-r*e)*_,t[6]=x*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-s*c,s*l,-s*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vh=new jn;function z0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ic(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ax(){const i=ic("canvas");return i.style.display="block",i}const Vd={};function yr(i){i in Vd||(Vd[i]=!0,console.warn(i))}function Cx(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Px(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rx(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Gd=new jn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new jn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lx(){const i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Xi&&(s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xi&&(s.r=fl(s.r),s.g=fl(s.g),s.b=fl(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Io?uh:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:uh,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vs},outputColorSpaceConfig:{drawingBufferColorSpace:Vs}},[Vs]:{primaries:t,whitePoint:n,transfer:Xi,toXYZ:Gd,fromXYZ:Hd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vs}}}),i}const Ei=Lx();function Pa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class Ix{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vr===void 0&&(Vr=ic("canvas")),Vr.width=t.width,Vr.height=t.height;const n=Vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ic("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Pa(o[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pa(e[n]/255)*255):e[n]=Pa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dx=0;class Bf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Ca(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Gh(s[a].image)):o.push(Gh(s[a]))}else o=Gh(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ix.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zx=0;class Zs extends Cr{constructor(t=Zs.DEFAULT_IMAGE,e=Zs.DEFAULT_MAPPING,n=Ys,s=Ys,o=Ps,a=Ja,r=Do,l=Ko,c=Zs.DEFAULT_ANISOTROPY,h=Io){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ca(),this.name="",this.source=new Bf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new un(0,0),this.repeat=new un(1,1),this.center=new un(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==M0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Ys:t.x=t.x<0?0:1;break;case Hu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Ys:t.y=t.y<0?0:1;break;case Hu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zs.DEFAULT_IMAGE=null;Zs.DEFAULT_MAPPING=M0;Zs.DEFAULT_ANISOTROPY=1;class Fi{constructor(t=0,e=0,n=0,s=1){Fi.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],x=l[5],v=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(v+f)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(c+1)/2,y=(x+1)/2,P=(m+1)/2,I=(h+p)/4,U=(d+_)/4,D=(v+f)/4;return C>y&&C>P?C<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(C),s=I/n,o=U/n):y>P?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=I/s,o=D/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=U/o,s=D/o),this.set(n,s,o,e),this}let E=Math.sqrt((f-v)*(f-v)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(f-v)/E,this.y=(d-_)/E,this.z=(p-h)/E,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jn(this.x,t.x,e.x),this.y=Jn(this.y,t.y,e.y),this.z=Jn(this.z,t.z,e.z),this.w=Jn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jn(this.x,t,e),this.y=Jn(this.y,t,e),this.z=Jn(this.z,t,e),this.w=Jn(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ux extends Cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fi(0,0,t,e),this.scissorTest=!1,this.viewport=new Fi(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ps,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Zs(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ra extends Ux{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class U0 extends Zs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qs,this.minFilter=qs,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nx extends Zs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qs,this.minFilter=qs,this.wrapR=Ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,a,r){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const p=o[a+0],x=o[a+1],v=o[a+2],_=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=x,t[e+2]=v,t[e+3]=_;return}if(d!==_||l!==p||c!==x||h!==v){let f=1-r;const m=l*p+c*x+h*v+d*_,E=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const P=Math.sqrt(C),I=Math.atan2(P,m*E);f=Math.sin(f*I)/P,r=Math.sin(r*I)/P}const y=r*E;if(l=l*f+p*y,c=c*f+x*y,h=h*f+v*y,d=d*f+_*y,f===1-r){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,a){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[a],p=o[a+1],x=o[a+2],v=o[a+3];return t[e]=r*v+h*d+l*x-c*p,t[e+1]=l*v+h*p+c*d-r*x,t[e+2]=c*v+h*x+r*p-l*d,t[e+3]=h*v-r*d-l*p-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),d=r(o/2),p=l(n/2),x=l(s/2),v=l(o/2);switch(a){case"XYZ":this._x=p*h*d+c*x*v,this._y=c*x*d-p*h*v,this._z=c*h*v+p*x*d,this._w=c*h*d-p*x*v;break;case"YXZ":this._x=p*h*d+c*x*v,this._y=c*x*d-p*h*v,this._z=c*h*v-p*x*d,this._w=c*h*d+p*x*v;break;case"ZXY":this._x=p*h*d-c*x*v,this._y=c*x*d+p*h*v,this._z=c*h*v+p*x*d,this._w=c*h*d-p*x*v;break;case"ZYX":this._x=p*h*d-c*x*v,this._y=c*x*d+p*h*v,this._z=c*h*v-p*x*d,this._w=c*h*d+p*x*v;break;case"YZX":this._x=p*h*d+c*x*v,this._y=c*x*d+p*h*v,this._z=c*h*v-p*x*d,this._w=c*h*d-p*x*v;break;case"XZY":this._x=p*h*d-c*x*v,this._y=c*x*d-p*h*v,this._z=c*h*v+p*x*d,this._w=c*h*d+p*x*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+r+d;if(p>0){const x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(o-c)*x,this._z=(a-s)*x}else if(n>r&&n>d){const x=2*Math.sqrt(1+n-r-d);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+c)/x}else if(r>d){const x=2*Math.sqrt(1+r-n-d);this._w=(o-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{const x=2*Math.sqrt(1+d-n-r);this._w=(a-s)/x,this._x=(o+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*r+s*c-o*l,this._y=s*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-s*r,this._w=a*h-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+s*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const x=1-e;return this._w=x*a+e*this._w,this._x=x*n+e*this._x,this._y=x*s+e*this._y,this._z=x*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(t=0,e=0,n=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*s-r*n),h=2*(r*e-o*s),d=2*(o*n-a*e);return this.x=e+l*c+a*d-r*h,this.y=n+l*h+r*c-o*d,this.z=s+l*d+o*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jn(this.x,t.x,e.x),this.y=Jn(this.y,t.y,e.y),this.z=Jn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jn(this.x,t,e),this.y=Jn(this.y,t,e),this.z=Jn(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hh=new S,Wd=new Zi;class Ho{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yo.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yo.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yo.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,Yo):Yo.fromBufferAttribute(o,a),Yo.applyMatrix4(t.matrixWorld),this.expandByPoint(Yo);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yo),Yo.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ul),bc.subVectors(this.max,Ul),Gr.subVectors(t.a,Ul),Hr.subVectors(t.b,Ul),Wr.subVectors(t.c,Ul),Va.subVectors(Hr,Gr),Ga.subVectors(Wr,Hr),hr.subVectors(Gr,Wr);let e=[0,-Va.z,Va.y,0,-Ga.z,Ga.y,0,-hr.z,hr.y,Va.z,0,-Va.x,Ga.z,0,-Ga.x,hr.z,0,-hr.x,-Va.y,Va.x,0,-Ga.y,Ga.x,0,-hr.y,hr.x,0];return!Wh(e,Gr,Hr,Wr,bc)||(e=[1,0,0,0,1,0,0,0,1],!Wh(e,Gr,Hr,Wr,bc))?!1:(Ec.crossVectors(Va,Ga),e=[Ec.x,Ec.y,Ec.z],Wh(e,Gr,Hr,Wr,bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yo).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yo).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xa=[new S,new S,new S,new S,new S,new S,new S,new S],Yo=new S,Sc=new Ho,Gr=new S,Hr=new S,Wr=new S,Va=new S,Ga=new S,hr=new S,Ul=new S,bc=new S,Ec=new S,ur=new S;function Wh(i,t,e,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){ur.fromArray(i,o);const r=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Fx=new Ho,Nl=new S,Xh=new S;class $o{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fx.setFromPoints(t).getCenter(n);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nl.subVectors(t,this.center);const e=Nl.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nl.copy(t.center).add(Xh)),this.expandByPoint(Nl.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new S,Yh=new S,Tc=new S,Ha=new S,qh=new S,Ac=new S,Zh=new S;class Mh{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,va)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=va.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(va.copy(this.origin).addScaledVector(this.direction,e),va.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yh.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(Yh);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Tc),r=Ha.dot(this.direction),l=-Ha.dot(Tc),c=Ha.lengthSq(),h=Math.abs(1-a*a);let d,p,x,v;if(h>0)if(d=a*l-r,p=a*r-l,v=o*h,d>=0)if(p>=-v)if(p<=v){const _=1/h;d*=_,p*=_,x=d*(d+a*p+2*r)+p*(a*d+p+2*l)+c}else p=o,d=Math.max(0,-(a*p+r)),x=-d*d+p*(p+2*l)+c;else p=-o,d=Math.max(0,-(a*p+r)),x=-d*d+p*(p+2*l)+c;else p<=-v?(d=Math.max(0,-(-a*o+r)),p=d>0?-o:Math.min(Math.max(-o,-l),o),x=-d*d+p*(p+2*l)+c):p<=v?(d=0,p=Math.min(Math.max(-o,-l),o),x=p*(p+2*l)+c):(d=Math.max(0,-(a*o+r)),p=d>0?o:Math.min(Math.max(-o,-l),o),x=-d*d+p*(p+2*l)+c);else p=a>0?-o:o,d=Math.max(0,-(a*p+r)),x=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yh).addScaledVector(Tc,p),x}intersectSphere(t,e){va.subVectors(t.center,this.origin);const n=va.dot(this.direction),s=va.dot(va)-n*n,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(o=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),d>=0?(r=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,va)!==null}intersectTriangle(t,e,n,s,o){qh.subVectors(e,t),Ac.subVectors(n,t),Zh.crossVectors(qh,Ac);let a=this.direction.dot(Zh),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Ha.subVectors(this.origin,t);const l=r*this.direction.dot(Ac.crossVectors(Ha,Ac));if(l<0)return null;const c=r*this.direction.dot(qh.cross(Ha));if(c<0||l+c>a)return null;const h=-r*Ha.dot(Zh);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dn{constructor(t,e,n,s,o,a,r,l,c,h,d,p,x,v,_,f){Dn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,a,r,l,c,h,d,p,x,v,_,f)}set(t,e,n,s,o,a,r,l,c,h,d,p,x,v,_,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=x,m[7]=v,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dn().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),o=1/Xr.setFromMatrixColumn(t,1).length(),a=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=a*h,x=a*d,v=r*h,_=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=x+v*c,e[5]=p-_*c,e[9]=-r*l,e[2]=_-p*c,e[6]=v+x*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,x=l*d,v=c*h,_=c*d;e[0]=p+_*r,e[4]=v*r-x,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=x*r-v,e[6]=_+p*r,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,x=l*d,v=c*h,_=c*d;e[0]=p-_*r,e[4]=-a*d,e[8]=v+x*r,e[1]=x+v*r,e[5]=a*h,e[9]=_-p*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,x=a*d,v=r*h,_=r*d;e[0]=l*h,e[4]=v*c-x,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=x*c-v,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,x=a*c,v=r*l,_=r*c;e[0]=l*h,e[4]=_-p*d,e[8]=v*d+x,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-c*h,e[6]=x*d+v,e[10]=p-_*d}else if(t.order==="XZY"){const p=a*l,x=a*c,v=r*l,_=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+_,e[5]=a*h,e[9]=x*d-v,e[2]=v*d-x,e[6]=r*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bx,t,Ox)}lookAt(t,e,n){const s=this.elements;return Po.subVectors(t,e),Po.lengthSq()===0&&(Po.z=1),Po.normalize(),Wa.crossVectors(n,Po),Wa.lengthSq()===0&&(Math.abs(n.z)===1?Po.x+=1e-4:Po.z+=1e-4,Po.normalize(),Wa.crossVectors(n,Po)),Wa.normalize(),Cc.crossVectors(Po,Wa),s[0]=Wa.x,s[4]=Cc.x,s[8]=Po.x,s[1]=Wa.y,s[5]=Cc.y,s[9]=Po.y,s[2]=Wa.z,s[6]=Cc.z,s[10]=Po.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],x=n[13],v=n[2],_=n[6],f=n[10],m=n[14],E=n[3],C=n[7],y=n[11],P=n[15],I=s[0],U=s[4],D=s[8],b=s[12],w=s[1],L=s[5],G=s[9],Y=s[13],X=s[2],$=s[6],q=s[10],rt=s[14],k=s[3],R=s[7],N=s[11],H=s[15];return o[0]=a*I+r*w+l*X+c*k,o[4]=a*U+r*L+l*$+c*R,o[8]=a*D+r*G+l*q+c*N,o[12]=a*b+r*Y+l*rt+c*H,o[1]=h*I+d*w+p*X+x*k,o[5]=h*U+d*L+p*$+x*R,o[9]=h*D+d*G+p*q+x*N,o[13]=h*b+d*Y+p*rt+x*H,o[2]=v*I+_*w+f*X+m*k,o[6]=v*U+_*L+f*$+m*R,o[10]=v*D+_*G+f*q+m*N,o[14]=v*b+_*Y+f*rt+m*H,o[3]=E*I+C*w+y*X+P*k,o[7]=E*U+C*L+y*$+P*R,o[11]=E*D+C*G+y*q+P*N,o[15]=E*b+C*Y+y*rt+P*H,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],x=t[14],v=t[3],_=t[7],f=t[11],m=t[15];return v*(+o*l*d-s*c*d-o*r*p+n*c*p+s*r*x-n*l*x)+_*(+e*l*x-e*c*p+o*a*p-s*a*x+s*c*h-o*l*h)+f*(+e*c*d-e*r*x-o*a*d+n*a*x+o*r*h-n*c*h)+m*(-s*r*h-e*l*d+e*r*p+s*a*d-n*a*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],_=t[13],f=t[14],m=t[15],E=d*f*c-_*p*c+_*l*x-r*f*x-d*l*m+r*p*m,C=v*p*c-h*f*c-v*l*x+a*f*x+h*l*m-a*p*m,y=h*_*c-v*d*c+v*r*x-a*_*x-h*r*m+a*d*m,P=v*d*l-h*_*l-v*r*p+a*_*p+h*r*f-a*d*f,I=e*E+n*C+s*y+o*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return t[0]=E*U,t[1]=(_*p*o-d*f*o-_*s*x+n*f*x+d*s*m-n*p*m)*U,t[2]=(r*f*o-_*l*o+_*s*c-n*f*c-r*s*m+n*l*m)*U,t[3]=(d*l*o-r*p*o-d*s*c+n*p*c+r*s*x-n*l*x)*U,t[4]=C*U,t[5]=(h*f*o-v*p*o+v*s*x-e*f*x-h*s*m+e*p*m)*U,t[6]=(v*l*o-a*f*o-v*s*c+e*f*c+a*s*m-e*l*m)*U,t[7]=(a*p*o-h*l*o+h*s*c-e*p*c-a*s*x+e*l*x)*U,t[8]=y*U,t[9]=(v*d*o-h*_*o-v*n*x+e*_*x+h*n*m-e*d*m)*U,t[10]=(a*_*o-v*r*o+v*n*c-e*_*c-a*n*m+e*r*m)*U,t[11]=(h*r*o-a*d*o-h*n*c+e*d*c+a*n*x-e*r*x)*U,t[12]=P*U,t[13]=(h*_*s-v*d*s+v*n*p-e*_*p-h*n*f+e*d*f)*U,t[14]=(v*r*s-a*_*s-v*n*l+e*_*l+a*n*f-e*r*f)*U,t[15]=(a*d*s-h*r*s+h*n*l-e*d*l-a*n*p+e*r*p)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*a,0,c*l-s*r,h*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,a){return this.set(1,n,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,h=a+a,d=r+r,p=o*c,x=o*h,v=o*d,_=a*h,f=a*d,m=r*d,E=l*c,C=l*h,y=l*d,P=n.x,I=n.y,U=n.z;return s[0]=(1-(_+m))*P,s[1]=(x+y)*P,s[2]=(v-C)*P,s[3]=0,s[4]=(x-y)*I,s[5]=(1-(p+m))*I,s[6]=(f+E)*I,s[7]=0,s[8]=(v+C)*U,s[9]=(f-E)*U,s[10]=(1-(p+_))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Xr.set(s[0],s[1],s[2]).length();const a=Xr.set(s[4],s[5],s[6]).length(),r=Xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],qo.copy(this);const c=1/o,h=1/a,d=1/r;return qo.elements[0]*=c,qo.elements[1]*=c,qo.elements[2]*=c,qo.elements[4]*=h,qo.elements[5]*=h,qo.elements[6]*=h,qo.elements[8]*=d,qo.elements[9]*=d,qo.elements[10]*=d,e.setFromRotationMatrix(qo),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,s,o,a,r=Ea){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let x,v;if(r===Ea)x=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(r===fh)x=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,a,r=Ea){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-o),p=(e+t)*c,x=(n+s)*h;let v,_;if(r===Ea)v=(a+o)*d,_=-2*d;else if(r===fh)v=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xr=new S,qo=new Dn,Bx=new S(0,0,0),Ox=new S(1,1,1),Wa=new S,Cc=new S,Po=new S,Xd=new Dn,Yd=new Zi;class no{constructor(t=0,e=0,n=0,s=no.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Jn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Jn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Jn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,x));break;case"XZY":this._z=Math.asin(-Jn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}no.DEFAULT_ORDER="XYZ";class Of{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kx=0;const qd=new S,Yr=new Zi,_a=new Dn,Pc=new S,Fl=new S,Vx=new S,Gx=new Zi,Zd=new S(1,0,0),jd=new S(0,1,0),Kd=new S(0,0,1),$d={type:"added"},Hx={type:"removed"},qr={type:"childadded",child:null},jh={type:"childremoved",child:null};class ps extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ps.DEFAULT_UP.clone();const t=new S,e=new no,n=new Zi,s=new S(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dn},normalMatrix:{value:new jn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=ps.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ps.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return qd.copy(t).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pc.copy(t):Pc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(Fl,Pc,this.up):_a.lookAt(Pc,Fl,this.up),this.quaternion.setFromRotationMatrix(_a),s&&(_a.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(_a),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),qr.child=t,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hx),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_a.multiply(t.parent.matrixWorld)),t.applyMatrix4(_a),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,t,Vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,Gx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));s.material=r}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),x=a(t.animations),v=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ps.DEFAULT_UP=new S(0,1,0);ps.DEFAULT_MATRIX_AUTO_UPDATE=!0;ps.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zo=new S,Ma=new S,Kh=new S,ya=new S,Zr=new S,jr=new S,Qd=new S,$h=new S,Qh=new S,Jh=new S,tu=new Fi,eu=new Fi,nu=new Fi;class ko{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zo.subVectors(t,e),s.cross(Zo);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Zo.subVectors(s,e),Ma.subVectors(n,e),Kh.subVectors(t,e);const a=Zo.dot(Zo),r=Zo.dot(Ma),l=Zo.dot(Kh),c=Ma.dot(Ma),h=Ma.dot(Kh),d=a*c-r*r;if(d===0)return o.set(0,0,0),null;const p=1/d,x=(c*l-r*h)*p,v=(a*h-r*l)*p;return o.set(1-x-v,v,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(t,e,n,s,o,a,r,l){return this.getBarycoord(t,e,n,s,ya)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ya.x),l.addScaledVector(a,ya.y),l.addScaledVector(r,ya.z),l)}static getInterpolatedAttribute(t,e,n,s,o,a){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tu,o.x),a.addScaledVector(eu,o.y),a.addScaledVector(nu,o.z),a}static isFrontFacing(t,e,n,s){return Zo.subVectors(n,e),Ma.subVectors(t,e),Zo.cross(Ma).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zo.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Zo.cross(Ma).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ko.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ko.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ko.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ko.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ko.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let a,r;Zr.subVectors(s,n),jr.subVectors(o,n),$h.subVectors(t,n);const l=Zr.dot($h),c=jr.dot($h);if(l<=0&&c<=0)return e.copy(n);Qh.subVectors(t,s);const h=Zr.dot(Qh),d=jr.dot(Qh);if(h>=0&&d<=h)return e.copy(s);const p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Zr,a);Jh.subVectors(t,o);const x=Zr.dot(Jh),v=jr.dot(Jh);if(v>=0&&x<=v)return e.copy(o);const _=x*c-l*v;if(_<=0&&c>=0&&v<=0)return r=c/(c-v),e.copy(n).addScaledVector(jr,r);const f=h*v-x*d;if(f<=0&&d-h>=0&&x-v>=0)return Qd.subVectors(o,s),r=(d-h)/(d-h+(x-v)),e.copy(s).addScaledVector(Qd,r);const m=1/(f+_+p);return a=_*m,r=p*m,e.copy(n).addScaledVector(Zr,a).addScaledVector(jr,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function iu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vs){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ei.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ei.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ei.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ei.workingColorSpace){if(t=Ff(t,1),e=Jn(e,0,1),n=Jn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=iu(a,o,t+1/3),this.g=iu(a,o,t),this.b=iu(a,o,t-1/3)}return Ei.toWorkingColorSpace(this,s),this}setStyle(t,e=Vs){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vs){const n=N0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=fl(t.r),this.g=fl(t.g),this.b=fl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vs){return Ei.fromWorkingColorSpace(to.copy(this),t),Math.round(Jn(to.r*255,0,255))*65536+Math.round(Jn(to.g*255,0,255))*256+Math.round(Jn(to.b*255,0,255))}getHexString(t=Vs){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ei.workingColorSpace){Ei.fromWorkingColorSpace(to.copy(this),e);const n=to.r,s=to.g,o=to.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const d=a-r;switch(c=h<=.5?d/(a+r):d/(2-a-r),a){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ei.workingColorSpace){return Ei.fromWorkingColorSpace(to.copy(this),e),t.r=to.r,t.g=to.g,t.b=to.b,t}getStyle(t=Vs){Ei.fromWorkingColorSpace(to.copy(this),t);const e=to.r,n=to.g,s=to.b;return t!==Vs?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xa),this.setHSL(Xa.h+t,Xa.s+e,Xa.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xa),t.getHSL(Rc);const n=Ql(Xa.h,Rc.h,e),s=Ql(Xa.s,Rc.s,e),o=Ql(Xa.l,Rc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const to=new Ut;Ut.NAMES=N0;let Wx=0;class or extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Tr,this.side=Go,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=tc,this.blendEquation=Sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Go&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hh&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==Sa&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ca extends or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new no,this.combine=v0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ys=new S,Lc=new un;let Xx=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=ha,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lc.fromBufferAttribute(this,e),Lc.applyMatrix3(t),this.setXY(e,Lc.x,Lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.applyMatrix3(t),this.setXYZ(e,ys.x,ys.y,ys.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.applyMatrix4(t),this.setXYZ(e,ys.x,ys.y,ys.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.applyNormalMatrix(t),this.setXYZ(e,ys.x,ys.y,ys.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ys.fromBufferAttribute(this,e),ys.transformDirection(t),this.setXYZ(e,ys.x,ys.y,ys.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ui(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array),o=Ui(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xf&&(t.usage=this.usage),t}}class F0 extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class B0 extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xi extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yx=0;const Fo=new Dn,su=new ps,Kr=new S,Ro=new Ho,Bl=new Ho,Bs=new S;class li extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?B0:F0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jn().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fo.makeRotationFromQuaternion(t),this.applyMatrix4(Fo),this}rotateX(t){return Fo.makeRotationX(t),this.applyMatrix4(Fo),this}rotateY(t){return Fo.makeRotationY(t),this.applyMatrix4(Fo),this}rotateZ(t){return Fo.makeRotationZ(t),this.applyMatrix4(Fo),this}translate(t,e,n){return Fo.makeTranslation(t,e,n),this.applyMatrix4(Fo),this}scale(t,e,n){return Fo.makeScale(t,e,n),this.applyMatrix4(Fo),this}lookAt(t){return su.lookAt(t),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xi(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ho);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ro.setFromBufferAttribute(o),this.morphTargetsRelative?(Bs.addVectors(this.boundingBox.min,Ro.min),this.boundingBox.expandByPoint(Bs),Bs.addVectors(this.boundingBox.max,Ro.max),this.boundingBox.expandByPoint(Bs)):(this.boundingBox.expandByPoint(Ro.min),this.boundingBox.expandByPoint(Ro.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){const n=this.boundingSphere.center;if(Ro.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Bl.setFromBufferAttribute(r),this.morphTargetsRelative?(Bs.addVectors(Ro.min,Bl.min),Ro.expandByPoint(Bs),Bs.addVectors(Ro.max,Bl.max),Ro.expandByPoint(Bs)):(Ro.expandByPoint(Bl.min),Ro.expandByPoint(Bl.max))}Ro.getCenter(n);let s=0;for(let o=0,a=t.count;o<a;o++)Bs.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Bs));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Bs.fromBufferAttribute(r,c),l&&(Kr.fromBufferAttribute(t,c),Bs.add(Kr)),s=Math.max(s,n.distanceToSquared(Bs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let D=0;D<n.count;D++)r[D]=new S,l[D]=new S;const c=new S,h=new S,d=new S,p=new un,x=new un,v=new un,_=new S,f=new S;function m(D,b,w){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,w),p.fromBufferAttribute(o,D),x.fromBufferAttribute(o,b),v.fromBufferAttribute(o,w),h.sub(c),d.sub(c),x.sub(p),v.sub(p);const L=1/(x.x*v.y-v.x*x.y);isFinite(L)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(L),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(L),r[D].add(_),r[b].add(_),r[w].add(_),l[D].add(f),l[b].add(f),l[w].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,b=E.length;D<b;++D){const w=E[D],L=w.start,G=w.count;for(let Y=L,X=L+G;Y<X;Y+=3)m(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const C=new S,y=new S,P=new S,I=new S;function U(D){P.fromBufferAttribute(s,D),I.copy(P);const b=r[D];C.copy(b),C.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(I,b);const L=y.dot(l[D])<0?-1:1;a.setXYZW(D,C.x,C.y,C.z,L)}for(let D=0,b=E.length;D<b;++D){const w=E[D],L=w.start,G=w.count;for(let Y=L,X=L+G;Y<X;Y+=3)U(t.getX(Y+0)),U(t.getX(Y+1)),U(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);const s=new S,o=new S,a=new S,r=new S,l=new S,c=new S,h=new S,d=new S;if(t)for(let p=0,x=t.count;p<x;p+=3){const v=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,o),d.subVectors(s,o),h.cross(d),r.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),r.add(h),l.add(h),c.add(h),n.setXYZ(v,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,o),d.subVectors(s,o),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bs.fromBufferAttribute(t,e),Bs.normalize(),t.setXYZ(e,Bs.x,Bs.y,Bs.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,p=new c.constructor(l.length*h);let x=0,v=0;for(let _=0,f=l.length;_<f;_++){r.isInterleavedBufferAttribute?x=l[_]*r.data.stride+r.offset:x=l[_]*h;for(let m=0;m<h;m++)p[v++]=c[x++]}return new $e(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new li,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let h=0,d=c.length;h<d;h++){const p=c[h],x=t(p,n);l.push(x)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){const x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let p=0,x=d.length;p<x;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jd=new Dn,fr=new Mh,Ic=new $o,tp=new S,Dc=new S,zc=new S,Uc=new S,ou=new S,Nc=new S,ep=new S,Fc=new S;class en extends ps{constructor(t=new li,e=new ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(o&&r){Nc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=r[l],d=o[l];h!==0&&(ou.fromBufferAttribute(d,t),a?Nc.addScaledVector(ou,h):Nc.addScaledVector(ou.sub(e),h))}e.add(Nc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(o),fr.copy(t.ray).recast(t.near),!(Ic.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ic,tp)===null||fr.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&(Jd.copy(o).invert(),fr.copy(t.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,p=o.groups,x=o.drawRange;if(r!==null)if(Array.isArray(a))for(let v=0,_=p.length;v<_;v++){const f=p[v],m=a[f.materialIndex],E=Math.max(f.start,x.start),C=Math.min(r.count,Math.min(f.start+f.count,x.start+x.count));for(let y=E,P=C;y<P;y+=3){const I=r.getX(y),U=r.getX(y+1),D=r.getX(y+2);s=Bc(this,m,t,n,c,h,d,I,U,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const v=Math.max(0,x.start),_=Math.min(r.count,x.start+x.count);for(let f=v,m=_;f<m;f+=3){const E=r.getX(f),C=r.getX(f+1),y=r.getX(f+2);s=Bc(this,a,t,n,c,h,d,E,C,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=p.length;v<_;v++){const f=p[v],m=a[f.materialIndex],E=Math.max(f.start,x.start),C=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let y=E,P=C;y<P;y+=3){const I=y,U=y+1,D=y+2;s=Bc(this,m,t,n,c,h,d,I,U,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const v=Math.max(0,x.start),_=Math.min(l.count,x.start+x.count);for(let f=v,m=_;f<m;f+=3){const E=f,C=f+1,y=f+2;s=Bc(this,a,t,n,c,h,d,E,C,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function qx(i,t,e,n,s,o,a,r){let l;if(t.side===po?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,t.side===Go,r),l===null)return null;Fc.copy(r),Fc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fc);return c<e.near||c>e.far?null:{distance:c,point:Fc.clone(),object:i}}function Bc(i,t,e,n,s,o,a,r,l,c){i.getVertexPosition(r,Dc),i.getVertexPosition(l,zc),i.getVertexPosition(c,Uc);const h=qx(i,t,e,n,Dc,zc,Uc,ep);if(h){const d=new S;ko.getBarycoord(ep,Dc,zc,Uc,d),s&&(h.uv=ko.getInterpolatedAttribute(s,r,l,c,d,new un)),o&&(h.uv1=ko.getInterpolatedAttribute(o,r,l,c,d,new un)),a&&(h.normal=ko.getInterpolatedAttribute(a,r,l,c,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:r,b:l,c,normal:new S,materialIndex:0};ko.getNormal(Dc,zc,Uc,p.normal),h.face=p,h.barycoord=d}return h}class qe extends li{constructor(t=1,e=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let p=0,x=0;v("z","y","x",-1,-1,n,e,t,a,o,0),v("z","y","x",1,-1,n,e,-t,a,o,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,o,4),v("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new xi(c,3)),this.setAttribute("normal",new xi(h,3)),this.setAttribute("uv",new xi(d,2));function v(_,f,m,E,C,y,P,I,U,D,b){const w=y/U,L=P/D,G=y/2,Y=P/2,X=I/2,$=U+1,q=D+1;let rt=0,k=0;const R=new S;for(let N=0;N<q;N++){const H=N*L-Y;for(let nt=0;nt<$;nt++){const lt=nt*w-G;R[_]=lt*E,R[f]=H*C,R[m]=X,c.push(R.x,R.y,R.z),R[_]=0,R[f]=0,R[m]=I>0?1:-1,h.push(R.x,R.y,R.z),d.push(nt/U),d.push(1-N/D),rt+=1}}for(let N=0;N<D;N++)for(let H=0;H<U;H++){const nt=p+H+$*N,lt=p+H+$*(N+1),Z=p+(H+1)+$*(N+1),K=p+(H+1)+$*N;l.push(nt,lt,K),l.push(lt,Z,K),k+=6}r.addGroup(x,k,b),x+=k,p+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _l(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function uo(i){const t={};for(let e=0;e<i.length;e++){const n=_l(i[e]);for(const s in n)t[s]=n[s]}return t}function Zx(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function O0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ei.workingColorSpace}const k0={clone:_l,merge:uo};var jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rs extends or{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_l(t.uniforms),this.uniformsGroups=Zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class V0 extends ps{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Ea}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ya=new S,np=new un,ip=new un;class Lo extends V0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ya.x,Ya.y).multiplyScalar(-t/Ya.z),Ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ya.x,Ya.y).multiplyScalar(-t/Ya.z)}getViewSize(t,e){return this.getViewBounds(t,np,ip),e.subVectors(ip,np)}setViewOffset(t,e,n,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $r=-90,Qr=1;class $x extends ps{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Lo($r,Qr,t,e);s.layers=this.layers,this.add(s);const o=new Lo($r,Qr,t,e);o.layers=this.layers,this.add(o);const a=new Lo($r,Qr,t,e);a.layers=this.layers,this.add(a);const r=new Lo($r,Qr,t,e);r.layers=this.layers,this.add(r);const l=new Lo($r,Qr,t,e);l.layers=this.layers,this.add(l);const c=new Lo($r,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Ea)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fh)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class G0 extends Zs{constructor(t,e,n,s,o,a,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ml,super(t,e,n,s,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qx extends Ra{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new G0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ps}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),o=new Rs({name:"CubemapFromEquirect",uniforms:_l(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:po,blending:er});o.uniforms.tEquirect.value=e;const a=new en(s,o),r=e.minFilter;return e.minFilter===Ja&&(e.minFilter=Ps),new $x(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(o)}}class Ss extends ps{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jx={type:"move"};class au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),x=.02,v=.005;c.inputState.pinching&&p>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ss;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class kf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new kf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class H0 extends ps{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new no,this.environmentIntensity=1,this.environmentRotation=new no,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xf,this.updateRanges=[],this.version=0,this.uuid=Ca()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ca()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ca()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ho=new S;class dh{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix4(t),this.setXYZ(e,ho.x,ho.y,ho.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyNormalMatrix(t),this.setXYZ(e,ho.x,ho.y,ho.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.transformDirection(t),this.setXYZ(e,ho.x,ho.y,ho.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=jo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ui(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ui(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ui(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ui(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ui(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=jo(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=jo(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=jo(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=jo(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array),o=Ui(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class W0 extends or{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Jr;const Ol=new S,tl=new S,el=new S,nl=new un,kl=new un,X0=new Dn,Oc=new S,Vl=new S,kc=new S,sp=new un,ru=new un,op=new un;class ev extends ps{constructor(t=new W0){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new li;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tv(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new dh(n,3,0,!1)),Jr.setAttribute("uv",new dh(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new un(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tl.setFromMatrixScale(this.matrixWorld),X0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),el.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tl.multiplyScalar(-el.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const a=this.center;Vc(Oc.set(-.5,-.5,0),el,a,tl,s,o),Vc(Vl.set(.5,-.5,0),el,a,tl,s,o),Vc(kc.set(.5,.5,0),el,a,tl,s,o),sp.set(0,0),ru.set(1,0),op.set(1,1);let r=t.ray.intersectTriangle(Oc,Vl,kc,!1,Ol);if(r===null&&(Vc(Vl.set(-.5,.5,0),el,a,tl,s,o),ru.set(0,1),r=t.ray.intersectTriangle(Oc,kc,Vl,!1,Ol),r===null))return;const l=t.ray.origin.distanceTo(Ol);l<t.near||l>t.far||e.push({distance:l,point:Ol.clone(),uv:ko.getInterpolation(Ol,Oc,Vl,kc,sp,ru,op,new un),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vc(i,t,e,n,s,o){nl.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kl.x=o*nl.x-s*nl.y,kl.y=s*nl.x+o*nl.y):kl.copy(nl),i.copy(t),i.x+=kl.x,i.y+=kl.y,i.applyMatrix4(X0)}class ph extends Zs{constructor(t=null,e=1,n=1,s,o,a,r,l,c=qs,h=qs,d,p){super(null,a,r,l,c,h,s,o,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const il=new Dn,ap=new Dn,Gc=[],rp=new Ho,nv=new Dn,Gl=new en,Hl=new $o;class Mi extends en{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ho),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,il),rp.copy(t.boundingBox).applyMatrix4(il),this.boundingBox.union(rp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $o),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,il),Hl.copy(t.boundingSphere).applyMatrix4(il),this.boundingSphere.union(Hl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=t*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gl.geometry=this.geometry,Gl.material=this.material,Gl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(n),t.ray.intersectsSphere(Hl)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,il),ap.multiplyMatrices(n,il),Gl.matrixWorld=ap,Gl.raycast(t,Gc);for(let a=0,r=Gc.length;a<r;a++){const l=Gc[a];l.instanceId=o,l.object=this,e.push(l)}Gc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ph(new Float32Array(s*this.count),s,this.count,_h,ha));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const r=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=r,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lu=new S,iv=new S,sv=new jn;class ja{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lu.subVectors(n,e).cross(iv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sv.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new $o,Hc=new S;class dl{constructor(t=new ja,e=new ja,n=new ja,s=new ja,o=new ja,a=new ja){this.planes=[t,e,n,s,o,a]}set(t,e,n,s,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ea){const n=this.planes,s=t.elements,o=s[0],a=s[1],r=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],x=s[8],v=s[9],_=s[10],f=s[11],m=s[12],E=s[13],C=s[14],y=s[15];if(n[0].setComponents(l-o,p-c,f-x,y-m).normalize(),n[1].setComponents(l+o,p+c,f+x,y+m).normalize(),n[2].setComponents(l+a,p+h,f+v,y+E).normalize(),n[3].setComponents(l-a,p-h,f-v,y-E).normalize(),n[4].setComponents(l-r,p-d,f-_,y-C).normalize(),e===Ea)n[5].setComponents(l+r,p+d,f+_,y+C).normalize();else if(e===fh)n[5].setComponents(r,d,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Y0 extends or{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lp=new Dn,vf=new Mh,Wc=new $o,Xc=new S;class q0 extends ps{constructor(t=new li,e=new Y0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=o,t.ray.intersectsSphere(Wc)===!1)return;lp.copy(s).invert(),vf.copy(t.ray).applyMatrix4(lp);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let v=p,_=x;v<_;v++){const f=c.getX(v);Xc.fromBufferAttribute(d,f),cp(Xc,f,l,s,t,e,this)}}else{const p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,_=x;v<_;v++)Xc.fromBufferAttribute(d,v),cp(Xc,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function cp(i,t,e,n,s,o,a){const r=vf.distanceSqToPoint(i);if(r<e){const l=new S;vf.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class mh extends Zs{constructor(t,e,n,s,o,a,r,l,c){super(t,e,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vf extends Zs{constructor(t,e,n,s,o,a,r,l,c,h=Ar){if(h!==Ar&&h!==vl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ar&&(n=ir),n===void 0&&h===vl&&(n=xl),super(null,s,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:qs,this.minFilter=l!==void 0?l:qs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ov{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);const h=n[s],p=n[s+1]-h,x=(a-h)/p;return(s+x)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),r=this.getPoint(o),l=e||(a.isVector2?new un:new S);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new S,s=[],o=[],a=[],r=new S,l=new Dn;for(let x=0;x<=t;x++){const v=x/t;s[x]=this.getTangentAt(v,new S)}o[0]=new S,a[0]=new S;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),a[x]=a[x-1].clone(),r.crossVectors(s[x-1],s[x]),r.length()>Number.EPSILON){r.normalize();const v=Math.acos(Jn(s[x-1].dot(s[x]),-1,1));o[x].applyMatrix4(l.makeRotationAxis(r,v))}a[x].crossVectors(s[x],o[x])}if(e===!0){let x=Math.acos(Jn(o[0].dot(o[t]),-1,1));x/=t,s[0].dot(r.crossVectors(o[0],o[t]))>0&&(x=-x);for(let v=1;v<=t;v++)o[v].applyMatrix4(l.makeRotationAxis(s[v],x*v)),a[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Gf(){let i=0,t=0,e=0,n=0;function s(o,a,r,l){i=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,d){let p=(a-o)/c-(r-o)/(c+h)+(r-a)/h,x=(r-a)/h-(l-a)/(h+d)+(l-r)/d;p*=h,x*=h,s(a,r,p,x)},calc:function(o){const a=o*o,r=a*o;return i+t*o+e*a+n*r}}}const Yc=new S,cu=new Gf,hu=new Gf,uu=new Gf;class av extends ov{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new S){const n=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%o]:(Yc.subVectors(s[0],s[1]).add(s[0]),c=Yc);const d=s[r%o],p=s[(r+1)%o];if(this.closed||r+2<o?h=s[(r+2)%o]:(Yc.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Yc),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),x),_=Math.pow(d.distanceToSquared(p),x),f=Math.pow(p.distanceToSquared(h),x);_<1e-4&&(_=1),v<1e-4&&(v=_),f<1e-4&&(f=_),cu.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,v,_,f),hu.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,v,_,f),uu.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,v,_,f)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),hu.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),uu.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(cu.calc(l),hu.calc(l),uu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new S().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Hf extends li{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],a=[],r=[],l=[],c=new S,h=new un;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const x=n+d/e*s;c.x=t*Math.cos(x),c.y=t*Math.sin(x),a.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new xi(a,3)),this.setAttribute("normal",new xi(r,3)),this.setAttribute("uv",new xi(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ni extends li{constructor(t=1,e=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],p=[],x=[];let v=0;const _=[],f=n/2;let m=0;E(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new xi(d,3)),this.setAttribute("normal",new xi(p,3)),this.setAttribute("uv",new xi(x,2));function E(){const y=new S,P=new S;let I=0;const U=(e-t)/n;for(let D=0;D<=o;D++){const b=[],w=D/o,L=w*(e-t)+t;for(let G=0;G<=s;G++){const Y=G/s,X=Y*l+r,$=Math.sin(X),q=Math.cos(X);P.x=L*$,P.y=-w*n+f,P.z=L*q,d.push(P.x,P.y,P.z),y.set($,U,q).normalize(),p.push(y.x,y.y,y.z),x.push(Y,1-w),b.push(v++)}_.push(b)}for(let D=0;D<s;D++)for(let b=0;b<o;b++){const w=_[b][D],L=_[b+1][D],G=_[b+1][D+1],Y=_[b][D+1];(t>0||b!==0)&&(h.push(w,L,Y),I+=3),(e>0||b!==o-1)&&(h.push(L,G,Y),I+=3)}c.addGroup(m,I,0),m+=I}function C(y){const P=v,I=new un,U=new S;let D=0;const b=y===!0?t:e,w=y===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,f*w,0),p.push(0,w,0),x.push(.5,.5),v++;const L=v;for(let G=0;G<=s;G++){const X=G/s*l+r,$=Math.cos(X),q=Math.sin(X);U.x=b*q,U.y=f*w,U.z=b*$,d.push(U.x,U.y,U.z),p.push(0,w,0),I.x=$*.5+.5,I.y=q*.5*w+.5,x.push(I.x,I.y),v++}for(let G=0;G<s;G++){const Y=P+G,X=L+G;y===!0?h.push(X,X+1,Y):h.push(X+1,X,Y),D+=3}c.addGroup(m,D,y===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends Ni{constructor(t=1,e=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Oo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yh extends li{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],a=[];r(s),c(n),h(),this.setAttribute("position",new xi(o,3)),this.setAttribute("normal",new xi(o.slice(),3)),this.setAttribute("uv",new xi(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(E){const C=new S,y=new S,P=new S;for(let I=0;I<e.length;I+=3)x(e[I+0],C),x(e[I+1],y),x(e[I+2],P),l(C,y,P,E)}function l(E,C,y,P){const I=P+1,U=[];for(let D=0;D<=I;D++){U[D]=[];const b=E.clone().lerp(y,D/I),w=C.clone().lerp(y,D/I),L=I-D;for(let G=0;G<=L;G++)G===0&&D===I?U[D][G]=b:U[D][G]=b.clone().lerp(w,G/L)}for(let D=0;D<I;D++)for(let b=0;b<2*(I-D)-1;b++){const w=Math.floor(b/2);b%2===0?(p(U[D][w+1]),p(U[D+1][w]),p(U[D][w])):(p(U[D][w+1]),p(U[D+1][w+1]),p(U[D+1][w]))}}function c(E){const C=new S;for(let y=0;y<o.length;y+=3)C.x=o[y+0],C.y=o[y+1],C.z=o[y+2],C.normalize().multiplyScalar(E),o[y+0]=C.x,o[y+1]=C.y,o[y+2]=C.z}function h(){const E=new S;for(let C=0;C<o.length;C+=3){E.x=o[C+0],E.y=o[C+1],E.z=o[C+2];const y=f(E)/2/Math.PI+.5,P=m(E)/Math.PI+.5;a.push(y,1-P)}v(),d()}function d(){for(let E=0;E<a.length;E+=6){const C=a[E+0],y=a[E+2],P=a[E+4],I=Math.max(C,y,P),U=Math.min(C,y,P);I>.9&&U<.1&&(C<.2&&(a[E+0]+=1),y<.2&&(a[E+2]+=1),P<.2&&(a[E+4]+=1))}}function p(E){o.push(E.x,E.y,E.z)}function x(E,C){const y=E*3;C.x=t[y+0],C.y=t[y+1],C.z=t[y+2]}function v(){const E=new S,C=new S,y=new S,P=new S,I=new un,U=new un,D=new un;for(let b=0,w=0;b<o.length;b+=9,w+=6){E.set(o[b+0],o[b+1],o[b+2]),C.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),I.set(a[w+0],a[w+1]),U.set(a[w+2],a[w+3]),D.set(a[w+4],a[w+5]),P.copy(E).add(C).add(y).divideScalar(3);const L=f(P);_(I,w+0,E,L),_(U,w+2,C,L),_(D,w+4,y,L)}}function _(E,C,y,P){P<0&&E.x===1&&(a[C]=E.x-1),y.x===0&&y.z===0&&(a[C]=P/2/Math.PI+.5)}function f(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.vertices,t.indices,t.radius,t.details)}}class Vo extends yh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vo(t.radius,t.detail)}}class Wf extends yh{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wf(t.radius,t.detail)}}class sc extends li{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,d=t/r,p=e/l,x=[],v=[],_=[],f=[];for(let m=0;m<h;m++){const E=m*p-a;for(let C=0;C<c;C++){const y=C*d-o;v.push(y,-E,0),_.push(0,0,1),f.push(C/r),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<r;E++){const C=E+c*m,y=E+c*(m+1),P=E+1+c*(m+1),I=E+1+c*m;x.push(C,y,I),x.push(y,P,I)}this.setIndex(x),this.setAttribute("position",new xi(v,3)),this.setAttribute("normal",new xi(_,3)),this.setAttribute("uv",new xi(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.width,t.height,t.widthSegments,t.heightSegments)}}class oc extends li{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],d=new S,p=new S,x=[],v=[],_=[],f=[];for(let m=0;m<=n;m++){const E=[],C=m/n;let y=0;m===0&&a===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const I=P/e;d.x=-t*Math.cos(s+I*o)*Math.sin(a+C*r),d.y=t*Math.cos(a+C*r),d.z=t*Math.sin(s+I*o)*Math.sin(a+C*r),v.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),f.push(I+y,1-C),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<e;E++){const C=h[m][E+1],y=h[m][E],P=h[m+1][E],I=h[m+1][E+1];(m!==0||a>0)&&x.push(C,y,I),(m!==n-1||l<Math.PI)&&x.push(y,P,I)}this.setIndex(x),this.setAttribute("position",new xi(v,3)),this.setAttribute("normal",new xi(_,3)),this.setAttribute("uv",new xi(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xf extends li{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],l=[],c=[],h=new S,d=new S,p=new S;for(let x=0;x<=n;x++)for(let v=0;v<=s;v++){const _=v/s*o,f=x/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(_),d.y=(t+e*Math.cos(f))*Math.sin(_),d.z=e*Math.sin(f),r.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/s),c.push(x/n)}for(let x=1;x<=n;x++)for(let v=1;v<=s;v++){const _=(s+1)*x+v-1,f=(s+1)*(x-1)+v-1,m=(s+1)*(x-1)+v,E=(s+1)*x+v;a.push(_,f,E),a.push(f,m,E)}this.setIndex(a),this.setAttribute("position",new xi(r,3)),this.setAttribute("normal",new xi(l,3)),this.setAttribute("uv",new xi(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qn extends or{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=L0,this.normalScale=new un(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new no,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Z0 extends or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ix,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rv extends or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hp={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class lv{constructor(t,e,n){const s=this;let o=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,r),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){const x=c[d],v=c[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return v}return null}}}const cv=new lv;class Yf{constructor(t){this.manager=t!==void 0?t:cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";class hv extends Yf{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=hp.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=ic("img");function l(){h(),hp.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class uv extends Yf{constructor(t){super(t)}load(t,e,n,s){const o=new Zs,a=new hv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class qf extends ps{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fv extends qf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ps.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fu=new Dn,up=new S,fp=new S;class j0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new un(512,512),this.map=null,this.mapPass=null,this.matrix=new Dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new un(1,1),this._viewportCount=1,this._viewports=[new Fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),fp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fp),e.updateMatrixWorld(),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dp=new Dn,Wl=new S,du=new S;class dv extends j0{constructor(){super(new Lo(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new un(4,2),this._viewportCount=6,this._viewports=[new Fi(2,1,1,1),new Fi(0,1,1,1),new Fi(3,1,1,1),new Fi(1,1,1,1),new Fi(3,0,1,1),new Fi(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Wl.setFromMatrixPosition(t.matrixWorld),n.position.copy(Wl),du.copy(n.position),du.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(du),n.updateMatrixWorld(),s.makeTranslation(-Wl.x,-Wl.y,-Wl.z),dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp)}}class pv extends qf{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wh extends V0{constructor(t=-1,e=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mv extends j0{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pp extends qf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ps.DEFAULT_UP),this.updateMatrix(),this.target=new ps,this.shadow=new mv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gv extends li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class xv extends Lo{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const mp=new Dn;class Zf{constructor(t,e,n=0,s=1/0){this.ray=new Mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Of,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(t,e=!0,n=[]){return _f(t,this,n,e),n.sort(gp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)_f(t[s],this,n,e);return n.sort(gp),n}}function gp(i,t){return i.distance-t.distance}function _f(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let a=0,r=o.length;a<r;a++)_f(o[a],t,e,!0)}}class gh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jn(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vv extends Cr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function xp(i,t,e,n){const s=_v(n);switch(e){case b0:return i*t;case T0:return i*t;case A0:return i*t*2;case _h:return i*t/s.components*s.byteLength;case zf:return i*t/s.components*s.byteLength;case C0:return i*t*2/s.components*s.byteLength;case Uf:return i*t*2/s.components*s.byteLength;case E0:return i*t*3/s.components*s.byteLength;case Do:return i*t*4/s.components*s.byteLength;case Nf:return i*t*4/s.components*s.byteLength;case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xu:case qu:return Math.max(i,16)*Math.max(t,8)/4;case Wu:case Yu:return Math.max(i,8)*Math.max(t,8)/2;case Zu:case ju:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ku:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $u:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ju:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ef:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case of:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case af:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case ff:case df:return Math.ceil(i/4)*Math.ceil(t/4)*16;case P0:case pf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mf:case gf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(i){switch(i){case Ko:case y0:return{byteLength:1,components:1};case ec:case w0:case Ml:return{byteLength:2,components:1};case If:case Df:return{byteLength:2,components:4};case ir:case Lf:case ha:return{byteLength:4,components:1};case S0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K0(){let i=null,t=!1,e=null,n=null;function s(o,a){e(o,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Mv(i){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),r.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,r),d.length===0)i.bufferSubData(c,0,h);else{d.sort((x,v)=>x.start-v.start);let p=0;for(let x=1;x<d.length;x++){const v=d[p],_=d[x];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,d[p]=_)}d.length=p+1;for(let x=0,v=d.length;x<v;x++){const _=d[x];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Uv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,Xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jv=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,A_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
}`,F_=`#define LAMBERT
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
}`,B_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,W_=`#define STANDARD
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
}`,X_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,Q_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,Zn={alphahash_fragment:yv,alphahash_pars_fragment:wv,alphamap_fragment:Sv,alphamap_pars_fragment:bv,alphatest_fragment:Ev,alphatest_pars_fragment:Tv,aomap_fragment:Av,aomap_pars_fragment:Cv,batching_pars_vertex:Pv,batching_vertex:Rv,begin_vertex:Lv,beginnormal_vertex:Iv,bsdfs:Dv,iridescence_fragment:zv,bumpmap_pars_fragment:Uv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:Ov,color_fragment:kv,color_pars_fragment:Vv,color_pars_vertex:Gv,color_vertex:Hv,common:Wv,cube_uv_reflection_fragment:Xv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:qv,displacementmap_vertex:Zv,emissivemap_fragment:jv,emissivemap_pars_fragment:Kv,colorspace_fragment:$v,colorspace_pars_fragment:Qv,envmap_fragment:Jv,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:r1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:y1,lights_fragment_end:w1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:T1,map_fragment:A1,map_pars_fragment:C1,map_particle_fragment:P1,map_particle_pars_fragment:R1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:I1,morphinstance_vertex:D1,morphcolor_vertex:z1,morphnormal_vertex:U1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:B1,normal_fragment_maps:O1,normal_pars_fragment:k1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:q1,opaque_fragment:Z1,packing:j1,premultiplied_alpha_fragment:K1,project_vertex:$1,dithering_fragment:Q1,dithering_pars_fragment:J1,roughnessmap_fragment:t_,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:o_,skinbase_vertex:a_,skinning_pars_vertex:r_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:h_,specularmap_pars_fragment:u_,tonemapping_fragment:f_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:x_,uv_vertex:v_,worldpos_vertex:__,background_vert:M_,background_frag:y_,backgroundCube_vert:w_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:E_,depth_vert:T_,depth_frag:A_,distanceRGBA_vert:C_,distanceRGBA_frag:P_,equirect_vert:R_,equirect_frag:L_,linedashed_vert:I_,linedashed_frag:D_,meshbasic_vert:z_,meshbasic_frag:U_,meshlambert_vert:N_,meshlambert_frag:F_,meshmatcap_vert:B_,meshmatcap_frag:O_,meshnormal_vert:k_,meshnormal_frag:V_,meshphong_vert:G_,meshphong_frag:H_,meshphysical_vert:W_,meshphysical_frag:X_,meshtoon_vert:Y_,meshtoon_frag:q_,points_vert:Z_,points_frag:j_,shadow_vert:K_,shadow_frag:$_,sprite_vert:Q_,sprite_frag:J_},Ke={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jn},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jn}},envmap:{envMap:{value:null},envMapRotation:{value:new jn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jn},normalScale:{value:new un(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0},uvTransform:{value:new jn}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new un(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jn},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0}}},la={basic:{uniforms:uo([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Zn.meshbasic_vert,fragmentShader:Zn.meshbasic_frag},lambert:{uniforms:uo([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zn.meshlambert_vert,fragmentShader:Zn.meshlambert_frag},phong:{uniforms:uo([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Zn.meshphong_vert,fragmentShader:Zn.meshphong_frag},standard:{uniforms:uo([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zn.meshphysical_vert,fragmentShader:Zn.meshphysical_frag},toon:{uniforms:uo([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zn.meshtoon_vert,fragmentShader:Zn.meshtoon_frag},matcap:{uniforms:uo([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Zn.meshmatcap_vert,fragmentShader:Zn.meshmatcap_frag},points:{uniforms:uo([Ke.points,Ke.fog]),vertexShader:Zn.points_vert,fragmentShader:Zn.points_frag},dashed:{uniforms:uo([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zn.linedashed_vert,fragmentShader:Zn.linedashed_frag},depth:{uniforms:uo([Ke.common,Ke.displacementmap]),vertexShader:Zn.depth_vert,fragmentShader:Zn.depth_frag},normal:{uniforms:uo([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Zn.meshnormal_vert,fragmentShader:Zn.meshnormal_frag},sprite:{uniforms:uo([Ke.sprite,Ke.fog]),vertexShader:Zn.sprite_vert,fragmentShader:Zn.sprite_frag},background:{uniforms:{uvTransform:{value:new jn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zn.background_vert,fragmentShader:Zn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jn}},vertexShader:Zn.backgroundCube_vert,fragmentShader:Zn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zn.cube_vert,fragmentShader:Zn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zn.equirect_vert,fragmentShader:Zn.equirect_frag},distanceRGBA:{uniforms:uo([Ke.common,Ke.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zn.distanceRGBA_vert,fragmentShader:Zn.distanceRGBA_frag},shadow:{uniforms:uo([Ke.lights,Ke.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Zn.shadow_vert,fragmentShader:Zn.shadow_frag}};la.physical={uniforms:uo([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jn},clearcoatNormalScale:{value:new un(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jn},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jn},transmissionSamplerSize:{value:new un},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jn},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jn},anisotropyVector:{value:new un},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jn}}]),vertexShader:Zn.meshphysical_vert,fragmentShader:Zn.meshphysical_frag};const qc={r:0,b:0,g:0},pr=new no,tM=new Dn;function eM(i,t,e,n,s,o,a){const r=new Ut(0);let l=o===!0?0:1,c,h,d=null,p=0,x=null;function v(C){let y=C.isScene===!0?C.background:null;return y&&y.isTexture&&(y=(C.backgroundBlurriness>0?e:t).get(y)),y}function _(C){let y=!1;const P=v(C);P===null?m(r,l):P&&P.isColor&&(m(P,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(C,y){const P=v(y);P&&(P.isCubeTexture||P.mapping===vh)?(h===void 0&&(h=new en(new qe(1,1,1),new Rs({name:"BackgroundCubeMaterial",uniforms:_l(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:po,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pr.copy(y.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(pr)),h.material.toneMapped=Ei.getTransfer(P.colorSpace)!==Xi,(d!==P||p!==P.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,p=P.version,x=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new en(new sc(2,2),new Rs({name:"BackgroundMaterial",uniforms:_l(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:Go,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ei.getTransfer(P.colorSpace)!==Xi,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||p!==P.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,p=P.version,x=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function m(C,y){C.getRGB(qc,O0(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,y,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(C,y=1){r.set(C),l=y,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(r,l)},render:_,addToRenderList:f,dispose:E}}function nM(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let o=s,a=!1;function r(w,L,G,Y,X){let $=!1;const q=d(Y,G,L);o!==q&&(o=q,c(o.object)),$=x(w,Y,G,X),$&&v(w,Y,G,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(w,L,G,Y),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,L,G){const Y=G.wireframe===!0;let X=n[w.id];X===void 0&&(X={},n[w.id]=X);let $=X[L.id];$===void 0&&($={},X[L.id]=$);let q=$[Y];return q===void 0&&(q=p(l()),$[Y]=q),q}function p(w){const L=[],G=[],Y=[];for(let X=0;X<e;X++)L[X]=0,G[X]=0,Y[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:Y,object:w,attributes:{},index:null}}function x(w,L,G,Y){const X=o.attributes,$=L.attributes;let q=0;const rt=G.getAttributes();for(const k in rt)if(rt[k].location>=0){const N=X[k];let H=$[k];if(H===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;q++}return o.attributesNum!==q||o.index!==Y}function v(w,L,G,Y){const X={},$=L.attributes;let q=0;const rt=G.getAttributes();for(const k in rt)if(rt[k].location>=0){let N=$[k];N===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(N=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(N=w.instanceColor));const H={};H.attribute=N,N&&N.data&&(H.data=N.data),X[k]=H,q++}o.attributes=X,o.attributesNum=q,o.index=Y}function _(){const w=o.newAttributes;for(let L=0,G=w.length;L<G;L++)w[L]=0}function f(w){m(w,0)}function m(w,L){const G=o.newAttributes,Y=o.enabledAttributes,X=o.attributeDivisors;G[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),X[w]!==L&&(i.vertexAttribDivisor(w,L),X[w]=L)}function E(){const w=o.newAttributes,L=o.enabledAttributes;for(let G=0,Y=L.length;G<Y;G++)L[G]!==w[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function C(w,L,G,Y,X,$,q){q===!0?i.vertexAttribIPointer(w,L,G,X,$):i.vertexAttribPointer(w,L,G,Y,X,$)}function y(w,L,G,Y){_();const X=Y.attributes,$=G.getAttributes(),q=L.defaultAttributeValues;for(const rt in $){const k=$[rt];if(k.location>=0){let R=X[rt];if(R===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(R=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(R=w.instanceColor)),R!==void 0){const N=R.normalized,H=R.itemSize,nt=t.get(R);if(nt===void 0)continue;const lt=nt.buffer,Z=nt.type,K=nt.bytesPerElement,ht=Z===i.INT||Z===i.UNSIGNED_INT||R.gpuType===Lf;if(R.isInterleavedBufferAttribute){const xt=R.data,ut=xt.stride,at=R.offset;if(xt.isInstancedInterleavedBuffer){for(let ft=0;ft<k.locationSize;ft++)m(k.location+ft,xt.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ft=0;ft<k.locationSize;ft++)f(k.location+ft);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ft=0;ft<k.locationSize;ft++)C(k.location+ft,H/k.locationSize,Z,N,ut*K,(at+H/k.locationSize*ft)*K,ht)}else{if(R.isInstancedBufferAttribute){for(let xt=0;xt<k.locationSize;xt++)m(k.location+xt,R.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let xt=0;xt<k.locationSize;xt++)f(k.location+xt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let xt=0;xt<k.locationSize;xt++)C(k.location+xt,H/k.locationSize,Z,N,H*K,H/k.locationSize*xt*K,ht)}}else if(q!==void 0){const N=q[rt];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(k.location,N);break;case 3:i.vertexAttrib3fv(k.location,N);break;case 4:i.vertexAttrib4fv(k.location,N);break;default:i.vertexAttrib1fv(k.location,N)}}}}E()}function P(){D();for(const w in n){const L=n[w];for(const G in L){const Y=L[G];for(const X in Y)h(Y[X].object),delete Y[X];delete L[G]}delete n[w]}}function I(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const G in L){const Y=L[G];for(const X in Y)h(Y[X].object),delete Y[X];delete L[G]}delete n[w.id]}function U(w){for(const L in n){const G=n[L];if(G[w.id]===void 0)continue;const Y=G[w.id];for(const X in Y)h(Y[X].object),delete Y[X];delete G[w.id]}}function D(){b(),a=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:D,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function iM(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v];e.update(x,n,1)}function l(c,h,d,p){if(d===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)a(c[v],h[v],p[v]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let v=0;for(let _=0;_<d;_++)v+=h[_]*p[_];e.update(v,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function sM(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==Do&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(U){const D=U===Ml&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Ko&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ha&&!D)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:y,vertexTextures:P,maxSamples:I}}function oM(i){const t=this;let e=null,n=0,s=!1,o=!1;const a=new ja,r=new jn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const x=d.length!==0||p||n!==0||s;return s=p,n=d.length,x},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,x){const v=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||v===null||v.length===0||o&&!f)o?h(null):c();else{const E=o?0:n,C=E*4;let y=m.clippingState||null;l.value=y,y=h(v,p,C,x);for(let P=0;P!==C;++P)y[P]=e[P];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,x,v){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,v!==!0||f===null){const m=x+_*4,E=p.matrixWorldInverse;r.getNormalMatrix(E),(f===null||f.length<m)&&(f=new Float32Array(m));for(let C=0,y=x;C!==_;++C,y+=4)a.copy(d[C]).applyMatrix4(E,r),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function aM(i){let t=new WeakMap;function e(a,r){return r===Vu?a.mapping=ml:r===Gu&&(a.mapping=gl),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Vu||r===Gu)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Qx(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ul=4,vp=[.125,.215,.35,.446,.526,.582],br=20,pu=new wh,_p=new Ut;let mu=null,gu=0,xu=0,vu=!1;const wr=(1+Math.sqrt(5))/2,sl=1/wr,Mp=[new S(-wr,sl,0),new S(wr,sl,0),new S(-sl,0,wr),new S(sl,0,wr),new S(0,wr,-sl),new S(0,wr,sl),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],rM=new S;class yp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:a=256,position:r=rM}=o;mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mu,gu,xu),this._renderer.xr.enabled=vu,t.scissorTest=!1,Zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ml||t.mapping===gl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mu=this._renderer.getRenderTarget(),gu=this._renderer.getActiveCubeFace(),xu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ps,minFilter:Ps,generateMipmaps:!1,type:Ml,format:Do,colorSpace:sr,depthBuffer:!1},s=wp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lM(o)),this._blurMaterial=cM(o,t,e)}return s}_compileMaterial(t){const e=new en(this._lodPlanes[0],t);this._renderer.compile(e,pu)}_sceneToCubeUV(t,e,n,s,o){const l=new Lo(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,x=d.toneMapping;d.getClearColor(_p),d.toneMapping=nr,d.autoClear=!1;const v=new ca({name:"PMREM.Background",side:po,depthWrite:!1,depthTest:!1}),_=new en(new qe,v);let f=!1;const m=t.background;m?m.isColor&&(v.color.copy(m),t.background=null,f=!0):(v.color.copy(_p),f=!0);for(let E=0;E<6;E++){const C=E%3;C===0?(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[E],o.y,o.z)):C===1?(l.up.set(0,0,c[E]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[E],o.z)):(l.up.set(0,c[E],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[E]));const y=this._cubeSize;Zc(s,C*y,E>2?y:0,y,y),d.setRenderTarget(s),f&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=x,d.autoClear=p,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ml||t.mapping===gl;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new en(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;Zc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,pu)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Mp[(s-o-1)%Mp.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",o),this._halfBlur(a,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new en(this._lodPlanes[s],c),p=c.uniforms,x=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*br-1),_=o/v,f=isFinite(o)?1+Math.floor(h*_):br;f>br&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${br}`);const m=[];let E=0;for(let U=0;U<br;++U){const D=U/_,b=Math.exp(-D*D/2);m.push(b),U===0?E+=b:U<f&&(E+=2*b)}for(let U=0;U<m.length;U++)m[U]=m[U]/E;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=a==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:C}=this;p.dTheta.value=v,p.mipInt.value=C-n;const y=this._sizeLods[s],P=3*y*(s>C-ul?s-C+ul:0),I=4*(this._cubeSize-y);Zc(e,P,I,3*y,2*y),l.setRenderTarget(e),l.render(d,pu)}}function lM(i){const t=[],e=[],n=[];let s=i;const o=i-ul+1+vp.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);e.push(r);let l=1/r;a>i-ul?l=vp[a-i+ul-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,v=6,_=3,f=2,m=1,E=new Float32Array(_*v*x),C=new Float32Array(f*v*x),y=new Float32Array(m*v*x);for(let I=0;I<x;I++){const U=I%3*2/3-1,D=I>2?0:-1,b=[U,D,0,U+2/3,D,0,U+2/3,D+1,0,U,D,0,U+2/3,D+1,0,U,D+1,0];E.set(b,_*v*I),C.set(p,f*v*I);const w=[I,I,I,I,I,I];y.set(w,m*v*I)}const P=new li;P.setAttribute("position",new $e(E,_)),P.setAttribute("uv",new $e(C,f)),P.setAttribute("faceIndex",new $e(y,m)),t.push(P),s>ul&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wp(i,t,e){const n=new Ra(i,t,e);return n.texture.mapping=vh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cM(i,t,e){const n=new Float32Array(br),s=new S(0,1,0);return new Rs({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Sp(){return new Rs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function bp(){return new Rs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function jf(){return`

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
	`}function hM(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Vu||l===Gu,h=l===ml||l===gl;if(c||h){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new yp(i)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const x=r.image;return c&&x&&x.height>0||h&&x&&s(x)?(e===null&&(e=new yp(i)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function uM(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fM(i,t,e,n){const s={},o=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id];const x=o.get(p);x&&(t.remove(x),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const x in p)t.update(p[x],i.ARRAY_BUFFER)}function c(d){const p=[],x=d.index,v=d.attributes.position;let _=0;if(x!==null){const E=x.array;_=x.version;for(let C=0,y=E.length;C<y;C+=3){const P=E[C+0],I=E[C+1],U=E[C+2];p.push(P,I,I,U,U,P)}}else if(v!==void 0){const E=v.array;_=v.version;for(let C=0,y=E.length/3-1;C<y;C+=3){const P=C+0,I=C+1,U=C+2;p.push(P,I,I,U,U,P)}}else return;const f=new(z0(p)?B0:F0)(p,1);f.version=_;const m=o.get(d);m&&t.remove(m),o.set(d,f)}function h(d){const p=o.get(d);if(p){const x=d.index;x!==null&&p.version<x.version&&c(d)}else c(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function dM(i,t,e){let n;function s(p){n=p}let o,a;function r(p){o=p.type,a=p.bytesPerElement}function l(p,x){i.drawElements(n,x,o,p*a),e.update(x,n,1)}function c(p,x,v){v!==0&&(i.drawElementsInstanced(n,x,o,p*a,v),e.update(x,n,v))}function h(p,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,p,0,v);let f=0;for(let m=0;m<v;m++)f+=x[m];e.update(f,n,1)}function d(p,x,v,_){if(v===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)c(p[m]/a,x[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(n,x,0,o,p,0,_,0,v);let m=0;for(let E=0;E<v;E++)m+=x[E]*_[E];e.update(m,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function pM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=r*(o/3);break;case i.LINES:e.lines+=r*(o/2);break;case i.LINE_STRIP:e.lines+=r*(o-1);break;case i.LINE_LOOP:e.lines+=r*o;break;case i.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mM(i,t,e){const n=new WeakMap,s=new Fi;function o(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let w=function(){D.dispose(),n.delete(r),r.removeEventListener("dispose",w)};var x=w;p!==void 0&&p.texture.dispose();const v=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,f=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],E=r.morphAttributes.normal||[],C=r.morphAttributes.color||[];let y=0;v===!0&&(y=1),_===!0&&(y=2),f===!0&&(y=3);let P=r.attributes.position.count*y,I=1;P>t.maxTextureSize&&(I=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const U=new Float32Array(P*I*4*d),D=new U0(U,P,I,d);D.type=ha,D.needsUpdate=!0;const b=y*4;for(let L=0;L<d;L++){const G=m[L],Y=E[L],X=C[L],$=P*I*4*L;for(let q=0;q<G.count;q++){const rt=q*b;v===!0&&(s.fromBufferAttribute(G,q),U[$+rt+0]=s.x,U[$+rt+1]=s.y,U[$+rt+2]=s.z,U[$+rt+3]=0),_===!0&&(s.fromBufferAttribute(Y,q),U[$+rt+4]=s.x,U[$+rt+5]=s.y,U[$+rt+6]=s.z,U[$+rt+7]=0),f===!0&&(s.fromBufferAttribute(X,q),U[$+rt+8]=s.x,U[$+rt+9]=s.y,U[$+rt+10]=s.z,U[$+rt+11]=X.itemSize===4?s.w:1)}}p={count:d,texture:D,size:new un(P,I)},n.set(r,p),r.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let f=0;f<c.length;f++)v+=c[f];const _=r.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:o}}function gM(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const $0=new Zs,Ep=new Vf(1,1),Q0=new U0,J0=new Nx,tm=new G0,Tp=[],Ap=[],Cp=new Float32Array(16),Pp=new Float32Array(9),Rp=new Float32Array(4);function yl(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Tp[s];if(o===void 0&&(o=new Float32Array(s),Tp[s]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,i[a].toArray(o,r)}return o}function Ls(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Is(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sh(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ls(e,t))return;i.uniform2fv(this.addr,t),Is(e,t)}}function _M(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ls(e,t))return;i.uniform3fv(this.addr,t),Is(e,t)}}function MM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ls(e,t))return;i.uniform4fv(this.addr,t),Is(e,t)}}function yM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ls(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Is(e,t)}else{if(Ls(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),Is(e,n)}}function wM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ls(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Is(e,t)}else{if(Ls(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),Is(e,n)}}function SM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ls(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Is(e,t)}else{if(Ls(e,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),Is(e,n)}}function bM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function EM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ls(e,t))return;i.uniform2iv(this.addr,t),Is(e,t)}}function TM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ls(e,t))return;i.uniform3iv(this.addr,t),Is(e,t)}}function AM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ls(e,t))return;i.uniform4iv(this.addr,t),Is(e,t)}}function CM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function PM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ls(e,t))return;i.uniform2uiv(this.addr,t),Is(e,t)}}function RM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ls(e,t))return;i.uniform3uiv(this.addr,t),Is(e,t)}}function LM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ls(e,t))return;i.uniform4uiv(this.addr,t),Is(e,t)}}function IM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ep.compareFunction=D0,o=Ep):o=$0,e.setTexture2D(t||o,s)}function DM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||J0,s)}function zM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tm,s)}function UM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Q0,s)}function NM(i){switch(i){case 5126:return xM;case 35664:return vM;case 35665:return _M;case 35666:return MM;case 35674:return yM;case 35675:return wM;case 35676:return SM;case 5124:case 35670:return bM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return CM;case 36294:return PM;case 36295:return RM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(i,t){i.uniform1fv(this.addr,t)}function BM(i,t){const e=yl(t,this.size,2);i.uniform2fv(this.addr,e)}function OM(i,t){const e=yl(t,this.size,3);i.uniform3fv(this.addr,e)}function kM(i,t){const e=yl(t,this.size,4);i.uniform4fv(this.addr,e)}function VM(i,t){const e=yl(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function GM(i,t){const e=yl(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function HM(i,t){const e=yl(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function WM(i,t){i.uniform1iv(this.addr,t)}function XM(i,t){i.uniform2iv(this.addr,t)}function YM(i,t){i.uniform3iv(this.addr,t)}function qM(i,t){i.uniform4iv(this.addr,t)}function ZM(i,t){i.uniform1uiv(this.addr,t)}function jM(i,t){i.uniform2uiv(this.addr,t)}function KM(i,t){i.uniform3uiv(this.addr,t)}function $M(i,t){i.uniform4uiv(this.addr,t)}function QM(i,t,e){const n=this.cache,s=t.length,o=Sh(e,s);Ls(n,o)||(i.uniform1iv(this.addr,o),Is(n,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$0,o[a])}function JM(i,t,e){const n=this.cache,s=t.length,o=Sh(e,s);Ls(n,o)||(i.uniform1iv(this.addr,o),Is(n,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||J0,o[a])}function ty(i,t,e){const n=this.cache,s=t.length,o=Sh(e,s);Ls(n,o)||(i.uniform1iv(this.addr,o),Is(n,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||tm,o[a])}function ey(i,t,e){const n=this.cache,s=t.length,o=Sh(e,s);Ls(n,o)||(i.uniform1iv(this.addr,o),Is(n,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Q0,o[a])}function ny(i){switch(i){case 5126:return FM;case 35664:return BM;case 35665:return OM;case 35666:return kM;case 35674:return VM;case 35675:return GM;case 35676:return HM;case 5124:case 35670:return WM;case 35667:case 35671:return XM;case 35668:case 35672:return YM;case 35669:case 35673:return qM;case 5125:return ZM;case 36294:return jM;case 36295:return KM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}class iy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}}class sy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}}class oy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(t,e[r.id],n)}}}const _u=/(\w+)(\])?(\[|\.)?/g;function Lp(i,t){i.seq.push(t),i.map[t.id]=t}function ay(i,t,e){const n=i.name,s=n.length;for(_u.lastIndex=0;;){const o=_u.exec(n),a=_u.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){Lp(e,c===void 0?new iy(r,i,t):new sy(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new oy(r),Lp(e,d)),e=d}}}class lh{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);ay(o,a,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ip(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ry=37297;let ly=0;function cy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Dp=new jn;function hy(i){Ei._getMatrix(Dp,Ei.workingColorSpace,i);const t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Ei.getTransfer(i)){case uh:return[t,"LinearTransferOETF"];case Xi:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+cy(i.getShaderSource(t),a)}else return s}function uy(i,t){const e=hy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fy(i,t){let e;switch(t){case Kg:e="Linear";break;case $g:e="Reinhard";break;case Qg:e="Cineon";break;case _0:e="ACESFilmic";break;case tx:e="AgX";break;case ex:e="Neutral";break;case Jg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jc=new S;function dy(){Ei.getLuminanceCoefficients(jc);const i=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kl).join(`
`)}function my(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:i.getAttribLocation(t,a),locationSize:r}}return e}function Kl(i){return i!==""}function Up(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(i){return i.replace(xy,_y)}const vy=new Map;function _y(i,t){let e=Zn[t];if(e===void 0){const n=vy.get(t);if(n!==void 0)e=Zn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mf(e)}const My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(My,yy)}function yy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===m0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oa&&(t="SHADOWMAP_TYPE_VSM"),t}function Sy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ml:case gl:t="ENVMAP_TYPE_CUBE";break;case vh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function by(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gl:t="ENVMAP_MODE_REFRACTION";break}return t}function Ey(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case v0:t="ENVMAP_BLENDING_MULTIPLY";break;case Zg:t="ENVMAP_BLENDING_MIX";break;case jg:t="ENVMAP_BLENDING_ADD";break}return t}function Ty(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ay(i,t,e,n){const s=i.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=wy(e),c=Sy(e),h=by(e),d=Ey(e),p=Ty(e),x=py(e),v=my(o),_=s.createProgram();let f,m,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Kl).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Kl).join(`
`),m.length>0&&(m+=`
`)):(f=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kl).join(`
`),m=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nr?"#define TONE_MAPPING":"",e.toneMapping!==nr?Zn.tonemapping_pars_fragment:"",e.toneMapping!==nr?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zn.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kl).join(`
`)),a=Mf(a),a=Up(a,e),a=Np(a,e),r=Mf(r),r=Up(r,e),r=Np(r,e),a=Fp(a),r=Fp(r),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=E+f+a,y=E+m+r,P=Ip(s,s.VERTEX_SHADER,C),I=Ip(s,s.FRAGMENT_SHADER,y);s.attachShader(_,P),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function U(L){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(_).trim(),Y=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(I).trim();let $=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,I);else{const rt=zp(s,P,"vertex"),k=zp(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+rt+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(Y===""||X==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:G,vertexShader:{log:Y,prefix:f},fragmentShader:{log:X,prefix:m}})}s.deleteShader(P),s.deleteShader(I),D=new lh(s,_),b=gy(s,_)}let D;this.getUniforms=function(){return D===void 0&&U(this),D};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,ry)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ly++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=I,this}let Cy=0;class Py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ry(t),e.set(t,n)),n}}class Ry{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}}function Ly(i,t,e,n,s,o,a){const r=new Of,l=new Py,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let x=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function f(b,w,L,G,Y){const X=G.fog,$=Y.geometry,q=b.isMeshStandardMaterial?G.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),k=rt&&rt.mapping===vh?rt.image.height:null,R=v[b.type];b.precision!==null&&(x=s.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));const N=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,H=N!==void 0?N.length:0;let nt=0;$.morphAttributes.position!==void 0&&(nt=1),$.morphAttributes.normal!==void 0&&(nt=2),$.morphAttributes.color!==void 0&&(nt=3);let lt,Z,K,ht;if(R){const Ne=la[R];lt=Ne.vertexShader,Z=Ne.fragmentShader}else lt=b.vertexShader,Z=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),ht=l.getFragmentShaderID(b);const xt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),at=Y.isInstancedMesh===!0,ft=Y.isBatchedMesh===!0,Q=!!b.map,te=!!b.matcap,W=!!rt,T=!!b.aoMap,_t=!!b.lightMap,wt=!!b.bumpMap,St=!!b.normalMap,At=!!b.displacementMap,se=!!b.emissiveMap,Tt=!!b.metalnessMap,z=!!b.roughnessMap,A=b.anisotropy>0,st=b.clearcoat>0,bt=b.dispersion>0,Gt=b.iridescence>0,V=b.sheen>0,F=b.transmission>0,ct=A&&!!b.anisotropyMap,it=st&&!!b.clearcoatMap,jt=st&&!!b.clearcoatNormalMap,Rt=st&&!!b.clearcoatRoughnessMap,Ft=Gt&&!!b.iridescenceMap,xe=Gt&&!!b.iridescenceThicknessMap,ue=V&&!!b.sheenColorMap,$t=V&&!!b.sheenRoughnessMap,me=!!b.specularMap,Yt=!!b.specularColorMap,Ee=!!b.specularIntensityMap,j=F&&!!b.transmissionMap,Qt=F&&!!b.thicknessMap,gt=!!b.gradientMap,Vt=!!b.alphaMap,fe=b.alphaTest>0,ne=!!b.alphaHash,Le=!!b.extensions;let nn=nr;b.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(nn=i.toneMapping);const cn={shaderID:R,shaderType:b.type,shaderName:b.name,vertexShader:lt,fragmentShader:Z,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:ft,batchingColor:ft&&Y._colorsTexture!==null,instancing:at,instancingColor:at&&Y.instanceColor!==null,instancingMorph:at&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:sr,alphaToCoverage:!!b.alphaToCoverage,map:Q,matcap:te,envMap:W,envMapMode:W&&rt.mapping,envMapCubeUVHeight:k,aoMap:T,lightMap:_t,bumpMap:wt,normalMap:St,displacementMap:p&&At,emissiveMap:se,normalMapObjectSpace:St&&b.normalMapType===I0,normalMapTangentSpace:St&&b.normalMapType===L0,metalnessMap:Tt,roughnessMap:z,anisotropy:A,anisotropyMap:ct,clearcoat:st,clearcoatMap:it,clearcoatNormalMap:jt,clearcoatRoughnessMap:Rt,dispersion:bt,iridescence:Gt,iridescenceMap:Ft,iridescenceThicknessMap:xe,sheen:V,sheenColorMap:ue,sheenRoughnessMap:$t,specularMap:me,specularColorMap:Yt,specularIntensityMap:Ee,transmission:F,transmissionMap:j,thicknessMap:Qt,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:Vt,alphaTest:fe,alphaHash:ne,combine:b.combine,mapUv:Q&&_(b.map.channel),aoMapUv:T&&_(b.aoMap.channel),lightMapUv:_t&&_(b.lightMap.channel),bumpMapUv:wt&&_(b.bumpMap.channel),normalMapUv:St&&_(b.normalMap.channel),displacementMapUv:At&&_(b.displacementMap.channel),emissiveMapUv:se&&_(b.emissiveMap.channel),metalnessMapUv:Tt&&_(b.metalnessMap.channel),roughnessMapUv:z&&_(b.roughnessMap.channel),anisotropyMapUv:ct&&_(b.anisotropyMap.channel),clearcoatMapUv:it&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:$t&&_(b.sheenRoughnessMap.channel),specularMapUv:me&&_(b.specularMap.channel),specularColorMapUv:Yt&&_(b.specularColorMap.channel),specularIntensityMapUv:Ee&&_(b.specularIntensityMap.channel),transmissionMapUv:j&&_(b.transmissionMap.channel),thicknessMapUv:Qt&&_(b.thicknessMap.channel),alphaMapUv:Vt&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(St||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!$.attributes.uv&&(Q||Vt),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ut,skinning:Y.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:nn,decodeVideoTexture:Q&&b.map.isVideoTexture===!0&&Ei.getTransfer(b.map.colorSpace)===Xi,decodeVideoTextureEmissive:se&&b.emissiveMap.isVideoTexture===!0&&Ei.getTransfer(b.emissiveMap.colorSpace)===Xi,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yo,flipSided:b.side===po,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function m(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)w.push(L),w.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(E(w,b),C(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function E(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function C(b,w){r.disableAll(),w.supportsVertexTextures&&r.enable(0),w.instancing&&r.enable(1),w.instancingColor&&r.enable(2),w.instancingMorph&&r.enable(3),w.matcap&&r.enable(4),w.envMap&&r.enable(5),w.normalMapObjectSpace&&r.enable(6),w.normalMapTangentSpace&&r.enable(7),w.clearcoat&&r.enable(8),w.iridescence&&r.enable(9),w.alphaTest&&r.enable(10),w.vertexColors&&r.enable(11),w.vertexAlphas&&r.enable(12),w.vertexUv1s&&r.enable(13),w.vertexUv2s&&r.enable(14),w.vertexUv3s&&r.enable(15),w.vertexTangents&&r.enable(16),w.anisotropy&&r.enable(17),w.alphaHash&&r.enable(18),w.batching&&r.enable(19),w.dispersion&&r.enable(20),w.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reverseDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),b.push(r.mask)}function y(b){const w=v[b.type];let L;if(w){const G=la[w];L=k0.clone(G.uniforms)}else L=b.uniforms;return L}function P(b,w){let L;for(let G=0,Y=h.length;G<Y;G++){const X=h[G];if(X.cacheKey===w){L=X,++L.usedTimes;break}}return L===void 0&&(L=new Ay(i,w,b,o),h.push(L)),L}function I(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function U(b){l.remove(b)}function D(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:P,releaseProgram:I,releaseShaderCache:U,programs:h,dispose:D}}function Iy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kp(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,x,v,_,f){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:p,material:x,groupOrder:v,renderOrder:d.renderOrder,z:_,group:f},i[t]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=x,m.groupOrder=v,m.renderOrder=d.renderOrder,m.z=_,m.group=f),t++,m}function r(d,p,x,v,_,f){const m=a(d,p,x,v,_,f);x.transmission>0?n.push(m):x.transparent===!0?s.push(m):e.push(m)}function l(d,p,x,v,_,f){const m=a(d,p,x,v,_,f);x.transmission>0?n.unshift(m):x.transparent===!0?s.unshift(m):e.unshift(m)}function c(d,p){e.length>1&&e.sort(d||Dy),n.length>1&&n.sort(p||Op),s.length>1&&s.sort(p||Op)}function h(){for(let d=t,p=i.length;d<p;d++){const x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:r,unshift:l,finish:h,sort:c}}function zy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let a;return o===void 0?(a=new kp,i.set(n,[a])):s>=o.length?(a=new kp,o.push(a)):a=o[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new Ut};break;case"SpotLight":e={position:new S,direction:new S,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new S,halfWidth:new S,halfHeight:new S};break}return i[t.id]=e,e}}}function Ny(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new un};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new un};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new un,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fy=0;function By(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Oy(i){const t=new Uy,e=Ny(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new S);const s=new S,o=new Dn,a=new Dn;function r(c){let h=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let x=0,v=0,_=0,f=0,m=0,E=0,C=0,y=0,P=0,I=0,U=0;c.sort(By);for(let b=0,w=c.length;b<w;b++){const L=c[b],G=L.color,Y=L.intensity,X=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*Y,d+=G.g*Y,p+=G.b*Y;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],Y);U++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const rt=L.shadow,k=e.get(L);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.directionalShadow[x]=k,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=L.shadow.matrix,E++}n.directional[x]=q,x++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(G).multiplyScalar(Y),q.distance=X,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[_]=q;const rt=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,rt.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[_]=rt.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=$,y++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(G).multiplyScalar(Y),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=q,f++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const rt=L.shadow,k=e.get(L);k.shadowIntensity=rt.intensity,k.shadowBias=rt.bias,k.shadowNormalBias=rt.normalBias,k.shadowRadius=rt.radius,k.shadowMapSize=rt.mapSize,k.shadowCameraNear=rt.camera.near,k.shadowCameraFar=rt.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=$,n.pointShadowMatrix[v]=L.shadow.matrix,C++}n.point[v]=q,v++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(Y),q.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[m]=q,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==x||D.pointLength!==v||D.spotLength!==_||D.rectAreaLength!==f||D.hemiLength!==m||D.numDirectionalShadows!==E||D.numPointShadows!==C||D.numSpotShadows!==y||D.numSpotMaps!==P||D.numLightProbes!==U)&&(n.directional.length=x,n.spot.length=_,n.rectArea.length=f,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=y+P-I,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,D.directionalLength=x,D.pointLength=v,D.spotLength=_,D.rectAreaLength=f,D.hemiLength=m,D.numDirectionalShadows=E,D.numPointShadows=C,D.numSpotShadows=y,D.numSpotMaps=P,D.numLightProbes=U,n.version=Fy++)}function l(c,h){let d=0,p=0,x=0,v=0,_=0;const f=h.matrixWorldInverse;for(let m=0,E=c.length;m<E;m++){const C=c[m];if(C.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(C.isSpotLight){const y=n.spot[x];y.position.setFromMatrixPosition(C.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),x++}else if(C.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(C.matrixWorld),y.position.applyMatrix4(f),a.identity(),o.copy(C.matrixWorld),o.premultiply(f),a.extractRotation(o),y.halfWidth.set(C.width*.5,0,0),y.halfHeight.set(0,C.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(C.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(C.matrixWorld),y.position.applyMatrix4(f),p++}else if(C.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(C.matrixWorld),y.direction.transformDirection(f),_++}}}return{setup:r,setupView:l,state:n}}function Vp(i){const t=new Oy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function ky(i){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let r;return a===void 0?(r=new Vp(i),t.set(s,[r])):o>=a.length?(r=new Vp(i),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Hy(i,t,e){let n=new dl;const s=new un,o=new un,a=new Fi,r=new Z0({depthPacking:R0}),l=new rv,c={},h=e.maxTextureSize,d={[Go]:po,[po]:Go,[yo]:yo},p=new Rs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new un},radius:{value:4}},vertexShader:Vy,fragmentShader:Gy}),x=p.clone();x.defines.HORIZONTAL_PASS=1;const v=new li;v.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new en(v,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m0;let m=this.type;this.render=function(I,U,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||I.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(er),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Y=m!==oa&&this.type===oa,X=m===oa&&this.type!==oa;for(let $=0,q=I.length;$<q;$++){const rt=I[$],k=rt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const R=k.getFrameExtents();if(s.multiply(R),o.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/R.x),s.x=o.x*R.x,k.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/R.y),s.y=o.y*R.y,k.mapSize.y=o.y)),k.map===null||Y===!0||X===!0){const H=this.type!==oa?{minFilter:qs,magFilter:qs}:{};k.map!==null&&k.map.dispose(),k.map=new Ra(s.x,s.y,H),k.map.texture.name=rt.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const N=k.getViewportCount();for(let H=0;H<N;H++){const nt=k.getViewport(H);a.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),G.viewport(a),k.updateMatrices(rt,H),n=k.getFrustum(),y(U,D,k.camera,rt,this.type)}k.isPointLightShadow!==!0&&this.type===oa&&E(k,D),k.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(b,w,L)};function E(I,U){const D=t.update(_);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ra(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(U,null,D,p,_,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(U,null,D,x,_,null)}function C(I,U,D,b){let w=null;const L=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)w=L;else if(w=D.isPointLight===!0?l:r,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const G=w.uuid,Y=U.uuid;let X=c[G];X===void 0&&(X={},c[G]=X);let $=X[Y];$===void 0&&($=w.clone(),X[Y]=$,U.addEventListener("dispose",P)),w=$}if(w.visible=U.visible,w.wireframe=U.wireframe,b===oa?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:d[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const G=i.properties.get(w);G.light=D}return w}function y(I,U,D,b,w){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===oa)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);const Y=t.update(I),X=I.material;if(Array.isArray(X)){const $=Y.groups;for(let q=0,rt=$.length;q<rt;q++){const k=$[q],R=X[k.materialIndex];if(R&&R.visible){const N=C(I,R,b,w);I.onBeforeShadow(i,I,U,D,Y,N,k),i.renderBufferDirect(D,null,Y,N,I,k),I.onAfterShadow(i,I,U,D,Y,N,k)}}}else if(X.visible){const $=C(I,X,b,w);I.onBeforeShadow(i,I,U,D,Y,$,null),i.renderBufferDirect(D,null,Y,$,I,null),I.onAfterShadow(i,I,U,D,Y,$,null)}}const G=I.children;for(let Y=0,X=G.length;Y<X;Y++)y(G[Y],U,D,b,w)}function P(I){I.target.removeEventListener("dispose",P);for(const D in c){const b=c[D],w=I.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const Wy={[zu]:Uu,[Nu]:Ou,[Fu]:ku,[pl]:Bu,[Uu]:zu,[Ou]:Nu,[ku]:Fu,[Bu]:pl};function Xy(i,t){function e(){let j=!1;const Qt=new Fi;let gt=null;const Vt=new Fi(0,0,0,0);return{setMask:function(fe){gt!==fe&&!j&&(i.colorMask(fe,fe,fe,fe),gt=fe)},setLocked:function(fe){j=fe},setClear:function(fe,ne,Le,nn,cn){cn===!0&&(fe*=nn,ne*=nn,Le*=nn),Qt.set(fe,ne,Le,nn),Vt.equals(Qt)===!1&&(i.clearColor(fe,ne,Le,nn),Vt.copy(Qt))},reset:function(){j=!1,gt=null,Vt.set(-1,0,0,0)}}}function n(){let j=!1,Qt=!1,gt=null,Vt=null,fe=null;return{setReversed:function(ne){if(Qt!==ne){const Le=t.get("EXT_clip_control");Qt?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const nn=fe;fe=null,this.setClear(nn)}Qt=ne},getReversed:function(){return Qt},setTest:function(ne){ne?xt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ne){gt!==ne&&!j&&(i.depthMask(ne),gt=ne)},setFunc:function(ne){if(Qt&&(ne=Wy[ne]),Vt!==ne){switch(ne){case zu:i.depthFunc(i.NEVER);break;case Uu:i.depthFunc(i.ALWAYS);break;case Nu:i.depthFunc(i.LESS);break;case pl:i.depthFunc(i.LEQUAL);break;case Fu:i.depthFunc(i.EQUAL);break;case Bu:i.depthFunc(i.GEQUAL);break;case Ou:i.depthFunc(i.GREATER);break;case ku:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=ne}},setLocked:function(ne){j=ne},setClear:function(ne){fe!==ne&&(Qt&&(ne=1-ne),i.clearDepth(ne),fe=ne)},reset:function(){j=!1,gt=null,Vt=null,fe=null,Qt=!1}}}function s(){let j=!1,Qt=null,gt=null,Vt=null,fe=null,ne=null,Le=null,nn=null,cn=null;return{setTest:function(Ne){j||(Ne?xt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Ne){Qt!==Ne&&!j&&(i.stencilMask(Ne),Qt=Ne)},setFunc:function(Ne,On,Fe){(gt!==Ne||Vt!==On||fe!==Fe)&&(i.stencilFunc(Ne,On,Fe),gt=Ne,Vt=On,fe=Fe)},setOp:function(Ne,On,Fe){(ne!==Ne||Le!==On||nn!==Fe)&&(i.stencilOp(Ne,On,Fe),ne=Ne,Le=On,nn=Fe)},setLocked:function(Ne){j=Ne},setClear:function(Ne){cn!==Ne&&(i.clearStencil(Ne),cn=Ne)},reset:function(){j=!1,Qt=null,gt=null,Vt=null,fe=null,ne=null,Le=null,nn=null,cn=null}}}const o=new e,a=new n,r=new s,l=new WeakMap,c=new WeakMap;let h={},d={},p=new WeakMap,x=[],v=null,_=!1,f=null,m=null,E=null,C=null,y=null,P=null,I=null,U=new Ut(0,0,0),D=0,b=!1,w=null,L=null,G=null,Y=null,X=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,rt=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=rt>=1):k.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=rt>=2);let R=null,N={};const H=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),lt=new Fi().fromArray(H),Z=new Fi().fromArray(nt);function K(j,Qt,gt,Vt){const fe=new Uint8Array(4),ne=i.createTexture();i.bindTexture(j,ne),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<gt;Le++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Qt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Qt+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ne}const ht={};ht[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),xt(i.DEPTH_TEST),a.setFunc(pl),wt(!1),St(Ud),xt(i.CULL_FACE),T(er);function xt(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function ut(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function at(j,Qt){return d[j]!==Qt?(i.bindFramebuffer(j,Qt),d[j]=Qt,j===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Qt),j===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Qt),!0):!1}function ft(j,Qt){let gt=x,Vt=!1;if(j){gt=p.get(Qt),gt===void 0&&(gt=[],p.set(Qt,gt));const fe=j.textures;if(gt.length!==fe.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Le=fe.length;ne<Le;ne++)gt[ne]=i.COLOR_ATTACHMENT0+ne;gt.length=fe.length,Vt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(gt)}function Q(j){return v!==j?(i.useProgram(j),v=j,!0):!1}const te={[Sa]:i.FUNC_ADD,[Ig]:i.FUNC_SUBTRACT,[Dg]:i.FUNC_REVERSE_SUBTRACT};te[zg]=i.MIN,te[Ug]=i.MAX;const W={[Ng]:i.ZERO,[x0]:i.ONE,[Fg]:i.SRC_COLOR,[hh]:i.SRC_ALPHA,[Hg]:i.SRC_ALPHA_SATURATE,[Vg]:i.DST_COLOR,[Og]:i.DST_ALPHA,[Bg]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[Gg]:i.ONE_MINUS_DST_COLOR,[kg]:i.ONE_MINUS_DST_ALPHA,[Wg]:i.CONSTANT_COLOR,[Xg]:i.ONE_MINUS_CONSTANT_COLOR,[Yg]:i.CONSTANT_ALPHA,[qg]:i.ONE_MINUS_CONSTANT_ALPHA};function T(j,Qt,gt,Vt,fe,ne,Le,nn,cn,Ne){if(j===er){_===!0&&(ut(i.BLEND),_=!1);return}if(_===!1&&(xt(i.BLEND),_=!0),j!==g0){if(j!==f||Ne!==b){if((m!==Sa||y!==Sa)&&(i.blendEquation(i.FUNC_ADD),m=Sa,y=Sa),Ne)switch(j){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}E=null,C=null,P=null,I=null,U.set(0,0,0),D=0,f=j,b=Ne}return}fe=fe||Qt,ne=ne||gt,Le=Le||Vt,(Qt!==m||fe!==y)&&(i.blendEquationSeparate(te[Qt],te[fe]),m=Qt,y=fe),(gt!==E||Vt!==C||ne!==P||Le!==I)&&(i.blendFuncSeparate(W[gt],W[Vt],W[ne],W[Le]),E=gt,C=Vt,P=ne,I=Le),(nn.equals(U)===!1||cn!==D)&&(i.blendColor(nn.r,nn.g,nn.b,cn),U.copy(nn),D=cn),f=j,b=!1}function _t(j,Qt){j.side===yo?ut(i.CULL_FACE):xt(i.CULL_FACE);let gt=j.side===po;Qt&&(gt=!gt),wt(gt),j.blending===Tr&&j.transparent===!1?T(er):T(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),o.setMask(j.colorWrite);const Vt=j.stencilWrite;r.setTest(Vt),Vt&&(r.setMask(j.stencilWriteMask),r.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),r.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),se(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(j){w!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),w=j)}function St(j){j!==Pg?(xt(i.CULL_FACE),j!==L&&(j===Ud?i.cullFace(i.BACK):j===Rg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=j}function At(j){j!==G&&(q&&i.lineWidth(j),G=j)}function se(j,Qt,gt){j?(xt(i.POLYGON_OFFSET_FILL),(Y!==Qt||X!==gt)&&(i.polygonOffset(Qt,gt),Y=Qt,X=gt)):ut(i.POLYGON_OFFSET_FILL)}function Tt(j){j?xt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function z(j){j===void 0&&(j=i.TEXTURE0+$-1),R!==j&&(i.activeTexture(j),R=j)}function A(j,Qt,gt){gt===void 0&&(R===null?gt=i.TEXTURE0+$-1:gt=R);let Vt=N[gt];Vt===void 0&&(Vt={type:void 0,texture:void 0},N[gt]=Vt),(Vt.type!==j||Vt.texture!==Qt)&&(R!==gt&&(i.activeTexture(gt),R=gt),i.bindTexture(j,Qt||ht[j]),Vt.type=j,Vt.texture=Qt)}function st(){const j=N[R];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function V(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function F(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Rt(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ft(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(j){lt.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),lt.copy(j))}function $t(j){Z.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function me(j,Qt){let gt=c.get(Qt);gt===void 0&&(gt=new WeakMap,c.set(Qt,gt));let Vt=gt.get(j);Vt===void 0&&(Vt=i.getUniformBlockIndex(Qt,j.name),gt.set(j,Vt))}function Yt(j,Qt){const Vt=c.get(Qt).get(j);l.get(Qt)!==Vt&&(i.uniformBlockBinding(Qt,Vt,j.__bindingPointIndex),l.set(Qt,Vt))}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},R=null,N={},d={},p=new WeakMap,x=[],v=null,_=!1,f=null,m=null,E=null,C=null,y=null,P=null,I=null,U=new Ut(0,0,0),D=0,b=!1,w=null,L=null,G=null,Y=null,X=null,lt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:xt,disable:ut,bindFramebuffer:at,drawBuffers:ft,useProgram:Q,setBlending:T,setMaterial:_t,setFlipSided:wt,setCullFace:St,setLineWidth:At,setPolygonOffset:se,setScissorTest:Tt,activeTexture:z,bindTexture:A,unbindTexture:st,compressedTexImage2D:bt,compressedTexImage3D:Gt,texImage2D:Ft,texImage3D:xe,updateUBOMapping:me,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:Rt,texSubImage2D:V,texSubImage3D:F,compressedTexSubImage2D:ct,compressedTexSubImage3D:it,scissor:ue,viewport:$t,reset:Ee}}function Yy(i,t,e,n,s,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new un,h=new WeakMap;let d;const p=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(z,A){return x?new OffscreenCanvas(z,A):ic("canvas")}function _(z,A,st){let bt=1;const Gt=Tt(z);if((Gt.width>st||Gt.height>st)&&(bt=st/Math.max(Gt.width,Gt.height)),bt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const V=Math.floor(bt*Gt.width),F=Math.floor(bt*Gt.height);d===void 0&&(d=v(V,F));const ct=A?v(V,F):d;return ct.width=V,ct.height=F,ct.getContext("2d").drawImage(z,0,0,V,F),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Gt.width+"x"+Gt.height+") to ("+V+"x"+F+")."),ct}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Gt.width+"x"+Gt.height+")."),z;return z}function f(z){return z.generateMipmaps}function m(z){i.generateMipmap(z)}function E(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(z,A,st,bt,Gt=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let V=A;if(A===i.RED&&(st===i.FLOAT&&(V=i.R32F),st===i.HALF_FLOAT&&(V=i.R16F),st===i.UNSIGNED_BYTE&&(V=i.R8)),A===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(V=i.R8UI),st===i.UNSIGNED_SHORT&&(V=i.R16UI),st===i.UNSIGNED_INT&&(V=i.R32UI),st===i.BYTE&&(V=i.R8I),st===i.SHORT&&(V=i.R16I),st===i.INT&&(V=i.R32I)),A===i.RG&&(st===i.FLOAT&&(V=i.RG32F),st===i.HALF_FLOAT&&(V=i.RG16F),st===i.UNSIGNED_BYTE&&(V=i.RG8)),A===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(V=i.RG8UI),st===i.UNSIGNED_SHORT&&(V=i.RG16UI),st===i.UNSIGNED_INT&&(V=i.RG32UI),st===i.BYTE&&(V=i.RG8I),st===i.SHORT&&(V=i.RG16I),st===i.INT&&(V=i.RG32I)),A===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(V=i.RGB8UI),st===i.UNSIGNED_SHORT&&(V=i.RGB16UI),st===i.UNSIGNED_INT&&(V=i.RGB32UI),st===i.BYTE&&(V=i.RGB8I),st===i.SHORT&&(V=i.RGB16I),st===i.INT&&(V=i.RGB32I)),A===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),st===i.UNSIGNED_INT&&(V=i.RGBA32UI),st===i.BYTE&&(V=i.RGBA8I),st===i.SHORT&&(V=i.RGBA16I),st===i.INT&&(V=i.RGBA32I)),A===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),A===i.RGBA){const F=Gt?uh:Ei.getTransfer(bt);st===i.FLOAT&&(V=i.RGBA32F),st===i.HALF_FLOAT&&(V=i.RGBA16F),st===i.UNSIGNED_BYTE&&(V=F===Xi?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(z,A){let st;return z?A===null||A===ir||A===xl?st=i.DEPTH24_STENCIL8:A===ha?st=i.DEPTH32F_STENCIL8:A===ec&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ir||A===xl?st=i.DEPTH_COMPONENT24:A===ha?st=i.DEPTH_COMPONENT32F:A===ec&&(st=i.DEPTH_COMPONENT16),st}function P(z,A){return f(z)===!0||z.isFramebufferTexture&&z.minFilter!==qs&&z.minFilter!==Ps?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function I(z){const A=z.target;A.removeEventListener("dispose",I),D(A),A.isVideoTexture&&h.delete(A)}function U(z){const A=z.target;A.removeEventListener("dispose",U),w(A)}function D(z){const A=n.get(z);if(A.__webglInit===void 0)return;const st=z.source,bt=p.get(st);if(bt){const Gt=bt[A.__cacheKey];Gt.usedTimes--,Gt.usedTimes===0&&b(z),Object.keys(bt).length===0&&p.delete(st)}n.remove(z)}function b(z){const A=n.get(z);i.deleteTexture(A.__webglTexture);const st=z.source,bt=p.get(st);delete bt[A.__cacheKey],a.memory.textures--}function w(z){const A=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(A.__webglFramebuffer[bt]))for(let Gt=0;Gt<A.__webglFramebuffer[bt].length;Gt++)i.deleteFramebuffer(A.__webglFramebuffer[bt][Gt]);else i.deleteFramebuffer(A.__webglFramebuffer[bt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[bt])}else{if(Array.isArray(A.__webglFramebuffer))for(let bt=0;bt<A.__webglFramebuffer.length;bt++)i.deleteFramebuffer(A.__webglFramebuffer[bt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let bt=0;bt<A.__webglColorRenderbuffer.length;bt++)A.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[bt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const st=z.textures;for(let bt=0,Gt=st.length;bt<Gt;bt++){const V=n.get(st[bt]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(st[bt])}n.remove(z)}let L=0;function G(){L=0}function Y(){const z=L;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),L+=1,z}function X(z){const A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function $(z,A){const st=n.get(z);if(z.isVideoTexture&&At(z),z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){const bt=z.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(st,z,A);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+A)}function q(z,A){const st=n.get(z);if(z.version>0&&st.__version!==z.version){Z(st,z,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+A)}function rt(z,A){const st=n.get(z);if(z.version>0&&st.__version!==z.version){Z(st,z,A);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+A)}function k(z,A){const st=n.get(z);if(z.version>0&&st.__version!==z.version){K(st,z,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+A)}const R={[ba]:i.REPEAT,[Ys]:i.CLAMP_TO_EDGE,[Hu]:i.MIRRORED_REPEAT},N={[qs]:i.NEAREST,[nx]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[Ps]:i.LINEAR,[kh]:i.LINEAR_MIPMAP_NEAREST,[Ja]:i.LINEAR_MIPMAP_LINEAR},H={[sx]:i.NEVER,[hx]:i.ALWAYS,[ox]:i.LESS,[D0]:i.LEQUAL,[ax]:i.EQUAL,[cx]:i.GEQUAL,[rx]:i.GREATER,[lx]:i.NOTEQUAL};function nt(z,A){if(A.type===ha&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ps||A.magFilter===kh||A.magFilter===wc||A.magFilter===Ja||A.minFilter===Ps||A.minFilter===kh||A.minFilter===wc||A.minFilter===Ja)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,R[A.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,R[A.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,R[A.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,N[A.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,N[A.minFilter]),A.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===qs||A.minFilter!==wc&&A.minFilter!==Ja||A.type===ha&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(z,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function lt(z,A){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",I));const bt=A.source;let Gt=p.get(bt);Gt===void 0&&(Gt={},p.set(bt,Gt));const V=X(A);if(V!==z.__cacheKey){Gt[V]===void 0&&(Gt[V]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),Gt[V].usedTimes++;const F=Gt[z.__cacheKey];F!==void 0&&(Gt[z.__cacheKey].usedTimes--,F.usedTimes===0&&b(A)),z.__cacheKey=V,z.__webglTexture=Gt[V].texture}return st}function Z(z,A,st){let bt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(bt=i.TEXTURE_3D);const Gt=lt(z,A),V=A.source;e.bindTexture(bt,z.__webglTexture,i.TEXTURE0+st);const F=n.get(V);if(V.version!==F.__version||Gt===!0){e.activeTexture(i.TEXTURE0+st);const ct=Ei.getPrimaries(Ei.workingColorSpace),it=A.colorSpace===Io?null:Ei.getPrimaries(A.colorSpace),jt=A.colorSpace===Io||ct===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Rt=_(A.image,!1,s.maxTextureSize);Rt=se(A,Rt);const Ft=o.convert(A.format,A.colorSpace),xe=o.convert(A.type);let ue=C(A.internalFormat,Ft,xe,A.colorSpace,A.isVideoTexture);nt(bt,A);let $t;const me=A.mipmaps,Yt=A.isVideoTexture!==!0,Ee=F.__version===void 0||Gt===!0,j=V.dataReady,Qt=P(A,Rt);if(A.isDepthTexture)ue=y(A.format===vl,A.type),Ee&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,ue,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,ue,Rt.width,Rt.height,0,Ft,xe,null));else if(A.isDataTexture)if(me.length>0){Yt&&Ee&&e.texStorage2D(i.TEXTURE_2D,Qt,ue,me[0].width,me[0].height);for(let gt=0,Vt=me.length;gt<Vt;gt++)$t=me[gt],Yt?j&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,Ft,xe,$t.data):e.texImage2D(i.TEXTURE_2D,gt,ue,$t.width,$t.height,0,Ft,xe,$t.data);A.generateMipmaps=!1}else Yt?(Ee&&e.texStorage2D(i.TEXTURE_2D,Qt,ue,Rt.width,Rt.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Ft,xe,Rt.data)):e.texImage2D(i.TEXTURE_2D,0,ue,Rt.width,Rt.height,0,Ft,xe,Rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Yt&&Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,ue,me[0].width,me[0].height,Rt.depth);for(let gt=0,Vt=me.length;gt<Vt;gt++)if($t=me[gt],A.format!==Do)if(Ft!==null)if(Yt){if(j)if(A.layerUpdates.size>0){const fe=xp($t.width,$t.height,A.format,A.type);for(const ne of A.layerUpdates){const Le=$t.data.subarray(ne*fe/$t.data.BYTES_PER_ELEMENT,(ne+1)*fe/$t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,ne,$t.width,$t.height,1,Ft,Le)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,$t.width,$t.height,Rt.depth,Ft,$t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,ue,$t.width,$t.height,Rt.depth,0,$t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,$t.width,$t.height,Rt.depth,Ft,xe,$t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,ue,$t.width,$t.height,Rt.depth,0,Ft,xe,$t.data)}else{Yt&&Ee&&e.texStorage2D(i.TEXTURE_2D,Qt,ue,me[0].width,me[0].height);for(let gt=0,Vt=me.length;gt<Vt;gt++)$t=me[gt],A.format!==Do?Ft!==null?Yt?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,Ft,$t.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,ue,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?j&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,Ft,xe,$t.data):e.texImage2D(i.TEXTURE_2D,gt,ue,$t.width,$t.height,0,Ft,xe,$t.data)}else if(A.isDataArrayTexture)if(Yt){if(Ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,ue,Rt.width,Rt.height,Rt.depth),j)if(A.layerUpdates.size>0){const gt=xp(Rt.width,Rt.height,A.format,A.type);for(const Vt of A.layerUpdates){const fe=Rt.data.subarray(Vt*gt/Rt.data.BYTES_PER_ELEMENT,(Vt+1)*gt/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,Rt.width,Rt.height,1,Ft,xe,fe)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,xe,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,Rt.width,Rt.height,Rt.depth,0,Ft,xe,Rt.data);else if(A.isData3DTexture)Yt?(Ee&&e.texStorage3D(i.TEXTURE_3D,Qt,ue,Rt.width,Rt.height,Rt.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Ft,xe,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,ue,Rt.width,Rt.height,Rt.depth,0,Ft,xe,Rt.data);else if(A.isFramebufferTexture){if(Ee)if(Yt)e.texStorage2D(i.TEXTURE_2D,Qt,ue,Rt.width,Rt.height);else{let gt=Rt.width,Vt=Rt.height;for(let fe=0;fe<Qt;fe++)e.texImage2D(i.TEXTURE_2D,fe,ue,gt,Vt,0,Ft,xe,null),gt>>=1,Vt>>=1}}else if(me.length>0){if(Yt&&Ee){const gt=Tt(me[0]);e.texStorage2D(i.TEXTURE_2D,Qt,ue,gt.width,gt.height)}for(let gt=0,Vt=me.length;gt<Vt;gt++)$t=me[gt],Yt?j&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ft,xe,$t):e.texImage2D(i.TEXTURE_2D,gt,ue,Ft,xe,$t);A.generateMipmaps=!1}else if(Yt){if(Ee){const gt=Tt(Rt);e.texStorage2D(i.TEXTURE_2D,Qt,ue,gt.width,gt.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,xe,Rt)}else e.texImage2D(i.TEXTURE_2D,0,ue,Ft,xe,Rt);f(A)&&m(bt),F.__version=V.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function K(z,A,st){if(A.image.length!==6)return;const bt=lt(z,A),Gt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+st);const V=n.get(Gt);if(Gt.version!==V.__version||bt===!0){e.activeTexture(i.TEXTURE0+st);const F=Ei.getPrimaries(Ei.workingColorSpace),ct=A.colorSpace===Io?null:Ei.getPrimaries(A.colorSpace),it=A.colorSpace===Io||F===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const jt=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,Ft=[];for(let Vt=0;Vt<6;Vt++)!jt&&!Rt?Ft[Vt]=_(A.image[Vt],!0,s.maxCubemapSize):Ft[Vt]=Rt?A.image[Vt].image:A.image[Vt],Ft[Vt]=se(A,Ft[Vt]);const xe=Ft[0],ue=o.convert(A.format,A.colorSpace),$t=o.convert(A.type),me=C(A.internalFormat,ue,$t,A.colorSpace),Yt=A.isVideoTexture!==!0,Ee=V.__version===void 0||bt===!0,j=Gt.dataReady;let Qt=P(A,xe);nt(i.TEXTURE_CUBE_MAP,A);let gt;if(jt){Yt&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,me,xe.width,xe.height);for(let Vt=0;Vt<6;Vt++){gt=Ft[Vt].mipmaps;for(let fe=0;fe<gt.length;fe++){const ne=gt[fe];A.format!==Do?ue!==null?Yt?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,0,0,ne.width,ne.height,ue,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,me,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,0,0,ne.width,ne.height,ue,$t,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe,me,ne.width,ne.height,0,ue,$t,ne.data)}}}else{if(gt=A.mipmaps,Yt&&Ee){gt.length>0&&Qt++;const Vt=Tt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,me,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(Rt){Yt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ft[Vt].width,Ft[Vt].height,ue,$t,Ft[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,me,Ft[Vt].width,Ft[Vt].height,0,ue,$t,Ft[Vt].data);for(let fe=0;fe<gt.length;fe++){const Le=gt[fe].image[Vt].image;Yt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,0,0,Le.width,Le.height,ue,$t,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,me,Le.width,Le.height,0,ue,$t,Le.data)}}else{Yt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ue,$t,Ft[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,me,ue,$t,Ft[Vt]);for(let fe=0;fe<gt.length;fe++){const ne=gt[fe];Yt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,0,0,ue,$t,ne.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,fe+1,me,ue,$t,ne.image[Vt])}}}f(A)&&m(i.TEXTURE_CUBE_MAP),V.__version=Gt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function ht(z,A,st,bt,Gt,V){const F=o.convert(st.format,st.colorSpace),ct=o.convert(st.type),it=C(st.internalFormat,F,ct,st.colorSpace),jt=n.get(A),Rt=n.get(st);if(Rt.__renderTarget=A,!jt.__hasExternalTextures){const Ft=Math.max(1,A.width>>V),xe=Math.max(1,A.height>>V);Gt===i.TEXTURE_3D||Gt===i.TEXTURE_2D_ARRAY?e.texImage3D(Gt,V,it,Ft,xe,A.depth,0,F,ct,null):e.texImage2D(Gt,V,it,Ft,xe,0,F,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,z),St(A)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,Gt,Rt.__webglTexture,0,wt(A)):(Gt===i.TEXTURE_2D||Gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,Gt,Rt.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(z,A,st){if(i.bindRenderbuffer(i.RENDERBUFFER,z),A.depthBuffer){const bt=A.depthTexture,Gt=bt&&bt.isDepthTexture?bt.type:null,V=y(A.stencilBuffer,Gt),F=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=wt(A);St(A)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,V,A.width,A.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,V,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,V,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,z)}else{const bt=A.textures;for(let Gt=0;Gt<bt.length;Gt++){const V=bt[Gt],F=o.convert(V.format,V.colorSpace),ct=o.convert(V.type),it=C(V.internalFormat,F,ct,V.colorSpace),jt=wt(A);st&&St(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,it,A.width,A.height):St(A)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(z,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const bt=n.get(A.depthTexture);bt.__renderTarget=A,(!bt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),$(A.depthTexture,0);const Gt=bt.__webglTexture,V=wt(A);if(A.depthTexture.format===Ar)St(A)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Gt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Gt,0);else if(A.depthTexture.format===vl)St(A)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Gt,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Gt,0);else throw new Error("Unknown depthTexture format")}function at(z){const A=n.get(z),st=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){const bt=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),bt){const Gt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,bt.removeEventListener("dispose",Gt)};bt.addEventListener("dispose",Gt),A.__depthDisposeCallback=Gt}A.__boundDepthTexture=bt}if(z.depthTexture&&!A.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ut(A.__webglFramebuffer,z)}else if(st){A.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[bt]),A.__webglDepthbuffer[bt]===void 0)A.__webglDepthbuffer[bt]=i.createRenderbuffer(),xt(A.__webglDepthbuffer[bt],z,!1);else{const Gt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=A.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,V)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),xt(A.__webglDepthbuffer,z,!1);else{const bt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,Gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(z,A,st){const bt=n.get(z);A!==void 0&&ht(bt.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&at(z)}function Q(z){const A=z.texture,st=n.get(z),bt=n.get(A);z.addEventListener("dispose",U);const Gt=z.textures,V=z.isWebGLCubeRenderTarget===!0,F=Gt.length>1;if(F||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=A.version,a.memory.textures++),V){st.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer[ct]=[];for(let it=0;it<A.mipmaps.length;it++)st.__webglFramebuffer[ct][it]=i.createFramebuffer()}else st.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)st.__webglFramebuffer[ct]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(F)for(let ct=0,it=Gt.length;ct<it;ct++){const jt=n.get(Gt[ct]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&St(z)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let ct=0;ct<Gt.length;ct++){const it=Gt[ct];st.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[ct]);const jt=o.convert(it.format,it.colorSpace),Rt=o.convert(it.type),Ft=C(it.internalFormat,jt,Rt,it.colorSpace,z.isXRRenderTarget===!0),xe=wt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Ft,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,st.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)ht(st.__webglFramebuffer[ct][it],z,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,it);else ht(st.__webglFramebuffer[ct],z,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);f(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(F){for(let ct=0,it=Gt.length;ct<it;ct++){const jt=Gt[ct],Rt=n.get(jt);e.bindTexture(i.TEXTURE_2D,Rt.__webglTexture),nt(i.TEXTURE_2D,jt),ht(st.__webglFramebuffer,z,jt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),f(jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ct=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,bt.__webglTexture),nt(ct,A),A.mipmaps&&A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)ht(st.__webglFramebuffer[it],z,A,i.COLOR_ATTACHMENT0,ct,it);else ht(st.__webglFramebuffer,z,A,i.COLOR_ATTACHMENT0,ct,0);f(A)&&m(ct),e.unbindTexture()}z.depthBuffer&&at(z)}function te(z){const A=z.textures;for(let st=0,bt=A.length;st<bt;st++){const Gt=A[st];if(f(Gt)){const V=E(z),F=n.get(Gt).__webglTexture;e.bindTexture(V,F),m(V),e.unbindTexture()}}}const W=[],T=[];function _t(z){if(z.samples>0){if(St(z)===!1){const A=z.textures,st=z.width,bt=z.height;let Gt=i.COLOR_BUFFER_BIT;const V=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(z),ct=A.length>1;if(ct)for(let it=0;it<A.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let it=0;it<A.length;it++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Gt|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Gt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);const jt=n.get(A[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,st,bt,0,0,st,bt,Gt,i.NEAREST),l===!0&&(W.length=0,T.length=0,W.push(i.COLOR_ATTACHMENT0+it),z.depthBuffer&&z.resolveDepthBuffer===!1&&(W.push(V),T.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let it=0;it<A.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,F.__webglColorRenderbuffer[it]);const jt=n.get(A[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){const A=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function wt(z){return Math.min(s.maxSamples,z.samples)}function St(z){const A=n.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function At(z){const A=a.render.frame;h.get(z)!==A&&(h.set(z,A),z.update())}function se(z,A){const st=z.colorSpace,bt=z.format,Gt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||st!==sr&&st!==Io&&(Ei.getTransfer(st)===Xi?(bt!==Do||Gt!==Ko)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),A}function Tt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=k,this.rebindTextures=ft,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function qy(i,t){function e(n,s=Io){let o;const a=Ei.getTransfer(s);if(n===Ko)return i.UNSIGNED_BYTE;if(n===If)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Df)return i.UNSIGNED_SHORT_5_5_5_1;if(n===S0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===y0)return i.BYTE;if(n===w0)return i.SHORT;if(n===ec)return i.UNSIGNED_SHORT;if(n===Lf)return i.INT;if(n===ir)return i.UNSIGNED_INT;if(n===ha)return i.FLOAT;if(n===Ml)return i.HALF_FLOAT;if(n===b0)return i.ALPHA;if(n===E0)return i.RGB;if(n===Do)return i.RGBA;if(n===T0)return i.LUMINANCE;if(n===A0)return i.LUMINANCE_ALPHA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===vl)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===zf)return i.RED_INTEGER;if(n===C0)return i.RG;if(n===Uf)return i.RG_INTEGER;if(n===Nf)return i.RGBA_INTEGER;if(n===ih||n===sh||n===oh||n===ah)if(a===Xi)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ih)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ah)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ih)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oh)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ah)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wu||n===Xu||n===Yu||n===qu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Wu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zu||n===ju||n===Ku)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Zu||n===ju)return a===Xi?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ku)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$u||n===Qu||n===Ju||n===tf||n===ef||n===nf||n===sf||n===of||n===af||n===rf||n===lf||n===cf||n===hf||n===uf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===$u)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qu)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ju)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ef)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===of)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===af)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uf)return a===Xi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===ff||n===df)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===rh)return a===Xi?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ff)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===df)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===P0||n===pf||n===mf||n===gf)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===rh)return o.COMPRESSED_RED_RGTC1_EXT;if(n===pf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xl?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`;class Ky{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Zs,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rs({vertexShader:Zy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new sc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $y extends Cr{constructor(t,e){super();const n=this;let s=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,d=null,p=null,x=null,v=null;const _=new Ky,f=e.getContextAttributes();let m=null,E=null;const C=[],y=[],P=new un;let I=null;const U=new Lo;U.viewport=new Fi;const D=new Lo;D.viewport=new Fi;const b=[U,D],w=new xv;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=C[Z];return K===void 0&&(K=new au,C[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=C[Z];return K===void 0&&(K=new au,C[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=C[Z];return K===void 0&&(K=new au,C[Z]=K),K.getHandSpace()};function Y(Z){const K=y.indexOf(Z.inputSource);if(K===-1)return;const ht=C[K];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||a),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<C.length;Z++){const K=y[Z];K!==null&&(y[Z]=null,C[Z].disconnect(K))}L=null,G=null,_.reset(),t.setRenderTarget(m),x=null,p=null,d=null,s=null,E=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),f.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,xt=null,ut=null;f.depth&&(ut=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=f.stencil?vl:Ar,xt=f.stencil?xl:ir);const at={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:o};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new Ra(p.textureWidth,p.textureHeight,{format:Do,type:Ko,depthTexture:new Vf(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ht={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new Ra(x.framebufferWidth,x.framebufferHeight,{format:Do,type:Ko,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let K=0;K<Z.removed.length;K++){const ht=Z.removed[K],xt=y.indexOf(ht);xt>=0&&(y[xt]=null,C[xt].disconnect(ht))}for(let K=0;K<Z.added.length;K++){const ht=Z.added[K];let xt=y.indexOf(ht);if(xt===-1){for(let at=0;at<C.length;at++)if(at>=y.length){y.push(ht),xt=at;break}else if(y[at]===null){y[at]=ht,xt=at;break}if(xt===-1)break}const ut=C[xt];ut&&ut.connect(ht)}}const q=new S,rt=new S;function k(Z,K,ht){q.setFromMatrixPosition(K.matrixWorld),rt.setFromMatrixPosition(ht.matrixWorld);const xt=q.distanceTo(rt),ut=K.projectionMatrix.elements,at=ht.projectionMatrix.elements,ft=ut[14]/(ut[10]-1),Q=ut[14]/(ut[10]+1),te=(ut[9]+1)/ut[5],W=(ut[9]-1)/ut[5],T=(ut[8]-1)/ut[0],_t=(at[8]+1)/at[0],wt=ft*T,St=ft*_t,At=xt/(-T+_t),se=At*-T;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(se),Z.translateZ(At),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ut[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=ft+At,z=Q+At,A=wt-se,st=St+(xt-se),bt=te*Q/z*Tt,Gt=W*Q/z*Tt;Z.projectionMatrix.makePerspective(A,st,bt,Gt,Tt,z),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function R(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,ht=Z.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),w.near=D.near=U.near=K,w.far=D.far=U.far=ht,(L!==w.near||G!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,G=w.far),U.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,w.layers.mask=U.layers.mask|D.layers.mask;const xt=Z.parent,ut=w.cameras;R(w,xt);for(let at=0;at<ut.length;at++)R(ut[at],xt);ut.length===2?k(w,U,D):w.projectionMatrix.copy(U.projectionMatrix),N(Z,w,xt)};function N(Z,K,ht){ht===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let H=null;function nt(Z,K){if(h=K.getViewerPose(c||a),v=K,h!==null){const ht=h.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let xt=!1;ht.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let ft=0;ft<ht.length;ft++){const Q=ht[ft];let te=null;if(x!==null)te=x.getViewport(Q);else{const T=d.getViewSubImage(p,Q);te=T.viewport,ft===0&&(t.setRenderTargetTextures(E,T.colorTexture,p.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(E))}let W=b[ft];W===void 0&&(W=new Lo,W.layers.enable(ft),W.viewport=new Fi,b[ft]=W),W.matrix.fromArray(Q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(te.x,te.y,te.width,te.height),ft===0&&(w.matrix.copy(W.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(W)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const ft=d.getDepthInformation(ht[0]);ft&&ft.isValid&&ft.texture&&_.init(t,ft,s.renderState)}}for(let ht=0;ht<C.length;ht++){const xt=y[ht],ut=C[ht];xt!==null&&ut!==void 0&&ut.update(xt,K,c||a)}H&&H(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}const lt=new K0;lt.setAnimationLoop(nt),this.setAnimationLoop=function(Z){H=Z},this.dispose=function(){}}}const mr=new no,Qy=new Dn;function Jy(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,O0(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,E,C,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(f,m):m.isMeshToonMaterial?(o(f,m),d(f,m)):m.isMeshPhongMaterial?(o(f,m),h(f,m)):m.isMeshStandardMaterial?(o(f,m),p(f,m),m.isMeshPhysicalMaterial&&x(f,m,y)):m.isMeshMatcapMaterial?(o(f,m),v(f,m)):m.isMeshDepthMaterial?o(f,m):m.isMeshDistanceMaterial?(o(f,m),_(f,m)):m.isMeshNormalMaterial?o(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&r(f,m)):m.isPointsMaterial?l(f,m,E,C):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===po&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===po&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const E=t.get(m),C=E.envMap,y=E.envMapRotation;C&&(f.envMap.value=C,mr.copy(y),mr.x*=-1,mr.y*=-1,mr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),f.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(mr)),f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function r(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,E,C){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*E,f.scale.value=C*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,E){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===po&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const E=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tw(i,t,e,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,C){const y=C.program;n.uniformBlockBinding(E,y)}function c(E,C){let y=s[E.id];y===void 0&&(v(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",f));const P=C.program;n.updateUBOMapping(E,P);const I=t.render.frame;o[E.id]!==I&&(p(E),o[E.id]=I)}function h(E){const C=d();E.__bindingPointIndex=C;const y=i.createBuffer(),P=E.__size,I=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,y),y}function d(){for(let E=0;E<r;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const C=s[E.id],y=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let I=0,U=y.length;I<U;I++){const D=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,w=D.length;b<w;b++){const L=D[b];if(x(L,I,b,P)===!0){const G=L.__offset,Y=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let $=0;$<Y.length;$++){const q=Y[$],rt=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,G+X,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,X),X+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(E,C,y,P){const I=E.value,U=C+"_"+y;if(P[U]===void 0)return typeof I=="number"||typeof I=="boolean"?P[U]=I:P[U]=I.clone(),!0;{const D=P[U];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return P[U]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function v(E){const C=E.uniforms;let y=0;const P=16;for(let U=0,D=C.length;U<D;U++){const b=Array.isArray(C[U])?C[U]:[C[U]];for(let w=0,L=b.length;w<L;w++){const G=b[w],Y=Array.isArray(G.value)?G.value:[G.value];for(let X=0,$=Y.length;X<$;X++){const q=Y[X],rt=_(q),k=y%P,R=k%rt.boundary,N=k+R;y+=R,N!==0&&P-N<rt.storage&&(y+=P-N),G.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=rt.storage}}}const I=y%P;return I>0&&(y+=P-I),E.__size=y,E.__cache={},this}function _(E){const C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=48,C.storage=48):E.isMatrix4?(C.boundary=64,C.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),C}function f(E){const C=E.target;C.removeEventListener("dispose",f);const y=a.indexOf(C.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete o[C.id]}function m(){for(const E in s)i.deleteBuffer(s[E]);a=[],s={},o={}}return{bind:l,update:c,dispose:m}}class ew{constructor(t={}){const{canvas:e=Ax(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const v=new Uint32Array(4),_=new Int32Array(4);let f=null,m=null;const E=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vs,this.toneMapping=nr,this.toneMappingExposure=1;const y=this;let P=!1,I=0,U=0,D=null,b=-1,w=null;const L=new Fi,G=new Fi;let Y=null;const X=new Ut(0);let $=0,q=e.width,rt=e.height,k=1,R=null,N=null;const H=new Fi(0,0,q,rt),nt=new Fi(0,0,q,rt);let lt=!1;const Z=new dl;let K=!1,ht=!1;this.transmissionResolutionScale=1;const xt=new Dn,ut=new Dn,at=new S,ft=new Fi,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function W(){return D===null?k:1}let T=n;function _t(B,ot){return e.getContext(B,ot)}try{const B={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rf}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",ne,!1),T===null){const ot="webgl2";if(T=_t(ot,B),T===null)throw _t(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let wt,St,At,se,Tt,z,A,st,bt,Gt,V,F,ct,it,jt,Rt,Ft,xe,ue,$t,me,Yt,Ee,j;function Qt(){wt=new uM(T),wt.init(),Yt=new qy(T,wt),St=new sM(T,wt,t,Yt),At=new Xy(T,wt),St.reverseDepthBuffer&&p&&At.buffers.depth.setReversed(!0),se=new pM(T),Tt=new Iy,z=new Yy(T,wt,At,Tt,St,Yt,se),A=new aM(y),st=new hM(y),bt=new Mv(T),Ee=new nM(T,bt),Gt=new fM(T,bt,se,Ee),V=new gM(T,Gt,bt,se),ue=new mM(T,St,z),Rt=new oM(Tt),F=new Ly(y,A,st,wt,St,Ee,Rt),ct=new Jy(y,Tt),it=new zy,jt=new ky(wt),xe=new eM(y,A,st,At,V,x,l),Ft=new Hy(y,V,St),j=new tw(T,se,St,At),$t=new iM(T,wt,se),me=new dM(T,wt,se),se.programs=F.programs,y.capabilities=St,y.extensions=wt,y.properties=Tt,y.renderLists=it,y.shadowMap=Ft,y.state=At,y.info=se}Qt();const gt=new $y(y,T);this.xr=gt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const B=wt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=wt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(B){B!==void 0&&(k=B,this.setSize(q,rt,!1))},this.getSize=function(B){return B.set(q,rt)},this.setSize=function(B,ot,mt=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=B,rt=ot,e.width=Math.floor(B*k),e.height=Math.floor(ot*k),mt===!0&&(e.style.width=B+"px",e.style.height=ot+"px"),this.setViewport(0,0,B,ot)},this.getDrawingBufferSize=function(B){return B.set(q*k,rt*k).floor()},this.setDrawingBufferSize=function(B,ot,mt){q=B,rt=ot,k=mt,e.width=Math.floor(B*mt),e.height=Math.floor(ot*mt),this.setViewport(0,0,B,ot)},this.getCurrentViewport=function(B){return B.copy(L)},this.getViewport=function(B){return B.copy(H)},this.setViewport=function(B,ot,mt,It){B.isVector4?H.set(B.x,B.y,B.z,B.w):H.set(B,ot,mt,It),At.viewport(L.copy(H).multiplyScalar(k).round())},this.getScissor=function(B){return B.copy(nt)},this.setScissor=function(B,ot,mt,It){B.isVector4?nt.set(B.x,B.y,B.z,B.w):nt.set(B,ot,mt,It),At.scissor(G.copy(nt).multiplyScalar(k).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(B){At.setScissorTest(lt=B)},this.setOpaqueSort=function(B){R=B},this.setTransparentSort=function(B){N=B},this.getClearColor=function(B){return B.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(B=!0,ot=!0,mt=!0){let It=0;if(B){let dt=!1;if(D!==null){const we=D.texture.format;dt=we===Nf||we===Uf||we===zf}if(dt){const we=D.texture.type,Te=we===Ko||we===ir||we===ec||we===xl||we===If||we===Df,oe=xe.getClearColor(),De=xe.getClearAlpha(),Qe=oe.r,rn=oe.g,Ze=oe.b;Te?(v[0]=Qe,v[1]=rn,v[2]=Ze,v[3]=De,T.clearBufferuiv(T.COLOR,0,v)):(_[0]=Qe,_[1]=rn,_[2]=Ze,_[3]=De,T.clearBufferiv(T.COLOR,0,_))}else It|=T.COLOR_BUFFER_BIT}ot&&(It|=T.DEPTH_BUFFER_BIT),mt&&(It|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",ne,!1),xe.dispose(),it.dispose(),jt.dispose(),Tt.dispose(),A.dispose(),st.dispose(),V.dispose(),Ee.dispose(),j.dispose(),F.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Hn),gt.removeEventListener("sessionend",vi),zn.stop()};function Vt(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const B=se.autoReset,ot=Ft.enabled,mt=Ft.autoUpdate,It=Ft.needsUpdate,dt=Ft.type;Qt(),se.autoReset=B,Ft.enabled=ot,Ft.autoUpdate=mt,Ft.needsUpdate=It,Ft.type=dt}function ne(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Le(B){const ot=B.target;ot.removeEventListener("dispose",Le),nn(ot)}function nn(B){cn(B),Tt.remove(B)}function cn(B){const ot=Tt.get(B).programs;ot!==void 0&&(ot.forEach(function(mt){F.releaseProgram(mt)}),B.isShaderMaterial&&F.releaseShaderCache(B))}this.renderBufferDirect=function(B,ot,mt,It,dt,we){ot===null&&(ot=Q);const Te=dt.isMesh&&dt.matrixWorld.determinant()<0,oe=ji(B,ot,mt,It,dt);At.setMaterial(It,Te);let De=mt.index,Qe=1;if(It.wireframe===!0){if(De=Gt.getWireframeAttribute(mt),De===void 0)return;Qe=2}const rn=mt.drawRange,Ze=mt.attributes.position;let Pn=rn.start*Qe,ln=(rn.start+rn.count)*Qe;we!==null&&(Pn=Math.max(Pn,we.start*Qe),ln=Math.min(ln,(we.start+we.count)*Qe)),De!==null?(Pn=Math.max(Pn,0),ln=Math.min(ln,De.count)):Ze!=null&&(Pn=Math.max(Pn,0),ln=Math.min(ln,Ze.count));const ci=ln-Pn;if(ci<0||ci===1/0)return;Ee.setup(dt,It,oe,mt,De);let ti,wn=$t;if(De!==null&&(ti=bt.get(De),wn=me,wn.setIndex(ti)),dt.isMesh)It.wireframe===!0?(At.setLineWidth(It.wireframeLinewidth*W()),wn.setMode(T.LINES)):wn.setMode(T.TRIANGLES);else if(dt.isLine){let fn=It.linewidth;fn===void 0&&(fn=1),At.setLineWidth(fn*W()),dt.isLineSegments?wn.setMode(T.LINES):dt.isLineLoop?wn.setMode(T.LINE_LOOP):wn.setMode(T.LINE_STRIP)}else dt.isPoints?wn.setMode(T.POINTS):dt.isSprite&&wn.setMode(T.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wn.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))wn.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{const fn=dt._multiDrawStarts,ns=dt._multiDrawCounts,Vn=dt._multiDrawCount,Oi=De?bt.get(De).bytesPerElement:1,rs=Tt.get(It).currentProgram.getUniforms();for(let J=0;J<Vn;J++)rs.setValue(T,"_gl_DrawID",J),wn.render(fn[J]/Oi,ns[J])}else if(dt.isInstancedMesh)wn.renderInstances(Pn,ci,dt.count);else if(mt.isInstancedBufferGeometry){const fn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ns=Math.min(mt.instanceCount,fn);wn.renderInstances(Pn,ci,ns)}else wn.render(Pn,ci)};function Ne(B,ot,mt){B.transparent===!0&&B.side===yo&&B.forceSinglePass===!1?(B.side=po,B.needsUpdate=!0,Ji(B,ot,mt),B.side=Go,B.needsUpdate=!0,Ji(B,ot,mt),B.side=yo):Ji(B,ot,mt)}this.compile=function(B,ot,mt=null){mt===null&&(mt=B),m=jt.get(mt),m.init(ot),C.push(m),mt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ot.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),B!==mt&&B.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ot.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),m.setupLights();const It=new Set;return B.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;const we=dt.material;if(we)if(Array.isArray(we))for(let Te=0;Te<we.length;Te++){const oe=we[Te];Ne(oe,mt,dt),It.add(oe)}else Ne(we,mt,dt),It.add(we)}),m=C.pop(),It},this.compileAsync=function(B,ot,mt=null){const It=this.compile(B,ot,mt);return new Promise(dt=>{function we(){if(It.forEach(function(Te){Tt.get(Te).currentProgram.isReady()&&It.delete(Te)}),It.size===0){dt(B);return}setTimeout(we,10)}wt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let On=null;function Fe(B){On&&On(B)}function Hn(){zn.stop()}function vi(){zn.start()}const zn=new K0;zn.setAnimationLoop(Fe),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(B){On=B,gt.setAnimationLoop(B),B===null?zn.stop():zn.start()},gt.addEventListener("sessionstart",Hn),gt.addEventListener("sessionend",vi),this.render=function(B,ot){if(ot!==void 0&&ot.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(ot),ot=gt.getCamera()),B.isScene===!0&&B.onBeforeRender(y,B,ot,D),m=jt.get(B,C.length),m.init(ot),C.push(m),ut.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),Z.setFromProjectionMatrix(ut),ht=this.localClippingEnabled,K=Rt.init(this.clippingPlanes,ht),f=it.get(B,E.length),f.init(),E.push(f),gt.enabled===!0&&gt.isPresenting===!0){const we=y.xr.getDepthSensingMesh();we!==null&&sn(we,ot,-1/0,y.sortObjects)}sn(B,ot,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(R,N),te=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,te&&xe.addToRenderList(f,B),this.info.render.frame++,K===!0&&Rt.beginShadows();const mt=m.state.shadowsArray;Ft.render(mt,B,ot),K===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const It=f.opaque,dt=f.transmissive;if(m.setupLights(),ot.isArrayCamera){const we=ot.cameras;if(dt.length>0)for(let Te=0,oe=we.length;Te<oe;Te++){const De=we[Te];kn(It,dt,B,De)}te&&xe.render(B);for(let Te=0,oe=we.length;Te<oe;Te++){const De=we[Te];mn(f,B,De,De.viewport)}}else dt.length>0&&kn(It,dt,B,ot),te&&xe.render(B),mn(f,B,ot);D!==null&&U===0&&(z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D)),B.isScene===!0&&B.onAfterRender(y,B,ot),Ee.resetDefaultState(),b=-1,w=null,C.pop(),C.length>0?(m=C[C.length-1],K===!0&&Rt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function sn(B,ot,mt,It){if(B.visible===!1)return;if(B.layers.test(ot.layers)){if(B.isGroup)mt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ot);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||Z.intersectsSprite(B)){It&&ft.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ut);const Te=V.update(B),oe=B.material;oe.visible&&f.push(B,Te,oe,mt,ft.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||Z.intersectsObject(B))){const Te=V.update(B),oe=B.material;if(It&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ft.copy(B.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ft.copy(Te.boundingSphere.center)),ft.applyMatrix4(B.matrixWorld).applyMatrix4(ut)),Array.isArray(oe)){const De=Te.groups;for(let Qe=0,rn=De.length;Qe<rn;Qe++){const Ze=De[Qe],Pn=oe[Ze.materialIndex];Pn&&Pn.visible&&f.push(B,Te,Pn,mt,ft.z,Ze)}}else oe.visible&&f.push(B,Te,oe,mt,ft.z,null)}}const we=B.children;for(let Te=0,oe=we.length;Te<oe;Te++)sn(we[Te],ot,mt,It)}function mn(B,ot,mt,It){const dt=B.opaque,we=B.transmissive,Te=B.transparent;m.setupLightsView(mt),K===!0&&Rt.setGlobalState(y.clippingPlanes,mt),It&&At.viewport(L.copy(It)),dt.length>0&&yi(dt,ot,mt),we.length>0&&yi(we,ot,mt),Te.length>0&&yi(Te,ot,mt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function kn(B,ot,mt,It){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[It.id]===void 0&&(m.state.transmissionRenderTarget[It.id]=new Ra(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?Ml:Ko,minFilter:Ja,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ei.workingColorSpace}));const we=m.state.transmissionRenderTarget[It.id],Te=It.viewport||L;we.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);const oe=y.getRenderTarget();y.setRenderTarget(we),y.getClearColor(X),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),te&&xe.render(mt);const De=y.toneMapping;y.toneMapping=nr;const Qe=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),m.setupLightsView(It),K===!0&&Rt.setGlobalState(y.clippingPlanes,It),yi(B,mt,It),z.updateMultisampleRenderTarget(we),z.updateRenderTargetMipmap(we),wt.has("WEBGL_multisampled_render_to_texture")===!1){let rn=!1;for(let Ze=0,Pn=ot.length;Ze<Pn;Ze++){const ln=ot[Ze],ci=ln.object,ti=ln.geometry,wn=ln.material,fn=ln.group;if(wn.side===yo&&ci.layers.test(It.layers)){const ns=wn.side;wn.side=po,wn.needsUpdate=!0,Un(ci,mt,It,ti,wn,fn),wn.side=ns,wn.needsUpdate=!0,rn=!0}}rn===!0&&(z.updateMultisampleRenderTarget(we),z.updateRenderTargetMipmap(we))}y.setRenderTarget(oe),y.setClearColor(X,$),Qe!==void 0&&(It.viewport=Qe),y.toneMapping=De}function yi(B,ot,mt){const It=ot.isScene===!0?ot.overrideMaterial:null;for(let dt=0,we=B.length;dt<we;dt++){const Te=B[dt],oe=Te.object,De=Te.geometry,Qe=It===null?Te.material:It,rn=Te.group;oe.layers.test(mt.layers)&&Un(oe,ot,mt,De,Qe,rn)}}function Un(B,ot,mt,It,dt,we){B.onBeforeRender(y,ot,mt,It,dt,we),B.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),dt.onBeforeRender(y,ot,mt,It,B,we),dt.transparent===!0&&dt.side===yo&&dt.forceSinglePass===!1?(dt.side=po,dt.needsUpdate=!0,y.renderBufferDirect(mt,ot,It,dt,B,we),dt.side=Go,dt.needsUpdate=!0,y.renderBufferDirect(mt,ot,It,dt,B,we),dt.side=yo):y.renderBufferDirect(mt,ot,It,dt,B,we),B.onAfterRender(y,ot,mt,It,dt,we)}function Ji(B,ot,mt){ot.isScene!==!0&&(ot=Q);const It=Tt.get(B),dt=m.state.lights,we=m.state.shadowsArray,Te=dt.state.version,oe=F.getParameters(B,dt.state,we,ot,mt),De=F.getProgramCacheKey(oe);let Qe=It.programs;It.environment=B.isMeshStandardMaterial?ot.environment:null,It.fog=ot.fog,It.envMap=(B.isMeshStandardMaterial?st:A).get(B.envMap||It.environment),It.envMapRotation=It.environment!==null&&B.envMap===null?ot.environmentRotation:B.envMapRotation,Qe===void 0&&(B.addEventListener("dispose",Le),Qe=new Map,It.programs=Qe);let rn=Qe.get(De);if(rn!==void 0){if(It.currentProgram===rn&&It.lightsStateVersion===Te)return Ti(B,oe),rn}else oe.uniforms=F.getUniforms(B),B.onBeforeCompile(oe,y),rn=F.acquireProgram(oe,De),Qe.set(De,rn),It.uniforms=oe.uniforms;const Ze=It.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ze.clippingPlanes=Rt.uniform),Ti(B,oe),It.needsLights=es(B),It.lightsStateVersion=Te,It.needsLights&&(Ze.ambientLightColor.value=dt.state.ambient,Ze.lightProbe.value=dt.state.probe,Ze.directionalLights.value=dt.state.directional,Ze.directionalLightShadows.value=dt.state.directionalShadow,Ze.spotLights.value=dt.state.spot,Ze.spotLightShadows.value=dt.state.spotShadow,Ze.rectAreaLights.value=dt.state.rectArea,Ze.ltc_1.value=dt.state.rectAreaLTC1,Ze.ltc_2.value=dt.state.rectAreaLTC2,Ze.pointLights.value=dt.state.point,Ze.pointLightShadows.value=dt.state.pointShadow,Ze.hemisphereLights.value=dt.state.hemi,Ze.directionalShadowMap.value=dt.state.directionalShadowMap,Ze.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Ze.spotShadowMap.value=dt.state.spotShadowMap,Ze.spotLightMatrix.value=dt.state.spotLightMatrix,Ze.spotLightMap.value=dt.state.spotLightMap,Ze.pointShadowMap.value=dt.state.pointShadowMap,Ze.pointShadowMatrix.value=dt.state.pointShadowMatrix),It.currentProgram=rn,It.uniformsList=null,rn}function ts(B){if(B.uniformsList===null){const ot=B.currentProgram.getUniforms();B.uniformsList=lh.seqWithValue(ot.seq,B.uniforms)}return B.uniformsList}function Ti(B,ot){const mt=Tt.get(B);mt.outputColorSpace=ot.outputColorSpace,mt.batching=ot.batching,mt.batchingColor=ot.batchingColor,mt.instancing=ot.instancing,mt.instancingColor=ot.instancingColor,mt.instancingMorph=ot.instancingMorph,mt.skinning=ot.skinning,mt.morphTargets=ot.morphTargets,mt.morphNormals=ot.morphNormals,mt.morphColors=ot.morphColors,mt.morphTargetsCount=ot.morphTargetsCount,mt.numClippingPlanes=ot.numClippingPlanes,mt.numIntersection=ot.numClipIntersection,mt.vertexAlphas=ot.vertexAlphas,mt.vertexTangents=ot.vertexTangents,mt.toneMapping=ot.toneMapping}function ji(B,ot,mt,It,dt){ot.isScene!==!0&&(ot=Q),z.resetTextureUnits();const we=ot.fog,Te=It.isMeshStandardMaterial?ot.environment:null,oe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:sr,De=(It.isMeshStandardMaterial?st:A).get(It.envMap||Te),Qe=It.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,rn=!!mt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),Ze=!!mt.morphAttributes.position,Pn=!!mt.morphAttributes.normal,ln=!!mt.morphAttributes.color;let ci=nr;It.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ci=y.toneMapping);const ti=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,wn=ti!==void 0?ti.length:0,fn=Tt.get(It),ns=m.state.lights;if(K===!0&&(ht===!0||B!==w)){const Oe=B===w&&It.id===b;Rt.setState(It,B,Oe)}let Vn=!1;It.version===fn.__version?(fn.needsLights&&fn.lightsStateVersion!==ns.state.version||fn.outputColorSpace!==oe||dt.isBatchedMesh&&fn.batching===!1||!dt.isBatchedMesh&&fn.batching===!0||dt.isBatchedMesh&&fn.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&fn.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&fn.instancing===!1||!dt.isInstancedMesh&&fn.instancing===!0||dt.isSkinnedMesh&&fn.skinning===!1||!dt.isSkinnedMesh&&fn.skinning===!0||dt.isInstancedMesh&&fn.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&fn.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&fn.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&fn.instancingMorph===!1&&dt.morphTexture!==null||fn.envMap!==De||It.fog===!0&&fn.fog!==we||fn.numClippingPlanes!==void 0&&(fn.numClippingPlanes!==Rt.numPlanes||fn.numIntersection!==Rt.numIntersection)||fn.vertexAlphas!==Qe||fn.vertexTangents!==rn||fn.morphTargets!==Ze||fn.morphNormals!==Pn||fn.morphColors!==ln||fn.toneMapping!==ci||fn.morphTargetsCount!==wn)&&(Vn=!0):(Vn=!0,fn.__version=It.version);let Oi=fn.currentProgram;Vn===!0&&(Oi=Ji(It,ot,dt));let rs=!1,J=!1,Dt=!1;const Ht=Oi.getUniforms(),Me=fn.uniforms;if(At.useProgram(Oi.program)&&(rs=!0,J=!0,Dt=!0),It.id!==b&&(b=It.id,J=!0),rs||w!==B){At.buffers.depth.getReversed()?(xt.copy(B.projectionMatrix),Px(xt),Rx(xt),Ht.setValue(T,"projectionMatrix",xt)):Ht.setValue(T,"projectionMatrix",B.projectionMatrix),Ht.setValue(T,"viewMatrix",B.matrixWorldInverse);const ze=Ht.map.cameraPosition;ze!==void 0&&ze.setValue(T,at.setFromMatrixPosition(B.matrixWorld)),St.logarithmicDepthBuffer&&Ht.setValue(T,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&Ht.setValue(T,"isOrthographic",B.isOrthographicCamera===!0),w!==B&&(w=B,J=!0,Dt=!0)}if(dt.isSkinnedMesh){Ht.setOptional(T,dt,"bindMatrix"),Ht.setOptional(T,dt,"bindMatrixInverse");const Oe=dt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ht.setValue(T,"boneTexture",Oe.boneTexture,z))}dt.isBatchedMesh&&(Ht.setOptional(T,dt,"batchingTexture"),Ht.setValue(T,"batchingTexture",dt._matricesTexture,z),Ht.setOptional(T,dt,"batchingIdTexture"),Ht.setValue(T,"batchingIdTexture",dt._indirectTexture,z),Ht.setOptional(T,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ht.setValue(T,"batchingColorTexture",dt._colorsTexture,z));const Wt=mt.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&ue.update(dt,mt,Oi),(J||fn.receiveShadow!==dt.receiveShadow)&&(fn.receiveShadow=dt.receiveShadow,Ht.setValue(T,"receiveShadow",dt.receiveShadow)),It.isMeshGouraudMaterial&&It.envMap!==null&&(Me.envMap.value=De,Me.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),It.isMeshStandardMaterial&&It.envMap===null&&ot.environment!==null&&(Me.envMapIntensity.value=ot.environmentIntensity),J&&(Ht.setValue(T,"toneMappingExposure",y.toneMappingExposure),fn.needsLights&&bn(Me,Dt),we&&It.fog===!0&&ct.refreshFogUniforms(Me,we),ct.refreshMaterialUniforms(Me,It,k,rt,m.state.transmissionRenderTarget[B.id]),lh.upload(T,ts(fn),Me,z)),It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(lh.upload(T,ts(fn),Me,z),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&Ht.setValue(T,"center",dt.center),Ht.setValue(T,"modelViewMatrix",dt.modelViewMatrix),Ht.setValue(T,"normalMatrix",dt.normalMatrix),Ht.setValue(T,"modelMatrix",dt.matrixWorld),It.isShaderMaterial||It.isRawShaderMaterial){const Oe=It.uniformsGroups;for(let ze=0,We=Oe.length;ze<We;ze++){const Ge=Oe[ze];j.update(Ge,Oi),j.bind(Ge,Oi)}}return Oi}function bn(B,ot){B.ambientLightColor.needsUpdate=ot,B.lightProbe.needsUpdate=ot,B.directionalLights.needsUpdate=ot,B.directionalLightShadows.needsUpdate=ot,B.pointLights.needsUpdate=ot,B.pointLightShadows.needsUpdate=ot,B.spotLights.needsUpdate=ot,B.spotLightShadows.needsUpdate=ot,B.rectAreaLights.needsUpdate=ot,B.hemisphereLights.needsUpdate=ot}function es(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(B,ot,mt){Tt.get(B.texture).__webglTexture=ot,Tt.get(B.depthTexture).__webglTexture=mt;const It=Tt.get(B);It.__hasExternalTextures=!0,It.__autoAllocateDepthBuffer=mt===void 0,It.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),It.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,ot){const mt=Tt.get(B);mt.__webglFramebuffer=ot,mt.__useDefaultFramebuffer=ot===void 0};const qi=T.createFramebuffer();this.setRenderTarget=function(B,ot=0,mt=0){D=B,I=ot,U=mt;let It=!0,dt=null,we=!1,Te=!1;if(B){const De=Tt.get(B);if(De.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(T.FRAMEBUFFER,null),It=!1;else if(De.__webglFramebuffer===void 0)z.setupRenderTarget(B);else if(De.__hasExternalTextures)z.rebindTextures(B,Tt.get(B.texture).__webglTexture,Tt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Ze=B.depthTexture;if(De.__boundDepthTexture!==Ze){if(Ze!==null&&Tt.has(Ze)&&(B.width!==Ze.image.width||B.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(B)}}const Qe=B.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Te=!0);const rn=Tt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(rn[ot])?dt=rn[ot][mt]:dt=rn[ot],we=!0):B.samples>0&&z.useMultisampledRTT(B)===!1?dt=Tt.get(B).__webglMultisampledFramebuffer:Array.isArray(rn)?dt=rn[mt]:dt=rn,L.copy(B.viewport),G.copy(B.scissor),Y=B.scissorTest}else L.copy(H).multiplyScalar(k).floor(),G.copy(nt).multiplyScalar(k).floor(),Y=lt;if(mt!==0&&(dt=qi),At.bindFramebuffer(T.FRAMEBUFFER,dt)&&It&&At.drawBuffers(B,dt),At.viewport(L),At.scissor(G),At.setScissorTest(Y),we){const De=Tt.get(B.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+ot,De.__webglTexture,mt)}else if(Te){const De=Tt.get(B.texture),Qe=ot;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,De.__webglTexture,mt,Qe)}else if(B!==null&&mt!==0){const De=Tt.get(B.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,De.__webglTexture,mt)}b=-1},this.readRenderTargetPixels=function(B,ot,mt,It,dt,we,Te){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=Tt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Te!==void 0&&(oe=oe[Te]),oe){At.bindFramebuffer(T.FRAMEBUFFER,oe);try{const De=B.texture,Qe=De.format,rn=De.type;if(!St.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(rn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=B.width-It&&mt>=0&&mt<=B.height-dt&&T.readPixels(ot,mt,It,dt,Yt.convert(Qe),Yt.convert(rn),we)}finally{const De=D!==null?Tt.get(D).__webglFramebuffer:null;At.bindFramebuffer(T.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(B,ot,mt,It,dt,we,Te){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=Tt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Te!==void 0&&(oe=oe[Te]),oe){const De=B.texture,Qe=De.format,rn=De.type;if(!St.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(rn))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ot>=0&&ot<=B.width-It&&mt>=0&&mt<=B.height-dt){At.bindFramebuffer(T.FRAMEBUFFER,oe);const Ze=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ze),T.bufferData(T.PIXEL_PACK_BUFFER,we.byteLength,T.STREAM_READ),T.readPixels(ot,mt,It,dt,Yt.convert(Qe),Yt.convert(rn),0);const Pn=D!==null?Tt.get(D).__webglFramebuffer:null;At.bindFramebuffer(T.FRAMEBUFFER,Pn);const ln=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Cx(T,ln,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ze),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,we),T.deleteBuffer(Ze),T.deleteSync(ln),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,ot=null,mt=0){B.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ot=arguments[0]||null,B=arguments[1]);const It=Math.pow(2,-mt),dt=Math.floor(B.image.width*It),we=Math.floor(B.image.height*It),Te=ot!==null?ot.x:0,oe=ot!==null?ot.y:0;z.setTexture2D(B,0),T.copyTexSubImage2D(T.TEXTURE_2D,mt,0,0,Te,oe,dt,we),At.unbindTexture()};const Bi=T.createFramebuffer(),ei=T.createFramebuffer();this.copyTextureToTexture=function(B,ot,mt=null,It=null,dt=0,we=null){B.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),It=arguments[0]||null,B=arguments[1],ot=arguments[2],we=arguments[3]||0,mt=null),we===null&&(dt!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=dt,dt=0):we=0);let Te,oe,De,Qe,rn,Ze,Pn,ln,ci;const ti=B.isCompressedTexture?B.mipmaps[we]:B.image;if(mt!==null)Te=mt.max.x-mt.min.x,oe=mt.max.y-mt.min.y,De=mt.isBox3?mt.max.z-mt.min.z:1,Qe=mt.min.x,rn=mt.min.y,Ze=mt.isBox3?mt.min.z:0;else{const Wt=Math.pow(2,-dt);Te=Math.floor(ti.width*Wt),oe=Math.floor(ti.height*Wt),B.isDataArrayTexture?De=ti.depth:B.isData3DTexture?De=Math.floor(ti.depth*Wt):De=1,Qe=0,rn=0,Ze=0}It!==null?(Pn=It.x,ln=It.y,ci=It.z):(Pn=0,ln=0,ci=0);const wn=Yt.convert(ot.format),fn=Yt.convert(ot.type);let ns;ot.isData3DTexture?(z.setTexture3D(ot,0),ns=T.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(z.setTexture2DArray(ot,0),ns=T.TEXTURE_2D_ARRAY):(z.setTexture2D(ot,0),ns=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,ot.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,ot.unpackAlignment);const Vn=T.getParameter(T.UNPACK_ROW_LENGTH),Oi=T.getParameter(T.UNPACK_IMAGE_HEIGHT),rs=T.getParameter(T.UNPACK_SKIP_PIXELS),J=T.getParameter(T.UNPACK_SKIP_ROWS),Dt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ti.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ti.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Qe),T.pixelStorei(T.UNPACK_SKIP_ROWS,rn),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ze);const Ht=B.isDataArrayTexture||B.isData3DTexture,Me=ot.isDataArrayTexture||ot.isData3DTexture;if(B.isDepthTexture){const Wt=Tt.get(B),Oe=Tt.get(ot),ze=Tt.get(Wt.__renderTarget),We=Tt.get(Oe.__renderTarget);At.bindFramebuffer(T.READ_FRAMEBUFFER,ze.__webglFramebuffer),At.bindFramebuffer(T.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ge=0;Ge<De;Ge++)Ht&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,dt,Ze+Ge),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Tt.get(ot).__webglTexture,we,ci+Ge)),T.blitFramebuffer(Qe,rn,Te,oe,Pn,ln,Te,oe,T.DEPTH_BUFFER_BIT,T.NEAREST);At.bindFramebuffer(T.READ_FRAMEBUFFER,null),At.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(dt!==0||B.isRenderTargetTexture||Tt.has(B)){const Wt=Tt.get(B),Oe=Tt.get(ot);At.bindFramebuffer(T.READ_FRAMEBUFFER,Bi),At.bindFramebuffer(T.DRAW_FRAMEBUFFER,ei);for(let ze=0;ze<De;ze++)Ht?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Wt.__webglTexture,dt,Ze+ze):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Wt.__webglTexture,dt),Me?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Oe.__webglTexture,we,ci+ze):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Oe.__webglTexture,we),dt!==0?T.blitFramebuffer(Qe,rn,Te,oe,Pn,ln,Te,oe,T.COLOR_BUFFER_BIT,T.NEAREST):Me?T.copyTexSubImage3D(ns,we,Pn,ln,ci+ze,Qe,rn,Te,oe):T.copyTexSubImage2D(ns,we,Pn,ln,Qe,rn,Te,oe);At.bindFramebuffer(T.READ_FRAMEBUFFER,null),At.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Me?B.isDataTexture||B.isData3DTexture?T.texSubImage3D(ns,we,Pn,ln,ci,Te,oe,De,wn,fn,ti.data):ot.isCompressedArrayTexture?T.compressedTexSubImage3D(ns,we,Pn,ln,ci,Te,oe,De,wn,ti.data):T.texSubImage3D(ns,we,Pn,ln,ci,Te,oe,De,wn,fn,ti):B.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,we,Pn,ln,Te,oe,wn,fn,ti.data):B.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,we,Pn,ln,ti.width,ti.height,wn,ti.data):T.texSubImage2D(T.TEXTURE_2D,we,Pn,ln,Te,oe,wn,fn,ti);T.pixelStorei(T.UNPACK_ROW_LENGTH,Vn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Oi),T.pixelStorei(T.UNPACK_SKIP_PIXELS,rs),T.pixelStorei(T.UNPACK_SKIP_ROWS,J),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Dt),we===0&&ot.generateMipmaps&&T.generateMipmap(ns),At.unbindTexture()},this.copyTextureToTexture3D=function(B,ot,mt=null,It=null,dt=0){return B.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,It=arguments[1]||null,B=arguments[2],ot=arguments[3],dt=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,ot,mt,It,dt)},this.initRenderTarget=function(B){Tt.get(B).__webglFramebuffer===void 0&&z.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?z.setTextureCube(B,0):B.isData3DTexture?z.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?z.setTexture2DArray(B,0):z.setTexture2D(B,0),At.unbindTexture()},this.resetState=function(){I=0,U=0,D=null,At.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ei._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ei._getUnpackColorSpace()}}const Gp={type:"change"},Kf={type:"start"},em={type:"end"},Kc=new Mh,Hp=new ja,nw=Math.cos(70*he.DEG2RAD),Cs=new S,_o=2*Math.PI,Yi={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mu=1e-6;class iw extends vv{constructor(t,e=null){super(t,e),this.state=Yi.NONE,this.enabled=!0,this.target=new S,this.cursor=new S,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:Qa.ROTATE,TWO:Qa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new S,this._lastQuaternion=new Zi,this._lastTargetPosition=new S,this._quat=new Zi().setFromUnitVectors(t.up,new S(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gh,this._sphericalDelta=new gh,this._scale=1,this._panOffset=new S,this._rotateStart=new un,this._rotateEnd=new un,this._rotateDelta=new un,this._panStart=new un,this._panEnd=new un,this._panDelta=new un,this._dollyStart=new un,this._dollyEnd=new un,this._dollyDelta=new un,this._dollyDirection=new S,this._mouse=new un,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ow.bind(this),this._onPointerDown=sw.bind(this),this._onPointerUp=aw.bind(this),this._onContextMenu=dw.bind(this),this._onMouseWheel=cw.bind(this),this._onKeyDown=hw.bind(this),this._onTouchStart=uw.bind(this),this._onTouchMove=fw.bind(this),this._onMouseDown=rw.bind(this),this._onMouseMove=lw.bind(this),this._interceptControlDown=pw.bind(this),this._interceptControlUp=mw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gp),this.update(),this.state=Yi.NONE}update(t=null){const e=this.object.position;Cs.copy(e).sub(this.target),Cs.applyQuaternion(this._quat),this._spherical.setFromVector3(Cs),this.autoRotate&&this.state===Yi.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_o:n>Math.PI&&(n-=_o),s<-Math.PI?s+=_o:s>Math.PI&&(s-=_o),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Cs.setFromSpherical(this._spherical),Cs.applyQuaternion(this._quatInverse),e.copy(this.target).add(Cs),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=Cs.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new S(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new S(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=Cs.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Kc.origin.copy(this.object.position),Kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kc.direction))<nw?this.object.lookAt(this.target):(Hp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kc.intersectPlane(Hp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Mu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mu||this._lastTargetPosition.distanceToSquared(this.target)>Mu?(this.dispatchEvent(Gp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_o/60*this.autoRotateSpeed*t:_o/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Cs.setFromMatrixColumn(e,0),Cs.multiplyScalar(-t),this._panOffset.add(Cs)}_panUp(t,e){this.screenSpacePanning===!0?Cs.setFromMatrixColumn(e,1):(Cs.setFromMatrixColumn(e,0),Cs.crossVectors(this.object.up,Cs)),Cs.multiplyScalar(t),this._panOffset.add(Cs)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Cs.copy(s).sub(this.target);let o=Cs.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(_o*this._rotateDelta.x/e.clientHeight),this._rotateUp(_o*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_o*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_o*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_o*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_o*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(_o*this._rotateDelta.x/e.clientHeight),this._rotateUp(_o*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new un,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function sw(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ow(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function aw(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(em),this.state=Yi.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rw(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Yi.DOLLY;break;case tr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Yi.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Yi.ROTATE}break;case tr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Yi.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Yi.PAN}break;default:this.state=Yi.NONE}this.state!==Yi.NONE&&this.dispatchEvent(Kf)}function lw(i){switch(this.state){case Yi.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Yi.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function cw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Yi.NONE||(i.preventDefault(),this.dispatchEvent(Kf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(em))}function hw(i){this.enabled!==!1&&this._handleKeyDown(i)}function uw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Qa.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Yi.TOUCH_ROTATE;break;case Qa.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Yi.TOUCH_PAN;break;default:this.state=Yi.NONE}break;case 2:switch(this.touches.TWO){case Qa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Yi.TOUCH_DOLLY_PAN;break;case Qa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Yi.TOUCH_DOLLY_ROTATE;break;default:this.state=Yi.NONE}break;default:this.state=Yi.NONE}this.state!==Yi.NONE&&this.dispatchEvent(Kf)}function fw(i){switch(this._trackPointer(i),this.state){case Yi.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Yi.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Yi.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Yi.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Yi.NONE}}function dw(i){this.enabled!==!1&&i.preventDefault()}function pw(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gw={"terrain_normal_3m.png":"terrain_normal_3m.webp","terrain_surface_3m.png":"terrain_surface_3m.webp","terrain_road_3m.png":"terrain_road_3m.webp","terrain_stream_sdf.png":"terrain_stream_sdf.webp","terrain_summer_1_5m.jpg":"terrain_summer_1_5m.webp"};function Xl(i){return gw[i]??i}const yu={top:"Summit",seat:"Chairlift",center:"Center",north:"North","west-high":"High West","west-mid":"Mid West","west-low":"Low West"};function xw({timeMinH:i,timeMaxH:t,getCurrentTimeH:e,getFollowingDog:n,getFollowedSkierId:s,onSelectViewMode:o,onTimeChange:a,onToggleDof:r,onFollowDog:l,onSwitchSeason:c,onToggleLowGraphics:h,onResetMapView:d,onRotateMap:p}){const x=document.getElementById("top-bar"),v=document.getElementById("mode-slider"),_=document.getElementById("mode-thumb"),f=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),m=document.getElementById("locations-mode-btn"),E=document.getElementById("locations-btn-label"),C=document.getElementById("locations-dropdown"),y=Array.from(document.querySelectorAll("#locations-dropdown [data-location]")),P=document.getElementById("dof-toggle-btn"),I=document.getElementById("map-compass-btn"),U=document.getElementById("map-compass-needle"),D=document.getElementById("menu-wrap"),b=document.getElementById("menu-toggle-btn"),w=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),L=document.querySelector('#menu-dropdown [data-action="switch-season"]'),G=document.querySelector('#menu-dropdown [data-action="low-graphics"]'),Y=document.getElementById("menu-fps"),X=document.getElementById("season-menu-label"),$=document.getElementById("time-slider-wrap"),q=document.getElementById("time-knob"),rt=document.getElementById("time-label"),k=document.getElementById("follow-pill"),R=document.getElementById("follow-status"),N=document.getElementById("focus-ping");let H="mount",nt="high",lt=!1,Z=!1,K=NaN,ht=!1;function xt(V=H,F=nt){return V==="west"?`west-${F}`:Object.prototype.hasOwnProperty.call(yu,V)?V:null}function ut(V){if(lt=!!V,lt&&at(!1),C&&m&&x&&lt){const F=x.getBoundingClientRect(),ct=m.getBoundingClientRect(),it=C.offsetWidth||148,jt=ct.left-F.left+(ct.width-it)*.5,Rt=8-F.left,Ft=Math.max(Rt,window.innerWidth-8-F.left-it);C.style.left=`${he.clamp(jt,Rt,Ft)}px`}C&&C.classList.toggle("is-open",lt),m&&m.setAttribute("aria-expanded",lt?"true":"false")}function at(V){Z=!!V,Z&&lt&&ut(!1),D&&D.classList.toggle("is-open",Z),b&&(b.classList.toggle("is-active",Z),b.setAttribute("aria-expanded",Z?"true":"false"))}function ft(){at(!1),ut(!1)}function Q(V){ht=!!V,ht&&ft(),document.body.classList.toggle("is-ui-hidden",ht)}function te({followingDog:V=n(),mode:F=H,activeWest:ct=nt}={}){w&&w.classList.toggle("is-active",V);const it=xt(F,ct);for(const jt of y)jt.classList.toggle("is-active",jt.dataset.location===it)}function W(V,F=nt,ct=!0){H=V,nt=F,te({mode:V,activeWest:F});const it=xt(V,F),jt=it?"locations":V;E&&(E.textContent=it?yu[it]:""),m&&(m.classList.toggle("has-location",!!it),m.setAttribute("aria-label",it?`Locations: ${yu[it]}`:"Locations"));let Rt=null;for(const Ft of f){const xe=Ft.dataset.mode===jt;Ft.classList.toggle("is-active",xe),Ft.setAttribute("aria-pressed",xe?"true":"false"),xe&&(Rt=Ft)}_&&Rt&&(ct||(_.style.transition="none"),_.style.width=`${Rt.offsetWidth}px`,_.style.transform=`translateX(${Rt.offsetLeft}px)`,ct||(_.offsetWidth,_.style.transition=""))}function T(){W(H,nt,!1)}function _t(V,F){const ct=(V-i)/(t-i);q&&(q.style.left=`${ct*100}%`),rt&&(rt.textContent=F),$&&($.setAttribute("aria-valuenow",V.toFixed(2)),$.setAttribute("aria-valuetext",F))}function wt(V){P&&(P.classList.toggle("is-active",!!V),P.setAttribute("aria-pressed",V?"true":"false"))}function St(V,F){N&&(N.style.left=`${V}px`,N.style.top=`${F}px`,N.classList.remove("is-pinging"),N.offsetWidth,N.classList.add("is-pinging"))}function At(V){k&&(k.style.display=V?"inline-flex":"none")}function se(V){R&&(R.textContent=V)}function Tt(V){w&&(w.style.display=V?"":"none")}function z(V){X&&(X.textContent=V)}function A(V){G&&(G.classList.toggle("is-active",!!V),G.setAttribute("aria-checked",V?"true":"false"))}function st(V){Y&&(Y.textContent=V)}function bt(V){document.body.classList.toggle("is-map-mode",!!V)}function Gt(V){U&&(Math.abs(V-K)<=.15||(K=V,U.style.transform=`rotate(${V.toFixed(1)}deg)`))}if($){let V=!1;const F=it=>{const jt=$.getBoundingClientRect();if(jt.width<=1)return;const Rt=he.clamp((it-jt.left)/jt.width,0,1);a(i+Rt*(t-i),!1)};$.addEventListener("pointerdown",it=>{it.stopPropagation(),it.preventDefault(),V=!0,$.setPointerCapture(it.pointerId),$.classList.add("is-dragging"),F(it.clientX)}),$.addEventListener("pointermove",it=>{V&&(it.stopPropagation(),F(it.clientX))});const ct=it=>{V&&(it.stopPropagation(),V=!1,$.classList.remove("is-dragging"),$.hasPointerCapture(it.pointerId)&&$.releasePointerCapture(it.pointerId))};$.addEventListener("pointerup",ct),$.addEventListener("pointercancel",ct),$.addEventListener("keydown",it=>{const jt=it.shiftKey?1:.25;it.key==="ArrowLeft"||it.key==="ArrowDown"?(it.preventDefault(),a(e()-jt,!0)):(it.key==="ArrowRight"||it.key==="ArrowUp")&&(it.preventDefault(),a(e()+jt,!0))})}if(P&&(P.addEventListener("pointerdown",V=>V.stopPropagation()),P.addEventListener("pointerup",V=>V.stopPropagation()),P.addEventListener("click",V=>{V.stopPropagation(),r()})),I){let V=null,F=0,ct=0,it=0,jt=!1;I.addEventListener("pointerdown",Ft=>{Ft.stopPropagation(),V=Ft.pointerId,F=Ft.clientX,ct=Ft.clientY,it=Ft.clientX,jt=!1;try{I.setPointerCapture(Ft.pointerId)}catch{}}),I.addEventListener("pointermove",Ft=>{if(Ft.pointerId===V&&(Ft.stopPropagation(),!jt&&Math.hypot(Ft.clientX-F,Ft.clientY-ct)>4&&(jt=!0,I.classList.add("is-dragging")),jt)){const xe=Ft.clientX-it;it=Ft.clientX,p==null||p(xe*.012)}});const Rt=Ft=>{var xe;if(Ft.pointerId===V){Ft.stopPropagation(),V=null,I.classList.remove("is-dragging");try{(xe=I.hasPointerCapture)!=null&&xe.call(I,Ft.pointerId)&&I.releasePointerCapture(Ft.pointerId)}catch{}Ft.type==="pointerup"&&!jt&&(d==null||d())}};I.addEventListener("pointerup",Rt),I.addEventListener("pointercancel",Rt),I.addEventListener("click",Ft=>{Ft.stopPropagation()})}v&&(v.addEventListener("pointerdown",V=>V.stopPropagation()),v.addEventListener("pointerup",V=>V.stopPropagation()));for(const V of f)V.addEventListener("click",F=>{if(F.stopPropagation(),V.dataset.mode==="locations"){ut(!lt);return}o(V.dataset.mode)});C&&(C.addEventListener("pointerdown",V=>V.stopPropagation()),C.addEventListener("pointerup",V=>V.stopPropagation()));for(const V of y)V.addEventListener("click",F=>{F.stopPropagation();const ct=V.dataset.location;ct.startsWith("west-")?o("west",ct.slice(5)):o(ct)});return D&&(D.addEventListener("pointerdown",V=>V.stopPropagation()),D.addEventListener("pointerup",V=>V.stopPropagation())),b&&b.addEventListener("click",V=>{V.stopPropagation(),at(!Z)}),w&&w.addEventListener("click",V=>{V.stopPropagation(),at(!1),l()}),L&&L.addEventListener("click",V=>{V.stopPropagation(),at(!1),c()}),G&&G.addEventListener("click",V=>{V.stopPropagation(),at(!1),h()}),window.addEventListener("pointerdown",V=>{Z&&D&&!D.contains(V.target)&&at(!1),lt&&C&&!C.contains(V.target)&&!(m!=null&&m.contains(V.target))&&ut(!1)}),window.addEventListener("keydown",V=>{var F,ct;if(!ht){if(V.key==="Escape"&&(Z||lt)){ft();return}V.key==="Escape"||V.key==="1"||V.key==="Enter"&&s()!==null&&!((F=document.activeElement)!=null&&F.closest("#mode-slider, #menu-dropdown, #locations-dropdown"))?o("mount"):V.key==="2"?o("top"):V.key==="3"?o("seat"):V.key==="4"?o("center"):V.key==="5"?o("north"):V.key==="6"?o("west"):V.key==="7"?o("follow"):V.key==="8"?o("fly"):(V.key==="9"||(V.key==="m"||V.key==="M")&&!V.metaKey&&!V.ctrlKey&&!V.altKey&&!((ct=document.activeElement)!=null&&ct.closest("input, textarea")))&&o("map")}}),requestAnimationFrame(()=>T()),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>T()),{closeMenus:ft,setUiHidden:Q,updateModeUI:W,repositionThumb:T,setTimeDisplay:_t,setDofActive:wt,triggerFocusPing:St,setFollowPillVisible:At,setFollowStatus:se,setDogButtonVisible:Tt,setSeasonLabel:z,setLowGraphicsActive:A,setFpsText:st,setMapModeActive:bt,setCompassAngle:Gt}}function vw(i){const t=new oc(2200,32,24),e=new Rs({side:po,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new Ut("#2e61ad")},uHorizon:{value:new Ut("#d2e2f2")},uSunGlow:{value:new Ut("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new en(t,e)}function _w(i,t,e,n,s,o={}){var v,_;i.colorSpace=Io,i.wrapS=Ys,i.wrapT=Ys,t.colorSpace=Io,t.wrapS=Ys,t.wrapT=Ys,e&&(e.colorSpace=Io,e.wrapS=Ys,e.wrapT=Ys);const a=o.streamTex||null;a&&(a.colorSpace=Io,a.wrapS=Ys,a.wrapT=Ys,a.minFilter=Ps,a.magFilter=Ps);let r=null;r=new ph(new Uint8Array([79,112,57,255]),1,1),r.colorSpace=Vs,r.needsUpdate=!0;const l=((v=o.sharedUniforms)==null?void 0:v.sunDirUniform)||{value:s.clone().normalize()},c=((_=o.sharedUniforms)==null?void 0:_.snowMixUniform)||{value:1},h={value:r},d=o.surfUvTransform||new Fi(1,1,0,0),p=!!o.useValleyNormalBlend,x=new Qn({color:16777215,normalMap:i,normalMapType:I0,normalScale:new un(1,1),roughness:.58,metalness:.02});return x.userData.sunDirUniform=l,x.userData.snowMixUniform=c,x.userData.summerMapUniform=h,x.userData.setSummerTexture=f=>{f&&(f.colorSpace=Vs,f.wrapS=Ys,f.wrapT=Ys,h.value=f)},x.customProgramCacheKey=()=>p?"snow_terrain_season_v5_valley":"snow_terrain_season_v5",x.onBeforeCompile=f=>{f.uniforms.uSurfaceMap={value:t},f.uniforms.uRoadMap={value:e},f.uniforms.uStreamMap={value:a||e},f.uniforms.uStreamEnabled={value:a?1:0},f.uniforms.uSummerMap=h,f.uniforms.uSunDir=l,f.uniforms.uSnowMix=c,f.uniforms.uSurfUvTransform={value:d},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        ${p?`attribute float aValleyBlend;
varying float vValleyBlend;
varying vec3 vValleyObjNormal;`:""}
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        ${p?`vValleyBlend = aValleyBlend;
vValleyObjNormal = normal;`:""}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uSurfaceMap;
        uniform sampler2D uRoadMap;
        uniform sampler2D uStreamMap;
        uniform float uStreamEnabled;
        uniform sampler2D uSummerMap;
        uniform float uSnowMix;
        ${p?`varying float vValleyBlend;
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
        ${p?"if (vValleyBlend > 0.001) { normal = normalize(mix(normal, normalize(normalMatrix * normalize(vValleyObjNormal)), vValleyBlend)); }":""}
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
        #include <dithering_fragment>`)},x}function Mw(){const i={value:0},t=new Qn({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function yw(i=!1){const t={value:1},e={value:1},n=new Qn({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:Go});return n.userData.treeSnowUniform=t,n.userData.treeScaleUniform=e,n.customProgramCacheKey=()=>i?"spruce_season_exp_v1":"spruce_season_v1",n.onBeforeCompile=s=>{s.uniforms.uTreeSnow=t,s.uniforms.uTreeScale=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},n}function ww(i=null){const t=i||{value:1},e=new Qn({color:7359280,roughness:.82,metalness:.04});return e.userData.snowMixUniform=t,e.customProgramCacheKey=()=>"snow_platform_v1",e.onBeforeCompile=n=>{n.uniforms.uPlatSnow=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`)},e}function Sw(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const a=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const h=a()*256,d=a()*256,p=1+a()*5,x=4+a()*24;a()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):a()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(h,d,p,x),s.fillRect(h,d,p,x)}const r=new mh(t);r.wrapS=ba,r.wrapT=ba,r.colorSpace=Vs;const l=new mh(n);return l.wrapS=ba,l.wrapT=ba,new Qn({map:r,roughnessMap:l,roughness:.72,metalness:.38})}function bw(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createImageData(64,64),s=n.data,o=Math.PI*2;for(let c=0;c<64;c++){const h=c/64*o;for(let d=0;d<64;d++){const p=d/64*o,x=Math.sin(p*2+Math.sin(h*2)*1.1),v=Math.cos(p*3-h*2+.7),_=Math.sin(h*4+Math.cos(p*2)*1.3),f=.72+.14*x+.08*v+.06*_,m=Math.max(0,Math.min(255,Math.round(f*255))),E=(c*64+d)*4;s[E]=m,s[E+1]=m,s[E+2]=m,s[E+3]=255}}e.putImageData(n,0,0);const a=new mh(t);a.wrapS=ba,a.wrapT=ba,a.colorSpace=Io,a.magFilter=Ps,a.minFilter=Ps;const r={value:0},l=new ca({color:16777215,transparent:!0,opacity:.62,depthWrite:!1,side:Go,fog:!0});return l.userData.timeUniform=r,l.customProgramCacheKey=()=>"ghost_spectral_v1",l.onBeforeCompile=c=>{c.uniforms.uGhostTex={value:a},c.uniforms.uGhostTime=r,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`)},l}function Ew({sunDirUniform:i=null,snowMixUniform:t=null}={}){return new Rs({uniforms:{uSunDir:i||{value:new S(.5,.7,.5).normalize()},uSunIntensity:{value:1.4},uSnowMix:t||{value:1},uFogColor:{value:new Ut("#d2e2f2")},uFogDensity:{value:68e-5},uTint:{value:new Ut("#ffffff")}},vertexShader:`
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
    `,transparent:!0,blending:Tr,depthTest:!0,depthWrite:!1,side:Go,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const In=new Dn().makeScale(0,0,0);function Tw({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new dl,o=new dl,a=new dl,r=new Dn,l=new Dn,c=new S,h=new $o,d={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function p(y){y.updateMatrixWorld(),y.matrixWorldInverse.copy(y.matrixWorld).invert(),c.setFromMatrixPosition(y.matrixWorld);const P=(I,U,D)=>{const b=Math.min(U,y.fov+I),w=y.near*Math.tan(he.degToRad(.5*b))/y.zoom,L=2*w,G=y.aspect*L,Y=-.5*G;r.makePerspective(Y,Y+G,w,w-L,y.near,y.far),l.multiplyMatrices(r,y.matrixWorldInverse),D.setFromProjectionMatrix(l)};P(i,135,s),P(t,145,o),P(e,162,a),d.skiersVisible=0,d.skiersCulled=0,d.skiersTrailOnly=0,d.carriersVisible=0,d.carriersCulled=0,d.wheelsVisible=0,d.wheelsCulled=0,d.treeChunksVisible=0,d.treeChunksCulled=0,d.treesVisible=0,d.treesCulled=0}function x(y,P=.6){return h.set(y,P),s.intersectsSphere(h)}function v(y,P=1.2){return h.set(y,P),o.intersectsSphere(h)}function _(y){return s.intersectsBox(y)}function f(y){return a.intersectsBox(y)||y.distanceToPoint(c)<=n}function m(y,P=1.4){return h.set(y,P),a.intersectsSphere(h)||E(y,n+P)}function E(y,P){const I=y.x-c.x,U=y.y-c.y,D=y.z-c.z;return I*I+U*U+D*D<=P*P}function C(){return{...d}}return{camPos:c,stats:d,updateFromCamera:p,isInVisualView:x,isInTrailView:v,isBoxInVisualView:_,isBoxInForestView:f,isInForestView:m,isWithinDist:E,getStats:C}}const yf={CENTER_1:!1,CENTER_2:!0};function Wp(i,t,e,n,s,o,a,r){const l=t.pos[0]-e.x*o,c=t.pos[2]-e.z*o,h=t.pos[0]-e.x*a,d=t.pos[2]-e.z*a,p=s+.18,x=l-n.x*p,v=c-n.z*p,_=l+n.x*p,f=c+n.z*p,m=h-n.x*p,E=d-n.z*p,C=h+n.x*p,y=d+n.z*p,P=r?r(x,v):t.pos[1],I=r?r(_,f):t.pos[1],U=r?r(m,E):t.pos[1],D=r?r(C,y):t.pos[1],b=Math.min(P,I)-.02,w=.5*(U+D)+.36,L=Math.min(U,D)-.26,G=[x,b,v],Y=[_,b,f],X=[m,w,E],$=[C,w,y],q=[m,L,E],rt=[C,L,y],k=new Float32Array([...G,...Y,...$,...G,...$,...X,...q,...X,...$,...q,...$,...rt,...G,...X,...q,...Y,...rt,...$,...G,...rt,...Y,...G,...q,...rt]),R=new li;return R.setAttribute("position",new $e(k,3)),R.setAttribute("uv",new $e(new Float32Array(48),2)),R.computeVertexNormals(),i.push(R),{topStationPos:new S(t.pos[0],t.pos[1],t.pos[2]),tVec:e.clone(),rightVec:n.clone(),startOffsetU:o,endOffsetU:a,halfW:p,yStart:b,yEndTop:w}}function eo(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),a=new Uint32Array(e);let r=0,l=0;for(const h of i){const d=h.attributes.position.array,p=h.attributes.normal.array,x=h.attributes.uv?h.attributes.uv.array:null,v=h.attributes.position.count;if(n.set(d,r*3),s.set(p,r*3),x&&o.set(x,r*2),h.index){const _=h.index.array;for(let f=0;f<_.length;f++)a[l+f]=_[f]+r;l+=_.length}else{for(let _=0;_<v;_++)a[l+_]=r+_;l+=v}r+=v}const c=new li;return c.setAttribute("position",new $e(n,3)),c.setAttribute("normal",new $e(s,3)),c.setAttribute("uv",new $e(o,2)),c.setIndex(new $e(a,1)),c}function Wi(i,t,e,n,s,o=6){const a=new S().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=new Ni(s,n,r,o),c=new S().addVectors(t,e).multiplyScalar(.5),h=new Zi().setFromUnitVectors(new S(0,1,0),a.clone().normalize()),d=new Dn().compose(c,h,new S(1,1,1));l.applyMatrix4(d),i.push(l)}function Bo(i,t,e,n,s,o,a,r,l=0){const c=new qe(o,a,r);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function wu(i,t,e,n,s,o){const a=new S().subVectors(e,t),r=a.length();if(r<1e-4)return;const l=a.normalize(),c=o.clone().addScaledVector(l,-o.dot(l));c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize();const h=new S().crossVectors(l,c).normalize();c.crossVectors(h,l).normalize();const d=new S().addVectors(t,e).multiplyScalar(.5),p=new Dn().makeBasis(h,l,c);p.setPosition(d);const x=new qe(n,r,s);x.applyMatrix4(p),i.push(x)}function Su(i,t,e,n,s,o,a,r,l,c=!0){const h=t-o.x*a,d=e-o.z*a,p=t+o.x*a,x=e+o.z*a,v=t-o.x*r,_=e-o.z*r,f=t+o.x*r,m=e+o.z*r,E=l?l(v,_):n,C=l?l(f,m):n,y=new S(h,s,d),P=new S(p,s,x),I=new S(v,E-.32,_),U=new S(f,C-.32,m);if(Wi(i,I,y,.056,.042,4),Wi(i,U,P,.056,.042,4),Wi(i,y,P,.044,.044,4),c){const D=y.clone().lerp(P,.28),b=P.clone().lerp(y,.28),w=y.clone().lerp(I,Math.min(.45,.26/Math.max(.4,y.y-I.y))),L=P.clone().lerp(U,Math.min(.45,.26/Math.max(.4,P.y-U.y)));Wi(i,w,D,.02,.02,4),Wi(i,L,b,.02,.02,4)}return{lTop:y,rTop:P}}function Aw(i,t,e,n=null,s={}){const{sampleTerrainNormal:o=null,snowMixUniform:a=null,sunDirUniform:r=null,centerConfig:l=yf}=s,c=new Set([2,3,4,6]),h=.55,d=4.55,p=3.65,x=1.6,v=.7,_=new Ss,f=[],m=[],E=[],C=[],y=[],P=[],I=[],U=[],D=[],b=[],w=[],L=[],G=[],Y=[],X=[],$=new Qn({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),q=new Qn({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),rt=new Qn({color:4482634,roughness:.64,metalness:.28,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),k=new Qn({color:9740186,roughness:.5,metalness:.48,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),R=new Qn({color:2500910,roughness:.55,metalness:.65}),N=new Qn({color:3356477,roughness:.65,metalness:.45}),H=24,nt={value:Array.from({length:H},()=>new un(99999,99999))},lt={value:0};if(s!=null&&s.enableExpPoleShader){const J=(Dt,Ht)=>{const Me=Dt.onBeforeCompile;Dt.customProgramCacheKey=()=>`pole_black_${Ht}_v1`,Dt.onBeforeCompile=(Wt,Oe)=>{Me&&Me(Wt,Oe),Wt.uniforms.uBlackPoles=nt,Wt.uniforms.uBlackPoleCount=lt,Wt.vertexShader=Wt.vertexShader.replace("#include <common>",`#include <common>
            varying vec2 vPoleWorldXZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vec4 poleWPos = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              poleWPos = instanceMatrix * poleWPos;
            #endif
            vPoleWorldXZ = (modelMatrix * poleWPos).xz;`),Wt.fragmentShader=Wt.fragmentShader.replace("#include <common>",`#include <common>
            uniform vec2 uBlackPoles[${H}];
            uniform int uBlackPoleCount;
            varying vec2 vPoleWorldXZ;`).replace("#include <color_fragment>",`#include <color_fragment>
            for (int i = 0; i < ${H}; i++) {
              if (i >= uBlackPoleCount) break;
              if (distance(vPoleWorldXZ, uBlackPoles[i]) < 0.72) {
                diffuseColor.rgb = vec3(0.015, 0.015, 0.02);
                break;
              }
            }`)}};J($,"blue"),J(q,"red"),J(rt,"green"),J(k,"silver"),J(N,"wheel")}function Z(J,Dt){if(!(s!=null&&s.enableExpPoleShader))return;const Ht=lt.value;for(let Me=0;Me<Ht;Me++){const Wt=nt.value[Me];if((Wt.x-J)*(Wt.x-J)+(Wt.y-Dt)*(Wt.y-Dt)<.09)return}Ht<H&&(nt.value[Ht].set(J,Dt),lt.value=Ht+1)}const K=new Qn({color:15231511,roughness:.48,metalness:.12}),ht=new Qn({color:16777215,roughness:.46,metalness:.24}),xt=new Qn({color:5520426,roughness:.86,metalness:.03}),ut=new Qn({color:15857404,roughness:.62,metalness:.02}),at={value:1},ft=new Qn({color:13216126,roughness:.84,metalness:.02,flatShading:!0});ft.customProgramCacheKey=()=>"tbar_ramp_wood_snow_v1",ft.onBeforeCompile=J=>{J.uniforms.uRampSnow=at,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)};const Q=[],te=new Map,W=new S(0,1,0),T=new Dn,_t=new Dn;for(const J of i){const Dt=J.type==="chair_lift",Ht=J.type==="rope_tow",Me=J.style==="tilted_green",Wt=J.id===1?!l.CENTER_1:J.id===8?!l.CENTER_2:!!J.inactive,Oe=J.id===4,ze=!Dt&&!Ht&&c.has(J.id),We=Oe?w:f,Ge=Oe?w:y,Ce=Oe?L:P,Se=Oe?w:U,pi=Oe?X:G,si=Dt?1.85:Ht?.25:1.5,Mn=Dt?.27:Ht?.15:Me?.21:.22,Ve=Dt?.085:.062,pn=Dt?.055:.04,gn=J.pylons.map(Kn=>({...Kn,pos:[...Kn.pos]})),je=Dt||!Ht?[]:null;je&&te.set(J.id,je);let Fn=0;if(ze&&gn.length>=2){const Kn=gn[1].pos[0]-gn[0].pos[0],ae=gn[1].pos[2]-gn[0].pos[2],_i=Math.hypot(Kn,ae)||1,as=Kn/_i,Ai=ae/_i;gn[0].pos[0]-=as*h,gn[0].pos[2]-=Ai*h,e&&(gn[0].pos[1]=e(gn[0].pos[0],gn[0].pos[2])),Fn=h}const on=[],Wn=[],hi=[];let ni=null,fs=null,js=null,io=null,so=null;for(let Kn=0;Kn<gn.length;Kn++){const ae=gn[Kn],_i=Dt&&!!ae.is_mid_station,as=Dt&&Kn===gn.length-1,Ai=!Dt&&!Ht,gs=Ai&&!!ae.is_station,xs=_i?.88:as?si*.5*1.16:Ht?Kn===0?.25:.24:Me?gs?Kn===0?J.id===8?.6:1:.95:ae.is_entry?J.id===8?1.08*.8:1.08:si*.9:gs?ze?si/1.5*.7:si/1.5:Ai?si*.9:si,Ci=Ht&&e?e(ae.pos[0],ae.pos[2]):ae.pos[1],Je=new S(ae.pos[0],Ci+xs,ae.pos[2]);Dt&&hi.push(new S(Je.x,Je.y+.035,Je.z));const Pi=Math.max(0,Kn-1),$n=Math.min(gn.length-1,Kn+1),En=new S(gn[$n].pos[0]-gn[Pi].pos[0],0,gn[$n].pos[2]-gn[Pi].pos[2]).normalize(),Tn=new S(-En.z,0,En.x),Si=Je.clone().addScaledVector(Tn,-Mn),An=Je.clone().addScaledVector(Tn,Mn);if(Kn===0&&(fs=En.clone(),js=Tn.clone()),Kn===gn.length-1&&(io=En.clone(),so=Tn.clone()),Dt){const Ln=_i?Ve*.5:Ve,Yn=_i?pn*.5:pn,Gn=new S(ae.pos[0],ae.pos[1]-.18,ae.pos[2]),wi=Je.clone().add(new S(0,-.14,0));Wi(f,Gn,wi,Ln,Yn*1.04,6);const qn=Je.clone().add(new S(0,.03,0));Wi(m,wi,qn,Yn*1.08,Yn*1.04,6),Wi(m,Si,An,_i?.024:.03,_i?.024:.03,5);const ds=Je.clone().add(new S(0,_i?-.28:-.35,0)),Nn=_i?.015:.019;if(Wi(m,ds,Si.clone().lerp(Je,.25),Nn,Nn,4),Wi(m,ds,An.clone().lerp(Je,.25),Nn,Nn,4),je){const Ri=e?e(ae.pos[0],ae.pos[2]):ae.pos[1];je.push({base:[ae.pos[0],Ri,ae.pos[2]],top:[Je.x,Je.y,Je.z],segments:[[[ae.pos[0],Ri-.1,ae.pos[2]],[Je.x,Je.y+.03,Je.z],.13],[[Si.x,Si.y,Si.z],[An.x,An.y,An.z],.11]]})}}else if(Me&&ae.is_station){const Ln=e?e(ae.pos[0],ae.pos[2]):ae.pos[1],Yn=new S(ae.pos[0],Ln-.32,ae.pos[2]),Gn=new S(ae.pos[0],Je.y-.1,ae.pos[2]);wu(E,Yn,Gn,.14,.14,En),T.makeBasis(Tn.clone().negate(),W,En),_t.makeTranslation(ae.pos[0],Je.y-.17,ae.pos[2]);const wi=_t.clone().multiply(T);Bo(E,wi,0,0,0,.26,.16,.28),je&&je.push({base:[ae.pos[0],Ln,ae.pos[2]],top:[Je.x,Je.y,Je.z],segments:[[[ae.pos[0],Ln-.1,ae.pos[2]],[Je.x,Je.y,Je.z],.22],[[Si.x,Si.y,Si.z],[An.x,An.y,An.z],.16]]}),J.id===8&&Kn===gn.length-1&&(ni=Wp(I,ae,En,Tn,Mn,x,v,e))}else if(Me){const Gn=ae.pos[0]+Tn.x*.21,wi=ae.pos[2]+Tn.z*.21,qn=e?e(Gn,wi):ae.pos[1],ds=new S(Gn,qn-.3,wi),Nn=new S(ae.pos[0]+Tn.x*-.11,Je.y-.03,ae.pos[2]+Tn.z*-.11);wu(E,ds,Nn,.095,.125,En),T.makeBasis(Tn.clone().negate(),W,En),_t.makeTranslation(Gn,qn+.02,wi),Bo(U,_t.clone().multiply(T),0,0,0,.14,.12,.16);const Ri=Mn+.055,Ki=Je.clone().addScaledVector(Tn,-Ri),ls=Je.clone().addScaledVector(Tn,Ri);wu(C,Ki,ls,.052,.064,En),_t.makeTranslation(Nn.x,Je.y+.025,Nn.z),Bo(C,_t.clone().multiply(T),0,0,0,.15,.048,.088),je&&je.push({base:[Gn,qn,wi],top:[Je.x,Je.y,Je.z],segments:[[[Gn,qn-.05,wi],[Nn.x,Nn.y,Nn.z],.13],[[Ki.x,Ki.y,Ki.z],[ls.x,ls.y,ls.z],.11]]})}else if(!Ht&&ae.is_station){const Ln=Je.y+.06,Yn=.24,Gn=Mn+.13,wi=Gn+.12,qn=Su(We,ae.pos[0]+En.x*Yn,ae.pos[2]+En.z*Yn,ae.pos[1],Ln,Tn,Gn,wi,e,!1),ds=Su(We,ae.pos[0]-En.x*Yn,ae.pos[2]-En.z*Yn,ae.pos[1],Ln,Tn,Gn,wi,e,!1);Wi(We,qn.lTop,ds.lTop,.04,.04,4),Wi(We,qn.rTop,ds.rTop,.04,.04,4),T.makeBasis(Tn.clone().negate(),W,En),_t.makeTranslation(ae.pos[0],Ln+.03,ae.pos[2]);const Nn=_t.clone().multiply(T),Ri=.44,Ki=Gn*1.48,ls=Yn*2+.3,So=Math.cos(Ri)*Ki*.5,vs=Math.sin(Ri)*Ki*.5;if(Bo(Ge,Nn,-So,vs,0,Ki,.028,ls,Ri),Bo(Ge,Nn,So,vs,0,Ki,.028,ls,-Ri),Bo(Ce,Nn,-So,vs+.036,0,Ki*1.04,.052,ls+.03,Ri),Bo(Ce,Nn,So,vs+.036,0,Ki*1.04,.052,ls+.03,-Ri),Bo(Ce,Nn,0,vs*2+.044,0,.09,.048,ls+.03,0),je){const Hs=e?e(ae.pos[0],ae.pos[2]):ae.pos[1],Ws=Ln+.03+vs*2+.05;je.push({base:[ae.pos[0],Hs,ae.pos[2]],top:[Je.x,Ws,Je.z],segments:[[[ae.pos[0]-Tn.x*wi,Hs,ae.pos[2]-Tn.z*wi],[qn.lTop.x,Ln,qn.lTop.z],.15],[[ae.pos[0]+Tn.x*wi,Hs,ae.pos[2]+Tn.z*wi],[qn.rTop.x,Ln,qn.rTop.z],.15],[[ae.pos[0]-Tn.x*Gn,Ln+.06,ae.pos[2]-Tn.z*Gn],[ae.pos[0]+Tn.x*Gn,Ln+.06,ae.pos[2]+Tn.z*Gn],.24]]})}J.id===3&&Kn===gn.length-1&&(ni=Wp(I,ae,En,Tn,Mn,d,p,e))}else if(Ht){T.makeBasis(Tn.clone().negate(),W,En),_t.makeTranslation(ae.pos[0],Ci,ae.pos[2]);const Ln=_t.clone().multiply(T);Kn===0?(Bo(f,Ln,0,.04,.02,.22,.2,.26),Bo(U,Ln,0,.146,.02,.23,.015,.27),Bo(f,Ln,0,.05,.16,.13,.2,.12)):Bo(f,Ln,0,.035,-.02,.19,.18,.22),Wi(C,new S(ae.pos[0],Ci+.08,ae.pos[2]),new S(ae.pos[0],Je.y-.012,ae.pos[2]),.028,.024,6)}else{const Ln=(Mn+.12)*1.2,Yn=Ln+.12*1.2;if(Su(We,ae.pos[0],ae.pos[2],ae.pos[1],Je.y,Tn,Ln,Yn,e,!0),je){const Gn=e?e(ae.pos[0],ae.pos[2]):ae.pos[1],wi=[ae.pos[0]-Tn.x*Yn,Gn,ae.pos[2]-Tn.z*Yn],qn=[ae.pos[0]+Tn.x*Yn,Gn,ae.pos[2]+Tn.z*Yn],ds=[Je.x-Tn.x*Ln,Je.y,Je.z-Tn.z*Ln],Nn=[Je.x+Tn.x*Ln,Je.y,Je.z+Tn.z*Ln];je.push({base:[ae.pos[0],Gn,ae.pos[2]],top:[Je.x,Je.y,Je.z],segments:[[wi,ds,.13],[qn,Nn,.13],[ds,Nn,.13]]})}}if(ae.is_station&&Me)Y.push({liftIdx:Q.length,pos:new S(Je.x,Je.y-.04,Je.z),radius:Mn*.98,wasVisible:!0});else if(ae.is_station&&Ht)Y.push({liftIdx:Q.length,pos:new S(Je.x,Je.y-.012,Je.z),radius:Mn*.96,wasVisible:!0});else if(ae.is_station)pi.push({liftIdx:Q.length,pos:new S(Je.x,Je.y-.07,Je.z),radius:Mn*.95,wasVisible:!0});else if(_i){const Yn=Je.y+.02,Gn=.05,wi=Yn+Gn,qn=wi+.036,ds=new Zi().setFromUnitVectors(new S(1,0,0),Tn);for(const Nn of[Si,An]){const Ri=new S(Nn.x-En.x*.3,qn,Nn.z-En.z*.3),Ki=new S(Nn.x+En.x*.3,qn,Nn.z+En.z*.3),ls=new S(Nn.x,Je.y,Nn.z),So=new S(Nn.x,qn,Nn.z);Wi(m,Ri,Ki,.017,.017,5),Wi(m,ls,So,.016,.016,4),Wi(m,ls,new S(Nn.x-En.x*.2,qn,Nn.z-En.z*.2),.012,.012,4),Wi(m,ls,new S(Nn.x+En.x*.2,qn,Nn.z+En.z*.2),.012,.012,4);for(let vs=-2;vs<=2;vs++){const Hs=vs*.15,Ws=new Ni(Gn,Gn,.028,10);Ws.rotateZ(Math.PI*.5),Ws.applyQuaternion(ds),Ws.translate(Nn.x+En.x*Hs,wi,Nn.z+En.z*Hs),U.push(Ws)}}on.push(new S(An.x-En.x*.3,Yn,An.z-En.z*.3)),on.push(new S(An.x+En.x*.3,Yn,An.z+En.z*.3)),Wn.push(new S(Si.x-En.x*.3,Yn,Si.z-En.z*.3)),Wn.push(new S(Si.x+En.x*.3,Yn,Si.z+En.z*.3))}else for(const Ln of[Si,An]){const Yn=new Ni(.055,.055,.03,10);Yn.rotateZ(Math.PI*.5);const Gn=new Zi().setFromUnitVectors(new S(1,0,0),Tn);Yn.applyQuaternion(Gn),Yn.translate(Ln.x,Dt||Ht?Ln.y:Ln.y-.04,Ln.z),Se.push(Yn)}if(!_i){const Ln=Dt?.02:Ht?0:-.02,Yn=Me?Si:An,Gn=Me?An:Si;on.push(Yn.clone().add(new S(0,Ln,0))),Wn.push(Gn.clone().add(new S(0,Ln,0)))}}const wo=(Kn,ae=.013,_i=D,as=!1)=>{const Ai=[];let gs=0;const xs=[0];for(let Ci=0;Ci<Kn.length-1;Ci++){const Je=Kn[Ci],Pi=Kn[Ci+1],$n=Je.distanceTo(Pi),En=4;for(let Tn=0;Tn<En;Tn++){const Si=Tn/En,An=(Tn+1)/En,Ln=new S().lerpVectors(Je,Pi,Si),Yn=new S().lerpVectors(Je,Pi,An),Gn=as||$n<1.5?0:.14*Math.min($n/10,1.4),wi=Gn*Math.sin(Math.PI*Si),qn=Gn*Math.sin(Math.PI*An);Ln.y-=wi,Yn.y-=qn,Wi(_i,Ln,Yn,ae,ae,4),Ai.length===0&&Ai.push(Ln.clone()),gs+=Ln.distanceTo(Yn),Ai.push(Yn.clone()),xs.push(gs)}}return{samples:Ai,cumLens:xs,totalLen:gs}},cs=Dt?.013/1.5:Ht?.0085:.013,ms=Dt?b:Oe?w:D,Gs=wo(on,cs,ms,Ht),oo=wo(Wn.slice().reverse(),cs,ms,Ht);if(Dt&&hi.length>=2)for(let _i=0;_i<hi.length-1;_i++){const as=hi[_i],Ai=hi[_i+1],gs=as.distanceTo(Ai),xs=gs<1.5?0:.24*Math.min(gs/10,1.4);for(let Ci=0;Ci<6;Ci++){const Je=Ci/6,Pi=(Ci+1)/6,$n=new S().lerpVectors(as,Ai,Je),En=new S().lerpVectors(as,Ai,Pi);$n.y-=xs*Math.sin(Math.PI*Je),En.y-=xs*Math.sin(Math.PI*Pi),Wi(b,$n,En,.013,.013,4)}}const Ii=new Ho;for(const Kn of Gs.samples)Ii.expandByPoint(Kn);for(const Kn of oo.samples)Ii.expandByPoint(Kn);Ii.expandByScalar(Dt?4:1.8);const zo=Dt?2.55:Ht?1.15:1.65*1.5*1.5,Qo=Math.max(4,Math.floor(Gs.totalLen/zo)),ao=!Dt,bs=Ht,Wo=ao&&on.length>0&&Wn.length>0?on[on.length-1].clone().add(Wn[Wn.length-1]).multiplyScalar(.5):null,Ds=ao&&on.length>0&&Wn.length>0?on[0].clone().add(Wn[0]).multiplyScalar(.5):null,Xo=ao?Math.PI*Mn:0,ua=ao?Math.PI*Mn:0,fa=ao?Gs.totalLen+Xo+oo.totalLen+ua:0,Jo=Dt?.62:Ht?.38:.72;Q.push({id:J.id,name:J.name,type:J.type,style:J.style||null,isChair:Dt,isBabyLift:bs,isClosedLoop:ao,isGhost:Oe,isInactive:Wt,isReversed:Me,active:!Wt,activeSpeedU:Jo,poleH:si,crossHalf:Mn,upCable:Gs,downCable:oo,topTurnCenter:Wo,topTurnFwd:io,topTurnRight:so,topArcLen:Xo,botTurnCenter:Ds,botTurnFwd:fs,botTurnRight:js,botArcLen:ua,loopLen:fa,loopDist:ao&&Me?.29*(fa/(Qo*2)):0,bounds:Ii,nCarriers:Qo,speedU:Wt?0:Jo,phase:Me?.29/Qo:0,carriers:[],midStation:J.mid_station||null,botExtendU:Fn,exitRamp:ni,rampStartOffsetU:J.id===3?d:J.id===8?x:0})}const wt=new en(eo(f),$);if(wt.castShadow=!0,wt.receiveShadow=!0,_.add(wt),m.length>0){const J=new en(eo(m),q);J.castShadow=!0,J.receiveShadow=!0,_.add(J)}if(E.length>0){const J=new en(eo(E),rt);J.castShadow=!0,J.receiveShadow=!0,_.add(J)}if(C.length>0){const J=new en(eo(C),k);J.castShadow=!0,J.receiveShadow=!0,_.add(J)}if(y.length>0){const J=new en(eo(y),xt);J.castShadow=!0,J.receiveShadow=!0,_.add(J)}let St=null;if(P.length>0&&(St=new en(eo(P),ut),St.castShadow=!0,St.receiveShadow=!0,_.add(St)),I.length>0){const J=new en(eo(I),ft);J.castShadow=!0,J.receiveShadow=!0,_.add(J)}const At=new en(eo(U),N);At.castShadow=!0,_.add(At);const se=[new Ni(1,1,.045,10),new qe(1.92,.024,.14),new qe(.14,.024,1.92),new Ni(.24,.24,.075,8)],Tt=eo(se),z=new Mi(Tt,N,Math.max(1,G.length));z.count=G.length,_.add(z);const A=new Mi(Tt,k,Math.max(1,Y.length));A.count=Y.length,_.add(A);const st=n||$;if(w.length>0){const J=new en(eo(w),st);_.add(J)}let bt=null;L.length>0&&(bt=new en(eo(L),st),_.add(bt));const Gt=new Mi(Tt,st,Math.max(1,X.length));if(Gt.count=X.length,_.add(Gt),D.length>0){const J=new en(eo(D),R);_.add(J)}if(b.length>0){const J=new en(eo(b),R);J.castShadow=!0,_.add(J)}let V=0,F=0,ct=0,it=0;for(const J of Q)J.isChair?it+=J.nCarriers*2:J.isBabyLift?ct+=J.nCarriers*2:J.isGhost?F+=J.nCarriers*2:V+=J.nCarriers*2;const jt=new Qn({color:9410206,roughness:.58,metalness:.08}),Rt=[],Ft=new Ni(.014,.015,.026,6);Ft.translate(0,.012,0),Rt.push(Ft);const xe=new Ni(.01,.011,.185,6);xe.translate(0,.105,0),Rt.push(xe);const ue=new Ni(.013,.014,.024,6);ue.translate(0,.195,0),Rt.push(ue);const $t=new Mi(eo(Rt),jt,Math.max(1,ct));$t.count=ct,$t.castShadow=!0;const me=new Ni(.0085,.0085,1,4);me.translate(0,.5,0);const Yt=new Mi(me,N,Math.max(1,V));Yt.count=V;const Ee=new Mi(me,st,Math.max(1,F));Ee.count=F;const j=new Ni(.0145,.0145,1,5);j.translate(0,.5,0);const Qt=new Mi(j,K,Math.max(1,V));Qt.count=V;const gt=new Mi(j,st,Math.max(1,F));gt.count=F;const Vt=new Ni(.015,.015,.3,5);Vt.rotateZ(Math.PI*.5);const fe=new Mi(Vt,N,Math.max(1,V));fe.count=V;const ne=new Mi(Vt,st,Math.max(1,F));ne.count=F;const Le=[];Wi(Le,new S(0,0,-.045),new S(0,0,.045),.015,.015,5),Wi(Le,new S(0,-.025,0),new S(0,-.004,0),.022,.022,6);const nn=[new S(0,-.008,0),new S(-.088,-.042,0),new S(-.088,-.125,0),new S(.104,-.235,0),new S(.104,-.575,0),new S(.075,-.6,0),new S(-.082,-.6,0)];for(let J=0;J<nn.length-1;J++)Wi(Le,nn[J],nn[J+1],.0115,.0115,5);Wi(Le,new S(-.088,-.575,.062),new S(-.088,-.495,.062),.008,.008,4),Wi(Le,new S(-.088,-.495,.062),new S(-.088,-.495,-.064),.008,.008,4),Wi(Le,new S(-.088,-.575,-.064),new S(-.088,-.415,-.064),.008,.008,4),Wi(Le,new S(.088,-.575,-.064),new S(.088,-.415,-.064),.008,.008,4),Wi(Le,new S(-.088,-.415,-.064),new S(.088,-.415,-.064),.008,.008,4);const cn=new qe(.165,.026,.132);cn.translate(0,-.574,0),Le.push(cn);for(const J of[-.528,-.492,-.456,-.424]){const Dt=new qe(.16,.022,.018);Dt.translate(0,J,-.062),Le.push(Dt)}const Ne=new Mi(eo(Le),ht,it);Ne.castShadow=!1;const On=[],Fe=new qe(.05,.04,.09);Fe.translate(0,-.01,0),On.push(Fe);const Hn=[new S(0,-.01,0),new S(-.088,-.08,0),new S(.104,-.235,0),new S(.104,-.575,0)];for(let J=0;J<Hn.length-1;J++)Wi(On,Hn[J],Hn[J+1],.02,.02,4);const vi=new qe(.175,.036,.145);vi.translate(0,-.574,0),On.push(vi);const zn=new qe(.175,.145,.03);zn.translate(0,-.482,-.06),On.push(zn);const sn=new ca({colorWrite:!1,depthWrite:!1}),mn=new Mi(eo(On),sn,it);mn.castShadow=!0,mn.receiveShadow=!1;const kn=(J,Dt)=>{Ne.setMatrixAt(J,Dt),mn.setMatrixAt(J,Dt)},yi=()=>{Ne.instanceMatrix.needsUpdate=!0,mn.instanceMatrix.needsUpdate=!0},Un=[new Ut("#c9a83f"),new Ut("#3c6ca2"),new Ut("#b14340")];for(let J=0;J<it;J++)Ne.setColorAt(J,Un[J%3]);Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0),_.add(Yt,Qt,fe,Ee,gt,ne,$t,Ne,mn);for(const J of[z,A,Gt,Yt,Qt,fe,Ee,gt,ne,$t,Ne,mn])J.frustumCulled=!1;let Ji=0,ts=0,Ti=0,ji=0;function bn(J,Dt){const Ht=J.loopLen,Me=((Dt.baseLoopS+J.loopDist)%Ht+Ht)%Ht,Wt=J.upCable.totalLen,Oe=Wt+J.topArcLen,ze=Oe+J.downCable.totalLen;Dt.loopS=Me,Me<Wt?(Dt.side="up",Dt.segU=Me/Math.max(1e-5,Wt)):Me<Oe?(Dt.side="top_turn",Dt.segU=(Me-Wt)/Math.max(1e-5,J.topArcLen)):Me<ze?(Dt.side="down",Dt.segU=(Me-Oe)/Math.max(1e-5,J.downCable.totalLen)):(Dt.side="bot_turn",Dt.segU=(Me-ze)/Math.max(1e-5,J.botArcLen))}for(const J of Q)if(J.isClosedLoop){const Dt=J.nCarriers*2;for(let Ht=0;Ht<Dt;Ht++){const Me={baseLoopS:Ht/Dt*J.loopLen,loopS:0,segU:0,baseU:0,side:"up",curLagU:0,riderS:0,guideRider:null,isGuiding:!1,anim:null,instIdx:J.isBabyLift?Ti++:J.isGhost?ts++:Ji++,riders:[],isOccupied:!1,barPos:new S,barYaw:0,wasVisible:!0};bn(J,Me),Me.baseU=Me.side==="up"?Me.segU:0,J.carriers.push(Me)}}else for(let Dt=0;Dt<J.nCarriers;Dt++)J.carriers.push({baseU:Dt/J.nCarriers,side:"up",instIdx:J.isChair?ji++:J.isGhost?ts++:Ji++,riders:[],isOccupied:!1,barPos:new S,barYaw:0,wasVisible:!0}),J.carriers.push({baseU:J.style==="tilted_green"?(Dt+.41)/J.nCarriers%1:Dt/J.nCarriers,side:"down",instIdx:J.isChair?ji++:J.isGhost?ts++:Ji++,riders:[],isOccupied:!1,barPos:new S,barYaw:0,wasVisible:!0});{const J=[];for(const Dt of Q)if(!(Dt.isChair||Dt.isBabyLift||Dt.isGhost||Dt.isInactive))for(const Ht of Dt.carriers)J.push(Ht);if(J.length>0){const Dt=Math.max(1,Math.round(J.length*.03));for(let Ht=0;Ht<Dt;Ht++){const Me=Ht+Math.floor(Math.random()*(J.length-Ht)),Wt=J[Me];J[Me]=J[Ht],Wt.isBroken=!0,Wt.brokenType=Math.random()<.5?"no_stem_stick":"no_stick"}}}function es(J,Dt,Ht,Me){const Wt=Math.max(0,Math.min(J.totalLen,Dt)),Oe=J.cumLens;let ze=0,We=Oe.length-1;for(;ze+1<We;){const Se=ze+We>>1;Oe[Se]<=Wt?ze=Se:We=Se}const Ge=Math.max(Oe[We]-Oe[ze],1e-5),Ce=(Wt-Oe[ze])/Ge;Ht.lerpVectors(J.samples[ze],J.samples[We],Ce),Me.subVectors(J.samples[We],J.samples[ze]).normalize()}function qi(J,Dt,Ht,Me){const Wt=(Dt%1+1)%1*J.totalLen;es(J,Wt,Ht,Me)}function Bi(J,Dt,Ht){const Me=e?e(Dt,Ht):0,Wt=J.exitRamp;if(!Wt)return Me;const Oe=Dt-Wt.topStationPos.x,ze=Ht-Wt.topStationPos.z,We=-(Oe*Wt.tVec.x+ze*Wt.tVec.z),Ge=Oe*Wt.rightVec.x+ze*Wt.rightVec.z,Ce=(Wt.startOffsetU-We)/Math.max(1e-4,Wt.startOffsetU-Wt.endOffsetU);return Ce>=0&&Ce<=1&&Math.abs(Ge)<=Wt.halfW?Math.max(Me,Wt.yStart+(Wt.yEndTop-Wt.yStart)*Ce):Me}function ei(J,Dt,Ht,Me){const Wt=J.exitRamp;if(!Wt)return;const Oe=Wt.startOffsetU-(Wt.startOffsetU-Wt.endOffsetU)*.42,ze=(J.isReversed?-1:1)*J.crossHalf*.92,We=Wt.topStationPos.x-Wt.tVec.x*Oe+Wt.rightVec.x*ze,Ge=Wt.topStationPos.z-Wt.tVec.z*Oe+Wt.rightVec.z*ze,Ce=Wt.yStart+(Wt.yEndTop-Wt.yStart)*.42+.025;Dt.anim={type:"ramp_throw",t:0,fallDur:.36,retractDur:1,startPos:Ht.clone(),landPos:new S(We,Ce,Ge),startYaw:Me}}function B(J,Dt,Ht){J.anim={type:"guide_retract",t:0,dur:.4,startPos:Dt.clone(),startYaw:Ht}}let ot=null;{const J=Ve=>{const pn=Math.max(0,Math.min(1,Ve));return pn*pn*(3-2*pn)},Dt=[],Ht=[],Me=[],Wt=[],Oe=[],ze=[],We=[],Ge=[],Ce=new S,Se=new S,pi=new S(0,1,0),si=.252;let Mn=0;for(const Ve of Q){if(Ve.isChair||Ve.type==="rope_tow"||Ve.isGhost||Ve.isInactive)continue;const pn=Ve.isReversed?.042:-.042,gn=Ve.upCable.totalLen,je=Ve.id===3?1.75:Ve.id===1||Ve.id===5?.95:Ve.id===8?.8:.55+(Ve.botExtendU||0),Fn=gn-(Ve.rampStartOffsetU>0?Ve.rampStartOffsetU+.45:1);if(Fn<=je+.5)continue;const on=Math.max(2,Math.ceil((Fn-je)/.65));for(let Wn=0;Wn<=on;Wn++){const hi=je+(Fn-je)*Wn/on;qi(Ve.upCable,hi/Math.max(gn,1e-4),Ce,Se);const ni=Math.hypot(Se.x,Se.z)||1,fs=Se.x/ni,js=Se.z/ni,io=-js,so=fs,wo=J((hi-je)/.75)*J((Fn-hi)/.75);for(let cs=0;cs<3;cs++){const ms=cs*.5,Gs=pn+(ms-.5)*2*si,oo=Ce.x+io*Gs,Ii=Ce.z+so*Gs,zo=(e?e(oo,Ii):Ce.y)+.015;o?o(oo,Ii,pi):pi.set(0,1,0),Dt.push(oo,zo,Ii),Ht.push(pi.x,pi.y,pi.z),Me.push(ms,hi),Wt.push(hi),Oe.push(wo),ze.push(fs,0,js),We.push(io,0,so)}if(Wn<on){const cs=Mn+Wn*3,ms=cs+3;Ge.push(cs,cs+1,ms+1,cs,ms+1,ms),Ge.push(cs+1,cs+2,ms+2,cs+1,ms+2,ms+1)}}Mn+=(on+1)*3}if(Ge.length>0){const Ve=new li;Ve.setAttribute("position",new xi(Dt,3)),Ve.setAttribute("normal",new xi(Ht,3)),Ve.setAttribute("uv",new xi(Me,2)),Ve.setAttribute("aAlong",new xi(Wt,1)),Ve.setAttribute("aFade",new xi(Oe,1)),Ve.setAttribute("aTangent",new xi(ze,3)),Ve.setAttribute("aRight",new xi(We,3)),Ve.setIndex(Ge),ot=Ew({sunDirUniform:r,snowMixUniform:a});const pn=new en(Ve,ot);pn.name="TbarCompactedTracks",pn.renderOrder=-1,pn.frustumCulled=!1,_.add(pn)}}const mt=new S,It=new S,dt=new S,we=new S,Te=new S,oe=new Zi,De=new S(1,1,1),Qe=new Dn,rn=new S(0,1,0);{let J=!1,Dt=!1,Ht=!1,Me=!1,Wt=!1,Oe=!1,ze=!1;for(let We=0;We<Q.length;We++){const Ge=Q[We];if(Ge.active)continue;for(const Se of Ge.carriers){if(Ge.isInactive&&Ge.type==="t-bar"){Se.wasVisible=!0,ci(Ge,Se,mt,It),Me=!0;continue}Se.wasVisible=!1,Ge.isChair?(kn(Se.instIdx,In),ze=!0):Ge.isBabyLift?($t.setMatrixAt(Se.instIdx,In),Oe=!0):Ge.isGhost?(Ee.setMatrixAt(Se.instIdx,In),gt.setMatrixAt(Se.instIdx,In),ne.setMatrixAt(Se.instIdx,In),Wt=!0):(Yt.setMatrixAt(Se.instIdx,In),Qt.setMatrixAt(Se.instIdx,In),fe.setMatrixAt(Se.instIdx,In),Me=!0)}const Ce=(Se,pi)=>{let si=!1;for(let Mn=0;Mn<Se.length;Mn++){const Ve=Se[Mn];Ve.liftIdx===We&&(oe.setFromAxisAngle(rn,0),De.set(Ve.radius,1,Ve.radius),Qe.compose(Ve.pos,oe,De),pi.setMatrixAt(Mn,Qe),si=!0)}return si};Ce(G,z)&&(J=!0),Ce(Y,A)&&(Dt=!0),Ce(X,Gt)&&(Ht=!0)}J&&(z.instanceMatrix.needsUpdate=!0),Dt&&(A.instanceMatrix.needsUpdate=!0),Ht&&(Gt.instanceMatrix.needsUpdate=!0),Me&&(Yt.instanceMatrix.needsUpdate=!0,Qt.instanceMatrix.needsUpdate=!0,fe.instanceMatrix.needsUpdate=!0),Wt&&(Ee.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0,ne.instanceMatrix.needsUpdate=!0),Oe&&($t.instanceMatrix.needsUpdate=!0),ze&&yi()}const Ze=J=>{const Dt=Math.max(0,Math.min(1,J));return Dt*Dt*(3-2*Dt)},Pn=(J,Dt,Ht)=>{let Me=(Dt-J+Math.PI)%(Math.PI*2);return Me<0&&(Me+=Math.PI*2),J+(Me-Math.PI)*Ht};function ln(J,Dt,Ht,Me){var pn,gn;if(J.isChair){const je=Math.atan2(Me.x,Me.z);return oe.setFromAxisAngle(rn,je),De.set(1,1,1),Qe.compose(Ht,oe,De),kn(Dt.instIdx,Qe),"chair"}if(J.isBabyLift){if(Dt.isOccupied?Te.subVectors(Dt.barPos,Ht):Te.set(0,0,0),Te.lengthSq()>1e-6)Te.normalize();else{const je=Math.hypot(Me.x,Me.z)||1,Fn=Me.x/je,on=Me.z/je,Wn=-on,hi=Fn;Te.set(Wn*.94-Fn*.22,-.18,hi*.94-on*.22).normalize()}return oe.setFromUnitVectors(rn,Te),De.set(1,1,1),Qe.compose(Ht,oe,De),$t.setMatrixAt(Dt.instIdx,Qe),"babyStick"}const Wt=Math.atan2(Me.x,Me.z);let Oe,ze=.18,We=.55;if(Dt.isOccupied)dt.copy(Dt.barPos),Oe=Dt.barYaw,ze=.28,We=Dt.isGuiding?.65:.4;else if(((pn=Dt.anim)==null?void 0:pn.type)==="ramp_throw"){const je=Dt.anim;if(je.t<je.fallDur){const Fn=Math.max(0,je.t/je.fallDur),on=1-(1-Fn)*(1-Fn);dt.x=je.startPos.x+(je.landPos.x-je.startPos.x)*on,dt.z=je.startPos.z+(je.landPos.z-je.startPos.z)*on,dt.y=je.startPos.y+(je.landPos.y-je.startPos.y)*(Fn*Fn)+Math.sin(Fn*Math.PI)*.06,dt.y=Math.max(dt.y,Bi(J,dt.x,dt.z)+.025),Oe=je.startYaw+Math.sin(Fn*Math.PI*.5)*.35,ze=.28}else{const Fn=Math.min(1,(je.t-je.fallDur)/je.retractDur),on=Ze(Fn),Wn=Ht.x,hi=Ht.y-.32,ni=Ht.z,fs=Math.sin(Fn*Math.PI*2.5)*(1-Fn)*Fn*.06;dt.x=je.landPos.x+(Wn-je.landPos.x)*on-Me.x*fs,dt.y=je.landPos.y+(hi-je.landPos.y)*on,dt.z=je.landPos.z+(ni-je.landPos.z)*on-Me.z*fs,dt.y=Math.max(dt.y,Bi(J,dt.x,dt.z)+.025),Oe=Pn(je.startYaw+.35,Wt,on),ze=.28+(.18-.28)*on}We=.55}else if(((gn=Dt.anim)==null?void 0:gn.type)==="guide_retract"){const je=Dt.anim,Fn=Math.min(1,je.t/je.dur),on=Ze(Fn);dt.set(je.startPos.x+(Ht.x-je.startPos.x)*on,je.startPos.y+(Ht.y-.32-je.startPos.y)*on,je.startPos.z+(Ht.z-je.startPos.z)*on),Oe=Pn(je.startYaw,Wt,on),ze=.28+(.18-.28)*on,We=.6}else Dt.isBroken&&Dt.brokenType==="no_stem_stick"?(dt.set(Ht.x,Ht.y-.24,Ht.z),Oe=Wt):(dt.set(Ht.x,Ht.y-.32,Ht.z),Oe=Wt);Te.subVectors(Ht,dt);const Ge=Math.max(.05,Te.length());Te.multiplyScalar(1/Ge);const Ce=Dt.isBroken&&Dt.brokenType==="no_stem_stick",Se=Ce?0:Math.min(ze,Ge*We),pi=Math.max(.02,Ge-Se);oe.setFromUnitVectors(rn,Te);const si=J.isGhost?Ee:Yt,Mn=J.isGhost?gt:Qt,Ve=J.isGhost?ne:fe;return Ce?Mn.setMatrixAt(Dt.instIdx,In):(De.set(1,Se,1),Qe.compose(dt,oe,De),Mn.setMatrixAt(Dt.instIdx,Qe)),we.copy(dt).addScaledVector(Te,Se),De.set(1,pi,1),Qe.compose(we,oe,De),si.setMatrixAt(Dt.instIdx,Qe),Dt.isBroken?Ve.setMatrixAt(Dt.instIdx,In):(oe.setFromAxisAngle(rn,Oe),De.set(1,1,1),Qe.compose(dt,oe,De),Ve.setMatrixAt(Dt.instIdx,Qe)),J.isGhost?"ghostTbar":"tbar"}function ci(J,Dt,Ht,Me){return Oi(J,Dt,Ht,Me),ln(J,Dt,Ht,Me)}function ti(J){for(const Dt of Q)if(!(!Dt.active||Dt.speedU===0))if(Dt.isClosedLoop){Dt.loopDist+=J*Dt.speedU,Dt.phase=Dt.loopDist/Dt.upCable.totalLen%1;for(const Ht of Dt.carriers)if(bn(Dt,Ht),Ht.anim){Ht.anim.t+=J;const Me=Ht.anim.type==="ramp_throw"?Ht.anim.fallDur+Ht.anim.retractDur:Ht.anim.dur;Ht.anim.t>=Me&&(Ht.anim=null)}}else Dt.phase=(Dt.phase+J*Dt.speedU/Dt.upCable.totalLen)%1}function wn(J,Dt,{hideCarriers:Ht=!0}={}){const Me=Q.find(Ce=>Ce.id===J);if(!Me)return!1;const Wt=!!Dt;if(Me.active===Wt&&(Wt||!Ht))return Wt;Me.active=Wt,Me.speedU=Wt?Me.activeSpeedU:0;let Oe=!1,ze=!1,We=!1,Ge=!1;for(const Ce of Me.carriers)if(Wt)Ce.wasVisible=!1;else if(Ce.isOccupied=!1,Ce.riders.length=0,Ce.anim=null,Ce.guideRider=null,Ce.isGuiding=!1,Ce.curLagU=0,Ht)Ce.wasVisible=!1,Me.isChair?(kn(Ce.instIdx,In),Oe=!0):Me.isBabyLift?($t.setMatrixAt(Ce.instIdx,In),Ge=!0):Me.isGhost?(Ee.setMatrixAt(Ce.instIdx,In),gt.setMatrixAt(Ce.instIdx,In),ne.setMatrixAt(Ce.instIdx,In),We=!0):(Yt.setMatrixAt(Ce.instIdx,In),Qt.setMatrixAt(Ce.instIdx,In),fe.setMatrixAt(Ce.instIdx,In),ze=!0);else{Ce.wasVisible=!0;const Se=ci(Me,Ce,mt,It);Se==="chair"?Oe=!0:Se==="babyStick"?Ge=!0:Se==="ghostTbar"?We=!0:ze=!0}return Oe&&yi(),ze&&(Yt.instanceMatrix.needsUpdate=!0,Qt.instanceMatrix.needsUpdate=!0,fe.instanceMatrix.needsUpdate=!0),We&&(Ee.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0,ne.instanceMatrix.needsUpdate=!0),Ge&&($t.instanceMatrix.needsUpdate=!0),Wt}function fn(J){const Dt=!!J;St&&(St.visible=Dt),bt&&(bt.visible=Dt),at.value=Dt?1:0}function ns(J){const Dt=J==="summer";for(const Ht of Q)Ht.isInactive||(Ht.type==="t-bar"||Ht.type==="rope_tow")&&(Dt?wn(Ht.id,!1,{hideCarriers:!1}):wn(Ht.id,!0))}function Vn(J=null){let Dt=!1,Ht=!1,Me=!1,Wt=!1,Oe=!1,ze=!1,We=!1,Ge=0,Ce=0;const Se=(Ve,pn)=>{Ve.isChair?(kn(pn.instIdx,In),Dt=!0):Ve.isBabyLift?($t.setMatrixAt(pn.instIdx,In),Wt=!0):Ve.isGhost?(Ee.setMatrixAt(pn.instIdx,In),gt.setMatrixAt(pn.instIdx,In),ne.setMatrixAt(pn.instIdx,In),Me=!0):(Yt.setMatrixAt(pn.instIdx,In),Qt.setMatrixAt(pn.instIdx,In),fe.setMatrixAt(pn.instIdx,In),Ht=!0)};for(const Ve of Q){if(!Ve.active){if(Ve.isChair||Ve.isGhost)for(const gn of Ve.carriers)gn.wasVisible&&(Ve.isChair?Ge++:Ce++);continue}if(!(!J||(Ve.isChair?J.isBoxInForestView(Ve.bounds):J.isBoxInVisualView(Ve.bounds)))){for(const gn of Ve.carriers)gn.wasVisible&&(Se(Ve,gn),gn.wasVisible=!1),J&&J.stats.carriersCulled++;continue}for(const gn of Ve.carriers){if(Oi(Ve,gn,mt,It),!(!J||(Ve.isChair?J.isInForestView(mt,2.5):J.isInVisualView(mt,2.2)))){gn.wasVisible&&(Se(Ve,gn),gn.wasVisible=!1),J&&J.stats.carriersCulled++;continue}gn.wasVisible=!0,Ve.isChair?Ge++:Ve.isGhost&&Ce++,J&&J.stats.carriersVisible++;const Fn=ln(Ve,gn,mt,It);Fn==="chair"?Dt=!0:Fn==="babyStick"?Wt=!0:Fn==="ghostTbar"?Me=!0:Ht=!0}}const pi=Ge>0;Ne.visible=pi,mn.visible=pi;const si=Ce>0;Ee.visible=si,gt.visible=si,ne.visible=si;const Mn=(Ve,pn)=>{let gn=!1;for(let je=0;je<Ve.length;je++){const Fn=Ve[je],on=Q[Fn.liftIdx];if(!on||!on.active)continue;if(!(!J||J.isInVisualView(Fn.pos,1))){Fn.wasVisible&&(pn.setMatrixAt(je,In),gn=!0,Fn.wasVisible=!1),J&&J.stats.wheelsCulled++;continue}Fn.wasVisible=!0,J&&J.stats.wheelsVisible++;const hi=on.isClosedLoop?(on.isReversed?-1:1)*on.loopDist/on.crossHalf:(on.isReversed?-1:1)*on.phase*on.upCable.totalLen/Fn.radius;oe.setFromAxisAngle(rn,hi),De.set(Fn.radius,1,Fn.radius),Qe.compose(Fn.pos,oe,De),pn.setMatrixAt(je,Qe),gn=!0}return gn};Oe=Mn(G,z),ze=Mn(Y,A),We=Mn(X,Gt),Oe&&(z.instanceMatrix.needsUpdate=!0),ze&&(A.instanceMatrix.needsUpdate=!0),We&&(Gt.instanceMatrix.needsUpdate=!0),Ht&&(Yt.instanceMatrix.needsUpdate=!0,Qt.instanceMatrix.needsUpdate=!0,fe.instanceMatrix.needsUpdate=!0),Me&&(Ee.instanceMatrix.needsUpdate=!0,gt.instanceMatrix.needsUpdate=!0,ne.instanceMatrix.needsUpdate=!0),Wt&&($t.instanceMatrix.needsUpdate=!0),Dt&&yi()}function Oi(J,Dt,Ht,Me){if(!J.isClosedLoop){const Oe=(Dt.baseU+J.phase)%1,ze=Dt.side==="up"?J.upCable:J.downCable;return qi(ze,Oe,Ht,Me),Oe}bn(J,Dt);const Wt=J.upCable.totalLen;if(Dt.side==="up")es(J.upCable,Dt.loopS,Ht,Me);else if(Dt.side==="top_turn"){const Oe=Dt.segU*Math.PI,ze=Math.cos(Oe),We=Math.sin(Oe),Ge=J.isReversed?-1:1,Ce=J.crossHalf,Se=J.topTurnCenter,pi=J.topTurnRight,si=J.topTurnFwd;Ht.set(Se.x+(ze*Ge*pi.x+We*si.x)*Ce,Se.y,Se.z+(ze*Ge*pi.z+We*si.z)*Ce),Me.set(-We*Ge*pi.x+ze*si.x,0,-We*Ge*pi.z+ze*si.z).normalize()}else if(Dt.side==="down")es(J.downCable,Dt.loopS-Wt-J.topArcLen,Ht,Me);else{const Oe=Dt.segU*Math.PI,ze=Math.cos(Oe),We=Math.sin(Oe),Ge=J.isReversed?-1:1,Ce=J.crossHalf,Se=J.botTurnCenter,pi=J.botTurnRight,si=J.botTurnFwd;Ht.set(Se.x+(-ze*Ge*pi.x-We*si.x)*Ce,Se.y,Se.z+(-ze*Ge*pi.z-We*si.z)*Ce),Me.set(We*Ge*pi.x-ze*si.x,0,We*Ge*pi.z-ze*si.z).normalize()}return Dt.segU}function rs(J,Dt,Ht){ot&&(J&&ot.uniforms.uFogColor.value.copy(J),Dt&&ot.uniforms.uTint.value.copy(Dt),typeof Ht=="number"&&(ot.uniforms.uSunIntensity.value=Ht))}return{group:_,centerConfig:l,liftSimData:Q,liftPolesById:te,advanceLifts:ti,updateCarrierVisuals:Vn,getCarrierPoseInto:Oi,sampleCableInto:qi,sampleCableDistInto:es,startRampThrow:ei,startGuideRetract:B,setLiftActive:wn,setSnowVisible:fn,setSeason:ns,setTimeColors:rs,markPoleBlack:Z}}function Cw(i,{camRadiusU:t=85,minSepU:e=.46,pushStrength:n=3.6,maxPushStep:s=.09,yieldDistU:o=.85,minSpeedScale:a=.62}={}){const r=t*t,l=s*s,c=o*o,h=Math.max(1e-4,o-.36),d=new Int32Array(i),p=new Uint8Array(i),x=new Float32Array(i),v=new Float32Array(i),_=new Float32Array(i);_.fill(1);let f=0;function m(E,C,y){for(let w=0;w<f;w++){const L=d[w];x[L]=0,v[L]=0,_[L]=1}if(f=0,!C||y<=0)return 0;const P=C.x,I=C.y,U=C.z,D=Math.min(E.length,i);let b=0;for(let w=0;w<D;w++){const L=E[w];if(!L.wasVisible||L.isGhost)continue;const G=(L.state==="SKIING"||L.state==="BRAKING")&&L.posInitialized&&(L.lastHalfW??1)>=.14,Y=!G&&(L.state==="RESTING"||L.state==="FALLING"||L.state==="QUEUE"||L.state==="QUEUE_MID");if(!G&&!Y)continue;const X=L.pos.x-P,$=L.pos.y-I,q=L.pos.z-U;X*X+$*$+q*q>r||(d[b]=w,p[b]=G?1:0,b++)}if(f=b,b<2)return b;for(let w=0;w<b;w++){const L=d[w],G=p[w],Y=E[L],X=Y.pos.x,$=Y.pos.z,q=Y.scale??1;for(let rt=w+1;rt<b;rt++){const k=p[rt];if(!G&&!k)continue;const R=d[rt],N=E[R],H=e*.5*(q+(N.scale??1)),nt=H>o?H:o,lt=X-N.pos.x,Z=$-N.pos.z;if(lt>nt||lt<-nt||Z>nt||Z<-nt)continue;const K=lt*lt+Z*Z,ht=nt*nt;if(K>=ht)continue;const xt=K>1e-6?Math.sqrt(K):0;if(K<H*H){let ut,at;if(K>1e-6)ut=lt/xt,at=Z/xt;else{const te=Y.moveYaw||0;ut=Math.cos(te),at=-Math.sin(te)}const ft=(H-xt)/H,Q=Math.min(s,ft*n*y);if(G&&k){const te=.5*Q;x[L]+=ut*te,v[L]+=at*te,x[R]-=ut*te,v[R]-=at*te}else G?(x[L]+=ut*Q,v[L]+=at*Q):(x[R]-=ut*Q,v[R]-=at*Q)}if(K<c&&G&&k){if(Y.state==="SKIING"){const ut=Y.moveYaw||0,at=Math.sin(ut),ft=Math.cos(ut),Q=-lt,te=-Z,W=Q*at+te*ft;if(W>0&&W>.5*xt&&Math.abs(Q*ft-te*at)<.36){const T=Math.max(0,Math.min(1,(xt-.36)/h)),_t=a+(1-a)*T;_t<_[L]&&(_[L]=_t)}}if(N.state==="SKIING"){const ut=N.moveYaw||0,at=Math.sin(ut),ft=Math.cos(ut),Q=lt*at+Z*ft;if(Q>0&&Q>.5*xt&&Math.abs(lt*ft-Z*at)<.36){const te=Math.max(0,Math.min(1,(xt-.36)/h)),W=a+(1-a)*te;W<_[R]&&(_[R]=W)}}}}}for(let w=0;w<b;w++){if(!p[w])continue;const L=d[w],G=x[L],Y=v[L],X=G*G+Y*Y;if(X>l){const $=s/Math.sqrt(X);x[L]=G*$,v[L]=Y*$}}return b}return{pushX:x,pushZ:v,speedScale:_,update:m}}const Pw=.96,nm=1.06,im=.8,Rw=.78,sm=.86,Xp=.12,Yp=.15;function Ka(i,t,e){return i<t?t:i>e?e:i}function qp(i,t,e={cadence:0,targetAmp:0,torsoLean:0,armSwing:0,microTurnAmp:0,microRollAmp:0}){const n=Math.max(0,i);if(t){const s=Ka(n/im,0,2);e.cadence=4.3+s*1.7;const o=Ka((sm-n)/.25,.25,1);e.targetAmp=.65+.35*o,e.torsoLean=.24+.06*Ka(1-s*.35,.4,1),e.armSwing=.2+.08*Ka(s,.3,1.2),e.microTurnAmp=.22+.06*o,e.microRollAmp=.11+.04*o}else{const s=Ka(n/1,0,2);e.cadence=5+s*2.4;const o=Ka((nm-n)/.35,.3,1);e.targetAmp=.68+.32*o,e.torsoLean=.3+.08*o,e.armSwing=1,e.microTurnAmp=0,e.microRollAmp=0}return e}const Zp={cadence:0,targetAmp:0,torsoLean:0,armSwing:0,microTurnAmp:0,microRollAmp:0};function Lw(i,{dt:t,curSpeed:e,effDownSlope:n,effUpSlope:s,out:o={accel:0,microYaw:0,microRoll:0,microMoveYaw:0}}){if(o.accel=0,o.microYaw=0,o.microRoll=0,o.microMoveYaw=0,i.isSnowboarder){const p=n<=Xp&&s<=Yp&&(i.propelActive?e<sm:e<Rw);i.propelActive=p;const x=qp(e,!0,Zp);if(p){const v=1-Math.exp(-t*5.5);i.propelAmp+=(x.targetAmp-i.propelAmp)*v,i.propelPhase=(i.propelPhase+t*x.cadence)%(Math.PI*2);const _=Math.sin(i.propelPhase),f=Math.sin(i.propelPhase*2),m=(im-e)*2.2,E=.385*(1-Ka(n*5,0,.75)),C=s>0?Math.min(.95,s*6.5):0,y=.88+.24*Math.abs(Math.cos(i.propelPhase));o.accel=Math.max(0,(E+C+m)*y)*i.propelAmp,o.microYaw=_*x.microTurnAmp*i.propelAmp,o.microRoll=(_*x.microRollAmp+f*.025)*i.propelAmp,o.microMoveYaw=_*(x.microTurnAmp*.42)*i.propelAmp}else if(wf(i,t),i.propelAmp>.01){const v=Math.sin(i.propelPhase);o.microYaw=v*x.microTurnAmp*i.propelAmp,o.microRoll=v*x.microRollAmp*i.propelAmp,o.microMoveYaw=v*(x.microTurnAmp*.42)*i.propelAmp}return o}const a=i.isBaby?.44:Pw,r=i.isBaby?.54:nm,c=n<=Xp&&s<=Yp&&(i.propelActive?e<r:e<a);i.propelActive=c;const h=qp(e,!1,Zp);if(c){const d=1-Math.exp(-t*6);i.propelAmp+=(h.targetAmp-i.propelAmp)*d,i.propelPhase=(i.propelPhase+t*h.cadence)%(Math.PI*2);const p=Math.max(0,Math.cos(i.propelPhase)),x=p*p,v=i.isBaby?.56:1.14,_=Ka(.75+(v-e)*1.1,.7,1.5),f=s>0?Math.min(2.6,s*20):0,m=i.isBaby?1.05:2.95;o.accel=x*(m*_+f)*i.propelAmp}else wf(i,t);return o}function wf(i,t){i.propelActive=!1,i.propelAmp>1e-4?(i.propelAmp*=Math.exp(-t*7),i.propelAmp<.001&&(i.propelAmp=0)):i.propelAmp=0}const bu=!0;function hl(i,t=null,e=null,n=!1,s=!1,o=!1){let a=0,r=0;for(const P of i)a+=P.geo.attributes.position.count,r+=P.geo.index?P.geo.index.count:P.geo.attributes.position.count;const l=new Float32Array(a*3),c=new Float32Array(a*3),h=s?new Float32Array(a*2):null,d=t?new Float32Array(a*3):null,p=t?new Float32Array(a*3):null,x=e?new Float32Array(a*3):null,v=e&&!n?new Float32Array(a*3):null,_=n||o?null:new Float32Array(a),f=n||o?new Float32Array(a*2):null,m=new Uint32Array(r);let E=0,C=0;for(let P=0;P<i.length;P++){const I=i[P],U=I.geo,D=U.attributes.position.count;if(l.set(U.attributes.position.array,E*3),c.set(U.attributes.normal.array,E*3),h&&U.attributes.uv&&h.set(U.attributes.uv.array,E*2),t){const b=t[P].geo;d.set(b.attributes.position.array,E*3),p.set(b.attributes.normal.array,E*3)}if(e){const b=e[P].geo;x.set(b.attributes.position.array,E*3),v&&v.set(b.attributes.normal.array,E*3)}if(f){const b=I.limb??0,w=U.attributes.position.array;for(let L=0;L<D;L++){let G=I.part;n&&G===2&&w[L*3+1]>.343&&(G=3),f[(E+L)*2]=G,f[(E+L)*2+1]=b}}else _.fill(I.part,E,E+D);if(U.index){const b=U.index.array;for(let w=0;w<b.length;w++)m[C+w]=b[w]+E;C+=b.length}else{for(let b=0;b<D;b++)m[C+b]=E+b;C+=D}E+=D}const y=new li;return y.setAttribute("position",new $e(l,3)),y.setAttribute("normal",new $e(c,3)),h&&y.setAttribute("uv",new $e(h,2)),d&&p&&(y.setAttribute("aSitPos",new $e(d,3)),y.setAttribute("aSitNormal",new $e(p,3))),x&&(y.setAttribute("aSquatPos",new $e(x,3)),v&&y.setAttribute("aSquatNormal",new $e(v,3))),f?y.setAttribute("aPartLimb",new $e(f,2)):y.setAttribute("aPart",new $e(_,1)),y.setIndex(new $e(m,1)),y}function Er(i,t,e){const n=new Ni(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function $c({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=Er(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:e?.135:.13,r=new qe(o,a,o);r.rotateZ(-.14),r.rotateX(-.58),r.translate(-.07,.205,.016),n.push({geo:r,part:1});const l=new qe(o,a,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,h=e?.04:.038,d=new qe(c,.092,h);d.rotateX(Math.PI*.5-.06),d.translate(-.032,.146,.02),n.push({geo:d,part:0});const p=new qe(c,.092,h);p.rotateX(Math.PI*.5-.06),p.translate(.032,.146,.02),n.push({geo:p,part:0});const x=new qe(c,.092,h);x.rotateX(-.14),x.translate(-.032,.096,.068),n.push({geo:x,part:0});const v=new qe(c,.092,h);if(v.rotateX(-.14),v.translate(.032,.096,.068),n.push({geo:v,part:0}),i){const f=t?.25:.22,m=new Ni(t?.0055:.006,.0045,f,3,1,!0);m.rotateX(1.18),m.translate(-.084,.162,.035),n.push({geo:m,part:0});const E=new Ni(t?.0055:.006,.0045,f,3,1,!0);E.rotateX(1.18),E.translate(.084,.162,.035),n.push({geo:E,part:0})}const _=new Vo(.044,0);return _.translate(0,.345,-.015),n.push({geo:_,part:2}),n}function Qc({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[];if(e){const _=Er(.048,.062,.155);_.rotateY(1.32),_.rotateZ(.18),_.translate(0,.132,0),n.push({geo:_,part:1});const f=new qe(.028,.135,.028);f.rotateX(-1.28),f.translate(.024,.155,.09),n.push({geo:f,part:1});const m=new qe(.028,.135,.028);m.rotateX(1.28),m.translate(-.024,.155,-.09),n.push({geo:m,part:1});const E=new qe(.038,.076,.04);E.rotateX(-.82),E.translate(.006,.08,.056),n.push({geo:E,part:0});const C=new qe(.038,.076,.04);C.rotateX(.82),C.translate(-.006,.08,-.056),n.push({geo:C,part:0});const y=new qe(.038,.076,.04);y.rotateX(.35),y.translate(.006,.04,.072),n.push({geo:y,part:0});const P=new qe(.038,.076,.04);P.rotateX(-.35),P.translate(-.006,.04,-.072),n.push({geo:P,part:0});const I=new Vo(.044,0);return I.translate(.015,.228,.016),n.push({geo:I,part:2}),n}const s=Er(t?.046:.048,t?.06:.064,t?.15:.16);s.rotateX(.42),s.translate(0,.148,-.004),n.push({geo:s,part:1});const o=t?.028:.03,a=t?.105:.13,r=new qe(o,a,o);r.rotateZ(-.24),r.rotateX(-.92),r.translate(-.072,.146,.048),n.push({geo:r,part:1});const l=new qe(o,a,o);l.rotateZ(.24),l.rotateX(-.92),l.translate(.072,.146,.048),n.push({geo:l,part:1});const c=t?.072:.076,h=new qe(.036,c,.038);h.rotateX(-1.12),h.translate(-.032,.086,.008),n.push({geo:h,part:0});const d=new qe(.036,c,.038);d.rotateX(-1.12),d.translate(.032,.086,.008),n.push({geo:d,part:0});const p=new qe(.036,c,.038);p.rotateX(.48),p.translate(-.032,.044,.024),n.push({geo:p,part:0});const x=new qe(.036,c,.038);if(x.rotateX(.48),x.translate(.032,.044,.024),n.push({geo:x,part:0}),i){const _=t?.25:.22,f=new Ni(t?.0055:.006,.0045,_,3,1,!0);f.rotateX(.45),f.translate(-.088,.095,.082),n.push({geo:f,part:0});const m=new Ni(t?.0055:.006,.0045,_,3,1,!0);m.rotateX(.45),m.translate(.088,.095,.082),n.push({geo:m,part:0})}const v=new Vo(.044,0);return v.translate(0,.242,.042),n.push({geo:v,part:2}),n}function Iw(){const i=new qe(.026,.012,.34);i.translate(-.034,.008,.02);const t=new qe(.026,.012,.34);t.translate(.034,.008,.02);const e=hl([{geo:i,part:0},{geo:t,part:0}]),n=new qe(.095,.014,.35);n.translate(0,.009,0);const s=[],o=Er(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1,limb:1});const a=new qe(.03,.13,.03);a.rotateZ(-.26),a.rotateX(-.65),a.translate(-.072,.213,.039),s.push({geo:a,part:1,limb:3});const r=new qe(.03,.13,.03);r.rotateZ(.26),r.rotateX(-.65),r.translate(.072,.213,.039),s.push({geo:r,part:1,limb:4});const l=new qe(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0,limb:0});const c=new qe(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0,limb:0});const h=new qe(.036,.076,.038);h.translate(-.032,.048,0),s.push({geo:h,part:0,limb:0});const d=new qe(.036,.076,.038);d.translate(.032,.048,0),s.push({geo:d,part:0,limb:0});const p=new Ni(.006,.0045,.22,3,1,!0);p.rotateX(.22),p.translate(-.088,.115,.068),s.push({geo:p,part:0,limb:5});const x=new Ni(.006,.0045,.22,3,1,!0);x.rotateX(.22),x.translate(.088,.115,.068),s.push({geo:x,part:0,limb:5});const v=new Vo(.044,0);v.translate(0,.335,0),s.push({geo:v,part:2,limb:2});const _=[],f=Er(.046,.06,.15);f.rotateX(.58),f.translate(0,.185,.03),_.push({geo:f,part:1,limb:1});const m=new qe(.028,.105,.028);m.rotateZ(-.2),m.rotateX(.6),m.translate(-.068,.212,.045),_.push({geo:m,part:1,limb:7});const E=new qe(.028,.105,.028);E.rotateZ(.2),E.rotateX(.6),E.translate(.068,.212,.045),_.push({geo:E,part:1,limb:7});const C=new qe(.036,.072,.038);C.rotateX(-.24),C.translate(-.032,.106,-.014),_.push({geo:C,part:0,limb:0});const y=new qe(.036,.072,.038);y.rotateX(-.24),y.translate(.032,.106,-.014),_.push({geo:y,part:0,limb:0});const P=new qe(.036,.072,.038);P.rotateX(-.1),P.translate(-.032,.044,-.002),_.push({geo:P,part:0,limb:0});const I=new qe(.036,.072,.038);I.rotateX(-.1),I.translate(.032,.044,-.002),_.push({geo:I,part:0,limb:0});const U=new Ni(.0055,.0045,.25,3,1,!0);U.rotateX(Math.PI*.5+.09),U.translate(-.082,.195,-.09),_.push({geo:U,part:0,limb:6});const D=new Ni(.0055,.0045,.25,3,1,!0);D.rotateX(Math.PI*.5+.09),D.translate(.082,.195,-.09),_.push({geo:D,part:0,limb:6});const b=new Vo(.044,0);b.translate(0,.292,.095),_.push({geo:b,part:2,limb:2});const w=[],L=Er(.048,.062,.155);L.rotateY(1.32),L.translate(0,.2,0),w.push({geo:L,part:1,limb:1});const G=new qe(.028,.135,.028);G.rotateX(-1.12),G.translate(.024,.228,.092),w.push({geo:G,part:1,limb:3});const Y=new qe(.028,.135,.028);Y.rotateX(1.12),Y.translate(-.024,.228,-.092),w.push({geo:Y,part:1,limb:4});const X=new qe(.038,.076,.04);X.rotateX(-.24),X.translate(.006,.106,.062),w.push({geo:X,part:0,limb:0});const $=new qe(.038,.076,.04);$.rotateX(.24),$.translate(-.006,.106,-.062),w.push({geo:$,part:0,limb:0});const q=new qe(.038,.076,.04);q.rotateX(-.1),q.translate(.006,.044,.076),w.push({geo:q,part:0,limb:0});const rt=new qe(.038,.076,.04);rt.rotateX(.1),rt.translate(-.006,.044,-.076),w.push({geo:rt,part:0,limb:0});const k=new Vo(.044,0);k.translate(0,.322,.016),w.push({geo:k,part:2,limb:2});const R=(()=>{const N=[],H=Er(.048,.064,.16);H.translate(0,.21,0),N.push({geo:H,part:1,limb:0});const nt=new qe(.03,.13,.03);nt.rotateZ(-.12),nt.translate(-.072,.205,0),N.push({geo:nt,part:1,limb:1});const lt=new qe(.03,.13,.03);lt.rotateZ(.12),lt.translate(.072,.205,0),N.push({geo:lt,part:1,limb:2});const Z=new qe(.036,.076,.038);Z.translate(-.032,.118,0),N.push({geo:Z,part:0,limb:3});const K=new qe(.036,.076,.038);K.translate(.032,.118,0),N.push({geo:K,part:0,limb:4});const ht=new qe(.036,.076,.038);ht.translate(-.032,.048,0),N.push({geo:ht,part:0,limb:3});const xt=new qe(.036,.076,.038);xt.translate(.032,.048,0),N.push({geo:xt,part:0,limb:4});const ut=new Vo(.044,0);return ut.translate(0,.335,0),N.push({geo:ut,part:2,limb:0}),hl(N,$c({hasPoles:!1,isAero:!1,isSnowboarder:!1}),Qc({hasPoles:!1,isAero:!1,isSnowboarder:!1}),!0)})();return{skisGeo:e,boardGeo:n,stdBodyGeo:hl(s,$c({hasPoles:!0,isAero:!1,isSnowboarder:!1}),Qc({hasPoles:!0,isAero:!1,isSnowboarder:!1}),!1,!1,!0),aeroBodyGeo:hl(_,$c({hasPoles:!0,isAero:!0,isSnowboarder:!1}),Qc({hasPoles:!0,isAero:!0,isSnowboarder:!1}),!1,!1,!0),snbBodyGeo:hl(w,$c({hasPoles:!1,isAero:!1,isSnowboarder:!0}),Qc({hasPoles:!1,isAero:!1,isSnowboarder:!0}),!1,!1,!0),pedBodyGeo:R}}function Dw(){const i=new Qn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_ped_walk_v6",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function zw(){const i=new Qn({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_squat_propel_v4",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute vec3 aSquatPos;
         attribute vec3 aSquatNormal;
         attribute vec2 aPartLimb;
         attribute vec4 aAnim;
         vec2 rot2D(vec2 v, float a) {
           float c = cos(a);
           float s = sin(a);
           return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
         }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           vec3 pNorm = objectNormal;
           float sitAmtN = max(0.0, aAnim.w);
           float squatAmtN = max(0.0, -aAnim.w);
           float limbN = aPartLimb.y;
           float pAmpN = aAnim.y * (1.0 - sitAmtN) * (1.0 - squatAmtN);
           if (pAmpN > 0.001 && limbN > 0.5) {
             float phN = aAnim.x;
             if (aAnim.z < 0.5) {
               // Skier double-pole push normal rotation
               float armAngN = sin(phN) * 0.68 * pAmpN;
               float torsoLeanN = (0.12 + 0.22 * max(0.0, cos(phN))) * pAmpN;
               if (limbN > 4.5 && limbN < 5.5) {
                 pNorm.yz = rot2D(pNorm.yz, armAngN * 1.18 + torsoLeanN * 0.55);
               } else if (limbN > 5.5 && limbN < 6.5) {
                 pNorm.yz = rot2D(pNorm.yz, -1.15 * pAmpN + armAngN * 0.95);
               } else if (limbN > 6.5) {
                 pNorm.yz = rot2D(pNorm.yz, -0.65 * pAmpN + armAngN + torsoLeanN * 0.65);
               } else if (limbN > 2.5) {
                 pNorm.yz = rot2D(pNorm.yz, armAngN + torsoLeanN * 0.65);
               } else {
                 pNorm.yz = rot2D(pNorm.yz, torsoLeanN);
               }
             } else {
               // Snowboarder upper-body heel/toe + fore/aft pump normal rotation
               float sLeanN = sin(phN) * 0.25 * pAmpN;
               float sForeN = cos(phN) * 0.11 * pAmpN;
               float sTwistN = -sin(phN) * 0.18 * pAmpN;
               if (limbN > 2.5) {
                 float aSignN = limbN < 3.5 ? 1.0 : -1.0;
                 pNorm.xy = rot2D(pNorm.xy, sLeanN + aSignN * sin(phN) * 0.16 * pAmpN);
                 pNorm.yz = rot2D(pNorm.yz, sForeN + aSignN * cos(phN) * 0.12 * pAmpN);
               } else {
                 pNorm.xz = rot2D(pNorm.xz, sTwistN);
                 pNorm.xy = rot2D(pNorm.xy, sLeanN);
                 pNorm.yz = rot2D(pNorm.yz, sForeN);
               }
             }
           }
           objectNormal = normalize(mix(mix(pNorm, aSitNormal, sitAmtN), aSquatNormal, squatAmtN));
         #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
         #ifdef USE_INSTANCING
           vec3 pPos = transformed;
           float sitAmt = max(0.0, aAnim.w);
           float squatAmt = max(0.0, -aAnim.w);
           float limbV = aPartLimb.y;
           float pAmp = aAnim.y * (1.0 - sitAmt) * (1.0 - squatAmt);
           if (pAmp > 0.001 && limbV > 0.5) {
             float ph = aAnim.x;
             if (aAnim.z < 0.5) {
               // Skier poling: upper-body forward crunch + rhythmic dual arm & pole push
               float armAng = sin(ph) * 0.68 * pAmp;
               float torsoLean = (0.12 + 0.22 * max(0.0, cos(ph))) * pAmp;
               vec3 hipP = vec3(0.0, 0.145, 0.0);
               if (limbV > 4.5 && limbV < 5.5) {
                 // Standard ski poles follow shoulder swing + subtle wrist kickback + torso lean
                 vec3 wristP = vec3(0.0, 0.175, 0.068);
                 pPos -= wristP;
                 pPos.yz = rot2D(pPos.yz, armAng * 0.18);
                 pPos += wristP;
                 vec3 shP = vec3(0.0, 0.258, 0.015);
                 pPos -= shP;
                 pPos.yz = rot2D(pPos.yz, armAng);
                 pPos += shP;
                 pPos -= hipP;
                 pPos.yz = rot2D(pPos.yz, torsoLean * 0.55);
                 pPos += hipP;
               } else if (limbV > 5.5 && limbV < 6.5) {
                 // Aero racer poles drop from tucked horizontal pose into active poling
                 vec3 aGrip = vec3(0.0, 0.205, 0.025);
                 pPos -= aGrip;
                 pPos.yz = rot2D(pPos.yz, -1.15 * pAmp + armAng * 0.95);
                 pPos += aGrip;
                 pPos.y -= 0.045 * pAmp;
                 pPos.z += 0.030 * pAmp;
               } else if (limbV > 6.5) {
                 // Aero racer arms un-tuck smoothly & swing with poles
                 vec3 aShP = vec3(0.0, 0.255, 0.040);
                 pPos -= aShP;
                 pPos.yz = rot2D(pPos.yz, -0.65 * pAmp + armAng + torsoLean * 0.65);
                 pPos += aShP;
               } else if (limbV > 2.5) {
                 // Standard arms swing from shoulder pivot + follow upper-body crunch
                 vec3 shP = vec3(0.0, 0.258, 0.015);
                 pPos -= shP;
                 pPos.yz = rot2D(pPos.yz, armAng);
                 pPos += shP;
                 pPos -= hipP;
                 pPos.yz = rot2D(pPos.yz, torsoLean * 0.65);
                 pPos += hipP;
               } else {
                 // Torso & head lean forward into each power stroke
                 pPos -= hipP;
                 pPos.yz = rot2D(pPos.yz, torsoLean);
                 pPos += hipP;
               }
             } else {
               // Snowboarder upper-body forward/backward incline pumping + counterbalance arms
               float sLean = sin(ph) * 0.25 * pAmp;
               float sFore = cos(ph) * 0.11 * pAmp;
               float sTwist = -sin(ph) * 0.18 * pAmp;
               vec3 hipP = vec3(0.0, 0.145, 0.0);
               if (limbV > 2.5) {
                 float aSign = limbV < 3.5 ? 1.0 : -1.0;
                 vec3 shP = vec3(0.0, 0.240, aSign * 0.032);
                 pPos -= shP;
                 pPos.xy = rot2D(pPos.xy, aSign * sin(ph) * 0.16 * pAmp);
                 pPos.yz = rot2D(pPos.yz, aSign * cos(ph) * 0.12 * pAmp);
                 pPos += shP;
                 pPos -= hipP;
                 pPos.xy = rot2D(pPos.xy, sLean);
                 pPos.yz = rot2D(pPos.yz, sFore);
                 pPos += hipP;
               } else {
                 vec3 twP = vec3(0.0, 0.20, 0.0);
                 pPos -= twP;
                 pPos.xz = rot2D(pPos.xz, sTwist);
                 pPos += twP;
                 pPos -= hipP;
                 pPos.xy = rot2D(pPos.xy, sLean);
                 pPos.yz = rot2D(pPos.yz, sFore);
                 pPos += hipP;
               }
             }
           }
           transformed = mix(mix(pPos, aSitPos, sitAmt), aSquatPos, squatAmt);
         #endif`).replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
         attribute vec3 aHelmetColor;`).replace("#include <color_vertex>",`#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPartLimb.x < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPartLimb.x > 1.5) {
             vColor.xyz = aHelmetColor;
           }
         #endif`)},i}function ss(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Os(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function ws(i,t,e){return i+Os(t-i)*e}function Uw(i,t,e,n,s=null,o=!1,a=null,r=null,l=null,c=null,h=null){var ed,nd,id,sd,od,ad;const{liftSimData:d,getCarrierPoseInto:p,sampleCableInto:x,sampleCableDistInto:v,startRampThrow:_,startGuideRetract:f}=i,m=i.centerConfig||{CENTER_1:!0,CENTER_2:!1},E=t.routes,C=.58,y=.73,P=1.35,I=1.08,U=.85,D=1.05,b=1.1,w=.55,L=1.28,G=.88,Y=1.55,X=Math.tan(he.degToRad(53)),$=.085,q=.5,rt=.55,k=.12,R=10;for(const M of d)M.boardOffsetU=M.isChair?0:M.isBabyLift?q:M.id===5?D:M.id===1?I:M.id===8?U:M.id===2?y+(M.botExtendU||0):M.id===3?P+(M.botExtendU||0):C+(M.botExtendU||0),M.boardU=M.isChair?0:Math.min(.1,M.boardOffsetU/Math.max(1,M.upCable.totalLen)),M.disembarkOffsetU=M.isChair?L:M.isBabyLift?rt:M.rampStartOffsetU>0?M.rampStartOffsetU+w:b,M.disembarkU=1-M.disembarkOffsetU/Math.max(1,M.upCable.totalLen),M.tbarBatch={riders:[],slots:[],soloLocked:!1};const N=new Map(d.map(M=>[M.id,M])),H=N.get(1),nt=N.get(8),lt=!!(m.CENTER_1&&H),Z=!!(m.CENTER_2&&nt),K=M=>M===1?lt:M===8?Z:M!==4&&M!==7,ht=[...lt?[1]:[],...Z?[8]:[],2,3,5,6],xt=[...lt?[1]:[],...Z?[8]:[],5,6],ut=H?H.upCable.samples[0]:null,at=H?new S().set(H.upCable.samples[1].x-ut.x,0,H.upCable.samples[1].z-ut.z).normalize():null,ft=at?new S(-at.z,0,at.x).normalize():null,Q=H&&ut&&ft?new S().copy(ut).addScaledVector(ft,-H.crossHalf):null,te=(M,et)=>{const Bt=Q.x+at.x*M+ft.x*et,pt=Q.z+at.z*M+ft.z*et;return new S(Bt,e(Bt,pt),pt)},W=N.get(5),T=W?W.upCable.samples[0]:null,_t=W?new S().subVectors(W.upCable.samples[1],T).normalize():null,wt=_t?new S(-_t.z,0,_t.x).normalize():null,St=N.get(2),At=St?St.upCable.samples[0]:null,se=St?new S().subVectors(St.upCable.samples[1],At).normalize():null,Tt=se?new S(-se.z,0,se.x).normalize():null,z=N.get(3),A=z?z.upCable.samples[0]:null,st=z?new S().subVectors(z.upCable.samples[1],A).normalize():null,bt=st?new S(-st.z,0,st.x).normalize():null,Gt=z?z.upCable.samples:null,V=Gt?Gt[Gt.length-1]:null,F=Gt?Gt[Gt.length-2]:null,ct=V&&F?new S(V.x-F.x,0,V.z-F.z).normalize():null,it=ct?new S(-ct.z,0,ct.x).normalize():null,jt=V&&it?V.x-it.x*z.crossHalf:0,Rt=V&&it?V.z-it.z*z.crossHalf:0,Ft=(M,et,Bt,pt)=>{const Ct=[0];let re=0;for(let kt=1;kt<et.length;kt++)re+=et[kt-1].distanceTo(et[kt]),Ct.push(re);const Nt=et.length,Pt=new Float32Array(Nt),Ot=new Float32Array(Nt);for(let kt=0;kt<Nt;kt++){let Kt=0,Jt=0;if(kt>0){const pe=et[kt].x-et[kt-1].x,_e=et[kt].z-et[kt-1].z,Be=Math.hypot(pe,_e);Be>1e-5&&(Kt+=pe/Be,Jt+=_e/Be)}if(kt<Nt-1){const pe=et[kt+1].x-et[kt].x,_e=et[kt+1].z-et[kt].z,Be=Math.hypot(pe,_e);Be>1e-5&&(Kt+=pe/Be,Jt+=_e/Be)}const Ae=Math.hypot(Kt,Jt)||1;Kt/=Ae,Jt/=Ae,Pt[kt]=-Jt,Ot[kt]=Kt}return{...M,pts:et,leftWidths:Bt,rightWidths:pt,cumLens:Ct,rightX:Pt,rightZ:Ot,totalLen:re}},xe=(M,et,Bt,pt)=>{const Ct=et.slice(),re=Bt.slice(),Nt=pt.slice(),Pt=Ct.length-9,Ot=Ct[Pt],kt=Ct[Pt-1],Kt=Ot.x-kt.x,Jt=Ot.z-kt.z,Ae=Math.hypot(Kt,Jt)||1,pe=Kt/Ae,_e=Jt/Ae,Be=Q.x+at.x*H.boardOffsetU+ft.x*.64,ke=Q.z+at.z*H.boardOffsetU+ft.z*.64,dn=-ft.x,ge=-ft.z,Xt=.75*Math.hypot(Be-Ot.x,ke-Ot.z),He=re[Pt],yt=Nt[Pt];for(let u=1;u<=8;u++){const Lt=u/8,Mt=Lt*Lt,g=Mt*Lt,vt=2*g-3*Mt+1,ee=g-2*Mt+Lt,tt=-2*g+3*Mt,Zt=g-Mt,le=vt*Ot.x+ee*pe*Xt+tt*Be+Zt*dn*Xt,Et=vt*Ot.z+ee*_e*Xt+tt*ke+Zt*ge*Xt;Ct[Pt+u]=new S(le,e(le,Et),Et),re[Pt+u]=He*(1-Lt)+.24*Lt,Nt[Pt+u]=yt*(1-Lt)+.24*Lt}return Ft({...M,to_lift:1},Ct,re,Nt)},ue=(M,et,Bt,pt)=>{const Ct=et.length-9,re=et[Ct],Nt=et.slice(0,Ct+1),Pt=Bt.slice(0,Ct+1),Ot=pt.slice(0,Ct+1),kt=[re.clone(),te(.55,1.45),te(-.65,1.42),te(-1.55,1.32),te(-2.05,.92),te(-2.15,-.45),te(-2.1,-1.75),te(-1.45,-2.5),te(-1,-2.5)],Kt=new av(kt,!1,"centripetal",.35),Jt=26,Ae=Pt[Ct],pe=Ot[Ct];for(let _e=1;_e<=Jt;_e++){const Be=_e/Jt,ke=Kt.getPoint(Be);ke.y=e(ke.x,ke.z),Nt.push(ke);const dn=Math.min(1,Be*2.5);Pt.push(Ae*(1-dn)+.18*dn),Ot.push(pe*(1-dn)+.18*dn)}return Ft({...M,to_lift:8},Nt,Pt,Ot)},$t=(M,et,Bt)=>{if(!nt||M.length<4)return{pts:M,leftWidths:et,rightWidths:Bt};const pt=new S,Ct=new S;x(nt.upCable,nt.disembarkU,pt,Ct),pt.y=e(pt.x,pt.z);const re=new S(Ct.x,0,Ct.z).normalize(),Nt=new S(-re.z,0,re.x).normalize(),Pt=nt.upCable.samples[nt.upCable.samples.length-1],Ot=nt.isReversed?-1:1,kt=Pt.x-Nt.x*nt.crossHalf*Ot,Kt=Pt.z-Nt.z*nt.crossHalf*Ot;if((M[2].x-kt)*Nt.x+(M[2].z-Kt)*Nt.z>1){const Ae=(pe,_e)=>{const Be=new S(kt+re.x*pe+Nt.x*_e,0,Kt+re.z*pe+Nt.z*_e);return Be.y=e(Be.x,Be.z),Be};return{pts:[pt,Ae(-2.15,1.05),Ae(-1.65,1.75),...M.slice(2)],leftWidths:[.24,.24,.24,...et.slice(2)],rightWidths:[.24,.24,.24,...Bt.slice(2)]}}return{pts:[pt,...M.slice(2)],leftWidths:[.24,...et.slice(2)],rightWidths:[.24,...Bt.slice(2)]}},me=new Map;for(const M of d)me.set(M.id,[]);let Yt=null;for(const M of E){const et=M.points.map(re=>new S(re[0],re[1],re[2])),Bt=M.points.map(re=>re[3]),pt=M.points.map(re=>re.length>4?re[4]:re[3]),Ct=[];M.is_rare_connector&&M.from_lift===1?(Yt=et.map(re=>re.clone()),Ct.push({fromLift:0,baseRoute:{...M,from_lift:0}}),lt&&Ct.push({fromLift:1,baseRoute:M}),Z&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}}),Ct.push({fromLift:5,baseRoute:{...M,from_lift:5}})):M.from_lift===1?(lt&&Ct.push({fromLift:1,baseRoute:M}),Z&&Ct.push({fromLift:8,baseRoute:{...M,from_lift:8}})):Ct.push({fromLift:M.from_lift,baseRoute:M});for(const{fromLift:re,baseRoute:Nt}of Ct){let Pt=et.map(Jt=>Jt.clone()),Ot=Bt.slice(),kt=pt.slice();const Kt=N.get(re);if(Nt.is_rare_connector&&Kt){const Jt=new S,Ae=new S;x(Kt.upCable,Kt.disembarkU,Jt,Ae),Jt.y=e(Jt.x,Jt.z);const pe=(_e,Be)=>new S(_e,e(_e,Be),Be);if(re===0){const _e=[pe(-73.6,61.7),pe(-76.5,62.9),pe(-79.2,62.9),pe(-81.5,61.5),pe(-82.7,58.9),pe(-83.5,56.4)];Pt=[Jt,..._e,...Pt.slice(3)],Ot=[...new Array(1+_e.length).fill(.26),...Ot.slice(3)],kt=[...new Array(1+_e.length).fill(.26),...kt.slice(3)]}else if(re===8){const _e=[pe(-79.2,62.4),pe(-81.5,60.8)];Pt=[Jt,..._e,...Pt.slice(2)],Ot=[.24,.24,.24,...Ot.slice(2)],kt=[.24,.24,.24,...kt.slice(2)]}else Pt=[Jt,...Pt.slice(1)],Ot=[.26,...Ot.slice(1)],kt=[.26,...kt.slice(1)]}else if(Kt&&Kt.isChair&&Pt.length>=7){const Jt=new S,Ae=new S;x(Kt.upCable,Kt.disembarkU,Jt,Ae),Jt.y=e(Jt.x,Jt.z);const pe=new S(Ae.x,0,Ae.z).normalize(),_e=new S(-pe.z,0,pe.x).normalize(),Be=Kt.upCable.samples[Kt.upCable.samples.length-1],ke=Be.x-_e.x*Kt.crossHalf,dn=Be.z-_e.z*Kt.crossHalf,ge=(He,yt)=>{const u=new S(ke+pe.x*He+_e.x*yt,0,dn+pe.z*He+_e.z*yt);return u.y=e(u.x,u.z),u};(Pt[4].x-ke)*pe.x+(Pt[4].z-dn)*pe.z<-1?(Pt=[Jt,ge(-1,1.45),ge(-1.45,2.15),ge(-2.3,2.3),ge(-3.1,2.25),...Pt.slice(6)],Ot=[.22,.22,.22,.22,.22,...Ot.slice(6)],kt=[.22,.22,.22,.22,.22,...kt.slice(6)]):(Pt=[Jt,ge(-.35,.55),ge(.4,1.15),...Pt.slice(3)],Ot=[.22,.22,.22,...Ot.slice(3)],kt=[.22,.22,.22,...kt.slice(3)])}else if(Kt&&!Kt.isChair&&Kt.type==="t-bar"&&Pt.length>=4)if(re===8){const Jt=$t(Pt,Ot,kt);Pt=Jt.pts,Ot=Jt.leftWidths,kt=Jt.rightWidths}else{const Jt=new S,Ae=new S;x(Kt.upCable,Kt.disembarkU,Jt,Ae),Jt.y=e(Jt.x,Jt.z);const pe=new S(Ae.x,0,Ae.z).normalize(),_e=new S(-pe.z,0,pe.x).normalize(),Be=Kt.upCable.samples[Kt.upCable.samples.length-1],ke=Be.x-_e.x*Kt.crossHalf,dn=Be.z-_e.z*Kt.crossHalf,ge=Pt[2].x-ke,Xt=Pt[2].z-dn,He=ge*pe.x+Xt*pe.z,yt=ge*_e.x+Xt*_e.z;if(Nt.from_lift===3){const u=(Jt.x-ke)*pe.x+(Jt.z-dn)*pe.z;let Lt=2;for(;Lt<Pt.length-2;){const g=Pt[Lt].x-ke,vt=Pt[Lt].z-dn,ee=g*pe.x+vt*pe.z,tt=Math.hypot(Pt[Lt].x-Jt.x,Pt[Lt].z-Jt.z);if(ee<u-.75&&tt>1.35)break;Lt++}const Mt=(Pt[Lt].x-ke)*_e.x+(Pt[Lt].z-dn)*_e.z;if(Math.abs(Mt)<.65){const g=new S(ke+pe.x*(u-.55)+_e.x*.68,0,dn+pe.z*(u-.55)+_e.z*.68);g.y=e(g.x,g.z),Pt=[Jt,g,...Pt.slice(Lt)],Ot=[.24,.24,...Ot.slice(Lt)],kt=[.24,.24,...kt.slice(Lt)]}else if(Mt>.65){const g=new S(ke+pe.x*(u-.25)+_e.x*1.3,0,dn+pe.z*(u-.25)+_e.z*1.3);g.y=e(g.x,g.z),Pt=[Jt,g,...Pt.slice(Lt)],Ot=[.24,.24,...Ot.slice(Lt)],kt=[.24,.24,...kt.slice(Lt)]}else{const g=new S(ke+pe.x*(u-.35)+_e.x*-.72,0,dn+pe.z*(u-.35)+_e.z*-.72);g.y=e(g.x,g.z),Pt=[Jt,g,...Pt.slice(Lt)],Ot=[.24,.24,...Ot.slice(Lt)],kt=[.24,.24,...kt.slice(Lt)]}}else if(Nt.from_lift===6&&He>0&&yt<-.5){const u=new S(ke+pe.x*-1.05+_e.x*-.78,0,dn+pe.z*-1.05+_e.z*-.78);u.y=e(u.x,u.z),Pt=[Jt,u,...Pt.slice(2)],Ot=[.24,.24,...Ot.slice(2)],kt=[.24,.24,...kt.slice(2)]}else Pt=[Jt,...Pt.slice(2)],Ot=[.24,...Ot.slice(2)],kt=[.24,...kt.slice(2)]}else if(re===7&&(Kt!=null&&Kt.isBabyLift)&&Pt.length>=6){const Jt=new S,Ae=new S;x(Kt.upCable,Kt.disembarkU,Jt,Ae);const pe=new S(Ae.x,0,Ae.z).normalize(),_e=new S(-pe.z,0,pe.x).normalize(),Be=Jt.clone().addScaledVector(_e,k);Be.y=e(Be.x,Be.z);const ke=Be.clone().addScaledVector(pe,-.15).addScaledVector(_e,.6);ke.y=e(ke.x,ke.z);const dn=Kt.upCable.samples[0],ge=dn.clone().addScaledVector(pe,Kt.boardOffsetU-.08).addScaledVector(_e,.45);ge.y=e(ge.x,ge.z);const Xt=He=>{var Mt;const yt=[Be.clone()],u=[.22],Lt=[.22];for(const[g,vt,ee,tt]of He){const Zt=dn.clone().addScaledVector(pe,g).addScaledVector(_e,vt);Zt.y=e(Zt.x,Zt.z),yt.push(Zt),u.push(ee),Lt.push(tt)}yt.push(ge.clone()),u.push(.22),Lt.push(.22),(Mt=me.get(re))==null||Mt.push(Ft(Nt,yt,u,Lt))};Xt([[5.75,.78,.26,.34],[4.85,1.08,.34,.45],[3.75,1.18,.38,.5],[2.65,1.12,.36,.48],[1.55,.92,.3,.4]]),Xt([[5.7,1.05,.32,.4],[4.75,1.72,.52,.62],[3.65,1.98,.6,.68],[2.55,1.88,.55,.64],[1.45,1.25,.38,.45]]),Xt([[5.75,1.35,.36,.45],[4.95,2.95,.55,.55],[4.05,3.02,.58,.5],[3.1,2.1,.55,.58],[2.15,1.15,.36,.48],[1.25,.82,.28,.36]]),Xt([[5.75,.78,.28,.36],[4.9,1.08,.35,.45],[3.95,1.68,.48,.56],[3.05,2.42,.55,.52],[2.15,2.32,.48,.46],[1.25,1.48,.34,.4]]),Pt=[Be,ke,...Pt.slice(2,Pt.length-2),ge],Ot=[.22,.22,...Ot.slice(2,Ot.length-2),.22],kt=[.22,.22,...kt.slice(2,kt.length-2),.22]}if(W&&Nt.to_lift===5&&Pt.length>=6){const Jt=[-2.25,-1.65,-1.15,-.72],Ae=[1.02,1.03,1.04,W.boardOffsetU];for(let pe=0;pe<4;pe++){const _e=new S().copy(T).addScaledVector(_t,Ae[pe]).addScaledVector(wt,Jt[pe]);_e.y=e(_e.x,_e.z),Pt[Pt.length-4+pe]=_e,Ot[Ot.length-4+pe]=.24,kt[kt.length-4+pe]=.24}}if(St&&Nt.to_lift===2&&Pt.length>=6){const Jt=[-3.1,-2.35,-1.6,-.92],Ae=[1.85,1.68,1.5,St.boardOffsetU+.08];for(let pe=0;pe<4;pe++){const _e=new S().copy(At).addScaledVector(se,Ae[pe]).addScaledVector(Tt,Jt[pe]);_e.y=e(_e.x,_e.z),Pt[Pt.length-4+pe]=_e,Ot[Ot.length-4+pe]=.24,kt[kt.length-4+pe]=.24}}if(z&&Nt.to_lift===3&&Pt.length>=7){Pt=Pt.slice(0,Pt.length-3),Ot=Ot.slice(0,Ot.length-3),kt=kt.slice(0,kt.length-3);const Jt=new S().copy(A).addScaledVector(st,z.boardOffsetU+.33).addScaledVector(bt,.44);Jt.y=e(Jt.x,Jt.z),Pt[Pt.length-1]=Jt;for(let Ae=Math.max(0,Pt.length-3);Ae<Pt.length;Ae++)Ot[Ae]=.22,kt[Ae]=.22}if(z&&ct&&Nt.from_lift!==3)for(let Jt=0;Jt<Pt.length;Jt++){const Ae=Pt[Jt].x-jt,pe=Pt[Jt].z-Rt,_e=Ae*ct.x+pe*ct.z;if(_e<-4.8||_e>-3.45)continue;const Be=Ae*it.x+pe*it.z;if(Be>=-.15&&Be<=.9){const ke=jt+ct.x*_e+it.x*.92,dn=Rt+ct.z*_e+it.z*.92;Pt[Jt]=new S(ke,e(ke,dn),dn),kt[Jt]=Math.min(kt[Jt],.18)}}if(H&&Q&&Nt.to_lift===1&&Pt.length>=10){const Jt=Pt.length-9;if(lt&&Z){const Ae=xe(Nt,Pt,Ot,kt),pe=ue(Nt,Pt,Ot,kt);Ae.isCenterBound=pe.isCenterBound=!0,Ae.centerDecisionDist=pe.centerDecisionDist=Ae.cumLens[Jt],Ae.centerRoute1=pe.centerRoute1=Ae,Ae.centerRoute2=pe.centerRoute2=pe,(ed=me.get(re))==null||ed.push(Ae)}else Z?(nd=me.get(re))==null||nd.push(ue(Nt,Pt,Ot,kt)):lt&&((id=me.get(re))==null||id.push(xe(Nt,Pt,Ot,kt)));continue}(sd=me.get(re))==null||sd.push(Ft(Nt,Pt,Ot,kt))}}const Ee=[];for(const M of d){if(M.isChair||M.type!=="t-bar"||!M.active)continue;const et=M.upCable.samples;if(!et||et.length<2)continue;const Bt=et[0],pt=et[et.length-1],Ct=pt.x-Bt.x,re=pt.z-Bt.z,Nt=Math.hypot(Ct,re);if(Nt<2)continue;const Pt=Ct/Nt,Ot=re/Nt,kt=-Ot,Kt=Pt,Jt=M.isReversed?-1:1,Ae=Bt.x-kt*M.crossHalf*Jt,pe=Bt.z-Kt*M.crossHalf*Jt,_e=pt.x-kt*M.crossHalf*Jt,Be=pt.z-Kt*M.crossHalf*Jt;Ee.push({id:M.id,ax:Ae,az:pe,bx:_e,bz:Be,ux:Pt,uz:Ot,len:Nt,minX:Math.min(Ae,_e)-1.4,maxX:Math.max(Ae,_e)+1.4,minZ:Math.min(pe,Be)-1.4,maxZ:Math.max(pe,Be)+1.4})}const j=Iw(),Qt=zw(),gt=new Qn({color:16777215,roughness:.4,metalness:.14}),Vt=l||Qt,fe=4,ne=o?144:288,Le=ne+fe,cn=ne-(o?3:6),Ne=o?9:18,On=o?4:6,Fe=3,Hn=o?["std","snb","aero"]:["std","snb","aero","std","snb","std"],vi=new Array(Le),zn=new Uint8Array(Le),sn=new Uint8Array(Le);let mn=0,kn=0,yi=0,Un=0,Ji=0,ts=0;for(let M=0;M<Le;M++){if(M>=ne){sn[M]=1,zn[M]=0,vi[M]="std",mn++;continue}const et=M>=cn;zn[M]=et?1:0;let Bt;if(et)Bt=Hn[M-cn],Bt==="snb"?ts++:Bt==="aero"?Ji++:Un++;else{const pt=M%12,Ct=M<Ne&&(pt===3||pt===11),re=M>=Ne+On+Fe&&(pt===3||pt===7||pt===11);Bt=Ct||re?"snb":pt===2||pt===5||pt===9?"aero":"std",Bt==="snb"?yi++:Bt==="aero"?kn++:mn++}vi[M]=Bt}const Ti=mn+kn,ji=yi,bn=Un+Ji,es=ts,qi=new Mi(j.skisGeo,gt,Ti),Bi=new Mi(j.boardGeo,gt,ji);qi.castShadow=!1,Bi.castShadow=!1;const ei=new Mi(j.stdBodyGeo,Qt,mn),B=new Mi(j.aeroBodyGeo,Qt,kn),ot=new Mi(j.snbBodyGeo,Qt,yi);for(const M of[ei,B,ot])M.castShadow=!0;const mt=new Mi(j.skisGeo,Vt,Math.max(1,bn));mt.count=bn;const It=new Mi(j.boardGeo,Vt,Math.max(1,es));It.count=es;const dt=new Mi(j.stdBodyGeo,Vt,Math.max(1,Un));dt.count=Un;const we=new Mi(j.aeroBodyGeo,Vt,Math.max(1,Ji));we.count=Ji;const Te=new Mi(j.snbBodyGeo,Vt,Math.max(1,ts));Te.count=ts;for(const M of[mt,It,dt,we,Te])M.castShadow=!1,M.receiveShadow=!1;const oe=d[0],De=[];if(oe)for(let M=0;M<oe.carriers.length;M+=5)De.push(oe.carriers[M]);const Qe=Math.max(1,De.length),rn=j.snbBodyGeo.clone(),Ze=new Float32Array(Qe*3),Pn=new Float32Array(Qe*4);for(let M=0;M<Qe;M++)Pn[M*4+3]=1;rn.setAttribute("aHelmetColor",new fo(Ze,3)),rn.setAttribute("aAnim",new fo(Pn,4));const ln=new Mi(rn,Qt,Qe);ln.count=De.length,ln.castShadow=!0,ln.visible=!1;const ci=[new Ut("#2a8c6c"),new Ut("#e05a2b"),new Ut("#2c6fb8"),new Ut("#d9a326"),new Ut("#b83b4a"),new Ut("#4a7c59"),new Ut("#5a5f6b")],ti=[new Ut("#2b211b"),new Ut("#5c402c"),new Ut("#8c6745"),new Ut("#d94b38"),new Ut("#2e5c94")],wn=[];for(let M=0;M<De.length;M++){const et=De[M],Bt=ci[M%ci.length],pt=ti[M*3%ti.length];ln.setColorAt(M,Bt),Ze[M*3]=pt.r,Ze[M*3+1]=pt.g,Ze[M*3+2]=pt.b,wn.push({id:M,slot:M,liftId:0,baseU:et.baseU,side:et.side,prevU:(et.baseU+((oe==null?void 0:oe.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new S,yaw:0,wasVisible:!0})}ln.instanceColor&&(ln.instanceColor.needsUpdate=!0);const fn=o?[8,86,85,70,54,36]:[8,86,85,70,55,54,39,24,23],ns=o?[12,13,28,44,45,62]:[12,13,28,43,44,60,75,76,90],Vn=1,Oi=7,rs=fn.length+ns.length+Vn+Oi,J=new Set(fn);let Dt=null,Ht=null,Me=null,Wt=null,Oe=null,ze=null;const We=22;let Ge=null;const Ce=48;let Se=null;const pi=38,si=10;let Mn=null,Ve=null,pn=null,gn=null,je=null;const Fn=5;let on=null,Wn=null;const hi={value:0};let ni=null;{const M=Dw();Dt=new Float32Array(rs*4),Ht=new Float32Array(rs*3),Me=new fo(Dt,4),j.pedBodyGeo.setAttribute("aPedAnim",Me),j.pedBodyGeo.setAttribute("aHelmetColor",new fo(Ht,3)),Wt=new Mi(j.pedBodyGeo,M,rs),Wt.count=rs,Wt.castShadow=!0;const et=new qe(.018,.24,.018),Bt=new ca({color:14876415,transparent:!0,opacity:1,blending:Sr,depthWrite:!1,toneMapped:!1});Ge=new Mi(et,Bt,We),Ge.count=We,Ge.castShadow=!1,Ge.receiveShadow=!1,Ge.frustumCulled=!1;for(let ge=0;ge<We;ge++)Ge.setMatrixAt(ge,In);Ge.instanceMatrix.needsUpdate=!0;const pt=new Ni(.008,.006,.046,5);pt.rotateX(Math.PI*.5);const Ct=new Qn({color:2237998,roughness:.4,metalness:.5});Wn=new Mi(pt,Ct,rs),Wn.count=rs,Wn.castShadow=!1,Wn.visible=!1;const re=new Oo(.22,.95,8,1,!0);re.translate(0,-.475,0),re.rotateX(-Math.PI*.5);const Nt=new Rs({uniforms:{uNight:hi},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Sr,side:yo,toneMapped:!1});ni=new Mi(re,Nt,rs),ni.count=rs,ni.castShadow=!1,ni.receiveShadow=!1,ni.frustumCulled=!1,ni.visible=!1;for(let ge=0;ge<rs;ge++)Wn.setMatrixAt(ge,In),ni.setMatrixAt(ge,In);Wn.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0;const Pt=[],Ot=ge=>{const Xt=ge.attributes.uv.array;for(let He=0;He<Xt.length;He+=2)Xt[He]=.16,Xt[He+1]=.5;return ge};for(const ge of[-.042,.042]){const Xt=Ot(new qe(.009,.012,.26));Xt.translate(ge,.008,-.01),Pt.push({geo:Xt,part:0,limb:0});const He=Ot(new qe(.009,.012,.068));He.rotateX(-.72),He.translate(ge,.028,.138),Pt.push({geo:He,part:0,limb:0});for(const yt of[-.065,.065]){const u=Ot(new qe(.009,.032,.014));u.translate(ge,.028,yt),Pt.push({geo:u,part:0,limb:0})}}const kt=new qe(.098,.015,.22,6,1,8);kt.translate(0,.0485,-.01),Pt.push({geo:kt,part:0,limb:0});const Kt=128,Jt=64,Ae=new Uint8Array(Kt*Jt*4),pe=new Uint8Array(Kt*Jt);for(let ge=0;ge<Jt;ge++){const Xt=ge/(Jt-1),yt=Math.min(Math.abs(Xt-.23),Math.abs(Xt-.77))/.04,u=Math.exp(-yt*yt);for(let Lt=0;Lt<Kt;Lt++){const Mt=Lt/(Kt-1),g=Math.min(Math.abs(Mt-.333),Math.abs(Mt-.667)),vt=Math.min(1,g/.024),tt=(.96+.04*Math.sin(Mt*42+Xt*10))*(.94+.06*u),Zt=156*tt,le=114*tt,Et=74*tt,ce=188,ye=194,Pe=202,Ie=(ge*Kt+Lt)*4;Ae[Ie]=Math.min(255,Math.round(ce+(Zt-ce)*vt)),Ae[Ie+1]=Math.min(255,Math.round(ye+(le-ye)*vt)),Ae[Ie+2]=Math.min(255,Math.round(Pe+(Et-Pe)*vt)),Ae[Ie+3]=255,pe[ge*Kt+Lt]=Math.round(115+140*vt)}}const _e=new ph(Ae,Kt,Jt,Do);_e.needsUpdate=!0,_e.magFilter=Ps,_e.minFilter=Ja,_e.generateMipmaps=!0,_e.colorSpace=Vs;const Be=new ph(pe,Kt,Jt,_h);Be.needsUpdate=!0,Be.magFilter=Ps,Be.minFilter=Ps;const ke=hl(Pt,null,null,!1,!0),dn=new Qn({map:_e,displacementMap:Be,displacementScale:.006,displacementBias:-.006,roughness:.68,metalness:.05});ze=new Mi(ke,dn,Oi),ze.count=Oi,ze.castShadow=!0,ze.receiveShadow=!1;{const ge=new Wf(.105,0),Xt=new ca({color:16777215,transparent:!0,opacity:.94,blending:Sr,depthWrite:!1,toneMapped:!1});Se=new Mi(ge,Xt,Ce),Se.count=Ce,Se.castShadow=!1,Se.receiveShadow=!1,Se.frustumCulled=!1;for(let qt=0;qt<Ce;qt++)Se.setMatrixAt(qt,In),Se.setColorAt(qt,qt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));Se.instanceMatrix.needsUpdate=!0,Se.instanceColor&&(Se.instanceColor.needsUpdate=!0);const He=new Vo(.32,0),yt=new Qn({color:16777215,roughness:.96,metalness:.02,flatShading:!0});Mn=new Mi(He,yt,pi),Mn.count=pi,Mn.castShadow=!0,Mn.receiveShadow=!1,Mn.frustumCulled=!1;for(let qt=0;qt<pi;qt++)Mn.setMatrixAt(qt,In);Mn.instanceMatrix.needsUpdate=!0;const u=new Xf(1,.075,5,22);u.rotateX(Math.PI*.5);const Lt=new ca({color:new Ut(6.2,.36,.06),transparent:!0,opacity:.9,blending:Sr,depthWrite:!1,toneMapped:!1});Ve=new en(u,Lt),Ve.visible=!1,Ve.frustumCulled=!1;const Mt=new Vo(.45,0),g=new ca({color:new Ut(7.5,.42,.08),transparent:!0,opacity:.95,blending:Sr,depthWrite:!1,toneMapped:!1});pn=new en(Mt,g),pn.visible=!1,pn.frustumCulled=!1;const vt=new Hf(1,9);vt.rotateX(-Math.PI*.5);const ee=new ca({color:984582,transparent:!0,opacity:.84,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});gn=new Mi(vt,ee,si),gn.count=si,gn.frustumCulled=!1;for(let qt=0;qt<si;qt++)gn.setMatrixAt(qt,In);gn.instanceMatrix.needsUpdate=!0,je=new pv(16717832,0,60,1.35);const tt=[];for(const qt of[-1,1]){const Ue=new Ni(.015,.021,.044,5);Ue.rotateZ(-qt*.62),Ue.rotateX(.18),Ue.translate(qt*.044,.378,.006),tt.push(Ue);const Re=new Ni(.009,.015,.04,5);Re.rotateZ(-qt*.16),Re.rotateX(.54),Re.translate(qt*.062,.408,.024),tt.push(Re);const Ye=new Vo(.013,0);Ye.translate(qt*.066,.424,.036),tt.push(Ye)}const Zt=tt.map(qt=>qt.index?qt.toNonIndexed():qt);let le=0;for(const qt of Zt)le+=qt.attributes.position.count;const Et=new Float32Array(le*3),ce=new Float32Array(le*3);let ye=0;for(const qt of Zt)Et.set(qt.attributes.position.array,ye),ce.set(qt.attributes.normal.array,ye),ye+=qt.attributes.position.array.length,qt.dispose();for(const qt of tt)qt.dispose();const Pe=new li;Pe.setAttribute("position",new $e(Et,3)),Pe.setAttribute("normal",new $e(ce,3));const Ie=new Qn({color:15087942,roughness:.92,metalness:0});on=new Mi(Pe,Ie,Fn),on.count=Fn,on.castShadow=!0,on.receiveShadow=!1,on.frustumCulled=!1;for(let qt=0;qt<Fn;qt++)on.setMatrixAt(qt,In);on.instanceMatrix.needsUpdate=!0}}const fs=new Ss;fs.add(qi,Bi,ei,B,ot,Wt,ze,Wn,ni,Ge,...Se?[Se]:[],...Mn?[Mn,Ve,pn,gn,je]:[],...on?[on]:[],mt,It,dt,we,Te,ln);const js=[new Ut("#e21d24"),new Ut("#e21d24"),new Ut("#c81922"),new Ut("#f03a2f"),new Ut("#ff5a1f"),new Ut("#1d63dc"),new Ut("#f2b705"),new Ut("#239c88")],io=[new Ut("#aeb7c2"),new Ut("#bac2cc"),new Ut("#a3acb8"),new Ut("#202630"),new Ut("#d9232a")],so=[new Ut("#ff5a1f"),new Ut("#1e88e5"),new Ut("#fdd835"),new Ut("#8e24aa"),new Ut("#00acc1")],wo=new Float32Array(mn*3),cs=new Float32Array(kn*3),ms=new Float32Array(yi*3),Gs=new Float32Array(mn*4),oo=new Float32Array(kn*4),Ii=new Float32Array(yi*4),zo=new fo(Gs,4),Qo=new fo(oo,4),ao=new fo(Ii,4);zo.setUsage(ra),Qo.setUsage(ra),ao.setUsage(ra),j.stdBodyGeo.setAttribute("aAnim",zo),j.aeroBodyGeo.setAttribute("aAnim",Qo),j.snbBodyGeo.setAttribute("aAnim",ao);const bs=d.map(()=>[]),Wo=d.map(()=>[]),Ds=[],Xo=3,ua=2,fa=Xo*ua,Jo=(()=>{const M=Array.from({length:Xo},()=>[]);let et=0,Bt=0;return{subscribe(pt){const Ct=Math.floor(Math.random()*Xo);M[Ct].push(pt)},update(pt){if(!(pt<=0))for(Bt+=pt;Bt>=ua;){Bt-=ua;const Ct=M[et];et=(et+1)%Xo;for(let re=0;re<Ct.length;re++){const Nt=Ct[re];if(Nt.state!=="SKIING"||!Nt.route||!Nt.posInitialized||Nt.standUpTimer>0||Nt.resumeBlend>0||!(Nt.isBaby?Nt.dist>1&&Nt.dist<Nt.route.totalLen-1.2&&Nt.lastMoveSpd>.2:Nt.lastHalfW>.32&&Nt.dist>4&&Nt.dist<Nt.route.totalLen-12&&Nt.lastMoveSpd>.45))continue;n(Nt.pos.x,Nt.pos.z,tn);const Ot=Math.hypot(tn.x,tn.z),Kt=.032*(Nt.isBaby?ss(.14,.42,Ot):ss(.28,.47,Ot))*Nt.fallTrait;if(Kt<=0)continue;const Jt=1-Math.exp(-Kt*fa);if(Math.random()<Jt){Nt.state="FALLING",Nt.fallPhase="SLIDING",Nt.fallPhaseT=0,Nt.fallSide=Math.abs(Nt.roll)>.05?Math.sign(Nt.roll):Math.random()<.5?-1:1;const Ae=Math.max(Nt.isBaby?.25:.45,Nt.lastMoveSpd);Nt.fallVx=Math.sin(Nt.moveYaw)*Ae,Nt.fallVz=Math.cos(Nt.moveYaw)*Ae,Nt.fallSpinDir=(Math.random()<.5?-1:1)*(1.4+Math.random()*2.2),Nt.fallStartAngle=Nt.roll*.65,Nt.fallLieAngle=Nt.fallStartAngle,Nt.squatAmt=0,Nt.hasLastTrail=!1}}}}}})();function Kn(M,et){if(M.isChair)return;const Bt=M.tbarBatch;if(Bt.riders.length>0){let pt=Bt.riders.length<=et.length;for(let Ct=0;pt&&Ct<Bt.riders.length;Ct++)et[Ct]!==Bt.riders[Ct]&&(pt=!1);pt||(Bt.riders.length=0,Bt.slots.length=0,Bt.soloLocked=!1)}if(Bt.riders.length===0&&et.length>0){const pt=Math.floor(Math.random()*R)===0,Ct=M.id===3&&!pt?-$:(M.id===2||M.id===8)&&!pt?$:Math.random()<.5?-$:$;Bt.riders.push(et[0]),Bt.slots.push(Ct),Bt.soloLocked=pt,!pt&&et.length>=2&&(Bt.riders.push(et[1]),Bt.slots.push(-Ct))}else Bt.riders.length===1&&!Bt.soloLocked&&et.length>=2&&(Bt.riders.push(et[1]),Bt.slots.push(-Bt.slots[0]))}const ae={std:new Int32Array(mn),aero:new Int32Array(kn),snb:new Int32Array(yi)},_i=new Int32Array(Ti),as=new Int32Array(ji),Ai={std:new Int32Array(Un),aero:new Int32Array(Ji),snb:new Int32Array(ts)},gs=new Int32Array(bn),xs=new Int32Array(es),Ci=(M,et=!1,Bt=!1)=>{if(M===7){const Ot=me.get(7)||[];if(Ot.length>0)return Ot[Math.floor(Math.random()*Ot.length)]}if(Bt||M===4){const Ot=me.get(4)||[];if(Ot.length>0)return Ot[Math.floor(Math.random()*Ot.length)]}const pt=(me.get(M)||[]).filter(Ot=>Ot.to_lift!==4&&(Ot.to_mid_station||K(Ot.to_lift)));if(pt.length===0)return me.get(5)[0];let Ct=pt;if(et){const Ot=pt.filter(kt=>!kt.to_mid_station&&kt.to_lift!==7);Ot.length>0&&(Ct=Ot)}const re=Ct.filter(Ot=>!Ot.is_rare_connector),Nt=Ct.filter(Ot=>Ot.is_rare_connector);if(Nt.length>0&&(re.length===0||Math.random()<.02))return Nt[Math.floor(Math.random()*Nt.length)];const Pt=re.length>0?re:Ct;if(!et&&M===0){const Ot=Pt.find(kt=>kt.to_mid_station);if(Ot&&Math.random()<.3)return Ot}return Pt[Math.floor(Math.random()*Pt.length)]};let Je=0,Pi=0,$n=0,En=0,Tn=0,Si=0,An=0,Ln=0,Yn=0,Gn=0;const wi=[],qn=ht.map(M=>{const et=N.get(M);if(!et||!et.active)return[];const Bt=et.carriers.filter(Ct=>!Ct.isBroken&&Ct.side==="up"&&Ct.baseU>=et.boardU+.015&&Ct.baseU<et.disembarkU-.015),pt=Math.max(2,Math.floor(Bt.length/(o?7:14)));return Bt.filter((Ct,re)=>re%pt===0).map(Ct=>({lid:M,car:Ct}))});let ds=!0,Nn=0;for(;ds;){ds=!1;for(const M of qn)Nn<M.length&&(wi.push(M[Nn]),ds=!0);Nn++}let Ri=0;function Ki(M){M.laneBias=(Math.random()*2-1)*.82,M.driftAmp=.18+Math.random()*.24,M.driftFreq=.045+Math.random()*.065,M.driftPhase=Math.random()*Math.PI*2}const ls=d[4],So=ls?ls.carriers.filter(M=>!M.isBroken&&M.side==="up"&&M.baseU>=ls.boardU+.015):[],vs=So.length>0?So[Math.floor(So.length*.5)]:null,Hs=N.get(7),Ws=Hs?Hs.carriers.filter(M=>M.side==="up"&&M.baseU>=Hs.boardU+.04&&M.baseU<=Hs.disembarkU-.08):[],wl=Ws.length>=2?[Ws[Math.min(1,Ws.length-1)],Ws[Math.min(3,Ws.length-1)]]:Ws,rc=[new Ut("#f2b705"),new Ut("#e21d24"),new Ut("#239c88"),new Ut("#ff5a1f")],La=[.6,.67,.73,.8];for(let M=0;M<Le;M++){const et=sn[M]===1,Bt=zn[M]===1,pt=vi[M],Ct=pt==="snb",re=pt==="aero",Nt=Ct?.45+Math.random()*.48:re?.05+Math.random()*.14:.1+Math.random()*.88,Pt=et?rc[(M-ne)%rc.length]:js[M%js.length],Ot=io[M%io.length];let kt=0,Kt=0;Bt?pt==="snb"?(kt=Ln++,Kt=Gn++,Ai.snb[kt]=M,xs[Kt]=M):(Kt=Yn++,gs[Kt]=M,pt==="aero"?(kt=An++,Ai.aero[kt]=M):(kt=Si++,Ai.std[kt]=M)):pt==="snb"?(kt=$n++,Kt=Tn++,ae.snb[kt]=M,as[Kt]=M,ot.setColorAt(kt,Pt),ms[kt*3]=Ot.r,ms[kt*3+1]=Ot.g,ms[kt*3+2]=Ot.b,Bi.setColorAt(Kt,so[M%so.length])):(Kt=En++,_i[Kt]=M,qi.setColorAt(Kt,re?new Ut("#d4242b"):new Ut("#1a2029")),pt==="aero"?(kt=Pi++,ae.aero[kt]=M,B.setColorAt(kt,Pt),cs[kt*3]=Ot.r,cs[kt*3+1]=Ot.g,cs[kt*3+2]=Ot.b):(kt=Je++,ae.std[kt]=M,ei.setColorAt(kt,Pt),wo[kt*3]=Ot.r,wo[kt*3+1]=Ot.g,wo[kt*3+2]=Ot.b));let Jt,Ae,pe,_e,Be,ke,dn;if(et)Jt=.34+Math.random()*.12,Ae=.25+Math.random()*.45,pe=.72+Math.random()*.25,_e=.75+Math.random()*.35,Be=.72+Math.random()*.16,ke=.12+Math.random()*.08,dn=10*(.75+Math.random()*.5);else if(re)Jt=1.65+Math.random()*.42,Ae=.05+Math.random()*.25,pe=.85+Math.random()*.3,_e=.55+Math.random()*.35,Be=.68+Math.random()*.2,ke=.03+Math.random()*.04,dn=Bt?0:.4+Math.random()*.45;else if(Ct)Jt=.92+(1-Nt)*.44+Math.random()*.14,Ae=.25+Math.random()*.75,pe=.58+Math.random()*.36,_e=.48+Math.random()*.34,Be=1.1+Math.random()*.16,ke=.12+Math.random()*.14,dn=Bt?0:.65+Math.random()*1.05;else{const u=Math.random();u<.35?(Jt=.85+Math.random()*.5,Ae=1.4+Math.random()*1.5,pe=1.05+Math.random()*.35,_e=.9+Math.random()*.45,Be=1.16+Math.random()*.12,ke=.22+Math.random()*.14,dn=Bt?0:.45+Math.random()*.95):u<.7?(Jt=.88+Math.random()*.52,Ae=.05+Math.random()*.35,pe=.46+Math.random()*.26,_e=.68+Math.random()*.38,Be=1.12+Math.random()*.12,ke=.06+Math.random()*.08,dn=Bt?0:.45+Math.random()*.95):(Jt=.64+Math.random()*.28,Ae=2.6+Math.random()*1.4,pe=.55+Math.random()*.3,_e=.38+Math.random()*.24,Be=1.25+Math.random()*.1,ke=.15+Math.random()*.12,dn=Bt?0:.8+Math.random()*1.1)}const ge={id:M,role:pt,isAero:re,isSnowboarder:Ct,isGhost:Bt,isBaby:et,scale:et?La[(M-ne)%La.length]:1,swivelTrait:Nt,modelSlot:kt,gearSlot:Kt,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,desiredSpeed:Jt,turnHold:Ae,turnAgility:pe,traverseFreq:_e,maxTraverseRad:Be,skidFactor:ke,curSpeed:Jt*.65,carvePhase:Math.random()*Math.PI*2,carveEffort:0,slalomAmp:Ct?.55+Nt*.65:re?.1+Nt*.45:.2+Nt*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:Ct?.52+Nt*.48:re?.5+Nt*.4:.62+Nt*.88,rollGain:Ct?.26+Nt*.16:re?.08:.14+Nt*.24,pos:new S,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,fallTrait:dn,fallPhase:"",fallPhaseT:0,fallSide:1,fallVx:0,fallVz:0,fallSpinDir:0,fallStartAngle:0,fallLieAngle:0,squatAmt:0,standUpTimer:0,standUpDur:1.15,propelPhase:Math.random()*Math.PI*2,propelAmp:0,propelActive:!1,lastHalfW:.5,lastMoveSpd:0,resumeBlend:0,accelTimer:0,accelDuration:2.8,accelStart:.12,brakeStartYaw:0,brakeTargetYaw:0,preBrakeMoveYaw:0,moveYaw:0,segIdx:0,lastGrade:0,hasLastGrade:!1,posInitialized:!1,avoidLiftTrack:Math.random()<.85,centerDecided:!1,queueSnap:!1,exitHoldPos:new S,exitTimer:0,exitSeenReturn:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new S,lastTrailWidth:Ct?.15:.11,lastTrailSlip:0,hasLastTrailEdge:!1,lastTrailLeft:new S,lastTrailRight:new S,lastTrailAlpha:0,lastTrailBirth:0,sprayAccum:Math.random()};Ki(ge);const Xt=Ne+On+Fe,He=Xt+Math.min(wi.length,o?42:84),yt=cn-(o?15:34);if(et){const u=M-ne;if(u<2&&wl.length>0){const Lt=wl[Math.min(u,wl.length-1)];ge.state="RIDING",ge.liftId=7,ge.carrier=Lt,ge.slotOffset=k,Lt.riders.push(ge)}else{const Lt=Ci(7);ge.state="SKIING",ge.liftId=7,ge.route=Lt,ge.dist=(u===2?.35:.72)*Lt.totalLen}}else if(Bt){const u=M-cn,Lt=o?1:2,Mt=o?2:3;if(u<Lt&&vs)ge.state="RIDING",ge.liftId=4,ge.carrier=vs,ge.slotOffset=u===0?-$:$,vs.curLagU=G,vs.riders.push(ge);else if(u<Lt+Mt){const g=u-Lt,vt=Ci(4,Ct,!0);ge.state="SKIING",ge.liftId=4,ge.route=vt,ge.dist=(g+.5)/Mt*vt.totalLen*.88}else ge.state="QUEUE",ge.liftId=4,ge.queueSnap=!0,bs[4].push(ge)}else if(M<Ne){const Mt=d[0].carriers.filter(vt=>vt.side==="up").filter((vt,ee)=>!J.has(ee)),g=Mt[Math.floor(M*Mt.length/Ne)%Mt.length];ge.state="RIDING",ge.liftId=0,ge.carrier=g,ge.slotOffset=0,g.riders.push(ge)}else if(M<Ne+On){const u=(me.get(0)||[]).find(Lt=>Lt.to_mid_station)||Ci(0,!1);ge.state="SKIING",ge.route=u,ge.dist=((M-Ne)/On+.08)*u.totalLen*.8}else if(M<Xt&&((od=d[0])!=null&&od.midStation))ge.state="QUEUE_MID",ge.liftId=0,ge.queueSnap=!0,Wo[0].push(ge);else if(M<He){const u=wi[Ri],Lt=Math.random()<.5?-$:$;u.car.riders.length===0?(ge.slotOffset=Lt,u.car.riders.push(ge),Math.floor(Math.random()*R)!==0&&M+1<He||Ri++):(ge.slotOffset=-u.car.riders[0].slotOffset,u.car.riders.push(ge),Ri++),ge.state="RIDING",ge.liftId=u.lid,ge.carrier=u.car,u.car.curLagU=G}else if(M<yt){const u=ht,Lt=[0,...ht],Mt=Ct?u[M%u.length]:Lt[M%Lt.length],g=Ci(Mt,Ct);ge.state="SKIING",ge.route=g,ge.centerDecided=!1;const vt=M*.6180339887%1*g.totalLen*.88;ge.dist=g.isCenterBound&&g.centerDecisionDist>0?Math.min(vt,g.centerDecisionDist*.95):vt}else{const u=ht[M%ht.length];ge.state="QUEUE",ge.liftId=u,ge.queueSnap=!0,bs[u].push(ge)}Ds.push(ge),!ge.isGhost&&ge.fallTrait>0&&Jo.subscribe(ge)}for(const M of d)Kn(M,bs[M.id]);const Ia=Cw(Ds.length);j.stdBodyGeo.setAttribute("aHelmetColor",new fo(wo,3)),j.aeroBodyGeo.setAttribute("aHelmetColor",new fo(cs,3)),j.snbBodyGeo.setAttribute("aHelmetColor",new fo(ms,3));for(const M of[qi,Bi,ei,B,ot])M.instanceColor&&(M.instanceColor.needsUpdate=!0);const mo=[];let bo=null,Eo=null,zs=0,Ks=null,Us=null,ro=-93.182,To=50.14,Pr=59.15,Da=5,za=.34,ta=5,ar=64.16,Rr=null,go=0,Sl=null,lo=null,Ua=null,Ao=null,ea=null;const lc=new Ut(4.5,6,8),cc=new Ut(2.2,3.2,4.5);function da(M,et,Bt,pt,Ct,re){const Nt=Math.max(0,Math.min(Bt,pt));let Pt=0,Ot=et.length-1;for(;Pt+1<Ot;){const Jt=Pt+Ot>>1;et[Jt]<=Nt?Pt=Jt:Ot=Jt}const kt=Math.max(1e-5,et[Ot]-et[Pt]),Kt=Math.max(0,Math.min(1,(Nt-et[Pt])/kt));Ct.lerpVectors(M[Pt],M[Ot],Kt),re.subVectors(M[Ot],M[Pt]).normalize()}{const M=(u,Lt)=>new S(u,e(u,Lt),Lt);lo=new S(-72.27,e(-72.27,60.97),60.97),oe&&(x(oe.upCable,oe.disembarkU,lo,new S),lo.y=e(lo.x,lo.z)),Ua=[M(-73.6,61.7),M(-76.5,62.9),M(-79.2,62.9),M(-81.5,61.5),M(-82.7,58.9),M(-83.5,56.4)];const et=Yt&&Yt.length>=17?Yt.slice(3,17).map(u=>M(u.x,u.z)):[M(-85.59,53.76),M(-90.16,51.49),M(-93.75,51),M(-99.25,46.75),M(-103.25,35.5)];Ks=M(-103.25,35.5),bo=[lo.clone(),...Ua,...et],Eo=[0];for(let u=1;u<bo.length;u++)zs+=bo[u-1].distanceTo(bo[u]),Eo.push(zs);Us=(r==null?void 0:r.radio_tower)||null,ro=Us?Us.pos[0]:-93.182,To=Us?Us.pos[2]:50.14,Pr=Us?e(ro,To):59.15,Da=(Us==null?void 0:Us.height_u)||5,za=(Us==null?void 0:Us.base_half_u)||.34,ta=Da,ar=Pr+ta+.01,Rr=M(ro,To+za+.12),go=zs*.5;let Bt=1/0;for(let u=0;u<bo.length;u++){const Lt=bo[u],Mt=(Lt.x-ro)*(Lt.x-ro)+(Lt.z-To)*(Lt.z-To);Mt<Bt&&(Bt=Mt,go=Eo[u])}Sl=oe?oe.downCable.samples[0]:lo,Ao=M(Sl.x-.16,Sl.z+.12);const pt=oe?oe.upCable.samples[0]:M(150.83,128.04);ea=M(pt.x,pt.z);const Ct=Math.max(8,Math.ceil(zs/.45)),re=(Ct+1)*3,Nt=new Float32Array(re*3),Pt=new Float32Array(re*2),Ot=new Uint16Array(Ct*12),kt=new S,Kt=new S,Jt=.34;for(let u=0;u<=Ct;u++){const Lt=u/Ct*zs;da(bo,Eo,zs,Lt,kt,Kt);const Mt=Math.hypot(-Kt.z,Kt.x)||1,g=-Kt.z/Mt*Jt,vt=Kt.x/Mt*Jt,ee=kt.x-g,tt=kt.z-vt,Zt=kt.x+g,le=kt.z+vt,Et=u*3;if(Nt[Et*3]=ee,Nt[Et*3+1]=e(ee,tt)+.014,Nt[Et*3+2]=tt,Nt[(Et+1)*3]=kt.x,Nt[(Et+1)*3+1]=e(kt.x,kt.z)+.016,Nt[(Et+1)*3+2]=kt.z,Nt[(Et+2)*3]=Zt,Nt[(Et+2)*3+1]=e(Zt,le)+.014,Nt[(Et+2)*3+2]=le,Pt[Et*2]=0,Pt[Et*2+1]=Lt,Pt[(Et+1)*2]=.5,Pt[(Et+1)*2+1]=Lt,Pt[(Et+2)*2]=1,Pt[(Et+2)*2+1]=Lt,u<Ct){const ce=u*12,ye=(u+1)*3;Ot[ce]=Et,Ot[ce+1]=Et+1,Ot[ce+2]=ye+1,Ot[ce+3]=Et,Ot[ce+4]=ye+1,Ot[ce+5]=ye,Ot[ce+6]=Et+1,Ot[ce+7]=Et+2,Ot[ce+8]=ye+2,Ot[ce+9]=Et+1,Ot[ce+10]=ye+2,Ot[ce+11]=ye+1}}const Ae=new li;Ae.setAttribute("position",new $e(Nt,3)),Ae.setAttribute("uv",new $e(Pt,2)),Ae.setIndex(new $e(Ot,1)),Ae.computeBoundingSphere();const pe=new Rs({uniforms:k0.merge([Ke.fog,{uNight:hi,uTotalLen:{value:zs}}]),vertexShader:`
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
      `,fog:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Oe=new en(Ae,pe),Oe.renderOrder=2,fs.add(Oe);const _e=oe?oe.carriers.filter(u=>u.side==="up"):[],Be=oe?oe.carriers.filter(u=>u.side==="down"):[],ke=fn.length,dn=ns.length,ge=new Set(o?[0]:[0,1]),Xt=new Ut(7369850),He=[new Ut("#181a20"),new Ut("#1e2028"),new Ut("#d9232a"),new Ut("#1d63dc"),new Ut("#239c88"),new Ut("#e86a17"),new Ut("#8b32b8"),new Ut("#2a221b")],yt=new S;for(let u=0;u<rs;u++){const Lt=js[(u*3+1)%js.length].clone().lerp(Xt,.1),Mt=He[u%He.length];Wt.setColorAt(u,Lt),Ht[u*3]=Mt.r,Ht[u*3+1]=Mt.g,Ht[u*3+2]=Mt.b;const g=ge.has(u),vt={id:Ds.length+u,slot:u,coatColor:Lt,isPedestrian:!0,isAero:!1,isSnowboarder:!1,isGhost:!1,isBaby:!1,liftId:0,carrier:null,prevU:0,state:"RIDE_UP",walkSpeed:.34+Math.random()*.08,laneOffset:(Math.random()*2-1)*.16,viewX:Ks.x+(Math.random()*2-1)*.42,viewZ:Ks.z+(Math.random()*2-1)*.42,pathDist:0,climbFrac:0,isDaredevil:g,willClimbTower:!1,willElectrocute:!1,electrocuteAt:0,stateTimer:0,getupPhaseT:0,walkPhase:Math.random()*Math.PI*2,walkAmp:0,climbMix:0,squatAmt:0,fallLieAngle:0,fallSide:1,fallVx:0,fallVy:0,fallVz:0,fallSpinDir:0,scale:1,sprayAccum:0,skiPitch:0,terrainRoll:0,roll:0,pos:new S,yaw:0,wasVisible:!0};if(u<Vn)vt.state="WALK_OUT",vt.willClimbTower=!!Us,vt.pathDist=go*.5,da(bo,Eo,zs,vt.pathDist,vt.pos,yt),vt.yaw=Math.atan2(yt.x,yt.z);else if(u<Vn+ke&&_e.length>0){const ee=Math.min(_e.length-1,Math.max(0,fn[u-Vn])),tt=_e[ee];vt.state="RIDE_UP",vt.carrier=tt,vt.prevU=(tt.baseU+oe.phase)%1,tt.riders.push(vt)}else if(u<Vn+ke+dn&&Be.length>0){const ee=Math.min(Be.length-1,Math.max(0,ns[u-Vn-ke])),tt=Be[ee];vt.state="RIDE_DOWN",vt.carrier=tt,vt.prevU=(tt.baseU+oe.phase)%1,tt.riders.push(vt)}else if(u-(Vn+ke+dn)>=2){const ee=u-(Vn+ke+dn);vt.isSleigher=!0,vt.isCenterExpSleigher=!0,vt.isSummonedExpSleigher=!0,vt.isTempSleigher=!0,vt.tempHornSlot=ee-2,vt.name="temp_slaigher",vt.sleighSlot=ee,vt.scale=.78,vt.walkSpeed=.56,vt.sleighTurnSign=1,vt.sleighVx=0,vt.sleighVz=0,vt.sleighSpeed=0,vt.sleighTravelDist=0,vt.sleighOnFire=!1,vt.sleighFalling=!1,vt.sleighTopX=-76,vt.sleighTopZ=53,vt.sleighDirX=.69,vt.sleighDirZ=-.73,vt.yaw=Math.atan2(vt.sleighDirX,vt.sleighDirZ),vt.state="SLEIGH_IDLE",vt.stateTimer=0,vt.pos.set(0,-100,0)}else{const ee=u-(Vn+ke+dn);vt.isSleigher=!0,vt.sleighSlot=ee,vt.scale=ee===0?.75:.79,vt.walkSpeed=.52+ee*.045,vt.sleighTopX=-89.4-ee*.6,vt.sleighTopZ=52.4+ee*.7,vt.sleighDirX=-.97,vt.sleighDirZ=-.242,vt.sleighRunDist=ee===0?4.2:3.25,vt.sleighTurnSign=ee===0?-1:1,vt.sleighBaseYaw=Math.atan2(vt.sleighDirX,vt.sleighDirZ),vt.sleighTravelDist=0,vt.sleighVx=0,vt.sleighVz=0,vt.sleighSpeed=0,vt.sleighFalling=!1,vt.state="SLEIGH_MOUNT",vt.stateTimer=.55,vt.pos.set(vt.sleighTopX,e(vt.sleighTopX,vt.sleighTopZ),vt.sleighTopZ),vt.yaw=vt.sleighBaseYaw}mo.push(vt)}Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0)}const Na=[...Ds,...mo],Xs=new S,Uo=new S,$i=new S,Es=new S,bl=new S,pa=new S,co=new S,$s=new S,Qs={leftW:.5,rightW:.5,segIdx:0},na={leftW:.5,rightW:.5,segIdx:0},Ts={segIdx:0,dist:0,t:0},Co={accel:0,microYaw:0,microRoll:0,microMoveYaw:0},xo={lat:0,maxLeft:0,maxRight:0,edgeFade:0,narrowScale:0};function ma(M,et,Bt,pt,Ct=Qs,re=null,Nt=-1){const Pt=M.cumLens,Ot=Pt.length-1,kt=Math.max(0,Math.min(M.totalLen,et));let Kt=0,Jt=Ot;if(Nt>=0&&Nt<Ot&&kt>=Pt[Nt]){const _e=Math.min(Ot-1,Nt+3);let Be=!1;for(let ke=Nt;ke<=_e;ke++)if(kt<=Pt[ke+1]||ke===Ot-1){Kt=ke,Jt=ke+1,Be=!0;break}if(!Be)for(;Kt+1<Jt;){const ke=Kt+Jt>>1;Pt[ke]<=kt?Kt=ke:Jt=ke}}else for(;Kt+1<Jt;){const _e=Kt+Jt>>1;Pt[_e]<=kt?Kt=_e:Jt=_e}const Ae=Math.max(Pt[Jt]-Pt[Kt],1e-5),pe=(kt-Pt[Kt])/Ae;if(Bt.lerpVectors(M.pts[Kt],M.pts[Jt],pe),pt.subVectors(M.pts[Jt],M.pts[Kt]).normalize(),Ct.leftW=M.leftWidths[Kt]*(1-pe)+M.leftWidths[Jt]*pe,Ct.rightW=M.rightWidths[Kt]*(1-pe)+M.rightWidths[Jt]*pe,Ct.segIdx=Kt,re&&M.rightX){const _e=M.rightX[Kt]*(1-pe)+M.rightX[Jt]*pe,Be=M.rightZ[Kt]*(1-pe)+M.rightZ[Jt]*pe,ke=Math.hypot(_e,Be)||1;re.set(_e/ke,0,Be/ke)}return .5*(Ct.leftW+Ct.rightW)}function Lr(M,et,Bt,pt,Ct=Ts){const re=M.pts,Nt=M.cumLens,Pt=re.length-2,Ot=Math.max(0,Math.min(Pt,pt)),kt=Math.min(Pt,Ot+2);let Kt=Ot,Jt=1/0,Ae=0;for(let _e=Ot;_e<=kt;_e++){const Be=re[_e].x,ke=re[_e].z,dn=re[_e+1].x-Be,ge=re[_e+1].z-ke,Xt=dn*dn+ge*ge,He=Xt>1e-8?Math.max(0,Math.min(1,((et-Be)*dn+(Bt-ke)*ge)/Xt)):0,yt=Be+dn*He-et,u=ke+ge*He-Bt,Lt=yt*yt+u*u;Lt<=Jt&&(Jt=Lt,Kt=_e,Ae=He)}const pe=Nt[Kt+1]-Nt[Kt];return Ct.segIdx=Kt,Ct.t=Ae,Ct.dist=Nt[Kt]+Ae*pe,Ct}function El(M,et,Bt,pt,Ct,re=xo){const Nt=Math.min(1,Math.min(Bt/3.2,(et.totalLen-Bt)/3.2)),Pt=ss(.08,.35,pt),Ot=.5*(Ct.rightW-Ct.leftW),kt=he.clamp(M.laneBias+M.driftAmp*Math.sin(Bt*M.driftFreq+M.driftPhase),-.82,.82),Kt=(Ot+kt*pt*.68)*Pt*Nt,Jt=Math.max(0,Ct.leftW-.16)*Nt*Pt,Ae=Math.max(0,Ct.rightW-.16)*Nt*Pt;return re.lat=he.clamp(Kt,-Jt,Ae),re.maxLeft=Jt,re.maxRight=Ae,re.edgeFade=Nt,re.narrowScale=Pt,re}const rr=[];for(const M of(r==null?void 0:r.huts)||[]){const et=M.yaw||0,Bt=Math.cos(et),pt=Math.sin(et),Ct=M.length_u*.5+.24,re=M.width_u*.5+.24,Nt=Math.hypot(Ct,re);if(rr.push({x:M.pos[0],z:M.pos[2],cos:Bt,sin:pt,halfL:Ct,halfW:re,minX:M.pos[0]-Nt,maxX:M.pos[0]+Nt,minZ:M.pos[2]-Nt,maxZ:M.pos[2]+Nt}),M.roof_style==="inverted"){const Pt=M.length_u*.48+.23-.03,Ot=-M.width_u*.08,kt=M.pos[0]+Pt*Bt+Ot*pt,Kt=M.pos[2]-Pt*pt+Ot*Bt,Jt=.23+.22,Ae=M.width_u*.36+.22,pe=Math.hypot(Jt,Ae);rr.push({x:kt,z:Kt,cos:Bt,sin:pt,halfL:Jt,halfW:Ae,minX:kt-pe,maxX:kt+pe,minZ:Kt-pe,maxZ:Kt+pe})}}function ia(M){for(let et=0;et<rr.length;et++){const Bt=rr[et];if(M.x<Bt.minX||M.x>Bt.maxX||M.z<Bt.minZ||M.z>Bt.maxZ)continue;const pt=M.x-Bt.x,Ct=M.z-Bt.z,re=pt*Bt.cos-Ct*Bt.sin,Nt=pt*Bt.sin+Ct*Bt.cos,Pt=Bt.halfL-Math.abs(re),Ot=Bt.halfW-Math.abs(Nt);if(Pt>0&&Ot>0){let kt=re,Kt=Nt;Pt<Ot?kt=re>=0?Bt.halfL:-Bt.halfL:Kt=Nt>=0?Bt.halfW:-Bt.halfW,M.x=Bt.x+kt*Bt.cos+Kt*Bt.sin,M.z=Bt.z-kt*Bt.sin+Kt*Bt.cos}}}function Tl(M,et,Bt,pt,Ct,re,Nt){const Pt=M+Bt*Ct,Ot=et+pt*Ct;for(let kt=0;kt<Ee.length;kt++){const Kt=Ee[kt];if(Pt<Kt.minX||Pt>Kt.maxX||Ot<Kt.minZ||Ot>Kt.maxZ)continue;const Jt=Pt-Kt.ax,Ae=Ot-Kt.az,pe=Jt*Kt.ux+Ae*Kt.uz;if(pe<2.5||pe>Kt.len-2.5)continue;const _e=-Kt.uz,Be=Kt.ux,ke=_e*Bt+Be*pt;if(Math.abs(ke)<=.25)continue;const dn=Jt*_e+Ae*Be,ge=Math.abs(dn);if(ge>=1.15)continue;const Xt=(1.15-ge)*.95;let He;if(ge>=.15)He=dn>=0?1:-1;else{const u=ke>=0?Nt-Ct:Ct+re,Lt=ke>=0?Ct+re:Nt-Ct;He=u>=Lt?1:-1}const yt=He*(ke>=0?1:-1)*Xt;return he.clamp(Ct+yt,-re,Nt)}return Ct}const Sn=new S,ui=new S,ki=new S,Vi=new S,oi=new S,Di=new S,yn=new S,tn=new S,Al=new S,fi=new Zi,zi=new no(0,0,0,"YXZ"),Cn=new S(1,1,1),Ns=new S(1,1,1),Xn=new Dn,lr=new Dn,hc=new Dn,Cl=new Dn,No=new S(0,1,0),uc=new S(1,0,0),O=new S(0,0,1),zt=new Zi,ie=new Zi,ve=new Zi,de=new Zi,be=new S,Xe={y:0,pitch:0,terrainRoll:0};function hn(M,et,Bt,pt=Xe){const Ct=Math.sin(Bt),re=Math.cos(Bt),Nt=re,Pt=-Ct,Ot=e(M,et),kt=e(M+Ct*.16,et+re*.16),Kt=e(M-Ct*.16,et-re*.16),Jt=e(M+Nt*.048,et+Pt*.048),Ae=e(M-Nt*.048,et-Pt*.048);return pt.pitch=Math.atan2(Kt-kt,.32),pt.terrainRoll=Math.atan2(Jt-Ae,.096),pt.y=Math.max(Ot,.5*(kt+Kt),.5*(Ae+Jt))+.016,pt}for(const M of d){if(M.midCableU=-1,M.midApproachRoute=(me.get(M.id)||[]).find(Pt=>Pt.to_mid_station)||null,!((ad=M.midStation)!=null&&ad.board_pos))continue;const[et,,Bt]=M.midStation.board_pos,pt=M.upCable.samples,Ct=M.upCable.cumLens;let re=1/0,Nt=0;for(let Pt=0;Pt<pt.length;Pt++){const Ot=pt[Pt].x-et,kt=pt[Pt].z-Bt,Kt=Ot*Ot+kt*kt;Kt<re&&(re=Kt,Nt=Pt)}M.midCableU=Ct[Nt]/Math.max(M.upCable.totalLen,1e-4)}function di(M,et,Bt){if(et===0||!M.midApproachRoute){const re=Math.max(.02,M.midCableU-4e-4);x(M.upCable,re,ki,Vi);const Nt=Math.hypot(Vi.x,Vi.z)||1,Pt=Vi.x/Nt,Ot=Vi.z/Nt;return Bt.set(ki.x,e(ki.x,ki.z),ki.z),Math.atan2(Pt,Ot)}const pt=M.midApproachRoute,Ct=Math.max(.5,pt.totalLen-.35-(et-1)*.32);return ma(pt,Ct,Xs,Uo),Bt.set(Xs.x,e(Xs.x,Xs.z),Xs.z),Math.atan2(Uo.x,Uo.z)}function Gi(M,et,Bt){const pt=M.upCable.samples[0];return oi.subVectors(M.upCable.samples[1],pt).normalize(),Di.set(-oi.z,0,oi.x).normalize(),Bt.copy(pt).addScaledVector(oi,M.boardOffsetU).addScaledVector(Di,et),Math.atan2(oi.x,oi.z)}function ai(M,et,Bt,pt,Ct=null){if(!s||M.isGhost)return;if(!M.hasLastTrail){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=pt,M.hasLastTrail=!0,M.hasLastTrailEdge=!1;return}const re=M.pos.x-M.lastTrailPos.x,Nt=M.pos.z-M.lastTrailPos.z,Pt=re*re+Nt*Nt;if(Pt>=.045){if(Pt>3.5*3.5){M.lastTrailPos.copy(M.pos),M.lastTrailWidth=et,M.lastTrailSlip=0,M.lastTrailAlpha=0,M.lastTrailBirth=pt,M.hasLastTrailEdge=!1;return}const Ot=Math.atan2(re,Nt),kt=Math.min(Math.abs(Os(M.yaw-Ot)),Math.PI*.5),Kt=Math.sin(kt),Jt=Math.cos(kt),Ae=Math.abs(M.roll),pe=M.isSnowboarder?.38:.36,_e=Math.max(et,Math.min(M.isSnowboarder?.4:.38,et*Jt+pe*Kt+Ae*.05)),Be=Math.min(1,Kt*1.35+Ae*.25),ke=s.addTrailSegment(M.lastTrailPos.x,M.lastTrailPos.y,M.lastTrailPos.z,M.pos.x,M.pos.y,M.pos.z,M.lastTrailWidth,_e,M.lastTrailAlpha,Bt,M.lastTrailBirth,pt,M.isSnowboarder,M.lastTrailSlip,Be,M.hasLastTrailEdge?M.lastTrailLeft:null,M.hasLastTrailEdge?M.lastTrailRight:null,M.lastTrailLeft,M.lastTrailRight,Ct);M.lastTrailPos.copy(M.pos),M.lastTrailWidth=_e,M.lastTrailSlip=Be,M.lastTrailAlpha=Bt,M.lastTrailBirth=pt,M.hasLastTrailEdge=!!ke}}const is=a?a.maxDist:0,an=is*is;function bi(M,et,Bt,pt,Ct,re,Nt=0,Pt=.25){if(!a||!pt||M.isGhost)return;const Ot=M.pos.x-pt.x,kt=M.pos.y-pt.y,Kt=M.pos.z-pt.z;if(Ot*Ot+kt*kt+Kt*Kt>an)return;const Jt=Nt>0?ss(.55,1.3,Ct):ss(.92,1.78,Ct),Ae=Nt>0?1:ss(.07,.22,Pt),pe=Math.pow(Jt,1.35)*(.12+.88*Ae),_e=re+Math.abs(M.roll)*.65,Be=Nt>0?Math.max(.75,ss(.15,.65,_e)):Math.pow(ss(.24,.78,_e),1.45),ke=pe*(.04+1.25*Be+Nt*.75);if(ke<.1)return;M.sprayAccum+=et*(26+84*ke),M.sprayAccum>10&&(M.sprayAccum=10);const dn=Math.floor(M.sprayAccum);if(dn<=0)return;M.sprayAccum-=dn;const ge=Math.sin(M.yaw),Xt=Math.cos(M.yaw),He=Xt,yt=-ge,u=Math.cos(M.skiPitch),Lt=Math.sin(M.skiPitch),Mt=-u*ge,g=Lt,vt=-u*Xt,ee=(M.isSnowboarder?.178:.155)*M.scale,tt=Math.min(1.6,Ct/1.35);for(let Zt=0;Zt<dn;Zt++){const le=(Zt+.5)/dn,Et=Ct*et*le,ce=Bt-et*le,ye=ee+Math.random()*.018+Et,Pe=(M.isSnowboarder?(Math.random()-.5)*.075:((Zt&1)===0?-.034:.034)+(Math.random()-.5)*.018)*M.scale,Ie=M.pos.x+Mt*ye+He*Pe,qt=M.pos.z+vt*ye+yt*Pe,Ue=e(Ie,qt)+.008,Re=(.14+Math.random()*.14+.18*ke)*tt,Ye=(Math.random()-.5)*.03,_n=Mt*Re+He*Ye,xn=g*Re,Bn=vt*Re+yt*Ye,mi=.03+.024*Math.min(1.2,ke),gi=.26+.28*Math.min(1.2,ke),Hi=Math.min(.64,.28+.34*ke);a.emit(Ie,Ue,qt,_n,xn,Bn,mi,gi,Hi,ce)}}function ri(M,et,Bt,pt,Ct){if(!a||!pt||M.isGhost||Ct<=.08)return;const re=M.pos.x-pt.x,Nt=M.pos.y-pt.y,Pt=M.pos.z-pt.z;if(re*re+Nt*Nt+Pt*Pt>an)return;const Ot=Math.min(1.6,Ct/.95);M.sprayAccum+=et*(45+135*Ot),M.sprayAccum>14&&(M.sprayAccum=14);const kt=Math.floor(M.sprayAccum);if(kt<=0)return;M.sprayAccum-=kt;const Kt=1/Math.max(Ct,1e-4),Jt=M.fallVx*Kt,Ae=M.fallVz*Kt,pe=-Ae,_e=Jt;for(let Be=0;Be<kt;Be++){const ke=(Be+.5)/kt,dn=Bt-et*ke,ge=(Math.random()-.5)*.28*M.scale-Ct*et*ke,Xt=(Math.random()-.5)*.28*M.scale,He=M.pos.x+Jt*ge+pe*Xt,yt=M.pos.z+Ae*ge+_e*Xt,u=e(He,yt)+.025+Math.random()*.03,Lt=(.12+Math.random()*.22)*Ot,Mt=(Math.random()-.5)*.28*Ot,g=-Jt*Lt+pe*Mt,vt=.14+Math.random()*.24,ee=-Ae*Lt+_e*Mt,tt=(.055+.055*Ot)*M.scale,Zt=.55+.55*Ot,le=Math.min(.82,.36+.42*Ot);a.emit(He,u,yt,g,vt,ee,tt,Zt,le,dn)}}let Qi="winter",Fa=!1,Ir=!1;const bh=new Ut(5,2.2,.35),Bm=new Ut(4.2,.85,.12),Eh=4.2;let Dr=0,Th=!1;const fc=new S,dc=[],pc=[];let $f=0;const Om=new Ut(2.4,.22,.04),Qf=new Ut(.85,.06,.04),km=new Ut(.11,.03,.03),Ah=new Ut,Ch=[];let Pl=null,Ph=null,Jf=()=>-1,td=()=>{};{let re=null,Nt=null;if(c&&c.length>=3){const Xt=Math.floor(c.length/3);re=new Int32Array(7544),re.fill(-1),Nt=new Int32Array(Xt);for(let He=0;He<Xt;He++){const yt=c[He*3],u=c[He*3+1],Lt=Math.max(0,Math.min(91,Math.floor((yt- -180)/4))),g=Math.max(0,Math.min(81,Math.floor((u- -160)/4)))*92+Lt;Nt[He]=re[g],re[g]=He}}const Pt=[];for(const Xt of d)for(const He of Xt.pylons||[])He.pos&&Pt.push({x:He.pos[0],z:He.pos[2],r:He.is_station?.34:.2});const Ot=(r==null?void 0:r.huts)||[],kt=new Set,Kt=[],Jt=new qe(1,1,1),Ae=new Qn({color:7030830,roughness:.88,metalness:.04}),pe=new Qn({color:15660540,roughness:.9,metalness:.02}),_e=[Ae,Ae,pe,Ae,Ae,Ae],Be=new Zi,ke=new no(0,0,0,"YXZ"),dn=(Xt,He,yt,u)=>{const Lt=Xt.length_u||.8,Mt=Xt.height_u||.45,g=Xt.width_u||.6,vt=new en(Jt,_e);vt.scale.set(Lt,Mt,g),vt.castShadow=!0,vt.receiveShadow=!0;const ee=e(Xt.pos[0],Xt.pos[2]);vt.position.set(Xt.pos[0],ee+Mt*.5,Xt.pos[2]),vt.rotation.order="YXZ",vt.rotation.y=Xt.yaw||0,vt.updateMatrixWorld(),fs.add(vt),n(Xt.pos[0],Xt.pos[2],tn);const tt=.5*Math.sqrt(Lt*Lt+Mt*Mt+g*g),Zt=He.sleighVx*.68-yt*.42+tn.x*.55,le=He.sleighVz*.68-u*.42+tn.z*.55,Et=.22+Math.min(1.15,He.sleighSpeed*.14);Kt.push({mesh:vt,L:Lt,H:Mt,W:g,radius:tt,vx:Zt,vy:Et,vz:le,wx:-le/Math.max(.25,tt)*1.45,wy:(Math.random()-.5)*2.2,wz:Zt/Math.max(.25,tt)*1.45,dustAccum:0,settled:!1})};Ph=(Xt,He,yt)=>{for(let u=0;u<Kt.length;u++){const Lt=Kt[u];if(Lt.settled)continue;const Mt=Lt.mesh;Lt.vy-=.981*Xt,Mt.position.x+=Lt.vx*Xt,Mt.position.y+=Lt.vy*Xt,Mt.position.z+=Lt.vz*Xt,ke.set(Lt.wx*Xt,Lt.wy*Xt,Lt.wz*Xt,"YXZ"),Be.setFromEuler(ke),Mt.quaternion.premultiply(Be).normalize(),Mt.updateMatrix();const g=Mt.matrix.elements,vt=.5*(Math.abs(g[1])+Math.abs(g[5])+Math.abs(g[9])),ee=e(Mt.position.x,Mt.position.z);if(Mt.position.y<=ee+vt+.01){Mt.position.y=ee+vt,Lt.vy<-.18?Lt.vy=-Lt.vy*.26:Lt.vy=0,n(Mt.position.x,Mt.position.z,tn),Lt.vx+=tn.x*.981*Xt,Lt.vz+=tn.z*.981*Xt;const tt=Math.max(0,1-Xt*.34);Lt.vx*=tt,Lt.vz*=tt,Lt.wx+=(-Lt.vz/Math.max(.25,Lt.radius)*1.6-Lt.wx)*Math.min(1,Xt*4.5),Lt.wz+=(Lt.vx/Math.max(.25,Lt.radius)*1.6-Lt.wz)*Math.min(1,Xt*4.5),Lt.wy*=Math.max(0,1-Xt*1.8);const Zt=Math.hypot(Lt.vx,Lt.vz);if(Zt>.22&&a&&Mt.position.distanceToSquared(yt)<14400)for(Lt.dustAccum+=Xt*(4+Zt*8);Lt.dustAccum>=1;)Lt.dustAccum-=1,a.emit(Mt.position.x+(Math.random()-.5)*Lt.L*.7,ee+.04,Mt.position.z+(Math.random()-.5)*Lt.W*.7,(Math.random()-.5)*.35,.22+Math.random()*.35,(Math.random()-.5)*.35,.1+Math.random()*.08,.6+Math.random()*.5,.75,He);Zt<.04&&Math.abs(Lt.vy)<.02&&Math.hypot(tn.x,tn.z)<.14&&(Lt.settled=!0)}(Math.abs(Mt.position.x)>190||Math.abs(Mt.position.z)>170)&&(Lt.settled=!0)}},Pl=(Xt,He,yt)=>{var ce,ye,Pe;let u=!1,Lt="",Mt=-1,g=-1,vt=null,ee=0,tt=0;const Zt=Xt.pos.x,le=Xt.pos.z;if(re&&c){const Ie=Math.max(0,Math.floor((Zt- -180-1)/4)),qt=Math.min(91,Math.floor((Zt- -180+1)/4)),Ue=Math.max(0,Math.floor((le- -160-1)/4)),Re=Math.min(81,Math.floor((le- -160+1)/4));for(let Ye=Ue;Ye<=Re;Ye++){for(let _n=Ie;_n<=qt;_n++){let xn=re[Ye*92+_n];for(;xn!==-1;){const Bn=c[xn*3],mi=c[xn*3+1],gi=Math.max(.14,c[xn*3+2]*.28)+.11,Hi=Zt-Bn,_s=le-mi,As=Hi*Hi+_s*_s;if(As<gi*gi&&As>1e-6){const Fs=Math.sqrt(As);ee=Hi/Fs,tt=_s/Fs,Xt.pos.x=Bn+ee*gi,Xt.pos.z=mi+tt*gi,u=!0,Lt="tree",Mt=xn;break}xn=Nt[xn]}if(u)break}if(u)break}}if(!u)for(let Ie=0;Ie<Pt.length;Ie++){const qt=Pt[Ie],Ue=Zt-qt.x,Re=le-qt.z,Ye=qt.r+.11,_n=Ue*Ue+Re*Re;if(_n<Ye*Ye&&_n>1e-6){const xn=Math.sqrt(_n);ee=Ue/xn,tt=Re/xn,Xt.pos.x=qt.x+ee*Ye,Xt.pos.z=qt.z+tt*Ye,u=!0,Lt="pole",vt=qt;break}}if(!u)for(let Ie=0;Ie<Ot.length;Ie++){if(kt.has(Ie))continue;const qt=Ot[Ie],Ue=Zt-qt.pos[0],Re=le-qt.pos[2];if(Ue*Ue+Re*Re>4)continue;const Ye=Math.cos(qt.yaw||0),_n=Math.sin(qt.yaw||0),xn=Ue*Ye-Re*_n,Bn=Ue*_n+Re*Ye,mi=(qt.length_u||.8)*.5+.14,gi=(qt.width_u||.6)*.5+.14;if(Math.abs(xn)<mi&&Math.abs(Bn)<gi){const Hi=mi-Math.abs(xn),_s=gi-Math.abs(Bn),As=Hi<_s?xn>=0?1:-1:0,Fs=Hi<_s?0:Bn>=0?1:-1;ee=As*Ye+Fs*_n,tt=-As*_n+Fs*Ye;const sa=Math.min(Hi,_s)+.02;Xt.pos.x+=ee*sa,Xt.pos.z+=tt*sa,u=!0,Lt="house",g=Ie;break}}if(!u&&Xt.sleighSpeed>=5)for(let Ie=0;Ie<Na.length;Ie++){const qt=Na[Ie];if(!qt||qt===Xt||qt.state==="ANNIHILATED"||qt.state==="SLEIGH_ANNIHILATED"||qt.state==="SLEIGH_VANISHED"||qt.state==="SLEIGH_IDLE")continue;const Ue=Zt-qt.pos.x,Re=le-qt.pos.z,Ye=Ue*Ue+Re*Re;if(Ye<.3*.3&&Math.abs(qt.pos.y-Xt.pos.y)<.45){const _n=Math.sqrt(Math.max(1e-6,Ye));if(ee=Ue/_n,tt=Re/_n,u=!0,Lt="person",qt.carrier&&qt.carrier.riders&&(qt.carrier.riders=qt.carrier.riders.filter(xn=>xn!==qt),qt.carrier=null),qt.isPedestrian)qt.state="SLEIGH_ANNIHILATED",qt.sleighOnFire=!1,Wt.setColorAt(qt.slot,qt.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0);else{const xn=bs[qt.liftId];if(xn){const Bn=xn.indexOf(qt);Bn!==-1&&xn.splice(Bn,1)}qt.state="ANNIHILATED"}break}}if(!u)return!1;if(Xt.pos.y=e(Xt.pos.x,Xt.pos.z),Lt==="tree"&&Mt>=0?(ce=h==null?void 0:h.onHitTree)==null||ce.call(h,Mt):Lt==="pole"&&vt?(ye=h==null?void 0:h.onHitPole)==null||ye.call(h,vt.x,vt.z):Lt==="house"&&g>=0&&Xt.sleighSpeed>=5&&(kt.add(g),(Pe=h==null?void 0:h.onHitHut)==null||Pe.call(h,g),dn(Ot[g],Xt,ee,tt)),Xt.sleighSpeed>=5){if(Dr=Eh,fc.copy(Xt.pos),dc.length=0,pc.length=0,gn){n(Xt.pos.x,Xt.pos.z,tn),zt.setFromUnitVectors(No,tn),ie.setFromAxisAngle(No,Math.random()*Math.PI*2),fi.copy(zt).multiply(ie),yn.set(Xt.pos.x,Xt.pos.y+.03,Xt.pos.z);const qt=1.9+Math.random()*.7;Cn.set(qt,1,qt),Xn.compose(yn,fi,Cn),gn.setMatrixAt($f%si,Xn),gn.instanceMatrix.needsUpdate=!0,$f++,Cn.set(1,1,1)}Ve&&pn&&(n(Xt.pos.x,Xt.pos.z,tn),zt.setFromUnitVectors(No,tn),Ve.position.set(Xt.pos.x,Xt.pos.y+.08,Xt.pos.z),Ve.quaternion.copy(zt),Ve.scale.set(.3,.3,.3),Ve.visible=!0,pn.position.set(Xt.pos.x,Xt.pos.y+.25,Xt.pos.z),pn.scale.setScalar(.5),pn.visible=!0);const Ie=Ce;for(let qt=0;qt<Ie;qt++){const Ue=qt/Ie*Math.PI*2+(Math.random()-.5)*.55,Re=qt%3===0,Ye=Re?.8+Math.random()*2.4:2.2+Math.random()*4.8,_n=Re?4.5+Math.random()*4.2:2+Math.random()*3.8;dc.push({x:Xt.pos.x,y:Xt.pos.y+.14,z:Xt.pos.z,vx:Math.cos(Ue)*Ye+Xt.sleighVx*.18,vy:_n,vz:Math.sin(Ue)*Ye+Xt.sleighVz*.18,rx:Math.random()*6,ry:Math.random()*6,scale:1.3+Math.random()*2.1}),Se&&Se.setColorAt(qt,qt%4===0?new Ut(7.2,.45,.06):qt%2===0?new Ut(5.8,.12,.04):new Ut(4.5,.85,.08))}Se&&Se.instanceColor&&(Se.instanceColor.needsUpdate=!0,Th=!0);for(let qt=0;qt<pi;qt++){const Ue=qt<10,Re=Math.random()*Math.PI*2,Ye=Ue?.15+Math.random()*.45:.75+Math.random()*1.95;pc.push({x:Xt.pos.x+Math.cos(Re)*Ye*.25,y:Xt.pos.y+(Ue?.15:.45),z:Xt.pos.z+Math.sin(Re)*Ye*.25,vx:Math.cos(Re)*Ye*(Ue?.4:1.05),vy:Ue?1.5+Math.random()*1.9:2.1+Math.random()*1.8,vz:Math.sin(Re)*Ye*(Ue?.4:1.05),baseScale:Ue?1.1+Math.random()*.9:1.7+Math.random()*1.7,seed:Math.random()*6.28,heatBias:Ue?.65:Math.random()*.55})}if(ri(Xt,.42,He,yt,8.5),a&&Xt.pos.distanceToSquared(yt)<22500)for(let qt=0;qt<20;qt++){const Ue=qt/20*Math.PI*2+(Math.random()-.5)*.2,Re=1.2+Math.random()*1.8;a.emit(Xt.pos.x+Math.cos(Ue)*.25,Xt.pos.y+.12,Xt.pos.z+Math.sin(Ue)*.25,Math.cos(Ue)*Re,.35+Math.random()*.95,Math.sin(Ue)*Re,.24+Math.random()*.16,1.4+Math.random()*.8,.9,He)}return Xt.sleighOnFire=!1,Xt.sleighVx=0,Xt.sleighVz=0,Xt.sleighSpeed=0,Xt.state="SLEIGH_ANNIHILATED",Wt.setColorAt(Xt.slot,Xt.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0),!0}const Et=Xt.sleighVx*ee+Xt.sleighVz*tt;return Et<0&&(Xt.sleighVx-=1.45*Et*ee,Xt.sleighVz-=1.45*Et*tt),Xt.sleighVx*=.62,Xt.sleighVz*=.62,Xt.sleighSpeed=Math.hypot(Xt.sleighVx,Xt.sleighVz),ri(Xt,.08,He,yt,Math.max(.8,Xt.sleighSpeed*2)),Xt.sleighSpeed>=.45&&Xt.state!=="SLEIGH_STOP"&&(Xt.state="SLEIGH_STOP",Xt.sleighFalling=!0,Xt.stateTimer=2.15,Xt.fallLieAngle=0,Xt.roll=0),!0};let ge=0;Jf=(Xt,He)=>{const yt=mo.filter(ee=>ee.isSummonedExpSleigher);if(yt.length===0)return-1;let u=yt.find(ee=>ee.state==="SLEIGH_IDLE")||yt.find(ee=>ee.state==="SLEIGH_VANISHED"||ee.state==="SLEIGH_ANNIHILATED");u||(u=yt[ge%yt.length],ge++);const Lt=e(Xt,He);n(Xt,He,tn);const Mt=Math.hypot(tn.x,tn.z),g=Mt>.04?tn.x/Mt:.69,vt=Mt>.04?tn.z/Mt:-.73;return u.sleighTopX=Xt,u.sleighTopZ=He,u.pos.set(Xt,Lt,He),u.sleighDirX=g,u.sleighDirZ=vt,u.yaw=Math.atan2(g,vt),u.sleighVx=0,u.sleighVz=0,u.sleighSpeed=0,u.sleighTravelDist=0,u.sleighOnFire=!1,u.sleighFalling=!1,u.roll=0,u.fallLieAngle=0,u.state="SLEIGH_MOUNT",u.stateTimer=.5,Wt.setColorAt(u.slot,u.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0),u.id},td=Xt=>{const He=Na[Xt];!He||!He.isTempSleigher||He.state==="SLEIGH_IDLE"||He.state==="SLEIGH_VANISHED"||He.state==="SLEIGH_ANNIHILATED"||(Ch.push(He),He.sleighOnFire=!1,He.sleighVx=0,He.sleighVz=0,He.sleighSpeed=0,He.state="SLEIGH_VANISHED",Wt.setColorAt(He.slot,He.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0))}}let Rl=0;new S(.8,1,.8);const Ba=new S,Oa=new Zi,zr=new no;function Vm(M){Rl=he.clamp(((M||0)-1.25)/1.25,0,1),hi.value=Rl;const et=Qi!=="summer"&&Rl>.05;Wn.visible=et,ni.visible=et}function Gm(M=null,et=-1){if(!oe)return;let Bt=!1;for(let pt=0;pt<wn.length;pt++){const Ct=wn[pt],re=(Ct.baseU+oe.phase)%1;re<Ct.prevU&&(Ct.side=Ct.side==="up"?"down":"up"),Ct.prevU=re;const Nt=Ct.side==="up"?oe.upCable:oe.downCable;if(x(Nt,re,Sn,ui),Ct.pos.set(Sn.x,Sn.y-.688,Sn.z),!(Ct.id===et||!M||M.isInForestView(Sn,2.5))){Ct.wasVisible&&(ln.setMatrixAt(Ct.slot,In),Ct.wasVisible=!1,Bt=!0),M&&M.stats.skiersCulled++;continue}Ct.wasVisible=!0,M&&M.stats.skiersVisible++,Ct.yaw=Math.atan2(ui.x,ui.z),zi.set(0,Ct.yaw,0,"YXZ"),fi.setFromEuler(zi),Xn.compose(Ct.pos,fi,Cn),ln.setMatrixAt(Ct.slot,Xn),Bt=!0}Bt&&(ln.instanceMatrix.needsUpdate=!0)}function Hm(M){Qi=M==="summer"?"summer":"winter";const et=Qi==="summer";if(qi.visible=!et,Bi.visible=!et,ei.visible=!et,B.visible=!et,ot.visible=!et,mt.visible=!et,It.visible=!et,dt.visible=!et,we.visible=!et,Te.visible=!et,Wt.visible=!et,Ge.visible=!et,Se&&(Se.visible=!et),ze&&(ze.visible=!et),Oe&&(Oe.visible=!et),Wn.visible=!et&&Rl>.05,ni.visible=!et&&Rl>.05,ln.visible=et,et&&oe)for(let Bt=0;Bt<wn.length;Bt++)wn[Bt].wasVisible=!1,wn[Bt].prevU=(wn[Bt].baseU+oe.phase)%1;else{for(let Bt=0;Bt<Ds.length;Bt++)Ds[Bt].wasVisible=!1;for(let Bt=0;Bt<mo.length;Bt++)mo[Bt].wasVisible=!1}}function Wm(M,et=0,Bt=null,pt=null,Ct=-1){var Xt,He;if(Qi==="summer"){Gm(pt,Ct);return}Ia.update(Ds,Bt,M);let re=!1,Nt=!1,Pt=!1,Ot=!1,kt=!1,Kt=!1,Jt=!1,Ae=!1,pe=!1,_e=!1;const Be=(yt,u)=>{if(yt.isGhost){yt.isSnowboarder?(It.setMatrixAt(yt.gearSlot,u),Jt=!0):(mt.setMatrixAt(yt.gearSlot,u),Kt=!0);return}yt.isSnowboarder?(Bi.setMatrixAt(yt.gearSlot,u),Nt=!0):(qi.setMatrixAt(yt.gearSlot,u),re=!0)},ke=(yt,u,Lt,Mt=0)=>{if(yt.isGhost){yt.role==="snb"?(Te.setMatrixAt(yt.modelSlot,u),_e=!0):yt.role==="aero"?(we.setMatrixAt(yt.modelSlot,u),pe=!0):(dt.setMatrixAt(yt.modelSlot,u),Ae=!0);return}const g=Lt>0?Lt:-Mt,vt=yt.modelSlot*4;yt.role==="snb"?(ot.setMatrixAt(yt.modelSlot,u),Ii[vt]=yt.propelPhase,Ii[vt+1]=yt.propelAmp,Ii[vt+2]=1,Ii[vt+3]=g,kt=!0):yt.role==="aero"?(B.setMatrixAt(yt.modelSlot,u),oo[vt]=yt.propelPhase,oo[vt+1]=yt.propelAmp,oo[vt+2]=0,oo[vt+3]=g,Ot=!0):(ei.setMatrixAt(yt.modelSlot,u),Gs[vt]=yt.propelPhase,Gs[vt+1]=yt.propelAmp,Gs[vt+2]=0,Gs[vt+3]=g,Pt=!0)},dn=yt=>{Be(yt,In),ke(yt,In,0,0)};for(const yt of d)for(const u of yt.carriers)u.isOccupied=!1,u.isGuiding=!1;function ge(yt,u,{fromStop:Lt=!1}={}){yt.carrier=null,yt.state="SKIING",yt.route=Ci(yt.isGhost?4:u.id,yt.isSnowboarder,yt.isGhost),yt.centerDecided=!1,yt.dist=0,yt.segIdx=0,yt.slalomPhase=Math.random()*Math.PI*2,yt.carvePhase=Math.random()*Math.PI*2,yt.carveEffort=0,yt.pauseCooldown=10+Math.random()*20,yt.squatAmt=0,yt.standUpTimer=0,yt.fallLieAngle=0,yt.hasLastTrail=!1,yt.hasLastGrade=!1,Ki(yt),yt.moveYaw=yt.yaw,yt.posInitialized=!0,yt.resumeBlend=.9,Lt?(yt.curSpeed=yt.desiredSpeed*.24,yt.accelStart=.18,yt.accelDuration=1.6,yt.accelTimer=1.6):(yt.curSpeed=yt.desiredSpeed*.55,yt.accelStart=.45,yt.accelDuration=1.4,yt.accelTimer=1)}for(const yt of d){if(!yt.active)continue;const u=bs[yt.id],Lt=Wo[yt.id],Mt=yt.midCableU;if(!(u.length===0&&Lt.length===0))for(const g of yt.carriers){if(g.isBroken||g.side!=="up"||g.riders.length>0||g.guideRider)continue;const vt=p(yt,g,Sn,ui),ee=Math.min(.08,(yt.isChair?.85:yt.isBabyLift?.35:.28)/Math.max(1,yt.upCable.totalLen));if(u.length>0&&(yt.isChair?vt<.045:vt>=yt.boardU&&vt<=yt.boardU+ee)){if(yt.isChair){const tt=u.shift();tt.state="RIDING",tt.liftId=yt.id,tt.carrier=g,tt.slotOffset=0,tt.posInitialized=!1,tt.hasLastTrail=!1,tt.queueSnap=!1,g.riders.push(tt)}else if(yt.isBabyLift){const tt=u[0];Gi(yt,k,yn);const Zt=Math.hypot(tt.pos.x-yn.x,tt.pos.z-yn.z);if(tt.queueSnap||Zt<.12){const le=u.shift();le.state="RIDING",le.liftId=yt.id,le.carrier=g,le.slotOffset=k,le.posInitialized=!1,le.hasLastTrail=!1,le.queueSnap=!1,g.riders.push(le)}}else if(Kn(yt,u),yt.tbarBatch.riders.length>0){const tt=yt.tbarBatch.riders[0];Gi(yt,yt.tbarBatch.slots[0],yn);const Zt=Math.hypot(tt.pos.x-yn.x,tt.pos.z-yn.z);if(tt.queueSnap||Zt<.12){let Et=1;if(yt.tbarBatch.riders.length===2&&u.length>=2){const ce=yt.tbarBatch.riders[1];Gi(yt,yt.tbarBatch.slots[1],yn);const ye=Math.hypot(ce.pos.x-yn.x,ce.pos.z-yn.z),Pe=ce.queueSnap||ye<.16;if(!Pe&&vt<yt.boardU+ee*.78)continue;Pe&&(Et=2)}for(let ce=0;ce<Et&&u.length>0;ce++){const ye=u.shift();ye.state="RIDING",ye.liftId=yt.id,ye.carrier=g,ye.slotOffset=yt.tbarBatch.slots[ce],ye.posInitialized=!1,ye.hasLastTrail=!1,ye.queueSnap=!1,g.riders.push(ye)}g.curLagU=0,g.anim=null,yt.tbarBatch.riders.length=0,yt.tbarBatch.slots.length=0,yt.tbarBatch.soloLocked=!1,Kn(yt,u)}}}else if(Lt.length>0&&Mt>0&&vt>=Mt-6e-4&&vt<=Mt+.0011){const tt=Lt[0];di(yt,0,yn);const Zt=Math.hypot(tt.pos.x-yn.x,tt.pos.z-yn.z);if(tt.queueSnap||Zt<.25){const le=Lt.shift();le.state="RIDING",le.liftId=yt.id,le.carrier=g,le.slotOffset=0,le.posInitialized=!1,le.hasLastTrail=!1,le.queueSnap=!1,g.riders.push(le)}}if(u.length===0&&Lt.length===0)break}}for(const yt of d){if(!yt.active||yt.isChair||!yt.isClosedLoop)continue;const u=yt.upCable.totalLen,Lt=u-yt.disembarkOffsetU;for(const Mt of yt.carriers){if(Mt.riders.length===0)continue;if(p(yt,Mt,Sn,ui),yt.isBabyLift){if(Mt.riderS=Mt.loopS,Mt.side!=="up"||Mt.loopS>=Lt){const Zt=Math.hypot(ui.x,ui.z)||1,le=ui.x/Zt,Et=ui.z/Zt,ce=-Et,ye=le,Pe=Math.atan2(le,Et);for(let Ie=0;Ie<Mt.riders.length;Ie++){const qt=Mt.riders[Ie];if(!qt.wasVisible||!qt.posInitialized){const Ue=Sn.x+ce*k+le*.035,Re=Sn.z+ye*k+Et*.035;qt.pos.set(Ue,e(Ue,Re)+.01,Re),qt.yaw=Pe,qt.bodyYaw=Pe}ge(qt,yt),qt.curSpeed=qt.desiredSpeed*.65}Mt.riders.length=0}continue}const g=Mt.side==="up"||Mt.side==="top_turn"?Mt.loopS:u+yt.topArcLen,vt=ss(yt.boardU,yt.boardU+.032,g/Math.max(1e-4,u));let ee=G;for(let Zt=0;Zt<2;Zt++){v(yt.upCable,Math.max(0,g-ee),ki,Vi);const le=Math.hypot(Vi.x,Vi.z)||1,Et=ki.x-Vi.x/le*.055,ce=ki.z-Vi.z/le*.055,ye=e(Et,ce)+.19,Pe=Sn.y-ye,Ie=Math.hypot(Sn.x-Et,Sn.z-ce);if(Pe>Ie*X){const qt=Math.max(.25,le-Math.max(0,Vi.y)/X);ee=Math.min(Y,ee+(Pe/X-Ie)/qt)}}ee*=vt,Mt.curLagU+=(ee-Mt.curLagU)*Math.min(1,M*5);const tt=Math.max(0,Math.min(u,g-Mt.curLagU));if(Mt.riderS=tt,tt>=Lt||Mt.side==="down"||Mt.side==="bot_turn"){v(yt.upCable,Math.min(tt,Lt),ki,Vi);const Zt=Math.hypot(Vi.x,Vi.z)||1,le=Vi.x/Zt,Et=Vi.z/Zt,ce=-Et,ye=le,Pe=Math.atan2(le,Et);for(let Re=0;Re<Mt.riders.length;Re++){const Ye=Mt.riders[Re];if(!Ye.wasVisible||!Ye.posInitialized){const _n=ki.x+ce*Ye.slotOffset,xn=ki.z+ye*Ye.slotOffset;Ye.pos.set(_n,e(_n,xn)+.016,xn),Ye.yaw=Pe,Ye.bodyYaw=Pe}}const Ie=ki.x-le*.055,qt=ki.z-Et*.055,Ue=e(Ie,qt);if(yn.set(Ie,Ue+.19,qt),yt.rampStartOffsetU>0){for(let Re=0;Re<Mt.riders.length;Re++)ge(Mt.riders[Re],yt);Mt.riders.length=0,_(yt,Mt,yn,Pe)}else{let Re=Mt.riders[0];if(Mt.riders.length>1){const mi=Mt.riders[0],gi=Mt.riders[1];Re=yt.isReversed?gi.slotOffset>mi.slotOffset?gi:mi:gi.slotOffset<mi.slotOffset?gi:mi}for(let mi=0;mi<Mt.riders.length;mi++){const gi=Mt.riders[mi];gi!==Re&&ge(gi,yt)}Re.state="EXIT_GUIDE",Re.carrier=Mt,Re.exitTimer=0,Re.exitSeenReturn=Mt.side==="down",Re.hasLastTrail=!1;const _n=-(yt.isReversed?-1:1)*(yt.crossHalf+.04),xn=ki.x+ce*_n,Bn=ki.z+ye*_n;Re.exitHoldPos.set(xn,e(xn,Bn)+.016,Bn),Mt.guideRider=Re,Mt.riders.length=0}}}}Jo.update(M);for(let yt=0;yt<Ds.length;yt++){const u=Ds[yt];if(u.state==="ANNIHILATED"){u.wasVisible&&(dn(u),u.wasVisible=!1);continue}u.state!=="SKIING"&&wf(u,M);const Lt=u.id===Ct;let Mt=!0,g=0,vt=u.yaw,ee=0;if(u.state==="QUEUE"){const tt=d[u.liftId],Zt=bs[u.liftId];tt.isBabyLift||Kn(tt,Zt);const le=Math.max(0,Zt.indexOf(u)),Et=tt.upCable.samples[0];oi.subVectors(tt.upCable.samples[1],Et).normalize(),Di.set(-oi.z,0,oi.x).normalize();let ce=Math.atan2(oi.x,oi.z);const ye=tt.isChair||tt.isBabyLift?-1:tt.tbarBatch.riders.indexOf(u);if(tt.isChair)yn.copy(Et).addScaledVector(oi,-.35-le*.22).addScaledVector(Di,le%2===0?-.07:.07);else if(tt.isBabyLift)if(le===0)yn.copy(Et).addScaledVector(oi,tt.boardOffsetU).addScaledVector(Di,k);else{const Ue=tt.boardOffsetU-.08-(le-1)*.16,Re=.38+(le-1)*.22;yn.copy(Et).addScaledVector(oi,Ue).addScaledVector(Di,Re),ce=Math.atan2(oi.x*.75-Di.x*.66,oi.z*.75-Di.z*.66)}else if(ye>=0)yn.copy(Et).addScaledVector(oi,tt.boardOffsetU).addScaledVector(Di,tt.tbarBatch.slots[ye]);else{const Ue=Math.max(0,le-tt.tbarBatch.riders.length);if(tt.id===3){const Re=Math.floor(Ue/2),Ye=Ue%2,_n=tt.boardOffsetU+.33+Re*.3,xn=.44+Re*.055+(Ye===0?-.1:.1);yn.copy(Et).addScaledVector(oi,_n).addScaledVector(Di,xn),ce=Re===0?Math.atan2(-oi.x*.62-Di.x*.78,-oi.z*.62-Di.z*.78):Math.atan2(-oi.x*.96-Di.x*.28,-oi.z*.96-Di.z*.28)}else if(tt.id===2){const Re=Math.floor(Ue/2),Ye=Ue%2,_n=-(.78+Re*.34),xn=tt.boardOffsetU+.08+Re*.09+(Ye===0?.13:-.13);yn.copy(Et).addScaledVector(oi,xn).addScaledVector(Di,_n),ce=Re===0?Math.atan2(oi.x*.55+Di.x*.84,oi.z*.55+Di.z*.84):Math.atan2(oi.x*.22+Di.x*.97,oi.z*.22+Di.z*.97)}else if(tt.id===8){const Re=oi.x*.68+Di.x*.73,Ye=oi.z*.68+Di.z*.73,_n=Math.hypot(Re,Ye)||1,xn=Re/_n,Bn=Ye/_n,mi=-Bn,gi=xn,Hi=Math.floor(Ue/2),As=Ue%2===0?.16:-.16,Fs=.5+Hi*.36;yn.copy(Et).addScaledVector(oi,tt.boardOffsetU),yn.x+=-xn*Fs+mi*As,yn.z+=-Bn*Fs+gi*As,ce=Math.atan2(xn,Bn)}else{const Re=tt.id===5,Ye=Re?-1:1,_n=Re?.68:.52,xn=Math.floor(Ue/2),Bn=Ue%2,mi=Ye*(_n+xn*.24),gi=tt.boardOffsetU+(Bn===0?.09:-.09)-xn*.025;yn.copy(Et).addScaledVector(oi,gi).addScaledVector(Di,mi),ce=Math.atan2(oi.x*.88-Ye*Di.x*.48,oi.z*.88-Ye*Di.z*.48)}}const Pe=yn.x-u.pos.x,Ie=yn.z-u.pos.z,qt=Math.hypot(Pe,Ie);if(u.queueSnap)u.pos.copy(yn),u.yaw=ce,u.queueSnap=!1;else if(tt.isChair)if(qt<.012)u.pos.copy(yn),u.yaw=ce;else{const Ue=Math.min(1,M*6);u.pos.lerp(yn,Ue),u.yaw=ws(u.yaw,ce,Ue)}else if(qt>.035){const Re=tt.isBabyLift?.65:ye>=0?tt.id===8?1.65:1.45:tt.id===8?1.45:1.15,Ye=Math.min(qt,M*Re);u.pos.x+=Pe/qt*Ye,u.pos.z+=Ie/qt*Ye,ia(u.pos);const _n=Math.atan2(Pe,Ie);u.yaw=ws(u.yaw,_n,Math.min(1,M*14))}else u.pos.x=yn.x,u.pos.z=yn.z,u.yaw=ws(u.yaw,ce,Math.min(1,M*16));if(u.bodyYaw=u.yaw,u.roll=0,u.hasLastTrail=!1,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2),Mt){hn(u.pos.x,u.pos.z,u.yaw),u.pos.y=Xe.y-(1-u.scale)*.01,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll;const Ue=tt.midStation;if(Ue!=null&&Ue.platform_pos){const[Re,,Ye]=Ue.platform_pos,_n=Ue.platform_width_u||1,xn=Ue.platform_depth_u||.72,Bn=Ue.platform_yaw??.29,mi=u.pos.x-Re,gi=u.pos.z-Ye,Hi=Math.cos(Bn),_s=Math.sin(Bn),As=mi*Hi-gi*_s,Fs=mi*_s+gi*Hi;if(Math.abs(As)<=_n*.5+.04&&Math.abs(Fs)<=xn*.5+.04){const sa=e(Re,Ye)+.14;sa+.012>u.pos.y&&(u.pos.y=sa+.012,u.skiPitch=0,u.terrainRoll=0)}}}}else if(u.state==="QUEUE_MID"){const tt=d[u.liftId],Zt=Math.max(0,Wo[u.liftId].indexOf(u)),le=di(tt,Zt,yn);if(u.queueSnap||u.pos.distanceToSquared(yn)<1e-4)u.pos.copy(yn),u.yaw=le,u.queueSnap=!1;else{const Et=Math.min(1,M*4.5);u.pos.lerp(yn,Et),u.yaw=ws(u.yaw,le,Et)}if(u.bodyYaw=u.yaw,u.roll=0,u.hasLastTrail=!1,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2),Mt){hn(u.pos.x,u.pos.z,u.yaw),u.pos.y=Xe.y,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll;const Et=tt.midStation;if(Et!=null&&Et.platform_pos){const[ce,,ye]=Et.platform_pos,Pe=Et.platform_width_u||1,Ie=Et.platform_depth_u||.72,qt=Et.platform_yaw??.29,Ue=u.pos.x-ce,Re=u.pos.z-ye,Ye=Math.cos(qt),_n=Math.sin(qt),xn=Ue*Ye-Re*_n,Bn=Ue*_n+Re*Ye;if(Math.abs(xn)<=Pe*.5+.04&&Math.abs(Bn)<=Ie*.5+.04){const mi=e(ce,ye)+.14;mi+.012>u.pos.y&&(u.pos.y=mi+.012,u.skiPitch=0,u.terrainRoll=0)}}}}else if(u.state==="RIDING"){const tt=d[u.liftId],Zt=u.carrier;if(!Zt){ge(u,tt);continue}if(tt.isChair)if(p(tt,Zt,Sn,ui)>tt.disembarkU)Zt.riders=Zt.riders.filter(Et=>Et!==u),u.carrier=null,u.state="SKIING",u.route=Ci(u.isGhost?4:tt.id,u.isSnowboarder,u.isGhost),u.centerDecided=!1,u.dist=0,u.segIdx=0,u.slalomPhase=Math.random()*Math.PI*2,u.carvePhase=Math.random()*Math.PI*2,u.carveEffort=0,u.curSpeed=u.desiredSpeed*.25,u.pauseCooldown=10+Math.random()*20,u.squatAmt=0,u.standUpTimer=0,u.fallLieAngle=0,u.hasLastTrail=!1,u.hasLastGrade=!1,Ki(u),u.pos.set(Sn.x,e(Sn.x,Sn.z),Sn.z),u.moveYaw=Math.atan2(ui.x,ui.z),u.yaw=u.moveYaw,u.bodyYaw=u.moveYaw,u.posInitialized=!0,u.accelStart=.25,u.accelDuration=1.8,u.accelTimer=1.8,u.resumeBlend=.85,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2);else if(Mt=Lt||!pt||pt.isInForestView(Sn,2.5),!Mt)u.pos.copy(Sn),u.hasLastTrail=!1;else{ee=1;const Et=Math.atan2(ui.x,ui.z),ce=Math.sin(Et),ye=Math.cos(Et);u.yaw=Et,u.bodyYaw=Et,vt=u.isSnowboarder?Et+Math.PI*.47:Et,u.skiPitch=u.isSnowboarder?.05:.18,u.terrainRoll=u.isSnowboarder?.22:0,u.roll=0,u.pos.set(Sn.x+ce*.072,Sn.y-.635,Sn.z+ye*.072),Al.set(Sn.x,Sn.y-.688,Sn.z),u.hasLastTrail=!1}else if(tt.isBabyLift)if(p(tt,Zt,Sn,ui),Mt=Lt||!pt||pt.isInVisualView(Sn,1.8),!Mt)u.pos.copy(Sn),u.hasLastTrail=!1;else{const le=Math.hypot(ui.x,ui.z)||1,Et=ui.x/le,ce=ui.z/le,ye=-ce,Pe=Et,Ie=Sn.x+ye*k+Et*.035,qt=Sn.z+Pe*k+ce*.035;u.yaw=Math.atan2(Et,ce),u.bodyYaw=u.yaw,hn(Ie,qt,u.yaw),u.pos.set(Ie,Xe.y-(1-u.scale)*.01,qt),u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll,u.roll=0,Zt.isOccupied||(Zt.barPos.set(Ie-Et*.035,u.pos.y+.16*u.scale,qt-ce*.035),Zt.barYaw=u.yaw,Zt.isOccupied=!0)}else if(v(tt.upCable,Zt.riderS,ki,Vi),Mt=Lt||!pt||pt.isInVisualView(ki,1.8),!Mt)u.pos.copy(ki),u.hasLastTrail=!1;else{const le=Math.hypot(Vi.x,Vi.z)||1,Et=Vi.x/le,ce=Vi.z/le,ye=-ce,Pe=Et,Ie=ki.x+ye*u.slotOffset,qt=ki.z+Pe*u.slotOffset;if(u.yaw=Math.atan2(Et,ce),u.bodyYaw=u.yaw,hn(Ie,qt,u.yaw),u.pos.set(Ie,Xe.y,qt),u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll,u.roll=0,!Zt.isOccupied){const Ue=ki.x-Et*.055,Re=ki.z-ce*.055,Ye=e(Ue,Re);Zt.barPos.set(Ue,Ye+.19,Re),Zt.barYaw=u.yaw,Zt.isOccupied=!0}}}else if(u.state==="EXIT_GUIDE"){const tt=d[u.liftId],Zt=u.carrier;if(!tt||!tt.active||!Zt||Zt.guideRider!==u){ge(u,tt||d[1],{fromStop:!0});continue}u.exitTimer+=M,p(tt,Zt,Sn,ui);const le=Math.min(1,M*3.8);u.pos.x+=(u.exitHoldPos.x-u.pos.x)*le,u.pos.z+=(u.exitHoldPos.z-u.pos.z)*le,Zt.side==="down"&&(u.exitSeenReturn=!0);const Et=Zt.side==="down"?Zt.segU*tt.downCable.totalLen:0,ce=Math.atan2(Sn.x-u.pos.x,Sn.z-u.pos.z);u.yaw=ws(u.yaw,ce,Math.min(1,M*4.5)),u.bodyYaw=ws(u.bodyYaw,ce,Math.min(1,M*7)),u.hasLastTrail=!1,Mt=Lt||!pt||pt.isInVisualView(Sn,2.2),Mt?(hn(u.pos.x,u.pos.z,u.yaw),u.pos.y=Xe.y,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll,u.roll=0):u.pos.y=e(u.pos.x,u.pos.z)+.016;const ye=Zt.side==="down"?Math.min(1,Et/Math.max(.2,tt.disembarkOffsetU)):0,Pe=u.pos.x+Math.sin(u.bodyYaw)*.085,Ie=u.pos.z+Math.cos(u.bodyYaw)*.085,qt=u.pos.y+.23+ye*.06,Ue=Sn.x-Pe,Re=Sn.y-qt,Ye=Sn.z-Ie,_n=Math.max(.15,Math.hypot(Ue,Re,Ye)),xn=Ue/_n,Bn=Re/_n,mi=Ye/_n,gi=Pe-xn*.14,Hi=Ie-mi*.14,_s=Math.max(qt-Bn*.14,e(gi,Hi)+.05);if(Zt.barPos.set(gi,_s,Hi),Zt.barYaw=Math.atan2(Ue,Ye),Zt.isOccupied=!0,Zt.isGuiding=!0,Zt.side==="down"&&Et>=tt.disembarkOffsetU-.18||u.exitSeenReturn&&Zt.side!=="down"||Zt.side==="bot_turn"||u.exitTimer>6){f(Zt,Zt.barPos,Zt.barYaw),Zt.guideRider=null,Zt.isOccupied=!1,Zt.isGuiding=!1,ge(u,tt,{fromStop:!0});continue}}else if(u.state==="BRAKING"){const tt=u.route,Zt=.7;u.stateTimer-=M;const le=Math.max(0,Math.min(1,1-u.stateTimer/Zt)),Et=ss(0,1,le),ce=Math.max(.55,u.curSpeed)*.48*(1-Et);u.pos.x+=Math.sin(u.moveYaw)*ce*M,u.pos.z+=Math.cos(u.moveYaw)*ce*M;const ye=Ia.pushX[yt],Pe=Ia.pushZ[yt];(ye!==0||Pe!==0)&&(u.pos.x+=ye,u.pos.z+=Pe,ia(u.pos)),Lr(tt,u.pos.x,u.pos.z,u.segIdx,Ts),u.segIdx=Ts.segIdx,u.dist=Math.min(tt.totalLen-.5,Math.max(u.dist,Ts.dist));const Ie=u.pos.x,qt=u.pos.z;Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2);const Ue=Mt||!pt||pt.isInTrailView(u.pos,1.5);if(Mt||Ue){u.yaw=ws(u.brakeStartYaw,u.brakeTargetYaw,Et),u.bodyYaw=u.yaw;const Re=Math.sign(Os(u.brakeTargetYaw-u.brakeStartYaw))||1;if(u.roll=-Re*.34*Math.sin(le*Math.PI),Mt){hn(Ie,qt,u.yaw),u.pos.y=Xe.y,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll,ai(u,u.isSnowboarder?.18:.14,.78,et,u.moveYaw),n(Ie,qt,tn);const Ye=Math.hypot(tn.x,tn.z);let _n=.85;if(Ye>.04){const xn=tn.x/Ye,Bn=tn.z/Ye;_n=Math.abs(Math.sin(u.yaw)*Bn-Math.cos(u.yaw)*xn)}bi(u,M,et,Bt,Math.max(.55,u.curSpeed)*Math.max(.25,1-Et),_n,.55)}else u.pos.y=e(Ie,qt)+.016,ai(u,u.isSnowboarder?.18:.14,.78,et,u.moveYaw),pt&&pt.stats.skiersTrailOnly++}else u.hasLastTrail=!1;u.stateTimer<=0&&(u.state="RESTING",u.stateTimer=3+Math.random()*2.5,u.yaw=u.brakeTargetYaw,u.bodyYaw=u.yaw,u.roll=0)}else if(u.state==="RESTING")u.stateTimer-=M,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2),Mt&&(hn(u.pos.x,u.pos.z,u.yaw),u.pos.y=Xe.y,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll,u.roll=0,u.bodyYaw=u.yaw+Math.sin(et*1.15+u.slalomPhase)*.18,u.isSnowboarder&&(g=-.045)),u.stateTimer<=0&&(u.state="SKIING",u.posInitialized=!0,u.moveYaw=u.preBrakeMoveYaw,u.resumeBlend=.9,u.accelStart=.12,u.accelDuration=2.6,u.accelTimer=2.6,u.pauseCooldown=28+Math.random()*26,u.hasLastTrail=!1,u.hasLastGrade=!1,u.curSpeed=u.desiredSpeed*.22,u.carveEffort=0);else if(u.state==="FALLING"){const tt=u.route;if(!tt){u.state="SKIING",u.fallPhase="",u.fallLieAngle=0,u.squatAmt=0;continue}if(u.fallPhaseT+=M,n(u.pos.x,u.pos.z,tn),u.fallPhase==="SLIDING"){const Zt=ss(0,.28,u.fallPhaseT);u.fallLieAngle=he.lerp(u.fallStartAngle,u.fallSide*1.48,Zt);const le=2.55;u.fallVx+=tn.x*le*M,u.fallVz+=tn.z*le*M;const Et=Math.hypot(u.fallVx,u.fallVz),ce=u.fallPhaseT>4.2?(u.fallPhaseT-4.2)*1.4:0,ye=(1.38+.34*Et+ce)*M;if(Et<=ye||Et<.04)u.fallVx=0,u.fallVz=0;else{const Fs=(Et-ye)/Et;u.fallVx*=Fs,u.fallVz*=Fs}u.pos.x+=u.fallVx*M,u.pos.z+=u.fallVz*M,Lr(tt,u.pos.x,u.pos.z,u.segIdx,Ts),u.segIdx=Ts.segIdx,u.dist=Math.min(tt.totalLen-1,Math.max(0,Math.max(u.dist,Ts.dist)));const Pe=u.segIdx,Ie=Ts.t,qt=tt.pts[Pe].x+(tt.pts[Pe+1].x-tt.pts[Pe].x)*Ie,Ue=tt.pts[Pe].z+(tt.pts[Pe+1].z-tt.pts[Pe].z)*Ie,Re=tt.rightX[Pe]+(tt.rightX[Pe+1]-tt.rightX[Pe])*Ie,Ye=tt.rightZ[Pe]+(tt.rightZ[Pe+1]-tt.rightZ[Pe])*Ie,_n=tt.leftWidths[Pe]+(tt.leftWidths[Pe+1]-tt.leftWidths[Pe])*Ie,xn=tt.rightWidths[Pe]+(tt.rightWidths[Pe+1]-tt.rightWidths[Pe])*Ie,Bn=(u.pos.x-qt)*Re+(u.pos.z-Ue)*Ye,mi=-(_n+.35),gi=xn+.35;if(Bn<mi||Bn>gi){const sa=he.clamp(Bn,mi,gi)-Bn;u.pos.x+=Re*sa,u.pos.z+=Ye*sa}ia(u.pos);const Hi=Math.hypot(u.fallVx,u.fallVz),_s=ss(.08,.75,Hi);u.yaw=Os(u.yaw+u.fallSpinDir*_s*M),u.bodyYaw=u.yaw,u.pos.y=e(u.pos.x,u.pos.z)+.016-(1-u.scale)*.01,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.4);const As=Mt||!pt||pt.isInTrailView(u.pos,1.5);if(Mt||As){const Fs=Hi>.08?Math.atan2(u.fallVx,u.fallVz):u.yaw;ai(u,.34*u.scale,.85,et,Fs),Mt&&Hi>.08&&ri(u,M,et,Bt,Hi)}else u.hasLastTrail=!1;(Hi<=.05&&u.fallPhaseT>=.4||u.fallPhaseT>=6.5)&&(u.fallVx=0,u.fallVz=0,u.fallLieAngle=u.fallSide*1.48,u.fallPhase="SQUAT_LYING",u.fallPhaseT=0,u.hasLastTrail=!1)}else if(u.fallPhase==="SQUAT_LYING")u.fallVx=0,u.fallVz=0,u.fallLieAngle=u.fallSide*1.48,u.squatAmt=ss(1.65,2.2,u.fallPhaseT),u.pos.y=e(u.pos.x,u.pos.z)+.016-(1-u.scale)*.01,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.4),u.fallPhaseT>=2.2&&(u.squatAmt=1,u.fallPhase="RIGHTING",u.fallPhaseT=0);else{u.fallVx=0,u.fallVz=0,u.squatAmt=1;const Zt=ss(0,.65,u.fallPhaseT);u.fallLieAngle=u.fallSide*1.48*(1-Zt),u.pos.y=e(u.pos.x,u.pos.z)+.016-(1-u.scale)*.01,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.4),u.fallPhaseT>=.65&&(u.state="SKIING",u.fallPhase="",u.fallLieAngle=0,u.squatAmt=1,u.standUpDur=1.15,u.standUpTimer=1.15,u.posInitialized=!0,u.moveYaw=u.yaw,u.curSpeed=u.desiredSpeed*.18,u.accelStart=.2,u.accelDuration=1.6,u.accelTimer=1.6,u.resumeBlend=1.2,u.pauseCooldown=14+Math.random()*18,u.hasLastTrail=!1,u.hasLastGrade=!1)}}else{if(u.standUpTimer>0?(u.standUpTimer=Math.max(0,u.standUpTimer-M),u.squatAmt=ss(0,1,u.standUpTimer/Math.max(.01,u.standUpDur))):u.squatAmt=0,lt&&Z&&((Xt=u.route)!=null&&Xt.isCenterBound)&&!u.centerDecided&&u.dist>=u.route.centerDecisionDist){u.centerDecided=!0;const ii=bs[1].length,Ms=bs[8].length,vo=Ms<ii?u.route.centerRoute2:ii<Ms||Math.random()<.5?u.route.centerRoute1:u.route.centerRoute2;vo&&vo!==u.route&&(u.route=vo)}const tt=u.route;if(!u.posInitialized){const ii=ma(tt,u.dist,$i,Es,na,bl),Ms=El(u,tt,u.dist,ii,na,xo).lat;u.curLat=Ms,u.pos.set($i.x+bl.x*Ms,$i.y,$i.z+bl.z*Ms),u.moveYaw=Math.atan2(Es.x,Es.z),u.yaw=u.moveYaw,u.bodyYaw=u.moveYaw,u.segIdx=na.segIdx,u.curSpeed=u.desiredSpeed*.85,u.carveEffort=0,u.hasLastGrade=!1,u.posInitialized=!0}const Zt=tt.pts.length-2;for(;u.segIdx<Zt&&u.dist>=tt.cumLens[u.segIdx+1];)u.segIdx++;const le=Math.max(0,Math.min(Zt,u.segIdx)),Et=Math.max(tt.cumLens[le+1]-tt.cumLens[le],1e-5),ce=Math.max(0,Math.min(1,(u.dist-tt.cumLens[le])/Et)),ye=tt.leftWidths[le]+(tt.leftWidths[le+1]-tt.leftWidths[le])*ce,Pe=tt.rightWidths[le]+(tt.rightWidths[le+1]-tt.rightWidths[le])*ce,Ie=.5*(ye+Pe),qt=tt.pts[le].x+(tt.pts[le+1].x-tt.pts[le].x)*ce,Ue=tt.pts[le].y+(tt.pts[le+1].y-tt.pts[le].y)*ce,Re=tt.pts[le].z+(tt.pts[le+1].z-tt.pts[le].z)*ce,Ye=tt.rightX[le]+(tt.rightX[le+1]-tt.rightX[le])*ce,_n=tt.rightZ[le]+(tt.rightZ[le+1]-tt.rightZ[le])*ce,xn=(u.pos.x-qt)*Ye+(u.pos.z-Re)*_n,Bn=tt.to_lift===8&&tt.centerDecisionDist!=null&&u.dist>=tt.centerDecisionDist-.5,mi=Math.min(1,u.dist/3.2),gi=Math.min(1,(tt.totalLen-u.dist)/5.5),Hi=Bn?0:ss(.26,.72,Ie)*mi*gi,_s=Bn?.55:Ie<.28||tt.totalLen-u.dist<4.5?.85:Math.min(3.1,1.45+Ie*.38+u.turnHold*.18),As=Math.min(tt.totalLen,u.dist+_s),Fs=ma(tt,As,pa,co,Qs,$s,u.segIdx),sa=Math.min(ye,Qs.leftW),Km=Math.min(Pe,Qs.rightW),Rh=El(u,tt,As,Fs,Qs,xo);let Ll=Rh.lat;u.avoidLiftTrack&&As>2.8&&tt.totalLen-As>2.8&&Ie>.35&&(Ll=Tl(pa.x,pa.z,$s.x,$s.z,Ll,Rh.maxLeft,Rh.maxRight)),u.curLat=Ll;const $m=pa.x+$s.x*Ll,Qm=pa.z+$s.z*Ll,Jm=Math.atan2($m-u.pos.x,Qm-u.pos.z),rd=Math.max(0,-co.y),tg=.45+rd*4.8,eg=Math.max(0,(tg-u.desiredSpeed)/Math.max(.45,u.desiredSpeed)),ng=Math.max(0,(u.curSpeed-u.desiredSpeed*.88)/Math.max(.4,u.desiredSpeed)),ig=u.isAero?.55:1,sg=he.clamp((.12*u.swivelTrait+eg*.78+ng*1.15)*ig,0,1)*Hi;u.carveEffort+=(sg-u.carveEffort)*Math.min(1,M*3.2);const og=Ie<.8?1.35:1,ag=u.turnHold>1.5&&u.curSpeed<u.desiredSpeed*.56?1.65:1,rg=(.7+u.traverseFreq*1.15)*(.72+.55*u.carveEffort)*og*ag;u.carvePhase+=M*rg;let Ur=Math.sin(u.carvePhase);const lg=-Math.max(0,sa-.24),cg=Math.max(0,Km-.24),ld=.58+Math.max(0,1.2-u.turnAgility)*.45,mc=he.clamp((cg-xn)/ld,0,1),gc=he.clamp((xn-lg)/ld,0,1);Ur>.08&&mc<.35?(u.carvePhase+=M*(4.6+3.2*(1-mc)),Ur=Math.sin(u.carvePhase)):Ur<-.08&&gc<.35&&(u.carvePhase+=M*(4.6+3.2*(1-gc)),Ur=Math.sin(u.carvePhase));const cd=Ur*(1+u.turnHold)/(1+u.turnHold*Math.abs(Ur)),hg=cd>=0?mc:gc,Lh=-cd*(u.maxTraverseRad*u.carveEffort)*hg,hd=Math.atan2(co.x,co.z),Ih=Os(Jm-hd),ud=Math.min(1.36,u.maxTraverseRad+.04),ug=he.clamp(Ih+Lh,Math.min(-ud,Ih),Math.max(ud,Ih)),fg=Os(hd+ug),Dh=Os(fg-u.moveYaw),zh=Math.abs(Dh),fd=Ie<.3||u.dist<2.2||tt.totalLen-u.dist<4.5||mc<.15||gc<.15,dd=2.9*u.turnAgility,pd=fd?Math.max(dd,4.2):dd,md=zh>.8?Math.max(pd,5.6):pd,dg=fd?7.5:2.2+4.8*u.turnAgility,Uh=he.clamp(Dh*Math.min(1,M*dg),-md*M,md*M);u.moveYaw=Os(u.moveYaw+Uh);const gd=Math.abs(Uh)/Math.max(M,1e-4),Nh=Math.sin(u.moveYaw),Fh=Math.cos(u.moveYaw);u.pos.y=Ue,Mt=Lt||!pt||pt.isInVisualView(u.pos,1.2);const pg=Mt||!pt||pt.isInTrailView(u.pos,1.5),mg=Math.hypot(co.x,co.z)||1,xd=he.clamp((Nh*co.x+Fh*co.z)/mg,-1,1),xc=u.hasLastGrade?u.lastGrade:co.y,vd=u.hasLastGrade?xc<0?-xc:0:co.y<0?-co.y*Math.max(0,xd):0,vc=Bn?0:xc>0?xc:0,gg=4.4*vd,xg=6.5*vc,_d=1-Math.max(0,xd),vg=((.72+u.skidFactor*1.05)*_d+(.14+u.skidFactor*.95)*Math.min(2.6,gd))*u.curSpeed,_g=(.34+.17*u.curSpeed)*u.curSpeed,Md=vc>.01?u.desiredSpeed*Math.max(.24,1-ss(.01,.2,vc)*.76):u.desiredSpeed*.62*(1-_d*.45),yd=Bn?Math.max(Md,u.desiredSpeed*.9):Md;Lw(u,{dt:M,curSpeed:u.curSpeed,effDownSlope:vd,effUpSlope:vc,out:Co});const wd=u.curSpeed<yd?(yd-u.curSpeed)*(Bn?2.4:1.4):0,Mg=u.propelActive?Bn?Math.max(Co.accel,wd):Co.accel:wd;u.curSpeed=he.clamp(u.curSpeed+(gg+Mg-xg-_g-vg)*M,.2,2.4);const yg=Bn?Math.max(.78,1-ss(.95,1.8,zh)*.22):Math.max(.25,1-ss(.58,1.48,zh)*.75),wg=tt.to_lift===3?Math.floor(Math.max(0,bs[3].length-2)/2):0,Il=tt.to_mid_station?Math.max(tt.totalLen-4.2,tt.totalLen-(Wo[tt.to_lift].length>0?.35+(Wo[tt.to_lift].length-1)*.32:0)):tt.to_lift===3?Math.max(tt.totalLen-4,tt.totalLen-wg*.3):tt.totalLen,Sg=Bn?.84+.16*ss(0,.9,Il-u.dist):.5+.5*ss(0,2.4,Il-u.dist);let Sd=1;if(u.accelTimer>0){u.accelTimer=Math.max(0,u.accelTimer-M);const ii=1-u.accelTimer/Math.max(.01,u.accelDuration);Sd=u.accelStart+(1-u.accelStart)*ss(0,1,ii)}const Dl=u.curSpeed*yg*Sg*Sd*Ia.speedScale[yt];u.lastHalfW=Ie,u.lastMoveSpd=Dl;const bd=Co.microMoveYaw!==0?u.moveYaw+Co.microMoveYaw:u.moveYaw,bg=Co.microMoveYaw!==0?Math.sin(bd):Nh,Eg=Co.microMoveYaw!==0?Math.cos(bd):Fh;u.pos.x+=bg*Dl*M,u.pos.z+=Eg*Dl*M;const Ed=Ia.pushX[yt],Td=Ia.pushZ[yt];if((Ed!==0||Td!==0)&&(u.pos.x+=Ed,u.pos.z+=Td),Lr(tt,u.pos.x,u.pos.z,u.segIdx,Ts),u.segIdx=Ts.segIdx,u.dist=Math.max(u.dist+Dl*M*.1,Math.min(tt.totalLen,Ts.dist)),Ie<.28||xn<-ye||xn>Pe){const ii=u.segIdx,Ms=Ts.t,vo=tt.pts[ii].x+(tt.pts[ii+1].x-tt.pts[ii].x)*Ms,ga=tt.pts[ii].z+(tt.pts[ii+1].z-tt.pts[ii].z)*Ms,cr=tt.rightX[ii]+(tt.rightX[ii+1]-tt.rightX[ii])*Ms,Br=tt.rightZ[ii]+(tt.rightZ[ii+1]-tt.rightZ[ii])*Ms,Oh=tt.leftWidths[ii]+(tt.leftWidths[ii+1]-tt.leftWidths[ii])*Ms,Mc=tt.rightWidths[ii]+(tt.rightWidths[ii+1]-tt.rightWidths[ii])*Ms,zl=u.pos.x-vo,yc=u.pos.z-ga,ka=zl*cr+yc*Br,Or=-(Oh+.02),Dd=Mc+.02;if(ka<Or||ka>Dd){const zd=(he.clamp(ka,Or,Dd)-ka)*Math.min(1,M*10);u.pos.x+=cr*zd,u.pos.z+=Br*zd}}ia(u.pos);const Ad=tt.pts.length-1,_c=tt.pts[Ad],Cd=tt.pts[Ad-1],Pd=_c.x-Cd.x,Rd=_c.z-Cd.z,Tg=Math.hypot(Pd,Rd)||1,Ld=u.pos.x-_c.x,Id=u.pos.z-_c.z,Bh=Math.hypot(Ld,Id),Ag=(Ld*Pd+Id*Rd)/Tg>-.15,Cg=tt.to_lift===7?u.dist>Il-.9&&Bh<.45:!tt.to_mid_station&&tt.to_lift!==3&&tt.to_lift!==8&&u.dist>Il-1.6&&(Bh<.95||Bh<1.8&&Ag);if(u.dist>=Il||Cg){if(u.hasLastTrail=!1,u.hasLastGrade=!1,u.posInitialized=!1,u.squatAmt=0,u.standUpTimer=0,u.fallLieAngle=0,tt.continue_from_lift!=null&&!u.isBaby&&!u.isGhost){const Ms=Ci(tt.continue_from_lift,u.isSnowboarder,!1);if(Ms){u.state="SKIING",u.route=Ms,u.centerDecided=!1,u.dist=0,u.segIdx=0,u.posInitialized=!0,u.resumeBlend=.7,Ki(u),u.curSpeed=Math.max(u.curSpeed,u.desiredSpeed*.45);continue}}if(u.isBaby){u.state="QUEUE",u.liftId=7,u.queueSnap=!1,bs[7].push(u);continue}if(u.isGhost){u.state="QUEUE",u.liftId=4,u.queueSnap=!1,bs[4].push(u),Kn(d[4],bs[4]);continue}if(!u.isSnowboarder&&tt.to_mid_station&&((He=d[tt.to_lift])!=null&&He.midStation)){u.state="QUEUE_MID",u.liftId=tt.to_lift,u.queueSnap=!1,Wo[tt.to_lift].push(u);continue}let ii=tt.to_lift;if(ii===4)ii=ht[yt%ht.length];else if(u.isSnowboarder&&ii===7)ii=xt[yt%xt.length];else if(u.id<Ne&&!u.isSnowboarder){const vo=d[0].carriers.find(ga=>ga.side==="up"&&ga.riders.length===0);if(vo){u.state="RIDING",u.liftId=0,u.carrier=vo,u.slotOffset=0,vo.riders.push(u);continue}}u.state="QUEUE",u.liftId=ii,u.queueSnap=!1,bs[ii].push(u),Kn(d[ii],bs[ii]);continue}const Nr=u.pos.x,Fr=u.pos.z;if(u.resumeBlend>0&&(u.resumeBlend=Math.max(0,u.resumeBlend-M)),Mt||pg){const ii=u.isAero?.22:u.isSnowboarder?.62:.42+u.swivelTrait*.32,Ms=Lh*(.04+u.skidFactor*.85),vo=he.clamp(Dh*ii+Ms,-.65,.65),ga=Os(u.moveYaw+vo+Co.microYaw);u.yaw=ws(u.yaw,ga,Math.min(1,M*10)),u.bodyYaw=u.isSnowboarder?u.yaw:ws(u.moveYaw,u.yaw,.58);const cr=Uh/Math.max(M,1e-4),Br=he.clamp((-cr*.55-Lh*.65)*u.rollGain+Co.microRoll,-.5,.5);u.roll+=(Br-u.roll)*Math.min(1,M*9);const Oh=Math.abs(Os(u.yaw-u.moveYaw)),Mc=Math.min(1,Math.sin(Math.min(Oh,Math.PI*.5))*1.4+Math.abs(u.roll)*1.6);if(Mt){if(Ie<.1){const ka=e(Nr,Fr);u.pos.y=Math.max(ka+.014,Ue);const Or=(tt.pts[le+1].y-tt.pts[le].y)/Et;u.skiPitch=-Math.asin(he.clamp(Or,-.5,.5)),u.terrainRoll=0}else hn(Nr,Fr,u.yaw),u.pos.y=Xe.y-(1-u.scale)*.01,u.skiPitch=Xe.pitch,u.terrainRoll=Xe.terrainRoll;ai(u,u.isBaby?.11*u.scale:u.isSnowboarder?.15:.11,.34+Mc*.35,et,u.moveYaw),n(Nr,Fr,tn),u.lastGrade=-(tn.x*Nh+tn.z*Fh)/Math.max(.2,tn.y),u.hasLastGrade=!0;const zl=Math.hypot(tn.x,tn.z);let yc=Math.min(.65,gd*.25);if(zl>.04){const ka=tn.x/zl,Or=tn.z/zl;yc=Math.abs(Math.sin(u.yaw)*Or-Math.cos(u.yaw)*ka)}bi(u,M,et,Bt,Dl,yc,0,rd)}else u.hasLastGrade=!1,u.pos.y=Ie<.1?Math.max(e(Nr,Fr)+.014,Ue):e(Nr,Fr)+.016-(1-u.scale)*.01,ai(u,u.isBaby?.11*u.scale:u.isSnowboarder?.15:.11,.34+Mc*.35,et,u.moveYaw),pt&&pt.stats.skiersTrailOnly++}else u.hasLastGrade=!1,u.hasLastTrail=!1;if(u.pauseCooldown-=M,!u.isBaby&&u.pauseCooldown<=0&&u.resumeBlend<=0&&Ie>.35&&u.dist>5&&u.dist<tt.totalLen-16){const ii=u.isAero?.012:.032;if(Math.random()<ii*M&&(n(Nr,Fr,tn),Math.hypot(tn.x,tn.z)>.08)){const vo=Math.atan2(tn.x,tn.z),ga=vo+Math.PI*.5,cr=vo-Math.PI*.5,Br=Math.abs(Os(ga-u.yaw))<=Math.abs(Os(cr-u.yaw));u.preBrakeMoveYaw=u.moveYaw,u.brakeStartYaw=u.yaw,u.brakeTargetYaw=Br?ga:cr,u.state="BRAKING",u.stateTimer=.7}}}if(!Mt){u.wasVisible&&(dn(u),u.wasVisible=!1),pt&&pt.stats.skiersCulled++;continue}if(u.wasVisible=!0,pt&&pt.stats.skiersVisible++,Ns.setScalar(u.scale),u.state==="FALLING"){const tt=Math.min(1,Math.abs(u.fallLieAngle)/1.48);zt.setFromUnitVectors(No,tn),de.identity().slerp(zt,tt),ie.setFromAxisAngle(No,u.yaw),ve.setFromAxisAngle(O,u.fallLieAngle),fi.copy(de).multiply(ie).multiply(ve),be.copy(u.pos).addScaledVector(tn,.048*tt*u.scale),Xn.compose(be,fi,Ns),Be(u,Xn),ke(u,Xn,0,u.squatAmt)}else zi.set(u.skiPitch,ee?vt:u.yaw,u.terrainRoll+u.roll*.25,"YXZ"),fi.setFromEuler(zi),Xn.compose(u.pos,fi,Ns),Be(u,Xn),zi.set(0,u.bodyYaw,u.roll*.65,"YXZ"),fi.setFromEuler(zi),ee?Xn.compose(Al,fi,Ns):(yn.set(u.pos.x,u.pos.y+g*u.scale,u.pos.z),Xn.compose(yn,fi,Ns)),ke(u,Xn,ee,u.squatAmt)}re&&(qi.instanceMatrix.needsUpdate=!0),Nt&&(Bi.instanceMatrix.needsUpdate=!0),Pt&&(ei.instanceMatrix.needsUpdate=!0,zo.needsUpdate=!0),Ot&&(B.instanceMatrix.needsUpdate=!0,Qo.needsUpdate=!0),kt&&(ot.instanceMatrix.needsUpdate=!0,ao.needsUpdate=!0),Kt&&(mt.instanceMatrix.needsUpdate=!0),Jt&&(It.instanceMatrix.needsUpdate=!0),Ae&&(dt.instanceMatrix.needsUpdate=!0),pe&&(we.instanceMatrix.needsUpdate=!0),_e&&(Te.instanceMatrix.needsUpdate=!0);{let yt=!1,u=null,Lt=null;for(;Ch.length>0;){const Mt=Ch.pop();if(ri(Mt,.36,et,Bt,3.8),a&&Mt.pos.distanceToSquared(Bt)<14400)for(let g=0;g<10;g++){const vt=g/10*Math.PI*2;a.emit(Mt.pos.x+Math.cos(vt)*.08,Mt.pos.y+.08,Mt.pos.z+Math.sin(vt)*.08,Math.cos(vt)*.38,.22+Math.random()*.28,Math.sin(vt)*.38,.14,.85,.82,et)}}for(let Mt=0;Mt<mo.length;Mt++){const g=mo[Mt];let vt=0,ee=0,tt=0,Zt=!1;if(g.state==="RIDE_UP"&&oe&&g.carrier){const Et=p(oe,g.carrier,Sn,ui),ce=Et<g.prevU;g.prevU=Et,Et>oe.disembarkU||ce?(g.carrier.riders=g.carrier.riders.filter(ye=>ye!==g),g.carrier=null,g.state="WALK_OUT",g.pathDist=0,g.willClimbTower=g.isDaredevil&&!!Us,g.pos.copy(lo),g.yaw=Math.atan2(Ua[0].x-lo.x,Ua[0].z-lo.z),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)):(vt=1,g.yaw=Math.atan2(ui.x,ui.z),g.pos.set(Sn.x,Sn.y-.688,Sn.z),Zt=g.id===Ct||!pt||pt.isInForestView(Sn,2.5))}else if(g.state==="WALK_OUT"){ee=1,g.walkPhase+=M*(g.walkSpeed*11.34),g.pathDist+=g.walkSpeed*M,g.willClimbTower&&g.pathDist>=go&&Us?g.state="TOWER_WALK_IN":g.pathDist>=zs&&(g.pathDist=zs,g.state="VIEWING",g.stateTimer=12+Math.random()*14),da(bo,Eo,zs,g.pathDist,$i,Es);const Et=-Es.z,ce=Es.x,ye=$i.x+Et*g.laneOffset,Pe=$i.z+ce*g.laneOffset;g.pos.set(ye,e(ye,Pe),Pe),ia(g.pos),g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(Es.x,Es.z),Math.min(1,M*8)),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)}else if(g.state==="VIEWING"){const Et=g.viewX-g.pos.x,ce=g.viewZ-g.pos.z,ye=Math.hypot(Et,ce);if(ye>.04){ee=1,g.walkPhase+=M*(g.walkSpeed*11.34);const Pe=Math.min(ye,g.walkSpeed*M);g.pos.x+=Et/ye*Pe,g.pos.z+=ce/ye*Pe,g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(Et,ce),Math.min(1,M*8))}else{const Pe=-1.15+Math.sin(et*.45+Mt)*.35;g.yaw=ws(g.yaw,Pe,Math.min(1,M*3)),g.stateTimer-=M,g.stateTimer<=0&&(g.state="WALK_BACK",g.pathDist=zs)}Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)}else if(g.state==="TOWER_WALK_IN"){const Et=Rr.x-g.pos.x,ce=Rr.z-g.pos.z,ye=Math.hypot(Et,ce);if(ye>.06){ee=1,g.walkPhase+=M*(g.walkSpeed*12.5);const Pe=Math.min(ye,g.walkSpeed*1.1*M);g.pos.x+=Et/ye*Pe,g.pos.z+=ce/ye*Pe,g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(Et,ce),Math.min(1,M*9))}else g.state="CLIMB_UP",g.climbFrac=0;Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4)}else if(g.state==="CLIMB_UP"){ee=1,tt=1,g.walkPhase+=M*7.5,g.climbFrac=Math.min(1,g.climbFrac+.42/Math.max(1,ta)*M);const Et=he.lerp(za,.09,g.climbFrac)+.068;g.pos.set(ro,Pr+g.climbFrac*ta+.015,To+Et),g.yaw=Math.PI,g.climbFrac>=1&&(g.state="TOWER_WATCH",g.stateTimer=10,g.willElectrocute=Math.random()<.5,g.electrocuteAt=g.willElectrocute?3.5+Math.random()*5:99,g.pos.set(ro,ar,To+.072),g.yaw=-Math.PI*.5,g.walkAmp=0,g.climbMix=1,ee=0,tt=1),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.6)}else if(g.state==="TOWER_WATCH"){ee=0,tt=1,g.walkAmp=0,g.climbMix=1,g.pos.set(ro,ar,To+.072),g.yaw=-Math.PI*.5;const Et=10-g.stateTimer;g.stateTimer-=M,g.willElectrocute&&Et>=g.electrocuteAt?(g.state="ELECTROCUTED",g.stateTimer=.85):g.stateTimer<=0&&(g.state="CLIMB_DOWN",g.climbFrac=1),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.6)}else if(g.state==="ELECTROCUTED"){g.stateTimer-=M;const Et=Math.sin(et*73)*.04,ce=Math.cos(et*61)*.04;g.pos.set(ro+Et,ar+.02,To+.072+ce),g.yaw=Os(g.yaw+M*9.5),g.roll=Math.sin(et*55)*.42,u=g,Wt.setColorAt(g.slot,Math.sin(et*52)>0?lc:cc),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0),g.stateTimer<=0&&(Wt.setColorAt(g.slot,g.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0),g.roll=0,g.state="TOWER_FALL",g.fallLieAngle=0,g.fallVx=-.38-Math.random()*.12,g.fallVz=.38+Math.random()*.12,g.fallVy=.45,g.fallSpinDir=(Math.random()<.5?-1:1)*(3.5+Math.random()*2.5),g.fallPitchVel=(Math.random()<.5?-1:1)*(3.2+Math.random()*2.4),g.fallRollVel=(Math.random()<.5?-1:1)*(2.6+Math.random()*2.2)),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.8)}else if(g.state==="TOWER_FALL"){ee=0,tt=2,g.walkAmp=0,g.climbMix=2,g.fallVy-=3.8*M,g.pos.x+=g.fallVx*M,g.pos.y+=g.fallVy*M,g.pos.z+=g.fallVz*M,g.yaw=Os(g.yaw+g.fallSpinDir*M),g.fallLieAngle=Os(g.fallLieAngle+(g.fallPitchVel||-2.8)*M),g.roll=Os(g.roll+(g.fallRollVel||2.4)*M);const Et=e(g.pos.x,g.pos.z);g.pos.y<=Et+.016&&(g.pos.y=Et+.016,g.roll=0,g.fallLieAngle=-1.48,g.squatAmt=0,g.walkAmp=0,g.climbMix=0,tt=0,g.state="TOWER_LYING",g.stateTimer=15,a&&ri(g,.2,et,Bt,1.6)),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.8)}else if(g.state==="TOWER_LYING")g.walkAmp=0,g.climbMix=0,g.fallLieAngle=-1.48,g.squatAmt=0,g.pos.y=e(g.pos.x,g.pos.z)+.016,g.stateTimer-=M,g.stateTimer<=0&&(g.state="TOWER_GETUP",g.getupPhaseT=0),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4);else if(g.state==="TOWER_GETUP"){if(g.getupPhaseT+=M,g.pos.y=e(g.pos.x,g.pos.z)+.016,g.getupPhaseT<.55)g.fallLieAngle=-1.48,g.squatAmt=ss(0,.55,g.getupPhaseT);else if(g.getupPhaseT<1.2){const Et=ss(.55,1.2,g.getupPhaseT);g.fallLieAngle=-1.48*(1-Et),g.squatAmt=1}else g.getupPhaseT<2.1?(g.fallLieAngle=0,g.squatAmt=1-ss(1.2,2.1,g.getupPhaseT)):(g.fallLieAngle=0,g.squatAmt=0,g.state="WALK_BACK",g.pathDist=go);Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4)}else if(g.state==="CLIMB_DOWN"){ee=1,tt=1,g.walkPhase-=M*7.5,g.climbFrac=Math.max(0,g.climbFrac-.46/Math.max(1,ta)*M);const Et=he.lerp(za,.09,g.climbFrac)+.068;g.pos.set(ro,Pr+g.climbFrac*ta+.015,To+Et),g.yaw=Math.PI,g.climbFrac<=0&&(g.state="WALK_BACK",g.pathDist=go),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.6)}else if(g.state==="WALK_BACK"){ee=1,g.walkPhase+=M*(g.walkSpeed*11.34),da(bo,Eo,zs,g.pathDist,$i,Es);const Et=-Es.z,ce=Es.x,ye=$i.x-Et*g.laneOffset,Pe=$i.z-ce*g.laneOffset,Ie=Math.hypot(ye-g.pos.x,Pe-g.pos.z);if(Ie>.14){const qt=Math.min(Ie,g.walkSpeed*M);g.pos.x+=(ye-g.pos.x)/Ie*qt,g.pos.z+=(Pe-g.pos.z)/Ie*qt,g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(ye-g.pos.x,Pe-g.pos.z),Math.min(1,M*8))}else{g.pathDist=Math.max(0,g.pathDist-g.walkSpeed*M),da(bo,Eo,zs,g.pathDist,$i,Es);const qt=$i.x- -Es.z*g.laneOffset,Ue=$i.z-Es.x*g.laneOffset;g.pos.x+=(qt-g.pos.x)*Math.min(1,M*10),g.pos.z+=(Ue-g.pos.z)*Math.min(1,M*10),ia(g.pos),g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(-Es.x,-Es.z),Math.min(1,M*8)),g.pathDist<=0&&(g.state="QUEUE_DOWN")}Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)}else if(g.state==="QUEUE_DOWN"){const Et=Ao.x-g.pos.x,ce=Ao.z-g.pos.z,ye=Math.hypot(Et,ce);if(ye>.05){ee=1,g.walkPhase+=M*(g.walkSpeed*11.34);const Pe=Math.min(ye,g.walkSpeed*M);g.pos.x+=Et/ye*Pe,g.pos.z+=ce/ye*Pe,g.pos.y=e(g.pos.x,g.pos.z),g.yaw=ws(g.yaw,Math.atan2(Et,ce),Math.min(1,M*8))}else if(g.pos.copy(Ao),g.yaw=ws(g.yaw,2.2,Math.min(1,M*6)),oe&&oe.active)for(const Pe of oe.carriers){if(Pe.side!=="down"||Pe.riders.length>0)continue;const Ie=p(oe,Pe,Sn,ui);if(Ie<.0045){Pe.riders.push(g),g.carrier=Pe,g.prevU=Ie,g.state="RIDE_DOWN";break}}Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)}else if(g.state==="RIDE_DOWN"&&oe&&g.carrier){const Et=p(oe,g.carrier,Sn,ui),ce=Et<g.prevU;g.prevU=Et,Et>.985||ce?(g.carrier.riders=g.carrier.riders.filter(ye=>ye!==g),g.carrier=null,g.state="VALLEY_WAIT",g.stateTimer=18,g.pos.copy(ea)):(vt=1,g.yaw=Math.atan2(ui.x,ui.z),g.pos.set(Sn.x,Sn.y-.688,Sn.z),Zt=g.id===Ct||!pt||pt.isInForestView(Sn,2.5))}else if(g.state==="VALLEY_WAIT")g.pos.copy(ea),g.stateTimer-=M,g.stateTimer<=0&&(g.state="QUEUE_UP"),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2);else if(g.state==="SLEIGH_WALK_UP"){ee=1,g.walkPhase+=M*(g.walkSpeed*17.5);const Et=g.sleighTopX-g.pos.x,ce=g.sleighTopZ-g.pos.z,ye=Math.hypot(Et,ce);if(ye<.25)g.state="SLEIGH_MOUNT",g.stateTimer=.55,g.yaw=Math.atan2(g.sleighDirX,g.sleighDirZ);else{const Pe=Math.min(ye,g.walkSpeed*M);g.pos.x+=Et/ye*Pe,g.pos.z+=ce/ye*Pe;const Ie=Math.abs(Math.sin(g.walkPhase))*.032*(g.scale||1);g.pos.y=e(g.pos.x,g.pos.z)+Ie,g.yaw=ws(g.yaw,Math.atan2(Et,ce),Math.min(1,M*8))}Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4)}else if(g.state==="SLEIGH_MOUNT")vt=2,g.stateTimer-=M,g.yaw=ws(g.yaw,Math.atan2(g.sleighDirX,g.sleighDirZ),Math.min(1,M*8)),g.pos.y=e(g.pos.x,g.pos.z),g.stateTimer<=0&&(g.state="SLEIGH_RIDE_DOWN",g.sleighSpeed=g.isCenterExpSleigher?.72:.48,g.sleighVx=g.sleighDirX*g.sleighSpeed,g.sleighVz=g.sleighDirZ*g.sleighSpeed,g.sleighTravelDist=0),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4);else if(g.state==="SLEIGH_RIDE_DOWN"&&g.isCenterExpSleigher){n(g.pos.x,g.pos.z,tn),g.sleighVx+=tn.x*.981*M,g.sleighVz+=tn.z*.981*M;const Et=Math.hypot(g.sleighVx,g.sleighVz);if(Et>1e-4){const ce=(5e-4*Et*Et+.003)*M,ye=Math.max(.25,Math.min(8.6,Et-ce));let Pe=g.sleighVx/Et*ye,Ie=g.sleighVz/Et*ye;const qt=Math.hypot(tn.x,tn.z);if(qt>.05){const Ye=Math.max(.06,.3-ye*.04)*M,_n=Pe/ye,xn=Ie/ye,Bn=tn.x/qt,mi=tn.z/qt,gi=_n+(Bn-_n)*Ye,Hi=xn+(mi-xn)*Ye,_s=Math.hypot(gi,Hi)||1;Pe=gi/_s*ye,Ie=Hi/_s*ye}const Ue=Et>2.2?Math.sin(et*13)*.16*Math.min(1,(Et-2.2)/3.5):0;g.sleighVx=Pe,g.sleighVz=Ie,g.sleighSpeed=ye;const Re=Math.atan2(g.sleighVx,g.sleighVz)+Ue;g.yaw=ws(g.yaw,Re,Math.min(1,Math.max(1.2,4.5-Et*.45)*M))}g.pos.x+=g.sleighVx*M,g.pos.z+=g.sleighVz*M,g.pos.y=e(g.pos.x,g.pos.z),g.sleighTravelDist+=g.sleighSpeed*M,Pl&&Pl(g,et,Bt),vt=2+he.clamp(g.sleighSpeed/2.778,0,1),g.sleighSpeed>=5?(Lt=g,g.sleighOnFire=!0,Wt.setColorAt(g.slot,Math.sin(et*48)>0?bh:Bm),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0),ri(g,M,et,Bt,g.sleighSpeed*.75)):g.sleighOnFire&&(g.sleighOnFire=!1,Wt.setColorAt(g.slot,g.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0)),(g.sleighSpeed>=8.333||g.pos.x>=45||Math.abs(g.pos.z)>=120||g.sleighTravelDist>=115)&&(g.state="SLEIGH_SHARP_TURN",g.stateTimer=.28,g.sleighTurnStartYaw=g.yaw),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.8)}else if(g.state==="SLEIGH_RIDE_DOWN"){n(g.pos.x,g.pos.z,tn);const ce=Math.max(.1,tn.x*g.sleighDirX+tn.z*g.sleighDirZ)*1.75-(.014*g.sleighSpeed*g.sleighSpeed+.01);g.sleighSpeed=Math.max(.25,Math.min(2.8,g.sleighSpeed+ce*M)),vt=2+he.clamp(g.sleighSpeed/2.778,0,1),g.sleighVx=g.sleighDirX*g.sleighSpeed,g.sleighVz=g.sleighDirZ*g.sleighSpeed,g.pos.x+=g.sleighVx*M,g.pos.z+=g.sleighVz*M,g.pos.y=e(g.pos.x,g.pos.z),g.sleighTravelDist+=g.sleighSpeed*M,g.yaw=Math.atan2(g.sleighDirX,g.sleighDirZ),g.sleighTravelDist>=g.sleighRunDist&&(g.sleighSpeed>.55?(g.state="SLEIGH_SHARP_TURN",g.stateTimer=.28,g.sleighTurnStartYaw=g.yaw):(g.state="SLEIGH_STOP",g.sleighFalling=!1,g.stateTimer=.75,g.fallLieAngle=0,g.roll=0)),Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.5)}else if(g.state==="SLEIGH_SHARP_TURN"){vt=2+he.clamp(g.sleighSpeed/2.778,0,1),g.stateTimer-=M;const Et=Math.min(1,Math.max(0,1-g.stateTimer/.28));g.yaw=Os(g.sleighTurnStartYaw+g.sleighTurnSign*(Math.PI*.5)*Et),g.pos.x+=g.sleighVx*M,g.pos.z+=g.sleighVz*M,g.pos.y=e(g.pos.x,g.pos.z),ri(g,M,et,Bt,g.sleighSpeed*1.4),g.isCenterExpSleigher&&(Pl&&Pl(g,et,Bt),g.state==="SLEIGH_SHARP_TURN"&&g.sleighSpeed>=5&&(Lt=g)),g.isCenterExpSleigher&&(g.state==="SLEIGH_SHARP_TURN"||g.state==="SLEIGH_ANNIHILATED")||g.state==="SLEIGH_SHARP_TURN"&&g.stateTimer<=0&&(g.state="SLEIGH_STOP",g.sleighFalling=!0,g.stateTimer=2.15,g.fallLieAngle=0,g.roll=0,n(g.pos.x,g.pos.z,tn),g.sleighVx=g.sleighVx*.72+tn.x*g.sleighSpeed*.45,g.sleighVz=g.sleighVz*.72+tn.z*g.sleighSpeed*.45),g.state==="SLEIGH_SHARP_TURN"&&(Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.5))}else if(g.state==="SLEIGH_IDLE"||g.state==="SLEIGH_ANNIHILATED"||g.state==="SLEIGH_VANISHED")Zt=!1;else if(g.state==="SLEIGH_STOP"){g.stateTimer-=M;const Et=g.sleighFalling?1.1:3.5;if(g.sleighVx*=Math.max(0,1-M*Et),g.sleighVz*=Math.max(0,1-M*Et),g.sleighSpeed=Math.hypot(g.sleighVx,g.sleighVz),g.sleighSpeed>.02){const ce=g.pos.x+g.sleighVx*M,ye=g.pos.z+g.sleighVz*M;Math.hypot(ce- -95.21,ye-52.81)<.85||Math.hypot(ce- -95.75,ye-51.98)<.85||Math.hypot(ce- -96.22,ye-50.48)<.85||Math.hypot(ce- -96.49,ye-51.31)<.85?(g.sleighVx=0,g.sleighVz=0,g.sleighSpeed=0):(g.pos.x=ce,g.pos.z=ye,g.pos.y=e(g.pos.x,g.pos.z))}if(g.sleighFalling?(vt=g.stateTimer>.55?2+he.clamp(g.sleighSpeed/2.778,0,1)*.4:0,g.stateTimer>.45?(g.roll=Os(g.roll+(g.sleighTurnSign||1)*M*(2.6+g.sleighSpeed*7.2)),g.fallLieAngle=Math.min(1.25,g.fallLieAngle+M*3.8)):(g.roll*=Math.max(0,1-M*7.5),g.fallLieAngle*=Math.max(0,1-M*7.5)),g.sleighSpeed>.1&&ri(g,M,et,Bt,g.sleighSpeed*1.65),g.isCenterExpSleigher&&g.sleighSpeed>=5?Lt=g:g.sleighOnFire&&(g.sleighOnFire=!1,Wt.setColorAt(g.slot,g.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0))):vt=g.stateTimer>.35?2:0,g.stateTimer<=0)if(g.sleighFalling=!1,g.roll=0,g.fallLieAngle=0,g.sleighOnFire&&(g.sleighOnFire=!1,Wt.setColorAt(g.slot,g.coatColor),Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0)),g.isCenterExpSleigher)if(g.isSummonedExpSleigher&&(Math.abs(g.pos.x)>155||Math.abs(g.pos.z)>135))g.state="SLEIGH_VANISHED",Zt=!1;else{if(Math.abs(g.pos.x)>155||Math.abs(g.pos.z)>135)g.sleighTravelDist=0,g.pos.set(g.sleighTopX,e(g.sleighTopX,g.sleighTopZ),g.sleighTopZ),g.sleighDirX=.69,g.sleighDirZ=-.73;else{n(g.pos.x,g.pos.z,tn);const ce=Math.hypot(tn.x,tn.z);ce>.05&&(g.sleighDirX=tn.x/ce,g.sleighDirZ=tn.z/ce)}g.yaw=Math.atan2(g.sleighDirX,g.sleighDirZ),g.state="SLEIGH_MOUNT",g.stateTimer=.5}else g.state="SLEIGH_WALK_UP",g.yaw=Math.atan2(g.sleighTopX-g.pos.x,g.sleighTopZ-g.pos.z);Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.4)}else if(g.state==="QUEUE_UP"){if(g.pos.copy(ea),oe&&oe.active)for(const Et of oe.carriers){if(Et.side!=="up"||Et.riders.length>0)continue;const ce=p(oe,Et,Sn,ui);if(ce<.0045){Et.riders.push(g),g.carrier=Et,g.prevU=ce,g.state="RIDE_UP";break}}Zt=g.id===Ct||!pt||pt.isInVisualView(g.pos,1.2)}if(g.walkAmp+=(ee-g.walkAmp)*Math.min(1,M*10),g.climbMix+=(tt-g.climbMix)*Math.min(1,M*10),!Zt){g.wasVisible&&(Wt.setMatrixAt(g.slot,In),g.isSleigher&&ze&&ze.setMatrixAt(g.sleighSlot,In),g.isTempSleigher&&on&&on.setMatrixAt(g.tempHornSlot,In),Wn.visible&&(Wn.setMatrixAt(g.slot,In),ni.setMatrixAt(g.slot,In)),g.wasVisible=!1,yt=!0);continue}g.wasVisible=!0,yt=!0,Dt[g.slot*4]=g.walkPhase,Dt[g.slot*4+1]=g.walkAmp,Dt[g.slot*4+2]=g.isSleigher&&g.state==="SLEIGH_WALK_UP"?-1:g.climbMix,Dt[g.slot*4+3]=vt>0?vt:-g.squatAmt;const le=g.scale||1;if(Cn.set(.8*le,le,.8*le),g.state==="TOWER_FALL")zi.set(g.fallLieAngle,g.yaw,g.roll,"YXZ"),fi.setFromEuler(zi),be.set(0,-.18,0).applyQuaternion(fi).add(g.pos),be.y+=.18,Xn.compose(be,fi,Cn);else if(g.state==="TOWER_LYING"||g.state==="TOWER_GETUP"&&g.fallLieAngle!==0){n(g.pos.x,g.pos.z,tn);const Et=Math.min(1,Math.abs(g.fallLieAngle)/1.48);zt.setFromUnitVectors(No,tn),de.identity().slerp(zt,Et),ie.setFromAxisAngle(No,g.yaw),ve.setFromAxisAngle(uc,g.fallLieAngle),fi.copy(de).multiply(ie).multiply(ve),be.copy(g.pos).addScaledVector(tn,.048*Et),Xn.compose(be,fi,Cn)}else if(g.isSleigher&&(g.state==="SLEIGH_RIDE_DOWN"||g.state==="SLEIGH_SHARP_TURN"||g.state==="SLEIGH_MOUNT"||g.state==="SLEIGH_STOP"&&vt>0))n(g.pos.x,g.pos.z,tn),zt.setFromUnitVectors(No,tn),ie.setFromAxisAngle(No,g.yaw),fi.copy(zt).multiply(ie),g.state==="SLEIGH_STOP"&&g.sleighFalling&&(zi.set(g.fallLieAngle*.45,0,g.roll,"YXZ"),ve.setFromEuler(zi),fi.multiply(ve)),ze&&(yn.set(.864,.864,.864),Xn.compose(g.pos,fi,yn),ze.setMatrixAt(g.sleighSlot,Xn)),be.copy(g.pos).addScaledVector(tn,.046),Xn.compose(be,fi,Cn);else{const Et=g.state==="TOWER_WATCH"?-.32:g.roll;zi.set(0,g.yaw,Et,"YXZ"),fi.setFromEuler(zi),Xn.compose(g.pos,fi,Cn),g.isSleigher&&ze&&(Ba.set(0,.458*le,.023*le).applyQuaternion(fi).add(g.pos),zr.set(0,g.yaw,Math.PI,"YXZ"),Oa.setFromEuler(zr),yn.set(.864,.864,.864),Xn.compose(Ba,Oa,yn),ze.setMatrixAt(g.sleighSlot,Xn),Xn.compose(g.pos,fi,Cn))}if(Wt.setMatrixAt(g.slot,Xn),g.isTempSleigher&&on)if(vt>=1.5){const Et=he.clamp(vt-2,0,1);Cl.makeRotationX(-Et*1.32),lr.makeTranslation(0,.019,0).multiply(Cl).multiply(hc.makeTranslation(0,-.152,0)),lr.premultiply(Xn),on.setMatrixAt(g.tempHornSlot,lr)}else on.setMatrixAt(g.tempHornSlot,Xn);if(Cn.set(1,1,1),Wn.visible){const Et=g.state==="CLIMB_UP"||g.state==="CLIMB_DOWN",ce=g.state==="WALK_OUT"||g.state==="VIEWING"||g.state==="TOWER_WALK_IN"||g.state==="WALK_BACK"||g.state==="QUEUE_DOWN"||g.state==="QUEUE_UP"||g.state==="SLEIGH_WALK_UP",ye=g.state==="TOWER_WATCH"||g.state==="ELECTROCUTED";if(Et)Ba.set(0,.315*le,.045*le).applyQuaternion(fi).add(g.pos),zr.set(.05,g.yaw,0,"YXZ"),Oa.setFromEuler(zr),Xn.compose(Ba,Oa,Cn),Wn.setMatrixAt(g.slot,Xn),ni.setMatrixAt(g.slot,In);else if(ce||ye){const Pe=ce?Math.sin(g.walkPhase)*.48*g.walkAmp:.32,Ie=(ye?.093:.058)*le,qt=(ye?.148:.258-.125*Math.cos(Pe))*le,Ue=(ye?.018:-.125*Math.sin(Pe))*le;Ba.set(Ie,qt,Ue).applyQuaternion(fi).add(g.pos);const Re=ye?.04:.2-Pe*.45,Ye=ye?0:g.yaw;zr.set(Re,Ye,0,"YXZ"),Oa.setFromEuler(zr),Xn.compose(Ba,Oa,Cn),Wn.setMatrixAt(g.slot,Xn),Ba.add(ui.set(0,0,.022).applyQuaternion(Oa)),Xn.compose(Ba,Oa,Cn),ni.setMatrixAt(g.slot,Xn)}else Wn.setMatrixAt(g.slot,In),ni.setMatrixAt(g.slot,In)}}if(yt&&(Wt.instanceMatrix.needsUpdate=!0,Me.needsUpdate=!0,ze&&(ze.instanceMatrix.needsUpdate=!0),on&&(on.instanceMatrix.needsUpdate=!0),Wn.visible&&(Wn.instanceMatrix.needsUpdate=!0,ni.instanceMatrix.needsUpdate=!0)),Ph&&Ph(M,et,Bt),u){for(let Mt=0;Mt<We;Mt++){const g=et*28+Mt*1.73,vt=.08+Mt*.37%.16,ee=.1+Mt*.29%.26;yn.set(u.pos.x+Math.cos(g)*vt,u.pos.y+ee+Math.sin(g*1.7)*.06,u.pos.z+Math.sin(g)*vt),zi.set(Math.sin(g*2.1)*1.2,g,Math.cos(g*1.9)*1.2,"YXZ"),fi.setFromEuler(zi),Cn.setScalar(1+.75*Math.sin(et*40+Mt)),Xn.compose(yn,fi,Cn),Ge.setMatrixAt(Mt,Xn)}Cn.setScalar(1),Ge.instanceMatrix.needsUpdate=!0,Fa=!0}else if(Fa){for(let Mt=0;Mt<We;Mt++)Ge.setMatrixAt(Mt,In);Ge.instanceMatrix.needsUpdate=!0,Fa=!1}if(Se&&Dr>0){Dr=Math.max(0,Dr-M);const Mt=Eh-Dr,g=Dr/Eh;if(je){je.position.set(fc.x,fc.y+1.8,fc.z);const vt=Math.exp(-Mt*4.5)*44,ee=g*(10+4.5*Math.sin(et*29));je.intensity=vt+ee}if(Ve)if(Mt<1.35){const vt=Mt/1.35,ee=.4+Math.pow(vt,.65)*11.5;Ve.scale.set(ee,1-vt*.55,ee),Ve.material.opacity=Math.max(0,(1-vt)*.92),Ve.visible=!0}else Ve.visible=!1;if(pn)if(Mt<.78){const vt=Mt/.78,ee=vt<.18?.8+vt/.18*3.8:4.6*(1-(vt-.18)/.82);pn.scale.setScalar(Math.max(.05,ee)),pn.rotation.y+=M*4.5,pn.material.opacity=Math.max(0,1-vt*vt),pn.visible=!0}else pn.visible=!1;if(Mn){for(let vt=0;vt<pc.length;vt++){const ee=pc[vt];ee.vx*=Math.max(0,1-M*.72),ee.vz*=Math.max(0,1-M*.72),ee.vy=ee.vy*Math.max(0,1-M*.45)+.18*M,ee.x+=ee.vx*M,ee.y+=ee.vy*M,ee.z+=ee.vz*M;const tt=Math.min(1,Mt*2.8),Zt=Math.min(1,g*2.2);yn.set(ee.x,ee.y,ee.z),zi.set(et*.8+ee.seed,et*1.1+ee.seed*1.7,ee.seed,"YXZ"),fi.setFromEuler(zi),Cn.setScalar(Math.max(.02,ee.baseScale*tt*Zt*(1+Mt*.22))),Xn.compose(yn,fi,Cn),Mn.setMatrixAt(vt,Xn);const le=Math.min(1,(Mt+(1-ee.heatBias)*.6)/2.3);le<.42?Ah.lerpColors(Om,Qf,le/.42):Ah.lerpColors(Qf,km,(le-.42)/.58),Mn.setColorAt(vt,Ah)}Cn.setScalar(1),Mn.instanceMatrix.needsUpdate=!0,Mn.instanceColor&&(Mn.instanceColor.needsUpdate=!0)}for(let vt=0;vt<dc.length;vt++){const ee=dc[vt];ee.vy-=4.2*M,ee.x+=ee.vx*M,ee.y+=ee.vy*M,ee.z+=ee.vz*M;const tt=e(ee.x,ee.z);ee.y<tt+.05&&(ee.y=tt+.05,ee.vx*=.62,ee.vz*=.62,ee.vy=Math.abs(ee.vy)*.36),ee.rx+=M*10,ee.ry+=M*8.5,yn.set(ee.x,ee.y,ee.z),zi.set(ee.rx,ee.ry,ee.rx*.7,"YXZ"),fi.setFromEuler(zi),Cn.setScalar(ee.scale*Math.min(1,g*1.9)),Xn.compose(yn,fi,Cn),Se.setMatrixAt(vt,Xn)}Cn.setScalar(1),Se.instanceMatrix.needsUpdate=!0,Ir=!0}else if(Se&&Lt){if(je&&(je.intensity=0),Ve&&(Ve.visible=!1),pn&&(pn.visible=!1),Th){for(let Zt=0;Zt<Ce;Zt++)Se.setColorAt(Zt,Zt%2===0?new Ut(5.5,.55,.08):new Ut(4.8,1.35,.14));if(Se.instanceColor&&(Se.instanceColor.needsUpdate=!0),Mn){for(let Zt=0;Zt<pi;Zt++)Mn.setMatrixAt(Zt,In);Mn.instanceMatrix.needsUpdate=!0}Th=!1}const Mt=-Math.sin(Lt.yaw),g=-Math.cos(Lt.yaw),vt=-g,ee=Mt,tt=Math.min(2.2,.8+(Lt.sleighSpeed-5)*.45);for(let Zt=0;Zt<Ce;Zt++){const le=(et*7.5+Zt*.31)%1,Et=le*.85*tt,ce=Math.sin(et*36+Zt*2.1)*(.04+le*.1),ye=.04+le*.24*tt;yn.set(Lt.pos.x+Mt*Et+vt*ce,Lt.pos.y+ye,Lt.pos.z+g*Et+ee*ce),zi.set(et*9+Zt,Zt*1.3,et*7,"YXZ"),fi.setFromEuler(zi),Cn.setScalar((1.1-le*.85)*(.85+.35*tt)*.65),Xn.compose(yn,fi,Cn),Se.setMatrixAt(Zt,Xn)}Cn.setScalar(1),Se.instanceMatrix.needsUpdate=!0,Ir=!0}else if(Se&&Ir){for(let Mt=0;Mt<Ce;Mt++)Se.setMatrixAt(Mt,In);if(Se.instanceMatrix.needsUpdate=!0,Mn){for(let Mt=0;Mt<pi;Mt++)Mn.setMatrixAt(Mt,In);Mn.instanceMatrix.needsUpdate=!0}Ve&&(Ve.visible=!1),pn&&(pn.visible=!1),je&&(je.intensity=0),Ir=!1}}}const Xm=new $o(new S(0,35,0),320);for(const M of[qi,Bi,ei,B,ot,Wt,ze,Wn,mt,It,dt,we,Te,ln])M.boundingSphere=Xm;const Ym=[ei,B,ot,qi,Bi,Wt,dt,we,Te,mt,It,ln];function qm(M,et){return et==null||et<0?-1:M===ln?Qi==="summer"&&et<wn.length?et:-1:Qi==="summer"?-1:M===ei?ae.std[et]??-1:M===B?ae.aero[et]??-1:M===ot?ae.snb[et]??-1:M===qi?_i[et]??-1:M===Bi?as[et]??-1:M===Wt?et<mo.length?Ds.length+et:-1:M===dt?Ai.std[et]??-1:M===we?Ai.aero[et]??-1:M===Te?Ai.snb[et]??-1:M===mt?gs[et]??-1:M===It?xs[et]??-1:-1}function Zm(){return Qi==="summer"?wn:Na}function jm(M){var Bt,pt,Ct,re,Nt;if(Qi==="summer")return wn[M]?`Riding ${((Bt=d[0])==null?void 0:Bt.name)||"Lift"}`:"";const et=Na[M];if(!et)return"";if(et.isPedestrian){if(et.state==="RIDE_UP"||et.state==="RIDE_DOWN")return`Riding ${((pt=d[0])==null?void 0:pt.name)||"Chairlift"}`;if(et.state==="WALK_OUT")return"Walking to High West";if(et.state==="VIEWING")return"Enjoying High West view";if(et.state==="TOWER_WALK_IN")return"Approaching Radio Tower";if(et.state==="CLIMB_UP"||et.state==="CLIMB_DOWN")return"Climbing Radio Tower";if(et.state==="TOWER_WATCH")return"Watching horizon from tower";if(et.state==="ELECTROCUTED")return"Electrocuted on tower!";if(et.state==="TOWER_FALL")return"Falling from Radio Tower";if(et.state==="TOWER_LYING"||et.state==="TOWER_GETUP")return"Recovering on snow";if(et.state==="WALK_BACK")return"Walking back to Chairlift";if(et.state==="QUEUE_DOWN"||et.state==="QUEUE_UP"||et.state==="VALLEY_WAIT")return"Waiting for Chairlift";if(et.state==="SLEIGH_WALK_UP")return"Carrying sleigh to summit";if(et.state==="SLEIGH_MOUNT")return et.isTempSleigher?"temp_slaigher mounting":"Getting on sleigh";if(et.state==="SLEIGH_RIDE_DOWN"||et.state==="SLEIGH_SHARP_TURN"){const Pt=Math.round((et.sleighSpeed||0)*36);return et.isTempSleigher?`temp_slaigher (${Pt} km/h)`:et.isCenterExpSleigher?`Center sleigh experiment (${Pt} km/h)`:`Sledding down slope (${Pt} km/h)`}return et.state==="SLEIGH_ANNIHILATED"?"Annihilated at 180+ km/h!":et.state==="SLEIGH_VANISHED"?et.isTempSleigher?"temp_slaigher vanished in snow dust":"Vanished in snow dust":et.state==="SLEIGH_IDLE"?"Idle sleigher":et.state==="SLEIGH_STOP"?et.isTempSleigher?"temp_slaigher tumbling":"Stopping near forest":"Walking"}return et.state==="ANNIHILATED"?"Annihilated by 180+ km/h sleigh!":et.state==="RIDING"?`Riding ${((Ct=d[et.liftId])==null?void 0:Ct.name)||"Lift"}`:et.state==="EXIT_GUIDE"?`Exiting ${((re=d[et.liftId])==null?void 0:re.name)||"Lift"}`:et.state==="QUEUE_MID"?"Waiting at 12-та станція":et.state==="QUEUE"?`Queuing at ${((Nt=d[et.liftId])==null?void 0:Nt.name)||"Lift"}`:et.state==="FALLING"?et.fallPhase==="SQUAT_LYING"||et.fallPhase==="RIGHTING"?"Getting up":"Fallen":et.state==="BRAKING"?"Braking":et.state==="RESTING"?"Resting":et.isSnowboarder?"Snowboarding":"Skiing"}return{group:fs,updateSkiers:Wm,skiers:Ds,pedestrians:mo,summerRiders:wn,getActivePeople:Zm,setSeason:Hm,setNightGlow:Vm,pickableMeshes:Ym,resolveSkierId:qm,getSkierStatus:jm,summonSleigherAt:Jf,defocusTempSleigher:td}}function jp(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new mh(e);return o.colorSpace=Vs,o}function Nw(i,t,e=!1){const n=new Ss,s=jp(.24),o=new Ss,a=[],r=new W0({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let D=0;D<l;D++){const b=D/l*Math.PI*2+D%3*.19,w=165+D%5*45,L=new ev(r),G=90+D%4*35;L.scale.set(G*1.8,G*.55,1);const Y=Math.cos(b)*w,X=Math.sin(b)*w,$=6+D%4*3.5;L.position.set(Y,$,X),o.add(L),a.push({sp:L,x0:Y,z0:X,phase:D*.7,speed:.14+D%3*.04})}n.add(o);const c=e?900:2200,h=new Float32Array(c*3),d=new Float32Array(c),p=new Float32Array(c),x=i*1.15,v=t*1.15;for(let D=0;D<c;D++)h[D*3+0]=(Math.random()-.5)*x,h[D*3+1]=2+Math.random()*88,h[D*3+2]=(Math.random()-.5)*v,d[D]=1.8+Math.random()*1.6,p[D]=Math.random()*Math.PI*2;const _=new li;_.setAttribute("position",new $e(h,3)),_.setAttribute("aVel",new $e(d,1)),_.setAttribute("aPhase",new $e(p,1));const f={value:0},m={value:new S(x,90,v)},E=new Y0({map:jp(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});E.customProgramCacheKey=()=>"winter_snow_gpu_v1",E.onBeforeCompile=D=>{D.uniforms.uTime=f,D.uniforms.uSnowSpan=m,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const C=new q0(_,E);C.frustumCulled=!1,n.add(C);let y=0;function P(D){y+=D;for(const b of a)b.sp.position.x=b.x0+Math.sin(y*b.speed+b.phase)*14,b.sp.position.z=b.z0+Math.cos(y*b.speed*.8+b.phase)*10;f.value=y}function I(D,b,w){D&&r.color.copy(D),typeof w=="number"&&(r.opacity=w),b&&E.color.copy(b)}function U(D){const b=Math.max(0,Math.min(1,D));E.opacity=.78*b,C.visible=b>.005}return{group:n,updateAtmosphere:P,setTimeColors:I,setSnowOpacity:U}}const Fw=`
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
`,Bw=`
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
`;function Ow(i=!1,t=null){const e=i?2200:5200,n=e*4,s=e*6,o=new Float32Array(n*3),a=new Float32Array(n*2),r=new Float32Array(n),l=new Float32Array(n),c=new Float32Array(n),h=new Float32Array(n);r.fill(-1e3);const d=new Uint16Array(s);for(let Y=0;Y<e;Y++){const X=Y*4,$=Y*6;d[$]=X,d[$+1]=X+1,d[$+2]=X+2,d[$+3]=X,d[$+4]=X+2,d[$+5]=X+3}const p=new li,x=new $e(o,3);x.setUsage(ra);const v=new $e(a,2);v.setUsage(ra);const _=new $e(r,1);_.setUsage(ra);const f=new $e(l,1);f.setUsage(ra);const m=new $e(c,1);m.setUsage(ra);const E=new $e(h,1);E.setUsage(ra),p.setAttribute("position",x),p.setAttribute("aUvW",v),p.setAttribute("aBirth",_),p.setAttribute("aAlpha",f),p.setAttribute("aMode",m),p.setAttribute("aSlip",E),p.setIndex(new $e(d,1)),p.boundingSphere=new $o(new S(0,30,0),340);const C=new Rs({vertexShader:Fw,fragmentShader:Bw,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!1,blending:g0,blendEquation:Sa,blendSrc:hh,blendDst:tc,blendEquationAlpha:Sa,blendSrcAlpha:x0,blendDstAlpha:tc,depthTest:!0,depthWrite:!1,side:yo,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),y=new en(p,C);y.name="CarvedSkiTrails",y.frustumCulled=!1,y.renderOrder=-1;let P=0,I=-1,U=0;const D=[x,v,_,f,m,E];function b(Y,X,$,q){return t?t(Y,X)+.014+q:$+.014}function w(Y,X,$,q,rt,k,R,N,H,nt,lt,Z,K=!1,ht=0,xt=0,ut=null,at=null,ft=null,Q=null,te=null){const W=q-Y,T=k-$,_t=Math.hypot(W,T);if(_t<.02||_t>3.5)return!1;const wt=1/_t,St=W*wt,At=T*wt,se=-At,Tt=St;let z=se,A=Tt;if(te!==null&&Number.isFinite(te)){const nn=Math.sin(te),cn=Math.cos(te);nn*St+cn*At>.85&&(z=-cn,A=nn)}const st=N*.5,bt=q-z*st,Gt=k-A*st,V=q+z*st,F=k+A*st,ct=t?t(q,k):rt,it=t?Math.max(0,rt-ct-.016):0,jt=b(bt,Gt,rt,it),Rt=b(V,F,rt,it);let Ft=!!(ut&&at),xe=0,ue=0,$t=0,me=0,Yt=0,Ee=0;if(Ft){xe=ut.x,ue=ut.y,$t=ut.z,me=at.x,Yt=at.y,Ee=at.z;const nn=(bt-xe)*St+(Gt-$t)*At,cn=(V-me)*St+(F-Ee)*At;(nn<=.005||cn<=.005)&&(Ft=!1)}if(!Ft){const nn=R*.5;xe=Y-se*nn,$t=$-Tt*nn,me=Y+se*nn,Ee=$+Tt*nn;const cn=t?t(Y,$):X,Ne=t?Math.max(0,X-cn-.016):0;ue=b(xe,$t,X,Ne),Yt=b(me,Ee,X,Ne)}const j=P*4,Qt=j*3,gt=j*2;o[Qt]=xe,o[Qt+1]=ue,o[Qt+2]=$t,o[Qt+3]=me,o[Qt+4]=Yt,o[Qt+5]=Ee,o[Qt+6]=V,o[Qt+7]=Rt,o[Qt+8]=F,o[Qt+9]=bt,o[Qt+10]=jt,o[Qt+11]=Gt;const Vt=Math.max(.01,Math.hypot(me-xe,Ee-$t)),fe=Math.max(.01,N);a[gt]=0,a[gt+1]=Vt,a[gt+2]=Vt,a[gt+3]=Vt,a[gt+4]=fe,a[gt+5]=fe,a[gt+6]=0,a[gt+7]=fe,r[j]=lt,r[j+1]=lt,r[j+2]=Z,r[j+3]=Z;const ne=Ft?H:0;l[j]=ne,l[j+1]=ne,l[j+2]=nt,l[j+3]=nt;const Le=K?1:0;return c[j]=Le,c[j+1]=Le,c[j+2]=Le,c[j+3]=Le,h[j]=ht,h[j+1]=ht,h[j+2]=xt,h[j+3]=xt,ft&&ft.set(bt,jt,Gt),Q&&Q.set(V,Rt,F),U===0&&(I=P),U=Math.min(e,U+1),P=(P+1)%e,!0}function L(Y){if(C.uniforms.uTime.value=Y,U>0){const X=U>=e,$=X?0:I,q=X?e:Math.min(U,e-I),rt=X?0:U-q;for(let k=0;k<D.length;k++){const R=D[k],N=4*R.itemSize;R.clearUpdateRanges(),R.addUpdateRange($*N,q*N),rt>0&&R.addUpdateRange(0,rt*N),R.needsUpdate=!0}U=0,I=-1}}function G(Y,X){Y&&C.uniforms.uFogColor.value.copy(Y),X&&C.uniforms.uTint.value.copy(X)}return{mesh:y,addTrailSegment:w,update:L,setTimeColors:G}}const kw=`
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
`,Vw=`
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
`;function Gw(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),r=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);a.fill(-1e3),r.fill(.5);const h=new li,d=(L,G)=>{const Y=new $e(L,G);return Y.setUsage(ra),Y},p=d(s,3),x=d(o,3),v=d(a,1),_=d(r,1),f=d(l,1),m=d(c,1);h.setAttribute("position",p),h.setAttribute("aVel",x),h.setAttribute("aBirth",v),h.setAttribute("aLife",_),h.setAttribute("aSize",f),h.setAttribute("aAlpha",m),h.boundingSphere=new $o(new S(0,35,0),340);const E=new Rs({vertexShader:kw,fragmentShader:Vw,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),C=new q0(h,E);C.name="SnowSprayParticles",C.frustumCulled=!1,C.renderOrder=3;let y=0,P=-1,I=0;const U=[p,x,v,_,f,m];function D(L,G,Y,X,$,q,rt,k,R,N){const H=y,nt=H*3;s[nt]=L,s[nt+1]=G,s[nt+2]=Y,o[nt]=X,o[nt+1]=$,o[nt+2]=q,a[H]=N,r[H]=k,l[H]=rt,c[H]=R,I===0&&(P=y),I=Math.min(t,I+1),y=(y+1)%t}function b(L,G){if(E.uniforms.uTime.value=L,G>0&&(E.uniforms.uViewportH.value=G),I>0){const Y=I>=t,X=Y?0:P,$=Y?t:Math.min(I,t-P),q=Y?0:I-$;for(let rt=0;rt<U.length;rt++){const k=U[rt],R=k.itemSize;k.clearUpdateRanges(),k.addUpdateRange(X*R,$*R),q>0&&k.addUpdateRange(0,q*R),k.needsUpdate=!0}I=0,P=-1}}function w(L,G){L&&E.uniforms.uFogColor.value.copy(L),G&&E.uniforms.uTint.value.copy(G)}return{points:C,emit:D,update:b,setTimeColors:w,maxDist:e}}function gr(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let a=0,r=0;for(const c of i){const h=c.attributes.position.count;if(n.set(c.attributes.position.array,a*3),s.set(c.attributes.normal.array,a*3),c.index){const d=c.index.array;for(let p=0;p<d.length;p++)o[r+p]=d[p]+a;r+=d.length}else{for(let d=0;d<h;d++)o[r+d]=a+d;r+=h}a+=h}const l=new li;return l.setAttribute("position",new $e(n,3)),l.setAttribute("normal",new $e(s,3)),l.setIndex(new $e(o,1)),l}function Eu(i){let t=0,e=0;for(const h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),a=new Uint32Array(e);let r=0,l=0;for(const h of i){const d=h.attributes.position.count;if(n.set(h.attributes.position.array,r*3),s.set(h.attributes.normal.array,r*3),o.set(h.attributes.color.array,r*3),h.index){const p=h.index.array;for(let x=0;x<p.length;x++)a[l+x]=p[x]+r;l+=p.length}else{for(let p=0;p<d;p++)a[l+p]=r+p;l+=d}r+=d}const c=new li;return c.setAttribute("position",new $e(n,3)),c.setAttribute("normal",new $e(s,3)),c.setAttribute("color",new $e(o,3)),c.setIndex(new $e(a,1)),c}function Hw(i,t,e,n,s,o){const a=new qe(t,e,n);a.applyMatrix4(o);const r=a.attributes.position.count,l=new Float32Array(r*3);for(let c=0;c<r;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;a.setAttribute("color",new $e(l,3)),i.push(a)}function ac(i,t){const e=i.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++)n[s*3]=t.r,n[s*3+1]=t.g,n[s*3+2]=t.b;return i.setAttribute("color",new $e(n,3)),i}function xr(i,t,e,n,s,o=null){const a=new qe(t,e,n);a.applyMatrix4(s),o&&ac(a,o),i.push(a)}function Ww(i,t,e,n,s,o,a=null){const r=t*.5,l=e*.5,c=s+n,h=new Float32Array([-r,s,l,-r,c,0,-r,s,-l,r,s,-l,r,c,0,r,s,l]),d=new li;d.setAttribute("position",new $e(h,3)),d.computeVertexNormals(),d.applyMatrix4(o),a&&ac(d,a),i.push(d)}function Xw(i,t,e,n,s,o,a,r=null){const l=[[0,e,s],[t,e,o],[t,0,s],[t,-e,o],[0,-e,s],[-t,-e,o],[-t,0,s],[-t,e,o]],c=[];for(let d=0;d<8;d++){const[p,x,v]=l[d],[_,f,m]=l[(d+1)%8];c.push(p,n,x,_,n,f,_,m,f,p,n,x,_,m,f,p,v,x)}const h=new li;h.setAttribute("position",new xi(c,3)),h.computeVertexNormals(),h.applyMatrix4(a),r&&ac(h,r),i.push(h)}function Kp(i,t,e,n,s,o,a,r,l=null){const c=n+o,h=c+a,d=n,p=n+a,x=n+s,v=x+a,_=[[0,e,d,p],[t,e,x,v],[t,0,d,p],[t,-e,x,v],[0,-e,d,p],[-t,-e,x,v],[-t,0,d,p],[-t,e,x,v]],f=[];for(let E=0;E<8;E++){const[C,y,P,I]=_[E],[U,D,b,w]=_[(E+1)%8];f.push(0,h,0,C,I,y,U,w,D),f.push(0,c,0,U,b,D,C,P,y),f.push(C,P,y,U,b,D,U,w,D,C,P,y,U,w,D,C,I,y)}const m=new li;m.setAttribute("position",new xi(f,3)),m.computeVertexNormals(),m.applyMatrix4(r),l&&ac(m,l),i.push(m)}function vr(i,t,e,n,s,o=5,a=null){const r=new S().subVectors(e,t),l=r.length();if(l<1e-4)return;const c=new Ni(s,n,l,o),h=new S().addVectors(t,e).multiplyScalar(.5),d=new Zi().setFromUnitVectors(new S(0,1,0),r.normalize());c.applyMatrix4(new Dn().compose(h,d,new S(1,1,1))),a&&ac(c,a),i.push(c)}const Yw=`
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
`,qw=`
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
`;function Zw(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new sc(1,1),s=new gv;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),a=new Float32Array(e),r=new Float32Array(e);let l=0;for(let d=0;d<i.length;d++){const p=i[d];for(let x=0;x<t;x++)o[l*3]=p.x,o[l*3+1]=p.y,o[l*3+2]=p.z,a[l]=(x/t+d*.173%1)%1,r[l]=(d*19+x*37)%97/97,l++}s.setAttribute("aOrigin",new fo(o,3)),s.setAttribute("aPhase",new fo(a,1)),s.setAttribute("aSeed",new fo(r,1)),s.boundingSphere=new $o(new S(0,35,0),340);const c=new Rs({vertexShader:Yw,fragmentShader:qw,uniforms:{uTime:{value:0},uFogColor:{value:new Ut("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1}),h=new en(s,c);return h.name="HutChimneySmoke",h.frustumCulled=!1,h.renderOrder=3,{mesh:h,mat:c}}function jw(i,t,e,n=null,s={}){const o=!!(s!=null&&s.enableExpHutBreak),a=new Ss;a.name="TrostianLandmarks";const r=[],l=[],c=[],h=[],d=[],p=[],x=[],v=[],_=[],f=new Zi,m=new S(1,1,1),E=new Dn;new S;const C=new no,y=["#563d2b","#4d3727","#5f4430","#483426"].map(W=>new Ut(W)),P=new Ut("#3d3834"),I=new Ut("#2e2118"),U=new Ut,D=new Ut,b=i.huts||[],w=W=>{let T=0;for(let _t=0;_t<W.length;_t++)T+=W[_t].attributes.position.count;return T};for(let W=0;W<b.length;W++){const T=o?w(r):0,_t=o?w(l):0,wt=o?w(c):0,St=o?w(h):0;try{const At=b[W],[se,,Tt]=At.pos,z=e(se,Tt),A=At.length_u,st=At.width_u,bt=At.height_u,Gt=At.yaw||0;U.copy(y[W%y.length]),D.copy(U).multiplyScalar(.86);const V=new Dn().compose(new S(se,z,Tt),f.setFromAxisAngle(new S(0,1,0),Gt),m),F=(gt,Vt,fe,ne,Le,nn,cn,Ne=0,On=0,Fe=0,Hn=null)=>{C.set(Ne,On,Fe,"YXZ"),E.compose(new S(Vt,fe,ne),new Zi().setFromEuler(C),m),E.premultiply(V),xr(gt,Le,nn,cn,E,Hn)};if(At.roof_style==="inverted"){F(r,0,-.24,0,A*1.02,.58,st*1.02,0,0,0,P),F(r,0,bt*.5+.03,0,A*.96,bt,st*.96,0,0,0,U);const gt=A*.48,Vt=st*.48,fe=1.18,ne=gt*fe,Le=Vt*fe,nn=bt+.02,cn=.32,Ne=.09,On=1/fe,Fe=nn+(1-On)*Ne,Hn=Fe+On*cn;Xw(r,gt,Vt,bt+.02,Fe,Hn,V,U),Kp(r,ne,Le,nn-.01,cn,Ne,.045,V,D),Kp(c,ne*1.03,Le*1.03,nn+.032,cn,Ne,.058,V);const vi=.46,zn=.36,sn=st*.72,mn=A*.48+vi*.5-.03,kn=-st*.08,yi=.26,Un=(vi+.12)/Math.cos(yi),Ji=zn+.05;F(r,mn,-.22,kn,vi*1.04,.56,sn*1.04,0,0,0,P),F(r,mn,zn*.5+.03,kn,vi,zn,sn,0,0,0,U),F(r,mn+.02,Ji,kn,Un,.036,sn*1.12,0,0,-yi,D),F(c,mn+.02,Ji+.036,kn,Un*1.04,.05,sn*1.14,0,0,-yi);const ts=bt*.68+.03;for(const ei of[-A*.31,-A*.15])F(h,ei,ts,st*.485,.17,.14,.02);for(const ei of[A*.11,A*.24,A*.37])F(h,ei,ts,st*.485,.11,.11,.02);for(const ei of[-A*.28,0,A*.28])F(h,ei,ts,-st*.485,.15,.13,.02);F(r,-A*.25,bt*.26+.03,st*.485,.38,bt*.46,.03,0,0,0,I),F(r,mn,zn*.38+.03,kn+sn*.505,.14,zn*.68,.025,0,0,0,I);const Ti=A*.24,ji=-st*.2,bn=Math.abs(Ti)/ne,es=Math.abs(ji)/Le,Bi=nn+(1-Math.max(bn,es))*Ne+Math.min(bn,es)*cn+.16;F(l,Ti,Bi,ji,.065,.28,.065),At.has_smoke!==!1&&_.push(new S(Ti,Bi+.16,ji).applyMatrix4(V));continue}F(r,0,-.22,0,A*1.02,.56,st*1.02,0,0,0,P),F(r,0,bt*.5+.03,0,A*.96,bt,st*.96,0,0,0,U);const ct=.5,it=st*.62,jt=Math.sin(ct)*it*.5,Rt=Math.cos(ct)*it*.5,Ft=bt+.02+jt;Ww(r,A*.96,st*.96,jt*1.9,bt+.02,V,U),F(r,0,Ft,-Rt,A*1.12,.04,it,-ct,0,0,D),F(r,0,Ft,Rt,A*1.12,.04,it,ct,0,0,D),F(c,0,Ft+.038,-Rt,A*1.14,.055,it*1.04,-ct,0,0),F(c,0,Ft+.038,Rt,A*1.14,.055,it*1.04,ct,0,0),F(c,0,bt+.05+jt*2,0,A*1.14,.055,.1);const xe=Math.min(.18,A*.22),ue=Math.min(.16,bt*.34),$t=bt*.55+.03,me=A>1.1?2:1;for(let gt=0;gt<me;gt++){const Vt=me===1?A*.18:gt===0?-A*.24:A*.24;F(h,Vt,$t,st*.485,xe,ue,.02),F(h,Vt,$t,-st*.485,xe,ue,.02)}const Yt=me===2?0:-A*.18;F(r,Yt,bt*.34+.03,st*.485,Math.min(.16,A*.18),bt*.58,.025,0,0,0,I);const Ee=A*.22,j=Ft+jt+.1,Qt=-st*.14;F(l,Ee,j,Qt,.065,.28,.065),At.has_smoke!==!1&&_.push(new S(Ee,j+.16,Qt).applyMatrix4(V))}finally{o&&(d[W]={wood:[T,w(r)],dark:[_t,w(l)],snow:[wt,w(c)],win:[St,w(h)]})}}const L=i.mid_station;if(L!=null&&L.platform_pos||L!=null&&L.board_pos){const[W,,T]=L.platform_pos||L.board_pos,_t=L.platform_width_u||1,wt=L.platform_depth_u||.72,St=.48,At=L.platform_yaw??.29,se=e(W,T)+.14,Tt=new qe(_t,St,wt),z=ww(n),A=new en(Tt,z);A.name="MidStationPlatform",A.position.set(W,se-St*.5,T),A.rotation.y=At,A.castShadow=!0,A.receiveShadow=!0,a.add(A)}if(i.radio_tower){const W=i.radio_tower,[T,,_t]=W.pos,wt=e(T,_t),St=W.height_u||5,At=W.base_half_u||.34,se=.09,Tt=6,z=(V,F,ct)=>{const it=he.lerp(At,se,V);return new S(T+F*it,wt+V*St,_t+ct*it)},A=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[V,F]of A){const ct=new S(T+V*(At+.03),wt-.35,_t+F*(At+.03)),it=z(1,V,F);vr(p,ct,it,.032,.02,5)}for(let V=0;V<Tt;V++){const F=V/Tt,ct=(V+1)/Tt;for(let it=0;it<4;it++){const[jt,Rt]=A[it],[Ft,xe]=A[(it+1)%4],ue=z(F,jt,Rt),$t=z(F,Ft,xe),me=z(ct,jt,Rt),Yt=z(ct,Ft,xe);vr(p,me,Yt,.016,.016,4),vr(p,ue,Yt,.012,.012,4),vr(p,$t,me,.012,.012,4)}}for(const V of[.78,.94]){const F=wt+St*V,ct=he.lerp(At,se,V)*2.55;E.makeTranslation(T,F,_t),xr(p,ct,.03,ct,E);const it=V>.9?4:3;for(let jt=0;jt<it;jt++){const Rt=jt/it*Math.PI*2+V,Ft=ct*.52;E.compose(new S(T+Math.cos(Rt)*Ft,F+.14,_t+Math.sin(Rt)*Ft),f.setFromAxisAngle(new S(0,1,0),-Rt),m),xr(x,.04,.24,.08,E)}}vr(p,new S(T,wt+St,_t),new S(T,wt+St+.68,_t),.018,.008,5),E.makeTranslation(T+.56,wt+.12,_t+.36),xr(p,.38,.34,.32,E);const st=new oc(.036,8,6),bt=new Qn({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),Gt=new en(st,bt);Gt.position.set(T,wt+St+.69,_t),a.add(Gt),a.userData.beaconMat=bt}if(i.bridge){const W=i.bridge,T=new S(...W.p0),_t=new S(...W.p1),wt=new S().subVectors(_t,T),St=Math.hypot(wt.x,wt.z),At=new S(wt.x/St,0,wt.z/St),se=new S(-At.z,0,At.x),Tt=Math.atan2(At.x,At.z),z=W.width_u||.3,A=z*.5,st=Math.max(T.y,_t.y),bt=new S((T.x+_t.x)*.5,st,(T.z+_t.z)*.5),Gt=new Zi().setFromAxisAngle(new S(0,1,0),Tt),V=new Ut("#5c4330");E.compose(new S(bt.x,st,bt.z),Gt,m),xr(r,z,.055,St,E,V),E.compose(new S(bt.x,st+.042,bt.z),Gt,m),xr(c,z*.88,.032,St,E);const F=(it,jt=0,Rt=0)=>new S(he.lerp(T.x,_t.x,it)+se.x*jt,st+Rt,he.lerp(T.z,_t.z,it)+se.z*jt),ct=.14;for(const it of[-1,1]){const jt=it*(A-.014);for(let Rt=0;Rt<5;Rt++){const Ft=.06+Rt/4*.88;vr(r,F(Ft,jt,-.02),F(Ft,jt,ct),.013,.013,4,V)}vr(r,F(.06,jt,ct),F(.94,jt,ct),.012,.012,4,V)}}const G=[],Y=[],X=[],$=new Ut,q=i.cars||[];for(let W=0;W<q.length;W++){const T=q[W],_t=W===1||W===2,[wt,,St]=T.pos,At=T.yaw||0,se=T.length_u||.45,Tt=T.width_u||.19,z=T.height_u||.18,A=Math.sin(At),st=Math.cos(At),bt=st,Gt=-A,V=e(wt,St),F=e(wt+A*.18,St+st*.18),ct=e(wt-A*.18,St-st*.18),it=e(wt+bt*.08,St+Gt*.08),jt=e(wt-bt*.08,St-Gt*.08),Rt=Math.atan2(ct-F,.36),Ft=Math.atan2(it-jt,.16),xe=Math.max(V,.5*(F+ct),.5*(jt+it));C.set(Rt,At,Ft,"YXZ");const ue=new Dn().compose(new S(wt,xe,St),f.setFromEuler(C),m),$t=(Qt,gt,Vt,fe,ne,Le,nn,cn=!1)=>{E.makeTranslation(gt,Vt,fe),E.premultiply(ue),cn?Hw(Qt,ne,Le,nn,$,E):xr(Qt,ne,Le,nn,E)},me=_t?G:v,Yt=_t?Y:l,Ee=_t?X:h;$.set(T.color||"#4a5d42"),$t(me,0,z*.42,0,Tt,z*.48,se,!0),$t(me,0,z*.8,-se*.07,Tt*.88,z*.38,se*.54,!0),$t(Yt,0,z*.78,-se*.07,Tt*.9,z*.24,se*.5);const j=z*.36;for(const Qt of[-1,1])for(const gt of[-1,1])$t(Yt,Qt*(Tt*.46),j*.44,gt*(se*.31),Tt*.14,j,j*1.15);$t(c,0,z*1.005,-se*.07,Tt*.82,.018,se*.48);for(const Qt of[-1,1])$t(Ee,Qt*(Tt*.32),z*.44,se*.505,Tt*.18,z*.14,.015)}let rt=null;if(r.length>0){const W=new Qn({color:16777215,vertexColors:!0,roughness:.86,metalness:.02});rt=new en(Eu(r),W),rt.castShadow=!0,rt.receiveShadow=!0,a.add(rt)}let k=null,R=null;l.length>0&&(k=new Qn({color:2959654,roughness:.88,metalness:.12}),R=new en(gr(l),k),R.castShadow=!0,R.receiveShadow=!0,a.add(R));let N=null;if(c.length>0){const W=new Qn({color:15857404,roughness:.62,metalness:.02});N=new en(gr(c),W),N.castShadow=!0,N.receiveShadow=!0,a.add(N)}let H=null,nt=null;if(h.length>0&&(H=new Qn({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3}),nt=new en(gr(h),H),a.add(nt)),p.length>0){const W=t||new Qn({color:8423826,roughness:.62,metalness:.45}),T=new en(gr(p),W);T.castShadow=!0,T.receiveShadow=!0,a.add(T)}if(x.length>0){const W=new Qn({color:13357786,roughness:.45,metalness:.2}),T=new en(gr(x),W);T.castShadow=!0,a.add(T)}let lt=null;if(v.length>0){lt=new Qn({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0});const W=new en(Eu(v),lt);W.castShadow=!0,W.receiveShadow=!0,a.add(W)}const Z=new Ss;if(Z.name="WinterOnlyCars",G.length>0&&lt){const W=new en(Eu(G),lt);W.castShadow=!0,W.receiveShadow=!0,Z.add(W)}if(Y.length>0&&k){const W=new en(gr(Y),k);W.castShadow=!0,W.receiveShadow=!0,Z.add(W)}if(X.length>0&&H){const W=new en(gr(X),H);Z.add(W)}a.add(Z);let K=null,ht=null;if(_.length>0){const W=Zw(_);W.mesh&&(a.add(W.mesh),ht=W.mesh,K=W.mat)}function xt(W){if(K&&(K.uniforms.uTime.value=W),a.userData.beaconMat){const T=.7+1.3*Math.max(0,Math.sin(W*2.8));a.userData.beaconMat.emissiveIntensity=T}}function ut(W){H&&(H.emissiveIntensity=W)}function at(W,T){K&&(W&&K.uniforms.uFogColor.value.copy(W),T&&K.uniforms.uTint.value.copy(T))}function ft(W){N&&(N.visible=!!W)}function Q(W){const T=W==="summer";ht&&(ht.visible=!T),Z.visible=!T}function te(W){if(!o)return;const T=d[W];if(!T)return;const _t=(wt,St)=>{if(!wt||!St||St[1]<=St[0])return;const At=wt.geometry.attributes.position;At.array.fill(0,St[0]*3,St[1]*3),At.needsUpdate=!0};_t(rt,T.wood),_t(R,T.dark),_t(N,T.snow),_t(nt,T.win)}return{group:a,updateLandmarks:xt,setNightGlow:ut,setTimeColors:at,setSnowVisible:ft,setSeason:Q,hideHut:te}}function Kw(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function $w(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function $p(i,t,e){return i+$w(t-i)*e}function Jc(i,t,e,n,s,o){const a=new Ss;a.position.set(e,s,n);const r=o?.054:.058,l=new qe(.028,r,o?.03:.038);l.translate(0,-r*.5,0);const c=new en(l,i);c.castShadow=!0,c.receiveShadow=!0,a.add(c);const h=new Ss;h.position.set(0,-r,o?0:-.004),a.add(h);const d=o?.048:.05,p=new qe(.022,d,.024);p.translate(0,-d*.5,0);const x=new en(p,t);x.castShadow=!0,x.receiveShadow=!0,h.add(x);const v=new qe(.025,.016,.034);v.translate(0,-d-.004,.008);const _=new en(v,t);return _.castShadow=!0,h.add(_),{hip:a,knee:h,meshes:[c,x,_]}}function Qw(){const i=new Ss;i.name="MountainDog";const t=new Qn({color:"#b87c3c",roughness:.78,metalness:.03}),e=new Qn({color:"#4b311d",roughness:.8,metalness:.03}),n=new Qn({color:"#e0c294",roughness:.82,metalness:.02}),s=new Qn({color:"#121114",roughness:.45,metalness:.08}),o=new Qn({color:"#8c1f1f",roughness:.55,metalness:.08}),a=new ca({colorWrite:!1,depthWrite:!1}),r=.108,l=new Ss;l.position.set(0,r,0),i.add(l);const c=[],h=W=>(W.castShadow=!0,W.receiveShadow=!0,c.push(W),W),d=new en(new oc(.24,8,6),a);d.position.set(0,.035,.01),l.add(d),c.push(d);const p=new qe(.098,.086,.132),x=h(new en(p,t));x.position.set(0,.006,.048),l.add(x);const v=new qe(.09,.07,.052),_=h(new en(v,n));_.position.set(0,-.005,.098),l.add(_);const f=new qe(.084,.076,.122),m=h(new en(f,t));m.position.set(0,.008,-.058),l.add(m);const E=new qe(.092,.02,.142),C=h(new en(E,e));C.position.set(0,.044,-.008),l.add(C);const y=new Ss;y.position.set(0,.038,.096),l.add(y);const P=new Ni(.034,.046,.068,6);P.rotateX(.42);const I=h(new en(P,t));I.position.set(0,.022,.015),y.add(I);const U=new Ni(.039,.042,.018,7);U.rotateX(.42);const D=h(new en(U,o));D.position.set(0,.02,.016),y.add(D);const b=new qe(.07,.06,.072),w=h(new en(b,t));w.position.set(0,.06,.038),y.add(w);const L=new qe(.042,.022,.06),G=h(new en(L,n));G.position.set(0,.042,.088),y.add(G);const Y=new qe(.04,.022,.058),X=h(new en(Y,e));X.position.set(0,.056,.088),y.add(X);const $=h(new en(new qe(.021,.016,.016),s));$.position.set(0,.056,.118),y.add($);const q=new Oo(.022,.056,3);q.scale(1,1,.45),q.rotateZ(.2),q.rotateX(.14);const rt=h(new en(q,t));rt.position.set(-.025,.11,.03),y.add(rt);const k=new Oo(.013,.026,3);k.scale(1,1,.45),k.rotateZ(.2),k.rotateX(.14);const R=h(new en(k,e));R.position.set(-.029,.126,.032),y.add(R);const N=new Oo(.022,.056,3);N.scale(1,1,.45),N.rotateZ(-.2),N.rotateX(.14);const H=h(new en(N,t));H.position.set(.025,.11,.03),y.add(H);const nt=new Oo(.013,.026,3);nt.scale(1,1,.45),nt.rotateZ(-.2),nt.rotateX(.14);const lt=h(new en(nt,e));lt.position.set(.029,.126,.032),y.add(lt);const Z=new Ss;Z.position.set(0,.032,-.112),l.add(Z);const K=new Oo(.022,.105,5);K.rotateX(-Math.PI*.5+.55),K.translate(0,.025,-.042);const ht=h(new en(K,t));Z.add(ht);const xt=new Oo(.015,.046,5);xt.rotateX(-Math.PI*.5+.72),xt.translate(0,.052,-.088);const ut=h(new en(xt,e));Z.add(ut);const at=Jc(t,n,-.036,.08,-.012,!0),ft=Jc(t,n,.036,.08,-.012,!0),Q=Jc(t,n,-.033,-.084,-.01,!1),te=Jc(t,n,.033,-.084,-.01,!1);for(const W of[at,ft,Q,te])l.add(W.hip),c.push(...W.meshes);return{root:i,bodyPivot:l,headPivot:y,tailPivot:Z,legs:{fl:at,fr:ft,bl:Q,br:te},pickableMeshes:c,baseBodyY:r}}function Jw({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:a=null}){var Q,te,W;const l=new Map,c=(T,_t)=>T+2048<<14^_t+2048;if(n&&n.length>=3)for(let T=0;T<n.length;T+=3){const _t=n[T],wt=n[T+1],St=Math.max(.24,n[T+2]*.56),At=Math.floor(_t/2),se=Math.floor(wt/2),Tt=c(At,se);let z=l.get(Tt);z||(z=[],l.set(Tt,z)),z.push({x:_t,z:wt,r:St})}const h=[];if(e!=null&&e.huts)for(const T of e.huts){if(!T.pos)continue;const _t=Math.hypot(T.length_u||1,T.width_u||.7)*.5+.28;h.push({x:T.pos[0],z:T.pos[2],r:_t})}if((Q=e==null?void 0:e.radio_tower)!=null&&Q.pos){const T=e.radio_tower.pos;h.push({x:T[0],z:T[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((te=e==null?void 0:e.mid_station)!=null&&te.board_pos){const T=e.mid_station.board_pos;h.push({x:T[0],z:T[2],r:.65})}if(t)for(const T of t)for(const _t of T.pylons||[])_t.pos&&h.push({x:_t.pos[0],z:_t.pos[2],r:_t.is_station?.65:.34});function d(T,_t,wt=.2){const St=Math.floor(T/2),At=Math.floor(_t/2);for(let se=-1;se<=1;se++)for(let Tt=-1;Tt<=1;Tt++){const z=l.get(c(St+se,At+Tt));if(z)for(let A=0;A<z.length;A++){const st=z[A];if(Math.hypot(T-st.x,_t-st.z)<st.r+wt)return!1}}for(let se=0;se<h.length;se++){const Tt=h[se];if(Math.hypot(T-Tt.x,_t-Tt.z)<Tt.r+wt)return!1}return!0}const p=[];for(const T of t||[]){const _t=T.id===1?!yf.CENTER_1:T.id===8?!yf.CENTER_2:!!T.inactive;if(T.type!=="chair_lift"&&T.type!=="rope_tow"&&!_t&&T.bot_3&&p.push(new S(T.bot_3[0],T.bot_3[1],T.bot_3[2])),(W=T.mid_station)!=null&&W.board_pos){const wt=T.mid_station.board_pos;p.push(new S(wt[0],wt[1],wt[2]))}}const x=[];for(const T of(i==null?void 0:i.routes)||[]){if(T.from_lift!==1&&T.to_lift!==1)continue;const _t=T.points||[];for(let wt=0;wt<_t.length;wt+=2){const St=_t[wt];if(St[1]>=55.5&&St[0]>=-80.5&&St[0]<=-60&&St[2]>=50&&St[2]<=63){const At=wt>0?_t[wt-1]:_t[Math.min(_t.length-1,wt+1)],se=wt+1<_t.length?_t[wt+1]:St,Tt=se[0]-At[0],z=se[2]-At[2],A=Math.hypot(Tt,z)||1,st=-z/A,bt=Tt/A,Gt=St[3]??.24,V=St[4]??Gt,F=[0];(Gt>.6||V>.6)&&F.push(-Math.min(Gt*.55,1.4),Math.min(V*.55,1));for(const ct of F){const it=St[0]+st*ct,jt=St[2]+bt*ct,Rt=s(it,jt);Rt>=55.5&&d(it,jt,.25)&&x.push(new S(it,Rt,jt))}}}}if(x.length===0){const T=s(-69,56.8);x.push(new S(-69,T,56.8))}let v=x[0],_=1/0;for(const T of x){const _t=(T.x+71.5)*(T.x+71.5)+(T.z-57.5)*(T.z-57.5);_t<_&&(_=_t,v=T)}const f=Qw(),m=v.clone();m.y=s(m.x,m.z),f.root.position.copy(m);const E=1.22,C=E*.25,y=E*.5,P=4,I=6,U=7.5;let D="PATROLLING",b=C,w=1.2,L=0,G=0,Y=0,X=0,$=0,q=x[Math.floor(Math.random()*x.length)].clone(),rt=0,k=0,R=null;const N=new S;function H(T,_t,wt=null){let St=null,At=_t*_t;for(let se=0;se<T.length;se++){const Tt=T[se];if(Tt===wt||Tt.state!=="SKIING"||Tt.isGhost||Tt.isPedestrian)continue;const z=Tt.pos.x-m.x,A=Tt.pos.z-m.z,st=z*z+A*A;st<At&&(At=st,St=Tt)}return St}function nt(){let T=x[Math.floor(Math.random()*x.length)];for(let _t=0;_t<6;_t++){const wt=x[Math.floor(Math.random()*x.length)];if(wt.distanceToSquared(m)>4){T=wt;break}}q.copy(T),k=0}function lt(){if(m.y<25.5)return!0;for(let T=0;T<p.length;T++){const _t=p[T],wt=m.x-_t.x,St=m.z-_t.z;if(wt*wt+St*St<U*U)return!0}return!1}function Z(T,_t){let wt=T-m.x,St=_t-m.z;const At=Math.hypot(wt,St)||1;let se=wt/At,Tt=St/At,z=0,A=0;const st=(F,ct,it)=>{const jt=m.x-F,Rt=m.z-ct,Ft=Math.hypot(jt,Rt)||.001,xe=it+.16,ue=xe+.85;if(Ft<ue){const $t=jt/Ft,me=Rt/Ft,Yt=Math.pow((ue-Ft)/(ue-xe+.25),1.6)*2.2,Ee=-me,j=$t,Qt=Ee*se+j*Tt>=0?1:-1;z+=$t*Yt+Ee*Qt*Yt*1.15,A+=me*Yt+j*Qt*Yt*1.15}},bt=Math.floor(m.x/2),Gt=Math.floor(m.z/2);for(let F=-1;F<=1;F++)for(let ct=-1;ct<=1;ct++){const it=l.get(c(bt+F,Gt+ct));if(it)for(let jt=0;jt<it.length;jt++)st(it[jt].x,it[jt].z,it[jt].r)}for(let F=0;F<h.length;F++)st(h[F].x,h[F].z,h[F].r);se+=z,Tt+=A;const V=Math.hypot(se,Tt)||1;return[se/V,Tt/V]}function K(){const T=(St,At,se)=>{const Tt=m.x-St,z=m.z-At,A=Math.hypot(Tt,z),st=se+.12;if(A<st){const bt=A>1e-4?Tt/A:1,Gt=A>1e-4?z/A:0;m.x=St+bt*st,m.z=At+Gt*st}},_t=Math.floor(m.x/2),wt=Math.floor(m.z/2);for(let St=-1;St<=1;St++)for(let At=-1;At<=1;At++){const se=l.get(c(_t+St,wt+At));if(se)for(let Tt=0;Tt<se.length;Tt++)T(se[Tt].x,se[Tt].z,se[Tt].r)}for(let St=0;St<h.length;St++)T(h[St].x,h[St].z,h[St].r)}function ht(T,_t,wt){if(!a||!wt)return;const St=m.x-wt.x,At=m.y-wt.y,se=m.z-wt.z,Tt=a.maxDist;if(St*St+At*At+se*se>Tt*Tt)return;const z=.72+.72*Math.max(0,Math.sin(G)),A=Math.min(1.45,b/E*1.25*z);$+=T*(42+110*A),$>14&&($=14);const st=Math.floor($);if(st<=0)return;$-=st;const bt=Math.sin(w),Gt=Math.cos(w),V=Gt,F=-bt,ct=Math.cos(L),it=Math.sin(L),jt=-ct*bt,Rt=it,Ft=-ct*Gt;for(let xe=0;xe<st;xe++){const ue=(xe+.5)/st,$t=b*T*ue,me=_t-T*ue,Yt=.065+(Math.random()-.5)*.03,j=((xe&1)===0?-.045:.045)+(Math.random()-.5)*.045,Qt=m.x+bt*Yt+jt*$t+V*j,gt=m.z+Gt*Yt+Ft*$t+F*j,Vt=s(Qt,gt)+.012+Math.random()*.016,fe=.24+Math.random()*.22+.24*A,ne=(Math.random()-.5)*.1,Le=jt*fe+V*ne,nn=Rt*fe+.06+Math.random()*.05,cn=Ft*fe+F*ne,Ne=.058+.048*Math.min(1.2,A),On=.36+.36*Math.min(1.2,A),Fe=Math.min(.56,.26+.26*A);a.emit(Qt,Vt,gt,Le,nn,cn,Ne,On,Fe,me)}}function xt(T,_t,wt){const St=Math.min(1,wt/E),se=D==="CHASING"&&St>.35?1:0,Tt=D==="FORCE_RETURN"?1:0;Y+=(se-Y)*Math.min(1,T*7),X+=(Tt-X)*Math.min(1,T*6);const z=he.lerp(7.5,16.5,Y+X*.35);wt>.02&&(G+=T*z*(.45+.75*St));const A=Kw(.02,.12,wt),st=(1-Y)*Math.min(1,wt/Math.max(.05,C))*A,bt=Y*A,Gt=Math.max(0,Math.sin(G))*.088*bt,V=Math.abs(Math.sin(G*2))*.012*st*(1-X*.3),F=Math.abs(Math.sin(G))*.024*X*(1-bt);f.bodyPivot.position.y=f.baseBodyY+Gt+V+F;const ct=-Math.cos(G)*.25*bt;f.bodyPivot.rotation.x=ct;const it=D==="PATROLLING"?.16+Math.sin(_t*2.1)*.06:0;f.headPivot.rotation.x=-ct*.62+it,f.headPivot.rotation.y=D==="PATROLLING"?Math.sin(_t*1.4)*.14:0;const jt=D==="CHASING"?13:4.5,Rt=D==="CHASING"?.42:.2;f.tailPivot.rotation.y=Math.sin(_t*jt)*Rt,f.tailPivot.rotation.x=he.lerp(.15,-.28,bt)+Math.sin(G)*.18*bt;const Ft={fl:G,br:G+.35,fr:G+Math.PI,bl:G+Math.PI+.35},xe={fl:G,fr:G+.48,bl:G+Math.PI+.15,br:G+Math.PI+.62},ue=($t,me,Yt)=>{const Ee=Ft[me],j=xe[me],Qt=Math.sin(Ee)*(X>.3?.52:.36)*st,gt=Math.sin(j)*.88*bt;$t.hip.rotation.x=-(Qt+gt);const Vt=Math.max(0,Math.cos(Ee))*.45*st,fe=Math.max(0,Math.cos(j))*(Yt?.85:.72)*bt;$t.knee.rotation.x=Yt?Vt+fe:-(Vt*.7+fe*.6)};ue(f.legs.fl,"fl",!0),ue(f.legs.fr,"fr",!0),ue(f.legs.bl,"bl",!1),ue(f.legs.br,"br",!1)}function ut(T,_t,wt,St=null){let At=C,se=q.x,Tt=q.z,z=2;if(D==="PATROLLING"){const F=H(wt,P);if(F)R=F,D="CHASING",rt=0;else{At=C,k+=T;const ct=Math.hypot(q.x-m.x,q.z-m.z),it=Math.max(18,ct/C+10);rt>0?(rt-=T,At=0):(ct<.5||k>it)&&(rt=.4+Math.random()*.9,nt(),At=0)}}if(D==="CHASING")if(z=2.8,lt())R=null,D="FORCE_RETURN",nt();else if(!R||R.state==="RIDING"||R.state==="QUEUE"||R.state==="QUEUE_MID")R=null,D="PATROLLING",nt();else{const F=Math.hypot(R.pos.x-m.x,R.pos.z-m.z);if(F>I)R=null,D="PATROLLING",nt();else if(R.state==="RESTING"||R.state==="BRAKING"){const ct=H(wt,P,R);ct?(R=ct,At=E,se=ct.pos.x+Math.sin(ct.yaw)*.35,Tt=ct.pos.z+Math.cos(ct.yaw)*.35):F<=.72?(At=0,se=R.pos.x,Tt=R.pos.z):(At=F>1.2?E*.65:C*1.4,se=R.pos.x,Tt=R.pos.z)}else At=F<.55?E*.55:E,se=R.pos.x+Math.sin(R.yaw)*.35,Tt=R.pos.z+Math.cos(R.yaw)*.35}if(D==="FORCE_RETURN"){At=y,z=2.2;const F=Math.hypot(q.x-m.x,q.z-m.z);k+=T,(F<1.2||k>95)&&(D="PATROLLING",nt()),se=q.x,Tt=q.z}if(b<At?b=Math.min(At,b+T*z):b=Math.max(At,b-T*Math.max(z,3)),b>.015){const[F,ct]=Z(se,Tt),it=Math.atan2(F,ct);w=$p(w,it,Math.min(1,T*(D==="CHASING"?9.5:6))),m.x+=Math.sin(w)*b*T,m.z+=Math.cos(w)*b*T,K()}else if(D==="CHASING"&&R){const F=Math.atan2(R.pos.x-m.x,R.pos.z-m.z);w=$p(w,F,Math.min(1,T*6))}m.y=s(m.x,m.z);const A=Math.sin(w),st=Math.cos(w),bt=s(m.x+A*.16,m.z+st*.16),Gt=s(m.x-A*.16,m.z-st*.16),V=Math.atan2(Gt-bt,.32);L+=(V-L)*Math.min(1,T*10),o(m.x,m.z,N),f.root.position.copy(m),f.root.rotation.order="YXZ",f.root.rotation.set(L,w,0),xt(T,_t,b),D==="CHASING"&&b>E*.45&&ht(T,_t,St)}function at(){return D==="CHASING"&&R?R.state!=="SKIING"&&b<.08?`Waiting by Skier #${R.id+1}`:`Chasing Skier #${R.id+1}`:D==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function ft(){return{state:D,speed:b,speedPct:Math.round(b/E*100),pos:m.toArray(),preyId:R?R.id:null,preyDist:R?Math.hypot(R.pos.x-m.x,R.pos.z-m.z):null}}return{group:f.root,pos:m,get yaw(){return w},pickableMeshes:f.pickableMeshes,update:ut,getStatusText:at,getStateSummary:ft}}function tS(i){const t=i?4:5,e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(a*2.3+.7)));e.push(Math.sin(r)*c,-.18,Math.cos(r)*c)}for(let a=0;a<t;a++){const r=a/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(a*2.7+1.1)));e.push(Math.sin(r)*c,.5,Math.cos(r)*c)}const s=t*2;e.push(0,1,0);for(let a=0;a<t;a++){const r=(a+1)%t,l=a,c=r,h=t+a,d=t+r;n.push(l,c,d),n.push(l,d,h),n.push(h,d,s)}const o=new li;return o.setAttribute("position",new xi(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function eS(){const i={value:0},t=new Qn({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function Tu(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function ol(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function nS({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,streamField:s=null,widthU:o,heightU:a,sampleTerrainY:r,sampleTerrainNormal:l=null,isMobile:c=!1}){const h=t.naturalWidth||t.width||1180,d=t.naturalHeight||t.height||1025,p=Tu(i,h,d),x=Tu(t,h,d),v=Tu(e,h,d),_=((n==null?void 0:n.huts)||[]).map(K=>({x:K.pos[0],z:K.pos[2],r2:Math.pow(Math.hypot(K.length_u||1,K.width_u||.7)*.56+.18,2)})),f=(K,ht)=>{for(let xt=0;xt<_.length;xt++){const ut=_[xt],at=K-ut.x,ft=ht-ut.z;if(at*at+ft*ft<ut.r2)return!0}return!!(s&&s.isNearStreamXZ(K,ht,.18))},m=8,E=8,C=o*.5,y=a*.5,P=o/m,I=a/E,U=Array.from({length:m*E},(K,ht)=>({id:`shrub_chunk_${ht%m}_${Math.floor(ht/m)}`,items:[],bounds:new Ho})),D=c?1.8:1.25,b=Math.floor((o-2)/D),w=Math.floor((a-2)/D);for(let K=0;K<w;K++)for(let ht=0;ht<b;ht++){const xt=(ol(ht,K)-.5)*D*.9,ut=(ol(ht+97,K+53)-.5)*D*.9,at=-C+1+(ht+.5)*D+xt,ft=-y+1+(K+.5)*D+ut,Q=Math.max(0,Math.min(h-1,Math.round((at/o+.5)*(h-1)))),W=(Math.max(0,Math.min(d-1,Math.round((ft/a+.5)*(d-1))))*h+Q)*4;if(x[W+1]>71||x[W+2]>199||v[W]>20||v[W+1]>20||v[W+2]>20)continue;const T=p[W],_t=p[W+1],wt=p[W+2];if((2*_t-T-wt)/(T+_t+wt+.001)<=.12||_t<=T+14)continue;const At=.5+.25*Math.sin(at*.23+ft*.17)+.25*Math.cos(at*.37-ft*.29+1.4),se=Math.max(-.08,Math.min(.12,(.45-(T+_t+wt)/765)*.4));if(At+se<=.46||f(at,ft))continue;const Tt=Math.max(0,Math.min(m-1,Math.floor((at+C)/P))),z=Math.max(0,Math.min(E-1,Math.floor((ft+y)/I))),A=r(at,ft),st=ol(ht*3+11,K*5+17),bt=ol(ht*7+29,K*2+41),Gt=ol(ht*5+61,K*11+73),V=ol(ht*13+3,K*17+9)*Math.PI*2,F=.165+bt*.12,ct=.082+st*.06,it=U[z*m+Tt];it.items.push({x:at,y:A,z:ft,rad:F,ht:ct,yaw:V,r:T,g:_t,b:wt,cRand:Gt}),it.bounds.expandByPoint(new S(at-F,A-.05,ft-F)),it.bounds.expandByPoint(new S(at+F,A+ct+.05,ft+F))}const L=tS(c),G=eS(),Y=new Ss;Y.name="BilberryShrubs",Y.visible=!1;const X=new ps,$=new S(0,1,0),q=new S(0,1,0),rt=new Zi,k=new Zi,R=new Ut,N=new Ut("#234729"),H=[];let nt=0;for(const K of U){const ht=K.items.length;if(ht===0)continue;nt+=ht;const xt=new Mi(L,G,ht);xt.name=K.id,xt.castShadow=!1,xt.receiveShadow=!0,xt.frustumCulled=!1;for(let ut=0;ut<ht;ut++){const at=K.items[ut];X.position.set(at.x,at.y-.008,at.z),l?(l(at.x,at.z,q),rt.setFromUnitVectors($,q),k.setFromAxisAngle($,at.yaw),X.quaternion.copy(rt).multiply(k)):X.rotation.set(0,at.yaw,0),X.scale.set(at.rad,at.ht,at.rad*(.86+at.cRand*.28)),X.updateMatrix(),xt.setMatrixAt(ut,X.matrix),R.setRGB(at.r/255,at.g/255,at.b/255,Vs),R.lerp(N,.1+at.cRand*.08),R.multiplyScalar(.84+at.cRand*.14),xt.setColorAt(ut,R)}xt.instanceMatrix.needsUpdate=!0,xt.instanceColor&&(xt.instanceColor.needsUpdate=!0),Y.add(xt),H.push({id:K.id,mesh:xt,count:ht,bounds:K.bounds.clone().expandByScalar(.25)})}function lt(K){const ht=Math.max(0,Math.min(1,K));G.userData.shrubScaleUniform.value=ht,Y.visible=ht>.001}function Z(K){if(Y.visible)for(let ht=0;ht<H.length;ht++){const xt=H[ht];xt.mesh.visible=K.isBoxInVisualView(xt.bounds)}}return{group:Y,shrubMat:G,chunks:H,totalShrubs:nt,setGrowth:lt,updateVisibility:Z}}function iS(){const i=new Oo(1.06,1,5,1,!0);return i.translate(0,.5,0),i}function sS(){const i=new Oo(1,.72,5,1,!0);i.translate(0,.36,0);const t=new Oo(.68,.56,5,1,!0);t.translate(0,.72,0);const e=i.attributes.position.array,n=i.attributes.normal.array,s=i.index.array,o=t.attributes.position.array,a=t.attributes.normal.array,r=t.index.array,l=i.attributes.position.count,c=new Float32Array(e.length+o.length),h=new Float32Array(n.length+a.length),d=new Uint32Array(s.length+r.length);c.set(e,0),c.set(o,e.length),h.set(n,0),h.set(a,n.length),d.set(s,0);for(let x=0;x<r.length;x++)d[s.length+x]=r[x]+l;const p=new li;return p.setAttribute("position",new $e(c,3)),p.setAttribute("normal",new $e(h,3)),p.setIndex(new $e(d,1)),p}const oS=130,aS=110,Yl=i=>i-Math.floor(i);function rS({chunksMeta:i,treesData:t,sampleTerrainY:e,isMobile:n,enableExpSnowStrip:s=!1}){const o=new Ss;o.name="ChunkedForest";const a=iS(),r=n?a:sS(),l=yw(s),c=i.ranges,h=c[0][0],d=c[0][1]-h,p=c[2][0],x=c[2][1]-p,v=c[3][0],_=c[3][1]-v,{xU16:f,zU16:m,hU8:E}=t,C=new Float32Array(i.totalTrees*3),y=new ps,P=new Ut,I=new Ho,U=[];for(const X of i.chunks){const $=new Mi(a,l,X.count);$.name=X.id,$.castShadow=!1,$.receiveShadow=!1,$.frustumCulled=!1;for(let k=0;k<X.count;k++){const R=X.offset+k,N=h+f[R]/65535*d,H=p+m[R]/65535*x,nt=e(N,H),lt=v+E[R]/255*_,Z=.25*lt,K=Yl(Math.sin(N*127.1+H*311.7)*43758.5453),ht=Yl(Math.sin(N*12.9898+H*78.233+K*37.719)*43758.5453),xt=Yl(Math.sin(N*39.3467+H*11.135+K*83.155)*24634.6345),ut=Yl(Math.sin(N*73.156+H*52.235+K*19.417)*61293.1234),at=Yl(Math.sin(N*27.482+H*91.714+K*61.903)*19283.7465),ft=lt*(.7+ht*.62)+.08,Q=Z*(.72+xt*.58),te=Q*(.94+at*.12),W=Q*(1.06-at*.12);C[R*3+0]=N,C[R*3+1]=H,C[R*3+2]=Q,y.position.set(N,nt-.16,H),y.rotation.set(0,K*Math.PI*2,0),y.scale.set(te,ft,W),y.updateMatrix(),$.setMatrixAt(k,y.matrix);const T=.33+ut*.11,_t=.3+at*.28,wt=.075+(.55*K+.45*(1-ut))*.125;P.setHSL(T,_t,wt),$.setColorAt(k,P)}$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),o.add($);const q=new Ho(new S(X.boundsMin[0],X.boundsMin[1]-.1,X.boundsMin[2]),new S(X.boundsMax[0],X.boundsMax[1],X.boundsMax[2]));I.union(q);const rt=q.clone().expandByScalar(4);U.push({id:X.id,offset:X.offset,mesh:$,isHigh:!1,count:X.count,baseCount:X.baseCount,extraCount:X.extraCount,bounds:q,cullBounds:rt})}let D=0,b=U.length;function w(X,{forceLow:$=!1}={}){D=0,b=0;for(let q=0;q<U.length;q++){const rt=U[q],k=X.isBoxInForestView(rt.cullBounds);if(rt.mesh.visible=k,k){if(!n)if($)rt.isHigh&&(rt.mesh.geometry=a,rt.isHigh=!1);else{const R=rt.bounds.distanceToPoint(X.camPos);rt.isHigh&&R>oS?(rt.mesh.geometry=a,rt.isHigh=!1):!rt.isHigh&&R<aS&&(rt.mesh.geometry=r,rt.isHigh=!0)}rt.isHigh?D+=1:b+=1,X.stats.treeChunksVisible+=1,X.stats.treesVisible+=rt.count}else X.stats.treeChunksCulled+=1,X.stats.treesCulled+=rt.count}}function L(){return{highChunks:D,lowChunks:b}}const G=new Ut;function Y(X){if(!s||X<0||X>=i.totalTrees)return;let $=0,q=U.length-1;for(;$<=q;){const rt=$+q>>1,k=U[rt];if(X<k.offset)q=rt-1;else if(X>=k.offset+k.count)$=rt+1;else{const R=X-k.offset;k.mesh.getColorAt(R,G),G.b<.45&&(G.b+=.5,k.mesh.setColorAt(R,G),k.mesh.instanceColor&&(k.mesh.instanceColor.needsUpdate=!0));return}}}return{group:o,treeMat:l,treeGeoLow:a,treeGeoHigh:r,chunks:U,forestBounds:I,treeObstacles:C,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:w,getLodStats:L,stripTreeSnow:Y}}const lS=new Dn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),cS="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",hS="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",uS=new S(0,1,0),fS=new S(0,0,1);function dS({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?1536:2048,a=s?512:1024,r=n.clone().normalize(),l=new S;function c(q){if(l.copy(q).normalize(),l.y<.22){const rt=Math.hypot(l.x,l.z)||1e-5,k=Math.sqrt(1-.22*.22);l.x=l.x/rt*k,l.z=l.z/rt*k,l.y=.22}}c(r);const h=new Ra(o,o,{format:Do,type:Ko,minFilter:qs,magFilter:qs,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});h.texture.name="StaticTreeShadowMap";const d=new Z0({depthPacking:R0,side:Go}),p=new wh(-200,200,200,-200,10,500),x={uStaticTreeShadowMap:{value:h.texture},uStaticTreeShadowMatrix:{value:new Dn},uStaticTreeShadowMapSize:{value:new un(o,o)},uStaticTreeShadowStrength:{value:1}},v=new WeakSet,_=new S,f=new S,m=new S,E=new S(0,26,0),C=new S,y=new S,P=new Ut,I={staticRes:o,dynamicRes:a,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:185,dynamicTexelU:0,dynamicNear:20,dynamicFar:520,sunDir:r.toArray()};function U(q,{normalBias:rt=.02,depthBias:k=-25e-5}={}){if(!q||!q.isMeshStandardMaterial||v.has(q))return;v.add(q);const R=q.onBeforeCompile,H=typeof q.customProgramCacheKey=="function"&&q.customProgramCacheKey!==or.prototype.customProgramCacheKey?q.customProgramCacheKey:null,nt=R?R.toString():"std";q.customProgramCacheKey=function(){return`${H?H.call(this):nt}|static_tree_shadow_v1`},q.onBeforeCompile=function(lt,Z){R&&R.call(this,lt,Z),lt.uniforms.uStaticTreeShadowMap=x.uStaticTreeShadowMap,lt.uniforms.uStaticTreeShadowMatrix=x.uStaticTreeShadowMatrix,lt.uniforms.uStaticTreeShadowMapSize=x.uStaticTreeShadowMapSize,lt.uniforms.uStaticTreeShadowStrength=x.uStaticTreeShadowStrength,lt.uniforms.uStaticTreeNormalBias={value:rt},lt.uniforms.uStaticTreeShadowBias={value:k},lt.vertexShader=lt.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const K=Zn.lights_fragment_begin.replace(cS,hS);lt.fragmentShader=lt.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",K)},q.needsUpdate=!0}function D(q,{skipObjects:rt=[],spruceMat:k=null}={}){const R=new Set(rt.filter(Boolean)),N=H=>{if(!R.has(H)){if(H.material){const nt=Array.isArray(H.material)?H.material:[H.material];for(let lt=0;lt<nt.length;lt++){const Z=nt[lt];if(!Z)continue;U(Z,Z===k?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let nt=0;nt<H.children.length;nt++)N(H.children[nt])}};N(q)}function b(q){if(!q||!q.forestBounds)return;const rt=performance.now(),k=q.forestBounds;k.getCenter(_),p.position.copy(_).addScaledVector(l,320),p.up.set(0,1,0),p.lookAt(_),p.updateMatrixWorld(),p.matrixWorldInverse.copy(p.matrixWorld).invert();let R=1/0,N=-1/0,H=1/0,nt=-1/0,lt=1/0,Z=-1/0;for(let W=0;W<2;W++)for(let T=0;T<2;T++)for(let _t=0;_t<2;_t++)f.set(W?k.max.x:k.min.x,T?k.max.y:k.min.y,_t?k.max.z:k.min.z),f.applyMatrix4(p.matrixWorldInverse),f.x<R&&(R=f.x),f.x>N&&(N=f.x),f.y<H&&(H=f.y),f.y>nt&&(nt=f.y),f.z<lt&&(lt=f.z),f.z>Z&&(Z=f.z);p.left=R-4,p.right=N+4,p.bottom=H-4,p.top=nt+4,p.near=Math.max(5,-Z-6),p.far=-lt+6,p.updateProjectionMatrix(),x.uStaticTreeShadowMatrix.value.copy(lS).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),I.staticNear=Number(p.near.toFixed(2)),I.staticFar=Number(p.far.toFixed(2)),I.staticSpan=Number(Math.max(p.right-p.left,p.top-p.bottom).toFixed(2));const K=i.getRenderTarget();i.getClearColor(P);const ht=i.getClearAlpha(),xt=i.shadowMap.enabled,ut=i.autoClear,at=t.overrideMaterial,ft=new Array(t.children.length);for(let W=0;W<t.children.length;W++)ft[W]=t.children[W].visible,t.children[W].visible=t.children[W]===q.group;const Q=new Array(q.chunks.length),te=new Array(q.chunks.length);for(let W=0;W<q.chunks.length;W++){const T=q.chunks[W];Q[W]=T.mesh.visible,te[W]=T.mesh.geometry,T.mesh.visible=!0,q.treeGeoLow&&(T.mesh.geometry=q.treeGeoLow)}try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=d,i.setRenderTarget(h),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,p)}finally{t.overrideMaterial=at;for(let W=0;W<t.children.length;W++)t.children[W].visible=ft[W];for(let W=0;W<q.chunks.length;W++){const T=q.chunks[W];T.mesh.visible=Q[W],T.mesh.geometry=te[W]}i.setRenderTarget(K),i.setClearColor(P,ht),i.shadowMap.enabled=xt,i.autoClear=ut}I.bakeCount+=1,I.lastBakeMs=Number((performance.now()-rt).toFixed(2))}let w=-1;function L(q,rt){const k=q.position.distanceTo(rt),R=he.clamp(k*.72,22,185);(w<0||Math.abs(R-w)>1.5)&&(w=he.clamp(Math.round(R/2)*2,22,185));const N=w,H=2*N/a,nt=he.smoothstep(N,115,170);m.lerpVectors(rt,E,nt);const lt=Math.abs(l.y)>.98?fS:uS;C.crossVectors(lt,l).normalize(),y.crossVectors(l,C).normalize();const Z=m.dot(C),K=m.dot(y),ht=Math.round(Z/H)*H-Z,xt=Math.round(K/H)*H-K;m.addScaledVector(C,ht).addScaledVector(y,xt),e.target.position.copy(m),e.position.copy(m).addScaledVector(l,300),e.target.updateMatrixWorld();const ut=Math.min(210,N*1.1+75),at=e.shadow.camera;at.left=-N,at.right=N,at.top=N,at.bottom=-N,at.near=Math.max(15,300-ut),at.far=300+ut,at.updateProjectionMatrix(),e.shadow.bias=-4e-4,e.shadow.normalBias=.008,I.dynamicHalfSize=Number(N.toFixed(2)),I.dynamicTexelU=Number(H.toFixed(4)),I.dynamicNear=Number(at.near.toFixed(2)),I.dynamicFar=Number(at.far.toFixed(2))}const G=new S;function Y(q,{forestCtrl:rt=null,skyDome:k=null,terrainMat:R=null}={}){var N,H,nt;r.copy(q).normalize(),c(r),I.sunDir=r.toArray(),(H=(N=k==null?void 0:k.material)==null?void 0:N.uniforms)!=null&&H.uSunDir&&k.material.uniforms.uSunDir.value.copy(r),(nt=R==null?void 0:R.userData)!=null&&nt.sunDirUniform&&R.userData.sunDirUniform.value.copy(r),rt&&(I.bakeCount===0||G.angleTo(l)>=.003)&&(b(rt),G.copy(l))}function X(q){x.uStaticTreeShadowStrength.value=he.clamp(q,0,1)}function $(){return{...I,staticTreeShadowStrength:x.uStaticTreeShadowStrength.value}}return{attachToMaterial:U,attachToScene:D,bakeForestShadows:b,updateDynamicShadow:L,setSunDirection:Y,setStaticShadowStrength:X,getStats:$}}const pS=2.39996323,mS=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function gS(i){return`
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
          float ang = baseAngle + fi * ${pS};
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
  `}function xS({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?Ml:Ko,s=!t&&e?4:0,o=new un;i.getDrawingBufferSize(o);let a=Math.max(1,o.x),r=Math.max(1,o.y),l=null,c=null,h=null,d=null,p=null;function x(){if(c)return;l=new Vf(a,r,ir),l.format=Ar,l.minFilter=qs,l.magFilter=qs,c=new Ra(a,r,{type:n,minFilter:Ps,magFilter:Ps,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const P=new li;P.setAttribute("position",new $e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),P.setAttribute("uv",new $e(new Float32Array([0,0,2,0,0,2]),2)),h=new wh(-1,1,1,-1,0,1);const I=t?14:24;d=new Rs({vertexShader:mS,fragmentShader:gS(I),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new un(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),p=new H0,p.add(new en(P,d))}let v=0,_=12,f=!1,m=0;function E(P,I){const U=i.getPixelRatio();a=Math.max(1,Math.round(P*U)),r=Math.max(1,Math.round(I*U)),c&&c.setSize(a,r)}function C(P,I,{active:U=!1,focusDist:D=12,isDog:b=!1,dt:w=.016}={}){f=!!U;const L=f?1:0,G=v;if(v+=(L-v)*Math.min(1,w*4.2),!f&&v<.002&&(v=0),f&&(G<=.001?_=D:_+=(D-_)*Math.min(1,w*14)),v<=.001){m=0,i.render(P,I);return}x();const Y=b?.64:.78,X=r/800*(t?4.8:6.2)*v;m=X,d.uniforms.uCameraNear.value=I.near,d.uniforms.uCameraFar.value=I.far,d.uniforms.uFocusDist.value=Math.max(.5,_),d.uniforms.uFocusRange.value=Y,d.uniforms.uMaxBlurUv.value.set(X/a,X/r),d.uniforms.uStrength.value=v;const $=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(P,I),i.setRenderTarget($),i.render(p,h)}finally{i.getRenderTarget()!==$&&i.setRenderTarget($)}}function y(){return{active:f,strength:Number(v.toFixed(3)),focusDist:Number(_.toFixed(2)),maxBlurPx:Number(m.toFixed(2))}}return{setSize:E,render:C,getState:y}}const Jl=he.degToRad(130),ql=he.degToRad(2),wa={lift:"#9f1239",babyLift:"#2ecbff",beginner:"#2580f0",intermediate:"#e53935",pro:"#161b24",freeride:"#f59e0b"},vS=`
  attribute vec3 aSide;
  uniform float uWidthScale;
  void main() {
    vec3 displaced = position + aSide * uWidthScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`,_S=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity * uFade);
  }
`,MS=`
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
`,yS=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  uniform vec3 uCasingColor;
  uniform float uCasingOpacity;
  varying float vAcross;
  varying float vCoreFrac;
  void main() {
    float d = abs(vAcross);
    float t = smoothstep(vCoreFrac - 0.04, vCoreFrac + 0.04, d);
    vec3 col = mix(uColor, uCasingColor, t);
    float alpha = mix(uOpacity, uCasingOpacity, t);
    gl_FragColor = vec4(col, alpha * uFade);
  }
`;function wS(i,t,e,n){return new Rs({uniforms:{uWidthScale:e,uFade:n,uColor:{value:new Ut(i)},uOpacity:{value:t}},vertexShader:vS,fragmentShader:_S,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:yo})}function SS(i,t,e,n,s,o){return new Rs({uniforms:{uWidthScale:s,uFade:o,uColor:{value:new Ut(i)},uOpacity:{value:t},uCasingColor:{value:new Ut(e)},uCasingOpacity:{value:n}},vertexShader:MS,fragmentShader:yS,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,side:yo})}function Qp(i,t,e,n=null){const s=new li;return s.setAttribute("position",new xi(i,3)),s.setAttribute("aSide",new xi(t,3)),n&&s.setAttribute("aEdge",new xi(n,2)),s.setIndex(e),s.computeBoundingSphere(),s}function Sf(i,t,e,n,s,o=null,a=1){const r=n.length;if(r<2)return;const l=i.length/3;for(let c=0;c<r;c++){const h=n[c];let d=0,p=0,x=0,v=0;if(c>0){d=h.x-n[c-1].x,p=h.z-n[c-1].z;const C=Math.hypot(d,p)||1;d/=C,p/=C}if(c<r-1){x=n[c+1].x-h.x,v=n[c+1].z-h.z;const C=Math.hypot(x,v)||1;x/=C,v/=C}let _,f,m=1;if(c===0)_=-v,f=x;else if(c===r-1)_=-p,f=d;else{const C=-p,y=d,P=-v,I=x;let U=C+P,D=y+I;const b=Math.hypot(U,D);if(b<1e-4)_=P,f=I;else{U/=b,D/=b;const w=U*P+D*I;m=Math.min(2.2,1/Math.max(.45,w)),_=U,f=D}}const E=s*m;i.push(h.x,h.y,h.z,h.x,h.y,h.z),t.push(-_*E,0,-f*E,_*E,0,f*E),o&&o.push(-1,a,1,a)}for(let c=0;c<r-1;c++){const h=l+c*2,d=h+1,p=h+2,x=h+3;e.push(h,d,p,d,x,p)}}function al(i,t,e,n,s,o,a,r=14){const l=i.length/3;i.push(n,s,o),t.push(0,0,0);for(let c=0;c<r;c++){const h=c/r*Math.PI*2;i.push(n,s,o),t.push(Math.cos(h)*a,0,Math.sin(h)*a)}for(let c=0;c<r;c++){const h=(c+1)%r;e.push(l,l+1+c,l+1+h)}}function bS(i,t,e=5,n=.48){if(!t||i.length<2)return i;const s=[{x:i[0].x,y:i[0].y,z:i[0].z}];for(let o=1;o<i.length;o++){const a=i[o-1],r=i[o],l=Math.hypot(r.x-a.x,r.z-a.z);if(l>e){const c=Math.ceil(l/e);for(let h=1;h<c;h++){const d=h/c,p=a.x+(r.x-a.x)*d,x=a.z+(r.z-a.z)*d;s.push({x:p,y:t(p,x)+n,z:x})}}s.push({x:r.x,y:r.y,z:r.z})}return s}function ES(i,t,e,n,s,o,a=4.6,r=3.6){if(e.length<2)return;const l=[0];let c=0;for(let d=1;d<e.length;d++)c+=Math.hypot(e[d].x-e[d-1].x,e[d].z-e[d-1].z),l.push(c);if(c<1)return;const h=d=>{const p=he.clamp(d,0,c);let x=0;for(;x<l.length-2&&l[x+1]<p;)x++;const v=Math.max(1e-5,l[x+1]-l[x]),_=(p-l[x])/v,f=e[x],m=e[x+1],E=f.x+(m.x-f.x)*_,C=f.z+(m.z-f.z)*_,y=(o?o(E,C):f.y+(m.y-f.y)*_)+.5;return{x:E,y,z:C,seg:x}};for(let d=0;d<c-.5;d+=a+r){const p=Math.min(c,d+a);if(p-d<.5)break;const x=h(d),v=h(p),_=[{x:x.x,y:x.y,z:x.z}];for(let L=x.seg+1;L<=v.seg;L++)l[L]>d+.05&&l[L]<p-.05&&_.push(e[L]);_.push({x:v.x,y:v.y,z:v.z});const f=_[0],m=_[1],E=f.x-m.x,C=f.z-m.z,y=Math.hypot(E,C)||1,P=_[_.length-1],I=_[_.length-2],U=P.x-I.x,D=P.z-I.z,b=Math.hypot(U,D)||1,w=_.map(L=>({x:L.x,y:L.y-.02,z:L.z}));w[0]={x:f.x+E/y*s,y:f.y-.02,z:f.z+C/y*s},w[w.length-1]={x:P.x+U/b*s,y:P.y-.02,z:P.z+D/b*s},Sf(i.pos,i.side,i.idx,w,n+s),Sf(t.pos,t.side,t.idx,_,n)}}function Jp(i,t,e=null,n=!0){const s=i.length;if(s===0)return[];if(s===1){const c=i[0];return[{pos:new S(c.x,c.y,c.z),a:new S(c.x-1,c.y,c.z),b:new S(c.x+1,c.y,c.z),isPoint:!0}]}const o=[0];let a=0;for(let c=1;c<s;c++)a+=Math.hypot(i[c].x-i[c-1].x,i[c].z-i[c-1].z),o.push(a);const r=c=>{const h=he.clamp(c,0,a);let d=0;for(;d<o.length-2&&o[d+1]<h;)d++;const p=Math.max(1e-5,o[d+1]-o[d]),x=(h-o[d])/p,v=i[d],_=i[d+1],f=v.x+(_.x-v.x)*x,m=v.z+(_.z-v.z)*x,E=n&&e?e(f,m)+.5:v.y+(_.y-v.y)*x;return new S(f,E,m)},l=Math.min(5,Math.max(1.5,a*.1));return t.map(c=>{const h=a*c,d=r(h),p=r(h-l),x=r(h+l);return{pos:d,a:p,b:x,isPoint:!1}})}function TS(i,t,e,n,s,o){const a=Math.min(o,n*.5,s*.5);i.beginPath(),i.moveTo(t+a,e),i.lineTo(t+n-a,e),i.quadraticCurveTo(t+n,e,t+n,e+a),i.lineTo(t+n,e+s-a),i.quadraticCurveTo(t+n,e+s,t+n-a,e+s),i.lineTo(t+a,e+s),i.quadraticCurveTo(t,e+s,t,e+s-a),i.lineTo(t,e+a),i.quadraticCurveTo(t,e,t+a,e),i.closePath()}function AS({mapRoutesData:i,sampleTerrainY:t,horizonMesh:e=null,isMobile:n=!1}){const s=new Ss;s.name="MapModeOverlay",s.visible=!1;const o=(i==null?void 0:i.features)||[],a={value:1},r={value:1},l=e?new Zf:null,c=new S,h=new S(0,-1,0),d=(ct,it,jt)=>{if(it!=null)return(t?t(ct,jt):it)+.48;if(l&&e){c.set(ct,500,jt),l.set(c,h);const Rt=l.intersectObject(e,!1);if(Rt.length>0)return Rt[0].point.y+.65}return(t?t(ct,jt):20)+.65},p=Math.cos(Jl),x=Math.sin(Jl),v=p,_=-x,f=x,m=p;let E=1/0,C=-1/0,y=1/0,P=-1/0,I=1/0,U=-1/0,D=1/0,b=-1/0,w=0,L=0,G=-1/0;const Y=[];for(let ct=0;ct<o.length;ct++){const it=o[ct],jt=(it.coords||[]).map(xe=>{const ue=xe[0],$t=xe[2],me=d(ue,xe[1],$t);return{x:ue,y:me,z:$t}});if(jt.length===0)continue;const Ft=it.in_roi!=="partial"&&it.in_roi!=="none"?bS(jt,t,5,.48):jt;if(it.includeInFit!==!1)for(let xe=0;xe<Ft.length;xe++){const ue=Ft[xe],$t=ue.x*v+ue.z*_,me=ue.x*f+ue.z*m;$t<E&&(E=$t),$t>C&&(C=$t),me<y&&(y=me),me>P&&(P=me),ue.x<I&&(I=ue.x),ue.x>U&&(U=ue.x),ue.z<D&&(D=ue.z),ue.z>b&&(b=ue.z),w+=ue.y,L++,ue.y>G&&(G=ue.y)}Y.push({...it,pts:Ft})}const X=.5*(E+C),$=.5*(y+P),q={centerX:X*v+$*f,centerY:L>0?w/L:28,centerZ:X*_+$*m,maxY:Number.isFinite(G)?G:60,spanW:Math.max(40,C-E),spanH:Math.max(40,P-y),minX:I,maxX:U,minZ:D,maxZ:b},rt={pos:[],side:[],idx:[]},k={beginner:{pos:[],side:[],edge:[],idx:[]},intermediate:{pos:[],side:[],edge:[],idx:[]},pro:{pos:[],side:[],edge:[],idx:[]},freeride:{pos:[],side:[],edge:[],idx:[]},lift:{pos:[],side:[],idx:[]},babyLift:{pos:[],side:[],idx:[]}},R={pos:[],side:[],idx:[]},N={pos:[],side:[],idx:[]},H={pos:[],side:[],idx:[]},nt=[];for(let ct=0;ct<Y.length;ct++){const it=Y[ct],jt=it.category==="babyLift",Rt=it.category==="lift"||jt,Ft=it.geometry_type==="Point",xe=!!it.thin,ue=it.zoomReveal!==void 0?!!it.zoomReveal:xe,$t=it.lineClass||(jt?"babyLift":Rt?"lift":xe?"narrow":"major"),me=it.in_roi!=="partial"&&it.in_roi!=="none",Yt=it.label??it.name??"",Ee=it.labelStyle||(jt?"babyLift":"named"),j=Ee==="badge"||Ee==="subBadge",Qt=Ee==="subBadge";if(Ft){const Ne=it.pts[0];al(R.pos,R.side,R.idx,Ne.x,Ne.y+.08,Ne.z,2),al(N.pos,N.side,N.idx,Ne.x,Ne.y+.1,Ne.z,1.35),nt.push({name:Yt,isCodeBadge:!1,isSubBadge:!1,isBabyLift:!1,zoomReveal:!1,category:it.category,tier:it.tier??1,anchors:Jp(it.pts,[.5],t,me)});continue}if(it.pts.length<2)continue;let gt=.96,Vt=.46;it.category==="freeride"?(gt=.32,Vt=.18):$t==="babyLift"?(gt=1/1.5,Vt=.48/1.5):$t==="lift"?(gt=1,Vt=.48):$t==="narrow"&&(gt=.48,Vt=.28);const fe=k[it.category]||k.beginner;if(Rt){const Ne=jt?2.2:4.6,On=jt?1.6:3.6;ES(rt,fe,it.pts,gt,Vt,t,Ne,On);const Fe=it.pts[0],Hn=it.pts[it.pts.length-1],vi=jt?1.25:1.85,zn=jt?.82:1.22,sn=jt?H:N;al(R.pos,R.side,R.idx,Fe.x,Fe.y+.08,Fe.z,vi),al(sn.pos,sn.side,sn.idx,Fe.x,Fe.y+.1,Fe.z,zn),al(R.pos,R.side,R.idx,Hn.x,Hn.y+.08,Hn.z,vi),al(sn.pos,sn.side,sn.idx,Hn.x,Hn.y+.1,Hn.z,zn)}else{const Ne=gt+Vt,On=gt/Ne;Sf(fe.pos,fe.side,fe.idx,it.pts,Ne,fe.edge,On)}const ne=it.tier??(jt?1.2:Rt?1:xe?3:1.5),Le=it.anchorFractions||(jt?[.5]:[.52,.66,.36,.78,.24]),nn=it.pts[0],cn=it.pts[it.pts.length-1];Yt&&Ee!=="none"&&nt.push({name:Yt,isCodeBadge:j,isSubBadge:Qt,isBabyLift:jt,zoomReveal:ue,category:it.category,tier:ne,startPos:jt?new S(nn.x,nn.y,nn.z):null,endPos:jt?new S(cn.x,cn.y,cn.z):null,anchors:Jp(it.pts,Le,t,me)})}nt.sort((ct,it)=>ct.tier-it.tier);const lt=[],Z=(ct,it,jt,Rt)=>{if(ct.idx.length===0)return;const Ft=Qp(ct.pos,ct.side,ct.idx),xe=wS(it,jt,a,r),ue=new en(Ft,xe);ue.renderOrder=Rt,ue.frustumCulled=!1,s.add(ue),lt.push(ue)},K=(ct,it,jt,Rt,Ft,xe)=>{if(ct.idx.length===0)return;const ue=Qp(ct.pos,ct.side,ct.idx,ct.edge),$t=SS(it,jt,Rt,Ft,a,r),me=new en(ue,$t);me.renderOrder=xe,me.frustumCulled=!1,s.add(me),lt.push(me)},ht=n?.8:.54,xt=n?.62:.42;K(k.freeride,wa.freeride,ht,"#141c2b",xt,10),K(k.beginner,wa.beginner,ht,"#ffffff",xt,10),K(k.intermediate,wa.intermediate,ht,"#ffffff",xt,10),K(k.pro,wa.pro,ht,"#ffffff",xt,10),Z(rt,"#ffffff",.92,11),Z(k.lift,wa.lift,.98,12),Z(k.babyLift,wa.babyLift,.98,12),Z(R,"#ffffff",.98,13),Z(N,wa.lift,1,14),Z(H,wa.babyLift,1,14);const ut=document.getElementById("map-labels-canvas"),at=ut?ut.getContext("2d"):null;let ft=0,Q=0,te=1,W="";const T=new S,_t=new S,wt=new S,St=new Float32Array(nt.length*6),At=new Float32Array(nt.length),se=new Float32Array(nt.length),Tt=new Uint8Array(nt.length),z=new Float32Array(nt.length);let A="";function st(ct,it,jt,Rt,Ft,xe,ue){for(let $t=0;$t<ue;$t++){const me=$t*6,Yt=St[me]-ct,Ee=St[me+1]-it,j=St[me+2],Qt=St[me+3],gt=jt+Rt+j+Qt;if(Yt*Yt+Ee*Ee>gt*gt)continue;const Vt=St[me+4],fe=St[me+5],ne=Math.abs(Ft*Vt+xe*fe),Le=Math.abs(-Ft*fe+xe*Vt);if(!(Math.abs(Yt*Ft+Ee*xe)>=jt+j*ne+Qt*Le)&&!(Math.abs(-Yt*xe+Ee*Ft)>=Rt+j*Le+Qt*ne)&&!(Math.abs(Yt*Vt+Ee*fe)>=j+jt*ne+Rt*Le)&&!(Math.abs(-Yt*fe+Ee*Vt)>=Qt+jt*Le+Rt*ne))return!0}return!1}function bt(ct){const it=he.clamp(ct,0,1);r.value=it,ut&&(ut.style.opacity=String(it))}function Gt(ct){const it=!!ct;s.visible=it,ut&&(ut.style.display=it?"block":"none"),it?W="":bt(1)}function V(ct,it,jt,Rt=!1){if(!s.visible)return;const Ft=Math.max(40,jt||280),xe=Ft/Math.max(10,it||Ft);if(a.value=he.clamp(Math.pow(it/Ft,.72),.3,1.35),!ut||!at)return;const ue=window.innerWidth,$t=window.innerHeight,me=Math.min(window.devicePixelRatio||1,2);(ue!==ft||$t!==Q||me!==te)&&(ft=ue,Q=$t,te=me,ut.width=Math.max(1,Math.round(ue*me)),ut.height=Math.max(1,Math.round($t*me)),Rt=!0);const Yt=`${ct.position.x.toFixed(2)},${ct.position.y.toFixed(2)},${ct.position.z.toFixed(2)},${ct.quaternion.x.toFixed(4)},${ct.quaternion.y.toFixed(4)},${ct.quaternion.z.toFixed(4)},${ue}x${$t}`;if(!Rt&&Yt===W)return;W=Yt,at.setTransform(me,0,0,me,0,0),at.clearRect(0,0,ue,$t);const Ee=ue<600,j=Ee?'600 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',Qt=Ee?'700 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',gt=Ee?'700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif':'700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',Vt=Ee?22:26,fe=Ee?8:10,ne=Ee?26:30,Le=Ee?24:28,nn=Ee?20:23,cn=Ee?"compact":"desktop";if(A!==cn){for(let sn=0;sn<nt.length;sn++){const mn=nt[sn];if(mn.isBabyLift)at.font='600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',z[sn]=at.measureText(mn.name).width,Tt[sn]=0;else if(!mn.isCodeBadge)at.font=j,At[sn]=at.measureText(mn.name).width+fe*2,se[sn]=Vt,Tt[sn]=0;else if(mn.isSubBadge){at.font=gt;const kn=at.measureText(mn.name).width;kn+8<=nn?(At[sn]=nn,se[sn]=nn,Tt[sn]=1):(At[sn]=kn+10,se[sn]=nn,Tt[sn]=0)}else{at.font=Qt;const kn=at.measureText(mn.name).width;kn+10<=ne?(At[sn]=ne,se[sn]=ne,Tt[sn]=1):(At[sn]=Math.max(Le,kn+12),se[sn]=Le,Tt[sn]=0)}}A=cn}at.textAlign="center",at.textBaseline="middle";const Ne=xe>=1.55,On=Ee?20:64,Fe=Ee?$t-84:$t-22,Hn=14,vi=ue-14;let zn=0;for(let sn=0;sn<nt.length;sn++){const mn=nt[sn];if(mn.zoomReveal&&!Ne)continue;let kn=At[sn],yi=se[sn],Un=0;if(mn.isBabyLift){if(_t.copy(mn.startPos).project(ct),wt.copy(mn.endPos).project(ct),_t.z<-1||_t.z>1||wt.z<-1||wt.z>1)continue;const It=Math.hypot((wt.x-_t.x)*.5*ue,-(wt.y-_t.y)*.5*$t),dt=Ee?13.5:16,we=z[sn]/16+1.15,Te=Math.min(dt,(It-2)/we);if(Un=Math.floor(Te*2)/2,Un<5.5)continue;kn=Math.min(It,Un*we),yi=Math.max(11,Math.round(Un*1.58))}const Ji=Tt[sn]===1,ts=kn*.5+2.5,Ti=yi*.5+2.5;let ji=0,bn=0,es=0,qi=1,Bi=0,ei=!1;for(let It=0;It<mn.anchors.length;It++){const dt=mn.anchors[It];if(T.copy(dt.pos).project(ct),T.z<-1||T.z>1)continue;const we=(T.x*.5+.5)*ue,Te=(-T.y*.5+.5)*$t;let oe=0;if(!dt.isPoint&&!mn.isCodeBadge){_t.copy(dt.a).project(ct),wt.copy(dt.b).project(ct);const ci=(wt.x-_t.x)*.5*ue,ti=-(wt.y-_t.y)*.5*$t;ci*ci+ti*ti>1&&(oe=Math.atan2(ti,ci),oe>Math.PI*.5?oe-=Math.PI:oe<-Math.PI*.5&&(oe+=Math.PI))}const De=Math.cos(oe),Qe=Math.sin(oe),rn=Math.abs(De),Ze=Math.abs(Qe),Pn=ts*rn+Ti*Ze,ln=ts*Ze+Ti*rn;if(!(we-Pn<Hn||we+Pn>vi||Te-ln<On||Te+ln>Fe)&&!st(we,Te,ts,Ti,De,Qe,zn)){ji=we,bn=Te,es=oe,qi=De,Bi=Qe,ei=!0;break}}if(!ei)continue;const B=zn*6;St[B]=ji,St[B+1]=bn,St[B+2]=ts,St[B+3]=Ti,St[B+4]=qi,St[B+5]=Bi,zn++;const ot=wa[mn.category]||"#1e293b",mt=mn.category==="freeride"||mn.category==="babyLift";at.save(),at.translate(ji,bn),es!==0&&at.rotate(es),Ji?(at.beginPath(),at.arc(0,0,kn*.5,0,Math.PI*2)):TS(at,-kn*.5,-yi*.5,kn,yi,yi*.5),at.fillStyle=ot,at.fill(),at.lineWidth=mn.category==="freeride"?1.5:1.4,at.strokeStyle=mn.category==="freeride"?"#141c2b":"rgba(255, 255, 255, 0.94)",at.stroke(),at.font=mn.isBabyLift?`600 ${Un}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`:mn.isCodeBadge?mn.isSubBadge?gt:Qt:j,at.fillStyle=mt?"#0f172a":"#ffffff",at.fillText(mn.name,0,.5),at.restore()}}function F(){for(let ct=0;ct<lt.length;ct++)lt[ct].geometry.dispose(),lt[ct].material.dispose()}return{group:s,bounds:q,setFade:bt,setVisible:Gt,update:V,dispose:F}}const ks=42,aa=30;function us(i,t,e){return i<t?t:i>e?e:i}function xh(i){const t=us(i,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)*.5}function Mo(i){const t=us(i,0,1);return t*t*t*(t*(t*6-15)+10)}function CS(i,t){let e=(t-i+Math.PI)%(Math.PI*2);return e<0&&(e+=Math.PI*2),e-Math.PI}function PS(){return{startTgtX:0,startTgtY:0,startTgtZ:0,endTgtX:0,endTgtY:0,endTgtZ:0,startRadius:1,endRadius:1,startPolar:.5,endPolar:.035,startAzim:0,azimDelta:0,startFov:ks,endFov:aa,startFog:68e-5,endFog:18e-5,alreadyInMap:!1}}function t0(i,{startCam:t,startTgt:e,endCam:n,endTgt:s,startFov:o=ks,endFov:a=aa,startFog:r=68e-5,endFog:l=18e-5,alreadyInMap:c=!1}){i.startTgtX=e.x,i.startTgtY=e.y,i.startTgtZ=e.z,i.endTgtX=s.x,i.endTgtY=s.y,i.endTgtZ=s.z;const h=n.x-s.x,d=n.y-s.y,p=n.z-s.z,x=Math.max(.001,Math.hypot(h,d,p)),v=Math.acos(us(d/x,-1,1)),f=Math.hypot(h,p)>=.001?Math.atan2(h,p):0,m=t.x-e.x,E=t.y-e.y,C=t.z-e.z,y=Math.max(.001,Math.hypot(m,E,C)),P=Math.acos(us(E/y,-1,1)),U=Math.hypot(m,C)>=.001?Math.atan2(m,C):f;i.startRadius=y,i.endRadius=x,i.startPolar=P,i.endPolar=v,i.startAzim=U,i.azimDelta=CS(U,f),i.startFov=o,i.endFov=a,i.startFog=r,i.endFog=l,i.alreadyInMap=!!c}function RS(i,t,e={tgtX:0,tgtY:0,tgtZ:0,camX:0,camY:0,camZ:0,fov:aa,fog:0,overlayFade:1,lookBlend:1}){const n=us(t,0,1);let s,o,a,r,l,c,h,d;if(i.alreadyInMap){const C=Mo(n);s=C,o=C,a=C,r=C,l=C,c=C,h=1,d=1}else s=xh(us(n/.72,0,1)),o=Mo(us(n/.68,0,1)),a=Mo(us((n-.1)/.86,0,1)),d=xh(us(n/.36,0,1)),r=Mo(us((n-.24)/.76,0,1)),l=Mo(us((n-.18)/.82,0,1)),c=Mo(us((n-.16)/.84,0,1)),h=Mo(us((n-.38)/.56,0,1));const p=i.startTgtX+(i.endTgtX-i.startTgtX)*s,x=i.startTgtY+(i.endTgtY-i.startTgtY)*s,v=i.startTgtZ+(i.endTgtZ-i.startTgtZ)*s,_=i.startAzim+i.azimDelta*o,f=i.startPolar+(i.endPolar-i.startPolar)*r,m=i.startRadius+(i.endRadius-i.startRadius)*a,E=Math.sin(f);return e.tgtX=p,e.tgtY=x,e.tgtZ=v,e.camX=p+m*E*Math.sin(_),e.camY=x+m*Math.cos(f),e.camZ=v+m*E*Math.cos(_),e.fov=i.startFov+(i.endFov-i.startFov)*l,e.fog=i.startFog+(i.endFog-i.startFog)*c,e.overlayFade=h,e.lookBlend=d,e}function LS(i,t,e={tgtX:0,tgtY:0,tgtZ:0,camX:0,camY:0,camZ:0,fov:ks,fog:0,overlayFade:0,lookBlend:0}){const n=us(t,0,1),s=1-Mo(us(n/.34,0,1)),o=Mo(us(n/.74,0,1)),a=Mo(us(n/.8,0,1)),r=xh(us((n-.16)/.84,0,1)),l=Mo(us((n-.22)/.78,0,1)),c=Mo(us((n-.1)/.82,0,1)),h=Mo(us((n-.14)/.8,0,1)),d=Mo(us((n-.58)/.42,0,1)),p=i.startTgtX+(i.endTgtX-i.startTgtX)*r,x=i.startTgtY+(i.endTgtY-i.startTgtY)*r,v=i.startTgtZ+(i.endTgtZ-i.startTgtZ)*r,_=i.startAzim+i.azimDelta*l,f=i.startPolar+(i.endPolar-i.startPolar)*o,m=i.startRadius+(i.endRadius-i.startRadius)*a,E=Math.sin(f);return e.tgtX=p,e.tgtY=x,e.tgtZ=v,e.camX=p+m*E*Math.sin(_),e.camY=x+m*Math.cos(f),e.camZ=v+m*E*Math.cos(_),e.fov=i.startFov+(i.endFov-i.startFov)*c,e.fog=i.startFog+(i.endFog-i.startFog)*h,e.overlayFade=s,e.lookBlend=d,e}const bf=.1,om=42*1.7,am=42*2.9+1.1,e0=Math.cos(om),n0=Math.sin(om),i0=Math.cos(am),s0=Math.sin(am);function Zl(i,t,e,n,s){const o=s*s,a=o*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*o+(-i+3*t-3*e+n)*a)}function IS(i,t,e){const n=(i==null?void 0:i.carve)||{depth_m:2.88,a_m:3.16,b_m:.28,lam_m:4.6,w0_m:2.5,outer_r_m:18,max_width_u:.196,margin_m:20.5},s=[];for(const k of(i==null?void 0:i.streams)||[]){const R=k.pts||[];for(let N=0;N<R.length-1;N++){const[H,nt,lt]=R[N],[Z,K,ht]=R[N+1];if(Math.max(lt,ht)<=.01)continue;const xt=Z-H,ut=K-nt,at=Math.max(xt*xt+ut*ut,1e-8);s.push([H,nt,Z,K,xt,ut,1/at,lt,ht])}}const o=s.length,a=new Float32Array(o),r=new Float32Array(o),l=new Float32Array(o),c=new Float32Array(o),h=new Float32Array(o),d=new Float32Array(o),p=new Float32Array(o);for(let k=0;k<o;k++){const R=s[k];a[k]=R[0],r[k]=R[1],l[k]=R[4],c[k]=R[5],h[k]=R[6],d[k]=R[7],p[k]=R[8]}const x=t*.5,v=e*.5,_=3,f=Math.ceil(t/_)+1,m=Math.ceil(e/_)+1,E=new Int32Array(f*m).fill(-1),C=Math.max(n.outer_r_m,n.margin_m)*bf+.55,y=[],P=[];for(let k=0;k<o;k++){const R=s[k],N=Math.min(R[0],R[2])-C,H=Math.max(R[0],R[2])+C,nt=Math.min(R[1],R[3])-C,lt=Math.max(R[1],R[3])+C,Z=Math.max(0,Math.floor((N+x)/_)),K=Math.min(f-1,Math.floor((H+x)/_)),ht=Math.max(0,Math.floor((nt+v)/_)),xt=Math.min(m-1,Math.floor((lt+v)/_));for(let ut=ht;ut<=xt;ut++)for(let at=Z;at<=K;at++){const ft=ut*f+at,Q=y.length;y.push(k),P.push(E[ft]),E[ft]=Q}}const I=new Int32Array(y),U=new Int32Array(P),D=n.a_m,b=n.b_m,w=1/n.lam_m,L=n.w0_m,G=n.outer_r_m,Y=1/G,X=(n.max_width_u||.196)*.5;function $(k,R,N=!0){const H=Math.max(0,Math.min(f-1,Math.floor((k+x)/_))),nt=Math.max(0,Math.min(m-1,Math.floor((R+v)/_)));let lt=E[nt*f+H],Z=0,K=0,ht=G+10;for(;lt!==-1;){const ut=I[lt],at=k-a[ut],ft=R-r[ut],Q=l[ut],te=c[ut];let W=(at*Q+ft*te)*h[ut];W<0?W=0:W>1&&(W=1);const T=at-W*Q,_t=ft-W*te,wt=Math.sqrt(T*T+_t*_t)*10;if(wt<ht&&(ht=wt),wt<G){const St=d[ut]+W*(p[ut]-d[ut]),At=wt*Y,se=(1-At*At)*(1-At*At),z=Math.exp(-(Math.sqrt(wt*wt+L*L)-L)*w)*se*St,A=se*St;z>Z&&(Z=z),A>K&&(K=A)}lt=U[lt]}if(Z===0&&K===0)return 0;let xt=-D*Z+b*K;if(N&&ht>1.5&&ht<15.5){const ut=ht*Y,at=Math.max(1e-4,1-ut*ut),ft=Math.min(1,K/at),Q=Math.max(0,Math.min(1,(ht-1.5)/2)),te=Math.max(0,Math.min(1,(15.5-ht)/3.5)),W=Q*te,T=W*W*(3-2*W)*ft;if(T>1e-4){const _t=k*10,wt=-R*10,St=(_t*e0+wt*n0)/3.2,At=(-_t*n0+wt*e0)/3.2,se=(_t*i0+wt*s0)/(3.2*.53),Tt=(-_t*s0+wt*i0)/(3.2*.53),z=.65*Math.sin(St)*Math.cos(At+.7)+.35*Math.sin(se+1.3)*Math.cos(Tt-.5);xt+=.1*T*z}}return xt*bf}function q(k,R){const N=Math.max(0,Math.min(f-1,Math.floor((k+x)/_))),H=Math.max(0,Math.min(m-1,Math.floor((R+v)/_)));let nt=E[H*f+N],lt=1e9;for(;nt!==-1;){const Z=I[nt],K=k-a[Z],ht=R-r[Z],xt=l[Z],ut=c[Z];let at=(K*xt+ht*ut)*h[Z];at<0?at=0:at>1&&(at=1);const ft=K-at*xt,Q=ht-at*ut,te=ft*ft+Q*Q;te<lt&&(lt=te),nt=U[nt]}return Math.sqrt(lt)}function rt(k,R,N=.18){const H=Math.max(0,Math.min(f-1,Math.floor((k+x)/_))),nt=Math.max(0,Math.min(m-1,Math.floor((R+v)/_)));let lt=E[nt*f+H];for(;lt!==-1;){const Z=I[lt],K=k-a[Z],ht=R-r[Z],xt=l[Z],ut=c[Z];let at=(K*xt+ht*ut)*h[Z];at<0?at=0:at>1&&(at=1);const ft=d[Z]+at*(p[Z]-d[Z]);if(ft>.04){const Q=X*ft+N,te=K-at*xt,W=ht-at*ut;if(te*te+W*W<Q*Q)return!0}lt=U[lt]}return!1}return{carve:n,evalDzU:$,minDistUAt:q,isNearStreamXZ:rt}}function DS({streamsData:i,streamField:t,terrainHiY:e,rows:n,cols:s,mRows:o,mCols:a,meshStep:r,widthU:l,heightU:c,isMobile:h}){var k;const p=l/(a-1),x=c/(o-1),_=(((k=i==null?void 0:i.carve)==null?void 0:k.margin_m)||20.5)*bf+Math.hypot(p,x)*.55,f=o-1,m=a-1,E=new Uint8Array(f*m);for(let R=0;R<f;R++){const N=((R+.5)/f-.5)*c;for(let H=0;H<m;H++){const nt=((H+.5)/m-.5)*l;t.minDistUAt(nt,N)<=_&&(E[R*m+H]=1)}}for(let R=0;R<2;R++)for(let N=1;N<f-1;N++)for(let H=1;H<m-1;H++){const nt=N*m+H;if(E[nt])continue;E[nt-1]+E[nt+1]+E[nt-m]+E[nt+m]>=3&&(E[nt]=1)}let C=0;for(let R=0;R<E.length;R++)E[R]&&C++;const y=(R,N)=>R<0||R>=f||N<0||N>=m?!1:E[R*m+N]===1,P=(R,N)=>{const H=Math.min(n-1,Math.max(0,R)*r),nt=Math.min(s-1,Math.max(0,N)*r);return e[H*s+nt]};if(C===0)return{vSub:2,swappedCount:0,swappedCells:E,isSwappedCell:()=>!1,getCoarseY:P,boundaryBlendAt:()=>0,evalContinuousY:(R,N)=>P(Math.round((N/c+.5)*f),Math.round((R/l+.5)*m)),sampleValleyY:()=>null,resM:Number((p*10/2).toFixed(2))};const I=(R,N)=>{const H=Math.max(0,Math.min(m-1,Math.floor(R))),nt=Math.max(0,Math.min(f-1,Math.floor(N))),lt=R-H,Z=N-nt,K=P(nt,H),ht=P(nt+1,H),xt=P(nt+1,H+1),ut=P(nt,H+1);return lt+Z<=1?K+lt*(ut-K)+Z*(ht-K):xt+(1-lt)*(ht-xt)+(1-Z)*(ut-xt)},U=(R,N)=>{const H=Math.max(0,Math.min(s-2,Math.floor(R))),nt=Math.max(0,Math.min(n-2,Math.floor(N))),lt=R-H,Z=N-nt,K=Math.max(0,H-1),ht=Math.min(s-1,H+1),xt=Math.min(s-1,H+2),ut=Math.max(0,nt-1),at=Math.min(n-1,nt+1),ft=Math.min(n-1,nt+2),Q=Zl(e[ut*s+K],e[ut*s+H],e[ut*s+ht],e[ut*s+xt],lt),te=Zl(e[nt*s+K],e[nt*s+H],e[nt*s+ht],e[nt*s+xt],lt),W=Zl(e[at*s+K],e[at*s+H],e[at*s+ht],e[at*s+xt],lt),T=Zl(e[ft*s+K],e[ft*s+H],e[ft*s+ht],e[ft*s+xt],lt);return Zl(Q,te,W,T,Z)},D=h?.72:.45,b=1/D,w=(R,N)=>{const H=Math.max(0,Math.min(m-1,Math.floor(R))),nt=Math.max(0,Math.min(f-1,Math.floor(N)));let lt=D*D;for(let ht=-1;ht<=1;ht++){const xt=nt+ht;for(let ut=-1;ut<=1;ut++){const at=H+ut;if(y(xt,at))continue;const ft=R<at?at-R:R>at+1?R-(at+1):0,Q=N<xt?xt-N:N>xt+1?N-(xt+1):0,te=ft*p*(ft*p)+Q*x*(Q*x);te<lt&&(lt=te)}}const Z=Math.sqrt(lt),K=Math.min(1,Z*b);return K*K*(3-2*K)},L=(R,N)=>{const H=Math.max(0,Math.min(m,(R/l+.5)*m)),nt=Math.max(0,Math.min(f,(N/c+.5)*f)),lt=(R/l+.5)*(s-1),Z=(N/c+.5)*(n-1),K=I(H,nt),ht=w(H,nt);if(ht<=1e-4)return K;const xt=U(lt,Z),ut=t.evalDzU(R,N,!0);return K+ht*(xt-K+ut)},G=3,Y=G*G,X=new Int32Array(f*m).fill(-1),$=new Float32Array(C*Y);let q=0;for(let R=0;R<f;R++)for(let N=0;N<m;N++){const H=R*m+N;if(!E[H])continue;X[H]=q;const nt=q*Y;for(let lt=0;lt<=2;lt++){const K=((R+lt/2)/f-.5)*c;for(let ht=0;ht<=2;ht++){const ut=((N+ht/2)/m-.5)*l;let at;if(lt===0&&ht===0)at=y(R-1,N-1)&&y(R-1,N)&&y(R,N-1)&&y(R,N)?L(ut,K):P(R,N);else if(lt===0&&y(R-1,N)!==y(R,N)){const ft=ht/2;at=P(R,N)*(1-ft)+P(R,N+1)*ft}else if(ht===0&&y(R,N-1)!==y(R,N)){const ft=lt/2;at=P(R,N)*(1-ft)+P(R+1,N)*ft}else if(lt===2&&y(R,N)!==y(R+1,N)){const ft=ht/2;at=P(R+1,N)*(1-ft)+P(R+1,N+1)*ft}else if(ht===2&&y(R,N)!==y(R,N+1)){const ft=lt/2;at=P(R,N+1)*(1-ft)+P(R+1,N+1)*ft}else at=L(ut,K);$[nt+lt*G+ht]=at}}q++}function rt(R,N,H,nt){const lt=X[R*m+N];if(lt<0)return null;const Z=Math.max(0,Math.min(2-1e-4,(H-N)*2)),K=Math.max(0,Math.min(2-1e-4,(nt-R)*2)),ht=Math.min(1,Math.floor(Z)),xt=Math.min(1,Math.floor(K)),ut=Z-ht,at=K-xt,ft=lt*Y,Q=$[ft+xt*G+ht],te=$[ft+(xt+1)*G+ht],W=$[ft+(xt+1)*G+ht+1],T=$[ft+xt*G+ht+1];return ut+at<=1?Q+ut*(T-Q)+at*(te-Q):W+(1-ut)*(te-W)+(1-at)*(T-W)}return{vSub:2,swappedCount:C,swappedCells:E,isSwappedCell:y,getCoarseY:P,boundaryBlendAt:w,evalContinuousY:L,sampleValleyY:rt,resM:Number((p*10/2).toFixed(2))}}const zS=`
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
`,US=`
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
`;function NS(i){if(!i||i.length<=2)return i||[];const t=[i[0]];let e=i[0];for(let n=1;n<i.length-1;n++){const s=i[n],o=i[n+1],a=o[0]-e[0],r=o[1]-e[1],l=Math.hypot(a,r);if(l<=2.2){const c=l>1e-6?Math.max(0,Math.min(1,((s[0]-e[0])*a+(s[1]-e[1])*r)/(l*l))):0,h=e[0]+a*c,d=e[1]+r*c,p=Math.hypot(s[0]-h,s[1]-d),x=e[2]+(o[2]-e[2])*c;if(p<.05&&Math.abs(s[2]-x)<.05)continue}t.push(s),e=s}return t.push(i[i.length-1]),t}function FS(i,t,{snowMixUniform:e=null}={}){var _;const n=((i==null?void 0:i.streams)||[]).map(f=>({...f,pts:NS(f.pts)})),s=(((_=i==null?void 0:i.carve)==null?void 0:_.max_width_u)||.196)*.5;let o=0,a=0;for(const f of n){const m=f.pts.length;m>=2&&(o+=m*2,a+=(m-1)*6)}if(o===0||a===0)return{mesh:null,mat:null,update:()=>{},setLighting:()=>{}};const r=new Float32Array(o*3),l=new Float32Array(o*2),c=o<=65535?new Uint16Array(a):new Uint32Array(a);let h=0,d=0;for(const f of n){const m=f.pts,E=m.length;if(E<2)continue;let C=0;const y=h;for(let P=0;P<E;P++){const I=m[P],U=m[Math.max(0,P-1)],D=m[Math.min(E-1,P+1)];P>0&&(C+=Math.hypot(I[0]-U[0],I[1]-U[1]));const b=D[0]-U[0],w=D[1]-U[1],L=Math.hypot(b,w)||1,G=-w/L,Y=b/L,X=s*Math.max(0,Math.min(1,I[2])),$=I[0]-G*X,q=I[1]-Y*X,rt=I[0]+G*X,k=I[1]+Y*X;let N=t(I[0],I[1])+.036;if(X>.005){const nt=t(I[0]-G*X*.45,I[1]-Y*X*.45),lt=t(I[0]+G*X*.45,I[1]+Y*X*.45);N=Math.max(N,Math.max(nt,lt)+.012)}const H=y+P*2;r[H*3]=$,r[H*3+1]=N,r[H*3+2]=q,r[(H+1)*3]=rt,r[(H+1)*3+1]=N,r[(H+1)*3+2]=k,l[H*2]=0,l[H*2+1]=C,l[(H+1)*2]=1,l[(H+1)*2+1]=C,P<E-1&&(c[d++]=H,c[d++]=H+1,c[d++]=H+3,c[d++]=H,c[d++]=H+3,c[d++]=H+2)}h+=E*2}const p=new li;p.setAttribute("position",new $e(r,3)),p.setAttribute("aUv",new $e(l,2)),p.setIndex(new $e(c,1)),p.computeBoundingSphere();const x=new Rs({vertexShader:zS,fragmentShader:US,uniforms:{uWinterColor:{value:new Ut().setRGB(.18,.32,.51,sr)},uSummerColor:{value:new Ut().setRGB(.12,.25,.44,sr)},uSnowMix:e||{value:1},uFogColor:{value:new Ut("#dfe8f4")},uFogDensity:{value:.0014},uTint:{value:new Ut("#ffffff")}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:yo}),v=new en(p,x);return v.name="UnifiedSpringsWater",v.renderOrder=-1,{mesh:v,mat:x,update:()=>{},setLighting(f,m){f&&x.uniforms.uFogColor.value.copy(f),m&&x.uniforms.uTint.value.copy(m)}}}const BS=.45,OS=105,kS=125;function o0(i,t){const e=Math.ceil(i/t),n=e+(e&1),s=[0];for(let o=1;o<t;o++){const a=Math.min(i,o*n);a>s[s.length-1]&&s.push(a)}return s[s.length-1]!==i&&s.push(i),s}function rm({positions:i,uvs:t,normals:e,blends:n,baseVertCount:s,edgeTopIndices:o,indices:a,idxCursor:r}){const l=o.length;let c=s;for(let h=0;h<l;h++){const d=o[h];i[c*3+0]=i[d*3+0],i[c*3+1]=i[d*3+1]-BS,i[c*3+2]=i[d*3+2],t[c*2+0]=t[d*2+0],t[c*2+1]=t[d*2+1],e[c*3+0]=e[d*3+0],e[c*3+1]=e[d*3+1],e[c*3+2]=e[d*3+2],n[c]=n[d],c++}for(let h=0;h<l;h++){const d=(h+1)%l,p=o[h],x=o[d],v=s+h,_=s+d;a[r++]=p,a[r++]=x,a[r++]=v,a[r++]=x,a[r++]=_,a[r++]=v}return r}function VS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:h,terrainHiY:d,springCarve:p,boundsOut:x}){const v=[];for(let q=i;q<t;q+=2)v.push(q);v.push(t);const _=[];for(let q=e;q<n;q+=2)_.push(q);_.push(n);const f=v.length,m=_.length,E=f*m,C=2*(f-1)+2*(m-1),y=E+C,P=(f-1)*(m-1)*2+C*2,I=new Float32Array(y*3),U=new Float32Array(y*2),D=new Float32Array(y*3),b=new Float32Array(y),w=y<=65535?new Uint16Array(P*3):new Uint32Array(P*3),G=a/o*1.1;for(let q=0;q<f;q++){const rt=v[q],k=(rt/s-.5)*r,R=.5-k/r,N=Math.min(l-1,rt*h);for(let H=0;H<m;H++){const nt=_[H],lt=(nt/o-.5)*a,Z=lt/a+.5,K=Math.min(c-1,nt*h);let ht=d[N*c+K],xt=0,ut=0,at=1,ft=0;if(p&&p.swappedCount>0){const te=p.boundaryBlendAt(nt,rt);if(te>1e-4){xt=te,ht=p.evalContinuousY(lt,k);const W=p.evalContinuousY(lt-G,k),T=p.evalContinuousY(lt+G,k),_t=p.evalContinuousY(lt,k-G),wt=p.evalContinuousY(lt,k+G);ut=W-T,at=2*G,ft=_t-wt;const St=1/Math.sqrt(ut*ut+at*at+ft*ft);ut*=St,at*=St,ft*=St}}const Q=q*m+H;I[Q*3+0]=lt,I[Q*3+1]=ht,I[Q*3+2]=k,U[Q*2+0]=Z,U[Q*2+1]=R,D[Q*3+0]=ut,D[Q*3+1]=at,D[Q*3+2]=ft,b[Q]=xt,x.min.x=Math.min(x.min.x,lt),x.min.y=Math.min(x.min.y,ht),x.min.z=Math.min(x.min.z,k),x.max.x=Math.max(x.max.x,lt),x.max.y=Math.max(x.max.y,ht),x.max.z=Math.max(x.max.z,k)}}let Y=0;for(let q=0;q<f-1;q++)for(let rt=0;rt<m-1;rt++){const k=q*m+rt,R=(q+1)*m+rt,N=(q+1)*m+(rt+1),H=q*m+(rt+1);w[Y++]=k,w[Y++]=R,w[Y++]=H,w[Y++]=R,w[Y++]=N,w[Y++]=H}const X=[];for(let q=0;q<m-1;q++)X.push(q);for(let q=0;q<f-1;q++)X.push(q*m+(m-1));for(let q=m-1;q>0;q--)X.push((f-1)*m+q);for(let q=f-1;q>0;q--)X.push(q*m);rm({positions:I,uvs:U,normals:D,blends:b,baseVertCount:E,edgeTopIndices:X,indices:w,idxCursor:Y});const $=new li;return $.setAttribute("position",new $e(I,3)),$.setAttribute("uv",new $e(U,2)),$.setAttribute("normal",new $e(D,3)),$.setAttribute("aValleyBlend",new $e(b,1)),$.setIndex(new $e(w,1)),$.computeBoundingBox(),$.computeBoundingSphere(),{geo:$,triCount:P}}function GS({mr0:i,mr1:t,mc0:e,mc1:n,nCellRows:s,nCellCols:o,widthU:a,heightU:r,rows:l,cols:c,meshStep:h,terrainHiY:d,springCarve:p,boundsOut:x}){const v=p&&p.swappedCount>0?p.vSub:1,_=(t-i)*v+1,f=(n-e)*v+1,m=new Uint8Array(_*f);let E=0;for(let N=i;N<t;N++)for(let H=e;H<n;H++){const nt=(N-i)*v,lt=(H-e)*v;if(v>1&&p.isSwappedCell(N,H)){E+=v*v*2;for(let K=0;K<=v;K++){const ht=(nt+K)*f+lt;for(let xt=0;xt<=v;xt++)m[ht+xt]=1}}else E+=2,m[nt*f+lt]=1,m[nt*f+lt+v]=1,m[(nt+v)*f+lt]=1,m[(nt+v)*f+lt+v]=1}const C=new Int32Array(_*f).fill(-1);let y=0;for(let N=0;N<m.length;N++)m[N]&&(C[N]=y++);const P=[];for(let N=0;N<f-1;N++){const H=C[N];H>=0&&P.push(H)}for(let N=0;N<_-1;N++){const H=C[N*f+(f-1)];H>=0&&P.push(H)}for(let N=f-1;N>0;N--){const H=C[(_-1)*f+N];H>=0&&P.push(H)}for(let N=_-1;N>0;N--){const H=C[N*f];H>=0&&P.push(H)}const I=P.length,U=y+I,D=E+I*2,b=new Float32Array(U*3),w=new Float32Array(U*2),L=new Float32Array(U*3),G=new Float32Array(U),Y=U<=65535?new Uint16Array(D*3):new Uint32Array(D*3),$=a/o/v*.85,q=1/v,rt=(N,H)=>{const nt=Math.min(l-1,Math.max(0,N)*h),lt=Math.min(c-1,Math.max(0,H)*h);return d[nt*c+lt]};for(let N=0;N<_;N++){const H=i+N/v,nt=(H/s-.5)*r,lt=.5-nt/r,Z=N%v===0,K=i+Math.floor(N/v);for(let ht=0;ht<f;ht++){const xt=N*f+ht,ut=C[xt];if(ut<0)continue;const at=e+ht/v,ft=(at/o-.5)*a,Q=ft/a+.5,te=ht%v===0,W=e+Math.floor(ht/v);let T,_t=0;if(!p||p.swappedCount===0)T=rt(K,W);else if(Z&&te)p.isSwappedCell(K-1,W-1)&&p.isSwappedCell(K-1,W)&&p.isSwappedCell(K,W-1)&&p.isSwappedCell(K,W)?(_t=p.boundaryBlendAt(at,H),T=p.evalContinuousY(ft,nt)):(T=rt(K,W),_t=0);else if(Z&&p.isSwappedCell(K-1,W)!==p.isSwappedCell(K,W)){const wt=ht%v*q;T=rt(K,W)*(1-wt)+rt(K,W+1)*wt,_t=0}else if(te&&p.isSwappedCell(K,W-1)!==p.isSwappedCell(K,W)){const wt=N%v*q;T=rt(K,W)*(1-wt)+rt(K+1,W)*wt,_t=0}else _t=p.boundaryBlendAt(at,H),T=p.evalContinuousY(ft,nt);if(b[ut*3+0]=ft,b[ut*3+1]=T,b[ut*3+2]=nt,w[ut*2+0]=Q,w[ut*2+1]=lt,G[ut]=_t,_t>1e-4){const wt=p.evalContinuousY(ft-$,nt),St=p.evalContinuousY(ft+$,nt),At=p.evalContinuousY(ft,nt-$),se=p.evalContinuousY(ft,nt+$),Tt=wt-St,z=2*$,A=At-se,st=1/Math.sqrt(Tt*Tt+z*z+A*A);L[ut*3+0]=Tt*st,L[ut*3+1]=z*st,L[ut*3+2]=A*st}else L[ut*3+1]=1;x.min.x=Math.min(x.min.x,ft),x.min.y=Math.min(x.min.y,T),x.min.z=Math.min(x.min.z,nt),x.max.x=Math.max(x.max.x,ft),x.max.y=Math.max(x.max.y,T),x.max.z=Math.max(x.max.z,nt)}}let k=0;for(let N=i;N<t;N++)for(let H=e;H<n;H++){const nt=(N-i)*v,lt=(H-e)*v;if(v>1&&p.isSwappedCell(N,H))for(let K=0;K<v;K++){const ht=nt+K,xt=ht+1;for(let ut=0;ut<v;ut++){const at=lt+ut,ft=at+1,Q=C[ht*f+at],te=C[xt*f+at],W=C[xt*f+ft],T=C[ht*f+ft];Y[k++]=Q,Y[k++]=te,Y[k++]=T,Y[k++]=te,Y[k++]=W,Y[k++]=T}}else{const K=C[nt*f+lt],ht=C[(nt+v)*f+lt],xt=C[(nt+v)*f+(lt+v)],ut=C[nt*f+(lt+v)];Y[k++]=K,Y[k++]=ht,Y[k++]=ut,Y[k++]=ht,Y[k++]=xt,Y[k++]=ut}}rm({positions:b,uvs:w,normals:L,blends:G,baseVertCount:y,edgeTopIndices:P,indices:Y,idxCursor:k});const R=new li;return R.setAttribute("position",new $e(b,3)),R.setAttribute("uv",new $e(w,2)),R.setAttribute("normal",new $e(L,3)),R.setAttribute("aValleyBlend",new $e(G,1)),R.setIndex(new $e(Y,1)),R.computeBoundingBox(),R.computeBoundingSphere(),{geo:R,triCount:D}}function HS({terrainHiY:i,rows:t,cols:e,mRows:n,mCols:s,meshStep:o,widthU:a,heightU:r,terrMat:l,springCarve:c=null}){const h=n-1,d=s-1,p=o0(h,6),x=o0(d,6),v=new Ss;v.name="ChunkedTerrain";const _=[],f=[];let m=0,E=0;for(let D=0;D<p.length-1;D++){const b=p[D],w=p[D+1];for(let L=0;L<x.length-1;L++){const G=x[L],Y=x[L+1],X=new Ho,{geo:$,triCount:q}=GS({mr0:b,mr1:w,mc0:G,mc1:Y,nCellRows:h,nCellCols:d,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:X}),{geo:rt,triCount:k}=VS({mr0:b,mr1:w,mc0:G,mc1:Y,nCellRows:h,nCellCols:d,widthU:a,heightU:r,rows:t,cols:e,meshStep:o,terrainHiY:i,springCarve:c,boundsOut:X});m+=q,E+=k;const R=new en(rt,l);R.name=`TerrainChunk_${D}_${L}`,R.receiveShadow=!0,R.frustumCulled=!1,R.renderOrder=-2,v.add(R);const N=X.clone().expandByScalar(1.5);_.push({id:`${D}_${L}`,mesh:R,geoHigh:$,geoLow:rt,isHigh:!1,bounds:X,cullBounds:N})}}let C=0,y=_.length;function P(D,{forceLow:b=!1}={}){f.length=0,C=0,y=0;for(let w=0;w<_.length;w++){const L=_[w],G=D.isBoxInVisualView(L.cullBounds);if(L.mesh.visible=G,!!G){if(b)L.isHigh&&(L.mesh.geometry=L.geoLow,L.isHigh=!1);else{const Y=L.bounds.distanceToPoint(D.camPos);L.isHigh&&Y>kS?(L.mesh.geometry=L.geoLow,L.isHigh=!1):!L.isHigh&&Y<OS&&(L.mesh.geometry=L.geoHigh,L.isHigh=!0)}L.isHigh?C++:y++,f.push(L.mesh)}}}function I(){return f}function U(){return{totalChunks:_.length,visibleChunks:f.length,highChunks:C,lowChunks:y}}return{group:v,chunks:_,updateVisibility:P,getVisibleMeshes:I,getLodStats:U,stats:{chunks:_.length,highTris:m,lowTris:E,swappedCells:(c==null?void 0:c.swappedCount)??0,vSub:(c==null?void 0:c.vSub)??1,resM:(c==null?void 0:c.resM)??null}}}const Au=["cullForest","lifts","skiers","dogTrailsSpray","landmarks","streamsWater","atmosphere","controls","mapOverlay","shadowUpdate","renderCpu","totalCpu","frameInterval","gpuMs"];function WS(i,t){const e=Math.min(t,i.length);if(e===0)return{avg:0,med:0,p95:0,n:0};const n=new Float64Array(e);let s=0;for(let r=0;r<e;r++){const l=i[r];n[r]=l,s+=l}n.sort();const o=n[Math.floor(e*.5)],a=n[Math.min(e-1,Math.floor(e*.95))];return{avg:Number((s/e).toFixed(3)),med:Number(o.toFixed(3)),p95:Number(a.toFixed(3)),n:e}}function XS(i,{windowSize:t=240}={}){var D;const e={},n={},s={};for(const b of Au)e[b]=new Float64Array(t),n[b]=0,s[b]=0;const o=i.getContext(),r=!!((D=i.capabilities)!=null&&D.isWebGL2)?o.getExtension("EXT_disjoint_timer_query_webgl2"):null,l=o.getExtension("WEBGL_debug_renderer_info"),c=l?o.getParameter(l.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER),h=16,d=new Array(h).fill(null);let p=0,x=0,v=0,_=null,f=0;const m=new un;function E(b,w){const L=e[b];L[s[b]]=w,s[b]=(s[b]+1)%t,n[b]<t&&n[b]++}function C(){if(r){if(o.getParameter(r.GPU_DISJOINT_EXT)){for(f++;v>0;){const b=d[p];d[p]=null,b&&o.deleteQuery(b),p=(p+1)%h,v--}return}for(;v>0;){const b=d[p];if(!b||!o.getQueryParameter(b,o.QUERY_RESULT_AVAILABLE))break;const w=o.getQueryParameter(b,o.QUERY_RESULT);o.deleteQuery(b),d[p]=null,p=(p+1)%h,v--,E("gpuMs",w*1e-6)}}}function y(){if(C(),!r||v>=h-1)return;const b=o.createQuery();b&&(o.beginQuery(r.TIME_ELAPSED_EXT,b),_=b)}function P(){!r||!_||(o.endQuery(r.TIME_ELAPSED_EXT),d[x]=_,x=(x+1)%h,v++,_=null)}function I(){for(const b of Au)n[b]=0,s[b]=0;f=0}function U({riversMode:b,mapMode:w,valleyStats:L,terrainLod:G,treeLod:Y,cullingStats:X}){C(),i.getDrawingBufferSize(m);const $={};for(const N of Au)$[N]=WS(e[N],n[N]);const q=$.totalCpu.med||0,rt=$.gpuMs.med||0,k=Math.max(q,rt,.001),R=$.frameInterval.med||0;return{glRenderer:c,hasTimerQuery:!!r,gpuDisjointCount:f,pixelRatio:i.getPixelRatio(),drawingBuffer:[m.x,m.y],riversMode:b,mapMode:w,valleyStats:L||null,terrainLod:G||null,treeLod:Y||null,cullingStats:X||null,renderInfo:{calls:i.info.render.calls,triangles:i.info.render.triangles,geometries:i.info.memory.geometries,textures:i.info.memory.textures,programs:i.info.programs?i.info.programs.length:null},impliedFps:Number((1e3/k).toFixed(1)),measuredDisplayFps:R>0?Number((1e3/R).toFixed(1)):0,metrics:$}}return{record:E,beginGpuFrame:y,endGpuFrame:P,reset:I,snapshot:U}}const YS="http://www.w3.org/2000/svg",Li=new S,_r=new S,Cu=new S,a0=new Zf,r0=new un,l0=new S,qS=new S,os=Array.from({length:10},()=>({x:0,y:0})),jl=Array.from({length:16},()=>({x:0,y:0,r:0}));function ZS(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function jS(i){let t=i|0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Mr(i,t,e,n,s,o=.085,a=.09){const r=jS(s),l=[],c=Math.PI*2/n,h=-Math.PI*.5+(r()-.5)*.14;for(let d=0;d<n;d++){const p=h+d*c+(r()-.5)*c*a,x=e*(1+(r()-.5)*2*o);l.push({x:i+Math.cos(p)*x,y:t+Math.sin(p)*x})}return l}function qa(i){return i.map(t=>`${t.x.toFixed(1)},${t.y.toFixed(1)}`).join(" ")}function KS(i,t){const e=[],n=i.length;for(let s=0;s<n;s++){const o=i[s],a=i[(s+1)%n],r=o.y>=t,l=a.y>=t;if(r&&l)e.push(a);else if(r&&!l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t})}else if(!r&&l){const c=(t-o.y)/(a.y-o.y||1e-6);e.push({x:o.x+(a.x-o.x)*c,y:t}),e.push(a)}}return e}function $S(i,t=.76,e=.7,n=1.5){let s=0,o=0;for(let r=0;r<i.length;r++)s+=i[r].x,o+=i[r].y;const a=i.length||1;return s/=a,o/=a,{pts:i.map(r=>({x:s+(r.x-s)*t,y:o+(r.y-o)*e+n})),cx:s,cy:o+n}}function QS(i,t,e,n,s){const o=e-i,a=n-t;if(o*o+a*a<1e-4)return{x:i,y:t};let l=1/0;const c=s.length;for(let h=0;h<c;h++){const d=s[h].x,p=s[h].y,x=s[(h+1)%c].x,v=s[(h+1)%c].y,_=x-d,f=v-p,m=o*f-a*_;if(Math.abs(m)<1e-7)continue;const E=d-i,C=p-t,y=(E*f-C*_)/m,P=(E*a-C*o)/m;y>0&&P>=-1e-4&&P<=1.0001&&y<l&&(l=y)}return Number.isFinite(l)?{x:i+o*l,y:t+a*l}:{x:i,y:t}}function c0({size:i=128,baseRgb:t,grainRgb:e,burnRgb:n,grainStrength:s=.24,vignetteStrength:o=.5,speckleStrength:a=.14}){const r=document.createElement("canvas");r.width=i,r.height=i;const l=r.getContext("2d"),c=l.createImageData(i,i),h=c.data,d=i*.5;for(let p=0;p<i;p++){const x=(p-d)/d;for(let v=0;v<i;v++){const _=(v-d)/d,f=Math.min(1,Math.hypot(_,x)),m=Math.sin(p*.34+Math.sin(v*.085)*2.1)*.5+Math.sin(p*.79+v*.04)*.35+Math.sin(v*.12+p*.18)*.15,E=Math.max(0,Math.min(1,.5+m*.45)),C=(ZS(v,p)-.5)*a,y=Math.pow(f,1.75)*o,P=(p*i+v)*4;for(let I=0;I<3;I++){let U=t[I]+(e[I]-t[I])*E*s;U=U+(n[I]-U)*y+C*255,h[P+I]=Math.max(0,Math.min(255,Math.round(U)))}h[P+3]=255}}return l.putImageData(c,0,0),r.toDataURL("image/png")}function Rn(i,t){const e=document.createElementNS(YS,i);if(t)for(const[n,s]of Object.entries(t))e.setAttribute(n,String(s));return e}function JS(i,t=11){const e=String(i||"").trim().split(/\s+/).filter(Boolean);if(e.length<=1)return e;const n=[];let s="";for(const o of e){const a=s?`${s} ${o}`:o;a.length<=t||!s?s=a:(n.push(s),s=o)}return s&&n.push(s),n.slice(0,3)}function Pu(i){const t=Rn("g",{fill:"#141414",stroke:"#141414","stroke-linejoin":"round","stroke-linecap":"round"});if(i==="skipass"){const e=Rn("g",{transform:"rotate(-14)"});e.appendChild(Rn("rect",{x:-7.5,y:-5.4,width:15,height:10.8,rx:1.8,fill:"none","stroke-width":1.85})),e.appendChild(Rn("path",{d:"M-2.2,-5.4 L-2.2,-7.6 L2.2,-7.6 L2.2,-5.4",fill:"none","stroke-width":1.5})),e.appendChild(Rn("path",{d:"M-4.6,2.2 L-1.4,-1.8 L1.2,1.2 L3.1,-0.9 L5.0,2.2 Z","stroke-width":.8})),e.appendChild(Rn("line",{x1:-4.4,y1:-2.4,x2:-1.4,y2:-2.4,"stroke-width":1.5})),t.appendChild(e)}else i==="food"?(t.appendChild(Rn("path",{d:"M-4.2,-7.2 L-4.2,-1.6 M-2.3,-7.2 L-2.3,-1.6 M-0.4,-7.2 L-0.4,-1.6 M-4.2,-1.6 Q-2.3,0.4 -0.4,-1.6 M-2.3,-1.4 L-2.3,7.2",fill:"none","stroke-width":1.6})),t.appendChild(Rn("path",{d:"M3.6,7.2 L3.6,-6.8 C5.5,-5.2 5.6,-0.4 3.6,1.1",fill:"#141414","stroke-width":1.3}))):i==="rental"?(t.appendChild(Rn("rect",{x:-2.1,y:-7.8,width:4.2,height:15.6,rx:2.1,fill:"#141414",stroke:"none"})),t.appendChild(Rn("line",{x1:-6.4,y1:6.8,x2:6.4,y2:-6.8,"stroke-width":2.1})),t.appendChild(Rn("line",{x1:6.4,y1:6.8,x2:-6.4,y2:-6.8,"stroke-width":2.1}))):i==="tbar"?(t.appendChild(Rn("path",{d:"M0,-8.0 L0,4.8 M-5.8,4.8 L5.8,4.8 M-5.8,4.8 L-5.8,6.7 M5.8,4.8 L5.8,6.7",fill:"none","stroke-width":2})),t.appendChild(Rn("circle",{cx:0,cy:-6.8,r:1.5,fill:"#141414",stroke:"none"}))):i==="chairlift"&&(t.appendChild(Rn("path",{d:"M-5.2,-7.6 L5.2,-7.6 M0,-7.6 L0,-2.6 L-3.6,-1.6 L-3.6,3.8 L4.4,3.8 L4.4,6.4 L1.8,6.4",fill:"none","stroke-width":2})),t.appendChild(Rn("line",{x1:-3.6,y1:3.8,x2:4.4,y2:3.8,"stroke-width":2.4})));return t}function t2(i,t,e,n,s,o){const a=s-e,r=o-n,l=a*a+r*r;if(l<1e-4)return Math.hypot(i-e,t-n);const c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*r)/l));return Math.hypot(i-(e+a*c),t-(n+r*c))}function e2(i,t,e,n,s,o,a,r,l,c,h){const x=Math.max(e+18,Math.min(a-e-18,i)),v=Math.max(e+94,Math.min(r-e-18,t)),_=Math.hypot(i-x,t-v)*8,f=Math.max(n.minX,Math.min(x,n.maxX)),m=Math.max(n.minY,Math.min(v,n.maxY)),E=Math.hypot(x-f,v-m),C=e+10,y=E<C?(C-E)*5e3+25e3:0;let P=0;for(let b=0;b<h;b++){const w=c[b],L=e+w.r+14,G=Math.hypot(x-w.x,v-w.y);G<L&&(P+=(L-G)*4e3+2e4)}const I=Math.hypot(x-s,v-o),U=v>o-e*.35?115:0,D=l?-65:0;return{x,y:v,score:y+P+_+I+U+D}}function n2({container:i=document.body,isMobile:t=!1}={}){const e=document.createElement("div");e.className="info-bubbles-layer";const n=Rn("svg",{class:"info-bubbles-stems","aria-hidden":"true"}),s=Rn("defs"),o=c0({baseRgb:[34,46,60],grainRgb:[26,36,48],burnRgb:[18,26,36],grainStrength:.3,vignetteStrength:.42,speckleStrength:.06}),a=c0({baseRgb:[234,214,176],grainRgb:[198,170,128],burnRgb:[164,134,92],grainStrength:.28,vignetteStrength:.28,speckleStrength:.16}),r=(R,N)=>{const H=Rn("pattern",{id:R,patternUnits:"userSpaceOnUse",width:128,height:128});return H.appendChild(Rn("image",{href:N,x:0,y:0,width:128,height:128})),H};s.appendChild(r("info-slate-grain",o)),s.appendChild(r("info-wood-badge",a)),n.appendChild(s),e.appendChild(n),i.appendChild(e);const l=new Map,c=t?48:56,h=28;function d(R,N,{isLift:H=!1,puffRadius:nt=c}={}){const lt=document.createElement("div");lt.className="info-bubble-puff",lt.style.transform=`translate3d(${R.toFixed(1)}px, ${N.toFixed(1)}px, 0)`;const Z=Math.round(nt*1.95),K=Z*.5,ht=Rn("svg",{class:"info-puff-flash",viewBox:`${-K} ${-K} ${Z} ${Z}`,width:Z,height:Z});ht.style.marginLeft=`${-K}px`,ht.style.marginTop=`${-K}px`;const xt=Mr(0,0,nt*.86,9,307,.14,.12);ht.appendChild(Rn("polygon",{points:qa(xt),fill:H?"rgba(174, 212, 242, 0.52)":"rgba(155, 174, 194, 0.56)",stroke:H?"rgba(235, 246, 255, 0.45)":"rgba(255, 255, 255, 0.45)","stroke-width":1.2}));const ut=nt*.78;for(const[ft,Q,te,W]of[[-ut*.85,-ut*.45,ut*.8,ut*.52],[-ut*.3,ut*.82,ut*.45,-ut*.78],[-ut*.15,-ut*.05,ut*.88,-ut*.18]])ht.appendChild(Rn("line",{x1:ft.toFixed(1),y1:Q.toFixed(1),x2:te.toFixed(1),y2:W.toFixed(1),stroke:"rgba(255, 255, 255, 0.72)","stroke-width":1.1,"stroke-linecap":"round"}));lt.appendChild(ht);const at=H?["rgba(68, 128, 178, 0.85)","rgba(118, 174, 218, 0.84)","rgba(198, 228, 250, 0.8)"]:["rgba(54, 70, 88, 0.86)","rgba(104, 124, 144, 0.84)","rgba(176, 192, 208, 0.8)"];for(let ft=0;ft<14;ft++){const Q=ft/14*Math.PI*2+(ft%2?.14:-.11),te=nt*(.85+ft*37%100/125),W=(H?13:16)+ft*5%15,T=W*.5,_t=Rn("svg",{class:"info-puff-shard-poly",viewBox:"-16 -16 32 32",width:W,height:W});_t.style.marginLeft=`${-T}px`,_t.style.marginTop=`${-T}px`,_t.style.setProperty("--tx",`${(Math.cos(Q)*te).toFixed(1)}px`),_t.style.setProperty("--ty",`${(Math.sin(Q)*te).toFixed(1)}px`),_t.style.setProperty("--rot",`${(ft%2?1:-1)*(90+ft*29%130)}deg`),_t.style.setProperty("--sc",`${(.95+ft%3*.18).toFixed(2)}`);const wt=ft%2===0?3:4,St=Mr(0,0,12.5,wt,503+ft*41,.34,.28);_t.appendChild(Rn("polygon",{points:qa(St),fill:at[ft%at.length],stroke:"rgba(255, 255, 255, 0.52)","stroke-width":1,"stroke-linejoin":"miter"})),lt.appendChild(_t)}for(let ft=0;ft<10;ft++){const Q=ft/10*Math.PI*2+.27,te=nt*(1.2+ft%4*.24),W=document.createElement("span");W.className="info-puff-shard",W.style.setProperty("--tx",`${(Math.cos(Q)*te).toFixed(1)}px`),W.style.setProperty("--ty",`${(Math.sin(Q)*te).toFixed(1)}px`),W.style.setProperty("--rot",`${(Q*180/Math.PI+ft*37).toFixed(1)}deg`),ft===1||ft===6?W.style.backgroundColor="rgba(226, 206, 170, 0.88)":ft%2===0?W.style.backgroundColor=H?"rgba(198, 228, 250, 0.88)":"rgba(176, 192, 208, 0.88)":W.style.backgroundColor=H?"rgba(84, 146, 196, 0.9)":"rgba(84, 102, 122, 0.9)",lt.appendChild(W)}for(let ft=0;ft<6;ft++){const Q=ft/6*Math.PI*2+.21,te=document.createElement("span");te.className="info-puff-tick",te.style.setProperty("--tx",`${(Math.cos(Q)*nt*1.48).toFixed(1)}px`),te.style.setProperty("--ty",`${(Math.sin(Q)*nt*1.48).toFixed(1)}px`),te.style.setProperty("--ang",`${(Q*180/Math.PI).toFixed(1)}deg`),lt.appendChild(te)}e.appendChild(lt),window.setTimeout(()=>{lt.remove()},300)}let p=null;const x=document.createElement("div");x.className="info-modal-backdrop",x.style.display="none";const v=document.createElement("div");v.className="info-modal",v.setAttribute("role","dialog"),v.setAttribute("aria-modal","true");const _=document.createElement("button");_.type="button",_.className="info-modal-close",_.setAttribute("aria-label","Close");const f=Rn("svg",{viewBox:"-24 -24 48 48",width:46,height:46});f.appendChild(Rn("polygon",{points:qa(Mr(0,0,20,7,777,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"})),f.appendChild(Rn("path",{d:"M-6.5,-6.5 L6.5,6.5 M6.5,-6.5 L-6.5,6.5",stroke:"#141414","stroke-width":3.2,"stroke-linecap":"round"})),_.appendChild(f);const m=document.createElement("div");m.className="info-modal-header";const E=document.createElement("div");E.className="info-modal-badges";const C=document.createElement("h2");C.className="info-modal-title",m.appendChild(E),m.appendChild(C);const y=document.createElement("div");y.className="info-modal-body";const P=document.createElement("p");P.className="info-modal-text";const I=document.createElement("div");I.className="info-modal-photos";const U=document.createElement("div");U.className="info-modal-links",y.appendChild(P),y.appendChild(I),y.appendChild(U),v.appendChild(_),v.appendChild(m),v.appendChild(y),x.appendChild(v),i.appendChild(x);function D(){return p===null?!1:(p=null,x.classList.remove("is-open"),x.style.display="none",!0)}function b(R){const N=l.get(R);if(!N)return!1;p=R,C.textContent=N.name,E.innerHTML="";for(let Z=0;Z<N.badges.length;Z++){const K=Rn("svg",{viewBox:"-22 -22 44 44",width:38,height:38});K.appendChild(Rn("polygon",{points:qa(Mr(0,0,18.5,7,N.seed+131+Z*19,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const ht=Pu(N.badges[Z]);ht.setAttribute("transform","scale(1.12)"),K.appendChild(ht),E.appendChild(K)}const H=N.details||{};P.textContent=H.text||"",P.style.display=H.text?"":"none",I.innerHTML="";const nt=Array.isArray(H.photos)?H.photos:[];I.style.display=nt.length?"":"none";for(const Z of nt){const K=document.createElement("img");K.src=typeof Z=="string"?Z:Z.src,K.alt=typeof Z=="string"?N.name:Z.alt||N.name,K.loading="lazy",I.appendChild(K)}U.innerHTML="";const lt=Array.isArray(H.links)?H.links:[];U.style.display=lt.length?"":"none";for(const Z of lt){const K=document.createElement("a");K.className="info-modal-link",K.href=Z.url||Z.href||"#",K.target="_blank",K.rel="noopener noreferrer",K.textContent=Z.label||Z.url,U.appendChild(K)}return x.style.display="flex",x.classList.remove("is-open"),v.offsetWidth,x.classList.add("is-open"),!0}_.addEventListener("click",R=>{R.stopPropagation(),D()}),x.addEventListener("pointerdown",R=>{R.stopPropagation()}),x.addEventListener("click",R=>{R.stopPropagation(),R.target===x&&D()}),v.addEventListener("click",R=>{R.stopPropagation()}),window.addEventListener("keydown",R=>{R.key==="Escape"&&p!==null&&D()});function w({id:R,name:N,anchorPos:H=null,anchorPts:nt=null,poleData:lt=null,avoidPts:Z=[],badges:K=[],details:ht=null,variant:xt="building",showInMapMode:ut=!0,initiallyOpen:at=!0,maxDistance:ft=160,seed:Q=17,onMore:te=null}){if(!R||l.has(R))return l.get(R);const W=xt==="lift",T=W?t?30:34:c,wt=T+(W?14:h),St=wt*2,At=document.createElement("div");At.className=W?"info-bubble info-bubble-lift":"info-bubble",At.dataset.bubbleId=R,At.style.display="none",At.style.width=`${St}px`,At.style.height=`${St}px`,At.style.marginLeft=`${-wt}px`,At.style.marginTop=`${-wt}px`;const se=Rn("svg",{class:"info-bubble-svg",viewBox:`0 0 ${St} ${St}`,width:St,height:St}),Tt=Mr(wt,wt,T,9,Q,.08,.085),z=qa(Tt),A=KS(Tt,wt+T*.21),{pts:st,cx:bt,cy:Gt}=$S(A,.78,.72,1.2),V=qa(st),F=Rn("g",{class:"info-bubble-body"});W?(F.appendChild(Rn("polygon",{points:z,fill:"rgba(68, 128, 178, 0.52)"})),F.appendChild(Rn("polygon",{points:z,fill:"rgba(195, 228, 250, 0.14)"}))):(F.appendChild(Rn("polygon",{points:z,fill:"rgba(22, 31, 42, 0.78)"})),F.appendChild(Rn("polygon",{points:z,fill:"url(#info-slate-grain)","fill-opacity":.34})));const ct=JS(N,W?t?7:8:t?8:10),it=ct.reduce((Fe,Hn)=>Math.max(Fe,Hn.length),0),jt=W?t?9.8:11:t?14.5:17;let Rt=jt;W?it>=10?Rt=jt*.78:(it>=8||ct.length>=3)&&(Rt=jt*.86):it>=12?Rt=jt*.76:(it>=9||ct.length>=3)&&(Rt=jt*.86);const Ft=Rt*1.12,ue=wt-T*.21-(ct.length-1)*Ft*.5,$t=Rn("text",{class:"info-bubble-title",x:wt,y:ue,"text-anchor":"middle","dominant-baseline":"central","font-size":Rt});for(let Fe=0;Fe<ct.length;Fe++){const Hn=Rn("tspan",{x:wt,dy:Fe===0?0:Ft});Hn.textContent=ct[Fe],$t.appendChild(Hn)}F.appendChild($t),se.appendChild(F);const me=Rn("g",{class:"info-bubble-more",role:"button",tabindex:"0","aria-label":`${N}: More`});me.appendChild(Rn("polygon",{points:V,transform:W?"translate(0, 1.6)":"translate(0, 2.2)",fill:W?"rgba(14, 34, 56, 0.34)":"rgba(6, 12, 20, 0.48)"})),me.appendChild(Rn("polygon",{class:"info-bubble-more-bg",points:V,fill:W?"rgba(255, 255, 255, 0.22)":"rgba(56, 78, 98, 0.9)",stroke:W?"none":"rgba(255, 255, 255, 0.36)","stroke-width":W?0:1.25,"stroke-linejoin":"round"}));const Yt=Rn("text",{class:"info-bubble-more-label",x:bt,y:Gt,"text-anchor":"middle","dominant-baseline":"central","font-size":W?t?7.5:8.5:t?10:11.5});Yt.textContent="More",me.appendChild(Yt),se.appendChild(me),se.appendChild(Rn("polygon",{class:"info-bubble-outline",points:z,fill:"none",stroke:W?"none":"rgba(255, 255, 255, 0.62)","stroke-width":W?0:2.2,"stroke-linejoin":"round"}));const Ee=W?t?13:15.5:t?18:21.5,j=K.length>1?Ee*.84:Ee,Qt=W?K.length>1?.78:.92:K.length>1?1.02:1.22;for(let Fe=0;Fe<K.length;Fe++){const Hn=(W?-Math.PI*.78:-Math.PI*.77)+Fe*.48,vi=wt+Math.cos(Hn)*(T*(W?1.03:.94)),zn=wt+Math.sin(Hn)*(T*(W?1.03:.94)),sn=Rn("g",{class:"info-bubble-badge",transform:`translate(${vi.toFixed(1)}, ${zn.toFixed(1)})`}),mn=Mr(0,0,j,7,Q+97+Fe*29,.09,.08);sn.appendChild(Rn("polygon",{points:qa(mn),fill:"url(#info-wood-badge)",stroke:"none"}));const kn=Pu(K[Fe]);kn.setAttribute("transform",`scale(${Qt})`),sn.appendChild(kn),se.appendChild(sn)}At.appendChild(se),e.appendChild(At);const gt=Rn("g",{class:"info-bubble-stem-group"});gt.style.display="none";const Vt=Rn("line",{class:"info-bubble-stem",stroke:W?"rgba(225, 242, 255, 0.55)":"rgba(255, 255, 255, 0.68)","stroke-width":W?1.6:2,"stroke-linecap":"round"}),fe=Rn("circle",{class:"info-bubble-stem-dot",r:W?2.8:3.6,fill:W?"rgba(225, 242, 255, 0.78)":"rgba(255, 255, 255, 0.88)",stroke:W?"rgba(30, 68, 108, 0.35)":"rgba(28, 45, 58, 0.45)","stroke-width":1.2});gt.appendChild(Vt),gt.appendChild(fe),n.appendChild(gt);let ne=null;if(ut&&K.length>0){const Fe=t?16:18,Hn=t?.96:1.08,vi=Fe*1.45,zn=Math.ceil(Fe*2+vi*Math.max(0,K.length-1)+6),sn=Math.ceil(Fe*2+6);ne=document.createElement("button"),ne.type="button",ne.className="info-map-badge",ne.dataset.bubbleId=R,ne.setAttribute("aria-label",N),ne.style.display="none",ne.style.width=`${zn}px`,ne.style.height=`${sn}px`,ne.style.marginLeft=`${-zn*.5}px`,ne.style.marginTop=`${-sn*.5}px`;const mn=Rn("svg",{viewBox:`0 0 ${zn} ${sn}`,width:zn,height:sn}),kn=zn*.5-vi*(K.length-1)*.5;for(let yi=0;yi<K.length;yi++){const Un=Rn("g",{transform:`translate(${(kn+yi*vi).toFixed(1)}, ${(sn*.5).toFixed(1)})`});Un.appendChild(Rn("polygon",{points:qa(Mr(0,0,Fe,7,Q+157+yi*29,.08,.08)),fill:"url(#info-wood-badge)",stroke:"none"}));const Ji=Pu(K[yi]);Ji.setAttribute("transform",`scale(${Hn})`),Un.appendChild(Ji),mn.appendChild(Un)}ne.appendChild(mn),e.appendChild(ne)}const Le=Array.isArray(lt)&&lt.length>0?lt.map(Fe=>({base:Fe.base instanceof S?Fe.base.clone():new S(...Fe.base),top:Fe.top instanceof S?Fe.top.clone():new S(...Fe.top),segments:(Fe.segments||[]).map(([Hn,vi,zn])=>({a:Hn instanceof S?Hn.clone():new S(...Hn),b:vi instanceof S?vi.clone():new S(...vi),r:zn||.13}))})):null,nn=Le?Le.map(Fe=>Fe.top.clone()):Array.isArray(nt)&&nt.length>0?nt.map(Fe=>Fe instanceof S?Fe.clone():new S(...Fe)):null,cn=H instanceof S?H.clone():Array.isArray(H)?new S(...H):nn?nn[0].clone():new S,Ne={id:R,name:N,variant:xt,radius:T,badges:[...K],details:ht,seed:Q,anchorPos:cn,anchorPts:nn,poleData:Le,avoidPts:Z.map(Fe=>Fe instanceof S?Fe.clone():new S(...Fe)),maxDistance:ft,el:At,mapBadgeEl:ne,stemGroup:gt,stemLine:Vt,stemDot:fe,polyLocalPts:Tt.map(Fe=>({x:Fe.x-wt,y:Fe.y-wt})),isOpen:!!at,visible:!1,mapBadgeVisible:!1,hasPos:!1,slotIdx:-1,activePoleIdx:-1,preferredPoleIdx:-1,offX:0,offY:0,curX:0,curY:0,lastRenderX:-9999,lastRenderY:-9999,lastMapX:-9999,lastMapY:-9999,lastAnchorX:-9999,lastAnchorY:-9999,lastStemX1:-9999,lastStemY1:-9999,onMore:te},On=Fe=>{Fe.stopPropagation(),b(R),typeof Ne.onMore=="function"&&Ne.onMore(Ne)};return me.addEventListener("pointerdown",Fe=>{Fe.stopPropagation()}),me.addEventListener("click",On),ne&&(ne.addEventListener("pointerdown",Fe=>{Fe.stopPropagation()}),ne.addEventListener("click",On)),At.addEventListener("pointerdown",Fe=>{Fe.stopPropagation()}),At.addEventListener("click",Fe=>{Fe.stopPropagation(),X(R,!0)}),l.set(R,Ne),Ne}function L(R,N){R.visible!==N&&(R.visible=N,R.el.style.display=N?"block":"none",R.stemGroup.style.display=N?"":"none")}function G(R,N){!R.mapBadgeEl||R.mapBadgeVisible===N||(R.mapBadgeVisible=N,R.mapBadgeEl.style.display=N?"block":"none")}function Y(R){const N=l.get(R);return N?(N.isOpen||(N.isOpen=!0,N.hasPos=!1,N.slotIdx=-1,N.activePoleIdx=-1,N.el.classList.remove("is-opening"),N.el.offsetWidth,N.el.classList.add("is-opening")),!0):!1}function X(R,N=!0){const H=l.get(R);if(!H||!H.isOpen)return!1;H.isOpen=!1,H.el.classList.remove("is-opening");const nt=H.curX,lt=H.curY,Z=H.hasPos;return L(H,!1),N&&Z&&d(nt,lt,{isLift:H.variant==="lift",puffRadius:H.radius}),!0}function $(R,{hidden:N=!1,mapMode:H=!1,dt:nt=1/60}={}){var at,ft;R.updateMatrixWorld();const lt=window.innerWidth,Z=window.innerHeight,K=lt*.5,ht=Z*.5,xt=1-Math.exp(-7*Math.min(Math.max(nt,.001),.05));Cu.copy(R.position);let ut=0;for(const Q of l.values()){if(N){L(Q,!1),G(Q,!1);continue}if(H){if(L(Q,!1),!Q.mapBadgeEl)continue;if(Li.copy(Q.anchorPos).project(R),Li.z<-1||Li.z>1){G(Q,!1);continue}const Yt=(Li.x*.5+.5)*lt,Ee=(-Li.y*.5+.5)*Z;if(Yt<-40||Yt>lt+40||Ee<-40||Ee>Z+40){G(Q,!1);continue}G(Q,!0),(Math.abs(Yt-Q.lastMapX)>.04||Math.abs(Ee-Q.lastMapY)>.04)&&(Q.lastMapX=Yt,Q.lastMapY=Ee,Q.mapBadgeEl.style.transform=`translate3d(${Yt.toFixed(2)}px, ${Ee.toFixed(2)}px, 0)`);continue}if(G(Q,!1),!Q.isOpen){L(Q,!1);continue}let te=0,W=0,T=0,_t=0,wt=0,St=0,At=0;if(Q.anchorPts&&Q.anchorPts.length>0){let Yt=-1,Ee=1/0,j=1/0,Qt=0,gt=0;const Vt=Q.preferredPoleIdx>=0?Q.preferredPoleIdx:Q.activePoleIdx;for(let cn=0;cn<Q.anchorPts.length;cn++){const Ne=Q.anchorPts[cn],On=Cu.distanceTo(Ne);if(On>Q.maxDistance||(Li.copy(Ne).project(R),Li.z<-1||Li.z>1))continue;const Fe=(Li.x*.5+.5)*lt,Hn=(-Li.y*.5+.5)*Z;if(Fe<24||Fe>lt-24||Hn<76||Hn>Z-24)continue;const vi=On*1.4+Math.hypot(Fe-K,Hn-ht)*.015+(cn===Q.preferredPoleIdx?-1e3:cn===Vt?-5.5:0);vi<Ee&&(Ee=vi,Yt=cn,j=On,Qt=Fe,gt=Hn)}if(Q.preferredPoleIdx=-1,Yt<0){Q.hasPos=!1,Q.slotIdx=-1,Q.activePoleIdx=-1,L(Q,!1);continue}const fe=Q.anchorPts[Yt];Q.activePoleIdx!==Yt&&(Q.activePoleIdx=Yt,Q.hasPos=!1,Q.slotIdx=-1),Q.anchorPos.copy(fe),te=j,W=Qt,T=gt;const ne=(ft=(at=Q.poleData)==null?void 0:at[Yt])==null?void 0:ft.base;ne?_r.copy(ne).project(R):_r.set(fe.x,fe.y-1.2,fe.z).project(R);const Le=(_r.x*.5+.5)*lt,nn=(-_r.y*.5+.5)*Z;_t=Math.min(W,Le)-16,wt=Math.max(W,Le)+16,St=Math.min(T-12,nn)-10,At=Math.max(T,nn)+12}else{if(te=Cu.distanceTo(Q.anchorPos),te>Q.maxDistance){Q.hasPos=!1,Q.slotIdx=-1,L(Q,!1);continue}if(Li.copy(Q.anchorPos).project(R),Li.z<-1||Li.z>1){L(Q,!1);continue}if(W=(Li.x*.5+.5)*lt,T=(-Li.y*.5+.5)*Z,W<-120||W>lt+120||T<-120||T>Z+120){L(Q,!1);continue}_t=W-18,wt=W+18,St=T-14,At=T+14;const Yt=Q.avoidPts;for(let Ee=0;Ee<Yt.length;Ee++)if(Li.copy(Yt[Ee]).project(R),Li.z>=-1&&Li.z<=1){const j=(Li.x*.5+.5)*lt,Qt=(-Li.y*.5+.5)*Z;j<_t&&(_t=j),j>wt&&(wt=j),Qt<St&&(St=Qt),Qt>At&&(At=Qt)}}const se=Q.radius,Tt={minX:_t,maxX:wt,minY:St,maxY:At},z=se+(Q.variant==="lift"?12:24),A=(_t+wt)*.5,st=(St+At)*.5;os[0].x=A,os[0].y=St-z-14,os[1].x=wt+z,os[1].y=St-se*.65,os[2].x=_t-z,os[2].y=St-se*.65,os[3].x=wt+z+14,os[3].y=st-se*.15,os[4].x=_t-z-14,os[4].y=st-se*.15,os[5].x=wt+z,os[5].y=St-z-26,os[6].x=_t-z,os[6].y=St-z-26,os[7].x=A+(A<K?se*1.4:-se*1.4),os[7].y=St-z-36,os[8].x=wt+z,os[8].y=At+z,os[9].x=_t-z,os[9].y=At+z;let bt=os[0].x,Gt=os[0].y,V=0,F=1/0;for(let Yt=0;Yt<os.length;Yt++){const Ee=e2(os[Yt].x,os[Yt].y,se,Tt,W,T,lt,Z,Q.slotIdx===Yt,jl,ut);Ee.score<F&&(F=Ee.score,bt=Ee.x,Gt=Ee.y,V=Yt)}Q.slotIdx=V;const ct=bt-W,it=Gt-T;Q.hasPos?(Q.offX+=(ct-Q.offX)*xt,Q.offY+=(it-Q.offY)*xt):(Q.offX=ct,Q.offY=it,Q.hasPos=!0),Q.curX=W+Q.offX,Q.curY=T+Q.offY,ut<jl.length&&(jl[ut].x=Q.curX,jl[ut].y=Q.curY,jl[ut].r=se,ut++),L(Q,!0),(Math.abs(Q.curX-Q.lastRenderX)>.04||Math.abs(Q.curY-Q.lastRenderY)>.04)&&(Q.lastRenderX=Q.curX,Q.lastRenderY=Q.curY,Q.el.style.transform=`translate3d(${Q.curX.toFixed(2)}px, ${Q.curY.toFixed(2)}px, 0)`);const jt=W-Q.curX,Rt=T-Q.curY,Ft=QS(0,0,jt,Rt,Q.polyLocalPts),xe=Q.curX+Ft.x,ue=Q.curY+Ft.y;(Math.abs(xe-Q.lastStemX1)>.05||Math.abs(ue-Q.lastStemY1)>.05||Math.abs(W-Q.lastAnchorX)>.05||Math.abs(T-Q.lastAnchorY)>.05)&&(Q.lastStemX1=xe,Q.lastStemY1=ue,Q.lastAnchorX=W,Q.lastAnchorY=T,Q.stemLine.setAttribute("x1",xe.toFixed(2)),Q.stemLine.setAttribute("y1",ue.toFixed(2)),Q.stemLine.setAttribute("x2",W.toFixed(2)),Q.stemLine.setAttribute("y2",T.toFixed(2)),Q.stemDot.setAttribute("cx",W.toFixed(2)),Q.stemDot.setAttribute("cy",T.toFixed(2)));const me=(te>Q.maxDistance*.88?Math.max(.18,1-(te-Q.maxDistance*.88)/(Q.maxDistance*.12)):1).toFixed(2);Q.el.style.opacity!==me&&(Q.el.style.opacity=me,Q.stemGroup.style.opacity=me)}}function q(R,N,H,nt=42){const lt=window.innerWidth,Z=window.innerHeight;r0.set(R/lt*2-1,-(N/Z)*2+1),a0.setFromCamera(r0,H);let K=null,ht=-1,xt=1/0,ut=null,at=nt;for(const ft of l.values())if(!ft.isOpen)if(ft.poleData&&ft.poleData.length>0)for(let Q=0;Q<ft.poleData.length;Q++){const te=ft.poleData[Q];if(H.position.distanceTo(te.top)>ft.maxDistance)continue;const W=te.segments;for(let T=0;T<W.length;T++){const _t=W[T];if(a0.ray.distanceSqToSegment(_t.a,_t.b,l0,qS)<=_t.r*_t.r){const St=H.position.distanceTo(l0);St<xt&&(xt=St,K=ft.id,ht=Q)}}}else if(ft.anchorPts&&ft.anchorPts.length>0)for(let Q=0;Q<ft.anchorPts.length;Q++){const te=ft.anchorPts[Q];if(H.position.distanceTo(te)>ft.maxDistance||(Li.copy(te).project(H),Li.z<-1||Li.z>1))continue;const W=(Li.x*.5+.5)*lt,T=(-Li.y*.5+.5)*Z;_r.set(te.x,te.y-1.2,te.z).project(H);const _t=(_r.x*.5+.5)*lt,wt=(-_r.y*.5+.5)*Z,St=t2(R,N,W,T,_t,wt);St<at&&(at=St,ut=ft.id,ht=Q)}else{if(Li.copy(ft.anchorPos).project(H),Li.z<-1||Li.z>1||H.position.distanceTo(ft.anchorPos)>ft.maxDistance)continue;const Q=(Li.x*.5+.5)*lt,te=(-Li.y*.5+.5)*Z,W=Math.hypot(R-Q,N-te);W<at&&(at=W,ut=ft.id)}if(K!==null){const ft=l.get(K);return ft&&ht>=0&&(ft.preferredPoleIdx=ht),K}return ut}function rt(R){const N=l.get(R);return N?{id:N.id,name:N.name,variant:N.variant,badges:[...N.badges],isOpen:N.isOpen,visible:N.visible,mapBadgeVisible:N.mapBadgeVisible,activePoleIdx:N.activePoleIdx,screenX:N.curX,screenY:N.curY,anchorX:N.lastAnchorX,anchorY:N.lastAnchorY}:null}function k(){return Array.from(l.keys()).map(R=>rt(R))}return{registerBubble:w,open:Y,dismiss:X,openModal:b,closeModal:D,isModalOpen:()=>p!==null,update:$,pickBuildingAtClientXY:q,getBubbleState:rt,list:k}}const i2=676125,s2=54148575e-1,Ef=10,Ru=6378137,h0=1/298.257223563,Tf=h0*(2-h0),th=Tf/(1-Tf),u0=.9996,o2=5e5,a2=21*Math.PI/180;function r2(i,t){const e=i2+i*Ef,n=s2-t*Ef,s=e-o2,a=n/u0,r=Tf,l=r*r,c=l*r,h=a/(Ru*(1-r/4-3*l/64-5*c/256)),d=Math.sqrt(1-r),p=(1-d)/(1+d),x=p*p,v=x*p,_=x*x,f=h+(3*p/2-27*v/32)*Math.sin(2*h)+(21*x/16-55*_/32)*Math.sin(4*h)+151*v/96*Math.sin(6*h)+1097*_/512*Math.sin(8*h),m=Math.sin(f),E=Math.cos(f),C=Math.tan(f),y=Ru/Math.sqrt(1-r*m*m),P=C*C,I=th*E*E,U=Ru*(1-r)/Math.pow(1-r*m*m,1.5),D=s/(y*u0),b=D*D,w=b*D,L=b*b,G=L*D,Y=L*b,X=f-y*C/U*(b/2-(5+3*P+10*I-4*I*I-9*th)*L/24+(61+90*P+298*I+45*P*P-252*th-3*I*I)*Y/720),$=a2+(D-(1+2*P+I)*w/6+(5-2*I+28*P-3*I*I+8*th+24*P*P)*G/120)/E;return{lat:X*180/Math.PI,lon:$*180/Math.PI}}const l2=["map_mode","mx","mz","md","ma"],lm=["mode","west","cx","cy","cz","tx","ty","tz","yaw","pitch"],cm=new Set(["mount","top","seat","center","north","west","fly","orbit"]),hm=new Set(["high","mid","low"]);function um({x:i,z:t,dist:e,azimDeg:n},s=window.location.href){const o=new URL(s);for(const a of lm)o.searchParams.delete(a);return o.searchParams.set("map_mode","1"),o.searchParams.set("mx",i.toFixed(1)),o.searchParams.set("mz",t.toFixed(1)),o.searchParams.set("md",e.toFixed(1)),o.searchParams.set("ma",n.toFixed(1)),o.toString()}function f0(i,t=window.location.href){const e=new URL(t);for(const s of l2)e.searchParams.delete(s);for(const s of lm)e.searchParams.delete(s);const n=cm.has(i==null?void 0:i.mode)?i.mode:"mount";return e.searchParams.set("mode",n),e.searchParams.set("cx",i.cx.toFixed(2)),e.searchParams.set("cy",i.cy.toFixed(2)),e.searchParams.set("cz",i.cz.toFixed(2)),n==="fly"?(e.searchParams.set("yaw",i.yaw.toFixed(2)),e.searchParams.set("pitch",i.pitch.toFixed(2))):n!=="mount"&&(e.searchParams.set("tx",i.tx.toFixed(2)),e.searchParams.set("ty",i.ty.toFixed(2)),e.searchParams.set("tz",i.tz.toFixed(2)),n==="west"&&hm.has(i.west)&&e.searchParams.set("west",i.west)),e.toString()}function Za(i,t){const e=i.get(t);if(!e)return null;const n=Number(e);return Number.isFinite(n)?n:null}function c2(i){if(!i)return null;const t=i.get("mode");if(!t||!cm.has(t))return null;const e=Za(i,"cx"),n=Za(i,"cy"),s=Za(i,"cz");if(e===null||n===null||s===null)return null;if(t==="fly"){const h=Za(i,"yaw"),d=Za(i,"pitch");return h===null||d===null?null:{mode:t,cx:e,cy:n,cz:s,yaw:h*Math.PI/180,pitch:d*Math.PI/180}}if(t==="mount")return{mode:t,cx:e,cy:n,cz:s};const o=Za(i,"tx"),a=Za(i,"ty"),r=Za(i,"tz");if(o===null||a===null||r===null)return null;const l=i.get("west"),c=hm.has(l)?l:"high";return{mode:t,west:c,cx:e,cy:n,cz:s,tx:o,ty:a,tz:r}}function h2(i){if(!i)return null;const t=i.get("mx"),e=i.get("mz"),n=i.get("md"),s=i.get("ma");if(!t||!e||!n||!s)return null;const o=Number(t),a=Number(e),r=Number(n),l=Number(s);return!Number.isFinite(o)||!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(l)?null:{x:o,z:a,dist:r,azimRad:l*Math.PI/180}}function fm({x:i,z:t,dist:e,compassDeg:n}){const{lat:s,lon:o}=r2(i,t),a=Math.max(80,Math.round(e*Ef)),r=(-n%360+360)%360;return`https://www.google.com/maps/@${s.toFixed(6)},${o.toFixed(6)},${a}a,35y,${r.toFixed(1)}h,1t/data=!3m1!1e3`}async function dm(i){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",t.style.pointerEvents="none",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return t.remove(),e}catch{return!1}}function u2({menuEl:i,shareBtn:t,gmapsBtn:e,getMapState:n,onCopyShareUrl:s}){if(!i||!t||!e)return{openAt:()=>{},close:()=>{},isOpen:()=>!1};const o=t.querySelector(".map-ctx-share-status");let a=null,r=0;function l(){r&&(window.clearTimeout(r),r=0),i.classList.remove("is-open"),t.classList.remove("is-copied"),o&&(o.textContent=""),a=null}function c(d,p,x){r&&(window.clearTimeout(r),r=0),t.classList.remove("is-copied"),o&&(o.textContent="");const v=n();a=x?{x:x.x,z:x.z}:{x:v.x,z:v.z},i.classList.add("is-open");const _=Math.max(i.offsetWidth||200,196),f=Math.max(i.offsetHeight||88,84),m=Math.min(d,window.innerWidth-_-8),E=Math.min(p,window.innerHeight-f-8);i.style.left=`${Math.max(8,m)}px`,i.style.top=`${Math.max(8,E)}px`}function h(){const d=n();return{x:a?a.x:d.x,z:a?a.z:d.z,dist:d.dist,azimDeg:d.azimDeg,compassDeg:d.compassDeg}}return t.addEventListener("pointerdown",d=>d.stopPropagation()),t.addEventListener("click",async d=>{d.stopPropagation();const p=um(h());await dm(p),s==null||s(p),t.classList.add("is-copied"),o&&(o.textContent="Copied"),r&&window.clearTimeout(r),r=window.setTimeout(()=>{r=0,l()},650)}),e.addEventListener("pointerdown",d=>d.stopPropagation()),e.addEventListener("click",d=>{d.stopPropagation();const p=fm(h());l(),e.blur(),window.open(p,"_blank","noopener,noreferrer")}),window.addEventListener("pointerdown",d=>{i.classList.contains("is-open")&&!i.contains(d.target)&&l()}),window.addEventListener("keydown",d=>{d.key==="Escape"&&i.classList.contains("is-open")&&l()}),{openAt:c,close:l,isOpen:()=>i.classList.contains("is-open")}}const Ta=6,Aa=21,ch=14.5,eh=he.degToRad(48.857),f2=23.39,d2=30,Lu=he.degToRad(-12.7),p2=-14.2,Af=new S(.38,.62,.68).normalize(),pm=new Ut,mm=new Ut,gm=new Ut,xm=new Ut,vm=new Ut,_m=new Ut,Mm=new Ut,ym=new Ut,wm=new Ut,Sm=new Ut,bm=new Ut,Em=new Ut,Tm=new Ut,Am=new Ut,Cm=new Ut,Pm=new Ut,Rm=new Ut,Lm=new Ut,Im=new Ut,Dm=new Ut,zm=new Ut,Um=new Ut,$a=[{h:6,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:6.83,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:7.25,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#415a94",hemiGnd:"#6c7c9c",hemiInt:.68,fillCol:"#6d82ab",fillInt:.22,zenCol:"#172852",horCol:"#526491",glowCol:"#a188a6",fogCol:"#3e5078",mistCol:"#50648f",snowCol:"#c2d6f5",trailTint:"#b7cbeb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.3,exposure:1.1,moonMix:.45},{h:7.67,sunCol:"#ff8a4a",sunInt:1.25,hemiSky:"#9f96b8",hemiGnd:"#bda3a6",hemiInt:.82,fillCol:"#c7a9ab",fillInt:.3,zenCol:"#2d437d",horCol:"#e69175",glowCol:"#ff884a",fogCol:"#c28f8b",mistCol:"#d09f9b",snowCol:"#ffe2d1",trailTint:"#f5cdc2",mistOpacity:.33,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.85,exposure:1.07,moonMix:0},{h:8,sunCol:"#ffb36e",sunInt:1.95,hemiSky:"#bdc0d9",hemiGnd:"#d9cbc4",hemiInt:.96,fillCol:"#dfd0c7",fillInt:.34,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff5ee",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.62,dynShadowInt:.66,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe4c2",sunInt:2.65,hemiSky:"#b4d0ee",hemiGnd:"#dce4ed",hemiInt:1.12,fillCol:"#ccdcf0",fillInt:.38,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff9ef",sunInt:3,hemiSky:"#b6d3f0",hemiGnd:"#e4ebf2",hemiInt:1.2,fillCol:"#d0dff0",fillInt:.42,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.72,dynShadowInt:.76,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#fff1db",sunInt:2.85,hemiSky:"#b8d1eb",hemiGnd:"#dfe6ee",hemiInt:1.14,fillCol:"#cfddf0",fillInt:.4,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffbf7",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.7,dynShadowInt:.74,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb86c",sunInt:2.35,hemiSky:"#b8b6d1",hemiGnd:"#d8c6be",hemiInt:.98,fillCol:"#dfc6b8",fillInt:.36,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffefe1",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.62,dynShadowInt:.66,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff8445",sunInt:1.25,hemiSky:"#9c93b4",hemiGnd:"#b89fa3",hemiInt:.82,fillCol:"#c4a4a6",fillInt:.3,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffe0d4",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.42,dynShadowInt:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#687899",hemiInt:.68,fillCol:"#6980ab",fillInt:.22,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynShadowInt:.12,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.2,dynShadowInt:.3,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.38,dynShadowInt:.45,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],nh=new S,rl=new S,vn={hours:ch,formatted:"14:30",sunDir:new S,lightDir:new S,sunAltitudeDeg:23.9,sunColor:new Ut,sunIntensity:2.8,hemiSkyColor:new Ut,hemiGroundColor:new Ut,hemiIntensity:.96,fillColor:new Ut,fillIntensity:.34,zenithColor:new Ut,horizonColor:new Ut,sunGlowColor:new Ut,fogColor:new Ut,mistColor:new Ut,snowColor:new Ut,trailTint:new Ut,mistOpacity:.34,staticShadowStrength:.7,dynamicShadowIntensity:.74,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function Nm(i){const t=he.clamp(i,Ta,Aa);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Cf(i,t=new S){const e=i*60+p2+4*(f2-d2),n=he.degToRad(e/4-180),s=Math.sin(eh)*Math.sin(Lu)+Math.cos(eh)*Math.cos(Lu)*Math.cos(n),o=Math.asin(he.clamp(s,-1,1)),a=Math.max(1e-5,Math.cos(o)),r=(Math.sin(Lu)-Math.sin(o)*Math.sin(eh))/(a*Math.cos(eh));let l=Math.acos(he.clamp(r,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(a*Math.sin(l),Math.sin(o),-a*Math.cos(l)).normalize(),t}const Fm=new Ut("#5a6b44");function hs(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function Pf(i,t=0){const e=he.clamp(i,Ta,Aa);let n=0;for(let x=0;x<$a.length-1;x++)e>=$a[x].h&&(n=x);const s=Math.min($a.length-1,n+1),o=$a[n],a=$a[s],r=n===s?0:(e-o.h)/Math.max(1e-4,a.h-o.h),l=r*r*(3-2*r);Cf(e,nh),vn.hours=e,vn.formatted=Nm(e),vn.sunDir.copy(nh),vn.sunAltitudeDeg=he.radToDeg(Math.asin(he.clamp(nh.y,-1,1)));const c=he.lerp(o.moonMix,a.moonMix,l);rl.copy(nh),rl.y<.05&&(rl.y=.05,rl.normalize()),rl.lerp(Af,c).normalize(),vn.lightDir.copy(rl),hs(vn.sunColor,pm,mm,o.sunCol,a.sunCol,l),hs(vn.hemiSkyColor,gm,xm,o.hemiSky,a.hemiSky,l),hs(vn.hemiGroundColor,vm,_m,o.hemiGnd,a.hemiGnd,l),t>0&&vn.hemiGroundColor.lerp(Fm,Math.min(1,t)*.65),hs(vn.fillColor,Mm,ym,o.fillCol,a.fillCol,l),hs(vn.zenithColor,wm,Sm,o.zenCol,a.zenCol,l),hs(vn.horizonColor,bm,Em,o.horCol,a.horCol,l),hs(vn.sunGlowColor,Tm,Am,o.glowCol,a.glowCol,l),hs(vn.fogColor,Cm,Pm,o.fogCol,a.fogCol,l),hs(vn.mistColor,Rm,Lm,o.mistCol,a.mistCol,l),hs(vn.snowColor,Im,Dm,o.snowCol,a.snowCol,l),hs(vn.trailTint,zm,Um,o.trailTint,a.trailTint,l),vn.sunIntensity=he.lerp(o.sunInt,a.sunInt,l),vn.hemiIntensity=he.lerp(o.hemiInt,a.hemiInt,l),vn.fillIntensity=he.lerp(o.fillInt,a.fillInt,l),vn.mistOpacity=he.lerp(o.mistOpacity,a.mistOpacity,l);const h=Math.min(1,Math.max(0,t)),d=he.lerp(o.staticShadow,a.staticShadow,l),p=he.lerp(o.dynShadowInt,a.dynShadowInt,l);return vn.staticShadowStrength=he.lerp(d,Math.min(.92,d+.16),h),vn.dynamicShadowIntensity=he.lerp(p,Math.min(.95,p+.16),h),vn.dynamicShadowRadius=he.lerp(o.dynRadius,a.dynRadius,l),vn.starAlpha=he.lerp(o.starAlpha,a.starAlpha,l),vn.windowEmissive=he.lerp(o.winEmissive,a.winEmissive,l),vn.exposure=he.lerp(o.exposure,a.exposure,l),vn}const ll=15/22,d0=new S,Iu=new S,cl=new S;function p0(i,t=0,e=.75){const n=(i%1+1)%1;if(n<=e)return Pf(Ta+n/e*(Aa-Ta),t);const s=(n-e)/Math.max(1e-4,1-e),o=s*s*(3-2*s),a=$a[$a.length-1],r=$a[0];Cf(Aa,d0),Cf(Ta,Iu),cl.copy(Iu),cl.y<.05&&(cl.y=.05,cl.normalize()),cl.lerp(Af,r.moonMix).normalize(),vn.hours=Aa,vn.formatted=Nm(Aa),vn.sunDir.copy(d0).lerp(Iu,o).normalize(),vn.lightDir.copy(Af).lerp(cl,o).normalize(),vn.sunAltitudeDeg=he.radToDeg(Math.asin(he.clamp(vn.sunDir.y,-1,1))),hs(vn.sunColor,pm,mm,a.sunCol,r.sunCol,o),hs(vn.hemiSkyColor,gm,xm,a.hemiSky,r.hemiSky,o),hs(vn.hemiGroundColor,vm,_m,a.hemiGnd,r.hemiGnd,o),t>0&&vn.hemiGroundColor.lerp(Fm,Math.min(1,t)*.65),hs(vn.fillColor,Mm,ym,a.fillCol,r.fillCol,o),hs(vn.zenithColor,wm,Sm,a.zenCol,r.zenCol,o),hs(vn.horizonColor,bm,Em,a.horCol,r.horCol,o),hs(vn.sunGlowColor,Tm,Am,a.glowCol,r.glowCol,o),hs(vn.fogColor,Cm,Pm,a.fogCol,r.fogCol,o),hs(vn.mistColor,Rm,Lm,a.mistCol,r.mistCol,o),hs(vn.snowColor,Im,Dm,a.snowCol,r.snowCol,o),hs(vn.trailTint,zm,Um,a.trailTint,r.trailTint,o),vn.sunIntensity=he.lerp(a.sunInt,r.sunInt,o),vn.hemiIntensity=he.lerp(a.hemiInt,r.hemiInt,o),vn.fillIntensity=he.lerp(a.fillInt,r.fillInt,o),vn.mistOpacity=he.lerp(a.mistOpacity,r.mistOpacity,o);const l=Math.min(1,Math.max(0,t)),c=he.lerp(a.staticShadow,r.staticShadow,o),h=he.lerp(a.dynShadowInt,r.dynShadowInt,o);return vn.staticShadowStrength=he.lerp(c,Math.min(.92,c+.16),l),vn.dynamicShadowIntensity=he.lerp(h,Math.min(.95,h+.16),l),vn.dynamicShadowRadius=he.lerp(a.dynRadius,r.dynRadius,o),vn.starAlpha=he.lerp(a.starAlpha,r.starAlpha,o),vn.windowEmissive=he.lerp(a.winEmissive,r.winEmissive,o),vn.exposure=he.lerp(a.exposure,r.exposure,o),vn}const m2=826823252,g2=828002900,x2=827609684;async function Du(i){const t=await fetch(i);if(!t.ok)throw new Error(`Failed to fetch ${i}: ${t.status}`);const e=await t.arrayBuffer(),n=new Uint8Array(e);if(n.length>=2&&n[0]===31&&n[1]===139){if(typeof DecompressionStream>"u")throw new Error("DecompressionStream is required to decode packed terrain assets.");const s=new DecompressionStream("gzip");return new Response(new Blob([e]).stream().pipeThrough(s)).arrayBuffer()}return e}function v2(i){const t=new DataView(i),e=t.getUint32(0,!0);if(e!==m2)throw new Error(`Invalid terrain_hi magic: 0x${e.toString(16)}`);const n=t.getUint16(4,!0),s=t.getUint16(6,!0),o=n*s,a=new Uint8Array(i),r=8,l=8+o,c=new Uint16Array(o);for(let h=0;h<n;h++){const d=h*s;for(let p=0;p<s;p++){const x=d+p,v=h===0&&p===0?0:h===0?c[x-1]:p===0?c[x-s]:c[x-1]+c[x-s]-c[x-s-1],_=a[r+x]<<8|a[l+x];c[x]=v+_&65535}}return{rows:n,cols:s,data:c}}function _2(i,t,e){const n=new DataView(i),s=n.getUint32(0,!0);if(s!==g2)throw new Error(`Invalid horizon_lo magic: 0x${s.toString(16)}`);const o=n.getUint32(4,!0),a=n.getFloat32(8,!0),r=n.getFloat32(12,!0),l=n.getFloat32(16,!0),c=n.getFloat32(20,!0),h=n.getFloat32(24,!0),p=n.getFloat32(28,!0)-h,x=o*o,v=new Uint8Array(i),_=32,f=32+x,m=32+x*2,E=new Uint16Array(x),C=new Float32Array(x*3),y=new Float32Array(x),P=new Uint8Array(x),I=.5*t-8,U=.5*e-8,D=r-a,b=c-l,w=1/(o-1);for(let X=0;X<o;X++){const $=X*o,q=l+X*w*b,rt=Math.abs(q)<U;for(let k=0;k<o;k++){const R=$+k,N=X===0&&k===0?0:X===0?E[R-1]:k===0?E[R-o]:E[R-1]+E[R-o]-E[R-o-1],H=v[_+R]<<8|v[f+R],nt=N+H&65535;E[R]=nt;const lt=a+k*w*D,Z=h+nt/65535*p;C[R*3+0]=lt,C[R*3+1]=Z,C[R*3+2]=q,y[R]=v[m+R]/255,rt&&Math.abs(lt)<I&&(P[R]=1)}}const L=(o-1)*(o-1),G=new Uint16Array(L*6);let Y=0;for(let X=0;X<o-1;X++)for(let $=0;$<o-1;$++){const q=X*o+$,rt=(X+1)*o+$,k=(X+1)*o+$+1,R=X*o+$+1;P[q]&&P[rt]&&P[k]&&P[R]||(G[Y++]=q,G[Y++]=rt,G[Y++]=k,G[Y++]=q,G[Y++]=k,G[Y++]=R)}return{nGrid:o,nVerts:x,positions:C,forest:y,indices:G.slice(0,Y)}}function M2(i,t){const e=new DataView(i),n=e.getUint32(0,!0);if(n!==x2)throw new Error(`Invalid trees_chunks magic: 0x${n.toString(16)}`);const s=e.getUint32(4,!0);if(s!==t.totalTrees)throw new Error(`trees_chunks count mismatch: ${s} != ${t.totalTrees}`);const o=new Uint8Array(i),a=8,r=8+s,l=8+s*2,c=8+s*3,h=8+s*4,d=new Uint16Array(s),p=new Uint16Array(s),x=o.slice(h,h+s),v=(_,f)=>{let m=0;for(let E=0;E<f;E++){const C=_+E,y=o[a+C]<<8|o[r+C],P=E===0?y:m+y&65535;m=P,d[C]=P,p[C]=o[l+C]<<8|o[c+C]}};for(const _ of t.chunks)v(_.offset,_.baseCount),v(_.offset+_.baseCount,_.extraCount);return{totalTrees:s,xU16:d,zU16:p,hU8:x}}async function y2(){var No,uc;const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=i.get("map_mode"),n=i.has("map_mode")&&e!=="0"&&e!=="false"||window.location.hash.includes("map_mode");let s=n?h2(i):null,o=n?null:c2(i);const a=(i.get("rivers")||"flat").toLowerCase(),r=a==="nowater"||a==="off"?a:"flat",l=i.get("perf")==="1",c=document.getElementById("app"),h=new ew({antialias:!t,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),h.setSize(window.innerWidth,window.innerHeight),h.toneMapping=_0,h.toneMappingExposure=1.02,h.shadowMap.enabled=!n,h.shadowMap.type=oa,c.appendChild(h.domElement);const d=l?XS(h):null,p=xS({renderer:h,isMobile:t}),x=68e-5,v=18e-5,_=new H0;_.fog=new kf("#d2e2f2",x);const f=new Lo(ks,window.innerWidth/window.innerHeight,.5,4e3);let m=ch;const E=Pf(m),C=E.lightDir.clone(),y=vw(E.sunDir);_.add(y);const P=new pp("#ffefd6",E.sunIntensity);P.position.copy(C).multiplyScalar(300),P.castShadow=!n;const I=t?512:1024;P.shadow.mapSize.set(I,I),P.shadow.camera.near=25,P.shadow.camera.far=520,P.shadow.camera.left=-185,P.shadow.camera.right=185,P.shadow.camera.top=185,P.shadow.camera.bottom=-185,P.shadow.bias=-4e-4,P.shadow.normalBias=.008,P.shadow.radius=E.dynamicShadowRadius*1.75,P.shadow.blurSamples=t?6:8,P.shadow.intensity=n?0:E.dynamicShadowIntensity,_.add(P),_.add(P.target);const U=new fv("#7caee5","#b0c7de",E.hemiIntensity);_.add(U);const D=new pp("#b0cce9",E.fillIntensity);D.position.set(220,120,-210),_.add(D);const b=dS({renderer:h,scene:_,sun:P,sunDir:C,isMobile:t}),w=new uv,L=O=>`./assets/${O}`,G=n?13:14;let Y=0;const X=O=>Promise.resolve(O).then(zt=>{var ie;return(ie=window.__loader)==null||ie.progress(++Y/G),zt}),[$,q,rt,k,R,N,H,nt,lt,Z,K,ht,xt,ut]=await Promise.all([X(fetch(L("sim_meta.json")).then(O=>O.json())),X(Du(L("terrain_hi.trb"))),X(Du(L("horizon_lo.trb"))),X(fetch(L("trees_chunks.json")).then(O=>O.json())),X(Du(L("trees_chunks.trb"))),X(fetch(L("lifts_sim.json")).then(O=>O.json())),n?Promise.resolve(null):X(fetch(L("ski_graph.json")).then(O=>O.json())),X(fetch(L("landmarks.json")).then(O=>O.json())),X(fetch(L("paths__fused/routes.json")).then(O=>O.json())),X(w.loadAsync(L(Xl("terrain_normal_3m.png")))),X(w.loadAsync(L(Xl("terrain_surface_3m.png")))),X(w.loadAsync(L(Xl("terrain_road_3m.png")))),X(w.loadAsync(L(Xl("terrain_stream_sdf.png"))).catch(()=>null)),X(fetch(L("streams.json")).then(O=>O.json()).catch(()=>null))]);let at=null,ft=null;const{width_u:Q,height_u:te,rows:W,cols:T,z_min_u:_t,z_max_u:wt}=$.terrain,{data:St}=v2(q),At=new Float32Array(W*T),se=wt-_t;for(let O=0;O<At.length;O++)At[O]=_t+St[O]/65535*se;const Tt=new S($.summit_top_3[0],0,$.summit_top_3[2]),z=he.degToRad(26),A=he.degToRad(60),st=he.degToRad(40),bt=he.degToRad(60),Gt=Tt.clone(),V=Tt.clone().add(new S(120,194,-144));f.position.copy(V);const F=new iw(f,h.domElement),ct={...F.mouseButtons},it={...F.touches};F.target.copy(Gt),F.enableDamping=!0,F.dampingFactor=.06,F.enablePan=!1,F.screenSpacePanning=!1,F.zoomToCursor=!1,F.minDistance=85,F.maxDistance=460,F.minPolarAngle=z,F.maxPolarAngle=A,F.update();const jt=new no(0,0,0,"YXZ");function Rt(O,zt){const ie=O.x-Tt.x,ve=O.y-Tt.y,de=O.z-Tt.z,be=Math.max(1e-4,Math.hypot(ie,ve,de)),Xe=Math.acos(he.clamp(ve/be,-1,1)),hn=he.clamp((Xe-z)/(A-z),0,1),di=he.lerp(st,bt,hn),Gi=Math.atan2(ie,de),ai=-(Math.PI*.5-di);return jt.set(ai,Gi,0,"YXZ"),zt.setFromEuler(jt)}Rt(f.position,f.quaternion);const Ft=t?2:1,xe=Math.floor((W-1)/Ft)+1,ue=Math.floor((T-1)/Ft)+1,$t=ut?IS(ut,Q,te):null,me=ut&&$t&&r!=="off"?DS({streamsData:ut,streamField:$t,terrainHiY:At,rows:W,cols:T,mRows:xe,mCols:ue,meshStep:Ft,widthU:Q,heightU:te,isMobile:t}):null,Yt=(O,zt)=>{const ie=Math.max(0,Math.min(1,O/Q+.5))*(ue-1),ve=Math.max(0,Math.min(1,zt/te+.5))*(xe-1),de=Math.min(ue-2,Math.floor(ie)),be=Math.min(xe-2,Math.floor(ve));if(me&&me.isSwappedCell(be,de)){const Fa=me.sampleValleyY(be,de,ie,ve);if(Fa!==null)return Fa}const Xe=ie-de,hn=ve-be,di=Math.min(T-1,de*Ft),Gi=Math.min(T-1,(de+1)*Ft),ai=Math.min(W-1,be*Ft),is=Math.min(W-1,(be+1)*Ft),an=At[ai*T+di],bi=At[is*T+di],ri=At[is*T+Gi],Qi=At[ai*T+Gi];return Xe+hn<=1?an+Xe*(Qi-an)+hn*(bi-an):ri+(1-Xe)*(bi-ri)+(1-hn)*(Qi-ri)},Ee=(O,zt,ie)=>{const ve=t?.9:.6,de=Yt(O-ve,zt),be=Yt(O+ve,zt),Xe=Yt(O,zt-ve),hn=Yt(O,zt+ve);return ie.set(de-be,2*ve,Xe-hn).normalize()},j=_w(Z,K,ht,null,C,{useValleyNormalBlend:!!(me&&me.swappedCount>0),streamTex:r==="flat"?xt:null});function Qt(){return at?Promise.resolve(at):ft||(ft=w.loadAsync(L(Xl("terrain_summer_1_5m.jpg"))).then(O=>(at=O,j.userData.setSummerTexture(O),h.initTexture(O),O)).catch(O=>{throw ft=null,O}),ft)}const gt=HS({terrainHiY:At,rows:W,cols:T,mRows:xe,mCols:ue,meshStep:Ft,widthU:Q,heightU:te,terrMat:j,springCarve:me});_.add(gt.group);const Vt=ut&&r==="flat"?FS(ut,Yt,{snowMixUniform:j.userData.snowMixUniform}):null;Vt!=null&&Vt.mesh&&_.add(Vt.mesh);const{nVerts:fe,positions:ne,forest:Le,indices:nn}=_2(rt,Q,te),cn=new Float32Array(fe*3),Ne=new Float32Array(fe*3),On=new Ut("#eef4fb"),Fe=new Ut("#395047"),Hn=new Ut("#4f7039"),vi=new Ut("#28402d"),zn=new Ut;for(let O=0;O<fe;O++){const zt=Le[O],ie=Math.min(1,Math.max(0,(ne[O*3+1]-10)/48));zn.copy(On).lerp(Fe,zt*(.78-.28*ie)),cn[O*3+0]=zn.r,cn[O*3+1]=zn.g,cn[O*3+2]=zn.b,zn.copy(Hn).lerp(vi,Math.min(1,zt*1.15)),Ne[O*3+0]=zn.r,Ne[O*3+1]=zn.g,Ne[O*3+2]=zn.b}const sn=new li;sn.setAttribute("position",new $e(ne,3)),sn.setAttribute("color",new $e(cn,3)),sn.setAttribute("aSummerColor",new $e(Ne,3)),sn.setIndex(new $e(nn,1)),sn.computeVertexNormals();const mn=Mw(),kn=new en(sn,mn);kn.receiveShadow=!0,_.add(kn);const yi=M2(R,k),Un=rS({chunksMeta:k,treesData:yi,sampleTerrainY:Yt,isMobile:t,enableExpSnowStrip:bu});_.add(Un.group);const Ji=Sw(),ts=bw(),Ti=Aw(N,Ji,Yt,ts,{sampleTerrainNormal:Ee,snowMixUniform:j.userData.snowMixUniform,sunDirUniform:j.userData.sunDirUniform,enableExpPoleShader:bu});_.add(Ti.group);const ji=jw(nt,Ji,Yt,j.userData.snowMixUniform,{enableExpHutBreak:bu});_.add(ji.group);const bn=AS({mapRoutesData:lt,sampleTerrainY:Yt,horizonMesh:kn,isMobile:t});_.add(bn.group);const es=n2({container:document.body,isMobile:t}),qi=(nt.huts||[]).find(O=>Number(O.osm_id)===194251368||O.kind==="center_station_house");if(qi){const[O,zt,ie]=qi.pos,ve=(qi.length_u||1.9)*.55,de=(qi.width_u||.96)*.55,be=(qi.height_u||.64)+.25,Xe=qi.yaw||0,hn=Math.cos(Xe),di=Math.sin(Xe),Gi=[[O,zt+be,ie]];for(const ai of[-1,1])for(const is of[-1,1]){const an=ai*ve,bi=is*de,ri=O+an*hn+bi*di,Qi=ie-an*di+bi*hn;Gi.push([ri,zt,Qi],[ri,zt+be,Qi])}for(const ai of N)if(ai.id===1||ai.id===8){const is=(No=ai.pylons)==null?void 0:No[0];is!=null&&is.pos&&Gi.push(is.pos,[is.pos[0],is.pos[1]+1.1,is.pos[2]])}es.registerBubble({id:"center_ticket_house",name:"Каса «Центр»",anchorPos:[O,zt+be*.85,ie],avoidPts:Gi,badges:["skipass"],details:{text:"Нащо тобі ще одна каса?"},initiallyOpen:!0,maxDistance:21.5,seed:194251368})}for(const O of N){if(O.type!=="t-bar"&&O.type!=="chair_lift")continue;const zt=O.type==="chair_lift",ie=(uc=Ti.liftPolesById)==null?void 0:uc.get(O.id);if(!ie||ie.length===0)continue;const ve=zt?"Крісельний витяг":O.name.replace(/^Бугель\s*/i,"").replace(/\s*\([^)]*\)\s*/g,"").replace(/["«»]/g,"").trim();es.registerBubble({id:`lift_${O.id}`,name:ve,variant:"lift",poleData:ie,badges:[],showInMapMode:!1,details:{text:O.name},initiallyOpen:!0,maxDistance:28,seed:700+O.id*37})}b.attachToScene(_,{skipObjects:[y,kn,bn.group,Un.group],spruceMat:Un.treeMat});let Bi=H,ei=null,B=null,ot=null,mt=null,It=null,dt=[],we=[],Te=!1,oe=null;const De=new S,Qe=new Ut;let rn=0,Ze="winter",Pn="winter",ln="idle",ci=0,ti=0,wn=0;const fn=2.2,ns=9,Vn=7.5;let Oi=0,rs=ch,J=null,Dt=!1,Ht=n,Me=!1,Wt=null,Oe=n?"map":"mount",ze="high",We=null,Ge=!1,Ce=!1;const Se=xw({timeMinH:Ta,timeMaxH:Aa,getCurrentTimeH:()=>m,getFollowingDog:()=>Ge,getFollowedSkierId:()=>We,onSelectViewMode:(O,zt)=>lc(O,zt),onTimeChange:(O,zt)=>pn(O,{immediateBake:zt}),onToggleDof:()=>Fn(!Me),onFollowDog:()=>Ua(),onSwitchSeason:()=>cc(),onToggleLowGraphics:()=>Na(!Dt),onResetMapView:()=>fa({immediate:!1}),onRotateMap:O=>zo(O)});Se.setLowGraphicsActive(Ht);function pi(O){const zt=!!O;ot&&(ot.group.visible=zt),mt&&(mt.group.visible=zt&&Ze==="winter"),ei&&(ei.mesh.visible=zt&&Ze==="winter"),B&&(B.points.visible=zt),It&&(It.group.visible=zt)}async function si(){if(!Te)return oe||(oe=(async()=>{Bi||(Bi=await fetch(L("ski_graph.json")).then(O=>O.json())),ei=Ow(t,Yt),_.add(ei.mesh),B=Gw(t),_.add(B.points),ot=Uw(Ti,Bi,Yt,Ee,ei,t,B,nt,ts,Un.treeObstacles,{onHitTree:Un.stripTreeSnow,onHitHut:ji.hideHut,onHitPole:Ti.markPoleBlack}),_.add(ot.group),mt=Jw({skiGraph:Bi,liftsData:N,landmarksData:nt,treeObstacles:Un.treeObstacles,sampleTerrainY:Yt,sampleTerrainNormal:Ee,sprayController:B}),_.add(mt.group),It=Nw(Q,te,t),_.add(It.group),b.attachToScene(ot.group),b.attachToScene(mt.group),dt=ot.pickableMeshes,we=mt.pickableMeshes,Te=!0,Ze==="summer"&&ot.setSeason("summer"),pi(!Ce),pn(m,{skipForestBake:!0})})(),oe)}n||await si();function Mn(){return J||(at?(J=nS({summerImg:at.image,surfaceImg:K.image,roadImg:ht.image,landmarksData:nt,streamField:$t,widthU:Q,heightU:te,sampleTerrainY:Yt,sampleTerrainNormal:Ee,isMobile:t}),b.attachToMaterial(J.shrubMat,{normalBias:.02,depthBias:-15e-5}),_.add(J.group),J):null)}function Ve(O){const zt=he.clamp(O,0,1),ie=1-zt;j.userData.snowMixUniform.value=ie,Un.treeMat.userData.treeSnowUniform.value=ie,Un.treeMat.userData.treeScaleUniform.value=1+.1*zt,mn.userData.summerTUniform.value=zt;const ve=he.smoothstep(zt,0,.55);It&&It.setSnowOpacity(1-ve);const de=ie>.35;if(ji.setSnowVisible(de),Ti.setSnowVisible(de),J||zt>.74&&at){const be=Mn();if(be){const Xe=he.smoothstep(zt,.74,1);be.setGrowth(Xe)}}}function pn(O,{immediateBake:zt=!1,skipForestBake:ie=!1,todOverride:ve=null}={}){m=he.clamp(O,Ta,Aa);const de=ve||Pf(m,Oi);P.color.copy(de.sunColor),P.intensity=de.sunIntensity,P.shadow.radius=de.dynamicShadowRadius*1.75,P.shadow.intensity=Ht?0:de.dynamicShadowIntensity,U.color.copy(de.hemiSkyColor),U.groundColor.copy(de.hemiGroundColor),U.intensity=de.hemiIntensity,D.color.copy(de.fillColor),D.intensity=de.fillIntensity,h.toneMappingExposure=de.exposure,_.fog.color.copy(de.fogColor),document.body.style.background=`#${de.fogColor.getHexString()}`;const be=y.material.uniforms;be.uZenith.value.copy(de.zenithColor),be.uHorizon.value.copy(de.horizonColor),be.uSunGlow.value.copy(de.sunGlowColor),be.uStarAlpha.value=de.starAlpha,be.uSunDir.value.copy(de.sunDir);const Xe=he.clamp((de.sunIntensity*.24+de.hemiIntensity*.55)/1.28,.36,1);Qe.copy(de.snowColor).multiplyScalar(Xe),It&&It.setTimeColors(de.mistColor,de.snowColor,de.mistOpacity),ei&&ei.setTimeColors(de.fogColor,de.trailTint),Ti.setTimeColors(de.fogColor,de.trailTint,de.sunIntensity),B&&B.setTimeColors(de.fogColor,Qe),ji.setTimeColors(de.fogColor,Qe),Vt&&Vt.setLighting(de.fogColor,Qe),ji.setNightGlow(de.windowEmissive),ot&&ot.setNightGlow(de.windowEmissive),b.setStaticShadowStrength(Ht?0:de.staticShadowStrength),Se.setTimeDisplay(m,de.formatted),b.setSunDirection(de.lightDir,{forestCtrl:null,skyDome:null,terrainMat:j}),!(ie||Ht)&&(zt?(rn&&(cancelAnimationFrame(rn),rn=0),b.setSunDirection(de.lightDir,{forestCtrl:Un,skyDome:null,terrainMat:j})):(De.copy(de.lightDir),rn||(rn=requestAnimationFrame(()=>{rn=0,b.setSunDirection(De,{forestCtrl:Un,skyDome:null,terrainMat:j})}))))}pn(ch,{immediateBake:!0});const gn=new S,je=new S;function Fn(O){Me=!!O,Me||(Wt=null),Se.setDofActive(Me)}function on(O){We!==null&&We!==O&&ot.defocusTempSleigher(We),We=O}function Wn(O,zt){const ie=ot.getSkierStatus(zt);return O!=null&&O.name?`Following ${ie}`:`Following #${zt+1} - ${ie}`}let hi=null;const ni=new S,fs=V.clone(),js=Gt.clone(),io=new gh,so=new Dn,wo=new S(0,1,0),cs=new S,ms=new S,Gs=new S,oo=new S(0,1,0);let Ii=360;function zo(O){!Ce||ae!=="none"||!Number.isFinite(O)||Math.abs(O)<1e-6||(Gs.subVectors(f.position,F.target),Gs.applyAxisAngle(oo,O),f.position.copy(F.target).add(Gs),f.lookAt(F.target),F.update(),Ds())}function Qo(O,zt){const ie=bn.bounds;O.set(ie.centerX,ie.centerY,ie.centerZ);const ve=he.degToRad(aa),de=Math.max(1e-4,Math.tan(ve*.5)),be=Math.max(1e-4,de*f.aspect),Xe=ie.spanW*.5*1.05/be,hn=ie.spanH*.5*1.14/de,di=Math.max(Xe,hn);return io.set(di,ql,Jl),zt.setFromSpherical(io).add(O),di}function ao(O){var ie,ve;const zt=t||!!((ve=(ie=window.matchMedia)==null?void 0:ie.call(window,"(pointer: coarse)"))!=null&&ve.matches);F.enableDamping=!zt,F.enableRotate=!1,F.enablePan=!0,F.enableZoom=!0,F.screenSpacePanning=!1,F.zoomToCursor=!0,F.mouseButtons.LEFT=tr.PAN,F.mouseButtons.RIGHT=tr.PAN,F.touches.ONE=Qa.PAN,F.touches.TWO=Qa.DOLLY_PAN,F.minPolarAngle=ql,F.maxPolarAngle=ql,F.minAzimuthAngle=-1/0,F.maxAzimuthAngle=1/0,F.minDistance=42,F.maxDistance=Math.max(O*1.75,520)}function bs(){F.enableDamping=!0,F.enableRotate=!0,F.enableZoom=!0,F.screenSpacePanning=!1,F.zoomToCursor=!1,F.minAzimuthAngle=-1/0,F.maxAzimuthAngle=1/0,F.mouseButtons.LEFT=ct.LEFT,F.mouseButtons.MIDDLE=ct.MIDDLE,F.mouseButtons.RIGHT=ct.RIGHT,F.touches.ONE=it.ONE,F.touches.TWO=it.TWO}let Wo=he.radToDeg(Jl);function Ds(){cs.set(1,0,0).applyQuaternion(f.quaternion),ms.set(0,1,0).applyQuaternion(f.quaternion);const O=he.radToDeg(Math.atan2(-cs.z,-ms.z));Wo=O,Se.setCompassAngle(O)}function Xo(){const O=f.position.distanceTo(F.target),zt=he.radToDeg(Math.atan2(f.position.x-F.target.x,f.position.z-F.target.z));return{x:F.target.x,z:F.target.z,dist:O,azimDeg:zt,compassDeg:Wo}}function ua(){return qn?{mode:"fly",cx:f.position.x,cy:f.position.y,cz:f.position.z,yaw:he.radToDeg(ds),pitch:he.radToDeg(Nn)}:hi!==null?{mode:Oe||"mount",west:ze,cx:f.position.x,cy:f.position.y,cz:f.position.z,tx:F.target.x,ty:F.target.y,tz:F.target.z}:We!==null||Ge?{mode:"orbit",cx:f.position.x,cy:f.position.y,cz:f.position.z,tx:F.target.x,ty:F.target.y,tz:F.target.z}:{mode:"mount",cx:f.position.x,cy:f.position.y,cz:f.position.z}}function fa({immediate:O=!1}={}){Se.closeMenus(),_i=!1;const zt=Ce,ie=qn,ve=_.fog.density;ie?(Yn.set(0,0,-1).applyQuaternion(f.quaternion),Gn.copy(f.position).addScaledVector(Yn,40),Gn.y=Math.max(Gn.y,Yt(Gn.x,Gn.z)),ro()):Gn.copy(F.target),Oe==="mount"&&ae!=="to_mount"&&(fs.copy(f.position),js.copy(Tt)),on(null),Ge=!1,hi=null,Wt=null,Se.setFollowPillVisible(!1),Ce=!0,da({skipForestBake:!0}),Se.setMapModeActive(!0),pi(!1),h.domElement.style.cursor="grab",Ii=Qo($n,Pi);let de=t?Math.max(42,Ii*.5):Ii;if(O&&s){const be=s;s=null;const Xe=bn.bounds,hn=45;$n.set(he.clamp(be.x,Xe.minX-hn,Xe.maxX+hn),Xe.centerY,he.clamp(be.z,Xe.minZ-hn,Xe.maxZ+hn)),de=he.clamp(be.dist,42,Math.max(Ii*1.75,520)),io.set(de,ql,be.azimRad),Pi.setFromSpherical(io).add($n)}else de!==Ii&&(io.set(de,ql,Jl),Pi.setFromSpherical(io).add($n));so.lookAt(Pi,$n,wo),Tn.setFromRotationMatrix(so),O?(ae="none",Math.abs(f.fov-aa)>.001&&(f.fov=aa,f.updateProjectionMatrix()),_.fog.density=v,bn.setFade(1),bn.setVisible(!0),F.target.copy($n),f.position.copy(Pi),f.quaternion.copy(Tn),ao(Ii),F.update(),Ds(),bn.update(f,de,Ii,!0)):(bs(),F.enablePan=!1,F.zoomToCursor=!1,ae="to_map",as=0,Ai=zt?.75:1.45,Ci.copy(f.position),Je.copy(Gn),En.copy(f.quaternion),gs=f.fov,xs=aa,t0(Si,{startCam:Ci,startTgt:Je,endCam:Pi,endTgt:$n,startFov:f.fov,endFov:aa,startFog:ve,endFog:v,alreadyInMap:zt}),bn.setFade(zt?1:0),bn.setVisible(!0)),go("map",!O)}function Jo({keepOverlayForFade:O=!1}={}){Ce&&(co.close(),Ce=!1,Se.setMapModeActive(!1),O||(bn.setFade(1),bn.setVisible(!1),_.fog.density=x),bs(),da(),Te&&pi(!0))}function Kn(O=1.45){_i=!0,Ai=O,t0(Si,{startCam:Ci,startTgt:Je,endCam:Pi,endTgt:$n,startFov:f.fov,endFov:ks,startFog:_.fog.density,endFog:x,alreadyInMap:!1})}let ae="none",_i=!1,as=0,Ai=.7,gs=ks,xs=ks;const Ci=new S,Je=new S,Pi=new S,$n=new S,En=new Zi,Tn=new Zi,Si=PS(),An={tgtX:0,tgtY:0,tgtZ:0,camX:0,camY:0,camZ:0,fov:ks,fog:x,overlayFade:1,lookBlend:1},Ln=new Zi,Yn=new S,Gn=new S;let wi=0,qn=!1,ds=0,Nn=0;const Ri=new Set,Ki=new no(0,0,0,"YXZ"),ls=new S,So=new S,vs=new S,Hs=new S,Ws=new S,wl=1,rc=.2,La=document.getElementById("fly-hint"),Ia=document.getElementById("fly-joy"),mo=document.getElementById("fly-joy-knob"),bo=document.getElementById("fly-vert"),Eo=document.getElementById("fly-vert-knob");let zs=0;const Ks={jx:0,jy:0,v:0};t&&document.body.classList.add("is-fly-touch");function Us(){t||!La||window.matchMedia("(pointer: coarse)").matches||(La.classList.add("is-visible"),clearTimeout(zs),zs=setTimeout(()=>La.classList.remove("is-visible"),6e3))}function ro(){qn=!1,F.enabled=!0,Ri.clear(),Ks.jx=Ks.jy=Ks.v=0,clearTimeout(zs),La&&La.classList.remove("is-visible"),document.body.classList.remove("is-flying"),h.domElement.style.cursor="",mo&&(mo.style.transform=""),Eo&&(Eo.style.transform="")}function To(){if(Se.closeMenus(),qn){Us();return}Oe==="mount"&&ae!=="to_mount"&&(fs.copy(f.position),js.copy(Tt)),on(null),Ge=!1,hi=null,Wt=null,ae="none",_i=!1,bn.group.visible&&bn.setVisible(!1),_.fog.density=x,Math.abs(f.fov-ks)>.001&&(f.fov=ks,f.updateProjectionMatrix()),Se.setFollowPillVisible(!1),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),Ki.setFromQuaternion(f.quaternion,"YXZ"),ds=Ki.y,Nn=Ki.x,Hs.set(0,0,0),qn=!0,F.enabled=!1,document.body.classList.add("is-flying"),h.domElement.style.cursor="grab",go("fly"),Us()}function Pr(O){Nn=he.clamp(Nn,-1.48,1.48),Ki.set(Nn,ds,0,"YXZ"),f.quaternion.setFromEuler(Ki),ls.set(0,0,-1).applyQuaternion(f.quaternion),So.set(1,0,0).applyQuaternion(f.quaternion);let zt=(Ri.has("KeyD")?1:0)-(Ri.has("KeyA")?1:0)+Ks.jx,ie=(Ri.has("KeyW")?1:0)-(Ri.has("KeyS")?1:0)-Ks.jy,ve=(Ri.has("Space")?1:0)-(Ri.has("ShiftLeft")||Ri.has("ShiftRight")?1:0)+Ks.v;const de=Math.hypot(zt,ie);de>1&&(zt/=de,ie/=de),ve=he.clamp(ve,-1,1),vs.set(0,0,0).addScaledVector(ls,ie).addScaledVector(So,zt),vs.y+=ve;const be=Yt(f.position.x,f.position.z),Xe=Math.hypot(f.position.x-Tt.x,f.position.y-30,f.position.z-Tt.z),hn=Math.min(Xe,Math.max(0,f.position.y-be)*3+4),di=he.clamp(2.5+.2*hn,2.5,90);Ws.subVectors(vs,Hs);const Gi=Ws.length();if(Gi>1e-6){const is=1/(vs.length()>Hs.length()+1e-4?wl:rc);Hs.addScaledVector(Ws,Math.min(1,is*O/Gi))}f.position.addScaledVector(Hs,di*O),f.position.y=he.clamp(f.position.y,be+.8,420),F.target.copy(f.position).addScaledVector(ls,30)}window.addEventListener("keydown",O=>{!qn||O.metaKey||O.altKey||O.ctrlKey||["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight"].includes(O.code)&&(O.preventDefault(),Ri.add(O.code))}),window.addEventListener("keyup",O=>Ri.delete(O.code)),window.addEventListener("blur",()=>Ri.clear());let Da=null,za=0,ta=0;h.domElement.addEventListener("pointerdown",O=>{if(!(!qn||Da!==null||O.pointerType==="mouse"&&O.button!==0)){Da=O.pointerId,za=O.clientX,ta=O.clientY;try{h.domElement.setPointerCapture(O.pointerId)}catch{}h.domElement.style.cursor="grabbing"}}),h.domElement.addEventListener("pointermove",O=>{if(!qn||O.pointerId!==Da)return;const zt=t?.005:.0035;ds-=(O.clientX-za)*zt,Nn-=(O.clientY-ta)*zt,za=O.clientX,ta=O.clientY});const ar=O=>{O.pointerId===Da&&(Da=null,qn&&(h.domElement.style.cursor="grab"))};h.domElement.addEventListener("pointerup",ar),h.domElement.addEventListener("pointercancel",ar);function Rr(O,zt,ie,ve){if(!O)return;let de=null;const be=hn=>{const di=O.getBoundingClientRect();ie(hn.clientX-(di.left+di.width/2),hn.clientY-(di.top+di.height/2),di)};O.addEventListener("pointerdown",hn=>{de===null&&(de=hn.pointerId,O.setPointerCapture(hn.pointerId),O.classList.add("is-dragging"),hn.stopPropagation(),be(hn))}),O.addEventListener("pointermove",hn=>{hn.pointerId===de&&be(hn)});const Xe=hn=>{hn.pointerId===de&&(de=null,O.classList.remove("is-dragging"),zt.style.transform="",ve())};O.addEventListener("pointerup",Xe),O.addEventListener("pointercancel",Xe)}Rr(Ia,mo,(O,zt,ie)=>{const ve=ie.width/2-23,de=Math.hypot(O,zt),be=de>ve?ve/de:1;O*=be,zt*=be,mo.style.transform=`translate(${O}px, ${zt}px)`,Ks.jx=O/ve,Ks.jy=zt/ve},()=>{Ks.jx=0,Ks.jy=0}),Rr(bo,Eo,(O,zt,ie)=>{const ve=ie.height/2-19;zt=he.clamp(zt,-ve,ve),Eo.style.transform=`translate(0, ${zt}px)`,Ks.v=-zt/ve},()=>{Ks.v=0});function go(O,zt=!0){O!=="fly"&&qn&&ro(),Oe=O,Se.updateModeUI(O,ze,zt)}function Sl(O){const zt=ot.getActivePeople();if(zt.length===0)return-1;const ie=[],ve=[];for(let be=0;be<zt.length;be++)zt[be].id!==O&&(ve.push(zt[be].id),(zt[be].state==="SKIING"||zt[be].state==="RIDING")&&ie.push(zt[be].id));const de=ie.length>0?ie:ve;return de.length===0?zt[0].id:de[Math.floor(Math.random()*de.length)]}function lo(O,{fromMap:zt=!1}={}){const ie=ot.getActivePeople()[O];if(!ie)return;Ce&&(zt=!0,Jo({keepOverlayForFade:!0})),qn&&ro(),Oe==="mount"&&ae!=="to_mount"&&(fs.copy(f.position),js.copy(Tt)),hi=null,Ge=!1,Wt=null,on(O),ni.copy(ie.pos),F.enablePan=!1,F.zoomToCursor=!1,F.minDistance=2.6,F.maxDistance=48,F.minPolarAngle=he.degToRad(15),F.maxPolarAngle=he.degToRad(82),ae="to_follow",as=0,Ai=.72,gs=f.fov,xs=ks,Ci.copy(f.position),Je.copy(F.target),En.copy(f.quaternion),$n.set(ie.pos.x,ie.pos.y+.25,ie.pos.z);const ve=-Math.sin(ie.yaw),de=-Math.cos(ie.yaw),be=9.5,Xe=he.degToRad(62),hn=be*Math.sin(Xe),di=be*Math.cos(Xe);Pi.set($n.x+(ve*.85-de*.52)*hn,Math.max(Yt($n.x,$n.z)+2.5,$n.y+di),$n.z+(de*.85+ve*.52)*hn),zt?Kn(1.45):(_i=!1,bn.group.visible&&bn.setVisible(!1)),Se.setFollowStatus(Wn(ie,O)),Se.setFollowPillVisible(!0),go("follow")}async function Ua(){if(Ze==="summer")return;let O=!1;Ce&&(O=!0,Jo({keepOverlayForFade:!0})),qn&&ro(),Te||await si(),Oe==="mount"&&ae!=="to_mount"&&(fs.copy(f.position),js.copy(Tt)),hi=null,on(null),Wt=null,Ge=!0,ni.copy(mt.pos),F.enablePan=!1,F.zoomToCursor=!1,F.minDistance=1.6,F.maxDistance=42,F.minPolarAngle=he.degToRad(15),F.maxPolarAngle=he.degToRad(82),ae="to_follow_dog",as=0,Ai=.72,gs=f.fov,xs=ks,Ci.copy(f.position),Je.copy(F.target),En.copy(f.quaternion),$n.set(mt.pos.x,mt.pos.y+.16,mt.pos.z);const zt=-Math.sin(mt.yaw),ie=-Math.cos(mt.yaw),ve=6.2,de=he.degToRad(62),be=ve*Math.sin(de),Xe=ve*Math.cos(de);Pi.set($n.x+(zt*.85-ie*.52)*be,Math.max(Yt($n.x,$n.z)+1.8,$n.y+Xe),$n.z+(ie*.85+zt*.52)*be),O?Kn(1.45):(_i=!1,bn.group.visible&&bn.setVisible(!1)),Se.setFollowStatus(`Following Dog - ${mt.getStatusText()}`),Se.setFollowPillVisible(!0),go("follow")}function Ao(O,zt,ie,ve,de,be,Xe,hn,{fromMap:di=!1}={}){Oe==="mount"&&ae!=="to_mount"&&(fs.copy(f.position),js.copy(Tt)),on(null),Ge=!1,Wt=null,hi=new S(ie,ve,de),F.enablePan=!1,F.zoomToCursor=!1,F.minDistance=4.5,F.maxDistance=120,F.minPolarAngle=he.degToRad(18),F.maxPolarAngle=he.degToRad(82),ae="to_inspect",as=0,Ai=.72,gs=f.fov,xs=ks,Ci.copy(f.position),Je.copy(F.target),$n.copy(hi),Pi.set(ie+be,Math.max(Yt(ie+be,de+hn)+2,ve+Xe),de+hn),di?Kn(1.45):(_i=!1,bn.group.visible&&bn.setVisible(!1)),Se.setFollowPillVisible(!1),go(O)}function ea(O=!1,{fromMap:zt=!1}={}){Ce&&(zt=!0,Jo({keepOverlayForFade:!0}),O=!0);const ie=qn;Se.setFollowPillVisible(!1),go("mount"),!(!O&&!ie&&We===null&&!Ge&&hi===null&&ae==="none")&&(on(null),Ge=!1,hi=null,Wt=null,F.enablePan=!1,F.zoomToCursor=!1,F.minDistance=85,F.maxDistance=460,F.minPolarAngle=z,F.maxPolarAngle=A,ae="to_mount",as=0,Ai=.65,gs=f.fov,xs=ks,Ci.copy(f.position),Je.copy(F.target),En.copy(f.quaternion),Pi.copy(fs),$n.copy(Tt),Rt(fs,Tn),zt?Kn(1.45):(_i=!1,bn.group.visible&&bn.setVisible(!1)))}async function lc(O,zt="high"){var ve,de;if(Se.closeMenus(),O==="map"){fa();return}const ie=Ce;if(Ce&&Jo({keepOverlayForFade:O!=="fly"}),Te||await si(),O==="mount")ea(ie,{fromMap:ie});else if(O==="top"){const be=Yt(-82,56);Ao("top","Summit Huts & 50m Radio Tower",-82,be+1.2,56,14,10,-14,{fromMap:ie})}else if(O==="seat"){const be=((ve=nt.mid_station)==null?void 0:ve.platform_pos)||((de=nt.bridge)==null?void 0:de.p1)||[51,13.1,96.3],Xe=Yt(be[0]+1.5,be[2]+1);Ao("seat","Chairlift Spring, Bridge & 12-та станція",be[0]+1,Xe+.5,be[2]+1,9,7,-10,{fromMap:ie})}else if(O==="center"){const be=Yt(30.5,35.5);Ao("center","Center Бугель Base Huts",30.5,be+.5,35.5,11,7.5,-11,{fromMap:ie})}else if(O==="north"){const be=Yt(-24.5,-47.5);Ao("north","North Бугель Base Huts",-24.5,be+.5,-47.5,10,7,-11,{fromMap:ie})}else if(O==="west")if(ze=zt==="mid"||zt==="low"?zt:"high",ze==="mid"){const be=Yt(-149.2,-80.4);Ao("west","Mid West Бугель",-149.2,be+.5,-80.4,11,8,-12,{fromMap:ie})}else if(ze==="low"){const be=Yt(-131.6,-128.3);Ao("west","Low West Бугель",-131.6,be+.5,-128.3,11,8,-12,{fromMap:ie})}else{const be=Yt(-122,-49.5);Ao("west","High West Бугель",-122,be+.5,-49.5,11,8,-12,{fromMap:ie})}else if(O==="fly")To();else if(O==="follow"){const be=Sl(We);be>=0&&lo(be,{fromMap:ie})}}function cc(){if(ln!=="idle")return;Pn=Ze==="winter"?"summer":"winter",rs=m,Se.setUiHidden(!0),Se.setSeasonLabel(Pn==="summer"?"Switch to Winter":"Switch to Summer");const O=he.clamp((m-Ta)/(Aa-Ta),0,1);ti=O*ll,wn=O*.75,Pn==="summer"?(Ze="summer",Ti.setSeason("summer"),ot&&ot.setSeason("summer"),ji.setSeason("summer"),mt&&(mt.group.visible=!1),ei&&(ei.mesh.visible=!1),Se.setDogButtonVisible(!1),(Ge||We!==null)&&ea(),at?(Mn(),ci=0,ln="transition"):(ln="loading",Qt().then(()=>{Mn(),ti<=ll?wn=ti/ll*.75:wn=.75+(ti-ll)/Math.max(1e-4,1-ll)*.25,ci=0,ln="transition"}).catch(zt=>{console.error("Failed to load summer texture:",zt),ln="idle",Pn="winter",Ze="winter",Oi=0,Ve(0),Ti.setSeason("winter"),ot&&ot.setSeason("winter"),ji.setSeason("winter"),mt&&(mt.group.visible=!Ce),ei&&(ei.mesh.visible=!Ce),Se.setDogButtonVisible(!0),Se.setSeasonLabel("Switch to Summer"),pn(rs,{immediateBake:!0}),Se.setUiHidden(!1)}))):(We!==null&&ea(),ci=0,ln="transition")}function da({skipForestBake:O=!1}={}){Ht=Dt||Ce,h.shadowMap.enabled=!Ht,P.castShadow=!Ht,Se.setLowGraphicsActive(Ht),pn(m,{immediateBake:!Ht&&!O,skipForestBake:Ht||O})}function Na(O){Dt=!!O,da()}F.addEventListener("start",()=>{ae!=="none"&&(ae==="to_map"&&Ce&&ao(Ii),ae="none")});const Xs=new Zf,Uo=new un,$i=new S;function Es(O,zt,ie=28){if(!Te||Ce||ln!=="idle")return null;const ve=h.domElement.getBoundingClientRect(),de=O-ve.left,be=zt-ve.top;if(Uo.set(de/ve.width*2-1,-(be/ve.height)*2+1),Xs.setFromCamera(Uo,f),Ze==="winter"&&ln==="idle"&&Xs.intersectObjects(we,!1).length>0)return{type:"dog"};const Xe=Xs.intersectObjects(dt,!1);if(Xe.length>0&&Xe[0].instanceId!==void 0){const ai=ot.resolveSkierId(Xe[0].object,Xe[0].instanceId);if(ai>=0)return{type:"skier",id:ai}}let hn=null,di=1/0;if(Ze==="winter"&&ln==="idle"&&($i.set(mt.pos.x,mt.pos.y+.14,mt.pos.z).project(f),$i.z>=-1&&$i.z<=1)){const ai=($i.x*.5+.5)*ve.width,is=(-$i.y*.5+.5)*ve.height,an=Math.hypot(ai-de,is-be);an<=ie&&(di=an+$i.z*2,hn={type:"dog"})}const Gi=ot.getActivePeople();for(let ai=0;ai<Gi.length;ai++){const is=Gi[ai].pos;if($i.set(is.x,is.y+.22,is.z).project(f),$i.z<-1||$i.z>1)continue;const an=($i.x*.5+.5)*ve.width,bi=(-$i.y*.5+.5)*ve.height,ri=Math.hypot(an-de,bi-be);if(ri<=ie){const Qi=ri+$i.z*2;Qi<di&&(di=Qi,hn={type:"skier",id:ai})}}return hn}function bl(O,zt){const ie=h.domElement.getBoundingClientRect(),ve=O-ie.left,de=zt-ie.top;Uo.set(ve/ie.width*2-1,-(de/ie.height)*2+1),Xs.setFromCamera(Uo,f);const be=[...gt.getVisibleMeshes(),ji.group,Ti.group];for(let Gi=0;Gi<Un.chunks.length;Gi++){const ai=Un.chunks[Gi];ai.mesh.visible&&Xs.ray.intersectsBox(ai.bounds)&&be.push(ai.mesh)}const hn=Xs.intersectObjects(be,!0).find(Gi=>!Gi.object.isPoints);if(hn)return hn.point.clone();const di=Xs.intersectObject(kn,!1);return di.length>0?di[0].point.clone():null}let pa=null;const co=u2({menuEl:document.getElementById("map-ctx-menu"),shareBtn:document.getElementById("map-ctx-share"),gmapsBtn:document.getElementById("map-ctx-gmaps"),getMapState:Xo,onCopyShareUrl:O=>{pa=O}}),$s=document.getElementById("ctx-menu"),Qs=document.getElementById("ctx-share"),na=Qs==null?void 0:Qs.querySelector(".map-ctx-share-status"),Ts=document.getElementById("ctx-summon-sleigher");let Co=null,xo=0;const ma=()=>{xo&&(window.clearTimeout(xo),xo=0),$s&&$s.classList.remove("is-open"),Qs&&Qs.classList.remove("is-copied"),na&&(na.textContent=""),Co=null};$s&&Qs&&(h.domElement.addEventListener("contextmenu",O=>{if(Ce)return;O.preventDefault();const zt=ui&&Math.hypot(O.clientX-ia,O.clientY-Tl)>6;if(ui=!1,zt)return;co.close(),Se.closeMenus(),xo&&(window.clearTimeout(xo),xo=0),Qs.classList.remove("is-copied"),na&&(na.textContent="");let ie=null;if(Ze==="winter"&&Te){const hn=h.domElement.getBoundingClientRect(),di=O.clientX-hn.left,Gi=O.clientY-hn.top;Uo.set(di/hn.width*2-1,-(Gi/hn.height)*2+1),Xs.setFromCamera(Uo,f);const ai=Xs.intersectObjects(gt.getVisibleMeshes(),!1);ai.length>0&&(ie=ai[0].point.clone())}Co=ie,Ts&&(Ts.style.display=ie?"":"none"),$s.classList.add("is-open");const ve=Math.max($s.offsetWidth||180,170),de=Math.max($s.offsetHeight||82,46),be=Math.min(O.clientX,window.innerWidth-ve-8),Xe=Math.min(O.clientY,window.innerHeight-de-8);$s.style.left=`${Math.max(8,be)}px`,$s.style.top=`${Math.max(8,Xe)}px`}),Qs.addEventListener("pointerdown",O=>O.stopPropagation()),Qs.addEventListener("click",async O=>{O.stopPropagation();const zt=f0(ua());await dm(zt),pa=zt,Qs.classList.add("is-copied"),na&&(na.textContent="Copied"),xo&&window.clearTimeout(xo),xo=window.setTimeout(()=>{xo=0,ma()},650)}),Ts&&(Ts.addEventListener("pointerdown",O=>O.stopPropagation()),Ts.addEventListener("click",O=>{O.stopPropagation();const zt=Co;if(ma(),Ts.blur(),!zt||Ze!=="winter"||!ot)return;const ie=ot.summonSleigherAt(zt.x,zt.z);ie>=0&&lo(ie)})),window.addEventListener("pointerdown",O=>{$s.classList.contains("is-open")&&!$s.contains(O.target)&&ma()}),window.addEventListener("keydown",O=>{O.key==="Escape"&&ma()}));let Lr=0,El=0,rr=0,ia=0,Tl=0,Sn=!1,ui=!1;h.domElement.addEventListener("pointerdown",O=>{Lr=O.clientX,El=O.clientY,rr=performance.now(),Sn=!0,O.button===2&&(ia=O.clientX,Tl=O.clientY,ui=!0)}),h.domElement.addEventListener("contextmenu",O=>{if(!Ce)return;O.preventDefault();const zt=ui&&Math.hypot(O.clientX-ia,O.clientY-Tl)>6;if(ui=!1,zt)return;ma(),Se.closeMenus();const ie=h.domElement.getBoundingClientRect(),ve=O.clientX-ie.left,de=O.clientY-ie.top;Uo.set(ve/ie.width*2-1,-(de/ie.height)*2+1),Xs.setFromCamera(Uo,f);const be=Xs.intersectObjects([...gt.getVisibleMeshes(),kn],!1),Xe=be.length>0?be[0].point:F.target;co.openAt(O.clientX,O.clientY,Xe)}),h.domElement.addEventListener("pointermove",O=>{if(t||Sn)return;if(Ce){h.domElement.style.cursor="grab";return}const zt=Es(O.clientX,O.clientY,20),ie=zt?null:es.pickBuildingAtClientXY(O.clientX,O.clientY,f,36);h.domElement.style.cursor=zt||ie?"pointer":"grab"}),h.domElement.addEventListener("pointerup",O=>{Sn=!1,O.button===2&&(ui=!1);const zt=Math.hypot(O.clientX-Lr,O.clientY-El),ie=performance.now()-rr;if(zt>6||ie>260||O.button===2||Ce)return;const ve=Es(O.clientX,O.clientY,28);if((ve==null?void 0:ve.type)==="dog")Ua();else if((ve==null?void 0:ve.type)==="skier")lo(ve.id);else{const de=es.pickBuildingAtClientXY(O.clientX,O.clientY,f,44);if(de)es.open(de);else if(Me&&We===null&&!Ge){const be=bl(O.clientX,O.clientY);be&&(Wt=be,Se.triggerFocusPing(O.clientX,O.clientY))}}});let ki=!1,Vi=!1,oi=0,Di=0;const yn=(O,zt)=>Math.atan2(zt.clientY-O.clientY,zt.clientX-O.clientX),tn=O=>Math.atan2(Math.sin(O),Math.cos(O));h.domElement.addEventListener("touchstart",O=>{Ce&&(F.enableDamping=!1),Ce&&ae==="none"&&O.touches.length===2?(ki=!0,Vi=!1,oi=yn(O.touches[0],O.touches[1]),Di=0):(ki=!1,Vi=!1)},{passive:!0}),h.domElement.addEventListener("touchmove",O=>{if(!ki||!Ce||ae!=="none"||O.touches.length!==2){ki=!1,Vi=!1;return}const zt=yn(O.touches[0],O.touches[1]),ie=tn(zt-oi);oi=zt,Vi?zo(ie):(Di+=ie,Math.abs(Di)>.04&&(Vi=!0,zo(Di)))},{passive:!0});const Al=O=>{O.touches.length<2&&(ki=!1,Vi=!1)};h.domElement.addEventListener("touchend",Al,{passive:!0}),h.domElement.addEventListener("touchcancel",Al,{passive:!0}),window.addEventListener("resize",()=>{if(f.aspect=window.innerWidth/window.innerHeight,f.updateProjectionMatrix(),h.setSize(window.innerWidth,window.innerHeight),p.setSize(window.innerWidth,window.innerHeight),Se.repositionThumb(),Ce){const O=new S,zt=new S;Ii=Qo(zt,O),F.maxDistance=Math.max(Ii*1.75,520),bn.update(f,f.position.distanceTo(F.target),Ii,!0)}});function fi(O,zt,ie,ve,de,be){ae="none",_i=!1,!Ce&&bn.group.visible&&bn.setVisible(!1),Ce||(_.fog.density=x),Math.abs(f.fov-ks)>.001&&(f.fov=ks,f.updateProjectionMatrix()),on(null),Ge=!1,Wt=null,Se.setFollowPillVisible(!1),F.target.set(O,zt,ie);const Xe=new gh(ve,he.degToRad(de),he.degToRad(be)),hn=new S().setFromSpherical(Xe);f.position.copy(F.target).add(hn),F.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:f,controls:F,nTrees:Un.totalTrees,forestInfo:{totalTrees:Un.totalTrees,baseTrees:Un.baseTrees,extraTrees:Un.extraTrees,chunkCount:Un.chunks.length},get nRoutes(){return Bi?Bi.routes.length:0},nLifts:N.length,setLiftActive:Ti.setLiftActive,switchSeason:cc,getSeason:()=>Ze,getShrubCount:()=>(J==null?void 0:J.totalShrubs)??0,get nSkiers(){return ot?ot.skiers.length:0},landmarks:nt,enterFollowMode:lo,enterFollowDogMode:Ua,isMapMode:()=>Ce,isSimInitialized:()=>Te,resetMapView:()=>fa({immediate:!1}),getCullingStats:()=>zi.getStats(),getShadowStats:()=>b.getStats(),getTerrainStats:()=>gt.stats,getTerrainLodStats:()=>gt.getLodStats(),getTreeLodStats:()=>Un.getLodStats(),getMacroDofState:()=>p.getState(),getPerfSnapshot:()=>d?d.snapshot({riversMode:r,mapMode:Ce,valleyStats:gt.stats,terrainLod:gt.getLodStats(),treeLod:Un.getLodStats(),cullingStats:zi.getStats()}):null,resetPerfSamples:()=>{d&&d.reset()},...l?{__perfRefs:{scene:_,renderer:h,terrainCtrl:gt,streamsWater:Vt,forestCtrl:Un,get shrubsCtrl(){return J}}}:{},setDofEnabled:Fn,isDofEnabled:()=>Me,setLowGraphics:Na,isLowGraphics:()=>Ht,isUserLowGraphics:()=>Dt,infoBubbles:es,rotateMapByAzimuth:zo,getMapShareUrl:()=>um(Xo()),getViewShareUrl:()=>f0(ua()),getMapGoogleMapsUrl:()=>fm(Xo()),getLastCopiedShareUrl:()=>pa,getCustomFocusPoint:()=>Wt?Wt.toArray():null,setTimeOfDay:O=>pn(O,{immediateBake:!0}),getTimeOfDay:()=>m,setSunDirection:(O,zt,ie)=>b.setSunDirection(new S(O,zt,ie),{forestCtrl:Un,skyDome:y,terrainMat:j}),getDogState:()=>mt?mt.getStateSummary():null,getDogScreenPos:()=>{if(!mt)return null;const O=new S(mt.pos.x,mt.pos.y+.14,mt.pos.z).project(f),zt=h.domElement.getBoundingClientRect();return{x:zt.left+(O.x*.5+.5)*zt.width,y:zt.top+(-O.y*.5+.5)*zt.height,ndcZ:O.z}},enterInspectLandmark:Ao,returnToMountView:ea,selectViewMode:lc,getActiveMode:()=>Oe,focusPoint:fi,getSkierSummary:O=>{if(!ot)return null;const zt=ot.getActivePeople()[O];return zt?{id:zt.id,isAero:zt.isAero,state:zt.state,yaw:zt.yaw,skiPitch:zt.skiPitch}:null},findSkierByFilter:O=>{var zt;return ot?((zt=ot.getActivePeople().find(O))==null?void 0:zt.id)??-1:-1},getMountAngles:()=>{const O=f.position.x-Tt.x,zt=f.position.y-Tt.y,ie=f.position.z-Tt.z,ve=Math.hypot(O,zt,ie)||1,de=he.radToDeg(Math.acos(he.clamp(zt/ve,-1,1))),be=new S(0,0,-1).applyQuaternion(f.quaternion),Xe=he.radToDeg(Math.acos(he.clamp(-be.y,-1,1)));return{target:F.target.toArray(),camPos:f.position.toArray(),orbitPolarDeg:de,lookFromVertDeg:Xe}},getFollowedSkierId:()=>We,getSkierScreenPos:O=>{if(!ot)return null;const zt=ot.getActivePeople()[O];if(!zt)return null;const ie=new S(zt.pos.x,zt.pos.y+.22,zt.pos.z).project(f),ve=h.domElement.getBoundingClientRect();return{x:ve.left+(ie.x*.5+.5)*ve.width,y:ve.top+(-ie.y*.5+.5)*ve.height,ndcZ:ie.z}},getVisibleSkiers:()=>{if(!ot)return[];const O=h.domElement.getBoundingClientRect(),zt=[],ie=ot.getActivePeople();for(let ve=0;ve<ie.length;ve++){const de=ie[ve],be=new S(de.pos.x,de.pos.y+.22,de.pos.z).project(f);be.z>=-1&&be.z<=1&&Math.abs(be.x)<=.85&&Math.abs(be.y)<=.85&&zt.push({id:ve,x:O.left+(be.x*.5+.5)*O.width,y:O.top+(-be.y*.5+.5)*O.height,dist:f.position.distanceTo(de.pos)})}return zt.sort((ve,de)=>ve.dist-de.dist),zt}};const zi=Tw({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Cn=new S,Ns=new S;let Xn=performance.now(),lr=0,hc=Xn;function Cl(O){requestAnimationFrame(Cl);const zt=d?performance.now():0,ie=O-Xn,ve=Math.min(.05,ie/1e3);Xn=O,lr++;const de=O-hc;de>=1e3&&(Se.setFpsText(`${Math.round(lr*1e3/de)} fps`),lr=0,hc=O);const be=d?performance.now():0,Xe=Ce&&f.position.distanceTo(F.target)>210;if(zi.updateFromCamera(f),gt.updateVisibility(zi,{forceLow:Xe}),Un.updateVisibility(zi,{forceLow:Xe}),J&&J.group.visible&&J.updateVisibility(zi),d&&d.record("cullForest",performance.now()-be),ln==="loading"){ti=(ti+ve/Vn)%1;const an=p0(ti,Oi,ll);pn(an.hours,{skipForestBake:!0,todOverride:an})}else if(ln==="transition"){ci+=ve;const an=Math.min(1,ci/fn),bi=an*an*(3-2*an);Oi=Pn==="summer"?bi:1-bi,Ve(Oi);const ri=(wn+an*ns)%1,Qi=p0(ri,Oi);pn(Qi.hours,{skipForestBake:!0,todOverride:Qi}),an>=1&&(ln="idle",Oi=Pn==="summer"?1:0,Ve(Oi),Pn==="winter"&&(Ze="winter",Ti.setSeason("winter"),ot&&ot.setSeason("winter"),ji.setSeason("winter"),mt&&(mt.group.visible=!Ce),ei&&(ei.mesh.visible=!Ce),Se.setDogButtonVisible(!0)),pn(rs,{immediateBake:!0}),Se.setUiHidden(!1))}if(!Ce&&Te){ts.userData.timeUniform.value=O*.001;const an=d?performance.now():0;Ti.advanceLifts(ve);let bi=d?performance.now()-an:0;const ri=d?performance.now():0;ot.updateSkiers(ve,O*.001,f.position,zi,We),d&&d.record("skiers",performance.now()-ri);const Qi=d?performance.now():0;Ze==="winter"&&(mt.update(ve,O*.001,ot.skiers,f.position),ei.update(O*.001),B.update(O*.001,h.domElement.height)),d&&d.record("dogTrailsSpray",performance.now()-Qi);const Fa=d?performance.now():0;ji.updateLandmarks(O*.001),d&&d.record("landmarks",performance.now()-Fa);const Ir=d?performance.now():0;Ti.updateCarrierVisuals(zi),d&&(bi+=performance.now()-Ir,d.record("lifts",bi));const bh=d?performance.now():0;It.updateAtmosphere(ve),d&&d.record("atmosphere",performance.now()-bh)}const hn=d?performance.now():0;if(qn)Pr(ve);else if(ae==="to_map"){as+=ve;const an=Math.min(1,as/Ai);RS(Si,an,An),F.target.set(An.tgtX,An.tgtY,An.tgtZ);const bi=Yt(An.camX,An.camZ);f.position.set(An.camX,Math.max(bi+2.5,An.camY),An.camZ),so.lookAt(f.position,F.target,wo),Ln.setFromRotationMatrix(so),f.quaternion.slerpQuaternions(En,Ln,An.lookBlend),Math.abs(f.fov-An.fov)>1e-4&&(f.fov=An.fov,f.updateProjectionMatrix()),_.fog.density=An.fog,bn.setFade(An.overlayFade),an>=1&&(F.target.copy($n),f.position.copy(Pi),f.quaternion.copy(Tn),Math.abs(f.fov-aa)>1e-4&&(f.fov=aa,f.updateProjectionMatrix()),_.fog.density=v,bn.setFade(1),ao(Ii),F.update(),Ds(),ae="none")}else if(ae!=="none"&&_i){as+=ve;const an=Math.min(1,as/Ai);if(ae==="to_follow"&&We!==null&&ot){const ri=ot.getActivePeople()[We];ri&&(Cn.subVectors(ri.pos,ni),$n.add(Cn),Pi.add(Cn),Si.endTgtX+=Cn.x,Si.endTgtY+=Cn.y,Si.endTgtZ+=Cn.z,ni.copy(ri.pos))}else ae==="to_follow_dog"&&Ge&&mt&&(Cn.subVectors(mt.pos,ni),$n.add(Cn),Pi.add(Cn),Si.endTgtX+=Cn.x,Si.endTgtY+=Cn.y,Si.endTgtZ+=Cn.z,ni.copy(mt.pos));LS(Si,an,An),F.target.set(An.tgtX,An.tgtY,An.tgtZ);const bi=Yt(An.camX,An.camZ);f.position.set(An.camX,Math.max(bi+2.5,An.camY),An.camZ),so.lookAt(f.position,F.target,wo),Ln.setFromRotationMatrix(so),ae==="to_mount"?f.quaternion.slerpQuaternions(Ln,Tn,An.lookBlend):f.quaternion.copy(Ln),Math.abs(f.fov-An.fov)>1e-4&&(f.fov=An.fov,f.updateProjectionMatrix()),_.fog.density=An.fog,An.overlayFade>.001?bn.setFade(An.overlayFade):bn.group.visible&&bn.setVisible(!1),an>=1&&(F.target.copy($n),f.position.copy(Pi),Math.abs(f.fov-ks)>1e-4&&(f.fov=ks,f.updateProjectionMatrix()),_.fog.density=x,bn.group.visible&&bn.setVisible(!1),ae==="to_mount"?(F.target.copy(Tt),F.update(),Rt(f.position,f.quaternion)):F.update(),_i=!1,ae="none")}else if(ae!=="none"){as+=ve;const an=Math.min(1,as/Ai),bi=1-Math.pow(1-an,3);if(Math.abs(gs-xs)>.001){const ri=he.lerp(gs,xs,xh(an));Math.abs(f.fov-ri)>1e-4&&(f.fov=ri,f.updateProjectionMatrix())}if(ae==="to_follow"&&We!==null&&ot){const ri=ot.getActivePeople()[We];ri&&(Cn.subVectors(ri.pos,ni),$n.add(Cn),Pi.add(Cn),ni.copy(ri.pos))}else ae==="to_follow_dog"&&Ge&&mt&&(Cn.subVectors(mt.pos,ni),$n.add(Cn),Pi.add(Cn),ni.copy(mt.pos));F.target.lerpVectors(Je,$n,bi),f.position.lerpVectors(Ci,Pi,bi),ae==="to_mount"?f.quaternion.slerpQuaternions(En,Tn,bi):F.update(),an>=1&&(Math.abs(f.fov-xs)>1e-4&&(f.fov=xs,f.updateProjectionMatrix()),ae==="to_mount"&&(F.target.copy(Tt),F.update(),Rt(f.position,f.quaternion)),ae="none")}else if(Ce){F.update();const an=bn.bounds,bi=45,ri=he.clamp(F.target.x,an.minX-bi,an.maxX+bi),Qi=he.clamp(F.target.z,an.minZ-bi,an.maxZ+bi);(ri!==F.target.x||Qi!==F.target.z)&&(f.position.x+=ri-F.target.x,f.position.z+=Qi-F.target.z,F.target.x=ri,F.target.z=Qi),F.target.y!==an.centerY&&(f.position.y+=an.centerY-F.target.y,F.target.y=an.centerY)}else if(We!==null&&ot){const an=ot.getActivePeople()[We];if(!an)ea();else{Ns.set(an.pos.x,an.pos.y+.25,an.pos.z),Cn.subVectors(Ns,F.target),F.target.addScaledVector(Cn,Math.min(1,ve*12)),f.position.addScaledVector(Cn,Math.min(1,ve*12)),ni.copy(an.pos),F.update();const bi=Yt(f.position.x,f.position.z);f.position.y<bi+1.1&&(f.position.y=bi+1.1,f.lookAt(F.target)),O-wi>180&&(wi=O,Se.setFollowStatus(Wn(an,We)))}}else if(Ge){Ns.set(mt.pos.x,mt.pos.y+.16,mt.pos.z),Cn.subVectors(Ns,F.target),F.target.addScaledVector(Cn,Math.min(1,ve*12)),f.position.addScaledVector(Cn,Math.min(1,ve*12)),ni.copy(mt.pos),F.update();const an=Yt(f.position.x,f.position.z);f.position.y<an+1&&(f.position.y=an+1,f.lookAt(F.target)),O-wi>180&&(wi=O,Se.setFollowStatus(`Following Dog - ${mt.getStatusText()}`))}else if(hi!==null){F.target.copy(hi),F.update();const an=Yt(f.position.x,f.position.z);f.position.y<an+1.5&&(f.position.y=an+1.5,f.lookAt(F.target))}else{F.target.copy(Tt),F.update();const an=Yt(f.position.x,f.position.z);f.position.y<an+2.5&&(f.position.y=an+2.5),Rt(f.position,f.quaternion)}d&&d.record("controls",performance.now()-hn);const di=d?performance.now():0;Ce?(Ds(),bn.update(f,f.position.distanceTo(F.target),Ii)):_i&&bn.group.visible&&bn.update(f,f.position.distanceTo(F.target),Ii),d&&d.record("mapOverlay",performance.now()-di);const Gi=d?performance.now():0;if(!Ht&&!Ce&&b.updateDynamicShadow(f,F.target),d&&d.record("shadowUpdate",performance.now()-Gi),We!==null&&ot){const an=ot.getActivePeople()[We];an?Ns.set(an.pos.x,an.pos.y+.25,an.pos.z):Ns.copy(F.target)}else Ge&&mt?Ns.set(mt.pos.x,mt.pos.y+.16,mt.pos.z):Wt!==null?Ns.copy(Wt):hi!==null?Ns.copy(F.target):qn?Ns.copy(f.position).addScaledVector(ls,20):Ns.set(Tt.x,38,Tt.z);gn.set(0,0,-1).applyQuaternion(f.quaternion);const ai=Math.max(f.near+.1,je.subVectors(Ns,f.position).dot(gn));es.update(f,{mapMode:Ce,dt:ve});const is=d?performance.now():0;if(d&&d.beginGpuFrame(),p.render(_,f,{active:Me&&!Ce,focusDist:ai,isDog:Ge,dt:ve}),d){d.endGpuFrame();const an=performance.now();d.record("renderCpu",an-is),d.record("totalCpu",an-zt),ie>0&&d.record("frameInterval",ie)}}if(n)fa({immediate:!0});else if(o){const O=o;o=null,O.mode==="fly"?(f.position.set(O.cx,O.cy,O.cz),Ki.set(O.pitch,O.yaw,0,"YXZ"),f.quaternion.setFromEuler(Ki),To()):O.mode==="mount"?(f.position.set(O.cx,O.cy,O.cz),F.target.copy(Tt),F.update(),Rt(f.position,f.quaternion)):(O.mode==="west"&&(ze=O.west),hi=new S(O.tx,O.ty,O.tz),F.target.copy(hi),f.position.set(O.cx,O.cy,O.cz),F.enablePan=!1,F.zoomToCursor=!1,F.minDistance=4.5,F.maxDistance=120,F.minPolarAngle=he.degToRad(18),F.maxPolarAngle=he.degToRad(82),F.update(),go(O.mode==="orbit"?"mount":O.mode,!1))}requestAnimationFrame(Cl),requestAnimationFrame(()=>requestAnimationFrame(()=>{var O;return(O=window.__loader)==null?void 0:O.finish()}))}y2().catch(i=>{var t;console.error("Trostian 3D init failed:",i),(t=window.__loader)==null||t.finish()});

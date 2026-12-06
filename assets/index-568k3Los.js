(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qa="174",Gs={ROTATE:0,DOLLY:1,PAN:2},ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,fl=1,Nu=2,Za=1,bc=2,Ii=3,wi=0,On=1,pi=2,ji=0,Hs=1,pl=2,ml=3,gl=4,Ou=5,ls=100,Bu=101,zu=102,ku=103,Vu=104,Gu=200,Hu=201,Wu=202,Xu=203,ea=204,na=205,Yu=206,qu=207,Zu=208,ju=209,Ku=210,$u=211,Ju=212,Qu=213,th=214,ia=0,sa=1,oa=2,Zs=3,ra=4,aa=5,la=6,ca=7,Ec=0,eh=1,nh=2,Ki=0,ih=1,sh=2,oh=3,Tc=4,rh=5,ah=6,lh=7,Ac=300,js=301,Ks=302,ua=303,ha=304,pr=306,us=1e3,Nn=1001,da=1002,En=1003,ch=1004,wo=1005,ii=1006,xr=1007,hs=1008,_i=1009,Cc=1010,Rc=1011,xo=1012,ja=1013,$i=1014,yi=1015,eo=1016,Ka=1017,$a=1018,$s=1020,Pc=35902,Dc=1021,Lc=1022,si=1023,Ic=1024,Uc=1025,ds=1026,Js=1027,Ja=1028,Qa=1029,Fc=1030,tl=1031,el=1033,ir=33776,sr=33777,or=33778,rr=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,va=37492,xa=37496,Ma=37808,Sa=37809,ya=37810,wa=37811,ba=37812,Ea=37813,Ta=37814,Aa=37815,Ca=37816,Ra=37817,Pa=37818,Da=37819,La=37820,Ia=37821,ar=36492,Ua=36494,Fa=36495,Nc=36283,Na=36284,Oa=36285,Ba=36286,uh=3200,Oc=3201,Bc=0,zc=1,mi="",Ln="srgb",Qs="srgb-linear",hr="linear",We="srgb",gs=7680,_l=519,hh=512,dh=513,fh=514,kc=515,ph=516,mh=517,gh=518,_h=519,za=35044,Ui=35048,vl="300 es",Fi=2e3,dr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xl=1234567;const _o=Math.PI/180,Mo=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function nl(i,t){return(i%t+t)%t}function vh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xh(i,t,e){return i!==t?(e-i)/(t-i):0}function vo(i,t,e){return(1-e)*i+e*t}function Mh(i,t,e,n){return vo(i,t,1-Math.exp(-e*n))}function Sh(i,t=1){return t-Math.abs(nl(i,t*2)-t)}function yh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eh(i,t){return i+Math.random()*(t-i)}function Th(i){return i*(.5-Math.random())}function Ah(i){i!==void 0&&(xl=i);let t=xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(i){return i*_o}function Rh(i){return i*Mo}function Ph(i){return(i&i-1)===0&&i!==0}function Dh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ih(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),u=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),m=o((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yt={DEG2RAD:_o,RAD2DEG:Mo,generateUUID:Ni,clamp:De,euclideanModulo:nl,mapLinear:vh,inverseLerp:xh,lerp:vo,damp:Mh,pingpong:Sh,smoothstep:yh,smootherstep:wh,randInt:bh,randFloat:Eh,randFloatSpread:Th,seededRandom:Ah,degToRad:Ch,radToDeg:Rh,isPowerOfTwo:Ph,ceilPowerOfTwo:Dh,floorPowerOfTwo:Lh,setQuaternionFromProperEuler:Ih,normalize:Ge,denormalize:gi};class ue{constructor(t=0,e=0){ue.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ae{constructor(t,e,n,s,o,r,a,l,c){Ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],_=n[8],v=s[0],p=s[3],h=s[6],w=s[1],y=s[4],x=s[7],I=s[2],P=s[5],L=s[8];return o[0]=r*v+a*w+l*I,o[3]=r*p+a*y+l*P,o[6]=r*h+a*x+l*L,o[1]=c*v+u*w+d*I,o[4]=c*p+u*y+d*P,o[7]=c*h+u*x+d*L,o[2]=f*v+m*w+_*I,o[5]=f*p+m*y+_*P,o[8]=f*h+m*x+_*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*r-a*c,f=a*l-u*o,m=c*o-r*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new Ae;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){const i=So("canvas");return i.style.display="block",i}const Ml={};function rs(i){i in Ml||(Ml[i]=!0,console.warn(i))}function Fh(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Nh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Oh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Sl=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bh(){const i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===We&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===We&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?hr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Sl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}const ke=Bh();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _s;class zh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=So("canvas")),_s.width=t.width,_s.height=t.height;const n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Oi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kh=0;class il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Sr(s[r].image)):o.push(Sr(s[r]))}else o=Sr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vh=0;class Tn extends fs{constructor(t=Tn.DEFAULT_IMAGE,e=Tn.DEFAULT_MAPPING,n=Nn,s=Nn,o=ii,r=hs,a=si,l=_i,c=Tn.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Ni(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ac;Tn.DEFAULT_ANISOTROPY=1;class ln{constructor(t=0,e=0,n=0,s=1){ln.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],_=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(m+1)/2,I=(h+1)/2,P=(u+f)/4,L=(d+v)/4,D=(_+p)/4;return y>x&&y>I?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=P/n,o=L/n):x>I?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=P/s,o=D/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=L/o,s=D/o),this.set(n,s,o,e),this}let w=Math.sqrt((p-_)*(p-_)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-_)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gh extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new il(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends Gh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gc extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],_=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(d!==v||l!==f||c!==m||u!==_){let p=1-a;const h=l*f+c*m+u*_+d*v,w=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const I=Math.sqrt(y),P=Math.atan2(I,h*w);p=Math.sin(p*P)/I,a=Math.sin(a*P)/I}const x=a*w;if(l=l*p+f*x,c=c*p+m*x,u=u*p+_*x,d=d*p+v*x,p===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=o[r],f=o[r+1],m=o[r+2],_=o[r+3];return t[e]=a*_+u*d+l*m-c*f,t[e+1]=l*_+u*f+c*d-a*m,t[e+2]=c*_+u*m+a*f-l*d,t[e+3]=u*_-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(o/2),f=l(n/2),m=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"YZX":this._x=f*u*d+c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d-f*m*_;break;case"XZY":this._x=f*u*d-c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),u=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*u,this.y=n+l*u+a*c-o*d,this.z=s+l*d+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yr.copy(this).projectOnVector(t),this.sub(yr)}reflect(t){return this.sub(yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yr=new C,wl=new gn;class vi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ci):ci.fromBufferAttribute(o,r),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),Eo.subVectors(this.max,so),vs.subVectors(t.a,so),xs.subVectors(t.b,so),Ms.subVectors(t.c,so),zi.subVectors(xs,vs),ki.subVectors(Ms,xs),Qi.subVectors(vs,Ms);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-Qi.z,Qi.y,zi.z,0,-zi.x,ki.z,0,-ki.x,Qi.z,0,-Qi.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-Qi.y,Qi.x,0];return!wr(e,vs,xs,Ms,Eo)||(e=[1,0,0,0,1,0,0,0,1],!wr(e,vs,xs,Ms,Eo))?!1:(To.crossVectors(zi,ki),e=[To.x,To.y,To.z],wr(e,vs,xs,Ms,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ci=[new C,new C,new C,new C,new C,new C,new C,new C],ci=new C,bo=new vi,vs=new C,xs=new C,Ms=new C,zi=new C,ki=new C,Qi=new C,so=new C,Eo=new C,To=new C,ts=new C;function wr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ts.fromArray(i,o);const a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Wh=new vi,oo=new C,br=new C;class xi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wh.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);const e=oo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(br)),this.expandByPoint(oo.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new C,Er=new C,Ao=new C,Vi=new C,Tr=new C,Co=new C,Ar=new C;class mr{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Er.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Er);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ao),a=Vi.dot(this.direction),l=-Vi.dot(Ao),c=Vi.lengthSq(),u=Math.abs(1-r*r);let d,f,m,_;if(u>0)if(d=r*l-a,f=r*a-l,_=o*u,d>=0)if(f>=-_)if(f<=_){const v=1/u;d*=v,f*=v,m=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Er).addScaledVector(Ao,f),m}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);const n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(o=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(o=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,o){Tr.subVectors(e,t),Co.subVectors(n,t),Ar.crossVectors(Tr,Co);let r=this.direction.dot(Ar),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vi.subVectors(this.origin,t);const l=a*this.direction.dot(Co.crossVectors(Vi,Co));if(l<0)return null;const c=a*this.direction.dot(Tr.cross(Vi));if(c<0||l+c>r)return null;const u=-a*Vi.dot(Ar);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,o,r,a,l,c,u,d,f,m,_,v,p){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,u,d,f,m,_,v,p)}set(t,e,n,s,o,r,a,l,c,u,d,f,m,_,v,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=_,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),o=1/Ss.setFromMatrixColumn(t,1).length(),r=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*u,m=r*d,_=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+m*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,m=l*d,_=c*u,v=c*d;e[0]=f+v*a,e[4]=_*a-m,e[8]=r*c,e[1]=r*d,e[5]=r*u,e[9]=-a,e[2]=m*a-_,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,m=l*d,_=c*u,v=c*d;e[0]=f-v*a,e[4]=-r*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=r*u,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,m=r*d,_=a*u,v=a*d;e[0]=l*u,e[4]=_*c-m,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*u,e[4]=v-f*d,e[8]=_*d+m,e[1]=d,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*d+_,e[10]=f-v*d}else if(t.order==="XZY"){const f=r*l,m=r*c,_=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+v,e[5]=r*u,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xh,t,Yh)}lookAt(t,e,n){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Gi.crossVectors(n,Wn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Gi.crossVectors(n,Wn)),Gi.normalize(),Ro.crossVectors(Wn,Gi),s[0]=Gi.x,s[4]=Ro.x,s[8]=Wn.x,s[1]=Gi.y,s[5]=Ro.y,s[9]=Wn.y,s[2]=Gi.z,s[6]=Ro.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],_=n[2],v=n[6],p=n[10],h=n[14],w=n[3],y=n[7],x=n[11],I=n[15],P=s[0],L=s[4],D=s[8],S=s[12],g=s[1],b=s[5],F=s[9],O=s[13],k=s[2],B=s[6],z=s[10],$=s[14],N=s[3],j=s[7],it=s[11],at=s[15];return o[0]=r*P+a*g+l*k+c*N,o[4]=r*L+a*b+l*B+c*j,o[8]=r*D+a*F+l*z+c*it,o[12]=r*S+a*O+l*$+c*at,o[1]=u*P+d*g+f*k+m*N,o[5]=u*L+d*b+f*B+m*j,o[9]=u*D+d*F+f*z+m*it,o[13]=u*S+d*O+f*$+m*at,o[2]=_*P+v*g+p*k+h*N,o[6]=_*L+v*b+p*B+h*j,o[10]=_*D+v*F+p*z+h*it,o[14]=_*S+v*O+p*$+h*at,o[3]=w*P+y*g+x*k+I*N,o[7]=w*L+y*b+x*B+I*j,o[11]=w*D+y*F+x*z+I*it,o[15]=w*S+y*O+x*$+I*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],_=t[3],v=t[7],p=t[11],h=t[15];return _*(+o*l*d-s*c*d-o*a*f+n*c*f+s*a*m-n*l*m)+v*(+e*l*m-e*c*f+o*r*f-s*r*m+s*c*u-o*l*u)+p*(+e*c*d-e*a*m-o*r*d+n*r*m+o*a*u-n*c*u)+h*(-s*a*u-e*l*d+e*a*f+s*r*d-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],_=t[12],v=t[13],p=t[14],h=t[15],w=d*p*c-v*f*c+v*l*m-a*p*m-d*l*h+a*f*h,y=_*f*c-u*p*c-_*l*m+r*p*m+u*l*h-r*f*h,x=u*v*c-_*d*c+_*a*m-r*v*m-u*a*h+r*d*h,I=_*d*l-u*v*l-_*a*f+r*v*f+u*a*p-r*d*p,P=e*w+n*y+s*x+o*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=w*L,t[1]=(v*f*o-d*p*o-v*s*m+n*p*m+d*s*h-n*f*h)*L,t[2]=(a*p*o-v*l*o+v*s*c-n*p*c-a*s*h+n*l*h)*L,t[3]=(d*l*o-a*f*o-d*s*c+n*f*c+a*s*m-n*l*m)*L,t[4]=y*L,t[5]=(u*p*o-_*f*o+_*s*m-e*p*m-u*s*h+e*f*h)*L,t[6]=(_*l*o-r*p*o-_*s*c+e*p*c+r*s*h-e*l*h)*L,t[7]=(r*f*o-u*l*o+u*s*c-e*f*c-r*s*m+e*l*m)*L,t[8]=x*L,t[9]=(_*d*o-u*v*o-_*n*m+e*v*m+u*n*h-e*d*h)*L,t[10]=(r*v*o-_*a*o+_*n*c-e*v*c-r*n*h+e*a*h)*L,t[11]=(u*a*o-r*d*o-u*n*c+e*d*c+r*n*m-e*a*m)*L,t[12]=I*L,t[13]=(u*v*s-_*d*s+_*n*f-e*v*f-u*n*p+e*d*p)*L,t[14]=(_*a*s-r*v*s-_*n*l+e*v*l+r*n*p-e*a*p)*L,t[15]=(r*d*s-u*a*s+u*n*l-e*d*l-r*n*f+e*a*f)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,d=a+a,f=o*c,m=o*u,_=o*d,v=r*u,p=r*d,h=a*d,w=l*c,y=l*u,x=l*d,I=n.x,P=n.y,L=n.z;return s[0]=(1-(v+h))*I,s[1]=(m+x)*I,s[2]=(_-y)*I,s[3]=0,s[4]=(m-x)*P,s[5]=(1-(f+h))*P,s[6]=(p+w)*P,s[7]=0,s[8]=(_+y)*L,s[9]=(p-w)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ss.set(s[0],s[1],s[2]).length();const r=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ui.copy(this);const c=1/o,u=1/r,d=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,e.setFromRotationMatrix(ui),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Fi){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Fi)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===dr)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Fi){const l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(r-o),f=(e+t)*c,m=(n+s)*u;let _,v;if(a===Fi)_=(r+o)*d,v=-2*d;else if(a===dr)_=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ss=new C,ui=new be,Xh=new C(0,0,0),Yh=new C(1,1,1),Gi=new C,Ro=new C,Wn=new C,bl=new be,El=new gn;class Zn{constructor(t=0,e=0,n=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-De(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class sl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qh=0;const Tl=new C,ys=new gn,Pi=new be,Po=new C,ro=new C,Zh=new C,jh=new gn,Al=new C(1,0,0),Cl=new C(0,1,0),Rl=new C(0,0,1),Pl={type:"added"},Kh={type:"removed"},ws={type:"childadded",child:null},Cr={type:"childremoved",child:null};class hn extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const t=new C,e=new Zn,n=new gn,s=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Ae}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(Cl,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return Tl.copy(t).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(Cl,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ro,Po,this.up):Pi.lookAt(Po,ro,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(Pi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,Zh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),_=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}hn.DEFAULT_UP=new C(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new C,Di=new C,Rr=new C,Li=new C,bs=new C,Es=new C,Dl=new C,Pr=new C,Dr=new C,Lr=new C,Ir=new ln,Ur=new ln,Fr=new ln;class ei{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){hi.subVectors(s,e),Di.subVectors(n,e),Rr.subVectors(t,e);const r=hi.dot(hi),a=hi.dot(Di),l=hi.dot(Rr),c=Di.dot(Di),u=Di.dot(Rr),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(c*l-a*u)*f,_=(r*u-a*l)*f;return o.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ir.setScalar(0),Ur.setScalar(0),Fr.setScalar(0),Ir.fromBufferAttribute(t,e),Ur.fromBufferAttribute(t,n),Fr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ir,o.x),r.addScaledVector(Ur,o.y),r.addScaledVector(Fr,o.z),r}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Di.subVectors(t,e),hi.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),hi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;bs.subVectors(s,n),Es.subVectors(o,n),Pr.subVectors(t,n);const l=bs.dot(Pr),c=Es.dot(Pr);if(l<=0&&c<=0)return e.copy(n);Dr.subVectors(t,s);const u=bs.dot(Dr),d=Es.dot(Dr);if(u>=0&&d<=u)return e.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(bs,r);Lr.subVectors(t,o);const m=bs.dot(Lr),_=Es.dot(Lr);if(_>=0&&m<=_)return e.copy(o);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Es,a);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return Dl.subVectors(o,s),a=(d-u)/(d-u+(m-_)),e.copy(s).addScaledVector(Dl,a);const h=1/(p+v+f);return r=v*h,a=f*h,e.copy(n).addScaledVector(bs,r).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=nl(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Nr(r,o,t+1/3),this.g=Nr(r,o,t),this.b=Nr(r,o,t-1/3)}return ke.toWorkingColorSpace(this,s),this}setStyle(t,e=Ln){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){const n=Hc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ke.fromWorkingColorSpace(Dn.copy(this),t),Math.round(De(Dn.r*255,0,255))*65536+Math.round(De(Dn.g*255,0,255))*256+Math.round(De(Dn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(Dn.copy(this),e);const n=Dn.r,s=Dn.g,o=Dn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=u<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Ln){ke.fromWorkingColorSpace(Dn.copy(this),t);const e=Dn.r,n=Dn.g,s=Dn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Do);const n=vo(Hi.h,Do.h,e),s=vo(Hi.s,Do.s,e),o=vo(Hi.l,Do.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new mt;mt.NAMES=Hc;let $h=0;class Ji extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Hs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ol extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dn=new C,Lo=new ue;let Jh=0;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),o=Ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==za&&(t.usage=this.usage),t}}class Wc extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xc extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class An extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qh=0;const Qn=new be,Or=new hn,Ts=new C,Xn=new vi,ao=new vi,Mn=new C;class $e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Xc:Wc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ae().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Or.lookAt(t),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new An(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Xn.min,ao.min),Xn.expandByPoint(Mn),Mn.addVectors(Xn.max,ao.max),Xn.expandByPoint(Mn)):(Xn.expandByPoint(ao.min),Xn.expandByPoint(ao.max))}Xn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Mn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Mn.add(Ts)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;const c=new C,u=new C,d=new C,f=new ue,m=new ue,_=new ue,v=new C,p=new C;function h(D,S,g){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,g),f.fromBufferAttribute(o,D),m.fromBufferAttribute(o,S),_.fromBufferAttribute(o,g),u.sub(c),d.sub(c),m.sub(f),_.sub(f);const b=1/(m.x*_.y-_.x*m.y);isFinite(b)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(b),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(b),a[D].add(v),a[S].add(v),a[g].add(v),l[D].add(p),l[S].add(p),l[g].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,S=w.length;D<S;++D){const g=w[D],b=g.start,F=g.count;for(let O=b,k=b+F;O<k;O+=3)h(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new C,x=new C,I=new C,P=new C;function L(D){I.fromBufferAttribute(s,D),P.copy(I);const S=a[D];y.copy(S),y.sub(I.multiplyScalar(I.dot(S))).normalize(),x.crossVectors(P,S);const b=x.dot(l[D])<0?-1:1;r.setXYZW(D,y.x,y.y,y.z,b)}for(let D=0,S=w.length;D<S;++D){const g=w[D],b=g.start,F=g.count;for(let O=b,k=b+F;O<k;O+=3)L(t.getX(O+0)),L(t.getX(O+1)),L(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new C,o=new C,r=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let h=0;h<u;h++)f[_++]=c[m++]}return new de(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],d=o[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new be,es=new mr,Io=new xi,Il=new C,Uo=new C,Fo=new C,No=new C,Br=new C,Oo=new C,Ul=new C,Bo=new C;class fe extends hn{constructor(t=new $e,e=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Oo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],d=o[l];u!==0&&(Br.fromBufferAttribute(d,t),r?Oo.addScaledVector(Br,u):Oo.addScaledVector(Br.sub(e),u))}e.add(Oo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(o),es.copy(t.ray).recast(t.near),!(Io.containsPoint(es.origin)===!1&&(es.intersectSphere(Io,Il)===null||es.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Ll.copy(o).invert(),es.copy(t.ray).applyMatrix4(Ll),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const p=f[_],h=r[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=w,I=y;x<I;x+=3){const P=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=zo(this,h,t,n,c,u,d,P,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=_,h=v;p<h;p+=3){const w=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=zo(this,r,t,n,c,u,d,w,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=f.length;_<v;_++){const p=f[_],h=r[p.materialIndex],w=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=w,I=y;x<I;x+=3){const P=x,L=x+1,D=x+2;s=zo(this,h,t,n,c,u,d,P,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=_,h=v;p<h;p+=3){const w=p,y=p+1,x=p+2;s=zo(this,r,t,n,c,u,d,w,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function td(i,t,e,n,s,o,r,a){let l;if(t.side===On?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===wi,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function zo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Uo),i.getVertexPosition(l,Fo),i.getVertexPosition(c,No);const u=td(i,t,e,n,Uo,Fo,No,Ul);if(u){const d=new C;ei.getBarycoord(Ul,Uo,Fo,No,d),s&&(u.uv=ei.getInterpolatedAttribute(s,a,l,c,d,new ue)),o&&(u.uv1=ei.getInterpolatedAttribute(o,a,l,c,d,new ue)),r&&(u.normal=ei.getInterpolatedAttribute(r,a,l,c,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};ei.getNormal(Uo,Fo,No,f.normal),u.face=f,u.barycoord=d}return u}class ge extends $e{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,r,o,0),_("z","y","x",1,-1,n,e,-t,r,o,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,o,4),_("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(d,2));function _(v,p,h,w,y,x,I,P,L,D,S){const g=x/L,b=I/D,F=x/2,O=I/2,k=P/2,B=L+1,z=D+1;let $=0,N=0;const j=new C;for(let it=0;it<z;it++){const at=it*b-O;for(let vt=0;vt<B;vt++){const Et=vt*g-F;j[v]=Et*w,j[p]=at*y,j[h]=k,c.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[h]=P>0?1:-1,u.push(j.x,j.y,j.z),d.push(vt/L),d.push(1-it/D),$+=1}}for(let it=0;it<D;it++)for(let at=0;at<L;at++){const vt=f+at+B*it,Et=f+at+B*(it+1),X=f+(at+1)+B*(it+1),ft=f+(at+1)+B*it;l.push(vt,Et,ft),l.push(Et,X,ft),N+=6}a.addGroup(m,N,S),m+=N,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function to(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fn(i){const t={};for(let e=0;e<i.length;e++){const n=to(i[e]);for(const s in n)t[s]=n[s]}return t}function ed(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const nd={clone:to,merge:Fn};var id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qc extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new C,Fl=new ue,Nl=new ue;class ti extends qc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Nl),e.subVectors(Nl,Fl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const As=-90,Cs=1;class od extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(As,Cs,t,e);s.layers=this.layers,this.add(s);const o=new ti(As,Cs,t,e);o.layers=this.layers,this.add(o);const r=new ti(As,Cs,t,e);r.layers=this.layers,this.add(r);const a=new ti(As,Cs,t,e);a.layers=this.layers,this.add(a);const l=new ti(As,Cs,t,e);l.layers=this.layers,this.add(l);const c=new ti(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Zc extends Tn{constructor(t,e,n,s,o,r,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rd extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),o=new Gn({name:"CubemapFromEquirect",uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:ji});o.uniforms.tEquirect.value=e;const r=new fe(s,o),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=ii),new od(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class bn extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ad={type:"move"};class zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class rl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jc extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ld{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new C;class fr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),o=Ge(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kc extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rs;const lo=new C,Ps=new C,Ds=new C,Ls=new ue,co=new ue,$c=new be,ko=new C,uo=new C,Vo=new C,Ol=new ue,kr=new ue,Bl=new ue;class cd extends hn{constructor(t=new Kc){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new $e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ld(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new fr(n,3,0,!1)),Rs.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new ue(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),$c.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ds.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Go(ko.set(-.5,-.5,0),Ds,r,Ps,s,o),Go(uo.set(.5,-.5,0),Ds,r,Ps,s,o),Go(Vo.set(.5,.5,0),Ds,r,Ps,s,o),Ol.set(0,0),kr.set(1,0),Bl.set(1,1);let a=t.ray.intersectTriangle(ko,uo,Vo,!1,lo);if(a===null&&(Go(uo.set(-.5,.5,0),Ds,r,Ps,s,o),kr.set(0,1),a=t.ray.intersectTriangle(ko,Vo,uo,!1,lo),a===null))return;const l=t.ray.origin.distanceTo(lo);l<t.near||l>t.far||e.push({distance:l,point:lo.clone(),uv:ei.getInterpolation(lo,ko,uo,Vo,Ol,kr,Bl,new ue),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(i,t,e,n,s,o){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(co.x=o*Ls.x-s*Ls.y,co.y=s*Ls.x+o*Ls.y):co.copy(Ls),i.copy(t),i.x+=co.x,i.y+=co.y,i.applyMatrix4($c)}class ud extends Tn{constructor(t=null,e=1,n=1,s,o,r,a,l,c=En,u=En,d,f){super(null,r,a,l,c,u,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new be,zl=new be,Ho=[],kl=new vi,hd=new be,ho=new fe,fo=new xi;class qn extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),kl.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),fo.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Is),zl.multiplyMatrices(n,Is),ho.matrixWorld=zl,ho.raycast(t,Ho);for(let r=0,a=Ho.length;r<a;r++){const l=Ho[r];l.instanceId=o,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ud(new Float32Array(s*this.count),s,this.count,Ja,yi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vr=new C,dd=new C,fd=new Ae;class qi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Vr.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fd.getNormalMatrix(t),s=this.coplanarPoint(Vr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new xi,Wo=new C;class Xs{constructor(t=new qi,e=new qi,n=new qi,s=new qi,o=new qi,r=new qi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],v=s[10],p=s[11],h=s[12],w=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-o,f-c,p-m,x-h).normalize(),n[1].setComponents(l+o,f+c,p+m,x+h).normalize(),n[2].setComponents(l+r,f+u,p+_,x+w).normalize(),n[3].setComponents(l-r,f-u,p-_,x-w).normalize(),n[4].setComponents(l-a,f-d,p-v,x-y).normalize(),e===Fi)n[5].setComponents(l+a,f+d,p+v,x+y).normalize();else if(e===dr)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jc extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vl=new be,ka=new mr,Xo=new xi,Yo=new C;class Qc extends hn{constructor(t=new $e,e=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=o,t.ray.intersectsSphere(Xo)===!1)return;Vl.copy(s).invert(),ka.copy(t.ray).applyMatrix4(Vl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,v=m;_<v;_++){const p=c.getX(_);Yo.fromBufferAttribute(d,p),Gl(Yo,p,l,s,t,e,this)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let _=f,v=m;_<v;_++)Yo.fromBufferAttribute(d,_),Gl(Yo,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Gl(i,t,e,n,s,o,r){const a=ka.distanceSqToPoint(i);if(a<e){const l=new C;ka.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Va extends Tn{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class al extends Tn{constructor(t,e,n,s,o,r,a,l,c,u=ds){if(u!==ds&&u!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ds&&(n=$i),n===void 0&&u===Js&&(n=$s),super(null,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fn extends $e{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],f=[],m=[];let _=0;const v=[],p=n/2;let h=0;w(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new An(d,3)),this.setAttribute("normal",new An(f,3)),this.setAttribute("uv",new An(m,2));function w(){const x=new C,I=new C;let P=0;const L=(e-t)/n;for(let D=0;D<=o;D++){const S=[],g=D/o,b=g*(e-t)+t;for(let F=0;F<=s;F++){const O=F/s,k=O*l+a,B=Math.sin(k),z=Math.cos(k);I.x=b*B,I.y=-g*n+p,I.z=b*z,d.push(I.x,I.y,I.z),x.set(B,L,z).normalize(),f.push(x.x,x.y,x.z),m.push(O,1-g),S.push(_++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<o;S++){const g=v[S][D],b=v[S+1][D],F=v[S+1][D+1],O=v[S][D+1];(t>0||S!==0)&&(u.push(g,b,O),P+=3),(e>0||S!==o-1)&&(u.push(b,F,O),P+=3)}c.addGroup(h,P,0),h+=P}function y(x){const I=_,P=new ue,L=new C;let D=0;const S=x===!0?t:e,g=x===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*g,0),f.push(0,g,0),m.push(.5,.5),_++;const b=_;for(let F=0;F<=s;F++){const k=F/s*l+a,B=Math.cos(k),z=Math.sin(k);L.x=S*z,L.y=p*g,L.z=S*B,d.push(L.x,L.y,L.z),f.push(0,g,0),P.x=B*.5+.5,P.y=z*.5*g+.5,m.push(P.x,P.y),_++}for(let F=0;F<s;F++){const O=I+F,k=b+F;x===!0?u.push(k,k+1,O):u.push(k+1,k,O),D+=3}c.addGroup(h,D,x===!0?1:2),h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fi extends fn{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new fi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new An(o,3)),this.setAttribute("normal",new An(o.slice(),3)),this.setAttribute("uv",new An(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const y=new C,x=new C,I=new C;for(let P=0;P<e.length;P+=3)m(e[P+0],y),m(e[P+1],x),m(e[P+2],I),l(y,x,I,w)}function l(w,y,x,I){const P=I+1,L=[];for(let D=0;D<=P;D++){L[D]=[];const S=w.clone().lerp(x,D/P),g=y.clone().lerp(x,D/P),b=P-D;for(let F=0;F<=b;F++)F===0&&D===P?L[D][F]=S:L[D][F]=S.clone().lerp(g,F/b)}for(let D=0;D<P;D++)for(let S=0;S<2*(P-D)-1;S++){const g=Math.floor(S/2);S%2===0?(f(L[D][g+1]),f(L[D+1][g]),f(L[D][g])):(f(L[D][g+1]),f(L[D+1][g+1]),f(L[D+1][g]))}}function c(w){const y=new C;for(let x=0;x<o.length;x+=3)y.x=o[x+0],y.y=o[x+1],y.z=o[x+2],y.normalize().multiplyScalar(w),o[x+0]=y.x,o[x+1]=y.y,o[x+2]=y.z}function u(){const w=new C;for(let y=0;y<o.length;y+=3){w.x=o[y+0],w.y=o[y+1],w.z=o[y+2];const x=p(w)/2/Math.PI+.5,I=h(w)/Math.PI+.5;r.push(x,1-I)}_(),d()}function d(){for(let w=0;w<r.length;w+=6){const y=r[w+0],x=r[w+2],I=r[w+4],P=Math.max(y,x,I),L=Math.min(y,x,I);P>.9&&L<.1&&(y<.2&&(r[w+0]+=1),x<.2&&(r[w+2]+=1),I<.2&&(r[w+4]+=1))}}function f(w){o.push(w.x,w.y,w.z)}function m(w,y){const x=w*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function _(){const w=new C,y=new C,x=new C,I=new C,P=new ue,L=new ue,D=new ue;for(let S=0,g=0;S<o.length;S+=9,g+=6){w.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),x.set(o[S+6],o[S+7],o[S+8]),P.set(r[g+0],r[g+1]),L.set(r[g+2],r[g+3]),D.set(r[g+4],r[g+5]),I.copy(w).add(y).add(x).divideScalar(3);const b=p(I);v(P,g+0,w,b),v(L,g+2,y,b),v(D,g+4,x,b)}}function v(w,y,x,I){I<0&&w.x===1&&(r[y]=w.x-1),x.x===0&&x.z===0&&(r[y]=I/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function h(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.vertices,t.indices,t.radius,t.details)}}class Ys extends ll{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ys(t.radius,t.detail)}}class no extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,f=e/l,m=[],_=[],v=[],p=[];for(let h=0;h<u;h++){const w=h*f-r;for(let y=0;y<c;y++){const x=y*d-o;_.push(x,-w,0),v.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){const y=w+c*h,x=w+c*(h+1),I=w+1+c*(h+1),P=w+1+c*h;m.push(y,x,P),m.push(x,I,P)}this.setIndex(m),this.setAttribute("position",new An(_,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new no(t.width,t.height,t.widthSegments,t.heightSegments)}}class yo extends $e{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],d=new C,f=new C,m=[],_=[],v=[],p=[];for(let h=0;h<=n;h++){const w=[],y=h/n;let x=0;h===0&&r===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){const P=I/e;d.x=-t*Math.cos(s+P*o)*Math.sin(r+y*a),d.y=t*Math.cos(r+y*a),d.z=t*Math.sin(s+P*o)*Math.sin(r+y*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),p.push(P+x,1-y),w.push(c++)}u.push(w)}for(let h=0;h<n;h++)for(let w=0;w<e;w++){const y=u[h][w+1],x=u[h][w],I=u[h+1][w],P=u[h+1][w+1];(h!==0||r>0)&&m.push(y,x,P),(h!==n-1||l<Math.PI)&&m.push(x,I,P)}this.setIndex(m),this.setAttribute("position",new An(_,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xe extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tu extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pd extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class md{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const gd=new md;class cl{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}cl.DEFAULT_MATERIAL_NAME="__DEFAULT";class _d extends cl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Hl.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=So("img");function l(){u(),Hl.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){u(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class vd extends cl{constructor(t){super(t)}load(t,e,n,s){const o=new Tn,r=new _d(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class eu extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xd extends eu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gr=new be,Wl=new C,Xl=new C;class Md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),Gr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gr extends qc{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Sd extends Md{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yl extends eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yd extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class wd extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const ql=new be;class bd{constructor(t,e,n=0,s=1/0){this.ray=new mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ql),this}intersectObject(t,e=!0,n=[]){return Ga(t,this,n,e),n.sort(Zl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Ga(t[s],this,n,e);return n.sort(Zl),n}}function Zl(i,t){return i.distance-t.distance}function Ga(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Ga(o[r],t,e,!0)}}class Ha{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=De(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ed extends fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function jl(i,t,e,n){const s=Td(n);switch(e){case Dc:return i*t;case Ic:return i*t;case Uc:return i*t*2;case Ja:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case Lc:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(i,8)*Math.max(t,8)/2;case _a:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ar:case Ua:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nc:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Td(i){switch(i){case _i:case Cc:return{byteLength:1,components:1};case xo:case Rc:case eo:return{byteLength:2,components:1};case Ka:case $a:return{byteLength:2,components:4};case $i:case ja:case yi:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Ad(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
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
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qd=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Cf=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Np=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,Yp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Jp=`#define STANDARD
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,em=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Cd,alphahash_pars_fragment:Rd,alphamap_fragment:Pd,alphamap_pars_fragment:Dd,alphatest_fragment:Ld,alphatest_pars_fragment:Id,aomap_fragment:Ud,aomap_pars_fragment:Fd,batching_pars_vertex:Nd,batching_vertex:Od,begin_vertex:Bd,beginnormal_vertex:zd,bsdfs:kd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:Yd,color_fragment:qd,color_pars_fragment:Zd,color_pars_vertex:jd,color_vertex:Kd,common:$d,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:tf,displacementmap_vertex:ef,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:of,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:lf,envmap_pars_fragment:cf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:hf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:_f,lights_lambert_fragment:vf,lights_lambert_pars_fragment:xf,lights_pars_begin:Mf,lights_toon_fragment:yf,lights_toon_pars_fragment:wf,lights_phong_fragment:bf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Tf,lights_physical_pars_fragment:Af,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:Pf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Lf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Uf,map_fragment:Ff,map_pars_fragment:Nf,map_particle_fragment:Of,map_particle_pars_fragment:Bf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:kf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:qf,normal_pars_fragment:Zf,normal_pars_vertex:jf,normal_vertex:Kf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:tp,iridescence_pars_fragment:ep,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:op,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:hp,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:vp,specularmap_pars_fragment:xp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:yp,transmission_pars_fragment:wp,uv_pars_fragment:bp,uv_pars_vertex:Ep,uv_vertex:Tp,worldpos_vertex:Ap,background_vert:Cp,background_frag:Rp,backgroundCube_vert:Pp,backgroundCube_frag:Dp,cube_vert:Lp,cube_frag:Ip,depth_vert:Up,depth_frag:Fp,distanceRGBA_vert:Np,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:Yp,meshmatcap_frag:qp,meshnormal_vert:Zp,meshnormal_frag:jp,meshphong_vert:Kp,meshphong_frag:$p,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:tm,meshtoon_frag:em,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:om,sprite_vert:rm,sprite_frag:am},Xt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Si={basic:{uniforms:Fn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Fn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Fn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Fn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Fn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Fn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Fn([Xt.points,Xt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Fn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Fn([Xt.common,Xt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Fn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Fn([Xt.sprite,Xt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Fn([Xt.common,Xt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Fn([Xt.lights,Xt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Si.physical={uniforms:Fn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};const qo={r:0,b:0,g:0},is=new Zn,lm=new be;function cm(i,t,e,n,s,o,r){const a=new mt(0);let l=o===!0?0:1,c,u,d=null,f=0,m=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const I=_(y);I===null?h(a,l):I&&I.isColor&&(h(I,1),x=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){const I=_(x);I&&(I.isCubeTexture||I.mapping===pr)?(u===void 0&&(u=new fe(new ge(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:to(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(x.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(is)),u.material.toneMapped=ke.getTransfer(I.colorSpace)!==We,(d!==I||f!==I.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new fe(new no(2,2),new Gn({name:"BackgroundMaterial",uniforms:to(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ke.getTransfer(I.colorSpace)!==We,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=I,f=I.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,x){y.getRGB(qo,Yc(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,x,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(a,l)},render:v,addToRenderList:p,dispose:w}}function um(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(g,b,F,O,k){let B=!1;const z=d(O,F,b);o!==z&&(o=z,c(o.object)),B=m(g,O,F,k),B&&_(g,O,F,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,x(g,b,F,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function u(g){return i.deleteVertexArray(g)}function d(g,b,F){const O=F.wireframe===!0;let k=n[g.id];k===void 0&&(k={},n[g.id]=k);let B=k[b.id];B===void 0&&(B={},k[b.id]=B);let z=B[O];return z===void 0&&(z=f(l()),B[O]=z),z}function f(g){const b=[],F=[],O=[];for(let k=0;k<e;k++)b[k]=0,F[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:F,attributeDivisors:O,object:g,attributes:{},index:null}}function m(g,b,F,O){const k=o.attributes,B=b.attributes;let z=0;const $=F.getAttributes();for(const N in $)if($[N].location>=0){const it=k[N];let at=B[N];if(at===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(at=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(at=g.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;z++}return o.attributesNum!==z||o.index!==O}function _(g,b,F,O){const k={},B=b.attributes;let z=0;const $=F.getAttributes();for(const N in $)if($[N].location>=0){let it=B[N];it===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(it=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(it=g.instanceColor));const at={};at.attribute=it,it&&it.data&&(at.data=it.data),k[N]=at,z++}o.attributes=k,o.attributesNum=z,o.index=O}function v(){const g=o.newAttributes;for(let b=0,F=g.length;b<F;b++)g[b]=0}function p(g){h(g,0)}function h(g,b){const F=o.newAttributes,O=o.enabledAttributes,k=o.attributeDivisors;F[g]=1,O[g]===0&&(i.enableVertexAttribArray(g),O[g]=1),k[g]!==b&&(i.vertexAttribDivisor(g,b),k[g]=b)}function w(){const g=o.newAttributes,b=o.enabledAttributes;for(let F=0,O=b.length;F<O;F++)b[F]!==g[F]&&(i.disableVertexAttribArray(F),b[F]=0)}function y(g,b,F,O,k,B,z){z===!0?i.vertexAttribIPointer(g,b,F,k,B):i.vertexAttribPointer(g,b,F,O,k,B)}function x(g,b,F,O){v();const k=O.attributes,B=F.getAttributes(),z=b.defaultAttributeValues;for(const $ in B){const N=B[$];if(N.location>=0){let j=k[$];if(j===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(j=g.instanceColor)),j!==void 0){const it=j.normalized,at=j.itemSize,vt=t.get(j);if(vt===void 0)continue;const Et=vt.buffer,X=vt.type,ft=vt.bytesPerElement,Tt=X===i.INT||X===i.UNSIGNED_INT||j.gpuType===ja;if(j.isInterleavedBufferAttribute){const _t=j.data,St=_t.stride,Ft=j.offset;if(_t.isInstancedInterleavedBuffer){for(let q=0;q<N.locationSize;q++)h(N.location+q,_t.meshPerAttribute);g.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let q=0;q<N.locationSize;q++)p(N.location+q);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let q=0;q<N.locationSize;q++)y(N.location+q,at/N.locationSize,X,it,St*ft,(Ft+at/N.locationSize*q)*ft,Tt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<N.locationSize;_t++)h(N.location+_t,j.meshPerAttribute);g.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<N.locationSize;_t++)p(N.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let _t=0;_t<N.locationSize;_t++)y(N.location+_t,at/N.locationSize,X,it,at*ft,at/N.locationSize*_t*ft,Tt)}}else if(z!==void 0){const it=z[$];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(N.location,it);break;case 3:i.vertexAttrib3fv(N.location,it);break;case 4:i.vertexAttrib4fv(N.location,it);break;default:i.vertexAttrib1fv(N.location,it)}}}}w()}function I(){D();for(const g in n){const b=n[g];for(const F in b){const O=b[F];for(const k in O)u(O[k].object),delete O[k];delete b[F]}delete n[g]}}function P(g){if(n[g.id]===void 0)return;const b=n[g.id];for(const F in b){const O=b[F];for(const k in O)u(O[k].object),delete O[k];delete b[F]}delete n[g.id]}function L(g){for(const b in n){const F=n[b];if(F[g.id]===void 0)continue;const O=F[g.id];for(const k in O)u(O[k].object),delete O[k];delete F[g.id]}}function D(){S(),r=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function hm(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];e.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)r(c[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let _=0;for(let v=0;v<d;v++)_+=u[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(L){return!(L!==si&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const D=L===eo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==_i&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==yi&&!D)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:I,maxSamples:P}}function fm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new qi,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||_===null||_.length===0||o&&!p)o?u(null):c();else{const w=o?0:n,y=w*4;let x=h.clippingState||null;l.value=x,x=u(_,f,y,m);for(let I=0;I!==y;++I)x[I]=e[I];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,_){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,_!==!0||p===null){const h=m+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,x=m;y!==v;++y,x+=4)r.copy(d[y]).applyMatrix4(w,a),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function pm(i){let t=new WeakMap;function e(r,a){return a===ua?r.mapping=js:a===ha&&(r.mapping=Ks),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ua||a===ha)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new rd(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Vs=4,Kl=[.125,.215,.35,.446,.526,.582],cs=20,Hr=new gr,$l=new mt;let Wr=null,Xr=0,Yr=0,qr=!1;const as=(1+Math.sqrt(5))/2,Us=1/as,Jl=[new C(-as,Us,0),new C(as,Us,0),new C(-Us,0,as),new C(Us,0,as),new C(0,as,-Us),new C(0,as,Us),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],mm=new C;class Ql{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=mm}=o;Wr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wr,Xr,Yr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wr=this._renderer.getRenderTarget(),Xr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:eo,format:si,colorSpace:Qs,depthBuffer:!1},s=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(o)),this._blurMaterial=_m(o,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s,o){const l=new ti(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor($l),d.toneMapping=Ki,d.autoClear=!1;const _=new ol({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),v=new fe(new ge,_);let p=!1;const h=t.background;h?h.isColor&&(_.color.copy(h),t.background=null,p=!0):(_.color.copy($l),p=!0);for(let w=0;w<6;w++){const y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[w],o.y,o.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[w],o.z)):(l.up.set(0,c[w],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[w]));const x=this._cubeSize;Zo(s,y*x,w>2?x:0,x,x),d.setRenderTarget(s),p&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===js||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new fe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Zo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Jl[(s-o-1)%Jl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new fe(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*cs-1),v=o/_,p=isFinite(o)?1+Math.floor(u*v):cs;p>cs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cs}`);const h=[];let w=0;for(let L=0;L<cs;++L){const D=L/v,S=Math.exp(-D*D/2);h.push(S),L===0?w+=S:L<p&&(w+=2*S)}for(let L=0;L<h.length;L++)h[L]=h[L]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-n;const x=this._sizeLods[s],I=3*x*(s>y-Vs?s-y+Vs:0),P=4*(this._cubeSize-x);Zo(e,I,P,3*x,2*x),l.setRenderTarget(e),l.render(d,Hr)}}function gm(i){const t=[],e=[],n=[];let s=i;const o=i-Vs+1+Kl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Vs?l=Kl[r-i+Vs-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,v=3,p=2,h=1,w=new Float32Array(v*_*m),y=new Float32Array(p*_*m),x=new Float32Array(h*_*m);for(let P=0;P<m;P++){const L=P%3*2/3-1,D=P>2?0:-1,S=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];w.set(S,v*_*P),y.set(f,p*_*P);const g=[P,P,P,P,P,P];x.set(g,h*_*P)}const I=new $e;I.setAttribute("position",new de(w,v)),I.setAttribute("uv",new de(y,p)),I.setAttribute("faceIndex",new de(x,h)),t.push(I),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _m(i,t,e){const n=new Float32Array(cs),s=new C(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ec(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function nc(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function vm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ua||l===ha,u=l===js||l===Ks;if(c||u){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ql(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Ql(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function xm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(t.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let v=0;if(m!==null){const w=m.array;v=m.version;for(let y=0,x=w.length;y<x;y+=3){const I=w[y+0],P=w[y+1],L=w[y+2];f.push(I,P,P,L,L,I)}}else if(_!==void 0){const w=_.array;v=_.version;for(let y=0,x=w.length/3-1;y<x;y+=3){const I=y+0,P=y+1,L=y+2;f.push(I,P,P,L,L,I)}}else return;const p=new(Vc(f)?Xc:Wc)(f,1);p.version=v;const h=o.get(d);h&&t.remove(h),o.set(d,p)}function u(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Sm(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,o,f*r,_),e.update(m,n,_))}function u(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];e.update(p,n,1)}function d(f,m,_,v){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/r,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,v,0,_);let h=0;for(let w=0;w<_;w++)h+=m[w]*v[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,t,e){const n=new WeakMap,s=new ln;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let g=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",g)};var m=g;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let I=a.attributes.position.count*x,P=1;I>t.maxTextureSize&&(P=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const L=new Float32Array(I*P*4*d),D=new Gc(L,I,P,d);D.type=yi,D.needsUpdate=!0;const S=x*4;for(let b=0;b<d;b++){const F=h[b],O=w[b],k=y[b],B=I*P*4*b;for(let z=0;z<F.count;z++){const $=z*S;_===!0&&(s.fromBufferAttribute(F,z),L[B+$+0]=s.x,L[B+$+1]=s.y,L[B+$+2]=s.z,L[B+$+3]=0),v===!0&&(s.fromBufferAttribute(O,z),L[B+$+4]=s.x,L[B+$+5]=s.y,L[B+$+6]=s.z,L[B+$+7]=0),p===!0&&(s.fromBufferAttribute(k,z),L[B+$+8]=s.x,L[B+$+9]=s.y,L[B+$+10]=s.z,L[B+$+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new ue(I,P)},n.set(a,f),a.addEventListener("dispose",g)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function bm(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const iu=new Tn,ic=new al(1,1),su=new Gc,ou=new Hh,ru=new Zc,sc=[],oc=[],rc=new Float32Array(16),ac=new Float32Array(9),lc=new Float32Array(4);function io(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=sc[s];if(o===void 0&&(o=new Float32Array(s),sc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _r(i,t){let e=oc[t];e===void 0&&(e=new Int32Array(t),oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;lc.set(n),i.uniformMatrix2fv(this.addr,!1,lc),vn(e,n)}}function Pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;ac.set(n),i.uniformMatrix3fv(this.addr,!1,ac),vn(e,n)}}function Dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;rc.set(n),i.uniformMatrix4fv(this.addr,!1,rc),vn(e,n)}}function Lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ic.compareFunction=kc,o=ic):o=iu,e.setTexture2D(t||o,s)}function Vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ou,s)}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ru,s)}function Hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function Wm(i){switch(i){case 5126:return Em;case 35664:return Tm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Fm;case 5125:return Nm;case 36294:return Om;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Xm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){const e=io(t,this.size,2);i.uniform2fv(this.addr,e)}function qm(i,t){const e=io(t,this.size,3);i.uniform3fv(this.addr,e)}function Zm(i,t){const e=io(t,this.size,4);i.uniform4fv(this.addr,e)}function jm(i,t){const e=io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){const e=io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $m(i,t){const e=io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jm(i,t){i.uniform1iv(this.addr,t)}function Qm(i,t){i.uniform2iv(this.addr,t)}function t0(i,t){i.uniform3iv(this.addr,t)}function e0(i,t){i.uniform4iv(this.addr,t)}function n0(i,t){i.uniform1uiv(this.addr,t)}function i0(i,t){i.uniform2uiv(this.addr,t)}function s0(i,t){i.uniform3uiv(this.addr,t)}function o0(i,t){i.uniform4uiv(this.addr,t)}function r0(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);_n(n,o)||(i.uniform1iv(this.addr,o),vn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||iu,o[r])}function a0(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);_n(n,o)||(i.uniform1iv(this.addr,o),vn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ou,o[r])}function l0(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);_n(n,o)||(i.uniform1iv(this.addr,o),vn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ru,o[r])}function c0(i,t,e){const n=this.cache,s=t.length,o=_r(e,s);_n(n,o)||(i.uniform1iv(this.addr,o),vn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||su,o[r])}function u0(i){switch(i){case 5126:return Xm;case 35664:return Ym;case 35665:return qm;case 35666:return Zm;case 35674:return jm;case 35675:return Km;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t0;case 35669:case 35673:return e0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}class h0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}}class d0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}}class f0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Zr=/(\w+)(\])?(\[|\.)?/g;function cc(i,t){i.seq.push(t),i.map[t.id]=t}function p0(i,t,e){const n=i.name,s=n.length;for(Zr.lastIndex=0;;){const o=Zr.exec(n),r=Zr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){cc(e,c===void 0?new h0(a,i,t):new d0(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new f0(a),cc(e,d)),e=d}}}class lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);p0(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const m0=37297;let g0=0;function _0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const hc=new Ae;function v0(i){ke._getMatrix(hc,ke.workingColorSpace,i);const t=`mat3( ${hc.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+_0(i.getShaderSource(t),r)}else return s}function x0(i,t){const e=v0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M0(i,t){let e;switch(t){case ih:e="Linear";break;case sh:e="Reinhard";break;case oh:e="Cineon";break;case Tc:e="ACESFilmic";break;case ah:e="AgX";break;case lh:e="Neutral";break;case rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jo=new C;function S0(){ke.getLuminanceCoefficients(jo);const i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function w0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function go(i){return i!==""}function fc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(i){return i.replace(E0,A0)}const T0=new Map;function A0(i,t){let e=Te[t];if(e===void 0){const n=T0.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(i){return i.replace(C0,R0)}function R0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function P0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Za?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function D0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Ks:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function L0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function I0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case eh:t="ENVMAP_BLENDING_MIX";break;case nh:t="ENVMAP_BLENDING_ADD";break}return t}function U0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=P0(e),c=D0(e),u=L0(e),d=I0(e),f=U0(e),m=y0(e),_=w0(o),v=s.createProgram();let p,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(go).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(go).join(`
`),h.length>0&&(h+=`
`)):(p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),h=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ki?M0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,x0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),r=Wa(r),r=fc(r,e),r=pc(r,e),a=Wa(a),a=fc(a,e),a=pc(a,e),r=mc(r),a=mc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=w+p+r,x=w+h+a,I=uc(s,s.VERTEX_SHADER,y),P=uc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,I),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(b){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(I).trim(),k=s.getShaderInfoLog(P).trim();let B=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,P);else{const $=dc(s,I,"vertex"),N=dc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+$+`
`+N)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(z=!1);z&&(b.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:k,prefix:h}})}s.deleteShader(I),s.deleteShader(P),D=new lr(s,v),S=b0(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,m0)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}let N0=0;class O0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new B0(t),e.set(t,n)),n}}class B0{constructor(t){this.id=N0++,this.code=t,this.usedTimes=0}}function z0(i,t,e,n,s,o,r){const a=new sl,l=new O0,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,g,b,F,O){const k=F.fog,B=O.geometry,z=S.isMeshStandardMaterial?F.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),N=$&&$.mapping===pr?$.image.height:null,j=_[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const it=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=it!==void 0?it.length:0;let vt=0;B.morphAttributes.position!==void 0&&(vt=1),B.morphAttributes.normal!==void 0&&(vt=2),B.morphAttributes.color!==void 0&&(vt=3);let Et,X,ft,Tt;if(j){const le=Si[j];Et=le.vertexShader,X=le.fragmentShader}else Et=S.vertexShader,X=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),Tt=l.getFragmentShaderID(S);const _t=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,q=O.isBatchedMesh===!0,Nt=!!S.map,Ot=!!S.matcap,It=!!$,A=!!S.aoMap,Dt=!!S.lightMap,dt=!!S.bumpMap,Ut=!!S.normalMap,yt=!!S.displacementMap,Vt=!!S.emissiveMap,xt=!!S.metalnessMap,R=!!S.roughnessMap,M=S.anisotropy>0,H=S.clearcoat>0,ot=S.dispersion>0,V=S.iridescence>0,W=S.sheen>0,lt=S.transmission>0,rt=M&&!!S.anisotropyMap,pt=H&&!!S.clearcoatMap,Mt=H&&!!S.clearcoatNormalMap,tt=H&&!!S.clearcoatRoughnessMap,ut=V&&!!S.iridescenceMap,Ht=V&&!!S.iridescenceThicknessMap,zt=W&&!!S.sheenColorMap,kt=W&&!!S.sheenRoughnessMap,ae=!!S.specularMap,ie=!!S.specularColorMap,Me=!!S.specularIntensityMap,G=lt&&!!S.transmissionMap,Pt=lt&&!!S.thicknessMap,J=!!S.gradientMap,ct=!!S.alphaMap,wt=S.alphaTest>0,Bt=!!S.alphaHash,Jt=!!S.extensions;let ce=Ki;S.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ce=i.toneMapping);const _e={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:X,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:q,batchingColor:q&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Qs,alphaToCoverage:!!S.alphaToCoverage,map:Nt,matcap:Ot,envMap:It,envMapMode:It&&$.mapping,envMapCubeUVHeight:N,aoMap:A,lightMap:Dt,bumpMap:dt,normalMap:Ut,displacementMap:f&&yt,emissiveMap:Vt,normalMapObjectSpace:Ut&&S.normalMapType===zc,normalMapTangentSpace:Ut&&S.normalMapType===Bc,metalnessMap:xt,roughnessMap:R,anisotropy:M,anisotropyMap:rt,clearcoat:H,clearcoatMap:pt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:tt,dispersion:ot,iridescence:V,iridescenceMap:ut,iridescenceThicknessMap:Ht,sheen:W,sheenColorMap:zt,sheenRoughnessMap:kt,specularMap:ae,specularColorMap:ie,specularIntensityMap:Me,transmission:lt,transmissionMap:G,thicknessMap:Pt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Hs&&S.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:Bt,combine:S.combine,mapUv:Nt&&v(S.map.channel),aoMapUv:A&&v(S.aoMap.channel),lightMapUv:Dt&&v(S.lightMap.channel),bumpMapUv:dt&&v(S.bumpMap.channel),normalMapUv:Ut&&v(S.normalMap.channel),displacementMapUv:yt&&v(S.displacementMap.channel),emissiveMapUv:Vt&&v(S.emissiveMap.channel),metalnessMapUv:xt&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:rt&&v(S.anisotropyMap.channel),clearcoatMapUv:pt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(S.sheenRoughnessMap.channel),specularMapUv:ae&&v(S.specularMap.channel),specularColorMapUv:ie&&v(S.specularColorMap.channel),specularIntensityMapUv:Me&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:Pt&&v(S.thicknessMap.channel),alphaMapUv:ct&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ut||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Nt||ct),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:vt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Nt&&S.map.isVideoTexture===!0&&ke.getTransfer(S.map.colorSpace)===We,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&ke.getTransfer(S.emissiveMap.colorSpace)===We,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pi,flipSided:S.side===On,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&S.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function h(S){const g=[];if(S.shaderID?g.push(S.shaderID):(g.push(S.customVertexShaderID),g.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)g.push(b),g.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(w(g,S),y(g,S),g.push(i.outputColorSpace)),g.push(S.customProgramCacheKey),g.join()}function w(S,g){S.push(g.precision),S.push(g.outputColorSpace),S.push(g.envMapMode),S.push(g.envMapCubeUVHeight),S.push(g.mapUv),S.push(g.alphaMapUv),S.push(g.lightMapUv),S.push(g.aoMapUv),S.push(g.bumpMapUv),S.push(g.normalMapUv),S.push(g.displacementMapUv),S.push(g.emissiveMapUv),S.push(g.metalnessMapUv),S.push(g.roughnessMapUv),S.push(g.anisotropyMapUv),S.push(g.clearcoatMapUv),S.push(g.clearcoatNormalMapUv),S.push(g.clearcoatRoughnessMapUv),S.push(g.iridescenceMapUv),S.push(g.iridescenceThicknessMapUv),S.push(g.sheenColorMapUv),S.push(g.sheenRoughnessMapUv),S.push(g.specularMapUv),S.push(g.specularColorMapUv),S.push(g.specularIntensityMapUv),S.push(g.transmissionMapUv),S.push(g.thicknessMapUv),S.push(g.combine),S.push(g.fogExp2),S.push(g.sizeAttenuation),S.push(g.morphTargetsCount),S.push(g.morphAttributeCount),S.push(g.numDirLights),S.push(g.numPointLights),S.push(g.numSpotLights),S.push(g.numSpotLightMaps),S.push(g.numHemiLights),S.push(g.numRectAreaLights),S.push(g.numDirLightShadows),S.push(g.numPointLightShadows),S.push(g.numSpotLightShadows),S.push(g.numSpotLightShadowsWithMaps),S.push(g.numLightProbes),S.push(g.shadowMapType),S.push(g.toneMapping),S.push(g.numClippingPlanes),S.push(g.numClipIntersection),S.push(g.depthPacking)}function y(S,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const g=_[S.type];let b;if(g){const F=Si[g];b=nd.clone(F.uniforms)}else b=S.uniforms;return b}function I(S,g){let b;for(let F=0,O=u.length;F<O;F++){const k=u[F];if(k.cacheKey===g){b=k,++b.usedTimes;break}}return b===void 0&&(b=new F0(i,g,S,o),u.push(b)),b}function P(S){if(--S.usedTimes===0){const g=u.indexOf(S);u[g]=u[u.length-1],u.pop(),S.destroy()}}function L(S){l.remove(S)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:I,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:D}}function k0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function V0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,m,_,v,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:v,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=v,h.group=p),t++,h}function a(d,f,m,_,v,p){const h=r(d,f,m,_,v,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(d,f,m,_,v,p){const h=r(d,f,m,_,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,f){e.length>1&&e.sort(d||V0),n.length>1&&n.sort(f||_c),s.length>1&&s.sort(f||_c)}function u(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:u,sort:c}}function G0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new vc,i.set(n,[r])):s>=o.length?(r=new vc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function H0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new mt};break;case"SpotLight":e={position:new C,direction:new C,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function W0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let X0=0;function Y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q0(i){const t=new H0,e=W0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,o=new be,r=new be;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,_=0,v=0,p=0,h=0,w=0,y=0,x=0,I=0,P=0,L=0;c.sort(Y0);for(let S=0,g=c.length;S<g;S++){const b=c[S],F=b.color,O=b.intensity,k=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=F.r*O,d+=F.g*O,f+=F.b*O;else if(b.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(b.sh.coefficients[z],O);L++}else if(b.isDirectionalLight){const z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const $=b.shadow,N=e.get(b);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=b.shadow.matrix,w++}n.directional[m]=z,m++}else if(b.isSpotLight){const z=t.get(b);z.position.setFromMatrixPosition(b.matrixWorld),z.color.copy(F).multiplyScalar(O),z.distance=k,z.coneCos=Math.cos(b.angle),z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),z.decay=b.decay,n.spot[v]=z;const $=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,$.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[v]=$.matrix,b.castShadow){const N=e.get(b);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=B,x++}v++}else if(b.isRectAreaLight){const z=t.get(b);z.color.copy(F).multiplyScalar(O),z.halfWidth.set(b.width*.5,0,0),z.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=z,p++}else if(b.isPointLight){const z=t.get(b);if(z.color.copy(b.color).multiplyScalar(b.intensity),z.distance=b.distance,z.decay=b.decay,b.castShadow){const $=b.shadow,N=e.get(b);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,N.shadowCameraNear=$.camera.near,N.shadowCameraFar=$.camera.far,n.pointShadow[_]=N,n.pointShadowMap[_]=B,n.pointShadowMatrix[_]=b.shadow.matrix,y++}n.point[_]=z,_++}else if(b.isHemisphereLight){const z=t.get(b);z.skyColor.copy(b.color).multiplyScalar(O),z.groundColor.copy(b.groundColor).multiplyScalar(O),n.hemi[h]=z,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==m||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==w||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==I||D.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,D.directionalLength=m,D.pointLength=_,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=w,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=I,D.numLightProbes=L,n.version=X0++)}function l(c,u){let d=0,f=0,m=0,_=0,v=0;const p=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const y=c[h];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),r.identity(),o.copy(y.matrixWorld),o.premultiply(p),r.extractRotation(o),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function xc(i){const t=new q0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Z0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new xc(i),t.set(s,[a])):o>=r.length?(a=new xc(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`;function $0(i,t,e){let n=new Xs;const s=new ue,o=new ue,r=new ln,a=new tu({depthPacking:Oc}),l=new pd,c={},u=e.maxTextureSize,d={[wi]:On,[On]:wi,[pi]:pi},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:j0,fragmentShader:K0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new $e;_.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new fe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let h=this.type;this.render=function(P,L,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const S=i.getRenderTarget(),g=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ji),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=h!==Ii&&this.type===Ii,k=h===Ii&&this.type!==Ii;for(let B=0,z=P.length;B<z;B++){const $=P[B],N=$.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const j=N.getFrameExtents();if(s.multiply(j),o.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/j.x),s.x=o.x*j.x,N.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/j.y),s.y=o.y*j.y,N.mapSize.y=o.y)),N.map===null||O===!0||k===!0){const at=this.type!==Ii?{minFilter:En,magFilter:En}:{};N.map!==null&&N.map.dispose(),N.map=new Bi(s.x,s.y,at),N.map.texture.name=$.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const it=N.getViewportCount();for(let at=0;at<it;at++){const vt=N.getViewport(at);r.set(o.x*vt.x,o.y*vt.y,o.x*vt.z,o.y*vt.w),F.viewport(r),N.updateMatrices($,at),n=N.getFrustum(),x(L,D,N.camera,$,this.type)}N.isPointLightShadow!==!0&&this.type===Ii&&w(N,D),N.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,g,b)};function w(P,L){const D=t.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,D,f,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,D,m,v,null)}function y(P,L,D,S){let g=null;const b=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(b!==void 0)g=b;else if(g=D.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const F=g.uuid,O=L.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let B=k[O];B===void 0&&(B=g.clone(),k[O]=B,L.addEventListener("dispose",I)),g=B}if(g.visible=L.visible,g.wireframe=L.wireframe,S===Ii?g.side=L.shadowSide!==null?L.shadowSide:L.side:g.side=L.shadowSide!==null?L.shadowSide:d[L.side],g.alphaMap=L.alphaMap,g.alphaTest=L.alphaTest,g.map=L.map,g.clipShadows=L.clipShadows,g.clippingPlanes=L.clippingPlanes,g.clipIntersection=L.clipIntersection,g.displacementMap=L.displacementMap,g.displacementScale=L.displacementScale,g.displacementBias=L.displacementBias,g.wireframeLinewidth=L.wireframeLinewidth,g.linewidth=L.linewidth,D.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const F=i.properties.get(g);F.light=D}return g}function x(P,L,D,S,g){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&g===Ii)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const O=t.update(P),k=P.material;if(Array.isArray(k)){const B=O.groups;for(let z=0,$=B.length;z<$;z++){const N=B[z],j=k[N.materialIndex];if(j&&j.visible){const it=y(P,j,S,g);P.onBeforeShadow(i,P,L,D,O,it,N),i.renderBufferDirect(D,null,O,it,P,N),P.onAfterShadow(i,P,L,D,O,it,N)}}}else if(k.visible){const B=y(P,k,S,g);P.onBeforeShadow(i,P,L,D,O,B,null),i.renderBufferDirect(D,null,O,B,P,null),P.onAfterShadow(i,P,L,D,O,B,null)}}const F=P.children;for(let O=0,k=F.length;O<k;O++)x(F[O],L,D,S,g)}function I(P){P.target.removeEventListener("dispose",I);for(const D in c){const S=c[D],g=P.target.uuid;g in S&&(S[g].dispose(),delete S[g])}}}const J0={[ia]:sa,[oa]:la,[ra]:ca,[Zs]:aa,[sa]:ia,[la]:oa,[ca]:ra,[aa]:Zs};function Q0(i,t){function e(){let G=!1;const Pt=new ln;let J=null;const ct=new ln(0,0,0,0);return{setMask:function(wt){J!==wt&&!G&&(i.colorMask(wt,wt,wt,wt),J=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Bt,Jt,ce,_e){_e===!0&&(wt*=ce,Bt*=ce,Jt*=ce),Pt.set(wt,Bt,Jt,ce),ct.equals(Pt)===!1&&(i.clearColor(wt,Bt,Jt,ce),ct.copy(Pt))},reset:function(){G=!1,J=null,ct.set(-1,0,0,0)}}}function n(){let G=!1,Pt=!1,J=null,ct=null,wt=null;return{setReversed:function(Bt){if(Pt!==Bt){const Jt=t.get("EXT_clip_control");Pt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const ce=wt;wt=null,this.setClear(ce)}Pt=Bt},getReversed:function(){return Pt},setTest:function(Bt){Bt?_t(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(Bt){J!==Bt&&!G&&(i.depthMask(Bt),J=Bt)},setFunc:function(Bt){if(Pt&&(Bt=J0[Bt]),ct!==Bt){switch(Bt){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Bt}},setLocked:function(Bt){G=Bt},setClear:function(Bt){wt!==Bt&&(Pt&&(Bt=1-Bt),i.clearDepth(Bt),wt=Bt)},reset:function(){G=!1,J=null,ct=null,wt=null,Pt=!1}}}function s(){let G=!1,Pt=null,J=null,ct=null,wt=null,Bt=null,Jt=null,ce=null,_e=null;return{setTest:function(le){G||(le?_t(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(le){Pt!==le&&!G&&(i.stencilMask(le),Pt=le)},setFunc:function(le,Pe,Ce){(J!==le||ct!==Pe||wt!==Ce)&&(i.stencilFunc(le,Pe,Ce),J=le,ct=Pe,wt=Ce)},setOp:function(le,Pe,Ce){(Bt!==le||Jt!==Pe||ce!==Ce)&&(i.stencilOp(le,Pe,Ce),Bt=le,Jt=Pe,ce=Ce)},setLocked:function(le){G=le},setClear:function(le){_e!==le&&(i.clearStencil(le),_e=le)},reset:function(){G=!1,Pt=null,J=null,ct=null,wt=null,Bt=null,Jt=null,ce=null,_e=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],_=null,v=!1,p=null,h=null,w=null,y=null,x=null,I=null,P=null,L=new mt(0,0,0),D=0,S=!1,g=null,b=null,F=null,O=null,k=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=$>=1):N.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=$>=2);let j=null,it={};const at=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Et=new ln().fromArray(at),X=new ln().fromArray(vt);function ft(G,Pt,J,ct){const wt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(G,Bt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<J;Jt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Bt}const Tt={};Tt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_t(i.DEPTH_TEST),r.setFunc(Zs),dt(!1),Ut(fl),_t(i.CULL_FACE),A(ji);function _t(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function St(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Ft(G,Pt){return d[G]!==Pt?(i.bindFramebuffer(G,Pt),d[G]=Pt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Pt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function q(G,Pt){let J=m,ct=!1;if(G){J=f.get(Pt),J===void 0&&(J=[],f.set(Pt,J));const wt=G.textures;if(J.length!==wt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Jt=wt.length;Bt<Jt;Bt++)J[Bt]=i.COLOR_ATTACHMENT0+Bt;J.length=wt.length,ct=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ct=!0);ct&&i.drawBuffers(J)}function Nt(G){return _!==G?(i.useProgram(G),_=G,!0):!1}const Ot={[ls]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Ot[ku]=i.MIN,Ot[Vu]=i.MAX;const It={[Gu]:i.ZERO,[Hu]:i.ONE,[Wu]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[th]:i.ONE_MINUS_CONSTANT_ALPHA};function A(G,Pt,J,ct,wt,Bt,Jt,ce,_e,le){if(G===ji){v===!0&&(St(i.BLEND),v=!1);return}if(v===!1&&(_t(i.BLEND),v=!0),G!==Ou){if(G!==p||le!==S){if((h!==ls||x!==ls)&&(i.blendEquation(i.FUNC_ADD),h=ls,x=ls),le)switch(G){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}w=null,y=null,I=null,P=null,L.set(0,0,0),D=0,p=G,S=le}return}wt=wt||Pt,Bt=Bt||J,Jt=Jt||ct,(Pt!==h||wt!==x)&&(i.blendEquationSeparate(Ot[Pt],Ot[wt]),h=Pt,x=wt),(J!==w||ct!==y||Bt!==I||Jt!==P)&&(i.blendFuncSeparate(It[J],It[ct],It[Bt],It[Jt]),w=J,y=ct,I=Bt,P=Jt),(ce.equals(L)===!1||_e!==D)&&(i.blendColor(ce.r,ce.g,ce.b,_e),L.copy(ce),D=_e),p=G,S=!1}function Dt(G,Pt){G.side===pi?St(i.CULL_FACE):_t(i.CULL_FACE);let J=G.side===On;Pt&&(J=!J),dt(J),G.blending===Hs&&G.transparent===!1?A(ji):A(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),o.setMask(G.colorWrite);const ct=G.stencilWrite;a.setTest(ct),ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(G){g!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),g=G)}function Ut(G){G!==Fu?(_t(i.CULL_FACE),G!==b&&(G===fl?i.cullFace(i.BACK):G===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),b=G}function yt(G){G!==F&&(z&&i.lineWidth(G),F=G)}function Vt(G,Pt,J){G?(_t(i.POLYGON_OFFSET_FILL),(O!==Pt||k!==J)&&(i.polygonOffset(Pt,J),O=Pt,k=J)):St(i.POLYGON_OFFSET_FILL)}function xt(G){G?_t(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function R(G){G===void 0&&(G=i.TEXTURE0+B-1),j!==G&&(i.activeTexture(G),j=G)}function M(G,Pt,J){J===void 0&&(j===null?J=i.TEXTURE0+B-1:J=j);let ct=it[J];ct===void 0&&(ct={type:void 0,texture:void 0},it[J]=ct),(ct.type!==G||ct.texture!==Pt)&&(j!==J&&(i.activeTexture(J),j=J),i.bindTexture(G,Pt||Tt[G]),ct.type=G,ct.texture=Pt)}function H(){const G=it[j];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(G){Et.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Et.copy(G))}function kt(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function ae(G,Pt){let J=c.get(Pt);J===void 0&&(J=new WeakMap,c.set(Pt,J));let ct=J.get(G);ct===void 0&&(ct=i.getUniformBlockIndex(Pt,G.name),J.set(G,ct))}function ie(G,Pt){const ct=c.get(Pt).get(G);l.get(Pt)!==ct&&(i.uniformBlockBinding(Pt,ct,G.__bindingPointIndex),l.set(Pt,ct))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,it={},d={},f=new WeakMap,m=[],_=null,v=!1,p=null,h=null,w=null,y=null,x=null,I=null,P=null,L=new mt(0,0,0),D=0,S=!1,g=null,b=null,F=null,O=null,k=null,Et.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:_t,disable:St,bindFramebuffer:Ft,drawBuffers:q,useProgram:Nt,setBlending:A,setMaterial:Dt,setFlipSided:dt,setCullFace:Ut,setLineWidth:yt,setPolygonOffset:Vt,setScissorTest:xt,activeTexture:R,bindTexture:M,unbindTexture:H,compressedTexImage2D:ot,compressedTexImage3D:V,texImage2D:ut,texImage3D:Ht,updateUBOMapping:ae,uniformBlockBinding:ie,texStorage2D:Mt,texStorage3D:tt,texSubImage2D:W,texSubImage3D:lt,compressedTexSubImage2D:rt,compressedTexSubImage3D:pt,scissor:zt,viewport:kt,reset:Me}}function tg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,M){return m?new OffscreenCanvas(R,M):So("canvas")}function v(R,M,H){let ot=1;const V=xt(R);if((V.width>H||V.height>H)&&(ot=H/Math.max(V.width,V.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const W=Math.floor(ot*V.width),lt=Math.floor(ot*V.height);d===void 0&&(d=_(W,lt));const rt=M?_(W,lt):d;return rt.width=W,rt.height=lt,rt.getContext("2d").drawImage(R,0,0,W,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+W+"x"+lt+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),R;return R}function p(R){return R.generateMipmaps}function h(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,H,ot,V=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=M;if(M===i.RED&&(H===i.FLOAT&&(W=i.R32F),H===i.HALF_FLOAT&&(W=i.R16F),H===i.UNSIGNED_BYTE&&(W=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.R8UI),H===i.UNSIGNED_SHORT&&(W=i.R16UI),H===i.UNSIGNED_INT&&(W=i.R32UI),H===i.BYTE&&(W=i.R8I),H===i.SHORT&&(W=i.R16I),H===i.INT&&(W=i.R32I)),M===i.RG&&(H===i.FLOAT&&(W=i.RG32F),H===i.HALF_FLOAT&&(W=i.RG16F),H===i.UNSIGNED_BYTE&&(W=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RG8UI),H===i.UNSIGNED_SHORT&&(W=i.RG16UI),H===i.UNSIGNED_INT&&(W=i.RG32UI),H===i.BYTE&&(W=i.RG8I),H===i.SHORT&&(W=i.RG16I),H===i.INT&&(W=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGB8UI),H===i.UNSIGNED_SHORT&&(W=i.RGB16UI),H===i.UNSIGNED_INT&&(W=i.RGB32UI),H===i.BYTE&&(W=i.RGB8I),H===i.SHORT&&(W=i.RGB16I),H===i.INT&&(W=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),H===i.UNSIGNED_INT&&(W=i.RGBA32UI),H===i.BYTE&&(W=i.RGBA8I),H===i.SHORT&&(W=i.RGBA16I),H===i.INT&&(W=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),M===i.RGBA){const lt=V?hr:ke.getTransfer(ot);H===i.FLOAT&&(W=i.RGBA32F),H===i.HALF_FLOAT&&(W=i.RGBA16F),H===i.UNSIGNED_BYTE&&(W=lt===We?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(R,M){let H;return R?M===null||M===$i||M===$s?H=i.DEPTH24_STENCIL8:M===yi?H=i.DEPTH32F_STENCIL8:M===xo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===$s?H=i.DEPTH_COMPONENT24:M===yi?H=i.DEPTH_COMPONENT32F:M===xo&&(H=i.DEPTH_COMPONENT16),H}function I(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==ii?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){const M=R.target;M.removeEventListener("dispose",P),D(M),M.isVideoTexture&&u.delete(M)}function L(R){const M=R.target;M.removeEventListener("dispose",L),g(M)}function D(R){const M=n.get(R);if(M.__webglInit===void 0)return;const H=R.source,ot=f.get(H);if(ot){const V=ot[M.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(R),Object.keys(ot).length===0&&f.delete(H)}n.remove(R)}function S(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const H=R.source,ot=f.get(H);delete ot[M.__cacheKey],r.memory.textures--}function g(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(M.__webglFramebuffer[ot]))for(let V=0;V<M.__webglFramebuffer[ot].length;V++)i.deleteFramebuffer(M.__webglFramebuffer[ot][V]);else i.deleteFramebuffer(M.__webglFramebuffer[ot]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ot])}else{if(Array.isArray(M.__webglFramebuffer))for(let ot=0;ot<M.__webglFramebuffer.length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[ot]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ot=0;ot<M.__webglColorRenderbuffer.length;ot++)M.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ot]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=R.textures;for(let ot=0,V=H.length;ot<V;ot++){const W=n.get(H[ot]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(H[ot])}n.remove(R)}let b=0;function F(){b=0}function O(){const R=b;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),b+=1,R}function k(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function B(R,M){const H=n.get(R);if(R.isVideoTexture&&yt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const ot=R.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,R,M);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function z(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){X(H,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function $(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){X(H,R,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function N(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){ft(H,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const j={[us]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},it={[En]:i.NEAREST,[ch]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},at={[hh]:i.NEVER,[_h]:i.ALWAYS,[dh]:i.LESS,[kc]:i.LEQUAL,[fh]:i.EQUAL,[gh]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function vt(R,M){if(M.type===yi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ii||M.magFilter===xr||M.magFilter===wo||M.magFilter===hs||M.minFilter===ii||M.minFilter===xr||M.minFilter===wo||M.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,j[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,it[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,it[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==wo&&M.minFilter!==hs||M.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Et(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P));const ot=M.source;let V=f.get(ot);V===void 0&&(V={},f.set(ot,V));const W=k(M);if(W!==R.__cacheKey){V[W]===void 0&&(V[W]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),V[W].usedTimes++;const lt=V[R.__cacheKey];lt!==void 0&&(V[R.__cacheKey].usedTimes--,lt.usedTimes===0&&S(M)),R.__cacheKey=W,R.__webglTexture=V[W].texture}return H}function X(R,M,H){let ot=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=i.TEXTURE_3D);const V=Et(R,M),W=M.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+H);const lt=n.get(W);if(W.version!==lt.__version||V===!0){e.activeTexture(i.TEXTURE0+H);const rt=ke.getPrimaries(ke.workingColorSpace),pt=M.colorSpace===mi?null:ke.getPrimaries(M.colorSpace),Mt=M.colorSpace===mi||rt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let tt=v(M.image,!1,s.maxTextureSize);tt=Vt(M,tt);const ut=o.convert(M.format,M.colorSpace),Ht=o.convert(M.type);let zt=y(M.internalFormat,ut,Ht,M.colorSpace,M.isVideoTexture);vt(ot,M);let kt;const ae=M.mipmaps,ie=M.isVideoTexture!==!0,Me=lt.__version===void 0||V===!0,G=W.dataReady,Pt=I(M,tt);if(M.isDepthTexture)zt=x(M.format===Js,M.type),Me&&(ie?e.texStorage2D(i.TEXTURE_2D,1,zt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,zt,tt.width,tt.height,0,ut,Ht,null));else if(M.isDataTexture)if(ae.length>0){ie&&Me&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,ae[0].width,ae[0].height);for(let J=0,ct=ae.length;J<ct;J++)kt=ae[J],ie?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,kt.width,kt.height,ut,Ht,kt.data):e.texImage2D(i.TEXTURE_2D,J,zt,kt.width,kt.height,0,ut,Ht,kt.data);M.generateMipmaps=!1}else ie?(Me&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,tt.width,tt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ut,Ht,tt.data)):e.texImage2D(i.TEXTURE_2D,0,zt,tt.width,tt.height,0,ut,Ht,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,zt,ae[0].width,ae[0].height,tt.depth);for(let J=0,ct=ae.length;J<ct;J++)if(kt=ae[J],M.format!==si)if(ut!==null)if(ie){if(G)if(M.layerUpdates.size>0){const wt=jl(kt.width,kt.height,M.format,M.type);for(const Bt of M.layerUpdates){const Jt=kt.data.subarray(Bt*wt/kt.data.BYTES_PER_ELEMENT,(Bt+1)*wt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Bt,kt.width,kt.height,1,ut,Jt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,kt.width,kt.height,tt.depth,ut,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,zt,kt.width,kt.height,tt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,kt.width,kt.height,tt.depth,ut,Ht,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,zt,kt.width,kt.height,tt.depth,0,ut,Ht,kt.data)}else{ie&&Me&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,ae[0].width,ae[0].height);for(let J=0,ct=ae.length;J<ct;J++)kt=ae[J],M.format!==si?ut!==null?ie?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,kt.width,kt.height,ut,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,zt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,kt.width,kt.height,ut,Ht,kt.data):e.texImage2D(i.TEXTURE_2D,J,zt,kt.width,kt.height,0,ut,Ht,kt.data)}else if(M.isDataArrayTexture)if(ie){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,zt,tt.width,tt.height,tt.depth),G)if(M.layerUpdates.size>0){const J=jl(tt.width,tt.height,M.format,M.type);for(const ct of M.layerUpdates){const wt=tt.data.subarray(ct*J/tt.data.BYTES_PER_ELEMENT,(ct+1)*J/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,tt.width,tt.height,1,ut,Ht,wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ht,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,tt.width,tt.height,tt.depth,0,ut,Ht,tt.data);else if(M.isData3DTexture)ie?(Me&&e.texStorage3D(i.TEXTURE_3D,Pt,zt,tt.width,tt.height,tt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ht,tt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,tt.width,tt.height,tt.depth,0,ut,Ht,tt.data);else if(M.isFramebufferTexture){if(Me)if(ie)e.texStorage2D(i.TEXTURE_2D,Pt,zt,tt.width,tt.height);else{let J=tt.width,ct=tt.height;for(let wt=0;wt<Pt;wt++)e.texImage2D(i.TEXTURE_2D,wt,zt,J,ct,0,ut,Ht,null),J>>=1,ct>>=1}}else if(ae.length>0){if(ie&&Me){const J=xt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Pt,zt,J.width,J.height)}for(let J=0,ct=ae.length;J<ct;J++)kt=ae[J],ie?G&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ut,Ht,kt):e.texImage2D(i.TEXTURE_2D,J,zt,ut,Ht,kt);M.generateMipmaps=!1}else if(ie){if(Me){const J=xt(tt);e.texStorage2D(i.TEXTURE_2D,Pt,zt,J.width,J.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ht,tt)}else e.texImage2D(i.TEXTURE_2D,0,zt,ut,Ht,tt);p(M)&&h(ot),lt.__version=W.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ft(R,M,H){if(M.image.length!==6)return;const ot=Et(R,M),V=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const W=n.get(V);if(V.version!==W.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);const lt=ke.getPrimaries(ke.workingColorSpace),rt=M.colorSpace===mi?null:ke.getPrimaries(M.colorSpace),pt=M.colorSpace===mi||lt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Mt=M.isCompressedTexture||M.image[0].isCompressedTexture,tt=M.image[0]&&M.image[0].isDataTexture,ut=[];for(let ct=0;ct<6;ct++)!Mt&&!tt?ut[ct]=v(M.image[ct],!0,s.maxCubemapSize):ut[ct]=tt?M.image[ct].image:M.image[ct],ut[ct]=Vt(M,ut[ct]);const Ht=ut[0],zt=o.convert(M.format,M.colorSpace),kt=o.convert(M.type),ae=y(M.internalFormat,zt,kt,M.colorSpace),ie=M.isVideoTexture!==!0,Me=W.__version===void 0||ot===!0,G=V.dataReady;let Pt=I(M,Ht);vt(i.TEXTURE_CUBE_MAP,M);let J;if(Mt){ie&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ae,Ht.width,Ht.height);for(let ct=0;ct<6;ct++){J=ut[ct].mipmaps;for(let wt=0;wt<J.length;wt++){const Bt=J[wt];M.format!==si?zt!==null?ie?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,Bt.width,Bt.height,zt,Bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,ae,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,Bt.width,Bt.height,zt,kt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,ae,Bt.width,Bt.height,0,zt,kt,Bt.data)}}}else{if(J=M.mipmaps,ie&&Me){J.length>0&&Pt++;const ct=xt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,ae,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(tt){ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ut[ct].width,ut[ct].height,zt,kt,ut[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ae,ut[ct].width,ut[ct].height,0,zt,kt,ut[ct].data);for(let wt=0;wt<J.length;wt++){const Jt=J[wt].image[ct].image;ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,Jt.width,Jt.height,zt,kt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,ae,Jt.width,Jt.height,0,zt,kt,Jt.data)}}else{ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt,kt,ut[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ae,zt,kt,ut[ct]);for(let wt=0;wt<J.length;wt++){const Bt=J[wt];ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,zt,kt,Bt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,ae,zt,kt,Bt.image[ct])}}}p(M)&&h(i.TEXTURE_CUBE_MAP),W.__version=V.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Tt(R,M,H,ot,V,W){const lt=o.convert(H.format,H.colorSpace),rt=o.convert(H.type),pt=y(H.internalFormat,lt,rt,H.colorSpace),Mt=n.get(M),tt=n.get(H);if(tt.__renderTarget=M,!Mt.__hasExternalTextures){const ut=Math.max(1,M.width>>W),Ht=Math.max(1,M.height>>W);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,W,pt,ut,Ht,M.depth,0,lt,rt,null):e.texImage2D(V,W,pt,ut,Ht,0,lt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,V,tt.__webglTexture,0,dt(M)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,V,tt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(R,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const ot=M.depthTexture,V=ot&&ot.isDepthTexture?ot.type:null,W=x(M.stencilBuffer,V),lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=dt(M);Ut(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,W,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,W,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,W,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,R)}else{const ot=M.textures;for(let V=0;V<ot.length;V++){const W=ot[V],lt=o.convert(W.format,W.colorSpace),rt=o.convert(W.type),pt=y(W.internalFormat,lt,rt,W.colorSpace),Mt=dt(M);H&&Ut(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,pt,M.width,M.height):Ut(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(M.depthTexture);ot.__renderTarget=M,(!ot.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);const V=ot.__webglTexture,W=dt(M);if(M.depthTexture.format===ds)Ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(M.depthTexture.format===Js)Ut(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ft(R){const M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){const V=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",V)};ot.addEventListener("dispose",V),M.__depthDisposeCallback=V}M.__boundDepthTexture=ot}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");St(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=i.createRenderbuffer(),_t(M.__webglDepthbuffer[ot],R,!1);else{const V=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),_t(M.__webglDepthbuffer,R,!1);else{const ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(R,M,H){const ot=n.get(R);M!==void 0&&Tt(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ft(R)}function Nt(R){const M=R.texture,H=n.get(R),ot=n.get(M);R.addEventListener("dispose",L);const V=R.textures,W=R.isWebGLCubeRenderTarget===!0,lt=V.length>1;if(lt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=M.version,r.memory.textures++),W){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let pt=0;pt<M.mipmaps.length;pt++)H.__webglFramebuffer[rt][pt]=i.createFramebuffer()}else H.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)H.__webglFramebuffer[rt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(lt)for(let rt=0,pt=V.length;rt<pt;rt++){const Mt=n.get(V[rt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&Ut(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let rt=0;rt<V.length;rt++){const pt=V[rt];H.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[rt]);const Mt=o.convert(pt.format,pt.colorSpace),tt=o.convert(pt.type),ut=y(pt.internalFormat,Mt,tt,pt.colorSpace,R.isXRRenderTarget===!0),Ht=dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,H.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),vt(i.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)Tt(H.__webglFramebuffer[rt][pt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,pt);else Tt(H.__webglFramebuffer[rt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(M)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let rt=0,pt=V.length;rt<pt;rt++){const Mt=V[rt],tt=n.get(Mt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),vt(i.TEXTURE_2D,Mt),Tt(H.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),p(Mt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,ot.__webglTexture),vt(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)Tt(H.__webglFramebuffer[pt],R,M,i.COLOR_ATTACHMENT0,rt,pt);else Tt(H.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,rt,0);p(M)&&h(rt),e.unbindTexture()}R.depthBuffer&&Ft(R)}function Ot(R){const M=R.textures;for(let H=0,ot=M.length;H<ot;H++){const V=M[H];if(p(V)){const W=w(R),lt=n.get(V).__webglTexture;e.bindTexture(W,lt),h(W),e.unbindTexture()}}}const It=[],A=[];function Dt(R){if(R.samples>0){if(Ut(R)===!1){const M=R.textures,H=R.width,ot=R.height;let V=i.COLOR_BUFFER_BIT;const W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(R),rt=M.length>1;if(rt)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[pt]);const Mt=n.get(M[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,V,i.NEAREST),l===!0&&(It.length=0,A.length=0,It.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(It.push(W),A.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[pt]);const Mt=n.get(M[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function Ut(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(R){const M=r.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Vt(R,M){const H=R.colorSpace,ot=R.format,V=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Qs&&H!==mi&&(ke.getTransfer(H)===We?(ot!==si||V!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=N,this.rebindTextures=q,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Ut}function eg(i,t){function e(n,s=mi){let o;const r=ke.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Rc)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===eo)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===si)return i.RGBA;if(n===Ic)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Fc)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===ir||n===sr||n===or||n===rr)if(r===We)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ir)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ir)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===fa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===va||n===xa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===_a||n===va)return r===We?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===xa)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Da||n===La||n===Ia)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ma)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return r===We?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ar||n===Ua||n===Fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ar)return r===We?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Na||n===Oa||n===Ba)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ar)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Na)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`;class sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Tn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new no(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class og extends fs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,_=null;const v=new sg,p=e.getContextAttributes();let h=null,w=null;const y=[],x=[],I=new ue;let P=null;const L=new ti;L.viewport=new ln;const D=new ti;D.viewport=new ln;const S=[L,D],g=new wd;let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ft=y[X];return ft===void 0&&(ft=new zr,y[X]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(X){let ft=y[X];return ft===void 0&&(ft=new zr,y[X]=ft),ft.getGripSpace()},this.getHand=function(X){let ft=y[X];return ft===void 0&&(ft=new zr,y[X]=ft),ft.getHandSpace()};function O(X){const ft=x.indexOf(X.inputSource);if(ft===-1)return;const Tt=y[ft];Tt!==void 0&&(Tt.update(X.inputSource,X.frame,c||r),Tt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let X=0;X<y.length;X++){const ft=x[X];ft!==null&&(x[X]=null,y[X].disconnect(ft))}b=null,F=null,v.reset(),t.setRenderTarget(h),m=null,f=null,d=null,s=null,w=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,_t=null,St=null;p.depth&&(St=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=p.stencil?Js:ds,_t=p.stencil?$s:$i);const Ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Bi(f.textureWidth,f.textureHeight,{format:si,type:_i,depthTexture:new al(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Bi(m.framebufferWidth,m.framebufferHeight,{format:si,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(X){for(let ft=0;ft<X.removed.length;ft++){const Tt=X.removed[ft],_t=x.indexOf(Tt);_t>=0&&(x[_t]=null,y[_t].disconnect(Tt))}for(let ft=0;ft<X.added.length;ft++){const Tt=X.added[ft];let _t=x.indexOf(Tt);if(_t===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=x.length){x.push(Tt),_t=Ft;break}else if(x[Ft]===null){x[Ft]=Tt,_t=Ft;break}if(_t===-1)break}const St=y[_t];St&&St.connect(Tt)}}const z=new C,$=new C;function N(X,ft,Tt){z.setFromMatrixPosition(ft.matrixWorld),$.setFromMatrixPosition(Tt.matrixWorld);const _t=z.distanceTo($),St=ft.projectionMatrix.elements,Ft=Tt.projectionMatrix.elements,q=St[14]/(St[10]-1),Nt=St[14]/(St[10]+1),Ot=(St[9]+1)/St[5],It=(St[9]-1)/St[5],A=(St[8]-1)/St[0],Dt=(Ft[8]+1)/Ft[0],dt=q*A,Ut=q*Dt,yt=_t/(-A+Dt),Vt=yt*-A;if(ft.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Vt),X.translateZ(yt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),St[10]===-1)X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const xt=q+yt,R=Nt+yt,M=dt-Vt,H=Ut+(_t-Vt),ot=Ot*Nt/R*xt,V=It*Nt/R*xt;X.projectionMatrix.makePerspective(M,H,ot,V,xt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,ft){ft===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ft.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ft=X.near,Tt=X.far;v.texture!==null&&(v.depthNear>0&&(ft=v.depthNear),v.depthFar>0&&(Tt=v.depthFar)),g.near=D.near=L.near=ft,g.far=D.far=L.far=Tt,(b!==g.near||F!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),b=g.near,F=g.far),L.layers.mask=X.layers.mask|2,D.layers.mask=X.layers.mask|4,g.layers.mask=L.layers.mask|D.layers.mask;const _t=X.parent,St=g.cameras;j(g,_t);for(let Ft=0;Ft<St.length;Ft++)j(St[Ft],_t);St.length===2?N(g,L,D):g.projectionMatrix.copy(L.projectionMatrix),it(X,g,_t)};function it(X,ft,Tt){Tt===null?X.matrix.copy(ft.matrixWorld):(X.matrix.copy(Tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ft.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Mo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let at=null;function vt(X,ft){if(u=ft.getViewerPose(c||r),_=ft,u!==null){const Tt=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let _t=!1;Tt.length!==g.cameras.length&&(g.cameras.length=0,_t=!0);for(let q=0;q<Tt.length;q++){const Nt=Tt[q];let Ot=null;if(m!==null)Ot=m.getViewport(Nt);else{const A=d.getViewSubImage(f,Nt);Ot=A.viewport,q===0&&(t.setRenderTargetTextures(w,A.colorTexture,f.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(w))}let It=S[q];It===void 0&&(It=new ti,It.layers.enable(q),It.viewport=new ln,S[q]=It),It.matrix.fromArray(Nt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Nt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),q===0&&(g.matrix.copy(It.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),_t===!0&&g.cameras.push(It)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const q=d.getDepthInformation(Tt[0]);q&&q.isValid&&q.texture&&v.init(t,q,s.renderState)}}for(let Tt=0;Tt<y.length;Tt++){const _t=x[Tt],St=y[Tt];_t!==null&&St!==void 0&&St.update(_t,ft,c||r)}at&&at(X,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}const Et=new nu;Et.setAnimationLoop(vt),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}}const ss=new Zn,rg=new be;function ag(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Yc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(p,h):h.isMeshToonMaterial?(o(p,h),d(p,h)):h.isMeshPhongMaterial?(o(p,h),u(p,h)):h.isMeshStandardMaterial?(o(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(o(p,h),_(p,h)):h.isMeshDepthMaterial?o(p,h):h.isMeshDistanceMaterial?(o(p,h),v(p,h)):h.isMeshNormalMaterial?o(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,w,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===On&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===On&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const w=t.get(h),y=w.envMap,x=w.envMapRotation;y&&(p.envMap.value=y,ss.copy(x),ss.x*=-1,ss.y*=-1,ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),p.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(ss)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,w,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=y*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===On&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const w=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const x=y.program;n.uniformBlockBinding(w,x)}function c(w,y){let x=s[w.id];x===void 0&&(_(w),x=u(w),s[w.id]=x,w.addEventListener("dispose",p));const I=y.program;n.updateUBOMapping(w,I);const P=t.render.frame;o[w.id]!==P&&(f(w),o[w.id]=P)}function u(w){const y=d();w.__bindingPointIndex=y;const x=i.createBuffer(),I=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function d(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const y=s[w.id],x=w.uniforms,I=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,L=x.length;P<L;P++){const D=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,g=D.length;S<g;S++){const b=D[S];if(m(b,P,S,I)===!0){const F=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let B=0;B<O.length;B++){const z=O[B],$=v(z);typeof z=="number"||typeof z=="boolean"?(b.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+k,b.__data)):z.isMatrix3?(b.__data[0]=z.elements[0],b.__data[1]=z.elements[1],b.__data[2]=z.elements[2],b.__data[3]=0,b.__data[4]=z.elements[3],b.__data[5]=z.elements[4],b.__data[6]=z.elements[5],b.__data[7]=0,b.__data[8]=z.elements[6],b.__data[9]=z.elements[7],b.__data[10]=z.elements[8],b.__data[11]=0):(z.toArray(b.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,y,x,I){const P=w.value,L=y+"_"+x;if(I[L]===void 0)return typeof P=="number"||typeof P=="boolean"?I[L]=P:I[L]=P.clone(),!0;{const D=I[L];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return I[L]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function _(w){const y=w.uniforms;let x=0;const I=16;for(let L=0,D=y.length;L<D;L++){const S=Array.isArray(y[L])?y[L]:[y[L]];for(let g=0,b=S.length;g<b;g++){const F=S[g],O=Array.isArray(F.value)?F.value:[F.value];for(let k=0,B=O.length;k<B;k++){const z=O[k],$=v(z),N=x%I,j=N%$.boundary,it=N+j;x+=j,it!==0&&I-it<$.storage&&(x+=I-it),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=$.storage}}}const P=x%I;return P>0&&(x+=I-P),w.__size=x,w.__cache={},this}function v(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function p(w){const y=w.target;y.removeEventListener("dispose",p);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function h(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:l,update:c,dispose:h}}class cg{constructor(t={}){const{canvas:e=Uh(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=Ki,this.toneMappingExposure=1;const x=this;let I=!1,P=0,L=0,D=null,S=-1,g=null;const b=new ln,F=new ln;let O=null;const k=new mt(0);let B=0,z=e.width,$=e.height,N=1,j=null,it=null;const at=new ln(0,0,z,$),vt=new ln(0,0,z,$);let Et=!1;const X=new Xs;let ft=!1,Tt=!1;this.transmissionResolutionScale=1;const _t=new be,St=new be,Ft=new C,q=new ln,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function It(){return D===null?N:1}let A=n;function Dt(E,K){return e.getContext(E,K)}try{const E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),A===null){const K="webgl2";if(A=Dt(K,E),A===null)throw Dt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let dt,Ut,yt,Vt,xt,R,M,H,ot,V,W,lt,rt,pt,Mt,tt,ut,Ht,zt,kt,ae,ie,Me,G;function Pt(){dt=new xm(A),dt.init(),ie=new eg(A,dt),Ut=new dm(A,dt,t,ie),yt=new Q0(A,dt),Ut.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Vt=new ym(A),xt=new k0,R=new tg(A,dt,yt,xt,Ut,ie,Vt),M=new pm(x),H=new vm(x),ot=new Ad(A),Me=new um(A,ot),V=new Mm(A,ot,Vt,Me),W=new bm(A,V,ot,Vt),zt=new wm(A,Ut,R),tt=new fm(xt),lt=new z0(x,M,H,dt,Ut,Me,tt),rt=new ag(x,xt),pt=new G0,Mt=new Z0(dt),Ht=new cm(x,M,H,yt,W,m,l),ut=new $0(x,W,Ut),G=new lg(A,Vt,Ut,yt),kt=new hm(A,dt,Vt),ae=new Sm(A,dt,Vt),Vt.programs=lt.programs,x.capabilities=Ut,x.extensions=dt,x.properties=xt,x.renderLists=pt,x.shadowMap=ut,x.state=yt,x.info=Vt}Pt();const J=new og(x,A);this.xr=J,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(z,$,!1))},this.getSize=function(E){return E.set(z,$)},this.setSize=function(E,K,et=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,$=K,e.width=Math.floor(E*N),e.height=Math.floor(K*N),et===!0&&(e.style.width=E+"px",e.style.height=K+"px"),this.setViewport(0,0,E,K)},this.getDrawingBufferSize=function(E){return E.set(z*N,$*N).floor()},this.setDrawingBufferSize=function(E,K,et){z=E,$=K,N=et,e.width=Math.floor(E*et),e.height=Math.floor(K*et),this.setViewport(0,0,E,K)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(at)},this.setViewport=function(E,K,et,Q){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,K,et,Q),yt.viewport(b.copy(at).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,K,et,Q){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,K,et,Q),yt.scissor(F.copy(vt).multiplyScalar(N).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(E){yt.setScissorTest(Et=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(E=!0,K=!0,et=!0){let Q=0;if(E){let Z=!1;if(D!==null){const Lt=D.texture.format;Z=Lt===el||Lt===tl||Lt===Qa}if(Z){const Lt=D.texture.type,Gt=Lt===_i||Lt===$i||Lt===xo||Lt===$s||Lt===Ka||Lt===$a,Zt=Ht.getClearColor(),Kt=Ht.getClearAlpha(),ve=Zt.r,xe=Zt.g,oe=Zt.b;Gt?(_[0]=ve,_[1]=xe,_[2]=oe,_[3]=Kt,A.clearBufferuiv(A.COLOR,0,_)):(v[0]=ve,v[1]=xe,v[2]=oe,v[3]=Kt,A.clearBufferiv(A.COLOR,0,v))}else Q|=A.COLOR_BUFFER_BIT}K&&(Q|=A.DEPTH_BUFFER_BIT),et&&(Q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Ht.dispose(),pt.dispose(),Mt.dispose(),xt.dispose(),M.dispose(),H.dispose(),W.dispose(),Me.dispose(),G.dispose(),lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",en),J.removeEventListener("sessionend",Fe),Re.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=Vt.autoReset,K=ut.enabled,et=ut.autoUpdate,Q=ut.needsUpdate,Z=ut.type;Pt(),Vt.autoReset=E,ut.enabled=K,ut.autoUpdate=et,ut.needsUpdate=Q,ut.type=Z}function Bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Jt(E){const K=E.target;K.removeEventListener("dispose",Jt),ce(K)}function ce(E){_e(E),xt.remove(E)}function _e(E){const K=xt.get(E).programs;K!==void 0&&(K.forEach(function(et){lt.releaseProgram(et)}),E.isShaderMaterial&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,K,et,Q,Z,Lt){K===null&&(K=Nt);const Gt=Z.isMesh&&Z.matrixWorld.determinant()<0,Zt=tn(E,K,et,Q,Z);yt.setMaterial(Q,Gt);let Kt=et.index,ve=1;if(Q.wireframe===!0){if(Kt=V.getWireframeAttribute(et),Kt===void 0)return;ve=2}const xe=et.drawRange,oe=et.attributes.position;let re=xe.start*ve,pe=(xe.start+xe.count)*ve;Lt!==null&&(re=Math.max(re,Lt.start*ve),pe=Math.min(pe,(Lt.start+Lt.count)*ve)),Kt!==null?(re=Math.max(re,0),pe=Math.min(pe,Kt.count)):oe!=null&&(re=Math.max(re,0),pe=Math.min(pe,oe.count));const Ie=pe-re;if(Ie<0||Ie===1/0)return;Me.setup(Z,Q,Zt,et,Kt);let U,nt=kt;if(Kt!==null&&(U=ot.get(Kt),nt=ae,nt.setIndex(U)),Z.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*It()),nt.setMode(A.LINES)):nt.setMode(A.TRIANGLES);else if(Z.isLine){let st=Q.linewidth;st===void 0&&(st=1),yt.setLineWidth(st*It()),Z.isLineSegments?nt.setMode(A.LINES):Z.isLineLoop?nt.setMode(A.LINE_LOOP):nt.setMode(A.LINE_STRIP)}else Z.isPoints?nt.setMode(A.POINTS):Z.isSprite&&nt.setMode(A.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))nt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const st=Z._multiDrawStarts,ht=Z._multiDrawCounts,At=Z._multiDrawCount,te=Kt?ot.get(Kt).bytesPerElement:1,se=xt.get(Q).currentProgram.getUniforms();for(let ee=0;ee<At;ee++)se.setValue(A,"_gl_DrawID",ee),nt.render(st[ee]/te,ht[ee])}else if(Z.isInstancedMesh)nt.renderInstances(re,Ie,Z.count);else if(et.isInstancedBufferGeometry){const st=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ht=Math.min(et.instanceCount,st);nt.renderInstances(re,Ie,ht)}else nt.render(re,Ie)};function le(E,K,et){E.transparent===!0&&E.side===pi&&E.forceSinglePass===!1?(E.side=On,E.needsUpdate=!0,Je(E,K,et),E.side=wi,E.needsUpdate=!0,Je(E,K,et),E.side=pi):Je(E,K,et)}this.compile=function(E,K,et=null){et===null&&(et=E),h=Mt.get(et),h.init(K),y.push(h),et.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),E!==et&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(h.pushLight(Z),Z.castShadow&&h.pushShadow(Z))}),h.setupLights();const Q=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Lt=Z.material;if(Lt)if(Array.isArray(Lt))for(let Gt=0;Gt<Lt.length;Gt++){const Zt=Lt[Gt];le(Zt,et,Z),Q.add(Zt)}else le(Lt,et,Z),Q.add(Lt)}),h=y.pop(),Q},this.compileAsync=function(E,K,et=null){const Q=this.compile(E,K,et);return new Promise(Z=>{function Lt(){if(Q.forEach(function(Gt){xt.get(Gt).currentProgram.isReady()&&Q.delete(Gt)}),Q.size===0){Z(E);return}setTimeout(Lt,10)}dt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Pe=null;function Ce(E){Pe&&Pe(E)}function en(){Re.stop()}function Fe(){Re.start()}const Re=new nu;Re.setAnimationLoop(Ce),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(E){Pe=E,J.setAnimationLoop(E),E===null?Re.stop():Re.start()},J.addEventListener("sessionstart",en),J.addEventListener("sessionend",Fe),this.render=function(E,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(K),K=J.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,K,D),h=Mt.get(E,y.length),h.init(K),y.push(h),St.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.setFromProjectionMatrix(St),Tt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Tt),p=pt.get(E,w.length),p.init(),w.push(p),J.enabled===!0&&J.isPresenting===!0){const Lt=x.xr.getDepthSensingMesh();Lt!==null&&ye(Lt,K,-1/0,x.sortObjects)}ye(E,K,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(j,it),Ot=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ot&&Ht.addToRenderList(p,E),this.info.render.frame++,ft===!0&&tt.beginShadows();const et=h.state.shadowsArray;ut.render(et,E,K),ft===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=p.opaque,Z=p.transmissive;if(h.setupLights(),K.isArrayCamera){const Lt=K.cameras;if(Z.length>0)for(let Gt=0,Zt=Lt.length;Gt<Zt;Gt++){const Kt=Lt[Gt];we(Q,Z,E,Kt)}Ot&&Ht.render(E);for(let Gt=0,Zt=Lt.length;Gt<Zt;Gt++){const Kt=Lt[Gt];Be(p,E,Kt,Kt.viewport)}}else Z.length>0&&we(Q,Z,E,K),Ot&&Ht.render(E),Be(p,E,K);D!==null&&L===0&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(x,E,K),Me.resetDefaultState(),S=-1,g=null,y.pop(),y.length>0?(h=y[y.length-1],ft===!0&&tt.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function ye(E,K,et,Q){if(E.visible===!1)return;if(E.layers.test(K.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(K);else if(E.isLight)h.pushLight(E),E.castShadow&&h.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){Q&&q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const Gt=W.update(E),Zt=E.material;Zt.visible&&p.push(E,Gt,Zt,et,q.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const Gt=W.update(E),Zt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),q.copy(E.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),q.copy(Gt.boundingSphere.center)),q.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Zt)){const Kt=Gt.groups;for(let ve=0,xe=Kt.length;ve<xe;ve++){const oe=Kt[ve],re=Zt[oe.materialIndex];re&&re.visible&&p.push(E,Gt,re,et,q.z,oe)}}else Zt.visible&&p.push(E,Gt,Zt,et,q.z,null)}}const Lt=E.children;for(let Gt=0,Zt=Lt.length;Gt<Zt;Gt++)ye(Lt[Gt],K,et,Q)}function Be(E,K,et,Q){const Z=E.opaque,Lt=E.transmissive,Gt=E.transparent;h.setupLightsView(et),ft===!0&&tt.setGlobalState(x.clippingPlanes,et),Q&&yt.viewport(b.copy(Q)),Z.length>0&&He(Z,K,et),Lt.length>0&&He(Lt,K,et),Gt.length>0&&He(Gt,K,et),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function we(E,K,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Q.id]===void 0&&(h.state.transmissionRenderTarget[Q.id]=new Bi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?eo:_i,minFilter:hs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));const Lt=h.state.transmissionRenderTarget[Q.id],Gt=Q.viewport||b;Lt.setSize(Gt.z*x.transmissionResolutionScale,Gt.w*x.transmissionResolutionScale);const Zt=x.getRenderTarget();x.setRenderTarget(Lt),x.getClearColor(k),B=x.getClearAlpha(),B<1&&x.setClearColor(16777215,.5),x.clear(),Ot&&Ht.render(et);const Kt=x.toneMapping;x.toneMapping=Ki;const ve=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),h.setupLightsView(Q),ft===!0&&tt.setGlobalState(x.clippingPlanes,Q),He(E,et,Q),R.updateMultisampleRenderTarget(Lt),R.updateRenderTargetMipmap(Lt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let oe=0,re=K.length;oe<re;oe++){const pe=K[oe],Ie=pe.object,U=pe.geometry,nt=pe.material,st=pe.group;if(nt.side===pi&&Ie.layers.test(Q.layers)){const ht=nt.side;nt.side=On,nt.needsUpdate=!0,jn(Ie,et,Q,U,nt,st),nt.side=ht,nt.needsUpdate=!0,xe=!0}}xe===!0&&(R.updateMultisampleRenderTarget(Lt),R.updateRenderTargetMipmap(Lt))}x.setRenderTarget(Zt),x.setClearColor(k,B),ve!==void 0&&(Q.viewport=ve),x.toneMapping=Kt}function He(E,K,et){const Q=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Lt=E.length;Z<Lt;Z++){const Gt=E[Z],Zt=Gt.object,Kt=Gt.geometry,ve=Q===null?Gt.material:Q,xe=Gt.group;Zt.layers.test(et.layers)&&jn(Zt,K,et,Kt,ve,xe)}}function jn(E,K,et,Q,Z,Lt){E.onBeforeRender(x,K,et,Q,Z,Lt),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(x,K,et,Q,E,Lt),Z.transparent===!0&&Z.side===pi&&Z.forceSinglePass===!1?(Z.side=On,Z.needsUpdate=!0,x.renderBufferDirect(et,K,Q,Z,E,Lt),Z.side=wi,Z.needsUpdate=!0,x.renderBufferDirect(et,K,Q,Z,E,Lt),Z.side=pi):x.renderBufferDirect(et,K,Q,Z,E,Lt),E.onAfterRender(x,K,et,Q,Z,Lt)}function Je(E,K,et){K.isScene!==!0&&(K=Nt);const Q=xt.get(E),Z=h.state.lights,Lt=h.state.shadowsArray,Gt=Z.state.version,Zt=lt.getParameters(E,Z.state,Lt,K,et),Kt=lt.getProgramCacheKey(Zt);let ve=Q.programs;Q.environment=E.isMeshStandardMaterial?K.environment:null,Q.fog=K.fog,Q.envMap=(E.isMeshStandardMaterial?H:M).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?K.environmentRotation:E.envMapRotation,ve===void 0&&(E.addEventListener("dispose",Jt),ve=new Map,Q.programs=ve);let xe=ve.get(Kt);if(xe!==void 0){if(Q.currentProgram===xe&&Q.lightsStateVersion===Gt)return cn(E,Zt),xe}else Zt.uniforms=lt.getUniforms(E),E.onBeforeCompile(Zt,x),xe=lt.acquireProgram(Zt,Kt),ve.set(Kt,xe),Q.uniforms=Zt.uniforms;const oe=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(oe.clippingPlanes=tt.uniform),cn(E,Zt),Q.needsLights=Cn(E),Q.lightsStateVersion=Gt,Q.needsLights&&(oe.ambientLightColor.value=Z.state.ambient,oe.lightProbe.value=Z.state.probe,oe.directionalLights.value=Z.state.directional,oe.directionalLightShadows.value=Z.state.directionalShadow,oe.spotLights.value=Z.state.spot,oe.spotLightShadows.value=Z.state.spotShadow,oe.rectAreaLights.value=Z.state.rectArea,oe.ltc_1.value=Z.state.rectAreaLTC1,oe.ltc_2.value=Z.state.rectAreaLTC2,oe.pointLights.value=Z.state.point,oe.pointLightShadows.value=Z.state.pointShadow,oe.hemisphereLights.value=Z.state.hemi,oe.directionalShadowMap.value=Z.state.directionalShadowMap,oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,oe.spotShadowMap.value=Z.state.spotShadowMap,oe.spotLightMatrix.value=Z.state.spotLightMatrix,oe.spotLightMap.value=Z.state.spotLightMap,oe.pointShadowMap.value=Z.state.pointShadowMap,oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=xe,Q.uniformsList=null,xe}function Qe(E){if(E.uniformsList===null){const K=E.currentProgram.getUniforms();E.uniformsList=lr.seqWithValue(K.seq,E.uniforms)}return E.uniformsList}function cn(E,K){const et=xt.get(E);et.outputColorSpace=K.outputColorSpace,et.batching=K.batching,et.batchingColor=K.batchingColor,et.instancing=K.instancing,et.instancingColor=K.instancingColor,et.instancingMorph=K.instancingMorph,et.skinning=K.skinning,et.morphTargets=K.morphTargets,et.morphNormals=K.morphNormals,et.morphColors=K.morphColors,et.morphTargetsCount=K.morphTargetsCount,et.numClippingPlanes=K.numClippingPlanes,et.numIntersection=K.numClipIntersection,et.vertexAlphas=K.vertexAlphas,et.vertexTangents=K.vertexTangents,et.toneMapping=K.toneMapping}function tn(E,K,et,Q,Z){K.isScene!==!0&&(K=Nt),R.resetTextureUnits();const Lt=K.fog,Gt=Q.isMeshStandardMaterial?K.environment:null,Zt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qs,Kt=(Q.isMeshStandardMaterial?H:M).get(Q.envMap||Gt),ve=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,xe=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),oe=!!et.morphAttributes.position,re=!!et.morphAttributes.normal,pe=!!et.morphAttributes.color;let Ie=Ki;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ie=x.toneMapping);const U=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,nt=U!==void 0?U.length:0,st=xt.get(Q),ht=h.state.lights;if(ft===!0&&(Tt===!0||E!==g)){const Wt=E===g&&Q.id===S;tt.setState(Q,E,Wt)}let At=!1;Q.version===st.__version?(st.needsLights&&st.lightsStateVersion!==ht.state.version||st.outputColorSpace!==Zt||Z.isBatchedMesh&&st.batching===!1||!Z.isBatchedMesh&&st.batching===!0||Z.isBatchedMesh&&st.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&st.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&st.instancing===!1||!Z.isInstancedMesh&&st.instancing===!0||Z.isSkinnedMesh&&st.skinning===!1||!Z.isSkinnedMesh&&st.skinning===!0||Z.isInstancedMesh&&st.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&st.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&st.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&st.instancingMorph===!1&&Z.morphTexture!==null||st.envMap!==Kt||Q.fog===!0&&st.fog!==Lt||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==tt.numPlanes||st.numIntersection!==tt.numIntersection)||st.vertexAlphas!==ve||st.vertexTangents!==xe||st.morphTargets!==oe||st.morphNormals!==re||st.morphColors!==pe||st.toneMapping!==Ie||st.morphTargetsCount!==nt)&&(At=!0):(At=!0,st.__version=Q.version);let te=st.currentProgram;At===!0&&(te=Je(Q,K,Z));let se=!1,ee=!1,jt=!1;const qt=te.getUniforms(),ne=st.uniforms;if(yt.useProgram(te.program)&&(se=!0,ee=!0,jt=!0),Q.id!==S&&(S=Q.id,ee=!0),se||g!==E){yt.buffers.depth.getReversed()?(_t.copy(E.projectionMatrix),Nh(_t),Oh(_t),qt.setValue(A,"projectionMatrix",_t)):qt.setValue(A,"projectionMatrix",E.projectionMatrix),qt.setValue(A,"viewMatrix",E.matrixWorldInverse);const T=qt.map.cameraPosition;T!==void 0&&T.setValue(A,Ft.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&qt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&qt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),g!==E&&(g=E,ee=!0,jt=!0)}if(Z.isSkinnedMesh){qt.setOptional(A,Z,"bindMatrix"),qt.setOptional(A,Z,"bindMatrixInverse");const Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),qt.setValue(A,"boneTexture",Wt.boneTexture,R))}Z.isBatchedMesh&&(qt.setOptional(A,Z,"batchingTexture"),qt.setValue(A,"batchingTexture",Z._matricesTexture,R),qt.setOptional(A,Z,"batchingIdTexture"),qt.setValue(A,"batchingIdTexture",Z._indirectTexture,R),qt.setOptional(A,Z,"batchingColorTexture"),Z._colorsTexture!==null&&qt.setValue(A,"batchingColorTexture",Z._colorsTexture,R));const ze=et.morphAttributes;if((ze.position!==void 0||ze.normal!==void 0||ze.color!==void 0)&&zt.update(Z,et,te),(ee||st.receiveShadow!==Z.receiveShadow)&&(st.receiveShadow=Z.receiveShadow,qt.setValue(A,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ne.envMap.value=Kt,ne.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&K.environment!==null&&(ne.envMapIntensity.value=K.environmentIntensity),ee&&(qt.setValue(A,"toneMappingExposure",x.toneMappingExposure),st.needsLights&&Ve(ne,jt),Lt&&Q.fog===!0&&rt.refreshFogUniforms(ne,Lt),rt.refreshMaterialUniforms(ne,Q,N,$,h.state.transmissionRenderTarget[E.id]),lr.upload(A,Qe(st),ne,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(lr.upload(A,Qe(st),ne,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&qt.setValue(A,"center",Z.center),qt.setValue(A,"modelViewMatrix",Z.modelViewMatrix),qt.setValue(A,"normalMatrix",Z.normalMatrix),qt.setValue(A,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Wt=Q.uniformsGroups;for(let T=0,Se=Wt.length;T<Se;T++){const me=Wt[T];G.update(me,te),G.bind(me,te)}}return te}function Ve(E,K){E.ambientLightColor.needsUpdate=K,E.lightProbe.needsUpdate=K,E.directionalLights.needsUpdate=K,E.directionalLightShadows.needsUpdate=K,E.pointLights.needsUpdate=K,E.pointLightShadows.needsUpdate=K,E.spotLights.needsUpdate=K,E.spotLightShadows.needsUpdate=K,E.rectAreaLights.needsUpdate=K,E.hemisphereLights.needsUpdate=K}function Cn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,K,et){xt.get(E.texture).__webglTexture=K,xt.get(E.depthTexture).__webglTexture=et;const Q=xt.get(E);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=et===void 0,Q.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,K){const et=xt.get(E);et.__webglFramebuffer=K,et.__useDefaultFramebuffer=K===void 0};const ps=A.createFramebuffer();this.setRenderTarget=function(E,K=0,et=0){D=E,P=K,L=et;let Q=!0,Z=null,Lt=!1,Gt=!1;if(E){const Kt=xt.get(E);if(Kt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(A.FRAMEBUFFER,null),Q=!1;else if(Kt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Kt.__hasExternalTextures)R.rebindTextures(E,xt.get(E.texture).__webglTexture,xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const oe=E.depthTexture;if(Kt.__boundDepthTexture!==oe){if(oe!==null&&xt.has(oe)&&(E.width!==oe.image.width||E.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const ve=E.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Gt=!0);const xe=xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(xe[K])?Z=xe[K][et]:Z=xe[K],Lt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?Z=xt.get(E).__webglMultisampledFramebuffer:Array.isArray(xe)?Z=xe[et]:Z=xe,b.copy(E.viewport),F.copy(E.scissor),O=E.scissorTest}else b.copy(at).multiplyScalar(N).floor(),F.copy(vt).multiplyScalar(N).floor(),O=Et;if(et!==0&&(Z=ps),yt.bindFramebuffer(A.FRAMEBUFFER,Z)&&Q&&yt.drawBuffers(E,Z),yt.viewport(b),yt.scissor(F),yt.setScissorTest(O),Lt){const Kt=xt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+K,Kt.__webglTexture,et)}else if(Gt){const Kt=xt.get(E.texture),ve=K;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Kt.__webglTexture,et,ve)}else if(E!==null&&et!==0){const Kt=xt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Kt.__webglTexture,et)}S=-1},this.readRenderTargetPixels=function(E,K,et,Q,Z,Lt,Gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Zt=Zt[Gt]),Zt){yt.bindFramebuffer(A.FRAMEBUFFER,Zt);try{const Kt=E.texture,ve=Kt.format,xe=Kt.type;if(!Ut.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=E.width-Q&&et>=0&&et<=E.height-Z&&A.readPixels(K,et,Q,Z,ie.convert(ve),ie.convert(xe),Lt)}finally{const Kt=D!==null?xt.get(D).__webglFramebuffer:null;yt.bindFramebuffer(A.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,K,et,Q,Z,Lt,Gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Zt=Zt[Gt]),Zt){const Kt=E.texture,ve=Kt.format,xe=Kt.type;if(!Ut.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=E.width-Q&&et>=0&&et<=E.height-Z){yt.bindFramebuffer(A.FRAMEBUFFER,Zt);const oe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,oe),A.bufferData(A.PIXEL_PACK_BUFFER,Lt.byteLength,A.STREAM_READ),A.readPixels(K,et,Q,Z,ie.convert(ve),ie.convert(xe),0);const re=D!==null?xt.get(D).__webglFramebuffer:null;yt.bindFramebuffer(A.FRAMEBUFFER,re);const pe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Fh(A,pe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,oe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Lt),A.deleteBuffer(oe),A.deleteSync(pe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,K=null,et=0){E.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1]);const Q=Math.pow(2,-et),Z=Math.floor(E.image.width*Q),Lt=Math.floor(E.image.height*Q),Gt=K!==null?K.x:0,Zt=K!==null?K.y:0;R.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,et,0,0,Gt,Zt,Z,Lt),yt.unbindTexture()};const oi=A.createFramebuffer(),bi=A.createFramebuffer();this.copyTextureToTexture=function(E,K,et=null,Q=null,Z=0,Lt=null){E.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,E=arguments[1],K=arguments[2],Lt=arguments[3]||0,et=null),Lt===null&&(Z!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=Z,Z=0):Lt=0);let Gt,Zt,Kt,ve,xe,oe,re,pe,Ie;const U=E.isCompressedTexture?E.mipmaps[Lt]:E.image;if(et!==null)Gt=et.max.x-et.min.x,Zt=et.max.y-et.min.y,Kt=et.isBox3?et.max.z-et.min.z:1,ve=et.min.x,xe=et.min.y,oe=et.isBox3?et.min.z:0;else{const ze=Math.pow(2,-Z);Gt=Math.floor(U.width*ze),Zt=Math.floor(U.height*ze),E.isDataArrayTexture?Kt=U.depth:E.isData3DTexture?Kt=Math.floor(U.depth*ze):Kt=1,ve=0,xe=0,oe=0}Q!==null?(re=Q.x,pe=Q.y,Ie=Q.z):(re=0,pe=0,Ie=0);const nt=ie.convert(K.format),st=ie.convert(K.type);let ht;K.isData3DTexture?(R.setTexture3D(K,0),ht=A.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(R.setTexture2DArray(K,0),ht=A.TEXTURE_2D_ARRAY):(R.setTexture2D(K,0),ht=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,K.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,K.unpackAlignment);const At=A.getParameter(A.UNPACK_ROW_LENGTH),te=A.getParameter(A.UNPACK_IMAGE_HEIGHT),se=A.getParameter(A.UNPACK_SKIP_PIXELS),ee=A.getParameter(A.UNPACK_SKIP_ROWS),jt=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,U.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,U.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ve),A.pixelStorei(A.UNPACK_SKIP_ROWS,xe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,oe);const qt=E.isDataArrayTexture||E.isData3DTexture,ne=K.isDataArrayTexture||K.isData3DTexture;if(E.isDepthTexture){const ze=xt.get(E),Wt=xt.get(K),T=xt.get(ze.__renderTarget),Se=xt.get(Wt.__renderTarget);yt.bindFramebuffer(A.READ_FRAMEBUFFER,T.__webglFramebuffer),yt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let me=0;me<Kt;me++)qt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(E).__webglTexture,Z,oe+me),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(K).__webglTexture,Lt,Ie+me)),A.blitFramebuffer(ve,xe,Gt,Zt,re,pe,Gt,Zt,A.DEPTH_BUFFER_BIT,A.NEAREST);yt.bindFramebuffer(A.READ_FRAMEBUFFER,null),yt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||xt.has(E)){const ze=xt.get(E),Wt=xt.get(K);yt.bindFramebuffer(A.READ_FRAMEBUFFER,oi),yt.bindFramebuffer(A.DRAW_FRAMEBUFFER,bi);for(let T=0;T<Kt;T++)qt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ze.__webglTexture,Z,oe+T):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ze.__webglTexture,Z),ne?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Wt.__webglTexture,Lt,Ie+T):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Wt.__webglTexture,Lt),Z!==0?A.blitFramebuffer(ve,xe,Gt,Zt,re,pe,Gt,Zt,A.COLOR_BUFFER_BIT,A.NEAREST):ne?A.copyTexSubImage3D(ht,Lt,re,pe,Ie+T,ve,xe,Gt,Zt):A.copyTexSubImage2D(ht,Lt,re,pe,ve,xe,Gt,Zt);yt.bindFramebuffer(A.READ_FRAMEBUFFER,null),yt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ne?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(ht,Lt,re,pe,Ie,Gt,Zt,Kt,nt,st,U.data):K.isCompressedArrayTexture?A.compressedTexSubImage3D(ht,Lt,re,pe,Ie,Gt,Zt,Kt,nt,U.data):A.texSubImage3D(ht,Lt,re,pe,Ie,Gt,Zt,Kt,nt,st,U):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Lt,re,pe,Gt,Zt,nt,st,U.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Lt,re,pe,U.width,U.height,nt,U.data):A.texSubImage2D(A.TEXTURE_2D,Lt,re,pe,Gt,Zt,nt,st,U);A.pixelStorei(A.UNPACK_ROW_LENGTH,At),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,te),A.pixelStorei(A.UNPACK_SKIP_PIXELS,se),A.pixelStorei(A.UNPACK_SKIP_ROWS,ee),A.pixelStorei(A.UNPACK_SKIP_IMAGES,jt),Lt===0&&K.generateMipmaps&&A.generateMipmap(ht),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,K,et=null,Q=null,Z=0){return E.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,Q=arguments[1]||null,E=arguments[2],K=arguments[3],Z=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,K,et,Q,Z)},this.initRenderTarget=function(E){xt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){P=0,L=0,D=null,yt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}}const Mc={type:"change"},hl={type:"start"},au={type:"end"},Ko=new mr,Sc=new qi,ug=Math.cos(70*Yt.DEG2RAD),pn=new C,Vn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jr=1e-6;class hg extends Ed{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:ks.ROTATE,TWO:ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new gn,this._lastTargetPosition=new C,this._quat=new gn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ha,this._sphericalDelta=new Ha,this._scale=1,this._panOffset=new C,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new C,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fg.bind(this),this._onPointerDown=dg.bind(this),this._onPointerUp=pg.bind(this),this._onContextMenu=Sg.bind(this),this._onMouseWheel=_g.bind(this),this._onKeyDown=vg.bind(this),this._onTouchStart=xg.bind(this),this._onTouchMove=Mg.bind(this),this._onMouseDown=mg.bind(this),this._onMouseMove=gg.bind(this),this._interceptControlDown=yg.bind(this),this._interceptControlUp=wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mc),this.update(),this.state=Ye.NONE}update(t=null){const e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=pn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ko.origin.copy(this.object.position),Ko.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ko.direction))<ug?this.object.lookAt(this.target):(Sc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ko.intersectPlane(Sc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>jr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jr||this._lastTargetPosition.distanceToSquared(this.target)>jr?(this.dispatchEvent(Mc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;pn.copy(s).sub(this.target);let o=pn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ue,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function dg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function fg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function pg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(au),this.state=Ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function mg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ye.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(hl)}function gg(i){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function _g(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(i.preventDefault(),this.dispatchEvent(hl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(au))}function vg(i){this.enabled!==!1&&this._handleKeyDown(i)}function xg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ks.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ye.TOUCH_ROTATE;break;case ks.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ye.TOUCH_DOLLY_PAN;break;case ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(hl)}function Mg(i){switch(this._trackPointer(i),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ye.NONE}}function Sg(i){this.enabled!==!1&&i.preventDefault()}function yg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bg(i){const t=new yo(2200,32,24),e=new Gn({side:On,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uZenith:{value:new mt("#2e61ad")},uHorizon:{value:new mt("#d2e2f2")},uSunGlow:{value:new mt("#fff5df")},uStarAlpha:{value:0}},vertexShader:`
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
    `});return new fe(t,e)}function Eg(i,t,e,n,s){i.colorSpace=mi,i.wrapS=Nn,i.wrapT=Nn,t.colorSpace=mi,t.wrapS=Nn,t.wrapT=Nn,e&&(e.colorSpace=mi,e.wrapS=Nn,e.wrapT=Nn),n&&(n.colorSpace=Ln,n.wrapS=Nn,n.wrapT=Nn);const o={value:s.clone().normalize()},r={value:1},a=new Xe({color:16777215,normalMap:i,normalMapType:zc,normalScale:new ue(1,1),roughness:.58,metalness:.02});return a.userData.sunDirUniform=o,a.userData.snowMixUniform=r,a.customProgramCacheKey=()=>"snow_terrain_season_v1",a.onBeforeCompile=l=>{l.uniforms.uSurfaceMap={value:t},l.uniforms.uRoadMap={value:e},l.uniforms.uSummerMap={value:n},l.uniforms.uSunDir=o,l.uniforms.uSnowMix=r,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSurfUv = uv;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},a}function Tg(){const i={value:0},t=new Xe({vertexColors:!0,roughness:.86,metalness:.02,flatShading:!0});return t.userData.summerTUniform=i,t.customProgramCacheKey=()=>"horizon_season_v1",t.onBeforeCompile=e=>{e.uniforms.uSummerT=i,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);`)},t}function Ag(){const i={value:1},t={value:1},e=new Xe({color:16777215,roughness:.78,metalness:.02,flatShading:!0,shadowSide:wi});return e.userData.treeSnowUniform=i,e.userData.treeScaleUniform=t,e.customProgramCacheKey=()=>"spruce_season_v1",e.onBeforeCompile=n=>{n.uniforms.uTreeSnow=i,n.uniforms.uTreeScale=t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`)},e}function Cg(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#787f87",e.fillRect(0,0,256,256);const n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d");s.fillStyle="#9a9a9a",s.fillRect(0,0,256,256);let o=42;const r=()=>(o=o*1664525+1013904223>>>0,o/4294967296);for(let c=0;c<650;c++){const u=r()*256,d=r()*256,f=1+r()*5,m=4+r()*24;r()<.28?(e.fillStyle="rgba(104, 82, 66, 0.32)",s.fillStyle="rgba(220, 220, 220, 0.45)"):r()<.65?(e.fillStyle="rgba(84, 90, 96, 0.28)",s.fillStyle="rgba(175, 175, 175, 0.35)"):(e.fillStyle="rgba(155, 162, 168, 0.25)",s.fillStyle="rgba(140, 140, 140, 0.30)"),e.fillRect(u,d,f,m),s.fillRect(u,d,f,m)}const a=new Va(t);a.wrapS=us,a.wrapT=us,a.colorSpace=Ln;const l=new Va(n);return l.wrapS=us,l.wrapT=us,new Xe({map:a,roughnessMap:l,roughness:.72,metalness:.38})}const mn=new be().makeScale(0,0,0);function Rg({fovPaddingDeg:i=22,trailPaddingDeg:t=32,forestPaddingDeg:e=36,forestNearDist:n=16}={}){const s=new Xs,o=new Xs,r=new Xs,a=new be,l=new be,c=new C,u=new xi,d={skiersVisible:0,skiersCulled:0,skiersTrailOnly:0,carriersVisible:0,carriersCulled:0,wheelsVisible:0,wheelsCulled:0,treeChunksVisible:0,treeChunksCulled:0,treesVisible:0,treesCulled:0};function f(y){y.updateMatrixWorld(),y.matrixWorldInverse.copy(y.matrixWorld).invert(),c.setFromMatrixPosition(y.matrixWorld);const x=(I,P,L)=>{const D=Math.min(P,y.fov+I),S=y.near*Math.tan(Yt.degToRad(.5*D))/y.zoom,g=2*S,b=y.aspect*g,F=-.5*b;a.makePerspective(F,F+b,S,S-g,y.near,y.far),l.multiplyMatrices(a,y.matrixWorldInverse),L.setFromProjectionMatrix(l)};x(i,135,s),x(t,145,o),x(e,162,r),d.skiersVisible=0,d.skiersCulled=0,d.skiersTrailOnly=0,d.carriersVisible=0,d.carriersCulled=0,d.wheelsVisible=0,d.wheelsCulled=0,d.treeChunksVisible=0,d.treeChunksCulled=0,d.treesVisible=0,d.treesCulled=0}function m(y,x=.6){return u.set(y,x),s.intersectsSphere(u)}function _(y,x=1.2){return u.set(y,x),o.intersectsSphere(u)}function v(y){return s.intersectsBox(y)}function p(y){return r.intersectsBox(y)||y.distanceToPoint(c)<=n}function h(y,x){const I=y.x-c.x,P=y.y-c.y,L=y.z-c.z;return I*I+P*P+L*L<=x*x}function w(){return{...d}}return{camPos:c,stats:d,updateFromCamera:f,isInVisualView:m,isInTrailView:_,isBoxInVisualView:v,isBoxInForestView:p,isWithinDist:h,getStats:w}}function Xi(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*2),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const d=u.attributes.position.array,f=u.attributes.normal.array,m=u.attributes.uv?u.attributes.uv.array:null,_=u.attributes.position.count;if(n.set(d,a*3),s.set(f,a*3),m&&o.set(m,a*2),u.index){const v=u.index.array;for(let p=0;p<v.length;p++)r[l+p]=v[p]+a;l+=v.length}else{for(let v=0;v<_;v++)r[l+v]=a+v;l+=_}a+=_}const c=new $e;return c.setAttribute("position",new de(n,3)),c.setAttribute("normal",new de(s,3)),c.setAttribute("uv",new de(o,2)),c.setIndex(new de(r,1)),c}function on(i,t,e,n,s,o=6){const r=new C().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new fn(s,n,a,o),c=new C().addVectors(t,e).multiplyScalar(.5),u=new gn().setFromUnitVectors(new C(0,1,0),r.clone().normalize()),d=new be().compose(c,u,new C(1,1,1));l.applyMatrix4(d),i.push(l)}function po(i,t,e,n,s,o,r,a,l=0){const c=new ge(o,r,a);l!==0&&c.rotateZ(l),c.translate(e,n,s),c.applyMatrix4(t),i.push(c)}function Kr(i,t,e,n,s,o,r,a,l,c=!0){const u=t-o.x*r,d=e-o.z*r,f=t+o.x*r,m=e+o.z*r,_=t-o.x*a,v=e-o.z*a,p=t+o.x*a,h=e+o.z*a,w=l?l(_,v):n,y=l?l(p,h):n,x=new C(u,s,d),I=new C(f,s,m),P=new C(_,w-.32,v),L=new C(p,y-.32,h);if(on(i,P,x,.056,.042,4),on(i,L,I,.056,.042,4),on(i,x,I,.044,.044,4),c){const D=x.clone().lerp(I,.28),S=I.clone().lerp(x,.28),g=x.clone().lerp(P,Math.min(.45,.26/Math.max(.4,x.y-P.y))),b=I.clone().lerp(L,Math.min(.45,.26/Math.max(.4,I.y-L.y)));on(i,g,D,.02,.02,4),on(i,b,S,.02,.02,4)}return{lTop:x,rTop:I}}function Pg(i,t,e){const n=new bn,s=[],o=[],r=[],a=[],l=[],c=[],u=[],d=new Xe({color:2385064,roughness:.6,metalness:.34,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),f=new Xe({color:12856102,roughness:.56,metalness:.32,roughnessMap:(t==null?void 0:t.roughnessMap)||null}),m=new Xe({color:2500910,roughness:.55,metalness:.65}),_=new Xe({color:3356477,roughness:.65,metalness:.45}),v=new Xe({color:15231511,roughness:.48,metalness:.12}),p=new Xe({color:16777215,roughness:.46,metalness:.24}),h=new Xe({color:6045995,roughness:.85,metalness:.04}),w=new Xe({color:15857404,roughness:.62,metalness:.02}),y=[],x=new C(0,1,0),I=new be,P=new be;for(const V of i){const W=V.type==="chair_lift",lt=V.type==="rope_tow",rt=W?1.85:lt?.95:1.5,pt=W?.27:lt?.14:.22,Mt=W?.085:.062,tt=W?.055:.04,ut=V.pylons,Ht=[],zt=[];for(let ct=0;ct<ut.length;ct++){const wt=ut[ct],Bt=W&&wt.is_mid_station?.88:rt,Jt=new C(wt.pos[0],wt.pos[1]+Bt,wt.pos[2]),ce=Math.max(0,ct-1),_e=Math.min(ut.length-1,ct+1),le=new C(ut[_e].pos[0]-ut[ce].pos[0],0,ut[_e].pos[2]-ut[ce].pos[2]).normalize(),Pe=new C(-le.z,0,le.x),Ce=Jt.clone().addScaledVector(Pe,-pt),en=Jt.clone().addScaledVector(Pe,pt);if(W){const Re=new C(wt.pos[0],wt.pos[1]-.18,wt.pos[2]),ye=Jt.clone().add(new C(0,-.14,0));on(s,Re,ye,Mt,tt*1.04,6);const Be=Jt.clone().add(new C(0,.03,0));on(o,ye,Be,tt*1.08,tt*1.04,6),on(o,Ce,en,.03,.03,5);const we=Jt.clone().add(new C(0,-.35,0));on(o,we,Ce.clone().lerp(Jt,.25),.019,.019,4),on(o,we,en.clone().lerp(Jt,.25),.019,.019,4)}else if(!lt&&wt.is_station){const Re=Jt.y+.06,ye=.24,Be=pt+.13,we=Be+.12,He=Kr(s,wt.pos[0]+le.x*ye,wt.pos[2]+le.z*ye,wt.pos[1],Re,Pe,Be,we,e,!1),jn=Kr(s,wt.pos[0]-le.x*ye,wt.pos[2]-le.z*ye,wt.pos[1],Re,Pe,Be,we,e,!1);on(s,He.lTop,jn.lTop,.04,.04,4),on(s,He.rTop,jn.rTop,.04,.04,4),I.makeBasis(Pe.clone().negate(),x,le),P.makeTranslation(wt.pos[0],Re+.03,wt.pos[2]);const Je=P.clone().multiply(I),Qe=.44,cn=Be*1.48,tn=ye*2+.3,Ve=Math.cos(Qe)*cn*.5,Cn=Math.sin(Qe)*cn*.5;po(r,Je,-Ve,Cn,0,cn,.028,tn,Qe),po(r,Je,Ve,Cn,0,cn,.028,tn,-Qe),po(a,Je,-Ve,Cn+.036,0,cn*1.04,.052,tn+.03,Qe),po(a,Je,Ve,Cn+.036,0,cn*1.04,.052,tn+.03,-Qe),po(a,Je,0,Cn*2+.044,0,.09,.048,tn+.03,0)}else if(lt){const Re=new C(wt.pos[0],wt.pos[1]-.18,wt.pos[2]);on(s,Re,Jt,Mt,tt,6),on(s,Ce,en,.026,.026,5)}else{const Re=pt+.12,ye=Re+.12;Kr(s,wt.pos[0],wt.pos[2],wt.pos[1],Jt.y,Pe,Re,ye,e,!0)}if(wt.is_station)u.push({liftIdx:y.length,pos:new C(Jt.x,Jt.y-.07,Jt.z),radius:pt*.95,wasVisible:!0});else for(const Re of[Ce,en]){const ye=new fn(.055,.055,.03,10);ye.rotateZ(Math.PI*.5);const Be=new gn().setFromUnitVectors(new C(1,0,0),Pe);ye.applyQuaternion(Be),ye.translate(Re.x,W||lt?Re.y:Re.y-.04,Re.z),l.push(ye)}const Fe=W||lt?.02:-.02;Ht.push(en.clone().add(new C(0,Fe,0))),zt.push(Ce.clone().add(new C(0,Fe,0)))}const kt=ct=>{const wt=[];let Bt=0;const Jt=[0];for(let ce=0;ce<ct.length-1;ce++){const _e=ct[ce],le=ct[ce+1],Pe=_e.distanceTo(le),Ce=4;for(let en=0;en<Ce;en++){const Fe=en/Ce,Re=(en+1)/Ce,ye=new C().lerpVectors(_e,le,Fe),Be=new C().lerpVectors(_e,le,Re),we=.14*Math.sin(Math.PI*Fe)*Math.min(Pe/10,1.4),He=.14*Math.sin(Math.PI*Re)*Math.min(Pe/10,1.4);ye.y-=we,Be.y-=He,on(c,ye,Be,.013,.013,4),wt.length===0&&wt.push(ye.clone()),Bt+=ye.distanceTo(Be),wt.push(Be.clone()),Jt.push(Bt)}}return{samples:wt,cumLens:Jt,totalLen:Bt}},ae=kt(Ht),ie=kt(zt.slice().reverse()),Me=new vi;for(const ct of ae.samples)Me.expandByPoint(ct);for(const ct of ie.samples)Me.expandByPoint(ct);Me.expandByScalar(1.8);const G=W?2.55:lt?1.55:1.65,Pt=Math.max(4,Math.floor(ae.totalLen/G)),J=W?.62:lt?.55:.72;y.push({id:V.id,name:V.name,type:V.type,isChair:W,active:!lt,activeSpeedU:J,poleH:rt,crossHalf:pt,upCable:ae,downCable:ie,bounds:Me,nCarriers:Pt,speedU:lt?0:J,phase:0,carriers:[],midStation:V.mid_station||null})}const L=new fe(Xi(s),d);if(L.castShadow=!0,L.receiveShadow=!0,n.add(L),o.length>0){const V=new fe(Xi(o),f);V.castShadow=!0,V.receiveShadow=!0,n.add(V)}if(r.length>0){const V=new fe(Xi(r),h);V.castShadow=!0,V.receiveShadow=!0,n.add(V)}let D=null;a.length>0&&(D=new fe(Xi(a),w),D.castShadow=!0,D.receiveShadow=!0,n.add(D));const S=new fe(Xi(l),_);S.castShadow=!0,n.add(S);const g=[new fn(1,1,.045,10),new ge(1.92,.024,.14),new ge(.14,.024,1.92),new fn(.24,.24,.075,8)],b=new qn(Xi(g),_,Math.max(1,u.length));b.count=u.length,n.add(b);const F=new fe(Xi(c),m);n.add(F);let O=0,k=0;for(const V of y)V.isChair?k+=V.nCarriers*2:O+=V.nCarriers*2;const B=new fn(.0085,.0085,1,4);B.translate(0,.5,0);const z=new qn(B,_,O),$=new fn(.0145,.0145,1,5);$.translate(0,.5,0);const N=new qn($,v,O),j=new fn(.015,.015,.3,5);j.rotateZ(Math.PI*.5);const it=new qn(j,_,O),at=[];on(at,new C(0,0,-.045),new C(0,0,.045),.015,.015,5),on(at,new C(0,-.025,0),new C(0,-.004,0),.022,.022,6);const vt=[new C(0,-.008,0),new C(-.088,-.042,0),new C(-.088,-.125,0),new C(.104,-.235,0),new C(.104,-.575,0),new C(.075,-.6,0),new C(-.082,-.6,0)];for(let V=0;V<vt.length-1;V++)on(at,vt[V],vt[V+1],.0115,.0115,5);on(at,new C(-.088,-.575,.062),new C(-.088,-.495,.062),.008,.008,4),on(at,new C(-.088,-.495,.062),new C(-.088,-.495,-.064),.008,.008,4),on(at,new C(-.088,-.575,-.064),new C(-.088,-.415,-.064),.008,.008,4),on(at,new C(.088,-.575,-.064),new C(.088,-.415,-.064),.008,.008,4),on(at,new C(-.088,-.415,-.064),new C(.088,-.415,-.064),.008,.008,4);const Et=new ge(.165,.026,.132);Et.translate(0,-.574,0),at.push(Et);for(const V of[-.528,-.492,-.456,-.424]){const W=new ge(.16,.022,.018);W.translate(0,V,-.062),at.push(W)}const X=new qn(Xi(at),p,k),ft=[new mt("#e6b822"),new mt("#266ab8"),new mt("#c92c28")];for(let V=0;V<k;V++)X.setColorAt(V,ft[V%3]);X.instanceColor&&(X.instanceColor.needsUpdate=!0),n.add(z,N,it,X);for(const V of[b,z,N,it,X])V.frustumCulled=!1;let Tt=0,_t=0;for(const V of y)for(let W=0;W<V.nCarriers;W++)V.carriers.push({baseU:W/V.nCarriers,side:"up",instIdx:V.isChair?_t++:Tt++,riders:[],isOccupied:!1,barPos:new C,barYaw:0,wasVisible:!0}),V.carriers.push({baseU:W/V.nCarriers,side:"down",instIdx:V.isChair?_t++:Tt++,riders:[],isOccupied:!1,barPos:new C,barYaw:0,wasVisible:!0});function St(V,W,lt,rt){const pt=(W%1+1)%1*V.totalLen,Mt=V.cumLens;let tt=0,ut=Mt.length-1;for(;tt+1<ut;){const kt=tt+ut>>1;Mt[kt]<=pt?tt=kt:ut=kt}const Ht=Math.max(Mt[ut]-Mt[tt],1e-5),zt=(pt-Mt[tt])/Ht;lt.lerpVectors(V.samples[tt],V.samples[ut],zt),rt.subVectors(V.samples[ut],V.samples[tt]).normalize()}const Ft=new C,q=new C,Nt=new C,Ot=new C,It=new C,A=new gn,Dt=new C(1,1,1),dt=new be,Ut=new C(0,1,0);{let V=!1,W=!1,lt=!1;for(let rt=0;rt<y.length;rt++){const pt=y[rt];if(!pt.active){for(const Mt of pt.carriers)Mt.wasVisible=!1,pt.isChair?(X.setMatrixAt(Mt.instIdx,mn),lt=!0):(z.setMatrixAt(Mt.instIdx,mn),N.setMatrixAt(Mt.instIdx,mn),it.setMatrixAt(Mt.instIdx,mn),W=!0);for(let Mt=0;Mt<u.length;Mt++){const tt=u[Mt];tt.liftIdx===rt&&(A.setFromAxisAngle(Ut,0),Dt.set(tt.radius,1,tt.radius),dt.compose(tt.pos,A,Dt),b.setMatrixAt(Mt,dt),V=!0)}}}V&&(b.instanceMatrix.needsUpdate=!0),W&&(z.instanceMatrix.needsUpdate=!0,N.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=!0),lt&&(X.instanceMatrix.needsUpdate=!0)}function yt(V,W,lt,rt){const pt=(W.baseU+V.phase)%1,Mt=W.side==="up"?V.upCable:V.downCable;if(St(Mt,pt,lt,rt),V.isChair){const kt=Math.atan2(rt.x,rt.z);return A.setFromAxisAngle(Ut,kt),Dt.set(1,1,1),dt.compose(lt,A,Dt),X.setMatrixAt(W.instIdx,dt),"chair"}let tt;W.isOccupied?(Nt.copy(W.barPos),tt=W.barYaw):(Nt.set(lt.x,lt.y-.32,lt.z),tt=Math.atan2(rt.x,rt.z)),It.subVectors(lt,Nt);const ut=Math.max(.05,It.length());It.multiplyScalar(1/ut);const Ht=W.isOccupied?Math.min(.28,ut*.4):Math.min(.18,ut*.55),zt=Math.max(.02,ut-Ht);return A.setFromUnitVectors(Ut,It),Dt.set(1,Ht,1),dt.compose(Nt,A,Dt),N.setMatrixAt(W.instIdx,dt),Ot.copy(Nt).addScaledVector(It,Ht),Dt.set(1,zt,1),dt.compose(Ot,A,Dt),z.setMatrixAt(W.instIdx,dt),A.setFromAxisAngle(Ut,tt),Dt.set(1,1,1),dt.compose(Nt,A,Dt),it.setMatrixAt(W.instIdx,dt),"tbar"}function Vt(V){for(const W of y)!W.active||W.speedU===0||(W.phase=(W.phase+V*W.speedU/W.upCable.totalLen)%1)}function xt(V,W,{hideCarriers:lt=!0}={}){const rt=y.find(ut=>ut.id===V);if(!rt)return!1;const pt=!!W;if(rt.active===pt&&(pt||!lt))return pt;rt.active=pt,rt.speedU=pt?rt.activeSpeedU:0;let Mt=!1,tt=!1;for(const ut of rt.carriers)pt?ut.wasVisible=!1:(ut.isOccupied=!1,ut.riders.length=0,lt?(ut.wasVisible=!1,rt.isChair?(X.setMatrixAt(ut.instIdx,mn),Mt=!0):(z.setMatrixAt(ut.instIdx,mn),N.setMatrixAt(ut.instIdx,mn),it.setMatrixAt(ut.instIdx,mn),tt=!0)):(ut.wasVisible=!0,yt(rt,ut,Ft,q)==="chair"?Mt=!0:tt=!0));return Mt&&(X.instanceMatrix.needsUpdate=!0),tt&&(z.instanceMatrix.needsUpdate=!0,N.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=!0),pt}function R(V){D&&(D.visible=!!V)}function M(V){const W=V==="summer";for(const lt of y)lt.type==="t-bar"&&(W?xt(lt.id,!1,{hideCarriers:!1}):xt(lt.id,!0))}function H(V=null){let W=!1,lt=!1,rt=!1;const pt=(Mt,tt)=>{Mt.isChair?(X.setMatrixAt(tt.instIdx,mn),W=!0):(z.setMatrixAt(tt.instIdx,mn),N.setMatrixAt(tt.instIdx,mn),it.setMatrixAt(tt.instIdx,mn),lt=!0)};for(const Mt of y){if(!Mt.active)continue;if(!(!V||V.isBoxInVisualView(Mt.bounds))){for(const ut of Mt.carriers)ut.wasVisible&&(pt(Mt,ut),ut.wasVisible=!1),V&&V.stats.carriersCulled++;continue}for(const ut of Mt.carriers){const Ht=(ut.baseU+Mt.phase)%1,zt=ut.side==="up"?Mt.upCable:Mt.downCable;if(St(zt,Ht,Ft,q),!(!V||V.isInVisualView(Ft,1.4))){ut.wasVisible&&(pt(Mt,ut),ut.wasVisible=!1),V&&V.stats.carriersCulled++;continue}ut.wasVisible=!0,V&&V.stats.carriersVisible++,yt(Mt,ut,Ft,q)==="chair"?W=!0:lt=!0}}for(let Mt=0;Mt<u.length;Mt++){const tt=u[Mt],ut=y[tt.liftIdx];if(!ut||!ut.active)continue;if(!(!V||V.isInVisualView(tt.pos,1))){tt.wasVisible&&(b.setMatrixAt(Mt,mn),rt=!0,tt.wasVisible=!1),V&&V.stats.wheelsCulled++;continue}tt.wasVisible=!0,V&&V.stats.wheelsVisible++;const zt=ut.phase*ut.upCable.totalLen/tt.radius;A.setFromAxisAngle(Ut,-zt),Dt.set(tt.radius,1,tt.radius),dt.compose(tt.pos,A,Dt),b.setMatrixAt(Mt,dt),rt=!0}rt&&(b.instanceMatrix.needsUpdate=!0),lt&&(z.instanceMatrix.needsUpdate=!0,N.instanceMatrix.needsUpdate=!0,it.instanceMatrix.needsUpdate=!0),W&&(X.instanceMatrix.needsUpdate=!0)}function ot(V,W,lt,rt){const pt=(W.baseU+V.phase)%1,Mt=W.side==="up"?V.upCable:V.downCable;return St(Mt,pt,lt,rt),pt}return{group:n,liftSimData:y,advanceLifts:Vt,updateCarrierVisuals:H,getCarrierPoseInto:ot,sampleCableInto:St,setLiftActive:xt,setSnowVisible:R,setSeason:M}}function $o(i,t=null){let e=0,n=0;for(const m of i)e+=m.geo.attributes.position.count,n+=m.geo.index?m.geo.index.count:m.geo.attributes.position.count;const s=new Float32Array(e*3),o=new Float32Array(e*3),r=t?new Float32Array(e*3):null,a=t?new Float32Array(e*3):null,l=new Float32Array(e),c=new Uint32Array(n);let u=0,d=0;for(let m=0;m<i.length;m++){const _=i[m],v=_.geo,p=v.attributes.position.count;if(s.set(v.attributes.position.array,u*3),o.set(v.attributes.normal.array,u*3),t){const h=t[m].geo;r.set(h.attributes.position.array,u*3),a.set(h.attributes.normal.array,u*3)}if(l.fill(_.part,u,u+p),v.index){const h=v.index.array;for(let w=0;w<h.length;w++)c[d+w]=h[w]+u;d+=h.length}else{for(let h=0;h<p;h++)c[d+h]=u+h;d+=p}u+=p}const f=new $e;return f.setAttribute("position",new de(s,3)),f.setAttribute("normal",new de(o,3)),r&&a&&(f.setAttribute("aSitPos",new de(r,3)),f.setAttribute("aSitNormal",new de(a,3))),f.setAttribute("aPart",new de(l,1)),f.setIndex(new de(c,1)),f}function cr(i,t,e){const n=new fn(i,t,e,4,1);return n.rotateY(Math.PI*.25),n.scale(1.18,1,.76),n.computeVertexNormals(),n}function $r({hasPoles:i,isAero:t,isSnowboarder:e}){const n=[],s=cr(t?.046:.048,t?.06:.064,t?.15:e?.155:.16);s.rotateX(-.08),s.translate(0,.228,-.024),n.push({geo:s,part:1});const o=t?.028:.03,r=t?.105:e?.135:.13,a=new ge(o,r,o);a.rotateZ(-.14),a.rotateX(-.58),a.translate(-.07,.205,.016),n.push({geo:a,part:1});const l=new ge(o,r,o);l.rotateZ(.14),l.rotateX(-.58),l.translate(.07,.205,.016),n.push({geo:l,part:1});const c=e?.038:.036,u=e?.04:.038,d=new ge(c,.092,u);d.rotateX(Math.PI*.5-.06),d.translate(-.032,.146,.02),n.push({geo:d,part:0});const f=new ge(c,.092,u);f.rotateX(Math.PI*.5-.06),f.translate(.032,.146,.02),n.push({geo:f,part:0});const m=new ge(c,.092,u);m.rotateX(-.14),m.translate(-.032,.096,.068),n.push({geo:m,part:0});const _=new ge(c,.092,u);if(_.rotateX(-.14),_.translate(.032,.096,.068),n.push({geo:_,part:0}),i){const p=t?.25:.22,h=new fn(t?.0055:.006,.0045,p,3,1,!0);h.rotateX(1.18),h.translate(-.084,.162,.035),n.push({geo:h,part:0});const w=new fn(t?.0055:.006,.0045,p,3,1,!0);w.rotateX(1.18),w.translate(.084,.162,.035),n.push({geo:w,part:0})}const v=new Ys(.044,0);return v.translate(0,.345,-.015),n.push({geo:v,part:2}),n}function Dg(){const i=new ge(.026,.012,.34);i.translate(-.034,.008,.02);const t=new ge(.026,.012,.34);t.translate(.034,.008,.02);const e=$o([{geo:i,part:0},{geo:t,part:0}]),n=new ge(.095,.014,.35);n.translate(0,.009,0);const s=[],o=cr(.048,.064,.16);o.translate(0,.21,0),s.push({geo:o,part:1});const r=new ge(.03,.13,.03);r.rotateZ(-.26),r.rotateX(-.65),r.translate(-.072,.213,.039),s.push({geo:r,part:1});const a=new ge(.03,.13,.03);a.rotateZ(.26),a.rotateX(-.65),a.translate(.072,.213,.039),s.push({geo:a,part:1});const l=new ge(.036,.076,.038);l.translate(-.032,.118,0),s.push({geo:l,part:0});const c=new ge(.036,.076,.038);c.translate(.032,.118,0),s.push({geo:c,part:0});const u=new ge(.036,.076,.038);u.translate(-.032,.048,0),s.push({geo:u,part:0});const d=new ge(.036,.076,.038);d.translate(.032,.048,0),s.push({geo:d,part:0});const f=new fn(.006,.0045,.22,3,1,!0);f.rotateX(.22),f.translate(-.088,.115,.068),s.push({geo:f,part:0});const m=new fn(.006,.0045,.22,3,1,!0);m.rotateX(.22),m.translate(.088,.115,.068),s.push({geo:m,part:0});const _=new Ys(.044,0);_.translate(0,.335,0),s.push({geo:_,part:2});const v=[],p=cr(.046,.06,.15);p.rotateX(.58),p.translate(0,.185,.03),v.push({geo:p,part:1});const h=new ge(.028,.105,.028);h.rotateZ(-.2),h.rotateX(.6),h.translate(-.068,.212,.045),v.push({geo:h,part:1});const w=new ge(.028,.105,.028);w.rotateZ(.2),w.rotateX(.6),w.translate(.068,.212,.045),v.push({geo:w,part:1});const y=new ge(.036,.072,.038);y.rotateX(-.24),y.translate(-.032,.106,-.014),v.push({geo:y,part:0});const x=new ge(.036,.072,.038);x.rotateX(-.24),x.translate(.032,.106,-.014),v.push({geo:x,part:0});const I=new ge(.036,.072,.038);I.rotateX(-.1),I.translate(-.032,.044,-.002),v.push({geo:I,part:0});const P=new ge(.036,.072,.038);P.rotateX(-.1),P.translate(.032,.044,-.002),v.push({geo:P,part:0});const L=new fn(.0055,.0045,.25,3,1,!0);L.rotateX(Math.PI*.5+.09),L.translate(-.082,.195,-.09),v.push({geo:L,part:0});const D=new fn(.0055,.0045,.25,3,1,!0);D.rotateX(Math.PI*.5+.09),D.translate(.082,.195,-.09),v.push({geo:D,part:0});const S=new Ys(.044,0);S.translate(0,.292,.095),v.push({geo:S,part:2});const g=[],b=cr(.048,.062,.155);b.rotateY(1.32),b.translate(0,.2,0),g.push({geo:b,part:1});const F=new ge(.028,.135,.028);F.rotateX(-1.12),F.translate(.024,.228,.092),g.push({geo:F,part:1});const O=new ge(.028,.135,.028);O.rotateX(1.12),O.translate(-.024,.228,-.092),g.push({geo:O,part:1});const k=new ge(.038,.076,.04);k.rotateX(-.24),k.translate(.006,.106,.062),g.push({geo:k,part:0});const B=new ge(.038,.076,.04);B.rotateX(.24),B.translate(-.006,.106,-.062),g.push({geo:B,part:0});const z=new ge(.038,.076,.04);z.rotateX(-.1),z.translate(.006,.044,.076),g.push({geo:z,part:0});const $=new ge(.038,.076,.04);$.rotateX(.1),$.translate(-.006,.044,-.076),g.push({geo:$,part:0});const N=new Ys(.044,0);return N.translate(0,.322,.016),g.push({geo:N,part:2}),{skisGeo:e,boardGeo:n,stdBodyGeo:$o(s,$r({hasPoles:!0,isAero:!1,isSnowboarder:!1})),aeroBodyGeo:$o(v,$r({hasPoles:!0,isAero:!0,isSnowboarder:!1})),snbBodyGeo:$o(g,$r({hasPoles:!1,isAero:!1,isSnowboarder:!0}))}}function Lg(){const i=new Xe({color:16777215,roughness:.28,metalness:.04});return i.customProgramCacheKey=()=>"person_body_sit_v1",i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
         #endif`)},i}function di(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function zs(i){let t=(i+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}function Fs(i,t,e){return i+zs(t-i)*e}function Ig(i,t,e,n,s=null,o=!1,r=null){var re,pe,Ie;const{liftSimData:a,getCarrierPoseInto:l,sampleCableInto:c}=i,u=t.routes,d=.58,f=1.05,m=.95,_=.55,v=.52,p=.085,h=10;for(const U of a)U.boardOffsetU=U.isChair?0:U.id===5?f:d,U.boardU=U.isChair?0:Math.min(.08,U.boardOffsetU/Math.max(1,U.upCable.totalLen)),U.disembarkU=U.isChair?1-_/Math.max(1,U.upCable.totalLen):U.id===5?1-m/Math.max(1,U.upCable.totalLen):.968,U.tbarBatch={riders:[],slots:[],soloLocked:!1};const w=a.find(U=>U.id===5),y=w?w.upCable.samples[0]:null,x=w?new C().subVectors(w.upCable.samples[1],y).normalize():null,I=x?new C(-x.z,0,x.x).normalize():null,P=new Map;for(const U of a)P.set(U.id,[]);for(const U of u){let nt=U.points.map(se=>new C(se[0],se[1],se[2])),st=U.points.map(se=>se[3]),ht=U.points.map(se=>se.length>4?se[4]:se[3]);if(w&&U.from_lift===5&&nt.length>=4){const se=new C,ee=new C;c(w.upCable,w.disembarkU,se,ee),se.y=e(se.x,se.z),nt=[se,...nt.slice(2)],st=[.24,...st.slice(2)],ht=[.24,...ht.slice(2)]}if(w&&U.to_lift===5&&nt.length>=6){const se=[-2.25,-1.65,-1.15,-.72],ee=[1.02,1.03,1.04,w.boardOffsetU];for(let jt=0;jt<4;jt++){const qt=new C().copy(y).addScaledVector(x,ee[jt]).addScaledVector(I,se[jt]);qt.y=e(qt.x,qt.z),nt[nt.length-4+jt]=qt,st[st.length-4+jt]=.24,ht[ht.length-4+jt]=.24}}const At=[0];let te=0;for(let se=1;se<nt.length;se++)te+=nt[se-1].distanceTo(nt[se]),At.push(te);(re=P.get(U.from_lift))==null||re.push({...U,pts:nt,leftWidths:st,rightWidths:ht,cumLens:At,totalLen:te})}const L=Dg(),D=Lg(),S=new Xe({color:16777215,roughness:.4,metalness:.14}),g=o?144:288,b=o?9:18,F=o?4:6,O=3,k=[],B=[],z=[];for(let U=0;U<g;U++){const nt=U%12,st=U<b&&(nt===3||nt===11),ht=U>=b+F+O&&(nt===3||nt===7||nt===11);st||ht?z.push(U):nt===2||nt===5||nt===9?B.push(U):k.push(U)}const $=k.length+B.length,N=z.length,j=new qn(L.skisGeo,S,$),it=new qn(L.boardGeo,S,N);j.castShadow=!1,it.castShadow=!1;const at=new qn(L.stdBodyGeo,D,k.length),vt=new qn(L.aeroBodyGeo,D,B.length),Et=new qn(L.snbBodyGeo,D,z.length);for(const U of[at,vt,Et])U.castShadow=!0;const X=a[0],ft=[];if(X)for(let U=0;U<X.carriers.length;U+=5)ft.push(X.carriers[U]);const Tt=Math.max(1,ft.length),_t=L.snbBodyGeo.clone(),St=new Float32Array(Tt).fill(1),Ft=new Float32Array(Tt*3);_t.setAttribute("aSit",new Yn(St,1)),_t.setAttribute("aHelmetColor",new Yn(Ft,3));const q=new qn(_t,D,Tt);q.count=ft.length,q.castShadow=!0,q.visible=!1;const Nt=[new mt("#2a8c6c"),new mt("#e05a2b"),new mt("#2c6fb8"),new mt("#d9a326"),new mt("#b83b4a"),new mt("#4a7c59"),new mt("#5a5f6b")],Ot=[new mt("#2b211b"),new mt("#5c402c"),new mt("#8c6745"),new mt("#d94b38"),new mt("#2e5c94")],It=[];for(let U=0;U<ft.length;U++){const nt=ft[U],st=Nt[U%Nt.length],ht=Ot[U*3%Ot.length];q.setColorAt(U,st),Ft[U*3]=ht.r,Ft[U*3+1]=ht.g,Ft[U*3+2]=ht.b,It.push({id:U,slot:U,liftId:0,baseU:nt.baseU,side:nt.side,prevU:(nt.baseU+((X==null?void 0:X.phase)||0))%1,state:"RIDING",isAero:!1,skiPitch:0,pos:new C,yaw:0,wasVisible:!0})}q.instanceColor&&(q.instanceColor.needsUpdate=!0);const A=new bn;A.add(j,it,at,vt,Et,q);const Dt=[new mt("#e21d24"),new mt("#e21d24"),new mt("#c81922"),new mt("#f03a2f"),new mt("#ff5a1f"),new mt("#1d63dc"),new mt("#f2b705"),new mt("#239c88")],dt=[new mt("#aeb7c2"),new mt("#bac2cc"),new mt("#a3acb8"),new mt("#202630"),new mt("#d9232a")],Ut=[new mt("#ff5a1f"),new mt("#1e88e5"),new mt("#fdd835"),new mt("#8e24aa"),new mt("#00acc1")],yt=new Float32Array(k.length*3),Vt=new Float32Array(B.length*3),xt=new Float32Array(z.length*3),R=new Float32Array(k.length),M=new Float32Array(B.length),H=new Float32Array(z.length),ot=new Yn(R,1),V=new Yn(M,1),W=new Yn(H,1);ot.setUsage(Ui),V.setUsage(Ui),W.setUsage(Ui),L.stdBodyGeo.setAttribute("aSit",ot),L.aeroBodyGeo.setAttribute("aSit",V),L.snbBodyGeo.setAttribute("aSit",W);const lt=a.map(()=>[]),rt=a.map(()=>[]),pt=[];function Mt(U,nt){if(U.isChair)return;const st=U.tbarBatch;if(st.riders.length>0){let ht=st.riders.length<=nt.length;for(let At=0;ht&&At<st.riders.length;At++)nt[At]!==st.riders[At]&&(ht=!1);ht||(st.riders.length=0,st.slots.length=0,st.soloLocked=!1)}if(st.riders.length===0&&nt.length>0){const ht=Math.random()<.5?-p:p,At=Math.floor(Math.random()*h)===0;st.riders.push(nt[0]),st.slots.push(ht),st.soloLocked=At,!At&&nt.length>=2&&(st.riders.push(nt[1]),st.slots.push(-ht))}else st.riders.length===1&&!st.soloLocked&&nt.length>=2&&(st.riders.push(nt[1]),st.slots.push(-st.slots[0]))}const tt={std:new Int32Array(k.length),aero:new Int32Array(B.length),snb:new Int32Array(z.length)},ut=new Int32Array($),Ht=new Int32Array(N),zt=(U,nt=!1)=>{const st=P.get(U)||[];if(st.length===0)return P.get(5)[0];if(nt){const ht=st.filter(At=>!At.to_mid_station&&At.to_lift!==7);if(ht.length>0)return ht[Math.floor(Math.random()*ht.length)]}else if(U===0){const ht=st.find(At=>At.to_mid_station);if(ht&&Math.random()<.3)return ht}return st[Math.floor(Math.random()*st.length)]};let kt=0,ae=0,ie=0,Me=0,G=0;const Pt=[],J=[1,2,3,4,5,6].map(U=>{const nt=a[U];if(!nt)return[];const st=nt.carriers.filter(At=>At.side==="up"&&At.baseU>=nt.boardU+.015),ht=Math.max(2,Math.floor(st.length/(o?7:14)));return st.filter((At,te)=>te%ht===0).map(At=>({lid:U,car:At}))});let ct=!0,wt=0;for(;ct;){ct=!1;for(const U of J)wt<U.length&&(Pt.push(U[wt]),ct=!0);wt++}let Bt=0;function Jt(U){U.laneBias=(Math.random()*2-1)*.82,U.driftAmp=.18+Math.random()*.24,U.driftFreq=.045+Math.random()*.065,U.driftPhase=Math.random()*Math.PI*2}for(let U=0;U<g;U++){const nt=U%12,st=U<b&&(nt===3||nt===11)||U>=b+F+O&&(nt===3||nt===7||nt===11),ht=!st&&(nt===2||nt===5||nt===9),At=st?"snb":ht?"aero":"std",te=st?.45+Math.random()*.48:ht?.05+Math.random()*.14:.1+Math.random()*.88,se=Dt[U%Dt.length],ee=dt[U%dt.length];let jt=0,qt=0;At==="snb"?(jt=ie++,qt=G++,tt.snb[jt]=U,Ht[qt]=U,Et.setColorAt(jt,se),xt[jt*3]=ee.r,xt[jt*3+1]=ee.g,xt[jt*3+2]=ee.b,it.setColorAt(qt,Ut[U%Ut.length])):(qt=Me++,ut[qt]=U,j.setColorAt(qt,ht?new mt("#d4242b"):new mt("#1a2029")),At==="aero"?(jt=ae++,tt.aero[jt]=U,vt.setColorAt(jt,se),Vt[jt*3]=ee.r,Vt[jt*3+1]=ee.g,Vt[jt*3+2]=ee.b):(jt=kt++,tt.std[jt]=U,at.setColorAt(jt,se),yt[jt*3]=ee.r,yt[jt*3+1]=ee.g,yt[jt*3+2]=ee.b));const ne={id:U,role:At,isAero:ht,isSnowboarder:st,swivelTrait:te,modelSlot:jt,gearSlot:qt,state:"SKIING",liftId:1,carrier:null,slotOffset:0,route:null,dist:0,speed:st?1.08-te*.3+Math.random()*.14:ht?1.38+Math.random()*.3:1.24-te*.5+Math.random()*.14,slalomAmp:st?.55+te*.65:ht?.1+te*.45:.2+te*1.05,slalomPhase:Math.random()*Math.PI*2,slalomFreq:st?.52+te*.48:ht?.5+te*.4:.62+te*.88,rollGain:st?.26+te*.16:ht?.08:.14+te*.24,pos:new C,yaw:0,bodyYaw:0,roll:0,terrainRoll:0,skiPitch:0,curLat:0,laneBias:0,driftAmp:.25,driftFreq:.07,driftPhase:0,stateTimer:0,pauseCooldown:8+Math.random()*24,resumeBlend:0,accelTimer:0,accelDuration:2.8,brakeStartYaw:0,brakeTargetYaw:0,queueSnap:!1,wasVisible:!0,hasLastTrail:!1,lastTrailPos:new C,lastTrailWidth:st?.15:.11,lastTrailSlip:0,sprayAccum:Math.random()};Jt(ne);const ze=b+F+O,Wt=ze+Math.min(Pt.length,o?42:84),T=g-(o?16:36);if(U<b){const me=a[0].carriers.filter(Ke=>Ke.side==="up"),qe=me[Math.floor(U*me.length/b)%me.length];ne.state="RIDING",ne.liftId=0,ne.carrier=qe,ne.slotOffset=0,qe.riders.push(ne)}else if(U<b+F){const Se=(P.get(0)||[]).find(me=>me.to_mid_station)||zt(0,!1);ne.state="SKIING",ne.route=Se,ne.dist=((U-b)/F+.08)*Se.totalLen*.8}else if(U<ze&&((pe=a[0])!=null&&pe.midStation))ne.state="QUEUE_MID",ne.liftId=0,ne.queueSnap=!0,rt[0].push(ne);else if(U<Wt){const Se=Pt[Bt],me=Math.random()<.5?-p:p;Se.car.riders.length===0?(ne.slotOffset=me,Se.car.riders.push(ne),Math.floor(Math.random()*h)!==0&&U+1<Wt||Bt++):(ne.slotOffset=-Se.car.riders[0].slotOffset,Se.car.riders.push(ne),Bt++),ne.state="RIDING",ne.liftId=Se.lid,ne.carrier=Se.car}else if(U<T){const Se=[1,2,3,4,5,6],me=[0,1,2,3,4,5,6],qe=st?Se[U%Se.length]:me[U%me.length],Ke=zt(qe,st);ne.state="SKIING",ne.route=Ke,ne.dist=U*.6180339887%1*Ke.totalLen*.88}else{const Se=[1,2,3,4,5,6][U%6];ne.state="QUEUE",ne.liftId=Se,ne.queueSnap=!0,lt[Se].push(ne)}pt.push(ne)}for(const U of a)Mt(U,lt[U.id]);L.stdBodyGeo.setAttribute("aHelmetColor",new Yn(yt,3)),L.aeroBodyGeo.setAttribute("aHelmetColor",new Yn(Vt,3)),L.snbBodyGeo.setAttribute("aHelmetColor",new Yn(xt,3));for(const U of[j,it,at,vt,Et])U.instanceColor&&(U.instanceColor.needsUpdate=!0);const ce=new C,_e=new C,le={leftW:.5,rightW:.5};function Pe(U,nt,st,ht,At=le){const te=U.cumLens,se=Math.max(0,Math.min(U.totalLen,nt));let ee=0,jt=te.length-1;for(;ee+1<jt;){const ze=ee+jt>>1;te[ze]<=se?ee=ze:jt=ze}const qt=Math.max(te[jt]-te[ee],1e-5),ne=(se-te[ee])/qt;return st.lerpVectors(U.pts[ee],U.pts[jt],ne),ht.subVectors(U.pts[jt],U.pts[ee]).normalize(),At.leftW=U.leftWidths[ee]*(1-ne)+U.leftWidths[jt]*ne,At.rightW=U.rightWidths[ee]*(1-ne)+U.rightWidths[jt]*ne,.5*(At.leftW+At.rightW)}const Ce=new C,en=new C,Fe=new C,Re=new C,ye=new C,Be=new C,we=new C,He=new C,jn=new C,Je=new gn,Qe=new Zn(0,0,0,"YXZ"),cn=new C(1,1,1),tn=new be,Ve={y:0,pitch:0,terrainRoll:0};function Cn(U,nt,st,ht=Ve){const At=Math.sin(st),te=Math.cos(st),se=te,ee=-At,jt=e(U,nt),qt=e(U+At*.16,nt+te*.16),ne=e(U-At*.16,nt-te*.16),ze=e(U+se*.048,nt+ee*.048),Wt=e(U-se*.048,nt-ee*.048);return ht.pitch=Math.atan2(ne-qt,.32),ht.terrainRoll=Math.atan2(ze-Wt,.096),ht.y=Math.max(jt,.5*(qt+ne),.5*(Wt+ze))+.016,ht}for(const U of a){if(U.midCableU=-1,U.midApproachRoute=(P.get(U.id)||[]).find(ee=>ee.to_mid_station)||null,!((Ie=U.midStation)!=null&&Ie.board_pos))continue;const[nt,,st]=U.midStation.board_pos,ht=U.upCable.samples,At=U.upCable.cumLens;let te=1/0,se=0;for(let ee=0;ee<ht.length;ee++){const jt=ht[ee].x-nt,qt=ht[ee].z-st,ne=jt*jt+qt*qt;ne<te&&(te=ne,se=ee)}U.midCableU=At[se]/Math.max(U.upCable.totalLen,1e-4)}function ps(U,nt,st){if(nt===0||!U.midApproachRoute){const te=Math.max(.02,U.midCableU-5e-4);c(U.upCable,te,Fe,Re);const se=Math.hypot(Re.x,Re.z)||1,ee=Re.x/se,jt=Re.z/se;return st.set(Fe.x,e(Fe.x,Fe.z),Fe.z),Math.atan2(ee,jt)}const ht=U.midApproachRoute,At=Math.max(.5,ht.totalLen-.35-(nt-1)*.32);return Pe(ht,At,ce,_e),st.set(ce.x,e(ce.x,ce.z),ce.z),Math.atan2(_e.x,_e.z)}function oi(U,nt,st){const ht=U.upCable.samples[0];return ye.subVectors(U.upCable.samples[1],ht).normalize(),Be.set(-ye.z,0,ye.x).normalize(),st.copy(ht).addScaledVector(ye,U.boardOffsetU).addScaledVector(Be,nt),Math.atan2(ye.x,ye.z)}function bi(U,nt,st,ht){if(!s)return;if(!U.hasLastTrail){U.lastTrailPos.copy(U.pos),U.lastTrailWidth=nt,U.lastTrailSlip=0,U.hasLastTrail=!0;return}const At=U.pos.x-U.lastTrailPos.x,te=U.pos.z-U.lastTrailPos.z;if(At*At+te*te>=.045){const ee=Math.atan2(At,te),jt=Math.min(Math.abs(zs(U.yaw-ee)),Math.PI*.5),qt=Math.sin(jt),ne=Math.cos(jt),ze=Math.abs(U.roll),Wt=U.isSnowboarder?.38:.36,T=Math.max(nt,Math.min(U.isSnowboarder?.4:.38,nt*ne+Wt*qt+ze*.05)),Se=Math.min(1,qt*1.35+ze*.25);s.addTrailSegment(U.lastTrailPos.x,U.lastTrailPos.y,U.lastTrailPos.z,U.pos.x,U.pos.y,U.pos.z,U.lastTrailWidth,T,st,ht,U.isSnowboarder,U.lastTrailSlip,Se),U.lastTrailPos.copy(U.pos),U.lastTrailWidth=T,U.lastTrailSlip=Se}}const E=r?r.maxDist:0,K=E*E;function et(U,nt,st,ht,At,te,se=0,ee=.25){if(!r||!ht)return;const jt=U.pos.x-ht.x,qt=U.pos.y-ht.y,ne=U.pos.z-ht.z;if(jt*jt+qt*qt+ne*ne>K)return;const ze=se>0?di(.55,1.3,At):di(.92,1.78,At),Wt=se>0?1:di(.07,.22,ee),T=Math.pow(ze,1.35)*(.12+.88*Wt),Se=te+Math.abs(U.roll)*.65,me=se>0?Math.max(.75,di(.15,.65,Se)):Math.pow(di(.24,.78,Se),1.45),qe=T*(.04+1.25*me+se*.75);if(qe<.1)return;U.sprayAccum+=nt*(26+84*qe),U.sprayAccum>10&&(U.sprayAccum=10);const Ke=Math.floor(U.sprayAccum);if(Ke<=0)return;U.sprayAccum-=Ke;const Hn=Math.sin(U.yaw),$t=Math.cos(U.yaw),Ze=$t,Le=-Hn,Ee=Math.cos(U.skiPitch),Ne=Math.sin(U.skiPitch),xn=-Ee*Hn,nn=Ne,sn=-Ee*$t,Ue=U.isSnowboarder?.178:.155,Sn=Math.min(1.6,At/1.35);for(let rn=0;rn<Ke;rn++){const yn=(rn+.5)/Ke,Kn=At*nt*yn,Bn=st-nt*yn,zn=Ue+Math.random()*.018+Kn,$n=U.isSnowboarder?(Math.random()-.5)*.075:((rn&1)===0?-.034:.034)+(Math.random()-.5)*.018,Ei=U.pos.x+xn*zn+Ze*$n,ri=U.pos.z+sn*zn+Le*$n,Rn=e(Ei,ri)+.008,wn=(.14+Math.random()*.14+.18*qe)*Sn,Ti=(Math.random()-.5)*.03,Jn=xn*wn+Ze*Ti,Y=nn*wn,bt=sn*wn+Le*Ti,Ct=.03+.024*Math.min(1.2,qe),gt=.26+.28*Math.min(1.2,qe),Rt=Math.min(.64,.28+.34*qe);r.emit(Ei,Rn,ri,Jn,Y,bt,Ct,gt,Rt,Bn)}}let Q="winter";function Z(U=null,nt=-1){if(!X)return;let st=!1;for(let ht=0;ht<It.length;ht++){const At=It[ht],te=(At.baseU+X.phase)%1;te<At.prevU&&(At.side=At.side==="up"?"down":"up"),At.prevU=te;const se=At.side==="up"?X.upCable:X.downCable;if(c(se,te,Ce,en),At.pos.set(Ce.x,Ce.y-.688,Ce.z),!(At.id===nt||!U||U.isInVisualView(Ce,1.8))){At.wasVisible&&(q.setMatrixAt(At.slot,mn),At.wasVisible=!1,st=!0),U&&U.stats.skiersCulled++;continue}At.wasVisible=!0,U&&U.stats.skiersVisible++,At.yaw=Math.atan2(en.x,en.z),Qe.set(0,At.yaw,0,"YXZ"),Je.setFromEuler(Qe),tn.compose(At.pos,Je,cn),q.setMatrixAt(At.slot,tn),st=!0}st&&(q.instanceMatrix.needsUpdate=!0)}function Lt(U){Q=U==="summer"?"summer":"winter";const nt=Q==="summer";if(j.visible=!nt,it.visible=!nt,at.visible=!nt,vt.visible=!nt,Et.visible=!nt,q.visible=nt,nt&&X)for(let st=0;st<It.length;st++)It[st].wasVisible=!1,It[st].prevU=(It[st].baseU+X.phase)%1;else for(let st=0;st<pt.length;st++)pt[st].wasVisible=!1}function Gt(U,nt=0,st=null,ht=null,At=-1){var ze;if(Q==="summer"){Z(ht,At);return}let te=!1,se=!1,ee=!1,jt=!1,qt=!1;const ne=Wt=>{Wt.isSnowboarder?(it.setMatrixAt(Wt.gearSlot,mn),se=!0):(j.setMatrixAt(Wt.gearSlot,mn),te=!0),Wt.role==="snb"?(Et.setMatrixAt(Wt.modelSlot,mn),qt=!0):Wt.role==="aero"?(vt.setMatrixAt(Wt.modelSlot,mn),jt=!0):(at.setMatrixAt(Wt.modelSlot,mn),ee=!0)};for(const Wt of a)for(const T of Wt.carriers)T.isOccupied=!1;for(const Wt of a){if(!Wt.active)continue;const T=lt[Wt.id],Se=rt[Wt.id],me=Wt.midCableU;if(!(T.length===0&&Se.length===0))for(const qe of Wt.carriers){if(qe.side!=="up"||qe.riders.length>0)continue;const Ke=l(Wt,qe,Ce,en),Hn=Math.min(.028,.85/Math.max(1,Wt.upCable.totalLen));if(T.length>0&&(Wt.isChair?Ke<.045:Ke>=Wt.boardU&&Ke<=Wt.boardU+Hn)){if(Wt.isChair){const $t=T.shift();$t.state="RIDING",$t.liftId=Wt.id,$t.carrier=qe,$t.slotOffset=0,$t.hasLastTrail=!1,$t.queueSnap=!1,qe.riders.push($t)}else if(Mt(Wt,T),Wt.tbarBatch.riders.length>0){const $t=Wt.tbarBatch.riders[0];oi(Wt,Wt.tbarBatch.slots[0],we);const Ze=Math.hypot($t.pos.x-we.x,$t.pos.z-we.z);if($t.queueSnap||Ze<.4){let Le=1;if(Wt.tbarBatch.riders.length===2&&T.length>=2){const Ee=Wt.tbarBatch.riders[1];oi(Wt,Wt.tbarBatch.slots[1],we);const Ne=Math.hypot(Ee.pos.x-we.x,Ee.pos.z-we.z);(Ee.queueSnap||Ne<.6)&&(Le=2)}for(let Ee=0;Ee<Le&&T.length>0;Ee++){const Ne=T.shift();Ne.state="RIDING",Ne.liftId=Wt.id,Ne.carrier=qe,Ne.slotOffset=Wt.tbarBatch.slots[Ee],Ne.hasLastTrail=!1,Ne.queueSnap=!1,qe.riders.push(Ne)}Wt.tbarBatch.riders.length=0,Wt.tbarBatch.slots.length=0,Wt.tbarBatch.soloLocked=!1,Mt(Wt,T)}}}else if(Se.length>0&&me>0&&Ke>=me+3e-4&&Ke<=me+.0028){const $t=Se[0];ps(Wt,0,we);const Ze=Math.hypot($t.pos.x-we.x,$t.pos.z-we.z);if($t.queueSnap||Ze<.25){const Le=Se.shift();Le.state="RIDING",Le.liftId=Wt.id,Le.carrier=qe,Le.slotOffset=0,Le.hasLastTrail=!1,Le.queueSnap=!1,qe.riders.push(Le)}}if(T.length===0&&Se.length===0)break}}for(let Wt=0;Wt<pt.length;Wt++){const T=pt[Wt],Se=T.id===At;let me=!0,qe=0,Ke=T.yaw,Hn=0;if(T.state==="QUEUE"){const $t=a[T.liftId],Ze=lt[T.liftId];Mt($t,Ze);const Le=Math.max(0,Ze.indexOf(T)),Ee=$t.upCable.samples[0];ye.subVectors($t.upCable.samples[1],Ee).normalize(),Be.set(-ye.z,0,ye.x).normalize();let Ne=Math.atan2(ye.x,ye.z);if($t.isChair)we.copy(Ee).addScaledVector(ye,-.35-Le*.22).addScaledVector(Be,Le%2===0?-.07:.07);else{const Ue=$t.tbarBatch.riders.indexOf(T);if(Ue>=0)we.copy(Ee).addScaledVector(ye,$t.boardOffsetU).addScaledVector(Be,$t.tbarBatch.slots[Ue]);else{const Sn=Math.max(0,Le-$t.tbarBatch.riders.length),rn=$t.id===5,yn=rn?-1:1,Kn=rn?.68:.52,Bn=Math.floor(Sn/2),zn=Sn%2,$n=yn*(Kn+Bn*.24),Ei=$t.boardOffsetU+(zn===0?.09:-.09)-Bn*.025;we.copy(Ee).addScaledVector(ye,Ei).addScaledVector(Be,$n),Ne=Math.atan2(ye.x*.88-yn*Be.x*.48,ye.z*.88-yn*Be.z*.48)}}const xn=we.x-T.pos.x,nn=we.z-T.pos.z,sn=Math.hypot(xn,nn);if(T.queueSnap||sn<.012)T.pos.copy(we),T.yaw=Ne,T.queueSnap=!1;else if($t.isChair){const Ue=Math.min(1,U*6);T.pos.lerp(we,Ue),T.yaw=Fs(T.yaw,Ne,Ue)}else{const Ue=Math.min(sn,U*1.15);T.pos.x+=xn/sn*Ue,T.pos.z+=nn/sn*Ue,T.yaw=Fs(T.yaw,Ne,Math.min(1,U*7.5))}T.bodyYaw=T.yaw,T.roll=0,T.hasLastTrail=!1,me=Se||!ht||ht.isInVisualView(T.pos,1.2),me&&(Cn(T.pos.x,T.pos.z,T.yaw),T.pos.y=Ve.y,T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll)}else if(T.state==="QUEUE_MID"){const $t=a[T.liftId],Ze=Math.max(0,rt[T.liftId].indexOf(T)),Le=ps($t,Ze,we);if(T.queueSnap||T.pos.distanceToSquared(we)<1e-4)T.pos.copy(we),T.yaw=Le,T.queueSnap=!1;else{const Ee=Math.min(1,U*4.5);T.pos.lerp(we,Ee),T.yaw=Fs(T.yaw,Le,Ee)}T.bodyYaw=T.yaw,T.roll=0,T.hasLastTrail=!1,me=Se||!ht||ht.isInVisualView(T.pos,1.2),me&&(Cn(T.pos.x,T.pos.z,T.yaw),T.pos.y=Ve.y,T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll)}else if(T.state==="RIDING"){const $t=a[T.liftId],Ze=T.carrier,Le=l($t,Ze,Ce,en);if(Le>$t.disembarkU)Ze.riders=Ze.riders.filter(Ee=>Ee!==T),T.carrier=null,T.state="SKIING",T.route=zt($t.id,T.isSnowboarder),T.dist=0,T.accelDuration=2,T.accelTimer=2,T.slalomPhase=Math.random()*Math.PI*2,T.pauseCooldown=10+Math.random()*20,T.hasLastTrail=!1,Jt(T),me=Se||!ht||ht.isInVisualView(T.pos,1.2);else if(me=Se||!ht||ht.isInVisualView(Ce,1.8),!me)T.pos.copy(Ce),T.hasLastTrail=!1;else if($t.isChair){Hn=1;const Ee=Math.atan2(en.x,en.z),Ne=Math.sin(Ee),xn=Math.cos(Ee);T.yaw=Ee,T.bodyYaw=Ee,Ke=T.isSnowboarder?Ee+Math.PI*.47:Ee,T.skiPitch=T.isSnowboarder?.05:.18,T.terrainRoll=T.isSnowboarder?.22:0,T.roll=0,T.pos.set(Ce.x+Ne*.072,Ce.y-.635,Ce.z+xn*.072),jn.set(Ce.x,Ce.y-.688,Ce.z),T.hasLastTrail=!1}else{const Ee=di($t.boardU,$t.boardU+.035,Le)*(1-di($t.disembarkU-.015,$t.disembarkU,Le)),Ne=v*Ee/$t.upCable.totalLen,xn=Math.max(0,Le-Ne);c($t.upCable,xn,Fe,Re);const nn=Math.hypot(Re.x,Re.z)||1,sn=Re.x/nn,Ue=Re.z/nn,Sn=-Ue,rn=sn,yn=Fe.x+Sn*T.slotOffset,Kn=Fe.z+rn*T.slotOffset;if(T.yaw=Math.atan2(sn,Ue),T.bodyYaw=T.yaw,Cn(yn,Kn,T.yaw),T.pos.set(yn,Ve.y,Kn),T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll,T.roll=0,!Ze.isOccupied){const Bn=Fe.x-sn*.055,zn=Fe.z-Ue*.055,$n=e(Bn,zn);Ze.barPos.set(Bn,$n+.19,zn),Ze.barYaw=T.yaw,Ze.isOccupied=!0}}}else if(T.state==="BRAKING"){const $t=T.route,Ze=.7;T.stateTimer-=U;const Le=Math.max(0,Math.min(1,1-T.stateTimer/Ze)),Ee=di(0,1,Le);T.dist=Math.min($t.totalLen-.5,T.dist+U*T.speed*.48*(1-Ee)),Pe($t,T.dist,ce,_e,le),Be.set(-_e.z,0,_e.x).normalize();const Ne=Math.min(1,Math.min(T.dist/2.2,($t.totalLen-T.dist)/2.2)),xn=Yt.clamp(T.curLat,-Math.max(0,le.leftW-.16)*Ne,Math.max(0,le.rightW-.16)*Ne),nn=ce.x+Be.x*xn,sn=ce.z+Be.z*xn;T.pos.set(nn,ce.y,sn),me=Se||!ht||ht.isInVisualView(T.pos,1.2);const Ue=me||!ht||ht.isInTrailView(T.pos,1.5);if(me||Ue){T.yaw=Fs(T.brakeStartYaw,T.brakeTargetYaw,Ee),T.bodyYaw=T.yaw;const Sn=Math.sign(zs(T.brakeTargetYaw-T.brakeStartYaw))||1;if(T.roll=-Sn*.34*Math.sin(Le*Math.PI),me){Cn(nn,sn,T.yaw),T.pos.y=Ve.y,T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll,bi(T,T.isSnowboarder?.18:.14,.78,nt),n(nn,sn,He);const rn=Math.hypot(He.x,He.z);let yn=.85;if(rn>.04){const Kn=He.x/rn,Bn=He.z/rn;yn=Math.abs(Math.sin(T.yaw)*Bn-Math.cos(T.yaw)*Kn)}et(T,U,nt,st,T.speed*Math.max(.25,1-Ee),yn,.55)}else T.pos.y=e(nn,sn)+.016,bi(T,T.isSnowboarder?.18:.14,.78,nt),ht&&ht.stats.skiersTrailOnly++}else T.hasLastTrail=!1;T.stateTimer<=0&&(T.state="RESTING",T.stateTimer=3+Math.random()*2.5,T.yaw=T.brakeTargetYaw,T.bodyYaw=T.yaw,T.roll=0)}else if(T.state==="RESTING")T.stateTimer-=U,me=Se||!ht||ht.isInVisualView(T.pos,1.2),me&&(Cn(T.pos.x,T.pos.z,T.yaw),T.pos.y=Ve.y,T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll,T.roll=0,T.bodyYaw=T.yaw+Math.sin(nt*1.15+T.slalomPhase)*.18,T.isSnowboarder&&(qe=-.045)),T.stateTimer<=0&&(T.state="SKIING",T.resumeBlend=.9,T.accelDuration=2.8,T.accelTimer=2.8,T.pauseCooldown=28+Math.random()*26,T.hasLastTrail=!1);else{const $t=T.route,Ze=Pe($t,T.dist,ce,_e),Le=Math.max(.75,Math.min(1.6,1-_e.y*1.4)),Ee=Math.cos(T.dist*T.slalomFreq+T.slalomPhase),Ne=1-(T.isAero?.03:.18*T.swivelTrait*Math.abs(Ee));let xn=1;if(T.accelTimer>0){T.accelTimer=Math.max(0,T.accelTimer-U);const Ct=1-T.accelTimer/Math.max(.01,T.accelDuration);xn=.1+.9*di(0,1,Ct)}const nn=T.speed*Le*Ne*xn;T.dist+=U*nn;const sn=$t.to_mid_station?Math.max($t.totalLen-4.2,$t.totalLen-(rt[$t.to_lift].length>0?.35+(rt[$t.to_lift].length-1)*.32:0)):$t.totalLen;if(T.dist>=sn){if(T.hasLastTrail=!1,!T.isSnowboarder&&$t.to_mid_station&&((ze=a[$t.to_lift])!=null&&ze.midStation)){T.state="QUEUE_MID",T.liftId=$t.to_lift,T.queueSnap=!1,rt[$t.to_lift].push(T);continue}let Ct=$t.to_lift;if(T.isSnowboarder&&Ct===7)Ct=[1,5,6][Wt%3];else if(Ct===2&&Math.random()<.38)Ct=Math.random()<.5?3:6;else if(T.id<b&&!T.isSnowboarder){const Rt=a[0].carriers.find(Qt=>Qt.side==="up"&&Qt.riders.length===0);if(Rt){T.state="RIDING",T.liftId=0,T.carrier=Rt,T.slotOffset=0,Rt.riders.push(T);continue}}T.state="QUEUE",T.liftId=Ct,T.queueSnap=!1,lt[Ct].push(T),Mt(a[Ct],lt[Ct]);continue}const Ue=Pe($t,T.dist,ce,_e,le);Be.set(-_e.z,0,_e.x).normalize();const Sn=Math.min(1,Math.min(T.dist/3.2,($t.totalLen-T.dist)/3.2)),rn=di(.08,.35,Ue),yn=.5*(le.rightW-le.leftW),Kn=Yt.clamp(T.laneBias+T.driftAmp*Math.sin(T.dist*T.driftFreq+T.driftPhase),-.92,.92),Bn=(yn+Kn*Ue*.86)*rn*Sn,zn=Math.min(.85,Math.max(.24,Ue*.42))*T.slalomAmp*rn*Sn,$n=Math.sin(T.dist*T.slalomFreq+T.slalomPhase),Ei=Math.cos(T.dist*T.slalomFreq+T.slalomPhase),ri=Bn+$n*zn,Rn=Math.max(0,le.leftW-.16)*Sn*rn,wn=Math.max(0,le.rightW-.16)*Sn*rn,Ti=Yt.clamp(ri,-Rn,wn);T.curLat=Ti;const Jn=ce.x+Be.x*Ti,Y=ce.z+Be.z*Ti;T.pos.set(Jn,ce.y,Y),me=Se||!ht||ht.isInVisualView(T.pos,1.2);const bt=me||!ht||ht.isInTrailView(T.pos,1.5);if(me||bt){const Ct=T.driftAmp*T.driftFreq*Math.cos(T.dist*T.driftFreq+T.driftPhase)*Ue*.86*rn*Sn,gt=Ei*T.slalomFreq*zn,Rt=Ct+gt,Qt=Math.atan2(_e.x,_e.z),Oe=Qt-Math.atan2(Yt.clamp(Rt,-1.25,1.25),1),je=T.isAero?.08:T.isSnowboarder?.22:.13+T.swivelTrait*.16,kn=(T.dist+nn*je)*T.slalomFreq+T.slalomPhase,In=Math.cos(kn),un=Math.sin(kn),Mi=In*T.slalomFreq*zn,ai=Qt-Math.atan2(Yt.clamp(Ct+Mi,-1.25,1.25),1);if(T.resumeBlend>0){T.resumeBlend=Math.max(0,T.resumeBlend-U);const li=1-T.resumeBlend/.9;T.yaw=Fs(T.brakeTargetYaw,ai,di(0,1,li))}else T.yaw=ai;T.bodyYaw=T.isSnowboarder?T.yaw:Fs(Oe,T.yaw,.58),T.roll=-un*T.rollGain*Sn*rn;const ms=Math.abs(zs(T.yaw-Oe)),Ai=Math.min(1,Math.sin(Math.min(ms,Math.PI*.5))*1.4+Math.abs(T.roll)*1.6);if(me){if(Ue<.1){const vr=e(Jn,Y);T.pos.y=Math.max(vr+.014,ce.y),T.skiPitch=-Math.asin(Yt.clamp(_e.y,-.5,.5)),T.terrainRoll=0}else Cn(Jn,Y,T.yaw),T.pos.y=Ve.y,T.skiPitch=Ve.pitch,T.terrainRoll=Ve.terrainRoll;bi(T,T.isSnowboarder?.15:.11,.34+Ai*.35,nt),n(Jn,Y,He);const li=Math.hypot(He.x,He.z);let dl=Math.abs(Ei)*.55;if(li>.04){const vr=He.x/li,Uu=He.z/li;dl=Math.abs(Math.sin(T.yaw)*Uu-Math.cos(T.yaw)*vr)}const Iu=Math.max(0,-_e.y);et(T,U,nt,st,nn,dl,0,Iu)}else T.resumeBlend>0&&(T.resumeBlend=Math.max(0,T.resumeBlend-U)),T.pos.y=Ue<.1?Math.max(e(Jn,Y)+.014,ce.y):e(Jn,Y)+.016,bi(T,T.isSnowboarder?.15:.11,.34+Ai*.35,nt),ht&&ht.stats.skiersTrailOnly++}else T.resumeBlend>0&&(T.resumeBlend=Math.max(0,T.resumeBlend-U)),T.hasLastTrail=!1;if(T.pauseCooldown-=U,T.pauseCooldown<=0&&T.resumeBlend<=0&&Ze>.35&&T.dist>5&&T.dist<$t.totalLen-16){const Ct=T.isAero?.012:.032;if(Math.random()<Ct*U&&(n(Jn,Y,He),Math.hypot(He.x,He.z)>.08)){const Rt=Math.atan2(He.x,He.z),Qt=Rt+Math.PI*.5,Oe=Rt-Math.PI*.5,je=Math.abs(zs(Qt-T.yaw))<=Math.abs(zs(Oe-T.yaw));T.brakeStartYaw=T.yaw,T.brakeTargetYaw=je?Qt:Oe,T.state="BRAKING",T.stateTimer=.7}}}if(!me){T.wasVisible&&(ne(T),T.wasVisible=!1),ht&&ht.stats.skiersCulled++;continue}T.wasVisible=!0,ht&&ht.stats.skiersVisible++,Qe.set(T.skiPitch,Hn?Ke:T.yaw,T.terrainRoll+T.roll*.25,"YXZ"),Je.setFromEuler(Qe),tn.compose(T.pos,Je,cn),T.isSnowboarder?(it.setMatrixAt(T.gearSlot,tn),se=!0):(j.setMatrixAt(T.gearSlot,tn),te=!0),Qe.set(0,T.bodyYaw,T.roll*.65,"YXZ"),Je.setFromEuler(Qe),Hn?tn.compose(jn,Je,cn):(we.set(T.pos.x,T.pos.y+qe,T.pos.z),tn.compose(we,Je,cn)),T.role==="snb"?(Et.setMatrixAt(T.modelSlot,tn),H[T.modelSlot]=Hn,qt=!0):T.role==="aero"?(vt.setMatrixAt(T.modelSlot,tn),M[T.modelSlot]=Hn,jt=!0):(at.setMatrixAt(T.modelSlot,tn),R[T.modelSlot]=Hn,ee=!0)}te&&(j.instanceMatrix.needsUpdate=!0),se&&(it.instanceMatrix.needsUpdate=!0),ee&&(at.instanceMatrix.needsUpdate=!0,ot.needsUpdate=!0),jt&&(vt.instanceMatrix.needsUpdate=!0,V.needsUpdate=!0),qt&&(Et.instanceMatrix.needsUpdate=!0,W.needsUpdate=!0)}const Zt=new xi(new C(0,35,0),320);for(const U of[j,it,at,vt,Et,q])U.boundingSphere=Zt;const Kt=[at,vt,Et,j,it,q];function ve(U,nt){return nt==null||nt<0?-1:U===q?Q==="summer"&&nt<It.length?nt:-1:Q==="summer"?-1:U===at?tt.std[nt]??-1:U===vt?tt.aero[nt]??-1:U===Et?tt.snb[nt]??-1:U===j?ut[nt]??-1:U===it?Ht[nt]??-1:-1}function xe(){return Q==="summer"?It:pt}function oe(U){var st,ht,At;if(Q==="summer")return It[U]?`Riding ${((st=a[0])==null?void 0:st.name)||"Lift"}`:"";const nt=pt[U];return nt?nt.state==="RIDING"?`Riding ${((ht=a[nt.liftId])==null?void 0:ht.name)||"Lift"}`:nt.state==="QUEUE_MID"?"Waiting at 12-та станція":nt.state==="QUEUE"?`Queuing at ${((At=a[nt.liftId])==null?void 0:At.name)||"Lift"}`:nt.state==="BRAKING"?"Braking":nt.state==="RESTING"?"Resting":nt.isSnowboarder?"Snowboarding":"Skiing":""}return{group:A,updateSkiers:Gt,skiers:pt,summerRiders:It,getActivePeople:xe,setSeason:Lt,pickableMeshes:Kt,resolveSkierId:ve,getSkierStatus:oe}}function yc(i=1){const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);s.addColorStop(0,`rgba(255,255,255,${i})`),s.addColorStop(.45,`rgba(244,248,255,${i*.55})`),s.addColorStop(1,"rgba(244,248,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,64,64);const o=new Va(e);return o.colorSpace=Ln,o}function Ug(i,t,e=!1){const n=new bn,s=yc(.24),o=new bn,r=[],a=new Kc({map:s,color:14937591,transparent:!0,opacity:.34,depthWrite:!1}),l=e?14:28;for(let D=0;D<l;D++){const S=D/l*Math.PI*2+D%3*.19,g=165+D%5*45,b=new cd(a),F=90+D%4*35;b.scale.set(F*1.8,F*.55,1);const O=Math.cos(S)*g,k=Math.sin(S)*g,B=6+D%4*3.5;b.position.set(O,B,k),o.add(b),r.push({sp:b,x0:O,z0:k,phase:D*.7,speed:.14+D%3*.04})}n.add(o);const c=e?900:2200,u=new Float32Array(c*3),d=new Float32Array(c),f=new Float32Array(c),m=i*1.15,_=t*1.15;for(let D=0;D<c;D++)u[D*3+0]=(Math.random()-.5)*m,u[D*3+1]=2+Math.random()*88,u[D*3+2]=(Math.random()-.5)*_,d[D]=1.8+Math.random()*1.6,f[D]=Math.random()*Math.PI*2;const v=new $e;v.setAttribute("position",new de(u,3)),v.setAttribute("aVel",new de(d,1)),v.setAttribute("aPhase",new de(f,1));const p={value:0},h={value:new C(m,90,_)},w=new Jc({map:yc(.92),color:16777215,size:e?.82:.72,transparent:!0,opacity:.78,depthWrite:!1,sizeAttenuation:!0});w.customProgramCacheKey=()=>"winter_snow_gpu_v1",w.onBeforeCompile=D=>{D.uniforms.uTime=p,D.uniforms.uSnowSpan=h,D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`)};const y=new Qc(v,w);y.frustumCulled=!1,n.add(y);let x=0;function I(D){x+=D;for(const S of r)S.sp.position.x=S.x0+Math.sin(x*S.speed+S.phase)*14,S.sp.position.z=S.z0+Math.cos(x*S.speed*.8+S.phase)*10;p.value=x}function P(D,S,g){D&&a.color.copy(D),typeof g=="number"&&(a.opacity=g),S&&w.color.copy(S)}function L(D){const S=Math.max(0,Math.min(1,D));w.opacity=.78*S,y.visible=S>.005}return{group:n,updateAtmosphere:I,setTimeColors:P,setSnowOpacity:L}}const Fg=`
  attribute vec2 aUv;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;
  attribute float aSlip;

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
    vSlip = aSlip;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,Ng=`
  uniform float uTime;
  uniform float uLife;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    float age = uTime - vBirth;
    if (age < 0.0 || age > uLife || vAlpha <= 0.001) {
      discard;
    }

    float fade = 1.0 - smoothstep(0.8, uLife, age);
    float s = clamp(vSlip, 0.0, 1.0);

    // Ski mode (vMode < 0.5): crisp twin grooves when straight -> widened skidded swath when canted
    float skiSep = mix(0.26, 0.17, s);
    float skiSigma = mix(0.105, 0.25, s);
    float dL = (vUv.x - (0.5 - skiSep)) / skiSigma;
    float dR = (vUv.x - (0.5 + skiSep)) / skiSigma;
    float skiEdges = max(exp(-dL * dL), exp(-dR * dR));
    float dSwath = (vUv.x - 0.5) / mix(0.18, 0.38, s);
    float skiSwath = exp(-dSwath * dSwath) * smoothstep(0.12, 0.68, s) * 0.78;
    float skiTracks = max(skiEdges, skiSwath);

    // Snowboard mode (vMode >= 0.5): single crisp carve straight -> wide canted/skidded swath
    float snbSigma = mix(0.22, 0.39, s);
    float dSingle = (vUv.x - 0.50) / snbSigma;
    float snbTrack = exp(-dSingle * dSingle);
    float tracks = mix(skiTracks, snbTrack, step(0.5, vMode));

    // Soft longitudinal ends inside each quad segment
    float endFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float alpha = tracks * fade * vAlpha * (0.48 + 0.52 * endFade);
    if (alpha < 0.01) {
      discard;
    }

    // Cool blue-grey shadow in compacted snow grooves
    vec3 grooveColor = mix(vec3(0.83, 0.89, 0.96), vec3(0.45, 0.60, 0.78), tracks) * uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 color = mix(grooveColor, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, alpha * (1.0 - 0.85 * fogFactor));
  }
`;function Og(i=!1){const t=i?2200:5200,e=t*4,n=t*6,s=new Float32Array(e*3),o=new Float32Array(e*2),r=new Float32Array(e),a=new Float32Array(e),l=new Float32Array(e),c=new Float32Array(e);r.fill(-1e3);const u=new Uint16Array(n);for(let b=0;b<t;b++){const F=b*4,O=b*8;o[O]=0,o[O+1]=0,o[O+2]=1,o[O+3]=0,o[O+4]=1,o[O+5]=1,o[O+6]=0,o[O+7]=1;const k=b*6;u[k]=F,u[k+1]=F+1,u[k+2]=F+2,u[k+3]=F,u[k+4]=F+2,u[k+5]=F+3}const d=new $e,f=new de(s,3);f.setUsage(Ui);const m=new de(o,2),_=new de(r,1);_.setUsage(Ui);const v=new de(a,1);v.setUsage(Ui);const p=new de(l,1);p.setUsage(Ui);const h=new de(c,1);h.setUsage(Ui),d.setAttribute("position",f),d.setAttribute("aUv",m),d.setAttribute("aBirth",_),d.setAttribute("aAlpha",v),d.setAttribute("aMode",p),d.setAttribute("aSlip",h),d.setIndex(new de(u,1)),d.boundingSphere=new xi(new C(0,30,0),340);const w=new Gn({vertexShader:Fg,fragmentShader:Ng,uniforms:{uTime:{value:0},uLife:{value:6.5},uFogColor:{value:new mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new mt("#ffffff")}},transparent:!0,depthWrite:!1,side:pi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),y=new fe(d,w);y.name="CarvedSkiTrails",y.frustumCulled=!1,y.renderOrder=1;let x=0,I=-1,P=0;const L=[f,_,v,p,h];function D(b,F,O,k,B,z,$,N,j,it,at=!1,vt=0,Et=0){const X=k-b,ft=z-O,Tt=Math.hypot(X,ft);if(Tt<.02||Tt>3.5)return;const _t=1/Tt,St=-ft*_t,Ft=X*_t,q=$*.5,Nt=N*.5,Ot=F+.028,It=B+.028,A=x*4,Dt=A*3;s[Dt]=b-St*q,s[Dt+1]=Ot,s[Dt+2]=O-Ft*q,s[Dt+3]=b+St*q,s[Dt+4]=Ot,s[Dt+5]=O+Ft*q,s[Dt+6]=k+St*Nt,s[Dt+7]=It,s[Dt+8]=z+Ft*Nt,s[Dt+9]=k-St*Nt,s[Dt+10]=It,s[Dt+11]=z-Ft*Nt,r[A]=it,r[A+1]=it,r[A+2]=it,r[A+3]=it,a[A]=j,a[A+1]=j,a[A+2]=j,a[A+3]=j;const dt=at?1:0;l[A]=dt,l[A+1]=dt,l[A+2]=dt,l[A+3]=dt,c[A]=vt,c[A+1]=vt,c[A+2]=Et,c[A+3]=Et,P===0&&(I=x),P=Math.min(t,P+1),x=(x+1)%t}function S(b){if(w.uniforms.uTime.value=b,P>0){const F=P>=t,O=F?0:I,k=F?t:Math.min(P,t-I),B=F?0:P-k;for(let z=0;z<L.length;z++){const $=L[z],N=4*$.itemSize;$.clearUpdateRanges(),$.addUpdateRange(O*N,k*N),B>0&&$.addUpdateRange(0,B*N),$.needsUpdate=!0}P=0,I=-1}}function g(b,F){b&&w.uniforms.uFogColor.value.copy(b),F&&w.uniforms.uTint.value.copy(F)}return{mesh:y,addTrailSegment:D,update:S,setTimeColors:g}}const Bg=`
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
`,zg=`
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
`;function kg(i=!1){const t=i?1600:4e3,e=i?8.2:11.8,n=i?5.8:8.6,s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);r.fill(-1e3),a.fill(.5);const u=new $e,d=(b,F)=>{const O=new de(b,F);return O.setUsage(Ui),O},f=d(s,3),m=d(o,3),_=d(r,1),v=d(a,1),p=d(l,1),h=d(c,1);u.setAttribute("position",f),u.setAttribute("aVel",m),u.setAttribute("aBirth",_),u.setAttribute("aLife",v),u.setAttribute("aSize",p),u.setAttribute("aAlpha",h),u.boundingSphere=new xi(new C(0,35,0),340);const w=new Gn({vertexShader:Bg,fragmentShader:zg,uniforms:{uTime:{value:0},uViewportH:{value:800},uFadeStart:{value:n},uMaxDist:{value:e},uFogColor:{value:new mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new mt("#ffffff")}},transparent:!0,depthWrite:!1}),y=new Qc(u,w);y.name="SnowSprayParticles",y.frustumCulled=!1,y.renderOrder=3;let x=0,I=-1,P=0;const L=[f,m,_,v,p,h];function D(b,F,O,k,B,z,$,N,j,it){const at=x,vt=at*3;s[vt]=b,s[vt+1]=F,s[vt+2]=O,o[vt]=k,o[vt+1]=B,o[vt+2]=z,r[at]=it,a[at]=N,l[at]=$,c[at]=j,P===0&&(I=x),P=Math.min(t,P+1),x=(x+1)%t}function S(b,F){if(w.uniforms.uTime.value=b,F>0&&(w.uniforms.uViewportH.value=F),P>0){const O=P>=t,k=O?0:I,B=O?t:Math.min(P,t-I),z=O?0:P-B;for(let $=0;$<L.length;$++){const N=L[$],j=N.itemSize;N.clearUpdateRanges(),N.addUpdateRange(k*j,B*j),z>0&&N.addUpdateRange(0,z*j),N.needsUpdate=!0}P=0,I=-1}}function g(b,F){b&&w.uniforms.uFogColor.value.copy(b),F&&w.uniforms.uTint.value.copy(F)}return{points:y,emit:D,update:S,setTimeColors:g,maxDist:e}}function Ns(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint32Array(e);let r=0,a=0;for(const c of i){const u=c.attributes.position.count;if(n.set(c.attributes.position.array,r*3),s.set(c.attributes.normal.array,r*3),c.index){const d=c.index.array;for(let f=0;f<d.length;f++)o[a+f]=d[f]+r;a+=d.length}else{for(let d=0;d<u;d++)o[a+d]=r+d;a+=u}r+=u}const l=new $e;return l.setAttribute("position",new de(n,3)),l.setAttribute("normal",new de(s,3)),l.setIndex(new de(o,1)),l}function Vg(i){let t=0,e=0;for(const u of i)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Float32Array(t*3),r=new Uint32Array(e);let a=0,l=0;for(const u of i){const d=u.attributes.position.count;if(n.set(u.attributes.position.array,a*3),s.set(u.attributes.normal.array,a*3),o.set(u.attributes.color.array,a*3),u.index){const f=u.index.array;for(let m=0;m<f.length;m++)r[l+m]=f[m]+a;l+=f.length}else{for(let f=0;f<d;f++)r[l+f]=a+f;l+=d}a+=d}const c=new $e;return c.setAttribute("position",new de(n,3)),c.setAttribute("normal",new de(s,3)),c.setAttribute("color",new de(o,3)),c.setIndex(new de(r,1)),c}function Gg(i,t,e,n,s,o){const r=new ge(t,e,n);r.applyMatrix4(o);const a=r.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=s.r,l[c*3+1]=s.g,l[c*3+2]=s.b;r.setAttribute("color",new de(l,3)),i.push(r)}function Yi(i,t,e,n,s){const o=new ge(t,e,n);o.applyMatrix4(s),i.push(o)}function Hg(i,t,e,n,s,o){const r=t*.5,a=e*.5,l=s+n,c=new Float32Array([-r,s,a,-r,l,0,-r,s,-a,r,s,-a,r,l,0,r,s,a]),u=new $e;u.setAttribute("position",new de(c,3)),u.computeVertexNormals(),u.applyMatrix4(o),i.push(u)}function os(i,t,e,n,s,o=5){const r=new C().subVectors(e,t),a=r.length();if(a<1e-4)return;const l=new fn(s,n,a,o),c=new C().addVectors(t,e).multiplyScalar(.5),u=new gn().setFromUnitVectors(new C(0,1,0),r.normalize());l.applyMatrix4(new be().compose(c,u,new C(1,1,1))),i.push(l)}const Wg=`
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,Xg=`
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
`;function Yg(i,t){const e=i.points||[];if(e.length<2)return{mesh:null,mat:null};const n=(i.width_u||.28)*.5,s=e.length,o=new Float32Array(s*2*3),r=new Float32Array(s*2*2),a=new Uint16Array((s-1)*6);let l=0;for(let f=0;f<s;f++){const m=e[f],_=e[Math.max(0,f-1)],v=e[Math.min(s-1,f+1)];f>0&&(l+=Math.hypot(m[0]-_[0],m[2]-_[2]));const p=v[0]-_[0],h=v[2]-_[2],w=Math.hypot(p,h)||1,y=-h/w,x=p/w,I=m[0]-y*n,P=m[2]-x*n,L=m[0]+y*n,D=m[2]+x*n,S=Math.max(m[1],t(m[0],m[2])+.035),g=f*2;if(o[g*3]=I,o[g*3+1]=S,o[g*3+2]=P,o[(g+1)*3]=L,o[(g+1)*3+1]=S,o[(g+1)*3+2]=D,r[g*2]=0,r[g*2+1]=l,r[(g+1)*2]=1,r[(g+1)*2+1]=l,f<s-1){const b=f*6;a[b]=g,a[b+1]=g+1,a[b+2]=g+3,a[b+3]=g,a[b+4]=g+3,a[b+5]=g+2}}const c=new $e;c.setAttribute("position",new de(o,3)),c.setAttribute("aUv",new de(r,2)),c.setIndex(new de(a,1)),c.computeVertexNormals();const u=new Gn({vertexShader:Wg,fragmentShader:Xg,uniforms:{uTime:{value:0},uFogColor:{value:new mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new mt("#ffffff")}},transparent:!0,depthWrite:!1,side:pi,polygonOffset:!0,polygonOffsetFactor:-1}),d=new fe(c,u);return d.name="MountainSpring",{mesh:d,mat:u}}const qg=`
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
`,Zg=`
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
`;function jg(i){if(!i.length)return{mesh:null,mat:null};const t=6,e=i.length*t,n=new no(1,1),s=new yd;s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("uv",n.attributes.uv),s.instanceCount=e;const o=new Float32Array(e*3),r=new Float32Array(e),a=new Float32Array(e);let l=0;for(let d=0;d<i.length;d++){const f=i[d];for(let m=0;m<t;m++)o[l*3]=f.x,o[l*3+1]=f.y,o[l*3+2]=f.z,r[l]=(m/t+d*.173%1)%1,a[l]=(d*19+m*37)%97/97,l++}s.setAttribute("aOrigin",new Yn(o,3)),s.setAttribute("aPhase",new Yn(r,1)),s.setAttribute("aSeed",new Yn(a,1)),s.boundingSphere=new xi(new C(0,35,0),340);const c=new Gn({vertexShader:qg,fragmentShader:Zg,uniforms:{uTime:{value:0},uFogColor:{value:new mt("#d6e3ef")},uFogDensity:{value:72e-5},uTint:{value:new mt("#ffffff")}},transparent:!0,depthWrite:!1}),u=new fe(s,c);return u.name="HutChimneySmoke",u.frustumCulled=!1,u.renderOrder=3,{mesh:u,mat:c}}function Kg(i,t,e){var S;const n=new bn;n.name="TrostianLandmarks";const s=[],o=[],r=[],a=[],l=[],c=[],u=[],d=[],f=new gn,m=new C(1,1,1),_=new be;new C;const v=new Zn;for(const g of i.huts||[]){const[b,,F]=g.pos,O=e(b,F),k=g.length_u,B=g.width_u,z=g.height_u,$=g.yaw||0,N=new be().compose(new C(b,O,F),f.setFromAxisAngle(new C(0,1,0),$),m),j=(Ot,It,A,Dt,dt,Ut,yt,Vt=0,xt=0,R=0)=>{v.set(Vt,xt,R,"YXZ"),_.compose(new C(It,A,Dt),new gn().setFromEuler(v),m),_.premultiply(N),Yi(Ot,dt,Ut,yt,_)};j(o,0,-.22,0,k*1.02,.56,B*1.02),j(s,0,z*.5+.03,0,k*.96,z,B*.96);const it=.5,at=B*.62,vt=Math.sin(it)*at*.5,Et=Math.cos(it)*at*.5,X=z+.02+vt;Hg(s,k*.96,B*.96,vt*1.9,z+.02,N),j(s,0,X,-Et,k*1.12,.04,at,-it,0,0),j(s,0,X,Et,k*1.12,.04,at,it,0,0),j(r,0,X+.038,-Et,k*1.14,.055,at*1.04,-it,0,0),j(r,0,X+.038,Et,k*1.14,.055,at*1.04,it,0,0),j(r,0,z+.05+vt*2,0,k*1.14,.055,.1);const ft=Math.min(.18,k*.22),Tt=Math.min(.16,z*.34),_t=z*.55+.03,St=k>1.1?2:1;for(let Ot=0;Ot<St;Ot++){const It=St===1?k*.18:Ot===0?-k*.24:k*.24;j(a,It,_t,B*.485,ft,Tt,.02),j(a,It,_t,-B*.485,ft,Tt,.02)}j(o,-k*.18,z*.34+.03,B*.485,Math.min(.16,k*.18),z*.58,.025);const Ft=k*.22,q=X+vt+.1,Nt=-B*.14;j(o,Ft,q,Nt,.065,.28,.065),g.has_smoke!==!1&&d.push(new C(Ft,q+.16,Nt).applyMatrix4(N))}if((S=i.mid_station)!=null&&S.board_pos){const[g,,b]=i.mid_station.board_pos,F=e(g,b);_.compose(new C(g,F-.14,b),f.setFromAxisAngle(new C(0,1,0),.29),m),Yi(s,.72,.32,.55,_)}if(i.radio_tower){const g=i.radio_tower,[b,,F]=g.pos,O=e(b,F),k=g.height_u||5,B=g.base_half_u||.34,z=.09,$=6,N=(Et,X,ft)=>{const Tt=Yt.lerp(B,z,Et);return new C(b+X*Tt,O+Et*k,F+ft*Tt)},j=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[Et,X]of j){const ft=new C(b+Et*(B+.03),O-.35,F+X*(B+.03)),Tt=N(1,Et,X);os(l,ft,Tt,.032,.02,5)}for(let Et=0;Et<$;Et++){const X=Et/$,ft=(Et+1)/$;for(let Tt=0;Tt<4;Tt++){const[_t,St]=j[Tt],[Ft,q]=j[(Tt+1)%4],Nt=N(X,_t,St),Ot=N(X,Ft,q),It=N(ft,_t,St),A=N(ft,Ft,q);os(l,It,A,.016,.016,4),os(l,Nt,A,.012,.012,4),os(l,Ot,It,.012,.012,4)}}for(const Et of[.78,.94]){const X=O+k*Et,ft=Yt.lerp(B,z,Et)*2.55;_.makeTranslation(b,X,F),Yi(l,ft,.03,ft,_);const Tt=Et>.9?4:3;for(let _t=0;_t<Tt;_t++){const St=_t/Tt*Math.PI*2+Et,Ft=ft*.52;_.compose(new C(b+Math.cos(St)*Ft,X+.14,F+Math.sin(St)*Ft),f.setFromAxisAngle(new C(0,1,0),-St),m),Yi(c,.04,.24,.08,_)}}os(l,new C(b,O+k,F),new C(b,O+k+.68,F),.018,.008,5),_.makeTranslation(b+.56,O+.12,F+.36),Yi(l,.38,.34,.32,_);const it=new yo(.036,8,6),at=new Xe({color:16721952,emissive:16720920,emissiveIntensity:1.8,roughness:.25}),vt=new fe(it,at);vt.position.set(b,O+k+.69,F),n.add(vt),n.userData.beaconMat=at}if(i.bridge){const g=i.bridge,b=new C(...g.p0),F=new C(...g.p1),O=new C().subVectors(F,b),k=Math.hypot(O.x,O.z),B=new C(O.x/k,0,O.z/k),z=new C(-B.z,0,B.x),$=Math.atan2(B.x,B.z),N=g.width_u||.3,j=N*.5,it=Math.max(b.y,F.y),at=new C((b.x+F.x)*.5,it,(b.z+F.z)*.5),vt=new gn().setFromAxisAngle(new C(0,1,0),$);_.compose(new C(at.x,it,at.z),vt,m),Yi(s,N,.055,k,_),_.compose(new C(at.x,it+.042,at.z),vt,m),Yi(r,N*.88,.032,k,_);const Et=(ft,Tt=0,_t=0)=>new C(Yt.lerp(b.x,F.x,ft)+z.x*Tt,it+_t,Yt.lerp(b.z,F.z,ft)+z.z*Tt),X=.14;for(const ft of[-1,1]){const Tt=ft*(j-.014);for(let _t=0;_t<5;_t++){const St=.06+_t/4*.88;os(s,Et(St,Tt,-.02),Et(St,Tt,X),.013,.013,4)}os(s,Et(.06,Tt,X),Et(.94,Tt,X),.012,.012,4)}}const p=new mt;for(const g of i.cars||[]){const[b,,F]=g.pos,O=g.yaw||0,k=g.length_u||.45,B=g.width_u||.19,z=g.height_u||.18,$=Math.sin(O),N=Math.cos(O),j=N,it=-$,at=e(b,F),vt=e(b+$*.18,F+N*.18),Et=e(b-$*.18,F-N*.18),X=e(b+j*.08,F+it*.08),ft=e(b-j*.08,F-it*.08),Tt=Math.atan2(Et-vt,.36),_t=Math.atan2(X-ft,.16),St=Math.max(at,.5*(vt+Et),.5*(ft+X));v.set(Tt,O,_t,"YXZ");const Ft=new be().compose(new C(b,St,F),f.setFromEuler(v),m),q=(Ot,It,A,Dt,dt,Ut,yt,Vt=!1)=>{_.makeTranslation(It,A,Dt),_.premultiply(Ft),Vt?Gg(Ot,dt,Ut,yt,p,_):Yi(Ot,dt,Ut,yt,_)};p.set(g.color||"#4a5d42"),q(u,0,z*.42,0,B,z*.48,k,!0),q(u,0,z*.8,-k*.07,B*.88,z*.38,k*.54,!0),q(o,0,z*.78,-k*.07,B*.9,z*.24,k*.5);const Nt=z*.36;for(const Ot of[-1,1])for(const It of[-1,1])q(o,Ot*(B*.46),Nt*.44,It*(k*.31),B*.14,Nt,Nt*1.15);q(r,0,z*1.005,-k*.07,B*.82,.018,k*.48);for(const Ot of[-1,1])q(a,Ot*(B*.32),z*.44,k*.505,B*.18,z*.14,.015)}if(s.length>0){const g=new Xe({color:7359280,roughness:.82,metalness:.04}),b=new fe(Ns(s),g);b.castShadow=!0,b.receiveShadow=!0,n.add(b)}if(o.length>0){const g=new Xe({color:2959654,roughness:.88,metalness:.12}),b=new fe(Ns(o),g);b.castShadow=!0,b.receiveShadow=!0,n.add(b)}let h=null;if(r.length>0){const g=new Xe({color:15857404,roughness:.62,metalness:.02});h=new fe(Ns(r),g),h.castShadow=!0,h.receiveShadow=!0,n.add(h)}let w=null;if(a.length>0){w=new Xe({color:16766868,emissive:15244077,emissiveIntensity:.45,roughness:.3});const g=new fe(Ns(a),w);n.add(g)}if(l.length>0){const g=t||new Xe({color:8423826,roughness:.62,metalness:.45}),b=new fe(Ns(l),g);b.castShadow=!0,b.receiveShadow=!0,n.add(b)}if(c.length>0){const g=new Xe({color:13357786,roughness:.45,metalness:.2}),b=new fe(Ns(c),g);b.castShadow=!0,n.add(b)}if(u.length>0){const g=new Xe({vertexColors:!0,roughness:.48,metalness:.22,flatShading:!0}),b=new fe(Vg(u),g);b.castShadow=!0,b.receiveShadow=!0,n.add(b)}let y=null;if(i.stream){const g=Yg(i.stream,e);g.mesh&&(n.add(g.mesh),y=g.mat)}let x=null;if(d.length>0){const g=jg(d);g.mesh&&(n.add(g.mesh),x=g.mat)}function I(g){if(y&&(y.uniforms.uTime.value=g),x&&(x.uniforms.uTime.value=g),n.userData.beaconMat){const b=.7+1.3*Math.max(0,Math.sin(g*2.8));n.userData.beaconMat.emissiveIntensity=b}}function P(g){w&&(w.emissiveIntensity=g)}function L(g,b){y&&(g&&y.uniforms.uFogColor.value.copy(g),b&&y.uniforms.uTint.value.copy(b)),x&&(g&&x.uniforms.uFogColor.value.copy(g),b&&x.uniforms.uTint.value.copy(b))}function D(g){h&&(h.visible=!!g)}return{group:n,updateLandmarks:I,setNightGlow:P,setTimeColors:L,setSnowVisible:D}}function $g(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Jg(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function wc(i,t,e){return i+Jg(t-i)*e}function Jo(i,t,e,n,s,o){const r=new bn;r.position.set(e,s,n);const a=o?.054:.058,l=new ge(.028,a,o?.03:.038);l.translate(0,-a*.5,0);const c=new fe(l,i);c.castShadow=!0,c.receiveShadow=!0,r.add(c);const u=new bn;u.position.set(0,-a,o?0:-.004),r.add(u);const d=o?.048:.05,f=new ge(.022,d,.024);f.translate(0,-d*.5,0);const m=new fe(f,t);m.castShadow=!0,m.receiveShadow=!0,u.add(m);const _=new ge(.025,.016,.034);_.translate(0,-d-.004,.008);const v=new fe(_,t);return v.castShadow=!0,u.add(v),{hip:r,knee:u,meshes:[c,m,v]}}function Qg(){const i=new bn;i.name="MountainDog";const t=new Xe({color:"#b87c3c",roughness:.78,metalness:.03}),e=new Xe({color:"#4b311d",roughness:.8,metalness:.03}),n=new Xe({color:"#e0c294",roughness:.82,metalness:.02}),s=new Xe({color:"#121114",roughness:.45,metalness:.08}),o=new Xe({color:"#8c1f1f",roughness:.55,metalness:.08}),r=new ol({colorWrite:!1,depthWrite:!1}),a=.108,l=new bn;l.position.set(0,a,0),i.add(l);const c=[],u=It=>(It.castShadow=!0,It.receiveShadow=!0,c.push(It),It),d=new fe(new yo(.24,8,6),r);d.position.set(0,.035,.01),l.add(d),c.push(d);const f=new ge(.098,.086,.132),m=u(new fe(f,t));m.position.set(0,.006,.048),l.add(m);const _=new ge(.09,.07,.052),v=u(new fe(_,n));v.position.set(0,-.005,.098),l.add(v);const p=new ge(.084,.076,.122),h=u(new fe(p,t));h.position.set(0,.008,-.058),l.add(h);const w=new ge(.092,.02,.142),y=u(new fe(w,e));y.position.set(0,.044,-.008),l.add(y);const x=new bn;x.position.set(0,.038,.096),l.add(x);const I=new fn(.034,.046,.068,6);I.rotateX(.42);const P=u(new fe(I,t));P.position.set(0,.022,.015),x.add(P);const L=new fn(.039,.042,.018,7);L.rotateX(.42);const D=u(new fe(L,o));D.position.set(0,.02,.016),x.add(D);const S=new ge(.07,.06,.072),g=u(new fe(S,t));g.position.set(0,.06,.038),x.add(g);const b=new ge(.042,.022,.06),F=u(new fe(b,n));F.position.set(0,.042,.088),x.add(F);const O=new ge(.04,.022,.058),k=u(new fe(O,e));k.position.set(0,.056,.088),x.add(k);const B=u(new fe(new ge(.021,.016,.016),s));B.position.set(0,.056,.118),x.add(B);const z=new fi(.022,.056,3);z.scale(1,1,.45),z.rotateZ(.2),z.rotateX(.14);const $=u(new fe(z,t));$.position.set(-.025,.11,.03),x.add($);const N=new fi(.013,.026,3);N.scale(1,1,.45),N.rotateZ(.2),N.rotateX(.14);const j=u(new fe(N,e));j.position.set(-.029,.126,.032),x.add(j);const it=new fi(.022,.056,3);it.scale(1,1,.45),it.rotateZ(-.2),it.rotateX(.14);const at=u(new fe(it,t));at.position.set(.025,.11,.03),x.add(at);const vt=new fi(.013,.026,3);vt.scale(1,1,.45),vt.rotateZ(-.2),vt.rotateX(.14);const Et=u(new fe(vt,e));Et.position.set(.029,.126,.032),x.add(Et);const X=new bn;X.position.set(0,.032,-.112),l.add(X);const ft=new fi(.022,.105,5);ft.rotateX(-Math.PI*.5+.55),ft.translate(0,.025,-.042);const Tt=u(new fe(ft,t));X.add(Tt);const _t=new fi(.015,.046,5);_t.rotateX(-Math.PI*.5+.72),_t.translate(0,.052,-.088);const St=u(new fe(_t,e));X.add(St);const Ft=Jo(t,n,-.036,.08,-.012,!0),q=Jo(t,n,.036,.08,-.012,!0),Nt=Jo(t,n,-.033,-.084,-.01,!1),Ot=Jo(t,n,.033,-.084,-.01,!1);for(const It of[Ft,q,Nt,Ot])l.add(It.hip),c.push(...It.meshes);return{root:i,bodyPivot:l,headPivot:x,tailPivot:X,legs:{fl:Ft,fr:q,bl:Nt,br:Ot},pickableMeshes:c,baseBodyY:a}}function t_({skiGraph:i,liftsData:t,landmarksData:e,treeObstacles:n,sampleTerrainY:s,sampleTerrainNormal:o,sprayController:r=null}){var Nt,Ot,It;const l=new Map,c=(A,Dt)=>A+2048<<14^Dt+2048;if(n&&n.length>=3)for(let A=0;A<n.length;A+=3){const Dt=n[A],dt=n[A+1],Ut=Math.max(.24,n[A+2]*.56),yt=Math.floor(Dt/2),Vt=Math.floor(dt/2),xt=c(yt,Vt);let R=l.get(xt);R||(R=[],l.set(xt,R)),R.push({x:Dt,z:dt,r:Ut})}const u=[];if(e!=null&&e.huts)for(const A of e.huts){if(!A.pos)continue;const Dt=Math.hypot(A.length_u||1,A.width_u||.7)*.5+.28;u.push({x:A.pos[0],z:A.pos[2],r:Dt})}if((Nt=e==null?void 0:e.radio_tower)!=null&&Nt.pos){const A=e.radio_tower.pos;u.push({x:A[0],z:A[2],r:(e.radio_tower.base_half_u||.34)+.3})}if((Ot=e==null?void 0:e.mid_station)!=null&&Ot.board_pos){const A=e.mid_station.board_pos;u.push({x:A[0],z:A[2],r:.65})}if(t)for(const A of t)for(const Dt of A.pylons||[])Dt.pos&&u.push({x:Dt.pos[0],z:Dt.pos[2],r:Dt.is_station?.65:.34});function d(A,Dt,dt=.2){const Ut=Math.floor(A/2),yt=Math.floor(Dt/2);for(let Vt=-1;Vt<=1;Vt++)for(let xt=-1;xt<=1;xt++){const R=l.get(c(Ut+Vt,yt+xt));if(R)for(let M=0;M<R.length;M++){const H=R[M];if(Math.hypot(A-H.x,Dt-H.z)<H.r+dt)return!1}}for(let Vt=0;Vt<u.length;Vt++){const xt=u[Vt];if(Math.hypot(A-xt.x,Dt-xt.z)<xt.r+dt)return!1}return!0}const f=[];for(const A of t||[])if(A.type!=="chair_lift"&&A.type!=="rope_tow"&&A.bot_3&&f.push(new C(A.bot_3[0],A.bot_3[1],A.bot_3[2])),(It=A.mid_station)!=null&&It.board_pos){const Dt=A.mid_station.board_pos;f.push(new C(Dt[0],Dt[1],Dt[2]))}const m=[];for(const A of(i==null?void 0:i.routes)||[]){if(A.from_lift!==1&&A.to_lift!==1)continue;const Dt=A.points||[];for(let dt=0;dt<Dt.length;dt+=2){const Ut=Dt[dt];if(Ut[1]>=55.5&&Ut[0]>=-80.5&&Ut[0]<=-60&&Ut[2]>=50&&Ut[2]<=63){const yt=dt>0?Dt[dt-1]:Dt[Math.min(Dt.length-1,dt+1)],Vt=dt+1<Dt.length?Dt[dt+1]:Ut,xt=Vt[0]-yt[0],R=Vt[2]-yt[2],M=Math.hypot(xt,R)||1,H=-R/M,ot=xt/M,V=Ut[3]??.24,W=Ut[4]??V,lt=[0];(V>.6||W>.6)&&lt.push(-Math.min(V*.55,1.4),Math.min(W*.55,1));for(const rt of lt){const pt=Ut[0]+H*rt,Mt=Ut[2]+ot*rt,tt=s(pt,Mt);tt>=55.5&&d(pt,Mt,.25)&&m.push(new C(pt,tt,Mt))}}}}if(m.length===0){const A=s(-69,56.8);m.push(new C(-69,A,56.8))}let _=m[0],v=1/0;for(const A of m){const Dt=(A.x+71.5)*(A.x+71.5)+(A.z-57.5)*(A.z-57.5);Dt<v&&(v=Dt,_=A)}const p=Qg(),h=_.clone();h.y=s(h.x,h.z),p.root.position.copy(h);const w=1.22,y=w*.25,x=w*.5,I=4,P=6,L=7.5;let D="PATROLLING",S=y,g=1.2,b=0,F=0,O=0,k=0,B=0,z=m[Math.floor(Math.random()*m.length)].clone(),$=0,N=0,j=null;const it=new C;function at(A,Dt,dt=null){let Ut=null,yt=Dt*Dt;for(let Vt=0;Vt<A.length;Vt++){const xt=A[Vt];if(xt===dt||xt.state!=="SKIING")continue;const R=xt.pos.x-h.x,M=xt.pos.z-h.z,H=R*R+M*M;H<yt&&(yt=H,Ut=xt)}return Ut}function vt(){let A=m[Math.floor(Math.random()*m.length)];for(let Dt=0;Dt<6;Dt++){const dt=m[Math.floor(Math.random()*m.length)];if(dt.distanceToSquared(h)>4){A=dt;break}}z.copy(A),N=0}function Et(){if(h.y<25.5)return!0;for(let A=0;A<f.length;A++){const Dt=f[A],dt=h.x-Dt.x,Ut=h.z-Dt.z;if(dt*dt+Ut*Ut<L*L)return!0}return!1}function X(A,Dt){let dt=A-h.x,Ut=Dt-h.z;const yt=Math.hypot(dt,Ut)||1;let Vt=dt/yt,xt=Ut/yt,R=0,M=0;const H=(lt,rt,pt)=>{const Mt=h.x-lt,tt=h.z-rt,ut=Math.hypot(Mt,tt)||.001,Ht=pt+.16,zt=Ht+.85;if(ut<zt){const kt=Mt/ut,ae=tt/ut,ie=Math.pow((zt-ut)/(zt-Ht+.25),1.6)*2.2,Me=-ae,G=kt,Pt=Me*Vt+G*xt>=0?1:-1;R+=kt*ie+Me*Pt*ie*1.15,M+=ae*ie+G*Pt*ie*1.15}},ot=Math.floor(h.x/2),V=Math.floor(h.z/2);for(let lt=-1;lt<=1;lt++)for(let rt=-1;rt<=1;rt++){const pt=l.get(c(ot+lt,V+rt));if(pt)for(let Mt=0;Mt<pt.length;Mt++)H(pt[Mt].x,pt[Mt].z,pt[Mt].r)}for(let lt=0;lt<u.length;lt++)H(u[lt].x,u[lt].z,u[lt].r);Vt+=R,xt+=M;const W=Math.hypot(Vt,xt)||1;return[Vt/W,xt/W]}function ft(){const A=(Ut,yt,Vt)=>{const xt=h.x-Ut,R=h.z-yt,M=Math.hypot(xt,R),H=Vt+.12;if(M<H){const ot=M>1e-4?xt/M:1,V=M>1e-4?R/M:0;h.x=Ut+ot*H,h.z=yt+V*H}},Dt=Math.floor(h.x/2),dt=Math.floor(h.z/2);for(let Ut=-1;Ut<=1;Ut++)for(let yt=-1;yt<=1;yt++){const Vt=l.get(c(Dt+Ut,dt+yt));if(Vt)for(let xt=0;xt<Vt.length;xt++)A(Vt[xt].x,Vt[xt].z,Vt[xt].r)}for(let Ut=0;Ut<u.length;Ut++)A(u[Ut].x,u[Ut].z,u[Ut].r)}function Tt(A,Dt,dt){if(!r||!dt)return;const Ut=h.x-dt.x,yt=h.y-dt.y,Vt=h.z-dt.z,xt=r.maxDist;if(Ut*Ut+yt*yt+Vt*Vt>xt*xt)return;const R=.72+.72*Math.max(0,Math.sin(F)),M=Math.min(1.45,S/w*1.25*R);B+=A*(42+110*M),B>14&&(B=14);const H=Math.floor(B);if(H<=0)return;B-=H;const ot=Math.sin(g),V=Math.cos(g),W=V,lt=-ot,rt=Math.cos(b),pt=Math.sin(b),Mt=-rt*ot,tt=pt,ut=-rt*V;for(let Ht=0;Ht<H;Ht++){const zt=(Ht+.5)/H,kt=S*A*zt,ae=Dt-A*zt,ie=.065+(Math.random()-.5)*.03,G=((Ht&1)===0?-.045:.045)+(Math.random()-.5)*.045,Pt=h.x+ot*ie+Mt*kt+W*G,J=h.z+V*ie+ut*kt+lt*G,ct=s(Pt,J)+.012+Math.random()*.016,wt=.24+Math.random()*.22+.24*M,Bt=(Math.random()-.5)*.1,Jt=Mt*wt+W*Bt,ce=tt*wt+.06+Math.random()*.05,_e=ut*wt+lt*Bt,le=.058+.048*Math.min(1.2,M),Pe=.36+.36*Math.min(1.2,M),Ce=Math.min(.56,.26+.26*M);r.emit(Pt,ct,J,Jt,ce,_e,le,Pe,Ce,ae)}}function _t(A,Dt,dt){const Ut=Math.min(1,dt/w),Vt=D==="CHASING"&&Ut>.35?1:0,xt=D==="FORCE_RETURN"?1:0;O+=(Vt-O)*Math.min(1,A*7),k+=(xt-k)*Math.min(1,A*6);const R=Yt.lerp(7.5,16.5,O+k*.35);dt>.02&&(F+=A*R*(.45+.75*Ut));const M=$g(.02,.12,dt),H=(1-O)*Math.min(1,dt/Math.max(.05,y))*M,ot=O*M,V=Math.max(0,Math.sin(F))*.088*ot,W=Math.abs(Math.sin(F*2))*.012*H*(1-k*.3),lt=Math.abs(Math.sin(F))*.024*k*(1-ot);p.bodyPivot.position.y=p.baseBodyY+V+W+lt;const rt=-Math.cos(F)*.25*ot;p.bodyPivot.rotation.x=rt;const pt=D==="PATROLLING"?.16+Math.sin(Dt*2.1)*.06:0;p.headPivot.rotation.x=-rt*.62+pt,p.headPivot.rotation.y=D==="PATROLLING"?Math.sin(Dt*1.4)*.14:0;const Mt=D==="CHASING"?13:4.5,tt=D==="CHASING"?.42:.2;p.tailPivot.rotation.y=Math.sin(Dt*Mt)*tt,p.tailPivot.rotation.x=Yt.lerp(.15,-.28,ot)+Math.sin(F)*.18*ot;const ut={fl:F,br:F+.35,fr:F+Math.PI,bl:F+Math.PI+.35},Ht={fl:F,fr:F+.48,bl:F+Math.PI+.15,br:F+Math.PI+.62},zt=(kt,ae,ie)=>{const Me=ut[ae],G=Ht[ae],Pt=Math.sin(Me)*(k>.3?.52:.36)*H,J=Math.sin(G)*.88*ot;kt.hip.rotation.x=-(Pt+J);const ct=Math.max(0,Math.cos(Me))*.45*H,wt=Math.max(0,Math.cos(G))*(ie?.85:.72)*ot;kt.knee.rotation.x=ie?ct+wt:-(ct*.7+wt*.6)};zt(p.legs.fl,"fl",!0),zt(p.legs.fr,"fr",!0),zt(p.legs.bl,"bl",!1),zt(p.legs.br,"br",!1)}function St(A,Dt,dt,Ut=null){let yt=y,Vt=z.x,xt=z.z,R=2;if(D==="PATROLLING"){const lt=at(dt,I);if(lt)j=lt,D="CHASING",$=0;else{yt=y,N+=A;const rt=Math.hypot(z.x-h.x,z.z-h.z),pt=Math.max(18,rt/y+10);$>0?($-=A,yt=0):(rt<.5||N>pt)&&($=.4+Math.random()*.9,vt(),yt=0)}}if(D==="CHASING")if(R=2.8,Et())j=null,D="FORCE_RETURN",vt();else if(!j||j.state==="RIDING"||j.state==="QUEUE"||j.state==="QUEUE_MID")j=null,D="PATROLLING",vt();else{const lt=Math.hypot(j.pos.x-h.x,j.pos.z-h.z);if(lt>P)j=null,D="PATROLLING",vt();else if(j.state==="RESTING"||j.state==="BRAKING"){const rt=at(dt,I,j);rt?(j=rt,yt=w,Vt=rt.pos.x+Math.sin(rt.yaw)*.35,xt=rt.pos.z+Math.cos(rt.yaw)*.35):lt<=.72?(yt=0,Vt=j.pos.x,xt=j.pos.z):(yt=lt>1.2?w*.65:y*1.4,Vt=j.pos.x,xt=j.pos.z)}else yt=lt<.55?w*.55:w,Vt=j.pos.x+Math.sin(j.yaw)*.35,xt=j.pos.z+Math.cos(j.yaw)*.35}if(D==="FORCE_RETURN"){yt=x,R=2.2;const lt=Math.hypot(z.x-h.x,z.z-h.z);N+=A,(lt<1.2||N>95)&&(D="PATROLLING",vt()),Vt=z.x,xt=z.z}if(S<yt?S=Math.min(yt,S+A*R):S=Math.max(yt,S-A*Math.max(R,3)),S>.015){const[lt,rt]=X(Vt,xt),pt=Math.atan2(lt,rt);g=wc(g,pt,Math.min(1,A*(D==="CHASING"?9.5:6))),h.x+=Math.sin(g)*S*A,h.z+=Math.cos(g)*S*A,ft()}else if(D==="CHASING"&&j){const lt=Math.atan2(j.pos.x-h.x,j.pos.z-h.z);g=wc(g,lt,Math.min(1,A*6))}h.y=s(h.x,h.z);const M=Math.sin(g),H=Math.cos(g),ot=s(h.x+M*.16,h.z+H*.16),V=s(h.x-M*.16,h.z-H*.16),W=Math.atan2(V-ot,.32);b+=(W-b)*Math.min(1,A*10),o(h.x,h.z,it),p.root.position.copy(h),p.root.rotation.order="YXZ",p.root.rotation.set(b,g,0),_t(A,Dt,S),D==="CHASING"&&S>w*.45&&Tt(A,Dt,Ut)}function Ft(){return D==="CHASING"&&j?j.state!=="SKIING"&&S<.08?`Waiting by Skier #${j.id+1}`:`Chasing Skier #${j.id+1}`:D==="FORCE_RETURN"?"Returning to Top":"Patrolling Top Center"}function q(){return{state:D,speed:S,speedPct:Math.round(S/w*100),pos:h.toArray(),preyId:j?j.id:null,preyDist:j?Math.hypot(j.pos.x-h.x,j.pos.z-h.z):null}}return{group:p.root,pos:h,get yaw(){return g},pickableMeshes:p.pickableMeshes,update:St,getStatusText:Ft,getStateSummary:q}}function e_(i){const t=i?4:5,e=[],n=[];for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=.86*(.9+.2*(.5+.5*Math.sin(r*2.3+.7)));e.push(Math.sin(a)*c,-.18,Math.cos(a)*c)}for(let r=0;r<t;r++){const a=r/t*Math.PI*2+.22,c=1*(.92+.16*(.5+.5*Math.cos(r*2.7+1.1)));e.push(Math.sin(a)*c,.5,Math.cos(a)*c)}const s=t*2;e.push(0,1,0);for(let r=0;r<t;r++){const a=(r+1)%t,l=r,c=a,u=t+r,d=t+a;n.push(l,c,d),n.push(l,d,u),n.push(u,d,s)}const o=new $e;return o.setAttribute("position",new An(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function n_(){const i={value:0},t=new Xe({color:16777215,roughness:.86,metalness:.01,flatShading:!0});return t.userData.shrubScaleUniform=i,t.customProgramCacheKey=()=>"bilberry_shrub_v2",t.onBeforeCompile=e=>{e.uniforms.uShrubScale=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t}function Jr(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});return s.drawImage(i,0,0,t,e),s.getImageData(0,0,t,e).data}function Os(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function i_(i,t,e,n,s,o){const r=s-e,a=o-n,l=r*r+a*a;if(l<1e-8){const _=i-e,v=t-n;return _*_+v*v}const c=Math.max(0,Math.min(1,((i-e)*r+(t-n)*a)/l)),u=e+r*c,d=n+a*c,f=i-u,m=t-d;return f*f+m*m}function s_({summerImg:i,surfaceImg:t,roadImg:e,landmarksData:n,widthU:s,heightU:o,sampleTerrainY:r,sampleTerrainNormal:a=null,isMobile:l=!1}){var Tt,_t;const c=i.naturalWidth||i.width||1180,u=i.naturalHeight||i.height||1025,d=Jr(i,c,u),f=Jr(t,c,u),m=Jr(e,c,u),_=((n==null?void 0:n.huts)||[]).map(St=>({x:St.pos[0],z:St.pos[2],r2:Math.pow(Math.hypot(St.length_u||1,St.width_u||.7)*.56+.18,2)})),v=((Tt=n==null?void 0:n.stream)==null?void 0:Tt.points)||[],p=Math.pow((((_t=n==null?void 0:n.stream)==null?void 0:_t.width_u)||.28)*.5+.18,2),h=(St,Ft)=>{for(let q=0;q<_.length;q++){const Nt=_[q],Ot=St-Nt.x,It=Ft-Nt.z;if(Ot*Ot+It*It<Nt.r2)return!0}for(let q=0;q<v.length-1;q++){const Nt=v[q],Ot=v[q+1];if(i_(St,Ft,Nt[0],Nt[2],Ot[0],Ot[2])<p)return!0}return!1},w=8,y=8,x=s*.5,I=o*.5,P=s/w,L=o/y,D=Array.from({length:w*y},(St,Ft)=>({id:`shrub_chunk_${Ft%w}_${Math.floor(Ft/w)}`,items:[],bounds:new vi})),S=l?1.8:1.25,g=Math.floor((s-2)/S),b=Math.floor((o-2)/S);for(let St=0;St<b;St++)for(let Ft=0;Ft<g;Ft++){const q=(Os(Ft,St)-.5)*S*.9,Nt=(Os(Ft+97,St+53)-.5)*S*.9,Ot=-x+1+(Ft+.5)*S+q,It=-I+1+(St+.5)*S+Nt,A=Math.max(0,Math.min(c-1,Math.round((Ot/s+.5)*(c-1)))),dt=(Math.max(0,Math.min(u-1,Math.round((It/o+.5)*(u-1))))*c+A)*4;if(f[dt+1]>71||f[dt+2]>199||m[dt]>20)continue;const Ut=d[dt],yt=d[dt+1],Vt=d[dt+2];if((2*yt-Ut-Vt)/(Ut+yt+Vt+.001)<=.12||yt<=Ut+14)continue;const R=.5+.25*Math.sin(Ot*.23+It*.17)+.25*Math.cos(Ot*.37-It*.29+1.4),M=Math.max(-.08,Math.min(.12,(.45-(Ut+yt+Vt)/765)*.4));if(R+M<=.46||h(Ot,It))continue;const H=Math.max(0,Math.min(w-1,Math.floor((Ot+x)/P))),ot=Math.max(0,Math.min(y-1,Math.floor((It+I)/L))),V=r(Ot,It),W=Os(Ft*3+11,St*5+17),lt=Os(Ft*7+29,St*2+41),rt=Os(Ft*5+61,St*11+73),pt=Os(Ft*13+3,St*17+9)*Math.PI*2,Mt=.22+lt*.16,tt=.11+W*.08,ut=D[ot*w+H];ut.items.push({x:Ot,y:V,z:It,rad:Mt,ht:tt,yaw:pt,r:Ut,g:yt,b:Vt,cRand:rt}),ut.bounds.expandByPoint(new C(Ot-Mt,V-.05,It-Mt)),ut.bounds.expandByPoint(new C(Ot+Mt,V+tt+.05,It+Mt))}const F=e_(l),O=n_(),k=new bn;k.name="BilberryShrubs",k.visible=!1;const B=new hn,z=new C(0,1,0),$=new C(0,1,0),N=new gn,j=new gn,it=new mt,at=new mt("#234729"),vt=[];let Et=0;for(const St of D){const Ft=St.items.length;if(Ft===0)continue;Et+=Ft;const q=new qn(F,O,Ft);q.name=St.id,q.castShadow=!1,q.receiveShadow=!0,q.frustumCulled=!1;for(let Nt=0;Nt<Ft;Nt++){const Ot=St.items[Nt];B.position.set(Ot.x,Ot.y-.008,Ot.z),a?(a(Ot.x,Ot.z,$),N.setFromUnitVectors(z,$),j.setFromAxisAngle(z,Ot.yaw),B.quaternion.copy(N).multiply(j)):B.rotation.set(0,Ot.yaw,0),B.scale.set(Ot.rad,Ot.ht,Ot.rad*(.86+Ot.cRand*.28)),B.updateMatrix(),q.setMatrixAt(Nt,B.matrix),it.setRGB(Ot.r/255,Ot.g/255,Ot.b/255,Ln),it.lerp(at,.1+Ot.cRand*.08),it.multiplyScalar(.84+Ot.cRand*.14),q.setColorAt(Nt,it)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),k.add(q),vt.push({id:St.id,mesh:q,count:Ft,bounds:St.bounds.clone().expandByScalar(.25)})}function X(St){const Ft=Math.max(0,Math.min(1,St));O.userData.shrubScaleUniform.value=Ft,k.visible=Ft>.001}function ft(St){if(k.visible)for(let Ft=0;Ft<vt.length;Ft++){const q=vt[Ft];q.mesh.visible=St.isBoxInVisualView(q.bounds)}}return{group:k,shrubMat:O,chunks:vt,totalShrubs:Et,setGrowth:X,updateVisibility:ft}}function o_(i){if(i){const _=new fi(1,1,5,1,!0);return _.translate(0,.5,0),_}const t=new fi(1,.72,5,1,!0);t.translate(0,.36,0);const e=new fi(.68,.56,5,1,!0);e.translate(0,.72,0);const n=t.attributes.position.array,s=t.attributes.normal.array,o=t.index.array,r=e.attributes.position.array,a=e.attributes.normal.array,l=e.index.array,c=t.attributes.position.count,u=new Float32Array(n.length+r.length),d=new Float32Array(s.length+a.length),f=new Uint32Array(o.length+l.length);u.set(n,0),u.set(r,n.length),d.set(s,0),d.set(a,s.length),f.set(o,0);for(let _=0;_<l.length;_++)f[o.length+_]=l[_]+c;const m=new $e;return m.setAttribute("position",new de(u,3)),m.setAttribute("normal",new de(d,3)),m.setIndex(new de(f,1)),m}const Qo=i=>i-Math.floor(i);function r_({chunksMeta:i,treesU16:t,isMobile:e}){const n=new bn;n.name="ChunkedForest";const s=o_(e),o=Ag(),r=i.ranges,a=(_,v)=>r[v][0]+_/65535*(r[v][1]-r[v][0]),l=new Float32Array(i.totalTrees*3),c=new hn,u=new mt,d=new vi,f=[];for(const _ of i.chunks){const v=new qn(s,o,_.count);v.name=_.id,v.castShadow=!1,v.receiveShadow=!0,v.frustumCulled=!1;for(let w=0;w<_.count;w++){const y=_.offset+w,x=y*6,I=a(t[x+0],0),P=a(t[x+1],1),L=a(t[x+2],2),D=a(t[x+3],3),S=a(t[x+4],4),g=a(t[x+5],5),b=Qo(Math.sin(I*12.9898+L*78.233+g*37.719)*43758.5453),F=Qo(Math.sin(I*39.3467+L*11.135+g*83.155)*24634.6345),O=Qo(Math.sin(I*73.156+L*52.235+g*19.417)*61293.1234),k=Qo(Math.sin(I*27.482+L*91.714+g*61.903)*19283.7465),B=D*(.7+b*.62)+.08,z=S*(.72+F*.58),$=z*(.94+k*.12),N=z*(1.06-k*.12);l[y*3+0]=I,l[y*3+1]=L,l[y*3+2]=z,c.position.set(I,P-.16,L),c.rotation.set(0,g*Math.PI*2,0),c.scale.set($,B,N),c.updateMatrix(),v.setMatrixAt(w,c.matrix);const j=.33+O*.11,it=.3+k*.28,at=.075+(.55*g+.45*(1-O))*.125;u.setHSL(j,it,at),v.setColorAt(w,u)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v);const p=new vi(new C(_.boundsMin[0],_.boundsMin[1]-.1,_.boundsMin[2]),new C(_.boundsMax[0],_.boundsMax[1],_.boundsMax[2]));d.union(p);const h=p.clone().expandByScalar(4);f.push({id:_.id,mesh:v,count:_.count,baseCount:_.baseCount,extraCount:_.extraCount,bounds:p,cullBounds:h})}function m(_){for(let v=0;v<f.length;v++){const p=f[v],h=_.isBoxInForestView(p.cullBounds);p.mesh.visible=h,h?(_.stats.treeChunksVisible+=1,_.stats.treesVisible+=p.count):(_.stats.treeChunksCulled+=1,_.stats.treesCulled+=p.count)}}return{group:n,treeMat:o,chunks:f,forestBounds:d,treeObstacles:l,totalTrees:i.totalTrees,baseTrees:i.baseTrees,extraTrees:i.extraTrees,updateVisibility:m}}const a_=new be().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l_="directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",c_="directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;",u_=new C(0,1,0),h_=new C(0,0,1);function d_({renderer:i,scene:t,sun:e,sunDir:n,isMobile:s}){const o=s?2048:4096,r=s?2048:4096,a=n.clone().normalize(),l=new C;function c(B){if(l.copy(B).normalize(),l.y<.22){const z=Math.hypot(l.x,l.z)||1e-5,$=Math.sqrt(1-.22*.22);l.x=l.x/z*$,l.z=l.z/z*$,l.y=.22}}c(a);const u=new Bi(o,o,{format:si,type:_i,minFilter:En,magFilter:En,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1});u.texture.name="StaticTreeShadowMap";const d=new tu({depthPacking:Oc,side:wi}),f=new gr(-200,200,200,-200,10,500),m={uStaticTreeShadowMap:{value:u.texture},uStaticTreeShadowMatrix:{value:new be},uStaticTreeShadowMapSize:{value:new ue(o,o)},uStaticTreeShadowStrength:{value:1}},_=new WeakSet,v=new C,p=new C,h=new C,w=new C(0,26,0),y=new C,x=new C,I=new mt,P={staticRes:o,dynamicRes:r,bakeCount:0,lastBakeMs:0,staticNear:0,staticFar:0,staticSpan:0,dynamicHalfSize:215,dynamicTexelU:0,dynamicNear:20,dynamicFar:600,sunDir:a.toArray()};function L(B,{normalBias:z=.02,depthBias:$=-25e-5}={}){if(!B||!B.isMeshStandardMaterial||_.has(B))return;_.add(B);const N=B.onBeforeCompile,it=typeof B.customProgramCacheKey=="function"&&B.customProgramCacheKey!==Ji.prototype.customProgramCacheKey?B.customProgramCacheKey:null,at=N?N.toString():"std";B.customProgramCacheKey=function(){return`${it?it.call(this):at}|static_tree_shadow_v1`},B.onBeforeCompile=function(vt,Et){N&&N.call(this,vt,Et),vt.uniforms.uStaticTreeShadowMap=m.uStaticTreeShadowMap,vt.uniforms.uStaticTreeShadowMatrix=m.uStaticTreeShadowMatrix,vt.uniforms.uStaticTreeShadowMapSize=m.uStaticTreeShadowMapSize,vt.uniforms.uStaticTreeShadowStrength=m.uStaticTreeShadowStrength,vt.uniforms.uStaticTreeNormalBias={value:z},vt.uniforms.uStaticTreeShadowBias={value:$},vt.vertexShader=vt.vertexShader.replace("#include <common>",`#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`);const X=Te.lights_fragment_begin.replace(l_,c_);vt.fragmentShader=vt.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
          }`).replace("#include <lights_fragment_begin>",X)},B.needsUpdate=!0}function D(B,{skipObjects:z=[],spruceMat:$=null}={}){const N=new Set(z.filter(Boolean)),j=it=>{if(!N.has(it)){if(it.material){const at=Array.isArray(it.material)?it.material:[it.material];for(let vt=0;vt<at.length;vt++){const Et=at[vt];if(!Et)continue;L(Et,Et===$?{normalBias:.22,depthBias:-.0014}:{normalBias:.015,depthBias:-1e-4})}}for(let at=0;at<it.children.length;at++)j(it.children[at])}};j(B)}function S(B){if(!B||!B.forestBounds)return;const z=performance.now(),$=B.forestBounds;$.getCenter(v),f.position.copy(v).addScaledVector(l,320),f.up.set(0,1,0),f.lookAt(v),f.updateMatrixWorld(),f.matrixWorldInverse.copy(f.matrixWorld).invert();let N=1/0,j=-1/0,it=1/0,at=-1/0,vt=1/0,Et=-1/0;for(let Nt=0;Nt<2;Nt++)for(let Ot=0;Ot<2;Ot++)for(let It=0;It<2;It++)p.set(Nt?$.max.x:$.min.x,Ot?$.max.y:$.min.y,It?$.max.z:$.min.z),p.applyMatrix4(f.matrixWorldInverse),p.x<N&&(N=p.x),p.x>j&&(j=p.x),p.y<it&&(it=p.y),p.y>at&&(at=p.y),p.z<vt&&(vt=p.z),p.z>Et&&(Et=p.z);f.left=N-4,f.right=j+4,f.bottom=it-4,f.top=at+4,f.near=Math.max(5,-Et-6),f.far=-vt+6,f.updateProjectionMatrix(),m.uStaticTreeShadowMatrix.value.copy(a_).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse),P.staticNear=Number(f.near.toFixed(2)),P.staticFar=Number(f.far.toFixed(2)),P.staticSpan=Number(Math.max(f.right-f.left,f.top-f.bottom).toFixed(2));const X=i.getRenderTarget();i.getClearColor(I);const ft=i.getClearAlpha(),Tt=i.shadowMap.enabled,_t=i.autoClear,St=t.overrideMaterial,Ft=new Array(t.children.length);for(let Nt=0;Nt<t.children.length;Nt++)Ft[Nt]=t.children[Nt].visible,t.children[Nt].visible=t.children[Nt]===B.group;const q=new Array(B.chunks.length);for(let Nt=0;Nt<B.chunks.length;Nt++)q[Nt]=B.chunks[Nt].mesh.visible,B.chunks[Nt].mesh.visible=!0;try{i.shadowMap.enabled=!1,i.autoClear=!1,t.overrideMaterial=d,i.setRenderTarget(u),i.setClearColor(16777215,1),i.clear(!0,!0,!1),i.render(t,f)}finally{t.overrideMaterial=St;for(let Nt=0;Nt<t.children.length;Nt++)t.children[Nt].visible=Ft[Nt];for(let Nt=0;Nt<B.chunks.length;Nt++)B.chunks[Nt].mesh.visible=q[Nt];i.setRenderTarget(X),i.setClearColor(I,ft),i.shadowMap.enabled=Tt,i.autoClear=_t}P.bakeCount+=1,P.lastBakeMs=Number((performance.now()-z).toFixed(2))}function g(B,z){const $=B.position.distanceTo(z),N=Yt.clamp($*.9,26,215),j=2*N/r,it=Yt.smoothstep(N,130,195);h.lerpVectors(z,w,it);const at=Math.abs(l.y)>.98?h_:u_;y.crossVectors(at,l).normalize(),x.crossVectors(l,y).normalize();const vt=h.dot(y),Et=h.dot(x),X=Math.round(vt/j)*j-vt,ft=Math.round(Et/j)*j-Et;h.addScaledVector(y,X).addScaledVector(x,ft),e.target.position.copy(h),e.position.copy(h).addScaledVector(l,300),e.target.updateMatrixWorld();const Tt=Math.min(260,N*1.15+95),_t=e.shadow.camera;_t.left=-N,_t.right=N,_t.top=N,_t.bottom=-N,_t.near=Math.max(15,300-Tt),_t.far=300+Tt,_t.updateProjectionMatrix(),e.shadow.bias=-8e-5,e.shadow.normalBias=Math.max(.012,j*.45),P.dynamicHalfSize=Number(N.toFixed(2)),P.dynamicTexelU=Number(j.toFixed(4)),P.dynamicNear=Number(_t.near.toFixed(2)),P.dynamicFar=Number(_t.far.toFixed(2))}const b=new C;function F(B,{forestCtrl:z=null,skyDome:$=null,terrainMat:N=null}={}){var j,it,at;a.copy(B).normalize(),c(a),P.sunDir=a.toArray(),(it=(j=$==null?void 0:$.material)==null?void 0:j.uniforms)!=null&&it.uSunDir&&$.material.uniforms.uSunDir.value.copy(a),(at=N==null?void 0:N.userData)!=null&&at.sunDirUniform&&N.userData.sunDirUniform.value.copy(a),z&&(P.bakeCount===0||b.angleTo(l)>=.003)&&(S(z),b.copy(l))}function O(B){m.uStaticTreeShadowStrength.value=Yt.clamp(B,0,1)}function k(){return{...P,staticTreeShadowStrength:m.uStaticTreeShadowStrength.value}}return{attachToMaterial:L,attachToScene:D,bakeForestShadows:S,updateDynamicShadow:g,setSunDirection:F,setStaticShadowStrength:O,getStats:k}}const f_=2.39996323,p_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function m_(i){return`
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
          float ang = baseAngle + fi * ${f_};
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
  `}function g_({renderer:i,isMobile:t=!1}){const e=i.capabilities.isWebGL2,n=e?eo:_i,s=!t&&e?4:0,o=new ue;i.getDrawingBufferSize(o);let r=Math.max(1,o.x),a=Math.max(1,o.y),l=null,c=null,u=null,d=null,f=null;function m(){if(c)return;l=new al(r,a,$i),l.format=ds,l.minFilter=En,l.magFilter=En,c=new Bi(r,a,{type:n,minFilter:ii,magFilter:ii,depthBuffer:!0,stencilBuffer:!1,samples:s,resolveDepthBuffer:!0,depthTexture:l});const I=new $e;I.setAttribute("position",new de(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),I.setAttribute("uv",new de(new Float32Array([0,0,2,0,0,2]),2)),u=new gr(-1,1,1,-1,0,1);const P=t?14:24;d=new Gn({vertexShader:p_,fragmentShader:m_(P),uniforms:{tDiffuse:{value:c.texture},tDepth:{value:l},uMaxBlurUv:{value:new ue(.005,.007)},uCameraNear:{value:.5},uCameraFar:{value:4e3},uFocusDist:{value:12},uFocusRange:{value:.78},uStrength:{value:0}},depthTest:!1,depthWrite:!1,toneMapped:!0}),f=new jc,f.add(new fe(I,d))}let _=0,v=12,p=!1,h=0;function w(I,P){const L=i.getPixelRatio();r=Math.max(1,Math.round(I*L)),a=Math.max(1,Math.round(P*L)),c&&c.setSize(r,a)}function y(I,P,{active:L=!1,focusDist:D=12,isDog:S=!1,dt:g=.016}={}){p=!!L;const b=p?1:0,F=_;if(_+=(b-_)*Math.min(1,g*4.2),!p&&_<.002&&(_=0),p&&(F<=.001?v=D:v+=(D-v)*Math.min(1,g*14)),_<=.001){h=0,i.render(I,P);return}m();const O=S?.64:.78,k=a/800*(t?4.8:6.2)*_;h=k,d.uniforms.uCameraNear.value=P.near,d.uniforms.uCameraFar.value=P.far,d.uniforms.uFocusDist.value=Math.max(.5,v),d.uniforms.uFocusRange.value=O,d.uniforms.uMaxBlurUv.value.set(k/r,k/a),d.uniforms.uStrength.value=_;const B=i.getRenderTarget();try{i.setRenderTarget(c),i.clear(!0,!0,!1),i.render(I,P),i.setRenderTarget(B),i.render(f,u)}finally{i.getRenderTarget()!==B&&i.setRenderTarget(B)}}function x(){return{active:p,strength:Number(_.toFixed(3)),focusDist:Number(v.toFixed(2)),maxBlurPx:Number(h.toFixed(2))}}return{setSize:w,render:y,getState:x}}const ni=8,qs=21,ur=14.5,tr=Yt.degToRad(48.857),__=23.39,v_=30,Qr=Yt.degToRad(-12.7),x_=-14.2,Xa=new C(.38,.62,.68).normalize(),lu=new mt,cu=new mt,uu=new mt,hu=new mt,du=new mt,fu=new mt,pu=new mt,mu=new mt,gu=new mt,_u=new mt,vu=new mt,xu=new mt,Mu=new mt,Su=new mt,yu=new mt,wu=new mt,bu=new mt,Eu=new mt,Tu=new mt,Au=new mt,Cu=new mt,Ru=new mt,Zi=[{h:8,sunCol:"#ffae66",sunInt:1.75,hemiSky:"#95a8d4",hemiGnd:"#a8b2cc",hemiInt:.8,fillCol:"#b5c0de",fillInt:.28,zenCol:"#4c71ad",horCol:"#f0c4a8",glowCol:"#ffb36b",fogCol:"#e5cbbd",mistCol:"#edd7cb",snowCol:"#fff3ea",trailTint:"#fbece4",mistOpacity:.38,staticShadow:.72,dynRadius:2.15,starAlpha:0,winEmissive:.95,exposure:1.04,moonMix:0},{h:9.25,sunCol:"#ffe2ba",sunInt:2.6,hemiSky:"#80b0e6",hemiGnd:"#adc4dc",hemiInt:.94,fillCol:"#b2d0ef",fillInt:.33,zenCol:"#376cb8",horCol:"#dbe6f2",glowCol:"#ffe9c4",fogCol:"#d9e5f1",mistCol:"#e5eef8",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.03,moonMix:0},{h:12.75,sunCol:"#fff8ec",sunInt:3,hemiSky:"#7db2ea",hemiGnd:"#b8cfe5",hemiInt:1.02,fillCol:"#b4d1f0",fillInt:.36,zenCol:"#2e61ad",horCol:"#d2e2f2",glowCol:"#fff7e5",fogCol:"#d2e2f2",mistCol:"#e3edf7",snowCol:"#ffffff",trailTint:"#ffffff",mistOpacity:.32,staticShadow:.84,dynRadius:2.05,starAlpha:0,winEmissive:.3,exposure:1.02,moonMix:0},{h:15,sunCol:"#ffefd6",sunInt:2.8,hemiSky:"#7caee5",hemiGnd:"#b0c7de",hemiInt:.96,fillCol:"#b0cce9",fillInt:.34,zenCol:"#3062ad",horCol:"#d9e3ee",glowCol:"#ffefcf",fogCol:"#d5e0ec",mistCol:"#e4ecf5",snowCol:"#fffaf4",trailTint:"#fffcf8",mistOpacity:.34,staticShadow:.82,dynRadius:2.1,starAlpha:0,winEmissive:.45,exposure:1.02,moonMix:0},{h:16.75,sunCol:"#ffb668",sunInt:2.15,hemiSky:"#7890c9",hemiGnd:"#b69eb2",hemiInt:.84,fillCol:"#c4b1cc",fillInt:.3,zenCol:"#3b5899",horCol:"#f0be96",glowCol:"#ffb060",fogCol:"#e0c4b2",mistCol:"#ebd0c0",snowCol:"#ffebd9",trailTint:"#fbe4d4",mistOpacity:.36,staticShadow:.74,dynRadius:2.2,starAlpha:0,winEmissive:1.1,exposure:1.04,moonMix:0},{h:17.67,sunCol:"#ff7e3d",sunInt:1.05,hemiSky:"#5966a3",hemiGnd:"#8f7999",hemiInt:.68,fillCol:"#9988ad",fillInt:.24,zenCol:"#293e78",horCol:"#e08870",glowCol:"#ff7f42",fogCol:"#b88585",mistCol:"#c79796",snowCol:"#ffd8cc",trailTint:"#f2c8be",mistOpacity:.32,staticShadow:.48,dynRadius:2.35,starAlpha:.04,winEmissive:1.9,exposure:1.07,moonMix:0},{h:18.18,sunCol:"#8fb4e8",sunInt:.22,hemiSky:"#3d5691",hemiGnd:"#4f658c",hemiInt:.62,fillCol:"#5d76a6",fillInt:.2,zenCol:"#172852",horCol:"#4c5f8a",glowCol:"#9187a6",fogCol:"#3b4e75",mistCol:"#4c628c",snowCol:"#bfd4f5",trailTint:"#b4c9eb",mistOpacity:.26,staticShadow:.03,dynRadius:2.5,starAlpha:.22,winEmissive:2.35,exposure:1.1,moonMix:.45},{h:18.42,sunCol:"#94b8ed",sunInt:.45,hemiSky:"#324a80",hemiGnd:"#465e85",hemiInt:.59,fillCol:"#5470a0",fillInt:.19,zenCol:"#0f1d40",horCol:"#2c416b",glowCol:"#546894",fogCol:"#26395e",mistCol:"#374e78",snowCol:"#bdd3f5",trailTint:"#a6bfe6",mistOpacity:.22,staticShadow:.22,dynRadius:2.55,starAlpha:.55,winEmissive:2.55,exposure:1.12,moonMix:1},{h:19.5,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1},{h:21,sunCol:"#9ec3f5",sunInt:.72,hemiSky:"#273f6e",hemiGnd:"#3f5880",hemiInt:.56,fillCol:"#4d6fa3",fillInt:.18,zenCol:"#081126",horCol:"#1b2d4f",glowCol:"#2c446e",fogCol:"#162542",mistCol:"#273c61",snowCol:"#c0d6f7",trailTint:"#9fb8e0",mistOpacity:.18,staticShadow:.4,dynRadius:2.6,starAlpha:1,winEmissive:2.75,exposure:1.14,moonMix:1}],er=new C,Bs=new C,he={hours:ur,formatted:"14:30",sunDir:new C,lightDir:new C,sunAltitudeDeg:23.9,sunColor:new mt,sunIntensity:2.8,hemiSkyColor:new mt,hemiGroundColor:new mt,hemiIntensity:.96,fillColor:new mt,fillIntensity:.34,zenithColor:new mt,horizonColor:new mt,sunGlowColor:new mt,fogColor:new mt,mistColor:new mt,snowColor:new mt,trailTint:new mt,mistOpacity:.34,staticShadowStrength:.82,dynamicShadowRadius:2.1,starAlpha:0,windowEmissive:.45,exposure:1.02};function Pu(i){const t=Yt.clamp(i,ni,qs);let e=Math.round(t*60);e>1260&&(e=1260);const n=Math.floor(e/60),s=e%60;return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Du(i,t=new C){const e=i*60+x_+4*(__-v_),n=Yt.degToRad(e/4-180),s=Math.sin(tr)*Math.sin(Qr)+Math.cos(tr)*Math.cos(Qr)*Math.cos(n),o=Math.asin(Yt.clamp(s,-1,1)),r=Math.max(1e-5,Math.cos(o)),a=(Math.sin(Qr)-Math.sin(o)*Math.sin(tr))/(r*Math.cos(tr));let l=Math.acos(Yt.clamp(a,-1,1));return Math.sin(n)>0&&(l=Math.PI*2-l),t.set(r*Math.sin(l),Math.sin(o),-r*Math.cos(l)).normalize(),t}const Lu=new mt("#5a6b44");function an(i,t,e,n,s,o){t.set(n),e.set(s),i.copy(t).lerp(e,o)}function Ya(i,t=0){const e=Yt.clamp(i,ni,qs);let n=0;for(let u=0;u<Zi.length-1;u++)e>=Zi[u].h&&(n=u);const s=Math.min(Zi.length-1,n+1),o=Zi[n],r=Zi[s],a=n===s?0:(e-o.h)/Math.max(1e-4,r.h-o.h),l=a*a*(3-2*a);Du(e,er),he.hours=e,he.formatted=Pu(e),he.sunDir.copy(er),he.sunAltitudeDeg=Yt.radToDeg(Math.asin(Yt.clamp(er.y,-1,1)));const c=Yt.lerp(o.moonMix,r.moonMix,l);return Bs.copy(er),Bs.y<.05&&(Bs.y=.05,Bs.normalize()),Bs.lerp(Xa,c).normalize(),he.lightDir.copy(Bs),an(he.sunColor,lu,cu,o.sunCol,r.sunCol,l),an(he.hemiSkyColor,uu,hu,o.hemiSky,r.hemiSky,l),an(he.hemiGroundColor,du,fu,o.hemiGnd,r.hemiGnd,l),t>0&&he.hemiGroundColor.lerp(Lu,Math.min(1,t)*.65),an(he.fillColor,pu,mu,o.fillCol,r.fillCol,l),an(he.zenithColor,gu,_u,o.zenCol,r.zenCol,l),an(he.horizonColor,vu,xu,o.horCol,r.horCol,l),an(he.sunGlowColor,Mu,Su,o.glowCol,r.glowCol,l),an(he.fogColor,yu,wu,o.fogCol,r.fogCol,l),an(he.mistColor,bu,Eu,o.mistCol,r.mistCol,l),an(he.snowColor,Tu,Au,o.snowCol,r.snowCol,l),an(he.trailTint,Cu,Ru,o.trailTint,r.trailTint,l),he.sunIntensity=Yt.lerp(o.sunInt,r.sunInt,l),he.hemiIntensity=Yt.lerp(o.hemiInt,r.hemiInt,l),he.fillIntensity=Yt.lerp(o.fillInt,r.fillInt,l),he.mistOpacity=Yt.lerp(o.mistOpacity,r.mistOpacity,l),he.staticShadowStrength=Yt.lerp(o.staticShadow,r.staticShadow,l),he.dynamicShadowRadius=Yt.lerp(o.dynRadius,r.dynRadius,l),he.starAlpha=Yt.lerp(o.starAlpha,r.starAlpha,l),he.windowEmissive=Yt.lerp(o.winEmissive,r.winEmissive,l),he.exposure=Yt.lerp(o.exposure,r.exposure,l),he}const ta=new C,mo=new C;function M_(i,t=0){const e=(i%1+1)%1;if(e<=.75)return Ya(ni+e/.75*(qs-ni),t);const n=(e-.75)/.25,s=n*n*(3-2*n),o=Zi[Zi.length-1],r=Zi[0];return Du(ni,ta),mo.copy(ta),mo.y<.05&&(mo.y=.05,mo.normalize()),he.hours=ni,he.formatted=Pu(ni),he.sunDir.copy(Xa).lerp(ta,s).normalize(),he.lightDir.copy(Xa).lerp(mo,s).normalize(),he.sunAltitudeDeg=Yt.radToDeg(Math.asin(Yt.clamp(he.sunDir.y,-1,1))),an(he.sunColor,lu,cu,o.sunCol,r.sunCol,s),an(he.hemiSkyColor,uu,hu,o.hemiSky,r.hemiSky,s),an(he.hemiGroundColor,du,fu,o.hemiGnd,r.hemiGnd,s),t>0&&he.hemiGroundColor.lerp(Lu,Math.min(1,t)*.65),an(he.fillColor,pu,mu,o.fillCol,r.fillCol,s),an(he.zenithColor,gu,_u,o.zenCol,r.zenCol,s),an(he.horizonColor,vu,xu,o.horCol,r.horCol,s),an(he.sunGlowColor,Mu,Su,o.glowCol,r.glowCol,s),an(he.fogColor,yu,wu,o.fogCol,r.fogCol,s),an(he.mistColor,bu,Eu,o.mistCol,r.mistCol,s),an(he.snowColor,Tu,Au,o.snowCol,r.snowCol,s),an(he.trailTint,Cu,Ru,o.trailTint,r.trailTint,s),he.sunIntensity=Yt.lerp(o.sunInt,r.sunInt,s),he.hemiIntensity=Yt.lerp(o.hemiInt,r.hemiInt,s),he.fillIntensity=Yt.lerp(o.fillInt,r.fillInt,s),he.mistOpacity=Yt.lerp(o.mistOpacity,r.mistOpacity,s),he.staticShadowStrength=Yt.lerp(o.staticShadow,r.staticShadow,s),he.dynamicShadowRadius=Yt.lerp(o.dynRadius,r.dynRadius,s),he.starAlpha=Yt.lerp(o.starAlpha,r.starAlpha,s),he.windowEmissive=Yt.lerp(o.winEmissive,r.winEmissive,s),he.exposure=Yt.lerp(o.exposure,r.exposure,s),he}async function nr(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch ${i}: ${e.status}`);return new t(await e.arrayBuffer())}async function S_(){const i=new URLSearchParams(window.location.search),t=i.get("mobile")==="1"||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<700;i.get("mobile")==="1"&&document.body.classList.add("force-mobile");const e=document.getElementById("app"),n=new cg({antialias:!t,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,t?1.5:2)),n.setSize(window.innerWidth,window.innerHeight),n.toneMapping=Tc,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=t?Za:bc,e.appendChild(n.domElement);const s=g_({renderer:n,isMobile:t}),o=new jc;o.fog=new rl("#d2e2f2",68e-5);const r=new ti(42,window.innerWidth/window.innerHeight,.5,4e3);let a=ur;const l=Ya(a),c=l.lightDir.clone(),u=bg(l.sunDir);o.add(u);const d=new Yl("#ffefd6",l.sunIntensity);d.position.copy(c).multiplyScalar(300),d.castShadow=!0;const f=t?2048:4096;d.shadow.mapSize.set(f,f),d.shadow.camera.near=25,d.shadow.camera.far=560,d.shadow.camera.left=-215,d.shadow.camera.right=215,d.shadow.camera.top=215,d.shadow.camera.bottom=-215,d.shadow.bias=-8e-5,d.shadow.normalBias=.03,d.shadow.radius=l.dynamicShadowRadius,o.add(d),o.add(d.target);const m=new xd("#7caee5","#b0c7de",l.hemiIntensity);o.add(m);const _=new Yl("#b0cce9",l.fillIntensity);_.position.set(220,120,-210),o.add(_);const v=d_({renderer:n,scene:o,sun:d,sunDir:c,isMobile:t}),p=new vd,h=Y=>`./assets/${Y}`,[w,y,x,I,P,L,D,S,g,b,F,O,k]=await Promise.all([fetch(h("sim_meta.json")).then(Y=>Y.json()),nr(h("terrain_hi_u16.bin"),Uint16Array),nr(h("horizon_lo.bin"),Float32Array),nr(h("horizon_lo_idx.bin"),Uint32Array),fetch(h("trees_chunks.json")).then(Y=>Y.json()),nr(h("trees_chunks_u16.bin"),Uint16Array),fetch(h("lifts_sim.json")).then(Y=>Y.json()),fetch(h("ski_graph.json")).then(Y=>Y.json()),fetch(h("landmarks.json")).then(Y=>Y.json()),p.loadAsync(h("terrain_normal_3m.png")),p.loadAsync(h("terrain_surface_3m.png")),p.loadAsync(h("terrain_road_3m.png")),p.loadAsync(h("terrain_summer_3m.jpg"))]),{width_u:B,height_u:z,rows:$,cols:N,z_min_u:j,z_max_u:it}=w.terrain,at=new Float32Array($*N),vt=it-j;for(let Y=0;Y<at.length;Y++)at[Y]=j+y[Y]/65535*vt;const Et=new C(w.summit_top_3[0],0,w.summit_top_3[2]),X=Yt.degToRad(26),ft=Yt.degToRad(60),Tt=Yt.degToRad(40),_t=Yt.degToRad(60),St=Et.clone(),Ft=Et.clone().add(new C(120,194,-144));r.position.copy(Ft);const q=new hg(r,n.domElement);q.target.copy(St),q.enableDamping=!0,q.dampingFactor=.06,q.enablePan=!1,q.screenSpacePanning=!1,q.zoomToCursor=!1,q.minDistance=85,q.maxDistance=460,q.minPolarAngle=X,q.maxPolarAngle=ft,q.update();const Nt=new Zn(0,0,0,"YXZ");function Ot(Y,bt){const Ct=Y.x-Et.x,gt=Y.y-Et.y,Rt=Y.z-Et.z,Qt=Math.max(1e-4,Math.hypot(Ct,gt,Rt)),Oe=Math.acos(Yt.clamp(gt/Qt,-1,1)),je=Yt.clamp((Oe-X)/(ft-X),0,1),kn=Yt.lerp(Tt,_t,je),In=Math.atan2(Ct,Rt),un=-(Math.PI*.5-kn);return Nt.set(un,In,0,"YXZ"),bt.setFromEuler(Nt)}Ot(r.position,r.quaternion);const It=t?2:1,A=Math.floor(($-1)/It)+1,Dt=Math.floor((N-1)/It)+1,dt=(Y,bt)=>{const Ct=Math.max(0,Math.min(1,Y/B+.5))*(Dt-1),gt=Math.max(0,Math.min(1,bt/z+.5))*(A-1),Rt=Math.min(Dt-2,Math.floor(Ct)),Qt=Math.min(A-2,Math.floor(gt)),Oe=Ct-Rt,je=gt-Qt,kn=Math.min(N-1,Rt*It),In=Math.min(N-1,(Rt+1)*It),un=Math.min($-1,Qt*It),Mi=Math.min($-1,(Qt+1)*It),ai=at[un*N+kn],ms=at[Mi*N+kn],Ai=at[Mi*N+In],li=at[un*N+In];return Oe+je<=1?ai+Oe*(li-ai)+je*(ms-ai):Ai+(1-Oe)*(ms-Ai)+(1-je)*(li-Ai)},Ut=(Y,bt,Ct)=>{const gt=t?.9:.6,Rt=dt(Y-gt,bt),Qt=dt(Y+gt,bt),Oe=dt(Y,bt-gt),je=dt(Y,bt+gt);return Ct.set(Rt-Qt,2*gt,Oe-je).normalize()},yt=new no(B,z,Dt-1,A-1);yt.rotateX(-Math.PI/2);const Vt=yt.attributes.position.array;for(let Y=0;Y<A;Y++){const bt=Math.min($-1,Y*It);for(let Ct=0;Ct<Dt;Ct++){const gt=Math.min(N-1,Ct*It);Vt[(Y*Dt+Ct)*3+1]=at[bt*N+gt]}}yt.computeVertexNormals();const xt=Eg(b,F,O,k,c),R=new fe(yt,xt);R.receiveShadow=!0,o.add(R);const M=w.horizon.n_verts,H=new Float32Array(M*3),ot=new Float32Array(M*3),V=new Float32Array(M*3),W=new mt("#eef4fb"),lt=new mt("#395047"),rt=new mt("#4f7039"),pt=new mt("#28402d"),Mt=new mt;for(let Y=0;Y<M;Y++){const bt=Y*4;H[Y*3+0]=x[bt+0],H[Y*3+1]=x[bt+1],H[Y*3+2]=x[bt+2];const Ct=x[bt+3],gt=Math.min(1,Math.max(0,(x[bt+1]-10)/48));Mt.copy(W).lerp(lt,Ct*(.78-.28*gt)),ot[Y*3+0]=Mt.r,ot[Y*3+1]=Mt.g,ot[Y*3+2]=Mt.b,Mt.copy(rt).lerp(pt,Math.min(1,Ct*1.15)),V[Y*3+0]=Mt.r,V[Y*3+1]=Mt.g,V[Y*3+2]=Mt.b}const tt=new $e;tt.setAttribute("position",new de(H,3)),tt.setAttribute("color",new de(ot,3)),tt.setAttribute("aSummerColor",new de(V,3)),tt.setIndex(new de(I,1)),tt.computeVertexNormals();const ut=Tg(),Ht=new fe(tt,ut);Ht.receiveShadow=!0,o.add(Ht);const zt=r_({chunksMeta:P,treesU16:L,isMobile:t});o.add(zt.group);const kt=Cg(),ae=Pg(D,kt,dt);o.add(ae.group);const ie=Kg(g,kt,dt);o.add(ie.group);const Me=Og(t);o.add(Me.mesh);const G=kg(t);o.add(G.points);const Pt=Ig(ae,S,dt,Ut,Me,t,G);o.add(Pt.group);const J=t_({skiGraph:S,liftsData:D,landmarksData:g,treeObstacles:zt.treeObstacles,sampleTerrainY:dt,sampleTerrainNormal:Ut,sprayController:G});o.add(J.group);const ct=Ug(B,z,t);o.add(ct.group),v.attachToScene(o,{skipObjects:[u,Ht,Me.mesh,G.points,ct.group],spruceMat:zt.treeMat});const wt=document.getElementById("mode-slider"),Bt=document.getElementById("mode-thumb"),Jt=Array.from(document.querySelectorAll("#mode-slider .mode-btn")),ce=document.getElementById("dof-toggle-btn"),_e=document.getElementById("menu-wrap"),le=document.getElementById("menu-toggle-btn"),Pe=document.querySelector('#menu-dropdown [data-action="follow-dog"]'),Ce=document.querySelector('#menu-dropdown [data-action="switch-season"]'),en=document.getElementById("season-menu-label"),Fe=document.getElementById("time-slider-wrap"),Re=document.getElementById("time-knob"),ye=document.getElementById("time-label"),Be=document.getElementById("follow-pill"),we=document.getElementById("follow-status"),He=new C,jn=new mt;let Je=0,Qe="winter",cn="winter",tn=!1,Ve=0;const Cn=2.2,ps=9;let oi=0,bi=ur,E=null;function K(){return E||(E=s_({summerImg:k.image,surfaceImg:F.image,roadImg:O.image,landmarksData:g,widthU:B,heightU:z,sampleTerrainY:dt,sampleTerrainNormal:Ut,isMobile:t}),v.attachToMaterial(E.shrubMat,{normalBias:.02,depthBias:-15e-5}),o.add(E.group),E)}function et(Y){const bt=Yt.clamp(Y,0,1),Ct=1-bt;xt.userData.snowMixUniform.value=Ct,zt.treeMat.userData.treeSnowUniform.value=Ct,zt.treeMat.userData.treeScaleUniform.value=1+.1*bt,ut.userData.summerTUniform.value=bt;const gt=Yt.smoothstep(bt,0,.55);ct.setSnowOpacity(1-gt);const Rt=Ct>.35;if(ie.setSnowVisible(Rt),ae.setSnowVisible(Rt),E||bt>.74){const Qt=K(),Oe=Yt.smoothstep(bt,.74,1);Qt.setGrowth(Oe)}}function Q(Y,{immediateBake:bt=!1,skipForestBake:Ct=!1,todOverride:gt=null}={}){a=Yt.clamp(Y,ni,qs);const Rt=gt||Ya(a,oi);d.color.copy(Rt.sunColor),d.intensity=Rt.sunIntensity,d.shadow.radius=Rt.dynamicShadowRadius,m.color.copy(Rt.hemiSkyColor),m.groundColor.copy(Rt.hemiGroundColor),m.intensity=Rt.hemiIntensity,_.color.copy(Rt.fillColor),_.intensity=Rt.fillIntensity,n.toneMappingExposure=Rt.exposure,o.fog.color.copy(Rt.fogColor),document.body.style.background=`#${Rt.fogColor.getHexString()}`;const Qt=u.material.uniforms;Qt.uZenith.value.copy(Rt.zenithColor),Qt.uHorizon.value.copy(Rt.horizonColor),Qt.uSunGlow.value.copy(Rt.sunGlowColor),Qt.uStarAlpha.value=Rt.starAlpha,Qt.uSunDir.value.copy(Rt.sunDir);const Oe=Yt.clamp((Rt.sunIntensity*.24+Rt.hemiIntensity*.55)/1.28,.36,1);jn.copy(Rt.snowColor).multiplyScalar(Oe),ct.setTimeColors(Rt.mistColor,Rt.snowColor,Rt.mistOpacity),Me.setTimeColors(Rt.fogColor,Rt.trailTint),G.setTimeColors(Rt.fogColor,jn),ie.setTimeColors(Rt.fogColor,jn),ie.setNightGlow(Rt.windowEmissive),v.setStaticShadowStrength(Rt.staticShadowStrength);const je=(a-ni)/(qs-ni);Re&&(Re.style.left=`${je*100}%`),ye&&(ye.textContent=Rt.formatted),Fe&&(Fe.setAttribute("aria-valuenow",a.toFixed(2)),Fe.setAttribute("aria-valuetext",Rt.formatted)),v.setSunDirection(Rt.lightDir,{forestCtrl:null,skyDome:null,terrainMat:xt}),!Ct&&(bt?(Je&&(cancelAnimationFrame(Je),Je=0),v.setSunDirection(Rt.lightDir,{forestCtrl:zt,skyDome:null,terrainMat:xt})):(He.copy(Rt.lightDir),Je||(Je=requestAnimationFrame(()=>{Je=0,v.setSunDirection(He,{forestCtrl:zt,skyDome:null,terrainMat:xt})}))))}if(Q(ur,{immediateBake:!0}),Fe){let Y=!1;const bt=gt=>{const Rt=Fe.getBoundingClientRect();if(Rt.width<=1)return;const Qt=Yt.clamp((gt-Rt.left)/Rt.width,0,1);Q(ni+Qt*(qs-ni))};Fe.addEventListener("pointerdown",gt=>{gt.stopPropagation(),gt.preventDefault(),Y=!0,Fe.setPointerCapture(gt.pointerId),Fe.classList.add("is-dragging"),bt(gt.clientX)}),Fe.addEventListener("pointermove",gt=>{Y&&(gt.stopPropagation(),bt(gt.clientX))});const Ct=gt=>{Y&&(gt.stopPropagation(),Y=!1,Fe.classList.remove("is-dragging"),Fe.hasPointerCapture(gt.pointerId)&&Fe.releasePointerCapture(gt.pointerId))};Fe.addEventListener("pointerup",Ct),Fe.addEventListener("pointercancel",Ct),Fe.addEventListener("keydown",gt=>{const Rt=gt.shiftKey?1:.25;gt.key==="ArrowLeft"||gt.key==="ArrowDown"?(gt.preventDefault(),Q(a-Rt,{immediateBake:!0})):(gt.key==="ArrowRight"||gt.key==="ArrowUp")&&(gt.preventDefault(),Q(a+Rt,{immediateBake:!0}))})}let Z=!1,Lt=null;const Gt=document.getElementById("focus-ping"),Zt=new C,Kt=new C;function ve(Y,bt){Gt&&(Gt.style.left=`${Y}px`,Gt.style.top=`${bt}px`,Gt.classList.remove("is-pinging"),Gt.offsetWidth,Gt.classList.add("is-pinging"))}function xe(Y){Z=!!Y,Z||(Lt=null),ce&&(ce.classList.toggle("is-active",Z),ce.setAttribute("aria-pressed",Z?"true":"false"))}ce&&(ce.addEventListener("pointerdown",Y=>Y.stopPropagation()),ce.addEventListener("pointerup",Y=>Y.stopPropagation()),ce.addEventListener("click",Y=>{Y.stopPropagation(),xe(!Z)}));let oe="mount",re=null,pe=!1,Ie=null;const U=new C,nt=Ft.clone(),st=St.clone();let ht="none",At=0,te=.7;const se=new C,ee=new C,jt=new C,qt=new C,ne=new gn,ze=new gn;let Wt=0;function T(Y){Be&&(Be.style.display=Y?"inline-flex":"none")}let Se=!1;function me(Y){Se=!!Y,_e&&_e.classList.toggle("is-open",Se),le&&(le.classList.toggle("is-active",Se),le.setAttribute("aria-expanded",Se?"true":"false"))}function qe(){Pe&&Pe.classList.toggle("is-active",pe)}function Ke(Y,bt=!0){qe(),oe=Y;let Ct=null;for(const gt of Jt){const Rt=gt.dataset.mode===Y;gt.classList.toggle("is-active",Rt),gt.setAttribute("aria-pressed",Rt?"true":"false"),Rt&&(Ct=gt)}Bt&&Ct&&(bt||(Bt.style.transition="none"),Bt.style.width=`${Ct.offsetWidth}px`,Bt.style.transform=`translateX(${Ct.offsetLeft}px)`,bt||(Bt.offsetWidth,Bt.style.transition=""))}requestAnimationFrame(()=>Ke(oe,!1)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>Ke(oe,!1));function Hn(Y){const bt=Pt.getActivePeople();if(bt.length===0)return-1;const Ct=[],gt=[];for(let Qt=0;Qt<bt.length;Qt++)bt[Qt].id!==Y&&(gt.push(bt[Qt].id),(bt[Qt].state==="SKIING"||bt[Qt].state==="RIDING")&&Ct.push(bt[Qt].id));const Rt=Ct.length>0?Ct:gt;return Rt.length===0?bt[0].id:Rt[Math.floor(Math.random()*Rt.length)]}function $t(Y){const bt=Pt.getActivePeople()[Y];if(!bt)return;re===null&&!pe&&Ie===null&&ht!=="to_mount"&&(nt.copy(r.position),st.copy(Et)),Ie=null,pe=!1,Lt=null,re=Y,U.copy(bt.pos),q.enablePan=!1,q.zoomToCursor=!1,q.minDistance=2.6,q.maxDistance=48,q.minPolarAngle=Yt.degToRad(15),q.maxPolarAngle=Yt.degToRad(82),ht="to_follow",At=0,te=.72,se.copy(r.position),ee.copy(q.target),ne.copy(r.quaternion),qt.set(bt.pos.x,bt.pos.y+.25,bt.pos.z);const Ct=-Math.sin(bt.yaw),gt=-Math.cos(bt.yaw),Rt=9.5,Qt=Yt.degToRad(62),Oe=Rt*Math.sin(Qt),je=Rt*Math.cos(Qt);jt.set(qt.x+(Ct*.85-gt*.52)*Oe,Math.max(dt(qt.x,qt.z)+2.5,qt.y+je),qt.z+(gt*.85+Ct*.52)*Oe),we&&(we.textContent=`Following #${Y+1} - ${Pt.getSkierStatus(Y)}`),T(!0),Ke("follow")}function Ze(){if(Qe==="summer")return;re===null&&!pe&&Ie===null&&ht!=="to_mount"&&(nt.copy(r.position),st.copy(Et)),Ie=null,re=null,Lt=null,pe=!0,U.copy(J.pos),q.enablePan=!1,q.zoomToCursor=!1,q.minDistance=1.6,q.maxDistance=42,q.minPolarAngle=Yt.degToRad(15),q.maxPolarAngle=Yt.degToRad(82),ht="to_follow_dog",At=0,te=.72,se.copy(r.position),ee.copy(q.target),ne.copy(r.quaternion),qt.set(J.pos.x,J.pos.y+.16,J.pos.z);const Y=-Math.sin(J.yaw),bt=-Math.cos(J.yaw),Ct=6.2,gt=Yt.degToRad(62),Rt=Ct*Math.sin(gt),Qt=Ct*Math.cos(gt);jt.set(qt.x+(Y*.85-bt*.52)*Rt,Math.max(dt(qt.x,qt.z)+1.8,qt.y+Qt),qt.z+(bt*.85+Y*.52)*Rt),we&&(we.textContent=`Following Dog - ${J.getStatusText()}`),T(!0),Ke("follow")}function Le(Y,bt,Ct,gt,Rt,Qt,Oe,je){re===null&&!pe&&Ie===null&&ht!=="to_mount"&&(nt.copy(r.position),st.copy(Et)),re=null,pe=!1,Lt=null,Ie=new C(Ct,gt,Rt),q.enablePan=!1,q.zoomToCursor=!1,q.minDistance=4.5,q.maxDistance=120,q.minPolarAngle=Yt.degToRad(18),q.maxPolarAngle=Yt.degToRad(82),ht="to_inspect",At=0,te=.72,se.copy(r.position),ee.copy(q.target),qt.copy(Ie),jt.set(Ct+Qt,Math.max(dt(Ct+Qt,Rt+je)+2,gt+Oe),Rt+je),T(!1),Ke(Y)}function Ee(){T(!1),Ke("mount"),!(re===null&&!pe&&Ie===null&&ht==="none")&&(re=null,pe=!1,Ie=null,Lt=null,q.enablePan=!1,q.zoomToCursor=!1,q.minDistance=85,q.maxDistance=460,q.minPolarAngle=X,q.maxPolarAngle=ft,ht="to_mount",At=0,te=.65,se.copy(r.position),ee.copy(q.target),ne.copy(r.quaternion),jt.copy(nt),qt.copy(Et),Ot(nt,ze))}function Ne(Y){var bt;if(me(!1),Y==="mount")Ee();else if(Y==="top"){const Ct=dt(-82,56);Le("top","Summit Huts & 50m Radio Tower",-82,Ct+1.2,56,14,10,-14)}else if(Y==="seat"){const Ct=((bt=g.bridge)==null?void 0:bt.p1)||[51,13.1,96.3],gt=dt(Ct[0]+1.5,Ct[2]+1);Le("seat","Chairlift Spring, Bridge & 12-та станція",Ct[0]+1.5,gt+.5,Ct[2]+1,9,7,-10)}else if(Y==="center"){const Ct=dt(30.5,35.5);Le("center","Center Бугель Base Huts",30.5,Ct+.5,35.5,11,7.5,-11)}else if(Y==="north"){const Ct=dt(-24.5,-47.5);Le("north","North Бугель Base Huts",-24.5,Ct+.5,-47.5,10,7,-11)}else if(Y==="west"){const Ct=dt(-122,-49.5);Le("west","West Бугель Base Huts",-122,Ct+.5,-49.5,11,8,-12)}else if(Y==="follow"){const Ct=Hn(re);Ct>=0&&$t(Ct)}}wt&&(wt.addEventListener("pointerdown",Y=>Y.stopPropagation()),wt.addEventListener("pointerup",Y=>Y.stopPropagation()));for(const Y of Jt)Y.addEventListener("click",bt=>{bt.stopPropagation(),Ne(Y.dataset.mode)});_e&&(_e.addEventListener("pointerdown",Y=>Y.stopPropagation()),_e.addEventListener("pointerup",Y=>Y.stopPropagation())),le&&le.addEventListener("click",Y=>{Y.stopPropagation(),me(!Se)});function xn(){tn||(cn=Qe==="winter"?"summer":"winter",bi=a,tn=!0,Ve=0,cn==="summer"?(K(),Qe="summer",ae.setSeason("summer"),Pt.setSeason("summer"),J.group.visible=!1,Me.mesh.visible=!1,Pe&&(Pe.style.display="none"),(pe||re!==null)&&Ee()):re!==null&&Ee(),en&&(en.textContent=cn==="summer"?"Switch to Winter":"Switch to Summer"))}Pe&&Pe.addEventListener("click",Y=>{Y.stopPropagation(),me(!1),Ze()}),Ce&&Ce.addEventListener("click",Y=>{Y.stopPropagation(),me(!1),xn()}),window.addEventListener("pointerdown",Y=>{Se&&_e&&!_e.contains(Y.target)&&me(!1)}),window.addEventListener("keydown",Y=>{if(Y.key==="Escape"&&Se){me(!1);return}Y.key==="Escape"||Y.key==="1"?Ne("mount"):Y.key==="2"?Ne("top"):Y.key==="3"?Ne("seat"):Y.key==="4"?Ne("center"):Y.key==="5"?Ne("north"):Y.key==="6"?Ne("west"):Y.key==="7"&&Ne("follow")}),q.addEventListener("start",()=>{ht!=="none"&&(ht="none")});const nn=new bd,sn=new ue,Ue=new C,Sn=Pt.pickableMeshes,rn=J.pickableMeshes;function yn(Y,bt,Ct=28){const gt=n.domElement.getBoundingClientRect(),Rt=Y-gt.left,Qt=bt-gt.top;if(sn.set(Rt/gt.width*2-1,-(Qt/gt.height)*2+1),nn.setFromCamera(sn,r),Qe==="winter"&&!tn&&nn.intersectObjects(rn,!1).length>0)return{type:"dog"};const Oe=nn.intersectObjects(Sn,!1);if(Oe.length>0&&Oe[0].instanceId!==void 0){const un=Pt.resolveSkierId(Oe[0].object,Oe[0].instanceId);if(un>=0)return{type:"skier",id:un}}let je=null,kn=1/0;if(Qe==="winter"&&!tn&&(Ue.set(J.pos.x,J.pos.y+.14,J.pos.z).project(r),Ue.z>=-1&&Ue.z<=1)){const un=(Ue.x*.5+.5)*gt.width,Mi=(-Ue.y*.5+.5)*gt.height,ai=Math.hypot(un-Rt,Mi-Qt);ai<=Ct&&(kn=ai+Ue.z*2,je={type:"dog"})}const In=Pt.getActivePeople();for(let un=0;un<In.length;un++){const Mi=In[un].pos;if(Ue.set(Mi.x,Mi.y+.22,Mi.z).project(r),Ue.z<-1||Ue.z>1)continue;const ai=(Ue.x*.5+.5)*gt.width,ms=(-Ue.y*.5+.5)*gt.height,Ai=Math.hypot(ai-Rt,ms-Qt);if(Ai<=Ct){const li=Ai+Ue.z*2;li<kn&&(kn=li,je={type:"skier",id:un})}}return je}function Kn(Y,bt){const Ct=n.domElement.getBoundingClientRect(),gt=Y-Ct.left,Rt=bt-Ct.top;sn.set(gt/Ct.width*2-1,-(Rt/Ct.height)*2+1),nn.setFromCamera(sn,r);const Qt=[R,ie.group,ae.group];for(let In=0;In<zt.chunks.length;In++){const un=zt.chunks[In];un.mesh.visible&&nn.ray.intersectsBox(un.bounds)&&Qt.push(un.mesh)}const je=nn.intersectObjects(Qt,!0).find(In=>!In.object.isPoints);if(je)return je.point.clone();const kn=nn.intersectObject(Ht,!1);return kn.length>0?kn[0].point.clone():null}let Bn=0,zn=0,$n=!1;n.domElement.addEventListener("pointerdown",Y=>{Bn=Y.clientX,zn=Y.clientY,$n=!0}),n.domElement.addEventListener("pointermove",Y=>{if(t||$n)return;const bt=yn(Y.clientX,Y.clientY,20);n.domElement.style.cursor=bt?"pointer":"grab"}),n.domElement.addEventListener("pointerup",Y=>{if($n=!1,Math.hypot(Y.clientX-Bn,Y.clientY-zn)>6||Y.button===2)return;const Ct=yn(Y.clientX,Y.clientY,28);if((Ct==null?void 0:Ct.type)==="dog")Ze();else if((Ct==null?void 0:Ct.type)==="skier")$t(Ct.id);else if(Z&&re===null&&!pe){const gt=Kn(Y.clientX,Y.clientY);gt&&(Lt=gt,ve(Y.clientX,Y.clientY))}}),window.addEventListener("resize",()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight),s.setSize(window.innerWidth,window.innerHeight),Ke(oe,!1)});function Ei(Y,bt,Ct,gt,Rt,Qt){ht="none",re=null,pe=!1,Lt=null,T(!1),q.target.set(Y,bt,Ct);const Oe=new Ha(gt,Yt.degToRad(Rt),Yt.degToRad(Qt)),je=new C().setFromSpherical(Oe);r.position.copy(q.target).add(je),q.update()}window.__TROSTIAN_SIM__={isMobile:t,camera:r,controls:q,nTrees:zt.totalTrees,forestInfo:{totalTrees:zt.totalTrees,baseTrees:zt.baseTrees,extraTrees:zt.extraTrees,chunkCount:zt.chunks.length},nRoutes:S.routes.length,nLifts:D.length,setLiftActive:ae.setLiftActive,switchSeason:xn,getSeason:()=>Qe,getShrubCount:()=>(E==null?void 0:E.totalShrubs)??0,nSkiers:Pt.skiers.length,landmarks:g,enterFollowMode:$t,enterFollowDogMode:Ze,getCullingStats:()=>ri.getStats(),getShadowStats:()=>v.getStats(),getMacroDofState:()=>s.getState(),setDofEnabled:xe,isDofEnabled:()=>Z,getCustomFocusPoint:()=>Lt?Lt.toArray():null,setTimeOfDay:Y=>Q(Y,{immediateBake:!0}),getTimeOfDay:()=>a,setSunDirection:(Y,bt,Ct)=>v.setSunDirection(new C(Y,bt,Ct),{forestCtrl:zt,skyDome:u,terrainMat:xt}),getDogState:()=>J.getStateSummary(),getDogScreenPos:()=>{const Y=new C(J.pos.x,J.pos.y+.14,J.pos.z).project(r),bt=n.domElement.getBoundingClientRect();return{x:bt.left+(Y.x*.5+.5)*bt.width,y:bt.top+(-Y.y*.5+.5)*bt.height,ndcZ:Y.z}},enterInspectLandmark:Le,returnToMountView:Ee,selectViewMode:Ne,getActiveMode:()=>oe,focusPoint:Ei,getSkierSummary:Y=>{const bt=Pt.getActivePeople()[Y];return bt?{id:bt.id,isAero:bt.isAero,state:bt.state,yaw:bt.yaw,skiPitch:bt.skiPitch}:null},findSkierByFilter:Y=>{var bt;return((bt=Pt.getActivePeople().find(Y))==null?void 0:bt.id)??-1},getMountAngles:()=>{const Y=r.position.x-Et.x,bt=r.position.y-Et.y,Ct=r.position.z-Et.z,gt=Math.hypot(Y,bt,Ct)||1,Rt=Yt.radToDeg(Math.acos(Yt.clamp(bt/gt,-1,1))),Qt=new C(0,0,-1).applyQuaternion(r.quaternion),Oe=Yt.radToDeg(Math.acos(Yt.clamp(-Qt.y,-1,1)));return{target:q.target.toArray(),camPos:r.position.toArray(),orbitPolarDeg:Rt,lookFromVertDeg:Oe}},getFollowedSkierId:()=>re,getSkierScreenPos:Y=>{const bt=Pt.getActivePeople()[Y];if(!bt)return null;const Ct=new C(bt.pos.x,bt.pos.y+.22,bt.pos.z).project(r),gt=n.domElement.getBoundingClientRect();return{x:gt.left+(Ct.x*.5+.5)*gt.width,y:gt.top+(-Ct.y*.5+.5)*gt.height,ndcZ:Ct.z}},getVisibleSkiers:()=>{const Y=n.domElement.getBoundingClientRect(),bt=[],Ct=Pt.getActivePeople();for(let gt=0;gt<Ct.length;gt++){const Rt=Ct[gt],Qt=new C(Rt.pos.x,Rt.pos.y+.22,Rt.pos.z).project(r);Qt.z>=-1&&Qt.z<=1&&Math.abs(Qt.x)<=.85&&Math.abs(Qt.y)<=.85&&bt.push({id:gt,x:Y.left+(Qt.x*.5+.5)*Y.width,y:Y.top+(-Qt.y*.5+.5)*Y.height,dist:r.position.distanceTo(Rt.pos)})}return bt.sort((gt,Rt)=>gt.dist-Rt.dist),bt}};const ri=Rg({fovPaddingDeg:22,trailPaddingDeg:32,forestPaddingDeg:36,forestNearDist:16}),Rn=new C,wn=new C;let Ti=performance.now();function Jn(Y){requestAnimationFrame(Jn);const bt=Math.min(.05,(Y-Ti)/1e3);if(Ti=Y,ri.updateFromCamera(r),zt.updateVisibility(ri),E&&E.group.visible&&E.updateVisibility(ri),tn){Ve+=bt;const gt=Math.min(1,Ve/Cn),Rt=gt*gt*(3-2*gt);oi=cn==="summer"?Rt:1-Rt,et(oi);const Qt=gt*ps%1,Oe=M_(Qt,oi);Q(Oe.hours,{skipForestBake:!0,todOverride:Oe}),gt>=1&&(tn=!1,oi=cn==="summer"?1:0,et(oi),cn==="winter"&&(Qe="winter",ae.setSeason("winter"),Pt.setSeason("winter"),J.group.visible=!0,Me.mesh.visible=!0,Pe&&(Pe.style.display="")),Q(bi,{immediateBake:!0}))}if(ae.advanceLifts(bt),Pt.updateSkiers(bt,Y*.001,r.position,ri,re),Qe==="winter"&&(J.update(bt,Y*.001,Pt.skiers,r.position),Me.update(Y*.001),G.update(Y*.001,n.domElement.height)),ie.updateLandmarks(Y*.001),ae.updateCarrierVisuals(ri),ct.updateAtmosphere(bt),ht!=="none"){At+=bt;const gt=Math.min(1,At/te),Rt=1-Math.pow(1-gt,3);if(ht==="to_follow"&&re!==null){const Qt=Pt.getActivePeople()[re];Qt&&(Rn.subVectors(Qt.pos,U),qt.add(Rn),jt.add(Rn),U.copy(Qt.pos))}else ht==="to_follow_dog"&&pe&&(Rn.subVectors(J.pos,U),qt.add(Rn),jt.add(Rn),U.copy(J.pos));q.target.lerpVectors(ee,qt,Rt),r.position.lerpVectors(se,jt,Rt),ht==="to_mount"?r.quaternion.slerpQuaternions(ne,ze,Rt):q.update(),gt>=1&&(ht==="to_mount"&&(q.target.copy(Et),q.update(),Ot(r.position,r.quaternion)),ht="none")}else if(re!==null){const gt=Pt.getActivePeople()[re];if(!gt)Ee();else{wn.set(gt.pos.x,gt.pos.y+.25,gt.pos.z),Rn.subVectors(wn,q.target),q.target.addScaledVector(Rn,Math.min(1,bt*12)),r.position.addScaledVector(Rn,Math.min(1,bt*12)),U.copy(gt.pos),q.update();const Rt=dt(r.position.x,r.position.z);r.position.y<Rt+1.1&&(r.position.y=Rt+1.1,r.lookAt(q.target)),Y-Wt>180&&we&&(Wt=Y,we.textContent=`Following #${re+1} - ${Pt.getSkierStatus(re)}`)}}else if(pe){wn.set(J.pos.x,J.pos.y+.16,J.pos.z),Rn.subVectors(wn,q.target),q.target.addScaledVector(Rn,Math.min(1,bt*12)),r.position.addScaledVector(Rn,Math.min(1,bt*12)),U.copy(J.pos),q.update();const gt=dt(r.position.x,r.position.z);r.position.y<gt+1&&(r.position.y=gt+1,r.lookAt(q.target)),Y-Wt>180&&we&&(Wt=Y,we.textContent=`Following Dog - ${J.getStatusText()}`)}else if(Ie!==null){q.target.copy(Ie),q.update();const gt=dt(r.position.x,r.position.z);r.position.y<gt+1.5&&(r.position.y=gt+1.5,r.lookAt(q.target))}else{q.target.copy(Et),q.update();const gt=dt(r.position.x,r.position.z);r.position.y<gt+2.5&&(r.position.y=gt+2.5),Ot(r.position,r.quaternion)}if(v.updateDynamicShadow(r,q.target),re!==null){const gt=Pt.getActivePeople()[re];gt?wn.set(gt.pos.x,gt.pos.y+.25,gt.pos.z):wn.copy(q.target)}else pe?wn.set(J.pos.x,J.pos.y+.16,J.pos.z):Lt!==null?wn.copy(Lt):Ie!==null?wn.copy(q.target):wn.set(Et.x,38,Et.z);Zt.set(0,0,-1).applyQuaternion(r.quaternion);const Ct=Math.max(r.near+.1,Kt.subVectors(wn,r.position).dot(Zt));s.render(o,r,{active:Z,focusDist:Ct,isDog:pe,dt:bt})}requestAnimationFrame(Jn)}S_().catch(i=>{console.error("Trostian 3D init failed:",i)});

(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hu="170",k1=0,Id=1,O1=2,Im=1,z1=2,Pi=3,ls=0,fn=1,En=2,os=0,yr=1,ui=2,Dd=3,Fd=4,G1=5,ws=100,H1=101,V1=102,W1=103,X1=104,q1=200,Y1=201,j1=202,$1=203,jc=204,$c=205,K1=206,Z1=207,J1=208,Q1=209,t_=210,e_=211,n_=212,i_=213,s_=214,Kc=0,Zc=1,Jc=2,wr=3,Qc=4,th=5,eh=6,nh=7,Dm=0,r_=1,o_=2,Ui=0,a_=1,l_=2,c_=3,h_=4,u_=5,d_=6,f_=7,Fm=300,Tr=301,Ar=302,ih=303,sh=304,rl=306,rh=1e3,Li=1001,oh=1002,bn=1003,p_=1004,Jo=1005,Ae=1006,Fl=1007,As=1008,fi=1009,Um=1010,Nm=1011,Ro=1012,uu=1013,Os=1014,ci=1015,Wr=1016,du=1017,fu=1018,Cr=1020,Bm=35902,km=1021,Om=1022,On=1023,zm=1024,Gm=1025,xr=1026,Pr=1027,Hm=1028,pu=1029,Vm=1030,mu=1031,gu=1033,Fa=33776,Ua=33777,Na=33778,Ba=33779,ah=35840,lh=35841,ch=35842,hh=35843,uh=36196,dh=37492,fh=37496,ph=37808,mh=37809,gh=37810,_h=37811,vh=37812,yh=37813,xh=37814,Mh=37815,Sh=37816,Eh=37817,bh=37818,wh=37819,Th=37820,Ah=37821,ka=36492,Ch=36494,Ph=36495,Wm=36283,Rh=36284,Lh=36285,Ih=36286,m_=3200,g_=3201,__=0,v_=1,is="",je="srgb",Xr="srgb-linear",ol="linear",ae="srgb",$s=7680,Ud=519,y_=512,x_=513,M_=514,Xm=515,S_=516,E_=517,b_=518,w_=519,Nd=35044,T_=35048,Ii="300 es",Di=2e3,qa=2001;class qr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bd=1234567;const bo=Math.PI/180,Lo=180/Math.PI;function Yr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function ln(n,t,e){return Math.max(t,Math.min(e,n))}function _u(n,t){return(n%t+t)%t}function A_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function C_(n,t,e){return n!==t?(e-n)/(t-n):0}function wo(n,t,e){return(1-e)*n+e*t}function P_(n,t,e,i){return wo(n,t,1-Math.exp(-e*i))}function R_(n,t=1){return t-Math.abs(_u(n,t*2)-t)}function L_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function I_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function D_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function F_(n,t){return n+Math.random()*(t-n)}function U_(n){return n*(.5-Math.random())}function N_(n){n!==void 0&&(Bd=n);let t=Bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function B_(n){return n*bo}function k_(n){return n*Lo}function O_(n){return(n&n-1)===0&&n!==0}function z_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function H_(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ls={DEG2RAD:bo,RAD2DEG:Lo,generateUUID:Yr,clamp:ln,euclideanModulo:_u,mapLinear:A_,inverseLerp:C_,lerp:wo,damp:P_,pingpong:R_,smoothstep:L_,smootherstep:I_,randInt:D_,randFloat:F_,randFloatSpread:U_,seededRandom:N_,degToRad:B_,radToDeg:k_,isPowerOfTwo:O_,ceilPowerOfTwo:z_,floorPowerOfTwo:G_,setQuaternionFromProperEuler:H_,normalize:sn,denormalize:pr};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,s,r,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],E=s[1],M=s[4],v=s[7],C=s[2],b=s[5],w=s[8];return r[0]=o*_+a*E+l*C,r[3]=o*g+a*M+l*b,r[6]=o*p+a*v+l*w,r[1]=c*_+h*E+u*C,r[4]=c*g+h*M+u*b,r[7]=c*p+h*v+u*w,r[2]=d*_+f*E+m*C,r[5]=d*g+f*M+m*b,r[8]=d*p+f*v+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ul=new Ot;function qm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V_(){const n=Ya("canvas");return n.style.display="block",n}const kd={};function yo(n){n in kd||(kd[n]=!0,console.warn(n))}function W_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function X_(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function q_(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===is?ol:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Od=[.64,.33,.3,.6,.15,.06],zd=[.2126,.7152,.0722],Gd=[.3127,.329],Hd=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Xr]:{primaries:Od,whitePoint:Gd,transfer:ol,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:zd,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:Od,whitePoint:Gd,transfer:ae,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:zd,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});let Ks;class Y_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ks===void 0&&(Ks=Ya("canvas")),Ks.width=t.width,Ks.height=t.height;const i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ya("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ni(e[i]/255)*255):e[i]=Ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let j_=0;class Ym{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Y_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $_=0;class ke extends qr{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,i=Li,s=Li,r=Ae,o=As,a=On,l=fi,c=ke.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Yr(),this.name="",this.source=new Ym(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rh:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rh:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Fm;ke.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,i=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(f+1)/2,C=(p+1)/2,b=(h+d)/4,w=(u+_)/4,P=(m+g)/4;return M>v&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=w/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=P/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K_ extends qr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ym(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends K_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class jm extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Z_ extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ko{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*E);g=Math.sin(g*b)/C,a=Math.sin(a*b)/C}const v=a*E;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bl=new N,Wd=new ko;class Oo{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),ta.subVectors(this.max,co),Zs.subVectors(t.a,co),Js.subVectors(t.b,co),Qs.subVectors(t.c,co),Wi.subVectors(Js,Zs),Xi.subVectors(Qs,Js),ps.subVectors(Zs,Qs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ps.z,ps.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ps.z,0,-ps.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ps.y,ps.x,0];return!kl(e,Zs,Js,Qs,ta)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,Zs,Js,Qs,ta))?!1:(ea.crossVectors(Wi,Xi),e=[ea.x,ea.y,ea.z],kl(e,Zs,Js,Qs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Qo=new Oo,Zs=new N,Js=new N,Qs=new N,Wi=new N,Xi=new N,ps=new N,co=new N,ta=new N,ea=new N,ms=new N;function kl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ms.fromArray(n,r);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const J_=new Oo,ho=new N,Ol=new N;class al{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):J_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Ol)),this.expandByPoint(ho.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new N,zl=new N,na=new N,qi=new N,Gl=new N,ia=new N,Hl=new N;class ll{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(zl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=qi.dot(this.direction),l=-qi.dot(na),c=qi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(na,d),f}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);const i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){Gl.subVectors(e,t),ia.subVectors(i,t),Hl.crossVectors(Gl,ia);let o=this.direction.dot(Hl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,t);const l=a*this.direction.dot(ia.crossVectors(qi,ia));if(l<0)return null;const c=a*this.direction.dot(Gl.cross(qi));if(c<0||l+c>o)return null;const h=-a*qi.dot(Hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q_,t,t2)}lookAt(t,e,i){const s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Yi.crossVectors(i,gn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Yi.crossVectors(i,gn)),Yi.normalize(),sa.crossVectors(gn,Yi),s[0]=Yi.x,s[4]=sa.x,s[8]=gn.x,s[1]=Yi.y,s[5]=sa.y,s[9]=gn.y,s[2]=Yi.z,s[6]=sa.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],E=i[3],M=i[7],v=i[11],C=i[15],b=s[0],w=s[4],P=s[8],x=s[12],y=s[1],S=s[5],I=s[9],T=s[13],L=s[2],U=s[6],B=s[10],V=s[14],F=s[3],H=s[7],Y=s[11],J=s[15];return r[0]=o*b+a*y+l*L+c*F,r[4]=o*w+a*S+l*U+c*H,r[8]=o*P+a*I+l*B+c*Y,r[12]=o*x+a*T+l*V+c*J,r[1]=h*b+u*y+d*L+f*F,r[5]=h*w+u*S+d*U+f*H,r[9]=h*P+u*I+d*B+f*Y,r[13]=h*x+u*T+d*V+f*J,r[2]=m*b+_*y+g*L+p*F,r[6]=m*w+_*S+g*U+p*H,r[10]=m*P+_*I+g*B+p*Y,r[14]=m*x+_*T+g*V+p*J,r[3]=E*b+M*y+v*L+C*F,r[7]=E*w+M*S+v*U+C*H,r[11]=E*P+M*I+v*B+C*Y,r[15]=E*x+M*T+v*V+C*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],E=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,C=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,b=e*E+i*M+s*v+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=E*w,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*w,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,t[4]=M*w,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*w,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=v*w,t[9]=(m*u*r-h*_*r-m*i*f+e*_*f+h*i*p-e*u*p)*w,t[10]=(o*_*r-m*a*r+m*i*c-e*_*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=C*w,t[13]=(h*_*s-m*u*s+m*i*d-e*_*d-h*i*g+e*u*g)*w,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,E=l*c,M=l*h,v=l*u,C=i.x,b=i.y,w=i.z;return s[0]=(1-(_+p))*C,s[1]=(f+v)*C,s[2]=(m-M)*C,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+p))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(m+M)*w,s[9]=(g-E)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=tr.set(s[0],s[1],s[2]).length();const o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);const c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Di){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,m;if(a===Di)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===qa)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Di){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h;let m,_;if(a===Di)m=(o+r)*u,_=-2*u;else if(a===qa)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const tr=new N,qn=new Ee,Q_=new N(0,0,0),t2=new N(1,1,1),Yi=new N,sa=new N,gn=new N,Xd=new Ee,qd=new ko;class Bi{constructor(t=0,e=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qd.setFromEuler(this),this.setFromQuaternion(qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let e2=0;const Yd=new N,er=new ko,bi=new Ee,ra=new N,uo=new N,n2=new N,i2=new ko,jd=new N(1,0,0),$d=new N(0,1,0),Kd=new N(0,0,1),Zd={type:"added"},s2={type:"removed"},nr={type:"childadded",child:null},Vl={type:"childremoved",child:null};class cn extends qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new N,e=new Bi,i=new ko,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ot}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(uo,ra,this.up):bi.lookAt(ra,uo,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(bi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s2),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,n2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,i2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new N(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new N,wi=new N,Wl=new N,Ti=new N,ir=new N,sr=new N,Jd=new N,Xl=new N,ql=new N,Yl=new N,jl=new Re,$l=new Re,Kl=new Re;class Kn{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yn.subVectors(t,e),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yn.subVectors(s,e),wi.subVectors(i,e),Wl.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(wi),l=Yn.dot(Wl),c=wi.dot(wi),h=wi.dot(Wl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jl.setScalar(0),$l.setScalar(0),Kl.setScalar(0),jl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,i),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,i,s){return Yn.subVectors(i,e),wi.subVectors(t,e),Yn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Yn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Kn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ir.subVectors(s,i),sr.subVectors(r,i),Xl.subVectors(t,i);const l=ir.dot(Xl),c=sr.dot(Xl);if(l<=0&&c<=0)return e.copy(i);ql.subVectors(t,s);const h=ir.dot(ql),u=sr.dot(ql);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ir,o);Yl.subVectors(t,r);const f=ir.dot(Yl),m=sr.dot(Yl);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(sr,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Jd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Jd,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=_u(t,1),e=ln(e,0,1),i=ln(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zl(o,r,t+1/3),this.g=Zl(o,r,t),this.b=Zl(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const i=$m[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Zt.fromWorkingColorSpace(Je.copy(this),t),Math.round(ln(Je.r*255,0,255))*65536+Math.round(ln(Je.g*255,0,255))*256+Math.round(ln(Je.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=je){Zt.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(oa);const i=wo(ji.h,oa.h,e),s=wo(ji.s,oa.s,e),r=wo(ji.l,oa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Vt;Vt.NAMES=$m;let r2=0;class zo extends qr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=Yr(),this.name="",this.blending=yr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=$c,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Io extends zo{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Dm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new N,aa=new Ht;class re{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nd&&(t.usage=this.usage),t}}class Km extends re{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zm extends re{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class se extends re{constructor(t,e,i){super(new Float32Array(t),e,i)}}let o2=0;const Fn=new Ee,Jl=new cn,rr=new N,_n=new Oo,fo=new Oo,We=new N;class Fe extends qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qm(t)?Zm:Km)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(_n.min,fo.min),_n.expandByPoint(We),We.addVectors(_n.max,fo.max),_n.expandByPoint(We)):(_n.expandByPoint(fo.min),_n.expandByPoint(fo.max))}_n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),We.add(rr)),s=Math.max(s,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;const c=new N,h=new N,u=new N,d=new Ht,f=new Ht,m=new Ht,_=new N,g=new N;function p(P,x,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const S=1/(f.x*m.y-m.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(S),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(S),a[P].add(_),a[x].add(_),a[y].add(_),l[P].add(g),l[x].add(g),l[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,x=E.length;P<x;++P){const y=E[P],S=y.start,I=y.count;for(let T=S,L=S+I;T<L;T+=3)p(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const M=new N,v=new N,C=new N,b=new N;function w(P){C.fromBufferAttribute(s,P),b.copy(C);const x=a[P];M.copy(x),M.sub(C.multiplyScalar(C.dot(x))).normalize(),v.crossVectors(b,x);const S=v.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,S)}for(let P=0,x=E.length;P<x;++P){const y=E[P],S=y.start,I=y.count;for(let T=S,L=S+I;T<L;T+=3)w(t.getX(T+0)),w(t.getX(T+1)),w(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qd=new Ee,gs=new ll,la=new al,tf=new N,ca=new N,ha=new N,ua=new N,Ql=new N,da=new N,ef=new N,fa=new N;class Ne extends cn{constructor(t=new Fe,e=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ql.fromBufferAttribute(u,t),o?da.addScaledVector(Ql,h):da.addScaledVector(Ql.sub(e),h))}e.add(da)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(la.containsPoint(gs.origin)===!1&&(gs.intersectSphere(la,tf)===null||gs.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Qd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=E,C=M;v<C;v+=3){const b=a.getX(v),w=a.getX(v+1),P=a.getX(v+2);s=pa(this,p,t,i,c,h,u,b,w,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const E=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=pa(this,o,t,i,c,h,u,E,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=E,C=M;v<C;v+=3){const b=v,w=v+1,P=v+2;s=pa(this,p,t,i,c,h,u,b,w,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const E=g,M=g+1,v=g+2;s=pa(this,o,t,i,c,h,u,E,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function a2(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ls,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:n}}function pa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ca),n.getVertexPosition(l,ha),n.getVertexPosition(c,ua);const h=a2(n,t,e,i,ca,ha,ua,ef);if(h){const u=new N;Kn.getBarycoord(ef,ca,ha,ua,u),s&&(h.uv=Kn.getInterpolatedAttribute(s,a,l,c,u,new Ht)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,a,l,c,u,new Ht)),o&&(h.normal=Kn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Kn.getNormal(ca,ha,ua,d.normal),h.face=d,h.barycoord=u}return h}class Go extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(_,g,p,E,M,v,C,b,w,P,x){const y=v/w,S=C/P,I=v/2,T=C/2,L=b/2,U=w+1,B=P+1;let V=0,F=0;const H=new N;for(let Y=0;Y<B;Y++){const J=Y*S-T;for(let rt=0;rt<U;rt++){const Pt=rt*y-I;H[_]=Pt*E,H[g]=J*M,H[p]=L,c.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[p]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(rt/w),u.push(1-Y/P),V+=1}}for(let Y=0;Y<P;Y++)for(let J=0;J<w;J++){const rt=d+J+U*Y,Pt=d+J+U*(Y+1),j=d+(J+1)+U*(Y+1),Z=d+(J+1)+U*Y;l.push(rt,Pt,Z),l.push(Pt,j,Z),F+=6}a.addGroup(f,F,x),f+=F,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function rn(n){const t={};for(let e=0;e<n.length;e++){const i=Rr(n[e]);for(const s in i)t[s]=i[s]}return t}function l2(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const c2={clone:Rr,merge:rn};var h2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xe extends zo{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h2,this.fragmentShader=u2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=l2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Qm extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new N,nf=new Ht,sf=new Ht;class Sn extends Qm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,ar=1;class d2 extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(or,ar,t,e);s.layers=this.layers,this.add(s);const r=new Sn(or,ar,t,e);r.layers=this.layers,this.add(r);const o=new Sn(or,ar,t,e);o.layers=this.layers,this.add(o);const a=new Sn(or,ar,t,e);a.layers=this.layers,this.add(a);const l=new Sn(or,ar,t,e);l.layers=this.layers,this.add(l);const c=new Sn(or,ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class t0 extends ke{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Tr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class f2 extends cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new t0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ae}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Go(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:os});r.uniforms.tEquirect.value=e;const o=new Ne(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=Ae),new d2(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const tc=new N,p2=new N,m2=new Ot;class es{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=tc.subVectors(i,e).cross(p2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(tc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||m2.getNormalMatrix(t),s=this.coplanarPoint(tc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new al,ma=new N;class e0{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],E=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-f,v-p).normalize(),i[1].setComponents(l+r,d+c,g+f,v+p).normalize(),i[2].setComponents(l+o,d+h,g+m,v+E).normalize(),i[3].setComponents(l-o,d-h,g-m,v-E).normalize(),i[4].setComponents(l-a,d-u,g-_,v-M).normalize(),e===Di)i[5].setComponents(l+a,d+u,g+_,v+M).normalize();else if(e===qa)i[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function n0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g2(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Zn extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const E=p*d-o;for(let M=0;M<c;M++){const v=M*u-r;m.push(v,-E,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const M=E+c*p,v=E+c*(p+1),C=E+1+c*(p+1),b=E+1+c*p;f.push(M,v,b),f.push(v,C,b)}this.setIndex(f),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}var _2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,b2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w2=`#ifdef USE_BATCHING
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
#endif`,T2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R2=`#ifdef USE_IRIDESCENCE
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
#endif`,L2=`#ifdef USE_BUMPMAP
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
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z2=`#define PI 3.141592653589793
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
} // validated`,G2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H2=`vec3 transformedNormal = objectNormal;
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
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y2="gl_FragColor = linearToOutputTexel( gl_FragColor );",j2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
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
#endif`,K2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q2=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ov=`#ifdef USE_NORMALMAP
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
#endif`,zv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,by=`#define DISTANCE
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
}`,wy=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,jy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:_2,alphahash_pars_fragment:v2,alphamap_fragment:y2,alphamap_pars_fragment:x2,alphatest_fragment:M2,alphatest_pars_fragment:S2,aomap_fragment:E2,aomap_pars_fragment:b2,batching_pars_vertex:w2,batching_vertex:T2,begin_vertex:A2,beginnormal_vertex:C2,bsdfs:P2,iridescence_fragment:R2,bumpmap_pars_fragment:L2,clipping_planes_fragment:I2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:F2,clipping_planes_vertex:U2,color_fragment:N2,color_pars_fragment:B2,color_pars_vertex:k2,color_vertex:O2,common:z2,cube_uv_reflection_fragment:G2,defaultnormal_vertex:H2,displacementmap_pars_vertex:V2,displacementmap_vertex:W2,emissivemap_fragment:X2,emissivemap_pars_fragment:q2,colorspace_fragment:Y2,colorspace_pars_fragment:j2,envmap_fragment:$2,envmap_common_pars_fragment:K2,envmap_pars_fragment:Z2,envmap_pars_vertex:J2,envmap_physical_pars_fragment:cv,envmap_vertex:Q2,fog_vertex:tv,fog_pars_vertex:ev,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:xv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:Sv,map_fragment:Ev,map_pars_fragment:bv,map_particle_fragment:wv,map_particle_pars_fragment:Tv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Pv,morphcolor_vertex:Rv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Iv,morphtarget_vertex:Dv,normal_fragment_begin:Fv,normal_fragment_maps:Uv,normal_pars_fragment:Nv,normal_pars_vertex:Bv,normal_vertex:kv,normalmap_pars_fragment:Ov,clearcoat_normal_fragment_begin:zv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Hv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:jv,dithering_pars_fragment:$v,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:ty,shadowmask_pars_fragment:ey,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:sy,skinnormal_vertex:ry,specularmap_fragment:oy,specularmap_pars_fragment:ay,tonemapping_fragment:ly,tonemapping_pars_fragment:cy,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:dy,uv_pars_vertex:fy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:_y,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:xy,cube_frag:My,depth_vert:Sy,depth_frag:Ey,distanceRGBA_vert:by,distanceRGBA_frag:wy,equirect_vert:Ty,equirect_frag:Ay,linedashed_vert:Cy,linedashed_frag:Py,meshbasic_vert:Ry,meshbasic_frag:Ly,meshlambert_vert:Iy,meshlambert_frag:Dy,meshmatcap_vert:Fy,meshmatcap_frag:Uy,meshnormal_vert:Ny,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:Oy,meshphysical_vert:zy,meshphysical_frag:Gy,meshtoon_vert:Hy,meshtoon_frag:Vy,points_vert:Wy,points_frag:Xy,shadow_vert:qy,shadow_frag:Yy,sprite_vert:jy,sprite_frag:$y},at={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},li={basic:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:rn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:rn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:rn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:rn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:rn([at.points,at.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:rn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:rn([at.common,at.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:rn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:rn([at.sprite,at.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:rn([at.common,at.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:rn([at.lights,at.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ga={r:0,b:0,g:0},vs=new Bi,Ky=new Ee;function Zy(n,t,e,i,s,r,o){const a=new Vt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function _(E){let M=!1;const v=m(E);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===rl)?(h===void 0&&(h=new Ne(new Go(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Rr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(M.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(vs)),h.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new Zn(2,2),new xe({name:"BackgroundMaterial",uniforms:Rr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,M){E.getRGB(ga,Jm(n)),i.buffers.color.setClear(ga.r,ga.g,ga.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:g}}function Jy(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(y,S,I,T,L){let U=!1;const B=u(T,I,S);r!==B&&(r=B,c(r.object)),U=f(y,T,I,L),U&&m(y,T,I,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(y,S,I,T),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,S,I){const T=I.wireframe===!0;let L=i[y.id];L===void 0&&(L={},i[y.id]=L);let U=L[S.id];U===void 0&&(U={},L[S.id]=U);let B=U[T];return B===void 0&&(B=d(l()),U[T]=B),B}function d(y){const S=[],I=[],T=[];for(let L=0;L<e;L++)S[L]=0,I[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:T,object:y,attributes:{},index:null}}function f(y,S,I,T){const L=r.attributes,U=S.attributes;let B=0;const V=I.getAttributes();for(const F in V)if(V[F].location>=0){const Y=L[F];let J=U[F];if(J===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;B++}return r.attributesNum!==B||r.index!==T}function m(y,S,I,T){const L={},U=S.attributes;let B=0;const V=I.getAttributes();for(const F in V)if(V[F].location>=0){let Y=U[F];Y===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));const J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),L[F]=J,B++}r.attributes=L,r.attributesNum=B,r.index=T}function _(){const y=r.newAttributes;for(let S=0,I=y.length;S<I;S++)y[S]=0}function g(y){p(y,0)}function p(y,S){const I=r.newAttributes,T=r.enabledAttributes,L=r.attributeDivisors;I[y]=1,T[y]===0&&(n.enableVertexAttribArray(y),T[y]=1),L[y]!==S&&(n.vertexAttribDivisor(y,S),L[y]=S)}function E(){const y=r.newAttributes,S=r.enabledAttributes;for(let I=0,T=S.length;I<T;I++)S[I]!==y[I]&&(n.disableVertexAttribArray(I),S[I]=0)}function M(y,S,I,T,L,U,B){B===!0?n.vertexAttribIPointer(y,S,I,L,U):n.vertexAttribPointer(y,S,I,T,L,U)}function v(y,S,I,T){_();const L=T.attributes,U=I.getAttributes(),B=S.defaultAttributeValues;for(const V in U){const F=U[V];if(F.location>=0){let H=L[V];if(H===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){const Y=H.normalized,J=H.itemSize,rt=t.get(H);if(rt===void 0)continue;const Pt=rt.buffer,j=rt.type,Z=rt.bytesPerElement,ot=j===n.INT||j===n.UNSIGNED_INT||H.gpuType===uu;if(H.isInterleavedBufferAttribute){const et=H.data,dt=et.stride,vt=H.offset;if(et.isInstancedInterleavedBuffer){for(let Ct=0;Ct<F.locationSize;Ct++)p(F.location+Ct,et.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ct=0;Ct<F.locationSize;Ct++)g(F.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Ct=0;Ct<F.locationSize;Ct++)M(F.location+Ct,J/F.locationSize,j,Y,dt*Z,(vt+J/F.locationSize*Ct)*Z,ot)}else{if(H.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)p(F.location+et,H.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let et=0;et<F.locationSize;et++)g(F.location+et);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let et=0;et<F.locationSize;et++)M(F.location+et,J/F.locationSize,j,Y,J*Z,J/F.locationSize*et*Z,ot)}}else if(B!==void 0){const Y=B[V];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(F.location,Y);break;case 3:n.vertexAttrib3fv(F.location,Y);break;case 4:n.vertexAttrib4fv(F.location,Y);break;default:n.vertexAttrib1fv(F.location,Y)}}}}E()}function C(){P();for(const y in i){const S=i[y];for(const I in S){const T=S[I];for(const L in T)h(T[L].object),delete T[L];delete S[I]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const S=i[y.id];for(const I in S){const T=S[I];for(const L in T)h(T[L].object),delete T[L];delete S[I]}delete i[y.id]}function w(y){for(const S in i){const I=i[S];if(I[y.id]===void 0)continue;const T=I[y.id];for(const L in T)h(T[L].object),delete T[L];delete I[y.id]}}function P(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:x,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function Qy(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==On&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==fi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ci&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function ex(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new es,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const E=r?0:i,M=E*4;let v=p.clippingState||null;l.value=v,v=h(m,d,M,f);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function nx(n){let t=new WeakMap;function e(o,a){return a===ih?o.mapping=Tr:a===sh&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ih||a===sh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new f2(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class i0 extends Qm{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _r=4,rf=[.125,.215,.35,.446,.526,.582],Ts=20,ec=new i0,of=new Vt;let nc=null,ic=0,sc=0,rc=!1;const Es=(1+Math.sqrt(5))/2,lr=1/Es,af=[new N(-Es,lr,0),new N(Es,lr,0),new N(-lr,0,Es),new N(lr,0,Es),new N(0,Es,-lr),new N(0,Es,lr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class lf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,t.scissorTest=!1,_a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ae,minFilter:Ae,generateMipmaps:!1,type:Wr,format:On,colorSpace:Xr,depthBuffer:!1},s=cf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ix(r)),this._blurMaterial=sx(r,t,e)}return s}_compileMaterial(t){const e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,ec)}_sceneToCubeUV(t,e,i,s){const a=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(of),h.toneMapping=Ui,h.autoClear=!1;const f=new Io({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Ne(new Go,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(of),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;_a(s,E*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Tr||t.mapping===Ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;_a(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ec)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=af[(s-r-1)%af.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ne(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);const p=[];let E=0;for(let w=0;w<Ts;++w){const P=w/_,x=Math.exp(-P*P/2);p.push(x),w===0?E+=x:w<g&&(E+=2*x)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;const v=this._sizeLods[s],C=3*v*(s>M-_r?s-M+_r:0),b=4*(this._cubeSize-v);_a(e,C,b,3*v,2*v),l.setRenderTarget(e),l.render(u,ec)}}function ix(n){const t=[],e=[],i=[];let s=n;const r=n-_r+1+rf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-_r?l=rf[o-n+_r-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,E=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){const w=b%3*2/3-1,P=b>2?0:-1,x=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];E.set(x,_*m*b),M.set(d,g*m*b);const y=[b,b,b,b,b,b];v.set(y,p*m*b)}const C=new Fe;C.setAttribute("position",new re(E,_)),C.setAttribute("uv",new re(M,g)),C.setAttribute("faceIndex",new re(v,p)),t.push(C),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cf(n,t,e){const i=new cs(n,t,e);return i.texture.mapping=rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _a(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sx(n,t,e){const i=new Float32Array(Ts),s=new N(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function hf(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function uf(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function rx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ih||l===sh,h=l===Tr||l===Ar;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new lf(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new lf(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ox(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&yo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ax(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let M=0,v=E.length;M<v;M+=3){const C=E[M+0],b=E[M+1],w=E[M+2];d.push(C,b,b,w,w,C)}}else if(m!==void 0){const E=m.array;_=m.version;for(let M=0,v=E.length/3-1;M<v;M+=3){const C=M+0,b=M+1,w=M+2;d.push(C,b,b,w,w,C)}}else return;const g=new(qm(d)?Zm:Km)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hx(n,t,e){const i=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let C=a.attributes.position.count*v,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const w=new Float32Array(C*b*4*u),P=new jm(w,C,b,u);P.type=ci,P.needsUpdate=!0;const x=v*4;for(let S=0;S<u;S++){const I=p[S],T=E[S],L=M[S],U=C*b*4*S;for(let B=0;B<I.count;B++){const V=B*x;m===!0&&(s.fromBufferAttribute(I,B),w[U+V+0]=s.x,w[U+V+1]=s.y,w[U+V+2]=s.z,w[U+V+3]=0),_===!0&&(s.fromBufferAttribute(T,B),w[U+V+4]=s.x,w[U+V+5]=s.y,w[U+V+6]=s.z,w[U+V+7]=0),g===!0&&(s.fromBufferAttribute(L,B),w[U+V+8]=s.x,w[U+V+9]=s.y,w[U+V+10]=s.z,w[U+V+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Ht(C,b)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ux(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class s0 extends ke{constructor(t,e,i,s,r,o,a,l,c,h=xr){if(h!==xr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xr&&(i=Os),i===void 0&&h===Pr&&(i=Cr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const r0=new ke,df=new s0(1,1),o0=new jm,a0=new Z_,l0=new t0,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),_f=new Float32Array(4);function jr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function gx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),He(e,i)}}function _x(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;gf.set(i),n.uniformMatrix3fv(this.addr,!1,gf),He(e,i)}}function vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;mf.set(i),n.uniformMatrix4fv(this.addr,!1,mf),He(e,i)}}function yx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Ex(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Ax(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=Xm,r=df):r=r0,e.setTexture2D(t||r,s)}function Cx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||a0,s)}function Px(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||l0,s)}function Rx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||o0,s)}function Lx(n){switch(n){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return xx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return bx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(n,t){n.uniform1fv(this.addr,t)}function Dx(n,t){const e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function Fx(n,t){const e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ux(n,t){const e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function Nx(n,t){const e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bx(n,t){const e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kx(n,t){const e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ox(n,t){n.uniform1iv(this.addr,t)}function zx(n,t){n.uniform2iv(this.addr,t)}function Gx(n,t){n.uniform3iv(this.addr,t)}function Hx(n,t){n.uniform4iv(this.addr,t)}function Vx(n,t){n.uniform1uiv(this.addr,t)}function Wx(n,t){n.uniform2uiv(this.addr,t)}function Xx(n,t){n.uniform3uiv(this.addr,t)}function qx(n,t){n.uniform4uiv(this.addr,t)}function Yx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r0,r[o])}function jx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||a0,r[o])}function $x(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||l0,r[o])}function Kx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||o0,r[o])}function Zx(n){switch(n){case 5126:return Ix;case 35664:return Dx;case 35665:return Fx;case 35666:return Ux;case 35674:return Nx;case 35675:return Bx;case 35676:return kx;case 5124:case 35670:return Ox;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}class Jx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}}class Qx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}}class t3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function vf(n,t){n.seq.push(t),n.map[t.id]=t}function e3(n,t,e){const i=n.name,s=i.length;for(oc.lastIndex=0;;){const r=oc.exec(i),o=oc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vf(e,c===void 0?new Jx(a,n,t):new Qx(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new t3(a),vf(e,u)),e=u}}}class Oa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e3(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function yf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const n3=37297;let i3=0;function s3(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const xf=new Ot;function r3(n){Zt._getMatrix(xf,Zt.workingColorSpace,n);const t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case ol:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s3(n.getShaderSource(t),o)}else return s}function o3(n,t){const e=r3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a3(n,t){let e;switch(t){case a_:e="Linear";break;case l_:e="Reinhard";break;case c_:e="Cineon";break;case h_:e="ACESFilmic";break;case d_:e="AgX";break;case f_:e="Neutral";break;case u_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new N;function l3(){Zt.getLuminanceCoefficients(va);const n=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function h3(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u3(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xo(n){return n!==""}function Sf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(d3,p3)}const f3=new Map;function p3(n,t){let e=Gt[t];if(e===void 0){const i=f3.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dh(e)}const m3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(m3,g3)}function g3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _3(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Im?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===z1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function v3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case rl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function x3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dm:t="ENVMAP_BLENDING_MULTIPLY";break;case r_:t="ENVMAP_BLENDING_MIX";break;case o_:t="ENVMAP_BLENDING_ADD";break}return t}function M3(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function S3(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_3(e),c=v3(e),h=y3(e),u=x3(e),d=M3(e),f=c3(e),m=h3(r),_=s.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(g=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?a3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,o3("linearToOutputTexel",e.outputColorSpace),l3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=Dh(o),o=Sf(o,e),o=Ef(o,e),a=Dh(a),a=Sf(a,e),a=Ef(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ii?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ii?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+g+o,v=E+p+a,C=yf(s,s.VERTEX_SHADER,M),b=yf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(S){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),T=s.getShaderInfoLog(C).trim(),L=s.getShaderInfoLog(b).trim();let U=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,b);else{const V=Mf(s,C,"vertex"),F=Mf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+V+`
`+F)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(T===""||L==="")&&(B=!1);B&&(S.diagnostics={runnable:U,programLog:I,vertexShader:{log:T,prefix:g},fragmentShader:{log:L,prefix:p}})}s.deleteShader(C),s.deleteShader(b),P=new Oa(s,_),x=u3(s,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,n3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=b,this}let E3=0;class b3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new w3(t),e.set(t,i)),i}}class w3{constructor(t){this.id=E3++,this.code=t,this.usedTimes=0}}function T3(n,t,e,i,s,r,o){const a=new vu,l=new b3,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,S,I,T){const L=I.fog,U=T.geometry,B=x.isMeshStandardMaterial?I.environment:null,V=(x.isMeshStandardMaterial?e:t).get(x.envMap||B),F=V&&V.mapping===rl?V.image.height:null,H=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=Y!==void 0?Y.length:0;let rt=0;U.morphAttributes.position!==void 0&&(rt=1),U.morphAttributes.normal!==void 0&&(rt=2),U.morphAttributes.color!==void 0&&(rt=3);let Pt,j,Z,ot;if(H){const oe=li[H];Pt=oe.vertexShader,j=oe.fragmentShader}else Pt=x.vertexShader,j=x.fragmentShader,l.update(x),Z=l.getVertexShaderID(x),ot=l.getFragmentShaderID(x);const et=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),vt=T.isInstancedMesh===!0,Ct=T.isBatchedMesh===!0,Wt=!!x.map,Nt=!!x.matcap,de=!!V,G=!!x.aoMap,In=!!x.lightMap,Xt=!!x.bumpMap,qt=!!x.normalMap,It=!!x.displacementMap,fe=!!x.emissiveMap,Lt=!!x.metalnessMap,D=!!x.roughnessMap,A=x.anisotropy>0,W=x.clearcoat>0,Q=x.dispersion>0,nt=x.iridescence>0,K=x.sheen>0,wt=x.transmission>0,ct=A&&!!x.anisotropyMap,pt=W&&!!x.clearcoatMap,$t=W&&!!x.clearcoatNormalMap,it=W&&!!x.clearcoatRoughnessMap,gt=nt&&!!x.iridescenceMap,Dt=nt&&!!x.iridescenceThicknessMap,Ft=K&&!!x.sheenColorMap,_t=K&&!!x.sheenRoughnessMap,Yt=!!x.specularMap,zt=!!x.specularColorMap,he=!!x.specularIntensityMap,k=wt&&!!x.transmissionMap,lt=wt&&!!x.thicknessMap,$=!!x.gradientMap,tt=!!x.alphaMap,ft=x.alphaTest>0,ht=!!x.alphaHash,Bt=!!x.extensions;let we=Ui;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(we=n.toneMapping);const Ke={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:j,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&T._colorsTexture!==null,instancing:vt,instancingColor:vt&&T.instanceColor!==null,instancingMorph:vt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xr,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:Nt,envMap:de,envMapMode:de&&V.mapping,envMapCubeUVHeight:F,aoMap:G,lightMap:In,bumpMap:Xt,normalMap:qt,displacementMap:d&&It,emissiveMap:fe,normalMapObjectSpace:qt&&x.normalMapType===v_,normalMapTangentSpace:qt&&x.normalMapType===__,metalnessMap:Lt,roughnessMap:D,anisotropy:A,anisotropyMap:ct,clearcoat:W,clearcoatMap:pt,clearcoatNormalMap:$t,clearcoatRoughnessMap:it,dispersion:Q,iridescence:nt,iridescenceMap:gt,iridescenceThicknessMap:Dt,sheen:K,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:Yt,specularColorMap:zt,specularIntensityMap:he,transmission:wt,transmissionMap:k,thicknessMap:lt,gradientMap:$,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:tt,alphaTest:ft,alphaHash:ht,combine:x.combine,mapUv:Wt&&_(x.map.channel),aoMapUv:G&&_(x.aoMap.channel),lightMapUv:In&&_(x.lightMap.channel),bumpMapUv:Xt&&_(x.bumpMap.channel),normalMapUv:qt&&_(x.normalMap.channel),displacementMapUv:It&&_(x.displacementMap.channel),emissiveMapUv:fe&&_(x.emissiveMap.channel),metalnessMapUv:Lt&&_(x.metalnessMap.channel),roughnessMapUv:D&&_(x.roughnessMap.channel),anisotropyMapUv:ct&&_(x.anisotropyMap.channel),clearcoatMapUv:pt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(x.sheenRoughnessMap.channel),specularMapUv:Yt&&_(x.specularMap.channel),specularColorMapUv:zt&&_(x.specularColorMap.channel),specularIntensityMapUv:he&&_(x.specularIntensityMap.channel),transmissionMapUv:k&&_(x.transmissionMap.channel),thicknessMapUv:lt&&_(x.thicknessMap.channel),alphaMapUv:tt&&_(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(qt||A),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!U.attributes.uv&&(Wt||tt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:T.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===ae,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const S in x.defines)y.push(S),y.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(E(y,x),M(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function E(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const y=m[x.type];let S;if(y){const I=li[y];S=c2.clone(I.uniforms)}else S=x.uniforms;return S}function C(x,y){let S;for(let I=0,T=h.length;I<T;I++){const L=h[I];if(L.cacheKey===y){S=L,++S.usedTimes;break}}return S===void 0&&(S=new S3(n,y,x,r),h.push(S)),S}function b(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function w(x){l.remove(x)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:P}}function A3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Tf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Af(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||C3),i.length>1&&i.sort(d||Tf),s.length>1&&s.sort(d||Tf)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P3(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Af,n.set(i,[o])):s>=r.length?(o=new Af,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function R3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function L3(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let I3=0;function D3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function F3(n){const t=new R3,e=L3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,E=0,M=0,v=0,C=0,b=0,w=0;c.sort(D3);for(let x=0,y=c.length;x<y;x++){const S=c[x],I=S.color,T=S.intensity,L=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*T,u+=I.g*T,d+=I.b*T;else if(S.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(S.sh.coefficients[B],T);w++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const V=S.shadow,F=e.get(S);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=U,i.directionalShadowMatrix[f]=S.shadow.matrix,E++}i.directional[f]=B,f++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(I).multiplyScalar(T),B.distance=L,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,i.spot[_]=B;const V=S.shadow;if(S.map&&(i.spotLightMap[C]=S.map,C++,V.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[_]=V.matrix,S.castShadow){const F=e.get(S);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=U,v++}_++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(I).multiplyScalar(T),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=B,g++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const V=S.shadow,F=e.get(S);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=S.shadow.matrix,M++}i.point[m]=B,m++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(T),B.groundColor.copy(S.groundColor).multiplyScalar(T),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==E||P.numPointShadows!==M||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+C-b,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=E,P.numPointShadows=M,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=w,i.version=I3++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Cf(n){const t=new F3(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function U3(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Cf(n),t.set(s,[a])):r>=o.length?(a=new Cf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class N3 extends zo{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=m_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class B3 extends zo{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O3=`uniform sampler2D shadow_pass;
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
}`;function z3(n,t,e){let i=new e0;const s=new Ht,r=new Ht,o=new Re,a=new N3({depthPacking:g_}),l=new B3,c={},h=e.maxTextureSize,u={[ls]:fn,[fn]:ls,[En]:En},d=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:k3,fragmentShader:O3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Fe;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ne(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Im;let p=this.type;this.render=function(b,w,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const x=n.getRenderTarget(),y=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(os),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const T=p!==Pi&&this.type===Pi,L=p===Pi&&this.type!==Pi;for(let U=0,B=b.length;U<B;U++){const V=b[U],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();if(s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y)),F.map===null||T===!0||L===!0){const J=this.type!==Pi?{minFilter:bn,magFilter:bn}:{};F.map!==null&&F.map.dispose(),F.map=new cs(s.x,s.y,J),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const Y=F.getViewportCount();for(let J=0;J<Y;J++){const rt=F.getViewport(J);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),I.viewport(o),F.updateMatrices(V,J),i=F.getFrustum(),v(w,P,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Pi&&E(F,P),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(x,y,S)};function E(b,w){const P=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new cs(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,P,f,_,null)}function M(b,w,P,x){let y=null;const S=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)y=S;else if(y=P.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=y.uuid,T=w.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let U=L[T];U===void 0&&(U=y.clone(),L[T]=U,w.addEventListener("dispose",C)),y=U}if(y.visible=w.visible,y.wireframe=w.wireframe,x===Pi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=n.properties.get(y);I.light=P}return y}function v(b,w,P,x,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Pi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const T=t.update(b),L=b.material;if(Array.isArray(L)){const U=T.groups;for(let B=0,V=U.length;B<V;B++){const F=U[B],H=L[F.materialIndex];if(H&&H.visible){const Y=M(b,H,x,y);b.onBeforeShadow(n,b,w,P,T,Y,F),n.renderBufferDirect(P,null,T,Y,b,F),b.onAfterShadow(n,b,w,P,T,Y,F)}}}else if(L.visible){const U=M(b,L,x,y);b.onBeforeShadow(n,b,w,P,T,U,null),n.renderBufferDirect(P,null,T,U,b,null),b.onAfterShadow(n,b,w,P,T,U,null)}}const I=b.children;for(let T=0,L=I.length;T<L;T++)v(I[T],w,P,x,y)}function C(b){b.target.removeEventListener("dispose",C);for(const P in c){const x=c[P],y=b.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const G3={[Kc]:Zc,[Jc]:eh,[Qc]:nh,[wr]:th,[Zc]:Kc,[eh]:Jc,[nh]:Qc,[th]:wr};function H3(n,t){function e(){let k=!1;const lt=new Re;let $=null;const tt=new Re(0,0,0,0);return{setMask:function(ft){$!==ft&&!k&&(n.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){k=ft},setClear:function(ft,ht,Bt,we,Ke){Ke===!0&&(ft*=we,ht*=we,Bt*=we),lt.set(ft,ht,Bt,we),tt.equals(lt)===!1&&(n.clearColor(ft,ht,Bt,we),tt.copy(lt))},reset:function(){k=!1,$=null,tt.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,$=null,tt=null,ft=null;return{setReversed:function(ht){if(lt!==ht){const Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const we=ft;ft=null,this.setClear(we)}lt=ht},getReversed:function(){return lt},setTest:function(ht){ht?et(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(ht){$!==ht&&!k&&(n.depthMask(ht),$=ht)},setFunc:function(ht){if(lt&&(ht=G3[ht]),tt!==ht){switch(ht){case Kc:n.depthFunc(n.NEVER);break;case Zc:n.depthFunc(n.ALWAYS);break;case Jc:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case th:n.depthFunc(n.GEQUAL);break;case eh:n.depthFunc(n.GREATER);break;case nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=ht}},setLocked:function(ht){k=ht},setClear:function(ht){ft!==ht&&(lt&&(ht=1-ht),n.clearDepth(ht),ft=ht)},reset:function(){k=!1,$=null,tt=null,ft=null,lt=!1}}}function s(){let k=!1,lt=null,$=null,tt=null,ft=null,ht=null,Bt=null,we=null,Ke=null;return{setTest:function(oe){k||(oe?et(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(oe){lt!==oe&&!k&&(n.stencilMask(oe),lt=oe)},setFunc:function(oe,Vn,xi){($!==oe||tt!==Vn||ft!==xi)&&(n.stencilFunc(oe,Vn,xi),$=oe,tt=Vn,ft=xi)},setOp:function(oe,Vn,xi){(ht!==oe||Bt!==Vn||we!==xi)&&(n.stencilOp(oe,Vn,xi),ht=oe,Bt=Vn,we=xi)},setLocked:function(oe){k=oe},setClear:function(oe){Ke!==oe&&(n.clearStencil(oe),Ke=oe)},reset:function(){k=!1,lt=null,$=null,tt=null,ft=null,ht=null,Bt=null,we=null,Ke=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,E=null,M=null,v=null,C=null,b=null,w=new Vt(0,0,0),P=0,x=!1,y=null,S=null,I=null,T=null,L=null;const U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,V=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=V>=2);let H=null,Y={};const J=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),Pt=new Re().fromArray(J),j=new Re().fromArray(rt);function Z(k,lt,$,tt){const ft=new Uint8Array(4),ht=n.createTexture();n.bindTexture(k,ht),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<$;Bt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ht}const ot={};ot[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(n.DEPTH_TEST),o.setFunc(wr),Xt(!1),qt(Id),et(n.CULL_FACE),G(os);function et(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function dt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function vt(k,lt){return u[k]!==lt?(n.bindFramebuffer(k,lt),u[k]=lt,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ct(k,lt){let $=f,tt=!1;if(k){$=d.get(lt),$===void 0&&($=[],d.set(lt,$));const ft=k.textures;if($.length!==ft.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Bt=ft.length;ht<Bt;ht++)$[ht]=n.COLOR_ATTACHMENT0+ht;$.length=ft.length,tt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,tt=!0);tt&&n.drawBuffers($)}function Wt(k){return m!==k?(n.useProgram(k),m=k,!0):!1}const Nt={[ws]:n.FUNC_ADD,[H1]:n.FUNC_SUBTRACT,[V1]:n.FUNC_REVERSE_SUBTRACT};Nt[W1]=n.MIN,Nt[X1]=n.MAX;const de={[q1]:n.ZERO,[Y1]:n.ONE,[j1]:n.SRC_COLOR,[jc]:n.SRC_ALPHA,[t_]:n.SRC_ALPHA_SATURATE,[J1]:n.DST_COLOR,[K1]:n.DST_ALPHA,[$1]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Q1]:n.ONE_MINUS_DST_COLOR,[Z1]:n.ONE_MINUS_DST_ALPHA,[e_]:n.CONSTANT_COLOR,[n_]:n.ONE_MINUS_CONSTANT_COLOR,[i_]:n.CONSTANT_ALPHA,[s_]:n.ONE_MINUS_CONSTANT_ALPHA};function G(k,lt,$,tt,ft,ht,Bt,we,Ke,oe){if(k===os){_===!0&&(dt(n.BLEND),_=!1);return}if(_===!1&&(et(n.BLEND),_=!0),k!==G1){if(k!==g||oe!==x){if((p!==ws||v!==ws)&&(n.blendEquation(n.FUNC_ADD),p=ws,v=ws),oe)switch(k){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.ONE,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ui:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,M=null,C=null,b=null,w.set(0,0,0),P=0,g=k,x=oe}return}ft=ft||lt,ht=ht||$,Bt=Bt||tt,(lt!==p||ft!==v)&&(n.blendEquationSeparate(Nt[lt],Nt[ft]),p=lt,v=ft),($!==E||tt!==M||ht!==C||Bt!==b)&&(n.blendFuncSeparate(de[$],de[tt],de[ht],de[Bt]),E=$,M=tt,C=ht,b=Bt),(we.equals(w)===!1||Ke!==P)&&(n.blendColor(we.r,we.g,we.b,Ke),w.copy(we),P=Ke),g=k,x=!1}function In(k,lt){k.side===En?dt(n.CULL_FACE):et(n.CULL_FACE);let $=k.side===fn;lt&&($=!$),Xt($),k.blending===yr&&k.transparent===!1?G(os):G(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const tt=k.stencilWrite;a.setTest(tt),tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),fe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function qt(k){k!==k1?(et(n.CULL_FACE),k!==S&&(k===Id?n.cullFace(n.BACK):k===O1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),S=k}function It(k){k!==I&&(B&&n.lineWidth(k),I=k)}function fe(k,lt,$){k?(et(n.POLYGON_OFFSET_FILL),(T!==lt||L!==$)&&(n.polygonOffset(lt,$),T=lt,L=$)):dt(n.POLYGON_OFFSET_FILL)}function Lt(k){k?et(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function D(k){k===void 0&&(k=n.TEXTURE0+U-1),H!==k&&(n.activeTexture(k),H=k)}function A(k,lt,$){$===void 0&&(H===null?$=n.TEXTURE0+U-1:$=H);let tt=Y[$];tt===void 0&&(tt={type:void 0,texture:void 0},Y[$]=tt),(tt.type!==k||tt.texture!==lt)&&(H!==$&&(n.activeTexture($),H=$),n.bindTexture(k,lt||ot[k]),tt.type=k,tt.texture=lt)}function W(){const k=Y[H];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(k){Pt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Pt.copy(k))}function _t(k){j.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Yt(k,lt){let $=c.get(lt);$===void 0&&($=new WeakMap,c.set(lt,$));let tt=$.get(k);tt===void 0&&(tt=n.getUniformBlockIndex(lt,k.name),$.set(k,tt))}function zt(k,lt){const tt=c.get(lt).get(k);l.get(lt)!==tt&&(n.uniformBlockBinding(lt,tt,k.__bindingPointIndex),l.set(lt,tt))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,Y={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,E=null,M=null,v=null,C=null,b=null,w=new Vt(0,0,0),P=0,x=!1,y=null,S=null,I=null,T=null,L=null,Pt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:dt,bindFramebuffer:vt,drawBuffers:Ct,useProgram:Wt,setBlending:G,setMaterial:In,setFlipSided:Xt,setCullFace:qt,setLineWidth:It,setPolygonOffset:fe,setScissorTest:Lt,activeTexture:D,bindTexture:A,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:gt,texImage3D:Dt,updateUBOMapping:Yt,uniformBlockBinding:zt,texStorage2D:$t,texStorage3D:it,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Ft,viewport:_t,reset:he}}function Pf(n,t,e,i){const s=V3(i);switch(e){case km:return n*t;case zm:return n*t;case Gm:return n*t*2;case Hm:return n*t/s.components*s.byteLength;case pu:return n*t/s.components*s.byteLength;case Vm:return n*t*2/s.components*s.byteLength;case mu:return n*t*2/s.components*s.byteLength;case Om:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case gu:return n*t*4/s.components*s.byteLength;case Fa:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lh:case hh:return Math.max(n,16)*Math.max(t,8)/4;case ah:case ch:return Math.max(n,8)*Math.max(t,8)/2;case uh:case dh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ka:case Ch:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wm:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lh:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V3(n){switch(n){case fi:case Um:return{byteLength:1,components:1};case Ro:case Nm:case Wr:return{byteLength:2,components:1};case du:case fu:return{byteLength:2,components:4};case Os:case uu:case ci:return{byteLength:4,components:1};case Bm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function W3(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return f?new OffscreenCanvas(D,A):Ya("canvas")}function _(D,A,W){let Q=1;const nt=Lt(D);if((nt.width>W||nt.height>W)&&(Q=W/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const K=Math.floor(Q*nt.width),wt=Math.floor(Q*nt.height);u===void 0&&(u=m(K,wt));const ct=A?m(K,wt):u;return ct.width=K,ct.height=wt,ct.getContext("2d").drawImage(D,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+wt+")."),ct}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,A,W,Q,nt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=A;if(A===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),A===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),A===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),A===n.RGBA){const wt=nt?ol:Zt.getTransfer(Q);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=wt===ae?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,A){let W;return D?A===null||A===Os||A===Cr?W=n.DEPTH24_STENCIL8:A===ci?W=n.DEPTH32F_STENCIL8:A===Ro&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Os||A===Cr?W=n.DEPTH_COMPONENT24:A===ci?W=n.DEPTH_COMPONENT32F:A===Ro&&(W=n.DEPTH_COMPONENT16),W}function C(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==bn&&D.minFilter!==Ae?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function b(D){const A=D.target;A.removeEventListener("dispose",b),P(A),A.isVideoTexture&&h.delete(A)}function w(D){const A=D.target;A.removeEventListener("dispose",w),y(A)}function P(D){const A=i.get(D);if(A.__webglInit===void 0)return;const W=D.source,Q=d.get(W);if(Q){const nt=Q[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(D),Object.keys(Q).length===0&&d.delete(W)}i.remove(D)}function x(D){const A=i.get(D);n.deleteTexture(A.__webglTexture);const W=D.source,Q=d.get(W);delete Q[A.__cacheKey],o.memory.textures--}function y(D){const A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let nt=0;nt<A.__webglFramebuffer[Q].length;nt++)n.deleteFramebuffer(A.__webglFramebuffer[Q][nt]);else n.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[Q]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const W=D.textures;for(let Q=0,nt=W.length;Q<nt;Q++){const K=i.get(W[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(W[Q])}i.remove(D)}let S=0;function I(){S=0}function T(){const D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function L(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function U(D,A){const W=i.get(D);if(D.isVideoTexture&&It(D),D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,D,A);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function B(D,A){const W=i.get(D);if(D.version>0&&W.__version!==D.version){j(W,D,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function V(D,A){const W=i.get(D);if(D.version>0&&W.__version!==D.version){j(W,D,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function F(D,A){const W=i.get(D);if(D.version>0&&W.__version!==D.version){Z(W,D,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}const H={[rh]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[oh]:n.MIRRORED_REPEAT},Y={[bn]:n.NEAREST,[p_]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[Ae]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},J={[y_]:n.NEVER,[w_]:n.ALWAYS,[x_]:n.LESS,[Xm]:n.LEQUAL,[M_]:n.EQUAL,[b_]:n.GEQUAL,[S_]:n.GREATER,[E_]:n.NOTEQUAL};function rt(D,A){if(A.type===ci&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ae||A.magFilter===Fl||A.magFilter===Jo||A.magFilter===As||A.minFilter===Ae||A.minFilter===Fl||A.minFilter===Jo||A.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,H[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,H[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,H[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Y[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bn||A.minFilter!==Jo&&A.minFilter!==As||A.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Pt(D,A){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",b));const Q=A.source;let nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));const K=L(A);if(K!==D.__cacheKey){nt[K]===void 0&&(nt[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[K].usedTimes++;const wt=nt[D.__cacheKey];wt!==void 0&&(nt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&x(A)),D.__cacheKey=K,D.__webglTexture=nt[K].texture}return W}function j(D,A,W){let Q=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=n.TEXTURE_3D);const nt=Pt(D,A),K=A.source;e.bindTexture(Q,D.__webglTexture,n.TEXTURE0+W);const wt=i.get(K);if(K.version!==wt.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);const ct=Zt.getPrimaries(Zt.workingColorSpace),pt=A.colorSpace===is?null:Zt.getPrimaries(A.colorSpace),$t=A.colorSpace===is||ct===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let it=_(A.image,!1,s.maxTextureSize);it=fe(A,it);const gt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type);let Ft=M(A.internalFormat,gt,Dt,A.colorSpace,A.isVideoTexture);rt(Q,A);let _t;const Yt=A.mipmaps,zt=A.isVideoTexture!==!0,he=wt.__version===void 0||nt===!0,k=K.dataReady,lt=C(A,it);if(A.isDepthTexture)Ft=v(A.format===Pr,A.type),he&&(zt?e.texStorage2D(n.TEXTURE_2D,1,Ft,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ft,it.width,it.height,0,gt,Dt,null));else if(A.isDataTexture)if(Yt.length>0){zt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,Yt[0].width,Yt[0].height);for(let $=0,tt=Yt.length;$<tt;$++)_t=Yt[$],zt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,Dt,_t.data):e.texImage2D(n.TEXTURE_2D,$,Ft,_t.width,_t.height,0,gt,Dt,_t.data);A.generateMipmaps=!1}else zt?(he&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,it.width,it.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,gt,Dt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,it.width,it.height,0,gt,Dt,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){zt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ft,Yt[0].width,Yt[0].height,it.depth);for(let $=0,tt=Yt.length;$<tt;$++)if(_t=Yt[$],A.format!==On)if(gt!==null)if(zt){if(k)if(A.layerUpdates.size>0){const ft=Pf(_t.width,_t.height,A.format,A.type);for(const ht of A.layerUpdates){const Bt=_t.data.subarray(ht*ft/_t.data.BYTES_PER_ELEMENT,(ht+1)*ft/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,ht,_t.width,_t.height,1,gt,Bt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ft,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,_t.width,_t.height,it.depth,gt,Dt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Ft,_t.width,_t.height,it.depth,0,gt,Dt,_t.data)}else{zt&&he&&e.texStorage2D(n.TEXTURE_2D,lt,Ft,Yt[0].width,Yt[0].height);for(let $=0,tt=Yt.length;$<tt;$++)_t=Yt[$],A.format!==On?gt!==null?zt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,_t.width,_t.height,gt,Dt,_t.data):e.texImage2D(n.TEXTURE_2D,$,Ft,_t.width,_t.height,0,gt,Dt,_t.data)}else if(A.isDataArrayTexture)if(zt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Ft,it.width,it.height,it.depth),k)if(A.layerUpdates.size>0){const $=Pf(it.width,it.height,A.format,A.type);for(const tt of A.layerUpdates){const ft=it.data.subarray(tt*$/it.data.BYTES_PER_ELEMENT,(tt+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,gt,Dt,ft)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(A.isData3DTexture)zt?(he&&e.texStorage3D(n.TEXTURE_3D,lt,Ft,it.width,it.height,it.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Dt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,it.width,it.height,it.depth,0,gt,Dt,it.data);else if(A.isFramebufferTexture){if(he)if(zt)e.texStorage2D(n.TEXTURE_2D,lt,Ft,it.width,it.height);else{let $=it.width,tt=it.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Ft,$,tt,0,gt,Dt,null),$>>=1,tt>>=1}}else if(Yt.length>0){if(zt&&he){const $=Lt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,lt,Ft,$.width,$.height)}for(let $=0,tt=Yt.length;$<tt;$++)_t=Yt[$],zt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,gt,Dt,_t):e.texImage2D(n.TEXTURE_2D,$,Ft,gt,Dt,_t);A.generateMipmaps=!1}else if(zt){if(he){const $=Lt(it);e.texStorage2D(n.TEXTURE_2D,lt,Ft,$.width,$.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Dt,it)}else e.texImage2D(n.TEXTURE_2D,0,Ft,gt,Dt,it);g(A)&&p(Q),wt.__version=K.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Z(D,A,W){if(A.image.length!==6)return;const Q=Pt(D,A),nt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const K=i.get(nt);if(nt.version!==K.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);const wt=Zt.getPrimaries(Zt.workingColorSpace),ct=A.colorSpace===is?null:Zt.getPrimaries(A.colorSpace),pt=A.colorSpace===is||wt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const $t=A.isCompressedTexture||A.image[0].isCompressedTexture,it=A.image[0]&&A.image[0].isDataTexture,gt=[];for(let tt=0;tt<6;tt++)!$t&&!it?gt[tt]=_(A.image[tt],!0,s.maxCubemapSize):gt[tt]=it?A.image[tt].image:A.image[tt],gt[tt]=fe(A,gt[tt]);const Dt=gt[0],Ft=r.convert(A.format,A.colorSpace),_t=r.convert(A.type),Yt=M(A.internalFormat,Ft,_t,A.colorSpace),zt=A.isVideoTexture!==!0,he=K.__version===void 0||Q===!0,k=nt.dataReady;let lt=C(A,Dt);rt(n.TEXTURE_CUBE_MAP,A);let $;if($t){zt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Yt,Dt.width,Dt.height);for(let tt=0;tt<6;tt++){$=gt[tt].mipmaps;for(let ft=0;ft<$.length;ft++){const ht=$[ft];A.format!==On?Ft!==null?zt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ht.width,ht.height,Ft,ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,Yt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ht.width,ht.height,Ft,_t,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,Yt,ht.width,ht.height,0,Ft,_t,ht.data)}}}else{if($=A.mipmaps,zt&&he){$.length>0&&lt++;const tt=Lt(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt[tt].width,gt[tt].height,Ft,_t,gt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,gt[tt].width,gt[tt].height,0,Ft,_t,gt[tt].data);for(let ft=0;ft<$.length;ft++){const Bt=$[ft].image[tt].image;zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,Bt.width,Bt.height,Ft,_t,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,Yt,Bt.width,Bt.height,0,Ft,_t,Bt.data)}}else{zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,_t,gt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Ft,_t,gt[tt]);for(let ft=0;ft<$.length;ft++){const ht=$[ft];zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,Ft,_t,ht.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,Yt,Ft,_t,ht.image[tt])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),K.__version=nt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ot(D,A,W,Q,nt,K){const wt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),pt=M(W.internalFormat,wt,ct,W.colorSpace),$t=i.get(A),it=i.get(W);if(it.__renderTarget=A,!$t.__hasExternalTextures){const gt=Math.max(1,A.width>>K),Dt=Math.max(1,A.height>>K);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,pt,gt,Dt,A.depth,0,wt,ct,null):e.texImage2D(nt,K,pt,gt,Dt,0,wt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),qt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,nt,it.__webglTexture,0,Xt(A)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,nt,it.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(D,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){const Q=A.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,K=v(A.stencilBuffer,nt),wt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Xt(A);qt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,K,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,D)}else{const Q=A.textures;for(let nt=0;nt<Q.length;nt++){const K=Q[nt],wt=r.convert(K.format,K.colorSpace),ct=r.convert(K.type),pt=M(K.internalFormat,wt,ct,K.colorSpace),$t=Xt(A);W&&qt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,pt,A.width,A.height):qt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,pt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);const nt=Q.__webglTexture,K=Xt(A);if(A.depthTexture.format===xr)qt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(A.depthTexture.format===Pr)qt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function vt(D){const A=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){const nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=Q}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");dt(A.__webglFramebuffer,D)}else if(W){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=n.createRenderbuffer(),et(A.__webglDepthbuffer[Q],D,!1);else{const nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),et(A.__webglDepthbuffer,D,!1);else{const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(D,A,W){const Q=i.get(D);A!==void 0&&ot(Q.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&vt(D)}function Wt(D){const A=D.texture,W=i.get(D),Q=i.get(A);D.addEventListener("dispose",w);const nt=D.textures,K=D.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=A.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let pt=0;pt<A.mipmaps.length;pt++)W.__webglFramebuffer[ct][pt]=n.createFramebuffer()}else W.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)W.__webglFramebuffer[ct]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ct=0,pt=nt.length;ct<pt;ct++){const $t=i.get(nt[ct]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&qt(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){const pt=nt[ct];W.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);const $t=r.convert(pt.format,pt.colorSpace),it=r.convert(pt.type),gt=M(pt.internalFormat,$t,it,pt.colorSpace,D.isXRRenderTarget===!0),Dt=Xt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,gt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),et(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),rt(n.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)ot(W.__webglFramebuffer[ct][pt],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else ot(W.__webglFramebuffer[ct],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ct=0,pt=nt.length;ct<pt;ct++){const $t=nt[ct],it=i.get($t);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),rt(n.TEXTURE_2D,$t),ot(W.__webglFramebuffer,D,$t,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),g($t)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ct=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),rt(ct,A),A.mipmaps&&A.mipmaps.length>0)for(let pt=0;pt<A.mipmaps.length;pt++)ot(W.__webglFramebuffer[pt],D,A,n.COLOR_ATTACHMENT0,ct,pt);else ot(W.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,ct,0);g(A)&&p(ct),e.unbindTexture()}D.depthBuffer&&vt(D)}function Nt(D){const A=D.textures;for(let W=0,Q=A.length;W<Q;W++){const nt=A[W];if(g(nt)){const K=E(D),wt=i.get(nt).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const de=[],G=[];function In(D){if(D.samples>0){if(qt(D)===!1){const A=D.textures,W=D.width,Q=D.height;let nt=n.COLOR_BUFFER_BIT;const K=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(D),ct=A.length>1;if(ct)for(let pt=0;pt<A.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let pt=0;pt<A.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);const $t=i.get(A[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,nt,n.NEAREST),l===!0&&(de.length=0,G.length=0,de.push(n.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(de.push(K),G.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<A.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[pt]);const $t=i.get(A[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Xt(D){return Math.min(s.maxSamples,D.samples)}function qt(D){const A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function It(D){const A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function fe(D,A){const W=D.colorSpace,Q=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Xr&&W!==is&&(Zt.getTransfer(W)===ae?(Q!==On||nt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Ct,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=qt}function X3(n,t){function e(i,s=is){let r;const o=Zt.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===du)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Um)return n.BYTE;if(i===Nm)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===uu)return n.INT;if(i===Os)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===km)return n.ALPHA;if(i===Om)return n.RGB;if(i===On)return n.RGBA;if(i===zm)return n.LUMINANCE;if(i===Gm)return n.LUMINANCE_ALPHA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===Hm)return n.RED;if(i===pu)return n.RED_INTEGER;if(i===Vm)return n.RG;if(i===mu)return n.RG_INTEGER;if(i===gu)return n.RGBA_INTEGER;if(i===Fa||i===Ua||i===Na||i===Ba)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===lh||i===ch||i===hh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ah)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===dh||i===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uh||i===dh)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ph||i===mh||i===gh||i===_h||i===vh||i===yh||i===xh||i===Mh||i===Sh||i===Eh||i===bh||i===wh||i===Th||i===Ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ph)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ka||i===Ch||i===Ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ka)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wm||i===Rh||i===Lh||i===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class q3 extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fi extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Y3={type:"move"};class ac{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y3)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$3=`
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

}`;class K3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new xe({vertexShader:j3,fragmentShader:$3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z3 extends qr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new K3,g=e.getContextAttributes();let p=null,E=null;const M=[],v=[],C=new Ht;let b=null;const w=new Sn;w.viewport=new Re;const P=new Sn;P.viewport=new Re;const x=[w,P],y=new q3;let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=M[j];return Z===void 0&&(Z=new ac,M[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=M[j];return Z===void 0&&(Z=new ac,M[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=M[j];return Z===void 0&&(Z=new ac,M[j]=Z),Z.getHandSpace()};function T(j){const Z=v.indexOf(j.inputSource);if(Z===-1)return;const ot=M[Z];ot!==void 0&&(ot.update(j.inputSource,j.frame,c||o),ot.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let j=0;j<M.length;j++){const Z=v[j];Z!==null&&(v[j]=null,M[j].disconnect(Z))}S=null,I=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new cs(f.framebufferWidth,f.framebufferHeight,{format:On,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,ot=null,et=null;g.depth&&(et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?Pr:xr,ot=g.stencil?Cr:Os);const dt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new cs(d.textureWidth,d.textureHeight,{format:On,type:fi,depthTexture:new s0(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(j){for(let Z=0;Z<j.removed.length;Z++){const ot=j.removed[Z],et=v.indexOf(ot);et>=0&&(v[et]=null,M[et].disconnect(ot))}for(let Z=0;Z<j.added.length;Z++){const ot=j.added[Z];let et=v.indexOf(ot);if(et===-1){for(let vt=0;vt<M.length;vt++)if(vt>=v.length){v.push(ot),et=vt;break}else if(v[vt]===null){v[vt]=ot,et=vt;break}if(et===-1)break}const dt=M[et];dt&&dt.connect(ot)}}const B=new N,V=new N;function F(j,Z,ot){B.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(ot.matrixWorld);const et=B.distanceTo(V),dt=Z.projectionMatrix.elements,vt=ot.projectionMatrix.elements,Ct=dt[14]/(dt[10]-1),Wt=dt[14]/(dt[10]+1),Nt=(dt[9]+1)/dt[5],de=(dt[9]-1)/dt[5],G=(dt[8]-1)/dt[0],In=(vt[8]+1)/vt[0],Xt=Ct*G,qt=Ct*In,It=et/(-G+In),fe=It*-G;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(fe),j.translateZ(It),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),dt[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Lt=Ct+It,D=Wt+It,A=Xt-fe,W=qt+(et-fe),Q=Nt*Wt/D*Lt,nt=de*Wt/D*Lt;j.projectionMatrix.makePerspective(A,W,Q,nt,Lt,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function H(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Z=j.near,ot=j.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=P.near=w.near=Z,y.far=P.far=w.far=ot,(S!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,I=y.far),w.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,y.layers.mask=w.layers.mask|P.layers.mask;const et=j.parent,dt=y.cameras;H(y,et);for(let vt=0;vt<dt.length;vt++)H(dt[vt],et);dt.length===2?F(y,w,P):y.projectionMatrix.copy(w.projectionMatrix),Y(j,y,et)};function Y(j,Z,ot){ot===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(ot.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Lo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let J=null;function rt(j,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){const ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let et=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let vt=0;vt<ot.length;vt++){const Ct=ot[vt];let Wt=null;if(f!==null)Wt=f.getViewport(Ct);else{const de=u.getViewSubImage(d,Ct);Wt=de.viewport,vt===0&&(t.setRenderTargetTextures(E,de.colorTexture,d.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(E))}let Nt=x[vt];Nt===void 0&&(Nt=new Sn,Nt.layers.enable(vt),Nt.viewport=new Re,x[vt]=Nt),Nt.matrix.fromArray(Ct.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Ct.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),vt===0&&(y.matrix.copy(Nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(Nt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const vt=u.getDepthInformation(ot[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let ot=0;ot<M.length;ot++){const et=v[ot],dt=M[ot];et!==null&&dt!==void 0&&dt.update(et,Z,c||o)}J&&J(j,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null}const Pt=new n0;Pt.setAnimationLoop(rt),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}}const ys=new Bi,J3=new Ee;function Q3(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jm(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),M=E.envMap,v=E.envMapRotation;M&&(g.envMap.value=M,ys.copy(v),ys.x*=-1,ys.y*=-1,ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),g.envMapRotation.value.setFromMatrix4(J3.makeRotationFromEuler(ys)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const v=M.program;i.uniformBlockBinding(E,v)}function c(E,M){let v=s[E.id];v===void 0&&(m(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(E,C);const b=t.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function h(E){const M=u();E.__bindingPointIndex=M;const v=n.createBuffer(),C=E.__size,b=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const M=s[E.id],v=E.uniforms,C=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,w=v.length;b<w;b++){const P=Array.isArray(v[b])?v[b]:[v[b]];for(let x=0,y=P.length;x<y;x++){const S=P[x];if(f(S,b,x,C)===!0){const I=S.__offset,T=Array.isArray(S.value)?S.value:[S.value];let L=0;for(let U=0;U<T.length;U++){const B=T[U],V=_(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+L,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,M,v,C){const b=E.value,w=M+"_"+v;if(C[w]===void 0)return typeof b=="number"||typeof b=="boolean"?C[w]=b:C[w]=b.clone(),!0;{const P=C[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return C[w]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(E){const M=E.uniforms;let v=0;const C=16;for(let w=0,P=M.length;w<P;w++){const x=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,S=x.length;y<S;y++){const I=x[y],T=Array.isArray(I.value)?I.value:[I.value];for(let L=0,U=T.length;L<U;L++){const B=T[L],V=_(B),F=v%C,H=F%V.boundary,Y=F+H;v+=H,Y!==0&&C-Y<V.storage&&(v+=C-Y),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=V.storage}}}const b=v%C;return b>0&&(v+=C-b),E.__size=v,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){const M=E.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class eM{constructor(t={}){const{canvas:e=V_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Ui,this.toneMappingExposure=1;const v=this;let C=!1,b=0,w=0,P=null,x=-1,y=null;const S=new Re,I=new Re;let T=null;const L=new Vt(0);let U=0,B=e.width,V=e.height,F=1,H=null,Y=null;const J=new Re(0,0,B,V),rt=new Re(0,0,B,V);let Pt=!1;const j=new e0;let Z=!1,ot=!1;const et=new Ee,dt=new Ee,vt=new N,Ct=new Re,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function de(){return P===null?F:1}let G=i;function In(R,O){return e.getContext(R,O)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hu}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),G===null){const O="webgl2";if(G=In(O,R),G===null)throw In(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Xt,qt,It,fe,Lt,D,A,W,Q,nt,K,wt,ct,pt,$t,it,gt,Dt,Ft,_t,Yt,zt,he,k;function lt(){Xt=new ox(G),Xt.init(),zt=new X3(G,Xt),qt=new tx(G,Xt,t,zt),It=new H3(G,Xt),qt.reverseDepthBuffer&&d&&It.buffers.depth.setReversed(!0),fe=new cx(G),Lt=new A3,D=new W3(G,Xt,It,Lt,qt,zt,fe),A=new nx(v),W=new rx(v),Q=new g2(G),he=new Jy(G,Q),nt=new ax(G,Q,fe,he),K=new ux(G,nt,Q,fe),Ft=new hx(G,qt,D),it=new ex(Lt),wt=new T3(v,A,W,Xt,qt,he,it),ct=new Q3(v,Lt),pt=new P3,$t=new U3(Xt),Dt=new Zy(v,A,W,It,K,f,l),gt=new z3(v,K,qt),k=new tM(G,fe,qt,It),_t=new Qy(G,Xt,fe),Yt=new lx(G,Xt,fe),fe.programs=wt.programs,v.capabilities=qt,v.extensions=Xt,v.properties=Lt,v.renderLists=pt,v.shadowMap=gt,v.state=It,v.info=fe}lt();const $=new Z3(v,G);this.xr=$,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(B,V,!1))},this.getSize=function(R){return R.set(B,V)},this.setSize=function(R,O,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,V=O,e.width=Math.floor(R*F),e.height=Math.floor(O*F),X===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(B*F,V*F).floor()},this.setDrawingBufferSize=function(R,O,X){B=R,V=O,F=X,e.width=Math.floor(R*X),e.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,O,X,q){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,O,X,q),It.viewport(S.copy(J).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,O,X,q){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,O,X,q),It.scissor(I.copy(rt).multiplyScalar(F).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(R){It.setScissorTest(Pt=R)},this.setOpaqueSort=function(R){H=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(R=!0,O=!0,X=!0){let q=0;if(R){let z=!1;if(P!==null){const st=P.texture.format;z=st===gu||st===mu||st===pu}if(z){const st=P.texture.type,ut=st===fi||st===Os||st===Ro||st===Cr||st===du||st===fu,yt=Dt.getClearColor(),xt=Dt.getClearAlpha(),Ut=yt.r,kt=yt.g,Mt=yt.b;ut?(m[0]=Ut,m[1]=kt,m[2]=Mt,m[3]=xt,G.clearBufferuiv(G.COLOR,0,m)):(_[0]=Ut,_[1]=kt,_[2]=Mt,_[3]=xt,G.clearBufferiv(G.COLOR,0,_))}else q|=G.COLOR_BUFFER_BIT}O&&(q|=G.DEPTH_BUFFER_BIT),X&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),pt.dispose(),$t.dispose(),Lt.dispose(),A.dispose(),W.dispose(),K.dispose(),he.dispose(),k.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",bd),$.removeEventListener("sessionend",wd),fs.stop()};function tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const R=fe.autoReset,O=gt.enabled,X=gt.autoUpdate,q=gt.needsUpdate,z=gt.type;lt(),fe.autoReset=R,gt.enabled=O,gt.autoUpdate=X,gt.needsUpdate=q,gt.type=z}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){const O=R.target;O.removeEventListener("dispose",Bt),we(O)}function we(R){Ke(R),Lt.remove(R)}function Ke(R){const O=Lt.get(R).programs;O!==void 0&&(O.forEach(function(X){wt.releaseProgram(X)}),R.isShaderMaterial&&wt.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,q,z,st){O===null&&(O=Wt);const ut=z.isMesh&&z.matrixWorld.determinant()<0,yt=U1(R,O,X,q,z);It.setMaterial(q,ut);let xt=X.index,Ut=1;if(q.wireframe===!0){if(xt=nt.getWireframeAttribute(X),xt===void 0)return;Ut=2}const kt=X.drawRange,Mt=X.attributes.position;let Qt=kt.start*Ut,ue=(kt.start+kt.count)*Ut;st!==null&&(Qt=Math.max(Qt,st.start*Ut),ue=Math.min(ue,(st.start+st.count)*Ut)),xt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,xt.count)):Mt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Mt.count));const pe=ue-Qt;if(pe<0||pe===1/0)return;he.setup(z,q,yt,X,xt);let hn,ne=_t;if(xt!==null&&(hn=Q.get(xt),ne=Yt,ne.setIndex(hn)),z.isMesh)q.wireframe===!0?(It.setLineWidth(q.wireframeLinewidth*de()),ne.setMode(G.LINES)):ne.setMode(G.TRIANGLES);else if(z.isLine){let Tt=q.linewidth;Tt===void 0&&(Tt=1),It.setLineWidth(Tt*de()),z.isLineSegments?ne.setMode(G.LINES):z.isLineLoop?ne.setMode(G.LINE_LOOP):ne.setMode(G.LINE_STRIP)}else z.isPoints?ne.setMode(G.POINTS):z.isSprite&&ne.setMode(G.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Tt=z._multiDrawStarts,Mi=z._multiDrawCounts,ie=z._multiDrawCount,Wn=xt?Q.get(xt).bytesPerElement:1,js=Lt.get(q).currentProgram.getUniforms();for(let mn=0;mn<ie;mn++)js.setValue(G,"_gl_DrawID",mn),ne.render(Tt[mn]/Wn,Mi[mn])}else if(z.isInstancedMesh)ne.renderInstances(Qt,pe,z.count);else if(X.isInstancedBufferGeometry){const Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mi=Math.min(X.instanceCount,Tt);ne.renderInstances(Qt,pe,Mi)}else ne.render(Qt,pe)};function oe(R,O,X){R.transparent===!0&&R.side===En&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Zo(R,O,X),R.side=ls,R.needsUpdate=!0,Zo(R,O,X),R.side=En):Zo(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),p=$t.get(X),p.init(O),M.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),R!==X&&R.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){const yt=st[ut];oe(yt,X,z),q.add(yt)}else oe(st,X,z),q.add(st)}),M.pop(),p=null,q},this.compileAsync=function(R,O,X=null){const q=this.compile(R,O,X);return new Promise(z=>{function st(){if(q.forEach(function(ut){Lt.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){z(R);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Vn=null;function xi(R){Vn&&Vn(R)}function bd(){fs.stop()}function wd(){fs.start()}const fs=new n0;fs.setAnimationLoop(xi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(R){Vn=R,$.setAnimationLoop(R),R===null?fs.stop():fs.start()},$.addEventListener("sessionstart",bd),$.addEventListener("sessionend",wd),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,O,P),p=$t.get(R,M.length),p.init(O),M.push(p),dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(dt),ot=this.localClippingEnabled,Z=it.init(this.clippingPlanes,ot),g=pt.get(R,E.length),g.init(),E.push(g),$.enabled===!0&&$.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Dl(st,O,-1/0,v.sortObjects)}Dl(R,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,Y),Nt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Nt&&Dt.addToRenderList(g,R),this.info.render.frame++,Z===!0&&it.beginShadows();const X=p.state.shadowsArray;gt.render(X,R,O),Z===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){const st=O.cameras;if(z.length>0)for(let ut=0,yt=st.length;ut<yt;ut++){const xt=st[ut];Ad(q,z,R,xt)}Nt&&Dt.render(R);for(let ut=0,yt=st.length;ut<yt;ut++){const xt=st[ut];Td(g,R,xt,xt.viewport)}}else z.length>0&&Ad(q,z,R,O),Nt&&Dt.render(R),Td(g,R,O);P!==null&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,O),he.resetDefaultState(),x=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Z===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Dl(R,O,X,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){q&&Ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);const ut=K.update(R),yt=R.material;yt.visible&&g.push(R,ut,yt,X,Ct.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const ut=K.update(R),yt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ct.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ct.copy(ut.boundingSphere.center)),Ct.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(yt)){const xt=ut.groups;for(let Ut=0,kt=xt.length;Ut<kt;Ut++){const Mt=xt[Ut],Qt=yt[Mt.materialIndex];Qt&&Qt.visible&&g.push(R,ut,Qt,X,Ct.z,Mt)}}else yt.visible&&g.push(R,ut,yt,X,Ct.z,null)}}const st=R.children;for(let ut=0,yt=st.length;ut<yt;ut++)Dl(st[ut],O,X,q)}function Td(R,O,X,q){const z=R.opaque,st=R.transmissive,ut=R.transparent;p.setupLightsView(X),Z===!0&&it.setGlobalState(v.clippingPlanes,X),q&&It.viewport(S.copy(q)),z.length>0&&Ko(z,O,X),st.length>0&&Ko(st,O,X),ut.length>0&&Ko(ut,O,X),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Ad(R,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new cs(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Wr:fi,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const st=p.state.transmissionRenderTarget[q.id],ut=q.viewport||S;st.setSize(ut.z,ut.w);const yt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(L),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Nt&&Dt.render(X);const xt=v.toneMapping;v.toneMapping=Ui;const Ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Z===!0&&it.setGlobalState(v.clippingPlanes,q),Ko(R,X,q),D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,Qt=O.length;Mt<Qt;Mt++){const ue=O[Mt],pe=ue.object,hn=ue.geometry,ne=ue.material,Tt=ue.group;if(ne.side===En&&pe.layers.test(q.layers)){const Mi=ne.side;ne.side=fn,ne.needsUpdate=!0,Cd(pe,X,q,hn,ne,Tt),ne.side=Mi,ne.needsUpdate=!0,kt=!0}}kt===!0&&(D.updateMultisampleRenderTarget(st),D.updateRenderTargetMipmap(st))}v.setRenderTarget(yt),v.setClearColor(L,U),Ut!==void 0&&(q.viewport=Ut),v.toneMapping=xt}function Ko(R,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,st=R.length;z<st;z++){const ut=R[z],yt=ut.object,xt=ut.geometry,Ut=q===null?ut.material:q,kt=ut.group;yt.layers.test(X.layers)&&Cd(yt,O,X,xt,Ut,kt)}}function Cd(R,O,X,q,z,st){R.onBeforeRender(v,O,X,q,z,st),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(v,O,X,q,R,st),z.transparent===!0&&z.side===En&&z.forceSinglePass===!1?(z.side=fn,z.needsUpdate=!0,v.renderBufferDirect(X,O,q,z,R,st),z.side=ls,z.needsUpdate=!0,v.renderBufferDirect(X,O,q,z,R,st),z.side=En):v.renderBufferDirect(X,O,q,z,R,st),R.onAfterRender(v,O,X,q,z,st)}function Zo(R,O,X){O.isScene!==!0&&(O=Wt);const q=Lt.get(R),z=p.state.lights,st=p.state.shadowsArray,ut=z.state.version,yt=wt.getParameters(R,z.state,st,O,X),xt=wt.getProgramCacheKey(yt);let Ut=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?W:A).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",Bt),Ut=new Map,q.programs=Ut);let kt=Ut.get(xt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===ut)return Rd(R,yt),kt}else yt.uniforms=wt.getUniforms(R),R.onBeforeCompile(yt,v),kt=wt.acquireProgram(yt,xt),Ut.set(xt,kt),q.uniforms=yt.uniforms;const Mt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Mt.clippingPlanes=it.uniform),Rd(R,yt),q.needsLights=B1(R),q.lightsStateVersion=ut,q.needsLights&&(Mt.ambientLightColor.value=z.state.ambient,Mt.lightProbe.value=z.state.probe,Mt.directionalLights.value=z.state.directional,Mt.directionalLightShadows.value=z.state.directionalShadow,Mt.spotLights.value=z.state.spot,Mt.spotLightShadows.value=z.state.spotShadow,Mt.rectAreaLights.value=z.state.rectArea,Mt.ltc_1.value=z.state.rectAreaLTC1,Mt.ltc_2.value=z.state.rectAreaLTC2,Mt.pointLights.value=z.state.point,Mt.pointLightShadows.value=z.state.pointShadow,Mt.hemisphereLights.value=z.state.hemi,Mt.directionalShadowMap.value=z.state.directionalShadowMap,Mt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Mt.spotShadowMap.value=z.state.spotShadowMap,Mt.spotLightMatrix.value=z.state.spotLightMatrix,Mt.spotLightMap.value=z.state.spotLightMap,Mt.pointShadowMap.value=z.state.pointShadowMap,Mt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function Pd(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=Oa.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Rd(R,O){const X=Lt.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function U1(R,O,X,q,z){O.isScene!==!0&&(O=Wt),D.resetTextureUnits();const st=O.fog,ut=q.isMeshStandardMaterial?O.environment:null,yt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xr,xt=(q.isMeshStandardMaterial?W:A).get(q.envMap||ut),Ut=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Mt=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,ue=!!X.morphAttributes.color;let pe=Ui;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(pe=v.toneMapping);const hn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ne=hn!==void 0?hn.length:0,Tt=Lt.get(q),Mi=p.state.lights;if(Z===!0&&(ot===!0||R!==y)){const Dn=R===y&&q.id===x;it.setState(q,R,Dn)}let ie=!1;q.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Mi.state.version||Tt.outputColorSpace!==yt||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==xt||q.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==Ut||Tt.vertexTangents!==kt||Tt.morphTargets!==Mt||Tt.morphNormals!==Qt||Tt.morphColors!==ue||Tt.toneMapping!==pe||Tt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Tt.__version=q.version);let Wn=Tt.currentProgram;ie===!0&&(Wn=Zo(q,O,z));let js=!1,mn=!1,ao=!1;const me=Wn.getUniforms(),ni=Tt.uniforms;if(It.useProgram(Wn.program)&&(js=!0,mn=!0,ao=!0),q.id!==x&&(x=q.id,mn=!0),js||y!==R){It.buffers.depth.getReversed()?(et.copy(R.projectionMatrix),X_(et),q_(et),me.setValue(G,"projectionMatrix",et)):me.setValue(G,"projectionMatrix",R.projectionMatrix),me.setValue(G,"viewMatrix",R.matrixWorldInverse);const Hi=me.map.cameraPosition;Hi!==void 0&&Hi.setValue(G,vt.setFromMatrixPosition(R.matrixWorld)),qt.logarithmicDepthBuffer&&me.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,mn=!0,ao=!0)}if(z.isSkinnedMesh){me.setOptional(G,z,"bindMatrix"),me.setOptional(G,z,"bindMatrixInverse");const Dn=z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),me.setValue(G,"boneTexture",Dn.boneTexture,D))}z.isBatchedMesh&&(me.setOptional(G,z,"batchingTexture"),me.setValue(G,"batchingTexture",z._matricesTexture,D),me.setOptional(G,z,"batchingIdTexture"),me.setValue(G,"batchingIdTexture",z._indirectTexture,D),me.setOptional(G,z,"batchingColorTexture"),z._colorsTexture!==null&&me.setValue(G,"batchingColorTexture",z._colorsTexture,D));const lo=X.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&Ft.update(z,X,Wn),(mn||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,me.setValue(G,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ni.envMap.value=xt,ni.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(ni.envMapIntensity.value=O.environmentIntensity),mn&&(me.setValue(G,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&N1(ni,ao),st&&q.fog===!0&&ct.refreshFogUniforms(ni,st),ct.refreshMaterialUniforms(ni,q,F,V,p.state.transmissionRenderTarget[R.id]),Oa.upload(G,Pd(Tt),ni,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Oa.upload(G,Pd(Tt),ni,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(G,"center",z.center),me.setValue(G,"modelViewMatrix",z.modelViewMatrix),me.setValue(G,"normalMatrix",z.normalMatrix),me.setValue(G,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Dn=q.uniformsGroups;for(let Hi=0,Vi=Dn.length;Hi<Vi;Hi++){const Ld=Dn[Hi];k.update(Ld,Wn),k.bind(Ld,Wn)}}return Wn}function N1(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function B1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,O,X){Lt.get(R.texture).__webglTexture=O,Lt.get(R.depthTexture).__webglTexture=X;const q=Lt.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,O){const X=Lt.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,X=0){P=R,b=O,w=X;let q=!0,z=null,st=!1,ut=!1;if(R){const xt=Lt.get(R);if(xt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(G.FRAMEBUFFER,null),q=!1;else if(xt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(xt.__hasExternalTextures)D.rebindTextures(R,Lt.get(R.texture).__webglTexture,Lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Mt=R.depthTexture;if(xt.__boundDepthTexture!==Mt){if(Mt!==null&&Lt.has(Mt)&&(R.width!==Mt.image.width||R.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ut=!0);const kt=Lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?z=kt[O][X]:z=kt[O],st=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?z=Lt.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[X]:z=kt,S.copy(R.viewport),I.copy(R.scissor),T=R.scissorTest}else S.copy(J).multiplyScalar(F).floor(),I.copy(rt).multiplyScalar(F).floor(),T=Pt;if(It.bindFramebuffer(G.FRAMEBUFFER,z)&&q&&It.drawBuffers(R,z),It.viewport(S),It.scissor(I),It.setScissorTest(T),st){const xt=Lt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,X)}else if(ut){const xt=Lt.get(R.texture),Ut=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.__webglTexture,X||0,Ut)}x=-1},this.readRenderTargetPixels=function(R,O,X,q,z,st,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){It.bindFramebuffer(G.FRAMEBUFFER,yt);try{const xt=R.texture,Ut=xt.format,kt=xt.type;if(!qt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&X>=0&&X<=R.height-z&&G.readPixels(O,X,q,z,zt.convert(Ut),zt.convert(kt),st)}finally{const xt=P!==null?Lt.get(P).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,q,z,st,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(yt=yt[ut]),yt){const xt=R.texture,Ut=xt.format,kt=xt.type;if(!qt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=R.width-q&&X>=0&&X<=R.height-z){It.bindFramebuffer(G.FRAMEBUFFER,yt);const Mt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Mt),G.bufferData(G.PIXEL_PACK_BUFFER,st.byteLength,G.STREAM_READ),G.readPixels(O,X,q,z,zt.convert(Ut),zt.convert(kt),0);const Qt=P!==null?Lt.get(P).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,Qt);const ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await W_(G,ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Mt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,st),G.deleteBuffer(Mt),G.deleteSync(ue),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,O=null,X=0){R.isTexture!==!0&&(yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(R.image.width*q),st=Math.floor(R.image.height*q),ut=O!==null?O.x:0,yt=O!==null?O.y:0;D.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,ut,yt,z,st),It.unbindTexture()},this.copyTextureToTexture=function(R,O,X=null,q=null,z=0){R.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],O=arguments[2],z=arguments[3]||0,X=null);let st,ut,yt,xt,Ut,kt,Mt,Qt,ue;const pe=R.isCompressedTexture?R.mipmaps[z]:R.image;X!==null?(st=X.max.x-X.min.x,ut=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,xt=X.min.x,Ut=X.min.y,kt=X.isBox3?X.min.z:0):(st=pe.width,ut=pe.height,yt=pe.depth||1,xt=0,Ut=0,kt=0),q!==null?(Mt=q.x,Qt=q.y,ue=q.z):(Mt=0,Qt=0,ue=0);const hn=zt.convert(O.format),ne=zt.convert(O.type);let Tt;O.isData3DTexture?(D.setTexture3D(O,0),Tt=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),Tt=G.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),Tt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);const Mi=G.getParameter(G.UNPACK_ROW_LENGTH),ie=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Wn=G.getParameter(G.UNPACK_SKIP_PIXELS),js=G.getParameter(G.UNPACK_SKIP_ROWS),mn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,pe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,xt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ut),G.pixelStorei(G.UNPACK_SKIP_IMAGES,kt);const ao=R.isDataArrayTexture||R.isData3DTexture,me=O.isDataArrayTexture||O.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ni=Lt.get(R),lo=Lt.get(O),Dn=Lt.get(ni.__renderTarget),Hi=Lt.get(lo.__renderTarget);It.bindFramebuffer(G.READ_FRAMEBUFFER,Dn.__webglFramebuffer),It.bindFramebuffer(G.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<yt;Vi++)ao&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(R).__webglTexture,z,kt+Vi),R.isDepthTexture?(me&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,z,ue+Vi),G.blitFramebuffer(xt,Ut,st,ut,Mt,Qt,st,ut,G.DEPTH_BUFFER_BIT,G.NEAREST)):me?G.copyTexSubImage3D(Tt,z,Mt,Qt,ue+Vi,xt,Ut,st,ut):G.copyTexSubImage2D(Tt,z,Mt,Qt,ue+Vi,xt,Ut,st,ut);It.bindFramebuffer(G.READ_FRAMEBUFFER,null),It.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else me?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Tt,z,Mt,Qt,ue,st,ut,yt,hn,ne,pe.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Tt,z,Mt,Qt,ue,st,ut,yt,hn,pe.data):G.texSubImage3D(Tt,z,Mt,Qt,ue,st,ut,yt,hn,ne,pe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,z,Mt,Qt,st,ut,hn,ne,pe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,z,Mt,Qt,pe.width,pe.height,hn,pe.data):G.texSubImage2D(G.TEXTURE_2D,z,Mt,Qt,st,ut,hn,ne,pe);G.pixelStorei(G.UNPACK_ROW_LENGTH,Mi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ie),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wn),G.pixelStorei(G.UNPACK_SKIP_ROWS,js),G.pixelStorei(G.UNPACK_SKIP_IMAGES,mn),z===0&&O.generateMipmaps&&G.generateMipmap(Tt),It.unbindTexture()},this.copyTextureToTexture3D=function(R,O,X=null,q=null,z=0){return R.isTexture!==!0&&(yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,R=arguments[2],O=arguments[3],z=arguments[4]||0),yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,X,q,z)},this.initRenderTarget=function(R){Lt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){b=0,w=0,P=null,It.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class za extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nM extends ke{constructor(t=null,e=1,i=1,s,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class iM extends zo{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rf=new Ee,Fh=new ll,ya=new al,xa=new N;class rs extends cn{constructor(t=new Fe,e=new iM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Rf.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(Rf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);xa.fromBufferAttribute(u,g),Lf(xa,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)xa.fromBufferAttribute(u,m),Lf(xa,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lf(n,t,e,i,s,r,o){const a=Fh.distanceSqToPoint(n);if(a<e){const l=new N;Fh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class sM extends ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Ae,this.magFilter=r!==void 0?r:Ae,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Uh extends ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ja extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new N,h=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xu extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function E(){const v=new N,C=new N;let b=0;const w=(e-t)/i;for(let P=0;P<=r;P++){const x=[],y=P/r,S=y*(e-t)+t;for(let I=0;I<=s;I++){const T=I/s,L=T*l+a,U=Math.sin(L),B=Math.cos(L);C.x=S*U,C.y=-y*i+g,C.z=S*B,u.push(C.x,C.y,C.z),v.set(U,w,B).normalize(),d.push(v.x,v.y,v.z),f.push(T,1-y),x.push(m++)}_.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){const y=_[x][P],S=_[x+1][P],I=_[x+1][P+1],T=_[x][P+1];(t>0||x!==0)&&(h.push(y,S,T),b+=3),(e>0||x!==r-1)&&(h.push(S,I,T),b+=3)}c.addGroup(p,b,0),p+=b}function M(v){const C=m,b=new Ht,w=new N;let P=0;const x=v===!0?t:e,y=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;const S=m;for(let I=0;I<=s;I++){const L=I/s*l+a,U=Math.cos(L),B=Math.sin(L);w.x=x*B,w.y=g*y,w.z=x*U,u.push(w.x,w.y,w.z),d.push(0,y,0),b.x=U*.5+.5,b.y=B*.5*y+.5,f.push(b.x,b.y),m++}for(let I=0;I<s;I++){const T=C+I,L=S+I;v===!0?h.push(L,L+1,T):h.push(L+1,L,T),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const If=new Ee;class c0{constructor(t,e,i=0,s=1/0){this.ray=new ll(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new vu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(Df),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Nh(t[s],this,i,e);return i.sort(Df),i}}function Df(n,t){return n.distance-t.distance}function Nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hu);const Is={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},starryBlue:{id:"starryBlue",name:"蓝紫星夜",swatch:"linear-gradient(135deg, #7ea2ff 0%, #ff5fa8 55%, #ffe94a 100%)",accent:"#9fb8ff",accentSoft:"rgba(159, 184, 255, 0.24)",palette:[[1.35,1.72,3.55],[.34,.5,2.15],[2.35,2.55,3.75],[.16,.2,1],[3.45,2.95,.72]],starBody:[1.45,1.75,3.6],starCore:[9,9.4,10.4],skyBase:[.002,.003,.009],skyGlow:[.004,.009,.024],floorHaze:[.01,.022,.055],ribbonColor:[3.45,.92,1.95],textColor:"#e9efff",textShadow:"0 1px 2px #000, 0 0 6px #9fc0ff, 0 0 18px #ff5fa8",sparkColors:[[1.7,2.1,4],[3.9,1.4,2.4],[4.2,4,3.6]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},rM=["starryBlue","classicEmerald","pinkGold","auroraIce","violetNebula"],Ma={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1600,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:2560,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:3200,sizeBoost:1.04}},Mu=new Set([4,5,6,12,13,14]);function Su(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function oM(n){return function(){let e=0,i=0;for(;e===0;)e=n();for(;i===0;)i=n();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*i)}}const bs=720,jn=(()=>{const n=new Float64Array((bs+1)*2);for(let e=0;e<=bs;e++){const i=e/bs*Math.PI*2;n[e*2]=16*Math.pow(Math.sin(i),3),n[e*2+1]=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i)}const t=new Float64Array(bs+1);for(let e=1;e<=bs;e++){const i=n[e*2]-n[(e-1)*2],s=n[e*2+1]-n[(e-1)*2+1];t[e]=t[e-1]+Math.hypot(i,s)}return{pts:n,lut:t,total:t[bs]}})();function aM(n){const t=n()*jn.total;let e=0,i=bs;for(;e+1<i;){const a=e+i>>1;jn.lut[a]<=t?e=a:i=a}const s=jn.lut[e+1]-jn.lut[e]||1e-6,r=(t-jn.lut[e])/s,o=e*2;return[jn.pts[o]+(jn.pts[o+2]-jn.pts[o])*r,jn.pts[o+1]+(jn.pts[o+3]-jn.pts[o+1])*r]}function lM(n,t,e){const i=new Float32Array(n),s=Su(20261225),r=.245,o=5;for(let a=0;a<e;a++){if(Mu.has(t[a]))continue;const[l,c]=aM(s),h=s()<.34,u=h?.9+s()*.1:Math.pow(s(),.62);let d;if(h)d=(s()-.5)*.42;else{const f=2.1*Math.sqrt(Math.max(0,1-u*u))*(.6+.4*s());d=(s()*2-1)*f}i[a*3]=l*r*u,i[a*3+1]=c*r*u+o,i[a*3+2]=d}return i}function cM(n,t,e){const i=new Float32Array(n),s=Su(517031),r=4.9,o=-.58,a=.12,l=Math.cos(o),c=Math.sin(o),h=Math.cos(a),u=Math.sin(a);for(let d=0;d<e;d++){if(Mu.has(t[d]))continue;let f=0,m=0,_=0;const g=s();if(g<.7){let M=2.25+Math.pow(s(),.85)*2.35;M>3.35&&M<3.6&&(M+=s()<.8?.3:0);const v=s()*Math.PI*2;f=Math.cos(v)*M,_=Math.sin(v)*M,m=(s()-.5)*.08}else if(g<.9){const M=s()*Math.PI*2,v=Math.acos(2*s()-1),C=1.22*Math.cbrt(s());f=C*Math.sin(v)*Math.cos(M),m=C*Math.cos(v),_=C*Math.sin(v)*Math.sin(M)}else{const M=4.8+s()*1,v=s()*Math.PI*2;f=Math.cos(v)*M,_=Math.sin(v)*M,m=(s()-.5)*.16}const p=m*l-_*c,E=m*c+_*l;i[d*3]=f*h-p*u,i[d*3+1]=f*u+p*h+r,i[d*3+2]=E}return i}function hM(n,t,e){const i=new Float32Array(n),s=Su(930117),r=oM(s),o=4.8,a=-.5,l=Math.cos(a),c=Math.sin(a),h=3;for(let u=0;u<e;u++){if(Mu.has(t[u]))continue;let d=0,f=0,m=0;if(s()<.16){const p=s()*Math.PI*2,E=Math.acos(2*s()-1),M=1.05*Math.cbrt(s());d=M*Math.sin(E)*Math.cos(p),f=M*Math.cos(E)*.5,m=M*Math.sin(E)*Math.sin(p)}else{const p=Math.floor(s()*h),E=.4+Math.pow(s(),.6)*5.6,M=p*(Math.PI*2/h)+E*1.18+r()*.24;d=Math.cos(M)*E,m=Math.sin(M)*E,f=r()*(.32+.5*Math.exp(-E/5.5))}const _=f*l-m*c,g=f*c+m*l;i[u*3]=d,i[u*3+1]=_+o,i[u*3+2]=g}return i}const lc={HEART:lM,RING:cM,SPIRAL:hM},an=Math.PI*2,Do=9.5,Ds=.88,uM=4.85,Eu=3.72,mr=512,cc=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],$a=(n,t,e)=>Math.max(t,Math.min(e,n)),vn=n=>{const t=$a(n,0,1);return t*t*(3-2*t)};function dM(){const n=new Float32Array(mr*cc.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");cc.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<mr;o++){const a=t.getPointAtLength(r*o/(mr-1)),l=(s*mr+o)*4;n[l]=a.x*.01,n[l+1]=-a.y*.01}});const e=new nM(n,mr,cc.length,On,ci);return e.needsUpdate=!0,e}class hc{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(an*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}}function $n(n,t=0){const e=Math.max(0,1-n),i=Eu*Math.pow(e,.9),s=an*uM*n+.35+t,r=Ds+(Do-Ds)*n;return[i,s,r]}function Ga(n){const t=Math.max(0,1-n),e=.32+.095*Math.pow(Math.sin(n*an*2.4+.6),2);return Math.min(e*Math.sqrt(t),.72*(Do-Ds)/.9*t)}const Cs=1600,cr=(()=>{const n=new Float64Array(Cs+1),[t,e,i]=$n(0);let s=[t*Math.cos(e),i,t*Math.sin(e)],r=0;for(let o=1;o<=Cs;o++){const[a,l,c]=$n(o/Cs),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),n[o]=r,s=h}return n})();function Sa(n,t=0,e=1){let i=Math.max(0,Math.floor(t*Cs)),s=Math.min(Cs,Math.ceil(e*Cs));const r=n.between(cr[i],cr[s]);for(;i+1<s;){const a=i+s>>1;cr[a]<r?i=a:s=a}const o=Math.max(1e-9,cr[s]-cr[i]);return $a((i+(r-cr[i])/o)/Cs,t,e)}const fM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform float u_formAmount;
uniform float u_formFrom;
uniform float u_formTo;
uniform float u_formBlend;
uniform float u_formYaw;
uniform float u_formSpin;
uniform vec3 u_formTint;
uniform vec3 u_pulseOrigins[3];
uniform float u_pulseAges[3];
uniform float u_pulseStrengths[3];

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;
attribute vec3 aFormHeart;
attribute vec3 aFormRing;
attribute vec3 aFormSpiral;
attribute vec3 aFormPhoto;
attribute vec3 aFormPhotoColor;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 2b. 形态切换：树身粒子聚成目标形态（背景星尘 / 雪 / 光斑原地不动）
  float formWeight = (kind == 4 || kind == 5 || kind == 6 || kind == 12 || kind == 13 || kind == 14) ? 0.0 : 1.0;
  float formMix = u_formAmount * formWeight;
  if (formMix > 0.001) {
    vec3 formA = u_formFrom < 0.5 ? aFormHeart
      : (u_formFrom < 1.5 ? aFormRing : (u_formFrom < 2.5 ? aFormSpiral : aFormPhoto));
    vec3 formB = u_formTo < 0.5 ? aFormHeart
      : (u_formTo < 1.5 ? aFormRing : (u_formTo < 2.5 ? aFormSpiral : aFormPhoto));
    // 爱心是扁平的正面对着镜头；土星环 / 螺旋保留原来的俯视角度
    // 爱心先在自己的平面内旋转，再整体转向镜头，所以能看见在转又不会侧过去
    // 爱心绕竖直轴自转：在“转向镜头”的角度上叠加自转角
    float spinA = (u_formFrom < 0.5) ? u_formSpin : 0.0;
    float spinB = (u_formTo < 0.5) ? u_formSpin : 0.0;
    float cyA = cos(u_formYaw + spinA);
    float syA = sin(u_formYaw + spinA);
    if (u_formFrom < 0.5) formA.xz = vec2(formA.x * cyA - formA.z * syA, formA.x * syA + formA.z * cyA);
    float cyB = cos(u_formYaw + spinB);
    float syB = sin(u_formYaw + spinB);
    if (u_formTo < 0.5) formB.xz = vec2(formB.x * cyB - formB.z * syB, formB.x * syB + formB.z * cyB);
    vec3 formTarget = mix(formA, formB, smoothstep(0.0, 1.0, u_formBlend));
    float heartOn = (u_formFrom < 0.5 && u_formTo < 0.5) ? 1.0 : 0.0;
    if (heartOn > 0.5) formTarget.xy *= 1.12;
    pTree = mix(pTree, formTarget, smoothstep(0.0, 1.0, formMix));
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${mr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (kind != 4 && kind != 5 && kind != 12) {
    for (int r = 0; r < 3; r++) {
      float rippleStrength = u_pulseStrengths[r];
      if (rippleStrength <= 0.001) continue;
      vec3 diff = p - u_pulseOrigins[r];
      float dist = length(diff);
      float age = u_pulseAges[r];
      float waveRadius = age * 13.0;
      float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
      float env = exp(-age * 1.45) * rippleStrength;
      float wave = band * env;
      vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
      p += pushDir * wave * 0.36;
      v_rippleBoost += wave * 1.55;
    }
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  sz *= 1.0 + 0.24 * formMix;
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  if (formMix > 0.001) {
    float tone = fract(aPhase * 7.31 + aSpeed * 2.17);
    vec3 formCol = mix(u_formTint, vec3(1.0, 0.96, 0.99), smoothstep(0.42, 1.0, tone));
    col = mix(col, formCol * (1.0 + 2.1 * pow(tone, 5.0)), formMix * 0.8);
  }


  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  // 照片形态：颜色直接取像素本身（一个像素一个粒子）
  if (u_formFrom > 2.5 || u_formTo > 2.5) {
    float pm = clamp(formMix * 1.15, 0.0, 1.0);
    float pl = max(aFormPhotoColor.r, max(aFormPhotoColor.g, aFormPhotoColor.b));
    v_color = mix(v_color, aFormPhotoColor * (0.22 + pl * 1.05), pm);
  }
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,pM=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,Mo=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],h0=5.1,Ka=2.15,Bh=.83,u0=224,Ff=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;
uniform float u_form;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${h0}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility * (1.0 - u_form);
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${Ka} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${u0}.0);
}
`,Uf=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${Mo.map(([n,t])=>`vec2(${n.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Bh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Bh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${Ka};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,mM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Ds}, ${Do});
  float radius = ${Eu} * (1.0 - (treeY - ${Ds}) / (${Do} - ${Ds}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,gM=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class _M{constructor(t){this._pulseCursor=0,this.particleCount=0,this.group=new Fi,this.geometry=new Fe,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new N(u[0],u[1],u[2]))},u_skyAtmo:{value:new N(...t.skyGlow)},u_starCore:{value:new N(...t.starCore)},u_pulseOrigins:{value:[new N(0,4.6,0),new N(0,4.6,0),new N(0,4.6,0)]},u_pulseAges:{value:[10,10,10]},u_pulseStrengths:{value:[0,0,0]},u_formAmount:{value:0},u_formFrom:{value:0},u_formTo:{value:0},u_formBlend:{value:1},u_formYaw:{value:0},u_formSpin:{value:0},u_formTint:{value:new N(1,.42,.62)}},this.material=new xe({glslVersion:Ii,uniforms:this.uniforms,vertexShader:fM,fragmentShader:pM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ui}),this.points=new rs(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Fe,this.starGeometry.setAttribute("position",new se([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_form:{value:0},u_starBody:{value:new N(...t.starBody)},u_starCore:{value:new N(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new xe({glslVersion:Ii,uniforms:this.starUniforms,vertexShader:Ff,fragmentShader:Uf,transparent:!0,depthWrite:!1,depthTest:!1,blending:ui}),this.starPoints=new rs(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new N,this.starDepthPoints=new rs(this.starGeometry,new xe({glslVersion:Ii,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Ff,fragmentShader:Uf,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const e=new hc(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=e.between(-13.5,13.5),s[u*3+1]=e.between(-2,21.5),s[u*3+2]=e.between(-7,10.5),r[u]=e.between(.76,1.4),o[u]=e.between(0,an),a[u]=e.between(.52,.98),l[u]=(e.rand()<.5?-1:1)*e.between(.16,.4);this.bigSnowGeometry=new Fe,this.bigSnowGeometry.setAttribute("position",new re(s,3)),this.bigSnowGeometry.setAttribute("aSize",new re(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new re(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new re(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new re(l,1));const c=t.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new N(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new xe({glslVersion:Ii,uniforms:this.bigSnowUniforms,vertexShader:mM,fragmentShader:gM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ui}),this.bigSnowPoints=new rs(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,new URLSearchParams(location.search).get("nosnow")==="1"&&(this.bigSnowPoints.visible=!1),this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,e=1.14){const i=new hc(2026),s=new hc(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=v=>Math.max(1,Math.round(v*t)),f=(v,C,b,w,P)=>{if(w===4||w===5||w===12)return[v,C,b];const x=Math.atan2(b,v)+P.normal(0,.65)+C*.22,y=w===0||w===13||w===14?P.between(6.5,19.5):P.between(3.2,13.8),S=P.between(-.68,.78),I=4.6+Math.sin(S)*y*.68+P.normal(0,.45),T=Math.cos(S)*y;return[T*Math.cos(x),I,T*Math.sin(x)]},m=(v,C,b,w,P,x,y,S,I=0,T=i)=>{r.push(v,C,b);const[L,U,B]=f(v,C,b,S,T);o.push(L,U,B),a.push(w,P,x),l.push(y),c.push(T.between(0,an)),h.push(S),u.push(I)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],g=_.map(v=>Math.pow(v,.8)),p=g.reduce((v,C)=>v+C,0),E=()=>{let v=i.rand()*p;for(let C=0;C<_.length;C++)if(v-=g[C],v<=0)return C;return _.length-1};for(let v=0;v<d(65e3);v++){const C=_[E()],b=i.between(0,an);let w=C+.075*Math.sin(3*b+C*.8)+.04*Math.sin(7*b-C)+i.normal(0,.1+C*.016);const P=vn((w-10.5)/6.5);w+=.1*Math.pow(Math.max(0,w-10),2);const x=i.pick([0,1,2],[.46,.34,.2]),y=i.between(.45,.95)*(1-P);m(w*Math.cos(b),i.normal(.02,.04),w*Math.sin(b),x,y,.25,i.between(.045,.095),0)}for(let v=0;v<d(48e3);v++){let C=Math.sqrt(i.between(4,275.56000000000006));const b=i.between(0,an),w=vn((C-10.5)/6.5);C+=.1*Math.pow(Math.max(0,C-10),2);const P=i.pick([0,1,3],[.44,.32,.24]),x=i.between(.25,.72)*(1-w);m(C*Math.cos(b),i.normal(.01,.05),C*Math.sin(b),P,x,.18,i.between(.044,.096),0)}for(let v=0;v<d(24e3);v++){const C=i.int(4);let b=i.between(2.5,16);const w=C*Math.PI/2+b*.33+i.normal(0,.1),P=i.between(.28,.8)*(1-vn((b-10.5)/6.5));b+=.1*Math.pow(Math.max(0,b-10),2);const x=C===1?1:0;m(b*Math.cos(w),i.normal(.04,.035),b*Math.sin(w),x,P,.2,i.between(.05,.102),0)}for(let v=0;v<d(4200);v++){let C=Math.sqrt(i.between(6.25,256));const b=i.between(0,an),w=1-vn((C-10.5)/6.5);C+=.1*Math.pow(Math.max(0,C-10),2);const P=i.pick([4,0,1],[.45,.29,.26]);m(C*Math.cos(b),i.between(.03,.12),C*Math.sin(b),P,1.15*w,.2,i.between(.094,.21),7)}for(let v=0;v<d(800);v++){const C=Math.abs(i.normal(.2,.11)),b=i.between(0,an);m(C*Math.cos(b),i.normal(.4,.18),C*Math.sin(b),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);for(let v=0;v<d(5e4);v++){const C=Sa(i),[b,w,P]=$n(C),x=Ga(C),S=i.between(-1,1)*x,I=-.9*Eu/(Do-Ds)*Math.pow(Math.max(.001,1-C),-.1),T=b+S*-.38+i.normal(0,.032*Math.sqrt(1-C)+.002),L=w+i.normal(0,.024),U=P+S*(1-I*.04)+i.normal(0,.025*Math.sqrt(1-C)+.002),B=i.pick([1,0,2],[.56,.28,.16]),V=i.between(.48,.96)*(.45+.55*vn(C/.14));m(T*Math.cos(L),U,T*Math.sin(L),B,V,.25,i.between(.045,.095),1)}for(let v=0;v<d(18e3);v++){const C=Sa(i),[b,w,P]=$n(C),x=Ga(C),y=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),S=b-y*x*.38+i.normal(0,.022*Math.sqrt(1-C)+.001),I=P+y*x+i.normal(0,.017*Math.sqrt(1-C)+.001),T=i.between(.85,1.15)*(.4+.6*vn(C/.12));m(S*Math.cos(w),I,S*Math.sin(w),2,T,.3,i.between(.048,.092),2)}for(let v=0;v<d(2e4);v++){const C=Sa(i,0,.94),[b,w,P]=$n(C),x=Math.pow(i.rand(),.6),y=(.28+.42*(1-C))*x,S=b+y*.2+i.normal(0,.12*Math.sqrt(1-C)),I=w+i.normal(0,.023),T=P-y+i.normal(0,.1*Math.sqrt(1-C)),L=i.pick([1,3,0],[.45,.4,.15]);m(S*Math.cos(I),T,S*Math.sin(I),L,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let v=0;v<d(2e3);v++){const C=Sa(i,.81,1),[b,w,P]=$n(C,Math.PI),x=Ga(C),y=P+i.between(-.5,.5)*x,S=b+i.normal(0,.014*Math.sqrt(1-C)),I=.85*vn((C-.81)/.075);m(S*Math.cos(w),y,S*Math.sin(w),0,I,.25,i.between(.048,.087),2)}for(let v=0;v<d(25e3);v++){const C=Math.pow(i.rand(),1.25)*.96,[b,,w]=$n(C),P=i.between(0,an),x=b*Math.sqrt(i.between(.035,1)),y=i.pick([1,3,0],[.46,.38,.16]);m(x*Math.cos(P),w,x*Math.sin(P),y,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let v=0;v<d(650);v++){const C=Math.pow(i.rand(),1.45)*.93,[b,,w]=$n(C),P=i.between(0,an),x=b*Math.sqrt(i.between(.04,.96)),y=i.pick([2,4,1,0],[.33,.31,.28,.08]),S=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);m(x*Math.cos(P),w,x*Math.sin(P),y,1.15,.2,S,11,i.between(.15,.8))}for(let v=0;v<d(160);v++){const C=Math.pow(i.rand(),1.25)*.92,[b,,w]=$n(C),P=b*i.between(.45,1.03),x=i.between(0,an),y=i.pick([2,4,0]);m(P*Math.cos(x),w,P*Math.sin(x),y,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let v=0;v<d(140);v++){const C=i.between(3.5,15),b=i.between(0,an),w=i.pick([4,0,1],[.45,.3,.25]);m(C*Math.cos(b),i.between(.05,.18),C*Math.sin(b),w,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let v=0;v<d(14e3);v++){const C=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),C,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let v=0;v<d(3200);v++){const C=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),C,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let v=0;v<d(65);v++){const C=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),C,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let v=0;v<d(1e4);v++){let C=Math.sqrt(s.between(14.44,272.25));const b=s.between(0,an),w=s.between(.65,1.15)*(1-vn((C-10.5)/6.5));C+=.1*Math.pow(Math.max(0,C-10),2);const P=s.pick([4,2,1],[.44,.3,.26]);m(C*Math.cos(b),s.between(.025,.1),C*Math.sin(b),P,w,.2,s.between(.105,.22),13,0,s)}for(let v=0;v<d(4800);v++){const C=Math.sqrt(s.between(49,484)),b=s.between(0,an),w=-Math.log(Math.max(1e-7,s.rand()))+.08,P=(1-vn((C-10)/13))*Math.exp(-w*.13),x=s.pick([0,2,1],[.45,.3,.25]);m(C*Math.cos(b),w,C*Math.sin(b),x,P*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=$a(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new se(r,3)),this.geometry.setAttribute("aFormPhoto",new se(new Float32Array(this.count*3),3)),this.geometry.setAttribute("aScatterPos",new se(o,3)),this.geometry.setAttribute("aColorSpec",new se(a,3)),this.geometry.setAttribute("aSize",new se(l,1)),this.geometry.setAttribute("aPhase",new se(c,1)),this.geometry.setAttribute("aKind",new se(h,1)),this.geometry.setAttribute("aSpeed",new se(u,1));const M=r.length/3;return this.formPositions={HEART:lc.HEART(r,h,M),RING:lc.RING(r,h,M),SPIRAL:lc.SPIRAL(r,h,M)},this.geometry.setAttribute("aFormHeart",new se(this.formPositions.HEART,3)),this.geometry.setAttribute("aFormRing",new se(this.formPositions.RING,3)),this.geometry.setAttribute("aFormSpiral",new se(this.formPositions.SPIRAL,3)),this.geometry.computeBoundingSphere(),this.particleCount}setPhotoTarget(t,e=4.6,i=4.6){const s=this.geometry.getAttribute("position");if(!s)return;const r=s.count;let o=this.geometry.getAttribute("aFormPhoto");(!o||o.count!==r)&&(o=new se(new Float32Array(r*3),3),this.geometry.setAttribute("aFormPhoto",o));let a=this.geometry.getAttribute("aFormPhotoColor");(!a||a.count!==r)&&(a=new se(new Float32Array(r*3),3),this.geometry.setAttribute("aFormPhotoColor",a));const l=o.array,c=a.array;for(let h=0;h<r;h++){const u=t[h%Math.max(1,t.length)]||[0,0];l[h*3]=u[0]*i,l[h*3+1]=u[1]*i+e,l[h*3+2]=Math.random()*.12-.06,c[h*3]=u[2]??.8,c[h*3+1]=u[3]??.85,c[h*3+2]=u[4]??.95}o.needsUpdate=!0,a.needsUpdate=!0}setFormState(t,e,i,s,r,o=0,a=0){this.uniforms.u_formYaw.value=o,this.uniforms.u_formSpin.value=a,this.uniforms.u_formAmount.value=t,this.uniforms.u_formFrom.value=e,this.uniforms.u_formTo.value=i,this.uniforms.u_formBlend.value=s,this.uniforms.u_formTint.value.copy(r),this.starUniforms.u_form.value=t}triggerPulse(t){const e=this.uniforms.u_pulseOrigins.value,i=this.uniforms.u_pulseAges.value,s=this.uniforms.u_pulseStrengths.value;let r=s.findIndex(a=>a<=.02);r<0&&(r=this._pulseCursor%s.length),this._pulseCursor=r+1;const o=s.filter(a=>a>.02).length;e[r].copy(t),i[r]=0,s[r]=1/(1+.3*o)}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=dM())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,e,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-vn(o/.58)*(1-vn(s))*(1-a),this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r;const l=this.uniforms.u_pulseAges.value,c=this.uniforms.u_pulseStrengths.value;for(let h=0;h<c.length;h++)c[h]<=.001||(l[h]+=t,l[h]>3.2&&(c[h]=0))}setLerpedTheme(t,e,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,e,i,s,r,o){const a=this.starUniforms,l=vn((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=Ls.lerp(c.y,h0,vn(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=$a(1.62*Ka*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(u0,o)),f=Ka/(d*Bh),m=(e-c.x)*s*f,_=(i-c.y)*r*f;if(Math.abs(m)>1||Math.abs(_)>1)return 1/0;let g=!1;for(let p=0;p<Mo.length;p++){const[E,M]=Mo[p],[v,C]=Mo[(p+1)%Mo.length];M>_!=C>_&&m<E+(v-E)*(_-M)/(C-M)&&(g=!g)}return g?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const vM=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,yM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class xM{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new N(...t.ribbonColor)}},this.material=new xe({glslVersion:Ii,uniforms:this.uniforms,vertexShader:vM,fragmentShader:yM,transparent:!0,depthWrite:!1,depthTest:!1,side:En,blending:ui}),this.mesh=new Ne(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const e=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=e.length/3,c=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,f,m]=$n(u,c),_=Ga(u)*(a===0?1.05:.72),g=Math.cos(f),p=Math.sin(f);for(const E of[-1,1]){const M=d-E*_*.36,v=m+E*_;e.push(M*g,v,M*p),i.push(E),s.push(u)}}for(let h=0;h<899;h++){const u=l+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Fe;return o.setAttribute("position",new se(e,3)),o.setAttribute("aEdge",new se(i,1)),o.setAttribute("aProgress",new se(s,1)),o.setIndex(r),o}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ai=600,MM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,SM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class EM{constructor(){this.positions=new Float32Array(Ai*3),this.velocities=new Float32Array(Ai*3),this.colors=new Float32Array(Ai*3),this.sizes=new Float32Array(Ai),this.ages=new Float32Array(Ai),this.maxAges=new Float32Array(Ai),this.lives=new Float32Array(Ai),this.cursor=0,this.geometry=new Fe,this.geometry.setAttribute("position",new re(this.positions,3)),this.geometry.setAttribute("aColor",new re(this.colors,3)),this.geometry.setAttribute("aSize",new re(this.sizes,1)),this.geometry.setAttribute("aLife",new re(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new xe({glslVersion:Ii,uniforms:this.uniforms,vertexShader:MM,fragmentShader:SM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ui}),this.points=new rs(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Ai;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<Ai;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const bM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,wM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class TM{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Fe,this.posAttr=new re(this.positions,3),this.posAttr.setUsage(T_),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new re(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new N(1,.9,.7)},u_opacity:{value:0}},this.material=new xe({glslVersion:Ii,uniforms:this.uniforms,vertexShader:bM,fragmentShader:wM,transparent:!0,depthWrite:!1,depthTest:!1,side:En,blending:ui}),this.mesh=new Ne(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new N,this.dir=new N,this._head=new N,this._tail=new N,this._forwardXZ=new N,this._rightXZ=new N,this._viewDir=new N,this._side=new N}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Qi=(n,t,e)=>Math.max(t,Math.min(e,n)),Ea=(n,t,e)=>{const i=Qi((e-n)/(t-n),0,1);return i*i*(3-2*i)},AM=2.399963229728653,po=Math.PI*2,xs=1.2;class CM{constructor(t){this.renderer=t,this.group=new Fi,this.items=[],this.videoEls=new Map,this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Vt("#f9dda0"),this._camDir=new N,this._targetPos=new N,this._lookDummy=new cn,this._projVec=new N,this._worldPos=new N,this._camRight=new N,this._camUp=new N,this._raycaster=new c0,this._pointer=new Ht,this._localRay=new ll,this._inverse=new Ee,this.cardShape="original";const e=Number(typeof localStorage<"u"?localStorage.getItem("gx-card-count"):0);this.portraitSlots=Number.isFinite(e)&&e>0?Math.min(12,e):5;const i=Number(typeof localStorage<"u"?localStorage.getItem("gx-card-scale"):0);this.photoScale=Number.isFinite(i)&&i>0?Math.min(2.4,i):1.25,this.portraitSlots=3,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new ja(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const s=this.sharedBackGeom.getAttribute("uv");for(let r=0;r<s.count;r++)s.setX(r,1-s.getX(r));this.sharedFrameGeom=new ja(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new xu(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}_paintCard(t,e,i,s,r=this._cardHeight||1280){const o=new Image;/^https?:\/\//i.test(e)&&(o.crossOrigin="anonymous"),o.onload=()=>{const a=o.width/o.height,l=i==="original",c=l?a:i==="portrait"?.75:1,h=r,u=Math.min(2048,Math.max(120,Math.round(h*Math.min(3,Math.max(.34,c)))));let d,f;l?(d=o.width,f=o.height):a>c?(f=o.height,d=f*c):(d=o.width,f=d/c);const m=(o.width-d)*.5,_=(o.height-f)*.5,g=document.createElement("canvas");g.width=u,g.height=h;const p=g.getContext("2d",{colorSpace:"srgb"})||g.getContext("2d");if(!p){t.image=o,t.needsUpdate=!0;return}p.save(),p.beginPath(),p.rect(0,0,u,h),p.clip(),l?p.drawImage(o,0,0,u,h):p.drawImage(o,m,_,d,f,0,0,u,h),p.restore(),t.image=g,t.needsUpdate=!0,this._aspectRef&&(this._aspectRef.aspect=Math.min(3,Math.max(.34,c))),s==null||s(Math.min(3,Math.max(.34,c)))},o.src=e}_makeFaceMaterial(t,e,i=1){const s=e==="circle"?1:e==="square"?2:e==="portrait"?3:0;return new xe({uniforms:{uMap:{value:t},uShape:{value:s},uCardAspect:{value:1},uPhotoAspect:{value:i},uPaper:{value:new N(.86,.82,.74)},uTrim:{value:new N(.78,.58,.3)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uShape;
        uniform float uCardAspect;
        uniform float uPhotoAspect;
        uniform vec3 uPaper;
        uniform vec3 uTrim;
        varying vec2 vUv;

        float sdRoundBox(vec2 p, vec2 b, float r) {
          vec2 q = abs(p) - b + r;
          return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
        }

        void main() {
          float aspect = max(uCardAspect, 0.2);
          vec2 halfSize = vec2(0.5 * aspect, 0.5);
          vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);

          float radius = uShape < 0.5 ? 0.012 : (uShape > 2.5 ? 0.02 : 0.03);
          float d = sdRoundBox(p, halfSize, radius);
          float aa = max(fwidth(d), 1e-5);
          float mask = clamp(0.5 - d / aa, 0.0, 1.0);
          if (mask <= 0.001) discard;

          // 圆形照片：直接满幅采样 + 金属圈
          if (uShape > 0.5 && uShape < 1.5) {
            float r = length(p);
            vec2 cuv = p / 1.0 + 0.5;
            vec3 photo = texture2D(uMap, clamp(cuv, 0.0, 1.0)).rgb;
            float inner = clamp((0.5 - 0.014 - r) / aa, 0.0, 1.0);
            vec3 col = mix(uTrim * 0.75, photo, inner);
            gl_FragColor = vec4(col, mask);
            return;
          }

          // 照片区域（卡片局部坐标）
          vec4 area;
          if (uShape < 0.5) {
            // 原图比例也给一圈相纸边，底下略宽一点，像拍立得
            area = vec4(-halfSize.x + 0.04, -halfSize.y + 0.04, halfSize.x - 0.04, halfSize.y - 0.075);
          } else if (uShape > 2.5) {
            area = vec4(-halfSize.x + 0.055, -halfSize.y + 0.055, halfSize.x - 0.055, halfSize.y - 0.17);
          } else {
            area = vec4(-halfSize.x + 0.045, -halfSize.y + 0.045, halfSize.x - 0.045, halfSize.y - 0.045);
          }

          vec2 au = clamp((p - area.xy) / (area.zw - area.xy), 0.0, 1.0);
          float areaAspect = (area.z - area.x) / (area.w - area.y);
          vec2 cover = uPhotoAspect > areaAspect
            ? vec2(areaAspect / uPhotoAspect, 1.0)
            : vec2(1.0, uPhotoAspect / areaAspect);
          vec2 suv = (au - 0.5) * cover + 0.5;
          vec3 photo = texture2D(uMap, suv).rgb;

          float inside = step(area.x, p.x) * step(p.x, area.z) * step(area.y, p.y) * step(p.y, area.w);
          vec3 col = mix(uPaper, photo, inside);

          // 照片边缘一圈细描边
          float edge = min(min(p.x - area.x, area.z - p.x), min(p.y - area.y, area.w - p.y));
          col = mix(col, uTrim, (1.0 - smoothstep(0.0, 0.004, abs(edge))) * 0.5);

          // 卡片外框细线
          float border = 1.0 - smoothstep(0.0, 0.006, abs(d + 0.004));
          col = mix(col, uTrim, border * 0.65);

          gl_FragColor = vec4(col, mask);
          #include <colorspace_fragment>
        }
      `,transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:En})}debugVideoState(t){const e=this.videoEls.get(t);if(!e)return`id=${t} | 没有 video 元素`;const i=e.audioTracks?e.audioTracks.length:-1;return`el=${e.tagName} muted=${e.muted} vol=${e.volume} paused=${e.paused} rs=${e.readyState} t=${e.currentTime.toFixed(1)} audioTracks=${i} | pending=${this._soundPending===t}`}setVideoSound(t,e){var s;this._soundPending=e?t:null;const i=t?this.videoEls.get(t):null;i&&(i.muted=!e,e&&(i.volume=1,i.play().catch(()=>{}))),(s=window.__duckMusic)==null||s.call(window,e)}setItemResolution(t,e){!t||!t.texture||(t.cardHeight||1280)!==e&&(t.cardHeight=e,this._paintCard(t.texture,t.dataUrl,t.shape||this.cardShape,null,e))}setPhotoScale(t){const e=Math.max(.6,Math.min(2.4,Number(t)||1));this.photoScale=e;try{localStorage.setItem("gx-card-scale",String(e))}catch{}}setPortraitSlots(t){const e=Math.max(1,Math.min(12,Math.round(t)||3));if(e!==this.portraitSlots){this.portraitSlots=e;try{localStorage.setItem("gx-card-count",String(e))}catch{}}}setCardShape(t){if(t="original",!["circle","square","rounded","portrait"].includes(t)||t===this.cardShape)return;this.cardShape=t;try{localStorage.setItem("gx-card-shape",t)}catch{}const e=this.items.map(i=>({id:i.id,dataUrl:i.dataUrl}));this.clear();for(const i of e)this.addPhoto(i)}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const e=new Vt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){var f,m,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,po),a.arc(256,256,r-1,0,po),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new Uh(o);return d.colorSpace=je,d.generateMipmaps=!1,d.minFilter=Ae,d.magFilter=Ae,d.anisotropy=Math.min(16,((_=(m=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:m.getMaxAnisotropy)==null?void 0:_.call(m))||8),d}addPhoto({id:t,dataUrl:e,url:i,kind:s}){var P,x,y,S,I,T;const r=i||e,o=s==="video";if(this.items.some(L=>L.id===t))return;const a=this.cardShape;let l=null;const c={aspect:1},h=new Fi;h.scale.setScalar(.001),h.visible=!1;let u;if(o){const L=document.createElement("video");L.src=r,L.loop=!0,L.muted=!0,L.playsInline=!0,L.crossOrigin="anonymous",L.addEventListener("loadedmetadata",()=>{var B;c.aspect=Math.min(3,Math.max(.34,L.videoWidth/L.videoHeight));const U=l==null?void 0:l.material;if((B=U==null?void 0:U.uniforms)!=null&&B.uPhotoAspect&&(U.uniforms.uPhotoAspect.value=c.aspect),a==="original"&&l){const V=this.photoRadius*1.9,F=this.photoRadius*2.4;let H=V,Y=H*c.aspect;if(Math.max(Y,H)>F){const rt=F/Math.max(Y,H);Y*=rt,H*=rt}l.scale.set(Y,H,1);const J=this.items.find(rt=>rt.id===t);J&&(J.cardW=Y,J.cardH=H)}}),L.play().catch(()=>{}),u=new sM(L),u.colorSpace=je,u.generateMipmaps=!1,u.minFilter=Ae,u.magFilter=Ae,this.videoEls.set(t,L),this._soundPending===t&&(L.muted=!1,L.volume=1,L.play().catch(()=>{}))}else u=new ke,u.colorSpace=je,u.generateMipmaps=!1,u.minFilter=Ae,u.magFilter=Ae,u.anisotropy=Math.min(16,((y=(x=(P=this.renderer)==null?void 0:P.capabilities)==null?void 0:x.getMaxAnisotropy)==null?void 0:y.call(x))||8);this._aspectRef=c,o||this._paintCard(u,e,a,L=>{if(a!=="original")return;const U=this.photoRadius*1.9,B=this.photoRadius*2.4;let V=U;L<1&&(V*=.78);let F=V*L;if(Math.max(F,V)>B){const Y=B/Math.max(F,V);F*=Y,V*=Y}d.uniforms.uCardAspect&&(d.uniforms.uCardAspect.value=L),d.uniforms.uPhotoAspect&&(d.uniforms.uPhotoAspect.value=L),_.scale.set(F,V,1);const H=this.items.find(Y=>Y.id===t);H&&(H.cardW=F,H.cardH=V)});const d=this._makeFaceMaterial(u,a,c.aspect),f=a==="circle",m=a==="circle"?this.sharedPhotoGeom:a==="portrait"?new Zn(this.photoRadius*1.58,this.photoRadius*2.1):a==="original"?new Zn(1,1):new Zn(this.photoRadius*2,this.photoRadius*2),_=new Ne(m,d);if(l=_,(S=d.uniforms)!=null&&S.uCardAspect){const L=((I=m.parameters)==null?void 0:I.width)||this.photoRadius*2,U=((T=m.parameters)==null?void 0:T.height)||this.photoRadius*2;d.uniforms.uCardAspect.value=L/U}_.position.z=.02;const g=new Fi,p=new Io({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),E=new Ne(this.sharedRimGeom,p),M=new Ne(this.sharedBackGeom,d);M.rotation.y=Math.PI,M.position.z=-_.position.z,E.visible=f,M.visible=f;const v=new Vt("#ffffff").lerp(this.themeAccent,.15),C=new Io({map:this.sharedFrameTex,color:v,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:En}),b=new Ne(this.sharedFrameGeom,C);b.visible=f,g.add(E,b,M,_),h.add(g),this.group.add(h);const w=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,texture:u,shape:a,isCircle:f,cardW:a==="portrait"?this.photoRadius*1.58:this.photoRadius*2,cardH:a==="portrait"?this.photoRadius*2.1:this.photoRadius*2,cardGroup:h,coin:g,rim:E,back:M,metal:p,frameMesh:b,photoMesh:_,geometry:m,photoMat:d,frameMat:C,tex:u,treeBase:new N,scatterBase:new N,targetPos:new N,screenPos:new Ht,baseScreenPos:new Ht,screenRadius:0,depth:0,phase:w*Math.PI*2,isFocused:!1,flipTime:xs,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const e=this.items.findIndex(s=>s.id===t);if(e===-1)return;const[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.geometry&&t.geometry!==this.sharedPhotoGeom&&t.geometry.dispose(),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let e=0;e<t;e++){const i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=$n(s),a=r*1.15+.18,l=e*AM+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,u=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-e,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const e=this.items.find(i=>i.id===t);return e?e.isFocused?xs-e.flipTime:xs:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,m=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(m<=t.near||m>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const g=-_.origin.z/_.direction.z;if(g<=0)continue;_.at(g,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const E=d.cardGroup.scale.x,M=g*E,v=Math.max(d.cardW,d.cardH)*.5;p<=v&&M<c?(l=d.id,c=M):r&&p>v&&p<=v+r*m/(a*E)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,e,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const m=r[f],_=m.screenPos.x-d.screenPos.x,g=m.screenPos.y-d.screenPos.y,p=d.screenRadius+m.screenRadius+.026,E=Math.hypot(_,g);if(E>=p)continue;const M=(p-E)*.5,v=E>1e-6?_/E*M:M,C=E>1e-6?g/E*M:0;d.screenPos.x=Qi(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=Qi(d.screenPos.y-C,-1+d.screenRadius,1-d.screenRadius),m.screenPos.x=Qi(m.screenPos.x+v,-o+m.screenRadius,o-m.screenRadius),m.screenPos.y=Qi(m.screenPos.y+C,-1+m.screenRadius,1-m.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,e,i,s,r,o,a,l=null){var T,L,U,B,V;for(const F of this.items){const H=F.photoMat;if(!((T=H==null?void 0:H.uniforms)!=null&&T.uCardAspect))continue;const Y=((U=(L=F.geometry)==null?void 0:L.parameters)==null?void 0:U.width)||1,J=((V=(B=F.geometry)==null?void 0:B.parameters)==null?void 0:V.height)||1,rt=F.photoMesh.scale.x*Y,Pt=F.photoMesh.scale.y*J;Pt>1e-4&&(H.uniforms.uCardAspect.value=rt/Pt)}if(!this.hasVisiblePhotos())return;const c=Ea(.68,.96,a);if(c<=.001){this.group.visible=!1;return}if(s!=="SCATTER"&&s!=="FOCUS"){this.group.visible=!1;return}this.group.visible=!0;const h=Ea(0,1,o),u=Ea(.18,.72,o),d=e*.065,f=Math.cos(d),m=Math.sin(d),_=e*.025,g=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const E=i.fov*Math.PI/180,M=Math.tan(E*.5);let v=0;this._sortList.length=0;const C=a>=.999?1:0;this.introFade=(this.introFade??0)+(C-(this.introFade??0))*(1-Math.exp(-t*3.2));const b=this.introFade,P=s==="SCATTER"||s==="FOCUS"?b*(1-h):0,x=this.items.length,y=x>0?Math.floor(e/6)%x:0,S=1.24*c*this.photoScale*Math.min(1,Math.sqrt(4/this.portraitSlots))*Math.min(1,.86+i.aspect*.14)*Qi(Math.sqrt(6/Math.max(1,x)),.8,1.12),I=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*Qi(Math.sqrt(14/this.items.length),.76,1);for(let F=0;F<x;F++){const H=this.items[F],Y=H.treeBase.x*f-H.treeBase.z*m,J=H.treeBase.x*m+H.treeBase.z*f,rt=e*.65+H.phase,Pt=H.scatterBase.x*g-H.scatterBase.z*p+Math.cos(rt*.73)*.18,j=H.scatterBase.x*p+H.scatterBase.z*g,Z=H.scatterBase.y+Math.sin(rt)*.2;H.targetPos.set(Y+(Pt-Y)*h,H.treeBase.y+(Z-H.treeBase.y)*h,J+(j-J)*h);const ot=Math.max(1,this.portraitSlots),et=x>0?(F-y+x)%x:0;if(H.portraitVisible=et<ot,P>.001){const dt=F%ot,vt=Math.PI*2/ot,Ct=dt%2,Wt=dt*vt+(Ct?vt*.5:0)+e*.05,Nt=(ot<=3?5.3:ot<=6?6:6.5)+Math.max(0,this.photoScale-1.25)*1.25,de=4.3+(Ct?1.25:-1.25)+Math.sin(rt*.6)*.08;this._targetPos.set(Math.cos(Wt)*Nt,de,Math.sin(Wt)*Nt),H.targetPos.lerp(this._targetPos,P)}}u>.01&&this._spaceCards(i,h,I,M);for(const F of this.items){const H=s==="FOCUS"&&F.id===r,Y=F.id===l,J=P*(F.portraitVisible?1:0),rt=H?1:I*h+S*(1-h),Pt=Math.max(u,J),j=H?1:(s==="FOCUS"?.16:1)*Pt*b,Z=this._targetPos.copy(F.targetPos);if(H){const Ct=F.cardW*.5/(.59*M*Math.max(.55,i.aspect)),Wt=F.cardH*.5/(.51*M),Nt=Qi(Math.max(Ct,Wt),1.65,5.8);Z.copy(i.position).addScaledVector(this._camDir,Nt),F.isFocused||(F.flipTime=0,F.flipStart=F.coin.rotation.y%po)}if(F.isFocused=H,!F.isCircle)F.flipTime=xs,F.coin.rotation.y=0,F.coin.rotation.z=0;else if(F.flipTime<xs){F.flipTime=Math.min(xs,F.flipTime+t);const Ct=F.flipTime/xs,Wt=(2+Math.ceil(F.flipStart/po))*po;F.coin.rotation.y=Ls.lerp(F.flipStart,Wt,Ea(0,1,Ct)),F.coin.rotation.z=.12*Math.sin(Math.PI*Ct)}this._lookDummy.position.copy(Z),this._lookDummy.lookAt(i.position),H||this._lookDummy.rotateZ(.037*Math.sin(e*.65+F.phase));const ot=1-Math.exp(-t*(H?6.2:5.5));F.cardGroup.position.lerp(Z,ot),F.cardGroup.quaternion.slerp(this._lookDummy.quaternion,ot);const et=F.cardGroup.scale.x,dt=et+(rt-et)*ot;F.cardGroup.scale.setScalar(dt),F.currentOpacity+=(j-F.currentOpacity)*(1-Math.exp(-t*6)),j===0&&F.currentOpacity<.004&&(F.currentOpacity=0);const vt=F.currentOpacity>.004;F.cardGroup.visible=vt,vt&&(F.photoMat.opacity=F.currentOpacity,F.metal.opacity=F.currentOpacity,F.frameMat.opacity+=(F.currentOpacity*(Y?1:.88)-F.frameMat.opacity)*(1-Math.exp(-t*12)),F.sortDepth=H?-1:-this._projVec.copy(F.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(F),v=Math.max(v,F.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((F,H)=>H.sortDepth-F.sortDepth);for(let F=0;F<this._sortList.length;F++){const H=this._sortList[F],Y=F*4;H.rim.renderOrder=Y,H.frameMesh.renderOrder=Y+1,H.back.renderOrder=Y+2,H.photoMesh.renderOrder=Y+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const bu=8,d0=36,PM=2*bu*Math.tan(Ls.degToRad(d0/2)),kh=4.55,Sr=.64,RM=1,f0=1.2,Oh=228,ba=6,LM=[.5,.5,.9,.82],IM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},DM={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},FM=[.5,.5,.92,.9],UM={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},NM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},BM=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function kM(n,t,e,i,s=1,r=!1){const c=n/t<f0?r?UM:IM:r?NM:DM,h=r?FM:LM,[u,d,f,m]=s===1?h:c[s][i],_=Math.min(n*f,t*m*e);return{x:n*u,y:t*d,width:_,height:_/e}}function OM(n,t,e){const i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=n[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/e,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(n[l]/255,n[l+1]/255,n[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function zM(n){const t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();const e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=OM(a,r.width,r.height);return l.aspect=e/i,l.source=t,l}const GM=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Sr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${kh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${bu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Sr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,HM=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Sr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Sr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Sr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${Oh}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,VM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Nf=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,WM=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class XM{constructor(){this.shot=null,this.stage=new Fi,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Ht},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Ht},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Vt}};const t=i=>new xe({uniforms:this.uniforms,vertexShader:i,fragmentShader:VM,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new rs(new Fe,t(GM)),this.sparks=new rs(new Fe,t(HM)),this.sparks.material.blending=ui;const e=new Float32Array(Oh*ba*3);for(let i=0;i<Oh;i++)for(let s=0;s<ba;s++){const r=(i*ba+s)*3;e[r]=i,e[r+1]=s/ba}this.sparks.geometry.setAttribute("position",new re(e,3)),this.backdrop=new Ne(new Zn(1,1),new xe({uniforms:{u_age:this.uniforms.u_age},vertexShader:Nf,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${kh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Ne(new Zn(1,1),new xe({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Nf,fragmentShader:WM,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Fe;const t=this.detail.material.uniforms.u_image;(e=t.value)==null||e.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new re(t.positions,3)),this.photo.geometry.setAttribute("aColor",new re(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new re(t.opacity,1)),t.source){const i=new ke(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=kh)return this.clear(),!1;const h=kM(e,i,c.aspect,r,o,a),u=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=Sr&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=PM/i,f=e/i<f0,m=f?e/2:e/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,m)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Ls.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Ls.smoothstep(c.age,1.52,2.02)*(1-Ls.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class qM{constructor(t=()=>{},e=zM,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new za,this.scene.visible=!1,this.camera=new Sn(d0,1,.1,30),this.camera.position.z=bu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,e=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...BM[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new XM;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(m=>!m.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?RM:0,o.shown++)}let h=!1;for(const[f,m]of o.slots.entries())m.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Xe={PAPER:0,INK:1,EDGE:2,GOLD:3,PINK:4},Ha=.7071,YM=1.5;function jM(n,t){const i=Math.round(1024/Ha),s=document.createElement("canvas");s.width=1024,s.height=i;const r=s.getContext("2d",{willReadFrequently:!0});if(!r)return{pts:[],aspect:Ha};const o=Math.round(1024*.1),a=Math.round(i*.09),l=1024-o*2,c=i-a*2;let h=n.map(L=>String(L??"")).join(`
`);const u=460;Array.from(h).length>u&&(h=Array.from(h).slice(0,u).join("")+"…");const d=L=>{r.font=`400 ${L}px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`;const U=[];for(const B of h.split(`
`)){const V=Array.from(B);let F="",H=0;for(const Y of V){const J=r.measureText(Y).width;H+J>l&&F&&(U.push(F),F="",H=0),F+=Y,H+=J}U.push(F)}return U};let f=64,m=d(f);for(;f>34&&m.length*f*1.7>c;)f-=2,m=d(f);const _=Math.max(1,Math.floor(c/(f*1.7)));m.length>_&&(m=m.slice(0,_),m[_-1]=`${m[_-1].slice(0,-1)}…`),r.fillStyle="#000",r.fillRect(0,0,1024,i),r.fillStyle="#fff",r.font=`400 ${f}px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`,r.textBaseline="top";const g=f*1.7,p=m.length*g;let E=a+Math.max(0,(c-p)*.35);for(const L of m)r.fillText(L,o,E),E+=g;const M=r.getImageData(0,0,1024,i).data;let v=1024,C=0,b=i,w=0;const P=[];for(let L=0;L<i;L+=3)for(let U=0;U<1024;U+=3)M[(L*1024+U)*4]>140&&(P.push([U,L]),U<v&&(v=U),U>C&&(C=U),L<b&&(b=L),L>w&&(w=L));if(!P.length)return{pts:[],aspect:Ha};const x=Math.max(1,C-v),y=Math.max(1,w-b),S=(v+C)/2,I=(b+w)/2,T=P.map(([L,U])=>[(L-S)/x,(I-U)/y]);for(let L=T.length-1;L>0;L--){const U=Math.floor(Math.random()*(L+1));[T[L],T[U]]=[T[U],T[L]]}return{pts:T.slice(0,t),aspect:x/y,lines:m.length}}class Bf{constructor(t=[]){this.count=26e3,this.morph=0,this.target=0,this.dissolve=0,this.state="envelope",this.hold=0,this.blankText=!1;const e=this.count,i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e),o=new Float32Array(e),a=new Float32Array(e),l=(P,x)=>P+Math.random()*(x-P),c=(P,x,y)=>Math.max(x,Math.min(y,P)),h=jM(t,Math.floor(e*.46)),u=c(1.55+(h.lines||4)*.1,1.9,2.75),d=u*Ha,f=d/2,m=u/2;this.sheetH=u;const _=d*.88,g=u*.78,p=[],E=e-p.length;for(let P=0;P<e;P++){if(P<E){const x=Math.random();let y,S,I=Xe.PAPER;if(x<.085){const T=Math.floor(Math.random()*4),L=Math.random();T===0?(y=(L-.5)*d,S=m):T===1?(y=(L-.5)*d,S=-m):T===2?(y=-f,S=(L-.5)*u):(y=f,S=(L-.5)*u),I=Xe.EDGE}else if(x<.115){const T=Math.floor(Math.random()*4),L=Math.random(),U=f-.07,B=m-.07;T===0?(y=(L-.5)*U*2,S=B):T===1?(y=(L-.5)*U*2,S=-B):T===2?(y=-U,S=(L-.5)*B*2):(y=U,S=(L-.5)*B*2),I=Xe.EDGE}else if(x<.128){const T=Math.random()<.5?-1:1,L=Math.random()<.5?-1:1,U=Math.random();y=T*(f-.05)-T*U*.22,S=L*(m-.05)-0,Math.random()<.5&&(S=L*(m-.05)-L*U*.22,y=T*(f-.05)),I=Xe.GOLD}else if(x<.14)y=(Math.random()-.5)*d*.56,S=Math.random()<.5?m-.13:-m+.17,I=Xe.GOLD;else if(x<.165){const T=(Math.random()<.5?-1:1)*(f-.15),L=(Math.random()<.5?-1:1)*(m-.15),U=Math.random()*Math.PI*2,B=Math.pow(Math.random(),2)*.07;y=T+Math.cos(U)*B,S=L+Math.sin(U)*B,I=Math.random()<.5?Xe.GOLD:Xe.PINK}else if(x<.172){const T=Math.random()*Math.PI*2,L=Math.sqrt(Math.random())*.09;y=f-.19+Math.cos(T)*L,S=-m+.19+Math.sin(T)*L,I=Xe.GOLD}else if(x<.184){const T=Math.random()*Math.PI*2,L=Math.pow(Math.random(),1.5)*.075;y=Math.cos(T)*L,S=m-.075+Math.sin(T)*L,I=Xe.GOLD}else if(x<.2){const T=(Math.random()<.5?-1:1)*(f+.02),L=(Math.random()-.5)*u*.9;y=T+(Math.random()-.5)*.05,S=L+(Math.random()-.5)*.05,I=Xe.PINK}else y=(Math.random()-.5)*d*.985,S=(Math.random()-.5)*u*.985,I=Xe.PAPER;s[P*3]=y,s[P*3+1]=S,s[P*3+2]=I===Xe.PAPER?0:.02,o[P]=I}else{const x=p[P-E],y=Math.min(_/Math.max(.01,h.aspect),g),S=y*Math.max(.01,h.aspect);s[P*3]=x[0]*S+l(-.003,.003),s[P*3+1]=x[1]*y+l(-.003,.003),s[P*3+2]=.05,o[P]=Xe.INK}a[P]=Math.random()}const M=Math.max(2,d*1.28),v=M/YM,C=M/2,b=v/2;for(let P=0;P<e;P++){const x=Math.random();let y,S,I=Xe.EDGE;if(x<.38){const T=Math.floor(Math.random()*4),L=Math.random();T===0?(y=-C+L*M,S=b+l(-.01,.01)):T===1?(y=-C+L*M,S=-b+l(-.01,.01)):T===2?(y=-C+l(-.01,.01),S=-b+L*v):(y=C+l(-.01,.01),S=-b+L*v)}else if(x<.6){const T=Math.random();y=(Math.random()<.5?-1:1)*C*(1-T)+l(-.01,.01),S=b-T*b*1.05+l(-.01,.01),I=Xe.GOLD}else if(x<.9)y=(Math.random()-.5)*M*.97,S=(Math.random()-.5)*v*.97,I=Xe.PAPER;else if(x<.97){const T=Math.random()*Math.PI*2,L=Math.sqrt(Math.random())*.1;y=Math.cos(T)*L,S=-b*.12+Math.sin(T)*L,I=Xe.GOLD}else{const T=(Math.random()<.5?-1:1)*(C-.13),L=(Math.random()<.5?-1:1)*(b-.13);y=T+l(-.05,.05),S=L+l(-.05,.05),I=Xe.PINK}i[P*3]=y,i[P*3+1]=S,i[P*3+2]=0,r[P]=I}const w=new Fe;w.setAttribute("position",new re(i,3)),w.setAttribute("aSheet",new re(s,3)),w.setAttribute("aRoleEnv",new re(r,1)),w.setAttribute("aRoleSheet",new re(o,1)),w.setAttribute("aPhase",new re(a,1)),this.material=new xe({uniforms:{uMorph:{value:0},uDissolve:{value:0},uSize:{value:.017},uPixelScale:{value:1040},uTime:{value:0},uSilver:{value:new Vt("#e6efff")},uBlue:{value:new Vt("#93a9ff")},uGold:{value:new Vt("#ffd58f")},uPink:{value:new Vt("#ff9dc0")}},vertexShader:`
        attribute vec3 aSheet;
        attribute float aRoleEnv;
        attribute float aRoleSheet;
        attribute float aPhase;
        uniform float uMorph;
        uniform float uDissolve;
        uniform float uSize;
        uniform float uPixelScale;
        uniform float uTime;
        varying float vRole;
        varying float vAlpha;
        varying float vPhase;
        void main() {
          float t = clamp((uMorph - aPhase * 0.3) / 0.7, 0.0, 1.0);
          float e = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
          vec3 p = mix(position, aSheet, e);

          // 转场：先向外散开，再重新聚拢成信纸
          float arc = sin(clamp(e, 0.0, 1.0) * 3.14159265);
          vec3 dir = normalize(vec3(p.x + 0.001, p.y + 0.35, 0.28));
          p += dir * arc * 1.05;
          p.y += arc * arc * 0.4;

          // 停住时轮廓轻微飘动
          // 停住后保留一层薄薄的发散感：边框/纸面散得开，文字稳住不散
          vec2 drift = vec2(
            sin(uTime * 0.62 + aPhase * 12.0),
            cos(uTime * 0.51 + aPhase * 9.0)
          );
          float spread = mix(0.03, 0.006, smoothstep(1.2, 1.8, vRole));
          p.xy += drift * spread;

          // 散场：向上飘散
          float d = clamp((uDissolve - aPhase * 0.25) / 0.75, 0.0, 1.0);
          p += normalize(vec3(p.x, p.y + 0.6, 0.2)) * d * 2.0;
          p.y += d * d * 2.2;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          vRole = mix(aRoleEnv, aRoleSheet, smoothstep(0.45, 0.75, e));
          vPhase = aPhase;
          vAlpha = 1.0 - d;
          // 文字用更小的点，笔画才不会糊成一条；纸面和边框大一些
          float sizeRole = (vRole > 0.5 && vRole < 1.5) ? 0.5 : (vRole > 1.5 ? 1.15 : 1.0);
          gl_PointSize = uSize * sizeRole * uPixelScale / max(-mv.z, 0.1);
        }
      `,fragmentShader:`
        uniform vec3 uSilver;
        uniform vec3 uBlue;
        uniform vec3 uGold;
        uniform vec3 uPink;
        uniform float uTime;
        varying float vRole;
        varying float vAlpha;
        varying float vPhase;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float r = length(uv);
          if (r > 0.5) discard;
          float soft = smoothstep(0.5, 0.18, r);
          vec3 col;
          float a;
          if (vRole < 0.5) {
            col = mix(uBlue, uSilver, 0.3);
            a = 0.07;
          } else if (vRole < 1.5) {
            col = mix(uSilver, uBlue, 0.08);
            a = 0.92;
          } else if (vRole < 2.5) {
            col = mix(uBlue, uSilver, 0.55);
            a = 0.9;
          } else if (vRole < 3.5) {
            col = uGold;
            a = 1.0;
          } else {
            col = uPink;
            a = 1.0;
          }
          float twinkle = 0.86 + 0.14 * sin(uTime * 1.6 + vPhase * 40.0);
          gl_FragColor = vec4(col * twinkle, soft * vAlpha * a);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!0,blending:ui,toneMapped:!1}),this.mesh=new rs(w,this.material),this.mesh.frustumCulled=!1,this.mesh.position.set(0,4.25,0),this.mesh.renderOrder=10,this.textPlane=this._buildTextPlane(t,_,g),this.textPlane.position.set(0,0,.06),this.textPlane.material.opacity=0,this.mesh.add(this.textPlane)}_buildTextPlane(t,e,i){const r=Math.max(480,Math.round(1280*i/e)),o=document.createElement("canvas");o.width=1280,o.height=r;const a=o.getContext("2d"),l=Math.round(1280*.07),c=Math.round(r*.06),h=1280-l*2,u=r-c*2,d=t.map(b=>String(b??"").trimEnd()),f=d.map(b=>b.trim()).join("")==="",m=(b,w)=>{const P=new Io({map:b,transparent:!0,opacity:w,depthWrite:!1,depthTest:!1,toneMapped:!1}),x=new Ne(new Zn(e,i),P);return x.renderOrder=11,this.textMat=P,x};if(f){const b=new Uh(o);return b.colorSpace=je,this.blankText=!0,m(b,0)}const _=b=>{a.font=`400 ${Math.round(b)}px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`;const w=[];for(const P of d){if(!P){w.push("");continue}let x="",y=0;for(const S of Array.from(P)){const I=a.measureText(S).width;y+I>h&&x&&(w.push(x),x="",y=0),x+=S,y+=I}x&&w.push(x)}return w};let g=72,p=_(g);const E=1.7;for(;g>24&&p.length*g*E>u;)g-=2,p=_(g);a.clearRect(0,0,1280,r),a.font=`400 ${Math.round(g)}px "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`,a.textBaseline="top",a.fillStyle="#eef3ff",a.shadowColor="rgba(170, 195, 255, 0.5)",a.shadowBlur=g*.16;const M=g*E;let v=c;for(const b of p){if(v+M>c+u+M*.2)break;b&&a.fillText(b,l,v),v+=M}const C=new Uh(o);return C.colorSpace=je,C.generateMipmaps=!1,C.minFilter=Ae,C.magFilter=Ae,C.anisotropy=8,m(C,0)}setPixelScale(t){t>1&&(this.material.uniforms.uPixelScale.value=t)}update(t,e){if(this.material.uniforms.uTime.value=e,this.hold>0){this.hold=Math.max(0,this.hold-t),this.material.uniforms.uMorph.value=this.morph;return}if(this.morph+=(this.target-this.morph)*(1-Math.exp(-t*1.45)),this.material.uniforms.uMorph.value=this.morph,this.textMat){const i=Math.max(0,Math.min(1,(this.morph-.72)/.28));this.textMat.opacity=this.blankText?0:i*(1-this.dissolve)}this.state==="dissolve"&&(this.dissolve=Math.min(1,this.dissolve+t/1.15),this.material.uniforms.uDissolve.value=this.dissolve)}open(){return this.state!=="envelope"?!1:(this.state="sheet",this.hold=.7,this.target=1,!0)}dissolveAway(){this.state="dissolve"}get finished(){return this.state==="dissolve"&&this.dissolve>=1}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}}const zh="landscape-rotated";function Lr(){const n=globalThis.document;return(n==null?void 0:n.fullscreenElement)||(n==null?void 0:n.webkitFullscreenElement)||null}function p0(){const n=globalThis.document,t=n==null?void 0:n.documentElement;return!t||n.fullscreenEnabled===!1&&n.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function m0(){if(Lr())return!0;if(!p0())return!1;const n=globalThis.document.documentElement;try{return await(typeof n.requestFullscreen=="function"?n.requestFullscreen():n.webkitRequestFullscreen()),!0}catch{return!1}}async function g0(){if(!Lr())return!0;const n=globalThis.document;try{const t=n.exitFullscreen||n.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(n),!0)}catch{return!1}}function $M(n,t,e,i=()=>{}){if(!e)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,E=o==="intro",M=u.contains(zh)!==p;u.toggle(zh,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),n.hidden=!a||l&&!E||!r&&(!o||!s.matches),n.classList.toggle("landscape-toggle-intro",E),t.hidden=!r&&!s.matches,n.textContent=t.textContent=r?"退出横屏":"横屏",M&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(h),o=null),d(),i())},m=()=>{a&&(l=!l,d(),l&&i())},_=()=>{var p,E,M;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)m0().then(v=>{var C,b,w,P,x;if(!(!v||!r)){c=!0;try{(x=(P=(w=(b=(C=globalThis.screen)==null?void 0:C.orientation)==null?void 0:b.lock)==null?void 0:w.call(b,"landscape"))==null?void 0:P.catch)==null||x.call(P,()=>{})}catch{}}});else{try{(M=(E=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:E.unlock)==null||M.call(E)}catch{}(c||Lr())&&(c=!1,g0())}},g=()=>{Lr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g)),n.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:m}}function Gh(){return document.body.classList.contains(zh)}function kf(n,t,e){const i=n.getBoundingClientRect();return Gh()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}const Un=(n,t,e)=>Math.max(t,Math.min(e,n)),Of=3.46,zf={HEART:0,RING:1,SPIRAL:2,PHOTO:3},KM={PHOTO:[.92,.95,1],HEART:[1,.42,.62],RING:[.82,.88,1],SPIRAL:[.66,.83,1]},uc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ZM=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,JM=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,QM=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
uniform float u_dither;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  // 提一点饱和度，让星河更“艳”
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(vec3(luma), color, 1.06);
  color = pow(color, vec3(1.02));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0) * u_dither;
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class tS{constructor(t,e={}){this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="starryBlue",this.targetTheme=Is[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new N(...s)),starBody:new N(...this.targetTheme.starBody),starCore:new N(...this.targetTheme.starCore),skyBase:new N(...this.targetTheme.skyBase),skyGlow:new N(...this.targetTheme.skyGlow),floorHaze:new N(...this.targetTheme.floorHaze),ribbonColor:new N(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Ht,this._reticlePos=new Ht(.5,.5),this._reticleVisible=!1,this.scatterFactor=0,this.formId="TREE",this.formFrom=0,this.formTo=0,this.formAmount=0,this.formBlend=1,this.formSpin=0,this.formTint=new N(1,.42,.62),this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introHeld=!1,typeof location<"u"&&new URLSearchParams(location.search).get("intro")==="0"&&(this.introProgress=1,this.introCompleted=!0,queueMicrotask(()=>{var s;document.body.classList.remove("intro-pending"),(s=this.onIntroReveal)==null||s.call(this)})),this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new N,this._crownVec=new N(0,9.93,0),this._raycaster=new c0,this._ndc=new Ht,this._hitPlane=new es,this._hitPoint=new N,this._camDir=new N,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new eM({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Ui,this.renderer.outputColorSpace=je,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1];let e="";try{const i=t.getExtension("WEBGL_debug_renderer_info");e=i?String(t.getParameter(i.UNMASKED_RENDERER_WEBGL)||""):""}catch{e=""}this.gpuName=e,this.softwareGL=/swiftshader|software|llvmpipe|basic render/i.test(e),this.softwareGL&&console.warn("[WebGL] 软件渲染：",e)}_initScene(){this.scene=new za,this.photoScene=new za,this.camera=new Sn(47,1,.1,180),this.treeParticles=new _M(this.targetTheme),this.ribbonMesh=new xM(this.targetTheme),this.sparkBurst=new EM,this.starRain=(()=>{try{return localStorage.getItem("gx-star-rain")!=="off"}catch{return!0}})(),this.shootingStars=[1.5,4,6.5].map(t=>new TM(t)),this.photoWall=new CM(this.renderer),this.photoFireworks=new qM((t,e,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,e)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new za,this.postCamera=new i0(-1,1,1,-1,0,1),this.extractMat=new xe({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:uc,fragmentShader:ZM,depthTest:!1,depthWrite:!1}),this.blurMat=new xe({uniforms:{u_tex:{value:null},u_step:{value:new Ht(.002,0)}},vertexShader:uc,fragmentShader:JM,depthTest:!1,depthWrite:!1}),this.compositeMat=new xe({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.56},u_exposure:{value:.94},u_aspect:{value:1},u_skyBase:{value:new N(...this.targetTheme.skyBase)},u_skyGlow:{value:new N(...this.targetTheme.skyGlow)},u_floorHaze:{value:new N(...this.targetTheme.floorHaze)},u_time:{value:0},u_dither:{value:new URLSearchParams(location.search).get("nodither")==="1"?0:1}},vertexShader:uc,fragmentShader:QM,depthTest:!1,depthWrite:!1}),this.quadMesh=new Ne(new Zn(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i){return new cs(t,e,{type:i?Wr:fi,minFilter:Ae,magFilter:Ae,wrapS:Li,wrapT:Li,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,e){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const e=Ma[t]||Ma.medium;this.quality=e.id;const i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setStarRain(t){this.starRain=!!t;for(const e of this.shootingStars)e.mesh.visible=this.starRain;try{localStorage.setItem("gx-star-rain",this.starRain?"on":"off")}catch{}}setTheme(t){Is[t]&&(this.themeId=t,this.targetTheme=Is[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}_resetCameraSoft(){this.letterActive||this.introProgress<.98||(this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance())}async applyPhotoForm(t,e=!1){this._stopPhotoAnimation();const i=await this._samplePhoto(t,14e3,e);return i.length?(this.treeParticles.setPhotoTarget(i,4.7,4.6),this.setForm("PHOTO"),(e||this._looksAnimated(t))&&this._startPhotoAnimation(t,e),!0):!1}_looksAnimated(t){return typeof t=="string"&&/^data:image\/gif/i.test(t)}_stopPhotoAnimation(){this._photoTimer&&(clearInterval(this._photoTimer),this._photoTimer=null),this._photoMedia=null}async _startPhotoAnimation(t,e){let i;e?(i=document.createElement("video"),i.muted=!0,i.loop=!0,i.playsInline=!0,i.src=t,await i.play().catch(()=>{})):(i=new Image,i.src=t),this._photoMedia=i,this._photoTimer=setInterval(async()=>{if(this.formId!=="PHOTO"){this._stopPhotoAnimation();return}const s=await this._sampleFromMedia(i,12e3);s.length&&this.treeParticles.setPhotoTarget(s,4.7,4.6)},150)}_sampleFromMedia(t,e){return new Promise(i=>{const r=t.videoWidth||t.naturalWidth||t.width||1,o=t.videoHeight||t.naturalHeight||t.height||1,a=Math.max(1,Math.round(132*o/r)),l=document.createElement("canvas");l.width=132,l.height=a;const c=l.getContext("2d",{willReadFrequently:!0});if(!c)return i([]);try{c.drawImage(t,0,0,132,a)}catch{return i([])}const h=c.getImageData(0,0,132,a).data,u=[];for(let d=0;d<a;d++)for(let f=0;f<132;f++){const m=(d*132+f)*4;if(h[m+3]<40)continue;(h[m]*.299+h[m+1]*.587+h[m+2]*.114)/255>.045&&u.push([(f/132-.5)*2,(.5-d/a)*(a/132)*2])}if(!u.length)return i([]);for(let d=u.length-1;d>0;d--){const f=Math.floor(Math.random()*(d+1));[u[d],u[f]]=[u[f],u[d]]}i(u.slice(0,e))})}_samplePhoto(t,e,i=!1){return new Promise(s=>{if(i){const o=document.createElement("video");o.muted=!0,o.playsInline=!0,o.src=t,o.addEventListener("loadeddata",async()=>{await o.play().catch(()=>{}),this._sampleFromMedia(o,e).then(s)},{once:!0}),o.addEventListener("error",()=>s([]),{once:!0});return}const r=new Image;r.crossOrigin="anonymous",r.onload=()=>{const a=Math.max(1,Math.round(168*r.height/r.width)),l=document.createElement("canvas");l.width=168,l.height=a;const c=l.getContext("2d",{willReadFrequently:!0});if(!c)return s([]);c.drawImage(r,0,0,168,a);const h=c.getImageData(0,0,168,a).data,u=[];for(let d=0;d<a;d+=1)for(let f=0;f<168;f+=1){const m=(d*168+f)*4,_=(h[m]*.299+h[m+1]*.587+h[m+2]*.114)/255;_>.0454&&u.push([(f/168-.5)*2,(.5-d/a)*(a/168)*2,_])}if(!u.length)return s([]);for(let d=u.length-1;d>0;d--){const f=Math.floor(Math.random()*(d+1));[u[d],u[f]]=[u[f],u[d]]}s(u.slice(0,e))},r.onerror=()=>s([]),r.src=t})}setForm(t="TREE"){var s;const e=zf[t],i=e===void 0?-1:e;if(this.mode!=="TREE"&&this.setMode("TREE"),!(i===-1&&this.formId==="TREE")&&!(i!==-1&&zf[this.formId]===i)){if(this._resetCameraSoft(),this.formId=i===-1?"TREE":t,this.formFrom=this.formTo,this.formTo=i===-1?this.formFrom:i,this.formBlend=i===-1?1:0,i!==-1){const r=KM[t];this.formTint.set(r[0],r[1],r[2])}(s=this.onFormChange)==null||s.call(this,this.formId),this._emitStatus()}}setMode(t){var e;this._resetCameraSoft(),this.formId="TREE",this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),(e=this.onFormChange)==null||e.call(this,this.formId),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Of;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,e){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Ls.smoothstep(i,3,Of):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,this.formAmount,Un(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,e,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,22)}focusPhoto(t,e=!1){if(!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(r=>r.id===t))return!1;this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode);const i=this.photoWall.items.find(r=>r.id===t);return(this.photoWall.videoEls.has(t)||(i==null?void 0:i.kind)==="video"||/\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test((i==null?void 0:i.url)||(i==null?void 0:i.dataUrl)||"")||String((i==null?void 0:i.mime)||"").startsWith("video/"))&&setTimeout(()=>this.photoWall.setVideoSound(t,!0),80),this.focusedPhotoId=t,this.photoWall.setItemResolution(this.photoWall.items.find(r=>r.id===t),2048),this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;this.focusedPhotoId&&(this.photoWall.setVideoSound(this.focusedPhotoId,!1),this.photoWall.setItemResolution(this.photoWall.items.find(i=>i.id===this.focusedPhotoId),1280));const e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}rebuildLetter(t){if(!this.letter)return;const e=this.letter.state==="sheet"||this.letter.morph>.5;this.scene.remove(this.letter.mesh),this.letter.dispose(),this.letter=new Bf(t),this.scene.add(this.letter.mesh),e&&(this.letter.state="sheet",this.letter.target=1,this.letter.morph=1,this.letter.material.uniforms.uMorph.value=1)}enableLetter(t){return this.letter=new Bf(t),this.scene.add(this.letter.mesh),this.letterActive=!0,this.targetDistance=Math.min(6.2,Math.max(3.3,(this.letter.sheetH||2)*1.55)),this.targetPitch=0,this.targetYaw=-Math.PI/2,this.distance=this.targetDistance,this.pitch=0,this.yaw=this.targetYaw,this.letter}openLetter(){var t;return((t=this.letter)==null?void 0:t.open())??!1}startFromLetter(){this.letter&&this.letter.dissolveAway(),this.letterActive=!1,document.body.classList.remove("letter-open"),this.targetDistance=this._defaultDistance(),this.targetPitch=.18,this.startIntro()}holdIntro(){this.introHeld=!0,this.introElapsed=0,this.introProgress=0,this.introCompleted=!1,this.introUiRevealed=!1,this.introStarBurstDone=!1,document.body.classList.add("intro-pending")}startIntro(){var t;this.introHeld=!1,this.introElapsed=0,this.introProgress=0,this.introCompleted=!1,this.introUiRevealed=!1,this.introStarBurstDone=!1,document.body.classList.add("intro-pending"),(t=this.onIntroStart)==null||t.call(this)}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,e){const[i,s]=kf(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(Un(t,-.95,.95),Un(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=Un(this._hitPoint.x,-8,8),this._hitPoint.y=Un(this._hitPoint.y,.3,10.6),this._hitPoint.z=Un(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){const i=!!(t&&t.detected),s=i&&this.mode==="SCATTER"&&this.photoWall.shouldRender(),r=this._handAim,o=this._reticlePos;if(i){if(!this._reticleVisible)r.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const a=t.pointerX-r.x,l=t.pointerY-r.y,c=Math.hypot(a*this.canvas.clientWidth,l*this.canvas.clientHeight);if(c>2.5){const h=26+12*Un((c-8)/48,0,1),u=(1-Math.exp(-e*h))*(1-2.5/c);r.x+=a*u,r.y+=l*u}}if(this.hoveredPhotoId=s?this.resolveHandPhotoAtNDC(r.x*2-1,1-r.y*2):null,o.copy(r),this.hoveredPhotoId){const a=this.photoWall.items.find(l=>l.id===this.hoveredPhotoId);if(a){a.cardGroup.getWorldPosition(this._tmpVec),this._tmpVec.project(this.camera);const l=(this._tmpVec.x+1)*.5,c=1-(this._tmpVec.y+1)*.5,h=1-Math.exp(-e*22);o.x+=(l-o.x)*h,o.y+=(c-o.y)*h}}this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:o.x,y:o.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!i){this._handDetected=!1,this._handRoll=null,this._handSpin=0;return}if(this._handDetected=!0,typeof t.spin=="number"&&this.mode!=="FOCUS"&&!t.pinching?(this._handSpin=(this._handSpin||0)+(t.spin-(this._handSpin||0))*(1-Math.exp(-e*9)),this.targetYaw-=this._handSpin*e):this._handSpin=(this._handSpin||0)*(1-Math.exp(-e*9)),t.pinching&&this.mode!=="FOCUS"&&this.mode==="SCATTER"&&this.photoWall.shouldRender()){const a=this._handAim,l=this.hoveredPhotoId||this.photoWall.pickNearestToScreenPoint(this.camera,a.x*2-1,1-a.y*2,null);l&&this.focusPhoto(l,!0)}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const a=33.5-t.zoomFactor*17.5,l=1-Math.exp(-e*4.5);this.targetDistance=Un(this.targetDistance+(a-this.targetDistance)*l,12,36)}}captureTreePosterFrame(){const t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&e){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=e.rect,c=Gh(),[h,u]=kf(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${f}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const m=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,m,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?Un((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*e*s,o+l*i,l*e*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const e=!!t;this.gesturePerformanceMode!==e&&(this.gesturePerformanceMode=e,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=Ma[this.quality]||Ma.medium;let s=this.mobile?Math.min(window.devicePixelRatio||1,Math.min(1.2,i.maxDpr)):1,r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1920));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(e*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!e&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Gh();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=Un(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=Un(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!this.letterActive&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=Un(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=e=>{var f;if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.letter&&(this.letter.setPixelScale(this.renderH*.5/Math.tan(47*Math.PI/360)),this.letter.mesh.quaternion.copy(this.camera.quaternion),this.letter.update(i,this.elapsed)),!this.introHeld&&this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const m=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*m}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:8));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.formId==="TREE"?0:1;this.formAmount+=(o-this.formAmount)*(1-Math.exp(-i*3.2)),this.formAmount>.002&&(this.formBlend+=(1-this.formBlend)*(1-Math.exp(-i*3.6)));const a=this.formId==="HEART";this.formSpin=(this.formSpin||0)+(a?i*.9:0),this.treeParticles.setFormState(this.formAmount,this.formFrom,this.formTo,this.formBlend,this.formTint,this.yaw-Math.PI/2,this.formSpin||0);const l=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,l);const c=l&&!this.fireworkCountdown;this.photoFireworks.update(i,c,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const h=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed;const u=window.__musicEnergy||0;if(this.compositeMat.uniforms.u_bloomStrength.value=.56+u*.3,this._updateTree(i,h),this.sparkBurst.update(i,h),this.starRain)for(const m of this.shootingStars)m.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const d=e-this.fpsWindowStart;if(d>=500){if(this.currentFps=Math.round(this.fpsFrames*1e3/d),this.fpsFrames=0,this.fpsWindowStart=e,this.autoQualityCooldown=Math.max(0,(this.autoQualityCooldown||0)-.5),this.fpsLowStreak=this.currentFps&&this.currentFps<40?(this.fpsLowStreak||0)+1:0,this.fpsLowStreak>=3&&!this.autoQualityCooldown){const m=["high","medium","low"],_=m.indexOf(this.quality);_>=0&&_<m.length-1&&(this.setQuality(m[_+1]),this.autoQualityCooldown=12,this.fpsLowStreak=0,(f=this.onQualityAutoChange)==null||f.call(this,m[_+1]))}this._emitStatus()}};this.rafId=requestAnimationFrame(t)}dispose(){var t,e,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(e=this.bloomA)==null||e.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Ir=typeof self<"u"?self:{};function _0(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=Ir,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Ms(){throw Error("Invalid UTF8")}function Gf(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let wa,dc;const eS=typeof TextDecoder<"u";let nS;const iS=typeof TextEncoder<"u";function v0(n){if(iS)n=(nS||(nS=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function y0(n){Ir.setTimeout((()=>{throw n}),0)}var Hh,sS=_0(610401301,!1),Hf=_0(748402147,!0);function Vf(){var n=Ir.navigator;return n&&(n=n.userAgent)?n:""}const Wf=Ir.navigator;function hl(n){return hl[" "](n),n}Hh=Wf&&Wf.userAgentData||null,hl[" "]=function(){};const x0={};let So=null;function rS(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=So[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}M0();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function M0(){if(!So){So={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));x0[e]=i;for(let s=0;s<i.length;s++){const r=i[s];So[r]===void 0&&(So[r]=s)}}}}var oS=typeof Uint8Array<"u",S0=!(!(sS&&Hh&&Hh.brands.length>0)&&(Vf().indexOf("Trident")!=-1||Vf().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Xf=/[-_.]/g,aS={"-":"+",_:"/",".":"="};function lS(n){return aS[n]||""}function E0(n){if(!S0)return rS(n);n=Xf.test(n)?n.replace(Xf,lS):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function wu(n){return oS&&n!=null&&n instanceof Uint8Array}var Dr={};function zs(){return cS||(cS=new di(null,Dr))}function Tu(n){b0(Dr);var t=n.g;return(t=t==null||wu(t)?t:typeof t=="string"?E0(t):null)==null?t:n.g=t}var di=class{h(){return new Uint8Array(Tu(this)||0)}constructor(n,t){if(b0(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let cS,hS;function b0(n){if(n!==Dr)throw Error("illegal external caller")}function w0(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function Vh(n){return w0(n=Error(n),"warning"),n}function Fr(n,t){if(n!=null){var e=hS??(hS={}),i=e[n]||0;i>=t||(e[n]=i+1,w0(n=Error(),"incident"),y0(n))}}function $r(){return typeof BigInt=="function"}var Kr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function mi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var uS=mi("jas",void 0,!0),qf=mi(void 0,"0di"),mo=mi(void 0,"1oa"),wn=mi(void 0,Symbol()),dS=mi(void 0,"0ub"),fS=mi(void 0,"0ubs"),Wh=mi(void 0,"0ubsb"),pS=mi(void 0,"0actk"),Ur=mi("m_m","Pa",!0),Yf=mi();const T0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},A0=Object.defineProperties,St=Kr?uS:"Ga";var Vs;const jf=[];function Ho(n,t){Kr||St in n||A0(n,T0),n[St]|=t}function Ve(n,t){Kr||St in n||A0(n,T0),n[St]=t}function Vo(n){return Ho(n,34),n}function Fo(n){return Ho(n,8192),n}Ve(jf,7),Vs=Object.freeze(jf);var Nr={};function An(n,t){return t===void 0?n.h!==Gs&&!!(2&(0|n.v[St])):!!(2&t)&&n.h!==Gs}const Gs={};function Au(n,t){if(n!=null){if(typeof n=="string")n=n?new di(n,Dr):zs();else if(n.constructor!==di)if(wu(n))n=n.length?new di(new Uint8Array(n),Dr):zs();else{if(!t)throw Error();n=void 0}}return n}class $f{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var mS=Object.freeze({});function C0(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var P0={};function Zr(n){return 128&n?P0:void 0}function ul(n){return n.Na=!0,n}var gS=ul((n=>typeof n=="number")),Kf=ul((n=>typeof n=="string")),_S=ul((n=>typeof n=="boolean")),dl=typeof Ir.BigInt=="function"&&typeof Ir.BigInt(0)=="bigint";function Tn(n){var t=n;if(Kf(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(gS(t)&&!Number.isSafeInteger(t))throw Error(String(t));return dl?BigInt(n):n=_S(n)?n?"1":"0":Kf(n)?n.trim()||"0":String(n)}var Xh=ul((n=>dl?n>=yS&&n<=MS:n[0]==="-"?Zf(n,vS):Zf(n,xS)));const vS=Number.MIN_SAFE_INTEGER.toString(),yS=dl?BigInt(Number.MIN_SAFE_INTEGER):void 0,xS=Number.MAX_SAFE_INTEGER.toString(),MS=dl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function Zf(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const SS=typeof Uint8Array.prototype.slice=="function";let ES,ye=0,Ie=0;function Jf(n){const t=n>>>0;ye=t,Ie=(n-t)/4294967296>>>0}function Br(n){if(n<0){Jf(-n);const[t,e]=Ru(ye,Ie);ye=t>>>0,Ie=e>>>0}else Jf(n)}function Cu(n){const t=ES||(ES=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),Ie=0,ye=t.getUint32(0,!0)}function R0(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Uo(n,t)}function bS(n,t){return Tn($r()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Uo(n,t))}function L0(n,t){return $r()?Tn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Tn(Pu(n,t))}function Uo(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else $r()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+Qf(e)+Qf(n));return e}function Qf(n){return n=String(n),"0000000".slice(n.length)+n}function Pu(n,t){if(2147483648&t)if($r())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Ru(n,t);n="-"+Uo(e,i)}else n=Uo(n,t);return n}function fl(n){if(n.length<16)Br(Number(n));else if($r())n=BigInt(n),ye=Number(n&BigInt(4294967295))>>>0,Ie=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Ie=ye=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Ie*=1e6,ye=1e6*ye+r,ye>=4294967296&&(Ie+=Math.trunc(ye/4294967296),Ie>>>=0,ye>>>=0)}if(t){const[i,s]=Ru(ye,Ie);ye=i,Ie=s}}}function Ru(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function Jn(n){return Array.prototype.slice.call(n)}const Wo=typeof BigInt=="function"?BigInt.asIntN:void 0,wS=typeof BigInt=="function"?BigInt.asUintN:void 0,Hs=Number.isSafeInteger,pl=Number.isFinite,kr=Math.trunc,TS=Tn(0);function Eo(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function hi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function No(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function I0(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const AS=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Xo(n){switch(typeof n){case"bigint":return!0;case"number":return pl(n);case"string":return AS.test(n);default:return!1}}function Jr(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return pl(n)?0|n:void 0}function D0(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return pl(n)?n>>>0:void 0}function F0(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(fl(n),Pu(ye,Ie))}function Lu(n){if(n=kr(n),!Hs(n)){Br(n);var t=ye,e=Ie;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=R0(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function U0(n){var t=kr(Number(n));return Hs(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),F0(n))}function N0(n){var t=kr(Number(n));return Hs(t)?Tn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),$r()?Tn(Wo(64,BigInt(n))):Tn(F0(n)))}function B0(n){return Hs(n)?n=Tn(Lu(n)):(n=kr(n),Hs(n)?n=String(n):(Br(n),n=Pu(ye,Ie)),n=Tn(n)),n}function Za(n){const t=typeof n;return n==null?n:t==="bigint"?Tn(Wo(64,n)):Xo(n)?t==="string"?N0(n):B0(n):void 0}function k0(n){if(typeof n!="string")throw Error();return n}function qo(n){if(n!=null&&typeof n!="string")throw Error();return n}function $e(n){return n==null||typeof n=="string"?n:void 0}function Iu(n,t,e,i){return n!=null&&n[Ur]===Nr?n:Array.isArray(n)?((i=(e=0|n[St])|32&i|2&i)!==e&&Ve(n,i),new t(n)):(e?2&i?((n=t[qf])||(Vo((n=new t).v),n=t[qf]=n),t=n):t=new t:t=void 0,t)}function CS(n,t,e){if(t)t:{if(!Xo(t=n))throw Vh("int64");switch(typeof t){case"string":t=N0(t);break t;case"bigint":t=Tn(Wo(64,t));break t;default:t=B0(t)}}else t=Za(n);return(n=t)==null?e?TS:void 0:n}const PS={};let RS=(function(){try{return hl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class fc{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const LS=RS?(Object.setPrototypeOf(fc.prototype,Map.prototype),Object.defineProperties(fc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),fc):class extends Map{constructor(){super()}};function tp(n){return n}function pc(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var ki=class extends LS{constructor(n,t,e=tp,i=tp){super(),this.J=0|n[St],this.K=t,this.S=e,this.fa=this.K?IS:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Fo(Array.from(super.entries(),n))}clear(){pc(this),super.clear()}delete(n){return pc(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new $f(n,DS,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new $f(n,ki.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return pc(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function IS(n,t,e,i,s,r){return n=Iu(n,i,e,r),s&&(n=Fu(n)),n}function DS(n){return[n,this.get(n)]}let FS;function ep(){return FS||(FS=new ki(Vo([]),void 0,void 0,void 0,PS))}function ml(n){return wn?n[wn]:void 0}function Ja(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}ki.prototype.toJSON=void 0;var qh=class{};const US={Ka:!0};function NS(n,t){t<100||Fr(fS,1)}function gl(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=wn;!s&&Kr&&o&&(r=n[o])&&Ja(r,NS),o=[];var a=n.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const m=d-u;(t??(t={}))[m]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=e(a,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<r?o[m]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&wn&&(n=ml(n))&&n instanceof qh&&(o[wn]=(function(f){const m=new qh;return Ja(f,((_,g,p)=>{m[g]=Jn(p)})),m.da=f.da,m})(n)),o}function BS(n){return n[0]=Bo(n[0]),n[1]=Bo(n[1]),n}function Bo(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Xh(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[St];return n.length===0&&1&t?void 0:gl(n,t,Bo)}if(n!=null&&n[Ur]===Nr)return O0(n);if(n instanceof di){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(S0){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),M0(),e=x0[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof ki?n=n.size!==0?n.V(BS):void 0:void 0}return n}let kS,OS;function O0(n){return gl(n=n.v,0|n[St],Bo)}function Fs(n,t){return z0(n,t[0],t[1])}function z0(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[St],Hf&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Hf)throw Error("carr");Fr(pS,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Ve(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Ve(n,64|s|i),n}function zS(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[St];return n.length===0&&1&e?void 0:np(n,e,t)}if(n!=null&&n[Ur]===Nr)return ip(n);if(n instanceof ki){if(2&(t=n.J))return n;if(!n.size)return;if(e=Vo(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ur]===Nr?ip(s):Array.isArray(s)?np(s,0|s[St],!!(32&t)):void 0,i[1]=s}return e}return n instanceof di?n:void 0}function np(n,t,e){return 2&t||(!e||4096&t||16&t?n=Qr(n,t,!1,e&&!(16&t)):(Ho(n,34),4&t&&Object.freeze(n))),n}function Du(n,t,e){return n=new n.constructor(t),e&&(n.h=Gs),n.m=Gs,n}function ip(n){const t=n.v,e=0|t[St];return An(n,e)?n:Uu(n,t,e)?Du(n,t):Qr(t,e)}function Qr(n,t,e,i){return i??(i=!!(34&t)),n=gl(n,t,zS,i),i=32,e&&(i|=2),Ve(n,t=16769217&t|i),n}function Fu(n){const t=n.v,e=0|t[St];return An(n,e)?Uu(n,t,e)?Du(n,t,!0):new n.constructor(Qr(t,e,!1)):n}function to(n){if(n.h!==Gs)return!1;var t=n.v;return Ho(t=Qr(t,0|t[St]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function eo(n){if(!to(n)&&An(n,0|n.v[St]))throw Error()}function Ws(n,t){t===void 0&&(t=0|n[St]),32&t&&!(4096&t)&&Ve(n,4096|t)}function Uu(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(Ve(t,2|e),n.h=Gs,!0)}const G0=Tn(0),Ki={};function Me(n,t,e,i,s){if((t=Oi(n.v,t,e,s))!==null||i&&n.m!==Gs)return t}function Oi(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function le(n,t,e,i){eo(n),Oe(n=n.v,0|n[St],t,e,i)}function Oe(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[St]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Ps(){return mS===void 0?2:4}function Rs(n,t,e,i,s){let r=n.v,o=0|r[St];i=An(n,o)?1:i,s=!!s||i===3,i===2&&to(n)&&(r=n.v,o=0|r[St]);let a=(n=Nu(r,t))===Vs?7:0|n[St],l=Bu(a,o);var c=!(4&l);if(c){4&l&&(n=Jn(n),a=0,l=Ns(l,o),o=Oe(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(Ve(n,l),2&l&&Object.freeze(n)),H0(n,l,r,o,t,i,c,s)}function H0(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Us(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Ve(n,t),Object.freeze(n)):(r===2&&Us(t)&&(n=Jn(n),l=0,t=Ns(t,i),i=Oe(e,i,s,n)),Us(t)||(a||(t|=16),t!==l&&Ve(n,t))),2&t||!(4096&t||16&t)||Ws(e,i),n}function Nu(n,t,e){return n=Oi(n,t,e),Array.isArray(n)?n:Vs}function Bu(n,t){return 2&t&&(n|=2),1|n}function Us(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function V0(n){return Au(n,!0)}function W0(n){n=Jn(n);for(let t=0;t<n.length;t++){const e=n[t]=Jn(n[t]);Array.isArray(e[1])&&(e[1]=Vo(e[1]))}return Fo(n)}function ns(n,t,e,i){eo(n),Oe(n=n.v,0|n[St],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function no(n,t,e){if(2&t)throw Error();const i=Zr(t);let s=Nu(n,e,i),r=s===Vs?7:0|s[St],o=Bu(r,t);return(2&o||Us(o)||16&o)&&(o===r||Us(o)||Ve(s,o),s=Jn(s),r=0,o=Ns(o,t),Oe(n,t,e,s,i)),o&=-13,o!==r&&Ve(s,o),s}function mc(n,t){var e=Ug;return Ou(ku(n=n.v),n,void 0,e)===t?t:-1}function ku(n){if(Kr)return n[mo]??(n[mo]=new Map);if(mo in n)return n[mo];const t=new Map;return Object.defineProperty(n,mo,{value:t}),t}function X0(n,t,e,i,s){const r=ku(n),o=Ou(r,n,t,e,s);return o!==i&&(o&&(t=Oe(n,t,o,void 0,s)),r.set(e,i)),t}function Ou(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Oi(t,a,s)!=null&&(r!==0&&(e=Oe(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function zu(n,t,e){let i=0|n[St];const s=Zr(i),r=Oi(n,e,s);let o;if(r!=null&&r[Ur]===Nr){if(!An(r))return to(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[St];2&a&&(o=Qr(o,a))}return o=Fs(o,t),o!==r&&Oe(n,i,e,o,s),o}function q0(n,t,e,i,s){let r=!1;if((i=Oi(n,i,s,(o=>{const a=Iu(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!An(i)&&Ws(n,t),i}function te(n,t,e,i){let s=n.v,r=0|s[St];if((t=q0(s,r,t,e,i))==null)return t;if(r=0|s[St],!An(n,r)){const o=Fu(t);o!==t&&(to(n)&&(s=n.v,r=0|s[St]),r=Oe(s,r,e,t=o,i),Ws(s,r))}return t}function Y0(n,t,e,i,s,r,o,a){var l=An(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&to(n)&&(e=0|(t=n.v)[St]);var c=(n=Nu(t,s))===Vs?7:0|n[St],h=Bu(c,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){const E=Iu(u[g],i,!1,d);if(E instanceof i){if(!f){const M=An(E);m&&(m=!M),_&&(_=M)}u[p++]=E}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(Ve(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Us(h)&&(n=Jn(n),h=Ns(h,e),e=Oe(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Fu(u))&&(i[c]=h);l|=8,Ve(n,h=l=i.length?4096|l:-4097&l)}return H0(n,h,t,e,s,r,a,o)}function zi(n,t,e){const i=n.v;return Y0(n,i,0|i[St],t,e,Ps(),!1,!0)}function j0(n){return n==null&&(n=void 0),n}function Rt(n,t,e,i,s){return le(n,e,i=j0(i),s),i&&!An(i)&&Ws(n.v),n}function To(n,t,e,i){t:{var s=i=j0(i);eo(n);const r=n.v;let o=0|r[St];if(s==null){const a=ku(r);if(Ou(a,r,o,e)!==t)break t;a.set(e,0)}else o=X0(r,o,e,t);Oe(r,o,t,s)}i&&!An(i)&&Ws(n.v)}function Ns(n,t){return-273&(2&t?2|n:-3&n)}function Gu(n,t,e,i){var s=i;eo(n),n=Y0(n,i=n.v,0|i[St],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Vs?7:0|n[St],(s=An(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&Ve(n,e),s||Ws(i)}function zn(n,t,e){return Jr(Me(n,t,void 0,e))}function Pe(n,t){return Me(n,t,void 0,void 0,hi)??0}function Gi(n,t,e){if(e!=null){if(typeof e!="number"||!pl(e))throw Vh("int32");e|=0}le(n,t,e)}function At(n,t,e){le(n,t,Eo(e))}function Cn(n,t,e){ns(n,t,qo(e),"")}function Qa(n,t,e){{eo(n);const o=n.v;let a=0|o[St];if(e==null)Oe(o,a,t);else{var i=n=e===Vs?7:0|e[St],s=Us(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Jn(e),i=0,n=Ns(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const l=e[s],c=k0(l);Object.is(l,c)||(r&&(e=Jn(e),i=0,n=Ns(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=Jn(e),n=Ns(n,a)),Ve(e,n)),Oe(o,a,t,e)}}}function _l(n,t,e){eo(n),Rs(n,t,$e,2,!0).push(k0(e))}var hr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function Hu(n,t){if(typeof n=="string")return new hr(E0(n),t);if(Array.isArray(n))return new hr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new hr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new hr(n,!1);if(n.constructor===di)return t=Tu(n)||new Uint8Array(0),new hr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new hr(n,!1);throw Error()}function Vu(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Bs(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function Wu(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Bs(n,e),!!(127&t)}throw Error()}function hs(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Bs(n,e),s}function pi(n){return hs(n)>>>0}function tl(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Bs(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function GS(n){return hs(n)}function Bs(n,t){if(n.g=t,t>n.l)throw Error()}function $0(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function K0(n,t){if(t==0)return zs();var e=$0(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):SS?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?zs():new di(e,Dr)}var sp=[];function Z0(n,t,e,i){if(el.length){const s=el.pop();return s.o(i),s.g.init(n,t,e,i),s}return new HS(n,t,e,i)}function J0(n){n.g.clear(),n.l=-1,n.h=-1,el.length<100&&el.push(n)}function Q0(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=pi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function Va(n){switch(n.h){case 0:n.h!=0?Va(n):Wu(n.g);break;case 1:Bs(n=n.g,n.g+8);break;case 2:if(n.h!=2)Va(n);else{var t=pi(n.g);Bs(n=n.g,n.g+t)}break;case 5:Bs(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!Q0(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}Va(n)}break;default:throw Error()}}function Yo(n,t,e){const i=n.g.l;var s=pi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function Xu(n){var t=pi(n.g),e=$0(n=n.g,t);if(n=n.h,eS){var i,s=n;(i=dc)||(i=dc=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(wa===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),wa=!0}catch{wa=!1}}throw!wa&&(dc=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Ms():(a=n[r++],o<194||(192&a)!=128?(r--,Ms()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Ms():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Ms()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Ms():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Ms()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Ms(),e.length>=8192&&(l=Gf(l,e),e.length=0)}r=Gf(l,e)}return r}function tg(n){const t=pi(n.g);return K0(n.g,t)}function vl(n,t,e){var i=pi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var HS=class{constructor(n,t,e,i){if(sp.length){const s=sp.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Hu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},el=[];function rp(n){return n?/^\d+$/.test(n)?(fl(n),new Yh(ye,Ie)):null:VS||(VS=new Yh(0,0))}var Yh=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let VS;function op(n){return n?/^-?\d+$/.test(n)?(fl(n),new jh(ye,Ie)):null:WS||(WS=new jh(0,0))}var jh=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let WS;function Er(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function io(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function yl(n,t){if(t>=0)io(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function qu(n){var t=ye;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Or(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Gn(n,t,e){io(n.g,8*t+e)}function Yu(n,t){return Gn(n,t,2),t=n.g.end(),Or(n,t),t.push(n.h),t}function ju(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function xl(n,t,e){Gn(n,t,2),io(n.g,e.length),Or(n,n.g.end()),Or(n,e)}function nl(n,t,e,i){e!=null&&(t=Yu(n,t),i(e,n),ju(n,t))}function gi(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var $u=gi(),eg=gi(),Ku=gi(),Zu=gi(),Ju=gi(),ng=gi(),XS=gi(),Ml=gi(),ig=gi(),sg=gi();function _i(n,t,e){var i=n.v;wn&&wn in i&&(i=i[wn])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var Et=class{constructor(n,t){this.v=z0(n,t,void 0,2048)}toJSON(){return O0(this)}j(){var s;var n=TE,t=this.v,e=n.g,i=wn;if(Kr&&i&&((s=t[i])==null?void 0:s[e])!=null&&Fr(dS,3),t=n.g,Yf&&wn&&Yf===void 0&&(i=(e=this.v)[wn])&&(i=i.da))try{i(e,t,US)}catch(r){y0(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[St];return Uu(this,n,t)?Du(this,n,!0):new this.constructor(Qr(n,t,!1))}};Et.prototype[Ur]=Nr,Et.prototype.toString=function(){return this.v.toString()};var so=class{constructor(n,t,e){this.g=n,this.h=t,n=$u,this.l=!!n&&e===n||!1}};function Sl(n,t){return new so(n,t,$u)}function rg(n,t,e,i,s){nl(n,e,cg(t,i),s)}const qS=Sl((function(n,t,e,i,s){return n.h===2&&(Yo(n,zu(t,i,e),s),!0)}),rg),YS=Sl((function(n,t,e,i,s){return n.h===2&&(Yo(n,zu(t,i,e),s),!0)}),rg);var El=Symbol(),bl=Symbol(),$h=Symbol(),ap=Symbol(),lp=Symbol();let og,ag;function Xs(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return kS||(kS=[0,void 0,!0]);case"number":return u>0?void 0:u===0?OS||(OS=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,og??(og=r),ag??(ag=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof so?u=r:(u=qS,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function lg(n){return Array.isArray(n)?n[0]instanceof so?n:[YS,n]:[n,void 0]}function cg(n,t){return n instanceof Et?n.v:Array.isArray(n)?Fs(n,t):void 0}function Qu(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function td(n,t,e,i,s){const r=e.g;let o,a;n[t]=(l,c,h)=>r(l,c,h,a||(a=Xs(bl,Qu,td,i).T),o||(o=ed(i)),s)}function ed(n){let t=n[$h];if(t!=null)return t;const e=Xs(bl,Qu,td,n);return t=e.ma?(i,s)=>og(i,s,e):(i,s)=>{for(;Q0(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=$S(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Va(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=K0(a.g,l);o=void 0,a=i,l&&((o=a[wn]??(a[wn]=new qh))[r]??(o[r]=[])).push(l)}}return(i=ml(i))&&(i.da=e.qa[lp]),!0},n[$h]=t,n[lp]=jS.bind(n),t}function jS(n,t,e,i){var s=this[bl];const r=this[$h],o=Fs(void 0,s.T),a=ml(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=Z0(f);try{l=!0,r(o,h)}finally{J0(h)}}else i==null||i(n,u,d)},t==null)Ja(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|n[St];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const u=Zr(h),d=(f,m)=>{if(Oi(n,f,u)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}m!=null&&(h=Oe(n,h,f,m,u)),delete a[f]};t==null?C0(o,0|o[St],((f,m)=>{d(f,m)})):d(t,Oi(o,t,u))}}}}function $S(n){const t=(n=lg(n))[0].g;if(n=n[1]){const e=ed(n),i=Xs(bl,Qu,td,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function wl(n,t,e){n[t]=e.h}function Tl(n,t,e,i){let s,r;const o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||(r=Xs(El,wl,Tl,i).T),s||(s=hg(i)))}function hg(n){let t=n[ap];if(!t){const e=Xs(El,wl,Tl,n);t=(i,s)=>ug(i,s,e),n[ap]=t}return t}function ug(n,t,e){C0(n,0|n[St],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=lg(l))[0].h;if(l=l[1]){const h=hg(l),u=Xs(El,wl,Tl,l).T;l=o.ma?ag(u,h):(d,f,m)=>c(d,f,m,u,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||Fr(Wh,3)}})),(n=ml(n))&&Ja(n,((i,s,r)=>{for(Or(t,t.g.end()),i=0;i<r.length;i++)Or(t,Tu(r[i])||new Uint8Array(0))}))}const KS=Tn(0);function ro(n,t){if(Array.isArray(t)){var e=0|t[St];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&Ve(t,n),2&n&&Object.freeze(t),t}}function en(n,t,e){return new so(n,t,e)}function oo(n,t,e){return new so(n,t,e)}function nn(n,t,e){Oe(n,0|n[St],t,e,Zr(0|n[St]))}var ZS=Sl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=Jn(n=Yo(n,Fs([void 0,void 0],i),s)),s=Zr(i=0|t[St]),2&i)throw Error();let r=Oi(t,e,s);if(r instanceof ki)(2&r.J)!=0?(r=r.V(),r.push(n),Oe(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[St];8192&o||Ve(r,o|=8192),2&o&&(r=W0(r),Oe(t,i,e,r,s)),r.push(n)}else Oe(t,i,e,Fo([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof ki)t.forEach(((r,o)=>{nl(n,e,Fs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&nl(n,e,Fs(o,i),s)}Fo(t)}}));function dg(n,t,e){(t=hi(t))!=null&&(Gn(n,e,5),n=n.g,Cu(t),qu(n))}function fg(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Wo(64,i));if(Xo(i)){if(s==="string")return U0(i);if(s==="number")return Lu(i)}})(t),t!=null&&(typeof t=="string"&&op(t),t!=null))switch(Gn(n,e,0),typeof t){case"number":n=n.g,Br(t),Er(n,ye,Ie);break;case"bigint":e=BigInt.asUintN(64,t),e=new jh(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Er(n.g,e.h,e.g);break;default:e=op(t),Er(n.g,e.h,e.g)}}function pg(n,t,e){(t=Jr(t))!=null&&t!=null&&(Gn(n,e,0),yl(n.g,t))}function mg(n,t,e){(t=I0(t))!=null&&(Gn(n,e,0),n.g.g.push(t?1:0))}function gg(n,t,e){(t=$e(t))!=null&&xl(n,e,v0(t))}function _g(n,t,e,i,s){nl(n,e,cg(t,i),s)}function vg(n,t,e){(t=t==null||typeof t=="string"||t instanceof di?t:void 0)!=null&&xl(n,e,Hu(t,!0).buffer)}function yg(n,t,e){(t=D0(t))!=null&&t!=null&&(Gn(n,e,0),io(n.g,t))}function xg(n,t,e){return(n.h===5||n.h===2)&&(t=no(t,0|t[St],e),n.h==2?vl(n,tl,t):t.push(tl(n.g)),!0)}var De=en((function(n,t,e){return n.h===5&&(nn(t,e,tl(n.g)),!0)}),dg,Ml),JS=oo(xg,(function(n,t,e){if((t=ro(hi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Gn(i,s,5),i=i.g,Cu(r),qu(i))}}),Ml),nd=oo(xg,(function(n,t,e){if((t=ro(hi,t))!=null&&t.length){Gn(n,e,2),io(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Cu(t[i]),qu(e)}}),Ml),QS=en((function(n,t,e){return n.h===5&&(nn(t,e,(n=tl(n.g))===0?void 0:n),!0)}),dg,Ml),us=en((function(n,t,e){return n.h!==0?n=!1:(nn(t,e,Vu(n.g,L0)),n=!0),n}),fg,ng),gc=en((function(n,t,e){return n.h!==0?t=!1:(nn(t,e,(n=Vu(n.g,L0))===KS?void 0:n),t=!0),t}),fg,ng),tE=en((function(n,t,e){return n.h!==0?n=!1:(nn(t,e,Vu(n.g,bS)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(wS(64,i));if(Xo(i)){if(s==="string")return s=kr(Number(i)),Hs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(fl(i),i=Uo(ye,Ie))),i;if(s==="number")return(i=kr(i))>=0&&Hs(i)||(Br(i),i=R0(ye,Ie)),i}})(t),t!=null&&(typeof t=="string"&&rp(t),t!=null))switch(Gn(n,e,0),typeof t){case"number":n=n.g,Br(t),Er(n,ye,Ie);break;case"bigint":e=BigInt.asUintN(64,t),e=new Yh(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Er(n.g,e.h,e.g);break;default:e=rp(t),Er(n.g,e.h,e.g)}}),XS),Be=en((function(n,t,e){return n.h===0&&(nn(t,e,hs(n.g)),!0)}),pg,Zu),jo=oo((function(n,t,e){return(n.h===0||n.h===2)&&(t=no(t,0|t[St],e),n.h==2?vl(n,hs,t):t.push(hs(n.g)),!0)}),(function(n,t,e){if((t=ro(Jr,t))!=null&&t.length){e=Yu(n,e);for(let i=0;i<t.length;i++)yl(n.g,t[i]);ju(n,e)}}),Zu),vr=en((function(n,t,e){return n.h===0&&(nn(t,e,(n=hs(n.g))===0?void 0:n),!0)}),pg,Zu),Se=en((function(n,t,e){return n.h===0&&(nn(t,e,Wu(n.g)),!0)}),mg,eg),ks=en((function(n,t,e){return n.h===0&&(nn(t,e,(n=Wu(n.g))===!1?void 0:n),!0)}),mg,eg),Qe=oo((function(n,t,e){return n.h===2&&(n=Xu(n),no(t,0|t[St],e).push(n),!0)}),(function(n,t,e){if((t=ro($e,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&xl(i,s,v0(r))}}),Ku),ss=en((function(n,t,e){return n.h===2&&(nn(t,e,(n=Xu(n))===""?void 0:n),!0)}),gg,Ku),ce=en((function(n,t,e){return n.h===2&&(nn(t,e,Xu(n)),!0)}),gg,Ku),Ye=(function(n,t,e=$u){return new so(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Fs(void 0,i),no(t,0|t[St],e).push(i),Yo(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)_g(n,t[r],e,i,s);1&(n=0|t[St])||Ve(t,1|n)}})),_e=Sl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[St];return X0(t,o,r,e,Zr(o)),Yo(n,t=zu(t,i,e),s),!0}),_g),Mg=en((function(n,t,e){return n.h===2&&(nn(t,e,tg(n)),!0)}),vg,ig),eE=oo((function(n,t,e){return(n.h===0||n.h===2)&&(t=no(t,0|t[St],e),n.h==2?vl(n,pi,t):t.push(pi(n.g)),!0)}),(function(n,t,e){if((t=ro(D0,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Gn(i,s,0),io(i.g,r))}}),Ju),nE=en((function(n,t,e){return n.h===0&&(nn(t,e,(n=pi(n.g))===0?void 0:n),!0)}),yg,Ju),tn=en((function(n,t,e){return n.h===0&&(nn(t,e,hs(n.g)),!0)}),(function(n,t,e){(t=Jr(t))!=null&&(t=parseInt(t,10),Gn(n,e,0),yl(n.g,t))}),sg);class iE{constructor(t,e){var i=Rn;this.g=t,this.h=e,this.m=te,this.j=Rt,this.defaultValue=void 0,this.l=i.Oa!=null?P0:void 0}register(){hl(this)}}function vi(n,t){return new iE(n,t)}function ds(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=Z0(e,void 0,void 0,r);try{const o=new n,a=o.v;ed(t)(a,e);var s=o}finally{J0(e)}}return s}}function Al(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};ug(this.v,t,Xs(El,wl,Tl,n)),Or(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var cp=class extends Et{constructor(n){super(n)}},hp=[0,ss,en((function(n,t,e){return n.h===2&&(nn(t,e,(n=tg(n))===zs()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Et){const i=t.Ra;return void(i?(t=i(t),t!=null&&xl(n,e,Hu(t,!0).buffer)):Fr(Wh,3))}if(Array.isArray(t))return void Fr(Wh,3)}vg(n,t,e)}),ig)];let _c,up=globalThis.trustedTypes;function dp(n){var t;return _c===void 0&&(_c=(function(){let e=null;if(!up)return e;try{const i=s=>s;e=up.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=_c)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function Ta(n,...t){if(t.length===0)return dp(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return dp(e)}var Sg=[0,Be,tn,Se,-1,jo,tn,-1,Se],sE=class extends Et{constructor(n){super(n)}},Eg=[0,Se,ce,Se,tn,-1,oo((function(n,t,e){return(n.h===0||n.h===2)&&(t=no(t,0|t[St],e),n.h==2?vl(n,GS,t):t.push(hs(n.g)),!0)}),(function(n,t,e){if((t=ro(Jr,t))!=null&&t.length){e=Yu(n,e);for(let i=0;i<t.length;i++)yl(n.g,t[i]);ju(n,e)}}),sg),ce,-1,[0,Se,-1],tn,Se,-1],bg=[0,3,Se,-1,2,[0,[2],Be,_e,[0,en((function(n,t,e){return n.h===0&&(nn(t,e,pi(n.g)),!0)}),yg,Ju)]],[0,tn,Se,tn,Se,tn,Se,ce,-1],[0,[3,4],ce,-1,_e,[0,Be],_e,[0,tn]],[0]],wg=[0,ce,-2],fp=class extends Et{constructor(n){super(n)}},Tg=[0],Ag=[0,Be,Se,1,Se,-4],Rn=class extends Et{constructor(n){super(n,2)}},ze={};ze[336783863]=[0,ce,Se,-1,Be,[0,[1,2,3,4,5,6,7,8,9],_e,Tg,_e,Eg,_e,wg,_e,Ag,_e,Sg,_e,[0,ce,-2],_e,[0,ce,tn],_e,bg,_e,[0,tn,-1,Se]],[0,ce],Se,[0,[1,3],[2,4],_e,[0,jo],-1,_e,[0,Qe],-1,Ye,[0,ce,-1]],ce];var pp=[0,gc,-1,ks,-3,gc,jo,ss,vr,gc,-1,ks,vr,ks,-2,ss];function ve(n,t){_l(n,3,t)}function jt(n,t){_l(n,4,t)}var pn=class extends Et{constructor(n){super(n,500)}o(n){return Rt(this,0,7,n)}},Ao=[-1,{}],mp=[0,ce,1,Ao],gp=[0,ce,Qe,Ao];function Hn(n,t){Gu(n,1,pn,t)}function be(n,t){_l(n,10,t)}function ee(n,t){_l(n,15,t)}var Ln=class extends Et{constructor(n){super(n,500)}o(n){return Rt(this,0,1001,n)}},Cg=[-500,Ye,[-500,ss,-1,Qe,-3,[-2,ze,Se],Ye,hp,vr,-1,mp,gp,Ye,[0,ss,ks],ss,pp,vr,Qe,987,Qe],4,Ye,[-500,ce,-1,[-1,{}],998,ce],Ye,[-500,ce,Qe,-1,[-2,{},Se],997,Qe,-1],vr,Ye,[-500,ce,Qe,Ao,998,Qe],Qe,vr,mp,gp,Ye,[0,ss,-1,Ao],Qe,-2,pp,ss,-1,ks,[0,ks,nE],978,Ao,Ye,hp];Ln.prototype.g=Al(Cg);var rE=ds(Ln,Cg),oE=class extends Et{constructor(n){super(n)}},Pg=class extends Et{constructor(n){super(n)}g(){return zi(this,oE,1)}},Rg=[0,Ye,[0,Be,De,ce,-1]],Cl=ds(Pg,Rg),aE=class extends Et{constructor(n){super(n)}},lE=class extends Et{constructor(n){super(n)}},vc=class extends Et{constructor(n){super(n)}l(){return te(this,aE,2)}g(){return zi(this,lE,5)}},Lg=ds(class extends Et{constructor(n){super(n)}},[0,Qe,jo,nd,[0,tn,[0,Be,-3],[0,De,-3],[0,Be,-1,[0,Ye,[0,Be,-2]]],Ye,[0,De,-1,ce,De]],ce,-1,us,Ye,[0,Be,De],Qe,us]),Ig=class extends Et{constructor(n){super(n)}},br=ds(class extends Et{constructor(n){super(n)}},[0,Ye,[0,De,-4]]),Dg=class extends Et{constructor(n){super(n)}},$o=ds(class extends Et{constructor(n){super(n)}},[0,Ye,[0,De,-4]]),cE=class extends Et{constructor(n){super(n)}},hE=[0,Be,-1,nd,tn],Fg=class extends Et{constructor(n){super(n)}};Fg.prototype.g=Al([0,De,-4,us]);var uE=class extends Et{constructor(n){super(n)}},dE=ds(class extends Et{constructor(n){super(n)}},[0,Ye,[0,1,Be,ce,Rg],us]),_p=class extends Et{constructor(n){super(n)}},fE=class extends Et{constructor(n){super(n)}na(){const n=Me(this,1,void 0,void 0,V0);return n??zs()}},pE=class extends Et{constructor(n){super(n)}},Ug=[1,2],mE=ds(class extends Et{constructor(n){super(n)}},[0,Ye,[0,Ug,_e,[0,nd],_e,[0,Mg],Be,ce],us]),id=class extends Et{constructor(n){super(n)}},Ng=[0,ce,Be,De,Qe,-1],vp=class extends Et{constructor(n){super(n)}},gE=[0,Se,-1],yp=class extends Et{constructor(n){super(n)}},Wa=[1,2,3,4,5,6],il=class extends Et{constructor(n){super(n)}g(){return Me(this,1,void 0,void 0,V0)!=null}l(){return $e(Me(this,2))!=null}},Ce=class extends Et{constructor(n){super(n)}g(){return I0(Me(this,2))??!1}},Bg=[0,Mg,ce,[0,Be,us,-1],[0,tE,us]],Ue=[0,Bg,Se,[0,Wa,_e,Ag,_e,Eg,_e,Sg,_e,Tg,_e,wg,_e,bg],tn],Pl=class extends Et{constructor(n){super(n)}},sd=[0,Ue,De,-1,Be],_E=vi(502141897,Pl);ze[502141897]=sd;var vE=ds(class extends Et{constructor(n){super(n)}},[0,[0,tn,-1,JS,eE],hE]),kg=class extends Et{constructor(n){super(n)}},Og=class extends Et{constructor(n){super(n)}},Kh=[0,Ue,De,[0,Ue],Se],yE=vi(508968150,Og);ze[508968150]=[0,Ue,sd,Kh,De,[0,[0,Bg]]],ze[508968149]=Kh;var ur=class extends Et{constructor(n){super(n)}l(){return te(this,id,2)}g(){le(this,2)}},zg=[0,Ue,Ng];ze[478825465]=zg;var xE=class extends Et{constructor(n){super(n)}},Gg=class extends Et{constructor(n){super(n)}},rd=class extends Et{constructor(n){super(n)}},od=class extends Et{constructor(n){super(n)}},Hg=class extends Et{constructor(n){super(n)}},xp=[0,Ue,[0,Ue],zg,-1],Vg=[0,Ue,De,Be],ad=[0,Ue,De],Wg=[0,Ue,Vg,ad,De],ME=vi(479097054,Hg);ze[479097054]=[0,Ue,Wg,xp],ze[463370452]=xp,ze[464864288]=Vg;var SE=vi(462713202,od);ze[462713202]=Wg,ze[474472470]=ad;var EE=class extends Et{constructor(n){super(n)}},Xg=class extends Et{constructor(n){super(n)}},qg=class extends Et{constructor(n){super(n)}},Yg=class extends Et{constructor(n){super(n)}},ld=[0,Ue,De,-1,Be],Zh=[0,Ue,De,Se];Yg.prototype.g=Al([0,Ue,ad,[0,Ue],sd,Kh,ld,Zh]);var jg=class extends Et{constructor(n){super(n)}},bE=vi(456383383,jg);ze[456383383]=[0,Ue,Ng];var $g=class extends Et{constructor(n){super(n)}},wE=vi(476348187,$g);ze[476348187]=[0,Ue,gE];var Kg=class extends Et{constructor(n){super(n)}},Mp=class extends Et{constructor(n){super(n)}},Zg=[0,tn,-1],TE=vi(458105876,class extends Et{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[St];return n=An(this,e),t=(function(i,s,r,o){var a=Mp;!o&&to(i)&&(r=0|(s=i.v)[St]);var l=Oi(s,2);if(i=!1,l==null){if(o)return ep();l=[]}else if(l.constructor===ki){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[St])):l=[];if(o){if(!l.length)return ep();i||(i=!0,Vo(l))}else i&&(i=!1,Fo(l),l=W0(l));return!i&&32&r&&Ho(l,32),r=Oe(s,r,2,o=new ki(l,a,CS,void 0)),i||Ws(s,r),o})(this,t,e,n),!n&&Mp&&(t.ra=!0),t}});ze[458105876]=[0,Zg,ZS,[!0,us,[0,ce,-1,Qe]],[0,jo,Se,tn]];var cd=class extends Et{constructor(n){super(n)}},Jg=vi(458105758,cd);ze[458105758]=[0,Ue,ce,Zg];var yc=class extends Et{constructor(n){super(n)}},Sp=[0,QS,-1,ks],AE=class extends Et{constructor(n){super(n)}},Qg=class extends Et{constructor(n){super(n)}},Jh=[1,2];Qg.prototype.g=Al([0,Jh,_e,Sp,_e,[0,Ye,Sp]]);var t1=class extends Et{constructor(n){super(n)}},CE=vi(443442058,t1);ze[443442058]=[0,Ue,ce,Be,De,Qe,-1,Se,De],ze[514774813]=ld;var e1=class extends Et{constructor(n){super(n)}},PE=vi(516587230,e1);function Qh(n,t){return t=t?t.clone():new id,n.displayNamesLocale!==void 0?le(t,1,qo(n.displayNamesLocale)):n.displayNamesLocale===void 0&&le(t,1),n.maxResults!==void 0?Gi(t,2,n.maxResults):"maxResults"in n&&le(t,2),n.scoreThreshold!==void 0?At(t,3,n.scoreThreshold):"scoreThreshold"in n&&le(t,3),n.categoryAllowlist!==void 0?Qa(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&le(t,4),n.categoryDenylist!==void 0?Qa(t,5,n.categoryDenylist):"categoryDenylist"in n&&le(t,5),t}function n1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function hd(n,t=-1,e=""){return{categories:n.map((i=>({index:zn(i,1)??0??-1,score:Pe(i,2)??0,categoryName:$e(Me(i,3))??""??"",displayName:$e(Me(i,4))??""??""}))),headIndex:t,headName:e}}function RE(n){const t={classifications:zi(n,uE,1).map((e=>{var i;return hd(((i=te(e,Pg,4))==null?void 0:i.g())??[],zn(e,2)??0,$e(Me(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(Xh(e)?e=Number(e):(e=Wo(64,e),e=Xh(e)?Number(e):String(e)),e):Xo(e)?typeof e=="number"?Lu(e):U0(e):void 0})(Me(n,2,void 0,void 0,Za))!=null&&(t.timestampMs=n1(Me(n,2,void 0,void 0,Za)??G0)),t}function i1(n){var o,a;var t=Rs(n,3,hi,Ps()),e=Rs(n,2,Jr,Ps()),i=Rs(n,1,$e,Ps()),s=Rs(n,9,$e,Ps());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:e[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=te(n,vc,4))==null?void 0:o.l())&&(r.boundingBox={originX:zn(t,1,Ki)??0,originY:zn(t,2,Ki)??0,width:zn(t,3,Ki)??0,height:zn(t,4,Ki)??0,angle:0}),(a=te(n,vc,4))==null?void 0:a.g().length)for(const l of te(n,vc,4).g())r.keypoints.push({x:Me(l,1,void 0,Ki,hi)??0,y:Me(l,2,void 0,Ki,hi)??0,score:Me(l,4,void 0,Ki,hi)??0,label:$e(Me(l,3,void 0,Ki))??""});return r}function Rl(n){const t=[];for(const e of zi(n,Dg,1))t.push({x:Pe(e,1)??0,y:Pe(e,2)??0,z:Pe(e,3)??0,visibility:Pe(e,4)??0});return t}function Co(n){const t=[];for(const e of zi(n,Ig,1))t.push({x:Pe(e,1)??0,y:Pe(e,2)??0,z:Pe(e,3)??0,visibility:Pe(e,4)??0});return t}function Ep(n){return Array.from(n,(t=>t>127?t-256:t))}function bp(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let Aa;ze[516587230]=[0,Ue,ld,Zh,De],ze[518928384]=Zh;const LE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function s1(n){if(n)return!0;if(Aa===void 0)try{await WebAssembly.instantiate(LE),Aa=!0}catch{Aa=!1}return Aa}async function Ca(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await s1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var gr=class{};function r1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function wp(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function o1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function bt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function Tp(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=o1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Ap(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function ii(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Zi(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}gr.forVisionTasks=function(n,t=!1){return Ca("vision",n??Ta``,t)},gr.forTextTasks=function(n,t=!1){return Ca("text",n??Ta``,t)},gr.forGenAiTasks=function(n,t=!1){return Ca("genai",n??Ta``,t)},gr.forAudioTasks=function(n,t=!1){return Ca("audio",n??Ta``,t)},gr.isSimdSupported=function(n=!1){return s1(n)};async function IE(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await wp(r),!self.ModuleFactory||o&&(await wp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function xc(n,t){const e=te(n.baseOptions,il,1)||new il;typeof t=="string"?(le(e,2,qo(t)),le(e,1)):t instanceof Uint8Array&&(le(e,1,Au(t,!1)),le(e,2)),Rt(n.baseOptions,0,1,e)}function Cp(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function mt(n,t){n.C=Math.max(n.C,t)}function Ll(n,t){n.B=new pn,Cn(n.B,2,"PassThroughCalculator"),ve(n.B,"free_memory"),jt(n.B,"free_memory_unused_out"),be(t,"free_memory"),Hn(t,n.B)}function zr(n,t){ve(n.B,t),jt(n.B,t+"_unused_out")}function Il(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var tu=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const l=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=te(this.baseOptions,il,1))!=null&&s.g()||(r=te(this.baseOptions,il,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=te(c.baseOptions,yp,3);if(!u){var d=u=new yp,f=new fp;To(d,4,Wa,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new sE,To(h,2,Wa,d)):(h=u,d=new fp,To(h,4,Wa,d))),Rt(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),xc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)xc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{xc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=rE(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,Cp(this)}finishProcessing(){this.g.finishProcessing(),Cp(this)}close(){this.B=void 0,this.g.closeGraph()}};function as(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}tu.prototype.close=tu.prototype.close;class DE{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Pp(n,t,e){const i=n.g;if(e=as(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function Rp(n,t){const e=n.g,i=as(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=as(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=as(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new DE(e,i,s,r)}function ud(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function FE(n,t,e,i){return ud(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=Rp(n,!0)),e=n.u):(n.A||(n.A=Rp(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function a1(n,t,e){return ud(n,t),n=as(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function l1(n,t,e){ud(n,t),n.B||(n.B=as(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function UE(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var c1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=as(n.createProgram(),"Failed to create WebGL program"),this.X=Pp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=Pp(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ri(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function eu(n){var t=Ri(n,1);if(!t){if(t=Ri(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=Gr(n);var e=dd(n);if(l1(e,i,h1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function h1(n){let t=Ri(n,2);if(!t){const e=Gr(n);t=d1(n);const i=eu(n),s=u1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),nu(n)}return t}function Gr(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=as(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function u1(n){if(n=Gr(n),!Pa)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Pa=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Pa=n.R16F}return Pa}function dd(n){return n.l||(n.l=new c1),n.l}function d1(n){const t=Gr(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Ri(n,2);return e||(e=a1(dd(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function nu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Pa,qe=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Lp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ri(this,0)}ka(){return!!Ri(this,1)}R(){return!!Ri(this,2)}ja(){return(t=Ri(n=this,0))||(t=eu(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return eu(this)}N(){return h1(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Gr(this),s=dd(this);i.activeTexture(i.TEXTURE1),e=a1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=u1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),l1(s,i,e),FE(s,i,!1,(()=>{d1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),nu(this)})),UE(s),nu(this)}}n.push(e)}return new qe(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Gr(this).deleteTexture(Ri(this,2)),Lp=-1}};qe.prototype.close=qe.prototype.close,qe.prototype.clone=qe.prototype.clone,qe.prototype.getAsWebGLTexture=qe.prototype.N,qe.prototype.getAsFloat32Array=qe.prototype.ia,qe.prototype.getAsUint8Array=qe.prototype.ja,qe.prototype.hasWebGLTexture=qe.prototype.R,qe.prototype.hasFloat32Array=qe.prototype.ka,qe.prototype.hasUint8Array=qe.prototype.Fa;var Lp=250;function Qn(...n){return n.map((([t,e])=>({start:t,end:e})))}const NE=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((Ip=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:r1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),bt(this,i||"input_audio",(r=>{bt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){ii(this,"__graph_config__",(t=>{n(t)})),bt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),bt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){bt(this,t,(i=>{const[s,r]=Tp(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){bt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){bt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){bt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){bt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){bt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){bt(this,t,(i=>{bt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){bt(this,t,(i=>{Ap(this,Object.keys(n),(s=>{Ap(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){bt(this,e,(s=>{bt(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){bt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){bt(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)bt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){bt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){bt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){bt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){bt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){bt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){bt(this,t,(e=>{bt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){bt(this,e,(i=>{bt(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){bt(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)bt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){ii(this,n,t),bt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Zi(this,n,t),bt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){ii(this,n,t),bt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Zi(this,n,t),bt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ii(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),bt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Ip{get ga(){return this.i}pa(n,t,e){bt(this,t,(i=>{const[s,r]=Tp(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){ii(this,n,t),bt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){Zi(this,n,t),bt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var Ip,ti=class extends NE{};async function Jt(n,t,e){return(async function(i,s,r,o){return IE(i,s,r,o)})(n,e.canvas??(r1()?void 0:document.createElement("canvas")),t,e)}function f1(n,t,e,i){if(n.U){const r=new Fg;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");At(r,1,(s.left+s.right)/2),At(r,2,(s.top+s.bottom)/2),At(r,4,s.right-s.left),At(r,3,s.bottom-s.top)}else At(r,1,.5),At(r,2,.5),At(r,4,1),At(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(At(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=o1(t);e=Pe(r,3)*a/o,s=Pe(r,4)*o/a,At(r,4,e),At(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function ei(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");f1(n,t,e,n.C+1)}function yi(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");f1(n,t,e,i)}function Hr(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new qe([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Pn=class extends tu{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new c1}l(n,t=!0){if("runningMode"in n&&le(this.baseOptions,2,No(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Pn.prototype.close=Pn.prototype.close;var Nn=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Rt(n=this.h=new Pl,0,1,t=new Ce),At(this.h,2,.5),At(this.h,3,.3)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&At(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&At(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},ei(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},yi(this,n,e,t),this.j}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect_in"),ee(n,"detections");const t=new Rn;_i(t,_E,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect_in"),jt(e,"DETECTIONS:detections"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Lg(r),this.j.detections.push(i1(i));mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Nn.prototype.detectForVideo=Nn.prototype.G,Nn.prototype.detect=Nn.prototype.F,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=async function(n,t){return Jt(Nn,n,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(n,t){return Jt(Nn,n,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(n,t){return Jt(Nn,n,t)};var fd=Qn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),pd=Qn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),md=Qn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),p1=Qn([474,475],[475,476],[476,477],[477,474]),gd=Qn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),_d=Qn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),m1=Qn([469,470],[470,471],[471,472],[472,469]),vd=Qn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),g1=[...fd,...pd,...md,...gd,..._d,...vd],_1=Qn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Dp(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Te=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Rt(n=this.h=new Og,0,1,t=new Ce),this.A=new kg,Rt(this.h,0,3,this.A),this.u=new Pl,Rt(this.h,0,2,this.u),Gi(this.u,4,1),At(this.u,2,.5),At(this.A,2,.5),At(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return"numFaces"in n&&Gi(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&At(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&At(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&At(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Dp(this),ei(this,n,t),this.j}G(n,t,e){return Dp(this),yi(this,n,e,t),this.j}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect"),ee(n,"face_landmarks");const t=new Rn;_i(t,yE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),jt(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=$o(r),this.j.faceLandmarks.push(Rl(i));mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{mt(this,i)})),this.outputFaceBlendshapes&&(ee(n,"blendshapes"),jt(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Cl(r),this.j.faceBlendshapes.push(hd(i.g()??[]));mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{mt(this,i)}))),this.outputFacialTransformationMatrixes&&(ee(n,"face_geometry"),jt(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=te(i=vE(r),cE,2))&&this.j.facialTransformationMatrixes.push({rows:zn(i,1)??0??0,columns:zn(i,2)??0??0,data:Rs(i,3,hi,Ps()).slice()??[]});mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Te.prototype.detectForVideo=Te.prototype.G,Te.prototype.detect=Te.prototype.F,Te.prototype.setOptions=Te.prototype.o,Te.createFromModelPath=function(n,t){return Jt(Te,n,{baseOptions:{modelAssetPath:t}})},Te.createFromModelBuffer=function(n,t){return Jt(Te,n,{baseOptions:{modelAssetBuffer:t}})},Te.createFromOptions=function(n,t){return Jt(Te,n,t)},Te.FACE_LANDMARKS_LIPS=fd,Te.FACE_LANDMARKS_LEFT_EYE=pd,Te.FACE_LANDMARKS_LEFT_EYEBROW=md,Te.FACE_LANDMARKS_LEFT_IRIS=p1,Te.FACE_LANDMARKS_RIGHT_EYE=gd,Te.FACE_LANDMARKS_RIGHT_EYEBROW=_d,Te.FACE_LANDMARKS_RIGHT_IRIS=m1,Te.FACE_LANDMARKS_FACE_OVAL=vd,Te.FACE_LANDMARKS_CONTOURS=g1,Te.FACE_LANDMARKS_TESSELATION=_1;var yd=Qn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Fp(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function Up(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function Np(n,t=!0){const e=[];for(const s of n){var i=Cl(s);n=[];for(const r of i.g())i=t&&zn(r,1)!=null?zn(r,1)??0:-1,n.push({score:Pe(r,2)??0,index:i,categoryName:$e(Me(r,3))??""??"",displayName:$e(Me(r,4))??""??""});e.push(n)}return e}var yn=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(n=this.j=new Hg,0,1,t=new Ce),this.u=new od,Rt(this.j,0,2,this.u),this.D=new rd,Rt(this.u,0,3,this.D),this.A=new Gg,Rt(this.u,0,2,this.A),this.h=new xE,Rt(this.j,0,3,this.h),At(this.A,2,.5),At(this.u,4,.5),At(this.D,2,.5)}get baseOptions(){return te(this.j,Ce,1)}set baseOptions(n){Rt(this.j,0,1,n)}o(n){var s,r,o,a;if(Gi(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&At(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&At(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&At(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new ur,e=t,i=Qh(n.cannedGesturesClassifierOptions,(s=te(this.h,ur,3))==null?void 0:s.l());Rt(e,0,2,i),Rt(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=te(this.h,ur,3))==null||r.g());return n.customGesturesClassifierOptions?(Rt(e=t=new ur,0,2,i=Qh(n.customGesturesClassifierOptions,(o=te(this.h,ur,4))==null?void 0:o.l())),Rt(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=te(this.h,ur,4))==null||a.g()),this.l(n)}Ha(n,t){return Fp(this),ei(this,n,t),Up(this)}Ia(n,t,e){return Fp(this),yi(this,n,e,t),Up(this)}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect"),ee(n,"hand_gestures"),ee(n,"hand_landmarks"),ee(n,"world_hand_landmarks"),ee(n,"handedness");const t=new Rn;_i(t,ME,this.j);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),jt(e,"HAND_GESTURES:hand_gestures"),jt(e,"LANDMARKS:hand_landmarks"),jt(e,"WORLD_LANDMARKS:world_hand_landmarks"),jt(e,"HANDEDNESS:handedness"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=$o(r);const o=[];for(const a of zi(i,Dg,1))o.push({x:Pe(a,1)??0,y:Pe(a,2)??0,z:Pe(a,3)??0,visibility:Pe(a,4)??0});this.landmarks.push(o)}mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=br(r);const o=[];for(const a of zi(i,Ig,1))o.push({x:Pe(a,1)??0,y:Pe(a,2)??0,z:Pe(a,3)??0,visibility:Pe(a,4)??0});this.worldLandmarks.push(o)}mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Np(i,!1)),mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Np(i)),mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function Bp(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}yn.prototype.recognizeForVideo=yn.prototype.Ia,yn.prototype.recognize=yn.prototype.Ha,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(n,t){return Jt(yn,n,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(n,t){return Jt(yn,n,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(n,t){return Jt(yn,n,t)},yn.HAND_CONNECTIONS=yd;var on=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Rt(n=this.h=new od,0,1,t=new Ce),this.u=new rd,Rt(this.h,0,3,this.u),this.j=new Gg,Rt(this.h,0,2,this.j),Gi(this.j,3,1),At(this.j,2,.5),At(this.u,2,.5),At(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return"numHands"in n&&Gi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&At(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&At(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&At(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ei(this,n,t),Bp(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],yi(this,n,e,t),Bp(this)}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect"),ee(n,"hand_landmarks"),ee(n,"world_hand_landmarks"),ee(n,"handedness");const t=new Rn;_i(t,SE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),jt(e,"LANDMARKS:hand_landmarks"),jt(e,"WORLD_LANDMARKS:world_hand_landmarks"),jt(e,"HANDEDNESS:handedness"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=$o(r),this.landmarks.push(Rl(i));mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=br(r),this.worldLandmarks.push(Co(i));mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=Cl(l);const c=[];for(const h of i.g())c.push({score:Pe(h,2)??0,index:zn(h,1)??0??-1,categoryName:$e(Me(h,3))??""??"",displayName:$e(Me(h,4))??""??""});a.push(c)}o.call(r,...a),mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};on.prototype.detectForVideo=on.prototype.G,on.prototype.detect=on.prototype.F,on.prototype.setOptions=on.prototype.o,on.createFromModelPath=function(n,t){return Jt(on,n,{baseOptions:{modelAssetPath:t}})},on.createFromModelBuffer=function(n,t){return Jt(on,n,{baseOptions:{modelAssetBuffer:t}})},on.createFromOptions=function(n,t){return Jt(on,n,t)},on.HAND_CONNECTIONS=yd;var v1=Qn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function kp(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Op(n){try{if(!n.D)return n.h;n.D(n.h)}finally{Il(n)}}function Ra(n,t){n=$o(n),t.push(Rl(n))}var ge=class extends Pn{constructor(n,t){super(new ti(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Rt(n=this.j=new Yg,0,1,t=new Ce),this.I=new rd,Rt(this.j,0,2,this.I),this.W=new EE,Rt(this.j,0,3,this.W),this.u=new Pl,Rt(this.j,0,4,this.u),this.O=new kg,Rt(this.j,0,5,this.O),this.A=new Xg,Rt(this.j,0,6,this.A),this.M=new qg,Rt(this.j,0,7,this.M),At(this.u,2,.5),At(this.u,3,.3),At(this.O,2,.5),At(this.A,2,.5),At(this.A,3,.3),At(this.M,2,.5),At(this.I,2,.5)}get baseOptions(){return te(this.j,Ce,1)}set baseOptions(n){Rt(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&At(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&At(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&At(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&At(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&At(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&At(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&At(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,kp(this),ei(this,n,i),Op(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,kp(this),yi(this,n,s,t),Op(this)}m(){var n=new Ln;be(n,"input_frames_image"),ee(n,"pose_landmarks"),ee(n,"pose_world_landmarks"),ee(n,"face_landmarks"),ee(n,"left_hand_landmarks"),ee(n,"left_hand_world_landmarks"),ee(n,"right_hand_landmarks"),ee(n,"right_hand_world_landmarks");const t=new Rn,e=new cp;Cn(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))le(s,2,gl(r,0,Bo));else{if(!(typeof r=="string"||r instanceof di||wu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ns(s,2,Au(r,!1),zs())}})(e,this.j.g());const i=new pn;Cn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Gu(i,8,cp,e),ve(i,"IMAGE:input_frames_image"),jt(i,"POSE_LANDMARKS:pose_landmarks"),jt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),jt(i,"FACE_LANDMARKS:face_landmarks"),jt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),jt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),jt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),jt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(n,i),Ll(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ra(s,this.h.poseLandmarks),mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=br(s),o.push(Co(s)),mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{mt(this,s)})),this.outputPoseSegmentationMasks&&(jt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),zr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Hr(this,s,!0,!this.D)],mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ra(s,this.h.faceLandmarks),mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{mt(this,s)})),this.outputFaceBlendshapes&&(ee(n,"extra_blendshapes"),jt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Cl(s),o.push(hd(s.g()??[]))),mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ra(s,this.h.leftHandLandmarks),mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=br(s),o.push(Co(s)),mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ra(s,this.h.rightHandLandmarks),mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=br(s),o.push(Co(s)),mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{mt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ge.prototype.detectForVideo=ge.prototype.G,ge.prototype.detect=ge.prototype.F,ge.prototype.setOptions=ge.prototype.o,ge.createFromModelPath=function(n,t){return Jt(ge,n,{baseOptions:{modelAssetPath:t}})},ge.createFromModelBuffer=function(n,t){return Jt(ge,n,{baseOptions:{modelAssetBuffer:t}})},ge.createFromOptions=function(n,t){return Jt(ge,n,t)},ge.HAND_CONNECTIONS=yd,ge.POSE_CONNECTIONS=v1,ge.FACE_LANDMARKS_LIPS=fd,ge.FACE_LANDMARKS_LEFT_EYE=pd,ge.FACE_LANDMARKS_LEFT_EYEBROW=md,ge.FACE_LANDMARKS_LEFT_IRIS=p1,ge.FACE_LANDMARKS_RIGHT_EYE=gd,ge.FACE_LANDMARKS_RIGHT_EYEBROW=_d,ge.FACE_LANDMARKS_RIGHT_IRIS=m1,ge.FACE_LANDMARKS_FACE_OVAL=vd,ge.FACE_LANDMARKS_CONTOURS=g1,ge.FACE_LANDMARKS_TESSELATION=_1;var Bn=class extends Pn{constructor(n,t){super(new ti(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Rt(n=this.h=new jg,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return Rt(this.h,0,2,Qh(n,te(this.h,id,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},ei(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},yi(this,n,e,t),this.j}m(){var n=new Ln;be(n,"input_image"),be(n,"norm_rect"),ee(n,"classifications");const t=new Rn;_i(t,bE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ve(e,"IMAGE:input_image"),ve(e,"NORM_RECT:norm_rect"),jt(e,"CLASSIFICATIONS:classifications"),e.o(t),Hn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=RE(dE(i)),mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Bn.prototype.classifyForVideo=Bn.prototype.ta,Bn.prototype.classify=Bn.prototype.sa,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(n,t){return Jt(Bn,n,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(n,t){return Jt(Bn,n,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(n,t){return Jt(Bn,n,t)};var xn=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!0),this.h=new $g,this.embeddings={embeddings:[]},Rt(n=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){var t=this.h,e=te(this.h,vp,2);return e=e?e.clone():new vp,n.l2Normalize!==void 0?le(e,1,No(n.l2Normalize)):"l2Normalize"in n&&le(e,1),n.quantize!==void 0?le(e,2,No(n.quantize)):"quantize"in n&&le(e,2),Rt(t,0,2,e),this.l(n)}za(n,t){return ei(this,n,t),this.embeddings}Aa(n,t,e){return yi(this,n,e,t),this.embeddings}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect"),ee(n,"embeddings_out");const t=new Rn;_i(t,wE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),jt(e,"EMBEDDINGS:embeddings_out"),e.o(t),Hn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=mE(i),this.embeddings=(function(r){return{embeddings:zi(r,pE,1).map((o=>{var c,h;const a={headIndex:zn(o,3)??0??-1,headName:$e(Me(o,4))??""??""};var l=o.v;return q0(l,0|l[St],_p,mc(o,1))!==void 0?(o=Rs(o=te(o,_p,mc(o,1),void 0),1,hi,Ps()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=te(o,fE,mc(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:n1(Me(r,2,void 0,void 0,Za)??G0)}})(i),mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};xn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=bp(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=bp(Ep(n.quantizedEmbedding),Ep(t.quantizedEmbedding))}return n},xn.prototype.embedForVideo=xn.prototype.Aa,xn.prototype.embed=xn.prototype.za,xn.prototype.setOptions=xn.prototype.o,xn.createFromModelPath=function(n,t){return Jt(xn,n,{baseOptions:{modelAssetPath:t}})},xn.createFromModelBuffer=function(n,t){return Jt(xn,n,{baseOptions:{modelAssetBuffer:t}})},xn.createFromOptions=function(n,t){return Jt(xn,n,t)};var iu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function BE(n){var e,i;const t=(function(s){return zi(s,pn,1)})(n.ca()).filter((s=>($e(Me(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=te(t[0],Rn,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=$e(Me(s,1))??""}))}function zp(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function Gp(n){try{const t=new iu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Il(n)}}iu.prototype.close=iu.prototype.close;var un=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new cd,this.A=new Kg,Rt(this.h,0,3,this.A),Rt(n=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,qo(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){BE(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,zp(this),ei(this,n,i),Gp(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,zp(this),yi(this,n,s,t),Gp(this)}Da(){return this.u}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect");const t=new Rn;_i(t,Jg,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),e.o(t),Hn(n,e),Ll(this,n),this.outputConfidenceMasks&&(ee(n,"confidence_masks"),jt(e,"CONFIDENCE_MASKS:confidence_masks"),zr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Hr(this,r,!0,!this.j))),mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],mt(this,i)}))),this.outputCategoryMask&&(ee(n,"category_mask"),jt(e,"CATEGORY_MASK:category_mask"),zr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Hr(this,i,!1,!this.j),mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,mt(this,i)}))),ee(n,"quality_scores"),jt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};un.prototype.getLabels=un.prototype.Da,un.prototype.segmentForVideo=un.prototype.La,un.prototype.segment=un.prototype.segment,un.prototype.setOptions=un.prototype.o,un.createFromModelPath=function(n,t){return Jt(un,n,{baseOptions:{modelAssetPath:t}})},un.createFromModelBuffer=function(n,t){return Jt(un,n,{baseOptions:{modelAssetBuffer:t}})},un.createFromOptions=function(n,t){return Jt(un,n,t)};var su=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};su.prototype.close=su.prototype.close;var si=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new cd,this.u=new Kg,Rt(this.h,0,3,this.u),Rt(n=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new Qg,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new yc;ns(r,3,No(!0),!1),ns(r,1,Eo(t.keypoint.x),0),ns(r,2,Eo(t.keypoint.y),0),To(i,1,Jh,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new AE;for(r of t.scribble)ns(t=new yc,3,No(!0),!1),ns(t,1,Eo(r.x),0),ns(t,2,Eo(r.y),0),Gu(a,1,yc,t);To(i,2,Jh,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),ei(this,n,s);t:{try{const a=new su(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Il(this)}o=void 0}return o}m(){var n=new Ln;be(n,"image_in"),be(n,"roi_in"),be(n,"norm_rect_in");const t=new Rn;_i(t,Jg,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),ve(e,"IMAGE:image_in"),ve(e,"ROI:roi_in"),ve(e,"NORM_RECT:norm_rect_in"),e.o(t),Hn(n,e),Ll(this,n),this.outputConfidenceMasks&&(ee(n,"confidence_masks"),jt(e,"CONFIDENCE_MASKS:confidence_masks"),zr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Hr(this,r,!0,!this.j))),mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],mt(this,i)}))),this.outputCategoryMask&&(ee(n,"category_mask"),jt(e,"CATEGORY_MASK:category_mask"),zr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Hr(this,i,!1,!this.j),mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,mt(this,i)}))),ee(n,"quality_scores"),jt(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};si.prototype.segment=si.prototype.segment,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=function(n,t){return Jt(si,n,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(n,t){return Jt(si,n,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(n,t){return Jt(si,n,t)};var kn=class extends Pn{constructor(n,t){super(new ti(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Rt(n=this.h=new t1,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?le(this.h,2,qo(n.displayNamesLocale)):"displayNamesLocale"in n&&le(this.h,2),n.maxResults!==void 0?Gi(this.h,3,n.maxResults):"maxResults"in n&&le(this.h,3),n.scoreThreshold!==void 0?At(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&le(this.h,4),n.categoryAllowlist!==void 0?Qa(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&le(this.h,5),n.categoryDenylist!==void 0?Qa(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&le(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},ei(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},yi(this,n,e,t),this.j}m(){var n=new Ln;be(n,"input_frame_gpu"),be(n,"norm_rect"),ee(n,"detections");const t=new Rn;_i(t,CE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ve(e,"IMAGE:input_frame_gpu"),ve(e,"NORM_RECT:norm_rect"),jt(e,"DETECTIONS:detections"),e.o(t),Hn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Lg(r),this.j.detections.push(i1(i));mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{mt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};kn.prototype.detectForVideo=kn.prototype.G,kn.prototype.detect=kn.prototype.F,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=async function(n,t){return Jt(kn,n,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(n,t){return Jt(kn,n,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(n,t){return Jt(kn,n,t)};var ru=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function Hp(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function Vp(n){try{const t=new ru(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{Il(n)}}ru.prototype.close=ru.prototype.close;var Mn=class extends Pn{constructor(n,t){super(new ti(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Rt(n=this.h=new e1,0,1,t=new Ce),this.A=new qg,Rt(this.h,0,3,this.A),this.j=new Xg,Rt(this.h,0,2,this.j),Gi(this.j,4,1),At(this.j,2,.5),At(this.A,2,.5),At(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(n){Rt(this.h,0,1,n)}o(n){return"numPoses"in n&&Gi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&At(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&At(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&At(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,Hp(this),ei(this,n,i),Vp(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,Hp(this),yi(this,n,s,t),Vp(this)}m(){var n=new Ln;be(n,"image_in"),be(n,"norm_rect"),ee(n,"normalized_landmarks"),ee(n,"world_landmarks"),ee(n,"segmentation_masks");const t=new Rn;_i(t,PE,this.h);const e=new pn;Cn(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ve(e,"IMAGE:image_in"),ve(e,"NORM_RECT:norm_rect"),jt(e,"NORM_LANDMARKS:normalized_landmarks"),jt(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),Hn(n,e),Ll(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=$o(r),this.landmarks.push(Rl(i));mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=br(r),this.worldLandmarks.push(Co(i));mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],mt(this,i)})),this.outputSegmentationMasks&&(jt(e,"SEGMENTATION_MASK:segmentation_masks"),zr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Hr(this,r,!0,!this.u))),mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],mt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Mn.prototype.detectForVideo=Mn.prototype.G,Mn.prototype.detect=Mn.prototype.F,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(n,t){return Jt(Mn,n,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(n,t){return Jt(Mn,n,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(n,t){return Jt(Mn,n,t)},Mn.POSE_CONNECTIONS=v1;const kE="galaxy-tree-mediapipe-",y1="galaxy-tree-mediapipe-v0.10.35",Wp="./mediapipe/wasm",OE="./mediapipe/hand_landmarker.task",Mc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Sc={loader:5e4,wasm:1e6,model:1e6};async function zE(n){if(!(!(n!=null&&n.keys)||!(n!=null&&n.delete)))try{const t=await n.keys();await Promise.all(t.filter(e=>e.startsWith(kE)&&e!==y1).map(e=>n.delete(e)))}catch{}}async function GE(n,t){if(!(n!=null&&n.open))return null;t.cleaned||(t.cleaned=!0,await zE(n));try{return await n.open(y1)}catch{return null}}async function HE(n,{expectedBytes:t=0,onChunk:e}={}){var h,u,d;const i=Number((u=(h=n==null?void 0:n.headers)==null?void 0:h.get)==null?void 0:u.call(h,"content-length"))||0,s=Math.max(i,t||0);if(!((d=n==null?void 0:n.body)!=null&&d.getReader)){const f=new Uint8Array(await n.arrayBuffer()),m=Math.max(s,f.byteLength);return e==null||e(f.byteLength,m),f}const r=n.body.getReader(),o=[];let a=0;for(;;){const{done:f,value:m}=await r.read();if(f)break;if(m!=null&&m.byteLength){o.push(m),a+=m.byteLength;const _=Math.max(s,a);e==null||e(Math.min(a,_),_)}}const l=new Uint8Array(a);let c=0;for(const f of o)l.set(f,c),c+=f.byteLength;return l}async function VE(n,{fetchFn:t,timeoutMs:e=25e3,expectedBytes:i=0,minBytes:s=1,onChunk:r}){var l,c,h,u,d,f;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const o=new AbortController,a=setTimeout(()=>o.abort(new Error("Request timeout")),e);try{const m=await t(n,{signal:o.signal}),_=(((c=(l=m==null?void 0:m.headers)==null?void 0:l.get)==null?void 0:c.call(l,"content-type"))||"").toLowerCase();if(!(m!=null&&m.ok)||_.includes("text/html"))throw(f=(u=(h=m==null?void 0:m.body)==null?void 0:h.cancel)==null?void 0:(d=u.call(h)).catch)==null||f.call(d,()=>{}),new Error(`无效资源响应 (${(m==null?void 0:m.status)||0}): ${n}`);const g=await HE(m,{expectedBytes:i,onChunk:r});if(g.byteLength<s)throw new Error(`模型文件大小异常 (${g.byteLength})`);return g}finally{clearTimeout(a)}}function WE({fetchFn:n=(i=>(i=globalThis.fetch)==null?void 0:i.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:e=25e3}={}){const s=new Map,r=new Map,o={cleaned:!1};async function a({cacheKey:c,url:h,expectedBytes:u=0,minBytes:d=1,contentType:f="application/octet-stream",onProgress:m}){if(s.has(c)){const p=s.get(c);return m==null||m(p.byteLength,p.byteLength),p}if(r.has(c)){const p=r.get(c);return m&&(p.listeners.add(m),p.loaded>0&&m(p.loaded,p.total)),p.promise}const _={loaded:0,total:u||d,listeners:new Set(m?[m]:[]),promise:null},g=(p,E)=>{_.loaded=p,_.total=E;for(const M of _.listeners)M(p,E)};_.promise=(async()=>{const p=`./mediapipe-cache/${c}`,E=await GE(t,o);if(E)try{const v=await E.match(p);if(v){const C=new Uint8Array(await v.arrayBuffer());if(C.byteLength>=d)return s.set(c,C),g(C.byteLength,C.byteLength),C}}catch{}const M=await VE(h,{fetchFn:n,timeoutMs:e,expectedBytes:u,minBytes:d,onChunk:g});if(s.set(c,M),E&&typeof Response<"u")try{await E.put(p,new Response(M,{headers:{"Content-Type":f,"Content-Length":String(M.byteLength)}}))}catch{}return g(M.byteLength,M.byteLength),M})(),r.set(c,_);try{return await _.promise}finally{r.delete(c),_.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:Mc[c]||322044},{loaded:0,total:Mc[h]||11153617},{loaded:0,total:Mc["hand_landmarker.task"]}];let f=0,m=-1;const _=()=>{if(!u)return;const C=d.reduce((P,x)=>P+x.loaded,0),b=Math.max(1,d.reduce((P,x)=>P+x.total,0));let w=Math.floor(C/b*100);w=f<d.length?Math.min(99,Math.max(0,w)):100,w!==m&&(m=w,u(w))},g=(C,b)=>b.then(w=>(d[C].loaded=w.byteLength,d[C].total=w.byteLength,f++,_(),w)),p=C=>(b,w)=>{d[C].loaded=b,d[C].total=Math.max(d[C].total,w),_()},[E,M,v]=await Promise.all([g(0,a({cacheKey:c,url:`${Wp}/${c}`,expectedBytes:d[0].total,minBytes:Sc.loader,contentType:"application/javascript",onProgress:p(0)})),g(1,a({cacheKey:h,url:`${Wp}/${h}`,expectedBytes:d[1].total,minBytes:Sc.wasm,contentType:"application/wasm",onProgress:p(1)})),g(2,a({cacheKey:"hand_landmarker.task",url:OE,expectedBytes:d[2].total,minBytes:Sc.model,contentType:"application/octet-stream",onProgress:p(2)}))]);return{loaderBytes:E,wasmBytes:M,modelBytes:v}}return{loadAsset:a,loadBundle:l}}const Xp=WE(),La=[4],XE=700,qE=2600,YE=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class jE{constructor(t={}){var e;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((e=this.previewCanvas)==null?void 0:e.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.latchedMode=null,this.lastPose="NONE",this.poseSince=0,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(e=>{this.onStateChange({active:!1,loading:!0,progress:e,message:e>=100?"初始化手势引擎…":`加载模型 ${e}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._gestureTick&&clearInterval(this._gestureTick),this._gestureTick=setInterval(()=>{if(!this.running||!this._lastLandmarks)return;const e=performance.now();e-(this._lastLandmarksAt||0)>1200||this._processLandmarks(this._lastLandmarks,e)},500),this.running=!0,this._loop()}catch(e){this.stop(),this.loading=!1;const i=this._friendlyError(e);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await gr.forVisionTasks(""),e=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:e,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await Xp.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:e,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await Xp.loadBundle({loaderFile:e,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await on.createFromOptions(c,h("GPU"))}catch{return await on.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const e=(t==null?void 0:t.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":e==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,e){t===this.lastLabelText&&e===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=e,this.onGestureLabel(t,e))}_loop(){if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),e=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const s=performance.now(),r=this.handLandmarker.detectForVideo(this.video,t),o=performance.now()-s,a=this.mobile?45:28;this.adaptiveInterval=Math.min(90,Math.max(a,o*1.4));const l=(r==null?void 0:r.landmarks)||[],c=l[0]||null;if(l.length>=2){const[h,u]=l,d=M=>[(M[0].x+M[9].x)/2,(M[0].y+M[9].y)/2],[f,m]=d(h),[_,g]=d(u),p=Math.hypot(f-_,m-g),E=M=>{const v=Math.abs(M[8].y-M[5].y)>.06,C=Math.hypot(M[4].x-M[3].x,M[4].y-M[3].y)>.02;return v&&C};this.handState.frame=p>.18&&E(h)&&E(u)}else this.handState.frame=!1;this._lastLandmarks=c,this._lastLandmarksAt=t,this._processLandmarks(c,t),this.previewVisible&&this._drawSkeleton(c)}catch(s){console.warn("Hand detection error:",s)}}(this.handState.detected||e)&&this.onFrame(this.handState,i)}_processLandmarks(t,e){var Pt,j;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.latchedMode=null,this.lastPose="NONE",this.poseSince=0,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=(Z,ot,et)=>{const dt=Z.x-ot.x,vt=Z.y-ot.y,Ct=et.x-ot.x,Wt=et.y-ot.y,Nt=Math.hypot(dt,vt)*Math.hypot(Ct,Wt)+1e-6,de=Math.max(-1,Math.min(1,(dt*Ct+vt*Wt)/Nt));return Math.acos(de)},c=[[5,6,8],[9,10,12],[13,14,16],[17,18,20]];let h=0,u=0;for(const[Z,[ot,et,dt]]of c.entries()){const vt=Math.hypot(t[dt].x-o.x,t[dt].y-o.y),Ct=Math.hypot(t[et].x-o.x,t[et].y-o.y);h+=vt;const Wt=vt>Ct*1.1,Nt=l(t[ot],t[et],t[dt])>1.9;Wt&&Nt&&(u|=1<<Z)}const d=t[17].x-t[5].x,f=t[17].y-t[5].y,m=t[9].x-t[0].x,_=t[9].y-t[0].y,g=Math.atan2(f,d);let E=Math.atan2(_,m)-Math.PI/2-g;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;const M=g+E*.5;let v=!1;if(this._lastPalmAngle!=null&&e-this._lastPalmAngleTime<100){let Z=M-this._lastPalmAngle;if(Z>Math.PI&&(Z-=Math.PI*2),Z<-Math.PI&&(Z+=Math.PI*2),Math.abs(Z)>.014){const ot=Math.max((e-this._lastPalmAngleTime)/1e3,.016);let et=Math.max(-3.2,Math.min(3.2,Z/ot*1.7));Math.abs(et)<.28&&(et=0),this._spinSmooth=(this._spinSmooth||0)+(-et-(this._spinSmooth||0))*.5,v=Math.abs(et)>0}else this._spinSmooth=(this._spinSmooth||0)*.82}v||(this._spinSmooth=(this._spinSmooth||0)*.94),this._lastPalmAngle=M,this._lastPalmAngleTime=e,this.handState.roll=M,this.handState.spin=Math.abs(this._spinSmooth||0)>.1?this._spinSmooth:0;const C=h/(4*a),b=l(t[5],t[6],t[8]),w=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,P=Math.hypot(t[4].x-t[6].x,t[4].y-t[6].y)/a,x=b<2.6&&w<.42&&w<P*.95,y=u===0&&C<1.02&&!x;Math.hypot(t[4].x-t[5].x,t[4].y-t[5].y)>a*1.05;const S=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,I=u===15?4:u===7?3:u===3?2:u===1?1:0,T=(t[4].x+t[8].x)*.5,L=(t[4].y+t[8].y)*.5,U=Math.max(0,Math.min(1,(1-T-.1)/.8)),B=Math.max(0,Math.min(1,(L-.1)/.8));(!r||S>=.44)&&(this.handState.pointerX=U,this.handState.pointerY=B),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const V=(Pt=this.video)!=null&&Pt.videoWidth&&((j=this.video)!=null&&j.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,F=Math.hypot((t[9].x-o.x)*V,t[9].y-o.y),H=Math.hypot((t[5].x-t[17].x)*V,t[5].y-t[17].y),Y=Math.max(F,H*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=Y:Math.abs(Y-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(Y-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let J="移手旋转 · 远近缩放",rt="NONE";if(y)this.isPinching=!1,this.pinchReleaseSince=0,J="握拳 · 聚合成树",rt="TREE",this._debounceMode("TREE",e);else if(x){this.pinchReleaseSince=0;const Z=!this.isPinching;this.isPinching=!0;const ot=this.handState.ndcX,et=this.handState.ndcY;this.hasPhotos()?(J="捏合 · 聚焦照片",Z&&this.onPinchGrab(ot,et)):(J="捏合 · 撒落星光",e-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=e,this.onPinchSpark(ot,et))),this.pendingMode=null}else this.isPinching&&(S>.56?this.pinchReleaseSince?e-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=e:this.pinchReleaseSince=0),this.isPinching?(rt="PINCH",this.pendingMode=null):u===15?(J="五指张开 · 星云散开",rt="SCATTER",this._debounceMode("SCATTER",e)):u===0?(J="握拳 · 聚合成树",rt="TREE",this._debounceMode("TREE",e)):I===1?(J="一指 · 爱心",rt="HEART",this._debounceMode("HEART",e)):I===2?(J="二指 · 土星环",rt="RING",this._debounceMode("RING",e)):I===3?(J="三指 · 星河螺旋",rt="SPIRAL",this._debounceMode("SPIRAL",e)):(rt="NONE",this.pendingMode=null),rt!==this.lastPose&&(this.lastPose=rt,this.poseSince=e),this.latchedMode&&rt!==this.latchedMode&&e-this.poseSince>200&&(this.latchedMode=null);this.handState.pinching=this.isPinching,this.handState.aimFrozen=S<.44||this.isPinching,this._emitLabel(J,!0)}_trackFireworksGesture(t,e){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(e>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=e;else if(t!==i.pose&&e-i.since>=XE&&(i.pose=t,t===La[i.step]?i.step++:i.step=t===La[0]?1:0,i.deadline=e+qE,i.step===La.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${La[i.step]}`:""}_debounceMode(t,e){if(this.latchedMode!==t){if(this.pendingMode===t){this.pendingSeenAt=e,e-this.pendingSince>=160&&(this.onModeCommand(t),this.latchedMode=t,this.pendingMode=null);return}(!this.pendingMode||e-(this.pendingSeenAt||0)>250)&&(this.pendingMode=t,this.pendingSince=e,this.pendingSeenAt=e)}}_drawSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}i.clearRect(0,0,e.width,e.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of YE){const o=(1-t[s].x)*e.width,a=t[s].y*e.height,l=(1-t[r].x)*e.width,c=t[r].y*e.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*e.width,o=t[s].y*e.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.running=!1,this._gestureTick&&(clearInterval(this._gestureTick),this._gestureTick=null),this._lastLandmarks=null,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,e;this.stop(),(e=(t=this.handLandmarker)==null?void 0:t.close)==null||e.call(t),this.handLandmarker=null}}const $E="GalaxyTreePhotosDB",ri="photos",KE=1;function x1(n,{maxSide:t=2048,quality:e=.92,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const f=u.toDataURL("image/jpeg",e),m=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-m;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(n)})}class ZE{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,e)=>{const i=indexedDB.open($E,KE);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ri)||r.createObjectStore(ri,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ri,"readonly").objectStore(ri).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).put(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async remove(t){if(this.memory=this.memory.filter(e=>e.id!==t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).delete(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const e=this.db.transaction(ri,"readwrite");e.objectStore(ri).clear(),e.oncomplete=()=>t(),e.onerror=()=>t()}catch{t()}})}}const JE="https://zpqbbawremufcxxszgde.supabase.co",QE="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",dn=25,M1="galaxy_tree_share_identity",xd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,S1=/^[a-f0-9]{64}$/,E1=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),qp=()=>E1(crypto.getRandomValues(new Uint8Array(32))),Yp=async n=>E1(new Uint8Array(await crypto.subtle.digest("SHA-256",n)));function b1(n,t){try{return JSON.parse(n.getItem(t))}catch{return null}}function jp(n,t,e){try{n.setItem(t,JSON.stringify(e))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function w1(n=localStorage){const t=b1(n,M1);return xd.test(t==null?void 0:t.browserId)&&S1.test(t==null?void 0:t.browserKey)?t:null}async function sl(n){const t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(JE+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:QE},body:JSON.stringify({protocolVersion:1,...n}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(e)}}function Md(n,t=location.href){const e=new URL(t);return e.search="",e.hash="",n&&e.searchParams.set("s",n),e.href}async function tb(n,{request:t=sl}={}){if(!xd.test(n))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:e}=await t({action:"read",shareId:n});if(!Array.isArray(e==null?void 0:e.photos)||e.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return e}async function eb(n){const t=await(await fetch(n)).blob(),{dataUrl:e}=await x1(t,{maxSide:900,quality:.7,maxBytes:300*1024});return e}async function nb({greeting:n,blessing:t,themeId:e,photos:i=[]},{storage:s=localStorage,compress:r=eb,request:o=sl,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>dn)throw new Error(`最多选择 ${dn} 张照片`);const l={greeting:n,blessing:t,themeId:e,photos:[],files:[]},c=new Map;for(const[_,g]of i.entries()){a("正在整理照片 "+(_+1)+" / "+i.length+"…");const p=await r(g),E=Uint8Array.from(atob(p.split(",")[1]),C=>C.charCodeAt(0)),M=await Yp(E);let v=c.get(M);if(!v){const C={fileId:"photo-"+(c.size+1),bytes:E.length,sha256:M};v={file:C,dataUrl:p},c.set(M,v),l.files.push(C)}l.photos.push({fileId:v.file.fileId})}let h=w1(s);h||(h={browserId:crypto.randomUUID(),browserKey:qp()},jp(s,M1,h));const u=await Yp(new TextEncoder().encode(JSON.stringify(l))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=b1(s,d);(!xd.test(f==null?void 0:f.shareId)||!S1.test(f==null?void 0:f.managementKey))&&(f={shareId:crypto.randomUUID(),managementKey:qp()},jp(s,d,f));const m={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:_}=await o({action:"begin",...m,manifest:l}),g=new Set(_);for(const{file:E,dataUrl:M}of c.values())g.has(E.fileId)||(a("正在上传照片 "+(g.size+1)+" / "+c.size+"…"),await o({action:"upload",...m,fileId:E.fileId,dataUrl:M}),g.add(E.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...m});return s.removeItem(d),p}catch(_){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(_.message)&&s.removeItem(d),_}}function ib(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var dr={},Ec,$p;function sb(){return $p||($p=1,Ec=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Ec}var bc={},Ji={},Kp;function qs(){if(Kp)return Ji;Kp=1;let n;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Ji.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Ji.getSymbolTotalCodewords=function(i){return t[i]},Ji.getBCHDigit=function(e){let i=0;for(;e!==0;)i++,e>>>=1;return i},Ji.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');n=i},Ji.isKanjiModeEnabled=function(){return typeof n<"u"},Ji.toSJIS=function(i){return n(i)},Ji}var wc={},Zp;function Sd(){return Zp||(Zp=1,(function(n){n.L={bit:1},n.M={bit:0},n.Q={bit:3},n.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return n.L;case"m":case"medium":return n.M;case"q":case"quartile":return n.Q;case"h":case"high":return n.H;default:throw new Error("Unknown EC Level: "+e)}}n.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},n.from=function(i,s){if(n.isValid(i))return i;try{return t(i)}catch{return s}}})(wc)),wc}var Tc,Jp;function rb(){if(Jp)return Tc;Jp=1;function n(){this.buffer=[],this.length=0}return n.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let i=0;i<e;i++)this.putBit((t>>>e-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},Tc=n,Tc}var Ac,Qp;function ob(){if(Qp)return Ac;Qp=1;function n(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return n.prototype.set=function(t,e,i,s){const r=t*this.size+e;this.data[r]=i,s&&(this.reservedBit[r]=!0)},n.prototype.get=function(t,e){return this.data[t*this.size+e]},n.prototype.xor=function(t,e,i){this.data[t*this.size+e]^=i},n.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},Ac=n,Ac}var Cc={},tm;function ab(){return tm||(tm=1,(function(n){const t=qs().getSymbolSize;n.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},n.getPositions=function(i){const s=[],r=n.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(Cc)),Cc}var Pc={},em;function lb(){if(em)return Pc;em=1;const n=qs().getSymbolSize,t=7;return Pc.getPositions=function(i){const s=n(i);return[[0,0],[s-t,0],[0,s-t]]},Pc}var Rc={},nm;function cb(){return nm||(nm=1,(function(n){n.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};n.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},n.from=function(s){return n.isValid(s)?parseInt(s,10):void 0},n.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let u=0;u<r;u++){a=l=0,c=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(d,u),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},n.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},n.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},n.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(i,s,r){switch(i){case n.Patterns.PATTERN000:return(s+r)%2===0;case n.Patterns.PATTERN001:return s%2===0;case n.Patterns.PATTERN010:return r%3===0;case n.Patterns.PATTERN011:return(s+r)%3===0;case n.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case n.Patterns.PATTERN101:return s*r%2+s*r%3===0;case n.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case n.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}n.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,e(s,l,a))},n.getBestMask=function(s,r){const o=Object.keys(n.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),n.applyMask(c,s);const h=n.getPenaltyN1(s)+n.getPenaltyN2(s)+n.getPenaltyN3(s)+n.getPenaltyN4(s);n.applyMask(c,s),h<l&&(l=h,a=c)}return a}})(Rc)),Rc}var Ia={},im;function T1(){if(im)return Ia;im=1;const n=Sd(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Ia.getBlocksCount=function(s,r){switch(r){case n.L:return t[(s-1)*4+0];case n.M:return t[(s-1)*4+1];case n.Q:return t[(s-1)*4+2];case n.H:return t[(s-1)*4+3];default:return}},Ia.getTotalCodewordsCount=function(s,r){switch(r){case n.L:return e[(s-1)*4+0];case n.M:return e[(s-1)*4+1];case n.Q:return e[(s-1)*4+2];case n.H:return e[(s-1)*4+3];default:return}},Ia}var Lc={},go={},sm;function hb(){if(sm)return go;sm=1;const n=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)n[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)n[s]=n[s-255]})(),go.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},go.exp=function(i){return n[i]},go.mul=function(i,s){return i===0||s===0?0:n[t[i]+t[s]]},go}var rm;function ub(){return rm||(rm=1,(function(n){const t=hb();n.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},n.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},n.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=n.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Lc)),Lc}var Ic,om;function db(){if(om)return Ic;om=1;const n=ub();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=n.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=n.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Ic=t,Ic}var Dc={},Fc={},Uc={},am;function A1(){return am||(am=1,Uc.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Uc}var oi={},lm;function C1(){if(lm)return oi;lm=1;const n="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;oi.KANJI=new RegExp(e,"g"),oi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),oi.BYTE=new RegExp(i,"g"),oi.NUMERIC=new RegExp(n,"g"),oi.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+n+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return oi.testKanji=function(l){return s.test(l)},oi.testNumeric=function(l){return r.test(l)},oi.testAlphanumeric=function(l){return o.test(l)},oi}var cm;function Ys(){return cm||(cm=1,(function(n){const t=A1(),e=C1();n.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},n.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},n.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},n.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},n.MIXED={bit:-1},n.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},n.getBestModeForData=function(r){return e.testNumeric(r)?n.NUMERIC:e.testAlphanumeric(r)?n.ALPHANUMERIC:e.testKanji(r)?n.KANJI:n.BYTE},n.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},n.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return n.NUMERIC;case"alphanumeric":return n.ALPHANUMERIC;case"kanji":return n.KANJI;case"byte":return n.BYTE;default:throw new Error("Unknown mode: "+s)}}n.from=function(r,o){if(n.isValid(r))return r;try{return i(r)}catch{return o}}})(Fc)),Fc}var hm;function fb(){return hm||(hm=1,(function(n){const t=qs(),e=T1(),i=Sd(),s=Ys(),r=A1(),o=7973,a=t.getBCHDigit(o);function l(d,f,m){for(let _=1;_<=40;_++)if(f<=n.getCapacity(_,m,d))return _}function c(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let m=0;return d.forEach(function(_){const g=c(_.mode,f);m+=g+_.getBitsLength()}),m}function u(d,f){for(let m=1;m<=40;m++)if(h(d,m)<=n.getCapacity(m,f,s.MIXED))return m}n.from=function(f,m){return r.isValid(f)?parseInt(f,10):m},n.getCapacity=function(f,m,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const g=t.getSymbolTotalCodewords(f),p=e.getTotalCodewordsCount(f,m),E=(g-p)*8;if(_===s.MIXED)return E;const M=E-c(_,f);switch(_){case s.NUMERIC:return Math.floor(M/10*3);case s.ALPHANUMERIC:return Math.floor(M/11*2);case s.KANJI:return Math.floor(M/13);case s.BYTE:default:return Math.floor(M/8)}},n.getBestVersionForData=function(f,m){let _;const g=i.from(m,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,g);if(f.length===0)return 1;_=f[0]}else _=f;return l(_.mode,_.getLength(),g)},n.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;t.getBCHDigit(m)-a>=0;)m^=o<<t.getBCHDigit(m)-a;return f<<12|m}})(Dc)),Dc}var Nc={},um;function pb(){if(um)return Nc;um=1;const n=qs(),t=1335,e=21522,i=n.getBCHDigit(t);return Nc.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;n.getBCHDigit(l)-i>=0;)l^=t<<n.getBCHDigit(l)-i;return(a<<10|l)^e},Nc}var Bc={},kc,dm;function mb(){if(dm)return kc;dm=1;const n=Ys();function t(e){this.mode=n.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},kc=t,kc}var Oc,fm;function gb(){if(fm)return Oc;fm=1;const n=Ys(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(i){this.mode=n.ALPHANUMERIC,this.data=i}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},Oc=e,Oc}var zc,pm;function _b(){if(pm)return zc;pm=1;const n=Ys();function t(e){this.mode=n.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let i=0,s=this.data.length;i<s;i++)e.put(this.data[i],8)},zc=t,zc}var Gc,mm;function vb(){if(mm)return Gc;mm=1;const n=Ys(),t=qs();function e(i){this.mode=n.KANJI,this.data=i}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},Gc=e,Gc}var Hc={exports:{}},gm;function yb(){return gm||(gm=1,(function(n){var t={single_source_shortest_paths:function(e,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,u,d,f,m,_,g;!a.empty();){l=a.pop(),c=l.value,u=l.cost,d=e[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],m=u+f,_=o[h],g=typeof o[h]>"u",(g||_>m)&&(o[h]=m,a.push(h,m),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,i){for(var s=[],r=i;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,i,s){var r=t.single_source_shortest_paths(e,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var i=t.PriorityQueue,s={},r;e=e||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=e.sorter||i.default_sorter,s},default_sorter:function(e,i){return e.cost-i.cost},push:function(e,i){var s={value:e,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};n.exports=t})(Hc)),Hc.exports}var _m;function xb(){return _m||(_m=1,(function(n){const t=Ys(),e=mb(),i=gb(),s=_b(),r=vb(),o=C1(),a=qs(),l=yb();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,E,M){const v=[];let C;for(;(C=p.exec(M))!==null;)v.push({data:C[0],index:C.index,mode:E,length:C[0].length});return v}function u(p){const E=h(o.NUMERIC,t.NUMERIC,p),M=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,C;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),C=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),C=[]),E.concat(M,v,C).sort(function(w,P){return w.index-P.index}).map(function(w){return{data:w.data,mode:w.mode,length:w.length}})}function d(p,E){switch(E){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(E,M){const v=E.length-1>=0?E[E.length-1]:null;return v&&v.mode===M.mode?(E[E.length-1].data+=M.data,E):(E.push(M),E)},[])}function m(p){const E=[];for(let M=0;M<p.length;M++){const v=p[M];switch(v.mode){case t.NUMERIC:E.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:E.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:E.push([v,{data:v.data,mode:t.BYTE,length:c(v.data)}]);break;case t.BYTE:E.push([{data:v.data,mode:t.BYTE,length:c(v.data)}])}}return E}function _(p,E){const M={},v={start:{}};let C=["start"];for(let b=0;b<p.length;b++){const w=p[b],P=[];for(let x=0;x<w.length;x++){const y=w[x],S=""+b+x;P.push(S),M[S]={node:y,lastCount:0},v[S]={};for(let I=0;I<C.length;I++){const T=C[I];M[T]&&M[T].node.mode===y.mode?(v[T][S]=d(M[T].lastCount+y.length,y.mode)-d(M[T].lastCount,y.mode),M[T].lastCount+=y.length):(M[T]&&(M[T].lastCount=y.length),v[T][S]=d(y.length,y.mode)+4+t.getCharCountIndicator(y.mode,E))}}C=P}for(let b=0;b<C.length;b++)v[C[b]].end=0;return{map:v,table:M}}function g(p,E){let M;const v=t.getBestModeForData(p);if(M=t.from(E,v),M!==t.BYTE&&M.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(M)+`.
 Suggested mode is: `+t.toString(v));switch(M===t.KANJI&&!a.isKanjiModeEnabled()&&(M=t.BYTE),M){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}n.fromArray=function(E){return E.reduce(function(M,v){return typeof v=="string"?M.push(g(v,null)):v.data&&M.push(g(v.data,v.mode)),M},[])},n.fromString=function(E,M){const v=u(E,a.isKanjiModeEnabled()),C=m(v),b=_(C,M),w=l.find_path(b.map,"start","end"),P=[];for(let x=1;x<w.length-1;x++)P.push(b.table[w[x]].node);return n.fromArray(f(P))},n.rawSplit=function(E){return n.fromArray(u(E,a.isKanjiModeEnabled()))}})(Bc)),Bc}var vm;function Mb(){if(vm)return bc;vm=1;const n=qs(),t=Sd(),e=rb(),i=ob(),s=ab(),r=lb(),o=cb(),a=T1(),l=db(),c=fb(),h=pb(),u=Ys(),d=xb();function f(b,w){const P=b.size,x=r.getPositions(w);for(let y=0;y<x.length;y++){const S=x[y][0],I=x[y][1];for(let T=-1;T<=7;T++)if(!(S+T<=-1||P<=S+T))for(let L=-1;L<=7;L++)I+L<=-1||P<=I+L||(T>=0&&T<=6&&(L===0||L===6)||L>=0&&L<=6&&(T===0||T===6)||T>=2&&T<=4&&L>=2&&L<=4?b.set(S+T,I+L,!0,!0):b.set(S+T,I+L,!1,!0))}}function m(b){const w=b.size;for(let P=8;P<w-8;P++){const x=P%2===0;b.set(P,6,x,!0),b.set(6,P,x,!0)}}function _(b,w){const P=s.getPositions(w);for(let x=0;x<P.length;x++){const y=P[x][0],S=P[x][1];for(let I=-2;I<=2;I++)for(let T=-2;T<=2;T++)I===-2||I===2||T===-2||T===2||I===0&&T===0?b.set(y+I,S+T,!0,!0):b.set(y+I,S+T,!1,!0)}}function g(b,w){const P=b.size,x=c.getEncodedBits(w);let y,S,I;for(let T=0;T<18;T++)y=Math.floor(T/3),S=T%3+P-8-3,I=(x>>T&1)===1,b.set(y,S,I,!0),b.set(S,y,I,!0)}function p(b,w,P){const x=b.size,y=h.getEncodedBits(w,P);let S,I;for(S=0;S<15;S++)I=(y>>S&1)===1,S<6?b.set(S,8,I,!0):S<8?b.set(S+1,8,I,!0):b.set(x-15+S,8,I,!0),S<8?b.set(8,x-S-1,I,!0):S<9?b.set(8,15-S-1+1,I,!0):b.set(8,15-S-1,I,!0);b.set(x-8,8,1,!0)}function E(b,w){const P=b.size;let x=-1,y=P-1,S=7,I=0;for(let T=P-1;T>0;T-=2)for(T===6&&T--;;){for(let L=0;L<2;L++)if(!b.isReserved(y,T-L)){let U=!1;I<w.length&&(U=(w[I]>>>S&1)===1),b.set(y,T-L,U),S--,S===-1&&(I++,S=7)}if(y+=x,y<0||P<=y){y-=x,x=-x;break}}}function M(b,w,P){const x=new e;P.forEach(function(L){x.put(L.mode.bit,4),x.put(L.getLength(),u.getCharCountIndicator(L.mode,b)),L.write(x)});const y=n.getSymbolTotalCodewords(b),S=a.getTotalCodewordsCount(b,w),I=(y-S)*8;for(x.getLengthInBits()+4<=I&&x.put(0,4);x.getLengthInBits()%8!==0;)x.putBit(0);const T=(I-x.getLengthInBits())/8;for(let L=0;L<T;L++)x.put(L%2?17:236,8);return v(x,b,w)}function v(b,w,P){const x=n.getSymbolTotalCodewords(w),y=a.getTotalCodewordsCount(w,P),S=x-y,I=a.getBlocksCount(w,P),T=x%I,L=I-T,U=Math.floor(x/I),B=Math.floor(S/I),V=B+1,F=U-B,H=new l(F);let Y=0;const J=new Array(I),rt=new Array(I);let Pt=0;const j=new Uint8Array(b.buffer);for(let vt=0;vt<I;vt++){const Ct=vt<L?B:V;J[vt]=j.slice(Y,Y+Ct),rt[vt]=H.encode(J[vt]),Y+=Ct,Pt=Math.max(Pt,Ct)}const Z=new Uint8Array(x);let ot=0,et,dt;for(et=0;et<Pt;et++)for(dt=0;dt<I;dt++)et<J[dt].length&&(Z[ot++]=J[dt][et]);for(et=0;et<F;et++)for(dt=0;dt<I;dt++)Z[ot++]=rt[dt][et];return Z}function C(b,w,P,x){let y;if(Array.isArray(b))y=d.fromArray(b);else if(typeof b=="string"){let U=w;if(!U){const B=d.rawSplit(b);U=c.getBestVersionForData(B,P)}y=d.fromString(b,U||40)}else throw new Error("Invalid data");const S=c.getBestVersionForData(y,P);if(!S)throw new Error("The amount of data is too big to be stored in a QR Code");if(!w)w=S;else if(w<S)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+S+`.
`);const I=M(w,P,y),T=n.getSymbolSize(w),L=new i(T);return f(L,w),m(L),_(L,w),p(L,P,0),w>=7&&g(L,w),E(L,I),isNaN(x)&&(x=o.getBestMask(L,p.bind(null,L,P))),o.applyMask(x,L),p(L,P,x),{modules:L,version:w,errorCorrectionLevel:P,maskPattern:x,segments:y}}return bc.create=function(w,P){if(typeof w>"u"||w==="")throw new Error("No input text");let x=t.M,y,S;return typeof P<"u"&&(x=t.from(P.errorCorrectionLevel,t.M),y=c.from(P.version),S=o.from(P.maskPattern),P.toSJISFunc&&n.setToSJISFunction(P.toSJISFunc)),C(w,y,x,S)},bc}var Vc={},Wc={},ym;function P1(){return ym||(ym=1,(function(n){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let i=e.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+e);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}n.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},n.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},n.getImageWidth=function(i,s){const r=n.getScale(i,s);return Math.floor((i+s.margin*2)*r)},n.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=n.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let f=0;f<c;f++){let m=(d*c+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<c-h&&f<c-h){const g=Math.floor((d-h)/l),p=Math.floor((f-h)/l);_=u[a[g*o+p]?1:0]}i[m++]=_.r,i[m++]=_.g,i[m++]=_.b,i[m]=_.a}}})(Wc)),Wc}var xm;function Sb(){return xm||(xm=1,(function(n){const t=P1();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}n.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),e(u,c,h),u.putImageData(d,0,0),c},n.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=n.render(r,o,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})(Vc)),Vc}var Xc={},Mm;function Eb(){if(Mm)return Xc;Mm=1;const n=P1();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!c&&(c=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=c?e("M",d+o,.5+f+o):e("m",l,0),l=0,c=!1),d+1<r&&s[u+1]||(a+=e("h",h),h=0)):l++}return a}return Xc.render=function(r,o,a){const l=n.getOptions(o),c=r.modules.size,h=r.modules.data,u=c+l.margin*2,d=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',m='viewBox="0 0 '+u+" "+u+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+m+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,g),g},Xc}var Sm;function bb(){if(Sm)return dr;Sm=1;const n=sb(),t=Mb(),e=Sb(),i=Eb();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!n())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=a,a=o,o=l=void 0):u===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=l=void 0):u===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,m){try{const _=t.create(a,l);f(r(_,o,l))}catch(_){m(_)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return dr.create=t.create,dr.toCanvas=s.bind(null,e.render),dr.toDataURL=s.bind(null,e.renderToDataURL),dr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),dr}var wb=bb();const Tb=ib(wb);function _o(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function Ab(n,t=1,e=1){const i=Math.min(255,Math.round(((n==null?void 0:n[0])??.03)*255*t)),s=Math.min(255,Math.round(((n==null?void 0:n[1])??.02)*255*t)),r=Math.min(255,Math.round(((n==null?void 0:n[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${e})`}async function Cb({treeCanvas:n,greeting:t="Merry Christmas",blessing:e={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var x;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(x=document.fonts)!=null&&x.ready&&await Promise.race([document.fonts.ready,new Promise(y=>setTimeout(y,2e3))]).catch(()=>{});const a=Is[s]||Is.classicEmerald,l=a.accent||"#f9dda0",c=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Merry Christmas",d=1080,f=1440,m=document.createElement("canvas");m.width=d,m.height=f;const _=m.getContext("2d",{colorSpace:"srgb"})||m.getContext("2d");if(!_)throw new Error("无法创建海报画布");const g=_.createLinearGradient(0,0,0,f);g.addColorStop(0,"#080510"),g.addColorStop(.5,Ab(a.skyGlow,2.2,1)),g.addColorStop(1,"#05030a"),_.fillStyle=g,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let y=0;y<64;y++){const S=(Math.sin((y+1)*91.37)*43758.5453%1+1)%1,I=(Math.sin((y+1)*37.19)*29183.123%1+1)%1;_.fillStyle=y%3===0?l:"#fff6ee",_.globalAlpha=.16+y%5*.09,_.beginPath(),_.arc(S*d,I*f,1+y%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=l,_.globalAlpha=.42,_.lineWidth=2,_o(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,_o(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const E=68,M=68,v=d-136,C=960;if(_.save(),_o(_,E,M,v,C,28),_.clip(),_.fillStyle="#07050c",_.fillRect(E,M,v,C),n&&n.width&&n.height){const y=Math.max(v/n.width,C/n.height),S=n.width*y,I=n.height*y;_.drawImage(n,E+(v-S)/2,M+(C-I)/2,S,I)}const b=_.createLinearGradient(0,M,0,M+250);b.addColorStop(0,"rgba(6, 4, 12, 0.78)"),b.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=b,_.fillRect(E,M,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,_o(_,E,M,v,C,28),_.stroke(),_.textAlign="center",_.fillStyle=l,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY CHRISTMAS TREE  ✦",d/2,M+44),_.save(),_.shadowColor=l,_.shadowBlur=22,_.fillStyle=c,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,M+112,v-96),_.restore();const w=String((e==null?void 0:e.to)||"").trim();w&&(_.save(),_.shadowColor=l,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(w,d/2,M+172,v-120),_.restore());const P=document.createElement("canvas");return await Tb.toCanvas(P,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",_o(_,68,1072,284,284,20),_.fill(),_.drawImage(P,88,1092,244,244),_.textAlign="left",_.fillStyle=l,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,d-456),m}const ou="galaxy_tree_sharer_name";function Kt(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function Pb(){const n=Kt("div","","tree-share-uploading-card"),t=Kt("div","","tree-share-uploading-head"),e=Kt("span","","tree-share-spinner");e.setAttribute("aria-hidden","true");const i=Kt("span","正在准备上传…","tree-share-uploading-progress");t.append(e,i);const s=Kt("section","","tree-share-notice");s.append(Kt("strong","开源说明与版权声明","tree-share-notice-title"),Kt("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const r=Kt("p");r.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Kt("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const o=Kt("p");return o.append(Kt("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),s.append(r,o),n.append(t,s),{card:n,progress:i}}function fr(n,t,e="tool-btn"){const i=Kt("button",n,e);return i.type="button",i.addEventListener("click",t),i}function Em(){try{return localStorage.getItem(ou)||""}catch{return""}}function Rb(n){try{n?localStorage.setItem(ou,n):localStorage.removeItem(ou)}catch{}}function R1(n=globalThis.window,t=globalThis.navigator){var i,s;const e=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(e)?!0:!!((s=(i=n==null?void 0:n.matchMedia)==null?void 0:i.call(n,"(pointer: coarse)"))!=null&&s.matches)}function Lb(n,t,e){return n!=null&&n.toBlob?new Promise(i=>{n.toBlob(s=>i(s||null),t,e)}):Promise.resolve(null)}function L1(n,t=globalThis.navigator){if(!n||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[n]})}catch{return!1}}function Ib({blob:n,file:t,filename:e,mobile:i=R1(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(L1(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!n)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(n),l=r.createElement("a");return l.href=a,l.download=e,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class Db{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",e=>{this.closeButton.disabled&&e.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享圣诞树");const t=this.getTree(),e=Kt("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Kt("label","","blessing-field");i.append(Kt("span","分享者署名（选填，将印在海报上）"));const s=Kt("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=Em(),i.append(s);const r=Kt("div","","photo-grid tree-share-selection"),o=t.photos.map((u,d)=>{const f=Kt("label","","photo-thumb-card"),m=Kt("input");m.type="checkbox",m.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),m.checked=d<dn;const _=Kt("img");return _.src=u,_.alt="",_.loading="lazy",f.append(_,m),r.append(f),m}),a=Kt("div","","tree-share-form"),l=Kt("div","","photo-modal-actions"),c=fr("上传并生成分享海报",async()=>{var _;const u=t.photos.filter((g,p)=>o[p].checked),d=s.value.trim();Rb(d),c.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(g=>{g.disabled=!0});const{card:f,progress:m}=Pb();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const g=(_=t.captureTree)==null?void 0:_.call(t),p=await nb({...t,photos:u},{onProgress:E=>{m.textContent=E}});await this.showLink(p,{greeting:t.greeting,blessing:t.blessing,sharerName:d,themeId:t.themeId,photoCount:u.length,treeCanvas:g})}catch(g){f.remove(),a.classList.remove("hidden"),this.status.textContent=g.message}finally{this.closeButton.disabled=s.disabled=!1,o.forEach(g=>{g.disabled=!1}),c.disabled=!1}},"tool-btn active"),h=()=>{const u=o.filter(d=>d.checked).length;t.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+dn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",c.textContent=u>0?"上传并生成分享海报":"生成分享海报",c.disabled=u>dn};r.addEventListener("change",h),l.append(c),t.photos.length?a.append(e,i,r,l):a.append(e,i,l),this.content.append(a),h()}async showLink(t,e={}){var l;this.open("圣诞树分享海报");const i=Md(t),s=Kt("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=Kt("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Kt("div","","photo-modal-actions"),a=Kt("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(fr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await Cb({treeCanvas:e.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:e.greeting??c.greeting,blessing:e.blessing??c.blessing,sharerName:e.sharerName??Em(),themeId:e.themeId??c.themeId,photoCount:e.photoCount??c.photos.length,shareUrl:i}),u=R1(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,m=u?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",_=Kt("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河圣诞树分享海报";const g=await Lb(h,d,f),p=g&&typeof File<"u"?new File([g],m,{type:d}):null,E=u&&L1(p),v=fr(u?E?"保存到相册":"长按海报存相册":"保存海报",async()=>{var b;const C=await Ib({blob:g,file:p,filename:m,mobile:u});this.status.textContent=C.message,C.outcome==="long-press"&&((b=_.scrollIntoView)==null||b.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=E?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=E?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=w1();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const e=await sl({action:"list",...t}),i=Kt("div","","tree-share-history"),s=Kt("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await sl({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of e.shares){const a=Kt("section","","tree-share-history-row"),l=Kt("div","","photo-modal-actions"),c=o.kind==="published";a.append(Kt("strong",o.greeting),Kt("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(fr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(fr(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}e.cleanupPending&&s.append(fr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=e.shares.length?"":"此浏览器没有可管理的分享。"}catch(e){this.status.textContent=e.message}finally{this.closeButton.disabled=!1}}}const Ed=1.7,au=4,Fb=2.36,bm="#ffd082",Ub="#fff7e2",Vr=n=>Math.max(0,Math.min(1,n)),Nb=n=>1-(1-Vr(n))**3,wm=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function vo(n){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,Ub),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function Po(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}const lu=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function Bb(n,t,e,i){if(i(n)<=t*1.18)return[n];const s=Array.from(n);let r=[n],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?e*1.35:0);u<o&&(o=u,r=[l,c])}return r}function kb(n,t,e,i,s){const r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=lu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,u)=>{const d=n.height/2+(u-(e.length-1)/2)*r;t.fillText(h,n.width/2,d),t.strokeText(h,n.width/2,d)});const a=t.getImageData(0,0,n.width,n.height).data,l=[],c=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=c)for(let u=0;u<n.width;u+=c)a[(Math.floor(h)*n.width+Math.floor(u))*4+3]>120&&l.push([u-n.width/2+(Math.random()-.5)*c,h-n.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function Ob(n,t,e,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=M=>r.measureText(M).width,a=Math.min(e*(e>=820?.076:.125),i*.132,118),l=e*.86;r.font=lu(a);const c=[n,t].filter(Boolean).map(M=>Bb(M,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((M,v)=>M+v.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=lu(d);const f=c.map(M=>Math.max(...M.map(o))),m=c.map((M,v)=>kb(s,r,M,d,f[v])),_=m.length>1?d*.3:0,g=u*d*1.18+_;let E=i*.49-g/2;for(const M of m)M.y=E+M.height/2,E+=M.height+_;return m}function ts(n,t,e,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),m=Math.random(),_=u?.27+m*.44:.75+m*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Ed-.8),size:u?2.5+m*2.5:4+m*3.5,seed:m,core:u}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:l}}function zb(n,t){const e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.72:.86)+.31*o;return ts(l,c,h,u,d,f,t?42:62)})}const Gb=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,Tm=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function Hb(n,t,e,i,s,r,o){const a=Nb(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),c),n.lineTo(e-14*(1-a),c+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,Po(n,o,e-11*(1-a),c+h*5,7-h*.8)}function Am(n,t,e,i,s,r=Gb(t,i,s)){const o=e-t.start;if(o<-.56||o>=Ed)return;const a=t.x*i,l=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){Hb(n,o,a,l,s,t.color,t.sprite);return}const c=Tm(r,o),h=Tm(r,o-.11),u=o*o*44,d=1-Vr(o/.21);d>0&&(n.globalAlpha=d*.9,Po(n,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const m=a+f.vx*c,_=l+f.vy*c+u,g=Vr((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));n.globalAlpha=g*.53,n.beginPath(),n.moveTo(a+f.vx*h,l+f.vy*h+u-o*9),n.lineTo(m,_),n.stroke(),n.globalAlpha=g,Po(n,t.sprite,m,_,f.size),f.core&&f.seed>.65&&o>.27&&(n.globalAlpha=g*.7,Po(n,t.sprite,m+f.vx*8,_+9+o*10,2.8))}}function Vb(n,t,e,i,s,r,o,a){const l=r?0:Vr((i-au+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;n.fillStyle=o.textColor;for(const d of t)for(const[f,m,_]of d.points){const g=_*Math.PI*2,p=e/2+f*h+Math.cos(g)*l*38,E=u+(d.y+m-u)*h+(16+Math.sin(g)*31)*l,M=.9+_*.8,v=r?.94:.72+.27*Math.cos(i*5+_*31);n.globalAlpha=Math.min(1,s*v*(1+.26*c)),n.fillRect(p-M*.5,E-M*.5,M,M),_>.93&&Po(n,a,p,E,3.8+c*2)}}function Cm(n,t,e,i){const s=t-n.start;if(s<-.56||s>=Ed)return;const r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}class Wb{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){e();return}const r=wm(t.sender,16),o=wm(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=vo("#ffb54b"),c=vo("#ff826f"),h=vo("#a2bbff"),u=vo("#e9a9ff"),d=a?[]:i?zb([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ts(.17,.25,.54,"#ffc877",l,1.03),ts(.8,.21,.72,"#b9caff",h,.94),ts(.31,.4,.94,"#ffad92",c,.85),ts(.71,.43,1.14,bm,l,1.06),ts(.105,.51,1.47,"#b9caff",h,.69),ts(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:ts(.5,.49,i?d.at(-1).start+.95:Fb,bm,l,1,304),m=f?f.start+.3:0;let _=0,g=0,p,E,M,v,C=0,b=!1;const w=P=>{if(E!==void 0&&(C+=Math.min(.12,(P-E)/1e3)),E=P,C>=m+au){this.cancel(),e();return}const x=this.canvas.clientWidth||window.innerWidth,y=this.canvas.clientHeight||window.innerHeight;if(x!==_||y!==g){_=x,g=y;const T=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(x*T),this.canvas.height=Math.round(y*T),s.setTransform(T,0,0,T,0,0),p=Ob(r,o,x,y)}const S=this.getTheme();S!==M&&(M=S,v=vo(M.accent),f&&(f.color=M.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,_,g);const I=C-m;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const L of d)Cm(L,C,!1,this.onSound),Am(s,L,C,_,g);const T=Math.min(_*.47,g*.59,460);Cm(f,C,!0,this.onSound),Am(s,f,C,_,g,T)}if(I>=0){b||(b=!0,this.onSound("chime"));const L=(a?1:.48+.52*Vr(I/.22))*Vr((au-I)/1.05);Vb(s,p,_,I,L,a,M,v)}this.frame=requestAnimationFrame(w)};this.frame=requestAnimationFrame(w)}}const Pm="galaxy_tree_greeting",Rm="galaxy_tree_blessing",Da="Merry Christmas",Ci={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"]};class Xb{constructor({experience:t,handController:e,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,l;if(this.experience=t,this.handController=e,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnStarRain=document.getElementById("btn-star-rain"),this.btnFormPhoto=document.getElementById("btn-form-photo"),this.photoFormModal=document.getElementById("photo-form-modal"),this.photoFormGrid=document.getElementById("photo-form-grid"),this.photoFormEmpty=document.getElementById("photo-form-empty"),this.btnFormHeart=document.getElementById("btn-form-heart"),this.btnFormRing=document.getElementById("btn-form-ring"),this.btnFormSpiral=document.getElementById("btn-form-spiral"),this.formButtons=[["HEART",this.btnFormHeart],["RING",this.btnFormRing],["SPIRAL",this.btnFormSpiral]].filter(([,c])=>c),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.cardShapeGroup=document.getElementById("card-shape-group"),this.cardCountGroup=document.getElementById("card-count-group"),this.cardScale=document.getElementById("card-scale"),this.cardScaleValue=document.getElementById("card-scale-value"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new Wb(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(c,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(c,h)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(Pm))||Da,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncCardShapeUI(),this.syncCardCountUI(),this.syncStarRainUI(),this.syncCardScaleUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(a=this.sound)==null?void 0:a.setOnChange)==null||l.call(a,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const c=document.getElementById("make-own-tree");c.href=Md(),c.classList.remove("hidden");for(const h of s.photos)this.experience.photoWall.addPhoto({id:h.id,dataUrl:h.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new Db(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(c=>c.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(Rm);if(t){const e=JSON.parse(t),i=typeof(e==null?void 0:e.to)=="string"?e.to:Ci.to,s=Array.isArray(e==null?void 0:e.lines)?e.lines.filter(r=>typeof r=="string"):Ci.lines;if(i||s.length)return{to:i,lines:s,sender:typeof e.sender=="string"?e.sender:"",fireworkText:typeof e.fireworkText=="string"?e.fireworkText:""}}}catch{}return{to:Ci.to,lines:[...Ci.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:e,lines:i,sender:s,fireworkText:r}=this.blessing,o=e.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Da||o&&o!==Ci.to||a&&a!==Ci.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const e=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(e))}_preloadBlessingFonts(t=this.blessing){var r;const e=this._getBlessingChars(t),i=e.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(e.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,e=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},e);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var e;!!this.openingPlaying!==t&&(this.openingPlaying=t,(e=this.onOpeningPlaybackChange)==null||e.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,e=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||e.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this._setOpeningPlaying(!1)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of rM){const e=Is[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=e.swatch,i.title=e.name,i.setAttribute("aria-label",`切换${e.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · 手势：转手转场景、平移移光标 · v21e"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}showSystemNotice(t,e=9e3){this._showToast(t,e)}_showToast(t,e=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},e))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",e=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(e,4500)}applyThemeUI(t){const e=Is[t];if(!e)return;const i=document.documentElement.style;i.setProperty("--accent",e.accent),i.setProperty("--accent-soft",e.accentSoft),i.setProperty("--greeting-color",e.textColor),i.setProperty("--greeting-shadow",e.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}setBlessingVisible(t){this.introPoetry&&this.introPoetry.classList.toggle("is-suppressed",!t)}_openPhotoForm(){var e;if(!this.photoFormModal||!this.photoFormGrid)return;this.photoFormGrid.replaceChildren();const t=this.experience.photoWall.items||[];(e=this.photoFormEmpty)==null||e.classList.toggle("hidden",t.length>0);for(const i of t){if(!i.dataUrl&&!i.url)continue;const s=document.createElement("button");s.type="button";const r=document.createElement("img");r.src=i.dataUrl||i.url,r.alt="用这张照片做形态",s.appendChild(r),s.addEventListener("click",async()=>{this._closePhotoForm(),await this.experience.applyPhotoForm(i.dataUrl||i.url,i.kind==="video"),this.syncModeUI()}),this.photoFormGrid.appendChild(s)}this.photoFormModal.classList.remove("hidden")}_closePhotoForm(){var t;(t=this.photoFormModal)==null||t.classList.add("hidden")}syncModeUI(){const t=this.experience.mode==="SCATTER",e=this.experience.mode==="FOCUS",i=t||e;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i);for(const[s,r]of this.formButtons){const o=this.experience.formId===s;r.classList.toggle("active",o),r.setAttribute("aria-pressed",String(o))}}_toggleForm(t){var i;const e=this.experience.formId===t?"TREE":t;this.experience.setForm(e),this.syncModeUI(),(i=this.sound)==null||i.playSfx("gather")}syncStarRainUI(){this.btnStarRain&&this.btnStarRain.setAttribute("aria-pressed",String(!!this.experience.starRain))}syncCardScaleUI(){if(!this.cardScale)return;const t=this.experience.photoWall.photoScale;this.cardScale.value=String(t),this.cardScaleValue&&(this.cardScaleValue.textContent=`${t.toFixed(2).replace(/0$/,"")}×`)}syncCardCountUI(){if(!this.cardCountGroup)return;const t=this.experience.photoWall.portraitSlots;for(const e of this.cardCountGroup.querySelectorAll("[data-count]"))e.classList.toggle("active",Number(e.dataset.count)===t)}syncCardShapeUI(){if(!this.cardShapeGroup)return;const t=this.experience.photoWall.cardShape;for(const e of this.cardShapeGroup.querySelectorAll("[data-shape]"))e.classList.toggle("active",e.dataset.shape===t)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:e,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",l=e!==void 0?` · ${e} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,e){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),e&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const e of t)e.kind==="video"&&e.blob?this.experience.photoWall.addPhoto({id:e.id,kind:"video",url:URL.createObjectURL(e.blob)}):this.experience.photoWall.addPhoto(e);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r,o;const t=this.experience.photoWall.items,e=t.length;if(this.photoBadge.textContent=String(e),this.photoBadge.classList.toggle("hidden",e===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${e} / ${dn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=e>=dn),e>=dn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，如需更换请先删除已有照片。`):e<dn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!e){const a=document.createElement("div");a.className="photo-empty",a.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(a);return}for(const a of t){const l=document.createElement("div");l.className="photo-thumb-card",l.title="点击在 3D 场景中聚焦观赏";let c;a.kind==="video"||(o=this.experience.photoWall.videoEls)!=null&&o.has(a.id)?(c=document.createElement("video"),c.src=a.url||a.dataUrl,c.muted=!0,c.playsInline=!0,c.preload="metadata",c.muted=!0):(c=document.createElement("img"),c.src=a.dataUrl||a.url,c.alt="照片挂件");const h=document.createElement("button");h.type="button",h.className="photo-thumb-del",h.textContent="×",h.title="删除照片",h.addEventListener("click",async u=>{var d;u.stopPropagation(),await((d=this.photoStore)==null?void 0:d.remove(a.id)),this.experience.photoWall.removePhoto(a.id),this.experience.focusedPhotoId===a.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),l.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(a.id),this.syncModeUI()}),l.appendChild(c),this.shared||l.appendChild(h),this.photoGrid.appendChild(l)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var e,i;this.camCollapsed=!!t,(e=this.camHud)==null||e.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:e,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||e||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(e&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,e){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!e),e||this.updateReticle({visible:!1})}updateReticle({visible:t,x:e=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(e*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Da,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),e=document.createRange();e.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(e)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const e=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=e||Da,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(Pm,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Lr();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),e=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||e,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",e),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":e?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=e?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var e;const t=await((e=this.sound)==null?void 0:e.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Lr()){g0();return}if(!p0()){this._showFullscreenFallbackTip();return}m0().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const e=this.btnToolbarHide.closest(".toolbar"),i=t?e.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,e.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var e,i,s,r,o,a,l,c,h,u,d,f,m,_,g,p,E,M,v,C,b,w,P,x,y,S,I;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(e=this.btnReplay)==null||e.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var L;const T=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(T),this.syncModeUI(),(L=this.sound)==null||L.playSfx(T==="SCATTER"?"explode":"gather")});for(const[T,L]of this.formButtons)L.addEventListener("click",()=>this._toggleForm(T));(i=this.btnFormPhoto)==null||i.addEventListener("click",()=>this._openPhotoForm()),(s=document.getElementById("photo-form-close"))==null||s.addEventListener("click",()=>this._closePhotoForm());const t=document.getElementById("photo-form-input");(r=document.getElementById("photo-form-file"))==null||r.addEventListener("click",()=>t==null?void 0:t.click()),t==null||t.addEventListener("change",async T=>{var V;const L=(V=T.target.files)==null?void 0:V[0];if(T.target.value="",!L)return;const U=URL.createObjectURL(L),B=L.type.startsWith("video/");this._closePhotoForm(),await this.experience.applyPhotoForm(U,B),this.syncModeUI()}),(o=this.photoFormModal)==null||o.addEventListener("click",T=>{T.target===this.photoFormModal&&this._closePhotoForm()}),(a=this.btnStarRain)==null||a.addEventListener("click",()=>{this.experience.setStarRain(!this.experience.starRain),this.syncStarRainUI()}),(l=this.cardScale)==null||l.addEventListener("input",()=>{const T=Number(this.cardScale.value);this.experience.photoWall.setPhotoScale(T),this.syncCardScaleUI()}),(c=this.cardCountGroup)==null||c.addEventListener("click",T=>{var U;const L=T.target.closest("[data-count]");L&&(this.experience.photoWall.setPortraitSlots(Number(L.dataset.count)),this.syncCardCountUI(),(U=this.sound)==null||U.playSfx("flip"))}),(h=this.cardShapeGroup)==null||h.addEventListener("click",T=>{var U;const L=T.target.closest("[data-shape]");L&&(this.experience.photoWall.setCardShape(L.dataset.shape),this.syncCardShapeUI(),(U=this.sound)==null||U.playSfx("flip"))}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",T=>{this.experience.setQuality(T.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(u=this.btnCamCollapse)==null||u.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(d=this.btnPhotos)==null||d.addEventListener("click",()=>this.openPhotoModal()),(f=this.btnBlessing)==null||f.addEventListener("click",()=>this.openBlessingModal()),(m=this.poetryLetter)==null||m.addEventListener("click",()=>this.openBlessingModal()),(_=this.btnBlessingClose)==null||_.addEventListener("click",()=>this.closeBlessingModal()),(g=this.btnBlessingCancel)==null||g.addEventListener("click",()=>this.closeBlessingModal()),(p=this.blessingModal)==null||p.addEventListener("click",T=>{T.target===this.blessingModal&&this.closeBlessingModal()}),(E=this.btnBlessingReset)==null||E.addEventListener("click",()=>{this.inputBlessingTo.value=Ci.to,this.inputBlessingBody.value=Ci.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(M=this.btnBlessingSave)==null||M.addEventListener("click",()=>{const T=this.inputBlessingTo.value.trim(),L=this.inputBlessingBody.value.split(/\r?\n/).map(U=>U.trim()).filter(Boolean);this.blessing={...T||L.length?{to:T,lines:L}:Ci,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(Rm,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(v=this.btnPhotoClose)==null||v.addEventListener("click",()=>this.closePhotoModal()),(C=this.photoModal)==null||C.addEventListener("click",T=>{T.target===this.photoModal&&this.closePhotoModal()}),(b=this.btnPhotoUpload)==null||b.addEventListener("click",()=>this.photoInput.click()),(w=this.photoInput)==null||w.addEventListener("change",async T=>{var H,Y;const L=Array.from(T.target.files||[]);if(T.target.value="",!L.length)return;const U=Math.max(0,dn-this.experience.photoWall.items.length);if(U<=0){this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const B=L.slice(0,U),V=L.length-B.length;let F=0;for(const J of B){if(this.experience.photoWall.items.length>=dn)break;try{const rt=`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;if(J.type.startsWith("video/")){await((H=this.photoStore)==null?void 0:H.add({id:rt,kind:"video",mime:J.type,blob:J,name:J.name})),this.experience.photoWall.addPhoto({id:rt,kind:"video",url:URL.createObjectURL(J)}),F+=1;continue}const Pt=await x1(J),j={id:rt,...Pt};await((Y=this.photoStore)==null?void 0:Y.add(j)),this.experience.photoWall.addPhoto(j),F++}catch(rt){console.warn("Upload photo skipped:",rt)}}V>0?this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，已添加前 ${F} 张（超出 ${V} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(P=this.btnPhotoClear)==null||P.addEventListener("click",async()=>{var T;await((T=this.photoStore)==null?void 0:T.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var L;const T=this.experience.mode;this.experience.resetView(),this.syncModeUI(),T!=="TREE"&&((L=this.sound)==null||L.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(x=this.btnToolbarHide)==null||x.addEventListener("click",()=>this.setToolbarHidden(!0)),(y=this.btnToolbarShow)==null||y.addEventListener("click",()=>this.setToolbarHidden(!1)),(S=this.btnSound)==null||S.addEventListener("click",()=>{var T;return(T=this.sound)==null?void 0:T.toggle()}),(I=this.btnMusicNext)==null||I.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",T=>{T.key==="Enter"?(T.preventDefault(),this._finishEditGreeting(!0)):T.key==="Escape"&&(T.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",T=>{var B,V,F,H,Y;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(T.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const L=(B=document.activeElement)==null?void 0:B.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(L))return;const U=T.key.toLowerCase();if(T.code==="Space"){if(L==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;T.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(U==="x"||U==="2"){const J=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(J),this.syncModeUI(),(V=this.sound)==null||V.playSfx(J==="SCATTER"?"explode":"gather")}else if(U==="t"||U==="1"){const J=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),J!=="TREE"&&((F=this.sound)==null||F.playSfx("gather"))}else if(U==="3")this._toggleForm("HEART");else if(U==="4")this._toggleForm("RING");else if(U==="5")this._toggleForm("SPIRAL");else if(U==="r"){const J=this.experience.mode;this.experience.resetView(),this.syncModeUI(),J!=="TREE"&&((H=this.sound)==null||H.playSfx("gather"))}else U==="i"?(this.experience.replayIntro(),this.syncModeUI()):U==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():U==="f"?this._toggleFullscreen():U==="h"?this.setToolbarHidden(!this.toolbarHidden):U==="m"?(Y=this.sound)==null||Y.toggle():U==="n"&&this._switchTrack()})}}const Lm=[{name:"周杰伦 - 圣诞星 (feat. 杨瑞代)",url:"/audio/track-1.flac"},{name:"阿耶奈 - 多少回忆雪化作泪滴",url:"/audio/track-2.flac"}];class qb{constructor(t){var e,i,s,r;this.sound=t,this.panel=document.getElementById("music-panel"),this.list=document.getElementById("music-list"),this.input=document.getElementById("music-input"),this.importBtn=document.getElementById("music-import"),this.closeBtn=document.getElementById("music-close"),this.openBtn=document.getElementById("btn-music"),!(!this.panel||!this.list)&&(this.custom=[],this.playing={kind:"builtin",index:-1},this.audio=new Audio,this.audio.loop=!0,(e=this.openBtn)==null||e.addEventListener("click",()=>this.open()),(i=this.closeBtn)==null||i.addEventListener("click",()=>this.close()),this.panel.addEventListener("click",o=>{o.target===this.panel&&this.close()}),(s=this.importBtn)==null||s.addEventListener("click",()=>{var o;return(o=this.input)==null?void 0:o.click()}),(r=this.input)==null||r.addEventListener("change",o=>{const a=Array.from(o.target.files||[]);o.target.value="";for(const l of a)l.type.startsWith("audio/")&&this.custom.push({name:l.name.replace(/\.[^.]+$/,""),url:URL.createObjectURL(l)});this.render()}),this.render(),this._startEnergyLoop())}_startEnergyLoop(){const t=()=>{window.__musicEnergy=this._sampleEnergy(),this._energyRaf=requestAnimationFrame(t)};t()}_ensureAnalyser(){if(this.analyser)return;const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.audioCtx=new t;const e=this.audioCtx.createMediaElementSource(this.audio),i=this.audioCtx.createAnalyser();i.fftSize=512,i.smoothingTimeConstant=.82,e.connect(i),i.connect(this.audioCtx.destination),this.analyser=i,this.freq=new Uint8Array(i.frequencyBinCount)}catch{this.analyser=null}}_sampleEnergy(){if(!this.analyser||this.audio.paused)return 0;this.analyser.getByteFrequencyData(this.freq);let t=0;const e=Math.min(12,this.freq.length);for(let i=0;i<e;i++)t+=this.freq[i];return Math.min(1,t/(e*190))}startDefault(){this.startedDefault||(this.startedDefault=!0,this.playBuiltin(0))}duckForVideo(t){t?(this._wasPlaying=!this.audio.paused,this._wasPlaying&&this.audio.pause()):this._wasPlaying&&(this._wasPlaying=!1,this.audio.play().catch(()=>{}))}open(){this.panel&&(this.render(),this.panel.classList.remove("hidden"))}close(){var t;(t=this.panel)==null||t.classList.add("hidden")}_stopCustom(){this.audio.paused||this.audio.pause(),this.audio.removeAttribute("src")}playBuiltin(t){var i,s,r,o;const e=Lm[t];e&&(this.sound&&((s=(i=this.sound).stopMusicPlayback)==null||s.call(i),this.sound.enabled=!1),this._ensureAnalyser(),(o=(r=this.audioCtx)==null?void 0:r.resume)==null||o.call(r),this.audio.src=e.url,this.audio.play().catch(()=>{}),this.playing={kind:"builtin",index:t},this.render())}playCustom(t){var i,s,r,o;const e=this.custom[t];e&&((s=(i=this.sound)==null?void 0:i.stopMusicPlayback)==null||s.call(i),this.sound&&(this.sound.enabled=!1),this._ensureAnalyser(),(o=(r=this.audioCtx)==null?void 0:r.resume)==null||o.call(r),this.audio.src=e.url,this.audio.play().catch(()=>{}),this.playing={kind:"custom",index:t},this.render())}render(){this.list&&(this.list.replaceChildren(),Lm.forEach((t,e)=>{this.list.appendChild(this._row(t.name,"builtin",e))}),this.custom.forEach((t,e)=>{this.list.appendChild(this._row(t.name,"custom",e))}))}_row(t,e,i){const s=document.createElement("li"),r=this.playing.kind===e&&this.playing.index===i;r&&s.classList.add("is-playing");const o=document.createElement("span");o.textContent=t;const a=document.createElement("button");return a.type="button",a.textContent=r?"播放中":"播放",a.addEventListener("click",()=>{e==="builtin"?this.playBuiltin(i):this.playCustom(i)}),s.append(o,a),s}}const Ss=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],Yb="./audio/fireworks/",jb={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},qc=(n,t,e)=>Math.max(t,Math.min(e,n)),$b="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function Kb(n,t){return new Promise((e,i)=>{const s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}class Zb{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Ss[this.currentTrackIdx]||Ss[0]}selectTrack(t){const e=Number(t)||0;e!==this.currentTrackIdx&&(this.currentTrackIdx=(e%Ss.length+Ss.length)%Ss.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),this.ensureAudio(),this._emitChange())}get tracks(){return Ss}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const e=(t=globalThis.navigator)==null?void 0:t.audioSession;e&&e.type!=="playback"&&(e.type="playback")}catch{}}_primeIOSAudio(t){var e,i,s,r,o;if(!((e=globalThis.navigator)!=null&&e.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio($b);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const e=this._getAudioContextCtor();if(!e)return null;this._configureAudioSession();const i=new e;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const e=[];for(const[i,s]of Object.entries(jb))for(const r of s)e.push(globalThis.fetch(Yb+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?Kb(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),e&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=qc(e,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.48,e+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.9,e+.8)},t*1e3)}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=qc(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+e+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+e+.02),[h,u]}playWarmPad(t,e=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:e=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){const o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",l={pan:qc(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const e=this._isIOS();if(e&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(e&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%Ss.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var e,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((e=this.ctx)==null?void 0:e.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const Yc=document.getElementById("scene"),cu=document.getElementById("webgl-error"),I1=document.getElementById("webgl-error-title"),D1=document.getElementById("webgl-error-text"),Xa=new URL(location.href).searchParams.get("s"),Jb="";let ai;function F1(n){var i,s;if(D1.textContent=n,cu.classList.remove("hidden"),Xa===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const e=document.createElement("a");if(e.href=Md(),e.className="tool-btn",e.textContent="制作我的圣诞树",I1.textContent=(ai==null?void 0:ai.greeting)||"无法打开圣诞树分享",t.replaceChildren(),ai){const r=document.createElement("p");r.textContent=[(i=ai.blessing)==null?void 0:i.to,...((s=ai.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of ai.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(e)}async function Qb(){var w,P,x,y;const n=new Zb({deferStart:!0});let t=!1;const e=S=>{var I,T;(T=(I=S.target)==null?void 0:I.closest)!=null&&T.call(I,"#btn-sound, #btn-music-next, #btn-music")||(n.unlock({fromGesture:!0}),t||(t=!0,_==null||_.startDefault()))};for(const S of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(S,e,{capture:!0,passive:!0});const i=()=>n.unlock({fromGesture:!0});typeof((w=window.WeixinJSBridge)==null?void 0:w.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},i):document.addEventListener("WeixinJSBridgeReady",i,{once:!0}),document.addEventListener("visibilitychange",()=>n.setPageHidden(document.hidden)),Xa!==null&&(I1.textContent="正在打开圣诞树分享",D1.textContent="正在读取照片和祝福…",cu.classList.remove("hidden"),ai=await tb(Xa),cu.classList.add("hidden"));let s=null,r,o=null,a=!1,l=0,c=0,h=0;const u=()=>r==null?void 0:r.setPlaying(!f.introCompleted||!!(s!=null&&s.openingPlaying)||f.photoFireworks.playing),d=ai?null:new ZE,f=new tS(Yc,{onStatus:S=>s==null?void 0:s.updateStatus(S),onError:S=>F1(S),onSpark:()=>{var S;return n.playSpark((((S=f._ndc)==null?void 0:S.x)||0)*.65)},onFireworkSound:(S,I)=>n.playFireworkEvent(S,I),onFirstFrame:()=>{n.markSceneReady(),setTimeout(()=>{n.isPendingUnlock&&(s==null||s.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),s==null||s.cancelIntroPoetry(),u()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{s==null||s.playIntroPoetry(),u(),setTimeout(()=>o==null?void 0:o(),600),m.schedulePreload()},onFocusChange:S=>{s==null||s.syncModeUI(),S&&n.playSfx("flip")},onReticleUpdate:S=>s==null?void 0:s.updateReticle(S),onCanvasTap:()=>r==null?void 0:r.toggleControls(),onPhotoFireworksChange:(S,I)=>{s==null||s.syncPhotoFireworksUI(S,I),u()},playFireworksWithoutPhotos:S=>s.playFireworksWithoutPhotos(S)}),m=new jE({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:S=>s==null?void 0:s.handleCamState(S),onGestureLabel:(S,I)=>s==null?void 0:s.handleGestureLabel(S,I),onFireworksGesture:()=>s==null?void 0:s.startFireworks(),onModeCommand:S=>{if(!f.photoFireworks.playing){if(S==="HEART"||S==="RING"||S==="SPIRAL"){const I=f.formId===S?"TREE":S;f.setForm(I),s==null||s.syncModeUI(),n.playSfx("gather");return}if(S==="SCATTER"){if(f.mode==="FOCUS"||f.mode==="SCATTER")return;f.setMode("SCATTER"),s==null||s.syncModeUI(),n.playSfx("explode");return}(f.mode!=="TREE"||f.formId!=="TREE")&&(f.setMode("TREE"),s==null||s.syncModeUI(),n.playSfx("gather"))}},hasPhotos:()=>f.mode==="SCATTER"&&f.photoWall.hasVisiblePhotos(),onPinchGrab:()=>{},onPinchRelease:()=>f.releasePinchedPhoto(),onPinchSpark:(S,I)=>{f.triggerSparkAtNDC(S,I)},onFrame:(S,I)=>{var L,U,B,V,F;if(S.pinching&&!a){a=!0;const H=performance.now();if(H-l<900){l=0;try{const Y=f.captureScreenshot(((L=document.getElementById("greeting"))==null?void 0:L.textContent)||"",""),J=Y.toDataURL("image/jpeg",.9),rt=`shot-${Date.now()}`;f.photoWall.addPhoto({id:rt,dataUrl:J}),(V=(U=d==null?void 0:d.add)==null?void 0:(B=U.call(d,{id:rt,dataUrl:J,width:Y.width,height:Y.height})).catch)==null||V.call(B,()=>{}),n.playSfx("flip")}catch{}}else l=H}else S.pinching||(a=!1);const T=performance.now();if(S.frame){c=c||T;const H=Number(localStorage.getItem("gx-shot-interval")||4e3);if(T-h>H&&T-c>600){h=T;try{const J=f.captureScreenshot(((F=document.getElementById("greeting"))==null?void 0:F.textContent)||"","").toDataURL("image/jpeg",.9),rt=`frame-${Date.now()}`;f.photoWall.addPhoto({id:rt,dataUrl:J}),n.playSfx("flip")}catch{}}}else c=0;f.applyHandInput(S,I)}});f.onFormChange=S=>{s==null||s.setBlessingVisible(S==="TREE"&&f.mode==="TREE")};const _=new qb(n);window.__duckMusic=S=>_.duckForVideo(S),(P=document.getElementById("btn-letter"))==null||P.addEventListener("click",()=>{var B,V;const S=document.getElementById("letter-edit"),I=document.getElementById("letter-edit-text");if(!S||!I)return;let T="";try{T=localStorage.getItem("gx-letter-body")||""}catch{T=""}I.value=T.trim()||window.__letterText||"",S.hidden=!1,requestAnimationFrame(()=>S.classList.add("is-shown")),I.focus();const L=()=>{S.classList.remove("is-shown"),setTimeout(()=>{S.hidden=!0},220)},U=()=>{const F=(I.value||"").split(`
`).map(Y=>Y.trimEnd()).slice(0,12),H=F.join(`
`);window.__letterText=H;try{localStorage.setItem("gx-letter-body",H)}catch{}f.letter&&f.rebuildLetter(F.filter(Y=>Y.length)),L()};(B=document.getElementById("letter-edit-save"))==null||B.addEventListener("click",U,{once:!0}),(V=document.getElementById("letter-edit-cancel"))==null||V.addEventListener("click",L,{once:!0})});const g=S=>new Promise(I=>{const T=new FileReader;T.onload=()=>I(String(T.result).split(",")[1]||""),T.onerror=()=>I(""),T.readAsDataURL(S)});(x=document.getElementById("btn-backup"))==null||x.addEventListener("click",async()=>{var I;const S=document.getElementById("btn-backup");S&&(S.textContent="打包中");try{const T=await((I=d==null?void 0:d.getAll)==null?void 0:I.call(d))||[],L=[],U=[];for(const Y of T)Y.blob?U.push({id:Y.id,mime:Y.mime||Y.blob.type||"video/mp4",name:Y.name||"",base64:await g(Y.blob)}):Y.dataUrl&&L.push({id:Y.id,dataUrl:Y.dataUrl});const B={version:1,createdAt:new Date().toISOString(),letter:window.__letterText||"",photos:L,videos:U},V=new Blob([JSON.stringify(B)],{type:"application/json"}),F=URL.createObjectURL(V),H=document.createElement("a");H.href=F,H.download=`galaxy-tree-backup-${new Date().toISOString().slice(0,10)}.json`,H.click(),setTimeout(()=>URL.revokeObjectURL(F),4e3)}catch{}finally{S&&(S.textContent="备份")}});const p=document.getElementById("backup-input");(y=document.getElementById("btn-restore"))==null||y.addEventListener("click",()=>p==null?void 0:p.click()),p==null||p.addEventListener("change",async S=>{var L,U,B,V;const I=(L=S.target.files)==null?void 0:L[0];if(S.target.value="",!I)return;const T=document.getElementById("btn-restore");T&&(T.textContent="还原中");try{const F=JSON.parse(await I.text());for(const H of F.photos||[])await((U=d==null?void 0:d.add)==null?void 0:U.call(d,{id:H.id,dataUrl:H.dataUrl})),f.photoWall.addPhoto({id:H.id,dataUrl:H.dataUrl});for(const H of F.videos||[]){const Y=atob(H.base64||""),J=new Uint8Array(Y.length);for(let Pt=0;Pt<Y.length;Pt++)J[Pt]=Y.charCodeAt(Pt);const rt=new Blob([J],{type:H.mime||"video/mp4"});await((B=d==null?void 0:d.add)==null?void 0:B.call(d,{id:H.id,kind:"video",mime:H.mime,blob:rt})),f.photoWall.addPhoto({id:H.id,kind:"video",url:URL.createObjectURL(rt)})}if(F.letter){window.__letterText=F.letter;try{localStorage.setItem("gx-letter-body",F.letter)}catch{}}(V=s==null?void 0:s.refreshPhotoUI)==null||V.call(s)}catch{}finally{T&&(T.textContent="还原")}});const E=location.protocol==="file:";if(o=()=>{if(E){const S=document.getElementById("cam-hud"),I=document.getElementById("cam-status");S&&(S.hidden=!1),I&&(I.textContent="单手模式包：手势需通过网址访问");return}m.enabled||m.loading||m.start()},s=new Xb({experience:f,handController:m,photoStore:d,sharedTree:ai,sound:n,onOpeningPlaybackChange:u}),new URL(location.href).searchParams.get("demoPhotos")==="1"){const S=new URL(location.href).searchParams.get("card");S&&f.photoWall.setCardShape(S);const I=Number(new URL(location.href).searchParams.get("count"));I&&f.photoWall.setPortraitSlots(I);const T=Number(new URL(location.href).searchParams.get("scale"));T&&f.photoWall.setPhotoScale(T);for(let L=0;L<6;L++){const U=document.createElement("canvas");U.width=600,U.height=450;const B=U.getContext("2d"),V=B.createLinearGradient(0,0,600,450);V.addColorStop(0,["#6f9bff","#ff8fbf","#8fe6cf","#ffcf8a","#b4a6ff","#ffd9a8"][L]),V.addColorStop(1,"#0b0d16"),B.fillStyle=V,B.fillRect(0,0,600,450),B.fillStyle="rgba(240,240,255,0.85)",B.font="120px sans-serif",B.fillText(String(L+1),250,280),f.photoWall.addPhoto({id:"demo-"+L,dataUrl:U.toDataURL("image/jpeg",.9)})}}f.softwareGL&&(f.setQuality("low"),s!=null&&s.selectQuality&&(s.selectQuality.value="low"),s==null||s.showSystemNotice("浏览器没开硬件加速，正在用 CPU 渲染，会卡且发热；请到浏览器设置里打开「使用图形加速」后重开页面",12e3)),new URL(location.href).searchParams.get("mode")==="scatter"&&(f.setMode("SCATTER"),s==null||s.syncModeUI());const M=new URL(location.href).searchParams,v=M.get("intro")==="0",C=M.get("letter")==="0"||v||Xa!==null;if(!C){f.holdIntro(),document.body.classList.add("letter-open");let S="";try{S=localStorage.getItem("gx-letter-body")||""}catch{S=""}let I=(S.trim()||Jb).split(`
`).slice(0,12);window.__letterText=I.join(`
`),f.enableLetter(I);const T=document.getElementById("letter-start-wrap"),L=document.getElementById("letter-start"),U=()=>{f.openLetter()&&(Yc.removeEventListener("pointerup",U),setTimeout(()=>{T&&(T.hidden=!1,requestAnimationFrame(()=>T.classList.add("is-shown")),L==null||L.focus({preventScroll:!0}))},760))};Yc.addEventListener("pointerup",U);const B=document.getElementById("letter-edit"),V=document.getElementById("letter-edit-text"),F=document.getElementById("letter-edit-open"),H=document.getElementById("letter-edit-save"),Y=document.getElementById("letter-edit-cancel"),J=()=>{B==null||B.classList.remove("is-shown"),setTimeout(()=>{B&&(B.hidden=!0)},220)};F==null||F.addEventListener("click",()=>{!B||!V||(V.value=I.join(`
`),B.hidden=!1,requestAnimationFrame(()=>B.classList.add("is-shown")),V.focus())}),Y==null||Y.addEventListener("click",J),B==null||B.addEventListener("click",rt=>{rt.target===B&&J()}),H==null||H.addEventListener("click",()=>{I=((V==null?void 0:V.value)||"").split(`
`).map(Pt=>Pt.trimEnd()).filter((Pt,j,Z)=>Pt.length>0||j>0&&j<Z.length-1).slice(0,12),window.__letterText=I.join(`
`),noteText&&(noteText.textContent=I.join(`
`));try{localStorage.setItem("gx-letter-body",window.__letterText)}catch{}f.rebuildLetter(I),J()}),L==null||L.addEventListener("click",()=>{T==null||T.classList.add("is-closing"),requestAnimationFrame(()=>{f.startFromLetter(),setTimeout(()=>{n.unlock({fromGesture:!0})},140)}),setTimeout(()=>T==null?void 0:T.remove(),640)},{once:!0})}C&&(o==null||o());const b=(new URL(location.href).searchParams.get("form")||"").toUpperCase();["HEART","RING","SPIRAL"].includes(b)&&(f.setForm(b),s.syncModeUI()),r=$M(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),f.mobile,()=>s.setToolbarHidden(!0)),u(),s.updateStatus({count:f.treeParticles.particleCount,mode:f.mode,theme:f.targetTheme.name})}Qb().catch(n=>{console.error(n),F1((n==null?void 0:n.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});if("serviceWorker"in navigator){const n=()=>navigator.serviceWorker.register("./sw.js").catch(()=>{});document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}

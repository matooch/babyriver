(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Yo="160",Cf=0,Wl=1,Lf=2,Vu=1,Pf=2,si=3,li=0,mn=1,Hn=2,Mi=0,vr=1,Xl=2,jl=3,Yl=4,If=5,Ui=100,Df=101,Uf=102,ql=103,Kl=104,Nf=200,Ff=201,Of=202,Bf=203,Do=204,Uo=205,zf=206,Vf=207,Gf=208,Hf=209,kf=210,Wf=211,Xf=212,jf=213,Yf=214,qf=0,Kf=1,$f=2,pa=3,Zf=4,Jf=5,Qf=6,ed=7,Gu=0,td=1,nd=2,Ei=0,id=1,rd=2,sd=3,ad=4,od=5,ld=6,$l="attached",cd="detached",Hu=300,Mr=301,Er=302,No=303,Fo=304,Ma=306,br=1e3,Rn=1001,ma=1002,Zt=1003,Oo=1004,ha=1005,dn=1006,ku=1007,Gi=1008,bi=1009,ud=1010,hd=1011,qo=1012,Wu=1013,yi=1014,ai=1015,os=1016,Xu=1017,ju=1018,Bi=1020,fd=1021,Cn=1023,dd=1024,pd=1025,zi=1026,Sr=1027,md=1028,Yu=1029,gd=1030,qu=1031,Ku=1033,Xa=33776,ja=33777,Ya=33778,qa=33779,Zl=35840,Jl=35841,Ql=35842,ec=35843,$u=36196,tc=37492,nc=37496,ic=37808,rc=37809,sc=37810,ac=37811,oc=37812,lc=37813,cc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,Ka=36492,_c=36494,vc=36495,_d=36283,yc=36284,xc=36285,Mc=36286,ls=2300,Ar=2301,$a=2302,Ec=2400,bc=2401,Sc=2402,vd=2500,yd=0,Zu=1,Bo=2,Ju=3e3,Vi=3001,xd=3200,Md=3201,Qu=0,Ed=1,Ln="",Gt="srgb",Jt="srgb-linear",Ko="display-p3",Ea="display-p3-linear",ga="linear",Ut="srgb",_a="rec709",va="p3",Qi=7680,Ac=519,bd=512,Sd=513,Ad=514,eh=515,Td=516,wd=517,Rd=518,Cd=519,zo=35044,Tc="300 es",Vo=1035,oi=2e3,ya=2001;class Lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,l=i.length;a<l;a++)i[a].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wc=1234567;const is=Math.PI/180,Tr=180/Math.PI;function zn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Wt(r,e,t){return Math.max(e,Math.min(t,r))}function $o(r,e){return(r%e+e)%e}function Ld(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Pd(r,e,t){return r!==e?(t-r)/(e-r):0}function rs(r,e,t){return(1-t)*r+t*e}function Id(r,e,t,n){return rs(r,e,1-Math.exp(-t*n))}function Dd(r,e=1){return e-Math.abs($o(r,e*2)-e)}function Ud(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Nd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Fd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Od(r,e){return r+Math.random()*(e-r)}function Bd(r){return r*(.5-Math.random())}function zd(r){r!==void 0&&(wc=r);let e=wc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vd(r){return r*is}function Gd(r){return r*Tr}function Go(r){return(r&r-1)===0&&r!==0}function Hd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function xa(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function kd(r,e,t,n,i){const a=Math.cos,l=Math.sin,c=a(t/2),h=l(t/2),f=a((e+n)/2),p=l((e+n)/2),g=a((e-n)/2),_=l((e-n)/2),M=a((n-e)/2),v=l((n-e)/2);switch(i){case"XYX":r.set(c*p,h*g,h*_,c*f);break;case"YZY":r.set(h*_,c*p,h*g,c*f);break;case"ZXZ":r.set(h*g,h*_,c*p,c*f);break;case"XZX":r.set(c*p,h*v,h*M,c*f);break;case"YXY":r.set(h*M,c*p,h*v,c*f);break;case"ZYZ":r.set(h*v,h*M,c*p,c*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function wt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Wd={DEG2RAD:is,RAD2DEG:Tr,generateUUID:zn,clamp:Wt,euclideanModulo:$o,mapLinear:Ld,inverseLerp:Pd,lerp:rs,damp:Id,pingpong:Dd,smoothstep:Ud,smootherstep:Nd,randInt:Fd,randFloat:Od,randFloatSpread:Bd,seededRandom:zd,degToRad:Vd,radToDeg:Gd,isPowerOfTwo:Go,ceilPowerOfTwo:Hd,floorPowerOfTwo:xa,setQuaternionFromProperEuler:kd,normalize:wt,denormalize:kn};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*i+e.x,this.y=a*i+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,n,i,a,l,c,h,f){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,l,c,h,f)}set(e,t,n,i,a,l,c,h,f){const p=this.elements;return p[0]=e,p[1]=i,p[2]=c,p[3]=t,p[4]=a,p[5]=h,p[6]=n,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,l=n[0],c=n[3],h=n[6],f=n[1],p=n[4],g=n[7],_=n[2],M=n[5],v=n[8],T=i[0],b=i[3],E=i[6],L=i[1],R=i[4],N=i[7],G=i[2],B=i[5],z=i[8];return a[0]=l*T+c*L+h*G,a[3]=l*b+c*R+h*B,a[6]=l*E+c*N+h*z,a[1]=f*T+p*L+g*G,a[4]=f*b+p*R+g*B,a[7]=f*E+p*N+g*z,a[2]=_*T+M*L+v*G,a[5]=_*b+M*R+v*B,a[8]=_*E+M*N+v*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],l=e[4],c=e[5],h=e[6],f=e[7],p=e[8];return t*l*p-t*c*f-n*a*p+n*c*h+i*a*f-i*l*h}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],l=e[4],c=e[5],h=e[6],f=e[7],p=e[8],g=p*l-c*f,_=c*h-p*a,M=f*a-l*h,v=t*g+n*_+i*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/v;return e[0]=g*T,e[1]=(i*f-p*n)*T,e[2]=(c*n-i*l)*T,e[3]=_*T,e[4]=(p*t-i*h)*T,e[5]=(i*a-c*t)*T,e[6]=M*T,e[7]=(n*h-f*t)*T,e[8]=(l*t-n*a)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,l,c){const h=Math.cos(a),f=Math.sin(a);return this.set(n*h,n*f,-n*(h*l+f*c)+l+e,-i*f,i*h,-i*(-f*l+h*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Za=new dt;function th(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function cs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xd(){const r=cs("canvas");return r.style.display="block",r}const Rc={};function ss(r){r in Rc||(Rc[r]=!0,console.warn(r))}const Cc=new dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lc=new dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ns={[Jt]:{transfer:ga,primaries:_a,toReference:r=>r,fromReference:r=>r},[Gt]:{transfer:Ut,primaries:_a,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ea]:{transfer:ga,primaries:va,toReference:r=>r.applyMatrix3(Lc),fromReference:r=>r.applyMatrix3(Cc)},[Ko]:{transfer:Ut,primaries:va,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Lc),fromReference:r=>r.applyMatrix3(Cc).convertLinearToSRGB()}},jd=new Set([Jt,Ea]),Et={enabled:!0,_workingColorSpace:Jt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!jd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;const n=Ns[e].toReference,i=Ns[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ns[r].primaries},getTransfer:function(r){return r===Ln?ga:Ns[r].transfer}};function yr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ja(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let er;class nh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{er===void 0&&(er=cs("canvas")),er.width=e.width,er.height=e.height;const n=er.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=er}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let l=0;l<a.length;l++)a[l]=yr(a[l]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yr(t[n]/255)*255):t[n]=yr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class ih{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=zn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let l=0,c=i.length;l<c;l++)i[l].isDataTexture?a.push(Qa(i[l].image)):a.push(Qa(i[l]))}else a=Qa(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function Qa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;class en extends Lr{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=Rn,i=Rn,a=dn,l=Gi,c=Cn,h=bi,f=en.DEFAULT_ANISOTROPY,p=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=zn(),this.name="",this.source=new ih(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=h,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof p=="string"?this.colorSpace=p:(ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=p===Vi?Gt:Ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Vi:Ju}set encoding(e){ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Vi?Gt:Ln}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Hu;en.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,n=0,i=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*i+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*i+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*i+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*i+l[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const h=e.elements,f=h[0],p=h[4],g=h[8],_=h[1],M=h[5],v=h[9],T=h[2],b=h[6],E=h[10];if(Math.abs(p-_)<.01&&Math.abs(g-T)<.01&&Math.abs(v-b)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+T)<.1&&Math.abs(v+b)<.1&&Math.abs(f+M+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(f+1)/2,N=(M+1)/2,G=(E+1)/2,B=(p+_)/4,z=(g+T)/4,Q=(v+b)/4;return R>N&&R>G?R<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(R),i=B/n,a=z/n):N>G?N<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(N),n=B/i,a=Q/i):G<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(G),n=z/a,i=Q/a),this.set(n,i,a,t),this}let L=Math.sqrt((b-v)*(b-v)+(g-T)*(g-T)+(_-p)*(_-p));return Math.abs(L)<.001&&(L=1),this.x=(b-v)/L,this.y=(g-T)/L,this.z=(_-p)/L,this.w=Math.acos((f+M+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends Lr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(ss("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Vi?Gt:Ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new en(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ih(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Kd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rh extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,l,c){let h=n[i+0],f=n[i+1],p=n[i+2],g=n[i+3];const _=a[l+0],M=a[l+1],v=a[l+2],T=a[l+3];if(c===0){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=g;return}if(c===1){e[t+0]=_,e[t+1]=M,e[t+2]=v,e[t+3]=T;return}if(g!==T||h!==_||f!==M||p!==v){let b=1-c;const E=h*_+f*M+p*v+g*T,L=E>=0?1:-1,R=1-E*E;if(R>Number.EPSILON){const G=Math.sqrt(R),B=Math.atan2(G,E*L);b=Math.sin(b*B)/G,c=Math.sin(c*B)/G}const N=c*L;if(h=h*b+_*N,f=f*b+M*N,p=p*b+v*N,g=g*b+T*N,b===1-c){const G=1/Math.sqrt(h*h+f*f+p*p+g*g);h*=G,f*=G,p*=G,g*=G}}e[t]=h,e[t+1]=f,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,i,a,l){const c=n[i],h=n[i+1],f=n[i+2],p=n[i+3],g=a[l],_=a[l+1],M=a[l+2],v=a[l+3];return e[t]=c*v+p*g+h*M-f*_,e[t+1]=h*v+p*_+f*g-c*M,e[t+2]=f*v+p*M+c*_-h*g,e[t+3]=p*v-c*g-h*_-f*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,l=e._order,c=Math.cos,h=Math.sin,f=c(n/2),p=c(i/2),g=c(a/2),_=h(n/2),M=h(i/2),v=h(a/2);switch(l){case"XYZ":this._x=_*p*g+f*M*v,this._y=f*M*g-_*p*v,this._z=f*p*v+_*M*g,this._w=f*p*g-_*M*v;break;case"YXZ":this._x=_*p*g+f*M*v,this._y=f*M*g-_*p*v,this._z=f*p*v-_*M*g,this._w=f*p*g+_*M*v;break;case"ZXY":this._x=_*p*g-f*M*v,this._y=f*M*g+_*p*v,this._z=f*p*v+_*M*g,this._w=f*p*g-_*M*v;break;case"ZYX":this._x=_*p*g-f*M*v,this._y=f*M*g+_*p*v,this._z=f*p*v-_*M*g,this._w=f*p*g+_*M*v;break;case"YZX":this._x=_*p*g+f*M*v,this._y=f*M*g+_*p*v,this._z=f*p*v-_*M*g,this._w=f*p*g-_*M*v;break;case"XZY":this._x=_*p*g-f*M*v,this._y=f*M*g-_*p*v,this._z=f*p*v+_*M*g,this._w=f*p*g+_*M*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],l=t[1],c=t[5],h=t[9],f=t[2],p=t[6],g=t[10],_=n+c+g;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(p-h)*M,this._y=(a-f)*M,this._z=(l-i)*M}else if(n>c&&n>g){const M=2*Math.sqrt(1+n-c-g);this._w=(p-h)/M,this._x=.25*M,this._y=(i+l)/M,this._z=(a+f)/M}else if(c>g){const M=2*Math.sqrt(1+c-n-g);this._w=(a-f)/M,this._x=(i+l)/M,this._y=.25*M,this._z=(h+p)/M}else{const M=2*Math.sqrt(1+g-n-c);this._w=(l-i)/M,this._x=(a+f)/M,this._y=(h+p)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,l=e._w,c=t._x,h=t._y,f=t._z,p=t._w;return this._x=n*p+l*c+i*f-a*h,this._y=i*p+l*h+a*c-n*f,this._z=a*p+l*f+n*h-i*c,this._w=l*p-n*c-i*h-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,a=this._z,l=this._w;let c=l*e._w+n*e._x+i*e._y+a*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=l,this._x=n,this._y=i,this._z=a,this;const h=1-c*c;if(h<=Number.EPSILON){const M=1-t;return this._w=M*l+t*this._w,this._x=M*n+t*this._x,this._y=M*i+t*this._y,this._z=M*a+t*this._z,this.normalize(),this}const f=Math.sqrt(h),p=Math.atan2(f,c),g=Math.sin((1-t)*p)/f,_=Math.sin(t*p)/f;return this._w=l*g+this._w*_,this._x=n*g+this._x*_,this._y=i*g+this._y*_,this._z=a*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(a),n*Math.cos(a),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,l=e.y,c=e.z,h=e.w,f=2*(l*i-c*n),p=2*(c*t-a*i),g=2*(a*n-l*t);return this.x=t+h*f+l*g-c*p,this.y=n+h*p+c*f-a*g,this.z=i+h*g+a*p-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,l=t.x,c=t.y,h=t.z;return this.x=i*h-a*c,this.y=a*l-n*h,this.z=n*c-i*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new W,Pc=new Si;class ci{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,Nn):Nn.fromBufferAttribute(a,l),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}const i=e.children;for(let a=0,l=i.length;a<l;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Os.subVectors(this.max,Kr),tr.subVectors(e.a,Kr),nr.subVectors(e.b,Kr),ir.subVectors(e.c,Kr),fi.subVectors(nr,tr),di.subVectors(ir,nr),wi.subVectors(tr,ir);let t=[0,-fi.z,fi.y,0,-di.z,di.y,0,-wi.z,wi.y,fi.z,0,-fi.x,di.z,0,-di.x,wi.z,0,-wi.x,-fi.y,fi.x,0,-di.y,di.x,0,-wi.y,wi.x,0];return!to(t,tr,nr,ir,Os)||(t=[1,0,0,0,1,0,0,0,1],!to(t,tr,nr,ir,Os))?!1:(Bs.crossVectors(fi,di),t=[Bs.x,Bs.y,Bs.z],to(t,tr,nr,ir,Os))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qn=[new W,new W,new W,new W,new W,new W,new W,new W],Nn=new W,Fs=new ci,tr=new W,nr=new W,ir=new W,fi=new W,di=new W,wi=new W,Kr=new W,Os=new W,Bs=new W,Ri=new W;function to(r,e,t,n,i){for(let a=0,l=r.length-3;a<=l;a+=3){Ri.fromArray(r,a);const c=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),h=e.dot(Ri),f=t.dot(Ri),p=n.dot(Ri);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>c)return!1}return!0}const Zd=new ci,$r=new W,no=new W;class Xn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let i=0;for(let a=0,l=e.length;a<l;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);const t=$r.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(no)),this.expandByPoint($r.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ei=new W,io=new W,zs=new W,pi=new W,ro=new W,Vs=new W,so=new W;class ba{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){io.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(io);const a=e.distanceTo(t)*.5,l=-this.direction.dot(zs),c=pi.dot(this.direction),h=-pi.dot(zs),f=pi.lengthSq(),p=Math.abs(1-l*l);let g,_,M,v;if(p>0)if(g=l*h-c,_=l*c-h,v=a*p,g>=0)if(_>=-v)if(_<=v){const T=1/p;g*=T,_*=T,M=g*(g+l*_+2*c)+_*(l*g+_+2*h)+f}else _=a,g=Math.max(0,-(l*_+c)),M=-g*g+_*(_+2*h)+f;else _=-a,g=Math.max(0,-(l*_+c)),M=-g*g+_*(_+2*h)+f;else _<=-v?(g=Math.max(0,-(-l*a+c)),_=g>0?-a:Math.min(Math.max(-a,-h),a),M=-g*g+_*(_+2*h)+f):_<=v?(g=0,_=Math.min(Math.max(-a,-h),a),M=_*(_+2*h)+f):(g=Math.max(0,-(l*a+c)),_=g>0?a:Math.min(Math.max(-a,-h),a),M=-g*g+_*(_+2*h)+f);else _=l>0?-a:a,g=Math.max(0,-(l*_+c)),M=-g*g+_*(_+2*h)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,g),i&&i.copy(io).addScaledVector(zs,_),M}intersectSphere(e,t){ei.subVectors(e.center,this.origin);const n=ei.dot(this.direction),i=ei.dot(ei)-n*n,a=e.radius*e.radius;if(i>a)return null;const l=Math.sqrt(a-i),c=n-l,h=n+l;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,l,c,h;const f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(n=(e.min.x-_.x)*f,i=(e.max.x-_.x)*f):(n=(e.max.x-_.x)*f,i=(e.min.x-_.x)*f),p>=0?(a=(e.min.y-_.y)*p,l=(e.max.y-_.y)*p):(a=(e.max.y-_.y)*p,l=(e.min.y-_.y)*p),n>l||a>i||((a>n||isNaN(n))&&(n=a),(l<i||isNaN(i))&&(i=l),g>=0?(c=(e.min.z-_.z)*g,h=(e.max.z-_.z)*g):(c=(e.max.z-_.z)*g,h=(e.min.z-_.z)*g),n>h||c>i)||((c>n||n!==n)&&(n=c),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,a){ro.subVectors(t,e),Vs.subVectors(n,e),so.crossVectors(ro,Vs);let l=this.direction.dot(so),c;if(l>0){if(i)return null;c=1}else if(l<0)c=-1,l=-l;else return null;pi.subVectors(this.origin,e);const h=c*this.direction.dot(Vs.crossVectors(pi,Vs));if(h<0)return null;const f=c*this.direction.dot(ro.cross(pi));if(f<0||h+f>l)return null;const p=-c*pi.dot(so);return p<0?null:this.at(p/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,a,l,c,h,f,p,g,_,M,v,T,b){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,l,c,h,f,p,g,_,M,v,T,b)}set(e,t,n,i,a,l,c,h,f,p,g,_,M,v,T,b){const E=this.elements;return E[0]=e,E[4]=t,E[8]=n,E[12]=i,E[1]=a,E[5]=l,E[9]=c,E[13]=h,E[2]=f,E[6]=p,E[10]=g,E[14]=_,E[3]=M,E[7]=v,E[11]=T,E[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/rr.setFromMatrixColumn(e,0).length(),a=1/rr.setFromMatrixColumn(e,1).length(),l=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),h=Math.cos(i),f=Math.sin(i),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=l*p,M=l*g,v=c*p,T=c*g;t[0]=h*p,t[4]=-h*g,t[8]=f,t[1]=M+v*f,t[5]=_-T*f,t[9]=-c*h,t[2]=T-_*f,t[6]=v+M*f,t[10]=l*h}else if(e.order==="YXZ"){const _=h*p,M=h*g,v=f*p,T=f*g;t[0]=_+T*c,t[4]=v*c-M,t[8]=l*f,t[1]=l*g,t[5]=l*p,t[9]=-c,t[2]=M*c-v,t[6]=T+_*c,t[10]=l*h}else if(e.order==="ZXY"){const _=h*p,M=h*g,v=f*p,T=f*g;t[0]=_-T*c,t[4]=-l*g,t[8]=v+M*c,t[1]=M+v*c,t[5]=l*p,t[9]=T-_*c,t[2]=-l*f,t[6]=c,t[10]=l*h}else if(e.order==="ZYX"){const _=l*p,M=l*g,v=c*p,T=c*g;t[0]=h*p,t[4]=v*f-M,t[8]=_*f+T,t[1]=h*g,t[5]=T*f+_,t[9]=M*f-v,t[2]=-f,t[6]=c*h,t[10]=l*h}else if(e.order==="YZX"){const _=l*h,M=l*f,v=c*h,T=c*f;t[0]=h*p,t[4]=T-_*g,t[8]=v*g+M,t[1]=g,t[5]=l*p,t[9]=-c*p,t[2]=-f*p,t[6]=M*g+v,t[10]=_-T*g}else if(e.order==="XZY"){const _=l*h,M=l*f,v=c*h,T=c*f;t[0]=h*p,t[4]=-g,t[8]=f*p,t[1]=_*g+T,t[5]=l*p,t[9]=M*g-v,t[2]=v*g-M,t[6]=c*p,t[10]=T*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Qd)}lookAt(e,t,n){const i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),mi.crossVectors(n,En),mi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),mi.crossVectors(n,En)),mi.normalize(),Gs.crossVectors(En,mi),i[0]=mi.x,i[4]=Gs.x,i[8]=En.x,i[1]=mi.y,i[5]=Gs.y,i[9]=En.y,i[2]=mi.z,i[6]=Gs.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,l=n[0],c=n[4],h=n[8],f=n[12],p=n[1],g=n[5],_=n[9],M=n[13],v=n[2],T=n[6],b=n[10],E=n[14],L=n[3],R=n[7],N=n[11],G=n[15],B=i[0],z=i[4],Q=i[8],C=i[12],P=i[1],q=i[5],ae=i[9],we=i[13],V=i[2],te=i[6],ce=i[10],me=i[14],fe=i[3],J=i[7],pe=i[11],Ee=i[15];return a[0]=l*B+c*P+h*V+f*fe,a[4]=l*z+c*q+h*te+f*J,a[8]=l*Q+c*ae+h*ce+f*pe,a[12]=l*C+c*we+h*me+f*Ee,a[1]=p*B+g*P+_*V+M*fe,a[5]=p*z+g*q+_*te+M*J,a[9]=p*Q+g*ae+_*ce+M*pe,a[13]=p*C+g*we+_*me+M*Ee,a[2]=v*B+T*P+b*V+E*fe,a[6]=v*z+T*q+b*te+E*J,a[10]=v*Q+T*ae+b*ce+E*pe,a[14]=v*C+T*we+b*me+E*Ee,a[3]=L*B+R*P+N*V+G*fe,a[7]=L*z+R*q+N*te+G*J,a[11]=L*Q+R*ae+N*ce+G*pe,a[15]=L*C+R*we+N*me+G*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],l=e[1],c=e[5],h=e[9],f=e[13],p=e[2],g=e[6],_=e[10],M=e[14],v=e[3],T=e[7],b=e[11],E=e[15];return v*(+a*h*g-i*f*g-a*c*_+n*f*_+i*c*M-n*h*M)+T*(+t*h*M-t*f*_+a*l*_-i*l*M+i*f*p-a*h*p)+b*(+t*f*g-t*c*M-a*l*g+n*l*M+a*c*p-n*f*p)+E*(-i*c*p-t*h*g+t*c*_+i*l*g-n*l*_+n*h*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],l=e[4],c=e[5],h=e[6],f=e[7],p=e[8],g=e[9],_=e[10],M=e[11],v=e[12],T=e[13],b=e[14],E=e[15],L=g*b*f-T*_*f+T*h*M-c*b*M-g*h*E+c*_*E,R=v*_*f-p*b*f-v*h*M+l*b*M+p*h*E-l*_*E,N=p*T*f-v*g*f+v*c*M-l*T*M-p*c*E+l*g*E,G=v*g*h-p*T*h-v*c*_+l*T*_+p*c*b-l*g*b,B=t*L+n*R+i*N+a*G;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=L*z,e[1]=(T*_*a-g*b*a-T*i*M+n*b*M+g*i*E-n*_*E)*z,e[2]=(c*b*a-T*h*a+T*i*f-n*b*f-c*i*E+n*h*E)*z,e[3]=(g*h*a-c*_*a-g*i*f+n*_*f+c*i*M-n*h*M)*z,e[4]=R*z,e[5]=(p*b*a-v*_*a+v*i*M-t*b*M-p*i*E+t*_*E)*z,e[6]=(v*h*a-l*b*a-v*i*f+t*b*f+l*i*E-t*h*E)*z,e[7]=(l*_*a-p*h*a+p*i*f-t*_*f-l*i*M+t*h*M)*z,e[8]=N*z,e[9]=(v*g*a-p*T*a-v*n*M+t*T*M+p*n*E-t*g*E)*z,e[10]=(l*T*a-v*c*a+v*n*f-t*T*f-l*n*E+t*c*E)*z,e[11]=(p*c*a-l*g*a-p*n*f+t*g*f+l*n*M-t*c*M)*z,e[12]=G*z,e[13]=(p*T*i-v*g*i+v*n*_-t*T*_-p*n*b+t*g*b)*z,e[14]=(v*c*i-l*T*i-v*n*h+t*T*h+l*n*b-t*c*b)*z,e[15]=(l*g*i-p*c*i+p*n*h-t*g*h-l*n*_+t*c*_)*z,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,l=e.x,c=e.y,h=e.z,f=a*l,p=a*c;return this.set(f*l+n,f*c-i*h,f*h+i*c,0,f*c+i*h,p*c+n,p*h-i*l,0,f*h-i*c,p*h+i*l,a*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,l){return this.set(1,n,a,0,e,1,l,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,l=t._y,c=t._z,h=t._w,f=a+a,p=l+l,g=c+c,_=a*f,M=a*p,v=a*g,T=l*p,b=l*g,E=c*g,L=h*f,R=h*p,N=h*g,G=n.x,B=n.y,z=n.z;return i[0]=(1-(T+E))*G,i[1]=(M+N)*G,i[2]=(v-R)*G,i[3]=0,i[4]=(M-N)*B,i[5]=(1-(_+E))*B,i[6]=(b+L)*B,i[7]=0,i[8]=(v+R)*z,i[9]=(b-L)*z,i[10]=(1-(_+T))*z,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let a=rr.set(i[0],i[1],i[2]).length();const l=rr.set(i[4],i[5],i[6]).length(),c=rr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);const f=1/a,p=1/l,g=1/c;return Fn.elements[0]*=f,Fn.elements[1]*=f,Fn.elements[2]*=f,Fn.elements[4]*=p,Fn.elements[5]*=p,Fn.elements[6]*=p,Fn.elements[8]*=g,Fn.elements[9]*=g,Fn.elements[10]*=g,t.setFromRotationMatrix(Fn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,i,a,l,c=oi){const h=this.elements,f=2*a/(t-e),p=2*a/(n-i),g=(t+e)/(t-e),_=(n+i)/(n-i);let M,v;if(c===oi)M=-(l+a)/(l-a),v=-2*l*a/(l-a);else if(c===ya)M=-l/(l-a),v=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=p,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,a,l,c=oi){const h=this.elements,f=1/(t-e),p=1/(n-i),g=1/(l-a),_=(t+e)*f,M=(n+i)*p;let v,T;if(c===oi)v=(l+a)*g,T=-2*g;else if(c===ya)v=a*g,T=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=T,h[14]=-v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rr=new W,Fn=new ht,Jd=new W(0,0,0),Qd=new W(1,1,1),mi=new W,Gs=new W,En=new W,Ic=new ht,Dc=new Si;class Sa{constructor(e=0,t=0,n=0,i=Sa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],l=i[4],c=i[8],h=i[1],f=i[5],p=i[9],g=i[2],_=i[6],M=i[10];switch(t){case"XYZ":this._y=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,M),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-Wt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sa.DEFAULT_ORDER="XYZ";class sh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ep=0;const Uc=new W,sr=new Si,ti=new ht,Hs=new W,Zr=new W,tp=new W,np=new Si,Nc=new W(1,0,0),Fc=new W(0,1,0),Oc=new W(0,0,1),ip={type:"added"},rp={type:"removed"};class zt extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new W,t=new Sa,n=new Si,i=new W(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new dt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Zr,Hs,this.up):ti.lookAt(Hs,Zr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),sr.setFromRotationMatrix(ti),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ip)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rp)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const a=t[n];(a.matrixWorldAutoUpdate===!0||e===!0)&&a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let a=0,l=i.length;a<l;a++){const c=i[a];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const h=c.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){const g=h[f];a(e.shapes,g)}else a(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let h=0,f=this.material.length;h<f;h++)c.push(a(e.materials,this.material[h]));i.material=c}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){const h=this.animations[c];i.animations.push(a(e.animations,h))}}if(t){const c=l(e.geometries),h=l(e.materials),f=l(e.textures),p=l(e.images),g=l(e.shapes),_=l(e.skeletons),M=l(e.animations),v=l(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),f.length>0&&(n.textures=f),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),_.length>0&&(n.skeletons=_),M.length>0&&(n.animations=M),v.length>0&&(n.nodes=v)}return n.object=i,n;function l(c){const h=[];for(const f in c){const p=c[f];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}zt.DEFAULT_UP=new W(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new W,ni=new W,ao=new W,ii=new W,ar=new W,or=new W,Bc=new W,oo=new W,lo=new W,co=new W;let ks=!1;class Bn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),On.subVectors(e,t),i.cross(On);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){On.subVectors(i,t),ni.subVectors(n,t),ao.subVectors(e,t);const l=On.dot(On),c=On.dot(ni),h=On.dot(ao),f=ni.dot(ni),p=ni.dot(ao),g=l*f-c*c;if(g===0)return a.set(0,0,0),null;const _=1/g,M=(f*h-c*p)*_,v=(l*p-c*h)*_;return a.set(1-M-v,v,M)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(e,t,n,i,a,l,c,h){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,n,i,a,l,c,h)}static getInterpolation(e,t,n,i,a,l,c,h){return this.getBarycoord(e,t,n,i,ii)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,ii.x),h.addScaledVector(l,ii.y),h.addScaledVector(c,ii.z),h)}static isFrontFacing(e,t,n,i){return On.subVectors(n,t),ni.subVectors(e,t),On.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),On.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,a){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),Bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}getInterpolation(e,t,n,i,a){return Bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return Bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let l,c;ar.subVectors(i,n),or.subVectors(a,n),oo.subVectors(e,n);const h=ar.dot(oo),f=or.dot(oo);if(h<=0&&f<=0)return t.copy(n);lo.subVectors(e,i);const p=ar.dot(lo),g=or.dot(lo);if(p>=0&&g<=p)return t.copy(i);const _=h*g-p*f;if(_<=0&&h>=0&&p<=0)return l=h/(h-p),t.copy(n).addScaledVector(ar,l);co.subVectors(e,a);const M=ar.dot(co),v=or.dot(co);if(v>=0&&M<=v)return t.copy(a);const T=M*f-h*v;if(T<=0&&f>=0&&v<=0)return c=f/(f-v),t.copy(n).addScaledVector(or,c);const b=p*v-M*g;if(b<=0&&g-p>=0&&M-v>=0)return Bc.subVectors(a,i),c=(g-p)/(g-p+(M-v)),t.copy(i).addScaledVector(Bc,c);const E=1/(b+T+_);return l=T*E,c=_*E,t.copy(n).addScaledVector(ar,l).addScaledVector(or,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function uo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ot{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Et.workingColorSpace){if(e=$o(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=uo(l,a,e+1/3),this.g=uo(l,a,e),this.b=uo(l,a,e-1/3)}return Et.toWorkingColorSpace(this,i),this}setStyle(e,t=Gt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const l=i[1],c=i[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Et.fromWorkingColorSpace(on.copy(this),e),Math.round(Wt(on.r*255,0,255))*65536+Math.round(Wt(on.g*255,0,255))*256+Math.round(Wt(on.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(on.copy(this),t);const n=on.r,i=on.g,a=on.b,l=Math.max(n,i,a),c=Math.min(n,i,a);let h,f;const p=(c+l)/2;if(c===l)h=0,f=0;else{const g=l-c;switch(f=p<=.5?g/(l+c):g/(2-l-c),l){case n:h=(i-a)/g+(i<a?6:0);break;case i:h=(a-n)/g+2;break;case a:h=(n-i)/g+4;break}h/=6}return e.h=h,e.s=f,e.l=p,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Gt){Et.fromWorkingColorSpace(on.copy(this),e);const t=on.r,n=on.g,i=on.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ws);const n=rs(gi.h,Ws.h,t),i=rs(gi.s,Ws.s,t),a=rs(gi.l,Ws.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ot;ot.NAMES=ah;let sp=0;class Wn extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=vr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}if(t){const a=i(e.textures),l=i(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fi extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new W,Xs=new ct;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),a=wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}}class oh extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lh extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ap=0;const Tn=new ht,ho=new zt,lr=new W,bn=new ci,Jr=new ci,$t=new W;class cn extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?lh:oh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new dt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];bn.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){const c=t[a];Jr.setFromBufferAttribute(c),this.morphTargetsRelative?($t.addVectors(bn.min,Jr.min),bn.expandByPoint($t),$t.addVectors(bn.max,Jr.max),bn.expandByPoint($t)):(bn.expandByPoint(Jr.min),bn.expandByPoint(Jr.max))}bn.getCenter(n);let i=0;for(let a=0,l=e.count;a<l;a++)$t.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared($t));if(t)for(let a=0,l=t.length;a<l;a++){const c=t[a],h=this.morphTargetsRelative;for(let f=0,p=c.count;f<p;f++)$t.fromBufferAttribute(c,f),h&&(lr.fromBufferAttribute(e,f),$t.add(lr)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,a=t.normal.array,l=t.uv.array,c=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*c),4));const h=this.getAttribute("tangent").array,f=[],p=[];for(let P=0;P<c;P++)f[P]=new W,p[P]=new W;const g=new W,_=new W,M=new W,v=new ct,T=new ct,b=new ct,E=new W,L=new W;function R(P,q,ae){g.fromArray(i,P*3),_.fromArray(i,q*3),M.fromArray(i,ae*3),v.fromArray(l,P*2),T.fromArray(l,q*2),b.fromArray(l,ae*2),_.sub(g),M.sub(g),T.sub(v),b.sub(v);const we=1/(T.x*b.y-b.x*T.y);isFinite(we)&&(E.copy(_).multiplyScalar(b.y).addScaledVector(M,-T.y).multiplyScalar(we),L.copy(M).multiplyScalar(T.x).addScaledVector(_,-b.x).multiplyScalar(we),f[P].add(E),f[q].add(E),f[ae].add(E),p[P].add(L),p[q].add(L),p[ae].add(L))}let N=this.groups;N.length===0&&(N=[{start:0,count:n.length}]);for(let P=0,q=N.length;P<q;++P){const ae=N[P],we=ae.start,V=ae.count;for(let te=we,ce=we+V;te<ce;te+=3)R(n[te+0],n[te+1],n[te+2])}const G=new W,B=new W,z=new W,Q=new W;function C(P){z.fromArray(a,P*3),Q.copy(z);const q=f[P];G.copy(q),G.sub(z.multiplyScalar(z.dot(q))).normalize(),B.crossVectors(Q,q);const we=B.dot(p[P])<0?-1:1;h[P*4]=G.x,h[P*4+1]=G.y,h[P*4+2]=G.z,h[P*4+3]=we}for(let P=0,q=N.length;P<q;++P){const ae=N[P],we=ae.start,V=ae.count;for(let te=we,ce=we+V;te<ce;te+=3)C(n[te+0]),C(n[te+1]),C(n[te+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,M=n.count;_<M;_++)n.setXYZ(_,0,0,0);const i=new W,a=new W,l=new W,c=new W,h=new W,f=new W,p=new W,g=new W;if(e)for(let _=0,M=e.count;_<M;_+=3){const v=e.getX(_+0),T=e.getX(_+1),b=e.getX(_+2);i.fromBufferAttribute(t,v),a.fromBufferAttribute(t,T),l.fromBufferAttribute(t,b),p.subVectors(l,a),g.subVectors(i,a),p.cross(g),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),c.add(p),h.add(p),f.add(p),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(b,f.x,f.y,f.z)}else for(let _=0,M=t.count;_<M;_+=3)i.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),l.fromBufferAttribute(t,_+2),p.subVectors(l,a),g.subVectors(i,a),p.cross(g),n.setXYZ(_+0,p.x,p.y,p.z),n.setXYZ(_+1,p.x,p.y,p.z),n.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(c,h){const f=c.array,p=c.itemSize,g=c.normalized,_=new f.constructor(h.length*p);let M=0,v=0;for(let T=0,b=h.length;T<b;T++){c.isInterleavedBufferAttribute?M=h[T]*c.data.stride+c.offset:M=h[T]*p;for(let E=0;E<p;E++)_[v++]=f[M++]}return new ln(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,n=this.index.array,i=this.attributes;for(const c in i){const h=i[c],f=e(h,n);t.setAttribute(c,f)}const a=this.morphAttributes;for(const c in a){const h=[],f=a[c];for(let p=0,g=f.length;p<g;p++){const _=f[p],M=e(_,n);h.push(M)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let c=0,h=l.length;c<h;c++){const f=l[c];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const f=n[h];e.data.attributes[h]=f.toJSON(e.data)}const i={};let a=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],p=[];for(let g=0,_=f.length;g<_;g++){const M=f[g];p.push(M.toJSON(e.data))}p.length>0&&(i[h]=p,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const f in i){const p=i[f];this.setAttribute(f,p.clone(t))}const a=e.morphAttributes;for(const f in a){const p=[],g=a[f];for(let _=0,M=g.length;_<M;_++)p.push(g[_].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let f=0,p=l.length;f<p;f++){const g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zc=new ht,Ci=new ba,js=new Xn,Vc=new W,cr=new W,ur=new W,hr=new W,fo=new W,Ys=new W,qs=new ct,Ks=new ct,$s=new ct,Gc=new W,Hc=new W,kc=new W,Zs=new W,Js=new W;class Pn extends zt{constructor(e=new cn,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=i.length;a<l;a++){const c=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const c=this.morphTargetInfluences;if(a&&c){Ys.set(0,0,0);for(let h=0,f=a.length;h<f;h++){const p=c[h],g=a[h];p!==0&&(fo.fromBufferAttribute(g,e),l?Ys.addScaledVector(fo,p):Ys.addScaledVector(fo.sub(t),p))}t.add(Ys)}return t}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(a),Ci.copy(e.ray).recast(e.near),!(js.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(js,Vc)===null||Ci.origin.distanceToSquared(Vc)>(e.far-e.near)**2))&&(zc.copy(a).invert(),Ci.copy(e.ray).applyMatrix4(zc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let i;const a=this.geometry,l=this.material,c=a.index,h=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,_=a.groups,M=a.drawRange;if(c!==null)if(Array.isArray(l))for(let v=0,T=_.length;v<T;v++){const b=_[v],E=l[b.materialIndex],L=Math.max(b.start,M.start),R=Math.min(c.count,Math.min(b.start+b.count,M.start+M.count));for(let N=L,G=R;N<G;N+=3){const B=c.getX(N),z=c.getX(N+1),Q=c.getX(N+2);i=Qs(this,E,e,n,f,p,g,B,z,Q),i&&(i.faceIndex=Math.floor(N/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{const v=Math.max(0,M.start),T=Math.min(c.count,M.start+M.count);for(let b=v,E=T;b<E;b+=3){const L=c.getX(b),R=c.getX(b+1),N=c.getX(b+2);i=Qs(this,l,e,n,f,p,g,L,R,N),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(l))for(let v=0,T=_.length;v<T;v++){const b=_[v],E=l[b.materialIndex],L=Math.max(b.start,M.start),R=Math.min(h.count,Math.min(b.start+b.count,M.start+M.count));for(let N=L,G=R;N<G;N+=3){const B=N,z=N+1,Q=N+2;i=Qs(this,E,e,n,f,p,g,B,z,Q),i&&(i.faceIndex=Math.floor(N/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{const v=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let b=v,E=T;b<E;b+=3){const L=b,R=b+1,N=b+2;i=Qs(this,l,e,n,f,p,g,L,R,N),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}}}function op(r,e,t,n,i,a,l,c){let h;if(e.side===mn?h=n.intersectTriangle(l,a,i,!0,c):h=n.intersectTriangle(i,a,l,e.side===li,c),h===null)return null;Js.copy(c),Js.applyMatrix4(r.matrixWorld);const f=t.ray.origin.distanceTo(Js);return f<t.near||f>t.far?null:{distance:f,point:Js.clone(),object:r}}function Qs(r,e,t,n,i,a,l,c,h,f){r.getVertexPosition(c,cr),r.getVertexPosition(h,ur),r.getVertexPosition(f,hr);const p=op(r,e,t,n,cr,ur,hr,Zs);if(p){i&&(qs.fromBufferAttribute(i,c),Ks.fromBufferAttribute(i,h),$s.fromBufferAttribute(i,f),p.uv=Bn.getInterpolation(Zs,cr,ur,hr,qs,Ks,$s,new ct)),a&&(qs.fromBufferAttribute(a,c),Ks.fromBufferAttribute(a,h),$s.fromBufferAttribute(a,f),p.uv1=Bn.getInterpolation(Zs,cr,ur,hr,qs,Ks,$s,new ct),p.uv2=p.uv1),l&&(Gc.fromBufferAttribute(l,c),Hc.fromBufferAttribute(l,h),kc.fromBufferAttribute(l,f),p.normal=Bn.getInterpolation(Zs,cr,ur,hr,Gc,Hc,kc,new W),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:h,c:f,normal:new W,materialIndex:0};Bn.getNormal(cr,ur,hr,g.normal),p.face=g}return p}class us extends cn{constructor(e=1,t=1,n=1,i=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:l};const c=this;i=Math.floor(i),a=Math.floor(a),l=Math.floor(l);const h=[],f=[],p=[],g=[];let _=0,M=0;v("z","y","x",-1,-1,n,t,e,l,a,0),v("z","y","x",1,-1,n,t,-e,l,a,1),v("x","z","y",1,1,e,n,t,i,l,2),v("x","z","y",1,-1,e,n,-t,i,l,3),v("x","y","z",1,-1,e,t,n,i,a,4),v("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(g,2));function v(T,b,E,L,R,N,G,B,z,Q,C){const P=N/z,q=G/Q,ae=N/2,we=G/2,V=B/2,te=z+1,ce=Q+1;let me=0,fe=0;const J=new W;for(let pe=0;pe<ce;pe++){const Ee=pe*q-we;for(let K=0;K<te;K++){const Z=K*P-ae;J[T]=Z*L,J[b]=Ee*R,J[E]=V,f.push(J.x,J.y,J.z),J[T]=0,J[b]=0,J[E]=B>0?1:-1,p.push(J.x,J.y,J.z),g.push(K/z),g.push(1-pe/Q),me+=1}}for(let pe=0;pe<Q;pe++)for(let Ee=0;Ee<z;Ee++){const K=_+Ee+te*pe,Z=_+Ee+te*(pe+1),ie=_+(Ee+1)+te*(pe+1),Ce=_+(Ee+1)+te*pe;h.push(K,Z,Ce),h.push(Z,ie,Ce),fe+=6}c.addGroup(M,fe,C),M+=fe,_+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(r){const e={};for(let t=0;t<r.length;t++){const n=wr(r[t]);for(const i in n)e[i]=n[i]}return e}function lp(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function ch(r){return r.getRenderTarget()===null?r.outputColorSpace:Et.workingColorSpace}const cp={clone:wr,merge:fn};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ki extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const l=this.uniforms[i].value;l&&l.isTexture?t.uniforms[i]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[i]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[i]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[i]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[i]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[i]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[i]={type:"m4",value:l.toArray()}:t.uniforms[i]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uh extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class pn extends uh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(is*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const l=this.view;if(this.view!==null&&this.view.enabled){const h=l.fullWidth,f=l.fullHeight;a+=l.offsetX*i/h,t-=l.offsetY*n/f,i*=l.width/h,n*=l.height/f}const c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fr=-90,dr=1;class fp extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pn(fr,dr,e,t);i.layers=this.layers,this.add(i);const a=new pn(fr,dr,e,t);a.layers=this.layers,this.add(a);const l=new pn(fr,dr,e,t);l.layers=this.layers,this.add(l);const c=new pn(fr,dr,e,t);c.layers=this.layers,this.add(c);const h=new pn(fr,dr,e,t);h.layers=this.layers,this.add(h);const f=new pn(fr,dr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,l,c,h]=t;for(const f of t)this.remove(f);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,l,c,h,f,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,a),e.setRenderTarget(n,1,i),e.render(t,l),e.setRenderTarget(n,2,i),e.render(t,c),e.setRenderTarget(n,3,i),e.render(t,h),e.setRenderTarget(n,4,i),e.render(t,f),n.texture.generateMipmaps=T,e.setRenderTarget(n,5,i),e.render(t,p),e.setRenderTarget(g,_,M),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class hh extends en{constructor(e,t,n,i,a,l,c,h,f,p){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,i,a,l,c,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dp extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ss("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Vi?Gt:Ln),this.texture=new hh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new us(5,5,5),a=new ki({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Mi});a.uniforms.tEquirect.value=t;const l=new Pn(i,a),c=t.minFilter;return t.minFilter===Gi&&(t.minFilter=dn),new fp(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,i){const a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,i);e.setRenderTarget(a)}}const po=new W,pp=new W,mp=new dt;class Ii{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=po.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(po),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mp.getNormalMatrix(e),i=this.coplanarPoint(po).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Xn,ea=new W;class Zo{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,a=new Ii,l=new Ii){this.planes=[e,t,n,i,a,l]}set(e,t,n,i,a,l){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(a),c[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi){const n=this.planes,i=e.elements,a=i[0],l=i[1],c=i[2],h=i[3],f=i[4],p=i[5],g=i[6],_=i[7],M=i[8],v=i[9],T=i[10],b=i[11],E=i[12],L=i[13],R=i[14],N=i[15];if(n[0].setComponents(h-a,_-f,b-M,N-E).normalize(),n[1].setComponents(h+a,_+f,b+M,N+E).normalize(),n[2].setComponents(h+l,_+p,b+v,N+L).normalize(),n[3].setComponents(h-l,_-p,b-v,N-L).normalize(),n[4].setComponents(h-c,_-g,b-T,N-R).normalize(),t===oi)n[5].setComponents(h+c,_+g,b+T,N+R).normalize();else if(t===ya)n[5].setComponents(c,g,T,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ea.x=i.normal.x>0?e.max.x:e.min.x,ea.y=i.normal.y>0?e.max.y:e.min.y,ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fh(){let r=null,e=!1,t=null,n=null;function i(a,l){t(a,l),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function gp(r,e){const t=e.isWebGL2,n=new WeakMap;function i(f,p){const g=f.array,_=f.usage,M=g.byteLength,v=r.createBuffer();r.bindBuffer(p,v),r.bufferData(p,g,_),f.onUploadCallback();let T;if(g instanceof Float32Array)T=r.FLOAT;else if(g instanceof Uint16Array)if(f.isFloat16BufferAttribute)if(t)T=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else T=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)T=r.SHORT;else if(g instanceof Uint32Array)T=r.UNSIGNED_INT;else if(g instanceof Int32Array)T=r.INT;else if(g instanceof Int8Array)T=r.BYTE;else if(g instanceof Uint8Array)T=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)T=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:v,type:T,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:M}}function a(f,p,g){const _=p.array,M=p._updateRange,v=p.updateRanges;if(r.bindBuffer(g,f),M.count===-1&&v.length===0&&r.bufferSubData(g,0,_),v.length!==0){for(let T=0,b=v.length;T<b;T++){const E=v[T];t?r.bufferSubData(g,E.start*_.BYTES_PER_ELEMENT,_,E.start,E.count):r.bufferSubData(g,E.start*_.BYTES_PER_ELEMENT,_.subarray(E.start,E.start+E.count))}p.clearUpdateRanges()}M.count!==-1&&(t?r.bufferSubData(g,M.offset*_.BYTES_PER_ELEMENT,_,M.offset,M.count):r.bufferSubData(g,M.offset*_.BYTES_PER_ELEMENT,_.subarray(M.offset,M.offset+M.count)),M.count=-1),p.onUploadCallback()}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),n.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=n.get(f);p&&(r.deleteBuffer(p.buffer),n.delete(f))}function h(f,p){if(f.isGLBufferAttribute){const _=n.get(f);(!_||_.version<f.version)&&n.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}f.isInterleavedBufferAttribute&&(f=f.data);const g=n.get(f);if(g===void 0)n.set(f,i(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(g.buffer,f,p),g.version=f.version}}return{get:l,remove:c,update:h}}class Jo extends cn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,l=t/2,c=Math.floor(n),h=Math.floor(i),f=c+1,p=h+1,g=e/c,_=t/h,M=[],v=[],T=[],b=[];for(let E=0;E<p;E++){const L=E*_-l;for(let R=0;R<f;R++){const N=R*g-a;v.push(N,-L,0),T.push(0,0,1),b.push(R/c),b.push(1-E/h)}}for(let E=0;E<h;E++)for(let L=0;L<c;L++){const R=L+f*E,N=L+f*(E+1),G=L+1+f*(E+1),B=L+1+f*E;M.push(R,N,B),M.push(N,G,B)}this.setIndex(M),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(T,3)),this.setAttribute("uv",new Xt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jo(e.width,e.height,e.widthSegments,e.heightSegments)}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Kp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,_m=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Im=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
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
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Sg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ig=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hg=`#define TOON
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
}`,kg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Yg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Kg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ut={alphahash_fragment:_p,alphahash_pars_fragment:vp,alphamap_fragment:yp,alphamap_pars_fragment:xp,alphatest_fragment:Mp,alphatest_pars_fragment:Ep,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:Ap,batching_vertex:Tp,begin_vertex:wp,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Lp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Np,color_fragment:Fp,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:zp,common:Vp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:kp,displacementmap_vertex:Wp,emissivemap_fragment:Xp,emissivemap_pars_fragment:jp,colorspace_fragment:Yp,colorspace_pars_fragment:qp,envmap_fragment:Kp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:um,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:rm,lightmap_fragment:sm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:hm,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:_m,lights_fragment_maps:vm,lights_fragment_end:ym,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:bm,map_fragment:Sm,map_pars_fragment:Am,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphcolor_vertex:Lm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:km,opaque_fragment:Wm,packing:Xm,premultiplied_alpha_fragment:jm,project_vertex:Ym,dithering_fragment:qm,dithering_pars_fragment:Km,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:rg,skinnormal_vertex:sg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:ug,transmission_pars_fragment:hg,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:_g,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:xg,cube_frag:Mg,depth_vert:Eg,depth_frag:bg,distanceRGBA_vert:Sg,distanceRGBA_frag:Ag,equirect_vert:Tg,equirect_frag:wg,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Lg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:Hg,meshtoon_frag:kg,points_vert:Wg,points_frag:Xg,shadow_vert:jg,shadow_frag:Yg,sprite_vert:qg,sprite_frag:Kg},Pe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Gn={basic:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:fn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:fn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ot(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:fn([Pe.points,Pe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:fn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:fn([Pe.common,Pe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:fn([Pe.sprite,Pe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:fn([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:fn([Pe.lights,Pe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Gn.physical={uniforms:fn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const ta={r:0,b:0,g:0};function $g(r,e,t,n,i,a,l){const c=new ot(0);let h=a===!0?0:1,f,p,g=null,_=0,M=null;function v(b,E){let L=!1,R=E.isScene===!0?E.background:null;R&&R.isTexture&&(R=(E.backgroundBlurriness>0?t:e).get(R)),R===null?T(c,h):R&&R.isColor&&(T(R,1),L=!0);const N=r.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,l):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(r.autoClear||L)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),R&&(R.isCubeTexture||R.mapping===Ma)?(p===void 0&&(p=new Pn(new us(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:wr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(G,B,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),p.material.uniforms.envMap.value=R,p.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.toneMapped=Et.getTransfer(R.colorSpace)!==Ut,(g!==R||_!==R.version||M!==r.toneMapping)&&(p.material.needsUpdate=!0,g=R,_=R.version,M=r.toneMapping),p.layers.enableAll(),b.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(f===void 0&&(f=new Pn(new Jo(2,2),new ki({name:"BackgroundMaterial",uniforms:wr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=R,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.toneMapped=Et.getTransfer(R.colorSpace)!==Ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),f.material.uniforms.uvTransform.value.copy(R.matrix),(g!==R||_!==R.version||M!==r.toneMapping)&&(f.material.needsUpdate=!0,g=R,_=R.version,M=r.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null))}function T(b,E){b.getRGB(ta,ch(r)),n.buffers.color.setClear(ta.r,ta.g,ta.b,E,l)}return{getClearColor:function(){return c},setClearColor:function(b,E=1){c.set(b),h=E,T(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,T(c,h)},render:v}}function Zg(r,e,t,n){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),l=n.isWebGL2||a!==null,c={},h=b(null);let f=h,p=!1;function g(V,te,ce,me,fe){let J=!1;if(l){const pe=T(me,ce,te);f!==pe&&(f=pe,M(f.object)),J=E(V,me,ce,fe),J&&L(V,me,ce,fe)}else{const pe=te.wireframe===!0;(f.geometry!==me.id||f.program!==ce.id||f.wireframe!==pe)&&(f.geometry=me.id,f.program=ce.id,f.wireframe=pe,J=!0)}fe!==null&&t.update(fe,r.ELEMENT_ARRAY_BUFFER),(J||p)&&(p=!1,Q(V,te,ce,me),fe!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(fe).buffer))}function _(){return n.isWebGL2?r.createVertexArray():a.createVertexArrayOES()}function M(V){return n.isWebGL2?r.bindVertexArray(V):a.bindVertexArrayOES(V)}function v(V){return n.isWebGL2?r.deleteVertexArray(V):a.deleteVertexArrayOES(V)}function T(V,te,ce){const me=ce.wireframe===!0;let fe=c[V.id];fe===void 0&&(fe={},c[V.id]=fe);let J=fe[te.id];J===void 0&&(J={},fe[te.id]=J);let pe=J[me];return pe===void 0&&(pe=b(_()),J[me]=pe),pe}function b(V){const te=[],ce=[],me=[];for(let fe=0;fe<i;fe++)te[fe]=0,ce[fe]=0,me[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:ce,attributeDivisors:me,object:V,attributes:{},index:null}}function E(V,te,ce,me){const fe=f.attributes,J=te.attributes;let pe=0;const Ee=ce.getAttributes();for(const K in Ee)if(Ee[K].location>=0){const ie=fe[K];let Ce=J[K];if(Ce===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(Ce=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(Ce=V.instanceColor)),ie===void 0||ie.attribute!==Ce||Ce&&ie.data!==Ce.data)return!0;pe++}return f.attributesNum!==pe||f.index!==me}function L(V,te,ce,me){const fe={},J=te.attributes;let pe=0;const Ee=ce.getAttributes();for(const K in Ee)if(Ee[K].location>=0){let ie=J[K];ie===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(ie=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(ie=V.instanceColor));const Ce={};Ce.attribute=ie,ie&&ie.data&&(Ce.data=ie.data),fe[K]=Ce,pe++}f.attributes=fe,f.attributesNum=pe,f.index=me}function R(){const V=f.newAttributes;for(let te=0,ce=V.length;te<ce;te++)V[te]=0}function N(V){G(V,0)}function G(V,te){const ce=f.newAttributes,me=f.enabledAttributes,fe=f.attributeDivisors;ce[V]=1,me[V]===0&&(r.enableVertexAttribArray(V),me[V]=1),fe[V]!==te&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](V,te),fe[V]=te)}function B(){const V=f.newAttributes,te=f.enabledAttributes;for(let ce=0,me=te.length;ce<me;ce++)te[ce]!==V[ce]&&(r.disableVertexAttribArray(ce),te[ce]=0)}function z(V,te,ce,me,fe,J,pe){pe===!0?r.vertexAttribIPointer(V,te,ce,fe,J):r.vertexAttribPointer(V,te,ce,me,fe,J)}function Q(V,te,ce,me){if(n.isWebGL2===!1&&(V.isInstancedMesh||me.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;R();const fe=me.attributes,J=ce.getAttributes(),pe=te.defaultAttributeValues;for(const Ee in J){const K=J[Ee];if(K.location>=0){let Z=fe[Ee];if(Z===void 0&&(Ee==="instanceMatrix"&&V.instanceMatrix&&(Z=V.instanceMatrix),Ee==="instanceColor"&&V.instanceColor&&(Z=V.instanceColor)),Z!==void 0){const ie=Z.normalized,Ce=Z.itemSize,We=t.get(Z);if(We===void 0)continue;const Be=We.buffer,Qe=We.type,ze=We.bytesPerElement,Xe=n.isWebGL2===!0&&(Qe===r.INT||Qe===r.UNSIGNED_INT||Z.gpuType===Wu);if(Z.isInterleavedBufferAttribute){const Ze=Z.data,ne=Ze.stride,Pt=Z.offset;if(Ze.isInstancedInterleavedBuffer){for(let Ke=0;Ke<K.locationSize;Ke++)G(K.location+Ke,Ze.meshPerAttribute);V.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let Ke=0;Ke<K.locationSize;Ke++)N(K.location+Ke);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let Ke=0;Ke<K.locationSize;Ke++)z(K.location+Ke,Ce/K.locationSize,Qe,ie,ne*ze,(Pt+Ce/K.locationSize*Ke)*ze,Xe)}else{if(Z.isInstancedBufferAttribute){for(let Ze=0;Ze<K.locationSize;Ze++)G(K.location+Ze,Z.meshPerAttribute);V.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ze=0;Ze<K.locationSize;Ze++)N(K.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,Be);for(let Ze=0;Ze<K.locationSize;Ze++)z(K.location+Ze,Ce/K.locationSize,Qe,ie,Ce*ze,Ce/K.locationSize*Ze*ze,Xe)}}else if(pe!==void 0){const ie=pe[Ee];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(K.location,ie);break;case 3:r.vertexAttrib3fv(K.location,ie);break;case 4:r.vertexAttrib4fv(K.location,ie);break;default:r.vertexAttrib1fv(K.location,ie)}}}}B()}function C(){ae();for(const V in c){const te=c[V];for(const ce in te){const me=te[ce];for(const fe in me)v(me[fe].object),delete me[fe];delete te[ce]}delete c[V]}}function P(V){if(c[V.id]===void 0)return;const te=c[V.id];for(const ce in te){const me=te[ce];for(const fe in me)v(me[fe].object),delete me[fe];delete te[ce]}delete c[V.id]}function q(V){for(const te in c){const ce=c[te];if(ce[V.id]===void 0)continue;const me=ce[V.id];for(const fe in me)v(me[fe].object),delete me[fe];delete ce[V.id]}}function ae(){we(),p=!0,f!==h&&(f=h,M(f.object))}function we(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:g,reset:ae,resetDefaultState:we,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:q,initAttributes:R,enableAttribute:N,disableUnusedAttributes:B}}function Jg(r,e,t,n){const i=n.isWebGL2;let a;function l(p){a=p}function c(p,g){r.drawArrays(a,p,g),t.update(g,a,1)}function h(p,g,_){if(_===0)return;let M,v;if(i)M=r,v="drawArraysInstanced";else if(M=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",M===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}M[v](a,p,g,_),t.update(g,a,_)}function f(p,g,_){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<_;v++)this.render(p[v],g[v]);else{M.multiDrawArraysWEBGL(a,p,0,g,0,_);let v=0;for(let T=0;T<_;T++)v+=g[T];t.update(v,a,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Qg(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(z){if(z==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const l=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext";let c=t.precision!==void 0?t.precision:"highp";const h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=l||e.has("WEBGL_draw_buffers"),p=t.logarithmicDepthBuffer===!0,g=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),T=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),L=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,N=l||e.has("OES_texture_float"),G=R&&N,B=l?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:l,drawBuffers:f,getMaxAnisotropy:i,getMaxPrecision:a,precision:c,logarithmicDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:T,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:L,vertexTextures:R,floatFragmentTextures:N,floatVertexTextures:G,maxSamples:B}}function e_(r){const e=this;let t=null,n=0,i=!1,a=!1;const l=new Ii,c=new dt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const M=g.length!==0||_||n!==0||i;return i=_,n=g.length,M},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,M){const v=g.clippingPlanes,T=g.clipIntersection,b=g.clipShadows,E=r.get(g);if(!i||v===null||v.length===0||a&&!b)a?p(null):f();else{const L=a?0:n,R=L*4;let N=E.clippingState||null;h.value=N,N=p(v,_,R,M);for(let G=0;G!==R;++G)N[G]=t[G];E.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,_,M,v){const T=g!==null?g.length:0;let b=null;if(T!==0){if(b=h.value,v!==!0||b===null){const E=M+T*4,L=_.matrixWorldInverse;c.getNormalMatrix(L),(b===null||b.length<E)&&(b=new Float32Array(E));for(let R=0,N=M;R!==T;++R,N+=4)l.copy(g[R]).applyMatrix4(L,c),l.normal.toArray(b,N),b[N+3]=l.constant}h.value=b,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,b}}function t_(r){let e=new WeakMap;function t(l,c){return c===No?l.mapping=Mr:c===Fo&&(l.mapping=Er),l}function n(l){if(l&&l.isTexture){const c=l.mapping;if(c===No||c===Fo)if(e.has(l)){const h=e.get(l).texture;return t(h,l.mapping)}else{const h=l.image;if(h&&h.height>0){const f=new dp(h.height/2);return f.fromEquirectangularTexture(r,l),e.set(l,f),l.addEventListener("dispose",i),t(f.texture,l.mapping)}else return null}}return l}function i(l){const c=l.target;c.removeEventListener("dispose",i);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class Qo extends uh{constructor(e=-1,t=1,n=1,i=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,l=n+e,c=i+t,h=i-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,c-=p*this.view.offsetY,h=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gr=4,Wc=[.125,.215,.35,.446,.526,.582],Ni=20,mo=new Qo,Xc=new ot;let go=null,_o=0,vo=0;const Di=(1+Math.sqrt(5))/2,pr=1/Di,jc=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Di,pr),new W(0,Di,-pr),new W(pr,0,Di),new W(-pr,0,Di),new W(Di,pr,0),new W(-Di,pr,0)];class Yc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(go,_o,vo),e.scissorTest=!1,na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),go=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),vo=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:os,format:Cn,colorSpace:Jt,depthBuffer:!1},i=qc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n_(a)),this._blurMaterial=i_(a,e,t)}return i}_compileMaterial(e){const t=new Pn(this._lodPlanes[0],e);this._renderer.compile(t,mo)}_sceneToCubeUV(e,t,n,i){const c=new pn(90,1,t,n),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Xc),p.toneMapping=Ei,p.autoClear=!1;const M=new Fi({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),v=new Pn(new us,M);let T=!1;const b=e.background;b?b.isColor&&(M.color.copy(b),e.background=null,T=!0):(M.color.copy(Xc),T=!0);for(let E=0;E<6;E++){const L=E%3;L===0?(c.up.set(0,h[E],0),c.lookAt(f[E],0,0)):L===1?(c.up.set(0,0,h[E]),c.lookAt(0,f[E],0)):(c.up.set(0,h[E],0),c.lookAt(0,0,f[E]));const R=this._cubeSize;na(i,L*R,E>2?R:0,R,R),p.setRenderTarget(i),T&&p.render(v,c),p.render(e,c)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Mr||e.mapping===Er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$c()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const a=i?this._cubemapMaterial:this._equirectMaterial,l=new Pn(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=e;const h=this._cubeSize;na(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(l,mo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),l=jc[(i-1)%jc.length];this._blur(e,i-1,i,a,l)}t.autoClear=n}_blur(e,t,n,i,a){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,i,"latitudinal",a),this._halfBlur(l,e,n,n,i,"longitudinal",a)}_halfBlur(e,t,n,i,a,l,c){const h=this._renderer,f=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new Pn(this._lodPlanes[i],f),_=f.uniforms,M=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*M):2*Math.PI/(2*Ni-1),T=a/v,b=isFinite(a)?1+Math.floor(p*T):Ni;b>Ni&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ni}`);const E=[];let L=0;for(let z=0;z<Ni;++z){const Q=z/T,C=Math.exp(-Q*Q/2);E.push(C),z===0?L+=C:z<b&&(L+=2*C)}for(let z=0;z<E.length;z++)E[z]=E[z]/L;_.envMap.value=e.texture,_.samples.value=b,_.weights.value=E,_.latitudinal.value=l==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:R}=this;_.dTheta.value=v,_.mipInt.value=R-n;const N=this._sizeLods[i],G=3*N*(i>R-gr?i-R+gr:0),B=4*(this._cubeSize-N);na(t,G,B,3*N,2*N),h.setRenderTarget(t),h.render(g,mo)}}function n_(r){const e=[],t=[],n=[];let i=r;const a=r-gr+1+Wc.length;for(let l=0;l<a;l++){const c=Math.pow(2,i);t.push(c);let h=1/c;l>r-gr?h=Wc[l-r+gr-1]:l===0&&(h=0),n.push(h);const f=1/(c-2),p=-f,g=1+f,_=[p,p,g,p,g,g,p,p,g,g,p,g],M=6,v=6,T=3,b=2,E=1,L=new Float32Array(T*v*M),R=new Float32Array(b*v*M),N=new Float32Array(E*v*M);for(let B=0;B<M;B++){const z=B%3*2/3-1,Q=B>2?0:-1,C=[z,Q,0,z+2/3,Q,0,z+2/3,Q+1,0,z,Q,0,z+2/3,Q+1,0,z,Q+1,0];L.set(C,T*v*B),R.set(_,b*v*B);const P=[B,B,B,B,B,B];N.set(P,E*v*B)}const G=new cn;G.setAttribute("position",new ln(L,T)),G.setAttribute("uv",new ln(R,b)),G.setAttribute("faceIndex",new ln(N,E)),e.push(G),i>gr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qc(r,e,t){const n=new Hi(r,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function i_(r,e,t){const n=new Float32Array(Ni),i=new W(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Kc(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function $c(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function r_(r){let e=new WeakMap,t=null;function n(c){if(c&&c.isTexture){const h=c.mapping,f=h===No||h===Fo,p=h===Mr||h===Er;if(f||p)if(c.isRenderTargetTexture&&c.needsPMREMUpdate===!0){c.needsPMREMUpdate=!1;let g=e.get(c);return t===null&&(t=new Yc(r)),g=f?t.fromEquirectangular(c,g):t.fromCubemap(c,g),e.set(c,g),g.texture}else{if(e.has(c))return e.get(c).texture;{const g=c.image;if(f&&g&&g.height>0||p&&g&&i(g)){t===null&&(t=new Yc(r));const _=f?t.fromEquirectangular(c):t.fromCubemap(c);return e.set(c,_),c.addEventListener("dispose",a),_.texture}else return null}}}return c}function i(c){let h=0;const f=6;for(let p=0;p<f;p++)c[p]!==void 0&&h++;return h===f}function a(c){const h=c.target;h.removeEventListener("dispose",a);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function s_(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function a_(r,e,t,n){const i={},a=new WeakMap;function l(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);for(const v in _.morphAttributes){const T=_.morphAttributes[v];for(let b=0,E=T.length;b<E;b++)e.remove(T[b])}_.removeEventListener("dispose",l),delete i[_.id];const M=a.get(_);M&&(e.remove(M),a.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]===!0||(_.addEventListener("dispose",l),i[_.id]=!0,t.memory.geometries++),_}function h(g){const _=g.attributes;for(const v in _)e.update(_[v],r.ARRAY_BUFFER);const M=g.morphAttributes;for(const v in M){const T=M[v];for(let b=0,E=T.length;b<E;b++)e.update(T[b],r.ARRAY_BUFFER)}}function f(g){const _=[],M=g.index,v=g.attributes.position;let T=0;if(M!==null){const L=M.array;T=M.version;for(let R=0,N=L.length;R<N;R+=3){const G=L[R+0],B=L[R+1],z=L[R+2];_.push(G,B,B,z,z,G)}}else if(v!==void 0){const L=v.array;T=v.version;for(let R=0,N=L.length/3-1;R<N;R+=3){const G=R+0,B=R+1,z=R+2;_.push(G,B,B,z,z,G)}}else return;const b=new(th(_)?lh:oh)(_,1);b.version=T;const E=a.get(g);E&&e.remove(E),a.set(g,b)}function p(g){const _=a.get(g);if(_){const M=g.index;M!==null&&_.version<M.version&&f(g)}else f(g);return a.get(g)}return{get:c,update:h,getWireframeAttribute:p}}function o_(r,e,t,n){const i=n.isWebGL2;let a;function l(M){a=M}let c,h;function f(M){c=M.type,h=M.bytesPerElement}function p(M,v){r.drawElements(a,v,c,M*h),t.update(v,a,1)}function g(M,v,T){if(T===0)return;let b,E;if(i)b=r,E="drawElementsInstanced";else if(b=e.get("ANGLE_instanced_arrays"),E="drawElementsInstancedANGLE",b===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[E](a,v,c,M*h,T),t.update(v,a,T)}function _(M,v,T){if(T===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let E=0;E<T;E++)this.render(M[E]/h,v[E]);else{b.multiDrawElementsWEBGL(a,v,0,c,M,0,T);let E=0;for(let L=0;L<T;L++)E+=v[L];t.update(E,a,1)}}this.setMode=l,this.setIndex=f,this.render=p,this.renderInstances=g,this.renderMultiDraw=_}function l_(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case r.TRIANGLES:t.triangles+=c*(a/3);break;case r.LINES:t.lines+=c*(a/2);break;case r.LINE_STRIP:t.lines+=c*(a-1);break;case r.LINE_LOOP:t.lines+=c*a;break;case r.POINTS:t.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function c_(r,e){return r[0]-e[0]}function u_(r,e){return Math.abs(e[1])-Math.abs(r[1])}function h_(r,e,t){const n={},i=new Float32Array(8),a=new WeakMap,l=new Lt,c=[];for(let f=0;f<8;f++)c[f]=[f,0];function h(f,p,g){const _=f.morphTargetInfluences;if(e.isWebGL2===!0){const M=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,v=M!==void 0?M.length:0;let T=a.get(p);if(T===void 0||T.count!==v){let V=function(){ae.dispose(),a.delete(p),p.removeEventListener("dispose",V)};T!==void 0&&T.texture.dispose();const L=p.morphAttributes.position!==void 0,R=p.morphAttributes.normal!==void 0,N=p.morphAttributes.color!==void 0,G=p.morphAttributes.position||[],B=p.morphAttributes.normal||[],z=p.morphAttributes.color||[];let Q=0;L===!0&&(Q=1),R===!0&&(Q=2),N===!0&&(Q=3);let C=p.attributes.position.count*Q,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const q=new Float32Array(C*P*4*v),ae=new rh(q,C,P,v);ae.type=ai,ae.needsUpdate=!0;const we=Q*4;for(let te=0;te<v;te++){const ce=G[te],me=B[te],fe=z[te],J=C*P*4*te;for(let pe=0;pe<ce.count;pe++){const Ee=pe*we;L===!0&&(l.fromBufferAttribute(ce,pe),q[J+Ee+0]=l.x,q[J+Ee+1]=l.y,q[J+Ee+2]=l.z,q[J+Ee+3]=0),R===!0&&(l.fromBufferAttribute(me,pe),q[J+Ee+4]=l.x,q[J+Ee+5]=l.y,q[J+Ee+6]=l.z,q[J+Ee+7]=0),N===!0&&(l.fromBufferAttribute(fe,pe),q[J+Ee+8]=l.x,q[J+Ee+9]=l.y,q[J+Ee+10]=l.z,q[J+Ee+11]=fe.itemSize===4?l.w:1)}}T={count:v,texture:ae,size:new ct(C,P)},a.set(p,T),p.addEventListener("dispose",V)}let b=0;for(let L=0;L<_.length;L++)b+=_[L];const E=p.morphTargetsRelative?1:1-b;g.getUniforms().setValue(r,"morphTargetBaseInfluence",E),g.getUniforms().setValue(r,"morphTargetInfluences",_),g.getUniforms().setValue(r,"morphTargetsTexture",T.texture,t),g.getUniforms().setValue(r,"morphTargetsTextureSize",T.size)}else{const M=_===void 0?0:_.length;let v=n[p.id];if(v===void 0||v.length!==M){v=[];for(let R=0;R<M;R++)v[R]=[R,0];n[p.id]=v}for(let R=0;R<M;R++){const N=v[R];N[0]=R,N[1]=_[R]}v.sort(u_);for(let R=0;R<8;R++)R<M&&v[R][1]?(c[R][0]=v[R][0],c[R][1]=v[R][1]):(c[R][0]=Number.MAX_SAFE_INTEGER,c[R][1]=0);c.sort(c_);const T=p.morphAttributes.position,b=p.morphAttributes.normal;let E=0;for(let R=0;R<8;R++){const N=c[R],G=N[0],B=N[1];G!==Number.MAX_SAFE_INTEGER&&B?(T&&p.getAttribute("morphTarget"+R)!==T[G]&&p.setAttribute("morphTarget"+R,T[G]),b&&p.getAttribute("morphNormal"+R)!==b[G]&&p.setAttribute("morphNormal"+R,b[G]),i[R]=B,E+=B):(T&&p.hasAttribute("morphTarget"+R)===!0&&p.deleteAttribute("morphTarget"+R),b&&p.hasAttribute("morphNormal"+R)===!0&&p.deleteAttribute("morphNormal"+R),i[R]=0)}const L=p.morphTargetsRelative?1:1-E;g.getUniforms().setValue(r,"morphTargetBaseInfluence",L),g.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:h}}function f_(r,e,t,n){let i=new WeakMap;function a(h){const f=n.render.frame,p=h.geometry,g=e.get(h,p);if(i.get(g)!==f&&(e.update(g),i.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),i.get(h)!==f&&(t.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,r.ARRAY_BUFFER),i.set(h,f))),h.isSkinnedMesh){const _=h.skeleton;i.get(_)!==f&&(_.update(),i.set(_,f))}return g}function l(){i=new WeakMap}function c(h){const f=h.target;f.removeEventListener("dispose",c),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}class dh extends en{constructor(e,t,n,i,a,l,c,h,f,p){if(p=p!==void 0?p:zi,p!==zi&&p!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===zi&&(n=yi),n===void 0&&p===Sr&&(n=Bi),super(null,i,a,l,c,h,p,n,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Zt,this.minFilter=h!==void 0?h:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ph=new en,mh=new dh(1,1);mh.compareFunction=eh;const gh=new rh,_h=new $d,vh=new hh,Zc=[],Jc=[],Qc=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function Pr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let a=Zc[i];if(a===void 0&&(a=new Float32Array(i),Zc[i]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,r[l].toArray(a,c)}return a}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Yt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Aa(r,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function d_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function p_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),Yt(t,e)}}function m_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),Yt(t,e)}}function g_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),Yt(t,e)}}function __(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;tu.set(n),r.uniformMatrix2fv(this.addr,!1,tu),Yt(t,n)}}function v_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;eu.set(n),r.uniformMatrix3fv(this.addr,!1,eu),Yt(t,n)}}function y_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Qc.set(n),r.uniformMatrix4fv(this.addr,!1,Qc),Yt(t,n)}}function x_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function M_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),Yt(t,e)}}function E_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),Yt(t,e)}}function b_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),Yt(t,e)}}function S_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function A_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),Yt(t,e)}}function T_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),Yt(t,e)}}function w_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),Yt(t,e)}}function R_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);const a=this.type===r.SAMPLER_2D_SHADOW?mh:ph;t.setTexture2D(e||a,i)}function C_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_h,i)}function L_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vh,i)}function P_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gh,i)}function I_(r){switch(r){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return x_;case 35667:case 35671:return M_;case 35668:case 35672:return E_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return A_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return P_}}function D_(r,e){r.uniform1fv(this.addr,e)}function U_(r,e){const t=Pr(e,this.size,2);r.uniform2fv(this.addr,t)}function N_(r,e){const t=Pr(e,this.size,3);r.uniform3fv(this.addr,t)}function F_(r,e){const t=Pr(e,this.size,4);r.uniform4fv(this.addr,t)}function O_(r,e){const t=Pr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function B_(r,e){const t=Pr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function z_(r,e){const t=Pr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function V_(r,e){r.uniform1iv(this.addr,e)}function G_(r,e){r.uniform2iv(this.addr,e)}function H_(r,e){r.uniform3iv(this.addr,e)}function k_(r,e){r.uniform4iv(this.addr,e)}function W_(r,e){r.uniform1uiv(this.addr,e)}function X_(r,e){r.uniform2uiv(this.addr,e)}function j_(r,e){r.uniform3uiv(this.addr,e)}function Y_(r,e){r.uniform4uiv(this.addr,e)}function q_(r,e,t){const n=this.cache,i=e.length,a=Aa(t,i);jt(n,a)||(r.uniform1iv(this.addr,a),Yt(n,a));for(let l=0;l!==i;++l)t.setTexture2D(e[l]||ph,a[l])}function K_(r,e,t){const n=this.cache,i=e.length,a=Aa(t,i);jt(n,a)||(r.uniform1iv(this.addr,a),Yt(n,a));for(let l=0;l!==i;++l)t.setTexture3D(e[l]||_h,a[l])}function $_(r,e,t){const n=this.cache,i=e.length,a=Aa(t,i);jt(n,a)||(r.uniform1iv(this.addr,a),Yt(n,a));for(let l=0;l!==i;++l)t.setTextureCube(e[l]||vh,a[l])}function Z_(r,e,t){const n=this.cache,i=e.length,a=Aa(t,i);jt(n,a)||(r.uniform1iv(this.addr,a),Yt(n,a));for(let l=0;l!==i;++l)t.setTexture2DArray(e[l]||gh,a[l])}function J_(r){switch(r){case 5126:return D_;case 35664:return U_;case 35665:return N_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return k_;case 5125:return W_;case 36294:return X_;case 36295:return j_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Z_}}class Q_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}}class ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J_(t.type)}}class tv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,l=i.length;a!==l;++a){const c=i[a];c.setValue(e,t[c.id],n)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function nu(r,e){r.seq.push(e),r.map[e.id]=e}function nv(r,e,t){const n=r.name,i=n.length;for(yo.lastIndex=0;;){const a=yo.exec(n),l=yo.lastIndex;let c=a[1];const h=a[2]==="]",f=a[3];if(h&&(c=c|0),f===void 0||f==="["&&l+2===i){nu(t,f===void 0?new Q_(c,r,e):new ev(c,r,e));break}else{let g=t.map[c];g===void 0&&(g=new tv(c),nu(t,g)),t=g}}}class fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=e.getActiveUniform(t,i),l=e.getUniformLocation(t,a.name);nv(a,l,this)}}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,l=t.length;a!==l;++a){const c=t[a],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const l=e[i];l.id in t&&n.push(l)}return n}}function iu(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const iv=37297;let rv=0;function sv(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=i;l<a;l++){const c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}function av(r){const e=Et.getPrimaries(Et.workingColorSpace),t=Et.getPrimaries(r);let n;switch(e===t?n="":e===va&&t===_a?n="LinearDisplayP3ToLinearSRGB":e===_a&&t===va&&(n="LinearSRGBToLinearDisplayP3"),r){case Jt:case Ea:return[n,"LinearTransferOETF"];case Gt:case Ko:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function ru(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+sv(r.getShaderSource(e),l)}else return i}function ov(r,e){const t=av(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lv(r,e){let t;switch(e){case id:t="Linear";break;case rd:t="Reinhard";break;case sd:t="OptimizedCineon";break;case ad:t="ACESFilmic";break;case ld:t="AgX";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function cv(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_r).join(`
`)}function uv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_r).join(`
`)}function hv(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fv(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=r.getActiveAttrib(e,i),l=a.name;let c=1;a.type===r.FLOAT_MAT2&&(c=2),a.type===r.FLOAT_MAT3&&(c=3),a.type===r.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:r.getAttribLocation(e,l),locationSize:c}}return t}function _r(r){return r!==""}function su(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function au(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(r){return r.replace(dv,mv)}const pv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mv(r,e){let t=ut[e];if(t===void 0){const n=pv.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(r){return r.replace(gv,_v)}function _v(r,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function lu(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function yv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Mr:case Er:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xv(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function Mv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Gu:e="ENVMAP_BLENDING_MULTIPLY";break;case td:e="ENVMAP_BLENDING_MIX";break;case nd:e="ENVMAP_BLENDING_ADD";break}return e}function Ev(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bv(r,e,t,n){const i=r.getContext(),a=t.defines;let l=t.vertexShader,c=t.fragmentShader;const h=vv(t),f=yv(t),p=xv(t),g=Mv(t),_=Ev(t),M=t.isWebGL2?"":cv(t),v=uv(t),T=hv(a),b=i.createProgram();let E,L,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(_r).join(`
`),E.length>0&&(E+=`
`),L=[M,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(_r).join(`
`),L.length>0&&(L+=`
`)):(E=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),L=[M,lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ei?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,ov("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),l=Ho(l),l=su(l,t),l=au(l,t),c=Ho(c),c=su(c,t),c=au(c,t),l=ou(l),c=ou(c),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,E=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,L=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+L);const N=R+E+l,G=R+L+c,B=iu(i,i.VERTEX_SHADER,N),z=iu(i,i.FRAGMENT_SHADER,G);i.attachShader(b,B),i.attachShader(b,z),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function Q(ae){if(r.debug.checkShaderErrors){const we=i.getProgramInfoLog(b).trim(),V=i.getShaderInfoLog(B).trim(),te=i.getShaderInfoLog(z).trim();let ce=!0,me=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(ce=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,B,z);else{const fe=ru(i,B,"vertex"),J=ru(i,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Program Info Log: `+we+`
`+fe+`
`+J)}else we!==""?console.warn("THREE.WebGLProgram: Program Info Log:",we):(V===""||te==="")&&(me=!1);me&&(ae.diagnostics={runnable:ce,programLog:we,vertexShader:{log:V,prefix:E},fragmentShader:{log:te,prefix:L}})}i.deleteShader(B),i.deleteShader(z),C=new fa(i,b),P=fv(i,b)}let C;this.getUniforms=function(){return C===void 0&&Q(this),C};let P;this.getAttributes=function(){return P===void 0&&Q(this),P};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=i.getProgramParameter(b,iv)),q},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=z,this}let Sv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(a)===!1&&(l.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tv(e),t.set(e,n)),n}}class Tv{constructor(e){this.id=Sv++,this.code=e,this.usedTimes=0}}function wv(r,e,t,n,i,a,l){const c=new sh,h=new Av,f=[],p=i.isWebGL2,g=i.logarithmicDepthBuffer,_=i.vertexTextures;let M=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(C){return C===0?"uv":`uv${C}`}function b(C,P,q,ae,we){const V=ae.fog,te=we.geometry,ce=C.isMeshStandardMaterial?ae.environment:null,me=(C.isMeshStandardMaterial?t:e).get(C.envMap||ce),fe=me&&me.mapping===Ma?me.image.height:null,J=v[C.type];C.precision!==null&&(M=i.getMaxPrecision(C.precision),M!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",M,"instead."));const pe=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ee=pe!==void 0?pe.length:0;let K=0;te.morphAttributes.position!==void 0&&(K=1),te.morphAttributes.normal!==void 0&&(K=2),te.morphAttributes.color!==void 0&&(K=3);let Z,ie,Ce,We;if(J){const xt=Gn[J];Z=xt.vertexShader,ie=xt.fragmentShader}else Z=C.vertexShader,ie=C.fragmentShader,h.update(C),Ce=h.getVertexShaderID(C),We=h.getFragmentShaderID(C);const Be=r.getRenderTarget(),Qe=we.isInstancedMesh===!0,ze=we.isBatchedMesh===!0,Xe=!!C.map,Ze=!!C.matcap,ne=!!me,Pt=!!C.aoMap,Ke=!!C.lightMap,et=!!C.bumpMap,Oe=!!C.normalMap,yt=!!C.displacementMap,He=!!C.emissiveMap,D=!!C.metalnessMap,I=!!C.roughnessMap,re=C.anisotropy>0,ge=C.clearcoat>0,be=C.iridescence>0,Se=C.sheen>0,Ne=C.transmission>0,Ie=re&&!!C.anisotropyMap,S=ge&&!!C.clearcoatMap,d=ge&&!!C.clearcoatNormalMap,y=ge&&!!C.clearcoatRoughnessMap,w=be&&!!C.iridescenceMap,k=be&&!!C.iridescenceThicknessMap,X=Se&&!!C.sheenColorMap,le=Se&&!!C.sheenRoughnessMap,de=!!C.specularMap,_e=!!C.specularColorMap,Me=!!C.specularIntensityMap,De=Ne&&!!C.transmissionMap,tt=Ne&&!!C.thicknessMap,$e=!!C.gradientMap,ye=!!C.alphaMap,H=C.alphaTest>0,Le=!!C.alphaHash,Re=!!C.extensions,ke=!!te.attributes.uv1,Ae=!!te.attributes.uv2,_t=!!te.attributes.uv3;let pt=Ei;return C.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(pt=r.toneMapping),{isWebGL2:p,shaderID:J,shaderType:C.type,shaderName:C.name,vertexShader:Z,fragmentShader:ie,defines:C.defines,customVertexShaderID:Ce,customFragmentShaderID:We,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:M,batching:ze,instancing:Qe,instancingColor:Qe&&we.instanceColor!==null,supportsVertexTextures:_,outputColorSpace:Be===null?r.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Jt,map:Xe,matcap:Ze,envMap:ne,envMapMode:ne&&me.mapping,envMapCubeUVHeight:fe,aoMap:Pt,lightMap:Ke,bumpMap:et,normalMap:Oe,displacementMap:_&&yt,emissiveMap:He,normalMapObjectSpace:Oe&&C.normalMapType===Ed,normalMapTangentSpace:Oe&&C.normalMapType===Qu,metalnessMap:D,roughnessMap:I,anisotropy:re,anisotropyMap:Ie,clearcoat:ge,clearcoatMap:S,clearcoatNormalMap:d,clearcoatRoughnessMap:y,iridescence:be,iridescenceMap:w,iridescenceThicknessMap:k,sheen:Se,sheenColorMap:X,sheenRoughnessMap:le,specularMap:de,specularColorMap:_e,specularIntensityMap:Me,transmission:Ne,transmissionMap:De,thicknessMap:tt,gradientMap:$e,opaque:C.transparent===!1&&C.blending===vr,alphaMap:ye,alphaTest:H,alphaHash:Le,combine:C.combine,mapUv:Xe&&T(C.map.channel),aoMapUv:Pt&&T(C.aoMap.channel),lightMapUv:Ke&&T(C.lightMap.channel),bumpMapUv:et&&T(C.bumpMap.channel),normalMapUv:Oe&&T(C.normalMap.channel),displacementMapUv:yt&&T(C.displacementMap.channel),emissiveMapUv:He&&T(C.emissiveMap.channel),metalnessMapUv:D&&T(C.metalnessMap.channel),roughnessMapUv:I&&T(C.roughnessMap.channel),anisotropyMapUv:Ie&&T(C.anisotropyMap.channel),clearcoatMapUv:S&&T(C.clearcoatMap.channel),clearcoatNormalMapUv:d&&T(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&T(C.clearcoatRoughnessMap.channel),iridescenceMapUv:w&&T(C.iridescenceMap.channel),iridescenceThicknessMapUv:k&&T(C.iridescenceThicknessMap.channel),sheenColorMapUv:X&&T(C.sheenColorMap.channel),sheenRoughnessMapUv:le&&T(C.sheenRoughnessMap.channel),specularMapUv:de&&T(C.specularMap.channel),specularColorMapUv:_e&&T(C.specularColorMap.channel),specularIntensityMapUv:Me&&T(C.specularIntensityMap.channel),transmissionMapUv:De&&T(C.transmissionMap.channel),thicknessMapUv:tt&&T(C.thicknessMap.channel),alphaMapUv:ye&&T(C.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Oe||re),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:Ae,vertexUv3s:_t,pointsUvs:we.isPoints===!0&&!!te.attributes.uv&&(Xe||ye),fog:!!V,useFog:C.fog===!0,fogExp2:V&&V.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:we.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:K,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:C.dithering,shadowMapEnabled:r.shadowMap.enabled&&q.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Xe&&C.map.isVideoTexture===!0&&Et.getTransfer(C.map.colorSpace)===Ut,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Hn,flipSided:C.side===mn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:Re&&C.extensions.derivatives===!0,extensionFragDepth:Re&&C.extensions.fragDepth===!0,extensionDrawBuffers:Re&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&C.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:p||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function E(C){const P=[];if(C.shaderID?P.push(C.shaderID):(P.push(C.customVertexShaderID),P.push(C.customFragmentShaderID)),C.defines!==void 0)for(const q in C.defines)P.push(q),P.push(C.defines[q]);return C.isRawShaderMaterial===!1&&(L(P,C),R(P,C),P.push(r.outputColorSpace)),P.push(C.customProgramCacheKey),P.join()}function L(C,P){C.push(P.precision),C.push(P.outputColorSpace),C.push(P.envMapMode),C.push(P.envMapCubeUVHeight),C.push(P.mapUv),C.push(P.alphaMapUv),C.push(P.lightMapUv),C.push(P.aoMapUv),C.push(P.bumpMapUv),C.push(P.normalMapUv),C.push(P.displacementMapUv),C.push(P.emissiveMapUv),C.push(P.metalnessMapUv),C.push(P.roughnessMapUv),C.push(P.anisotropyMapUv),C.push(P.clearcoatMapUv),C.push(P.clearcoatNormalMapUv),C.push(P.clearcoatRoughnessMapUv),C.push(P.iridescenceMapUv),C.push(P.iridescenceThicknessMapUv),C.push(P.sheenColorMapUv),C.push(P.sheenRoughnessMapUv),C.push(P.specularMapUv),C.push(P.specularColorMapUv),C.push(P.specularIntensityMapUv),C.push(P.transmissionMapUv),C.push(P.thicknessMapUv),C.push(P.combine),C.push(P.fogExp2),C.push(P.sizeAttenuation),C.push(P.morphTargetsCount),C.push(P.morphAttributeCount),C.push(P.numDirLights),C.push(P.numPointLights),C.push(P.numSpotLights),C.push(P.numSpotLightMaps),C.push(P.numHemiLights),C.push(P.numRectAreaLights),C.push(P.numDirLightShadows),C.push(P.numPointLightShadows),C.push(P.numSpotLightShadows),C.push(P.numSpotLightShadowsWithMaps),C.push(P.numLightProbes),C.push(P.shadowMapType),C.push(P.toneMapping),C.push(P.numClippingPlanes),C.push(P.numClipIntersection),C.push(P.depthPacking)}function R(C,P){c.disableAll(),P.isWebGL2&&c.enable(0),P.supportsVertexTextures&&c.enable(1),P.instancing&&c.enable(2),P.instancingColor&&c.enable(3),P.matcap&&c.enable(4),P.envMap&&c.enable(5),P.normalMapObjectSpace&&c.enable(6),P.normalMapTangentSpace&&c.enable(7),P.clearcoat&&c.enable(8),P.iridescence&&c.enable(9),P.alphaTest&&c.enable(10),P.vertexColors&&c.enable(11),P.vertexAlphas&&c.enable(12),P.vertexUv1s&&c.enable(13),P.vertexUv2s&&c.enable(14),P.vertexUv3s&&c.enable(15),P.vertexTangents&&c.enable(16),P.anisotropy&&c.enable(17),P.alphaHash&&c.enable(18),P.batching&&c.enable(19),C.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.skinning&&c.enable(4),P.morphTargets&&c.enable(5),P.morphNormals&&c.enable(6),P.morphColors&&c.enable(7),P.premultipliedAlpha&&c.enable(8),P.shadowMapEnabled&&c.enable(9),P.useLegacyLights&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),C.push(c.mask)}function N(C){const P=v[C.type];let q;if(P){const ae=Gn[P];q=cp.clone(ae.uniforms)}else q=C.uniforms;return q}function G(C,P){let q;for(let ae=0,we=f.length;ae<we;ae++){const V=f[ae];if(V.cacheKey===P){q=V,++q.usedTimes;break}}return q===void 0&&(q=new bv(r,P,C,a),f.push(q)),q}function B(C){if(--C.usedTimes===0){const P=f.indexOf(C);f[P]=f[f.length-1],f.pop(),C.destroy()}}function z(C){h.remove(C)}function Q(){h.dispose()}return{getParameters:b,getProgramCacheKey:E,getUniforms:N,acquireProgram:G,releaseProgram:B,releaseShaderCache:z,programs:f,dispose:Q}}function Rv(){let r=new WeakMap;function e(a){let l=r.get(a);return l===void 0&&(l={},r.set(a,l)),l}function t(a){r.delete(a)}function n(a,l,c){r.get(a)[l]=c}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Cv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function cu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function uu(){const r=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function l(g,_,M,v,T,b){let E=r[e];return E===void 0?(E={id:g.id,object:g,geometry:_,material:M,groupOrder:v,renderOrder:g.renderOrder,z:T,group:b},r[e]=E):(E.id=g.id,E.object=g,E.geometry=_,E.material=M,E.groupOrder=v,E.renderOrder=g.renderOrder,E.z=T,E.group=b),e++,E}function c(g,_,M,v,T,b){const E=l(g,_,M,v,T,b);M.transmission>0?n.push(E):M.transparent===!0?i.push(E):t.push(E)}function h(g,_,M,v,T,b){const E=l(g,_,M,v,T,b);M.transmission>0?n.unshift(E):M.transparent===!0?i.unshift(E):t.unshift(E)}function f(g,_){t.length>1&&t.sort(g||Cv),n.length>1&&n.sort(_||cu),i.length>1&&i.sort(_||cu)}function p(){for(let g=e,_=r.length;g<_;g++){const M=r[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:c,unshift:h,finish:p,sort:f}}function Lv(){let r=new WeakMap;function e(n,i){const a=r.get(n);let l;return a===void 0?(l=new uu,r.set(n,[l])):i>=a.length?(l=new uu,a.push(l)):l=a[i],l}function t(){r=new WeakMap}return{get:e,dispose:t}}function Pv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ot};break;case"SpotLight":t={position:new W,direction:new W,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new W,halfWidth:new W,halfHeight:new W};break}return r[e.id]=t,t}}}function Iv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Dv=0;function Uv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Nv(r,e){const t=new Pv,n=Iv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new W);const a=new W,l=new ht,c=new ht;function h(p,g){let _=0,M=0,v=0;for(let ae=0;ae<9;ae++)i.probe[ae].set(0,0,0);let T=0,b=0,E=0,L=0,R=0,N=0,G=0,B=0,z=0,Q=0,C=0;p.sort(Uv);const P=g===!0?Math.PI:1;for(let ae=0,we=p.length;ae<we;ae++){const V=p[ae],te=V.color,ce=V.intensity,me=V.distance,fe=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)_+=te.r*ce*P,M+=te.g*ce*P,v+=te.b*ce*P;else if(V.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(V.sh.coefficients[J],ce);C++}else if(V.isDirectionalLight){const J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity*P),V.castShadow){const pe=V.shadow,Ee=n.get(V);Ee.shadowBias=pe.bias,Ee.shadowNormalBias=pe.normalBias,Ee.shadowRadius=pe.radius,Ee.shadowMapSize=pe.mapSize,i.directionalShadow[T]=Ee,i.directionalShadowMap[T]=fe,i.directionalShadowMatrix[T]=V.shadow.matrix,N++}i.directional[T]=J,T++}else if(V.isSpotLight){const J=t.get(V);J.position.setFromMatrixPosition(V.matrixWorld),J.color.copy(te).multiplyScalar(ce*P),J.distance=me,J.coneCos=Math.cos(V.angle),J.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),J.decay=V.decay,i.spot[E]=J;const pe=V.shadow;if(V.map&&(i.spotLightMap[z]=V.map,z++,pe.updateMatrices(V),V.castShadow&&Q++),i.spotLightMatrix[E]=pe.matrix,V.castShadow){const Ee=n.get(V);Ee.shadowBias=pe.bias,Ee.shadowNormalBias=pe.normalBias,Ee.shadowRadius=pe.radius,Ee.shadowMapSize=pe.mapSize,i.spotShadow[E]=Ee,i.spotShadowMap[E]=fe,B++}E++}else if(V.isRectAreaLight){const J=t.get(V);J.color.copy(te).multiplyScalar(ce),J.halfWidth.set(V.width*.5,0,0),J.halfHeight.set(0,V.height*.5,0),i.rectArea[L]=J,L++}else if(V.isPointLight){const J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity*P),J.distance=V.distance,J.decay=V.decay,V.castShadow){const pe=V.shadow,Ee=n.get(V);Ee.shadowBias=pe.bias,Ee.shadowNormalBias=pe.normalBias,Ee.shadowRadius=pe.radius,Ee.shadowMapSize=pe.mapSize,Ee.shadowCameraNear=pe.camera.near,Ee.shadowCameraFar=pe.camera.far,i.pointShadow[b]=Ee,i.pointShadowMap[b]=fe,i.pointShadowMatrix[b]=V.shadow.matrix,G++}i.point[b]=J,b++}else if(V.isHemisphereLight){const J=t.get(V);J.skyColor.copy(V.color).multiplyScalar(ce*P),J.groundColor.copy(V.groundColor).multiplyScalar(ce*P),i.hemi[R]=J,R++}}L>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=_,i.ambient[1]=M,i.ambient[2]=v;const q=i.hash;(q.directionalLength!==T||q.pointLength!==b||q.spotLength!==E||q.rectAreaLength!==L||q.hemiLength!==R||q.numDirectionalShadows!==N||q.numPointShadows!==G||q.numSpotShadows!==B||q.numSpotMaps!==z||q.numLightProbes!==C)&&(i.directional.length=T,i.spot.length=E,i.rectArea.length=L,i.point.length=b,i.hemi.length=R,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.pointShadow.length=G,i.pointShadowMap.length=G,i.spotShadow.length=B,i.spotShadowMap.length=B,i.directionalShadowMatrix.length=N,i.pointShadowMatrix.length=G,i.spotLightMatrix.length=B+z-Q,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=Q,i.numLightProbes=C,q.directionalLength=T,q.pointLength=b,q.spotLength=E,q.rectAreaLength=L,q.hemiLength=R,q.numDirectionalShadows=N,q.numPointShadows=G,q.numSpotShadows=B,q.numSpotMaps=z,q.numLightProbes=C,i.version=Dv++)}function f(p,g){let _=0,M=0,v=0,T=0,b=0;const E=g.matrixWorldInverse;for(let L=0,R=p.length;L<R;L++){const N=p[L];if(N.isDirectionalLight){const G=i.directional[_];G.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),G.direction.sub(a),G.direction.transformDirection(E),_++}else if(N.isSpotLight){const G=i.spot[v];G.position.setFromMatrixPosition(N.matrixWorld),G.position.applyMatrix4(E),G.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),G.direction.sub(a),G.direction.transformDirection(E),v++}else if(N.isRectAreaLight){const G=i.rectArea[T];G.position.setFromMatrixPosition(N.matrixWorld),G.position.applyMatrix4(E),c.identity(),l.copy(N.matrixWorld),l.premultiply(E),c.extractRotation(l),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),G.halfWidth.applyMatrix4(c),G.halfHeight.applyMatrix4(c),T++}else if(N.isPointLight){const G=i.point[M];G.position.setFromMatrixPosition(N.matrixWorld),G.position.applyMatrix4(E),M++}else if(N.isHemisphereLight){const G=i.hemi[b];G.direction.setFromMatrixPosition(N.matrixWorld),G.direction.transformDirection(E),b++}}}return{setup:h,setupView:f,state:i}}function hu(r,e){const t=new Nv(r,e),n=[],i=[];function a(){n.length=0,i.length=0}function l(g){n.push(g)}function c(g){i.push(g)}function h(g){t.setup(n,g)}function f(g){t.setupView(n,g)}return{init:a,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:h,setupLightsView:f,pushLight:l,pushShadow:c}}function Fv(r,e){let t=new WeakMap;function n(a,l=0){const c=t.get(a);let h;return c===void 0?(h=new hu(r,e),t.set(a,[h])):l>=c.length?(h=new hu(r,e),c.push(h)):h=c[l],h}function i(){t=new WeakMap}return{get:n,dispose:i}}class Ov extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bv extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`;function Gv(r,e,t){let n=new Zo;const i=new ct,a=new ct,l=new Lt,c=new Ov({depthPacking:Md}),h=new Bv,f={},p=t.maxTextureSize,g={[li]:mn,[mn]:li,[Hn]:Hn},_=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:zv,fragmentShader:Vv}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const v=new cn;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Pn(v,_),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let E=this.type;this.render=function(B,z,Q){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||B.length===0)return;const C=r.getRenderTarget(),P=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),ae=r.state;ae.setBlending(Mi),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const we=E!==si&&this.type===si,V=E===si&&this.type!==si;for(let te=0,ce=B.length;te<ce;te++){const me=B[te],fe=me.shadow;if(fe===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(fe.autoUpdate===!1&&fe.needsUpdate===!1)continue;i.copy(fe.mapSize);const J=fe.getFrameExtents();if(i.multiply(J),a.copy(fe.mapSize),(i.x>p||i.y>p)&&(i.x>p&&(a.x=Math.floor(p/J.x),i.x=a.x*J.x,fe.mapSize.x=a.x),i.y>p&&(a.y=Math.floor(p/J.y),i.y=a.y*J.y,fe.mapSize.y=a.y)),fe.map===null||we===!0||V===!0){const Ee=this.type!==si?{minFilter:Zt,magFilter:Zt}:{};fe.map!==null&&fe.map.dispose(),fe.map=new Hi(i.x,i.y,Ee),fe.map.texture.name=me.name+".shadowMap",fe.camera.updateProjectionMatrix()}r.setRenderTarget(fe.map),r.clear();const pe=fe.getViewportCount();for(let Ee=0;Ee<pe;Ee++){const K=fe.getViewport(Ee);l.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),ae.viewport(l),fe.updateMatrices(me,Ee),n=fe.getFrustum(),N(z,Q,fe.camera,me,this.type)}fe.isPointLightShadow!==!0&&this.type===si&&L(fe,Q),fe.needsUpdate=!1}E=this.type,b.needsUpdate=!1,r.setRenderTarget(C,P,q)};function L(B,z){const Q=e.update(T);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Hi(i.x,i.y)),_.uniforms.shadow_pass.value=B.map.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,r.setRenderTarget(B.mapPass),r.clear(),r.renderBufferDirect(z,null,Q,_,T,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,r.setRenderTarget(B.map),r.clear(),r.renderBufferDirect(z,null,Q,M,T,null)}function R(B,z,Q,C){let P=null;const q=Q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(q!==void 0)P=q;else if(P=Q.isPointLight===!0?h:c,r.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ae=P.uuid,we=z.uuid;let V=f[ae];V===void 0&&(V={},f[ae]=V);let te=V[we];te===void 0&&(te=P.clone(),V[we]=te,z.addEventListener("dispose",G)),P=te}if(P.visible=z.visible,P.wireframe=z.wireframe,C===si?P.side=z.shadowSide!==null?z.shadowSide:z.side:P.side=z.shadowSide!==null?z.shadowSide:g[z.side],P.alphaMap=z.alphaMap,P.alphaTest=z.alphaTest,P.map=z.map,P.clipShadows=z.clipShadows,P.clippingPlanes=z.clippingPlanes,P.clipIntersection=z.clipIntersection,P.displacementMap=z.displacementMap,P.displacementScale=z.displacementScale,P.displacementBias=z.displacementBias,P.wireframeLinewidth=z.wireframeLinewidth,P.linewidth=z.linewidth,Q.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const ae=r.properties.get(P);ae.light=Q}return P}function N(B,z,Q,C,P){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&P===si)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,B.matrixWorld);const we=e.update(B),V=B.material;if(Array.isArray(V)){const te=we.groups;for(let ce=0,me=te.length;ce<me;ce++){const fe=te[ce],J=V[fe.materialIndex];if(J&&J.visible){const pe=R(B,J,C,P);B.onBeforeShadow(r,B,z,Q,we,pe,fe),r.renderBufferDirect(Q,null,we,pe,B,fe),B.onAfterShadow(r,B,z,Q,we,pe,fe)}}}else if(V.visible){const te=R(B,V,C,P);B.onBeforeShadow(r,B,z,Q,we,te,null),r.renderBufferDirect(Q,null,we,te,B,null),B.onAfterShadow(r,B,z,Q,we,te,null)}}const ae=B.children;for(let we=0,V=ae.length;we<V;we++)N(ae[we],z,Q,C,P)}function G(B){B.target.removeEventListener("dispose",G);for(const Q in f){const C=f[Q],P=B.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function Hv(r,e,t){const n=t.isWebGL2;function i(){let H=!1;const Le=new Lt;let Re=null;const ke=new Lt(0,0,0,0);return{setMask:function(Ae){Re!==Ae&&!H&&(r.colorMask(Ae,Ae,Ae,Ae),Re=Ae)},setLocked:function(Ae){H=Ae},setClear:function(Ae,_t,pt,bt,xt){xt===!0&&(Ae*=bt,_t*=bt,pt*=bt),Le.set(Ae,_t,pt,bt),ke.equals(Le)===!1&&(r.clearColor(Ae,_t,pt,bt),ke.copy(Le))},reset:function(){H=!1,Re=null,ke.set(-1,0,0,0)}}}function a(){let H=!1,Le=null,Re=null,ke=null;return{setTest:function(Ae){Ae?ze(r.DEPTH_TEST):Xe(r.DEPTH_TEST)},setMask:function(Ae){Le!==Ae&&!H&&(r.depthMask(Ae),Le=Ae)},setFunc:function(Ae){if(Re!==Ae){switch(Ae){case qf:r.depthFunc(r.NEVER);break;case Kf:r.depthFunc(r.ALWAYS);break;case $f:r.depthFunc(r.LESS);break;case pa:r.depthFunc(r.LEQUAL);break;case Zf:r.depthFunc(r.EQUAL);break;case Jf:r.depthFunc(r.GEQUAL);break;case Qf:r.depthFunc(r.GREATER);break;case ed:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=Ae}},setLocked:function(Ae){H=Ae},setClear:function(Ae){ke!==Ae&&(r.clearDepth(Ae),ke=Ae)},reset:function(){H=!1,Le=null,Re=null,ke=null}}}function l(){let H=!1,Le=null,Re=null,ke=null,Ae=null,_t=null,pt=null,bt=null,xt=null;return{setTest:function(je){H||(je?ze(r.STENCIL_TEST):Xe(r.STENCIL_TEST))},setMask:function(je){Le!==je&&!H&&(r.stencilMask(je),Le=je)},setFunc:function(je,Tt,gn){(Re!==je||ke!==Tt||Ae!==gn)&&(r.stencilFunc(je,Tt,gn),Re=je,ke=Tt,Ae=gn)},setOp:function(je,Tt,gn){(_t!==je||pt!==Tt||bt!==gn)&&(r.stencilOp(je,Tt,gn),_t=je,pt=Tt,bt=gn)},setLocked:function(je){H=je},setClear:function(je){xt!==je&&(r.clearStencil(je),xt=je)},reset:function(){H=!1,Le=null,Re=null,ke=null,Ae=null,_t=null,pt=null,bt=null,xt=null}}}const c=new i,h=new a,f=new l,p=new WeakMap,g=new WeakMap;let _={},M={},v=new WeakMap,T=[],b=null,E=!1,L=null,R=null,N=null,G=null,B=null,z=null,Q=null,C=new ot(0,0,0),P=0,q=!1,ae=null,we=null,V=null,te=null,ce=null;const me=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let fe=!1,J=0;const pe=r.getParameter(r.VERSION);pe.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(pe)[1]),fe=J>=1):pe.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),fe=J>=2);let Ee=null,K={};const Z=r.getParameter(r.SCISSOR_BOX),ie=r.getParameter(r.VIEWPORT),Ce=new Lt().fromArray(Z),We=new Lt().fromArray(ie);function Be(H,Le,Re,ke){const Ae=new Uint8Array(4),_t=r.createTexture();r.bindTexture(H,_t),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pt=0;pt<Re;pt++)n&&(H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY)?r.texImage3D(Le,0,r.RGBA,1,1,ke,0,r.RGBA,r.UNSIGNED_BYTE,Ae):r.texImage2D(Le+pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ae);return _t}const Qe={};Qe[r.TEXTURE_2D]=Be(r.TEXTURE_2D,r.TEXTURE_2D,1),Qe[r.TEXTURE_CUBE_MAP]=Be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Qe[r.TEXTURE_2D_ARRAY]=Be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Qe[r.TEXTURE_3D]=Be(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),c.setClear(0,0,0,1),h.setClear(1),f.setClear(0),ze(r.DEPTH_TEST),h.setFunc(pa),He(!1),D(Wl),ze(r.CULL_FACE),Oe(Mi);function ze(H){_[H]!==!0&&(r.enable(H),_[H]=!0)}function Xe(H){_[H]!==!1&&(r.disable(H),_[H]=!1)}function Ze(H,Le){return M[H]!==Le?(r.bindFramebuffer(H,Le),M[H]=Le,n&&(H===r.DRAW_FRAMEBUFFER&&(M[r.FRAMEBUFFER]=Le),H===r.FRAMEBUFFER&&(M[r.DRAW_FRAMEBUFFER]=Le)),!0):!1}function ne(H,Le){let Re=T,ke=!1;if(H)if(Re=v.get(Le),Re===void 0&&(Re=[],v.set(Le,Re)),H.isWebGLMultipleRenderTargets){const Ae=H.texture;if(Re.length!==Ae.length||Re[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,pt=Ae.length;_t<pt;_t++)Re[_t]=r.COLOR_ATTACHMENT0+_t;Re.length=Ae.length,ke=!0}}else Re[0]!==r.COLOR_ATTACHMENT0&&(Re[0]=r.COLOR_ATTACHMENT0,ke=!0);else Re[0]!==r.BACK&&(Re[0]=r.BACK,ke=!0);ke&&(t.isWebGL2?r.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function Pt(H){return b!==H?(r.useProgram(H),b=H,!0):!1}const Ke={[Ui]:r.FUNC_ADD,[Df]:r.FUNC_SUBTRACT,[Uf]:r.FUNC_REVERSE_SUBTRACT};if(n)Ke[ql]=r.MIN,Ke[Kl]=r.MAX;else{const H=e.get("EXT_blend_minmax");H!==null&&(Ke[ql]=H.MIN_EXT,Ke[Kl]=H.MAX_EXT)}const et={[Nf]:r.ZERO,[Ff]:r.ONE,[Of]:r.SRC_COLOR,[Do]:r.SRC_ALPHA,[kf]:r.SRC_ALPHA_SATURATE,[Gf]:r.DST_COLOR,[zf]:r.DST_ALPHA,[Bf]:r.ONE_MINUS_SRC_COLOR,[Uo]:r.ONE_MINUS_SRC_ALPHA,[Hf]:r.ONE_MINUS_DST_COLOR,[Vf]:r.ONE_MINUS_DST_ALPHA,[Wf]:r.CONSTANT_COLOR,[Xf]:r.ONE_MINUS_CONSTANT_COLOR,[jf]:r.CONSTANT_ALPHA,[Yf]:r.ONE_MINUS_CONSTANT_ALPHA};function Oe(H,Le,Re,ke,Ae,_t,pt,bt,xt,je){if(H===Mi){E===!0&&(Xe(r.BLEND),E=!1);return}if(E===!1&&(ze(r.BLEND),E=!0),H!==If){if(H!==L||je!==q){if((R!==Ui||B!==Ui)&&(r.blendEquation(r.FUNC_ADD),R=Ui,B=Ui),je)switch(H){case vr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xl:r.blendFunc(r.ONE,r.ONE);break;case jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case vr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xl:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case jl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}N=null,G=null,z=null,Q=null,C.set(0,0,0),P=0,L=H,q=je}return}Ae=Ae||Le,_t=_t||Re,pt=pt||ke,(Le!==R||Ae!==B)&&(r.blendEquationSeparate(Ke[Le],Ke[Ae]),R=Le,B=Ae),(Re!==N||ke!==G||_t!==z||pt!==Q)&&(r.blendFuncSeparate(et[Re],et[ke],et[_t],et[pt]),N=Re,G=ke,z=_t,Q=pt),(bt.equals(C)===!1||xt!==P)&&(r.blendColor(bt.r,bt.g,bt.b,xt),C.copy(bt),P=xt),L=H,q=!1}function yt(H,Le){H.side===Hn?Xe(r.CULL_FACE):ze(r.CULL_FACE);let Re=H.side===mn;Le&&(Re=!Re),He(Re),H.blending===vr&&H.transparent===!1?Oe(Mi):Oe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),c.setMask(H.colorWrite);const ke=H.stencilWrite;f.setTest(ke),ke&&(f.setMask(H.stencilWriteMask),f.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),f.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),re(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ze(r.SAMPLE_ALPHA_TO_COVERAGE):Xe(r.SAMPLE_ALPHA_TO_COVERAGE)}function He(H){ae!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),ae=H)}function D(H){H!==Cf?(ze(r.CULL_FACE),H!==we&&(H===Wl?r.cullFace(r.BACK):H===Lf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Xe(r.CULL_FACE),we=H}function I(H){H!==V&&(fe&&r.lineWidth(H),V=H)}function re(H,Le,Re){H?(ze(r.POLYGON_OFFSET_FILL),(te!==Le||ce!==Re)&&(r.polygonOffset(Le,Re),te=Le,ce=Re)):Xe(r.POLYGON_OFFSET_FILL)}function ge(H){H?ze(r.SCISSOR_TEST):Xe(r.SCISSOR_TEST)}function be(H){H===void 0&&(H=r.TEXTURE0+me-1),Ee!==H&&(r.activeTexture(H),Ee=H)}function Se(H,Le,Re){Re===void 0&&(Ee===null?Re=r.TEXTURE0+me-1:Re=Ee);let ke=K[Re];ke===void 0&&(ke={type:void 0,texture:void 0},K[Re]=ke),(ke.type!==H||ke.texture!==Le)&&(Ee!==Re&&(r.activeTexture(Re),Ee=Re),r.bindTexture(H,Le||Qe[H]),ke.type=H,ke.texture=Le)}function Ne(){const H=K[Ee];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ie(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function S(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function d(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function y(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function w(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(H){Ce.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),Ce.copy(H))}function De(H){We.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),We.copy(H))}function tt(H,Le){let Re=g.get(Le);Re===void 0&&(Re=new WeakMap,g.set(Le,Re));let ke=Re.get(H);ke===void 0&&(ke=r.getUniformBlockIndex(Le,H.name),Re.set(H,ke))}function $e(H,Le){const ke=g.get(Le).get(H);p.get(Le)!==ke&&(r.uniformBlockBinding(Le,ke,H.__bindingPointIndex),p.set(Le,ke))}function ye(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),_={},Ee=null,K={},M={},v=new WeakMap,T=[],b=null,E=!1,L=null,R=null,N=null,G=null,B=null,z=null,Q=null,C=new ot(0,0,0),P=0,q=!1,ae=null,we=null,V=null,te=null,ce=null,Ce.set(0,0,r.canvas.width,r.canvas.height),We.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),f.reset()}return{buffers:{color:c,depth:h,stencil:f},enable:ze,disable:Xe,bindFramebuffer:Ze,drawBuffers:ne,useProgram:Pt,setBlending:Oe,setMaterial:yt,setFlipSided:He,setCullFace:D,setLineWidth:I,setPolygonOffset:re,setScissorTest:ge,activeTexture:be,bindTexture:Se,unbindTexture:Ne,compressedTexImage2D:Ie,compressedTexImage3D:S,texImage2D:de,texImage3D:_e,updateUBOMapping:tt,uniformBlockBinding:$e,texStorage2D:X,texStorage3D:le,texSubImage2D:d,texSubImage3D:y,compressedTexSubImage2D:w,compressedTexSubImage3D:k,scissor:Me,viewport:De,reset:ye}}function kv(r,e,t,n,i,a,l){const c=i.isWebGL2,h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new WeakMap;let g;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,I){return M?new OffscreenCanvas(D,I):cs("canvas")}function T(D,I,re,ge){let be=1;if((D.width>ge||D.height>ge)&&(be=ge/Math.max(D.width,D.height)),be<1||I===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap){const Se=I?xa:Math.floor,Ne=Se(be*D.width),Ie=Se(be*D.height);g===void 0&&(g=v(Ne,Ie));const S=re?v(Ne,Ie):g;return S.width=Ne,S.height=Ie,S.getContext("2d").drawImage(D,0,0,Ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Ne+"x"+Ie+")."),S}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),D;return D}function b(D){return Go(D.width)&&Go(D.height)}function E(D){return c?!1:D.wrapS!==Rn||D.wrapT!==Rn||D.minFilter!==Zt&&D.minFilter!==dn}function L(D,I){return D.generateMipmaps&&I&&D.minFilter!==Zt&&D.minFilter!==dn}function R(D){r.generateMipmap(D)}function N(D,I,re,ge,be=!1){if(c===!1)return I;if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Se=I;if(I===r.RED&&(re===r.FLOAT&&(Se=r.R32F),re===r.HALF_FLOAT&&(Se=r.R16F),re===r.UNSIGNED_BYTE&&(Se=r.R8)),I===r.RED_INTEGER&&(re===r.UNSIGNED_BYTE&&(Se=r.R8UI),re===r.UNSIGNED_SHORT&&(Se=r.R16UI),re===r.UNSIGNED_INT&&(Se=r.R32UI),re===r.BYTE&&(Se=r.R8I),re===r.SHORT&&(Se=r.R16I),re===r.INT&&(Se=r.R32I)),I===r.RG&&(re===r.FLOAT&&(Se=r.RG32F),re===r.HALF_FLOAT&&(Se=r.RG16F),re===r.UNSIGNED_BYTE&&(Se=r.RG8)),I===r.RGBA){const Ne=be?ga:Et.getTransfer(ge);re===r.FLOAT&&(Se=r.RGBA32F),re===r.HALF_FLOAT&&(Se=r.RGBA16F),re===r.UNSIGNED_BYTE&&(Se=Ne===Ut?r.SRGB8_ALPHA8:r.RGBA8),re===r.UNSIGNED_SHORT_4_4_4_4&&(Se=r.RGBA4),re===r.UNSIGNED_SHORT_5_5_5_1&&(Se=r.RGB5_A1)}return(Se===r.R16F||Se===r.R32F||Se===r.RG16F||Se===r.RG32F||Se===r.RGBA16F||Se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function G(D,I,re){return L(D,re)===!0||D.isFramebufferTexture&&D.minFilter!==Zt&&D.minFilter!==dn?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function B(D){return D===Zt||D===Oo||D===ha?r.NEAREST:r.LINEAR}function z(D){const I=D.target;I.removeEventListener("dispose",z),C(I),I.isVideoTexture&&p.delete(I)}function Q(D){const I=D.target;I.removeEventListener("dispose",Q),q(I)}function C(D){const I=n.get(D);if(I.__webglInit===void 0)return;const re=D.source,ge=_.get(re);if(ge){const be=ge[I.__cacheKey];be.usedTimes--,be.usedTimes===0&&P(D),Object.keys(ge).length===0&&_.delete(re)}n.remove(D)}function P(D){const I=n.get(D);r.deleteTexture(I.__webglTexture);const re=D.source,ge=_.get(re);delete ge[I.__cacheKey],l.memory.textures--}function q(D){const I=D.texture,re=n.get(D),ge=n.get(I);if(ge.__webglTexture!==void 0&&(r.deleteTexture(ge.__webglTexture),l.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(re.__webglFramebuffer[be]))for(let Se=0;Se<re.__webglFramebuffer[be].length;Se++)r.deleteFramebuffer(re.__webglFramebuffer[be][Se]);else r.deleteFramebuffer(re.__webglFramebuffer[be]);re.__webglDepthbuffer&&r.deleteRenderbuffer(re.__webglDepthbuffer[be])}else{if(Array.isArray(re.__webglFramebuffer))for(let be=0;be<re.__webglFramebuffer.length;be++)r.deleteFramebuffer(re.__webglFramebuffer[be]);else r.deleteFramebuffer(re.__webglFramebuffer);if(re.__webglDepthbuffer&&r.deleteRenderbuffer(re.__webglDepthbuffer),re.__webglMultisampledFramebuffer&&r.deleteFramebuffer(re.__webglMultisampledFramebuffer),re.__webglColorRenderbuffer)for(let be=0;be<re.__webglColorRenderbuffer.length;be++)re.__webglColorRenderbuffer[be]&&r.deleteRenderbuffer(re.__webglColorRenderbuffer[be]);re.__webglDepthRenderbuffer&&r.deleteRenderbuffer(re.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let be=0,Se=I.length;be<Se;be++){const Ne=n.get(I[be]);Ne.__webglTexture&&(r.deleteTexture(Ne.__webglTexture),l.memory.textures--),n.remove(I[be])}n.remove(I),n.remove(D)}let ae=0;function we(){ae=0}function V(){const D=ae;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),ae+=1,D}function te(D){const I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function ce(D,I){const re=n.get(D);if(D.isVideoTexture&&yt(D),D.isRenderTargetTexture===!1&&D.version>0&&re.__version!==D.version){const ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(re,D,I);return}}t.bindTexture(r.TEXTURE_2D,re.__webglTexture,r.TEXTURE0+I)}function me(D,I){const re=n.get(D);if(D.version>0&&re.__version!==D.version){Ce(re,D,I);return}t.bindTexture(r.TEXTURE_2D_ARRAY,re.__webglTexture,r.TEXTURE0+I)}function fe(D,I){const re=n.get(D);if(D.version>0&&re.__version!==D.version){Ce(re,D,I);return}t.bindTexture(r.TEXTURE_3D,re.__webglTexture,r.TEXTURE0+I)}function J(D,I){const re=n.get(D);if(D.version>0&&re.__version!==D.version){We(re,D,I);return}t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture,r.TEXTURE0+I)}const pe={[br]:r.REPEAT,[Rn]:r.CLAMP_TO_EDGE,[ma]:r.MIRRORED_REPEAT},Ee={[Zt]:r.NEAREST,[Oo]:r.NEAREST_MIPMAP_NEAREST,[ha]:r.NEAREST_MIPMAP_LINEAR,[dn]:r.LINEAR,[ku]:r.LINEAR_MIPMAP_NEAREST,[Gi]:r.LINEAR_MIPMAP_LINEAR},K={[bd]:r.NEVER,[Cd]:r.ALWAYS,[Sd]:r.LESS,[eh]:r.LEQUAL,[Ad]:r.EQUAL,[Rd]:r.GEQUAL,[Td]:r.GREATER,[wd]:r.NOTEQUAL};function Z(D,I,re){if(re?(r.texParameteri(D,r.TEXTURE_WRAP_S,pe[I.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,pe[I.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,pe[I.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Ee[I.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Ee[I.minFilter])):(r.texParameteri(D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(I.wrapS!==Rn||I.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(D,r.TEXTURE_MAG_FILTER,B(I.magFilter)),r.texParameteri(D,r.TEXTURE_MIN_FILTER,B(I.minFilter)),I.minFilter!==Zt&&I.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,K[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ge=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===Zt||I.minFilter!==ha&&I.minFilter!==Gi||I.type===ai&&e.has("OES_texture_float_linear")===!1||c===!1&&I.type===os&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(r.texParameterf(D,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function ie(D,I){let re=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",z));const ge=I.source;let be=_.get(ge);be===void 0&&(be={},_.set(ge,be));const Se=te(I);if(Se!==D.__cacheKey){be[Se]===void 0&&(be[Se]={texture:r.createTexture(),usedTimes:0},l.memory.textures++,re=!0),be[Se].usedTimes++;const Ne=be[D.__cacheKey];Ne!==void 0&&(be[D.__cacheKey].usedTimes--,Ne.usedTimes===0&&P(I)),D.__cacheKey=Se,D.__webglTexture=be[Se].texture}return re}function Ce(D,I,re){let ge=r.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ge=r.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ge=r.TEXTURE_3D);const be=ie(D,I),Se=I.source;t.bindTexture(ge,D.__webglTexture,r.TEXTURE0+re);const Ne=n.get(Se);if(Se.version!==Ne.__version||be===!0){t.activeTexture(r.TEXTURE0+re);const Ie=Et.getPrimaries(Et.workingColorSpace),S=I.colorSpace===Ln?null:Et.getPrimaries(I.colorSpace),d=I.colorSpace===Ln||Ie===S?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const y=E(I)&&b(I.image)===!1;let w=T(I.image,y,!1,i.maxTextureSize);w=He(I,w);const k=b(w)||c,X=a.convert(I.format,I.colorSpace);let le=a.convert(I.type),de=N(I.internalFormat,X,le,I.colorSpace,I.isVideoTexture);Z(ge,I,k);let _e;const Me=I.mipmaps,De=c&&I.isVideoTexture!==!0&&de!==$u,tt=Ne.__version===void 0||be===!0,$e=G(I,w,k);if(I.isDepthTexture)de=r.DEPTH_COMPONENT,c?I.type===ai?de=r.DEPTH_COMPONENT32F:I.type===yi?de=r.DEPTH_COMPONENT24:I.type===Bi?de=r.DEPTH24_STENCIL8:de=r.DEPTH_COMPONENT16:I.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===zi&&de===r.DEPTH_COMPONENT&&I.type!==qo&&I.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=yi,le=a.convert(I.type)),I.format===Sr&&de===r.DEPTH_COMPONENT&&(de=r.DEPTH_STENCIL,I.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Bi,le=a.convert(I.type))),tt&&(De?t.texStorage2D(r.TEXTURE_2D,1,de,w.width,w.height):t.texImage2D(r.TEXTURE_2D,0,de,w.width,w.height,0,X,le,null));else if(I.isDataTexture)if(Me.length>0&&k){De&&tt&&t.texStorage2D(r.TEXTURE_2D,$e,de,Me[0].width,Me[0].height);for(let ye=0,H=Me.length;ye<H;ye++)_e=Me[ye],De?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,_e.width,_e.height,X,le,_e.data):t.texImage2D(r.TEXTURE_2D,ye,de,_e.width,_e.height,0,X,le,_e.data);I.generateMipmaps=!1}else De?(tt&&t.texStorage2D(r.TEXTURE_2D,$e,de,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,X,le,w.data)):t.texImage2D(r.TEXTURE_2D,0,de,w.width,w.height,0,X,le,w.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){De&&tt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,de,Me[0].width,Me[0].height,w.depth);for(let ye=0,H=Me.length;ye<H;ye++)_e=Me[ye],I.format!==Cn?X!==null?De?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,_e.width,_e.height,w.depth,X,_e.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,de,_e.width,_e.height,w.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,_e.width,_e.height,w.depth,X,le,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,de,_e.width,_e.height,w.depth,0,X,le,_e.data)}else{De&&tt&&t.texStorage2D(r.TEXTURE_2D,$e,de,Me[0].width,Me[0].height);for(let ye=0,H=Me.length;ye<H;ye++)_e=Me[ye],I.format!==Cn?X!==null?De?t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,_e.width,_e.height,X,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,de,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,_e.width,_e.height,X,le,_e.data):t.texImage2D(r.TEXTURE_2D,ye,de,_e.width,_e.height,0,X,le,_e.data)}else if(I.isDataArrayTexture)De?(tt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,de,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,X,le,w.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,w.width,w.height,w.depth,0,X,le,w.data);else if(I.isData3DTexture)De?(tt&&t.texStorage3D(r.TEXTURE_3D,$e,de,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,X,le,w.data)):t.texImage3D(r.TEXTURE_3D,0,de,w.width,w.height,w.depth,0,X,le,w.data);else if(I.isFramebufferTexture){if(tt)if(De)t.texStorage2D(r.TEXTURE_2D,$e,de,w.width,w.height);else{let ye=w.width,H=w.height;for(let Le=0;Le<$e;Le++)t.texImage2D(r.TEXTURE_2D,Le,de,ye,H,0,X,le,null),ye>>=1,H>>=1}}else if(Me.length>0&&k){De&&tt&&t.texStorage2D(r.TEXTURE_2D,$e,de,Me[0].width,Me[0].height);for(let ye=0,H=Me.length;ye<H;ye++)_e=Me[ye],De?t.texSubImage2D(r.TEXTURE_2D,ye,0,0,X,le,_e):t.texImage2D(r.TEXTURE_2D,ye,de,X,le,_e);I.generateMipmaps=!1}else De?(tt&&t.texStorage2D(r.TEXTURE_2D,$e,de,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,X,le,w)):t.texImage2D(r.TEXTURE_2D,0,de,X,le,w);L(I,k)&&R(ge),Ne.__version=Se.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function We(D,I,re){if(I.image.length!==6)return;const ge=ie(D,I),be=I.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+re);const Se=n.get(be);if(be.version!==Se.__version||ge===!0){t.activeTexture(r.TEXTURE0+re);const Ne=Et.getPrimaries(Et.workingColorSpace),Ie=I.colorSpace===Ln?null:Et.getPrimaries(I.colorSpace),S=I.colorSpace===Ln||Ne===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);const d=I.isCompressedTexture||I.image[0].isCompressedTexture,y=I.image[0]&&I.image[0].isDataTexture,w=[];for(let ye=0;ye<6;ye++)!d&&!y?w[ye]=T(I.image[ye],!1,!0,i.maxCubemapSize):w[ye]=y?I.image[ye].image:I.image[ye],w[ye]=He(I,w[ye]);const k=w[0],X=b(k)||c,le=a.convert(I.format,I.colorSpace),de=a.convert(I.type),_e=N(I.internalFormat,le,de,I.colorSpace),Me=c&&I.isVideoTexture!==!0,De=Se.__version===void 0||ge===!0;let tt=G(I,k,X);Z(r.TEXTURE_CUBE_MAP,I,X);let $e;if(d){Me&&De&&t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,_e,k.width,k.height);for(let ye=0;ye<6;ye++){$e=w[ye].mipmaps;for(let H=0;H<$e.length;H++){const Le=$e[H];I.format!==Cn?le!==null?Me?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,0,0,Le.width,Le.height,le,Le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,_e,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,0,0,Le.width,Le.height,le,de,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,_e,Le.width,Le.height,0,le,de,Le.data)}}}else{$e=I.mipmaps,Me&&De&&($e.length>0&&tt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,_e,w[0].width,w[0].height));for(let ye=0;ye<6;ye++)if(y){Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,w[ye].width,w[ye].height,le,de,w[ye].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,w[ye].width,w[ye].height,0,le,de,w[ye].data);for(let H=0;H<$e.length;H++){const Re=$e[H].image[ye].image;Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,0,0,Re.width,Re.height,le,de,Re.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,_e,Re.width,Re.height,0,le,de,Re.data)}}else{Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,le,de,w[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,le,de,w[ye]);for(let H=0;H<$e.length;H++){const Le=$e[H];Me?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,0,0,le,de,Le.image[ye]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,_e,le,de,Le.image[ye])}}}L(I,X)&&R(r.TEXTURE_CUBE_MAP),Se.__version=be.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function Be(D,I,re,ge,be,Se){const Ne=a.convert(re.format,re.colorSpace),Ie=a.convert(re.type),S=N(re.internalFormat,Ne,Ie,re.colorSpace);if(!n.get(I).__hasExternalTextures){const y=Math.max(1,I.width>>Se),w=Math.max(1,I.height>>Se);be===r.TEXTURE_3D||be===r.TEXTURE_2D_ARRAY?t.texImage3D(be,Se,S,y,w,I.depth,0,Ne,Ie,null):t.texImage2D(be,Se,S,y,w,0,Ne,Ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Oe(I)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,be,n.get(re).__webglTexture,0,et(I)):(be===r.TEXTURE_2D||be>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ge,be,n.get(re).__webglTexture,Se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(D,I,re){if(r.bindRenderbuffer(r.RENDERBUFFER,D),I.depthBuffer&&!I.stencilBuffer){let ge=c===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(re||Oe(I)){const be=I.depthTexture;be&&be.isDepthTexture&&(be.type===ai?ge=r.DEPTH_COMPONENT32F:be.type===yi&&(ge=r.DEPTH_COMPONENT24));const Se=et(I);Oe(I)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,ge,I.width,I.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,ge,I.width,I.height)}else r.renderbufferStorage(r.RENDERBUFFER,ge,I.width,I.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,D)}else if(I.depthBuffer&&I.stencilBuffer){const ge=et(I);re&&Oe(I)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,r.DEPTH24_STENCIL8,I.width,I.height):Oe(I)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,r.DEPTH24_STENCIL8,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,D)}else{const ge=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let be=0;be<ge.length;be++){const Se=ge[be],Ne=a.convert(Se.format,Se.colorSpace),Ie=a.convert(Se.type),S=N(Se.internalFormat,Ne,Ie,Se.colorSpace),d=et(I);re&&Oe(I)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,d,S,I.width,I.height):Oe(I)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,d,S,I.width,I.height):r.renderbufferStorage(r.RENDERBUFFER,S,I.width,I.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ze(D,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),ce(I.depthTexture,0);const ge=n.get(I.depthTexture).__webglTexture,be=et(I);if(I.depthTexture.format===zi)Oe(I)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0);else if(I.depthTexture.format===Sr)Oe(I)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Xe(D){const I=n.get(D),re=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!I.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");ze(I.__webglFramebuffer,D)}else if(re){I.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)t.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer[ge]),I.__webglDepthbuffer[ge]=r.createRenderbuffer(),Qe(I.__webglDepthbuffer[ge],D,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=r.createRenderbuffer(),Qe(I.__webglDepthbuffer,D,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(D,I,re){const ge=n.get(D);I!==void 0&&Be(ge.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),re!==void 0&&Xe(D)}function ne(D){const I=D.texture,re=n.get(D),ge=n.get(I);D.addEventListener("dispose",Q),D.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture()),ge.__version=I.version,l.memory.textures++);const be=D.isWebGLCubeRenderTarget===!0,Se=D.isWebGLMultipleRenderTargets===!0,Ne=b(D)||c;if(be){re.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(c&&I.mipmaps&&I.mipmaps.length>0){re.__webglFramebuffer[Ie]=[];for(let S=0;S<I.mipmaps.length;S++)re.__webglFramebuffer[Ie][S]=r.createFramebuffer()}else re.__webglFramebuffer[Ie]=r.createFramebuffer()}else{if(c&&I.mipmaps&&I.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ie=0;Ie<I.mipmaps.length;Ie++)re.__webglFramebuffer[Ie]=r.createFramebuffer()}else re.__webglFramebuffer=r.createFramebuffer();if(Se)if(i.drawBuffers){const Ie=D.texture;for(let S=0,d=Ie.length;S<d;S++){const y=n.get(Ie[S]);y.__webglTexture===void 0&&(y.__webglTexture=r.createTexture(),l.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&D.samples>0&&Oe(D)===!1){const Ie=Se?I:[I];re.__webglMultisampledFramebuffer=r.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let S=0;S<Ie.length;S++){const d=Ie[S];re.__webglColorRenderbuffer[S]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,re.__webglColorRenderbuffer[S]);const y=a.convert(d.format,d.colorSpace),w=a.convert(d.type),k=N(d.internalFormat,y,w,d.colorSpace,D.isXRRenderTarget===!0),X=et(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,k,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+S,r.RENDERBUFFER,re.__webglColorRenderbuffer[S])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(re.__webglDepthRenderbuffer=r.createRenderbuffer(),Qe(re.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(be){t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),Z(r.TEXTURE_CUBE_MAP,I,Ne);for(let Ie=0;Ie<6;Ie++)if(c&&I.mipmaps&&I.mipmaps.length>0)for(let S=0;S<I.mipmaps.length;S++)Be(re.__webglFramebuffer[Ie][S],D,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,S);else Be(re.__webglFramebuffer[Ie],D,I,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);L(I,Ne)&&R(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){const Ie=D.texture;for(let S=0,d=Ie.length;S<d;S++){const y=Ie[S],w=n.get(y);t.bindTexture(r.TEXTURE_2D,w.__webglTexture),Z(r.TEXTURE_2D,y,Ne),Be(re.__webglFramebuffer,D,y,r.COLOR_ATTACHMENT0+S,r.TEXTURE_2D,0),L(y,Ne)&&R(r.TEXTURE_2D)}t.unbindTexture()}else{let Ie=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(c?Ie=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,ge.__webglTexture),Z(Ie,I,Ne),c&&I.mipmaps&&I.mipmaps.length>0)for(let S=0;S<I.mipmaps.length;S++)Be(re.__webglFramebuffer[S],D,I,r.COLOR_ATTACHMENT0,Ie,S);else Be(re.__webglFramebuffer,D,I,r.COLOR_ATTACHMENT0,Ie,0);L(I,Ne)&&R(Ie),t.unbindTexture()}D.depthBuffer&&Xe(D)}function Pt(D){const I=b(D)||c,re=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ge=0,be=re.length;ge<be;ge++){const Se=re[ge];if(L(Se,I)){const Ne=D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Ie=n.get(Se).__webglTexture;t.bindTexture(Ne,Ie),R(Ne),t.unbindTexture()}}}function Ke(D){if(c&&D.samples>0&&Oe(D)===!1){const I=D.isWebGLMultipleRenderTargets?D.texture:[D.texture],re=D.width,ge=D.height;let be=r.COLOR_BUFFER_BIT;const Se=[],Ne=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=n.get(D),S=D.isWebGLMultipleRenderTargets===!0;if(S)for(let d=0;d<I.length;d++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let d=0;d<I.length;d++){Se.push(r.COLOR_ATTACHMENT0+d),D.depthBuffer&&Se.push(Ne);const y=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(y===!1&&(D.depthBuffer&&(be|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&(be|=r.STENCIL_BUFFER_BIT)),S&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[d]),y===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Ne]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Ne])),S){const w=n.get(I[d]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,w,0)}r.blitFramebuffer(0,0,re,ge,0,0,re,ge,be,r.NEAREST),f&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Se)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),S)for(let d=0;d<I.length;d++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[d]);const y=n.get(I[d]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.TEXTURE_2D,y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function et(D){return Math.min(i.maxSamples,D.samples)}function Oe(D){const I=n.get(D);return c&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function yt(D){const I=l.render.frame;p.get(D)!==I&&(p.set(D,I),D.update())}function He(D,I){const re=D.colorSpace,ge=D.format,be=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===Vo||re!==Jt&&re!==Ln&&(Et.getTransfer(re)===Ut?c===!1?e.has("EXT_sRGB")===!0&&ge===Cn?(D.format=Vo,D.minFilter=dn,D.generateMipmaps=!1):I=nh.sRGBToLinear(I):(ge!==Cn||be!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),I}this.allocateTextureUnit=V,this.resetTextureUnits=we,this.setTexture2D=ce,this.setTexture2DArray=me,this.setTexture3D=fe,this.setTextureCube=J,this.rebindTextures=Ze,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Oe}function Wv(r,e,t){const n=t.isWebGL2;function i(a,l=Ln){let c;const h=Et.getTransfer(l);if(a===bi)return r.UNSIGNED_BYTE;if(a===Xu)return r.UNSIGNED_SHORT_4_4_4_4;if(a===ju)return r.UNSIGNED_SHORT_5_5_5_1;if(a===ud)return r.BYTE;if(a===hd)return r.SHORT;if(a===qo)return r.UNSIGNED_SHORT;if(a===Wu)return r.INT;if(a===yi)return r.UNSIGNED_INT;if(a===ai)return r.FLOAT;if(a===os)return n?r.HALF_FLOAT:(c=e.get("OES_texture_half_float"),c!==null?c.HALF_FLOAT_OES:null);if(a===fd)return r.ALPHA;if(a===Cn)return r.RGBA;if(a===dd)return r.LUMINANCE;if(a===pd)return r.LUMINANCE_ALPHA;if(a===zi)return r.DEPTH_COMPONENT;if(a===Sr)return r.DEPTH_STENCIL;if(a===Vo)return c=e.get("EXT_sRGB"),c!==null?c.SRGB_ALPHA_EXT:null;if(a===md)return r.RED;if(a===Yu)return r.RED_INTEGER;if(a===gd)return r.RG;if(a===qu)return r.RG_INTEGER;if(a===Ku)return r.RGBA_INTEGER;if(a===Xa||a===ja||a===Ya||a===qa)if(h===Ut)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Xa)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===ja)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ya)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===qa)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Xa)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===ja)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ya)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===qa)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Zl||a===Jl||a===Ql||a===ec)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Zl)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Jl)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ql)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===ec)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===$u)return c=e.get("WEBGL_compressed_texture_etc1"),c!==null?c.COMPRESSED_RGB_ETC1_WEBGL:null;if(a===tc||a===nc)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===tc)return h===Ut?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===nc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===ic||a===rc||a===sc||a===ac||a===oc||a===lc||a===cc||a===uc||a===hc||a===fc||a===dc||a===pc||a===mc||a===gc)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===ic)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===rc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===sc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===ac)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===oc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===lc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===cc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===uc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===hc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===fc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===dc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===pc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===mc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===gc)return h===Ut?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Ka||a===_c||a===vc)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===Ka)return h===Ut?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===_c)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===vc)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===_d||a===yc||a===xc||a===Mc)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Ka)return c.COMPRESSED_RED_RGTC1_EXT;if(a===yc)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===xc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Mc)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Bi?n?r.UNSIGNED_INT_24_8:(c=e.get("WEBGL_depth_texture"),c!==null?c.UNSIGNED_INT_24_8_WEBGL:null):r[a]!==void 0?r[a]:null}return{convert:i}}class Xv extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Oi extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jv={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,l=null;const c=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(const T of e.hand.values()){const b=t.getJointPose(T,n),E=this._getHandJoint(f,T);b!==null&&(E.matrix.fromArray(b.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=b.radius),E.visible=b!==null}const p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),M=.02,v=.005;f.inputState.pinching&&_>M+v?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=M-v&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(jv)))}return c!==null&&(c.visible=i!==null),h!==null&&(h.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Yv extends Lr{constructor(e,t){super();const n=this;let i=null,a=1,l=null,c="local-floor",h=1,f=null,p=null,g=null,_=null,M=null,v=null;const T=t.getContextAttributes();let b=null,E=null;const L=[],R=[],N=new ct;let G=null;const B=new pn;B.layers.enable(1),B.viewport=new Lt;const z=new pn;z.layers.enable(2),z.viewport=new Lt;const Q=[B,z],C=new Xv;C.layers.enable(1),C.layers.enable(2);let P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=L[Z];return ie===void 0&&(ie=new xo,L[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=L[Z];return ie===void 0&&(ie=new xo,L[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=L[Z];return ie===void 0&&(ie=new xo,L[Z]=ie),ie.getHandSpace()};function ae(Z){const ie=R.indexOf(Z.inputSource);if(ie===-1)return;const Ce=L[ie];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,f||l),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function we(){i.removeEventListener("select",ae),i.removeEventListener("selectstart",ae),i.removeEventListener("selectend",ae),i.removeEventListener("squeeze",ae),i.removeEventListener("squeezestart",ae),i.removeEventListener("squeezeend",ae),i.removeEventListener("end",we),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<L.length;Z++){const ie=R[Z];ie!==null&&(R[Z]=null,L[Z].disconnect(ie))}P=null,q=null,e.setRenderTarget(b),M=null,_=null,g=null,i=null,E=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(G),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return g},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",ae),i.addEventListener("selectstart",ae),i.addEventListener("selectend",ae),i.addEventListener("squeeze",ae),i.addEventListener("squeezestart",ae),i.addEventListener("squeezeend",ae),i.addEventListener("end",we),i.addEventListener("inputsourceschange",V),T.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(N),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ie={antialias:i.renderState.layers===void 0?T.antialias:!0,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:a};M=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),E=new Hi(M.framebufferWidth,M.framebufferHeight,{format:Cn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil})}else{let ie=null,Ce=null,We=null;T.depth&&(We=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=T.stencil?Sr:zi,Ce=T.stencil?Bi:yi);const Be={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:a};g=new XRWebGLBinding(i,t),_=g.createProjectionLayer(Be),i.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),E=new Hi(_.textureWidth,_.textureHeight,{format:Cn,type:bi,depthTexture:new dh(_.textureWidth,_.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0});const Qe=e.properties.get(E);Qe.__ignoreDepthValues=_.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await i.requestReferenceSpace(c),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function V(Z){for(let ie=0;ie<Z.removed.length;ie++){const Ce=Z.removed[ie],We=R.indexOf(Ce);We>=0&&(R[We]=null,L[We].disconnect(Ce))}for(let ie=0;ie<Z.added.length;ie++){const Ce=Z.added[ie];let We=R.indexOf(Ce);if(We===-1){for(let Qe=0;Qe<L.length;Qe++)if(Qe>=R.length){R.push(Ce),We=Qe;break}else if(R[Qe]===null){R[Qe]=Ce,We=Qe;break}if(We===-1)break}const Be=L[We];Be&&Be.connect(Ce)}}const te=new W,ce=new W;function me(Z,ie,Ce){te.setFromMatrixPosition(ie.matrixWorld),ce.setFromMatrixPosition(Ce.matrixWorld);const We=te.distanceTo(ce),Be=ie.projectionMatrix.elements,Qe=Ce.projectionMatrix.elements,ze=Be[14]/(Be[10]-1),Xe=Be[14]/(Be[10]+1),Ze=(Be[9]+1)/Be[5],ne=(Be[9]-1)/Be[5],Pt=(Be[8]-1)/Be[0],Ke=(Qe[8]+1)/Qe[0],et=ze*Pt,Oe=ze*Ke,yt=We/(-Pt+Ke),He=yt*-Pt;ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();const D=ze+yt,I=Xe+yt,re=et-He,ge=Oe+(We-He),be=Ze*Xe/I*D,Se=ne*Xe/I*D;Z.projectionMatrix.makePerspective(re,ge,be,Se,D,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function fe(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;C.near=z.near=B.near=Z.near,C.far=z.far=B.far=Z.far,(P!==C.near||q!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,q=C.far);const ie=Z.parent,Ce=C.cameras;fe(C,ie);for(let We=0;We<Ce.length;We++)fe(Ce[We],ie);Ce.length===2?me(C,B,z):C.projectionMatrix.copy(B.projectionMatrix),J(Z,C,ie)};function J(Z,ie,Ce){Ce===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Tr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&M===null))return h},this.setFoveation=function(Z){h=Z,_!==null&&(_.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)};let pe=null;function Ee(Z,ie){if(p=ie.getViewerPose(f||l),v=ie,p!==null){const Ce=p.views;M!==null&&(e.setRenderTargetFramebuffer(E,M.framebuffer),e.setRenderTarget(E));let We=!1;Ce.length!==C.cameras.length&&(C.cameras.length=0,We=!0);for(let Be=0;Be<Ce.length;Be++){const Qe=Ce[Be];let ze=null;if(M!==null)ze=M.getViewport(Qe);else{const Ze=g.getViewSubImage(_,Qe);ze=Ze.viewport,Be===0&&(e.setRenderTargetTextures(E,Ze.colorTexture,_.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(E))}let Xe=Q[Be];Xe===void 0&&(Xe=new pn,Xe.layers.enable(Be),Xe.viewport=new Lt,Q[Be]=Xe),Xe.matrix.fromArray(Qe.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Qe.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ze.x,ze.y,ze.width,ze.height),Be===0&&(C.matrix.copy(Xe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),We===!0&&C.cameras.push(Xe)}}for(let Ce=0;Ce<L.length;Ce++){const We=R[Ce],Be=L[Ce];We!==null&&Be!==void 0&&Be.update(We,ie,f||l)}pe&&pe(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),v=null}const K=new fh;K.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}}function qv(r,e){function t(b,E){b.matrixAutoUpdate===!0&&b.updateMatrix(),E.value.copy(b.matrix)}function n(b,E){E.color.getRGB(b.fogColor.value,ch(r)),E.isFog?(b.fogNear.value=E.near,b.fogFar.value=E.far):E.isFogExp2&&(b.fogDensity.value=E.density)}function i(b,E,L,R,N){E.isMeshBasicMaterial||E.isMeshLambertMaterial?a(b,E):E.isMeshToonMaterial?(a(b,E),g(b,E)):E.isMeshPhongMaterial?(a(b,E),p(b,E)):E.isMeshStandardMaterial?(a(b,E),_(b,E),E.isMeshPhysicalMaterial&&M(b,E,N)):E.isMeshMatcapMaterial?(a(b,E),v(b,E)):E.isMeshDepthMaterial?a(b,E):E.isMeshDistanceMaterial?(a(b,E),T(b,E)):E.isMeshNormalMaterial?a(b,E):E.isLineBasicMaterial?(l(b,E),E.isLineDashedMaterial&&c(b,E)):E.isPointsMaterial?h(b,E,L,R):E.isSpriteMaterial?f(b,E):E.isShadowMaterial?(b.color.value.copy(E.color),b.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function a(b,E){b.opacity.value=E.opacity,E.color&&b.diffuse.value.copy(E.color),E.emissive&&b.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(b.map.value=E.map,t(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,t(E.alphaMap,b.alphaMapTransform)),E.bumpMap&&(b.bumpMap.value=E.bumpMap,t(E.bumpMap,b.bumpMapTransform),b.bumpScale.value=E.bumpScale,E.side===mn&&(b.bumpScale.value*=-1)),E.normalMap&&(b.normalMap.value=E.normalMap,t(E.normalMap,b.normalMapTransform),b.normalScale.value.copy(E.normalScale),E.side===mn&&b.normalScale.value.negate()),E.displacementMap&&(b.displacementMap.value=E.displacementMap,t(E.displacementMap,b.displacementMapTransform),b.displacementScale.value=E.displacementScale,b.displacementBias.value=E.displacementBias),E.emissiveMap&&(b.emissiveMap.value=E.emissiveMap,t(E.emissiveMap,b.emissiveMapTransform)),E.specularMap&&(b.specularMap.value=E.specularMap,t(E.specularMap,b.specularMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest);const L=e.get(E).envMap;if(L&&(b.envMap.value=L,b.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=E.reflectivity,b.ior.value=E.ior,b.refractionRatio.value=E.refractionRatio),E.lightMap){b.lightMap.value=E.lightMap;const R=r._useLegacyLights===!0?Math.PI:1;b.lightMapIntensity.value=E.lightMapIntensity*R,t(E.lightMap,b.lightMapTransform)}E.aoMap&&(b.aoMap.value=E.aoMap,b.aoMapIntensity.value=E.aoMapIntensity,t(E.aoMap,b.aoMapTransform))}function l(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,E.map&&(b.map.value=E.map,t(E.map,b.mapTransform))}function c(b,E){b.dashSize.value=E.dashSize,b.totalSize.value=E.dashSize+E.gapSize,b.scale.value=E.scale}function h(b,E,L,R){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.size.value=E.size*L,b.scale.value=R*.5,E.map&&(b.map.value=E.map,t(E.map,b.uvTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,t(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function f(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.rotation.value=E.rotation,E.map&&(b.map.value=E.map,t(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,t(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function p(b,E){b.specular.value.copy(E.specular),b.shininess.value=Math.max(E.shininess,1e-4)}function g(b,E){E.gradientMap&&(b.gradientMap.value=E.gradientMap)}function _(b,E){b.metalness.value=E.metalness,E.metalnessMap&&(b.metalnessMap.value=E.metalnessMap,t(E.metalnessMap,b.metalnessMapTransform)),b.roughness.value=E.roughness,E.roughnessMap&&(b.roughnessMap.value=E.roughnessMap,t(E.roughnessMap,b.roughnessMapTransform)),e.get(E).envMap&&(b.envMapIntensity.value=E.envMapIntensity)}function M(b,E,L){b.ior.value=E.ior,E.sheen>0&&(b.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),b.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(b.sheenColorMap.value=E.sheenColorMap,t(E.sheenColorMap,b.sheenColorMapTransform)),E.sheenRoughnessMap&&(b.sheenRoughnessMap.value=E.sheenRoughnessMap,t(E.sheenRoughnessMap,b.sheenRoughnessMapTransform))),E.clearcoat>0&&(b.clearcoat.value=E.clearcoat,b.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(b.clearcoatMap.value=E.clearcoatMap,t(E.clearcoatMap,b.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,t(E.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(b.clearcoatNormalMap.value=E.clearcoatNormalMap,t(E.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===mn&&b.clearcoatNormalScale.value.negate())),E.iridescence>0&&(b.iridescence.value=E.iridescence,b.iridescenceIOR.value=E.iridescenceIOR,b.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap&&(b.iridescenceMap.value=E.iridescenceMap,t(E.iridescenceMap,b.iridescenceMapTransform)),E.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=E.iridescenceThicknessMap,t(E.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),E.transmission>0&&(b.transmission.value=E.transmission,b.transmissionSamplerMap.value=L.texture,b.transmissionSamplerSize.value.set(L.width,L.height),E.transmissionMap&&(b.transmissionMap.value=E.transmissionMap,t(E.transmissionMap,b.transmissionMapTransform)),b.thickness.value=E.thickness,E.thicknessMap&&(b.thicknessMap.value=E.thicknessMap,t(E.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=E.attenuationDistance,b.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(b.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(b.anisotropyMap.value=E.anisotropyMap,t(E.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=E.specularIntensity,b.specularColor.value.copy(E.specularColor),E.specularColorMap&&(b.specularColorMap.value=E.specularColorMap,t(E.specularColorMap,b.specularColorMapTransform)),E.specularIntensityMap&&(b.specularIntensityMap.value=E.specularIntensityMap,t(E.specularIntensityMap,b.specularIntensityMapTransform))}function v(b,E){E.matcap&&(b.matcap.value=E.matcap)}function T(b,E){const L=e.get(E).light;b.referencePosition.value.setFromMatrixPosition(L.matrixWorld),b.nearDistance.value=L.shadow.camera.near,b.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kv(r,e,t,n){let i={},a={},l=[];const c=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(L,R){const N=R.program;n.uniformBlockBinding(L,N)}function f(L,R){let N=i[L.id];N===void 0&&(v(L),N=p(L),i[L.id]=N,L.addEventListener("dispose",b));const G=R.program;n.updateUBOMapping(L,G);const B=e.render.frame;a[L.id]!==B&&(_(L),a[L.id]=B)}function p(L){const R=g();L.__bindingPointIndex=R;const N=r.createBuffer(),G=L.__size,B=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,G,B),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,R,N),N}function g(){for(let L=0;L<c;L++)if(l.indexOf(L)===-1)return l.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const R=i[L.id],N=L.uniforms,G=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let B=0,z=N.length;B<z;B++){const Q=Array.isArray(N[B])?N[B]:[N[B]];for(let C=0,P=Q.length;C<P;C++){const q=Q[C];if(M(q,B,C,G)===!0){const ae=q.__offset,we=Array.isArray(q.value)?q.value:[q.value];let V=0;for(let te=0;te<we.length;te++){const ce=we[te],me=T(ce);typeof ce=="number"||typeof ce=="boolean"?(q.__data[0]=ce,r.bufferSubData(r.UNIFORM_BUFFER,ae+V,q.__data)):ce.isMatrix3?(q.__data[0]=ce.elements[0],q.__data[1]=ce.elements[1],q.__data[2]=ce.elements[2],q.__data[3]=0,q.__data[4]=ce.elements[3],q.__data[5]=ce.elements[4],q.__data[6]=ce.elements[5],q.__data[7]=0,q.__data[8]=ce.elements[6],q.__data[9]=ce.elements[7],q.__data[10]=ce.elements[8],q.__data[11]=0):(ce.toArray(q.__data,V),V+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ae,q.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(L,R,N,G){const B=L.value,z=R+"_"+N;if(G[z]===void 0)return typeof B=="number"||typeof B=="boolean"?G[z]=B:G[z]=B.clone(),!0;{const Q=G[z];if(typeof B=="number"||typeof B=="boolean"){if(Q!==B)return G[z]=B,!0}else if(Q.equals(B)===!1)return Q.copy(B),!0}return!1}function v(L){const R=L.uniforms;let N=0;const G=16;for(let z=0,Q=R.length;z<Q;z++){const C=Array.isArray(R[z])?R[z]:[R[z]];for(let P=0,q=C.length;P<q;P++){const ae=C[P],we=Array.isArray(ae.value)?ae.value:[ae.value];for(let V=0,te=we.length;V<te;V++){const ce=we[V],me=T(ce),fe=N%G;fe!==0&&G-fe<me.boundary&&(N+=G-fe),ae.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=N,N+=me.storage}}}const B=N%G;return B>0&&(N+=G-B),L.__size=N,L.__cache={},this}function T(L){const R={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(R.boundary=4,R.storage=4):L.isVector2?(R.boundary=8,R.storage=8):L.isVector3||L.isColor?(R.boundary=16,R.storage=12):L.isVector4?(R.boundary=16,R.storage=16):L.isMatrix3?(R.boundary=48,R.storage=48):L.isMatrix4?(R.boundary=64,R.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),R}function b(L){const R=L.target;R.removeEventListener("dispose",b);const N=l.indexOf(R.__bindingPointIndex);l.splice(N,1),r.deleteBuffer(i[R.id]),delete i[R.id],delete a[R.id]}function E(){for(const L in i)r.deleteBuffer(i[L]);l=[],i={},a={}}return{bind:h,update:f,dispose:E}}class $v{constructor(e={}){const{canvas:t=Xd(),context:n=null,depth:i=!0,stencil:a=!0,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let _;n!==null?_=n.getContextAttributes().alpha:_=l;const M=new Uint32Array(4),v=new Int32Array(4);let T=null,b=null;const E=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=Ei,this.toneMappingExposure=1;const R=this;let N=!1,G=0,B=0,z=null,Q=-1,C=null;const P=new Lt,q=new Lt;let ae=null;const we=new ot(0);let V=0,te=t.width,ce=t.height,me=1,fe=null,J=null;const pe=new Lt(0,0,te,ce),Ee=new Lt(0,0,te,ce);let K=!1;const Z=new Zo;let ie=!1,Ce=!1,We=null;const Be=new ht,Qe=new ct,ze=new W,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return z===null?me:1}let ne=n;function Pt(U,$){for(let oe=0;oe<U.length;oe++){const he=U[oe],ue=t.getContext(he,$);if(ue!==null)return ue}return null}try{const U={alpha:!0,depth:i,stencil:a,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Le,!1),ne===null){const $=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&$.shift(),ne=Pt($,U),ne===null)throw Pt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Ke,et,Oe,yt,He,D,I,re,ge,be,Se,Ne,Ie,S,d,y,w,k,X,le,de,_e,Me,De;function tt(){Ke=new s_(ne),et=new Qg(ne,Ke,e),Ke.init(et),_e=new Wv(ne,Ke,et),Oe=new Hv(ne,Ke,et),yt=new l_(ne),He=new Rv,D=new kv(ne,Ke,Oe,He,et,_e,yt),I=new t_(R),re=new r_(R),ge=new gp(ne,et),Me=new Zg(ne,Ke,ge,et),be=new a_(ne,ge,yt,Me),Se=new f_(ne,be,ge,yt),X=new h_(ne,et,D),y=new e_(He),Ne=new wv(R,I,re,Ke,et,Me,y),Ie=new qv(R,He),S=new Lv,d=new Fv(Ke,et),k=new $g(R,I,re,Oe,Se,_,h),w=new Gv(R,Se,et),De=new Kv(ne,yt,et,Oe),le=new Jg(ne,Ke,yt,et),de=new o_(ne,Ke,yt,et),yt.programs=Ne.programs,R.capabilities=et,R.extensions=Ke,R.properties=He,R.renderLists=S,R.shadowMap=w,R.state=Oe,R.info=yt}tt();const $e=new Yv(R,ne);this.xr=$e,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const U=Ke.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Ke.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(U){U!==void 0&&(me=U,this.setSize(te,ce,!1))},this.getSize=function(U){return U.set(te,ce)},this.setSize=function(U,$,oe=!0){if($e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=U,ce=$,t.width=Math.floor(U*me),t.height=Math.floor($*me),oe===!0&&(t.style.width=U+"px",t.style.height=$+"px"),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(te*me,ce*me).floor()},this.setDrawingBufferSize=function(U,$,oe){te=U,ce=$,me=oe,t.width=Math.floor(U*oe),t.height=Math.floor($*oe),this.setViewport(0,0,U,$)},this.getCurrentViewport=function(U){return U.copy(P)},this.getViewport=function(U){return U.copy(pe)},this.setViewport=function(U,$,oe,he){U.isVector4?pe.set(U.x,U.y,U.z,U.w):pe.set(U,$,oe,he),Oe.viewport(P.copy(pe).multiplyScalar(me).floor())},this.getScissor=function(U){return U.copy(Ee)},this.setScissor=function(U,$,oe,he){U.isVector4?Ee.set(U.x,U.y,U.z,U.w):Ee.set(U,$,oe,he),Oe.scissor(q.copy(Ee).multiplyScalar(me).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(U){Oe.setScissorTest(K=U)},this.setOpaqueSort=function(U){fe=U},this.setTransparentSort=function(U){J=U},this.getClearColor=function(U){return U.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(U=!0,$=!0,oe=!0){let he=0;if(U){let ue=!1;if(z!==null){const Fe=z.texture.format;ue=Fe===Ku||Fe===qu||Fe===Yu}if(ue){const Fe=z.texture.type,qe=Fe===bi||Fe===yi||Fe===qo||Fe===Bi||Fe===Xu||Fe===ju,Je=k.getClearColor(),it=k.getClearAlpha(),rt=Je.r,st=Je.g,at=Je.b;qe?(M[0]=rt,M[1]=st,M[2]=at,M[3]=it,ne.clearBufferuiv(ne.COLOR,0,M)):(v[0]=rt,v[1]=st,v[2]=at,v[3]=it,ne.clearBufferiv(ne.COLOR,0,v))}else he|=ne.COLOR_BUFFER_BIT}$&&(he|=ne.DEPTH_BUFFER_BIT),oe&&(he|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),S.dispose(),d.dispose(),He.dispose(),I.dispose(),re.dispose(),Se.dispose(),Me.dispose(),De.dispose(),Ne.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",xt),$e.removeEventListener("sessionend",je),We&&(We.dispose(),We=null),Tt.stop()};function ye(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const U=yt.autoReset,$=w.enabled,oe=w.autoUpdate,he=w.needsUpdate,ue=w.type;tt(),yt.autoReset=U,w.enabled=$,w.autoUpdate=oe,w.needsUpdate=he,w.type=ue}function Le(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Re(U){const $=U.target;$.removeEventListener("dispose",Re),ke($)}function ke(U){Ae(U),He.remove(U)}function Ae(U){const $=He.get(U).programs;$!==void 0&&($.forEach(function(oe){Ne.releaseProgram(oe)}),U.isShaderMaterial&&Ne.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,oe,he,ue,Fe){$===null&&($=Xe);const qe=ue.isMesh&&ue.matrixWorld.determinant()<0,Je=ji(U,$,oe,he,ue);Oe.setMaterial(he,qe);let it=oe.index,rt=1;if(he.wireframe===!0){if(it=be.getWireframeAttribute(oe),it===void 0)return;rt=2}const st=oe.drawRange,at=oe.attributes.position;let Vt=st.start*rt,qt=(st.start+st.count)*rt;Fe!==null&&(Vt=Math.max(Vt,Fe.start*rt),qt=Math.min(qt,(Fe.start+Fe.count)*rt)),it!==null?(Vt=Math.max(Vt,0),qt=Math.min(qt,it.count)):at!=null&&(Vt=Math.max(Vt,0),qt=Math.min(qt,at.count));const Ht=qt-Vt;if(Ht<0||Ht===1/0)return;Me.setup(ue,he,Je,oe,it);let An,St=le;if(it!==null&&(An=ge.get(it),St=de,St.setIndex(An)),ue.isMesh)he.wireframe===!0?(Oe.setLineWidth(he.wireframeLinewidth*Ze()),St.setMode(ne.LINES)):St.setMode(ne.TRIANGLES);else if(ue.isLine){let lt=he.linewidth;lt===void 0&&(lt=1),Oe.setLineWidth(lt*Ze()),ue.isLineSegments?St.setMode(ne.LINES):ue.isLineLoop?St.setMode(ne.LINE_LOOP):St.setMode(ne.LINE_STRIP)}else ue.isPoints?St.setMode(ne.POINTS):ue.isSprite&&St.setMode(ne.TRIANGLES);if(ue.isBatchedMesh)St.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)St.renderInstances(Vt,Ht,ue.count);else if(oe.isInstancedBufferGeometry){const lt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,In=Math.min(oe.instanceCount,lt);St.renderInstances(Vt,Ht,In)}else St.render(Vt,Ht)};function _t(U,$,oe){U.transparent===!0&&U.side===Hn&&U.forceSinglePass===!1?(U.side=mn,U.needsUpdate=!0,Sn(U,$,oe),U.side=li,U.needsUpdate=!0,Sn(U,$,oe),U.side=Hn):Sn(U,$,oe)}this.compile=function(U,$,oe=null){oe===null&&(oe=U),b=d.get(oe),b.init(),L.push(b),oe.traverseVisible(function(ue){ue.isLight&&ue.layers.test($.layers)&&(b.pushLight(ue),ue.castShadow&&b.pushShadow(ue))}),U!==oe&&U.traverseVisible(function(ue){ue.isLight&&ue.layers.test($.layers)&&(b.pushLight(ue),ue.castShadow&&b.pushShadow(ue))}),b.setupLights(R._useLegacyLights);const he=new Set;return U.traverse(function(ue){const Fe=ue.material;if(Fe)if(Array.isArray(Fe))for(let qe=0;qe<Fe.length;qe++){const Je=Fe[qe];_t(Je,oe,ue),he.add(Je)}else _t(Fe,oe,ue),he.add(Fe)}),L.pop(),b=null,he},this.compileAsync=function(U,$,oe=null){const he=this.compile(U,$,oe);return new Promise(ue=>{function Fe(){if(he.forEach(function(qe){He.get(qe).currentProgram.isReady()&&he.delete(qe)}),he.size===0){ue(U);return}setTimeout(Fe,10)}Ke.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let pt=null;function bt(U){pt&&pt(U)}function xt(){Tt.stop()}function je(){Tt.start()}const Tt=new fh;Tt.setAnimationLoop(bt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(U){pt=U,$e.setAnimationLoop(U),U===null?Tt.stop():Tt.start()},$e.addEventListener("sessionstart",xt),$e.addEventListener("sessionend",je),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera($),$=$e.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,$,z),b=d.get(U,L.length),b.init(),L.push(b),Be.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Z.setFromProjectionMatrix(Be),Ce=this.localClippingEnabled,ie=y.init(this.clippingPlanes,Ce),T=S.get(U,E.length),T.init(),E.push(T),gn(U,$,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(fe,J),this.info.render.frame++,ie===!0&&y.beginShadows();const oe=b.state.shadowsArray;if(w.render(oe,U,$),ie===!0&&y.endShadows(),this.info.autoReset===!0&&this.info.reset(),k.render(T,U),b.setupLights(R._useLegacyLights),$.isArrayCamera){const he=$.cameras;for(let ue=0,Fe=he.length;ue<Fe;ue++){const qe=he[ue];Ve(T,U,qe,qe.viewport)}}else Ve(T,U,$);z!==null&&(D.updateMultisampleRenderTarget(z),D.updateRenderTargetMipmap(z)),U.isScene===!0&&U.onAfterRender(R,U,$),Me.resetDefaultState(),Q=-1,C=null,L.pop(),L.length>0?b=L[L.length-1]:b=null,E.pop(),E.length>0?T=E[E.length-1]:T=null};function gn(U,$,oe,he){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)oe=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Z.intersectsSprite(U)){he&&ze.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Be);const qe=Se.update(U),Je=U.material;Je.visible&&T.push(U,qe,Je,oe,ze.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Z.intersectsObject(U))){const qe=Se.update(U),Je=U.material;if(he&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ze.copy(U.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),ze.copy(qe.boundingSphere.center)),ze.applyMatrix4(U.matrixWorld).applyMatrix4(Be)),Array.isArray(Je)){const it=qe.groups;for(let rt=0,st=it.length;rt<st;rt++){const at=it[rt],Vt=Je[at.materialIndex];Vt&&Vt.visible&&T.push(U,qe,Vt,oe,ze.z,at)}}else Je.visible&&T.push(U,qe,Je,oe,ze.z,null)}}const Fe=U.children;for(let qe=0,Je=Fe.length;qe<Je;qe++)gn(Fe[qe],$,oe,he)}function Ve(U,$,oe,he){const ue=U.opaque,Fe=U.transmissive,qe=U.transparent;b.setupLightsView(oe),ie===!0&&y.setGlobalState(R.clippingPlanes,oe),Fe.length>0&&Nr(ue,Fe,$,oe),he&&Oe.viewport(P.copy(he)),ue.length>0&&Xi(ue,$,oe),Fe.length>0&&Xi(Fe,$,oe),qe.length>0&&Xi(qe,$,oe),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Nr(U,$,oe,he){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;const Fe=et.isWebGL2;We===null&&(We=new Hi(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")?os:bi,minFilter:Gi,samples:Fe?4:0})),R.getDrawingBufferSize(Qe),Fe?We.setSize(Qe.x,Qe.y):We.setSize(xa(Qe.x),xa(Qe.y));const qe=R.getRenderTarget();R.setRenderTarget(We),R.getClearColor(we),V=R.getClearAlpha(),V<1&&R.setClearColor(16777215,.5),R.clear();const Je=R.toneMapping;R.toneMapping=Ei,Xi(U,oe,he),D.updateMultisampleRenderTarget(We),D.updateRenderTargetMipmap(We);let it=!1;for(let rt=0,st=$.length;rt<st;rt++){const at=$[rt],Vt=at.object,qt=at.geometry,Ht=at.material,An=at.group;if(Ht.side===Hn&&Vt.layers.test(he.layers)){const St=Ht.side;Ht.side=mn,Ht.needsUpdate=!0,ds(Vt,oe,he,qt,Ht,An),Ht.side=St,Ht.needsUpdate=!0,it=!0}}it===!0&&(D.updateMultisampleRenderTarget(We),D.updateRenderTargetMipmap(We)),R.setRenderTarget(qe),R.setClearColor(we,V),R.toneMapping=Je}function Xi(U,$,oe){const he=$.isScene===!0?$.overrideMaterial:null;for(let ue=0,Fe=U.length;ue<Fe;ue++){const qe=U[ue],Je=qe.object,it=qe.geometry,rt=he===null?qe.material:he,st=qe.group;Je.layers.test(oe.layers)&&ds(Je,$,oe,it,rt,st)}}function ds(U,$,oe,he,ue,Fe){U.onBeforeRender(R,$,oe,he,ue,Fe),U.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ue.onBeforeRender(R,$,oe,he,U,Fe),ue.transparent===!0&&ue.side===Hn&&ue.forceSinglePass===!1?(ue.side=mn,ue.needsUpdate=!0,R.renderBufferDirect(oe,$,he,ue,U,Fe),ue.side=li,ue.needsUpdate=!0,R.renderBufferDirect(oe,$,he,ue,U,Fe),ue.side=Hn):R.renderBufferDirect(oe,$,he,ue,U,Fe),U.onAfterRender(R,$,oe,he,ue,Fe)}function Sn(U,$,oe){$.isScene!==!0&&($=Xe);const he=He.get(U),ue=b.state.lights,Fe=b.state.shadowsArray,qe=ue.state.version,Je=Ne.getParameters(U,ue.state,Fe,$,oe),it=Ne.getProgramCacheKey(Je);let rt=he.programs;he.environment=U.isMeshStandardMaterial?$.environment:null,he.fog=$.fog,he.envMap=(U.isMeshStandardMaterial?re:I).get(U.envMap||he.environment),rt===void 0&&(U.addEventListener("dispose",Re),rt=new Map,he.programs=rt);let st=rt.get(it);if(st!==void 0){if(he.currentProgram===st&&he.lightsStateVersion===qe)return Or(U,Je),st}else Je.uniforms=Ne.getUniforms(U),U.onBuild(oe,Je,R),U.onBeforeCompile(Je,R),st=Ne.acquireProgram(Je,it),rt.set(it,st),he.uniforms=Je.uniforms;const at=he.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(at.clippingPlanes=y.uniform),Or(U,Je),he.needsLights=ms(U),he.lightsStateVersion=qe,he.needsLights&&(at.ambientLightColor.value=ue.state.ambient,at.lightProbe.value=ue.state.probe,at.directionalLights.value=ue.state.directional,at.directionalLightShadows.value=ue.state.directionalShadow,at.spotLights.value=ue.state.spot,at.spotLightShadows.value=ue.state.spotShadow,at.rectAreaLights.value=ue.state.rectArea,at.ltc_1.value=ue.state.rectAreaLTC1,at.ltc_2.value=ue.state.rectAreaLTC2,at.pointLights.value=ue.state.point,at.pointLightShadows.value=ue.state.pointShadow,at.hemisphereLights.value=ue.state.hemi,at.directionalShadowMap.value=ue.state.directionalShadowMap,at.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,at.spotShadowMap.value=ue.state.spotShadowMap,at.spotLightMatrix.value=ue.state.spotLightMatrix,at.spotLightMap.value=ue.state.spotLightMap,at.pointShadowMap.value=ue.state.pointShadowMap,at.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.currentProgram=st,he.uniformsList=null,st}function Fr(U){if(U.uniformsList===null){const $=U.currentProgram.getUniforms();U.uniformsList=fa.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Or(U,$){const oe=He.get(U);oe.outputColorSpace=$.outputColorSpace,oe.batching=$.batching,oe.instancing=$.instancing,oe.instancingColor=$.instancingColor,oe.skinning=$.skinning,oe.morphTargets=$.morphTargets,oe.morphNormals=$.morphNormals,oe.morphColors=$.morphColors,oe.morphTargetsCount=$.morphTargetsCount,oe.numClippingPlanes=$.numClippingPlanes,oe.numIntersection=$.numClipIntersection,oe.vertexAlphas=$.vertexAlphas,oe.vertexTangents=$.vertexTangents,oe.toneMapping=$.toneMapping}function ji(U,$,oe,he,ue){$.isScene!==!0&&($=Xe),D.resetTextureUnits();const Fe=$.fog,qe=he.isMeshStandardMaterial?$.environment:null,Je=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Jt,it=(he.isMeshStandardMaterial?re:I).get(he.envMap||qe),rt=he.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,st=!!oe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),at=!!oe.morphAttributes.position,Vt=!!oe.morphAttributes.normal,qt=!!oe.morphAttributes.color;let Ht=Ei;he.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ht=R.toneMapping);const An=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,St=An!==void 0?An.length:0,lt=He.get(he),In=b.state.lights;if(ie===!0&&(Ce===!0||U!==C)){const un=U===C&&he.id===Q;y.setState(he,U,un)}let It=!1;he.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==In.state.version||lt.outputColorSpace!==Je||ue.isBatchedMesh&&lt.batching===!1||!ue.isBatchedMesh&&lt.batching===!0||ue.isInstancedMesh&&lt.instancing===!1||!ue.isInstancedMesh&&lt.instancing===!0||ue.isSkinnedMesh&&lt.skinning===!1||!ue.isSkinnedMesh&&lt.skinning===!0||ue.isInstancedMesh&&lt.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&lt.instancingColor===!1&&ue.instanceColor!==null||lt.envMap!==it||he.fog===!0&&lt.fog!==Fe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==y.numPlanes||lt.numIntersection!==y.numIntersection)||lt.vertexAlphas!==rt||lt.vertexTangents!==st||lt.morphTargets!==at||lt.morphNormals!==Vt||lt.morphColors!==qt||lt.toneMapping!==Ht||et.isWebGL2===!0&&lt.morphTargetsCount!==St)&&(It=!0):(It=!0,lt.__version=he.version);let _n=lt.currentProgram;It===!0&&(_n=Sn(he,$,ue));let Yn=!1,qn=!1,vn=!1;const Ge=_n.getUniforms(),Kt=lt.uniforms;if(Oe.useProgram(_n.program)&&(Yn=!0,qn=!0,vn=!0),he.id!==Q&&(Q=he.id,qn=!0),Yn||C!==U){Ge.setValue(ne,"projectionMatrix",U.projectionMatrix),Ge.setValue(ne,"viewMatrix",U.matrixWorldInverse);const un=Ge.map.cameraPosition;un!==void 0&&un.setValue(ne,ze.setFromMatrixPosition(U.matrixWorld)),et.logarithmicDepthBuffer&&Ge.setValue(ne,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Ge.setValue(ne,"isOrthographic",U.isOrthographicCamera===!0),C!==U&&(C=U,qn=!0,vn=!0)}if(ue.isSkinnedMesh){Ge.setOptional(ne,ue,"bindMatrix"),Ge.setOptional(ne,ue,"bindMatrixInverse");const un=ue.skeleton;un&&(et.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),Ge.setValue(ne,"boneTexture",un.boneTexture,D)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ue.isBatchedMesh&&(Ge.setOptional(ne,ue,"batchingTexture"),Ge.setValue(ne,"batchingTexture",ue._matricesTexture,D));const yn=oe.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0&&et.isWebGL2===!0)&&X.update(ue,oe,_n),(qn||lt.receiveShadow!==ue.receiveShadow)&&(lt.receiveShadow=ue.receiveShadow,Ge.setValue(ne,"receiveShadow",ue.receiveShadow)),he.isMeshGouraudMaterial&&he.envMap!==null&&(Kt.envMap.value=it,Kt.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),qn&&(Ge.setValue(ne,"toneMappingExposure",R.toneMappingExposure),lt.needsLights&&ps(Kt,vn),Fe&&he.fog===!0&&Ie.refreshFogUniforms(Kt,Fe),Ie.refreshMaterialUniforms(Kt,he,me,ce,We),fa.upload(ne,Fr(lt),Kt,D)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(fa.upload(ne,Fr(lt),Kt,D),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Ge.setValue(ne,"center",ue.center),Ge.setValue(ne,"modelViewMatrix",ue.modelViewMatrix),Ge.setValue(ne,"normalMatrix",ue.normalMatrix),Ge.setValue(ne,"modelMatrix",ue.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){const un=he.uniformsGroups;for(let Yi=0,gs=un.length;Yi<gs;Yi++)if(et.isWebGL2){const Nt=un[Yi];De.update(Nt,_n),De.bind(Nt,_n)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return _n}function ps(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function ms(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,$,oe){He.get(U.texture).__webglTexture=$,He.get(U.depthTexture).__webglTexture=oe;const he=He.get(U);he.__hasExternalTextures=!0,he.__hasExternalTextures&&(he.__autoAllocateDepthBuffer=oe===void 0,he.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,$){const oe=He.get(U);oe.__webglFramebuffer=$,oe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,oe=0){z=U,G=$,B=oe;let he=!0,ue=null,Fe=!1,qe=!1;if(U){const it=He.get(U);it.__useDefaultFramebuffer!==void 0?(Oe.bindFramebuffer(ne.FRAMEBUFFER,null),he=!1):it.__webglFramebuffer===void 0?D.setupRenderTarget(U):it.__hasExternalTextures&&D.rebindTextures(U,He.get(U.texture).__webglTexture,He.get(U.depthTexture).__webglTexture);const rt=U.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(qe=!0);const st=He.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(st[$])?ue=st[$][oe]:ue=st[$],Fe=!0):et.isWebGL2&&U.samples>0&&D.useMultisampledRTT(U)===!1?ue=He.get(U).__webglMultisampledFramebuffer:Array.isArray(st)?ue=st[oe]:ue=st,P.copy(U.viewport),q.copy(U.scissor),ae=U.scissorTest}else P.copy(pe).multiplyScalar(me).floor(),q.copy(Ee).multiplyScalar(me).floor(),ae=K;if(Oe.bindFramebuffer(ne.FRAMEBUFFER,ue)&&et.drawBuffers&&he&&Oe.drawBuffers(U,ue),Oe.viewport(P),Oe.scissor(q),Oe.setScissorTest(ae),Fe){const it=He.get(U.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+$,it.__webglTexture,oe)}else if(qe){const it=He.get(U.texture),rt=$||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,it.__webglTexture,oe||0,rt)}Q=-1},this.readRenderTargetPixels=function(U,$,oe,he,ue,Fe,qe){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=He.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){Oe.bindFramebuffer(ne.FRAMEBUFFER,Je);try{const it=U.texture,rt=it.format,st=it.type;if(rt!==Cn&&_e.convert(rt)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const at=st===os&&(Ke.has("EXT_color_buffer_half_float")||et.isWebGL2&&Ke.has("EXT_color_buffer_float"));if(st!==bi&&_e.convert(st)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(st===ai&&(et.isWebGL2||Ke.has("OES_texture_float")||Ke.has("WEBGL_color_buffer_float")))&&!at){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-he&&oe>=0&&oe<=U.height-ue&&ne.readPixels($,oe,he,ue,_e.convert(rt),_e.convert(st),Fe)}finally{const it=z!==null?He.get(z).__webglFramebuffer:null;Oe.bindFramebuffer(ne.FRAMEBUFFER,it)}}},this.copyFramebufferToTexture=function(U,$,oe=0){const he=Math.pow(2,-oe),ue=Math.floor($.image.width*he),Fe=Math.floor($.image.height*he);D.setTexture2D($,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,oe,0,0,U.x,U.y,ue,Fe),Oe.unbindTexture()},this.copyTextureToTexture=function(U,$,oe,he=0){const ue=$.image.width,Fe=$.image.height,qe=_e.convert(oe.format),Je=_e.convert(oe.type);D.setTexture2D(oe,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,oe.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,oe.unpackAlignment),$.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,he,U.x,U.y,ue,Fe,qe,Je,$.image.data):$.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,he,U.x,U.y,$.mipmaps[0].width,$.mipmaps[0].height,qe,$.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,he,U.x,U.y,qe,Je,$.image),he===0&&oe.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),Oe.unbindTexture()},this.copyTextureToTexture3D=function(U,$,oe,he,ue=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Fe=U.max.x-U.min.x+1,qe=U.max.y-U.min.y+1,Je=U.max.z-U.min.z+1,it=_e.convert(he.format),rt=_e.convert(he.type);let st;if(he.isData3DTexture)D.setTexture3D(he,0),st=ne.TEXTURE_3D;else if(he.isDataArrayTexture||he.isCompressedArrayTexture)D.setTexture2DArray(he,0),st=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,he.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,he.unpackAlignment);const at=ne.getParameter(ne.UNPACK_ROW_LENGTH),Vt=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),qt=ne.getParameter(ne.UNPACK_SKIP_PIXELS),Ht=ne.getParameter(ne.UNPACK_SKIP_ROWS),An=ne.getParameter(ne.UNPACK_SKIP_IMAGES),St=oe.isCompressedTexture?oe.mipmaps[ue]:oe.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,St.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,St.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,U.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,U.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,U.min.z),oe.isDataTexture||oe.isData3DTexture?ne.texSubImage3D(st,ue,$.x,$.y,$.z,Fe,qe,Je,it,rt,St.data):oe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(st,ue,$.x,$.y,$.z,Fe,qe,Je,it,St.data)):ne.texSubImage3D(st,ue,$.x,$.y,$.z,Fe,qe,Je,it,rt,St),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,at),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Vt),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,qt),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,Ht),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,An),ue===0&&he.generateMipmaps&&ne.generateMipmap(st),Oe.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?D.setTextureCube(U,0):U.isData3DTexture?D.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?D.setTexture2DArray(U,0):D.setTexture2D(U,0),Oe.unbindTexture()},this.resetState=function(){G=0,B=0,z=null,Oe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ko?"display-p3":"srgb",t.unpackColorSpace=Et.workingColorSpace===Ea?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Vi:Ju}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Vi?Gt:Jt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Zv extends $v{}Zv.prototype.isWebGL1Renderer=!0;class yh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=n}clone(){return new yh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ey extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class xh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new W;class tl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),a=wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const fu=new W,du=new Lt,pu=new Lt,Jv=new W,mu=new ht,ia=new W,Mo=new Xn,gu=new ht,Eo=new ba;class Qv extends Pn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$l,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingSphere.expandByPoint(ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),e.ray.intersectsSphere(Mo)!==!1&&(gu.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(gu),!(this.boundingBox!==null&&Eo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;du.fromBufferAttribute(i.attributes.skinIndex,e),pu.fromBufferAttribute(i.attributes.skinWeight,e),fu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const l=pu.getComponent(a);if(l!==0){const c=du.getComponent(a);mu.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(Jv.copy(fu).applyMatrix4(mu),l)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Mh extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class e0 extends en{constructor(e=null,t=1,n=1,i,a,l,c,h,f=Zt,p=Zt,g,_){super(null,l,c,h,f,p,i,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _u=new ht,t0=new ht;class nl{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,l=e.length;a<l;a++){const c=e[a]?e[a].matrixWorld:t0;_u.multiplyMatrices(c,t[a]),_u.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new e0(t,e,e,Cn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const a=e.bones[n];let l=t[a];l===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),l=new Mh),this.bones.push(l),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,a=t.length;i<a;i++){const l=t[i];e.bones.push(l.uuid);const c=n[i];e.boneInverses.push(c.toArray())}return e}}class ko extends ln{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new ht,vu=new ht,ra=[],yu=new ci,n0=new ht,Qr=new Pn,es=new Xn;class i0 extends Pn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,n0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),yu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(yu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),es.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(n),e.ray.intersectsSphere(es)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,mr),vu.multiplyMatrices(n,mr),Qr.matrixWorld=vu,Qr.raycast(e,ra);for(let l=0,c=ra.length;l<c;l++){const h=ra[l];h.instanceId=a,h.object=this,t.push(h)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Eh extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xu=new W,Mu=new W,Eu=new ht,bo=new ba,sa=new Xn;class il extends zt{constructor(e=new cn,t=new Eh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,a=t.count;i<a;i++)xu.fromBufferAttribute(t,i-1),Mu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xu.distanceTo(Mu);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(i),sa.radius+=a,e.ray.intersectsSphere(sa)===!1)return;Eu.copy(i).invert(),bo.copy(e.ray).applyMatrix4(Eu);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=new W,p=new W,g=new W,_=new W,M=this.isLineSegments?2:1,v=n.index,b=n.attributes.position;if(v!==null){const E=Math.max(0,l.start),L=Math.min(v.count,l.start+l.count);for(let R=E,N=L-1;R<N;R+=M){const G=v.getX(R),B=v.getX(R+1);if(f.fromBufferAttribute(b,G),p.fromBufferAttribute(b,B),bo.distanceSqToSegment(f,p,_,g)>h)continue;_.applyMatrix4(this.matrixWorld);const Q=e.ray.origin.distanceTo(_);Q<e.near||Q>e.far||t.push({distance:Q,point:g.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}else{const E=Math.max(0,l.start),L=Math.min(b.count,l.start+l.count);for(let R=E,N=L-1;R<N;R+=M){if(f.fromBufferAttribute(b,R),p.fromBufferAttribute(b,R+1),bo.distanceSqToSegment(f,p,_,g)>h)continue;_.applyMatrix4(this.matrixWorld);const B=e.ray.origin.distanceTo(_);B<e.near||B>e.far||t.push({distance:B,point:g.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=i.length;a<l;a++){const c=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}const bu=new W,Su=new W;class r0 extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,a=t.count;i<a;i+=2)bu.fromBufferAttribute(t,i),Su.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bu.distanceTo(Su);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s0 extends il{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class bh extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Au=new ht,Wo=new ba,aa=new Xn,oa=new W;class a0 extends zt{constructor(e=new cn,t=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=a,e.ray.intersectsSphere(aa)===!1)return;Au.copy(i).invert(),Wo.copy(e.ray).applyMatrix4(Au);const c=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,f=n.index,g=n.attributes.position;if(f!==null){const _=Math.max(0,l.start),M=Math.min(f.count,l.start+l.count);for(let v=_,T=M;v<T;v++){const b=f.getX(v);oa.fromBufferAttribute(g,b),Tu(oa,b,h,i,e,t,this)}}else{const _=Math.max(0,l.start),M=Math.min(g.count,l.start+l.count);for(let v=_,T=M;v<T;v++)oa.fromBufferAttribute(g,v),Tu(oa,v,h,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=i.length;a<l;a++){const c=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}}function Tu(r,e,t,n,i,a,l){const c=Wo.distanceSqToPoint(r);if(c<t){const h=new W;Wo.closestPointToPoint(r,h),h.applyMatrix4(n);const f=i.ray.origin.distanceTo(h);if(f<i.near||f>i.far)return;a.push({distance:f,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,object:l})}}class Sh{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const a=n.length;let l;t?l=t:l=e*n[a-1];let c=0,h=a-1,f;for(;c<=h;)if(i=Math.floor(c+(h-c)/2),f=n[i]-l,f<0)c=i+1;else if(f>0)h=i-1;else{h=i;break}if(i=h,n[i]===l)return i/(a-1);const p=n[i],_=n[i+1]-p,M=(l-p)/_;return(i+M)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const l=this.getPoint(i),c=this.getPoint(a),h=t||(l.isVector2?new ct:new W);return h.copy(c).sub(l).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new W,i=[],a=[],l=[],c=new W,h=new ht;for(let M=0;M<=e;M++){const v=M/e;i[M]=this.getTangentAt(v,new W)}a[0]=new W,l[0]=new W;let f=Number.MAX_VALUE;const p=Math.abs(i[0].x),g=Math.abs(i[0].y),_=Math.abs(i[0].z);p<=f&&(f=p,n.set(1,0,0)),g<=f&&(f=g,n.set(0,1,0)),_<=f&&n.set(0,0,1),c.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],c),l[0].crossVectors(i[0],a[0]);for(let M=1;M<=e;M++){if(a[M]=a[M-1].clone(),l[M]=l[M-1].clone(),c.crossVectors(i[M-1],i[M]),c.length()>Number.EPSILON){c.normalize();const v=Math.acos(Wt(i[M-1].dot(i[M]),-1,1));a[M].applyMatrix4(h.makeRotationAxis(c,v))}l[M].crossVectors(i[M],a[M])}if(t===!0){let M=Math.acos(Wt(a[0].dot(a[e]),-1,1));M/=e,i[0].dot(c.crossVectors(a[0],a[e]))>0&&(M=-M);for(let v=1;v<=e;v++)a[v].applyMatrix4(h.makeRotationAxis(i[v],M*v)),l[v].crossVectors(i[v],a[v])}return{tangents:i,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function rl(){let r=0,e=0,t=0,n=0;function i(a,l,c,h){r=a,e=c,t=-3*a+3*l-2*c-h,n=2*a-2*l+c+h}return{initCatmullRom:function(a,l,c,h,f){i(l,c,f*(c-a),f*(h-l))},initNonuniformCatmullRom:function(a,l,c,h,f,p,g){let _=(l-a)/f-(c-a)/(f+p)+(c-l)/p,M=(c-l)/p-(h-l)/(p+g)+(h-c)/g;_*=p,M*=p,i(l,c,_,M)},calc:function(a){const l=a*a,c=l*a;return r+e*a+t*l+n*c}}}const la=new W,So=new rl,Ao=new rl,To=new rl;class by extends Sh{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new W){const n=t,i=this.points,a=i.length,l=(a-(this.closed?0:1))*e;let c=Math.floor(l),h=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1);let f,p;this.closed||c>0?f=i[(c-1)%a]:(la.subVectors(i[0],i[1]).add(i[0]),f=la);const g=i[c%a],_=i[(c+1)%a];if(this.closed||c+2<a?p=i[(c+2)%a]:(la.subVectors(i[a-1],i[a-2]).add(i[a-1]),p=la),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let v=Math.pow(f.distanceToSquared(g),M),T=Math.pow(g.distanceToSquared(_),M),b=Math.pow(_.distanceToSquared(p),M);T<1e-4&&(T=1),v<1e-4&&(v=T),b<1e-4&&(b=T),So.initNonuniformCatmullRom(f.x,g.x,_.x,p.x,v,T,b),Ao.initNonuniformCatmullRom(f.y,g.y,_.y,p.y,v,T,b),To.initNonuniformCatmullRom(f.z,g.z,_.z,p.z,v,T,b)}else this.curveType==="catmullrom"&&(So.initCatmullRom(f.x,g.x,_.x,p.x,this.tension),Ao.initCatmullRom(f.y,g.y,_.y,p.y,this.tension),To.initCatmullRom(f.z,g.z,_.z,p.z,this.tension));return n.set(So.calc(h),Ao.calc(h),To.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new W().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function o0(r,e){const t=1-r;return t*t*e}function l0(r,e){return 2*(1-r)*r*e}function c0(r,e){return r*r*e}function wo(r,e,t,n){return o0(r,e)+l0(r,t)+c0(r,n)}class Sy extends Sh{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,i=this.v0,a=this.v1,l=this.v2;return n.set(wo(e,i.x,a.x,l.x),wo(e,i.y,a.y,l.y),wo(e,i.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sl extends cn{constructor(e=1,t=1,n=1,i=32,a=1,l=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h};const f=this;i=Math.floor(i),a=Math.floor(a);const p=[],g=[],_=[],M=[];let v=0;const T=[],b=n/2;let E=0;L(),l===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(M,2));function L(){const N=new W,G=new W;let B=0;const z=(t-e)/n;for(let Q=0;Q<=a;Q++){const C=[],P=Q/a,q=P*(t-e)+e;for(let ae=0;ae<=i;ae++){const we=ae/i,V=we*h+c,te=Math.sin(V),ce=Math.cos(V);G.x=q*te,G.y=-P*n+b,G.z=q*ce,g.push(G.x,G.y,G.z),N.set(te,z,ce).normalize(),_.push(N.x,N.y,N.z),M.push(we,1-P),C.push(v++)}T.push(C)}for(let Q=0;Q<i;Q++)for(let C=0;C<a;C++){const P=T[C][Q],q=T[C+1][Q],ae=T[C+1][Q+1],we=T[C][Q+1];p.push(P,q,we),p.push(q,ae,we),B+=6}f.addGroup(E,B,0),E+=B}function R(N){const G=v,B=new ct,z=new W;let Q=0;const C=N===!0?e:t,P=N===!0?1:-1;for(let ae=1;ae<=i;ae++)g.push(0,b*P,0),_.push(0,P,0),M.push(.5,.5),v++;const q=v;for(let ae=0;ae<=i;ae++){const V=ae/i*h+c,te=Math.cos(V),ce=Math.sin(V);z.x=C*ce,z.y=b*P,z.z=C*te,g.push(z.x,z.y,z.z),_.push(0,P,0),B.x=te*.5+.5,B.y=ce*.5*P+.5,M.push(B.x,B.y),v++}for(let ae=0;ae<i;ae++){const we=G+ae,V=q+ae;N===!0?p.push(V,V+1,we):p.push(V+1,V,we),Q+=3}f.addGroup(E,Q,N===!0?1:2),E+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ah extends sl{constructor(e=1,t=1,n=32,i=1,a=!1,l=0,c=Math.PI*2){super(0,e,t,n,i,a,l,c),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:l,thetaLength:c}}static fromJSON(e){return new Ah(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class al extends cn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],l=[];c(i),f(n),p(),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(a.slice(),3)),this.setAttribute("uv",new Xt(l,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(L){const R=new W,N=new W,G=new W;for(let B=0;B<t.length;B+=3)M(t[B+0],R),M(t[B+1],N),M(t[B+2],G),h(R,N,G,L)}function h(L,R,N,G){const B=G+1,z=[];for(let Q=0;Q<=B;Q++){z[Q]=[];const C=L.clone().lerp(N,Q/B),P=R.clone().lerp(N,Q/B),q=B-Q;for(let ae=0;ae<=q;ae++)ae===0&&Q===B?z[Q][ae]=C:z[Q][ae]=C.clone().lerp(P,ae/q)}for(let Q=0;Q<B;Q++)for(let C=0;C<2*(B-Q)-1;C++){const P=Math.floor(C/2);C%2===0?(_(z[Q][P+1]),_(z[Q+1][P]),_(z[Q][P])):(_(z[Q][P+1]),_(z[Q+1][P+1]),_(z[Q+1][P]))}}function f(L){const R=new W;for(let N=0;N<a.length;N+=3)R.x=a[N+0],R.y=a[N+1],R.z=a[N+2],R.normalize().multiplyScalar(L),a[N+0]=R.x,a[N+1]=R.y,a[N+2]=R.z}function p(){const L=new W;for(let R=0;R<a.length;R+=3){L.x=a[R+0],L.y=a[R+1],L.z=a[R+2];const N=b(L)/2/Math.PI+.5,G=E(L)/Math.PI+.5;l.push(N,1-G)}v(),g()}function g(){for(let L=0;L<l.length;L+=6){const R=l[L+0],N=l[L+2],G=l[L+4],B=Math.max(R,N,G),z=Math.min(R,N,G);B>.9&&z<.1&&(R<.2&&(l[L+0]+=1),N<.2&&(l[L+2]+=1),G<.2&&(l[L+4]+=1))}}function _(L){a.push(L.x,L.y,L.z)}function M(L,R){const N=L*3;R.x=e[N+0],R.y=e[N+1],R.z=e[N+2]}function v(){const L=new W,R=new W,N=new W,G=new W,B=new ct,z=new ct,Q=new ct;for(let C=0,P=0;C<a.length;C+=9,P+=6){L.set(a[C+0],a[C+1],a[C+2]),R.set(a[C+3],a[C+4],a[C+5]),N.set(a[C+6],a[C+7],a[C+8]),B.set(l[P+0],l[P+1]),z.set(l[P+2],l[P+3]),Q.set(l[P+4],l[P+5]),G.copy(L).add(R).add(N).divideScalar(3);const q=b(G);T(B,P+0,L,q),T(z,P+2,R,q),T(Q,P+4,N,q)}}function T(L,R,N,G){G<0&&L.x===1&&(l[R]=L.x-1),N.x===0&&N.z===0&&(l[R]=G/2/Math.PI+.5)}function b(L){return Math.atan2(L.z,-L.x)}function E(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.vertices,e.indices,e.radius,e.details)}}class Th extends al{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Th(e.radius,e.detail)}}class wh extends cn{constructor(e=.5,t=1,n=32,i=1,a=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:l},n=Math.max(3,n),i=Math.max(1,i);const c=[],h=[],f=[],p=[];let g=e;const _=(t-e)/i,M=new W,v=new ct;for(let T=0;T<=i;T++){for(let b=0;b<=n;b++){const E=a+b/n*l;M.x=g*Math.cos(E),M.y=g*Math.sin(E),h.push(M.x,M.y,M.z),f.push(0,0,1),v.x=(M.x/t+1)/2,v.y=(M.y/t+1)/2,p.push(v.x,v.y)}g+=_}for(let T=0;T<i;T++){const b=T*(n+1);for(let E=0;E<n;E++){const L=E+b,R=L,N=L+n+1,G=L+n+2,B=L+1;c.push(R,N,B),c.push(N,G,B)}}this.setIndex(c),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ay extends cn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new W,a=new W;if(e.index!==null){const l=e.attributes.position,c=e.index;let h=e.groups;h.length===0&&(h=[{start:0,count:c.count,materialIndex:0}]);for(let f=0,p=h.length;f<p;++f){const g=h[f],_=g.start,M=g.count;for(let v=_,T=_+M;v<T;v+=3)for(let b=0;b<3;b++){const E=c.getX(v+b),L=c.getX(v+(b+1)%3);i.fromBufferAttribute(l,E),a.fromBufferAttribute(l,L),wu(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}}else{const l=e.attributes.position;for(let c=0,h=l.count/3;c<h;c++)for(let f=0;f<3;f++){const p=3*c+f,g=3*c+(f+1)%3;i.fromBufferAttribute(l,p),a.fromBufferAttribute(l,g),wu(i,a,n)===!0&&(t.push(i.x,i.y,i.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Xt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function wu(r,e,t){const n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class ol extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ui extends ol{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function ca(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function u0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function h0(r){function e(i,a){return r[i]-r[a]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ru(r,e,t){const n=r.length,i=new r.constructor(n);for(let a=0,l=0;l!==n;++a){const c=t[a]*e;for(let h=0;h!==e;++h)i[l++]=r[c+h]}return i}function Rh(r,e,t,n){let i=1,a=r[0];for(;a!==void 0&&a[n]===void 0;)a=r[i++];if(a===void 0)return;let l=a[n];if(l!==void 0)if(Array.isArray(l))do l=a[n],l!==void 0&&(e.push(a.time),t.push.apply(t,l)),a=r[i++];while(a!==void 0);else if(l.toArray!==void 0)do l=a[n],l!==void 0&&(e.push(a.time),l.toArray(t,t.length)),a=r[i++];while(a!==void 0);else do l=a[n],l!==void 0&&(e.push(a.time),t.push(l)),a=r[i++];while(a!==void 0)}class hs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],a=t[n-1];e:{t:{let l;n:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=i,i=t[++n],e<i)break t}l=t.length;break n}if(!(e>=a)){const c=t[1];e<c&&(n=2,a=c);for(let h=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=a,a=t[--n-1],e>=a)break t}l=n,n=0;break n}break e}for(;n<l;){const c=n+l>>>1;e<t[c]?l=c:n=c+1}if(i=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i;for(let l=0;l!==i;++l)t[l]=n[a+l];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class f0 extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,n){const i=this.parameterPositions;let a=e-2,l=e+1,c=i[a],h=i[l];if(c===void 0)switch(this.getSettings_().endingStart){case bc:a=e,c=2*t-n;break;case Sc:a=i.length-2,c=t+i[a]-i[a+1];break;default:a=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case bc:l=e,h=2*n-t;break;case Sc:l=1,h=n+i[1]-i[0];break;default:l=e-1,h=t}const f=(n-t)*.5,p=this.valueSize;this._weightPrev=f/(t-c),this._weightNext=f/(h-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(e,t,n,i){const a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=e*c,f=h-c,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,M=this._weightNext,v=(n-t)/(i-t),T=v*v,b=T*v,E=-_*b+2*_*T-_*v,L=(1+_)*b+(-1.5-2*_)*T+(-.5+_)*v+1,R=(-1-M)*b+(1.5+M)*T+.5*v,N=M*b-M*T;for(let G=0;G!==c;++G)a[G]=E*l[p+G]+L*l[f+G]+R*l[h+G]+N*l[g+G];return a}}class d0 extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=e*c,f=h-c,p=(n-t)/(i-t),g=1-p;for(let _=0;_!==c;++_)a[_]=l[f+_]*g+l[h+_]*p;return a}}class p0 extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class jn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new p0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new f0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let a=0,l=i-1;for(;a!==i&&n[a]<e;)++a;for(;l!==-1&&n[l]>t;)--l;if(++l,a!==0||l!==i){a>=l&&(l=Math.max(l,1),a=l-1);const c=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==a;c++){const h=n[c];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,h,l),e=!1;break}l=h}if(i!==void 0&&u0(i))for(let c=0,h=i.length;c!==h;++c){const f=i[c];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$a,a=e.length-1;let l=1;for(let c=1;c<a;++c){let h=!1;const f=e[c],p=e[c+1];if(f!==p&&(c!==1||f!==e[0]))if(i)h=!0;else{const g=c*n,_=g-n,M=g+n;for(let v=0;v!==n;++v){const T=t[g+v];if(T!==t[_+v]||T!==t[M+v]){h=!0;break}}}if(h){if(c!==l){e[l]=e[c];const g=c*n,_=l*n;for(let M=0;M!==n;++M)t[_+M]=t[g+M]}++l}}if(a>0){e[l]=e[a];for(let c=a*n,h=l*n,f=0;f!==n;++f)t[h+f]=t[c+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ar;class Ir extends jn{}Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=ls;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Ch extends jn{}Ch.prototype.ValueTypeName="color";class Rr extends jn{}Rr.prototype.ValueTypeName="number";class m0 extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=(n-t)/(i-t);let f=e*c;for(let p=f+c;f!==p;f+=4)Si.slerpFlat(a,0,l,f-c,l,f,h);return a}}class Wi extends jn{InterpolantFactoryMethodLinear(e){return new m0(this.times,this.values,this.getValueSize(),e)}}Wi.prototype.ValueTypeName="quaternion";Wi.prototype.DefaultInterpolation=Ar;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends jn{}Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=ls;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Cr extends jn{}Cr.prototype.ValueTypeName="vector";class g0{constructor(e,t=-1,n,i=vd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let l=0,c=n.length;l!==c;++l)t.push(v0(n[l]).scale(i));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,l=n.length;a!==l;++a)t.push(jn.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const a=t.length,l=[];for(let c=0;c<a;c++){let h=[],f=[];h.push((c+a-1)%a,c,(c+1)%a),f.push(0,1,0);const p=h0(h);h=Ru(h,1,p),f=Ru(f,1,p),!i&&h[0]===0&&(h.push(a),f.push(f[0])),l.push(new Rr(".morphTargetInfluences["+t[c].name+"]",h,f).scale(1/n))}return new this(e,-1,l)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,h=e.length;c<h;c++){const f=e[c],p=f.name.match(a);if(p&&p.length>1){const g=p[1];let _=i[g];_||(i[g]=_=[]),_.push(f)}}const l=[];for(const c in i)l.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return l}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(g,_,M,v,T){if(M.length!==0){const b=[],E=[];Rh(M,b,E,v),b.length!==0&&T.push(new g(_,b,E))}},i=[],a=e.name||"default",l=e.fps||30,c=e.blendMode;let h=e.length||-1;const f=e.hierarchy||[];for(let g=0;g<f.length;g++){const _=f[g].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const M={};let v;for(v=0;v<_.length;v++)if(_[v].morphTargets)for(let T=0;T<_[v].morphTargets.length;T++)M[_[v].morphTargets[T]]=-1;for(const T in M){const b=[],E=[];for(let L=0;L!==_[v].morphTargets.length;++L){const R=_[v];b.push(R.time),E.push(R.morphTarget===T?1:0)}i.push(new Rr(".morphTargetInfluence["+T+"]",b,E))}h=M.length*l}else{const M=".bones["+t[g].name+"]";n(Cr,M+".position",_,"pos",i),n(Wi,M+".quaternion",_,"rot",i),n(Cr,M+".scale",_,"scl",i)}}return i.length===0?null:new this(a,h,i,c)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rr;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return Ch;case"quaternion":return Wi;case"bool":case"boolean":return Ir;case"string":return Dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function v0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_0(r.type);if(r.times===void 0){const t=[],n=[];Rh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const xi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class y0{constructor(e,t,n){const i=this;let a=!1,l=0,c=0,h;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(p){c++,a===!1&&i.onStart!==void 0&&i.onStart(p,l,c),a=!0},this.itemEnd=function(p){l++,i.onProgress!==void 0&&i.onProgress(p,l,c),l===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(p){i.onError!==void 0&&i.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){const g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){const M=f[g],v=f[g+1];if(M.global&&(M.lastIndex=0),M.test(p))return v}return null}}}const x0=new y0;class Ur{constructor(e){this.manager=e!==void 0?e:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,a){n.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const ri={};class M0 extends Error{constructor(e,t){super(e),this.response=t}}class Lh extends Ur{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=xi.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ri[e]!==void 0){ri[e].push({onLoad:t,onProgress:n,onError:i});return}ri[e]=[],ri[e].push({onLoad:t,onProgress:n,onError:i});const l=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),c=this.mimeType,h=this.responseType;fetch(l).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const p=ri[e],g=f.body.getReader(),_=f.headers.get("Content-Length")||f.headers.get("X-File-Size"),M=_?parseInt(_):0,v=M!==0;let T=0;const b=new ReadableStream({start(E){L();function L(){g.read().then(({done:R,value:N})=>{if(R)E.close();else{T+=N.byteLength;const G=new ProgressEvent("progress",{lengthComputable:v,loaded:T,total:M});for(let B=0,z=p.length;B<z;B++){const Q=p[B];Q.onProgress&&Q.onProgress(G)}E.enqueue(N),L()}})}}});return new Response(b)}else throw new M0(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(p=>new DOMParser().parseFromString(p,c));case"json":return f.json();default:if(c===void 0)return f.text();{const g=/charset="?([^;"\s]*)"?/i.exec(c),_=g&&g[1]?g[1].toLowerCase():void 0,M=new TextDecoder(_);return f.arrayBuffer().then(v=>M.decode(v))}}}).then(f=>{xi.add(e,f);const p=ri[e];delete ri[e];for(let g=0,_=p.length;g<_;g++){const M=p[g];M.onLoad&&M.onLoad(f)}}).catch(f=>{const p=ri[e];if(p===void 0)throw this.manager.itemError(e),f;delete ri[e];for(let g=0,_=p.length;g<_;g++){const M=p[g];M.onError&&M.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class E0 extends Ur{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,l=xi.get(e);if(l!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(l),a.manager.itemEnd(e)},0),l;const c=cs("img");function h(){p(),xi.add(e,this),t&&t(this),a.manager.itemEnd(e)}function f(g){p(),i&&i(g),a.manager.itemError(e),a.manager.itemEnd(e)}function p(){c.removeEventListener("load",h,!1),c.removeEventListener("error",f,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),a.manager.itemStart(e),c.src=e,c}}class b0 extends Ur{constructor(e){super(e)}load(e,t,n,i){const a=new en,l=new E0(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(e,function(c){a.image=c,a.needsUpdate=!0,t!==void 0&&t(a)},n,i),a}}class fs extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Ty extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ro=new ht,Cu=new W,Lu=new W;class ll{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),Ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class S0 extends ll{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||i!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=i,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class A0 extends fs{constructor(e,t,n=0,i=Math.PI/3,a=0,l=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new S0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Pu=new ht,ts=new W,Co=new W;class T0 extends ll{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ts.setFromMatrixPosition(e.matrixWorld),n.position.copy(ts),Co.copy(n.position),Co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Co),n.updateMatrixWorld(),i.makeTranslation(-ts.x,-ts.y,-ts.z),Pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu)}}class w0 extends fs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new T0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class R0 extends ll{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class C0 extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new R0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wy extends fs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class as{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ry extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class L0 extends Ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,l=xi.get(e);if(l!==void 0){if(a.manager.itemStart(e),l.then){l.then(f=>{t&&t(f),a.manager.itemEnd(e)}).catch(f=>{i&&i(f)});return}return setTimeout(function(){t&&t(l),a.manager.itemEnd(e)},0),l}const c={};c.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",c.headers=this.requestHeader;const h=fetch(e,c).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(f){return xi.add(e,f),t&&t(f),a.manager.itemEnd(e),f}).catch(function(f){i&&i(f),xi.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});xi.add(e,h),a.manager.itemStart(e)}}const cl="\\[\\]\\.:\\/",P0=new RegExp("["+cl+"]","g"),ul="[^"+cl+"]",I0="[^"+cl.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",ul),U0=/(WCOD+)?/.source.replace("WCOD",I0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),O0=new RegExp("^"+D0+U0+N0+F0+"$"),B0=["material","materials","bones","map"];class z0{constructor(e,t,n){const i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class At{constructor(e,t,n){this.path=t,this.parsedPath=n||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new At.Composite(e,t,n):new At(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(e){const t=O0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);B0.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(a){for(let l=0;l<a.length;l++){const c=a[l];if(c.name===t||c.uuid===t)return c;const h=n(c.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let a=t.propertyIndex;if(e||(e=At.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===f){f=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const l=e[i];if(l===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=z0;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cy extends xh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Iu=new W,ua=new W;class Ly{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Iu.subVectors(e,this.start),ua.subVectors(this.end,this.start);const n=ua.dot(ua);let a=ua.dot(Iu)/n;return t&&(a=Wt(a,0,1)),a}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function Py(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),a={},l={},c=r[0].morphTargetsRelative,h=new cn;let f=0;for(let p=0;p<r.length;++p){const g=r[p];let _=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in g.attributes){if(!n.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;a[M]===void 0&&(a[M]=[]),a[M].push(g.attributes[M]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(c!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in g.morphAttributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;l[M]===void 0&&(l[M]=[]),l[M].push(g.morphAttributes[M])}if(e){let M;if(t)M=g.index.count;else if(g.attributes.position!==void 0)M=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;h.addGroup(f,M,p),f+=M}}if(t){let p=0;const g=[];for(let _=0;_<r.length;++_){const M=r[_].index;for(let v=0;v<M.count;++v)g.push(M.getX(v)+p);p+=r[_].attributes.position.count}h.setIndex(g)}for(const p in a){const g=Du(a[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;h.setAttribute(p,g)}for(const p in l){const g=l[p][0].length;if(g===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[p]=[];for(let _=0;_<g;++_){const M=[];for(let T=0;T<l[p].length;++T)M.push(l[p][T][_]);const v=Du(M);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;h.morphAttributes[p].push(v)}}return h}function Du(r){let e,t,n,i=-1,a=0;for(let f=0;f<r.length;++f){const p=r[f];if(p.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=p.gpuType),i!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=p.array.length}const l=new e(a);let c=0;for(let f=0;f<r.length;++f)l.set(r[f].array,c),c+=r[f].array.length;const h=new ln(l,t,n);return i!==void 0&&(h.gpuType=i),h}function Uu(r,e){if(e===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Bo||e===Zu){let t=r.getIndex();if(t===null){const l=[],c=r.getAttribute("position");if(c!==void 0){for(let h=0;h<c.count;h++)l.push(h);r.setIndex(l),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Bo)for(let l=1;l<=n;l++)i.push(t.getX(0)),i.push(t.getX(l)),i.push(t.getX(l+1));else for(let l=0;l<n;l++)l%2===0?(i.push(t.getX(l)),i.push(t.getX(l+1)),i.push(t.getX(l+2))):(i.push(t.getX(l+2)),i.push(t.getX(l+1)),i.push(t.getX(l)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=r.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Iy extends Ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new W0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)})}load(e,t,n,i){const a=this;let l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){const f=as.extractUrlBase(e);l=as.resolveURL(f,this.path)}else l=as.extractUrlBase(e);this.manager.itemStart(e);const c=function(f){i?i(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},h=new Lh(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(f){try{a.parse(f,l,function(p){t(p),a.manager.itemEnd(e)},c)}catch(p){c(p)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let a;const l={},c={},h=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===Ph){try{l[gt.KHR_BINARY_GLTF]=new ry(e)}catch(g){i&&i(g);return}a=JSON.parse(l[gt.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new _y(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const g=this.pluginCallbacks[p](f);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[g.name]=g,l[g.name]=!0}if(a.extensionsUsed)for(let p=0;p<a.extensionsUsed.length;++p){const g=a.extensionsUsed[p],_=a.extensionsRequired||[];switch(g){case gt.KHR_MATERIALS_UNLIT:l[g]=new H0;break;case gt.KHR_DRACO_MESH_COMPRESSION:l[g]=new sy(a,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:l[g]=new ay;break;case gt.KHR_MESH_QUANTIZATION:l[g]=new oy;break;default:_.indexOf(g)>=0&&c[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}f.setExtensions(l),f.setPlugins(c),f.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,a){n.parse(e,t,i,a)})}}function V0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class G0{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const a=t.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const p=new ot(16777215);h.color!==void 0&&p.setRGB(h.color[0],h.color[1],h.color[2],Jt);const g=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new C0(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new w0(p),f.distance=g;break;case"spot":f=new A0(p),f.distance=g,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),f.decay=2,vi(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=t.createUniqueName(h.name||"light_"+e),i=Promise.resolve(f),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,a=n.json.nodes[e],c=(a.extensions&&a.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(t.cache,c,h)})}}class H0{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Fi}extendParams(e,t,n){const i=[];e.color=new ot(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const l=a.baseColorFactor;e.color.setRGB(l[0],l[1],l[2],Jt),e.opacity=l[3]}a.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",a.baseColorTexture,Gt))}return Promise.all(i)}}class k0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class W0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];if(l.clearcoatFactor!==void 0&&(t.clearcoat=l.clearcoatFactor),l.clearcoatTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatMap",l.clearcoatTexture)),l.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=l.clearcoatRoughnessFactor),l.clearcoatRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture)),l.clearcoatNormalTexture!==void 0&&(a.push(n.assignTexture(t,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0)){const c=l.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ct(c,c)}return Promise.all(a)}}class X0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];return l.iridescenceFactor!==void 0&&(t.iridescence=l.iridescenceFactor),l.iridescenceTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceMap",l.iridescenceTexture)),l.iridescenceIor!==void 0&&(t.iridescenceIOR=l.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),l.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum),l.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum),l.iridescenceThicknessTexture!==void 0&&a.push(n.assignTexture(t,"iridescenceThicknessMap",l.iridescenceThicknessTexture)),Promise.all(a)}}class j0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1;const l=i.extensions[this.name];if(l.sheenColorFactor!==void 0){const c=l.sheenColorFactor;t.sheenColor.setRGB(c[0],c[1],c[2],Jt)}return l.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=l.sheenRoughnessFactor),l.sheenColorTexture!==void 0&&a.push(n.assignTexture(t,"sheenColorMap",l.sheenColorTexture,Gt)),l.sheenRoughnessTexture!==void 0&&a.push(n.assignTexture(t,"sheenRoughnessMap",l.sheenRoughnessTexture)),Promise.all(a)}}class Y0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];return l.transmissionFactor!==void 0&&(t.transmission=l.transmissionFactor),l.transmissionTexture!==void 0&&a.push(n.assignTexture(t,"transmissionMap",l.transmissionTexture)),Promise.all(a)}}class q0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];t.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0&&a.push(n.assignTexture(t,"thicknessMap",l.thicknessTexture)),t.attenuationDistance=l.attenuationDistance||1/0;const c=l.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(c[0],c[1],c[2],Jt),Promise.all(a)}}class K0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=i.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class $0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];t.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0&&a.push(n.assignTexture(t,"specularIntensityMap",l.specularTexture));const c=l.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(c[0],c[1],c[2],Jt),l.specularColorTexture!==void 0&&a.push(n.assignTexture(t,"specularColorMap",l.specularColorTexture,Gt)),Promise.all(a)}}class Z0{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];return t.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0&&a.push(n.assignTexture(t,"bumpMap",l.bumpTexture)),Promise.all(a)}}class J0{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const a=[],l=i.extensions[this.name];return l.anisotropyStrength!==void 0&&(t.anisotropy=l.anisotropyStrength),l.anisotropyRotation!==void 0&&(t.anisotropyRotation=l.anisotropyRotation),l.anisotropyTexture!==void 0&&a.push(n.assignTexture(t,"anisotropyMap",l.anisotropyTexture)),Promise.all(a)}}class Q0{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const a=i.extensions[this.name],l=t.options.ktx2Loader;if(!l){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,l)}}class ey{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const l=a.extensions[t],c=i.images[l.source];let h=n.textureLoader;if(c.uri){const f=n.options.manager.getHandler(c.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return n.loadTextureImage(e,l.source,h);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ty{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,a=i.textures[e];if(!a.extensions||!a.extensions[t])return null;const l=a.extensions[t],c=i.images[l.source];let h=n.textureLoader;if(c.uri){const f=n.options.manager.getHandler(c.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return n.loadTextureImage(e,l.source,h);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ny{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(c){const h=i.byteOffset||0,f=i.byteLength||0,p=i.count,g=i.byteStride,_=new Uint8Array(c,h,f);return l.decodeGltfBufferAsync?l.decodeGltfBufferAsync(p,g,_,i.mode,i.filter).then(function(M){return M.buffer}):l.ready.then(function(){const M=new ArrayBuffer(p*g);return l.decodeGltfBuffer(new Uint8Array(M),p,g,_,i.mode,i.filter),M})})}else return null}}class iy{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const f of i.primitives)if(f.mode!==wn.TRIANGLES&&f.mode!==wn.TRIANGLE_STRIP&&f.mode!==wn.TRIANGLE_FAN&&f.mode!==void 0)return null;const l=n.extensions[this.name].attributes,c=[],h={};for(const f in l)c.push(this.parser.getDependency("accessor",l[f]).then(p=>(h[f]=p,h[f])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(f=>{const p=f.pop(),g=p.isGroup?p.children:[p],_=f[0].count,M=[];for(const v of g){const T=new ht,b=new W,E=new Si,L=new W(1,1,1),R=new i0(v.geometry,v.material,_);for(let N=0;N<_;N++)h.TRANSLATION&&b.fromBufferAttribute(h.TRANSLATION,N),h.ROTATION&&E.fromBufferAttribute(h.ROTATION,N),h.SCALE&&L.fromBufferAttribute(h.SCALE,N),R.setMatrixAt(N,T.compose(b,E,L));for(const N in h)if(N==="_COLOR_0"){const G=h[N];R.instanceColor=new ko(G.array,G.itemSize,G.normalized)}else N!=="TRANSLATION"&&N!=="ROTATION"&&N!=="SCALE"&&v.geometry.setAttribute(N,h[N]);zt.prototype.copy.call(R,v),this.parser.assignFinalMaterial(R),M.push(R)}return p.isGroup?(p.clear(),p.add(...M),p):M[0]}))}}const Ph="glTF",ns=12,Nu={JSON:1313821514,BIN:5130562};class ry{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ns),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ph)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ns,a=new DataView(e,ns);let l=0;for(;l<i;){const c=a.getUint32(l,!0);l+=4;const h=a.getUint32(l,!0);if(l+=4,h===Nu.JSON){const f=new Uint8Array(e,ns+l,c);this.content=n.decode(f)}else if(h===Nu.BIN){const f=ns+l;this.body=e.slice(f,f+c)}l+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,a=e.extensions[this.name].bufferView,l=e.extensions[this.name].attributes,c={},h={},f={};for(const p in l){const g=Xo[p]||p.toLowerCase();c[g]=l[p]}for(const p in e.attributes){const g=Xo[p]||p.toLowerCase();if(l[p]!==void 0){const _=n.accessors[e.attributes[p]],M=xr[_.componentType];f[g]=M.name,h[g]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(p){return new Promise(function(g,_){i.decodeDracoFile(p,function(M){for(const v in M.attributes){const T=M.attributes[v],b=h[v];b!==void 0&&(T.normalized=b)}g(M)},c,f,Jt,_)})})}}class ay{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class oy{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class Ih extends hs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=e*i*3+i;for(let l=0;l!==i;l++)t[l]=n[a+l];return t}interpolate_(e,t,n,i){const a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,h=c*2,f=c*3,p=i-t,g=(n-t)/p,_=g*g,M=_*g,v=e*f,T=v-f,b=-2*M+3*_,E=M-_,L=1-b,R=E-_+g;for(let N=0;N!==c;N++){const G=l[T+N+c],B=l[T+N+h]*p,z=l[v+N+c],Q=l[v+N]*p;a[N]=L*G+R*B+b*z+E*Q}return a}}const ly=new Si;class cy extends Ih{interpolate_(e,t,n,i){const a=super.interpolate_(e,t,n,i);return ly.fromArray(a).normalize().toArray(a),a}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fu={9728:Zt,9729:dn,9984:Oo,9985:ku,9986:ha,9987:Gi},Ou={33071:Rn,33648:ma,10497:br},Lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uy={CUBICSPLINE:void 0,LINEAR:Ar,STEP:ls},Po={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ol({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),r.DefaultMaterial}function Pi(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fy(r,e,t){let n=!1,i=!1,a=!1;for(let f=0,p=e.length;f<p;f++){const g=e[f];if(g.POSITION!==void 0&&(n=!0),g.NORMAL!==void 0&&(i=!0),g.COLOR_0!==void 0&&(a=!0),n&&i&&a)break}if(!n&&!i&&!a)return Promise.resolve(r);const l=[],c=[],h=[];for(let f=0,p=e.length;f<p;f++){const g=e[f];if(n){const _=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):r.attributes.position;l.push(_)}if(i){const _=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):r.attributes.normal;c.push(_)}if(a){const _=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):r.attributes.color;h.push(_)}}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const p=f[0],g=f[1],_=f[2];return n&&(r.morphAttributes.position=p),i&&(r.morphAttributes.normal=g),a&&(r.morphAttributes.color=_),r.morphTargetsRelative=!0,r})}function dy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function py(r){let e;const t=r.extensions&&r.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Io(t.attributes):e=r.indices+":"+Io(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Io(r.targets[n]);return e}function Io(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function jo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function my(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const gy=new ht;class _y{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,a=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,a=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&a<98?this.textureLoader=new b0(this.options.manager):this.textureLoader=new L0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(l){const c={scene:l[0][i.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:i.asset,parser:n,userData:{}};return Pi(a,c,i),vi(c,i),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){e(c)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,a=t.length;i<a;i++){const l=t[i].joints;for(let c=0,h=l.length;c<h;c++)e[l[c]].isBone=!0}for(let i=0,a=e.length;i<a;i++){const l=e[i];l.mesh!==void 0&&(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0&&(n[l.mesh].isSkinnedMesh=!0)),l.camera!==void 0&&this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),a=(l,c)=>{const h=this.associations.get(l);h!=null&&this.associations.set(c,h);for(const[f,p]of l.children.entries())a(p,c.children[f])};return a(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const a=e(t[i]);a&&n.push(a)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(a,l){return n.getDependency(e,l)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(a,l){n.load(as.resolveURL(t.uri,i.path),a,void 0,function(){l(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const l=Lo[i.type],c=xr[i.componentType],h=i.normalized===!0,f=new c(i.count*l);return Promise.resolve(new ln(f,l,h))}const a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(l){const c=l[0],h=Lo[i.type],f=xr[i.componentType],p=f.BYTES_PER_ELEMENT,g=p*h,_=i.byteOffset||0,M=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0;let T,b;if(M&&M!==g){const E=Math.floor(_/M),L="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+E+":"+i.count;let R=t.cache.get(L);R||(T=new f(c,E*M,i.count*M/p),R=new xh(T,M/p),t.cache.add(L,R)),b=new tl(R,h,_%M/p,v)}else c===null?T=new f(i.count*h):T=new f(c,_,i.count*h),b=new ln(T,h,v);if(i.sparse!==void 0){const E=Lo.SCALAR,L=xr[i.sparse.indices.componentType],R=i.sparse.indices.byteOffset||0,N=i.sparse.values.byteOffset||0,G=new L(l[1],R,i.sparse.count*E),B=new f(l[2],N,i.sparse.count*h);c!==null&&(b=new ln(b.array.slice(),b.itemSize,b.normalized));for(let z=0,Q=G.length;z<Q;z++){const C=G[z];if(b.setX(C,B[z*h]),h>=2&&b.setY(C,B[z*h+1]),h>=3&&b.setZ(C,B[z*h+2]),h>=4&&b.setW(C,B[z*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return b})}loadTexture(e){const t=this.json,n=this.options,a=t.textures[e].source,l=t.images[a];let c=this.textureLoader;if(l.uri){const h=n.manager.getHandler(l.uri);h!==null&&(c=h)}return this.loadTextureImage(e,a,c)}loadTextureImage(e,t,n){const i=this,a=this.json,l=a.textures[e],c=a.images[t],h=(c.uri||c.bufferView)+":"+l.sampler;if(this.textureCache[h])return this.textureCache[h];const f=this.loadImageSource(t,n).then(function(p){p.flipY=!1,p.name=l.name||c.name||"",p.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(p.name=c.uri);const _=(a.samplers||{})[l.sampler]||{};return p.magFilter=Fu[_.magFilter]||dn,p.minFilter=Fu[_.minFilter]||Gi,p.wrapS=Ou[_.wrapS]||br,p.wrapT=Ou[_.wrapT]||br,i.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(e,t){const n=this,i=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const l=i.images[e],c=self.URL||self.webkitURL;let h=l.uri||"",f=!1;if(l.bufferView!==void 0)h=n.getDependency("bufferView",l.bufferView).then(function(g){f=!0;const _=new Blob([g],{type:l.mimeType});return h=c.createObjectURL(_),h});else if(l.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(h).then(function(g){return new Promise(function(_,M){let v=_;t.isImageBitmapLoader===!0&&(v=function(T){const b=new en(T);b.needsUpdate=!0,_(b)}),t.load(as.resolveURL(g,a.path),v,void 0,M)})}).then(function(g){return f===!0&&c.revokeObjectURL(h),g.userData.mimeType=l.mimeType||my(l.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),g});return this.sourceCache[e]=p,p}assignTexture(e,t,n,i){const a=this;return this.getDependency("texture",n.index).then(function(l){if(!l)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(l=l.clone(),l.channel=n.texCoord),a.extensions[gt.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const h=a.associations.get(l);l=a.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(l,c),a.associations.set(l,h)}}return i!==void 0&&(l.colorSpace=i),e[t]=l,l})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,l=t.attributes.normal===void 0;if(e.isPoints){const c="PointsMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new bh,Wn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(e.isLine){const c="LineBasicMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Eh,Wn.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(i||a||l){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),a&&(c+="vertex-colors:"),l&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),a&&(h.vertexColors=!0),l&&(h.flatShading=!0),i&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return ol}loadMaterial(e){const t=this,n=this.json,i=this.extensions,a=n.materials[e];let l;const c={},h=a.extensions||{},f=[];if(h[gt.KHR_MATERIALS_UNLIT]){const g=i[gt.KHR_MATERIALS_UNLIT];l=g.getMaterialType(),f.push(g.extendParams(c,a,t))}else{const g=a.pbrMetallicRoughness||{};if(c.color=new ot(1,1,1),c.opacity=1,Array.isArray(g.baseColorFactor)){const _=g.baseColorFactor;c.color.setRGB(_[0],_[1],_[2],Jt),c.opacity=_[3]}g.baseColorTexture!==void 0&&f.push(t.assignTexture(c,"map",g.baseColorTexture,Gt)),c.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,c.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(c,"metalnessMap",g.metallicRoughnessTexture)),f.push(t.assignTexture(c,"roughnessMap",g.metallicRoughnessTexture))),l=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,c)})))}a.doubleSided===!0&&(c.side=Hn);const p=a.alphaMode||Po.OPAQUE;if(p===Po.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,p===Po.MASK&&(c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&l!==Fi&&(f.push(t.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new ct(1,1),a.normalTexture.scale!==void 0)){const g=a.normalTexture.scale;c.normalScale.set(g,g)}if(a.occlusionTexture!==void 0&&l!==Fi&&(f.push(t.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&l!==Fi){const g=a.emissiveFactor;c.emissive=new ot().setRGB(g[0],g[1],g[2],Jt)}return a.emissiveTexture!==void 0&&l!==Fi&&f.push(t.assignTexture(c,"emissiveMap",a.emissiveTexture,Gt)),Promise.all(f).then(function(){const g=new l(c);return a.name&&(g.name=a.name),vi(g,a),t.associations.set(g,{materials:e}),a.extensions&&Pi(i,g,a),g})}createUniqueName(e){const t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function a(c){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(h){return Bu(h,c,t)})}const l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c],p=py(f),g=i[p];if(g)l.push(g.promise);else{let _;f.extensions&&f.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?_=a(f):_=Bu(new cn,f,t),i[p]={primitive:f,promise:_},l.push(_)}}return Promise.all(l)}loadMesh(e){const t=this,n=this.json,i=this.extensions,a=n.meshes[e],l=a.primitives,c=[];for(let h=0,f=l.length;h<f;h++){const p=l[h].material===void 0?hy(this.cache):this.getDependency("material",l[h].material);c.push(p)}return c.push(t.loadGeometries(l)),Promise.all(c).then(function(h){const f=h.slice(0,h.length-1),p=h[h.length-1],g=[];for(let M=0,v=p.length;M<v;M++){const T=p[M],b=l[M];let E;const L=f[M];if(b.mode===wn.TRIANGLES||b.mode===wn.TRIANGLE_STRIP||b.mode===wn.TRIANGLE_FAN||b.mode===void 0)E=a.isSkinnedMesh===!0?new Qv(T,L):new Pn(T,L),E.isSkinnedMesh===!0&&E.normalizeSkinWeights(),b.mode===wn.TRIANGLE_STRIP?E.geometry=Uu(E.geometry,Zu):b.mode===wn.TRIANGLE_FAN&&(E.geometry=Uu(E.geometry,Bo));else if(b.mode===wn.LINES)E=new r0(T,L);else if(b.mode===wn.LINE_STRIP)E=new il(T,L);else if(b.mode===wn.LINE_LOOP)E=new s0(T,L);else if(b.mode===wn.POINTS)E=new a0(T,L);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(E.geometry.morphAttributes).length>0&&dy(E,a),E.name=t.createUniqueName(a.name||"mesh_"+e),vi(E,a),b.extensions&&Pi(i,E,b),t.assignFinalMaterial(E),g.push(E)}for(let M=0,v=g.length;M<v;M++)t.associations.set(g[M],{meshes:e,primitives:M});if(g.length===1)return a.extensions&&Pi(i,g[0],a),g[0];const _=new Oi;a.extensions&&Pi(i,_,a),t.associations.set(_,{meshes:e});for(let M=0,v=g.length;M<v;M++)_.add(g[M]);return _})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Wd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,a=t.joints.length;i<a;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const a=i.pop(),l=i,c=[],h=[];for(let f=0,p=l.length;f<p;f++){const g=l[f];if(g){c.push(g);const _=new ht;a!==null&&_.fromArray(a.array,f*16),h.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new nl(c,h)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],a=i.name?i.name:"animation_"+e,l=[],c=[],h=[],f=[],p=[];for(let g=0,_=i.channels.length;g<_;g++){const M=i.channels[g],v=i.samplers[M.sampler],T=M.target,b=T.node,E=i.parameters!==void 0?i.parameters[v.input]:v.input,L=i.parameters!==void 0?i.parameters[v.output]:v.output;T.node!==void 0&&(l.push(this.getDependency("node",b)),c.push(this.getDependency("accessor",E)),h.push(this.getDependency("accessor",L)),f.push(v),p.push(T))}return Promise.all([Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(f),Promise.all(p)]).then(function(g){const _=g[0],M=g[1],v=g[2],T=g[3],b=g[4],E=[];for(let L=0,R=_.length;L<R;L++){const N=_[L],G=M[L],B=v[L],z=T[L],Q=b[L];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();const C=n._createAnimationTracks(N,G,B,z,Q);if(C)for(let P=0;P<C.length;P++)E.push(C[P])}return new g0(a,void 0,E)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(a){const l=n._getNodeRef(n.meshCache,i.mesh,a);return i.weights!==void 0&&l.traverse(function(c){if(c.isMesh)for(let h=0,f=i.weights.length;h<f;h++)c.morphTargetInfluences[h]=i.weights[h]}),l})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],a=n._loadNodeShallow(e),l=[],c=i.children||[];for(let f=0,p=c.length;f<p;f++)l.push(n.getDependency("node",c[f]));const h=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([a,Promise.all(l),h]).then(function(f){const p=f[0],g=f[1],_=f[2];_!==null&&p.traverse(function(M){M.isSkinnedMesh&&M.bind(_,gy)});for(let M=0,v=g.length;M<v;M++)p.add(g[M]);return p})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],l=a.name?i.createUniqueName(a.name):"",c=[],h=i._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return h&&c.push(h),a.camera!==void 0&&c.push(i.getDependency("camera",a.camera).then(function(f){return i._getNodeRef(i.cameraCache,a.camera,f)})),i._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){c.push(f)}),this.nodeCache[e]=Promise.all(c).then(function(f){let p;if(a.isBone===!0?p=new Mh:f.length>1?p=new Oi:f.length===1?p=f[0]:p=new zt,p!==f[0])for(let g=0,_=f.length;g<_;g++)p.add(f[g]);if(a.name&&(p.userData.name=a.name,p.name=l),vi(p,a),a.extensions&&Pi(n,p,a),a.matrix!==void 0){const g=new ht;g.fromArray(a.matrix),p.applyMatrix4(g)}else a.translation!==void 0&&p.position.fromArray(a.translation),a.rotation!==void 0&&p.quaternion.fromArray(a.rotation),a.scale!==void 0&&p.scale.fromArray(a.scale);return i.associations.has(p)||i.associations.set(p,{}),i.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,a=new Oi;n.name&&(a.name=i.createUniqueName(n.name)),vi(a,n),n.extensions&&Pi(t,a,n);const l=n.nodes||[],c=[];for(let h=0,f=l.length;h<f;h++)c.push(i.getDependency("node",l[h]));return Promise.all(c).then(function(h){for(let p=0,g=h.length;p<g;p++)a.add(h[p]);const f=p=>{const g=new Map;for(const[_,M]of i.associations)(_ instanceof Wn||_ instanceof en)&&g.set(_,M);return p.traverse(_=>{const M=i.associations.get(_);M!=null&&g.set(_,M)}),g};return i.associations=f(a),a})}_createAnimationTracks(e,t,n,i,a){const l=[],c=e.name?e.name:e.uuid,h=[];_i[a.path]===_i.weights?e.traverse(function(_){_.morphTargetInfluences&&h.push(_.name?_.name:_.uuid)}):h.push(c);let f;switch(_i[a.path]){case _i.weights:f=Rr;break;case _i.rotation:f=Wi;break;case _i.position:case _i.scale:f=Cr;break;default:n.itemSize===1?f=Rr:f=Cr;break}const p=i.interpolation!==void 0?uy[i.interpolation]:Ar,g=this._getArrayFromAccessor(n);for(let _=0,M=h.length;_<M;_++){const v=new f(h[_]+"."+_i[a.path],t.array,g,p);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),l.push(v)}return l}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=jo(t.constructor),i=new Float32Array(t.length);for(let a=0,l=t.length;a<l;a++)i[a]=t[a]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Wi?cy:Ih;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function vy(r,e,t){const n=e.attributes,i=new ci;if(n.POSITION!==void 0){const c=t.json.accessors[n.POSITION],h=c.min,f=c.max;if(h!==void 0&&f!==void 0){if(i.set(new W(h[0],h[1],h[2]),new W(f[0],f[1],f[2])),c.normalized){const p=jo(xr[c.componentType]);i.min.multiplyScalar(p),i.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const c=new W,h=new W;for(let f=0,p=a.length;f<p;f++){const g=a[f];if(g.POSITION!==void 0){const _=t.json.accessors[g.POSITION],M=_.min,v=_.max;if(M!==void 0&&v!==void 0){if(h.setX(Math.max(Math.abs(M[0]),Math.abs(v[0]))),h.setY(Math.max(Math.abs(M[1]),Math.abs(v[1]))),h.setZ(Math.max(Math.abs(M[2]),Math.abs(v[2]))),_.normalized){const T=jo(xr[_.componentType]);h.multiplyScalar(T)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}r.boundingBox=i;const l=new Xn;i.getCenter(l.center),l.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=l}function Bu(r,e,t){const n=e.attributes,i=[];function a(l,c){return t.getDependency("accessor",l).then(function(h){r.setAttribute(c,h)})}for(const l in n){const c=Xo[l]||l.toLowerCase();c in r.attributes||i.push(a(n[l],c))}if(e.indices!==void 0&&!r.index){const l=t.getDependency("accessor",e.indices).then(function(c){r.setIndex(c)});i.push(l)}return Et.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Et.workingColorSpace}" not supported.`),vi(r,e),vy(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?fy(r,e.targets,t):r})}const yy="/gridrunner/assets/rive-Pdlxnjwo.wasm";var da={exports:{}},xy=da.exports,zu;function My(){return zu||(zu=1,(function(r,e){(function(n,i){r.exports=i()})(xy,()=>(()=>{var t=[,((l,c,h)=>{h.r(c),h.d(c,{default:()=>p});var f=(()=>{var g=typeof document<"u"?document.currentScript?.src:void 0;return(function(_={}){var M,v=_,T,b,E=new Promise((s,o)=>{T=s,b=o}),L=typeof window=="object",R=typeof importScripts=="function";function N(){function s(F){const O=m;u=o=0,m=new Map,O.forEach(Y=>{try{Y(F)}catch(ee){console.error(ee)}}),this.jb(),x&&x.Ib()}let o=0,u=0,m=new Map,x=null,A=null;this.requestAnimationFrame=function(F){o||=requestAnimationFrame(s.bind(this));const O=++u;return m.set(O,F),O},this.cancelAnimationFrame=function(F){m.delete(F),o&&m.size==0&&(cancelAnimationFrame(o),o=0)},this.Gb=function(F){A&&(document.body.remove(A),A=null),F||(A=document.createElement("div"),A.style.backgroundColor="black",A.style.position="fixed",A.style.right=0,A.style.top=0,A.style.color="white",A.style.padding="4px",A.innerHTML="RIVE FPS",F=function(O){A.innerHTML="RIVE FPS "+O.toFixed(1)},document.body.appendChild(A)),x=new function(){let O=0,Y=0;this.Ib=function(){var ee=performance.now();Y?(++O,ee-=Y,1e3<ee&&(F(1e3*O/ee),O=Y=0)):(Y=ee,O=0)}}},this.jb=function(){}}function G(){console.assert(!0);const s=new Map;let o=-1/0;this.push=function(u){return u=u+255>>8,s.has(u)&&clearTimeout(s.get(u)),s.set(u,setTimeout(function(){s.delete(u),s.length==0?o=-1/0:u==o&&(o=Math.max(...s.keys()),console.assert(o<u))},1e3)),o=Math.max(u,o),o<<8}}const B=v.onRuntimeInitialized;v.onRuntimeInitialized=function(){B&&B();let s=v.decodeAudio;v.decodeAudio=function(x,A){x=s(x),A(x)};let o=v.decodeFont;v.decodeFont=function(x,A){x=o(x),A(x)};const u=v.FileAssetLoader;v.ptrToAsset=x=>{let A=v.ptrToFileAsset(x);return A.isImage?v.ptrToImageAsset(x):A.isFont?v.ptrToFontAsset(x):A.isAudio?v.ptrToAudioAsset(x):A},v.CustomFileAssetLoader=u.extend("CustomFileAssetLoader",{__construct:function({loadContents:x}){this.__parent.__construct.call(this),this.yb=x},loadContents:function(x,A){return x=v.ptrToAsset(x),this.yb(x,A)}}),v.CDNFileAssetLoader=u.extend("CDNFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this)},loadContents:function(x){let A=v.ptrToAsset(x);return x=A.cdnUuid,x===""?!1:((function(F,O){var Y=new XMLHttpRequest;Y.responseType="arraybuffer",Y.onreadystatechange=function(){Y.readyState==4&&Y.status==200&&O(Y)},Y.open("GET",F,!0),Y.send(null)})(A.cdnBaseUrl+"/"+x,F=>{A.decode(new Uint8Array(F.response))}),!0)}}),v.FallbackFileAssetLoader=u.extend("FallbackFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this),this.eb=[]},addLoader:function(x){this.eb.push(x)},loadContents:function(x,A){for(let F of this.eb)if(F.loadContents(x,A))return!0;return!1}});let m=v.computeAlignment;v.computeAlignment=function(x,A,F,O,Y=1){return m.call(this,x,A,F,O,Y)}};const z=v.onRuntimeInitialized;v.onRuntimeInitialized=function(){function s(xe){this.G=xe,this.vb=xe.getContext("2d"),this.Ab=x,this.R=[],this.ia=0,this.clear=function(){console.assert(this.ia==0),this.R=[],A.delete(this)},this.save=function(){++this.ia,this.R.push(x.save.bind(x))},this.restore=function(){0<this.ia&&(this.R.push(x.restore.bind(x)),--this.ia)},this.transform=function(Te){this.R.push(x.transform.bind(x,Te))},this.align=function(Te,nt,ft,mt,Ft=1){this.R.push(x.align.bind(x,Te,nt,ft,mt,Ft))},this.flush=function(){console.assert(this.ia==0),A.add(this),m&&u()}}function o(xe){var Te={alpha:1,depth:0,stencil:8,antialias:0,premultipliedAlpha:1,preserveDrawingBuffer:0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:0,enableExtensionsByDefault:1,explicitSwapControl:0,renderViaOffscreenBackBuffer:0},nt=xe.getContext("webgl2",Te);nt||=xe.getContext("webgl",Te);var ft=nt,mt=jr(Oa),Ft={handle:mt,attributes:Te,version:Te.zc,Sa:ft};return ft.canvas&&(ft.canvas.ic=Ft),Oa[mt]=Ft,(typeof Te.Fb>"u"||Te.Fb)&&uf(Ft),za(mt),Te=F(xe.width,xe.height),Te.xb=mt,Te.G=xe,Te.Ua=xe.width,Te.Ta=xe.height,Te.wb=nt,Te}function u(){if(x){var xe=x.zb,Te=0,nt=0,ft=0,mt=Array(A.size),Ft=0;for(var Ot of A)Ot.ca=Math.min(Ot.G.width,xe),Ot.ba=Math.min(Ot.G.height,xe),Ot.Ha=Ot.ba*Ot.ca,Te=Math.max(Te,Ot.ca),nt=Math.max(nt,Ot.ba),ft+=Ot.Ha,mt[Ft++]=Ot;if(A.clear(),!(0>=ft)){for(Te=1<<(0>=Te?0:32-Math.clz32(Te-1)),nt=1<<(0>=nt?0:32-Math.clz32(nt-1));nt*Te<ft;)Te<=nt?Te*=2:nt*=2;for(Te=Math.min(Te,xe),Te=Math.min(nt,xe),mt.sort((Jn,Wa)=>Wa.Ha-Jn.Ha),ft=new v.DynamicRectanizer(xe),Ot=0;Ot<mt.length;){for(ft.reset(Te,nt),Ft=Ot;Ft<mt.length;++Ft){var Bt=mt[Ft],Dt=ft.addRect(Bt.ca,Bt.ba);if(0>Dt){console.assert(Ft>Ot);break}Bt.oa=Dt&65535,Bt.pa=Dt>>16}for(Bt=Y.push(ft.drawWidth()),Dt=ee.push(ft.drawHeight()),console.assert(Bt>=ft.drawWidth()),console.assert(Dt>=ft.drawHeight()),console.assert(Bt<=xe),console.assert(Dt<=xe),x.G.width!=Bt&&(x.G.width=Bt),x.G.height!=Dt&&(x.G.height=Dt),x.clear(),Bt=Ot;Bt<Ft;++Bt){Dt=mt[Bt],x.saveClipRect(Dt.oa,Dt.pa,Dt.oa+Dt.ca,Dt.pa+Dt.ba);let Jn=new v.Mat2D;Jn.xx=Dt.ca/Dt.G.width,Jn.yy=Dt.ba/Dt.G.height,Jn.xy=Jn.yx=0,Jn.tx=Dt.oa,Jn.ty=Dt.pa,x.transform(Jn);for(const Wa of Dt.R)Wa();x.restoreClipRect(),Dt.R=[]}for(x.flush();Ot<Ft;++Ot)Bt=mt[Ot],Dt=Bt.vb,Dt.globalCompositeOperation="copy",Dt.drawImage(x.G,Bt.oa,Bt.pa,Bt.ca,Bt.ba,0,0,Bt.G.width,Bt.G.height);Ot=Ft}}}}z&&z();const m=navigator.userAgent.match(/firefox|fxios/i);let x=null;const A=new Set,F=v.makeRenderer;v.makeRenderer=function(xe,Te){return Te?(x||(x=o(document.createElement("canvas")),Te=x.wb,x.zb=Math.min(Te.getParameter(Te.MAX_RENDERBUFFER_SIZE),Te.getParameter(Te.MAX_TEXTURE_SIZE))),new s(xe)):o(xe)};const O=v.Artboard.prototype.draw;v.Artboard.prototype.draw=function(xe){xe.R?xe.R.push(O.bind(this,xe.Ab)):O.call(this,xe)};const Y=new G,ee=new G,ve=new N;v.requestAnimationFrame=ve.requestAnimationFrame.bind(ve),v.cancelAnimationFrame=ve.cancelAnimationFrame.bind(ve),v.enableFPSCounter=ve.Gb.bind(ve),ve.jb=u,v.resolveAnimationFrame=u;let Ue=v.load;v.load=function(xe,Te,nt=!0){const ft=new v.FallbackFileAssetLoader;return Te!==void 0&&ft.addLoader(Te),nt&&(Te=new v.CDNFileAssetLoader,ft.addLoader(Te)),Promise.resolve(Ue(xe,ft))};const Ye=v.WebGLRenderer.prototype.clear;v.WebGLRenderer.prototype.clear=function(){za(this.xb);const xe=this.G;(this.Ua!=xe.width||this.Ta!=xe.height)&&(this.resize(xe.width,xe.height),this.Ua=xe.width,this.Ta=xe.height),Ye.call(this)},v.decodeImage=function(xe,Te){xe=v.decodeImageSkia(xe),Te(xe)};let se=v.Renderer.prototype.align;v.Renderer.prototype.align=function(xe,Te,nt,ft,mt=1){se.call(this,xe,Te,nt,ft,mt)}};var Q=Object.assign({},v),C="./this.program",P="",q,ae;(L||R)&&(R?P=self.location.href:typeof document<"u"&&document.currentScript&&(P=document.currentScript.src),g&&(P=g),P.startsWith("blob:")?P="":P=P.substr(0,P.replace(/[?#].*/,"").lastIndexOf("/")+1),R&&(ae=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),q=(s,o,u)=>{if(et(s)){var m=new XMLHttpRequest;m.open("GET",s,!0),m.responseType="arraybuffer",m.onload=()=>{m.status==200||m.status==0&&m.response?o(m.response):u()},m.onerror=u,m.send(null)}else fetch(s,{credentials:"same-origin"}).then(x=>x.ok?x.arrayBuffer():Promise.reject(Error(x.status+" : "+x.url))).then(o,u)});var we=v.print||console.log.bind(console),V=v.printErr||console.error.bind(console);Object.assign(v,Q),Q=null,v.thisProgram&&(C=v.thisProgram);var te;v.wasmBinary&&(te=v.wasmBinary);var ce,me=!1,fe,J,pe,Ee,K,Z,ie,Ce;function We(){var s=ce.buffer;v.HEAP8=fe=new Int8Array(s),v.HEAP16=pe=new Int16Array(s),v.HEAPU8=J=new Uint8Array(s),v.HEAPU16=Ee=new Uint16Array(s),v.HEAP32=K=new Int32Array(s),v.HEAPU32=Z=new Uint32Array(s),v.HEAPF32=ie=new Float32Array(s),v.HEAPF64=Ce=new Float64Array(s)}var Be=[],Qe=[],ze=[];function Xe(){var s=v.preRun.shift();Be.unshift(s)}var Ze=0,ne=null;function Pt(s){throw v.onAbort?.(s),s="Aborted("+s+")",V(s),me=!0,s=new WebAssembly.RuntimeError(s+". Build with -sASSERTIONS for more info."),b(s),s}var Ke=s=>s.startsWith("data:application/octet-stream;base64,"),et=s=>s.startsWith("file://"),Oe;function yt(s){if(s==Oe&&te)return new Uint8Array(te);if(ae)return ae(s);throw"both async and sync fetching of the wasm failed"}function He(s){return te?Promise.resolve().then(()=>yt(s)):new Promise((o,u)=>{q(s,m=>o(new Uint8Array(m)),()=>{try{o(yt(s))}catch(m){u(m)}})})}function D(s,o,u){return He(s).then(m=>WebAssembly.instantiate(m,o)).then(u,m=>{V(`failed to asynchronously prepare wasm: ${m}`),Pt(m)})}function I(s,o){var u=Oe;return te||typeof WebAssembly.instantiateStreaming!="function"||Ke(u)||et(u)||typeof fetch!="function"?D(u,s,o):fetch(u,{credentials:"same-origin"}).then(m=>WebAssembly.instantiateStreaming(m,s).then(o,function(x){return V(`wasm streaming compile failed: ${x}`),V("falling back to ArrayBuffer instantiation"),D(u,s,o)}))}var re,ge,be={739746:(s,o,u,m,x)=>{if(typeof window>"u"||(window.AudioContext||window.webkitAudioContext)===void 0)return 0;if(typeof window.h>"u"){window.h={Ca:0},window.h.H={},window.h.H.Aa=s,window.h.H.capture=o,window.h.H.Ja=u,window.h.ga={},window.h.ga.stopped=m,window.h.ga.qb=x;let A=window.h;A.C=[],A.fc=function(F){for(var O=0;O<A.C.length;++O)if(A.C[O]==null)return A.C[O]=F,O;return A.C.push(F),A.C.length-1},A.ub=function(F){for(A.C[F]=null;0<A.C.length&&A.C[A.C.length-1]==null;)A.C.pop()},A.Gc=function(F){for(var O=0;O<A.C.length;++O)if(A.C[O]==F)return A.ub(O)},A.ra=function(F){return A.C[F]},A.Ra=["touchend","click"],A.unlock=function(){for(var F=0;F<A.C.length;++F){var O=A.C[F];O!=null&&O.J!=null&&O.state===A.ga.qb&&O.J.resume().then(()=>{zl(O.kb)},Y=>{console.error("Failed to resume audiocontext",Y)})}A.Ra.map(function(Y){document.removeEventListener(Y,A.unlock,!0)})},A.Ra.map(function(F){document.addEventListener(F,A.unlock,!0)})}return window.h.Ca+=1,1},741924:()=>{typeof window.h<"u"&&(window.h.Ra.map(function(s){document.removeEventListener(s,window.h.unlock,!0)}),--window.h.Ca,window.h.Ca===0&&delete window.h)},742228:()=>navigator.mediaDevices!==void 0&&navigator.mediaDevices.getUserMedia!==void 0,742332:()=>{try{var s=new(window.AudioContext||window.webkitAudioContext),o=s.sampleRate;return s.close(),o}catch{return 0}},742503:(s,o,u,m,x,A)=>{if(typeof window.h>"u")return-1;var F={},O={};return s==window.h.H.Aa&&u!=0&&(O.sampleRate=u),F.J=new(window.AudioContext||window.webkitAudioContext)(O),F.J.suspend(),F.state=window.h.ga.stopped,u=0,s!=window.h.H.Aa&&(u=o),F.W=F.J.createScriptProcessor(m,u,o),F.W.onaudioprocess=function(Y){if((F.sa==null||F.sa.length==0)&&(F.sa=new Float32Array(ie.buffer,x,m*o)),s==window.h.H.capture||s==window.h.H.Ja){for(var ee=0;ee<o;ee+=1)for(var ve=Y.inputBuffer.getChannelData(ee),Ue=F.sa,Ye=0;Ye<m;Ye+=1)Ue[Ye*o+ee]=ve[Ye];Vl(A,m,x)}if(s==window.h.H.Aa||s==window.h.H.Ja)for(Gl(A,m,x),ee=0;ee<Y.outputBuffer.numberOfChannels;++ee)for(ve=Y.outputBuffer.getChannelData(ee),Ue=F.sa,Ye=0;Ye<m;Ye+=1)ve[Ye]=Ue[Ye*o+ee];else for(ee=0;ee<Y.outputBuffer.numberOfChannels;++ee)Y.outputBuffer.getChannelData(ee).fill(0)},s!=window.h.H.capture&&s!=window.h.H.Ja||navigator.mediaDevices.getUserMedia({audio:!0,video:!1}).then(function(Y){F.Da=F.J.createMediaStreamSource(Y),F.Da.connect(F.W),F.W.connect(F.J.destination)}).catch(function(Y){console.log("Failed to get user media: "+Y)}),s==window.h.H.Aa&&F.W.connect(F.J.destination),F.kb=A,window.h.fc(F)},745380:s=>window.h.ra(s).J.sampleRate,745453:s=>{s=window.h.ra(s),s.W!==void 0&&(s.W.onaudioprocess=function(){},s.W.disconnect(),s.W=void 0),s.Da!==void 0&&(s.Da.disconnect(),s.Da=void 0),s.J.close(),s.J=void 0,s.kb=void 0},745853:s=>{window.h.ub(s)},745903:s=>{s=window.h.ra(s),s.J.resume(),s.state=window.h.ga.qb},746042:s=>{s=window.h.ra(s),s.J.suspend(),s.state=window.h.ga.stopped}},Se=s=>{for(;0<s.length;)s.shift()(v)};function Ne(){var s=K[+_n>>2];return _n+=4,s}var Ie=(s,o)=>{for(var u=0,m=s.length-1;0<=m;m--){var x=s[m];x==="."?s.splice(m,1):x===".."?(s.splice(m,1),u++):u&&(s.splice(m,1),u--)}if(o)for(;u;u--)s.unshift("..");return s},S=s=>{var o=s.charAt(0)==="/",u=s.substr(-1)==="/";return(s=Ie(s.split("/").filter(m=>!!m),!o).join("/"))||o||(s="."),s&&u&&(s+="/"),(o?"/":"")+s},d=s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(s).slice(1);return s=o[0],o=o[1],!s&&!o?".":(o&&=o.substr(0,o.length-1),s+o)},y=s=>{if(s==="/")return"/";s=S(s),s=s.replace(/\/$/,"");var o=s.lastIndexOf("/");return o===-1?s:s.substr(o+1)},w=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return s=>crypto.getRandomValues(s);Pt("initRandomDevice")},k=s=>(k=w())(s),X=(...s)=>{for(var o="",u=!1,m=s.length-1;-1<=m&&!u;m--){if(u=0<=m?s[m]:"/",typeof u!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!u)return"";o=u+"/"+o,u=u.charAt(0)==="/"}return o=Ie(o.split("/").filter(x=>!!x),!u).join("/"),(u?"/":"")+o||"."},le=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,de=(s,o,u)=>{var m=o+u;for(u=o;s[u]&&!(u>=m);)++u;if(16<u-o&&s.buffer&&le)return le.decode(s.subarray(o,u));for(m="";o<u;){var x=s[o++];if(x&128){var A=s[o++]&63;if((x&224)==192)m+=String.fromCharCode((x&31)<<6|A);else{var F=s[o++]&63;x=(x&240)==224?(x&15)<<12|A<<6|F:(x&7)<<18|A<<12|F<<6|s[o++]&63,65536>x?m+=String.fromCharCode(x):(x-=65536,m+=String.fromCharCode(55296|x>>10,56320|x&1023))}}else m+=String.fromCharCode(x)}return m},_e=[],Me=s=>{for(var o=0,u=0;u<s.length;++u){var m=s.charCodeAt(u);127>=m?o++:2047>=m?o+=2:55296<=m&&57343>=m?(o+=4,++u):o+=3}return o},De=(s,o,u,m)=>{if(!(0<m))return 0;var x=u;m=u+m-1;for(var A=0;A<s.length;++A){var F=s.charCodeAt(A);if(55296<=F&&57343>=F){var O=s.charCodeAt(++A);F=65536+((F&1023)<<10)|O&1023}if(127>=F){if(u>=m)break;o[u++]=F}else{if(2047>=F){if(u+1>=m)break;o[u++]=192|F>>6}else{if(65535>=F){if(u+2>=m)break;o[u++]=224|F>>12}else{if(u+3>=m)break;o[u++]=240|F>>18,o[u++]=128|F>>12&63}o[u++]=128|F>>6&63}o[u++]=128|F&63}}return o[u]=0,u-x};function tt(s,o){var u=Array(Me(s)+1);return s=De(s,u,0,u.length),o&&(u.length=s),u}var $e=[];function ye(s,o){$e[s]={input:[],F:[],T:o},qe(s,H)}var H={open(s){var o=$e[s.node.Ba];if(!o)throw new Ve(43);s.s=o,s.seekable=!1},close(s){s.s.T.qa(s.s)},qa(s){s.s.T.qa(s.s)},read(s,o,u,m){if(!s.s||!s.s.T.cb)throw new Ve(60);for(var x=0,A=0;A<m;A++){try{var F=s.s.T.cb(s.s)}catch{throw new Ve(29)}if(F===void 0&&x===0)throw new Ve(6);if(F==null)break;x++,o[u+A]=F}return x&&(s.node.timestamp=Date.now()),x},write(s,o,u,m){if(!s.s||!s.s.T.Ma)throw new Ve(60);try{for(var x=0;x<m;x++)s.s.T.Ma(s.s,o[u+x])}catch{throw new Ve(29)}return m&&(s.node.timestamp=Date.now()),x}},Le={cb(){e:{if(!_e.length){var s=null;if(typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`)),!s){s=null;break e}_e=tt(s,!0)}s=_e.shift()}return s},Ma(s,o){o===null||o===10?(we(de(s.F,0)),s.F=[]):o!=0&&s.F.push(o)},qa(s){s.F&&0<s.F.length&&(we(de(s.F,0)),s.F=[])},Rb(){return{oc:25856,qc:5,nc:191,pc:35387,mc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Sb(){return 0},Tb(){return[24,80]}},Re={Ma(s,o){o===null||o===10?(V(de(s.F,0)),s.F=[]):o!=0&&s.F.push(o)},qa(s){s.F&&0<s.F.length&&(V(de(s.F,0)),s.F=[])}};function ke(s,o){var u=s.l?s.l.length:0;u>=o||(o=Math.max(o,u*(1048576>u?2:1.125)>>>0),u!=0&&(o=Math.max(o,256)),u=s.l,s.l=new Uint8Array(o),0<s.v&&s.l.set(u.subarray(0,s.v),0))}var Ae={M:null,S(){return Ae.createNode(null,"/",16895,0)},createNode(s,o,u,m){if((u&61440)===24576||(u&61440)===4096)throw new Ve(63);return Ae.M||(Ae.M={dir:{node:{V:Ae.j.V,O:Ae.j.O,ja:Ae.j.ja,ya:Ae.j.ya,ob:Ae.j.ob,tb:Ae.j.tb,pb:Ae.j.pb,nb:Ae.j.nb,Ea:Ae.j.Ea},stream:{Z:Ae.m.Z}},file:{node:{V:Ae.j.V,O:Ae.j.O},stream:{Z:Ae.m.Z,read:Ae.m.read,write:Ae.m.write,Va:Ae.m.Va,gb:Ae.m.gb,ib:Ae.m.ib}},link:{node:{V:Ae.j.V,O:Ae.j.O,ka:Ae.j.ka},stream:{}},Wa:{node:{V:Ae.j.V,O:Ae.j.O},stream:Fe}}),u=ps(s,o,u,m),(u.mode&61440)===16384?(u.j=Ae.M.dir.node,u.m=Ae.M.dir.stream,u.l={}):(u.mode&61440)===32768?(u.j=Ae.M.file.node,u.m=Ae.M.file.stream,u.v=0,u.l=null):(u.mode&61440)===40960?(u.j=Ae.M.link.node,u.m=Ae.M.link.stream):(u.mode&61440)===8192&&(u.j=Ae.M.Wa.node,u.m=Ae.M.Wa.stream),u.timestamp=Date.now(),s&&(s.l[o]=u,s.timestamp=u.timestamp),u},vc(s){return s.l?s.l.subarray?s.l.subarray(0,s.v):new Uint8Array(s.l):new Uint8Array(0)},j:{V(s){var o={};return o.tc=(s.mode&61440)===8192?s.id:1,o.xc=s.id,o.mode=s.mode,o.Cc=1,o.uid=0,o.wc=0,o.Ba=s.Ba,(s.mode&61440)===16384?o.size=4096:(s.mode&61440)===32768?o.size=s.v:(s.mode&61440)===40960?o.size=s.link.length:o.size=0,o.kc=new Date(s.timestamp),o.Ac=new Date(s.timestamp),o.rc=new Date(s.timestamp),o.Bb=4096,o.lc=Math.ceil(o.size/o.Bb),o},O(s,o){if(o.mode!==void 0&&(s.mode=o.mode),o.timestamp!==void 0&&(s.timestamp=o.timestamp),o.size!==void 0&&(o=o.size,s.v!=o))if(o==0)s.l=null,s.v=0;else{var u=s.l;s.l=new Uint8Array(o),u&&s.l.set(u.subarray(0,Math.min(o,s.v))),s.v=o}},ja(){throw Nr[44]},ya(s,o,u,m){return Ae.createNode(s,o,u,m)},ob(s,o,u){if((s.mode&61440)===16384){try{var m=ji(o,u)}catch{}if(m)for(var x in m.l)throw new Ve(55)}delete s.parent.l[s.name],s.parent.timestamp=Date.now(),s.name=u,o.l[u]=s,o.timestamp=s.parent.timestamp},tb(s,o){delete s.l[o],s.timestamp=Date.now()},pb(s,o){var u=ji(s,o),m;for(m in u.l)throw new Ve(55);delete s.l[o],s.timestamp=Date.now()},nb(s){var o=[".",".."],u;for(u of Object.keys(s.l))o.push(u);return o},Ea(s,o,u){return s=Ae.createNode(s,o,41471,0),s.link=u,s},ka(s){if((s.mode&61440)!==40960)throw new Ve(28);return s.link}},m:{read(s,o,u,m,x){var A=s.node.l;if(x>=s.node.v)return 0;if(s=Math.min(s.node.v-x,m),8<s&&A.subarray)o.set(A.subarray(x,x+s),u);else for(m=0;m<s;m++)o[u+m]=A[x+m];return s},write(s,o,u,m,x,A){if(o.buffer===fe.buffer&&(A=!1),!m)return 0;if(s=s.node,s.timestamp=Date.now(),o.subarray&&(!s.l||s.l.subarray)){if(A)return s.l=o.subarray(u,u+m),s.v=m;if(s.v===0&&x===0)return s.l=o.slice(u,u+m),s.v=m;if(x+m<=s.v)return s.l.set(o.subarray(u,u+m),x),m}if(ke(s,x+m),s.l.subarray&&o.subarray)s.l.set(o.subarray(u,u+m),x);else for(A=0;A<m;A++)s.l[x+A]=o[u+A];return s.v=Math.max(s.v,x+m),m},Z(s,o,u){if(u===1?o+=s.position:u===2&&(s.node.mode&61440)===32768&&(o+=s.node.v),0>o)throw new Ve(28);return o},Va(s,o,u){ke(s.node,o+u),s.node.v=Math.max(s.node.v,o+u)},gb(s,o,u,m,x){if((s.node.mode&61440)!==32768)throw new Ve(43);if(s=s.node.l,x&2||s.buffer!==fe.buffer){if((0<u||u+o<s.length)&&(s.subarray?s=s.subarray(u,u+o):s=Array.prototype.slice.call(s,u,u+o)),u=!0,o=65536*Math.ceil(o/65536),(x=Hl(65536,o))?(J.fill(0,x,x+o),o=x):o=0,!o)throw new Ve(48);fe.set(s,o)}else u=!1,o=s.byteOffset;return{o,jc:u}},ib(s,o,u,m){return Ae.m.write(s,o,0,m,u,!1),0}}},_t=(s,o)=>{var u=0;return s&&(u|=365),o&&(u|=146),u},pt=null,bt={},xt=[],je=1,Tt=null,gn=!0,Ve=class{constructor(s){this.name="ErrnoError",this.Y=s}},Nr={},Xi=class{constructor(){this.h={},this.node=null}get flags(){return this.h.flags}set flags(s){this.h.flags=s}get position(){return this.h.position}set position(s){this.h.position=s}},ds=class{constructor(s,o,u,m){s||=this,this.parent=s,this.S=s.S,this.za=null,this.id=je++,this.name=o,this.mode=u,this.j={},this.m={},this.Ba=m}get read(){return(this.mode&365)===365}set read(s){s?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)===146}set write(s){s?this.mode|=146:this.mode&=-147}};function Sn(s,o={}){if(s=X(s),!s)return{path:"",node:null};if(o=Object.assign({bb:!0,Oa:0},o),8<o.Oa)throw new Ve(32);s=s.split("/").filter(F=>!!F);for(var u=pt,m="/",x=0;x<s.length;x++){var A=x===s.length-1;if(A&&o.parent)break;if(u=ji(u,s[x]),m=S(m+"/"+s[x]),u.za&&(!A||A&&o.bb)&&(u=u.za.root),!A||o.ab){for(A=0;(u.mode&61440)===40960;)if(u=Vt(m),m=X(d(m),u),u=Sn(m,{Oa:o.Oa+1}).node,40<A++)throw new Ve(32)}}return{path:m,node:u}}function Fr(s){for(var o;;){if(s===s.parent)return s=s.S.hb,o?s[s.length-1]!=="/"?`${s}/${o}`:s+o:s;o=o?`${s.name}/${o}`:s.name,s=s.parent}}function Or(s,o){for(var u=0,m=0;m<o.length;m++)u=(u<<5)-u+o.charCodeAt(m)|0;return(s+u>>>0)%Tt.length}function ji(s,o){var u=(s.mode&61440)===16384?(u=U(s,"x"))?u:s.j.ja?0:2:54;if(u)throw new Ve(u);for(u=Tt[Or(s.id,o)];u;u=u.Vb){var m=u.name;if(u.parent.id===s.id&&m===o)return u}return s.j.ja(s,o)}function ps(s,o,u,m){return s=new ds(s,o,u,m),o=Or(s.parent.id,s.name),s.Vb=Tt[o],Tt[o]=s}function ms(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o}function U(s,o){if(gn)return 0;if(!o.includes("r")||s.mode&292){if(o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73))return 2}else return 2;return 0}function $(s,o){try{return ji(s,o),20}catch{}return U(s,"wx")}function oe(s){if(s=xt[s],!s)throw new Ve(8);return s}function he(s,o=-1){if(s=Object.assign(new Xi,s),o==-1)e:{for(o=0;4096>=o;o++)if(!xt[o])break e;throw new Ve(33)}return s.U=o,xt[o]=s}function ue(s,o=-1){return s=he(s,o),s.m?.uc?.(s),s}var Fe={open(s){s.m=bt[s.node.Ba].m,s.m.open?.(s)},Z(){throw new Ve(70)}};function qe(s,o){bt[s]={m:o}}function Je(s,o){var u=o==="/";if(u&&pt)throw new Ve(10);if(!u&&o){var m=Sn(o,{bb:!1});if(o=m.path,m=m.node,m.za)throw new Ve(10);if((m.mode&61440)!==16384)throw new Ve(54)}o={type:s,Ec:{},hb:o,Ub:[]},s=s.S(o),s.S=o,o.root=s,u?pt=s:m&&(m.za=o,m.S&&m.S.Ub.push(o))}function it(s,o,u){var m=Sn(s,{parent:!0}).node;if(s=y(s),!s||s==="."||s==="..")throw new Ve(28);var x=$(m,s);if(x)throw new Ve(x);if(!m.j.ya)throw new Ve(63);return m.j.ya(m,s,o,u)}function rt(s){return it(s,16895,0)}function st(s,o,u){typeof u>"u"&&(u=o,o=438),it(s,o|8192,u)}function at(s,o){if(!X(s))throw new Ve(44);var u=Sn(o,{parent:!0}).node;if(!u)throw new Ve(44);o=y(o);var m=$(u,o);if(m)throw new Ve(m);if(!u.j.Ea)throw new Ve(63);u.j.Ea(u,o,s)}function Vt(s){if(s=Sn(s).node,!s)throw new Ve(44);if(!s.j.ka)throw new Ve(28);return X(Fr(s.parent),s.j.ka(s))}function qt(s,o,u){if(s==="")throw new Ve(44);if(typeof o=="string"){var m={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[o];if(typeof m>"u")throw Error(`Unknown file open mode: ${o}`);o=m}if(u=o&64?(typeof u>"u"?438:u)&4095|32768:0,typeof s=="object")var x=s;else{s=S(s);try{x=Sn(s,{ab:!(o&131072)}).node}catch{}}if(m=!1,o&64)if(x){if(o&128)throw new Ve(20)}else x=it(s,u,0),m=!0;if(!x)throw new Ve(44);if((x.mode&61440)===8192&&(o&=-513),o&65536&&(x.mode&61440)!==16384)throw new Ve(54);if(!m&&(u=x?(x.mode&61440)===40960?32:(x.mode&61440)===16384&&(ms(o)!=="r"||o&512)?31:U(x,ms(o)):44))throw new Ve(u);if(o&512&&!m){if(u=x,u=typeof u=="string"?Sn(u,{ab:!0}).node:u,!u.j.O)throw new Ve(63);if((u.mode&61440)===16384)throw new Ve(31);if((u.mode&61440)!==32768)throw new Ve(28);if(m=U(u,"w"))throw new Ve(m);u.j.O(u,{size:0,timestamp:Date.now()})}return o&=-131713,x=he({node:x,path:Fr(x),flags:o,seekable:!0,position:0,m:x.m,hc:[],error:!1}),x.m.open&&x.m.open(x),!v.logReadFiles||o&1||(It||={},s in It||(It[s]=1)),x}function Ht(s,o,u){if(s.U===null)throw new Ve(8);if(!s.seekable||!s.m.Z)throw new Ve(70);if(u!=0&&u!=1&&u!=2)throw new Ve(28);s.position=s.m.Z(s,o,u),s.hc=[]}var An;function St(s,o,u){s=S("/dev/"+s);var m=_t(!!o,!!u);lt||=64;var x=lt++<<8|0;qe(x,{open(A){A.seekable=!1},close(){u?.buffer?.length&&u(10)},read(A,F,O,Y){for(var ee=0,ve=0;ve<Y;ve++){try{var Ue=o()}catch{throw new Ve(29)}if(Ue===void 0&&ee===0)throw new Ve(6);if(Ue==null)break;ee++,F[O+ve]=Ue}return ee&&(A.node.timestamp=Date.now()),ee},write(A,F,O,Y){for(var ee=0;ee<Y;ee++)try{u(F[O+ee])}catch{throw new Ve(29)}return Y&&(A.node.timestamp=Date.now()),ee}}),st(s,m,x)}var lt,In={},It,_n=void 0,Yn=(s,o)=>Object.defineProperty(o,"name",{value:s}),qn=[],vn=[],Ge,Kt=s=>{if(!s)throw new Ge("Cannot use deleted val. handle = "+s);return vn[s]},yn=s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:const o=qn.pop()||vn.length;return vn[o]=s,vn[o+1]=1,o}},un=s=>{var o=Error,u=Yn(s,function(m){this.name=s,this.message=m,m=Error(m).stack,m!==void 0&&(this.stack=this.toString()+`
`+m.replace(/^Error(:[^\n]*)?\n/,""))});return u.prototype=Object.create(o.prototype),u.prototype.constructor=u,u.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},u},Yi,gs,Nt=s=>{for(var o="";J[s];)o+=gs[J[s++]];return o},Br=[],Ta=()=>{for(;Br.length;){var s=Br.pop();s.g.fa=!1,s.delete()}},zr,Kn={},wa=(s,o)=>{if(o===void 0)throw new Ge("ptr should not be undefined");for(;s.B;)o=s.ma(o),s=s.B;return o},Ai={},hl=s=>{s=Bl(s);var o=Nt(s);return Zn(s),o},Vr=(s,o)=>{var u=Ai[s];if(u===void 0)throw s=`${o} has unknown type ${hl(s)}`,new Ge(s);return u},_s=()=>{},Ra=!1,fl=(s,o,u)=>o===u?s:u.B===void 0?null:(s=fl(s,o,u.B),s===null?null:u.Eb(s)),dl={},Uh=(s,o)=>(o=wa(s,o),Kn[o]),Gr,vs=(s,o)=>{if(!o.u||!o.o)throw new Gr("makeClassHandle requires ptr and ptrType");if(!!o.I!=!!o.D)throw new Gr("Both smartPtrType and smartPtr must be specified");return o.count={value:1},qi(Object.create(s,{g:{value:o,writable:!0}}))},qi=s=>typeof FinalizationRegistry>"u"?(qi=o=>o,s):(Ra=new FinalizationRegistry(o=>{o=o.g,--o.count.value,o.count.value===0&&(o.D?o.I.N(o.D):o.u.i.N(o.o))}),qi=o=>{var u=o.g;return u.D&&Ra.register(o,{g:u},o),o},_s=o=>{Ra.unregister(o)},qi(s)),ys={},Hr=s=>{for(;s.length;){var o=s.pop();s.pop()(o)}};function kr(s){return this.fromWireType(Z[s>>2])}var Ki={},xs={},xn=(s,o,u)=>{function m(O){if(O=u(O),O.length!==s.length)throw new Gr("Mismatched type converter count");for(var Y=0;Y<s.length;++Y)Vn(s[Y],O[Y])}s.forEach(function(O){xs[O]=o});var x=Array(o.length),A=[],F=0;o.forEach((O,Y)=>{Ai.hasOwnProperty(O)?x[Y]=Ai[O]:(A.push(O),Ki.hasOwnProperty(O)||(Ki[O]=[]),Ki[O].push(()=>{x[Y]=Ai[O],++F,F===A.length&&m(x)}))}),A.length===0&&m(x)};function Nh(s,o,u={}){var m=o.name;if(!s)throw new Ge(`type "${m}" must have a positive integer typeid pointer`);if(Ai.hasOwnProperty(s)){if(u.Ob)return;throw new Ge(`Cannot register type '${m}' twice`)}Ai[s]=o,delete xs[s],Ki.hasOwnProperty(s)&&(o=Ki[s],delete Ki[s],o.forEach(x=>x()))}function Vn(s,o,u={}){if(!("argPackAdvance"in o))throw new TypeError("registerType registeredInstance requires argPackAdvance");return Nh(s,o,u)}var Ca=s=>{throw new Ge(s.g.u.i.name+" instance already deleted")};function Ms(){}var La=(s,o,u)=>{if(s[o].A===void 0){var m=s[o];s[o]=function(...x){if(!s[o].A.hasOwnProperty(x.length))throw new Ge(`Function '${u}' called with an invalid number of arguments (${x.length}) - expects one of (${s[o].A})!`);return s[o].A[x.length].apply(this,x)},s[o].A=[],s[o].A[m.da]=m}},Pa=(s,o,u)=>{if(v.hasOwnProperty(s)){if(u===void 0||v[s].A!==void 0&&v[s].A[u]!==void 0)throw new Ge(`Cannot register public name '${s}' twice`);if(La(v,s,s),v.hasOwnProperty(u))throw new Ge(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`);v[s].A[u]=o}else v[s]=o,u!==void 0&&(v[s].Dc=u)},Fh=s=>{if(s===void 0)return"_unknown";s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return 48<=o&&57>=o?`_${s}`:s};function Oh(s,o,u,m,x,A,F,O){this.name=s,this.constructor=o,this.L=u,this.N=m,this.B=x,this.Jb=A,this.ma=F,this.Eb=O,this.lb=[]}var Es=(s,o,u)=>{for(;o!==u;){if(!o.ma)throw new Ge(`Expected null or instance of ${u.name}, got an instance of ${o.name}`);s=o.ma(s),o=o.B}return s};function Bh(s,o){if(o===null){if(this.La)throw new Ge(`null is not a valid ${this.name}`);return 0}if(!o.g)throw new Ge(`Cannot pass "${Ua(o)}" as a ${this.name}`);if(!o.g.o)throw new Ge(`Cannot pass deleted object as a pointer of type ${this.name}`);return Es(o.g.o,o.g.u.i,this.i)}function zh(s,o){if(o===null){if(this.La)throw new Ge(`null is not a valid ${this.name}`);if(this.ua){var u=this.Na();return s!==null&&s.push(this.N,u),u}return 0}if(!o||!o.g)throw new Ge(`Cannot pass "${Ua(o)}" as a ${this.name}`);if(!o.g.o)throw new Ge(`Cannot pass deleted object as a pointer of type ${this.name}`);if(!this.ta&&o.g.u.ta)throw new Ge(`Cannot convert argument of type ${o.g.I?o.g.I.name:o.g.u.name} to parameter type ${this.name}`);if(u=Es(o.g.o,o.g.u.i,this.i),this.ua){if(o.g.D===void 0)throw new Ge("Passing raw pointer to smart pointer is illegal");switch(this.ac){case 0:if(o.g.I===this)u=o.g.D;else throw new Ge(`Cannot convert argument of type ${o.g.I?o.g.I.name:o.g.u.name} to parameter type ${this.name}`);break;case 1:u=o.g.D;break;case 2:if(o.g.I===this)u=o.g.D;else{var m=o.clone();u=this.Xb(u,yn(()=>m.delete())),s!==null&&s.push(this.N,u)}break;default:throw new Ge("Unsupporting sharing policy")}}return u}function Vh(s,o){if(o===null){if(this.La)throw new Ge(`null is not a valid ${this.name}`);return 0}if(!o.g)throw new Ge(`Cannot pass "${Ua(o)}" as a ${this.name}`);if(!o.g.o)throw new Ge(`Cannot pass deleted object as a pointer of type ${this.name}`);if(o.g.u.ta)throw new Ge(`Cannot convert argument of type ${o.g.u.name} to parameter type ${this.name}`);return Es(o.g.o,o.g.u.i,this.i)}function bs(s,o,u,m,x,A,F,O,Y,ee,ve){this.name=s,this.i=o,this.La=u,this.ta=m,this.ua=x,this.Wb=A,this.ac=F,this.mb=O,this.Na=Y,this.Xb=ee,this.N=ve,x||o.B!==void 0?this.toWireType=zh:(this.toWireType=m?Bh:Vh,this.K=null)}var pl=(s,o,u)=>{if(!v.hasOwnProperty(s))throw new Gr("Replacing nonexistent public symbol");v[s].A!==void 0&&u!==void 0?v[s].A[u]=o:(v[s]=o,v[s].da=u)},Ss=[],ml,Qt=s=>{var o=Ss[s];return o||(s>=Ss.length&&(Ss.length=s+1),Ss[s]=o=ml.get(s)),o},Gh=(s,o,u=[])=>(s.includes("j")?(s=s.replace(/p/g,"i"),o=(0,v["dynCall_"+s])(o,...u)):o=Qt(o)(...u),o),Hh=(s,o)=>(...u)=>Gh(s,o,u),tn=(s,o)=>{s=Nt(s);var u=s.includes("j")?Hh(s,o):Qt(o);if(typeof u!="function")throw new Ge(`unknown function pointer with signature ${s}: ${o}`);return u},gl,$n=(s,o)=>{function u(A){x[A]||Ai[A]||(xs[A]?xs[A].forEach(u):(m.push(A),x[A]=!0))}var m=[],x={};throw o.forEach(u),new gl(`${s}: `+m.map(hl).join([", "]))};function kh(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].K===void 0)return!0;return!1}function As(s,o,u,m,x){var A=o.length;if(2>A)throw new Ge("argTypes array size mismatch! Must at least get return value and 'this' types!");var F=o[1]!==null&&u!==null,O=kh(o),Y=o[0].name!=="void",ee=A-2,ve=Array(ee),Ue=[],Ye=[];return Yn(s,function(...se){if(se.length!==ee)throw new Ge(`function ${s} called with ${se.length} arguments, expected ${ee}`);if(Ye.length=0,Ue.length=F?2:1,Ue[0]=x,F){var xe=o[1].toWireType(Ye,this);Ue[1]=xe}for(var Te=0;Te<ee;++Te)ve[Te]=o[Te+2].toWireType(Ye,se[Te]),Ue.push(ve[Te]);if(se=m(...Ue),O)Hr(Ye);else for(Te=F?1:2;Te<o.length;Te++){var nt=Te===1?xe:ve[Te-2];o[Te].K!==null&&o[Te].K(nt)}return xe=Y?o[0].fromWireType(se):void 0,xe})}var Ts=(s,o)=>{for(var u=[],m=0;m<s;m++)u.push(Z[o+4*m>>2]);return u},Ia=s=>{s=s.trim();const o=s.indexOf("(");return o!==-1?s.substr(0,o):s},_l=(s,o,u)=>{if(!(s instanceof Object))throw new Ge(`${u} with invalid "this": ${s}`);if(!(s instanceof o.i.constructor))throw new Ge(`${u} incompatible with "this" of type ${s.constructor.name}`);if(!s.g.o)throw new Ge(`cannot call emscripten binding method ${u} on deleted object`);return Es(s.g.o,s.g.u.i,o.i)},Da=s=>{9<s&&--vn[s+1]===0&&(vn[s]=void 0,qn.push(s))},Wh={name:"emscripten::val",fromWireType:s=>{var o=Kt(s);return Da(s),o},toWireType:(s,o)=>yn(o),argPackAdvance:8,readValueFromPointer:kr,K:null},Xh=(s,o,u)=>{switch(o){case 1:return u?function(m){return this.fromWireType(fe[m])}:function(m){return this.fromWireType(J[m])};case 2:return u?function(m){return this.fromWireType(pe[m>>1])}:function(m){return this.fromWireType(Ee[m>>1])};case 4:return u?function(m){return this.fromWireType(K[m>>2])}:function(m){return this.fromWireType(Z[m>>2])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},Ua=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s},jh=(s,o)=>{switch(o){case 4:return function(u){return this.fromWireType(ie[u>>2])};case 8:return function(u){return this.fromWireType(Ce[u>>3])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},Yh=(s,o,u)=>{switch(o){case 1:return u?m=>fe[m]:m=>J[m];case 2:return u?m=>pe[m>>1]:m=>Ee[m>>1];case 4:return u?m=>K[m>>2]:m=>Z[m>>2];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},vl=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,qh=(s,o)=>{for(var u=s>>1,m=u+o/2;!(u>=m)&&Ee[u];)++u;if(u<<=1,32<u-s&&vl)return vl.decode(J.subarray(s,u));for(u="",m=0;!(m>=o/2);++m){var x=pe[s+2*m>>1];if(x==0)break;u+=String.fromCharCode(x)}return u},Kh=(s,o,u)=>{if(u??=2147483647,2>u)return 0;u-=2;var m=o;u=u<2*s.length?u/2:s.length;for(var x=0;x<u;++x)pe[o>>1]=s.charCodeAt(x),o+=2;return pe[o>>1]=0,o-m},$h=s=>2*s.length,Zh=(s,o)=>{for(var u=0,m="";!(u>=o/4);){var x=K[s+4*u>>2];if(x==0)break;++u,65536<=x?(x-=65536,m+=String.fromCharCode(55296|x>>10,56320|x&1023)):m+=String.fromCharCode(x)}return m},Jh=(s,o,u)=>{if(u??=2147483647,4>u)return 0;var m=o;u=m+u-4;for(var x=0;x<s.length;++x){var A=s.charCodeAt(x);if(55296<=A&&57343>=A){var F=s.charCodeAt(++x);A=65536+((A&1023)<<10)|F&1023}if(K[o>>2]=A,o+=4,o+4>u)break}return K[o>>2]=0,o-m},Qh=s=>{for(var o=0,u=0;u<s.length;++u){var m=s.charCodeAt(u);55296<=m&&57343>=m&&++u,o+=4}return o},yl=(s,o,u)=>{var m=[];return s=s.toWireType(m,u),m.length&&(Z[o>>2]=yn(m)),s},ef={},xl=s=>{var o=ef[s];return o===void 0?Nt(s):o},Na=[],tf=s=>{var o=Na.length;return Na.push(s),o},nf=(s,o)=>{for(var u=Array(s),m=0;m<s;++m)u[m]=Vr(Z[o+4*m>>2],"parameter "+m);return u},rf=Reflect.construct,Wr=s=>s%4===0&&(s%100!==0||s%400===0),sf=[0,31,60,91,121,152,182,213,244,274,305,335],af=[0,31,59,90,120,151,181,212,243,273,304,334],Fa=[],of=s=>{var o=s.getExtension("ANGLE_instanced_arrays");o&&(s.vertexAttribDivisor=(u,m)=>o.vertexAttribDivisorANGLE(u,m),s.drawArraysInstanced=(u,m,x,A)=>o.drawArraysInstancedANGLE(u,m,x,A),s.drawElementsInstanced=(u,m,x,A,F)=>o.drawElementsInstancedANGLE(u,m,x,A,F))},lf=s=>{var o=s.getExtension("OES_vertex_array_object");o&&(s.createVertexArray=()=>o.createVertexArrayOES(),s.deleteVertexArray=u=>o.deleteVertexArrayOES(u),s.bindVertexArray=u=>o.bindVertexArrayOES(u),s.isVertexArray=u=>o.isVertexArrayOES(u))},cf=s=>{var o=s.getExtension("WEBGL_draw_buffers");o&&(s.drawBuffers=(u,m)=>o.drawBuffersWEBGL(u,m))},Ml=s=>{var o="ANGLE_instanced_arrays EXT_blend_minmax EXT_disjoint_timer_query EXT_frag_depth EXT_shader_texture_lod EXT_sRGB OES_element_index_uint OES_fbo_render_mipmap OES_standard_derivatives OES_texture_float OES_texture_half_float OES_texture_half_float_linear OES_vertex_array_object WEBGL_color_buffer_float WEBGL_depth_texture WEBGL_draw_buffers EXT_color_buffer_float EXT_conservative_depth EXT_disjoint_timer_query_webgl2 EXT_texture_norm16 NV_shader_noperspective_interpolation WEBGL_clip_cull_distance EXT_color_buffer_half_float EXT_depth_clamp EXT_float_blend EXT_texture_compression_bptc EXT_texture_compression_rgtc EXT_texture_filter_anisotropic KHR_parallel_shader_compile OES_texture_float_linear WEBGL_blend_func_extended WEBGL_compressed_texture_astc WEBGL_compressed_texture_etc WEBGL_compressed_texture_etc1 WEBGL_compressed_texture_s3tc WEBGL_compressed_texture_s3tc_srgb WEBGL_debug_renderer_info WEBGL_debug_shaders WEBGL_lose_context WEBGL_multi_draw".split(" ");return(s.getSupportedExtensions()||[]).filter(u=>o.includes(u))},El=1,ws=[],Dn=[],Rs=[],Xr=[],$i=[],Un=[],Cs=[],Oa=[],Zi=[],Ti=[],bl={},Sl={},Ba=4,Al=0,jr=s=>{for(var o=El++,u=s.length;u<o;u++)s[u]=null;return o},Ji=(s,o,u,m)=>{for(var x=0;x<s;x++){var A=j[u](),F=A&&jr(m);A?(A.name=F,m[F]=A):Rt||=1282,K[o+4*x>>2]=F}},za=s=>(Ct=Oa[s],v.sc=j=Ct?.Sa,!(s&&!j)),uf=s=>{if(s||=Ct,!s.Pb){s.Pb=!0;var o=s.Sa;of(o),lf(o),cf(o),o.Ya=o.getExtension("WEBGL_draw_instanced_base_vertex_base_instance"),o.fb=o.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance"),2<=s.version&&(o.Za=o.getExtension("EXT_disjoint_timer_query_webgl2")),(2>s.version||!o.Za)&&(o.Za=o.getExtension("EXT_disjoint_timer_query")),o.Bc=o.getExtension("WEBGL_multi_draw"),Ml(o).forEach(u=>{u.includes("lose_context")||u.includes("debug")||o.getExtension(u)})}},Rt,Ct,Tl=(s,o)=>{j.bindFramebuffer(s,Rs[o])},wl=s=>{j.bindVertexArray(Cs[s])},Rl=(s,o)=>{for(var u=0;u<s;u++){var m=K[o+4*u>>2];j.deleteVertexArray(Cs[m]),Cs[m]=null}},Ls=[],Cl=(s,o)=>{Ji(s,o,"createVertexArray",Cs)};function Va(){var s=Ml(j);return s=s.concat(s.map(o=>"GL_"+o))}var hf=(s,o)=>{if(o){var u=void 0;switch(s){case 36346:u=1;break;case 36344:return;case 34814:case 36345:u=0;break;case 34466:var m=j.getParameter(34467);u=m?m.length:0;break;case 33309:if(2>Ct.version){Rt||=1282;return}u=Va().length;break;case 33307:case 33308:if(2>Ct.version){Rt||=1280;return}u=s==33307?3:0}if(u===void 0)switch(m=j.getParameter(s),typeof m){case"number":u=m;break;case"boolean":u=m?1:0;break;case"string":Rt||=1280;return;case"object":if(m===null)switch(s){case 34964:case 35725:case 34965:case 36006:case 36007:case 32873:case 34229:case 36662:case 36663:case 35053:case 35055:case 36010:case 35097:case 35869:case 32874:case 36389:case 35983:case 35368:case 34068:u=0;break;default:Rt||=1280;return}else{if(m instanceof Float32Array||m instanceof Uint32Array||m instanceof Int32Array||m instanceof Array){for(s=0;s<m.length;++s)K[o+4*s>>2]=m[s];return}try{u=m.name|0}catch(x){Rt||=1280,V(`GL_INVALID_ENUM in glGet0v: Unknown object returned from WebGL getParameter(${s})! (error: ${x})`);return}}break;default:Rt||=1280,V(`GL_INVALID_ENUM in glGet0v: Native code calling glGet0v(${s}) and it returns ${m} of type ${typeof m}!`);return}K[o>>2]=u}else Rt||=1281},Ll=(s,o)=>hf(s,o),Yr=s=>{var o=Me(s)+1,u=Ds(o);return u&&De(s,J,u,o),u},Pl=s=>s.slice(-1)=="]"&&s.lastIndexOf("["),Ps=s=>(s-=5120,s==0?fe:s==1?J:s==2?pe:s==4?K:s==6?ie:s==5||s==28922||s==28520||s==30779||s==30782?Z:Ee),Ga=(s,o,u,m,x)=>(s=Ps(s),o=m*((Al||u)*({5:3,6:4,8:2,29502:3,29504:4,26917:2,26918:2,29846:3,29847:4}[o-6402]||1)*s.BYTES_PER_ELEMENT+Ba-1&-Ba),s.subarray(x>>>31-Math.clz32(s.BYTES_PER_ELEMENT),x+o>>>31-Math.clz32(s.BYTES_PER_ELEMENT))),Mt=s=>{var o=j.Db;if(o){var u=o.la[s];return typeof u=="number"&&(o.la[s]=u=j.getUniformLocation(o,o.rb[s]+(0<u?`[${u}]`:""))),u}Rt||=1282},hi=[],qr=[],Ha={},Il=()=>{if(!ka){var s={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:C||"./this.program"},o;for(o in Ha)Ha[o]===void 0?delete s[o]:s[o]=Ha[o];var u=[];for(o in s)u.push(`${o}=${s[o]}`);ka=u}return ka},ka,Dl=[31,29,31,30,31,30,31,31,30,31,30,31],Ul=[31,28,31,30,31,30,31,31,30,31,30,31],Nl=(s,o,u,m)=>{function x(se,xe,Te){for(se=typeof se=="number"?se.toString():se||"";se.length<xe;)se=Te[0]+se;return se}function A(se,xe){return x(se,xe,"0")}function F(se,xe){function Te(ft){return 0>ft?-1:0<ft?1:0}var nt;return(nt=Te(se.getFullYear()-xe.getFullYear()))===0&&(nt=Te(se.getMonth()-xe.getMonth()))===0&&(nt=Te(se.getDate()-xe.getDate())),nt}function O(se){switch(se.getDay()){case 0:return new Date(se.getFullYear()-1,11,29);case 1:return se;case 2:return new Date(se.getFullYear(),0,3);case 3:return new Date(se.getFullYear(),0,2);case 4:return new Date(se.getFullYear(),0,1);case 5:return new Date(se.getFullYear()-1,11,31);case 6:return new Date(se.getFullYear()-1,11,30)}}function Y(se){var xe=se.$;for(se=new Date(new Date(se.aa+1900,0,1).getTime());0<xe;){var Te=se.getMonth(),nt=(Wr(se.getFullYear())?Dl:Ul)[Te];if(xe>nt-se.getDate())xe-=nt-se.getDate()+1,se.setDate(1),11>Te?se.setMonth(Te+1):(se.setMonth(0),se.setFullYear(se.getFullYear()+1));else{se.setDate(se.getDate()+xe);break}}return Te=new Date(se.getFullYear()+1,0,4),xe=O(new Date(se.getFullYear(),0,4)),Te=O(Te),0>=F(xe,se)?0>=F(Te,se)?se.getFullYear()+1:se.getFullYear():se.getFullYear()-1}var ee=Z[m+40>>2];m={dc:K[m>>2],cc:K[m+4>>2],Fa:K[m+8>>2],Pa:K[m+12>>2],Ga:K[m+16>>2],aa:K[m+20>>2],P:K[m+24>>2],$:K[m+28>>2],Fc:K[m+32>>2],bc:K[m+36>>2],ec:ee&&ee?de(J,ee):""},u=u?de(J,u):"",ee={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var ve in ee)u=u.replace(new RegExp(ve,"g"),ee[ve]);var Ue="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),Ye="January February March April May June July August September October November December".split(" ");ee={"%a":se=>Ue[se.P].substring(0,3),"%A":se=>Ue[se.P],"%b":se=>Ye[se.Ga].substring(0,3),"%B":se=>Ye[se.Ga],"%C":se=>A((se.aa+1900)/100|0,2),"%d":se=>A(se.Pa,2),"%e":se=>x(se.Pa,2," "),"%g":se=>Y(se).toString().substring(2),"%G":Y,"%H":se=>A(se.Fa,2),"%I":se=>(se=se.Fa,se==0?se=12:12<se&&(se-=12),A(se,2)),"%j":se=>{for(var xe=0,Te=0;Te<=se.Ga-1;xe+=(Wr(se.aa+1900)?Dl:Ul)[Te++]);return A(se.Pa+xe,3)},"%m":se=>A(se.Ga+1,2),"%M":se=>A(se.cc,2),"%n":()=>`
`,"%p":se=>0<=se.Fa&&12>se.Fa?"AM":"PM","%S":se=>A(se.dc,2),"%t":()=>"	","%u":se=>se.P||7,"%U":se=>A(Math.floor((se.$+7-se.P)/7),2),"%V":se=>{var xe=Math.floor((se.$+7-(se.P+6)%7)/7);if(2>=(se.P+371-se.$-2)%7&&xe++,xe)xe==53&&(Te=(se.P+371-se.$)%7,Te==4||Te==3&&Wr(se.aa)||(xe=1));else{xe=52;var Te=(se.P+7-se.$-1)%7;(Te==4||Te==5&&Wr(se.aa%400-1))&&xe++}return A(xe,2)},"%w":se=>se.P,"%W":se=>A(Math.floor((se.$+7-(se.P+6)%7)/7),2),"%y":se=>(se.aa+1900).toString().substring(2),"%Y":se=>se.aa+1900,"%z":se=>{se=se.bc;var xe=0<=se;return se=Math.abs(se)/60,(xe?"+":"-")+("0000"+(se/60*100+se%60)).slice(-4)},"%Z":se=>se.ec,"%%":()=>"%"},u=u.replace(/%%/g,"\0\0");for(ve in ee)u.includes(ve)&&(u=u.replace(new RegExp(ve,"g"),ee[ve](m)));return u=u.replace(/\0\0/g,"%"),ve=tt(u,!1),ve.length>o?0:(fe.set(ve,s),ve.length-1)};[44].forEach(s=>{Nr[s]=new Ve(s),Nr[s].stack="<generic error, no stack>"}),Tt=Array(4096),Je(Ae,"/"),rt("/tmp"),rt("/home"),rt("/home/web_user"),(function(){rt("/dev"),qe(259,{read:()=>0,write:(m,x,A,F)=>F}),st("/dev/null",259),ye(1280,Le),ye(1536,Re),st("/dev/tty",1280),st("/dev/tty1",1536);var s=new Uint8Array(1024),o=0,u=()=>(o===0&&(o=k(s).byteLength),s[--o]);St("random",u),St("urandom",u),rt("/dev/shm"),rt("/dev/shm/tmp")})(),(function(){rt("/proc");var s=rt("/proc/self");rt("/proc/self/fd"),Je({S(){var o=ps(s,"fd",16895,73);return o.j={ja(u,m){var x=oe(+m);return u={parent:null,S:{hb:"fake"},j:{ka:()=>x.path}},u.parent=u}},o}},"/proc/self/fd")})(),Ge=v.BindingError=class extends Error{constructor(s){super(s),this.name="BindingError"}},vn.push(0,1,void 0,1,null,1,!0,1,!1,1),v.count_emval_handles=()=>vn.length/2-5-qn.length,Yi=v.PureVirtualError=un("PureVirtualError");for(var Fl=Array(256),Is=0;256>Is;++Is)Fl[Is]=String.fromCharCode(Is);gs=Fl,v.getInheritedInstanceCount=()=>Object.keys(Kn).length,v.getLiveInheritedInstances=()=>{var s=[],o;for(o in Kn)Kn.hasOwnProperty(o)&&s.push(Kn[o]);return s},v.flushPendingDeletes=Ta,v.setDelayFunction=s=>{zr=s,Br.length&&zr&&zr(Ta)},Gr=v.InternalError=class extends Error{constructor(s){super(s),this.name="InternalError"}},Object.assign(Ms.prototype,{isAliasOf:function(s){if(!(this instanceof Ms&&s instanceof Ms))return!1;var o=this.g.u.i,u=this.g.o;s.g=s.g;var m=s.g.u.i;for(s=s.g.o;o.B;)u=o.ma(u),o=o.B;for(;m.B;)s=m.ma(s),m=m.B;return o===m&&u===s},clone:function(){if(this.g.o||Ca(this),this.g.ha)return this.g.count.value+=1,this;var s=qi,o=Object,u=o.create,m=Object.getPrototypeOf(this),x=this.g;return s=s(u.call(o,m,{g:{value:{count:x.count,fa:x.fa,ha:x.ha,o:x.o,u:x.u,D:x.D,I:x.I}}})),s.g.count.value+=1,s.g.fa=!1,s},delete(){if(this.g.o||Ca(this),this.g.fa&&!this.g.ha)throw new Ge("Object already scheduled for deletion");_s(this);var s=this.g;--s.count.value,s.count.value===0&&(s.D?s.I.N(s.D):s.u.i.N(s.o)),this.g.ha||(this.g.D=void 0,this.g.o=void 0)},isDeleted:function(){return!this.g.o},deleteLater:function(){if(this.g.o||Ca(this),this.g.fa&&!this.g.ha)throw new Ge("Object already scheduled for deletion");return Br.push(this),Br.length===1&&zr&&zr(Ta),this.g.fa=!0,this}}),Object.assign(bs.prototype,{Kb(s){return this.mb&&(s=this.mb(s)),s},Xa(s){this.N?.(s)},argPackAdvance:8,readValueFromPointer:kr,fromWireType:function(s){function o(){return this.ua?vs(this.i.L,{u:this.Wb,o:u,I:this,D:s}):vs(this.i.L,{u:this,o:s})}var u=this.Kb(s);if(!u)return this.Xa(s),null;var m=Uh(this.i,u);if(m!==void 0)return m.g.count.value===0?(m.g.o=u,m.g.D=s,m.clone()):(m=m.clone(),this.Xa(s),m);if(m=this.i.Jb(u),m=dl[m],!m)return o.call(this);m=this.ta?m.Cb:m.pointerType;var x=fl(u,this.i,m.i);return x===null?o.call(this):this.ua?vs(m.i.L,{u:m,o:x,I:this,D:s}):vs(m.i.L,{u:m,o:x})}}),gl=v.UnboundTypeError=un("UnboundTypeError");for(var j,Mn=0;32>Mn;++Mn)Ls.push(Array(Mn));var ff=new Float32Array(288);for(Mn=0;288>Mn;++Mn)hi[Mn]=ff.subarray(0,Mn);var df=new Int32Array(288);for(Mn=0;288>Mn;++Mn)qr[Mn]=df.subarray(0,Mn);var Ol={__syscall_fcntl64:function(s,o,u){_n=u;try{var m=oe(s);switch(o){case 0:var x=Ne();if(0>x)break;for(;xt[x];)x++;return ue(m,x).U;case 1:case 2:return 0;case 3:return m.flags;case 4:return x=Ne(),m.flags|=x,0;case 12:return x=Ne(),pe[x+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(A){if(typeof In>"u"||A.name!=="ErrnoError")throw A;return-A.Y}},__syscall_ioctl:function(s,o,u){_n=u;try{var m=oe(s);switch(o){case 21509:return m.s?0:-59;case 21505:if(!m.s)return-59;if(m.s.T.Rb){s=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var x=Ne();K[x>>2]=25856,K[x+4>>2]=5,K[x+8>>2]=191,K[x+12>>2]=35387;for(var A=0;32>A;A++)fe[x+A+17]=s[A]||0}return 0;case 21510:case 21511:case 21512:return m.s?0:-59;case 21506:case 21507:case 21508:if(!m.s)return-59;if(m.s.T.Sb)for(x=Ne(),s=[],A=0;32>A;A++)s.push(fe[x+A+17]);return 0;case 21519:return m.s?(x=Ne(),K[x>>2]=0):-59;case 21520:return m.s?-28:-59;case 21531:if(x=Ne(),!m.m.Qb)throw new Ve(59);return m.m.Qb(m,o,x);case 21523:return m.s?(m.s.T.Tb&&(A=[24,80],x=Ne(),pe[x>>1]=A[0],pe[x+2>>1]=A[1]),0):-59;case 21524:return m.s?0:-59;case 21515:return m.s?0:-59;default:return-28}}catch(F){if(typeof In>"u"||F.name!=="ErrnoError")throw F;return-F.Y}},__syscall_openat:function(s,o,u,m){_n=m;try{o=o?de(J,o):"";var x=o;if(x.charAt(0)==="/")o=x;else{var A=s===-100?"/":oe(s).path;if(x.length==0)throw new Ve(44);o=S(A+"/"+x)}var F=m?Ne():0;return qt(o,u,F).U}catch(O){if(typeof In>"u"||O.name!=="ErrnoError")throw O;return-O.Y}},_abort_js:()=>{Pt("")},_embind_create_inheriting_constructor:(s,o,u)=>{s=Nt(s),o=Vr(o,"wrapper"),u=Kt(u);var m=o.i,x=m.L,A=m.B.L,F=m.B.constructor;return s=Yn(s,function(...O){m.B.lb.forEach((function(Y){if(this[Y]===A[Y])throw new Yi(`Pure virtual function ${Y} must be implemented in JavaScript`)}).bind(this)),Object.defineProperty(this,"__parent",{value:x}),this.__construct(...O)}),x.__construct=function(...O){if(this===x)throw new Ge("Pass correct 'this' to __construct");O=F.implement(this,...O),_s(O);var Y=O.g;if(O.notifyOnDestruction(),Y.ha=!0,Object.defineProperties(this,{g:{value:Y}}),qi(this),O=Y.o,O=wa(m,O),Kn.hasOwnProperty(O))throw new Ge(`Tried to register registered instance: ${O}`);Kn[O]=this},x.__destruct=function(){if(this===x)throw new Ge("Pass correct 'this' to __destruct");_s(this);var O=this.g.o;if(O=wa(m,O),Kn.hasOwnProperty(O))delete Kn[O];else throw new Ge(`Tried to unregister unregistered instance: ${O}`)},s.prototype=Object.create(x),Object.assign(s.prototype,u),yn(s)},_embind_finalize_value_object:s=>{var o=ys[s];delete ys[s];var u=o.Na,m=o.N,x=o.$a,A=x.map(F=>F.Nb).concat(x.map(F=>F.Zb));xn([s],A,F=>{var O={};return x.forEach((Y,ee)=>{var ve=F[ee],Ue=Y.Lb,Ye=Y.Mb,se=F[ee+x.length],xe=Y.Yb,Te=Y.$b;O[Y.Hb]={read:nt=>ve.fromWireType(Ue(Ye,nt)),write:(nt,ft)=>{var mt=[];xe(Te,nt,se.toWireType(mt,ft)),Hr(mt)}}}),[{name:o.name,fromWireType:Y=>{var ee={},ve;for(ve in O)ee[ve]=O[ve].read(Y);return m(Y),ee},toWireType:(Y,ee)=>{for(var ve in O)if(!(ve in ee))throw new TypeError(`Missing field: "${ve}"`);var Ue=u();for(ve in O)O[ve].write(Ue,ee[ve]);return Y!==null&&Y.push(m,Ue),Ue},argPackAdvance:8,readValueFromPointer:kr,K:m}]})},_embind_register_bigint:()=>{},_embind_register_bool:(s,o,u,m)=>{o=Nt(o),Vn(s,{name:o,fromWireType:function(x){return!!x},toWireType:function(x,A){return A?u:m},argPackAdvance:8,readValueFromPointer:function(x){return this.fromWireType(J[x])},K:null})},_embind_register_class:(s,o,u,m,x,A,F,O,Y,ee,ve,Ue,Ye)=>{ve=Nt(ve),A=tn(x,A),O&&=tn(F,O),ee&&=tn(Y,ee),Ye=tn(Ue,Ye);var se=Fh(ve);Pa(se,function(){$n(`Cannot construct ${ve} due to unbound types`,[m])}),xn([s,o,u],m?[m]:[],xe=>{if(xe=xe[0],m)var Te=xe.i,nt=Te.L;else nt=Ms.prototype;xe=Yn(ve,function(...Ot){if(Object.getPrototypeOf(this)!==ft)throw new Ge("Use 'new' to construct "+ve);if(mt.X===void 0)throw new Ge(ve+" has no accessible constructor");var Bt=mt.X[Ot.length];if(Bt===void 0)throw new Ge(`Tried to invoke ctor of ${ve} with invalid number of parameters (${Ot.length}) - expected (${Object.keys(mt.X).toString()}) parameters instead!`);return Bt.apply(this,Ot)});var ft=Object.create(nt,{constructor:{value:xe}});xe.prototype=ft;var mt=new Oh(ve,xe,ft,Ye,Te,A,O,ee);if(mt.B){var Ft;(Ft=mt.B).na??(Ft.na=[]),mt.B.na.push(mt)}return Te=new bs(ve,mt,!0,!1,!1),Ft=new bs(ve+"*",mt,!1,!1,!1),nt=new bs(ve+" const*",mt,!1,!0,!1),dl[s]={pointerType:Ft,Cb:nt},pl(se,xe),[Te,Ft,nt]})},_embind_register_class_class_function:(s,o,u,m,x,A,F)=>{var O=Ts(u,m);o=Nt(o),o=Ia(o),A=tn(x,A),xn([],[s],Y=>{function ee(){$n(`Cannot call ${ve} due to unbound types`,O)}Y=Y[0];var ve=`${Y.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var Ue=Y.i.constructor;return Ue[o]===void 0?(ee.da=u-1,Ue[o]=ee):(La(Ue,o,ve),Ue[o].A[u-1]=ee),xn([],O,Ye=>{if(Ye=As(ve,[Ye[0],null].concat(Ye.slice(1)),null,A,F),Ue[o].A===void 0?(Ye.da=u-1,Ue[o]=Ye):Ue[o].A[u-1]=Ye,Y.i.na)for(const se of Y.i.na)se.constructor.hasOwnProperty(o)||(se.constructor[o]=Ye);return[]}),[]})},_embind_register_class_class_property:(s,o,u,m,x,A,F,O)=>{o=Nt(o),A=tn(x,A),xn([],[s],Y=>{Y=Y[0];var ee=`${Y.name}.${o}`,ve={get(){$n(`Cannot access ${ee} due to unbound types`,[u])},enumerable:!0,configurable:!0};return ve.set=O?()=>{$n(`Cannot access ${ee} due to unbound types`,[u])}:()=>{throw new Ge(`${ee} is a read-only property`)},Object.defineProperty(Y.i.constructor,o,ve),xn([],[u],Ue=>{Ue=Ue[0];var Ye={get(){return Ue.fromWireType(A(m))},enumerable:!0};return O&&(O=tn(F,O),Ye.set=se=>{var xe=[];O(m,Ue.toWireType(xe,se)),Hr(xe)}),Object.defineProperty(Y.i.constructor,o,Ye),[]}),[]})},_embind_register_class_constructor:(s,o,u,m,x,A)=>{var F=Ts(o,u);x=tn(m,x),xn([],[s],O=>{O=O[0];var Y=`constructor ${O.name}`;if(O.i.X===void 0&&(O.i.X=[]),O.i.X[o-1]!==void 0)throw new Ge(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${O.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return O.i.X[o-1]=()=>{$n(`Cannot construct ${O.name} due to unbound types`,F)},xn([],F,ee=>(ee.splice(1,0,null),O.i.X[o-1]=As(Y,ee,null,x,A),[])),[]})},_embind_register_class_function:(s,o,u,m,x,A,F,O)=>{var Y=Ts(u,m);o=Nt(o),o=Ia(o),A=tn(x,A),xn([],[s],ee=>{function ve(){$n(`Cannot call ${Ue} due to unbound types`,Y)}ee=ee[0];var Ue=`${ee.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),O&&ee.i.lb.push(o);var Ye=ee.i.L,se=Ye[o];return se===void 0||se.A===void 0&&se.className!==ee.name&&se.da===u-2?(ve.da=u-2,ve.className=ee.name,Ye[o]=ve):(La(Ye,o,Ue),Ye[o].A[u-2]=ve),xn([],Y,xe=>(xe=As(Ue,xe,ee,A,F),Ye[o].A===void 0?(xe.da=u-2,Ye[o]=xe):Ye[o].A[u-2]=xe,[])),[]})},_embind_register_class_property:(s,o,u,m,x,A,F,O,Y,ee)=>{o=Nt(o),x=tn(m,x),xn([],[s],ve=>{ve=ve[0];var Ue=`${ve.name}.${o}`,Ye={get(){$n(`Cannot access ${Ue} due to unbound types`,[u,F])},enumerable:!0,configurable:!0};return Ye.set=Y?()=>$n(`Cannot access ${Ue} due to unbound types`,[u,F]):()=>{throw new Ge(Ue+" is a read-only property")},Object.defineProperty(ve.i.L,o,Ye),xn([],Y?[u,F]:[u],se=>{var xe=se[0],Te={get(){var ft=_l(this,ve,Ue+" getter");return xe.fromWireType(x(A,ft))},enumerable:!0};if(Y){Y=tn(O,Y);var nt=se[1];Te.set=function(ft){var mt=_l(this,ve,Ue+" setter"),Ft=[];Y(ee,mt,nt.toWireType(Ft,ft)),Hr(Ft)}}return Object.defineProperty(ve.i.L,o,Te),[]}),[]})},_embind_register_emval:s=>Vn(s,Wh),_embind_register_enum:(s,o,u,m)=>{function x(){}o=Nt(o),x.values={},Vn(s,{name:o,constructor:x,fromWireType:function(A){return this.constructor.values[A]},toWireType:(A,F)=>F.value,argPackAdvance:8,readValueFromPointer:Xh(o,u,m),K:null}),Pa(o,x)},_embind_register_enum_value:(s,o,u)=>{var m=Vr(s,"enum");o=Nt(o),s=m.constructor,m=Object.create(m.constructor.prototype,{value:{value:u},constructor:{value:Yn(`${m.name}_${o}`,function(){})}}),s.values[u]=m,s[o]=m},_embind_register_float:(s,o,u)=>{o=Nt(o),Vn(s,{name:o,fromWireType:m=>m,toWireType:(m,x)=>x,argPackAdvance:8,readValueFromPointer:jh(o,u),K:null})},_embind_register_function:(s,o,u,m,x,A)=>{var F=Ts(o,u);s=Nt(s),s=Ia(s),x=tn(m,x),Pa(s,function(){$n(`Cannot call ${s} due to unbound types`,F)},o-1),xn([],F,O=>(pl(s,As(s,[O[0],null].concat(O.slice(1)),null,x,A),o-1),[]))},_embind_register_integer:(s,o,u,m,x)=>{if(o=Nt(o),x===-1&&(x=4294967295),x=O=>O,m===0){var A=32-8*u;x=O=>O<<A>>>A}var F=o.includes("unsigned")?function(O,Y){return Y>>>0}:function(O,Y){return Y};Vn(s,{name:o,fromWireType:x,toWireType:F,argPackAdvance:8,readValueFromPointer:Yh(o,u,m!==0),K:null})},_embind_register_memory_view:(s,o,u)=>{function m(A){return new x(fe.buffer,Z[A+4>>2],Z[A>>2])}var x=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][o];u=Nt(u),Vn(s,{name:u,fromWireType:m,argPackAdvance:8,readValueFromPointer:m},{Ob:!0})},_embind_register_std_string:(s,o)=>{o=Nt(o);var u=o==="std::string";Vn(s,{name:o,fromWireType:function(m){var x=Z[m>>2],A=m+4;if(u)for(var F=A,O=0;O<=x;++O){var Y=A+O;if(O==x||J[Y]==0){if(F=F?de(J,F,Y-F):"",ee===void 0)var ee=F;else ee+="\0",ee+=F;F=Y+1}}else{for(ee=Array(x),O=0;O<x;++O)ee[O]=String.fromCharCode(J[A+O]);ee=ee.join("")}return Zn(m),ee},toWireType:function(m,x){x instanceof ArrayBuffer&&(x=new Uint8Array(x));var A=typeof x=="string";if(!(A||x instanceof Uint8Array||x instanceof Uint8ClampedArray||x instanceof Int8Array))throw new Ge("Cannot pass non-string to std::string");var F=u&&A?Me(x):x.length,O=Ds(4+F+1),Y=O+4;if(Z[O>>2]=F,u&&A)De(x,J,Y,F+1);else if(A)for(A=0;A<F;++A){var ee=x.charCodeAt(A);if(255<ee)throw Zn(Y),new Ge("String has UTF-16 code units that do not fit in 8 bits");J[Y+A]=ee}else for(A=0;A<F;++A)J[Y+A]=x[A];return m!==null&&m.push(Zn,O),O},argPackAdvance:8,readValueFromPointer:kr,K(m){Zn(m)}})},_embind_register_std_wstring:(s,o,u)=>{if(u=Nt(u),o===2)var m=qh,x=Kh,A=$h,F=O=>Ee[O>>1];else o===4&&(m=Zh,x=Jh,A=Qh,F=O=>Z[O>>2]);Vn(s,{name:u,fromWireType:O=>{for(var Y=Z[O>>2],ee,ve=O+4,Ue=0;Ue<=Y;++Ue){var Ye=O+4+Ue*o;(Ue==Y||F(Ye)==0)&&(ve=m(ve,Ye-ve),ee===void 0?ee=ve:(ee+="\0",ee+=ve),ve=Ye+o)}return Zn(O),ee},toWireType:(O,Y)=>{if(typeof Y!="string")throw new Ge(`Cannot pass non-string to C++ string type ${u}`);var ee=A(Y),ve=Ds(4+ee+o);return Z[ve>>2]=ee/o,x(Y,ve+4,ee+o),O!==null&&O.push(Zn,ve),ve},argPackAdvance:8,readValueFromPointer:kr,K(O){Zn(O)}})},_embind_register_value_object:(s,o,u,m,x,A)=>{ys[s]={name:Nt(o),Na:tn(u,m),N:tn(x,A),$a:[]}},_embind_register_value_object_field:(s,o,u,m,x,A,F,O,Y,ee)=>{ys[s].$a.push({Hb:Nt(o),Nb:u,Lb:tn(m,x),Mb:A,Zb:F,Yb:tn(O,Y),$b:ee})},_embind_register_void:(s,o)=>{o=Nt(o),Vn(s,{yc:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:()=>{}})},_emscripten_get_now_is_monotonic:()=>1,_emscripten_memcpy_js:(s,o,u)=>J.copyWithin(s,o,o+u),_emscripten_throw_longjmp:()=>{throw 1/0},_emval_as:(s,o,u)=>(s=Kt(s),o=Vr(o,"emval::as"),yl(o,u,s)),_emval_call_method:(s,o,u,m,x)=>(s=Na[s],o=Kt(o),u=xl(u),s(o,o[u],m,x)),_emval_decref:Da,_emval_get_method_caller:(s,o,u)=>{var m=nf(s,o),x=m.shift();s--;var A=Array(s);return o=`methodCaller<(${m.map(F=>F.name).join(", ")}) => ${x.name}>`,tf(Yn(o,(F,O,Y,ee)=>{for(var ve=0,Ue=0;Ue<s;++Ue)A[Ue]=m[Ue].readValueFromPointer(ee+ve),ve+=m[Ue].argPackAdvance;return F=u===1?rf(O,A):O.apply(F,A),yl(x,Y,F)}))},_emval_get_property:(s,o)=>(s=Kt(s),o=Kt(o),yn(s[o])),_emval_incref:s=>{9<s&&(vn[s+1]+=1)},_emval_new_array:()=>yn([]),_emval_new_cstring:s=>yn(xl(s)),_emval_new_object:()=>yn({}),_emval_run_destructors:s=>{var o=Kt(s);Hr(o),Da(s)},_emval_set_property:(s,o,u)=>{s=Kt(s),o=Kt(o),u=Kt(u),s[o]=u},_emval_take_value:(s,o)=>(s=Vr(s,"_emval_take_value"),s=s.readValueFromPointer(o),yn(s)),_gmtime_js:function(s,o,u){s=new Date(1e3*(o+2097152>>>0<4194305-!!s?(s>>>0)+4294967296*o:NaN)),K[u>>2]=s.getUTCSeconds(),K[u+4>>2]=s.getUTCMinutes(),K[u+8>>2]=s.getUTCHours(),K[u+12>>2]=s.getUTCDate(),K[u+16>>2]=s.getUTCMonth(),K[u+20>>2]=s.getUTCFullYear()-1900,K[u+24>>2]=s.getUTCDay(),K[u+28>>2]=(s.getTime()-Date.UTC(s.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(s,o,u){s=new Date(1e3*(o+2097152>>>0<4194305-!!s?(s>>>0)+4294967296*o:NaN)),K[u>>2]=s.getSeconds(),K[u+4>>2]=s.getMinutes(),K[u+8>>2]=s.getHours(),K[u+12>>2]=s.getDate(),K[u+16>>2]=s.getMonth(),K[u+20>>2]=s.getFullYear()-1900,K[u+24>>2]=s.getDay(),K[u+28>>2]=(Wr(s.getFullYear())?sf:af)[s.getMonth()]+s.getDate()-1|0,K[u+36>>2]=-(60*s.getTimezoneOffset()),o=new Date(s.getFullYear(),6,1).getTimezoneOffset();var m=new Date(s.getFullYear(),0,1).getTimezoneOffset();K[u+32>>2]=(o!=m&&s.getTimezoneOffset()==Math.min(m,o))|0},_tzset_js:(s,o,u,m)=>{var x=new Date().getFullYear(),A=new Date(x,0,1),F=new Date(x,6,1);x=A.getTimezoneOffset();var O=F.getTimezoneOffset();Z[s>>2]=60*Math.max(x,O),K[o>>2]=+(x!=O),s=Y=>Y.toLocaleTimeString(void 0,{hour12:!1,timeZoneName:"short"}).split(" ")[1],A=s(A),F=s(F),O<x?(De(A,J,u,17),De(F,J,m,17)):(De(A,J,m,17),De(F,J,u,17))},emscripten_asm_const_int:(s,o,u)=>{Fa.length=0;for(var m;m=J[o++];){var x=m!=105;x&=m!=112,u+=x&&u%8?4:0,Fa.push(m==112?Z[u>>2]:m==105?K[u>>2]:Ce[u>>3]),u+=x?8:4}return be[s](...Fa)},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_glActiveTexture:s=>j.activeTexture(s),emscripten_glAttachShader:(s,o)=>{j.attachShader(Dn[s],Un[o])},emscripten_glBindAttribLocation:(s,o,u)=>{j.bindAttribLocation(Dn[s],o,u?de(J,u):"")},emscripten_glBindBuffer:(s,o)=>{s==35051?j.Ia=o:s==35052&&(j.ea=o),j.bindBuffer(s,ws[o])},emscripten_glBindFramebuffer:Tl,emscripten_glBindRenderbuffer:(s,o)=>{j.bindRenderbuffer(s,Xr[o])},emscripten_glBindSampler:(s,o)=>{j.bindSampler(s,Zi[o])},emscripten_glBindTexture:(s,o)=>{j.bindTexture(s,$i[o])},emscripten_glBindVertexArray:wl,emscripten_glBindVertexArrayOES:wl,emscripten_glBlendColor:(s,o,u,m)=>j.blendColor(s,o,u,m),emscripten_glBlendEquation:s=>j.blendEquation(s),emscripten_glBlendFunc:(s,o)=>j.blendFunc(s,o),emscripten_glBlitFramebuffer:(s,o,u,m,x,A,F,O,Y,ee)=>j.blitFramebuffer(s,o,u,m,x,A,F,O,Y,ee),emscripten_glBufferData:(s,o,u,m)=>{2<=Ct.version?u&&o?j.bufferData(s,J,m,u,o):j.bufferData(s,o,m):j.bufferData(s,u?J.subarray(u,u+o):o,m)},emscripten_glBufferSubData:(s,o,u,m)=>{2<=Ct.version?u&&j.bufferSubData(s,o,J,m,u):j.bufferSubData(s,o,J.subarray(m,m+u))},emscripten_glCheckFramebufferStatus:s=>j.checkFramebufferStatus(s),emscripten_glClear:s=>j.clear(s),emscripten_glClearColor:(s,o,u,m)=>j.clearColor(s,o,u,m),emscripten_glClearStencil:s=>j.clearStencil(s),emscripten_glClientWaitSync:(s,o,u,m)=>j.clientWaitSync(Ti[s],o,(u>>>0)+4294967296*m),emscripten_glColorMask:(s,o,u,m)=>{j.colorMask(!!s,!!o,!!u,!!m)},emscripten_glCompileShader:s=>{j.compileShader(Un[s])},emscripten_glCompressedTexImage2D:(s,o,u,m,x,A,F,O)=>{2<=Ct.version?j.ea||!F?j.compressedTexImage2D(s,o,u,m,x,A,F,O):j.compressedTexImage2D(s,o,u,m,x,A,J,O,F):j.compressedTexImage2D(s,o,u,m,x,A,O?J.subarray(O,O+F):null)},emscripten_glCompressedTexSubImage2D:(s,o,u,m,x,A,F,O,Y)=>{2<=Ct.version?j.ea||!O?j.compressedTexSubImage2D(s,o,u,m,x,A,F,O,Y):j.compressedTexSubImage2D(s,o,u,m,x,A,F,J,Y,O):j.compressedTexSubImage2D(s,o,u,m,x,A,F,Y?J.subarray(Y,Y+O):null)},emscripten_glCopyTexSubImage2D:(s,o,u,m,x,A,F,O)=>j.copyTexSubImage2D(s,o,u,m,x,A,F,O),emscripten_glCreateProgram:()=>{var s=jr(Dn),o=j.createProgram();return o.name=s,o.xa=o.va=o.wa=0,o.Qa=1,Dn[s]=o,s},emscripten_glCreateShader:s=>{var o=jr(Un);return Un[o]=j.createShader(s),o},emscripten_glCullFace:s=>j.cullFace(s),emscripten_glDeleteBuffers:(s,o)=>{for(var u=0;u<s;u++){var m=K[o+4*u>>2],x=ws[m];x&&(j.deleteBuffer(x),x.name=0,ws[m]=null,m==j.Ia&&(j.Ia=0),m==j.ea&&(j.ea=0))}},emscripten_glDeleteFramebuffers:(s,o)=>{for(var u=0;u<s;++u){var m=K[o+4*u>>2],x=Rs[m];x&&(j.deleteFramebuffer(x),x.name=0,Rs[m]=null)}},emscripten_glDeleteProgram:s=>{if(s){var o=Dn[s];o?(j.deleteProgram(o),o.name=0,Dn[s]=null):Rt||=1281}},emscripten_glDeleteRenderbuffers:(s,o)=>{for(var u=0;u<s;u++){var m=K[o+4*u>>2],x=Xr[m];x&&(j.deleteRenderbuffer(x),x.name=0,Xr[m]=null)}},emscripten_glDeleteSamplers:(s,o)=>{for(var u=0;u<s;u++){var m=K[o+4*u>>2],x=Zi[m];x&&(j.deleteSampler(x),x.name=0,Zi[m]=null)}},emscripten_glDeleteShader:s=>{if(s){var o=Un[s];o?(j.deleteShader(o),Un[s]=null):Rt||=1281}},emscripten_glDeleteSync:s=>{if(s){var o=Ti[s];o?(j.deleteSync(o),o.name=0,Ti[s]=null):Rt||=1281}},emscripten_glDeleteTextures:(s,o)=>{for(var u=0;u<s;u++){var m=K[o+4*u>>2],x=$i[m];x&&(j.deleteTexture(x),x.name=0,$i[m]=null)}},emscripten_glDeleteVertexArrays:Rl,emscripten_glDeleteVertexArraysOES:Rl,emscripten_glDepthMask:s=>{j.depthMask(!!s)},emscripten_glDisable:s=>j.disable(s),emscripten_glDisableVertexAttribArray:s=>{j.disableVertexAttribArray(s)},emscripten_glDrawArrays:(s,o,u)=>{j.drawArrays(s,o,u)},emscripten_glDrawArraysInstanced:(s,o,u,m)=>{j.drawArraysInstanced(s,o,u,m)},emscripten_glDrawArraysInstancedBaseInstanceWEBGL:(s,o,u,m,x)=>{j.Ya.drawArraysInstancedBaseInstanceWEBGL(s,o,u,m,x)},emscripten_glDrawBuffers:(s,o)=>{for(var u=Ls[s],m=0;m<s;m++)u[m]=K[o+4*m>>2];j.drawBuffers(u)},emscripten_glDrawElements:(s,o,u,m)=>{j.drawElements(s,o,u,m)},emscripten_glDrawElementsInstanced:(s,o,u,m,x)=>{j.drawElementsInstanced(s,o,u,m,x)},emscripten_glDrawElementsInstancedBaseVertexBaseInstanceWEBGL:(s,o,u,m,x,A,F)=>{j.Ya.drawElementsInstancedBaseVertexBaseInstanceWEBGL(s,o,u,m,x,A,F)},emscripten_glDrawRangeElements:(s,o,u,m,x,A)=>{j.drawElements(s,m,x,A)},emscripten_glEnable:s=>j.enable(s),emscripten_glEnableVertexAttribArray:s=>{j.enableVertexAttribArray(s)},emscripten_glFenceSync:(s,o)=>(s=j.fenceSync(s,o))?(o=jr(Ti),s.name=o,Ti[o]=s,o):0,emscripten_glFinish:()=>j.finish(),emscripten_glFlush:()=>j.flush(),emscripten_glFramebufferRenderbuffer:(s,o,u,m)=>{j.framebufferRenderbuffer(s,o,u,Xr[m])},emscripten_glFramebufferTexture2D:(s,o,u,m,x)=>{j.framebufferTexture2D(s,o,u,$i[m],x)},emscripten_glFrontFace:s=>j.frontFace(s),emscripten_glGenBuffers:(s,o)=>{Ji(s,o,"createBuffer",ws)},emscripten_glGenFramebuffers:(s,o)=>{Ji(s,o,"createFramebuffer",Rs)},emscripten_glGenRenderbuffers:(s,o)=>{Ji(s,o,"createRenderbuffer",Xr)},emscripten_glGenSamplers:(s,o)=>{Ji(s,o,"createSampler",Zi)},emscripten_glGenTextures:(s,o)=>{Ji(s,o,"createTexture",$i)},emscripten_glGenVertexArrays:Cl,emscripten_glGenVertexArraysOES:Cl,emscripten_glGenerateMipmap:s=>j.generateMipmap(s),emscripten_glGetBufferParameteriv:(s,o,u)=>{u?K[u>>2]=j.getBufferParameter(s,o):Rt||=1281},emscripten_glGetError:()=>{var s=j.getError()||Rt;return Rt=0,s},emscripten_glGetFramebufferAttachmentParameteriv:(s,o,u,m)=>{s=j.getFramebufferAttachmentParameter(s,o,u),(s instanceof WebGLRenderbuffer||s instanceof WebGLTexture)&&(s=s.name|0),K[m>>2]=s},emscripten_glGetIntegerv:Ll,emscripten_glGetProgramInfoLog:(s,o,u,m)=>{s=j.getProgramInfoLog(Dn[s]),s===null&&(s="(unknown error)"),o=0<o&&m?De(s,J,m,o):0,u&&(K[u>>2]=o)},emscripten_glGetProgramiv:(s,o,u)=>{if(u)if(s>=El)Rt||=1281;else if(s=Dn[s],o==35716)s=j.getProgramInfoLog(s),s===null&&(s="(unknown error)"),K[u>>2]=s.length+1;else if(o==35719){if(!s.xa)for(o=0;o<j.getProgramParameter(s,35718);++o)s.xa=Math.max(s.xa,j.getActiveUniform(s,o).name.length+1);K[u>>2]=s.xa}else if(o==35722){if(!s.va)for(o=0;o<j.getProgramParameter(s,35721);++o)s.va=Math.max(s.va,j.getActiveAttrib(s,o).name.length+1);K[u>>2]=s.va}else if(o==35381){if(!s.wa)for(o=0;o<j.getProgramParameter(s,35382);++o)s.wa=Math.max(s.wa,j.getActiveUniformBlockName(s,o).length+1);K[u>>2]=s.wa}else K[u>>2]=j.getProgramParameter(s,o);else Rt||=1281},emscripten_glGetRenderbufferParameteriv:(s,o,u)=>{u?K[u>>2]=j.getRenderbufferParameter(s,o):Rt||=1281},emscripten_glGetShaderInfoLog:(s,o,u,m)=>{s=j.getShaderInfoLog(Un[s]),s===null&&(s="(unknown error)"),o=0<o&&m?De(s,J,m,o):0,u&&(K[u>>2]=o)},emscripten_glGetShaderPrecisionFormat:(s,o,u,m)=>{s=j.getShaderPrecisionFormat(s,o),K[u>>2]=s.rangeMin,K[u+4>>2]=s.rangeMax,K[m>>2]=s.precision},emscripten_glGetShaderiv:(s,o,u)=>{u?o==35716?(s=j.getShaderInfoLog(Un[s]),s===null&&(s="(unknown error)"),K[u>>2]=s?s.length+1:0):o==35720?(s=j.getShaderSource(Un[s]),K[u>>2]=s?s.length+1:0):K[u>>2]=j.getShaderParameter(Un[s],o):Rt||=1281},emscripten_glGetString:s=>{var o=bl[s];if(!o){switch(s){case 7939:o=Yr(Va().join(" "));break;case 7936:case 7937:case 37445:case 37446:(o=j.getParameter(s))||(Rt||=1280),o=o?Yr(o):0;break;case 7938:o=j.getParameter(7938),o=2<=Ct.version?`OpenGL ES 3.0 (${o})`:`OpenGL ES 2.0 (${o})`,o=Yr(o);break;case 35724:o=j.getParameter(35724);var u=o.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);u!==null&&(u[1].length==3&&(u[1]+="0"),o=`OpenGL ES GLSL ES ${u[1]} (${o})`),o=Yr(o);break;default:Rt||=1280}bl[s]=o}return o},emscripten_glGetStringi:(s,o)=>{if(2>Ct.version)return Rt||=1282,0;var u=Sl[s];return u?0>o||o>=u.length?(Rt||=1281,0):u[o]:s===7939?(u=Va().map(Yr),u=Sl[s]=u,0>o||o>=u.length?(Rt||=1281,0):u[o]):(Rt||=1280,0)},emscripten_glGetUniformLocation:(s,o)=>{if(o=o?de(J,o):"",s=Dn[s]){var u=s,m=u.la,x=u.sb,A;if(!m)for(u.la=m={},u.rb={},A=0;A<j.getProgramParameter(u,35718);++A){var F=j.getActiveUniform(u,A),O=F.name;F=F.size;var Y=Pl(O);Y=0<Y?O.slice(0,Y):O;var ee=u.Qa;for(u.Qa+=F,x[Y]=[F,ee],O=0;O<F;++O)m[ee]=O,u.rb[ee++]=Y}if(u=s.la,m=0,x=o,A=Pl(o),0<A&&(m=parseInt(o.slice(A+1))>>>0,x=o.slice(0,A)),(x=s.sb[x])&&m<x[0]&&(m+=x[1],u[m]=u[m]||j.getUniformLocation(s,o)))return m}else Rt||=1281;return-1},emscripten_glInvalidateFramebuffer:(s,o,u)=>{for(var m=Ls[o],x=0;x<o;x++)m[x]=K[u+4*x>>2];j.invalidateFramebuffer(s,m)},emscripten_glInvalidateSubFramebuffer:(s,o,u,m,x,A,F)=>{for(var O=Ls[o],Y=0;Y<o;Y++)O[Y]=K[u+4*Y>>2];j.invalidateSubFramebuffer(s,O,m,x,A,F)},emscripten_glIsSync:s=>j.isSync(Ti[s]),emscripten_glIsTexture:s=>(s=$i[s])?j.isTexture(s):0,emscripten_glLineWidth:s=>j.lineWidth(s),emscripten_glLinkProgram:s=>{s=Dn[s],j.linkProgram(s),s.la=0,s.sb={}},emscripten_glMultiDrawArraysInstancedBaseInstanceWEBGL:(s,o,u,m,x,A)=>{j.fb.multiDrawArraysInstancedBaseInstanceWEBGL(s,K,o>>2,K,u>>2,K,m>>2,Z,x>>2,A)},emscripten_glMultiDrawElementsInstancedBaseVertexBaseInstanceWEBGL:(s,o,u,m,x,A,F,O)=>{j.fb.multiDrawElementsInstancedBaseVertexBaseInstanceWEBGL(s,K,o>>2,u,K,m>>2,K,x>>2,K,A>>2,Z,F>>2,O)},emscripten_glPixelStorei:(s,o)=>{s==3317?Ba=o:s==3314&&(Al=o),j.pixelStorei(s,o)},emscripten_glReadBuffer:s=>j.readBuffer(s),emscripten_glReadPixels:(s,o,u,m,x,A,F)=>{if(2<=Ct.version)if(j.Ia)j.readPixels(s,o,u,m,x,A,F);else{var O=Ps(A);F>>>=31-Math.clz32(O.BYTES_PER_ELEMENT),j.readPixels(s,o,u,m,x,A,O,F)}else(O=Ga(A,x,u,m,F))?j.readPixels(s,o,u,m,x,A,O):Rt||=1280},emscripten_glRenderbufferStorage:(s,o,u,m)=>j.renderbufferStorage(s,o,u,m),emscripten_glRenderbufferStorageMultisample:(s,o,u,m,x)=>j.renderbufferStorageMultisample(s,o,u,m,x),emscripten_glSamplerParameteri:(s,o,u)=>{j.samplerParameteri(Zi[s],o,u)},emscripten_glSamplerParameteriv:(s,o,u)=>{j.samplerParameteri(Zi[s],o,K[u>>2])},emscripten_glScissor:(s,o,u,m)=>j.scissor(s,o,u,m),emscripten_glShaderSource:(s,o,u,m)=>{for(var x="",A=0;A<o;++A){var F=(F=Z[u+4*A>>2])?de(J,F,m?Z[m+4*A>>2]:void 0):"";x+=F}j.shaderSource(Un[s],x)},emscripten_glStencilFunc:(s,o,u)=>j.stencilFunc(s,o,u),emscripten_glStencilFuncSeparate:(s,o,u,m)=>j.stencilFuncSeparate(s,o,u,m),emscripten_glStencilMask:s=>j.stencilMask(s),emscripten_glStencilMaskSeparate:(s,o)=>j.stencilMaskSeparate(s,o),emscripten_glStencilOp:(s,o,u)=>j.stencilOp(s,o,u),emscripten_glStencilOpSeparate:(s,o,u,m)=>j.stencilOpSeparate(s,o,u,m),emscripten_glTexImage2D:(s,o,u,m,x,A,F,O,Y)=>{if(2<=Ct.version){if(j.ea){j.texImage2D(s,o,u,m,x,A,F,O,Y);return}if(Y){var ee=Ps(O);Y>>>=31-Math.clz32(ee.BYTES_PER_ELEMENT),j.texImage2D(s,o,u,m,x,A,F,O,ee,Y);return}}ee=Y?Ga(O,F,m,x,Y):null,j.texImage2D(s,o,u,m,x,A,F,O,ee)},emscripten_glTexParameterf:(s,o,u)=>j.texParameterf(s,o,u),emscripten_glTexParameterfv:(s,o,u)=>{j.texParameterf(s,o,ie[u>>2])},emscripten_glTexParameteri:(s,o,u)=>j.texParameteri(s,o,u),emscripten_glTexParameteriv:(s,o,u)=>{j.texParameteri(s,o,K[u>>2])},emscripten_glTexStorage2D:(s,o,u,m,x)=>j.texStorage2D(s,o,u,m,x),emscripten_glTexSubImage2D:(s,o,u,m,x,A,F,O,Y)=>{if(2<=Ct.version){if(j.ea){j.texSubImage2D(s,o,u,m,x,A,F,O,Y);return}if(Y){var ee=Ps(O);j.texSubImage2D(s,o,u,m,x,A,F,O,ee,Y>>>31-Math.clz32(ee.BYTES_PER_ELEMENT));return}}Y=Y?Ga(O,F,x,A,Y):null,j.texSubImage2D(s,o,u,m,x,A,F,O,Y)},emscripten_glUniform1f:(s,o)=>{j.uniform1f(Mt(s),o)},emscripten_glUniform1fv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform1fv(Mt(s),ie,u>>2,o);else{if(288>=o)for(var m=hi[o],x=0;x<o;++x)m[x]=ie[u+4*x>>2];else m=ie.subarray(u>>2,u+4*o>>2);j.uniform1fv(Mt(s),m)}},emscripten_glUniform1i:(s,o)=>{j.uniform1i(Mt(s),o)},emscripten_glUniform1iv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform1iv(Mt(s),K,u>>2,o);else{if(288>=o)for(var m=qr[o],x=0;x<o;++x)m[x]=K[u+4*x>>2];else m=K.subarray(u>>2,u+4*o>>2);j.uniform1iv(Mt(s),m)}},emscripten_glUniform2f:(s,o,u)=>{j.uniform2f(Mt(s),o,u)},emscripten_glUniform2fv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform2fv(Mt(s),ie,u>>2,2*o);else{if(144>=o)for(var m=hi[2*o],x=0;x<2*o;x+=2)m[x]=ie[u+4*x>>2],m[x+1]=ie[u+(4*x+4)>>2];else m=ie.subarray(u>>2,u+8*o>>2);j.uniform2fv(Mt(s),m)}},emscripten_glUniform2i:(s,o,u)=>{j.uniform2i(Mt(s),o,u)},emscripten_glUniform2iv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform2iv(Mt(s),K,u>>2,2*o);else{if(144>=o)for(var m=qr[2*o],x=0;x<2*o;x+=2)m[x]=K[u+4*x>>2],m[x+1]=K[u+(4*x+4)>>2];else m=K.subarray(u>>2,u+8*o>>2);j.uniform2iv(Mt(s),m)}},emscripten_glUniform3f:(s,o,u,m)=>{j.uniform3f(Mt(s),o,u,m)},emscripten_glUniform3fv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform3fv(Mt(s),ie,u>>2,3*o);else{if(96>=o)for(var m=hi[3*o],x=0;x<3*o;x+=3)m[x]=ie[u+4*x>>2],m[x+1]=ie[u+(4*x+4)>>2],m[x+2]=ie[u+(4*x+8)>>2];else m=ie.subarray(u>>2,u+12*o>>2);j.uniform3fv(Mt(s),m)}},emscripten_glUniform3i:(s,o,u,m)=>{j.uniform3i(Mt(s),o,u,m)},emscripten_glUniform3iv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform3iv(Mt(s),K,u>>2,3*o);else{if(96>=o)for(var m=qr[3*o],x=0;x<3*o;x+=3)m[x]=K[u+4*x>>2],m[x+1]=K[u+(4*x+4)>>2],m[x+2]=K[u+(4*x+8)>>2];else m=K.subarray(u>>2,u+12*o>>2);j.uniform3iv(Mt(s),m)}},emscripten_glUniform4f:(s,o,u,m,x)=>{j.uniform4f(Mt(s),o,u,m,x)},emscripten_glUniform4fv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform4fv(Mt(s),ie,u>>2,4*o);else{if(72>=o){var m=hi[4*o],x=ie;u>>=2;for(var A=0;A<4*o;A+=4){var F=u+A;m[A]=x[F],m[A+1]=x[F+1],m[A+2]=x[F+2],m[A+3]=x[F+3]}}else m=ie.subarray(u>>2,u+16*o>>2);j.uniform4fv(Mt(s),m)}},emscripten_glUniform4i:(s,o,u,m,x)=>{j.uniform4i(Mt(s),o,u,m,x)},emscripten_glUniform4iv:(s,o,u)=>{if(2<=Ct.version)o&&j.uniform4iv(Mt(s),K,u>>2,4*o);else{if(72>=o)for(var m=qr[4*o],x=0;x<4*o;x+=4)m[x]=K[u+4*x>>2],m[x+1]=K[u+(4*x+4)>>2],m[x+2]=K[u+(4*x+8)>>2],m[x+3]=K[u+(4*x+12)>>2];else m=K.subarray(u>>2,u+16*o>>2);j.uniform4iv(Mt(s),m)}},emscripten_glUniformMatrix2fv:(s,o,u,m)=>{if(2<=Ct.version)o&&j.uniformMatrix2fv(Mt(s),!!u,ie,m>>2,4*o);else{if(72>=o)for(var x=hi[4*o],A=0;A<4*o;A+=4)x[A]=ie[m+4*A>>2],x[A+1]=ie[m+(4*A+4)>>2],x[A+2]=ie[m+(4*A+8)>>2],x[A+3]=ie[m+(4*A+12)>>2];else x=ie.subarray(m>>2,m+16*o>>2);j.uniformMatrix2fv(Mt(s),!!u,x)}},emscripten_glUniformMatrix3fv:(s,o,u,m)=>{if(2<=Ct.version)o&&j.uniformMatrix3fv(Mt(s),!!u,ie,m>>2,9*o);else{if(32>=o)for(var x=hi[9*o],A=0;A<9*o;A+=9)x[A]=ie[m+4*A>>2],x[A+1]=ie[m+(4*A+4)>>2],x[A+2]=ie[m+(4*A+8)>>2],x[A+3]=ie[m+(4*A+12)>>2],x[A+4]=ie[m+(4*A+16)>>2],x[A+5]=ie[m+(4*A+20)>>2],x[A+6]=ie[m+(4*A+24)>>2],x[A+7]=ie[m+(4*A+28)>>2],x[A+8]=ie[m+(4*A+32)>>2];else x=ie.subarray(m>>2,m+36*o>>2);j.uniformMatrix3fv(Mt(s),!!u,x)}},emscripten_glUniformMatrix4fv:(s,o,u,m)=>{if(2<=Ct.version)o&&j.uniformMatrix4fv(Mt(s),!!u,ie,m>>2,16*o);else{if(18>=o){var x=hi[16*o],A=ie;m>>=2;for(var F=0;F<16*o;F+=16){var O=m+F;x[F]=A[O],x[F+1]=A[O+1],x[F+2]=A[O+2],x[F+3]=A[O+3],x[F+4]=A[O+4],x[F+5]=A[O+5],x[F+6]=A[O+6],x[F+7]=A[O+7],x[F+8]=A[O+8],x[F+9]=A[O+9],x[F+10]=A[O+10],x[F+11]=A[O+11],x[F+12]=A[O+12],x[F+13]=A[O+13],x[F+14]=A[O+14],x[F+15]=A[O+15]}}else x=ie.subarray(m>>2,m+64*o>>2);j.uniformMatrix4fv(Mt(s),!!u,x)}},emscripten_glUseProgram:s=>{s=Dn[s],j.useProgram(s),j.Db=s},emscripten_glVertexAttrib1f:(s,o)=>j.vertexAttrib1f(s,o),emscripten_glVertexAttrib2fv:(s,o)=>{j.vertexAttrib2f(s,ie[o>>2],ie[o+4>>2])},emscripten_glVertexAttrib3fv:(s,o)=>{j.vertexAttrib3f(s,ie[o>>2],ie[o+4>>2],ie[o+8>>2])},emscripten_glVertexAttrib4fv:(s,o)=>{j.vertexAttrib4f(s,ie[o>>2],ie[o+4>>2],ie[o+8>>2],ie[o+12>>2])},emscripten_glVertexAttribDivisor:(s,o)=>{j.vertexAttribDivisor(s,o)},emscripten_glVertexAttribIPointer:(s,o,u,m,x)=>{j.vertexAttribIPointer(s,o,u,m,x)},emscripten_glVertexAttribPointer:(s,o,u,m,x,A)=>{j.vertexAttribPointer(s,o,u,!!m,x,A)},emscripten_glViewport:(s,o,u,m)=>j.viewport(s,o,u,m),emscripten_glWaitSync:(s,o,u,m)=>{j.waitSync(Ti[s],o,(u>>>0)+4294967296*m)},emscripten_resize_heap:s=>{var o=J.length;if(s>>>=0,2147483648<s)return!1;for(var u=1;4>=u;u*=2){var m=o*(1+.2/u);m=Math.min(m,s+100663296);var x=Math;m=Math.max(s,m);e:{x=(x.min.call(x,2147483648,m+(65536-m%65536)%65536)-ce.buffer.byteLength+65535)/65536;try{ce.grow(x),We();var A=1;break e}catch{}A=void 0}if(A)return!0}return!1},emscripten_webgl_get_current_context:()=>Ct?Ct.handle:0,emscripten_webgl_make_context_current:s=>za(s)?0:-5,environ_get:(s,o)=>{var u=0;return Il().forEach((m,x)=>{var A=o+u;for(x=Z[s+4*x>>2]=A,A=0;A<m.length;++A)fe[x++]=m.charCodeAt(A);fe[x]=0,u+=m.length+1}),0},environ_sizes_get:(s,o)=>{var u=Il();Z[s>>2]=u.length;var m=0;return u.forEach(x=>m+=x.length+1),Z[o>>2]=m,0},fd_close:function(s){try{var o=oe(s);if(o.U===null)throw new Ve(8);o.Ka&&(o.Ka=null);try{o.m.close&&o.m.close(o)}catch(u){throw u}finally{xt[o.U]=null}return o.U=null,0}catch(u){if(typeof In>"u"||u.name!=="ErrnoError")throw u;return u.Y}},fd_read:function(s,o,u,m){try{e:{var x=oe(s);s=o;for(var A,F=o=0;F<u;F++){var O=Z[s>>2],Y=Z[s+4>>2];s+=8;var ee=x,ve=A,Ue=fe;if(0>Y||0>ve)throw new Ve(28);if(ee.U===null)throw new Ve(8);if((ee.flags&2097155)===1)throw new Ve(8);if((ee.node.mode&61440)===16384)throw new Ve(31);if(!ee.m.read)throw new Ve(28);var Ye=typeof ve<"u";if(!Ye)ve=ee.position;else if(!ee.seekable)throw new Ve(70);var se=ee.m.read(ee,Ue,O,Y,ve);Ye||(ee.position+=se);var xe=se;if(0>xe){var Te=-1;break e}if(o+=xe,xe<Y)break;typeof A<"u"&&(A+=xe)}Te=o}return Z[m>>2]=Te,0}catch(nt){if(typeof In>"u"||nt.name!=="ErrnoError")throw nt;return nt.Y}},fd_seek:function(s,o,u,m,x){o=u+2097152>>>0<4194305-!!o?(o>>>0)+4294967296*u:NaN;try{if(isNaN(o))return 61;var A=oe(s);return Ht(A,o,m),ge=[A.position>>>0,(re=A.position,1<=+Math.abs(re)?0<re?+Math.floor(re/4294967296)>>>0:~~+Math.ceil((re-+(~~re>>>0))/4294967296)>>>0:0)],K[x>>2]=ge[0],K[x+4>>2]=ge[1],A.Ka&&o===0&&m===0&&(A.Ka=null),0}catch(F){if(typeof In>"u"||F.name!=="ErrnoError")throw F;return F.Y}},fd_write:function(s,o,u,m){try{e:{var x=oe(s);s=o;for(var A,F=o=0;F<u;F++){var O=Z[s>>2],Y=Z[s+4>>2];s+=8;var ee=x,ve=O,Ue=Y,Ye=A,se=fe;if(0>Ue||0>Ye)throw new Ve(28);if(ee.U===null)throw new Ve(8);if((ee.flags&2097155)===0)throw new Ve(8);if((ee.node.mode&61440)===16384)throw new Ve(31);if(!ee.m.write)throw new Ve(28);ee.seekable&&ee.flags&1024&&Ht(ee,0,2);var xe=typeof Ye<"u";if(!xe)Ye=ee.position;else if(!ee.seekable)throw new Ve(70);var Te=ee.m.write(ee,se,ve,Ue,Ye,void 0);xe||(ee.position+=Te);var nt=Te;if(0>nt){var ft=-1;break e}o+=nt,typeof A<"u"&&(A+=nt)}ft=o}return Z[m>>2]=ft,0}catch(mt){if(typeof In>"u"||mt.name!=="ErrnoError")throw mt;return mt.Y}},glBindFramebuffer:Tl,glGetIntegerv:Ll,invoke_ii:mf,invoke_iii:Ef,invoke_iiii:_f,invoke_iiiii:Af,invoke_iiiiii:wf,invoke_iiiiiii:Mf,invoke_iiiiiiiiii:Sf,invoke_v:xf,invoke_vi:gf,invoke_vii:pf,invoke_viii:vf,invoke_viiii:yf,invoke_viiiiii:Rf,invoke_viiiiiii:bf,invoke_viiiiiiii:Tf,isWindowsBrowser:function(){return-1<navigator.platform.indexOf("Win")},strftime:Nl,strftime_l:(s,o,u,m)=>Nl(s,o,u,m)},vt=(function(){function s(u){return vt=u.exports,ce=vt.memory,We(),ml=vt.__indirect_function_table,Qe.unshift(vt.__wasm_call_ctors),Ze--,v.monitorRunDependencies?.(Ze),Ze==0&&ne&&(u=ne,ne=null,u()),vt}var o={env:Ol,wasi_snapshot_preview1:Ol};if(Ze++,v.monitorRunDependencies?.(Ze),v.instantiateWasm)try{return v.instantiateWasm(o,s)}catch(u){V(`Module.instantiateWasm callback failed with error: ${u}`),b(u)}return Oe||=Ke("webgl_advanced.wasm")?"webgl_advanced.wasm":v.locateFile?v.locateFile("webgl_advanced.wasm",P):P+"webgl_advanced.wasm",I(o,function(u){s(u.instance)}).catch(b),{}})(),Zn=s=>(Zn=vt.free)(s),Ds=s=>(Ds=vt.malloc)(s),Bl=s=>(Bl=vt.__getTypeName)(s),zl=v._ma_device__on_notification_unlocked=s=>(zl=v._ma_device__on_notification_unlocked=vt.ma_device__on_notification_unlocked)(s);v._ma_malloc_emscripten=(s,o)=>(v._ma_malloc_emscripten=vt.ma_malloc_emscripten)(s,o),v._ma_free_emscripten=(s,o)=>(v._ma_free_emscripten=vt.ma_free_emscripten)(s,o);var Vl=v._ma_device_process_pcm_frames_capture__webaudio=(s,o,u)=>(Vl=v._ma_device_process_pcm_frames_capture__webaudio=vt.ma_device_process_pcm_frames_capture__webaudio)(s,o,u),Gl=v._ma_device_process_pcm_frames_playback__webaudio=(s,o,u)=>(Gl=v._ma_device_process_pcm_frames_playback__webaudio=vt.ma_device_process_pcm_frames_playback__webaudio)(s,o,u),Hl=(s,o)=>(Hl=vt.emscripten_builtin_memalign)(s,o),nn=(s,o)=>(nn=vt.setThrew)(s,o),rn=s=>(rn=vt._emscripten_stack_restore)(s),sn=()=>(sn=vt.emscripten_stack_get_current)();v.dynCall_iiij=(s,o,u,m,x)=>(v.dynCall_iiij=vt.dynCall_iiij)(s,o,u,m,x),v.dynCall_iiiij=(s,o,u,m,x,A)=>(v.dynCall_iiiij=vt.dynCall_iiiij)(s,o,u,m,x,A),v.dynCall_viij=(s,o,u,m,x)=>(v.dynCall_viij=vt.dynCall_viij)(s,o,u,m,x),v.dynCall_viiij=(s,o,u,m,x,A)=>(v.dynCall_viiij=vt.dynCall_viiij)(s,o,u,m,x,A),v.dynCall_iiji=(s,o,u,m,x)=>(v.dynCall_iiji=vt.dynCall_iiji)(s,o,u,m,x),v.dynCall_jiji=(s,o,u,m,x)=>(v.dynCall_jiji=vt.dynCall_jiji)(s,o,u,m,x),v.dynCall_iiiji=(s,o,u,m,x,A)=>(v.dynCall_iiiji=vt.dynCall_iiiji)(s,o,u,m,x,A),v.dynCall_iij=(s,o,u,m)=>(v.dynCall_iij=vt.dynCall_iij)(s,o,u,m),v.dynCall_jii=(s,o,u)=>(v.dynCall_jii=vt.dynCall_jii)(s,o,u),v.dynCall_viiiiij=(s,o,u,m,x,A,F,O)=>(v.dynCall_viiiiij=vt.dynCall_viiiiij)(s,o,u,m,x,A,F,O),v.dynCall_viji=(s,o,u,m,x)=>(v.dynCall_viji=vt.dynCall_viji)(s,o,u,m,x),v.dynCall_ji=(s,o)=>(v.dynCall_ji=vt.dynCall_ji)(s,o),v.dynCall_vij=(s,o,u,m)=>(v.dynCall_vij=vt.dynCall_vij)(s,o,u,m),v.dynCall_viijii=(s,o,u,m,x,A,F)=>(v.dynCall_viijii=vt.dynCall_viijii)(s,o,u,m,x,A,F),v.dynCall_iiiiij=(s,o,u,m,x,A,F)=>(v.dynCall_iiiiij=vt.dynCall_iiiiij)(s,o,u,m,x,A,F),v.dynCall_iiiiijj=(s,o,u,m,x,A,F,O,Y)=>(v.dynCall_iiiiijj=vt.dynCall_iiiiijj)(s,o,u,m,x,A,F,O,Y),v.dynCall_iiiiiijj=(s,o,u,m,x,A,F,O,Y,ee)=>(v.dynCall_iiiiiijj=vt.dynCall_iiiiiijj)(s,o,u,m,x,A,F,O,Y,ee);function pf(s,o,u){var m=sn();try{Qt(s)(o,u)}catch(x){if(rn(m),x!==x+0)throw x;nn(1,0)}}function mf(s,o){var u=sn();try{return Qt(s)(o)}catch(m){if(rn(u),m!==m+0)throw m;nn(1,0)}}function gf(s,o){var u=sn();try{Qt(s)(o)}catch(m){if(rn(u),m!==m+0)throw m;nn(1,0)}}function _f(s,o,u,m){var x=sn();try{return Qt(s)(o,u,m)}catch(A){if(rn(x),A!==A+0)throw A;nn(1,0)}}function vf(s,o,u,m){var x=sn();try{Qt(s)(o,u,m)}catch(A){if(rn(x),A!==A+0)throw A;nn(1,0)}}function yf(s,o,u,m,x){var A=sn();try{Qt(s)(o,u,m,x)}catch(F){if(rn(A),F!==F+0)throw F;nn(1,0)}}function xf(s){var o=sn();try{Qt(s)()}catch(u){if(rn(o),u!==u+0)throw u;nn(1,0)}}function Mf(s,o,u,m,x,A,F){var O=sn();try{return Qt(s)(o,u,m,x,A,F)}catch(Y){if(rn(O),Y!==Y+0)throw Y;nn(1,0)}}function Ef(s,o,u){var m=sn();try{return Qt(s)(o,u)}catch(x){if(rn(m),x!==x+0)throw x;nn(1,0)}}function bf(s,o,u,m,x,A,F,O){var Y=sn();try{Qt(s)(o,u,m,x,A,F,O)}catch(ee){if(rn(Y),ee!==ee+0)throw ee;nn(1,0)}}function Sf(s,o,u,m,x,A,F,O,Y,ee){var ve=sn();try{return Qt(s)(o,u,m,x,A,F,O,Y,ee)}catch(Ue){if(rn(ve),Ue!==Ue+0)throw Ue;nn(1,0)}}function Af(s,o,u,m,x){var A=sn();try{return Qt(s)(o,u,m,x)}catch(F){if(rn(A),F!==F+0)throw F;nn(1,0)}}function Tf(s,o,u,m,x,A,F,O,Y){var ee=sn();try{Qt(s)(o,u,m,x,A,F,O,Y)}catch(ve){if(rn(ee),ve!==ve+0)throw ve;nn(1,0)}}function wf(s,o,u,m,x,A){var F=sn();try{return Qt(s)(o,u,m,x,A)}catch(O){if(rn(F),O!==O+0)throw O;nn(1,0)}}function Rf(s,o,u,m,x,A,F){var O=sn();try{Qt(s)(o,u,m,x,A,F)}catch(Y){if(rn(O),Y!==Y+0)throw Y;nn(1,0)}}var Us;ne=function s(){Us||kl(),Us||(ne=s)};function kl(){function s(){if(!Us&&(Us=!0,v.calledRun=!0,!me)){if(v.noFSInit||An||(An=!0,v.stdin=v.stdin,v.stdout=v.stdout,v.stderr=v.stderr,v.stdin?St("stdin",v.stdin):at("/dev/tty","/dev/stdin"),v.stdout?St("stdout",null,v.stdout):at("/dev/tty","/dev/stdout"),v.stderr?St("stderr",null,v.stderr):at("/dev/tty1","/dev/stderr"),qt("/dev/stdin",0),qt("/dev/stdout",1),qt("/dev/stderr",1)),gn=!1,Se(Qe),T(v),v.onRuntimeInitialized&&v.onRuntimeInitialized(),v.postRun)for(typeof v.postRun=="function"&&(v.postRun=[v.postRun]);v.postRun.length;){var o=v.postRun.shift();ze.unshift(o)}Se(ze)}}if(!(0<Ze)){if(v.preRun)for(typeof v.preRun=="function"&&(v.preRun=[v.preRun]);v.preRun.length;)Xe();Se(Be),0<Ze||(v.setStatus?(v.setStatus("Running..."),setTimeout(function(){setTimeout(function(){v.setStatus("")},1),s()},1)):s())}}if(v.preInit)for(typeof v.preInit=="function"&&(v.preInit=[v.preInit]);0<v.preInit.length;)v.preInit.pop()();return kl(),M=E,M})})();const p=f}),(l=>{l.exports=JSON.parse(`{"name":"@rive-app/webgl","version":"2.34.1","description":"Rive's webgl based web api.","main":"rive.js","homepage":"https://rive.app","repository":{"type":"git","url":"https://github.com/rive-app/rive-wasm/tree/master/js"},"keywords":["rive","animation"],"author":"Rive","contributors":["Luigi Rosso <luigi@rive.app> (https://rive.app)","Maxwell Talbot <max@rive.app> (https://rive.app)","Arthur Vivian <arthur@rive.app> (https://rive.app)","Umberto Sonnino <umberto@rive.app> (https://rive.app)","Matthew Sullivan <matt.j.sullivan@gmail.com> (mailto:matt.j.sullivan@gmail.com)"],"license":"MIT","files":["rive.js","rive.wasm","rive_fallback.wasm","rive.js.map","rive.d.ts","rive_advanced.mjs.d.ts"],"typings":"rive.d.ts","dependencies":{},"browser":{"fs":false,"path":false}}`)}),((l,c,h)=>{h.r(c),h.d(c,{Animation:()=>f.Animation});var f=h(4)}),((l,c,h)=>{h.r(c),h.d(c,{Animation:()=>f});var f=(function(){function p(g,_,M,v){this.animation=g,this.artboard=_,this.playing=v,this.loopCount=0,this.scrubTo=null,this.instance=new M.LinearAnimationInstance(g,_)}return Object.defineProperty(p.prototype,"name",{get:function(){return this.animation.name},enumerable:!1,configurable:!0}),Object.defineProperty(p.prototype,"time",{get:function(){return this.instance.time},set:function(g){this.instance.time=g},enumerable:!1,configurable:!0}),Object.defineProperty(p.prototype,"loopValue",{get:function(){return this.animation.loopValue},enumerable:!1,configurable:!0}),Object.defineProperty(p.prototype,"needsScrub",{get:function(){return this.scrubTo!==null},enumerable:!1,configurable:!0}),p.prototype.advance=function(g){this.scrubTo===null?this.instance.advance(g):(this.instance.time=0,this.instance.advance(this.scrubTo),this.scrubTo=null)},p.prototype.apply=function(g){this.instance.apply(g)},p.prototype.cleanup=function(){this.instance.delete()},p})()}),((l,c,h)=>{h.r(c),h.d(c,{AudioAssetWrapper:()=>g.AudioAssetWrapper,AudioWrapper:()=>g.AudioWrapper,BLANK_URL:()=>p.BLANK_URL,CustomFileAssetLoaderWrapper:()=>g.CustomFileAssetLoaderWrapper,FileAssetWrapper:()=>g.FileAssetWrapper,FileFinalizer:()=>g.FileFinalizer,FontAssetWrapper:()=>g.FontAssetWrapper,FontWrapper:()=>g.FontWrapper,ImageAssetWrapper:()=>g.ImageAssetWrapper,ImageWrapper:()=>g.ImageWrapper,createFinalization:()=>g.createFinalization,finalizationRegistry:()=>g.finalizationRegistry,registerTouchInteractions:()=>f.registerTouchInteractions,sanitizeUrl:()=>p.sanitizeUrl});var f=h(6),p=h(7),g=h(8)}),((l,c,h)=>{h.r(c),h.d(c,{registerTouchInteractions:()=>g});var f=void 0,p=function(_,M,v){var T,b,E=[];if(["touchstart","touchmove"].indexOf(_.type)>-1&&(!((T=_.changedTouches)===null||T===void 0)&&T.length)){M||_.preventDefault();for(var L=0,R=v?_.changedTouches.length:1;L<R;){var N=_.changedTouches[L];E.push({clientX:N.clientX,clientY:N.clientY,identifier:N.identifier}),L++}}else if(_.type==="touchend"&&(!((b=_.changedTouches)===null||b===void 0)&&b.length))for(var L=0,R=v?_.changedTouches.length:1;L<R;){var N=_.changedTouches[L];E.push({clientX:N.clientX,clientY:N.clientY,identifier:N.identifier}),L++}else E.push({clientX:_.clientX,clientY:_.clientY,identifier:0});return E},g=function(_){var M=_.canvas,v=_.artboard,T=_.stateMachines,b=T===void 0?[]:T,E=_.renderer,L=_.rive,R=_.fit,N=_.alignment,G=_.isTouchScrollEnabled,B=G===void 0?!1:G,z=_.dispatchPointerExit,Q=z===void 0?!0:z,C=_.enableMultiTouch,P=C===void 0?!1:C,q=_.layoutScaleFactor,ae=q===void 0?1:q;if(!M||!b.length||!E||!L||!v||typeof window>"u")return null;var we=null,V=!1,te=function(me){if(V&&me instanceof MouseEvent){me.type=="mouseup"&&(V=!1);return}V=B&&me.type==="touchend"&&we==="touchstart",we=me.type;var fe=me.currentTarget.getBoundingClientRect(),J=p(me,B,P),pe=L.computeAlignment(R,N,{minX:0,minY:0,maxX:fe.width,maxY:fe.height},v.bounds,ae),Ee=new L.Mat2D;switch(pe.invert(Ee),J.forEach(function(He){var D=He.clientX,I=He.clientY;if(!(!D&&!I)){var re=D-fe.left,ge=I-fe.top,be=new L.Vec2D(re,ge),Se=L.mapXY(Ee,be),Ne=Se.x(),Ie=Se.y();He.transformedX=Ne,He.transformedY=Ie,Se.delete(),be.delete()}}),Ee.delete(),pe.delete(),me.type){case"mouseout":for(var K=function(He){Q?J.forEach(function(D){He.pointerExit(D.transformedX,D.transformedY,D.identifier)}):J.forEach(function(D){He.pointerMove(D.transformedX,D.transformedY,D.identifier)})},Z=0,ie=b;Z<ie.length;Z++){var Ce=ie[Z];K(Ce)}break;case"touchmove":case"mouseover":case"mousemove":{for(var We=function(He){J.forEach(function(D){He.pointerMove(D.transformedX,D.transformedY,D.identifier)})},Be=0,Qe=b;Be<Qe.length;Be++){var Ce=Qe[Be];We(Ce)}break}case"touchstart":case"mousedown":{for(var ze=function(He){J.forEach(function(D){He.pointerDown(D.transformedX,D.transformedY,D.identifier)})},Xe=0,Ze=b;Xe<Ze.length;Xe++){var Ce=Ze[Xe];ze(Ce)}break}case"touchend":{for(var ne=function(He){J.forEach(function(D){He.pointerUp(D.transformedX,D.transformedY,D.identifier),He.pointerExit(D.transformedX,D.transformedY,D.identifier)})},Pt=0,Ke=b;Pt<Ke.length;Pt++){var Ce=Ke[Pt];ne(Ce)}break}case"mouseup":{for(var et=function(He){J.forEach(function(D){He.pointerUp(D.transformedX,D.transformedY,D.identifier)})},Oe=0,yt=b;Oe<yt.length;Oe++){var Ce=yt[Oe];et(Ce)}break}}},ce=te.bind(f);return M.addEventListener("mouseover",ce),M.addEventListener("mouseout",ce),M.addEventListener("mousemove",ce),M.addEventListener("mousedown",ce),M.addEventListener("mouseup",ce),M.addEventListener("touchmove",ce,{passive:B}),M.addEventListener("touchstart",ce,{passive:B}),M.addEventListener("touchend",ce),function(){M.removeEventListener("mouseover",ce),M.removeEventListener("mouseout",ce),M.removeEventListener("mousemove",ce),M.removeEventListener("mousedown",ce),M.removeEventListener("mouseup",ce),M.removeEventListener("touchmove",ce),M.removeEventListener("touchstart",ce),M.removeEventListener("touchend",ce)}}}),((l,c,h)=>{h.r(c),h.d(c,{BLANK_URL:()=>T,sanitizeUrl:()=>L});var f=/^([^\w]*)(javascript|data|vbscript)/im,p=/&#(\w+)(^\w|;)?/g,g=/&(newline|tab);/gi,_=/[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim,M=/^.+(:|&colon;)/gim,v=[".","/"],T="about:blank";function b(R){return v.indexOf(R[0])>-1}function E(R){var N=R.replace(_,"");return N.replace(p,function(G,B){return String.fromCharCode(B)})}function L(R){if(!R)return T;var N=E(R).replace(g,"").replace(_,"").trim();if(!N)return T;if(b(N))return N;var G=N.match(M);if(!G)return N;var B=G[0];return f.test(B)?T:N}}),((l,c,h)=>{h.r(c),h.d(c,{AudioAssetWrapper:()=>R,AudioWrapper:()=>v,CustomFileAssetLoaderWrapper:()=>b,FileAssetWrapper:()=>E,FileFinalizer:()=>p,FontAssetWrapper:()=>N,FontWrapper:()=>T,ImageAssetWrapper:()=>L,ImageWrapper:()=>M,createFinalization:()=>Q,finalizationRegistry:()=>z});var f=(function(){var C=function(P,q){return C=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(ae,we){ae.__proto__=we}||function(ae,we){for(var V in we)Object.prototype.hasOwnProperty.call(we,V)&&(ae[V]=we[V])},C(P,q)};return function(P,q){if(typeof q!="function"&&q!==null)throw new TypeError("Class extends value "+String(q)+" is not a constructor or null");C(P,q);function ae(){this.constructor=P}P.prototype=q===null?Object.create(q):(ae.prototype=q.prototype,new ae)}})(),p=(function(){function C(P){this.selfUnref=!1,this._file=P}return C.prototype.unref=function(){this._file&&this._file.unref()},C})(),g=(function(){function C(P){this._finalizableObject=P}return C.prototype.unref=function(){this._finalizableObject.unref()},C})(),_=(function(){function C(){this.selfUnref=!1}return C.prototype.unref=function(){},C})(),M=(function(C){f(P,C);function P(q){var ae=C.call(this)||this;return ae._nativeImage=q,ae}return Object.defineProperty(P.prototype,"nativeImage",{get:function(){return this._nativeImage},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeImage.unref()},P})(_),v=(function(C){f(P,C);function P(q){var ae=C.call(this)||this;return ae._nativeAudio=q,ae}return Object.defineProperty(P.prototype,"nativeAudio",{get:function(){return this._nativeAudio},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeAudio.unref()},P})(_),T=(function(C){f(P,C);function P(q){var ae=C.call(this)||this;return ae._nativeFont=q,ae}return Object.defineProperty(P.prototype,"nativeFont",{get:function(){return this._nativeFont},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeFont.unref()},P})(_),b=(function(){function C(P,q){this._assetLoaderCallback=q,this.assetLoader=new P.CustomFileAssetLoader({loadContents:this.loadContents.bind(this)})}return C.prototype.loadContents=function(P,q){var ae;return P.isImage?ae=new L(P):P.isAudio?ae=new R(P):P.isFont&&(ae=new N(P)),this._assetLoaderCallback(ae,q)},C})(),E=(function(){function C(P){this._nativeFileAsset=P}return C.prototype.decode=function(P){this._nativeFileAsset.decode(P)},Object.defineProperty(C.prototype,"name",{get:function(){return this._nativeFileAsset.name},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"fileExtension",{get:function(){return this._nativeFileAsset.fileExtension},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"uniqueFilename",{get:function(){return this._nativeFileAsset.uniqueFilename},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"isAudio",{get:function(){return this._nativeFileAsset.isAudio},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"isImage",{get:function(){return this._nativeFileAsset.isImage},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"isFont",{get:function(){return this._nativeFileAsset.isFont},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"cdnUuid",{get:function(){return this._nativeFileAsset.cdnUuid},enumerable:!1,configurable:!0}),Object.defineProperty(C.prototype,"nativeFileAsset",{get:function(){return this._nativeFileAsset},enumerable:!1,configurable:!0}),C})(),L=(function(C){f(P,C);function P(){return C!==null&&C.apply(this,arguments)||this}return P.prototype.setRenderImage=function(q){this._nativeFileAsset.setRenderImage(q.nativeImage)},P})(E),R=(function(C){f(P,C);function P(){return C!==null&&C.apply(this,arguments)||this}return P.prototype.setAudioSource=function(q){this._nativeFileAsset.setAudioSource(q.nativeAudio)},P})(E),N=(function(C){f(P,C);function P(){return C!==null&&C.apply(this,arguments)||this}return P.prototype.setFont=function(q){this._nativeFileAsset.setFont(q.nativeFont)},P})(E),G=(function(){function C(P){}return C.prototype.register=function(P){P.selfUnref=!0},C.prototype.unregister=function(P){},C})(),B=typeof FinalizationRegistry<"u"?FinalizationRegistry:G,z=new B(function(C){C?.unref()}),Q=function(C,P){var q=new g(P);z.register(C,q)}})],n={};function i(l){var c=n[l];if(c!==void 0)return c.exports;var h=n[l]={exports:{}};return t[l](h,h.exports,i),h.exports}i.d=(l,c)=>{for(var h in c)i.o(c,h)&&!i.o(l,h)&&Object.defineProperty(l,h,{enumerable:!0,get:c[h]})},i.o=(l,c)=>Object.prototype.hasOwnProperty.call(l,c),i.r=l=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(l,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(l,"__esModule",{value:!0})};var a={};return(()=>{i.r(a),i.d(a,{Alignment:()=>L,DataEnum:()=>Qe,DrawOptimizationOptions:()=>R,EventType:()=>V,Fit:()=>E,Layout:()=>N,LoopType:()=>te,Rive:()=>We,RiveEventType:()=>Q,RiveFile:()=>Ce,RuntimeLoader:()=>G,StateMachineInput:()=>z,StateMachineInputType:()=>B,Testing:()=>be,ViewModel:()=>Be,ViewModelInstance:()=>Xe,ViewModelInstanceArtboard:()=>I,ViewModelInstanceAssetImage:()=>D,ViewModelInstanceBoolean:()=>Ke,ViewModelInstanceColor:()=>He,ViewModelInstanceEnum:()=>Oe,ViewModelInstanceList:()=>yt,ViewModelInstanceNumber:()=>Pt,ViewModelInstanceString:()=>ne,ViewModelInstanceTrigger:()=>et,ViewModelInstanceValue:()=>Ze,decodeAudio:()=>Se,decodeFont:()=>Ie,decodeImage:()=>Ne});var l=i(1),c=i(2),h=i(3),f=i(5),p=(function(){var S=function(d,y){return S=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(w,k){w.__proto__=k}||function(w,k){for(var X in k)Object.prototype.hasOwnProperty.call(k,X)&&(w[X]=k[X])},S(d,y)};return function(d,y){if(typeof y!="function"&&y!==null)throw new TypeError("Class extends value "+String(y)+" is not a constructor or null");S(d,y);function w(){this.constructor=d}d.prototype=y===null?Object.create(y):(w.prototype=y.prototype,new w)}})(),g=function(){return g=Object.assign||function(S){for(var d,y=1,w=arguments.length;y<w;y++){d=arguments[y];for(var k in d)Object.prototype.hasOwnProperty.call(d,k)&&(S[k]=d[k])}return S},g.apply(this,arguments)},_=function(S,d,y,w){function k(X){return X instanceof y?X:new y(function(le){le(X)})}return new(y||(y=Promise))(function(X,le){function de(De){try{Me(w.next(De))}catch(tt){le(tt)}}function _e(De){try{Me(w.throw(De))}catch(tt){le(tt)}}function Me(De){De.done?X(De.value):k(De.value).then(de,_e)}Me((w=w.apply(S,d||[])).next())})},M=function(S,d){var y={label:0,sent:function(){if(X[0]&1)throw X[1];return X[1]},trys:[],ops:[]},w,k,X,le=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return le.next=de(0),le.throw=de(1),le.return=de(2),typeof Symbol=="function"&&(le[Symbol.iterator]=function(){return this}),le;function de(Me){return function(De){return _e([Me,De])}}function _e(Me){if(w)throw new TypeError("Generator is already executing.");for(;le&&(le=0,Me[0]&&(y=0)),y;)try{if(w=1,k&&(X=Me[0]&2?k.return:Me[0]?k.throw||((X=k.return)&&X.call(k),0):k.next)&&!(X=X.call(k,Me[1])).done)return X;switch(k=0,X&&(Me=[Me[0]&2,X.value]),Me[0]){case 0:case 1:X=Me;break;case 4:return y.label++,{value:Me[1],done:!1};case 5:y.label++,k=Me[1],Me=[0];continue;case 7:Me=y.ops.pop(),y.trys.pop();continue;default:if(X=y.trys,!(X=X.length>0&&X[X.length-1])&&(Me[0]===6||Me[0]===2)){y=0;continue}if(Me[0]===3&&(!X||Me[1]>X[0]&&Me[1]<X[3])){y.label=Me[1];break}if(Me[0]===6&&y.label<X[1]){y.label=X[1],X=Me;break}if(X&&y.label<X[2]){y.label=X[2],y.ops.push(Me);break}X[2]&&y.ops.pop(),y.trys.pop();continue}Me=d.call(S,y)}catch(De){Me=[6,De],k=0}finally{w=X=0}if(Me[0]&5)throw Me[1];return{value:Me[0]?Me[1]:void 0,done:!0}}},v=function(S,d,y){if(y||arguments.length===2)for(var w=0,k=d.length,X;w<k;w++)(X||!(w in d))&&(X||(X=Array.prototype.slice.call(d,0,w)),X[w]=d[w]);return S.concat(X||Array.prototype.slice.call(d))},T=(function(S){p(d,S);function d(){var y=S!==null&&S.apply(this,arguments)||this;return y.isHandledError=!0,y}return d})(Error),b=function(S){return S&&S.isHandledError?S.message:"Problem loading file; may be corrupt!"},E;(function(S){S.Cover="cover",S.Contain="contain",S.Fill="fill",S.FitWidth="fitWidth",S.FitHeight="fitHeight",S.None="none",S.ScaleDown="scaleDown",S.Layout="layout"})(E||(E={}));var L;(function(S){S.Center="center",S.TopLeft="topLeft",S.TopCenter="topCenter",S.TopRight="topRight",S.CenterLeft="centerLeft",S.CenterRight="centerRight",S.BottomLeft="bottomLeft",S.BottomCenter="bottomCenter",S.BottomRight="bottomRight"})(L||(L={}));var R;(function(S){S.AlwaysDraw="alwaysDraw",S.DrawOnChanged="drawOnChanged"})(R||(R={}));var N=(function(){function S(d){var y,w,k,X,le,de,_e;this.fit=(y=d?.fit)!==null&&y!==void 0?y:E.Contain,this.alignment=(w=d?.alignment)!==null&&w!==void 0?w:L.Center,this.layoutScaleFactor=(k=d?.layoutScaleFactor)!==null&&k!==void 0?k:1,this.minX=(X=d?.minX)!==null&&X!==void 0?X:0,this.minY=(le=d?.minY)!==null&&le!==void 0?le:0,this.maxX=(de=d?.maxX)!==null&&de!==void 0?de:0,this.maxY=(_e=d?.maxY)!==null&&_e!==void 0?_e:0}return S.new=function(d){var y=d.fit,w=d.alignment,k=d.minX,X=d.minY,le=d.maxX,de=d.maxY;return console.warn("This function is deprecated: please use `new Layout({})` instead"),new S({fit:y,alignment:w,minX:k,minY:X,maxX:le,maxY:de})},S.prototype.copyWith=function(d){var y=d.fit,w=d.alignment,k=d.layoutScaleFactor,X=d.minX,le=d.minY,de=d.maxX,_e=d.maxY;return new S({fit:y??this.fit,alignment:w??this.alignment,layoutScaleFactor:k??this.layoutScaleFactor,minX:X??this.minX,minY:le??this.minY,maxX:de??this.maxX,maxY:_e??this.maxY})},S.prototype.runtimeFit=function(d){if(this.cachedRuntimeFit)return this.cachedRuntimeFit;var y;return this.fit===E.Cover?y=d.Fit.cover:this.fit===E.Contain?y=d.Fit.contain:this.fit===E.Fill?y=d.Fit.fill:this.fit===E.FitWidth?y=d.Fit.fitWidth:this.fit===E.FitHeight?y=d.Fit.fitHeight:this.fit===E.ScaleDown?y=d.Fit.scaleDown:this.fit===E.Layout?y=d.Fit.layout:y=d.Fit.none,this.cachedRuntimeFit=y,y},S.prototype.runtimeAlignment=function(d){if(this.cachedRuntimeAlignment)return this.cachedRuntimeAlignment;var y;return this.alignment===L.TopLeft?y=d.Alignment.topLeft:this.alignment===L.TopCenter?y=d.Alignment.topCenter:this.alignment===L.TopRight?y=d.Alignment.topRight:this.alignment===L.CenterLeft?y=d.Alignment.centerLeft:this.alignment===L.CenterRight?y=d.Alignment.centerRight:this.alignment===L.BottomLeft?y=d.Alignment.bottomLeft:this.alignment===L.BottomCenter?y=d.Alignment.bottomCenter:this.alignment===L.BottomRight?y=d.Alignment.bottomRight:y=d.Alignment.center,this.cachedRuntimeAlignment=y,y},S})(),G=(function(){function S(){}return S.loadRuntime=function(){l.default({locateFile:function(){return S.wasmURL}}).then(function(d){var y;for(S.runtime=d;S.callBackQueue.length>0;)(y=S.callBackQueue.shift())===null||y===void 0||y(S.runtime)}).catch(function(d){var y={message:d?.message||"Unknown error",type:d?.name||"Error",wasmError:d instanceof WebAssembly.CompileError||d instanceof WebAssembly.RuntimeError,originalError:d};console.debug("Rive WASM load error details:",y);var w="https://cdn.jsdelivr.net/npm/".concat(c.name,"@").concat(c.version,"/rive_fallback.wasm");if(S.wasmURL.toLowerCase()!==w)console.warn("Failed to load WASM from ".concat(S.wasmURL," (").concat(y.message,"), trying jsdelivr as a backup")),S.setWasmUrl(w),S.loadRuntime();else{var k=["Could not load Rive WASM file from ".concat(S.wasmURL," or ").concat(w,"."),"Possible reasons:","- Network connection is down","- WebAssembly is not supported in this environment","- The WASM file is corrupted or incompatible",`
Error details:`,"- Type: ".concat(y.type),"- Message: ".concat(y.message),"- WebAssembly-specific error: ".concat(y.wasmError),`
To resolve, you may need to:`,"1. Check your network connection","2. Set a new WASM source via RuntimeLoader.setWasmUrl()","3. Call RuntimeLoader.loadRuntime() again"].join(`
`);console.error(k)}})},S.getInstance=function(d){S.isLoading||(S.isLoading=!0,S.loadRuntime()),S.runtime?d(S.runtime):S.callBackQueue.push(d)},S.awaitInstance=function(){return new Promise(function(d){return S.getInstance(function(y){return d(y)})})},S.setWasmUrl=function(d){S.wasmURL=d},S.getWasmUrl=function(){return S.wasmURL},S.isLoading=!1,S.callBackQueue=[],S.wasmURL="https://unpkg.com/".concat(c.name,"@").concat(c.version,"/rive.wasm"),S})(),B;(function(S){S[S.Number=56]="Number",S[S.Trigger=58]="Trigger",S[S.Boolean=59]="Boolean"})(B||(B={}));var z=(function(){function S(d,y){this.type=d,this.runtimeInput=y}return Object.defineProperty(S.prototype,"name",{get:function(){return this.runtimeInput.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"value",{get:function(){return this.runtimeInput.value},set:function(d){this.runtimeInput.value=d},enumerable:!1,configurable:!0}),S.prototype.fire=function(){this.type===B.Trigger&&this.runtimeInput.fire()},S.prototype.delete=function(){this.runtimeInput=null},S})(),Q;(function(S){S[S.General=128]="General",S[S.OpenUrl=131]="OpenUrl"})(Q||(Q={}));var C=(function(){function S(d){this.isBindableArtboard=!1,this.isBindableArtboard=d}return S})(),P=(function(S){p(d,S);function d(y,w){var k=S.call(this,!1)||this;return k.nativeArtboard=y,k.file=w,k}return d})(C),q=(function(S){p(d,S);function d(y){var w=S.call(this,!0)||this;return w.selfUnref=!1,w.nativeArtboard=y,w}return Object.defineProperty(d.prototype,"viewModel",{set:function(y){this.nativeViewModel=y.nativeInstance},enumerable:!1,configurable:!0}),d.prototype.destroy=function(){var y;this.selfUnref&&(this.nativeArtboard.unref(),(y=this.nativeViewModel)===null||y===void 0||y.unref())},d})(C),ae=(function(){function S(d,y,w,k){this.stateMachine=d,this.playing=w,this.artboard=k,this.inputs=[],this.instance=new y.StateMachineInstance(d,k),this.initInputs(y)}return Object.defineProperty(S.prototype,"name",{get:function(){return this.stateMachine.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"statesChanged",{get:function(){for(var d=[],y=0;y<this.instance.stateChangedCount();y++)d.push(this.instance.stateChangedNameByIndex(y));return d},enumerable:!1,configurable:!0}),S.prototype.advance=function(d){this.instance.advance(d)},S.prototype.advanceAndApply=function(d){this.instance.advanceAndApply(d)},S.prototype.reportedEventCount=function(){return this.instance.reportedEventCount()},S.prototype.reportedEventAt=function(d){return this.instance.reportedEventAt(d)},S.prototype.initInputs=function(d){for(var y=0;y<this.instance.inputCount();y++){var w=this.instance.input(y);this.inputs.push(this.mapRuntimeInput(w,d))}},S.prototype.mapRuntimeInput=function(d,y){if(d.type===y.SMIInput.bool)return new z(B.Boolean,d.asBool());if(d.type===y.SMIInput.number)return new z(B.Number,d.asNumber());if(d.type===y.SMIInput.trigger)return new z(B.Trigger,d.asTrigger())},S.prototype.cleanup=function(){this.inputs.forEach(function(d){d.delete()}),this.inputs.length=0,this.instance.delete()},S.prototype.bindViewModelInstance=function(d){d.runtimeInstance!=null&&this.instance.bindViewModelInstance(d.runtimeInstance)},S})(),we=(function(){function S(d,y,w,k,X){k===void 0&&(k=[]),X===void 0&&(X=[]),this.runtime=d,this.artboard=y,this.eventManager=w,this.animations=k,this.stateMachines=X}return S.prototype.add=function(d,y,w){if(w===void 0&&(w=!0),d=ge(d),d.length===0)this.animations.forEach(function(ye){return ye.playing=y}),this.stateMachines.forEach(function(ye){return ye.playing=y});else for(var k=this.animations.map(function(ye){return ye.name}),X=this.stateMachines.map(function(ye){return ye.name}),le=0;le<d.length;le++){var de=k.indexOf(d[le]),_e=X.indexOf(d[le]);if(de>=0||_e>=0)de>=0?this.animations[de].playing=y:this.stateMachines[_e].playing=y;else{var Me=this.artboard.animationByName(d[le]);if(Me){var De=new h.Animation(Me,this.artboard,this.runtime,y);De.advance(0),De.apply(1),this.animations.push(De)}else{var tt=this.artboard.stateMachineByName(d[le]);if(tt){var $e=new ae(tt,this.runtime,y,this.artboard);this.stateMachines.push($e)}}}}return w&&(y?this.eventManager.fire({type:V.Play,data:this.playing}):this.eventManager.fire({type:V.Pause,data:this.paused})),y?this.playing:this.paused},S.prototype.initLinearAnimations=function(d,y){for(var w=this.animations.map(function(_e){return _e.name}),k=0;k<d.length;k++){var X=w.indexOf(d[k]);if(X>=0)this.animations[X].playing=y;else{var le=this.artboard.animationByName(d[k]);if(le){var de=new h.Animation(le,this.artboard,this.runtime,y);de.advance(0),de.apply(1),this.animations.push(de)}else console.error("Animation with name ".concat(d[k]," not found."))}}},S.prototype.initStateMachines=function(d,y){for(var w=this.stateMachines.map(function(_e){return _e.name}),k=0;k<d.length;k++){var X=w.indexOf(d[k]);if(X>=0)this.stateMachines[X].playing=y;else{var le=this.artboard.stateMachineByName(d[k]);if(le){var de=new ae(le,this.runtime,y,this.artboard);this.stateMachines.push(de)}else console.warn("State Machine with name ".concat(d[k]," not found.")),this.initLinearAnimations([d[k]],y)}}},S.prototype.play=function(d){return this.add(d,!0)},S.prototype.advanceIfPaused=function(){this.stateMachines.forEach(function(d){d.playing||d.advanceAndApply(0)})},S.prototype.pause=function(d){return this.add(d,!1)},S.prototype.scrub=function(d,y){var w=this.animations.filter(function(k){return d.includes(k.name)});return w.forEach(function(k){return k.scrubTo=y}),w.map(function(k){return k.name})},Object.defineProperty(S.prototype,"playing",{get:function(){return this.animations.filter(function(d){return d.playing}).map(function(d){return d.name}).concat(this.stateMachines.filter(function(d){return d.playing}).map(function(d){return d.name}))},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"paused",{get:function(){return this.animations.filter(function(d){return!d.playing}).map(function(d){return d.name}).concat(this.stateMachines.filter(function(d){return!d.playing}).map(function(d){return d.name}))},enumerable:!1,configurable:!0}),S.prototype.stop=function(d){var y=this;d=ge(d);var w=[];if(d.length===0)w=this.animations.map(function(le){return le.name}).concat(this.stateMachines.map(function(le){return le.name})),this.animations.forEach(function(le){return le.cleanup()}),this.stateMachines.forEach(function(le){return le.cleanup()}),this.animations.splice(0,this.animations.length),this.stateMachines.splice(0,this.stateMachines.length);else{var k=this.animations.filter(function(le){return d.includes(le.name)});k.forEach(function(le){le.cleanup(),y.animations.splice(y.animations.indexOf(le),1)});var X=this.stateMachines.filter(function(le){return d.includes(le.name)});X.forEach(function(le){le.cleanup(),y.stateMachines.splice(y.stateMachines.indexOf(le),1)}),w=k.map(function(le){return le.name}).concat(X.map(function(le){return le.name}))}return this.eventManager.fire({type:V.Stop,data:w}),w},Object.defineProperty(S.prototype,"isPlaying",{get:function(){return this.animations.reduce(function(d,y){return d||y.playing},!1)||this.stateMachines.reduce(function(d,y){return d||y.playing},!1)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPaused",{get:function(){return!this.isPlaying&&(this.animations.length>0||this.stateMachines.length>0)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isStopped",{get:function(){return this.animations.length===0&&this.stateMachines.length===0},enumerable:!1,configurable:!0}),S.prototype.atLeastOne=function(d,y){y===void 0&&(y=!0);var w;return this.animations.length===0&&this.stateMachines.length===0&&(this.artboard.animationCount()>0?this.add([w=this.artboard.animationByIndex(0).name],d,y):this.artboard.stateMachineCount()>0&&this.add([w=this.artboard.stateMachineByIndex(0).name],d,y)),w},S.prototype.handleLooping=function(){for(var d=0,y=this.animations.filter(function(k){return k.playing});d<y.length;d++){var w=y[d];w.loopValue===0&&w.loopCount?(w.loopCount=0,this.stop(w.name)):w.loopValue===1&&w.loopCount?(this.eventManager.fire({type:V.Loop,data:{animation:w.name,type:te.Loop}}),w.loopCount=0):w.loopValue===2&&w.loopCount>1&&(this.eventManager.fire({type:V.Loop,data:{animation:w.name,type:te.PingPong}}),w.loopCount=0)}},S.prototype.handleStateChanges=function(){for(var d=[],y=0,w=this.stateMachines.filter(function(X){return X.playing});y<w.length;y++){var k=w[y];d.push.apply(d,k.statesChanged)}d.length>0&&this.eventManager.fire({type:V.StateChange,data:d})},S.prototype.handleAdvancing=function(d){this.eventManager.fire({type:V.Advance,data:d})},S})(),V;(function(S){S.Load="load",S.LoadError="loaderror",S.Play="play",S.Pause="pause",S.Stop="stop",S.Loop="loop",S.Draw="draw",S.Advance="advance",S.StateChange="statechange",S.RiveEvent="riveevent",S.AudioStatusChange="audiostatuschange"})(V||(V={}));var te;(function(S){S.OneShot="oneshot",S.Loop="loop",S.PingPong="pingpong"})(te||(te={}));var ce=(function(){function S(d){d===void 0&&(d=[]),this.listeners=d}return S.prototype.getListeners=function(d){return this.listeners.filter(function(y){return y.type===d})},S.prototype.add=function(d){this.listeners.includes(d)||this.listeners.push(d)},S.prototype.remove=function(d){for(var y=0;y<this.listeners.length;y++){var w=this.listeners[y];if(w.type===d.type&&w.callback===d.callback){this.listeners.splice(y,1);break}}},S.prototype.removeAll=function(d){var y=this;d?this.listeners.filter(function(w){return w.type===d}).forEach(function(w){return y.remove(w)}):this.listeners.splice(0,this.listeners.length)},S.prototype.fire=function(d){var y=this.getListeners(d.type);y.forEach(function(w){return w.callback(d)})},S})(),me=(function(){function S(d){this.eventManager=d,this.queue=[]}return S.prototype.add=function(d){this.queue.push(d)},S.prototype.process=function(){for(;this.queue.length>0;){var d=this.queue.shift();d?.action&&d.action(),d?.event&&this.eventManager.fire(d.event)}},S})(),fe;(function(S){S[S.AVAILABLE=0]="AVAILABLE",S[S.UNAVAILABLE=1]="UNAVAILABLE"})(fe||(fe={}));var J=(function(S){p(d,S);function d(){var y=S!==null&&S.apply(this,arguments)||this;return y._started=!1,y._enabled=!1,y._status=fe.UNAVAILABLE,y}return d.prototype.delay=function(y){return _(this,void 0,void 0,function(){return M(this,function(w){return[2,new Promise(function(k){return setTimeout(k,y)})]})})},d.prototype.timeout=function(){return _(this,void 0,void 0,function(){return M(this,function(y){return[2,new Promise(function(w,k){return setTimeout(k,50)})]})})},d.prototype.reportToListeners=function(){this.fire({type:V.AudioStatusChange}),this.removeAll()},d.prototype.enableAudio=function(){return _(this,void 0,void 0,function(){return M(this,function(y){return this._enabled||(this._enabled=!0,this._status=fe.AVAILABLE,this.reportToListeners()),[2]})})},d.prototype.testAudio=function(){return _(this,void 0,void 0,function(){return M(this,function(y){switch(y.label){case 0:if(!(this._status===fe.UNAVAILABLE&&this._audioContext!==null))return[3,4];y.label=1;case 1:return y.trys.push([1,3,,4]),[4,Promise.race([this._audioContext.resume(),this.timeout()])];case 2:return y.sent(),this.enableAudio(),[3,4];case 3:return y.sent(),[3,4];case 4:return[2]}})})},d.prototype._establishAudio=function(){return _(this,void 0,void 0,function(){return M(this,function(y){switch(y.label){case 0:return this._started?[3,5]:(this._started=!0,typeof window>"u"?(this.enableAudio(),[3,5]):[3,1]);case 1:this._audioContext=new AudioContext,this.listenForUserAction(),y.label=2;case 2:return this._status!==fe.UNAVAILABLE?[3,5]:[4,this.testAudio()];case 3:return y.sent(),[4,this.delay(1e3)];case 4:return y.sent(),[3,2];case 5:return[2]}})})},d.prototype.listenForUserAction=function(){var y=this,w=function(){return _(y,void 0,void 0,function(){return M(this,function(k){return this.enableAudio(),[2]})})};document.addEventListener("pointerdown",w,{once:!0})},d.prototype.establishAudio=function(){return _(this,void 0,void 0,function(){return M(this,function(y){return this._establishAudio(),[2]})})},Object.defineProperty(d.prototype,"systemVolume",{get:function(){return this._status===fe.UNAVAILABLE?(this.testAudio(),0):1},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"status",{get:function(){return this._status},enumerable:!1,configurable:!0}),d})(ce),pe=new J,Ee=(function(){function S(){}return S.prototype.observe=function(){},S.prototype.unobserve=function(){},S.prototype.disconnect=function(){},S})(),K=globalThis.ResizeObserver||Ee,Z=(function(){function S(){var d=this;this._elementsMap=new Map,this._onObservedEntry=function(y){var w=d._elementsMap.get(y.target);w!==null?w.onResize(y.target.clientWidth==0||y.target.clientHeight==0):d._resizeObserver.unobserve(y.target)},this._onObserved=function(y){y.forEach(d._onObservedEntry)},this._resizeObserver=new K(this._onObserved)}return S.prototype.add=function(d,y){var w={onResize:y,element:d};return this._elementsMap.set(d,w),this._resizeObserver.observe(d),w},S.prototype.remove=function(d){this._resizeObserver.unobserve(d.element),this._elementsMap.delete(d.element)},S})(),ie=new Z,Ce=(function(){function S(d){this.enableRiveAssetCDN=!0,this.referenceCount=0,this.destroyed=!1,this.selfUnref=!1,this.bindableArtboards=[],this.src=d.src,this.buffer=d.buffer,d.assetLoader&&(this.assetLoader=d.assetLoader),this.enableRiveAssetCDN=typeof d.enableRiveAssetCDN=="boolean"?d.enableRiveAssetCDN:!0,this.eventManager=new ce,d.onLoad&&this.on(V.Load,d.onLoad),d.onLoadError&&this.on(V.LoadError,d.onLoadError)}return S.prototype.releaseFile=function(){var d;this.selfUnref&&((d=this.file)===null||d===void 0||d.unref()),this.file=null},S.prototype.releaseBindableArtboards=function(){this.bindableArtboards.forEach(function(d){return d.destroy()})},S.prototype.initData=function(){return _(this,void 0,void 0,function(){var d,y,w,k,X;return M(this,function(le){switch(le.label){case 0:return this.src?(d=this,[4,re(this.src)]):[3,2];case 1:d.buffer=le.sent(),le.label=2;case 2:return this.destroyed?[2]:(this.assetLoader&&(w=new f.CustomFileAssetLoaderWrapper(this.runtime,this.assetLoader),y=w.assetLoader),k=this,[4,this.runtime.load(new Uint8Array(this.buffer),y,this.enableRiveAssetCDN)]);case 3:return k.file=le.sent(),X=new f.FileFinalizer(this.file),f.finalizationRegistry.register(this,X),this.destroyed?(this.releaseFile(),[2]):(this.file!==null?this.eventManager.fire({type:V.Load,data:this}):this.fireLoadError(S.fileLoadErrorMessage),[2])}})})},S.prototype.init=function(){return _(this,void 0,void 0,function(){var d,y;return M(this,function(w){switch(w.label){case 0:if(!this.src&&!this.buffer)return this.fireLoadError(S.missingErrorMessage),[2];w.label=1;case 1:return w.trys.push([1,4,,5]),d=this,[4,G.awaitInstance()];case 2:return d.runtime=w.sent(),this.destroyed?[2]:[4,this.initData()];case 3:return w.sent(),[3,5];case 4:return y=w.sent(),this.fireLoadError(y instanceof Error?y.message:S.fileLoadErrorMessage),[3,5];case 5:return[2]}})})},S.prototype.fireLoadError=function(d){throw this.eventManager.fire({type:V.LoadError,data:d}),new Error(d)},S.prototype.on=function(d,y){this.eventManager.add({type:d,callback:y})},S.prototype.off=function(d,y){this.eventManager.remove({type:d,callback:y})},S.prototype.cleanup=function(){this.referenceCount-=1,this.referenceCount<=0&&(this.removeAllRiveEventListeners(),this.releaseFile(),this.releaseBindableArtboards(),this.destroyed=!0)},S.prototype.removeAllRiveEventListeners=function(d){this.eventManager.removeAll(d)},S.prototype.getInstance=function(){if(this.file!==null)return this.referenceCount+=1,this.file},S.prototype.destroyIfUnused=function(){this.referenceCount<=0&&this.cleanup()},S.prototype.createBindableArtboard=function(d){if(d!=null){var y=new q(d);return(0,f.createFinalization)(y,y.nativeArtboard),this.bindableArtboards.push(y),y}return null},S.prototype.getArtboard=function(d){var y=this.file.artboardByName(d);if(y!=null)return new P(y,this)},S.prototype.getBindableArtboard=function(d){var y=this.file.bindableArtboardByName(d);return this.createBindableArtboard(y)},S.prototype.getDefaultBindableArtboard=function(){var d=this.file.bindableArtboardDefault();return this.createBindableArtboard(d)},S.prototype.internalBindableArtboardFromArtboard=function(d){var y=this.file.internalBindableArtboardFromArtboard(d);return this.createBindableArtboard(y)},S.prototype.viewModelByName=function(d){var y=this.file.viewModelByName(d);return y!==null?new Be(y):null},S.missingErrorMessage="Rive source file or data buffer required",S.fileLoadErrorMessage="The file failed to load",S})(),We=(function(){function S(d){var y=this,w,k;this.loaded=!1,this.destroyed=!1,this._observed=null,this.readyForPlaying=!1,this.artboard=null,this.eventCleanup=null,this.shouldDisableRiveListeners=!1,this.automaticallyHandleEvents=!1,this.dispatchPointerExit=!0,this.enableMultiTouch=!1,this.enableRiveAssetCDN=!0,this._volume=1,this._artboardWidth=void 0,this._artboardHeight=void 0,this._devicePixelRatioUsed=1,this._hasZeroSize=!1,this._needsRedraw=!1,this._currentCanvasWidth=0,this._currentCanvasHeight=0,this._audioEventListener=null,this._boundDraw=null,this._viewModelInstance=null,this._dataEnums=null,this.drawOptimization=R.DrawOnChanged,this.durations=[],this.frameTimes=[],this.frameCount=0,this.isTouchScrollEnabled=!1,this.onCanvasResize=function(X){var le=y._hasZeroSize!==X;y._hasZeroSize=X,X?(!y._layout.maxX||!y._layout.maxY)&&y.resizeToCanvas():le&&y.resizeDrawingSurfaceToCanvas()},this.renderSecondTimer=0,this._boundDraw=this.draw.bind(this),this.canvas=d.canvas,d.canvas.constructor===HTMLCanvasElement&&(this._observed=ie.add(this.canvas,this.onCanvasResize)),this._currentCanvasWidth=this.canvas.width,this._currentCanvasHeight=this.canvas.height,this.src=d.src,this.buffer=d.buffer,this.riveFile=d.riveFile,this.layout=(w=d.layout)!==null&&w!==void 0?w:new N,this.shouldDisableRiveListeners=!!d.shouldDisableRiveListeners,this.isTouchScrollEnabled=!!d.isTouchScrollEnabled,this.automaticallyHandleEvents=!!d.automaticallyHandleEvents,this.dispatchPointerExit=d.dispatchPointerExit===!1?d.dispatchPointerExit:this.dispatchPointerExit,this.enableMultiTouch=!!d.enableMultiTouch,this.drawOptimization=(k=d.drawingOptions)!==null&&k!==void 0?k:this.drawOptimization,this.enableRiveAssetCDN=d.enableRiveAssetCDN===void 0?!0:d.enableRiveAssetCDN,this.eventManager=new ce,d.onLoad&&this.on(V.Load,d.onLoad),d.onLoadError&&this.on(V.LoadError,d.onLoadError),d.onPlay&&this.on(V.Play,d.onPlay),d.onPause&&this.on(V.Pause,d.onPause),d.onStop&&this.on(V.Stop,d.onStop),d.onLoop&&this.on(V.Loop,d.onLoop),d.onStateChange&&this.on(V.StateChange,d.onStateChange),d.onAdvance&&this.on(V.Advance,d.onAdvance),d.onload&&!d.onLoad&&this.on(V.Load,d.onload),d.onloaderror&&!d.onLoadError&&this.on(V.LoadError,d.onloaderror),d.onplay&&!d.onPlay&&this.on(V.Play,d.onplay),d.onpause&&!d.onPause&&this.on(V.Pause,d.onpause),d.onstop&&!d.onStop&&this.on(V.Stop,d.onstop),d.onloop&&!d.onLoop&&this.on(V.Loop,d.onloop),d.onstatechange&&!d.onStateChange&&this.on(V.StateChange,d.onstatechange),d.assetLoader&&(this.assetLoader=d.assetLoader),this.taskQueue=new me(this.eventManager),this.init({src:this.src,buffer:this.buffer,riveFile:this.riveFile,autoplay:d.autoplay,autoBind:d.autoBind,animations:d.animations,stateMachines:d.stateMachines,artboard:d.artboard,useOffscreenRenderer:d.useOffscreenRenderer})}return Object.defineProperty(S.prototype,"viewModelCount",{get:function(){return this.file.viewModelCount()},enumerable:!1,configurable:!0}),S.new=function(d){return console.warn("This function is deprecated: please use `new Rive({})` instead"),new S(d)},S.prototype.onSystemAudioChanged=function(){this.volume=this._volume},S.prototype.init=function(d){var y=this,w=d.src,k=d.buffer,X=d.riveFile,le=d.animations,de=d.stateMachines,_e=d.artboard,Me=d.autoplay,De=Me===void 0?!1:Me,tt=d.useOffscreenRenderer,$e=tt===void 0?!1:tt,ye=d.autoBind,H=ye===void 0?!1:ye;if(!this.destroyed){if(this.src=w,this.buffer=k,this.riveFile=X,!this.src&&!this.buffer&&!this.riveFile)throw new T(S.missingErrorMessage);var Le=ge(le),Re=ge(de);this.loaded=!1,this.readyForPlaying=!1,G.awaitInstance().then(function(ke){y.destroyed||(y.runtime=ke,y.removeRiveListeners(),y.deleteRiveRenderer(),y.renderer=y.runtime.makeRenderer(y.canvas,$e),y.canvas.width||y.canvas.height||y.resizeDrawingSurfaceToCanvas(),y.initData(_e,Le,Re,De,H).then(function(Ae){if(Ae)return y.setupRiveListeners()}).catch(function(Ae){console.error(Ae)}))}).catch(function(ke){console.error(ke)})}},S.prototype.setupRiveListeners=function(d){var y=this;if(this.eventCleanup&&this.eventCleanup(),!this.shouldDisableRiveListeners){var w=(this.animator.stateMachines||[]).filter(function(de){return de.playing&&y.runtime.hasListeners(de.instance)}).map(function(de){return de.instance}),k=this.isTouchScrollEnabled,X=this.dispatchPointerExit,le=this.enableMultiTouch;d&&"isTouchScrollEnabled"in d&&(k=d.isTouchScrollEnabled),this.eventCleanup=(0,f.registerTouchInteractions)({canvas:this.canvas,artboard:this.artboard,stateMachines:w,renderer:this.renderer,rive:this.runtime,fit:this._layout.runtimeFit(this.runtime),alignment:this._layout.runtimeAlignment(this.runtime),isTouchScrollEnabled:k,dispatchPointerExit:X,enableMultiTouch:le,layoutScaleFactor:this._layout.layoutScaleFactor})}},S.prototype.removeRiveListeners=function(){this.eventCleanup&&(this.eventCleanup(),this.eventCleanup=null)},S.prototype.initializeAudio=function(){var d=this,y;pe.status==fe.UNAVAILABLE&&!((y=this.artboard)===null||y===void 0)&&y.hasAudio&&this._audioEventListener===null&&(this._audioEventListener={type:V.AudioStatusChange,callback:function(){return d.onSystemAudioChanged()}},pe.add(this._audioEventListener),pe.establishAudio())},S.prototype.initArtboardSize=function(){this.artboard&&(this._artboardWidth=this.artboard.width=this._artboardWidth||this.artboard.width,this._artboardHeight=this.artboard.height=this._artboardHeight||this.artboard.height)},S.prototype.initData=function(d,y,w,k,X){return _(this,void 0,void 0,function(){var le,de,_e,Me;return M(this,function(De){switch(De.label){case 0:return De.trys.push([0,3,,4]),this.riveFile!=null?[3,2]:(le=new Ce({src:this.src,buffer:this.buffer,enableRiveAssetCDN:this.enableRiveAssetCDN,assetLoader:this.assetLoader}),this.riveFile=le,[4,le.init()]);case 1:if(De.sent(),this.destroyed)return le.destroyIfUnused(),[2,!1];De.label=2;case 2:return this.file=this.riveFile.getInstance(),this.initArtboard(d,y,w,k,X),this.initArtboardSize(),this.initializeAudio(),this.loaded=!0,this.eventManager.fire({type:V.Load,data:(Me=this.src)!==null&&Me!==void 0?Me:"buffer"}),this.animator.advanceIfPaused(),this.readyForPlaying=!0,this.taskQueue.process(),this.drawFrame(),[2,!0];case 3:return de=De.sent(),_e=b(de),console.warn(_e),this.eventManager.fire({type:V.LoadError,data:_e}),[2,Promise.reject(_e)];case 4:return[2]}})})},S.prototype.initArtboard=function(d,y,w,k,X){if(this.file){var le=d?this.file.artboardByName(d):this.file.defaultArtboard();if(!le){var de="Invalid artboard name or no default artboard";console.warn(de),this.eventManager.fire({type:V.LoadError,data:de});return}this.artboard=le,le.volume=this._volume*pe.systemVolume,this.animator=new we(this.runtime,this.artboard,this.eventManager);var _e;if(y.length>0||w.length>0?(_e=y.concat(w),this.animator.initLinearAnimations(y,k),this.animator.initStateMachines(w,k)):_e=[this.animator.atLeastOne(k,!1)],this.taskQueue.add({event:{type:k?V.Play:V.Pause,data:_e}}),X){var Me=this.file.defaultArtboardViewModel(le);if(Me!==null){var De=Me.defaultInstance();if(De!==null){var tt=new Xe(De,null);(0,f.createFinalization)(tt,tt.runtimeInstance),this.bindViewModelInstance(tt)}}}}},S.prototype.drawFrame=function(){var d,y;!((d=document?.timeline)===null||d===void 0)&&d.currentTime?this.loaded&&this.artboard&&!this.frameRequestId&&(this._boundDraw(document.timeline.currentTime),(y=this.runtime)===null||y===void 0||y.resolveAnimationFrame()):this.scheduleRendering()},S.prototype._canvasSizeChanged=function(){var d=!1;return this.canvas&&(this.canvas.width!==this._currentCanvasWidth&&(this._currentCanvasWidth=this.canvas.width,d=!0),this.canvas.height!==this._currentCanvasHeight&&(this._currentCanvasHeight=this.canvas.height,d=!0)),d},S.prototype.draw=function(d,y){var w;this.frameRequestId=null;var k=performance.now();this.lastRenderTime||(this.lastRenderTime=d),this.renderSecondTimer+=d-this.lastRenderTime,this.renderSecondTimer>5e3&&(this.renderSecondTimer=0,y?.());var X=(d-this.lastRenderTime)/1e3;this.lastRenderTime=d;for(var le=this.animator.animations.filter(function(Tt){return Tt.playing||Tt.needsScrub}).sort(function(Tt){return Tt.needsScrub?-1:1}),de=0,_e=le;de<_e.length;de++){var Me=_e[de];Me.advance(X),Me.instance.didLoop&&(Me.loopCount+=1),Me.apply(1)}for(var De=this.animator.stateMachines.filter(function(Tt){return Tt.playing}),tt=0,$e=De;tt<$e.length;tt++){var ye=$e[tt],H=ye.reportedEventCount();if(H)for(var Le=0;Le<H;Le++){var Re=ye.reportedEventAt(Le);if(Re)if(Re.type===Q.OpenUrl){if(this.eventManager.fire({type:V.RiveEvent,data:Re}),this.automaticallyHandleEvents){var ke=document.createElement("a"),Ae=Re,_t=Ae.url,pt=Ae.target,bt=(0,f.sanitizeUrl)(_t);_t&&ke.setAttribute("href",bt),pt&&ke.setAttribute("target",pt),bt&&bt!==f.BLANK_URL&&ke.click()}}else this.eventManager.fire({type:V.RiveEvent,data:Re})}ye.advanceAndApply(X)}this.animator.stateMachines.length==0&&this.artboard.advance(X);var xt=this.renderer;this._hasZeroSize||(this.drawOptimization==R.AlwaysDraw||this.artboard.didChange()||this._needsRedraw||this._canvasSizeChanged())&&(xt.clear(),xt.save(),this.alignRenderer(),this.artboard.draw(xt),xt.restore(),xt.flush(),this._needsRedraw=!1),this.animator.handleLooping(),this.animator.handleStateChanges(),this.animator.handleAdvancing(X),this.frameCount++;var je=performance.now();for(this.frameTimes.push(je),this.durations.push(je-k);this.frameTimes[0]<=je-1e3;)this.frameTimes.shift(),this.durations.shift();(w=this._viewModelInstance)===null||w===void 0||w.handleCallbacks(),this.animator.isPlaying?this.scheduleRendering():this.animator.isPaused?this.lastRenderTime=0:this.animator.isStopped&&(this.lastRenderTime=0)},S.prototype.alignRenderer=function(){var d=this,y=d.renderer,w=d.runtime,k=d._layout,X=d.artboard;y.align(k.runtimeFit(w),k.runtimeAlignment(w),{minX:k.minX,minY:k.minY,maxX:k.maxX,maxY:k.maxY},X.bounds,this._devicePixelRatioUsed*k.layoutScaleFactor)},Object.defineProperty(S.prototype,"fps",{get:function(){return this.durations.length},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"frameTime",{get:function(){return this.durations.length===0?0:(this.durations.reduce(function(d,y){return d+y},0)/this.durations.length).toFixed(4)},enumerable:!1,configurable:!0}),S.prototype.cleanup=function(){var d,y;this.destroyed=!0,this.stopRendering(),this.cleanupInstances(),this._observed!==null&&ie.remove(this._observed),this.removeRiveListeners(),this.file&&((d=this.riveFile)===null||d===void 0||d.cleanup(),this.file=null),this.riveFile=null,this.deleteRiveRenderer(),this._audioEventListener!==null&&(pe.remove(this._audioEventListener),this._audioEventListener=null),(y=this._viewModelInstance)===null||y===void 0||y.cleanup(),this._viewModelInstance=null,this._dataEnums=null},S.prototype.deleteRiveRenderer=function(){var d;(d=this.renderer)===null||d===void 0||d.delete(),this.renderer=null},S.prototype.cleanupInstances=function(){this.eventCleanup!==null&&this.eventCleanup(),this.stop(),this.artboard&&(this.artboard.delete(),this.artboard=null)},S.prototype.retrieveTextRun=function(d){var y;if(!d){console.warn("No text run name provided");return}if(!this.artboard){console.warn("Tried to access text run, but the Artboard is null");return}var w=this.artboard.textRun(d);if(!w){console.warn("Could not access a text run with name '".concat(d,"' in the '").concat((y=this.artboard)===null||y===void 0?void 0:y.name,"' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime."));return}return w},S.prototype.getTextRunValue=function(d){var y=this.retrieveTextRun(d);return y?y.text:void 0},S.prototype.setTextRunValue=function(d,y){var w=this.retrieveTextRun(d);w&&(w.text=y)},S.prototype.play=function(d,y){var w=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return w.play(d,y)}});return}this.animator.play(d),this.eventCleanup&&this.eventCleanup(),this.setupRiveListeners(),this.startRendering()},S.prototype.pause=function(d){var y=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return y.pause(d)}});return}this.eventCleanup&&this.eventCleanup(),this.animator.pause(d)},S.prototype.scrub=function(d,y){var w=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return w.scrub(d,y)}});return}this.animator.scrub(d,y||0),this.drawFrame()},S.prototype.stop=function(d){var y=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return y.stop(d)}});return}this.animator&&this.animator.stop(d),this.eventCleanup&&this.eventCleanup()},S.prototype.reset=function(d){var y,w,k=d?.artboard,X=ge(d?.animations),le=ge(d?.stateMachines),de=(y=d?.autoplay)!==null&&y!==void 0?y:!1,_e=(w=d?.autoBind)!==null&&w!==void 0?w:!1;this.cleanupInstances(),this.initArtboard(k,X,le,de,_e),this.taskQueue.process()},S.prototype.load=function(d){this.file=null,this.stop(),this.init(d)},Object.defineProperty(S.prototype,"layout",{get:function(){return this._layout},set:function(d){this._layout=d,(!d.maxX||!d.maxY)&&this.resizeToCanvas(),this.loaded&&!this.animator.isPlaying&&this.drawFrame()},enumerable:!1,configurable:!0}),S.prototype.resizeToCanvas=function(){this._layout=this.layout.copyWith({minX:0,minY:0,maxX:this.canvas.width,maxY:this.canvas.height})},S.prototype.resizeDrawingSurfaceToCanvas=function(d){if(this.canvas instanceof HTMLCanvasElement&&window){var y=this.canvas.getBoundingClientRect(),w=y.width,k=y.height,X=d||window.devicePixelRatio||1;if(this.devicePixelRatioUsed=X,this.canvas.width=X*w,this.canvas.height=X*k,this._needsRedraw=!0,this.resizeToCanvas(),this.drawFrame(),this.layout.fit===E.Layout){var le=this._layout.layoutScaleFactor;this.artboard.width=w/le,this.artboard.height=k/le}}},Object.defineProperty(S.prototype,"source",{get:function(){return this.src},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"activeArtboard",{get:function(){return this.artboard?this.artboard.name:""},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"animationNames",{get:function(){if(!this.loaded||!this.artboard)return[];for(var d=[],y=0;y<this.artboard.animationCount();y++)d.push(this.artboard.animationByIndex(y).name);return d},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"stateMachineNames",{get:function(){if(!this.loaded||!this.artboard)return[];for(var d=[],y=0;y<this.artboard.stateMachineCount();y++)d.push(this.artboard.stateMachineByIndex(y).name);return d},enumerable:!1,configurable:!0}),S.prototype.stateMachineInputs=function(d){if(this.loaded){var y=this.animator.stateMachines.find(function(w){return w.name===d});return y?.inputs}},S.prototype.retrieveInputAtPath=function(d,y){if(!d){console.warn("No input name provided for path '".concat(y,"'"));return}if(!this.artboard){console.warn("Tried to access input: '".concat(d,"', at path: '").concat(y,"', but the Artboard is null"));return}var w=this.artboard.inputByPath(d,y);if(!w){console.warn("Could not access an input with name: '".concat(d,"', at path:'").concat(y,"'"));return}return w},S.prototype.setBooleanStateAtPath=function(d,y,w){var k=this.retrieveInputAtPath(d,w);k&&(k.type===B.Boolean?k.asBool().value=y:console.warn("Input with name: '".concat(d,"', at path:'").concat(w,"' is not a boolean")))},S.prototype.setNumberStateAtPath=function(d,y,w){var k=this.retrieveInputAtPath(d,w);k&&(k.type===B.Number?k.asNumber().value=y:console.warn("Input with name: '".concat(d,"', at path:'").concat(w,"' is not a number")))},S.prototype.fireStateAtPath=function(d,y){var w=this.retrieveInputAtPath(d,y);w&&(w.type===B.Trigger?w.asTrigger().fire():console.warn("Input with name: '".concat(d,"', at path:'").concat(y,"' is not a trigger")))},S.prototype.retrieveTextAtPath=function(d,y){if(!d){console.warn("No text name provided for path '".concat(y,"'"));return}if(!y){console.warn("No path provided for text '".concat(d,"'"));return}if(!this.artboard){console.warn("Tried to access text: '".concat(d,"', at path: '").concat(y,"', but the Artboard is null"));return}var w=this.artboard.textByPath(d,y);if(!w){console.warn("Could not access text with name: '".concat(d,"', at path:'").concat(y,"'"));return}return w},S.prototype.getTextRunValueAtPath=function(d,y){var w=this.retrieveTextAtPath(d,y);if(!w){console.warn("Could not get text with name: '".concat(d,"', at path:'").concat(y,"'"));return}return w.text},S.prototype.setTextRunValueAtPath=function(d,y,w){var k=this.retrieveTextAtPath(d,w);if(!k){console.warn("Could not set text with name: '".concat(d,"', at path:'").concat(w,"'"));return}k.text=y},Object.defineProperty(S.prototype,"playingStateMachineNames",{get:function(){return this.loaded?this.animator.stateMachines.filter(function(d){return d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"playingAnimationNames",{get:function(){return this.loaded?this.animator.animations.filter(function(d){return d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"pausedAnimationNames",{get:function(){return this.loaded?this.animator.animations.filter(function(d){return!d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"pausedStateMachineNames",{get:function(){return this.loaded?this.animator.stateMachines.filter(function(d){return!d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPlaying",{get:function(){return this.animator.isPlaying},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPaused",{get:function(){return this.animator.isPaused},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isStopped",{get:function(){var d,y;return(y=(d=this.animator)===null||d===void 0?void 0:d.isStopped)!==null&&y!==void 0?y:!0},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"bounds",{get:function(){return this.artboard?this.artboard.bounds:void 0},enumerable:!1,configurable:!0}),S.prototype.on=function(d,y){this.eventManager.add({type:d,callback:y})},S.prototype.off=function(d,y){this.eventManager.remove({type:d,callback:y})},S.prototype.unsubscribe=function(d,y){console.warn("This function is deprecated: please use `off()` instead."),this.off(d,y)},S.prototype.removeAllRiveEventListeners=function(d){this.eventManager.removeAll(d)},S.prototype.unsubscribeAll=function(d){console.warn("This function is deprecated: please use `removeAllRiveEventListeners()` instead."),this.removeAllRiveEventListeners(d)},S.prototype.stopRendering=function(){this.loaded&&this.frameRequestId&&(this.runtime.cancelAnimationFrame?this.runtime.cancelAnimationFrame(this.frameRequestId):cancelAnimationFrame(this.frameRequestId),this.frameRequestId=null)},S.prototype.startRendering=function(){this.drawFrame()},S.prototype.scheduleRendering=function(){this.loaded&&this.artboard&&!this.frameRequestId&&(this.runtime.requestAnimationFrame?this.frameRequestId=this.runtime.requestAnimationFrame(this._boundDraw):this.frameRequestId=requestAnimationFrame(this._boundDraw))},S.prototype.enableFPSCounter=function(d){this.runtime.enableFPSCounter(d)},S.prototype.disableFPSCounter=function(){this.runtime.disableFPSCounter()},Object.defineProperty(S.prototype,"contents",{get:function(){if(this.loaded){for(var d={artboards:[]},y=0;y<this.file.artboardCount();y++){for(var w=this.file.artboardByIndex(y),k={name:w.name,animations:[],stateMachines:[]},X=0;X<w.animationCount();X++){var le=w.animationByIndex(X);k.animations.push(le.name)}for(var de=0;de<w.stateMachineCount();de++){for(var _e=w.stateMachineByIndex(de),Me=_e.name,De=new this.runtime.StateMachineInstance(_e,w),tt=[],$e=0;$e<De.inputCount();$e++){var ye=De.input($e);tt.push({name:ye.name,type:ye.type})}k.stateMachines.push({name:Me,inputs:tt})}d.artboards.push(k)}return d}},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"volume",{get:function(){return this.artboard&&this.artboard.volume!==this._volume&&(this._volume=this.artboard.volume),this._volume},set:function(d){this._volume=d,this.artboard&&(this.artboard.volume=d*pe.systemVolume)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"artboardWidth",{get:function(){var d;return this.artboard?this.artboard.width:(d=this._artboardWidth)!==null&&d!==void 0?d:0},set:function(d){this._artboardWidth=d,this.artboard&&(this.artboard.width=d)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"artboardHeight",{get:function(){var d;return this.artboard?this.artboard.height:(d=this._artboardHeight)!==null&&d!==void 0?d:0},set:function(d){this._artboardHeight=d,this.artboard&&(this.artboard.height=d)},enumerable:!1,configurable:!0}),S.prototype.resetArtboardSize=function(){this.artboard?(this.artboard.resetArtboardSize(),this._artboardWidth=this.artboard.width,this._artboardHeight=this.artboard.height):(this._artboardWidth=void 0,this._artboardHeight=void 0)},Object.defineProperty(S.prototype,"devicePixelRatioUsed",{get:function(){return this._devicePixelRatioUsed},set:function(d){this._devicePixelRatioUsed=d},enumerable:!1,configurable:!0}),S.prototype.bindViewModelInstance=function(d){var y;this.artboard&&!this.destroyed&&d&&d.runtimeInstance&&(d.internalIncrementReferenceCount(),(y=this._viewModelInstance)===null||y===void 0||y.cleanup(),this._viewModelInstance=d,this.animator.stateMachines.length>0?this.animator.stateMachines.forEach(function(w){return w.bindViewModelInstance(d)}):this.artboard.bindViewModelInstance(d.runtimeInstance))},Object.defineProperty(S.prototype,"viewModelInstance",{get:function(){return this._viewModelInstance},enumerable:!1,configurable:!0}),S.prototype.viewModelByIndex=function(d){var y=this.file.viewModelByIndex(d);return y!==null?new Be(y):null},S.prototype.viewModelByName=function(d){var y;return(y=this.riveFile)===null||y===void 0?void 0:y.viewModelByName(d)},S.prototype.enums=function(){if(this._dataEnums===null){var d=this.file.enums();this._dataEnums=d.map(function(y){return new Qe(y)})}return this._dataEnums},S.prototype.defaultViewModel=function(){if(this.artboard){var d=this.file.defaultArtboardViewModel(this.artboard);if(d)return new Be(d)}return null},S.prototype.getArtboard=function(d){var y,w;return(w=(y=this.riveFile)===null||y===void 0?void 0:y.getArtboard(d))!==null&&w!==void 0?w:null},S.prototype.getBindableArtboard=function(d){var y,w;return(w=(y=this.riveFile)===null||y===void 0?void 0:y.getBindableArtboard(d))!==null&&w!==void 0?w:null},S.prototype.getDefaultBindableArtboard=function(){var d,y;return(y=(d=this.riveFile)===null||d===void 0?void 0:d.getDefaultBindableArtboard())!==null&&y!==void 0?y:null},S.missingErrorMessage="Rive source file or data buffer required",S.cleanupErrorMessage="Attempt to use file after calling cleanup.",S})(),Be=(function(){function S(d){this._viewModel=d}return Object.defineProperty(S.prototype,"instanceCount",{get:function(){return this._viewModel.instanceCount},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"name",{get:function(){return this._viewModel.name},enumerable:!1,configurable:!0}),S.prototype.instanceByIndex=function(d){var y=this._viewModel.instanceByIndex(d);if(y!==null){var w=new Xe(y,null);return(0,f.createFinalization)(w,y),w}return null},S.prototype.instanceByName=function(d){var y=this._viewModel.instanceByName(d);if(y!==null){var w=new Xe(y,null);return(0,f.createFinalization)(w,y),w}return null},S.prototype.defaultInstance=function(){var d=this._viewModel.defaultInstance();if(d!==null){var y=new Xe(d,null);return(0,f.createFinalization)(y,d),y}return null},S.prototype.instance=function(){var d=this._viewModel.instance();if(d!==null){var y=new Xe(d,null);return(0,f.createFinalization)(y,d),y}return null},Object.defineProperty(S.prototype,"properties",{get:function(){return this._viewModel.getProperties()},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"instanceNames",{get:function(){return this._viewModel.getInstanceNames()},enumerable:!1,configurable:!0}),S})(),Qe=(function(){function S(d){this._dataEnum=d}return Object.defineProperty(S.prototype,"name",{get:function(){return this._dataEnum.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"values",{get:function(){return this._dataEnum.values},enumerable:!1,configurable:!0}),S})(),ze;(function(S){S.Number="number",S.String="string",S.Boolean="boolean",S.Color="color",S.Trigger="trigger",S.Enum="enum",S.List="list",S.Image="image",S.Artboard="artboard"})(ze||(ze={}));var Xe=(function(){function S(d,y){this._parents=[],this._children=[],this._viewModelInstances=new Map,this._propertiesWithCallbacks=[],this._referenceCount=0,this.selfUnref=!1,this._runtimeInstance=d,y!==null&&this._parents.push(y)}return Object.defineProperty(S.prototype,"runtimeInstance",{get:function(){return this._runtimeInstance},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"nativeInstance",{get:function(){return this._runtimeInstance},enumerable:!1,configurable:!0}),S.prototype.handleCallbacks=function(){this._propertiesWithCallbacks.length!==0&&(this._propertiesWithCallbacks.forEach(function(d){d.handleCallbacks()}),this._propertiesWithCallbacks.forEach(function(d){d.clearChanges()})),this._children.forEach(function(d){return d.handleCallbacks()})},S.prototype.addParent=function(d){this._parents.includes(d)||(this._parents.push(d),(this._propertiesWithCallbacks.length>0||this._children.length>0)&&d.addToViewModelCallbacks(this))},S.prototype.removeParent=function(d){var y=this._parents.indexOf(d);if(y!==-1){var w=this._parents[y];w.removeFromViewModelCallbacks(this),this._parents.splice(y,1)}},S.prototype.addToPropertyCallbacks=function(d){var y=this;this._propertiesWithCallbacks.includes(d)||(this._propertiesWithCallbacks.push(d),this._propertiesWithCallbacks.length>0&&this._parents.forEach(function(w){w.addToViewModelCallbacks(y)}))},S.prototype.removeFromPropertyCallbacks=function(d){var y=this;this._propertiesWithCallbacks.includes(d)&&(this._propertiesWithCallbacks=this._propertiesWithCallbacks.filter(function(w){return w!==d}),this._children.length===0&&this._propertiesWithCallbacks.length===0&&this._parents.forEach(function(w){w.removeFromViewModelCallbacks(y)}))},S.prototype.addToViewModelCallbacks=function(d){var y=this;this._children.includes(d)||(this._children.push(d),this._parents.forEach(function(w){w.addToViewModelCallbacks(y)}))},S.prototype.removeFromViewModelCallbacks=function(d){var y=this;this._children.includes(d)&&(this._children=this._children.filter(function(w){return w!==d}),this._children.length===0&&this._propertiesWithCallbacks.length===0&&this._parents.forEach(function(w){w.removeFromViewModelCallbacks(y)}))},S.prototype.clearCallbacks=function(){this._propertiesWithCallbacks.forEach(function(d){d.clearCallbacks()})},S.prototype.propertyFromPath=function(d,y){var w=d.split("/");return this.propertyFromPathSegments(w,0,y)},S.prototype.viewModelFromPathSegments=function(d,y){var w=this.internalViewModelInstance(d[y]);return w!==null?y==d.length-1?w:w.viewModelFromPathSegments(d,y++):null},S.prototype.propertyFromPathSegments=function(d,y,w){var k,X,le,de,_e,Me,De,tt,$e,ye,H,Le,Re,ke,Ae,_t,pt,bt;if(y<d.length-1){var xt=this.internalViewModelInstance(d[y]);return xt!==null?xt.propertyFromPathSegments(d,y+1,w):null}var je=null;switch(w){case ze.Number:if(je=(X=(k=this._runtimeInstance)===null||k===void 0?void 0:k.number(d[y]))!==null&&X!==void 0?X:null,je!==null)return new Pt(je,this);break;case ze.String:if(je=(de=(le=this._runtimeInstance)===null||le===void 0?void 0:le.string(d[y]))!==null&&de!==void 0?de:null,je!==null)return new ne(je,this);break;case ze.Boolean:if(je=(Me=(_e=this._runtimeInstance)===null||_e===void 0?void 0:_e.boolean(d[y]))!==null&&Me!==void 0?Me:null,je!==null)return new Ke(je,this);break;case ze.Color:if(je=(tt=(De=this._runtimeInstance)===null||De===void 0?void 0:De.color(d[y]))!==null&&tt!==void 0?tt:null,je!==null)return new He(je,this);break;case ze.Trigger:if(je=(ye=($e=this._runtimeInstance)===null||$e===void 0?void 0:$e.trigger(d[y]))!==null&&ye!==void 0?ye:null,je!==null)return new et(je,this);break;case ze.Enum:if(je=(Le=(H=this._runtimeInstance)===null||H===void 0?void 0:H.enum(d[y]))!==null&&Le!==void 0?Le:null,je!==null)return new Oe(je,this);break;case ze.List:if(je=(ke=(Re=this._runtimeInstance)===null||Re===void 0?void 0:Re.list(d[y]))!==null&&ke!==void 0?ke:null,je!==null)return new yt(je,this);break;case ze.Image:if(je=(_t=(Ae=this._runtimeInstance)===null||Ae===void 0?void 0:Ae.image(d[y]))!==null&&_t!==void 0?_t:null,je!==null)return new D(je,this);break;case ze.Artboard:if(je=(bt=(pt=this._runtimeInstance)===null||pt===void 0?void 0:pt.artboard(d[y]))!==null&&bt!==void 0?bt:null,je!==null)return new I(je,this);break}return null},S.prototype.internalViewModelInstance=function(d){var y;if(this._viewModelInstances.has(d))return this._viewModelInstances.get(d);var w=(y=this._runtimeInstance)===null||y===void 0?void 0:y.viewModel(d);if(w!==null){var k=new S(w,this);return(0,f.createFinalization)(k,w),k.internalIncrementReferenceCount(),this._viewModelInstances.set(d,k),k}return null},S.prototype.number=function(d){var y=this.propertyFromPath(d,ze.Number);return y},S.prototype.string=function(d){var y=this.propertyFromPath(d,ze.String);return y},S.prototype.boolean=function(d){var y=this.propertyFromPath(d,ze.Boolean);return y},S.prototype.color=function(d){var y=this.propertyFromPath(d,ze.Color);return y},S.prototype.trigger=function(d){var y=this.propertyFromPath(d,ze.Trigger);return y},S.prototype.enum=function(d){var y=this.propertyFromPath(d,ze.Enum);return y},S.prototype.list=function(d){var y=this.propertyFromPath(d,ze.List);return y},S.prototype.image=function(d){var y=this.propertyFromPath(d,ze.Image);return y},S.prototype.artboard=function(d){var y=this.propertyFromPath(d,ze.Artboard);return y},S.prototype.viewModel=function(d){var y=d.split("/"),w=y.length>1?this.viewModelFromPathSegments(y.slice(0,y.length-1),0):this;return w!=null?w.internalViewModelInstance(y[y.length-1]):null},S.prototype.internalReplaceViewModel=function(d,y){var w;if(y.runtimeInstance!==null){var k=((w=this._runtimeInstance)===null||w===void 0?void 0:w.replaceViewModel(d,y.runtimeInstance))||!1;if(k){y.internalIncrementReferenceCount();var X=this.internalViewModelInstance(d);X!==null&&(X.removeParent(this),this._children.includes(X)&&(this._children=this._children.filter(function(le){return le!==X})),X.cleanup()),this._viewModelInstances.set(d,y),y.addParent(this)}return k}return!1},S.prototype.replaceViewModel=function(d,y){var w,k=d.split("/"),X=k.length>1?this.viewModelFromPathSegments(k.slice(0,k.length-1),0):this;return(w=X?.internalReplaceViewModel(k[k.length-1],y))!==null&&w!==void 0?w:!1},S.prototype.incrementReferenceCount=function(){var d;this._referenceCount++,(d=this._runtimeInstance)===null||d===void 0||d.incrementReferenceCount()},S.prototype.decrementReferenceCount=function(){var d;this._referenceCount--,(d=this._runtimeInstance)===null||d===void 0||d.decrementReferenceCount()},Object.defineProperty(S.prototype,"properties",{get:function(){var d;return((d=this._runtimeInstance)===null||d===void 0?void 0:d.getProperties().map(function(y){return g({},y)}))||[]},enumerable:!1,configurable:!0}),S.prototype.internalIncrementReferenceCount=function(){this._referenceCount++},S.prototype.cleanup=function(){var d=this,y;if(this._referenceCount--,this._referenceCount<=0){this.selfUnref&&((y=this._runtimeInstance)===null||y===void 0||y.unref()),this._runtimeInstance=null,this.clearCallbacks(),this._propertiesWithCallbacks=[],this._viewModelInstances.forEach(function(X){X.cleanup()}),this._viewModelInstances.clear();var w=v([],this._children,!0);this._children.length=0;var k=v([],this._parents,!0);this._parents.length=0,w.forEach(function(X){X.removeParent(d)}),k.forEach(function(X){X.removeFromViewModelCallbacks(d)})}},S})(),Ze=(function(){function S(d,y){this.callbacks=[],this._viewModelInstanceValue=d,this._parentViewModel=y}return S.prototype.on=function(d){this.callbacks.length===0&&this._viewModelInstanceValue.clearChanges(),this.callbacks.includes(d)||(this.callbacks.push(d),this._parentViewModel.addToPropertyCallbacks(this))},S.prototype.off=function(d){d?this.callbacks=this.callbacks.filter(function(y){return y!==d}):this.callbacks.length=0,this.callbacks.length===0&&this._parentViewModel.removeFromPropertyCallbacks(this)},S.prototype.internalHandleCallback=function(d){},S.prototype.handleCallbacks=function(){var d=this;this._viewModelInstanceValue.hasChanged&&this.callbacks.forEach(function(y){d.internalHandleCallback(y)})},S.prototype.clearChanges=function(){this._viewModelInstanceValue.clearChanges()},S.prototype.clearCallbacks=function(){this.callbacks.length=0},Object.defineProperty(S.prototype,"name",{get:function(){return this._viewModelInstanceValue.name},enumerable:!1,configurable:!0}),S})(),ne=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(y){this._viewModelInstanceValue.value=y},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y(this.value)},d})(Ze),Pt=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(y){this._viewModelInstanceValue.value=y},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y(this.value)},d})(Ze),Ke=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(y){this._viewModelInstanceValue.value=y},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y(this.value)},d})(Ze),et=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return d.prototype.trigger=function(){return this._viewModelInstanceValue.trigger()},d.prototype.internalHandleCallback=function(y){y()},d})(Ze),Oe=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(y){this._viewModelInstanceValue.value=y},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"valueIndex",{get:function(){return this._viewModelInstanceValue.valueIndex},set:function(y){this._viewModelInstanceValue.valueIndex=y},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"values",{get:function(){return this._viewModelInstanceValue.values},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y(this.value)},d})(Ze),yt=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"length",{get:function(){return this._viewModelInstanceValue.size},enumerable:!1,configurable:!0}),d.prototype.addInstance=function(y){y.runtimeInstance!=null&&(this._viewModelInstanceValue.addInstance(y.runtimeInstance),y.addParent(this._parentViewModel))},d.prototype.addInstanceAt=function(y,w){return y.runtimeInstance!=null&&this._viewModelInstanceValue.addInstanceAt(y.runtimeInstance,w)?(y.addParent(this._parentViewModel),!0):!1},d.prototype.removeInstance=function(y){y.runtimeInstance!=null&&(this._viewModelInstanceValue.removeInstance(y.runtimeInstance),y.removeParent(this._parentViewModel))},d.prototype.removeInstanceAt=function(y){this._viewModelInstanceValue.removeInstanceAt(y)},d.prototype.instanceAt=function(y){var w=this._viewModelInstanceValue.instanceAt(y);if(w!=null){var k=new Xe(w,this._parentViewModel);return(0,f.createFinalization)(k,w),k}return null},d.prototype.swap=function(y,w){this._viewModelInstanceValue.swap(y,w)},d.prototype.internalHandleCallback=function(y){y()},d})(Ze),He=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(y){this._viewModelInstanceValue.value=y},enumerable:!1,configurable:!0}),d.prototype.rgb=function(y,w,k){this._viewModelInstanceValue.rgb(y,w,k)},d.prototype.rgba=function(y,w,k,X){this._viewModelInstanceValue.argb(X,y,w,k)},d.prototype.argb=function(y,w,k,X){this._viewModelInstanceValue.argb(y,w,k,X)},d.prototype.alpha=function(y){this._viewModelInstanceValue.alpha(y)},d.prototype.opacity=function(y){this._viewModelInstanceValue.alpha(Math.round(Math.max(0,Math.min(1,y))*255))},d.prototype.internalHandleCallback=function(y){y(this.value)},d})(Ze),D=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{set:function(y){var w;this._viewModelInstanceValue.value((w=y?.nativeImage)!==null&&w!==void 0?w:null)},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y()},d})(Ze),I=(function(S){p(d,S);function d(y,w){return S.call(this,y,w)||this}return Object.defineProperty(d.prototype,"value",{set:function(y){var w,k,X;y.isBindableArtboard?X=y:X=y.file.internalBindableArtboardFromArtboard(y.nativeArtboard),this._viewModelInstanceValue.value((w=X?.nativeArtboard)!==null&&w!==void 0?w:null),X?.nativeViewModel&&this._viewModelInstanceValue.viewModelInstance((k=X?.nativeViewModel)!==null&&k!==void 0?k:null)},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(y){y()},d})(Ze),re=function(S){return _(void 0,void 0,void 0,function(){var d,y,w;return M(this,function(k){switch(k.label){case 0:return d=new Request(S),[4,fetch(d)];case 1:return y=k.sent(),[4,y.arrayBuffer()];case 2:return w=k.sent(),[2,w]}})})},ge=function(S){return typeof S=="string"?[S]:S instanceof Array?S:[]},be={EventManager:ce,TaskQueueManager:me},Se=function(S){return _(void 0,void 0,void 0,function(){var d,y,w;return M(this,function(k){switch(k.label){case 0:return d=new Promise(function(X){return G.getInstance(function(le){le.decodeAudio(S,X)})}),[4,d];case 1:return y=k.sent(),w=new f.AudioWrapper(y),f.finalizationRegistry.register(w,y),[2,w]}})})},Ne=function(S){return _(void 0,void 0,void 0,function(){var d,y,w;return M(this,function(k){switch(k.label){case 0:return d=new Promise(function(X){return G.getInstance(function(le){le.decodeImage(S,X)})}),[4,d];case 1:return y=k.sent(),w=new f.ImageWrapper(y),f.finalizationRegistry.register(w,y),[2,w]}})})},Ie=function(S){return _(void 0,void 0,void 0,function(){var d,y,w;return M(this,function(k){switch(k.label){case 0:return d=new Promise(function(X){return G.getInstance(function(le){le.decodeFont(S,X)})}),[4,d];case 1:return y=k.sent(),w=new f.FontWrapper(y),f.finalizationRegistry.register(w,y),[2,w]}})})}})(),a})())})(da)),da.exports}var Dh=My();Dh.RuntimeLoader.setWasmUrl(yy);class Dy{constructor(e,t,n="State Machine 1"){this.canvas=document.getElementById(t),this.cluster=new Dh.Rive({src:e,canvas:this.canvas,autoplay:!0,stateMachines:n,autoBind:!0,onLoad:()=>{this.vmi=this.cluster.viewModelInstance}})}getBoolean(e){return this.vmi?this.vmi.boolean(e).value:null}setBoolean(e,t){if(!this.vmi)return null;const n=this.vmi.boolean(e);n.value=t}getNumber(e){return this.vmi?this.vmi.number(e).value:null}setNumber(e,t){if(!this.vmi)return null;const n=this.vmi.number(e);n.value=t}getString(e){return this.vmi?this.vmi.string(e).value:null}setString(e,t){if(!this.vmi)return null;const n=this.vmi.string(e);n.value=t}}export{ad as A,us as B,by as C,Hn as D,No as E,yh as F,Oi as G,Ty as H,Th as I,Gn as J,ct as K,Pe as L,Pn as M,Lt as N,Ly as O,pn as P,Sy as Q,wh as R,Ey as S,b0 as T,cp as U,W as V,$v as W,Jo as X,Sa as Y,Fi as a,ol as b,sl as c,i0 as d,ht as e,ot as f,Wd as g,C0 as h,Pf as i,Gt as j,Iy as k,Ah as l,cn as m,Xt as n,Py as o,Dy as p,Si as q,wy as r,Vi as s,Ry as t,Cy as u,tl as v,Ay as w,ci as x,Xn as y,ki as z};

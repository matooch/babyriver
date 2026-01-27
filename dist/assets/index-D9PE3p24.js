(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const kl="160",If=0,Bc=1,Df=2,Qh=1,ed=2,_i=3,Ei=0,yn=1,Jn=2,Oi=0,Dr=1,zc=2,kc=3,Vc=4,Uf=5,Qi=100,Nf=101,Ff=102,Gc=103,Hc=104,Of=200,Bf=201,zf=202,kf=203,vl=204,yl=205,Vf=206,Gf=207,Hf=208,Wf=209,Xf=210,jf=211,qf=212,Yf=213,$f=214,Kf=0,Zf=1,Jf=2,zo=3,Qf=4,ep=5,tp=6,np=7,td=0,ip=1,rp=2,Bi=0,sp=1,op=2,ap=3,nd=4,lp=5,cp=6,Wc="attached",up="detached",id=300,Br=301,zr=302,ko=303,xl=304,qo=306,kr=1e3,Un=1001,Vo=1002,Jt=1003,Ml=1004,No=1005,_n=1006,rd=1007,rr=1008,zi=1009,hp=1010,dp=1011,Vl=1012,sd=1013,Ni=1014,xi=1015,Rs=1016,od=1017,ad=1018,tr=1020,fp=1021,Nn=1023,pp=1024,mp=1025,nr=1026,Vr=1027,gp=1028,ld=1029,_p=1030,cd=1031,ud=1033,Ma=33776,ba=33777,Sa=33778,Ea=33779,Xc=35840,jc=35841,qc=35842,Yc=35843,hd=36196,$c=37492,Kc=37496,Zc=37808,Jc=37809,Qc=37810,eu=37811,tu=37812,nu=37813,iu=37814,ru=37815,su=37816,ou=37817,au=37818,lu=37819,cu=37820,uu=37821,wa=36492,hu=36494,du=36495,vp=36283,fu=36284,pu=36285,mu=36286,Cs=2300,Gr=2301,Ta=2302,gu=2400,_u=2401,vu=2402,yp=2500,xp=0,dd=1,bl=2,fd=3e3,ki=3001,Mp=3200,bp=3201,pd=0,Sp=1,Fn="",Bt="srgb",Qt="srgb-linear",Gl="display-p3",Yo="display-p3-linear",Go="linear",Dt="srgb",Ho="rec709",Wo="p3",fr=7680,yu=519,Ep=512,wp=513,Tp=514,md=515,Ap=516,Rp=517,Cp=518,Pp=519,Sl=35044,xu="300 es",El=1035,Mi=2e3,Xo=2001;class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mu=1234567;const Ss=Math.PI/180,Hr=180/Math.PI;function qn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Xt(r,e,t){return Math.max(e,Math.min(t,r))}function Hl(r,e){return(r%e+e)%e}function Lp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ip(r,e,t){return r!==e?(t-r)/(e-r):0}function Es(r,e,t){return(1-t)*r+t*e}function Dp(r,e,t,n){return Es(r,e,1-Math.exp(-t*n))}function Up(r,e=1){return e-Math.abs(Hl(r,e*2)-e)}function Np(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Fp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Op(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Bp(r,e){return r+Math.random()*(e-r)}function zp(r){return r*(.5-Math.random())}function kp(r){r!==void 0&&(Mu=r);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vp(r){return r*Ss}function Gp(r){return r*Hr}function wl(r){return(r&r-1)===0&&r!==0}function Hp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function jo(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Wp(r,e,t,n,i){const s=Math.cos,a=Math.sin,l=s(t/2),u=a(t/2),h=s((e+n)/2),f=a((e+n)/2),m=s((e-n)/2),g=a((e-n)/2),y=s((n-e)/2),_=a((n-e)/2);switch(i){case"XYX":r.set(l*f,u*m,u*g,l*h);break;case"YZY":r.set(u*g,l*f,u*m,l*h);break;case"ZXZ":r.set(u*m,u*g,l*f,l*h);break;case"XZX":r.set(l*f,u*_,u*y,l*h);break;case"YXY":r.set(u*y,l*f,u*_,l*h);break;case"ZYZ":r.set(u*_,u*y,l*f,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const gd={DEG2RAD:Ss,RAD2DEG:Hr,generateUUID:qn,clamp:Xt,euclideanModulo:Hl,mapLinear:Lp,inverseLerp:Ip,lerp:Es,damp:Dp,pingpong:Up,smoothstep:Np,smootherstep:Fp,randInt:Op,randFloat:Bp,randFloatSpread:zp,seededRandom:kp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:wl,ceilPowerOfTwo:Hp,floorPowerOfTwo:jo,setQuaternionFromProperEuler:Wp,normalize:Rt,denormalize:Qn};class mt{constructor(e=0,t=0){mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,n,i,s,a,l,u,h){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,u,h)}set(e,t,n,i,s,a,l,u,h){const f=this.elements;return f[0]=e,f[1]=i,f[2]=l,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],f=n[4],m=n[7],g=n[2],y=n[5],_=n[8],w=i[0],b=i[3],M=i[6],D=i[1],R=i[4],N=i[7],W=i[2],F=i[5],B=i[8];return s[0]=a*w+l*D+u*W,s[3]=a*b+l*R+u*F,s[6]=a*M+l*N+u*B,s[1]=h*w+f*D+m*W,s[4]=h*b+f*R+m*F,s[7]=h*M+f*N+m*B,s[2]=g*w+y*D+_*W,s[5]=g*b+y*R+_*F,s[8]=g*M+y*N+_*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8];return t*a*f-t*l*h-n*s*f+n*l*u+i*s*h-i*a*u}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=f*a-l*h,g=l*u-f*s,y=h*s-a*u,_=t*m+n*g+i*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/_;return e[0]=m*w,e[1]=(i*h-f*n)*w,e[2]=(l*n-i*a)*w,e[3]=g*w,e[4]=(f*t-i*u)*w,e[5]=(i*s-l*t)*w,e[6]=y*w,e[7]=(n*u-h*t)*w,e[8]=(a*t-n*s)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){const u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-i*h,i*u,-i*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new ft;function _d(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ps(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xp(){const r=Ps("canvas");return r.style.display="block",r}const bu={};function ws(r){r in bu||(bu[r]=!0,console.warn(r))}const Su=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eu=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[Qt]:{transfer:Go,primaries:Ho,toReference:r=>r,fromReference:r=>r},[Bt]:{transfer:Dt,primaries:Ho,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Yo]:{transfer:Go,primaries:Wo,toReference:r=>r.applyMatrix3(Eu),fromReference:r=>r.applyMatrix3(Su)},[Gl]:{transfer:Dt,primaries:Wo,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Eu),fromReference:r=>r.applyMatrix3(Su).convertLinearToSRGB()}},jp=new Set([Qt,Yo]),St={enabled:!0,_workingColorSpace:Qt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!jp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;const n=eo[e].toReference,i=eo[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return eo[r].primaries},getTransfer:function(r){return r===Fn?Go:eo[r].transfer}};function Ur(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ra(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pr;class vd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pr===void 0&&(pr=Ps("canvas")),pr.width=e.width,pr.height=e.height;const n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ps("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ur(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ur(t[n]/255)*255):t[n]=Ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qp=0;class yd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=qn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(Ca(i[a].image)):s.push(Ca(i[a]))}else s=Ca(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ca(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yp=0;class on extends Yr{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=Un,i=Un,s=_n,a=rr,l=Nn,u=zi,h=on.DEFAULT_ANISOTROPY,f=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=qn(),this.name="",this.source=new yd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===ki?Bt:Fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Bt?ki:fd}set encoding(e){ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ki?Bt:Fn}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=id;on.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,i=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const u=e.elements,h=u[0],f=u[4],m=u[8],g=u[1],y=u[5],_=u[9],w=u[2],b=u[6],M=u[10];if(Math.abs(f-g)<.01&&Math.abs(m-w)<.01&&Math.abs(_-b)<.01){if(Math.abs(f+g)<.1&&Math.abs(m+w)<.1&&Math.abs(_+b)<.1&&Math.abs(h+y+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,N=(y+1)/2,W=(M+1)/2,F=(f+g)/4,B=(m+w)/4,de=(_+b)/4;return R>N&&R>W?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=F/n,s=B/n):N>W?N<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(N),n=F/i,s=de/i):W<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(W),n=B/s,i=de/s),this.set(n,i,s,t),this}let D=Math.sqrt((b-_)*(b-_)+(m-w)*(m-w)+(g-f)*(g-f));return Math.abs(D)<.001&&(D=1),this.x=(b-_)/D,this.y=(m-w)/D,this.z=(g-f)/D,this.w=Math.acos((h+y+M-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $p extends Yr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ki?Bt:Fn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new yd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends $p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xd extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kp extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let u=n[i+0],h=n[i+1],f=n[i+2],m=n[i+3];const g=s[a+0],y=s[a+1],_=s[a+2],w=s[a+3];if(l===0){e[t+0]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m;return}if(l===1){e[t+0]=g,e[t+1]=y,e[t+2]=_,e[t+3]=w;return}if(m!==w||u!==g||h!==y||f!==_){let b=1-l;const M=u*g+h*y+f*_+m*w,D=M>=0?1:-1,R=1-M*M;if(R>Number.EPSILON){const W=Math.sqrt(R),F=Math.atan2(W,M*D);b=Math.sin(b*F)/W,l=Math.sin(l*F)/W}const N=l*D;if(u=u*b+g*N,h=h*b+y*N,f=f*b+_*N,m=m*b+w*N,b===1-l){const W=1/Math.sqrt(u*u+h*h+f*f+m*m);u*=W,h*=W,f*=W,m*=W}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,i,s,a){const l=n[i],u=n[i+1],h=n[i+2],f=n[i+3],m=s[a],g=s[a+1],y=s[a+2],_=s[a+3];return e[t]=l*_+f*m+u*y-h*g,e[t+1]=u*_+f*g+h*m-l*y,e[t+2]=h*_+f*y+l*g-u*m,e[t+3]=f*_-l*m-u*g-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),f=l(i/2),m=l(s/2),g=u(n/2),y=u(i/2),_=u(s/2);switch(a){case"XYZ":this._x=g*f*m+h*y*_,this._y=h*y*m-g*f*_,this._z=h*f*_+g*y*m,this._w=h*f*m-g*y*_;break;case"YXZ":this._x=g*f*m+h*y*_,this._y=h*y*m-g*f*_,this._z=h*f*_-g*y*m,this._w=h*f*m+g*y*_;break;case"ZXY":this._x=g*f*m-h*y*_,this._y=h*y*m+g*f*_,this._z=h*f*_+g*y*m,this._w=h*f*m-g*y*_;break;case"ZYX":this._x=g*f*m-h*y*_,this._y=h*y*m+g*f*_,this._z=h*f*_-g*y*m,this._w=h*f*m+g*y*_;break;case"YZX":this._x=g*f*m+h*y*_,this._y=h*y*m+g*f*_,this._z=h*f*_-g*y*m,this._w=h*f*m-g*y*_;break;case"XZY":this._x=g*f*m-h*y*_,this._y=h*y*m-g*f*_,this._z=h*f*_+g*y*m,this._w=h*f*m+g*y*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],u=t[9],h=t[2],f=t[6],m=t[10],g=n+l+m;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(f-u)*y,this._y=(s-h)*y,this._z=(a-i)*y}else if(n>l&&n>m){const y=2*Math.sqrt(1+n-l-m);this._w=(f-u)/y,this._x=.25*y,this._y=(i+a)/y,this._z=(s+h)/y}else if(l>m){const y=2*Math.sqrt(1+l-n-m);this._w=(s-h)/y,this._x=(i+a)/y,this._y=.25*y,this._z=(u+f)/y}else{const y=2*Math.sqrt(1+m-n-l);this._w=(a-i)/y,this._x=(s+h)/y,this._y=(u+f)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+a*l+i*h-s*u,this._y=i*f+a*u+s*l-n*h,this._z=s*f+a*h+n*u-i*l,this._w=a*f-n*l-i*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let l=a*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const u=1-l*l;if(u<=Number.EPSILON){const y=1-t;return this._w=y*a+t*this._w,this._x=y*n+t*this._x,this._y=y*i+t*this._y,this._z=y*s+t*this._z,this.normalize(),this}const h=Math.sqrt(u),f=Math.atan2(h,l),m=Math.sin((1-t)*f)/h,g=Math.sin(t*f)/h;return this._w=a*m+this._w*g,this._x=n*m+this._x*g,this._y=i*m+this._y*g,this._z=s*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*i-l*n),f=2*(l*t-s*i),m=2*(s*n-a*t);return this.x=t+u*h+a*m-l*f,this.y=n+u*f+l*h-s*m,this.z=i+u*m+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,u=t.z;return this.x=i*u-s*l,this.y=s*a-n*u,this.z=n*l-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new k,wu=new Bn;class zn{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(s,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),no.subVectors(this.max,ps),mr.subVectors(e.a,ps),gr.subVectors(e.b,ps),_r.subVectors(e.c,ps),Ai.subVectors(gr,mr),Ri.subVectors(_r,gr),ji.subVectors(mr,_r);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ji.z,ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ji.z,0,-ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ji.y,ji.x,0];return!La(t,mr,gr,_r,no)||(t=[1,0,0,0,1,0,0,0,1],!La(t,mr,gr,_r,no))?!1:(io.crossVectors(Ai,Ri),t=[io.x,io.y,io.z],La(t,mr,gr,_r,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,to=new zn,mr=new k,gr=new k,_r=new k,Ai=new k,Ri=new k,ji=new k,ps=new k,no=new k,io=new k,qi=new k;function La(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qi.fromArray(r,s);const l=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),u=e.dot(qi),h=t.dot(qi),f=n.dot(qi);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>l)return!1}return!0}const Zp=new zn,ms=new k,Ia=new k;class kn{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Ia)),this.expandByPoint(ms.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new k,Da=new k,ro=new k,Ci=new k,Ua=new k,so=new k,Na=new k;class $o{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Da.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Da);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ro),l=Ci.dot(this.direction),u=-Ci.dot(ro),h=Ci.lengthSq(),f=Math.abs(1-a*a);let m,g,y,_;if(f>0)if(m=a*u-l,g=a*l-u,_=s*f,m>=0)if(g>=-_)if(g<=_){const w=1/f;m*=w,g*=w,y=m*(m+a*g+2*l)+g*(a*m+g+2*u)+h}else g=s,m=Math.max(0,-(a*g+l)),y=-m*m+g*(g+2*u)+h;else g=-s,m=Math.max(0,-(a*g+l)),y=-m*m+g*(g+2*u)+h;else g<=-_?(m=Math.max(0,-(-a*s+l)),g=m>0?-s:Math.min(Math.max(-s,-u),s),y=-m*m+g*(g+2*u)+h):g<=_?(m=0,g=Math.min(Math.max(-s,-u),s),y=g*(g+2*u)+h):(m=Math.max(0,-(a*s+l)),g=m>0?s:Math.min(Math.max(-s,-u),s),y=-m*m+g*(g+2*u)+h);else g=a>0?-s:s,m=Math.max(0,-(a*g+l)),y=-m*m+g*(g+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(Da).addScaledVector(ro,g),y}intersectSphere(e,t){di.subVectors(e.center,this.origin);const n=di.dot(this.direction),i=di.dot(di)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,l,u;const h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,g=this.origin;return h>=0?(n=(e.min.x-g.x)*h,i=(e.max.x-g.x)*h):(n=(e.max.x-g.x)*h,i=(e.min.x-g.x)*h),f>=0?(s=(e.min.y-g.y)*f,a=(e.max.y-g.y)*f):(s=(e.max.y-g.y)*f,a=(e.min.y-g.y)*f),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),m>=0?(l=(e.min.z-g.z)*m,u=(e.max.z-g.z)*m):(l=(e.max.z-g.z)*m,u=(e.min.z-g.z)*m),n>u||l>i)||((l>n||n!==n)&&(n=l),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,s){Ua.subVectors(t,e),so.subVectors(n,e),Na.crossVectors(Ua,so);let a=this.direction.dot(Na),l;if(a>0){if(i)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ci.subVectors(this.origin,e);const u=l*this.direction.dot(so.crossVectors(Ci,so));if(u<0)return null;const h=l*this.direction.dot(Ua.cross(Ci));if(h<0||u+h>a)return null;const f=-l*Ci.dot(Na);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,s,a,l,u,h,f,m,g,y,_,w,b){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,u,h,f,m,g,y,_,w,b)}set(e,t,n,i,s,a,l,u,h,f,m,g,y,_,w,b){const M=this.elements;return M[0]=e,M[4]=t,M[8]=n,M[12]=i,M[1]=s,M[5]=a,M[9]=l,M[13]=u,M[2]=h,M[6]=f,M[10]=m,M[14]=g,M[3]=y,M[7]=_,M[11]=w,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(i),h=Math.sin(i),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const g=a*f,y=a*m,_=l*f,w=l*m;t[0]=u*f,t[4]=-u*m,t[8]=h,t[1]=y+_*h,t[5]=g-w*h,t[9]=-l*u,t[2]=w-g*h,t[6]=_+y*h,t[10]=a*u}else if(e.order==="YXZ"){const g=u*f,y=u*m,_=h*f,w=h*m;t[0]=g+w*l,t[4]=_*l-y,t[8]=a*h,t[1]=a*m,t[5]=a*f,t[9]=-l,t[2]=y*l-_,t[6]=w+g*l,t[10]=a*u}else if(e.order==="ZXY"){const g=u*f,y=u*m,_=h*f,w=h*m;t[0]=g-w*l,t[4]=-a*m,t[8]=_+y*l,t[1]=y+_*l,t[5]=a*f,t[9]=w-g*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){const g=a*f,y=a*m,_=l*f,w=l*m;t[0]=u*f,t[4]=_*h-y,t[8]=g*h+w,t[1]=u*m,t[5]=w*h+g,t[9]=y*h-_,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){const g=a*u,y=a*h,_=l*u,w=l*h;t[0]=u*f,t[4]=w-g*m,t[8]=_*m+y,t[1]=m,t[5]=a*f,t[9]=-l*f,t[2]=-h*f,t[6]=y*m+_,t[10]=g-w*m}else if(e.order==="XZY"){const g=a*u,y=a*h,_=l*u,w=l*h;t[0]=u*f,t[4]=-m,t[8]=h*f,t[1]=g*m+w,t[5]=a*f,t[9]=y*m-_,t[2]=_*m-y,t[6]=l*f,t[10]=w*m+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jp,e,Qp)}lookAt(e,t,n){const i=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Pi.crossVectors(n,wn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Pi.crossVectors(n,wn)),Pi.normalize(),oo.crossVectors(wn,Pi),i[0]=Pi.x,i[4]=oo.x,i[8]=wn.x,i[1]=Pi.y,i[5]=oo.y,i[9]=wn.y,i[2]=Pi.z,i[6]=oo.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],f=n[1],m=n[5],g=n[9],y=n[13],_=n[2],w=n[6],b=n[10],M=n[14],D=n[3],R=n[7],N=n[11],W=n[15],F=i[0],B=i[4],de=i[8],A=i[12],P=i[1],K=i[5],ce=i[9],Te=i[13],O=i[2],te=i[6],re=i[10],fe=i[14],le=i[3],oe=i[7],ue=i[11],we=i[15];return s[0]=a*F+l*P+u*O+h*le,s[4]=a*B+l*K+u*te+h*oe,s[8]=a*de+l*ce+u*re+h*ue,s[12]=a*A+l*Te+u*fe+h*we,s[1]=f*F+m*P+g*O+y*le,s[5]=f*B+m*K+g*te+y*oe,s[9]=f*de+m*ce+g*re+y*ue,s[13]=f*A+m*Te+g*fe+y*we,s[2]=_*F+w*P+b*O+M*le,s[6]=_*B+w*K+b*te+M*oe,s[10]=_*de+w*ce+b*re+M*ue,s[14]=_*A+w*Te+b*fe+M*we,s[3]=D*F+R*P+N*O+W*le,s[7]=D*B+R*K+N*te+W*oe,s[11]=D*de+R*ce+N*re+W*ue,s[15]=D*A+R*Te+N*fe+W*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],u=e[9],h=e[13],f=e[2],m=e[6],g=e[10],y=e[14],_=e[3],w=e[7],b=e[11],M=e[15];return _*(+s*u*m-i*h*m-s*l*g+n*h*g+i*l*y-n*u*y)+w*(+t*u*y-t*h*g+s*a*g-i*a*y+i*h*f-s*u*f)+b*(+t*h*m-t*l*y-s*a*m+n*a*y+s*l*f-n*h*f)+M*(-i*l*f-t*u*m+t*l*g+i*a*m-n*a*g+n*u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],u=e[6],h=e[7],f=e[8],m=e[9],g=e[10],y=e[11],_=e[12],w=e[13],b=e[14],M=e[15],D=m*b*h-w*g*h+w*u*y-l*b*y-m*u*M+l*g*M,R=_*g*h-f*b*h-_*u*y+a*b*y+f*u*M-a*g*M,N=f*w*h-_*m*h+_*l*y-a*w*y-f*l*M+a*m*M,W=_*m*u-f*w*u-_*l*g+a*w*g+f*l*b-a*m*b,F=t*D+n*R+i*N+s*W;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return e[0]=D*B,e[1]=(w*g*s-m*b*s-w*i*y+n*b*y+m*i*M-n*g*M)*B,e[2]=(l*b*s-w*u*s+w*i*h-n*b*h-l*i*M+n*u*M)*B,e[3]=(m*u*s-l*g*s-m*i*h+n*g*h+l*i*y-n*u*y)*B,e[4]=R*B,e[5]=(f*b*s-_*g*s+_*i*y-t*b*y-f*i*M+t*g*M)*B,e[6]=(_*u*s-a*b*s-_*i*h+t*b*h+a*i*M-t*u*M)*B,e[7]=(a*g*s-f*u*s+f*i*h-t*g*h-a*i*y+t*u*y)*B,e[8]=N*B,e[9]=(_*m*s-f*w*s-_*n*y+t*w*y+f*n*M-t*m*M)*B,e[10]=(a*w*s-_*l*s+_*n*h-t*w*h-a*n*M+t*l*M)*B,e[11]=(f*l*s-a*m*s-f*n*h+t*m*h+a*n*y-t*l*y)*B,e[12]=W*B,e[13]=(f*w*i-_*m*i+_*n*g-t*w*g-f*n*b+t*m*b)*B,e[14]=(_*l*i-a*w*i-_*n*u+t*w*u+a*n*b-t*l*b)*B,e[15]=(a*m*i-f*l*i+f*n*u-t*m*u-a*n*g+t*l*g)*B,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,u=e.z,h=s*a,f=s*l;return this.set(h*a+n,h*l-i*u,h*u+i*l,0,h*l+i*u,f*l+n,f*u-i*a,0,h*u-i*l,f*u+i*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,l=t._z,u=t._w,h=s+s,f=a+a,m=l+l,g=s*h,y=s*f,_=s*m,w=a*f,b=a*m,M=l*m,D=u*h,R=u*f,N=u*m,W=n.x,F=n.y,B=n.z;return i[0]=(1-(w+M))*W,i[1]=(y+N)*W,i[2]=(_-R)*W,i[3]=0,i[4]=(y-N)*F,i[5]=(1-(g+M))*F,i[6]=(b+D)*F,i[7]=0,i[8]=(_+R)*B,i[9]=(b-D)*B,i[10]=(1-(g+w))*B,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=vr.set(i[0],i[1],i[2]).length();const a=vr.set(i[4],i[5],i[6]).length(),l=vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Wn.copy(this);const h=1/s,f=1/a,m=1/l;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=f,Wn.elements[5]*=f,Wn.elements[6]*=f,Wn.elements[8]*=m,Wn.elements[9]*=m,Wn.elements[10]*=m,t.setFromRotationMatrix(Wn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,a,l=Mi){const u=this.elements,h=2*s/(t-e),f=2*s/(n-i),m=(t+e)/(t-e),g=(n+i)/(n-i);let y,_;if(l===Mi)y=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(l===Xo)y=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=f,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=Mi){const u=this.elements,h=1/(t-e),f=1/(n-i),m=1/(a-s),g=(t+e)*h,y=(n+i)*f;let _,w;if(l===Mi)_=(a+s)*m,w=-2*m;else if(l===Xo)_=s*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=2*h,u[4]=0,u[8]=0,u[12]=-g,u[1]=0,u[5]=2*f,u[9]=0,u[13]=-y,u[2]=0,u[6]=0,u[10]=w,u[14]=-_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vr=new k,Wn=new ct,Jp=new k(0,0,0),Qp=new k(1,1,1),Pi=new k,oo=new k,wn=new k,Tu=new ct,Au=new Bn;class Ls{constructor(e=0,t=0,n=0,i=Ls.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],l=i[8],u=i[1],h=i[5],f=i[9],m=i[2],g=i[6],y=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,y),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,y),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Xt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,y));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ls.DEFAULT_ORDER="XYZ";class Md{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let em=0;const Ru=new k,yr=new Bn,fi=new ct,ao=new k,gs=new k,tm=new k,nm=new Bn,Cu=new k(1,0,0),Pu=new k(0,1,0),Lu=new k(0,0,1),im={type:"added"},rm={type:"removed"};class zt extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new k,t=new Ls,n=new Bn,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new ft}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(gs,ao,this.up):fi.lookAt(ao,gs,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(fi),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(im)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++){const l=i[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){const m=u[h];s(e.shapes,m)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(s(e.materials,this.material[u]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];i.animations.push(s(e.animations,u))}}if(t){const l=a(e.geometries),u=a(e.materials),h=a(e.textures),f=a(e.images),m=a(e.shapes),g=a(e.skeletons),y=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),y.length>0&&(n.animations=y),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}zt.DEFAULT_UP=new k(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new k,pi=new k,Fa=new k,mi=new k,xr=new k,Mr=new k,Iu=new k,Oa=new k,Ba=new k,za=new k;let lo=!1;class jn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Xn.subVectors(i,t),pi.subVectors(n,t),Fa.subVectors(e,t);const a=Xn.dot(Xn),l=Xn.dot(pi),u=Xn.dot(Fa),h=pi.dot(pi),f=pi.dot(Fa),m=a*h-l*l;if(m===0)return s.set(0,0,0),null;const g=1/m,y=(h*u-l*f)*g,_=(a*f-l*u)*g;return s.set(1-y-_,_,y)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(e,t,n,i,s,a,l,u){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),this.getInterpolation(e,t,n,i,s,a,l,u)}static getInterpolation(e,t,n,i,s,a,l,u){return this.getBarycoord(e,t,n,i,mi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,mi.x),u.addScaledVector(a,mi.y),u.addScaledVector(l,mi.z),u)}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),pi.subVectors(e,t),Xn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return lo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),lo=!0),jn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return jn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,l;xr.subVectors(i,n),Mr.subVectors(s,n),Oa.subVectors(e,n);const u=xr.dot(Oa),h=Mr.dot(Oa);if(u<=0&&h<=0)return t.copy(n);Ba.subVectors(e,i);const f=xr.dot(Ba),m=Mr.dot(Ba);if(f>=0&&m<=f)return t.copy(i);const g=u*m-f*h;if(g<=0&&u>=0&&f<=0)return a=u/(u-f),t.copy(n).addScaledVector(xr,a);za.subVectors(e,s);const y=xr.dot(za),_=Mr.dot(za);if(_>=0&&y<=_)return t.copy(s);const w=y*h-u*_;if(w<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(Mr,l);const b=f*_-y*m;if(b<=0&&m-f>=0&&y-_>=0)return Iu.subVectors(s,i),l=(m-f)/(m-f+(y-_)),t.copy(i).addScaledVector(Iu,l);const M=1/(b+w+g);return a=w*M,l=g*M,t.copy(n).addScaledVector(xr,a).addScaledVector(Mr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},co={h:0,s:0,l:0};function ka(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=St.workingColorSpace){if(e=Hl(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ka(a,s,e+1/3),this.g=ka(a,s,e),this.b=ka(a,s,e-1/3)}return St.toWorkingColorSpace(this,i),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return St.fromWorkingColorSpace(cn.copy(this),e),Math.round(Xt(cn.r*255,0,255))*65536+Math.round(Xt(cn.g*255,0,255))*256+Math.round(Xt(cn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(cn.copy(this),t);const n=cn.r,i=cn.g,s=cn.b,a=Math.max(n,i,s),l=Math.min(n,i,s);let u,h;const f=(l+a)/2;if(l===a)u=0,h=0;else{const m=a-l;switch(h=f<=.5?m/(a+l):m/(2-a-l),a){case n:u=(i-s)/m+(i<s?6:0);break;case i:u=(s-n)/m+2;break;case s:u=(n-i)/m+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Bt){St.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,n=cn.g,i=cn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(co);const n=Es(Li.h,co.h,t),i=Es(Li.s,co.s,t),s=Es(Li.l,co.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new lt;lt.NAMES=bd;let sm=0;class ni extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Dr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=yl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const l in s){const u=s[l];delete u.metadata,a.push(u)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ti extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gt=new k,uo=new mt;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sl&&(e.usage=this.usage),e}}class Sd extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ed extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class On extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let om=0;const In=new ct,Va=new zt,br=new k,Tn=new zn,_s=new zn,Zt=new k;class Cn extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)?Ed:Sd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new On(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];_s.setFromBufferAttribute(l),this.morphTargetsRelative?(Zt.addVectors(Tn.min,_s.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,_s.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(_s.min),Tn.expandByPoint(_s.max))}Tn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],u=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)Zt.fromBufferAttribute(l,h),u&&(br.fromBufferAttribute(e,h),Zt.add(br)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,l=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*l),4));const u=this.getAttribute("tangent").array,h=[],f=[];for(let P=0;P<l;P++)h[P]=new k,f[P]=new k;const m=new k,g=new k,y=new k,_=new mt,w=new mt,b=new mt,M=new k,D=new k;function R(P,K,ce){m.fromArray(i,P*3),g.fromArray(i,K*3),y.fromArray(i,ce*3),_.fromArray(a,P*2),w.fromArray(a,K*2),b.fromArray(a,ce*2),g.sub(m),y.sub(m),w.sub(_),b.sub(_);const Te=1/(w.x*b.y-b.x*w.y);isFinite(Te)&&(M.copy(g).multiplyScalar(b.y).addScaledVector(y,-w.y).multiplyScalar(Te),D.copy(y).multiplyScalar(w.x).addScaledVector(g,-b.x).multiplyScalar(Te),h[P].add(M),h[K].add(M),h[ce].add(M),f[P].add(D),f[K].add(D),f[ce].add(D))}let N=this.groups;N.length===0&&(N=[{start:0,count:n.length}]);for(let P=0,K=N.length;P<K;++P){const ce=N[P],Te=ce.start,O=ce.count;for(let te=Te,re=Te+O;te<re;te+=3)R(n[te+0],n[te+1],n[te+2])}const W=new k,F=new k,B=new k,de=new k;function A(P){B.fromArray(s,P*3),de.copy(B);const K=h[P];W.copy(K),W.sub(B.multiplyScalar(B.dot(K))).normalize(),F.crossVectors(de,K);const Te=F.dot(f[P])<0?-1:1;u[P*4]=W.x,u[P*4+1]=W.y,u[P*4+2]=W.z,u[P*4+3]=Te}for(let P=0,K=N.length;P<K;++P){const ce=N[P],Te=ce.start,O=ce.count;for(let te=Te,re=Te+O;te<re;te+=3)A(n[te+0]),A(n[te+1]),A(n[te+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,y=n.count;g<y;g++)n.setXYZ(g,0,0,0);const i=new k,s=new k,a=new k,l=new k,u=new k,h=new k,f=new k,m=new k;if(e)for(let g=0,y=e.count;g<y;g+=3){const _=e.getX(g+0),w=e.getX(g+1),b=e.getX(g+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,b),f.subVectors(a,s),m.subVectors(i,s),f.cross(m),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),l.add(f),u.add(f),h.add(f),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(w,u.x,u.y,u.z),n.setXYZ(b,h.x,h.y,h.z)}else for(let g=0,y=t.count;g<y;g+=3)i.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),f.subVectors(a,s),m.subVectors(i,s),f.cross(m),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(l,u){const h=l.array,f=l.itemSize,m=l.normalized,g=new h.constructor(u.length*f);let y=0,_=0;for(let w=0,b=u.length;w<b;w++){l.isInterleavedBufferAttribute?y=u[w]*l.data.stride+l.offset:y=u[w]*f;for(let M=0;M<f;M++)g[_++]=h[y++]}return new hn(g,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cn,n=this.index.array,i=this.attributes;for(const l in i){const u=i[l],h=e(u,n);t.setAttribute(l,h)}const s=this.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++){const g=h[f],y=e(g,n);u.push(y)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const h=n[u];e.data.attributes[u]=h.toJSON(e.data)}const i={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],f=[];for(let m=0,g=h.length;m<g;m++){const y=h[m];f.push(y.toJSON(e.data))}f.length>0&&(i[u]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(t))}const s=e.morphAttributes;for(const h in s){const f=[],m=s[h];for(let g=0,y=m.length;g<y;g++)f.push(m[g].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,f=a.length;h<f;h++){const m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Du=new ct,Yi=new $o,ho=new kn,Uu=new k,Sr=new k,Er=new k,wr=new k,Ga=new k,fo=new k,po=new mt,mo=new mt,go=new mt,Nu=new k,Fu=new k,Ou=new k,_o=new k,vo=new k;class mn extends zt{constructor(e=new Cn,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const l=this.morphTargetInfluences;if(s&&l){fo.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const f=l[u],m=s[u];f!==0&&(Ga.fromBufferAttribute(m,e),a?fo.addScaledVector(Ga,f):fo.addScaledVector(Ga.sub(t),f))}t.add(fo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),!(ho.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ho,Uu)===null||Yi.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Du.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,l=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,g=s.groups,y=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,w=g.length;_<w;_++){const b=g[_],M=a[b.materialIndex],D=Math.max(b.start,y.start),R=Math.min(l.count,Math.min(b.start+b.count,y.start+y.count));for(let N=D,W=R;N<W;N+=3){const F=l.getX(N),B=l.getX(N+1),de=l.getX(N+2);i=yo(this,M,e,n,h,f,m,F,B,de),i&&(i.faceIndex=Math.floor(N/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{const _=Math.max(0,y.start),w=Math.min(l.count,y.start+y.count);for(let b=_,M=w;b<M;b+=3){const D=l.getX(b),R=l.getX(b+1),N=l.getX(b+2);i=yo(this,a,e,n,h,f,m,D,R,N),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,w=g.length;_<w;_++){const b=g[_],M=a[b.materialIndex],D=Math.max(b.start,y.start),R=Math.min(u.count,Math.min(b.start+b.count,y.start+y.count));for(let N=D,W=R;N<W;N+=3){const F=N,B=N+1,de=N+2;i=yo(this,M,e,n,h,f,m,F,B,de),i&&(i.faceIndex=Math.floor(N/3),i.face.materialIndex=b.materialIndex,t.push(i))}}else{const _=Math.max(0,y.start),w=Math.min(u.count,y.start+y.count);for(let b=_,M=w;b<M;b+=3){const D=b,R=b+1,N=b+2;i=yo(this,a,e,n,h,f,m,D,R,N),i&&(i.faceIndex=Math.floor(b/3),t.push(i))}}}}function am(r,e,t,n,i,s,a,l){let u;if(e.side===yn?u=n.intersectTriangle(a,s,i,!0,l):u=n.intersectTriangle(i,s,a,e.side===Ei,l),u===null)return null;vo.copy(l),vo.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(vo);return h<t.near||h>t.far?null:{distance:h,point:vo.clone(),object:r}}function yo(r,e,t,n,i,s,a,l,u,h){r.getVertexPosition(l,Sr),r.getVertexPosition(u,Er),r.getVertexPosition(h,wr);const f=am(r,e,t,n,Sr,Er,wr,_o);if(f){i&&(po.fromBufferAttribute(i,l),mo.fromBufferAttribute(i,u),go.fromBufferAttribute(i,h),f.uv=jn.getInterpolation(_o,Sr,Er,wr,po,mo,go,new mt)),s&&(po.fromBufferAttribute(s,l),mo.fromBufferAttribute(s,u),go.fromBufferAttribute(s,h),f.uv1=jn.getInterpolation(_o,Sr,Er,wr,po,mo,go,new mt),f.uv2=f.uv1),a&&(Nu.fromBufferAttribute(a,l),Fu.fromBufferAttribute(a,u),Ou.fromBufferAttribute(a,h),f.normal=jn.getInterpolation(_o,Sr,Er,wr,Nu,Fu,Ou,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const m={a:l,b:u,c:h,normal:new k,materialIndex:0};jn.getNormal(Sr,Er,wr,m.normal),f.face=m}return f}class $r extends Cn{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const u=[],h=[],f=[],m=[];let g=0,y=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,i,a,2),_("x","z","y",1,-1,e,n,-t,i,a,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(u),this.setAttribute("position",new On(h,3)),this.setAttribute("normal",new On(f,3)),this.setAttribute("uv",new On(m,2));function _(w,b,M,D,R,N,W,F,B,de,A){const P=N/B,K=W/de,ce=N/2,Te=W/2,O=F/2,te=B+1,re=de+1;let fe=0,le=0;const oe=new k;for(let ue=0;ue<re;ue++){const we=ue*K-Te;for(let ie=0;ie<te;ie++){const q=ie*P-ce;oe[w]=q*D,oe[b]=we*R,oe[M]=O,h.push(oe.x,oe.y,oe.z),oe[w]=0,oe[b]=0,oe[M]=F>0?1:-1,f.push(oe.x,oe.y,oe.z),m.push(ie/B),m.push(1-ue/de),fe+=1}}for(let ue=0;ue<de;ue++)for(let we=0;we<B;we++){const ie=g+we+te*ue,q=g+we+te*(ue+1),me=g+(we+1)+te*(ue+1),Ce=g+(we+1)+te*ue;u.push(ie,q,Ce),u.push(q,me,Ce),le+=6}l.addGroup(y,le,A),y+=le,g+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(r){const e={};for(let t=0;t<r.length;t++){const n=Wr(r[t]);for(const i in n)e[i]=n[i]}return e}function lm(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function wd(r){return r.getRenderTarget()===null?r.outputColorSpace:St.workingColorSpace}const Wl={clone:Wr,merge:pn};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Td extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class un extends Td{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ss*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,h=a.fullHeight;s+=a.offsetX*i/u,t-=a.offsetY*n/h,i*=a.width/u,n*=a.height/h}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Tr=-90,Ar=1;class hm extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Tr,Ar,e,t);i.layers=this.layers,this.add(i);const s=new un(Tr,Ar,e,t);s.layers=this.layers,this.add(s);const a=new un(Tr,Ar,e,t);a.layers=this.layers,this.add(a);const l=new un(Tr,Ar,e,t);l.layers=this.layers,this.add(l);const u=new un(Tr,Ar,e,t);u.layers=this.layers,this.add(u);const h=new un(Tr,Ar,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,l,u]=t;for(const h of t)this.remove(h);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,u,h,f]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,u),e.setRenderTarget(n,4,i),e.render(t,h),n.texture.generateMipmaps=w,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(m,g,y),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ad extends on{constructor(e,t,n,i,s,a,l,u,h,f){e=e!==void 0?e:[],t=t!==void 0?t:Br,super(e,t,n,i,s,a,l,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dm extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ki?Bt:Fn),this.texture=new Ad(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $r(5,5,5),s=new Gi({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Oi});s.uniforms.tEquirect.value=t;const a=new mn(i,s),l=t.minFilter;return t.minFilter===rr&&(t.minFilter=_n),new hm(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Ha=new k,fm=new k,pm=new ft;class Zi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ha.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ha),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pm.getNormalMatrix(e),i=this.coplanarPoint(Ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new kn,xo=new k;class Xl{constructor(e=new Zi,t=new Zi,n=new Zi,i=new Zi,s=new Zi,a=new Zi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi){const n=this.planes,i=e.elements,s=i[0],a=i[1],l=i[2],u=i[3],h=i[4],f=i[5],m=i[6],g=i[7],y=i[8],_=i[9],w=i[10],b=i[11],M=i[12],D=i[13],R=i[14],N=i[15];if(n[0].setComponents(u-s,g-h,b-y,N-M).normalize(),n[1].setComponents(u+s,g+h,b+y,N+M).normalize(),n[2].setComponents(u+a,g+f,b+_,N+D).normalize(),n[3].setComponents(u-a,g-f,b-_,N-D).normalize(),n[4].setComponents(u-l,g-m,b-w,N-R).normalize(),t===Mi)n[5].setComponents(u+l,g+m,b+w,N+R).normalize();else if(t===Xo)n[5].setComponents(l,m,w,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(xo.x=i.normal.x>0?e.max.x:e.min.x,xo.y=i.normal.y>0?e.max.y:e.min.y,xo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rd(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function mm(r,e){const t=e.isWebGL2,n=new WeakMap;function i(h,f){const m=h.array,g=h.usage,y=m.byteLength,_=r.createBuffer();r.bindBuffer(f,_),r.bufferData(f,m,g),h.onUploadCallback();let w;if(m instanceof Float32Array)w=r.FLOAT;else if(m instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)w=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else w=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)w=r.SHORT;else if(m instanceof Uint32Array)w=r.UNSIGNED_INT;else if(m instanceof Int32Array)w=r.INT;else if(m instanceof Int8Array)w=r.BYTE;else if(m instanceof Uint8Array)w=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)w=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:w,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:y}}function s(h,f,m){const g=f.array,y=f._updateRange,_=f.updateRanges;if(r.bindBuffer(m,h),y.count===-1&&_.length===0&&r.bufferSubData(m,0,g),_.length!==0){for(let w=0,b=_.length;w<b;w++){const M=_[w];t?r.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count):r.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g.subarray(M.start,M.start+M.count))}f.clearUpdateRanges()}y.count!==-1&&(t?r.bufferSubData(m,y.offset*g.BYTES_PER_ELEMENT,g,y.offset,y.count):r.bufferSubData(m,y.offset*g.BYTES_PER_ELEMENT,g.subarray(y.offset,y.offset+y.count)),y.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=n.get(h);f&&(r.deleteBuffer(f.buffer),n.delete(h))}function u(h,f){if(h.isGLBufferAttribute){const g=n.get(h);(!g||g.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const m=n.get(h);if(m===void 0)n.set(h,i(h,f));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,f),m.version=h.version}}return{get:a,remove:l,update:u}}class Ko extends Cn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,l=Math.floor(n),u=Math.floor(i),h=l+1,f=u+1,m=e/l,g=t/u,y=[],_=[],w=[],b=[];for(let M=0;M<f;M++){const D=M*g-a;for(let R=0;R<h;R++){const N=R*m-s;_.push(N,-D,0),w.push(0,0,1),b.push(R/l),b.push(1-M/u)}}for(let M=0;M<u;M++)for(let D=0;D<l;D++){const R=D+h*M,N=D+h*(M+1),W=D+1+h*(M+1),F=D+1+h*M;y.push(R,N,F),y.push(N,W,F)}this.setIndex(y),this.setAttribute("position",new On(_,3)),this.setAttribute("normal",new On(w,3)),this.setAttribute("uv",new On(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.width,e.height,e.widthSegments,e.heightSegments)}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`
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
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,b_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,G_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,j_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:gm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:xm,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Sm,batching_pars_vertex:Em,batching_vertex:wm,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:km,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Hm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:jm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:$m,envmap_pars_fragment:Km,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:cg,envmap_vertex:Jm,fog_vertex:Qm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_fragment:rg,lightmap_pars_fragment:sg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:hg,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:bg,map_fragment:Sg,map_pars_fragment:Eg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Hg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:jg,dithering_fragment:qg,dithering_pars_fragment:Yg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:Jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:r_,specularmap_fragment:s_,specularmap_pars_fragment:o_,tonemapping_fragment:a_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:u_,uv_pars_fragment:h_,uv_pars_vertex:d_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:__,backgroundCube_frag:v_,cube_vert:y_,cube_frag:x_,depth_vert:M_,depth_frag:b_,distanceRGBA_vert:S_,distanceRGBA_frag:E_,equirect_vert:w_,equirect_frag:T_,linedashed_vert:A_,linedashed_frag:R_,meshbasic_vert:C_,meshbasic_frag:P_,meshlambert_vert:L_,meshlambert_frag:I_,meshmatcap_vert:D_,meshmatcap_frag:U_,meshnormal_vert:N_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:z_,meshphysical_frag:k_,meshtoon_vert:V_,meshtoon_frag:G_,points_vert:H_,points_frag:W_,shadow_vert:X_,shadow_frag:j_,sprite_vert:q_,sprite_frag:Y_},Le={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},vn={basic:{uniforms:pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:pn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:pn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:pn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:pn([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:pn([Le.lights,Le.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};vn.physical={uniforms:pn([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Mo={r:0,b:0,g:0};function $_(r,e,t,n,i,s,a){const l=new lt(0);let u=s===!0?0:1,h,f,m=null,g=0,y=null;function _(b,M){let D=!1,R=M.isScene===!0?M.background:null;R&&R.isTexture&&(R=(M.backgroundBlurriness>0?t:e).get(R)),R===null?w(l,u):R&&R.isColor&&(w(R,1),D=!0);const N=r.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||D)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),R&&(R.isCubeTexture||R.mapping===qo)?(f===void 0&&(f=new mn(new $r(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Wr(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(W,F,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.toneMapped=St.getTransfer(R.colorSpace)!==Dt,(m!==R||g!==R.version||y!==r.toneMapping)&&(f.material.needsUpdate=!0,m=R,g=R.version,y=r.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new mn(new Ko(2,2),new Gi({name:"BackgroundMaterial",uniforms:Wr(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=St.getTransfer(R.colorSpace)!==Dt,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(m!==R||g!==R.version||y!==r.toneMapping)&&(h.material.needsUpdate=!0,m=R,g=R.version,y=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function w(b,M){b.getRGB(Mo,wd(r)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,a)}return{getClearColor:function(){return l},setClearColor:function(b,M=1){l.set(b),u=M,w(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(b){u=b,w(l,u)},render:_}}function K_(r,e,t,n){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,l={},u=b(null);let h=u,f=!1;function m(O,te,re,fe,le){let oe=!1;if(a){const ue=w(fe,re,te);h!==ue&&(h=ue,y(h.object)),oe=M(O,fe,re,le),oe&&D(O,fe,re,le)}else{const ue=te.wireframe===!0;(h.geometry!==fe.id||h.program!==re.id||h.wireframe!==ue)&&(h.geometry=fe.id,h.program=re.id,h.wireframe=ue,oe=!0)}le!==null&&t.update(le,r.ELEMENT_ARRAY_BUFFER),(oe||f)&&(f=!1,de(O,te,re,fe),le!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(le).buffer))}function g(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function y(O){return n.isWebGL2?r.bindVertexArray(O):s.bindVertexArrayOES(O)}function _(O){return n.isWebGL2?r.deleteVertexArray(O):s.deleteVertexArrayOES(O)}function w(O,te,re){const fe=re.wireframe===!0;let le=l[O.id];le===void 0&&(le={},l[O.id]=le);let oe=le[te.id];oe===void 0&&(oe={},le[te.id]=oe);let ue=oe[fe];return ue===void 0&&(ue=b(g()),oe[fe]=ue),ue}function b(O){const te=[],re=[],fe=[];for(let le=0;le<i;le++)te[le]=0,re[le]=0,fe[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:re,attributeDivisors:fe,object:O,attributes:{},index:null}}function M(O,te,re,fe){const le=h.attributes,oe=te.attributes;let ue=0;const we=re.getAttributes();for(const ie in we)if(we[ie].location>=0){const me=le[ie];let Ce=oe[ie];if(Ce===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor)),me===void 0||me.attribute!==Ce||Ce&&me.data!==Ce.data)return!0;ue++}return h.attributesNum!==ue||h.index!==fe}function D(O,te,re,fe){const le={},oe=te.attributes;let ue=0;const we=re.getAttributes();for(const ie in we)if(we[ie].location>=0){let me=oe[ie];me===void 0&&(ie==="instanceMatrix"&&O.instanceMatrix&&(me=O.instanceMatrix),ie==="instanceColor"&&O.instanceColor&&(me=O.instanceColor));const Ce={};Ce.attribute=me,me&&me.data&&(Ce.data=me.data),le[ie]=Ce,ue++}h.attributes=le,h.attributesNum=ue,h.index=fe}function R(){const O=h.newAttributes;for(let te=0,re=O.length;te<re;te++)O[te]=0}function N(O){W(O,0)}function W(O,te){const re=h.newAttributes,fe=h.enabledAttributes,le=h.attributeDivisors;re[O]=1,fe[O]===0&&(r.enableVertexAttribArray(O),fe[O]=1),le[O]!==te&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](O,te),le[O]=te)}function F(){const O=h.newAttributes,te=h.enabledAttributes;for(let re=0,fe=te.length;re<fe;re++)te[re]!==O[re]&&(r.disableVertexAttribArray(re),te[re]=0)}function B(O,te,re,fe,le,oe,ue){ue===!0?r.vertexAttribIPointer(O,te,re,le,oe):r.vertexAttribPointer(O,te,re,fe,le,oe)}function de(O,te,re,fe){if(n.isWebGL2===!1&&(O.isInstancedMesh||fe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;R();const le=fe.attributes,oe=re.getAttributes(),ue=te.defaultAttributeValues;for(const we in oe){const ie=oe[we];if(ie.location>=0){let q=le[we];if(q===void 0&&(we==="instanceMatrix"&&O.instanceMatrix&&(q=O.instanceMatrix),we==="instanceColor"&&O.instanceColor&&(q=O.instanceColor)),q!==void 0){const me=q.normalized,Ce=q.itemSize,We=t.get(q);if(We===void 0)continue;const Oe=We.buffer,et=We.type,Be=We.bytesPerElement,Xe=n.isWebGL2===!0&&(et===r.INT||et===r.UNSIGNED_INT||q.gpuType===sd);if(q.isInterleavedBufferAttribute){const Ze=q.data,$=Ze.stride,Ct=q.offset;if(Ze.isInstancedInterleavedBuffer){for(let $e=0;$e<ie.locationSize;$e++)W(ie.location+$e,Ze.meshPerAttribute);O.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let $e=0;$e<ie.locationSize;$e++)N(ie.location+$e);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let $e=0;$e<ie.locationSize;$e++)B(ie.location+$e,Ce/ie.locationSize,et,me,$*Be,(Ct+Ce/ie.locationSize*$e)*Be,Xe)}else{if(q.isInstancedBufferAttribute){for(let Ze=0;Ze<ie.locationSize;Ze++)W(ie.location+Ze,q.meshPerAttribute);O.isInstancedMesh!==!0&&fe._maxInstanceCount===void 0&&(fe._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ze=0;Ze<ie.locationSize;Ze++)N(ie.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,Oe);for(let Ze=0;Ze<ie.locationSize;Ze++)B(ie.location+Ze,Ce/ie.locationSize,et,me,Ce*Be,Ce/ie.locationSize*Ze*Be,Xe)}}else if(ue!==void 0){const me=ue[we];if(me!==void 0)switch(me.length){case 2:r.vertexAttrib2fv(ie.location,me);break;case 3:r.vertexAttrib3fv(ie.location,me);break;case 4:r.vertexAttrib4fv(ie.location,me);break;default:r.vertexAttrib1fv(ie.location,me)}}}}F()}function A(){ce();for(const O in l){const te=l[O];for(const re in te){const fe=te[re];for(const le in fe)_(fe[le].object),delete fe[le];delete te[re]}delete l[O]}}function P(O){if(l[O.id]===void 0)return;const te=l[O.id];for(const re in te){const fe=te[re];for(const le in fe)_(fe[le].object),delete fe[le];delete te[re]}delete l[O.id]}function K(O){for(const te in l){const re=l[te];if(re[O.id]===void 0)continue;const fe=re[O.id];for(const le in fe)_(fe[le].object),delete fe[le];delete re[O.id]}}function ce(){Te(),f=!0,h!==u&&(h=u,y(h.object))}function Te(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:m,reset:ce,resetDefaultState:Te,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:K,initAttributes:R,enableAttribute:N,disableUnusedAttributes:F}}function Z_(r,e,t,n){const i=n.isWebGL2;let s;function a(f){s=f}function l(f,m){r.drawArrays(s,f,m),t.update(m,s,1)}function u(f,m,g){if(g===0)return;let y,_;if(i)y=r,_="drawArraysInstanced";else if(y=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",y===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[_](s,f,m,g),t.update(m,s,g)}function h(f,m,g){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<g;_++)this.render(f[_],m[_]);else{y.multiDrawArraysWEBGL(s,f,0,m,0,g);let _=0;for(let w=0;w<g;w++)_+=m[w];t.update(_,s,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function J_(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext";let l=t.precision!==void 0?t.precision:"highp";const u=s(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,m=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),w=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,N=a||e.has("OES_texture_float"),W=R&&N,F=a?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:s,precision:l,logarithmicDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:_,maxAttributes:w,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:D,vertexTextures:R,floatFragmentTextures:N,floatVertexTextures:W,maxSamples:F}}function Q_(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Zi,l=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){const y=m.length!==0||g||n!==0||i;return i=g,n=m.length,y},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,g){t=f(m,g,0)},this.setState=function(m,g,y){const _=m.clippingPlanes,w=m.clipIntersection,b=m.clipShadows,M=r.get(m);if(!i||_===null||_.length===0||s&&!b)s?f(null):h();else{const D=s?0:n,R=D*4;let N=M.clippingState||null;u.value=N,N=f(_,g,R,y);for(let W=0;W!==R;++W)N[W]=t[W];M.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,g,y,_){const w=m!==null?m.length:0;let b=null;if(w!==0){if(b=u.value,_!==!0||b===null){const M=y+w*4,D=g.matrixWorldInverse;l.getNormalMatrix(D),(b===null||b.length<M)&&(b=new Float32Array(M));for(let R=0,N=y;R!==w;++R,N+=4)a.copy(m[R]).applyMatrix4(D,l),a.normal.toArray(b,N),b[N+3]=a.constant}u.value=b,u.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,b}}function ev(r){let e=new WeakMap;function t(a,l){return l===ko?a.mapping=Br:l===xl&&(a.mapping=zr),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===ko||l===xl)if(e.has(a)){const u=e.get(a).texture;return t(u,a.mapping)}else{const u=a.image;if(u&&u.height>0){const h=new dm(u.height/2);return h.fromEquirectangularTexture(r,a),e.set(a,h),a.addEventListener("dispose",i),t(h.texture,a.mapping)}else return null}}return a}function i(a){const l=a.target;l.removeEventListener("dispose",i);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class jl extends Td{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,l=i+t,u=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=f*this.view.offsetY,u=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Pr=4,Bu=[.125,.215,.35,.446,.526,.582],er=20,Wa=new jl,zu=new lt;let Xa=null,ja=0,qa=0;const Ji=(1+Math.sqrt(5))/2,Rr=1/Ji,ku=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,Ji,Rr),new k(0,Ji,-Rr),new k(Rr,0,Ji),new k(-Rr,0,Ji),new k(Ji,Rr,0),new k(-Ji,Rr,0)];class Vu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,ja,qa),e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Br||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Rs,format:Nn,colorSpace:Qt,depthBuffer:!1},i=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(s)),this._blurMaterial=nv(s,e,t)}return i}_compileMaterial(e){const t=new mn(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,i){const l=new un(90,1,t,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,g=f.toneMapping;f.getClearColor(zu),f.toneMapping=Bi,f.autoClear=!1;const y=new ti({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),_=new mn(new $r,y);let w=!1;const b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,w=!0):(y.color.copy(zu),w=!0);for(let M=0;M<6;M++){const D=M%3;D===0?(l.up.set(0,u[M],0),l.lookAt(h[M],0,0)):D===1?(l.up.set(0,0,u[M]),l.lookAt(0,h[M],0)):(l.up.set(0,u[M],0),l.lookAt(0,0,h[M]));const R=this._cubeSize;bo(i,D*R,M>2?R:0,R,R),f.setRenderTarget(i),w&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=g,f.autoClear=m,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Br||e.mapping===zr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new mn(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const u=this._cubeSize;bo(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ku[(i-1)%ku.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,l){const u=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,m=new mn(this._lodPlanes[i],h),g=h.uniforms,y=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*y):2*Math.PI/(2*er-1),w=s/_,b=isFinite(s)?1+Math.floor(f*w):er;b>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${er}`);const M=[];let D=0;for(let B=0;B<er;++B){const de=B/w,A=Math.exp(-de*de/2);M.push(A),B===0?D+=A:B<b&&(D+=2*A)}for(let B=0;B<M.length;B++)M[B]=M[B]/D;g.envMap.value=e.texture,g.samples.value=b,g.weights.value=M,g.latitudinal.value=a==="latitudinal",l&&(g.poleAxis.value=l);const{_lodMax:R}=this;g.dTheta.value=_,g.mipInt.value=R-n;const N=this._sizeLods[i],W=3*N*(i>R-Pr?i-R+Pr:0),F=4*(this._cubeSize-N);bo(t,W,F,3*N,2*N),u.setRenderTarget(t),u.render(m,Wa)}}function tv(r){const e=[],t=[],n=[];let i=r;const s=r-Pr+1+Bu.length;for(let a=0;a<s;a++){const l=Math.pow(2,i);t.push(l);let u=1/l;a>r-Pr?u=Bu[a-r+Pr-1]:a===0&&(u=0),n.push(u);const h=1/(l-2),f=-h,m=1+h,g=[f,f,m,f,m,m,f,f,m,m,f,m],y=6,_=6,w=3,b=2,M=1,D=new Float32Array(w*_*y),R=new Float32Array(b*_*y),N=new Float32Array(M*_*y);for(let F=0;F<y;F++){const B=F%3*2/3-1,de=F>2?0:-1,A=[B,de,0,B+2/3,de,0,B+2/3,de+1,0,B,de,0,B+2/3,de+1,0,B,de+1,0];D.set(A,w*_*F),R.set(g,b*_*F);const P=[F,F,F,F,F,F];N.set(P,M*_*F)}const W=new Cn;W.setAttribute("position",new hn(D,w)),W.setAttribute("uv",new hn(R,b)),W.setAttribute("faceIndex",new hn(N,M)),e.push(W),i>Pr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gu(r,e,t){const n=new sr(r,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function nv(r,e,t){const n=new Float32Array(er),i=new k(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Hu(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Wu(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function iv(r){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const u=l.mapping,h=u===ko||u===xl,f=u===Br||u===zr;if(h||f)if(l.isRenderTargetTexture&&l.needsPMREMUpdate===!0){l.needsPMREMUpdate=!1;let m=e.get(l);return t===null&&(t=new Vu(r)),m=h?t.fromEquirectangular(l,m):t.fromCubemap(l,m),e.set(l,m),m.texture}else{if(e.has(l))return e.get(l).texture;{const m=l.image;if(h&&m&&m.height>0||f&&m&&i(m)){t===null&&(t=new Vu(r));const g=h?t.fromEquirectangular(l):t.fromCubemap(l);return e.set(l,g),l.addEventListener("dispose",s),g.texture}else return null}}}return l}function i(l){let u=0;const h=6;for(let f=0;f<h;f++)l[f]!==void 0&&u++;return u===h}function s(l){const u=l.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rv(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sv(r,e,t,n){const i={},s=new WeakMap;function a(m){const g=m.target;g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);for(const _ in g.morphAttributes){const w=g.morphAttributes[_];for(let b=0,M=w.length;b<M;b++)e.remove(w[b])}g.removeEventListener("dispose",a),delete i[g.id];const y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(m,g){return i[g.id]===!0||(g.addEventListener("dispose",a),i[g.id]=!0,t.memory.geometries++),g}function u(m){const g=m.attributes;for(const _ in g)e.update(g[_],r.ARRAY_BUFFER);const y=m.morphAttributes;for(const _ in y){const w=y[_];for(let b=0,M=w.length;b<M;b++)e.update(w[b],r.ARRAY_BUFFER)}}function h(m){const g=[],y=m.index,_=m.attributes.position;let w=0;if(y!==null){const D=y.array;w=y.version;for(let R=0,N=D.length;R<N;R+=3){const W=D[R+0],F=D[R+1],B=D[R+2];g.push(W,F,F,B,B,W)}}else if(_!==void 0){const D=_.array;w=_.version;for(let R=0,N=D.length/3-1;R<N;R+=3){const W=R+0,F=R+1,B=R+2;g.push(W,F,F,B,B,W)}}else return;const b=new(_d(g)?Ed:Sd)(g,1);b.version=w;const M=s.get(m);M&&e.remove(M),s.set(m,b)}function f(m){const g=s.get(m);if(g){const y=m.index;y!==null&&g.version<y.version&&h(m)}else h(m);return s.get(m)}return{get:l,update:u,getWireframeAttribute:f}}function ov(r,e,t,n){const i=n.isWebGL2;let s;function a(y){s=y}let l,u;function h(y){l=y.type,u=y.bytesPerElement}function f(y,_){r.drawElements(s,_,l,y*u),t.update(_,s,1)}function m(y,_,w){if(w===0)return;let b,M;if(i)b=r,M="drawElementsInstanced";else if(b=e.get("ANGLE_instanced_arrays"),M="drawElementsInstancedANGLE",b===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}b[M](s,_,l,y*u,w),t.update(_,s,w)}function g(y,_,w){if(w===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let M=0;M<w;M++)this.render(y[M]/u,_[M]);else{b.multiDrawElementsWEBGL(s,_,0,l,y,0,w);let M=0;for(let D=0;D<w;D++)M+=_[D];t.update(M,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=m,this.renderMultiDraw=g}function av(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=l*(s/3);break;case r.LINES:t.lines+=l*(s/2);break;case r.LINE_STRIP:t.lines+=l*(s-1);break;case r.LINE_LOOP:t.lines+=l*s;break;case r.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lv(r,e){return r[0]-e[0]}function cv(r,e){return Math.abs(e[1])-Math.abs(r[1])}function uv(r,e,t){const n={},i=new Float32Array(8),s=new WeakMap,a=new Mt,l=[];for(let h=0;h<8;h++)l[h]=[h,0];function u(h,f,m){const g=h.morphTargetInfluences;if(e.isWebGL2===!0){const _=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,w=_!==void 0?_.length:0;let b=s.get(f);if(b===void 0||b.count!==w){let te=function(){Te.dispose(),s.delete(f),f.removeEventListener("dispose",te)};var y=te;b!==void 0&&b.texture.dispose();const R=f.morphAttributes.position!==void 0,N=f.morphAttributes.normal!==void 0,W=f.morphAttributes.color!==void 0,F=f.morphAttributes.position||[],B=f.morphAttributes.normal||[],de=f.morphAttributes.color||[];let A=0;R===!0&&(A=1),N===!0&&(A=2),W===!0&&(A=3);let P=f.attributes.position.count*A,K=1;P>e.maxTextureSize&&(K=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const ce=new Float32Array(P*K*4*w),Te=new xd(ce,P,K,w);Te.type=xi,Te.needsUpdate=!0;const O=A*4;for(let re=0;re<w;re++){const fe=F[re],le=B[re],oe=de[re],ue=P*K*4*re;for(let we=0;we<fe.count;we++){const ie=we*O;R===!0&&(a.fromBufferAttribute(fe,we),ce[ue+ie+0]=a.x,ce[ue+ie+1]=a.y,ce[ue+ie+2]=a.z,ce[ue+ie+3]=0),N===!0&&(a.fromBufferAttribute(le,we),ce[ue+ie+4]=a.x,ce[ue+ie+5]=a.y,ce[ue+ie+6]=a.z,ce[ue+ie+7]=0),W===!0&&(a.fromBufferAttribute(oe,we),ce[ue+ie+8]=a.x,ce[ue+ie+9]=a.y,ce[ue+ie+10]=a.z,ce[ue+ie+11]=oe.itemSize===4?a.w:1)}}b={count:w,texture:Te,size:new mt(P,K)},s.set(f,b),f.addEventListener("dispose",te)}let M=0;for(let R=0;R<g.length;R++)M+=g[R];const D=f.morphTargetsRelative?1:1-M;m.getUniforms().setValue(r,"morphTargetBaseInfluence",D),m.getUniforms().setValue(r,"morphTargetInfluences",g),m.getUniforms().setValue(r,"morphTargetsTexture",b.texture,t),m.getUniforms().setValue(r,"morphTargetsTextureSize",b.size)}else{const _=g===void 0?0:g.length;let w=n[f.id];if(w===void 0||w.length!==_){w=[];for(let N=0;N<_;N++)w[N]=[N,0];n[f.id]=w}for(let N=0;N<_;N++){const W=w[N];W[0]=N,W[1]=g[N]}w.sort(cv);for(let N=0;N<8;N++)N<_&&w[N][1]?(l[N][0]=w[N][0],l[N][1]=w[N][1]):(l[N][0]=Number.MAX_SAFE_INTEGER,l[N][1]=0);l.sort(lv);const b=f.morphAttributes.position,M=f.morphAttributes.normal;let D=0;for(let N=0;N<8;N++){const W=l[N],F=W[0],B=W[1];F!==Number.MAX_SAFE_INTEGER&&B?(b&&f.getAttribute("morphTarget"+N)!==b[F]&&f.setAttribute("morphTarget"+N,b[F]),M&&f.getAttribute("morphNormal"+N)!==M[F]&&f.setAttribute("morphNormal"+N,M[F]),i[N]=B,D+=B):(b&&f.hasAttribute("morphTarget"+N)===!0&&f.deleteAttribute("morphTarget"+N),M&&f.hasAttribute("morphNormal"+N)===!0&&f.deleteAttribute("morphNormal"+N),i[N]=0)}const R=f.morphTargetsRelative?1:1-D;m.getUniforms().setValue(r,"morphTargetBaseInfluence",R),m.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:u}}function hv(r,e,t,n){let i=new WeakMap;function s(u){const h=n.render.frame,f=u.geometry,m=e.get(u,f);if(i.get(m)!==h&&(e.update(m),i.set(m,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),i.get(u)!==h&&(t.update(u.instanceMatrix,r.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,r.ARRAY_BUFFER),i.set(u,h))),u.isSkinnedMesh){const g=u.skeleton;i.get(g)!==h&&(g.update(),i.set(g,h))}return m}function a(){i=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:a}}class Cd extends on{constructor(e,t,n,i,s,a,l,u,h,f){if(f=f!==void 0?f:nr,f!==nr&&f!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===nr&&(n=Ni),n===void 0&&f===Vr&&(n=tr),super(null,i,s,a,l,u,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Jt,this.minFilter=u!==void 0?u:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Pd=new on,Ld=new Cd(1,1);Ld.compareFunction=md;const Id=new xd,Dd=new Kp,Ud=new Ad,Xu=[],ju=[],qu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function Kr(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Xu[i];if(s===void 0&&(s=new Float32Array(i),Xu[i]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,r[a].toArray(s,l)}return s}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Zo(r,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function dv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function fv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),qt(t,e)}}function pv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),qt(t,e)}}function mv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),qt(t,e)}}function gv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;$u.set(n),r.uniformMatrix2fv(this.addr,!1,$u),qt(t,n)}}function _v(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Yu.set(n),r.uniformMatrix3fv(this.addr,!1,Yu),qt(t,n)}}function vv(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;qu.set(n),r.uniformMatrix4fv(this.addr,!1,qu),qt(t,n)}}function yv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function xv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),qt(t,e)}}function Mv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),qt(t,e)}}function bv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),qt(t,e)}}function Sv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ev(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),qt(t,e)}}function wv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),qt(t,e)}}function Tv(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),qt(t,e)}}function Av(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);const s=this.type===r.SAMPLER_2D_SHADOW?Ld:Pd;t.setTexture2D(e||s,i)}function Rv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dd,i)}function Cv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ud,i)}function Pv(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Id,i)}function Lv(r){switch(r){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return xv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Ev;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Iv(r,e){r.uniform1fv(this.addr,e)}function Dv(r,e){const t=Kr(e,this.size,2);r.uniform2fv(this.addr,t)}function Uv(r,e){const t=Kr(e,this.size,3);r.uniform3fv(this.addr,t)}function Nv(r,e){const t=Kr(e,this.size,4);r.uniform4fv(this.addr,t)}function Fv(r,e){const t=Kr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ov(r,e){const t=Kr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Bv(r,e){const t=Kr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zv(r,e){r.uniform1iv(this.addr,e)}function kv(r,e){r.uniform2iv(this.addr,e)}function Vv(r,e){r.uniform3iv(this.addr,e)}function Gv(r,e){r.uniform4iv(this.addr,e)}function Hv(r,e){r.uniform1uiv(this.addr,e)}function Wv(r,e){r.uniform2uiv(this.addr,e)}function Xv(r,e){r.uniform3uiv(this.addr,e)}function jv(r,e){r.uniform4uiv(this.addr,e)}function qv(r,e,t){const n=this.cache,i=e.length,s=Zo(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Pd,s[a])}function Yv(r,e,t){const n=this.cache,i=e.length,s=Zo(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Dd,s[a])}function $v(r,e,t){const n=this.cache,i=e.length,s=Zo(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ud,s[a])}function Kv(r,e,t){const n=this.cache,i=e.length,s=Zo(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Id,s[a])}function Zv(r){switch(r){case 5126:return Iv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Hv;case 36294:return Wv;case 36295:return Xv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}class Jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lv(t.type)}}class Qv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zv(t.type)}}class e0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const l=i[s];l.setValue(e,t[l.id],n)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function Ku(r,e){r.seq.push(e),r.map[e.id]=e}function t0(r,e,t){const n=r.name,i=n.length;for(Ya.lastIndex=0;;){const s=Ya.exec(n),a=Ya.lastIndex;let l=s[1];const u=s[2]==="]",h=s[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===i){Ku(t,h===void 0?new Jv(l,r,e):new Qv(l,r,e));break}else{let m=t.map[l];m===void 0&&(m=new e0(l),Ku(t,m)),t=m}}}class Fo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);t0(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const l=t[s],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Zu(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const n0=37297;let i0=0;function r0(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}function s0(r){const e=St.getPrimaries(St.workingColorSpace),t=St.getPrimaries(r);let n;switch(e===t?n="":e===Wo&&t===Ho?n="LinearDisplayP3ToLinearSRGB":e===Ho&&t===Wo&&(n="LinearSRGBToLinearDisplayP3"),r){case Qt:case Yo:return[n,"LinearTransferOETF"];case Bt:case Gl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Ju(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+r0(r.getShaderSource(e),a)}else return i}function o0(r,e){const t=s0(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function a0(r,e){let t;switch(e){case sp:t="Linear";break;case op:t="Reinhard";break;case ap:t="OptimizedCineon";break;case nd:t="ACESFilmic";break;case cp:t="AgX";break;case lp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function l0(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Lr).join(`
`)}function c0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Lr).join(`
`)}function u0(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:l}}return t}function Lr(r){return r!==""}function Qu(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(r){return r.replace(d0,p0)}const f0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function p0(r,e){let t=ht[e];if(t===void 0){const n=f0.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tl(t)}const m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(r){return r.replace(m0,g0)}function g0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function nh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function v0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Br:case zr:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y0(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===zr&&(e="ENVMAP_MODE_REFRACTION"),e}function x0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case td:e="ENVMAP_BLENDING_MULTIPLY";break;case ip:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function M0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function b0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const u=_0(t),h=v0(t),f=y0(t),m=x0(t),g=M0(t),y=t.isWebGL2?"":l0(t),_=c0(t),w=u0(s),b=i.createProgram();let M,D,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Lr).join(`
`),M.length>0&&(M+=`
`),D=[y,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Lr).join(`
`),D.length>0&&(D+=`
`)):(M=[nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),D=[y,nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Bi?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Tl(a),a=Qu(a,t),a=eh(a,t),l=Tl(l),l=Qu(l,t),l=eh(l,t),a=th(a),l=th(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,M=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,D=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D);const N=R+M+a,W=R+D+l,F=Zu(i,i.VERTEX_SHADER,N),B=Zu(i,i.FRAGMENT_SHADER,W);i.attachShader(b,F),i.attachShader(b,B),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function de(ce){if(r.debug.checkShaderErrors){const Te=i.getProgramInfoLog(b).trim(),O=i.getShaderInfoLog(F).trim(),te=i.getShaderInfoLog(B).trim();let re=!0,fe=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(re=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,F,B);else{const le=Ju(i,F,"vertex"),oe=Ju(i,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Program Info Log: `+Te+`
`+le+`
`+oe)}else Te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Te):(O===""||te==="")&&(fe=!1);fe&&(ce.diagnostics={runnable:re,programLog:Te,vertexShader:{log:O,prefix:M},fragmentShader:{log:te,prefix:D}})}i.deleteShader(F),i.deleteShader(B),A=new Fo(i,b),P=h0(i,b)}let A;this.getUniforms=function(){return A===void 0&&de(this),A};let P;this.getAttributes=function(){return P===void 0&&de(this),P};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=i.getProgramParameter(b,n0)),K},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=F,this.fragmentShader=B,this}let S0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new w0(e),t.set(e,n)),n}}class w0{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}}function T0(r,e,t,n,i,s,a){const l=new Md,u=new E0,h=[],f=i.isWebGL2,m=i.logarithmicDepthBuffer,g=i.vertexTextures;let y=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(A){return A===0?"uv":`uv${A}`}function b(A,P,K,ce,Te){const O=ce.fog,te=Te.geometry,re=A.isMeshStandardMaterial?ce.environment:null,fe=(A.isMeshStandardMaterial?t:e).get(A.envMap||re),le=fe&&fe.mapping===qo?fe.image.height:null,oe=_[A.type];A.precision!==null&&(y=i.getMaxPrecision(A.precision),y!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",y,"instead."));const ue=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,we=ue!==void 0?ue.length:0;let ie=0;te.morphAttributes.position!==void 0&&(ie=1),te.morphAttributes.normal!==void 0&&(ie=2),te.morphAttributes.color!==void 0&&(ie=3);let q,me,Ce,We;if(oe){const bt=vn[oe];q=bt.vertexShader,me=bt.fragmentShader}else q=A.vertexShader,me=A.fragmentShader,u.update(A),Ce=u.getVertexShaderID(A),We=u.getFragmentShaderID(A);const Oe=r.getRenderTarget(),et=Te.isInstancedMesh===!0,Be=Te.isBatchedMesh===!0,Xe=!!A.map,Ze=!!A.matcap,$=!!fe,Ct=!!A.aoMap,$e=!!A.lightMap,tt=!!A.bumpMap,Fe=!!A.normalMap,xt=!!A.displacementMap,Ge=!!A.emissiveMap,I=!!A.metalnessMap,C=!!A.roughnessMap,Z=A.anisotropy>0,ge=A.clearcoat>0,be=A.iridescence>0,Se=A.sheen>0,Ue=A.transmission>0,Ie=Z&&!!A.anisotropyMap,S=ge&&!!A.clearcoatMap,d=ge&&!!A.clearcoatNormalMap,v=ge&&!!A.clearcoatRoughnessMap,T=be&&!!A.iridescenceMap,G=be&&!!A.iridescenceThicknessMap,X=Se&&!!A.sheenColorMap,ne=Se&&!!A.sheenRoughnessMap,he=!!A.specularMap,_e=!!A.specularColorMap,xe=!!A.specularIntensityMap,De=Ue&&!!A.transmissionMap,nt=Ue&&!!A.thicknessMap,Ke=!!A.gradientMap,ve=!!A.alphaMap,V=A.alphaTest>0,Pe=!!A.alphaHash,Re=!!A.extensions,He=!!te.attributes.uv1,Ee=!!te.attributes.uv2,_t=!!te.attributes.uv3;let pt=Bi;return A.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(pt=r.toneMapping),{isWebGL2:f,shaderID:oe,shaderType:A.type,shaderName:A.name,vertexShader:q,fragmentShader:me,defines:A.defines,customVertexShaderID:Ce,customFragmentShaderID:We,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:y,batching:Be,instancing:et,instancingColor:et&&Te.instanceColor!==null,supportsVertexTextures:g,outputColorSpace:Oe===null?r.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:Qt,map:Xe,matcap:Ze,envMap:$,envMapMode:$&&fe.mapping,envMapCubeUVHeight:le,aoMap:Ct,lightMap:$e,bumpMap:tt,normalMap:Fe,displacementMap:g&&xt,emissiveMap:Ge,normalMapObjectSpace:Fe&&A.normalMapType===Sp,normalMapTangentSpace:Fe&&A.normalMapType===pd,metalnessMap:I,roughnessMap:C,anisotropy:Z,anisotropyMap:Ie,clearcoat:ge,clearcoatMap:S,clearcoatNormalMap:d,clearcoatRoughnessMap:v,iridescence:be,iridescenceMap:T,iridescenceThicknessMap:G,sheen:Se,sheenColorMap:X,sheenRoughnessMap:ne,specularMap:he,specularColorMap:_e,specularIntensityMap:xe,transmission:Ue,transmissionMap:De,thicknessMap:nt,gradientMap:Ke,opaque:A.transparent===!1&&A.blending===Dr,alphaMap:ve,alphaTest:V,alphaHash:Pe,combine:A.combine,mapUv:Xe&&w(A.map.channel),aoMapUv:Ct&&w(A.aoMap.channel),lightMapUv:$e&&w(A.lightMap.channel),bumpMapUv:tt&&w(A.bumpMap.channel),normalMapUv:Fe&&w(A.normalMap.channel),displacementMapUv:xt&&w(A.displacementMap.channel),emissiveMapUv:Ge&&w(A.emissiveMap.channel),metalnessMapUv:I&&w(A.metalnessMap.channel),roughnessMapUv:C&&w(A.roughnessMap.channel),anisotropyMapUv:Ie&&w(A.anisotropyMap.channel),clearcoatMapUv:S&&w(A.clearcoatMap.channel),clearcoatNormalMapUv:d&&w(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&w(A.clearcoatRoughnessMap.channel),iridescenceMapUv:T&&w(A.iridescenceMap.channel),iridescenceThicknessMapUv:G&&w(A.iridescenceThicknessMap.channel),sheenColorMapUv:X&&w(A.sheenColorMap.channel),sheenRoughnessMapUv:ne&&w(A.sheenRoughnessMap.channel),specularMapUv:he&&w(A.specularMap.channel),specularColorMapUv:_e&&w(A.specularColorMap.channel),specularIntensityMapUv:xe&&w(A.specularIntensityMap.channel),transmissionMapUv:De&&w(A.transmissionMap.channel),thicknessMapUv:nt&&w(A.thicknessMap.channel),alphaMapUv:ve&&w(A.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Fe||Z),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Ee,vertexUv3s:_t,pointsUvs:Te.isPoints===!0&&!!te.attributes.uv&&(Xe||ve),fog:!!O,useFog:A.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:Te.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:ie,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&K.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Xe&&A.map.isVideoTexture===!0&&St.getTransfer(A.map.colorSpace)===Dt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Jn,flipSided:A.side===yn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:Re&&A.extensions.derivatives===!0,extensionFragDepth:Re&&A.extensions.fragDepth===!0,extensionDrawBuffers:Re&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&A.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function M(A){const P=[];if(A.shaderID?P.push(A.shaderID):(P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID)),A.defines!==void 0)for(const K in A.defines)P.push(K),P.push(A.defines[K]);return A.isRawShaderMaterial===!1&&(D(P,A),R(P,A),P.push(r.outputColorSpace)),P.push(A.customProgramCacheKey),P.join()}function D(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function R(A,P){l.disableAll(),P.isWebGL2&&l.enable(0),P.supportsVertexTextures&&l.enable(1),P.instancing&&l.enable(2),P.instancingColor&&l.enable(3),P.matcap&&l.enable(4),P.envMap&&l.enable(5),P.normalMapObjectSpace&&l.enable(6),P.normalMapTangentSpace&&l.enable(7),P.clearcoat&&l.enable(8),P.iridescence&&l.enable(9),P.alphaTest&&l.enable(10),P.vertexColors&&l.enable(11),P.vertexAlphas&&l.enable(12),P.vertexUv1s&&l.enable(13),P.vertexUv2s&&l.enable(14),P.vertexUv3s&&l.enable(15),P.vertexTangents&&l.enable(16),P.anisotropy&&l.enable(17),P.alphaHash&&l.enable(18),P.batching&&l.enable(19),A.push(l.mask),l.disableAll(),P.fog&&l.enable(0),P.useFog&&l.enable(1),P.flatShading&&l.enable(2),P.logarithmicDepthBuffer&&l.enable(3),P.skinning&&l.enable(4),P.morphTargets&&l.enable(5),P.morphNormals&&l.enable(6),P.morphColors&&l.enable(7),P.premultipliedAlpha&&l.enable(8),P.shadowMapEnabled&&l.enable(9),P.useLegacyLights&&l.enable(10),P.doubleSided&&l.enable(11),P.flipSided&&l.enable(12),P.useDepthPacking&&l.enable(13),P.dithering&&l.enable(14),P.transmission&&l.enable(15),P.sheen&&l.enable(16),P.opaque&&l.enable(17),P.pointsUvs&&l.enable(18),P.decodeVideoTexture&&l.enable(19),A.push(l.mask)}function N(A){const P=_[A.type];let K;if(P){const ce=vn[P];K=Wl.clone(ce.uniforms)}else K=A.uniforms;return K}function W(A,P){let K;for(let ce=0,Te=h.length;ce<Te;ce++){const O=h[ce];if(O.cacheKey===P){K=O,++K.usedTimes;break}}return K===void 0&&(K=new b0(r,P,A,s),h.push(K)),K}function F(A){if(--A.usedTimes===0){const P=h.indexOf(A);h[P]=h[h.length-1],h.pop(),A.destroy()}}function B(A){u.remove(A)}function de(){u.dispose()}return{getParameters:b,getProgramCacheKey:M,getUniforms:N,acquireProgram:W,releaseProgram:F,releaseShaderCache:B,programs:h,dispose:de}}function A0(){let r=new WeakMap;function e(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function t(s){r.delete(s)}function n(s,a,l){r.get(s)[a]=l}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function R0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ih(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function rh(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(m,g,y,_,w,b){let M=r[e];return M===void 0?(M={id:m.id,object:m,geometry:g,material:y,groupOrder:_,renderOrder:m.renderOrder,z:w,group:b},r[e]=M):(M.id=m.id,M.object=m,M.geometry=g,M.material=y,M.groupOrder=_,M.renderOrder=m.renderOrder,M.z=w,M.group=b),e++,M}function l(m,g,y,_,w,b){const M=a(m,g,y,_,w,b);y.transmission>0?n.push(M):y.transparent===!0?i.push(M):t.push(M)}function u(m,g,y,_,w,b){const M=a(m,g,y,_,w,b);y.transmission>0?n.unshift(M):y.transparent===!0?i.unshift(M):t.unshift(M)}function h(m,g){t.length>1&&t.sort(m||R0),n.length>1&&n.sort(g||ih),i.length>1&&i.sort(g||ih)}function f(){for(let m=e,g=r.length;m<g;m++){const y=r[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:u,finish:f,sort:h}}function C0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new rh,r.set(n,[a])):i>=s.length?(a=new rh,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function P0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new lt};break;case"SpotLight":t={position:new k,direction:new k,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function L0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let I0=0;function D0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function U0(r,e){const t=new P0,n=L0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new k);const s=new k,a=new ct,l=new ct;function u(f,m){let g=0,y=0,_=0;for(let ce=0;ce<9;ce++)i.probe[ce].set(0,0,0);let w=0,b=0,M=0,D=0,R=0,N=0,W=0,F=0,B=0,de=0,A=0;f.sort(D0);const P=m===!0?Math.PI:1;for(let ce=0,Te=f.length;ce<Te;ce++){const O=f[ce],te=O.color,re=O.intensity,fe=O.distance,le=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)g+=te.r*re*P,y+=te.g*re*P,_+=te.b*re*P;else if(O.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(O.sh.coefficients[oe],re);A++}else if(O.isDirectionalLight){const oe=t.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity*P),O.castShadow){const ue=O.shadow,we=n.get(O);we.shadowBias=ue.bias,we.shadowNormalBias=ue.normalBias,we.shadowRadius=ue.radius,we.shadowMapSize=ue.mapSize,i.directionalShadow[w]=we,i.directionalShadowMap[w]=le,i.directionalShadowMatrix[w]=O.shadow.matrix,N++}i.directional[w]=oe,w++}else if(O.isSpotLight){const oe=t.get(O);oe.position.setFromMatrixPosition(O.matrixWorld),oe.color.copy(te).multiplyScalar(re*P),oe.distance=fe,oe.coneCos=Math.cos(O.angle),oe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),oe.decay=O.decay,i.spot[M]=oe;const ue=O.shadow;if(O.map&&(i.spotLightMap[B]=O.map,B++,ue.updateMatrices(O),O.castShadow&&de++),i.spotLightMatrix[M]=ue.matrix,O.castShadow){const we=n.get(O);we.shadowBias=ue.bias,we.shadowNormalBias=ue.normalBias,we.shadowRadius=ue.radius,we.shadowMapSize=ue.mapSize,i.spotShadow[M]=we,i.spotShadowMap[M]=le,F++}M++}else if(O.isRectAreaLight){const oe=t.get(O);oe.color.copy(te).multiplyScalar(re),oe.halfWidth.set(O.width*.5,0,0),oe.halfHeight.set(0,O.height*.5,0),i.rectArea[D]=oe,D++}else if(O.isPointLight){const oe=t.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity*P),oe.distance=O.distance,oe.decay=O.decay,O.castShadow){const ue=O.shadow,we=n.get(O);we.shadowBias=ue.bias,we.shadowNormalBias=ue.normalBias,we.shadowRadius=ue.radius,we.shadowMapSize=ue.mapSize,we.shadowCameraNear=ue.camera.near,we.shadowCameraFar=ue.camera.far,i.pointShadow[b]=we,i.pointShadowMap[b]=le,i.pointShadowMatrix[b]=O.shadow.matrix,W++}i.point[b]=oe,b++}else if(O.isHemisphereLight){const oe=t.get(O);oe.skyColor.copy(O.color).multiplyScalar(re*P),oe.groundColor.copy(O.groundColor).multiplyScalar(re*P),i.hemi[R]=oe,R++}}D>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=g,i.ambient[1]=y,i.ambient[2]=_;const K=i.hash;(K.directionalLength!==w||K.pointLength!==b||K.spotLength!==M||K.rectAreaLength!==D||K.hemiLength!==R||K.numDirectionalShadows!==N||K.numPointShadows!==W||K.numSpotShadows!==F||K.numSpotMaps!==B||K.numLightProbes!==A)&&(i.directional.length=w,i.spot.length=M,i.rectArea.length=D,i.point.length=b,i.hemi.length=R,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.pointShadow.length=W,i.pointShadowMap.length=W,i.spotShadow.length=F,i.spotShadowMap.length=F,i.directionalShadowMatrix.length=N,i.pointShadowMatrix.length=W,i.spotLightMatrix.length=F+B-de,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=de,i.numLightProbes=A,K.directionalLength=w,K.pointLength=b,K.spotLength=M,K.rectAreaLength=D,K.hemiLength=R,K.numDirectionalShadows=N,K.numPointShadows=W,K.numSpotShadows=F,K.numSpotMaps=B,K.numLightProbes=A,i.version=I0++)}function h(f,m){let g=0,y=0,_=0,w=0,b=0;const M=m.matrixWorldInverse;for(let D=0,R=f.length;D<R;D++){const N=f[D];if(N.isDirectionalLight){const W=i.directional[g];W.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(s),W.direction.transformDirection(M),g++}else if(N.isSpotLight){const W=i.spot[_];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(M),W.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(s),W.direction.transformDirection(M),_++}else if(N.isRectAreaLight){const W=i.rectArea[w];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(M),l.identity(),a.copy(N.matrixWorld),a.premultiply(M),l.extractRotation(a),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),W.halfWidth.applyMatrix4(l),W.halfHeight.applyMatrix4(l),w++}else if(N.isPointLight){const W=i.point[y];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const W=i.hemi[b];W.direction.setFromMatrixPosition(N.matrixWorld),W.direction.transformDirection(M),b++}}}return{setup:u,setupView:h,state:i}}function sh(r,e){const t=new U0(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function a(m){n.push(m)}function l(m){i.push(m)}function u(m){t.setup(n,m)}function h(m){t.setupView(n,m)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function N0(r,e){let t=new WeakMap;function n(s,a=0){const l=t.get(s);let u;return l===void 0?(u=new sh(r,e),t.set(s,[u])):a>=l.length?(u=new sh(r,e),l.push(u)):u=l[a],u}function i(){t=new WeakMap}return{get:n,dispose:i}}class F0 extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class O0 extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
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
}`;function k0(r,e,t){let n=new Xl;const i=new mt,s=new mt,a=new Mt,l=new F0({depthPacking:bp}),u=new O0,h={},f=t.maxTextureSize,m={[Ei]:yn,[yn]:Ei,[Jn]:Jn},g=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:B0,fragmentShader:z0}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const _=new Cn;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new mn(_,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let M=this.type;this.render=function(F,B,de){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||F.length===0)return;const A=r.getRenderTarget(),P=r.getActiveCubeFace(),K=r.getActiveMipmapLevel(),ce=r.state;ce.setBlending(Oi),ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);const Te=M!==_i&&this.type===_i,O=M===_i&&this.type!==_i;for(let te=0,re=F.length;te<re;te++){const fe=F[te],le=fe.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;i.copy(le.mapSize);const oe=le.getFrameExtents();if(i.multiply(oe),s.copy(le.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/oe.x),i.x=s.x*oe.x,le.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/oe.y),i.y=s.y*oe.y,le.mapSize.y=s.y)),le.map===null||Te===!0||O===!0){const we=this.type!==_i?{minFilter:Jt,magFilter:Jt}:{};le.map!==null&&le.map.dispose(),le.map=new sr(i.x,i.y,we),le.map.texture.name=fe.name+".shadowMap",le.camera.updateProjectionMatrix()}r.setRenderTarget(le.map),r.clear();const ue=le.getViewportCount();for(let we=0;we<ue;we++){const ie=le.getViewport(we);a.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),ce.viewport(a),le.updateMatrices(fe,we),n=le.getFrustum(),N(B,de,le.camera,fe,this.type)}le.isPointLightShadow!==!0&&this.type===_i&&D(le,de),le.needsUpdate=!1}M=this.type,b.needsUpdate=!1,r.setRenderTarget(A,P,K)};function D(F,B){const de=e.update(w);g.defines.VSM_SAMPLES!==F.blurSamples&&(g.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new sr(i.x,i.y)),g.uniforms.shadow_pass.value=F.map.texture,g.uniforms.resolution.value=F.mapSize,g.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(B,null,de,g,w,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(B,null,de,y,w,null)}function R(F,B,de,A){let P=null;const K=de.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(K!==void 0)P=K;else if(P=de.isPointLight===!0?u:l,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ce=P.uuid,Te=B.uuid;let O=h[ce];O===void 0&&(O={},h[ce]=O);let te=O[Te];te===void 0&&(te=P.clone(),O[Te]=te,B.addEventListener("dispose",W)),P=te}if(P.visible=B.visible,P.wireframe=B.wireframe,A===_i?P.side=B.shadowSide!==null?B.shadowSide:B.side:P.side=B.shadowSide!==null?B.shadowSide:m[B.side],P.alphaMap=B.alphaMap,P.alphaTest=B.alphaTest,P.map=B.map,P.clipShadows=B.clipShadows,P.clippingPlanes=B.clippingPlanes,P.clipIntersection=B.clipIntersection,P.displacementMap=B.displacementMap,P.displacementScale=B.displacementScale,P.displacementBias=B.displacementBias,P.wireframeLinewidth=B.wireframeLinewidth,P.linewidth=B.linewidth,de.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const ce=r.properties.get(P);ce.light=de}return P}function N(F,B,de,A,P){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&P===_i)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,F.matrixWorld);const Te=e.update(F),O=F.material;if(Array.isArray(O)){const te=Te.groups;for(let re=0,fe=te.length;re<fe;re++){const le=te[re],oe=O[le.materialIndex];if(oe&&oe.visible){const ue=R(F,oe,A,P);F.onBeforeShadow(r,F,B,de,Te,ue,le),r.renderBufferDirect(de,null,Te,ue,F,le),F.onAfterShadow(r,F,B,de,Te,ue,le)}}}else if(O.visible){const te=R(F,O,A,P);F.onBeforeShadow(r,F,B,de,Te,te,null),r.renderBufferDirect(de,null,Te,te,F,null),F.onAfterShadow(r,F,B,de,Te,te,null)}}const ce=F.children;for(let Te=0,O=ce.length;Te<O;Te++)N(ce[Te],B,de,A,P)}function W(F){F.target.removeEventListener("dispose",W);for(const de in h){const A=h[de],P=F.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function V0(r,e,t){const n=t.isWebGL2;function i(){let V=!1;const Pe=new Mt;let Re=null;const He=new Mt(0,0,0,0);return{setMask:function(Ee){Re!==Ee&&!V&&(r.colorMask(Ee,Ee,Ee,Ee),Re=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,_t,pt,Et,bt){bt===!0&&(Ee*=Et,_t*=Et,pt*=Et),Pe.set(Ee,_t,pt,Et),He.equals(Pe)===!1&&(r.clearColor(Ee,_t,pt,Et),He.copy(Pe))},reset:function(){V=!1,Re=null,He.set(-1,0,0,0)}}}function s(){let V=!1,Pe=null,Re=null,He=null;return{setTest:function(Ee){Ee?Be(r.DEPTH_TEST):Xe(r.DEPTH_TEST)},setMask:function(Ee){Pe!==Ee&&!V&&(r.depthMask(Ee),Pe=Ee)},setFunc:function(Ee){if(Re!==Ee){switch(Ee){case Kf:r.depthFunc(r.NEVER);break;case Zf:r.depthFunc(r.ALWAYS);break;case Jf:r.depthFunc(r.LESS);break;case zo:r.depthFunc(r.LEQUAL);break;case Qf:r.depthFunc(r.EQUAL);break;case ep:r.depthFunc(r.GEQUAL);break;case tp:r.depthFunc(r.GREATER);break;case np:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=Ee}},setLocked:function(Ee){V=Ee},setClear:function(Ee){He!==Ee&&(r.clearDepth(Ee),He=Ee)},reset:function(){V=!1,Pe=null,Re=null,He=null}}}function a(){let V=!1,Pe=null,Re=null,He=null,Ee=null,_t=null,pt=null,Et=null,bt=null;return{setTest:function(je){V||(je?Be(r.STENCIL_TEST):Xe(r.STENCIL_TEST))},setMask:function(je){Pe!==je&&!V&&(r.stencilMask(je),Pe=je)},setFunc:function(je,At,xn){(Re!==je||He!==At||Ee!==xn)&&(r.stencilFunc(je,At,xn),Re=je,He=At,Ee=xn)},setOp:function(je,At,xn){(_t!==je||pt!==At||Et!==xn)&&(r.stencilOp(je,At,xn),_t=je,pt=At,Et=xn)},setLocked:function(je){V=je},setClear:function(je){bt!==je&&(r.clearStencil(je),bt=je)},reset:function(){V=!1,Pe=null,Re=null,He=null,Ee=null,_t=null,pt=null,Et=null,bt=null}}}const l=new i,u=new s,h=new a,f=new WeakMap,m=new WeakMap;let g={},y={},_=new WeakMap,w=[],b=null,M=!1,D=null,R=null,N=null,W=null,F=null,B=null,de=null,A=new lt(0,0,0),P=0,K=!1,ce=null,Te=null,O=null,te=null,re=null;const fe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,oe=0;const ue=r.getParameter(r.VERSION);ue.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(ue)[1]),le=oe>=1):ue.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),le=oe>=2);let we=null,ie={};const q=r.getParameter(r.SCISSOR_BOX),me=r.getParameter(r.VIEWPORT),Ce=new Mt().fromArray(q),We=new Mt().fromArray(me);function Oe(V,Pe,Re,He){const Ee=new Uint8Array(4),_t=r.createTexture();r.bindTexture(V,_t),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let pt=0;pt<Re;pt++)n&&(V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY)?r.texImage3D(Pe,0,r.RGBA,1,1,He,0,r.RGBA,r.UNSIGNED_BYTE,Ee):r.texImage2D(Pe+pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ee);return _t}const et={};et[r.TEXTURE_2D]=Oe(r.TEXTURE_2D,r.TEXTURE_2D,1),et[r.TEXTURE_CUBE_MAP]=Oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(et[r.TEXTURE_2D_ARRAY]=Oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),et[r.TEXTURE_3D]=Oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),Be(r.DEPTH_TEST),u.setFunc(zo),Ge(!1),I(Bc),Be(r.CULL_FACE),Fe(Oi);function Be(V){g[V]!==!0&&(r.enable(V),g[V]=!0)}function Xe(V){g[V]!==!1&&(r.disable(V),g[V]=!1)}function Ze(V,Pe){return y[V]!==Pe?(r.bindFramebuffer(V,Pe),y[V]=Pe,n&&(V===r.DRAW_FRAMEBUFFER&&(y[r.FRAMEBUFFER]=Pe),V===r.FRAMEBUFFER&&(y[r.DRAW_FRAMEBUFFER]=Pe)),!0):!1}function $(V,Pe){let Re=w,He=!1;if(V)if(Re=_.get(Pe),Re===void 0&&(Re=[],_.set(Pe,Re)),V.isWebGLMultipleRenderTargets){const Ee=V.texture;if(Re.length!==Ee.length||Re[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,pt=Ee.length;_t<pt;_t++)Re[_t]=r.COLOR_ATTACHMENT0+_t;Re.length=Ee.length,He=!0}}else Re[0]!==r.COLOR_ATTACHMENT0&&(Re[0]=r.COLOR_ATTACHMENT0,He=!0);else Re[0]!==r.BACK&&(Re[0]=r.BACK,He=!0);He&&(t.isWebGL2?r.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function Ct(V){return b!==V?(r.useProgram(V),b=V,!0):!1}const $e={[Qi]:r.FUNC_ADD,[Nf]:r.FUNC_SUBTRACT,[Ff]:r.FUNC_REVERSE_SUBTRACT};if(n)$e[Gc]=r.MIN,$e[Hc]=r.MAX;else{const V=e.get("EXT_blend_minmax");V!==null&&($e[Gc]=V.MIN_EXT,$e[Hc]=V.MAX_EXT)}const tt={[Of]:r.ZERO,[Bf]:r.ONE,[zf]:r.SRC_COLOR,[vl]:r.SRC_ALPHA,[Xf]:r.SRC_ALPHA_SATURATE,[Hf]:r.DST_COLOR,[Vf]:r.DST_ALPHA,[kf]:r.ONE_MINUS_SRC_COLOR,[yl]:r.ONE_MINUS_SRC_ALPHA,[Wf]:r.ONE_MINUS_DST_COLOR,[Gf]:r.ONE_MINUS_DST_ALPHA,[jf]:r.CONSTANT_COLOR,[qf]:r.ONE_MINUS_CONSTANT_COLOR,[Yf]:r.CONSTANT_ALPHA,[$f]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(V,Pe,Re,He,Ee,_t,pt,Et,bt,je){if(V===Oi){M===!0&&(Xe(r.BLEND),M=!1);return}if(M===!1&&(Be(r.BLEND),M=!0),V!==Uf){if(V!==D||je!==K){if((R!==Qi||F!==Qi)&&(r.blendEquation(r.FUNC_ADD),R=Qi,F=Qi),je)switch(V){case Dr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zc:r.blendFunc(r.ONE,r.ONE);break;case kc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Dr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zc:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case kc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}N=null,W=null,B=null,de=null,A.set(0,0,0),P=0,D=V,K=je}return}Ee=Ee||Pe,_t=_t||Re,pt=pt||He,(Pe!==R||Ee!==F)&&(r.blendEquationSeparate($e[Pe],$e[Ee]),R=Pe,F=Ee),(Re!==N||He!==W||_t!==B||pt!==de)&&(r.blendFuncSeparate(tt[Re],tt[He],tt[_t],tt[pt]),N=Re,W=He,B=_t,de=pt),(Et.equals(A)===!1||bt!==P)&&(r.blendColor(Et.r,Et.g,Et.b,bt),A.copy(Et),P=bt),D=V,K=!1}function xt(V,Pe){V.side===Jn?Xe(r.CULL_FACE):Be(r.CULL_FACE);let Re=V.side===yn;Pe&&(Re=!Re),Ge(Re),V.blending===Dr&&V.transparent===!1?Fe(Oi):Fe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),u.setFunc(V.depthFunc),u.setTest(V.depthTest),u.setMask(V.depthWrite),l.setMask(V.colorWrite);const He=V.stencilWrite;h.setTest(He),He&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Z(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Be(r.SAMPLE_ALPHA_TO_COVERAGE):Xe(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(V){ce!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),ce=V)}function I(V){V!==If?(Be(r.CULL_FACE),V!==Te&&(V===Bc?r.cullFace(r.BACK):V===Df?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Xe(r.CULL_FACE),Te=V}function C(V){V!==O&&(le&&r.lineWidth(V),O=V)}function Z(V,Pe,Re){V?(Be(r.POLYGON_OFFSET_FILL),(te!==Pe||re!==Re)&&(r.polygonOffset(Pe,Re),te=Pe,re=Re)):Xe(r.POLYGON_OFFSET_FILL)}function ge(V){V?Be(r.SCISSOR_TEST):Xe(r.SCISSOR_TEST)}function be(V){V===void 0&&(V=r.TEXTURE0+fe-1),we!==V&&(r.activeTexture(V),we=V)}function Se(V,Pe,Re){Re===void 0&&(we===null?Re=r.TEXTURE0+fe-1:Re=we);let He=ie[Re];He===void 0&&(He={type:void 0,texture:void 0},ie[Re]=He),(He.type!==V||He.texture!==Pe)&&(we!==Re&&(r.activeTexture(Re),we=Re),r.bindTexture(V,Pe||et[V]),He.type=V,He.texture=Pe)}function Ue(){const V=ie[we];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ie(){try{r.compressedTexImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function S(){try{r.compressedTexImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function d(){try{r.texSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function v(){try{r.texSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function T(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{r.texStorage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{r.texStorage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{r.texImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{r.texImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(V){Ce.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),Ce.copy(V))}function De(V){We.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),We.copy(V))}function nt(V,Pe){let Re=m.get(Pe);Re===void 0&&(Re=new WeakMap,m.set(Pe,Re));let He=Re.get(V);He===void 0&&(He=r.getUniformBlockIndex(Pe,V.name),Re.set(V,He))}function Ke(V,Pe){const He=m.get(Pe).get(V);f.get(Pe)!==He&&(r.uniformBlockBinding(Pe,He,V.__bindingPointIndex),f.set(Pe,He))}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},we=null,ie={},y={},_=new WeakMap,w=[],b=null,M=!1,D=null,R=null,N=null,W=null,F=null,B=null,de=null,A=new lt(0,0,0),P=0,K=!1,ce=null,Te=null,O=null,te=null,re=null,Ce.set(0,0,r.canvas.width,r.canvas.height),We.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:Be,disable:Xe,bindFramebuffer:Ze,drawBuffers:$,useProgram:Ct,setBlending:Fe,setMaterial:xt,setFlipSided:Ge,setCullFace:I,setLineWidth:C,setPolygonOffset:Z,setScissorTest:ge,activeTexture:be,bindTexture:Se,unbindTexture:Ue,compressedTexImage2D:Ie,compressedTexImage3D:S,texImage2D:he,texImage3D:_e,updateUBOMapping:nt,uniformBlockBinding:Ke,texStorage2D:X,texStorage3D:ne,texSubImage2D:d,texSubImage3D:v,compressedTexSubImage2D:T,compressedTexSubImage3D:G,scissor:xe,viewport:De,reset:ve}}function G0(r,e,t,n,i,s,a){const l=i.isWebGL2,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap;let m;const g=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,C){return y?new OffscreenCanvas(I,C):Ps("canvas")}function w(I,C,Z,ge){let be=1;if((I.width>ge||I.height>ge)&&(be=ge/Math.max(I.width,I.height)),be<1||C===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){const Se=C?jo:Math.floor,Ue=Se(be*I.width),Ie=Se(be*I.height);m===void 0&&(m=_(Ue,Ie));const S=Z?_(Ue,Ie):m;return S.width=Ue,S.height=Ie,S.getContext("2d").drawImage(I,0,0,Ue,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Ue+"x"+Ie+")."),S}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function b(I){return wl(I.width)&&wl(I.height)}function M(I){return l?!1:I.wrapS!==Un||I.wrapT!==Un||I.minFilter!==Jt&&I.minFilter!==_n}function D(I,C){return I.generateMipmaps&&C&&I.minFilter!==Jt&&I.minFilter!==_n}function R(I){r.generateMipmap(I)}function N(I,C,Z,ge,be=!1){if(l===!1)return C;if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se=C;if(C===r.RED&&(Z===r.FLOAT&&(Se=r.R32F),Z===r.HALF_FLOAT&&(Se=r.R16F),Z===r.UNSIGNED_BYTE&&(Se=r.R8)),C===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(Se=r.R8UI),Z===r.UNSIGNED_SHORT&&(Se=r.R16UI),Z===r.UNSIGNED_INT&&(Se=r.R32UI),Z===r.BYTE&&(Se=r.R8I),Z===r.SHORT&&(Se=r.R16I),Z===r.INT&&(Se=r.R32I)),C===r.RG&&(Z===r.FLOAT&&(Se=r.RG32F),Z===r.HALF_FLOAT&&(Se=r.RG16F),Z===r.UNSIGNED_BYTE&&(Se=r.RG8)),C===r.RGBA){const Ue=be?Go:St.getTransfer(ge);Z===r.FLOAT&&(Se=r.RGBA32F),Z===r.HALF_FLOAT&&(Se=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(Se=Ue===Dt?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT_4_4_4_4&&(Se=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(Se=r.RGB5_A1)}return(Se===r.R16F||Se===r.R32F||Se===r.RG16F||Se===r.RG32F||Se===r.RGBA16F||Se===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Se}function W(I,C,Z){return D(I,Z)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==_n?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function F(I){return I===Jt||I===Ml||I===No?r.NEAREST:r.LINEAR}function B(I){const C=I.target;C.removeEventListener("dispose",B),A(C),C.isVideoTexture&&f.delete(C)}function de(I){const C=I.target;C.removeEventListener("dispose",de),K(C)}function A(I){const C=n.get(I);if(C.__webglInit===void 0)return;const Z=I.source,ge=g.get(Z);if(ge){const be=ge[C.__cacheKey];be.usedTimes--,be.usedTimes===0&&P(I),Object.keys(ge).length===0&&g.delete(Z)}n.remove(I)}function P(I){const C=n.get(I);r.deleteTexture(C.__webglTexture);const Z=I.source,ge=g.get(Z);delete ge[C.__cacheKey],a.memory.textures--}function K(I){const C=I.texture,Z=n.get(I),ge=n.get(C);if(ge.__webglTexture!==void 0&&(r.deleteTexture(ge.__webglTexture),a.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(Z.__webglFramebuffer[be]))for(let Se=0;Se<Z.__webglFramebuffer[be].length;Se++)r.deleteFramebuffer(Z.__webglFramebuffer[be][Se]);else r.deleteFramebuffer(Z.__webglFramebuffer[be]);Z.__webglDepthbuffer&&r.deleteRenderbuffer(Z.__webglDepthbuffer[be])}else{if(Array.isArray(Z.__webglFramebuffer))for(let be=0;be<Z.__webglFramebuffer.length;be++)r.deleteFramebuffer(Z.__webglFramebuffer[be]);else r.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&r.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let be=0;be<Z.__webglColorRenderbuffer.length;be++)Z.__webglColorRenderbuffer[be]&&r.deleteRenderbuffer(Z.__webglColorRenderbuffer[be]);Z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let be=0,Se=C.length;be<Se;be++){const Ue=n.get(C[be]);Ue.__webglTexture&&(r.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(C[be])}n.remove(C),n.remove(I)}let ce=0;function Te(){ce=0}function O(){const I=ce;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),ce+=1,I}function te(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function re(I,C){const Z=n.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){const ge=I.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Z,I,C);return}}t.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+C)}function fe(I,C){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Ce(Z,I,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+C)}function le(I,C){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Ce(Z,I,C);return}t.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+C)}function oe(I,C){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){We(Z,I,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+C)}const ue={[kr]:r.REPEAT,[Un]:r.CLAMP_TO_EDGE,[Vo]:r.MIRRORED_REPEAT},we={[Jt]:r.NEAREST,[Ml]:r.NEAREST_MIPMAP_NEAREST,[No]:r.NEAREST_MIPMAP_LINEAR,[_n]:r.LINEAR,[rd]:r.LINEAR_MIPMAP_NEAREST,[rr]:r.LINEAR_MIPMAP_LINEAR},ie={[Ep]:r.NEVER,[Pp]:r.ALWAYS,[wp]:r.LESS,[md]:r.LEQUAL,[Tp]:r.EQUAL,[Cp]:r.GEQUAL,[Ap]:r.GREATER,[Rp]:r.NOTEQUAL};function q(I,C,Z){if(Z?(r.texParameteri(I,r.TEXTURE_WRAP_S,ue[C.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,ue[C.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,ue[C.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,we[C.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,we[C.minFilter])):(r.texParameteri(I,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(I,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(C.wrapS!==Un||C.wrapT!==Un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(I,r.TEXTURE_MAG_FILTER,F(C.magFilter)),r.texParameteri(I,r.TEXTURE_MIN_FILTER,F(C.minFilter)),C.minFilter!==Jt&&C.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ie[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ge=e.get("EXT_texture_filter_anisotropic");if(C.magFilter===Jt||C.minFilter!==No&&C.minFilter!==rr||C.type===xi&&e.has("OES_texture_float_linear")===!1||l===!1&&C.type===Rs&&e.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(r.texParameterf(I,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function me(I,C){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",B));const ge=C.source;let be=g.get(ge);be===void 0&&(be={},g.set(ge,be));const Se=te(C);if(Se!==I.__cacheKey){be[Se]===void 0&&(be[Se]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),be[Se].usedTimes++;const Ue=be[I.__cacheKey];Ue!==void 0&&(be[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&P(C)),I.__cacheKey=Se,I.__webglTexture=be[Se].texture}return Z}function Ce(I,C,Z){let ge=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=r.TEXTURE_3D);const be=me(I,C),Se=C.source;t.bindTexture(ge,I.__webglTexture,r.TEXTURE0+Z);const Ue=n.get(Se);if(Se.version!==Ue.__version||be===!0){t.activeTexture(r.TEXTURE0+Z);const Ie=St.getPrimaries(St.workingColorSpace),S=C.colorSpace===Fn?null:St.getPrimaries(C.colorSpace),d=C.colorSpace===Fn||Ie===S?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const v=M(C)&&b(C.image)===!1;let T=w(C.image,v,!1,i.maxTextureSize);T=Ge(C,T);const G=b(T)||l,X=s.convert(C.format,C.colorSpace);let ne=s.convert(C.type),he=N(C.internalFormat,X,ne,C.colorSpace,C.isVideoTexture);q(ge,C,G);let _e;const xe=C.mipmaps,De=l&&C.isVideoTexture!==!0&&he!==hd,nt=Ue.__version===void 0||be===!0,Ke=W(C,T,G);if(C.isDepthTexture)he=r.DEPTH_COMPONENT,l?C.type===xi?he=r.DEPTH_COMPONENT32F:C.type===Ni?he=r.DEPTH_COMPONENT24:C.type===tr?he=r.DEPTH24_STENCIL8:he=r.DEPTH_COMPONENT16:C.type===xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===nr&&he===r.DEPTH_COMPONENT&&C.type!==Vl&&C.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Ni,ne=s.convert(C.type)),C.format===Vr&&he===r.DEPTH_COMPONENT&&(he=r.DEPTH_STENCIL,C.type!==tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=tr,ne=s.convert(C.type))),nt&&(De?t.texStorage2D(r.TEXTURE_2D,1,he,T.width,T.height):t.texImage2D(r.TEXTURE_2D,0,he,T.width,T.height,0,X,ne,null));else if(C.isDataTexture)if(xe.length>0&&G){De&&nt&&t.texStorage2D(r.TEXTURE_2D,Ke,he,xe[0].width,xe[0].height);for(let ve=0,V=xe.length;ve<V;ve++)_e=xe[ve],De?t.texSubImage2D(r.TEXTURE_2D,ve,0,0,_e.width,_e.height,X,ne,_e.data):t.texImage2D(r.TEXTURE_2D,ve,he,_e.width,_e.height,0,X,ne,_e.data);C.generateMipmaps=!1}else De?(nt&&t.texStorage2D(r.TEXTURE_2D,Ke,he,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,X,ne,T.data)):t.texImage2D(r.TEXTURE_2D,0,he,T.width,T.height,0,X,ne,T.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){De&&nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,he,xe[0].width,xe[0].height,T.depth);for(let ve=0,V=xe.length;ve<V;ve++)_e=xe[ve],C.format!==Nn?X!==null?De?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,T.depth,X,_e.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,he,_e.width,_e.height,T.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,T.depth,X,ne,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,he,_e.width,_e.height,T.depth,0,X,ne,_e.data)}else{De&&nt&&t.texStorage2D(r.TEXTURE_2D,Ke,he,xe[0].width,xe[0].height);for(let ve=0,V=xe.length;ve<V;ve++)_e=xe[ve],C.format!==Nn?X!==null?De?t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,_e.width,_e.height,X,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,he,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage2D(r.TEXTURE_2D,ve,0,0,_e.width,_e.height,X,ne,_e.data):t.texImage2D(r.TEXTURE_2D,ve,he,_e.width,_e.height,0,X,ne,_e.data)}else if(C.isDataArrayTexture)De?(nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,he,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,X,ne,T.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,he,T.width,T.height,T.depth,0,X,ne,T.data);else if(C.isData3DTexture)De?(nt&&t.texStorage3D(r.TEXTURE_3D,Ke,he,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,X,ne,T.data)):t.texImage3D(r.TEXTURE_3D,0,he,T.width,T.height,T.depth,0,X,ne,T.data);else if(C.isFramebufferTexture){if(nt)if(De)t.texStorage2D(r.TEXTURE_2D,Ke,he,T.width,T.height);else{let ve=T.width,V=T.height;for(let Pe=0;Pe<Ke;Pe++)t.texImage2D(r.TEXTURE_2D,Pe,he,ve,V,0,X,ne,null),ve>>=1,V>>=1}}else if(xe.length>0&&G){De&&nt&&t.texStorage2D(r.TEXTURE_2D,Ke,he,xe[0].width,xe[0].height);for(let ve=0,V=xe.length;ve<V;ve++)_e=xe[ve],De?t.texSubImage2D(r.TEXTURE_2D,ve,0,0,X,ne,_e):t.texImage2D(r.TEXTURE_2D,ve,he,X,ne,_e);C.generateMipmaps=!1}else De?(nt&&t.texStorage2D(r.TEXTURE_2D,Ke,he,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,X,ne,T)):t.texImage2D(r.TEXTURE_2D,0,he,X,ne,T);D(C,G)&&R(ge),Ue.__version=Se.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function We(I,C,Z){if(C.image.length!==6)return;const ge=me(I,C),be=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+Z);const Se=n.get(be);if(be.version!==Se.__version||ge===!0){t.activeTexture(r.TEXTURE0+Z);const Ue=St.getPrimaries(St.workingColorSpace),Ie=C.colorSpace===Fn?null:St.getPrimaries(C.colorSpace),S=C.colorSpace===Fn||Ue===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);const d=C.isCompressedTexture||C.image[0].isCompressedTexture,v=C.image[0]&&C.image[0].isDataTexture,T=[];for(let ve=0;ve<6;ve++)!d&&!v?T[ve]=w(C.image[ve],!1,!0,i.maxCubemapSize):T[ve]=v?C.image[ve].image:C.image[ve],T[ve]=Ge(C,T[ve]);const G=T[0],X=b(G)||l,ne=s.convert(C.format,C.colorSpace),he=s.convert(C.type),_e=N(C.internalFormat,ne,he,C.colorSpace),xe=l&&C.isVideoTexture!==!0,De=Se.__version===void 0||ge===!0;let nt=W(C,G,X);q(r.TEXTURE_CUBE_MAP,C,X);let Ke;if(d){xe&&De&&t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,_e,G.width,G.height);for(let ve=0;ve<6;ve++){Ke=T[ve].mipmaps;for(let V=0;V<Ke.length;V++){const Pe=Ke[V];C.format!==Nn?ne!==null?xe?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V,0,0,Pe.width,Pe.height,ne,Pe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V,_e,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V,0,0,Pe.width,Pe.height,ne,he,Pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V,_e,Pe.width,Pe.height,0,ne,he,Pe.data)}}}else{Ke=C.mipmaps,xe&&De&&(Ke.length>0&&nt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,nt,_e,T[0].width,T[0].height));for(let ve=0;ve<6;ve++)if(v){xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,T[ve].width,T[ve].height,ne,he,T[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_e,T[ve].width,T[ve].height,0,ne,he,T[ve].data);for(let V=0;V<Ke.length;V++){const Re=Ke[V].image[ve].image;xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V+1,0,0,Re.width,Re.height,ne,he,Re.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V+1,_e,Re.width,Re.height,0,ne,he,Re.data)}}else{xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,he,T[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_e,ne,he,T[ve]);for(let V=0;V<Ke.length;V++){const Pe=Ke[V];xe?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V+1,0,0,ne,he,Pe.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,V+1,_e,ne,he,Pe.image[ve])}}}D(C,X)&&R(r.TEXTURE_CUBE_MAP),Se.__version=be.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Oe(I,C,Z,ge,be,Se){const Ue=s.convert(Z.format,Z.colorSpace),Ie=s.convert(Z.type),S=N(Z.internalFormat,Ue,Ie,Z.colorSpace);if(!n.get(C).__hasExternalTextures){const v=Math.max(1,C.width>>Se),T=Math.max(1,C.height>>Se);be===r.TEXTURE_3D||be===r.TEXTURE_2D_ARRAY?t.texImage3D(be,Se,S,v,T,C.depth,0,Ue,Ie,null):t.texImage2D(be,Se,S,v,T,0,Ue,Ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),Fe(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,be,n.get(Z).__webglTexture,0,tt(C)):(be===r.TEXTURE_2D||be>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ge,be,n.get(Z).__webglTexture,Se),t.bindFramebuffer(r.FRAMEBUFFER,null)}function et(I,C,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,I),C.depthBuffer&&!C.stencilBuffer){let ge=l===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(Z||Fe(C)){const be=C.depthTexture;be&&be.isDepthTexture&&(be.type===xi?ge=r.DEPTH_COMPONENT32F:be.type===Ni&&(ge=r.DEPTH_COMPONENT24));const Se=tt(C);Fe(C)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,ge,C.width,C.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,ge,C.width,C.height)}else r.renderbufferStorage(r.RENDERBUFFER,ge,C.width,C.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,I)}else if(C.depthBuffer&&C.stencilBuffer){const ge=tt(C);Z&&Fe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,r.DEPTH24_STENCIL8,C.width,C.height):Fe(C)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,r.DEPTH24_STENCIL8,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,I)}else{const ge=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let be=0;be<ge.length;be++){const Se=ge[be],Ue=s.convert(Se.format,Se.colorSpace),Ie=s.convert(Se.type),S=N(Se.internalFormat,Ue,Ie,Se.colorSpace),d=tt(C);Z&&Fe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,d,S,C.width,C.height):Fe(C)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,d,S,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,S,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Be(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),re(C.depthTexture,0);const ge=n.get(C.depthTexture).__webglTexture,be=tt(C);if(C.depthTexture.format===nr)Fe(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ge,0);else if(C.depthTexture.format===Vr)Fe(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0,be):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Xe(I){const C=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Be(C.__webglFramebuffer,I)}else if(Z){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]=r.createRenderbuffer(),et(C.__webglDepthbuffer[ge],I,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=r.createRenderbuffer(),et(C.__webglDepthbuffer,I,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(I,C,Z){const ge=n.get(I);C!==void 0&&Oe(ge.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&Xe(I)}function $(I){const C=I.texture,Z=n.get(I),ge=n.get(C);I.addEventListener("dispose",de),I.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture()),ge.__version=C.version,a.memory.textures++);const be=I.isWebGLCubeRenderTarget===!0,Se=I.isWebGLMultipleRenderTargets===!0,Ue=b(I)||l;if(be){Z.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(l&&C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[Ie]=[];for(let S=0;S<C.mipmaps.length;S++)Z.__webglFramebuffer[Ie][S]=r.createFramebuffer()}else Z.__webglFramebuffer[Ie]=r.createFramebuffer()}else{if(l&&C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)Z.__webglFramebuffer[Ie]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(Se)if(i.drawBuffers){const Ie=I.texture;for(let S=0,d=Ie.length;S<d;S++){const v=n.get(Ie[S]);v.__webglTexture===void 0&&(v.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&I.samples>0&&Fe(I)===!1){const Ie=Se?C:[C];Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let S=0;S<Ie.length;S++){const d=Ie[S];Z.__webglColorRenderbuffer[S]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[S]);const v=s.convert(d.format,d.colorSpace),T=s.convert(d.type),G=N(d.internalFormat,v,T,d.colorSpace,I.isXRRenderTarget===!0),X=tt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,G,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+S,r.RENDERBUFFER,Z.__webglColorRenderbuffer[S])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),et(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(be){t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),q(r.TEXTURE_CUBE_MAP,C,Ue);for(let Ie=0;Ie<6;Ie++)if(l&&C.mipmaps&&C.mipmaps.length>0)for(let S=0;S<C.mipmaps.length;S++)Oe(Z.__webglFramebuffer[Ie][S],I,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,S);else Oe(Z.__webglFramebuffer[Ie],I,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);D(C,Ue)&&R(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){const Ie=I.texture;for(let S=0,d=Ie.length;S<d;S++){const v=Ie[S],T=n.get(v);t.bindTexture(r.TEXTURE_2D,T.__webglTexture),q(r.TEXTURE_2D,v,Ue),Oe(Z.__webglFramebuffer,I,v,r.COLOR_ATTACHMENT0+S,r.TEXTURE_2D,0),D(v,Ue)&&R(r.TEXTURE_2D)}t.unbindTexture()}else{let Ie=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(l?Ie=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ie,ge.__webglTexture),q(Ie,C,Ue),l&&C.mipmaps&&C.mipmaps.length>0)for(let S=0;S<C.mipmaps.length;S++)Oe(Z.__webglFramebuffer[S],I,C,r.COLOR_ATTACHMENT0,Ie,S);else Oe(Z.__webglFramebuffer,I,C,r.COLOR_ATTACHMENT0,Ie,0);D(C,Ue)&&R(Ie),t.unbindTexture()}I.depthBuffer&&Xe(I)}function Ct(I){const C=b(I)||l,Z=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let ge=0,be=Z.length;ge<be;ge++){const Se=Z[ge];if(D(Se,C)){const Ue=I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Ie=n.get(Se).__webglTexture;t.bindTexture(Ue,Ie),R(Ue),t.unbindTexture()}}}function $e(I){if(l&&I.samples>0&&Fe(I)===!1){const C=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],Z=I.width,ge=I.height;let be=r.COLOR_BUFFER_BIT;const Se=[],Ue=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=n.get(I),S=I.isWebGLMultipleRenderTargets===!0;if(S)for(let d=0;d<C.length;d++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let d=0;d<C.length;d++){Se.push(r.COLOR_ATTACHMENT0+d),I.depthBuffer&&Se.push(Ue);const v=Ie.__ignoreDepthValues!==void 0?Ie.__ignoreDepthValues:!1;if(v===!1&&(I.depthBuffer&&(be|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&(be|=r.STENCIL_BUFFER_BIT)),S&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[d]),v===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Ue]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Ue])),S){const T=n.get(C[d]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,T,0)}r.blitFramebuffer(0,0,Z,ge,0,0,Z,ge,be,r.NEAREST),h&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Se)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),S)for(let d=0;d<C.length;d++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[d]);const v=n.get(C[d]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+d,r.TEXTURE_2D,v,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}}function tt(I){return Math.min(i.maxSamples,I.samples)}function Fe(I){const C=n.get(I);return l&&I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xt(I){const C=a.render.frame;f.get(I)!==C&&(f.set(I,C),I.update())}function Ge(I,C){const Z=I.colorSpace,ge=I.format,be=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===El||Z!==Qt&&Z!==Fn&&(St.getTransfer(Z)===Dt?l===!1?e.has("EXT_sRGB")===!0&&ge===Nn?(I.format=El,I.minFilter=_n,I.generateMipmaps=!1):C=vd.sRGBToLinear(C):(ge!==Nn||be!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}this.allocateTextureUnit=O,this.resetTextureUnits=Te,this.setTexture2D=re,this.setTexture2DArray=fe,this.setTexture3D=le,this.setTextureCube=oe,this.rebindTextures=Ze,this.setupRenderTarget=$,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Fe}function H0(r,e,t){const n=t.isWebGL2;function i(s,a=Fn){let l;const u=St.getTransfer(a);if(s===zi)return r.UNSIGNED_BYTE;if(s===od)return r.UNSIGNED_SHORT_4_4_4_4;if(s===ad)return r.UNSIGNED_SHORT_5_5_5_1;if(s===hp)return r.BYTE;if(s===dp)return r.SHORT;if(s===Vl)return r.UNSIGNED_SHORT;if(s===sd)return r.INT;if(s===Ni)return r.UNSIGNED_INT;if(s===xi)return r.FLOAT;if(s===Rs)return n?r.HALF_FLOAT:(l=e.get("OES_texture_half_float"),l!==null?l.HALF_FLOAT_OES:null);if(s===fp)return r.ALPHA;if(s===Nn)return r.RGBA;if(s===pp)return r.LUMINANCE;if(s===mp)return r.LUMINANCE_ALPHA;if(s===nr)return r.DEPTH_COMPONENT;if(s===Vr)return r.DEPTH_STENCIL;if(s===El)return l=e.get("EXT_sRGB"),l!==null?l.SRGB_ALPHA_EXT:null;if(s===gp)return r.RED;if(s===ld)return r.RED_INTEGER;if(s===_p)return r.RG;if(s===cd)return r.RG_INTEGER;if(s===ud)return r.RGBA_INTEGER;if(s===Ma||s===ba||s===Sa||s===Ea)if(u===Dt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Ma)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ba)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Sa)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ea)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Ma)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ba)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Sa)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ea)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xc||s===jc||s===qc||s===Yc)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Xc)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===jc)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===qc)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yc)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hd)return l=e.get("WEBGL_compressed_texture_etc1"),l!==null?l.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===$c||s===Kc)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===$c)return u===Dt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Kc)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Zc||s===Jc||s===Qc||s===eu||s===tu||s===nu||s===iu||s===ru||s===su||s===ou||s===au||s===lu||s===cu||s===uu)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Zc)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jc)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Qc)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===eu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===tu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===nu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===iu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ru)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===su)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ou)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===au)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===lu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===uu)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wa||s===hu||s===du)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===wa)return u===Dt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hu)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===du)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===vp||s===fu||s===pu||s===mu)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===wa)return l.COMPRESSED_RED_RGTC1_EXT;if(s===fu)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pu)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===mu)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===tr?n?r.UNSIGNED_INT_24_8:(l=e.get("WEBGL_depth_texture"),l!==null?l.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}class W0 extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class sn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X0={type:"move"};class $a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const w of e.hand.values()){const b=t.getJointPose(w,n),M=this._getHandJoint(h,w);b!==null&&(M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius),M.visible=b!==null}const f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],g=f.position.distanceTo(m.position),y=.02,_=.005;h.inputState.pinching&&g>y+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=y-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return l!==null&&(l.visible=i!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class j0 extends Yr{constructor(e,t){super();const n=this;let i=null,s=1,a=null,l="local-floor",u=1,h=null,f=null,m=null,g=null,y=null,_=null;const w=t.getContextAttributes();let b=null,M=null;const D=[],R=[],N=new mt;let W=null;const F=new un;F.layers.enable(1),F.viewport=new Mt;const B=new un;B.layers.enable(2),B.viewport=new Mt;const de=[F,B],A=new W0;A.layers.enable(1),A.layers.enable(2);let P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let me=D[q];return me===void 0&&(me=new $a,D[q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(q){let me=D[q];return me===void 0&&(me=new $a,D[q]=me),me.getGripSpace()},this.getHand=function(q){let me=D[q];return me===void 0&&(me=new $a,D[q]=me),me.getHandSpace()};function ce(q){const me=R.indexOf(q.inputSource);if(me===-1)return;const Ce=D[me];Ce!==void 0&&(Ce.update(q.inputSource,q.frame,h||a),Ce.dispatchEvent({type:q.type,data:q.inputSource}))}function Te(){i.removeEventListener("select",ce),i.removeEventListener("selectstart",ce),i.removeEventListener("selectend",ce),i.removeEventListener("squeeze",ce),i.removeEventListener("squeezestart",ce),i.removeEventListener("squeezeend",ce),i.removeEventListener("end",Te),i.removeEventListener("inputsourceschange",O);for(let q=0;q<D.length;q++){const me=R[q];me!==null&&(R[q]=null,D[q].disconnect(me))}P=null,K=null,e.setRenderTarget(b),y=null,g=null,m=null,i=null,M=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return m},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",ce),i.addEventListener("selectstart",ce),i.addEventListener("selectend",ce),i.addEventListener("squeeze",ce),i.addEventListener("squeezestart",ce),i.addEventListener("squeezeend",ce),i.addEventListener("end",Te),i.addEventListener("inputsourceschange",O),w.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(N),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const me={antialias:i.renderState.layers===void 0?w.antialias:!0,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),M=new sr(y.framebufferWidth,y.framebufferHeight,{format:Nn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil})}else{let me=null,Ce=null,We=null;w.depth&&(We=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?Vr:nr,Ce=w.stencil?tr:Ni);const Oe={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};m=new XRWebGLBinding(i,t),g=m.createProjectionLayer(Oe),i.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),M=new sr(g.textureWidth,g.textureHeight,{format:Nn,type:zi,depthTexture:new Cd(g.textureWidth,g.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0});const et=e.properties.get(M);et.__ignoreDepthValues=g.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await i.requestReferenceSpace(l),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function O(q){for(let me=0;me<q.removed.length;me++){const Ce=q.removed[me],We=R.indexOf(Ce);We>=0&&(R[We]=null,D[We].disconnect(Ce))}for(let me=0;me<q.added.length;me++){const Ce=q.added[me];let We=R.indexOf(Ce);if(We===-1){for(let et=0;et<D.length;et++)if(et>=R.length){R.push(Ce),We=et;break}else if(R[et]===null){R[et]=Ce,We=et;break}if(We===-1)break}const Oe=D[We];Oe&&Oe.connect(Ce)}}const te=new k,re=new k;function fe(q,me,Ce){te.setFromMatrixPosition(me.matrixWorld),re.setFromMatrixPosition(Ce.matrixWorld);const We=te.distanceTo(re),Oe=me.projectionMatrix.elements,et=Ce.projectionMatrix.elements,Be=Oe[14]/(Oe[10]-1),Xe=Oe[14]/(Oe[10]+1),Ze=(Oe[9]+1)/Oe[5],$=(Oe[9]-1)/Oe[5],Ct=(Oe[8]-1)/Oe[0],$e=(et[8]+1)/et[0],tt=Be*Ct,Fe=Be*$e,xt=We/(-Ct+$e),Ge=xt*-Ct;me.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ge),q.translateZ(xt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const I=Be+xt,C=Xe+xt,Z=tt-Ge,ge=Fe+(We-Ge),be=Ze*Xe/C*I,Se=$*Xe/C*I;q.projectionMatrix.makePerspective(Z,ge,be,Se,I,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function le(q,me){me===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(me.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;A.near=B.near=F.near=q.near,A.far=B.far=F.far=q.far,(P!==A.near||K!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,K=A.far);const me=q.parent,Ce=A.cameras;le(A,me);for(let We=0;We<Ce.length;We++)le(Ce[We],me);Ce.length===2?fe(A,F,B):A.projectionMatrix.copy(F.projectionMatrix),oe(q,A,me)};function oe(q,me,Ce){Ce===null?q.matrix.copy(me.matrixWorld):(q.matrix.copy(Ce.matrixWorld),q.matrix.invert(),q.matrix.multiply(me.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(me.projectionMatrix),q.projectionMatrixInverse.copy(me.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(g===null&&y===null))return u},this.setFoveation=function(q){u=q,g!==null&&(g.fixedFoveation=q),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=q)};let ue=null;function we(q,me){if(f=me.getViewerPose(h||a),_=me,f!==null){const Ce=f.views;y!==null&&(e.setRenderTargetFramebuffer(M,y.framebuffer),e.setRenderTarget(M));let We=!1;Ce.length!==A.cameras.length&&(A.cameras.length=0,We=!0);for(let Oe=0;Oe<Ce.length;Oe++){const et=Ce[Oe];let Be=null;if(y!==null)Be=y.getViewport(et);else{const Ze=m.getViewSubImage(g,et);Be=Ze.viewport,Oe===0&&(e.setRenderTargetTextures(M,Ze.colorTexture,g.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(M))}let Xe=de[Oe];Xe===void 0&&(Xe=new un,Xe.layers.enable(Oe),Xe.viewport=new Mt,de[Oe]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Be.x,Be.y,Be.width,Be.height),Oe===0&&(A.matrix.copy(Xe.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),We===!0&&A.cameras.push(Xe)}}for(let Ce=0;Ce<D.length;Ce++){const We=R[Ce],Oe=D[Ce];We!==null&&Oe!==void 0&&Oe.update(We,me,h||a)}ue&&ue(q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}const ie=new Rd;ie.setAnimationLoop(we),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}}function q0(r,e){function t(b,M){b.matrixAutoUpdate===!0&&b.updateMatrix(),M.value.copy(b.matrix)}function n(b,M){M.color.getRGB(b.fogColor.value,wd(r)),M.isFog?(b.fogNear.value=M.near,b.fogFar.value=M.far):M.isFogExp2&&(b.fogDensity.value=M.density)}function i(b,M,D,R,N){M.isMeshBasicMaterial||M.isMeshLambertMaterial?s(b,M):M.isMeshToonMaterial?(s(b,M),m(b,M)):M.isMeshPhongMaterial?(s(b,M),f(b,M)):M.isMeshStandardMaterial?(s(b,M),g(b,M),M.isMeshPhysicalMaterial&&y(b,M,N)):M.isMeshMatcapMaterial?(s(b,M),_(b,M)):M.isMeshDepthMaterial?s(b,M):M.isMeshDistanceMaterial?(s(b,M),w(b,M)):M.isMeshNormalMaterial?s(b,M):M.isLineBasicMaterial?(a(b,M),M.isLineDashedMaterial&&l(b,M)):M.isPointsMaterial?u(b,M,D,R):M.isSpriteMaterial?h(b,M):M.isShadowMaterial?(b.color.value.copy(M.color),b.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function s(b,M){b.opacity.value=M.opacity,M.color&&b.diffuse.value.copy(M.color),M.emissive&&b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(b.map.value=M.map,t(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,t(M.alphaMap,b.alphaMapTransform)),M.bumpMap&&(b.bumpMap.value=M.bumpMap,t(M.bumpMap,b.bumpMapTransform),b.bumpScale.value=M.bumpScale,M.side===yn&&(b.bumpScale.value*=-1)),M.normalMap&&(b.normalMap.value=M.normalMap,t(M.normalMap,b.normalMapTransform),b.normalScale.value.copy(M.normalScale),M.side===yn&&b.normalScale.value.negate()),M.displacementMap&&(b.displacementMap.value=M.displacementMap,t(M.displacementMap,b.displacementMapTransform),b.displacementScale.value=M.displacementScale,b.displacementBias.value=M.displacementBias),M.emissiveMap&&(b.emissiveMap.value=M.emissiveMap,t(M.emissiveMap,b.emissiveMapTransform)),M.specularMap&&(b.specularMap.value=M.specularMap,t(M.specularMap,b.specularMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest);const D=e.get(M).envMap;if(D&&(b.envMap.value=D,b.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=M.reflectivity,b.ior.value=M.ior,b.refractionRatio.value=M.refractionRatio),M.lightMap){b.lightMap.value=M.lightMap;const R=r._useLegacyLights===!0?Math.PI:1;b.lightMapIntensity.value=M.lightMapIntensity*R,t(M.lightMap,b.lightMapTransform)}M.aoMap&&(b.aoMap.value=M.aoMap,b.aoMapIntensity.value=M.aoMapIntensity,t(M.aoMap,b.aoMapTransform))}function a(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,M.map&&(b.map.value=M.map,t(M.map,b.mapTransform))}function l(b,M){b.dashSize.value=M.dashSize,b.totalSize.value=M.dashSize+M.gapSize,b.scale.value=M.scale}function u(b,M,D,R){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.size.value=M.size*D,b.scale.value=R*.5,M.map&&(b.map.value=M.map,t(M.map,b.uvTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,t(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function h(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.rotation.value=M.rotation,M.map&&(b.map.value=M.map,t(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,t(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function f(b,M){b.specular.value.copy(M.specular),b.shininess.value=Math.max(M.shininess,1e-4)}function m(b,M){M.gradientMap&&(b.gradientMap.value=M.gradientMap)}function g(b,M){b.metalness.value=M.metalness,M.metalnessMap&&(b.metalnessMap.value=M.metalnessMap,t(M.metalnessMap,b.metalnessMapTransform)),b.roughness.value=M.roughness,M.roughnessMap&&(b.roughnessMap.value=M.roughnessMap,t(M.roughnessMap,b.roughnessMapTransform)),e.get(M).envMap&&(b.envMapIntensity.value=M.envMapIntensity)}function y(b,M,D){b.ior.value=M.ior,M.sheen>0&&(b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),b.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(b.sheenColorMap.value=M.sheenColorMap,t(M.sheenColorMap,b.sheenColorMapTransform)),M.sheenRoughnessMap&&(b.sheenRoughnessMap.value=M.sheenRoughnessMap,t(M.sheenRoughnessMap,b.sheenRoughnessMapTransform))),M.clearcoat>0&&(b.clearcoat.value=M.clearcoat,b.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(b.clearcoatMap.value=M.clearcoatMap,t(M.clearcoatMap,b.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,t(M.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(b.clearcoatNormalMap.value=M.clearcoatNormalMap,t(M.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===yn&&b.clearcoatNormalScale.value.negate())),M.iridescence>0&&(b.iridescence.value=M.iridescence,b.iridescenceIOR.value=M.iridescenceIOR,b.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(b.iridescenceMap.value=M.iridescenceMap,t(M.iridescenceMap,b.iridescenceMapTransform)),M.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=M.iridescenceThicknessMap,t(M.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),M.transmission>0&&(b.transmission.value=M.transmission,b.transmissionSamplerMap.value=D.texture,b.transmissionSamplerSize.value.set(D.width,D.height),M.transmissionMap&&(b.transmissionMap.value=M.transmissionMap,t(M.transmissionMap,b.transmissionMapTransform)),b.thickness.value=M.thickness,M.thicknessMap&&(b.thicknessMap.value=M.thicknessMap,t(M.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=M.attenuationDistance,b.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(b.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(b.anisotropyMap.value=M.anisotropyMap,t(M.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=M.specularIntensity,b.specularColor.value.copy(M.specularColor),M.specularColorMap&&(b.specularColorMap.value=M.specularColorMap,t(M.specularColorMap,b.specularColorMapTransform)),M.specularIntensityMap&&(b.specularIntensityMap.value=M.specularIntensityMap,t(M.specularIntensityMap,b.specularIntensityMapTransform))}function _(b,M){M.matcap&&(b.matcap.value=M.matcap)}function w(b,M){const D=e.get(M).light;b.referencePosition.value.setFromMatrixPosition(D.matrixWorld),b.nearDistance.value=D.shadow.camera.near,b.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Y0(r,e,t,n){let i={},s={},a=[];const l=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function u(D,R){const N=R.program;n.uniformBlockBinding(D,N)}function h(D,R){let N=i[D.id];N===void 0&&(_(D),N=f(D),i[D.id]=N,D.addEventListener("dispose",b));const W=R.program;n.updateUBOMapping(D,W);const F=e.render.frame;s[D.id]!==F&&(g(D),s[D.id]=F)}function f(D){const R=m();D.__bindingPointIndex=R;const N=r.createBuffer(),W=D.__size,F=D.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,W,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,R,N),N}function m(){for(let D=0;D<l;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(D){const R=i[D.id],N=D.uniforms,W=D.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let F=0,B=N.length;F<B;F++){const de=Array.isArray(N[F])?N[F]:[N[F]];for(let A=0,P=de.length;A<P;A++){const K=de[A];if(y(K,F,A,W)===!0){const ce=K.__offset,Te=Array.isArray(K.value)?K.value:[K.value];let O=0;for(let te=0;te<Te.length;te++){const re=Te[te],fe=w(re);typeof re=="number"||typeof re=="boolean"?(K.__data[0]=re,r.bufferSubData(r.UNIFORM_BUFFER,ce+O,K.__data)):re.isMatrix3?(K.__data[0]=re.elements[0],K.__data[1]=re.elements[1],K.__data[2]=re.elements[2],K.__data[3]=0,K.__data[4]=re.elements[3],K.__data[5]=re.elements[4],K.__data[6]=re.elements[5],K.__data[7]=0,K.__data[8]=re.elements[6],K.__data[9]=re.elements[7],K.__data[10]=re.elements[8],K.__data[11]=0):(re.toArray(K.__data,O),O+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ce,K.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function y(D,R,N,W){const F=D.value,B=R+"_"+N;if(W[B]===void 0)return typeof F=="number"||typeof F=="boolean"?W[B]=F:W[B]=F.clone(),!0;{const de=W[B];if(typeof F=="number"||typeof F=="boolean"){if(de!==F)return W[B]=F,!0}else if(de.equals(F)===!1)return de.copy(F),!0}return!1}function _(D){const R=D.uniforms;let N=0;const W=16;for(let B=0,de=R.length;B<de;B++){const A=Array.isArray(R[B])?R[B]:[R[B]];for(let P=0,K=A.length;P<K;P++){const ce=A[P],Te=Array.isArray(ce.value)?ce.value:[ce.value];for(let O=0,te=Te.length;O<te;O++){const re=Te[O],fe=w(re),le=N%W;le!==0&&W-le<fe.boundary&&(N+=W-le),ce.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=N,N+=fe.storage}}}const F=N%W;return F>0&&(N+=W-F),D.__size=N,D.__cache={},this}function w(D){const R={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(R.boundary=4,R.storage=4):D.isVector2?(R.boundary=8,R.storage=8):D.isVector3||D.isColor?(R.boundary=16,R.storage=12):D.isVector4?(R.boundary=16,R.storage=16):D.isMatrix3?(R.boundary=48,R.storage=48):D.isMatrix4?(R.boundary=64,R.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),R}function b(D){const R=D.target;R.removeEventListener("dispose",b);const N=a.indexOf(R.__bindingPointIndex);a.splice(N,1),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function M(){for(const D in i)r.deleteBuffer(i[D]);a=[],i={},s={}}return{bind:u,update:h,dispose:M}}class Yl{constructor(e={}){const{canvas:t=Xp(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1}=e;this.isWebGLRenderer=!0;let g;n!==null?g=n.getContextAttributes().alpha:g=a;const y=new Uint32Array(4),_=new Int32Array(4);let w=null,b=null;const M=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this._useLegacyLights=!1,this.toneMapping=Bi,this.toneMappingExposure=1;const R=this;let N=!1,W=0,F=0,B=null,de=-1,A=null;const P=new Mt,K=new Mt;let ce=null;const Te=new lt(0);let O=0,te=t.width,re=t.height,fe=1,le=null,oe=null;const ue=new Mt(0,0,te,re),we=new Mt(0,0,te,re);let ie=!1;const q=new Xl;let me=!1,Ce=!1,We=null;const Oe=new ct,et=new mt,Be=new k,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return B===null?fe:1}let $=n;function Ct(U,j){for(let ee=0;ee<U.length;ee++){const ae=U[ee],se=t.getContext(ae,j);if(se!==null)return se}return null}try{const U={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),$===null){const j=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0&&j.shift(),$=Ct(j,U),$===null)throw Ct(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let $e,tt,Fe,xt,Ge,I,C,Z,ge,be,Se,Ue,Ie,S,d,v,T,G,X,ne,he,_e,xe,De;function nt(){$e=new rv($),tt=new J_($,$e,e),$e.init(tt),_e=new H0($,$e,tt),Fe=new V0($,$e,tt),xt=new av($),Ge=new A0,I=new G0($,$e,Fe,Ge,tt,_e,xt),C=new ev(R),Z=new iv(R),ge=new mm($,tt),xe=new K_($,$e,ge,tt),be=new sv($,ge,xt,xe),Se=new hv($,be,ge,xt),X=new uv($,tt,I),v=new Q_(Ge),Ue=new T0(R,C,Z,$e,tt,xe,v),Ie=new q0(R,Ge),S=new C0,d=new N0($e,tt),G=new $_(R,C,Z,Fe,Se,g,u),T=new k0(R,Se,tt),De=new Y0($,xt,tt,Fe),ne=new Z_($,$e,xt,tt),he=new ov($,$e,xt,tt),xt.programs=Ue.programs,R.capabilities=tt,R.extensions=$e,R.properties=Ge,R.renderLists=S,R.shadowMap=T,R.state=Fe,R.info=xt}nt();const Ke=new j0(R,$);this.xr=Ke,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const U=$e.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=$e.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(U){U!==void 0&&(fe=U,this.setSize(te,re,!1))},this.getSize=function(U){return U.set(te,re)},this.setSize=function(U,j,ee=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=U,re=j,t.width=Math.floor(U*fe),t.height=Math.floor(j*fe),ee===!0&&(t.style.width=U+"px",t.style.height=j+"px"),this.setViewport(0,0,U,j)},this.getDrawingBufferSize=function(U){return U.set(te*fe,re*fe).floor()},this.setDrawingBufferSize=function(U,j,ee){te=U,re=j,fe=ee,t.width=Math.floor(U*ee),t.height=Math.floor(j*ee),this.setViewport(0,0,U,j)},this.getCurrentViewport=function(U){return U.copy(P)},this.getViewport=function(U){return U.copy(ue)},this.setViewport=function(U,j,ee,ae){U.isVector4?ue.set(U.x,U.y,U.z,U.w):ue.set(U,j,ee,ae),Fe.viewport(P.copy(ue).multiplyScalar(fe).floor())},this.getScissor=function(U){return U.copy(we)},this.setScissor=function(U,j,ee,ae){U.isVector4?we.set(U.x,U.y,U.z,U.w):we.set(U,j,ee,ae),Fe.scissor(K.copy(we).multiplyScalar(fe).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(U){Fe.setScissorTest(ie=U)},this.setOpaqueSort=function(U){le=U},this.setTransparentSort=function(U){oe=U},this.getClearColor=function(U){return U.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(U=!0,j=!0,ee=!0){let ae=0;if(U){let se=!1;if(B!==null){const Ne=B.texture.format;se=Ne===ud||Ne===cd||Ne===ld}if(se){const Ne=B.texture.type,Ye=Ne===zi||Ne===Ni||Ne===Vl||Ne===tr||Ne===od||Ne===ad,Qe=G.getClearColor(),it=G.getClearAlpha(),rt=Qe.r,st=Qe.g,at=Qe.b;Ye?(y[0]=rt,y[1]=st,y[2]=at,y[3]=it,$.clearBufferuiv($.COLOR,0,y)):(_[0]=rt,_[1]=st,_[2]=at,_[3]=it,$.clearBufferiv($.COLOR,0,_))}else ae|=$.COLOR_BUFFER_BIT}j&&(ae|=$.DEPTH_BUFFER_BIT),ee&&(ae|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),S.dispose(),d.dispose(),Ge.dispose(),C.dispose(),Z.dispose(),Se.dispose(),xe.dispose(),De.dispose(),Ue.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",bt),Ke.removeEventListener("sessionend",je),We&&(We.dispose(),We=null),At.stop()};function ve(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const U=xt.autoReset,j=T.enabled,ee=T.autoUpdate,ae=T.needsUpdate,se=T.type;nt(),xt.autoReset=U,T.enabled=j,T.autoUpdate=ee,T.needsUpdate=ae,T.type=se}function Pe(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Re(U){const j=U.target;j.removeEventListener("dispose",Re),He(j)}function He(U){Ee(U),Ge.remove(U)}function Ee(U){const j=Ge.get(U).programs;j!==void 0&&(j.forEach(function(ee){Ue.releaseProgram(ee)}),U.isShaderMaterial&&Ue.releaseShaderCache(U))}this.renderBufferDirect=function(U,j,ee,ae,se,Ne){j===null&&(j=Xe);const Ye=se.isMesh&&se.matrixWorld.determinant()<0,Qe=lr(U,j,ee,ae,se);Fe.setMaterial(ae,Ye);let it=ee.index,rt=1;if(ae.wireframe===!0){if(it=be.getWireframeAttribute(ee),it===void 0)return;rt=2}const st=ee.drawRange,at=ee.attributes.position;let Ot=st.start*rt,Yt=(st.start+st.count)*rt;Ne!==null&&(Ot=Math.max(Ot,Ne.start*rt),Yt=Math.min(Yt,(Ne.start+Ne.count)*rt)),it!==null?(Ot=Math.max(Ot,0),Yt=Math.min(Yt,it.count)):at!=null&&(Ot=Math.max(Ot,0),Yt=Math.min(Yt,at.count));const Vt=Yt-Ot;if(Vt<0||Vt===1/0)return;xe.setup(se,ae,Qe,ee,it);let Ln,wt=ne;if(it!==null&&(Ln=ge.get(it),wt=he,wt.setIndex(Ln)),se.isMesh)ae.wireframe===!0?(Fe.setLineWidth(ae.wireframeLinewidth*Ze()),wt.setMode($.LINES)):wt.setMode($.TRIANGLES);else if(se.isLine){let ut=ae.linewidth;ut===void 0&&(ut=1),Fe.setLineWidth(ut*Ze()),se.isLineSegments?wt.setMode($.LINES):se.isLineLoop?wt.setMode($.LINE_LOOP):wt.setMode($.LINE_STRIP)}else se.isPoints?wt.setMode($.POINTS):se.isSprite&&wt.setMode($.TRIANGLES);if(se.isBatchedMesh)wt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)wt.renderInstances(Ot,Vt,se.count);else if(ee.isInstancedBufferGeometry){const ut=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Vn=Math.min(ee.instanceCount,ut);wt.renderInstances(Ot,Vt,Vn)}else wt.render(Ot,Vt)};function _t(U,j,ee){U.transparent===!0&&U.side===Jn&&U.forceSinglePass===!1?(U.side=yn,U.needsUpdate=!0,Pn(U,j,ee),U.side=Ei,U.needsUpdate=!0,Pn(U,j,ee),U.side=Jn):Pn(U,j,ee)}this.compile=function(U,j,ee=null){ee===null&&(ee=U),b=d.get(ee),b.init(),D.push(b),ee.traverseVisible(function(se){se.isLight&&se.layers.test(j.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),U!==ee&&U.traverseVisible(function(se){se.isLight&&se.layers.test(j.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(R._useLegacyLights);const ae=new Set;return U.traverse(function(se){const Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){const Qe=Ne[Ye];_t(Qe,ee,se),ae.add(Qe)}else _t(Ne,ee,se),ae.add(Ne)}),D.pop(),b=null,ae},this.compileAsync=function(U,j,ee=null){const ae=this.compile(U,j,ee);return new Promise(se=>{function Ne(){if(ae.forEach(function(Ye){Ge.get(Ye).currentProgram.isReady()&&ae.delete(Ye)}),ae.size===0){se(U);return}setTimeout(Ne,10)}$e.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let pt=null;function Et(U){pt&&pt(U)}function bt(){At.stop()}function je(){At.start()}const At=new Rd;At.setAnimationLoop(Et),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(U){pt=U,Ke.setAnimationLoop(U),U===null?At.stop():At.start()},Ke.addEventListener("sessionstart",bt),Ke.addEventListener("sessionend",je),this.render=function(U,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(j),j=Ke.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,j,B),b=d.get(U,D.length),b.init(),D.push(b),Oe.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q.setFromProjectionMatrix(Oe),Ce=this.localClippingEnabled,me=v.init(this.clippingPlanes,Ce),w=S.get(U,M.length),w.init(),M.push(w),xn(U,j,0,R.sortObjects),w.finish(),R.sortObjects===!0&&w.sort(le,oe),this.info.render.frame++,me===!0&&v.beginShadows();const ee=b.state.shadowsArray;if(T.render(ee,U,j),me===!0&&v.endShadows(),this.info.autoReset===!0&&this.info.reset(),G.render(w,U),b.setupLights(R._useLegacyLights),j.isArrayCamera){const ae=j.cameras;for(let se=0,Ne=ae.length;se<Ne;se++){const Ye=ae[se];ke(w,U,Ye,Ye.viewport)}}else ke(w,U,j);B!==null&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B)),U.isScene===!0&&U.onAfterRender(R,U,j),xe.resetDefaultState(),de=-1,A=null,D.pop(),D.length>0?b=D[D.length-1]:b=null,M.pop(),M.length>0?w=M[M.length-1]:w=null};function xn(U,j,ee,ae){if(U.visible===!1)return;if(U.layers.test(j.layers)){if(U.isGroup)ee=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(j);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||q.intersectsSprite(U)){ae&&Be.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Oe);const Ye=Se.update(U),Qe=U.material;Qe.visible&&w.push(U,Ye,Qe,ee,Be.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||q.intersectsObject(U))){const Ye=Se.update(U),Qe=U.material;if(ae&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Be.copy(U.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Be.copy(Ye.boundingSphere.center)),Be.applyMatrix4(U.matrixWorld).applyMatrix4(Oe)),Array.isArray(Qe)){const it=Ye.groups;for(let rt=0,st=it.length;rt<st;rt++){const at=it[rt],Ot=Qe[at.materialIndex];Ot&&Ot.visible&&w.push(U,Ye,Ot,ee,Be.z,at)}}else Qe.visible&&w.push(U,Ye,Qe,ee,Be.z,null)}}const Ne=U.children;for(let Ye=0,Qe=Ne.length;Ye<Qe;Ye++)xn(Ne[Ye],j,ee,ae)}function ke(U,j,ee,ae){const se=U.opaque,Ne=U.transmissive,Ye=U.transparent;b.setupLightsView(ee),me===!0&&v.setGlobalState(R.clippingPlanes,ee),Ne.length>0&&ts(se,Ne,j,ee),ae&&Fe.viewport(P.copy(ae)),se.length>0&&ar(se,j,ee),Ne.length>0&&ar(Ne,j,ee),Ye.length>0&&ar(Ye,j,ee),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function ts(U,j,ee,ae){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;const Ne=tt.isWebGL2;We===null&&(We=new sr(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")?Rs:zi,minFilter:rr,samples:Ne?4:0})),R.getDrawingBufferSize(et),Ne?We.setSize(et.x,et.y):We.setSize(jo(et.x),jo(et.y));const Ye=R.getRenderTarget();R.setRenderTarget(We),R.getClearColor(Te),O=R.getClearAlpha(),O<1&&R.setClearColor(16777215,.5),R.clear();const Qe=R.toneMapping;R.toneMapping=Bi,ar(U,ee,ae),I.updateMultisampleRenderTarget(We),I.updateRenderTargetMipmap(We);let it=!1;for(let rt=0,st=j.length;rt<st;rt++){const at=j[rt],Ot=at.object,Yt=at.geometry,Vt=at.material,Ln=at.group;if(Vt.side===Jn&&Ot.layers.test(ae.layers)){const wt=Vt.side;Vt.side=yn,Vt.needsUpdate=!0,Ds(Ot,ee,ae,Yt,Vt,Ln),Vt.side=wt,Vt.needsUpdate=!0,it=!0}}it===!0&&(I.updateMultisampleRenderTarget(We),I.updateRenderTargetMipmap(We)),R.setRenderTarget(Ye),R.setClearColor(Te,O),R.toneMapping=Qe}function ar(U,j,ee){const ae=j.isScene===!0?j.overrideMaterial:null;for(let se=0,Ne=U.length;se<Ne;se++){const Ye=U[se],Qe=Ye.object,it=Ye.geometry,rt=ae===null?Ye.material:ae,st=Ye.group;Qe.layers.test(ee.layers)&&Ds(Qe,j,ee,it,rt,st)}}function Ds(U,j,ee,ae,se,Ne){U.onBeforeRender(R,j,ee,ae,se,Ne),U.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),se.onBeforeRender(R,j,ee,ae,U,Ne),se.transparent===!0&&se.side===Jn&&se.forceSinglePass===!1?(se.side=yn,se.needsUpdate=!0,R.renderBufferDirect(ee,j,ae,se,U,Ne),se.side=Ei,se.needsUpdate=!0,R.renderBufferDirect(ee,j,ae,se,U,Ne),se.side=Jn):R.renderBufferDirect(ee,j,ae,se,U,Ne),U.onAfterRender(R,j,ee,ae,se,Ne)}function Pn(U,j,ee){j.isScene!==!0&&(j=Xe);const ae=Ge.get(U),se=b.state.lights,Ne=b.state.shadowsArray,Ye=se.state.version,Qe=Ue.getParameters(U,se.state,Ne,j,ee),it=Ue.getProgramCacheKey(Qe);let rt=ae.programs;ae.environment=U.isMeshStandardMaterial?j.environment:null,ae.fog=j.fog,ae.envMap=(U.isMeshStandardMaterial?Z:C).get(U.envMap||ae.environment),rt===void 0&&(U.addEventListener("dispose",Re),rt=new Map,ae.programs=rt);let st=rt.get(it);if(st!==void 0){if(ae.currentProgram===st&&ae.lightsStateVersion===Ye)return is(U,Qe),st}else Qe.uniforms=Ue.getUniforms(U),U.onBuild(ee,Qe,R),U.onBeforeCompile(Qe,R),st=Ue.acquireProgram(Qe,it),rt.set(it,st),ae.uniforms=Qe.uniforms;const at=ae.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(at.clippingPlanes=v.uniform),is(U,Qe),ae.needsLights=Ns(U),ae.lightsStateVersion=Ye,ae.needsLights&&(at.ambientLightColor.value=se.state.ambient,at.lightProbe.value=se.state.probe,at.directionalLights.value=se.state.directional,at.directionalLightShadows.value=se.state.directionalShadow,at.spotLights.value=se.state.spot,at.spotLightShadows.value=se.state.spotShadow,at.rectAreaLights.value=se.state.rectArea,at.ltc_1.value=se.state.rectAreaLTC1,at.ltc_2.value=se.state.rectAreaLTC2,at.pointLights.value=se.state.point,at.pointLightShadows.value=se.state.pointShadow,at.hemisphereLights.value=se.state.hemi,at.directionalShadowMap.value=se.state.directionalShadowMap,at.directionalShadowMatrix.value=se.state.directionalShadowMatrix,at.spotShadowMap.value=se.state.spotShadowMap,at.spotLightMatrix.value=se.state.spotLightMatrix,at.spotLightMap.value=se.state.spotLightMap,at.pointShadowMap.value=se.state.pointShadowMap,at.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.currentProgram=st,ae.uniformsList=null,st}function ns(U){if(U.uniformsList===null){const j=U.currentProgram.getUniforms();U.uniformsList=Fo.seqWithValue(j.seq,U.uniforms)}return U.uniformsList}function is(U,j){const ee=Ge.get(U);ee.outputColorSpace=j.outputColorSpace,ee.batching=j.batching,ee.instancing=j.instancing,ee.instancingColor=j.instancingColor,ee.skinning=j.skinning,ee.morphTargets=j.morphTargets,ee.morphNormals=j.morphNormals,ee.morphColors=j.morphColors,ee.morphTargetsCount=j.morphTargetsCount,ee.numClippingPlanes=j.numClippingPlanes,ee.numIntersection=j.numClipIntersection,ee.vertexAlphas=j.vertexAlphas,ee.vertexTangents=j.vertexTangents,ee.toneMapping=j.toneMapping}function lr(U,j,ee,ae,se){j.isScene!==!0&&(j=Xe),I.resetTextureUnits();const Ne=j.fog,Ye=ae.isMeshStandardMaterial?j.environment:null,Qe=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Qt,it=(ae.isMeshStandardMaterial?Z:C).get(ae.envMap||Ye),rt=ae.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,st=!!ee.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),at=!!ee.morphAttributes.position,Ot=!!ee.morphAttributes.normal,Yt=!!ee.morphAttributes.color;let Vt=Bi;ae.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Vt=R.toneMapping);const Ln=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,wt=Ln!==void 0?Ln.length:0,ut=Ge.get(ae),Vn=b.state.lights;if(me===!0&&(Ce===!0||U!==A)){const dn=U===A&&ae.id===de;v.setState(ae,U,dn)}let Lt=!1;ae.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Vn.state.version||ut.outputColorSpace!==Qe||se.isBatchedMesh&&ut.batching===!1||!se.isBatchedMesh&&ut.batching===!0||se.isInstancedMesh&&ut.instancing===!1||!se.isInstancedMesh&&ut.instancing===!0||se.isSkinnedMesh&&ut.skinning===!1||!se.isSkinnedMesh&&ut.skinning===!0||se.isInstancedMesh&&ut.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ut.instancingColor===!1&&se.instanceColor!==null||ut.envMap!==it||ae.fog===!0&&ut.fog!==Ne||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==v.numPlanes||ut.numIntersection!==v.numIntersection)||ut.vertexAlphas!==rt||ut.vertexTangents!==st||ut.morphTargets!==at||ut.morphNormals!==Ot||ut.morphColors!==Yt||ut.toneMapping!==Vt||tt.isWebGL2===!0&&ut.morphTargetsCount!==wt)&&(Lt=!0):(Lt=!0,ut.__version=ae.version);let Mn=ut.currentProgram;Lt===!0&&(Mn=Pn(ae,j,se));let ri=!1,si=!1,bn=!1;const Ve=Mn.getUniforms(),$t=ut.uniforms;if(Fe.useProgram(Mn.program)&&(ri=!0,si=!0,bn=!0),ae.id!==de&&(de=ae.id,si=!0),ri||A!==U){Ve.setValue($,"projectionMatrix",U.projectionMatrix),Ve.setValue($,"viewMatrix",U.matrixWorldInverse);const dn=Ve.map.cameraPosition;dn!==void 0&&dn.setValue($,Be.setFromMatrixPosition(U.matrixWorld)),tt.logarithmicDepthBuffer&&Ve.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ve.setValue($,"isOrthographic",U.isOrthographicCamera===!0),A!==U&&(A=U,si=!0,bn=!0)}if(se.isSkinnedMesh){Ve.setOptional($,se,"bindMatrix"),Ve.setOptional($,se,"bindMatrixInverse");const dn=se.skeleton;dn&&(tt.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Ve.setValue($,"boneTexture",dn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(Ve.setOptional($,se,"batchingTexture"),Ve.setValue($,"batchingTexture",se._matricesTexture,I));const Sn=ee.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0&&tt.isWebGL2===!0)&&X.update(se,ee,Mn),(si||ut.receiveShadow!==se.receiveShadow)&&(ut.receiveShadow=se.receiveShadow,Ve.setValue($,"receiveShadow",se.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&($t.envMap.value=it,$t.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),si&&(Ve.setValue($,"toneMappingExposure",R.toneMappingExposure),ut.needsLights&&Us($t,bn),Ne&&ae.fog===!0&&Ie.refreshFogUniforms($t,Ne),Ie.refreshMaterialUniforms($t,ae,fe,re,We),Fo.upload($,ns(ut),$t,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Fo.upload($,ns(ut),$t,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ve.setValue($,"center",se.center),Ve.setValue($,"modelViewMatrix",se.modelViewMatrix),Ve.setValue($,"normalMatrix",se.normalMatrix),Ve.setValue($,"modelMatrix",se.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const dn=ae.uniformsGroups;for(let cr=0,Fs=dn.length;cr<Fs;cr++)if(tt.isWebGL2){const Ut=dn[cr];De.update(Ut,Mn),De.bind(Ut,Mn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Mn}function Us(U,j){U.ambientLightColor.needsUpdate=j,U.lightProbe.needsUpdate=j,U.directionalLights.needsUpdate=j,U.directionalLightShadows.needsUpdate=j,U.pointLights.needsUpdate=j,U.pointLightShadows.needsUpdate=j,U.spotLights.needsUpdate=j,U.spotLightShadows.needsUpdate=j,U.rectAreaLights.needsUpdate=j,U.hemisphereLights.needsUpdate=j}function Ns(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(U,j,ee){Ge.get(U.texture).__webglTexture=j,Ge.get(U.depthTexture).__webglTexture=ee;const ae=Ge.get(U);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=ee===void 0,ae.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,j){const ee=Ge.get(U);ee.__webglFramebuffer=j,ee.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(U,j=0,ee=0){B=U,W=j,F=ee;let ae=!0,se=null,Ne=!1,Ye=!1;if(U){const it=Ge.get(U);it.__useDefaultFramebuffer!==void 0?(Fe.bindFramebuffer($.FRAMEBUFFER,null),ae=!1):it.__webglFramebuffer===void 0?I.setupRenderTarget(U):it.__hasExternalTextures&&I.rebindTextures(U,Ge.get(U.texture).__webglTexture,Ge.get(U.depthTexture).__webglTexture);const rt=U.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ye=!0);const st=Ge.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(st[j])?se=st[j][ee]:se=st[j],Ne=!0):tt.isWebGL2&&U.samples>0&&I.useMultisampledRTT(U)===!1?se=Ge.get(U).__webglMultisampledFramebuffer:Array.isArray(st)?se=st[ee]:se=st,P.copy(U.viewport),K.copy(U.scissor),ce=U.scissorTest}else P.copy(ue).multiplyScalar(fe).floor(),K.copy(we).multiplyScalar(fe).floor(),ce=ie;if(Fe.bindFramebuffer($.FRAMEBUFFER,se)&&tt.drawBuffers&&ae&&Fe.drawBuffers(U,se),Fe.viewport(P),Fe.scissor(K),Fe.setScissorTest(ce),Ne){const it=Ge.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+j,it.__webglTexture,ee)}else if(Ye){const it=Ge.get(U.texture),rt=j||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,it.__webglTexture,ee||0,rt)}de=-1},this.readRenderTargetPixels=function(U,j,ee,ae,se,Ne,Ye){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=Ge.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ye!==void 0&&(Qe=Qe[Ye]),Qe){Fe.bindFramebuffer($.FRAMEBUFFER,Qe);try{const it=U.texture,rt=it.format,st=it.type;if(rt!==Nn&&_e.convert(rt)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const at=st===Rs&&($e.has("EXT_color_buffer_half_float")||tt.isWebGL2&&$e.has("EXT_color_buffer_float"));if(st!==zi&&_e.convert(st)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&!(st===xi&&(tt.isWebGL2||$e.has("OES_texture_float")||$e.has("WEBGL_color_buffer_float")))&&!at){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=U.width-ae&&ee>=0&&ee<=U.height-se&&$.readPixels(j,ee,ae,se,_e.convert(rt),_e.convert(st),Ne)}finally{const it=B!==null?Ge.get(B).__webglFramebuffer:null;Fe.bindFramebuffer($.FRAMEBUFFER,it)}}},this.copyFramebufferToTexture=function(U,j,ee=0){const ae=Math.pow(2,-ee),se=Math.floor(j.image.width*ae),Ne=Math.floor(j.image.height*ae);I.setTexture2D(j,0),$.copyTexSubImage2D($.TEXTURE_2D,ee,0,0,U.x,U.y,se,Ne),Fe.unbindTexture()},this.copyTextureToTexture=function(U,j,ee,ae=0){const se=j.image.width,Ne=j.image.height,Ye=_e.convert(ee.format),Qe=_e.convert(ee.type);I.setTexture2D(ee,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ee.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ee.unpackAlignment),j.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ae,U.x,U.y,se,Ne,Ye,Qe,j.image.data):j.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ae,U.x,U.y,j.mipmaps[0].width,j.mipmaps[0].height,Ye,j.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,ae,U.x,U.y,Ye,Qe,j.image),ae===0&&ee.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),Fe.unbindTexture()},this.copyTextureToTexture3D=function(U,j,ee,ae,se=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ne=U.max.x-U.min.x+1,Ye=U.max.y-U.min.y+1,Qe=U.max.z-U.min.z+1,it=_e.convert(ae.format),rt=_e.convert(ae.type);let st;if(ae.isData3DTexture)I.setTexture3D(ae,0),st=$.TEXTURE_3D;else if(ae.isDataArrayTexture||ae.isCompressedArrayTexture)I.setTexture2DArray(ae,0),st=$.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ae.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ae.unpackAlignment);const at=$.getParameter($.UNPACK_ROW_LENGTH),Ot=$.getParameter($.UNPACK_IMAGE_HEIGHT),Yt=$.getParameter($.UNPACK_SKIP_PIXELS),Vt=$.getParameter($.UNPACK_SKIP_ROWS),Ln=$.getParameter($.UNPACK_SKIP_IMAGES),wt=ee.isCompressedTexture?ee.mipmaps[se]:ee.image;$.pixelStorei($.UNPACK_ROW_LENGTH,wt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,U.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,U.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,U.min.z),ee.isDataTexture||ee.isData3DTexture?$.texSubImage3D(st,se,j.x,j.y,j.z,Ne,Ye,Qe,it,rt,wt.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D(st,se,j.x,j.y,j.z,Ne,Ye,Qe,it,wt.data)):$.texSubImage3D(st,se,j.x,j.y,j.z,Ne,Ye,Qe,it,rt,wt),$.pixelStorei($.UNPACK_ROW_LENGTH,at),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ot),$.pixelStorei($.UNPACK_SKIP_PIXELS,Yt),$.pixelStorei($.UNPACK_SKIP_ROWS,Vt),$.pixelStorei($.UNPACK_SKIP_IMAGES,Ln),se===0&&ae.generateMipmaps&&$.generateMipmap(st),Fe.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?I.setTextureCube(U,0):U.isData3DTexture?I.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?I.setTexture2DArray(U,0):I.setTexture2D(U,0),Fe.unbindTexture()},this.resetState=function(){W=0,F=0,B=null,Fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Gl?"display-p3":"srgb",t.unpackColorSpace=St.workingColorSpace===Yo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Bt?ki:fd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ki?Bt:Qt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class $0 extends Yl{}$0.prototype.isWebGL1Renderer=!0;class K0 extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Nd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new k;class bi{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const oh=new k,ah=new Mt,lh=new Mt,Z0=new k,ch=new ct,So=new k,Ka=new kn,uh=new ct,Za=new $o;class J0 extends mn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingBox.expandByPoint(So)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,So),this.boundingSphere.expandByPoint(So)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(i),e.ray.intersectsSphere(Ka)!==!1&&(uh.copy(i).invert(),Za.copy(e.ray).applyMatrix4(uh),!(this.boundingBox!==null&&Za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Za)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===up?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ah.fromBufferAttribute(i.attributes.skinIndex,e),lh.fromBufferAttribute(i.attributes.skinWeight,e),oh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=lh.getComponent(s);if(a!==0){const l=ah.getComponent(s);ch.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Z0.copy(oh).applyMatrix4(ch),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Fd extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Q0 extends on{constructor(e=null,t=1,n=1,i,s,a,l,u,h=Jt,f=Jt,m,g){super(null,a,l,u,h,f,i,s,m,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hh=new ct,ey=new ct;class $l{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const l=e[s]?e[s].matrixWorld:ey;hh.multiplyMatrices(l,t[s]),hh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Q0(t,e,e,Nn,xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Fd),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const l=n[i];e.boneInverses.push(l.toArray())}return e}}class Al extends hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Cr=new ct,dh=new ct,Eo=[],fh=new zn,ty=new ct,vs=new mn,ys=new kn;class Od extends mn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Al(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ty)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),fh.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(fh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),ys.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Cr),dh.multiplyMatrices(n,Cr),vs.matrixWorld=dh,vs.raycast(e,Eo);for(let a=0,l=Eo.length;a<l;a++){const u=Eo[a];u.instanceId=s,u.object=this,t.push(u)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Bd extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ph=new k,mh=new k,gh=new ct,Ja=new $o,wo=new kn;class Kl extends zt{constructor(e=new Cn,t=new Bd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ph.fromBufferAttribute(t,i-1),mh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ph.distanceTo(mh);e.setAttribute("lineDistance",new On(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=s,e.ray.intersectsSphere(wo)===!1)return;gh.copy(i).invert(),Ja.copy(e.ray).applyMatrix4(gh);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=new k,f=new k,m=new k,g=new k,y=this.isLineSegments?2:1,_=n.index,b=n.attributes.position;if(_!==null){const M=Math.max(0,a.start),D=Math.min(_.count,a.start+a.count);for(let R=M,N=D-1;R<N;R+=y){const W=_.getX(R),F=_.getX(R+1);if(h.fromBufferAttribute(b,W),f.fromBufferAttribute(b,F),Ja.distanceSqToSegment(h,f,g,m)>u)continue;g.applyMatrix4(this.matrixWorld);const de=e.ray.origin.distanceTo(g);de<e.near||de>e.far||t.push({distance:de,point:m.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}else{const M=Math.max(0,a.start),D=Math.min(b.count,a.start+a.count);for(let R=M,N=D-1;R<N;R+=y){if(h.fromBufferAttribute(b,R),f.fromBufferAttribute(b,R+1),Ja.distanceSqToSegment(h,f,g,m)>u)continue;g.applyMatrix4(this.matrixWorld);const F=e.ray.origin.distanceTo(g);F<e.near||F>e.far||t.push({distance:F,point:m.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}const _h=new k,vh=new k;class ny extends Kl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)_h.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_h.distanceTo(vh);e.setAttribute("lineDistance",new On(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iy extends Kl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zd extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const yh=new ct,Rl=new $o,To=new kn,Ao=new k;class ry extends zt{constructor(e=new Cn,t=new zd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=s,e.ray.intersectsSphere(To)===!1)return;yh.copy(i).invert(),Rl.copy(e.ray).applyMatrix4(yh);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=n.index,m=n.attributes.position;if(h!==null){const g=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let _=g,w=y;_<w;_++){const b=h.getX(_);Ao.fromBufferAttribute(m,b),xh(Ao,b,u,i,e,t,this)}}else{const g=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let _=g,w=y;_<w;_++)Ao.fromBufferAttribute(m,_),xh(Ao,_,u,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function xh(r,e,t,n,i,s,a){const l=Rl.distanceSqToPoint(r);if(l<t){const u=new k;Rl.closestPointToPoint(r,u),u.applyMatrix4(n);const h=i.ray.origin.distanceTo(u);if(h<i.near||h>i.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,object:a})}}class sy{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let l=0,u=s-1,h;for(;l<=u;)if(i=Math.floor(l+(u-l)/2),h=n[i]-a,h<0)l=i+1;else if(h>0)u=i-1;else{u=i;break}if(i=u,n[i]===a)return i/(s-1);const f=n[i],g=n[i+1]-f,y=(a-f)/g;return(i+y)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),l=this.getPoint(s),u=t||(a.isVector2?new mt:new k);return u.copy(l).sub(a).normalize(),u}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,i=[],s=[],a=[],l=new k,u=new ct;for(let y=0;y<=e;y++){const _=y/e;i[y]=this.getTangentAt(_,new k)}s[0]=new k,a[0]=new k;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),m=Math.abs(i[0].y),g=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),g<=h&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),a[0].crossVectors(i[0],s[0]);for(let y=1;y<=e;y++){if(s[y]=s[y-1].clone(),a[y]=a[y-1].clone(),l.crossVectors(i[y-1],i[y]),l.length()>Number.EPSILON){l.normalize();const _=Math.acos(Xt(i[y-1].dot(i[y]),-1,1));s[y].applyMatrix4(u.makeRotationAxis(l,_))}a[y].crossVectors(i[y],s[y])}if(t===!0){let y=Math.acos(Xt(s[0].dot(s[e]),-1,1));y/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(y=-y);for(let _=1;_<=e;_++)s[_].applyMatrix4(u.makeRotationAxis(i[_],y*_)),a[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Zl(){let r=0,e=0,t=0,n=0;function i(s,a,l,u){r=s,e=l,t=-3*s+3*a-2*l-u,n=2*s-2*a+l+u}return{initCatmullRom:function(s,a,l,u,h){i(a,l,h*(l-s),h*(u-a))},initNonuniformCatmullRom:function(s,a,l,u,h,f,m){let g=(a-s)/h-(l-s)/(h+f)+(l-a)/f,y=(l-a)/f-(u-a)/(f+m)+(u-l)/m;g*=f,y*=f,i(a,l,g,y)},calc:function(s){const a=s*s,l=a*s;return r+e*s+t*a+n*l}}}const Ro=new k,Qa=new Zl,el=new Zl,tl=new Zl;class oy extends sy{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let l=Math.floor(a),u=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:u===0&&l===s-1&&(l=s-2,u=1);let h,f;this.closed||l>0?h=i[(l-1)%s]:(Ro.subVectors(i[0],i[1]).add(i[0]),h=Ro);const m=i[l%s],g=i[(l+1)%s];if(this.closed||l+2<s?f=i[(l+2)%s]:(Ro.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(m),y),w=Math.pow(m.distanceToSquared(g),y),b=Math.pow(g.distanceToSquared(f),y);w<1e-4&&(w=1),_<1e-4&&(_=w),b<1e-4&&(b=w),Qa.initNonuniformCatmullRom(h.x,m.x,g.x,f.x,_,w,b),el.initNonuniformCatmullRom(h.y,m.y,g.y,f.y,_,w,b),tl.initNonuniformCatmullRom(h.z,m.z,g.z,f.z,_,w,b)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(h.x,m.x,g.x,f.x,this.tension),el.initCatmullRom(h.y,m.y,g.y,f.y,this.tension),tl.initCatmullRom(h.z,m.z,g.z,f.z,this.tension));return n.set(Qa.calc(u),el.calc(u),tl.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class ay extends Cn{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new k,s=new k;if(e.index!==null){const a=e.attributes.position,l=e.index;let u=e.groups;u.length===0&&(u=[{start:0,count:l.count,materialIndex:0}]);for(let h=0,f=u.length;h<f;++h){const m=u[h],g=m.start,y=m.count;for(let _=g,w=g+y;_<w;_+=3)for(let b=0;b<3;b++){const M=l.getX(_+b),D=l.getX(_+(b+1)%3);i.fromBufferAttribute(a,M),s.fromBufferAttribute(a,D),Mh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{const a=e.attributes.position;for(let l=0,u=a.count/3;l<u;l++)for(let h=0;h<3;h++){const f=3*l+h,m=3*l+(h+1)%3;i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),Mh(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new On(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Mh(r,e,t){const n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}class wi extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ti extends wi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Co(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ly(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function cy(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const l=t[s]*e;for(let u=0;u!==e;++u)i[a++]=r[l+u]}return i}function kd(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class Is{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){const l=t[1];e<l&&(n=2,s=l);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){const l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class uy extends Is{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,l=i[s],u=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case _u:s=e,l=2*t-n;break;case vu:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case _u:a=e,u=2*n-t;break;case vu:a=1,u=n+i[1]-i[0];break;default:a=e-1,u=t}const h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,y=this._weightNext,_=(n-t)/(i-t),w=_*_,b=w*_,M=-g*b+2*g*w-g*_,D=(1+g)*b+(-1.5-2*g)*w+(-.5+g)*_+1,R=(-1-y)*b+(1.5+y)*w+.5*_,N=y*b-y*w;for(let W=0;W!==l;++W)s[W]=M*a[f+W]+D*a[h+W]+R*a[u+W]+N*a[m+W];return s}}class hy extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,f=(n-t)/(i-t),m=1-f;for(let g=0;g!==l;++g)s[g]=a[h+g]*m+a[u+g]*f;return s}}class dy extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cs:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){const u=n[l];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(i!==void 0&&ly(i))for(let l=0,u=i.length;l!==u;++l){const h=i[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ta,s=e.length-1;let a=1;for(let l=1;l<s;++l){let u=!1;const h=e[l],f=e[l+1];if(h!==f&&(l!==1||h!==e[0]))if(i)u=!0;else{const m=l*n,g=m-n,y=m+n;for(let _=0;_!==n;++_){const w=t[m+_];if(w!==t[g+_]||w!==t[y+_]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];const m=l*n,g=a*n;for(let y=0;y!==n;++y)t[g+y]=t[m+y]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Gr;class Zr extends ii{}Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Cs;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Vd extends ii{}Vd.prototype.ValueTypeName="color";class Xr extends ii{}Xr.prototype.ValueTypeName="number";class fy extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(i-t);let h=e*l;for(let f=h+l;h!==f;h+=4)Bn.slerpFlat(s,0,a,h-l,a,h,u);return s}}class or extends ii{InterpolantFactoryMethodLinear(e){return new fy(this.times,this.values,this.getValueSize(),e)}}or.prototype.ValueTypeName="quaternion";or.prototype.DefaultInterpolation=Gr;or.prototype.InterpolantFactoryMethodSmooth=void 0;class Jr extends ii{}Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Cs;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class jr extends ii{}jr.prototype.ValueTypeName="vector";class py{constructor(e,t=-1,n,i=yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(gy(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(ii.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let l=0;l<s;l++){let u=[],h=[];u.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);const f=cy(u);u=bh(u,1,f),h=bh(h,1,f),!i&&u[0]===0&&(u.push(s),h.push(h[0])),a.push(new Xr(".morphTargetInfluences["+t[l].name+"]",u,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,u=e.length;l<u;l++){const h=e[l],f=h.name.match(s);if(f&&f.length>1){const m=f[1];let g=i[m];g||(i[m]=g=[]),g.push(h)}}const a=[];for(const l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(m,g,y,_,w){if(y.length!==0){const b=[],M=[];kd(y,b,M,_),b.length!==0&&w.push(new m(g,b,M))}},i=[],s=e.name||"default",a=e.fps||30,l=e.blendMode;let u=e.length||-1;const h=e.hierarchy||[];for(let m=0;m<h.length;m++){const g=h[m].keys;if(!(!g||g.length===0))if(g[0].morphTargets){const y={};let _;for(_=0;_<g.length;_++)if(g[_].morphTargets)for(let w=0;w<g[_].morphTargets.length;w++)y[g[_].morphTargets[w]]=-1;for(const w in y){const b=[],M=[];for(let D=0;D!==g[_].morphTargets.length;++D){const R=g[_];b.push(R.time),M.push(R.morphTarget===w?1:0)}i.push(new Xr(".morphTargetInfluence["+w+"]",b,M))}u=y.length*a}else{const y=".bones["+t[m].name+"]";n(jr,y+".position",g,"pos",i),n(or,y+".quaternion",g,"rot",i),n(jr,y+".scale",g,"scl",i)}}return i.length===0?null:new this(s,u,i,l)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function my(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xr;case"vector":case"vector2":case"vector3":case"vector4":return jr;case"color":return Vd;case"quaternion":return or;case"bool":case"boolean":return Zr;case"string":return Jr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function gy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=my(r.type);if(r.times===void 0){const t=[],n=[];kd(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Fi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class _y{constructor(e,t,n){const i=this;let s=!1,a=0,l=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){l++,s===!1&&i.onStart!==void 0&&i.onStart(f,a,l),s=!0},this.itemEnd=function(f){a++,i.onProgress!==void 0&&i.onProgress(f,a,l),a===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){const m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,g=h.length;m<g;m+=2){const y=h[m],_=h[m+1];if(y.global&&(y.lastIndex=0),y.test(f))return _}return null}}}const vy=new _y;class Qr{constructor(e){this.manager=e!==void 0?e:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class yy extends Error{constructor(e,t){super(e),this.response=t}}class Gd extends Qr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Fi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,u=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const f=gi[e],m=h.body.getReader(),g=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),y=g?parseInt(g):0,_=y!==0;let w=0;const b=new ReadableStream({start(M){D();function D(){m.read().then(({done:R,value:N})=>{if(R)M.close();else{w+=N.byteLength;const W=new ProgressEvent("progress",{lengthComputable:_,loaded:w,total:y});for(let F=0,B=f.length;F<B;F++){const de=f[F];de.onProgress&&de.onProgress(W)}M.enqueue(N),D()}})}}});return new Response(b)}else throw new yy(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,l));case"json":return h.json();default:if(l===void 0)return h.text();{const m=/charset="?([^;"\s]*)"?/i.exec(l),g=m&&m[1]?m[1].toLowerCase():void 0,y=new TextDecoder(g);return h.arrayBuffer().then(_=>y.decode(_))}}}).then(h=>{Fi.add(e,h);const f=gi[e];delete gi[e];for(let m=0,g=f.length;m<g;m++){const y=f[m];y.onLoad&&y.onLoad(h)}}).catch(h=>{const f=gi[e];if(f===void 0)throw this.manager.itemError(e),h;delete gi[e];for(let m=0,g=f.length;m<g;m++){const y=f[m];y.onError&&y.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class xy extends Qr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Fi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const l=Ps("img");function u(){f(),Fi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(m){f(),i&&i(m),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){l.removeEventListener("load",u,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class Jl extends Qr{constructor(e){super(e)}load(e,t,n,i){const s=new on,a=new xy(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Jo extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const nl=new ct,Sh=new k,Eh=new k;class Ql{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class My extends Ql{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class by extends Jo{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new My}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const wh=new ct,xs=new k,il=new k;class Sy extends Ql{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),il.copy(n.position),il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(il),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh)}}class Ey extends Jo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wy extends Ql{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hd extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new wy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ty extends Jo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ts{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ay extends Cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Ry extends Qr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Fi.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{i&&i(h)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;const u=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return Fi.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){i&&i(h),Fi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Fi.add(e,u),s.manager.itemStart(e)}}const ec="\\[\\]\\.:\\/",Cy=new RegExp("["+ec+"]","g"),tc="[^"+ec+"]",Py="[^"+ec.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",tc),Iy=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),Uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),Ny=new RegExp("^"+Ly+Iy+Dy+Uy+"$"),Fy=["material","materials","bones","map"];class Oy{constructor(e,t,n){const i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){const t=Ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Fy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const l=s[a];if(l.name===t||l.uuid===t)return l;const u=n(l.children);if(u)return u}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[i];if(a===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=Oy;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Cl extends Nd{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Th=new k,Po=new k;class By{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Th.subVectors(e,this.start),Po.subVectors(this.end,this.start);const n=Po.dot(Po);let s=Po.dot(Th)/n;return t&&(s=Xt(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function zy(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},l=r[0].morphTargetsRelative,u=new Cn;let h=0;for(let f=0;f<r.length;++f){const m=r[f];let g=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const y in m.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;s[y]===void 0&&(s[y]=[]),s[y].push(m.attributes[y]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const y in m.morphAttributes){if(!i.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[y]===void 0&&(a[y]=[]),a[y].push(m.morphAttributes[y])}if(e){let y;if(t)y=m.index.count;else if(m.attributes.position!==void 0)y=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,y,f),h+=y}}if(t){let f=0;const m=[];for(let g=0;g<r.length;++g){const y=r[g].index;for(let _=0;_<y.count;++_)m.push(y.getX(_)+f);f+=r[g].attributes.position.count}u.setIndex(m)}for(const f in s){const m=Ah(s[f]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;u.setAttribute(f,m)}for(const f in a){const m=a[f][0].length;if(m===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[f]=[];for(let g=0;g<m;++g){const y=[];for(let w=0;w<a[f].length;++w)y.push(a[f][w][g]);const _=Ah(y);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;u.morphAttributes[f].push(_)}}return u}function Ah(r){let e,t,n,i=-1,s=0;for(let h=0;h<r.length;++h){const f=r[h];if(f.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.array.length}const a=new e(s);let l=0;for(let h=0;h<r.length;++h)a.set(r[h].array,l),l+=r[h].array.length;const u=new hn(a,t,n);return i!==void 0&&(u.gpuType=i),u}function Rh(r,e){if(e===xp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===bl||e===dd){let t=r.getIndex();if(t===null){const a=[],l=r.getAttribute("position");if(l!==void 0){for(let u=0;u<l.count;u++)a.push(u);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===bl)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class es extends Qr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wy(t)}),this.register(function(t){return new Qy(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new Yy(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new Jy(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new ix(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=Ts.extractUrlBase(e);a=Ts.resolveURL(h,this.path)}else a=Ts.extractUrlBase(e);this.manager.itemStart(e);const l=function(h){i?i(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new Gd(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,a,function(f){t(f),s.manager.itemEnd(e)},l)}catch(f){l(f)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},l={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===Wd){try{a[gt.KHR_BINARY_GLTF]=new rx(e)}catch(m){i&&i(m);return}s=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new _x(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const m=this.pluginCallbacks[f](h);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[m.name]=m,a[m.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const m=s.extensionsUsed[f],g=s.extensionsRequired||[];switch(m){case gt.KHR_MATERIALS_UNLIT:a[m]=new Gy;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[m]=new sx(s,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[m]=new ox;break;case gt.KHR_MESH_QUANTIZATION:a[m]=new ax;break;default:g.indexOf(m)>=0&&l[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}h.setExtensions(a),h.setPlugins(l),h.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ky(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Vy{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let h;const f=new lt(16777215);u.color!==void 0&&f.setRGB(u.color[0],u.color[1],u.color[2],Qt);const m=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new Hd(f),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Ey(f),h.distance=m;break;case"spot":h=new by(f),h.distance=m,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),h.decay=2,Di(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),i=Promise.resolve(h),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(u){return n._getNodeRef(t.cache,l,u)})}}class Gy{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return ti}extendParams(e,t,n){const i=[];e.color=new lt(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(i)}}class Hy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class Wy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(l,l)}return Promise.all(s)}}class Xy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class jy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new lt(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],Qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class qy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class Yy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const l=a.attenuationColor||[1,1,1];return t.attenuationColor=new lt().setRGB(l[0],l[1],l[2],Qt),Promise.all(s)}}class $y{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Ky{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const l=a.specularColorFactor||[1,1,1];return t.specularColor=new lt().setRGB(l[0],l[1],l[2],Qt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(s)}}class Zy{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class Jy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ti}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Qy{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class ex{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],l=i.images[a.source];let u=n.textureLoader;if(l.uri){const h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,a.source,u);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class tx{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],l=i.images[a.source];let u=n.textureLoader;if(l.uri){const h=n.options.manager.getHandler(l.uri);h!==null&&(u=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,a.source,u);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class nx{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const u=i.byteOffset||0,h=i.byteLength||0,f=i.count,m=i.byteStride,g=new Uint8Array(l,u,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,m,g,i.mode,i.filter).then(function(y){return y.buffer}):a.ready.then(function(){const y=new ArrayBuffer(f*m);return a.decodeGltfBuffer(new Uint8Array(y),f,m,g,i.mode,i.filter),y})})}else return null}}class ix{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const h of i.primitives)if(h.mode!==Dn.TRIANGLES&&h.mode!==Dn.TRIANGLE_STRIP&&h.mode!==Dn.TRIANGLE_FAN&&h.mode!==void 0)return null;const a=n.extensions[this.name].attributes,l=[],u={};for(const h in a)l.push(this.parser.getDependency("accessor",a[h]).then(f=>(u[h]=f,u[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{const f=h.pop(),m=f.isGroup?f.children:[f],g=h[0].count,y=[];for(const _ of m){const w=new ct,b=new k,M=new Bn,D=new k(1,1,1),R=new Od(_.geometry,_.material,g);for(let N=0;N<g;N++)u.TRANSLATION&&b.fromBufferAttribute(u.TRANSLATION,N),u.ROTATION&&M.fromBufferAttribute(u.ROTATION,N),u.SCALE&&D.fromBufferAttribute(u.SCALE,N),R.setMatrixAt(N,w.compose(b,M,D));for(const N in u)if(N==="_COLOR_0"){const W=u[N];R.instanceColor=new Al(W.array,W.itemSize,W.normalized)}else N!=="TRANSLATION"&&N!=="ROTATION"&&N!=="SCALE"&&_.geometry.setAttribute(N,u[N]);zt.prototype.copy.call(R,_),this.parser.assignFinalMaterial(R),y.push(R)}return f.isGroup?(f.clear(),f.add(...y),f):y[0]}))}}const Wd="glTF",Ms=12,Ch={JSON:1313821514,BIN:5130562};class rx{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ms),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ms,s=new DataView(e,Ms);let a=0;for(;a<i;){const l=s.getUint32(a,!0);a+=4;const u=s.getUint32(a,!0);if(a+=4,u===Ch.JSON){const h=new Uint8Array(e,Ms+a,l);this.content=n.decode(h)}else if(u===Ch.BIN){const h=Ms+a;this.body=e.slice(h,h+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},u={},h={};for(const f in a){const m=Pl[f]||f.toLowerCase();l[m]=a[f]}for(const f in e.attributes){const m=Pl[f]||f.toLowerCase();if(a[f]!==void 0){const g=n.accessors[e.attributes[f]],y=Nr[g.componentType];h[m]=y.name,u[m]=g.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(m,g){i.decodeDracoFile(f,function(y){for(const _ in y.attributes){const w=y.attributes[_],b=u[_];b!==void 0&&(w.normalized=b)}m(y)},l,h,Qt,g)})})}}class ox{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ax{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class Xd extends Is{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=l*2,h=l*3,f=i-t,m=(n-t)/f,g=m*m,y=g*m,_=e*h,w=_-h,b=-2*y+3*g,M=y-g,D=1-b,R=M-g+m;for(let N=0;N!==l;N++){const W=a[w+N+l],F=a[w+N+u]*f,B=a[_+N+l],de=a[_+N]*f;s[N]=D*W+R*F+b*B+M*de}return s}}const lx=new Bn;class cx extends Xd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return lx.fromArray(s).normalize().toArray(s),s}}const Dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ph={9728:Jt,9729:_n,9984:Ml,9985:rd,9986:No,9987:rr},Lh={33071:Un,33648:Vo,10497:kr},rl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ux={CUBICSPLINE:void 0,LINEAR:Gr,STEP:Cs},sl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),r.DefaultMaterial}function Ki(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Di(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dx(r,e,t){let n=!1,i=!1,s=!1;for(let h=0,f=e.length;h<f;h++){const m=e[h];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(i=!0),m.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],l=[],u=[];for(let h=0,f=e.length;h<f;h++){const m=e[h];if(n){const g=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):r.attributes.position;a.push(g)}if(i){const g=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):r.attributes.normal;l.push(g)}if(s){const g=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):r.attributes.color;u.push(g)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],m=h[1],g=h[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=m),s&&(r.morphAttributes.color=g),r.morphTargetsRelative=!0,r})}function fx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function px(r){let e;const t=r.extensions&&r.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ol(t.attributes):e=r.indices+":"+ol(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ol(r.targets[n]);return e}function ol(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Ll(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const gx=new ct;class _x{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ky,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Jl(this.options.manager):this.textureLoader=new Ry(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ki(s,l,i),Di(l,i),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(l)})).then(function(){e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let l=0,u=a.length;l<u;l++)e[a[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,l)=>{const u=this.associations.get(a);u!=null&&this.associations.set(l,u);for(const[h,f]of a.children.entries())s(f,l.children[h])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ts.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=rl[i.type],l=Nr[i.componentType],u=i.normalized===!0,h=new l(i.count*a);return Promise.resolve(new hn(h,a,u))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const l=a[0],u=rl[i.type],h=Nr[i.componentType],f=h.BYTES_PER_ELEMENT,m=f*u,g=i.byteOffset||0,y=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let w,b;if(y&&y!==m){const M=Math.floor(g/y),D="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+M+":"+i.count;let R=t.cache.get(D);R||(w=new h(l,M*y,i.count*y/f),R=new Nd(w,y/f),t.cache.add(D,R)),b=new bi(R,u,g%y/f,_)}else l===null?w=new h(i.count*u):w=new h(l,g,i.count*u),b=new hn(w,u,_);if(i.sparse!==void 0){const M=rl.SCALAR,D=Nr[i.sparse.indices.componentType],R=i.sparse.indices.byteOffset||0,N=i.sparse.values.byteOffset||0,W=new D(a[1],R,i.sparse.count*M),F=new h(a[2],N,i.sparse.count*u);l!==null&&(b=new hn(b.array.slice(),b.itemSize,b.normalized));for(let B=0,de=W.length;B<de;B++){const A=W[B];if(b.setX(A,F[B*u]),u>=2&&b.setY(A,F[B*u+1]),u>=3&&b.setZ(A,F[B*u+2]),u>=4&&b.setW(A,F[B*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return b})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let l=this.textureLoader;if(a.uri){const u=n.manager.getHandler(a.uri);u!==null&&(l=u)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],l=s.images[t],u=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[u])return this.textureCache[u];const h=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=a.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);const g=(s.samplers||{})[a.sampler]||{};return f.magFilter=Ph[g.magFilter]||_n,f.minFilter=Ph[g.minFilter]||rr,f.wrapS=Lh[g.wrapS]||kr,f.wrapT=Lh[g.wrapT]||kr,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());const a=i.images[e],l=self.URL||self.webkitURL;let u=a.uri||"",h=!1;if(a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(m){h=!0;const g=new Blob([m],{type:a.mimeType});return u=l.createObjectURL(g),u});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(u).then(function(m){return new Promise(function(g,y){let _=g;t.isImageBitmapLoader===!0&&(_=function(w){const b=new on(w);b.needsUpdate=!0,g(b)}),t.load(Ts.resolveURL(m,s.path),_,void 0,y)})}).then(function(m){return h===!0&&l.revokeObjectURL(u),m.userData.mimeType=a.mimeType||mx(a.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),m});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[gt.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const u=s.associations.get(a);a=s.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),s.associations.set(a,u)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+n.uuid;let u=this.cache.get(l);u||(u=new zd,ni.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(l,u)),n=u}else if(e.isLine){const l="LineBasicMaterial:"+n.uuid;let u=this.cache.get(l);u||(u=new Bd,ni.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(l,u)),n=u}if(i||s||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let u=this.cache.get(l);u||(u=n.clone(),s&&(u.vertexColors=!0),a&&(u.flatShading=!0),i&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(l,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return wi}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const l={},u=s.extensions||{},h=[];if(u[gt.KHR_MATERIALS_UNLIT]){const m=i[gt.KHR_MATERIALS_UNLIT];a=m.getMaterialType(),h.push(m.extendParams(l,s,t))}else{const m=s.pbrMetallicRoughness||{};if(l.color=new lt(1,1,1),l.opacity=1,Array.isArray(m.baseColorFactor)){const g=m.baseColorFactor;l.color.setRGB(g[0],g[1],g[2],Qt),l.opacity=g[3]}m.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",m.baseColorTexture,Bt)),l.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,l.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",m.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",m.metallicRoughnessTexture))),a=this._invokeOne(function(g){return g.getMaterialType&&g.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(g){return g.extendMaterialParams&&g.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Jn);const f=s.alphaMode||sl.OPAQUE;if(f===sl.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===sl.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ti&&(h.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new mt(1,1),s.normalTexture.scale!==void 0)){const m=s.normalTexture.scale;l.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&a!==ti&&(h.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ti){const m=s.emissiveFactor;l.emissive=new lt().setRGB(m[0],m[1],m[2],Qt)}return s.emissiveTexture!==void 0&&a!==ti&&h.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(h).then(function(){const m=new a(l);return s.name&&(m.name=s.name),Di(m,s),t.associations.set(m,{materials:e}),s.extensions&&Ki(i,m,s),m})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(u){return Ih(u,l,t)})}const a=[];for(let l=0,u=e.length;l<u;l++){const h=e[l],f=px(h),m=i[f];if(m)a.push(m.promise);else{let g;h.extensions&&h.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?g=s(h):g=Ih(new Cn,h,t),i[f]={primitive:h,promise:g},a.push(g)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,l=[];for(let u=0,h=a.length;u<h;u++){const f=a[u].material===void 0?hx(this.cache):this.getDependency("material",a[u].material);l.push(f)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(u){const h=u.slice(0,u.length-1),f=u[u.length-1],m=[];for(let y=0,_=f.length;y<_;y++){const w=f[y],b=a[y];let M;const D=h[y];if(b.mode===Dn.TRIANGLES||b.mode===Dn.TRIANGLE_STRIP||b.mode===Dn.TRIANGLE_FAN||b.mode===void 0)M=s.isSkinnedMesh===!0?new J0(w,D):new mn(w,D),M.isSkinnedMesh===!0&&M.normalizeSkinWeights(),b.mode===Dn.TRIANGLE_STRIP?M.geometry=Rh(M.geometry,dd):b.mode===Dn.TRIANGLE_FAN&&(M.geometry=Rh(M.geometry,bl));else if(b.mode===Dn.LINES)M=new ny(w,D);else if(b.mode===Dn.LINE_STRIP)M=new Kl(w,D);else if(b.mode===Dn.LINE_LOOP)M=new iy(w,D);else if(b.mode===Dn.POINTS)M=new ry(w,D);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(M.geometry.morphAttributes).length>0&&fx(M,s),M.name=t.createUniqueName(s.name||"mesh_"+e),Di(M,s),b.extensions&&Ki(i,M,b),t.assignFinalMaterial(M),m.push(M)}for(let y=0,_=m.length;y<_;y++)t.associations.set(m[y],{meshes:e,primitives:y});if(m.length===1)return s.extensions&&Ki(i,m[0],s),m[0];const g=new sn;s.extensions&&Ki(i,g,s),t.associations.set(g,{meshes:e});for(let y=0,_=m.length;y<_;y++)g.add(m[y]);return g})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(gd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new jl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,l=[],u=[];for(let h=0,f=a.length;h<f;h++){const m=a[h];if(m){l.push(m);const g=new ct;s!==null&&g.fromArray(s.array,h*16),u.push(g)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new $l(l,u)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],l=[],u=[],h=[],f=[];for(let m=0,g=i.channels.length;m<g;m++){const y=i.channels[m],_=i.samplers[y.sampler],w=y.target,b=w.node,M=i.parameters!==void 0?i.parameters[_.input]:_.input,D=i.parameters!==void 0?i.parameters[_.output]:_.output;w.node!==void 0&&(a.push(this.getDependency("node",b)),l.push(this.getDependency("accessor",M)),u.push(this.getDependency("accessor",D)),h.push(_),f.push(w))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(u),Promise.all(h),Promise.all(f)]).then(function(m){const g=m[0],y=m[1],_=m[2],w=m[3],b=m[4],M=[];for(let D=0,R=g.length;D<R;D++){const N=g[D],W=y[D],F=_[D],B=w[D],de=b[D];if(N===void 0)continue;N.updateMatrix&&N.updateMatrix();const A=n._createAnimationTracks(N,W,F,B,de);if(A)for(let P=0;P<A.length;P++)M.push(A[P])}return new py(s,void 0,M)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let u=0,h=i.weights.length;u<h;u++)l.morphTargetInfluences[u]=i.weights[u]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],l=i.children||[];for(let h=0,f=l.length;h<f;h++)a.push(n.getDependency("node",l[h]));const u=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),u]).then(function(h){const f=h[0],m=h[1],g=h[2];g!==null&&f.traverse(function(y){y.isSkinnedMesh&&y.bind(g,gx)});for(let y=0,_=m.length;y<_;y++)f.add(m[y]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",l=[],u=i._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&l.push(u),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(h){return i._getNodeRef(i.cameraCache,s.camera,h)})),i._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let f;if(s.isBone===!0?f=new Fd:h.length>1?f=new sn:h.length===1?f=h[0]:f=new zt,f!==h[0])for(let m=0,g=h.length;m<g;m++)f.add(h[m]);if(s.name&&(f.userData.name=s.name,f.name=a),Di(f,s),s.extensions&&Ki(n,f,s),s.matrix!==void 0){const m=new ct;m.fromArray(s.matrix),f.applyMatrix4(m)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);return i.associations.has(f)||i.associations.set(f,{}),i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new sn;n.name&&(s.name=i.createUniqueName(n.name)),Di(s,n),n.extensions&&Ki(t,s,n);const a=n.nodes||[],l=[];for(let u=0,h=a.length;u<h;u++)l.push(i.getDependency("node",a[u]));return Promise.all(l).then(function(u){for(let f=0,m=u.length;f<m;f++)s.add(u[f]);const h=f=>{const m=new Map;for(const[g,y]of i.associations)(g instanceof ni||g instanceof on)&&m.set(g,y);return f.traverse(g=>{const y=i.associations.get(g);y!=null&&m.set(g,y)}),m};return i.associations=h(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],l=e.name?e.name:e.uuid,u=[];Ii[s.path]===Ii.weights?e.traverse(function(g){g.morphTargetInfluences&&u.push(g.name?g.name:g.uuid)}):u.push(l);let h;switch(Ii[s.path]){case Ii.weights:h=Xr;break;case Ii.rotation:h=or;break;case Ii.position:case Ii.scale:h=jr;break;default:n.itemSize===1?h=Xr:h=jr;break}const f=i.interpolation!==void 0?ux[i.interpolation]:Gr,m=this._getArrayFromAccessor(n);for(let g=0,y=u.length;g<y;g++){const _=new h(u[g]+"."+Ii[s.path],t.array,m,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ll(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof or?cx:Xd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function vx(r,e,t){const n=e.attributes,i=new zn;if(n.POSITION!==void 0){const l=t.json.accessors[n.POSITION],u=l.min,h=l.max;if(u!==void 0&&h!==void 0){if(i.set(new k(u[0],u[1],u[2]),new k(h[0],h[1],h[2])),l.normalized){const f=Ll(Nr[l.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new k,u=new k;for(let h=0,f=s.length;h<f;h++){const m=s[h];if(m.POSITION!==void 0){const g=t.json.accessors[m.POSITION],y=g.min,_=g.max;if(y!==void 0&&_!==void 0){if(u.setX(Math.max(Math.abs(y[0]),Math.abs(_[0]))),u.setY(Math.max(Math.abs(y[1]),Math.abs(_[1]))),u.setZ(Math.max(Math.abs(y[2]),Math.abs(_[2]))),g.normalized){const w=Ll(Nr[g.componentType]);u.multiplyScalar(w)}l.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;const a=new kn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ih(r,e,t){const n=e.attributes,i=[];function s(a,l){return t.getDependency("accessor",a).then(function(u){r.setAttribute(l,u)})}for(const a in n){const l=Pl[a]||a.toLowerCase();l in r.attributes||i.push(s(n[a],l))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(a)}return St.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Di(r,e),vx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?dx(r,e.targets,t):r})}const jd=new es,yx=new Jl,Il={Orange:12810328,Grey:14539214,"Grey 2":11907753,Mat:16777215},Lo={};function Dl(r){return Lo[r]||(Lo[r]=new wi({color:Il[r],metalness:.1,roughness:.5,flatShading:!0}),r==="Mat"&&(Lo[r]=new wi({color:Il[r],map:yx.load("assets/images/MiniMapTex.png"),flatShading:!0}))),Lo[r]}const xx=["assets/models/Block_01.glb","assets/models/Block_02.glb","assets/models/Block_03.glb","assets/models/Block_04.glb","assets/models/Block_05.glb","assets/models/Block_06.glb"];async function Mx(r){const e=new sn;r.add(e),jd.load("assets/models/CityBoarder.glb",w=>{const b=w.scene,M=b.clone(!0),D=b.clone(!0);M.traverse(R=>{R.isMesh&&(R.castShadow=!0,R.receiveShadow=!0,R.material=Dl(R.material.name))}),D.traverse(R=>{R.isMesh&&(R.material=Dl("Mat"),R.layers.set(3))}),D.position.set(450,-10,450),D.scale.set(100,1,100),M.position.set(450,0,450),M.scale.set(19.8,10,19.8),e.add(M),e.add(D)});const t=await al("assets/models/CityBlock.glb"),n=ll(t),i=await al("assets/models/minimap.glb"),s=ll(i),a=await Promise.all(xx.map(async w=>{const b=await al(w);return ll(b)})),l=Ir*Ir,u=new k(10,10,10),h=new Bn,f=new ct,m=cl(n,l,e),g=cl(s,l,e,!0),y=a.map(w=>cl(w,l,e));let _=0;for(let w=0;w<Ir;w++)for(let b=0;b<Ir;b++){const M=new k(w*100,0,b*100);f.compose(M,h,u),m.forEach(R=>{R.setMatrixAt(_,f)}),g.forEach(R=>{R.setMatrixAt(_,f)});const D=Math.floor(Math.random()*y.length);y[D].forEach(R=>{R.setMatrixAt(_,f)}),_++}[...m,...g,...y.flat()].forEach(w=>{w.count=_,w.instanceMatrix.needsUpdate=!0,w.castShadow=!0,w.receiveShadow=!0})}function al(r){return new Promise((e,t)=>{jd.load(r,n=>e(n.scene),void 0,t)})}function ll(r){const e={};return r.updateWorldMatrix(!0,!0),r.traverse(t=>{if(!t.isMesh)return;const n=t.material.name;if(!Il[n])return;const i=t.geometry.clone();i.applyMatrix4(t.matrixWorld),e[n]??=[],e[n].push(i)}),Object.entries(e).map(([t,n])=>({geometry:zy(n,!1),material:Dl(t)}))}function cl(r,e,t,n){return r.map(i=>{const s=new Od(i.geometry,i.material,e);return s.traverse(a=>{a.isMesh&&n&&a.layers.set(3)}),t.add(s),s})}class bx{constructor(e,t,n=!1,i=!1){this.position=e,this.drivable=t,this.active=n,this.placeable=i}}class Dh{constructor(e,t,n=null,i=null){this.x=e,this.y=t,this.parent=n,this.direction=i,this.g=0,this.h=0,this.f=0}}class Sx{constructor(e,t,n,i={}){this.grid=e,this.cellSize=t,this.obsSize=n,this.turnPenalty=i.turnPenalty||.5,this.reversePenalty=i.reversePenalty||3,this.forwardBonus=i.forwardBonus||.3}worldToGrid(e){const t=Math.floor((e.x+this.cellSize/2)/this.obsSize),n=Math.floor((e.z+this.cellSize/2)/this.obsSize);return{x:t,y:n}}gridToWorld(e,t){return{x:this.grid[e][t].position.x,y:0,z:this.grid[e][t].position.z}}isValid(e,t){return e>=0&&e<this.cellSize&&t>=0&&t<this.cellSize&&this.grid[e]&&this.grid[e][t]&&this.grid[e][t].placeable}calculateTurnCost(e,t){if(!e)return 0;e=ul(e),t=ul(t);let n=e.dx*t.dx+e.dy*t.dy;n=Math.max(-1,Math.min(1,n));const i=Math.acos(n),s=1,a=2,l=20;return i<Math.PI/6?i*s:i<Math.PI/2?i*a:i<Math.PI*5/6?i*a*1.5:i*l}heuristic(e,t,n,i){return Math.abs(e-n)+Math.abs(t-i)}getNeighbors(e,t){const n=[],i=[{dx:-1,dy:0,cost:1},{dx:1,dy:0,cost:1},{dx:0,dy:-1,cost:1},{dx:0,dy:1,cost:1},{dx:-1,dy:-1,cost:1.414},{dx:1,dy:-1,cost:1.414},{dx:-1,dy:1,cost:1.414},{dx:1,dy:1,cost:1.414}];for(const s of i){const a=e+s.dx,l=t+s.dy;if(this.isValid(a,l)){if(s.cost>1&&!(this.isValid(e+s.dx,t)&&this.isValid(e,t+s.dy)))continue;n.push({x:a,y:l,cost:s.cost})}}return n}findPath(e,t,n){const i=this.findStartPosition(e),s=this.worldToGrid(t);let a=null;if(n&&(n.x!==0||n.z!==0)){const m=Math.sqrt(n.x**2+n.z**2);a={dx:n.x/m,dy:n.z/m}}if(!this.isValid(i.x,i.y))return console.error("Start position is not drivable:",i),null;if(!this.isValid(s.x,s.y))return console.error("Goal position is not drivable:",s),null;const l=[],u=new Set,h=new Dh(i.x,i.y,null,a);h.h=this.heuristic(i.x,i.y,s.x,s.y),h.f=h.h,l.push(h);const f={};for(f[`${i.x},${i.y}`]=0;l.length>0;){l.sort((_,w)=>_.f-w.f);const m=l.shift();if(m.x===s.x&&m.y===s.y)return this.reconstructPath(m);const g=`${m.x},${m.y}`;u.add(g);const y=this.getNeighbors(m.x,m.y);for(const _ of y){const w=`${_.x},${_.y}`;if(u.has(w))continue;const b=ul({dx:_.x-m.x,dy:_.y-m.y}),M=this.calculateTurnCost(m.direction,b),D=m.g+_.cost+M;if(f[w]===void 0||D<f[w]){f[w]=D;const R=new Dh(_.x,_.y,m,b);R.g=D,R.h=this.heuristic(_.x,_.y,s.x,s.y),R.f=R.g+R.h;const N=l.findIndex(W=>W.x===_.x&&W.y===_.y);N!==-1&&l.splice(N,1),l.push(R)}}}return console.warn("No path found from",i,"to",s),null}reconstructPath(e){const t=[];let n=e;for(;n!==null;)t.unshift({gridX:n.x,gridZ:n.y,worldPos:this.gridToWorld(n.x,n.y)}),n=n.parent;return t}findStartPosition(e){const t=this.worldToGrid(e);let n=null,i=1/0;const s=this.cellSize;for(let a=0;a<=s;a++){for(let l=-a;l<=a;l++)for(let u=-a;u<=a;u++){if(Math.abs(l)!==a&&Math.abs(u)!==a)continue;const h=t.x+l,f=t.y+u;if(!this.isValid(h,f))continue;const m=this.grid[h][f].position,g=(m.x-e.x)**2+(m.z-e.z)**2;g<i&&(i=g,n={x:h,y:f})}if(n)break}return n}}function Ex(r){return new k(r.x,0,r.z)}function ul(r){const e=Math.sqrt(r.dx*r.dx+r.dy*r.dy);return e===0?{dx:0,dy:0}:{dx:r.dx/e,dy:r.dy/e}}class hl{constructor(e,t){this.sample=e,this.index=t}}class wx{constructor(e=10){this.blockSize=e}gridToBlock(e,t){return{x:Math.floor(e/this.blockSize),z:Math.floor(t/this.blockSize)}}getDirection(e,t,n,i){const s=n-e,a=i-t;return Math.abs(s)>Math.abs(a)?s>0?"east":"west":a>0?"south":"north"}getRelativeTurn(e,t){const n=["north","east","south","west"],i=n.indexOf(e),s=n.indexOf(t);if(i===-1||s===-1)return"straight";const a=(s-i+4)%4;return a===0?"straight":a===1?"right":a===3?"left":"straight"}getVehicleFacingDirection(e){let t=e%(Math.PI*2);t<0&&(t+=Math.PI*2);const n=t*180/Math.PI;return n>=315||n<45?"north":n>=45&&n<135?"east":n>=135&&n<225?"south":n>=225&&n<315?"west":"north"}samplePathAtBlocks(e,t){const n=[];n.push(new hl(e[t],t));let i=Math.ceil((t+1)/this.blockSize)*this.blockSize;for(;i<e.length;)n.push(new hl(e[i],i)),i+=this.blockSize;const s=e[e.length-1];return(n.length===0||n[n.length-1].gridX!==s.gridX||n[n.length-1].gridZ!==s.gridZ)&&n.push(new hl(s,e.length-1)),n}findCurrentWaypointIndex(e,t){let n=0,i=1/0;const s=Math.max(0,0);for(let a=s;a<e.length;a++){const l=e[a],u=l.worldPos.x-t.x,h=l.worldPos.z-t.z,f=Math.sqrt(u*u+h*h);f<i&&(i=f,n=a)}return n}generateDirections(e,t,n){if(!e||e.length<2)return[];const i=this.findCurrentWaypointIndex(e,t),s=this.samplePathAtBlocks(e,i),a=[],l=this.getVehicleFacingDirection(n);for(let u=0;u<s.length-1;u++){const h=s[u],f=s[u+1],m=this.getDirection(h.sample.gridX,h.sample.gridZ,f.sample.gridX,f.sample.gridZ);if(u===0){const g=this.getRelativeTurn(l,m);a.push({action:g,targetDirection:m,blocks:1,fromWaypoint:h,toWaypoint:f})}else{const g=a[a.length-1].targetDirection,y=this.getRelativeTurn(g,m);y==="straight"?(a[a.length-1].blocks++,a[a.length-1].toWaypoint=f):a.push({action:y,targetDirection:m,blocks:1,fromWaypoint:h,toWaypoint:f})}}return a}getBlocksUntil(e,t){const n=this.gridToBlock(Math.floor(e.x),Math.floor(e.z)),i=this.gridToBlock(t.gridX,t.gridZ);return Math.abs(n.x-i.x)+Math.abs(n.z-i.z)}getCurrentInstruction(e,t,n,i){if(!t||t.length===0)return null;let s=0,a=0;const l=this.getVehicleFacingDirection(-i);for(let y=0;y<t.length;y++){const _=t[y],w=this.getBlocksUntil(n,_.toWaypoint.sample);if(w<=_.blocks){a=y,s=_.blocks-w;break}}const u=t[a],h=l===u.targetDirection?u.blocks-s:0,f=t[a+1]||null;let m=l===u.targetDirection&&f?f.action:"",g=u.action;return(a===0||h<=1)&&(g=this.getRelativeTurn(l,u.targetDirection)),{current:{action:g,blocksRemaining:Math.max(1,h)},next:f?{action:m,targetDirection:f.targetDirection}:null,vehicleFacing:l,direction:t.relativeTurn}}formatInstruction(e){if(!e)return"No route";const{current:t,next:n}=e;let i="";t.action==="straight"?i=`Go straight for ${t.blocksRemaining} block${t.blocksRemaining>1?"s":""}`:t.blocksRemaining<=1?i=`Turn ${t.action} now`:i=`Turn ${t.action} in ${t.blocksRemaining} block${t.blocksRemaining>1?"s":""}`;let s="";return n?n.action==="straight"?s="Then continue straight":n.action===""?s="":s=`Then turn ${n.action}`:t.blocksRemaining<1?s="":s="Then you will arrive",{current:i,next:s,full:`${i}
${s}`,direction:t.action}}getNavigationText(e,t,n){const i=this.generateDirections(e,t,n),s=this.getCurrentInstruction(e,i,t,n);return this.formatInstruction(s)}}function Tx(r,e){for(let t=0;t<Rn;t++){r[t]=[];for(let n=0;n<Rn;n++){const i=t%10,s=n%10,a=i===0||i===1||i===2||i===8||i===9||s===0||s===1||s===2||s===8||s===9,l=i===0||s===0,u={x:t*Fr-Rn/2,y:0,z:n*Fr-Rn/2};r[t][n]=new bx(u,a,!1,l)}}for(let t=0;t<r.length;t++)for(let n=0;n<r[t].length;n++)r[t][n].placeable&&e.push(r[t][n])}class Ax{constructor(e,t,n){this.grid=e,this.cellSize=t,this.obsSize=n,this.blockSize=10,this.obstacleBlocks=this.buildObstacleCache()}worldToGrid(e,t){const n=Math.floor((e+this.cellSize/2)/this.obsSize),i=Math.floor((t+this.cellSize/2)/this.obsSize);return{x:n,z:i}}getBlockCoordinates(e,t){return{x:Math.floor(e/this.blockSize),z:Math.floor(t/this.blockSize)}}buildObstacleCache(){const e=new Map;for(let t=0;t<this.cellSize;t++)for(let n=0;n<this.cellSize;n++){const i=this.grid[t][n];if(i&&!i.drivable){const s=this.getBlockCoordinates(t,n),a=`${s.x},${s.z}`;e.has(a)||e.set(a,[]),e.get(a).push(i)}}return e}checkCollision(e,t){const n=this.worldToGrid(e.x,e.z),i=this.getBlockCoordinates(n.x,n.z),s=this.obsSize/2;for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){const u=`${i.x+a},${i.z+l}`,h=this.obstacleBlocks.get(u);if(h)for(const f of h){const m=f.position.x-s,g=f.position.x+s,y=f.position.z-s,_=f.position.z+s,w=Math.max(m,Math.min(e.x,g)),b=Math.max(y,Math.min(e.z,_)),M=e.x-w,D=e.z-b;if(M*M+D*D<t*t)return{collision:!0,block:f}}}return{collision:!1}}}const Rx=1200*2,Ul=600*2,Cx=document.getElementById("gameCanvas"),kt=new K0,Px=document.getElementById("miniMapCanvas"),Uh=new Ty(16770761,1.5),Wt=new Hd(16770761,3),Ui=new Yl({canvas:Cx,antialias:!0});Ui.setPixelRatio(window.devicePixelRatio);const Lx=new Yl({canvas:Px,antialias:!0}),yi=new un(30,Rx/Ul,.1,1e3),vi=new un(60,Ul/Ul,.1,1e3),Ix=new Jl,dl=Ix.load("assets/images/skybox-2.jpg");function Dx(){Ui.shadowMap.enabled=!As(),Ui.shadowMap.type=ed,Ui.physicallyCorrectLights=!As(),Ui.toneMapping=nd,Ui.outputEncoding=ki,kt.background=new lt(12810328),dl.colorSpace=Bt,dl.mapping=ko,Wt.layers.enableAll(),kt.background=dl,Uh.layers.enableAll(),kt.add(Uh),Wt.position.set(500,100,500),Wt.target.position.set(400,0,400),Wt.castShadow=!As(),Wt.shadow.bias=-.001,Wt.shadow.mapSize.width=2048,Wt.shadow.mapSize.height=2048;const r=200;Wt.shadow.camera.left=-r,Wt.shadow.camera.right=r,Wt.shadow.camera.top=r,Wt.shadow.camera.bottom=-r,Wt.shadow.camera.near=1,Wt.shadow.camera.far=500,Wt.shadow.camera.updateProjectionMatrix(),kt.add(Wt),kt.add(Wt.target),yi.layers.enable(1),kt.add(yi),vi.position.set(0,50,50),vi.lookAt(0,0,0),vi.layers.disableAll(),vi.layers.enable(1),vi.layers.enable(3),kt.add(vi)}const fl=new es;class Ux{constructor(e=null,t={}){this.grid=e,this.params={maxSpeed:t.maxSpeed||1,acceleration:t.acceleration||.005,deceleration:t.deceleration||.01,friction:t.friction||.005,maxSteering:t.maxSteering||.4,steeringSpeed:t.steeringSpeed||1,wheelbase:t.wheelbase||8,maxPowerLevel:t.maxPowerLevel||100},this.paramsInit=this.params,this.speed=0,this.velocity=0,this.steering=0,this.distance=0,this.rateOfChange=1,this.powerLevel=this.params.maxPowerLevel,this.canMove=!0,this.carBuild=!1,this.health=100,this.packageHealth=0,this.systems=[!1,!1,!1,!1],this.triggered=new Set,this.input={forward:!1,backward:!1,left:!1,right:!1},this.colors={White:15263976,Orange:12810328,Red:13902385,Grey2:11907753,Black:2760494,Blue:11976414},this.materialCache={},this.group=new sn,this.lookAt=new sn,this.group.add(this.lookAt),this.lookAt.position.set(0,0,-2),this._buildCar(),t.position&&this.group.position.copy(t.position),t.rotation!==void 0&&(this.group.rotation.y=t.rotation),e&&(this.collisionChecker=new Ax(e,Rn,Fr))}getMaterial(e){return this.materialCache[e]||(this.materialCache[e]=new wi({color:this.colors[e],metalness:.1,roughness:.5,flatShading:!0})),this.materialCache[e]}_buildCar(){fl.load("assets/models/Body.glb",e=>{const n=e.scene.clone(!0),i=new sn;i.add(n),n.rotation.y=Math.PI/-2,this.body=i,n.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.material.name==="Body"?s.material=this.getMaterial("White"):(s.material.name==="Tint"||s.material.name==="Glass")&&(s.material=this.getMaterial("Orange")))}),this.group.add(i)},void 0,e=>{console.error(e)}),fl.load("assets/models/Cab.glb",e=>{const n=e.scene.clone(!0),i=new sn;i.add(n),n.rotation.y=Math.PI/-2,this.cabin=i,n.traverse(s=>{s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.material.name==="Body"?s.material=this.getMaterial("Whtie"):(s.material.name==="Tint"||s.material.name==="Glass")&&(s.material=this.getMaterial("Orange")))}),this.group.add(i)},void 0,e=>{console.error(e)}),fl.load("assets/models/Wheel.glb",e=>{const t=e.scene;this.wheels={fl:t.clone(!0),fr:t.clone(!0),rl:t.clone(!0),rr:t.clone(!0)};const n=.15,i=.2,s=.1;this.wheels.fl.position.set(-n,s,-i-.05),this.wheels.fr.position.set(n,s,-i-.05),this.wheels.rl.position.set(-n,s,i),this.wheels.rr.position.set(n,s,i),Object.values(this.wheels).forEach(a=>{a.rotation.y=Math.PI/-2,a.castShadow=!0,a.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.material.name==="Black"?l.material=this.getMaterial("Black"):l.material.name==="Grey"&&(l.material=this.getMaterial("Blue")))}),this.group.add(a)}),this.wheels.rr.rotation.y=Math.PI/2},void 0,e=>{console.error(e)}),this.group.scale.set(20,20,20),this.carBuild=!0}update(e){const t=Math.min(e,.1);if(!(!this.carBuild||!this.body||!this.wheels)){if(this.input.forward&&this.powerLevel>0&&this.canMove?(this.velocity+=this.params.acceleration*t*60,this.velocity>this.params.maxSpeed&&(this.velocity=this.params.maxSpeed)):this.input.backward&&this.powerLevel>0&&this.canMove?(this.velocity-=this.params.deceleration*t*60,this.velocity<-this.params.maxSpeed*.5&&(this.velocity=-this.params.maxSpeed*.5)):this.velocity>0?(this.velocity-=this.params.friction*t*60,this.velocity<0&&(this.velocity=0)):this.velocity<0&&(this.velocity+=this.params.friction*t*60,this.velocity>0&&(this.velocity=0)),this.input.left?(this.steering+=this.params.steeringSpeed*t*this.rateOfChange,this.steering>this.params.maxSteering&&(this.steering=this.params.maxSteering),An.setNumber("turnSignals",1)):this.input.right?(this.steering-=this.params.steeringSpeed*t*this.rateOfChange,this.steering<-this.params.maxSteering&&(this.steering=-this.params.maxSteering),An.setNumber("turnSignals",2)):(Math.abs(this.steering)<.01?this.steering=0:this.steering*=.85,An.setNumber("turnSignals",0)),this.wheels.fl&&this.wheels.fr&&(this.wheels.fl.rotation.y=this.steering+Math.PI/-2,this.wheels.fr.rotation.y=this.steering+Math.PI/2),Math.abs(this.velocity)>.001){const n=this.velocity/this.params.wheelbase*Math.tan(this.steering)*t*60;this.group.rotation.y+=n;const i=new k(-Math.sin(this.group.rotation.y),0,-Math.cos(this.group.rotation.y)),s=this.velocity*t*60,a=this.group.position.clone().addScaledVector(i,s),u=this.collisionChecker.checkCollision(a,1.5);let h=!0;(a.x>960||a.x<-60||a.z>960||a.z<-60)&&(h=!1),(u.collision||h===!1)&&this.handleCollision(),this.group.position.addScaledVector(i,s),this.distance+=this.velocity*this.params.maxSpeed*1*t;const f=this.velocity*t*60*2;this.wheels.rl.rotation.x+=f,this.wheels.rr.rotation.x+=f;const m=-this.steering*this.velocity*.5,g=-this.steering*this.velocity*.5,y=this.velocity*.05,_=.05;this.body.rotation.z+=(m-this.body.rotation.z)*_,this.cabin.rotation.z+=(g-this.cabin.rotation.z)*_,this.cabin.rotation.x+=(y-this.cabin.rotation.x)*_}else this.body.rotation.x*=.1,this.body.rotation.z*=.1,this.cabin.rotation.x*=-.1,this.cabin.rotation.z*=-.1;this.speed=this.velocity,Wt.position.set(this.group.position.x+200,100,this.group.position.z+200),Wt.target.position.set(this.group.position.x,0,this.group.position.z),Wt.target.updateMatrixWorld()}}setInput(e){this.input={...this.input,...e}}getPosition(){return this.group.position.clone()}getLookAt(){const e=new k;return this.lookAt.getWorldPosition(e)}setPosition(e,t,n){this.group.position.set(e,t,n)}getRotation(){return this.group.rotation.y}getFullRotation(){return this.group.rotation}setRotation(e){this.group.rotation.y=e}getVelocity(){return this.velocity}getPowerLevel(){return this.powerLevel}setPowerLevel(e){this.powerLevel+=e,this.powerLevel>this.params.maxPowerLevel&&(this.powerLevel=this.params.maxPowerLevel)}getSteeringAngle(){return this.steering}updateParams(e){this.params={...this.params,...e}}resetVehicle(){this.powerLevel=this.params.maxPowerLevel,this.setRotation(0),this.health=100,this.velocity=0,this.triggered.clear(),this.updateParams({maxSpeed:this.paramsInit.maxSpeed,acceleration:this.paramsInit.acceleration,deceleration:this.paramsInit.deceleration,maxSteering:this.paramsInit.maxSteering});for(let e=0;e<this.systems.length;e++)this.systems[e]=!1,this.setGaugeCluster(e)}getMaxSpeed(){return this.params.maxSpeed}getMesh(){return this.group}handleCollision(e=null){if(!this.canMove)return;this.canMove&&setTimeout(()=>{this.canMove=!0},500),this.canMove=!1;const t=[75,50,25,0],n=Math.floor(Math.random()*25)+1;this.health-=n,this.packageHealth>0&&(this.packageHealth-=n),this.health<0&&(this.health=0),t.forEach((i,s)=>{if(!this.triggered.has(s)&&this.health<=i){this.triggered.add(s);const a=this.pickRandomFalseIndex();if(a!==null){switch(this.systems[a]=!0,a){case 0:const l=this.params.maxSpeed;this.updateParams({maxSpeed:l*.8});break;case 1:const u=this.params.acceleration;this.updateParams({acceleration:u/3});break;case 2:const h=this.params.deceleration;this.updateParams({deceleration:h/3});break;case 3:const f=this.params.maxSteering;this.updateParams({maxSteering:f/3});break}this.setGaugeCluster(a)}}}),this.velocity>0?this.velocity=-.5:this.velocity=.5}pickRandomFalseIndex(){const e=[];if(this.systems.forEach((n,i)=>{n||e.push(i)}),e.length===0)return null;const t=Math.floor(Math.random()*e.length);return e[t]}resetCanMove(){this.canMove=!0}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}setGaugeCluster(e){let t="";switch(e){case 0:t="checkEngine";break;case 1:t="acceleration";break;case 2:t="deceleration";break;case 3:t="steering";break}An.setBoolean(t,this.systems[e])}}const Nx=new es;let Nh=0,Fh=0;class Fx{constructor(e,t,n,i,s){this.pickup=this.spawnItem(e,"PackagePickup.glb"),this.dropOff=this.spawnItem(t,"Dropoff.glb"),kt.add(this.pickup),this.status=0,this.timeLimit=120,this.startTime=Date.now(),this.reward=100,this.setPath=n,this.setPath(this.getCurrentTarget().position),this.onPackagePickup=i,this.onComplete=s,this.elapsed=0,this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={}}getMaterial(e){return this.materialCache[e]||(this.materialCache[e]=new ti({color:this.colors[e],flatShading:!0})),this.materialCache[e]}spawnItem(e,t){let n=new sn;return Nx.load("assets/models/"+t,i=>{const s=i.scene,a=s.clone(!0),l=s.clone(!0);n.add(a),n.add(l),a.scale.set(10,10,10),l.scale.set(30,30,30),a.traverse(u=>{u.isMesh&&(u.material=this.getMaterial(u.material.name))}),l.traverse(u=>{u.isMesh&&(u.layers.set(3),u.material=this.getMaterial(u.material.name))})},void 0,i=>{console.error(i)}),n.position.set(e.x,0,e.z),n.layers.set(1),n}cleanUp(){kt.remove(this.pickup),kt.remove(this.dropOff)}getPickup(){return this.pickup}getDropOff(){return this.dropOff}getCurrentTarget(){return this.status===2?null:this.status===0?this.pickup:this.dropOff}update(e){const t=Date.now(),n=(t-Nh)/1e3;Nh=t,this.elapsed+=n;const i=this.getCurrentTarget().position;Math.sqrt(Math.pow(e.x-i.x,2)+Math.pow(e.z-i.z,2))<5&&this.setPickup();const a=Math.PI/4;if(Fh+=n*a,this.getCurrentTarget()){this.getCurrentTarget().rotation.set(0,Fh,0);const l=1.5,u=.2;this.getCurrentTarget().position.y=l*Math.sin(2*Math.PI*u*this.elapsed)}}setPickup(){this.status===0?(kt.remove(this.pickup),kt.add(this.dropOff),this.onPackagePickup()):kt.remove(this.dropOff),this.status++,this.status>=2?this.onComplete(this.reward):this.setPath(this.dropOff.position)}}const Ox=new wx(10),Bx=document.getElementById("objectiveText");function zx(r,e,t,n=null){kx(Math.abs(t.getVelocity()*t.getMaxSpeed()*50).toFixed(0)),An.setNumber("batteryPercentage",t.getPowerLevel().toFixed(0)),An.setNumber("odemeter",t.distance.toFixed(0));const i=e?Math.max(0,e.timeLimit-(Date.now()-e.startTime)/1e3):0,s=Math.floor(i/60),a=Math.floor(i%60),l=`${String(s).padStart(2,"0")}:${String(a).padStart(2,"0")}`;An.setString("timeRemaining",l),An.setNumber("vehicleStatus",t.health),An.setNumber("deliveryStatus",t.packageHealth),Bx.textContent=r.objective;const u=Ox.getNavigationText(n,t.getPosition(),t.getRotation());if(u.current!=null){An.setString("directions",u.current);let h=0;switch(u.direction){case"straight":h=1;break;case"left":h=3;break;case"right":h=2;break;default:h=0;break}An.setNumber("directionArrow",h)}}let pl=!1;function kx(r){pl||(An.setNumber("speed",r),pl=!0,setTimeout(()=>{pl=!1},100))}const Oh=new zn,Io=new k;class qd extends Ay{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new On(e,3)),this.setAttribute("uv",new On(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Cl(t,6,1);return this.setAttribute("instanceStart",new bi(n,3,0)),this.setAttribute("instanceEnd",new bi(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const n=new Cl(t,6,1);return this.setAttribute("instanceColorStart",new bi(n,3,0)),this.setAttribute("instanceColorEnd",new bi(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ay(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Oh.setFromBufferAttribute(t),this.boundingBox.union(Oh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Io.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Io)),Io.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Io));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}Le.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new mt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};vn.line={uniforms:Wl.merge([Le.common,Le.fog,Le.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class nc extends Gi{constructor(e){super({type:"LineMaterial",uniforms:Wl.clone(vn.line.uniforms),vertexShader:vn.line.vertexShader,fragmentShader:vn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}}const Bh=new k,zh=new k,en=new Mt,tn=new Mt,$n=new Mt,ml=new k,gl=new ct,nn=new By,kh=new k,Do=new zn,Uo=new kn,Kn=new Mt;let ei,ir;function Vh(r,e,t){return Kn.set(0,0,-e,1).applyMatrix4(r.projectionMatrix),Kn.multiplyScalar(1/Kn.w),Kn.x=ir/t.width,Kn.y=ir/t.height,Kn.applyMatrix4(r.projectionMatrixInverse),Kn.multiplyScalar(1/Kn.w),Math.abs(Math.max(Kn.x,Kn.y))}function Vx(r,e){const t=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let l=0,u=a;l<u;l++){nn.start.fromBufferAttribute(i,l),nn.end.fromBufferAttribute(s,l),nn.applyMatrix4(t);const h=new k,f=new k;ei.distanceSqToSegment(nn.start,nn.end,f,h),f.distanceTo(h)<ir*.5&&e.push({point:f,pointOnLine:h,distance:ei.origin.distanceTo(f),object:r,face:null,faceIndex:l,uv:null,uv1:null})}}function Gx(r,e,t){const n=e.projectionMatrix,s=r.material.resolution,a=r.matrixWorld,l=r.geometry,u=l.attributes.instanceStart,h=l.attributes.instanceEnd,f=Math.min(l.instanceCount,u.count),m=-e.near;ei.at(1,$n),$n.w=1,$n.applyMatrix4(e.matrixWorldInverse),$n.applyMatrix4(n),$n.multiplyScalar(1/$n.w),$n.x*=s.x/2,$n.y*=s.y/2,$n.z=0,ml.copy($n),gl.multiplyMatrices(e.matrixWorldInverse,a);for(let g=0,y=f;g<y;g++){if(en.fromBufferAttribute(u,g),tn.fromBufferAttribute(h,g),en.w=1,tn.w=1,en.applyMatrix4(gl),tn.applyMatrix4(gl),en.z>m&&tn.z>m)continue;if(en.z>m){const R=en.z-tn.z,N=(en.z-m)/R;en.lerp(tn,N)}else if(tn.z>m){const R=tn.z-en.z,N=(tn.z-m)/R;tn.lerp(en,N)}en.applyMatrix4(n),tn.applyMatrix4(n),en.multiplyScalar(1/en.w),tn.multiplyScalar(1/tn.w),en.x*=s.x/2,en.y*=s.y/2,tn.x*=s.x/2,tn.y*=s.y/2,nn.start.copy(en),nn.start.z=0,nn.end.copy(tn),nn.end.z=0;const w=nn.closestPointToPointParameter(ml,!0);nn.at(w,kh);const b=gd.lerp(en.z,tn.z,w),M=b>=-1&&b<=1,D=ml.distanceTo(kh)<ir*.5;if(M&&D){nn.start.fromBufferAttribute(u,g),nn.end.fromBufferAttribute(h,g),nn.start.applyMatrix4(a),nn.end.applyMatrix4(a);const R=new k,N=new k;ei.distanceSqToSegment(nn.start,nn.end,N,R),t.push({point:N,pointOnLine:R,distance:ei.origin.distanceTo(N),object:r,face:null,faceIndex:g,uv:null,uv1:null})}}}class Hx extends mn{constructor(e=new qd,t=new nc({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let a=0,l=0,u=t.count;a<u;a++,l+=2)Bh.fromBufferAttribute(t,a),zh.fromBufferAttribute(n,a),i[l]=l===0?0:i[l-1],i[l+1]=i[l]+Bh.distanceTo(zh);const s=new Cl(i,2,1);return e.setAttribute("instanceDistanceStart",new bi(s,1,0)),e.setAttribute("instanceDistanceEnd",new bi(s,1,1)),this}raycast(e,t){const n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ei=e.ray;const a=this.matrixWorld,l=this.geometry,u=this.material;ir=u.linewidth+s,l.boundingSphere===null&&l.computeBoundingSphere(),Uo.copy(l.boundingSphere).applyMatrix4(a);let h;if(n)h=ir*.5;else{const m=Math.max(i.near,Uo.distanceToPoint(ei.origin));h=Vh(i,m,u.resolution)}if(Uo.radius+=h,ei.intersectsSphere(Uo)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),Do.copy(l.boundingBox).applyMatrix4(a);let f;if(n)f=ir*.5;else{const m=Math.max(i.near,Do.distanceToPoint(ei.origin));f=Vh(i,m,u.resolution)}Do.expandByScalar(f),ei.intersectsBox(Do)!==!1&&(n?Vx(this,t):Gx(this,i,t))}}class Nl extends qd{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){const t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class Wx extends Hx{constructor(e=new Nl,t=new nc({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}class Xx{constructor(e){this.scene=e,this.line=null,this.fullPath=null,this.lastWaypointIndex=0,this.tracker=this.createTrackedObject(),this.trackerTarget=new k,this.lerpSpeed=.05,this.curve=null}createPathLine(e){this.fullPath=e,this.lastWaypointIndex=0,this.line&&(this.scene.remove(this.line),this.line.geometry.dispose(),this.line.material.dispose());const t=e.map(a=>new k(a.worldPos.x,2,a.worldPos.z));this.curve=new oy(t),this.curve.closed=!1;const n=[];t.forEach(a=>{n.push(a.x,a.y,a.z)});const i=new Nl;i.setPositions(n);const s=new nc({color:16097354,linewidth:30});return s.resolution.set(600,600),this.line=new Wx(i,s),this.line.computeLineDistances(),this.line.layers.set(3),this.scene.add(this.line),this.line}createTrackedObject(){const e=new sn,t=new $r(2,2,4),n=new wi({color:14277081}),i=new mn(t,n);return i.scale.set(3,3,3),i.rotation.set(Math.PI/2,0,0),i.layers.set(1),e.add(i),e}findClosestWaypointIndex(e){if(!this.fullPath||this.fullPath.length===0)return console.log("findClosestWaypointIndex 0"),0;let t=this.lastWaypointIndex,n=1/0;for(let i=this.lastWaypointIndex;i<this.fullPath.length;i++){const s=this.fullPath[i],a=s.worldPos.x-e.x,l=s.worldPos.z-e.z,u=a*a+l*l;u<n&&(n=u,t=i)}return t>this.lastWaypointIndex&&(this.lastWaypointIndex=t),this.lastWaypointIndex}updatePathLine(e){if(!this.fullPath||!this.line)return;const t=this.findClosestWaypointIndex(e),n=this.fullPath.slice(t);if(console.log(n.length),n.length<2){this.line.visible=!1,console.log(n.length);return}const i=n.map(a=>new k(a.worldPos.x,2,a.worldPos.z)),s=[];i.forEach(a=>{s.push(a.x,a.y,a.z)}),this.line.geometry.setPositions(s),this.line.computeLineDistances(),this.line.visible=!0}updatePathLineSmooth(e){if(!this.fullPath||!this.line)return;const t=this.findClosestWaypointIndex(e),n=this.fullPath.slice(t);if(n.length===0){this.line.visible=!1;return}const i=[];this.updateObjectPosition(e),i.push(new k(this.tracker.position.x,2,this.tracker.position.z));for(let l=0;l<n.length;l++){const u=n[l];i.push(new k(u.worldPos.x,2,u.worldPos.z))}if(i.length<2)return;const s=[];for(const l of i)s.push(l.x,l.y,l.z);this.line.geometry.dispose();const a=new Nl;a.setPositions(s),this.line.geometry=a,this.line.computeLineDistances(),this.line.visible=!0}updatePathLineDebug(e){if(!this.fullPath||!this.line){console.log("No path or line");return}const t=this.findClosestWaypointIndex(e);console.log(`Vehicle at (${e.x.toFixed(1)}, ${e.z.toFixed(1)}), waypoint index: ${t}/${this.fullPath.length}`);const n=this.fullPath.slice(t);if(console.log(`Remaining waypoints: ${n.length}`),n.length<2){console.log("Path complete - hiding line"),this.line.visible=!1;return}const i=n.map(a=>new k(a.worldPos.x,2,a.worldPos.z)),s=[];i.forEach(a=>{s.push(a.x,a.y,a.z)}),this.line.geometry.setPositions(s),this.line.computeLineDistances(),this.line.visible=!0,console.log("Line updated successfully"),updateObjectPosition(e)}updateObjectPosition(e){if(!this.curve||this.curve.points.length<2)return;const t=this.findClosestWaypointIndex(e),n=this.fullPath.length-1,i=n>0?t/n:0,s=this.curve.getPoint(i);this.trackerTarget.set(s.x,40,s.z),this.tracker.position.lerp(this.trackerTarget,this.lerpSpeed);const a=this.curve.getTangent(i).normalize(),l=s.clone().add(a);this.tracker.quaternion.slerp(new Bn().setFromRotationMatrix(new ct().lookAt(this.tracker.position,l,new k(0,1,0))),this.lerpSpeed)}dispose(){this.line&&(this.scene.remove(this.line),this.line.geometry.dispose(),this.line.material.dispose(),this.line=null),this.fullPath=null}}const Gh=["assets/models/Pickup.glb","assets/models/PassengerCar.glb"];function jx(){const r=Math.floor(Math.random()*Gh.length);return Gh[r]}const qx=new es,Yx={White:15263976,Orange:12810328,Grey:14539214,Black:2760494,"Grey 2":11907753},_l={};function $x(r){return _l[r]||(_l[r]=new wi({color:Yx[r],metalness:.1,roughness:.5,flatShading:!0})),_l[r]}class Kx{constructor(e,t,n,i,s=2){this.scene=e,this.path=i,this.speed=s,this.currentWaypointIndex=0,this.isReversing=!1,this.position=new k(t.x,t.y,t.z),this.carBuilt=!1,qx.load(jx(),a=>{const u=a.scene.clone(!0);u.traverse(h=>{h.isMesh&&(h.material=$x(h.material.name),h.castShadow=!0,h.receiveShadow=!0)}),this.mesh=u,this.group.add(this.mesh),this.mesh.rotation.y=Math.PI/-2,this.mesh.position.set(-4.7,0,0),this.mesh.scale.set(8,8,8),this.carBuilt=!0}),this.group=new sn,i&&i.length>0&&this.group.position.set(i[0].worldPos.x,1,i[0].worldPos.z),this.scene.add(this.group),this.startPos=t,this.targetPos=n}update(e){if(!this.path||this.path.length<2)return;this.path[this.currentWaypointIndex];const t=this.currentWaypointIndex+1;if(t>=this.path.length){this.isReversing=!this.isReversing,this.currentWaypointIndex=this.path.length-2;return}const n=this.path[t],i=n.worldPos.x-this.group.position.x,s=n.worldPos.z-this.group.position.z,a=Math.sqrt(i*i+s*s);if(a<1){this.isReversing?(this.currentWaypointIndex--,this.currentWaypointIndex<0&&(this.isReversing=!1,this.currentWaypointIndex=0)):this.currentWaypointIndex++;return}const l=this.speed*e,u=i/a,h=s/a;this.group.position.x+=u*l,this.group.position.z+=h*l;const f=Math.atan2(i,s);this.group.rotation.y=f,this.position={x:this.group.position.x,y:this.group.position.y,z:this.group.position.z}}getPosition(){const e=new k;return this.mesh&&this.mesh.getWorldPosition(e),{x:e.x,y:e.y,z:e.z}}dispose(){this.scene.remove(this.group),this.scene.remove(this.mesh)}}class Zx{constructor(e,t,n,i,s){this.scene=e,this.pathfinder=t,this.grid=n,this.cellSize=i,this.obsSize=s,this.vehicles=[]}getRandomDrivablePosition(e=null,t=5){let i=0;const s=(a,l)=>(a.x-l.x)**2+(a.z-l.z)**2;for(;i<100;){const a=Math.floor(Math.random()*this.grid.length),l=Math.floor(Math.random()*this.grid[0].length),u=this.grid[a]?.[l];if(u&&u.placeable){if(e&&s(u.position,e)<t**2){i++;continue}return{x:u.position.x,y:-.5,z:u.position.z}}i++}return{x:0,y:0,z:0}}spawnVehicle(e=2){const t=this.getRandomDrivablePosition(),n=this.getRandomDrivablePosition(t,25),i=Math.random()*Math.PI*2,s={x:Math.cos(i),y:0,z:Math.sin(i)},a=this.pathfinder.findPath(t,n,s);if(!a||a.length<2)return console.warn("Could not find path for NPC vehicle"),null;const l=new Kx(this.scene,t,n,a,e);return this.vehicles.push(l),l}spawnVehicles(e,t=2){for(let n=0;n<e;n++)this.spawnVehicle(t)}update(e){this.vehicles.forEach(t=>{t.update(e)})}clearVehicles(){this.vehicles.forEach(e=>{e.dispose()}),this.vehicles=[]}removeVehicle(e){const t=this.vehicles.indexOf(e);t>-1&&(e.dispose(),this.vehicles.splice(t,1))}}class Jx{constructor(e=50){this.gridSize=e,this.spatialGrid=new Map,this.vehicles=new Map,this.playerVehicle=null}setPlayerVehicle(e,t=5){this.playerVehicle={id:"player",position:e.getPosition(),radius:t,object:e}}addVehicle(e,t,n=4){this.vehicles.set(e,{id:e,position:t.getPosition(),radius:n,object:t})}removeVehicle(e){this.vehicles.delete(e)}getGridCell(e,t){return{x:Math.floor(e/this.gridSize),z:Math.floor(t/this.gridSize)}}getGridKey(e,t){return`${e},${t}`}updateSpatialGrid(){this.spatialGrid.clear();for(const[e,t]of this.vehicles){const n=this.getGridCell(t.object.getPosition().x,t.object.getPosition().z),i=this.getGridKey(n.x,n.z);this.spatialGrid.has(i)||this.spatialGrid.set(i,[]),this.spatialGrid.get(i).push(t)}}getNearbyVehicles(e){const t=this.getGridCell(e.x,e.z),n=[];for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){const a=this.getGridKey(t.x+i,t.z+s),l=this.spatialGrid.get(a);l&&n.push(...l)}return n}checkCollision(e,t,n,i){const s=n.x-e.x,a=n.z-e.z,l=s*s+a*a,u=t+i,h=u*u;return l<h}checkPlayerCollisions(){if(!this.playerVehicle)return console.log("No Vehicle"),null;this.updateSpatialGrid();const e=this.getNearbyVehicles(this.playerVehicle.object.getPosition());for(const t of e)if(this.checkCollision(this.playerVehicle.object.getPosition(),this.playerVehicle.radius,t.object.getPosition(),t.radius))return{type:"player-npc",player:this.playerVehicle,npc:t};return null}checkAllCollisions(){this.updateSpatialGrid();const e=[],t=this.checkPlayerCollisions();t&&e.push(t);for(const[n,i]of this.vehicles){const s=this.getNearbyVehicles(i.object.getPosition());for(const a of s)i.id!==a.id&&(i.id>a.id||this.checkCollision(i.object.getPosition(),i.radius,a.object.getPosition(),a.radius)&&e.push({type:"npc-npc",vehicle1:i,vehicle2:a}))}return e}isPlayerColliding(){return this.checkPlayerCollisions()!==null}getPlayerCollisionInfo(){const e=this.checkPlayerCollisions();if(!e)return null;const t=e.npc.object.position.x-e.player.object.getPosition().x,n=e.npc.object.position.z-e.player.object.getPosition().z,i=Math.sqrt(t*t+n*n),s=e.player.radius+e.npc.radius-i;return{npcId:e.npc.id,npcVehicle:e.npc.object,distance:i,overlap:s,direction:{x:t/i,z:n/i}}}clear(){this.vehicles.clear()}}class Yd{static checkPlayerCollision(e,t,n,i=5){for(const s of n){const a=s.position.x-e.x,l=s.position.z-e.z,u=a*a+l*l,h=t+i;if(u<h*h)return{vehicle:s,distance:Math.sqrt(u)}}return null}}var Oo={exports:{}},Qx=Oo.exports,Hh;function eM(){return Hh||(Hh=1,(function(r,e){(function(n,i){r.exports=i()})(Qx,()=>(()=>{var t=[,((a,l,u)=>{u.r(l),u.d(l,{default:()=>f});var h=(()=>{var m=typeof document<"u"?document.currentScript?.src:void 0;return(function(g={}){var y,_=g,w,b,M=new Promise((o,c)=>{w=o,b=c}),D=typeof window=="object",R=typeof importScripts=="function";function N(){function o(z){const H=x;p=c=0,x=new Map,H.forEach(Y=>{try{Y(z)}catch(Q){console.error(Q)}}),this.mb(),E&&E.Mb()}let c=0,p=0,x=new Map,E=null,L=null;this.requestAnimationFrame=function(z){c||=requestAnimationFrame(o.bind(this));const H=++p;return x.set(H,z),H},this.cancelAnimationFrame=function(z){x.delete(z),c&&x.size==0&&(cancelAnimationFrame(c),c=0)},this.Kb=function(z){L&&(document.body.remove(L),L=null),z||(L=document.createElement("div"),L.style.backgroundColor="black",L.style.position="fixed",L.style.right=0,L.style.top=0,L.style.color="white",L.style.padding="4px",L.innerHTML="RIVE FPS",z=function(H){L.innerHTML="RIVE FPS "+H.toFixed(1)},document.body.appendChild(L)),E=new function(){let H=0,Y=0;this.Mb=function(){var Q=performance.now();Y?(++H,Q-=Y,1e3<Q&&(z(1e3*H/Q),H=Y=0)):(Y=Q,H=0)}}},this.mb=function(){}}function W(){console.assert(!0);const o=new Map;let c=-1/0;this.push=function(p){return p=p+255>>8,o.has(p)&&clearTimeout(o.get(p)),o.set(p,setTimeout(function(){o.delete(p),o.length==0?c=-1/0:p==c&&(c=Math.max(...o.keys()),console.assert(c<p))},1e3)),c=Math.max(p,c),c<<8}}const F=_.onRuntimeInitialized;_.onRuntimeInitialized=function(){F&&F();let o=_.decodeAudio;_.decodeAudio=function(E,L){E=o(E),L(E)};let c=_.decodeFont;_.decodeFont=function(E,L){E=c(E),L(E)};const p=_.FileAssetLoader;_.ptrToAsset=E=>{let L=_.ptrToFileAsset(E);return L.isImage?_.ptrToImageAsset(E):L.isFont?_.ptrToFontAsset(E):L.isAudio?_.ptrToAudioAsset(E):L},_.CustomFileAssetLoader=p.extend("CustomFileAssetLoader",{__construct:function({loadContents:E}){this.__parent.__construct.call(this),this.Bb=E},loadContents:function(E,L){return E=_.ptrToAsset(E),this.Bb(E,L)}}),_.CDNFileAssetLoader=p.extend("CDNFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this)},loadContents:function(E){let L=_.ptrToAsset(E);return E=L.cdnUuid,E===""?!1:((function(z,H){var Y=new XMLHttpRequest;Y.responseType="arraybuffer",Y.onreadystatechange=function(){Y.readyState==4&&Y.status==200&&H(Y)},Y.open("GET",z,!0),Y.send(null)})(L.cdnBaseUrl+"/"+E,z=>{L.decode(new Uint8Array(z.response))}),!0)}}),_.FallbackFileAssetLoader=p.extend("FallbackFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this),this.ib=[]},addLoader:function(E){this.ib.push(E)},loadContents:function(E,L){for(let z of this.ib)if(z.loadContents(E,L))return!0;return!1}});let x=_.computeAlignment;_.computeAlignment=function(E,L,z,H,Y=1){return x.call(this,E,L,z,H,Y)}};const B=_.onRuntimeInitialized;_.onRuntimeInitialized=function(){function o(ye){this.G=ye,this.Ab=ye.getContext("2d"),this.Db=x,this.S=[],this.ka=0,this.clear=function(){console.assert(this.ka==0),this.S=[],E.delete(this)},this.save=function(){++this.ka,this.S.push(x.save.bind(x))},this.restore=function(){0<this.ka&&(this.S.push(x.restore.bind(x)),--this.ka)},this.transform=function(Ae){this.S.push(x.transform.bind(x,Ae))},this.align=function(Ae,Je,ot,dt,yt=1){this.S.push(x.align.bind(x,Ae,Je,ot,dt,yt))},this.flush=function(){console.assert(this.ka==0),E.add(this),x.Ya||p()},this.delete=function(){}}function c(ye,Ae=!1){var Je={alpha:!0,depth:Ae,stencil:Ae,antialias:Ae,premultipliedAlpha:!0,preserveDrawingBuffer:0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:0,enableExtensionsByDefault:!1,explicitSwapControl:0,renderViaOffscreenBackBuffer:0};if(Ae=ye.getContext("webgl2",Je),!Ae)return null;Je=Rf(Ae,Je),pa(Je);const ot=L(ye.width,ye.height);ot.La=Je,ot.G=ye,ot.Ma=ye.width,ot.Za=ye.height,ot.T=Ae;var dt=ot.delete;return ot.delete=function(){dt.call(this);var yt=this.La;li===Ht[yt]&&(li=null),typeof JSEvents=="object"&&JSEvents.Kc(Ht[yt].C.canvas),Ht[yt]&&Ht[yt].C.canvas&&(Ht[yt].C.canvas.zb=void 0),this.La=this.G=this.Ma=this.T=Ht[yt]=null},ot}function p(){if(x){var ye=x.Cb,Ae=0,Je=0,ot=0,dt=Array(E.size),yt=0;for(var Nt of E)Nt.fa=Math.min(Nt.G.width,ye),Nt.ea=Math.min(Nt.G.height,ye),Nt.Ja=Nt.ea*Nt.fa,Ae=Math.max(Ae,Nt.fa),Je=Math.max(Je,Nt.ea),ot+=Nt.Ja,dt[yt++]=Nt;if(E.clear(),!(0>=ot)){for(Ae=1<<(0>=Ae?0:32-Math.clz32(Ae-1)),Je=1<<(0>=Je?0:32-Math.clz32(Je-1));Je*Ae<ot;)Ae<=Je?Ae*=2:Je*=2;for(Ae=Math.min(Ae,ye),Ae=Math.min(Je,ye),dt.sort((ui,xa)=>xa.Ja-ui.Ja),ot=new _.DynamicRectanizer(ye),Nt=0;Nt<dt.length;){for(ot.reset(Ae,Je),yt=Nt;yt<dt.length;++yt){var Ft=dt[yt],It=ot.addRect(Ft.fa,Ft.ea);if(0>It){console.assert(yt>Nt);break}Ft.qa=It&65535,Ft.ra=It>>16}for(Ft=Y.push(ot.drawWidth()),It=Q.push(ot.drawHeight()),console.assert(Ft>=ot.drawWidth()),console.assert(It>=ot.drawHeight()),console.assert(Ft<=ye),console.assert(It<=ye),x.G.width!=Ft&&(x.G.width=Ft),x.G.height!=It&&(x.G.height=It),x.clear(),Ft=Nt;Ft<yt;++Ft){It=dt[Ft],x.saveClipRect(It.qa,It.ra,It.qa+It.fa,It.ra+It.ea);let ui=new _.Mat2D;ui.xx=It.fa/It.G.width,ui.yy=It.ea/It.G.height,ui.xy=ui.yx=0,ui.tx=It.qa,ui.ty=It.ra,x.transform(ui);for(const xa of It.S)xa();x.restoreClipRect(),It.S=[]}for(x.flush();Nt<yt;++Nt)Ft=dt[Nt],It=Ft.Ab,It.globalCompositeOperation="copy",It.drawImage(x.G,Ft.qa,Ft.ra,Ft.fa,Ft.ea,0,0,Ft.G.width,Ft.G.height);Nt=yt}}}}B&&B();let x=null;const E=new Set,L=_.makeRenderer;_.makeRenderer=function(ye,Ae){if(!x){let ot=function(dt){var yt=document.createElement("canvas");return yt.width=1,yt.height=1,x=c(yt,dt),x.Ya=!!x.T.getExtension("WEBGL_shader_pixel_local_storage"),x.Cb=Math.min(x.T.getParameter(x.T.MAX_RENDERBUFFER_SIZE),x.T.getParameter(x.T.MAX_TEXTURE_SIZE)),x.Ka=!x.Ya,(dt=x.T.getExtension("WEBGL_debug_renderer_info"))&&(yt=x.T.getParameter(dt.UNMASKED_RENDERER_WEBGL),x.T.getParameter(dt.UNMASKED_VENDOR_WEBGL).includes("Google")&&yt.includes("ANGLE Metal Renderer")&&(x.Ka=!1)),x};var Je=ot;x=ot(!0),x.Ka||(x=ot(!1))}return Ae?new o(ye):c(ye,x.Ka)};const z=_.Artboard.prototype.delete;_.Artboard.prototype.delete=function(){this.Eb=!0,z.call(this)};const H=_.Artboard.prototype.draw;_.Artboard.prototype.draw=function(ye){ye.S?ye.S.push(()=>{this.Eb||H.call(this,ye.Db)}):H.call(this,ye)};const Y=new W,Q=new W,Me=new N;_.requestAnimationFrame=Me.requestAnimationFrame.bind(Me),_.cancelAnimationFrame=Me.cancelAnimationFrame.bind(Me),_.enableFPSCounter=Me.Kb.bind(Me),Me.mb=p,_.resolveAnimationFrame=p;let ze=_.load;_.load=function(ye,Ae,Je=!0){const ot=new _.FallbackFileAssetLoader;return Ae!==void 0&&ot.addLoader(Ae),Je&&(Ae=new _.CDNFileAssetLoader,ot.addLoader(Ae)),Promise.resolve(ze(ye,ot))};const qe=_.WebGL2Renderer.prototype.clear;_.WebGL2Renderer.prototype.clear=function(){pa(this.La);const ye=this.G;(this.Ma!=ye.width||this.Za!=ye.height)&&(this.resize(ye.width,ye.height),this.Ma=ye.width,this.Za=ye.height),qe.call(this)},_.decodeImage=function(ye,Ae){ye=_.decodeWebGL2Image(ye),Ae(ye)};let J=_.Renderer.prototype.align;_.Renderer.prototype.align=function(ye,Ae,Je,ot,dt=1){J.call(this,ye,Ae,Je,ot,dt)}};var de=Object.assign({},_),A="./this.program",P="",K,ce;(D||R)&&(R?P=self.location.href:typeof document<"u"&&document.currentScript&&(P=document.currentScript.src),m&&(P=m),P.startsWith("blob:")?P="":P=P.substr(0,P.replace(/[?#].*/,"").lastIndexOf("/")+1),R&&(ce=o=>{var c=new XMLHttpRequest;return c.open("GET",o,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),K=(o,c,p)=>{if(tt(o)){var x=new XMLHttpRequest;x.open("GET",o,!0),x.responseType="arraybuffer",x.onload=()=>{x.status==200||x.status==0&&x.response?c(x.response):p()},x.onerror=p,x.send(null)}else fetch(o,{credentials:"same-origin"}).then(E=>E.ok?E.arrayBuffer():Promise.reject(Error(E.status+" : "+E.url))).then(c,p)});var Te=_.print||console.log.bind(console),O=_.printErr||console.error.bind(console);Object.assign(_,de),de=null,_.thisProgram&&(A=_.thisProgram);var te;_.wasmBinary&&(te=_.wasmBinary);var re,fe=!1,le,oe,ue,we,ie,q,me,Ce;function We(){var o=re.buffer;_.HEAP8=le=new Int8Array(o),_.HEAP16=ue=new Int16Array(o),_.HEAPU8=oe=new Uint8Array(o),_.HEAPU16=we=new Uint16Array(o),_.HEAP32=ie=new Int32Array(o),_.HEAPU32=q=new Uint32Array(o),_.HEAPF32=me=new Float32Array(o),_.HEAPF64=Ce=new Float64Array(o)}var Oe=[],et=[],Be=[];function Xe(){var o=_.preRun.shift();Oe.unshift(o)}var Ze=0,$=null;function Ct(o){throw _.onAbort?.(o),o="Aborted("+o+")",O(o),fe=!0,o=new WebAssembly.RuntimeError(o+". Build with -sASSERTIONS for more info."),b(o),o}var $e=o=>o.startsWith("data:application/octet-stream;base64,"),tt=o=>o.startsWith("file://"),Fe;function xt(o){if(o==Fe&&te)return new Uint8Array(te);if(ce)return ce(o);throw"both async and sync fetching of the wasm failed"}function Ge(o){return te?Promise.resolve().then(()=>xt(o)):new Promise((c,p)=>{K(o,x=>c(new Uint8Array(x)),()=>{try{c(xt(o))}catch(x){p(x)}})})}function I(o,c,p){return Ge(o).then(x=>WebAssembly.instantiate(x,c)).then(p,x=>{O(`failed to asynchronously prepare wasm: ${x}`),Ct(x)})}function C(o,c){var p=Fe;return te||typeof WebAssembly.instantiateStreaming!="function"||$e(p)||tt(p)||typeof fetch!="function"?I(p,o,c):fetch(p,{credentials:"same-origin"}).then(x=>WebAssembly.instantiateStreaming(x,o).then(c,function(E){return O(`wasm streaming compile failed: ${E}`),O("falling back to ArrayBuffer instantiation"),I(p,o,c)}))}var Z,ge,be={570833:(o,c,p,x,E)=>{if(typeof window>"u"||(window.AudioContext||window.webkitAudioContext)===void 0)return 0;if(typeof window.h>"u"){window.h={Ea:0},window.h.I={},window.h.I.Ca=o,window.h.I.capture=c,window.h.I.Pa=p,window.h.ia={},window.h.ia.stopped=x,window.h.ia.ub=E;let L=window.h;L.D=[],L.lc=function(z){for(var H=0;H<L.D.length;++H)if(L.D[H]==null)return L.D[H]=z,H;return L.D.push(z),L.D.length-1},L.yb=function(z){for(L.D[z]=null;0<L.D.length&&L.D[L.D.length-1]==null;)L.D.pop()},L.Mc=function(z){for(var H=0;H<L.D.length;++H)if(L.D[H]==z)return L.yb(H)},L.ta=function(z){return L.D[z]},L.Xa=["touchend","click"],L.unlock=function(){for(var z=0;z<L.D.length;++z){var H=L.D[z];H!=null&&H.K!=null&&H.state===L.ia.ub&&H.K.resume().then(()=>{Lc(H.nb)},Y=>{console.error("Failed to resume audiocontext",Y)})}L.Xa.map(function(Y){document.removeEventListener(Y,L.unlock,!0)})},L.Xa.map(function(z){document.addEventListener(z,L.unlock,!0)})}return window.h.Ea+=1,1},573011:()=>{typeof window.h<"u"&&(window.h.Xa.map(function(o){document.removeEventListener(o,window.h.unlock,!0)}),--window.h.Ea,window.h.Ea===0&&delete window.h)},573315:()=>navigator.mediaDevices!==void 0&&navigator.mediaDevices.getUserMedia!==void 0,573419:()=>{try{var o=new(window.AudioContext||window.webkitAudioContext),c=o.sampleRate;return o.close(),c}catch{return 0}},573590:(o,c,p,x,E,L)=>{if(typeof window.h>"u")return-1;var z={},H={};return o==window.h.I.Ca&&p!=0&&(H.sampleRate=p),z.K=new(window.AudioContext||window.webkitAudioContext)(H),z.K.suspend(),z.state=window.h.ia.stopped,p=0,o!=window.h.I.Ca&&(p=c),z.Y=z.K.createScriptProcessor(x,p,c),z.Y.onaudioprocess=function(Y){if((z.ua==null||z.ua.length==0)&&(z.ua=new Float32Array(me.buffer,E,x*c)),o==window.h.I.capture||o==window.h.I.Pa){for(var Q=0;Q<c;Q+=1)for(var Me=Y.inputBuffer.getChannelData(Q),ze=z.ua,qe=0;qe<x;qe+=1)ze[qe*c+Q]=Me[qe];Ic(L,x,E)}if(o==window.h.I.Ca||o==window.h.I.Pa)for(Dc(L,x,E),Q=0;Q<Y.outputBuffer.numberOfChannels;++Q)for(Me=Y.outputBuffer.getChannelData(Q),ze=z.ua,qe=0;qe<x;qe+=1)Me[qe]=ze[qe*c+Q];else for(Q=0;Q<Y.outputBuffer.numberOfChannels;++Q)Y.outputBuffer.getChannelData(Q).fill(0)},o!=window.h.I.capture&&o!=window.h.I.Pa||navigator.mediaDevices.getUserMedia({audio:!0,video:!1}).then(function(Y){z.Fa=z.K.createMediaStreamSource(Y),z.Fa.connect(z.Y),z.Y.connect(z.K.destination)}).catch(function(Y){console.log("Failed to get user media: "+Y)}),o==window.h.I.Ca&&z.Y.connect(z.K.destination),z.nb=L,window.h.lc(z)},576467:o=>window.h.ta(o).K.sampleRate,576540:o=>{o=window.h.ta(o),o.Y!==void 0&&(o.Y.onaudioprocess=function(){},o.Y.disconnect(),o.Y=void 0),o.Fa!==void 0&&(o.Fa.disconnect(),o.Fa=void 0),o.K.close(),o.K=void 0,o.nb=void 0},576940:o=>{window.h.yb(o)},576990:o=>{o=window.h.ta(o),o.K.resume(),o.state=window.h.ia.ub},577129:o=>{o=window.h.ta(o),o.K.suspend(),o.state=window.h.ia.stopped}},Se=o=>{for(;0<o.length;)o.shift()(_)};function Ue(){var o=ie[+Mn>>2];return Mn+=4,o}var Ie=(o,c)=>{for(var p=0,x=o.length-1;0<=x;x--){var E=o[x];E==="."?o.splice(x,1):E===".."?(o.splice(x,1),p++):p&&(o.splice(x,1),p--)}if(c)for(;p;p--)o.unshift("..");return o},S=o=>{var c=o.charAt(0)==="/",p=o.substr(-1)==="/";return(o=Ie(o.split("/").filter(x=>!!x),!c).join("/"))||c||(o="."),o&&p&&(o+="/"),(c?"/":"")+o},d=o=>{var c=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(o).slice(1);return o=c[0],c=c[1],!o&&!c?".":(c&&=c.substr(0,c.length-1),o+c)},v=o=>{if(o==="/")return"/";o=S(o),o=o.replace(/\/$/,"");var c=o.lastIndexOf("/");return c===-1?o:o.substr(c+1)},T=()=>{if(typeof crypto=="object"&&typeof crypto.getRandomValues=="function")return o=>crypto.getRandomValues(o);Ct("initRandomDevice")},G=o=>(G=T())(o),X=(...o)=>{for(var c="",p=!1,x=o.length-1;-1<=x&&!p;x--){if(p=0<=x?o[x]:"/",typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";c=p+"/"+c,p=p.charAt(0)==="/"}return c=Ie(c.split("/").filter(E=>!!E),!p).join("/"),(p?"/":"")+c||"."},ne=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,he=(o,c,p)=>{var x=c+p;for(p=c;o[p]&&!(p>=x);)++p;if(16<p-c&&o.buffer&&ne)return ne.decode(o.subarray(c,p));for(x="";c<p;){var E=o[c++];if(E&128){var L=o[c++]&63;if((E&224)==192)x+=String.fromCharCode((E&31)<<6|L);else{var z=o[c++]&63;E=(E&240)==224?(E&15)<<12|L<<6|z:(E&7)<<18|L<<12|z<<6|o[c++]&63,65536>E?x+=String.fromCharCode(E):(E-=65536,x+=String.fromCharCode(55296|E>>10,56320|E&1023))}}else x+=String.fromCharCode(E)}return x},_e=[],xe=o=>{for(var c=0,p=0;p<o.length;++p){var x=o.charCodeAt(p);127>=x?c++:2047>=x?c+=2:55296<=x&&57343>=x?(c+=4,++p):c+=3}return c},De=(o,c,p,x)=>{if(!(0<x))return 0;var E=p;x=p+x-1;for(var L=0;L<o.length;++L){var z=o.charCodeAt(L);if(55296<=z&&57343>=z){var H=o.charCodeAt(++L);z=65536+((z&1023)<<10)|H&1023}if(127>=z){if(p>=x)break;c[p++]=z}else{if(2047>=z){if(p+1>=x)break;c[p++]=192|z>>6}else{if(65535>=z){if(p+2>=x)break;c[p++]=224|z>>12}else{if(p+3>=x)break;c[p++]=240|z>>18,c[p++]=128|z>>12&63}c[p++]=128|z>>6&63}c[p++]=128|z&63}}return c[p]=0,p-E};function nt(o,c){var p=Array(xe(o)+1);return o=De(o,p,0,p.length),c&&(p.length=o),p}var Ke=[];function ve(o,c){Ke[o]={input:[],H:[],V:c},Ye(o,V)}var V={open(o){var c=Ke[o.node.Da];if(!c)throw new ke(43);o.s=c,o.seekable=!1},close(o){o.s.V.sa(o.s)},sa(o){o.s.V.sa(o.s)},read(o,c,p,x){if(!o.s||!o.s.V.hb)throw new ke(60);for(var E=0,L=0;L<x;L++){try{var z=o.s.V.hb(o.s)}catch{throw new ke(29)}if(z===void 0&&E===0)throw new ke(6);if(z==null)break;E++,c[p+L]=z}return E&&(o.node.timestamp=Date.now()),E},write(o,c,p,x){if(!o.s||!o.s.V.Sa)throw new ke(60);try{for(var E=0;E<x;E++)o.s.V.Sa(o.s,c[p+E])}catch{throw new ke(29)}return x&&(o.node.timestamp=Date.now()),E}},Pe={hb(){e:{if(!_e.length){var o=null;if(typeof window<"u"&&typeof window.prompt=="function"&&(o=window.prompt("Input: "),o!==null&&(o+=`
`)),!o){o=null;break e}_e=nt(o,!0)}o=_e.shift()}return o},Sa(o,c){c===null||c===10?(Te(he(o.H,0)),o.H=[]):c!=0&&o.H.push(c)},sa(o){o.H&&0<o.H.length&&(Te(he(o.H,0)),o.H=[])},Vb(){return{sc:25856,uc:5,rc:191,tc:35387,qc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Wb(){return 0},Xb(){return[24,80]}},Re={Sa(o,c){c===null||c===10?(O(he(o.H,0)),o.H=[]):c!=0&&o.H.push(c)},sa(o){o.H&&0<o.H.length&&(O(he(o.H,0)),o.H=[])}};function He(o,c){var p=o.l?o.l.length:0;p>=c||(c=Math.max(c,p*(1048576>p?2:1.125)>>>0),p!=0&&(c=Math.max(c,256)),p=o.l,o.l=new Uint8Array(c),0<o.v&&o.l.set(p.subarray(0,o.v),0))}var Ee={N:null,U(){return Ee.createNode(null,"/",16895,0)},createNode(o,c,p,x){if((p&61440)===24576||(p&61440)===4096)throw new ke(63);return Ee.N||(Ee.N={dir:{node:{X:Ee.j.X,P:Ee.j.P,la:Ee.j.la,Aa:Ee.j.Aa,sb:Ee.j.sb,xb:Ee.j.xb,tb:Ee.j.tb,rb:Ee.j.rb,Ga:Ee.j.Ga},stream:{aa:Ee.m.aa}},file:{node:{X:Ee.j.X,P:Ee.j.P},stream:{aa:Ee.m.aa,read:Ee.m.read,write:Ee.m.write,$a:Ee.m.$a,jb:Ee.m.jb,lb:Ee.m.lb}},link:{node:{X:Ee.j.X,P:Ee.j.P,ma:Ee.j.ma},stream:{}},ab:{node:{X:Ee.j.X,P:Ee.j.P},stream:Ne}}),p=Us(o,c,p,x),(p.mode&61440)===16384?(p.j=Ee.N.dir.node,p.m=Ee.N.dir.stream,p.l={}):(p.mode&61440)===32768?(p.j=Ee.N.file.node,p.m=Ee.N.file.stream,p.v=0,p.l=null):(p.mode&61440)===40960?(p.j=Ee.N.link.node,p.m=Ee.N.link.stream):(p.mode&61440)===8192&&(p.j=Ee.N.ab.node,p.m=Ee.N.ab.stream),p.timestamp=Date.now(),o&&(o.l[c]=p,o.timestamp=p.timestamp),p},Ac(o){return o.l?o.l.subarray?o.l.subarray(0,o.v):new Uint8Array(o.l):new Uint8Array(0)},j:{X(o){var c={};return c.xc=(o.mode&61440)===8192?o.id:1,c.Cc=o.id,c.mode=o.mode,c.Hc=1,c.uid=0,c.Bc=0,c.Da=o.Da,(o.mode&61440)===16384?c.size=4096:(o.mode&61440)===32768?c.size=o.v:(o.mode&61440)===40960?c.size=o.link.length:c.size=0,c.oc=new Date(o.timestamp),c.Gc=new Date(o.timestamp),c.vc=new Date(o.timestamp),c.Fb=4096,c.pc=Math.ceil(c.size/c.Fb),c},P(o,c){if(c.mode!==void 0&&(o.mode=c.mode),c.timestamp!==void 0&&(o.timestamp=c.timestamp),c.size!==void 0&&(c=c.size,o.v!=c))if(c==0)o.l=null,o.v=0;else{var p=o.l;o.l=new Uint8Array(c),p&&o.l.set(p.subarray(0,Math.min(c,o.v))),o.v=c}},la(){throw ts[44]},Aa(o,c,p,x){return Ee.createNode(o,c,p,x)},sb(o,c,p){if((o.mode&61440)===16384){try{var x=lr(c,p)}catch{}if(x)for(var E in x.l)throw new ke(55)}delete o.parent.l[o.name],o.parent.timestamp=Date.now(),o.name=p,c.l[p]=o,c.timestamp=o.parent.timestamp},xb(o,c){delete o.l[c],o.timestamp=Date.now()},tb(o,c){var p=lr(o,c),x;for(x in p.l)throw new ke(55);delete o.l[c],o.timestamp=Date.now()},rb(o){var c=[".",".."],p;for(p of Object.keys(o.l))c.push(p);return c},Ga(o,c,p){return o=Ee.createNode(o,c,41471,0),o.link=p,o},ma(o){if((o.mode&61440)!==40960)throw new ke(28);return o.link}},m:{read(o,c,p,x,E){var L=o.node.l;if(E>=o.node.v)return 0;if(o=Math.min(o.node.v-E,x),8<o&&L.subarray)c.set(L.subarray(E,E+o),p);else for(x=0;x<o;x++)c[p+x]=L[E+x];return o},write(o,c,p,x,E,L){if(c.buffer===le.buffer&&(L=!1),!x)return 0;if(o=o.node,o.timestamp=Date.now(),c.subarray&&(!o.l||o.l.subarray)){if(L)return o.l=c.subarray(p,p+x),o.v=x;if(o.v===0&&E===0)return o.l=c.slice(p,p+x),o.v=x;if(E+x<=o.v)return o.l.set(c.subarray(p,p+x),E),x}if(He(o,E+x),o.l.subarray&&c.subarray)o.l.set(c.subarray(p,p+x),E);else for(L=0;L<x;L++)o.l[E+L]=c[p+L];return o.v=Math.max(o.v,E+x),x},aa(o,c,p){if(p===1?c+=o.position:p===2&&(o.node.mode&61440)===32768&&(c+=o.node.v),0>c)throw new ke(28);return c},$a(o,c,p){He(o.node,c+p),o.node.v=Math.max(o.node.v,c+p)},jb(o,c,p,x,E){if((o.node.mode&61440)!==32768)throw new ke(43);if(o=o.node.l,E&2||o.buffer!==le.buffer){if((0<p||p+c<o.length)&&(o.subarray?o=o.subarray(p,p+c):o=Array.prototype.slice.call(o,p,p+c)),p=!0,Ct(),c=void 0,!c)throw new ke(48);le.set(o,c)}else p=!1,c=o.byteOffset;return{o:c,nc:p}},lb(o,c,p,x){return Ee.m.write(o,c,0,x,p,!1),0}}},_t=(o,c)=>{var p=0;return o&&(p|=365),c&&(p|=146),p},pt=null,Et={},bt=[],je=1,At=null,xn=!0,ke=class{constructor(o){this.name="ErrnoError",this.$=o}},ts={},ar=class{constructor(){this.h={},this.node=null}get flags(){return this.h.flags}set flags(o){this.h.flags=o}get position(){return this.h.position}set position(o){this.h.position=o}},Ds=class{constructor(o,c,p,x){o||=this,this.parent=o,this.U=o.U,this.Ba=null,this.id=je++,this.name=c,this.mode=p,this.j={},this.m={},this.Da=x}get read(){return(this.mode&365)===365}set read(o){o?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)===146}set write(o){o?this.mode|=146:this.mode&=-147}};function Pn(o,c={}){if(o=X(o),!o)return{path:"",node:null};if(c=Object.assign({gb:!0,Ua:0},c),8<c.Ua)throw new ke(32);o=o.split("/").filter(z=>!!z);for(var p=pt,x="/",E=0;E<o.length;E++){var L=E===o.length-1;if(L&&c.parent)break;if(p=lr(p,o[E]),x=S(x+"/"+o[E]),p.Ba&&(!L||L&&c.gb)&&(p=p.Ba.root),!L||c.fb){for(L=0;(p.mode&61440)===40960;)if(p=Ot(x),x=X(d(x),p),p=Pn(x,{Ua:c.Ua+1}).node,40<L++)throw new ke(32)}}return{path:x,node:p}}function ns(o){for(var c;;){if(o===o.parent)return o=o.U.kb,c?o[o.length-1]!=="/"?`${o}/${c}`:o+c:o;c=c?`${o.name}/${c}`:o.name,o=o.parent}}function is(o,c){for(var p=0,x=0;x<c.length;x++)p=(p<<5)-p+c.charCodeAt(x)|0;return(o+p>>>0)%At.length}function lr(o,c){var p=(o.mode&61440)===16384?(p=U(o,"x"))?p:o.j.la?0:2:54;if(p)throw new ke(p);for(p=At[is(o.id,c)];p;p=p.$b){var x=p.name;if(p.parent.id===o.id&&x===c)return p}return o.j.la(o,c)}function Us(o,c,p,x){return o=new Ds(o,c,p,x),c=is(o.parent.id,o.name),o.$b=At[c],At[c]=o}function Ns(o){var c=["r","w","rw"][o&3];return o&512&&(c+="w"),c}function U(o,c){if(xn)return 0;if(!c.includes("r")||o.mode&292){if(c.includes("w")&&!(o.mode&146)||c.includes("x")&&!(o.mode&73))return 2}else return 2;return 0}function j(o,c){try{return lr(o,c),20}catch{}return U(o,"wx")}function ee(o){if(o=bt[o],!o)throw new ke(8);return o}function ae(o,c=-1){if(o=Object.assign(new ar,o),c==-1)e:{for(c=0;4096>=c;c++)if(!bt[c])break e;throw new ke(33)}return o.W=c,bt[c]=o}function se(o,c=-1){return o=ae(o,c),o.m?.zc?.(o),o}var Ne={open(o){o.m=Et[o.node.Da].m,o.m.open?.(o)},aa(){throw new ke(70)}};function Ye(o,c){Et[o]={m:c}}function Qe(o,c){var p=c==="/";if(p&&pt)throw new ke(10);if(!p&&c){var x=Pn(c,{gb:!1});if(c=x.path,x=x.node,x.Ba)throw new ke(10);if((x.mode&61440)!==16384)throw new ke(54)}c={type:o,Jc:{},kb:c,Yb:[]},o=o.U(c),o.U=c,c.root=o,p?pt=o:x&&(x.Ba=c,x.U&&x.U.Yb.push(c))}function it(o,c,p){var x=Pn(o,{parent:!0}).node;if(o=v(o),!o||o==="."||o==="..")throw new ke(28);var E=j(x,o);if(E)throw new ke(E);if(!x.j.Aa)throw new ke(63);return x.j.Aa(x,o,c,p)}function rt(o){return it(o,16895,0)}function st(o,c,p){typeof p>"u"&&(p=c,c=438),it(o,c|8192,p)}function at(o,c){if(!X(o))throw new ke(44);var p=Pn(c,{parent:!0}).node;if(!p)throw new ke(44);c=v(c);var x=j(p,c);if(x)throw new ke(x);if(!p.j.Ga)throw new ke(63);p.j.Ga(p,c,o)}function Ot(o){if(o=Pn(o).node,!o)throw new ke(44);if(!o.j.ma)throw new ke(28);return X(ns(o.parent),o.j.ma(o))}function Yt(o,c,p){if(o==="")throw new ke(44);if(typeof c=="string"){var x={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[c];if(typeof x>"u")throw Error(`Unknown file open mode: ${c}`);c=x}if(p=c&64?(typeof p>"u"?438:p)&4095|32768:0,typeof o=="object")var E=o;else{o=S(o);try{E=Pn(o,{fb:!(c&131072)}).node}catch{}}if(x=!1,c&64)if(E){if(c&128)throw new ke(20)}else E=it(o,p,0),x=!0;if(!E)throw new ke(44);if((E.mode&61440)===8192&&(c&=-513),c&65536&&(E.mode&61440)!==16384)throw new ke(54);if(!x&&(p=E?(E.mode&61440)===40960?32:(E.mode&61440)===16384&&(Ns(c)!=="r"||c&512)?31:U(E,Ns(c)):44))throw new ke(p);if(c&512&&!x){if(p=E,p=typeof p=="string"?Pn(p,{fb:!0}).node:p,!p.j.P)throw new ke(63);if((p.mode&61440)===16384)throw new ke(31);if((p.mode&61440)!==32768)throw new ke(28);if(x=U(p,"w"))throw new ke(x);p.j.P(p,{size:0,timestamp:Date.now()})}return c&=-131713,E=ae({node:E,path:ns(E),flags:c,seekable:!0,position:0,m:E.m,mc:[],error:!1}),E.m.open&&E.m.open(E),!_.logReadFiles||c&1||(Lt||={},o in Lt||(Lt[o]=1)),E}function Vt(o,c,p){if(o.W===null)throw new ke(8);if(!o.seekable||!o.m.aa)throw new ke(70);if(p!=0&&p!=1&&p!=2)throw new ke(28);o.position=o.m.aa(o,c,p),o.mc=[]}var Ln;function wt(o,c,p){o=S("/dev/"+o);var x=_t(!!c,!!p);ut||=64;var E=ut++<<8|0;Ye(E,{open(L){L.seekable=!1},close(){p?.buffer?.length&&p(10)},read(L,z,H,Y){for(var Q=0,Me=0;Me<Y;Me++){try{var ze=c()}catch{throw new ke(29)}if(ze===void 0&&Q===0)throw new ke(6);if(ze==null)break;Q++,z[H+Me]=ze}return Q&&(L.node.timestamp=Date.now()),Q},write(L,z,H,Y){for(var Q=0;Q<Y;Q++)try{p(z[H+Q])}catch{throw new ke(29)}return Y&&(L.node.timestamp=Date.now()),Q}}),st(o,x,E)}var ut,Vn={},Lt,Mn=void 0,ri=(o,c)=>Object.defineProperty(c,"name",{value:o}),si=[],bn=[],Ve,$t=o=>{if(!o)throw new Ve("Cannot use deleted val. handle = "+o);return bn[o]},Sn=o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:const c=si.pop()||bn.length;return bn[c]=o,bn[c+1]=1,c}},dn=o=>{var c=Error,p=ri(o,function(x){this.name=o,this.message=x,x=Error(x).stack,x!==void 0&&(this.stack=this.toString()+`
`+x.replace(/^Error(:[^\n]*)?\n/,""))});return p.prototype=Object.create(c.prototype),p.prototype.constructor=p,p.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},p},cr,Fs,Ut=o=>{for(var c="";oe[o];)c+=Fs[oe[o++]];return c},rs=[],ta=()=>{for(;rs.length;){var o=rs.pop();o.g.ha=!1,o.delete()}},ss,oi={},na=(o,c)=>{if(c===void 0)throw new Ve("ptr should not be undefined");for(;o.B;)c=o.oa(c),o=o.B;return c},Wi={},oc=o=>{o=Pc(o);var c=Ut(o);return ci(o),c},os=(o,c)=>{var p=Wi[o];if(p===void 0)throw o=`${c} has unknown type ${oc(o)}`,new Ve(o);return p},Os=()=>{},ia=!1,ac=(o,c,p)=>c===p?o:p.B===void 0?null:(o=ac(o,c,p.B),o===null?null:p.Ib(o)),lc={},tf=(o,c)=>(c=na(o,c),oi[c]),as,Bs=(o,c)=>{if(!c.u||!c.o)throw new as("makeClassHandle requires ptr and ptrType");if(!!c.J!=!!c.F)throw new as("Both smartPtrType and smartPtr must be specified");return c.count={value:1},ur(Object.create(o,{g:{value:c,writable:!0}}))},ur=o=>typeof FinalizationRegistry>"u"?(ur=c=>c,o):(ia=new FinalizationRegistry(c=>{c=c.g,--c.count.value,c.count.value===0&&(c.F?c.J.O(c.F):c.u.i.O(c.o))}),ur=c=>{var p=c.g;return p.F&&ia.register(c,{g:p},c),c},Os=c=>{ia.unregister(c)},ur(o)),zs={},ls=o=>{for(;o.length;){var c=o.pop();o.pop()(c)}};function cs(o){return this.fromWireType(q[o>>2])}var hr={},ks={},En=(o,c,p)=>{function x(H){if(H=p(H),H.length!==o.length)throw new as("Mismatched type converter count");for(var Y=0;Y<o.length;++Y)Yn(o[Y],H[Y])}o.forEach(function(H){ks[H]=c});var E=Array(c.length),L=[],z=0;c.forEach((H,Y)=>{Wi.hasOwnProperty(H)?E[Y]=Wi[H]:(L.push(H),hr.hasOwnProperty(H)||(hr[H]=[]),hr[H].push(()=>{E[Y]=Wi[H],++z,z===L.length&&x(E)}))}),L.length===0&&x(E)};function nf(o,c,p={}){var x=c.name;if(!o)throw new Ve(`type "${x}" must have a positive integer typeid pointer`);if(Wi.hasOwnProperty(o)){if(p.Sb)return;throw new Ve(`Cannot register type '${x}' twice`)}Wi[o]=c,delete ks[o],hr.hasOwnProperty(o)&&(c=hr[o],delete hr[o],c.forEach(E=>E()))}function Yn(o,c,p={}){if(!("argPackAdvance"in c))throw new TypeError("registerType registeredInstance requires argPackAdvance");return nf(o,c,p)}var ra=o=>{throw new Ve(o.g.u.i.name+" instance already deleted")};function Vs(){}var sa=(o,c,p)=>{if(o[c].A===void 0){var x=o[c];o[c]=function(...E){if(!o[c].A.hasOwnProperty(E.length))throw new Ve(`Function '${p}' called with an invalid number of arguments (${E.length}) - expects one of (${o[c].A})!`);return o[c].A[E.length].apply(this,E)},o[c].A=[],o[c].A[x.ga]=x}},oa=(o,c,p)=>{if(_.hasOwnProperty(o)){if(p===void 0||_[o].A!==void 0&&_[o].A[p]!==void 0)throw new Ve(`Cannot register public name '${o}' twice`);if(sa(_,o,o),_.hasOwnProperty(p))throw new Ve(`Cannot register multiple overloads of a function with the same number of arguments (${p})!`);_[o].A[p]=c}else _[o]=c,p!==void 0&&(_[o].Ic=p)},rf=o=>{if(o===void 0)return"_unknown";o=o.replace(/[^a-zA-Z0-9_]/g,"$");var c=o.charCodeAt(0);return 48<=c&&57>=c?`_${o}`:o};function sf(o,c,p,x,E,L,z,H){this.name=o,this.constructor=c,this.M=p,this.O=x,this.B=E,this.Nb=L,this.oa=z,this.Ib=H,this.ob=[]}var Gs=(o,c,p)=>{for(;c!==p;){if(!c.oa)throw new Ve(`Expected null or instance of ${p.name}, got an instance of ${c.name}`);o=c.oa(o),c=c.B}return o};function of(o,c){if(c===null){if(this.Ra)throw new Ve(`null is not a valid ${this.name}`);return 0}if(!c.g)throw new Ve(`Cannot pass "${ua(c)}" as a ${this.name}`);if(!c.g.o)throw new Ve(`Cannot pass deleted object as a pointer of type ${this.name}`);return Gs(c.g.o,c.g.u.i,this.i)}function af(o,c){if(c===null){if(this.Ra)throw new Ve(`null is not a valid ${this.name}`);if(this.wa){var p=this.Ta();return o!==null&&o.push(this.O,p),p}return 0}if(!c||!c.g)throw new Ve(`Cannot pass "${ua(c)}" as a ${this.name}`);if(!c.g.o)throw new Ve(`Cannot pass deleted object as a pointer of type ${this.name}`);if(!this.va&&c.g.u.va)throw new Ve(`Cannot convert argument of type ${c.g.J?c.g.J.name:c.g.u.name} to parameter type ${this.name}`);if(p=Gs(c.g.o,c.g.u.i,this.i),this.wa){if(c.g.F===void 0)throw new Ve("Passing raw pointer to smart pointer is illegal");switch(this.fc){case 0:if(c.g.J===this)p=c.g.F;else throw new Ve(`Cannot convert argument of type ${c.g.J?c.g.J.name:c.g.u.name} to parameter type ${this.name}`);break;case 1:p=c.g.F;break;case 2:if(c.g.J===this)p=c.g.F;else{var x=c.clone();p=this.bc(p,Sn(()=>x.delete())),o!==null&&o.push(this.O,p)}break;default:throw new Ve("Unsupporting sharing policy")}}return p}function lf(o,c){if(c===null){if(this.Ra)throw new Ve(`null is not a valid ${this.name}`);return 0}if(!c.g)throw new Ve(`Cannot pass "${ua(c)}" as a ${this.name}`);if(!c.g.o)throw new Ve(`Cannot pass deleted object as a pointer of type ${this.name}`);if(c.g.u.va)throw new Ve(`Cannot convert argument of type ${c.g.u.name} to parameter type ${this.name}`);return Gs(c.g.o,c.g.u.i,this.i)}function Hs(o,c,p,x,E,L,z,H,Y,Q,Me){this.name=o,this.i=c,this.Ra=p,this.va=x,this.wa=E,this.ac=L,this.fc=z,this.qb=H,this.Ta=Y,this.bc=Q,this.O=Me,E||c.B!==void 0?this.toWireType=af:(this.toWireType=x?of:lf,this.L=null)}var cc=(o,c,p)=>{if(!_.hasOwnProperty(o))throw new as("Replacing nonexistent public symbol");_[o].A!==void 0&&p!==void 0?_[o].A[p]=c:(_[o]=c,_[o].ga=p)},Ws=[],uc,aa=o=>{var c=Ws[o];return c||(o>=Ws.length&&(Ws.length=o+1),Ws[o]=c=uc.get(o)),c},cf=(o,c,p=[])=>(o.includes("j")?(o=o.replace(/p/g,"i"),c=(0,_["dynCall_"+o])(c,...p)):c=aa(c)(...p),c),uf=(o,c)=>(...p)=>cf(o,c,p),an=(o,c)=>{o=Ut(o);var p=o.includes("j")?uf(o,c):aa(c);if(typeof p!="function")throw new Ve(`unknown function pointer with signature ${o}: ${c}`);return p},hc,ai=(o,c)=>{function p(L){E[L]||Wi[L]||(ks[L]?ks[L].forEach(p):(x.push(L),E[L]=!0))}var x=[],E={};throw c.forEach(p),new hc(`${o}: `+x.map(oc).join([", "]))};function hf(o){for(var c=1;c<o.length;++c)if(o[c]!==null&&o[c].L===void 0)return!0;return!1}function Xs(o,c,p,x,E){var L=c.length;if(2>L)throw new Ve("argTypes array size mismatch! Must at least get return value and 'this' types!");var z=c[1]!==null&&p!==null,H=hf(c),Y=c[0].name!=="void",Q=L-2,Me=Array(Q),ze=[],qe=[];return ri(o,function(...J){if(J.length!==Q)throw new Ve(`function ${o} called with ${J.length} arguments, expected ${Q}`);if(qe.length=0,ze.length=z?2:1,ze[0]=E,z){var ye=c[1].toWireType(qe,this);ze[1]=ye}for(var Ae=0;Ae<Q;++Ae)Me[Ae]=c[Ae+2].toWireType(qe,J[Ae]),ze.push(Me[Ae]);if(J=x(...ze),H)ls(qe);else for(Ae=z?1:2;Ae<c.length;Ae++){var Je=Ae===1?ye:Me[Ae-2];c[Ae].L!==null&&c[Ae].L(Je)}return ye=Y?c[0].fromWireType(J):void 0,ye})}var js=(o,c)=>{for(var p=[],x=0;x<o;x++)p.push(q[c+4*x>>2]);return p},la=o=>{o=o.trim();const c=o.indexOf("(");return c!==-1?o.substr(0,c):o},dc=(o,c,p)=>{if(!(o instanceof Object))throw new Ve(`${p} with invalid "this": ${o}`);if(!(o instanceof c.i.constructor))throw new Ve(`${p} incompatible with "this" of type ${o.constructor.name}`);if(!o.g.o)throw new Ve(`cannot call emscripten binding method ${p} on deleted object`);return Gs(o.g.o,o.g.u.i,c.i)},ca=o=>{9<o&&--bn[o+1]===0&&(bn[o]=void 0,si.push(o))},df={name:"emscripten::val",fromWireType:o=>{var c=$t(o);return ca(o),c},toWireType:(o,c)=>Sn(c),argPackAdvance:8,readValueFromPointer:cs,L:null},ff=(o,c,p)=>{switch(c){case 1:return p?function(x){return this.fromWireType(le[x])}:function(x){return this.fromWireType(oe[x])};case 2:return p?function(x){return this.fromWireType(ue[x>>1])}:function(x){return this.fromWireType(we[x>>1])};case 4:return p?function(x){return this.fromWireType(ie[x>>2])}:function(x){return this.fromWireType(q[x>>2])};default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},ua=o=>{if(o===null)return"null";var c=typeof o;return c==="object"||c==="array"||c==="function"?o.toString():""+o},pf=(o,c)=>{switch(c){case 4:return function(p){return this.fromWireType(me[p>>2])};case 8:return function(p){return this.fromWireType(Ce[p>>3])};default:throw new TypeError(`invalid float width (${c}): ${o}`)}},mf=(o,c,p)=>{switch(c){case 1:return p?x=>le[x]:x=>oe[x];case 2:return p?x=>ue[x>>1]:x=>we[x>>1];case 4:return p?x=>ie[x>>2]:x=>q[x>>2];default:throw new TypeError(`invalid integer width (${c}): ${o}`)}},fc=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,gf=(o,c)=>{for(var p=o>>1,x=p+c/2;!(p>=x)&&we[p];)++p;if(p<<=1,32<p-o&&fc)return fc.decode(oe.subarray(o,p));for(p="",x=0;!(x>=c/2);++x){var E=ue[o+2*x>>1];if(E==0)break;p+=String.fromCharCode(E)}return p},_f=(o,c,p)=>{if(p??=2147483647,2>p)return 0;p-=2;var x=c;p=p<2*o.length?p/2:o.length;for(var E=0;E<p;++E)ue[c>>1]=o.charCodeAt(E),c+=2;return ue[c>>1]=0,c-x},vf=o=>2*o.length,yf=(o,c)=>{for(var p=0,x="";!(p>=c/4);){var E=ie[o+4*p>>2];if(E==0)break;++p,65536<=E?(E-=65536,x+=String.fromCharCode(55296|E>>10,56320|E&1023)):x+=String.fromCharCode(E)}return x},xf=(o,c,p)=>{if(p??=2147483647,4>p)return 0;var x=c;p=x+p-4;for(var E=0;E<o.length;++E){var L=o.charCodeAt(E);if(55296<=L&&57343>=L){var z=o.charCodeAt(++E);L=65536+((L&1023)<<10)|z&1023}if(ie[c>>2]=L,c+=4,c+4>p)break}return ie[c>>2]=0,c-x},Mf=o=>{for(var c=0,p=0;p<o.length;++p){var x=o.charCodeAt(p);55296<=x&&57343>=x&&++p,c+=4}return c},pc=(o,c,p)=>{var x=[];return o=o.toWireType(x,p),x.length&&(q[c>>2]=Sn(x)),o},bf={},mc=o=>{var c=bf[o];return c===void 0?Ut(o):c},ha=[],Sf=o=>{var c=ha.length;return ha.push(o),c},Ef=(o,c)=>{for(var p=Array(o),x=0;x<o;++x)p[x]=os(q[c+4*x>>2],"parameter "+x);return p},wf=Reflect.construct,us=o=>o%4===0&&(o%100!==0||o%400===0),Tf=[0,31,60,91,121,152,182,213,244,274,305,335],Af=[0,31,59,90,120,151,181,212,243,273,304,334],da=[],gc=o=>{o.yc=o.getExtension("WEBGL_draw_instanced_base_vertex_base_instance")},_c=o=>{o.Fc=o.getExtension("WEBGL_multi_draw_instanced_base_vertex_base_instance")},vc=o=>{var c="EXT_color_buffer_float EXT_conservative_depth EXT_disjoint_timer_query_webgl2 EXT_texture_norm16 NV_shader_noperspective_interpolation WEBGL_clip_cull_distance EXT_color_buffer_half_float EXT_depth_clamp EXT_float_blend EXT_texture_compression_bptc EXT_texture_compression_rgtc EXT_texture_filter_anisotropic KHR_parallel_shader_compile OES_texture_float_linear WEBGL_blend_func_extended WEBGL_compressed_texture_astc WEBGL_compressed_texture_etc WEBGL_compressed_texture_etc1 WEBGL_compressed_texture_s3tc WEBGL_compressed_texture_s3tc_srgb WEBGL_debug_renderer_info WEBGL_debug_shaders WEBGL_lose_context WEBGL_multi_draw".split(" ");return(o.getSupportedExtensions()||[]).filter(p=>c.includes(p))},yc=1,hs=[],Gn=[],qs=[],ds=[],dr=[],Xi=[],Ys=[],Ht=[],xc={},fa=4,Mc=0,$s=o=>{for(var c=yc++,p=o.length;p<c;p++)o[p]=null;return c},fs=(o,c,p,x)=>{for(var E=0;E<o;E++){var L=pe[p](),z=L&&$s(x);L?(L.name=z,x[z]=L):Kt||=1282,ie[c+4*E>>2]=z}},Rf=(o,c)=>{var p=$s(Ht),x={handle:p,attributes:c,version:c.Ec,C:o};return o.canvas&&(o.canvas.zb=x),Ht[p]=x,(typeof c.Jb>"u"||c.Jb)&&Cf(x),p},pa=o=>(li=Ht[o],_.wc=pe=li?.C,!(o&&!pe)),Cf=o=>{if(o||=li,!o.Tb){o.Tb=!0;var c=o.C;gc(c),_c(c),2<=o.version&&(c.cb=c.getExtension("EXT_disjoint_timer_query_webgl2")),(2>o.version||!c.cb)&&(c.cb=c.getExtension("EXT_disjoint_timer_query")),c.Zb=c.getExtension("WEBGL_multi_draw"),vc(c).forEach(p=>{p.includes("lose_context")||p.includes("debug")||c.getExtension(p)})}},Kt,li,ma={},bc=()=>{if(!ga){var o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:A||"./this.program"},c;for(c in ma)ma[c]===void 0?delete o[c]:o[c]=ma[c];var p=[];for(c in o)p.push(`${c}=${o[c]}`);ga=p}return ga},ga,_a=[];function Sc(){var o=vc(pe);return o=o.concat(o.map(c=>"GL_"+c))}var Pf=(o,c)=>{if(c){var p=void 0;switch(o){case 36346:p=1;break;case 36344:return;case 34814:case 36345:p=0;break;case 34466:var x=pe.getParameter(34467);p=x?x.length:0;break;case 33309:if(2>li.version){Kt||=1282;return}p=Sc().length;break;case 33307:case 33308:if(2>li.version){Kt||=1280;return}p=o==33307?3:0}if(p===void 0)switch(x=pe.getParameter(o),typeof x){case"number":p=x;break;case"boolean":p=x?1:0;break;case"string":Kt||=1280;return;case"object":if(x===null)switch(o){case 34964:case 35725:case 34965:case 36006:case 36007:case 32873:case 34229:case 36662:case 36663:case 35053:case 35055:case 36010:case 35097:case 35869:case 32874:case 36389:case 35983:case 35368:case 34068:p=0;break;default:Kt||=1280;return}else{if(x instanceof Float32Array||x instanceof Uint32Array||x instanceof Int32Array||x instanceof Array){for(o=0;o<x.length;++o)ie[c+4*o>>2]=x[o];return}try{p=x.name|0}catch(E){Kt||=1280,O(`GL_INVALID_ENUM in glGet0v: Unknown object returned from WebGL getParameter(${o})! (error: ${E})`);return}}break;default:Kt||=1280,O(`GL_INVALID_ENUM in glGet0v: Native code calling glGet0v(${o}) and it returns ${x} of type ${typeof x}!`);return}ie[c>>2]=p}else Kt||=1281},Ks=o=>{var c=xe(o)+1,p=Js(c);return p&&De(o,oe,p,c),p},Ec=o=>o.slice(-1)=="]"&&o.lastIndexOf("["),va=o=>(o-=5120,o==0?le:o==1?oe:o==2?ue:o==4?ie:o==6?me:o==5||o==28922||o==28520||o==30779||o==30782?q:we),wc=[31,29,31,30,31,30,31,31,30,31,30,31],Tc=[31,28,31,30,31,30,31,31,30,31,30,31],Ac=(o,c,p,x)=>{function E(J,ye,Ae){for(J=typeof J=="number"?J.toString():J||"";J.length<ye;)J=Ae[0]+J;return J}function L(J,ye){return E(J,ye,"0")}function z(J,ye){function Ae(ot){return 0>ot?-1:0<ot?1:0}var Je;return(Je=Ae(J.getFullYear()-ye.getFullYear()))===0&&(Je=Ae(J.getMonth()-ye.getMonth()))===0&&(Je=Ae(J.getDate()-ye.getDate())),Je}function H(J){switch(J.getDay()){case 0:return new Date(J.getFullYear()-1,11,29);case 1:return J;case 2:return new Date(J.getFullYear(),0,3);case 3:return new Date(J.getFullYear(),0,2);case 4:return new Date(J.getFullYear(),0,1);case 5:return new Date(J.getFullYear()-1,11,31);case 6:return new Date(J.getFullYear()-1,11,30)}}function Y(J){var ye=J.ca;for(J=new Date(new Date(J.da+1900,0,1).getTime());0<ye;){var Ae=J.getMonth(),Je=(us(J.getFullYear())?wc:Tc)[Ae];if(ye>Je-J.getDate())ye-=Je-J.getDate()+1,J.setDate(1),11>Ae?J.setMonth(Ae+1):(J.setMonth(0),J.setFullYear(J.getFullYear()+1));else{J.setDate(J.getDate()+ye);break}}return Ae=new Date(J.getFullYear()+1,0,4),ye=H(new Date(J.getFullYear(),0,4)),Ae=H(Ae),0>=z(ye,J)?0>=z(Ae,J)?J.getFullYear()+1:J.getFullYear():J.getFullYear()-1}var Q=q[x+40>>2];x={jc:ie[x>>2],ic:ie[x+4>>2],Ha:ie[x+8>>2],Va:ie[x+12>>2],Ia:ie[x+16>>2],da:ie[x+20>>2],R:ie[x+24>>2],ca:ie[x+28>>2],Lc:ie[x+32>>2],hc:ie[x+36>>2],kc:Q&&Q?he(oe,Q):""},p=p?he(oe,p):"",Q={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"};for(var Me in Q)p=p.replace(new RegExp(Me,"g"),Q[Me]);var ze="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),qe="January February March April May June July August September October November December".split(" ");Q={"%a":J=>ze[J.R].substring(0,3),"%A":J=>ze[J.R],"%b":J=>qe[J.Ia].substring(0,3),"%B":J=>qe[J.Ia],"%C":J=>L((J.da+1900)/100|0,2),"%d":J=>L(J.Va,2),"%e":J=>E(J.Va,2," "),"%g":J=>Y(J).toString().substring(2),"%G":Y,"%H":J=>L(J.Ha,2),"%I":J=>(J=J.Ha,J==0?J=12:12<J&&(J-=12),L(J,2)),"%j":J=>{for(var ye=0,Ae=0;Ae<=J.Ia-1;ye+=(us(J.da+1900)?wc:Tc)[Ae++]);return L(J.Va+ye,3)},"%m":J=>L(J.Ia+1,2),"%M":J=>L(J.ic,2),"%n":()=>`
`,"%p":J=>0<=J.Ha&&12>J.Ha?"AM":"PM","%S":J=>L(J.jc,2),"%t":()=>"	","%u":J=>J.R||7,"%U":J=>L(Math.floor((J.ca+7-J.R)/7),2),"%V":J=>{var ye=Math.floor((J.ca+7-(J.R+6)%7)/7);if(2>=(J.R+371-J.ca-2)%7&&ye++,ye)ye==53&&(Ae=(J.R+371-J.ca)%7,Ae==4||Ae==3&&us(J.da)||(ye=1));else{ye=52;var Ae=(J.R+7-J.ca-1)%7;(Ae==4||Ae==5&&us(J.da%400-1))&&ye++}return L(ye,2)},"%w":J=>J.R,"%W":J=>L(Math.floor((J.ca+7-(J.R+6)%7)/7),2),"%y":J=>(J.da+1900).toString().substring(2),"%Y":J=>J.da+1900,"%z":J=>{J=J.hc;var ye=0<=J;return J=Math.abs(J)/60,(ye?"+":"-")+("0000"+(J/60*100+J%60)).slice(-4)},"%Z":J=>J.kc,"%%":()=>"%"},p=p.replace(/%%/g,"\0\0");for(Me in Q)p.includes(Me)&&(p=p.replace(new RegExp(Me,"g"),Q[Me](x)));return p=p.replace(/\0\0/g,"%"),Me=nt(p,!1),Me.length>c?0:(le.set(Me,o),Me.length-1)};[44].forEach(o=>{ts[o]=new ke(o),ts[o].stack="<generic error, no stack>"}),At=Array(4096),Qe(Ee,"/"),rt("/tmp"),rt("/home"),rt("/home/web_user"),(function(){rt("/dev"),Ye(259,{read:()=>0,write:(x,E,L,z)=>z}),st("/dev/null",259),ve(1280,Pe),ve(1536,Re),st("/dev/tty",1280),st("/dev/tty1",1536);var o=new Uint8Array(1024),c=0,p=()=>(c===0&&(c=G(o).byteLength),o[--c]);wt("random",p),wt("urandom",p),rt("/dev/shm"),rt("/dev/shm/tmp")})(),(function(){rt("/proc");var o=rt("/proc/self");rt("/proc/self/fd"),Qe({U(){var c=Us(o,"fd",16895,73);return c.j={la(p,x){var E=ee(+x);return p={parent:null,U:{kb:"fake"},j:{ma:()=>E.path}},p.parent=p}},c}},"/proc/self/fd")})(),Ve=_.BindingError=class extends Error{constructor(o){super(o),this.name="BindingError"}},bn.push(0,1,void 0,1,null,1,!0,1,!1,1),_.count_emval_handles=()=>bn.length/2-5-si.length,cr=_.PureVirtualError=dn("PureVirtualError");for(var Rc=Array(256),Zs=0;256>Zs;++Zs)Rc[Zs]=String.fromCharCode(Zs);Fs=Rc,_.getInheritedInstanceCount=()=>Object.keys(oi).length,_.getLiveInheritedInstances=()=>{var o=[],c;for(c in oi)oi.hasOwnProperty(c)&&o.push(oi[c]);return o},_.flushPendingDeletes=ta,_.setDelayFunction=o=>{ss=o,rs.length&&ss&&ss(ta)},as=_.InternalError=class extends Error{constructor(o){super(o),this.name="InternalError"}},Object.assign(Vs.prototype,{isAliasOf:function(o){if(!(this instanceof Vs&&o instanceof Vs))return!1;var c=this.g.u.i,p=this.g.o;o.g=o.g;var x=o.g.u.i;for(o=o.g.o;c.B;)p=c.oa(p),c=c.B;for(;x.B;)o=x.oa(o),x=x.B;return c===x&&p===o},clone:function(){if(this.g.o||ra(this),this.g.ja)return this.g.count.value+=1,this;var o=ur,c=Object,p=c.create,x=Object.getPrototypeOf(this),E=this.g;return o=o(p.call(c,x,{g:{value:{count:E.count,ha:E.ha,ja:E.ja,o:E.o,u:E.u,F:E.F,J:E.J}}})),o.g.count.value+=1,o.g.ha=!1,o},delete(){if(this.g.o||ra(this),this.g.ha&&!this.g.ja)throw new Ve("Object already scheduled for deletion");Os(this);var o=this.g;--o.count.value,o.count.value===0&&(o.F?o.J.O(o.F):o.u.i.O(o.o)),this.g.ja||(this.g.F=void 0,this.g.o=void 0)},isDeleted:function(){return!this.g.o},deleteLater:function(){if(this.g.o||ra(this),this.g.ha&&!this.g.ja)throw new Ve("Object already scheduled for deletion");return rs.push(this),rs.length===1&&ss&&ss(ta),this.g.ha=!0,this}}),Object.assign(Hs.prototype,{Ob(o){return this.qb&&(o=this.qb(o)),o},bb(o){this.O?.(o)},argPackAdvance:8,readValueFromPointer:cs,fromWireType:function(o){function c(){return this.wa?Bs(this.i.M,{u:this.ac,o:p,J:this,F:o}):Bs(this.i.M,{u:this,o})}var p=this.Ob(o);if(!p)return this.bb(o),null;var x=tf(this.i,p);if(x!==void 0)return x.g.count.value===0?(x.g.o=p,x.g.F=o,x.clone()):(x=x.clone(),this.bb(o),x);if(x=this.i.Nb(p),x=lc[x],!x)return c.call(this);x=this.va?x.Gb:x.pointerType;var E=ac(p,this.i,x.i);return E===null?c.call(this):this.wa?Bs(x.i.M,{u:x,o:E,J:this,F:o}):Bs(x.i.M,{u:x,o:E})}}),hc=_.UnboundTypeError=dn("UnboundTypeError");for(var pe,ya=0;32>ya;++ya)_a.push(Array(ya));var Cc={__syscall_fcntl64:function(o,c,p){Mn=p;try{var x=ee(o);switch(c){case 0:var E=Ue();if(0>E)break;for(;bt[E];)E++;return se(x,E).W;case 1:case 2:return 0;case 3:return x.flags;case 4:return E=Ue(),x.flags|=E,0;case 12:return E=Ue(),ue[E+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(L){if(typeof Vn>"u"||L.name!=="ErrnoError")throw L;return-L.$}},__syscall_ioctl:function(o,c,p){Mn=p;try{var x=ee(o);switch(c){case 21509:return x.s?0:-59;case 21505:if(!x.s)return-59;if(x.s.V.Vb){o=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var E=Ue();ie[E>>2]=25856,ie[E+4>>2]=5,ie[E+8>>2]=191,ie[E+12>>2]=35387;for(var L=0;32>L;L++)le[E+L+17]=o[L]||0}return 0;case 21510:case 21511:case 21512:return x.s?0:-59;case 21506:case 21507:case 21508:if(!x.s)return-59;if(x.s.V.Wb)for(E=Ue(),o=[],L=0;32>L;L++)o.push(le[E+L+17]);return 0;case 21519:return x.s?(E=Ue(),ie[E>>2]=0):-59;case 21520:return x.s?-28:-59;case 21531:if(E=Ue(),!x.m.Ub)throw new ke(59);return x.m.Ub(x,c,E);case 21523:return x.s?(x.s.V.Xb&&(L=[24,80],E=Ue(),ue[E>>1]=L[0],ue[E+2>>1]=L[1]),0):-59;case 21524:return x.s?0:-59;case 21515:return x.s?0:-59;default:return-28}}catch(z){if(typeof Vn>"u"||z.name!=="ErrnoError")throw z;return-z.$}},__syscall_openat:function(o,c,p,x){Mn=x;try{c=c?he(oe,c):"";var E=c;if(E.charAt(0)==="/")c=E;else{var L=o===-100?"/":ee(o).path;if(E.length==0)throw new ke(44);c=S(L+"/"+E)}var z=x?Ue():0;return Yt(c,p,z).W}catch(H){if(typeof Vn>"u"||H.name!=="ErrnoError")throw H;return-H.$}},_abort_js:()=>{Ct("")},_embind_create_inheriting_constructor:(o,c,p)=>{o=Ut(o),c=os(c,"wrapper"),p=$t(p);var x=c.i,E=x.M,L=x.B.M,z=x.B.constructor;return o=ri(o,function(...H){x.B.ob.forEach((function(Y){if(this[Y]===L[Y])throw new cr(`Pure virtual function ${Y} must be implemented in JavaScript`)}).bind(this)),Object.defineProperty(this,"__parent",{value:E}),this.__construct(...H)}),E.__construct=function(...H){if(this===E)throw new Ve("Pass correct 'this' to __construct");H=z.implement(this,...H),Os(H);var Y=H.g;if(H.notifyOnDestruction(),Y.ja=!0,Object.defineProperties(this,{g:{value:Y}}),ur(this),H=Y.o,H=na(x,H),oi.hasOwnProperty(H))throw new Ve(`Tried to register registered instance: ${H}`);oi[H]=this},E.__destruct=function(){if(this===E)throw new Ve("Pass correct 'this' to __destruct");Os(this);var H=this.g.o;if(H=na(x,H),oi.hasOwnProperty(H))delete oi[H];else throw new Ve(`Tried to unregister unregistered instance: ${H}`)},o.prototype=Object.create(E),Object.assign(o.prototype,p),Sn(o)},_embind_finalize_value_object:o=>{var c=zs[o];delete zs[o];var p=c.Ta,x=c.O,E=c.eb,L=E.map(z=>z.Rb).concat(E.map(z=>z.dc));En([o],L,z=>{var H={};return E.forEach((Y,Q)=>{var Me=z[Q],ze=Y.Pb,qe=Y.Qb,J=z[Q+E.length],ye=Y.cc,Ae=Y.ec;H[Y.Lb]={read:Je=>Me.fromWireType(ze(qe,Je)),write:(Je,ot)=>{var dt=[];ye(Ae,Je,J.toWireType(dt,ot)),ls(dt)}}}),[{name:c.name,fromWireType:Y=>{var Q={},Me;for(Me in H)Q[Me]=H[Me].read(Y);return x(Y),Q},toWireType:(Y,Q)=>{for(var Me in H)if(!(Me in Q))throw new TypeError(`Missing field: "${Me}"`);var ze=p();for(Me in H)H[Me].write(ze,Q[Me]);return Y!==null&&Y.push(x,ze),ze},argPackAdvance:8,readValueFromPointer:cs,L:x}]})},_embind_register_bigint:()=>{},_embind_register_bool:(o,c,p,x)=>{c=Ut(c),Yn(o,{name:c,fromWireType:function(E){return!!E},toWireType:function(E,L){return L?p:x},argPackAdvance:8,readValueFromPointer:function(E){return this.fromWireType(oe[E])},L:null})},_embind_register_class:(o,c,p,x,E,L,z,H,Y,Q,Me,ze,qe)=>{Me=Ut(Me),L=an(E,L),H&&=an(z,H),Q&&=an(Y,Q),qe=an(ze,qe);var J=rf(Me);oa(J,function(){ai(`Cannot construct ${Me} due to unbound types`,[x])}),En([o,c,p],x?[x]:[],ye=>{if(ye=ye[0],x)var Ae=ye.i,Je=Ae.M;else Je=Vs.prototype;ye=ri(Me,function(...Nt){if(Object.getPrototypeOf(this)!==ot)throw new Ve("Use 'new' to construct "+Me);if(dt.Z===void 0)throw new Ve(Me+" has no accessible constructor");var Ft=dt.Z[Nt.length];if(Ft===void 0)throw new Ve(`Tried to invoke ctor of ${Me} with invalid number of parameters (${Nt.length}) - expected (${Object.keys(dt.Z).toString()}) parameters instead!`);return Ft.apply(this,Nt)});var ot=Object.create(Je,{constructor:{value:ye}});ye.prototype=ot;var dt=new sf(Me,ye,ot,qe,Ae,L,H,Q);if(dt.B){var yt;(yt=dt.B).pa??(yt.pa=[]),dt.B.pa.push(dt)}return Ae=new Hs(Me,dt,!0,!1,!1),yt=new Hs(Me+"*",dt,!1,!1,!1),Je=new Hs(Me+" const*",dt,!1,!0,!1),lc[o]={pointerType:yt,Gb:Je},cc(J,ye),[Ae,yt,Je]})},_embind_register_class_class_function:(o,c,p,x,E,L,z)=>{var H=js(p,x);c=Ut(c),c=la(c),L=an(E,L),En([],[o],Y=>{function Q(){ai(`Cannot call ${Me} due to unbound types`,H)}Y=Y[0];var Me=`${Y.name}.${c}`;c.startsWith("@@")&&(c=Symbol[c.substring(2)]);var ze=Y.i.constructor;return ze[c]===void 0?(Q.ga=p-1,ze[c]=Q):(sa(ze,c,Me),ze[c].A[p-1]=Q),En([],H,qe=>{if(qe=Xs(Me,[qe[0],null].concat(qe.slice(1)),null,L,z),ze[c].A===void 0?(qe.ga=p-1,ze[c]=qe):ze[c].A[p-1]=qe,Y.i.pa)for(const J of Y.i.pa)J.constructor.hasOwnProperty(c)||(J.constructor[c]=qe);return[]}),[]})},_embind_register_class_class_property:(o,c,p,x,E,L,z,H)=>{c=Ut(c),L=an(E,L),En([],[o],Y=>{Y=Y[0];var Q=`${Y.name}.${c}`,Me={get(){ai(`Cannot access ${Q} due to unbound types`,[p])},enumerable:!0,configurable:!0};return Me.set=H?()=>{ai(`Cannot access ${Q} due to unbound types`,[p])}:()=>{throw new Ve(`${Q} is a read-only property`)},Object.defineProperty(Y.i.constructor,c,Me),En([],[p],ze=>{ze=ze[0];var qe={get(){return ze.fromWireType(L(x))},enumerable:!0};return H&&(H=an(z,H),qe.set=J=>{var ye=[];H(x,ze.toWireType(ye,J)),ls(ye)}),Object.defineProperty(Y.i.constructor,c,qe),[]}),[]})},_embind_register_class_constructor:(o,c,p,x,E,L)=>{var z=js(c,p);E=an(x,E),En([],[o],H=>{H=H[0];var Y=`constructor ${H.name}`;if(H.i.Z===void 0&&(H.i.Z=[]),H.i.Z[c-1]!==void 0)throw new Ve(`Cannot register multiple constructors with identical number of parameters (${c-1}) for class '${H.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return H.i.Z[c-1]=()=>{ai(`Cannot construct ${H.name} due to unbound types`,z)},En([],z,Q=>(Q.splice(1,0,null),H.i.Z[c-1]=Xs(Y,Q,null,E,L),[])),[]})},_embind_register_class_function:(o,c,p,x,E,L,z,H)=>{var Y=js(p,x);c=Ut(c),c=la(c),L=an(E,L),En([],[o],Q=>{function Me(){ai(`Cannot call ${ze} due to unbound types`,Y)}Q=Q[0];var ze=`${Q.name}.${c}`;c.startsWith("@@")&&(c=Symbol[c.substring(2)]),H&&Q.i.ob.push(c);var qe=Q.i.M,J=qe[c];return J===void 0||J.A===void 0&&J.className!==Q.name&&J.ga===p-2?(Me.ga=p-2,Me.className=Q.name,qe[c]=Me):(sa(qe,c,ze),qe[c].A[p-2]=Me),En([],Y,ye=>(ye=Xs(ze,ye,Q,L,z),qe[c].A===void 0?(ye.ga=p-2,qe[c]=ye):qe[c].A[p-2]=ye,[])),[]})},_embind_register_class_property:(o,c,p,x,E,L,z,H,Y,Q)=>{c=Ut(c),E=an(x,E),En([],[o],Me=>{Me=Me[0];var ze=`${Me.name}.${c}`,qe={get(){ai(`Cannot access ${ze} due to unbound types`,[p,z])},enumerable:!0,configurable:!0};return qe.set=Y?()=>ai(`Cannot access ${ze} due to unbound types`,[p,z]):()=>{throw new Ve(ze+" is a read-only property")},Object.defineProperty(Me.i.M,c,qe),En([],Y?[p,z]:[p],J=>{var ye=J[0],Ae={get(){var ot=dc(this,Me,ze+" getter");return ye.fromWireType(E(L,ot))},enumerable:!0};if(Y){Y=an(H,Y);var Je=J[1];Ae.set=function(ot){var dt=dc(this,Me,ze+" setter"),yt=[];Y(Q,dt,Je.toWireType(yt,ot)),ls(yt)}}return Object.defineProperty(Me.i.M,c,Ae),[]}),[]})},_embind_register_emval:o=>Yn(o,df),_embind_register_enum:(o,c,p,x)=>{function E(){}c=Ut(c),E.values={},Yn(o,{name:c,constructor:E,fromWireType:function(L){return this.constructor.values[L]},toWireType:(L,z)=>z.value,argPackAdvance:8,readValueFromPointer:ff(c,p,x),L:null}),oa(c,E)},_embind_register_enum_value:(o,c,p)=>{var x=os(o,"enum");c=Ut(c),o=x.constructor,x=Object.create(x.constructor.prototype,{value:{value:p},constructor:{value:ri(`${x.name}_${c}`,function(){})}}),o.values[p]=x,o[c]=x},_embind_register_float:(o,c,p)=>{c=Ut(c),Yn(o,{name:c,fromWireType:x=>x,toWireType:(x,E)=>E,argPackAdvance:8,readValueFromPointer:pf(c,p),L:null})},_embind_register_function:(o,c,p,x,E,L)=>{var z=js(c,p);o=Ut(o),o=la(o),E=an(x,E),oa(o,function(){ai(`Cannot call ${o} due to unbound types`,z)},c-1),En([],z,H=>(cc(o,Xs(o,[H[0],null].concat(H.slice(1)),null,E,L),c-1),[]))},_embind_register_integer:(o,c,p,x,E)=>{if(c=Ut(c),E===-1&&(E=4294967295),E=H=>H,x===0){var L=32-8*p;E=H=>H<<L>>>L}var z=c.includes("unsigned")?function(H,Y){return Y>>>0}:function(H,Y){return Y};Yn(o,{name:c,fromWireType:E,toWireType:z,argPackAdvance:8,readValueFromPointer:mf(c,p,x!==0),L:null})},_embind_register_memory_view:(o,c,p)=>{function x(L){return new E(le.buffer,q[L+4>>2],q[L>>2])}var E=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][c];p=Ut(p),Yn(o,{name:p,fromWireType:x,argPackAdvance:8,readValueFromPointer:x},{Sb:!0})},_embind_register_std_string:(o,c)=>{c=Ut(c);var p=c==="std::string";Yn(o,{name:c,fromWireType:function(x){var E=q[x>>2],L=x+4;if(p)for(var z=L,H=0;H<=E;++H){var Y=L+H;if(H==E||oe[Y]==0){if(z=z?he(oe,z,Y-z):"",Q===void 0)var Q=z;else Q+="\0",Q+=z;z=Y+1}}else{for(Q=Array(E),H=0;H<E;++H)Q[H]=String.fromCharCode(oe[L+H]);Q=Q.join("")}return ci(x),Q},toWireType:function(x,E){E instanceof ArrayBuffer&&(E=new Uint8Array(E));var L=typeof E=="string";if(!(L||E instanceof Uint8Array||E instanceof Uint8ClampedArray||E instanceof Int8Array))throw new Ve("Cannot pass non-string to std::string");var z=p&&L?xe(E):E.length,H=Js(4+z+1),Y=H+4;if(q[H>>2]=z,p&&L)De(E,oe,Y,z+1);else if(L)for(L=0;L<z;++L){var Q=E.charCodeAt(L);if(255<Q)throw ci(Y),new Ve("String has UTF-16 code units that do not fit in 8 bits");oe[Y+L]=Q}else for(L=0;L<z;++L)oe[Y+L]=E[L];return x!==null&&x.push(ci,H),H},argPackAdvance:8,readValueFromPointer:cs,L(x){ci(x)}})},_embind_register_std_wstring:(o,c,p)=>{if(p=Ut(p),c===2)var x=gf,E=_f,L=vf,z=H=>we[H>>1];else c===4&&(x=yf,E=xf,L=Mf,z=H=>q[H>>2]);Yn(o,{name:p,fromWireType:H=>{for(var Y=q[H>>2],Q,Me=H+4,ze=0;ze<=Y;++ze){var qe=H+4+ze*c;(ze==Y||z(qe)==0)&&(Me=x(Me,qe-Me),Q===void 0?Q=Me:(Q+="\0",Q+=Me),Me=qe+c)}return ci(H),Q},toWireType:(H,Y)=>{if(typeof Y!="string")throw new Ve(`Cannot pass non-string to C++ string type ${p}`);var Q=L(Y),Me=Js(4+Q+c);return q[Me>>2]=Q/c,E(Y,Me+4,Q+c),H!==null&&H.push(ci,Me),Me},argPackAdvance:8,readValueFromPointer:cs,L(H){ci(H)}})},_embind_register_value_object:(o,c,p,x,E,L)=>{zs[o]={name:Ut(c),Ta:an(p,x),O:an(E,L),eb:[]}},_embind_register_value_object_field:(o,c,p,x,E,L,z,H,Y,Q)=>{zs[o].eb.push({Lb:Ut(c),Rb:p,Pb:an(x,E),Qb:L,dc:z,cc:an(H,Y),ec:Q})},_embind_register_void:(o,c)=>{c=Ut(c),Yn(o,{Dc:!0,name:c,argPackAdvance:0,fromWireType:()=>{},toWireType:()=>{}})},_emscripten_get_now_is_monotonic:()=>1,_emscripten_memcpy_js:(o,c,p)=>oe.copyWithin(o,c,c+p),_emscripten_throw_longjmp:()=>{throw 1/0},_emval_as:(o,c,p)=>(o=$t(o),c=os(c,"emval::as"),pc(c,p,o)),_emval_call_method:(o,c,p,x,E)=>(o=ha[o],c=$t(c),p=mc(p),o(c,c[p],x,E)),_emval_decref:ca,_emval_get_method_caller:(o,c,p)=>{var x=Ef(o,c),E=x.shift();o--;var L=Array(o);return c=`methodCaller<(${x.map(z=>z.name).join(", ")}) => ${E.name}>`,Sf(ri(c,(z,H,Y,Q)=>{for(var Me=0,ze=0;ze<o;++ze)L[ze]=x[ze].readValueFromPointer(Q+Me),Me+=x[ze].argPackAdvance;return z=p===1?wf(H,L):H.apply(z,L),pc(E,Y,z)}))},_emval_get_property:(o,c)=>(o=$t(o),c=$t(c),Sn(o[c])),_emval_incref:o=>{9<o&&(bn[o+1]+=1)},_emval_new_array:()=>Sn([]),_emval_new_cstring:o=>Sn(mc(o)),_emval_new_object:()=>Sn({}),_emval_run_destructors:o=>{var c=$t(o);ls(c),ca(o)},_emval_set_property:(o,c,p)=>{o=$t(o),c=$t(c),p=$t(p),o[c]=p},_emval_take_value:(o,c)=>(o=os(o,"_emval_take_value"),o=o.readValueFromPointer(c),Sn(o)),_gmtime_js:function(o,c,p){o=new Date(1e3*(c+2097152>>>0<4194305-!!o?(o>>>0)+4294967296*c:NaN)),ie[p>>2]=o.getUTCSeconds(),ie[p+4>>2]=o.getUTCMinutes(),ie[p+8>>2]=o.getUTCHours(),ie[p+12>>2]=o.getUTCDate(),ie[p+16>>2]=o.getUTCMonth(),ie[p+20>>2]=o.getUTCFullYear()-1900,ie[p+24>>2]=o.getUTCDay(),ie[p+28>>2]=(o.getTime()-Date.UTC(o.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(o,c,p){o=new Date(1e3*(c+2097152>>>0<4194305-!!o?(o>>>0)+4294967296*c:NaN)),ie[p>>2]=o.getSeconds(),ie[p+4>>2]=o.getMinutes(),ie[p+8>>2]=o.getHours(),ie[p+12>>2]=o.getDate(),ie[p+16>>2]=o.getMonth(),ie[p+20>>2]=o.getFullYear()-1900,ie[p+24>>2]=o.getDay(),ie[p+28>>2]=(us(o.getFullYear())?Tf:Af)[o.getMonth()]+o.getDate()-1|0,ie[p+36>>2]=-(60*o.getTimezoneOffset()),c=new Date(o.getFullYear(),6,1).getTimezoneOffset();var x=new Date(o.getFullYear(),0,1).getTimezoneOffset();ie[p+32>>2]=(c!=x&&o.getTimezoneOffset()==Math.min(x,c))|0},_tzset_js:(o,c,p,x)=>{var E=new Date().getFullYear(),L=new Date(E,0,1),z=new Date(E,6,1);E=L.getTimezoneOffset();var H=z.getTimezoneOffset();q[o>>2]=60*Math.max(E,H),ie[c>>2]=+(E!=H),o=Y=>Y.toLocaleTimeString(void 0,{hour12:!1,timeZoneName:"short"}).split(" ")[1],L=o(L),z=o(z),H<E?(De(L,oe,p,17),De(z,oe,x,17)):(De(L,oe,x,17),De(z,oe,p,17))},beginPixelLocalStorageWEBGL:function(o,c,p){(o=Ht[o].C.ba)&&o.beginPixelLocalStorageWEBGL(_.HEAPU32.subarray(p,p+c))},decode_image:function(o,c,p){var x=_.images;x||(x=new Map,_.images=x);var E=new Image;x.set(o,E),c=_.HEAP8.subarray(c,c+p),p=new Uint8Array(p),p.set(c),E.src=URL.createObjectURL(new Blob([p],{type:"image/png"})),E.onload=function(){_._setWebImage(o,E.width,E.height)}},delete_image:function(o){var c=_.images;c&&c.get(o)&&c.delete(o)},emscripten_asm_const_int:(o,c,p)=>{da.length=0;for(var x;x=oe[c++];){var E=x!=105;E&=x!=112,p+=E&&p%8?4:0,da.push(x==112?q[p>>2]:x==105?ie[p>>2]:Ce[p>>3]),p+=E?8:4}return be[o](...da)},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:o=>{var c=oe.length;if(o>>>=0,2147483648<o)return!1;for(var p=1;4>=p;p*=2){var x=c*(1+.2/p);x=Math.min(x,o+100663296);var E=Math;x=Math.max(o,x);e:{E=(E.min.call(E,2147483648,x+(65536-x%65536)%65536)-re.buffer.byteLength+65535)/65536;try{re.grow(E),We();var L=1;break e}catch{}L=void 0}if(L)return!0}return!1},emscripten_webgl_enable_extension:(o,c)=>(o=Ht[o],c=c?he(oe,c):"",c.startsWith("GL_")&&(c=c.substr(3)),c=="WEBGL_draw_instanced_base_vertex_base_instance"&&gc(pe),c=="WEBGL_multi_draw_instanced_base_vertex_base_instance"&&_c(pe),c=="WEBGL_multi_draw"&&(pe.Zb=pe.getExtension("WEBGL_multi_draw")),!!o.C.getExtension(c)),emscripten_webgl_get_current_context:()=>li?li.handle:0,emscripten_webgl_make_context_current:o=>pa(o)?0:-5,enable_WEBGL_provoking_vertex:function(o){return o=Ht[o].C,o.pb=o.getExtension("WEBGL_provoking_vertex"),!!o.pb},enable_WEBGL_shader_pixel_local_storage_coherent:function(o){return o=Ht[o].C,o.ba=o.getExtension("WEBGL_shader_pixel_local_storage"),!(!o.ba||!o.ba.isCoherent())},endPixelLocalStorageWEBGL:function(o,c,p){(o=Ht[o].C.ba)&&o.endPixelLocalStorageWEBGL(_.HEAPU32.subarray(p,p+c))},environ_get:(o,c)=>{var p=0;return bc().forEach((x,E)=>{var L=c+p;for(E=q[o+4*E>>2]=L,L=0;L<x.length;++L)le[E++]=x.charCodeAt(L);le[E]=0,p+=x.length+1}),0},environ_sizes_get:(o,c)=>{var p=bc();q[o>>2]=p.length;var x=0;return p.forEach(E=>x+=E.length+1),q[c>>2]=x,0},fd_close:function(o){try{var c=ee(o);if(c.W===null)throw new ke(8);c.Qa&&(c.Qa=null);try{c.m.close&&c.m.close(c)}catch(p){throw p}finally{bt[c.W]=null}return c.W=null,0}catch(p){if(typeof Vn>"u"||p.name!=="ErrnoError")throw p;return p.$}},fd_read:function(o,c,p,x){try{e:{var E=ee(o);o=c;for(var L,z=c=0;z<p;z++){var H=q[o>>2],Y=q[o+4>>2];o+=8;var Q=E,Me=L,ze=le;if(0>Y||0>Me)throw new ke(28);if(Q.W===null)throw new ke(8);if((Q.flags&2097155)===1)throw new ke(8);if((Q.node.mode&61440)===16384)throw new ke(31);if(!Q.m.read)throw new ke(28);var qe=typeof Me<"u";if(!qe)Me=Q.position;else if(!Q.seekable)throw new ke(70);var J=Q.m.read(Q,ze,H,Y,Me);qe||(Q.position+=J);var ye=J;if(0>ye){var Ae=-1;break e}if(c+=ye,ye<Y)break;typeof L<"u"&&(L+=ye)}Ae=c}return q[x>>2]=Ae,0}catch(Je){if(typeof Vn>"u"||Je.name!=="ErrnoError")throw Je;return Je.$}},fd_seek:function(o,c,p,x,E){c=p+2097152>>>0<4194305-!!c?(c>>>0)+4294967296*p:NaN;try{if(isNaN(c))return 61;var L=ee(o);return Vt(L,c,x),ge=[L.position>>>0,(Z=L.position,1<=+Math.abs(Z)?0<Z?+Math.floor(Z/4294967296)>>>0:~~+Math.ceil((Z-+(~~Z>>>0))/4294967296)>>>0:0)],ie[E>>2]=ge[0],ie[E+4>>2]=ge[1],L.Qa&&c===0&&x===0&&(L.Qa=null),0}catch(z){if(typeof Vn>"u"||z.name!=="ErrnoError")throw z;return z.$}},fd_write:function(o,c,p,x){try{e:{var E=ee(o);o=c;for(var L,z=c=0;z<p;z++){var H=q[o>>2],Y=q[o+4>>2];o+=8;var Q=E,Me=H,ze=Y,qe=L,J=le;if(0>ze||0>qe)throw new ke(28);if(Q.W===null)throw new ke(8);if((Q.flags&2097155)===0)throw new ke(8);if((Q.node.mode&61440)===16384)throw new ke(31);if(!Q.m.write)throw new ke(28);Q.seekable&&Q.flags&1024&&Vt(Q,0,2);var ye=typeof qe<"u";if(!ye)qe=Q.position;else if(!Q.seekable)throw new ke(70);var Ae=Q.m.write(Q,J,Me,ze,qe,void 0);ye||(Q.position+=Ae);var Je=Ae;if(0>Je){var ot=-1;break e}c+=Je,typeof L<"u"&&(L+=Je)}ot=c}return q[x>>2]=ot,0}catch(dt){if(typeof Vn>"u"||dt.name!=="ErrnoError")throw dt;return dt.$}},framebufferPixelLocalClearValuefvWEBGL:function(o,c,p,x,E,L){(o=Ht[o].C.ba)&&o.framebufferPixelLocalClearValuefvWEBGL(c,[p,x,E,L])},framebufferTexturePixelLocalStorageWEBGL:function(o,c,p,x,E){(o=Ht[o].C.ba)&&o.framebufferTexturePixelLocalStorageWEBGL(c,dr[p],x,E)},getFramebufferPixelLocalStorageParameterivWEBGL:function(o,c,p){return(o=Ht[o].C.ba)?o.getFramebufferPixelLocalStorageParameterWEBGL(c,p):0},glActiveTexture:o=>pe.activeTexture(o),glAttachShader:(o,c)=>{pe.attachShader(Gn[o],Xi[c])},glBindBuffer:(o,c)=>{o==35051?pe.Na=c:o==35052&&(pe.Oa=c),pe.bindBuffer(o,hs[c])},glBindBufferRange:(o,c,p,x,E)=>{pe.bindBufferRange(o,c,hs[p],x,E)},glBindFramebuffer:(o,c)=>{pe.bindFramebuffer(o,qs[c])},glBindRenderbuffer:(o,c)=>{pe.bindRenderbuffer(o,ds[c])},glBindTexture:(o,c)=>{pe.bindTexture(o,dr[c])},glBindVertexArray:o=>{pe.bindVertexArray(Ys[o])},glBlendEquation:o=>pe.blendEquation(o),glBlendFunc:(o,c)=>pe.blendFunc(o,c),glBlitFramebuffer:(o,c,p,x,E,L,z,H,Y,Q)=>pe.blitFramebuffer(o,c,p,x,E,L,z,H,Y,Q),glBufferData:(o,c,p,x)=>{p&&c?pe.bufferData(o,oe,x,p,c):pe.bufferData(o,c,x)},glBufferSubData:(o,c,p,x)=>{p&&pe.bufferSubData(o,c,oe,x,p)},glClear:o=>pe.clear(o),glClearBufferfv:(o,c,p)=>{pe.clearBufferfv(o,c,me,p>>2)},glClearBufferuiv:(o,c,p)=>{pe.clearBufferuiv(o,c,q,p>>2)},glClearColor:(o,c,p,x)=>pe.clearColor(o,c,p,x),glClearDepthf:o=>pe.clearDepth(o),glClearStencil:o=>pe.clearStencil(o),glColorMask:(o,c,p,x)=>{pe.colorMask(!!o,!!c,!!p,!!x)},glCompileShader:o=>{pe.compileShader(Xi[o])},glCreateProgram:()=>{var o=$s(Gn),c=pe.createProgram();return c.name=o,c.za=c.xa=c.ya=0,c.Wa=1,Gn[o]=c,o},glCreateShader:o=>{var c=$s(Xi);return Xi[c]=pe.createShader(o),c},glCullFace:o=>pe.cullFace(o),glDeleteBuffers:(o,c)=>{for(var p=0;p<o;p++){var x=ie[c+4*p>>2],E=hs[x];E&&(pe.deleteBuffer(E),E.name=0,hs[x]=null,x==pe.Na&&(pe.Na=0),x==pe.Oa&&(pe.Oa=0))}},glDeleteFramebuffers:(o,c)=>{for(var p=0;p<o;++p){var x=ie[c+4*p>>2],E=qs[x];E&&(pe.deleteFramebuffer(E),E.name=0,qs[x]=null)}},glDeleteProgram:o=>{if(o){var c=Gn[o];c?(pe.deleteProgram(c),c.name=0,Gn[o]=null):Kt||=1281}},glDeleteRenderbuffers:(o,c)=>{for(var p=0;p<o;p++){var x=ie[c+4*p>>2],E=ds[x];E&&(pe.deleteRenderbuffer(E),E.name=0,ds[x]=null)}},glDeleteShader:o=>{if(o){var c=Xi[o];c?(pe.deleteShader(c),Xi[o]=null):Kt||=1281}},glDeleteTextures:(o,c)=>{for(var p=0;p<o;p++){var x=ie[c+4*p>>2],E=dr[x];E&&(pe.deleteTexture(E),E.name=0,dr[x]=null)}},glDeleteVertexArrays:(o,c)=>{for(var p=0;p<o;p++){var x=ie[c+4*p>>2];pe.deleteVertexArray(Ys[x]),Ys[x]=null}},glDepthFunc:o=>pe.depthFunc(o),glDepthMask:o=>{pe.depthMask(!!o)},glDepthRangef:(o,c)=>pe.depthRange(o,c),glDisable:o=>pe.disable(o),glDrawArrays:(o,c,p)=>{pe.drawArrays(o,c,p)},glDrawArraysInstanced:(o,c,p,x)=>{pe.drawArraysInstanced(o,c,p,x)},glDrawBuffers:(o,c)=>{for(var p=_a[o],x=0;x<o;x++)p[x]=ie[c+4*x>>2];pe.drawBuffers(p)},glDrawElements:(o,c,p,x)=>{pe.drawElements(o,c,p,x)},glDrawElementsInstanced:(o,c,p,x,E)=>{pe.drawElementsInstanced(o,c,p,x,E)},glEnable:o=>pe.enable(o),glEnableVertexAttribArray:o=>{pe.enableVertexAttribArray(o)},glFlush:()=>pe.flush(),glFramebufferRenderbuffer:(o,c,p,x)=>{pe.framebufferRenderbuffer(o,c,p,ds[x])},glFramebufferTexture2D:(o,c,p,x,E)=>{pe.framebufferTexture2D(o,c,p,dr[x],E)},glFrontFace:o=>pe.frontFace(o),glGenBuffers:(o,c)=>{fs(o,c,"createBuffer",hs)},glGenFramebuffers:(o,c)=>{fs(o,c,"createFramebuffer",qs)},glGenRenderbuffers:(o,c)=>{fs(o,c,"createRenderbuffer",ds)},glGenTextures:(o,c)=>{fs(o,c,"createTexture",dr)},glGenVertexArrays:(o,c)=>{fs(o,c,"createVertexArray",Ys)},glGenerateMipmap:o=>pe.generateMipmap(o),glGetError:()=>{var o=pe.getError()||Kt;return Kt=0,o},glGetIntegerv:(o,c)=>Pf(o,c),glGetProgramiv:(o,c,p)=>{if(p)if(o>=yc)Kt||=1281;else if(o=Gn[o],c==35716)o=pe.getProgramInfoLog(o),o===null&&(o="(unknown error)"),ie[p>>2]=o.length+1;else if(c==35719){if(!o.za)for(c=0;c<pe.getProgramParameter(o,35718);++c)o.za=Math.max(o.za,pe.getActiveUniform(o,c).name.length+1);ie[p>>2]=o.za}else if(c==35722){if(!o.xa)for(c=0;c<pe.getProgramParameter(o,35721);++c)o.xa=Math.max(o.xa,pe.getActiveAttrib(o,c).name.length+1);ie[p>>2]=o.xa}else if(c==35381){if(!o.ya)for(c=0;c<pe.getProgramParameter(o,35382);++c)o.ya=Math.max(o.ya,pe.getActiveUniformBlockName(o,c).length+1);ie[p>>2]=o.ya}else ie[p>>2]=pe.getProgramParameter(o,c);else Kt||=1281},glGetString:o=>{var c=xc[o];if(!c){switch(o){case 7939:c=Ks(Sc().join(" "));break;case 7936:case 7937:case 37445:case 37446:(c=pe.getParameter(o))||(Kt||=1280),c=c?Ks(c):0;break;case 7938:c=Ks(`OpenGL ES 3.0 (${pe.getParameter(7938)})`);break;case 35724:c=pe.getParameter(35724);var p=c.match(/^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/);p!==null&&(p[1].length==3&&(p[1]+="0"),c=`OpenGL ES GLSL ES ${p[1]} (${c})`),c=Ks(c);break;default:Kt||=1280}xc[o]=c}return c},glGetUniformBlockIndex:(o,c)=>pe.getUniformBlockIndex(Gn[o],c?he(oe,c):""),glGetUniformLocation:(o,c)=>{if(c=c?he(oe,c):"",o=Gn[o]){var p=o,x=p.na,E=p.wb,L;if(!x)for(p.na=x={},p.vb={},L=0;L<pe.getProgramParameter(p,35718);++L){var z=pe.getActiveUniform(p,L),H=z.name;z=z.size;var Y=Ec(H);Y=0<Y?H.slice(0,Y):H;var Q=p.Wa;for(p.Wa+=z,E[Y]=[z,Q],H=0;H<z;++H)x[Q]=H,p.vb[Q++]=Y}if(p=o.na,x=0,E=c,L=Ec(c),0<L&&(x=parseInt(c.slice(L+1))>>>0,E=c.slice(0,L)),(E=o.wb[E])&&x<E[0]&&(x+=E[1],p[x]=p[x]||pe.getUniformLocation(o,c)))return x}else Kt||=1281;return-1},glInvalidateFramebuffer:(o,c,p)=>{for(var x=_a[c],E=0;E<c;E++)x[E]=ie[p+4*E>>2];pe.invalidateFramebuffer(o,x)},glLinkProgram:o=>{o=Gn[o],pe.linkProgram(o),o.na=0,o.wb={}},glPixelStorei:(o,c)=>{o==3317?fa=c:o==3314&&(Mc=c),pe.pixelStorei(o,c)},glReadPixels:(o,c,p,x,E,L,z)=>{if(pe.Na)pe.readPixels(o,c,p,x,E,L,z);else{var H=va(L);z>>>=31-Math.clz32(H.BYTES_PER_ELEMENT),pe.readPixels(o,c,p,x,E,L,H,z)}},glRenderbufferStorageMultisample:(o,c,p,x,E)=>pe.renderbufferStorageMultisample(o,c,p,x,E),glScissor:(o,c,p,x)=>pe.scissor(o,c,p,x),glShaderSource:(o,c,p,x)=>{for(var E="",L=0;L<c;++L){var z=(z=q[p+4*L>>2])?he(oe,z,x?q[x+4*L>>2]:void 0):"";E+=z}pe.shaderSource(Xi[o],E)},glStencilFunc:(o,c,p)=>pe.stencilFunc(o,c,p),glStencilFuncSeparate:(o,c,p,x)=>pe.stencilFuncSeparate(o,c,p,x),glStencilMask:o=>pe.stencilMask(o),glStencilOp:(o,c,p)=>pe.stencilOp(o,c,p),glStencilOpSeparate:(o,c,p,x)=>pe.stencilOpSeparate(o,c,p,x),glTexParameteri:(o,c,p)=>pe.texParameteri(o,c,p),glTexStorage2D:(o,c,p,x,E)=>pe.texStorage2D(o,c,p,x,E),glTexStorage3D:(o,c,p,x,E,L)=>pe.texStorage3D(o,c,p,x,E,L),glTexSubImage2D:(o,c,p,x,E,L,z,H,Y)=>{if(pe.Oa)pe.texSubImage2D(o,c,p,x,E,L,z,H,Y);else if(Y){var Q=va(H);pe.texSubImage2D(o,c,p,x,E,L,z,H,Q,Y>>>31-Math.clz32(Q.BYTES_PER_ELEMENT))}else{if(Y){Q=va(H);var Me=L*((Mc||E)*({5:3,6:4,8:2,29502:3,29504:4,26917:2,26918:2,29846:3,29847:4}[z-6402]||1)*Q.BYTES_PER_ELEMENT+fa-1&-fa);Y=Q.subarray(Y>>>31-Math.clz32(Q.BYTES_PER_ELEMENT),Y+Me>>>31-Math.clz32(Q.BYTES_PER_ELEMENT))}else Y=null;pe.texSubImage2D(o,c,p,x,E,L,z,H,Y)}},glUniform1i:(o,c)=>{var p=pe,x=p.uniform1i,E=pe.Hb;if(E){var L=E.na[o];typeof L=="number"&&(E.na[o]=L=pe.getUniformLocation(E,E.vb[o]+(0<L?`[${L}]`:""))),o=L}else Kt||=1282,o=void 0;x.call(p,o,c)},glUniformBlockBinding:(o,c,p)=>{o=Gn[o],pe.uniformBlockBinding(o,c,p)},glUseProgram:o=>{o=Gn[o],pe.useProgram(o),pe.Hb=o},glVertexAttribDivisor:(o,c)=>{pe.vertexAttribDivisor(o,c)},glVertexAttribIPointer:(o,c,p,x,E)=>{pe.vertexAttribIPointer(o,c,p,x,E)},glVertexAttribPointer:(o,c,p,x,E,L)=>{pe.vertexAttribPointer(o,c,p,!!x,E,L)},glViewport:(o,c,p,x)=>pe.viewport(o,c,p,x),invoke_vii:Lf,isWindowsBrowser:function(){return-1<navigator.platform.indexOf("Win")},provokingVertexWEBGL:function(o,c){(o=Ht[o].C.pb)&&o.provokingVertexWEBGL(c)},strftime:Ac,strftime_l:(o,c,p,x)=>Ac(o,c,p,x),upload_image:function(o,c){var p=_.images;p&&(c=p.get(c))&&(o=Ht[o].C,o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,c),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1))}},Pt=(function(){function o(p){return Pt=p.exports,re=Pt.memory,We(),uc=Pt.__indirect_function_table,et.unshift(Pt.__wasm_call_ctors),Ze--,_.monitorRunDependencies?.(Ze),Ze==0&&$&&(p=$,$=null,p()),Pt}var c={env:Cc,wasi_snapshot_preview1:Cc};if(Ze++,_.monitorRunDependencies?.(Ze),_.instantiateWasm)try{return _.instantiateWasm(c,o)}catch(p){O(`Module.instantiateWasm callback failed with error: ${p}`),b(p)}return Fe||=$e("webgl2_advanced.wasm")?"webgl2_advanced.wasm":_.locateFile?_.locateFile("webgl2_advanced.wasm",P):P+"webgl2_advanced.wasm",C(c,function(p){o(p.instance)}).catch(b),{}})(),ci=o=>(ci=Pt.free)(o),Js=o=>(Js=Pt.malloc)(o);_._setWebImage=(o,c,p)=>(_._setWebImage=Pt.setWebImage)(o,c,p);var Pc=o=>(Pc=Pt.__getTypeName)(o),Lc=_._ma_device__on_notification_unlocked=o=>(Lc=_._ma_device__on_notification_unlocked=Pt.ma_device__on_notification_unlocked)(o);_._ma_malloc_emscripten=(o,c)=>(_._ma_malloc_emscripten=Pt.ma_malloc_emscripten)(o,c),_._ma_free_emscripten=(o,c)=>(_._ma_free_emscripten=Pt.ma_free_emscripten)(o,c);var Ic=_._ma_device_process_pcm_frames_capture__webaudio=(o,c,p)=>(Ic=_._ma_device_process_pcm_frames_capture__webaudio=Pt.ma_device_process_pcm_frames_capture__webaudio)(o,c,p),Dc=_._ma_device_process_pcm_frames_playback__webaudio=(o,c,p)=>(Dc=_._ma_device_process_pcm_frames_playback__webaudio=Pt.ma_device_process_pcm_frames_playback__webaudio)(o,c,p),Uc=(o,c)=>(Uc=Pt.setThrew)(o,c),Nc=o=>(Nc=Pt._emscripten_stack_restore)(o),Fc=()=>(Fc=Pt.emscripten_stack_get_current)();_.dynCall_iiiji=(o,c,p,x,E,L)=>(_.dynCall_iiiji=Pt.dynCall_iiiji)(o,c,p,x,E,L),_.dynCall_iij=(o,c,p,x)=>(_.dynCall_iij=Pt.dynCall_iij)(o,c,p,x),_.dynCall_iiji=(o,c,p,x,E)=>(_.dynCall_iiji=Pt.dynCall_iiji)(o,c,p,x,E),_.dynCall_jii=(o,c,p)=>(_.dynCall_jii=Pt.dynCall_jii)(o,c,p),_.dynCall_vijj=(o,c,p,x,E,L)=>(_.dynCall_vijj=Pt.dynCall_vijj)(o,c,p,x,E,L),_.dynCall_jiji=(o,c,p,x,E)=>(_.dynCall_jiji=Pt.dynCall_jiji)(o,c,p,x,E),_.dynCall_viijii=(o,c,p,x,E,L,z)=>(_.dynCall_viijii=Pt.dynCall_viijii)(o,c,p,x,E,L,z),_.dynCall_iiiiij=(o,c,p,x,E,L,z)=>(_.dynCall_iiiiij=Pt.dynCall_iiiiij)(o,c,p,x,E,L,z),_.dynCall_iiiiijj=(o,c,p,x,E,L,z,H,Y)=>(_.dynCall_iiiiijj=Pt.dynCall_iiiiijj)(o,c,p,x,E,L,z,H,Y),_.dynCall_iiiiiijj=(o,c,p,x,E,L,z,H,Y,Q)=>(_.dynCall_iiiiiijj=Pt.dynCall_iiiiiijj)(o,c,p,x,E,L,z,H,Y,Q);function Lf(o,c,p){var x=Fc();try{aa(o)(c,p)}catch(E){if(Nc(x),E!==E+0)throw E;Uc(1,0)}}var Qs;$=function o(){Qs||Oc(),Qs||($=o)};function Oc(){function o(){if(!Qs&&(Qs=!0,_.calledRun=!0,!fe)){if(_.noFSInit||Ln||(Ln=!0,_.stdin=_.stdin,_.stdout=_.stdout,_.stderr=_.stderr,_.stdin?wt("stdin",_.stdin):at("/dev/tty","/dev/stdin"),_.stdout?wt("stdout",null,_.stdout):at("/dev/tty","/dev/stdout"),_.stderr?wt("stderr",null,_.stderr):at("/dev/tty1","/dev/stderr"),Yt("/dev/stdin",0),Yt("/dev/stdout",1),Yt("/dev/stderr",1)),xn=!1,Se(et),w(_),_.onRuntimeInitialized&&_.onRuntimeInitialized(),_.postRun)for(typeof _.postRun=="function"&&(_.postRun=[_.postRun]);_.postRun.length;){var c=_.postRun.shift();Be.unshift(c)}Se(Be)}}if(!(0<Ze)){if(_.preRun)for(typeof _.preRun=="function"&&(_.preRun=[_.preRun]);_.preRun.length;)Xe();Se(Oe),0<Ze||(_.setStatus?(_.setStatus("Running..."),setTimeout(function(){setTimeout(function(){_.setStatus("")},1),o()},1)):o())}}if(_.preInit)for(typeof _.preInit=="function"&&(_.preInit=[_.preInit]);0<_.preInit.length;)_.preInit.pop()();return Oc(),y=M,y})})();const f=h}),(a=>{a.exports=JSON.parse(`{"name":"@rive-app/webgl2","version":"2.34.1","description":"Rive's webgl2 based web api.","main":"rive.js","homepage":"https://rive.app","repository":{"type":"git","url":"https://github.com/rive-app/rive-wasm/tree/master/js"},"keywords":["rive","animation"],"author":"Rive","contributors":["Luigi Rosso <luigi@rive.app> (https://rive.app)","Maxwell Talbot <max@rive.app> (https://rive.app)","Arthur Vivian <arthur@rive.app> (https://rive.app)","Umberto Sonnino <umberto@rive.app> (https://rive.app)","Matthew Sullivan <matt.j.sullivan@gmail.com> (mailto:matt.j.sullivan@gmail.com)","Chris Dalton <chris@rive.app> (https://rive.app)"],"license":"MIT","files":["rive.js","rive.wasm","rive.js.map","rive.d.ts","rive_advanced.mjs.d.ts"],"typings":"rive.d.ts","dependencies":{},"browser":{"fs":false,"path":false}}`)}),((a,l,u)=>{u.r(l),u.d(l,{Animation:()=>h.Animation});var h=u(4)}),((a,l,u)=>{u.r(l),u.d(l,{Animation:()=>h});var h=(function(){function f(m,g,y,_){this.animation=m,this.artboard=g,this.playing=_,this.loopCount=0,this.scrubTo=null,this.instance=new y.LinearAnimationInstance(m,g)}return Object.defineProperty(f.prototype,"name",{get:function(){return this.animation.name},enumerable:!1,configurable:!0}),Object.defineProperty(f.prototype,"time",{get:function(){return this.instance.time},set:function(m){this.instance.time=m},enumerable:!1,configurable:!0}),Object.defineProperty(f.prototype,"loopValue",{get:function(){return this.animation.loopValue},enumerable:!1,configurable:!0}),Object.defineProperty(f.prototype,"needsScrub",{get:function(){return this.scrubTo!==null},enumerable:!1,configurable:!0}),f.prototype.advance=function(m){this.scrubTo===null?this.instance.advance(m):(this.instance.time=0,this.instance.advance(this.scrubTo),this.scrubTo=null)},f.prototype.apply=function(m){this.instance.apply(m)},f.prototype.cleanup=function(){this.instance.delete()},f})()}),((a,l,u)=>{u.r(l),u.d(l,{AudioAssetWrapper:()=>m.AudioAssetWrapper,AudioWrapper:()=>m.AudioWrapper,BLANK_URL:()=>f.BLANK_URL,CustomFileAssetLoaderWrapper:()=>m.CustomFileAssetLoaderWrapper,FileAssetWrapper:()=>m.FileAssetWrapper,FileFinalizer:()=>m.FileFinalizer,FontAssetWrapper:()=>m.FontAssetWrapper,FontWrapper:()=>m.FontWrapper,ImageAssetWrapper:()=>m.ImageAssetWrapper,ImageWrapper:()=>m.ImageWrapper,createFinalization:()=>m.createFinalization,finalizationRegistry:()=>m.finalizationRegistry,registerTouchInteractions:()=>h.registerTouchInteractions,sanitizeUrl:()=>f.sanitizeUrl});var h=u(6),f=u(7),m=u(8)}),((a,l,u)=>{u.r(l),u.d(l,{registerTouchInteractions:()=>m});var h=void 0,f=function(g,y,_){var w,b,M=[];if(["touchstart","touchmove"].indexOf(g.type)>-1&&(!((w=g.changedTouches)===null||w===void 0)&&w.length)){y||g.preventDefault();for(var D=0,R=_?g.changedTouches.length:1;D<R;){var N=g.changedTouches[D];M.push({clientX:N.clientX,clientY:N.clientY,identifier:N.identifier}),D++}}else if(g.type==="touchend"&&(!((b=g.changedTouches)===null||b===void 0)&&b.length))for(var D=0,R=_?g.changedTouches.length:1;D<R;){var N=g.changedTouches[D];M.push({clientX:N.clientX,clientY:N.clientY,identifier:N.identifier}),D++}else M.push({clientX:g.clientX,clientY:g.clientY,identifier:0});return M},m=function(g){var y=g.canvas,_=g.artboard,w=g.stateMachines,b=w===void 0?[]:w,M=g.renderer,D=g.rive,R=g.fit,N=g.alignment,W=g.isTouchScrollEnabled,F=W===void 0?!1:W,B=g.dispatchPointerExit,de=B===void 0?!0:B,A=g.enableMultiTouch,P=A===void 0?!1:A,K=g.layoutScaleFactor,ce=K===void 0?1:K;if(!y||!b.length||!M||!D||!_||typeof window>"u")return null;var Te=null,O=!1,te=function(fe){if(O&&fe instanceof MouseEvent){fe.type=="mouseup"&&(O=!1);return}O=F&&fe.type==="touchend"&&Te==="touchstart",Te=fe.type;var le=fe.currentTarget.getBoundingClientRect(),oe=f(fe,F,P),ue=D.computeAlignment(R,N,{minX:0,minY:0,maxX:le.width,maxY:le.height},_.bounds,ce),we=new D.Mat2D;switch(ue.invert(we),oe.forEach(function(Ge){var I=Ge.clientX,C=Ge.clientY;if(!(!I&&!C)){var Z=I-le.left,ge=C-le.top,be=new D.Vec2D(Z,ge),Se=D.mapXY(we,be),Ue=Se.x(),Ie=Se.y();Ge.transformedX=Ue,Ge.transformedY=Ie,Se.delete(),be.delete()}}),we.delete(),ue.delete(),fe.type){case"mouseout":for(var ie=function(Ge){de?oe.forEach(function(I){Ge.pointerExit(I.transformedX,I.transformedY,I.identifier)}):oe.forEach(function(I){Ge.pointerMove(I.transformedX,I.transformedY,I.identifier)})},q=0,me=b;q<me.length;q++){var Ce=me[q];ie(Ce)}break;case"touchmove":case"mouseover":case"mousemove":{for(var We=function(Ge){oe.forEach(function(I){Ge.pointerMove(I.transformedX,I.transformedY,I.identifier)})},Oe=0,et=b;Oe<et.length;Oe++){var Ce=et[Oe];We(Ce)}break}case"touchstart":case"mousedown":{for(var Be=function(Ge){oe.forEach(function(I){Ge.pointerDown(I.transformedX,I.transformedY,I.identifier)})},Xe=0,Ze=b;Xe<Ze.length;Xe++){var Ce=Ze[Xe];Be(Ce)}break}case"touchend":{for(var $=function(Ge){oe.forEach(function(I){Ge.pointerUp(I.transformedX,I.transformedY,I.identifier),Ge.pointerExit(I.transformedX,I.transformedY,I.identifier)})},Ct=0,$e=b;Ct<$e.length;Ct++){var Ce=$e[Ct];$(Ce)}break}case"mouseup":{for(var tt=function(Ge){oe.forEach(function(I){Ge.pointerUp(I.transformedX,I.transformedY,I.identifier)})},Fe=0,xt=b;Fe<xt.length;Fe++){var Ce=xt[Fe];tt(Ce)}break}}},re=te.bind(h);return y.addEventListener("mouseover",re),y.addEventListener("mouseout",re),y.addEventListener("mousemove",re),y.addEventListener("mousedown",re),y.addEventListener("mouseup",re),y.addEventListener("touchmove",re,{passive:F}),y.addEventListener("touchstart",re,{passive:F}),y.addEventListener("touchend",re),function(){y.removeEventListener("mouseover",re),y.removeEventListener("mouseout",re),y.removeEventListener("mousemove",re),y.removeEventListener("mousedown",re),y.removeEventListener("mouseup",re),y.removeEventListener("touchmove",re),y.removeEventListener("touchstart",re),y.removeEventListener("touchend",re)}}}),((a,l,u)=>{u.r(l),u.d(l,{BLANK_URL:()=>w,sanitizeUrl:()=>D});var h=/^([^\w]*)(javascript|data|vbscript)/im,f=/&#(\w+)(^\w|;)?/g,m=/&(newline|tab);/gi,g=/[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim,y=/^.+(:|&colon;)/gim,_=[".","/"],w="about:blank";function b(R){return _.indexOf(R[0])>-1}function M(R){var N=R.replace(g,"");return N.replace(f,function(W,F){return String.fromCharCode(F)})}function D(R){if(!R)return w;var N=M(R).replace(m,"").replace(g,"").trim();if(!N)return w;if(b(N))return N;var W=N.match(y);if(!W)return N;var F=W[0];return h.test(F)?w:N}}),((a,l,u)=>{u.r(l),u.d(l,{AudioAssetWrapper:()=>R,AudioWrapper:()=>_,CustomFileAssetLoaderWrapper:()=>b,FileAssetWrapper:()=>M,FileFinalizer:()=>f,FontAssetWrapper:()=>N,FontWrapper:()=>w,ImageAssetWrapper:()=>D,ImageWrapper:()=>y,createFinalization:()=>de,finalizationRegistry:()=>B});var h=(function(){var A=function(P,K){return A=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(ce,Te){ce.__proto__=Te}||function(ce,Te){for(var O in Te)Object.prototype.hasOwnProperty.call(Te,O)&&(ce[O]=Te[O])},A(P,K)};return function(P,K){if(typeof K!="function"&&K!==null)throw new TypeError("Class extends value "+String(K)+" is not a constructor or null");A(P,K);function ce(){this.constructor=P}P.prototype=K===null?Object.create(K):(ce.prototype=K.prototype,new ce)}})(),f=(function(){function A(P){this.selfUnref=!1,this._file=P}return A.prototype.unref=function(){this._file&&this._file.unref()},A})(),m=(function(){function A(P){this._finalizableObject=P}return A.prototype.unref=function(){this._finalizableObject.unref()},A})(),g=(function(){function A(){this.selfUnref=!1}return A.prototype.unref=function(){},A})(),y=(function(A){h(P,A);function P(K){var ce=A.call(this)||this;return ce._nativeImage=K,ce}return Object.defineProperty(P.prototype,"nativeImage",{get:function(){return this._nativeImage},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeImage.unref()},P})(g),_=(function(A){h(P,A);function P(K){var ce=A.call(this)||this;return ce._nativeAudio=K,ce}return Object.defineProperty(P.prototype,"nativeAudio",{get:function(){return this._nativeAudio},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeAudio.unref()},P})(g),w=(function(A){h(P,A);function P(K){var ce=A.call(this)||this;return ce._nativeFont=K,ce}return Object.defineProperty(P.prototype,"nativeFont",{get:function(){return this._nativeFont},enumerable:!1,configurable:!0}),P.prototype.unref=function(){this.selfUnref&&this._nativeFont.unref()},P})(g),b=(function(){function A(P,K){this._assetLoaderCallback=K,this.assetLoader=new P.CustomFileAssetLoader({loadContents:this.loadContents.bind(this)})}return A.prototype.loadContents=function(P,K){var ce;return P.isImage?ce=new D(P):P.isAudio?ce=new R(P):P.isFont&&(ce=new N(P)),this._assetLoaderCallback(ce,K)},A})(),M=(function(){function A(P){this._nativeFileAsset=P}return A.prototype.decode=function(P){this._nativeFileAsset.decode(P)},Object.defineProperty(A.prototype,"name",{get:function(){return this._nativeFileAsset.name},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"fileExtension",{get:function(){return this._nativeFileAsset.fileExtension},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"uniqueFilename",{get:function(){return this._nativeFileAsset.uniqueFilename},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"isAudio",{get:function(){return this._nativeFileAsset.isAudio},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"isImage",{get:function(){return this._nativeFileAsset.isImage},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"isFont",{get:function(){return this._nativeFileAsset.isFont},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"cdnUuid",{get:function(){return this._nativeFileAsset.cdnUuid},enumerable:!1,configurable:!0}),Object.defineProperty(A.prototype,"nativeFileAsset",{get:function(){return this._nativeFileAsset},enumerable:!1,configurable:!0}),A})(),D=(function(A){h(P,A);function P(){return A!==null&&A.apply(this,arguments)||this}return P.prototype.setRenderImage=function(K){this._nativeFileAsset.setRenderImage(K.nativeImage)},P})(M),R=(function(A){h(P,A);function P(){return A!==null&&A.apply(this,arguments)||this}return P.prototype.setAudioSource=function(K){this._nativeFileAsset.setAudioSource(K.nativeAudio)},P})(M),N=(function(A){h(P,A);function P(){return A!==null&&A.apply(this,arguments)||this}return P.prototype.setFont=function(K){this._nativeFileAsset.setFont(K.nativeFont)},P})(M),W=(function(){function A(P){}return A.prototype.register=function(P){P.selfUnref=!0},A.prototype.unregister=function(P){},A})(),F=typeof FinalizationRegistry<"u"?FinalizationRegistry:W,B=new F(function(A){A?.unref()}),de=function(A,P){var K=new m(P);B.register(A,K)}})],n={};function i(a){var l=n[a];if(l!==void 0)return l.exports;var u=n[a]={exports:{}};return t[a](u,u.exports,i),u.exports}i.d=(a,l)=>{for(var u in l)i.o(l,u)&&!i.o(a,u)&&Object.defineProperty(a,u,{enumerable:!0,get:l[u]})},i.o=(a,l)=>Object.prototype.hasOwnProperty.call(a,l),i.r=a=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(a,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(a,"__esModule",{value:!0})};var s={};return(()=>{i.r(s),i.d(s,{Alignment:()=>D,DataEnum:()=>et,DrawOptimizationOptions:()=>R,EventType:()=>O,Fit:()=>M,Layout:()=>N,LoopType:()=>te,Rive:()=>We,RiveEventType:()=>de,RiveFile:()=>Ce,RuntimeLoader:()=>W,StateMachineInput:()=>B,StateMachineInputType:()=>F,Testing:()=>be,ViewModel:()=>Oe,ViewModelInstance:()=>Xe,ViewModelInstanceArtboard:()=>C,ViewModelInstanceAssetImage:()=>I,ViewModelInstanceBoolean:()=>$e,ViewModelInstanceColor:()=>Ge,ViewModelInstanceEnum:()=>Fe,ViewModelInstanceList:()=>xt,ViewModelInstanceNumber:()=>Ct,ViewModelInstanceString:()=>$,ViewModelInstanceTrigger:()=>tt,ViewModelInstanceValue:()=>Ze,decodeAudio:()=>Se,decodeFont:()=>Ie,decodeImage:()=>Ue});var a=i(1),l=i(2),u=i(3),h=i(5),f=(function(){var S=function(d,v){return S=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(T,G){T.__proto__=G}||function(T,G){for(var X in G)Object.prototype.hasOwnProperty.call(G,X)&&(T[X]=G[X])},S(d,v)};return function(d,v){if(typeof v!="function"&&v!==null)throw new TypeError("Class extends value "+String(v)+" is not a constructor or null");S(d,v);function T(){this.constructor=d}d.prototype=v===null?Object.create(v):(T.prototype=v.prototype,new T)}})(),m=function(){return m=Object.assign||function(S){for(var d,v=1,T=arguments.length;v<T;v++){d=arguments[v];for(var G in d)Object.prototype.hasOwnProperty.call(d,G)&&(S[G]=d[G])}return S},m.apply(this,arguments)},g=function(S,d,v,T){function G(X){return X instanceof v?X:new v(function(ne){ne(X)})}return new(v||(v=Promise))(function(X,ne){function he(De){try{xe(T.next(De))}catch(nt){ne(nt)}}function _e(De){try{xe(T.throw(De))}catch(nt){ne(nt)}}function xe(De){De.done?X(De.value):G(De.value).then(he,_e)}xe((T=T.apply(S,d||[])).next())})},y=function(S,d){var v={label:0,sent:function(){if(X[0]&1)throw X[1];return X[1]},trys:[],ops:[]},T,G,X,ne=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return ne.next=he(0),ne.throw=he(1),ne.return=he(2),typeof Symbol=="function"&&(ne[Symbol.iterator]=function(){return this}),ne;function he(xe){return function(De){return _e([xe,De])}}function _e(xe){if(T)throw new TypeError("Generator is already executing.");for(;ne&&(ne=0,xe[0]&&(v=0)),v;)try{if(T=1,G&&(X=xe[0]&2?G.return:xe[0]?G.throw||((X=G.return)&&X.call(G),0):G.next)&&!(X=X.call(G,xe[1])).done)return X;switch(G=0,X&&(xe=[xe[0]&2,X.value]),xe[0]){case 0:case 1:X=xe;break;case 4:return v.label++,{value:xe[1],done:!1};case 5:v.label++,G=xe[1],xe=[0];continue;case 7:xe=v.ops.pop(),v.trys.pop();continue;default:if(X=v.trys,!(X=X.length>0&&X[X.length-1])&&(xe[0]===6||xe[0]===2)){v=0;continue}if(xe[0]===3&&(!X||xe[1]>X[0]&&xe[1]<X[3])){v.label=xe[1];break}if(xe[0]===6&&v.label<X[1]){v.label=X[1],X=xe;break}if(X&&v.label<X[2]){v.label=X[2],v.ops.push(xe);break}X[2]&&v.ops.pop(),v.trys.pop();continue}xe=d.call(S,v)}catch(De){xe=[6,De],G=0}finally{T=X=0}if(xe[0]&5)throw xe[1];return{value:xe[0]?xe[1]:void 0,done:!0}}},_=function(S,d,v){if(v||arguments.length===2)for(var T=0,G=d.length,X;T<G;T++)(X||!(T in d))&&(X||(X=Array.prototype.slice.call(d,0,T)),X[T]=d[T]);return S.concat(X||Array.prototype.slice.call(d))},w=(function(S){f(d,S);function d(){var v=S!==null&&S.apply(this,arguments)||this;return v.isHandledError=!0,v}return d})(Error),b=function(S){return S&&S.isHandledError?S.message:"Problem loading file; may be corrupt!"},M;(function(S){S.Cover="cover",S.Contain="contain",S.Fill="fill",S.FitWidth="fitWidth",S.FitHeight="fitHeight",S.None="none",S.ScaleDown="scaleDown",S.Layout="layout"})(M||(M={}));var D;(function(S){S.Center="center",S.TopLeft="topLeft",S.TopCenter="topCenter",S.TopRight="topRight",S.CenterLeft="centerLeft",S.CenterRight="centerRight",S.BottomLeft="bottomLeft",S.BottomCenter="bottomCenter",S.BottomRight="bottomRight"})(D||(D={}));var R;(function(S){S.AlwaysDraw="alwaysDraw",S.DrawOnChanged="drawOnChanged"})(R||(R={}));var N=(function(){function S(d){var v,T,G,X,ne,he,_e;this.fit=(v=d?.fit)!==null&&v!==void 0?v:M.Contain,this.alignment=(T=d?.alignment)!==null&&T!==void 0?T:D.Center,this.layoutScaleFactor=(G=d?.layoutScaleFactor)!==null&&G!==void 0?G:1,this.minX=(X=d?.minX)!==null&&X!==void 0?X:0,this.minY=(ne=d?.minY)!==null&&ne!==void 0?ne:0,this.maxX=(he=d?.maxX)!==null&&he!==void 0?he:0,this.maxY=(_e=d?.maxY)!==null&&_e!==void 0?_e:0}return S.new=function(d){var v=d.fit,T=d.alignment,G=d.minX,X=d.minY,ne=d.maxX,he=d.maxY;return console.warn("This function is deprecated: please use `new Layout({})` instead"),new S({fit:v,alignment:T,minX:G,minY:X,maxX:ne,maxY:he})},S.prototype.copyWith=function(d){var v=d.fit,T=d.alignment,G=d.layoutScaleFactor,X=d.minX,ne=d.minY,he=d.maxX,_e=d.maxY;return new S({fit:v??this.fit,alignment:T??this.alignment,layoutScaleFactor:G??this.layoutScaleFactor,minX:X??this.minX,minY:ne??this.minY,maxX:he??this.maxX,maxY:_e??this.maxY})},S.prototype.runtimeFit=function(d){if(this.cachedRuntimeFit)return this.cachedRuntimeFit;var v;return this.fit===M.Cover?v=d.Fit.cover:this.fit===M.Contain?v=d.Fit.contain:this.fit===M.Fill?v=d.Fit.fill:this.fit===M.FitWidth?v=d.Fit.fitWidth:this.fit===M.FitHeight?v=d.Fit.fitHeight:this.fit===M.ScaleDown?v=d.Fit.scaleDown:this.fit===M.Layout?v=d.Fit.layout:v=d.Fit.none,this.cachedRuntimeFit=v,v},S.prototype.runtimeAlignment=function(d){if(this.cachedRuntimeAlignment)return this.cachedRuntimeAlignment;var v;return this.alignment===D.TopLeft?v=d.Alignment.topLeft:this.alignment===D.TopCenter?v=d.Alignment.topCenter:this.alignment===D.TopRight?v=d.Alignment.topRight:this.alignment===D.CenterLeft?v=d.Alignment.centerLeft:this.alignment===D.CenterRight?v=d.Alignment.centerRight:this.alignment===D.BottomLeft?v=d.Alignment.bottomLeft:this.alignment===D.BottomCenter?v=d.Alignment.bottomCenter:this.alignment===D.BottomRight?v=d.Alignment.bottomRight:v=d.Alignment.center,this.cachedRuntimeAlignment=v,v},S})(),W=(function(){function S(){}return S.loadRuntime=function(){a.default({locateFile:function(){return S.wasmURL}}).then(function(d){var v;for(S.runtime=d;S.callBackQueue.length>0;)(v=S.callBackQueue.shift())===null||v===void 0||v(S.runtime)}).catch(function(d){var v={message:d?.message||"Unknown error",type:d?.name||"Error",wasmError:d instanceof WebAssembly.CompileError||d instanceof WebAssembly.RuntimeError,originalError:d};console.debug("Rive WASM load error details:",v);var T="https://cdn.jsdelivr.net/npm/".concat(l.name,"@").concat(l.version,"/rive_fallback.wasm");if(S.wasmURL.toLowerCase()!==T)console.warn("Failed to load WASM from ".concat(S.wasmURL," (").concat(v.message,"), trying jsdelivr as a backup")),S.setWasmUrl(T),S.loadRuntime();else{var G=["Could not load Rive WASM file from ".concat(S.wasmURL," or ").concat(T,"."),"Possible reasons:","- Network connection is down","- WebAssembly is not supported in this environment","- The WASM file is corrupted or incompatible",`
Error details:`,"- Type: ".concat(v.type),"- Message: ".concat(v.message),"- WebAssembly-specific error: ".concat(v.wasmError),`
To resolve, you may need to:`,"1. Check your network connection","2. Set a new WASM source via RuntimeLoader.setWasmUrl()","3. Call RuntimeLoader.loadRuntime() again"].join(`
`);console.error(G)}})},S.getInstance=function(d){S.isLoading||(S.isLoading=!0,S.loadRuntime()),S.runtime?d(S.runtime):S.callBackQueue.push(d)},S.awaitInstance=function(){return new Promise(function(d){return S.getInstance(function(v){return d(v)})})},S.setWasmUrl=function(d){S.wasmURL=d},S.getWasmUrl=function(){return S.wasmURL},S.isLoading=!1,S.callBackQueue=[],S.wasmURL="https://unpkg.com/".concat(l.name,"@").concat(l.version,"/rive.wasm"),S})(),F;(function(S){S[S.Number=56]="Number",S[S.Trigger=58]="Trigger",S[S.Boolean=59]="Boolean"})(F||(F={}));var B=(function(){function S(d,v){this.type=d,this.runtimeInput=v}return Object.defineProperty(S.prototype,"name",{get:function(){return this.runtimeInput.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"value",{get:function(){return this.runtimeInput.value},set:function(d){this.runtimeInput.value=d},enumerable:!1,configurable:!0}),S.prototype.fire=function(){this.type===F.Trigger&&this.runtimeInput.fire()},S.prototype.delete=function(){this.runtimeInput=null},S})(),de;(function(S){S[S.General=128]="General",S[S.OpenUrl=131]="OpenUrl"})(de||(de={}));var A=(function(){function S(d){this.isBindableArtboard=!1,this.isBindableArtboard=d}return S})(),P=(function(S){f(d,S);function d(v,T){var G=S.call(this,!1)||this;return G.nativeArtboard=v,G.file=T,G}return d})(A),K=(function(S){f(d,S);function d(v){var T=S.call(this,!0)||this;return T.selfUnref=!1,T.nativeArtboard=v,T}return Object.defineProperty(d.prototype,"viewModel",{set:function(v){this.nativeViewModel=v.nativeInstance},enumerable:!1,configurable:!0}),d.prototype.destroy=function(){var v;this.selfUnref&&(this.nativeArtboard.unref(),(v=this.nativeViewModel)===null||v===void 0||v.unref())},d})(A),ce=(function(){function S(d,v,T,G){this.stateMachine=d,this.playing=T,this.artboard=G,this.inputs=[],this.instance=new v.StateMachineInstance(d,G),this.initInputs(v)}return Object.defineProperty(S.prototype,"name",{get:function(){return this.stateMachine.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"statesChanged",{get:function(){for(var d=[],v=0;v<this.instance.stateChangedCount();v++)d.push(this.instance.stateChangedNameByIndex(v));return d},enumerable:!1,configurable:!0}),S.prototype.advance=function(d){this.instance.advance(d)},S.prototype.advanceAndApply=function(d){this.instance.advanceAndApply(d)},S.prototype.reportedEventCount=function(){return this.instance.reportedEventCount()},S.prototype.reportedEventAt=function(d){return this.instance.reportedEventAt(d)},S.prototype.initInputs=function(d){for(var v=0;v<this.instance.inputCount();v++){var T=this.instance.input(v);this.inputs.push(this.mapRuntimeInput(T,d))}},S.prototype.mapRuntimeInput=function(d,v){if(d.type===v.SMIInput.bool)return new B(F.Boolean,d.asBool());if(d.type===v.SMIInput.number)return new B(F.Number,d.asNumber());if(d.type===v.SMIInput.trigger)return new B(F.Trigger,d.asTrigger())},S.prototype.cleanup=function(){this.inputs.forEach(function(d){d.delete()}),this.inputs.length=0,this.instance.delete()},S.prototype.bindViewModelInstance=function(d){d.runtimeInstance!=null&&this.instance.bindViewModelInstance(d.runtimeInstance)},S})(),Te=(function(){function S(d,v,T,G,X){G===void 0&&(G=[]),X===void 0&&(X=[]),this.runtime=d,this.artboard=v,this.eventManager=T,this.animations=G,this.stateMachines=X}return S.prototype.add=function(d,v,T){if(T===void 0&&(T=!0),d=ge(d),d.length===0)this.animations.forEach(function(ve){return ve.playing=v}),this.stateMachines.forEach(function(ve){return ve.playing=v});else for(var G=this.animations.map(function(ve){return ve.name}),X=this.stateMachines.map(function(ve){return ve.name}),ne=0;ne<d.length;ne++){var he=G.indexOf(d[ne]),_e=X.indexOf(d[ne]);if(he>=0||_e>=0)he>=0?this.animations[he].playing=v:this.stateMachines[_e].playing=v;else{var xe=this.artboard.animationByName(d[ne]);if(xe){var De=new u.Animation(xe,this.artboard,this.runtime,v);De.advance(0),De.apply(1),this.animations.push(De)}else{var nt=this.artboard.stateMachineByName(d[ne]);if(nt){var Ke=new ce(nt,this.runtime,v,this.artboard);this.stateMachines.push(Ke)}}}}return T&&(v?this.eventManager.fire({type:O.Play,data:this.playing}):this.eventManager.fire({type:O.Pause,data:this.paused})),v?this.playing:this.paused},S.prototype.initLinearAnimations=function(d,v){for(var T=this.animations.map(function(_e){return _e.name}),G=0;G<d.length;G++){var X=T.indexOf(d[G]);if(X>=0)this.animations[X].playing=v;else{var ne=this.artboard.animationByName(d[G]);if(ne){var he=new u.Animation(ne,this.artboard,this.runtime,v);he.advance(0),he.apply(1),this.animations.push(he)}else console.error("Animation with name ".concat(d[G]," not found."))}}},S.prototype.initStateMachines=function(d,v){for(var T=this.stateMachines.map(function(_e){return _e.name}),G=0;G<d.length;G++){var X=T.indexOf(d[G]);if(X>=0)this.stateMachines[X].playing=v;else{var ne=this.artboard.stateMachineByName(d[G]);if(ne){var he=new ce(ne,this.runtime,v,this.artboard);this.stateMachines.push(he)}else console.warn("State Machine with name ".concat(d[G]," not found.")),this.initLinearAnimations([d[G]],v)}}},S.prototype.play=function(d){return this.add(d,!0)},S.prototype.advanceIfPaused=function(){this.stateMachines.forEach(function(d){d.playing||d.advanceAndApply(0)})},S.prototype.pause=function(d){return this.add(d,!1)},S.prototype.scrub=function(d,v){var T=this.animations.filter(function(G){return d.includes(G.name)});return T.forEach(function(G){return G.scrubTo=v}),T.map(function(G){return G.name})},Object.defineProperty(S.prototype,"playing",{get:function(){return this.animations.filter(function(d){return d.playing}).map(function(d){return d.name}).concat(this.stateMachines.filter(function(d){return d.playing}).map(function(d){return d.name}))},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"paused",{get:function(){return this.animations.filter(function(d){return!d.playing}).map(function(d){return d.name}).concat(this.stateMachines.filter(function(d){return!d.playing}).map(function(d){return d.name}))},enumerable:!1,configurable:!0}),S.prototype.stop=function(d){var v=this;d=ge(d);var T=[];if(d.length===0)T=this.animations.map(function(ne){return ne.name}).concat(this.stateMachines.map(function(ne){return ne.name})),this.animations.forEach(function(ne){return ne.cleanup()}),this.stateMachines.forEach(function(ne){return ne.cleanup()}),this.animations.splice(0,this.animations.length),this.stateMachines.splice(0,this.stateMachines.length);else{var G=this.animations.filter(function(ne){return d.includes(ne.name)});G.forEach(function(ne){ne.cleanup(),v.animations.splice(v.animations.indexOf(ne),1)});var X=this.stateMachines.filter(function(ne){return d.includes(ne.name)});X.forEach(function(ne){ne.cleanup(),v.stateMachines.splice(v.stateMachines.indexOf(ne),1)}),T=G.map(function(ne){return ne.name}).concat(X.map(function(ne){return ne.name}))}return this.eventManager.fire({type:O.Stop,data:T}),T},Object.defineProperty(S.prototype,"isPlaying",{get:function(){return this.animations.reduce(function(d,v){return d||v.playing},!1)||this.stateMachines.reduce(function(d,v){return d||v.playing},!1)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPaused",{get:function(){return!this.isPlaying&&(this.animations.length>0||this.stateMachines.length>0)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isStopped",{get:function(){return this.animations.length===0&&this.stateMachines.length===0},enumerable:!1,configurable:!0}),S.prototype.atLeastOne=function(d,v){v===void 0&&(v=!0);var T;return this.animations.length===0&&this.stateMachines.length===0&&(this.artboard.animationCount()>0?this.add([T=this.artboard.animationByIndex(0).name],d,v):this.artboard.stateMachineCount()>0&&this.add([T=this.artboard.stateMachineByIndex(0).name],d,v)),T},S.prototype.handleLooping=function(){for(var d=0,v=this.animations.filter(function(G){return G.playing});d<v.length;d++){var T=v[d];T.loopValue===0&&T.loopCount?(T.loopCount=0,this.stop(T.name)):T.loopValue===1&&T.loopCount?(this.eventManager.fire({type:O.Loop,data:{animation:T.name,type:te.Loop}}),T.loopCount=0):T.loopValue===2&&T.loopCount>1&&(this.eventManager.fire({type:O.Loop,data:{animation:T.name,type:te.PingPong}}),T.loopCount=0)}},S.prototype.handleStateChanges=function(){for(var d=[],v=0,T=this.stateMachines.filter(function(X){return X.playing});v<T.length;v++){var G=T[v];d.push.apply(d,G.statesChanged)}d.length>0&&this.eventManager.fire({type:O.StateChange,data:d})},S.prototype.handleAdvancing=function(d){this.eventManager.fire({type:O.Advance,data:d})},S})(),O;(function(S){S.Load="load",S.LoadError="loaderror",S.Play="play",S.Pause="pause",S.Stop="stop",S.Loop="loop",S.Draw="draw",S.Advance="advance",S.StateChange="statechange",S.RiveEvent="riveevent",S.AudioStatusChange="audiostatuschange"})(O||(O={}));var te;(function(S){S.OneShot="oneshot",S.Loop="loop",S.PingPong="pingpong"})(te||(te={}));var re=(function(){function S(d){d===void 0&&(d=[]),this.listeners=d}return S.prototype.getListeners=function(d){return this.listeners.filter(function(v){return v.type===d})},S.prototype.add=function(d){this.listeners.includes(d)||this.listeners.push(d)},S.prototype.remove=function(d){for(var v=0;v<this.listeners.length;v++){var T=this.listeners[v];if(T.type===d.type&&T.callback===d.callback){this.listeners.splice(v,1);break}}},S.prototype.removeAll=function(d){var v=this;d?this.listeners.filter(function(T){return T.type===d}).forEach(function(T){return v.remove(T)}):this.listeners.splice(0,this.listeners.length)},S.prototype.fire=function(d){var v=this.getListeners(d.type);v.forEach(function(T){return T.callback(d)})},S})(),fe=(function(){function S(d){this.eventManager=d,this.queue=[]}return S.prototype.add=function(d){this.queue.push(d)},S.prototype.process=function(){for(;this.queue.length>0;){var d=this.queue.shift();d?.action&&d.action(),d?.event&&this.eventManager.fire(d.event)}},S})(),le;(function(S){S[S.AVAILABLE=0]="AVAILABLE",S[S.UNAVAILABLE=1]="UNAVAILABLE"})(le||(le={}));var oe=(function(S){f(d,S);function d(){var v=S!==null&&S.apply(this,arguments)||this;return v._started=!1,v._enabled=!1,v._status=le.UNAVAILABLE,v}return d.prototype.delay=function(v){return g(this,void 0,void 0,function(){return y(this,function(T){return[2,new Promise(function(G){return setTimeout(G,v)})]})})},d.prototype.timeout=function(){return g(this,void 0,void 0,function(){return y(this,function(v){return[2,new Promise(function(T,G){return setTimeout(G,50)})]})})},d.prototype.reportToListeners=function(){this.fire({type:O.AudioStatusChange}),this.removeAll()},d.prototype.enableAudio=function(){return g(this,void 0,void 0,function(){return y(this,function(v){return this._enabled||(this._enabled=!0,this._status=le.AVAILABLE,this.reportToListeners()),[2]})})},d.prototype.testAudio=function(){return g(this,void 0,void 0,function(){return y(this,function(v){switch(v.label){case 0:if(!(this._status===le.UNAVAILABLE&&this._audioContext!==null))return[3,4];v.label=1;case 1:return v.trys.push([1,3,,4]),[4,Promise.race([this._audioContext.resume(),this.timeout()])];case 2:return v.sent(),this.enableAudio(),[3,4];case 3:return v.sent(),[3,4];case 4:return[2]}})})},d.prototype._establishAudio=function(){return g(this,void 0,void 0,function(){return y(this,function(v){switch(v.label){case 0:return this._started?[3,5]:(this._started=!0,typeof window>"u"?(this.enableAudio(),[3,5]):[3,1]);case 1:this._audioContext=new AudioContext,this.listenForUserAction(),v.label=2;case 2:return this._status!==le.UNAVAILABLE?[3,5]:[4,this.testAudio()];case 3:return v.sent(),[4,this.delay(1e3)];case 4:return v.sent(),[3,2];case 5:return[2]}})})},d.prototype.listenForUserAction=function(){var v=this,T=function(){return g(v,void 0,void 0,function(){return y(this,function(G){return this.enableAudio(),[2]})})};document.addEventListener("pointerdown",T,{once:!0})},d.prototype.establishAudio=function(){return g(this,void 0,void 0,function(){return y(this,function(v){return this._establishAudio(),[2]})})},Object.defineProperty(d.prototype,"systemVolume",{get:function(){return this._status===le.UNAVAILABLE?(this.testAudio(),0):1},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"status",{get:function(){return this._status},enumerable:!1,configurable:!0}),d})(re),ue=new oe,we=(function(){function S(){}return S.prototype.observe=function(){},S.prototype.unobserve=function(){},S.prototype.disconnect=function(){},S})(),ie=globalThis.ResizeObserver||we,q=(function(){function S(){var d=this;this._elementsMap=new Map,this._onObservedEntry=function(v){var T=d._elementsMap.get(v.target);T!==null?T.onResize(v.target.clientWidth==0||v.target.clientHeight==0):d._resizeObserver.unobserve(v.target)},this._onObserved=function(v){v.forEach(d._onObservedEntry)},this._resizeObserver=new ie(this._onObserved)}return S.prototype.add=function(d,v){var T={onResize:v,element:d};return this._elementsMap.set(d,T),this._resizeObserver.observe(d),T},S.prototype.remove=function(d){this._resizeObserver.unobserve(d.element),this._elementsMap.delete(d.element)},S})(),me=new q,Ce=(function(){function S(d){this.enableRiveAssetCDN=!0,this.referenceCount=0,this.destroyed=!1,this.selfUnref=!1,this.bindableArtboards=[],this.src=d.src,this.buffer=d.buffer,d.assetLoader&&(this.assetLoader=d.assetLoader),this.enableRiveAssetCDN=typeof d.enableRiveAssetCDN=="boolean"?d.enableRiveAssetCDN:!0,this.eventManager=new re,d.onLoad&&this.on(O.Load,d.onLoad),d.onLoadError&&this.on(O.LoadError,d.onLoadError)}return S.prototype.releaseFile=function(){var d;this.selfUnref&&((d=this.file)===null||d===void 0||d.unref()),this.file=null},S.prototype.releaseBindableArtboards=function(){this.bindableArtboards.forEach(function(d){return d.destroy()})},S.prototype.initData=function(){return g(this,void 0,void 0,function(){var d,v,T,G,X;return y(this,function(ne){switch(ne.label){case 0:return this.src?(d=this,[4,Z(this.src)]):[3,2];case 1:d.buffer=ne.sent(),ne.label=2;case 2:return this.destroyed?[2]:(this.assetLoader&&(T=new h.CustomFileAssetLoaderWrapper(this.runtime,this.assetLoader),v=T.assetLoader),G=this,[4,this.runtime.load(new Uint8Array(this.buffer),v,this.enableRiveAssetCDN)]);case 3:return G.file=ne.sent(),X=new h.FileFinalizer(this.file),h.finalizationRegistry.register(this,X),this.destroyed?(this.releaseFile(),[2]):(this.file!==null?this.eventManager.fire({type:O.Load,data:this}):this.fireLoadError(S.fileLoadErrorMessage),[2])}})})},S.prototype.init=function(){return g(this,void 0,void 0,function(){var d,v;return y(this,function(T){switch(T.label){case 0:if(!this.src&&!this.buffer)return this.fireLoadError(S.missingErrorMessage),[2];T.label=1;case 1:return T.trys.push([1,4,,5]),d=this,[4,W.awaitInstance()];case 2:return d.runtime=T.sent(),this.destroyed?[2]:[4,this.initData()];case 3:return T.sent(),[3,5];case 4:return v=T.sent(),this.fireLoadError(v instanceof Error?v.message:S.fileLoadErrorMessage),[3,5];case 5:return[2]}})})},S.prototype.fireLoadError=function(d){throw this.eventManager.fire({type:O.LoadError,data:d}),new Error(d)},S.prototype.on=function(d,v){this.eventManager.add({type:d,callback:v})},S.prototype.off=function(d,v){this.eventManager.remove({type:d,callback:v})},S.prototype.cleanup=function(){this.referenceCount-=1,this.referenceCount<=0&&(this.removeAllRiveEventListeners(),this.releaseFile(),this.releaseBindableArtboards(),this.destroyed=!0)},S.prototype.removeAllRiveEventListeners=function(d){this.eventManager.removeAll(d)},S.prototype.getInstance=function(){if(this.file!==null)return this.referenceCount+=1,this.file},S.prototype.destroyIfUnused=function(){this.referenceCount<=0&&this.cleanup()},S.prototype.createBindableArtboard=function(d){if(d!=null){var v=new K(d);return(0,h.createFinalization)(v,v.nativeArtboard),this.bindableArtboards.push(v),v}return null},S.prototype.getArtboard=function(d){var v=this.file.artboardByName(d);if(v!=null)return new P(v,this)},S.prototype.getBindableArtboard=function(d){var v=this.file.bindableArtboardByName(d);return this.createBindableArtboard(v)},S.prototype.getDefaultBindableArtboard=function(){var d=this.file.bindableArtboardDefault();return this.createBindableArtboard(d)},S.prototype.internalBindableArtboardFromArtboard=function(d){var v=this.file.internalBindableArtboardFromArtboard(d);return this.createBindableArtboard(v)},S.prototype.viewModelByName=function(d){var v=this.file.viewModelByName(d);return v!==null?new Oe(v):null},S.missingErrorMessage="Rive source file or data buffer required",S.fileLoadErrorMessage="The file failed to load",S})(),We=(function(){function S(d){var v=this,T,G;this.loaded=!1,this.destroyed=!1,this._observed=null,this.readyForPlaying=!1,this.artboard=null,this.eventCleanup=null,this.shouldDisableRiveListeners=!1,this.automaticallyHandleEvents=!1,this.dispatchPointerExit=!0,this.enableMultiTouch=!1,this.enableRiveAssetCDN=!0,this._volume=1,this._artboardWidth=void 0,this._artboardHeight=void 0,this._devicePixelRatioUsed=1,this._hasZeroSize=!1,this._needsRedraw=!1,this._currentCanvasWidth=0,this._currentCanvasHeight=0,this._audioEventListener=null,this._boundDraw=null,this._viewModelInstance=null,this._dataEnums=null,this.drawOptimization=R.DrawOnChanged,this.durations=[],this.frameTimes=[],this.frameCount=0,this.isTouchScrollEnabled=!1,this.onCanvasResize=function(X){var ne=v._hasZeroSize!==X;v._hasZeroSize=X,X?(!v._layout.maxX||!v._layout.maxY)&&v.resizeToCanvas():ne&&v.resizeDrawingSurfaceToCanvas()},this.renderSecondTimer=0,this._boundDraw=this.draw.bind(this),this.canvas=d.canvas,d.canvas.constructor===HTMLCanvasElement&&(this._observed=me.add(this.canvas,this.onCanvasResize)),this._currentCanvasWidth=this.canvas.width,this._currentCanvasHeight=this.canvas.height,this.src=d.src,this.buffer=d.buffer,this.riveFile=d.riveFile,this.layout=(T=d.layout)!==null&&T!==void 0?T:new N,this.shouldDisableRiveListeners=!!d.shouldDisableRiveListeners,this.isTouchScrollEnabled=!!d.isTouchScrollEnabled,this.automaticallyHandleEvents=!!d.automaticallyHandleEvents,this.dispatchPointerExit=d.dispatchPointerExit===!1?d.dispatchPointerExit:this.dispatchPointerExit,this.enableMultiTouch=!!d.enableMultiTouch,this.drawOptimization=(G=d.drawingOptions)!==null&&G!==void 0?G:this.drawOptimization,this.enableRiveAssetCDN=d.enableRiveAssetCDN===void 0?!0:d.enableRiveAssetCDN,this.eventManager=new re,d.onLoad&&this.on(O.Load,d.onLoad),d.onLoadError&&this.on(O.LoadError,d.onLoadError),d.onPlay&&this.on(O.Play,d.onPlay),d.onPause&&this.on(O.Pause,d.onPause),d.onStop&&this.on(O.Stop,d.onStop),d.onLoop&&this.on(O.Loop,d.onLoop),d.onStateChange&&this.on(O.StateChange,d.onStateChange),d.onAdvance&&this.on(O.Advance,d.onAdvance),d.onload&&!d.onLoad&&this.on(O.Load,d.onload),d.onloaderror&&!d.onLoadError&&this.on(O.LoadError,d.onloaderror),d.onplay&&!d.onPlay&&this.on(O.Play,d.onplay),d.onpause&&!d.onPause&&this.on(O.Pause,d.onpause),d.onstop&&!d.onStop&&this.on(O.Stop,d.onstop),d.onloop&&!d.onLoop&&this.on(O.Loop,d.onloop),d.onstatechange&&!d.onStateChange&&this.on(O.StateChange,d.onstatechange),d.assetLoader&&(this.assetLoader=d.assetLoader),this.taskQueue=new fe(this.eventManager),this.init({src:this.src,buffer:this.buffer,riveFile:this.riveFile,autoplay:d.autoplay,autoBind:d.autoBind,animations:d.animations,stateMachines:d.stateMachines,artboard:d.artboard,useOffscreenRenderer:d.useOffscreenRenderer})}return Object.defineProperty(S.prototype,"viewModelCount",{get:function(){return this.file.viewModelCount()},enumerable:!1,configurable:!0}),S.new=function(d){return console.warn("This function is deprecated: please use `new Rive({})` instead"),new S(d)},S.prototype.onSystemAudioChanged=function(){this.volume=this._volume},S.prototype.init=function(d){var v=this,T=d.src,G=d.buffer,X=d.riveFile,ne=d.animations,he=d.stateMachines,_e=d.artboard,xe=d.autoplay,De=xe===void 0?!1:xe,nt=d.useOffscreenRenderer,Ke=nt===void 0?!1:nt,ve=d.autoBind,V=ve===void 0?!1:ve;if(!this.destroyed){if(this.src=T,this.buffer=G,this.riveFile=X,!this.src&&!this.buffer&&!this.riveFile)throw new w(S.missingErrorMessage);var Pe=ge(ne),Re=ge(he);this.loaded=!1,this.readyForPlaying=!1,W.awaitInstance().then(function(He){v.destroyed||(v.runtime=He,v.removeRiveListeners(),v.deleteRiveRenderer(),v.renderer=v.runtime.makeRenderer(v.canvas,Ke),v.canvas.width||v.canvas.height||v.resizeDrawingSurfaceToCanvas(),v.initData(_e,Pe,Re,De,V).then(function(Ee){if(Ee)return v.setupRiveListeners()}).catch(function(Ee){console.error(Ee)}))}).catch(function(He){console.error(He)})}},S.prototype.setupRiveListeners=function(d){var v=this;if(this.eventCleanup&&this.eventCleanup(),!this.shouldDisableRiveListeners){var T=(this.animator.stateMachines||[]).filter(function(he){return he.playing&&v.runtime.hasListeners(he.instance)}).map(function(he){return he.instance}),G=this.isTouchScrollEnabled,X=this.dispatchPointerExit,ne=this.enableMultiTouch;d&&"isTouchScrollEnabled"in d&&(G=d.isTouchScrollEnabled),this.eventCleanup=(0,h.registerTouchInteractions)({canvas:this.canvas,artboard:this.artboard,stateMachines:T,renderer:this.renderer,rive:this.runtime,fit:this._layout.runtimeFit(this.runtime),alignment:this._layout.runtimeAlignment(this.runtime),isTouchScrollEnabled:G,dispatchPointerExit:X,enableMultiTouch:ne,layoutScaleFactor:this._layout.layoutScaleFactor})}},S.prototype.removeRiveListeners=function(){this.eventCleanup&&(this.eventCleanup(),this.eventCleanup=null)},S.prototype.initializeAudio=function(){var d=this,v;ue.status==le.UNAVAILABLE&&!((v=this.artboard)===null||v===void 0)&&v.hasAudio&&this._audioEventListener===null&&(this._audioEventListener={type:O.AudioStatusChange,callback:function(){return d.onSystemAudioChanged()}},ue.add(this._audioEventListener),ue.establishAudio())},S.prototype.initArtboardSize=function(){this.artboard&&(this._artboardWidth=this.artboard.width=this._artboardWidth||this.artboard.width,this._artboardHeight=this.artboard.height=this._artboardHeight||this.artboard.height)},S.prototype.initData=function(d,v,T,G,X){return g(this,void 0,void 0,function(){var ne,he,_e,xe;return y(this,function(De){switch(De.label){case 0:return De.trys.push([0,3,,4]),this.riveFile!=null?[3,2]:(ne=new Ce({src:this.src,buffer:this.buffer,enableRiveAssetCDN:this.enableRiveAssetCDN,assetLoader:this.assetLoader}),this.riveFile=ne,[4,ne.init()]);case 1:if(De.sent(),this.destroyed)return ne.destroyIfUnused(),[2,!1];De.label=2;case 2:return this.file=this.riveFile.getInstance(),this.initArtboard(d,v,T,G,X),this.initArtboardSize(),this.initializeAudio(),this.loaded=!0,this.eventManager.fire({type:O.Load,data:(xe=this.src)!==null&&xe!==void 0?xe:"buffer"}),this.animator.advanceIfPaused(),this.readyForPlaying=!0,this.taskQueue.process(),this.drawFrame(),[2,!0];case 3:return he=De.sent(),_e=b(he),console.warn(_e),this.eventManager.fire({type:O.LoadError,data:_e}),[2,Promise.reject(_e)];case 4:return[2]}})})},S.prototype.initArtboard=function(d,v,T,G,X){if(this.file){var ne=d?this.file.artboardByName(d):this.file.defaultArtboard();if(!ne){var he="Invalid artboard name or no default artboard";console.warn(he),this.eventManager.fire({type:O.LoadError,data:he});return}this.artboard=ne,ne.volume=this._volume*ue.systemVolume,this.animator=new Te(this.runtime,this.artboard,this.eventManager);var _e;if(v.length>0||T.length>0?(_e=v.concat(T),this.animator.initLinearAnimations(v,G),this.animator.initStateMachines(T,G)):_e=[this.animator.atLeastOne(G,!1)],this.taskQueue.add({event:{type:G?O.Play:O.Pause,data:_e}}),X){var xe=this.file.defaultArtboardViewModel(ne);if(xe!==null){var De=xe.defaultInstance();if(De!==null){var nt=new Xe(De,null);(0,h.createFinalization)(nt,nt.runtimeInstance),this.bindViewModelInstance(nt)}}}}},S.prototype.drawFrame=function(){var d,v;!((d=document?.timeline)===null||d===void 0)&&d.currentTime?this.loaded&&this.artboard&&!this.frameRequestId&&(this._boundDraw(document.timeline.currentTime),(v=this.runtime)===null||v===void 0||v.resolveAnimationFrame()):this.scheduleRendering()},S.prototype._canvasSizeChanged=function(){var d=!1;return this.canvas&&(this.canvas.width!==this._currentCanvasWidth&&(this._currentCanvasWidth=this.canvas.width,d=!0),this.canvas.height!==this._currentCanvasHeight&&(this._currentCanvasHeight=this.canvas.height,d=!0)),d},S.prototype.draw=function(d,v){var T;this.frameRequestId=null;var G=performance.now();this.lastRenderTime||(this.lastRenderTime=d),this.renderSecondTimer+=d-this.lastRenderTime,this.renderSecondTimer>5e3&&(this.renderSecondTimer=0,v?.());var X=(d-this.lastRenderTime)/1e3;this.lastRenderTime=d;for(var ne=this.animator.animations.filter(function(At){return At.playing||At.needsScrub}).sort(function(At){return At.needsScrub?-1:1}),he=0,_e=ne;he<_e.length;he++){var xe=_e[he];xe.advance(X),xe.instance.didLoop&&(xe.loopCount+=1),xe.apply(1)}for(var De=this.animator.stateMachines.filter(function(At){return At.playing}),nt=0,Ke=De;nt<Ke.length;nt++){var ve=Ke[nt],V=ve.reportedEventCount();if(V)for(var Pe=0;Pe<V;Pe++){var Re=ve.reportedEventAt(Pe);if(Re)if(Re.type===de.OpenUrl){if(this.eventManager.fire({type:O.RiveEvent,data:Re}),this.automaticallyHandleEvents){var He=document.createElement("a"),Ee=Re,_t=Ee.url,pt=Ee.target,Et=(0,h.sanitizeUrl)(_t);_t&&He.setAttribute("href",Et),pt&&He.setAttribute("target",pt),Et&&Et!==h.BLANK_URL&&He.click()}}else this.eventManager.fire({type:O.RiveEvent,data:Re})}ve.advanceAndApply(X)}this.animator.stateMachines.length==0&&this.artboard.advance(X);var bt=this.renderer;this._hasZeroSize||(this.drawOptimization==R.AlwaysDraw||this.artboard.didChange()||this._needsRedraw||this._canvasSizeChanged())&&(bt.clear(),bt.save(),this.alignRenderer(),this.artboard.draw(bt),bt.restore(),bt.flush(),this._needsRedraw=!1),this.animator.handleLooping(),this.animator.handleStateChanges(),this.animator.handleAdvancing(X),this.frameCount++;var je=performance.now();for(this.frameTimes.push(je),this.durations.push(je-G);this.frameTimes[0]<=je-1e3;)this.frameTimes.shift(),this.durations.shift();(T=this._viewModelInstance)===null||T===void 0||T.handleCallbacks(),this.animator.isPlaying?this.scheduleRendering():this.animator.isPaused?this.lastRenderTime=0:this.animator.isStopped&&(this.lastRenderTime=0)},S.prototype.alignRenderer=function(){var d=this,v=d.renderer,T=d.runtime,G=d._layout,X=d.artboard;v.align(G.runtimeFit(T),G.runtimeAlignment(T),{minX:G.minX,minY:G.minY,maxX:G.maxX,maxY:G.maxY},X.bounds,this._devicePixelRatioUsed*G.layoutScaleFactor)},Object.defineProperty(S.prototype,"fps",{get:function(){return this.durations.length},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"frameTime",{get:function(){return this.durations.length===0?0:(this.durations.reduce(function(d,v){return d+v},0)/this.durations.length).toFixed(4)},enumerable:!1,configurable:!0}),S.prototype.cleanup=function(){var d,v;this.destroyed=!0,this.stopRendering(),this.cleanupInstances(),this._observed!==null&&me.remove(this._observed),this.removeRiveListeners(),this.file&&((d=this.riveFile)===null||d===void 0||d.cleanup(),this.file=null),this.riveFile=null,this.deleteRiveRenderer(),this._audioEventListener!==null&&(ue.remove(this._audioEventListener),this._audioEventListener=null),(v=this._viewModelInstance)===null||v===void 0||v.cleanup(),this._viewModelInstance=null,this._dataEnums=null},S.prototype.deleteRiveRenderer=function(){var d;(d=this.renderer)===null||d===void 0||d.delete(),this.renderer=null},S.prototype.cleanupInstances=function(){this.eventCleanup!==null&&this.eventCleanup(),this.stop(),this.artboard&&(this.artboard.delete(),this.artboard=null)},S.prototype.retrieveTextRun=function(d){var v;if(!d){console.warn("No text run name provided");return}if(!this.artboard){console.warn("Tried to access text run, but the Artboard is null");return}var T=this.artboard.textRun(d);if(!T){console.warn("Could not access a text run with name '".concat(d,"' in the '").concat((v=this.artboard)===null||v===void 0?void 0:v.name,"' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime."));return}return T},S.prototype.getTextRunValue=function(d){var v=this.retrieveTextRun(d);return v?v.text:void 0},S.prototype.setTextRunValue=function(d,v){var T=this.retrieveTextRun(d);T&&(T.text=v)},S.prototype.play=function(d,v){var T=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return T.play(d,v)}});return}this.animator.play(d),this.eventCleanup&&this.eventCleanup(),this.setupRiveListeners(),this.startRendering()},S.prototype.pause=function(d){var v=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return v.pause(d)}});return}this.eventCleanup&&this.eventCleanup(),this.animator.pause(d)},S.prototype.scrub=function(d,v){var T=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return T.scrub(d,v)}});return}this.animator.scrub(d,v||0),this.drawFrame()},S.prototype.stop=function(d){var v=this;if(d=ge(d),!this.readyForPlaying){this.taskQueue.add({action:function(){return v.stop(d)}});return}this.animator&&this.animator.stop(d),this.eventCleanup&&this.eventCleanup()},S.prototype.reset=function(d){var v,T,G=d?.artboard,X=ge(d?.animations),ne=ge(d?.stateMachines),he=(v=d?.autoplay)!==null&&v!==void 0?v:!1,_e=(T=d?.autoBind)!==null&&T!==void 0?T:!1;this.cleanupInstances(),this.initArtboard(G,X,ne,he,_e),this.taskQueue.process()},S.prototype.load=function(d){this.file=null,this.stop(),this.init(d)},Object.defineProperty(S.prototype,"layout",{get:function(){return this._layout},set:function(d){this._layout=d,(!d.maxX||!d.maxY)&&this.resizeToCanvas(),this.loaded&&!this.animator.isPlaying&&this.drawFrame()},enumerable:!1,configurable:!0}),S.prototype.resizeToCanvas=function(){this._layout=this.layout.copyWith({minX:0,minY:0,maxX:this.canvas.width,maxY:this.canvas.height})},S.prototype.resizeDrawingSurfaceToCanvas=function(d){if(this.canvas instanceof HTMLCanvasElement&&window){var v=this.canvas.getBoundingClientRect(),T=v.width,G=v.height,X=d||window.devicePixelRatio||1;if(this.devicePixelRatioUsed=X,this.canvas.width=X*T,this.canvas.height=X*G,this._needsRedraw=!0,this.resizeToCanvas(),this.drawFrame(),this.layout.fit===M.Layout){var ne=this._layout.layoutScaleFactor;this.artboard.width=T/ne,this.artboard.height=G/ne}}},Object.defineProperty(S.prototype,"source",{get:function(){return this.src},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"activeArtboard",{get:function(){return this.artboard?this.artboard.name:""},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"animationNames",{get:function(){if(!this.loaded||!this.artboard)return[];for(var d=[],v=0;v<this.artboard.animationCount();v++)d.push(this.artboard.animationByIndex(v).name);return d},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"stateMachineNames",{get:function(){if(!this.loaded||!this.artboard)return[];for(var d=[],v=0;v<this.artboard.stateMachineCount();v++)d.push(this.artboard.stateMachineByIndex(v).name);return d},enumerable:!1,configurable:!0}),S.prototype.stateMachineInputs=function(d){if(this.loaded){var v=this.animator.stateMachines.find(function(T){return T.name===d});return v?.inputs}},S.prototype.retrieveInputAtPath=function(d,v){if(!d){console.warn("No input name provided for path '".concat(v,"'"));return}if(!this.artboard){console.warn("Tried to access input: '".concat(d,"', at path: '").concat(v,"', but the Artboard is null"));return}var T=this.artboard.inputByPath(d,v);if(!T){console.warn("Could not access an input with name: '".concat(d,"', at path:'").concat(v,"'"));return}return T},S.prototype.setBooleanStateAtPath=function(d,v,T){var G=this.retrieveInputAtPath(d,T);G&&(G.type===F.Boolean?G.asBool().value=v:console.warn("Input with name: '".concat(d,"', at path:'").concat(T,"' is not a boolean")))},S.prototype.setNumberStateAtPath=function(d,v,T){var G=this.retrieveInputAtPath(d,T);G&&(G.type===F.Number?G.asNumber().value=v:console.warn("Input with name: '".concat(d,"', at path:'").concat(T,"' is not a number")))},S.prototype.fireStateAtPath=function(d,v){var T=this.retrieveInputAtPath(d,v);T&&(T.type===F.Trigger?T.asTrigger().fire():console.warn("Input with name: '".concat(d,"', at path:'").concat(v,"' is not a trigger")))},S.prototype.retrieveTextAtPath=function(d,v){if(!d){console.warn("No text name provided for path '".concat(v,"'"));return}if(!v){console.warn("No path provided for text '".concat(d,"'"));return}if(!this.artboard){console.warn("Tried to access text: '".concat(d,"', at path: '").concat(v,"', but the Artboard is null"));return}var T=this.artboard.textByPath(d,v);if(!T){console.warn("Could not access text with name: '".concat(d,"', at path:'").concat(v,"'"));return}return T},S.prototype.getTextRunValueAtPath=function(d,v){var T=this.retrieveTextAtPath(d,v);if(!T){console.warn("Could not get text with name: '".concat(d,"', at path:'").concat(v,"'"));return}return T.text},S.prototype.setTextRunValueAtPath=function(d,v,T){var G=this.retrieveTextAtPath(d,T);if(!G){console.warn("Could not set text with name: '".concat(d,"', at path:'").concat(T,"'"));return}G.text=v},Object.defineProperty(S.prototype,"playingStateMachineNames",{get:function(){return this.loaded?this.animator.stateMachines.filter(function(d){return d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"playingAnimationNames",{get:function(){return this.loaded?this.animator.animations.filter(function(d){return d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"pausedAnimationNames",{get:function(){return this.loaded?this.animator.animations.filter(function(d){return!d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"pausedStateMachineNames",{get:function(){return this.loaded?this.animator.stateMachines.filter(function(d){return!d.playing}).map(function(d){return d.name}):[]},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPlaying",{get:function(){return this.animator.isPlaying},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isPaused",{get:function(){return this.animator.isPaused},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"isStopped",{get:function(){var d,v;return(v=(d=this.animator)===null||d===void 0?void 0:d.isStopped)!==null&&v!==void 0?v:!0},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"bounds",{get:function(){return this.artboard?this.artboard.bounds:void 0},enumerable:!1,configurable:!0}),S.prototype.on=function(d,v){this.eventManager.add({type:d,callback:v})},S.prototype.off=function(d,v){this.eventManager.remove({type:d,callback:v})},S.prototype.unsubscribe=function(d,v){console.warn("This function is deprecated: please use `off()` instead."),this.off(d,v)},S.prototype.removeAllRiveEventListeners=function(d){this.eventManager.removeAll(d)},S.prototype.unsubscribeAll=function(d){console.warn("This function is deprecated: please use `removeAllRiveEventListeners()` instead."),this.removeAllRiveEventListeners(d)},S.prototype.stopRendering=function(){this.loaded&&this.frameRequestId&&(this.runtime.cancelAnimationFrame?this.runtime.cancelAnimationFrame(this.frameRequestId):cancelAnimationFrame(this.frameRequestId),this.frameRequestId=null)},S.prototype.startRendering=function(){this.drawFrame()},S.prototype.scheduleRendering=function(){this.loaded&&this.artboard&&!this.frameRequestId&&(this.runtime.requestAnimationFrame?this.frameRequestId=this.runtime.requestAnimationFrame(this._boundDraw):this.frameRequestId=requestAnimationFrame(this._boundDraw))},S.prototype.enableFPSCounter=function(d){this.runtime.enableFPSCounter(d)},S.prototype.disableFPSCounter=function(){this.runtime.disableFPSCounter()},Object.defineProperty(S.prototype,"contents",{get:function(){if(this.loaded){for(var d={artboards:[]},v=0;v<this.file.artboardCount();v++){for(var T=this.file.artboardByIndex(v),G={name:T.name,animations:[],stateMachines:[]},X=0;X<T.animationCount();X++){var ne=T.animationByIndex(X);G.animations.push(ne.name)}for(var he=0;he<T.stateMachineCount();he++){for(var _e=T.stateMachineByIndex(he),xe=_e.name,De=new this.runtime.StateMachineInstance(_e,T),nt=[],Ke=0;Ke<De.inputCount();Ke++){var ve=De.input(Ke);nt.push({name:ve.name,type:ve.type})}G.stateMachines.push({name:xe,inputs:nt})}d.artboards.push(G)}return d}},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"volume",{get:function(){return this.artboard&&this.artboard.volume!==this._volume&&(this._volume=this.artboard.volume),this._volume},set:function(d){this._volume=d,this.artboard&&(this.artboard.volume=d*ue.systemVolume)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"artboardWidth",{get:function(){var d;return this.artboard?this.artboard.width:(d=this._artboardWidth)!==null&&d!==void 0?d:0},set:function(d){this._artboardWidth=d,this.artboard&&(this.artboard.width=d)},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"artboardHeight",{get:function(){var d;return this.artboard?this.artboard.height:(d=this._artboardHeight)!==null&&d!==void 0?d:0},set:function(d){this._artboardHeight=d,this.artboard&&(this.artboard.height=d)},enumerable:!1,configurable:!0}),S.prototype.resetArtboardSize=function(){this.artboard?(this.artboard.resetArtboardSize(),this._artboardWidth=this.artboard.width,this._artboardHeight=this.artboard.height):(this._artboardWidth=void 0,this._artboardHeight=void 0)},Object.defineProperty(S.prototype,"devicePixelRatioUsed",{get:function(){return this._devicePixelRatioUsed},set:function(d){this._devicePixelRatioUsed=d},enumerable:!1,configurable:!0}),S.prototype.bindViewModelInstance=function(d){var v;this.artboard&&!this.destroyed&&d&&d.runtimeInstance&&(d.internalIncrementReferenceCount(),(v=this._viewModelInstance)===null||v===void 0||v.cleanup(),this._viewModelInstance=d,this.animator.stateMachines.length>0?this.animator.stateMachines.forEach(function(T){return T.bindViewModelInstance(d)}):this.artboard.bindViewModelInstance(d.runtimeInstance))},Object.defineProperty(S.prototype,"viewModelInstance",{get:function(){return this._viewModelInstance},enumerable:!1,configurable:!0}),S.prototype.viewModelByIndex=function(d){var v=this.file.viewModelByIndex(d);return v!==null?new Oe(v):null},S.prototype.viewModelByName=function(d){var v;return(v=this.riveFile)===null||v===void 0?void 0:v.viewModelByName(d)},S.prototype.enums=function(){if(this._dataEnums===null){var d=this.file.enums();this._dataEnums=d.map(function(v){return new et(v)})}return this._dataEnums},S.prototype.defaultViewModel=function(){if(this.artboard){var d=this.file.defaultArtboardViewModel(this.artboard);if(d)return new Oe(d)}return null},S.prototype.getArtboard=function(d){var v,T;return(T=(v=this.riveFile)===null||v===void 0?void 0:v.getArtboard(d))!==null&&T!==void 0?T:null},S.prototype.getBindableArtboard=function(d){var v,T;return(T=(v=this.riveFile)===null||v===void 0?void 0:v.getBindableArtboard(d))!==null&&T!==void 0?T:null},S.prototype.getDefaultBindableArtboard=function(){var d,v;return(v=(d=this.riveFile)===null||d===void 0?void 0:d.getDefaultBindableArtboard())!==null&&v!==void 0?v:null},S.missingErrorMessage="Rive source file or data buffer required",S.cleanupErrorMessage="Attempt to use file after calling cleanup.",S})(),Oe=(function(){function S(d){this._viewModel=d}return Object.defineProperty(S.prototype,"instanceCount",{get:function(){return this._viewModel.instanceCount},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"name",{get:function(){return this._viewModel.name},enumerable:!1,configurable:!0}),S.prototype.instanceByIndex=function(d){var v=this._viewModel.instanceByIndex(d);if(v!==null){var T=new Xe(v,null);return(0,h.createFinalization)(T,v),T}return null},S.prototype.instanceByName=function(d){var v=this._viewModel.instanceByName(d);if(v!==null){var T=new Xe(v,null);return(0,h.createFinalization)(T,v),T}return null},S.prototype.defaultInstance=function(){var d=this._viewModel.defaultInstance();if(d!==null){var v=new Xe(d,null);return(0,h.createFinalization)(v,d),v}return null},S.prototype.instance=function(){var d=this._viewModel.instance();if(d!==null){var v=new Xe(d,null);return(0,h.createFinalization)(v,d),v}return null},Object.defineProperty(S.prototype,"properties",{get:function(){return this._viewModel.getProperties()},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"instanceNames",{get:function(){return this._viewModel.getInstanceNames()},enumerable:!1,configurable:!0}),S})(),et=(function(){function S(d){this._dataEnum=d}return Object.defineProperty(S.prototype,"name",{get:function(){return this._dataEnum.name},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"values",{get:function(){return this._dataEnum.values},enumerable:!1,configurable:!0}),S})(),Be;(function(S){S.Number="number",S.String="string",S.Boolean="boolean",S.Color="color",S.Trigger="trigger",S.Enum="enum",S.List="list",S.Image="image",S.Artboard="artboard"})(Be||(Be={}));var Xe=(function(){function S(d,v){this._parents=[],this._children=[],this._viewModelInstances=new Map,this._propertiesWithCallbacks=[],this._referenceCount=0,this.selfUnref=!1,this._runtimeInstance=d,v!==null&&this._parents.push(v)}return Object.defineProperty(S.prototype,"runtimeInstance",{get:function(){return this._runtimeInstance},enumerable:!1,configurable:!0}),Object.defineProperty(S.prototype,"nativeInstance",{get:function(){return this._runtimeInstance},enumerable:!1,configurable:!0}),S.prototype.handleCallbacks=function(){this._propertiesWithCallbacks.length!==0&&(this._propertiesWithCallbacks.forEach(function(d){d.handleCallbacks()}),this._propertiesWithCallbacks.forEach(function(d){d.clearChanges()})),this._children.forEach(function(d){return d.handleCallbacks()})},S.prototype.addParent=function(d){this._parents.includes(d)||(this._parents.push(d),(this._propertiesWithCallbacks.length>0||this._children.length>0)&&d.addToViewModelCallbacks(this))},S.prototype.removeParent=function(d){var v=this._parents.indexOf(d);if(v!==-1){var T=this._parents[v];T.removeFromViewModelCallbacks(this),this._parents.splice(v,1)}},S.prototype.addToPropertyCallbacks=function(d){var v=this;this._propertiesWithCallbacks.includes(d)||(this._propertiesWithCallbacks.push(d),this._propertiesWithCallbacks.length>0&&this._parents.forEach(function(T){T.addToViewModelCallbacks(v)}))},S.prototype.removeFromPropertyCallbacks=function(d){var v=this;this._propertiesWithCallbacks.includes(d)&&(this._propertiesWithCallbacks=this._propertiesWithCallbacks.filter(function(T){return T!==d}),this._children.length===0&&this._propertiesWithCallbacks.length===0&&this._parents.forEach(function(T){T.removeFromViewModelCallbacks(v)}))},S.prototype.addToViewModelCallbacks=function(d){var v=this;this._children.includes(d)||(this._children.push(d),this._parents.forEach(function(T){T.addToViewModelCallbacks(v)}))},S.prototype.removeFromViewModelCallbacks=function(d){var v=this;this._children.includes(d)&&(this._children=this._children.filter(function(T){return T!==d}),this._children.length===0&&this._propertiesWithCallbacks.length===0&&this._parents.forEach(function(T){T.removeFromViewModelCallbacks(v)}))},S.prototype.clearCallbacks=function(){this._propertiesWithCallbacks.forEach(function(d){d.clearCallbacks()})},S.prototype.propertyFromPath=function(d,v){var T=d.split("/");return this.propertyFromPathSegments(T,0,v)},S.prototype.viewModelFromPathSegments=function(d,v){var T=this.internalViewModelInstance(d[v]);return T!==null?v==d.length-1?T:T.viewModelFromPathSegments(d,v++):null},S.prototype.propertyFromPathSegments=function(d,v,T){var G,X,ne,he,_e,xe,De,nt,Ke,ve,V,Pe,Re,He,Ee,_t,pt,Et;if(v<d.length-1){var bt=this.internalViewModelInstance(d[v]);return bt!==null?bt.propertyFromPathSegments(d,v+1,T):null}var je=null;switch(T){case Be.Number:if(je=(X=(G=this._runtimeInstance)===null||G===void 0?void 0:G.number(d[v]))!==null&&X!==void 0?X:null,je!==null)return new Ct(je,this);break;case Be.String:if(je=(he=(ne=this._runtimeInstance)===null||ne===void 0?void 0:ne.string(d[v]))!==null&&he!==void 0?he:null,je!==null)return new $(je,this);break;case Be.Boolean:if(je=(xe=(_e=this._runtimeInstance)===null||_e===void 0?void 0:_e.boolean(d[v]))!==null&&xe!==void 0?xe:null,je!==null)return new $e(je,this);break;case Be.Color:if(je=(nt=(De=this._runtimeInstance)===null||De===void 0?void 0:De.color(d[v]))!==null&&nt!==void 0?nt:null,je!==null)return new Ge(je,this);break;case Be.Trigger:if(je=(ve=(Ke=this._runtimeInstance)===null||Ke===void 0?void 0:Ke.trigger(d[v]))!==null&&ve!==void 0?ve:null,je!==null)return new tt(je,this);break;case Be.Enum:if(je=(Pe=(V=this._runtimeInstance)===null||V===void 0?void 0:V.enum(d[v]))!==null&&Pe!==void 0?Pe:null,je!==null)return new Fe(je,this);break;case Be.List:if(je=(He=(Re=this._runtimeInstance)===null||Re===void 0?void 0:Re.list(d[v]))!==null&&He!==void 0?He:null,je!==null)return new xt(je,this);break;case Be.Image:if(je=(_t=(Ee=this._runtimeInstance)===null||Ee===void 0?void 0:Ee.image(d[v]))!==null&&_t!==void 0?_t:null,je!==null)return new I(je,this);break;case Be.Artboard:if(je=(Et=(pt=this._runtimeInstance)===null||pt===void 0?void 0:pt.artboard(d[v]))!==null&&Et!==void 0?Et:null,je!==null)return new C(je,this);break}return null},S.prototype.internalViewModelInstance=function(d){var v;if(this._viewModelInstances.has(d))return this._viewModelInstances.get(d);var T=(v=this._runtimeInstance)===null||v===void 0?void 0:v.viewModel(d);if(T!==null){var G=new S(T,this);return(0,h.createFinalization)(G,T),G.internalIncrementReferenceCount(),this._viewModelInstances.set(d,G),G}return null},S.prototype.number=function(d){var v=this.propertyFromPath(d,Be.Number);return v},S.prototype.string=function(d){var v=this.propertyFromPath(d,Be.String);return v},S.prototype.boolean=function(d){var v=this.propertyFromPath(d,Be.Boolean);return v},S.prototype.color=function(d){var v=this.propertyFromPath(d,Be.Color);return v},S.prototype.trigger=function(d){var v=this.propertyFromPath(d,Be.Trigger);return v},S.prototype.enum=function(d){var v=this.propertyFromPath(d,Be.Enum);return v},S.prototype.list=function(d){var v=this.propertyFromPath(d,Be.List);return v},S.prototype.image=function(d){var v=this.propertyFromPath(d,Be.Image);return v},S.prototype.artboard=function(d){var v=this.propertyFromPath(d,Be.Artboard);return v},S.prototype.viewModel=function(d){var v=d.split("/"),T=v.length>1?this.viewModelFromPathSegments(v.slice(0,v.length-1),0):this;return T!=null?T.internalViewModelInstance(v[v.length-1]):null},S.prototype.internalReplaceViewModel=function(d,v){var T;if(v.runtimeInstance!==null){var G=((T=this._runtimeInstance)===null||T===void 0?void 0:T.replaceViewModel(d,v.runtimeInstance))||!1;if(G){v.internalIncrementReferenceCount();var X=this.internalViewModelInstance(d);X!==null&&(X.removeParent(this),this._children.includes(X)&&(this._children=this._children.filter(function(ne){return ne!==X})),X.cleanup()),this._viewModelInstances.set(d,v),v.addParent(this)}return G}return!1},S.prototype.replaceViewModel=function(d,v){var T,G=d.split("/"),X=G.length>1?this.viewModelFromPathSegments(G.slice(0,G.length-1),0):this;return(T=X?.internalReplaceViewModel(G[G.length-1],v))!==null&&T!==void 0?T:!1},S.prototype.incrementReferenceCount=function(){var d;this._referenceCount++,(d=this._runtimeInstance)===null||d===void 0||d.incrementReferenceCount()},S.prototype.decrementReferenceCount=function(){var d;this._referenceCount--,(d=this._runtimeInstance)===null||d===void 0||d.decrementReferenceCount()},Object.defineProperty(S.prototype,"properties",{get:function(){var d;return((d=this._runtimeInstance)===null||d===void 0?void 0:d.getProperties().map(function(v){return m({},v)}))||[]},enumerable:!1,configurable:!0}),S.prototype.internalIncrementReferenceCount=function(){this._referenceCount++},S.prototype.cleanup=function(){var d=this,v;if(this._referenceCount--,this._referenceCount<=0){this.selfUnref&&((v=this._runtimeInstance)===null||v===void 0||v.unref()),this._runtimeInstance=null,this.clearCallbacks(),this._propertiesWithCallbacks=[],this._viewModelInstances.forEach(function(X){X.cleanup()}),this._viewModelInstances.clear();var T=_([],this._children,!0);this._children.length=0;var G=_([],this._parents,!0);this._parents.length=0,T.forEach(function(X){X.removeParent(d)}),G.forEach(function(X){X.removeFromViewModelCallbacks(d)})}},S})(),Ze=(function(){function S(d,v){this.callbacks=[],this._viewModelInstanceValue=d,this._parentViewModel=v}return S.prototype.on=function(d){this.callbacks.length===0&&this._viewModelInstanceValue.clearChanges(),this.callbacks.includes(d)||(this.callbacks.push(d),this._parentViewModel.addToPropertyCallbacks(this))},S.prototype.off=function(d){d?this.callbacks=this.callbacks.filter(function(v){return v!==d}):this.callbacks.length=0,this.callbacks.length===0&&this._parentViewModel.removeFromPropertyCallbacks(this)},S.prototype.internalHandleCallback=function(d){},S.prototype.handleCallbacks=function(){var d=this;this._viewModelInstanceValue.hasChanged&&this.callbacks.forEach(function(v){d.internalHandleCallback(v)})},S.prototype.clearChanges=function(){this._viewModelInstanceValue.clearChanges()},S.prototype.clearCallbacks=function(){this.callbacks.length=0},Object.defineProperty(S.prototype,"name",{get:function(){return this._viewModelInstanceValue.name},enumerable:!1,configurable:!0}),S})(),$=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(v){this._viewModelInstanceValue.value=v},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v(this.value)},d})(Ze),Ct=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(v){this._viewModelInstanceValue.value=v},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v(this.value)},d})(Ze),$e=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(v){this._viewModelInstanceValue.value=v},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v(this.value)},d})(Ze),tt=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return d.prototype.trigger=function(){return this._viewModelInstanceValue.trigger()},d.prototype.internalHandleCallback=function(v){v()},d})(Ze),Fe=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(v){this._viewModelInstanceValue.value=v},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"valueIndex",{get:function(){return this._viewModelInstanceValue.valueIndex},set:function(v){this._viewModelInstanceValue.valueIndex=v},enumerable:!1,configurable:!0}),Object.defineProperty(d.prototype,"values",{get:function(){return this._viewModelInstanceValue.values},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v(this.value)},d})(Ze),xt=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"length",{get:function(){return this._viewModelInstanceValue.size},enumerable:!1,configurable:!0}),d.prototype.addInstance=function(v){v.runtimeInstance!=null&&(this._viewModelInstanceValue.addInstance(v.runtimeInstance),v.addParent(this._parentViewModel))},d.prototype.addInstanceAt=function(v,T){return v.runtimeInstance!=null&&this._viewModelInstanceValue.addInstanceAt(v.runtimeInstance,T)?(v.addParent(this._parentViewModel),!0):!1},d.prototype.removeInstance=function(v){v.runtimeInstance!=null&&(this._viewModelInstanceValue.removeInstance(v.runtimeInstance),v.removeParent(this._parentViewModel))},d.prototype.removeInstanceAt=function(v){this._viewModelInstanceValue.removeInstanceAt(v)},d.prototype.instanceAt=function(v){var T=this._viewModelInstanceValue.instanceAt(v);if(T!=null){var G=new Xe(T,this._parentViewModel);return(0,h.createFinalization)(G,T),G}return null},d.prototype.swap=function(v,T){this._viewModelInstanceValue.swap(v,T)},d.prototype.internalHandleCallback=function(v){v()},d})(Ze),Ge=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{get:function(){return this._viewModelInstanceValue.value},set:function(v){this._viewModelInstanceValue.value=v},enumerable:!1,configurable:!0}),d.prototype.rgb=function(v,T,G){this._viewModelInstanceValue.rgb(v,T,G)},d.prototype.rgba=function(v,T,G,X){this._viewModelInstanceValue.argb(X,v,T,G)},d.prototype.argb=function(v,T,G,X){this._viewModelInstanceValue.argb(v,T,G,X)},d.prototype.alpha=function(v){this._viewModelInstanceValue.alpha(v)},d.prototype.opacity=function(v){this._viewModelInstanceValue.alpha(Math.round(Math.max(0,Math.min(1,v))*255))},d.prototype.internalHandleCallback=function(v){v(this.value)},d})(Ze),I=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{set:function(v){var T;this._viewModelInstanceValue.value((T=v?.nativeImage)!==null&&T!==void 0?T:null)},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v()},d})(Ze),C=(function(S){f(d,S);function d(v,T){return S.call(this,v,T)||this}return Object.defineProperty(d.prototype,"value",{set:function(v){var T,G,X;v.isBindableArtboard?X=v:X=v.file.internalBindableArtboardFromArtboard(v.nativeArtboard),this._viewModelInstanceValue.value((T=X?.nativeArtboard)!==null&&T!==void 0?T:null),X?.nativeViewModel&&this._viewModelInstanceValue.viewModelInstance((G=X?.nativeViewModel)!==null&&G!==void 0?G:null)},enumerable:!1,configurable:!0}),d.prototype.internalHandleCallback=function(v){v()},d})(Ze),Z=function(S){return g(void 0,void 0,void 0,function(){var d,v,T;return y(this,function(G){switch(G.label){case 0:return d=new Request(S),[4,fetch(d)];case 1:return v=G.sent(),[4,v.arrayBuffer()];case 2:return T=G.sent(),[2,T]}})})},ge=function(S){return typeof S=="string"?[S]:S instanceof Array?S:[]},be={EventManager:re,TaskQueueManager:fe},Se=function(S){return g(void 0,void 0,void 0,function(){var d,v,T;return y(this,function(G){switch(G.label){case 0:return d=new Promise(function(X){return W.getInstance(function(ne){ne.decodeAudio(S,X)})}),[4,d];case 1:return v=G.sent(),T=new h.AudioWrapper(v),h.finalizationRegistry.register(T,v),[2,T]}})})},Ue=function(S){return g(void 0,void 0,void 0,function(){var d,v,T;return y(this,function(G){switch(G.label){case 0:return d=new Promise(function(X){return W.getInstance(function(ne){ne.decodeImage(S,X)})}),[4,d];case 1:return v=G.sent(),T=new h.ImageWrapper(v),h.finalizationRegistry.register(T,v),[2,T]}})})},Ie=function(S){return g(void 0,void 0,void 0,function(){var d,v,T;return y(this,function(G){switch(G.label){case 0:return d=new Promise(function(X){return W.getInstance(function(ne){ne.decodeFont(S,X)})}),[4,d];case 1:return v=G.sent(),T=new h.FontWrapper(v),h.finalizationRegistry.register(T,v),[2,T]}})})}})(),s})())})(Oo)),Oo.exports}var tM=eM();class Wh{constructor(e,t,n="State Machine 1"){this.canvas=document.getElementById(t),this.cluster=new tM.Rive({src:e,canvas:this.canvas,autoplay:!0,stateMachines:n,autoBind:!0,onLoad:()=>{this.vmi=this.cluster.viewModelInstance}})}getBoolean(e){return this.vmi?this.vmi.boolean(e).value:null}setBoolean(e,t){if(!this.vmi)return null;const n=this.vmi.boolean(e);n.value=t}getNumber(e){return this.vmi?this.vmi.number(e).value:null}setNumber(e,t){if(!this.vmi)return null;const n=this.vmi.number(e);n.value=t}getString(e){return this.vmi?this.vmi.string(e).value:null}setString(e,t){if(!this.vmi)return null;const n=this.vmi.string(e);n.value=t}}let Xh=0,jh=0;const nM=new es;class $d{constructor(e,t,n,i){this.car=e,this.item=this.spawnGameStartGoal(),this.scene=t,this.scene.add(this.item),this.targets=[this.item],this.callback=n,this.checkForCollision=!0,this.elapsed=0,i(this.item.position),this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={}}getMaterial(e){return this.materialCache[e]||(this.materialCache[e]=new ti({color:this.colors[e],flatShading:!0})),this.materialCache[e]}spawnGameStartGoal(){let e=new sn;return nM.load("assets/models/start.glb",t=>{const n=t.scene,i=n.clone(!0),s=n.clone(!0);e.add(i),e.add(s),i.scale.set(10,10,10),s.scale.set(30,30,30),i.traverse(a=>{a.isMesh&&(a.material=this.getMaterial(a.material.name))}),s.traverse(a=>{a.isMesh&&(a.layers.set(3),a.material=this.getMaterial(a.material.name))})},void 0,t=>{console.error(t)}),e.position.set(this.car.getPosition().x,2,this.car.getPosition().z-50),e.layers.set(1),e}update(){const e=Date.now(),t=(e-jh)/1e3;jh=e,this.collision=Yd.checkPlayerCollision(this.car.getPosition(),1.5,this.targets,5),this.collision&&this.onTrigger();const n=Math.PI/4;if(Xh+=t*n,this.item){this.item.rotation.set(0,Xh,0);const i=1.5,s=.2;this.item.position.y=i*Math.sin(2*Math.PI*s*this.elapsed)}}onTrigger(){this.checkForCollision&&(this.callback(),this.scene.remove(this.item),this.checkForCollision=!1)}clear(){this.item&&this.scene.remove(this.item)}getItem(){return this.item}}const iM=new es;let qh=0,Yh=0;class rM{constructor(e,t,n,i,s){this.item=this.spawnPickup(t),this.targets=[this.item],this.scene=e,this.car=n,this.callback=i,this.manager=s,this.checkForCollision=!0,this.elapsed=0,this.colors={Blue:33023,Orange:15435783,Red:13902385},this.materialCache={},setTimeout(this.remove,15e3)}getMaterial(e){return this.materialCache[e]||(this.materialCache[e]=new ti({color:this.colors[e],flatShading:!0})),this.materialCache[e]}spawnPickup(e){const t=new sn;return iM.load("assets/models/BatteryPickup.glb",n=>{const i=n.scene,s=i.clone(!0),a=i.clone(!0);t.add(s),t.add(a),s.scale.set(10,10,10),a.scale.set(30,30,30),s.traverse(l=>{l.isMesh&&(l.material=this.getMaterial(l.material.name))}),a.traverse(l=>{l.isMesh&&(l.material=this.getMaterial(l.material.name),l.layers.set(3))})},void 0,n=>{console.error(n)}),t.position.set(e.x,e.y,e.z),t.layers.set(1),t}update(){const e=Date.now(),t=(e-Yh)/1e3;Yh=e,this.collision=Yd.checkPlayerCollision(this.car.getPosition(),1.5,this.targets,5),this.collision&&this.onTrigger();const n=Math.PI/4;if(qh+=t*n,this.item){this.item.rotation.set(0,qh,0);const i=1.5,s=.2;this.item.position.y=i*Math.sin(2*Math.PI*s*this.elapsed)}}onTrigger(){this.checkForCollision&&(this.callback(),this.scene.remove(this.item),this.checkForCollision=!1,this.manager.remove(this))}clear(){this.item&&this.scene.remove(this.item)}remove=()=>{this.scene.remove(this.item),this.checkForCollision=!1,this.manager.remove(this)}}class sM{constructor(e,t,n,i,s,a){this.car=s,this.scene=e,this.callback=a,this.pickups=[],this.grid=t,this.cellSize=n,this.obsSize=i}loop=()=>{this.pickups.length<3&&this.spawnPickup(),setTimeout(this.loop,5e3)};update(){this.pickups.forEach(e=>{e.update()})}spawnPickup(){const e=this.getRandomDrivablePosition(),t=new rM(this.scene,e,this.car,this.callback,this);this.pickups.push(t),this.scene.add(t.item)}remove(e){const t=this.pickups.findIndex(n=>n===e);t!==-1&&this.pickups.splice(t,1)}getRandomDrivablePosition(){let e=0;const t=100;for(;e<t;){const n=Math.floor(Math.random()*this.cellSize),i=Math.floor(Math.random()*this.cellSize);if(this.grid[n]&&this.grid[n][i]&&this.grid[n][i].placeable)return{x:this.grid[n][i].position.x,y:2,z:this.grid[n][i].position.z};e++}return{x:0,y:0,z:0}}clear(){this.pickups.forEach(e=>{e.clear()})}}const As=()=>navigator.userAgentData?navigator.userAgentData.mobile:/Mobi|Android/i.test(navigator.userAgent);As()&&console.log("Mobile device detected via Client Hints");const Ir=10,Rn=Ir*10,Fr=Rn/Ir,bs=[],Fl=[];let Ol,Or,ic,Si,vt;const gn={};let Vi,Hi,Qo,qr,$h=!1;const oM=document.getElementById("loadingScreen"),aM=document.getElementById("progressBar");let An,rc,Bl=0,lM=1;const cM=2,uM=2,Bo={x:cM*Rn+Rn/2,y:-.8,z:uM*Rn+Rn/2};function hM(){aM.style.width=`${Math.round(Bl*70)}%`}function Kh(){const r=Math.floor(Math.random()*Fl.length);return Fl[r].position}function dM(){Tx(bs,Fl),Ol=new Sx(bs,Rn,Fr),Dx(),ic=new Xx(kt),Mx(kt);const r=new wi({color:8947848}),e=new mn(new Ko(200,200),r);e.rotation.x=-Math.PI/2,e.position.y=0,e.receiveShadow=!0,vt=new Ux(bs,{position:Bo,maxSpeed:1}),kt.add(vt.getMesh()),Vi=new Zx(kt,Ol,bs,Rn,Fr),Hi=new Jx(50),Hi.setPlayerVehicle(vt,2),Qo=new sM(kt,bs,Rn,Fr,vt,()=>vt.setPowerLevel(20)),An=new Wh("assets/rive/grid_runner_gauge.riv","riveCluster"),rc=new Wh("assets/rive/grid_runner_score.riv","riveScore"),window.addEventListener("keydown",t=>{gn[t.key.toLowerCase()]=!0,Zn()}),window.addEventListener("keyup",t=>{gn[t.key.toLowerCase()]=!1,Zn()}),document.getElementById("btnW").addEventListener("touchstart",t=>{t.preventDefault(),gn.w=!0,Zn()}),document.getElementById("btnA").addEventListener("touchstart",t=>{t.preventDefault(),gn.a=!0,Zn()}),document.getElementById("btnS").addEventListener("touchstart",t=>{t.preventDefault(),gn.s=!0,Zn()}),document.getElementById("btnD").addEventListener("touchstart",t=>{t.preventDefault(),gn.d=!0,Zn()}),document.getElementById("btnW").addEventListener("touchend",t=>{t.preventDefault(),gn.w=!1,Zn()}),document.getElementById("btnA").addEventListener("touchend",t=>{t.preventDefault(),gn.a=!1,Zn()}),document.getElementById("btnS").addEventListener("touchend",t=>{t.preventDefault(),gn.s=!1,Zn()}),document.getElementById("btnD").addEventListener("touchend",t=>{t.preventDefault(),gn.d=!1,Zn()}),document.getElementById("control").style.display=As()?"grid":"none",qr=new $d(vt,kt,Kd,ea)}function Zn(){vt.setInput({forward:gn.w||!1,backward:gn.s||!1,left:gn.a||!1,right:gn.d||!1})}function Kd(){Vi.spawnVehicles(20,20),Vi.vehicles.forEach((r,e)=>{Hi.addVehicle(`npc_${e}`,r,5)}),Zd(),Qo.loop()}function Zd(){Si=new Fx(Kh(),Kh(),ea,pM,fM),rn.objective="Go to package for pickup.",rn.score>0&&rn.score/100%3===0&&(rn.difficulty++,Vi.clearVehicles(),Hi.clear(),Vi.spawnVehicles(20+10*rn.difficulty,20+5*rn.difficulty),Vi.vehicles.forEach((r,e)=>{Hi.addVehicle(`npc_${e}`,r,5)}))}function fM(r){rn.score+=r,rc.setNumber("points",rn.score),Si=null,vt.packageHealth=0,Zd()}function pM(){vt.packageHealth=100,rn.objective="Deliver package to dropoff."}const Zh=document.getElementById("gameCanvas");function Jd(){const r=Zh.clientWidth,e=Zh.clientHeight;Ui.setSize(r,e,!1),yi.aspect=r/e,yi.updateProjectionMatrix()}const mM=document.querySelector(".canvas-wrapper");new ResizeObserver(()=>Jd()).observe(mM);Jd();const rn={difficulty:0,score:0,objective:"Drive to starting pad to begin",causeOfEnd:"You ran out of battery"},gM=document.querySelector("#start-game"),_M=document.querySelector("#introPanel");gM.addEventListener("click",()=>{vM()});let Qd=!1;function vM(){Qd=!0,_M.classList.add("hidden")}let Jh=Date.now(),sc=!1;function zl(){const r=Date.now(),e=(r-Jh)/1e3;if(Jh=r,!$h){Bl<=lM?(hM(),Bl+=e):($h=!0,setTimeout(MM,500)),requestAnimationFrame(zl);return}if(qr&&qr.update(),vt.powerLevel=Math.max(0,vt.powerLevel-Math.abs(vt.getVelocity())*1*e),!sc&&(vt.powerLevel<=0||vt.health<=0)&&(vt.powerLevel<=0?rn.causeOfEnd="You ran out of battery.":vt.health<=0&&(rn.causeOfEnd="You car fell apart."),setTimeout(wM(),2e3)),Qd&&vt.update(e),Vi.update(e),Qo.update(),Hi.isPlayerColliding()){const M=Hi.getPlayerCollisionInfo();M&&vt.handleCollision(M)}const t=vt.getPosition(),n=vt.getRotation(),i=new k(-Math.sin(n),0,-Math.cos(n));xM(-40,-40,vt.getVelocity());const s=t.clone().addScaledVector(i,-70);s.y=t.y+50;const a=1-Math.exp(-10*e);yi.position.lerp(s,a);const l=new Bn,u=new ct;u.lookAt(yi.position,vt.getLookAt(),yi.up),l.setFromRotationMatrix(u),yi.quaternion.slerp(l,a);const h=200,f=0,m=new k(t.x-Math.sin(n)*f,t.y+h,t.z-Math.cos(n)*f),g=.1;vi.position.lerp(m,g);const y=Math.PI/2,_=Math.round(n/y)*y,w=new Ls(-Math.PI/2+.3,_,0,"YXZ"),b=new Bn().setFromEuler(w);vi.quaternion.slerp(b,g),Si&&Si.update(vt.getPosition(),e),ic.updatePathLineSmooth(vt.getPosition()),Ui.render(kt,yi),Lx.render(kt,vi),zx(rn,Si,vt,Or),requestAnimationFrame(zl)}dM();zl();function ea(r){if(r===null)return;let e=-Math.sin(vt.getRotation())*vt.getVelocity(),t=-Math.cos(vt.getRotation())*vt.getVelocity();Or=Ol.findPath(vt.getPosition(),r,{x:e,y:0,z:t}),Or?ic.createPathLine(Or):console.log("No path found!"),setInterval(()=>{yM()},500)}function yM(){let r=1/0;const e=vt.getPosition();if(Or&&Or.forEach((t,n)=>{const s=Ex(t.worldPos).distanceToSquared(e);s<r&&(r=s)}),r>500){let t=Si?Si.getCurrentTarget():qr.getItem();ea(t.position)}}function xM(r,e,t){return r+t*(e-r)}function MM(){oM.classList.add("hidden")}const ef=document.querySelector("#gameOverScreen"),bM=document.querySelector("#finalScore"),SM=document.querySelectorAll(".restartButton"),EM=document.querySelector("#endGameCause");SM.forEach(r=>{r.addEventListener("click",()=>{TM()})});function wM(){ef.classList.add("visible"),bM.textContent="Final Score: "+rn.score,EM.textContent=rn.causeOfEnd,sc=!0}function TM(){ef.classList.remove("visible"),vt.setPosition(Bo.x,Bo.y,Bo.z),vt.resetVehicle(),Vi.clearVehicles(),qr.clear(),Hi.clear(),Qo.clear(),rn.score=0,rc.setNumber("points",rn.score),rn.objective="Drive to starting pad to begin",sc=!1,Si&&Si.cleanUp(),qr=new $d(vt,kt,Kd,ea)}

(()=>{var jf=0,Wh=1,Qf=2;var Xh=1,Ll=2,Di=3,ji=0,hn=1,Yn=2,is=0,$s=1,ca=2,qh=3,Yh=4,ed=5,Ts=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,cl=204,hl=205,cd=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,Ul=0,Nl=1,Fl=2,Ks=3,Ol=4,Bl=5,kl=6,zl=7,Vl=0,_d=1,yd=2,ss=0,vd=1,Md=2,bd=3,Sd=4,wd=5,Td=6,Ed=7;var Zh=300,nr=301,ir=302,Gl=303,Hl=304,ha=306,ul=1e3,ws=1001,Gr=1002,Nn=1003,Ad=1004;var ua=1005;var gi=1006,Wl=1007;var Cs=1008;var vi=1009,Jh=1010,$h=1011,no=1012,Xl=1013,Rs=1014,Mi=1015,io=1016,ql=1017,Yl=1018,so=1020,Kh=35902,jh=35899,Qh=1021,eu=1022,ri=1023,Hr=1026,ro=1027,Zl=1028,Jl=1029,tu=1030,$l=1031;var Kl=1033,fa=33776,da=33777,pa=33778,ma=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,yc=36492,vc=36494,Mc=36495,bc=36283,Sc=36284,wc=36285,Tc=36286;var Go=2300,fl=2301,ll=2302,Nh=2400,Fh=2401,Oh=2402;var Cd=3200,Rd=3201;var Ec=0,Id=1,rs="",Nt="srgb",js="srgb-linear",Ho="linear",Mt="srgb";var Js=7680;var Bh=519,Pd=512,Dd=513,Ld=514,nu=515,Ud=516,Nd=517,Fd=518,Od=519,dl=35044;var iu="300 es",mi=2e3,Wo=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,zo=Math.PI/180,Wr=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function r0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function o0(n,e,t){return n!==e?(t-n)/(e-n):0}function Vo(n,e,t){return(1-t)*n+t*e}function a0(n,e,t,i){return Vo(n,e,1-Math.exp(-t*i))}function l0(n,e=1){return e-Math.abs(su(n,e*2)-e)}function c0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function h0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function u0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function f0(n,e){return n+Math.random()*(e-n)}function d0(n){return n*(.5-Math.random())}function p0(n){n!==void 0&&(Sf=n);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(n){return n*zo}function g0(n){return n*Wr}function x0(n){return(n&n-1)===0&&n!==0}function _0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function v0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),m=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*m,a*c);break;case"YZY":n.set(l*m,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*m,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zt={DEG2RAD:zo,RAD2DEG:Wr,generateUUID:$i,clamp:st,euclideanModulo:su,mapLinear:r0,inverseLerp:o0,lerp:Vo,damp:a0,pingpong:l0,smoothstep:c0,smootherstep:h0,randInt:u0,randFloat:f0,randFloatSpread:d0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:_0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:v0,normalize:yt,denormalize:pi},Ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==m||c!==p||h!==x){let d=1-a,f=l*m+c*p+h*x+u*g,S=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let R=Math.sqrt(T),_=Math.atan2(R,f*S);d=Math.sin(d*_)/R,a=Math.sin(a*_)/R}let w=a*S;if(l=l*d+m*w,c=c*d+p*w,h=h*d+x*w,u=u*d+g*w,d===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],m=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*m,e[t+1]=l*x+h*m+c*u-a*p,e[t+2]=c*x+h*p+a*m-l*u,e[t+3]=h*x-a*u-l*m-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),m=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*p*x,this._y=c*p*u-m*h*x,this._z=c*h*x+m*p*u,this._w=c*h*u-m*p*x;break;case"YXZ":this._x=m*h*u+c*p*x,this._y=c*p*u-m*h*x,this._z=c*h*x-m*p*u,this._w=c*h*u+m*p*x;break;case"ZXY":this._x=m*h*u-c*p*x,this._y=c*p*u+m*h*x,this._z=c*h*x+m*p*u,this._w=c*h*u-m*p*x;break;case"ZYX":this._x=m*h*u-c*p*x,this._y=c*p*u+m*h*x,this._z=c*h*x-m*p*u,this._w=c*h*u+m*p*x;break;case"YZX":this._x=m*h*u+c*p*x,this._y=c*p*u+m*h*x,this._z=c*h*x-m*p*u,this._w=c*h*u-m*p*x;break;case"XZY":this._x=m*h*u-c*p*x,this._y=c*p*u-m*h*x,this._z=c*h*x+m*p*u,this._w=c*h*u+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=i+a+u;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new F,wf=new xi,Qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],m=i[2],p=i[5],x=i[8],g=s[0],d=s[3],f=s[6],S=s[1],T=s[4],w=s[7],R=s[2],_=s[5],b=s[8];return r[0]=o*g+a*S+l*R,r[3]=o*d+a*T+l*_,r[6]=o*f+a*w+l*b,r[1]=c*g+h*S+u*R,r[4]=c*d+h*T+u*_,r[7]=c*f+h*w+u*b,r[2]=m*g+p*S+x*R,r[5]=m*d+p*T+x*_,r[8]=m*f+p*w+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,m=a*l-h*r,p=c*r-o*l,x=t*u+i*m+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=m*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Qe;function ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=Xo("canvas");return n.style.display="block",n}var Tf={};function Xr(n){n in Tf||(Tf[n]=!0,console.warn(n))}function kd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ef=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let n={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[js]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var ut=M0();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=Xo("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,ph=new F,jt=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ws,s=ws,r=gi,o=Cs,a=ri,l=vi,c=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=$i(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ul:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ul:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Zh;jt.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],p=l[5],x=l[9],g=l[2],d=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(x+d)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(p+1)/2,R=(f+1)/2,_=(h+m)/4,b=(u+g)/4,C=(x+d)/4;return T>w&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=_/i,r=b/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=_/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=b/r,s=C/r),this.set(i,s,r,t),this}let S=Math.sqrt((d-x)*(d-x)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(S)<.001&&(S=1),this.x=(d-x)/S,this.y=(u-g)/S,this.z=(m-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new jt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qo=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),ka.subVectors(this.max,Io),Tr.subVectors(e.a,Io),Er.subVectors(e.b,Io),Ar.subVectors(e.c,Io),_s.subVectors(Er,Tr),ys.subVectors(Ar,Er),Xs.subVectors(Tr,Ar);let t=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-Xs.z,Xs.y,_s.z,0,-_s.x,ys.z,0,-ys.x,Xs.z,0,-Xs.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-Xs.y,Xs.x,0];return!mh(t,Tr,Er,Ar,ka)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,Tr,Er,Ar,ka))?!1:(za.crossVectors(_s,ys),t=[za.x,za.y,za.z],mh(t,Tr,Er,Ar,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new F,new F,new F,new F,new F,new F,new F,new F],ui=new F,Ba=new ii,Tr=new F,Er=new F,Ar=new F,_s=new F,ys=new F,Xs=new F,Io=new F,ka=new F,za=new F,qs=new F;function mh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qs.fromArray(n,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var w0=new ii,Po=new F,gh=new F,es=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(gh)),this.expandByPoint(Po.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xi=new F,xh=new F,Va=new F,vs=new F,_h=new F,Ga=new F,yh=new F,Yr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xh.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=vs.dot(this.direction),l=-vs.dot(Va),c=vs.lengthSq(),h=Math.abs(1-o*o),u,m,p,x;if(h>0)if(u=o*l-a,m=o*a-l,x=r*h,u>=0)if(m>=-x)if(m<=x){let g=1/h;u*=g,m*=g,p=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*l)+c;else m<=-x?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+m*(m+2*l)+c):m<=x?(u=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),p=-u*u+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(Va,m),p}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){_h.subVectors(t,e),Ga.subVectors(i,e),yh.crossVectors(_h,Ga);let o=this.direction.dot(yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);let l=a*this.direction.dot(Ga.crossVectors(vs,Ga));if(l<0)return null;let c=a*this.direction.dot(_h.cross(vs));if(c<0||l+c>o)return null;let h=-a*vs.dot(yh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,m,p,x,g,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,m,p,x,g,d)}set(e,t,i,s,r,o,a,l,c,h,u,m,p,x,g,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=p,f[7]=x,f[11]=g,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=m-g*c,t[9]=-a*l,t[2]=g-m*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*h,p=l*u,x=c*h,g=c*u;t[0]=m+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=g+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*h,p=l*u,x=c*h,g=c*u;t[0]=m-g*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=g-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=m*c+g,t[1]=l*u,t[5]=g*c+m,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-m*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=m-g*u}else if(e.order==="XZY"){let m=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+g,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=g*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,E0)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ms.crossVectors(i,Gn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ms.crossVectors(i,Gn)),Ms.normalize(),Ha.crossVectors(Gn,Ms),s[0]=Ms.x,s[4]=Ha.x,s[8]=Gn.x,s[1]=Ms.y,s[5]=Ha.y,s[9]=Gn.y,s[2]=Ms.z,s[6]=Ha.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],m=i[9],p=i[13],x=i[2],g=i[6],d=i[10],f=i[14],S=i[3],T=i[7],w=i[11],R=i[15],_=s[0],b=s[4],C=s[8],M=s[12],v=s[1],P=s[5],L=s[9],G=s[13],N=s[2],V=s[6],B=s[10],K=s[14],O=s[3],J=s[7],ce=s[11],ye=s[15];return r[0]=o*_+a*v+l*N+c*O,r[4]=o*b+a*P+l*V+c*J,r[8]=o*C+a*L+l*B+c*ce,r[12]=o*M+a*G+l*K+c*ye,r[1]=h*_+u*v+m*N+p*O,r[5]=h*b+u*P+m*V+p*J,r[9]=h*C+u*L+m*B+p*ce,r[13]=h*M+u*G+m*K+p*ye,r[2]=x*_+g*v+d*N+f*O,r[6]=x*b+g*P+d*V+f*J,r[10]=x*C+g*L+d*B+f*ce,r[14]=x*M+g*G+d*K+f*ye,r[3]=S*_+T*v+w*N+R*O,r[7]=S*b+T*P+w*V+R*J,r[11]=S*C+T*L+w*B+R*ce,r[15]=S*M+T*G+w*K+R*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],p=e[14],x=e[3],g=e[7],d=e[11],f=e[15];return x*(+r*l*u-s*c*u-r*a*m+i*c*m+s*a*p-i*l*p)+g*(+t*l*p-t*c*m+r*o*m-s*o*p+s*c*h-r*l*h)+d*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*m+s*o*u-i*o*m+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],p=e[11],x=e[12],g=e[13],d=e[14],f=e[15],S=u*d*c-g*m*c+g*l*p-a*d*p-u*l*f+a*m*f,T=x*m*c-h*d*c-x*l*p+o*d*p+h*l*f-o*m*f,w=h*g*c-x*u*c+x*a*p-o*g*p-h*a*f+o*u*f,R=x*u*l-h*g*l-x*a*m+o*g*m+h*a*d-o*u*d,_=t*S+i*T+s*w+r*R;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=S*b,e[1]=(g*m*r-u*d*r-g*s*p+i*d*p+u*s*f-i*m*f)*b,e[2]=(a*d*r-g*l*r+g*s*c-i*d*c-a*s*f+i*l*f)*b,e[3]=(u*l*r-a*m*r-u*s*c+i*m*c+a*s*p-i*l*p)*b,e[4]=T*b,e[5]=(h*d*r-x*m*r+x*s*p-t*d*p-h*s*f+t*m*f)*b,e[6]=(x*l*r-o*d*r-x*s*c+t*d*c+o*s*f-t*l*f)*b,e[7]=(o*m*r-h*l*r+h*s*c-t*m*c-o*s*p+t*l*p)*b,e[8]=w*b,e[9]=(x*u*r-h*g*r-x*i*p+t*g*p+h*i*f-t*u*f)*b,e[10]=(o*g*r-x*a*r+x*i*c-t*g*c-o*i*f+t*a*f)*b,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*b,e[12]=R*b,e[13]=(h*g*s-x*u*s+x*i*m-t*g*m-h*i*d+t*u*d)*b,e[14]=(x*a*s-o*g*s-x*i*l+t*g*l+o*i*d-t*a*d)*b,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*m+t*a*m)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,m=r*c,p=r*h,x=r*u,g=o*h,d=o*u,f=a*u,S=l*c,T=l*h,w=l*u,R=i.x,_=i.y,b=i.z;return s[0]=(1-(g+f))*R,s[1]=(p+w)*R,s[2]=(x-T)*R,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(m+f))*_,s[6]=(d+S)*_,s[7]=0,s[8]=(x+T)*b,s[9]=(d-S)*b,s[10]=(1-(m+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let c=1/r,h=1/o,u=1/a;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),m=(t+e)/(t-e),p=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===mi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),m=-(t+e)/(t-e),p=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===mi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Wo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Cr=new F,fi=new ft,T0=new F(0,0,0),E0=new F(1,1,1),Ms=new F,Ha=new F,Gn=new F,Cf=new ft,Rf=new xi,si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A0=0,If=new F,Rr=new xi,qi=new ft,Wa=new F,Do=new F,C0=new F,R0=new xi,Pf=new F(1,0,0),Df=new F(0,1,0),Lf=new F(0,0,1),Uf={type:"added"},I0={type:"removed"},Ir={type:"childadded",child:null},vh={type:"childremoved",child:null},qt=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new si,i=new xi,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Df,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return If.copy(e).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Df,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wa.copy(e):Wa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Do,Wa,this.up):qi.lookAt(Wa,Do,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(qi),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(I0),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,R0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};qt.DEFAULT_UP=new F(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new F,Yi=new F,Mh=new F,Zi=new F,Pr=new F,Dr=new F,Nf=new F,bh=new F,Sh=new F,wh=new F,Th=new vt,Eh=new vt,Ah=new vt,Ji=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Yi.subVectors(i,t),Mh.subVectors(e,t);let o=di.dot(di),a=di.dot(Yi),l=di.dot(Mh),c=Yi.dot(Yi),h=Yi.dot(Mh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,p=(c*l-a*h)*m,x=(o*h-a*l)*m;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Th.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),Th.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Yi.subVectors(e,t),di.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),di.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,i),Dr.subVectors(r,i),bh.subVectors(e,i);let l=Pr.dot(bh),c=Dr.dot(bh);if(l<=0&&c<=0)return t.copy(i);Sh.subVectors(e,s);let h=Pr.dot(Sh),u=Dr.dot(Sh);if(h>=0&&u<=h)return t.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Pr,o);wh.subVectors(e,r);let p=Pr.dot(wh),x=Dr.dot(wh);if(x>=0&&p<=x)return t.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(Dr,a);let d=h*x-p*u;if(d<=0&&u-h>=0&&p-x>=0)return Nf.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(Nf,a);let f=1/(d+g+m);return o=g*f,a=m*f,t.copy(i).addScaledVector(Pr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Ch(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=su(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ch(o,r,e+1/3),this.g=Ch(o,r,e),this.b=Ch(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=zd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return ut.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Nt){ut.workingToColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Xa);let i=Vo(bs.h,Xa.h,t),s=Vo(bs.s,Xa.s,t),r=Vo(bs.l,Xa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ye;Ye.NAMES=zd;var P0=0,_i=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=$s,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cl&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new F,qa=new Ve,D0=0,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dl,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dl&&(e.usage=this.usage),e}};var Yo=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zo=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var At=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},L0=0,ni=new ft,Rh=new qt,Lr=new F,Hn=new ii,Lo=new ii,on=new F,Yt=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?Zo:Yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Hn.min,Lo.min),Hn.expandByPoint(on),on.addVectors(Hn.max,Lo.max),Hn.expandByPoint(on)):(Hn.expandByPoint(Lo.min),Hn.expandByPoint(Lo.max))}Hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),on.add(Lr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;let c=new F,h=new F,u=new F,m=new Ve,p=new Ve,x=new Ve,g=new F,d=new F;function f(C,M,v){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(m),x.sub(m);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),d.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[C].add(g),a[M].add(g),a[v].add(g),l[C].add(d),l[M].add(d),l[v].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,M=S.length;C<M;++C){let v=S[C],P=v.start,L=v.count;for(let G=P,N=P+L;G<N;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new F,w=new F,R=new F,_=new F;function b(C){R.fromBufferAttribute(s,C),_.copy(R);let M=a[C];T.copy(M),T.sub(R.multiplyScalar(R.dot(M))).normalize(),w.crossVectors(_,M);let P=w.dot(l[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,P)}for(let C=0,M=S.length;C<M;++C){let v=S[C],P=v.start,L=v.count;for(let G=P,N=P+L;G<N;G+=3)b(e.getX(G+0)),b(e.getX(G+1)),b(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let m=0,p=e.count;m<p;m+=3){let x=e.getX(m+0),g=e.getX(m+1),d=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,p=t.count;m<p;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),p=0,x=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let f=0;f<h;f++)m[x++]=c[p++]}return new Kt(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],p=e(m,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,p=u.length;m<p;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new ft,Ys=new Yr,Ya=new es,Of=new F,Za=new F,Ja=new F,$a=new F,Ih=new F,Ka=new F,Bf=new F,ja=new F,rt=class extends qt{constructor(e=new Yt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ih.fromBufferAttribute(u,e),o?Ka.addScaledVector(Ih,h):Ka.addScaledVector(Ih.sub(t),h))}t.add(Ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Ya.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ya,Of)===null||Ys.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Ff.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Ff),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let d=m[x],f=o[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let w=S,R=T;w<R;w+=3){let _=a.getX(w),b=a.getX(w+1),C=a.getX(w+2);s=Qa(this,f,e,i,c,h,u,_,b,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=x,f=g;d<f;d+=3){let S=a.getX(d),T=a.getX(d+1),w=a.getX(d+2);s=Qa(this,o,e,i,c,h,u,S,T,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let d=m[x],f=o[d.materialIndex],S=Math.max(d.start,p.start),T=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let w=S,R=T;w<R;w+=3){let _=w,b=w+1,C=w+2;s=Qa(this,f,e,i,c,h,u,_,b,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=x,f=g;d<f;d+=3){let S=d,T=d+1,w=d+2;s=Qa(this,o,e,i,c,h,u,S,T,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function U0(n,e,t,i,s,r,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ji,a),l===null)return null;ja.copy(a),ja.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ja);return c<t.near||c>t.far?null:{distance:c,point:ja.clone(),object:n}}function Qa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Za),n.getVertexPosition(l,Ja),n.getVertexPosition(c,$a);let h=U0(n,e,t,i,Za,Ja,$a,Bf);if(h){let u=new F;Ji.getBarycoord(Bf,Za,Ja,$a,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,u,new Ve)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,u,new Ve)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new F,materialIndex:0};Ji.getNormal(Za,Ja,$a,m.normal),h.face=m,h.barycoord=u}return h}var Ot=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function x(g,d,f,S,T,w,R,_,b,C,M){let v=w/b,P=R/C,L=w/2,G=R/2,N=_/2,V=b+1,B=C+1,K=0,O=0,J=new F;for(let ce=0;ce<B;ce++){let ye=ce*P-G;for(let Oe=0;Oe<V;Oe++){let je=Oe*v-L;J[g]=je*S,J[d]=ye*T,J[f]=N,c.push(J.x,J.y,J.z),J[g]=0,J[d]=0,J[f]=_>0?1:-1,h.push(J.x,J.y,J.z),u.push(Oe/b),u.push(1-ce/C),K+=1}}for(let ce=0;ce<C;ce++)for(let ye=0;ye<b;ye++){let Oe=m+ye+V*ce,je=m+ye+V*(ce+1),Ne=m+(ye+1)+V*(ce+1),Ke=m+(ye+1)+V*ce;l.push(Oe,je,Ke),l.push(je,Ne,Ke),O+=6}a.addGroup(p,O,M),p+=O,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=sr(n[t]);for(let s in i)e[s]=i[s]}return e}function N0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Vd={clone:sr,merge:Sn},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=N0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Jo=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new F,kf=new Ve,zf=new Ve,Vt=class extends Jo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,kf,zf),t.subVectors(zf,kf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Nr=1,xl=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ur,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ur,Nr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Ur,Nr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Ur,Nr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Ur,Nr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ur,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,m,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},$o=class extends jt{constructor(e=[],t=nr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:is});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Cs&&(t.minFilter=gi),new xl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},$e=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let d=t.getJointPose(g,i),f=this._getHandJoint(c,g);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&m>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ko=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yi=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new F,$r=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kr=class extends _i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Uo=new F,Or=new F,Br=new F,kr=new Ve,No=new Ve,Gd=new ft,el=new F,Fo=new F,tl=new F,Vf=new Ve,Ph=new Ve,Gf=new Ve,Qo=class extends qt{constructor(e=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new $r(i,3,0,!1)),Fr.setAttribute("uv",new $r(i,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;nl(el.set(-.5,-.5,0),Br,o,Or,s,r),nl(Fo.set(.5,-.5,0),Br,o,Or,s,r),nl(tl.set(.5,.5,0),Br,o,Or,s,r),Vf.set(0,0),Ph.set(1,0),Gf.set(1,1);let a=e.ray.intersectTriangle(el,Fo,tl,!1,Uo);if(a===null&&(nl(Fo.set(-.5,.5,0),Br,o,Or,s,r),Ph.set(0,1),a=e.ray.intersectTriangle(el,tl,Fo,!1,Uo),a===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:Ji.getInterpolation(Uo,el,Fo,tl,Vf,Ph,Gf,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function nl(n,e,t,i,s,r){kr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(No.x=r*kr.x-s*kr.y,No.y=s*kr.x+r*kr.y):No.copy(kr),n.copy(e),n.x+=No.x,n.y+=No.y,n.applyMatrix4(Gd)}var yl=class extends jt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Nn,h=Nn,u,m){super(null,o,a,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new ft,Hf=new ft,il=[],Wf=new ii,k0=new ft,Oo=new rt,Bo=new es,ea=class extends rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Wf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(Wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Bo.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Hf.multiplyMatrices(i,zr),Oo.matrixWorld=Hf,Oo.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yl(new Float32Array(s*this.count),s,this.count,Zl,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dh=new F,z0=new F,V0=new Qe,Ri=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Dh.subVectors(i,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Dh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new es,G0=new Ve(.5,.5),sl=new F,Qr=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],p=r[7],x=r[8],g=r[9],d=r[10],f=r[11],S=r[12],T=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-o,p-h,f-x,R-S).normalize(),s[1].setComponents(c+o,p+h,f+x,R+S).normalize(),s[2].setComponents(c+a,p+u,f+g,R+T).normalize(),s[3].setComponents(c-a,p-u,f-g,R-T).normalize(),i)s[4].setComponents(l,m,d,w).normalize(),s[5].setComponents(c-l,p-m,f-d,R-w).normalize();else if(s[4].setComponents(c-l,p-m,f-d,R-w).normalize(),t===mi)s[5].setComponents(c+l,p+m,f+d,R+w).normalize();else if(t===Wo)s[5].setComponents(l,m,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=G0.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var eo=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new ft,kh=new Yr,rl=new es,ol=new F,ta=class extends qt{constructor(e=new Yt,t=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;Xf.copy(s).invert(),kh.copy(e.ray).applyMatrix4(Xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=m,g=p;x<g;x++){let d=c.getX(x);ol.fromBufferAttribute(u,d),qf(ol,d,l,s,e,t,this)}}else{let m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,g=p;x<g;x++)ol.fromBufferAttribute(u,x),qf(ol,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qf(n,e,t,i,s,r,o){let a=kh.distanceSqToPoint(n);if(a<t){let l=new F;kh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pi=class extends jt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},na=class extends jt{constructor(e,t,i=Rs,s,r,o,a=Nn,l=Nn,c,h=Hr,u=1){if(h!==Hr&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ia=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mn=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],p=[],x=0,g=[],d=i/2,f=0;S(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(m,3)),this.setAttribute("uv",new At(p,2));function S(){let w=new F,R=new F,_=0,b=(t-e)/i;for(let C=0;C<=r;C++){let M=[],v=C/r,P=v*(t-e)+e;for(let L=0;L<=s;L++){let G=L/s,N=G*l+a,V=Math.sin(N),B=Math.cos(N);R.x=P*V,R.y=-v*i+d,R.z=P*B,u.push(R.x,R.y,R.z),w.set(V,b,B).normalize(),m.push(w.x,w.y,w.z),p.push(G,1-v),M.push(x++)}g.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let v=g[M][C],P=g[M+1][C],L=g[M+1][C+1],G=g[M][C+1];(e>0||M!==0)&&(h.push(v,P,G),_+=3),(t>0||M!==r-1)&&(h.push(P,L,G),_+=3)}c.addGroup(f,_,0),f+=_}function T(w){let R=x,_=new Ve,b=new F,C=0,M=w===!0?e:t,v=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,d*v,0),m.push(0,v,0),p.push(.5,.5),x++;let P=x;for(let L=0;L<=s;L++){let N=L/s*l+a,V=Math.cos(N),B=Math.sin(N);b.x=M*B,b.y=d*v,b.z=M*V,u.push(b.x,b.y,b.z),m.push(0,v,0),_.x=V*.5+.5,_.y=B*.5*v+.5,p.push(_.x,_.y),x++}for(let L=0;L<s;L++){let G=R+L,N=P+L;w===!0?h.push(N,N+1,G):h.push(N+1,N,G),C+=3}c.addGroup(f,C,w===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xn=class n extends Mn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class n extends Yt{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,m=new Ve,p=new F,x=new F,g=new F,d=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:d=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-d,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:d=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-d,p.z=f*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let S=0;S<=t;S++){let T=i+S*h*s,w=Math.sin(T),R=Math.cos(T);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*w,u.y=e[_].y,u.z=e[_].x*R,o.push(u.x,u.y,u.z),m.x=S/t,m.y=_/(e.length-1),a.push(m.x,m.y);let b=l[3*_+0]*w,C=l[3*_+1],M=l[3*_+0]*R;c.push(b,C,M)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let w=T+S*e.length,R=w,_=w+e.length,b=w+e.length+1,C=w+1;r.push(R,_,C),r.push(b,C,_)}this.setIndex(r),this.setAttribute("position",new At(o,3)),this.setAttribute("uv",new At(a,2)),this.setAttribute("normal",new At(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,m=t/l,p=[],x=[],g=[],d=[];for(let f=0;f<h;f++){let S=f*m-o;for(let T=0;T<c;T++){let w=T*u-r;x.push(w,-S,0),g.push(0,0,1),d.push(T/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let T=S+c*f,w=S+c*(f+1),R=S+1+c*(f+1),_=S+1+c*f;p.push(T,w,_),p.push(w,R,_)}this.setIndex(p),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bt=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,m=new F,p=[],x=[],g=[],d=[];for(let f=0;f<=i;f++){let S=[],T=f/i,w=0;f===0&&o===0?w=.5/t:f===i&&l===Math.PI&&(w=-.5/t);for(let R=0;R<=t;R++){let _=R/t;u.x=-e*Math.cos(s+_*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+_*r)*Math.sin(o+T*a),x.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),d.push(_+w,1-T),S.push(c++)}h.push(S)}for(let f=0;f<i;f++)for(let S=0;S<t;S++){let T=h[f][S+1],w=h[f][S],R=h[f+1][S],_=h[f+1][S+1];(f!==0||o>0)&&p.push(T,w,_),(f!==i-1||l<Math.PI)&&p.push(w,R,_)}this.setIndex(p),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ra=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,m=new F;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let g=x/s*r,d=p/i*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(g),u.y=(e+t*Math.cos(d))*Math.sin(g),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(u,h).normalize(),l.push(m.x,m.y,m.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,d=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,S=(s+1)*p+x;o.push(g,d,S),o.push(d,f,S)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pt=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oa=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vl=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function H0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,a=2*t-i;break;case Oh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:o=e,l=2*i-t;break;case Oh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),g=x*x,d=g*x,f=-m*d+2*m*g-m*x,S=(1+m)*d+(-1.5-2*m)*g+(-.5+m)*x+1,T=(-1-p)*d+(1.5+p)*g+.5*x,w=p*d-p*g;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+S*o[c+R]+T*o[l+R]+w*o[u+R];return r}},Sl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},wl=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&H0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,m=u-i,p=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[m+x]||g!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,m=o*i;for(let p=0;p!==i;++p)t[m+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=fl;var Es=class extends qn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Go;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="color";var El=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};El.prototype.ValueTypeName="number";var Al=class extends Qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends qn{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Go;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};Cl.prototype.ValueTypeName="vector";var Rl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hd=new Rl,Il=class{constructor(e){this.manager=e!==void 0?e:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ts=class extends to{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new ft,Yf=new F,Zf=new F,Pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jf=new ft,ko=new F,Uh=new F,zh=class extends Pl{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ko.setFromMatrixPosition(e.matrixWorld),i.position.copy(ko),Uh.copy(i.position),Uh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Uh),i.updateMatrixWorld(),s.makeTranslation(-ko.x,-ko.y,-ko.z),Jf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jf,i.coordinateSystem,i.reversedDepth)}},er=class extends to{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},la=class extends Jo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends Pl{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Dl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",W0=new RegExp("["+au+"]","g"),lu="[^"+au+"]",X0="[^"+au.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",lu),Y0=/(WCOD+)?/.source.replace("WCOD",X0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),$0=new RegExp("^"+q0+Y0+Z0+J0+"$"),K0=["material","materials","bones","map"],Gh=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(e){let t=$0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);K0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Gh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var $f=new ft,tr=class{constructor(e,t,i=0,s=1/0){this.ray=new Yr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($f),this}intersectObject(e,t=!0,i=[]){return Hh(e,this,i,t),i.sort(Kf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hh(e[s],this,i,t);return i.sort(Kf),i}};function Kf(n,e){return n.distance-e.distance}function Hh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],e,t,!0)}}function cu(n,e,t,i){let s=j0(i);switch(t){case Qh:return n*e;case Zl:return n*e/s.components*s.byteLength;case Jl:return n*e/s.components*s.byteLength;case tu:return n*e*2/s.components*s.byteLength;case $l:return n*e*2/s.components*s.byteLength;case eu:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case Kl:return n*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yc:case vc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j0(n){switch(n){case vi:case Jh:return{byteLength:1,components:1};case no:case $h:case io:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Rs:case Xl:case Mi:return{byteLength:4,components:1};case Kh:case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ig(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let m=0;for(let p=1;p<u.length;p++){let x=u[m],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++m,u[m]=g)}u.length=m+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Cg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t1=`PhysicalMaterial material;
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
#endif`,n1=`struct PhysicalMaterial {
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
}`,i1=`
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,p1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,v1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E1=`#ifdef USE_NORMALMAP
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
#endif`,A1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,X1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ux=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:og,alphamap_pars_fragment:ag,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:Sg,color_pars_fragment:wg,color_pars_vertex:Tg,color_vertex:Eg,common:Ag,cube_uv_reflection_fragment:Cg,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Pg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Lg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:Og,envmap_pars_fragment:Bg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:$g,envmap_vertex:zg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Hg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:Kg,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:e1,lights_physical_fragment:t1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:s1,lights_fragment_end:r1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:l1,logdepthbuf_vertex:c1,map_fragment:h1,map_pars_fragment:u1,map_particle_fragment:f1,map_particle_pars_fragment:d1,metalnessmap_fragment:p1,metalnessmap_pars_fragment:m1,morphinstance_vertex:g1,morphcolor_vertex:x1,morphnormal_vertex:_1,morphtarget_pars_vertex:y1,morphtarget_vertex:v1,normal_fragment_begin:M1,normal_fragment_maps:b1,normal_pars_fragment:S1,normal_pars_vertex:w1,normal_vertex:T1,normalmap_pars_fragment:E1,clearcoat_normal_fragment_begin:A1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:I1,opaque_fragment:P1,packing:D1,premultiplied_alpha_fragment:L1,project_vertex:U1,dithering_fragment:N1,dithering_pars_fragment:F1,roughnessmap_fragment:O1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:z1,shadowmap_vertex:V1,shadowmask_pars_fragment:G1,skinbase_vertex:H1,skinning_pars_vertex:W1,skinning_vertex:X1,skinnormal_vertex:q1,specularmap_fragment:Y1,specularmap_pars_fragment:Z1,tonemapping_fragment:J1,tonemapping_pars_fragment:$1,transmission_fragment:K1,transmission_pars_fragment:j1,uv_pars_fragment:Q1,uv_pars_vertex:ex,uv_vertex:tx,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ox,cube_vert:ax,cube_frag:lx,depth_vert:cx,depth_frag:hx,distanceRGBA_vert:ux,distanceRGBA_frag:fx,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:yx,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:Sx,meshnormal_frag:wx,meshphong_vert:Tx,meshphong_frag:Ex,meshphysical_vert:Ax,meshphysical_frag:Cx,meshtoon_vert:Rx,meshtoon_frag:Ix,points_vert:Px,points_frag:Dx,shadow_vert:Lx,shadow_frag:Ux,sprite_vert:Nx,sprite_frag:Fx},_e={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Li={basic:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Sn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Sn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ye(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Sn([_e.points,_e.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Sn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Sn([_e.common,_e.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Sn([_e.sprite,_e.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Sn([_e.common,_e.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Sn([_e.lights,_e.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Li.physical={uniforms:Sn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ac={r:0,b:0,g:0},rr=new si,Ox=new ft;function Bx(n,e,t,i,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,u=null,m=0,p=null;function x(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function g(T){let w=!1,R=x(T);R===null?f(a,l):R&&R.isColor&&(f(R,1),w=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(T,w){let R=x(w);R&&(R.isCubeTexture||R.mapping===ha)?(h===void 0&&(h=new rt(new Ot(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:sr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rr.copy(w.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(rr)),h.material.toneMapped=ut.getTransfer(R.colorSpace)!==Mt,(u!==R||m!==R.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,m=R.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new rt(new bn(2,2),new Wn({name:"BackgroundMaterial",uniforms:sr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ut.getTransfer(R.colorSpace)!==Mt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||m!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,m=R.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,w){T.getRGB(Ac,ou(n)),i.buffers.color.setClear(Ac.r,Ac.g,Ac.b,w,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),l=w,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:g,addToRenderList:d,dispose:S}}function kx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(v,P,L,G,N){let V=!1,B=u(G,L,P);r!==B&&(r=B,c(r.object)),V=p(v,G,L,N),V&&x(v,G,L,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(v,P,L,G),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,P,L){let G=L.wireframe===!0,N=i[v.id];N===void 0&&(N={},i[v.id]=N);let V=N[P.id];V===void 0&&(V={},N[P.id]=V);let B=V[G];return B===void 0&&(B=m(l()),V[G]=B),B}function m(v){let P=[],L=[],G=[];for(let N=0;N<t;N++)P[N]=0,L[N]=0,G[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:G,object:v,attributes:{},index:null}}function p(v,P,L,G){let N=r.attributes,V=P.attributes,B=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let ce=N[O],ye=V[O];if(ye===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function x(v,P,L,G){let N={},V=P.attributes,B=0,K=L.getAttributes();for(let O in K)if(K[O].location>=0){let ce=V[O];ce===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),N[O]=ye,B++}r.attributes=N,r.attributesNum=B,r.index=G}function g(){let v=r.newAttributes;for(let P=0,L=v.length;P<L;P++)v[P]=0}function d(v){f(v,0)}function f(v,P){let L=r.newAttributes,G=r.enabledAttributes,N=r.attributeDivisors;L[v]=1,G[v]===0&&(n.enableVertexAttribArray(v),G[v]=1),N[v]!==P&&(n.vertexAttribDivisor(v,P),N[v]=P)}function S(){let v=r.newAttributes,P=r.enabledAttributes;for(let L=0,G=P.length;L<G;L++)P[L]!==v[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function T(v,P,L,G,N,V,B){B===!0?n.vertexAttribIPointer(v,P,L,N,V):n.vertexAttribPointer(v,P,L,G,N,V)}function w(v,P,L,G){g();let N=G.attributes,V=L.getAttributes(),B=P.defaultAttributeValues;for(let K in V){let O=V[K];if(O.location>=0){let J=N[K];if(J===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let ce=J.normalized,ye=J.itemSize,Oe=e.get(J);if(Oe===void 0)continue;let je=Oe.buffer,Ne=Oe.type,Ke=Oe.bytesPerElement,Z=Ne===n.INT||Ne===n.UNSIGNED_INT||J.gpuType===Xl;if(J.isInterleavedBufferAttribute){let j=J.data,be=j.stride,Be=J.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<O.locationSize;Ee++)f(O.location+Ee,j.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<O.locationSize;Ee++)d(O.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,je);for(let Ee=0;Ee<O.locationSize;Ee++)T(O.location+Ee,ye/O.locationSize,Ne,ce,be*Ke,(Be+ye/O.locationSize*Ee)*Ke,Z)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)f(O.location+j,J.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<O.locationSize;j++)d(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,je);for(let j=0;j<O.locationSize;j++)T(O.location+j,ye/O.locationSize,Ne,ce,ye*Ke,ye/O.locationSize*j*Ke,Z)}}else if(B!==void 0){let ce=B[K];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(O.location,ce);break;case 3:n.vertexAttrib3fv(O.location,ce);break;case 4:n.vertexAttrib4fv(O.location,ce);break;default:n.vertexAttrib1fv(O.location,ce)}}}}S()}function R(){playing=false;armed=true;looping=false;last=0;C();for(let v in i){let P=i[v];for(let L in P){let G=P[L];for(let N in G)h(G[N].object),delete G[N];delete P[L]}delete i[v]}}function _(v){if(i[v.id]===void 0)return;let P=i[v.id];for(let L in P){let G=P[L];for(let N in G)h(G[N].object),delete G[N];delete P[L]}delete i[v.id]}function b(v){for(let P in i){let L=i[P];if(L[v.id]===void 0)continue;let G=L[v.id];for(let N in G)h(G[N].object),delete G[N];delete L[v.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:d,disableUnusedAttributes:S}}function zx(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,i,1)}function l(c,h,u,m){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],m[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,m,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*m[g];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==ri&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==vi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Mi&&!C)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:R,maxSamples:_}}function Gx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ri,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let p=u.length!==0||m||i!==0||s;return s=m,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,p){let x=u.clippingPlanes,g=u.clipIntersection,d=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let S=r?0:i,T=S*4,w=f.clippingState||null;l.value=w,w=h(x,m,T,p);for(let R=0;R!==T;++R)w[R]=t[R];f.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,m,p,x){let g=u!==null?u.length:0,d=null;if(g!==0){if(d=l.value,x!==!0||d===null){let f=p+g*4,S=m.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<f)&&(d=new Float32Array(f));for(let T=0,w=p;T!==g;++T,w+=4)o.copy(u[T]).applyMatrix4(S,a),o.normal.toArray(d,w),d[w+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function Hx(n){let e=new WeakMap;function t(o,a){return a===Gl?o.mapping=nr:a===Hl&&(o.mapping=ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gl||a===Hl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _l(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ao=4,Wd=[.125,.215,.35,.446,.526,.582],lr=20,hu=new la,Xd=new Ye,uu=null,fu=0,du=0,pu=!1,ar=(1+Math.sqrt(5))/2,oo=1/ar,qd=[new F(-ar,oo,0),new F(ar,oo,0),new F(-oo,0,ar),new F(oo,0,ar),new F(0,ar,-oo),new F(0,ar,oo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Wx=new F,Ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Wx}=r;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:io,format:ri,colorSpace:js,depthBuffer:!1},s=Yd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xx(r)),this._blurMaterial=qx(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,i,s,r){let l=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,p=u.toneMapping;u.getClearColor(Xd),u.toneMapping=ss,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Rn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),d=new rt(new Ot,g),f=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,f=!0):(g.color.copy(Xd),f=!0);for(let T=0;T<6;T++){let w=T%3;w===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):w===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;Cc(s,w*R,T>2?R:0,R,R),u.setRenderTarget(s),f&&u.render(d,l),u.render(e,l)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=p,u.autoClear=m,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Cc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qd[(s-r-1)%qd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],c),m=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*lr-1),g=r/x,d=isFinite(r)?1+Math.floor(h*g):lr;d>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${lr}`);let f=[],S=0;for(let b=0;b<lr;++b){let C=b/g,M=Math.exp(-C*C/2);f.push(M),b===0?S+=M:b<d&&(S+=2*M)}for(let b=0;b<f.length;b++)f[b]=f[b]/S;m.envMap.value=e.texture,m.samples.value=d,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:T}=this;m.dTheta.value=x,m.mipInt.value=T-i;let w=this._sizeLods[s],R=3*w*(s>T-ao?s-T+ao:0),_=4*(this._cubeSize-w);Cc(t,R,_,3*w,2*w),l.setRenderTarget(t),l.render(u,hu)}};function Xx(n){let e=[],t=[],i=[],s=n,r=n-ao+1+Wd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ao?l=Wd[o-n+ao-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,d=2,f=1,S=new Float32Array(g*x*p),T=new Float32Array(d*x*p),w=new Float32Array(f*x*p);for(let _=0;_<p;_++){let b=_%3*2/3-1,C=_>2?0:-1,M=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];S.set(M,g*x*_),T.set(m,d*x*_);let v=[_,_,_,_,_,_];w.set(v,f*x*_)}let R=new Yt;R.setAttribute("position",new Kt(S,g)),R.setAttribute("uv",new Kt(T,d)),R.setAttribute("faceIndex",new Kt(w,f)),e.push(R),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yd(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qx(n,e,t){let i=new Float32Array(lr),s=new F(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Zd(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function Jd(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function Yx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Gl||l===Hl,h=l===nr||l===ir;if(c||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ic(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ic(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Zx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jx(n,e,t,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(e.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(u){let m=u.attributes;for(let p in m)e.update(m[p],n.ARRAY_BUFFER)}function c(u){let m=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let S=p.array;g=p.version;for(let T=0,w=S.length;T<w;T+=3){let R=S[T+0],_=S[T+1],b=S[T+2];m.push(R,_,_,b,b,R)}}else if(x!==void 0){let S=x.array;g=x.version;for(let T=0,w=S.length/3-1;T<w;T+=3){let R=T+0,_=T+1,b=T+2;m.push(R,_,_,b,b,R)}}else return;let d=new(ru(m)?Zo:Yo)(m,1);d.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,d)}function h(u){let m=r.get(u);if(m){let p=u.index;p!==null&&m.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $x(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*o),t.update(p,i,1)}function c(m,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,m*o,x),t.update(p,i,x))}function h(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,x);let d=0;for(let f=0;f<x;f++)d+=p[f];t.update(d,i,1)}function u(m,p,x,g){if(x===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<m.length;f++)c(m[f]/o,p[f],g[f]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,r,m,0,g,0,x);let f=0;for(let S=0;S<x;S++)f+=p[S]*g[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jx(n,e,t){let i=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let M=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),g===!0&&(T=3);let w=a.attributes.position.count*T,R=1;w>e.maxTextureSize&&(R=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*R*4*u),b=new qo(_,w,R,u);b.type=Mi,b.needsUpdate=!0;let C=T*4;for(let v=0;v<u;v++){let P=d[v],L=f[v],G=S[v],N=w*R*4*v;for(let V=0;V<P.count;V++){let B=V*C;p===!0&&(s.fromBufferAttribute(P,V),_[N+B+0]=s.x,_[N+B+1]=s.y,_[N+B+2]=s.z,_[N+B+3]=0),x===!0&&(s.fromBufferAttribute(L,V),_[N+B+4]=s.x,_[N+B+5]=s.y,_[N+B+6]=s.z,_[N+B+7]=0),g===!0&&(s.fromBufferAttribute(G,V),_[N+B+8]=s.x,_[N+B+9]=s.y,_[N+B+10]=s.z,_[N+B+11]=G.itemSize===4?s.w:1)}}m={count:u,texture:b,size:new Ve(w,R)},i.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Qx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var pp=new jt,$d=new na(1,1),mp=new qo,gp=new gl,xp=new $o,Kd=[],jd=[],Qd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dc(n,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),en(t,i)}}function r_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),en(t,i)}}function o_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),en(t,i)}}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function u_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=nu,r=$d):r=pp,t.setTexture2D(e||r,s)}function g_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gp,s)}function x_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xp,s)}function __(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mp,s)}function y_(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return __}}function v_(n,e){n.uniform1fv(this.addr,e)}function M_(n,e){let t=co(e,this.size,2);n.uniform2fv(this.addr,t)}function b_(n,e){let t=co(e,this.size,3);n.uniform3fv(this.addr,t)}function S_(n,e){let t=co(e,this.size,4);n.uniform4fv(this.addr,t)}function w_(n,e){let t=co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T_(n,e){let t=co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function E_(n,e){let t=co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A_(n,e){n.uniform1iv(this.addr,e)}function C_(n,e){n.uniform2iv(this.addr,e)}function R_(n,e){n.uniform3iv(this.addr,e)}function I_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function D_(n,e){n.uniform2uiv(this.addr,e)}function L_(n,e){n.uniform3uiv(this.addr,e)}function U_(n,e){n.uniform4uiv(this.addr,e)}function N_(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pp,r[o])}function F_(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gp,r[o])}function O_(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xp,r[o])}function B_(n,e,t){let i=this.cache,s=e.length,r=Dc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mp,r[o])}function k_(n){switch(n){case 5126:return v_;case 35664:return M_;case 35665:return b_;case 35666:return S_;case 35674:return w_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return D_;case 36295:return L_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=y_(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k_(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function z_(n,e,t){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let r=mu.exec(i),o=mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){np(t,c===void 0?new gu(a,n,e):new xu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new _u(a),np(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);z_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V_=37297,G_=0;function H_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var sp=new Qe;function W_(n){ut._getMatrix(sp,ut.workingColorSpace,n);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H_(n.getShaderSource(e),a)}else return r}function X_(n,e){let t=W_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q_(n,e){let t;switch(e){case vd:t="Linear";break;case Md:t="Reinhard";break;case bd:t="Cineon";break;case Sd:t="ACESFilmic";break;case Td:t="AgX";break;case Ed:t="Neutral";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new F;function Y_(){ut.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function J_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ga(n){return n!==""}function op(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(K_,Q_)}var j_=new Map;function Q_(n,e){let t=tt[e];if(t===void 0){let i=j_.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(ey,ty)}function ty(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ny(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function iy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function ry(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vl:e="ENVMAP_BLENDING_MULTIPLY";break;case _d:e="ENVMAP_BLENDING_MIX";break;case yd:e="ENVMAP_BLENDING_ADD";break}return e}function oy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ay(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ny(t),c=iy(t),h=sy(t),u=ry(t),m=oy(t),p=Z_(t),x=J_(r),g=s.createProgram(),d,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ga).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ga).join(`
`),f.length>0&&(f+=`
`)):(d=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),f=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?tt.tonemapping_pars_fragment:"",t.toneMapping!==ss?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=yu(o),o=op(o,t),o=ap(o,t),a=yu(a),a=op(a,t),a=ap(a,t),o=lp(o),a=lp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=S+d+o,w=S+f+a,R=ip(s,s.VERTEX_SHADER,T),_=ip(s,s.FRAGMENT_SHADER,w);s.attachShader(g,R),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(_)||"",V=L.trim(),B=G.trim(),K=N.trim(),O=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,R,_);else{let ce=rp(s,R,"vertex"),ye=rp(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+ce+`
`+ye)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||K==="")&&(J=!1);J&&(P.diagnostics={runnable:O,programLog:V,vertexShader:{log:B,prefix:d},fragmentShader:{log:K,prefix:f}})}s.deleteShader(R),s.deleteShader(_),C=new lo(s,g),M=$_(s,g)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,V_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=_,this}var ly=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mu(e),t.set(e,i)),i}},Mu=class{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}};function cy(n,e,t,i,s,r,o){let a=new Zr,l=new vu,c=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,v,P,L,G){let N=L.fog,V=G.geometry,B=M.isMeshStandardMaterial?L.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),O=K&&K.mapping===ha?K.image.height:null,J=x[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=ce!==void 0?ce.length:0,Oe=0;V.morphAttributes.position!==void 0&&(Oe=1),V.morphAttributes.normal!==void 0&&(Oe=2),V.morphAttributes.color!==void 0&&(Oe=3);let je,Ne,Ke,Z;if(J){let Je=Li[J];je=Je.vertexShader,Ne=Je.fragmentShader}else je=M.vertexShader,Ne=M.fragmentShader,l.update(M),Ke=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let j=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Be=G.isInstancedMesh===!0,Ee=G.isBatchedMesh===!0,et=!!M.map,oe=!!M.matcap,I=!!K,Ue=!!M.aoMap,ie=!!M.lightMap,me=!!M.bumpMap,he=!!M.normalMap,We=!!M.displacementMap,se=!!M.emissiveMap,ge=!!M.metalnessMap,Ie=!!M.roughnessMap,de=M.anisotropy>0,A=M.clearcoat>0,y=M.dispersion>0,U=M.iridescence>0,W=M.sheen>0,Y=M.transmission>0,H=de&&!!M.anisotropyMap,Se=A&&!!M.clearcoatMap,re=A&&!!M.clearcoatNormalMap,xe=A&&!!M.clearcoatRoughnessMap,Ae=U&&!!M.iridescenceMap,Q=U&&!!M.iridescenceThicknessMap,ue=W&&!!M.sheenColorMap,Le=W&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,fe=!!M.specularColorMap,Ze=!!M.specularIntensityMap,D=Y&&!!M.transmissionMap,ee=Y&&!!M.thicknessMap,ae=!!M.gradientMap,we=!!M.alphaMap,te=M.alphaTest>0,$=!!M.alphaHash,ve=!!M.extensions,Fe=ss;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let ke={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:je,fragmentShader:Ne,defines:M.defines,customVertexShaderID:Ke,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&G._colorsTexture!==null,instancing:Be,instancingColor:Be&&G.instanceColor!==null,instancingMorph:Be&&G.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:js,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:oe,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:O,aoMap:Ue,lightMap:ie,bumpMap:me,normalMap:he,displacementMap:m&&We,emissiveMap:se,normalMapObjectSpace:he&&M.normalMapType===Id,normalMapTangentSpace:he&&M.normalMapType===Ec,metalnessMap:ge,roughnessMap:Ie,anisotropy:de,anisotropyMap:H,clearcoat:A,clearcoatMap:Se,clearcoatNormalMap:re,clearcoatRoughnessMap:xe,dispersion:y,iridescence:U,iridescenceMap:Ae,iridescenceThicknessMap:Q,sheen:W,sheenColorMap:ue,sheenRoughnessMap:Le,specularMap:Pe,specularColorMap:fe,specularIntensityMap:Ze,transmission:Y,transmissionMap:D,thicknessMap:ee,gradientMap:ae,opaque:M.transparent===!1&&M.blending===$s&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:te,alphaHash:$,combine:M.combine,mapUv:et&&g(M.map.channel),aoMapUv:Ue&&g(M.aoMap.channel),lightMapUv:ie&&g(M.lightMap.channel),bumpMapUv:me&&g(M.bumpMap.channel),normalMapUv:he&&g(M.normalMap.channel),displacementMapUv:We&&g(M.displacementMap.channel),emissiveMapUv:se&&g(M.emissiveMap.channel),metalnessMapUv:ge&&g(M.metalnessMap.channel),roughnessMapUv:Ie&&g(M.roughnessMap.channel),anisotropyMapUv:H&&g(M.anisotropyMap.channel),clearcoatMapUv:Se&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(M.sheenRoughnessMap.channel),specularMapUv:Pe&&g(M.specularMap.channel),specularColorMapUv:fe&&g(M.specularColorMap.channel),specularIntensityMapUv:Ze&&g(M.specularIntensityMap.channel),transmissionMapUv:D&&g(M.transmissionMap.channel),thicknessMapUv:ee&&g(M.thicknessMap.channel),alphaMapUv:we&&g(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||de),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(et||we),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===Mt,decodeVideoTextureEmissive:se&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)===Mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Yn,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ve&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&M.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function f(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)v.push(P),v.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(v,M),T(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function T(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function w(M){let v=x[M.type],P;if(v){let L=Li[v];P=Vd.clone(L.uniforms)}else P=M.uniforms;return P}function R(M,v){let P;for(let L=0,G=h.length;L<G;L++){let N=h[L];if(N.cacheKey===v){P=N,++P.usedTimes;break}}return P===void 0&&(P=new ay(n,v,M,r),h.push(P)),P}function _(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function b(M){l.remove(M)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:w,acquireProgram:R,releaseProgram:_,releaseShaderCache:b,programs:h,dispose:C}}function hy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,m,p,x,g,d){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:d},n[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=d),e++,f}function a(u,m,p,x,g,d){let f=o(u,m,p,x,g,d);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,m,p,x,g,d){let f=o(u,m,p,x,g,d);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,m){t.length>1&&t.sort(u||uy),i.length>1&&i.sort(m||hp),s.length>1&&s.sort(m||hp)}function h(){for(let u=e,m=n.length;u<m;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function fy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new up,n.set(i,[o])):s>=r.length?(o=new up,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ye};break;case"SpotLight":t={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var my=0;function gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xy(n){let e=new dy,t=py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new ft,o=new ft;function a(c){let h=0,u=0,m=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,x=0,g=0,d=0,f=0,S=0,T=0,w=0,R=0,_=0,b=0;c.sort(gy);for(let M=0,v=c.length;M<v;M++){let P=c[M],L=P.color,G=P.intensity,N=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*G,u+=L.g*G,m+=L.b*G;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],G);b++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,O=t.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,S++}i.directional[p]=B,p++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(L).multiplyScalar(G),B.distance=N,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[g]=B;let K=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,K.updateMatrices(P),P.castShadow&&_++),i.spotLightMatrix[g]=K.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=V,w++}g++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(L).multiplyScalar(G),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),i.rectArea[d]=B,d++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let K=P.shadow,O=t.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=P.shadow.matrix,T++}i.point[x]=B,x++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(G),B.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[f]=B,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==d||C.hemiLength!==f||C.numDirectionalShadows!==S||C.numPointShadows!==T||C.numSpotShadows!==w||C.numSpotMaps!==R||C.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=d,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=w+R-_,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=b,C.directionalLength=p,C.pointLength=x,C.spotLength=g,C.rectAreaLength=d,C.hemiLength=f,C.numDirectionalShadows=S,C.numPointShadows=T,C.numSpotShadows=w,C.numSpotMaps=R,C.numLightProbes=b,i.version=my++)}function l(c,h){let u=0,m=0,p=0,x=0,g=0,d=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let T=c[f];if(T.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(T.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),p++}else if(T.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),o.identity(),r.copy(T.matrixWorld),r.premultiply(d),o.extractRotation(r),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),m++}else if(T.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:i}}function fp(n){let e=new xy(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _y(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fp(n),e.set(s,[a])):r>=o.length?(a=new fp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function My(n,e,t){let i=new Qr,s=new Ve,r=new Ve,o=new vt,a=new vl({depthPacking:Rd}),l=new Ml,c={},h=t.maxTextureSize,u={[ji]:hn,[hn]:ji,[Yn]:Yn},m=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:yy,fragmentShader:vy}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let x=new Yt;x.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rt(x,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let f=this.type;this.render=function(_,b,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||_.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(is),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=f!==Di&&this.type===Di,N=f===Di&&this.type!==Di;for(let V=0,B=_.length;V<B;V++){let K=_[V],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||G===!0||N===!0){let ye=this.type!==Di?{minFilter:Nn,magFilter:Nn}:{};O.map!==null&&O.map.dispose(),O.map=new Ii(s.x,s.y,ye),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ce=O.getViewportCount();for(let ye=0;ye<ce;ye++){let Oe=O.getViewport(ye);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),L.viewport(o),O.updateMatrices(K,ye),i=O.getFrustum(),w(b,C,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===Di&&S(O,C),O.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(M,v,P)};function S(_,b){let C=e.update(g);m.defines.VSM_SAMPLES!==_.blurSamples&&(m.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ii(s.x,s.y)),m.uniforms.shadow_pass.value=_.map.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(b,null,C,m,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(b,null,C,p,g,null)}function T(_,b,C,M){let v=null,P=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)v=P;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=v.uuid,G=b.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let V=N[G];V===void 0&&(V=v.clone(),N[G]=V,b.addEventListener("dispose",R)),v=V}if(v.visible=b.visible,v.wireframe=b.wireframe,M===Di?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:u[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=n.properties.get(v);L.light=C}return v}function w(_,b,C,M,v){if(_.visible===!1)return;if(_.layers.test(b.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===Di)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let G=e.update(_),N=_.material;if(Array.isArray(N)){let V=G.groups;for(let B=0,K=V.length;B<K;B++){let O=V[B],J=N[O.materialIndex];if(J&&J.visible){let ce=T(_,J,M,v);_.onBeforeShadow(n,_,b,C,G,ce,O),n.renderBufferDirect(C,null,G,ce,_,O),_.onAfterShadow(n,_,b,C,G,ce,O)}}}else if(N.visible){let V=T(_,N,M,v);_.onBeforeShadow(n,_,b,C,G,V,null),n.renderBufferDirect(C,null,G,V,_,null),_.onAfterShadow(n,_,b,C,G,V,null)}}let L=_.children;for(let G=0,N=L.length;G<N;G++)w(L[G],b,C,M,v)}function R(_){_.target.removeEventListener("dispose",R);for(let C in c){let M=c[C],v=_.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var by={[Ul]:Nl,[Fl]:kl,[Ol]:zl,[Ks]:Bl,[Nl]:Ul,[kl]:Fl,[zl]:Ol,[Bl]:Ks};function Sy(n,e){function t(){let D=!1,ee=new vt,ae=null,we=new vt(0,0,0,0);return{setMask:function(te){ae!==te&&!D&&(n.colorMask(te,te,te,te),ae=te)},setLocked:function(te){D=te},setClear:function(te,$,ve,Fe,ke){ke===!0&&(te*=Fe,$*=Fe,ve*=Fe),ee.set(te,$,ve,Fe),we.equals(ee)===!1&&(n.clearColor(te,$,ve,Fe),we.copy(ee))},reset:function(){D=!1,ae=null,we.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,ae=null,we=null,te=null;return{setReversed:function($){if(ee!==$){let ve=e.get("EXT_clip_control");$?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ee=$;let Fe=te;te=null,this.setClear(Fe)}},getReversed:function(){return ee},setTest:function($){$?j(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function($){ae!==$&&!D&&(n.depthMask($),ae=$)},setFunc:function($){if(ee&&($=by[$]),we!==$){switch($){case Ul:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Ol:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=$}},setLocked:function($){D=$},setClear:function($){te!==$&&(ee&&($=1-$),n.clearDepth($),te=$)},reset:function(){D=!1,ae=null,we=null,te=null,ee=!1}}}function s(){let D=!1,ee=null,ae=null,we=null,te=null,$=null,ve=null,Fe=null,ke=null;return{setTest:function(Je){D||(Je?j(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(Je){ee!==Je&&!D&&(n.stencilMask(Je),ee=Je)},setFunc:function(Je,It,_t){(ae!==Je||we!==It||te!==_t)&&(n.stencilFunc(Je,It,_t),ae=Je,we=It,te=_t)},setOp:function(Je,It,_t){($!==Je||ve!==It||Fe!==_t)&&(n.stencilOp(Je,It,_t),$=Je,ve=It,Fe=_t)},setLocked:function(Je){D=Je},setClear:function(Je){ke!==Je&&(n.clearStencil(Je),ke=Je)},reset:function(){D=!1,ee=null,ae=null,we=null,te=null,$=null,ve=null,Fe=null,ke=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,p=[],x=null,g=!1,d=null,f=null,S=null,T=null,w=null,R=null,_=null,b=new Ye(0,0,0),C=0,M=!1,v=null,P=null,L=null,G=null,N=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=K>=2);let J=null,ce={},ye=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),je=new vt().fromArray(ye),Ne=new vt().fromArray(Oe);function Ke(D,ee,ae,we){let te=new Uint8Array(4),$=n.createTexture();n.bindTexture(D,$),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<ae;ve++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(ee+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return $}let Z={};Z[n.TEXTURE_2D]=Ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Ks),me(!1),he(Wh),j(n.CULL_FACE),Ue(is);function j(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function be(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Be(D,ee){return u[D]!==ee?(n.bindFramebuffer(D,ee),u[D]=ee,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ee),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ee(D,ee){let ae=p,we=!1;if(D){ae=m.get(ee),ae===void 0&&(ae=[],m.set(ee,ae));let te=D.textures;if(ae.length!==te.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let $=0,ve=te.length;$<ve;$++)ae[$]=n.COLOR_ATTACHMENT0+$;ae.length=te.length,we=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,we=!0);we&&n.drawBuffers(ae)}function et(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let oe={[Ts]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};oe[id]=n.MIN,oe[sd]=n.MAX;let I={[rd]:n.ZERO,[od]:n.ONE,[ad]:n.SRC_COLOR,[cl]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[ud]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[fd]:n.ONE_MINUS_DST_COLOR,[hd]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(D,ee,ae,we,te,$,ve,Fe,ke,Je){if(D===is){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),D!==ed){if(D!==d||Je!==M){if((f!==Ts||w!==Ts)&&(n.blendEquation(n.FUNC_ADD),f=Ts,w=Ts),Je)switch(D){case $s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,T=null,R=null,_=null,b.set(0,0,0),C=0,d=D,M=Je}return}te=te||ee,$=$||ae,ve=ve||we,(ee!==f||te!==w)&&(n.blendEquationSeparate(oe[ee],oe[te]),f=ee,w=te),(ae!==S||we!==T||$!==R||ve!==_)&&(n.blendFuncSeparate(I[ae],I[we],I[$],I[ve]),S=ae,T=we,R=$,_=ve),(Fe.equals(b)===!1||ke!==C)&&(n.blendColor(Fe.r,Fe.g,Fe.b,ke),b.copy(Fe),C=ke),d=D,M=!1}function ie(D,ee){D.side===Yn?be(n.CULL_FACE):j(n.CULL_FACE);let ae=D.side===hn;ee&&(ae=!ae),me(ae),D.blending===$s&&D.transparent===!1?Ue(is):Ue(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;a.setTest(we),we&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function he(D){D!==jf?(j(n.CULL_FACE),D!==P&&(D===Wh?n.cullFace(n.BACK):D===Qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),P=D}function We(D){D!==L&&(B&&n.lineWidth(D),L=D)}function se(D,ee,ae){D?(j(n.POLYGON_OFFSET_FILL),(G!==ee||N!==ae)&&(n.polygonOffset(ee,ae),G=ee,N=ae)):be(n.POLYGON_OFFSET_FILL)}function ge(D){D?j(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function Ie(D){D===void 0&&(D=n.TEXTURE0+V-1),J!==D&&(n.activeTexture(D),J=D)}function de(D,ee,ae){ae===void 0&&(J===null?ae=n.TEXTURE0+V-1:ae=J);let we=ce[ae];we===void 0&&(we={type:void 0,texture:void 0},ce[ae]=we),(we.type!==D||we.texture!==ee)&&(J!==ae&&(n.activeTexture(ae),J=ae),n.bindTexture(D,ee||Z[D]),we.type=D,we.texture=ee)}function A(){let D=ce[J];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(D){je.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function Le(D){Ne.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ne.copy(D))}function Pe(D,ee){let ae=c.get(ee);ae===void 0&&(ae=new WeakMap,c.set(ee,ae));let we=ae.get(D);we===void 0&&(we=n.getUniformBlockIndex(ee,D.name),ae.set(D,we))}function fe(D,ee){let we=c.get(ee).get(D);l.get(ee)!==we&&(n.uniformBlockBinding(ee,we,D.__bindingPointIndex),l.set(ee,we))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,ce={},u={},m=new WeakMap,p=[],x=null,g=!1,d=null,f=null,S=null,T=null,w=null,R=null,_=null,b=new Ye(0,0,0),C=0,M=!1,v=null,P=null,L=null,G=null,N=null,je.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:be,bindFramebuffer:Be,drawBuffers:Ee,useProgram:et,setBlending:Ue,setMaterial:ie,setFlipSided:me,setCullFace:he,setLineWidth:We,setPolygonOffset:se,setScissorTest:ge,activeTexture:Ie,bindTexture:de,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:U,texImage2D:Ae,texImage3D:Q,updateUBOMapping:Pe,uniformBlockBinding:fe,texStorage2D:re,texStorage3D:xe,texSubImage2D:W,texSubImage3D:Y,compressedTexSubImage2D:H,compressedTexSubImage3D:Se,scissor:ue,viewport:Le,reset:Ze}}function wy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,y){return p?new OffscreenCanvas(A,y):Xo("canvas")}function g(A,y,U){let W=1,Y=de(A);if((Y.width>U||Y.height>U)&&(W=U/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let H=Math.floor(W*Y.width),Se=Math.floor(W*Y.height);u===void 0&&(u=x(H,Se));let re=y?x(H,Se):u;return re.width=H,re.height=Se,re.getContext("2d").drawImage(A,0,0,H,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+H+"x"+Se+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function d(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,y,U,W,Y=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let H=y;if(y===n.RED&&(U===n.FLOAT&&(H=n.R32F),U===n.HALF_FLOAT&&(H=n.R16F),U===n.UNSIGNED_BYTE&&(H=n.R8)),y===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(H=n.R8UI),U===n.UNSIGNED_SHORT&&(H=n.R16UI),U===n.UNSIGNED_INT&&(H=n.R32UI),U===n.BYTE&&(H=n.R8I),U===n.SHORT&&(H=n.R16I),U===n.INT&&(H=n.R32I)),y===n.RG&&(U===n.FLOAT&&(H=n.RG32F),U===n.HALF_FLOAT&&(H=n.RG16F),U===n.UNSIGNED_BYTE&&(H=n.RG8)),y===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(H=n.RG8UI),U===n.UNSIGNED_SHORT&&(H=n.RG16UI),U===n.UNSIGNED_INT&&(H=n.RG32UI),U===n.BYTE&&(H=n.RG8I),U===n.SHORT&&(H=n.RG16I),U===n.INT&&(H=n.RG32I)),y===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(H=n.RGB8UI),U===n.UNSIGNED_SHORT&&(H=n.RGB16UI),U===n.UNSIGNED_INT&&(H=n.RGB32UI),U===n.BYTE&&(H=n.RGB8I),U===n.SHORT&&(H=n.RGB16I),U===n.INT&&(H=n.RGB32I)),y===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),U===n.UNSIGNED_INT&&(H=n.RGBA32UI),U===n.BYTE&&(H=n.RGBA8I),U===n.SHORT&&(H=n.RGBA16I),U===n.INT&&(H=n.RGBA32I)),y===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),y===n.RGBA){let Se=Y?Ho:ut.getTransfer(W);U===n.FLOAT&&(H=n.RGBA32F),U===n.HALF_FLOAT&&(H=n.RGBA16F),U===n.UNSIGNED_BYTE&&(H=Se===Mt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function w(A,y){let U;return A?y===null||y===Rs||y===so?U=n.DEPTH24_STENCIL8:y===Mi?U=n.DEPTH32F_STENCIL8:y===no&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Rs||y===so?U=n.DEPTH_COMPONENT24:y===Mi?U=n.DEPTH_COMPONENT32F:y===no&&(U=n.DEPTH_COMPONENT16),U}function R(A,y){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==Nn&&A.minFilter!==gi?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function _(A){let y=A.target;y.removeEventListener("dispose",_),C(y),y.isVideoTexture&&h.delete(y)}function b(A){let y=A.target;y.removeEventListener("dispose",b),v(y)}function C(A){let y=i.get(A);if(y.__webglInit===void 0)return;let U=A.source,W=m.get(U);if(W){let Y=W[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&M(A),Object.keys(W).length===0&&m.delete(U)}i.remove(A)}function M(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let U=A.source,W=m.get(U);delete W[y.__cacheKey],o.memory.textures--}function v(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let Y=0;Y<y.__webglFramebuffer[W].length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[W][Y]);else n.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)n.deleteFramebuffer(y.__webglFramebuffer[W]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let U=A.textures;for(let W=0,Y=U.length;W<Y;W++){let H=i.get(U[W]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(U[W])}i.remove(A)}let P=0;function L(){P=0}function G(){let A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function N(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function V(A,y){let U=i.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(U,A,y);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+y)}function B(A,y){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Z(U,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+y)}function K(A,y){let U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Z(U,A,y);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+y)}function O(A,y){let U=i.get(A);if(A.version>0&&U.__version!==A.version){j(U,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+y)}let J={[ul]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[Gr]:n.MIRRORED_REPEAT},ce={[Nn]:n.NEAREST,[Ad]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[Cs]:n.LINEAR_MIPMAP_LINEAR},ye={[Pd]:n.NEVER,[Od]:n.ALWAYS,[Dd]:n.LESS,[nu]:n.LEQUAL,[Ld]:n.EQUAL,[Fd]:n.GEQUAL,[Ud]:n.GREATER,[Nd]:n.NOTEQUAL};function Oe(A,y){if(y.type===Mi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===gi||y.magFilter===Wl||y.magFilter===ua||y.magFilter===Cs||y.minFilter===gi||y.minFilter===Wl||y.minFilter===ua||y.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,J[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ce[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nn||y.minFilter!==ua&&y.minFilter!==Cs||y.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function je(A,y){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",_));let W=y.source,Y=m.get(W);Y===void 0&&(Y={},m.set(W,Y));let H=N(y);if(H!==A.__cacheKey){Y[H]===void 0&&(Y[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Y[H].usedTimes++;let Se=Y[A.__cacheKey];Se!==void 0&&(Y[A.__cacheKey].usedTimes--,Se.usedTimes===0&&M(y)),A.__cacheKey=H,A.__webglTexture=Y[H].texture}return U}function Ne(A,y,U){return Math.floor(Math.floor(A/U)/y)}function Ke(A,y,U,W){let H=A.updateRanges;if(H.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,U,W,y.data);else{H.sort((Q,ue)=>Q.start-ue.start);let Se=0;for(let Q=1;Q<H.length;Q++){let ue=H[Se],Le=H[Q],Pe=ue.start+ue.count,fe=Ne(Le.start,y.width,4),Ze=Ne(ue.start,y.width,4);Le.start<=Pe+1&&fe===Ze&&Ne(Le.start+Le.count-1,y.width,4)===fe?ue.count=Math.max(ue.count,Le.start+Le.count-ue.start):(++Se,H[Se]=Le)}H.length=Se+1;let re=n.getParameter(n.UNPACK_ROW_LENGTH),xe=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Q=0,ue=H.length;Q<ue;Q++){let Le=H[Q],Pe=Math.floor(Le.start/4),fe=Math.ceil(Le.count/4),Ze=Pe%y.width,D=Math.floor(Pe/y.width),ee=fe,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ze,D,ee,ae,U,W,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function Z(A,y,U){let W=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=n.TEXTURE_3D);let Y=je(A,y),H=y.source;t.bindTexture(W,A.__webglTexture,n.TEXTURE0+U);let Se=i.get(H);if(H.version!==Se.__version||Y===!0){t.activeTexture(n.TEXTURE0+U);let re=ut.getPrimaries(ut.workingColorSpace),xe=y.colorSpace===rs?null:ut.getPrimaries(y.colorSpace),Ae=y.colorSpace===rs||re===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Q=g(y.image,!1,s.maxTextureSize);Q=Ie(y,Q);let ue=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Pe=T(y.internalFormat,ue,Le,y.colorSpace,y.isVideoTexture);Oe(W,y);let fe,Ze=y.mipmaps,D=y.isVideoTexture!==!0,ee=Se.__version===void 0||Y===!0,ae=H.dataReady,we=R(y,Q);if(y.isDepthTexture)Pe=w(y.format===ro,y.type),ee&&(D?t.texStorage2D(n.TEXTURE_2D,1,Pe,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Pe,Q.width,Q.height,0,ue,Le,null));else if(y.isDataTexture)if(Ze.length>0){D&&ee&&t.texStorage2D(n.TEXTURE_2D,we,Pe,Ze[0].width,Ze[0].height);for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],D?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Le,fe.data):t.texImage2D(n.TEXTURE_2D,te,Pe,fe.width,fe.height,0,ue,Le,fe.data);y.generateMipmaps=!1}else D?(ee&&t.texStorage2D(n.TEXTURE_2D,we,Pe,Q.width,Q.height),ae&&Ke(y,Q,ue,Le)):t.texImage2D(n.TEXTURE_2D,0,Pe,Q.width,Q.height,0,ue,Le,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Pe,Ze[0].width,Ze[0].height,Q.depth);for(let te=0,$=Ze.length;te<$;te++)if(fe=Ze[te],y.format!==ri)if(ue!==null)if(D){if(ae)if(y.layerUpdates.size>0){let ve=cu(fe.width,fe.height,y.format,y.type);for(let Fe of y.layerUpdates){let ke=fe.data.subarray(Fe*ve/fe.data.BYTES_PER_ELEMENT,(Fe+1)*ve/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Fe,fe.width,fe.height,1,ue,ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,Q.depth,ue,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Pe,fe.width,fe.height,Q.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,Q.depth,ue,Le,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Pe,fe.width,fe.height,Q.depth,0,ue,Le,fe.data)}else{D&&ee&&t.texStorage2D(n.TEXTURE_2D,we,Pe,Ze[0].width,Ze[0].height);for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],y.format!==ri?ue!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Pe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,fe.width,fe.height,ue,Le,fe.data):t.texImage2D(n.TEXTURE_2D,te,Pe,fe.width,fe.height,0,ue,Le,fe.data)}else if(y.isDataArrayTexture)if(D){if(ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Pe,Q.width,Q.height,Q.depth),ae)if(y.layerUpdates.size>0){let te=cu(Q.width,Q.height,y.format,y.type);for(let $ of y.layerUpdates){let ve=Q.data.subarray($*te/Q.data.BYTES_PER_ELEMENT,($+1)*te/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,ue,Le,ve)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Le,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,Q.width,Q.height,Q.depth,0,ue,Le,Q.data);else if(y.isData3DTexture)D?(ee&&t.texStorage3D(n.TEXTURE_3D,we,Pe,Q.width,Q.height,Q.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Le,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,Q.width,Q.height,Q.depth,0,ue,Le,Q.data);else if(y.isFramebufferTexture){if(ee)if(D)t.texStorage2D(n.TEXTURE_2D,we,Pe,Q.width,Q.height);else{let te=Q.width,$=Q.height;for(let ve=0;ve<we;ve++)t.texImage2D(n.TEXTURE_2D,ve,Pe,te,$,0,ue,Le,null),te>>=1,$>>=1}}else if(Ze.length>0){if(D&&ee){let te=de(Ze[0]);t.texStorage2D(n.TEXTURE_2D,we,Pe,te.width,te.height)}for(let te=0,$=Ze.length;te<$;te++)fe=Ze[te],D?ae&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ue,Le,fe):t.texImage2D(n.TEXTURE_2D,te,Pe,ue,Le,fe);y.generateMipmaps=!1}else if(D){if(ee){let te=de(Q);t.texStorage2D(n.TEXTURE_2D,we,Pe,te.width,te.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Le,Q)}else t.texImage2D(n.TEXTURE_2D,0,Pe,ue,Le,Q);d(y)&&f(W),Se.__version=H.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,U){if(y.image.length!==6)return;let W=je(A,y),Y=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+U);let H=i.get(Y);if(Y.version!==H.__version||W===!0){t.activeTexture(n.TEXTURE0+U);let Se=ut.getPrimaries(ut.workingColorSpace),re=y.colorSpace===rs?null:ut.getPrimaries(y.colorSpace),xe=y.colorSpace===rs||Se===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let $=0;$<6;$++)!Ae&&!Q?ue[$]=g(y.image[$],!0,s.maxCubemapSize):ue[$]=Q?y.image[$].image:y.image[$],ue[$]=Ie(y,ue[$]);let Le=ue[0],Pe=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),Ze=T(y.internalFormat,Pe,fe,y.colorSpace),D=y.isVideoTexture!==!0,ee=H.__version===void 0||W===!0,ae=Y.dataReady,we=R(y,Le);Oe(n.TEXTURE_CUBE_MAP,y);let te;if(Ae){D&&ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ze,Le.width,Le.height);for(let $=0;$<6;$++){te=ue[$].mipmaps;for(let ve=0;ve<te.length;ve++){let Fe=te[ve];y.format!==ri?Pe!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,Fe.width,Fe.height,Pe,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,Ze,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,Fe.width,Fe.height,Pe,fe,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,Ze,Fe.width,Fe.height,0,Pe,fe,Fe.data)}}}else{if(te=y.mipmaps,D&&ee){te.length>0&&we++;let $=de(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ze,$.width,$.height)}for(let $=0;$<6;$++)if(Q){D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ue[$].width,ue[$].height,Pe,fe,ue[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,ue[$].width,ue[$].height,0,Pe,fe,ue[$].data);for(let ve=0;ve<te.length;ve++){let ke=te[ve].image[$].image;D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,ke.width,ke.height,Pe,fe,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,Ze,ke.width,ke.height,0,Pe,fe,ke.data)}}else{D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pe,fe,ue[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,Pe,fe,ue[$]);for(let ve=0;ve<te.length;ve++){let Fe=te[ve];D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,Pe,fe,Fe.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,Ze,Pe,fe,Fe.image[$])}}}d(y)&&f(n.TEXTURE_CUBE_MAP),H.__version=Y.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function be(A,y,U,W,Y,H){let Se=r.convert(U.format,U.colorSpace),re=r.convert(U.type),xe=T(U.internalFormat,Se,re,U.colorSpace),Ae=i.get(y),Q=i.get(U);if(Q.__renderTarget=y,!Ae.__hasExternalTextures){let ue=Math.max(1,y.width>>H),Le=Math.max(1,y.height>>H);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?t.texImage3D(Y,H,xe,ue,Le,y.depth,0,Se,re,null):t.texImage2D(Y,H,xe,ue,Le,0,Se,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Y,Q.__webglTexture,0,We(y)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Y,Q.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(A,y,U){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let W=y.depthTexture,Y=W&&W.isDepthTexture?W.type:null,H=w(y.stencilBuffer,Y),Se=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=We(y);se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,H,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,H,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,H,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,A)}else{let W=y.textures;for(let Y=0;Y<W.length;Y++){let H=W[Y],Se=r.convert(H.format,H.colorSpace),re=r.convert(H.type),xe=T(H.internalFormat,Se,re,H.colorSpace),Ae=We(y);U&&se(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,xe,y.width,y.height):se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,xe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(y.depthTexture);W.__renderTarget=y,(!W.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);let Y=W.__webglTexture,H=We(y);if(y.depthTexture.format===Hr)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0);else if(y.depthTexture.format===ro)se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function et(A){let y=i.get(A),U=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=W}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let W=A.texture.mipmaps;W&&W.length>0?Ee(y.__webglFramebuffer[0],A):Ee(y.__webglFramebuffer,A)}else if(U){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=n.createRenderbuffer(),Be(y.__webglDepthbuffer[W],A,!1);else{let Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,H)}}else{let W=A.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Be(y.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,H)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(A,y,U){let W=i.get(A);y!==void 0&&be(W.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&et(A)}function I(A){let y=A.texture,U=i.get(A),W=i.get(y);A.addEventListener("dispose",b);let Y=A.textures,H=A.isWebGLCubeRenderTarget===!0,Se=Y.length>1;if(Se||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=y.version,o.memory.textures++),H){U.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[re]=[];for(let xe=0;xe<y.mipmaps.length;xe++)U.__webglFramebuffer[re][xe]=n.createFramebuffer()}else U.__webglFramebuffer[re]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)U.__webglFramebuffer[re]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Se)for(let re=0,xe=Y.length;re<xe;re++){let Ae=i.get(Y[re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&se(A)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let re=0;re<Y.length;re++){let xe=Y[re];U.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[re]);let Ae=r.convert(xe.format,xe.colorSpace),Q=r.convert(xe.type),ue=T(xe.internalFormat,Ae,Q,xe.colorSpace,A.isXRRenderTarget===!0),Le=We(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ue,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,U.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0)for(let xe=0;xe<y.mipmaps.length;xe++)be(U.__webglFramebuffer[re][xe],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,xe);else be(U.__webglFramebuffer[re],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);d(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let re=0,xe=Y.length;re<xe;re++){let Ae=Y[re],Q=i.get(Ae),ue=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),Oe(ue,Ae),be(U.__webglFramebuffer,A,Ae,n.COLOR_ATTACHMENT0+re,ue,0),d(Ae)&&f(ue)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,W.__webglTexture),Oe(re,y),y.mipmaps&&y.mipmaps.length>0)for(let xe=0;xe<y.mipmaps.length;xe++)be(U.__webglFramebuffer[xe],A,y,n.COLOR_ATTACHMENT0,re,xe);else be(U.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,re,0);d(y)&&f(re),t.unbindTexture()}A.depthBuffer&&et(A)}function Ue(A){let y=A.textures;for(let U=0,W=y.length;U<W;U++){let Y=y[U];if(d(Y)){let H=S(A),Se=i.get(Y).__webglTexture;t.bindTexture(H,Se),f(H),t.unbindTexture()}}}let ie=[],me=[];function he(A){if(A.samples>0){if(se(A)===!1){let y=A.textures,U=A.width,W=A.height,Y=n.COLOR_BUFFER_BIT,H=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(A),re=y.length>1;if(re)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let xe=A.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let Q=i.get(y[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,U,W,0,0,U,W,Y,n.NEAREST),l===!0&&(ie.length=0,me.length=0,ie.push(n.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ie.push(H),me.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let Q=i.get(y[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,Q,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function We(A){return Math.min(s.maxSamples,A.samples)}function se(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ge(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function Ie(A,y){let U=A.colorSpace,W=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==js&&U!==rs&&(ut.getTransfer(U)===Mt?(W!==ri||Y!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function de(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=oe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=be,this.useMultisampledRTT=se}function Ty(n,e){function t(i,s=rs){let r,o=ut.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===$h)return n.SHORT;if(i===no)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===io)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===eu)return n.RGB;if(i===ri)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===ro)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===fa||i===da||i===pa||i===ma)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===vc||i===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===wc||i===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ey=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wn({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,p=null,x=null,g=typeof XRWebGLBinding<"u",d=new bu,f={},S=t.getContextAttributes(),T=null,w=null,R=[],_=[],b=new Ve,C=null,M=new Vt;M.viewport=new vt;let v=new Vt;v.viewport=new vt;let P=[M,v],L=new Dl,G=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=R[Z];return j===void 0&&(j=new Jr,R[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=R[Z];return j===void 0&&(j=new Jr,R[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=R[Z];return j===void 0&&(j=new Jr,R[Z]=j),j.getHandSpace()};function V(Z){let j=_.indexOf(Z.inputSource);if(j===-1)return;let be=R[j];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||o),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<R.length;Z++){let j=_[Z];j!==null&&(_[Z]=null,R[Z].disconnect(j))}G=null,N=null,d.reset();for(let Z in f)delete f[Z];e.setRenderTarget(T),p=null,m=null,u=null,s=null,w=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Be=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?ro:Hr,Be=S.stencil?so:Rs);let et={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(et),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),w=new Ii(m.textureWidth,m.textureHeight,{format:ri,type:vi,depthTexture:new na(m.textureWidth,m.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Ii(p.framebufferWidth,p.framebufferHeight,{format:ri,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(Z){for(let j=0;j<Z.removed.length;j++){let be=Z.removed[j],Be=_.indexOf(be);Be>=0&&(_[Be]=null,R[Be].disconnect(be))}for(let j=0;j<Z.added.length;j++){let be=Z.added[j],Be=_.indexOf(be);if(Be===-1){for(let et=0;et<R.length;et++)if(et>=_.length){_.push(be),Be=et;break}else if(_[et]===null){_[et]=be,Be=et;break}if(Be===-1)break}let Ee=R[Be];Ee&&Ee.connect(be)}}let O=new F,J=new F;function ce(Z,j,be){O.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(be.matrixWorld);let Be=O.distanceTo(J),Ee=j.projectionMatrix.elements,et=be.projectionMatrix.elements,oe=Ee[14]/(Ee[10]-1),I=Ee[14]/(Ee[10]+1),Ue=(Ee[9]+1)/Ee[5],ie=(Ee[9]-1)/Ee[5],me=(Ee[8]-1)/Ee[0],he=(et[8]+1)/et[0],We=oe*me,se=oe*he,ge=Be/(-me+he),Ie=ge*-me;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ie),Z.translateZ(ge),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let de=oe+ge,A=I+ge,y=We-Ie,U=se+(Be-Ie),W=Ue*I/A*de,Y=ie*I/A*de;Z.projectionMatrix.makePerspective(y,U,W,Y,de,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ye(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,be=Z.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(be=d.depthFar)),L.near=v.near=M.near=j,L.far=v.far=M.far=be,(G!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,N=L.far),L.layers.mask=Z.layers.mask|6,M.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Be=Z.parent,Ee=L.cameras;ye(L,Be);for(let et=0;et<Ee.length;et++)ye(Ee[et],Be);Ee.length===2?ce(L,M,v):L.projectionMatrix.copy(M.projectionMatrix),Oe(Z,L,Be)};function Oe(Z,j,be){be===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let je=null;function Ne(Z,j){if(h=j.getViewerPose(c||o),x=j,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Be=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let I=0;I<be.length;I++){let Ue=be[I],ie=null;if(p!==null)ie=p.getViewport(Ue);else{let he=u.getViewSubImage(m,Ue);ie=he.viewport,I===0&&(e.setRenderTargetTextures(w,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(w))}let me=P[I];me===void 0&&(me=new Vt,me.layers.enable(I),me.viewport=new vt,P[I]=me),me.matrix.fromArray(Ue.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ue.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ie.x,ie.y,ie.width,ie.height),I===0&&(L.matrix.copy(me.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(me)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let I=u.getDepthInformation(be[0]);I&&I.isValid&&I.texture&&d.init(I,s.renderState)}if(Ee&&Ee.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<be.length;I++){let Ue=be[I].camera;if(Ue){let ie=f[Ue];ie||(ie=new ia,f[Ue]=ie);let me=u.getCameraImage(Ue);ie.sourceTexture=me}}}}for(let be=0;be<R.length;be++){let Be=_[be],Ee=R[be];Be!==null&&Ee!==void 0&&Ee.update(Be,j,c||o)}je&&je(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),x=null}let Ke=new dp;Ke.setAnimationLoop(Ne),this.setAnimationLoop=function(Z){je=Z},this.dispose=function(){}}},or=new si,Cy=new ft;function Ry(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,ou(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,S,T,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),u(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f)):f.isMeshStandardMaterial?(r(d,f),m(d,f),f.isMeshPhysicalMaterial&&p(d,f,w)):f.isMeshMatcapMaterial?(r(d,f),x(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),g(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,S,T):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===hn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===hn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let S=e.get(f),T=S.envMap,w=S.envMapRotation;T&&(d.envMap.value=T,or.copy(w),or.x*=-1,or.y*=-1,or.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),d.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(or)),d.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,S,T){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*S,d.scale.value=T*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function m(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,S){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,f){f.matcap&&(d.matcap.value=f.matcap)}function g(d,f){let S=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let w=T.program;i.uniformBlockBinding(S,w)}function c(S,T){let w=s[S.id];w===void 0&&(x(S),w=h(S),s[S.id]=w,S.addEventListener("dispose",d));let R=T.program;i.updateUBOMapping(S,R);let _=e.render.frame;r[S.id]!==_&&(m(S),r[S.id]=_)}function h(S){let T=u();S.__bindingPointIndex=T;let w=n.createBuffer(),R=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,w),w}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(S){let T=s[S.id],w=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,b=w.length;_<b;_++){let C=Array.isArray(w[_])?w[_]:[w[_]];for(let M=0,v=C.length;M<v;M++){let P=C[M];if(p(P,_,M,R)===!0){let L=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],N=0;for(let V=0;V<G.length;V++){let B=G[V],K=g(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,L+N,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,T,w,R){let _=S.value,b=T+"_"+w;if(R[b]===void 0)return typeof _=="number"||typeof _=="boolean"?R[b]=_:R[b]=_.clone(),!0;{let C=R[b];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return R[b]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function x(S){let T=S.uniforms,w=0,R=16;for(let b=0,C=T.length;b<C;b++){let M=Array.isArray(T[b])?T[b]:[T[b]];for(let v=0,P=M.length;v<P;v++){let L=M[v],G=Array.isArray(L.value)?L.value:[L.value];for(let N=0,V=G.length;N<V;N++){let B=G[N],K=g(B),O=w%R,J=O%K.boundary,ce=O+J;w+=J,ce!==0&&R-ce<K.storage&&(w+=R-ce),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=K.storage}}}let _=w%R;return _>0&&(w+=R-_),S.__size=w,S.__cache={},this}function g(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function d(S){let T=S.target;T.removeEventListener("dispose",d);let w=o.indexOf(T.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Pc=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),g=new Int32Array(4),d=null,f=null,S=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1;this._outputColorSpace=Nt;let _=0,b=0,C=null,M=-1,v=null,P=new vt,L=new vt,G=null,N=new Ye(0),V=0,B=t.width,K=t.height,O=1,J=null,ce=null,ye=new vt(0,0,B,K),Oe=new vt(0,0,B,K),je=!1,Ne=new Qr,Ke=!1,Z=!1,j=new ft,be=new F,Be=new vt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function oe(){return C===null?O:1}let I=i;function Ue(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let k="webgl2";if(I=Ue(k,E),I===null)throw Ue(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ie,me,he,We,se,ge,Ie,de,A,y,U,W,Y,H,Se,re,xe,Ae,Q,ue,Le,Pe,fe,Ze;function D(){ie=new Zx(I),ie.init(),Pe=new Ty(I,ie),me=new Vx(I,ie,e,Pe),he=new Sy(I,ie),me.reversedDepthBuffer&&m&&he.buffers.depth.setReversed(!0),We=new Kx(I),se=new hy,ge=new wy(I,ie,he,se,me,Pe,We),Ie=new Hx(w),de=new Yx(w),A=new ig(I),fe=new kx(I,A),y=new Jx(I,A,We,fe),U=new Qx(I,y,A,We),Q=new jx(I,me,ge),re=new Gx(se),W=new cy(w,Ie,de,ie,me,fe,re),Y=new Ry(w,se),H=new fy,Se=new _y(ie),Ae=new Bx(w,Ie,de,he,U,p,l),xe=new My(w,U,me),Ze=new Iy(I,We,me,he),ue=new zx(I,ie,We),Le=new $x(I,ie,We),We.programs=W.programs,w.capabilities=me,w.extensions=ie,w.properties=se,w.renderLists=H,w.shadowMap=xe,w.state=he,w.info=We}D();let ee=new Su(w,I);this.xr=ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=ie.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ie.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(B,K,!1))},this.getSize=function(E){return E.set(B,K)},this.setSize=function(E,k,X=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,K=k,t.width=Math.floor(E*O),t.height=Math.floor(k*O),X===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(B*O,K*O).floor()},this.setDrawingBufferSize=function(E,k,X){B=E,K=k,O=X,t.width=Math.floor(E*X),t.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,k,X,q){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,k,X,q),he.viewport(P.copy(ye).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Oe)},this.setScissor=function(E,k,X,q){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,k,X,q),he.scissor(L.copy(Oe).multiplyScalar(O).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){he.setScissorTest(je=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,X=!0){let q=0;if(E){let z=!1;if(C!==null){let le=C.texture.format;z=le===Kl||le===$l||le===Jl}if(z){let le=C.texture.type,Me=le===vi||le===Rs||le===no||le===so||le===ql||le===Yl,De=Ae.getClearColor(),Ce=Ae.getClearAlpha(),He=De.r,qe=De.g,ze=De.b;Me?(x[0]=He,x[1]=qe,x[2]=ze,x[3]=Ce,I.clearBufferuiv(I.COLOR,0,x)):(g[0]=He,g[1]=qe,g[2]=ze,g[3]=Ce,I.clearBufferiv(I.COLOR,0,g))}else q|=I.COLOR_BUFFER_BIT}k&&(q|=I.DEPTH_BUFFER_BIT),X&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ae.dispose(),H.dispose(),Se.dispose(),se.dispose(),Ie.dispose(),de.dispose(),U.dispose(),fe.dispose(),Ze.dispose(),W.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",_t),ee.removeEventListener("sessionend",gn),Wt.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=We.autoReset,k=xe.enabled,X=xe.autoUpdate,q=xe.needsUpdate,z=xe.type;D(),We.autoReset=E,xe.enabled=k,xe.autoUpdate=X,xe.needsUpdate=q,xe.type=z}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let k=E.target;k.removeEventListener("dispose",$),ve(k)}function ve(E){Fe(E),se.remove(E)}function Fe(E){let k=se.get(E).programs;k!==void 0&&(k.forEach(function(X){W.releaseProgram(X)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,q,z,le){k===null&&(k=Ee);let Me=z.isMesh&&z.matrixWorld.determinant()<0,De=Ao(E,k,X,q,z);he.setMaterial(q,Me);let Ce=X.index,He=1;if(q.wireframe===!0){if(Ce=y.getWireframeAttribute(X),Ce===void 0)return;He=2}let qe=X.drawRange,ze=X.attributes.position,at=qe.start*He,St=(qe.start+qe.count)*He;le!==null&&(at=Math.max(at,le.start*He),St=Math.min(St,(le.start+le.count)*He)),Ce!==null?(at=Math.max(at,0),St=Math.min(St,Ce.count)):ze!=null&&(at=Math.max(at,0),St=Math.min(St,ze.count));let Ft=St-at;if(Ft<0||Ft===1/0)return;fe.setup(z,q,De,X,Ce);let Ct,Et=ue;if(Ce!==null&&(Ct=A.get(Ce),Et=Le,Et.setIndex(Ct)),z.isMesh)q.wireframe===!0?(he.setLineWidth(q.wireframeLinewidth*oe()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(z.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),he.setLineWidth(Ge*oe()),z.isLineSegments?Et.setMode(I.LINES):z.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else z.isPoints?Et.setMode(I.POINTS):z.isSprite&&Et.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Et.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ge=z._multiDrawStarts,Lt=z._multiDrawCounts,mt=z._multiDrawCount,zn=Ce?A.get(Ce).bytesPerElement:1,Sr=se.get(q).currentProgram.getUniforms();for(let Vn=0;Vn<mt;Vn++)Sr.setValue(I,"_gl_DrawID",Vn),Et.render(Ge[Vn]/zn,Lt[Vn])}else if(z.isInstancedMesh)Et.renderInstances(at,Ft,z.count);else if(X.isInstancedBufferGeometry){let Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Lt=Math.min(X.instanceCount,Ge);Et.renderInstances(at,Ft,Lt)}else Et.render(at,Ft)};function ke(E,k,X){E.transparent===!0&&E.side===Yn&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,_n(E,k,X),E.side=ji,E.needsUpdate=!0,_n(E,k,X),E.side=Yn):_n(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),f=Se.get(X),f.init(k),T.push(f),X.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let le=z.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){let De=le[Me];ke(De,X,z),q.add(De)}else ke(le,X,z),q.add(le)}),f=T.pop(),q},this.compileAsync=function(E,k,X=null){let q=this.compile(E,k,X);return new Promise(z=>{function le(){if(q.forEach(function(Me){se.get(Me).currentProgram.isReady()&&q.delete(Me)}),q.size===0){z(E);return}setTimeout(le,10)}ie.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Je=null;function It(E){Je&&Je(E)}function _t(){Wt.stop()}function gn(){Wt.start()}let Wt=new dp;Wt.setAnimationLoop(It),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(E){Je=E,ee.setAnimationLoop(E),E===null?Wt.stop():Wt.start()},ee.addEventListener("sessionstart",_t),ee.addEventListener("sessionend",gn),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(k),k=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,k,C),f=Se.get(E,T.length),f.init(k),T.push(f),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ne.setFromProjectionMatrix(j,mi,k.reversedDepth),Z=this.localClippingEnabled,Ke=re.init(this.clippingPlanes,Z),d=H.get(E,S.length),d.init(),S.push(d),ee.enabled===!0&&ee.isPresenting===!0){let le=w.xr.getDepthSensingMesh();le!==null&&xn(le,k,-1/0,w.sortObjects)}xn(E,k,0,w.sortObjects),d.finish(),w.sortObjects===!0&&d.sort(J,ce),et=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,et&&Ae.addToRenderList(d,E),this.info.render.frame++,Ke===!0&&re.beginShadows();let X=f.state.shadowsArray;xe.render(X,E,k),Ke===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=d.opaque,z=d.transmissive;if(f.setupLights(),k.isArrayCamera){let le=k.cameras;if(z.length>0)for(let Me=0,De=le.length;Me<De;Me++){let Ce=le[Me];sn(q,z,E,Ce)}et&&Ae.render(E);for(let Me=0,De=le.length;Me<De;Me++){let Ce=le[Me];Ci(d,E,Ce,Ce.viewport)}}else z.length>0&&sn(q,z,E,k),et&&Ae.render(E),Ci(d,E,k);C!==null&&b===0&&(ge.updateMultisampleRenderTarget(C),ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(w,E,k),fe.resetDefaultState(),M=-1,v=null,T.pop(),T.length>0?(f=T[T.length-1],Ke===!0&&re.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function xn(E,k,X,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ne.intersectsSprite(E)){q&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let Me=U.update(E),De=E.material;De.visible&&d.push(E,Me,De,X,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ne.intersectsObject(E))){let Me=U.update(E),De=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Be.copy(Me.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(De)){let Ce=Me.groups;for(let He=0,qe=Ce.length;He<qe;He++){let ze=Ce[He],at=De[ze.materialIndex];at&&at.visible&&d.push(E,Me,at,X,Be.z,ze)}}else De.visible&&d.push(E,Me,De,X,Be.z,null)}}let le=E.children;for(let Me=0,De=le.length;Me<De;Me++)xn(le[Me],k,X,q)}function Ci(E,k,X,q){let z=E.opaque,le=E.transmissive,Me=E.transparent;f.setupLightsView(X),Ke===!0&&re.setGlobalState(w.clippingPlanes,X),q&&he.viewport(P.copy(q)),z.length>0&&Qn(z,k,X),le.length>0&&Qn(le,k,X),Me.length>0&&Qn(Me,k,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function sn(E,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Ii(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?io:vi,minFilter:Cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let le=f.state.transmissionRenderTarget[q.id],Me=q.viewport||P;le.setSize(Me.z*w.transmissionResolutionScale,Me.w*w.transmissionResolutionScale);let De=w.getRenderTarget(),Ce=w.getActiveCubeFace(),He=w.getActiveMipmapLevel();w.setRenderTarget(le),w.getClearColor(N),V=w.getClearAlpha(),V<1&&w.setClearColor(16777215,.5),w.clear(),et&&Ae.render(X);let qe=w.toneMapping;w.toneMapping=ss;let ze=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),Ke===!0&&re.setGlobalState(w.clippingPlanes,q),Qn(E,X,q),ge.updateMultisampleRenderTarget(le),ge.updateRenderTargetMipmap(le),ie.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let St=0,Ft=k.length;St<Ft;St++){let Ct=k[St],Et=Ct.object,Ge=Ct.geometry,Lt=Ct.material,mt=Ct.group;if(Lt.side===Yn&&Et.layers.test(q.layers)){let zn=Lt.side;Lt.side=hn,Lt.needsUpdate=!0,rn(Et,X,q,Ge,Lt,mt),Lt.side=zn,Lt.needsUpdate=!0,at=!0}}at===!0&&(ge.updateMultisampleRenderTarget(le),ge.updateRenderTargetMipmap(le))}w.setRenderTarget(De,Ce,He),w.setClearColor(N,V),ze!==void 0&&(q.viewport=ze),w.toneMapping=qe}function Qn(E,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let z=0,le=E.length;z<le;z++){let Me=E[z],De=Me.object,Ce=Me.geometry,He=Me.group,qe=Me.material;qe.allowOverride===!0&&q!==null&&(qe=q),De.layers.test(X.layers)&&rn(De,k,X,Ce,qe,He)}}function rn(E,k,X,q,z,le){E.onBeforeRender(w,k,X,q,z,le),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(w,k,X,q,E,le),z.transparent===!0&&z.side===Yn&&z.forceSinglePass===!1?(z.side=hn,z.needsUpdate=!0,w.renderBufferDirect(X,k,q,z,E,le),z.side=ji,z.needsUpdate=!0,w.renderBufferDirect(X,k,q,z,E,le),z.side=Yn):w.renderBufferDirect(X,k,q,z,E,le),E.onAfterRender(w,k,X,q,z,le)}function _n(E,k,X){k.isScene!==!0&&(k=Ee);let q=se.get(E),z=f.state.lights,le=f.state.shadowsArray,Me=z.state.version,De=W.getParameters(E,z.state,le,k,X),Ce=W.getProgramCacheKey(De),He=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?de:Ie).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",$),He=new Map,q.programs=He);let qe=He.get(Ce);if(qe!==void 0){if(q.currentProgram===qe&&q.lightsStateVersion===Me)return Eo(E,De),qe}else De.uniforms=W.getUniforms(E),E.onBeforeCompile(De,w),qe=W.acquireProgram(De,Ce),He.set(Ce,qe),q.uniforms=De.uniforms;let ze=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=re.uniform),Eo(E,De),q.needsLights=t0(E),q.lightsStateVersion=Me,q.needsLights&&(ze.ambientLightColor.value=z.state.ambient,ze.lightProbe.value=z.state.probe,ze.directionalLights.value=z.state.directional,ze.directionalLightShadows.value=z.state.directionalShadow,ze.spotLights.value=z.state.spot,ze.spotLightShadows.value=z.state.spotShadow,ze.rectAreaLights.value=z.state.rectArea,ze.ltc_1.value=z.state.rectAreaLTC1,ze.ltc_2.value=z.state.rectAreaLTC2,ze.pointLights.value=z.state.point,ze.pointLightShadows.value=z.state.pointShadow,ze.hemisphereLights.value=z.state.hemi,ze.directionalShadowMap.value=z.state.directionalShadowMap,ze.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ze.spotShadowMap.value=z.state.spotShadowMap,ze.spotLightMatrix.value=z.state.spotLightMatrix,ze.spotLightMap.value=z.state.spotLightMap,ze.pointShadowMap.value=z.state.pointShadowMap,ze.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=qe,q.uniformsList=null,qe}function hi(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=lo.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Eo(E,k){let X=se.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ao(E,k,X,q,z){k.isScene!==!0&&(k=Ee),ge.resetTextureUnits();let le=k.fog,Me=q.isMeshStandardMaterial?k.environment:null,De=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:js,Ce=(q.isMeshStandardMaterial?de:Ie).get(q.envMap||Me),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,St=!!X.morphAttributes.color,Ft=ss;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=w.toneMapping);let Ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=Ct!==void 0?Ct.length:0,Ge=se.get(q),Lt=f.state.lights;if(Ke===!0&&(Z===!0||E!==v)){let An=E===v&&q.id===M;re.setState(q,E,An)}let mt=!1;q.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Lt.state.version||Ge.outputColorSpace!==De||z.isBatchedMesh&&Ge.batching===!1||!z.isBatchedMesh&&Ge.batching===!0||z.isBatchedMesh&&Ge.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ge.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ge.instancing===!1||!z.isInstancedMesh&&Ge.instancing===!0||z.isSkinnedMesh&&Ge.skinning===!1||!z.isSkinnedMesh&&Ge.skinning===!0||z.isInstancedMesh&&Ge.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ge.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ge.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ge.instancingMorph===!1&&z.morphTexture!==null||Ge.envMap!==Ce||q.fog===!0&&Ge.fog!==le||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==re.numPlanes||Ge.numIntersection!==re.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==qe||Ge.morphTargets!==ze||Ge.morphNormals!==at||Ge.morphColors!==St||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==Et)&&(mt=!0):(mt=!0,Ge.__version=q.version);let zn=Ge.currentProgram;mt===!0&&(zn=_n(q,k,z));let Sr=!1,Vn=!1,Ro=!1,Ut=zn.getUniforms(),ei=Ge.uniforms;if(he.useProgram(zn.program)&&(Sr=!0,Vn=!0,Ro=!0),q.id!==M&&(M=q.id,Vn=!0),Sr||v!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ut.setValue(I,"projectionMatrix",E.projectionMatrix),Ut.setValue(I,"viewMatrix",E.matrixWorldInverse);let Un=Ut.map.cameraPosition;Un!==void 0&&Un.setValue(I,be.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&Ut.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ut.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Vn=!0,Ro=!0)}if(z.isSkinnedMesh){Ut.setOptional(I,z,"bindMatrix"),Ut.setOptional(I,z,"bindMatrixInverse");let An=z.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ut.setValue(I,"boneTexture",An.boneTexture,ge))}z.isBatchedMesh&&(Ut.setOptional(I,z,"batchingTexture"),Ut.setValue(I,"batchingTexture",z._matricesTexture,ge),Ut.setOptional(I,z,"batchingIdTexture"),Ut.setValue(I,"batchingIdTexture",z._indirectTexture,ge),Ut.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&Ut.setValue(I,"batchingColorTexture",z._colorsTexture,ge));let ti=X.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&Q.update(z,X,zn),(Vn||Ge.receiveShadow!==z.receiveShadow)&&(Ge.receiveShadow=z.receiveShadow,Ut.setValue(I,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ei.envMap.value=Ce,ei.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(ei.envMapIntensity.value=k.environmentIntensity),Vn&&(Ut.setValue(I,"toneMappingExposure",w.toneMappingExposure),Ge.needsLights&&Co(ei,Ro),le&&q.fog===!0&&Y.refreshFogUniforms(ei,le),Y.refreshMaterialUniforms(ei,q,O,K,f.state.transmissionRenderTarget[E.id]),lo.upload(I,hi(Ge),ei,ge)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(lo.upload(I,hi(Ge),ei,ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ut.setValue(I,"center",z.center),Ut.setValue(I,"modelViewMatrix",z.modelViewMatrix),Ut.setValue(I,"normalMatrix",z.normalMatrix),Ut.setValue(I,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let An=q.uniformsGroups;for(let Un=0,hh=An.length;Un<hh;Un++){let Ws=An[Un];Ze.update(Ws,zn),Ze.bind(Ws,zn)}}return zn}function Co(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function t0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,k,X){let q=se.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=k,se.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let X=se.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let n0=I.createFramebuffer();this.setRenderTarget=function(E,k=0,X=0){C=E,_=k,b=X;let q=!0,z=null,le=!1,Me=!1;if(E){let Ce=se.get(E);if(Ce.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Ce.__webglFramebuffer===void 0)ge.setupRenderTarget(E);else if(Ce.__hasExternalTextures)ge.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ze=E.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&se.has(ze)&&(E.width!==ze.image.width||E.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);let qe=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?z=qe[k][X]:z=qe[k],le=!0):E.samples>0&&ge.useMultisampledRTT(E)===!1?z=se.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[X]:z=qe,P.copy(E.viewport),L.copy(E.scissor),G=E.scissorTest}else P.copy(ye).multiplyScalar(O).floor(),L.copy(Oe).multiplyScalar(O).floor(),G=je;if(X!==0&&(z=n0),he.bindFramebuffer(I.FRAMEBUFFER,z)&&q&&he.drawBuffers(E,z),he.viewport(P),he.scissor(L),he.setScissorTest(G),le){let Ce=se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,X)}else if(Me){let Ce=k;for(let He=0;He<E.textures.length;He++){let qe=se.get(E.textures[He]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+He,qe.__webglTexture,X,Ce)}}else if(E!==null&&X!==0){let Ce=se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ce.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(E,k,X,q,z,le,Me,De=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){he.bindFramebuffer(I.FRAMEBUFFER,Ce);try{let He=E.textures[De],qe=He.format,ze=He.type;if(!me.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&X>=0&&X<=E.height-z&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(k,X,q,z,Pe.convert(qe),Pe.convert(ze),le))}finally{let He=C!==null?se.get(C).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,q,z,le,Me,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce)if(k>=0&&k<=E.width-q&&X>=0&&X<=E.height-z){he.bindFramebuffer(I.FRAMEBUFFER,Ce);let He=E.textures[De],qe=He.format,ze=He.type;if(!me.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.bufferData(I.PIXEL_PACK_BUFFER,le.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(k,X,q,z,Pe.convert(qe),Pe.convert(ze),0);let St=C!==null?se.get(C).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,St);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kd(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,le),I.deleteBuffer(at),I.deleteSync(Ft),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,X=0){let q=Math.pow(2,-X),z=Math.floor(E.image.width*q),le=Math.floor(E.image.height*q),Me=k!==null?k.x:0,De=k!==null?k.y:0;ge.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Me,De,z,le),he.unbindTexture()};let i0=I.createFramebuffer(),s0=I.createFramebuffer();this.copyTextureToTexture=function(E,k,X=null,q=null,z=0,le=null){le===null&&(z!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=z,z=0):le=0);let Me,De,Ce,He,qe,ze,at,St,Ft,Ct=E.isCompressedTexture?E.mipmaps[le]:E.image;if(X!==null)Me=X.max.x-X.min.x,De=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,qe=X.min.y,ze=X.isBox3?X.min.z:0;else{let ti=Math.pow(2,-z);Me=Math.floor(Ct.width*ti),De=Math.floor(Ct.height*ti),E.isDataArrayTexture?Ce=Ct.depth:E.isData3DTexture?Ce=Math.floor(Ct.depth*ti):Ce=1,He=0,qe=0,ze=0}q!==null?(at=q.x,St=q.y,Ft=q.z):(at=0,St=0,Ft=0);let Et=Pe.convert(k.format),Ge=Pe.convert(k.type),Lt;k.isData3DTexture?(ge.setTexture3D(k,0),Lt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ge.setTexture2DArray(k,0),Lt=I.TEXTURE_2D_ARRAY):(ge.setTexture2D(k,0),Lt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let mt=I.getParameter(I.UNPACK_ROW_LENGTH),zn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Sr=I.getParameter(I.UNPACK_SKIP_PIXELS),Vn=I.getParameter(I.UNPACK_SKIP_ROWS),Ro=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);let Ut=E.isDataArrayTexture||E.isData3DTexture,ei=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let ti=se.get(E),An=se.get(k),Un=se.get(ti.__renderTarget),hh=se.get(An.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,hh.__webglFramebuffer);for(let Ws=0;Ws<Ce;Ws++)Ut&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(E).__webglTexture,z,ze+Ws),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(k).__webglTexture,le,Ft+Ws)),I.blitFramebuffer(He,qe,Me,De,at,St,Me,De,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||se.has(E)){let ti=se.get(E),An=se.get(k);he.bindFramebuffer(I.READ_FRAMEBUFFER,i0),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,s0);for(let Un=0;Un<Ce;Un++)Ut?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ti.__webglTexture,z,ze+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ti.__webglTexture,z),ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,An.__webglTexture,le,Ft+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,An.__webglTexture,le),z!==0?I.blitFramebuffer(He,qe,Me,De,at,St,Me,De,I.COLOR_BUFFER_BIT,I.NEAREST):ei?I.copyTexSubImage3D(Lt,le,at,St,Ft+Un,He,qe,Me,De):I.copyTexSubImage2D(Lt,le,at,St,He,qe,Me,De);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ei?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Lt,le,at,St,Ft,Me,De,Ce,Et,Ge,Ct.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Lt,le,at,St,Ft,Me,De,Ce,Et,Ct.data):I.texSubImage3D(Lt,le,at,St,Ft,Me,De,Ce,Et,Ge,Ct):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,le,at,St,Me,De,Et,Ge,Ct.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,le,at,St,Ct.width,Ct.height,Et,Ct.data):I.texSubImage2D(I.TEXTURE_2D,le,at,St,Me,De,Et,Ge,Ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Sr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ro),le===0&&k.generateMipmaps&&I.generateMipmap(Lt),he.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ge.setTextureCube(E,0):E.isData3DTexture?ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ge.setTexture2DArray(E,0):ge.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){_=0,b=0,C=null,he.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Py=[[98,82,70,109],[289,81,73,110],[481,66,75,122],[675,78,73,111],[101,264,72,118],[288,264,72,113],[480,269,73,113],[673,264,72,115],[98,460,70,113],[289,459,72,112],[481,459,69,111],[676,463,69,109],[99,654,72,106],[293,655,66,101],[479,655,68,106],[676,655,68,105]],_a=new jt,uo=new Map,ya=new jt;ya.colorSpace=Nt;function yp(n){ya.image=n,ya.needsUpdate=!0}function Dy(n,e,t){let i=e+":front";uo.has(i)||uo.set(i,new Pt({map:ya,color:e,bumpMap:ya,bumpScale:.018,roughness:.77})),n.material=uo.get(i),n.userData.quilt=!0;let s=n.geometry.clone(),r=s.attributes.uv,o=t===2?2:t%4;for(let a=0;a<r.count;a++){let l=(r.getX(a)-.5)*Math.PI*2,c=Math.abs(l)<Math.PI*.5?.5+.483*Math.sin(l):.982-.24*Math.abs(Math.sin(l));r.setXY(a,(o%2+c)*.5,(1-Math.floor(o/2)+.025+.95*r.getY(a))*.5)}n.geometry=s}_a.colorSpace=Nt;function vp(n){_a.image=n,_a.needsUpdate=!0}function _p(n,e){uo.has(e)||uo.set(e,new Pt({map:_a,color:e,roughness:.84,bumpMap:_a,bumpScale:.021})),n.material=uo.get(e),n.userData.quilt=!0}var va=new jt;va.colorSpace=Nt;function Mp(n){va.image=n,va.needsUpdate=!0}var Ly=new Bt(1,10,8),Tu=new Map,Eu=new Map;function oi(n,e=0,t=0,i=0){let s=new $e;return s.position.set(e,t,i),n.add(s),s}function it(n,e,t,i,s,r,o,a,l=Ly){Tu.has(e)||Tu.set(e,new Pt({color:e,roughness:.92}));let c=new rt(l,Tu.get(e));return c.position.set(t,i,s),c.scale.set(r,o,a),n.add(c),c}function bp(n,e=-1){let t=e<0?JSON.stringify(n):e;if(Eu.has(t))return Eu.get(t);let i=[],s=[],r=[],o=e<0?24:40;n.forEach(([l,c,h,u=0],m)=>{for(let p=0;p<=o;p++){let x=(p/o-.5)*(e<0?Math.PI*2:3.32),g=Math.sin(x),d=Math.cos(x),f=g*c,S=h*d+u;if(e>=0){let[T,w,R,_]=Py[e],b=(C,M,v,P)=>Math.exp(-(((Math.abs(f)-C)/v)**2+((l-M)/P)**2));S+=.029*b(0,-.044,.016,.017)+.014*b(0,-.021,.012,.042)-.007*b(.04,0,.022,.013)+.007*b(.043,-.034,.032,.02)+.009*b(0,-.083,.046,.026),s.push((T+R*g*Math.min(1,c/.078))/768,1-(w-Math.min(w%192-2,l*_/.131))/768)}else s.push(p/o,(l+.164)/.733);if(i.push(f,l,S),m&&p){let T=m*(o+1)+p;r.push(T-o-2,T-o-1,T,T-o-2,T,T-1)}}});let a=new Yt;return a.setAttribute("position",new At(i,3)),a.setAttribute("uv",new At(s,2)),a.setIndex(r),a.computeVertexNormals(),Eu.set(t,a),a}var Uy=[[-.13,.019,.021,.039],[-.119,.049,.051,.021],[-.1,.07,.072,.01],[-.078,.081,.087],[-.066,.085,.09],[-.054,.088,.092],[-.044,.091,.093],[-.035,.093,.094],[-.02,.094,.092],[-.009,.094,.09],[0,.094,.09],[.01,.094,.092],[.022,.095,.096],[.048,.094,.092],[.071,.089,.086],[.087,.076,.075],[.106,.05,.05]],Ny=new Pt({map:va,roughness:1,emissiveMap:va,emissive:6710886});const storyOrb=new Bt(1,24,16);
function Fy(n,e,t,i){
let s=["#ffcb99","#d88a61","#ffc294","#ffbd91","#bc7452","#9b5743","#e5a06d","#d88e63","#cc8966","#97503a","#f5b583","#de976c","#f5b080","#ffbc91","#efac73","#bd754d"][e],
r=["#94562b","#562815","#fff7e5","#bfa990","#442b1e","#211616","#281917","#35251d","#3e251a","#211815","#95471b","#291a15","#92673e","#9b632e","#392219","#261910"][e];
const puff=(color,x,y,z,w,h,d,rot=0)=>{let obj=it(n,color,x,y,z,w,h,d,w>.07?storyOrb:Ly);obj.rotation.z=rot;obj.userData.toon=true;return obj};
const cream="#fff8eb", cocoa="#301921",hat=i?"#df2037":t;
n.scale.multiplyScalar(i?1.31:1.23);n.position.y+=.042;
n.userData.eyes=[];
puff(s,0,-.01,.012,.137,.128,.127);
puff(r,0,.007,-.04,.142,.14,.121);
for(let sign of [-1,1]){
 puff(s,sign*.134,-.026,0,.023,.032,.02);
 puff(r,sign*.117,.013,.04,.022,.052,.032,sign*.24);
 if(!i&&[0,1,3,5,6,8,11,13,15].includes(e))puff(r,sign*.117,-.078,-.055,.044,.122,.057,sign*.15);
 let eye=oi(n,sign*.052,-.014,.128);
 n.userData.eyes.push(eye);
 it(eye,"#231625",0,0,0,.016,.022,.011).userData.toon=true;
 it(eye,"#fffafa",-.004,.008,.01,.0056,.006,.003).userData.toon=true;
 puff(i?cream:r,sign*.053,.024,.124,.023,i?.009:.005,.006,-sign*.18);
 let cheek=puff(i?"#ff776b":"#f58076",sign*.077,-.046,.111,.023,.012,.006);
 cheek.rotation.y=sign*.65;
}
puff(i?"#f05d49":"#e67858",0,-.041,.14,i?.033:.012,i?.024:.009,i?.026:.009);
if(i){
 puff(cream,0,-.14,.085,.14,.127,.08);
 for(let j=-3;j<=3;j++)puff(cream,j*.036,-.196+.011*j*j,.118-.003*j*j,.047,.075,.044);
 puff("#651d28",0,-.098,.168,.034,.03,.009);
 puff("#ff8875",0,-.112,.177,.019,.01,.004);
 for(let q of [-1,1])puff("#fffdf4",q*.046,-.069,.163,.058,.026,.027,q*.29);
}else{
 for(let j=-3;j<=3;j++)puff(cocoa,j*.0068,-.073+.0011*j*j,.123+.00026*j*j,.0055,.0046,.005);
 for(let j=-1;j<=1;j++)puff(r,j*.043,.049+Math.abs(j)*.01,.105,.033,.026,.018,.41);
}
puff(hat,0,.101,-.008,.151,.102,.15);
puff(i?cream:hat,0,.066,0,.164,.033,.156);
if(i){
 puff(hat,.083,.168,-.025,.116,.063,.078,-.51);
 puff(cream,.18,.103,.001,.053,.054,.053);
 for(let j=-6;j<=6;j++)puff(cream,.139*Math.sin(j*.25),.065,.135*Math.cos(j*.25),.027,.033,.027);
}else puff(e%2?cream:hat,.036,.204,-.025,.044,.044,.044);
}

var Sp={1:0,2:4,3:7,10:5,11:9,13:6,14:10,16:3,19:11,20:0,21:8,22:6,25:5,27:1,28:2,30:7,35:4,37:11,52:10},wp="#f7e5c7",Lc="#232b3a";function fo(n,e,t,i,s=!1){let r=e>=12,o=oi(n),a=oi(o,0,.91),l=oi(a),c=oi(l,0,.76,.027),h=e===2,u=h?wp:i;o.scale.setScalar(r?.685+e%3*.041:.96+e%4*.022),r&&c.scale.setScalar(1.23);let m=bp([[-.164,.199,.139],[-.146,.237,.166],[.02,.222,.157],[.16,.204,.146],[.34,.233,.166],[.485,.24,.142],[.531,.182,.119],[.569,.082,.077]]);Dy(it(l,t,0,0,0,h?1.17:1,1,h?1.25:1,m),t,e),it(l,u,0,.537,0,.171,.084,.153),it(l,u,-.087,.446,.126,.044,.128,.026).rotation.z=-.29,it(l,u,.006,.552,.045,.165,.059,.124).rotation.z=-.13,it(l,u,0,.585,0,.115,.059,.12),Fy(c,e,h?t:e%2?u:t,h);let p=[];for(let g of[-1,1]){let d=oi(a,g*.109,0,0),f=oi(d,0,-.409,0),S=oi(f,0,-.409,0);it(d,Lc,0,-.194,.003,.098,.271,.112),it(f,Lc,0,-.167,0,.086,.262,.093),it(S,"#49342d",0,.051,0,.091,.136,.103),it(S,"#432e25",0,-.021,.049,.085,.067,.158),it(S,"#211e20",0,-.066,.047,.088,.038,.162),it(S,"#614736",0,.121,0,.097,.034,.106);let T=oi(l,g*.229,.451),w=oi(T,0,-.307);if(_p(it(T,t,0,-.123,0,.094,.235,.107),t),_p(it(w,t,0,-.108,0,.085,.197,.09),t),it(w,u,0,-.227,0,.078,.043,.078),it(w,s?u:Lc,0,-.301,.012,.055,.081,.041),s)for(let R=0;R<4;R++){let _=it(w,u,(R-1.5)*.022,-.367+.004*Math.abs(R-1),.025,.014,.043-.003*Math.abs(R-1),.017);_.rotation.x=-.23}it(w,s?u:Lc,-g*.045,-.29,.046,.028,.054,.027),p.push({s:g,arm:T,elbow:w,thigh:d,knee:f,ankle:S})}let x=[];return o.traverse(g=>{(!g.userData.toon&&(g.userData.detail||g.scale.x<.029))&&x.push(g)}),{root:o,hips:a,body:l,head:c,limbs:p,details:x}}function Tp(n,e,t){let i=3.16+.52*Math.cos(t),s=(e+t)%i;for(let r of n.head.userData.eyes)r.scale.y=s<.148?Math.max(.075,1-Math.sin(s/.148*Math.PI)):1}function Ep(n,e,t){let i=fo(n,Sp[e],t,e%3?"#e7d5b8":"#68313a",!0);return i.root.position.set(-.398,0,-1.51),i.root.scale.setScalar(e===28?1.079:1.02),i.body.rotation.y=.14,(s,r,o,a)=>{Tp(i,s,e),i.head.rotation.set(.04+.24*a+.017*Math.sin(s*2+e)+.014*Math.sin(s*4.8),Math.atan2(r+.4,o+1.51)-.14+.29*a,.035*Math.cos(s*1.7)),i.body.rotation.x=.018+.084*a+.009*Math.cos(s*2.3);for(let{arm:l,elbow:c,s:h}of i.limbs)l.rotation.set(-.19-(h>0?.89*a:0),0,.15*h),c.rotation.set(-1.29+.57*a,0,-h*.31)}}var Au=[["#b22d39","#fff0d6"],["#204664","#de9b46"],["#c98027","#522536"],["#285554","#f8d578"],["#723656","#cfd4db"],["#3a547b","#bc3b36"],["#98394a","#edbd92"],["#337882","#f7e4c4"]],{sin:Fn,cos:cr,atan2:ho,hypot:Uc,PI:xa}=Math;function Ap(n,{bfs:e,nearest:t,X:i,Z:s,texture:r}){let o=[],a=[],l=[],c=new Rn({map:r,color:1581108,transparent:!0,depthWrite:!1,opacity:.85});function h(p,x,g,d,f){let S=fo(n,p,...Au[x]),T=t(g,d);return S.root.position.set(i(T),0,s(T)),S.root.rotation.y=f,S.shadow=new rt(new bn(1.36,.85),c),S.shadow.userData.shadow=!0,S.shadow.rotation.x=-xa/2,n.add(S.shadow),crowd.push(S.root.position),S.shift=o.length*1.715,S.home=f,o.push(S),S}let u=[[-6,0,7,-1,4,1],[-7,1.5,6,2,0,0],[2,5,-1.5,14,6,2],[-12,-6,-2,-4,7,3],[15,-3,25,-1,11,4],[12,12,21,21,9,6],[-20,-20,-5,-19,1,5],[-47,-5,-32,9,8,2],[-76,3,-65,-5,4,0],[32,-10,45,-1,5,1],[9,-23,21,-12,10,7],[-45,-40,-33,-15,7,0],[51,-36,31,-16,0,4],[-16,7,-34,4,5,3]];for(let[p,x,g,d,f,S]of u){let T=t(p,x),w=t(g,d),R=e(w),_=[];for(let C=T;C!==-1;C=R[C])_.push(C);let b=h(f,S,p,x,ho(i(_[1])-i(T),s(_[1])-s(T)));Object.assign(b,{path:_,index:1,dir:1,phase:0,rest:0,speed:.89+.08*(f%5),stride:0}),a.push(b)}for(let[p,x,g,d,f]of[[5,-3,-.54,1,3],[4,-4,.28,9,2],[6,-4,-1,5,0],[-7,-4,.93,11,4],[-6,-3,-1.8,10,1],[20,4,.7,6,6],[21,4,-1.2,4,3],[16,-25,-.6,7,1]]){let S=h(d,f,p,x,g);S.cheer=!0}for(let[p,x,g,d,f]of[[-2,.5,1,.5,12],[11,-25,14,-26,14]]){let S=h(f,2,p,x,0),T=h(f+1,4,g,d,0),w=it(n,"#ffffff",0,0,0,.084,.084,.084);l.push({a:S,b:T,ball:w})}function m(p,x,g,d,f){let{root:S,path:T,index:w,dir:R}=p,_=S.position,b=i(T[w])-_.x,C=s(T[w])-_.z,M=Uc(b,C),v=T[w+R]??T[w],P=ho(b+.53*(i(v)-i(T[w])),C+.53*(s(v)-s(T[w])))-S.rotation.y,L=ho(Fn(P),cr(P));S.rotation.y+=L*Math.min(1,x*7);let G=(O,J,ce)=>Uc(O-_.x,J-_.z)<ce&&(O-_.x)*b+(J-_.z)*C>0,N=p.rest>0||Math.abs(L)>1.3||G(d,f,1.02)||o.some(O=>O!==p&&G(O.root.position.x,O.root.position.z,.77));p.rest-=x;let V=N?0:Math.min(M,x*p.speed);if(V>0&&(_.x+=b*V/M,_.z+=C*V/M,p.phase+=V*xa/(.62*S.scale.x),M<=V+1e-4&&((w===T.length-1||w===0)&&(p.dir=-R,p.rest=1.2+Fn(p.shift)*.55),p.index+=p.dir)),p.stride+=((V?1:0)-p.stride)*Math.min(1,x*8),!S.visible)return;let B=p.stride,K=p.phase;p.hips.position.y=.906-B*(.032-.027*cr(K*2)),p.hips.position.x=.027*B*cr(K),p.hips.rotation.y=-.055*B*Fn(K),p.body.rotation.y=.15*B*Fn(K),p.body.rotation.x=.052*B+.008*Fn(g*2.36+p.shift),p.body.rotation.z=-.029*B*cr(K),p.head.rotation.y=.18*Fn(g*.96+p.shift)-p.body.rotation.y;for(let{arm:O,elbow:J,thigh:ce,knee:ye,ankle:Oe,s:je}of p.limbs){let Ne=(K/(2*xa)+(je===1?.75:.25))%1,Ke=Ne<.5,Z=Ke?Ne*2:(Ne-.5)*2,j=Ke?0:Fn(xa*Z)**2,be=(Ke?.31-.62*Z:-.31+.62*Z*Z*(3-2*Z))*B,Be=p.hips.position.y-.101-.119*j*B,Ee=2*Math.acos(Math.min(.9999,Uc(Be,be)/.818));ce.rotation.x=-ho(be,Be)-Ee*.5,ye.rotation.x=Ee,Oe.rotation.x=-ce.rotation.x-Ee+.28*j*B,O.rotation.set(.041+.71*be,0,je*(.113+.027*Fn(K))),J.rotation.x=-.27+.27*be}}return(p,x,g,d,f)=>{for(let S of o){let{root:T,body:w,head:R,shadow:_,shift:b}=S,C=T.position,M=Uc(g-C.x,d-C.z);T.visible=_.visible=!f&&M<26,_.position.set(C.x,.012,C.z);for(let L of S.details)L.visible=M<6;if(Tp(S,x,S.shift),!T.visible||!S.cheer)continue;let v=x*(2.36+.38*cr(b))+b,P=Math.max(0,Fn(x*.66+b))**4;w.rotation.z=.023*Fn(v),w.position.y=.006*cr(v*2),w.rotation.y=.116*Fn(v*.45),R.rotation.y=M<3?Math.max(-.92,Math.min(.92,ho(g-C.x,d-C.z)-S.home)):.32*Fn(x+b);for(let{s:L,arm:G,elbow:N}of S.limbs)G.rotation.set(-.22-P*.82,0,L*(.17+P*(L>0?1.21:.28))),N.rotation.set(-1.16,0,L*(-.54+.32*Fn(v*2)+P*1.1))}for(let S of a)m(S,p,x,g,d);for(let{a:S,b:T,ball:w}of l){let R=(x+S.shift)%5.6,_=R%2.8,b=(_-1.04)/.92,[C,M]=R<2.8?[S,T]:[T,S],v=C.root.position,P=M.root.position;w.visible=(C.root.visible||M.root.visible)&&b>=0&&b<=1,w.position.lerpVectors(v,P,.1+.8*b),w.position.y=1.1+3.6*b*(1-b)-.22*b;for(let L of[C,M]){let G=L===C,N=G?1:-1;L.root.rotation.y=ho((P.x-v.x)*N,(P.z-v.z)*N);let V=G?Math.max(0,1-Math.abs(_-.43)*2.4):Math.max(0,1-Math.abs(_-2.03)*2.8)*.53;V=V*V*(3-2*V),L.body.rotation.x=.77*V,L.hips.position.y=.101+.818*cr(.9*V),L.head.rotation.x=-.38*V-(w.visible?.26*Fn(b*xa):0);for(let{s:B,thigh:K,knee:O,ankle:J,arm:ce,elbow:ye}of L.limbs){K.rotation.x=J.rotation.x=-.9*V,O.rotation.x=1.8*V;let Oe=G&&B===1?Math.max(0,1-Math.abs(_-1.04)*2.65):0;ce.rotation.set(-.42-1.61*Oe-(G?0:.64*Math.max(0,1-Math.abs(_-1.93)*2)),0,B*(.15+.39*Oe)),ye.rotation.x=-.35-.38*Oe}}}n.userData.people=Math.floor(x*15)}}function Cp(n,e,t,i,s){let r=[];for(let o of[3,10,13,14,19,21,22,25,30,52]){let a=e.find(f=>f.id===o),l=i[o][3],c=oi(n,a.x,a.id===3?.02:0,a.z+3.6),h=oi(c),u=o===3,m=o===10,p=o===22;t(h,l,i[o][4].length,[0,0,1,1,0]),h.remove(h.children[0]);let x=fo(c,Sp[o],...Au[o%8]),g=[13,14,19,22,30].includes(o)?fo(c,o===22?13:7,...Au[(o+1)%8]):null;if(g&&(g.root.position.set(1.07,0,.14),g.root.rotation.y=-1.44),x.root.position.set(-.34,0,-.48),x.root.rotation.y=.52,u||o===52)h.scale.setScalar(2),x.root.position.set(-.14,.29,0),x.root.rotation.y=1.57,u&&(c.position.set(-32,0,14),c.rotation.y=-Math.PI/2);else if(m||p)h.scale.setScalar(m?.63:1.35),h.position.x=.32,p&&(h.remove(...h.children.filter(f=>f.geometry?.type==="BoxGeometry")),h.position.x=-.24,x.root.position.x=-1);else{let f=new Ot;it(c,"#854628",0,.903,0,1.7,.103,.69,f);for(let S of[-1,1])it(c,"#633828",S*.66,.438,0,.099,.877,.52,f);h.scale.setScalar(o===13?.48:.84),h.position.set(.045,.957,0)}let d=oi(c);if(o===25&&(d.userData.baked=s[25]?.[0],t(d,"bake",4,s[25]||[0]),d.remove(d.children[0]),d.scale.setScalar(.39),d.position.set(.555,.962,.049)),(o===13||o===30)&&(g.limbs[0].elbow.add(d),d.position.set(0,-.33,.06),o===13?(it(d,"#9c2635",0,0,0,.083,.133,.085,new Mn(1,1,1,12)),it(d,"#ffedce",0,.07,0,.081,.017,.079)):(it(d,"#f1bc6e",0,0,0,.11,.015,.117),it(d,"#cb3820",0,.016,0,.056,.006,.065))),o===21)for(let f of[-1,1])it(d,"#ddb777",f*.115,1.39,0,.011,.25,.011).rotation.z=-f*.65;vendors.push({group:c,spots:g?[x.root.position,g.root.position]:[x.root.position]}),r.push({id:o,g:c,model:h,vendor:x,guest:g,prop:d})}return(o,a,l,c)=>{for(let{id:h,g:u,model:m,vendor:p,guest:x,prop:g}of r){if(h===3&&(u.position.z=Math.abs(a-u.position.x)<1.05&&Math.abs(l-(22+9*Math.sin(o*.42)))<1.1?u.position.z:22+9*Math.sin(o*.42),u.rotation.y=-Math.PI/2*Math.tanh(10*Math.cos(o*.42))),u.visible=!c&&Math.hypot(a-u.position.x,l-u.position.z)<18,!u.visible)continue;let d=Math.sin(o*2.1+h);h===25&&(g.visible=!!s[25],g.visible&&g.userData.baked!==s[25][0]&&(g.clear(),t(g,"bake",4,s[25]),g.remove(g.children[0]),g.userData.baked=s[25][0]),m.rotation.y=d*.42),h===21&&(g.rotation.z=.084*d,m.scale.y=.67+.14*d),h===22&&(m.rotation.y=d*.55),h===10&&(m.position.y=Math.max(0,d)**4*.21);for(let f of[p,x]){if(!f)continue;let S=Math.hypot(a-u.position.x,l-u.position.z)<3.2,T=Math.atan2(a-u.position.x,l-u.position.z)-f.root.rotation.y-u.rotation.y;f.head.rotation.y=S?Math.max(-.95,Math.min(.95,Math.atan2(Math.sin(T),Math.cos(T)))):d*.28,f.body.rotation.x=(h===10?.43:.09)+d*.045;for(let{s:w,arm:R,elbow:_,thigh:b,knee:C}of f.limbs){let M=h===3||h===52;if(b.rotation.x=M?-1.21:0,C.rotation.x=M?1.18:0,R.rotation.x=M?-1.03:-.53+.22*w*d,R.rotation.z=w*(S&&w===1?.81+.24*Math.sin(o*6):.15),_.rotation.x=M?-.4:-1.12+.25*d,f===x&&(h===13||h===30)&&w===-1){let v=Math.max(0,d);R.rotation.x=-.62-.47*v,_.rotation.x=-1.02-1.03*v,g.rotation.x=-R.rotation.x-_.rotation.x+.23*v}}}}}}var Oy=new Ot,By=new Bt(1,16,12),Zn=new Xn(1,1,16),ky=new Mn(1,1,1,24),Cu=new Map,ct="#fff0cb",lt="#ba2839",tn="#ffb740",un="#146158",an="#281824",kt="#81452b",In="#fffafb",Is="#3a78a0";function wn(n,e,t,i,s,r,o,a,l,c=0){Cu.has(t)||Cu.set(t,t[0]=="!"?new Rn({color:t.slice(1)}):new Pt({color:t,roughness:.79}));let h=new rt(e,Cu.get(t));return h.position.set(i,s,r),h.scale.set(o,a,l),h.rotation.z=c,n.add(h),h}function Rp(n,e=0,t=0,i=0){let s=new $e;return n.add(s),s.position.set(e,t,i),s}var ne=(n,...e)=>wn(n,Oy,...e),Re=(n,e,t,i,s,r,o=r,a=r,l=0)=>wn(n,By,e,t,i,s,r,o,a,l),Jt=(n,e,t,i,s,r,o)=>wn(n,ky,e,t,i,s,r,o,r);function Ps(n,e,t,i,s,r){ne(n,s,e,t+r*.5,i,r,r,r),ne(n,ct,e,t+r*.5,i,r*.16,r*1.03,r*1.03),ne(n,tn,e,t+r*.5,i,r*1.02,r*.13,r*1.04)}function po(n,e,t,i,s,r){for(let o=0;o<3;o++){let a=s*(.37-.08*o);if(wn(n,Zn,un,e,t+s*(.3+o*.23),i,a,.51*s,a),r>o)for(let l=0;l<8;l++){let c=l*Math.PI/4;Re(n,l%2?lt:"!#ffda68",e+Math.cos(c)*a*.81,t+s*(.1+o*.23),i+Math.sin(c)*a*.81,s*.044)}}if(r>=4)for(let o=0;o<4;o++)ne(n,"!#ffec90",e,t+s*1.04,i,s*.035,s*.22,s*.035,o*.785)}function Ip(n,e){let[t,i,s,r]=e,o=n.id,a=new yi,l=r==="cream"?"#167c82":o===27||o===28?lt:[un,Is,lt,"#8e4868"][o%4],c=["sky","snow"].includes(r);a.background=new Ye("#39212a"),a.userData.indoor=!0;let h=new ts(16774889,14261379,2),u=new ns(16772570,1.42);u.position.set(3,6,5),a.add(h,u);let m=new er(16763259,5,7);m.position.set(0,2.86,.65),a.add(m);let p=c?"#6f9bb7":"#733a24",x=c?"#ceeafb":"#462626";for(let _=0;_<18;_++){let b=-3.8+_*.444;ne(a,c?"#cbe0ee":_%2?"#c58250":"#bc7844",0,-.06,b,8.05,.113,.441)}for(let _=0;_<16;_++){let b=.125+_*.25;ne(a,p,0,b,-3.93,8,.247,.15);for(let C of[-1,1])ne(a,p,C*3.96,b,0,.18,.246,8),ne(a,p,C*2.39,b,3.88,3.23,.247,.2);_>=10&&ne(a,p,0,b,3.88,1.6,.25,.2)}ne(a,x,0,4,0,8,.14,8);for(let _=-3;_<=3;_+=2)ne(a,kt,0,3.64,_,8,.33,.3);for(let _=0;_<3;_++){let b=(_-1)*2.53;ne(a,x,b,3.43,-.9,.042,.75,.042),wn(a,Zn,l,b,3.04,-.9,.39,.39,.39),Re(a,"!#ffda90",b,2.89,-.9,.166)}for(let _=-16;_<=16;_++){let b=3.17+.13*Math.cos(_*.56);Re(a,un,_*.228,b,-3.44,.17),Re(a,_%3?"!#ffe397":lt,_*.228,b-.062,-3.29,.058)}for(let _ of[-1,1]){let b=_*2.47;ne(a,x,b,1.68,-3.51,1.94,2.67,.44);for(let C=-1;C<3;C++){let M=1.32+C*.55;ne(a,ct,b,M-.27,-3.18,1.92,.062,.65);for(let v=-2;v<=2;v++){let P=[l,tn,un,lt,Is][(v+o+2+C+5)%5];if(r==="post"){ne(a,"#331e1a",b+v*.358,M,-3.257,.324,.44,.2);for(let L=0;L<(v+C+4)%4+1;L++)ne(a,ct,b+v*.358,M-.19+L*.05,-3.099,.293,.042,.28)}else["cream","mug","bake","pizza","fish"].includes(r)?(Jt(a,P,b+v*.34,M-.085,-3.06,.125,.3),Jt(a,tn,b+v*.34,M+.085,-3.06,.135,.045)):Ps(a,b+v*.346,M-.23,-3.08,P,.296)}}for(let C=0;C<2;C++){let M=C*3-1;ne(a,x,_*3.8,1.93,M,.18,2.32,2.21);for(let v of[-1,1])for(let P of[-1,1])ne(a,"!#51789a",_*3.69,1.92+v*.516,M+P*.485,.05,.95,.894);ne(a,ct,_*3.55,.77,M,.48,.13,2.37)}po(a,_*3,0,2.78,2.42,4),Ps(a,_*2.45,0,2.9,lt,.43)}ne(a,l,0,.49,-.92,4.96,.98,1.1),ne(a,ct,0,.991,-.92,5.21,.105,1.28);for(let _=-5;_<=5;_++)ne(a,kt,_*.456,.464,-.36,.049,.86,.051);ne(a,l,0,.012,1.54,3.46,.021,3.34);for(let _ of[-1,1])ne(a,ct,_*1.56,.028,1.54,.055,.012,3.18);for(let _ of[-1,1])ne(a,x,_*.8,1.26,3.82,.13,2.52,.27);let g=Rp(a,-.75,0,3.84);ne(g,l,.75,1.26,0,1.52,2.56,.13);for(let _ of[0,1])ne(g,x,.75,.64+_*1.21,.08,1.27,1.02,.068);for(let _=0;_<24;_++)Re(g,_%5?un:lt,.75+.344*Math.cos(_*.262),1.76+.344*Math.sin(_*.262),.17,.083);Re(g,tn,1.3,1.08,.164,.083),ne(a,x,0,2.68,3.88,2,.25,.24);let d=["dog","bunny","sky","snow","tree"].includes(r),f=["craft","house","motor","sled"].includes(r),S=["bake","pizza","fish","mug","santa","lodge"].includes(r);if(d){ne(a,"!#153966",0,1.92,-2.91,7.9,3.84,.12);for(let _=0;_<52;_++){let b=3.64*Math.sin(_*32.73),C=2.43+.96*Math.cos(_*1.77);Re(a,"!#fff1ca",b,C,-2.819,.012+_%3*.006)}for(let _=0;_<16;_++){let b=(_-7.5)*.473;wn(a,Zn,"#5680a6",b,1.02,-2.78,.68,1.83+Math.sin(_*1.29),.06),wn(a,Zn,"#e1effb",b,1.29,-2.69,.49,1.59+Math.sin(_*1.29),.05)}if(r==="sky")for(let _=0;_<74;_++){let b=_*.102-3.71;ne(a,_%2?"!#6bd5bb":"!#4ac0af",b,2.64+.19*Math.sin(2.86*b),-2.79,.112,.114+.29*Math.abs(Math.sin(b*1.9)),.03,.19)}else for(let _ of[-1,1])po(a,_*1.86,.16,-2.38,2.83,r==="tree"?4:0);if(["dog","bunny"].includes(r)){for(let _=-7;_<=7;_++)ne(a,kt,_*.48,.69,-2.04,.145,1.49,.135);for(let _ of[.65,1.23])ne(a,"#ae7343",0,_,-2.012,7.65,.148,.13);ne(a,In,0,1.325,-1.99,7.69,.065,.13)}}if(S){ne(a,"#3c262a",1.86,1.72,-2.77,2.23,3.45,.42);for(let _=0;_<9;_++)for(let b=-2;b<=2;b++)_<6&&Math.abs(b)<2||ne(a,["#b05336","#853928","#974730"][(_+b+3)%3],1.86+b*.43,.25+.296*_,-2.5,.413,.269,.146);ne(a,kt,1.86,2.21,-2.31,2.48,.137,.38);for(let _=-3;_<=3;_++)wn(a,Zn,_%2?"!#ff8a35":"!#ffd55c",1.86+_*.157,1.23,-2.45,.14,.67+.31*Math.sin(_*2),.13);for(let _ of[-1,1])Jt(a,ct,1.86+_*.79,2.47,-2.27,.062,.344),Re(a,"!#ffda78",1.86+_*.79,2.71,-2.27,.043,.091,.044);if(r==="santa")for(let _ of[-1,1])ne(a,lt,1.86+_*.487,1.91,-2.06,.234,.438,.108),ne(a,In,1.86+_*.487,2.085,-2.047,.259,.115,.12),ne(a,lt,1.96+_*.487,1.716,-2.069,.33,.146,.122)}if(f){ne(a,"#405657",0,2.05,-2.91,7.29,2.58,.2);for(let _=-15;_<=15;_++)for(let b=0;b<6;b++)Re(a,"#263535",_*.23,.97+b*.35,-2.794,.025);for(let _ of[-3,-2,-1,1,2,3]){let b=_*.839;ne(a,"#dc9f5a",b,1.95,-2.62,.082,.781,.081,_*.127),ne(a,"#9fb3bf",b-_*.041,2.297,-2.61,.387,.163,.115,_*.127),Jt(a,_%2?lt:tn,b,1.26,-2.46,.174,.214)}ne(a,kt,0,1.07,-2.51,7,.15,.64)}if(r==="cream"){for(let _=-8;_<=8;_++){let b=_%2?"#e2a4a0":ct;ne(a,b,_*.406,3.014,-2.48,.411,.66,.13),Re(a,b,_*.406,2.683,-2.48,.203,.202,.07)}for(let _=0;_<4;_++){let b=.47+_*.4;wn(a,Zn,"#dc973b",b,2.02,-2.62,.142,.374,.12,Math.PI),Re(a,["#ffb728","#9060b4",ct,"#683822"][_],b,2.204,-2.62,.16)}}if(r==="post"){let _=Re(a,ct,0,2.543,-3.23,.43,.43,.059);for(let b=0;b<12;b++)Re(a,an,.372*Math.sin(b*.524),2.543+.372*Math.cos(b*.524),-3.158,.023);ne(a,an,.11,2.655,-3.142,.024,.33,.038,-.77),ne(a,an,-.082,2.596,-3.14,.033,.22,.038,.994);for(let b of[-1.24,1.24])ne(a,tn,b,1.82,-3.02,.058,1.96,.063),ne(a,lt,b,2.47,-3.024,.41,.326,.082)}if(r==="scarf"||r==="gift")for(let _=-4;_<=4;_++)for(let b=0;b<4;b++){let C=_*.675,M=1.29+b*.423;r==="scarf"?Re(a,[lt,un,ct,tn][(_+b+8)%4],C,M,-2.81,.296,.203,.117):Ps(a,C,M-.17,-2.81,[lt,Is,un][(_+b+9)%3],.375)}let T=Ep(a,o,l);if(r==="post")for(let _=0;_<2;_++){let b=1.58+_*.58;ne(a,_?lt:"#de7125",b,1.42,-1,.505,.77,.56),ne(a,an,b,1.57,-.708,.354,.074,.04),ne(a,ct,b,1.32,-.708,.27,.19,.028)}else if(r==="cream")for(let _=0;_<4;_++){let b=-2+_*.4;Jt(a,Is,b,1.145,-.754,.18,.194),Re(a,["#ffae44","#9265c4",ct,"#7d4231"][_],b,1.24,-.75,.168,.116,.166)}else!d&&!f&&!S&&(Ps(a,-1.75,1.05,-1,lt,.47),po(a,1.89,1.05,-1,.88,4));let w=Rp(a,.24,1.06,-.66),R=(_,b)=>{w.clear(),os(w,r,_,b),a.userData.revision=(a.userData.revision||0)+1};return R(0,[]),{sc:a,door:g,host:T,work:w,rebuild:R,story:e,s:n,n:0,choices:[],approached:!1}}function Ru(n,e){let t=["#ffb728","#9060b4",ct,"#683822"][e[1]||0];e[2]?Jt(n,"#21a2ac",0,.158,0,.211,.314):wn(n,Zn,"#db8e36",0,.217,0,.183,.429,.183,Math.PI);let i=e[2]?.39:.47;Re(n,t,0,i,0,.214);for(let s=0;s<21;s++){let r=s*2*Math.PI/21;Re(n,t,.171*Math.sin(r),i-.063+.008*Math.sin(3*r),.171*Math.cos(r),.056,.041,.056)}if(e[2])Jt(n,ct,0,.307,0,.216,.022),hr(n,0,.16,.216,.075);else for(let s of[-1,1])for(let r=-2;r<=2;r++)ne(n,"#b37133",r*.042,.283,.107,.01,.162,.012,s*.58);if(e[3]!==2)for(let s=0;s<13;s++)Re(n,e[3]?"#532826":lt,.126*Math.cos(s),i+.166,.116*Math.sin(s),.029)}function os(n,e,t,i){let s=i[0]?Is:lt,r=i[1]?tn:ct;if(Jt(n,"#532b26",0,-.012,0,.48,.025),zy(n,e,t,i),e==="cream")if(t<3)for(let o=0;o<4;o++){let a=(o-1.5)*.236;Jt(n,ct,a,.073,0,.111,.14),Re(n,["#ffb728","#9060b4",ct,"#683822"][o],a,.149+(t===2&&i[1]===o?.21:0),0,.108)}else Ru(n,t<4?[...i,2]:i),t>=5&&(n.position.z=-.43);else if(e==="post"||e==="santa"){if(e==="santa"&&t>=4){po(n,0,0,0,.97,4),Ps(n,.27,.01,.16,lt,.18);return}let o=e==="post"&&t<2?3:1;for(let a=0;a<o;a++){let l=(a-(o-1)/2)*.355,c=o===1?.32:.19,h=o===1?.74:.332,u=c+.045+(t===1?.085:0);ne(n,ct,l,u,0,h,c*1.45,.049);for(let m of[-1,1])ne(n,"#ac8665",l+m*h*.25,u+.03,.029,h*.585,.01,.018,m*.55);if(Re(n,o===1||a===1?lt:a===0?Is:tn,l,u,.049,.076,.076,.024),o===1||a===1){Re(n,ct,l,u,.074,.054,.038,.012);for(let m of[-1,1])Re(n,an,l+m*.02,u,.088,.006)}if(t>=3&&ne(n,i[2]?un:Is,l+.263,u+.114,.045,.134,.145,.017),t>=4)for(let m=0;m<24;m++)Re(n,an,l+.197+.09*Math.sin(m*.262),u+.079+.09*Math.cos(m*.262),.062,.01)}}else if(e==="tree")po(n,0,0,0,1.02,t);else if(e==="dog"||e==="bunny"){let o=e==="dog",a=o?"#566076":ct;Re(n,a,0,.243,0,.25,.24,.222);for(let l of[-1,1])Re(n,a,.148*l,.74,0,o?.086:.071,o?.14:.243,.062,-l*.18),Re(n,In,l*.133,.065+(t===2&&l===1?.214:0),.16,.088);Re(n,a,0,.524,0,.26),Re(n,In,0,.45,.174,.167,.116,.106);for(let l of[-1,1])Re(n,an,l*.113,.56,.238,.027,t===4&&!o?.006:.034,.021);Re(n,o?an:"#ef9481",0,.477,.271,.046,.035,.024),t===1&&Re(n,"#f2ae7c",.12,.4,.31,.108,.055,.084),t===2&&!o&&ne(n,kt,.256,.6,.16,.12,.29,.046,-.48),t===3&&Re(n,o?"#c08439":"#ff8021",0,.363,.281,.092,o?.091:.152,.033),t>=4&&Jt(n,lt,0,.241,0,.26,o?.087:.308)}else if(e==="motor"||e==="sled"){for(let o of[-1,1])ne(n,kt,0,.059,o*.182,.91,.072,.068);t&&ne(n,e==="motor"?an:un,0,.176,0,.74,.193,.437),t>=2&&(e==="sled"?(Ps(n,-.162,.282,0,lt,.288),Ps(n,.175,.282,0,un,.336)):ne(n,lt,.203,.353,0,.319,.236,.36)),t>=3&&(e==="motor"?ne(n,lt,-.17,.29,0,.3,.095,.306):ne(n,tn,0,.49,0,.73,.061,.461)),t>=4&&Re(n,"!#ffde63",.35,.492,.14,.092)}else if(e==="sky"){if(ne(n,"#141849",0,.31,0,.98,.64,.071),t)for(let o=0;o<8;o++)wn(n,Zn,In,o*.12-.42,.081,.071,.108,.19+.083*Math.sin(o),.038);if(t>=2)for(let o=0;o<21;o++)Re(n,ct,.444*Math.cos(o*2),.42+.177*Math.sin(o*13),.051,.012);for(let o=3;o<=t;o++)for(let a=0;a<33;a++)ne(n,o===3?"!#56ffa0":"!#be98ff",a*.027-.44,.287+.08*(o-3)+.073*Math.cos(a*.24),.067,.024,.135+.07*Math.sin(a*.36),.019)}else if(e==="mug"){Jt(n,t?i[0]?un:lt:ct,0,.19,0,.236,.38);for(let o=0;o<17;o++)Re(n,t?i[0]?un:lt:ct,.2+.144*Math.sin(o*.19),.2+.14*Math.cos(o*.19),0,.033);if(t>1&&Jt(n,kt,0,.388,0,.216,.017),t>2)for(let o=0;o<28;o++)Re(n,ct,(.16-o*.005)*Math.sin(o),.394+o*.006,(.16-o*.005)*Math.cos(o),.064);if(t>3)for(let o=0;o<12;o++)Re(n,kt,.1*Math.sin(o),.572-.017*Math.cos(o),.081,.016)}else if(e==="fish"){for(let o=-1;o<=1;o++)ne(n,kt,0,.066,o*.16,.75,.119,.114);if(t>1)for(let o=-3;o<=3;o++)wn(n,Zn,"!#ff9024",o*.1,.25,0,.084,.263,.098);if(t>2&&Re(n,"#ff9371",0,.424,0,.36,.088,.163),t>3)for(let o=-1;o<=1;o++)Re(n,tn,o*.174,.514,.066,.081,.075,.024)}else if(e==="pizza"){if(Jt(n,t===5?"#c77728":ct,0,.071,0,t?.462:.213,t?.104:.194),t>1&&Jt(n,lt,0,.129,0,.407,.019),t>2)for(let o=0;o<16;o++)Re(n,ct,.31*Math.sin(o*2.6),.157,.29*Math.cos(o),.064,.027,.073);if(t>3)for(let o=0;o<9;o++)Re(n,i[3]?kt:un,.26*Math.sin(o),.19,.26*Math.cos(o),.045,.023,.06)}else if(e==="bake"||e==="craft"){let o=e==="craft"&&t>=3?i[2]?un:lt:t<2?"#e0aa69":"#ae572b";if(!t)ne(n,o,0,.076,0,.56,.13,.24);else if(e==="craft"&&!i[0])for(let a=0;a<3;a++)wn(n,Zn,t<3?t===1?kt:"#dba468":o,0,.16+a*.171,0,.288-a*.061,.327,.085);else if(e==="bake"&&i[0])for(let a=0;a<4;a++)ne(n,o,0,.342,0,.207,.636,.081,.785*a);else for(let a of[-1,1])Re(n,o,a*.119,.311,0,.168,.294,.067,-a*.616);if(t>=3&&e==="bake")for(let a=0;a<18;a++)Re(n,t>=4&&a%2?lt:ct,.184*Math.cos(a*.35),.34+.166*Math.sin(a*.35),.081,.03);if(t===4&&e==="craft")for(let a=0;a<16;a++)Re(n,tn,.063*Math.cos(a*.393),.612+.098*Math.sin(a*.393),0,.018)}else if(e==="house"||e==="lodge"){let o=e==="lodge"?4:t;for(let a=0;a<(o?6:1);a++)ne(n,kt,0,.04+a*.06,0,.656,.055,.37);if(o>1)for(let a=0;a<5;a++)ne(n,kt,0,.38+a*.05,0,.644-a*.134,.054,.367);if(o>2)for(let a of[-1,1])ne(n,In,a*.178,.496,0,.487,.051,.475,-a*.66);if(t>0&&o===4)for(let a of[-1,1])ne(n,"!#ffc755",a*.167,.19,.191,.137,.138,.023);e==="lodge"&&t>=2&&po(n,.29,0,.22,.53,t>2?4:0),e==="lodge"&&t===4&&Ps(n,-.264,0,.23,lt,.155)}else if(e==="scarf"){for(let o=0;o<7;o++)ne(n,t?o%2&&t>=2?r:s:ct,(o-3)*.109,.22,0,.11,.398,.114);if(t>=3)for(let o=-3;o<=3;o++)ne(n,s,.11*o,.35,.08,.064,.088,.08);if(t===4)for(let o=-4;o<=4;o++)ne(n,r,o*.075,.059,.07,.022,.116,.044)}else if(e==="gift"){if(ne(n,t?i[0]?un:lt:kt,0,.23,0,.56,.46,.434),t>=2&&ne(n,r,0,.23,0,.088,.473,.455),t>=3)for(let o of[-1,1])Re(n,r,o*.084,.52,0,.126,.049,.071,o*.51);t===4&&ne(n,ct,.105,.334,.236,.154,.117,.022,-.3)}else if(e==="snow"){if(Re(n,In,0,t?.219:.088,0,t?.225:.099),t>1&&Re(n,In,0,.52,0,.172),t>2){for(let o of[-1,1])Re(n,an,o*.062,.543,.154,.019);Re(n,"#ff8715",0,.499,.17,.033,.026,.069)}t===4&&(Jt(n,i[3]?un:lt,0,.744,0,.137,.181),Jt(n,an,0,.657,0,.19,.035))}}function hr(n,e,t,i,s,r=ct){for(let o=0;o<3;o++){let a=o*Math.PI/3;ne(n,r,e,t,i,s*.112,s*2,.009,a);for(let l of[-1,1])Re(n,r,e-l*s*.8*Math.sin(a),t+l*s*.8*Math.cos(a),i,.012)}}function zy(n,e,t,i){let s=[-1,1];if(e==="post"&&t>=3){let r=.263,o=.479;if(i[2])for(let a=0;a<3;a++)wn(n,Zn,In,r,o-.025+a*.024,.063,.045-a*.01,.051,.01);else{for(let a of s)Re(n,In,r+a*.033,o+.026,.061,.014);Re(n,In,r,o,.061,.044,.039,.011),Re(n,an,r,o-.01,.073,.008)}if(t>=4)for(let a=0;a<3;a++)ne(n,an,.281,.414-a*.022,.079,.159,.005,.006)}if(e==="dog"||e==="bunny"){let r=e==="dog";for(let o of s)if(Re(n,r?"#c8b2a1":"#e9a599",.148*o,.742,.044,.042,r?.088:.16,.02,-o*.18),(r||t<4)&&Re(n,In,o*.113-.007,.572,.259,.008),r)Re(n,In,o*.086,.619,.229,.057,.021,.011,-o*.26);else for(let a=-1;a<=1;a++)ne(n,"#bc917b",o*.147,.44+a*.019,.255,.14,.004,.006,o*a*.18);t===4&&(Jt(n,"#872238",0,.334,0,.267,.026),Re(n,tn,0,.287,.271,.045,.048,.012),hr(n,0,.287,.285,.031))}if(e==="motor"||e==="sled"){for(let r of s)ne(n,kt,.474,.1,r*.182,.137,.049,.061,.71),t>=2&&ne(n,tn,.015,.226,r*.221,.7,.022,.01);if(e==="motor"&&t>=2){ne(n,an,.051,.494,0,.033,.244,.035,.34),ne(n,an,.01,.602,0,.04,.038,.339);for(let r=-3;r<4;r++)Re(n,"#444852",r*.09,.13,.222,.041,.041,.018);for(let r=0;r<5;r++)ne(n,an,.16+r*.036,.36,.181,.02,.081,.012,-.3)}else if(e==="sled"&&t>=3)for(let r of s)ne(n,tn,r*.174,.414,.217,.043,.32,.043)}if(e==="sky"&&t>1){for(let r of[-.49,.49])ne(n,kt,r,.31,0,.031,.68,.087);for(let r of[0,.638])ne(n,kt,0,r,0,1,.028,.086);for(let r=0;r<4;r++)wn(n,Zn,un,-.433+r*.068,.093,.128,.049,.18-.018*r,.032)}if(e==="mug"&&t){hr(n,0,.203,.238,.092);for(let r of[.044,.36])Jt(n,tn,0,r,0,.238,.017)}if(e==="fish"&&t>=2){for(let r=-3;r<=3;r++)wn(n,Zn,"!#ffcf60",r*.1,.219,.089,.049,.162,.048);if(t>2)for(let r=-3;r<=3;r++)ne(n,"#ae582d",r*.071,.439,.147,.011,.081,.013,.48);if(t>3)for(let r=-1;r<=1;r++)Re(n,ct,r*.174,.514,.089,.066,.061,.009)}if(e==="pizza"&&t>=1)for(let r=0;r<48;r++){let o=r*Math.PI/24,a=.431;Re(n,t===5?r%7?"#d58b42":"#98481e":ct,a*Math.sin(o),.108,a*Math.cos(o),.044,.031+.009*Math.sin(r*7),.04)}if(e==="craft"&&t>=3&&(hr(n,0,.312,.091,.091,tn),t===4&&Jt(n,tn,0,.538,0,.031,.099)),e==="bake"&&t>=3&&hr(n,0,.33,.097,.12),["house","lodge"].includes(e)&&t>=1){if(ne(n,"#492619",0,.132,.2,.105,.248,.019),Re(n,tn,.031,.12,.212,.012),t===4||e==="lodge")for(let r of s)ne(n,kt,r*.167,.19,.209,.012,.141,.014),ne(n,kt,r*.167,.19,.209,.14,.012,.014),ne(n,In,r*.167,.113,.214,.168,.02,.039);if(t>=3||e==="lodge"){ne(n,kt,.213,.562,-.077,.09,.279,.099),ne(n,In,.213,.716,-.077,.128,.041,.13);for(let r=-7;r<=7;r++)Re(n,r%2?"!#ffca70":lt,r*.052,.634-.04*Math.abs(r),.244,.016)}}if(e==="scarf"&&t>=2)for(let r=-3;r<=3;r++)hr(n,r*.109,.205,.062,.041,r%2?i[0]?Is:lt:ct);if(e==="gift"&&t>=1){ne(n,i[0]?"#195643":"#881830",0,.428,0,.579,.064,.449);for(let r of[-.174,.174])hr(n,r,.167,.222,.049);t>=4&&Re(n,lt,.121,.326,.253,.024,.024,.009)}if(e==="snow"&&t>2){for(let r=0;r<3;r++)Re(n,an,0,.15+r*.084,.217,.019);for(let r=-2;r<=2;r++)Re(n,an,r*.024,.448+.005*r*r,.157,.009);for(let r of s)ne(n,kt,.247*r,.342,0,.024,.284,.029,-r*.92);Jt(n,lt,0,.384,0,.166,.061),ne(n,lt,.11,.311,.195,.072,.21,.031,.24)}}var Pp=new Bt(1,20,14),Iu=new Map;function Ls(n,e,t,i,s,r,o,a,l=0,c=Pp){Iu.has(e)||Iu.set(e,new Pt({color:e,roughness:.72}));let h=new rt(c,Iu.get(e));return h.position.set(t,i,s),h.rotation.z=l,h.scale.set(r,o,a),n.add(h),h}function Nc(n,e,t,i,s=1){let r=new $e;n.add(r),r.position.set(e,t,i);let o="#ab233d",a="#ffefd5";Ls(r,o,s*.039,-.153,.065,.107,.253,.083,s*.18),Ls(r,a,0,-.058,.049,.115,.051,.095,s*.22),Ls(r,o,0,.036,0,.107,.136,.094,s*.19),Ls(r,o,-s*.085,.084,.054,.049,.093,.046,s*.94);for(let l=-2;l<=2;l++)Ls(r,a,l*.021,.025,.095,.012,.013,.007);return r}var Dp=[Pp];for(let n of[1,2]){let e=new Bt(1,44,26),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getZ(i),o=t.getY(i),a=(n===1?.43:.016)+(n===1?-.68*s:.29*s)+.052*Math.cos(s*17+r*6);t.setY(i,Math.min(o,a))}e.computeVertexNormals(),Dp.push(e)}var Vy=n=>Math.max(0,Math.min(1,n)),Ds=n=>Zt.smoothstep(n,0,1);function Lp(){let n=new $e,e=new $e,t=new $e,i=new $e;n.add(i,t),i.add(e);let s,r=0,o=0,a=!1,l=!1,c=!1,h,u,m=new F,p=new F,x=new F,g=new xi;function d(){e.clear(),Ru(e,s);let w=s[2],R=e.children[1],_=s[2]?.39:.47;R.geometry=Dp[Math.min(2,r)];for(let b of e.children.slice(2))b.position.y<_-.095||(b.position.y>_?b.visible=r===0||r===1&&b.position.x<-.065:(r===2||r===1&&b.position.x>.122)&&(b.visible=!1));if(r===3)for(let b of e.children)b.visible=w&&b.position.y<.32;!w&&r===2&&(e.scale.set(.85,.83,.85),e.position.y=.041)}function f(w,R){s=w.slice(),r=o=0,a=!0,l=c=!1,e.position.set(0,0,0),e.scale.setScalar(1),R.sc.add(n),n.visible=!0,h&&i.remove(h),h=Nc(i,w[2]?.19:.128,.108,.08),t.clear(),w[2]&&(Ls(t,"#c5d7dd",0,0,0,.077,.021,.094),Ls(t,"#b8c7d2",-.169,.044,.031,.196,.014,.023,-.27),u=Ls(t,["#ffb728","#9060b4","#fff0cb","#683822"][w[1]],0,.041,0,.067,.055,.079),Nc(t,-.371,.015,.042,-1)),d()}function S(){return!s||a||l||r>=3?!1:(l=!0,o=0,c=!1,!0)}function T(w,R,_,b,C){if(!s)return;let M=_?.s.id===20&&_.n===6;if(n.visible=!_||M,!n.visible)return;let v=M?_.sc:b;n.parent!==v&&v.add(n);let P=a||l;P&&(o+=C?2:w);let L=Vy(o/(a?1.18:1.34)),G=l?Ds(L*2.1)*Ds((1-L)*2.4):0,N=s[2],V=R.aspect<1;l&&!c&&L>.52&&(r++,c=!0,d());let B=N?0:G,K=(M?.395:.365)*Math.min(1,R.aspect*1.94),O=M?.151:.216;if(m.set(Math.min(O,R.aspect*.18)*(1-B),-(M?V?.092:.153:.247)*(.9+.1*K/.395)+B*(M?-.031:.036),-.65+.408*B),p.copy(m).applyQuaternion(R.quaternion).add(R.position),n.position.copy(p),n.quaternion.copy(R.quaternion),n.scale.setScalar(K),i.rotation.set(-B*.37,.04,-.084+B*.19),i.position.y=0,M&&_.work.children.forEach((J,ce)=>J.visible=ce===0),a&&M){let J=Ds((L-.24)/.76);x.copy(_.work.position),n.position.lerpVectors(x,p,J),n.position.y+=.102*Math.sin(J*Math.PI),n.scale.setScalar(Zt.lerp(_.work.scale.x,K,J)),n.quaternion.slerpQuaternions(g.identity(),R.quaternion,J),h.position.x=(N?.19:.128)+(1-Ds(L/.3))*.29,h.position.y=.108-(1-Ds(L/.3))*.45,i.rotation.z=-.084*J}if(a||h.position.set(N?.19:.128,.108,.08),t.visible=!!N&&l&&L<.91,t.visible){let J=Ds((L-.15)/.41);t.position.set(-.24*(1-Ds(L*6))-.49*J,.43-.09*Math.sin(L*5)+.065*J,1.13*J+.043),t.rotation.z=-.26*J,u.visible=!c&&L>.1}if(r===3&&(i.position.y=-1.3*Ds((L-.63)/.37)),P&&(v.userData.rev=(v.userData.rev||0)+1,M&&(v.userData.frame+=":serve"+Math.floor(L*80)+":"+r)),L>=1&&P)return a=l=!1,r===3&&(n.removeFromParent(),s=null),!0}return{take:f,bite:S,frame:T,rig:n,get eating(){return l},get busy(){return a||l},get active(){return!!s},get count(){return r},get label(){return s?.[2]?["Take a spoonful","Another spoonful","Finish the cup"][r]:["Take a bite","Another bite","Finish the cone"][r]}}}var Ma=new Bt(1,12,9),Gy=new Ot,Hy=new Mn(1,1,1,24),Pu=new Map,Uu="#b53232",Np="#fff4df",Wy="#ffbf55",Lu="#7a3721",Xy="#33232b",wt=(n,e=0,t=1)=>Zt.smoothstep(n,e,t);function ln(n,e,t,i,s,r,o,a,l=Gy){Pu.has(e)||Pu.set(e,new Pt({color:e,roughness:.8}));let c=new rt(l,Pu.get(e));return n.add(c),c.position.set(t,i,s),c.scale.set(r,o,a),c}function mo(n){let e=new $e;return n.add(e),e}function Du(n,e,t,i,s){let r=mo(n);r.position.set(e,t,i),r.scale.setScalar(s),ln(r,Np,0,0,0,.62,.42,.019);for(let o=0;o<5;o++)ln(r,"#7b6454",-.04,.11-o*.044,.011,o===0?.17:.392-.051*(o%3),.006,.003);for(let o of[-1,1])ln(r,Uu,.19+o*.024,-.097,.018,.033,.057,.007,Ma).rotation.z=-o*.68;return r}function Up(n){let e=mo(n);return ln(e,"#321e26",0,0,0,.104,.104,.035,Ma),ln(e,Wy,0,0,.046,.081,.081,.049,Ma),ln(e,Lu,0,0,.142,.048,.048,.124,Ma),ln(e,Uu,0,0,.248,.071,.077,.071,Ma),e}function qy(n,e){let t=n.position.clone(),i=n.scale.clone(),s=n.quaternion.clone();return r=>{n.position.copy(t),n.scale.copy(i),n.quaternion.copy(s),e(n,r)}}function Fp(n,e){let t=n.story[3],i=n.n,s=n.choices,r=n.work,o=r.children.slice(1),a=mo(r),l=[],c=g=>l.push(g),h=g=>o.filter(g),u=(g,d)=>g.forEach((f,S)=>c(qy(f,(T,w)=>d(T,w,S,g.length)))),m=(g,d=.35)=>u(g,(f,S,T)=>{let w=wt(S,.03+T%6*.034,.79);f.position.y+=d*(1-w)+.026*Math.sin(w*Math.PI*2)}),p=g=>u(g,(d,f,S,T)=>{d.visible=f>=.07+.78*S/T}),x=1.14;if(t==="post"){if(i===1&&u(o,(g,d)=>{g.position.y-=.18*(1-wt(d)),g.position.z+=(1-wt(d))*.16}),i===2&&u(o,(g,d)=>g.scale.multiplyScalar(.48+.52*wt(d))),i===3&&m(h(g=>g.position.x>.215)),i===4){let g=Up(a);c(d=>{g.position.set(.193,.444,.092+.45*(1-Math.sin(Math.PI*d))),g.visible=d<.86}),u(h(d=>d.position.z>.056&&d.position.x>.085&&d.position.y<.55),(d,f)=>d.visible=f>.46)}if(i===5){let g=Du(a,0,0,-.06,.97);c(d=>{g.position.y=.33+wt(d)*.39,g.rotation.z=-.056*wt(d)}),u(o,(d,f)=>d.position.y-=.099*wt(f))}}else if(t==="santa"){if(i===1){o.forEach(f=>f.visible=!1);let g=Du(a,0,.32,.029,1.16),d=ln(a,Lu,0,.45,.18,.018,.226,.018,Hy);d.rotation.z=-.49,c(f=>{g.rotation.z=.09,d.position.x=-.19+.43*(f*3%1),d.position.y=.534-.05*Math.floor(f*3),d.visible=f<.98})}if(i===2&&u(o,(g,d)=>{g.rotation.x-=1.32*(1-wt(d)),g.visible=g.position.z<.049}),i===3){let g=Up(a);c(d=>{g.position.set(0,.366,.126+.43*(1-Math.sin(Math.PI*d))),g.visible=d<.84}),u(h(d=>d.position.z>=.049),(d,f)=>d.scale.multiplyScalar(wt(f,.38,.65)))}if(i===4){let g=Du(a,0,0,.277,.27);c(d=>{g.position.set(.27*(1-wt(d)),.18+.44*wt(d),.323-.112*wt(d)),g.rotation.z=.26*Math.sin(7*d)})}}else if(t==="tree")if(i<4)p(h(g=>g.geometry.type==="SphereGeometry"&&Math.abs(g.position.y-1.02*(.1+.23*(i-1)))<.01));else{let g=e[35];if(g){let d=mo(a);os(d,"craft",4,g),d.remove(d.children[0]),d.scale.setScalar(.32),c(f=>{d.position.set(.37*(1-wt(f)),.12+.24*wt(f),.27),d.rotation.z=.26*Math.sin(f*8)*(1-f)})}u(h(d=>d.position.y>1),(d,f)=>{d.scale.multiplyScalar(wt(f,.4,.91)),d.rotation.z+=Math.PI*(1-wt(f))})}else if(t==="dog"){let g=h(d=>d.position.x>.12&&d.position.y<.32&&d.position.z>.1);if(i===1||i===2){let d=Nc(a,0,0,0,-1);i===1&&h(f=>f.position.z>.3).forEach(f=>f.visible=!1),c(f=>{let S=wt(f,0,.62);d.position.set(.36-.25*S,i===1?.3:.186,.81-.49*S),d.rotation.z=-.84}),i===1&&u(h(f=>f.position.y>.41),(f,S)=>f.position.y-=.054*Math.sin(Math.PI*S)),i===2&&u(g,(f,S)=>{f.position.y-=.206*(1-wt(S,.22,.8)),f.position.z+=.077*wt(S)})}if(i===3){let d=o.at(-1);c(f=>{d.position.set(.3*(1-wt(f)),.364,.65-.36*wt(f)),d.scale.setScalar(.087*(1-wt(f,.52,.8)))}),u(h(f=>f.position.y>.41),(f,S)=>f.position.y-=.032*Math.abs(Math.sin(12*S))*wt(S,.38,.54))}i===4&&m(h(d=>d.geometry.type==="CylinderGeometry"),.58)}else if(t==="craft"){if(i===1&&u(o,(g,d)=>g.scale.multiplyScalar(.5+.5*wt(d))),i===2||i===3){let g=mo(a);if(i===2?(ln(g,"#daa770",0,0,0,.23,.115,.098),ln(g,"#705343",0,-.03,-.052,.225,.067,.03)):(ln(g,Lu,.064,.14,0,.052,.31,.038).rotation.z=-.42,ln(g,s[2]?"#146158":Uu,0,0,0,.117,.094,.046)),c(d=>{g.visible=d<.94,g.position.set(.173*Math.sin(16*d),.49-.35*d,.147),g.rotation.z=.23*Math.sin(11*d)}),i===3&&u(o,(d,f)=>{d.visible=d.position.y>.6-.61*f}),i===2)for(let d=0;d<14;d++){let f=ln(a,"#e8b879",0,0,0,.024,.009,.016);c(S=>{let T=(S+d/14)%1;f.visible=S<.92,f.position.set(.208*Math.sin(d)+T*.16,.45*(1-T),.14),f.rotation.z=d+T*5})}}i===4&&p(h(g=>g.position.y>.507&&g.scale.x<.025))}else if(t==="bake"){if(i===1&&m(o,.27),i===2){let g=mo(a);ln(g,Xy,0,.35,-.09,.83,.75,.15),ln(g,"#e26f26",0,.35,.006,.75,.63,.04);let d=ln(g,"#3d2523",0,.36,.145,.816,.69,.056);ln(g,"#4d2b1c",0,.072,.07,.84,.049,.24),c(f=>{g.visible=f<.84,d.scale.y=.69*Math.sin(Math.PI*Math.min(1,f/.84)),d.position.y=.045+d.scale.y/2}),u(o,(f,S)=>{f.position.z+=.079,f.position.y+=.05*Math.sin(S*Math.PI)}),x=1.7}if(i===3){let g=ln(a,Np,0,0,.148,.066,.222,.066,new Xn(1,1,14));g.rotation.z=Math.PI,c(d=>{g.position.x=.184*Math.cos(d*6.28),g.position.y=.45+.166*Math.sin(d*6.28),g.visible=d<.95}),p(h(d=>d.position.z>.072))}i===4&&m(h(g=>g.position.z>.074&&g.material.color.getHexString()==="ba2839"),.42)}else if(t==="snow")i===1&&u(o,(g,d)=>{let f=wt(d);g.scale.multiplyScalar(.39+.61*f),g.position.set(-.31*(1-f),g.scale.y,0),g.rotation.z=2.9*(1-f)}),i===2&&m(h(g=>g.position.y>.4)),i===3&&u(h(g=>g.position.z>.144),(g,d,f)=>{let S=wt(d,f*.027,.64+f*.02);g.position.z+=.42*(1-S),g.scale.multiplyScalar(S)}),i===4&&m(h(g=>g.position.y>.64));else if(t==="sky"){let g=h(d=>i===1?d.position.y<.2:i===2?d.geometry.type==="SphereGeometry":d.scale.x<.028&&d.position.z===.067&&Math.abs(d.position.y-(.287+.08*(i-3)+.073*Math.cos((d.position.x+.44)/.027*.24)))<.001);p(g)}else t==="cream"&&(i===1&&m(o,.19),i===2&&u(h(g=>g.position.y>.32),(g,d)=>g.position.y-=.21*(1-wt(d))),i===3&&m(h(g=>g.position.y>.315),.31),i===4&&s[3]!==2&&m(h(g=>g.position.y>.53),.29),i===5&&c(g=>r.position.z=-.66+.23*wt(g)));n.duration=x,n.action=g=>l.forEach(d=>d(g))}var Op={"1":"Dear friend,\n\nWhen we first put up this tree, the very top was dark. We’d saved the last few lights for someone visiting the village.\n\nTonight that someone is you.\n\nWhen you switch them on, look at how far the glow reaches across the snow. I hope some of the kindness you’ve given others this year finds its way back to you, too.\n\nMerry Christmas,\nAino and everyone in the square","2":"Hello, adventurer!\n\nLumi has heard the runners of the sled on the snow. That means we have about thirty seconds before she starts explaining, quite loudly, that it’s time to go.\n\nWatch for the moment the trees open up and the whole white trail stretches out ahead. May the coming year have a few lovely surprises around its bends, too.\n\nHappy trails,\nLumi and the sled team","11":"Dear friend,\n\nLet your eyes get used to the dark for a moment. The first hint of the northern lights can be so faint you might mistake it for a cloud.\n\nThen a ribbon of green begins to move, and even the people who see it every winter stop mid-sentence and look up.\n\nMay you always have time for moments like this, and someone to tell about them afterwards.\n\nFrom the lookout,\nEeli","16":"Dear friend,\n\nThere’s flour on the floor, cinnamon in the air, and an elf at the window pretending he’s just passing by for the third time.\n\nCome in and make a batch of cookies. The first one is yours to taste while it’s warm. The second might be just the thing for our friend outside.\n\nWith love from the kitchen,\nMrs. Claus","20":"Hello from the ice cream counter!\n\nPeople keep asking who eats ice cream in Lapland in December. Quite a few of us, actually. Out here you can take as long as you like over a scoop and it hardly melts.\n\nHere’s to favourite flavours, second helpings, and the friends who always let you try a spoonful of theirs.\n\nEnjoy every bite,\nThe Xmas Boulevard crew","27":"Dear friend,\n\nWe’ve sorted letters from all over the world today. One arrived with a drawing of a cat, another with a recipe for biscuits, and yours came all the way from Santa’s desk.\n\nIf someone comes to mind while you’re here, send them a little hello. Sometimes the best thing to find in the post is simply “I thought of you today.”\n\nWarm wishes,\nAada at the Christmas post office","28":"Dear visitor,\n\nI’ve put the big book away and asked the elves to hold my calls. For the next few minutes, I’m all ears.\n\nYou can wish for something grand, something small, or something for somebody else. There’s a branch on my tree with room for exactly one more wish.\n\nMerry Christmas,\nSanta Claus","29":"Welcome to the farm!\n\nThe little reindeer waiting by the fence is Jongi. You’ll know she likes you when she leans in for a scratch and then quietly checks your other hand for lichen.\n\nShe has a talent for making strangers feel like old friends. May someone give you that same warm welcome wherever you go this Christmas.\n\nWith a nudge from a snowy nose,\nJongi and the herd","35":"Dear maker,\n\nLook closely at a wooden ornament and you’ll see the rings of all the summers the tree spent growing. Today you get to add a little of your own story to it.\n\nMake something you’d be happy to find wrapped in tissue paper next December. A slightly crooked edge just makes it easier to recognise.\n\nHappy making,\nThe Marttiini workshop","37":"Dear snow sculptor,\n\nThe snow fell just right last night. It rolls into a fine round ball and sticks together beautifully, even if you give your snowman a rather ambitious nose.\n\nGive him a hat and a friendly face. Someone walking home this evening might look up, see him smiling back, and smile too.\n\nSnowy wishes,\nThe Snowman World team","main":"Dear friend,\n\nSomewhere in Lapland tonight, a reindeer is shaking snow off her ears, the last tray of gingerbread is coming out of the oven, and someone has left a light on for you.\n\nThis Christmas, I hope you get a little more time with the people you love. Time for one more story at the table, a long overdue phone call, and the kind of laughter that starts up again just when everyone has finally settled down.\n\nAnd if this year has asked a lot of you, I hope these days are gentle with you. May the year ahead bring good health, unexpected kindness, and plenty of ordinary mornings when you wake up glad to be where you are.\n\nFor now, there’s a whole snowy village waiting for you. Take your time. The northern lights will keep.\n\nMerry Christmas and a happy New Year!\n\nWith warm wishes,\nYour friends in Lapland","santa0":"Dear friend,\n\nI’ve spoken to the clouds. They’ve agreed to send the big, slow snowflakes that settle on your sleeves and make the whole village quiet.\n\nI’ve also arranged for a pair of dry socks and a warm drink to be waiting when you come back indoors. Experience has taught me that part matters.\n\nMerry Christmas,\nSanta Claus","santa1":"Dear friend,\n\nI tried wrapping a hug once. The ribbon slipped off and the hug went straight to the nearest elf.\n\nSo I’m sending you this little promise instead. Somewhere, someone would be very glad to hear your voice. I hope you get to see them soon and stay in that hug for as long as you like.\n\nWith a big Christmas hug,\nSanta Claus","santa2":"Dear friend,\n\nI’ve found a map with two empty spaces for names and a lovely long stretch of road through the forest. You can decide who comes along.\n\nMy advice after many years of travelling is to pack an extra scarf, plenty of snacks, and enough time to stop whenever someone spots a beautiful view.\n\nWishing you a wonderful adventure,\nSanta Claus","elves":"Dear friend,\n\nYour heart cookies arrived just as we were wrapping the last parcel. For the first time all December, the entire workshop went quiet.\n\nThen someone asked for the recipe.\n\nWe’ve saved a cookie for you outside Christmas House. Thank you for giving a very busy bunch of elves a reason to sit down together for a few minutes.\n\nLots of tiny hugs,\nYour friends at Santa’s workshop"};function Nu(show,stamp,letter,actions={},heading){
 const lines=letter.split('\n\n'),title=heading||lines.shift();
 const paper=document.createElement('article');paper.className='stationery personal';
 for(const para of lines){
  const p=document.createElement('p');p.textContent=para;
  if(para.includes('\n'))p.className='signed';
  paper.appendChild(p)
 }
 show(title,paper.outerHTML+'<a id="saveArt" download="Christmas-letter-'+stamp.replace(/[^a-zA-Z]/g,'')+'.png">Save letter as a picture</a>',actions,stamp);
 const c=document.createElement('canvas'),ctx=c.getContext('2d');
 c.width=1080;
 let y=234;const draws=[];
 function line(text,font,colour,height){
  ctx.font=font;let row='';
  for(const word of text.split(' ')){
   const next=row?row+' '+word:word;
   if(row&&ctx.measureText(next).width>872){draws.push([row,font,colour,y]);y+=height;row=word}
   else row=next;
  }
  draws.push([row,font,colour,y]);y+=height;
 }
 line(title,'italic 54px Georgia','#184b44',70);y+=24;
 for(const para of lines){
  for(const part of para.split('\n'))line(part,para.includes('\n')?'italic 45px Georgia':'41px Georgia',para.includes('\n')?'#89332f':'#352526',57);
  y+=25
 }
 c.height=Math.max(1260,y+132);
 ctx.fillStyle='#fff6e3';ctx.fillRect(0,0,c.width,c.height);
 ctx.strokeStyle='#af844b';ctx.lineWidth=3;
 for(const pad of [32,43])ctx.strokeRect(pad,pad,1080-2*pad,c.height-2*pad);
 ctx.fillStyle='#8c362e';ctx.font='bold 25px sans-serif';ctx.fillText(stamp.toUpperCase(),100,133,875);
 for(const [row,font,colour,top] of draws){ctx.font=font;ctx.fillStyle=colour;ctx.fillText(row,100,top,880)}
 ctx.fillStyle='#164c46';ctx.font='28px Georgia';ctx.fillText('CHRISTMAS LAPLAND    ✦    CHRISTMAS 2026',100,c.height-94);
 document.querySelector('#saveArt').href=c.toDataURL('image/png')
}var On={},Fu=new Map;function Bp(){for(let n of["pine","powder","glass","stone","post","bench","bread","room","roof","spruce","dusk"]){let e=document.createElement("canvas");e.width=e.height=2;let t=e.getContext("2d");t.fillStyle=n==="dusk"?"#193156":n==="glass"?"#ffbe66":"white",n!=="spruce"&&t.fillRect(0,0,2,2);let i=On[n]=new Pi(e);i.colorSpace=Nt,i.anisotropy=4,i.wrapS=i.wrapT=Gr}}function Fc(n,e,t,i,s,r){let o=On[n],a=document.createElement("canvas");a.width=s,a.height=r,a.getContext("2d").drawImage(e,t,i,s,r,0,0,s,r),o.image=a,o.needsUpdate=!0}function kp(n){let e=n.width/2,t=n.height/2;Fc("roof",n,e+5,6,e-10,t-12);for(let[i,s]of["pine","powder","glass","stone"].entries())Fc(s,n,i%2*e+5,Math.floor(i/2)*t+6,e-10,t-12)}function zp(n){let e=n.width/2,t=n.height/2;for(let[i,s]of["post","bench","bread","room"].entries())Fc(s,n,i%2*e+6,Math.floor(i/2)*t+6,e-12,t-12)}function Ou(n,e){Fc(n,e,0,0,e.width,e.height)}function Vp(n){n.traverse(e=>{if(e.geometry?.type!=="BoxGeometry"||!e.material.isMeshStandardMaterial||Math.max(e.scale.x,e.scale.z)<.64)return;let t=e.material.color.getHex();if(!Fu.has(t)){let i=e.material.clone();i.map=On.pine,i.bumpMap=On.pine,i.bumpScale=.015,i.color.multiplyScalar(1.36),i.userData.surface="pine",Fu.set(t,i)}e.material=Fu.get(t)})}function Gp(n){let e=new $e,t=[],i=new Bt(1,12,9),s=new Ot;n.add(e),e.visible=!1;function r(c,h,u,m,p,x,g,d,f=i){let S=new rt(f,new Pt({color:h}));return S.position.set(u,m,p),S.scale.set(x,g,d),c.add(S),S}let o="#985335",a="#f4eee3",l="#232939";for(let c of[-1,1]){r(e,o,.43*c,.51,-.49,.061,.79,.064,s),r(e,o,.43*c,.19,-.69,.083,.068,1.95,s),r(e,"#61342d",.43*c,.58,-1.93,.014,.014,1.13);let h=new $e;e.add(h);let u=c===1?"#50566e":"#7a5644",m=[];r(h,u,0,.62,0,.212,.267,.512),r(h,a,0,.738,-.35,.24,.304,.233),r(h,u,0,.931,-.51,.216,.212,.235),r(h,a,0,.886,-.735,.121,.093,.136),r(h,l,0,.919,-.839,.072,.045,.059);for(let x of[-1,1]){r(h,u,x*.129,1.134,-.507,.073,.134,.064,new Xn(1,2,9)).rotation.z=-x*.2,r(h,c===1?"#b93637":"#09606b",x*.154,.677,-.13,.081,.249,.064);for(let g of[-1,1]){let d=new $e;d.position.set(.129*x,.57,.302*g),h.add(d),r(d,u,0,-.113,0,.085,.196,.091),r(d,a,0,-.377,0,.051,.187,.065),r(d,l,0,-.521,-.041,.063,.055,.096),m.push({joint:d,s:x,end:g})}}let p=r(h,a,0,.869,.432,.088,.321,.084);p.rotation.x=.71,t.push({g:h,side:c,legs:m,tail:p})}return r(e,o,0,.872,-.49,.96,.066,.072,s),r(e,"#a32e35",0,.828,-.49,.37,.128,.08,s),{rig:e,run(c,h,u){e.position.set(-94,0,c);for(let{g:m,side:p,legs:x,tail:g}of t){let d=h*u*3+p;m.position.set(p*.423,.018+.061*Math.abs(Math.sin(d)),-3.38+.081*Math.sin(d)),g.rotation.z=Math.sin(d*.72)*.33;for(let{joint:f,s:S,end:T}of x)f.rotation.x=.67*S*T*Math.sin(d)}}}}var Yy={tree:["up","up","up","press"],dog:["press","up","press","across"],motor:["across","down","down","press"],bunny:["stroke","stroke","up","down"],sky:["across","stroke","across","across"],mug:[null,"down","stroke","stroke"],fish:["across","stroke","press","across"],bake:[null,"press","stroke","stroke"],house:["across","up","down","press"],cream:[null,null,null,null,"press","up"],scarf:[null,null,"across","down"],lodge:["press","up","stroke","down"],gift:[null,null,"across","down"],post:["up",null,null,"press","up"],santa:[null,"down","press","up"],pizza:["across","stroke","stroke",null,"press"],craft:[null,"stroke",null,"up"],snow:["across","up","press",null],sled:["down","up","across","stroke"]},Zy={up:"Swipe up",down:"Swipe down",press:"Press and hold",stroke:"Rub back and forth",across:"Swipe sideways"};function Bu(n){let e=n.story[3],t=n.story[4][n.n],i=Yy[e][n.n];return e==="cream"&&n.n===6?null:t?i?{hint:Zy[i]+" on the "+({tree:"tree",post:"envelope",dog:"husky",bunny:"bunny",snow:"snow",scarf:"scarf",pizza:"dough",craft:"ornament",sky:"sky",mug:"mug",sled:"sleigh",cream:"ice cream"}[e]||"display"),mode:i}:null:{hint:"Drag to turn your keepsake",mode:"turn"}}function Hp(n,e,t){let i=Bu(n);if(!(!i||!t))return{...i,n:n.n,amount:0,x:e.clientX,y:e.clientY,side:0}}function Wp(n,e,t,i,s){if(!e||e.n!==n.n)return;let r=t-e.x,o=i-e.y;if(e.x=t,e.y=i,e.mode==="turn"){n.turn=(n.turn||0)+r*.016;return}let a=Math.min(innerWidth,innerHeight)*.17,l={press:s/.68,across:Math.abs(r)/a,stroke:Math.hypot(r,o)/(a*1.65),up:-o/a,down:o/a}[e.mode];return e.side=r?Math.sign(r):e.side,e.amount=Math.max(0,Math.min(1,e.amount+l)),e.amount===1}function Xp(n,e){let t=e?.n===n.n?e.amount:0,i=n.story[3],s=n.work;if(s.scale.setScalar(innerWidth<innerHeight?Math.min(.91,innerWidth/innerHeight*1.96):1),s.position.x=innerWidth<innerHeight?.125:.24,s.rotation.y+=n.turn||0,!t)return;let r=Math.sin(3*Math.PI*t);i==="pizza"&&!n.n?(s.children[1].scale.x*=1+t,s.children[1].scale.y*=1-.39*t):i==="snow"&&!n.n?(s.children[1].scale.multiplyScalar(1+t),s.children[1].position.y+=t*.1):i==="dog"||i==="bunny"?(s.rotation.z+=.1*r,s.rotation.y+=.26*t):i==="post"&&n.n===3?(s.rotation.x=-t*.39,s.scale.y*=1-.17*t):i==="craft"&&n.n===1?s.rotation.y+=.49*r:e.mode==="press"?s.scale.y*=1-.08*t:e.mode==="up"?s.position.y+=.12*t:e.mode==="down"?s.position.y+=.12*(1-t):s.rotation.y+=.29*r}function Oc(n,e){let t=n.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d"),r="",o,a,l,c,h,u,m,p="",x,g=[],d=[],f=new ft,S=new ft,T=new ft,w=new F(-.47,.8,.36),R=new F,_=new F,b=new ft,C=new Ye,M=new Ye,v=new Float32Array(5e3),P=new Float32Array(5e3),L=0,G="";function N(oe){return ce.has(oe)||ce.set(oe,oe.getContext("2d").getImageData(0,0,oe.width,oe.height).data),ce.get(oe)}let V=!1,B,K,O,J,ce=new Map,ye,Oe,je,Ne=new Float32Array(5e3),Ke="";function Z(oe,I,Ue,ie,me,he,We){let se=v[oe],ge=v[oe+1],Ie=v[oe+2],de=v[I]-se,A=v[I+1]-ge,y=v[Ue]-se,U=v[Ue+1]-ge,W=de*U-A*y;if((B==="spruce"?Math.abs(W)<.04:W>=-.04)||Ie<=0||v[I+2]<=0||v[Ue+2]<=0)return;let Y=Math.max(0,Math.floor(se+Math.min(0,de,y))),H=Math.min(l-1,Math.ceil(se+Math.max(0,de,y))),Se=Math.max(0,Math.floor(ge+Math.min(0,A,U))),re=Math.min(c-1,Math.ceil(ge+Math.max(0,A,U)));if(Y>H||Se>re)return;let xe=We?1:(P[oe]+P[I]+P[Ue])/3,Ae=3/(Ie+v[I+2]+v[Ue+2]),Q=V?0:Math.min(.99,Ae*Ae*47e-5),ue=Math.min(255,ie*xe)*(1-Q)+Q*141,Le=Math.min(255,me*xe)*(1-Q)+Q*167,Pe=Math.min(255,he*xe)*(1-Q)+Q*204,fe=U/W,Ze=-A/W,D=-y/W,ee=de/W,ae=v[I+2]-Ie,we=v[Ue+2]-Ie;for(let te=Se;te<=re;te++){let $=(Y+.5-se)*fe+(te+.5-ge)*D,ve=(Y+.5-se)*Ze+(te+.5-ge)*ee;for(let Fe=Y,ke=te*l+Fe;Fe<=H;Fe++,ke++,$+=fe,ve+=Ze){if($<-1e-5||ve<-1e-5||$+ve>1.00001)continue;let Je=Ie+$*ae+ve*we;if(Je<=m[ke])continue;let It=m[ke];m[ke]=Je;let _t=ke*4,gn=We?0:((ke*173^(ke>>4)*37)&7)-3;u[_t+3]=255;let Wt=ye&&!We?(P[oe]+$*(P[I]-P[oe])+ve*(P[Ue]-P[oe]))/xe:1;if(O){let xn=$*v[I+2]/Je,Ci=ve*v[Ue+2]/Je,sn=4*(Math.floor(Ne[oe]+xn*(Ne[I]-Ne[oe])+Ci*(Ne[Ue]-Ne[oe]))+Oe*Math.floor(Ne[oe+1]+xn*(Ne[I+1]-Ne[oe+1])+Ci*(Ne[Ue+1]-Ne[oe+1])));if(B){if(B==="spruce"&&J[sn+3]<120){m[ke]=It;continue}let rn=B==="sky"?1:B==="pine"?1.31:B==="stone"?1.5:We?1.24:B==="spruce"?1.07:1,_n=(1-Q)*rn*Wt/255;u[_t]=ie*xe*_n*J[sn]+141*Q,u[_t+1]=me*xe*_n*J[sn+1]+167*Q,u[_t+2]=he*xe*_n*J[sn+2]+204*Q;continue}if(K){let rn=Wt*J[sn]/217;u[_t]=ue*rn,u[_t+1]=Le*rn,u[_t+2]=Pe*rn;continue}let Qn=(.46+.56*xe)*(1-Q);u[_t]=J[sn]*Qn+141*Q,u[_t+1]=J[sn+1]*Qn+167*Q,u[_t+2]=J[sn+2]*Qn+204*Q;continue}u[_t]=ue*Wt+gn,u[_t+1]=Le*Wt+gn,u[_t+2]=Pe*Wt+gn}}}let j=new Float32Array(5e3);function be(oe,I,Ue,ie,me,he,We){let se=4200,ge=Ue;for(let Ie of[oe,I,Ue]){let de=j[ge+2],A=j[Ie+2];if(de>=.06!=A>=.06){let y=(.06-de)/(A-de);if(O)for(let U=0;U<2;U++)Ne[se+U]=Ne[ge+U]+y*(Ne[Ie+U]-Ne[ge+U]);v[se]=(1+(j[ge]+y*(j[Ie]-j[ge]))/.06)*l*.5,v[se+1]=(1-(j[ge+1]+y*(j[Ie+1]-j[ge+1]))/.06)*c*.5,v[se+2]=1/.06,P[se]=P[oe],se+=3}A>=.06&&(Ne[se]=Ne[Ie],Ne[se+1]=Ne[Ie+1],v[se]=v[Ie],v[se+1]=v[Ie+1],v[se+2]=v[Ie+2],P[se]=P[Ie],se+=3),ge=Ie}for(let Ie=4203;Ie+3<se;Ie+=3)Z(4200,Ie,Ie+3,ie,me,he,We)}function Be(oe,I,Ue){let ie=S.multiplyMatrices(T,I).elements,me=ie[15],he=oe.geometry,We=I.getMaxScaleOnAxis();if(me<-(V?46:We*1.2)||me>(V?400:53)||!V&&(Math.abs(ie[12])>me+We*5||Math.abs(ie[13])>me+We*4||We*c<me*.75))return;if(ye=V||oe.geometry.type==="SphereGeometry"||oe.userData.quilt,B=oe.material.userData.surface,K=oe.userData.quilt,O=B||K?oe.material.map.image:oe.material.emissiveMap?.image,O&&(J=ce.get(O),Oe=O.width,je=O.height,!J)){let A=document.createElement("canvas");A.width=Oe=O.width,A.height=je=O.height;let y=A.getContext("2d");y.drawImage(O,0,0),J=y.getImageData(0,0,Oe,je).data,ce.set(O,J)}let se=he.attributes.position,ge=he.attributes.normal,Ie=he.index.array,de=oe.material.isMeshBasicMaterial;for(let A=0;A<se.count;A++){let y=se.getX(A),U=se.getY(A),W=se.getZ(A),Y=ie[3]*y+ie[7]*U+ie[11]*W+me,H=A*3;O&&(Ne[H]=he.attributes.uv.getX(A)*(Oe-.01),Ne[H+1]=(1-he.attributes.uv.getY(A))*(je-.01)),j[H]=ie[0]*y+ie[4]*U+ie[8]*W+ie[12],j[H+1]=ie[1]*y+ie[5]*U+ie[9]*W+ie[13],j[H+2]=Y,v[H+2]=Y<.06?-1:1/Y,v[H]=(1+(ie[0]*y+ie[4]*U+ie[8]*W+ie[12])/Y)*l*.5,v[H+1]=(1-(ie[1]*y+ie[5]*U+ie[9]*W+ie[13])/Y)*c*.5,de||(P[H]=.64+.32*Math.max(0,R.fromBufferAttribute(ge,A).transformDirection(I).dot(w))+.12*R.y)}C.copy(Ue).convertLinearToSRGB();for(let A=0;A<Ie.length;A+=3)(v[Ie[A]*3+2]<0||v[Ie[A+1]*3+2]<0||v[Ie[A+2]*3+2]<0?be:Z)(Ie[A]*3,Ie[A+1]*3,Ie[A+2]*3,C.r*255,C.g*255,C.b*255,de)}function Ee(oe,I,Ue){r="",o=a=null;let ie=Math.min(1,Ue/Math.max(oe,I));i.width=l=Math.floor(oe*ie),i.height=c=Math.floor(I*ie),h=s.createImageData(l,c),u=h.data,m=new Float32Array(l*c),p=""}function et(oe,I,Ue){V=!!oe.userData.flight,I.updateMatrixWorld(),oe.updateMatrixWorld(),T.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse);let ie=T.elements,me=c*.5*I.projectionMatrix.elements[5],he=I.rotation.x,We=c/2+Math.tan(he)*me,se=oe.userData.indoor?"":[...T.elements,oe.userData.ready,oe.userData.rev].join(",");if(se&&se===r)u.set(o),m.set(a);else{m.fill(0);let de=!oe.userData.indoor,A=On.dusk.image,y=On.powder.image,U=de&&N(A),W=de&&N(y),Y=I.position,H=-I.rotation.y,Se=Math.cos(H),re=Math.sin(H),xe=Math.cos(he),Ae=Math.sin(he),Q=y.width,ue=y.height,Le=A.width,Pe=A.height,fe=Q/4.5,Ze=oe.userData.lux;for(let D=0;D<c;D++){let ee=Math.min(1,Math.abs(D-We)/(.54*c)),ae=D>We,we=ae?154+42*ee:145-122*ee,te=ae?177+31*ee:175-121*ee,$=ae?211+19*ee:216-119*ee,ve=ae?(D-We)*Math.cos(he)/(me*I.position.y):0;if(de&&ae){let Fe=(xe+(D-c*.5)*Ae/me)/ve,ke=fe/(ve*me),Je=(Y.x+re*Fe)*fe-l*.5*Se*ke,It=(Y.z-Se*Fe)*fe-l*.5*re*ke;for(let _t=0,gn=D*l;_t<l;_t++,gn++,Je+=Se*ke,It+=re*ke){let Wt=(Math.abs(Je)|0)%(Q*2),xn=(Math.abs(It)|0)%(ue*2);Wt>=Q&&(Wt=2*Q-Wt-1),xn>=ue&&(xn=2*ue-xn-1);let Ci=4*(Wt+xn*Q),sn=gn*4,Qn=W[Ci]*.0029+W[Ci+1]*.0016,rn=.998+Math.min(.52,ee*2.5)*(Qn-.968),_n=Je*6/fe+672|0,hi=It*6/fe+450|0,Eo=(_n>=0&&_n<1152&&hi>=0&&hi<768?Ze[_n+hi*1152]:0)||0,Ao=Math.max(0,Eo),Co=1+Math.min(0,Eo)*.45;u[sn]=(we*.94+Ao*96)*rn*Co,u[sn+1]=(te*.96+Ao*39)*rn*Co,u[sn+2]=($-Ao*15)*rn*Co,u[sn+3]=255,m[gn]=ve}continue}if(de){let Fe=(c*.5-D)/me,ke=xe-Ae*Fe,Je=Ae+xe*Fe;for(let It=0,_t=D*l;It<l;It+=3,_t+=3){let gn=(It-l*.5)/me,Wt=Math.atan2(gn,ke)+H,xn=Math.abs((.43+Wt/Math.PI)%2);xn>1&&(xn=2-xn);let Ci=Math.atan2(Je,Math.sqrt(ke*ke+gn*gn)),sn=Math.max(0,.88-Ci*1.22)*(Pe-1),Qn=ke/((gn*gn+ke*ke)*me*Math.PI);for(let rn=0;rn<3&&It+rn<l;rn++){let _n=4*(Math.min(Le-1,Math.max(0,Math.floor((xn+rn*Qn)*Le)))+Math.floor(sn)*Le),hi=(_t+rn)*4;u[hi]=U[_n],u[hi+1]=U[_n+1]*.88,u[hi+2]=U[_n+2],u[hi+3]=255}}continue}for(let Fe=0,ke=D*l;Fe<l;Fe++,ke++){let Je=ke*4,It=ae?((ke*23^(ke>>5)*117)&15)-7:0;u[Je]=we+It,u[Je+1]=te+It,u[Je+2]=$+It,u[Je+3]=oe.userData.portrait?0:255,m[ke]=oe.userData.indoor?0:ve}}if(oe.userData.indoor){oe.traverseVisible(D=>{D.isMesh&&Be(D,D.matrixWorld,D.material.color)}),s.putImageData(h,0,0);return}x||(x=[],oe.traverse(D=>{if(D.isInstancedMesh)for(let ee=0;ee<D.count;ee++)D.getMatrixAt(ee,b),D.getColorAt(ee,M),x.push([D,b.clone(),M.clone()]);else D.isSprite&&d.push(D)}));for(let D=0;D<x.length;D++){let ee=x[D],ae=ee[1].elements,we=(ae[12]-I.position.x)**2+(ae[14]-I.position.z)**2;we<2600&&(l>480||we<145||ee[1].getMaxScaleOnAxis()>.36)&&Be(ee[0],ee[1],ee[2])}se&&(r=se,o?(o.set(u),a.set(m)):(o=u.slice(),a=m.slice()))}oe.traverseVisible(de=>{de.isMesh&&!de.isInstancedMesh&&(de.material.isMeshStandardMaterial||de.userData.prop)&&Be(de,de.matrixWorld,de.material.color)});let ge=oe.userData.show||0;if(ge){let de=parseInt(oe.userData.sequence||0)*.013,A=oe.userData.tint;for(let y=0;y<l;y++){let U=(y-l*.5)/c+(oe.userData.pan||0)*.5,W=c*(.47+.09*Math.sin(U*6+de)+.033*Math.sin(U*17-de)),Y=(.72+.14*Math.sin(U*144+de)+.14*Math.sin(U*79-de))*ge;for(let H=0,Se=y;H<c;H++,Se+=l){let re=Se*4,xe=1-ge*(m[Se]?.64:.84);if(u[re]*=xe,u[re+1]*=xe,u[re+2]*=xe,m[Se]||H>=We)continue;let Ae=(W-H)/c,Q=Y*Math.max(0,Math.min(1,(Ae+.04)*24))*Math.exp(-Math.max(0,Ae)*6),ue=Y*Math.exp(-Math.abs(Ae-.24-.04*Math.sin(U*9-de))*21),Le=(y*18583^H*29377)%671===0?190*ge:0;u[re]+=Le+(A?177:21)*Q+123*ue,u[re+1]+=Le+(A?81:241)*Q+48*ue,u[re+2]+=Le+(A?249:162)*Q+210*ue}}}s.putImageData(h,0,0),s.globalAlpha=1-.8*ge;for(let de of oe.children){if(!de.userData.shadow||!de.visible||!de.isMesh||!de.material.transparent||!de.geometry.parameters?.width)continue;_.copy(de.position).project(I);let A=(1+_.x)*l*.5,y=(1-_.y)*c*.5;if(_.z>=1||A<0||A>l||y<We||y>c)continue;let U=(y-We)*Math.cos(he)/I.position.y,W=de.userData.shadow;if(Ue||U>me*1.64||!W&&m[Math.floor(y)*l+Math.floor(A)]>U/me*1.26)continue;s.save(),s.translate(A,y),s.scale(de.geometry.parameters.width*U,Math.max(.5,de.geometry.parameters.height*U*U*I.position.y/me));let Y=s.createRadialGradient(0,0,0,0,0,.48);Y.addColorStop(0,W?"#10192fc4":de.material.color.r>.4?"#ffb64a61":"#1b284a77"),Y.addColorStop(1,"#12304400"),s.fillStyle=Y,s.fillRect(-.5,-.5,1,1),s.restore()}function Ie(de){_.copy(de.position).project(I);let A=(_.x+1)*l*.5,y=(1-_.y)*c*.5;if(!(_.z<1&&A>0&&A<l&&y>0&&y<c))return;let U=ie[3]*de.position.x+ie[7]*de.position.y+ie[11]*de.position.z+ie[15];if(!(U<.2||U>40||m[Math.floor(y)*l+Math.floor(A)]>1/(U-.24)))return[A,y,me/U]}s.globalCompositeOperation="lighter";for(let de of d){let A=Ie(de);if(!A)continue;let[y,U,W]=A,Y=W*de.scale.x*.47,H=s.createRadialGradient(y,U,0,y,U,Y);H.addColorStop(0,"#ff993d5e"),H.addColorStop(1,"#ff853400"),s.fillStyle=H,s.fillRect(y-Y,U-Y,Y*2,Y*2)}s.globalCompositeOperation="source-over",s.globalAlpha=1;for(let de of oe.children)if(de.isMesh&&de.material.map&&de.material.map.image.width===768&&de.geometry.parameters.width<10){let A=Ie(de);if(!A)continue;let[y,U,W]=A,Y=Math.min(l*.86,de.geometry.parameters.width*W);s.drawImage(de.material.map.image,y-Y/2,U-Y*.075,Y,Y*.15)}}return{setPixelRatio(){},setSize(oe,I){n.width=oe,n.height=I,Ee(oe,I,880)},render(oe,I){let[Ue,ie,me,he,We,se,ge,Ie,de,A]=e(),y=oe.userData.frame||[oe.userData.rev,Ue,ie,me,he,ge,ge?Math.round(de*20):0].join("|"),U=performance.now(),W=[Ue,ie,me,he,ge,oe.id,oe.userData.flight?"air":""].join("/");W!==Ke&&(L=U,Ke=W),y+=":"+oe.userData.sequence+":"+(oe.userData.people||0)+":"+(oe.userData.ready||0);let Y=oe.userData.flight?oe.userData.frame?.startsWith("cover")?1850:900:oe.userData.portrait?1200:U-L<230?540:1100;if(Math.abs(Math.max(l,c)-Math.min(Math.max(n.width,n.height),Y))>2&&Ee(n.width,n.height,Y),p!==y&&(et(oe,I,ge),p=y),oe.userData.portrait&&t.clearRect(0,0,l,c),t.drawImage(i,0,0,n.width,n.height),!oe.userData.indoor){t.fillStyle="#ffffffad";for(let H=0;H<290;H++){let Se=1+H%3*.57;t.fillRect((H*179+Math.sin(Ie+H)*18+n.width)%n.width,(H*317+Ie*(14+H%25))%n.height,Se,Se)}}}}}var as={1:["Light the square","Aino","The tree is ready. Can you light the three garlands?","tree",["Light lower branches","Light middle branches","Light the crown","Hang ornament & light the star"],"The lights are on. Come and see the tree from the square."],2:["Train a husky","Olli","This is Lumi. Let her sniff your hand first.","dog",["Offer a hand","Ask for a paw","Give a biscuit","Clip on the harness"],"Lumi knows the forest trail. Shall we go?"],3:["Build a snowmobile","Otso","The mechanics have laid out the parts. Let\u2019s assemble your miniature snowmobile.","motor",["Fit skis","Mount the engine","Fit a red seat","Turn on headlights"],"Ready for the snow. The lights are working."],10:["Care for a bunny","Mia","Pip has been playing in the hay. Help me settle her in.","bunny",["Stroke her ears","Brush her coat","Offer a carrot","Tuck her in"],"Pip is sound asleep. Thank you for looking after her."],11:["Find the northern lights","Eeli","Trace the lights here, then join me at the forest lookout.","sky",["Set the horizon","Add stars","Emerald lights","Violet lights"],"The sky is clear. Watch the lights from the clearing."],13:["Make a hot chocolate","Eeva","Let\u2019s warm your hands. Pick a mug, then we\u2019ll make the cocoa.","mug",[["Berry mug","Pine mug"],"Pour cocoa","Add cream","Sprinkle cinnamon"],"Your hot chocolate is ready."],14:["Cook by the fire","Ari","The cedar plank is ready. Help me make a fireside supper.","fish",["Arrange the logs","Light the fire","Grill the salmon","Finish with lemon"],"Golden edges, warm centre. Supper is served."],16:["Bake gingerbread","Mrs. Claus","I saved some dough for you. What shape should we bake?","bake",[["Heart cookies","Star cookies"],"Bake the batch","Pipe white icing","Add sugar pearls"],"A Christmas batch just for you."],19:["Build a log cabin","Sofia","See the joints in the timbers? Build a little model of this cottage with me.","house",["Lay the logs","Add the gables","Set the roof","Light the windows"],"Your miniature Roosevelt Cottage is complete."],20:["Order ice cream","Nea","Welcome to my ice cream counter! Would you like to hear about our flavours?","cream",["Ask about flavours",["Cloudberry","Bilberry","Vanilla","Chocolate"],["Waffle cone","Sundae cup"],["Berry sauce","Chocolate curls","No topping"],"Place order","Take ice cream"],"Enjoy your ice cream! It\u2019s yours to carry outside."],21:["Design a scarf","Anni","Cold outside? We can knit a striped scarf before you go.","scarf",[["Ruby wool","Blue wool"],["Cream stripe","Gold stripe"],"Weave the ends","Add tassels"],"Your scarf is finished."],22:["Decorate a cabin","Vilja","Your little holiday cabin is waiting for its Christmas decorations.","lodge",["Light the hearth","Put up the tree","Hang baubles","Stack presents"],"That looks like a good place to spend Christmas."],25:["Wrap a present","Kerttu","Let\u2019s wrap something special for the workshop.","gift",[["Red paper","Green paper"],["Gold ribbon","Ivory ribbon"],"Tie a bow","Attach a tag"],"For you, with love from Lapland."],27:["Sort and stamp a letter","Aada","A letter has arrived from Santa’s desk. Can you find the one with the round wax seal?","post",["Check the mail tray",["Blue snowflake","Round wax seal","Red star"],["Polar bear stamp","Fir tree stamp"],"Press postmark","Open the letter"],"It\u2019s addressed to you."],28:["Meet Santa","Santa","Come warm up by the fire. What\u2019s on your Christmas list?","santa",[["A snowy day","A long hug","A trip together"],"Fold my wish","Seal with wax","Hang on the tree"],"One wish tucked safely away. Merry Christmas."],29:["Pet and feed Jongi"],30:["Make a pizza","Leo","You\u2019re the chef. Let\u2019s shape some dough and choose a topping.","pizza",["Stretch dough","Spread tomato","Scatter mozzarella",["Basil","Mushrooms"],"Bake pizza"],"Hot from the oven!"],35:["Carve an ornament","Onni","This piece of birch will become your own painted keepsake.","craft",[["Fir tree","Little heart"],"Sand the edges",["Paint crimson","Paint teal"],"Thread gold cord"],"The last touch is a gold loop for the tree."],37:["Build a snowman","Ilmi","I\u2019ve brought fresh snow from the hill. Let\u2019s make a friend for Jongi.","snow",["Roll the base","Add a snowball","Make a face",["Red hat","Green hat"]],"A new resident of Snowman World!"],52:["Pack the sleigh","Niko","The runners are ready. Help me load the parcels before Santa leaves.","sled",["Fit the seat","Stack the parcels","Fasten the straps","Ring the bell"],"The sleigh is ready for takeoff."]},qp=["Cloudberry \u2022 tart and golden","Bilberry \u2022 sweet forest berries","Vanilla \u2022 soft and creamy","Chocolate \u2022 rich dark cocoa"],Yp={1:["","The lowest string is glowing. Try the one just above it.","Almost there. One more string around the top.","That last light is yours."],2:["","See those ears? She\u2019s listening. Try asking for a paw.","Good girl, Lumi! That deserves a treat.","Let\u2019s get her ready for the trail."],3:["","The runners look straight. What goes between them?","Now you need somewhere to sit.","Let\u2019s see if the headlights work."],10:["","She likes a scratch just behind her ears.","All brushed. Did you bring her favourite snack?","She\u2019s getting sleepy. Let\u2019s get her warm."],11:["","First, a few pinpricks of light.","Let\u2019s try a ribbon of green over the trees.","Now for the rarer colour."],13:["","I\u2019ve warmed the mug for you.","There\u2019s room for a generous swirl on top.","Just a pinch. It smells like Christmas."],14:["","A spark should do it.","I\u2019ll watch the fire. You put the salmon on.","Something bright to finish?"],16:["","Into the oven they go.","The edges are turning golden. Ready for icing?","The little pearls are yours to sprinkle."],19:["","The two end walls support the roof.","Let\u2019s get the roof on before it snows again.","A warm light in every window?"],20:["","","Would you like a cone or a cup?","How about a little something on top?"],21:["","Which colour should we weave between the stripes?","Now tuck the loose ends into the wool.","I think it needs a little fringe."],22:["","There\u2019s a spot for a pine by the door.","I found a box of red ornaments in the attic.","Something is missing under that tree."],25:["","Which ribbon goes with your paper?","Hold the knot while I pull the loops through.","I know exactly whose name goes on this."],27:["","","Choose a special Arctic Circle stamp.","Press down firmly. The postmark only goes on once."],28:["","I\u2019ll keep that wish between us.","Here\u2019s a little red wax.","Choose a branch where the elves won\u2019t find it."],29:[],30:["","A spiral of tomato, all the way to the edge.","Go on, there\u2019s no such thing as too much cheese.","What\u2019s going on top?","One turn in the hot oven should do it."],35:["","Smooth the rough edges with the grain.","Pick your paint.","One last loop to hang it up."],37:["","That\u2019s a sturdy base. Now for a head.","Two pieces of coal and a very small carrot.","Which hat suits our friend?"],52:["","Let\u2019s balance these parcels on the runners.","Pull those straps tight.","Give the bell a ring and tell Santa we\u2019re ready."]};var ba={1:"Christmas tree",2:"Lumi the husky",3:"Snowmobile",10:"Pip the bunny",11:"Northern lights",13:"Hot chocolate",14:"Fireside salmon",16:"Gingerbread",19:"Log cottage",20:"Ice cream",21:"Winter scarf",22:"Holiday cabin",25:"Wrapped present",27:"Polar post",28:"Christmas wish",29:"Jongi",30:"Christmas pizza",35:"Birch ornament",37:"Snow friend",52:"Santa\u2019s sleigh"};function Bc(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Zp({calf:n,show:e,at:t,stamps:i}){let s="lapland.creations.v1",r=new Map,o=new Map,a=!0;function l(_,b){return _+"-"+b.join("")}function c(_,b,C=!1){if(!ba[_]||!Array.isArray(b))return;let M=l(_,b);if(!C)for(let[P,L]of r)L.i===_&&L.old&&(r.delete(P),o.delete(P));let v={i:_,c:b.slice(),old:C,key:M};return r.set(M,v),v}try{for(let _ of JSON.parse(localStorage.getItem(s)||"[]"))c(_.i,_.c,_.old)}catch{a=!1}for(let _ of i)if(![...r.values()].some(b=>b.i===_)){let b=(as[_]?.[4]||[]).map((C,M)=>_===27&&M===1?1:0);c(_,b,!0)}function h(_,b=[]){let C=c(_,b);try{localStorage.setItem(s,JSON.stringify([...r.values()])),a=!0}catch{a=!1}return C}function u(_){return _.old?"Earlier visit \xB7 sample design":(as[_.i][4]||[]).flatMap((C,M)=>Array.isArray(C)?[C[_.c[M]]]:[]).join(" \xB7 ")||t(_.i).name}let m=Bc(1,1),p=Oc(m,()=>[]),x=0;function g(_,b){let C=new $e,M=new yi;if(_.i===29){let O=n.clone(!0);O.position.set(0,0,0),O.visible=!0,O.children[1].visible=!1,O.children[0].rotation.set(0,0,.09),O.children[0].position.y=1.6,C.add(O)}else{let O=as[_.i];os(C,O[3],O[4].length,_.c),C.remove(C.children[0])}M.add(C),M.userData={indoor:!0,portrait:!0,frame:"portrait"+ ++x};let v={30:.88,14:.45,27:.06,11:.04,29:.06,21:.12}[_.i]??.21;C.rotation.set(v,_.i===27?0:-.13,0);let P=new ii().setFromObject(C,!0),L=P.getCenter(new F),G=P.getSize(new F);C.position.sub(L);let N=new Vt(33,1,.02,80);N.position.z=Math.max(G.x,G.y)*2.02+G.z*.4,p.setSize(b,b),p.render(M,N);let V=Bc(b,b),B=V.getContext("2d"),K=B.createRadialGradient(b*.5,b*.44,0,b*.5,b*.44,b*.74);K.addColorStop(0,"#417179"),K.addColorStop(1,"#0a2339"),B.fillStyle=K,B.fillRect(0,0,b,b),B.fillStyle="#fff3c887";for(let O=1;O<85;O++)B.beginPath(),B.arc(b*(O*139%331)/331,b*(O*67%149)/149,b*(9e-4+O%4*63e-5),0,Math.PI*2),B.fill();return B.shadowColor="#07111ec0",B.shadowBlur=b*.04,B.shadowOffsetY=b*.023,B.drawImage(m,0,0),V}function d(_){let b=Bc(1080,1360),C=b.getContext("2d");return C.fillStyle="#fff5dd",C.fillRect(0,0,b.width,b.height),C.drawImage(g(_,1020),30,30),C.textAlign="center",C.fillStyle="#87372e",C.font="bold 24px sans-serif",C.fillText("CHRISTMAS LAPLAND   \u2726   CHRISTMAS 2026",540,1113),C.font="68px Georgia",C.fillStyle="#1b3540",C.fillText(ba[_.i],540,1200,990),C.font="34px Georgia",C.fillText(u(_),540,1262,970),C.font="italic 29px Georgia",C.fillText("Greetings from Rovaniemi",540,1320),b}let f;function S(_,b,C){f&&URL.revokeObjectURL(f);let M=atob(_.toDataURL("image/png").split(",")[1]),v=new Uint8Array(M.length);for(let G=0;G<M.length;G++)v[G]=M.charCodeAt(G);let P=new File([v],C+".png",{type:"image/png"});f=URL.createObjectURL(P);let L={"My collection":R};navigator.canShare?.({files:[P]})&&(L["Share picture"]=async()=>{try{await navigator.share({files:[P],title:b})}catch{}}),e(b,'<img id="shot" alt="Your Lapland keepsake" src="'+f+'"><a id="saveArt" download="'+P.name+'" href="'+f+'">Download picture</a><p style="font-size:13px;margin:3px">You can also press and hold the picture to save it.</p>',L,"Christmas 2026")}function T(_){S(d(_),ba[_.i],"Lapland-"+_.key)}function w(){let _=[...r.values()],b=Math.min(4,Math.ceil(Math.sqrt(_.length))),C=Math.ceil(_.length/b),M=Math.min(700,Math.floor(7200/(C*1.21)),Math.floor(Math.sqrt(14e6/(b*C*1.28)))),v=M*b,P=Math.ceil(1.2*M),L=Math.ceil(v*.145),G=Bc(v,L+P*C+20),N=G.getContext("2d");N.fillStyle="#fff4dc",N.fillRect(0,0,v,G.height),N.textAlign="center",N.fillStyle="#103746",N.font="italic "+Math.floor(v*.068)+"px Georgia",N.fillText("Christmas Lapland",v/2,L*.58),N.font="bold "+Math.floor(v*.019)+"px sans-serif",N.fillStyle="#8a332d",N.fillText("CHRISTMAS 2026   \u2726   MY KEEPSAKES",v/2,L*.865),_.forEach((V,B)=>{let K=B%b*M,O=L+Math.floor(B/b)*P;N.drawImage(g(V,M),K+M*.026,O,M*.948,M*.948),N.fillStyle="#153647",N.font=Math.floor(M*.071)+"px Georgia",N.fillText(ba[V.i],K+M/2,O+M*1.035,M*.96),N.font=Math.floor(M*.041)+"px sans-serif",N.fillText(u(V),K+M/2,O+M*1.107,M*.95)}),S(G,"My Lapland memories","Christmas-Lapland-collection")}function R(){let _=r.size?"Tap a keepsake to save its picture.":"Finish an activity to collect your first keepsake.";[...r.values()].some(C=>C.old)&&(_+=" Earlier visits show a sample until you make the item again."),a||(_+=" Storage unavailable. Download before leaving."),e("My keepsakes","<p>"+_+'</p><div id="collection"></div>',r.size?{"Save all in one picture":w}:{},r.size+" collected");let b=document.getElementById("collection");for(let C of[...r.values()].reverse()){o.has(C.key)||o.set(C.key,g(C,246).toDataURL("image/jpeg",.91));let M=document.createElement("button"),v=document.createElement("img"),P=document.createElement("span");v.src=o.get(C.key),v.alt=u(C),P.textContent=ba[C.i]+(C.old?" \xB7 sample":""),M.append(v,P),M.onclick=()=>T(C),b.append(M)}}return{collect:h,single:T,open:R,sheet:w,keepsake:d}}var Jy=[["Central Square",810,258],["Husky Park",1039,281],["Arctic Circle Snowmobile Park",905,340],["Santa\u2019s Snowtubing",1187,263],["Nova Skyland Aurora Suites",791,500],["Santa\u2019s Luxury Boutique Villas",774,440],["Aurora Horses",1266,123],["Northern Adventures",1078,166],["Santa\u2019s Husky Rides",1120,170],["Santa\u2019s Pets",958,306],["Glass Resort",940,422],["Restaurant Gallis",890,479],["Lapland Restaurant Kotahovi",820,347],["Santa\u2019s Salmon Place",1028,310],["Icebreaker Sampo meeting point",515,364],["Mrs. Santa Claus Christmas Cottage",853,360],["Nova Skyland Hotel",861,447],["Santa Claus Safaris",1100,354],["Roosevelt Cottage",745,236],["Xmas Boulevard",810,233],["Holiday Village Reception",705,333],["Holiday Village Cottages",641,411],["Holiday Village Suites",295,396],["Santa\u2019s Cuisine",588,403],["Christmas House",665,301],["Elf Clubhouse",543,329],["Santa Claus Main Post Office",730,280],["Santa Claus Office",800,309],["Santa Claus Reindeer",792,347],["Piparina\u2019s Restaurant",915,265],["Safartica meeting point",969,257],["All About Salmon",723,243],["Arctic Circle Pizza & Burger",941,204],["Santa\u2019s Igloos Arctic Circle",1205,118],["Marttiini",744,288],["ST1",670,193],["Snowman World",751,376],["Sunny Safari",740,260],["Wild Nordic",885,206],["Santa\u2019s Motor Park",945,95],["Kuru Kitchen & Bar",816,431],["Musher\u2019s Tavern",1025,273],["Wild Nordic meeting point",906,123],["Elves Hotels Napapiiri",1252,293],["Holiday Village Igloos",1290,269],["Superior Cabins",1235,328],["Piparina Day Cabins",925,283],["Snowhotel Sales Point",881,277],["Holiday Village Food Market",629,316],["Lapland Royal Adventures",258,358],["Santa\u2019s Trail",405,421],["Santa Claus Sleigh Flight VR",752,317]],Jp=Jy.map(([n,e,t],i)=>({name:n,id:i+1,x:(800-e)*.32,z:(270-t)*.32}));var Tn,Sa,ku;function zu(n,e,t,i,s="sine",r=.014){let o=Tn.createOscillator(),a=Tn.createGain();o.type=s,o.frequency.value=n,o.connect(a),a.connect(Sa),a.gain.setValueAtTime(1e-5,e),a.gain.linearRampToValueAtTime(t,e+r),a.gain.exponentialRampToValueAtTime(1e-5,e+i),o.start(e),o.stop(e+i+.01)}var Ui={on:!1,set(n){if(globalThis.AudioContext){if(!Tn){Tn=new AudioContext,Sa=Tn.createGain(),Sa.connect(Tn.destination),ku=Tn.createBuffer(1,Tn.sampleRate*.33,Tn.sampleRate);let e=ku.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Tn.resume().catch(()=>{}),this.on=n,Sa.gain.setTargetAtTime(+n,Tn.currentTime,.018)}}};function kc(n){Ui.on&&zu(n,Tn.currentTime,.051,1.4)}function $p(n,e){if(!Ui.on)return;let t=Tn.currentTime+.57;n&&(zu(1370+60*e,t-.28,.019,.44),zu(2370,t-.245,.01,.27));for(let i=0;i<12+4*e;i++){let s=t+i*.016+Math.random()*.018,r=i===0?.245:.02+Math.random()*.086,o=Tn.createBufferSource(),a=Tn.createBiquadFilter(),l=Tn.createGain();o.buffer=ku,a.type="bandpass",a.frequency.value=i===0?410:650+Math.random()*(n?1300:3200),a.Q.value=.89,l.gain.setValueAtTime((n?.069:.18)*(i%5===0?1:.41),s),l.gain.exponentialRampToValueAtTime(1e-4,s+r),o.connect(a),a.connect(l),l.connect(Sa),o.start(s,Math.random()*.05,r)}}function Qp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Yt,c=0;for(let h=0;h<n.length;++h){let u=n[h],m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let m=0;m<n.length;++m){let p=n[m].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=n[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][m]);let x=jp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function jp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Kt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let m=0,p=h.count;m<p;m++)for(let x=0;x<t;x++){let g=h.getComponent(m,x);a.setComponent(m+u,x,g)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Vc=[[-36.35,.08,.11,2],[-35,.64,.59,2],[-32,1.13,1,1.87],[-29,1.74,1.72,1.53],[-26,2.46,2.77,1.06],[-22,3.14,3.67,.46],[-18,3.5,4.1,.1],[-15,3.57,4.2,0],[20,3.57,4.2,0],[24,3.53,4.16,-.02],[27,3.37,4.04,-.08],[29,3.06,3.89,-.17],[30,2.91,3.63,-.34],[31,2.71,3.36,-.54],[32,2.49,2.93,-.83],[33,2.19,2.41,-1.23],[34,1.91,1.89,-1.48],[35,1.55,1.45,-1.57],[36,.89,.77,-1.65],[36.36,.35,.33,-1.67],[36.38,.01,.01,-1.67]],zc=16447990,wa=10815784,Ta=1121582,ls=10727355,em=1185826,tm=16237425;function nm(n,e){let t=Vc.findIndex(a=>a[0]>=n),i=Vc[t-1],s=Vc[t],r=(n-i[0])/(s[0]-i[0]),o=a=>i[a]+r*(s[a]-i[a]);return o(1)*Math.sqrt(Math.max(0,1-((e-o(3))/o(2))**2))}function im(){let n=new $e,e=new $e,t=new $e,i=new Map;n.add(e,t);function s(c,h,u,m=0,p=0,x=0){i.has(u)||i.set(u,new Pt({color:u,roughness:u===ls?.29:.49,metalness:u===ls?.32:.05}));let g=new rt(h,i.get(u));return c.add(g),g.position.set(m,p,x),g}function r(c,h,u,m,p,x,g,d){return s(c,new Ot(x,g,d),h,u,m,p)}function o(c,h,u,m,p,x){let g=new sa(u.map(([S,T])=>new Ve(T,S)),32),d=g.attributes.position;for(let S=0;S<d.count;S++){let[,T,w=T,R=0]=u[S%u.length];d.setX(S,d.getX(S)*w/T-R)}g.computeVertexNormals();let f=s(c,g,h,m,p,x);return f.rotation.z=-Math.PI/2,f}o(n,zc,Vc,0,0,0);function a(c,h,u,m,p,x,g=0,d=1,f=.036){let S=new bn(1,1,d,2),T=S.attributes.position;for(let w=0;w<T.count;w++){let R=.5+c*T.getX(w),_=u+(m-u)*R,b=p+(x-p)*(.5+T.getY(w))+g*R;T.setXYZ(w,_,b,c*(nm(_,b)+f))}S.computeVertexNormals(),s(n,S,h)}function l(c,h,u,m=!1){let p=new Ot(1,1,1,1,1,h.length-1),x=p.attributes.position;for(let g=0;g<x.count;g++){let[d,f,S,T,w]=h[Math.round((x.getZ(g)+.5)*(h.length-1))],R=S+(x.getX(g)+.5)*(f-S);m?x.setXYZ(g,R,d,-x.getY(g)*w):x.setXYZ(g,R,T+x.getY(g)*w,c*d)}if(c<0){let g=p.index.array;for(let d=0;d<g.length;d+=3)[g[d],g[d+1]]=[g[d+1],g[d]]}p.computeVertexNormals(),s(n,p,u)}l(1,[[2,-19,-34.2,0,1.22],[5,-23,-34.8,0,.9],[10,-27.2,-35.1,0,.65],[16.55,-32.3,-35.65,0,.26]],wa,!0);for(let c of[-1,1]){for(let u=0;u<3;u++)r(n,zc,-31.6,10.5,c*.395,.2,4.8,.05).rotation.z=u*Math.PI/3;l(c,[[.2,-23,-34,2,.85],[14.9,-33,-36,3.4,.19]],ls);let h=[[2,10,-14,-2,.99],[8,6,-12,-1.98,.87],[15,1.25,-11.5,-1.46,.65],[26,-6.65,-14,-.05,.4],[36,-13.6,-17.7,1.29,.22],[39.88,-16.3,-18.62,1.94,.12]];l(c,h,13884131),l(c,h.map(([u,m,p,x,g])=>[u,m+.06,m-(m-p)*.087,x,g+.03]),ls);for(let u of[.42,.74,.88])l(c,h.map(([m,p,x,g,d])=>[m,p+(x-p)*u,p+(x-p)*u-.053,g,d+.048]),7437968);l(c,[[39.78,-16,-18.65,1.82,.16],[39.91,-16.82,-18.67,3.29,.09]],wa);for(let[u,m,p]of[[6.5,-3.71,13.25],[-2.14,-2.75,25.1]]){p*=c,r(n,ls,u-1.5,m+1.68,p,5.6,2.17,.56).rotation.z=-.25,o(n,ls,[[-5,.18],[-3.4,1],[-1,1.11]],u,m,p),o(n,wa,[[-3.15,1.26],[-2.8,1.59],[-1.35,1.91],[1.53,1.92],[2.16,1.84]],u,m,p),o(n,ls,[[2.15,1.84],[2.42,1.72],[2.41,1.59],[2.25,1.54]],u,m,p),o(n,em,[[2.26,1.56],[1.92,1.46],[1.91,.01]],u,m,p);for(let x=0;x<20;x++){let g=x*Math.PI/10;r(n,3490130,u+1.96,m+.87*Math.cos(g),p+.87*Math.sin(g),.045,1.21,.11).rotation.x=g+.23}o(n,6779265,[[1.92,.32],[2.19,.21],[2.23,.01]],u,m,p)}a(c,wa,-24,30,-1.36,-1.17,0,80),a(c,tm,-24,30,-1.05,-.99,0,80);for(let u=0;u<2;u++){let m=u?2.04:-.38,p=u?[-16,1,18]:[-21,-11,3,16,26];for(let x=0;x<68;x++){let g=-22+.746*x;if(u&&(g<-19||g>26)||p.some(S=>Math.abs(g-S)<.97))continue;let d=new Bt(1,8,6),f=d.attributes.position;for(let S=0;S<f.count;S++){let T=g+.172*f.getX(S),w=m+.239*f.getY(S);f.setXYZ(S,T,w,c*(nm(T,w)+.055)+.048*f.getZ(S))}d.computeVertexNormals(),s(n,d,x%9===1?6845314:Ta)}for(let x of p){let g=m-.91;a(c,6320260,x-.61,x+.61,g,g+2.03,0,3,.078),a(c,zc,x-.55,x+.55,g+.05,g+1.975,0,3,.108),a(c,Ta,x-.117,x+.117,m+.02,m+.28,0,1,.176),a(c,wa,x-.23,x+.17,m-.27,m-.222,0,1,.177)}}for(let[u,m,p,x]of[[30.9,31.68,-.23,.13],[31.78,32.64,-.1,-.025],[32.75,33.71,-.13,-.21],[33.79,34.25,-.34,-.31]])a(c,Ta,u,m,p-.31,p+.35,x,4,.087);for(let[u,m,p]of[[28,.26,1],[-2,6.18,2],[-5,2.65,3]]){r(e,ls,u,-4.51,c*m,.26,3.51,.26),r(e,4870234,u,-6.07,c*m,p*1.22,.23,.29);for(let x=0;x<p;x++)for(let g of p===1?[0]:[-.31,.31]){let d=u+(x-(p-1)/2)*1.34,f=c*(m+g);s(e,new Mn(.635,.635,.46,16),em,d,-6.065,f).rotation.x=Math.PI/2,s(e,new Mn(.32,.32,.49,14),ls,d,-6.065,f).rotation.x=Math.PI/2}}}r(t,tm,26,-.31,3.63,1.32,2.23,.04),r(t,Ta,26,-.31,3.67,1.19,2.11,.036),r(t,zc,24.69,-.31,3.81,1.24,2.12,.13),r(t,Ta,24.69,.02,3.9,.21,.28,.05);for(let c of[n,e,t]){let h=new Map;for(let u of[...c.children]){if(!u.isMesh)continue;u.updateMatrix(),u.geometry.applyMatrix4(u.matrix),u.removeFromParent();let m=h.get(u.material)||[];m.push(u.geometry),h.set(u.material,m)}for(let[u,m]of h){let g=function(){c.add(new rt(Qp(p),u)),p=[],x=0},p=[],x=0;for(let d of m)x+d.attributes.position.count>1360&&x&&g(),p.push(d),x+=d.attributes.position.count;x&&g()}}return{jet:n,gear:e,door:t}}var Vu=Zt.smoothstep,$y=new Ot,Ea=new Bt(1,24,16),ur=1256263,sm=11801396,rm=16764788,Ky=16775920;function Us(n,e,t=0,i=0,s=0){return n.add(e),e.position.set(t,i,s),e}function Dt(n,e,t,i,s,r,o,a,l=$y,c=!1){let h=Us(n,new rt(l,c?new Rn({color:e}):new Pt({color:e,roughness:.4})),t,i,s);return h.scale.set(r,o,a),h}var fn=[];function go(n){let e=new Pi(n);return e.colorSpace=Nt,e}function om(n){let e=document.createElement("canvas"),t=e.width=n.width,i=n.height;e.height=i*1.5;let s=e.getContext("2d"),r=i*.25;s.drawImage(n,0,0,t,4,0,0,t,r),s.drawImage(n,0,i-4,t,4,0,r+i,t,r),s.drawImage(n,0,r);for(let o of[-1,1]){let a=o<0?r:r+i,l=s.createLinearGradient(0,a-o*r*.65,0,a+o*r*.2);l.addColorStop(0,"#14213b00"),l.addColorStop(1,"#14213b"),s.fillStyle=l,s.fillRect(0,a-o*r*.65,t,o*r*1.65)}fn[4]=go(e)}function am(n){fn[5]=go(n)}function lm(n){fn[0]=go(n)}function cm(n){let e=document.createElement("canvas"),t=e.width=n.width,i=n.height;e.height=i*3;let s=e.getContext("2d"),r=i;s.filter="blur(12px)",s.drawImage(n,0,0,t,20,-25,-25,t+50,r+50),s.drawImage(n,0,i-32,t,32,-25,r+i-25,t+50,r+50),s.filter="none",s.drawImage(n,0,r),s.save(),s.translate(147,r+329),s.transform(1,.094,0,1,0,0),s.fillStyle="#523525",s.fillRect(-2,-3,116,33);for(let o=0;o<6;o++)s.fillStyle="#21191a",s.fillRect(3+o*21,-3,2,33);s.fillStyle="#fff2d2",s.shadowColor="#ffad69",s.shadowBlur=5,s.font="bold 29px sans-serif",s.scale(.93,1),s.fillText("MUMBAI",0,24,122),s.restore();for(let o of[-1,1]){let a=o<0?r:r+i,l=s.createLinearGradient(0,a-o*i*.19,0,a+o*i*.35);l.addColorStop(0,"#121b3100"),l.addColorStop(.37,"#192039c2"),l.addColorStop(1,"#101b30"),s.fillStyle=l,s.fillRect(0,a-o*i*.19,t,o*r)}fn[3]=go(e)}function hm(n){for(let e=1;e<2;e++){let t=document.createElement("canvas");t.width=n.width,t.height=n.height/2,t.getContext("2d").drawImage(n,0,-e*t.height),fn[e]=go(t)}}function jy(){let n=document.createElement("canvas");n.width=1800,n.height=900;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,900);for(let[i,s]of[[0,"#050e29"],[.46,"#174377"],[.63,"#fa907f"],[.68,"#ffdda3"],[.71,"#997c98"],[1,"#161d3f"]])t.addColorStop(i,s);e.fillStyle=t,e.fillRect(0,0,1800,900);for(let i=0;i<1250;i++)e.fillStyle="rgba(255,249,217,"+Math.random()+")",e.fillRect(Math.random()*1800,Math.random()*500,2,2);return e.fillStyle="#ffeec9",e.shadowColor="#ffdfb7",e.shadowBlur=45,e.beginPath(),e.arc(969,252,40,0,7),e.fill(),go(n)}function um(n,e,t,i,s,r){let o=new yi,a=new Vt(48,1,.05,430);o.userData.indoor=!0,o.userData.flight=!0;let l=Dt(o,16777215,0,0,-30,1,1,1,new bn,!0);fn[2]=jy(),l.material.map=fn[2],l.material.userData.surface="sky";let c=Us(o,new ns(16770255,2),6,9,4);o.add(new ts(16775167,9479630,1.63));let{jet:h,gear:u,door:m}=im();o.add(h);let p=Us(o,new $e,26,-6.7,3.55),x=28,g=5.34/x,d=.292;for(let N=0;N<x;N++){let V=g*(x-N);Dt(p,15264234,0,V-.104,N*d,1.93,.204,d),Dt(p,ur,0,V,N*d,1.94,.032,d),Dt(p,14789717,0,V-.026,N*d+.147,1.93,.03,.018);for(let B of[-1,1])N%3===0&&Dt(p,Ky,.955*B,V+.49,N*d,.054,1.06,.054),Dt(p,11253696,B*.955,V-.1,N*d,.085,.43,d)}for(let N of[-1,1]){Dt(p,sm,N*.955,3.79,3.94,.079,.091,9.54).rotation.x=.58;for(let V of[2,11,20])Dt(p,7964820,N*.78,g*(x-V)*.5,V*d,.13,g*(x-V),.13);Dt(p,15199217,N*.78,.19,3.96,.27,.28,7.8)}let f=fo(o,7,12721976,16774095),S=Us(f.root,new $e,-.38,.31,-.22);Dt(S,1660008,0,0,0,.43,.57,.251);for(let N of[-1,1])Dt(S,rm,N*.14,.016,0,.038,.566,.26),Dt(S,ur,N*.14,.397,0,.023,.23,.026),Dt(S,ur,N*.14,-.294,0,.052,.052,.05,Ea);Dt(S,ur,0,.518,0,.31,.038,.055);let T=Us(o,new $e);for(let[N,V,B]of[[28,0,1.25],[-2,6,2.26],[-2,-6,2.26],[-5,2.65,2.72],[-5,-2.65,2.72]])Dt(T,3549490,N,-6.69,V,B,.035,B*.67,Ea);for(let N=0;N<2;N++)Dt(p,2105126,0,.23,1+N*6,1.1,.22,.28,Ea);let w=Us(o,new $e);for(let N=0;N<65;N++)Dt(w,N%2?16106939:13225194,0,-8-N%4,-3-N%7,4+N%5,1+N%3,3,Ea);let R=0,_=0,b=!0,C=[1/0,8.6,4.7,6.2,8,5.4,3.4],M=["Christmas Lapland","All aboard the A380","Goodbye, Mumbai","North to Finland","First steps in the snow","Through the Finnish forest","Merry Christmas"],v=["Mumbai  \xB7  Terminal 2","Chhatrapati Shivaji Maharaj International Airport","BOM  \u2708  RVN","Mumbai  \u2708  Rovaniemi","Rovaniemi  \xB7  Finland","On the road to Santa Claus Village","Arctic Circle  \xB7  Lapland"];function P(N){if(R=N,_=0,N>=C.length){b=!1,n("#journey").hidden=!0,document.body.classList.remove("departing"),i();return}b=!0,document.body.classList.add("departing"),n("#journey").hidden=!1,n("#ticket").hidden=!!N,n("#advance").hidden=!N,n("#flightTitle").textContent=M[N],n("#flightPlace").textContent=v[N],n("#advance").textContent=N===6?"Explore the village":"Next  \u2192",n("#track").hidden=N!==3,n("#journey").classList.toggle("boarding",!N),!r&&N&&n("#journey").animate?.([{boxShadow:"inset 0 0 0 120vmax #0d1b34"},{boxShadow:"inset 0 0 0 120vmax #0d1b3400"}],{duration:430}),L()}function L(){if(!R){n("#progress").style.width="0";return}n("#progress").style.width=(R-1)*100/6+"%"}function G(N){if(!b||(R&&!r&&(_+=N),_>=C[R]&&(P(R+1),!b)))return;let V=r&&R?.5:_/C[R],B=Vu(V,0,1);if(R&&(n("#progress").style.width=(R-1+V)*100/6+"%"),R>=5){t(R,B);return}let K=R===1,O=K||R===4,J=R===3,ce=R===2,ye=innerWidth/innerHeight,Oe=ye<.89;a.fov=O||!R?48:22,a.aspect=ye,a.updateProjectionMatrix();let je=!R&&(Oe&&fn[4]||fn[3]),Ne=Math.tan(a.fov*Math.PI/360);if(h.visible=!je,je){a.position.set(0,0,0),a.rotation.set(0,0,0);let Ue=12,ie=Ue*2*Ne,me=Math.max(.82,ye*1.008),he=me/2,We=innerHeight<511?.79:1-(innerHeight<=720?205:253)/innerHeight,se=Math.min(Oe?.48:.49,We-.158*he);if(l.scale.set(me*ie,he*3*ie,1),l.position.set(0,(.5-se)*ie,-Ue),je===fn[4]){let ge=je.image.width/je.image.height,Ie=Math.max(1.09,ye/ge);l.scale.set(Ie*ge*ie,Ie*ie,1),l.position.y=.015*ie}l.rotation.set(0,0,0),l.material.map=je,p.visible=f.root.visible=w.visible=T.visible=!1,o.userData.frame="cover"+je.id+":"+ye+":"+innerHeight,e.render(o,a);return}let Ke=K?B:1-B,Z=Ke*29*Math.PI,j=Zt.clamp((Ke-.09)/.86,0,1),be=-6.7+5.34*j,Be=12.3-9.1*Ke-.58*Vu(Ke,.93,1),Ee=O?Math.max(7.4,5.75/ye):Math.max(46,99/ye);h.scale.setScalar(O?1:.32),O||(Ee*=.32),O||(Ee*=1.016+.055*B);let et=Ee/(2*Ne);a.position.set(0,ce?1.45:0,et),a.rotation.set(0,0,0),O&&(a.position.set(26+et*.49,be+1.32,Be+et*.87),a.rotation.y=.505);let oe=O?55:et+23,I=2*oe*Ne*Math.max(O?1.21:J?1:Oe?1.48:1.08,ye/2);l.scale.set(2*I,I,1),l.rotation.copy(a.rotation),l.position.set(0,0,-oe).applyQuaternion(a.quaternion).add(a.position),!J&&!O&&(l.position.y+=I*(Oe?.194:.135)-(2.14+1.45)/Ee*2*oe*Ne),O&&(l.position.y+=I*(.1-.113*j)),J&&(l.position.x+=(I-oe*Ne*ye)*(.44-.88*B)),!J&&!O&&(l.position.x+=(I-oe*Ne*ye)*((Oe?.973:.88)-.95*B)),l.material.map=fn[J?5:R===4?1:0]||fn[2],c.color.set(R===4?12378111:16770255),p.visible=O,f.root.visible=O&&Ke<.975,f.root.position.set(26,be+.076+.041*Math.abs(Math.sin(Z)),Be),f.root.scale.setScalar(.96),f.root.rotation.y=K?Math.PI-.08:.13,f.body.rotation.x=K?.135:.036,f.head.rotation.y=.22*Math.sin(Z*.25);for(let{s:Ue,thigh:ie,knee:me,ankle:he,arm:We,elbow:se}of f.limbs){let ge=Ue*Math.sin(Z),Ie=.15+.64*Math.max(0,Ue*Math.cos(Z));ie.rotation.x=ge*.36-Ie*.57,me.rotation.x=Ie,he.rotation.x=-Ie*.41,We.rotation.x=Ue===-1?.22:-ge*.39,se.rotation.x=-.28}S.rotation.x=.14*Math.sin(Z),u.visible=!J&&(!ce||B<.54),u.scale.y=ce?1-Vu(B,.22,.55):1,m.visible=O,h.rotation.set(J?-.12+.19*Math.sin(V*6):0,O?0:J?-1.36+.68*B:-1.31+.62*B,ce?.195*B:J?.074:0,"ZYX"),h.position.set(J?1.24+1.5*B:ce?.78+1.52*B:0,ce?4.1*B:J?.58*Math.sin(5*V):0,0),T.visible=O||ce&&B<.23,T.rotation.y=h.rotation.y,T.scale.copy(h.scale),T.position.x=h.position.x,w.visible=J&&!fn[5],J&&(w.children.forEach((Ue,ie)=>{Ue.position.set((ie*13+100-70*V)%100-50,-Ee*.33-ie%4,-3-ie%7),Ue.scale.set(5+ie%4,Ee*(.08+ie%3*.02),3)}),n("#planeDot").style.left=100*V+"%"),o.userData.frame=["air",R,Math.floor(_*30),fn[0]?.id,fn[1]?.id,fn[5]?.id,ye].join("/"),e.render(o,a)}return n("#board").onclick=()=>{s(),P(1)},n("#advance").onclick=()=>P(R+1),n("#bypass").onclick=()=>{R||s(),P(7)},P(0),{tick:G,cut:P,get active(){return b}}}function fm(n){let e=Us(n,new $e);e.visible=!1,Dt(e,ur,0,-.54,-.75,3,.42,.39),Dt(e,6828835,0,-.375,-.535,2,.044,.035);for(let i of[-1,1])Dt(e,ur,i*.88,0,-.79,.12,2,.18).rotation.z=i*.3;let t=Us(e,new $e,-.113,-.37,-.489);Dt(t,1647415,0,0,0,1,1,1,new ra(.228,.021,12,48)),Dt(t,ur,0,.012,0,.43,.049,.032),Dt(t,3288112,0,0,0,.089,.076,.032,Ea);for(let i=0;i<15;i++){let s=i*.2;Dt(e,i===4?sm:rm,-.118+.118*Math.cos(s),-.419+.113*Math.sin(s),-.545,.006,.018,.008).rotation.z=s-1.57}return{rig:e,place(i,s){e.visible=!0,e.position.copy(i.position),e.quaternion.copy(i.quaternion),t.rotation.z=.11*Math.sin(s*10)}}}function Vi(n,e){let t=new Image;t.onload=()=>{e(t),af()},t.src=n}Vi("parka.webp",yp);Bp();Vi("north.webp",kp);Vi("windows.webp",zp);Vi("spruce.webp",n=>Ou("spruce",n));Vi("sky.webp",n=>Ou("dusk",n));function af(){nt.userData.ready=(nt.userData.ready||0)+1,pe&&pe.sc.userData.revision++}var qu=new Image;qu.onload=()=>{vp(qu),af()};qu.src="./down.webp";var Te=n=>document.querySelector(n),mn=Te("canvas"),gs=mn.getContext("webgl2",{antialias:!0})?new Pc({canvas:mn,antialias:!0}):Oc(mn,()=>[dt,pt,xt,jn,zs,vr,Tt,li,Fi,jc]),nt=new yi,ot=new Vt(68,1,.06,160);gs.setPixelRatio(Math.min(devicePixelRatio,innerWidth>900?1.75:1.38));var dm=2512,ms=()=>(dm=dm*16807%2147483647)/2147483647,kn=Math.PI;nt.fog=new Ko(8492214,.018);nt.add(new ts(12112895,6515877,1.55));var Pn=new ns(16769997,1.38);Pn.position.set(-7,12,6);nt.add(Pn);var wm=gs.isWebGLRenderer===!0,Qy=matchMedia("(pointer:fine)").matches;wm&&(gs.shadowMap.enabled=!0,gs.shadowMap.type=Ll,Pn.castShadow=!0,Pn.shadow.mapSize.setScalar(Qy?2048:1024),Object.assign(Pn.shadow.camera,{near:.4,far:93,left:-28,right:28,top:28,bottom:-28}),Pn.shadow.camera.updateProjectionMatrix(),Pn.shadow.bias=-28e-5,Pn.shadow.normalBias=.035,Pn.shadow.autoUpdate=!1,nt.add(Pn.target));var pm=1/0,mm=1/0;function Tm(){let n=ot.position.x,e=ot.position.z;!wm||Math.hypot(n-pm,e-mm)<9||(pm=n,mm=e,Pn.position.set(n-23,39,e+20),Pn.target.position.set(n,0,e),Pn.target.updateMatrixWorld(),Pn.shadow.needsUpdate=!0)}var Hs=new rt(new Bt(135,48,32),new Wn({side:hn,uniforms:{panorama:{value:On.dusk},time:{value:0},show:{value:0},tint:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec3 v;uniform sampler2D panorama;uniform float time,show,tint;
void main(){vec3 d=normalize(v);float x=atan(d.x,-d.z),y=d.y,t=time*.15;
vec3 c=mix(vec3(.09,.17,.34),vec3(.68,.74,.88),exp(-abs(y+.06)*2.4));
float a=y-.09-.047*sin(x*6.+t)-.022*sin(x*14.-t);
c+=mix(vec3(.01,.13,.09),vec3(.06,.035,.14),smoothstep(-.02,.14,a))*smoothstep(-.04,.01,a)*exp(-max(a,0.)*12.)*(.68+.16*sin(150.*x+t+sin(43.*x))+.12*sin(71.*x-t));
vec2 p=vec2(x,y)*95.;float h=fract(sin(dot(floor(p),vec2(12.3,57.2)))*43758.54);
c+=step(.94,h)*(1.-smoothstep(0.,.115,length(fract(p)-.5)))*.8;
vec2 skyUV=vec2(.43+x/3.14159265,.12+asin(clamp(y,-1.,1.))*1.22);
vec3 polar=pow(texture2D(panorama,vec2(skyUV.x,clamp(skyUV.y,.01,.998))).rgb,vec3(.455));
c=mix(c*.52,polar,1.-smoothstep(.81,1.14,skyUV.y));
if(show>0.){
 c*=1.-.79*show;
 float band=y-.49-.118*sin(x*4.+t)-.044*sin(x*10.-t);
 float ray=.67+.17*sin(x*180.+sin(28.*x)+t)+.16*sin(73.*x-t);
 vec3 emerald=mix(vec3(.08,.94,.62),vec3(.73,.29,1.),tint);
 c+=show*ray*mix(emerald,vec3(.39,.18,.78),smoothstep(.015,.28,band))*smoothstep(-.03,.018,band)*exp(-max(band,0.)*5.);
 c+=show*vec3(.48,.24,.85)*exp(-abs(y-.75-.07*sin(x*6.-t))*16.)*ray;
 c+=show*step(.93,h)*(1.-smoothstep(0.,.09,length(fract(p)-.5)));
 }
gl_FragColor=vec4(c,1.);}`}));nt.add(Hs);var bo=new Ot,_r=new Bt(1,12,8),Zu=new Xn(1,1,12),Hc=new Map,Aa=new qt;function ht(n,e,t,i,s,r,o,a,l=0,c=0){let h=e[0]=="!",u=n.userData.surface||(e===Kn?"powder":n===bo&&!h&&r>.61&&r<15&&a>.095?"pine":""),m=n.uuid+h+u+":"+Math.floor(t/32)+":"+Math.floor(s/32);Hc.has(m)||Hc.set(m,{g:n,lit:h,kind:u,items:[]}),Aa.position.set(t,i,s),Aa.scale.set(r,o,a),Aa.rotation.set(0,c,l,"YXZ"),Aa.updateMatrix(),Hc.get(m).items.push([Aa.matrix.clone(),new Ye(h?e.slice(1):e)])}var Xe=(...n)=>ht(bo,...n),ki=(n,e,t,i,s)=>ht(_r,s,n,e,t,i,i,i),Kn="#edf6ff",us="#632d28",eh="!#ffcd68",lf="!#fff5c4",Fa="#bd2535",qc=document.createElement("canvas");qc.width=qc.height=96;var cf=qc.getContext("2d"),th=cf.createRadialGradient(48,48,0,48,48,48);th.addColorStop(0,"white");th.addColorStop(.32,"#ffffff68");th.addColorStop(1,"#ffffff00");cf.fillStyle=th;cf.fillRect(0,0,96,96);var nh=new Pi(qc);function xs(n,e,t,i,s=.45){let r=new Qo(new Kr({map:nh,color:16750644,opacity:s,transparent:!0,blending:ca,depthWrite:!1}));r.position.set(n,e,t),r.scale.setScalar(i),nt.add(r)}Xe("#bed2f4",0,-.32,0,490,.6,490);var yo=new bn(1,1,4,2);yo.userData={surface:"spruce"};var Gc=yo.attributes.position;for(let n=0;n<Gc.count;n++){let e=Gc.getX(n)+.5,t=Gc.getY(n);Gc.setXYZ(n,e-.5,t*.58-.18*e*e+.035,.09*Math.sin(e*3)-t*.46)}yo.computeVertexNormals();var ih=bo.clone(),La=bo.clone(),dr=bo.clone();ih.userData={surface:"glass"};La.userData={surface:"stone"};dr.userData={surface:"pine"};var ev=["post","bench","bread","room"].map(n=>{let e=bo.clone();return e.userData={surface:n},e}),Gu=new Map;function tv(n){if(!Gu.has(n)){let e=n.clone(),t=e.attributes.uv;for(let i=0;i<t.count;i++)t.setX(i,1-t.getX(i));Gu.set(n,e)}return Gu.get(n)}function Em(n,e,t,i,s){let r=zi.find(c=>Math.abs(c.z-t+1.91)<.15&&Math.abs(c.x-n)<13),o=r?.id===27?0:r?.id===35?1:[16,20,30,14,13].includes(r?.id)?2:3,a=e>2.7?ih:ev[o],l="#ecd6b1";Xe("#321f1a",n,e,t,i+.166,s+.18,.12),ht(n<(r?.x||0)?tv(a):a,"!#fff5e4",n,e,t+.076,i,s,.039);for(let c of[-1,1])Xe(l,n+c*(i+.055)/2,e,t+.104,.064,s+.14,.086),Xe(l,n,e+c*(s+.05)/2,t+.104,i+.134,.062,.09),Xe("#4c2d22",n+c*i*.25,e,t+.118,.024,s,.034);Xe(l,n,e,t+.125,.052,s,.044),Xe(l,n,e+.12*s,t+.126,i,.048,.041),Xe("#38231c",n,e-s*.5-.09,t+.15,i+.32,.104,.32),ht(_r,Kn,n,e-s*.5-.026,t+.2,i*.62,.078,.18),xs(n,e,t+.27,i*1.75,.18)}function gm(n,e,t){ht(La,"#bbbfc9",n,.22,e,4.51,.46,3.85);for(let i of[-1,1]){let s=n+i*2.11;ht(dr,"#873b28",s,1.43,e+1.86,.21,2.88,.221);for(let o=0;o<11;o++)Xe("#af6745",s,.42+o*.22,e+2.006,.18,.177,.094);for(let o=0;o<21;o++){let a=(o+.36)/21,l=i*2.64*a,c=4.97-2.23*a;ht(_r,Kn,n+l,c,e+2.29,.196,.115+.057*Math.sin(13*o+n),.218,-i*.67),o%3===1&&ht(Zu,"#b5dbef",n+l,c-.26,e+2.381,.027,.17+.145*Math.abs(Math.sin(o+n)),.027,Math.PI)}Xe("#e5c8a3",n+i*.528,1.106,e+2.003,.091,2.24,.103);for(let o=0;o<2;o++)ht(dr,t,n+i*.194,.54+o*.854,e+2.031,.328,.692,.054);let r=n+i*.692;Xe("#1a2124",r,1.89,e+2.118,.185,.346,.158),Xe("!#ffcf87",r,1.89,e+2.131,.158,.263,.177),ht(Zu,"#311b1b",r,2.12,e+2.123,.172,.155,.149),xs(r,1.88,e+2.28,1.49,.47)}Xe("#efe0c4",n,2.208,e+2.02,1.236,.132,.145),Xe(Kn,n,2.306,e+2.033,1.28,.092,.25);for(let i=0;i<11;i++)ht(dr,t,n,.458+i*.221,e,4.41,.219,3.7);for(let i=0;i<9;i++)Xe(t,n,2.84+i*.21,e,4.35-i*.48,.22,3.7);for(let i of[-1,1]){Xe("#351c28",n+i*1.26,3.62,e,3.59,.27,4.6,-i*.7),Xe(Kn,n+i*1.26,3.82,e,3.58,.34,4.69,-i*.7);for(let s=0;s<12;s++){let r=n+i*s*.225,o=4.55-s*.19;ki(r,o,e+2.36,.068,s%2?eh:lf),s%3==1&&Math.abs(n)+Math.abs(e)<38&&xs(r,o,e+2.38,.65)}for(let s of[.24,2.58])Xe("#f7ba76",n+i*1.76,s,e+1.9,.76,.1,.13)}ht(La,"#a49086",n+1.26,4.22,e-.7,.56,1.6,.6),Xe(Kn,n+1.26,5.04,e-.7,.72,.2,.74),Xe("#461f21",n,1,e+1.87,1,2,.16),ht(dr,t,n,.94,e+1.97,.8,1.85,.1),Xe("#482d1c",n+.28,.923,e+2.074,.077,.235,.034),ki(n+.28,.963,e+2.125,.044,"#dfa957"),Xe("#be8a4d",n+.201,.959,e+2.126,.18,.032,.038);for(let i=0;i<3;i++)Xe("#382326",n-.399,.38+i*.636,e+2.084,.109,.061,.045);for(let[i,s,r]of[[-1.38,1.42,.51],[1.38,1.42,.51],[0,3.3,.39]])Em(n+i,s,e+1.916,r*1.85,r*2.22);for(let i=0;i<22;i++){let s=i*2*Math.PI/22;ht(yo,"#587955",n+.262*Math.sin(s),1.48+.262*Math.cos(s),e+2.17,.257,.32,.065,-s,0)}for(let i=0;i<16;i++)ki(n+.25*Math.sin(i*.393),1.48+.25*Math.cos(i*.393),e+2.154,.064,i%4?"#164136":Fa);for(let i=0;i<3;i++)Xe("#aa6450",n,.09+i*.12,e+2.68-i*.25,1.54,.16,.55)}var vr=[];var Ht=Math.hypot;function cs(n,e,t,i){vr.push({x:n,z:e,w:t+.28,d:i+.28})}function Wc(n,e,t,i,s,r=0){let o=document.createElement("canvas");o.width=768,o.height=116;let a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,116);l.addColorStop(0,"#3b1812"),l.addColorStop(.28,"#713528"),l.addColorStop(1,"#391911"),a.fillStyle=l,a.fillRect(0,0,768,116);for(let u=0;u<115;u++)a.fillStyle=u%2?"#11040028":"#ffbe890c",a.fillRect(0,u,768,.8);for(let u of[19,749])for(let m of[20,96])a.fillStyle="#c79953",a.beginPath(),a.arc(u,m,4,0,kn*2),a.fill();a.strokeStyle="#edbe73",a.lineWidth=4,a.strokeRect(6,6,756,104),a.textAlign="center",a.fillStyle="#ffecb4",a.font="bold 53px Georgia",a.fillText(n,384,76,690);let c=new Pi(o);c.colorSpace=Nt;let h=new rt(new bn(s,s*.151),new Rn({map:c,side:Yn}));h.position.set(e,t,i),h.rotation.y=r,nt.add(h)}function nv(n,e,t){let i=new Xn(1,1,4);i.rotateY(kn/4),ht(new Mn(1.55,1.7,1,8),"#85332b",n,t/2,e,1,t,1);for(let s=0;s<8;s++){let r=s*kn/4+kn/8;ht(ih,"!#ffdfb7",n+1.48*Math.sin(r),t-.98,e+1.48*Math.cos(r),.85,1.36,.14,0,r);for(let o of[t-1.17,t-.73])Xe(us,n+1.579*Math.sin(r),o,e+1.579*Math.cos(r),.95,.054,.083,0,r);Xe(us,n+1.58*Math.sin(r),t-.98,e+1.58*Math.cos(r),.056,1.41,.062,0,r)}for(let s of[t-1.9,t])ht(new Mn(1,1,1,8),us,n,s,e,1.84,.24,1.84);ht(i,"#252038",n,t+2.14,e,3.99,4.3,3.99),ht(i,Kn,n,t+2.8,e,4.04,5.15,4.04),Xe(us,n,t+5,e,.08,1.2,.08);for(let s=0;s<4;s++)Xe(lf,n,t+5.5,e,.12,s%2?.77:1.12,.12,s*kn/4);xs(n,t+5.5,e,4,.8)}function xm(n,e,t=!1){let i=t?"#474b61":"#855139",s=t?.51:.94;ht(_r,i,n,s,e,.69,.35,.32);for(let r of[-1,1]){for(let o of[-1,1])Xe(i,n+.41*r,s/2,e+.17*o,.105,s,.105);if(ht(Zu,i,n+.58,s+.81,e+.16*r,.108,.31,.11),ki(n+.78,s+.51,e+.17*r,.043,"#171221"),!t){Xe("#633d20",n+.48,s+1,e+r*.24,.06,.94,.06,.34);for(let o=0;o<3;o++)Xe("#633d20",n+.7-.076*o,s+.91+o*.18,e+r*.24,.06,.37,.05,-.87)}}ht(_r,i,n+.48,s+.24,e,.25,.48,.26),ki(n+.62,s+.49,e,.28,i),ki(n+.86,s+.4,e,.175,t?Kn:"#ab795e"),ki(n+1,s+.44,e,.088,us),ki(n-.65,s+.11,e,.15,Kn),Xe(Fa,n+.43,s+.19,e,.39,.11,.57)}var zi=Jp.filter(n=>as[n.id]),Gs=[29,27,20,35,28,2,16,37,11,1],zs=Gs.map(n=>zi.find(e=>e.id===n)),bt=n=>zi.find(e=>e.id===n);bt(20).name="Xmas Boulevard \xB7 Ice Cream";bt(1).x=9;bt(1).z=-9;for(let[n,e]of Object.entries({1:"Village Christmas Tree",2:"Lumi\u2019s Husky Park",11:"Aurora Lookout",16:"Mrs. Claus\u2019 Bakery",29:"Jongi\u2019s Reindeer Farm",35:"Marttiini Workshop",13:"Cocoa Terrace",21:"Winter Knits",25:"Elf Workshop",30:"Piparina\u2019s Pizza"}))bt(+n).name=e;bt(35).x=15;bt(35).z=-10;bt(52).x=18;bt(52).z=-17;bt(13).x=-8;bt(13).z=-26;bt(19).x=18;bt(19).z=12;var pe=null,Si=0;function iv(n,e,t){ht(La,"#c7bcb9",n,.26,e,4.48,.51,3.81);for(let i=2;i<13;i++)ht(dr,i%3?t:"#974535",n,.13+i*.23,e,4.5,.228,3.7);for(let i of[-1,1]){let s=new Ot(4.51,.33,3.11);s.rotateX(.59*i),ht(s,"#452635",n,3.61,e+1.19*i,1,1,1),ht(s,Kn,n,3.77,e+1.19*i,1,1,1);for(let r=0;r<3;r++)Xe(us,n+i*2.16,1.42,e+1.93-r*1.82,.16,2.95,.18);Em(n+i*1.02,1.621,e+1.903,1.104,1.32)}for(let i=0;i<16;i++){let s=n-2.12+i*.28;ki(s,2.72+.07*Math.cos(i*.8),e+2.53,.047,lf),i%4===0&&xs(s,2.7,e+2.53,.4)}for(let i of[-1,1])Xe("#41221d",n+i*2.05,1.4,e+2.46,.17,2.8,.17),Xe("#492b22",n+i*1.78,2.42,e+2.46,.12,.9,.13,i*.68)}for(let n of zi){let{x:e,z:t,id:i,name:s}=n;if(i===1)continue;if(i===29){for(let o=-1;o<=1;o++)xm(e+o*1.9,t);cs(e,t,3,.8),Wc(s,e,2.65,t,4);continue}if([11,34,45,37].includes(i)){for(let o=-1;o<=1;o++){let a=e+o*5;ht(_r,Kn,a,0,t,2.4,2.55,2.4),cs(a,t,2.2,2.2),ht(dr,us,a,.83,t+2.1,1.1,1.75,.5),ht(ih,"!#fffaff",a,1.2,t+2.38,.71,.51,.04),xs(a,1.2,t+2.5,1.53,.5)}Wc(s,e,2.35,t+2.5,4);continue}let r=["#923e24","#96342c","#75482e","#29625e"][i%4];if(gm(e,t,r),cs(e,t,2.37,2.47),[28,25,21,27,16].includes(i)&&nv(e,t,i===28?7:5.3),i===28||i===27||i===20||i===25)for(let o of i===27?[1,2]:i===20?[-2,-1,1,2]:[-2,-1,1]){let a=e+o*4.46;iv(a,t,r),cs(a,t,2.25,2.37)}if(Wc(s,e,2.61,t+2.49,3.36),i===2&&(xm(e-1.7,t+3.35,!0),cs(e-1.7,t+3.35,.9,.45)),!Gs.includes(i)&&i!==3&&cs(e,t+3.6,1.31,.54),[22,23,44,46,17,5,6,47].includes(i))for(let o=1;o<9;o++){let a=e+(o%3-1)*6,l=t-Math.ceil(o/3)*7;zi.some(c=>Ht(a-c.x,l-c.z)<6)||(gm(a,l,r),cs(a,l,2.33,2.47))}}for(let n=0;n<4;n++){let e=12-n*4,t=-1-n*2.1;cs(e,t,.37,.37),Xe("#543931",e,1.9,t,.57,3.8,.57);for(let i of[.25,3.51,4.88])Xe(us,e,i,t,.98,.25,.98);Xe(eh,e,4.18,t,.78,1.16,.78),ht(new Xn(1,1,4),Kn,e,5.47,t,1.05,1.2,1.05,0,kn/4),xs(e,4.18,t,4)}Xe("!#60dfff",6,.012,-4.15,18,.025,.24,0,-.483);Wc("NAPAPIIRI   \u2022   ARCTIC CIRCLE",6,3.5,-4.15,4.87,-.483);function sh(n,e,t,i=!1,s=!1){let r=Math.abs(Math.floor(1e3*n+365*e))+1,o=()=>(r=r*16807%2147483647)/2147483647;Xe("#583932",n,t*.44,e,t*.043,t*.88,t*.043);let a=i?16:s?7:11;for(let l=0;l<a;l++){let c=t*(.15+.83*l/a),h=t*(.315-.285*l/a),u=i?10:s?5:7;for(let m=0;m<u;m++){let p=m*2*kn/u+l*2.4+o()*.35,x=h*(.81+o()*.36),g=n+Math.cos(p)*x*.49,d=e-Math.sin(p)*x*.49,f=c+x*(o()*.11-.05);if(ht(yo,l%3?"#d9e8fc":"#f8faff",g,f,d,x,x*(s?1.93:1.25),x*(s?1.74:1.12),-.04+.24*l/a,p),i){let S=n+Math.cos(p)*x*.91,T=e-Math.sin(p)*x*.91;ki(S,f-.16*x,T,m%3?.053:.091,m%3?"#be9646":Fa)}}}for(let l=0;l<3;l++)ht(yo,Kn,n,t*.936,e,t*.117,t*.125,t*.12,1.3,l*2.094);cs(n,e,(s?.27:.368)*t,.27*t+(s?0:.098*t))}sh(9,-9,8,!0);for(let[n,e,t]of[[-11,-5,6],[12,-15,5],[14,5,6],[-10,3,6],[-16,-9,8],[-13,10,7],[26,-12,6],[32,4,7],[-21,1,6],[-23,-14,8],[24,10,6],[-48,1,7],[-34,-10,6]])sh(n,e,t);for(let n=0;n<13;n++){let e=9+2.25*Math.sin(n*.49),t=-9+2.25*Math.cos(n*.49);Xe(n%2?Fa:"#057b6d",e,.31,t,.63,.62,.63),Xe(eh,e,.31,t,.12,.63,.64)}for(let n=0;n<940;n++){let e=ms()*248-125,t=ms()*123-67;if(Math.abs(e+94)<6||Math.abs(e+32)<4&&t>9||zi.some(s=>Ht(e-s.x,t-s.z)<9)||vr.some(s=>Math.abs(e-s.x)<s.w+2&&Math.abs(t-s.z)<s.d+2)||Math.abs(t)<4||Math.abs(e)+Math.abs(t)<32)continue;let i=3+ms()*8;sh(e,t,i,!1,!0)}var Am=new Float32Array(1152*768);nt.userData.lux=Am;function Yc(n,e,t,i,s){let r=(n+112)*6,o=(e+75)*6;for(let a=Math.max(0,Math.floor(o-i*6));a<Math.min(768,o+i*6);a++)for(let l=Math.max(0,Math.floor(r-t*6));l<Math.min(1152,r+t*6);l++){let c=((l-r)/(6*t))**2+((a-o)/(6*i))**2;c<1&&(Am[a*1152+l]+=s*(1-c)**3)}}for(let n of vr)Yc(n.x,n.z,n.w+2.8,n.d+2.5,-.72);for(let{x:n,z:e,id:t}of zi)if(![1,11,29,37].includes(t)){Yc(n,e+3.55,6,4.8,.51);for(let i of[-1,1])Yc(n+i*1.46,e+2.6,1.73,4.5,.86)}function Ju(n,e,t,i,s,r){let o=new rt(new bn(t,i),new Rn({map:nh,color:s,transparent:!0,depthWrite:!1,opacity:r}));o.rotation.x=-kn/2,o.position.set(n,-.009,e),nt.add(o)}for(let{x:n,z:e}of zi)Ju(n,e,14,12,860497,.98),Ju(n,e+3.43,7.7,7,16760160,.78);for(let[n,e]of[[9,-9],[6,-4],[12,-14],[-11,-5]])Ju(n,e,11,9,1321552,.89);for(let n=0;n<4;n++){Yc(12-n*4,-1-n*2.1,4.35,4.35,.83);let e=new er(16750638,18,6);e.position.set(12-n*4,3,-1-n*2.1),nt.add(e)}On.powder.repeat.set(109,109);var rh=new rt(new bn(490,490),new Pt({map:On.powder,color:11585259,bumpMap:On.powder,bumpScale:.032,roughness:.93}));rh.rotation.x=-kn/2;rh.receiveShadow=!0;rh.position.y=-.018;nt.add(rh);var sv=new Bt(1,6,4);for(let n of[[-4,6,23,2],[-3,3,-37,5],[-5,5,-6,-20],[19,3,40,-4],[-13,-18,-68,-7],[19,-12,21,-25]]){let[e,t,i,s]=n,r=Math.atan2(i-e,s-t),o=Ht(i-e,s-t);for(let a=0;a<o/.54;a++){let l=a*.54/o,c=(a%2?1:-1)*.127,h=e+(i-e)*l+c*Math.cos(r)+.44*Math.sin(a/11),u=t+(s-t)*l-c*Math.sin(r);ht(sv,"#9fb4d1",h,-.015,u,.079,.013,.149,0,r+c)}}for(let n=0;n<4;n++){let e=12-n*4,t=-1-n*2.1;ht(La,"#bcbebf",e,.56,t,1,1.12,1);for(let i of[-1,1])Xe("#34333e",e+.26*i,2.32,t+.32,.08,2.6,.09),Xe("#34333e",e+.2*i,4.2,t+.409,.034,1.1,.05);for(let i of[1.12,3.74,4.14,4.54])Xe("#332634",e,i,t,1,.065,1)}for(let n of[-1,1]){for(let e=0;e<17;e++){let t=26-5*e,i=-94+n*(4.77+.7*Math.sin(e*7+n));sh(i,t,4.4+1.26*Math.cos(e*7+n)),e%3===0&&(Xe(us,-94+n*2.4,.49,t,.105,1,.105),Xe(eh,-94+n*2.4,1,t,.23,.35,.23),xs(-94+n*2.4,1,t,1.45))}Xe("#96aac6",-94+.43*n,-.018,-13,.056,.017,76)}for(let{g:n,lit:e,items:t,kind:i}of Hc.values()){let s=new ea(n,e?new Rn:new oa,t.length);if(i){let r=On[i];i==="powder"&&(r=On.roof),s.material.map=r,s.material.userData.surface=i,i==="spruce"&&(s.material.alphaTest=.41,s.material.side=Yn,s.material.emissiveMap=r,s.material.emissive.set("#4a5166")),(i==="pine"||i==="stone")&&(s.material=new Pt({map:r,bumpMap:r,bumpScale:i==="pine"?.025:.06,roughness:.87}),s.material.userData.surface=i)}t.forEach(([r,o],a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),s.castShadow=!e,s.receiveShadow=!e,nt.add(s)}var hf=new Yt,fs=new Float32Array(1550*3);for(let n=0;n<fs.length;n+=3)fs[n]=ms()*35-17,fs[n+1]=ms()*17,fs[n+2]=ms()*28-13;hf.setAttribute("position",new Kt(fs,3));var oh=new ta(hf,new eo({size:.088,map:nh,transparent:!0,depthWrite:!1}));nt.add(oh);var nn=matchMedia("(prefers-reduced-motion:reduce)").matches,li=0;var xt=0;var _m=0;function Cm(){ot.fov=innerWidth<innerHeight?77:68,ot.aspect=innerWidth/innerHeight,ot.updateProjectionMatrix(),gs.setSize(innerWidth,innerHeight,!1)}onresize=Cm;Cm();function uf(){Te("#still").textContent=nn?"\u25B6":"\u2161",Te("#still").ariaLabel=nn?"Resume animation":"Pause animation"}uf();Te("#still").onclick=()=>{nn=!nn,uf()};function Rm(n){Ui.set(n),Te("#fx").textContent=Ui.on?"Sounds on":"Sounds off",Te("#fx").setAttribute("aria-pressed",String(Ui.on))}var rv=Te("#radio"),ov=window.stopLaplandMusic;Te("#fx").onclick=()=>{rf=!0,Rm(!Ui.on)};var cn=Te("dialog");function Gi(n,e,t={},i="Rovaniemi \xB7 Finland"){To(),Hi(),Te("#stamp").textContent=i,Te("dialog h2").textContent=n,Te("section").innerHTML=e;let s=Te("dialog>div");s.replaceChildren();for(let[r,o]of Object.entries(t)){let a=document.createElement("button");a.textContent=r,a.onclick=o,s.append(a)}cn.open||cn.showModal(),cn.scrollTop=0,Te("dialog>button").textContent=Tt?"Return to the scene":pe?"Back to the counter":"Back to the snow"}function ff(){Nu(Gi,"Rovaniemi · 25 December 2026",Op.main,{},"Merry Christmas")}Te("#letter").onclick=ff;var ai=390,av=228,Ra=new Uint8Array(ai*av),ah=(n,e)=>Math.round((e+68)*2)*ai+Math.round((n+108)*2),wi=n=>n%ai*.5-108,Ti=n=>Math.floor(n/ai)*.5-68;for(let{x:n,z:e,w:t,d:i}of vr)for(let s=Math.ceil((n-t-.255)*2);s<=(n+t+.255)*2;s++)for(let r=Math.ceil((e-i-.255)*2);r<=(e+i+.255)*2;r++)s>=-216&&s<174&&r>=-136&&r<92&&(Ra[ah(s/2,r/2)]=1);var $u=(n,e)=>n>-103&&n<78&&e>-63&&e<37&&!Ra[ah(n,e)];function df(n){let e=new Int32Array(Ra.length),t=[n];e[n]=-1;for(let i=0;i<t.length;i++){let s=t[i];for(let r of[1,-1,ai,-ai,ai+1,ai-1,-ai+1,-ai-1]){let o=s+r;e[o]||!$u(wi(o),Ti(o))||Math.abs(r)!==1&&Math.abs(r)!==ai&&(Ra[s+Math.sign(wi(o)-wi(s))]||Ra[s+Math.sign(Ti(o)-Ti(s))*ai])||(e[o]=s,t.push(o))}}return e}var dt=-5,pt=6,jn=.047;xt=.365;var ym=df(ah(dt,pt));function pf(n,e){let t=1/0,i;for(let s=0;s<ym.length;s++)if(ym[s]){let r=(n-wi(s))**2+(e-Ti(s))**2;r<t&&(t=r,i=s)}return i}for(let n of zs)n.entry=pf(n.x,n.z+(n.id===1?5.5:4.65)),n.ex=wi(n.entry),n.ez=Ti(n.entry);const crowd=[],vendors=[];
function nearbyPeople(visit){
 for(const pos of crowd)visit(pos.x,pos.z);
 for(const v of vendors){
  const {x,z}=v.group.position,angle=v.group.rotation.y,co=Math.cos(angle),si=Math.sin(angle);
  for(const pos of v.spots)visit(x+co*pos.x+si*pos.z,z-si*pos.x+co*pos.z)
 }
}
const localPeople=[];
function refreshPeople(){
 localPeople.length=0;
 nearbyPeople((x,z)=>{if(Math.abs(x-dt)<2&&Math.abs(z-pt)<2)localPeople.push(x,z)})
}
function freeStep(x,z){
 if(!$u(x,z))return false;
 for(let k=0;k<localPeople.length;k+=2){
  const dx=x-localPeople[k],dz=z-localPeople[k+1];
  if(dx*dx+dz*dz<.76*.76&&dx*dx+dz*dz<=(dt-localPeople[k])**2+(pt-localPeople[k+1])**2)return false
 }
 return true
}
function Zc(x,z){
 refreshPeople();
 const count=Math.max(1,Math.ceil(Math.hypot(x,z)/.055));x/=count;z/=count;
 for(let i=0;i<count;i++){
  if(freeStep(dt+x,pt+z)&&$u(dt+x,pt)&&$u(dt,pt+z)){dt+=x;pt+=z;continue}
  if(!$n)for(let k=0;k<localPeople.length;k+=2){
   const a=dt-localPeople[k],b=pt-localPeople[k+1],d=a*a+b*b;
   if(d>.00001&&(a+x)**2+(b+z)**2<.76**2){
    const dot=Math.min(0,(x*a+z*b)/d);
    if(freeStep(dt+x-dot*a,pt+z-dot*b)){dt+=x-dot*a;pt+=z-dot*b;break}
   }
   if(k+2===localPeople.length){if(freeStep(dt+x,pt))dt+=x;if(freeStep(dt,pt+z))pt+=z}
  }
  if($n||!localPeople.length){if(freeStep(dt+x,pt))dt+=x;if(freeStep(dt,pt+z))pt+=z}
 }
}
const blocked=new Uint8Array(Ra.length),parent=new Int32Array(Ra.length),queue=new Int32Array(Ra.length);
const steps=[1,-1,ai,-ai,ai+1,ai-1,-ai+1,-ai-1];
let retryAt=0,stall=0;
function prepareRoad(){
 blocked.set(Ra);
 nearbyPeople((x,z)=>{
  const center=ah(x,z);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const index=center+i+j*ai;
   if((wi(index)-x)**2+(Ti(index)-z)**2<.94**2)blocked[index]=1
  }
 })
}
function landing(target){
 prepareRoad();let best=0,distance=Infinity;
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
  const k=target+i+j*ai;
  if(ym[k]&&!blocked[k]&&i*i+j*j<distance){best=k;distance=i*i+j*j}
 }
 return best
}
function xf(n,e=false){
 const k=landing(n.entry);ci();if(!k)return Mr("That spot is busy. Try again in a moment.");
 dt=wi(k);pt=Ti(k);if(!e){jn=n.id===1?.33:.07;xt=Math.atan2(n.x-dt,pt-n.z)}
 Ni=n;Mr(n.name)
}
function route(dest){
 prepareRoad();parent.fill(0);dn=[];stall=0;retryAt=performance.now()+500;
 const start=ah(dt,pt),goal=dest.entry;
 let head=0,tail=1,end=0,best=Infinity;
 queue[0]=start;parent[start]=-1;
 while(head<tail){
  const u=queue[head++],dist=(wi(u)-wi(goal))**2+(Ti(u)-Ti(goal))**2;
  if(dist<best&&(!blocked[u]||u===goal)){best=dist;end=u;if(!dist)break}
  for(const step of steps){
   let v=u+step;
   if(!ym[v]||blocked[v]||parent[v])continue;
   if(Math.abs(step)>1&&Math.abs(step)!==ai){
    const side=step>0?ai:-ai;
    if(blocked[u+side]||blocked[v-side])continue
   }
   queue[tail++]=v;parent[v]=u
  }
 }
 if(!end||best>(dest.id?4:1.5))return false;
 for(let k=end;k!==start;k=parent[k])dn.push(k);
 dn.reverse();return true
}
function pr(n,e=false){
 cn.close();ci();Hi();if(pe||Tt)return;
 if(e)return xf(n);
 if(!route(n))return Mr("Choose a clear path in the snow");
 $n=n;wo=0
}
function advanceWalk(n){
 let budget=1.95*n;
 while(budget>1e-6&&dn.length){
  const x=wi(dn[0])-dt,z=Ti(dn[0])-pt,d=Math.hypot(x,z);
  if(d<.01){dn.shift();continue}
  const len=Math.min(d,budget);Zc(x*len/d,z*len/d);budget-=len;
  const left=Math.hypot(wi(dn[0])-dt,Ti(dn[0])-pt);
  if(left<.01)dn.shift();
  stall=left>d-len*.3?stall+n:0;
  if(stall>.12&&performance.now()>=retryAt){
   if(!route($n)){ci();Mr("The path is busy. Try another way.")}
   break
  }
 }
 if(!$n)return;
 if(!Ua&&!gt&&!document.pointerLockElement){
  const k=dn[Math.min(5,dn.length-1)],dx=dn.length?wi(k)-dt:$n.x-dt,dz=dn.length?pt-Ti(k):pt-$n.z;
  if(Math.hypot(dx,dz)>.06){let delta=Math.atan2(dx,dz)-xt;xt+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-5*n))}
 }
 if(!dn.length){let target=$n;ci();if(target.id){Ni=target;Mr(target.name)}}
}

var Im=Ap(nt,{bfs:df,nearest:pf,X:wi,Z:Ti,texture:nh}),mf=Gp(nt),zt=new Set,Vs=0,ds=0,So=()=>Gs.every(n=>zt.has(n)),pn={};try{for(let n of JSON.parse(localStorage.getItem("lapland.creations.v1")||"[]"))Gs.includes(n.i)&&(pn[n.i]=n.c);Object.assign(pn,JSON.parse(localStorage.laplandDesigns||"{}"))}catch{}function Pm(n,e){pn[n]=e.slice();try{localStorage.laplandDesigns=JSON.stringify(pn)}catch{}}try{zt=new Set(JSON.parse(localStorage.laplandVisits4||"[]").filter(n=>Gs.includes(n))),Vs=+localStorage.fed||0,ds=+localStorage.pets||0}catch{}var gf=Cp(nt,zi,os,as,pn);function Dm(n){zt.add(n);try{localStorage.laplandVisits4=JSON.stringify([...zt]),localStorage.fed=Vs,localStorage.pets=ds}catch{}}var dn=[],$n=null,hs=[0,0],Dn={},Ni=bt(1),vm=0,wo=0,Oa=Te("#status"),Bn=Te("#act");function Mr(n){Oa.textContent=n,wo=performance.now()+4200}function ci(){$n=null,dn=[],Ua=!1,Jc.hidden=!0}function Lm(n){let e=hs[0]+ +!!Dn.d-+!!Dn.a,t=hs[1]+ +!!Dn.w-+!!Dn.s;(Dn.arrowright||Dn.arrowleft)&&Um(),xt+=n*1.45*(+!!Dn.arrowright-!!Dn.arrowleft);let i=Ht(e,t),s=n*1.42/Math.max(i,1);return[(t*Math.sin(xt)+e*Math.cos(xt))*s,(e*Math.sin(xt)-t*Math.cos(xt))*s,i]}function lh(n){let[e,t,i]=Lm(n),s=dt,r=pt;if(i>.045)ci(),Zc(e,t);else if($n)advanceWalk(n);vm+=Ht(dt-s,pt-r)*6.5;let o=zs.reduce((l,c)=>Ht(dt-c.ex,pt-c.ez)<Ht(dt-l.ex,pt-l.ez)?c:l);Ni=Ht(dt-o.ex,pt-o.ez)<(o.id===1?5:2.45)?o:null,performance.now()>wo&&(Oa.textContent=$n?$n.name+" \xB7 "+Math.ceil(dn.length/2)+" m":Ni?.name||"Explore the village at your own pace");let a=$n?"Stop here":Ni?Ni.id===29?"Pet & feed Jongi":Ni.id===1?"Light the village tree":"Open door \xB7 "+Ni.name:"Walk to "+o.name;Bn.textContent!==a&&(Bn.textContent=a,Bn.onclick=()=>$n?ci():Ni?Jm(Ni):pr(o)),ot.position.set(dt,1.64+(nn?0:.009*Math.sin(vm)),pt),ot.rotation.set(jn,-xt,0,"YXZ"),Hs.position.copy(ot.position),oh.position.set(dt,0,pt),uv()}var Hu=0,Wu=0,mr=Te("#pad");function Hi(){hs=[0,0],Te("#knob").style.transform="",Dn={}}mr.onpointerdown=n=>{mr.setPointerCapture(n.pointerId),mr.onpointermove(n),!pe&&Ht(...hs)>.1&&(ci(),Zc((hs[1]*Math.sin(xt)+hs[0]*Math.cos(xt))*.12,(hs[0]*Math.sin(xt)-hs[1]*Math.cos(xt))*.12))};mr.onpointermove=n=>{if(!mr.hasPointerCapture(n.pointerId))return;let e=mr.getBoundingClientRect(),t=n.clientX-e.left-e.width/2,i=n.clientY-e.top-e.height/2,s=Math.max(34,Ht(t,i));hs=[t/s,-i/s],Te("#knob").style.transform="translate("+t/s*34+"px,"+i/s*34+"px)"};mr.onlostpointercapture=Hi;window.onblur=()=>{Hi(),gt=null};window.onkeydown=n=>{if(!cn.open&&!rv.hidden&&n.key==="Escape"){ov();return}if(cn.open||Tt||Ei?.active)return;if(n.key==="Escape"&&pe){vo();return}if(Ai&&pe)return;let e=n.key.toLowerCase();!n.repeat&&["w","a","s","d","arrowup","arrowdown"].includes(e)&&(Hu=e==="d"?1:e==="a"?-1:0,Wu=e==="w"||e==="arrowup"?1:e==="s"||e==="arrowdown"?-1:0,pe||(ci(),Zc((Wu*Math.sin(xt)+Hu*Math.cos(xt))*.153,(Hu*Math.sin(xt)-Wu*Math.cos(xt))*.153))),Dn[e]=!0,n.key==="ArrowUp"&&(Dn.w=!0),n.key==="ArrowDown"&&(Dn.s=!0),n.key==="Escape"&&ci(),n.key==="e"&&!n.repeat&&!Bn.hidden&&Bn.click()};window.onkeyup=n=>{Dn[n.key.toLowerCase()]=!1,n.key==="ArrowUp"&&(Dn.w=!1),n.key==="ArrowDown"&&(Dn.s=!1)};var gt=null,Ua=!1,Jc=Te("#follow");function Um(){$n&&(Ua=!0,Jc.hidden=!1)}Jc.onclick=()=>{Ua=!1,Jc.hidden=!0};function Nm(n,e){!n&&!e||(Um(),xt+=n,jn=Zt.clamp(jn+e,-1.18,1.25))}document.addEventListener("mousemove",n=>{document.pointerLockElement===mn&&!cn.open&&Nm(n.movementX*.002,-n.movementY*.002)});window.addEventListener("keydown",n=>{!Ei?.active&&!Tt&&!pe&&n.key.toLowerCase()==="m"&&!cn.open&&!Tt&&mn.requestPointerLock?.()?.catch(()=>Mr("Drag to look around"))});function To(){document.pointerLockElement&&document.exitPointerLock()}matchMedia("(pointer:fine)").matches&&Mr("WASD to walk \xB7 Click to go \xB7 Drag to look \xB7 E to interact");var gr=document.createElement("small");gr.id="hands";Te("#talk").append(gr);function Fm(n,e,t){let i=gt?.grip;!pe||!Ai||!i||gt.done||(Wp(pe,i,n,e,t)?(gt.done=!0,gt.moved=!0,ps.children[0]?.click()):gr.style.setProperty("--fill",i.amount*100+"%"))}function ch(){gt=null,gr.style.setProperty("--fill","0%")}mn.onpointerdown=n=>{if(!(gt||document.pointerLockElement||n.button!==0)){if(gt={id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1,touch:n.pointerType==="touch"},pe&&Ai){let e=new tr;e.setFromCamera(new Ve(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ot),gt.grip=Hp(pe,n,e.intersectObject(pe.work,!0).length)}mn.setPointerCapture(n.pointerId)}};function Om(n){if(!gt||gt.id!==n.pointerId||document.pointerLockElement)return;let e=n.clientX-gt.x,t=n.clientY-gt.y;if(!gt.moved&&Ht(e,t)<(gt.touch?7:4)||(gt.moved=!0,gt.x=n.clientX,gt.y=n.clientY,Fm(gt.x,gt.y,0),pe&&(Ai||Si<2.3)))return;let i=gt.touch?Math.min(.008,3.1/innerWidth):.0046;Nm(-e*i,t*i)}mn.onpointermove=Om;mn.onlostpointercapture=mn.onpointercancel=n=>{gt?.id===n.pointerId&&ch()};mn.onpointerup=n=>{if(!gt||gt.id!==n.pointerId)return;Om(n);let e=gt.moved;if(ch(),e||document.pointerLockElement)return;if(pe){if(!Ai&&Si>=2.3)if(n.clientY>innerHeight*.62){let a=Math.min(1.1,(n.clientY/innerHeight-.5)*3);Oi=Zt.clamp(Oi+Math.sin(xt)*a,-1.87,1.87),Jn=Zt.clamp(Jn-Math.cos(xt)*a,.2,3.23)}else Qu();else if(Ai){let a=new tr;if(a.setFromCamera(new Ve(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ot),pe.s.id===20&&pe.n===6&&$t.active&&a.intersectObject($t.rig,!0).length){_f();return}let l=a.intersectObject(pe.work,!0)[0];if(l&&pe.n<pe.story[4].length){let c=pe.work.worldToLocal(l.point.clone()).x;pe.s.id===27&&pe.n===1?ps.children[Math.max(0,Math.min(2,Math.round(c/.355)+1))]?.click():pe.s.id===20&&pe.n===1?ps.children[Math.max(0,Math.min(3,Math.round(c/.236+1.5)))]?.click():ps.children.length===1&&ps.children[0].click()}}return}let t=new tr;t.setFromCamera(new Ve(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),ot);let{x:i,y:s,z:r}=t.ray.direction,o=Math.min(22,1.67/Math.max(.075,-s));for(let a of zs)if(Ht(a.x-dt,a.z-pt)<25&&Ht(a.x-dt,a.z-pt)>0&&((a.x-dt)*i+(a.z-pt)*r)/Ht(a.x-dt,a.z-pt)>.978&&Math.abs(s)<.16&&a.id!==1){Ni===a?Jm(a):pr(a);return}pr({name:"Through the snow",entry:pf(dt+i*o,pt+r*o)})};var Ln=new $e,En=new $e,Ia=new $e,$c=new $e;Ln.add(En,Ia);En.add($c);nt.add(Ln);Ln.visible=!1;function Gt(n,e,t,i,s,r,o,a,l=0){let c=new rt(_r,new Pt({color:e,roughness:.85}));return c.position.set(t,i,s),c.scale.set(r,o,a),c.rotation.z=l,n.add(c),c}var Kc="#956345",Bm="#fff1d4",Ku="#301f20";Gt(Ln,Kc,0,.95,-.55,.46,.53,.94);Gt(Ln,Bm,0,1.16,.02,.36,.63,.39);En.position.set(0,1.6,.25);Gt(En,Kc,0,.12,0,.395,.49,.395);Gt(En,Bm,0,-.105,.245,.342,.272,.34);Gt(En,Ku,0,-.066,.54,.205,.128,.125);var km=[];for(let n of[-1,1]){for(let e of[-1.06,-.08])Gt(Ln,Kc,n*.265,.49,e,.104,.52,.115),Gt(Ln,Ku,n*.265,.095,e,.119,.1,.14);Gt(En,Kc,n*.432,.37,0,.26,.129,.1,n*.51),Gt(En,"#edb698",n*.44,.373,.05,.18,.075,.07,n*.51),km.push(Gt(En,Ku,n*.219,.17,.328,.076,.096,.058)),Gt(En,"white",n*.211,.201,.382,.023,.024,.018),Gt(En,"#d5b996",n*.198,.32,.292,.092,.026,.04,-n*.23),Gt($c,"#b99060",n*.377,.741,-.055,.062,.51,.059,-n*.42);for(let e=0;e<3;e++)Gt($c,"#d2ae81",n*(.31+.14*e),.74+.18*e,-.05,.041,.18,.048,n*.42)}Gt(Ln,Fa,0,1.335,.11,.406,.094,.397);Gt(Ln,"#ffb123",0,1.24,.54,.085,.1,.07);for(let n=0;n<24;n++)Gt(Ia,"#8f963a",ms()*.24-.12,ms()*.11,ms()*.14,.065,.063,.066);var Tt="",Fi=0,jc="",$t=Lp(),Ca=new $e;nt.add(Ca);function zm(){let n=Te("#treat");n.hidden=!$t.active,n.disabled=$t.busy,n.textContent=$t.label||"Enjoy!",pe?.n===6&&pe.s.id===20&&Ai&&Pa()}function _f(){$t.bite()&&($p(!!pn[20]?.[2],$t.count),zm())}function Vm(){if(!Ca.children.length){for(let n=0;n<4;n++)Gt(Ca,"#ffe381",9,8.24,-9,.083,n%2?.45:.69,.084,n*kn/4).material.emissive.set("#ffca45");xs(9,8.25,-9,4);for(let n of zi)if(![1,11,29,37].includes(n.id))for(let e=-4;e<=4;e++){let t=Gt(Ca,e%2?"#ffe384":"#ff6859",n.x+e*.51,2.96+.012*e*e,n.z+2.57,.068,.088,.068);t.material.emissive.set(e%2?"#ffca45":"#df3735"),t.userData.prop=!0}for(let n=0;n<56;n++){let e=n*2.4,t=.55+n*.12,i=2.73*(1-t/8)+.11;Gt(Ca,n%2?"#fc3051":"#ffe566",9+Math.sin(e)*i,t,-9+Math.cos(e)*i,.103,.103,.103).material.emissive.set(n%2?"#a80822":"#ffcc55")}nt.userData.rev=(nt.userData.rev||0)+1}}zt.has(1)&&Vm();var yr=Zp({calf:Ln,show:Gi,at:bt,stamps:zt}),Mm=["Jongi","Polar post","Ice cream","Marttiini","Santa","Husky trail","Gingerbread","Snow friend","Aurora","Tree lights"],lv=["M9 6l3 6 4 2 4-2 3-6M11 10L6 9 4 4M21 10l5-1 2-5M12 13l1 10 3 3 3-3 1-10","M4 8h24v16H4zM4 8l12 10L28 8","M10 15a6 6 0 1 1 12 0M9 15h14l-7 13z","M16 5C8 1 3 11 7 16l9 10 9-10C29 11 24 1 16 5Z","M6 20Q16 -4 26 15L18 12 24 20M5 20h21v5H5z","M11 17Q16 10 21 17T16 25Q6 25 11 17ZM7 10v3m6-7v3m6-3v3m6 1v3","M16 3v26M5 10l22 12M5 22l22-12M12 6l4 4 4-4M12 26l4-4 4 4","M16 14a7 7 0 1 0 .01 0M16 14a5 5 0 1 1 .01 0M7 6h18","M3 12q6-10 13-2t13-2M3 18q6-10 13-2t13-2M3 24q6-10 13-2t13-2","M16 3l-8 10h4l-7 10h22l-7-10h4zM16 23v5"];function Gm(n){Nu(Gi,bt(n).name,Op[n],pe?{}:{"All letters":Hm})}function Hm(){Gi("Letters from Lapland",'<p>There\u2019s a little note with every stamp. Come back here whenever you like.</p><div id="postbag"></div>',{"My passport":Wm},"Christmas post");for(let n of Gs.filter(e=>zt.has(e))){let e=document.createElement("button");e.textContent="\u2709  "+bt(n).name,e.onclick=()=>Gm(n),Te("#postbag").append(e)}}function Wm(){let n={"Replay the flight":()=>{cn.close(),ci(),$t.rig.visible=!1,Ei.cut(0)},Letters:Hm,"My keepsakes":yr.open,"Village map":()=>Qc()};So()&&(n["Christmas finale"]=br),Gi("Your Christmas passport",'<p>Follow any stamp to its place in the village.</p><div id="book">'+Gs.map((e,t)=>'<button class="seal '+(zt.has(e)?"ink":"")+'" aria-label="'+Mm[t]+(zt.has(e)?", stamped":", explore")+'"><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+lv[t]+'"/></svg><span>'+Mm[t]+"<small>"+(zt.has(e)?"Stamped":"Explore")+"</small></span></button>").join("")+"</div>",n,"Finland  \u2726  66\xB033\u2032 N  \xB7  December 2026"),Array.from(Te("#book").children).forEach((e,t)=>e.onclick=()=>Qc(Gs[t]))}var Ns=new $e,Fs=new $e;nt.add(Ns,Fs);function Xm(){Ns.clear(),Fs.clear(),zt.has(37)&&(os(Ns,"snow",4,pn[37]||[0,0,0,0]),Ns.remove(Ns.children[0]),Ns.position.set(bt(37).ex+1.41,0,bt(37).ez-1.59),Ns.scale.setScalar(1.7),Ns.rotation.y=-.32),zt.has(1)&&zt.has(35)&&(os(Fs,"craft",4,pn[35]||[0,0,0,0]),Fs.remove(Fs.children[0]),Fs.position.set(9,1.42,-6.92),Fs.scale.setScalar(1.64),Gt(Fs,"#e8b54f",0,.83,0,.012,.175,.012)),nt.userData.rev=(nt.userData.rev||0)+1}Xm();Te("#album").onclick=Wm;function yf(n){Fi>1.36&&jc===n||(jc=n,Fi=1.6,n==="feed"?Vs++:ds++,ds&&Vs&&(Dm(29),yr.collect(29),Te("#deerPic").hidden=!1),Mr((n==="feed"?"Jongi munches the lichen":"Jongi leans into your hand")+(ds&&Vs?"  \u2661  Jongi trusts you":ds?" \xB7 Try feeding her":" \xB7 Try a gentle stroke")))}function cv(){To(),Hi(),cn.close(),ci(),document.body.classList.add("yard"),Tt="deer",Ln.visible=!0,Ln.position.set(bt(29).x+4.8,0,bt(29).z+3),Te("#pad").style.display="none",Te("#act").hidden=!0,Te("footer").style.display="none",Te("#touch").hidden=!1,ot.position.copy(Ln.position),ot.position.add(new F(0,1.57,innerWidth<innerHeight?3.61:2.89)),ot.lookAt(Ln.position.clone().add(new F(0,1.36,0))),Hs.position.copy(ot.position),Te("#deerPic").hidden=!zt.has(29),Mr(zt.has(29)?"Jongi remembers you. Look at those ears!":"Stroke Jongi\u2019s forehead and offer her some lichen")}function hv(n){Fi=Math.max(0,Fi-n);let e=Math.sin(Fi/1.6*kn),t=jc==="feed";En.rotation.x=.045*Math.sin(li*2)+(t?.79*e:0),En.rotation.z=t?0:e*.32,En.position.z=.25+(ds&&Vs?.115:0)+e*.092,En.rotation.y=.04*Math.sin(li*1.54)+(t?0:.13*e),$c.rotation.x=-.043*e,En.position.y=1.6-(t?.24*e+.032*Math.sin(Fi*24):0),km.forEach(i=>i.scale.y=.096*(1-(t?.16:.95)*e)),Ia.visible=t&&Fi>.18,Ia.position.set(0,.81+.16*e,1.08-.4*e),Ia.scale.setScalar(Math.min(1,Fi*1.5)),performance.now()>wo&&(Oa.textContent="Jongi  \u2661  "+ds+(ds===1?" pet \xB7 ":" pets \xB7 ")+Vs+(Vs===1?" treat":" treats"))}document.body.insertAdjacentHTML("beforeend",'<div hidden id=touch style="position:fixed;bottom:44px;width:100%;text-align:center"><button id=pet>Pet Jongi</button> <button id=feed>Feed lichen</button> <button id=deerPic hidden>Save Jongi</button> <button id=leave>Leave</button></div>');Te("#deerPic").onclick=()=>yr.single(yr.collect(29));Te("#pet").onclick=()=>yf("pet");Te("#feed").onclick=()=>yf("feed");Te("#leave").onclick=()=>{document.body.classList.remove("yard"),Tt="",Ln.visible=!1,Fi=0,Te("#touch").hidden=!0,Te("#pad").style.display="",Te("footer").style.display="",Bn.hidden=!1,xf(bt(29)),So()&&!Mf()&&br()};for(let n of["onpointerdown","onpointermove","onpointerup"]){let e=mn[n];mn[n]=t=>{if(!Tt)return e(t);if(["ride","aurora","tree","friend"].includes(Tt)){if(n==="onpointerdown"&&(fr=[t.clientX,t.clientY],mn.setPointerCapture(t.pointerId)),n==="onpointermove"&&t.buttons&&fr){let i=Tt==="aurora"?1.48:Tt==="ride"?.88:.46;xr=Zt.clamp(xr+(fr[0]-t.clientX)*.004,-i,i),Mo=Zt.clamp(Mo+(t.clientY-fr[1])*.004,-.28,.52),fr=[t.clientX,t.clientY]}n==="onpointerup"&&(fr=null);return}Tt==="deer"&&n!=="onpointerup"&&t.buttons&&Math.abs(t.clientX/innerWidth-.5)<.3&&Math.abs(t.clientY/innerHeight-.42)<.21&&yf("pet")}}var ju=Te("#radar"),bm="";function uv(){if(!ju.getContext||innerWidth<=850)return;let n=[Math.round(dt*4),Math.round(pt*4),Math.round(xt*32),zt.size,dn.length].join("/");if(n===bm)return;bm=n;let e=ju.getContext("2d");e.fillStyle="#122c37",e.fillRect(0,0,320,320);let t=s=>160-(s-dt)*4,i=s=>160-(s-pt)*4;for(let s of vr)Math.abs(s.x-dt)>44||Math.abs(s.z-pt)>44||(e.fillStyle=s.w===2.65||s.d===2.65?"#9c8467":"#315551",e.fillRect(t(s.x)-s.w*4,i(s.z)-s.d*4,s.w*8,s.d*8));e.fillStyle="#ffce7a";for(let s=0;s<dn.length;s+=2)e.fillRect(t(wi(dn[s])),i(Ti(dn[s])),3,3);for(let s of zs){let r=t(s.ex),o=i(s.ez);if(r<0||o<0||r>320||o>320){let a=145/Math.max(Math.abs(r-160),Math.abs(o-160));r=160+(r-160)*a,o=160+(o-160)*a}e.beginPath(),e.arc(r,o,8,0,kn*2),e.fillStyle=zt.has(s.id)?"#76eac0":"#ffce7a",e.fill(),zt.has(s.id)&&(e.fillStyle="#132e39",e.font="bold 14px Arial",e.fillText("\u2713",r-6,o+5))}e.save(),e.translate(160,160),e.rotate(kn+xt),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-15),e.lineTo(-9,10),e.lineTo(0,7),e.lineTo(9,10),e.fill(),e.restore(),e.fillStyle="white",e.font="bold 18px Arial",e.fillText("N",153,22),Te("#tally").textContent=$n?"Following the path":"Village map"}ju.onclick=()=>Qc();function Qc(n=27){if(To(),Hi(),Gi("Village map",'<canvas id=chart width=720 height=400></canvas><select id=dest aria-label="Destination">'+[27,20,29,28,1,...zs.filter(r=>![1,27,20,29,28].includes(r.id)).map(r=>r.id)].map(r=>'<option value="'+r+'" '+(r===n?"selected":"")+">"+(zt.has(r)?"\u2713 ":"\u25CB ")+bt(r).name+"</option>").join("")+"</select><p id=info></p>",{"Walk there":()=>pr(bt(+Te("#dest").value)),"Jump there":()=>pr(bt(+Te("#dest").value),!0),"Central Square":()=>{pr({entry:ah(-5,6),name:"Central Square"},!0),xt=.365,jn=.17}},"Arctic Circle \xB7 North up"),So()){let r=document.createElement("button");r.textContent="Christmas finale",r.onclick=br,Te("dialog>div").append(r)}let e=Te("#dest"),t=Te("#chart"),i=t.getContext("2d");function s(){let r=bt(+e.value);i.clearRect(0,0,720,400);function o(a,l,c,h){i.fillStyle=h,i.beginPath(),i.arc(302-a*4.87,109-l*4.87,c,0,kn*2),i.fill()}for(let a of vr)o(a.x,a.z,4,"#38675f");for(let a of zs)o(a.x,a.z,10,zt.has(a.id)?"#74edbf":"#ffce7a");o(r.x,r.z,15,"#ff8543"),o(dt,pt,8,"#7eedff"),Te("#info").textContent=as[r.id][0]+" \xB7 "+Math.round(Ht(dt-r.ex,pt-r.ez))+" m away"}e.onchange=s,s(),t.onclick=r=>{let o=t.getBoundingClientRect(),a=(302-(r.clientX-o.left)/o.width*720)/4.87,l=(109-(r.clientY-o.top)/o.height*400)/4.87;e.value=zs.reduce((c,h)=>Ht(a-h.x,l-h.z)<Ht(a-c.x,l-c.z)?h:c).id,s()},Te("section").insertAdjacentHTML("beforeend","<small>Blue \xB7 you &nbsp; Mint \xB7 stamped &nbsp; Gold \xB7 explore</small>")}Te("#map").onclick=()=>Qc();var Oi=0,Jn=0,qm,Ym,Bs=0,Ai=!1,vf=Te("#talk"),ps=Te("#reply"),Zm=Te("#stage");function Xu(n,e){vf.hidden=!1;let t=pe.n===pe.story[4].length;Te("#who").textContent=pe.story[1]+"   \xB7   "+(t?"Passport stamped":"Step "+(pe.n+1)+" of "+pe.story[4].length),ps.className=t?"finished":"",Te("#again").hidden=!pe.action||pe.s.id===20&&pe.n===6,Te("#words").textContent=n;let i=t?"":Bu(pe)?.hint;gr.hidden=!i,gr.textContent=i||"",gr.style.setProperty("--fill","0%"),ps.replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,o.onclick=()=>{(!$t.busy||pe?.s.id!==20||pe.n!==6)&&r()},ps.append(o)}}Te("#again").onclick=()=>{pe?.action&&(Bs=pe.duration,pe.action(0))};function arrivalNote(id){if(!Op[id])return;Nu(Gi,bt(id).name,Op[id]);Te("dialog>button").textContent=id===29?"Meet Jongi":"Continue"}function Jm(n){if(n.id===29){cv();arrivalNote(29);return}ci(),To(),Hi(),qm=xt,Ym=jn,Bs=0,pe=Ip(n,as[n.id]),Vp(pe.sc),pe.start=performance.now(),Si=0,Oi=0,Jn=5.46,xt=0,jn=-.16,Ai=!1,document.body.classList.add("inside"),Te("#where").textContent=n.name,Bn.hidden=!0,Oa.hidden=!0,Zm.hidden=!1,vf.hidden=!0,Te("#exit").hidden=!1}function vo(n=!1){pe&&(ch(),pe=null,e0(!1),xt=qm,jn=Ym,Hi(),document.body.classList.remove("inside"),Zm.hidden=!0,vf.hidden=!0,Te("#exit").hidden=!0,Bn.hidden=!1,Oa.hidden=!1,wo=0,lh(0),n!==!0&&So()&&!Mf()&&br())}Te("#exit").onclick=vo;function Qu(){Oi=0,Jn=innerWidth<innerHeight?1.26:1.12,xt=0,jn=innerWidth<innerHeight?-.18:-.21,To(),Hi(),Ai=!0,Bn.hidden=!0,pe.approached=!0,Pa()}function Pa(n){let{story:e,s:t,n:i,choices:s}=pe,[r,o,a,l,c,h]=e;if(i===c.length){pe.made||(Dm(t.id),Pm(t.id,s),Xm(),pe.made=yr.collect(t.id,s),l==="cream"&&($t.take(s,pe),Te("#treat").hidden=!1),l==="tree"&&Vm());let p=pe.made,x=[["\u2709 A note from Lapland",()=>Gm(t.id)],["Go outside",vo]];if(l==="santa"&&x.unshift(["Santa\u2019s reply",fv]),l==="bake"&&x.unshift(["Share with the elves",dv]),l==="post"&&x.unshift(["Read my card",ff]),l==="cream"&&!$t.active&&x.unshift(["Order another",()=>{pe.n=0,pe.turn=0,pe.made=null,pe.action=null,Bs=0,pe.choices=[],pe.work.position.z=-.66,pe.rebuild(0,[]),Pa()}]),So()&&x.unshift(["Christmas finale",br]),x.push(["Save keepsake",()=>yr.single(p)]),l==="cream"&&$t.active&&x.unshift([$t.label||"Enjoy!",_f]),l==="dog"&&x.unshift(["Ride with Lumi",()=>_o("ride")]),l==="sky"&&x.unshift(["Watch the sky",()=>_o("aurora")]),l==="craft"&&!zt.has(1)&&x.unshift(["Take it to the tree",()=>{vo(!0),pr(bt(1))}]),(l==="tree"||l==="craft"&&zt.has(1))&&x.unshift(["See the tree",()=>_o("tree")]),l==="snow"&&x.unshift(["Meet outside",()=>_o("friend")]),l==="cream"){let g=$t.busy?$t.eating?"Enjoy that bite\u2026":"Here you go!":$t.active?["It\u2019s in your hand. Try it here or take it outside.","How\u2019s the first taste?","One more to go."][""+$t.count]:"All gone! Fancy another flavour?";Xu(g,x);for(let d of ps.children)d.disabled=$t.busy}else Xu(h,x);return}let u=Array.isArray(c[i])?c[i]:[c[i]],m=n||(i===0?a:Yp[t.id]?.[i]);l==="tree"&&i===3&&(m=pn[35]?"Hang your "+(pn[35][2]?"teal":"crimson")+" "+(pn[35][0]?"heart":"fir")+" just below the lights.":"Hang this star. If you carve a Marttiini ornament later, I\u2019ll add it beside yours."),l==="santa"&&i===1&&(m=["Let\u2019s save some fresh snow for you.","A long hug! I’ll ask the elves for their widest ribbon.","Two seats on the sleigh, then. I\u2019ll save the one by the window."][s[0]]),l==="santa"&&i===2&&(m="Seal it with my wax. I\u2019ll write you a reply."),l==="cream"&&i===1&&(m=qp.join("  \xB7  ")),l==="cream"&&i===4&&(m="One "+c[1][s[1]].toLowerCase()+" "+c[2][s[2]].toLowerCase()+", "+c[3][s[3]].toLowerCase()+". Shall I make it?"),l==="cream"&&i===5&&(m="Here you go. Take it before it melts!"),l==="post"&&i===1&&!n&&(m="Which envelope is yours? Look for the round wax seal."),l==="post"&&i===4&&(m="Postmarked at the Arctic Circle. This one travelled a long way."),Xu(m||"Step "+(i+1)+" of "+c.length+" \xB7 "+r,u.map((p,x)=>[p,()=>{if(l==="post"&&i===1&&x!==1)return Pa("That one belongs to another elf. Look for the round wax seal.");s.push(x),pe.n++,pe.rebuild(pe.n,s),Fp(pe,pn),Bs=nn?0:pe.duration,pe.action(nn?1:0),Ui.on&&kc(394+i*65),Pa()}]))}Te("#treat").onclick=_f;var fr=null,xr=0,Mo=0,Os=0,xo=0,Da=1,Xc=0,ef=!1,ks=!1,$m=Te("#trip"),Bi=Te("#caption"),Sm=Te("#controls");function Mf(){try{return ef||localStorage.laplandEnding==="yes"}catch{return ef}}function Km(n){Sm.replaceChildren();for(let[e,t]of n){let i=document.createElement("button");i.textContent=e,i.onclick=t,Sm.append(i)}}function br(){_o("finale")}function _o(n){cn.close(),pe&&vo(!0),ci(),To(),Hi(),ch(),Tt=n,fr=null,xr=Mo=Os=xo=Xc=0,Da=1,ks=!1,document.body.classList.add("trip"),$m.hidden=!1,mf.rig.visible=n==="ride";let e=[["Photo",Na],["Back to village",bf]];if(n==="ride")Bi.textContent="Beyond the last cabin, with Lumi",e.unshift(["Easy",()=>Da=.65],["Mush!",()=>{Da=1.55,nn&&(nn=!1,uf(),Bi.textContent="Through the pines with Lumi")}]);else if(n==="aurora")Bi.textContent="A little sky of your own",e.unshift(["Emerald",()=>tf(0)],["Violet",()=>tf(1)]);else if(n==="finale"){if(Bi.textContent="The village goes quiet for a moment.",e=[["Photo",Na],["Open my letter",jm]],Ui.on)for(let[t,i]of[392,523,659,784,1046].entries())setTimeout(()=>kc(i),t*700)}else n==="tree"?(Bi.textContent=pn[35]?"Your birch ornament, right where you left it.":"Your lights are on.",e.unshift(["Step closer",t=>{xr=Mo=0,ks=!ks,t.target.textContent=ks?"Step back":"Step closer"}])):Bi.textContent="Your new friend at Snowman World";Km(e),Qm(0)}function tf(n){Hs.material.uniforms.tint.value=nt.userData.tint=n}function nf(n){Hs.material.uniforms.show.value=nt.userData.show=n,Pn.intensity=1.38*(1-.8*n);for(let e of nt.children)e.isHemisphereLight&&(e.intensity=1.55*(1-.81*n)),e.isSprite&&(e.material.opacity=(e.userData.original??=e.material.opacity)*(1-.76*n)),e.isPointLight&&(e.intensity=18*(1-.9*n)),e.isInstancedMesh&&e.material.isMeshBasicMaterial&&e.material.color.setScalar(1-.89*n)}function bf(){mf.rig.visible=!1,$m.hidden=!0,document.body.classList.remove("trip"),Tt="",nf(0),tf(0),nt.userData.rev=(nt.userData.rev||0)+1,lh(0),So()&&!Mf()&&br()}function jm(){ef=!0;try{localStorage.laplandEnding="yes"}catch{}bf(),pv()}function Qm(n){if(cn.open)return;Os+=n;let e=nn?0:Os,t=9,i=1.65,s=-.7,r=.27,o=0;if(Tt==="ride"){nn||(xo+=n*Da*3.95),xo>=67&&(xo=67,Bi.textContent="Good girl, Lumi. We made it!",ks||(ks=!0,Km([["Ride again",()=>_o("ride")],["Photo",Na],["Back to village",bf]])));let a=xo>=67||nn?0:Da;Xc+=n*a,s=24-xo,t=-94,i=1.22+.033*Math.sin(Xc*9),r=-.19,mf.run(s,Xc,3.1),nn&&(Bi.textContent="Motion paused \xB7 Tap Mush! to ride")}else if(Tt==="friend")t=bt(37).ex+1.13,s=bt(37).ez+1.17,i=1.19,r=-.156;else if(Tt==="tree")ks?(s=-4.22,r=.13,i=1.76):(s=innerWidth<innerHeight?-.8:1.15,r=.225);else if(Tt==="aurora")t=-45,s=-48,r=.68,nf(1);else if(Tt==="finale"&&(t=-5,s=6,o=.61,r=.245+.22*Zt.smoothstep(e,1,6),nf(nn?1:Zt.smoothstep(Os,0,3)),Os>3.1&&(Bi.textContent="Ten little memories. One Christmas in Lapland."),Os>6.5&&(Bi.textContent="Merry Christmas."),Os>10)){jm();return}ot.position.set(t,i,s),ot.rotation.set(r+Mo,-o-xr,0,"YXZ"),Hs.position.copy(ot.position),oh.position.copy(ot.position),nt.userData.pan=xr,nt.userData.sequence=[Math.floor((nn?0:Os)*18),xr,Mo,ks,nt.userData.tint].join("|")}function fv(){let k=pn[28]?.[0]||0;Nu(Gi,"Santa’s Private Post · "+["A Snowy Day","A Long Hug","A Trip Together"][k],Op["santa"+k])}function dv(){let n=pn[16]?.[0]===0;Pm(25,[n?0:1]);gf(li,dt,pt,!1);Nu(Gi,"North Pole Mail",n?Op.elves:Op.elves.replace("heart cookies","star cookies"),{},"A Thank-You from the Workshop")}function pv(){if(Ui.on)for(let[n,e]of[523,659,784,1046].entries())setTimeout(()=>kc(e),n*185);Gi("A light in every window","<p>Ten stamps, ten letters, and one last look at the village before you go.</p><p>There’s a little "+(pn[35]?.[0]?"heart":"fir tree")+" on the Christmas tree that you made. Outside, a snowman in a "+(pn[37]?.[3]?"green":"red")+" hat is keeping watch, and Jongi is probably wondering if you have any lichen left.</p><p>Thank you for spending a little of your Christmas with us. Wherever you wake up tomorrow, may there be warmth in your home, peace in your heart, and someone who’s glad you’re there.</p><p>Merry Christmas from everyone in Lapland!</p>",{"Read your card again":ff,"Our Christmas album":yr.open,"Replay the lights":br},"All ten stamps \xB7 Christmas 2026")}function e0(n){let e=n?innerWidth<innerHeight?71:53:innerWidth<innerHeight?77:68;ot.fov!==e&&(ot.fov=e,ot.updateProjectionMatrix())}function mv(n){e0(Ai);let e=pe;if(cn.open)return;if(gt?.grip&&Fm(gt.x,gt.y,n),Si<2.3){Si=nn?2.3:Math.min(2.3,Math.max(Si+n,(performance.now()-e.start)*.00124)),e.door.rotation.y=Math.min(1,Si/.79,Math.max(0,(2.3-Si)/.36))*1.56;let r=Zt.smoothstep(Si,.56,2.3);Jn=5.46-3.08*r,jn=-.16+.096*r,Si>=2.3&&(Bn.hidden=!1,Bn.textContent="Talk to "+e.story[1],Bn.onclick=Qu,arrivalNote(e.s.id))}else if(!Ai){let[r,o]=Lm(n);Oi=Zt.clamp(Oi+r,-3.1,3.1),Jn=Zt.clamp(Jn+o,.13,3.29),Math.abs(Oi)>1.91&&Jn>1.79&&(Jn=1.79);let a=Jn>2.7&&Math.cos(xt)<-.45;Bn.textContent=a?"Go outside":"Talk to "+e.story[1],Bn.onclick=a?vo:Qu}Bs=Math.max(0,Bs-n);let t=e.story[3],i=1-Bs/(e.duration||1),s=Math.sin(Math.PI*i);e.work.position.y=1.06,e.work.rotation.set(0,0,0),e.action&&e.action(i),Xp(e,gt?.grip),(t==="tree"||t==="lodge"||t==="santa"&&e.n===4)&&e.work.scale.multiplyScalar(.78),e.host(li,Oi,Jn,s),ot.position.set(Oi,1.6,Jn),ot.rotation.set(jn,-xt,0,"YXZ"),e.sc.userData.frame=[e.turn,gt?.grip?.amount,Math.floor(li*10),e.s.id,e.choices.join(","),Oi,Jn,xt,jn,e.sc.userData.revision,Math.round(Bs*20),Math.round(Si*25)].join(":")}function Na(){Ei?.active?Ei.tick(0):gs.render(pe?.sc||nt,ot);let n=document.createElement("canvas");n.width=mn.width,n.height=mn.height;let e=n.getContext("2d");e.drawImage(mn,0,0),e.fillStyle="#0e2638b0",e.fillRect(0,n.height-n.width*.087,n.width,n.width*.087),e.fillStyle="#fff4d8",e.font="italic "+n.width*.033+"px Georgia",e.textAlign="center",e.fillText("Christmas Lapland   \xB7   Christmas 2026",n.width/2,n.height-n.width*.032);let t=n.toDataURL("image/jpeg",.94),i=Ei?.active?"Mumbai to Rovaniemi":pe?pe.s.name+" \xB7 "+(pe.story[4][pe.n]?"Step "+(pe.n+1):"Keepsake"):Tt||"Village";Gi("A little bit of Lapland",'<img id=shot alt="Your village photograph" src="'+t+'"><a id=saveArt download="Lapland-'+Date.now()+'.jpg" href="'+t+'">Download snapshot</a>',{},i),Ei?.active&&(Te("dialog>button").textContent="Back to the journey")}Te("#indoorPhoto").onclick=Te("#photo").onclick=Na;Vi("mumbai.webp",cm);Vi("mumbai-mobile.webp",om);Vi("clouds.webp",am);Vi("terminal.webp",lm);Vi("journey.webp",hm);var sf=fm(nt),Ei,rf=!1;Te("#flightPhoto").onclick=Na;function gv(n,e){let t=n===5;sf.rig.visible=!1,ot.position.set(t?-94+.21*Math.sin(9*e):-5,t?1.49:1.64,t?24-e*63:6),ot.rotation.set(t?-.086:.046,t?-.032*Math.cos(9*e):-.6*(1-e),0,"YXZ"),t&&sf.place(ot,e),Hs.position.copy(ot.position),oh.position.copy(ot.position),nt.userData.sequence="road"+n+Math.round(e*140),gf(li,ot.position.x,ot.position.z,t),Im(0,li,ot.position.x,ot.position.z,t),Tm(),gs.render(nt,ot)}function xv(){sf.rig.visible=!1,nt.userData.sequence="",lh(0),Mr("Welcome to Lapland!  \xB7  Tap the snow to walk")}function _v(){return um(Te,gs,gv,xv,()=>{rf||Rm(!0),rf=!0},matchMedia("(prefers-reduced-motion:reduce)").matches)}function of(n){let e=(n-_m)/1e3,t=Math.min(.12,e);if(_m=n,!nn){li+=t;for(let i=1;i<fs.length;i+=3)fs[i]-=t*(.58+i%7*.13),fs[i]<0&&(fs[i]=17);hf.attributes.position.needsUpdate=!0,Hs.material.uniforms.time.value=li}if(Ei||(Ei=_v()),Ei.active){cn.open||Ei.tick(Math.min(.33,Math.max(0,e))),requestAnimationFrame(of);return}if(pe)mv(t);else if(Tt&&Tt!=="deer")Qm(t);else if(Tt)hv(Math.min(.25,t*1.4));else if(!cn.open){let i=$n&&!document.hidden?Math.min(.16,e):t;do{let s=Math.min(.06,i);lh(s),i-=s}while(i>1e-4&&$n)}!pe&&!cn.open&&gf(li,dt,pt,!!Tt),!pe&&!cn.open&&Im(nn||Tt?0:t,li,dt,pt,!!Tt),$t.rig.visible=!1,!Tt&&$t.frame(cn.open?0:t,ot,pe,nt,nn)&&zm(),Tm(),gs.render(pe?.sc||nt,ot),requestAnimationFrame(of)}wo=11e3;of(0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

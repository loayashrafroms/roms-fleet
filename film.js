(()=>{var qh=0,Ql=1,Yh=2;var Ui=1,$h=2,ws=3,Bn=0,Ue=1,zn=2,Fi=0,As=1,Rr=2,tc=3,ec=4,Zh=5;var Oi=100,Jh=101,Kh=102,jh=103,Qh=104,tu=200,eu=201,nu=202,iu=203,nc=204,ic=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,Ea=0,Ra=1,Ca=2,os=3,Ia=4,Pa=5,Da=6,La=7,sc=0,fu=1,pu=2,kn=0,rc=1,ac=2,oc=3,Cr=4,lc=5,cc=6,hc=7;var uc=300,ti=301,mi=302,Ir=303,Pr=304,Dn=1e3,In=1001,Na=1002,Me=1003,uo=1004;var dc=1005;var Ye=1006,mu=1007;var ei=1008;var Qe=1009,fc=1010,pc=1011,Es=1012,fo=1013,bn=1014,$e=1015,Tn=1016,po=1017,mo=1018,Bi=1020,mc=35902,gc=35899,_c=1021,xc=1022,wn=1023,Ln=1026,Gn=1027,go=1028,_o=1029,gi=1030,xo=1031;var vo=1033,Dr=33776,Lr=33777,Nr=33778,Ur=33779,yo=35840,Mo=35841,So=35842,bo=35843,To=36196,wo=37492,Ao=37496,Eo=37488,Ro=37489,Fr=37490,Co=37491,Io=37808,Po=37809,Do=37810,Lo=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Or=36285,Zo=36286;var $s=2300,Ua=2301,wa=2302,Vl=2303,Wl=2400,Xl=2401,ql=2402;var gu=3200;var Jo=0,_u=1,ln="",Xe="srgb",Zs="srgb-linear",Js="linear",ue="srgb";var Aa=7680;var xu=519,vu=512,yu=513,Mu=514,vc=515,Su=516,bu=517,yc=518,Mc=519,Sc=35044;var bc="300 es",dn=2e3,ls=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gd.Float16Array=Float16Array);function Hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=Ks("canvas");return i.style.display="block",i}var oh={},cs=null;function js(...i){let t="THREE."+i.shift();cs?cs("log",t,...i):console.log(t,...i)}function wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=wu(i);let t="THREE."+i.shift();if(cs)cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Bt(...i){i=wu(i);let t="THREE."+i.shift();if(cs)cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pn(...i){let t=i.join(" ");t in oh||(oh[t]=!0,zt(...i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eu={[Ea]:Ea,[Ca]:Da,[Ia]:Ia,[os]:Pa,[Ra]:Ra,[Da]:Ca,[La]:La,[Pa]:os},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Fa=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function ml(i,t,e){return(1-e)*i+e*t}function Ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cc=class Cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var at=Cc,fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*v;g<0&&(h=-h,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),x=Math.sin(M);m=Math.sin(m*M)/x,o=Math.sin(o*M)/x,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var P=Ic,gl=new P,lh=new fn,Pc=class Pc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],M=s[1],x=s[4],y=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*g+o*x+l*b,r[6]=a*m+o*y+l*_,r[1]=c*v+u*M+d*A,r[4]=c*g+u*x+d*b,r[7]=c*m+u*y+d*_,r[2]=h*v+f*M+p*A,r[5]=h*g+f*x+p*b,r[8]=h*m+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(t,e)),this}rotate(t){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var Vt=Pc,_l=new Vt,ch=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ln?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:Js,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var oe=Wd();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Ks("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var qd=0,vl=new P,Oe=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Ye,a=ei,o=wn,l=Qe,c=i.DEFAULT_ANISOTROPY,u=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_i(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=uc;Oe.DEFAULT_ANISOTROPY=1;var Dc=class Dc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(f+1)/2,A=(m+1)/2,b=(u+h)/4,_=(d+v)/4,w=(p+g)/4;return x>y&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-v)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dc.prototype.isVector4=!0;var me=Dc,Ba=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ho=class ho{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,p,v,g)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ho().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,$d)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ii.crossVectors(n,en),ii.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ii.crossVectors(n,en)),ii.normalize(),qr.crossVectors(en,ii),s[0]=ii.x,s[4]=qr.x,s[8]=en.x,s[1]=ii.y,s[5]=qr.y,s[9]=en.y,s[2]=ii.z,s[6]=qr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],x=n[7],y=n[11],A=n[15],b=s[0],_=s[4],w=s[8],I=s[12],R=s[1],U=s[5],z=s[9],F=s[13],G=s[2],q=s[6],$=s[10],D=s[14],O=s[3],B=s[7],k=s[11],tt=s[15];return r[0]=a*b+o*R+l*G+c*O,r[4]=a*_+o*U+l*q+c*B,r[8]=a*w+o*z+l*$+c*k,r[12]=a*I+o*F+l*D+c*tt,r[1]=u*b+d*R+h*G+f*O,r[5]=u*_+d*U+h*q+f*B,r[9]=u*w+d*z+h*$+f*k,r[13]=u*I+d*F+h*D+f*tt,r[2]=p*b+v*R+g*G+m*O,r[6]=p*_+v*U+g*q+m*B,r[10]=p*w+v*z+g*$+m*k,r[14]=p*I+v*F+g*D+m*tt,r[3]=M*b+x*R+y*G+A*O,r[7]=M*_+x*U+y*q+A*B,r[11]=M*w+x*z+y*$+A*k,r[15]=M*I+x*F+y*D+A*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],M=l*f-c*h,x=o*f-c*d,y=o*h-l*d,A=a*f-c*u,b=a*h-l*u,_=a*d-o*u;return e*(v*M-g*x+m*y)-n*(p*M-g*A+m*b)+s*(p*x-v*A+m*_)-r*(p*y-v*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=e*o-n*a,x=e*l-s*a,y=e*c-r*a,A=n*l-s*o,b=n*c-r*o,_=s*c-r*l,w=u*v-d*p,I=u*g-h*p,R=u*m-f*p,U=d*g-h*v,z=d*m-f*v,F=h*m-f*g,G=M*F-x*z+y*U+A*R-b*I+_*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/G;return t[0]=(o*F-l*z+c*U)*q,t[1]=(s*z-n*F-r*U)*q,t[2]=(v*_-g*b+m*A)*q,t[3]=(h*b-d*_-f*A)*q,t[4]=(l*R-a*F-c*I)*q,t[5]=(e*F-s*R+r*I)*q,t[6]=(g*y-p*_-m*x)*q,t[7]=(u*_-h*y+f*x)*q,t[8]=(a*z-o*R+c*w)*q,t[9]=(n*R-e*z-r*w)*q,t[10]=(p*b-v*y+m*M)*q,t[11]=(d*y-u*b-f*M)*q,t[12]=(o*I-a*U-l*w)*q,t[13]=(e*U-n*I+s*w)*q,t[14]=(v*x-p*A-g*M)*q,t[15]=(u*A-d*x+h*M)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,g=a*d,m=o*d,M=l*c,x=l*u,y=l*d,A=n.x,b=n.y,_=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+y)*A,s[2]=(p-x)*A,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(h+m))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(p+x)*_,s[9]=(g-M)*_,s[10]=(1-(h+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,u=1/o,d=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=dn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===dn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ls)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=dn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===dn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ls)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ho.prototype.isMatrix4=!0;var le=ho,Vi=new P,_n=new le,Yd=new P(0,0,0),$d=new P(1,1,1),ii=new P,qr=new P,en=new P,uh=new le,dh=new fn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zd=0,fh=new P,Wi=new fn,qn=new le,Yr=new P,Us=new P,Jd=new P,Kd=new fn,ph=new P(1,0,0),mh=new P(0,1,0),gh=new P(0,0,1),_h={type:"added"},jd={type:"removed"},Xi={type:"childadded",child:null},yl={type:"childremoved",child:null},Ml=!0,Sl=!0,Re=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Sn,n=new fn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Vt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=Sl,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Us,Yr,this.up):qn.lookAt(Yr,Us,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(qn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl=t}};Re.DEFAULT_UP=new P(0,1,0);var Ae=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},wi={h:0,s:0,l:0};function bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Vd(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return oe.workingToColorSpace(Ge.copy(this),t),Math.round(ne(Ge.r*255,0,255))*65536+Math.round(ne(Ge.g*255,0,255))*256+Math.round(ne(Ge.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Xe){oe.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(wi),xn.s===0&&(xn.h=wi.h),wi.s===0&&(wi.h=xn.h);let n=ml(xn.h,wi.h,e),s=ml(xn.s,wi.s,e),r=ml(xn.l,wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Wt;Wt.NAMES=Iu;var er=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pi=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vn=new P,Yn=new P,Tl=new P,$n=new P,qi=new P,Yi=new P,xh=new P,wl=new P,Al=new P,El=new P,Rl=new me,Cl=new me,Il=new me,ds=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Yn.subVectors(n,e),Tl.subVectors(t,e);let a=vn.dot(vn),o=vn.dot(Yn),l=vn.dot(Tl),c=Yn.dot(Yn),u=Yn.dot(Tl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rl.setScalar(0),Cl.setScalar(0),Il.setScalar(0),Rl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Yn.subVectors(t,e),vn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),vn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),wl.subVectors(t,n);let l=qi.dot(wl),c=Yi.dot(wl);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,s);let u=qi.dot(Al),d=Yi.dot(Al);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(qi,a);El.subVectors(t,r);let f=qi.dot(El),p=Yi.dot(El);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Yi,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return xh.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(xh,o);let m=1/(g+v+h);return a=v*m,o=h*m,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fs),Zr.subVectors(this.max,Fs),$i.subVectors(t.a,Fs),Zi.subVectors(t.b,Fs),Ji.subVectors(t.c,Fs),!Pl(tf,$i,Zi,Ji,Zr)))return!1;si.subVectors(Zi,$i),ri.subVectors(Ji,Zi),Ai.subVectors($i,Ji);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ai.z,Ai.y,si.z,0,-si.x,ri.z,0,-ri.x,Ai.z,0,-Ai.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ai.y,Ai.x,0];return Pl(e,$i,Zi,Ji,Zr)?(Jr.crossVectors(si,ri),e=[Jr.x,Jr.y,Jr.z],Pl(e,$i,Zi,Ji,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,$r=new Un,$i=new P,Zi=new P,Ji=new P,si=new P,ri=new P,Ai=new P,Fs=new P,Zr=new P,Jr=new P,Ei=new P,tf=[1,0,0,0,1,0,0,0,1];function Pl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ie=new P,Kr=new at,ef=0,Ke=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.array)}};var fs=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=new Un,Os=new P,Dl=new P,jn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Dl)),this.expandByPoint(Os.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sf=0,un=new le,Ll=new Re,Ki=new P,nn=new Un,Bs=new Un,Rn=new P,jr=new P,Qr=new P,ve=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,nn.min),Qr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(nn.min,Bs.min),Qr.addVectors(nn.max,Bs.max),nn.expandByPoint(jr),nn.expandByPoint(Qr)):(nn.expandByPoint(Bs.min),nn.expandByPoint(Bs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rn.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),Rn.add(Ki)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let u=new P,d=new P,h=new P,f=new at,p=new at,v=new at,g=new P,m=new P;function M(I,R,U){c[I]=c[R]=c[U]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(z),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(z),o[I].add(g),o[R].add(g),o[U].add(g),l[I].add(m),l[R].add(m),l[U].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,R=x.length;I<R;++I){let U=x[I],z=U.start,F=U.count;for(let G=z,q=Math.min(t.count,z+F);G<q;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new P,A=new P,b=new P,_=new P;function w(I){b.fromBufferAttribute(s,I),_.copy(b);let R=o[I];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),A.crossVectors(_,R);let z=A.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,z)}for(let I=0,R=n.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,d=new P;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new Ke(h,u,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var We=new P,ms=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){js("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){js("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cu(t,this.data.array)}},Nl=new P,rf=new P,af=new Vt,Mn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nl.subVectors(n,e).cross(rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},of=0,Fn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=As,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gs=class extends Fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ji,zs=new P,Qi=new P,ts=new P,es=new at,ks=new at,Pu=new le,ta=new P,Gs=new P,ea=new P,yh=new at,Ul=new at,Mh=new at,ir=class extends Re{constructor(t=new gs){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nr(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new ms(n,3,0,!1)),ji.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-ts.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;na(ta.set(-.5,-.5,0),ts,a,Qi,s,r),na(Gs.set(.5,-.5,0),ts,a,Qi,s,r),na(ea.set(.5,.5,0),ts,a,Qi,s,r),yh.set(0,0),Ul.set(1,0),Mh.set(1,1);let o=t.ray.intersectTriangle(ta,Gs,ea,!1,zs);if(o===null&&(na(Gs.set(-.5,.5,0),ts,a,Qi,s,r),Ul.set(0,1),o=t.ray.intersectTriangle(ta,ea,Gs,!1,zs),o===null))return;let l=t.ray.origin.distanceTo(zs);l<t.near||l>t.far||e.push({distance:l,point:zs.clone(),uv:ds.getInterpolation(zs,ta,Gs,ea,yh,Ul,Mh,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function na(i,t,e,n,s,r){es.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ks.x=r*es.x-s*es.y,ks.y=s*es.x+r*es.y):ks.copy(es),i.copy(t),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(Pu)}var Jn=new P,Fl=new P,ia=new P,sa=new P,sr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(ia,h),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,x=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(u),_,w,I,R,U,z,F,G,q,$,D,O;if(y>=A&&y>=b?(I=l,z=d,q=p,O=m,l>=0?(_=c,w=u,R=h,U=f,F=v,G=g,$=M,D=x):(_=u,w=c,R=f,U=h,F=g,G=v,$=x,D=M)):A>=b?(I=c,z=h,q=v,O=M,c>=0?(_=u,w=l,R=f,U=d,F=g,G=p,$=x,D=m):(_=l,w=u,R=d,U=f,F=p,G=g,$=m,D=x)):(I=u,z=f,q=g,O=x,u>=0?(_=l,w=c,R=d,U=h,F=p,G=v,$=m,D=M):(_=c,w=l,R=h,U=d,F=v,G=p,$=M,D=m)),I===0)return null;let B=_/I,k=w/I,tt=1/I,et=R-B*z,At=U-k*z,W=F-B*q,nt=G-k*q,ct=$-B*O,wt=D-k*O,ot=ct*nt-wt*W,Rt=et*wt-At*ct,ie=W*At-nt*et;if(s){if(ot<0||Rt<0||ie<0)return null}else if((ot<0||Rt<0||ie<0)&&(ot>0||Rt>0||ie>0))return null;let Nt=ot+Rt+ie;if(Nt===0)return null;let Yt=tt*(ot*z+Rt*q+ie*O);return(Nt>0?Yt<0:Yt>0)?null:this.at(Yt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sh=new le,Ri=new sr,ra=new jn,bh=new P,aa=new P,oa=new P,la=new P,Th=new P,wh=new P,Ah=new P,ca=new at,ha=new at,ua=new at,Ol=new me,da=new me,Eh=new P,fa=new P,fe=class extends Re{constructor(t=new ve,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){da.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Ol.fromBufferAttribute(a[c],e),o?da.addScaledVector(Ol,d):da.addScaledVector(Ol.sub(n),d))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(ra.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(ra,bh)===null||Ri.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,A=x;y<A;y+=3){let b=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);s=pa(this,m,t,n,c,u,d,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let M=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);s=pa(this,a,t,n,c,u,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,A=x;y<A;y+=3){let b=y,_=y+1,w=y+2;s=pa(this,m,t,n,c,u,d,b,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let M=g,x=g+1,y=g+2;s=pa(this,a,t,n,c,u,d,M,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lf(i,t,e,n,s,r,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,aa),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",c,la);let u=lf(i,t,e,n,aa,oa,la,Eh);if(u){let d=new P;ds.getBarycoord(Eh,aa,oa,la,d),s&&(i.getVertexAttribute("uv",o,ca),i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",c,ua),u.uv=new at().addScaledVector(ca,d.x).addScaledVector(ha,d.y).addScaledVector(ua,d.z)),r&&(i.getVertexAttribute("uv1",o,ca),i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",c,ua),u.uv1=new at().addScaledVector(ca,d.x).addScaledVector(ha,d.y).addScaledVector(ua,d.z)),a&&(i.getVertexAttribute("normal",o,Th),i.getVertexAttribute("normal",l,wh),i.getVertexAttribute("normal",c,Ah),u.normal=new P().addScaledVector(Th,d.x).addScaledVector(wh,d.y).addScaledVector(Ah,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new P,materialIndex:0};ds.getNormal(aa,oa,la,h.normal),u.face=h,u.barycoord=d}return u}var rr=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,u=Me,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new le,Rh=new le,ma=[],Ch=new Un,cf=new le,Hs=new fe,Vs=new jn,li=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ch.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Vs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Rh.multiplyMatrices(n,ns),Hs.matrixWorld=Rh,Hs.raycast(t,ma);for(let a=0,o=ma.length;a<o;a++){let l=ma[a];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,go,$e));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ci=new jn,hf=new at(.5,.5),ga=new P,ci=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],M=r[12],x=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,m-p,A-M).normalize(),s[1].setComponents(c+a,f+u,m+p,A+M).normalize(),s[2].setComponents(c+o,f+d,m+v,A+x).normalize(),s[3].setComponents(c-o,f-d,m-v,A-x).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,f-h,m-g,A-y).normalize();else if(s[4].setComponents(c-l,f-h,m-g,A-y).normalize(),e===dn)s[5].setComponents(c+l,f+h,m+g,A+y).normalize();else if(e===ls)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=hf.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new le,ka=class i{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new P,Ha=new P,Ph=new le,Ws=new sr,_a=new jn,Bl=new P,Dh=new P,ar=class extends Re{constructor(t=new ve,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Ha);t.setAttribute("lineDistance",new jt(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Ph.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(Ph);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=u.getX(v),M=u.getX(v+1),x=xa(this,t,Ws,l,m,M,v);x&&e.push(x)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),m=xa(this,t,Ws,l,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=c){let m=xa(this,t,Ws,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=xa(this,t,Ws,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xa(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),Ha.fromBufferAttribute(o,r),e.distanceSqToSegment(Ga,Ha,Bl,Dh)>n)return;Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(!(c<t.near||c>t.far))return{distance:c,point:Dh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var or=class extends Oe{constructor(t=[],e=ti,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lr=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Oe{constructor(t,e,n=bn,s,r,a,o=Me,l=Me,c,u=Ln,d=1){if(u!==Ln&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cr=class extends Qn{constructor(t,e=bn,n=ti,s,r,a=Me,o=Me,l,c=Ln){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function p(v,g,m,M,x,y,A,b,_,w,I){let R=y/_,U=A/w,z=y/2,F=A/2,G=b/2,q=_+1,$=w+1,D=0,O=0,B=new P;for(let k=0;k<$;k++){let tt=k*U-F;for(let et=0;et<q;et++){let At=et*R-z;B[v]=At*M,B[g]=tt*x,B[m]=G,c.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[m]=b>0?1:-1,u.push(B.x,B.y,B.z),d.push(et/_),d.push(1-k/w),D+=1}}for(let k=0;k<w;k++)for(let tt=0;tt<_;tt++){let et=h+tt+q*k,At=h+tt+q*(k+1),W=h+(tt+1)+q*(k+1),nt=h+(tt+1)+q*k;l.push(et,At,nt),l.push(At,W,nt),O+=6}o.addGroup(f,O,I),f+=O,h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ur=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],g=n/2,m=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function M(){let y=new P,A=new P,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,U=R*(e-t)+t;for(let z=0;z<=s;z++){let F=z/s,G=F*l+o,q=Math.sin(G),$=Math.cos(G);A.x=U*q,A.y=-R*n+g,A.z=U*$,d.push(A.x,A.y,A.z),y.set(q,_,$).normalize(),h.push(y.x,y.y,y.z),f.push(F,1-R),I.push(p++)}v.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=v[I][w],U=v[I+1][w],z=v[I+1][w+1],F=v[I][w+1];(t>0||I!==0)&&(u.push(R,U,F),b+=3),(e>0||I!==r-1)&&(u.push(U,z,F),b+=3)}c.addGroup(m,b,0),m+=b}function x(y){let A=p,b=new at,_=new P,w=0,I=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*R,0),h.push(0,R,0),f.push(.5,.5),p++;let U=p;for(let z=0;z<=s;z++){let G=z/s*l+o,q=Math.cos(G),$=Math.sin(G);_.x=I*$,_.y=g*R,_.z=I*q,d.push(_.x,_.y,_.z),h.push(0,R,0),b.x=q*.5+.5,b.y=$*.5*R+.5,f.push(b.x,b.y),p++}for(let z=0;z<s;z++){let F=A+z,G=U+z;y===!0?u.push(G,G+1,F):u.push(G+1,G,F),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Va=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let x=new P,y=new P,A=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],y),f(e[b+2],A),l(x,y,A,M)}function l(M,x,y,A){let b=A+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let I=M.clone().lerp(y,w/b),R=x.clone().lerp(y,w/b),U=b-w;for(let z=0;z<=U;z++)z===0&&w===b?_[w][z]=I:_[w][z]=I.clone().lerp(R,z/U)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let R=Math.floor(I/2);I%2===0?(h(_[w][R+1]),h(_[w+1][R]),h(_[w][R])):(h(_[w][R+1]),h(_[w+1][R+1]),h(_[w+1][R]))}}function c(M){let x=new P;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(M),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function u(){let M=new P;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];let y=g(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;a.push(y,1-A)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let x=a[M+0],y=a[M+2],A=a[M+4],b=Math.max(x,y,A),_=Math.min(x,y,A);b>.9&&_<.1&&(x<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,x){let y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){let M=new P,x=new P,y=new P,A=new P,b=new at,_=new at,w=new at;for(let I=0,R=0;I<r.length;I+=9,R+=6){M.set(r[I+0],r[I+1],r[I+2]),x.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),A.copy(M).add(x).add(y).divideScalar(3);let U=g(A);v(b,R+0,M,U),v(_,R+2,x,U),v(w,R+4,y,U)}}function v(M,x,y,A){A<0&&M.x===1&&(a[x]=M.x-1),y.x===0&&y.z===0&&(a[x]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends vs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Lh=new P,Nh=new P,zl=new Tc,kl=new Tc,Gl=new Tc,ys=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Nh.subVectors(s[0],s[1]).add(s[0]),c=Nh);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Lh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),zl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,g),kl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,g),Gl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),kl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Gl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(zl.calc(l),kl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function uf(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function ff(i,t){return i*i*t}function qs(i,t,e,n){return uf(i,t)+df(i,e)+ff(i,n)}function pf(i,t){let e=1-i;return e*e*e*t}function mf(i,t){let e=1-i;return 3*e*e*i*t}function gf(i,t){return 3*(1-i)*i*i*t}function _f(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return pf(i,t)+mf(i,e)+gf(i,n)+_f(i,s)}var dr=class extends rn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends rn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fr=class extends rn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends rn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends rn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mr=class extends rn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uh(o,l.x,c.x,u.x,d.x),Uh(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:ys,CubicBezierCurve:dr,CubicBezierCurve3:Xa,EllipseCurve:vs,LineCurve:fr,LineCurve3:qa,QuadraticBezierCurve:pr,QuadraticBezierCurve3:mr,SplineCurve:gr}),$a=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_r=class extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fr(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pr(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new dr(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new vs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends _r{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _r().fromJSON(s))}return this}};function xf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,d=l;for(let h=e;h<s;h+=e){let f=i[h],p=i[h+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return xr(r,a,e,o,l,c,0),a}function Du(i,t,e,n,s){let r;if(s===Nf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fh(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(yr(r),r=r.next),r}function Li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ms(e,e.next)||ye(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yf(i,n,s,r):vf(i)){t.push(l.i,i.i,c.i),yr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mf(Li(i),t),xr(i,t,e,n,s,r,2)):a===2&&Sf(i,t,e,n,s,r):xr(Li(i),t,e,n,s,r,1);break}}}function vf(i){let t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&Xs(s,o,r,l,a,c,p.x,p.y)&&ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),p=Math.min(u,d,h),v=Math.max(o,l,c),g=Math.max(u,d,h),m=Yl(f,p,t,e,n),M=Yl(v,g,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Xs(o,u,l,d,c,h,x.x,x.y)&&ye(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Xs(o,u,l,d,c,h,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Xs(o,u,l,d,c,h,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Xs(o,u,l,d,c,h,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ms(n,s)&&Nu(n,e,e.next,s)&&vr(n,s)&&vr(s,n)&&(t.push(n.i,e.i,s.i),yr(e),yr(e.next),e=i=s),e=e.next}while(e!==i);return Li(e)}function Sf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pf(a,o)){let l=Uu(a,o);a=Li(a,a.next),l=Li(l,l.next),xr(a,t,e,n,s,r,0),xr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(Tf);for(let r=0;r<s.length;r++)e=wf(s[r],e);return e}function Tf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wf(i,t){let e=Af(i,t);if(!e)return t;let n=Uu(e,i);return Li(n,n.next),Li(e,e.next)}function Af(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,e))return e;do{if(Ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Lu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);vr(e,i)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Ef(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Ef(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function Rf(i,t,e,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cf(s)}function Cf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Yl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Lu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Lu(i,t,e,n,s,r,a,o)}function Pf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Df(i,t)&&(vr(i,t)&&vr(t,i)&&Lf(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||Ms(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ms(i,t){return i.x===t.x&&i.y===t.y}function Nu(i,t,e,n){let s=ya(ye(i,t,e)),r=ya(ye(i,t,n)),a=ya(ye(e,n,i)),o=ya(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&va(i,e,t)||r===0&&va(i,n,t)||a===0&&va(e,i,n)||o===0&&va(e,t,n))}function va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ya(i){return i>0?1:i<0?-1:0}function Df(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vr(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function Lf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){let e=$l(i.i,i.x,i.y),n=$l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fh(i,t,e,n){let s=$l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Zl=class{static triangulate(t,e,n=2){return xf(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Oh(t),Bh(n,t);let a=t.length;e.forEach(Oh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bh(n,e[l]);let o=Zl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Oh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends ve{constructor(t=new Di([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Uf,x,y=!1,A,b,_,w;if(m){x=m.getSpacedPoints(u),y=!0,h=!1;let j=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,j),b=new P,_=new P,w=new P}h||(g=0,f=0,p=0,v=0);let I=o.extractPoints(c),R=I.shape,U=I.holes;!Ii.isClockWise(R)&&(R=R.reverse());for(let j=0,dt=U.length;j<dt;j++){let ht=U[j];Ii.isClockWise(ht)&&(U[j]=ht.reverse())}function F(j){let ht=10000000000000001e-36,ft=j[0];for(let lt=1;lt<=j.length;lt++){let Ut=lt%j.length,Dt=j[Ut],Xt=Dt.x-ft.x,se=Dt.y-ft.y,ee=Xt*Xt+se*se,L=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(ft.x),Math.abs(ft.y)),be=ht*L*L;if(ee<=be){j.splice(Ut,1),lt--;continue}ft=Dt}}F(R),U.forEach(F);let G=U.length,q=R;for(let j=0;j<G;j++){let dt=U[j];R=R.concat(dt)}function $(j,dt,ht){return dt||Bt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(dt,ht)}let D=R.length;function O(j,dt,ht){let ft,lt,Ut,Dt=j.x-dt.x,Xt=j.y-dt.y,se=ht.x-j.x,ee=ht.y-j.y,L=Dt*Dt+Xt*Xt,be=Dt*ee-Xt*se;if(Math.abs(be)>Number.EPSILON){let Jt=Math.sqrt(L),de=Math.sqrt(se*se+ee*ee),pt=dt.x-Xt/Jt,Te=dt.y+Dt/Jt,Ot=ht.x-ee/de,Ht=ht.y+se/de,E=((Ot-pt)*ee-(Ht-Te)*se)/(Dt*ee-Xt*se);ft=pt+Dt*E-j.x,lt=Te+Xt*E-j.y;let S=ft*ft+lt*lt;if(S<=2)return new at(ft,lt);Ut=Math.sqrt(S/2)}else{let Jt=!1;Dt>Number.EPSILON?se>Number.EPSILON&&(Jt=!0):Dt<-Number.EPSILON?se<-Number.EPSILON&&(Jt=!0):Math.sign(Xt)===Math.sign(ee)&&(Jt=!0),Jt?(ft=-Xt,lt=Dt,Ut=Math.sqrt(L)):(ft=Dt,lt=Xt,Ut=Math.sqrt(L/2))}return new at(ft/Ut,lt/Ut)}let B=[];for(let j=0,dt=q.length,ht=dt-1,ft=j+1;j<dt;j++,ht++,ft++)ht===dt&&(ht=0),ft===dt&&(ft=0),B[j]=O(q[j],q[ht],q[ft]);let k=[],tt,et=B.concat();for(let j=0,dt=G;j<dt;j++){let ht=U[j];tt=[];for(let ft=0,lt=ht.length,Ut=lt-1,Dt=ft+1;ft<lt;ft++,Ut++,Dt++)Ut===lt&&(Ut=0),Dt===lt&&(Dt=0),tt[ft]=O(ht[ft],ht[Ut],ht[Dt]);k.push(tt),et=et.concat(tt)}let At;if(g===0)At=Ii.triangulateShape(q,U);else{let j=[],dt=[];for(let ht=0;ht<g;ht++){let ft=ht/g,lt=f*Math.cos(ft*Math.PI/2),Ut=p*Math.sin(ft*Math.PI/2)+v;for(let Dt=0,Xt=q.length;Dt<Xt;Dt++){let se=$(q[Dt],B[Dt],Ut);Rt(se.x,se.y,-lt),ft===0&&j.push(se)}for(let Dt=0,Xt=G;Dt<Xt;Dt++){let se=U[Dt];tt=k[Dt];let ee=[];for(let L=0,be=se.length;L<be;L++){let Jt=$(se[L],tt[L],Ut);Rt(Jt.x,Jt.y,-lt),ft===0&&ee.push(Jt)}ft===0&&dt.push(ee)}}At=Ii.triangulateShape(j,dt)}let W=At.length,nt=p+v;for(let j=0;j<D;j++){let dt=h?$(R[j],et[j],nt):R[j];y?(_.copy(A.normals[0]).multiplyScalar(dt.x),b.copy(A.binormals[0]).multiplyScalar(dt.y),w.copy(x[0]).add(_).add(b),Rt(w.x,w.y,w.z)):Rt(dt.x,dt.y,0)}for(let j=1;j<=u;j++)for(let dt=0;dt<D;dt++){let ht=h?$(R[dt],et[dt],nt):R[dt];y?(_.copy(A.normals[j]).multiplyScalar(ht.x),b.copy(A.binormals[j]).multiplyScalar(ht.y),w.copy(x[j]).add(_).add(b),Rt(w.x,w.y,w.z)):Rt(ht.x,ht.y,d/u*j)}for(let j=g-1;j>=0;j--){let dt=j/g,ht=f*Math.cos(dt*Math.PI/2),ft=p*Math.sin(dt*Math.PI/2)+v;for(let lt=0,Ut=q.length;lt<Ut;lt++){let Dt=$(q[lt],B[lt],ft);Rt(Dt.x,Dt.y,d+ht)}for(let lt=0,Ut=U.length;lt<Ut;lt++){let Dt=U[lt];tt=k[lt];for(let Xt=0,se=Dt.length;Xt<se;Xt++){let ee=$(Dt[Xt],tt[Xt],ft);y?Rt(ee.x,ee.y+x[u-1].y,x[u-1].x+ht):Rt(ee.x,ee.y,d+ht)}}}ct(),wt();function ct(){let j=s.length/3;if(h){let dt=0,ht=D*dt;for(let ft=0;ft<W;ft++){let lt=At[ft];ie(lt[2]+ht,lt[1]+ht,lt[0]+ht)}dt=u+g*2,ht=D*dt;for(let ft=0;ft<W;ft++){let lt=At[ft];ie(lt[0]+ht,lt[1]+ht,lt[2]+ht)}}else{for(let dt=0;dt<W;dt++){let ht=At[dt];ie(ht[2],ht[1],ht[0])}for(let dt=0;dt<W;dt++){let ht=At[dt];ie(ht[0]+D*u,ht[1]+D*u,ht[2]+D*u)}}n.addGroup(j,s.length/3-j,0)}function wt(){let j=s.length/3,dt=0;ot(q,dt),dt+=q.length;for(let ht=0,ft=U.length;ht<ft;ht++){let lt=U[ht];ot(lt,dt),dt+=lt.length}n.addGroup(j,s.length/3-j,1)}function ot(j,dt){let ht=j.length;for(;--ht>=0;){let ft=ht,lt=ht-1;lt<0&&(lt=j.length-1);for(let Ut=0,Dt=u+g*2;Ut<Dt;Ut++){let Xt=D*Ut,se=D*(Ut+1),ee=dt+ft+Xt,L=dt+lt+Xt,be=dt+lt+se,Jt=dt+ft+se;Nt(ee,L,be,Jt)}}}function Rt(j,dt,ht){l.push(j),l.push(dt),l.push(ht)}function ie(j,dt,ht){Yt(j),Yt(dt),Yt(ht);let ft=s.length/3,lt=M.generateTopUV(n,s,ft-3,ft-2,ft-1);qt(lt[0]),qt(lt[1]),qt(lt[2])}function Nt(j,dt,ht,ft){Yt(j),Yt(dt),Yt(ft),Yt(dt),Yt(ht),Yt(ft);let lt=s.length/3,Ut=M.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);qt(Ut[0]),qt(Ut[1]),qt(Ut[3]),qt(Ut[1]),qt(Ut[2]),qt(Ut[3])}function Yt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function qt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ff(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},Uf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-d),new at(h,1-p),new at(v,1-m)]:[new at(o,1-l),new at(u,1-d),new at(f,1-p),new at(g,1-m)]}};function Ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bs=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hi=class i extends ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new P,h=new at,f=new P,p=new P,v=new P,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let M=0;M<=e;M++){let x=n+M*u*s,y=Math.sin(x),A=Math.cos(x);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*A,a.push(d.x,d.y,d.z),h.x=M/e,h.y=b/(t.length-1),o.push(h.x,h.y);let _=l[3*b+0]*y,w=l[3*b+1],I=l[3*b+0]*A;c.push(_,w,I)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){let y=x+M*t.length,A=y,b=y+t.length,_=y+t.length+1,w=y+1;r.push(A,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let M=m*h-a;for(let x=0;x<c;x++){let y=x*d-r;p.push(y,-M,0),v.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let x=M+c*m,y=M+c*(m+1),A=M+1+c*(m+1),b=M+1+c*m;f.push(x,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ui=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new P,h=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let M=[],x=m/n,y=a+x*o,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=s+I*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),g.push(I+_,1-x),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let x=u[m][M+1],y=u[m][M],A=u[m+1][M],b=u[m+1][M+1];(m!==0||a>0)&&f.push(x,y,b),(m!==n-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new P,f=new P,p=new P;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(M),f.y=(t+e*Math.cos(g))*Math.sin(M),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(m/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,M=(s+1)*(v-1)+g-1,x=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,M,y),l.push(M,x,y)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Mr=class i extends ve{constructor(t=new mr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new at,u=new P,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function v(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),m()}function g(x){u=t.getPointAt(x/e,u);let y=a.normals[x],A=a.binormals[x];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,w=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+w*A.x,l.y=I*y.y+w*A.y,l.z=I*y.z+w*A.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let A=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),_=(s+1)*x+y,w=(s+1)*(x-1)+y;p.push(A,b,w),p.push(b,_,w)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=zi(i[e]);for(let s in n)t[s]=n[s]}return t}function zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Fu={clone:zi,merge:He},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=Of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ni=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ja=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,o=2*e-n;break;case ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xl:a=t,l=2*n-e;break;case ql:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,M=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,x=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+M*a[c+A]+x*a[l+A]+y*a[d+A];return r}},Qa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},to=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*h+p*2,M=d[m],x=d[m+1],y=t*h+p*2,A=u[y],b=u[y+1],_=Gf(n,e,M,A,s);r[p]=Ou(_,v,x,b,g)}return r}};function Ou(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ou(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ma(t.settings)&&(n.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ma(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ma(this.settings)&&(Gh(this.settings.inTangents,t),Gh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Hd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Ua;var fi=class extends on{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=$s;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends on{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=$s;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new ao,oo=class{constructor(t){this.manager=t!==void 0?t:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Tr=class extends br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hl=new le,Hh=new P,Vh=new P,lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new P,ba=new fn,Cn=new P,wr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,ba,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,ba,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ai=new P,Wh=new at,Xh=new at,qe=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Wh,Xh),e.subVectors(Xh,Wh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ar=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends lo{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ss=-90,rs=1,Ts=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new qe(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new qe(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new qe(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new qe(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new qe(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},co=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ac="\\[\\]\\.:\\/",Hf=new RegExp("["+Ac+"]","g"),Ec="[^"+Ac+"]",Vf="[^"+Ac.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Xf=/(WCOD+)?/.source.replace("WCOD",Vf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),$f=new RegExp("^"+Wf+Xf+qf+Yf+"$"),Zf=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],Kl=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){let e=$f.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(e.objectIndex)||Ta.includes(s)||Ta.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Kl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);var Lc=class Lc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Lc.prototype.isMatrix2=!0;var jl=Lc;function Rc(i,t,e,n){let s=Jf(n);switch(e){case _c:return i*t;case go:return i*t/s.components*s.byteLength;case _o:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case xo:return i*t*2/s.components*s.byteLength;case xc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case vo:return i*t*4/s.components*s.byteLength;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case So:return Math.max(i,8)*Math.max(t,8)/2;case To:case wo:case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Fr:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Or:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jf(i){switch(i){case Qe:case fc:return{byteLength:1,components:1};case Es:case pc:case Tn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case bn:case fo:case $e:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function np(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let v=h[f],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$p=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,tm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,em=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tg=`#define PHONG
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
}`,wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Lg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:_p,clipping_planes_fragment:xp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:bp,color_pars_vertex:Tp,color_vertex:wp,common:Ap,defaultnormal_vertex:Ep,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Pp,colorspace_fragment:Dp,colorspace_pars_fragment:Lp,envmap_fragment:Np,envmap_common_pars_fragment:Up,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:kp,fog_fragment:Gp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:_m,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:bm,normal_vertex:Tm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Dm,project_vertex:Lm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Gm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:$m,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:ag,cube_frag:og,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:bg,meshphong_vert:Tg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Eg,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Dg,shadow_frag:Lg,sprite_vert:Ng,sprite_frag:Ug},kr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Fi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=Ye),new Ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},el=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new fe(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ti||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nl(i,t,e){return new kr(i,{minFilter:ei,generateMipmaps:t,type:Tn,colorSpace:Zs,depthBuffer:e})}function Is(i,t,e){return new an({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ue,blending:Fi,depthTest:!1,depthWrite:!1})}function zu(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ku(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fg=256,Gu=256,Og=512,Fc=class{constructor(t){this._cubeMapGenerator=new el(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ko(6/r),16),Fg),o=Math.min(2*a,Gu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nl(a,!1,!1),n.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bg());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ti||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ko(s),Gu),Og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bg(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Vn={basic:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:He([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:He([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:He([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:He([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:He([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:He([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:He([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:He([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:He([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:He([bt.lights,bt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Vn.physical={uniforms:He([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Qo={r:0,b:0,g:0},zg=new le,od=new Vt;od.set(-1,0,0,0,1,0,0,0,1);function kg(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ti||_===mi||_===Ir||_===Pr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=t.get(b)}return b}function g(A){let b=A.background,_=f.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(A,_));let w=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Fc(i)),_.renderTarget=p.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function m(A){let b=!1,_=v(A);_===null?x(a,o):_&&_.isColor&&(x(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new fe(new Ee(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:zi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==ue,(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fe(new je(2,2),new an({name:"BackgroundMaterial",uniforms:zi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function x(A,b){A.getRGB(Qo,wc(i)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,x(a,o)},render:m,addToRenderList:M,dispose:y}}function Gg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(U,z,F,G,q){let $=!1,D=d(U,G,F,z);r!==D&&(r=D,c(r.object)),$=f(U,G,F,q),$&&p(U,G,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(U,z,F,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,z,F,G){let q=G.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let D=U.isInstancedMesh===!0?U.id:0,O=$[D];O===void 0&&(O={},$[D]=O);let B=O[F.id];B===void 0&&(B={},O[F.id]=B);let k=B[q];return k===void 0&&(k=h(l()),B[q]=k),k}function h(U){let z=[],F=[],G=[];for(let q=0;q<e;q++)z[q]=0,F[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:G,object:U,attributes:{},index:null}}function f(U,z,F,G){let q=r.attributes,$=z.attributes,D=0,O=F.getAttributes();for(let B in O)if(O[B].location>=0){let tt=q[B],et=$[B];if(et===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),tt===void 0||tt.attribute!==et||et&&tt.data!==et.data)return!0;D++}return r.attributesNum!==D||r.index!==G}function p(U,z,F,G){let q={},$=z.attributes,D=0,O=F.getAttributes();for(let B in O)if(O[B].location>=0){let tt=$[B];tt===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let et={};et.attribute=tt,tt&&tt.data&&(et.data=tt.data),q[B]=et,D++}r.attributes=q,r.attributesNum=D,r.index=G}function v(){let U=r.newAttributes;for(let z=0,F=U.length;z<F;z++)U[z]=0}function g(U){m(U,0)}function m(U,z){let F=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;F[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),q[U]!==z&&(i.vertexAttribDivisor(U,z),q[U]=z)}function M(){let U=r.newAttributes,z=r.enabledAttributes;for(let F=0,G=z.length;F<G;F++)z[F]!==U[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function x(U,z,F,G,q,$,D){D===!0?i.vertexAttribIPointer(U,z,F,q,$):i.vertexAttribPointer(U,z,F,G,q,$)}function y(U,z,F,G){v();let q=G.attributes,$=F.getAttributes(),D=z.defaultAttributeValues;for(let O in $){let B=$[O];if(B.location>=0){let k=q[O];if(k===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){let tt=k.normalized,et=k.itemSize,At=t.get(k);if(At===void 0)continue;let W=At.buffer,nt=At.type,ct=At.bytesPerElement,wt=nt===i.INT||nt===i.UNSIGNED_INT||k.gpuType===fo;if(k.isInterleavedBufferAttribute){let ot=k.data,Rt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ie=k.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Nt=0;Nt<B.locationSize;Nt++)m(B.location+Nt,ot.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)g(B.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Nt=0;Nt<B.locationSize;Nt++)x(B.location+Nt,et/B.locationSize,nt,tt,Rt*ct,(ie+et/B.locationSize*Nt)*ct,wt)}else{if(k.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot,k.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ot=0;ot<B.locationSize;ot++)g(B.location+ot);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ot=0;ot<B.locationSize;ot++)x(B.location+ot,et/B.locationSize,nt,tt,et*ct,et/B.locationSize*ot*ct,wt)}}else if(D!==void 0){let tt=D[O];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}M()}function A(){I();for(let U in n){let z=n[U];for(let F in z){let G=z[F];for(let q in G){let $=G[q];for(let D in $)u($[D].object),delete $[D];delete G[q]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let F in z){let G=z[F];for(let q in G){let $=G[q];for(let D in $)u($[D].object),delete $[D];delete G[q]}}delete n[U.id]}function _(U){for(let z in n){let F=n[z];for(let G in F){let q=F[G];if(q[U.id]===void 0)continue;let $=q[U.id];for(let D in $)u($[D].object),delete $[D];delete q[U.id]}}}function w(U){for(let z in n){let F=n[z],G=U.isInstancedMesh===!0?U.id:0,q=F[G];if(q!==void 0){for(let $ in q){let D=q[$];for(let O in D)u(D[O].object),delete D[O];delete q[$]}delete F[G],Object.keys(F).length===0&&delete n[z]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Hg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Qe&&_!==$e&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,maxSamples:A,samples:b}}function Wg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,x=M*4,y=m.clippingState||null;l.value=y,y=u(p,h,x,f);for(let A=0;A!==x;++A)y[A]=e[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=f;x!==v;++x,y+=4)a.copy(d[x]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Hu=256,Xg=3,qg=20,ld=256,cd=16,Yg=3,$g=new P,Zg=new Wt,Cs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$g}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Zg));let g=new Ts(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,Ko(t))}_fromTexture(t,e){t.mapping===ti||t.mapping===mi?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nl(t,!1,!1),n=Math.log2(t)-Xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=Kg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Jg(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kg(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jg(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ir||f===Pr)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new kr(p.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ir||f===Pr,v=f===ti||f===mi;if(p||v){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Cs(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return p&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Cs(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Ir?h.mapping=ti:f===Pr&&(h.mapping=mi),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function t0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function e0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,x=g.count>=65535?ps:fs,y=new x(Math.ceil(M/3)*6,1),A=y.array;if(v!==null){let _=v.array;m=v.version;for(let w=0,I=0;w<M;w+=3){let R=_[w+0],U=_[w+1],z=_[w+2];A[I++]=R,A[I++]=U,A[I++]=U,A[I++]=z,A[I++]=z,A[I++]=R}}else{m=g.version;for(let _=0,w=0;_<M;_+=3){let I=_+0,R=_+1,U=_+2;A[w++]=I,A[w++]=R,A[w++]=R,A[w++]=U,A[w++]=U,A[w++]=I}}y.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function n0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function i0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s0(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*d),_=new Qs(b,y,A,d);_.type=$e,_.needsUpdate=!0;let w=x*4;for(let R=0;R<d;R++){let U=g[R],z=m[R],F=M[R],G=y*A*4*R;for(let q=0;q<U.count;q++){let $=q*w;f===!0&&(s.fromBufferAttribute(U,q),b[G+$+0]=s.x,b[G+$+1]=s.y,b[G+$+2]=s.z,b[G+$+3]=0),p===!0&&(s.fromBufferAttribute(z,q),b[G+$+4]=s.x,b[G+$+5]=s.y,b[G+$+6]=s.z,b[G+$+7]=0),v===!0&&(s.fromBufferAttribute(F,q),b[G+$+8]=s.x,b[G+$+9]=s.y,b[G+$+10]=s.z,b[G+$+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new at(y,A)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function r0(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var a0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Cr]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function o0(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ve;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));let d=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new fe(u,d),f=new Ar(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,M=null,x=[],y=!1,A=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<x.length;w++){let I=x[w];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){x=b,y=x.length>0&&x[0].isRenderPass===!0;let _=a.width,w=a.height;x.length>0&&o===null&&(o=new sn(_,w,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(_,w,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&x.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Qn(_,w),r===!0&&(c.format=Gn,c.type=Bi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<x.length;R++){let U=x[R];U.setSize&&U.setSize(_,w),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===kn&&x.length===0)return!1;if(M=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=kn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),w=(_-A)/1e3;A=_;let I=a,R=o;for(let U=0;U<x.length;U++){let z=x[U];z.enabled!==!1&&(z.render(b,R,I,w),z.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},oe.getTransfer(p)===ue&&(d.defines.SRGB_TRANSFER="");let U=a0[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(M),b.render(h,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hd=new Oe,ud=new Qn(1,1),dd=new cr(1),fd=new Qs,pd=new za,md=new or,Vu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Le(e,n)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),Le(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Le(e,n)}}function m0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function v0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=Mc,i.needsUpdate=!0),i}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(ud):r=hd,e.setTexture2D(t||r,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(dd):r=md,e.setTextureCube(t||r,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function E0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){let e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function I0(i,t){let e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function P0(i,t){let e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function D0(i,t){let e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L0(i,t){let e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N0(i,t){let e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U0(i,t){i.uniform1iv(this.addr,t)}function F0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function B0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function k0(i,t){i.uniform2uiv(this.addr,t)}function G0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function V0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(ud):a=hd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function W0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function X0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(dd):a=md;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function q0(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return D0;case 35675:return L0;case 35676:return N0;case 5124:case 35670:return U0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return k0;case 36295:return G0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function $u(i,t){i.seq.push(t),i.map[t.id]=t}function $0(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$u(e,c===void 0?new Oc(o,i,t):new Bc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new zc(o),$u(e,d)),e=d}}}var Rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z0=37297,J0=0;function K0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ju=new Vt;function j0(i){oe._getMatrix(Ju,oe.workingColorSpace,i);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Js:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ku(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K0(i.getShaderSource(t),o)}else return r}function Q0(i,t){let e=j0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t_={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Cr]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function e_(i,t){let e=t_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new P;function n_(){oe.getLuminanceCoefficients(tl);let i=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function s_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zr(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(a_,o_)}function o_(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kc(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(l_,c_)}function c_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var h_={[Ui]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d_={[mi]:"ENVMAP_MODE_REFRACTION"};function f_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p_={[sc]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function m_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p_[i.combine]||"ENVMAP_BLENDING_NONE"}function g_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=u_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=f_(e),d=m_(e),h=i_(e),f=s_(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(v=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==kn?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=kc(a),a=ju(a,e),a=Qu(a,e),o=kc(o),o=ju(o,e),o=Qu(o,e),a=td(a),o=td(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+a,x=m+g+o,y=Zu(s,s.VERTEX_SHADER,M),A=Zu(s,s.FRAGMENT_SHADER,x);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(A)||"",G=U.trim(),q=z.trim(),$=F.trim(),D=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,A);else{let B=Ku(s,y,"vertex"),k=Ku(s,A,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+B+`
`+k)}else G!==""?zt("WebGLProgram: Program Info Log:",G):(q===""||$==="")&&(O=!1);O&&(R.diagnostics={runnable:D,programLog:G,vertexShader:{log:q,prefix:v},fragmentShader:{log:$,prefix:g}})}s.deleteShader(y),s.deleteShader(A),_=new Rs(s,p),w=r_(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Z0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var __=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function x_(i){return i===gi||i===Fr||i===Or}function v_(i,t,e,n,s,r){let a=new tr,o=new Gc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,I,R,U,z){let F=R.fog,G=U.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||q,$),O=h[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let k=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=k!==void 0?k.length:0,et=0;G.morphAttributes.position!==void 0&&(et=1),G.morphAttributes.normal!==void 0&&(et=2),G.morphAttributes.color!==void 0&&(et=3);let At,W,nt,ct;if(O){let St=Vn[O];At=St.vertexShader,W=St.fragmentShader}else{At=_.vertexShader,W=_.fragmentShader;let St=o.getVertexShaderStage(_),Kt=o.getFragmentShaderStage(_);o.update(_,St,Kt),nt=St.id,ct=Kt.id}let wt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Rt=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,Nt=!!_.map,Yt=!!_.matcap,qt=!!D,j=qt&&D.isPMREMTexture===!0,dt=!!_.aoMap,ht=!!_.lightMap,ft=!!_.bumpMap&&_.wireframe===!1,lt=!!_.normalMap,Ut=!!_.displacementMap,Dt=!!_.emissiveMap,Xt=!!_.metalnessMap,se=!!_.roughnessMap,ee=_.anisotropy>0,L=_.clearcoat>0,be=_.diffuseRoughness>0,Jt=_.dispersion>0,de=_.retroreflectivity>0,pt=_.iridescence>0,Te=_.sheen>0,Ot=_.transmission>0,Ht=ee&&!!_.anisotropyMap,E=L&&!!_.clearcoatMap,S=L&&!!_.clearcoatNormalMap,H=L&&!!_.clearcoatRoughnessMap,it=be&&!!_.diffuseRoughnessMap,Q=pt&&!!_.iridescenceMap,mt=pt&&!!_.iridescenceThicknessMap,_t=Te&&!!_.sheenColorMap,J=Te&&!!_.sheenRoughnessMap,K=!!_.specularMap,gt=!!_.specularColorMap,Et=!!_.specularIntensityMap,C=Ot&&!!_.transmissionMap,Z=Ot&&!!_.thicknessMap,st=!!_.gradientMap,ut=!!_.alphaMap,yt=_.alphaTest>0,Mt=!!_.alphaHash,kt=!!_.extensions,rt=kn;_.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(rt=i.toneMapping);let $t=j?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Lt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:W,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&U.instanceColor!==null,instancingMorph:Rt&&U.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:Yt,envMap:qt,envMapMode:qt&&D.mapping,envMapPMREM:j,envMapMaxLod:j?$t.length-1:null,envMapSize:j?$t[0].width:null,aoMap:dt,lightMap:ht,bumpMap:ft,normalMap:lt,displacementMap:Ut,emissiveMap:Dt,normalMapObjectSpace:lt&&_.normalMapType===_u,normalMapTangentSpace:lt&&_.normalMapType===Jo,packedNormalMap:lt&&_.normalMapType===Jo&&x_(_.normalMap.format),metalnessMap:Xt,roughnessMap:se,anisotropy:ee,anisotropyMap:Ht,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:be,diffuseRoughnessMap:it,dispersion:Jt,retroreflection:de,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:mt,sheen:Te,sheenColorMap:_t,sheenRoughnessMap:J,specularMap:K,specularColorMap:gt,specularIntensityMap:Et,transmission:Ot,transmissionMap:C,thicknessMap:Z,gradientMap:st,opaque:_.transparent===!1&&_.blending===As&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:yt,alphaHash:Mt,combine:_.combine,mapUv:Nt&&f(_.map.channel),aoMapUv:dt&&f(_.aoMap.channel),lightMapUv:ht&&f(_.lightMap.channel),bumpMapUv:ft&&f(_.bumpMap.channel),normalMapUv:lt&&f(_.normalMap.channel),displacementMapUv:Ut&&f(_.displacementMap.channel),emissiveMapUv:Dt&&f(_.emissiveMap.channel),metalnessMapUv:Xt&&f(_.metalnessMap.channel),roughnessMapUv:se&&f(_.roughnessMap.channel),anisotropyMapUv:Ht&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:Et&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:ut&&f(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(lt||ee),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Nt||ut),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&lt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zn,flipSided:_.side===Ue,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=h[_.type],I;if(w){let R=Vn[w];I=Fu.clone(R.uniforms)}else I=_.uniforms;return I}function x(_,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new g_(i,w,_,s),c.push(I),u.set(w,I)),I}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:x,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,g,m){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[t]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=a(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=g,M.group=m),t++,M}function l(h,f,p,v,g,m,M){M.reversedDepth===!0&&(g=-g);let x=o(h,f,p,v,g,m);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):e.push(x)}function c(h,f,p,v,g,m){let M=o(h,f,p,v,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function u(h,f){e.length>1&&e.sort(h||M_),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function S_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Wt};break;case"SpotLight":e={position:new P,direction:new P,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function A_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E_(i){let t=new b_,e=T_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new le,a=new le;function o(c){let u=0,d=0,h=0,f=0,p=0,v=0,g=0,m=0,M=0,x=0,y=0,A=0,b=0,_=0,w=0,I=0;c.sort(A_);for(let U=0,z=c.length;U<z;U++){let F=c[U],G=F.color,q=F.intensity,$=F.distance,D=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===gi?D=F.shadow.map.texture:D=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=G.r*q,d+=G.g*q,h+=G.b*q;else if(F.isSunLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,k=e.get(F);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=D;let tt=B.getViewportCount();for(let et=0;et<tt;et++)n.sunShadowMatrix[v+et]=B.getMatrix(et),n.sunShadowCascade[v+et]=B._cascadeData[et];v+=tt,p++}n.sun[f]=O,f++}else if(F.isDirectionalLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,k=e.get(F);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[g]=k,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=O,g++}else if(F.isSpotLight){let O=t.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(G).multiplyScalar(q),O.distance=$,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,n.spot[M]=O;let B=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,B.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[M]=B.matrix,F.castShadow){let k=e.get(F);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=D,_++}M++}else if(F.isRectAreaLight){let O=t.get(F);O.color.copy(G).multiplyScalar(q),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=O,x++}else if(F.isPointLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let B=F.shadow,k=e.get(F);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=F.shadow.matrix,b++}n.point[m]=O,m++}else if(F.isHemisphereLight){let O=t.get(F);O.skyColor.copy(F.color).multiplyScalar(q),O.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[y]=O,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==x||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=x,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=M,R.rectAreaLength=x,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=w,n.version=w_++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let M=0,x=c.length;M<x;M++){let y=c[M];if(y.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(y.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sd(i){let t=new E_(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function R_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sd(i),t.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,P_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],D_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],rd=new le,Br=new P,Uc=new P;function L_(i,t,e){let n=new ci,s=new at,r=new at,a=new me,o=new Ja,l=new Ka,c={},u=e.maxTextureSize,d={[Bn]:Ue,[Ue]:Bn,[zn]:zn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:C_,fragmentShader:I_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ui;let m=this.type;this.render=function(b,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===$h&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ui);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Fi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(q=>q.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,q=b.length;G<q;G++){let $=b[G],D=$.shadow;if(D===void 0){zt("WebGLShadowMap:",$,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let O=D.getFrameExtents();s.multiply(O),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,D.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ws){if($.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new sn(s.x,s.y,{format:gi,type:Tn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),D.map.texture.name=$.name+".shadowMap",D.map.depthTexture=new Qn(s.x,s.y,$e),D.map.depthTexture.name=$.name+".shadowMapDepth",D.map.depthTexture.format=Ln,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Me,D.map.depthTexture.magFilter=Me}else $.isPointLight?(D.map=new kr(s.x),D.map.depthTexture=new cr(s.x,bn)):(D.map=new sn(s.x,s.y),D.map.depthTexture=new Qn(s.x,s.y,bn)),D.map.depthTexture.name=$.name+".shadowMap",D.map.depthTexture.format=Ln,this.type===Ui?(D.map.depthTexture.compareFunction=B?yc:vc,D.map.depthTexture.minFilter=Ye,D.map.depthTexture.magFilter=Ye):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Me,D.map.depthTexture.magFilter=Me);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let k=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();$.isPointLight!==!0&&D.updateMatrices($,w);let tt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let et=0;et<k;et++){let At=D.getCamera(et);if($.isPointLight){let W=D.camera,nt=D.matrix,ct=$.distance||W.far;ct!==W.far&&(W.far=ct,W.updateProjectionMatrix()),Br.setFromMatrixPosition($.matrixWorld),W.position.copy(Br),Uc.copy(W.position),Uc.add(P_[et]),W.up.copy(D_[et]),W.lookAt(Uc),W.updateMatrixWorld(),nt.makeTranslation(-Br.x,-Br.y,-Br.z),rd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D._frustum.setFromProjectionMatrix(rd,W.coordinateSystem,W.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,et),i.clear();else{et===0&&(i.setRenderTarget(D.map),i.clear());let W=D.getViewport(et);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),z.viewport(a)}n=D.getFrustum(et),y(_,w,At,$,tt,this.type)}D.isPointLightShadow!==!0&&this.type===ws&&M(D,w),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,U)};function M(b,_){let w=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(s.x,s.y,{format:gi,type:Tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,h,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,f,v,null)}function x(b,_,w,I){let R=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=R.uuid,F=_.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let q=G[F];q===void 0&&(q=R.clone(),G[F]=q,_.addEventListener("dispose",A)),R=q}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ws?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=w}return R}function y(b,_,w,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===ws)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let G=t.update(b),q=b.material;if(Array.isArray(q)){let $=G.groups;for(let D=0,O=$.length;D<O;D++){let B=$[D],k=q[B.materialIndex];if(k&&k.visible){let tt=x(b,k,I,U);b.onBeforeShadow(i,b,_,w,G,tt,B),i.renderBufferDirect(w,null,G,tt,b,B),b.onAfterShadow(i,b,_,w,G,tt,B)}}}else if(q.visible){let $=x(b,q,I,U);b.onBeforeShadow(i,b,_,w,G,$,null),i.renderBufferDirect(w,null,G,$,b,null),b.onAfterShadow(i,b,_,w,G,$,null)}}let F=b.children;for(let G=0,q=F.length;G<q;G++)y(F[G],_,w,I,R,U)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function N_(i,t){function e(){let C=!1,Z=new me,st=null,ut=new me(0,0,0,0);return{setMask:function(yt){st!==yt&&!C&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){C=yt},setClear:function(yt,Mt,kt,rt,$t){$t===!0&&(yt*=rt,Mt*=rt,kt*=rt),Z.set(yt,Mt,kt,rt),ut.equals(Z)===!1&&(i.clearColor(yt,Mt,kt,rt),ut.copy(Z))},reset:function(){C=!1,st=null,ut.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,st=null,ut=null,yt=null;return{setReversed:function(Mt){if(Z!==Mt){let kt=t.get("EXT_clip_control");Mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return Z},setTest:function(Mt){Mt?ot(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!C&&(i.depthMask(Mt),st=Mt)},setFunc:function(Mt){if(Z&&(Mt=Eu[Mt]),ut!==Mt){switch(Mt){case Ea:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Mt}},setLocked:function(Mt){C=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,Z&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){C=!1,st=null,ut=null,yt=null,Z=!1}}}function s(){let C=!1,Z=null,st=null,ut=null,yt=null,Mt=null,kt=null,rt=null,$t=null;return{setTest:function(Lt){C||(Lt?ot(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(Lt){Z!==Lt&&!C&&(i.stencilMask(Lt),Z=Lt)},setFunc:function(Lt,St,Kt){(st!==Lt||ut!==St||yt!==Kt)&&(i.stencilFunc(Lt,St,Kt),st=Lt,ut=St,yt=Kt)},setOp:function(Lt,St,Kt){(Mt!==Lt||kt!==St||rt!==Kt)&&(i.stencilOp(Lt,St,Kt),Mt=Lt,kt=St,rt=Kt)},setLocked:function(Lt){C=Lt},setClear:function(Lt){$t!==Lt&&(i.clearStencil(Lt),$t=Lt)},reset:function(){C=!1,Z=null,st=null,ut=null,yt=null,Mt=null,kt=null,rt=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,g=!1,m=null,M=null,x=null,y=null,A=null,b=null,_=null,w=new Wt(0,0,0),I=0,R=!1,U=null,z=null,F=null,G=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=O>=2);let k=null,tt={},et=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),W=new me().fromArray(et),nt=new me().fromArray(At);function ct(C,Z,st,ut){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(C,Mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<st;kt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let wt={};wt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(os),lt(!1),Ut(Ql),ot(i.CULL_FACE),ht(Fi);function ot(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Rt(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ie(C,Z){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[C]===Z?!1:(i.bindFramebuffer(C,Z),h[C]=Z,!0)}function Nt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Yt(C,Z){let st=p,ut=!1;if(C){st=f.get(Z),st===void 0&&(st=[],f.set(Z,st));let yt=C.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,kt=yt.length;Mt<kt;Mt++)st[Mt]=i.COLOR_ATTACHMENT0+Mt;st.length=yt.length,ut=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ut=!0);ut&&i.drawBuffers(st)}function qt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let j={[Oi]:i.FUNC_ADD,[Jh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};j[jh]=i.MIN,j[Qh]=i.MAX;let dt={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,Z,st,ut,yt,Mt,kt,rt,$t,Lt){if(C===Fi){g===!0&&(Rt(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),C!==Zh){if(C!==m||Lt!==R){if((M!==Oi||A!==Oi)&&(i.blendEquation(i.FUNC_ADD),M=Oi,A=Oi),Lt)switch(C){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Bt("WebGLState: Invalid blending: ",C);break}else switch(C){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",C);break}x=null,y=null,b=null,_=null,w.set(0,0,0),I=0,m=C,R=Lt}return}yt=yt||Z,Mt=Mt||st,kt=kt||ut,(Z!==M||yt!==A)&&(i.blendEquationSeparate(j[Z],j[yt]),M=Z,A=yt),(st!==x||ut!==y||Mt!==b||kt!==_)&&(i.blendFuncSeparate(dt[st],dt[ut],dt[Mt],dt[kt]),x=st,y=ut,b=Mt,_=kt),(rt.equals(w)===!1||$t!==I)&&(i.blendColor(rt.r,rt.g,rt.b,$t),w.copy(rt),I=$t),m=C,R=!1}function ft(C,Z){C.side===zn?Rt(i.CULL_FACE):ot(i.CULL_FACE);let st=C.side===Ue;Z&&(st=!st),lt(st),C.blending===As&&C.transparent===!1?ht(Fi):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ut=C.stencilWrite;o.setTest(ut),ut&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Xt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function Ut(C){C!==qh?(ot(i.CULL_FACE),C!==z&&(C===Ql?i.cullFace(i.BACK):C===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),z=C}function Dt(C){C!==F&&(D&&i.lineWidth(C),F=C)}function Xt(C,Z,st){C?(ot(i.POLYGON_OFFSET_FILL),(G!==Z||q!==st)&&(G=Z,q=st,a.getReversed()&&(Z=-Z,st=-st),i.polygonOffset(Z,st))):Rt(i.POLYGON_OFFSET_FILL)}function se(C){C?ot(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function ee(C){C===void 0&&(C=i.TEXTURE0+$-1),k!==C&&(i.activeTexture(C),k=C)}function L(C,Z,st){st===void 0&&(k===null?st=i.TEXTURE0+$-1:st=k);let ut=tt[st];ut===void 0&&(ut={type:void 0,texture:void 0},tt[st]=ut),(ut.type!==C||ut.texture!==Z)&&(k!==st&&(i.activeTexture(st),k=st),i.bindTexture(C,Z||wt[C]),ut.type=C,ut.texture=Z)}function be(){let C=tt[k];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function pt(){try{i.texSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Te(){try{i.texSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function S(){try{i.texStorage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function H(){try{i.texImage2D(...arguments)}catch(C){Bt("WebGLState:",C)}}function it(){try{i.texImage3D(...arguments)}catch(C){Bt("WebGLState:",C)}}function Q(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function mt(C,Z){d[C]!==Z&&(i.pixelStorei(C,Z),d[C]=Z)}function _t(C){W.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),W.copy(C))}function J(C){nt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),nt.copy(C))}function K(C,Z){let st=c.get(Z);st===void 0&&(st=new WeakMap,c.set(Z,st));let ut=st.get(C);ut===void 0&&(ut=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,ut,ut),st.set(C,ut))}function gt(C,Z,st){let yt=c.get(Z).get(C);l[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},k=null,tt={},h={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,M=null,x=null,y=null,A=null,b=null,_=null,w=new Wt(0,0,0),I=0,R=!1,U=null,z=null,F=null,G=null,q=null,W.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Rt,bindFramebuffer:ie,getBoundFramebuffer:Nt,drawBuffers:Yt,useProgram:qt,setBlending:ht,setMaterial:ft,setFlipSided:lt,setCullFace:Ut,setLineWidth:Dt,setPolygonOffset:Xt,setScissorTest:se,activeTexture:ee,bindTexture:L,unbindTexture:be,compressedTexImage2D:Jt,compressedTexImage3D:de,texImage2D:H,texImage3D:it,pixelStorei:mt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:gt,texStorage2D:E,texStorage3D:S,texSubImage2D:pt,texSubImage3D:Te,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:_t,viewport:J,reset:Et}}function U_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return g?new OffscreenCanvas(E,S):Ks("canvas")}function M(E,S,H){let it=1,Q=Ht(E);if((Q.width>H||Q.height>H)&&(it=H/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let mt=Math.floor(it*Q.width),_t=Math.floor(it*Q.height);h===void 0&&(h=m(mt,_t));let J=S?m(mt,_t):h;return J.width=mt,J.height=_t,J.getContext("2d").drawImage(E,0,0,mt,_t),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+mt+"x"+_t+")."),J}else return"data"in E&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function x(E){return E.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function y(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,H,it,Q,mt=!1){if(E!==null){if(i[E]!==void 0)return i[E];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let _t;it&&(_t=t.get("EXT_texture_norm16"),_t||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),H===i.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),S===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),H===i.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),H===i.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let K=mt?Js:oe.getTransfer(Q);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),H===i.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(E,S){let H;return E?S===null||S===bn||S===Bi?H=i.DEPTH24_STENCIL8:S===$e?H=i.DEPTH32F_STENCIL8:S===Es&&(H=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bn||S===Bi?H=i.DEPTH_COMPONENT24:S===$e?H=i.DEPTH_COMPONENT32F:S===Es&&(H=i.DEPTH_COMPONENT16),H}function w(E,S){return x(E)===!0||E.isFramebufferTexture&&E.minFilter!==Me&&E.minFilter!==Ye?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function I(E){let S=new WeakRef(E);n.get(E).__ref=S,p.add(S),v.register(E,S,S)}function R(E){let S=n.get(E).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function U(E){F(E.target)}function z(E){G(E.target)}function F(E){E.removeEventListener("dispose",U),R(E),$(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function G(E){E.removeEventListener("dispose",z),R(E),O(E)}function q(){for(let E of p){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):F(S))}p.clear(),d.clear()}function $(E){let S=n.get(E);if(S.__webglInit===void 0)return;let H=E.source,it=f.get(H);if(it){let Q=it[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(E),Object.keys(it).length===0&&f.delete(H)}n.remove(E)}function D(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let H=E.source,it=f.get(H);delete it[S.__cacheKey],a.memory.textures--}function O(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&F(H),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let mt=0;mt<S.__webglFramebuffer[Q].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let it=E.textures;for(let Q=0,mt=it.length;Q<mt;Q++){let _t=n.get(it[Q]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(E)}let B=0;function k(){B=0}function tt(){return B}function et(E){B=E}function At(){let E=B;return E>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function W(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function nt(E,S){let H=n.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let it=E.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(H,E,S);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function ct(E,S){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ht(H,E,S);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function wt(E,S){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){ht(H,E,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function ot(E,S){let H=n.get(E);if(E.version>0&&H.__version!==E.version){ft(H,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Rt={[Dn]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},ie={[Me]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Nt={[vu]:i.NEVER,[Mc]:i.ALWAYS,[yu]:i.LESS,[vc]:i.LEQUAL,[Mu]:i.EQUAL,[yc]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function Yt(E,S){let H=S.magFilter,it=S.minFilter;if(S.type===$e&&S.format!==Ln&&S.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((H!==Me||it!==Me&&it!==uo)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Me,it=it!==Me&&it!==Ye&&S.mipmaps.length>0?uo:Me),i.texParameteri(E,i.TEXTURE_WRAP_S,Rt[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Rt[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Rt[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ie[H]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ie[it]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Me||S.minFilter!==dc&&S.minFilter!==ei||S.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function qt(E,S){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",U),I(S));let it=S.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let mt=W(S);if(mt!==E.__cacheKey){Q[mt]===void 0&&(Q[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[mt].usedTimes++;let _t=Q[E.__cacheKey];_t!==void 0&&(Q[E.__cacheKey].usedTimes--,_t.usedTimes===0&&D(S)),E.__cacheKey=mt,E.__webglTexture=Q[mt].texture}return H}function j(E,S,H){return Math.floor(Math.floor(E/H)/S)}function dt(E,S,H,it){let mt=E.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,it,S.data);else{mt.sort((Et,C)=>Et.start-C.start);let _t=0;for(let Et=1;Et<mt.length;Et++){let C=mt[_t],Z=mt[Et],st=C.start+C.count,ut=j(Z.start,S.width,4),yt=j(C.start,S.width,4);Z.start<=st+1&&ut===yt&&j(Z.start+Z.count-1,S.width,4)===ut?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++_t,mt[_t]=Z)}mt.length=_t+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Et=0,C=mt.length;Et<C;Et++){let Z=mt[Et],st=Math.floor(Z.start/4),ut=Math.ceil(Z.count/4),yt=st%S.width,Mt=Math.floor(st/S.width),kt=ut,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,kt,rt,H,it,S.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ht(E,S,H){let it=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=i.TEXTURE_3D);let Q=qt(E,S),mt=S.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+H);let _t=n.get(mt);if(mt.version!==_t.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),$t=S.colorSpace===ln?null:oe.getPrimaries(S.colorSpace),Lt=S.colorSpace===ln||rt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=M(S.image,!1,s.maxTextureSize);K=Ot(S,K);let gt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),C=b(S.internalFormat,gt,Et,S.normalized,S.colorSpace,S.isVideoTexture);Yt(it,S);let Z,st=S.mipmaps,ut=S.isVideoTexture!==!0,yt=_t.__version===void 0||Q===!0,Mt=mt.dataReady,kt=w(S,K);if(S.isDepthTexture)C=_(S.format===Gn,S.type),yt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,gt,Et,null));else if(S.isDataTexture)if(st.length>0){ut&&yt&&e.texStorage2D(i.TEXTURE_2D,kt,C,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)Z=st[rt],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,gt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,rt,C,Z.width,Z.height,0,gt,Et,Z.data);S.generateMipmaps=!1}else ut?(yt&&e.texStorage2D(i.TEXTURE_2D,kt,C,K.width,K.height),Mt&&dt(S,K,gt,Et)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,gt,Et,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ut&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,st[0].width,st[0].height,K.depth);for(let rt=0,$t=st.length;rt<$t;rt++)if(Z=st[rt],S.format!==wn)if(gt!==null)if(ut){if(Mt)if(S.layerUpdates.size>0){let Lt=Rc(Z.width,Z.height,S.format,S.type);for(let St of S.layerUpdates){let Kt=Z.data.subarray(St*Lt/Z.data.BYTES_PER_ELEMENT,(St+1)*Lt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,St,Z.width,Z.height,1,gt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,gt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,C,Z.width,Z.height,K.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,gt,Et,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,C,Z.width,Z.height,K.depth,0,gt,Et,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ut&&yt&&e.texStorage2D(i.TEXTURE_2D,kt,C,st[0].width,st[0].height);for(let rt=0,$t=st.length;rt<$t;rt++)Z=st[rt],S.format!==wn?gt!==null?ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,gt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,C,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Z.width,Z.height,gt,Et,Z.data):e.texImage2D(i.TEXTURE_2D,rt,C,Z.width,Z.height,0,gt,Et,Z.data)}else if(S.isDataArrayTexture)if(ut){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,C,K.width,K.height,K.depth),Mt)if(S.layerUpdates.size>0){let rt=Rc(K.width,K.height,S.format,S.type);for(let $t of S.layerUpdates){let Lt=K.data.subarray($t*rt/K.data.BYTES_PER_ELEMENT,($t+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,gt,Et,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,gt,Et,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,gt,Et,K.data);else if(S.isData3DTexture)ut?(yt&&e.texStorage3D(i.TEXTURE_3D,kt,C,K.width,K.height,K.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,gt,Et,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,gt,Et,K.data);else if(S.isFramebufferTexture){if(yt)if(ut)e.texStorage2D(i.TEXTURE_2D,kt,C,K.width,K.height);else{let rt=K.width,$t=K.height;for(let Lt=0;Lt<kt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,C,rt,$t,0,gt,Et,null),rt>>=1,$t>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),d.add(S),rt.onpaint=Kt=>{let Ce=Kt.changedElements;for(let mn of d)Ce.includes(mn.image)&&(mn.needsUpdate=!0)},rt.requestPaint();return}let $t;try{$t=rt.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;rt.requestPaint();return}let Lt=Math.ceil($t.width),St=Math.ceil($t.height);if(Lt===0||St===0)return;(yt||E.__width!==Lt||E.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Lt,E.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Lt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ut&&yt){let rt=Ht(st[0]);e.texStorage2D(i.TEXTURE_2D,kt,C,rt.width,rt.height)}for(let rt=0,$t=st.length;rt<$t;rt++)Z=st[rt],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,gt,Et,Z):e.texImage2D(i.TEXTURE_2D,rt,C,gt,Et,Z);S.generateMipmaps=!1}else if(ut){if(yt){let rt=Ht(K);e.texStorage2D(i.TEXTURE_2D,kt,C,rt.width,rt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Et,K)}else e.texImage2D(i.TEXTURE_2D,0,C,gt,Et,K);x(S)&&S.mipmapsAutoUpdate===!0&&y(it),_t.__version=mt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ft(E,S,H){if(S.image.length!==6)return;let it=qt(E,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let mt=n.get(Q);if(Q.version!==mt.__version||it===!0){e.activeTexture(i.TEXTURE0+H);let _t=oe.getPrimaries(oe.workingColorSpace),J=S.colorSpace===ln?null:oe.getPrimaries(S.colorSpace),K=S.colorSpace===ln||_t===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Et=S.image[0]&&S.image[0].isDataTexture,C=[];for(let St=0;St<6;St++)!gt&&!Et?C[St]=M(S.image[St],!0,s.maxCubemapSize):C[St]=Et?S.image[St].image:S.image[St],C[St]=Ot(S,C[St]);let Z=C[0],st=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),yt=b(S.internalFormat,st,ut,S.normalized,S.colorSpace),Mt=S.isVideoTexture!==!0,kt=mt.__version===void 0||it===!0,rt=Q.dataReady,$t=w(S,Z);Yt(i.TEXTURE_CUBE_MAP,S);let Lt;if(S.isDepthTexture){if(yt=_(S.format===Gn,S.type),kt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,Z.width,Z.height,0,st,ut,null)}else if(gt){Mt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,Z.width,Z.height);for(let St=0;St<6;St++){Lt=C[St].mipmaps;for(let Kt=0;Kt<Lt.length;Kt++){let Ce=Lt[Kt];S.format!==wn?st!==null?Mt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Ce.width,Ce.height,st,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Ce.width,Ce.height,0,Ce.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Ce.width,Ce.height,st,ut,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Ce.width,Ce.height,0,st,ut,Ce.data)}}}else{if(Lt=S.mipmaps,Mt&&kt){Lt.length>0&&$t++;let St=Ht(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Et){Mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,C[St].width,C[St].height,st,ut,C[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,C[St].width,C[St].height,0,st,ut,C[St].data);for(let Kt=0;Kt<Lt.length;Kt++){let mn=Lt[Kt].image[St].image;Mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,mn.width,mn.height,st,ut,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,mn.width,mn.height,0,st,ut,mn.data)}}else{Mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,ut,C[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,st,ut,C[St]);for(let Kt=0;Kt<Lt.length;Kt++){let Ce=Lt[Kt];Mt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,st,ut,Ce.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,st,ut,Ce.image[St])}}}x(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),mt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function lt(E,S,H,it,Q,mt){let _t=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=b(H.internalFormat,_t,J,H.normalized,H.colorSpace),gt=n.get(S),Et=n.get(H);if(Et.__renderTarget=S,!gt.__hasExternalTextures){let C=Math.max(1,S.width>>mt),Z=Math.max(1,S.height>>mt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,mt,K,C,Z,S.depth,0,_t,J,null):e.texImage2D(Q,mt,K,C,Z,0,_t,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,Et.__webglTexture,0,de(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,Et.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(E,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let it=S.depthTexture,Q=it&&it.isDepthTexture?it.type:null,mt=_(S.stencilBuffer,Q),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),mt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,E)}else{let it=S.textures;for(let Q=0;Q<it.length;Q++){let mt=it[Q],_t=r.convert(mt.format,mt.colorSpace),J=r.convert(mt.type),K=b(mt.internalFormat,_t,J,mt.normalized,mt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(S),K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(E,S,H){let it=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let mt=it?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),it?ot(S.depthTexture,0):nt(S.depthTexture,0);let _t=Q.__webglTexture,J=de(S),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,gt=S.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ln)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,K,_t,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,gt,K,_t,0);else if(S.depthTexture.format===Gn)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,K,_t,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,gt,K,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(E){let S=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),it){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=it}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Dt(S.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?Dt(S.__webglFramebuffer[0],E,0):Dt(S.__webglFramebuffer,E,0);else if(H){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]===void 0)S.__webglDepthbuffer[it]=i.createRenderbuffer(),Ut(S.__webglDepthbuffer[it],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,mt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ut(S.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,S,H){let it=n.get(E);S!==void 0&&lt(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Xt(E)}function ee(E){let S=E.texture,H=n.get(E),it=n.get(S);E.addEventListener("dispose",z),I(E);let Q=E.textures,mt=E.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=S.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(_t)for(let J=0,K=Q.length;J<K;J++){let gt=n.get(Q[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pt(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let gt=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),C=b(K.internalFormat,gt,Et,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Z=de(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)lt(H.__webglFramebuffer[J][K],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else lt(H.__webglFramebuffer[J],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);x(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let J=0,K=Q.length;J<K;J++){let gt=Q[J],Et=n.get(gt),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Et.__webglTexture),Yt(C,gt),lt(H.__webglFramebuffer,E,gt,i.COLOR_ATTACHMENT0+J,C,0),x(gt)&&y(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),Yt(J,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)lt(H.__webglFramebuffer[K],E,S,i.COLOR_ATTACHMENT0,J,K);else lt(H.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,J,0);x(S)?y(J):S.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Xt(E)}function L(E){let S=E.textures;for(let H=0,it=S.length;H<it;H++){let Q=S[H];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let mt=A(E),_t=n.get(Q).__webglTexture;e.bindTexture(mt,_t),y(mt),e.unbindTexture()}}}let be=[];function Jt(E){if(E.samples>0){if(pt(E)===!1){let S=E.textures,H=E.width,it=E.height,Q=i.COLOR_BUFFER_BIT,mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(E),J=S.length>1;if(J)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Et=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,Q,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&be.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Et=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function de(E){return Math.min(s.maxSamples,E.samples)}function pt(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Te(E){let S=a.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function Ot(E,S){let H=E.colorSpace,it=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Zs&&H!==ln&&(oe.getTransfer(H)===ue?(it!==wn||Q!==Qe)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",H)),S}function Ht(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=k,this.getTextureUnits=tt,this.setTextureUnits=et,this.setTexture2D=nt,this.setTexture2DArray=ct,this.setTexture3D=wt,this.setTextureCube=ot,this.rebindTextures=se,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=pt,this.dispose=q}function F_(i,t){function e(n,s=ln){let r,a=oe.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===xc)return i.RGB;if(n===wn)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Dr||n===Lr||n===Nr||n===Ur)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===wo||n===Ao||n===Eo||n===Ro||n===Fr||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===wo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Do||n===Lo||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===Or||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Vc,m={},M=e.getContextAttributes(),x=null,y=null,A=[],b=[],_=new at,w=null,I=null,R=new qe;R.viewport=new me;let U=new qe;U.viewport=new me;let z=[R,U],F=new co,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=A[W];return nt===void 0&&(nt=new us,A[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=A[W];return nt===void 0&&(nt=new us,A[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=A[W];return nt===void 0&&(nt=new us,A[W]=nt),nt.getHandSpace()};function $(W){let nt=b.indexOf(W.inputSource);if(nt===-1)return;let ct=A[nt];ct!==void 0&&(ct.update(W.inputSource,W.frame,c||a),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",O);for(let W=0;W<A.length;W++){let nt=b[W];nt!==null&&(b[W]=null,A[W].disconnect(nt))}G=null,q=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(x),f=null,h=null,d=null,s=null,y=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",D),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,wt=null,ot=null;M.depth&&(ot=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=M.stencil?Gn:Ln,wt=M.stencil?Bi:bn);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Rt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new sn(h.textureWidth,h.textureHeight,{format:wn,type:Qe,depthTexture:new Qn(h.textureWidth,h.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(W){for(let nt=0;nt<W.removed.length;nt++){let ct=W.removed[nt],wt=b.indexOf(ct);wt>=0&&(b[wt]=null,A[wt].disconnect(ct))}for(let nt=0;nt<W.added.length;nt++){let ct=W.added[nt],wt=b.indexOf(ct);if(wt===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=b.length){b.push(ct),wt=Rt;break}else if(b[Rt]===null){b[Rt]=ct,wt=Rt;break}if(wt===-1)break}let ot=A[wt];ot&&ot.connect(ct)}}function B(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,ct=W.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),F.near=U.near=R.near=nt,F.far=U.far=R.far=ct,(G!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,q=F.far),F.layers.mask=W.layers.mask|6,R.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let wt=W.parent,ot=F.cameras;B(F,wt);for(let Rt=0;Rt<ot.length;Rt++)B(ot[Rt],wt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),k(W,F,wt)};function k(W,nt,ct){ct===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(W){return m[W]};let tt=null;function et(W,nt){if(u=nt.getViewerPose(c||a),p=nt,u!==null){let ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let wt=!1;ct.length!==F.cameras.length&&(F.cameras.length=0,wt=!0);for(let Nt=0;Nt<ct.length;Nt++){let Yt=ct[Nt],qt=null;if(f!==null)qt=f.getViewport(Yt);else{let dt=d.getViewSubImage(h,Yt);qt=dt.viewport,Nt===0&&(t.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(y))}let j=z[Nt];j===void 0&&(j=new qe,j.layers.enable(Nt),j.viewport=new me,z[Nt]=j),j.matrix.fromArray(Yt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Yt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(qt.x,qt.y,qt.width,qt.height),Nt===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),wt===!0&&F.cameras.push(j)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Nt=d.getDepthInformation(ct[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<ct.length;Nt++){let Yt=ct[Nt].camera;if(Yt){let qt=m[Yt];qt||(qt=new hr,m[Yt]=qt);let j=d.getCameraImage(Yt);qt.sourceTexture=j}}}}for(let ct=0;ct<A.length;ct++){let wt=b[ct],ot=A[ct];wt!==null&&ot!==void 0&&ot.update(wt,nt,c||a)}tt&&tt(W,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let At=new ad;At.setAnimationLoop(et),this.setAnimationLoop=function(W){tt=W},this.dispose=function(){}}},z_=new le,gd=new Vt;gd.set(-1,0,0,0,1,0,0,0,1);function k_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,x,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ue&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ue&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ue&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,t,e,n){let s={},r={};function a(M,x){let y=x.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,x){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",g));let A=x.program;n.updateUBOMapping(M,A);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let x=i.createBuffer(),y=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(M){let x=s[M.id],y=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,_=y.length;b<_;b++){let w=y[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)u(w[I],b,I,A);else u(w,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,x,y,A){if(h(M,x,y,A)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let R=_[I],U=v(R,!0);d(R,M.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,x,y){typeof M=="number"||typeof M=="boolean"?x[y]=M:M.isMatrix3?(x[y]=M.elements[0],x[y+1]=M.elements[1],x[y+2]=M.elements[2],x[y+3]=0,x[y+4]=M.elements[3],x[y+5]=M.elements[4],x[y+6]=M.elements[5],x[y+7]=0,x[y+8]=M.elements[6],x[y+9]=M.elements[7],x[y+10]=M.elements[8],x[y+11]=0):ArrayBuffer.isView(M)?x.set(M.subarray(0,x.length-y),y):M.toArray(x,y)}function h(M,x,y,A){let b=M.value,_=x+"_"+y;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let w=A[_],I=!1;for(let R=0;R<b.length;R++)f(b[R],w,R)===!0&&(I=!0);return I}return f(b,A,_)}function f(M,x,y){if(x[y]===void 0)return typeof M=="number"||typeof M=="boolean"?x[y]=M:ArrayBuffer.isView(M)?x[y]=M.slice():x[y]=M.clone(),!0;{let A=x[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return x[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let x=M.uniforms,y=0,A=16;for(let _=0,w=x.length;_<w;_++){let I=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,U=I.length;R<U;R++){let z=I[R],F=Array.isArray(z.value)?z.value:[z.value],G=Array.isArray(x[_])||Array.isArray(z.value),q=y;for(let D=0,O=F.length;D<O;D++){let B=F[D],k=v(B,G),tt=y%A,et=tt%k.boundary,At=tt+et;y+=et,At!==0&&A-At<k.storage&&(y+=A-At),D===0&&(q=y),y+=k.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((y-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let b=y%A;return b>0&&(y+=A-b),M.__size=y,M.__cache={},this}function v(M,x){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",M),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let x=M.target;x.removeEventListener("dispose",g),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function V_(){return Hn===null&&(Hn=new rr(H_,16,16,gi,Tn),Hn.name="DFG_LUT",Hn.minFilter=Ye,Hn.magFilter=Ye,Hn.wrapS=In,Hn.wrapT=In,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var il=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,g=new Set([vo,xo,_o]),m=new Set([Qe,bn,Es,Bi,po,mo]),M=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,F=null,G=null,q=null;this._outputColorSpace=Xe;let $=0,D=0,O=null,B=-1,k=null,tt=new me,et=new me,At=null,W=new Wt(0),nt=0,ct=e.width,wt=e.height,ot=1,Rt=null,ie=null,Nt=new me(0,0,ct,wt),Yt=new me(0,0,ct,wt),qt=!1,j=new ci,dt=new ka,ht=!1,ft=!1,lt=new le,Ut=new P,Dt=new me,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ee(){return O===null?ot:1}let L=n;function be(T,N){return e.getContext(T,N)}let Jt,de,pt,Te,Ot,Ht,E,S,H,it,Q,mt,_t,J,K,gt,Et,C,Z,st,ut,yt,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),L===null){let N="webgl2";if(L=be(N,T),L===null)throw be(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(T){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Bt("WebGLRenderer: "+T.message),T}function kt(){Jt=new t0(L),Jt.init(),ut=new F_(L,Jt),de=new Vg(L,Jt,t,ut),pt=new N_(L,Jt),de.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),F=L.createFramebuffer(),G=L.createFramebuffer(),q=L.createFramebuffer(),Te=new i0(L),Ot=new y_,Ht=new U_(L,Jt,pt,Ot,de,ut,Te),E=new Qg(R),S=new np(L),yt=new Gg(L,S),H=new e0(L,S,Te,yt),it=new r0(L,H,S,yt,Te),C=new s0(L,de,Ht),K=new Wg(Ot),Q=new v_(R,E,Jt,de,yt,K),mt=new k_(R,Ot),_t=new S_,J=new R_(Jt),Et=new kg(R,E,pt,it,p,l),gt=new L_(R,it,de),Mt=new G_(L,Te,de,pt),Z=new Hg(L,Jt,Te),st=new n0(L,Jt,Te),Te.programs=Q.programs,R.capabilities=de,R.extensions=Jt,R.properties=Ot,R.renderLists=_t,R.shadowMap=gt,R.state=pt,R.info=Te}v!==Qe&&(I=new o0(v,e.width,e.height,o,s,r));let rt=new Wc(R,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Jt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Jt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(T){T===void 0||T===ot||(ot=T,this.setSize(ct,wt,!1))},this.getSize=function(T){return T.set(ct,wt)},this.setSize=function(T,N,Y=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,wt=N,e.width=Math.floor(T*ot),e.height=Math.floor(N*ot),Y===!0&&(e.style.width=T+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(ct*ot,wt*ot).floor()},this.setDrawingBufferSize=function(T,N,Y){ct=T,wt=N,ot=Y,e.width=Math.floor(T*Y),e.height=Math.floor(N*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(v===Qe){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,N,Y,V){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,N,Y,V),pt.viewport(tt.copy(Nt).multiplyScalar(ee()).round())},this.getScissor=function(T){return T.copy(Yt)},this.setScissor=function(T,N,Y,V){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,N,Y,V),pt.scissor(et.copy(Yt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){pt.setScissorTest(qt=T)},this.setOpaqueSort=function(T){Rt=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Y=!0){let V=0;if(T){let X=!1;if(O!==null){let xt=O.texture.format;X=g.has(xt)}if(X){let xt=O.texture.type,Ct=m.has(xt),vt=Et.getClearColor(),Tt=Et.getClearAlpha(),Ft=vt.r,Gt=vt.g,ae=vt.b;Ct?(M[0]=Ft,M[1]=Gt,M[2]=ae,M[3]=Tt,L.clearBufferuiv(L.COLOR,0,M)):(x[0]=Ft,x[1]=Gt,x[2]=ae,x[3]=Tt,L.clearBufferiv(L.COLOR,0,x))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),Et.dispose(),_t.dispose(),J.dispose(),Ht.dispose(),Ot.dispose(),E.dispose(),it.dispose(),H.dispose(),yt.dispose(),Mt.dispose(),Q.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Kc),rt.removeEventListener("sessionend",jc),Si.stop()};function $t(T){T.preventDefault(),js("WebGLRenderer: Context Lost."),U=!0}function Lt(){js("WebGLRenderer: Context Restored."),U=!1;let T=Te.autoReset,N=gt.enabled,Y=gt.autoUpdate,V=gt.needsUpdate,X=gt.type;kt(),Te.autoReset=T,gt.enabled=N,gt.autoUpdate=Y,gt.needsUpdate=V,gt.type=X}function St(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let N=T.target;N.removeEventListener("dispose",Kt),Ce(N)}function Ce(T){mn(T),Ot.remove(T)}function mn(T){let N=Ot.get(T).programs;N!==void 0&&(N.forEach(function(Y){Q.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Y,V,X,xt){N===null&&(N=Xt);let Ct=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=Od(T,N,Y,V,X);pt.setMaterial(V,Ct);let Tt=Y.index,Ft=1;if(V.wireframe===!0){if(Tt=H.getWireframeAttribute(Y),Tt===void 0)return;Ft=2}let Gt=Y.drawRange,ae=Y.attributes.position,Pt=Gt.start*Ft,re=(Gt.start+Gt.count)*Ft;xt!==null&&(Pt=Math.max(Pt,xt.start*Ft),re=Math.min(re,(xt.start+xt.count)*Ft)),Tt!==null?(Pt=Math.max(Pt,0),re=Math.min(re,Tt.count)):ae!=null&&(Pt=Math.max(Pt,0),re=Math.min(re,ae.count));let we=re-Pt;if(we<0||we===1/0)return;yt.setup(X,V,vt,Y,Tt);let ge,pe=Z;if(Tt!==null&&(ge=S.get(Tt),pe=st,pe.setIndex(ge)),X.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*ee()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(X.isLine){let Be=V.linewidth;Be===void 0&&(Be=1),pt.setLineWidth(Be*ee()),X.isLineSegments?pe.setMode(L.LINES):X.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else X.isPoints?pe.setMode(L.POINTS):X.isSprite&&pe.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Be=X._multiDrawStarts,It=X._multiDrawCounts,Ve=X._multiDrawCount,he=Tt?S.get(Tt).bytesPerElement:1,bi=Ot.get(V).currentProgram.getUniforms();for(let ze=0;ze<Ve;ze++)bi.setValue(L,"_gl_DrawID",ze),pe.render(Be[ze]/he,It[ze])}else if(X.isInstancedMesh)pe.renderInstances(Pt,we,X.count);else if(Y.isInstancedBufferGeometry){let Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,Be);pe.renderInstances(Pt,we,It)}else pe.render(Pt,we)};function Jc(T,N,Y,V){z!==null&&T.isNodeMaterial&&z.setObject(V,T),ht===!0&&K.setState(T,Y,!1),T.transparent===!0&&T.side===zn&&T.forceSinglePass===!1?(T.side=Ue,T.needsUpdate=!0,Ns(T,N,V),T.side=Bn,T.needsUpdate=!0,Ns(T,N,V),T.side=zn):Ns(T,N,V)}this.compile=function(T,N,Y=null){Y===null&&(Y=T),z!==null&&z.renderStart(T,N,Y),b=J.get(Y),b.init(N),w.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ft=this.localClippingEnabled,ht=K.init(this.clippingPlanes,ft),ht===!0&&K.setGlobalState(this.clippingPlanes,N),z!==null&&gt.render(b.state.shadowsArray,Y,N);let V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let vt=xt[Ct];Jc(vt,Y,N,X),V.add(vt)}else Jc(xt,Y,N,X),V.add(xt)}),b=w.pop(),z!==null&&z.renderEnd(),V},this.compileAsync=function(T,N,Y=null){let V=this.compile(T,N,Y);return new Promise(X=>{function xt(){if(V.forEach(function(Ct){let Tt=Ot.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Ct)}),V.size===0){X(T);return}setTimeout(xt,10)}Jt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let dl=null;function Ud(T){dl&&dl(T)}function Kc(){Si.stop()}function jc(){Si.start()}let Si=new ad;Si.setAnimationLoop(Ud),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){dl=T,rt.setAnimationLoop(T),T===null?Si.stop():Si.start()},rt.addEventListener("sessionstart",Kc),rt.addEventListener("sessionend",jc),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,N);let Y=rt.enabled===!0&&rt.isPresenting===!0,V=I!==null&&(O===null||Y)&&I.begin(R,O);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,N,O),b=J.get(T,w.length),b.init(N),b.state.textureUnits=Ht.getTextureUnits(),w.push(b),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):j.setFromProjectionMatrix(lt,dn,N.reversedDepth),ft=this.localClippingEnabled,ht=K.init(this.clippingPlanes,ft),A=_t.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&fl(Ct,N,-1/0,R.sortObjects)}fl(T,N,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(Rt,ie),se=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,se&&Et.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&K.beginShadows();let X=b.state.shadowsArray;if(gt.render(X,T,N),ht===!0&&K.endShadows(),(V&&I.hasRenderPass())===!1){let Ct=A.opaque,vt=A.transmissive;if(b.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(vt.length>0)for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++){let ae=Tt[Ft];th(Ct,vt,T,ae)}se&&Et.render(T);for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++){let ae=Tt[Ft];Qc(A,T,ae,ae.viewport)}}else vt.length>0&&th(Ct,vt,T,N),se&&Et.render(T),Qc(A,T,N)}O!==null&&D===0&&(Ht.updateMultisampleRenderTarget(O),Ht.updateRenderTargetMipmap(O)),V&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,N),yt.resetDefaultState(),B=-1,k=null,w.pop(),w.length>0?(b=w[w.length-1],Ht.setTextureUnits(b.state.textureUnits),ht===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function fl(T,N,Y,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ct=N.isArrayCamera?dt:j;if(!T.frustumCulled||T.intersectsFrustum(Ct)){V&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(lt);let vt=it.update(T),Tt=T.material;Tt.visible&&A.push(T,vt,Tt,Y,Dt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=N.isArrayCamera?dt:j;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let vt=it.update(T),Tt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Dt.copy(vt.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(lt)),Array.isArray(Tt)){let Ft=vt.groups;for(let Gt=0,ae=Ft.length;Gt<ae;Gt++){let Pt=Ft[Gt],re=Tt[Pt.materialIndex];re&&re.visible&&A.push(T,vt,re,Y,Dt.z,Pt,N)}}else Tt.visible&&A.push(T,vt,Tt,Y,Dt.z,null,N)}}}let xt=T.children;for(let Ct=0,vt=xt.length;Ct<vt;Ct++)fl(xt[Ct],N,Y,V)}function Qc(T,N,Y,V){let{opaque:X,transmissive:xt,transparent:Ct}=T;b.setupLightsView(Y),ht===!0&&K.setGlobalState(R.clippingPlanes,Y),V&&pt.viewport(tt.copy(V)),X.length>0&&Wr(X,N,Y),xt.length>0&&Wr(xt,N,Y),Ct.length>0&&Wr(Ct,N,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function th(T,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Pt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Pt?Tn:Qe,minFilter:ei,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let xt=b.state.transmissionRenderTarget[V.id],Ct=V.viewport||tt;xt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(W),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),se&&Et.render(Y);let Gt=R.toneMapping;R.toneMapping=kn;let ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),ht===!0&&K.setGlobalState(R.clippingPlanes,V),Wr(T,Y,V),Ht.updateMultisampleRenderTarget(xt),Ht.updateRenderTargetMipmap(xt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let re=0,we=N.length;re<we;re++){let ge=N[re],{object:pe,geometry:Be,material:It,group:Ve}=ge;if(It.side===zn&&pe.layers.test(V.layers)){let he=It.side;It.side=Ue,It.needsUpdate=!0,eh(pe,Y,V,Be,It,Ve),It.side=he,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ht.updateMultisampleRenderTarget(xt),Ht.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,Tt,Ft),R.setClearColor(W,nt),ae!==void 0&&(V.viewport=ae),R.toneMapping=Gt}function Wr(T,N,Y){let V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,xt=T.length;X<xt;X++){let Ct=T[X],{object:vt,geometry:Tt,group:Ft}=Ct,Gt=Ct.material;Gt.allowOverride===!0&&V!==null&&(Gt=V),vt.layers.test(Y.layers)&&eh(vt,N,Y,Tt,Gt,Ft)}}function eh(T,N,Y,V,X,xt){z!==null&&X.isNodeMaterial&&z.setObject(T,X),T.onBeforeRender(R,N,Y,V,X,xt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,N,Y,V,T,xt),X.transparent===!0&&X.side===zn&&X.forceSinglePass===!1?(X.side=Ue,X.needsUpdate=!0,R.renderBufferDirect(Y,N,V,X,T,xt),X.side=Bn,X.needsUpdate=!0,R.renderBufferDirect(Y,N,V,X,T,xt),X.side=zn):R.renderBufferDirect(Y,N,V,X,T,xt),T.onAfterRender(R,N,Y,V,X,xt)}function nh(T){let N=0;for(let Y of T)Y.texture!==null&&N++;return N}function Ns(T,N,Y){N.isScene!==!0&&(N=Xt);let V=Ot.get(T),X=b.state.lights,xt=b.state.shadowsArray,Ct=X.state.version,vt=Q.getParameters(T,X.state,xt,N,Y,b.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(vt),Ft=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=E.get(T.envMap||V.environment,Gt),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",Kt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let ae=Ft.get(Tt);if(ae!==void 0){if(V.currentProgram===ae&&V.lightsStateVersion===Ct)return sh(T,vt),ae}else vt.uniforms=Q.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,Y,vt),T.onBeforeCompile(vt,R),ae=Q.acquireProgram(vt,Tt),Ft.set(Tt,ae),V.uniforms=vt.uniforms;let Pt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=K.uniform),sh(T,vt),V.needsLights=zd(T),V.lightsStateVersion=Ct,V.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=nh(b.state.lightProbeGridArray),V.currentProgram=ae,V.uniformsList=null,ae}function Fd(T,N,Y,V,X){let xt=Ot.get(T),Ct=xt.currentProgram.id+","+V+","+X,vt=xt.programVariants.get(Ct);return vt===void 0?(vt=Ns(T,N,Y),xt.programVariants.set(Ct,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=X),vt}function ih(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Rs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function sh(T,N){let Y=Ot.get(T);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Od(T,N,Y,V,X){N.isScene!==!0&&(N=Xt),Ht.resetTextureUnits();let xt=N.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,vt=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:oe.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=E.get(V.envMap||Ct,Tt),Gt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ae=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,we=!!Y.morphAttributes.color,ge=kn;V.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ge=R.toneMapping);let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Be=pe!==void 0?pe.length:0,It=Ot.get(V),Ve=b.state.lights;if(ht===!0&&(ft===!0||T!==k)){let _e=T===k&&V.id===B;K.setState(V,T,_e)}let he=!1,bi=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ve.state.version||X.isBatchedMesh&&It.batching===!1||!X.isBatchedMesh&&It.batching===!0||X.isBatchedMesh&&It.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&It.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&It.instancing===!1||!X.isInstancedMesh&&It.instancing===!0||X.isSkinnedMesh&&It.skinning===!1||!X.isSkinnedMesh&&It.skinning===!0||X.isInstancedMesh&&It.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&It.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&It.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&It.instancingMorph===!1&&X.morphTexture!==null||It.envMap!==Ft||V.fog===!0&&It.fog!==xt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==K.numPlanes||It.numIntersection!==K.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==ae||It.morphTargets!==Pt||It.morphNormals!==re||It.morphColors!==we||It.morphTargetsCount!==Be||It.numLightProbeGrids!==nh(b.state.lightProbeGridArray)?he=!0:(It.outputColorSpace!==vt||It.toneMapping!==ge)&&(bi=!0):(he=!0,It.__version=V.version);let ze=It.currentProgram;(he===!0||bi===!0)&&(ze=bi===!0?Fd(V,N,X,vt,ge):Ns(V,N,X),z&&V.isNodeMaterial&&z.onUpdateProgram(V,ze,It));let Xr=!1,ni=!1,Ti=!1,ce=ze.getUniforms(),Ne=It.uniforms;if(pt.useProgram(ze.program)&&(Xr=!0,ni=!0,Ti=!0),V.id!==B&&(B=V.id,ni=!0),Xr||k!==T){pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(L,"projectionMatrix",T.projectionMatrix),ce.setValue(L,"viewMatrix",T.matrixWorldInverse);let Pe=ce.map.cameraPosition;Pe!==void 0&&Pe.setValue(L,Ut.setFromMatrixPosition(T.matrixWorld)),de.logarithmicDepthBuffer&&ce.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),k!==T&&(k=T,ni=!0,Ti=!0)}if(It.needsLights&&(Ve.state.sunShadowMap.length>0&&ce.setValue(L,"sunShadowMap",Ve.state.sunShadowMap,Ht),Ve.state.directionalShadowMap.length>0&&ce.setValue(L,"directionalShadowMap",Ve.state.directionalShadowMap,Ht),Ve.state.spotShadowMap.length>0&&ce.setValue(L,"spotShadowMap",Ve.state.spotShadowMap,Ht),Ve.state.pointShadowMap.length>0&&ce.setValue(L,"pointShadowMap",Ve.state.pointShadowMap,Ht)),X.isSkinnedMesh){ce.setOptional(L,X,"bindMatrix"),ce.setOptional(L,X,"bindMatrixInverse");let _e=X.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),ce.setValue(L,"boneTexture",_e.boneTexture,Ht))}X.isBatchedMesh&&(ce.setOptional(L,X,"batchingTexture"),ce.setValue(L,"batchingTexture",X._matricesTexture,Ht),ce.setOptional(L,X,"batchingIdTexture"),ce.setValue(L,"batchingIdTexture",X._indirectTexture,Ht),ce.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(L,"batchingColorTexture",X._colorsTexture,Ht));let gn=Y.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&C.update(X,Y,ze),(ni||It.receiveShadow!==X.receiveShadow)&&(It.receiveShadow=X.receiveShadow,ce.setValue(L,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ne.envMapIntensity.value=N.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=V_()),ni){if(ce.setValue(L,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Bd(Ne,Ti),xt&&V.fog===!0&&mt.refreshFogUniforms(Ne,xt),mt.refreshMaterialUniforms(Ne,V,ot,wt,b.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let _e=y,Pe=0;for(let En of b.state.lightProbeGridArray)En.texture!==null&&(_e.textures[Pe]=En.texture,_e.min[Pe]=En.boundingBox.min,_e.max[Pe]=En.boundingBox.max,_e.resolution[Pe]=En.resolution,_e.intensity[Pe]=En.intensity,Pe++);for(let En in _e)_e[En].length=Pe;Ne.probesSH.value=_e.textures,Ne.probesMin.value=_e.min,Ne.probesMax.value=_e.max,Ne.probesResolution.value=_e.resolution,Ne.probesIntensity.value=_e.intensity}Rs.upload(L,ih(It),Ne,Ht)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Rs.upload(L,ih(It),Ne,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(L,"center",X.center),ce.setValue(L,"modelViewMatrix",X.modelViewMatrix),ce.setValue(L,"normalMatrix",X.normalMatrix),ce.setValue(L,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let _e=V.uniformsGroups;for(let Pe=0,En=_e.length;Pe<En;Pe++){let ah=_e[Pe];Mt.update(ah,ze),Mt.bind(ah,ze)}}return ze}function Bd(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(T,N,Y){let V=Ot.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=N,Ot.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let Y=Ot.get(T);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Y=0){O=T,$=N,D=Y;let V=null,X=!1,xt=!1;if(T){let vt=Ot.get(T);if(vt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,vt.__webglFramebuffer),tt.copy(T.viewport),et.copy(T.scissor),At=T.scissorTest,pt.viewport(tt),pt.scissor(et),pt.setScissorTest(At),B=-1;return}else if(vt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(vt.__hasExternalTextures)Ht.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Gt=T.depthTexture;if(vt.__boundDepthTexture!==Gt){if(Gt!==null&&Ot.has(Gt)&&(T.width!==Gt.image.width||T.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let Tt=T.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Ft=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?V=Ft[N][Y]:V=Ft[N],X=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?V=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[Y]:V=Ft,tt.copy(T.viewport),et.copy(T.scissor),At=T.scissorTest}else tt.copy(Nt).multiplyScalar(ot).round(),et.copy(Yt).multiplyScalar(ot).round(),At=qt;if(Y!==0&&(V=F),pt.bindFramebuffer(L.FRAMEBUFFER,V)&&pt.drawBuffers(T,V),pt.viewport(tt),pt.scissor(et),pt.setScissorTest(At),X){let vt=Ot.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,Y)}else if(xt){let vt=N;for(let Tt=0;Tt<T.textures.length;Tt++){let Ft=Ot.get(T.textures[Tt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Tt,Ft.__webglTexture,Y,vt)}}else if(T!==null&&Y!==0){let vt=Ot.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,Y)}B=-1};function rh(T){let N=Ot.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=de.textureFormatReadable(T.format),N.__typeReadable=de.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Y,V,X,xt,Ct,vt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ft=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt);try{let Gt=T.textures[vt],ae=Gt.format,Pt=Gt.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let re=rh(Gt);if(re.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&Y>=0&&Y<=T.height-X&&L.readPixels(N,Y,V,X,ut.convert(ae),ut.convert(Pt),xt)}finally{pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,N,Y,V,X,xt,Ct,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(N>=0&&N<=T.width-V&&Y>=0&&Y<=T.height-X){let Ft=pt.getBoundFramebuffer(L.READ_FRAMEBUFFER);pt.bindFramebuffer(L.READ_FRAMEBUFFER,Tt);let Gt=T.textures[vt],ae=Gt.format,Pt=Gt.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let re=rh(Gt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),L.readPixels(N,Y,V,X,ut.convert(ae),ut.convert(Pt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(L.READ_FRAMEBUFFER,Ft);let ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Au(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,we),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(we),L.deleteSync(ge),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(T.image.width*V),xt=Math.floor(T.image.height*V),Ct=N!==null?N.x:0,vt=N!==null?N.y:0;Ht.setTexture2D(T,0),pt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,Ct,vt,X,xt),pt.unbindTexture()},this.copyTextureToTexture=function(T,N,Y=null,V=null,X=0,xt=0){let Ct,vt,Tt,Ft,Gt,ae,Pt,re,we,ge=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(Y!==null)Ct=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ft=Y.min.x,Gt=Y.min.y,ae=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-X);Ct=Math.floor(T.width*ce),vt=Math.floor(T.height*ce),T.isDataArrayTexture?Tt=ge.depth:T.isData3DTexture?Tt=Math.floor(ge.depth*ce):Tt=1,Ft=0,Gt=0,ae=0}V!==null?(Pt=V.x,re=V.y,we=V.z):(Pt=0,re=0,we=0);let pe=ut.convert(N.format),Be=ut.convert(N.type),It;N.isData3DTexture?(Ht.setTexture3D(N,0),It=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),It=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),It=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Ve=pt.getParameter(L.UNPACK_ROW_LENGTH),he=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),bi=pt.getParameter(L.UNPACK_SKIP_PIXELS),ze=pt.getParameter(L.UNPACK_SKIP_ROWS),Xr=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,ae);let ni=T.isDataArrayTexture||T.isData3DTexture,Ti=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ce=Ot.get(T),Ne=Ot.get(N),gn=Ot.get(ce.__renderTarget),_e=Ot.get(Ne.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,gn.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Pe=0;Pe<Tt;Pe++)ni&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,X,ae+Pe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,xt,we+Pe)),L.blitFramebuffer(Ft,Gt,Ft+Ct,Gt+vt,Pt,re,Pt+Ct,re+vt,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ot.has(T)){let ce=Ot.get(T),Ne=Ot.get(N);pt.bindFramebuffer(L.READ_FRAMEBUFFER,G),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,q);for(let gn=0;gn<Tt;gn++)ni?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.__webglTexture,X,ae+gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ce.__webglTexture,X),Ti?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,xt,we+gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,xt),X!==0?L.blitFramebuffer(Ft,Gt,Ft+Ct,Gt+vt,Pt,re,Pt+Ct,re+vt,L.COLOR_BUFFER_BIT,L.NEAREST):Ti?L.copyTexSubImage3D(It,xt,Pt,re,we+gn,Ft,Gt,Ct,vt):L.copyTexSubImage2D(It,xt,Pt,re,Ft,Gt,Ct,vt);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ti?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(It,xt,Pt,re,we,Ct,vt,Tt,pe,Be,ge.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(It,xt,Pt,re,we,ge.width,ge.height,Tt,pe,ge.data):L.texSubImage3D(It,xt,Pt,re,we,Ct,vt,Tt,pe,Be,ge):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,Pt,re,Ct,vt,pe,Be,ge.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,Pt,re,ge.width,ge.height,pe,ge.data):L.texSubImage2D(L.TEXTURE_2D,xt,Pt,re,Ct,vt,pe,Be,ge);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Ve),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,bi),pt.pixelStorei(L.UNPACK_SKIP_ROWS,ze),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Xr),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(It),pt.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){$=0,D=0,O=null,pt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function xd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=_d(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][h]);let p=_d(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function _d(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?$e:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Ke(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){let v=u.getComponent(h,p);o.setComponent(h+d,p,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var W_=new Float64Array(1),iM=new Int32Array(W_.buffer);var Se=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Zt=(i,t,e)=>i+(t-i)*e,ki=i=>(i=Se(i),i*i*i*(i*(i*6-15)+10)),hn=(i,t,e)=>ki((i-t)/(e-t));function Wn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function X_(i,t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}function pn(i,t,e,n={}){let s=X_(i,t),r=s.getContext("2d");e(r,i,t);let a=new lr(s);return a.colorSpace=n.data?ln:Xe,a.anisotropy=n.aniso||4,n.repeat&&(a.wrapS=a.wrapT=Dn,a.repeat.set(...n.repeat)),a}function tn(i,t){let e=Wn(t),n=new Float32Array(i*i).map(()=>e());return(s,r)=>{let a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,u=l*l*(3-2*l),d=c*c*(3-2*c),h=p=>(p%i+i)%i,f=(p,v)=>n[h(v)*i+h(p)];return Zt(Zt(f(a,o),f(a+1,o),u),Zt(f(a,o+1),f(a+1,o+1),u),d)}}var cn=class{constructor(){this.m=new Map}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new le().compose(new P(n,s,r),new fn().setFromEuler(new Sn(a,o,l)),new P(1,1,1)),u=e.clone();u.applyMatrix4(c),u.index&&(u=u.toNonIndexed());for(let d of Object.keys(u.attributes))["position","normal","uv"].includes(d)||u.deleteAttribute(d);return this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(u),this}both(t,e,n,s,r,a=0,o=0,l=0){return this.add(t,e,n,s,r,a,o,l),this.add(t,e,n,s,-r,-a,-o,l)}box(t,e,n,s,r,a,o,l=.02,c=2){return this.add(t,An(e,n,s,l,c),r,a,o)}build(t={}){let e=new Ae;for(let[n,s]of this.m){let r=new fe(xd(s),n);r.castShadow=!n.transparent&&t.cast!==!1,r.receiveShadow=!n.transparent,r.frustumCulled=!1,e.add(r)}return e}};function An(i,t,e,n=.02,s=2){if(n=Math.min(n,i/2,t/2,e/2),n<.0085)return new Ee(i,t,e);n<.035&&(s=1);let r=s*2+1,a=new Ee(1,1,1,r,r,r),o=a.attributes.position,l=a.attributes.normal,c=new P,u=new P,d=(h,f)=>{let p=Math.round((h+.5)*r),v=f/2-n;return p<=s?[-v,-Math.cos(p/s*Math.PI/2)]:[v,Math.sin((p-s-1)/s*Math.PI/2)]};for(let h=0;h<o.count;h++){let f=d(o.getX(h),i),p=d(o.getY(h),t),v=d(o.getZ(h),e);c.set(f[1],p[1],v[1]),c.normalize(),u.set(f[0],p[0],v[0]),o.setXYZ(h,u.x+c.x*n,u.y+c.y*n,u.z+c.z*n),l.setXYZ(h,c.x,c.y,c.z)}return a}var te=(i,t,e,n=20,s=!1)=>new ur(i,t,e,n,1,s);function Xn(i,t,e=8,n=0){let s=new ys(i.map(r=>new P(...r)),!1,"catmullrom",.18);return new Mr(s,n||i.length*5,t,e,!1)}function Ze(i,t,e,n){let s=[],r=[],a=[];for(let l=0;l<=t;l++)for(let c=0;c<=i;c++)s.push(...e(c/i,l/t)),r.push(c/i,l/t);for(let l=0;l<t;l++)for(let c=0;c<i;c++){let u=l*(i+1)+c,d=u+1,h=u+i+1,f=h+1;n?a.push(u,h,d,d,h,f):a.push(u,d,h,d,f,h)}let o=new ve;return o.setAttribute("position",new jt(s,3)),o.setAttribute("uv",new jt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}var vd=2.2553;function al(i,t,e){let n=i.userData.u=Object.assign({uLogo:{value:t},uR:{value:1},uSweep:{value:9},uGlint:{value:-9},uGlintA:{value:0}},e.share||{});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position;`);let r=e.r?`vec2((vOP.x-(${e.x0.toFixed(3)}))/${e.w.toFixed(3)}, .5+(atan(vOP.y-(${e.cy.toFixed(3)}),vOP.z)-${(e.a||0).toFixed(3)})*${e.r.toFixed(3)}/${(e.w/vd).toFixed(3)})`:`vec2((vOP.x-(${e.x0.toFixed(3)}))/${e.w.toFixed(3)}, .5+(vOP.y-(${e.y.toFixed(3)}))/${(e.w/vd).toFixed(3)})`;s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP; uniform sampler2D uLogo; uniform float uR,uSweep,uGlint,uGlintA;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 lu=${r}; float inL=step(0.,lu.x)*step(lu.x,1.)*step(0.,lu.y)*step(lu.y,1.)*step(0.,vOP.z);
vec3 lm=texture2D(uLogo,clamp(lu,0.,1.)).rgb*inL; float sw=1.-smoothstep(uSweep-.1,uSweep+.015,lu.x+(lu.y-.5)*.06);
float navy=max(lm.r*uR,lm.g*sw), orng=lm.b*sw, ink=clamp(max(navy,orng),0.,1.);
vec3 inkC=mix(${e.light?"vec3(.93,.95,.97)":"vec3(.0024,.062,.165)"},vec3(.823,.212,.0085),clamp(orng/(navy+orng+1e-4),0.,1.));
diffuseColor.rgb=mix(diffuseColor.rgb,inkC,ink);${e.clear?"diffuseColor.a=max(diffuseColor.a,ink*.96);":""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.78,ink);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,.0,ink);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float gl=exp(-pow((vOP.x-uGlint+(vOP.y)*.12)*3.6,2.))+.16*exp(-pow((vOP.x-uGlint+(vOP.y)*.12)*1.0,2.)); totalEmissiveRadiance+=vec3(1.,.86,.66)*gl*uGlintA*(1.-ink*.72);`)},i.customProgramCacheKey=()=>"logo"+JSON.stringify([e.x0,e.w,e.r,e.cy,e.y,e.light,e.clear,e.a]),i}function yd(i){let t=s=>new Ni(s),e={},n=pn(512,512,(s,r,a)=>{let o=Wn(7),l=s.createImageData(r,a),c=new Float32Array(r).map(()=>o()),u=tn(8,3);for(let d=0;d<a;d++)for(let h=0;h<r;h++){let f=118+(c[h]-.5)*30+(o()-.5)*16+(u(h/64,d/64)-.5)*22,p=(d*r+h)*4;l.data[p]=l.data[p+1]=l.data[p+2]=f,l.data[p+3]=255}s.putImageData(l,0,0)},{data:!0,repeat:[1,1],aniso:8});return e.tankBase={color:13883612,metalness:.93,roughness:.54,roughnessMap:n,bumpMap:n,bumpScale:.1},e.alu=t({color:12831182,metalness:.9,roughness:.34}),e.steel=t({color:9344927,metalness:.85,roughness:.42}),e.galv=t({color:11186614,metalness:.7,roughness:.5}),e.frame=t({color:1712167,metalness:.45,roughness:.55}),e.black=t({color:724240,metalness:.1,roughness:.62}),e.rubber=t({color:1382170,metalness:0,roughness:.86}),e.paint=t({color:666462,metalness:.42,roughness:.2}),e.paint2=t({color:466240,metalness:.35,roughness:.34}),e.glass=t({color:3228239,metalness:.92,roughness:.06,envMapIntensity:1}),e.chrome=t({color:15133422,metalness:1,roughness:.12}),e.orange=t({color:15233807,metalness:.05,roughness:.5}),e.wood=t({color:11106889,metalness:0,roughness:.85}),e.deck=t({color:5982778,metalness:0,roughness:.8}),e.reflect=t({map:pn(256,32,(s,r,a)=>{for(let o=0;o<4;o++)s.fillStyle=o%2?"#f2f2ee":"#c3121b",s.fillRect(o*r/4,0,r/4,a);s.fillStyle="#ffffff22";for(let o=0;o<r;o+=8)s.fillRect(o,0,1,a)},{repeat:[1,1]}),roughness:.3,metalness:.1,emissive:3346952,emissiveIntensity:.5}),e.reflect.map.wrapS=Dn,e.yellow=t({color:15905050,roughness:.35,emissive:4861440}),e.head=t({color:16777215,emissive:16773592,emissiveIntensity:.6,roughness:.15}),e.drl=t({color:16777215,emissive:16777215,emissiveIntensity:1.3,roughness:.2}),e.tail=t({color:7997962,emissive:16716808,emissiveIntensity:.35,roughness:.3}),e.amber=t({color:14252562,emissive:16747024,emissiveIntensity:.12,roughness:.3}),e.bag=t({map:pn(256,128,(s,r,a)=>{s.fillStyle="#d9d2c3",s.fillRect(0,0,r,a);let o=Wn(5);for(let l=0;l<900;l++)s.fillStyle=o()>.5?"#ffffff14":"#6b5c4314",s.fillRect(o()*r,o()*a,2+o()*22,1);s.fillStyle="#0a3d6b",s.fillRect(0,22,r,11),s.fillRect(0,98,r,7),s.fillStyle="#e07a18",s.fillRect(0,36,r,4),s.fillStyle="#1f3d5c",s.textAlign="center",s.font="800 31px Arial,sans-serif",s.fillText("CEMENT",r/2,75),s.font="700 14px Arial,sans-serif",s.fillText("50 KG",r/2,92)}),roughness:.82,metalness:0}),e.wrapBase={color:16054523,metalness:0,roughness:.16,transparent:!0,opacity:.13,depthWrite:!1,envMapIntensity:1.5,side:Bn},e.make=t,e}var ll=1.24,yi=.34,vi=.52,Mi=-4.75,cl=class{constructor(t,e){let n=new hi([[.3,-.13],[.33,-.15],[.46,-.155],[.505,-.135],[.52,-.11],[.52,-.075],[.508,-.07],[.508,-.055],[.52,-.05],[.52,-.012],[.508,-.007],[.508,.007],[.52,.012],[.52,.05],[.508,.055],[.508,.07],[.52,.075],[.52,.11],[.505,.135],[.46,.155],[.4,.152],[.33,.15],[.3,.13]].map(c=>new at(...c)),40);n.rotateX(Math.PI/2);let s=new cn,r=new cn,a=new hi([[.302,.135],[.315,.152],[.302,.155],[.288,.13],[.282,.05],[.262,.02],[.17,.012],[.158,.045],[.15,.05],[.12,.05]].map(c=>new at(...c)),40);a.rotateX(Math.PI/2);{let c=a.index.array;for(let u=0;u<c.length;u+=3){let d=c[u];c[u]=c[u+1],c[u+1]=d}}a.scale(1,1,-1),a.translate(0,0,0);{let c=a.index.array;for(let u=0;u<c.length;u+=3){let d=c[u];c[u]=c[u+1],c[u+1]=d}}a.computeVertexNormals(),s.add(t.alu,a),s.add(t.alu,te(.092,.105,.12,20),0,0,.1,Math.PI/2),s.add(t.alu,te(.055,.06,.03,16),0,0,.172,Math.PI/2);for(let c=0;c<10;c++){let u=c/10*6.2832,d=u+.314;s.add(t.alu,te(.013,.013,.035,6),Math.cos(u)*.137,Math.sin(u)*.137,.06,Math.PI/2),r.add(t.black,te(.03,.03,.01,12),Math.cos(d)*.222,Math.sin(d)*.222,.021,Math.PI/2)}r.add(t.black,te(.29,.29,.02,24),0,0,-.12,Math.PI/2);let o=c=>c.build().children[0].geometry,l=(c,u,d)=>{let h=new li(c,u,e);return h.castShadow=d,h.receiveShadow=!0,h.frustumCulled=!1,h.count=0,h};this.list=[],this.parts=[l(n,t.rubber,!0),l(o(s),t.alu,!1),l(o(r),t.black,!1)],this.o=new Re,this.q=new le}add(t,e,n,s,r){this.list.push({group:t,x:e,z:n,side:s,steer:r})}update(t,e){let n=this.o;this.parts.forEach(s=>s.count=this.list.length),this.list.forEach((s,r)=>{n.position.set(s.x,vi-(s.group.userData.lift||0),s.z),n.rotation.set(0,(s.side<0?Math.PI:0)+(s.steer?e[s.steer-1]:0),0,"YXZ");let a=t[s.group.userData.truck];n.rotation.z=s.side<0?a:-a,n.updateMatrix(),this.q.multiplyMatrices(s.group.matrixWorld,n.matrix),this.parts.forEach(o=>o.setMatrixAt(r,this.q))}),this.parts.forEach(s=>s.instanceMatrix.needsUpdate=!0)}},ol=3.02,Sd=i=>i<1?0:i<1.86?-.05*(i-1)/.86:-.05-.36*Math.pow((i-1.86)/1.16,1.15),Md=-2.3,Ds=ll-yi,Xc=yi*Math.PI/2;function xi(i,t,e=0){let n=Math.abs(i),s=Math.sign(i)||1,r=.05*Math.pow(Se((t-1.8)/1.2),1.4),a=Sd(t),o,l,c,u;if(n<=Ds)o=a,l=n,c=1,u=0;else if(n<=Ds+Xc){let d=(n-Ds)/yi;o=a-yi+Math.cos(d)*yi,l=Ds+Math.sin(d)*yi,c=Math.cos(d),u=Math.sin(d)}else o=a-yi-(n-Ds-Xc),l=ll,c=0,u=1;return[o+c*e,t+c*e*.25,s*(l-r+u*e)]}var Hr=(i,t)=>Ds+Xc+(Sd(t)-yi-i),Je=(i,t,e,n,s,r=.05,a=18,o=8,l)=>Ze(a,o,(c,u)=>{let d=Zt(e,n,u),h=Math.min(d-e,n-d),f=h<r?r-Math.sqrt(Math.max(0,r*r-(r-h)*(r-h))):0,p=i+f,v=t-f;if(l){let g=l(u);p+=g[0],v+=g[1]}return xi(Zt(p,v,c),d,s)},!0),q_=i=>{let t=i.clone();if(t.scale(1,1,-1),t.index){let e=t.index.array;for(let n=0;n<e.length;n+=3){let s=e[n];e[n]=e[n+1],e[n+1]=s}}return t.computeVertexNormals(),t};function Y_(i,t){let e=new cn,n=h=>Hr(Md,h),s=(h,f)=>{e.add(h,f),e.add(h,q_(f))},r=120,a=60,o=Ze(r,a,(h,f)=>{let p=Zt(.98,ol,f),v=n(p);return xi(Zt(-v,v,h),p)},!0);{let h=o.attributes.position,f=[],p=o.index.array;for(let v=0;v<p.length;v+=3){let g=(h.getX(p[v])+h.getX(p[v+1])+h.getX(p[v+2]))/3,m=(h.getY(p[v])+h.getY(p[v+1])+h.getY(p[v+2]))/3;Math.hypot(g+1.42,m-vi)>.66&&f.push(p[v],p[v+1],p[v+2])}o.setIndex(f)}e.add(i.paint,o),e.add(i.paint,Ze(60,8,(h,f)=>{let p=n(ol),v=xi(Zt(-p,p,h),ol),g=f*Math.PI/2,m=1-(1-Math.cos(g))*.13-(f>.99?1:0),M=-1.35;return[M+(v[0]-M)*m,ol+Math.sin(g)*.13,v[2]*m]},!0)),e.box(i.paint2,.06,2.1,2.4,Md+.01,2.05,0,.03),e.add(i.black,Je(-1.33,1.33,1.84,2.9,.006,.12,30,14)),e.add(i.glass,Je(-1.27,1.27,1.92,2.8,.012,.1,30,14)),[-.62,.1,.72].forEach(h=>e.add(i.black,Xn([[...xi(h,1.93,.03)],[...xi(h+.3,1.97,.035)],[...xi(h+.62,1.96,.03)]],.011,5))),e.add(i.paint2,Ze(30,3,(h,f)=>{let p=Zt(-1.26,1.26,h),v=xi(p,2.86+f*.1,.02+(1-f)*.2);return[v[0],2.8+f*.2,v[2]]},!0)),e.add(i.black,Ze(30,2,(h,f)=>{let p=Zt(-1.26,1.26,h),v=xi(p,2.86,.02+f*.2);return[v[0],2.8+(1-f)*.06,v[2]]},!0)),e.add(i.black,Je(-.98,.98,1.02,1.7,.008,.1,26,10));for(let h=0;h<6;h++)e.add(h%5?i.steel:i.chrome,Je(-.92+(h<1?.05:0),.92-(h<1?.05:0),1.075+h*.1,1.115+h*.1,.035,.018,22,3));e.add(i.paint2,Je(-1.5,1.5,.42,.99,.045,.09,36,12)),e.add(i.black,Je(-.72,.72,.47,.66,.058,.05,14,6)),e.add(i.steel,Je(-1.42,1.42,.425,.465,.06,.015,30,2)),s(i.black,Je(.84,1.46,.68,.95,.056,.06,16,8)),s(i.head,Je(.93,1.12,.73,.89,.066,.07,8,8)),s(i.head,Je(1.15,1.3,.74,.88,.066,.06,8,8)),s(i.drl,Je(.88,1.4,.905,.93,.068,.01,14,2)),s(i.amber,Je(1.34,1.43,.72,.89,.066,.03,6,5)),s(i.drl,Je(.8,.98,.52,.6,.062,.035,6,5)),e.box(i.drl0||(i.drl0=i.make({color:15330280,roughness:.4})),.012,.12,.46,.066,.56,0,.005),[-.8,-.28,.28,.8].forEach(h=>e.box(i.amber,.05,.035,.12,-.42,3.16,h,.012));let l=(h,f,p,v,g,m,M,x=14,y=8,A)=>{let b=(p+v)/2;s(M,Je(Hr(h,b),Hr(f,b),p,v,g,m,x,y,A))};l(-.5,-1.47,1.88,2.74,.006,.07,i.black,14,10,h=>[h*.16,0]),l(-.55,-1.42,1.93,2.69,.011,.06,i.glass,14,10,h=>[h*.16,0]),[[-.44,-.452,1.14,2.8],[-1.545,-1.557,1.14,2.8]].forEach(h=>l(...h,.004,.001,i.black,1,14)),l(-.44,-1.557,2.8,2.812,.004,.001,i.black,12,1),l(-1.28,-1.47,1.7,1.745,.02,.02,i.chrome,6,3),l(-1.66,-2.2,1.98,2.62,.008,.07,i.glass,8,8),l(-.1,-2.28,1.27,1.3,.006,.01,i.orange,24,1);let c=new On(.66,.035,8,28,Math.PI);s(i.black,(()=>{let h=c.clone();return h.translate(-1.42,vi,ll),h})()),s(i.black,(()=>{let h=te(.655,.655,.5,26,!0);h.rotateX(Math.PI/2),h.translate(-1.42,vi,ll-.26);let f=h.index.array;for(let p=0;p<f.length;p+=3){let v=f[p];f[p]=f[p+1],f[p+1]=v}return h.computeVertexNormals(),h})());for(let h of[1,-1])e.box(i.paint2,.56,.5,.3,-.38,.72,h*1.06,.06),e.box(i.steel,.46,.03,.1,-.42,.62,h*1.2,.01),e.box(i.steel,.46,.03,.1,-.42,.86,h*1.2,.01),e.box(i.paint2,.24,.52,.3,-2.2,.74,h*1.06,.06),e.add(i.black,Xn([[-.28,2.72,h*1.16],[-.05,2.74,h*1.36],[-.02,2.68,h*1.45]],.022,6)),e.add(i.black,Xn([[-.2,1.9,h*1.2],[-.04,1.92,h*1.36],[-.02,1.98,h*1.45]],.02,6)),e.box(i.paint,.15,.62,.26,0,2.38,h*1.47,.06,3),e.box(i.black,.15,.24,.25,0,1.97,h*1.46,.06,3),e.box(i.chrome,.01,.54,.21,-.078,2.38,h*1.47,.004),e.add(i.alu,An(1.02,.6,.55,.16,4),-2.98,.74,h*.92),[-.3,.3].forEach(f=>e.box(i.steel,.05,.62,.57,-2.98+f,.74,h*.92,.16,4)),e.add(i.black,te(.06,.06,.04,14),-2.7,1.05,h*1.02),e.add(i.black,Ze(18,1,(f,p)=>{let v=Zt(.12,Math.PI-.12,f);return[-5.02+Math.cos(v)*.64,vi+Math.sin(v)*.64,h*(.72+p*.52)]},h<0)),e.add(i.black,Ze(18,1,(f,p)=>{let v=Zt(.12,Math.PI-.12,f);return[-5.02+Math.cos(v)*.625,vi+Math.sin(v)*.625,h*(.72+p*.52)]},h>0)),e.add(i.black,Ze(18,1,(f,p)=>{let v=Zt(.12,Math.PI-.12,f),g=.6+p*.05;return[-5.02+Math.cos(v)*g,vi+Math.sin(v)*g,h*1.24]},h>0)),e.box(i.black,.03,.5,.5,-5.72,.55,h*.98,.01),e.box(i.tail,.05,.12,.4,-5.86,.92,h*.92,.02),e.box(i.frame,5.4,.26,.08,-3.1,.9,h*.42,.02);e.box(i.frame,.5,.2,2.2,-1.42,.52,0,.05),e.box(i.frame,.3,.22,1.9,-5.02,.52,0,.05),e.box(i.frame,.8,.5,.7,-1.3,.85,0,.1),e.add(i.frame,te(.48,.48,.08,24),Mi,1.1,0),e.box(i.frame,.1,.5,.6,-2.42,1.4,0,.03),[[-.16,11740702],[0,1925073],[.16,14722331]].forEach(([h,f],p)=>e.add(i["h"+p]||(i["h"+p]=i.make({color:f,roughness:.5})),Xn([[-2.42,1.75,h],[-2.75,1.35,h*1.6],[-3.1,1.5,h*1.8],[-3.35,1.8,h]],.014,6))),e.add(i.paint,Ze(26,12,(h,f)=>{let p=Zt(-.72,-2.28,f),v=.62*Math.pow(Math.sin(f*Math.PI/2),.85),g=Zt(-1,1,h),m=1.07-.03*f,M=Math.abs(g)>.86?(Math.abs(g)-.86)/.14:0;return[p,3.13+v*(1-M*M),Math.sign(g)*Math.min(Math.abs(g)/.86,1)*(m-.1)+Math.sign(g)*.1*Math.sin(M*Math.PI/2)]},!0)),s(i.paint,Ze(12,1,(h,f)=>{let p=Zt(-.72,-2.28,h),v=.62*Math.pow(Math.sin(h*Math.PI/2),.85);return[p,3.1+(v*.1+.02)*f,1.06-.03*h]},!0));let u=e.build(),d=new fe(Je(Hr(-.6,1.5),Hr(-1.42,1.5),1.36,1.7,.007,.01,6,4),al(i.make({color:666462,metalness:.42,roughness:.2}),t,{x0:-1.4,w:.74,y:1.515,light:!0}));return d.frustumCulled=!1,u.add(d),u}function bd(i,t,e,n=vi){for(let s of e){i.add(t.frame,te(.07,.07,2,10),s,n,0,Math.PI/2);for(let r of[1,-1])i.box(t.frame,.5,.1,.12,s+.2,.72,r*.48,.03),i.add(t.black,te(.12,.14,.22,14),s-.22,.86,r*.48),i.add(t.black,Ze(16,1,(a,o)=>{let l=Zt(.35,Math.PI-.35,a);return[s+Math.cos(l)*.63,n+Math.sin(l)*.63,r*(.86+o*.4)]},r<0)),i.add(t.black,Ze(16,1,(a,o)=>{let l=Zt(.35,Math.PI-.35,a);return[s+Math.cos(l)*.615,n+Math.sin(l)*.615,r*(.86+o*.4)]},r>0)),i.add(t.black,Ze(16,1,(a,o)=>{let l=Zt(.35,Math.PI-.35,a),c=.59+o*.05;return[s+Math.cos(l)*c,n+Math.sin(l)*c,r*1.26]},r>0))}}function Td(i,t,e,n){for(let s of[1,-1]){[.55,.8].forEach(r=>i.box(t.alu,e-n,.11,.03,(e+n)/2,r,s*1.2,.012));for(let r=n+.15;r<e;r+=.85)i.box(t.frame,.06,.55,.05,r,.8,s*1.17,.01)}}function wd(i,t,e,n,s,r){let a=Math.floor((e-n)/.62);for(let o=0;o<a;o++){let l=new je(.5,.055);r<0&&l.rotateY(Math.PI),i.add(t.reflect,l,n+.4+o*.62,s,r)}}function Ad(i,t,e,n){for(let s of[1,-1])i.box(t.black,.06,.2,.56,e,n,s*.86,.02),i.box(t.tail,.05,.13,.2,e-.02,n,s*1,.02),i.box(t.tail,.05,.13,.12,e-.02,n,s*.7,.02),i.box(t.amber,.05,.13,.1,e-.02,n,s*.84,.02),i.box(t.tail,.06,.13,.02,e,n,s*1.145,.008);i.box(t.reflect,.02,.1,2.3,e,n-.28,0,.01),i.box(t.frame,.1,.12,2.3,e+.08,n-.28,0,.02)}var Fe={r:1.22,y:2.66,x0:-3.35,x1:-13.55,logoX:-9.95,logoW:3.02,a:.03};function $_(i,t,e){let n=new cn,{r:s,y:r,x0:a,x1:o,logoX:l,logoW:c}=Fe,u=a-o,d=new Ae,h=[];for(let x=0;x<=14;x++){let y=x/14*Math.PI/2;h.push([Math.pow(Math.sin(y),.8)*s,(1-Math.cos(y))*.55])}for(let x=1;x<40;x++)h.push([s,.55+(u-1.1)*x/40]);for(let x=14;x>=0;x--){let y=x/14*Math.PI/2;h.push([Math.pow(Math.sin(y),.8)*s,u-(1-Math.cos(y))*.55])}let f=new hi(h.map(x=>new at(...x)),72);f.rotateZ(Math.PI/2),f.translate(a,r,0);let p=f.attributes.uv,v=f.attributes.position;for(let x=0;x<p.count;x++)p.setXY(x,v.getX(x)/1.1,p.getX(x)*7);let g=al(i.make(i.tankBase),t,{x0:l,w:c,r:s,cy:r,a:Fe.a,share:e}),m=new fe(f,g);m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1;for(let x of[-4.1,-5.55,-12.75])n.add(i.alu,new On(s+.001,.014,6,72),x,r,0,0,Math.PI/2);for(let x of[-3.95,-12.95])n.add(i.steel,new On(s+.012,.035,8,72),x,r,0,0,Math.PI/2);let M=[-6.5,-8.3,-10].slice(0,2).concat(-9.72);for(let x of M){let y=x===M[2]?.62:1,A=new hi([[.19,0],[.21,.02],[.62,.62],[1,1.18],[1.17,1.52],[1.2,1.8]].map(b=>new at(...b)),48);y<1&&A.scale(.72,1,1),n.add(i.alu,A,x,.86,0),n.add(i.steel,te(.25,.25,.05,24),x,.85,0);for(let b=0;b<8;b++)n.add(i.steel,te(.014,.014,.09,6),x+Math.cos(b*.785)*.22,.85,Math.sin(b*.785)*.22);n.add(i.steel,te(.12,.12,.2,16),x,.74,0),n.add(i.steel,te(.17,.17,.24,18),x,.62,0,0,0,Math.PI/2),n.add(i.steel,te(.02,.02,.5,8),x,.74,.28,Math.PI/2),n.add(i.orange,new On(.085,.014,6,16),x,.74,.54)}n.add(i.steel,te(.085,.085,6.3,16),-8.6,.55,0,0,0,Math.PI/2),n.add(i.steel,Xn([[-11.7,.55,0],[-13.3,.55,.1],[-13.75,.6,.35],[-13.95,.62,.4]],.085,12,16)),n.add(i.steel,te(.13,.13,.06,16),-13.95,.62,.4,0,0,Math.PI/2),n.add(i.steel,Xn([[-3.75,1.45,.7],[-4.4,1.5,.98],[-9.6,1.5,.98],[-10.2,1.42,.8]],.04,10,30));for(let x of M)n.add(i.steel,Xn([[x+.5,1.5,.98],[x+.5,1.25,1],[x+.34,.98,.72],[x+.12,.95,.3]],.024,8,14)),n.add(i.orange,te(.045,.045,.02,12),x+.5,1.5,1.04,Math.PI/2);for(let x of[1,-1]){n.box(i.frame,1.9,.2,.1,-4.3,1.24,x*.46,.02),n.box(i.frame,3.9,.22,.1,-11.75,1.12,x*.48,.02),n.box(i.frame,5,.12,.08,-7.8,1.2,x*.3,.02),n.box(i.frame,.12,.8,.12,-5.98,.62,x*.74,.02),n.box(i.steel,.1,.3,.1,-5.98,.33,x*.74,.01),n.box(i.steel,.26,.04,.26,-5.98,.16,x*.74,.01);for(let y of[-4.1,-10.7,-12.7])n.add(i.steel,Ze(8,1,(A,b)=>{let _=Zt(-1.5,-1.12,A);return[y-.12+b*.24,r+Math.sin(_)*(s+.012),x*Math.cos(_)*(s+.012)]},x>0))}n.box(i.frame,.14,.16,2,-10.2,1.12,0,.03),n.box(i.frame,.14,.16,1.9,-5.2,1.24,0,.03),bd(n,i,[-10.55,-11.86,-13.17]),Td(n,i,-6.2,-9.75),n.box(i.galv,8.6,.035,.56,-8.45,r+s+.05,0,.01);for(let x=-4.3;x>-12.7;x-=.28)n.box(i.frame,.02,.012,.54,x,r+s+.073,0,.003);for(let x of[-5.3,-8.3,-11.3]){n.add(i.alu,te(.27,.27,.17,28),x,r+s+.13,0),n.add(i.alu,te(.31,.31,.045,28),x,r+s+.235,0);for(let y=0;y<6;y++){let A=y*1.047;n.add(i.steel,te(.018,.018,.13,6),x+Math.cos(A)*.32,r+s+.22,Math.sin(A)*.32)}n.add(i.steel,new On(.07,.012,6,14,Math.PI),x,r+s+.26,0)}for(let x of[1,-1]){let y=x*.5;n.add(i.galv,Xn([[-4.2,r+s-.05,y],[-4.25,r+s+.5,y],[-4.45,r+s+.56,y],[-12.4,r+s+.56,y],[-12.65,r+s+.5,y],[-12.7,r+s-.05,y]],.02,7,60)),n.add(i.galv,te(.014,.014,8.3,6),-8.45,r+s+.3,y,0,0,Math.PI/2);for(let A=-5.6;A>-12.2;A-=1.34)n.add(i.galv,te(.016,.016,.56,6),A,r+s+.28,y)}for(let x of[.12,.56])n.add(i.galv,Xn([[-13.9,.78,x],[-13.92,2.2,x],[-13.86,3.2,x],[-13.5,3.86,x],[-12.9,3.98,x],[-12.68,3.9,x]],.02,7,30));for(let x=.95;x<3.5;x+=.27)n.add(i.galv,te(.014,.014,.44,6),-13.9+(x>3?.03:0),x,.34,Math.PI/2);n.box(i.frame,.16,.2,2.3,-13.84,1.08,0,.03),Ad(n,i,-13.95,.98),wd(n,i,-6.3,-9.6,.8,1.217);for(let x of[1,-1])n.box(i.black,.02,.42,.5,-13.8,.42,x*.95,.008),[-6.8,-9.2,-12.5].forEach(y=>n.box(i.amber,.1,.045,.03,y,1,x*1.235,.01)),n.add(i.black,te(.1,.1,1.3,16),-7.4,1,x*.98,0,0,Math.PI/2);return d.add(n.build(),m),d.userData.logo=g.userData.u,d}function Z_(i,t){let e=new cn,n=new Ae,s=-3.3,r=-15.9,a=s-r,o=(s+r)/2,l=1.3;e.box(i.deck,a,.05,2.4,o,l,0,.01);for(let x=s-.3;x>r;x-=.3)e.box(i.black,.012,.004,2.38,x,l+.026,0,.001);for(let x of[1,-1]){e.box(i.paint,a,.17,.06,o,l-.06,x*1.23,.02),e.box(i.frame,8.2,.42,.12,-11.4,.98,x*.5,.02),e.box(i.frame,3.9,.2,.12,-5.3,1.12,x*.5,.02);for(let y=s-.5;y>r;y-=1)e.box(i.frame,.07,.12,.75,y,l-.1,x*.86,.01);wd(e,i,s-.1,r+.1,l-.06,x*1.262),e.box(i.frame,.12,.85,.12,-6.4,.62,x*.74,.02),e.box(i.steel,.26,.04,.26,-6.4,.16,x*.74,.01),e.box(i.black,.02,.42,.5,-15.75,.42,x*.95,.008),[-6,-9,-12.2,-15.3].forEach(y=>e.box(i.amber,.1,.045,.03,y,1.12,x*1.25,.01))}e.box(i.paint,.07,1.25,2.44,s-.02,1.95,0,.03);for(let x of[-.8,0,.8])e.box(i.paint2,.06,1.2,.1,s+.05,1.93,x,.02);bd(e,i,[-12.1,-13.41,-14.72]),Td(e,i,-6.7,-11.3),e.box(i.frame,.16,.24,2.3,-15.88,1.1,0,.03),Ad(e,i,-15.98,1),e.box(i.frame,1.1,.5,.5,-7.8,.8,0,.04),e.add(i.rubber,new On(.38,.13,10,26),-10.3,.72,.7,0,0);let c=8,u=1.38,d=[],h=Wn(11);for(let x=0;x<c;x++){let y=s-.95-x*1.5;for(let A of[-.59,.59]){for(let b of[-.45,0,.45])e.box(i.wood,u-.06,.09,.1,y,l+.08,A+b,.008);for(let b=0;b<7;b++)e.box(i.wood,.12,.025,1.08,y-.6+b*.2,l+.137,A,.004);for(let b=0;b<5;b++)e.box(i.wood,.12,.022,1.08,y-.6+b*.3,l+.036,A,.004)}for(let A=0;A<7;A++)for(let b of[1,-1]){let _=A%2,w=_?3:2;for(let I=0;I<w;I++){let R=(u-.06)/w;d.push([y-u/2+.03+R*(I+.5)+(h()-.5)*.018,l+.215+A*.142,b*(1.16-(_?.33:.22))+(h()-.5)*.02,R*.985,_?.66:.44])}if(A===6)for(let I=0;I<2;I++)d.push([y-u/2+.03+(u-.06)/2*(I+.5),l+.215+A*.142,b*.36,(u-.06)/2*.985,.46])}[-.36,.36].forEach(A=>{let b=y+A,_=l+1.175;e.box(i.orange,.055,.008,2.3,b,_,0,.002);for(let w of[1,-1])e.box(i.orange,.055,1.13,.008,b,l+.6,w*1.178,.002),e.box(i.orange,.055,.2,.008,b,l-.04,w*1.255,.002)}),e.box(i.steel,.07,.16,.05,y+.36,l+.3,1.19,.01)}let f=An(1,.148,1,.062,1),p=new li(f,i.bag,d.length),v=new Re,g=new Wt;d.forEach((x,y)=>{v.position.set(x[0],x[1],x[2]),v.scale.set(x[3],1,x[4]),v.updateMatrix(),p.setMatrixAt(y,v.matrix);let A=.86+h()*.14;p.setColorAt(y,g.setRGB(A,A*.985,A*.96))}),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,n.add(e.build(),p);for(let x of[1,3,5]){let y=s-.95-(x+.5)*1.5,A=1.5+u,b=al(i.make(Object.assign({},i.wrapBase,{opacity:.5,color:16251386,roughness:.28})),t,{x0:y-A/2+.5,w:A-1,y:l+.66,clear:!0}),_=new fe(new je(A-.16,.98),b);_.geometry.translate(y,l+.66,1.186),_.renderOrder=3,_.frustumCulled=!1,n.add(_)}let m=new cn;m.add(i.film=i.make(i.wrapBase),An(a-.55,1.13,2.36,.06,2),o+0,l+.64,0);let M=m.build({cast:!1});return M.children[0].renderOrder=2,n.add(M),n}function qc(i,t,e,n,s,r){let a=new Ae,o=new Ae,l=new Ae,c=new Ae,u=new Ae;[a,o,c].forEach(h=>h.userData.truck=s),l.add(Y_(t,e)),o.add(l);let d=i==="silo"?$_(t,e,r):Z_(t,e);d.position.x=-Mi,u.add(d),c.add(u),c.position.x=Mi,a.add(o),a.add(c);for(let h of[1,-1])n.add(o,-1.42,h*1.06,h,s+1),n.add(o,-5.02,h*1.07,h),n.add(o,-5.02,h*.74,h);for(let h of i==="silo"?[-10.55,-11.86,-13.17]:[-12.1,-13.41,-14.72])for(let f of[1,-1])n.add(c,h-Mi,f*1.05,f);return{root:a,tr:o,tl:c,bodyT:l,bodyL:u,logo:d.userData.logo,len:i==="silo"?14:16}}var Ed=new Wt(14656115),Rd=`
vec3 skyCol(vec3 d){ float h=max(d.y,0.); vec3 c=mix(vec3(.98,.52,.24),vec3(.86,.53,.36),smoothstep(0.,.09,h)); c=mix(c,vec3(.36,.49,.72),smoothstep(.06,.30,h)); c=mix(c,vec3(.10,.22,.46),smoothstep(.2,.7,h));
 float s=max(dot(d,normalize(vec3(-.80,.07,-.60))),0.); c+=vec3(1.,.55,.22)*(pow(s,7.)*.42+pow(s,60.)*.55); return c; }`,Yc=new P(.5,.62,.8).normalize();function Cd(i){let t=new Pi,e=new an({side:Ue,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;${Rd}
    void main(){vec3 n=normalize(d);vec3 c=skyCol(n)*1.05; float a=atan(n.z,n.x);
     float cl=smoothstep(.45,.9,sin(a*3.+n.y*9.)*.5+.5)*smoothstep(.1,.3,n.y)*smoothstep(.8,.4,n.y); c=mix(c,vec3(1.,.86,.72),cl*.35);
     vec3 sun=normalize(vec3(${Yc.x.toFixed(3)},.30,${Yc.z.toFixed(3)})); float sd=max(dot(n,sun),0.); c+=vec3(1.,.74,.46)*(pow(sd,18.)*2.6+pow(sd,260.)*26.);
     float hill=.03+.035*sin(a*5.)+.02*sin(a*13.); if(n.y<hill) c=mix(vec3(.33,.22,.15),vec3(.58,.40,.27),smoothstep(-.02,hill,n.y));
     if(n.y<0.){ float g=smoothstep(0.,-.35,n.y); c=mix(vec3(.50,.36,.24),vec3(.075,.078,.085),g); float ln=smoothstep(.02,.0,abs(n.y+.42)); c+=vec3(.25)*ln; }
     gl_FragColor=vec4(c,1.);}`});t.add(new fe(new ui(10,48,32),e));let n=new Cs(i),s=n.fromScene(t,0,.1,50);return n.dispose(),e.dispose(),s.texture}var J_=(i,t,e,n,s,r,a)=>{i.fillStyle="#f4f6f6",i.fillRect(0,0,t,e),i.fillStyle=a?"#0c4a9c":"#0a6a3f",i.beginPath(),i.roundRect?i.roundRect(9,9,t-18,e-18,14):i.rect(9,9,t-18,e-18),i.fill(),i.fillStyle="#fff",i.textAlign="center",i.font='700 74px Arial,"Noto Sans Arabic",sans-serif',i.fillText(n,t*.5,96),i.font="700 48px Arial,sans-serif",i.fillText(s,t*.42,172),i.font="700 50px Arial,sans-serif",i.fillText(r,t*.86,172)},hl=class{constructor(t,e){this.group=new Ae,t.add(this.group),this.scroll=0,this.movers=[];let n=D=>(this.group.add(D),D),s=D=>new Ni(D);t.fog=new er(Ed,60,560);let r=pn(512,256,(D,O,B)=>{let k=tn(8,21),tt=tn(16,5),et=tn(32,9),At=tn(64,2),W=D.createImageData(O,B);for(let nt=0;nt<B;nt++)for(let ct=0;ct<O;ct++){let wt=ct/O,ot=nt/B,Rt=k(wt*8,ot*16)*.5+tt(wt*16,ot*48)*.27+et(wt*32,ot*96)*.15+At(wt*64,ot*128)*.08,ie=(nt*O+ct)*4;W.data[ie]=W.data[ie+1]=W.data[ie+2]=Rt*255,W.data[ie+3]=255}D.putImageData(W,0,0)},{data:!0});r.wrapS=r.wrapT=Dn,this.sky=n(new fe(new ui(900,40,24),new an({side:Ue,depthWrite:!1,fog:!1,uniforms:{cl:{value:r},t:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform sampler2D cl;uniform float t;${Rd}
      void main(){vec3 n=normalize(d);vec3 c=skyCol(n)*.80; vec2 u=vec2(atan(n.z,n.x)*.55+t*.0016,n.y*1.15); float f=texture2D(cl,u).r; float m=smoothstep(.43,.66,f)*smoothstep(.05,.2,n.y)*smoothstep(.95,.35,n.y); vec3 lit=mix(vec3(1.,.72,.50),vec3(.98,.90,.84),smoothstep(.05,.5,n.y)); c=mix(c,lit*(.82+.3*f),m*.72);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}))),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.ridges=[[560,74,12160376,.55,.012,31],[430,46,10186840,.42,.022,77],[300,24,9726026,.3,.045,12]].map(([D,O,B,k,tt,et],At)=>{let W=tn(64,et),nt=2400,ct=e?420:240,wt=12,ot=[],Rt=[],ie=[],Nt=new Wt(B),Yt=Ed.clone();for(let ft=0;ft<=wt;ft++)for(let lt=0;lt<=ct;lt++){let Ut=lt/ct,Dt=(Ut-.5)*nt,Xt=Ut*64,se=W(Xt*.6,3)*.56+W(Xt*1.7,9)*.26+W(Xt*4.3,5)*.11+W(Xt*11,1)*.045+W(Xt*24,1)*.025,ee=ft/wt,L=W(Xt*6+40,ee*5+3)-.5,be=-4+O*Math.pow(se,1.1)*Math.pow(ee,.8)*(1+L*.28*(1-ee));ot.push(Dt,be,-D-ee*60+L*34*(1-ee*.4));let Jt=Se(k+(1-ee)*.34),de=.86+L*.5;Rt.push(...new Wt().copy(Nt).multiplyScalar(de).lerp(Yt,Jt).toArray())}for(let ft=0;ft<wt;ft++)for(let lt=0;lt<ct;lt++){let Ut=ft*(ct+1)+lt;ie.push(Ut,Ut+1,Ut+ct+1,Ut+1,Ut+ct+2,Ut+ct+1)}let qt=new ve;qt.setAttribute("position",new jt(ot,3)),qt.setAttribute("color",new jt(Rt,3)),qt.setIndex(ie),qt.computeVertexNormals();let j=qt.attributes.normal,dt=qt.attributes.color;for(let ft=0;ft<j.count;ft++){let lt=.8+.34*Se(j.getX(ft)*-.62+j.getY(ft)*.25+j.getZ(ft)*.5,-.6,1);dt.setXYZ(ft,dt.getX(ft)*lt,dt.getY(ft)*lt,dt.getZ(ft)*lt)}let ht=n(new fe(qt,new oi({vertexColors:!0,fog:!1})));return ht.userData.k=tt,ht.frustumCulled=!1,ht});let a=pn(512,512,(D,O,B)=>{let k=tn(8,1),tt=tn(32,2),et=tn(128,3),At=Wn(4),W=D.createImageData(O,B);for(let nt=0;nt<B;nt++)for(let ct=0;ct<O;ct++){let wt=ct/O,ot=nt/B,Rt=k(wt*8,ot*8)*.42+tt(wt*32,ot*32)*.28+et(wt*128,ot*128)*.2+At()*.1,ie=(nt*O+ct)*4,Nt=1-.1*Se((Rt-.6)*9);W.data[ie]=Zt(168,226,Rt)*Nt,W.data[ie+1]=Zt(124,178,Rt)*Nt,W.data[ie+2]=Zt(84,128,Rt)*Nt,W.data[ie+3]=255}D.putImageData(W,0,0)},{repeat:[150,60],aniso:8});this.sand=n(new fe(new je(1500,600),s({map:a,roughness:1,metalness:0}))),this.sand.rotation.x=-Math.PI/2,this.sand.position.set(0,-.12,-100),this.sand.receiveShadow=!0,this.sandK=150/1500;let o=pn(512,512,(D,O,B)=>{let k=Wn(9),tt=tn(8,6),et=tn(4,8),At=D.createImageData(O,B);for(let W=0;W<B;W++)for(let nt=0;nt<O;nt++){let ct=k(),wt=62+(ct>.93?34:ct<.1?-22:(ct-.5)*24)+(tt(nt/64,W/64)-.5)*16+(et(nt/128,W/128)-.5)*12,ot=(W*O+nt)*4;At.data[ot]=wt*1.02,At.data[ot+1]=wt,At.data[ot+2]=wt*.98,At.data[ot+3]=255}D.putImageData(At,0,0)},{repeat:[1,1],aniso:8});this.U={sc:{value:0},bl:{value:0}};let l=(D,O,B)=>{let k=s({map:o,roughness:.9,metalness:0});k.onBeforeCompile=et=>{Object.assign(et.uniforms,this.U),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float sc,bl;
float ln(float z,float c,float w){float f=fwidth(z)*.8+.004;return smoothstep(w+f,w-f,abs(z-c));}
float ds(float x){float p=fract(x/12.)*12.; float b=.05+bl+fwidth(x); return smoothstep(-b,b,p-1.)*smoothstep(b,-b,p-5.);}`).replace("#include <map_fragment>",`vec2 q=vec2(vW.x+sc,vW.z); vec3 as=texture2D(map,q*.31).rgb; vec3 as2=texture2D(map,vec2(q.x*.02,q.y*.31)).rgb; as=mix(as,as2,clamp(bl*.5,0.,.62)); float wear=texture2D(map,q*vec2(.011,.047)).r; as*=.97+wear*.35;
        ${B}
        diffuseColor.rgb*=as;`)},k.customProgramCacheKey=()=>"road"+D;let tt=n(new fe(new je(900,O),k));return tt.rotation.x=-Math.PI/2,tt.position.set(-60,0,D),tt.receiveShadow=!0,tt};l(-.2,11.9,`float tr=exp(-pow((abs(vW.z-.0)-1.0)*2.6,2.))+exp(-pow((abs(vW.z+3.75)-1.0)*2.6,2.)); as*=1.-.13*tr;
        float wl=ln(vW.z,-1.875,.075)*ds(q.x); float yl=max(ln(vW.z,1.95,.08),ln(vW.z,-5.62,.08)); float dirt=.62+.5*texture2D(map,q*vec2(.09,.4)).r*1.6; as=mix(as,vec3(.80,.79,.76),wl*dirt); as=mix(as,vec3(.80,.47,.05),yl*dirt*.95); as=mix(as,vec3(.42,.29,.18),smoothstep(5.2,5.75,vW.z+.8*(wear-.25))*.85);`),l(-14,9.5,"float wl=ln(vW.z,-14.,.075)*ds(q.x+4.); float yl=max(ln(vW.z,-9.9,.08),ln(vW.z,-18.1,.08)); as=mix(as,vec3(.75),wl*.8); as=mix(as,vec3(.80,.47,.05),yl*.8);");let c=(D,O,B,k,tt={})=>{let et=new li(D,O,B.length),At=new Re;return B.forEach((W,nt)=>{At.position.set(...W.p),At.rotation.set(0,W.r||0,0),At.scale.set(...W.s||[1,1,1]),At.updateMatrix(),et.setMatrixAt(nt,At.matrix)}),et.frustumCulled=!1,et.castShadow=!1,et.receiveShadow=!!tt.rs,n(et),this.movers.push({m:et,gap:k,k:tt.k||1}),et},u=s({color:12168347,roughness:.92}),d=s({color:11120048,metalness:.75,roughness:.42}),h=s({color:3816768,metalness:.5,roughness:.6}),f=new Di;[[-.3,0],[.3,0],[.3,.08],[.17,.33],[.1,.85],[-.1,.85],[-.17,.33],[-.3,.08]].forEach((D,O)=>O?f.lineTo(...D):f.moveTo(...D));let p=new Ss(f,{depth:3.94,bevelEnabled:!1});p.rotateY(Math.PI/2),c(p,u,Array.from({length:70},(D,O)=>({p:[O*4-210,0,-7.4]})),4,{rs:!0});let v=s({color:16752670,emissive:16742912,emissiveIntensity:.5});c(An(.03,.1,.1,.01,1),v,Array.from({length:35},(D,O)=>({p:[O*8-210,.92,-7.4]})),8);let g=new Di;[[0,.52],[.07,.56],[.07,.62],[0,.67],[.07,.72],[.07,.78],[0,.83],[-.02,.83],[.05,.775],[.05,.725],[-.02,.67],[.05,.615],[.05,.565],[-.02,.52]].forEach((D,O)=>O?g.lineTo(...D):g.moveTo(...D));let m=new Ss(g,{depth:400,bevelEnabled:!1});m.rotateY(-Math.PI/2),m.translate(190,0,0);{let D=m,O=n(new fe(D,d));O.position.z=-19.6,O.frustumCulled=!1}c(An(.12,.85,.1,.02,1),d,Array.from({length:80},(D,O)=>({p:[O*4-210,.4,-19.7]})),4),c(An(.1,1,.12,.03,1),s({color:15328991,roughness:.7}),Array.from({length:16},(D,O)=>({p:[O*24-230,.45,6.5]})),24,{rs:!0}),c(An(.106,.16,.126,.02,1),s({color:13838108,roughness:.5}),Array.from({length:16},(D,O)=>({p:[O*24-230,.8,6.5]})),24);let M=new bs(1,1);{let D=M.attributes.position,O=tn(8,3);for(let B=0;B<D.count;B++){let k=.7+O(D.getX(B)*2+5,D.getY(B)*2+D.getZ(B)*2+9)*.6;D.setXYZ(B,D.getX(B)*k,D.getY(B)*k*.62,D.getZ(B)*k)}M.computeVertexNormals()}let x=Wn(33),y=(D,O,B,k,tt,et)=>Array.from({length:D},(At,W)=>{let nt=Zt(k,tt,x()*x());return{p:[(W+x())*et/D-et*.62,-.1,Zt(O,B,x())],r:x()*6,s:[nt,nt*(.6+x()*.6),nt]}});c(M,s({color:10844495,roughness:1}),y(150,-23,-95,.15,1.5,420),420),c(M,s({color:10844495,roughness:1}),y(70,6.6,13,.04,.22,420),420);let A=new bs(1,1);c(A,s({color:7170624,roughness:1}),y(60,-22,-80,.2,.75,420),420);let b=new ui(1,24,10,0,6.2832,0,Math.PI/2);c(b,s({map:a,color:15784125,roughness:1}),Array.from({length:16},()=>({p:[(x()-.62)*640,-1,-60-x()*130],r:x()*3,s:[18+x()*45,1.5+x()*5,12+x()*20]})),640,{k:.8}),c(te(.09,.13,11,8),s({color:5982780,roughness:.9}),Array.from({length:12},(D,O)=>({p:[O*42-330,5.4,-30]})),42),c(An(.12,.12,2.4,.02,1),h,Array.from({length:12},(D,O)=>({p:[O*42-330,10.3,-30]})),42),[-1,0,1].forEach(D=>{let O=[];for(let k=0;k<=88;k++){let tt=k%8/8;O.push(new P(k*42/8-330,10.4-4*tt*(1-tt)*1.5,-30+D))}let B=n(new ar(new ve().setFromPoints(O),new xs({color:4866104,transparent:!0,opacity:.6})));B.frustumCulled=!1,this.movers.push({m:B,gap:42,k:1})});let _=(D,O,B,k,tt)=>{let et=new Ae,At=pn(640,210,(ct,wt,ot)=>J_(ct,wt,ot,O,B,k,tt)),W=new fe(new je(6.4,2.1),s({map:At,roughness:.45,emissive:16777215,emissiveMap:At,emissiveIntensity:.16}));W.rotation.y=Math.PI/2,W.position.set(.08,4.6,0),et.add(W);let nt=new cn;nt.box(d,.08,2.14,6.44,0,4.6,0,.02),[-2.2,2.2].forEach(ct=>nt.add(d,te(.09,.11,4.9,10),-.1,2.2,ct)),et.add(nt.build({cast:!1})),et.position.set(D,0,-24),n(et),this.movers.push({m:et,gap:420,k:1,x:D})};_(-52,"\u0627\u0644\u0639\u064A\u0646 \u0627\u0644\u0633\u062E\u0646\u0629","Ain Sokhna","35",!1),_(-190,"\u0627\u0644\u0633\u0648\u064A\u0633","Suez","62",!0);let w=D=>s({color:D,roughness:.9}),I=w(11047807),R=w(8352104),U=w(12167315),z=w(6248016),F=w(11818298);(D=>{let O=new cn;for(let k=0;k<6;k++)O.add(U,te(5.4,5.4,30,28),k*11.4,15,0),O.add(I,te(1,5.5,3,28),k*11.4,31.5,0),O.add(z,te(5.5,5.5,.5,28),k*11.4,29.4,0),O.add(z,te(5.46,5.46,.25,28),k*11.4,14,0);O.add(R,new Ee(68,3.4,4.5),28,35,0),O.add(R,new Ee(17,44,15),84,22,-8);for(let k=0;k<6;k++)O.add(z,new Ee(17.6,.6,15.6),84,6+k*7,-8);for(let k=0;k<4;k++)O.add(U,te(2.4,2.4,6,18),84,49+k*8.5,-8),O.add(U,te(2.4,.6,3,18),84,44.8+k*8.5,-8);O.add(z,new Ee(9,38,9),84,62,-8.5),O.add(U,te(2,2.8,74,20),112,37,-14),[58,66].forEach(k=>O.add(F,te(2.24-(k-58)*.01,2.3,4,20),112,k,-14)),O.add(z,te(2.6,2.6,62,20),118,9,12,0,0,Math.PI/2-.05),[96,118,140].forEach(k=>O.add(R,new Ee(3,9,6),k,4,12)),O.add(I,new Ee(60,13,26),-44,6.5,6),O.add(R,new Ee(61,1,27),-44,13.4,6),O.add(z,new Ee(76,2.6,2.6),-8,26,3,0,0,.42),[0,1,2,3].forEach(k=>O.add(z,new Ee(1,12+k*8,1),-32+k*17,7+k*4,3)),O.add(U,new ui(16,28,12,0,6.2832,0,Math.PI/2),-96,0,-6);let B=O.build({cast:!1});B.children.forEach(k=>k.receiveShadow=!1),B.position.set(D,-2,-185),B.scale.setScalar(.82),n(B),this.movers.push({m:B,gap:900,k:.42,x:D})})(-215);let q=(D,O,B,k)=>{let tt=new cn;tt.add(k,new Ee(46,9,20),0,4.5,0),tt.add(R,new Ee(47,.8,21),0,9.2,0),tt.add(I,new Ee(14,14,16),32,7,-2),tt.add(U,te(3.4,3.4,13,20),-30,6.5,0),tt.add(U,te(3.4,3.4,13,20),-38,6.5,0);let et=tt.build({cast:!1});et.position.set(D,-1,O),et.scale.setScalar(B),n(et),this.movers.push({m:et,gap:760,k:.5,x:D})};q(-90,-150,.8,I),q(-420,-140,1,U),q(40,-165,.9,I),this.sun=new Er(16765857,3.3),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024);let $=this.sun.shadow.camera;$.left=-20,$.right=20,$.top=12,$.bottom=-12,$.near=5,$.far=90,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3,t.add(this.sun,this.sun.target),this.aimSun(-9),t.add(this.fill=new Tr(12374250,12159580,.55)),this.move(0,0,0)}aimSun(t){this.sun.target.position.set(t,0,-1),this.sun.position.copy(this.sun.target.position).addScaledVector(Yc,45)}move(t,e,n){this.scroll+=t;let s=this.scroll;this.U.sc.value=s%1200,this.U.bl.value=e*.022,this.sand.material.map.offset.x=s*this.sandK%1,this.sky.material.uniforms.t.value=n;for(let r of this.movers){let a=s*r.k;r.x===void 0?r.m.position.x=-(a%r.gap):r.m.position.x=((r.x-a+r.gap*.62)%r.gap+r.gap)%r.gap-r.gap*.62}for(let r of this.ridges)r.position.x=-(s*r.userData.k%200)}};var Id="data:image/webp;base64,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";var Ls=21,Pd=0,Dd=-3.75,$c=3.85,Zc=-8.2,j_=-18.4,Ld=Fe.logoX+Fe.logoW/2,Q_=Fe.logoX+Fe.logoW*.158,Gi={close:{x:Q_,y:Fe.y+.02,z:Fe.r,a:-2,e:0,w:.945,f:13},sweep:{x:Ld-.25,y:Fe.y+.1,z:Fe.r,a:3,e:1.5,w:1.75,f:24},wide:{x:-6.2,y:1.8,z:1,a:53,e:8,w:13.4,f:42},stop:{x:-6.6,y:1.8,z:.2,a:55,e:8.5,w:13.8,f:42},cover:{x:Ld+.1,y:Fe.y+.06,z:Fe.r,a:2,e:0,w:.88,f:13}},ul=class{constructor(t,e,n){Object.assign(this,t),this.x=e,this.z=n,this.vz=0,this.v=Ls,this.roll=Math.random()*6,this.yaw=0,this.ty=0,this.pitch=0,this.pv=0,this.bounce=0,this.ph=e,this.steer=0,this.tz=n}tick(t,e,n,s){let r=Se((e-this.v)/Math.max(t,1e-4),-14,14);this.v=e,this.roll+=e*t/.52;let a=Se((this.tz-this.z)*1.9,-4.4,4.4)*Se(e/5);this.vz+=(a-this.vz)*Math.min(1,t*3.2),e>.05&&(this.z+=this.vz*t);let o=e>.4?Se(Math.atan2(this.vz,Math.max(e,6)),-.2,.2):this.yaw,l=(o-this.yaw)*Math.min(1,t*5);this.yaw+=l,this.ty+=(this.yaw-this.ty)*Math.min(1,t*Math.max(e,0)/6.5),this.steer+=(Se(l/Math.max(t,1e-4)*1.6,-.3,.3)-this.steer)*Math.min(1,t*8),this.pv+=(-r*.0042-this.pitch)*70*t-this.pv*8.5*t,this.pitch+=this.pv*t;let c=Se(e/Ls),u=n*1+this.ph,d=(Math.sin(u*9.1)*.5+Math.sin(u*14.3+1)*.3+Math.sin(u*5.2+2)*.5)*.007*c,h=Math.sin(n*74+this.ph)*.0011*(1-c);this.root.position.set(this.x,0,this.z),this.root.rotation.y=-this.yaw,this.tl.rotation.y=this.yaw-this.ty,this.bodyT.position.y=d+h,this.bodyT.rotation.z=this.pitch*1+d*.22+h*.5,this.bodyL.position.y=Math.sin(u*6.3+1.7)*.006*c,this.bodyL.rotation.x=Math.sin(u*3.1)*.0022*c-this.vz*.006*c,this.bodyL.rotation.z=this.pitch*.25}},Vr=class i{static async create(t,e){let n=atob(Id.split(",")[1]),s=new Uint8Array(n.length);for(let l=0;l<s.length;l++)s[l]=n.charCodeAt(l);let r=new Blob([s],{type:"image/webp"}),a;try{a=await createImageBitmap(r,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{a=await createImageBitmap(r)}let o=new i(t,e,a);return await o.warm(),o}constructor(t,e,n){this.o=e,this.hi=e.tier!=="low";let s=this.R=new il({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!e.force});s.toneMapping=Cr,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Ui,s.shadowMap.autoUpdate=!1,s.setClearColor(0,0);let r=this.scene=new Pi;this.cam=new qe(30,1,.3,1400),r.environment=Cd(s),r.environmentIntensity=.92;let a=new Oe(n);a.colorSpace=ln,a.anisotropy=8,a.generateMipmaps=!0,a.minFilter=ei,a.flipY=!1,a.needsUpdate=!0,this.M=yd(a),this.world=new hl(r,this.hi),this.wheels=new cl(this.M,24),this.share={uR:{value:0},uSweep:{value:-.4},uGlint:{value:-99},uGlintA:{value:0}},this.silo=new ul(qc("silo",this.M,a,this.wheels,0,this.share),0,Dd),this.flat=new ul(qc("flat",this.M,a,this.wheels,1),Zc,Pd),this.fleet=new Ae,this.fleet.add(this.silo.root,this.flat.root),r.add(this.fleet),this.wheels.parts.forEach(o=>r.add(o)),this.lights(),this.contact(),this.t=e.full?0:2.95,this.clock=0,this.v=Ls,this.vT=Ls,this.state=e.full?"INTRO":"LOADING",this.rate=1,this.stopK=0,this.hz=!1,this.haz=0,this.headK=.5,this.sig=0,this.leave=-1,this.pose=null,this.shadowKey="",e.full||(this.share.uR.value=1,this.share.uSweep.value=9),this.resize(e.w,e.h,e.dpr)}lights(){let t=pn(128,128,(n,s)=>{let r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.16,"rgba(255,255,255,.62)"),r.addColorStop(.45,"rgba(255,255,255,.14)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,s,s)}),e=(n,s,r,a,o,l)=>{let c=new ir(new gs({map:t,color:s,blending:Rr,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return c.position.set(r,a,o),c.scale.setScalar(l),c.renderOrder=6,n.add(c),c};this.glow={head:[],amber:[],left:[],brake:[]},[this.silo,this.flat].forEach((n,s)=>{for(let a of[1,-1]){this.glow.head.push(e(n.bodyT,16771524,.16,.81,a*1,1.7)),this.glow.amber.push(e(n.bodyT,16747026,.06,.81,a*1.27,1.9));let o=s?-15.95:-13.98;this.glow.brake.push(e(n.tl,16718856,o-Mi-.06,.99,a*1.08,1.25)),this.glow.amber.push(e(n.tl,16747026,o-Mi-.02,.99,a*1.22,.95))}(s?[-6,-9,-12.2,-15.3]:[-6.8,-9.2,-12.5]).forEach(a=>this.glow.amber.push(e(n.tl,16747026,a-Mi,s?1.12:1,1.27,.7)))}),this.lampAmber=this.M.amber,this.lampHead=this.M.head,this.lampTail=this.M.tail}contact(){let t=pn(256,64,(e,n,s)=>{let r=e.createImageData(n,s);for(let a=0;a<s;a++)for(let o=0;o<n;o++){let l=Math.min(o,n-1-o)/22,c=Math.min(a,s-1-a)/17,u=ki(Se(l))*ki(Se(c));r.data[(a*n+o)*4+3]=u*205}e.putImageData(r,0,0)});this.blob=[[this.silo,14.2],[this.flat,16.3]].map(([e,n])=>{let s=new fe(new je(n+.7,3.5),new oi({map:t,transparent:!0,depthWrite:!1,color:460810,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-2}));return s.rotation.x=-Math.PI/2,s.position.set(-n/2+.1,.012,0),s.renderOrder=1,e.root.add(s),s})}async warm(){this.frame(0);let t=this.scene.children;this.flat.root.visible=!0,this.R.compileAsync&&await this.R.compileAsync(this.scene,this.cam),this.draw()}resize(t,e,n){this.w=t,this.h=e,this.dpr=n,this.R.setPixelRatio(n),this.R.setSize(t,e,!1),this.cam.aspect=t/e}set(t){if(this.leave>=0)return;let e=this.state;t!==e&&(t==="OFFLINE"||t==="SERVER_UNAVAILABLE"?(this.goAt=void 0,this.flatGo=0,this.stopped||(this.stopped=!0,this.hz=!1,this.stopAt=this.clock,this.vT=0,this.flat.tz=$c+.1,this.sig=1)):t==="CONNECTION_RESTORED"?(this.goAt=this.clock,this.hz=!1):t==="DASHBOARD_TRANSITION"&&(this.leave=0,this.from=this.pose,this.t<1.5&&(this.share.uR.value=1),this.vT=Ls*1.25,this.hz=!1),this.state=t)}frame(t){t*=this.rate;for(let e=t;e>1e-6;e-=1/90)this.tick(Math.min(e,1/90));t||this.tick(0),this.apply()}tick(t){this.clock+=t,this.t+=t;let e=this.clock;this.goAt!==void 0&&e-this.goAt>1&&this.stopped&&(this.stopped=!1,this.vT=Ls,this.silo.tz=Dd,this.flatGo=e+.45,this.sig=-1,this.sigEnd=e+2.6),this.flatGo&&e>this.flatGo&&!this.stopped&&(this.flat.tz=Pd,this.flatGo=0),this.stopped&&!this.hz&&this.v<1.2&&this.goAt===void 0&&(this.hz=!0,this.haz=0,this.sig=0),this.sig<0&&e>this.sigEnd&&(this.sig=0),this.stopped&&this.silo.tz!==$c&&this.flat.x<-14.9&&(this.silo.tz=$c);let n=this.vT>this.v?this.leave>=0?16:11.5:8.2,s=Se((this.vT-this.v)*3.2,-n,n);this.v=Math.max(0,this.v+s*t),this.vT===0&&this.v<.06&&(this.v=0);let r=this.flat,a=this.o.full&&this.t<3.6&&!this.stopped,o=!this.stopped&&this.silo.z<-2.3&&r.z<1.4,l=this.leave>=0?-60:a?Zt(-34,Zc,hn(this.t,1.7,3.6)):o?Zc+Math.sin(e*.35)*.7:j_,c=this.leave>=0?-Math.min(34,this.leave*90):a?(l-r.x)*12:Se((l-r.x)*2.2,-15,5.5);this.stopped&&(c=Math.max(-this.v,c)),r.x+=c*t;let u=Math.max(0,this.v+(a?0:c));this.haz+=t,this.silo.tick(t,this.v,e,1),r.tick(t,u,e+3,1),this.world.move(this.v*t,this.v,e),this.stopK+=((this.stopped?1:0)-this.stopK)*Math.min(1,t*(this.stopped?1.5:1.15)),this.leave>=0&&(this.leave+=t)}apply(){let t=this.t,e=this.share,n=this.clock;if(this.o.full&&t<9){e.uR.value=hn(t,.05,.62);let p=Se((t-.62)/1),v=p*p*(3-2*p);e.uSweep.value=p>=1?9:Zt(.2,1.15,v),e.uGlint.value=Fe.logoX-.8+(Fe.logoW+2.2)*(p>0?v*.96:0)+Se((t-1.62)*5,0,9),e.uGlintA.value=.5*hn(t,.5,.8)*(1-hn(t,1.7,2.6))+.06*(1-hn(t,0,.6))}else if(this.leave<0){let p=n*.16%1;e.uGlint.value=Zt(-2,-16,1-p),e.uGlintA.value=.13}let s=this.haz*1.45%1<.52?1:0,r=Zt(this.bl||0,s,.45);this.bl=r;let a=this.hz?r:this.sig?r*.9:0,o=this.stopped?1:0;this.br=Zt(this.br||0,o,.2);let l=this.goAt!==void 0&&!this.stopped||this.leave>=0?1:0,u=.3+(this.goAt!==void 0?hn(n,this.goAt,this.goAt+.7)*(1-hn(n,this.goAt+3,this.goAt+5)):0)*.62+(this.stopped&&this.goAt===void 0?-.08:0);this.lampAmber.emissiveIntensity=.12+a*3.4,this.glow.amber.forEach(p=>{p.material.opacity=a*.95}),this.lampHead.emissiveIntensity=.7+u*3,this.glow.head.forEach(p=>p.material.opacity=u),this.lampTail.emissiveIntensity=.35+this.br*3.2,this.glow.brake.forEach(p=>p.material.opacity=this.br*.85),this.scene.environmentRotation.y=Math.sin(n*.13)*.12+(this.o.full?(1-hn(t,0,2.6))*-.5:0)+this.world.scroll*6e-4;let d=this.shot(),h=!1;if(this.leave>=0){let p=this.leave,v=ki(p/.74),g=Gi.cover;d=this.mix(this.from||d,g,v,!0),d.oz*=1;let m=Math.max(0,p-.52);this.exit=3.9*m*Math.min(1,m*6)+3.5*ki(m/.42),this.silo.root.position.x+=this.exit,d.x+=this.exit*0,d.track=0,h=p>.72&&v>.985,e.uGlint.value=Zt(Fe.logoX-1,Fe.logoX+Fe.logoW+1.5,Se((p-.3)/.5)),e.uGlintA.value=.4}this.pose=d,this.place(d),this.world.group.visible=!h,this.flat.root.visible=!h&&!(this.o.full&&t<1.55&&this.leave<0),this.blob.forEach(p=>p.visible=!h),this.hide=h,this.M.galv.visible=!h,this.scene.fog.near=h?1e5:60,h?this.scene.fog.far=2e5:this.scene.fog.far=560,this.fleet.updateMatrixWorld(!0),this.wheels.update([this.silo.roll%6.28318,this.flat.roll%6.28318],[-this.silo.steer,-this.flat.steer]);let f=[this.silo.z.toFixed(2),this.flat.z.toFixed(2),this.flat.x.toFixed(1),this.silo.yaw.toFixed(3),this.flat.root.visible].join();f!==this.shadowKey&&!h&&(this.shadowKey=f,this.world.aimSun(-11+this.stopK*-4),this.R.shadowMap.needsUpdate=!0),this.done=this.leave>1.36}mix(t,e,n){let s={oz:0};for(let r of["x","y","z","a","e","f"])s[r]=Zt(t[r],e[r],n);return s.w=Math.exp(Zt(Math.log(t.w),Math.log(e.w),n)),s.oz=Zt(t.oz||0,e.oz||0,n),s.up=Zt(t.up||0,e.up||0,n),s}shot(){let t=this.t,e=this.clock,n;this.o.full&&t<3.75?(n=this.mix(Gi.close,Gi.sweep,hn(t,.45,1.75)),n.w*=Zt(1.03,1,hn(t,0,.9)),n=this.mix(n,Object.assign({up:.07},Gi.wide),Math.pow(hn(t,1.38,3.5),.92))):n=Object.assign({up:.07},Gi.wide);let s=hn(t,2.6,5);return n.a+=Math.sin(e*.22)*2.2*s,n.e+=Math.sin(e*.17+1)*.5*s,n.w*=1+Math.sin(e*.19+2)*.015*s,this.stopK>.001&&(n=this.mix(n,Object.assign({up:.07},Gi.stop,{a:Gi.stop.a+Math.sin(e*.16)*1.6}),ki(this.stopK))),n}place(t){let e=this.w/this.h,n=t.w>5?1:0,s=Se((t.w-1.8)/6),r=t.w*Zt(2.1,1.02,s),a=Math.max(e<1?t.w/e:0,r*(e<1?0:1)),o=e<1?Math.min(t.w/e,Zt(2.03,99,Math.pow(Se((t.w-.99)/1.2),2))):r,l=t.f*Math.PI/180,c=o/2/Math.tan(l/2),u=t.a*Math.PI/180,d=t.e*Math.PI/180,h=t.x+Math.sin(u)*Math.cos(d)*c,f=t.y+Math.sin(d)*c,p=t.z+this.silo.z+Math.cos(u)*Math.cos(d)*c,v=this.silo.z;this.cam.fov=t.f,this.cam.position.set(h,Math.max(.6,f),p),this.cam.lookAt(t.x,t.y,t.z+v);let g=(t.up||0)*(e<1?1:.6);g?this.cam.setViewOffset(this.w,this.h,0,this.h*g,this.w,this.h):this.cam.clearViewOffset(),this.cam.near=c<12?.3:1,this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld()}draw(){this.R.render(this.scene,this.cam)}end(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&[].concat(t.material).forEach(e=>{for(let n in e)e[n]&&e[n].isTexture&&e[n].dispose();e.dispose()})}),this.R.dispose(),this.R.forceContextLoss&&this.R.forceContextLoss()}};function Nd(i){let t,e=!0,n=0,s=null,r=!1,a=!1,o=0,l=0,c=0,u=0,d=1,h="",f=!1,p=self.requestAnimationFrame?self.requestAnimationFrame.bind(self):m=>setTimeout(()=>m(performance.now()),16),v=m=>{m!==h&&(h=m,i({state:m}))};function g(m){if(f)return;if(!e){n=0;return}p(g);let M=t.stopped&&t.v===0&&t.goAt===void 0&&t.clock-t.stopAt>5?40:0;if(n&&m-n<M)return;let x=n?m-n:16;n=m;let y=Math.min(x,120)/1e3;o||(o=1,i({start:1}));let A=t.o.full&&t.t<3.5;if(t.rate=A?a?3.2:r?1.15:1:1,!A){if(s&&s!=="READY"){let b=s;s=null,b==="CONNECTION_RESTORED"&&!t.stopped?v("LOADING"):(t.set(b),v(b))}r&&t.leave<0&&(!t.o.full||a||t.t>4.5)&&!(t.goAt!==void 0&&t.clock-t.goAt<2.3)&&!(t.stopped&&t.goAt===void 0)?(t.set("DASHBOARD_TRANSITION"),v("DASHBOARD_TRANSITION")):h==="CONNECTION_RESTORED"&&t.clock-t.goAt>2.6&&!r&&(t.state="LOADING",v("LOADING"))}if(t.frame(y),t.draw(),!g.t&&t.t>=2.75&&(g.t=1,i({title:1})),t.hide&&!g.h&&(g.h=1,i({covered:1})),t.done){f=!0,i({done:1});return}if(!M&&x<400&&(c+=x,++l===24)){let b=c/l;l=c=0,b>23&&u<4?(u++,d=Math.max(.7,d*.78),t.resize(t.w,t.h,d)):b>95&&u>=4&&!t.o.force&&(f=!0,i({slow:1}))}}return async m=>{try{if(m.init){if(d=m.init.dpr,t=await Vr.create(m.canvas,m.init),f)return t.end();i({ready:1}),e&&p(g)}else if(m.cmd==="state")s=m.state;else if(m.cmd==="leave")r=!0;else if(m.cmd==="stay")r=!1;else if(m.cmd==="skip")a=!0;else if(m.cmd==="size")t&&t.resize(m.w,m.h,d);else if(m.cmd==="show"){let M=e;e=m.on,e&&!M&&t&&!f&&(n=0,p(g))}else m.cmd==="end"&&(f=!0,t&&t.end(),t=null,typeof document>"u"&&self.close())}catch(M){f=!0,i({fail:String(M&&M.message||M)})}}}if(typeof document>"u"){let i=Nd(t=>self.postMessage(t));self.onmessage=t=>i(t.data)}else self.ROMS_FILM_RUN=Nd,self.ROMS_FILM_CLASS=Vr;})();

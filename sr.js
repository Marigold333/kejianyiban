(()=>{var Hw=Object.create;var hc=Object.defineProperty;var qw=Object.getOwnPropertyDescriptor;var Xw=Object.getOwnPropertyNames;var jw=Object.getPrototypeOf,Yw=Object.prototype.hasOwnProperty;var gc=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}},Ue=(e,t)=>{for(var r in t)hc(e,r,{get:t[r],enumerable:!0})},Zw=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Xw(t))!Yw.call(e,n)&&n!==r&&hc(e,n,{get:()=>t[n],enumerable:!(o=qw(t,n))||o.enumerable});return e};var Qw=(e,t,r)=>(r=e!=null?Hw(jw(e)):{},Zw(t||!e||!e.__esModule?hc(r,"default",{value:e,enumerable:!0}):r,e));var sf=gc((kR,nf)=>{nf.exports=nt;var Qt=null;try{Qt=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function nt(e,t,r){this.low=e|0,this.high=t|0,this.unsigned=!!r}nt.prototype.__isLong__;Object.defineProperty(nt.prototype,"__isLong__",{value:!0});function Ut(e){return(e&&e.__isLong__)===!0}nt.isLong=Ut;var jm={},Ym={};function lr(e,t){var r,o,n;return t?(e>>>=0,(n=0<=e&&e<256)&&(o=Ym[e],o)?o:(r=st(e,(e|0)<0?-1:0,!0),n&&(Ym[e]=r),r)):(e|=0,(n=-128<=e&&e<128)&&(o=jm[e],o)?o:(r=st(e,e<0?-1:0,!1),n&&(jm[e]=r),r))}nt.fromInt=lr;function Jt(e,t){if(isNaN(e))return t?ar:te;if(t){if(e<0)return ar;if(e>=tf)return of}else{if(e<=-Qm)return Gt;if(e+1>=Qm)return rf}return e<0?Jt(-e,t).neg():st(e%ho|0,e/ho|0,t)}nt.fromNumber=Jt;function st(e,t,r){return new nt(e,t,r)}nt.fromBits=st;var Ei=Math.pow;function kc(e,t,r){if(e.length===0)throw Error("empty string");if(e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return te;if(typeof t=="number"?(r=t,t=!1):t=!!t,r=r||10,r<2||36<r)throw RangeError("radix");var o;if((o=e.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return kc(e.substring(1),t,r).neg();for(var n=Jt(Ei(r,8)),s=te,i=0;i<e.length;i+=8){var a=Math.min(8,e.length-i),l=parseInt(e.substring(i,i+a),r);if(a<8){var c=Jt(Ei(r,a));s=s.mul(c).add(Jt(l))}else s=s.mul(n),s=s.add(Jt(l))}return s.unsigned=t,s}nt.fromString=kc;function ie(e,t){return typeof e=="number"?Jt(e,t):typeof e=="string"?kc(e,t):st(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}nt.fromValue=ie;var Zm=65536,T0=1<<24,ho=Zm*Zm,tf=ho*ho,Qm=tf/2,Jm=lr(T0),te=lr(0);nt.ZERO=te;var ar=lr(0,!0);nt.UZERO=ar;var fo=lr(1);nt.ONE=fo;var ef=lr(1,!0);nt.UONE=ef;var Nc=lr(-1);nt.NEG_ONE=Nc;var rf=st(-1,2147483647,!1);nt.MAX_VALUE=rf;var of=st(-1,-1,!0);nt.MAX_UNSIGNED_VALUE=of;var Gt=st(0,-2147483648,!1);nt.MIN_VALUE=Gt;var P=nt.prototype;P.toInt=function(){return this.unsigned?this.low>>>0:this.low};P.toNumber=function(){return this.unsigned?(this.high>>>0)*ho+(this.low>>>0):this.high*ho+(this.low>>>0)};P.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Gt)){var r=Jt(t),o=this.div(r),n=o.mul(r).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Jt(Ei(t,6),this.unsigned),i=this,a="";;){var l=i.div(s),c=i.sub(l.mul(s)).toInt()>>>0,u=c.toString(t);if(i=l,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};P.getHighBits=function(){return this.high};P.getHighBitsUnsigned=function(){return this.high>>>0};P.getLowBits=function(){return this.low};P.getLowBitsUnsigned=function(){return this.low>>>0};P.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Gt)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,r=31;r>0&&(t&1<<r)==0;r--);return this.high!=0?r+33:r+1};P.isZero=function(){return this.high===0&&this.low===0};P.eqz=P.isZero;P.isNegative=function(){return!this.unsigned&&this.high<0};P.isPositive=function(){return this.unsigned||this.high>=0};P.isOdd=function(){return(this.low&1)===1};P.isEven=function(){return(this.low&1)===0};P.equals=function(t){return Ut(t)||(t=ie(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};P.eq=P.equals;P.notEquals=function(t){return!this.eq(t)};P.neq=P.notEquals;P.ne=P.notEquals;P.lessThan=function(t){return this.comp(t)<0};P.lt=P.lessThan;P.lessThanOrEqual=function(t){return this.comp(t)<=0};P.lte=P.lessThanOrEqual;P.le=P.lessThanOrEqual;P.greaterThan=function(t){return this.comp(t)>0};P.gt=P.greaterThan;P.greaterThanOrEqual=function(t){return this.comp(t)>=0};P.gte=P.greaterThanOrEqual;P.ge=P.greaterThanOrEqual;P.compare=function(t){if(Ut(t)||(t=ie(t)),this.eq(t))return 0;var r=this.isNegative(),o=t.isNegative();return r&&!o?-1:!r&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};P.comp=P.compare;P.negate=function(){return!this.unsigned&&this.eq(Gt)?Gt:this.not().add(fo)};P.neg=P.negate;P.add=function(t){Ut(t)||(t=ie(t));var r=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,i=t.high>>>16,a=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,p=0,m=0,f=0;return f+=s+c,m+=f>>>16,f&=65535,m+=n+l,p+=m>>>16,m&=65535,p+=o+a,u+=p>>>16,p&=65535,u+=r+i,u&=65535,st(m<<16|f,u<<16|p,this.unsigned)};P.subtract=function(t){return Ut(t)||(t=ie(t)),this.add(t.neg())};P.sub=P.subtract;P.multiply=function(t){if(this.isZero())return te;if(Ut(t)||(t=ie(t)),Qt){var r=Qt.mul(this.low,this.high,t.low,t.high);return st(r,Qt.get_high(),this.unsigned)}if(t.isZero())return te;if(this.eq(Gt))return t.isOdd()?Gt:te;if(t.eq(Gt))return this.isOdd()?Gt:te;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(Jm)&&t.lt(Jm))return Jt(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=t.high>>>16,l=t.high&65535,c=t.low>>>16,u=t.low&65535,p=0,m=0,f=0,d=0;return d+=i*u,f+=d>>>16,d&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=i*c,m+=f>>>16,f&=65535,m+=n*u,p+=m>>>16,m&=65535,m+=s*c,p+=m>>>16,m&=65535,m+=i*l,p+=m>>>16,m&=65535,p+=o*u+n*c+s*l+i*a,p&=65535,st(f<<16|d,p<<16|m,this.unsigned)};P.mul=P.multiply;P.divide=function(t){if(Ut(t)||(t=ie(t)),t.isZero())throw Error("division by zero");if(Qt){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var r=(this.unsigned?Qt.div_u:Qt.div_s)(this.low,this.high,t.low,t.high);return st(r,Qt.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?ar:te;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return ar;if(t.gt(this.shru(1)))return ef;s=ar}else{if(this.eq(Gt)){if(t.eq(fo)||t.eq(Nc))return Gt;if(t.eq(Gt))return fo;var i=this.shr(1);return o=i.div(t).shl(1),o.eq(te)?t.isNegative()?fo:Nc:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Gt))return this.unsigned?ar:te;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=te}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var a=Math.ceil(Math.log(o)/Math.LN2),l=a<=48?1:Ei(2,a-48),c=Jt(o),u=c.mul(t);u.isNegative()||u.gt(n);)o-=l,c=Jt(o,this.unsigned),u=c.mul(t);c.isZero()&&(c=fo),s=s.add(c),n=n.sub(u)}return s};P.div=P.divide;P.modulo=function(t){if(Ut(t)||(t=ie(t)),Qt){var r=(this.unsigned?Qt.rem_u:Qt.rem_s)(this.low,this.high,t.low,t.high);return st(r,Qt.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};P.mod=P.modulo;P.rem=P.modulo;P.not=function(){return st(~this.low,~this.high,this.unsigned)};P.and=function(t){return Ut(t)||(t=ie(t)),st(this.low&t.low,this.high&t.high,this.unsigned)};P.or=function(t){return Ut(t)||(t=ie(t)),st(this.low|t.low,this.high|t.high,this.unsigned)};P.xor=function(t){return Ut(t)||(t=ie(t)),st(this.low^t.low,this.high^t.high,this.unsigned)};P.shiftLeft=function(t){return Ut(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?st(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):st(0,this.low<<t-32,this.unsigned)};P.shl=P.shiftLeft;P.shiftRight=function(t){return Ut(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?st(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):st(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};P.shr=P.shiftRight;P.shiftRightUnsigned=function(t){if(Ut(t)&&(t=t.toInt()),t&=63,t===0)return this;var r=this.high;if(t<32){var o=this.low;return st(o>>>t|r<<32-t,r>>>t,this.unsigned)}else return t===32?st(r,0,this.unsigned):st(r>>>t-32,0,this.unsigned)};P.shru=P.shiftRightUnsigned;P.shr_u=P.shiftRightUnsigned;P.toSigned=function(){return this.unsigned?st(this.low,this.high,!1):this};P.toUnsigned=function(){return this.unsigned?this:st(this.low,this.high,!0)};P.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};P.toBytesLE=function(){var t=this.high,r=this.low;return[r&255,r>>>8&255,r>>>16&255,r>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};P.toBytesBE=function(){var t=this.high,r=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,r>>>24,r>>>16&255,r>>>8&255,r&255]};nt.fromBytes=function(t,r,o){return o?nt.fromBytesLE(t,r):nt.fromBytesBE(t,r)};nt.fromBytesLE=function(t,r){return new nt(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,r)};nt.fromBytesBE=function(t,r){return new nt(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],r)}});var Of=gc(()=>{});var Lf=gc(()=>{});var Yo=class{constructor(t,r){this.backend=t,this.dataMover=r,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,r){this.dataIdsCount++,this.data.set(t,r)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},er=class{refCount(t){return Bt("refCount")}incRef(t){return Bt("incRef")}timerAvailable(){return!0}time(t){return Bt("time")}read(t){return Bt("read")}readSync(t){return Bt("readSync")}readToGPU(t,r){return Bt("readToGPU")}numDataIds(){return Bt("numDataIds")}disposeData(t,r){return Bt("disposeData")}write(t,r,o){return Bt("write")}move(t,r,o,n,s){return Bt("move")}createTensorFromGPUData(t,r,o){return Bt("createTensorFromGPUData")}memory(){return Bt("memory")}floatPrecision(){return Bt("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Bt("dispose")}};function Bt(e){throw new Error(`'${e}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Zp(e){let t=e.length,r=0;for(;t>0;)r=Math.random()*t|0,t--,Xn(e,t,r)}function Jw(e,t){if(e.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${e.length}Second array length was ${t.length}`);let r=e.length,o=0;for(;r>0;)o=Math.random()*r|0,r--,Xn(e,r,o),Xn(t,r,o)}function Gr(e,t,r){return Math.max(e,Math.min(t,r))}function t0(e){return e%2===0?e:e+1}function Xn(e,t,r){let o=e[t];e[t]=e[r],e[r]=o}function e0(e){let t=0;for(let r=0;r<e.length;r++)t+=e[r];return t}function r0(e,t){let r=Math.random();return t*r+(1-r)*e}function o0(e,t){let r=0;for(let o=0;o<e.length;o++){let n=Number(e[o])-Number(t[o]);r+=n*n}return r}function $(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function jn(e,t,r=""){$(Ur(e,t),()=>r+` Shapes ${e} and ${t} must match`)}function Zo(e){$(e!=null,()=>"The input to the tensor constructor must be a non-null value.")}function lt(e){if(e.length===0)return 1;let t=e[0];for(let r=1;r<e.length;r++)t*=e[r];return t}function n0(e){return e.length===0}function s0(e,t){if(e===t)return!0;if(e==null||t==null||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==null&&t[r]!==null&&e[r]!==t[r])return!1;return!0}function Ur(e,t){if(e===t)return!0;if(e==null||t==null||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}function Te(e){return e%1===0}function i0(e){if(Math.tanh!=null)return Math.tanh(e);if(e===1/0)return 1;if(e===-1/0)return-1;{let t=Math.exp(2*e);return(t-1)/(t+1)}}function a0(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}function l0(e){let t=new Uint32Array(e);for(let r=0;r<e;++r)t[r]=r;return Zp(t),t}function or(e,t){return t<=e.length?e:e+" ".repeat(t-e.length)}function c0(e,t=n=>0,r,o){return new Promise((n,s)=>{let i=0,a=()=>{if(e()){n();return}i++;let l=t(i);if(r!=null&&i>=r){s();return}o!=null?o(a,l):setTimeout(a,l)};a()})}function u0(e,t){let r=1,o=-1;for(let s=0;s<e.length;++s)if(e[s]>=0)r*=e[s];else if(e[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(e[s]<0)throw Error(`Shapes can not be < 0. Found ${e[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==r)throw Error(`Size(${t}) must match the product of shape ${e}`);return e}if(r===0)throw Error(`Cannot infer the missing size in [${e}] when there are 0 elements`);if(t%r!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${r}`);let n=e.slice();return n[o]=t/r,n}function Vr(e,t){let r=t.length;return e=e==null?t.map((o,n)=>n):[].concat(e),$(e.every(o=>o>=-r&&o<r),()=>`All values in axis param must be in range [-${r}, ${r}) but got axis ${e}`),$(e.every(o=>Te(o)),()=>`All values in axis param must be integers but got axis ${e}`),e.map(o=>o<0?r+o:o)}function xc(e,t){let r=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Vr(t,e).sort(),i=0;for(let a=0;a<e.length;++a){if(s!=null){if(s[i]===a&&e[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${e[a]}' is not 1`);(s[i]==null||s[i]>a)&&e[a]===1&&(r.push(e[a]),o.push(a)),s[i]<=a&&i++}e[a]!==1&&(r.push(e[a]),o.push(a))}return{newShape:r,keptDims:o}}function p0(e,t){return Yn(e,t)}function Yn(e,t){let r=null;if(e==null||e==="float32")r=new Float32Array(t);else if(e==="int32")r=new Int32Array(t);else if(e==="bool")r=new Uint8Array(t);else if(e==="string")r=new Array(t);else throw new Error(`Unknown data type ${e}`);return r}function bc(e,t){for(let r=0;r<e.length;r++){let o=e[r];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function Cc(e){return e==="bool"||e==="complex64"||e==="float32"||e==="int32"||e==="string"}function m0(e,t){return!(t==="complex64"||t==="float32"&&e!=="complex64"||t==="int32"&&e!=="float32"&&e!=="complex64"||t==="bool"&&e==="bool")}function Wr(e){if(e==="float32"||e==="int32")return 4;if(e==="complex64")return 8;if(e==="bool")return 1;throw new Error(`Unknown dtype ${e}`)}function yc(e){if(e==null)return 0;let t=0;return e.forEach(r=>t+=r.length),t}function zr(e){return typeof e=="string"||e instanceof String}function Qp(e){return typeof e=="boolean"}function Jp(e){return typeof e=="number"}function Ve(e){return Array.isArray(e)?Ve(e[0]):e instanceof Float32Array?"float32":e instanceof Int32Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray?"int32":Jp(e)?"float32":zr(e)?"string":Qp(e)?"bool":"float32"}function Kr(e){return!!(e&&e.constructor&&e.call&&e.apply)}function Hr(e,t){for(let r=t;r<e;++r)if(e%r===0)return r;return e}function de(e){let t=e.length;if(t<2)return[];let r=new Array(t-1);r[t-2]=e[t-1];for(let o=t-3;o>=0;--o)r[o]=r[o+1]*e[o+1];return r}function tm(e,t,r,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let i=0;i<s;i++)n[i]=r[e+i]}else{let s=t[0],i=t.slice(1),a=i.reduce((l,c)=>l*c)*(o?2:1);for(let l=0;l<s;l++)n[l]=tm(e+l*a,i,r,o)}return n}function rr(e,t,r=!1){if(e.length===0)return t[0];let o=e.reduce((n,s)=>n*s)*(r?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${e}] does not match the input size ${t.length}${r?" for a complex tensor":""}.`);return tm(0,e,t,r)}function f0(e,t){if(Array.isArray(e))return e;if(t==="float32")return e instanceof Float32Array?e:new Float32Array(e);if(t==="int32")return e instanceof Int32Array?e:new Int32Array(e);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(e));throw new Error(`Unknown dtype ${t}`)}function wc(e,t){let r=qr(e,t);for(let o=0;o<r.length;o++)r[o]=1;return r}function qr(e,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(e);if(t==="int32")return new Int32Array(e);if(t==="bool")return new Uint8Array(e);throw new Error(`Unknown data type ${t}`)}function d0(e,t){let r=e.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return rr(e,new Float32Array(r));if(t==="int32")return rr(e,new Int32Array(r));if(t==="bool")return rr(e,new Uint8Array(r));throw new Error(`Unknown data type ${t}`)}function se(e){e.forEach(t=>{$(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${e}].`)})}function h0(e,t,r){if(t===0)return 0;if(t===1)return e[0];let o=e[e.length-1];for(let n=0;n<e.length-1;++n)o+=r[n]*e[n];return o}function g0(e,t,r){if(t===0)return[];if(t===1)return[e];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(e/r[n]),e-=o[n]*r[n];return o[o.length-1]=e,o}function nr(e){return e&&e.then&&typeof e.then=="function"}var em="tfjsflags",Qo=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=b0,this.populateURLFlags()}setPlatform(t,r){this.platform!=null&&(E().getBool("IS_TEST")||E().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=r}registerFlag(t,r,o){if(this.flagRegistry[t]={evaluationFn:r,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];E().getBool("IS_TEST")||E().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let r=this.evaluateFlag(t);if(nr(r))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=r,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,r){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=r,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(r)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);em in t&&t[em].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=y0(n,s)})}};function b0(e){let t={};return e.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(r,...o)=>(C0(t,o[0],o[1]),o.join("="))),t}function C0(e,t,r){e[decodeURIComponent(t)]=decodeURIComponent(r||"")}function y0(e,t){let r=t.toLowerCase();return r==="true"||r==="false"?r==="true":`${+r}`===r?+r:t}function E(){return vc}var vc=null;function rm(e){vc=e}var Ic;function Tc(){if(Ic==null){let e;if(typeof window<"u")e=window;else if(typeof global<"u")e=global;else if(typeof process<"u")e=process;else if(typeof self<"u")e=self;else throw new Error("Could not find a global object");Ic=e}return Ic}function w0(){let e=Tc();return e._tfGlobals==null&&(e._tfGlobals=new Map),e._tfGlobals}function Jo(e,t){let r=w0();if(r.has(e))return r.get(e);{let o=t();return r.set(e,o),r.get(e)}}var Zn="Acos",Qn="Acosh";var om="AddN";var Jn="ArgMax",ts="ArgMin",es="Asin",rs="Asinh",os="Atan",ns="Atanh",ss="Atan2",is="AvgPool",nm="AvgPoolGrad",sm="AvgPool3D",im="AvgPool3DGrad",as="BatchMatMul",ls="BatchToSpaceND",cs="Bincount",us="BitwiseAnd";var am="BroadcastArgs",sr="Cast",Xr="Ceil",ps="ClipByValue",tn="Complex",ms="ComplexAbs",fs="Concat",ds="Conv2D",lm="Conv2DBackpropFilter",hs="Conv2DBackpropInput",cm="Conv3D",um="Conv3DBackpropFilterV2",pm="Conv3DBackpropInputV2";var gs="Cosh",xs="Cumprod",bs="Cumsum",Cs="CropAndResize",mm="DenseBincount",ys="DepthToSpace",ws="DepthwiseConv2dNative",fm="DepthwiseConv2dNativeBackpropFilter",dm="DepthwiseConv2dNativeBackpropInput",hm="Diag",vs="Dilation2D";var Is="RealDiv",Ts="Einsum";var gm="EluGrad";var jr="Equal";var Ss="ExpandDims",Yr="Expm1";var $s="Fill",Es="FlipLeftRight",Zr="Floor",Qr="FloorDiv",Ns="FusedBatchNorm",ks="GatherV2",xm="GatherNd",Jr="Greater",to="GreaterEqual",ir="Identity",Rs="IFFT",As="Imag",Ds="IsFinite",Fs="IsInf",_s="IsNan",Ps="LeakyRelu",eo="Less",ro="LessEqual",bm="LinSpace";var Os="Log1p",Ls="LogicalAnd",Ms="LogicalNot",Bs="LogicalOr";var Cm="LRNGrad";var oo="Maximum",Gs="MaxPool",ym="MaxPoolGrad",wm="MaxPool3D",vm="MaxPool3DGrad",Im="MaxPoolWithArgmax",Us="Mean";var no="Minimum",Vs="MirrorPad";var Tm="Multinomial",so="Multiply";var io="NotEqual",Ws="NonMaxSuppressionV3",zs="NonMaxSuppressionV4",Ks="NonMaxSuppressionV5",Hs="OnesLike",qs="OneHot",Xs="Pack",js="PadV2";var Ys="Prelu",en="Prod",Sm="RaggedGather",$m="RaggedRange",Em="RaggedTensorToTensor",Zs="Range",rn="Real",Qs="Reciprocal",Js="Relu",ti="Reshape",ei="ResizeNearestNeighbor",Nm="ResizeNearestNeighborGrad",ri="ResizeBilinear",km="ResizeBilinearGrad",oi="Relu6",ni="Reverse",si="Round",ao="Rsqrt",Rm="ScatterNd",Am="TensorScatterUpdate",Dm="SearchSorted",ii="Select",ai="Selu",on="Slice";var li="Sinh",ci="Sign",lo="Sigmoid",ui="Softplus",co="Sqrt";var pi="SpaceToBatchND",mi="SplitV",fi="Softmax",Fm="SparseFillEmptyRows",_m="SparseReshape",Pm="SparseSegmentMean",Om="SparseSegmentSum",Lm="SparseToDense",uo="SquaredDifference",Mm="Square",di="StaticRegexReplace",hi="StridedSlice",Bm="StringNGrams",Gm="StringSplit",Um="StringToHashBucketFast";var gi="Tanh",po="Tile",xi="TopK",bi="Transform",mo="Transpose",Ci="Unique",yi="Unpack",wi="UnsortedSegmentSum";var vi="ZerosLike",Ii="Step",Vm="FromPixels",Ti="RotateWithOffset",Wm="_FusedMatMul",zm="FusedConv2D",Km="FusedDepthwiseConv2D";function Se(...e){E().getBool("IS_TEST")||E().getBool("PROD")||console.warn(...e)}function v0(...e){E().getBool("IS_TEST")||E().getBool("PROD")||console.log(...e)}var Si=Jo("kernelRegistry",()=>new Map),I0=Jo("gradRegistry",()=>new Map);function Sc(e,t){let r=Xm(e,t);return Si.get(r)}function $c(e){return I0.get(e)}function Ec(e){let t=Si.entries(),r=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,i]=n,[a]=s.split("_");a===e&&r.push(i)}return r}function qm(e){let{kernelName:t,backendName:r}=e,o=Xm(t,r);Si.has(o)&&Se(`The kernel '${t}' for backend '${r}' is already registered`),Si.set(o,e)}function Xm(e,t){return`${t}_${e}`}var b={};Ue(b,{arraysEqual:()=>Ur,arraysEqualWithNull:()=>s0,assert:()=>$,assertNonNegativeIntegerDimensions:()=>se,assertNonNull:()=>Zo,assertShapesMatch:()=>jn,bytesFromStringArray:()=>yc,bytesPerElement:()=>Wr,checkConversionForErrors:()=>bc,clamp:()=>Gr,computeStrides:()=>de,convertBackendValuesAndArrayBuffer:()=>f0,createScalarValue:()=>R0,createShuffledIndices:()=>l0,decodeString:()=>bo,distSquared:()=>o0,encodeString:()=>xo,fetch:()=>D0,fingerPrint64:()=>k0,flatten:()=>ze,getArrayFromDType:()=>Yn,getTypedArrayFromDType:()=>p0,hasEncodingLoss:()=>m0,hexToLong:()=>nn,indexToLoc:()=>g0,inferDtype:()=>Ve,inferFromImplicitShape:()=>u0,isBoolean:()=>Qp,isFunction:()=>Kr,isInt:()=>Te,isNumber:()=>Jp,isPromise:()=>nr,isScalarShape:()=>n0,isString:()=>zr,isTypedArray:()=>Tt,isValidDtype:()=>Cc,locToIndex:()=>h0,makeOnesTypedArray:()=>wc,makeZerosNestedTypedArray:()=>d0,makeZerosTypedArray:()=>qr,nearestDivisor:()=>Hr,nearestLargerEven:()=>t0,now:()=>pr,parseAxisParam:()=>Vr,randUniform:()=>r0,repeatedTry:()=>c0,rightPad:()=>or,shuffle:()=>Zp,shuffleCombo:()=>Jw,sizeFromShape:()=>lt,sizeToSquarishShape:()=>a0,squeezeShape:()=>xc,sum:()=>e0,swap:()=>Xn,tanh:()=>i0,toNestedArray:()=>rr,toTypedArray:()=>go});function $i(e){return e instanceof Float32Array||e instanceof Int32Array||e instanceof Uint8Array||e instanceof Uint8ClampedArray}var Ac=Qw(sf());var ur=Ac.default||Ac;function nn(e){return ur.fromString(e,!0,16)}var lf=nn("c3a5c85c97cb3127"),cr=nn("b492b66fbe98f273"),Et=nn("9ae16a3b2f90404f");function Rc(e){return e.xor(e.shru(47))}function cf(e,t,r){let o=e.slice(t,t+r);return ur.fromBytes(Array.from(o),!0,!0)}function rt(e,t){return cf(e,t,8)}function af(e,t){return cf(e,t,4)}function bt(e,t){return t===0?e:e.shru(t).or(e.shl(64-t))}function We(e,t,r=nn("9ddfea08eb382d69")){let o=e.xor(t).mul(r);o=o.xor(o.shru(47));let n=t.xor(o).mul(r);return n=n.xor(n.shru(47)),n=n.mul(r),n}function S0(e,t,r,o,n,s){n=n.add(e),s=bt(s.add(n).add(o),21);let i=n;return n=n.add(t),n=n.add(r),s=s.add(bt(n,44)),[n.add(o),s.add(i)]}function Ni(e,t,r,o){return S0(rt(e,t),rt(e,t+8),rt(e,t+16),rt(e,t+24),r,o)}function $0(e,t=e.length){if(t>=8){let r=Et.add(t*2),o=rt(e,0).add(Et),n=rt(e,t-8),s=bt(n,37).mul(r).add(o),i=bt(o,25).add(n).mul(r);return We(s,i,r)}if(t>=4){let r=Et.add(t*2),o=af(e,0);return We(o.shl(3).add(t),af(e,t-4),r)}if(t>0){let r=e[0],o=e[t>>1],n=e[t-1],s=r+(o<<8),i=t+(n<<2);return Rc(Et.mul(s).xor(lf.mul(i))).mul(Et)}return Et}function E0(e,t=e.length){let r=Et.add(t*2),o=rt(e,0).mul(cr),n=rt(e,8),s=rt(e,t-8).mul(r),i=rt(e,t-16).mul(Et);return We(bt(o.add(n),43).add(bt(s,30)).add(i),o.add(bt(n.add(Et),18)).add(s),r)}function N0(e,t=e.length){let r=Et.add(t*2),o=rt(e,0).mul(Et),n=rt(e,8),s=rt(e,t-8).mul(r),i=rt(e,t-16).mul(Et),a=bt(o.add(n),43).add(bt(s,30)).add(i),l=We(a,o.add(bt(n.add(Et),18)).add(s),r),c=rt(e,16).mul(r),u=rt(e,24),p=a.add(rt(e,t-32)).mul(r),m=l.add(rt(e,t-24)).mul(r);return We(bt(c.add(u),43).add(bt(p,30)).add(m),c.add(bt(u.add(o),18)).add(p),r)}function k0(e,t=e.length){let r=ur.fromNumber(81,!0);if(t<=32)return t<=16?$0(e,t):E0(e,t);if(t<=64)return N0(e,t);let o=r,n=r.mul(cr).add(113),s=Rc(n.mul(Et).add(113)).mul(Et),i=[ur.UZERO,ur.UZERO],a=[ur.UZERO,ur.UZERO];o=o.mul(Et).add(rt(e,0));let l=0,c=(t-1>>6)*64,u=c+(t-1&63)-63;do o=bt(o.add(n).add(i[0]).add(rt(e,l+8)),37).mul(cr),n=bt(n.add(i[1]).add(rt(e,l+48)),42).mul(cr),o=o.xor(a[1]),n=n.add(i[0]).add(rt(e,l+40)),s=bt(s.add(a[0]),33).mul(cr),i=Ni(e,l,i[1].mul(cr),o.add(a[0])),a=Ni(e,l+32,s.add(a[1]),n.add(rt(e,l+16))),[s,o]=[o,s],l+=64;while(l!==c);let p=cr.add(s.and(255).shl(1));return l=u,a[0]=a[0].add(t-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),o=bt(o.add(n).add(i[0]).add(rt(e,l+8)),37).mul(p),n=bt(n.add(i[1]).add(rt(e,l+48)),42).mul(p),o=o.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(rt(e,l+40))),s=bt(s.add(a[0]),33).mul(p),i=Ni(e,l,i[1].mul(p),o.add(a[0])),a=Ni(e,l+32,s.add(a[1]),n.add(rt(e,l+16))),[s,o]=[o,s],We(We(i[0],a[0],p).add(Rc(n).mul(lf)).add(s),We(i[1],a[1],p).add(o),p)}function R0(e,t){return t==="string"?xo(e):go([e],t)}function A0(e,t){return e instanceof Float32Array&&t==="float32"||e instanceof Int32Array&&t==="int32"||e instanceof Uint8Array&&t==="bool"}function go(e,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(e)&&(e=ze(e)),E().getBool("DEBUG")&&bc(e,t),A0(e,t))return e;if(t==null||t==="float32"||t==="complex64")return new Float32Array(e);if(t==="int32")return new Int32Array(e);if(t==="bool"){let r=new Uint8Array(e.length);for(let o=0;o<r.length;++o)Math.round(e[o])!==0&&(r[o]=1);return r}else throw new Error(`Unknown data type ${t}`)}function pr(){return E().platform.now()}function D0(e,t){return E().platform.fetch(e,t)}function xo(e,t="utf-8"){return t=t||"utf-8",E().platform.encode(e,t)}function bo(e,t="utf-8"){return t=t||"utf-8",E().platform.decode(e,t)}function Tt(e){return E().platform.isTypedArray!=null?E().platform.isTypedArray(e):$i(e)}function ze(e,t=[],r=!1){if(t==null&&(t=[]),typeof e=="boolean"||typeof e=="number"||typeof e=="string"||nr(e)||e==null||Tt(e)&&r)t.push(e);else if(Array.isArray(e)||Tt(e))for(let o=0;o<e.length;++o)ze(e[o],t,r);else{let o=-1;for(let n of Object.keys(e))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)ze(e[n],t,r)}return t}var ki=class{constructor(t,r){this.backendTimer=t,this.logger=r,r==null&&(this.logger=new Dc)}profileKernel(t,r,o){let n,s=()=>{n=o()},i,a=pr();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();i=Promise.resolve({kernelMs:pr()-a})}if(E().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(p=>{F0(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:r,timeMs:i.then(c=>c.kernelMs),extraInfo:i.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:r,outputs:o,timeMs:n,inputs:s,extraInfo:i}=t;o.forEach(a=>{Promise.all([a.data(),n,i]).then(l=>{this.logger.logKernelProfile(r,a,l[0],l[1],s,l[2])})})}};function F0(e,t,r){if(t!=="float32")return!1;for(let o=0;o<e.length;o++){let n=e[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${r}'`),!0}return!1}var Dc=class{logKernelProfile(t,r,o,n,s,i){let a=typeof n=="number"?or(`${n}ms`,9):n.error,l=or(t,25),c=r.rank,u=r.size,p=or(r.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||r.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${l}	%c${a}	%c${c}D ${p}	%c${u}	%c${m}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function uf(e,t,r){let o={},n={};for(let l=0;l<t.length;l++)o[t[l].id]=!0;for(let l=0;l<e.length;l++){let c=e[l],u=c.inputs;for(let p in u){let m=u[p],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){c.outputs.forEach(g=>o[g.id]=!0),f=!0,n[c.id]=!0;break}if(f)break}}let s={};s[r.id]=!0;let i={};for(let l=e.length-1;l>=0;l--){let c=e[l],u=c.inputs;for(let p=0;p<c.outputs.length;p++)if(s[c.outputs[p].id]){for(let m in u)s[u[m].id]=!0,i[c.id]=!0;break}}let a=[];for(let l=0;l<e.length;l++){let c=e[l];if(n[c.id]&&i[c.id]){let u={};for(let m in c.inputs){let f=c.inputs[m];o[f.id]&&(u[m]=f)}let p=Object.assign({},c);p.inputs=u,p.outputs=c.outputs,a.push(p)}}return a}function pf(e,t,r,o){for(let n=t.length-1;n>=0;n--){let s=t[n],i=[];if(s.outputs.forEach(l=>{let c=e[l.id];c!=null?i.push(c):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let l in s.inputs){if(!(l in a))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(a)}.`);let c=r(()=>a[l]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[l];if(!Ur(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(e[u.id]==null)e[u.id]=c;else{let p=e[u.id];e[u.id]=o(p,c),p.dispose()}}}}var mf=20,sn=3,Fc=7;function ff(e,t,r,o){let n=de(t),s=_0(e,t,r,n),i=t.length,a=Ri(e,t,r,n,s),l=["Tensor"];return o&&(l.push(`  dtype: ${r}`),l.push(`  rank: ${i}`),l.push(`  shape: [${t}]`),l.push("  values:")),l.push(a.map(c=>"    "+c).join(`
`)),l.join(`
`)}function _0(e,t,r,o){let n=lt(t),s=o[o.length-1],i=new Array(s).fill(0),a=t.length,l=r==="complex64"?ln(e):e;if(a>1)for(let c=0;c<n/s;c++){let u=c*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],an(l[u+p],0,r).length)}return i}function an(e,t,r){let o;return Array.isArray(e)?o=`${parseFloat(e[0].toFixed(Fc))} + ${parseFloat(e[1].toFixed(Fc))}j`:zr(e)?o=`'${e}'`:r==="bool"?o=df(e):o=parseFloat(e.toFixed(Fc)).toString(),or(o,t)}function df(e){return e===0?"false":"true"}function Ri(e,t,r,o,n,s=!0){let i=r==="complex64"?2:1,a=t[0],l=t.length;if(l===0){if(r==="complex64"){let g=ln(e);return[an(g[0],0,r)]}return r==="bool"?[df(e[0])]:[e[0].toString()]}if(l===1){if(a>mf){let h=sn*i,x=Array.from(e.slice(0,h)),C=Array.from(e.slice((a-sn)*i,a*i));return r==="complex64"&&(x=ln(x),C=ln(C)),["["+x.map((S,N)=>an(S,n[N],r)).join(", ")+", ..., "+C.map((S,N)=>an(S,n[a-sn+N],r)).join(", ")+"]"]}return["["+(r==="complex64"?ln(e):Array.from(e)).map((h,x)=>an(h,n[x],r)).join(", ")+"]"]}let c=t.slice(1),u=o.slice(1),p=o[0]*i,m=[];if(a>mf){for(let g=0;g<sn;g++){let h=g*p,x=h+p;m.push(...Ri(e.slice(h,x),c,r,u,n,!1))}m.push("...");for(let g=a-sn;g<a;g++){let h=g*p,x=h+p;m.push(...Ri(e.slice(h,x),c,r,u,n,g===a-1))}}else for(let g=0;g<a;g++){let h=g*p,x=h+p;m.push(...Ri(e.slice(h,x),c,r,u,n,g===a-1))}let f=l===2?",":"";m[0]="["+(a>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<l;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function ln(e){let t=[];for(let r=0;r<e.length;r+=2)t.push([e[r],e[r+1]]);return t}var he=class{constructor(t,r,o){if(this.dtype=r,this.shape=t.slice(),this.size=lt(t),o!=null){let n=o.length;$(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(r==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Yn(r,this.size),this.strides=de(t)}set(t,...r){r.length===0&&(r=[0]),$(r.length===this.rank,()=>`The number of provided coordinates (${r.length}) must match the rank (${this.rank})`);let o=this.locToIndex(r);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let r=0;for(let n of t){if(n<0||n>=this.shape[r]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}r++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let r=t[t.length-1];for(let o=0;o<t.length-1;++o)r+=this.strides[o]*t[o];return r}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let r=new Array(this.shape.length);for(let o=0;o<r.length-1;++o)r[o]=Math.floor(t/this.strides[o]),t-=r[o]*this.strides[o];return r[r.length-1]=t,r}get rank(){return this.shape.length}toTensor(){return ae().makeTensor(this.values,this.shape,this.dtype)}},ae=null,Co=null,P0=null;function hf(e){ae=e}function gf(e){Co=e}function xf(e){P0=e}var ft=class{constructor(t,r,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=r||"float32",this.size=lt(t),this.strides=de(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Co.buffer(this.shape,this.dtype,t)}bufferSync(){return Co.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return rr(this.shape,t,this.dtype==="complex64")}arraySync(){return rr(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=ae().read(this.dataId);if(this.dtype==="string"){let r=await t;try{return r.map(o=>bo(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),ae().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=ae().readSync(this.dataId);if(this.dtype==="string")try{return t.map(r=>bo(r))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await ae().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),ae().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Co.print(this,t)}clone(){return this.throwIfDisposed(),Co.clone(this)}toString(t=!1){let r=this.dataSync();return ff(r,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Co.cast(this,t)}variable(t=!0,r,o){return this.throwIfDisposed(),ae().makeVariable(this,t,r,o)}};Object.defineProperty(ft,Symbol.hasInstance,{value:e=>!!e&&e.data!=null&&e.dataSync!=null&&e.throwIfDisposed!=null});function I(){return Jo("Tensor",()=>ft)}I();var $e=class extends ft{constructor(t,r,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=r,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Ur(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);ae().disposeTensor(this),this.dataId=t.dataId,ae().incRef(this,null)}dispose(){ae().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty($e,Symbol.hasInstance,{value:e=>e instanceof ft&&e.assign!=null&&e.assign instanceof Function});var _c;(function(e){e.R0="R0",e.R1="R1",e.R2="R2",e.R3="R3",e.R4="R4",e.R5="R5",e.R6="R6"})(_c||(_c={}));var Pc;(function(e){e.float32="float32",e.int32="int32",e.bool="int32",e.complex64="complex64"})(Pc||(Pc={}));var Oc;(function(e){e.float32="float32",e.int32="int32",e.bool="bool",e.complex64="complex64"})(Oc||(Oc={}));var Lc;(function(e){e.float32="float32",e.int32="float32",e.bool="float32",e.complex64="complex64"})(Lc||(Lc={}));var Mc;(function(e){e.float32="complex64",e.int32="complex64",e.bool="complex64",e.complex64="complex64"})(Mc||(Mc={}));var O0={float32:Lc,int32:Pc,bool:Oc,complex64:Mc};function St(e,t){if(e==="string"||t==="string"){if(e==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${e} with ${t}`)}return O0[e][t]}function mr(e){return St(e,"int32")}function Ai(e){return e!=null&&typeof e=="object"&&"texture"in e&&e.texture instanceof WebGLTexture}function Di(e){return typeof GPUBuffer<"u"&&e!=null&&typeof e=="object"&&"buffer"in e&&e.buffer instanceof GPUBuffer}function z(e,t){if(e.dtype===t.dtype)return[e,t];let r=St(e.dtype,t.dtype);return[e.cast(r),t.cast(r)]}function Fi(e){let t=[];return bf(e,t,new Set),t}function bf(e,t,r){if(e==null)return;if(e instanceof ft){t.push(e);return}if(!L0(e))return;let o=e;for(let n in o){let s=o[n];r.has(s)||(r.add(s),bf(s,t,r))}}function L0(e){return Array.isArray(e)||typeof e=="object"}function Bc(e){return e.kernelName!=null}var _i=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},cn=class e{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new _i}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let r=0;r<t.length;r++){let o=t[r];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:r}=this.initializeBackendsAndReturnBest();if(r)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:r}=this.initializeBackend(t);if(r)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,r,o=1){return t in this.registryFactory?(Se(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:r,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:r,asyncInit:o}=this.initializeBackend(t);if(!(o?await r:r))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new ki(this.backendInstance),!0}setupRegisteredKernels(){Ec(this.backendName).forEach(r=>{r.setupFunc!=null&&r.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Ec(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let r=this.registryFactory[t];if(r==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=r.factory();if(o&&!(o instanceof er)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(i=>n<this.pendingBackendInitId?!1:(this.registry[t]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Se(`Initialization of backend ${t} failed`),Se(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Se(`Initialization of backend ${t} failed`),Se(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,r)=>this.registryFactory[r].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let r=0;r<t.length;r++){let o=t[r],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,r){let o=this.state.tensorInfo.get(r),n=o.backend,s=this.readSync(r),i=n.refCount(r);n.disposeData(r,!0),o.backend=t,t.move(r,s,o.shape,o.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,r){let o=null;if(r==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");r=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof r!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=r(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,r,o){t();try{let n=o();return r(),n}catch(n){throw r(),n}}nextTensorId(){return e.nextTensorId++}nextVariableId(){return e.nextVariableId++}clone(t){let r=w.runKernel(ir,{x:t}),o={x:t},n=i=>({x:()=>{let a="float32",l={x:i},c={dtype:a};return w.runKernel(sr,l,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[r],n,s,{}),r}runKernel(t,r,o){if(this.backendName==null&&this.backend,!(Sc(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:r,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,r,o){let n=this.backend.numDataIds(),s=0;o.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-r-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${t}'`)}runKernelFunc(t){let r,o=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let l,c=Bc(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Bc(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=Sc(d,this.backendName);$(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),a=()=>{let C=this.backend.numDataIds();l=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let S=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,C,S);let N=S.map(k=>k.rank!=null?k:this.makeTensorFromTensorInfo(k));if(n){let k=this.getTensorsForGradient(d,g,N);o=this.saveTensorsForBackwardMode(k)}return N}}else{let{forwardFunc:d}=t,g=h=>{n&&(o=h.map(x=>this.keep(this.clone(x))))};a=()=>{let h=this.backend.numDataIds();l=this.tidy(()=>d(this.backend,g));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,h,x),x}}let{inputs:u,attrs:p}=t,m=Bc(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?r=a():(f=this.profiler.profileKernel(c,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),r=f.outputs)}),n&&this.addTapeNode(c,u,r,m,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:r.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(l)?r:r[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,r,o){let n=$c(t);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?($(Array.isArray(r),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(r).map(c=>r[c])):a=s.map(c=>r[c]);let l=o.filter((c,u)=>i[u]);return a.concat(l)}return[]}makeTensor(t,r,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&zr(t[0])&&(s=t.map(l=>xo(l)));let i=n.write(s,r,o),a=new ft(r,o,i,this.nextTensorId());if(this.trackTensor(a,n),o==="string"){let l=this.state.tensorInfo.get(i),c=yc(s);this.state.numBytes+=c-l.bytes,l.bytes=c}return a}makeTensorFromDataId(t,r,o,n){o=o||"float32";let s={dataId:t,shape:r,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,r){let{dataId:o,shape:n,dtype:s}=t,i=new ft(n,s,o,this.nextTensorId());return this.trackTensor(i,r),i}makeVariable(t,r=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new $e(t,r,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,r){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Wr(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:r||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof $e||this.track(t)}incRef(t,r){this.trackTensor(t,r),this.backend.incRef(t.dataId)}removeDataId(t,r){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===r&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let r=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=r.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Wr(t.dtype);this.state.numBytes-=o}r.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,r.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let r=this.state.registeredVariables[t];this.disposeVariable(r)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let r=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-r,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,r,o,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:t,inputs:r,outputs:o,saved:s},l=$c(t);l!=null&&(n=l.gradFunc),n!=null&&(a.gradient=c=>(c=c.map((u,p)=>{if(u==null){let m=o[p],f=qr(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(c.length>1?c:c[0],s,i))),this.state.activeTape.push(a)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let r={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(r.name=t),this.state.scopeStack.push(r),this.state.activeScope=r}endScope(t){let r=Fi(t),o=new Set(r.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!o.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],r.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,r,o,n=!1){if($(r.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));$(s instanceof ft,()=>"The result y returned by f() must be a tensor.");let i=uf(this.state.activeTape,r,s);if(!n&&i.length===0&&r.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=o??M0(s.shape),pf(a,i,c=>this.tidy(c),B0);let l=r.map(c=>a[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(t){return $(Kr(t),()=>"The f passed in customGrad(f) must be a function."),(...r)=>{$(r.every(a=>a instanceof ft),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};r.forEach((a,l)=>{n[l]=a});let s=(a,l)=>(o=t(...r,l),$(o.value instanceof ft,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),$(Kr(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),i=(a,l)=>{let c=o.gradFunc(a,l),u=Array.isArray(c)?c:[c];$(u.length===r.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),$(u.every(m=>m instanceof ft),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,r){return this.state.tensorInfo.get(t).backend.readToGPU(t,r)}async time(t){let r=pr(),o=await this.backend.time(t);return o.wallMs=pr()-r,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new _i;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};cn.nextTensorId=0;cn.nextVariableId=0;function M0(e){let t=wc(lt(e),"float32");return w.makeTensor(t,e,"float32")}function Gc(){let e=Tc();if(e._tfengine==null){let t=new Qo(e);e._tfengine=new cn(t)}return rm(e._tfengine.ENV),hf(()=>e._tfengine),e._tfengine}var w=Gc();function B0(e,t){let r={a:e,b:t};return w.runKernel("Add",r)}var Ke={};Ue(Ke,{isBrowser:()=>Vc,isMobile:()=>V0,mockIsMobile:()=>U0});function G0(){return typeof navigator<"u"&&navigator!=null}var Uc;function U0(e){Uc=e}function V0(e){if(Uc!==void 0)return Uc;if(e||G0()){if(e||(e=navigator),e.product==="ReactNative")return!0;let t=e.userAgent||e.vendor||(typeof window<"u"?window.opera:"");if(!t){let r=e;return r.userAgentData&&r.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Vc(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Rt=E();Rt.registerFlag("DEBUG",()=>!1,e=>{e&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Rt.registerFlag("IS_BROWSER",()=>Vc());Rt.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Rt.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Rt.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Rt.registerFlag("PROD",()=>!1);Rt.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Rt.getBool("DEBUG"));Rt.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Rt.registerFlag("IS_TEST",()=>!1);Rt.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Rt.getBool("DEBUG"));Rt.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Rt.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Rt.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function fr(e,t){let r=e;if(Tt(e))return t==="string"?[]:[e.length];if(Ai(e)){let n=e.channels||"RGBA";return[e.height,e.width*n.length]}else if(Di(e))return[e.buffer.size/(t==null?4:Wr(t))];if(!Array.isArray(e))return[];let o=[];for(;Array.isArray(r)||Tt(r)&&t!=="string";)o.push(r.length),r=r[0];return Array.isArray(e)&&E().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&yf(e,o,[]),o}function yf(e,t,r){if(r=r||[],!Array.isArray(e)&&!Tt(e)){$(t.length===0,()=>`Element arr[${r.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}$(t.length>0,()=>`Element arr[${r.join("][")}] should be a primitive, but is an array of ${e.length} elements`),$(e.length===t[0],()=>`Element arr[${r.join("][")}] should have ${t[0]} elements, but has ${e.length} elements`);let o=t.slice(1);for(let n=0;n<e.length;++n)yf(e[n],o,r.concat(n))}function Cf(e,t,r,o){if(e!=="string_or_numeric"){if(e==null)throw new Error("Expected dtype cannot be null.");if(e!=="numeric"&&e!==t||e==="numeric"&&t==="string")throw new Error(`Argument '${r}' passed to '${o}' must be ${e} tensor, but got ${t} tensor`)}}function y(e,t,r,o="numeric"){if(e instanceof I())return Cf(o,e.dtype,t,r),e;let n=Ve(e);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),Cf(o,n,t,r),e==null||!Tt(e)&&!Array.isArray(e)&&typeof e!="number"&&typeof e!="boolean"&&typeof e!="string"){let l=e==null?"null":e.constructor.name;throw new Error(`Argument '${t}' passed to '${r}' must be a Tensor or TensorLike, but got '${l}'`)}let s=fr(e,n);!Tt(e)&&!Array.isArray(e)&&(e=[e]);let a=n!=="string"?go(e,n):ze(e,[],!0);return w.makeTensor(a,s,n)}function Pi(e,t,r,o="numeric"){if(!Array.isArray(e))throw new Error(`Argument ${t} passed to ${r} must be a \`Tensor[]\` or \`TensorLike[]\``);return e.map((s,i)=>y(s,`${t}[${i}]`,r,o))}var W0="__op";function v(e){let t=Object.keys(e);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let r=t[0],o=e[r];r.endsWith("_")&&(r=r.substring(0,r.length-1)),r=r+W0;let n=(...s)=>{w.startScope(r);try{let i=o(...s);return nr(i)&&console.error("Cannot return a Promise inside of tidy."),w.endScope(i),i}catch(i){throw w.endScope(null),i}};return Object.defineProperty(n,"name",{value:r,configurable:!0}),n}function z0(e,t){let r=y(e,"real","complex"),o=y(t,"imag","complex");jn(r.shape,o.shape,`real and imag shapes, ${r.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:r,imag:o};return w.runKernel(tn,n)}var Ee=v({complex_:z0});function He(e,t,r,o){if(o==null)o=Ve(e);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(Di(e)||Ai(e)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return w.backend.createTensorFromGPUData(e,t||r,o)}if(!Tt(e)&&!Array.isArray(e)&&typeof e!="number"&&typeof e!="boolean"&&typeof e!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){se(t);let n=lt(t),s=lt(r);$(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<r.length;++i){let a=r[i],l=i===r.length-1?a!==lt(t.slice(i)):!0;$(r[i]===t[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${r}) does not match the provided shape (${t}). `)}}return!Tt(e)&&!Array.isArray(e)&&(e=[e]),t=t||r,e=o!=="string"?go(e,o):ze(e,[],!0),w.makeTensor(e,t,o)}function un(e,t,r){let o=fr(e,r);return He(e,t,o,r)}var Vt=class e{static join(t){return new e(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>Tt(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let r=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=r+n.byteLength;this.shards.push({buffer:n,start:r,end:s}),r=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,r=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,r=isNaN(Number(r))?0:r,t=Math.max(0,t),r=Math.min(this.byteLength,r),r<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=r-t,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let l=o;l<this.shards.length;l++){let c=this.shards[l],p=t+a-c.start,m=a,d=Math.min(r,c.end)-c.start,g=new Uint8Array(c.buffer,p,d-p);if(i.set(g,m),a+=g.length,r<c.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function r(n){return t<n.start?-1:t>=n.end?1:0}if(r(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=K0(this.shards,r);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function K0(e,t){let r=0,o=e.length;for(;r<=o;){let n=Math.floor((o-r)/2)+r,s=t(e[n]);if(s===0)return n;s<0?o=n:r=n+1}return-1}function H0(e){E().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(e+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}xf(H0);function Ne(){return w}function j(e,t){return w.tidy(e,t)}function ht(e){Fi(e).forEach(r=>r.dispose())}function wf(e){return w.keep(e)}function vf(e){return w.setBackend(e)}function If(e,t,r=1){return w.registerBackend(e,t,r)}function Tf(){return w.backend}var Wc=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Sf(e){return Wc?Buffer.byteLength(e,"utf8"):new Blob([e]).size}function $f(e){if(Wc)return Buffer.from(e).toString("base64");let t=new Uint8Array(e),r="";for(let o=0,n=t.length;o<n;o++)r+=String.fromCharCode(t[o]);return btoa(r)}function Ef(e){if(Wc){let o=Buffer.from(e,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(e),r=new Uint8Array(t.length);for(let o=0;o<t.length;++o)r.set([t.charCodeAt(o)],o);return r.buffer}function Oi(e,t){let r={modelTopology:e.modelTopology,format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,weightsManifest:t};return e.signature!=null&&(r.signature=e.signature),e.userDefinedMetadata!=null&&(r.userDefinedMetadata=e.userDefinedMetadata),e.modelInitializer!=null&&(r.modelInitializer=e.modelInitializer),e.initializerSignature!=null&&(r.initializerSignature=e.initializerSignature),e.trainingConfig!=null&&(r.trainingConfig=e.trainingConfig),r}function Nf(e,t,r){let o={modelTopology:e.modelTopology,format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy};if(e.trainingConfig!=null&&(o.trainingConfig=e.trainingConfig),e.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!r)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=r}return e.signature!=null&&(o.signature=e.signature),e.userDefinedMetadata!=null&&(o.userDefinedMetadata=e.userDefinedMetadata),e.modelInitializer!=null&&(o.modelInitializer=e.modelInitializer),e.initializerSignature!=null&&(o.initializerSignature=e.initializerSignature),o}async function Li(e,t){let r,o;return e.weightsManifest!=null&&([r,o]=await t(e.weightsManifest)),Nf(e,r,o)}function ke(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:e.modelTopology==null?0:Sf(JSON.stringify(e.modelTopology)),weightSpecsBytes:e.weightSpecs==null?0:Sf(JSON.stringify(e.weightSpecs)),weightDataBytes:e.weightData==null?0:new Vt(e.weightData).byteLength}}function Mi(e){let t=[];for(let r of e)t.push(...r.weights);return t}var Wt=class e{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return e.instance==null&&(e.instance=new e),e.instance}static registerSaveRouter(t){e.getInstance().saveRouters.push(t)}static registerLoadRouter(t){e.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return e.getHandlers(t,"save")}static getLoadHandlers(t,r){return e.getHandlers(t,"load",r)}static getHandlers(t,r,o){let n=[];return(r==="load"?e.getInstance().loadRouters:e.getInstance().saveRouters).forEach(i=>{let a=i(t,o);a!==null&&n.push(a)}),n}};var zc="tensorflowjs",Kc=1,dr="models_store",qe="model_info_store";function kf(){if(!E().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let e=typeof window>"u"?self:window,t=e.indexedDB||e.mozIndexedDB||e.webkitIndexedDB||e.msIndexedDB||e.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function Hc(e){let t=e.result;t.createObjectStore(dr,{keyPath:"modelPath"}),t.createObjectStore(qe,{keyPath:"modelPath"})}var ge=class{constructor(t){if(this.indexedDB=kf(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,r){return new Promise((o,n)=>{let s=this.indexedDB.open(zc,Kc);s.onupgradeneeded=()=>Hc(s),s.onsuccess=()=>{let i=s.result;if(r==null){let a=i.transaction(dr,"readonly"),c=a.objectStore(dr).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(i.close(),n(c.error)),a.oncomplete=()=>i.close()}else{r.weightData=Vt.join(r.weightData);let a=ke(r),l=i.transaction(qe,"readwrite"),c=l.objectStore(qe),u;try{u=c.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(m){return n(m)}let p;u.onsuccess=()=>{p=i.transaction(dr,"readwrite");let m=p.objectStore(dr),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:r,modelArtifactsInfo:a})}catch(d){return n(d)}f.onsuccess=()=>o({modelArtifactsInfo:a}),f.onerror=d=>{c=l.objectStore(qe);let g=c.delete(this.modelPath);g.onsuccess=()=>(i.close(),n(f.error)),g.onerror=h=>(i.close(),n(f.error))}},u.onerror=m=>(i.close(),n(u.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};ge.URL_SCHEME="indexeddb://";var Rf=e=>E().getBool("IS_BROWSER")&&!Array.isArray(e)&&e.startsWith(ge.URL_SCHEME)?X0(e.slice(ge.URL_SCHEME.length)):null;Wt.registerSaveRouter(Rf);Wt.registerLoadRouter(Rf);function X0(e){return new ge(e)}function j0(e){return e.startsWith(ge.URL_SCHEME)?e.slice(ge.URL_SCHEME.length):e}var Bi=class{constructor(){this.indexedDB=kf()}async listModels(){return new Promise((t,r)=>{let o=this.indexedDB.open(zc,Kc);o.onupgradeneeded=()=>Hc(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(qe,"readonly"),a=s.objectStore(qe).getAll();a.onsuccess=()=>{let l={};for(let c of a.result)l[c.modelPath]=c.modelArtifactsInfo;t(l)},a.onerror=l=>(n.close(),r(a.error)),s.oncomplete=()=>n.close()},o.onerror=n=>r(o.error)})}async removeModel(t){return t=j0(t),new Promise((r,o)=>{let n=this.indexedDB.open(zc,Kc);n.onupgradeneeded=()=>Hc(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(qe,"readwrite"),a=i.objectStore(qe),l=a.get(t),c;l.onsuccess=()=>{if(l.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=a.delete(t),p=()=>{c=s.transaction(dr,"readwrite");let f=c.objectStore(dr).delete(t);f.onsuccess=()=>r(l.result.modelArtifactsInfo),f.onerror=d=>o(l.error)};u.onsuccess=p,u.onerror=m=>(p(),s.close(),o(l.error))}},l.onerror=u=>(s.close(),o(l.error)),i.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var Re="/",wo="tensorflowjs_models",Af="info",Y0="model_topology",Z0="weight_specs",Q0="weight_data",J0="model_metadata";function Df(e){return{info:[wo,e,Af].join(Re),topology:[wo,e,Y0].join(Re),weightSpecs:[wo,e,Z0].join(Re),weightData:[wo,e,Q0].join(Re),modelMetadata:[wo,e,J0].join(Re)}}function Ff(e){for(let t of Object.values(e))window.localStorage.removeItem(t)}function tv(e){let t=e.split(Re);if(t.length<3)throw new Error(`Invalid key format: ${e}`);return t.slice(1,t.length-1).join(Re)}function ev(e){return e.startsWith(xe.URL_SCHEME)?e.slice(xe.URL_SCHEME.length):e}var xe=class{constructor(t){if(!E().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=Df(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let r=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=ke(t),s=Vt.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,r),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,$f(s));let i={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw Ff(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let r={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);r.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);r.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);r.format=a.format,r.generatedBy=a.generatedBy,r.convertedBy=a.convertedBy,a.signature!=null&&(r.signature=a.signature),a.userDefinedMetadata!=null&&(r.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(r.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(r.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(r.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return r.weightData=Ef(i),r}};xe.URL_SCHEME="localstorage://";var _f=e=>E().getBool("IS_BROWSER")&&!Array.isArray(e)&&e.startsWith(xe.URL_SCHEME)?rv(e.slice(xe.URL_SCHEME.length)):null;Wt.registerSaveRouter(_f);Wt.registerLoadRouter(_f);function rv(e){return new xe(e)}var Gi=class{constructor(){$(E().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),$(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},r=wo+Re,o=Re+Af;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(r)&&s.endsWith(o)){let i=tv(s);t[i]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=ev(t);let r=Df(t);if(this.LS.getItem(r.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(r.info));return Ff(r),o}};var Pf="://",pn=class e{constructor(){this.managers={}}static getInstance(){return e.instance==null&&(e.instance=new e),e.instance}static registerManager(t,r){$(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(Pf)&&(t=t.slice(0,t.indexOf(Pf))),$(t.length>0,()=>"scheme must not be an empty string.");let o=e.getInstance();$(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=r}static getManager(t){let r=e.getInstance().managers[t];if(r==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return r}static getSchemes(){return Object.keys(e.getInstance().managers)}};var qc=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,r){return fetch(t,r)}now(){return performance.now()}encode(t,r){if(r!=="utf-8"&&r!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${r}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,r){return new TextDecoder(r).decode(t)}setTimeoutCustom(t,r){if(typeof window>"u"||!E().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,r);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},r),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return $i(t)}};if(E().get("IS_BROWSER")){E().setPlatform("browser",new qc);try{pn.registerManager(xe.URL_SCHEME,new Gi)}catch{}try{pn.registerManager(ge.URL_SCHEME,new Bi)}catch{}}var ov={importFetch:()=>Of()},Xc;var jc=class{constructor(){this.util=Lf(),this.textEncoder=new this.util.TextEncoder}fetch(t,r){return E().global.fetch!=null?E().global.fetch(t,r):(Xc==null&&(Xc=ov.importFetch()),Xc(t,r))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,r){if(r!=="utf-8"&&r!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${r}`);return this.textEncoder.encode(t)}decode(t,r){return t.length===0?"":new this.util.TextDecoder(r).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};E().get("IS_NODE")&&!E().get("IS_BROWSER")&&E().setPlatform("node",new jc);function Z(e,t="float32",r){return t=t||"float32",se(e),new he(e,t,r)}function nv(e,t){let r=y(e,"x","cast");if(!Cc(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&r.dtype!=="string"||t!=="string"&&r.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:r},n={dtype:t};return w.runKernel(sr,o,n)}var q=v({cast_:nv});function sv(e){let r={x:y(e,"x","clone","string_or_numeric")};return w.runKernel(ir,r)}var vo=v({clone_:sv});function Mf(e,t=!1){console.log(e.toString(t))}Gc();var iv={buffer:Z,cast:q,clone:vo,print:Mf};gf(iv);function av(e,t){let r=y(e,"a","add"),o=y(t,"b","add");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel("Add",n)}var W=v({add_:av});function lv(e,t){let r=y(e,"a","floorDiv"),o=y(t,"b","floorDiv");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel(Qr,n)}var Ui=v({floorDiv_:lv});function cv(e,t){let r=y(e,"a","div"),o=y(t,"b","div");if([r,o]=z(r,o),r.dtype==="int32"&&o.dtype==="int32")return Ui(r,o);let n={a:r,b:o},s={};return w.runKernel(Is,n,s)}var ct=v({div_:cv});function uv(e,t){let r=y(e,"a","mul"),o=y(t,"b","mul");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel(so,n)}var B=v({mul_:uv});function pv(e){let t=y(e,"x","abs");if(t.dtype==="complex64"){let r={x:t};return w.runKernel(ms,r)}else{let r={x:t};return w.runKernel("Abs",r)}}var zt=v({abs_:pv});function mv(e){let r={x:y(e,"x","acos")};return w.runKernel(Zn,r)}var Yc=v({acos_:mv});function fv(e){let r={x:y(e,"x","acosh")};return w.runKernel(Qn,r)}var Zc=v({acosh_:fv});function dv(e,t=null,r=!1){let n={x:y(e,"x","all","bool")},s={axis:t,keepDims:r};return w.runKernel("All",n,s)}var Gf=v({all_:dv});function hv(e,t=null,r=!1){let n={x:y(e,"x","any","bool")},s={axis:t,keepDims:r};return w.runKernel("Any",n,s)}var Vf=v({any_:hv});function gv(e,t=0){let o={x:y(e,"x","argMax")},n={axis:t};return w.runKernel(Jn,o,n)}var Wf=v({argMax_:gv});function xv(e,t=0){let o={x:y(e,"x","argMin")},n={axis:t};return w.runKernel(ts,o,n)}var zf=v({argMin_:xv});function bv(e){let r={x:y(e,"x","asin")};return w.runKernel(es,r)}var Qc=v({asin_:bv});function Cv(e){let r={x:y(e,"x","asinh")};return w.runKernel(rs,r)}var Jc=v({asinh_:Cv});function yv(e){let r={x:y(e,"x","atan")};return w.runKernel(os,r)}var tu=v({atan_:yv});function wv(e,t){let r=y(e,"a","atan2"),o=y(t,"b","atan2");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel(ss,n)}var Kf=v({atan2_:wv});function vv(e){let r={x:y(e,"x","atanh")};return w.runKernel(ns,r)}var eu=v({atanh_:vv});function Iv(e,t,r,o,n="NHWC",s){let i=e[3],a=[...t,i],l=qf(n);return su(e,a,r,s,o,null,null,l)}function nu(e,t,r,o,n,s,i="channelsLast"){let[a,l]=mn(t),c;if(i==="channelsLast")c=[a,l,e[3],e[3]];else if(i==="channelsFirst")c=[a,l,e[1],e[1]];else throw new Error(`Unknown dataFormat ${i}`);return su(e,c,r,o,n,s,!1,i)}function Tv(e,t,r,o,n,s,i="NDHWC"){let[a,l,c]=ru(t),u,p;if(i==="NDHWC")p="channelsLast",u=[a,l,c,e[4],e[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,l,c,e[1],e[1]];else throw new Error(`Unknown dataFormat ${i}`);return Hf(e,u,r,o,n,!1,p,s)}function su(e,t,r,o,n,s,i=!1,a="channelsLast"){let[l,c,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[l,c,u,p]=e;else if(a==="channelsFirst")[l,p,c,u]=e;else throw new Error(`Unknown dataFormat ${a}`);let[m,f,,d]=t,[g,h]=mn(r),[x,C]=mn(o),S=Io(m,x),N=Io(f,C),{padInfo:k,outHeight:A,outWidth:F}=Ev(n,c,u,g,h,S,N,s,a),_=i?d*p:d,G;return a==="channelsFirst"?G=[l,_,A,F]:a==="channelsLast"&&(G=[l,A,F,_]),{batchSize:l,dataFormat:a,inHeight:c,inWidth:u,inChannels:p,outHeight:A,outWidth:F,outChannels:_,padInfo:k,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:S,effectiveFilterWidth:N,dilationHeight:x,dilationWidth:C,inShape:e,outShape:G,filterShape:t}}function Hf(e,t,r,o,n,s=!1,i="channelsLast",a){let[l,c,u,p,m]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,c,u,p,m]=e;else if(i==="channelsFirst")[l,m,c,u,p]=e;else throw new Error(`Unknown dataFormat ${i}`);let[f,d,g,,h]=t,[x,C,S]=ru(r),[N,k,A]=ru(o),F=Io(f,N),_=Io(d,k),G=Io(g,A),{padInfo:U,outDepth:K,outHeight:X,outWidth:Mt}=Nv(n,c,u,p,x,C,S,F,_,G,a),wt=s?h*m:h,It;return i==="channelsFirst"?It=[l,wt,K,X,Mt]:i==="channelsLast"&&(It=[l,K,X,Mt,wt]),{batchSize:l,dataFormat:i,inDepth:c,inHeight:u,inWidth:p,inChannels:m,outDepth:K,outHeight:X,outWidth:Mt,outChannels:wt,padInfo:U,strideDepth:x,strideHeight:C,strideWidth:S,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:F,effectiveFilterHeight:_,effectiveFilterWidth:G,dilationDepth:N,dilationHeight:k,dilationWidth:A,inShape:e,outShape:It,filterShape:t}}function Sv(e,t,r,o,n){o==null&&(o=iu(e,t,r));let s=e[0],i=e[1],a=fn((s-t+2*o)/r+1,n),l=fn((i-t+2*o)/r+1,n);return[a,l]}function $v(e,t,r,o,n,s){n==null&&(n=iu(e,t[0],o[0]));let i=[0,0,0,r];for(let a=0;a<3;a++)e[a]+2*n>=t[a]&&(i[a]=fn((e[a]-t[a]+2*n)/o[a]+1,s));return i}function iu(e,t,r,o=1){let n=Io(t,o);return Math.floor((e[0]*(r-1)-r+n)/2)}function mn(e){return typeof e=="number"?[e,e,e]:e.length===2?[e[0],e[1],1]:e}function ru(e){return typeof e=="number"?[e,e,e]:e}function Io(e,t){return t<=1?e:e+(e-1)*(t-1)}function Ev(e,t,r,o,n,s,i,a,l){let c,u,p;if(typeof e=="number"){c={top:e,bottom:e,left:e,right:e,type:e===0?"VALID":"NUMBER"};let f=Sv([t,r],s,o,e,a);u=f[0],p=f[1]}else if(e==="same"){u=Math.ceil(t/o),p=Math.ceil(r/n);let m=Math.max(0,(u-1)*o+s-t),f=Math.max(0,(p-1)*n+i-r),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;c={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(e==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((r-i+1)/n);else if(typeof e=="object"){let m=l==="channelsLast"?e[1][0]:e[2][0],f=l==="channelsLast"?e[1][1]:e[2][1],d=l==="channelsLast"?e[2][0]:e[3][0],g=l==="channelsLast"?e[2][1]:e[3][1];c={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},u=fn((t-s+m+f)/o+1,a),p=fn((r-i+d+g)/n+1,a)}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:c,outHeight:u,outWidth:p}}function Nv(e,t,r,o,n,s,i,a,l,c,u){let p,m,f,d;if(e==="valid"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e,type:e===0?"VALID":"NUMBER"};let h=$v([t,r,o,1],[a,l,c],1,[n,s,i],e,u);m=h[0],f=h[1],d=h[2]}else if(e==="same"){m=Math.ceil(t/n),f=Math.ceil(r/s),d=Math.ceil(o/i);let g=(m-1)*n+a-t,h=(f-1)*s+l-r,x=(d-1)*i+c-o,C=Math.floor(g/2),S=g-C,N=Math.floor(h/2),k=h-N,A=Math.floor(x/2),F=x-A;p={top:N,bottom:k,left:A,right:F,front:C,back:S,type:"SAME"}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function fn(e,t){if(!t)return Math.trunc(e);switch(t){case"round":return Math.round(e);case"ceil":return Math.ceil(e);case"floor":return Math.floor(e);default:throw new Error(`Unknown roundingMode ${t}`)}}function ou(e){let[t,r,o]=mn(e);return t===1&&r===1&&o===1}function le(e,t){return ou(e)||ou(t)}function hr(e){return mn(e).every(t=>t>0)}function qf(e){if(e==="NHWC")return"channelsLast";if(e==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${e}`)}function jt(e,t,r){if(r!=null){if(typeof t=="string")throw Error(`Error in ${e}: pad must be an integer when using dimRoundingMode ${r} but got pad ${t}.`);if(typeof t=="number")$(Te(t),()=>`Error in ${e}: pad must be an integer when using dimRoundingMode ${r} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{$(Te(n),()=>`Error in ${e}: pad must be an integer when using dimRoundingMode ${r} but got pad ${n}.`)})});else throw Error(`Error in ${e}: Unknown padding parameter: ${t}`)}}function kv(e,t){let o={x:y(e,"x","reshape","string_or_numeric")},n={shape:t};return w.runKernel(ti,o,n)}var D=v({reshape_:kv});function Rv(e,t,r,o,n){let s=y(e,"x","avgPool","float32"),i=1;$(le(r,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${r} and dilations '${i}'`);let a=s,l=!1;s.rank===3&&(l=!0,a=D(s,[1,s.shape[0],s.shape[1],s.shape[2]])),$(a.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${a.rank}.`),jt("avgPool",o,n);let c={x:a},u={filterSize:t,strides:r,pad:o,dimRoundingMode:n},p=w.runKernel(is,c,u);return p=q(p,s.dtype),l?D(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Wi=v({avgPool_:Rv});function Av(e,t=0){$(e.length>=1,()=>"Pass at least one tensor to concat");let r=Pi(e,"tensors","concat","string_or_numeric");if(r[0].dtype==="complex64"&&r.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),r.length===1)return vo(r[0]);let o=r,n={axis:t};return w.runKernel(fs,o,n)}var xr=v({concat_:Av});function Dv(e,t,r=!1,o=!1){let n=y(e,"a","matMul"),s=y(t,"b","matMul");[n,s]=z(n,s);let i={a:n,b:s},a={transposeA:r,transposeB:o};return w.runKernel(as,i,a)}var br=v({matMul_:Dv});function Fv(e){let r={x:y(e,"x","sigmoid","float32")};return w.runKernel(lo,r)}var Cr=v({sigmoid_:Fv});function _v(e,t,r){let o=y(e,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:r};return w.runKernel(on,n,s)}var ce=v({slice_:_v});function Pv(e){let r={x:y(e,"x","tanh","float32")};return w.runKernel(gi,r)}var au=v({tanh_:Pv});function Ov(e,t,r){let o=y(e,"x","batchToSpaceND"),n=t.reduce((a,l)=>a*l);$(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),$(r.length===t.length,()=>`crops.length is ${r.length} but should be equal to blockShape.length  ${t.length}`),$(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},i={blockShape:t,crops:r};return w.runKernel(ls,s,i)}var zi=v({batchToSpaceND_:Ov});function Xf(e){let t;return e.rank===0||e.rank===1?t=D(e,[1,1,1,e.size]):e.rank===2?t=D(e,[1,1,e.shape[0],e.shape[1]]):e.rank===3?t=D(e,[1,e.shape[0],e.shape[1],e.shape[2]]):t=e,t}function Lv(e,t,r,o,n,s){s==null&&(s=.001);let i=y(e,"x","batchNorm"),a=y(t,"mean","batchNorm"),l=y(r,"variance","batchNorm"),c;n!=null&&(c=y(n,"scale","batchNorm"));let u;o!=null&&(u=y(o,"offset","batchNorm")),$(a.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),$(u==null||a.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),$(c==null||a.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:Xf(i),scale:c,offset:u,mean:a,variance:l},f={varianceEpsilon:s},d=w.runKernel(Ns,m,f);return D(d,i.shape)}var jf=v({batchNorm_:Lv});function Mv(e,t,r){let o=y(e,"x","bincount"),n=y(t,"weights","bincount");$(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),$(r>=0,()=>`size must be non-negative, but got ${r}.`),$(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},i={size:r};return w.runKernel(cs,s,i)}var Yf=v({bincount_:Mv});function Bv(e,t){let r=y(e,"broadcastTo","x"),o=r.shape;if(se(t),t.length<r.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${r.rank}.`);if(t.length>r.rank){let c=r.shape.slice();for(;c.length<t.length;)c.unshift(1);r=D(r,c)}let n=r.shape,s=Array.from(t);for(let c=t.length-1;c>=0;c--)if(n[c]===t[c])s[c]=1;else if(r.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return vo(r);let a={x:r},l={reps:s};return w.runKernel(po,a,l)}var Ae=v({broadcastTo_:Bv});function Gv(e){let r={x:y(e,"x","ceil","float32")};return w.runKernel(Xr,r)}var lu=v({ceil_:Gv});function To(e,t,r){se(e),r=r||Ve(t);let o={shape:e,value:t,dtype:r};return w.runKernel($s,{},o)}function Uv(e,t,r){let o=y(e,"x","clipByValue");if($(t<=r,()=>`Error in clip: min (${t}) must be less than or equal to max (${r}).`),t===r)return To(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:r};return w.runKernel(ps,n,s)}var dn=v({clipByValue_:Uv});function Vv(e,t,r,o,n="NHWC",s=[1,1],i){let a=y(e,"x","conv2d","float32"),l=y(t,"filter","conv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),$(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),$(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),jt("conv2d",o,i);let p=n==="NHWC"?c.shape[3]:c.shape[1];$(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),$(le(r,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${r} and dilations '${s}'`),$(hr(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),$(hr(r),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:c,filter:l},f={strides:r,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=w.runKernel(ds,m,f);return u?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var De=v({conv2d_:Vv});function Wv(e,t,r,o,n="NWC",s=1,i){let a=y(e,"x","conv1d"),l=y(t,"filter","conv1d"),c=a,u=!1;a.rank===2&&(u=!0,c=D(a,[1,a.shape[0],a.shape[1]])),$(c.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),$(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),jt("conv1d",o,i),$(c.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${l.shape[1]}.`),$(le(r,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${r} and dilation '${s}'`),$(hr(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),$(hr(r),()=>"Error in conv1D: Stride should be larger than 0."),$(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=D(l,[1,l.shape[0],l.shape[1],l.shape[2]]),m=D(c,[c.shape[0],1,c.shape[1],c.shape[2]]),h=De(m,p,[1,r],o,"NHWC",[1,s],i);return u?D(h,[h.shape[2],h.shape[3]]):D(h,[h.shape[0],h.shape[2],h.shape[3]])}var Zf=v({conv1d_:Wv});function zv(e,t,r,o,n,s="NHWC",i){$(e.length===t.rank,()=>`Length of inShape (${e.length}) and rank of dy (${t.rank}) must match`);let a=e,l=t,c=!1;t.rank===3&&(c=!0,l=D(t,[1,t.shape[0],t.shape[1],t.shape[2]]),a=[1,e[0],e[1],e[2]]),$(a.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${a.length}.`),$(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),$(r.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${r.rank}`);let u=s==="NHWC"?a[3]:a[1],p=s==="NHWC"?l.shape[3]:l.shape[1];$(u===r.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${r.shape[2]}.`),$(p===r.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${r.shape[3]}.`),jt("conv2dDerInput",n,i);let m={dy:l,filter:r},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,inputShape:a},d=w.runKernel(hs,m,f);return c?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Qf=v({conv2DBackpropInput_:zv});function Kv(e,t,r,o,n,s){let i=y(e,"x","conv2dTranspose"),a=y(t,"filter","conv2dTranspose");return Qf(r,i,a,o,n,"NHWC",s)}var Jf=v({conv2dTranspose_:Kv});function Hv(e){let r={x:y(e,"x","cos","float32")};return w.runKernel("Cos",r)}var cu=v({cos_:Hv});function qv(e){let r={x:y(e,"x","cosh","float32")};return w.runKernel(gs,r)}var uu=v({cosh_:qv});function Xv(e,t=0,r=!1,o=!1){let s={x:y(e,"x","cumprod")},i={axis:t,exclusive:r,reverse:o};return w.runKernel(xs,s,i)}var ed=v({cumprod_:Xv});function jv(e,t=0,r=!1,o=!1){let s={x:y(e,"x","cumsum")},i={axis:t,exclusive:r,reverse:o};return w.runKernel(bs,s,i)}var rd=v({cumsum_:jv});function Yv(e,t,r="NHWC"){let o=y(e,"x","depthToSpace","float32"),n=r==="NHWC"?o.shape[1]:o.shape[2],s=r==="NHWC"?o.shape[2]:o.shape[3],i=r==="NHWC"?o.shape[3]:o.shape[1];$(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),$(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),$(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),$(i%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${i} for depthToSpace with input shape ${o.shape}`);let a={x:o},l={blockSize:t,dataFormat:r};return w.runKernel(ys,a,l)}var hn=v({depthToSpace_:Yv});function Zv(e,t,r,o,n="NHWC",s=[1,1],i){let a=y(e,"x","depthwiseConv2d","float32"),l=y(t,"filter","depthwiseConv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),$(c.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),$(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=n==="NHWC"?c.shape[3]:c.shape[1];$(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),jt("depthwiseConv2d",o,i);let m={x:c,filter:l},f={strides:r,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=w.runKernel(ws,m,f);return u?D(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ki=v({depthwiseConv2d_:Zv});function Qv(e,t,r,o,n=[1,1],s="NHWC"){let i=y(e,"x","dilation2d"),a=y(t,"filter","dilation2d");$(i.rank===3||i.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${i.rank}.`),$(a.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${a.rank}.`),$(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let l=i,c=!1;i.rank===3&&(l=D(i,[1,i.shape[0],i.shape[1],i.shape[2]]),c=!0),$(l.shape[3]===a.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${l.shape[3]} vs ${a.shape[2]}`);let u={x:l,filter:a},p={strides:r,pad:o,dilations:n},m=w.runKernel(vs,u,p);return c?D(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var od=v({dilation2d_:Qv});var gn={};Ue(gn,{assertAndGetBroadcastShape:()=>J,getBroadcastDims:()=>nd,getReductionAxes:()=>Hi});function nd(e,t){let r=e.length,o=[];for(let n=0;n<r;n++){let s=r-1-n,i=e[s]||1;(t[t.length-1-n]||1)>1&&i===1&&o.unshift(s)}return o}function Hi(e,t){let r=[];for(let o=0;o<t.length;o++){let n=e[e.length-o-1],s=t.length-o-1,i=t[s];(n==null||n===1&&i>1)&&r.unshift(s)}return r}function J(e,t){let r=Math.max(e.length,t.length),o=new Array(r);for(let n=0;n<r;n++){let s=e[e.length-n-1];s==null&&(s=1);let i=t[t.length-n-1];if(i==null&&(i=1),s===1)o[r-n-1]=i;else if(i===1)o[r-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${e} and ${t}.`;throw Error(a)}else o[r-n-1]=s}return o}function Jv(e,t){let r=y(e,"a","equal","string_or_numeric"),o=y(t,"b","equal","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(jr,n)}var qi=v({equal_:Jv});function tI(e,t,r){let o=y(t,"a","where"),n=y(r,"b","where"),s=y(e,"condition","where","bool"),i=J(J(s.shape,o.shape),n.shape),a=Ae(s,i),l=Ae(o,i),c=Ae(n,i),u={condition:a,t:l,e:c};return w.runKernel(ii,u)}var yr=v({where_:tI});function eI(e){let r={x:y(e,"x","zerosLike")};return w.runKernel(vi,r)}var pt=v({zerosLike_:eI});function rI(e,t){let r=y(e,"a","div"),o=y(t,"b","div");[r,o]=z(r,o);let n=ct(r,o),s=pt(n),i=qi(o,s);return yr(i,s,n)}var sd=v({divNoNan_:rI});function oI(e,t){let r=y(e,"t1","dot"),o=y(t,"t2","dot");$((r.rank===1||r.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${r.rank} and ${o.rank}.`);let n=r.rank===1?r.size:r.shape[1],s=o.rank===1?o.size:o.shape[0];if($(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),r.rank===1&&o.rank===1){let i=D(r,[1,-1]),a=D(o,[-1,1]),l=br(i,a);return D(l,[])}else if(r.rank===1&&o.rank===2){let i=D(r,[1,-1]),a=D(o,[o.shape[0],o.shape[1]]),l=br(i,a);return D(l,[l.size])}else if(r.rank===2&&o.rank===1){let i=D(o,[-1,1]),a=br(r,i);return D(a,[a.size])}else{let i=D(o,[o.shape[0],o.shape[1]]);return br(r,i)}}var id=v({dot_:oI});function nI(e,...t){let r=t.map((n,s)=>y(n,`tensors${s}`,"einsum")),o={equation:e};return w.runKernel(Ts,r,o)}var So=v({einsum_:nI});function sI(e){let r={x:y(e,"x","elu","float32")};return w.runKernel("Elu",r)}var Xi=v({elu_:sI});function iI(e){let t=y(e,"x","erf");$(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=q(t,"float32"));let r={x:t};return w.runKernel("Erf",r)}var pu=v({erf_:iI});function mu(e,t){for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0}function cd(e,t,r){let o=e.length+t.length,n=[],s=0,i=0;for(let a=0;a<o;a++)r.indexOf(a)===-1?n.push(e[s++]):n.push(t[i++]);return n}function aI(e,t){let r=[],o=e.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&r.push(e[s]);let n=t.map(s=>e[s]);return[r,n]}function xn(e,t){let r=t.map(o=>1);return cd(e,r,t)}function lI(e,t,r){$(mu(t,r),()=>`${e} supports only inner-most axes for now. Got axes ${t} and rank-${r} input.`)}function cI(e,t){if(mu(e,t))return null;let r=[];for(let o=0;o<t;++o)e.indexOf(o)===-1&&r.push(o);return e.forEach(o=>r.push(o)),r}function uI(e){return e.map((t,r)=>[r,t]).sort((t,r)=>t[1]-r[1]).map(t=>t[0])}function pI(e,t){let r=[];for(let o=t-e;o<t;++o)r.push(o);return r}function fI(e,t=null,r=!1){let n={x:y(e,"x","max")},s={reductionIndices:t,keepDims:r};return w.runKernel("Max",n,s)}var be=v({max_:fI});function dI(e,t=null,r=!1){let n={x:y(e,"x","min")},s={axis:t,keepDims:r};return w.runKernel("Min",n,s)}var bn=v({min_:dI});function hI(e,t){let r=y(e,"base","pow"),o=y(t,"exp","pow");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel("Pow",n)}var wr=v({pow_:hI});function dt(e,t){if((Tt(e)&&t!=="string"||Array.isArray(e))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Tt(e)&&!(e instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return He(e,[],[],t)}function gI(e){let r={x:y(e,"x","sqrt","float32")};return w.runKernel(co,r)}var Nt=v({sqrt_:gI});function xI(e){let t=y(e,"x","square"),r={};return w.runKernel("Square",{x:t},r)}var kt=v({square_:xI});function bI(e,t=null,r=!1){let o=y(e,"x","sum");o.dtype==="bool"&&(o=q(o,"int32"));let n={x:o},s={axis:t,keepDims:r};return w.runKernel("Sum",n,s)}var ut=v({sum_:bI});function CI(e,t="euclidean",r=null,o=!1){e=y(e,"x","norm");let n=dd(e,t,r),s=n.shape;if(o){let i=Vr(r,e.shape);s=xn(n.shape,i)}return D(n,s)}function dd(e,t,r=null){if(e.rank===0)return zt(e);if(e.rank!==1&&r===null)return dd(D(e,[-1]),t,r);if(e.rank===1||typeof r=="number"||Array.isArray(r)&&r.length===1){if(t===1)return ut(zt(e),r);if(t===1/0)return be(zt(e),r);if(t===-1/0)return bn(zt(e),r);if(t==="euclidean"||t===2)return Nt(ut(wr(zt(e),dt(2,"int32")),r));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(r)&&r.length===2){if(t===1)return be(ut(zt(e),r[0]),r[1]-1);if(t===1/0)return be(ut(zt(e),r[1]),r[0]);if(t===-1/0)return bn(ut(zt(e),r[1]),r[0]);if(t==="fro"||t==="euclidean")return Nt(ut(kt(e),r));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${r}`)}var ji=v({norm_:CI});function yI(e,t=null,r=!1){return ji(e,"euclidean",t,r)}var hd=v({euclideanNorm_:yI});function wI(e){let r={x:y(e,"x","exp")};return w.runKernel("Exp",r)}var Xe=v({exp_:wI});function vI(e,t=0){let r=y(e,"x","expandDims","string_or_numeric");$(t<=r.rank,()=>"Axis must be <= rank of the tensor");let o={input:r},n={dim:t};return w.runKernel(Ss,o,n)}var Zi=v({expandDims_:vI});function II(e){let r={x:y(e,"x","expm1")};return w.runKernel(Yr,r)}var fu=v({expm1_:II});function TI(e,t){let r=y(e,"x","tile","string_or_numeric");$(r.rank===t.length,()=>`Error in transpose: rank of input ${r.rank} must match length of reps ${t}.`);let o={x:r},n={reps:t};return w.runKernel(po,o,n)}var Qi=v({tile_:TI});function SI(e){let r={x:y(e,"x","floor","float32")};return w.runKernel(Zr,r)}var du=v({floor_:SI});function $I(e,t,r=0,o=0){let n=y(e,"x","gather"),s=y(t,"indices","gather","int32"),i={x:n,indices:s},a={axis:r,batchDims:o};return w.runKernel(ks,i,a)}var gd=v({gather_:$I});function EI(e,t){let r=y(e,"a","greater","string_or_numeric"),o=y(t,"b","greater","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(Jr,n)}var Cn=v({greater_:EI});function NI(e,t){let r=y(e,"a","greaterEqual","string_or_numeric"),o=y(t,"b","greaterEqual","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(to,n)}var xd=v({greaterEqual_:NI});function kI(e){let r={input:y(e,"input","imag")};return w.runKernel(As,r)}var $o=v({imag_:kI});function RI(e){let r={x:y(e,"x","isFinite")};return w.runKernel(Ds,r)}var hu=v({isFinite_:RI});function AI(e){let r={x:y(e,"x","isInf")};return w.runKernel(Fs,r)}var gu=v({isInf_:AI});function DI(e){let r={x:y(e,"x","isNaN")};return w.runKernel(_s,r)}var xu=v({isNaN_:DI});function FI(e,t=.2){let o={x:y(e,"x","leakyRelu")},n={alpha:t};return w.runKernel(Ps,o,n)}var Ji=v({leakyRelu_:FI});function _I(e,t){let r=y(e,"a","less","string_or_numeric"),o=y(t,"b","less","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(eo,n)}var bd=v({less_:_I});function PI(e,t){let r=y(e,"a","lessEqual","string_or_numeric"),o=y(t,"b","lessEqual","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(ro,n)}var ta=v({lessEqual_:PI});function OI(e,t=5,r=1,o=1,n=.5){let s=y(e,"x","localResponseNormalization");$(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),$(Te(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let i=s,a=!1;s.rank===3&&(a=!0,i=D(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let l={x:i},c={depthRadius:t,bias:r,alpha:o,beta:n},u=w.runKernel("LRN",l,c);return a?D(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var yd=v({localResponseNormalization_:OI});function LI(e){let r={x:y(e,"x","log","float32")};return w.runKernel("Log",r)}var vr=v({log_:LI});function MI(e){let r={x:y(e,"x","log1p")};return w.runKernel(Os,r)}var bu=v({log1p_:MI});function wd(e,t){$(Kr(e),()=>"The f passed in variableGrads(f) must be a function"),$(t==null||Array.isArray(t)&&t.every(c=>c instanceof $e),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let r=t!=null;if(!r){t=[];for(let c in w.registeredVariables)t.push(w.registeredVariables[c])}let o=r?t.filter(c=>!c.trainable):null,n=t.length;t=t.filter(c=>c.trainable),$(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=w.gradients(e,t,null,s);$(a.some(c=>c!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),$(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return t.forEach((c,u)=>{a[u]!=null&&(l[c.name]=a[u])}),o?.forEach(c=>l[c.name]=null),{value:i,grads:l}}function ra(e){return w.customGrad(e)}function BI(e){let r={x:y(e,"x","neg")};return w.runKernel("Neg",r)}var Fe=v({neg_:BI});function GI(e){let r={x:y(e,"x","softplus")};return w.runKernel(ui,r)}var yn=v({softplus_:GI});function UI(e){let t=y(e,"x","logSigmoid");return ra(o=>({value:Fe(yn(Fe(o))),gradFunc:i=>B(i,Cr(Fe(o)))}))(t)}var yu=v({logSigmoid_:UI});function VI(e,t){let r=y(e,"a","sub"),o=y(t,"b","sub");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel("Sub",n)}var gt=v({sub_:VI});function WI(e,t=-1){let r=y(e,"logits","logSoftmax");if(t===-1&&(t=r.rank-1),t!==r.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${r.rank} and axis was ${t}`);return ra((n,s)=>{let a=be(n,t,!0),l=gt(n,a),c=gt(q(l,"float32"),vr(ut(Xe(l),t,!0)));return s([c]),{value:c,gradFunc:(p,m)=>{let[f]=m,d=!0,g=Xe(f);return gt(p,B(ut(p,t,d),g))}}})(r)}var wu=v({logSoftmax_:WI});function zI(e,t=null,r=!1){let o=y(e,"x","logSumExp"),n=Vr(t,o.shape),s=be(o,n,!0),i=gt(o,s),a=Xe(i),l=ut(a,n),c=vr(l),u=W(D(s,c.shape),c);if(r){let p=xn(u.shape,n);return D(u,p)}return u}var vd=v({logSumExp_:zI});function KI(e,t){let r=y(e,"a","logicalAnd","bool"),o=y(t,"b","logicalAnd","bool");J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(Ls,n)}var wn=v({logicalAnd_:KI});function HI(e){let r={x:y(e,"x","logicalNot","bool")};return w.runKernel(Ms,r)}var na=v({logicalNot_:HI});function qI(e,t){let r=y(e,"a","logicalOr","bool"),o=y(t,"b","logicalOr","bool");J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(Bs,n)}var sa=v({logicalOr_:qI});function XI(e,t){let r=y(e,"a","logicalXor","bool"),o=y(t,"b","logicalXor","bool");return J(r.shape,o.shape),wn(sa(e,t),na(wn(e,t)))}var Id=v({logicalXor_:XI});function jI(e,t,r,o,n){let s=y(e,"x","maxPool"),i=1,a=s,l=!1;s.rank===3&&(l=!0,a=D(s,[1,s.shape[0],s.shape[1],s.shape[2]])),$(a.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.rank}.`),$(le(r,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${r} and dilations '${i}'`),jt("maxPool",o,n);let c={x:a},u={filterSize:t,strides:r,pad:o,dimRoundingMode:n},p=w.runKernel(Gs,c,u);return l?D(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ia=v({maxPool_:jI});function YI(e,t){let r=y(e,"a","maximum"),o=y(t,"b","maximum");[r,o]=z(r,o),r.dtype==="bool"&&(r=q(r,"int32"),o=q(o,"int32")),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(oo,n)}var aa=v({maximum_:YI});function ZI(e,t=null,r=!1){let n={x:y(e,"x","mean")},s={axis:t,keepDims:r};return w.runKernel(Us,n,s)}var Td=v({mean_:ZI});function _e(e,t="float32"){if(se(e),t==="complex64"){let o=_e(e,"float32"),n=_e(e,"float32");return Ee(o,n)}let r=qr(lt(e),t);return w.makeTensor(r,e,t)}function QI(e,t){let r=y(e,"a","minimum"),o=y(t,"b","minimum");[r,o]=z(r,o),r.dtype==="bool"&&(r=q(r,"int32"),o=q(o,"int32")),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(no,n)}var Sd=v({minimum_:QI});function JI(e,t,r){$(r==="reflect"||r==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${r}.`);let o=y(e,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");$(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=r==="reflect"?1:0;for(let a=0;a<o.rank;a++)$(t[a].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),$(t[a][0]>=0&&t[a][0]<=o.shape[a]-n&&t[a][1]>=0&&t[a][1]<=o.shape[a]-n,()=>`Padding in dimension ${a} cannot be greater than or equal to ${o.shape[a]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:r},i={x:o};return w.runKernel(Vs,i,s)}var $d=v({mirrorPad_:JI});function tT(e,t){let r=y(e,"a","mod"),o=y(t,"b","mod");[r,o]=z(r,o);let n={a:r,b:o};return w.runKernel("Mod",n)}var Nd=v({mod_:tT});function eT(e,t){let r=y(e,"a","notEqual","string_or_numeric"),o=y(t,"b","notEqual","string_or_numeric");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o};return w.runKernel(io,n)}var kd=v({notEqual_:eT});function rT(e,t,r=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let i={indices:y(e,"indices","oneHot","int32")},a={dtype:n,depth:t,onValue:r,offValue:o};return w.runKernel(qs,i,a)}var Rd=v({oneHot_:rT});function oT(e){let r={x:y(e,"x","onesLike")};return w.runKernel(Hs,r)}var vu=v({onesLike_:oT});function nT(e,t,r=0){let o=y(e,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:r},s={x:o};return w.runKernel(js,s,n)}var Ad=v({pad_:nT});function sT(e,t,r){let o=y(e,"x","spaceToBatchND");$(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),$(r.length===t.length,()=>`paddings.shape[0] ${r.length} must be equal to [blockShape] ${t.length}`),$(o.shape.reduce((i,a,l)=>l>0&&l<=t.length?i&&(a+r[l-1][0]+r[l-1][1])%t[l-1]===0:i,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${r.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:r};return w.runKernel(pi,n,s)}var la=v({spaceToBatchND_:sT});function iT(e,t,r,o,n,s,i){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let a=y(e,"x","maxPool"),l=a,c=!1;a.rank===3&&(c=!0,l=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),$(le(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=nu(l.shape,t,s,n,o),p=[u.dilationHeight,u.dilationWidth],m;o==="same"?m=lT([u.filterHeight,u.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,g]=aT([u.inHeight,u.inWidth],p,m),h=f?o:"valid",x=f?l:la(l,p,d),S=(r==="avg"?()=>Wi(x,t,s,h,i):()=>ia(x,t,s,h,i))(),N=f?S:zi(S,p,g);return c?D(N,[N.shape[1],N.shape[2],N.shape[3]]):N}function aT(e,t,r){let o=r.map(u=>u[0]),n=r.map(u=>u[1]),s=e.concat(o,n),i=t.map((u,p)=>(u-s[p]%u)%u),a=n.map((u,p)=>u+i[p]),l=t.map((u,p)=>[o[p],a[p]]),c=t.map((u,p)=>[0,i[p]]);return[l,c]}function lT(e,t){let o=e.map((i,a)=>i+(i-1)*(t[a]-1)).map(i=>i-1),n=o.map(i=>Math.floor(i/2)),s=o.map((i,a)=>i-n[a]);return o.map((i,a)=>[n[a],s[a]])}var Dd=v({pool_:iT});function cT(e,t){let r=y(e,"x","prelu"),o=y(t,"alpha","prelu"),n={x:r,alpha:o};return w.runKernel(Ys,n)}var Ir=v({prelu_:cT});function uT(e,t=null,r=!1){let o=y(e,"x","prod");o.dtype==="bool"&&(o=q(o,"int32"));let n={x:o},s={axis:t,keepDims:r};return w.runKernel(en,n,s)}var Fd=v({prod_:uT});function Iu(e,t,r=1,o="float32"){if(r===0)throw new Error("Cannot have a step of zero");let n={start:e,stop:t,step:r,dtype:o};return w.runKernel(Zs,{},n)}function pT(e){let r={input:y(e,"input","real")};return w.runKernel(rn,r)}var Tr=v({real_:pT});function mT(e){let r={x:y(e,"x","reciprocal")};return w.runKernel(Qs,r)}var Tu=v({reciprocal_:mT});function fT(e){let r={x:y(e,"x","relu")};return w.runKernel(Js,r)}var ca=v({relu_:fT});function dT(e){let r={x:y(e,"x","relu6")};return w.runKernel(oi,r)}var ua=v({relu6_:dT});function hT(e,t){let o={x:y(e,"x","reverse")},n={dims:t};return w.runKernel(ni,o,n)}var vn=v({reverse_:hT});function gT(e){let r={x:y(e,"x","round")};return w.runKernel(si,r)}var In=v({round_:gT});function xT(e){let r={x:y(e,"x","rsqrt","float32")};return w.runKernel(ao,r)}var Su=v({rsqrt_:xT});function bT(e){let r={x:y(e,"x","selu")};return w.runKernel(ai,r)}var _d=v({selu_:bT});function CT(e,t,r,o,n,s=[1,1],i="NHWC"){let a=y(e,"x","separableConv2d"),l=y(t,"depthwiseFilter","separableConv2d"),c=y(r,"pointwiseFilter","separableConv2d"),u=a,p=!1;if(a.rank===3&&(p=!0,u=D(a,[1,a.shape[0],a.shape[1],a.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");$(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),$(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),$(c.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),$(c.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),$(c.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);let m=l.shape[2],f=l.shape[3];$(c.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${c.shape[2]}.`);let d=Ki(u,l,o,n,i,s),h=De(d,c,1,"valid",i);return p?D(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var Pd=v({separableConv2d_:CT});function yT(e){let r={x:y(e,"x","sign")};return w.runKernel(ci,r)}var $u=v({sign_:yT});function wT(e){let r={x:y(e,"x","sin","float32")};return w.runKernel("Sin",r)}var Eu=v({sin_:wT});function vT(e){let r={x:y(e,"x","sinh")};return w.runKernel(li,r)}var Nu=v({sinh_:vT});function IT(e,t=-1){let r=y(e,"logits","softmax","float32");if(t===-1&&(t=r.rank-1),t!==r.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${r.rank} and dim was ${t}`);let o={logits:r},n={dim:t};return w.runKernel(fi,o,n)}var ku=v({softmax_:IT});function TT(e){$(e.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${e.dtype}.`);let t={input:e};return w.runKernel("FFT",t)}var Tn=v({fft_:TT});function ST(e){$(e.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${e.dtype}.`);let t={input:e};return w.runKernel(Rs,t)}var Eo=v({ifft_:ST});function $T(e){let t=e.shape[e.shape.length-1],r=e.size/t,o;if(t<=2){let n=D(e,[r,t]);o=Eo(n)}else{let n=[r,2*(t-1)],s=D(Tr(e),[r,t]),i=D($o(e),[r,t]),a=vn(ce(s,[0,1],[r,t-2]),1),l=B(vn(ce(i,[0,1],[r,t-2]),1),dt(-1)),c=xr([s,a],1),u=xr([i,l],1),p=D(Ee(c,u),[n[0],n[1]]);o=Eo(p)}if(o=Tr(o),e.rank===3&&e.shape[0]!==0){let n=o,s=e.shape[0];o=D(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Ru=v({irfft_:$T});function ET(e,t,r=0){let n={x:y(e,"x","split")},s={numOrSizeSplits:t,axis:r};return w.runKernel(mi,n,s)}var Sr=v({split_:ET});function NT(e,t){$(e.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${e.dtype}`);let r=e.shape[e.shape.length-1],o=e.size/r,n;if(t!=null&&t<r){let d=e.shape.map(h=>0),g=e.shape.map(h=>h);g[e.shape.length-1]=t,n=ce(e,d,g),r=t}else if(t!=null&&t>r){let d=e.shape.map(g=>g);d[e.shape.length-1]=t-r,n=xr([e,_e(d)],e.shape.length-1),r=t}else n=e;let s=pt(n),i=D(Ee(n,s),[o,r]),a=Tn(i),l=Math.floor(r/2)+1,c=Tr(a),u=$o(a),p=Sr(c,[l,r-l],c.shape.length-1),m=Sr(u,[l,r-l],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=l,D(Ee(p[0],m[0]),f)}var Au=v({rfft_:NT});function kT(e,t){let r=y(e,"a","squaredDifference"),o=y(t,"b","squaredDifference");[r,o]=z(r,o),J(r.shape,o.shape);let n={a:r,b:o},s={};return w.runKernel(uo,n,s)}var Md=v({squaredDifference_:kT});function RT(e,t){let r=y(e,"x","squeeze","string_or_numeric");return D(r,xc(r.shape,t).newShape)}var Bd=v({squeeze_:RT});function AT(e,t=0){let r=Pi(e,"tensors","stack","string_or_numeric");$(r.length>=1,()=>"Pass at least one tensor to tf.stack"),r.length>0&&$(t<=r[0].rank,()=>"Axis must be <= rank of the tensor");let o=r,n={axis:t};return w.runKernel(Xs,o,n)}var Gd=v({stack_:AT});function DT(e,t=0){let o={x:y(e,"x","step")},n={alpha:t};return w.runKernel(Ii,o,n)}var Sn=v({step_:DT});function FT(e,t,r,o,n=0,s=0,i=0,a=0,l=0){let u={x:y(e,"x","stridedSlice","string_or_numeric")},p={begin:t,end:r,strides:o,beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};return w.runKernel(hi,u,p)}var Du=v({stridedSlice_:FT});function _T(e){let r={x:y(e,"x","tan","float32")};return w.runKernel("Tan",r)}var Fu=v({tan_:_T});function At(e,t){Zo(e);let r=fr(e,t);if(r.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return He(e,null,r,t)}function _u(e,t,r){if(Zo(e),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=fr(e,r);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return He(e,t,o,r)}function Vd(e,t,r){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${r.shape}, indices.shape: ${t.shape}, shape: ${e}, sliceDim: ${o}, and batchDim: ${n}.`;if(r.rank<n)throw new Error(s+` update.rank < ${n}. `);if(e.length<o+(r.rank-n))throw new Error(s+` Output shape length < ${o+(r.rank-n)}`);if(r.rank!==n+e.length-o)throw new Error(s+` update.rank != ${n+e.length-o}`);for(let i=0;i<n;++i)if(r.shape[i]!==t.shape[i])throw new Error(s+` updates.shape[${i}] (${r.shape[i]}) != indices.shape[${i}] (${t.shape[i]}).`);for(let i=0;i<r.rank-n;++i)if(r.shape[i+n]!==e[i+o])throw new Error(s+` updates.shape[${i+n}] (${r.shape[i+n]}) != shape[${i+n}] (${e[i+n]})`)}function PT(e,t,r){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(e.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${e.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(r.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${r}`);if(r.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(e.size===0)throw new Error(`Updates specified for empty output. updates shape: ${e.shape}`)}Vd(r,t,e)}function OT(e,t,r){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=r.length,i=1;for(let p=n;p<s;++p)i*=r[p];let a=n<1?1:n,l=lt(t.shape)/a,c=[...de(r.slice(0,n)),1],u=lt(r);return{sliceRank:n,numUpdates:l,sliceSize:i,strides:c,outputSize:u}}function LT(e,t=1,r=!0){let o=y(e,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},i={k:t,sorted:r},[a,l]=w.runKernel(xi,s,i);return{values:a,indices:l}}var Wd=v({topk_:LT});function MT(e,t=0){let r=y(e,"x","unique","string_or_numeric");$(r.rank>0,()=>"The input tensor must be at least 1D");let o={x:r},n={axis:t},[s,i]=w.runKernel(Ci,o,n);return{values:s,indices:i}}var zd=v({unique_:MT});function BT(e,t,r){let o=y(e,"x","unsortedSegmentSum"),n=y(t,"segmentIds","unsortedSegmentSum","int32");$(Te(r),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},i={numSegments:r};return w.runKernel(wi,s,i)}var Kd=v({unsortedSegmentSum_:BT});function GT(e,t=0){let r=y(e,"x","unstack","string_or_numeric");$(t>=-r.shape.length&&t<r.shape.length,()=>`Axis = ${t} is not in [-${r.shape.length}, ${r.shape.length})`);let o={value:r},n={axis:t};return w.runKernel(yi,o,n)}var Hd=v({unstack_:GT});function qd(e,t){let r=[];for(let s=0;s<t.length;s++)t[s]&&r.push(s);let o=Z(e,"int32"),n=Z([r.length,e.length],"int32");for(let s=0;s<r.length;s++){let i=o.indexToLoc(r[s]),a=s*e.length;n.values.set(i,a)}return n.toTensor()}function UT(e,t,r){let o=y(e,"x","transpose");if(t==null&&(t=o.shape.map((i,a)=>a).reverse()),$(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(i=>{$(i>=0&&i<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?j(()=>{let i=Tr(o),a=$o(o);return i=w.runKernel(mo,{x:i},s),a=w.runKernel(mo,{x:a},s),r&&(a=Fe(a)),Ee(i,a)}):w.runKernel(mo,n,s)}var Xd=v({transpose_:UT});function VT(e,t,r){if(r==null||r==="linear")return e;if(r==="relu")return B(e,Sn(t));throw new Error(`Cannot compute gradient for fused activation ${r}.`)}function WT(e,t){let r=t,o=Hi(e.shape,t.shape);return o.length>0&&(r=ut(r,o)),D(r,e.shape)}function zT(e,t,r,o){if(t==="linear")return e;if(t==="relu")return ca(e);if(t==="elu")return Xi(e);if(t==="relu6")return ua(e);if(t==="prelu")return Ir(e,r);if(t==="leakyrelu")return Ji(e,o);if(t==="sigmoid")return Cr(e);throw new Error(`Unknown fused activation ${t}.`)}var KT=(e,t)=>!(e>0)||t==="linear";function HT(e,t,r,o,n="bilinear",s=0){let i=y(e,"image","cropAndResize"),a=y(t,"boxes","cropAndResize","float32"),l=y(r,"boxInd","cropAndResize","int32"),c=a.shape[0];$(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),$(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${a.shape}.`),$(l.rank===1&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${a.shape}.`),$(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),$(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),$(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:l},p={method:n,extrapolationValue:s,cropSize:o};return w.runKernel(Cs,u,p)}var jd=v({cropAndResize_:HT});function qT(e){let t=y(e,"image","flipLeftRight","float32");$(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let r={image:t};return w.runKernel(Es,r,{})}var Yd=v({flipLeftRight_:qT});function XT(e){let t=y(e,"image","grayscaleToRGB"),r=t.rank-1,o=t.shape[r];$(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),$(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,r),n[r]=3,Qi(t,n)}var Zd=v({grayscaleToRGB_:XT});function jT(e){let t=y(e,"image","RGBToGrayscale"),r=t.rank-1,o=t.shape[r];$(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),$(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=q(t,"float32"),i=At([.2989,.587,.114]),a;switch(t.rank){case 2:a=So("ij,j->i",s,i);break;case 3:a=So("ijk,k->ij",s,i);break;case 4:a=So("ijkl,l->ijk",s,i);break;case 5:a=So("ijklm,m->ijkl",s,i);break;case 6:a=So("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=Zi(a,-1),q(a,n)}var Qd=v({rgbToGrayscale_:jT});function YT(e,t,r=0,o=.5){let n=y(e,"image","rotateWithOffset","float32");$(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:t,fillValue:r,center:o};return w.runKernel(Ti,s,i)}var Jd=v({rotateWithOffset_:YT});function ee(e,t,r,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=e.shape[0];return r=Math.min(r,i),$(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),$(e.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${e.rank}'`),$(e.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${e.shape[1]}`),$(t.rank===1,()=>"scores must be a 1D tensor"),$(t.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${t.shape[0]}`),$(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:r,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function ZT(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY){let s=y(e,"boxes","nonMaxSuppression","float32"),i=y(t,"scores","nonMaxSuppression","float32"),a=ee(s,i,r,o,n);r=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l={maxOutputSize:r,iouThreshold:o,scoreThreshold:n};return w.runKernel(Ws,{boxes:s,scores:i},l)}var th=v({nonMaxSuppression_:ZT});function eh(e,t,r){let o=QT(e,t,r),n=o<0?-(o+1):o;e.splice(n,0,t)}function QT(e,t,r){return t1(e,t,r||JT)}function JT(e,t){return e>t?1:e<t?-1:0}function t1(e,t,r){let o=0,n=e.length,s=0,i=!1;for(;o<n;){s=o+(n-o>>>1);let a=r(t,e[s]);a>0?o=s+1:(n=s,i=!a)}return i?o:-o-1}function pa(e,t,r,o,n){return Pu(e,t,r,o,n,0)}function ma(e,t,r,o,n,s){return Pu(e,t,r,o,n,0,!1,s,!0)}function fa(e,t,r,o,n,s){return Pu(e,t,r,o,n,s,!0)}function Pu(e,t,r,o,n,s,i=!1,a=!1,l=!1){let c=[];for(let h=0;h<t.length;h++)t[h]>n&&c.push({score:t[h],boxIndex:h,suppressBeginIndex:0});c.sort(rh);let u=s>0?-.5/s:0,p=[],m=[];for(;p.length<r&&c.length>0;){let h=c.pop(),{score:x,boxIndex:C,suppressBeginIndex:S}=h;if(x<n)break;let N=!1;for(let k=p.length-1;k>=S;--k){let A=e1(e,C,p[k]);if(A>=o){N=!0;break}if(h.score=h.score*r1(o,u,A),h.score<=n)break}h.suppressBeginIndex=p.length,N||(h.score===x?(p.push(C),m.push(h.score)):h.score>n&&eh(c,h,rh))}let f=p.length,d=r-f;a&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:p};return i&&(g.selectedScores=m),l&&(g.validOutputs=f),g}function e1(e,t,r){let o=e.subarray(t*4,t*4+4),n=e.subarray(r*4,r*4+4),s=Math.min(o[0],o[2]),i=Math.min(o[1],o[3]),a=Math.max(o[0],o[2]),l=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(a-s)*(l-i),d=(p-c)*(m-u);if(f<=0||d<=0)return 0;let g=Math.max(s,c),h=Math.max(i,u),x=Math.min(a,p),C=Math.min(l,m),S=Math.max(x-g,0)*Math.max(C-h,0);return S/(f+d-S)}function r1(e,t,r){let o=Math.exp(t*r*r);return r<=e?o:0}function rh(e,t){return e.score-t.score||e.score===t.score&&t.boxIndex-e.boxIndex}async function o1(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY){let s=y(e,"boxes","nonMaxSuppressionAsync"),i=y(t,"scores","nonMaxSuppressionAsync"),a=ee(s,i,r,o,n);r=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:p}=pa(c,u,r,o,n);return s!==e&&s.dispose(),i!==t&&i.dispose(),At(p,"int32")}var oh=o1;function n1(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=y(e,"boxes","nonMaxSuppression"),a=y(t,"scores","nonMaxSuppression"),l=ee(i,a,r,o,n,s);r=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c={boxes:i,scores:a},u={maxOutputSize:r,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=w.runKernel(Ks,c,u);return{selectedIndices:p[0],selectedScores:p[1]}}var nh=v({nonMaxSuppressionWithScore_:n1});async function s1(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=y(e,"boxes","nonMaxSuppressionAsync"),a=y(t,"scores","nonMaxSuppressionAsync"),l=ee(i,a,r,o,n,s);r=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c=await Promise.all([i.data(),a.data()]),u=c[0],p=c[1],{selectedIndices:m,selectedScores:f}=fa(u,p,r,o,n,s);return i!==e&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:At(m,"int32"),selectedScores:At(f)}}var sh=s1;function i1(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=y(e,"boxes","nonMaxSuppression"),a=y(t,"scores","nonMaxSuppression"),l=ee(i,a,r,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,m={boxes:i,scores:a},f={maxOutputSize:c,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=w.runKernel(zs,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var ih=v({nonMaxSuppressionPadded_:i1});async function a1(e,t,r,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=y(e,"boxes","nonMaxSuppressionAsync"),a=y(t,"scores","nonMaxSuppressionAsync"),l=ee(i,a,r,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,[m,f]=await Promise.all([i.data(),a.data()]),{selectedIndices:d,validOutputs:g}=ma(m,f,c,u,p,s);return i!==e&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:At(d,"int32"),validOutputs:dt(g,"int32")}}var ah=a1;function l1(e,t,r=!1,o=!1){let n=y(e,"images","resizeBilinear");$(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),$(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),$(o===!1||r===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:r,halfPixelCenters:o,size:t},c=w.runKernel(ri,a,l);return i?D(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var da=v({resizeBilinear_:l1});function c1(e,t,r=!1,o=!1){let n=y(e,"images","resizeNearestNeighbor");$(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),$(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),$(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),$(o===!1||r===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=D(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:r,halfPixelCenters:o,size:t},c=w.runKernel(ei,a,l);return i?D(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var ha=v({resizeNearestNeighbor_:c1});function u1(e,t="binary",r=!1,o=.5){let n=y(e,"image","threshold"),s=.2989,i=.587,a=.114,l=n.shape[0]*n.shape[1],c=B(At([o]),255),u,p,m,f;if($(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),$(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),$(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),$(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,m]=Sr(n,[1,1,1],-1);let h=B(u,s),x=B(p,i),C=B(m,a);f=W(W(h,x),C)}else f=e;if(t==="otsu"){let h=Yf(q(In(f),"int32"),un([]),256);c=p1(h,l)}let d=r?ta(f,c):Cn(f,c);return q(B(d,255),"int32")}function p1(e,t){let r=At([-1]),o=At([0]),n=At([0]),s,i,a,l,c,u;for(let p=0;p<e.size-1;p++){s=ce(e,0,p+1),i=ce(e,p+1),c=ct(ut(s),t),u=ct(ut(i),t);let m=ut(B(s,Iu(0,s.size)));a=ct(m,ut(s));let f=To(i.shape,s.size),d=W(Iu(0,i.size),f),g=B(i,d);l=ct(ut(g),ut(i));let h=gt(a,l),x=gt(a,l),C=B(c,u);n=B(B(C,h),x);let S=Cn(n,o);o=yr(S,n,o),r=yr(S,At([p]),r)}return r}var lh=v({threshold_:u1});function m1(e,t,r="nearest",o="constant",n=0,s){let i=y(e,"image","transform","float32"),a=y(t,"transforms","transform","float32");$(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),$(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),$(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:a},c={interpolation:r,fillMode:o,fillValue:n,outputShape:s};return w.runKernel(bi,l,c)}var ch=v({transform_:m1});var uh={flipLeftRight:Yd,grayscaleToRGB:Zd,resizeNearestNeighbor:ha,resizeBilinear:da,rgbToGrayscale:Qd,rotateWithOffset:Jd,cropAndResize:jd,nonMaxSuppression:th,nonMaxSuppressionAsync:oh,nonMaxSuppressionWithScore:nh,nonMaxSuppressionWithScoreAsync:sh,nonMaxSuppressionPadded:ih,nonMaxSuppressionPaddedAsync:ah,threshold:lh,transform:ch};var f1=new Map,d1=new Map,ga=class{getClassName(){return this.constructor.className}static fromConfig(t,r){return new t(r)}},Ou=class e{constructor(){this.classNameMap={}}static getMap(){return e.instance==null&&(e.instance=new e),e.instance}static register(t){e.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function ph(e,t,r){$(e.className!=null,()=>"Class being registered does not have the static className property defined."),$(typeof e.className=="string",()=>"className is required to be a string, but got type "+typeof e.className),$(e.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof r>"u"&&(r=e.className);let o=r,n=t+">"+o;return Ou.register(e),f1.set(n,e),d1.set(e,n),e}var Dt=class extends ga{minimize(t,r=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let i=o.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return ht(s),r?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,r){return wd(t,r)}dispose(){this.iterations_!=null&&ht(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:dt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Dt,Symbol.hasInstance,{value:e=>e.minimize!=null&&e.computeGradients!=null&&e.applyGradients!=null});var xa=class extends Dt{static get className(){return"Adadelta"}constructor(t,r,o=null){super(),this.learningRate=t,this.rho=r,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=w.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=w.registeredVariables[o],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:j(()=>pt(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:j(()=>pt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedGrads[n].variable,c=this.accumulatedUpdates[n].variable;j(()=>{let u=W(B(l,this.rho),B(kt(a),1-this.rho)),p=B(ct(Nt(W(c,this.epsilon)),Nt(W(l,this.epsilon))),a),m=W(B(c,this.rho),B(kt(p),1-this.rho));l.assign(u),c.assign(m);let f=W(B(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(ht(this.accumulatedGrads.map(t=>t.variable)),ht(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(r=>({name:r.originalName,tensor:r.variable})))}async setWeights(t){t=await this.extractIterations(t);let r=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,r).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(r,r*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,r){return new t(r.learningRate,r.rho,r.epsilon)}};var ba=class extends Dt{static get className(){return"Adagrad"}constructor(t,r=.1){super(),this.learningRate=t,this.initialAccumulatorValue=r,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=w.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:j(()=>To(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let a=this.accumulatedGrads[n].variable;j(()=>{let l=W(a,kt(i));a.assign(l);let c=W(B(ct(i,Nt(W(l,w.backend.epsilon()))),-this.learningRate),s);s.assign(c)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&ht(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let r=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,r){return new t(r.learningRate,r.initialAccumulatorValue)}};var Ca=class extends Dt{static get className(){return"Adam"}constructor(t,r,o,n=null){super(),this.learningRate=t,this.beta1=r,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],j(()=>{this.accBeta1=dt(r).variable(),this.accBeta2=dt(o).variable()}),n==null&&(this.epsilon=w.backend.epsilon())}applyGradients(t){let r=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);j(()=>{let o=gt(1,this.accBeta1),n=gt(1,this.accBeta2);r.forEach((s,i)=>{let a=w.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:j(()=>pt(a).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:j(()=>pt(a).variable(l))});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,m=W(B(u,this.beta1),B(c,1-this.beta1)),f=W(B(p,this.beta2),B(kt(c),1-this.beta2)),d=ct(m,o),g=ct(f,n);u.assign(m),p.assign(f);let h=W(B(ct(d,W(Nt(g),this.epsilon)),-this.learningRate),a);a.assign(h)}),this.accBeta1.assign(B(this.accBeta1,this.beta1)),this.accBeta2.assign(B(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&ht(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&ht(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(r=>({name:r.originalName,tensor:r.variable})))}async setWeights(t){t=await this.extractIterations(t),j(()=>{this.accBeta1.assign(wr(this.beta1,this.iterations_+1)),this.accBeta2.assign(wr(this.beta2,this.iterations_+1))});let r=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,r).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(r,r*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,r){return new t(r.learningRate,r.beta1,r.beta2,r.epsilon)}};var ya=class extends Dt{static get className(){return"Adamax"}constructor(t,r,o,n=null,s=0){super(),this.learningRate=t,this.beta1=r,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],j(()=>{this.iteration=dt(0).variable(),this.accBeta1=dt(r).variable()}),n==null&&(this.epsilon=w.backend.epsilon())}applyGradients(t){let r=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);j(()=>{let o=gt(1,this.accBeta1),n=ct(-this.learningRate,W(B(this.iteration,this.decay),1));r.forEach((s,i)=>{let a=w.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:pt(a).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:pt(a).variable(l)});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,m=W(B(u,this.beta1),B(c,1-this.beta1)),f=B(p,this.beta2),d=zt(c),g=aa(f,d);u.assign(m),p.assign(g);let h=W(B(ct(n,o),ct(m,W(g,this.epsilon))),a);a.assign(h)}),this.iteration.assign(W(this.iteration,1)),this.accBeta1.assign(B(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&ht(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&ht(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,r){return new t(r.learningRate,r.beta1,r.beta2,r.epsilon,r.decay)}};var No=class extends Dt{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let i=w.registeredVariables[o];j(()=>{let a=W(B(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=wf(dt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,r){return new t(r.learningRate)}};var wa=class extends No{static get className(){return"Momentum"}constructor(t,r,o=!1){super(t),this.learningRate=t,this.momentum=r,this.useNesterov=o,this.accumulations=[],this.m=dt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=w.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:j(()=>pt(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(t)?t[n].tensor:t[o];a!=null&&j(()=>{let l,c=W(B(this.m,i),a);this.useNesterov?l=W(B(this.c,W(a,B(c,this.m))),s):l=W(B(this.c,c),s),i.assign(c),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&ht(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let r=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(r)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,r){return new t(r.learningRate,r.momentum,r.useNesterov)}};var va=class extends Dt{static get className(){return"RMSProp"}constructor(t,r=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=r,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=w.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=w.registeredVariables[o],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:j(()=>pt(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:j(()=>pt(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:j(()=>pt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedMeanSquares[n].variable,c=this.accumulatedMoments[n].variable;j(()=>{let u=W(B(l,this.decay),B(kt(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,m=W(B(p,this.decay),B(a,1-this.decay)),f=ct(B(a,this.learningRate),Nt(gt(u,W(kt(m),this.epsilon)))),d=W(B(c,this.momentum),f);l.assign(u),p.assign(m),c.assign(d);let g=gt(s,d);s.assign(g)}else{let p=W(B(l,this.decay),B(kt(a),1-this.decay)),m=W(B(c,this.momentum),ct(B(a,this.learningRate),Nt(W(p,this.epsilon))));l.assign(p),c.assign(m);let f=gt(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&ht(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&ht(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&ht(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(r=>({name:r.originalName,tensor:r.variable})))}async setWeights(t){t=await this.extractIterations(t);let r=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,r).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(r,r*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(r*2,r*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,r){return new t(r.learningRate,r.decay,r.momentum,r.epsilon,r.centered)}};var h1=[xa,ba,Ca,ya,wa,va,No];function mh(){for(let e of h1)ph(e)}var g1="model",x1=".json",b1=".weights.bin";function fh(e){return new Promise(t=>setTimeout(t)).then(e)}var ko=class e{constructor(t){if(!E().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(e.URL_SCHEME)&&(t=t.slice(e.URL_SCHEME.length)),(t==null||t.length===0)&&(t=g1),this.modelJsonFileName=t+x1,this.weightDataFileName=t+b1}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let r=Vt.join(t.weightData),o=window.URL.createObjectURL(new Blob([r],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=Oi(t,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await fh(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=o,await fh(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:ke(t)}}}};ko.URL_SCHEME="downloads://";var C1=e=>E().getBool("IS_BROWSER")&&!Array.isArray(e)&&e.startsWith(ko.URL_SCHEME)?y1(e.slice(ko.URL_SCHEME.length)):null;Wt.registerSaveRouter(C1);function y1(e="model"){return new ko(e)}function Lu(e,t,r,o){i(e),r=r??0,o=o??1,a(r,o);let n=0,s=l=>(l.then(c=>{let u=r+ ++n/e.length*(o-r);return t(u),c}),l);function i(l){$(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function a(l,c){$(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),$(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),$(c>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${c}`)}return Promise.all(e.map(s))}async function dh(e,t){t==null&&(t={});let r=t.fetchFunc==null?E().platform.fetch:t.fetchFunc,o=e.map(p=>r(p,t.requestInit,{isBinary:!0})),a=(t.onProgress==null?await Promise.all(o):await Lu(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(a):await Lu(a,t.onProgress,.5,1)}function hh(e,t){var r;let o=t.fetchFunc==null?E().platform.fetch:t.fetchFunc,n=0,s;return(r=t.onProgress)===null||r===void 0||r.call(t,0),new ReadableStream({pull:async i=>{for(var a;n<e.length;){s||(s=(await o(e[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:c}=await s.read();if(l){n++,s=void 0,(a=t.onProgress)===null||a===void 0||a.call(t,n/e.length);continue}i.enqueue(c);return}i.close()}})}var v1="application/octet-stream",I1="application/json",$n=class{constructor(t,r){if(this.DEFAULT_METHOD="POST",r==null&&(r={}),this.weightPathPrefix=r.weightPathPrefix,this.weightUrlConverter=r.weightUrlConverter,r.fetchFunc!=null?($(typeof r.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=r.fetchFunc):this.fetch=E().platform.fetch,$(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&$(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,r.requestInit!=null&&r.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=r.requestInit||{},this.loadOptions=r}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let r=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);r.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Oi(t,o);if(r.body.append("model.json",new Blob([JSON.stringify(n)],{type:I1}),"model.json"),t.weightData!=null){let i=Vt.join(t.weightData);r.body.append("model.weights.bin",new Blob([i],{type:v1}),"model.weights.bin")}let s=await this.fetch(this.path,r);if(s.ok)return{modelArtifactsInfo:ke(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let r;try{r=await t.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let o=r.modelTopology,n=r.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return r}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Li(t,r=>this.loadWeights(r))}async loadStream(){let t=await this.loadModelJSON(),r=await this.getWeightUrls(t.weightsManifest),o=Mi(t.weightsManifest),n=()=>hh(r,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let r=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=T1(r),s=this.weightPathPrefix||o,i=[],a=[];for(let l of t)for(let c of l.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(c)):i.push(s+c+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(t){let r=await this.getWeightUrls(t),o=Mi(t),n=await dh(r,this.loadOptions);return[o,n]}};$n.URL_SCHEME_REGEX=/^https?:\/\//;function T1(e){let t=e.lastIndexOf("/"),r=e.lastIndexOf("?"),o=e.substring(0,t),n=r>t?e.substring(r):"";return[o+"/",n]}function Mu(e){return e.match($n.URL_SCHEME_REGEX)!=null}var gh=(e,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let r=!0;if(Array.isArray(e)?r=e.every(o=>Mu(o)):r=Mu(e),r)return xh(e,t)}return null};Wt.registerSaveRouter(gh);Wt.registerLoadRouter(gh);function xh(e,t){return new $n(e,t)}function $1(e,t){let r=e.shape.length,o=t.shape.length;if(r<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${r}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>r)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${r}`);if(lt(e.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${e.shape}.`);let n=t.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=e.shape,l=n.slice();l.pop();let c=1;for(let p=s;p<r;++p)c*=a[p],l.push(a[p]);let u=[...de(e.shape).map(p=>p/c),1].slice(0,s);return[l,i,c,u]}var Ft={};Ue(Ft,{assertParamsValid:()=>N1,computeFlatOffset:()=>F1,computeOutShape:()=>R1,getNormalizedAxes:()=>A1,isSliceContinous:()=>D1,maskToAxes:()=>k1,parseSliceParams:()=>_1,sliceInfo:()=>P1,startForAxis:()=>Sh,startIndicesWithElidedDims:()=>vh,stopForAxis:()=>$h,stopIndicesWithElidedDims:()=>Ih,stridesForAxis:()=>Th,stridesWithElidedDims:()=>Ch});var Bu=-2,E1=-1;function N1(e,t,r){let o=e.shape.length;$(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),$(o===r.length,()=>`Error in slice${o}D: Length of size ${r} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)$(t[n]+r[n]<=e.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+r[n]}) would overflow input.shape[${n}] (${e.shape[n]})`)}function k1(e){let t=[],r=0;for(;e>0;)e&1&&t.push(r),e/=2,r++;return t}function R1(e,t,r){let o=[];for(let n=0;n<e.length;n++)o[n]=Math.ceil((t[n]-e[n])/r[n]);return o}function Ch(e,t,r,o){let n=[...e];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<r;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function yh(e,t,r){return r<=e?r:r-(t-1)}function wh(e,t){let r=[];for(let o=0;o<e;o++)r.push(t+o);return r}function A1(e,t,r,o,n,s,i,a,l){let c=e.length,u=new Array(c),p=new Array(c),m=new Array(c);if(t.length&&r>0){let f=t[0],d=r+1;u=vh(i,f,d,o,e),p=Ih(a,f,d,n,e),m=Ch(s,f,d,e)}else for(let f=0;f<c;f++)u[f]=Sh(i,o,s,e,f,l),p[f]=$h(a,n,s,e,f,l),m[f]=Th(s,f,l);return{begin:u,end:p,strides:m}}function vh(e,t,r,o,n){let s=[...n],i=wh(r,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let l=yh(t,r,a),c=o[l];e&1<<l&&(c=0),s[a]=c}return s}function Ih(e,t,r,o,n){let s=[...n],i=wh(r,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let l=yh(t,r,a),c=o[l];e&1<<l&&(c=Number.MAX_SAFE_INTEGER),s[a]=c}for(let a=0;a<s.length;a++){let l=n[a];s[a]<0&&(s[a]+=l),s[a]=Gr(0,s[a],n[a])}return s}function Th(e,t,r){let o=e[t];return(r&1<<t||o==null)&&(o=1),o}function Sh(e,t,r,o,n,s){let i=t[n],a=r[n]||1;(e&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),i=Gr(0,i,l-1),i}function $h(e,t,r,o,n,s){let i=t[n],a=r[n]||1;(e&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),a>0?i=Gr(0,i,l):i=Gr(-1,i,l-1),i}function D1(e,t,r){let o=r.length;for(let n=0;n<r.length;n++)if(r[n]>1){o=n;break}for(let n=o+1;n<r.length;n++)if(t[n]>0||r[n]!==e[n])return!1;return!0}function F1(e,t){let r=e.length>0?e[e.length-1]:1;for(let o=0;o<e.length-1;o++)r+=e[o]*t[o];return r}function _1(e,t,r){let o,n=e.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(i=>{$(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return r==null?s=new Array(n).fill(-1):typeof r=="number"?s=[r,...new Array(n-1).fill(-1)]:r.length<n?s=r.concat(new Array(n-r.length).fill(-1)):s=r,s=s.map((i,a)=>i>=0?i:($(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),e.shape[a]-o[a])),[o,s]}function P1(e,t,r,o,n,s,i,a,l){let c;if(o==null?(c=new Array(t.length),c.fill(1)):c=o,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:c.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:r.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};for(let S=0;S<p.dims;S++)u&&(1<<S&a)!==0&&p.numAddAxisAfterEllipsis++,1<<S&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:e.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};O1(p,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let S=0;S<e.length;++S){if(m.strides[S]===0)throw Error(`strides[${S}] must be non-zero`);let N=!!(m.shrinkAxisMask&1<<S),k=e[S];if(k===-1){h.push(N?1:-1);continue}let A=[m.beginMask&1<<S,m.endMask&1<<S],F=[m.strides[S]>0?0:-1,m.strides[S]>0?k:k-1];if(N&&m.strides[S]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[S]===1;let _=!!(m.beginMask&1<<S&&m.endMask&1<<S);if(m.beginValid&&m.endValid){if(N){let X=m.begin[S]<0?k+m.begin[S]:m.begin[S];if(m.begin[S]=X,m.end[S]=m.begin[S]+1,X<0||X>=k)throw Error(`slice index ${m.begin[S]} of dimension ${S} out of bounds.`)}else m.begin[S]=bh(m.begin[S],0,m.strides[S],k,A,F),m.end[S]=bh(m.end[S],1,m.strides[S],k,A,F);let K=m.strides[S]===1&&m.begin[S]===0&&m.end[S]===k;f=f&&K,d=d&&(S===0&&m.strides[S]===1||K)}else f=f&&m.strides[S]===1&&_,d=d&&(S===0&&m.strides[S]===1||_);let G,U=!1;if(m.beginValid&&m.endValid?(G=m.end[S]-m.begin[S],U=!0):N?(G=1,U=!0):_&&k>=0&&(m.strides[S]<0?G=-k:G=k,U=!0),U){let K;G===0||G<0!=m.strides[S]<0?K=0:K=Math.trunc(G/m.strides[S])+(G%m.strides[S]!==0?1:0),h.push(K)}else h.push(-1)}for(let S=0;S<m.finalShapeGatherIndices.length;++S){let N=m.finalShapeGatherIndices[S];N>=0?x.push(h[N]):N===Bu&&x.push(1)}return{finalShapeSparse:x.filter((S,N)=>m.finalShapeGatherIndices[N]!==Bu),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function O1(e,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let r=0;t.beginValid=e.begin!=null,t.endValid=e.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<e.dims;o++)if(1<<o&e.ellipsisMask){let n=Math.min(t.dims-(e.dims-o)+1+e.numAddAxisAfterEllipsis,t.dims);for(;r<n;r++)t.begin[r]=0,t.end[r]=0,t.strides[r]=1,t.beginMask|=1<<r,t.endMask|=1<<r,t.finalShapeGatherIndices.push(r),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[r]=o}else if(1<<o&e.newAxisMask)t.finalShapeGatherIndices.push(Bu),t.finalShapeGatherIndicesSparse.push(-1);else{if(r===t.begin.length)throw Error(`Index out of range using input dim ${r}; input has only ${t.dims} dims, ${t.begin.length}.`);e.begin!=null&&(t.begin[r]=e.begin[o]),e.end!=null&&(t.end[r]=e.end[o]),t.strides[r]=e.strides[o],e.beginMask&1<<o&&(t.beginMask|=1<<r),e.endMask&1<<o&&(t.endMask|=1<<r),e.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(E1),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<r):(t.finalShapeGatherIndices.push(r),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[r]=o,r++}}function bh(e,t,r,o,n,s){if(n[t])return r>0?s[t]:s[t+1&1];{let i=e<0?o+e:e;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var L1=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:e=>e();function Gu(){return new Promise(e=>L1(()=>e()))}var T={};Ue(T,{ERF_A1:()=>tS,ERF_A2:()=>eS,ERF_A3:()=>rS,ERF_A4:()=>oS,ERF_A5:()=>nS,ERF_P:()=>J1,PARALLELIZE_THRESHOLD:()=>Ia,RowPartitionType:()=>Ce,SELU_SCALE:()=>Q1,SELU_SCALEALPHA:()=>Z1,applyActivation:()=>zT,assertAndGetBroadcastShape:()=>J,assertAxesAreInnerMostDims:()=>lI,assertParamsConsistent:()=>M1,assignToTypedArray:()=>uS,axesAreInnerMostDims:()=>mu,calculateShapes:()=>OT,checkEinsumDimSizes:()=>gS,checkPadOnDimRoundingMode:()=>jt,combineLocations:()=>cd,combineRaggedTensorToTensorShapes:()=>G1,complexWithEvenIndex:()=>aS,complexWithOddIndex:()=>lS,computeConv2DInfo:()=>su,computeConv3DInfo:()=>Hf,computeDefaultPad:()=>iu,computeDilation2DInfo:()=>Iv,computeOptimalWindowSize:()=>z1,computeOutAndReduceShapes:()=>aI,computeOutShape:()=>B1,computePool2DInfo:()=>nu,computePool3DInfo:()=>Tv,convertConv2DDataFormat:()=>qf,decodeEinsumEquation:()=>dS,eitherStridesOrDilationsAreOne:()=>le,expandShapeToKeepDim:()=>xn,exponent:()=>mS,exponents:()=>pS,fromStringArrayToUint8:()=>LS,fromUint8ToStringArray:()=>OS,getAxesPermutation:()=>cI,getBroadcastDims:()=>nd,getComplexWithIndex:()=>cS,getEinsumComputePath:()=>xS,getEinsumPermutation:()=>hS,getFusedBiasGradient:()=>WT,getFusedDyActivation:()=>VT,getImageCenter:()=>K1,getInnerMostAxes:()=>pI,getPermuted:()=>q1,getRaggedRank:()=>V1,getReductionAxes:()=>Hi,getReshaped:()=>H1,getReshapedPermuted:()=>X1,getRowPartitionTypesHelper:()=>U1,getSliceBeginCoords:()=>j1,getSliceSize:()=>Y1,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>wS,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>vS,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>IS,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>$S,getSparseReshapeInputOutputMismatchErrorMessage:()=>NS,getSparseReshapeInputOutputMultipleErrorMessage:()=>ES,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>TS,getSparseReshapeNegativeOutputDimErrorMessage:()=>SS,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>DS,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>kS,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>RS,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>AS,getUndoAxesPermutation:()=>uI,isIdentityPermutation:()=>bS,log:()=>v0,mergeRealAndImagArrays:()=>sS,prepareAndValidate:()=>$1,prepareSplitSize:()=>yS,segment_util:()=>Vu,shouldFuse:()=>KT,slice_util:()=>Ft,splitRealAndImagArrays:()=>iS,stridesOrDilationsArePositive:()=>hr,tupleValuesAreOne:()=>ou,upcastType:()=>St,validateDefaultValueShape:()=>W1,validateInput:()=>PT,validateUpdateShape:()=>Vd,warn:()=>Se});function M1(e,t){let r=e[0].length;e.forEach((n,s)=>{$(n.length===r,()=>`Error in concat${r}D: rank of tensors[${s}] must be the same as the rank of the rest (${r})`)}),$(t>=0&&t<r,()=>`Error in concat${r}D: axis must be between 0 and ${r-1}.`);let o=e[0];e.forEach((n,s)=>{for(let i=0;i<r;i++)$(i===t||n[i]===o[i],()=>`Error in concat${r}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function B1(e,t){let r=e[0].slice();for(let o=1;o<e.length;o++)r[t]+=e[o][t];return r}var Ce;(function(e){e[e.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",e[e.VALUE_ROWIDS=1]="VALUE_ROWIDS",e[e.ROW_LENGTHS=2]="ROW_LENGTHS",e[e.ROW_SPLITS=3]="ROW_SPLITS",e[e.ROW_LIMITS=4]="ROW_LIMITS",e[e.ROW_STARTS=5]="ROW_STARTS"})(Ce||(Ce={}));function G1(e,t,r){let o=new Array;if(r==null&&t==null)return o;if(t==null)for(;o.length<e+r.length;)o.push(-1);else o=t.slice();if(r==null)return o;if(e+r.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${e+r.length}, but shape.rank = ${o.length}`);for(let n=1;n<r.length;++n){let s=r[n],i=o[o.length-r.length+n],a=o[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+e}] = ${s} but shape[${n+e}] = ${a}`)}else o[i]=s}return o}function U1(e){let t={FIRST_DIM_SIZE:Ce.FIRST_DIM_SIZE,VALUE_ROWIDS:Ce.VALUE_ROWIDS,ROW_LENGTHS:Ce.ROW_LENGTHS,ROW_SPLITS:Ce.ROW_SPLITS,ROW_LIMITS:Ce.ROW_LIMITS,ROW_STARTS:Ce.ROW_STARTS},r=[];for(let o of e)if(o in t)r.push(t[o]);else break;return r}function V1(e){return e.length===0?0:e[0]===Ce.FIRST_DIM_SIZE?e.length-1:e.length}function W1(e,t){if(e==null||t==null)return;let r=e.length,o=t.length;if(r>=o)throw new Error(`defaultValue.shape=${e} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${r} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(r,o-1);++n){let s=e[n],i=t[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${e}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-e.length}] = ${s} but ragged tensor input.flatValues.shape[${n-e.length}] = ${i}`)}}var Ia=30;function z1(e){return e<=Ia?e:Hr(e,Math.floor(Math.sqrt(e)))}function K1(e,t,r){let o=r*(typeof e=="number"?e:e[0]),n=t*(typeof e=="number"?e:e[1]);return[o,n]}function H1(e,t,r,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(e[0]/r),n=n.concat(e.slice(1));else{n=n.concat(e[0]);let s=t.length;for(let i=0;i<s;++i)n=n.concat([e[i+1]/t[i],t[i]]);n=n.concat(e.slice(s+1))}return n}function q1(e,t,r=!0){let o=[];if(r){o.push(t);for(let n=t+1;n<e;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let i=1;i<e;++i)i>=t*2+1||i%2===1?s.push(i):n.push(i);o.push(...n),o.push(0),o.push(...s)}return o}function X1(e,t,r,o=!0){let n=[];o?n.push(e[0]/r):n.push(e[0]*r);for(let s=1;s<e.length;++s)s<=t.length?o?n.push(t[s-1]*e[s]):n.push(e[s]/t[s-1]):n.push(e[s]);return n}function j1(e,t){let r=[0];for(let o=0;o<t;++o)r.push(e[o][0]);return r}function Y1(e,t,r){let o=e.slice(0,1);for(let n=0;n<r;++n)o.push(e[n+1]-t[n][0]-t[n][1]);return o}var Z1=1.7580993408473768,Q1=1.0507009873554805;var J1=.3275911,tS=.254829592,eS=-.284496736,rS=1.421413741,oS=-1.453152027,nS=1.061405429;function sS(e,t){if(e.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${e.length}, imag: ${t.length}.`);let r=new Float32Array(e.length*2);for(let o=0;o<r.length;o+=2)r[o]=e[o/2],r[o+1]=t[o/2];return r}function iS(e){let t=new Float32Array(e.length/2),r=new Float32Array(e.length/2);for(let o=0;o<e.length;o+=2)t[o/2]=e[o],r[o/2]=e[o+1];return{real:t,imag:r}}function aS(e){let t=Math.ceil(e.length/4),r=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<e.length;n+=4)r[Math.floor(n/4)]=e[n],o[Math.floor(n/4)]=e[n+1];return{real:r,imag:o}}function lS(e){let t=Math.floor(e.length/4),r=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<e.length;n+=4)r[Math.floor(n/4)]=e[n],o[Math.floor(n/4)]=e[n+1];return{real:r,imag:o}}function cS(e,t){let r=e[t*2],o=e[t*2+1];return{real:r,imag:o}}function uS(e,t,r,o){e[o*2]=t,e[o*2+1]=r}function pS(e,t){let r=new Float32Array(e/2),o=new Float32Array(e/2);for(let n=0;n<Math.ceil(e/2);n++){let s=(t?2:-2)*Math.PI*(n/e);r[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:r,imag:o}}function mS(e,t,r){let o=(r?2:-2)*Math.PI*(e/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var Uu="->",fS=/->/g,Eh=",",Nh="...";function dS(e,t){e=e.replace(/\s/g,"");let r=(e.length-e.replace(fS,"").length)/Uu.length;if(r<1)throw new Error("Equations without an arrow are not supported.");if(r>1)throw new Error(`Equation must contain exactly one arrow ("${Uu}").`);let[o,n]=e.split(Uu);$(o.indexOf(Nh)===-1,()=>`The ellipsis notation ("${Nh}") is not supported yet.`);let s=o.split(Eh),i=s.length;if(t!==i)throw new Error(`Expected ${i} input tensors, received ${t}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);a.indexOf(f)===-1&&a.push(f)}for(let m=0;m<o.length;++m){let f=o[m];a.indexOf(f)===-1&&f!==Eh&&a.push(f)}let l=new Array(s.length);for(let m=0;m<i;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);l[m]=[];for(let f=0;f<s[m].length;++f)l[m].push(a.indexOf(s[m][f]))}let c=a.length,u=n.length,p=[];for(let m=u;m<c;++m)p.push(m);return{allDims:a,summedDims:p,idDims:l}}function hS(e,t){let r=new Array(e);r.fill(-1);for(let n=0;n<t.length;++n)r[t[n]]=n;let o=[];for(let n=0;n<e;++n)r[n]===-1&&o.push(n);return r=r.filter(n=>n!==-1),{permutationIndices:r,expandDims:o}}function gS(e,t,r){let o=new Array(e);for(let n=0;n<r.length;++n){let s=r[n].shape;for(let i=0;i<t[n].length;++i)o[t[n][i]]===void 0?o[t[n][i]]=s[i]:$(o[t[n][i]]===s[i],()=>`Expected dimension ${o[t[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function xS(e,t){let r=e,o=[],n=0;e.length===0&&r.push(-1),n=e.length+1;for(let i=0;i<n;++i)o.push([]);let s=[];for(let i=0;i<r.length;++i){let a=r[i],l=CS(t,a);for(let c of l)s.indexOf(c)===-1&&(o[i].push(c),s.push(c))}return{path:r,steps:o}}function bS(e){return e.every((t,r)=>t===r)}function CS(e,t){let r=[];for(let o=0;o<e.length;++o)(e[o].length===0||e[o].indexOf(t)!==-1||t===-1)&&r.push(o);return r}function yS(e,t,r=0){let o=[];if(typeof t=="number")$(e.shape[r]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(e.shape[r]/t);else{let n=t.reduce((i,a)=>(a===-1&&(i+=1),i),0);$(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let i=t.reduce((a,l)=>l>0?a+l:a);t[s]=e.shape[r]-i}$(e.shape[r]===t.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function wS(e){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${e}`}function vS(e,t){return`indices(${e}, 0) is invalid: ${t} < 0`}function IS(e,t,r){return`indices(${e}, 0) is invalid: ${t} >= ${r}`}function TS(e,t){return`only one output dimension may be -1, not both ${e} and ${t}`}function SS(e,t){return`size ${e} must be non-negative, not ${t}`}function $S(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function ES(e,t){let r=lt(e),o=lt(t);return`Input to reshape is a SparseTensor with ${r}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${e} outputShape= ${t}`}function NS(e,t){let r=lt(e),o=lt(t);return`Input to reshape is a tensor with ${r} dense values, but the requested shape has ${o}. inputShape=${e} outputShape=${t}`}function kS(){return"segment ids must be >= 0"}function RS(){return"segment ids are not increasing"}function AS(e,t){return`Segment id ${e} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function DS(e,t,r){return`Bad: indices[${e}] == ${t} out of range [0, ${r})`}var Vu={};Ue(Vu,{collectGatherOpShapeInfo:()=>PS,computeOutShape:()=>_S,segOpComputeOptimalWindowSize:()=>FS});function FS(e,t){let r=!1,o;for(e<=Ia?(o=e,r=!0):o=Hr(e,Math.floor(Math.sqrt(e)));!r;)o>t||o===e?r=!0:o=Hr(e,o+1);return o}function _S(e,t,r){let o=[],n=e.length;for(let s=0;s<n;s++)s!==t?o.push(e[s]):o.push(r);return o}function PS(e,t,r,o){let n=t.shape.length,s=e.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(r<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${r}).`);for(let p=0;p<o;++p)if(e.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${e.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let i=e.shape[r],a=[],l=1,c=1,u=1;for(let p=0;p<o;++p)a.push(e.shape[p]),l*=e.shape[p];for(let p=o;p<r;p++)a.push(e.shape[p]),c*=e.shape[p];for(let p=o;p<n;p++)a.push(t.shape[p]);for(let p=r+1;p<s;p++)a.push(e.shape[p]),u*=e.shape[p];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:i,outputShape:a}}function OS(e){try{return e.map(t=>bo(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function LS(e){return e.map(t=>xo(t))}var ye={};Ue(ye,{nonMaxSuppressionV3Impl:()=>pa,nonMaxSuppressionV4Impl:()=>ma,nonMaxSuppressionV5Impl:()=>fa,whereImpl:()=>qd});mh();var $r={},Ta={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Rh(e,t){$r[e]=t}function Kt(e,t){if(!(e in $r)||t!=null){let o=BS(e,t);if(o!==null)$r[e]=o;else return console.log("Could not get context for WebGL version",e),null}let r=$r[e];return r==null||r.isContextLost()?(delete $r[e],Kt(e)):(r.disable(r.DEPTH_TEST),r.disable(r.STENCIL_TEST),r.disable(r.BLEND),r.disable(r.DITHER),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SAMPLE_COVERAGE),r.enable(r.SCISSOR_TEST),r.enable(r.CULL_FACE),r.cullFace(r.BACK),$r[e])}function MS(e){if(!E().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&e===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function BS(e,t){if(e!==1&&e!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let r=t??MS(e);return r.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete $r[e]},!1),E().getBool("SOFTWARE_WEBGL_ENABLED")&&(Ta.failIfMajorPerformanceCaveat=!1),e===1?r.getContext("webgl",Ta)||r.getContext("experimental-webgl",Ta):r.getContext("webgl2",Ta)}var je;(function(e){e[e.DENSE=0]="DENSE",e[e.SHARED_BATCH=1]="SHARED_BATCH"})(je||(je={}));var vt;(function(e){e[e.RENDER=0]="RENDER",e[e.UPLOAD=1]="UPLOAD",e[e.PIXELS=2]="PIXELS",e[e.DOWNLOAD=3]="DOWNLOAD"})(vt||(vt={}));var Ct;(function(e){e[e.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",e[e.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",e[e.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",e[e.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",e[e.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Ct||(Ct={}));function Er(e,t){return[t,e]}function Ah(e,t){return e*t}function En(e){let t=b.sizeFromShape(e),r=Math.ceil(t/4);return b.sizeToSquarishShape(r)}function we(e,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(e/2))]}function Dh(e,t){let[r,o]=we(e,t);return r*o*4}function Nn(e,t){let r=e,o,n,s,i,a,l,c,u,p,m;return E().getNumber("WEBGL_VERSION")===2?(o=r.R32F,n=r.R16F,s=r.RGBA16F,i=r.RGBA32F,a=r.RED,c=4,u=1,p=r.HALF_FLOAT,m=r.FLOAT,l=r.RGBA8):(o=e.RGBA,n=e.RGBA,s=e.RGBA,i=r.RGBA,a=e.RGBA,c=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,m=e.FLOAT,l=e.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:l,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:m}}function O(e,t){let r=t();return E().getBool("DEBUG")&&GS(e),r}function GS(e){let t=e.getError();if(t!==e.NO_ERROR)throw new Error("WebGL Error: "+WS(e,t))}var US=596e-10,VS=65504;function Fh(e){return!!(E().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||e===0||US<Math.abs(e)&&Math.abs(e)<VS)}function WS(e,t){switch(t){case e.NO_ERROR:return"NO_ERROR";case e.INVALID_ENUM:return"INVALID_ENUM";case e.INVALID_VALUE:return"INVALID_VALUE";case e.INVALID_OPERATION:return"INVALID_OPERATION";case e.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case e.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case e.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function kn(e,t){return Pe(e,()=>e.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function _h(e,t){let r=Pe(e,()=>e.createShader(e.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(O(e,()=>e.shaderSource(r,t)),O(e,()=>e.compileShader(r)),e.getShaderParameter(r,e.COMPILE_STATUS)===!1)throw console.log(e.getShaderInfoLog(r)),new Error("Failed to compile vertex shader.");return r}function Ph(e,t){let r=Pe(e,()=>e.createShader(e.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(O(e,()=>e.shaderSource(r,t)),O(e,()=>e.compileShader(r)),E().get("ENGINE_COMPILE_ONLY"))return r;if(e.getShaderParameter(r,e.COMPILE_STATUS)===!1)throw qu(t,e.getShaderInfoLog(r)),new Error("Failed to compile fragment shader.");return r}var zS=/ERROR: [0-9]+:([0-9]+):/g;function qu(e,t){let r=zS.exec(t);if(r==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(e);return}let o=+r[1],n=e.split(`
`),s=n.length.toString().length+2,i=n.map((p,m)=>b.rightPad((m+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let l=i.slice(0,o-1),c=i.slice(o-1,o),u=i.slice(o);console.log(l.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(c[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function Oh(e){return Pe(e,()=>e.createProgram(),"Unable to create WebGLProgram.")}function Lh(e,t){if(O(e,()=>e.linkProgram(t)),!E().get("ENGINE_COMPILE_ONLY")&&e.getProgramParameter(t,e.LINK_STATUS)===!1)throw console.log(e.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function $a(e,t){if(O(e,()=>e.validateProgram(t)),e.getProgramParameter(t,e.VALIDATE_STATUS)===!1)throw console.log(e.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function Mh(e,t){let r=Pe(e,()=>e.createBuffer(),"Unable to create WebGLBuffer");return O(e,()=>e.bindBuffer(e.ARRAY_BUFFER,r)),O(e,()=>e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW)),r}function Bh(e,t){let r=Pe(e,()=>e.createBuffer(),"Unable to create WebGLBuffer");return O(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r)),O(e,()=>e.bufferData(e.ELEMENT_ARRAY_BUFFER,t,e.STATIC_DRAW)),r}function Gh(e){return Pe(e,()=>e.createTexture(),"Unable to create WebGLTexture.")}function Uh(e,t){let r=E().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(e<=0||t<=0){let o=`[${e}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(e>r||t>r){let o=`[${e}x${t}]`,n=`[${r}x${r}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function Vh(e){return Pe(e,()=>e.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Xu(e,t,r,o,n,s,i){let a=e.getAttribLocation(t,r);return a===-1?!1:(O(e,()=>e.bindBuffer(e.ARRAY_BUFFER,o)),O(e,()=>e.vertexAttribPointer(a,n,e.FLOAT,!1,s,i)),O(e,()=>e.enableVertexAttribArray(a)),!0)}function KS(e,t,r){qS(e,r),O(e,()=>e.activeTexture(e.TEXTURE0+r)),O(e,()=>e.bindTexture(e.TEXTURE_2D,t))}function Wh(e,t,r){return Pe(e,()=>e.getUniformLocation(t,r),'uniform "'+r+'" not present in program.')}function zh(e,t,r){return e.getUniformLocation(t,r)}function Kh(e,t,r,o){O(e,()=>KS(e,t,o)),O(e,()=>e.uniform1i(r,o))}function Ea(e,t,r){O(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,r)),O(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0))}function ju(e,t){O(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,t)),O(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0))}function Rn(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+HS(e,t))}function HS(e,t){switch(t){case e.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case e.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case e.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case e.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Pe(e,t,r){let o=O(e,()=>t());if(o==null)throw new Error(r);return o}function qS(e,t){let r=e.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+e.TEXTURE0;if(o<e.TEXTURE0||o>r){let n=`[gl.TEXTURE0, gl.TEXTURE${r}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Ye(e,t=2){return b.sizeFromShape(e.slice(0,e.length-t))}function Ze(e){if(e.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[e.length>1?e[e.length-2]:1,e[e.length-1]]}function An(e){let t=[1,1,1];return e.length===0||e.length===1&&e[0]===1||(t=[Ye(e),...Ze(e)]),t}function Hh(e,t=!1){let r=E().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=E().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&E().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=r/2),t&&(r=r*2,o=o*2,e=e.map((a,l)=>l>=e.length-2?b.nearestLargerEven(e[l]):e[l]),e.length===1&&(e=[2,e[0]])),e.length!==2&&(e=b.squeezeShape(e).newShape);let n=b.sizeFromShape(e),s=null;e.length<=1&&n<=r?s=[1,n]:e.length===2&&e[0]<=r&&e[1]<=r?s=e:e.length===3&&e[0]*e[1]<=r&&e[2]<=r?s=[e[0]*e[1],e[2]]:e.length===3&&e[0]<=r&&e[1]*e[2]<=r?s=[e[0],e[1]*e[2]]:e.length===4&&e[0]*e[1]*e[2]<=r&&e[3]<=r?s=[e[0]*e[1]*e[2],e[3]]:e.length===4&&e[0]<=r&&e[1]*e[2]*e[3]<=r&&(s=[e[0],e[1]*e[2]*e[3]]);let i=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||i)if(t){let a=Ye(e),l=2,c=2;e.length&&([l,c]=Ze(e)),n=a*(l/2)*(c/2),s=b.sizeToSquarishShape(n).map(u=>u*2)}else s=b.sizeToSquarishShape(n);return s}function Sa(e){return e%2===0}function Nr(e,t){if(e=e.slice(-2),t=t.slice(-2),b.arraysEqual(e,t)||!e.length||!t.length||e[0]===0||e[1]===0||t[0]===0||t[1]===0)return!0;if(e.length!==t.length){let r=e[e.length-1],o=t[t.length-1];if(r===o||Sa(r)&&Sa(o)&&(e[0]===1||t[0]===1))return!0}return e[1]===t[1]&&Sa(e[0])&&Sa(t[0])}var zu,Ku;function qh(e){if(zu==null){let t=Kt(e);zu=t.getParameter(t.MAX_TEXTURE_SIZE)}return zu}function Xh(e){if(Ku==null){let t=Kt(e);Ku=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,Ku)}function jh(e){if(e===0)return 0;let t,r=Kt(e);return Yt(r,"EXT_disjoint_timer_query_webgl2")&&e===2?t=2:Yt(r,"EXT_disjoint_timer_query")?t=1:t=0,t}function Yt(e,t){return e.getExtension(t)!=null}function Yu(e){try{if(Kt(e)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function Yh(e){if(e===0)return!1;let t=Kt(e);if(e===1){if(!Yt(t,"OES_texture_float"))return!1}else if(!Yt(t,"EXT_color_buffer_float"))return!1;return Hu(t)}function Zh(e){if(e===0)return!1;let t=Kt(e);if(e===1){if(!Yt(t,"OES_texture_float")||!Yt(t,"WEBGL_color_buffer_float"))return!1}else{if(Yt(t,"EXT_color_buffer_float"))return Hu(t);let o="EXT_color_buffer_half_float";if(Yt(t,o)){let n=t.getExtension(o);return XS(t,n)}return!1}return Hu(t)}function Hu(e){let t=Nn(e),r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(r),e.deleteFramebuffer(s),i}function XS(e,t){let r=Nn(e,t),o=e.createTexture();e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,r.internalFormatHalfFloat,1,1,0,r.textureFormatFloat,r.textureTypeHalfFloat,null);let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0);let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(o),e.deleteFramebuffer(i),a}function Qh(e){return e!==2?!1:Kt(e).fenceSync!=null}function ve(e,t){Array.isArray(e)||(e=[e]),e.forEach(r=>{r!=null&&b.assert(r.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var M=E();M.registerFlag("HAS_WEBGL",()=>M.getNumber("WEBGL_VERSION")>0);M.registerFlag("WEBGL_VERSION",()=>Yu(2)?2:Yu(1)?1:0);M.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);M.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>M.get("WEBGL_VERSION")===2);M.registerFlag("WEBGL_CPU_FORWARD",()=>!0);M.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);M.registerFlag("WEBGL_PACK",()=>M.getBool("HAS_WEBGL"));M.registerFlag("WEBGL_PACK_NORMALIZATION",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_CLIP",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_REDUCE",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_LAZILY_UNPACK",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_CONV_IM2COL",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>M.getBool("WEBGL_PACK"));M.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>qh(M.getNumber("WEBGL_VERSION")));M.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>Xh(M.getNumber("WEBGL_VERSION")));M.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let e=M.getNumber("WEBGL_VERSION");return e===0?0:jh(e)});M.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>M.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Ke.isMobile());M.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>Yh(M.getNumber("WEBGL_VERSION")));M.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>M.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:M.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));M.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>Zh(M.getNumber("WEBGL_VERSION")));M.registerFlag("WEBGL_FENCE_API_ENABLED",()=>Qh(M.getNumber("WEBGL_VERSION")));M.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>M.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);M.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,e=>{if(typeof e!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${e}.`);if(e<0&&e!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${e}.`)});M.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Ke.isMobile()?1:-1,e=>{if(typeof e!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${e}.`);if(e<0&&e!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${e}.`)});M.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);M.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);M.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);M.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);M.registerFlag("WEBGL_EXP_CONV",()=>!1);M.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>M.getBool("IS_TEST"));M.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);M.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);M.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);M.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function ot(){let e,t,r,o,n,s,i,a,l,c;return E().getNumber("WEBGL_VERSION")===2?(e="#version 300 es",t="in",r="out",o="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=E().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",c=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(e="",t="attribute",r="varying",o="varying",n="texture2D",s="gl_FragColor",i="",a=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,c=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:e,attribute:t,varyingVs:r,varyingFs:o,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:l,defineRound:c}}function ue(e,t,r="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${e[s]} = ${r} / ${n}`,a=s===o.length-1?`int ${e[s+1]} = ${r} - ${e[s]} * ${n}`:`index -= ${e[s]} * ${n}`;return`${i}; ${a};`}).join("")}function kr(e,t,r="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${e[s]} = ${r} / outShapeStrides[${s}]`,a=s===o.length-1?`int ${e[s+1]} = ${r} - ${e[s]} * outShapeStrides[${s}]`:`index -= ${e[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function jS(e,t){let r=e.length,o=e.map(s=>`${t}[${s}]`),n=new Array(r-1);n[r-2]=o[r-1];for(let s=r-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function Jh(e,t,r="index"){let o=e.map((s,i)=>i),n=jS(o,t);return n.map((s,i)=>{let a=`int ${e[i]} = ${r} / ${n[i]}`,l=i===n.length-1?`int ${e[i+1]} = ${r} - ${e[i]} * ${n[i]}`:`index -= ${e[i]} * ${n[i]}`;return`${a}; ${l};`}).join("")}function Ro(e){let t=b.computeStrides(e).map(r=>r.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Ao(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var ka=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:tg}=T;function eg(e,t,r){let o=[];if(e.forEach(f=>{let d=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),r.enableShapeUniforms){let{uniformShape:g}=Ra(r.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),r.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}r.customUniforms&&r.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=e.map(f=>YS(f,t,r.packedInputs,r.enableShapeUniforms)).join(`
`),i=t.texShape,a=ot(),l=JS(a),c,u,p=r$(a);return t.isPacked?(c=ZS(t.logicalShape,i,r.enableShapeUniforms),u=e$(a)):(c=QS(t.logicalShape,i,r.enableShapeUniforms),u=t$(a)),r.packedInputs&&(p+=i$),[p,l,u,n,c,s,r.userCode].join(`
`)}function Fo(e,t=!1){let r=e.shapeInfo.logicalShape;switch(r.length){case 0:return b$(e,t);case 1:return y$(e,t);case 2:return v$(e,t);case 3:return T$(e,t);case 4:return $$(e,t);case 5:return E$(e);case 6:return N$(e);default:throw new Error(`${r.length}-D input sampling is not yet supported`)}}function rg(e,t){switch(e.shapeInfo.logicalShape.length){case 0:return x$(e);case 1:return C$(e,t);case 2:return w$(e,t);case 3:return I$(e,t);default:return S$(e,t)}}function YS(e,t,r=!1,o){let n="";r?n+=rg(e,o):n+=Fo(e,o);let s=e.shapeInfo.logicalShape,i=t.logicalShape;return s.length<=i.length&&(r?n+=k$(e,t):n+=R$(e,t)),n}function ZS(e,t,r){switch(e.length){case 0:return og();case 1:return a$(e,t,r);case 2:return h$(e,t,r);case 3:return c$(e,t,r);default:return p$(e,t,r)}}function QS(e,t,r){switch(e.length){case 0:return og();case 1:return l$(e,t,r);case 2:return g$(e,t,r);case 3:return u$(e,t,r);case 4:return m$(e,t,r);case 5:return f$(e,t);case 6:return d$(e,t);default:throw new Error(`${e.length}-D output sampling is not yet supported`)}}function JS(e){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${e.texture2D}(textureSampler, uv).r;
    }
  `}function t$(e){return`
    void setOutput(float val) {
      ${e.output} = vec4(val, 0, 0, 0);
    }
  `}function e$(e){return`
    void setOutput(vec4 val) {
      ${e.output} = val;
    }
  `}function r$(e){return`${e.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${e.varyingFs} vec2 resultUV;
    ${e.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${e.defineSpecialNaN}
    ${e.defineSpecialInf}
    ${e.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${o$}
    ${n$}
    ${s$}
  `}var o$=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,n$=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,s$=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,i$=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function og(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function a$(e,t,r){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?r?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?r?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:r?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function l$(e,t,r){return t[0]===1?r?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?r?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:r?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function c$(e,t,r){if(r)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(e[2]/2),s=n*Math.ceil(e[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function u$(e,t,r){if(r)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${kr(["r","c","d"],e)}
    return ivec3(r, c, d);
  }
`;let o=ue(["r","c","d"],e);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function p$(e,t,r){if(r)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(e[e.length-1]/2),s=n*Math.ceil(e[e.length-2]/2),i=s,a="",l="b, r, c";for(let c=2;c<e.length-1;c++)i*=e[e.length-c-1],a=`
      int b${c} = index / ${i};
      index -= b${c} * ${i};
    `+a,l=`b${c}, `+l;return`
    ivec${e.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${a}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${e.length}(${l});
    }
  `}function m$(e,t,r){if(r)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${kr(["r","c","d","d2"],e)}
      return ivec4(r, c, d, d2);
    }
  `;let o=ue(["r","c","d","d2"],e);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function f$(e,t){let r=ue(["r","c","d","d2","d3"],e);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${r}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function d$(e,t){let r=ue(["r","c","d","d2","d3","d4"],e);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${r}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function h$(e,t,r){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(e,t))return r?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(e[1]/2);return r?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function g$(e,t,r){return b.arraysEqual(e,t)?r?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:e[1]===1?r?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:e[0]===1?r?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:r?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${e[1]};
      int c = index - r * ${e[1]};
      return ivec2(r, c);
    }
  `}function Rr(e){return`offset${e}`}function x$(e){let t=e.name,r="get"+t.charAt(0).toUpperCase()+t.slice(1),o=ot();return`
    vec4 ${r}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function b$(e,t){let r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1);if(e.shapeInfo.isUniform)return`float ${o}() {return ${r};}`;let[n,s]=e.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${r}, halfCR);
      }
    `;let i=Rr(r);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], ${i});
      return sampleTexture(${r}, uv);
    }
  `;let[a,l]=e.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${a}, ${l}, ${i});
      return sampleTexture(${r}, uv);
    }
  `}function C$(e,t){let r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1),n=e.shapeInfo.texShape,s=ot();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${r}, uv);
    }
  `;let i=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${r}, uv);
    }
  `}function y$(e,t){let r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1);if(e.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${_o(e)}
      }
    `;let n=e.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${r}, halfCR);
      }
    `;let a=Rr(r);return i===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / float(${r}TexShape[0]));
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / ${s}.0);
        return sampleTexture(${r}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / float(${r}TexShape[1]), 0.5);
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${r}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index + ${a});
      return sampleTexture(${r}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${a});
      return sampleTexture(${r}, uv);
    }
  `}function w$(e,t){let r=e.shapeInfo.logicalShape,o=e.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e.shapeInfo.texShape,i=s[0],a=s[1],l=ot();if(s!=null&&b.arraysEqual(r,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${l.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${a}.0, ${i}.0);

        return ${l.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `;let c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(r[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${c[0]}, ${c[1]}, row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `}function v$(e,t){let r=e.shapeInfo.logicalShape,o=e.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e.shapeInfo.texShape;if(s!=null&&b.arraysEqual(r,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:i,keptDims:a}=b.squeezeShape(r),l=i;if(l.length<r.length){let m=Po(e,l),f=["row","col"];return`
      ${Fo(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${Oo(f,a)});
      }
    `}if(e.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${r[1]}, 1)));
        ${_o(e)}
      }
    `;let c=s[0],u=s[1],p=Rr(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${r[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
      return sampleTexture(${o}, uv);
    }
  `:c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${r[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${r[1]} + col + ${p};
    vec2 uv = uvFromFlat(${c}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function I$(e,t){let r=e.shapeInfo.logicalShape,o=e.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(r[0]===1){let m=r.slice(1),f=[1,2],d=Po(e,m),g=["b","row","col"];return`
        ${rg(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Oo(g,f)});
        }
      `}let a=ot();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `;let l=i[0],c=i[1],u=Math.ceil(r[2]/2),p=u*Math.ceil(r[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${c}, ${p}, ${u}, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `}function T$(e,t){let r=e.shapeInfo.logicalShape,o=e.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r[1]*r[2],i=r[2],{newShape:a,keptDims:l}=b.squeezeShape(r),c=a;if(c.length<r.length){let g=Po(e,c),h=["row","col","depth"];return`
        ${Fo(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Oo(h,l)});
        }
      `}if(e.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${_o(e)}
      }
    `;let u=e.shapeInfo.texShape,p=u[0],m=u[1],f=e.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===i&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${r[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=Rr(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function S$(e,t){let r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1),n=ot();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${r}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${r}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${r}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${r}, uv);
    }
  `;let s=e.shapeInfo.logicalShape,i=s.length,a=e.shapeInfo.texShape,l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=l[0],u=l[1],p=Math.ceil(s[i-1]/2),m=p*Math.ceil(s[i-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<i-1;g++)f=`int b${g}, `+f,m*=s[i-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${r}, uv);
    }
  `}function $$(e,t){let r=e.shapeInfo.logicalShape,o=e.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r[3],i=r[2]*s,a=r[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(r);if(l.length<r.length){let C=Po(e,l),S=["row","col","depth","depth2"];return`
      ${Fo(C,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Oo(S,c)});
      }
    `}if(e.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${_o(e)}
      }
    `;let u=e.shapeInfo.flatOffset,p=e.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(f===a&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${r[1]*r[2]}, ${r[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=Rr(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function E$(e){let t=e.shapeInfo.logicalShape,r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1),n=t[4],s=t[3]*n,i=t[2]*s,a=t[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(t);if(l.length<t.length){let g=Po(e,l),h=["row","col","depth","depth2","depth3"];return`
      ${Fo(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Oo(h,c)});
      }
    `}if(e.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${_o(e)}
      }
    `;let u=e.shapeInfo.flatOffset,p=e.shapeInfo.texShape,m=p[0],f=p[1];if(f===a&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${r}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${r}, uv);
      }
    `;let d=Rr(r);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${r}, uv);
    }
  `}function N$(e){let t=e.shapeInfo.logicalShape,r=e.name,o="get"+r.charAt(0).toUpperCase()+r.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(t);if(n.length<t.length){let h=Po(e,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Fo(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Oo(x,s)});
      }
    `}let i=t[5],a=t[4]*i,l=t[3]*a,c=t[2]*l,u=t[1]*c;if(e.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${c}, ${l}, ${a})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${_o(e)}
      }
    `;let p=e.shapeInfo.flatOffset,m=e.shapeInfo.texShape,f=m[0],d=m[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${l}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;if(d===i&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;let g=Rr(r);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${l} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${r}, uv);
    }
  `}function _o(e){let t=e.name,r=b.sizeFromShape(e.shapeInfo.logicalShape);return r<2?`return ${t};`:`
    for (int i = 0; i < ${r}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function k$(e,t){let r=e.name,o=r.charAt(0).toUpperCase()+r.slice(1),n="get"+o+"AtOutCoords",s=e.shapeInfo.logicalShape.length,i=t.logicalShape.length,a=tg(e.shapeInfo.logicalShape,t.logicalShape),l=V(i),c=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(C=>`coords.${p[C+c]} = 0;`).join(`
`);let m="";i<2&&s>0?m="coords":m=e.shapeInfo.logicalShape.map((C,S)=>`coords.${p[S+c]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(e.shapeInfo.logicalShape)===1,x=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)i===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(a.length){let C=s-2,S=s-1;a.indexOf(C)>-1&&a.indexOf(S)>-1?f="return vec4(outputValue.x);":a.indexOf(C)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(S)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${l} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function R$(e,t){let r=e.name,o=r.charAt(0).toUpperCase()+r.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,i=e.shapeInfo.texShape,a=e.shapeInfo.logicalShape.length,l=t.logicalShape.length;if(!e.shapeInfo.isUniform&&a===l&&e.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${r}, resultUV);
      }
    `;let c=V(l),u=tg(e.shapeInfo.logicalShape,t.logicalShape),p=l-a,m,f=["x","y","z","w","u","v"];a===0?m="":l<2&&u.length>=1?m="coords = 0;":m=u.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let d="";return l<2&&a>0?d="coords":d=e.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+p]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function V(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function Ra(e,t,r){let{newShape:o,keptDims:n}=b.squeezeShape(t),s=t.length,i=e&&s===3&&t[0]===1,a=i?t.slice(1):o,l=!e&&s>1&&!b.arraysEqual(t,r)&&o.length<s||i;return{useSqueezeShape:l,uniformShape:l?a:t,keptDims:n}}function Po(e,t){let r=JSON.parse(JSON.stringify(e));return r.shapeInfo.logicalShape=t,r}function Oo(e,t){return t.map(r=>e[r]).join(", ")}function sg(e,t,r,o){let n=r.map((u,p)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),i={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},a=eg(n,i,t),l=Ph(e.gl,a),c=e.createProgram(l);return E().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(e.buildVao(c),Object.assign({program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i},Zu(e,t,c)))}function Zu(e,t,r){let o=[],n=[],s,i,a,l=null,c=null;c=e.getUniformLocation(r,"NAN",!1),E().getNumber("WEBGL_VERSION")===1&&(l=e.getUniformLocation(r,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let m={name:p,uniform:e.getUniformLocation(r,p,u),offset:e.getUniformLocation(r,`offset${p}`,u)};t.enableShapeUniforms&&(m.shape=e.getUniformLocation(r,`${p}Shape`,u),m.texShape=e.getUniformLocation(r,`${p}TexShape`,u)),o.push(m)}if(t.enableShapeUniforms&&(s=e.getUniformLocation(r,"outShape",u),a=e.getUniformLocation(r,"outShapeStrides",u),i=e.getUniformLocation(r,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(e.getUniformLocation(r,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:l,nanLoc:c,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function ng(e,t){if(e.length!==t.length)throw Error(`Binary was compiled with ${e.length} inputs, but was executed with ${t.length} inputs`);e.forEach((r,o)=>{let n=r.logicalShape,s=t[o],i=s.shape;if(!b.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(r.isUniform&&s.isUniform)return;let a=r.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(a,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${l} must match`)})}function ig(e,t,r,o,n){t.program.enableShapeUniforms||(ng(t.inShapeInfos,r),ng([t.outShapeInfo],[o]));let s=o.texData.texture,i=o.texData.texShape;o.texData.isPacked?e.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):e.setOutputMatrixTexture(s.texture,i[0],i[1]),e.setProgram(t.webGLProgram),e.bindVertexArray(t.webGLProgram.vao),E().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&e.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&e.gl.uniform1f(t.nanLoc,NaN);for(let l=0;l<r.length;++l){let c=r[l],{uniform:u,offset:p,shape:m,texShape:f}=t.variablesLocations[l];if(m){let{uniformShape:d}=Ra(t.program.packedInputs,c.shape,c.texData.texShape);switch(d.length){case 1:e.gl.uniform1iv(m,new Int32Array(d));break;case 2:e.gl.uniform2iv(m,new Int32Array(d));break;case 3:e.gl.uniform3iv(m,new Int32Array(d));break;case 4:e.gl.uniform4iv(m,new Int32Array(d));break;default:break}}if(f&&e.gl.uniform2i(f,c.texData.texShape[0],c.texData.texShape[1]),u!=null){if(c.isUniform){if(b.sizeFromShape(c.shape)<2)e.gl.uniform1f(u,c.uniformValues[0]);else{let d=c.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),e.gl.uniform1fv(u,d)}continue}c.texData.slice!=null&&p!=null&&e.gl.uniform1i(p,c.texData.slice.flatOffset),e.setInputMatrixTexture(c.texData.texture.texture,u,l)}}let a=t.outShapeLocation;if(a)switch(o.shape.length){case 1:e.gl.uniform1iv(a,new Int32Array(o.shape));break;case 2:e.gl.uniform2iv(a,new Int32Array(o.shape));break;case 3:e.gl.uniform3iv(a,new Int32Array(o.shape));break;case 4:e.gl.uniform4iv(a,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let l=b.computeStrides(o.shape);switch(o.shape.length){case 2:e.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(l));break;case 3:e.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(l));break;case 4:e.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(t.outTexShapeLocation&&e.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let l=0;l<t.program.customUniforms.length;++l){let c=t.program.customUniforms[l],u=t.customUniformLocations[l],p=n[l];if(c.type==="float")e.gl.uniform1fv(u,p);else if(c.type==="vec2")e.gl.uniform2fv(u,p);else if(c.type==="vec3")e.gl.uniform3fv(u,p);else if(c.type==="vec4")e.gl.uniform4fv(u,p);else if(c.type==="int")e.gl.uniform1iv(u,p);else if(c.type==="ivec2")e.gl.uniform2iv(u,p);else if(c.type==="ivec3")e.gl.uniform3iv(u,p);else if(c.type==="ivec4")e.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}e.executeProgram()}function ag(e,t,r){let o="";t.concat(r).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(e.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:p}=Ra(e.packedInputs,i.shape,l),m="",f="",d="";if(u.length===1&&e.packedInputs){let k=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];m=`${k[0]>1}_${k[1]>1}`}else if(u.length===2&&!e.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!e.packedInputs){let k=b.computeStrides(u);d=`${k[0]===l[1]}_${k[k.length-1]===l[1]}`}let g=i.shape.length,h=u.length===2&&b.arraysEqual(i.shape,l),x=b.sizeFromShape(i.shape)===1,C=T.getBroadcastDims(i.shape,r.shape),S=!e.packedInputs&&g===r.shape.length&&b.arraysEqual(l,r.texData.texShape),N=e.packedInputs||u.length>2?"":`${l[0]>1}_${l[1]>1}`;o+=`${g}_${S}_${c?p:""}_${u.length}_${x}_${C}_${h}_${m}_${f}_${d}_${N}_${a}`}else{let l=i.isUniform?"uniform":i.texData.texShape;o+=`${i.shape}_${l}_${a}`}});let n=e.userCode,s=e.constructor.name;return s+="_"+o+"_"+n+`${E().getNumber("WEBGL_VERSION")}`,s}function Y(e){return E().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&e<=4}var Aa=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=je.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let r=ot();this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?kr(["r","c","d"],t):ue(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${r.output} = result;
      }
    `}};var Da=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=je.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let r=ot();this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?kr(["r","c","d"],t):ue(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${r.output} = result;
      }
    `}};var Fa=class{constructor(t){this.variableNames=["A"],this.outTexUsage=vt.DOWNLOAD;let r=ot();this.outputShape=t,this.userCode=`
      ${ka}

      void main() {
        float x = getAAtOutCoords();
        ${r.output} = encode_float(x);
      }
    `}};var _a=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=vt.DOWNLOAD;let r=ot();this.outputShape=t,this.userCode=`
      ${ka}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${r.output} = encode_float(x);
      }
    `}};var F$={R:0,G:1,B:2,A:3},Dn=class{constructor(t,r=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=ot();this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length);let s="result";r&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<o.length;a++){let l=o[a];i+=`
          if(offset == ${a}) {
            result = values[${F$[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Ao():Ro(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${i}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Pa=class{constructor(t,r=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=ot();this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length);let n="",s="result";r&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let l=i*2+a;n+=`
          localCoords = coords;
          if(localCoords[2] + ${a} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${a};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Ao():Ro(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function lg(e){let t=ot(),r=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return _h(e,r)}function cg(e){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return Mh(e,t)}function ug(e){let t=new Uint16Array([0,1,2,2,1,3]);return Bh(e,t)}function Fn(e,t,r,o,n,s){Uh(t,r);let i=Gh(e),a=e.TEXTURE_2D;return O(e,()=>e.bindTexture(a,i)),O(e,()=>e.texParameteri(a,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE)),O(e,()=>e.texParameteri(a,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),O(e,()=>e.texParameteri(a,e.TEXTURE_MIN_FILTER,e.NEAREST)),O(e,()=>e.texParameteri(a,e.TEXTURE_MAG_FILTER,e.NEAREST)),E().getNumber("WEBGL_VERSION")===1?O(e,()=>e.texImage2D(a,0,o,t,r,0,n,s,null)):O(e,()=>e.texStorage2D(a,1,o,t,r)),O(e,()=>e.bindTexture(e.TEXTURE_2D,null)),{texture:i,texShape:[r,t]}}function Qu(e){return e.internalFormatFloat}function pg(e,t,r,o){let[n,s]=Er(t,r);return Fn(e,n,s,Qu(o),o.textureFormatFloat,e.FLOAT)}function Ju(e){return e.internalFormatHalfFloat}function mg(e,t,r,o){let[n,s]=Er(t,r);return Fn(e,n,s,Ju(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function tp(e){return e.downloadTextureFormat}function fg(e,t,r,o){let[n,s]=Er(t,r);return Fn(e,n,s,tp(o),e.RGBA,e.UNSIGNED_BYTE)}function ep(e){return e.internalFormatPackedFloat}function dg(e,t,r,o){let[n,s]=we(t,r);return Fn(e,n,s,ep(o),e.RGBA,e.FLOAT)}function rp(e){return e.internalFormatPackedHalfFloat}function hg(e,t,r,o){let[n,s]=we(t,r);return Fn(e,n,s,rp(o),e.RGBA,o.textureTypeHalfFloat)}function gg(e,t,r){return O(e,()=>e.bindBuffer(e.ARRAY_BUFFER,r)),Xu(e,t,"clipSpacePos",r,3,20,0)&&Xu(e,t,"uv",r,2,20,12)}function xg(e,t,r,o,n,s){O(e,()=>e.bindTexture(e.TEXTURE_2D,t));let i,a,l;n instanceof Uint8Array?(i=new Uint8Array(r*o*4),a=e.UNSIGNED_BYTE,l=e.RGBA):(i=new Float32Array(r*o*4),a=e.FLOAT,l=s.internalFormatPackedFloat),i.set(n),E().getNumber("WEBGL_VERSION")===2?O(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,r,o,e.RGBA,a,i)):O(e,()=>e.texImage2D(e.TEXTURE_2D,0,l,r,o,0,e.RGBA,a,i)),O(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function bg(e,t,r){O(e,()=>e.bindTexture(e.TEXTURE_2D,t)),r.data instanceof Uint8Array?E().getNumber("WEBGL_VERSION")===2?O(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,e.RGBA,e.UNSIGNED_BYTE,r.data)):O(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,r.width,r.height,0,e.RGBA,e.UNSIGNED_BYTE,r.data)):E().getNumber("WEBGL_VERSION")===2?O(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r)):O(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r)),O(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function Cg(e,t,r,o){let n=e.createBuffer();O(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,n));let a=4*4*t*r;return O(e,()=>e.bufferData(e.PIXEL_PACK_BUFFER,a,e.STREAM_READ)),O(e,()=>e.readPixels(0,0,r,t,e.RGBA,e.FLOAT,0)),O(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,null)),n}function yg(e,t,r){let o=e,n=new Float32Array(r);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function wg(e,t,r,o){let[n,s]=Er(t,r),i=4,a=new Uint8Array(Ah(t*r,i));return O(e,()=>e.readPixels(0,0,n,s,o.downloadTextureFormat,e.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function vg(e,t,r,o,n,s,i,a){let l=e,c=new Float32Array(Dh(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,t),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,c),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),c}function Ig(e,t,r){let o=new Float32Array(t*r*4);return O(e,()=>e.readPixels(0,0,r,t,e.RGBA,e.FLOAT,o)),o}var Lo=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let r=E().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,Rh(r,t)):this.gl=Kt(r),t=this.gl,E().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>O(s,()=>s.createVertexArray()),this.bindVertexArray=i=>O(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>O(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>O(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>O(t,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>O(t,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>O(t,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>O(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),E().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=kn(this.gl,s),Yt(this.gl,i))this.textureHalfFloatExtension=kn(this.gl,i);else if(E().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Yt(this.gl,n))this.colorBufferHalfFloatExtension=kn(this.gl,n);else if(E().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Yt(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Yt(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=cg(this.gl),this.indexBuffer=ug(this.gl),this.framebuffer=Vh(this.gl),this.textureConfig=Nn(this.gl,this.textureHalfFloatExtension)}get debug(){return E().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;O(t,()=>t.finish()),O(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),O(t,()=>t.deleteFramebuffer(this.framebuffer)),O(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),O(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),O(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,r){return this.throwIfDisposed(),pg(this.gl,t,r,this.textureConfig)}createFloat16MatrixTexture(t,r){return this.throwIfDisposed(),mg(this.gl,t,r,this.textureConfig)}createUnsignedBytesMatrixTexture(t,r){return this.throwIfDisposed(),fg(this.gl,t,r,this.textureConfig)}uploadPixelDataToTexture(t,r){this.throwIfDisposed(),bg(this.gl,t,r)}uploadDenseMatrixToTexture(t,r,o,n){this.throwIfDisposed(),xg(this.gl,t,r,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,r){return this.throwIfDisposed(),hg(this.gl,t,r,this.textureConfig)}createPackedMatrixTexture(t,r){return this.throwIfDisposed(),dg(this.gl,t,r,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(ju(this.gl,this.framebuffer),this.outputTexture=null),O(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,r,o){return this.downloadMatrixDriver(t,()=>wg(this.gl,r,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,r,o,n,s,i){return vg(this.gl,t,r,o,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,r){return yg(this.gl,t,r)}createBufferFromTexture(t,r,o){this.bindTextureToFrameBuffer(t);let n=Cg(this.gl,r,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let r,o;if(E().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},r=s}else E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(r=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(r,E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:r,isFencePassed:o}}downloadMatrixFromPackedTexture(t,r,o){return this.downloadMatrixDriver(t,()=>Ig(this.gl,r,o))}createProgram(t){this.throwIfDisposed();let r=this.gl;this.vertexShader==null&&(this.vertexShader=lg(r));let o=Oh(r);O(r,()=>r.attachShader(o,this.vertexShader)),O(r,()=>r.attachShader(o,t)),Lh(r,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&$a(r,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let r=this.gl;O(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),gg(r,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(O(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&$a(this.gl,this.program),O(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,r,o=!0){return this.throwIfDisposed(),o?Wh(this.gl,t,r):zh(this.gl,t,r)}getAttributeLocation(t,r){return this.throwIfDisposed(),O(this.gl,()=>this.gl.getAttribLocation(t,r))}getUniformLocationNoThrow(t,r){return this.throwIfDisposed(),this.gl.getUniformLocation(t,r)}setInputMatrixTexture(t,r,o){this.throwIfDisposed(),this.throwIfNoProgram(),Kh(this.gl,t,r,o)}setOutputMatrixTexture(t,r,o){this.setOutputMatrixTextureDriver(t,o,r)}setOutputPackedMatrixTexture(t,r,o){this.throwIfDisposed();let[n,s]=we(r,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,r,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,r)}setOutputPackedMatrixWriteRegion(t,r,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&$a(this.gl,this.program),Rn(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let r=this.getVertexArray();console.assert(r===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}O(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),O(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=kn(this.gl,E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),r=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,r),r}endQuery(){if(E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let r=this.gl,o=this.getQueryTimerExtensionWebGL2();r.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,r){if(r===0)return null;if(r===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,r){if(r===0)return!0;if(r===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(r=>{this.addItemToPoll(()=>t.isFencePassed(),()=>r())})}pollItems(){let t=P$(this.itemsToPoll.map(r=>r.isDoneFn));for(let r=0;r<=t;++r){let{resolveFn:o}=this.itemsToPoll[r];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,r){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:r}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in E().platform&&(o=E().platform.setTimeoutCustom.bind(E().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Ea(this.gl,t,this.framebuffer),this.debug&&Rn(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Ea(this.gl,this.outputTexture,this.framebuffer),this.debug&&Rn(this.gl)):ju(this.gl,this.framebuffer)}downloadMatrixDriver(t,r){this.bindTextureToFrameBuffer(t);let o=r();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,r,o){this.throwIfDisposed();let n=this.gl;Ea(n,t,this.framebuffer),this.debug&&Rn(n),this.outputTexture=t,O(n,()=>n.viewport(0,0,r,o)),O(n,()=>n.scissor(0,0,r,o))}setOutputMatrixWriteRegionDriver(t,r,o,n){this.throwIfDisposed(),O(this.gl,()=>this.gl.scissor(t,r,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function P$(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var Ep={};Ue(Ep,{addImpl:()=>sp,bincountImpl:()=>$g,bincountReduceImpl:()=>Eg,bitwiseAndImpl:()=>ip,castImpl:()=>np,ceilImpl:()=>ap,concatImpl:()=>Ng,equalImpl:()=>lp,expImpl:()=>cp,expm1Impl:()=>up,floorDivImpl:()=>mp,floorImpl:()=>pp,gatherNdImpl:()=>kg,gatherV2Impl:()=>Rg,greaterEqualImpl:()=>dp,greaterImpl:()=>fp,lessEqualImpl:()=>gp,lessImpl:()=>hp,linSpaceImpl:()=>Ag,logImpl:()=>xp,maxImpl:()=>Dg,maximumImpl:()=>bp,minimumImpl:()=>Cp,multiplyImpl:()=>Pn,negImpl:()=>Fg,notEqualImpl:()=>yp,prodImpl:()=>Pg,raggedGatherImpl:()=>Lg,raggedRangeImpl:()=>Bg,raggedTensorToTensorImpl:()=>Vg,rangeImpl:()=>Wg,rsqrtImpl:()=>vp,scatterImpl:()=>zg,sigmoidImpl:()=>Kg,simpleAbsImpl:()=>Tg,sliceImpl:()=>Hg,sparseFillEmptyRowsImpl:()=>qg,sparseReshapeImpl:()=>Xg,sparseSegmentReductionImpl:()=>jg,sqrtImpl:()=>Yg,squaredDifferenceImpl:()=>Ip,staticRegexReplaceImpl:()=>Tp,stridedSliceImpl:()=>Zg,stringNGramsImpl:()=>Qg,stringSplitImpl:()=>Jg,stringToHashBucketFastImpl:()=>tx,subImpl:()=>$p,tileImpl:()=>ex,topKImpl:()=>ox,transposeImpl:()=>_g,uniqueImpl:()=>nx});function Oa(e,t){Array.isArray(e)||(e=[e]),e.forEach(r=>{r!=null&&b.assert(r.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function Tg(e){let t=new Float32Array(e.length);for(let r=0;r<e.length;++r)t[r]=Math.abs(e[r]);return t}function Q(e){return(t,r,o,n,s)=>{let i=T.assertAndGetBroadcastShape(t,r),a=i.length,l=b.computeStrides(i),c=b.sizeFromShape(i),u=b.getTypedArrayFromDType(s,c),p=t.length,m=r.length,f=b.computeStrides(t),d=b.computeStrides(r),g=T.getBroadcastDims(t,i),h=T.getBroadcastDims(r,i);if(g.length+h.length===0)for(let x=0;x<u.length;++x)u[x]=e(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let C=b.indexToLoc(x,a,l),S=C.slice(-p);g.forEach(F=>S[F]=0);let N=b.locToIndex(S,p,f),k=C.slice(-m);h.forEach(F=>k[F]=0);let A=b.locToIndex(k,m,d);u[x]=e(o[N],n[A])}return[u,i]}}function Mo(e){let{inputs:t,backend:r}=e,{real:o,imag:n}=t,s=r.data.get(o.dataId).values,i=r.data.get(n.dataId).values,a=r.makeTensorInfo(o.shape,"complex64"),l=r.data.get(a.dataId);return l.complexTensorInfos={real:r.makeTensorInfo(o.shape,"float32",s),imag:r.makeTensorInfo(n.shape,"float32",i)},a}function La(e,t,r="float32"){if(r==="complex64"){let n=La(e,t,"float32"),s=La(e,t,"float32");return Mo({inputs:{real:n,imag:s},backend:e})}let o=b.makeZerosTypedArray(b.sizeFromShape(t),r);return e.makeTensorInfo(t,r,o)}function op(e){let{inputs:t,backend:r}=e,{x:o}=t;return r.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Sg(e){let{inputs:t,backend:r}=e,{input:o}=t,n=r.data.get(o.dataId).complexTensorInfos.real,s=r.data.get(n.dataId).values;return r.makeTensorInfo(n.shape,n.dtype,s)}function np(e,t,r,o){if(o==="int32"){let n=Int32Array.from(e);return[t,"int32",n]}if(o==="bool"){let n=b.toTypedArray([0],r),[s,i]=Q((a,l)=>a!==l?1:0)(t,[],e,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${r} to ${o}`)}function _n(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return op({inputs:{x:n},backend:r});let u=La(r,n.shape,n.dtype),p=_n({inputs:{x:n},backend:r,attrs:{dtype:"float32"}}),m=Mo({inputs:{real:p,imag:u},backend:r});return r.disposeIntermediateTensorInfo(u),r.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let u=Sg({inputs:{input:n},backend:r}),p=_n({inputs:{x:u},backend:r,attrs:{dtype:s}});return r.disposeIntermediateTensorInfo(u),p}if(!b.hasEncodingLoss(n.dtype,s)){let u=op({inputs:{x:n},backend:r});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=r.data.get(n.dataId).values,[a,l,c]=np(i,n.shape,n.dtype,s);return r.makeTensorInfo(a,l,c)}function tt(e,t,r,o){return r==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;Oa([i,a],e);let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=i.dtype==="string"?T.fromUint8ToStringArray(c):c,m=i.dtype==="string"?T.fromUint8ToStringArray(u):u,f=o||i.dtype,[d,g]=t(i.shape,a.shape,p,m,f);return l.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let c=_n({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),u=l.data.get(c.dataId),p=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=l.data.get(p.dataId).values,d=l.data.get(m.dataId).values,g=_n({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),h=l.data.get(g.dataId),x=h.complexTensorInfos.real,C=h.complexTensorInfos.imag,S=l.data.get(x.dataId).values,N=l.data.get(C.dataId).values,[k,A,F]=r(i.shape,a.shape,f,d,S,N),_=l.makeTensorInfo(F,"float32",k),G=l.makeTensorInfo(F,"float32",A),U=Mo({inputs:{real:_,imag:G},backend:l});return l.disposeIntermediateTensorInfo(c),l.disposeIntermediateTensorInfo(g),l.disposeIntermediateTensorInfo(_),l.disposeIntermediateTensorInfo(G),U}else{let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=o||i.dtype,[m,f]=t(i.shape,a.shape,c,u,p);return l.makeTensorInfo(f,p,m)}}}function Bo(e){return(t,r,o,n,s,i)=>{let a=T.assertAndGetBroadcastShape(t,r),l=b.sizeFromShape(a),c=a.length,u=b.computeStrides(a),p=b.getTypedArrayFromDType("float32",l),m=b.getTypedArrayFromDType("float32",l),f=T.getBroadcastDims(t,a),d=T.getBroadcastDims(r,a),g=T.mergeRealAndImagArrays(o,n),h=T.mergeRealAndImagArrays(s,i),x=t.length,C=b.computeStrides(t),S=r.length,N=b.computeStrides(r);if(f.length+d.length===0)for(let k=0;k<p.length;k++){let A=k%g.length,F=k%h.length,_=e(g[A*2],g[A*2+1],h[F*2],h[F*2+1]);p[k]=_.real,m[k]=_.imag}else for(let k=0;k<p.length;k++){let A=b.indexToLoc(k,c,u),F=A.slice(-x);f.forEach(X=>F[X]=0);let _=b.locToIndex(F,x,C),G=A.slice(-S);d.forEach(X=>G[X]=0);let U=b.locToIndex(G,S,N),K=e(g[_*2],g[_*2+1],h[U*2],h[U*2+1]);p[k]=K.real,m[k]=K.imag}return[p,m,a]}}var sp=Q(((e,t)=>e+t)),O$=Bo(((e,t,r,o)=>({real:e+r,imag:t+o}))),hY=tt("Add",sp,O$);function $g(e,t,r,o,n){let s=b.sizeFromShape(o),i=b.makeZerosTypedArray(n,r);for(let a=0;a<e.length;a++){let l=e[a];if(l<0)throw new Error("Input x must be non-negative!");l>=n||(s>0?i[l]+=t[a]:i[l]+=1)}return i}function Eg(e,t,r,o=!1){let n=e.shape[0],s=e.shape[1],i=Z([n,r],t.dtype);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=e.get(a,l);if(c<0)throw new Error("Input x must be non-negative!");c>=r||(o?i.set(1,a,c):t.size>0?i.set(i.get(a,c)+t.get(a,l),a,c):i.set(i.get(a,c)+1,a,c))}return i}var ip=Q(((e,t)=>e&t)),vY=tt(us,ip);function xt(e){return(t,r,o)=>{let n=b.getArrayFromDType(r,t.length);for(let s=0;s<t.length;++s)n[s]=e(t[s],o);return n}}function Ma(e,t,r){let o=xt(t);return _t(e,o,r)}function _t(e,t,r){return({inputs:o,attrs:n,backend:s})=>{let{x:i}=o;Oa(i,e);let a=s,l=a.data.get(i.dataId).values,c;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");c=T.fromUint8ToStringArray(l)}else c=l;let u=r||i.dtype,p=t(c,u,n);return a.makeTensorInfo(i.shape,u,p)}}var ap=xt(e=>Math.ceil(e)),FY=_t(Xr,ap);function Ng(e,t,r,o){let n=b.getArrayFromDType(r,b.sizeFromShape(t));if(o&&r!=="string"){let s=0;e.forEach(i=>{let a=b.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;e.forEach(i=>{let a=r==="string"?T.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let c=0;c<i.shape[0];++c){let u=c*t[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[l++]}s+=i.shape[1]})}return n}var lp=Q((e,t)=>e===t?1:0),GY=tt(jr,lp,null,"bool");var cp=xt(e=>Math.exp(e)),KY=_t("Exp",cp,"float32");var up=xt(e=>Math.expm1(e)),YY=_t(Yr,up);var pp=xt(e=>Math.floor(e)),e7=_t(Zr,pp);var mp=Q((e,t)=>Math.floor(e/t)),i7=tt(Qr,mp,null,"int32");function kg(e,t,r,o,n,s,i,a,l){let c=Z([o,s],r);for(let u=0;u<o;u++){let p=[],m=0;for(let f=0;f<n;f++){let d=e[u*n+f];m+=d*i[f],p.push(d)}if(m<0||m>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let f=0;f<s;f++)c.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return c}function Rg(e,t,r){let o=Z(r,e.dtype);for(let n=0;n<o.size;++n){let i=o.indexToLoc(n).slice(),a=i[0],l=i[2],c=t.locToIndex([a,l]);i[2]=t.values[c];let u=e.locToIndex(i);0<=u&&u<e.values.length&&(o.values[n]=e.values[u])}return o}var fp=Q((e,t)=>e>t?1:0),h7=tt(Jr,fp,null,"bool");var dp=Q((e,t)=>e>=t?1:0),y7=tt(to,dp,null,"bool");var hp=Q((e,t)=>e<t?1:0),S7=tt(eo,hp,null,"bool");var gp=Q((e,t)=>e<=t?1:0),R7=tt(ro,gp,null,"bool");function Ag(e,t,r){let o=(t-e)/(r-1),n=b.makeZerosTypedArray(r,"float32");n[0]=e;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var xp=xt(e=>Math.log(e)),L7=_t("Log",xp);function Dg(e,t,r,o){let n=b.getTypedArrayFromDType(o,b.sizeFromShape(r));for(let s=0;s<n.length;++s){let i=s*t,a=e[i];for(let l=0;l<t;++l){let c=e[i+l];(Number.isNaN(c)||c>a)&&(a=c)}n[s]=a}return n}var bp=Q(((e,t)=>Math.max(e,t))),z7=tt(oo,bp);var Cp=Q(((e,t)=>Math.min(e,t))),j7=tt(no,Cp);var Pn=Q(((e,t)=>e*t)),L$=Bo(((e,t,r,o)=>({real:e*r-t*o,imag:e*o+t*r}))),tZ=tt(so,Pn,L$);function Fg(e,t,r){let o=b.createScalarValue(-1,r);return Pn([],t,o,e,r)}var yp=Q(((e,t)=>e!==t?1:0)),lZ=tt(io,yp,null,"bool");function _g(e,t,r,o,n){let s=t.length,i=b.sizeFromShape(t),a=b.computeStrides(t),l=b.computeStrides(n),c=b.getTypedArrayFromDType(r,b.sizeFromShape(n));for(let u=0;u<i;++u){let p=b.indexToLoc(u,s,a),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[o[d]];let f=b.locToIndex(m,s,l);c[f]=e[u]}return c}function Pg(e,t,r,o){let[n,s]=T.computeOutAndReduceShapes(e,o),i=St(t,"int32"),a=b.makeZerosTypedArray(b.sizeFromShape(n),i),l=b.sizeFromShape(s);for(let c=0;c<a.length;++c){let u=c*l,p=1;for(let m=0;m<l;++m)p*=r[u+m];a[c]=p}return{outVals:a,outShape:n,outDtype:i}}function M$(e,t,r){e.forEach((o,n)=>{if(o<0||o>=r){let s=b.indexToLoc(n,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${r})`)}})}function B$(e,t){for(let r=0;r<e.length;++r){let o=e[r],n=r===e.length-1?t:e[r+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function G$(e,t,r,o){let n=[],s=0,i=t.length-1+r.length,a=new Array(i).fill(null).map(()=>[0]);B$(r,o);let l=1;for(let c=0;c<t.length-1;++c){l*=t[c];let u=t[c+1];for(let p=1;p<l+1;++p)a[c].push(p*u)}for(let c=0;c<e.length;++c){let u=e[c],p=e[c]+1;for(let m=0;m<r.length;++m){let f=r[m],d=m+t.length-1;if(d>=0){let g=a[d],h=g[g.length-1]-f[u];for(let x=u;x<p;++x)a[d].push(f[x+1]+h)}u=f[u],p=f[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function U$(e){let t=[];for(let r=0;r<e.length;++r){let o=e[r].length,n=b.getArrayFromDType("int32",o);t.push(n),e[r].forEach((s,i)=>n[i]=s)}return t}function Og(e,t){let r=e.slice(0,t);for(;r.length<t;)r.push(1);for(let o=t;o<e.length;o++)r[t-1]*=e[o];return r}function V$(e,t,r,o,n,s){let i=Og(t,2)[1],a=Og(s,2)[1],l=0;for(let c of r)for(let u=c[0];u<c[1];++u){for(let p=0;p<o;++p)n[l*a+p]=e[u*i+p];++l}}function W$(e,t,r,o,n){let s=t.slice();s[0]=n;let i=b.getArrayFromDType(r,b.sizeFromShape(s)),a=e.length,l=a===0?0:a/t[0];return V$(e,t,o,l,i,s),[i,s]}function Lg(e,t,r,o,n,s,i,a){if(e.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let l=t[0][0]-1;if(M$(s,i,l),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:p,numValues:m}=G$(s,i,e,c),f=U$(u),d=W$(r,o,n,p,m);return[f,d[0],d[1]]}var Mg=2147483647;function Bg(e,t,r,o,n,s,i){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=t.length===0,l=n.length===0,c=i.length===0,u=[];a||u.push(t[0]),l||u.push(n[0]),c||u.push(i[0]);for(let h=1;h<u.length;++h)if(u[h]!==u[h-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],m=b.getArrayFromDType("int32",p+1);m[0]=0;for(let h=0;h<p;++h){let x=a?e[0]:e[h],C=l?o[0]:o[h],S=c?s[0]:s[h];if(S===0)throw new Error("Requires delta != 0");let N;if(S>0&&C<x||S<0&&C>x)N=0;else if(N=Math.ceil(Math.abs((C-x)/S)),N>Mg)throw new Error(`Requires ((limit - start) / delta) <= ${Mg}`);m[h+1]=m[h]+N}let f=m[p],d=b.getArrayFromDType(r,f),g=0;for(let h=0;h<p;++h){let x=m[h+1]-m[h],C=a?e[0]:e[h],S=c?s[0]:s[h];for(let N=0;N<x;++N)d[g++]=C,C+=S}return[m,d]}var re=T.RowPartitionType,wp=class e{constructor(t,r,o,n,s,i,a,l,c,u){this.shape=t,this.shapeShape=r,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=l,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=T.getRowPartitionTypesHelper(u),this.raggedRank=T.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===re.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===re.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let r=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case re.VALUE_ROWIDS:return e.getMaxWidthValueRowID(r);case re.ROW_SPLITS:return e.getMaxWidthRowSplit(r);default:throw new Error(`Cannot handle partition type ${re[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let r=t.length;if(r===0||r===1)return 0;let o=0;for(let n=0;n<r-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let r=t.length;if(r===0)return 0;let o=0,n=t[0],s=0;for(let i=1;i<r;++i){let a=t[i];a!==n&&(n=a,s=Math.max(i-o,s),o=i)}return Math.max(r-o,s)}tensorShapeFromTensor(t,r,o=!0){if(r.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return Ug(t,o)}calculateOutputSize(t){let r=this.valuesShape,o=this.defaultValueShape;T.validateDefaultValueShape(o,r);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=T.combineRaggedTensorToTensorShapes(this.raggedRank,n,r);i[0]<0&&(i[0]=t);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(t,r,o){let n=Math.min(t,o),s=[],i=0;for(let a=0;a<n;++a,i+=r)s.push(i);for(let a=n;a<t;++a)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,r,o,n){let s=t.length,i=[];for(let a=0;a<s-1;++a){let l=t[a+1]-t[a],c=Math.min(n,l),u=r[a];u===-1&&(c=0);for(let p=0;p<c;++p)i.push(u),u+=o;for(let p=0;p<l-c;++p)i.push(-1)}if(s>0&&i.length!==t[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(t,r,o,n){let s=t.length,i=[];if(s===0)return[];let a=0,l=t[0];if(l>=r.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${r.length}`);let c=r[l];i.push(c);for(let u=1;u<s;++u){let p=t[u];if(p===l)c>=0&&(++a,a<n?c+=o:c=-1);else{if(a=0,l=p,p>=r.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${r.length}`);c=r[p]}i.push(c)}if(i.length!==t.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(t,r,o,n){let s=this.getRowPartitionTensor(t),i=this.getRowPartitionTypeByDimension(t);switch(i){case re.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,r,o,n);case re.ROW_SPLITS:if(s.length-1>r.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${r.length}`);return this.calculateOutputIndexRowSplit(s,r,o,n);default:throw new Error(`Unsupported partition type: ${re[i]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let r=this.rowPartitionTypes[0];switch(r){case re.FIRST_DIM_SIZE:return t[0];case re.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case re.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${re[r]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let r=this.getFirstDimensionSize(),o=this.calculateOutputSize(r),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let l=n.length-2;l>=0;--l)n[l]=n[l+1]*o[l+1];let s=Ug(o,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*o[0]>0){let l=this.calculateFirstParentOutputIndex(r,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)l=this.calculateOutputIndex(c-1,l,n[c],o[c]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(t,r,o,n){if(o.length===0)return;let s=this.values,i=o,a=n.slice();a=a.slice(t+1);let l=b.sizeFromShape(a),c=r.length,u=this.defaultValue;if(u.length!==l&&u.length!==1){let d=this.defaultValueShape;j(()=>{let g=D(u,d);u=Ae(g,a).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=c;++d){let g=d<c?r[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(p*l),x=i.subarray(m*l),C=(f-m)*l;Gg(x,h,C)}if(d>=c){let h=o.length;g=Math.floor(h/l)}if(g>f)if(this.defaultValue.length===1)i.subarray(f*l,g*l).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=i.slice(f*l);Gg(h,u,l),++f}g<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function Gg(e,t,r){for(let o=0;o<r;o++)e[o]=t[o]}function Ug(e,t){let r=[];for(let o of e){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}r.push(o)}return r}function Vg(e,t,r,o,n,s,i,a,l,c){return new wp(e,t,r,o,n,s,i,a,l,c).compute()}function Wg(e,t,r,o){let n=e===t,s=e<t&&r<0,i=t<e&&r>1;if(n||s||i)return b.makeZerosTypedArray(0,o);let a=Math.abs(Math.ceil((t-e)/r)),l=b.makeZerosTypedArray(a,o);t<e&&r===1&&(r=-1),l[0]=e;for(let c=1;c<l.length;c++)l[c]=l[c-1]+r;return l}var vp=xt(e=>1/Math.sqrt(e)),SZ=_t(ao,vp);function zg(e,t,r,o,n,s,i,a,l,c){let u=[o/n,n],p=e.values,m=t.values;if(o===0)return Z(r,t.dtype);let f=l instanceof he?l:Z(u,t.dtype);typeof l=="string"||typeof l=="number"?f.values.fill(l):typeof l=="boolean"&&f.values.fill(+l);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<i;x++){let C=p[d*i+x];g.push(C),h+=C*a[x]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${r}`);for(let x=0;x<n;x++)c?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var Kg=xt(e=>1/(1+Math.exp(-e))),DZ=Ma(lo,e=>1/(1+Math.exp(-e)));function Hg(e,t,r,o,n){let s=Ft.isSliceContinous(o,t,r),i=b.sizeFromShape(r),a=b.computeStrides(o);if(s){let p=Ft.computeFlatOffset(t,a);return n==="string"?e.slice(p,p+i):e.subarray(p,p+i)}let l=n==="string"?T.fromUint8ToStringArray(e):e,c=Z(o,n,l),u=Z(r,n);for(let p=0;p<u.size;++p){let m=u.indexToLoc(p),f=m.map((d,g)=>d+t[g]);u.set(c.get(...f),...m)}return n==="string"?T.fromStringArrayToUint8(u.values):u.values}function qg(e,t,r,o,n,s,i){let a=t[0],l=s[0],c=new Array(l),u=new Array(a),p=t[1];if(l===0){if(a!==0)throw new Error(T.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let h=b.getArrayFromDType(r,0),x=b.getArrayFromDType(n,0);return[h,[0,p],x,c,u]}let m=!0,f=0,d=new Array(l).fill(0);for(let h=0;h<a;++h){let x=e[h*p];if(x<0)throw new Error(T.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=l)throw new Error(T.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,l));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<l;++h){let x=d[h]===0;c[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=e,x=o;for(let C=0;C<a;++C)u[C]=C;return[h,[a,p],x,c,u]}else{let h=d[l-1],x=b.getArrayFromDType(r,h*p),C=b.getArrayFromDType(n,h),S=new Array(l).fill(0);for(let N=0;N<a;++N){let k=e[N*p],A=S[k],F=(k===0?0:d[k-1])+A;S[k]++;for(let _=0;_<p;++_)x[F*p+_]=e[N*p+_];C[F]=o[N],u[N]=F}for(let N=0;N<l;++N)if(S[N]===0){let A=N===0?0:d[N-1];x[A*p+0]=N;for(let F=1;F<p;++F)x[A*p+F]=0;C[A]=i}return[x,[h,p],C,c,u]}}function Xg(e,t,r,o,n){let s=b.sizeFromShape(o),i=t[0],a=n.length,l=[],c=1,u=-1;for(let h=0;h<a;++h){let x=n[h];if(x===-1){if(u!==-1)throw new Error(T.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,h));u=h,l.push(1)}else{if(x<0)throw new Error(T.getSparseReshapeNegativeOutputDimErrorMessage(h,x));c*=x,l.push(x)}}if(u!==-1){if(c<=0)throw new Error(T.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/c);if(c*h!==s)throw new Error(T.getSparseReshapeInputOutputMultipleErrorMessage(o,l));l[u]=h}if(b.sizeFromShape(l)!==s)throw new Error(T.getSparseReshapeInputOutputMismatchErrorMessage(o,l));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*o[h+1]}let d=[];if(a>0){d[a-1]=1;for(let h=a-2;h>=0;--h)d[h]=d[h+1]*l[h+1]}let g=b.getArrayFromDType(r,i*a);for(let h=0;h<i;++h){let x=0;for(let C=0;C<m;++C)x+=e[h*m+C]*f[C];for(let C=0;C<a;++C)g[h*a+C]=Math.trunc(x/d[C]),x%=d[C]}return[g,[i,a],l]}function jg(e,t,r,o,n,s=!1,i=0){let a=o.length,l=[t[0],e.length/t[0]],c=l[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((S,N)=>S*N,1),d=b.getArrayFromDType(r,f);if(a===0)return p>0&&d.fill(i),[d,m];if(p<=0)throw new Error(T.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,C=n[g];for(;;){let S=0;if(h<a){if(S=n[h],C===S){++h;continue}if(C>=S)throw new Error(T.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(C<0||C>=p)throw new Error(T.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(C,p));C>x&&d.fill(i,x*c,C*c);for(let N=g;N<h;++N){let k=o[N];if(k<0||k>=l[0])throw new Error(T.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(N,o[N],l[0]));for(let A=0;A<c;A++)d[C*c+A]+=e[k*c+A]}if(s)for(let N=0;N<c;N++)d[C*c+N]/=h-g;if(g=h,++h,x=C+1,C=S,h>a)break}return x<p&&d.fill(i,x*c,p*c),[d,m]}var Yg=xt(e=>Math.sqrt(e)),KZ=Ma(co,e=>Math.sqrt(e));var Ip=Q(((e,t)=>{let r=e-t;return r*r})),YZ=tt(uo,Ip);var Tp=xt((e,t)=>{let{pattern:r,replaceGlobal:o,rewrite:n}=t;return e.replace(new RegExp(r,o?"g":""),n)}),eQ=_t(di,Tp);function Zg(e,t,r,o){let n=Z(e,t.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let l=0;l<a.length;l++)a[l]=i[l]*r[l]+o[l];n.set(t.get(...a),...i)}return n}var Sp=class{constructor(t,r,o,n,s,i){this.separator=b.encodeString(t),this.nGramWidths=r,this.leftPad=b.encodeString(o),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,r){let o=this.getPadWidth(r);return Math.max(0,t+2*o-r+1)}createNGrams(t,r,o,n,s,i){for(let a=0;a<s;++a){let l=this.getPadWidth(i),c=Math.max(0,l-a),u=Math.max(0,l-(s-(a+1))),p=i-(c+u),m=r+(c>0?0:a-l),f=0;f+=c*this.leftPad.length;for(let C=0;C<p;++C)f+=t[m+C].length;f+=u*this.rightPad.length;let d=c+u+p-1;f+=d*this.separator.length,o[n+a]=new Uint8Array(f);let g=o[n+a],h=0,x=C=>C.forEach(S=>g[h++]=S);for(let C=0;C<c;++C)x(this.leftPad),x(this.separator);for(let C=0;C<p-1;++C)x(t[m+C]),x(this.separator);if(p>0){x(t[m+p-1]);for(let C=0;C<u;++C)x(this.separator),x(this.rightPad)}else{for(let C=0;C<u-1;++C)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,r){let o=t.length,n=r.length;if(n>0){let l=r[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let c=1;c<n;++c){let u=r[c]>=l;if(u=u&&r[c]<=o,!u)throw new Error(`Invalid split value ${r[c]}, must be in [${l}, ${o}]`);l=r[c]}if(l!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${l}`)}let s=n-1,i=b.getArrayFromDType("int32",n);if(o===0||n===0){let l=new Array(o);for(let c=0;c<=s;++c)i[c]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let c=r[l]-r[l-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(c,p)}),this.preserveShort&&c>0&&u===0&&(u=1),i[l]=i[l-1]+u}let a=new Array(i[s]);for(let l=0;l<s;++l){let c=r[l],u=i[l];if(this.nGramWidths.forEach(p=>{let m=r[l+1]-r[l],f=this.getNumNGrams(m,p);this.createNGrams(t,c,a,u,f,p),u+=f}),this.preserveShort&&u===i[l]){let p=r[l+1]-r[l];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,c,a,u,1,m)}}return[a,i]}};function Qg(e,t,r,o,n,s,i,a){return new Sp(r,o,n,s,i,a).compute(e,t)}function z$(e,t,r,o){if(!e.length)return;if(t.length===0){for(let s=0;s<e.length;++s)o.push(e.subarray(s,s+1));return}if(t.length===1){let s=t[0],i=e.indexOf(s);for(;i!==-1;){let a=e.subarray(0,i);(!r||a.length!==0)&&o.push(a),e=e.subarray(i+1),i=e.indexOf(s)}(!r||e.length!==0)&&o.push(e);return}let n=0;for(let s=0;s<e.length+1;s++)if(s===e.length||t.indexOf(e[s])!==-1){let i=e.subarray(n,s);(!r||i.length!==0)&&o.push(i),n=s+1}}function Jg(e,t,r){let o=e.length,n=[],s=0,i=0,a=new Array(o);for(let m=0;m<o;++m){let f=n.length;z$(e[m],t,r,n);let d=n.length-f;a[m]=d,s+=d,i=Math.max(i,d)}let l=b.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,i],p=0;for(let m=0;m<o;++m)for(let f=0;f<a[m];++f)l[p*2]=m,l[p*2+1]=f,c[p]=n[p],++p;return[l,c,u]}function tx(e,t){let r=b.getArrayFromDType("int32",e.length);for(let o=0;o<e.length;++o)r[o]=b.fingerPrint64(e[o]).modulo(t).getLowBitsUnsigned();return r}var $p=Q(((e,t)=>e-t)),K$=Bo(((e,t,r,o)=>({real:e-r,imag:t-o}))),dQ=tt("Sub",$p,K$);function ex(e,t){let r=new Array(e.rank);for(let n=0;n<r.length;n++)r[n]=e.shape[n]*t[n];let o=Z(r,e.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),i=new Array(e.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%e.shape[l];let a=e.locToIndex(i);o.values[n]=e.values[a]}return o}var On=(e,t)=>{let r=t.value-e.value;return r===0?e.index-t.index:r};function rx(e,t,r=0,o=e.length-1){for(;o>r;){if(o-r>600){let a=o-r+1,l=t-r+1,c=Math.log(a),u=.5*Math.exp(2*c/3),p=.5*Math.sqrt(c*u*(a-u)/a)*Math.sign(l-a/2),m=Math.max(r,Math.floor(t-l*u/a+p)),f=Math.min(o,Math.floor(t+(a-l)*u/a+p));rx(e,t,m,f)}let n=e[t],s=r,i=o;for(b.swap(e,r,t),On(e[o],n)>0&&b.swap(e,r,o);s<i;){for(b.swap(e,s,i),s++,i--;On(e[s],n)<0;)s=s+1;for(;On(e[i],n)>0;)i=i-1}On(e[r],n)===0?b.swap(e,r,i):(i=i+1,b.swap(e,i,o)),i<=t&&(r=i+1),t<=i&&(o=i-1)}}function ox(e,t,r,o,n){let s=t[t.length-1],[i,a]=[e.length/s,s],l=b.getTypedArrayFromDType(r,i*o),c=b.getTypedArrayFromDType("int32",i*o);for(let p=0;p<i;p++){let m=p*a,f=e.subarray(m,m+a),d=new Array(f.length);f.forEach((C,S)=>d[S]={value:C,index:S}),o<d.length&&(rx(d,o),d=d.slice(0,o)),n&&d.sort(On);let g=p*o,h=l.subarray(g,g+o),x=c.subarray(g,g+o);for(let C=0;C<o;C++)h[C]=d[C].value,x[C]=d[C].index}let u=t.slice();return u[u.length-1]=o,[Z(u,r,l),Z(u,"int32",c)]}function nx(e,t,r,o){let n=b.parseAxisParam(t,r)[0],s=[1,r[0],1];for(let d=0;d<n;d++)s[0]*=r[d];s[1]=r[n];for(let d=n+1;d<r.length;d++)s[2]*=r[d];let i=new Map,a=new Int32Array(r[n]),l=new he(s,o,e),c=[],u=s[0]===1&&s[2]===1;for(let d=0;d<r[n];d++){let g;if(u)g=e[d].toString();else{let x=[];for(let C=0;C<s[0];C++)for(let S=0;S<s[2];S++)x.push(l.get(C,d,S));g=x.join(",")}let h=i.get(g);if(h!=null)a[d]=h;else{let x=i.size;i.set(g,x),a[d]=x,c.push(d)}}let p=s.slice();p[1]=i.size;let m=new he(p,o);c.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(l.get(h,d,x),h,g,x)});let f=r.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:a}}var{addImpl:sx,bincountImpl:Ba,bincountReduceImpl:ix,bitwiseAndImpl:ax,castImpl:lx,ceilImpl:cx,concatImpl:ux,equalImpl:px,expImpl:mx,expm1Impl:fx,floorImpl:dx,gatherNdImpl:hx,gatherV2Impl:gx,greaterImpl:xx,greaterEqualImpl:bx,lessImpl:Cx,lessEqualImpl:yx,linSpaceImpl:wx,logImpl:vx,maxImpl:Ix,maximumImpl:Tx,minimumImpl:Sx,multiplyImpl:$x,negImpl:Ex,notEqualImpl:Nx,prodImpl:kx,raggedGatherImpl:Rx,raggedRangeImpl:Ax,raggedTensorToTensorImpl:Dx,rangeImpl:Fx,rsqrtImpl:_x,scatterImpl:Px,sigmoidImpl:Ox,simpleAbsImpl:Ga,sliceImpl:Lx,sparseFillEmptyRowsImpl:Mx,sparseReshapeImpl:Bx,sparseSegmentReductionImpl:Ua,sqrtImpl:Gx,staticRegexReplaceImpl:Ux,stridedSliceImpl:Vx,stringNGramsImpl:Wx,stringSplitImpl:zx,stringToHashBucketFastImpl:Kx,subImpl:Hx,tileImpl:qx,topKImpl:Xx,transposeImpl:Ar,uniqueImpl:jx}=Ep;function Np(e,t){return["x","y","z","w","u","v"].slice(0,t).map(r=>`${e}.${r}`)}function it(e,t){return t===1?[e]:Np(e,t)}function Yx(e,t){if(e===1)return"rc";let r="";for(let o=0;o<e;o++)r+=t[o],o<e-1&&(r+=",");return r}var Va=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Y(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let r=it("rc",this.rank),o=V(this.rank),n=this.getOutOfBoundsCondition(r),s=this.getSetup(r),i=this.getOutput(r);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(t){let r=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${t[t.length-1-i]},`+s;r.push(s)}return r}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let r="";for(let o=this.rank-2;o<this.rank;o++)r+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(r+="||");return r}getSetup(t){if(this.rank===1)return"";let r=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${r[0]};
      int c = ${r[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let r=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${r[0]}),
            cEdge ? 0. : getA(${r[1]}),
            rEdge ? 0. : getA(${r[2]}),
            rEdge || cEdge ? 0. : getA(${r[3]})`}};var Go=class{constructor(t,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${H$(r,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Ao():Ro(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function H$(e,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?Jh(["r","c","d"],"inputShape"):ue(["r","c","d"],e)}
      return ivec3(r, c, d);
    }
  `}var Wa=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,r,o){let n=Qx(r,o),s=Jx(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=Zx(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let a;return n===Ct.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Ct.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Ct.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Ct.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Ct.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(t,r,o,n){if(this.freeTextures==null)return;let s=Qx(o,n),i=Jx(r,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=Zx(r,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),l=E().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(t),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let c=this.usedTextures[i],u=c&&c.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c[u]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let r=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*r)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(r=>{this.gpgpu.deleteMatrixTexture(r.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(r=>{this.gpgpu.deleteMatrixTexture(r.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function q$(e,t){let r=e;if(t===r.R32F)return 4;if(t===r.R16F)return 2;if(t===r.RGBA32F)return 16;if(t===e.RGBA)return 16;if(t===r.RGBA16F)return 8;if(t===r.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function Zx(e,t,r,o,n){let s=X$(t,o),i;if(n){let[l,c]=we(e[0],e[1]);i=l*c}else{let[l,c]=Er(e[0],e[1]);i=l*c}let a=q$(r,s);return i*a}function X$(e,t){switch(e){case Ct.PACKED_2X2_FLOAT32:return ep(t);case Ct.PACKED_2X2_FLOAT16:return rp(t);case Ct.UNPACKED_FLOAT32:return Qu(t);case Ct.UNPACKED_FLOAT16:return Ju(t);case Ct.PACKED_4X1_UNSIGNED_BYTE:return tp(t);default:throw new Error(`Unknown physical texture type ${e}`)}}function j$(e){return E().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?e?Ct.PACKED_2X2_FLOAT32:Ct.UNPACKED_FLOAT32:e?Ct.PACKED_2X2_FLOAT16:Ct.UNPACKED_FLOAT16}function Qx(e,t){if(e===vt.UPLOAD)return Ct.PACKED_2X2_FLOAT32;if(e===vt.RENDER||e==null)return j$(t);if(e===vt.DOWNLOAD||e===vt.PIXELS)return Ct.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${e}`)}function Jx(e,t,r){return`${e[0]}_${e[1]}_${t}_${r}`}var yt=class{constructor(t,r){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${r}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},mt="if (isnan(x)) return x;",tb="return x;",kp="return abs(x);";var eb="return (x >= 0.0) ? x : (exp(x) - 1.0);",rb=mt+`
  return (x < 0.0) ? 0.0 : x;
`,ob=mt+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,Ie="return x;",nb="return 1.0 / (1.0 + exp(-1.0 * x));";var ib="return x;",ab=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,lb=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cb=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,ub="return 1.0 / (1.0 + exp(-1.0 * x));",Pt=class{constructor(t,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${r}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var za=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length);let r=t.length,o=it("rc",r),n=V(r),s=Yx(r,o),i=o.slice(-2),a=r<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var Z$=ye.whereImpl,Q$=1e-7,J$=1e-4,Ka={};function tE(e){return e in Ka||(Ka[e]={}),Ka[e]}var eE=E().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),rE=600;function oE(){return E().global.screen==null?1024:E().global.screen.height*E().global.screen.width*window.devicePixelRatio*rE/1024/1024}var Ln=class e extends er{nextDataId(){return e.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!E().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let r;if(t!=null){if(t instanceof Lo)r=t;else{let o=Kt(E().getNumber("WEBGL_VERSION"),t);r=new Lo(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Kt(E().getNumber("WEBGL_VERSION"));r=new Lo(o),this.binaryCache=tE(E().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=r,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Wa(this.gpgpu),this.numMBBeforeWarning=oE(),this.texData=new Yo(this,Ne())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,r,o,n,s,i){let a=this.makeTensorInfo(r,o),l=this.texData.get(a.dataId);l.isPacked=!1,l.texture={texture:t,texShape:[n,s]},l.texShape=[n,s];let c=An(r),u=new Dn(c,!1,i),p=this.runWebGLProgram(u,[a],o,[[n,s]]);return p.shape=r,l.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(t,r,o){if((E().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||E().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:r,dtype:o,values:t,usage:vt.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let r=this.texData.get(t);r.refCount++}decRef(t){if(this.texData.has(t)){let r=this.texData.get(t);r.refCount--}}move(t,r,o,n,s){if(E().getBool("DEBUG")&&this.checkNumericalProblems(r),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:r,usage:vt.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let r=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:l}=r;if(i!=null){let m;l?m=new Pt(a,Ie):m=new yt(a,Ie);let f=this.runWebGLProgram(m,[{dataId:t,shape:a,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=b.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=T.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return c&&(this.downloadWaitMs+=b.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let r=this.texData.get(t),{values:o,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:l}=r;if(s!=null){let d;l?d=new Pt(n,Ie):d=new yt(n,Ie);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:i}],i),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(E().getBool("DEBUG")&&!E().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&E().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(i!=="complex64"&&E().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(d.texture.texture,...En(n))}this.pendingRead.set(t,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let d=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),g=d[0],h=d[1];p=T.mergeRealAndImagArrays(g,h)}else if(c==null)p=this.getValuesFromTexture(t);else{let d=b.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(c,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let d=this.gpgpu.gl;O(d,()=>d.deleteBuffer(c))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&Ne().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,r={}){let o=this.texData.get(t),{values:n,shape:s,slice:i,dtype:a,isPacked:l,texture:c}=o;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let f;l?f=new Pt(s,Ie):f=new yt(s,Ie);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:a}],a),g=this.readToGPU(d,r);return this.disposeIntermediateTensorInfo(d),g}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,r.customTexShape),p=Ne().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let r=this.readSync(t.dataId);if(t.dtype==="string")try{let o=r.map(n=>b.decodeString(n));return Z(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return Z(t.shape,t.dtype,r)}checkNumericalProblems(t){if(t!=null)for(let r=0;r<t.length;r++){let o=t[r];if(!Fh(o))throw E().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:r,dtype:o,isPacked:n}=this.texData.get(t),s=b.sizeFromShape(r);if(E().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...En(r)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let i=E().getBool("WEBGL_PACK")&&n===!0,a=i?An(r):r,l=i?new _a(a):new Fa(a),c=this.runWebGLProgram(l,[{shape:a,dtype:o,dataId:t}],"float32"),u=this.texData.get(c.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),p}timerAvailable(){return E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let r=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=r,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);a.kernelMs=b.sum(l),a.getExtraProfileInfo=()=>l.map((c,u)=>({name:i[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(E().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let r=t;return r.endMs-r.startMs}disposeData(t,r=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(r?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!r&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,r),this.disposeData(o.imag.dataId,r)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:r,dtype:o,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(t),l=a&&a.origDataId||t,c=this.dataRefCount.get(l);c>1?this.dataRefCount.set(l,c-1):(this.dataRefCount.delete(l),r!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(r,n,s,i)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,r=eE){return E().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&b.sizeFromShape(o.shape)<r)}getGPGPUContext(){return this.gpgpu}where(t){T.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let r=t.dataSync();return Z$(t.shape,r)}packedUnaryOp(t,r,o){let n=new Pt(t.shape,r),s=this.compileAndRun(n,[t],o);return Ne().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Ga(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(E().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,kp,t.dtype);let r=new yt(t.shape,kp),o=this.compileAndRun(r,[t]);return Ne().makeTensorFromTensorInfo(o)}makeTensorInfo(t,r,o){let n;if(r==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,t,r)}else n=this.write(o,t,r);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:r}}makeOutput(t,r,o){return Ne().makeTensorFromTensorInfo(this.makeTensorInfo(t,r,o),this)}unpackTensor(t){let r=new za(t.shape);return this.runWebGLProgram(r,[t],t.dtype)}packTensor(t){let r=new Va(t.shape);return this.runWebGLProgram(r,[t],t.dtype,null,!0)}packedReshape(t,r){let o=[Ye(t.shape),...Ze(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Ye(r),...Ze(r)],i=new Go(s,o),a=!0,l=[o],c=this.runWebGLProgram(i,[n],t.dtype,l,a);return{dataId:c.dataId,shape:r,dtype:c.dtype}}decode(t,r){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:i}=o;if(r!=null){let m=b.sizeFromShape(s),f=r[0]*r[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=An(s),l;n?l=new Da(a):l=new Aa(a);let c=!0,u=[r??En(a)],p=this.runWebGLProgram(l,[{shape:a,dtype:i,dataId:t}],i,u,c,r);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(t,r,o,n,s=!1,i){let a=this.makeTensorInfo(t.outputShape,o),l=this.texData.get(a.dataId);if(t.packedOutput&&(l.isPacked=!0),t.outPackingScheme===je.DENSE){let x=i??En(t.outputShape);l.texShape=x.map(C=>C*2)}if(t.outTexUsage!=null&&(l.usage=t.outTexUsage),b.sizeFromShape(a.shape)===0)return l.values=b.getTypedArrayFromDType(a.dtype,0),a;let c=[],u=r.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let C=this.texData.get(x.dataId);if(C.texture==null){if(!t.packedInputs&&b.sizeFromShape(x.shape)<=E().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:C.values};t.packedInputs&&(C.isPacked=!0,C.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!C.isPacked!=!!t.packedInputs)x=C.isPacked?this.unpackTensor(x):this.packTensor(x),c.push(x),C=this.texData.get(x.dataId);else if(C.isPacked&&!Nr(C.shape,x.shape)){let S=x,N=x.shape;x.shape=C.shape,x=this.packedReshape(x,N),c.push(x),C=this.texData.get(x.dataId),S.shape=N}return{shape:x.shape,texData:C,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:l,isUniform:!1},m=ag(t,u,p),f=this.getAndSaveBinary(m,()=>sg(this.gpgpu,t,u,p)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),E().get("ENGINE_COMPILE_ONLY")||ig(this.gpgpu,f,u,p,n),c.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=E().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=b.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!E().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),x}return a}compileAndRun(t,r,o,n,s=!1){return o=o||r[0].dtype,this.runWebGLProgram(t,r,o,n,s)}getAndSaveBinary(t,r){return t in this.binaryCache||(this.binaryCache[t]=r()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(E().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(r=>{this.gpgpu.deleteProgram(this.binaryCache[r].webGLProgram),delete this.binaryCache[r]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=j(()=>{if(!E().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=E().getBool("DEBUG");E().set("DEBUG",!1);let r=this.abs(dt(1e-8)).dataSync()[0];if(E().set("DEBUG",t),r>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?Q$:J$}uploadToGPU(t){let r=this.texData.get(t),{shape:o,dtype:n,values:s,texture:i,usage:a,isPacked:l}=r;if(i!=null)return;let c=this.activeTimers!=null,u;c&&(u=b.now());let p=r.texShape;if(p==null&&(p=Hh(o,l),r.texShape=p),s!=null){let m=An(o),f,d=p[1],g=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!h)&&([d,g]=we(p[0],p[1])),l?f=new Pa(m,h):f=new Dn(m,h);let x=h?[g,d]:p,C=this.makeTensorInfo(x,n),S=this.texData.get(C.dataId);h?S.usage=vt.PIXELS:S.usage=vt.UPLOAD,S.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(C.dataId),d,g,s);let N=[[g,d]],A=this.runWebGLProgram(f,[C],n,N,!0),F=this.texData.get(A.dataId);r.texShape=F.texShape,r.isPacked=F.isPacked,r.usage=F.usage,E().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(r.texture=F.texture,r.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(C),c&&(this.uploadWaitMs+=b.now()-u)}else{let m=this.acquireTexture(p,a,n,l);r.texture=m}}convertAndCacheOnCPU(t,r){let o=this.texData.get(t),{dtype:n}=o;return r!=null&&(o.values=nE(r,n)),o.values}acquireTexture(t,r,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,r,n)}computeBytes(t,r){return t[0]*t[1]*b.bytesPerElement(r)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,r]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(r));return Promise.all(t)}else{for(let[,r]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(r),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await Gu(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(qu(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:r,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:l}=Zu(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=r,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=i,t.outShapeStridesLocation=a,t.outTexShapeLocation=l}}createTensorFromGPUData(t,r,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=t,l=Ne().backend;if(!l.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let c=l.writeTexture(n,r,o,s,i,a);return Ne().makeTensorFromDataId(c,r,o,l)}};Ln.nextDataId=0;function nE(e,t){if(t==="float32"||t==="complex64")return e;if(t==="int32"||t==="bool"){let r=t==="int32"?new Int32Array(e.length):new Uint8Array(e.length);for(let o=0;o<r.length;++o)r[o]=Math.round(e[o]);return r}else throw new Error(`Unknown dtype ${t}`)}Ke.isBrowser()&&If("webgl",()=>new Ln,2);var Uo=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Ot=class{constructor(t,r,o){this.variableNames=["A","B"],this.outputShape=T.assertAndGetBroadcastShape(r,o),this.enableShapeUniforms=Y(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var qt=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Ht=class{constructor(t,r,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=T.assertAndGetBroadcastShape(r,o);let s=this.outputShape.length;this.enableShapeUniforms=Y(s);let i="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${V(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=it("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function at(e){let{inputs:t,backend:r}=e,{x:o}=t;return r.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var pb={kernelName:ir,backendName:"webgl",kernelFunc:at};function Lt(e){let{inputs:t,backend:r}=e,{real:o,imag:n}=t,s=r.makeTensorInfo(o.shape,"complex64"),i=r.texData.get(s.dataId),a=at({inputs:{x:o},backend:r}),l=at({inputs:{x:n},backend:r});return i.complexTensorInfos={real:a,imag:l},s}var mb={kernelName:tn,backendName:"webgl",kernelFunc:Lt};var Rp="return (a < 0.) ? b * a : a;",Ap=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function sE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{alpha:s}=o,i=r.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),a=E().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ht(Ap,n.shape,i.shape):new Ot(Rp,n.shape,i.shape),l=r.runWebGLProgram(a,[n,i],"float32");return r.disposeIntermediateTensorInfo(i),l}var fb={kernelName:Ps,backendName:"webgl",kernelFunc:sE};var Dp="return (a < 0.) ? b * a : a;",Fp=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function iE(e){let{inputs:t,backend:r}=e,{x:o,alpha:n}=t,s=E().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ht(Fp,o.shape,n.shape):new Ot(Dp,o.shape,n.shape);return r.runWebGLProgram(s,[o,n],"float32")}var db={kernelName:Ys,backendName:"webgl",kernelFunc:iE};var oe="if (isnan(x)) return x;";function L({opSnippet:e,packedOpSnippet:t,cpuKernelImpl:r,dtype:o}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,l=o||i.dtype;if(a.shouldExecuteOnCPU([i])&&r!=null){let p=a.texData.get(i.dataId),m=r(p.values,l);return a.makeTensorInfo(i.shape,l,m)}let c=E().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return c?u=new Pt(i.shape,t):u=new yt(i.shape,e),a.runWebGLProgram(u,[i],l)}}function H({opSnippet:e,packedOpSnippet:t,checkOutOfBounds:r=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:l,b:c}=i,u=a;if(o&&l.dtype==="complex64"){let d=u.texData.get(l.dataId),g=u.texData.get(c.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(S=>{let[N,k]=S,A={dataId:N.dataId,dtype:N.dtype,shape:l.shape},F={dataId:k.dataId,dtype:k.dtype,shape:c.shape},_=new Ot(e,l.shape,c.shape);return u.runWebGLProgram(_,[A,F],St(N.dtype,k.dtype))}),C=Lt({inputs:{real:h,imag:x},backend:u});return u.disposeIntermediateTensorInfo(h),u.disposeIntermediateTensorInfo(x),C}let p=s||St(l.dtype,c.dtype);if((l.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([l,c]))&&n!=null){let d=u.texData.get(l.dataId).values,g=u.texData.get(c.dataId).values,h=l.dtype==="string"?T.fromUint8ToStringArray(d):d,x=l.dtype==="string"?T.fromUint8ToStringArray(g):g,[C,S]=n(l.shape,c.shape,h,x,p),N=u.makeTensorInfo(S,p),k=u.texData.get(N.dataId);return k.values=C,N}let m=E().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new Ht(t,l.shape,c.shape,r):f=new Ot(e,l.shape,c.shape),u.runWebGLProgram(f,[l,c],p)}}function Oe(e,t=!1){if(e==="linear")return t?ib:tb;if(e==="relu")return t?lb:rb;if(e==="elu")return t?ab:eb;if(e==="relu6")return t?cb:ob;if(e==="prelu")return t?Fp:Dp;if(e==="leakyrelu")return t?Ap:Rp;if(e==="sigmoid")return t?ub:nb;throw new Error(`Activation ${e} has not been implemented for the WebGL backend.`)}var Vo=class{constructor(t,r,o,n=!1,s=!1,i=!1,a=null,l=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Y(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";a&&(l?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:c?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:h=`vec4 activation(vec4 x) {
          ${a}
        }`,x="result = activation(result);");let C=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let S="rc.x",N="rc.x";t[0]<r[0]?S=`imod(rc.x, ${t[0]})`:r[0]<t[0]&&(N=`imod(rc.x, ${r[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${S};
        int batchB = ${N};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${C}

        ${x}

        setOutput(result);
      }
    `}};var _p={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Mn=class{constructor(t,r,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=T.assertAndGetBroadcastShape(r,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var hb="return a * b;";function Bn(e){let{inputs:t,backend:r}=e,{a:o,b:n}=t,s=T.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let a=r.texData.get(o.dataId),l=r.texData.get(n.dataId),c=new Mn(_p.REAL,o.shape,n.shape),u=new Mn(_p.IMAG,o.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:o.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:n.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:n.shape}],m=r.runWebGLProgram(c,p,"float32"),f=r.runWebGLProgram(u,p,"float32"),d=Lt({inputs:{real:m,imag:f},backend:r});return r.disposeIntermediateTensorInfo(m),r.disposeIntermediateTensorInfo(f),d}if(r.shouldExecuteOnCPU([o,n])){let a=r.texData.get(o.dataId),l=r.texData.get(n.dataId),[c,u]=$x(o.shape,n.shape,a.values,l.values,s),p=r.makeTensorInfo(u,s),m=r.texData.get(p.dataId);return m.values=c,p}let i;return E().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Ht(hb,o.shape,n.shape):i=new Ot(hb,o.shape,n.shape),r.runWebGLProgram(i,[o,n],s)}var gb={kernelName:so,backendName:"webgl",kernelFunc:Bn};function xb(e,t,r){let o=[Ye(e.shape),...Ze(e.shape)],n={dtype:e.dtype,shape:o,dataId:e.dataId},s=[Ye(t),...Ze(t)],i=new Go(s,o),a=!0,l=[o],c=r.runWebGLProgram(i,[n],e.dtype,l,a);return{dataId:c.dataId,shape:t,dtype:c.dtype}}function R(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{shape:s}=o,i=r,a=b.sizeFromShape(n.shape),l=b.inferFromImplicitShape(s,a),c=b.sizeFromShape(l);b.assert(a===c,()=>`The new shape (${l}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!Nr(n.shape,l)&&!(u.texture!==null&&Nr(u.shape,l))?xb(n,l,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:l,dtype:n.dtype})}var bb={kernelName:ti,backendName:"webgl",kernelFunc:R};var Gn=class{constructor(t,r){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a=Math.floor(o/4)*4,l=o%4,c="sumValue += dot(values, ones);";if(r!=null){let p=1/r;c=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${a}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${a};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}};var Ha=class{constructor(t,r){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a="0.0",l="";r==="prod"?a="1.0":r==="min"?(a="1.0 / 1e-20",l="min"):r==="max"&&(a="-1.0 / 1e-20",l="max");let c=`${r}(${r}(${r}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;r==="sum"?c="sumValue":r==="prod"?c="prodValue":r==="all"?c="allValue":r==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,p=o%4,m=`
      if (${r==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${r==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${r==="min"} || ${r==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";r==="all"?(a="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):r==="any"&&(a="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${a});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${c});
      }
    `}};function lE(e){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let r=t.length?t[t.length-1].outSize:e[1],o=T.computeOptimalWindowSize(r);t.push({inSize:r,windowSize:o,outSize:Math.ceil(r/o)})}return t}function Xt(e,t,r,o){let n=lE(e.shape),s=e;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:l,outSize:c}=n[i],u,p;r==="mean"?u=i===0?new Gn({windowSize:l,inSize:a,batchSize:e.shape[0],outSize:c},a):new Gn({windowSize:l,inSize:a,batchSize:e.shape[0],outSize:c}):u=new Ha({windowSize:l,inSize:a,batchSize:e.shape[0],outSize:c},r),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==e.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var qa=class{constructor(t,r){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[r[i]];this.outputShape=o,this.rank=o.length;let n=V(this.rank),s=cE(r);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function cE(e){let t=e.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let r=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<e.length;n++)o[e[n]]=r[n];return o.join()}var Xa=class{constructor(t,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[r[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=V(this.rank),s=Np("rc",this.rank),i=new Array(this.rank);for(let u=0;u<r.length;u++)i[r[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${l}) {
        result[1] = ${c};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${c};
        if(${l}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function Qe(e,t,r){let o=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Xa(e.shape,t):new qa(e.shape,t);return r.runWebGLProgram(o,[e],e.dtype)}function Cb(e,t,r,o){let n=t,s=e.shape.length,i=b.parseAxisParam(n,e.shape),a=i,l=T.getAxesPermutation(a,s),c=l!=null,u=e;c&&(u=Qe(e,l,o),a=T.getInnerMostAxes(a.length,s)),T.assertAxesAreInnerMostDims("sum",a,s);let[p,m]=T.computeOutAndReduceShapes(u.shape,a),f=p;r&&(f=T.expandShapeToKeepDim(p,i));let d=b.sizeFromShape(m),h=b.sizeFromShape(e.shape)/d,x=R({inputs:{x:u},attrs:{shape:[h,d]},backend:o}),C=mr(e.dtype),S=Xt(x,C,"sum",o),N=R({inputs:{x:S},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(S),c&&o.disposeIntermediateTensorInfo(u),N}function Dr(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,keepDims:i}=o;return Cb(n,s,i,r)}var yb={kernelName:"Sum",backendName:"webgl",kernelFunc:Dr};function et(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{perm:s}=o,i=r,a=n.shape.length,l=new Array(a);for(let u=0;u<l.length;u++)l[u]=n.shape[s[u]];let c;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,m=Ar(p,n.shape,n.dtype,s,l);c=i.makeTensorInfo(l,n.dtype);let f=i.texData.get(c.dataId);f.values=m}else c=Qe(n,s,i);return c}var wb={kernelName:mo,backendName:"webgl",kernelFunc:et};var Pp=1e3;function Fr({a:e,b:t,transposeA:r,transposeB:o,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:l=null}){let c=e.shape.length,u=t.shape.length,p=r?e.shape[c-2]:e.shape[c-1],m=o?t.shape[u-1]:t.shape[u-2],f=r?e.shape[c-1]:e.shape[c-2],d=o?t.shape[u-2]:t.shape[u-1],g=e.shape.slice(0,-2),h=t.shape.slice(0,-2),x=b.sizeFromShape(g),C=b.sizeFromShape(h),N=gn.assertAndGetBroadcastShape(e.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);b.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${e.shape} and ${t.shape} and transposeA=${r} and transposeB=${o} must match.`);let k=r?[x,p,f]:[x,f,p],A=o?[C,d,m]:[C,m,d],F=R({inputs:{x:e},backend:n,attrs:{shape:k}}),_=R({inputs:{x:t},backend:n,attrs:{shape:A}}),G=[F,_],U=Math.max(x,C),K=r?F.shape[1]:F.shape[2],X=s!=null,Mt=i!=null,wt=l==="leakyrelu",It=l!=null?Oe(l,!0):null,Zt=X||Mt||wt||It!=null,ne;if((f===1||d===1)&&K>Pp&&Zt===!1){let Ge=F,Mr=_;r&&(Ge=et({inputs:{x:F},backend:n,attrs:{perm:[0,2,1]}}),G.push(Ge)),o&&(Mr=et({inputs:{x:_},backend:n,attrs:{perm:[0,2,1]}}),G.push(Mr));let Br=d!==1,qn=d===1,fc=Ge;Br&&(fc=R({inputs:{x:Ge},backend:n,attrs:{shape:[U,K,1]}}),G.push(fc));let Kw=d===1?2:1,dc=Mr;qn&&(dc=R({inputs:{x:Mr},backend:n,attrs:{shape:[U,1,K]}}),G.push(dc));let Yp=Bn({inputs:{a:fc,b:dc},backend:n});ne=Dr({inputs:{x:Yp},backend:n,attrs:{axis:Kw,keepDims:!0}}),G.push(Yp)}else{let Ge=St(e.dtype,t.dtype),Mr=new Vo(k,A,[U,f,d],r,o,X,It,Mt,wt),Br=[F,_];if(s!=null&&Br.push(s),Mt&&Br.push(i),wt){let qn=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));Br.push(qn),G.push(qn)}ne=n.runWebGLProgram(Mr,Br,Ge)}let $t=R({inputs:{x:ne},backend:n,attrs:{shape:N}});G.push(ne);for(let Ge of G)n.disposeIntermediateTensorInfo(Ge);return $t}function uE(e){let{inputs:t,backend:r,attrs:o}=e,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o;return Fr({a:n,b:s,transposeA:l,transposeB:c,backend:r,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var vb={kernelName:Wm,backendName:"webgl",kernelFunc:uE};var Ib="return abs(x);";function pE(e){let{inputs:t,backend:r}=e,{x:o}=t;if(r.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=r.texData.get(o.dataId),i=Ga(s.values);return r.makeTensorInfo(o.shape,o.dtype,i)}let n;return E().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Pt(o.shape,Ib):n=new yt(o.shape,Ib),r.runWebGLProgram(n,[o],o.dtype)}var Tb={kernelName:"Abs",backendName:"webgl",kernelFunc:pE};var mE=mt+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,fE=L({opSnippet:mE}),Sb={kernelName:Zn,backendName:"webgl",kernelFunc:fE};var dE=mt+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,hE=L({opSnippet:dE}),$b={kernelName:Qn,backendName:"webgl",kernelFunc:hE};var Eb="return a + b;",gE=H({opSnippet:Eb,packedOpSnippet:Eb,supportsComplex:!0,cpuKernelImpl:sx}),Nb={kernelName:"Add",backendName:"webgl",kernelFunc:gE};var ja=class{constructor(t,r){this.outputShape=[],this.outputShape=t,this.variableNames=r.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Ya=class{constructor(t,r){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=r.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Za(e){let{inputs:t,backend:r}=e,o=t;if(o.length===1)return at({inputs:{x:o[0]},backend:r});if(o.length>E().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(o.length/2),c=Za({inputs:o.slice(0,l),backend:r}),u=Za({inputs:o.slice(l),backend:r});return Za({inputs:[c,u],backend:r})}let n=o.map(l=>l.dtype).reduce((l,c)=>St(l,c)),s=o.map(l=>l.shape),a=E().getBool("WEBGL_PACK")?new Ya(o[0].shape,s):new ja(o[0].shape,s);return r.runWebGLProgram(a,o,n)}var kb={kernelName:om,backendName:"webgl",kernelFunc:Za};function xE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=T.getAxesPermutation(c,a),p=n;u!=null&&(p=et({inputs:{x:n},backend:r,attrs:{perm:u}}),c=T.getInnerMostAxes(c.length,a)),T.assertAxesAreInnerMostDims("all",c,a);let[m,f]=T.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(f),g=R({inputs:{x:p},backend:r,attrs:{shape:[-1,d]}}),h=Xt(g,g.dtype,"all",r),x;if(i){let C=T.expandShapeToKeepDim(m,l);x=R({inputs:{x:h},backend:r,attrs:{shape:C}})}else x=R({inputs:{x:h},backend:r,attrs:{shape:m}});return r.disposeIntermediateTensorInfo(g),r.disposeIntermediateTensorInfo(h),u!=null&&r.disposeIntermediateTensorInfo(p),x}var Rb={kernelName:"All",backendName:"webgl",kernelFunc:xE};function bE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=T.getAxesPermutation(c,a),p=n;u!=null&&(p=et({inputs:{x:n},backend:r,attrs:{perm:u}}),c=T.getInnerMostAxes(c.length,a)),T.assertAxesAreInnerMostDims("any",c,a);let[m,f]=T.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(f),g=R({inputs:{x:p},backend:r,attrs:{shape:[-1,d]}}),h=Xt(g,g.dtype,"any",r),x;if(i){let C=T.expandShapeToKeepDim(m,l);x=R({inputs:{x:h},backend:r,attrs:{shape:C}})}else x=R({inputs:{x:h},backend:r,attrs:{shape:m}});return r.disposeIntermediateTensorInfo(g),r.disposeIntermediateTensorInfo(h),u!=null&&r.disposeIntermediateTensorInfo(p),x}var Ab={kernelName:"Any",backendName:"webgl",kernelFunc:bE};var Qa=class{constructor(t,r,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=r==="max"?">":"<",l=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${a} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Ja=class{constructor(t,r,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],i=Math.ceil(s/r);this.outputShape=t.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,l=a.length,c=V(l),u=it("coords",l),p,m;if(i===1){m=l+1;let _=V(m);p=`
        ${_} sourceLocR = ${_}(${u.join()}, 0);
        ++${u[l-1]};
        ${_} sourceLocG = ${_}(${u.join()}, 0);
        ++${u[l-2]};
        ${_} sourceLocA = ${_}(${u.join()}, 0);
        --${u[l-1]};
        ${_} sourceLocB = ${_}(${u.join()}, 0);
        --${u[l-2]};`}else m=l,p=`
        ${c} sourceLocR = coords;
        ++${u[l-1]};
        ${c} sourceLocG = coords;
        ++${u[l-2]};
        ${c} sourceLocA = coords;
        --${u[l-1]};
        ${c} sourceLocB = coords;
        --${u[l-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(_=>"int "+_),h=it("sourceLocR",m-1).concat("inIdx.r"),x=it("sourceLocG",m-1).concat("inIdx.g"),C=it("sourceLocB",m-1).concat("inIdx.b"),S=it("sourceLocA",m-1).concat("inIdx.a"),N=o==="max"?"greaterThan":"lessThan",k=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${C.join()}),
                             getBestIndicesAChannel(${S.join()})));`,A=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${C.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${S.join()}) : 0.)`,F=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${F}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[l-1]} < ${a[l-1]-1};
        bool hasNextRow = ${u[l-2]} < ${a[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${r};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${r}; i++) {
          inIdx = srcIdx;
          ${k}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${N}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function Db(e,t,r,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let i=T.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},l=new Qa(a,r,o==null),c=[t];o!=null&&c.push(o);let u=e.runWebGLProgram(l,c,"int32");if(u.shape[1]===1)return u;let p=Db(e,t,r,u);return e.disposeIntermediateTensorInfo(u),p}function Fb(e,t,r,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],i=T.computeOptimalWindowSize(s),a=new Ja(n,i,r,o==null),l=o==null?[t]:[t,o],c=e.runWebGLProgram(a,l,"int32");if(c.shape.length===t.shape.length){let u=Fb(e,t,r,c);return e.disposeIntermediateTensorInfo(c),u}return c}function tl(e,t,r,o){let n=[r];if(T.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!E().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],i=e.texData.get(t.dataId),a=i!==null&&i.isPacked,l=t;a&&(l=e.unpackTensor(t),s.push(l));let[c,u]=T.computeOutAndReduceShapes(l.shape,n),p=b.sizeFromShape(u),m=R({inputs:{x:l},backend:e,attrs:{shape:[-1,p]}});s.push(m);let f=Db(e,m,o);s.push(f);let d=R({inputs:{x:f},backend:e,attrs:{shape:c}});return s.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}return Fb(e,t,o)}function CE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=T.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=et({inputs:{x:n},backend:r,attrs:{perm:a}}),c.push(l),i=T.getInnerMostAxes(i.length,l.shape.length)),T.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let u=tl(r,l,i[0],"max");return c.forEach(p=>r.disposeIntermediateTensorInfo(p)),u}var _b={kernelName:Jn,backendName:"webgl",kernelFunc:CE};function yE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=T.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=et({inputs:{x:n},backend:r,attrs:{perm:a}}),c.push(l),i=T.getInnerMostAxes(i.length,l.shape.length)),T.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let u=tl(r,l,i[0],"min");return c.forEach(p=>r.disposeIntermediateTensorInfo(p)),u}var Pb={kernelName:ts,backendName:"webgl",kernelFunc:yE};var wE=mt+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,vE=L({opSnippet:wE}),Ob={kernelName:es,backendName:"webgl",kernelFunc:vE};var IE=mt+"return log(x + sqrt(x * x + 1.0));",TE=L({opSnippet:IE}),Lb={kernelName:rs,backendName:"webgl",kernelFunc:TE};var SE=mt+`
  return atan(x);
`,$E=L({opSnippet:SE}),Mb={kernelName:os,backendName:"webgl",kernelFunc:$E};var EE=Uo+`
  return atan(a, b);
`,NE=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+qt+`
  return result;
`,kE=H({opSnippet:EE,packedOpSnippet:NE}),Bb={kernelName:ss,backendName:"webgl",kernelFunc:kE};var RE=mt+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,AE=L({opSnippet:RE}),Gb={kernelName:ns,backendName:"webgl",kernelFunc:AE};var pe=class{constructor(t,r,o,n=!1,s=!1){if(this.variableNames=["x"],r==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=r==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,C="0.0";if(g||(C="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${l});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",N=`${r}(${r}(${r}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;r==="avg"&&(N="avgValue / max(count, 1.0)");let k=Math.floor(i/4)*4,A=i%4,F=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${l});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${C};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${C});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${k}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${F}
          }

          int xC = xCCorner + ${k};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${F}
          }
        }
        setOutput(${N});
      }
    `}},Je=class{constructor(t,r,o,n=!1,s=!1){if(this.variableNames=["x"],r==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideDepth,l=t.strideHeight,c=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,C=t.padInfo.left;this.outputShape=t.outShape;let S=r==="avg",N="0.0";if(S||(N="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${l}, ${c});
        const ivec3 pads = ivec3(${h}, ${x}, ${C});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let k="max",A=`${r}(${r}(${r}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;r==="avg"&&(A="avgValue / max(count, 1.0)");let F=Math.floor(i/4)*4,_=i%4,G=`
      if (${S}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${k}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${l}, ${c});
      const ivec3 pads = ivec3(${h}, ${x}, ${C});
      const float initializationValue = ${N};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${N});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${F}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${G}
            }

            int xC = xCCorner + ${F};
            if (${_===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${G}
            } else if (${_===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${G}
            } else if (${_===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${G}
            }
          }
        }
        setOutput(${A});
      }
    `}};function DE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t;ve(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(T.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=T.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return at({inputs:{x:n},backend:r});let p=new pe(u,"avg",!1);return r.runWebGLProgram(p,[n],"float32")}var Ub={kernelName:is,backendName:"webgl",kernelFunc:DE};function FE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o,u=[1,1,1],p=T.computePool3DInfo(n.shape,s,i,u,a,l,c),m=new Je(p,"avg",!1);return r.runWebGLProgram(m,[n],"float32")}var Vb={kernelName:sm,backendName:"webgl",kernelFunc:FE};var el=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let r=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=l-1-t.padInfo.top,p=c-1-t.padInfo.left,m=1/(r*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${a}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},rl=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let r=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=p-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(r*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function _E(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],m=T.computePool3DInfo(i.shape,a,l,p,c,u),f=new rl(m);return r.runWebGLProgram(f,[n],i.dtype)}var Wb={kernelName:im,backendName:"webgl",kernelFunc:_E};function PE(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,input:s}=t,i=s;ve([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=T.computePool2DInfo(i.shape,a,l,1,c),p=new el(u);return r.runWebGLProgram(p,[n],i.dtype)}var zb={kernelName:nm,backendName:"webgl",kernelFunc:PE};function OE(e){let{inputs:t,backend:r,attrs:o}=e,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;return Fr({a:n,b:s,transposeA:i,transposeB:a,backend:r})}var Kb={kernelName:as,backendName:"webgl",kernelFunc:OE};var ol=class{constructor(t,r,o,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(t,r),T.assertAndGetBroadcastShape(t,o);let a="0.0";n!=null&&(T.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="1.0";s!=null&&(T.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var nl=class{constructor(t,r,o,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],T.assertAndGetBroadcastShape(t,r),T.assertAndGetBroadcastShape(t,o);let a="vec4(0.0)";n!=null&&(T.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(T.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var LE=({inputs:e,backend:t,attrs:r})=>{let{x:o,mean:n,variance:s,offset:i,scale:a}=e;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=r;l==null&&(l=.001);let c=[o,n,s],u=null;i!=null&&(u=i.shape,c.push(i));let p=null;a!=null&&(p=a.shape,c.push(a));let m=E().getBool("WEBGL_PACK_NORMALIZATION")?new nl(o.shape,n.shape,s.shape,u,p,l):new ol(o.shape,n.shape,s.shape,u,p,l);return t.runWebGLProgram(m,c,c[0].dtype)},Hb={kernelName:Ns,backendName:"webgl",kernelFunc:LE};var sl=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let r=V(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=ME(this.rank),n,s=t.map((i,a)=>`sourceLoc.${Op[a]} = start[${a}] + coords.${Op[a]};`);n=`
        ${r} sourceLoc;
        ${r} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Op=["x","y","z","w","u","v"];function ME(e){if(e===1)return"sourceLoc";if(e<=6)return Op.slice(0,e).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${e} is not yet supported`)}var il=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let r=V(this.rank),o=it("coords",this.rank),n=it("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
      result.x = ${i};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${i};
        --${n[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${i};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${i};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${r}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${r} coords = getOutputCoords();
        ${r} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${a}
        ${l}
        setOutput(result);
      }
    `}};function BE(e,t,r,o){let n=o.texData.get(e.dataId),s=o.makeTensorInfo(r,e.dtype),i=o.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=r,i.dtype=e.dtype;let a=Ft.computeFlatOffset(t,b.computeStrides(e.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||e.dataId};let l=o.dataRefCount.get(i.slice.origDataId)||1;return o.dataRefCount.set(i.slice.origDataId,l+1),s}function me(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{begin:s,size:i}=o,[a,l]=Ft.parseSliceParams(n,s,i);if(Ft.assertParamsValid(n,a,l),b.sizeFromShape(l)===0)return r.makeTensorInfo(l,n.dtype,[]);if(r.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=r.texData.get(n.dataId),m=Lx(p.values,a,l,n.shape,n.dtype);return r.makeTensorInfo(l,n.dtype,m)}let{isPacked:c}=r.texData.get(n.dataId),u=Ft.isSliceContinous(n.shape,a,l);if(c||!u){let p=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new il(l):new sl(l),m=[a];return r.runWebGLProgram(p,[n],n.dtype,m)}return r.uploadToGPU(n.dataId),BE(n,a,l,r)}var qb={kernelName:on,backendName:"webgl",kernelFunc:me};var GE=e=>{let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{blockShape:s,crops:i}=o;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((C,S)=>C*S),l=T.getReshaped(n.shape,s,a),c=T.getPermuted(l.length,s.length),u=T.getReshapedPermuted(n.shape,s,a),p=T.getSliceBeginCoords(i,s.length),m=T.getSliceSize(u,i,s.length),f=[],d=R({inputs:{x:n},backend:r,attrs:{shape:l}}),g=et({inputs:{x:d},backend:r,attrs:{perm:c}}),h=R({inputs:{x:g},backend:r,attrs:{shape:u}}),x=me({inputs:{x:h},backend:r,attrs:{begin:p,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(C=>r.disposeIntermediateTensorInfo(C)),x},Xb={kernelName:ls,backendName:"webgl",kernelFunc:GE};function UE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,weights:s}=t,{size:i}=o,a=r.readSync(n.dataId),l=r.readSync(s.dataId),c=Ba(a,l,s.dtype,s.shape,i);return r.makeTensorInfo([i],s.dtype,c)}var jb={kernelName:cs,backendName:"webgl",kernelFunc:UE};var VE=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,WE=`
  return float(int(a.r) & int(b.r));
`;function zE(e){let{inputs:t,backend:r}=e,{a:o,b:n}=t,s=E().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=E().getNumber("WEBGL_VERSION");if(r.shouldExecuteOnCPU([o,n])||i===1){let l=r.texData.get(o.dataId).values,c=r.texData.get(n.dataId).values,[u,p]=ax(o.shape,n.shape,l,c,o.dtype),m=r.makeTensorInfo(p,o.dtype),f=r.texData.get(m.dataId);return f.values=u,m}let a;return s?a=new Ht(VE,o.shape,n.shape,!1):a=new Ot(WE,o.shape,n.shape),r.runWebGLProgram(a,[o,n],o.dtype)}var Yb={kernelName:us,backendName:"webgl",kernelFunc:zE};function KE(e){let{inputs:t,backend:r}=e,{s0:o,s1:n}=t,s=r.readSync(o.dataId),i=r.readSync(n.dataId),a=T.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return r.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var Zb={kernelName:am,backendName:"webgl",kernelFunc:KE};var HE="return float(a != b);",Lp=H({opSnippet:HE,cpuKernelImpl:Nx,dtype:"bool"}),Qb={kernelName:io,backendName:"webgl",kernelFunc:Lp};function Le(e){let{inputs:t,backend:r}=e,{input:o}=t,n=r.texData.get(o.dataId);return at({inputs:{x:n.complexTensorInfos.real},backend:r})}var Jb={kernelName:rn,backendName:"webgl",kernelFunc:Le};var qE="return float(int(x));";function tC(e,t){let r=new yt(e.shape,qE),o=t.runWebGLProgram(r,[e],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Mp(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return at({inputs:{x:n},backend:r});let i=_e(n.shape),a=Mp({inputs:{x:n},backend:r,attrs:{dtype:"float32"}}),l=Lt({inputs:{real:a,imag:i},backend:r});return i.dispose(),r.disposeIntermediateTensorInfo(a),l}if(n.dtype==="complex64"){let i=Le({inputs:{input:n},backend:r}),a=Mp({inputs:{x:i},backend:r,attrs:{dtype:s}});return r.disposeIntermediateTensorInfo(i),a}if(!b.hasEncodingLoss(n.dtype,s)){let i=at({inputs:{x:n},backend:r});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(r.shouldExecuteOnCPU([n])){let i=r.texData.get(n.dataId).values,[a,l,c]=lx(i,n.shape,n.dtype,s);return r.makeTensorInfo(a,l,c)}if(s==="int32")return tC(n,r);if(s==="bool"){let i=r.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=Lp({inputs:{a:n,b:i},backend:r});return r.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var eC={kernelName:sr,backendName:"webgl",kernelFunc:Mp};var rC="return ceil(x);",XE=L({opSnippet:rC,packedOpSnippet:rC,cpuKernelImpl:cx}),oC={kernelName:Xr,backendName:"webgl",kernelFunc:XE};var al=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var ll=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function jE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{clipValueMin:s,clipValueMax:i}=o,a;E().getBool("WEBGL_PACK_CLIP")?a=new ll(n.shape):a=new al(n.shape);let l=[[s],[i]];return r.runWebGLProgram(a,[n],n.dtype,l)}var nC={kernelName:ps,backendName:"webgl",kernelFunc:jE};var cl=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function sC(e,t){return{dataId:t.dataId,dtype:t.dtype,shape:e.shape}}function YE(e){let{inputs:t,backend:r}=e,{x:o}=t,n=r.texData.get(o.dataId),s=new cl(o.shape),i=[sC(o,n.complexTensorInfos.real),sC(o,n.complexTensorInfos.imag)];return r.runWebGLProgram(s,i,i[0].dtype)}var iC={kernelName:ms,backendName:"webgl",kernelFunc:YE};var ul=class{constructor(t){this.outputShape=[],this.outputShape=T.computeOutShape(t,1),this.variableNames=t.map((i,a)=>`T${a}`);let r=new Array(t.length-1);r[0]=t[0][1];for(let i=1;i<r.length;i++)r[i]=r[i-1]+t[i][1];let o=[`if (yC < ${r[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<r.length;i++){let a=r[i-1];o.push(`else if (yC < ${r[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=r.length,s=r[r.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var ml=class{constructor(t,r){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=T.computeOutShape(t,r);let o=this.outputShape,n=o.length,s=V(n),i=it("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let l=new Array(t.length-1);l[0]=t[0][r];for(let g=1;g<l.length;g++)l[g]=l[g-1]+t[g][r];let c=a[r],u=a.slice(-2),p=a.join(),m=`if (${c} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let g=1;g<l.length;g++){let h=l[g-1];m+=`
        if (${c} < ${l[g]}  && ${c} >= ${l[g-1]}) {
          return getChannel(
            getT${g}(${pl(a,c,h)}),
            vec2(${pl(u,c,h)}));
        }`}let f=l.length,d=l[l.length-1];m+=`
        return getChannel(
          getT${f}(${pl(a,c,d)}),
          vec2(${pl(u,c,d)}));`,this.userCode=`
      float getValue(${a.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[n-1]} = ${i[n-1]} + 1;
        if (${i[n-1]} < ${o[n-1]}) {
          result.g = getValue(${i});
        }

        ${i[n-2]} = ${i[n-2]} + 1;
        if (${i[n-2]} < ${o[n-2]}) {
          result.a = getValue(${i});
        }

        ${i[n-1]} = ${i[n-1]} - 1;
        if (${i[n-2]} < ${o[n-2]} &&
            ${i[n-1]} < ${o[n-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function pl(e,t,r){let o=e.indexOf(t);return e.map((s,i)=>i===o?`${s} - ${r}`:s).join()}function _r(e){let{inputs:t,backend:r}=e,{input:o}=t,n=r.texData.get(o.dataId);return at({inputs:{x:n.complexTensorInfos.imag},backend:r})}var aC={kernelName:As,backendName:"webgl",kernelFunc:_r};function Wo(e,t,r){let o=e[0].dtype;if(o==="complex64"){let f=e.map(C=>Le({inputs:{input:C},backend:r})),d=e.map(C=>_r({inputs:{input:C},backend:r})),g=Wo(f,t,r),h=Wo(d,t,r),x=Lt({inputs:{real:g,imag:h},backend:r});return f.forEach(C=>r.disposeIntermediateTensorInfo(C)),d.forEach(C=>r.disposeIntermediateTensorInfo(C)),r.disposeIntermediateTensorInfo(g),r.disposeIntermediateTensorInfo(h),x}let n=r.shouldExecuteOnCPU(e);if(o==="string"&&(n=!0),n){let f=e.map(N=>{let A=[-1,b.sizeFromShape(N.shape.slice(t))];return R({inputs:{x:N},backend:r,attrs:{shape:A}})}),d=f.map(N=>({vals:r.readSync(N.dataId),shape:N.shape})),g=T.computeOutShape(f.map(N=>N.shape),1),h=f[0].shape[0]===1,x=ux(d,g,o,h),C=T.computeOutShape(e.map(N=>N.shape),t),S=r.makeTensorInfo(C,o,x);return f.forEach(N=>r.disposeIntermediateTensorInfo(N)),S}let s=e.filter(f=>b.sizeFromShape(f.shape)>0),i=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=i?new yt(e[0].shape,Ie):new Pt(e[0].shape,Ie);return r.runWebGLProgram(f,e,o)}let a=E().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let f=[];for(let g=0;g<s.length;g+=a){let h=s.slice(g,g+a);f.push(Wo(h,t,r))}let d=Wo(f,t,r);for(let g of f)r.disposeIntermediateTensorInfo(g);return d}if(i){let f=new ml(s.map(d=>d.shape),t);return r.runWebGLProgram(f,s,o)}let{tensors2D:l,outShape:c}=ZE(s,t,r),u=new ul(l.map(f=>f.shape)),p=r.runWebGLProgram(u,l,o);l.forEach(f=>r.disposeIntermediateTensorInfo(f));let m=R({inputs:{x:p},attrs:{shape:c},backend:r});return r.disposeIntermediateTensorInfo(p),m}function ZE(e,t,r){let o=T.computeOutShape(e.map(s=>s.shape),t);return{tensors2D:e.map(s=>R({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:r})),outShape:o}}function Bp(e){let{inputs:t,backend:r,attrs:o}=e,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(c=>c.shape);T.assertParamsConsistent(i,s);let a=T.computeOutShape(t.map(c=>c.shape),s);if(b.sizeFromShape(a)===0)return r.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(c=>b.sizeFromShape(c.shape)>0);return l.length===1?at({inputs:{x:l[0]},backend:r}):Wo(l,s,r)}var lC={kernelName:fs,backendName:"webgl",kernelFunc:Bp};var zo=class{constructor(t,r=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let i=t.padInfo.top,a=t.padInfo.left,l=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,C=h?2:3,S=h?3:1,N="",k="";o&&(n?N=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?N=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:N=`
          float activation(float x) {
            ${o}
          }
        `,k="result = activation(result);");let A=r?"result += getBiasAtOutCoords();":"";r&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${N}

      const ivec2 strides = ivec2(${l}, ${c});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${S}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${C}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${k}
        setOutput(result);
      }
    `}},fl=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let r=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${a});
      const ivec3 pads = ivec3(${r}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Ko=class{constructor(t,r=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Y(this.outputShape.length);let i=t.padInfo.left,a=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,p=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<u;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<u;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*l};
           `,a===1){if(x<u&&(i%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let C=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${C};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):C===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${C};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(i%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let g=r?"result += getBiasAtOutCoords();":"";r&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var dl=class{constructor(t,r){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Y(this.outputShape.length);let{dataFormat:o}=r,n=ot(),s=o==="channelsLast",i=s?1:2,a=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,c="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)c+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${a}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${n.output} = result;
      }
    `}};function hl(e,t){let r=e.length;return r>=3?t?[...e.slice(0,-3),e[r-3]*e[r-2],e[r-1]]:[...e.slice(0,-3),e[r-3],e[r-2]*e[r-1]]:!t&&r===1&&e[0]>1?[e[0],1]:null}function gl({x:e,filter:t,convInfo:r,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let l=e.shape,c=o.texData.get(e.dataId),u=r.inChannels,p=l[0]*l[1]*l[2],m=r.outChannels,f=r.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let N=hl(s.shape,f);N!=null&&(s=R({inputs:{x:s},backend:o,attrs:{shape:N}}),x.push(s))}if(n!=null){let N=hl(n.shape,f);N!=null&&(n=R({inputs:{x:n},backend:o,attrs:{shape:N}}),x.push(n))}if(!((p===1||m===1)&&u>Pp)&&c.isPacked&&f&&c.texture!=null&&l[2]%2!==0&&b.arraysEqual(c.shape.slice(-3),l.slice(-3))){let N=l[0]*l[1]*(l[2]+1),k={dataId:e.dataId,shape:[1,N,r.inChannels],dtype:e.dtype},A=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,b.assert(Nr(c.shape,k.shape),()=>`packed reshape ${c.shape} to ${k.shape} isn't free`);let F=R({inputs:{x:t},backend:o,attrs:{shape:[1,r.inChannels,r.outChannels]}});x.push(F);let _=Fr({a:k,b:F,backend:o,transposeA:d,transposeB:g,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),G=o.texData.get(_.dataId);b.assert(G.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=A,G.shape=r.outShape,h=at({inputs:{x:_},backend:o}),h.shape=r.outShape,x.push(_)}else{let N=r.outHeight*r.outWidth,k=R({inputs:{x:e},backend:o,attrs:{shape:f?[r.batchSize,N,r.inChannels]:[r.batchSize,r.inChannels,N]}}),A=R({inputs:{x:t},backend:o,attrs:{shape:[1,r.inChannels,r.outChannels]}}),F=Fr({a:f?k:A,b:f?A:k,transposeA:!f,transposeB:g,backend:o,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});h=R({inputs:{x:F},backend:o,attrs:{shape:r.outShape}}),x.push(k),x.push(A),x.push(F)}for(let N of x)o.disposeIntermediateTensorInfo(N);return h}function xl({x:e,filter:t,convInfo:r,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:l,filterHeight:c,inChannels:u,outWidth:p,outHeight:m,dataFormat:f}=r,d=f==="channelsLast",g=l*c*u,h=m*p,x=[r.batchSize,g,h],C=!0,S=!1,N=[];if(s!=null){let $t=hl(s.shape,d);$t!=null&&(s=R({inputs:{x:s},backend:o,attrs:{shape:$t}}),N.push(s))}if(n!=null){let $t=hl(n.shape,d);$t!=null&&(n=R({inputs:{x:n},backend:o,attrs:{shape:$t}}),N.push(n))}let k=R({inputs:{x:t},backend:o,attrs:{shape:[1,g,b.sizeFromShape(t.shape)/g]}});N.push(k);let A=new dl(x,r),F=[e.shape,[r.padInfo.top,r.padInfo.left],[r.strideHeight,r.strideWidth],[r.dilationHeight,r.dilationWidth],[r.inChannels],[r.filterWidth*r.inChannels],[r.outWidth]],_=o.runWebGLProgram(A,[e],"float32",F),G=R({inputs:{x:_},backend:o,attrs:{shape:x}});N.push(_),N.push(G);let U=n!=null,K=s!=null,X=a==="leakyrelu",Mt=a?Oe(a,!0):null,wt=new Vo(d?G.shape:k.shape,d?k.shape:G.shape,d?[r.batchSize,h,r.outChannels]:[r.batchSize,r.outChannels,h],C,S,U,Mt,K,X),It=d?[G,k]:[k,G];if(n&&It.push(n),K&&It.push(s),X){let $t=o.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));It.push($t),N.push($t)}let Zt=o.runWebGLProgram(wt,It,"float32"),ne=R({inputs:{x:Zt},backend:o,attrs:{shape:r.outShape}});N.push(Zt);for(let $t of N)o.disposeIntermediateTensorInfo($t);return ne}function QE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o,p=T.convertConv2DDataFormat(l),m=T.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=gl({x:n,filter:s,convInfo:m,backend:r});else if(m.strideWidth<=2&&p==="channelsLast"&&E().getBool("WEBGL_EXP_CONV")){let g=new Ko(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=r.runWebGLProgram(g,[n,s],"float32",h)}else if(E().getBool("WEBGL_CONV_IM2COL"))f=xl({x:n,filter:s,convInfo:m,backend:r});else{let g=new zo(m);f=r.runWebGLProgram(g,[n,s],"float32")}let d=R({inputs:{x:f},backend:r,attrs:{shape:m.outShape}});return r.disposeIntermediateTensorInfo(f),d}var cC={kernelName:ds,backendName:"webgl",kernelFunc:QE};var bl=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let r=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${r} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Cl=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let r=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dataFormat==="channelsLast",a=r-1-t.padInfo.top,l=o-1-t.padInfo.left,c=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${r}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${r} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},yl=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let r=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,i=t.padInfo.top,a=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${r} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${i};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${a};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},wl=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let r=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=r-1-t.padInfo.front,c=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${c}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${r}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${r} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function JE(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o,p=T.convertConv2DDataFormat(l),m=T.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),f=new bl(m);return r.runWebGLProgram(f,[n,s],"float32")}var uC={kernelName:lm,backendName:"webgl",kernelFunc:JE};var vl=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Y(this.outputShape.length);let r=t.filterHeight,o=t.filterWidth,n=r-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${r}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${r} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function tN(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o,p=T.convertConv2DDataFormat(c),m=T.computeConv2DInfo(i,s.shape,a,1,l,u,!1,p);if(E().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],d=new vl(m);return r.runWebGLProgram(d,[n,s],"float32",f)}else{let f=new Cl(m);return r.runWebGLProgram(f,[n,s],"float32")}}var pC={kernelName:hs,backendName:"webgl",kernelFunc:tN};function eN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=T.computeConv3DInfo(n.shape,s.shape,i,l,a),u=new fl(c);return r.runWebGLProgram(u,[n,s],"float32")}var mC={kernelName:cm,backendName:"webgl",kernelFunc:eN};function rN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o,c=T.computeConv3DInfo(n.shape,l,i,1,a),u=new yl(c);return r.runWebGLProgram(u,[n,s],"float32")}var fC={kernelName:um,backendName:"webgl",kernelFunc:rN};function oN(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o,c=T.computeConv3DInfo(l,s.shape,a,1,i),u=new wl(c);return r.runWebGLProgram(u,[n,s],"float32")}var dC={kernelName:pm,backendName:"webgl",kernelFunc:oN};var nN=oe+`
  return cos(x);
`,sN=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${qt}
  return result;
`,iN=L({opSnippet:nN,packedOpSnippet:sN}),hC={kernelName:"Cos",backendName:"webgl",kernelFunc:iN};var aN=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,lN=L({opSnippet:aN}),gC={kernelName:gs,backendName:"webgl",kernelFunc:lN};var Il=class{constructor(t,r,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,l,c]=t,[u]=r,[p,m]=o;this.outputShape=[u,p,m,c];let f=n==="bilinear"?1:0,[d,g]=[`${a-1}.0`,`${l-1}.0`],[h,x,C]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[S,N,k]=m>1?[`${(l-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${S});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${N};

        float in_y = ${C};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${k};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var cN=e=>{let{inputs:t,backend:r,attrs:o}=e,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,u=new Il(n.shape,s.shape,a,l,c);return r.runWebGLProgram(u,[n,s,i],"float32")},xC={kernelName:Cs,backendName:"webgl",kernelFunc:cN};var Pr;(function(e){e.Prod="*",e.Sum="+"})(Pr||(Pr={}));var Un=class{constructor(t,r,o,n){this.op=t,this.outputShape=r,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===Pr.Prod?"1.0":"0.0",a=o?i:`getX(${bC(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${l-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${l}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${V(s)} coords = getOutputCoords();
        int end = ${CC(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${CC(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${bC(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function bC(e,t,r){if(e===1)return`${t}`;if(e===2)return`${t}.x, ${t}.y`;if(e===3)return`${t}.x, ${t}.y, ${t}.z`;if(e===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${r} for rank ${e} is not yet supported`)}function CC(e,t,r){if(e===1)return`${t}`;if(e===2)return`${t}.y`;if(e===3)return`${t}.z`;if(e===4)return`${t}.w`;throw new Error(`Cumulative ${r} for rank ${e} is not yet supported`)}function Tl(e,t,r,o,n,s){let i=t.shape.length,a=T.getAxesPermutation([o],i),l=t;a!=null&&(l=et({inputs:{x:t},backend:r,attrs:{perm:a}}));let c=T.getInnerMostAxes(1,i)[0];if(c!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=l.shape[c],p=at({inputs:{x:l},backend:r});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new Un(e,l.shape,!1,s),d=[[m]],g=p;p=r.runWebGLProgram(f,[p],p.dtype,d),r.disposeIntermediateTensorInfo(g)}if(n){let m=new Un(e,l.shape,n,s),f=p;p=r.runWebGLProgram(m,[p],p.dtype),r.disposeIntermediateTensorInfo(f)}if(a!=null){let m=T.getUndoAxesPermutation(a),f=et({inputs:{x:p},backend:r,attrs:{perm:m}});return r.disposeIntermediateTensorInfo(p),r.disposeIntermediateTensorInfo(l),f}return p}function uN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return Tl(Pr.Prod,n,r,s,i,a)}var yC={kernelName:xs,backendName:"webgl",kernelFunc:uN};function pN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return Tl(Pr.Sum,n,r,s,i,a)}var wC={kernelName:bs,backendName:"webgl",kernelFunc:pN};function mN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=r.readSync(n.dataId),c=r.readSync(s.dataId),u=Ba(l,c,s.dtype,s.shape,i);return r.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=r.bufferSync(n),c=r.bufferSync(s),u=ix(l,c,i,a);return r.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var vC={kernelName:mm,backendName:"webgl",kernelFunc:mN};var Sl=class{constructor(t,r,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=r,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${r};
      int offset_h = imod(h, ${r});
      int in_w = w / ${r};
      int offset_w = imod(w, ${r});
      int offset_d = (offset_h * ${r} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function fN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{blockSize:s,dataFormat:i}=o,a=n.shape[0],l=i==="NHWC"?n.shape[1]:n.shape[2],c=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=l*s,m=c*s,f=u/(s*s),d=i==="NHWC"?[a,p,m,f]:[a,f,p,m],g=new Sl(d,s,i);return r.runWebGLProgram(g,[n],n.dtype)}var IC={kernelName:ys,backendName:"webgl",kernelFunc:fN};var Ho=class{constructor(t,r=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Y(this.outputShape.length);let i=t.filterHeight,a=t.filterWidth,l=t.outChannels/t.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?c=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:c=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=r?"result += getBiasAtOutCoords();":"";r&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${a}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var qo=class{constructor(t,r=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Y(this.outputShape.length);let i=t.outChannels/t.inChannels,a=t.padInfo.left,l=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let C=x*2;if(f+=`
          xC = xCCorner + ${C*c};
          `,l===1){if(C<p&&(a%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }
              `,c===1&&C>0?f+=`
                xC${C} = vec4(xTexelC${C-2}.zw, xTexelC${C}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${C} = vec4(previous.zw, xTexelC${C}.xy);
                  } else {
                    xC${C} = vec4(0.0, 0.0, xTexelC${C}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xC${C} = xTexelC${C};
                `,C+1<p)){let S=a%2===0?b.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${S};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                    xTexelC${C+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${C+1}.zw = vec2(0.0);
                    }
                    xTexelC${C+1}Ready = 1;
                  }
                  `,c>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${C+1} = vec4(previous.zw, xTexelC${C+1}.xy);
                    } else {
                     xC${C+1} = vec4(0.0, 0.0, xTexelC${C+1}.xy);
                    }
                    `:f+=`
                    xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.xy);
                    `):S===1?f+=`
                    xC${C+1} = xTexelC${C};
                    `:f+=`
                    xCOffset = xC + ${S};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                      xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${C+1}.zw = vec2(0.0);
                      }
                      xTexelC${C+1}Ready = 1;
                    }

                    xC${C+1} = xTexelC${C+1};
                    `}}else C<p&&(a%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.0);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
              `,C+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${C+1} = vec4(xTexelC${C+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(
                  xTexelC${C}.xy, xTexelC${C+1}.xy);
              `,C+1<p&&(f+=`
                  xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
                `)));C<p&&(f+=`
            wTexel = getW(r, ${C}, d1, q);
            dotProd += xC${C} * vec4(wTexel.xz, wTexel.xz);
          `,C+1<p&&(f+=`
              wTexel = getW(r, ${C+1}, d1, q);
              dotProd += xC${C+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let h=r?"result += getBiasAtOutCoords();":"";r&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function dN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o,u=l;u==null&&(u=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=T.computeConv2DInfo(n.shape,s.shape,i,u,a,c,!0),m;E().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new qo(p):m=new Ho(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return r.runWebGLProgram(m,[n,s],"float32",f)}var TC={kernelName:ws,backendName:"webgl",kernelFunc:dN};var $l=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let r=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${r} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},El=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let r=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=r-1-t.padInfo.top,a=o-1-t.padInfo.left,l=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${r}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${r} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function hN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o,p=T.computeConv2DInfo(n.shape,u,i,a,l,c,!0),m=new $l(p);return r.runWebGLProgram(m,[n,s],"float32")}var SC={kernelName:fm,backendName:"webgl",kernelFunc:hN};function gN(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o,p=T.computeConv2DInfo(u,s.shape,i,a,l,c,!0),m=new El(p);return r.runWebGLProgram(m,[n,s],"float32")}var $C={kernelName:dm,backendName:"webgl",kernelFunc:gN};var Nl=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function xN(e){let{inputs:t,backend:r}=e,{x:o}=t,n=[...o.shape,...o.shape],s=b.sizeFromShape(o.shape),i=R({inputs:{x:o},backend:r,attrs:{shape:[s]}}),a=new Nl(s),l=r.runWebGLProgram(a,[i],i.dtype),c=R({inputs:{x:l},backend:r,attrs:{shape:n}});return r.disposeIntermediateTensorInfo(i),r.disposeIntermediateTensorInfo(l),c}var EC={kernelName:hm,backendName:"webgl",kernelFunc:xN};var kl=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:r,inWidth:o,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:l,dilationHeight:c,dilationWidth:u}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${a}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${r}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function bN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=T.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",l),u,p=new kl(c);u=r.runWebGLProgram(p,[n,s],"float32");let m=R({inputs:{x:u},backend:r,attrs:{shape:c.outShape}});return r.disposeIntermediateTensorInfo(u),m}var NC={kernelName:vs,backendName:"webgl",kernelFunc:bN};function CN(e){let{inputs:t,backend:r,attrs:o}=e,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=T.decodeEinsumEquation(n,s.length);T.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=T.getEinsumComputePath(a,l),p=u.length,m=null,f=i.length,d=[];for(let g=0;g<p;++g){for(let h of u[g]){let{permutationIndices:x,expandDims:C}=T.getEinsumPermutation(f,l[h]),S;T.isIdentityPermutation(x)?S=s[h]:(S=et({inputs:{x:s[h]},backend:r,attrs:{perm:x}}),d.push(S));let N=S.shape.slice();for(let k=0;k<C.length;++k)N.splice(C[k],0,1);b.arraysEqual(S.shape,N)||(S=R({inputs:{x:S},backend:r,attrs:{shape:N}}),d.push(S)),m===null?m=S:(m=Bn({inputs:{a:S,b:m},backend:r}),d.push(m))}g<p-1&&(c[g]>=0&&(m=Dr({inputs:{x:m},backend:r,attrs:{axis:c[g]-(i.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&r.disposeIntermediateTensorInfo(g);return m}var kC={kernelName:Ts,backendName:"webgl",kernelFunc:CN};var yN="return (x >= 0.0) ? x : (exp(x) - 1.0);",wN=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,vN=L({opSnippet:yN,packedOpSnippet:wN}),RC={kernelName:"Elu",backendName:"webgl",kernelFunc:vN};var IN="return (b >= 0.0) ? a : a * (b + 1.0);",TN=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,SN=e=>{let{inputs:t,backend:r}=e,{dy:o,y:n}=t,s=E().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Ht(TN,o.shape,n.shape):new Ot(IN,o.shape,n.shape);return r.runWebGLProgram(s,[o,n],o.dtype)},AC={kernelName:gm,backendName:"webgl",kernelFunc:SN};var $N=`
  return vec4(equal(a, b));
`,EN="return float(a == b);",NN=H({opSnippet:EN,packedOpSnippet:$N,dtype:"bool",cpuKernelImpl:px}),DC={kernelName:jr,backendName:"webgl",kernelFunc:NN};var kN=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${T.ERF_P};
  float a1 = ${T.ERF_A1};
  float a2 = ${T.ERF_A2};
  float a3 = ${T.ERF_A3};
  float a4 = ${T.ERF_A4};
  float a5 = ${T.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,RN=L({opSnippet:kN}),FC={kernelName:"Erf",backendName:"webgl",kernelFunc:RN};var AN=oe+`
  return exp(x);
`,DN=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Gp=L({opSnippet:AN,packedOpSnippet:DN,cpuKernelImpl:mx,dtype:"float32"}),_C={kernelName:"Exp",backendName:"webgl",kernelFunc:Gp};function Rl(e){let{inputs:t,attrs:r,backend:o}=e,{dim:n}=r,{input:s}=t,i=s.shape.length,a=s.shape.slice(),l=n;return n<0&&(b.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+n+1),a.splice(l,0,1),R({inputs:{x:s},backend:o,attrs:{shape:a}})}var PC={kernelName:Ss,backendName:"webgl",kernelFunc:Rl};var OC="return exp(x) - 1.0;",FN=L({opSnippet:OC,packedOpSnippet:OC,cpuKernelImpl:fx}),LC={kernelName:Yr,backendName:"webgl",kernelFunc:FN};var Vn=class{constructor(t,r,o){this.variableNames=["real","imag"];let n=r[1];this.outputShape=r;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=o?`${n}.0`:"1.0",a;if(t==="real")a="return real * expR - imag * expI;";else if(t==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${a}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Al(e,t,r){let o=r.texData.get(e.dataId),n=b.sizeFromShape(e.shape),s=e.shape[e.shape.length-1],i=n/s,a=R({inputs:{x:e},backend:r,attrs:{shape:[i,s]}}),l=a.shape,c=new Vn("real",l,t),u=new Vn("imag",l,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:l},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:l}],m=r.runWebGLProgram(c,p,"float32"),f=r.runWebGLProgram(u,p,"float32"),d=Lt({inputs:{real:m,imag:f},backend:r});r.disposeIntermediateTensorInfo(m),r.disposeIntermediateTensorInfo(f);let g=R({inputs:{x:d},backend:r,attrs:{shape:e.shape}});return r.disposeIntermediateTensorInfo(a),r.disposeIntermediateTensorInfo(d),g}function _N(e){let{inputs:t,backend:r}=e,{input:o}=t;return Al(o,!1,r)}var MC={kernelName:"FFT",backendName:"webgl",kernelFunc:_N};var Dl=class{constructor(t,r){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Me(e){let{backend:t,attrs:r}=e,{shape:o,value:n}=r,{dtype:s}=r;if(s=s||b.inferDtype(n),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(o));return i.fill(n),t.makeTensorInfo(o,s,i)}else{let i=new Dl(o,n),a=[[n]];return t.runWebGLProgram(i,[],s,a)}}var BC={kernelName:$s,backendName:"webgl",kernelFunc:Me};var Fl=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let r=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${r} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${r}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var GC={kernelName:Es,backendName:"webgl",kernelFunc:({inputs:e,backend:t})=>{let{image:r}=e,o=t,n=new Fl(r.shape);return o.runWebGLProgram(n,[r],r.dtype)}};var UC="return floor(x);",PN=L({opSnippet:UC,packedOpSnippet:UC,cpuKernelImpl:dx}),VC={kernelName:Zr,backendName:"webgl",kernelFunc:PN};var ON=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,LN=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,MN=H({opSnippet:ON,packedOpSnippet:LN,dtype:"int32"}),WC={kernelName:Qr,backendName:"webgl",kernelFunc:MN};var _l=class{constructor(t){this.variableNames=["A"];let r=ot(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${r.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Pl=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let r=ot(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${r.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${r.output} = result;
      }
    `}};var zC={kernelName:Vm,backendName:"webgl",kernelFunc:BN},Xo,Up=E().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function BN(e){let{inputs:t,backend:r,attrs:o}=e,{pixels:n}=t,{numChannels:s}=o,i=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[l,c]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,l],p=[c,l,s];if(a||i){let g=E().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Xo==null||g!==Up)&&(Up=g,Xo=document.createElement("canvas").getContext("2d",{willReadFrequently:Up})),Xo.canvas.width=l,Xo.canvas.height=c,Xo.drawImage(n,0,0,l,c),n=Xo.canvas}let m=r.makeTensorInfo(u,"int32");r.texData.get(m.dataId).usage=vt.PIXELS,r.gpgpu.uploadPixelDataToTexture(r.getTexture(m.dataId),n);let f=E().getBool("WEBGL_PACK")?new Pl(p):new _l(p),d=r.runWebGLProgram(f,[m],"int32");return r.disposeData(m.dataId),d}function GN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=T.convertConv2DDataFormat(u),h=T.computeConv2DInfo(n.shape,s.shape,l,p,c,m,!1,g),x,C=[],S=i!=null,N=a!=null,k=f==="leakyrelu",A=()=>{let _=[n,s],G=(U,K)=>{if(K==="NCHW"&&U.shape.length===1&&U.shape[0]!==1){let X=R({inputs:{x:U},backend:r,attrs:{shape:[U.shape[0],1,1]}});return C.push(X),X}return U};if(S&&_.push(G(i,u)),N&&_.push(G(a,u)),k){let U=r.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));_.push(U),C.push(U)}return _};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=gl({x:n,filter:s,convInfo:h,backend:r,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&E().getBool("WEBGL_EXP_CONV")){let _=f?Oe(f,!0):null,G=new Ko(h,S,_,N,k),U=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],K=A();x=r.runWebGLProgram(G,K,"float32",U)}else if(E().getBool("WEBGL_CONV_IM2COL"))x=xl({x:n,filter:s,convInfo:h,backend:r,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:d});else{let _=f?Oe(f,!1):null,G=new zo(h,S,_,N,k),U=A();x=r.runWebGLProgram(G,U,"float32")}let F=R({inputs:{x},backend:r,attrs:{shape:h.outShape}});return C.push(x),C.forEach(_=>r.disposeIntermediateTensorInfo(_)),F}var KC={kernelName:zm,backendName:"webgl",kernelFunc:GN};function UN(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dilations:u,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=o,d=[],g=u;g==null&&(g=[1,1]),b.assert(T.eitherStridesOrDilationsAreOne(l,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${g}'`);let h=T.computeConv2DInfo(n.shape,s.shape,l,g,c,p,!0),x=E().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,C=m?Oe(m,x):null,S=[n,s],N=i!=null,k=a!=null,A=m==="leakyrelu";if(N&&S.push(i),k&&S.push(a),A){let U=r.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));S.push(U),d.push(U)}let F;x?F=new qo(h,N,C,k,A):F=new Ho(h,N,C,k,A);let _=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],G=r.runWebGLProgram(F,S,"float32",_);return d.forEach(U=>r.disposeIntermediateTensorInfo(U)),G}var HC={kernelName:Km,backendName:"webgl",kernelFunc:UN};var Ol=class{constructor(t,r,o,n){this.sliceDim=t,this.strides=r,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=V(o.length),i=`
    int index;`;for(let a=0;a<this.sliceDim;a++)i+=`
          index = round(getIndices(coords[0], ${a}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[a]};
          flattenIndex += index * ${this.strides[a]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function VN(e){let{inputs:t,backend:r}=e,{params:o,indices:n}=t,s=n.shape,i=s[s.length-1],a=b.sizeFromShape(o.shape),[l,c,u,p]=T.prepareAndValidate(o,n),m=R({inputs:{x:n},backend:r,attrs:{shape:[c,i]}}),f=R({inputs:{x:o},backend:r,attrs:{shape:[b.sizeFromShape(o.shape)/u,u]}});if(r.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=r.readSync(n.dataId),C=r.bufferSync(o),S=hx(x,C,o.dtype,c,i,u,p,o.shape,a);return r.makeTensorInfo(l,o.dtype,S.values)}let d=new Ol(i,p,[c,u],o.shape),g=r.runWebGLProgram(d,[f,m],f.dtype),h=R({inputs:{x:g},backend:r,attrs:{shape:l}});return r.disposeIntermediateTensorInfo(m),r.disposeIntermediateTensorInfo(f),r.disposeIntermediateTensorInfo(g),h}var qC={kernelName:xm,backendName:"webgl",kernelFunc:VN};var Ll=class{constructor(t,r){this.variableNames=["A","indices"],this.outputShape=r,this.rank=r.length;let o=V(this.rank),n=WN(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function WN(e,t){let r=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<e.length;n++)n===2?o.push("index"):o.push(`${r[n]}`);return o.join()}function Vp(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,indices:s}=t,{axis:i,batchDims:a}=o,l=b.parseAxisParam(i,n.shape)[0];if(E().get("DEBUG")){let C=r.readSync(s.dataId),S=n.shape[l];for(let N=0;N<C.length;++N){let k=C[N];b.assert(k<=S-1&&k>=0,()=>`GatherV2: the index value ${k} is not in [0, ${S-1}]`)}}let c=T.segment_util.collectGatherOpShapeInfo(n,s,l,a),u=b.sizeFromShape(s.shape),p=[],m=R({inputs:{x:n},backend:r,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),f=R({inputs:{x:s},backend:r,attrs:{shape:[c.batchSize,u/c.batchSize]}});p.push(m),p.push(f);let d=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(r.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let C=r.bufferSync(f),S=r.bufferSync(m),N=gx(S,C,d);return p.forEach(k=>r.disposeIntermediateTensorInfo(k)),r.makeTensorInfo(c.outputShape,N.dtype,N.values)}let g=new Ll(m.shape,d),h=r.runWebGLProgram(g,[m,f],m.dtype);p.push(h);let x=R({inputs:{x:h},backend:r,attrs:{shape:c.outputShape}});return p.forEach(C=>r.disposeIntermediateTensorInfo(C)),x}var XC={kernelName:ks,backendName:"webgl",kernelFunc:Vp};var zN="return float(a > b);",KN=`
  return vec4(greaterThan(a, b));
`,HN=H({opSnippet:zN,packedOpSnippet:KN,cpuKernelImpl:xx,dtype:"bool"}),jC={kernelName:Jr,backendName:"webgl",kernelFunc:HN};var qN="return float(a >= b);",XN=`
  return vec4(greaterThanEqual(a, b));
`,jN=H({opSnippet:qN,packedOpSnippet:XN,dtype:"bool",cpuKernelImpl:bx}),YC={kernelName:to,backendName:"webgl",kernelFunc:jN};function YN(e){let{inputs:t,backend:r}=e,{input:o}=t;return Al(o,!0,r)}var ZC={kernelName:Rs,backendName:"webgl",kernelFunc:YN};var ZN="return float(!isnan(x) && !isinf(x));",QN=L({opSnippet:ZN,dtype:"bool"}),QC={kernelName:Ds,backendName:"webgl",kernelFunc:QN};var JN="return float(isinf(x));",t2=L({opSnippet:JN,dtype:"bool"}),JC={kernelName:Fs,backendName:"webgl",kernelFunc:t2};var e2="return float(isnan(x));",r2=L({opSnippet:e2,dtype:"bool"}),ty={kernelName:_s,backendName:"webgl",kernelFunc:r2};var o2="return float(a < b);",n2=`
  return vec4(lessThan(a, b));
`,s2=H({opSnippet:o2,packedOpSnippet:n2,cpuKernelImpl:Cx,dtype:"bool"}),ey={kernelName:eo,backendName:"webgl",kernelFunc:s2};var i2="return float(a <= b);",a2=`
  return vec4(lessThanEqual(a, b));
`,l2=H({opSnippet:i2,packedOpSnippet:a2,cpuKernelImpl:yx,dtype:"bool"}),ry={kernelName:ro,backendName:"webgl",kernelFunc:l2};function c2(e){let{backend:t,attrs:r}=e,{start:o,stop:n,num:s}=r,i=wx(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var oy={kernelName:bm,backendName:"webgl",kernelFunc:c2};var u2=oe+`
  return x < 0.0 ? 0./0. : log(x);
`,p2=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,m2=L({opSnippet:u2,packedOpSnippet:p2,cpuKernelImpl:vx}),ny={kernelName:"Log",backendName:"webgl",kernelFunc:m2};var f2=oe+`
  return log(1.0 + x);
`,d2=L({opSnippet:f2}),sy={kernelName:Os,backendName:"webgl",kernelFunc:d2};var h2="return float(a >= 1.0 && b >= 1.0);",g2=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,x2=H({opSnippet:h2,packedOpSnippet:g2,dtype:"bool"}),iy={kernelName:Ls,backendName:"webgl",kernelFunc:x2};var b2="return float(!(x >= 1.0));",C2=L({opSnippet:b2}),ay={kernelName:Ms,backendName:"webgl",kernelFunc:C2};var y2="return float(a >= 1.0 || b >= 1.0);",w2=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,v2=H({opSnippet:y2,packedOpSnippet:w2,dtype:"bool"}),ly={kernelName:Bs,backendName:"webgl",kernelFunc:v2};var Ml=class{constructor(t,r,o,n,s){this.variableNames=["x"],this.outputShape=[];let i=r,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var Bl=class{constructor(t,r,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=r,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var I2=e=>{let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o,c=E().getBool("WEBGL_PACK_NORMALIZATION")?new Bl(n.shape,s,i,a,l):new Ml(n.shape,s,i,a,l);return r.runWebGLProgram(c,[n],n.dtype)},cy={kernelName:"LRN",backendName:"webgl",kernelFunc:I2};var Gl=class{constructor(t,r,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=r,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${r})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${r} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var T2=e=>{let{inputs:t,backend:r,attrs:o}=e,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o,p=new Gl(n.shape,a,l,c,u);return r.runWebGLProgram(p,[n,s,i],n.dtype)},uy={kernelName:Cm,backendName:"webgl",kernelFunc:T2};function py(e,t,r,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(e.shape)/n,a=R({inputs:{x:e},attrs:{shape:[i,n]},backend:o}),l=Xt(a,e.dtype,"max",o),c=R({inputs:{x:l},attrs:{shape:r},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}function Wp(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=T.getAxesPermutation(c,a),p=u!=null,m=r.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let S=r.texData.get(f.dataId).values,N=new Array(a);for(let F=0;F<N.length;F++)N[F]=n.shape[u[F]];let k=Ar(S,n.shape,n.dtype,u,N);f=r.makeTensorInfo(N,n.dtype);let A=r.texData.get(f.dataId);A.values=k}else f=Qe(n,u,r);c=T.getInnerMostAxes(c.length,a)}T.assertAxesAreInnerMostDims("max",c,a);let[d,g]=T.computeOutAndReduceShapes(f.shape,c),h=d;i&&(h=T.expandShapeToKeepDim(d,l));let x;if(m){let S=r.texData.get(f.dataId).values,N=Ix(S,b.sizeFromShape(g),h,n.dtype);x=r.makeTensorInfo(h,n.dtype);let k=r.texData.get(x.dataId);k.values=N}else x=py(f,g,h,r);return p&&r.disposeIntermediateTensorInfo(f),x}var my={kernelName:"Max",backendName:"webgl",kernelFunc:Wp};var S2=Uo+`
  return max(a, b);
`,$2=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+qt+`
  return result;
`,E2=H({opSnippet:S2,packedOpSnippet:$2,cpuKernelImpl:Tx}),fy={kernelName:oo,backendName:"webgl",kernelFunc:E2};function N2(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t;ve(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(T.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=T.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return at({inputs:{x:n},backend:r});let p=new pe(u,"max",!1);return r.runWebGLProgram(p,[n],n.dtype)}var dy={kernelName:Gs,backendName:"webgl",kernelFunc:N2};function k2(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{filterSize:s,strides:i,pad:a,dataFormat:l,dimRoundingMode:c}=o,u=[1,1,1],p=T.computePool3DInfo(n.shape,s,i,u,a,c,l),m=new Je(p,"max",!1);return r.runWebGLProgram(m,[n],n.dtype)}var hy={kernelName:wm,backendName:"webgl",kernelFunc:k2};var Ul=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let r=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,i=t.effectiveFilterWidth,a=s-1-t.padInfo.top,l=i-1-t.padInfo.left,c=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Vl=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let r=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=l-1-t.padInfo.front,m=c-1-t.padInfo.top,f=u-1-t.padInfo.left,d=l*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${r}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${a}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function R2(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],m=T.computePool3DInfo(i.shape,a,l,p,c,u),f=new Je(m,"max",!0),d=r.runWebGLProgram(f,[i],i.dtype),g=new Vl(m),h=r.runWebGLProgram(g,[n,d],i.dtype);return r.disposeIntermediateTensorInfo(d),h}var gy={kernelName:vm,backendName:"webgl",kernelFunc:R2};function A2(e){let{inputs:t,backend:r,attrs:o}=e,{dy:n,input:s,output:i}=t,a=s;ve([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,m=T.computePool2DInfo(a.shape,l,c,1,u,p),f=!0,d=new pe(m,"max",f),g=r.runWebGLProgram(d,[a],a.dtype),h=new Ul(m),x=r.runWebGLProgram(h,[n,g],a.dtype);return r.disposeIntermediateTensorInfo(g),x}var xy={kernelName:ym,backendName:"webgl",kernelFunc:A2};function by(e,t,r,o){let n=new pe(r,"max",!1),s=o.runWebGLProgram(n,[e],"float32");n=new pe(r,"max",!0,!0,t);let i=o.runWebGLProgram(n,[e],"float32");return[s,i]}var Cy={kernelName:Im,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:r})=>{let{x:o}=e,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=r;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];b.assert(T.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=T.computePool2DInfo(o.shape,n,s,c,i),[p,m]=by(o,a,u,l);return[p,m]}};function yy(e,t,r,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(e.shape)/n,a=R({inputs:{x:e},attrs:{shape:[i,n]},backend:o}),l=Xt(a,"float32","mean",o),c=R({inputs:{x:l},attrs:{shape:r},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}var wy={kernelName:Us,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:r})=>{let{x:o}=e,{keepDims:n,axis:s}=t,i=r,a=o.shape.length,l=b.parseAxisParam(s,o.shape),c=l,u=T.getAxesPermutation(c,a),p=u!=null,m=i.shouldExecuteOnCPU([o]),f=[],d=o;if(p){if(m){let N=i.texData.get(d.dataId).values,k=new Array(a);for(let _=0;_<k.length;_++)k[_]=o.shape[u[_]];let A=Ar(N,o.shape,o.dtype,u,k);d=i.makeTensorInfo(k,o.dtype);let F=i.texData.get(d.dataId);F.values=A}else d=Qe(o,u,i);f.push(d),c=T.getInnerMostAxes(c.length,a)}T.assertAxesAreInnerMostDims("sum",c,a);let[g,h]=T.computeOutAndReduceShapes(d.shape,c),x=g;n&&(x=T.expandShapeToKeepDim(g,l));let C=yy(d,h,x,i);for(let S of f)i.disposeIntermediateTensorInfo(S);return C}};function D2(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=T.getAxesPermutation(c,a),p=n;u!=null&&(p=et({inputs:{x:n},backend:r,attrs:{perm:u}}),c=T.getInnerMostAxes(c.length,n.shape.length)),T.assertAxesAreInnerMostDims("min",c,a);let[m,f]=T.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(f),g=R({inputs:{x:p},backend:r,attrs:{shape:[-1,d]}}),h=Xt(g,g.dtype,"min",r),x;if(i){let C=T.expandShapeToKeepDim(m,l);x=R({inputs:{x:h},backend:r,attrs:{shape:C}})}else x=R({inputs:{x:h},backend:r,attrs:{shape:m}});return r.disposeIntermediateTensorInfo(g),r.disposeIntermediateTensorInfo(h),u!=null&&r.disposeIntermediateTensorInfo(p),x}var vy={kernelName:"Min",backendName:"webgl",kernelFunc:D2};var F2=Uo+`
  return min(a, b);
`,_2=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+qt+`
  return result;
`,P2=H({opSnippet:F2,packedOpSnippet:_2,cpuKernelImpl:Sx}),Iy={kernelName:no,backendName:"webgl",kernelFunc:P2};var Wl=class{constructor(t,r,o){this.variableNames=["x"],this.outputShape=r.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=V(n),i=r.map(u=>u[0]).join(","),a=r.map((u,p)=>u[0]+t[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var zl=class{constructor(t,r,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=r.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=V(n),i=r.map(d=>d[0]).join(","),a=r.map((d,g)=>d[0]+t[g]).join(","),l=it("rc",n),c=it("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
        rc = outputLoc;
        ${l[n-2]} += 1;
        if(${l[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${c.join()}), ${p});
          ${l[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${c.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var O2=({inputs:e,backend:t,attrs:r})=>{let{x:o}=e,{paddings:n,mode:s}=r,i=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new zl(o.shape,n,s):new Wl(o.shape,n,s);return t.runWebGLProgram(i,[o],o.dtype)},Ty={kernelName:Vs,backendName:"webgl",kernelFunc:O2};var L2=`if (b == 0.0) return NAN;
  return mod(a, b);`,M2=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+qt+`
  return result;
`,B2=H({opSnippet:L2,packedOpSnippet:M2}),Sy={kernelName:"Mod",backendName:"webgl",kernelFunc:B2};var Kl=class{constructor(t,r,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${r-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${r-1}));
      }
    `}};var G2=`
if (a == b) {
  return 1.0;
};
return a / b;`,U2=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,zp=H({opSnippet:G2,packedOpSnippet:U2,checkOutOfBounds:!0}),$y={kernelName:Is,backendName:"webgl",kernelFunc:zp};var Ey="return a - b;",Kp=H({opSnippet:Ey,packedOpSnippet:Ey,supportsComplex:!0,cpuKernelImpl:Hx}),Ny={kernelName:"Sub",backendName:"webgl",kernelFunc:Kp};function Hp(e){let{inputs:t,backend:r,attrs:o}=e,{logits:n}=t,{dim:s}=o,i=b.parseAxisParam([s],n.shape),a=Wp({inputs:{x:n},backend:r,attrs:{reductionIndices:i,keepDims:!1}}),l=T.expandShapeToKeepDim(a.shape,i),c=R({inputs:{x:a},backend:r,attrs:{shape:l}}),u=Kp({inputs:{a:n,b:c},backend:r}),p=Gp({inputs:{x:u},backend:r}),m=Dr({inputs:{x:p},backend:r,attrs:{axis:i,keepDims:!1}}),f=R({inputs:{x:m},backend:r,attrs:{shape:l}}),d=zp({inputs:{a:p,b:f},backend:r});return r.disposeIntermediateTensorInfo(a),r.disposeIntermediateTensorInfo(c),r.disposeIntermediateTensorInfo(u),r.disposeIntermediateTensorInfo(p),r.disposeIntermediateTensorInfo(m),r.disposeIntermediateTensorInfo(f),d}var ky={kernelName:fi,backendName:"webgl",kernelFunc:Hp};function V2(e){let{inputs:t,backend:r,attrs:o}=e,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o,l=a?n:Hp({inputs:{logits:n},backend:r,attrs:{dim:n.shape.length-1}}),c=l.shape[0],u=l.shape[1],p=new Kl(c,u,s),m=[[i]],f=r.runWebGLProgram(p,[l],"int32",m);return a||r.disposeIntermediateTensorInfo(l),f}var Ry={kernelName:Tm,backendName:"webgl",kernelFunc:V2};var W2=mt+`
  return -x;
`,z2=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function K2(e){let{inputs:t,backend:r}=e,{x:o}=t;if(r.shouldExecuteOnCPU([o])){let s=r.texData.get(o.dataId),[i,a]=Ex(s.values,o.shape,o.dtype);return r.makeTensorInfo(a,o.dtype,i)}let n;return E().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Pt(o.shape,z2):n=new yt(o.shape,W2),r.runWebGLProgram(n,[o],o.dtype)}var Ay={kernelName:"Neg",backendName:"webgl",kernelFunc:K2};var H2=ye.nonMaxSuppressionV3Impl;function q2(e){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:r,attrs:o}=e,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o,c=r.readSync(n.dataId),u=r.readSync(s.dataId),{selectedIndices:p}=H2(c,u,i,a,l);return r.makeTensorInfo([p.length],"int32",new Int32Array(p))}var Dy={kernelName:Ws,backendName:"webgl",kernelFunc:q2};var X2=ye.nonMaxSuppressionV4Impl;function j2(e){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:r,attrs:o}=e,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o,u=r.readSync(n.dataId),p=r.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=X2(u,p,i,a,l,c);return[r.makeTensorInfo([m.length],"int32",new Int32Array(m)),r.makeTensorInfo([],"int32",new Int32Array([f]))]}var Fy={kernelName:zs,backendName:"webgl",kernelFunc:j2};var Y2=ye.nonMaxSuppressionV5Impl;function Z2(e){T.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:r,attrs:o}=e,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o,u=r.readSync(n.dataId),p=r.readSync(s.dataId),m=i,f=a,d=l,g=c,{selectedIndices:h,selectedScores:x}=Y2(u,p,m,f,d,g);return[r.makeTensorInfo([h.length],"int32",new Int32Array(h)),r.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var _y={kernelName:Ks,backendName:"webgl",kernelFunc:Z2};var Hl=class{constructor(t,r,o,n){this.variableNames=["indices"],this.outputShape=[t,r],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var Q2=e=>{let{inputs:t,backend:r,attrs:o}=e,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o,c=b.sizeFromShape(n.shape),u=new Hl(c,i,a,l),p=R({inputs:{x:n},backend:r,attrs:{shape:[c]}}),m=r.runWebGLProgram(u,[p],s);r.disposeIntermediateTensorInfo(p);let f=[...n.shape,i],d=R({inputs:{x:m},backend:r,attrs:{shape:f}});return r.disposeIntermediateTensorInfo(m),d},Py={kernelName:qs,backendName:"webgl",kernelFunc:Q2};function Wn(e){let{inputs:t,backend:r}=e,{x:o}=t;if(o.dtype==="complex64"){let n=Le({inputs:{input:o},backend:r}),s=Wn({inputs:{x:n},backend:r}),i=_r({inputs:{input:o},backend:r}),a=Wn({inputs:{x:i},backend:r}),l=Lt({inputs:{real:s,imag:a},backend:r});return r.disposeIntermediateTensorInfo(n),r.disposeIntermediateTensorInfo(s),r.disposeIntermediateTensorInfo(i),r.disposeIntermediateTensorInfo(a),l}else return Me({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:r})}var Oy={kernelName:vi,backendName:"webgl",kernelFunc:Wn};function Ly(e){let{inputs:t,backend:r}=e,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Le({inputs:{input:o},backend:r}),s=Ly({inputs:{x:n},backend:r}),i=_r({inputs:{input:o},backend:r}),a=Wn({inputs:{x:i},backend:r}),l=Lt({inputs:{real:s,imag:a},backend:r});return r.disposeIntermediateTensorInfo(n),r.disposeIntermediateTensorInfo(s),r.disposeIntermediateTensorInfo(i),r.disposeIntermediateTensorInfo(a),l}else return Me({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:r})}var My={kernelName:Hs,backendName:"webgl",kernelFunc:Ly};function J2(e){let{inputs:t,backend:r,attrs:o}=e,{axis:n}=o;if(t.length===1)return Rl({inputs:{input:t[0]},backend:r,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=Rl({inputs:{input:u},backend:r,attrs:{dim:n}});return a.push(p),p}),c=Bp({inputs:l,backend:r,attrs:{axis:n}});return a.forEach(u=>r.disposeIntermediateTensorInfo(u)),c}var By={kernelName:Xs,backendName:"webgl",kernelFunc:J2};var ql=class{constructor(t,r,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=r.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=V(n),i=r.map(c=>c[0]).join(","),a=r.map((c,u)=>c[0]+t[u]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Xl=class{constructor(t,r,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=r.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=V(n),i=r.map(g=>g[0]).join(","),a=r.map((g,h)=>g[0]+t[h]).join(","),l=it("rc",n),c=it("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${l[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${l[n-2]} += 1;
       if(${l[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${l[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${c.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var qp=e=>{let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{paddings:s,constantValue:i}=o;if(b.sizeFromShape(n.shape)===0){let c=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return Me({backend:r,attrs:{shape:c,value:i,dtype:n.dtype}})}let a=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Xl(n.shape,s,i):new ql(n.shape,s,i),l=[[i]];return r.runWebGLProgram(a,[n],n.dtype,l)},Gy={kernelName:js,backendName:"webgl",kernelFunc:qp};var tk=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,ek=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+qt+`
  return result;
`,rk=H({opSnippet:tk,packedOpSnippet:ek}),Uy={kernelName:"Pow",backendName:"webgl",kernelFunc:rk};function ok(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=[],c=b.parseAxisParam(s,n.shape),u=c,p=T.getAxesPermutation(u,a),m=n;p!=null&&(m=et({inputs:{x:n},backend:r,attrs:{perm:p}}),u=T.getInnerMostAxes(u.length,a),l.push(m)),T.assertAxesAreInnerMostDims("prod",u,a);let f;if(r.shouldExecuteOnCPU([m])){let d=r.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=kx(m.shape,m.dtype,d,u);f=r.makeTensorInfo(h,x,g)}else{let[d,g]=T.computeOutAndReduceShapes(m.shape,u),h=b.sizeFromShape(g),x=R({inputs:{x:m},backend:r,attrs:{shape:[-1,h]}}),C=mr(n.dtype),S=Xt(x,C,"prod",r);f=R({inputs:{x:S},backend:r,attrs:{shape:d}}),l.push(x),l.push(S)}if(i){l.push(f);let d=T.expandShapeToKeepDim(f.shape,c);f=R({inputs:{x:f},backend:r,attrs:{shape:d}})}return l.forEach(d=>r.disposeIntermediateTensorInfo(d)),f}var Vy={kernelName:en,backendName:"webgl",kernelFunc:ok};function nk(e){let{inputs:t,backend:r,attrs:o}=e,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>r.readSync(x.dataId)),c=n.map(x=>x.shape),u=r.readSync(s.dataId),p=r.readSync(i.dataId),[m,f,d]=Rx(l,c,u,s.shape,s.dtype,p,i.shape,a),g=m.map(x=>r.makeTensorInfo([x.length],"int32",x)),h=r.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var Wy={kernelName:Sm,backendName:"webgl",kernelFunc:nk};function sk(e){let{inputs:t,backend:r}=e,{starts:o,limits:n,deltas:s}=t,i=r.readSync(o.dataId),a=r.readSync(n.dataId),l=r.readSync(s.dataId),[c,u]=Ax(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=r.makeTensorInfo([c.length],"int32",c),m=r.makeTensorInfo([u.length],o.dtype,u);return[p,m]}var zy={kernelName:$m,backendName:"webgl",kernelFunc:sk};function ik(e){let{inputs:t,backend:r,attrs:o}=e,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=r.readSync(n.dataId),u=r.readSync(s.dataId),p=r.readSync(i.dataId),m=a.map(h=>r.readSync(h.dataId)),f=a.map(h=>h.shape),[d,g]=Dx(c,n.shape,u,s.shape,s.dtype,p,i.shape,m,f,l);return r.makeTensorInfo(d,s.dtype,g)}var Ky={kernelName:Em,backendName:"webgl",kernelFunc:ik};var Xp=e=>{let{backend:t,attrs:r}=e,{start:o,stop:n,step:s,dtype:i}=r,a=Fx(o,n,s,i);return t.makeTensorInfo([a.length],i,a)},Hy={kernelName:Zs,backendName:"webgl",kernelFunc:Xp};var ak="return 1.0 / x;",lk=L({opSnippet:ak}),qy={kernelName:Qs,backendName:"webgl",kernelFunc:lk};var ck=mt+`
  return (x < 0.0) ? 0.0 : x;
`,uk=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,pk=L({opSnippet:ck,packedOpSnippet:uk}),Xy={kernelName:Js,backendName:"webgl",kernelFunc:pk};var mk=mt+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,fk=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,dk=L({opSnippet:mk,packedOpSnippet:fk}),jy={kernelName:oi,backendName:"webgl",kernelFunc:dk};var jl=class{constructor(t,r,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,r,o,c];let u=[n&&r>1?a-1:a,n&&o>1?l-1:l],p=[n&&r>1?r-1:r,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Yl=class{constructor(t,r,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,r,o,c];let u=[n&&r>1?a-1:a,n&&o>1?l-1:l],p=[n&&r>1?r-1:r,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function hk(e){let{inputs:t,backend:r,attrs:o}=e,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=E().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Yl(n.shape,l,c,s,i):new jl(n.shape,l,c,s,i);return r.runWebGLProgram(u,[n],"float32")}var Yy={kernelName:ri,backendName:"webgl",kernelFunc:hk};var Zl=class{constructor(t,r,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=r;let[,n,s]=r,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function gk(e){let{inputs:t,backend:r,attrs:o}=e,{images:n,dy:s}=t,{alignCorners:i}=o,a=new Zl(s.shape,n.shape,i);return r.runWebGLProgram(a,[s],s.dtype)}var Zy={kernelName:km,backendName:"webgl",kernelFunc:gk};var Ql=class{constructor(t,r,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,r,o,c];let u=[n&&r>1?a-1:a,n&&o>1?l-1:l],p=[n&&r>1?r-1:r,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Jl=class{constructor(t,r,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,r,o,c];let u=[n&&r>1?a-1:a,n&&o>1?l-1:l],p=[n&&r>1?r-1:r,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function xk(e){let{inputs:t,backend:r,attrs:o}=e,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=E().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Jl(n.shape,l,c,s,i):new Ql(n.shape,l,c,s,i);return r.runWebGLProgram(u,[n],n.dtype)}var Qy={kernelName:ei,backendName:"webgl",kernelFunc:xk};var tc=class{constructor(t,r,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=r;let[,n,s]=r,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],m=1/u,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function bk(e){let{inputs:t,backend:r,attrs:o}=e,{images:n,dy:s}=t,{alignCorners:i}=o,a=new tc(s.shape,n.shape,i);return r.runWebGLProgram(a,[s],s.dtype)}var Jy={kernelName:Nm,backendName:"webgl",kernelFunc:bk};var ec=class{constructor(t,r){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=a=>r.indexOf(a)!==-1&&t[a]!==1?`${t[a]} - coords[${a}] - 1`:`coords[${a}]`,s=t.map((a,l)=>n(l)).join(","),i=V(o);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var rc=class{constructor(t,r){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=it("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,i=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,a=V(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${a} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(n.slice())};
          if(${s}){
            result.g = ${c(n.slice())};
          }
          if(${i}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(d){return m(d)}function c(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let g=t.map((C,S)=>f(S,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return r.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function Ck(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{dims:s}=o,i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return at({inputs:{x:n},backend:r});let l=E().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new rc(n.shape,a):new ec(n.shape,a);return r.runWebGLProgram(l,[n],n.dtype)}var tw={kernelName:ni,backendName:"webgl",kernelFunc:Ck};var oc=class{constructor(t,r){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof r=="number"?s=`float outputValue = ${r.toFixed(2)};`:s=`
        vec3 fill = vec3(${r.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var ew={kernelName:Ti,backendName:"webgl",kernelFunc:({inputs:e,attrs:t,backend:r})=>{let{image:o}=e,{radians:n,fillValue:s,center:i}=t,a=r,l=new oc(o.shape,s),[c,u]=T.getImageCenter(i,o.shape[1],o.shape[2]),p=[[c,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(l,[o],o.dtype,p)}};var yk=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,wk=L({opSnippet:yk}),rw={kernelName:si,backendName:"webgl",kernelFunc:wk};var vk="return inversesqrt(x);",Ik=L({opSnippet:vk,cpuKernelImpl:_x}),ow={kernelName:ao,backendName:"webgl",kernelFunc:Ik};var tr=class{constructor(t,r,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let c=V(s.length),u=V(i.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=r>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${r}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var nc=class{constructor(t,r,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let c=V(s.length),u=V(i.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let d=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let h=`getDefaultValue(${g})`,x=r>1?"strides[j]":"strides",C=r>1?"strides[j + 1]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${r}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${r}) {
                flattenedIndex += index.yw * ${C};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function Tk(e){let{inputs:t,backend:r,attrs:o}=e,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=T.calculateShapes(s,n,i),m=[p/c,c];if(p===0)return r.makeTensorInfo(i,n.dtype);let f=R({inputs:{x:n},backend:r,attrs:{shape:[l,a]}}),d=R({inputs:{x:s},backend:r,attrs:{shape:[l,c]}}),g=r.makeTensorInfo([],"float32",new Float32Array([0])),h;E().getBool("WEBGL_PACK")?h=new nc(l,a,f.shape.length,d.shape.length,u,m):h=new tr(l,a,f.shape.length,d.shape.length,u,m);let x=r.runWebGLProgram(h,[d,f,g],d.dtype),C=R({inputs:{x},backend:r,attrs:{shape:i}});return r.disposeIntermediateTensorInfo(f),r.disposeIntermediateTensorInfo(d),r.disposeIntermediateTensorInfo(x),r.disposeIntermediateTensorInfo(g),C}var nw={kernelName:Rm,backendName:"webgl",kernelFunc:Tk};var sc=class{constructor(t,r,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(r+1))}; ++i) { if (left >= right) break;`,a=E().getNumber("WEBGL_VERSION")===2?s:i,l=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function Sk(e){let{inputs:t,backend:r,attrs:o}=e,{sortedSequence:n,values:s}=t,{side:i}=o,a=new sc(n.shape[0],n.shape[1],s.shape[1],i),l=[[n.shape[1]]];return r.runWebGLProgram(a,[n,s],"int32",l)}var sw={kernelName:Dm,backendName:"webgl",kernelFunc:Sk};var ic=class{constructor(t,r,o){this.variableNames=["c","a","b"],this.outputShape=r;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],c=[];for(let u=0;u<r.length;u++)c.push(`${a[u]}`),u<t&&l.push(`${a[u]}`);n=l.join(),s=c.join()}let i=V(o);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function $k(e){let{inputs:t,backend:r}=e,{condition:o,t:n,e:s}=t,i=new ic(o.shape.length,n.shape,n.shape.length);return r.runWebGLProgram(i,[o,n,s],St(n.dtype,s.dtype))}var iw={kernelName:ii,backendName:"webgl",kernelFunc:$k};var Ek=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${T.SELU_SCALEALPHA};
  float scale = ${T.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,Nk=L({opSnippet:Ek}),aw={kernelName:ai,backendName:"webgl",kernelFunc:Nk};var kk=oe+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,Rk=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Ak=L({opSnippet:kk,packedOpSnippet:Rk,cpuKernelImpl:Ox}),lw={kernelName:lo,backendName:"webgl",kernelFunc:Ak};var Dk=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,Fk=L({opSnippet:Dk}),cw={kernelName:ci,backendName:"webgl",kernelFunc:Fk};var _k=oe+`
  return sin(x);
`,Pk=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${qt}
  return result;
`,Ok=L({opSnippet:_k,packedOpSnippet:Pk}),uw={kernelName:"Sin",backendName:"webgl",kernelFunc:Ok};var Lk=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Mk=L({opSnippet:Lk}),pw={kernelName:li,backendName:"webgl",kernelFunc:Mk};var Bk=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,Gk=L({opSnippet:Bk}),mw={kernelName:ui,backendName:"webgl",kernelFunc:Gk};var Uk=e=>{let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{blockShape:s,paddings:i}=o;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((x,C)=>x*C),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<n.shape.length;++x)l.push([0,0]);let c=[],u=qp({inputs:{x:n},backend:r,attrs:{paddings:l,constantValue:0}}),p=T.getReshaped(u.shape,s,a,!1),m=T.getPermuted(p.length,s.length,!1),f=T.getReshapedPermuted(u.shape,s,a,!1),d=R({inputs:{x:u},backend:r,attrs:{shape:p}}),g=et({inputs:{x:d},backend:r,attrs:{perm:m}}),h=R({inputs:{x:g},backend:r,attrs:{shape:f}});return c.push(u),c.push(d),c.push(g),c.forEach(x=>r.disposeIntermediateTensorInfo(x)),h},fw={kernelName:pi,backendName:"webgl",kernelFunc:Uk};function Vk(e){let{inputs:t,backend:r}=e,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=r.readSync(o.dataId),l=r.readSync(n.dataId),c=r.readSync(s.dataId),u=r.readSync(i.dataId)[0],[p,m,f,d,g]=Mx(a,o.shape,o.dtype,l,n.dtype,c,u);return[r.makeTensorInfo(m,o.dtype,p),r.makeTensorInfo([m[0]],n.dtype,f),r.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),r.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var dw={kernelName:Fm,backendName:"webgl",kernelFunc:Vk};function Wk(e){let{inputs:t,backend:r}=e,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(r.readSync(n.dataId)),a=r.readSync(o.dataId),l=Array.from(r.readSync(s.dataId)),[c,u,p]=Bx(a,o.shape,o.dtype,i,l);return[r.makeTensorInfo(u,o.dtype,c),r.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var hw={kernelName:_m,backendName:"webgl",kernelFunc:Wk};function zk(e){let{inputs:t,backend:r}=e,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=r.readSync(o.dataId),a=r.readSync(n.dataId),l=r.readSync(s.dataId),[c,u]=Ua(i,o.shape,o.dtype,a,l,!0);return r.makeTensorInfo(u,o.dtype,c)}var gw={kernelName:Pm,backendName:"webgl",kernelFunc:zk};function Kk(e){let{inputs:t,backend:r}=e,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=r.readSync(o.dataId),a=r.readSync(n.dataId),l=r.readSync(s.dataId),[c,u]=Ua(i,o.shape,o.dtype,a,l);return r.makeTensorInfo(u,o.dtype,c)}var xw={kernelName:Om,backendName:"webgl",kernelFunc:Kk};function Hk(e){let{inputs:t,backend:r,attrs:o}=e,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:m}=T.calculateShapes(s,n,a),f=!1;if(s.dtype==="string"){let x=r.bufferSync(n),C=r.bufferSync(s),S=b.decodeString(r.readSync(i.dataId)[0]),N=Px(x,C,a,m,u,c,l,p,S,f);return r.makeTensorInfo(a,N.dtype,N.values)}let d=new tr(c,l,n.shape.length,s.shape.length,p,[m,1],f),g=r.runWebGLProgram(d,[s,n,i],s.dtype),h=R({inputs:{x:g},backend:r,attrs:{shape:a}});return r.disposeIntermediateTensorInfo(g),h}var bw={kernelName:Lm,backendName:"webgl",kernelFunc:Hk};function qk(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=T.prepareSplitSize(n,s,a),c=n.shape.length,u=new Array(c).fill(0),p=n.shape.slice();return l.map(m=>{let f=[...p];f[a]=m;let d=me({inputs:{x:n},backend:r,attrs:{begin:u,size:f}});return u[a]+=m,d})}var Cw={kernelName:mi,backendName:"webgl",kernelFunc:qk};var yw="return sqrt(x);",Xk=L({opSnippet:yw,packedOpSnippet:yw,cpuKernelImpl:Gx}),ww={kernelName:co,backendName:"webgl",kernelFunc:Xk};var jk="return x * x;",Yk=L({opSnippet:jk}),vw={kernelName:Mm,backendName:"webgl",kernelFunc:Yk};var Iw="return (a - b) * (a - b);",Zk=H({opSnippet:Iw,packedOpSnippet:Iw}),Tw={kernelName:uo,backendName:"webgl",kernelFunc:Zk};function Qk(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=r.readSync(n.dataId),i=T.fromUint8ToStringArray(s),a=Ux(i,"string",o);return r.makeTensorInfo(n.shape,"string",a)}var Sw={kernelName:di,backendName:"webgl",kernelFunc:Qk};function Jk({inputs:e,attrs:t,backend:r}){let{x:o}=e,n=mt+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new yt(o.shape,n);return r.runWebGLProgram(s,[o],o.dtype)}var $w={kernelName:Ii,backendName:"webgl",kernelFunc:Jk};var ac=class{constructor(t,r,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=V(o.length),i=V(o.length),a="";if(n===1)a="coords * strides + begin";else{let l=0;a=o.map((c,u)=>(l++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${l-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${r});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function tR(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:C,end:S,strides:N}=Ft.sliceInfo(n.shape,s,i,a,l,c,u,p,m),k;if(g)k=R({inputs:{x:n},backend:r,attrs:{shape:d}});else if(h||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let F=Ft.computeOutShape(C,S,N),_=me({inputs:{x:n},backend:r,attrs:{begin:C,size:F}});k=R({inputs:{x:_},backend:r,attrs:{shape:d}}),r.disposeIntermediateTensorInfo(_)}else if(r.shouldExecuteOnCPU([n])){let _=r.readSync(n.dataId),G=Z(n.shape,n.dtype,_),U=Vx(f,G,N,C);k=r.makeTensorInfo(d,n.dtype,U.values)}else{let _=new ac(C,N,f);k=r.runWebGLProgram(_,[n],n.dtype)}let A=R({inputs:{x:k},backend:r,attrs:{shape:d}});return r.disposeIntermediateTensorInfo(k),A}var Ew={kernelName:hi,backendName:"webgl",kernelFunc:tR};function eR(e){let{inputs:t,backend:r,attrs:o}=e,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,m=r.readSync(u.dataId),f=r.readSync(p.dataId),[d,g]=Wx(m,f,n,s,i,a,l,c);return[r.makeTensorInfo([d.length],"string",d),r.makeTensorInfo(p.shape,"int32",g)]}var Nw={kernelName:Bm,backendName:"webgl",kernelFunc:eR};function rR(e){let{inputs:t,backend:r,attrs:o}=e,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=r.readSync(s.dataId),l=r.readSync(i.dataId)[0],[c,u,p]=zx(a,l,n),m=u.length;return[r.makeTensorInfo([m,2],"int32",c),r.makeTensorInfo([m],"string",u),r.makeTensorInfo([2],"int32",new Int32Array(p))]}var kw={kernelName:Gm,backendName:"webgl",kernelFunc:rR};function oR(e){let{inputs:t,backend:r,attrs:o}=e,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=r.readSync(s.dataId),a=Kx(i,n);return r.makeTensorInfo(s.shape,"int32",a)}var Rw={kernelName:Um,backendName:"webgl",kernelFunc:oR};var nR="return tan(x);",sR=L({opSnippet:nR}),Aw={kernelName:"Tan",backendName:"webgl",kernelFunc:sR};var iR=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,aR=L({opSnippet:iR}),Dw={kernelName:gi,backendName:"webgl",kernelFunc:aR};function lR(e){let{inputs:t,backend:r,attrs:o}=e,{tensor:n,indices:s,updates:i}=t,{}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=T.calculateShapes(i,s,n.shape),m=[p/c,c];if(p===0)return r.makeTensorInfo(n.shape,s.dtype);let f=R({inputs:{x:s},backend:r,attrs:{shape:[l,a]}}),d=R({inputs:{x:i},backend:r,attrs:{shape:[l,c]}}),g=R({inputs:{x:n},backend:r,attrs:{shape:m}}),h=new tr(l,a,f.shape.length,d.shape.length,u,m,!1,!0),x=r.runWebGLProgram(h,[d,f,g],g.dtype),C=R({inputs:{x},backend:r,attrs:{shape:n.shape}});return r.disposeIntermediateTensorInfo(f),r.disposeIntermediateTensorInfo(d),r.disposeIntermediateTensorInfo(g),r.disposeIntermediateTensorInfo(x),C}var Fw={kernelName:Am,backendName:"webgl",kernelFunc:lR};var lc=class{constructor(t,r){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[i]*r[i];this.outputShape=o,this.rank=o.length;let n=V(this.rank),s=cR(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function cR(e){let t=e.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${e[0]})`;let r=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<e.length;n++)o.push(`imod(${r[n]}, ${e[n]})`);return o.join()}function jp(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let l=r.readSync(n.dataId),c=n.dtype==="string"?l.map(m=>b.decodeString(m)):l,u=Z(n.shape,n.dtype,c),p=qx(u,s);return r.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new lc(n.shape,s);return r.runWebGLProgram(i,[n],n.dtype)}var _w={kernelName:po,backendName:"webgl",kernelFunc:jp};var cc=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},uc=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Or(e,t){t!==null&&e.disposeIntermediateTensorInfo(t)}function Pw(e){let t=1;for(;t<e;)t*=2;return t}function uR(e){let{inputs:t,backend:r,attrs:o}=e,{x:n}=t,{k:s,sorted:i}=o,a=E().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=E().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(r.shouldExecuteOnCPU([n])||u<a||s>l){let U=r.readSync(n.dataId),[K,X]=Xx(U,c,n.dtype,s,i);return[r.makeTensorInfo(K.shape,K.dtype,K.values),r.makeTensorInfo(X.shape,X.dtype,X.values)]}if(s===0)return c[c.length-1]=0,[r.makeTensorInfo(c,n.dtype,[]),r.makeTensorInfo(c,"int32",[])];if(u===1)return[n,Me({attrs:{shape:c,dtype:"int32",value:0},backend:r})];let p=r.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?r.unpackTensor(n):n,g=b.sizeFromShape(c)/u,h=R({inputs:{x:f},attrs:{shape:[g,u]},backend:r});m&&Or(r,f);let x=Pw(s),C=Pw(u),S=null,N=()=>S===null?[h,h]:[h,S],k=(U,K,X)=>{let Mt=N(),wt=new cc(X),Zt=[[u],[S===null?1:0],[Number.NEGATIVE_INFINITY],[U],[K]],ne=S;S=r.runWebGLProgram(wt,Mt,"int32",Zt),Or(r,ne)};for(let U=1;U<x;U*=2){let K=U*2;for(let X=U;X>=1;X/=2)k(K,X,[g,C])}for(let U=C;U>x;U/=2){let K=N(),X=new uc([g,U/2]),wt=[[u],[S===null?1:0],[x]],It=S;S=r.runWebGLProgram(X,K,"int32",wt),Or(r,It);let Zt=x/2,ne=Zt*2;for(let $t=Zt;$t>=1;$t/=2)k(ne,$t,S.shape)}let A=S;S=me({inputs:{x:S},backend:r,attrs:{begin:0,size:[g,s]}}),Or(r,A);let F=Vp({inputs:{x:h,indices:S},backend:r,attrs:{axis:1,batchDims:1}});Or(r,h);let _=c.slice(0,-1);_.push(s),A=S,S=R({inputs:{x:S},attrs:{shape:_},backend:r}),Or(r,A);let G=F;return F=R({inputs:{x:F},attrs:{shape:_},backend:r}),Or(r,G),[F,S]}var Ow={kernelName:xi,backendName:"webgl",kernelFunc:uR};var pc=class{constructor(t,r,o,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=o==="nearest"?1:2,l;switch(n){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${r}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${r}));
                float mapY = mapCoord(inY, float(${t}));

                if (${a} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function pR(e){let{inputs:t,backend:r,attrs:o}=e,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=o,[u,p,m,f]=n.shape,[d,g]=c??[p,m],h=[u,d,g,f],x=new pc(p,m,i,a,l,h);return r.runWebGLProgram(x,[n,s],"float32")}var Lw={kernelName:bi,backendName:"webgl",kernelFunc:pR};function mR(e){let{inputs:t,attrs:r,backend:o}=e,{axis:n}=r,{x:s}=t;ve(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=o.readSync(s.dataId),{outputValues:a,outputShape:l,indices:c}=jx(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var Mw={kernelName:Ci,backendName:"webgl",kernelFunc:mR};function fR(e){let{inputs:t,backend:r,attrs:o}=e,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,l=n.shape[s],c=new Array(a-1),u=0;for(let g=0;g<a;g++)g!==s&&(c[u++]=i.shape[g]);let p=[],m=new Array(a).fill(0),f=i.shape.slice();f[s]=1;let d=new Array(l);for(let g=0;g<d.length;g++){m[s]=g;let h=me({inputs:{x:i},backend:r,attrs:{begin:m,size:f}}),x=R({inputs:{x:h},backend:r,attrs:{shape:c}});d[g]=x,p.push(h)}return p.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}var Bw={kernelName:yi,backendName:"webgl",kernelFunc:fR};var mc=class{constructor(t,r){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,i=t.numSegments,a=i*Math.ceil(s/o);this.outputShape=[n,a];let l="0.0",c="sumValue",u=Math.floor(o/4)*4,p=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${c});
      }
    `}};function dR(e){let{inputs:t,backend:r,attrs:o}=e,{x:n,segmentIds:s}=t,{numSegments:i}=o,a=n.shape.length,l=[],c=0,u=T.getAxesPermutation([c],a),p=n;u!=null&&(p=et({inputs:{x:n},backend:r,attrs:{perm:u}}),l.push(p),c=T.getInnerMostAxes(1,a)[0]);let m=T.segment_util.computeOutShape(p.shape,c,i),f=b.sizeFromShape([p.shape[c]]),d=R({inputs:{x:p},backend:r,attrs:{shape:[-1,f]}});l.push(d);let g=mr(n.dtype),h=(N,k,A,F,_)=>{let G=N.shape[0],U=N.shape[1],K=T.segment_util.segOpComputeOptimalWindowSize(U,_),X={windowSize:K,inSize:U,batchSize:G,numSegments:_},Mt=new mc(X,k),wt=r.compileAndRun(Mt,[N,A],F);if(l.push(wt),wt.shape[1]===_)return wt;let It=Xp({backend:r,attrs:{start:0,stop:_,step:1,dtype:"float32"}}),Zt=jp({inputs:{x:It},backend:r,attrs:{reps:[U/K]}});return l.push(It),l.push(Zt),h(wt,k,Zt,F,_)},x=h(d,"unsortedSegmentSum",s,g,i),C=R({inputs:{x},backend:r,attrs:{shape:m}}),S=C;if(u!=null){l.push(C);let N=T.getUndoAxesPermutation(u);S=et({inputs:{x:S},backend:r,attrs:{perm:N}})}return l.forEach(N=>r.disposeIntermediateTensorInfo(N)),S}var Gw={kernelName:wi,backendName:"webgl",kernelFunc:dR};var hR=[vb,Tb,Sb,$b,Nb,kb,Rb,Ab,_b,Pb,Ob,Lb,Mb,Bb,Gb,Ub,Vb,Wb,zb,Kb,Hb,Xb,jb,Yb,Zb,eC,oC,nC,mb,iC,lC,cC,uC,pC,mC,fC,dC,hC,gC,xC,yC,wC,vC,IC,TC,SC,$C,EC,NC,kC,RC,AC,DC,FC,_C,PC,LC,MC,BC,GC,VC,WC,zC,KC,HC,qC,XC,jC,YC,pb,ZC,aC,QC,JC,ty,fb,ey,ry,oy,ny,sy,iy,ay,ly,cy,uy,my,fy,dy,hy,gy,xy,Cy,wy,vy,Iy,Ty,Sy,Ry,gb,Ay,Dy,Fy,_y,Qb,Py,My,By,Gy,Uy,db,Vy,Wy,zy,Ky,Hy,Jb,$y,qy,Xy,jy,bb,Yy,Zy,Qy,Jy,tw,ew,rw,ow,nw,sw,iw,aw,lw,cw,uw,pw,qb,ky,mw,fw,dw,hw,gw,xw,bw,Cw,ww,vw,Tw,Sw,$w,Ew,Nw,kw,Rw,Ny,yb,Aw,Dw,Fw,_w,Ow,Lw,wb,Mw,Bw,Gw,Oy];for(let e of hR)qm(e);I().prototype.abs=function(){return this.throwIfDisposed(),zt(this)};I().prototype.acos=function(){return this.throwIfDisposed(),Yc(this)};I().prototype.acosh=function(){return this.throwIfDisposed(),Zc(this)};I().prototype.add=function(e){return this.throwIfDisposed(),W(this,e)};I().prototype.all=function(e,t){return this.throwIfDisposed(),Gf(this,e,t)};I().prototype.any=function(e,t){return this.throwIfDisposed(),Vf(this,e,t)};I().prototype.argMax=function(e){return this.throwIfDisposed(),Wf(this,e)};I().prototype.argMin=function(e){return this.throwIfDisposed(),zf(this,e)};I().prototype.asScalar=function(){return this.throwIfDisposed(),$(this.size===1,()=>"The array must have only 1 element."),D(this,[])};I().prototype.asType=function(e){return this.throwIfDisposed(),q(this,e)};I().prototype.as1D=function(){return this.throwIfDisposed(),D(this,[this.size])};I().prototype.as2D=function(e,t){return this.throwIfDisposed(),D(this,[e,t])};I().prototype.as3D=function(e,t,r){return this.throwIfDisposed(),D(this,[e,t,r])};I().prototype.as4D=function(e,t,r,o){return this.throwIfDisposed(),D(this,[e,t,r,o])};I().prototype.as5D=function(e,t,r,o,n){return this.throwIfDisposed(),D(this,[e,t,r,o,n])};I().prototype.asin=function(){return this.throwIfDisposed(),Qc(this)};I().prototype.asinh=function(){return this.throwIfDisposed(),Jc(this)};I().prototype.atan=function(){return this.throwIfDisposed(),tu(this)};I().prototype.atan2=function(e){return this.throwIfDisposed(),Kf(this,e)};I().prototype.atanh=function(){return this.throwIfDisposed(),eu(this)};I().prototype.avgPool=function(e,t,r,o){return this.throwIfDisposed(),Wi(this,e,t,r,o)};I().prototype.batchToSpaceND=function(e,t){return this.throwIfDisposed(),zi(this,e,t)};I().prototype.batchNorm=function(e,t,r,o,n){return this.throwIfDisposed(),jf(this,e,t,r,o,n)};I().prototype.broadcastTo=function(e){return this.throwIfDisposed(),Ae(this,e)};I().prototype.cast=function(e){return this.throwIfDisposed(),q(this,e)};I().prototype.ceil=function(){return this.throwIfDisposed(),lu(this)};I().prototype.clipByValue=function(e,t){return this.throwIfDisposed(),dn(this,e,t)};I().prototype.concat=function(e,t){return this.throwIfDisposed(),e instanceof ft&&(e=[e]),xr([this,...e],t)};I().prototype.conv1d=function(e,t,r,o,n,s){return this.throwIfDisposed(),Zf(this,e,t,r,o,n,s)};I().prototype.conv2dTranspose=function(e,t,r,o,n){return this.throwIfDisposed(),Jf(this,e,t,r,o,n)};I().prototype.conv2d=function(e,t,r,o,n,s){return this.throwIfDisposed(),De(this,e,t,r,o,n,s)};I().prototype.cos=function(){return this.throwIfDisposed(),cu(this)};I().prototype.cosh=function(){return this.throwIfDisposed(),uu(this)};I().prototype.cumprod=function(e,t,r){return this.throwIfDisposed(),ed(this,e,t,r)};I().prototype.cumsum=function(e,t,r){return this.throwIfDisposed(),rd(this,e,t,r)};I().prototype.depthToSpace=function(e,t){return this.throwIfDisposed(),hn(this,e,t)};I().prototype.depthwiseConv2d=function(e,t,r,o,n,s){return this.throwIfDisposed(),Ki(this,e,t,r,o,n,s)};I().prototype.dilation2d=function(e,t,r,o,n){return this.throwIfDisposed(),od(this,e,t,r,o,n)};I().prototype.divNoNan=function(e){return this.throwIfDisposed(),sd(this,e)};I().prototype.div=function(e){return this.throwIfDisposed(),ct(this,e)};I().prototype.dot=function(e){return this.throwIfDisposed(),id(this,e)};I().prototype.elu=function(){return this.throwIfDisposed(),Xi(this)};I().prototype.equal=function(e){return this.throwIfDisposed(),qi(this,e)};I().prototype.erf=function(){return this.throwIfDisposed(),pu(this)};I().prototype.euclideanNorm=function(e,t){return this.throwIfDisposed(),hd(this,e,t)};I().prototype.exp=function(){return this.throwIfDisposed(),Xe(this)};I().prototype.expandDims=function(e){return this.throwIfDisposed(),Zi(this,e)};I().prototype.expm1=function(){return this.throwIfDisposed(),fu(this)};I().prototype.fft=function(){return this.throwIfDisposed(),Tn(this)};I().prototype.flatten=function(){return this.throwIfDisposed(),D(this,[this.size])};I().prototype.floor=function(){return this.throwIfDisposed(),du(this)};I().prototype.floorDiv=function(e){return this.throwIfDisposed(),Ui(this,e)};I().prototype.gather=function(e,t,r){return this.throwIfDisposed(),gd(this,e,t,r)};I().prototype.greaterEqual=function(e){return this.throwIfDisposed(),xd(this,e)};I().prototype.greater=function(e){return this.throwIfDisposed(),Cn(this,e)};I().prototype.ifft=function(){return this.throwIfDisposed(),Eo(this)};I().prototype.irfft=function(){return this.throwIfDisposed(),Ru(this)};I().prototype.isFinite=function(){return this.throwIfDisposed(),hu(this)};I().prototype.isInf=function(){return this.throwIfDisposed(),gu(this)};I().prototype.isNaN=function(){return this.throwIfDisposed(),xu(this)};I().prototype.leakyRelu=function(e){return this.throwIfDisposed(),Ji(this,e)};I().prototype.lessEqual=function(e){return this.throwIfDisposed(),ta(this,e)};I().prototype.less=function(e){return this.throwIfDisposed(),bd(this,e)};I().prototype.localResponseNormalization=function(e,t,r,o){return this.throwIfDisposed(),yd(this,e,t,r,o)};I().prototype.logSigmoid=function(){return this.throwIfDisposed(),yu(this)};I().prototype.logSoftmax=function(e){return this.throwIfDisposed(),wu(this,e)};I().prototype.logSumExp=function(e,t){return this.throwIfDisposed(),vd(this,e,t)};I().prototype.log=function(){return this.throwIfDisposed(),vr(this)};I().prototype.log1p=function(){return this.throwIfDisposed(),bu(this)};I().prototype.logicalAnd=function(e){return this.throwIfDisposed(),wn(this,e)};I().prototype.logicalNot=function(){return this.throwIfDisposed(),na(this)};I().prototype.logicalOr=function(e){return this.throwIfDisposed(),sa(this,e)};I().prototype.logicalXor=function(e){return this.throwIfDisposed(),Id(this,e)};I().prototype.matMul=function(e,t,r){return this.throwIfDisposed(),br(this,e,t,r)};I().prototype.maxPool=function(e,t,r,o){return this.throwIfDisposed(),ia(this,e,t,r,o)};I().prototype.max=function(e,t){return this.throwIfDisposed(),be(this,e,t)};I().prototype.maximum=function(e){return this.throwIfDisposed(),aa(this,e)};I().prototype.mean=function(e,t){return this.throwIfDisposed(),Td(this,e,t)};I().prototype.min=function(e,t){return this.throwIfDisposed(),bn(this,e,t)};I().prototype.minimum=function(e){return this.throwIfDisposed(),Sd(this,e)};I().prototype.mirrorPad=function(e,t){return this.throwIfDisposed(),$d(this,e,t)};I().prototype.mod=function(e){return this.throwIfDisposed(),Nd(this,e)};I().prototype.mul=function(e){return this.throwIfDisposed(),B(this,e)};I().prototype.neg=function(){return this.throwIfDisposed(),Fe(this)};I().prototype.norm=function(e,t,r){return this.throwIfDisposed(),ji(this,e,t,r)};I().prototype.notEqual=function(e){return this.throwIfDisposed(),kd(this,e)};I().prototype.oneHot=function(e,t=1,r=0){return this.throwIfDisposed(),Rd(this,e,t,r)};I().prototype.onesLike=function(){return this.throwIfDisposed(),vu(this)};I().prototype.pad=function(e,t){return this.throwIfDisposed(),Ad(this,e,t)};I().prototype.pool=function(e,t,r,o,n,s){return this.throwIfDisposed(),Dd(this,e,t,r,o,n,s)};I().prototype.pow=function(e){return this.throwIfDisposed(),wr(this,e)};I().prototype.prelu=function(e){return this.throwIfDisposed(),Ir(this,e)};I().prototype.prod=function(e,t){return this.throwIfDisposed(),Fd(this,e,t)};I().prototype.reciprocal=function(){return this.throwIfDisposed(),Tu(this)};I().prototype.relu=function(){return this.throwIfDisposed(),ca(this)};I().prototype.relu6=function(){return this.throwIfDisposed(),ua(this)};I().prototype.reshapeAs=function(e){return this.throwIfDisposed(),D(this,e.shape)};I().prototype.reshape=function(e){return this.throwIfDisposed(),D(this,e)};I().prototype.resizeBilinear=function(e,t,r){return this.throwIfDisposed(),da(this,e,t,r)};I().prototype.resizeNearestNeighbor=function(e,t,r){return this.throwIfDisposed(),ha(this,e,t,r)};I().prototype.reverse=function(e){return this.throwIfDisposed(),vn(this,e)};I().prototype.rfft=function(){return this.throwIfDisposed(),Au(this)};I().prototype.round=function(){return this.throwIfDisposed(),In(this)};I().prototype.rsqrt=function(){return this.throwIfDisposed(),Su(this)};I().prototype.selu=function(){return this.throwIfDisposed(),_d(this)};I().prototype.separableConv2d=function(e,t,r,o,n,s){return this.throwIfDisposed(),Pd(this,e,t,r,o,n,s)};I().prototype.sigmoid=function(){return this.throwIfDisposed(),Cr(this)};I().prototype.sign=function(){return this.throwIfDisposed(),$u(this)};I().prototype.sin=function(){return this.throwIfDisposed(),Eu(this)};I().prototype.sinh=function(){return this.throwIfDisposed(),Nu(this)};I().prototype.slice=function(e,t){return this.throwIfDisposed(),ce(this,e,t)};I().prototype.softmax=function(e){return this.throwIfDisposed(),ku(this,e)};I().prototype.softplus=function(){return this.throwIfDisposed(),yn(this)};I().prototype.spaceToBatchND=function(e,t){return this.throwIfDisposed(),la(this,e,t)};I().prototype.split=function(e,t){return this.throwIfDisposed(),Sr(this,e,t)};I().prototype.sqrt=function(){return this.throwIfDisposed(),Nt(this)};I().prototype.square=function(){return this.throwIfDisposed(),kt(this)};I().prototype.squaredDifference=function(e){return this.throwIfDisposed(),Md(this,e)};I().prototype.squeeze=function(e){return this.throwIfDisposed(),Bd(this,e)};I().prototype.stack=function(e,t){this.throwIfDisposed();let r=e instanceof ft?[this,e]:[this,...e];return Gd(r,t)};I().prototype.step=function(e){return this.throwIfDisposed(),Sn(this,e)};I().prototype.stridedSlice=function(e,t,r,o,n,s,i,a){return this.throwIfDisposed(),Du(this,e,t,r,o,n,s,i,a)};I().prototype.sub=function(e){return this.throwIfDisposed(),gt(this,e)};I().prototype.sum=function(e,t){return this.throwIfDisposed(),ut(this,e,t)};I().prototype.tan=function(){return this.throwIfDisposed(),Fu(this)};I().prototype.tanh=function(){return this.throwIfDisposed(),au(this)};I().prototype.tile=function(e){return this.throwIfDisposed(),Qi(this,e)};I().prototype.toBool=function(){return this.throwIfDisposed(),q(this,"bool")};I().prototype.toFloat=function(){return this.throwIfDisposed(),q(this,"float32")};I().prototype.toInt=function(){return this.throwIfDisposed(),q(this,"int32")};I().prototype.topk=function(e,t){return this.throwIfDisposed(),Wd(this,e,t)};I().prototype.transpose=function(e){return this.throwIfDisposed(),Xd(this,e)};I().prototype.unique=function(e){return this.throwIfDisposed(),zd(this,e)};I().prototype.unsortedSegmentSum=function(e,t){return this.throwIfDisposed(),Kd(this,e,t)};I().prototype.unstack=function(e){return this.throwIfDisposed(),Hd(this,e)};I().prototype.where=function(e,t){return this.throwIfDisposed(),yr(e,this,t)};I().prototype.zerosLike=function(){return this.throwIfDisposed(),pt(this)};var Be=64,Lr=216,zn=16,fe=Lr+2*zn,Kn=null,Hn=1e9,jo=null,gR=e=>{let t=e&32768?-1:1,r=e>>10&31,o=e&1023;return r?t*2**(r-15)*(1+o/1024):t*2**-14*o/1024},zw=e=>j(()=>{let t=e;return Kn.forEach(([r,o,n])=>{t=W(De(t,r,1,"same"),o),n&&(t=Ir(t,n))}),dn(W(hn(t,4),uh.resizeNearestNeighbor(e,[fe*4,fe*4])),0,1).mul(255).round()});async function xR(e){if(!await vf("webgl"))throw new Error("\u6CA1\u6709 WebGL");let t=Tf().gpgpu.gl,r=t.getExtension("WEBGL_debug_renderer_info"),o=r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):"";if(!e&&/swiftshader|llvmpipe|basic render|software/i.test(o))throw new Error("\u6CA1\u6709\u663E\u5361\u52A0\u901F\uFF1A"+o);E().set("WEBGL_DELETE_TEXTURE_THRESHOLD",256*1048576);let n=await fetch("sr.bin");if(!n.ok)throw new Error("\u6A21\u578B\u6CA1\u6709\u4E0B\u8F7D\u5230");let s=Float32Array.from(new Uint16Array(await n.arrayBuffer()),gR),i=0,a=(...c)=>{let u=c.reduce((m,f)=>m*f),p=un(s.slice(i,i+u),c);return i+=u,p},l=[[a(3,3,3,Be),a(Be),a(Be)]];for(;s.length-i>9*Be*48+48;)l.push([a(3,3,Be,Be),a(Be),a(Be)]);if(l.push([a(3,3,Be,48),a(48)]),Kn=l,e)return Hn=1,o;for(let c=0;c<2;c++){let u=performance.now(),p=_e([1,fe,fe,3]),m=zw(p);await m.data(),p.dispose(),m.dispose(),Hn=performance.now()-u}return o}var Uw=(e,t)=>Math.ceil(e/Lr)*Math.ceil(t/Lr);async function Vw({data:e,width:t,height:r},o){let n=new Uint8ClampedArray(t*r*64);for(let s=0;s<r;s+=Lr)for(let i=0;i<t;i+=Lr){if(o!==jo)return null;let a=new Float32Array(fe*fe*3);for(let f=0,d=0;f<fe;f++)for(let g=0;g<fe;g++){let h=(Math.max(0,Math.min(r-1,s-zn+f))*t+Math.max(0,Math.min(t-1,i-zn+g)))*4;a[d++]=e[h]/255,a[d++]=e[h+1]/255,a[d++]=e[h+2]/255}let l=_u(a,[1,fe,fe,3]),c=zw(l),u=await c.data();l.dispose(),c.dispose();let p=Math.min(Lr,t-i)*4,m=Math.min(Lr,r-s)*4;for(let f=0;f<m;f++)for(let d=0,g=((zn*4+f)*fe*4+zn*4)*3,h=((s*4+f)*t*4+i*4)*4;d<p;d++)n[h++]=u[g++],n[h++]=u[g++],n[h++]=u[g++],n[h++]=255}return new ImageData(n,t*4,r*4)}function bR({data:e,width:t,height:r},o){let n=Math.round(t*o),s=Math.round(r*o),i=d=>{if(d=Math.abs(d),d<1e-6)return 1;if(d>=3)return 0;let g=Math.PI*d;return 3*Math.sin(g)*Math.sin(g/3)/(g*g)},a=(d,g)=>Array.from({length:g},(h,x)=>{let C=(x+.5)/o-.5,S=Math.floor(C)-2,N=[0,1,2,3,4,5].map(A=>i(C-S-A)),k=N.reduce((A,F)=>A+F);return[N.map((A,F)=>Math.max(0,Math.min(d-1,S+F))),N.map(A=>A/k)]}),l=a(t,n),c=a(r,s),u=new Float32Array(n*r*3),p=new Float32Array(n*s*3);for(let d=0;d<r;d++)for(let g=0;g<n;g++){let[h,x]=l[g],C=(d*n+g)*3;for(let S=0;S<6;S++){let N=(d*t+h[S])*4,k=x[S];u[C]+=e[N]*k,u[C+1]+=e[N+1]*k,u[C+2]+=e[N+2]*k}}for(let d=0;d<s;d++){let[g,h]=c[d];for(let x=0;x<6;x++){let C=h[x],S=g[x]*n*3,N=d*n*3;for(let k=0;k<n*3;k++)p[N++]+=u[S++]*C}}let m=Math.max(1,Math.round(o/2)),f=new Uint8ClampedArray(n*s*4);for(let d=0;d<s;d++)for(let g=0;g<n;g++){let h=(d*n+g)*3,x=(Math.max(0,d-m)*n+g)*3,C=(Math.min(s-1,d+m)*n+g)*3,S=(d*n+Math.max(0,g-m))*3,N=(d*n+Math.min(n-1,g+m))*3,k=(d*n+g)*4;for(let A=0;A<3;A++)f[k+A]=p[h+A]+.55*(p[h+A]-(p[x+A]+p[C+A]+p[S+A]+p[N+A])/4);f[k+3]=255}return new ImageData(f,n,s)}var Ww;self.onmessage=async({data:e})=>{if(e.t==="init"){Ww=xR(e.force).then(c=>self.postMessage({t:"gpu",gpu:c,ms:Math.round(Hn)}),c=>{Kn=null,self.postMessage({t:"gpu",err:String(c.message||c)})});return}if(e.t==="stop"){jo=null;return}jo=e.id;let{width:t,height:r}=e.b,o=new OffscreenCanvas(t,r),n=o.getContext("2d");n.drawImage(e.b,0,0),e.b.close();let s=n.getImageData(0,0,t,r),i=async(c,u)=>{if(c&&jo===e.id){let p=await createImageBitmap(c);self.postMessage({t:"pic",id:e.id,b:p,ai:u},[p])}};if(await Ww,jo!==e.id)return;let a=Uw(t,r)*Hn,l=Math.max(t,r)<176&&a+Uw(t*4,r*4)*Hn<=3500;try{if(!Kn||a>3500)throw 0;let c=await Vw(s,e.id);c&&l&&(c=await Vw(c,e.id)),await i(c,!0)}catch(c){c&&(Kn=null,console.warn("\u753B\u8D28\u589E\u5F3A\u505C\u7528\uFF1A",c.message)),jo===e.id&&await i(bR(s,Math.min(40,Math.max(1.5,1500/Math.max(t,r)))),!1)}};})();
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-core/dist/public/chained_ops/abs.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/add.js:
@tensorflow/tfjs-core/dist/public/chained_ops/all.js:
@tensorflow/tfjs-core/dist/public/chained_ops/any.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_scalar.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_type.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as3d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as4d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as5d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan2.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batchnorm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cast.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ceil.js:
@tensorflow/tfjs-core/dist/public/chained_ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/public/chained_ops/concat.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d_transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumsum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dilation2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/elu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/erf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expand_dims.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expm1.js:
@tensorflow/tfjs-core/dist/public/chained_ops/fft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/flatten.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floorDiv.js:
@tensorflow/tfjs-core/dist/public/chained_ops/gather.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ifft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/irfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_finite.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_inf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less.js:
@tensorflow/tfjs-core/dist/public/chained_ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log1p.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_and.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_not.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_or.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_xor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mat_mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/maximum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mean.js:
@tensorflow/tfjs-core/dist/public/chained_ops/min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/minimum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/neg.js:
@tensorflow/tfjs-core/dist/public/chained_ops/norm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/not_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/one_hot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ones_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pow.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prelu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reciprocal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu6.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape_as.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_bilinear.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reverse.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/round.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rsqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/selu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/separable_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sign.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softplus.js:
@tensorflow/tfjs-core/dist/public/chained_ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/split.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/square.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squared_difference.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squeeze.js:
@tensorflow/tfjs-core/dist/public/chained_ops/stack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/step.js:
@tensorflow/tfjs-core/dist/public/chained_ops/strided_slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sub.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tile.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_bool.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_float.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_int.js:
@tensorflow/tfjs-core/dist/public/chained_ops/topk.js:
@tensorflow/tfjs-core/dist/public/chained_ops/transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unique.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unstack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/where.js:
@tensorflow/tfjs-core/dist/public/chained_ops/zeros_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-core/dist/ops/image/rgb_to_grayscale.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-core/dist/public/chained_ops/euclidean_norm.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/

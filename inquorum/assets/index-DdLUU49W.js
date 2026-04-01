(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();var na={exports:{}},li={},ra={exports:{}},N={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zn=Symbol.for("react.element"),Pc=Symbol.for("react.portal"),Tc=Symbol.for("react.fragment"),zc=Symbol.for("react.strict_mode"),Nc=Symbol.for("react.profiler"),Rc=Symbol.for("react.provider"),Ac=Symbol.for("react.context"),Ic=Symbol.for("react.forward_ref"),Mc=Symbol.for("react.suspense"),Oc=Symbol.for("react.memo"),Uc=Symbol.for("react.lazy"),Ws=Symbol.iterator;function $c(e){return e===null||typeof e!="object"?null:(e=Ws&&e[Ws]||e["@@iterator"],typeof e=="function"?e:null)}var ia={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},oa=Object.assign,sa={};function ln(e,t,n){this.props=e,this.context=t,this.refs=sa,this.updater=n||ia}ln.prototype.isReactComponent={};ln.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ln.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function la(){}la.prototype=ln.prototype;function Yo(e,t,n){this.props=e,this.context=t,this.refs=sa,this.updater=n||ia}var Jo=Yo.prototype=new la;Jo.constructor=Yo;oa(Jo,ln.prototype);Jo.isPureReactComponent=!0;var qs=Array.isArray,aa=Object.prototype.hasOwnProperty,Xo={current:null},ua={key:!0,ref:!0,__self:!0,__source:!0};function ca(e,t,n){var r,i={},o=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(o=""+t.key),t)aa.call(t,r)&&!ua.hasOwnProperty(r)&&(i[r]=t[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var a=Array(l),u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:Zn,type:e,key:o,ref:s,props:i,_owner:Xo.current}}function Fc(e,t){return{$$typeof:Zn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Zo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Zn}function Dc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Qs=/\/+/g;function Ci(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Dc(""+e.key):t.toString(36)}function _r(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Zn:case Pc:s=!0}}if(s)return s=e,i=i(s),e=r===""?"."+Ci(s,0):r,qs(i)?(n="",e!=null&&(n=e.replace(Qs,"$&/")+"/"),_r(i,t,n,"",function(u){return u})):i!=null&&(Zo(i)&&(i=Fc(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(Qs,"$&/")+"/")+e)),t.push(i)),1;if(s=0,r=r===""?".":r+":",qs(e))for(var l=0;l<e.length;l++){o=e[l];var a=r+Ci(o,l);s+=_r(o,t,n,a,i)}else if(a=$c(e),typeof a=="function")for(e=a.call(e),l=0;!(o=e.next()).done;)o=o.value,a=r+Ci(o,l++),s+=_r(o,t,n,a,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function sr(e,t,n){if(e==null)return e;var r=[],i=0;return _r(e,r,"","",function(o){return t.call(n,o,i++)}),r}function Hc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue={current:null},br={transition:null},Bc={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:br,ReactCurrentOwner:Xo};function da(){throw Error("act(...) is not supported in production builds of React.")}N.Children={map:sr,forEach:function(e,t,n){sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return sr(e,function(){t++}),t},toArray:function(e){return sr(e,function(t){return t})||[]},only:function(e){if(!Zo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};N.Component=ln;N.Fragment=Tc;N.Profiler=Nc;N.PureComponent=Yo;N.StrictMode=zc;N.Suspense=Mc;N.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Bc;N.act=da;N.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=oa({},e.props),i=e.key,o=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,s=Xo.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(a in t)aa.call(t,a)&&!ua.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&l!==void 0?l[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){l=Array(a);for(var u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:Zn,type:e.type,key:i,ref:o,props:r,_owner:s}};N.createContext=function(e){return e={$$typeof:Ac,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Rc,_context:e},e.Consumer=e};N.createElement=ca;N.createFactory=function(e){var t=ca.bind(null,e);return t.type=e,t};N.createRef=function(){return{current:null}};N.forwardRef=function(e){return{$$typeof:Ic,render:e}};N.isValidElement=Zo;N.lazy=function(e){return{$$typeof:Uc,_payload:{_status:-1,_result:e},_init:Hc}};N.memo=function(e,t){return{$$typeof:Oc,type:e,compare:t===void 0?null:t}};N.startTransition=function(e){var t=br.transition;br.transition={};try{e()}finally{br.transition=t}};N.unstable_act=da;N.useCallback=function(e,t){return ue.current.useCallback(e,t)};N.useContext=function(e){return ue.current.useContext(e)};N.useDebugValue=function(){};N.useDeferredValue=function(e){return ue.current.useDeferredValue(e)};N.useEffect=function(e,t){return ue.current.useEffect(e,t)};N.useId=function(){return ue.current.useId()};N.useImperativeHandle=function(e,t,n){return ue.current.useImperativeHandle(e,t,n)};N.useInsertionEffect=function(e,t){return ue.current.useInsertionEffect(e,t)};N.useLayoutEffect=function(e,t){return ue.current.useLayoutEffect(e,t)};N.useMemo=function(e,t){return ue.current.useMemo(e,t)};N.useReducer=function(e,t,n){return ue.current.useReducer(e,t,n)};N.useRef=function(e){return ue.current.useRef(e)};N.useState=function(e){return ue.current.useState(e)};N.useSyncExternalStore=function(e,t,n){return ue.current.useSyncExternalStore(e,t,n)};N.useTransition=function(){return ue.current.useTransition()};N.version="18.3.1";ra.exports=N;var I=ra.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc=I,Wc=Symbol.for("react.element"),qc=Symbol.for("react.fragment"),Qc=Object.prototype.hasOwnProperty,Kc=Vc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gc={key:!0,ref:!0,__self:!0,__source:!0};function fa(e,t,n){var r,i={},o=null,s=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)Qc.call(t,r)&&!Gc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Wc,type:e,key:o,ref:s,props:i,_owner:Kc.current}}li.Fragment=qc;li.jsx=fa;li.jsxs=fa;na.exports=li;var p=na.exports,pa={exports:{}},xe={},ha={exports:{}},ga={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(_,P){var z=_.length;_.push(P);e:for(;0<z;){var W=z-1>>>1,Y=_[W];if(0<i(Y,P))_[W]=P,_[z]=Y,z=W;else break e}}function n(_){return _.length===0?null:_[0]}function r(_){if(_.length===0)return null;var P=_[0],z=_.pop();if(z!==P){_[0]=z;e:for(var W=0,Y=_.length,ir=Y>>>1;W<ir;){var vt=2*(W+1)-1,bi=_[vt],yt=vt+1,or=_[yt];if(0>i(bi,z))yt<Y&&0>i(or,bi)?(_[W]=or,_[yt]=z,W=yt):(_[W]=bi,_[vt]=z,W=vt);else if(yt<Y&&0>i(or,z))_[W]=or,_[yt]=z,W=yt;else break e}}return P}function i(_,P){var z=_.sortIndex-P.sortIndex;return z!==0?z:_.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var s=Date,l=s.now();e.unstable_now=function(){return s.now()-l}}var a=[],u=[],f=1,m=null,g=3,v=!1,y=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(_){for(var P=n(u);P!==null;){if(P.callback===null)r(u);else if(P.startTime<=_)r(u),P.sortIndex=P.expirationTime,t(a,P);else break;P=n(u)}}function x(_){if(w=!1,h(_),!y)if(n(a)!==null)y=!0,Ei(S);else{var P=n(u);P!==null&&_i(x,P.startTime-_)}}function S(_,P){y=!1,w&&(w=!1,d(L),L=-1),v=!0;var z=g;try{for(h(P),m=n(a);m!==null&&(!(m.expirationTime>P)||_&&!je());){var W=m.callback;if(typeof W=="function"){m.callback=null,g=m.priorityLevel;var Y=W(m.expirationTime<=P);P=e.unstable_now(),typeof Y=="function"?m.callback=Y:m===n(a)&&r(a),h(P)}else r(a);m=n(a)}if(m!==null)var ir=!0;else{var vt=n(u);vt!==null&&_i(x,vt.startTime-P),ir=!1}return ir}finally{m=null,g=z,v=!1}}var b=!1,C=null,L=-1,O=5,T=-1;function je(){return!(e.unstable_now()-T<O)}function cn(){if(C!==null){var _=e.unstable_now();T=_;var P=!0;try{P=C(!0,_)}finally{P?dn():(b=!1,C=null)}}else b=!1}var dn;if(typeof c=="function")dn=function(){c(cn)};else if(typeof MessageChannel<"u"){var Vs=new MessageChannel,jc=Vs.port2;Vs.port1.onmessage=cn,dn=function(){jc.postMessage(null)}}else dn=function(){j(cn,0)};function Ei(_){C=_,b||(b=!0,dn())}function _i(_,P){L=j(function(){_(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(_){_.callback=null},e.unstable_continueExecution=function(){y||v||(y=!0,Ei(S))},e.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<_?Math.floor(1e3/_):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(_){switch(g){case 1:case 2:case 3:var P=3;break;default:P=g}var z=g;g=P;try{return _()}finally{g=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(_,P){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var z=g;g=_;try{return P()}finally{g=z}},e.unstable_scheduleCallback=function(_,P,z){var W=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?W+z:W):z=W,_){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=z+Y,_={id:f++,callback:P,priorityLevel:_,startTime:z,expirationTime:Y,sortIndex:-1},z>W?(_.sortIndex=z,t(u,_),n(a)===null&&_===n(u)&&(w?(d(L),L=-1):w=!0,_i(x,z-W))):(_.sortIndex=Y,t(a,_),y||v||(y=!0,Ei(S))),_},e.unstable_shouldYield=je,e.unstable_wrapCallback=function(_){var P=g;return function(){var z=g;g=P;try{return _.apply(this,arguments)}finally{g=z}}}})(ga);ha.exports=ga;var Yc=ha.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jc=I,we=Yc;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ma=new Set,In={};function zt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(In[e]=t,e=0;e<t.length;e++)ma.add(t[e])}var qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),no=Object.prototype.hasOwnProperty,Xc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ks={},Gs={};function Zc(e){return no.call(Gs,e)?!0:no.call(Ks,e)?!1:Xc.test(e)?Gs[e]=!0:(Ks[e]=!0,!1)}function ed(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function td(e,t,n,r){if(t===null||typeof t>"u"||ed(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ce(e,t,n,r,i,o,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ne[t]=new ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var es=/[\-:]([a-z])/g;function ts(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(es,ts);ne[t]=new ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(es,ts);ne[t]=new ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(es,ts);ne[t]=new ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new ce(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function ns(e,t,n,r){var i=ne.hasOwnProperty(t)?ne[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(td(t,n,i,r)&&(n=null),r||i===null?Zc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ye=Jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,lr=Symbol.for("react.element"),It=Symbol.for("react.portal"),Mt=Symbol.for("react.fragment"),rs=Symbol.for("react.strict_mode"),ro=Symbol.for("react.profiler"),va=Symbol.for("react.provider"),ya=Symbol.for("react.context"),is=Symbol.for("react.forward_ref"),io=Symbol.for("react.suspense"),oo=Symbol.for("react.suspense_list"),os=Symbol.for("react.memo"),Xe=Symbol.for("react.lazy"),wa=Symbol.for("react.offscreen"),Ys=Symbol.iterator;function fn(e){return e===null||typeof e!="object"?null:(e=Ys&&e[Ys]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,Li;function Sn(e){if(Li===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Li=t&&t[1]||""}return`
`+Li+e}var ji=!1;function Pi(e,t){if(!e||ji)return"";ji=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),o=r.stack.split(`
`),s=i.length-1,l=o.length-1;1<=s&&0<=l&&i[s]!==o[l];)l--;for(;1<=s&&0<=l;s--,l--)if(i[s]!==o[l]){if(s!==1||l!==1)do if(s--,l--,0>l||i[s]!==o[l]){var a=`
`+i[s].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=s&&0<=l);break}}}finally{ji=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Sn(e):""}function nd(e){switch(e.tag){case 5:return Sn(e.type);case 16:return Sn("Lazy");case 13:return Sn("Suspense");case 19:return Sn("SuspenseList");case 0:case 2:case 15:return e=Pi(e.type,!1),e;case 11:return e=Pi(e.type.render,!1),e;case 1:return e=Pi(e.type,!0),e;default:return""}}function so(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mt:return"Fragment";case It:return"Portal";case ro:return"Profiler";case rs:return"StrictMode";case io:return"Suspense";case oo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ya:return(e.displayName||"Context")+".Consumer";case va:return(e._context.displayName||"Context")+".Provider";case is:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case os:return t=e.displayName||null,t!==null?t:so(e.type)||"Memo";case Xe:t=e._payload,e=e._init;try{return so(e(t))}catch{}}return null}function rd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return so(t);case 8:return t===rs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ft(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xa(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function id(e){var t=xa(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ar(e){e._valueTracker||(e._valueTracker=id(e))}function ka(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=xa(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Mr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function lo(e,t){var n=t.checked;return B({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Js(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ft(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Sa(e,t){t=t.checked,t!=null&&ns(e,"checked",t,!1)}function ao(e,t){Sa(e,t);var n=ft(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?uo(e,t.type,n):t.hasOwnProperty("defaultValue")&&uo(e,t.type,ft(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Xs(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function uo(e,t,n){(t!=="number"||Mr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var En=Array.isArray;function Qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ft(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function co(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return B({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zs(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(En(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ft(n)}}function Ea(e,t){var n=ft(t.value),r=ft(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function el(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function _a(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function fo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?_a(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ur,ba=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ur=ur||document.createElement("div"),ur.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ur.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},od=["Webkit","ms","Moz","O"];Object.keys(Cn).forEach(function(e){od.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Cn[t]=Cn[e]})});function Ca(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Cn.hasOwnProperty(e)&&Cn[e]?(""+t).trim():t+"px"}function La(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Ca(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var sd=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function po(e,t){if(t){if(sd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function ho(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var go=null;function ss(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mo=null,Kt=null,Gt=null;function tl(e){if(e=nr(e)){if(typeof mo!="function")throw Error(k(280));var t=e.stateNode;t&&(t=fi(t),mo(e.stateNode,e.type,t))}}function ja(e){Kt?Gt?Gt.push(e):Gt=[e]:Kt=e}function Pa(){if(Kt){var e=Kt,t=Gt;if(Gt=Kt=null,tl(e),t)for(e=0;e<t.length;e++)tl(t[e])}}function Ta(e,t){return e(t)}function za(){}var Ti=!1;function Na(e,t,n){if(Ti)return e(t,n);Ti=!0;try{return Ta(e,t,n)}finally{Ti=!1,(Kt!==null||Gt!==null)&&(za(),Pa())}}function On(e,t){var n=e.stateNode;if(n===null)return null;var r=fi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var vo=!1;if(qe)try{var pn={};Object.defineProperty(pn,"passive",{get:function(){vo=!0}}),window.addEventListener("test",pn,pn),window.removeEventListener("test",pn,pn)}catch{vo=!1}function ld(e,t,n,r,i,o,s,l,a){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(f){this.onError(f)}}var Ln=!1,Or=null,Ur=!1,yo=null,ad={onError:function(e){Ln=!0,Or=e}};function ud(e,t,n,r,i,o,s,l,a){Ln=!1,Or=null,ld.apply(ad,arguments)}function cd(e,t,n,r,i,o,s,l,a){if(ud.apply(this,arguments),Ln){if(Ln){var u=Or;Ln=!1,Or=null}else throw Error(k(198));Ur||(Ur=!0,yo=u)}}function Nt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ra(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function nl(e){if(Nt(e)!==e)throw Error(k(188))}function dd(e){var t=e.alternate;if(!t){if(t=Nt(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return nl(i),e;if(o===r)return nl(i),t;o=o.sibling}throw Error(k(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,l=i.child;l;){if(l===n){s=!0,n=i,r=o;break}if(l===r){s=!0,r=i,n=o;break}l=l.sibling}if(!s){for(l=o.child;l;){if(l===n){s=!0,n=o,r=i;break}if(l===r){s=!0,r=o,n=i;break}l=l.sibling}if(!s)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function Aa(e){return e=dd(e),e!==null?Ia(e):null}function Ia(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ia(e);if(t!==null)return t;e=e.sibling}return null}var Ma=we.unstable_scheduleCallback,rl=we.unstable_cancelCallback,fd=we.unstable_shouldYield,pd=we.unstable_requestPaint,q=we.unstable_now,hd=we.unstable_getCurrentPriorityLevel,ls=we.unstable_ImmediatePriority,Oa=we.unstable_UserBlockingPriority,$r=we.unstable_NormalPriority,gd=we.unstable_LowPriority,Ua=we.unstable_IdlePriority,ai=null,$e=null;function md(e){if($e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(ai,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:wd,vd=Math.log,yd=Math.LN2;function wd(e){return e>>>=0,e===0?32:31-(vd(e)/yd|0)|0}var cr=64,dr=4194304;function _n(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Fr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~i;l!==0?r=_n(l):(o&=s,o!==0&&(r=_n(o)))}else s=n&~i,s!==0?r=_n(s):o!==0&&(r=_n(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Re(t),i=1<<n,r|=e[n],t&=~i;return r}function xd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-Re(o),l=1<<s,a=i[s];a===-1?(!(l&n)||l&r)&&(i[s]=xd(l,t)):a<=t&&(e.expiredLanes|=l),o&=~l}}function wo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function $a(){var e=cr;return cr<<=1,!(cr&4194240)&&(cr=64),e}function zi(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function er(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Re(t),e[t]=n}function Sd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Re(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function as(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Re(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var A=0;function Fa(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Da,us,Ha,Ba,Va,xo=!1,fr=[],it=null,ot=null,st=null,Un=new Map,$n=new Map,et=[],Ed="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function il(e,t){switch(e){case"focusin":case"focusout":it=null;break;case"dragenter":case"dragleave":ot=null;break;case"mouseover":case"mouseout":st=null;break;case"pointerover":case"pointerout":Un.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(t.pointerId)}}function hn(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=nr(t),t!==null&&us(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function _d(e,t,n,r,i){switch(t){case"focusin":return it=hn(it,e,t,n,r,i),!0;case"dragenter":return ot=hn(ot,e,t,n,r,i),!0;case"mouseover":return st=hn(st,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return Un.set(o,hn(Un.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,$n.set(o,hn($n.get(o)||null,e,t,n,r,i)),!0}return!1}function Wa(e){var t=kt(e.target);if(t!==null){var n=Nt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ra(n),t!==null){e.blockedOn=t,Va(e.priority,function(){Ha(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ko(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);go=r,n.target.dispatchEvent(r),go=null}else return t=nr(n),t!==null&&us(t),e.blockedOn=n,!1;t.shift()}return!0}function ol(e,t,n){Cr(e)&&n.delete(t)}function bd(){xo=!1,it!==null&&Cr(it)&&(it=null),ot!==null&&Cr(ot)&&(ot=null),st!==null&&Cr(st)&&(st=null),Un.forEach(ol),$n.forEach(ol)}function gn(e,t){e.blockedOn===t&&(e.blockedOn=null,xo||(xo=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,bd)))}function Fn(e){function t(i){return gn(i,e)}if(0<fr.length){gn(fr[0],e);for(var n=1;n<fr.length;n++){var r=fr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(it!==null&&gn(it,e),ot!==null&&gn(ot,e),st!==null&&gn(st,e),Un.forEach(t),$n.forEach(t),n=0;n<et.length;n++)r=et[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<et.length&&(n=et[0],n.blockedOn===null);)Wa(n),n.blockedOn===null&&et.shift()}var Yt=Ye.ReactCurrentBatchConfig,Dr=!0;function Cd(e,t,n,r){var i=A,o=Yt.transition;Yt.transition=null;try{A=1,cs(e,t,n,r)}finally{A=i,Yt.transition=o}}function Ld(e,t,n,r){var i=A,o=Yt.transition;Yt.transition=null;try{A=4,cs(e,t,n,r)}finally{A=i,Yt.transition=o}}function cs(e,t,n,r){if(Dr){var i=ko(e,t,n,r);if(i===null)Di(e,t,r,Hr,n),il(e,r);else if(_d(i,e,t,n,r))r.stopPropagation();else if(il(e,r),t&4&&-1<Ed.indexOf(e)){for(;i!==null;){var o=nr(i);if(o!==null&&Da(o),o=ko(e,t,n,r),o===null&&Di(e,t,r,Hr,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Di(e,t,r,null,n)}}var Hr=null;function ko(e,t,n,r){if(Hr=null,e=ss(r),e=kt(e),e!==null)if(t=Nt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ra(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hr=e,null}function qa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hd()){case ls:return 1;case Oa:return 4;case $r:case gd:return 16;case Ua:return 536870912;default:return 16}default:return 16}}var nt=null,ds=null,Lr=null;function Qa(){if(Lr)return Lr;var e,t=ds,n=t.length,r,i="value"in nt?nt.value:nt.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===i[o-r];r++);return Lr=i.slice(e,1<r?1-r:void 0)}function jr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pr(){return!0}function sl(){return!1}function ke(e){function t(n,r,i,o,s){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?pr:sl,this.isPropagationStopped=sl,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=pr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=pr)},persist:function(){},isPersistent:pr}),t}var an={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fs=ke(an),tr=B({},an,{view:0,detail:0}),jd=ke(tr),Ni,Ri,mn,ui=B({},tr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ps,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mn&&(mn&&e.type==="mousemove"?(Ni=e.screenX-mn.screenX,Ri=e.screenY-mn.screenY):Ri=Ni=0,mn=e),Ni)},movementY:function(e){return"movementY"in e?e.movementY:Ri}}),ll=ke(ui),Pd=B({},ui,{dataTransfer:0}),Td=ke(Pd),zd=B({},tr,{relatedTarget:0}),Ai=ke(zd),Nd=B({},an,{animationName:0,elapsedTime:0,pseudoElement:0}),Rd=ke(Nd),Ad=B({},an,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Id=ke(Ad),Md=B({},an,{data:0}),al=ke(Md),Od={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ud={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$d={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=$d[e])?!!t[e]:!1}function ps(){return Fd}var Dd=B({},tr,{key:function(e){if(e.key){var t=Od[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=jr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ud[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ps,charCode:function(e){return e.type==="keypress"?jr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?jr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Hd=ke(Dd),Bd=B({},ui,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ul=ke(Bd),Vd=B({},tr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ps}),Wd=ke(Vd),qd=B({},an,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qd=ke(qd),Kd=B({},ui,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Gd=ke(Kd),Yd=[9,13,27,32],hs=qe&&"CompositionEvent"in window,jn=null;qe&&"documentMode"in document&&(jn=document.documentMode);var Jd=qe&&"TextEvent"in window&&!jn,Ka=qe&&(!hs||jn&&8<jn&&11>=jn),cl=" ",dl=!1;function Ga(e,t){switch(e){case"keyup":return Yd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ya(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ot=!1;function Xd(e,t){switch(e){case"compositionend":return Ya(t);case"keypress":return t.which!==32?null:(dl=!0,cl);case"textInput":return e=t.data,e===cl&&dl?null:e;default:return null}}function Zd(e,t){if(Ot)return e==="compositionend"||!hs&&Ga(e,t)?(e=Qa(),Lr=ds=nt=null,Ot=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ka&&t.locale!=="ko"?null:t.data;default:return null}}var ef={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ef[e.type]:t==="textarea"}function Ja(e,t,n,r){ja(r),t=Br(t,"onChange"),0<t.length&&(n=new fs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Pn=null,Dn=null;function tf(e){au(e,0)}function ci(e){var t=Ft(e);if(ka(t))return e}function nf(e,t){if(e==="change")return t}var Xa=!1;if(qe){var Ii;if(qe){var Mi="oninput"in document;if(!Mi){var pl=document.createElement("div");pl.setAttribute("oninput","return;"),Mi=typeof pl.oninput=="function"}Ii=Mi}else Ii=!1;Xa=Ii&&(!document.documentMode||9<document.documentMode)}function hl(){Pn&&(Pn.detachEvent("onpropertychange",Za),Dn=Pn=null)}function Za(e){if(e.propertyName==="value"&&ci(Dn)){var t=[];Ja(t,Dn,e,ss(e)),Na(tf,t)}}function rf(e,t,n){e==="focusin"?(hl(),Pn=t,Dn=n,Pn.attachEvent("onpropertychange",Za)):e==="focusout"&&hl()}function of(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ci(Dn)}function sf(e,t){if(e==="click")return ci(t)}function lf(e,t){if(e==="input"||e==="change")return ci(t)}function af(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ie=typeof Object.is=="function"?Object.is:af;function Hn(e,t){if(Ie(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!no.call(t,i)||!Ie(e[i],t[i]))return!1}return!0}function gl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ml(e,t){var n=gl(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gl(n)}}function eu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?eu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tu(){for(var e=window,t=Mr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Mr(e.document)}return t}function gs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function uf(e){var t=tu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&eu(n.ownerDocument.documentElement,n)){if(r!==null&&gs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=ml(n,o);var s=ml(n,r);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var cf=qe&&"documentMode"in document&&11>=document.documentMode,Ut=null,So=null,Tn=null,Eo=!1;function vl(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Eo||Ut==null||Ut!==Mr(r)||(r=Ut,"selectionStart"in r&&gs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Tn&&Hn(Tn,r)||(Tn=r,r=Br(So,"onSelect"),0<r.length&&(t=new fs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ut)))}function hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var $t={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionend:hr("Transition","TransitionEnd")},Oi={},nu={};qe&&(nu=document.createElement("div").style,"AnimationEvent"in window||(delete $t.animationend.animation,delete $t.animationiteration.animation,delete $t.animationstart.animation),"TransitionEvent"in window||delete $t.transitionend.transition);function di(e){if(Oi[e])return Oi[e];if(!$t[e])return e;var t=$t[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nu)return Oi[e]=t[n];return e}var ru=di("animationend"),iu=di("animationiteration"),ou=di("animationstart"),su=di("transitionend"),lu=new Map,yl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ht(e,t){lu.set(e,t),zt(t,[e])}for(var Ui=0;Ui<yl.length;Ui++){var $i=yl[Ui],df=$i.toLowerCase(),ff=$i[0].toUpperCase()+$i.slice(1);ht(df,"on"+ff)}ht(ru,"onAnimationEnd");ht(iu,"onAnimationIteration");ht(ou,"onAnimationStart");ht("dblclick","onDoubleClick");ht("focusin","onFocus");ht("focusout","onBlur");ht(su,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);zt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zt("onBeforeInput",["compositionend","keypress","textInput","paste"]);zt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pf=new Set("cancel close invalid load scroll toggle".split(" ").concat(bn));function wl(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,cd(r,t,void 0,e),e.currentTarget=null}function au(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var s=r.length-1;0<=s;s--){var l=r[s],a=l.instance,u=l.currentTarget;if(l=l.listener,a!==o&&i.isPropagationStopped())break e;wl(i,l,u),o=a}else for(s=0;s<r.length;s++){if(l=r[s],a=l.instance,u=l.currentTarget,l=l.listener,a!==o&&i.isPropagationStopped())break e;wl(i,l,u),o=a}}}if(Ur)throw e=yo,Ur=!1,yo=null,e}function U(e,t){var n=t[jo];n===void 0&&(n=t[jo]=new Set);var r=e+"__bubble";n.has(r)||(uu(t,e,2,!1),n.add(r))}function Fi(e,t,n){var r=0;t&&(r|=4),uu(n,e,r,t)}var gr="_reactListening"+Math.random().toString(36).slice(2);function Bn(e){if(!e[gr]){e[gr]=!0,ma.forEach(function(n){n!=="selectionchange"&&(pf.has(n)||Fi(n,!1,e),Fi(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[gr]||(t[gr]=!0,Fi("selectionchange",!1,t))}}function uu(e,t,n,r){switch(qa(t)){case 1:var i=Cd;break;case 4:i=Ld;break;default:i=cs}n=i.bind(null,t,n,e),i=void 0,!vo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Di(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var a=s.tag;if((a===3||a===4)&&(a=s.stateNode.containerInfo,a===i||a.nodeType===8&&a.parentNode===i))return;s=s.return}for(;l!==null;){if(s=kt(l),s===null)return;if(a=s.tag,a===5||a===6){r=o=s;continue e}l=l.parentNode}}r=r.return}Na(function(){var u=o,f=ss(n),m=[];e:{var g=lu.get(e);if(g!==void 0){var v=fs,y=e;switch(e){case"keypress":if(jr(n)===0)break e;case"keydown":case"keyup":v=Hd;break;case"focusin":y="focus",v=Ai;break;case"focusout":y="blur",v=Ai;break;case"beforeblur":case"afterblur":v=Ai;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ll;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Td;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Wd;break;case ru:case iu:case ou:v=Rd;break;case su:v=Qd;break;case"scroll":v=jd;break;case"wheel":v=Gd;break;case"copy":case"cut":case"paste":v=Id;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=ul}var w=(t&4)!==0,j=!w&&e==="scroll",d=w?g!==null?g+"Capture":null:g;w=[];for(var c=u,h;c!==null;){h=c;var x=h.stateNode;if(h.tag===5&&x!==null&&(h=x,d!==null&&(x=On(c,d),x!=null&&w.push(Vn(c,x,h)))),j)break;c=c.return}0<w.length&&(g=new v(g,y,null,n,f),m.push({event:g,listeners:w}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",g&&n!==go&&(y=n.relatedTarget||n.fromElement)&&(kt(y)||y[Qe]))break e;if((v||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,v?(y=n.relatedTarget||n.toElement,v=u,y=y?kt(y):null,y!==null&&(j=Nt(y),y!==j||y.tag!==5&&y.tag!==6)&&(y=null)):(v=null,y=u),v!==y)){if(w=ll,x="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=ul,x="onPointerLeave",d="onPointerEnter",c="pointer"),j=v==null?g:Ft(v),h=y==null?g:Ft(y),g=new w(x,c+"leave",v,n,f),g.target=j,g.relatedTarget=h,x=null,kt(f)===u&&(w=new w(d,c+"enter",y,n,f),w.target=h,w.relatedTarget=j,x=w),j=x,v&&y)t:{for(w=v,d=y,c=0,h=w;h;h=Rt(h))c++;for(h=0,x=d;x;x=Rt(x))h++;for(;0<c-h;)w=Rt(w),c--;for(;0<h-c;)d=Rt(d),h--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break t;w=Rt(w),d=Rt(d)}w=null}else w=null;v!==null&&xl(m,g,v,w,!1),y!==null&&j!==null&&xl(m,j,y,w,!0)}}e:{if(g=u?Ft(u):window,v=g.nodeName&&g.nodeName.toLowerCase(),v==="select"||v==="input"&&g.type==="file")var S=nf;else if(fl(g))if(Xa)S=lf;else{S=of;var b=rf}else(v=g.nodeName)&&v.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(S=sf);if(S&&(S=S(e,u))){Ja(m,S,n,f);break e}b&&b(e,g,u),e==="focusout"&&(b=g._wrapperState)&&b.controlled&&g.type==="number"&&uo(g,"number",g.value)}switch(b=u?Ft(u):window,e){case"focusin":(fl(b)||b.contentEditable==="true")&&(Ut=b,So=u,Tn=null);break;case"focusout":Tn=So=Ut=null;break;case"mousedown":Eo=!0;break;case"contextmenu":case"mouseup":case"dragend":Eo=!1,vl(m,n,f);break;case"selectionchange":if(cf)break;case"keydown":case"keyup":vl(m,n,f)}var C;if(hs)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Ot?Ga(e,n)&&(L="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(Ka&&n.locale!=="ko"&&(Ot||L!=="onCompositionStart"?L==="onCompositionEnd"&&Ot&&(C=Qa()):(nt=f,ds="value"in nt?nt.value:nt.textContent,Ot=!0)),b=Br(u,L),0<b.length&&(L=new al(L,e,null,n,f),m.push({event:L,listeners:b}),C?L.data=C:(C=Ya(n),C!==null&&(L.data=C)))),(C=Jd?Xd(e,n):Zd(e,n))&&(u=Br(u,"onBeforeInput"),0<u.length&&(f=new al("onBeforeInput","beforeinput",null,n,f),m.push({event:f,listeners:u}),f.data=C))}au(m,t)})}function Vn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Br(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=On(e,n),o!=null&&r.unshift(Vn(e,o,i)),o=On(e,t),o!=null&&r.push(Vn(e,o,i))),e=e.return}return r}function Rt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function xl(e,t,n,r,i){for(var o=t._reactName,s=[];n!==null&&n!==r;){var l=n,a=l.alternate,u=l.stateNode;if(a!==null&&a===r)break;l.tag===5&&u!==null&&(l=u,i?(a=On(n,o),a!=null&&s.unshift(Vn(n,a,l))):i||(a=On(n,o),a!=null&&s.push(Vn(n,a,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var hf=/\r\n?/g,gf=/\u0000|\uFFFD/g;function kl(e){return(typeof e=="string"?e:""+e).replace(hf,`
`).replace(gf,"")}function mr(e,t,n){if(t=kl(t),kl(e)!==t&&n)throw Error(k(425))}function Vr(){}var _o=null,bo=null;function Co(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Lo=typeof setTimeout=="function"?setTimeout:void 0,mf=typeof clearTimeout=="function"?clearTimeout:void 0,Sl=typeof Promise=="function"?Promise:void 0,vf=typeof queueMicrotask=="function"?queueMicrotask:typeof Sl<"u"?function(e){return Sl.resolve(null).then(e).catch(yf)}:Lo;function yf(e){setTimeout(function(){throw e})}function Hi(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Fn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Fn(t)}function lt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function El(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var un=Math.random().toString(36).slice(2),Ue="__reactFiber$"+un,Wn="__reactProps$"+un,Qe="__reactContainer$"+un,jo="__reactEvents$"+un,wf="__reactListeners$"+un,xf="__reactHandles$"+un;function kt(e){var t=e[Ue];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qe]||n[Ue]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=El(e);e!==null;){if(n=e[Ue])return n;e=El(e)}return t}e=n,n=e.parentNode}return null}function nr(e){return e=e[Ue]||e[Qe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ft(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function fi(e){return e[Wn]||null}var Po=[],Dt=-1;function gt(e){return{current:e}}function $(e){0>Dt||(e.current=Po[Dt],Po[Dt]=null,Dt--)}function M(e,t){Dt++,Po[Dt]=e.current,e.current=t}var pt={},se=gt(pt),pe=gt(!1),Ct=pt;function en(e,t){var n=e.type.contextTypes;if(!n)return pt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function he(e){return e=e.childContextTypes,e!=null}function Wr(){$(pe),$(se)}function _l(e,t,n){if(se.current!==pt)throw Error(k(168));M(se,t),M(pe,n)}function cu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(k(108,rd(e)||"Unknown",i));return B({},n,r)}function qr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||pt,Ct=se.current,M(se,e),M(pe,pe.current),!0}function bl(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=cu(e,t,Ct),r.__reactInternalMemoizedMergedChildContext=e,$(pe),$(se),M(se,e)):$(pe),M(pe,n)}var He=null,pi=!1,Bi=!1;function du(e){He===null?He=[e]:He.push(e)}function kf(e){pi=!0,du(e)}function mt(){if(!Bi&&He!==null){Bi=!0;var e=0,t=A;try{var n=He;for(A=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}He=null,pi=!1}catch(i){throw He!==null&&(He=He.slice(e+1)),Ma(ls,mt),i}finally{A=t,Bi=!1}}return null}var Ht=[],Bt=0,Qr=null,Kr=0,Se=[],Ee=0,Lt=null,Be=1,Ve="";function wt(e,t){Ht[Bt++]=Kr,Ht[Bt++]=Qr,Qr=e,Kr=t}function fu(e,t,n){Se[Ee++]=Be,Se[Ee++]=Ve,Se[Ee++]=Lt,Lt=e;var r=Be;e=Ve;var i=32-Re(r)-1;r&=~(1<<i),n+=1;var o=32-Re(t)+i;if(30<o){var s=i-i%5;o=(r&(1<<s)-1).toString(32),r>>=s,i-=s,Be=1<<32-Re(t)+i|n<<i|r,Ve=o+e}else Be=1<<o|n<<i|r,Ve=e}function ms(e){e.return!==null&&(wt(e,1),fu(e,1,0))}function vs(e){for(;e===Qr;)Qr=Ht[--Bt],Ht[Bt]=null,Kr=Ht[--Bt],Ht[Bt]=null;for(;e===Lt;)Lt=Se[--Ee],Se[Ee]=null,Ve=Se[--Ee],Se[Ee]=null,Be=Se[--Ee],Se[Ee]=null}var ye=null,ve=null,F=!1,Ne=null;function pu(e,t){var n=_e(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Cl(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ye=e,ve=lt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ye=e,ve=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Lt!==null?{id:Be,overflow:Ve}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=_e(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ye=e,ve=null,!0):!1;default:return!1}}function To(e){return(e.mode&1)!==0&&(e.flags&128)===0}function zo(e){if(F){var t=ve;if(t){var n=t;if(!Cl(e,t)){if(To(e))throw Error(k(418));t=lt(n.nextSibling);var r=ye;t&&Cl(e,t)?pu(r,n):(e.flags=e.flags&-4097|2,F=!1,ye=e)}}else{if(To(e))throw Error(k(418));e.flags=e.flags&-4097|2,F=!1,ye=e}}}function Ll(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ye=e}function vr(e){if(e!==ye)return!1;if(!F)return Ll(e),F=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Co(e.type,e.memoizedProps)),t&&(t=ve)){if(To(e))throw hu(),Error(k(418));for(;t;)pu(e,t),t=lt(t.nextSibling)}if(Ll(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ve=lt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ve=null}}else ve=ye?lt(e.stateNode.nextSibling):null;return!0}function hu(){for(var e=ve;e;)e=lt(e.nextSibling)}function tn(){ve=ye=null,F=!1}function ys(e){Ne===null?Ne=[e]:Ne.push(e)}var Sf=Ye.ReactCurrentBatchConfig;function vn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){var l=i.refs;s===null?delete l[o]:l[o]=s},t._stringRef=o,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function yr(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function jl(e){var t=e._init;return t(e._payload)}function gu(e){function t(d,c){if(e){var h=d.deletions;h===null?(d.deletions=[c],d.flags|=16):h.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function i(d,c){return d=dt(d,c),d.index=0,d.sibling=null,d}function o(d,c,h){return d.index=h,e?(h=d.alternate,h!==null?(h=h.index,h<c?(d.flags|=2,c):h):(d.flags|=2,c)):(d.flags|=1048576,c)}function s(d){return e&&d.alternate===null&&(d.flags|=2),d}function l(d,c,h,x){return c===null||c.tag!==6?(c=Yi(h,d.mode,x),c.return=d,c):(c=i(c,h),c.return=d,c)}function a(d,c,h,x){var S=h.type;return S===Mt?f(d,c,h.props.children,x,h.key):c!==null&&(c.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Xe&&jl(S)===c.type)?(x=i(c,h.props),x.ref=vn(d,c,h),x.return=d,x):(x=Ir(h.type,h.key,h.props,null,d.mode,x),x.ref=vn(d,c,h),x.return=d,x)}function u(d,c,h,x){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=Ji(h,d.mode,x),c.return=d,c):(c=i(c,h.children||[]),c.return=d,c)}function f(d,c,h,x,S){return c===null||c.tag!==7?(c=bt(h,d.mode,x,S),c.return=d,c):(c=i(c,h),c.return=d,c)}function m(d,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Yi(""+c,d.mode,h),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case lr:return h=Ir(c.type,c.key,c.props,null,d.mode,h),h.ref=vn(d,null,c),h.return=d,h;case It:return c=Ji(c,d.mode,h),c.return=d,c;case Xe:var x=c._init;return m(d,x(c._payload),h)}if(En(c)||fn(c))return c=bt(c,d.mode,h,null),c.return=d,c;yr(d,c)}return null}function g(d,c,h,x){var S=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return S!==null?null:l(d,c,""+h,x);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case lr:return h.key===S?a(d,c,h,x):null;case It:return h.key===S?u(d,c,h,x):null;case Xe:return S=h._init,g(d,c,S(h._payload),x)}if(En(h)||fn(h))return S!==null?null:f(d,c,h,x,null);yr(d,h)}return null}function v(d,c,h,x,S){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(h)||null,l(c,d,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case lr:return d=d.get(x.key===null?h:x.key)||null,a(c,d,x,S);case It:return d=d.get(x.key===null?h:x.key)||null,u(c,d,x,S);case Xe:var b=x._init;return v(d,c,h,b(x._payload),S)}if(En(x)||fn(x))return d=d.get(h)||null,f(c,d,x,S,null);yr(c,x)}return null}function y(d,c,h,x){for(var S=null,b=null,C=c,L=c=0,O=null;C!==null&&L<h.length;L++){C.index>L?(O=C,C=null):O=C.sibling;var T=g(d,C,h[L],x);if(T===null){C===null&&(C=O);break}e&&C&&T.alternate===null&&t(d,C),c=o(T,c,L),b===null?S=T:b.sibling=T,b=T,C=O}if(L===h.length)return n(d,C),F&&wt(d,L),S;if(C===null){for(;L<h.length;L++)C=m(d,h[L],x),C!==null&&(c=o(C,c,L),b===null?S=C:b.sibling=C,b=C);return F&&wt(d,L),S}for(C=r(d,C);L<h.length;L++)O=v(C,d,L,h[L],x),O!==null&&(e&&O.alternate!==null&&C.delete(O.key===null?L:O.key),c=o(O,c,L),b===null?S=O:b.sibling=O,b=O);return e&&C.forEach(function(je){return t(d,je)}),F&&wt(d,L),S}function w(d,c,h,x){var S=fn(h);if(typeof S!="function")throw Error(k(150));if(h=S.call(h),h==null)throw Error(k(151));for(var b=S=null,C=c,L=c=0,O=null,T=h.next();C!==null&&!T.done;L++,T=h.next()){C.index>L?(O=C,C=null):O=C.sibling;var je=g(d,C,T.value,x);if(je===null){C===null&&(C=O);break}e&&C&&je.alternate===null&&t(d,C),c=o(je,c,L),b===null?S=je:b.sibling=je,b=je,C=O}if(T.done)return n(d,C),F&&wt(d,L),S;if(C===null){for(;!T.done;L++,T=h.next())T=m(d,T.value,x),T!==null&&(c=o(T,c,L),b===null?S=T:b.sibling=T,b=T);return F&&wt(d,L),S}for(C=r(d,C);!T.done;L++,T=h.next())T=v(C,d,L,T.value,x),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?L:T.key),c=o(T,c,L),b===null?S=T:b.sibling=T,b=T);return e&&C.forEach(function(cn){return t(d,cn)}),F&&wt(d,L),S}function j(d,c,h,x){if(typeof h=="object"&&h!==null&&h.type===Mt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case lr:e:{for(var S=h.key,b=c;b!==null;){if(b.key===S){if(S=h.type,S===Mt){if(b.tag===7){n(d,b.sibling),c=i(b,h.props.children),c.return=d,d=c;break e}}else if(b.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Xe&&jl(S)===b.type){n(d,b.sibling),c=i(b,h.props),c.ref=vn(d,b,h),c.return=d,d=c;break e}n(d,b);break}else t(d,b);b=b.sibling}h.type===Mt?(c=bt(h.props.children,d.mode,x,h.key),c.return=d,d=c):(x=Ir(h.type,h.key,h.props,null,d.mode,x),x.ref=vn(d,c,h),x.return=d,d=x)}return s(d);case It:e:{for(b=h.key;c!==null;){if(c.key===b)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(d,c.sibling),c=i(c,h.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=Ji(h,d.mode,x),c.return=d,d=c}return s(d);case Xe:return b=h._init,j(d,c,b(h._payload),x)}if(En(h))return y(d,c,h,x);if(fn(h))return w(d,c,h,x);yr(d,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(n(d,c.sibling),c=i(c,h),c.return=d,d=c):(n(d,c),c=Yi(h,d.mode,x),c.return=d,d=c),s(d)):n(d,c)}return j}var nn=gu(!0),mu=gu(!1),Gr=gt(null),Yr=null,Vt=null,ws=null;function xs(){ws=Vt=Yr=null}function ks(e){var t=Gr.current;$(Gr),e._currentValue=t}function No(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Jt(e,t){Yr=e,ws=Vt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(fe=!0),e.firstContext=null)}function Ce(e){var t=e._currentValue;if(ws!==e)if(e={context:e,memoizedValue:t,next:null},Vt===null){if(Yr===null)throw Error(k(308));Vt=e,Yr.dependencies={lanes:0,firstContext:e}}else Vt=Vt.next=e;return t}var St=null;function Ss(e){St===null?St=[e]:St.push(e)}function vu(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Ss(t)):(n.next=i.next,i.next=n),t.interleaved=n,Ke(e,r)}function Ke(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Ze=!1;function Es(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function We(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function at(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,R&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Ke(e,n)}return i=r.interleaved,i===null?(t.next=t,Ss(r)):(t.next=i.next,i.next=t),r.interleaved=t,Ke(e,n)}function Pr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,as(e,n)}}function Pl(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Jr(e,t,n,r){var i=e.updateQueue;Ze=!1;var o=i.firstBaseUpdate,s=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var a=l,u=a.next;a.next=null,s===null?o=u:s.next=u,s=a;var f=e.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==s&&(l===null?f.firstBaseUpdate=u:l.next=u,f.lastBaseUpdate=a))}if(o!==null){var m=i.baseState;s=0,f=u=a=null,l=o;do{var g=l.lane,v=l.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:v,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=e,w=l;switch(g=t,v=n,w.tag){case 1:if(y=w.payload,typeof y=="function"){m=y.call(v,m,g);break e}m=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=w.payload,g=typeof y=="function"?y.call(v,m,g):y,g==null)break e;m=B({},m,g);break e;case 2:Ze=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=i.effects,g===null?i.effects=[l]:g.push(l))}else v={eventTime:v,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(u=f=v,a=m):f=f.next=v,s|=g;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;g=l,l=g.next,g.next=null,i.lastBaseUpdate=g,i.shared.pending=null}}while(!0);if(f===null&&(a=m),i.baseState=a,i.firstBaseUpdate=u,i.lastBaseUpdate=f,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);Pt|=s,e.lanes=s,e.memoizedState=m}}function Tl(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(k(191,i));i.call(r)}}}var rr={},Fe=gt(rr),qn=gt(rr),Qn=gt(rr);function Et(e){if(e===rr)throw Error(k(174));return e}function _s(e,t){switch(M(Qn,t),M(qn,e),M(Fe,rr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:fo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=fo(t,e)}$(Fe),M(Fe,t)}function rn(){$(Fe),$(qn),$(Qn)}function wu(e){Et(Qn.current);var t=Et(Fe.current),n=fo(t,e.type);t!==n&&(M(qn,e),M(Fe,n))}function bs(e){qn.current===e&&($(Fe),$(qn))}var D=gt(0);function Xr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vi=[];function Cs(){for(var e=0;e<Vi.length;e++)Vi[e]._workInProgressVersionPrimary=null;Vi.length=0}var Tr=Ye.ReactCurrentDispatcher,Wi=Ye.ReactCurrentBatchConfig,jt=0,H=null,K=null,J=null,Zr=!1,zn=!1,Kn=0,Ef=0;function re(){throw Error(k(321))}function Ls(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ie(e[n],t[n]))return!1;return!0}function js(e,t,n,r,i,o){if(jt=o,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Tr.current=e===null||e.memoizedState===null?Lf:jf,e=n(r,i),zn){o=0;do{if(zn=!1,Kn=0,25<=o)throw Error(k(301));o+=1,J=K=null,t.updateQueue=null,Tr.current=Pf,e=n(r,i)}while(zn)}if(Tr.current=ei,t=K!==null&&K.next!==null,jt=0,J=K=H=null,Zr=!1,t)throw Error(k(300));return e}function Ps(){var e=Kn!==0;return Kn=0,e}function Oe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return J===null?H.memoizedState=J=e:J=J.next=e,J}function Le(){if(K===null){var e=H.alternate;e=e!==null?e.memoizedState:null}else e=K.next;var t=J===null?H.memoizedState:J.next;if(t!==null)J=t,K=e;else{if(e===null)throw Error(k(310));K=e,e={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},J===null?H.memoizedState=J=e:J=J.next=e}return J}function Gn(e,t){return typeof t=="function"?t(e):t}function qi(e){var t=Le(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=K,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var l=s=null,a=null,u=o;do{var f=u.lane;if((jt&f)===f)a!==null&&(a=a.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var m={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};a===null?(l=a=m,s=r):a=a.next=m,H.lanes|=f,Pt|=f}u=u.next}while(u!==null&&u!==o);a===null?s=r:a.next=l,Ie(r,t.memoizedState)||(fe=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,H.lanes|=o,Pt|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Qi(e){var t=Le(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);Ie(o,t.memoizedState)||(fe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function xu(){}function ku(e,t){var n=H,r=Le(),i=t(),o=!Ie(r.memoizedState,i);if(o&&(r.memoizedState=i,fe=!0),r=r.queue,Ts(_u.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||J!==null&&J.memoizedState.tag&1){if(n.flags|=2048,Yn(9,Eu.bind(null,n,r,i,t),void 0,null),X===null)throw Error(k(349));jt&30||Su(n,t,i)}return i}function Su(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=H.updateQueue,t===null?(t={lastEffect:null,stores:null},H.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Eu(e,t,n,r){t.value=n,t.getSnapshot=r,bu(t)&&Cu(e)}function _u(e,t,n){return n(function(){bu(t)&&Cu(e)})}function bu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ie(e,n)}catch{return!0}}function Cu(e){var t=Ke(e,1);t!==null&&Ae(t,e,1,-1)}function zl(e){var t=Oe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Gn,lastRenderedState:e},t.queue=e,e=e.dispatch=Cf.bind(null,H,e),[t.memoizedState,e]}function Yn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=H.updateQueue,t===null?(t={lastEffect:null,stores:null},H.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Lu(){return Le().memoizedState}function zr(e,t,n,r){var i=Oe();H.flags|=e,i.memoizedState=Yn(1|t,n,void 0,r===void 0?null:r)}function hi(e,t,n,r){var i=Le();r=r===void 0?null:r;var o=void 0;if(K!==null){var s=K.memoizedState;if(o=s.destroy,r!==null&&Ls(r,s.deps)){i.memoizedState=Yn(t,n,o,r);return}}H.flags|=e,i.memoizedState=Yn(1|t,n,o,r)}function Nl(e,t){return zr(8390656,8,e,t)}function Ts(e,t){return hi(2048,8,e,t)}function ju(e,t){return hi(4,2,e,t)}function Pu(e,t){return hi(4,4,e,t)}function Tu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function zu(e,t,n){return n=n!=null?n.concat([e]):null,hi(4,4,Tu.bind(null,t,e),n)}function zs(){}function Nu(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ru(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ls(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Au(e,t,n){return jt&21?(Ie(n,t)||(n=$a(),H.lanes|=n,Pt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,fe=!0),e.memoizedState=n)}function _f(e,t){var n=A;A=n!==0&&4>n?n:4,e(!0);var r=Wi.transition;Wi.transition={};try{e(!1),t()}finally{A=n,Wi.transition=r}}function Iu(){return Le().memoizedState}function bf(e,t,n){var r=ct(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Mu(e))Ou(t,n);else if(n=vu(e,t,n,r),n!==null){var i=ae();Ae(n,e,r,i),Uu(n,t,r)}}function Cf(e,t,n){var r=ct(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Mu(e))Ou(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,l=o(s,n);if(i.hasEagerState=!0,i.eagerState=l,Ie(l,s)){var a=t.interleaved;a===null?(i.next=i,Ss(t)):(i.next=a.next,a.next=i),t.interleaved=i;return}}catch{}finally{}n=vu(e,t,i,r),n!==null&&(i=ae(),Ae(n,e,r,i),Uu(n,t,r))}}function Mu(e){var t=e.alternate;return e===H||t!==null&&t===H}function Ou(e,t){zn=Zr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Uu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,as(e,n)}}var ei={readContext:Ce,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},Lf={readContext:Ce,useCallback:function(e,t){return Oe().memoizedState=[e,t===void 0?null:t],e},useContext:Ce,useEffect:Nl,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,zr(4194308,4,Tu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zr(4194308,4,e,t)},useInsertionEffect:function(e,t){return zr(4,2,e,t)},useMemo:function(e,t){var n=Oe();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Oe();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=bf.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=Oe();return e={current:e},t.memoizedState=e},useState:zl,useDebugValue:zs,useDeferredValue:function(e){return Oe().memoizedState=e},useTransition:function(){var e=zl(!1),t=e[0];return e=_f.bind(null,e[1]),Oe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=H,i=Oe();if(F){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),X===null)throw Error(k(349));jt&30||Su(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Nl(_u.bind(null,r,o,e),[e]),r.flags|=2048,Yn(9,Eu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Oe(),t=X.identifierPrefix;if(F){var n=Ve,r=Be;n=(r&~(1<<32-Re(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Kn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ef++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},jf={readContext:Ce,useCallback:Nu,useContext:Ce,useEffect:Ts,useImperativeHandle:zu,useInsertionEffect:ju,useLayoutEffect:Pu,useMemo:Ru,useReducer:qi,useRef:Lu,useState:function(){return qi(Gn)},useDebugValue:zs,useDeferredValue:function(e){var t=Le();return Au(t,K.memoizedState,e)},useTransition:function(){var e=qi(Gn)[0],t=Le().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:ku,useId:Iu,unstable_isNewReconciler:!1},Pf={readContext:Ce,useCallback:Nu,useContext:Ce,useEffect:Ts,useImperativeHandle:zu,useInsertionEffect:ju,useLayoutEffect:Pu,useMemo:Ru,useReducer:Qi,useRef:Lu,useState:function(){return Qi(Gn)},useDebugValue:zs,useDeferredValue:function(e){var t=Le();return K===null?t.memoizedState=e:Au(t,K.memoizedState,e)},useTransition:function(){var e=Qi(Gn)[0],t=Le().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:ku,useId:Iu,unstable_isNewReconciler:!1};function Te(e,t){if(e&&e.defaultProps){t=B({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ro(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:B({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gi={isMounted:function(e){return(e=e._reactInternals)?Nt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ae(),i=ct(e),o=We(r,i);o.payload=t,n!=null&&(o.callback=n),t=at(e,o,i),t!==null&&(Ae(t,e,i,r),Pr(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ae(),i=ct(e),o=We(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=at(e,o,i),t!==null&&(Ae(t,e,i,r),Pr(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ae(),r=ct(e),i=We(n,r);i.tag=2,t!=null&&(i.callback=t),t=at(e,i,r),t!==null&&(Ae(t,e,r,n),Pr(t,e,r))}};function Rl(e,t,n,r,i,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,s):t.prototype&&t.prototype.isPureReactComponent?!Hn(n,r)||!Hn(i,o):!0}function $u(e,t,n){var r=!1,i=pt,o=t.contextType;return typeof o=="object"&&o!==null?o=Ce(o):(i=he(t)?Ct:se.current,r=t.contextTypes,o=(r=r!=null)?en(e,i):pt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=gi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function Al(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gi.enqueueReplaceState(t,t.state,null)}function Ao(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Es(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Ce(o):(o=he(t)?Ct:se.current,i.context=en(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ro(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&gi.enqueueReplaceState(i,i.state,null),Jr(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function on(e,t){try{var n="",r=t;do n+=nd(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function Ki(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Io(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Tf=typeof WeakMap=="function"?WeakMap:Map;function Fu(e,t,n){n=We(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ni||(ni=!0,Wo=r),Io(e,t)},n}function Du(e,t,n){n=We(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Io(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Io(e,t),typeof r!="function"&&(ut===null?ut=new Set([this]):ut.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Il(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Tf;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Vf.bind(null,e,t,n),t.then(e,e))}function Ml(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ol(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=We(-1,1),t.tag=2,at(n,t,1))),n.lanes|=1),e)}var zf=Ye.ReactCurrentOwner,fe=!1;function le(e,t,n,r){t.child=e===null?mu(t,null,n,r):nn(t,e.child,n,r)}function Ul(e,t,n,r,i){n=n.render;var o=t.ref;return Jt(t,i),r=js(e,t,n,r,o,i),n=Ps(),e!==null&&!fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ge(e,t,i)):(F&&n&&ms(t),t.flags|=1,le(e,t,r,i),t.child)}function $l(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!$s(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Hu(e,t,o,r,i)):(e=Ir(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Hn,n(s,r)&&e.ref===t.ref)return Ge(e,t,i)}return t.flags|=1,e=dt(o,r),e.ref=t.ref,e.return=t,t.child=e}function Hu(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Hn(o,r)&&e.ref===t.ref)if(fe=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(fe=!0);else return t.lanes=e.lanes,Ge(e,t,i)}return Mo(e,t,n,r,i)}function Bu(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(qt,me),me|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,M(qt,me),me|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,M(qt,me),me|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,M(qt,me),me|=r;return le(e,t,i,n),t.child}function Vu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Mo(e,t,n,r,i){var o=he(n)?Ct:se.current;return o=en(t,o),Jt(t,i),n=js(e,t,n,r,o,i),r=Ps(),e!==null&&!fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Ge(e,t,i)):(F&&r&&ms(t),t.flags|=1,le(e,t,n,i),t.child)}function Fl(e,t,n,r,i){if(he(n)){var o=!0;qr(t)}else o=!1;if(Jt(t,i),t.stateNode===null)Nr(e,t),$u(t,n,r),Ao(t,n,r,i),r=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var a=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ce(u):(u=he(n)?Ct:se.current,u=en(t,u));var f=n.getDerivedStateFromProps,m=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";m||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==r||a!==u)&&Al(t,s,r,u),Ze=!1;var g=t.memoizedState;s.state=g,Jr(t,r,s,i),a=t.memoizedState,l!==r||g!==a||pe.current||Ze?(typeof f=="function"&&(Ro(t,n,f,r),a=t.memoizedState),(l=Ze||Rl(t,n,l,r,g,a,u))?(m||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),s.props=r,s.state=a,s.context=u,r=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,yu(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:Te(t.type,l),s.props=u,m=t.pendingProps,g=s.context,a=n.contextType,typeof a=="object"&&a!==null?a=Ce(a):(a=he(n)?Ct:se.current,a=en(t,a));var v=n.getDerivedStateFromProps;(f=typeof v=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==m||g!==a)&&Al(t,s,r,a),Ze=!1,g=t.memoizedState,s.state=g,Jr(t,r,s,i);var y=t.memoizedState;l!==m||g!==y||pe.current||Ze?(typeof v=="function"&&(Ro(t,n,v,r),y=t.memoizedState),(u=Ze||Rl(t,n,u,r,g,y,a)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,y,a),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,y,a)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),s.props=r,s.state=y,s.context=a,r=u):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Oo(e,t,n,r,o,i)}function Oo(e,t,n,r,i,o){Vu(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return i&&bl(t,n,!1),Ge(e,t,o);r=t.stateNode,zf.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=nn(t,e.child,null,o),t.child=nn(t,null,l,o)):le(e,t,l,o),t.memoizedState=r.state,i&&bl(t,n,!0),t.child}function Wu(e){var t=e.stateNode;t.pendingContext?_l(e,t.pendingContext,t.pendingContext!==t.context):t.context&&_l(e,t.context,!1),_s(e,t.containerInfo)}function Dl(e,t,n,r,i){return tn(),ys(i),t.flags|=256,le(e,t,n,r),t.child}var Uo={dehydrated:null,treeContext:null,retryLane:0};function $o(e){return{baseLanes:e,cachePool:null,transitions:null}}function qu(e,t,n){var r=t.pendingProps,i=D.current,o=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(i&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),M(D,i&1),e===null)return zo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,o?(r=t.mode,o=t.child,s={mode:"hidden",children:s},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=yi(s,r,0,null),e=bt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=$o(n),t.memoizedState=Uo,e):Ns(t,s));if(i=e.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return Nf(e,t,s,r,l,i,n);if(o){o=r.fallback,s=t.mode,i=e.child,l=i.sibling;var a={mode:"hidden",children:r.children};return!(s&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=dt(i,a),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?o=dt(l,o):(o=bt(o,s,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,s=e.child.memoizedState,s=s===null?$o(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=Uo,r}return o=e.child,e=o.sibling,r=dt(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ns(e,t){return t=yi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function wr(e,t,n,r){return r!==null&&ys(r),nn(t,e.child,null,n),e=Ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Nf(e,t,n,r,i,o,s){if(n)return t.flags&256?(t.flags&=-257,r=Ki(Error(k(422))),wr(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=yi({mode:"visible",children:r.children},i,0,null),o=bt(o,i,s,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&nn(t,e.child,null,s),t.child.memoizedState=$o(s),t.memoizedState=Uo,o);if(!(t.mode&1))return wr(e,t,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,o=Error(k(419)),r=Ki(o,r,void 0),wr(e,t,s,r)}if(l=(s&e.childLanes)!==0,fe||l){if(r=X,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|s)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,Ke(e,i),Ae(r,e,i,-1))}return Us(),r=Ki(Error(k(421))),wr(e,t,s,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Wf.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,ve=lt(i.nextSibling),ye=t,F=!0,Ne=null,e!==null&&(Se[Ee++]=Be,Se[Ee++]=Ve,Se[Ee++]=Lt,Be=e.id,Ve=e.overflow,Lt=t),t=Ns(t,r.children),t.flags|=4096,t)}function Hl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),No(e.return,t,n)}function Gi(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function Qu(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(le(e,t,r.children,n),r=D.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hl(e,n,t);else if(e.tag===19)Hl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(D,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&Xr(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Gi(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Xr(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Gi(t,!0,n,null,o);break;case"together":Gi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Nr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ge(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Pt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=dt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=dt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Rf(e,t,n){switch(t.tag){case 3:Wu(t),tn();break;case 5:wu(t);break;case 1:he(t.type)&&qr(t);break;case 4:_s(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;M(Gr,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(M(D,D.current&1),t.flags|=128,null):n&t.child.childLanes?qu(e,t,n):(M(D,D.current&1),e=Ge(e,t,n),e!==null?e.sibling:null);M(D,D.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Qu(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),M(D,D.current),r)break;return null;case 22:case 23:return t.lanes=0,Bu(e,t,n)}return Ge(e,t,n)}var Ku,Fo,Gu,Yu;Ku=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Fo=function(){};Gu=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Et(Fe.current);var o=null;switch(n){case"input":i=lo(e,i),r=lo(e,r),o=[];break;case"select":i=B({},i,{value:void 0}),r=B({},r,{value:void 0}),o=[];break;case"textarea":i=co(e,i),r=co(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Vr)}po(n,r);var s;n=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var l=i[u];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(In.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in r){var a=r[u];if(l=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&a!==l&&(a!=null||l!=null))if(u==="style")if(l){for(s in l)!l.hasOwnProperty(s)||a&&a.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in a)a.hasOwnProperty(s)&&l[s]!==a[s]&&(n||(n={}),n[s]=a[s])}else n||(o||(o=[]),o.push(u,n)),n=a;else u==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,l=l?l.__html:void 0,a!=null&&l!==a&&(o=o||[]).push(u,a)):u==="children"?typeof a!="string"&&typeof a!="number"||(o=o||[]).push(u,""+a):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(In.hasOwnProperty(u)?(a!=null&&u==="onScroll"&&U("scroll",e),o||l===a||(o=[])):(o=o||[]).push(u,a))}n&&(o=o||[]).push("style",n);var u=o;(t.updateQueue=u)&&(t.flags|=4)}};Yu=function(e,t,n,r){n!==r&&(t.flags|=4)};function yn(e,t){if(!F)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Af(e,t,n){var r=t.pendingProps;switch(vs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ie(t),null;case 1:return he(t.type)&&Wr(),ie(t),null;case 3:return r=t.stateNode,rn(),$(pe),$(se),Cs(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(vr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ne!==null&&(Ko(Ne),Ne=null))),Fo(e,t),ie(t),null;case 5:bs(t);var i=Et(Qn.current);if(n=t.type,e!==null&&t.stateNode!=null)Gu(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return ie(t),null}if(e=Et(Fe.current),vr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ue]=t,r[Wn]=o,e=(t.mode&1)!==0,n){case"dialog":U("cancel",r),U("close",r);break;case"iframe":case"object":case"embed":U("load",r);break;case"video":case"audio":for(i=0;i<bn.length;i++)U(bn[i],r);break;case"source":U("error",r);break;case"img":case"image":case"link":U("error",r),U("load",r);break;case"details":U("toggle",r);break;case"input":Js(r,o),U("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},U("invalid",r);break;case"textarea":Zs(r,o),U("invalid",r)}po(n,o),i=null;for(var s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="children"?typeof l=="string"?r.textContent!==l&&(o.suppressHydrationWarning!==!0&&mr(r.textContent,l,e),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&mr(r.textContent,l,e),i=["children",""+l]):In.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&U("scroll",r)}switch(n){case"input":ar(r),Xs(r,o,!0);break;case"textarea":ar(r),el(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Vr)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_a(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Ue]=t,e[Wn]=r,Ku(e,t,!1,!1),t.stateNode=e;e:{switch(s=ho(n,r),n){case"dialog":U("cancel",e),U("close",e),i=r;break;case"iframe":case"object":case"embed":U("load",e),i=r;break;case"video":case"audio":for(i=0;i<bn.length;i++)U(bn[i],e);i=r;break;case"source":U("error",e),i=r;break;case"img":case"image":case"link":U("error",e),U("load",e),i=r;break;case"details":U("toggle",e),i=r;break;case"input":Js(e,r),i=lo(e,r),U("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=B({},r,{value:void 0}),U("invalid",e);break;case"textarea":Zs(e,r),i=co(e,r),U("invalid",e);break;default:i=r}po(n,i),l=i;for(o in l)if(l.hasOwnProperty(o)){var a=l[o];o==="style"?La(e,a):o==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&ba(e,a)):o==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Mn(e,a):typeof a=="number"&&Mn(e,""+a):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(In.hasOwnProperty(o)?a!=null&&o==="onScroll"&&U("scroll",e):a!=null&&ns(e,o,a,s))}switch(n){case"input":ar(e),Xs(e,r,!1);break;case"textarea":ar(e),el(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ft(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Qt(e,!!r.multiple,o,!1):r.defaultValue!=null&&Qt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Vr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ie(t),null;case 6:if(e&&t.stateNode!=null)Yu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Et(Qn.current),Et(Fe.current),vr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ue]=t,(o=r.nodeValue!==n)&&(e=ye,e!==null))switch(e.tag){case 3:mr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&mr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ue]=t,t.stateNode=r}return ie(t),null;case 13:if($(D),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(F&&ve!==null&&t.mode&1&&!(t.flags&128))hu(),tn(),t.flags|=98560,o=!1;else if(o=vr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(k(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(k(317));o[Ue]=t}else tn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ie(t),o=!1}else Ne!==null&&(Ko(Ne),Ne=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||D.current&1?G===0&&(G=3):Us())),t.updateQueue!==null&&(t.flags|=4),ie(t),null);case 4:return rn(),Fo(e,t),e===null&&Bn(t.stateNode.containerInfo),ie(t),null;case 10:return ks(t.type._context),ie(t),null;case 17:return he(t.type)&&Wr(),ie(t),null;case 19:if($(D),o=t.memoizedState,o===null)return ie(t),null;if(r=(t.flags&128)!==0,s=o.rendering,s===null)if(r)yn(o,!1);else{if(G!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Xr(e),s!==null){for(t.flags|=128,yn(o,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return M(D,D.current&1|2),t.child}e=e.sibling}o.tail!==null&&q()>sn&&(t.flags|=128,r=!0,yn(o,!1),t.lanes=4194304)}else{if(!r)if(e=Xr(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),yn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!F)return ie(t),null}else 2*q()-o.renderingStartTime>sn&&n!==1073741824&&(t.flags|=128,r=!0,yn(o,!1),t.lanes=4194304);o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=q(),t.sibling=null,n=D.current,M(D,r?n&1|2:n&1),t):(ie(t),null);case 22:case 23:return Os(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?me&1073741824&&(ie(t),t.subtreeFlags&6&&(t.flags|=8192)):ie(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function If(e,t){switch(vs(t),t.tag){case 1:return he(t.type)&&Wr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rn(),$(pe),$(se),Cs(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return bs(t),null;case 13:if($(D),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));tn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $(D),null;case 4:return rn(),null;case 10:return ks(t.type._context),null;case 22:case 23:return Os(),null;case 24:return null;default:return null}}var xr=!1,oe=!1,Mf=typeof WeakSet=="function"?WeakSet:Set,E=null;function Wt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){V(e,t,r)}else n.current=null}function Do(e,t,n){try{n()}catch(r){V(e,t,r)}}var Bl=!1;function Of(e,t){if(_o=Dr,e=tu(),gs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,l=-1,a=-1,u=0,f=0,m=e,g=null;t:for(;;){for(var v;m!==n||i!==0&&m.nodeType!==3||(l=s+i),m!==o||r!==0&&m.nodeType!==3||(a=s+r),m.nodeType===3&&(s+=m.nodeValue.length),(v=m.firstChild)!==null;)g=m,m=v;for(;;){if(m===e)break t;if(g===n&&++u===i&&(l=s),g===o&&++f===r&&(a=s),(v=m.nextSibling)!==null)break;m=g,g=m.parentNode}m=v}n=l===-1||a===-1?null:{start:l,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(bo={focusedElem:e,selectionRange:n},Dr=!1,E=t;E!==null;)if(t=E,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,E=e;else for(;E!==null;){t=E;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var w=y.memoizedProps,j=y.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?w:Te(t.type,w),j);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(x){V(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,E=e;break}E=t.return}return y=Bl,Bl=!1,y}function Nn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Do(t,n,o)}i=i.next}while(i!==r)}}function mi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ho(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ju(e){var t=e.alternate;t!==null&&(e.alternate=null,Ju(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ue],delete t[Wn],delete t[jo],delete t[wf],delete t[xf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Xu(e){return e.tag===5||e.tag===3||e.tag===4}function Vl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Xu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Vr));else if(r!==4&&(e=e.child,e!==null))for(Bo(e,t,n),e=e.sibling;e!==null;)Bo(e,t,n),e=e.sibling}function Vo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Vo(e,t,n),e=e.sibling;e!==null;)Vo(e,t,n),e=e.sibling}var ee=null,ze=!1;function Je(e,t,n){for(n=n.child;n!==null;)Zu(e,t,n),n=n.sibling}function Zu(e,t,n){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(ai,n)}catch{}switch(n.tag){case 5:oe||Wt(n,t);case 6:var r=ee,i=ze;ee=null,Je(e,t,n),ee=r,ze=i,ee!==null&&(ze?(e=ee,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ee.removeChild(n.stateNode));break;case 18:ee!==null&&(ze?(e=ee,n=n.stateNode,e.nodeType===8?Hi(e.parentNode,n):e.nodeType===1&&Hi(e,n),Fn(e)):Hi(ee,n.stateNode));break;case 4:r=ee,i=ze,ee=n.stateNode.containerInfo,ze=!0,Je(e,t,n),ee=r,ze=i;break;case 0:case 11:case 14:case 15:if(!oe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&Do(n,t,s),i=i.next}while(i!==r)}Je(e,t,n);break;case 1:if(!oe&&(Wt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){V(n,t,l)}Je(e,t,n);break;case 21:Je(e,t,n);break;case 22:n.mode&1?(oe=(r=oe)||n.memoizedState!==null,Je(e,t,n),oe=r):Je(e,t,n);break;default:Je(e,t,n)}}function Wl(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Mf),t.forEach(function(r){var i=qf.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Pe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:ee=l.stateNode,ze=!1;break e;case 3:ee=l.stateNode.containerInfo,ze=!0;break e;case 4:ee=l.stateNode.containerInfo,ze=!0;break e}l=l.return}if(ee===null)throw Error(k(160));Zu(o,s,i),ee=null,ze=!1;var a=i.alternate;a!==null&&(a.return=null),i.return=null}catch(u){V(i,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ec(t,e),t=t.sibling}function ec(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pe(t,e),Me(e),r&4){try{Nn(3,e,e.return),mi(3,e)}catch(w){V(e,e.return,w)}try{Nn(5,e,e.return)}catch(w){V(e,e.return,w)}}break;case 1:Pe(t,e),Me(e),r&512&&n!==null&&Wt(n,n.return);break;case 5:if(Pe(t,e),Me(e),r&512&&n!==null&&Wt(n,n.return),e.flags&32){var i=e.stateNode;try{Mn(i,"")}catch(w){V(e,e.return,w)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,l=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&Sa(i,o),ho(l,s);var u=ho(l,o);for(s=0;s<a.length;s+=2){var f=a[s],m=a[s+1];f==="style"?La(i,m):f==="dangerouslySetInnerHTML"?ba(i,m):f==="children"?Mn(i,m):ns(i,f,m,u)}switch(l){case"input":ao(i,o);break;case"textarea":Ea(i,o);break;case"select":var g=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?Qt(i,!!o.multiple,v,!1):g!==!!o.multiple&&(o.defaultValue!=null?Qt(i,!!o.multiple,o.defaultValue,!0):Qt(i,!!o.multiple,o.multiple?[]:"",!1))}i[Wn]=o}catch(w){V(e,e.return,w)}}break;case 6:if(Pe(t,e),Me(e),r&4){if(e.stateNode===null)throw Error(k(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(w){V(e,e.return,w)}}break;case 3:if(Pe(t,e),Me(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Fn(t.containerInfo)}catch(w){V(e,e.return,w)}break;case 4:Pe(t,e),Me(e);break;case 13:Pe(t,e),Me(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Is=q())),r&4&&Wl(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(oe=(u=oe)||f,Pe(t,e),oe=u):Pe(t,e),Me(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!f&&e.mode&1)for(E=e,f=e.child;f!==null;){for(m=E=f;E!==null;){switch(g=E,v=g.child,g.tag){case 0:case 11:case 14:case 15:Nn(4,g,g.return);break;case 1:Wt(g,g.return);var y=g.stateNode;if(typeof y.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(w){V(r,n,w)}}break;case 5:Wt(g,g.return);break;case 22:if(g.memoizedState!==null){Ql(m);continue}}v!==null?(v.return=g,E=v):Ql(m)}f=f.sibling}e:for(f=null,m=e;;){if(m.tag===5){if(f===null){f=m;try{i=m.stateNode,u?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=m.stateNode,a=m.memoizedProps.style,s=a!=null&&a.hasOwnProperty("display")?a.display:null,l.style.display=Ca("display",s))}catch(w){V(e,e.return,w)}}}else if(m.tag===6){if(f===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(w){V(e,e.return,w)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;f===m&&(f=null),m=m.return}f===m&&(f=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Pe(t,e),Me(e),r&4&&Wl(e);break;case 21:break;default:Pe(t,e),Me(e)}}function Me(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Xu(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Mn(i,""),r.flags&=-33);var o=Vl(e);Vo(e,o,i);break;case 3:case 4:var s=r.stateNode.containerInfo,l=Vl(e);Bo(e,l,s);break;default:throw Error(k(161))}}catch(a){V(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Uf(e,t,n){E=e,tc(e)}function tc(e,t,n){for(var r=(e.mode&1)!==0;E!==null;){var i=E,o=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||xr;if(!s){var l=i.alternate,a=l!==null&&l.memoizedState!==null||oe;l=xr;var u=oe;if(xr=s,(oe=a)&&!u)for(E=i;E!==null;)s=E,a=s.child,s.tag===22&&s.memoizedState!==null?Kl(i):a!==null?(a.return=s,E=a):Kl(i);for(;o!==null;)E=o,tc(o),o=o.sibling;E=i,xr=l,oe=u}ql(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,E=o):ql(e)}}function ql(e){for(;E!==null;){var t=E;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:oe||mi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!oe)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Te(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Tl(t,o,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Tl(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var m=f.dehydrated;m!==null&&Fn(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}oe||t.flags&512&&Ho(t)}catch(g){V(t,t.return,g)}}if(t===e){E=null;break}if(n=t.sibling,n!==null){n.return=t.return,E=n;break}E=t.return}}function Ql(e){for(;E!==null;){var t=E;if(t===e){E=null;break}var n=t.sibling;if(n!==null){n.return=t.return,E=n;break}E=t.return}}function Kl(e){for(;E!==null;){var t=E;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{mi(4,t)}catch(a){V(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(a){V(t,i,a)}}var o=t.return;try{Ho(t)}catch(a){V(t,o,a)}break;case 5:var s=t.return;try{Ho(t)}catch(a){V(t,s,a)}}}catch(a){V(t,t.return,a)}if(t===e){E=null;break}var l=t.sibling;if(l!==null){l.return=t.return,E=l;break}E=t.return}}var $f=Math.ceil,ti=Ye.ReactCurrentDispatcher,Rs=Ye.ReactCurrentOwner,be=Ye.ReactCurrentBatchConfig,R=0,X=null,Q=null,te=0,me=0,qt=gt(0),G=0,Jn=null,Pt=0,vi=0,As=0,Rn=null,de=null,Is=0,sn=1/0,De=null,ni=!1,Wo=null,ut=null,kr=!1,rt=null,ri=0,An=0,qo=null,Rr=-1,Ar=0;function ae(){return R&6?q():Rr!==-1?Rr:Rr=q()}function ct(e){return e.mode&1?R&2&&te!==0?te&-te:Sf.transition!==null?(Ar===0&&(Ar=$a()),Ar):(e=A,e!==0||(e=window.event,e=e===void 0?16:qa(e.type)),e):1}function Ae(e,t,n,r){if(50<An)throw An=0,qo=null,Error(k(185));er(e,n,r),(!(R&2)||e!==X)&&(e===X&&(!(R&2)&&(vi|=n),G===4&&tt(e,te)),ge(e,r),n===1&&R===0&&!(t.mode&1)&&(sn=q()+500,pi&&mt()))}function ge(e,t){var n=e.callbackNode;kd(e,t);var r=Fr(e,e===X?te:0);if(r===0)n!==null&&rl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&rl(n),t===1)e.tag===0?kf(Gl.bind(null,e)):du(Gl.bind(null,e)),vf(function(){!(R&6)&&mt()}),n=null;else{switch(Fa(r)){case 1:n=ls;break;case 4:n=Oa;break;case 16:n=$r;break;case 536870912:n=Ua;break;default:n=$r}n=uc(n,nc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function nc(e,t){if(Rr=-1,Ar=0,R&6)throw Error(k(327));var n=e.callbackNode;if(Xt()&&e.callbackNode!==n)return null;var r=Fr(e,e===X?te:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ii(e,r);else{t=r;var i=R;R|=2;var o=ic();(X!==e||te!==t)&&(De=null,sn=q()+500,_t(e,t));do try{Hf();break}catch(l){rc(e,l)}while(!0);xs(),ti.current=o,R=i,Q!==null?t=0:(X=null,te=0,t=G)}if(t!==0){if(t===2&&(i=wo(e),i!==0&&(r=i,t=Qo(e,i))),t===1)throw n=Jn,_t(e,0),tt(e,r),ge(e,q()),n;if(t===6)tt(e,r);else{if(i=e.current.alternate,!(r&30)&&!Ff(i)&&(t=ii(e,r),t===2&&(o=wo(e),o!==0&&(r=o,t=Qo(e,o))),t===1))throw n=Jn,_t(e,0),tt(e,r),ge(e,q()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:xt(e,de,De);break;case 3:if(tt(e,r),(r&130023424)===r&&(t=Is+500-q(),10<t)){if(Fr(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){ae(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Lo(xt.bind(null,e,de,De),t);break}xt(e,de,De);break;case 4:if(tt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var s=31-Re(r);o=1<<s,s=t[s],s>i&&(i=s),r&=~o}if(r=i,r=q()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*$f(r/1960))-r,10<r){e.timeoutHandle=Lo(xt.bind(null,e,de,De),r);break}xt(e,de,De);break;case 5:xt(e,de,De);break;default:throw Error(k(329))}}}return ge(e,q()),e.callbackNode===n?nc.bind(null,e):null}function Qo(e,t){var n=Rn;return e.current.memoizedState.isDehydrated&&(_t(e,t).flags|=256),e=ii(e,t),e!==2&&(t=de,de=n,t!==null&&Ko(t)),e}function Ko(e){de===null?de=e:de.push.apply(de,e)}function Ff(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!Ie(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tt(e,t){for(t&=~As,t&=~vi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Re(t),r=1<<n;e[n]=-1,t&=~r}}function Gl(e){if(R&6)throw Error(k(327));Xt();var t=Fr(e,0);if(!(t&1))return ge(e,q()),null;var n=ii(e,t);if(e.tag!==0&&n===2){var r=wo(e);r!==0&&(t=r,n=Qo(e,r))}if(n===1)throw n=Jn,_t(e,0),tt(e,t),ge(e,q()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,xt(e,de,De),ge(e,q()),null}function Ms(e,t){var n=R;R|=1;try{return e(t)}finally{R=n,R===0&&(sn=q()+500,pi&&mt())}}function Tt(e){rt!==null&&rt.tag===0&&!(R&6)&&Xt();var t=R;R|=1;var n=be.transition,r=A;try{if(be.transition=null,A=1,e)return e()}finally{A=r,be.transition=n,R=t,!(R&6)&&mt()}}function Os(){me=qt.current,$(qt)}function _t(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,mf(n)),Q!==null)for(n=Q.return;n!==null;){var r=n;switch(vs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Wr();break;case 3:rn(),$(pe),$(se),Cs();break;case 5:bs(r);break;case 4:rn();break;case 13:$(D);break;case 19:$(D);break;case 10:ks(r.type._context);break;case 22:case 23:Os()}n=n.return}if(X=e,Q=e=dt(e.current,null),te=me=t,G=0,Jn=null,As=vi=Pt=0,de=Rn=null,St!==null){for(t=0;t<St.length;t++)if(n=St[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var s=o.next;o.next=i,r.next=s}n.pending=r}St=null}return e}function rc(e,t){do{var n=Q;try{if(xs(),Tr.current=ei,Zr){for(var r=H.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Zr=!1}if(jt=0,J=K=H=null,zn=!1,Kn=0,Rs.current=null,n===null||n.return===null){G=1,Jn=t,Q=null;break}e:{var o=e,s=n.return,l=n,a=t;if(t=te,l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var u=a,f=l,m=f.tag;if(!(f.mode&1)&&(m===0||m===11||m===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var v=Ml(s);if(v!==null){v.flags&=-257,Ol(v,s,l,o,t),v.mode&1&&Il(o,u,t),t=v,a=u;var y=t.updateQueue;if(y===null){var w=new Set;w.add(a),t.updateQueue=w}else y.add(a);break e}else{if(!(t&1)){Il(o,u,t),Us();break e}a=Error(k(426))}}else if(F&&l.mode&1){var j=Ml(s);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Ol(j,s,l,o,t),ys(on(a,l));break e}}o=a=on(a,l),G!==4&&(G=2),Rn===null?Rn=[o]:Rn.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Fu(o,a,t);Pl(o,d);break e;case 1:l=a;var c=o.type,h=o.stateNode;if(!(o.flags&128)&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(ut===null||!ut.has(h)))){o.flags|=65536,t&=-t,o.lanes|=t;var x=Du(o,l,t);Pl(o,x);break e}}o=o.return}while(o!==null)}sc(n)}catch(S){t=S,Q===n&&n!==null&&(Q=n=n.return);continue}break}while(!0)}function ic(){var e=ti.current;return ti.current=ei,e===null?ei:e}function Us(){(G===0||G===3||G===2)&&(G=4),X===null||!(Pt&268435455)&&!(vi&268435455)||tt(X,te)}function ii(e,t){var n=R;R|=2;var r=ic();(X!==e||te!==t)&&(De=null,_t(e,t));do try{Df();break}catch(i){rc(e,i)}while(!0);if(xs(),R=n,ti.current=r,Q!==null)throw Error(k(261));return X=null,te=0,G}function Df(){for(;Q!==null;)oc(Q)}function Hf(){for(;Q!==null&&!fd();)oc(Q)}function oc(e){var t=ac(e.alternate,e,me);e.memoizedProps=e.pendingProps,t===null?sc(e):Q=t,Rs.current=null}function sc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=If(n,t),n!==null){n.flags&=32767,Q=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{G=6,Q=null;return}}else if(n=Af(n,t,me),n!==null){Q=n;return}if(t=t.sibling,t!==null){Q=t;return}Q=t=e}while(t!==null);G===0&&(G=5)}function xt(e,t,n){var r=A,i=be.transition;try{be.transition=null,A=1,Bf(e,t,n,r)}finally{be.transition=i,A=r}return null}function Bf(e,t,n,r){do Xt();while(rt!==null);if(R&6)throw Error(k(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Sd(e,o),e===X&&(Q=X=null,te=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||kr||(kr=!0,uc($r,function(){return Xt(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=be.transition,be.transition=null;var s=A;A=1;var l=R;R|=4,Rs.current=null,Of(e,n),ec(n,e),uf(bo),Dr=!!_o,bo=_o=null,e.current=n,Uf(n),pd(),R=l,A=s,be.transition=o}else e.current=n;if(kr&&(kr=!1,rt=e,ri=i),o=e.pendingLanes,o===0&&(ut=null),md(n.stateNode),ge(e,q()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ni)throw ni=!1,e=Wo,Wo=null,e;return ri&1&&e.tag!==0&&Xt(),o=e.pendingLanes,o&1?e===qo?An++:(An=0,qo=e):An=0,mt(),null}function Xt(){if(rt!==null){var e=Fa(ri),t=be.transition,n=A;try{if(be.transition=null,A=16>e?16:e,rt===null)var r=!1;else{if(e=rt,rt=null,ri=0,R&6)throw Error(k(331));var i=R;for(R|=4,E=e.current;E!==null;){var o=E,s=o.child;if(E.flags&16){var l=o.deletions;if(l!==null){for(var a=0;a<l.length;a++){var u=l[a];for(E=u;E!==null;){var f=E;switch(f.tag){case 0:case 11:case 15:Nn(8,f,o)}var m=f.child;if(m!==null)m.return=f,E=m;else for(;E!==null;){f=E;var g=f.sibling,v=f.return;if(Ju(f),f===u){E=null;break}if(g!==null){g.return=v,E=g;break}E=v}}}var y=o.alternate;if(y!==null){var w=y.child;if(w!==null){y.child=null;do{var j=w.sibling;w.sibling=null,w=j}while(w!==null)}}E=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,E=s;else e:for(;E!==null;){if(o=E,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Nn(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,E=d;break e}E=o.return}}var c=e.current;for(E=c;E!==null;){s=E;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,E=h;else e:for(s=c;E!==null;){if(l=E,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:mi(9,l)}}catch(S){V(l,l.return,S)}if(l===s){E=null;break e}var x=l.sibling;if(x!==null){x.return=l.return,E=x;break e}E=l.return}}if(R=i,mt(),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(ai,e)}catch{}r=!0}return r}finally{A=n,be.transition=t}}return!1}function Yl(e,t,n){t=on(n,t),t=Fu(e,t,1),e=at(e,t,1),t=ae(),e!==null&&(er(e,1,t),ge(e,t))}function V(e,t,n){if(e.tag===3)Yl(e,e,n);else for(;t!==null;){if(t.tag===3){Yl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ut===null||!ut.has(r))){e=on(n,e),e=Du(t,e,1),t=at(t,e,1),e=ae(),t!==null&&(er(t,1,e),ge(t,e));break}}t=t.return}}function Vf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ae(),e.pingedLanes|=e.suspendedLanes&n,X===e&&(te&n)===n&&(G===4||G===3&&(te&130023424)===te&&500>q()-Is?_t(e,0):As|=n),ge(e,t)}function lc(e,t){t===0&&(e.mode&1?(t=dr,dr<<=1,!(dr&130023424)&&(dr=4194304)):t=1);var n=ae();e=Ke(e,t),e!==null&&(er(e,t,n),ge(e,n))}function Wf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),lc(e,n)}function qf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),lc(e,n)}var ac;ac=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||pe.current)fe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return fe=!1,Rf(e,t,n);fe=!!(e.flags&131072)}else fe=!1,F&&t.flags&1048576&&fu(t,Kr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Nr(e,t),e=t.pendingProps;var i=en(t,se.current);Jt(t,n),i=js(null,t,r,e,i,n);var o=Ps();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,he(r)?(o=!0,qr(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Es(t),i.updater=gi,t.stateNode=i,i._reactInternals=t,Ao(t,r,e,n),t=Oo(null,t,r,!0,o,n)):(t.tag=0,F&&o&&ms(t),le(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Nr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Kf(r),e=Te(r,e),i){case 0:t=Mo(null,t,r,e,n);break e;case 1:t=Fl(null,t,r,e,n);break e;case 11:t=Ul(null,t,r,e,n);break e;case 14:t=$l(null,t,r,Te(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Te(r,i),Mo(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Te(r,i),Fl(e,t,r,i,n);case 3:e:{if(Wu(t),e===null)throw Error(k(387));r=t.pendingProps,o=t.memoizedState,i=o.element,yu(e,t),Jr(t,r,null,n);var s=t.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=on(Error(k(423)),t),t=Dl(e,t,r,n,i);break e}else if(r!==i){i=on(Error(k(424)),t),t=Dl(e,t,r,n,i);break e}else for(ve=lt(t.stateNode.containerInfo.firstChild),ye=t,F=!0,Ne=null,n=mu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(tn(),r===i){t=Ge(e,t,n);break e}le(e,t,r,n)}t=t.child}return t;case 5:return wu(t),e===null&&zo(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,s=i.children,Co(r,i)?s=null:o!==null&&Co(r,o)&&(t.flags|=32),Vu(e,t),le(e,t,s,n),t.child;case 6:return e===null&&zo(t),null;case 13:return qu(e,t,n);case 4:return _s(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=nn(t,null,r,n):le(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Te(r,i),Ul(e,t,r,i,n);case 7:return le(e,t,t.pendingProps,n),t.child;case 8:return le(e,t,t.pendingProps.children,n),t.child;case 12:return le(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,M(Gr,r._currentValue),r._currentValue=s,o!==null)if(Ie(o.value,s)){if(o.children===i.children&&!pe.current){t=Ge(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){s=o.child;for(var a=l.firstContext;a!==null;){if(a.context===r){if(o.tag===1){a=We(-1,n&-n),a.tag=2;var u=o.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?a.next=a:(a.next=f.next,f.next=a),u.pending=a}}o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),No(o.return,n,t),l.lanes|=n;break}a=a.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(k(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),No(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}le(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Jt(t,n),i=Ce(i),r=r(i),t.flags|=1,le(e,t,r,n),t.child;case 14:return r=t.type,i=Te(r,t.pendingProps),i=Te(r.type,i),$l(e,t,r,i,n);case 15:return Hu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Te(r,i),Nr(e,t),t.tag=1,he(r)?(e=!0,qr(t)):e=!1,Jt(t,n),$u(t,r,i),Ao(t,r,i,n),Oo(null,t,r,!0,e,n);case 19:return Qu(e,t,n);case 22:return Bu(e,t,n)}throw Error(k(156,t.tag))};function uc(e,t){return Ma(e,t)}function Qf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _e(e,t,n,r){return new Qf(e,t,n,r)}function $s(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Kf(e){if(typeof e=="function")return $s(e)?1:0;if(e!=null){if(e=e.$$typeof,e===is)return 11;if(e===os)return 14}return 2}function dt(e,t){var n=e.alternate;return n===null?(n=_e(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ir(e,t,n,r,i,o){var s=2;if(r=e,typeof e=="function")$s(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Mt:return bt(n.children,i,o,t);case rs:s=8,i|=8;break;case ro:return e=_e(12,n,t,i|2),e.elementType=ro,e.lanes=o,e;case io:return e=_e(13,n,t,i),e.elementType=io,e.lanes=o,e;case oo:return e=_e(19,n,t,i),e.elementType=oo,e.lanes=o,e;case wa:return yi(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case va:s=10;break e;case ya:s=9;break e;case is:s=11;break e;case os:s=14;break e;case Xe:s=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=_e(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function bt(e,t,n,r){return e=_e(7,e,r,t),e.lanes=n,e}function yi(e,t,n,r){return e=_e(22,e,r,t),e.elementType=wa,e.lanes=n,e.stateNode={isHidden:!1},e}function Yi(e,t,n){return e=_e(6,e,null,t),e.lanes=n,e}function Ji(e,t,n){return t=_e(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Gf(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zi(0),this.expirationTimes=zi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zi(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Fs(e,t,n,r,i,o,s,l,a){return e=new Gf(e,t,n,l,a),t===1?(t=1,o===!0&&(t|=8)):t=0,o=_e(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Es(o),e}function Yf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:It,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function cc(e){if(!e)return pt;e=e._reactInternals;e:{if(Nt(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(he(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(he(n))return cu(e,n,t)}return t}function dc(e,t,n,r,i,o,s,l,a){return e=Fs(n,r,!0,e,i,o,s,l,a),e.context=cc(null),n=e.current,r=ae(),i=ct(n),o=We(r,i),o.callback=t??null,at(n,o,i),e.current.lanes=i,er(e,i,r),ge(e,r),e}function wi(e,t,n,r){var i=t.current,o=ae(),s=ct(i);return n=cc(n),t.context===null?t.context=n:t.pendingContext=n,t=We(o,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=at(i,t,s),e!==null&&(Ae(e,i,s,o),Pr(e,i,s)),s}function oi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Jl(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ds(e,t){Jl(e,t),(e=e.alternate)&&Jl(e,t)}function Jf(){return null}var fc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Hs(e){this._internalRoot=e}xi.prototype.render=Hs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));wi(e,t,null,null)};xi.prototype.unmount=Hs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tt(function(){wi(null,e,null,null)}),t[Qe]=null}};function xi(e){this._internalRoot=e}xi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ba();e={blockedOn:null,target:e,priority:t};for(var n=0;n<et.length&&t!==0&&t<et[n].priority;n++);et.splice(n,0,e),n===0&&Wa(e)}};function Bs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ki(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xl(){}function Xf(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var u=oi(s);o.call(u)}}var s=dc(t,r,e,0,null,!1,!1,"",Xl);return e._reactRootContainer=s,e[Qe]=s.current,Bn(e.nodeType===8?e.parentNode:e),Tt(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var u=oi(a);l.call(u)}}var a=Fs(e,0,!1,null,null,!1,!1,"",Xl);return e._reactRootContainer=a,e[Qe]=a.current,Bn(e.nodeType===8?e.parentNode:e),Tt(function(){wi(t,a,n,r)}),a}function Si(e,t,n,r,i){var o=n._reactRootContainer;if(o){var s=o;if(typeof i=="function"){var l=i;i=function(){var a=oi(s);l.call(a)}}wi(t,s,e,i)}else s=Xf(n,t,e,i,r);return oi(s)}Da=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=_n(t.pendingLanes);n!==0&&(as(t,n|1),ge(t,q()),!(R&6)&&(sn=q()+500,mt()))}break;case 13:Tt(function(){var r=Ke(e,1);if(r!==null){var i=ae();Ae(r,e,1,i)}}),Ds(e,1)}};us=function(e){if(e.tag===13){var t=Ke(e,134217728);if(t!==null){var n=ae();Ae(t,e,134217728,n)}Ds(e,134217728)}};Ha=function(e){if(e.tag===13){var t=ct(e),n=Ke(e,t);if(n!==null){var r=ae();Ae(n,e,t,r)}Ds(e,t)}};Ba=function(){return A};Va=function(e,t){var n=A;try{return A=e,t()}finally{A=n}};mo=function(e,t,n){switch(t){case"input":if(ao(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=fi(r);if(!i)throw Error(k(90));ka(r),ao(r,i)}}}break;case"textarea":Ea(e,n);break;case"select":t=n.value,t!=null&&Qt(e,!!n.multiple,t,!1)}};Ta=Ms;za=Tt;var Zf={usingClientEntryPoint:!1,Events:[nr,Ft,fi,ja,Pa,Ms]},wn={findFiberByHostInstance:kt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ep={bundleType:wn.bundleType,version:wn.version,rendererPackageName:wn.rendererPackageName,rendererConfig:wn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ye.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Aa(e),e===null?null:e.stateNode},findFiberByHostInstance:wn.findFiberByHostInstance||Jf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sr.isDisabled&&Sr.supportsFiber)try{ai=Sr.inject(ep),$e=Sr}catch{}}xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zf;xe.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Bs(t))throw Error(k(200));return Yf(e,t,null,n)};xe.createRoot=function(e,t){if(!Bs(e))throw Error(k(299));var n=!1,r="",i=fc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Fs(e,1,!1,null,null,n,!1,r,i),e[Qe]=t.current,Bn(e.nodeType===8?e.parentNode:e),new Hs(t)};xe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=Aa(t),e=e===null?null:e.stateNode,e};xe.flushSync=function(e){return Tt(e)};xe.hydrate=function(e,t,n){if(!ki(t))throw Error(k(200));return Si(null,e,t,!0,n)};xe.hydrateRoot=function(e,t,n){if(!Bs(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",s=fc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=dc(t,null,e,1,n??null,i,!1,o,s),e[Qe]=t.current,Bn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new xi(t)};xe.render=function(e,t,n){if(!ki(t))throw Error(k(200));return Si(null,e,t,!1,n)};xe.unmountComponentAtNode=function(e){if(!ki(e))throw Error(k(40));return e._reactRootContainer?(Tt(function(){Si(null,null,e,!1,function(){e._reactRootContainer=null,e[Qe]=null})}),!0):!1};xe.unstable_batchedUpdates=Ms;xe.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ki(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return Si(e,t,n,!1,r)};xe.version="18.3.1-next-f1338f8080-20240426";function pc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(pc)}catch(e){console.error(e)}}pc(),pa.exports=xe;var tp=pa.exports,hc,Zl=tp;hc=Zl.createRoot,Zl.hydrateRoot;function Z(e){var n;let t=e.parentNode;for(;t;){if(t instanceof HTMLElement&&((n=t.tagName)==null?void 0:n.toLowerCase())==="tenence-provider")return t;t instanceof ShadowRoot?t=t.host:t=t.parentNode}return null}const gc=document.createElement("template");gc.innerHTML=`
<style>
  :host {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
    background: var(--tenence-bg, #ffffff);
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
    padding: 6px 12px;
    cursor: default;
    user-select: none;
  }

  :host([impersonating="true"]) {
    border-color: var(--tenence-warning, #f59e0b);
    background: var(--tenence-warning-bg, #fffbeb);
  }

  .avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--tenence-primary, #6366f1);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    overflow: hidden;
    flex-shrink: 0;
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .info {
    display: flex;
    flex-direction: column;
    line-height: 1.3;
    min-width: 0;
  }

  .name {
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .email {
    font-size: 0.85em;
    color: var(--tenence-muted, #64748b);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .impersonation-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--tenence-warning, #f59e0b);
    flex-shrink: 0;
    display: none;
  }

  :host([impersonating="true"]) .impersonation-dot {
    display: block;
  }
</style>
<div class="avatar" part="avatar">
  <span class="initials"></span>
</div>
<div class="info" part="info">
  <span class="name" part="name"></span>
  <span class="email" part="email"></span>
</div>
<div class="impersonation-dot" part="indicator" title="Impersonation active"></div>
`;class np extends HTMLElement{constructor(){super(),this._contextListener=()=>this.render(),this._providerRef=null,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(gc.content.cloneNode(!0))}static get observedAttributes(){return["user-name","user-email","avatar-url","impersonating"]}connectedCallback(){this.render(),this._providerRef=Z(this),this._providerRef&&this._providerRef.addEventListener("tenence:context-change",this._contextListener)}disconnectedCallback(){this._providerRef&&(this._providerRef.removeEventListener("tenence:context-change",this._contextListener),this._providerRef=null)}attributeChangedCallback(){this.render()}render(){let t=this.getAttribute("user-name")||"",n=this.getAttribute("user-email")||"";const r=this.getAttribute("avatar-url");if(!t||!n){const a=Z(this);a&&(t||(t=a.getUserName()||""),n||(n=a.getUserEmail()||""))}const i=this.shadow.querySelector(".name"),o=this.shadow.querySelector(".email"),s=this.shadow.querySelector(".initials"),l=this.shadow.querySelector(".avatar");if(i.textContent=t,o.textContent=n,o.style.display=n?"block":"none",r){const a=l.querySelector("img");if(a)a.src=r;else{s.textContent="";const u=document.createElement("img");u.src=r,u.alt=t,l.appendChild(u)}}else{const a=l.querySelector("img");a&&a.remove(),s.textContent=t.split(" ").map(u=>u[0]).slice(0,2).join("").toUpperCase()}}}const mc=document.createElement("template");mc.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 8px 16px;
    background: var(--tenence-warning, #f59e0b);
    color: var(--tenence-warning-text, #78350f);
    font-weight: 500;
    min-height: 36px;
  }

  :host([position="bottom"]) .bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 9999;
  }

  :host([position="top"]) .bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 9999;
  }

  .icon {
    display: flex;
    align-items: center;
  }

  .icon svg {
    width: 16px;
    height: 16px;
  }

  .message {
    flex: 1;
    text-align: center;
  }

  .stop-btn {
    padding: 4px 12px;
    border: 1px solid var(--tenence-warning-text, #78350f);
    border-radius: 4px;
    background: transparent;
    color: inherit;
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;
  }

  .stop-btn:hover {
    background: rgba(0, 0, 0, 0.1);
  }

  :host([hidden]) {
    display: none;
  }
</style>
<div class="bar" part="bar">
  <span class="icon" part="icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  </span>
  <span class="message" part="message">Viewing as <strong class="target-name"></strong></span>
  <button class="stop-btn" part="stop-button">Stop Impersonation</button>
</div>
`;class rp extends HTMLElement{static get observedAttributes(){return["target-name","target-email","position"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(mc.content.cloneNode(!0))}connectedCallback(){var t;this.render(),(t=this.shadow.querySelector(".stop-btn"))==null||t.addEventListener("click",()=>{this.dispatchEvent(new CustomEvent("tenence:stop-impersonation",{bubbles:!0,composed:!0}))})}attributeChangedCallback(){this.render()}render(){const t=this.getAttribute("target-name")||this.getAttribute("target-email")||"another user",n=this.shadow.querySelector(".target-name");n.textContent=t}}const vc=document.createElement("template");vc.innerHTML=`
<style>
  :host {
    display: inline-block;
    position: relative;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  .trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
    background: var(--tenence-bg, #ffffff);
    color: inherit;
    font-size: inherit;
    cursor: pointer;
    min-width: 140px;
    transition: border-color 0.15s;
  }

  .trigger:hover {
    border-color: var(--tenence-primary, #6366f1);
  }

  .trigger-label {
    flex: 1;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .trigger-sublabel {
    font-size: 0.8em;
    color: var(--tenence-muted, #64748b);
  }

  .chevron {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    transition: transform 0.15s;
  }

  :host([open]) .chevron {
    transform: rotate(180deg);
  }

  .dropdown {
    display: none;
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    min-width: 200px;
    background: var(--tenence-bg, #ffffff);
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    max-height: 280px;
    overflow-y: auto;
  }

  :host([open]) .dropdown {
    display: block;
  }

  .option {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    cursor: pointer;
    transition: background 0.1s;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
    font-size: inherit;
    color: inherit;
  }

  .option:hover {
    background: var(--tenence-hover, #f1f5f9);
  }

  .option[data-active="true"] {
    background: var(--tenence-active-bg, #eef2ff);
    color: var(--tenence-primary, #6366f1);
    font-weight: 500;
  }

  .option-check {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    visibility: hidden;
  }

  .option[data-active="true"] .option-check {
    visibility: visible;
  }

  .option-name {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .empty {
    padding: 12px;
    text-align: center;
    color: var(--tenence-muted, #64748b);
    font-size: 0.9em;
  }
</style>
<button class="trigger" part="trigger">
  <span class="trigger-label" part="trigger-label">
    <span class="current-name">Select tenant</span>
  </span>
  <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
</button>
<div class="dropdown" part="dropdown">
  <div class="options"></div>
</div>
`;class ip extends HTMLElement{constructor(){super(),this.tenants=[],this.outsideClickHandler=()=>this.removeAttribute("open"),this._providerRef=null,this._contextListener=()=>{this.resolveFromProvider(),this.render()},this._orgSelectionListener=t=>{const n=t.detail,r=n==null?void 0:n.orgs;r&&Array.isArray(r)&&r.length>0&&(this.tenants=r.map(i=>({id:i.id,name:i.name})),this.render())},this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(vc.content.cloneNode(!0))}static get observedAttributes(){return["tenants","current-tenant","label"]}connectedCallback(){var t,n;this.parseTenants(),this.resolveFromProvider(),this.render(),(t=this.shadow.querySelector(".trigger"))==null||t.addEventListener("click",r=>{r.stopPropagation(),this.toggleAttribute("open")}),document.addEventListener("click",this.outsideClickHandler),this._providerRef=Z(this),this._providerRef&&(this._providerRef.addEventListener("tenence:context-change",this._contextListener),this._providerRef.addEventListener("tenence:org-selection-required",this._orgSelectionListener)),(n=this.shadow.querySelector(".dropdown"))==null||n.addEventListener("click",r=>{const i=r.target.closest(".option");if(!i)return;const o=i.dataset.id;o&&o!==this.getAttribute("current-tenant")&&(this.setAttribute("current-tenant",o),this.removeAttribute("open"),this.dispatchEvent(new CustomEvent("tenence:switch-tenant",{bubbles:!0,composed:!0,detail:{tenantId:o,tenant:this.tenants.find(s=>s.id===o)}})))})}disconnectedCallback(){document.removeEventListener("click",this.outsideClickHandler),this._providerRef&&(this._providerRef.removeEventListener("tenence:context-change",this._contextListener),this._providerRef.removeEventListener("tenence:org-selection-required",this._orgSelectionListener),this._providerRef=null)}attributeChangedCallback(){this.parseTenants(),this.resolveFromProvider(),this.render()}resolveFromProvider(){if(this.tenants.length>0)return;const t=Z(this);if(!t)return;const n=t.getOrgs();if(n.length>0&&(this.tenants=n.map(r=>({id:r.id,name:r.name}))),!this.getAttribute("current-tenant")){const r=t.getOrgId();r&&this.setAttribute("current-tenant",r)}}parseTenants(){const t=this.getAttribute("tenants");if(t)try{this.tenants=JSON.parse(t)}catch{this.tenants=[]}}render(){const t=this.getAttribute("current-tenant"),n=this.tenants.find(o=>o.id===t),r=this.shadow.querySelector(".current-name");r.textContent=(n==null?void 0:n.name)||this.getAttribute("label")||"Select tenant";const i=this.shadow.querySelector(".options");if(this.tenants.length===0){i.innerHTML='<div class="empty">No tenants available</div>';return}i.innerHTML=this.tenants.map(o=>`
        <button class="option" data-id="${o.id}" data-active="${o.id===t}">
          <svg class="option-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span class="option-name">${o.name}</span>
        </button>
      `).join("")}}const yc=document.createElement("template");yc.innerHTML=`
<style>
  :host {
    display: inline-flex;
    align-items: center;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 9999px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    line-height: 1.5;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }

  .badge[data-role="admin"] {
    background: var(--tenence-role-admin-bg, #fef3c7);
    color: var(--tenence-role-admin-text, #92400e);
  }
  .badge[data-role="admin"] .dot {
    background: var(--tenence-role-admin-text, #92400e);
  }

  .badge[data-role="owner"] {
    background: var(--tenence-role-owner-bg, #fce7f3);
    color: var(--tenence-role-owner-text, #9d174d);
  }
  .badge[data-role="owner"] .dot {
    background: var(--tenence-role-owner-text, #9d174d);
  }

  .badge[data-role="editor"],
  .badge[data-role="member"] {
    background: var(--tenence-role-member-bg, #dbeafe);
    color: var(--tenence-role-member-text, #1e40af);
  }
  .badge[data-role="editor"] .dot,
  .badge[data-role="member"] .dot {
    background: var(--tenence-role-member-text, #1e40af);
  }

  .badge[data-role="viewer"] {
    background: var(--tenence-role-viewer-bg, #f1f5f9);
    color: var(--tenence-role-viewer-text, #475569);
  }
  .badge[data-role="viewer"] .dot {
    background: var(--tenence-role-viewer-text, #475569);
  }

  .badge:not([data-role="admin"]):not([data-role="owner"]):not([data-role="editor"]):not([data-role="member"]):not([data-role="viewer"]) {
    background: var(--tenence-role-default-bg, #f1f5f9);
    color: var(--tenence-role-default-text, #475569);
  }
  .badge:not([data-role="admin"]):not([data-role="owner"]):not([data-role="editor"]):not([data-role="member"]):not([data-role="viewer"]) .dot {
    background: var(--tenence-role-default-text, #475569);
  }
</style>
<span class="badge" part="badge">
  <span class="dot" part="dot"></span>
  <span class="label" part="label"></span>
</span>
`;class op extends HTMLElement{constructor(){super(),this._contextListener=()=>this.render(),this._providerRef=null,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(yc.content.cloneNode(!0))}static get observedAttributes(){return["role"]}connectedCallback(){this.render(),this._providerRef=Z(this),this._providerRef&&this._providerRef.addEventListener("tenence:context-change",this._contextListener)}disconnectedCallback(){this._providerRef&&(this._providerRef.removeEventListener("tenence:context-change",this._contextListener),this._providerRef=null)}attributeChangedCallback(){this.render()}render(){let t=this.getAttribute("role")||"";if(!t){const i=Z(this);i?t=i.getRoles()[0]||"member":t="member"}const n=this.shadow.querySelector(".badge"),r=this.shadow.querySelector(".label");n.setAttribute("data-role",t.toLowerCase()),r.textContent=t}}const wc=document.createElement("template");wc.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  :host([hidden]) {
    display: none;
  }

  /* Overlay mode */
  :host([mode="overlay"]) .paywall-overlay {
    display: flex;
  }

  :host([mode="overlay"]) .paywall-inline,
  :host([mode="overlay"]) .paywall-banner {
    display: none;
  }

  .paywall-overlay {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 10000;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
  }

  .paywall-overlay .overlay-card {
    background: var(--tenence-bg, #ffffff);
    border-radius: var(--tenence-radius, 12px);
    padding: 32px;
    max-width: 420px;
    width: 90%;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  }

  /* Inline mode */
  :host([mode="inline"]) .paywall-inline {
    display: block;
  }

  :host([mode="inline"]) .paywall-overlay,
  :host([mode="inline"]) .paywall-banner {
    display: none;
  }

  .paywall-inline {
    display: none;
    background: var(--tenence-bg, #ffffff);
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
    padding: 24px;
    text-align: center;
  }

  /* Banner mode */
  :host([mode="banner"]) .paywall-banner {
    display: flex;
  }

  :host([mode="banner"]) .paywall-overlay,
  :host([mode="banner"]) .paywall-inline {
    display: none;
  }

  .paywall-banner {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 10px 16px;
    background: var(--tenence-primary, #6366f1);
    color: var(--tenence-primary-text, #ffffff);
  }

  .paywall-banner .banner-message {
    flex: 1;
    text-align: center;
    font-weight: 500;
  }

  .paywall-banner .dismiss-btn {
    padding: 2px 8px;
    border: 1px solid currentColor;
    border-radius: 4px;
    background: transparent;
    color: inherit;
    font-size: 12px;
    cursor: pointer;
    opacity: 0.8;
    transition: opacity 0.15s;
  }

  .paywall-banner .dismiss-btn:hover {
    opacity: 1;
  }

  /* Default: show inline when no mode specified */
  :host(:not([mode])) .paywall-inline {
    display: block;
  }

  :host(:not([mode])) .paywall-overlay,
  :host(:not([mode])) .paywall-banner {
    display: none;
  }

  /* Shared */
  .lock-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 16px;
  }

  .lock-icon svg {
    width: 40px;
    height: 40px;
    color: var(--tenence-primary, #6366f1);
  }

  .paywall-title {
    font-size: 1.25em;
    font-weight: 600;
    margin: 0 0 8px;
  }

  .paywall-message {
    color: var(--tenence-muted, #64748b);
    margin: 0 0 20px;
    line-height: 1.5;
  }

  .upgrade-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 24px;
    border: none;
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-primary, #6366f1);
    color: var(--tenence-primary-text, #ffffff);
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s;
  }

  .upgrade-btn:hover {
    opacity: 0.9;
  }

  .plan-name {
    font-weight: 600;
  }

  .banner-upgrade-btn {
    padding: 4px 14px;
    border: 1px solid currentColor;
    border-radius: 4px;
    background: transparent;
    color: inherit;
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;
  }

  .banner-upgrade-btn:hover {
    background: rgba(255, 255, 255, 0.15);
  }
</style>

<!-- Overlay mode -->
<div class="paywall-overlay" part="overlay">
  <div class="overlay-card" part="card">
    <div class="lock-icon" part="icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    </div>
    <h2 class="paywall-title" part="title">Upgrade Required</h2>
    <p class="paywall-message overlay-message" part="message"></p>
    <button class="upgrade-btn overlay-upgrade" part="upgrade-button">Upgrade</button>
  </div>
</div>

<!-- Inline mode -->
<div class="paywall-inline" part="inline">
  <div class="lock-icon" part="icon">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  </div>
  <h2 class="paywall-title" part="title">Upgrade Required</h2>
  <p class="paywall-message inline-message" part="message"></p>
  <button class="upgrade-btn inline-upgrade" part="upgrade-button">Upgrade</button>
</div>

<!-- Banner mode -->
<div class="paywall-banner" part="banner">
  <span class="banner-message banner-msg-text" part="message"></span>
  <button class="banner-upgrade-btn banner-upgrade" part="upgrade-button">Upgrade</button>
  <button class="dismiss-btn" part="dismiss-button" aria-label="Dismiss">&times;</button>
</div>
`;class sp extends HTMLElement{constructor(){super(),this._contextListener=()=>this.render(),this._providerRef=null,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(wc.content.cloneNode(!0))}static get observedAttributes(){return["plan-name","upgrade-url","message","mode","entitlement"]}connectedCallback(){var t;this.render(),this._providerRef=Z(this),this._providerRef&&this._providerRef.addEventListener("tenence:context-change",this._contextListener),this.shadow.querySelectorAll(".overlay-upgrade, .inline-upgrade, .banner-upgrade").forEach(n=>{n.addEventListener("click",()=>this.handleUpgradeClick())}),(t=this.shadow.querySelector(".dismiss-btn"))==null||t.addEventListener("click",()=>{this.setAttribute("hidden",""),this.dispatchEvent(new CustomEvent("tenence:paywall-dismissed",{bubbles:!0,composed:!0}))})}disconnectedCallback(){this._providerRef&&(this._providerRef.removeEventListener("tenence:context-change",this._contextListener),this._providerRef=null)}attributeChangedCallback(){this.render()}handleUpgradeClick(){const t=this.getAttribute("upgrade-url");this.dispatchEvent(new CustomEvent("tenence:upgrade-clicked",{bubbles:!0,composed:!0,detail:{planName:this.getAttribute("plan-name"),upgradeUrl:t}})),t&&window.open(t,"_blank","noopener")}render(){let t=this.getAttribute("plan-name")||"";const n=Z(this);!t&&n&&(t=n.getPlan()||"");const r=this.getAttribute("entitlement");if(r&&n){if(n.getEntitlements()[r]){this.setAttribute("hidden","");return}this.removeAttribute("hidden")}const i=this.getAttribute("message")||this.getDefaultMessage(t);this.shadow.querySelectorAll(".overlay-message, .inline-message").forEach(s=>{s.textContent=i}),this.shadow.querySelector(".banner-msg-text").textContent=i;const o=t?`Upgrade to ${t}`:"Upgrade";this.shadow.querySelectorAll(".overlay-upgrade, .inline-upgrade").forEach(s=>{s.textContent=o}),this.shadow.querySelector(".banner-upgrade").textContent=o}getDefaultMessage(t){return t?`This feature requires the ${t} plan. Upgrade to unlock access.`:"This feature requires an upgraded plan. Upgrade to unlock access."}}const xc=document.createElement("template");xc.innerHTML=`
<style>
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  .gate-hidden {
    display: none !important;
  }
</style>
<div class="gate-wrapper" part="wrapper">
  <slot></slot>
</div>
`;class lp extends HTMLElement{constructor(){super(),this._resolvedValue=void 0,this._eventResolved=!1,this._contextListener=()=>this.evaluate(),this._providerRef=null,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(xc.content.cloneNode(!0))}static get observedAttributes(){return["flag","expected","hide-when","flags"]}connectedCallback(){this.evaluate(),this._providerRef=Z(this),this._providerRef&&this._providerRef.addEventListener("tenence:context-change",this._contextListener)}disconnectedCallback(){this._providerRef&&(this._providerRef.removeEventListener("tenence:context-change",this._contextListener),this._providerRef=null)}attributeChangedCallback(){this.evaluate()}evaluate(){const t=this.getAttribute("flag");if(!t){this.showContent();return}const n=this.getAttribute("flags");let r,i=!1;if(n)try{const a=JSON.parse(n);t in a&&(r=a[t],i=!0)}catch{}if(!i){const a=Z(this);if(a){const u=a.getFeatureFlags();t in u&&(r=u[t],i=!0)}}if(!i){this._eventResolved=!1;const a=new CustomEvent("tenence:resolve-flag",{bubbles:!0,composed:!0,detail:{flagKey:t,resolve:u=>{if(u instanceof Promise){u.then(f=>{this._resolvedValue=f,this._eventResolved=!0,this.applyResult(f)});return}this._resolvedValue=u,this._eventResolved=!0}}});this.dispatchEvent(a),this._eventResolved&&(r=this._resolvedValue,i=!0)}if(!i){this.applyVisibility(!1);return}const o=this.getAttribute("expected")??"true",s=this.valueMatches(r,o);(this.getAttribute("hide-when")||"disabled")==="enabled"?this.applyVisibility(!s):this.applyVisibility(s)}valueMatches(t,n){if(typeof t=="boolean")return t===(n==="true");if(typeof t=="number"){const r=Number(n);if(!isNaN(r))return t===r}return String(t)===n}applyVisibility(t){const n=this.shadow.querySelector(".gate-wrapper");n&&(t?n.classList.remove("gate-hidden"):n.classList.add("gate-hidden"))}applyResult(t){const n=this.getAttribute("expected")??"true",r=this.valueMatches(t,n);(this.getAttribute("hide-when")||"disabled")==="enabled"?this.applyVisibility(!r):this.applyVisibility(r)}showContent(){this.applyVisibility(!0)}}const ap={primaryColor:"--tenence-primary",accentColor:"--tenence-accent",backgroundColor:"--tenence-bg"};class up{constructor(t){this.theme=null,this.loading=!1,this.error=null;const n=typeof document<"u";this.options={autoApply:n,...t}}async load(){this.loading=!0,this.error=null;const{baseUrl:t,projectId:n,orgId:r}=this.options,i=`${t.replace(/\/$/,"")}/api/projects/${n}/orgs/${r}/resolved-theme`;try{const o=await fetch(i);if(!o.ok)throw new Error(`Failed to load theme: ${o.status} ${o.statusText}`);const s=await o.json();if(!s)throw new Error("No theme configured for this project");return this.theme=s,this.options.autoApply&&this.apply(),this.options.onLoad&&this.options.onLoad(this.theme),this.theme}catch(o){throw this.error=o,this.options.onError&&this.options.onError(o),o}finally{this.loading=!1}}apply(t){if(!this.theme||typeof document>"u")return;const n=t||this.options.targetElement||document.documentElement;for(const[r,i]of Object.entries(ap)){const o=this.theme[r];o&&n.style.setProperty(i,o)}this.theme.faviconUrl&&this.applyFavicon(this.theme.faviconUrl)}applyFavicon(t){if(typeof document>"u")return;let n=document.querySelector('link[rel="icon"]');n||(n=document.createElement("link"),n.rel="icon",document.head.appendChild(n)),n.href=t}getTheme(){return this.theme}getLogoUrl(){var t;return((t=this.theme)==null?void 0:t.logoUrl)??null}getAppName(){var t;return((t=this.theme)==null?void 0:t.appName)??null}getFaviconUrl(){var t;return((t=this.theme)==null?void 0:t.faviconUrl)??null}getPrimaryColor(){var t;return((t=this.theme)==null?void 0:t.primaryColor)??null}getAccentColor(){var t;return((t=this.theme)==null?void 0:t.accentColor)??null}getBackgroundColor(){var t;return((t=this.theme)==null?void 0:t.backgroundColor)??null}isLoading(){return this.loading}getError(){return this.error}}const kc=document.createElement("template");kc.innerHTML=`
<style>
  :host {
    display: contents;
  }
  .tenence-logo {
    display: inline-block;
    max-height: var(--tenence-logo-height, 40px);
    width: auto;
    object-fit: contain;
  }
</style>
<slot></slot>
`;class cp extends HTMLElement{constructor(){super(),this.themeInstance=null,this.lastConfigKey="",this.loadAbort=null,this.attachShadow({mode:"open"}),this.shadowRoot.appendChild(kc.content.cloneNode(!0))}static get observedAttributes(){return["base-url","project-id","org-id","auto-apply"]}connectedCallback(){this.initTheme()}attributeChangedCallback(){this.initTheme()}async initTheme(){const t=this.getAttribute("base-url"),n=this.getAttribute("project-id"),r=this.getAttribute("org-id"),i=this.getAttribute("auto-apply")!=="false";if(!t||!n||!r)return;const o=`${t}|${n}|${r}|${i}`;if(o===this.lastConfigKey)return;this.lastConfigKey=o,this.loadAbort&&this.loadAbort.abort(),this.loadAbort=new AbortController;const s=this.loadAbort.signal;this.themeInstance=new up({baseUrl:t,projectId:n,orgId:r,autoApply:i,onLoad:l=>{s.aborted||this.dispatchEvent(new CustomEvent("tenence-theme-loaded",{detail:l,bubbles:!0,composed:!0}))},onError:l=>{s.aborted||this.dispatchEvent(new CustomEvent("tenence-theme-error",{detail:l,bubbles:!0,composed:!0}))}});try{await this.themeInstance.load()}catch{}}getTheme(){return this.themeInstance}getLogoUrl(){var t;return((t=this.themeInstance)==null?void 0:t.getLogoUrl())??null}getAppName(){var t;return((t=this.themeInstance)==null?void 0:t.getAppName())??null}getResolvedTheme(){var t;return((t=this.themeInstance)==null?void 0:t.getTheme())??null}}const Sc=document.createElement("template");Sc.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  .form-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 32px;
    background: var(--tenence-bg, #ffffff);
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
  }

  .form-heading {
    font-size: 1.5em;
    font-weight: 600;
    margin: 0 0 24px;
    text-align: center;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-label {
    display: block;
    margin-bottom: 6px;
    font-weight: 500;
    font-size: 0.9em;
  }

  .form-input {
    display: block;
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-bg, #ffffff);
    color: var(--tenence-text, #1a1a2e);
    font-size: inherit;
    font-family: inherit;
    box-sizing: border-box;
    transition: border-color 0.15s;
  }

  .form-input:focus {
    outline: none;
    border-color: var(--tenence-primary, #6366f1);
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }

  .submit-btn {
    display: block;
    width: 100%;
    padding: 10px 24px;
    margin-top: 20px;
    border: none;
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-primary, #6366f1);
    color: var(--tenence-primary-text, #ffffff);
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s;
    font-family: inherit;
  }

  .submit-btn:hover {
    opacity: 0.9;
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .social-divider {
    display: none;
    align-items: center;
    gap: 12px;
    margin: 20px 0;
    font-size: 0.85em;
    color: var(--tenence-muted, #64748b);
  }

  .social-divider.visible {
    display: flex;
  }

  .social-divider::before,
  .social-divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--tenence-border, #e2e8f0);
  }

  .social-buttons {
    display: none;
    flex-direction: column;
    gap: 8px;
  }

  .social-buttons.visible {
    display: flex;
  }

  .social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 10px 24px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-bg, #ffffff);
    color: var(--tenence-text, #1a1a2e);
    font-size: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
    font-family: inherit;
    box-sizing: border-box;
  }

  .social-btn:hover {
    background: var(--tenence-hover-bg, #f8fafc);
    border-color: var(--tenence-primary, #6366f1);
  }

  .social-btn svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .magic-link-section {
    display: none;
    margin-top: 16px;
  }

  .magic-link-section.visible {
    display: block;
  }

  .magic-link-btn {
    display: block;
    width: 100%;
    padding: 10px 24px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: transparent;
    color: var(--tenence-primary, #6366f1);
    font-size: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s;
    font-family: inherit;
    box-sizing: border-box;
  }

  .magic-link-btn:hover {
    background: var(--tenence-hover-bg, #f8fafc);
  }

  .magic-link-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .magic-link-sent {
    display: none;
    margin-top: 12px;
    padding: 8px 12px;
    background: var(--tenence-success-bg, #f0fdf4);
    color: var(--tenence-success, #16a34a);
    border-radius: var(--tenence-radius, 6px);
    font-size: 0.9em;
    text-align: center;
  }

  .magic-link-sent.visible {
    display: block;
  }

  .email-section {
    display: block;
  }

  .email-section.hidden {
    display: none;
  }

  .error-message {
    display: none;
    margin-top: 12px;
    padding: 8px 12px;
    background: var(--tenence-error-bg, #fef2f2);
    color: var(--tenence-error, #dc2626);
    border-radius: var(--tenence-radius, 6px);
    font-size: 0.9em;
    text-align: center;
  }

  .error-message.visible {
    display: block;
  }

  .register-link {
    display: none;
    margin-top: 16px;
    text-align: center;
    font-size: 0.9em;
    color: var(--tenence-muted, #64748b);
  }

  .register-link.visible {
    display: block;
  }

  .register-link a {
    color: var(--tenence-primary, #6366f1);
    text-decoration: none;
    cursor: pointer;
    font-weight: 500;
  }

  .register-link a:hover {
    text-decoration: underline;
  }

  .hidden {
    display: none !important;
  }
</style>
<div class="form-container" part="container">
  <h2 class="form-heading" part="heading">Sign In</h2>

  <div class="social-buttons" part="social-buttons"></div>
  <div class="social-divider" part="divider">or continue with email</div>

  <form class="email-section">
    <div class="form-group">
      <label class="form-label" for="email">Email</label>
      <input class="form-input" id="email" type="email" placeholder="you@example.com" required part="input-email" />
    </div>
    <div class="form-group password-group">
      <label class="form-label" for="password">Password</label>
      <input class="form-input" id="password" type="password" placeholder="Enter your password" required part="input-password" />
    </div>
    <button class="submit-btn" type="submit" part="submit-button">Sign In</button>
  </form>

  <div class="magic-link-section" part="magic-link">
    <button class="magic-link-btn" type="button" part="magic-link-button">Send Magic Link</button>
    <div class="magic-link-sent" part="magic-link-sent">Check your email for the sign-in link.</div>
  </div>

  <div class="error-message" part="error"></div>
  <div class="register-link" part="register-link">
    Don't have an account? <a class="register-anchor">Create account</a>
  </div>
</div>
`;const dp={google:'<svg viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>',facebook:'<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg>',apple:'<svg viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor"/></svg>',microsoft:'<svg viewBox="0 0 24 24"><path d="M1 1h10v10H1z" fill="#F25022"/><path d="M13 1h10v10H13z" fill="#7FBA00"/><path d="M1 13h10v10H1z" fill="#00A4EF"/><path d="M13 13h10v10H13z" fill="#FFB900"/></svg>'},fp={google:"Continue with Google",facebook:"Continue with Facebook",apple:"Continue with Apple",microsoft:"Continue with Microsoft"};class pp extends HTMLElement{static get observedAttributes(){return["api-url","gateway-url","heading","show-register-link","providers","org-id","project-slug","redirect-uri"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(Sc.content.cloneNode(!0))}connectedCallback(){var t,n,r;this.render(),(t=this.shadow.querySelector("form"))==null||t.addEventListener("submit",i=>{i.preventDefault(),this.handleSubmit()}),(n=this.shadow.querySelector(".register-anchor"))==null||n.addEventListener("click",i=>{i.preventDefault(),this.dispatchEvent(new CustomEvent("tenence:show-register",{bubbles:!0,composed:!0}))}),(r=this.shadow.querySelector(".magic-link-btn"))==null||r.addEventListener("click",()=>{this.handleMagicLink()})}attributeChangedCallback(){this.render()}setError(t){const n=this.shadow.querySelector(".error-message");t?(n.textContent=t,n.classList.add("visible")):(n.textContent="",n.classList.remove("visible"))}setLoading(t){const n=this.shadow.querySelector(".submit-btn");n&&(n.disabled=t,n.textContent=t?"Signing in...":"Sign In")}getProviders(){const t=this.getAttribute("providers");if(!t)return["email"];try{const n=JSON.parse(t);if(Array.isArray(n))return n.map(String).filter(Boolean)}catch{}return t.split(",").map(n=>n.trim()).filter(Boolean)}getGatewayUrl(){const t=this.getAttribute("gateway-url")||this.getAttribute("api-url");if(t)return t;const n=Z(this);return(n==null?void 0:n.getGatewayUrl())||""}getProjectSlug(){const t=this.getAttribute("project-slug");if(t)return t;const n=Z(this);return(n==null?void 0:n.getProjectSlug())||""}getOrgId(){const t=this.getAttribute("org-id");if(t)return t;const n=Z(this);return(n==null?void 0:n.getOrgId())||""}getRedirectUri(){return this.getAttribute("redirect-uri")||window.location.href}handleSocialLogin(t){const n=this.getGatewayUrl(),r=this.getProjectSlug(),i=this.getOrgId();if(!n||!r){this.setError("Missing gateway-url or project-slug for social login.");return}const o=this.getRedirectUri(),s=new URLSearchParams({redirect_uri:o});i&&s.set("org_id",i);const l=`${n}/api/gateway/${r}/auth/${t}?${s.toString()}`;this.dispatchEvent(new CustomEvent("tenence:social-login",{bubbles:!0,composed:!0,detail:{provider:t,url:l}})),window.location.href=l}async handleMagicLink(){const t=this.shadow.querySelector("#email"),n=t==null?void 0:t.value.trim();if(!n){this.setError("Please enter your email address.");return}const r=this.getGatewayUrl(),i=this.getProjectSlug(),o=this.getOrgId();if(!r||!i){this.setError("Missing gateway-url or project-slug.");return}const s=this.shadow.querySelector(".magic-link-btn");s&&(s.disabled=!0,s.textContent="Sending..."),this.setError("");try{const l={email:n,redirectUri:this.getRedirectUri()};o&&(l.orgId=o);const a=await fetch(`${r}/api/gateway/${i}/auth/magic-link`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),u=await a.json();if(!a.ok){this.setError(u.message||"Failed to send magic link");return}if(u.pending_token&&u.orgs){this.dispatchEvent(new CustomEvent("tenence:org-selection-required",{bubbles:!0,composed:!0,detail:{pending_token:u.pending_token,orgs:u.orgs}}));return}this.shadow.querySelector(".magic-link-sent").classList.add("visible"),this.dispatchEvent(new CustomEvent("tenence:magic-link-sent",{bubbles:!0,composed:!0,detail:{email:n}}))}catch(l){this.setError(l instanceof Error?l.message:"Network error")}finally{s&&(s.disabled=!1,s.textContent="Send Magic Link")}}async handleSubmit(){const t=this.shadow.querySelector("#email"),n=this.shadow.querySelector("#password"),r=t.value.trim(),i=n.value;if(!r||!i){this.setError("Please enter both email and password.");return}this.setError(""),this.dispatchEvent(new CustomEvent("tenence:login-submit",{bubbles:!0,composed:!0,detail:{email:r,password:i}}));const o=this.getGatewayUrl(),s=this.getProjectSlug(),l=this.getOrgId();if(o&&s){this.setLoading(!0);try{const a={email:r,password:i};l&&(a.orgId=l);const u=await fetch(`${o}/api/gateway/${s}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),f=await u.json();if(!u.ok){const m=f.message||f.error||"Login failed";this.setError(m),this.dispatchEvent(new CustomEvent("tenence:login-error",{bubbles:!0,composed:!0,detail:{message:m}}));return}this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:{...f}}))}catch(a){const u=a instanceof Error?a.message:"Network error";this.setError(u),this.dispatchEvent(new CustomEvent("tenence:login-error",{bubbles:!0,composed:!0,detail:{message:u}}))}finally{this.setLoading(!1)}}else{const a=this.getAttribute("api-url");if(a){this.setLoading(!0);try{const u=await fetch(`${a}/api/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({email:r,password:i})}),f=await u.json();if(!u.ok){const m=f.message||f.error||"Login failed";this.setError(m),this.dispatchEvent(new CustomEvent("tenence:login-error",{bubbles:!0,composed:!0,detail:{message:m}}));return}this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:{...f}}))}catch(u){const f=u instanceof Error?u.message:"Network error";this.setError(f),this.dispatchEvent(new CustomEvent("tenence:login-error",{bubbles:!0,composed:!0,detail:{message:f}}))}finally{this.setLoading(!1)}}}}render(){const t=this.getAttribute("heading")||"Sign In",n=this.hasAttribute("show-register-link"),r=this.getProviders(),i=this.shadow.querySelector(".form-heading");i.textContent=t;const o=this.shadow.querySelector(".submit-btn");o.textContent="Sign In";const s=this.shadow.querySelector(".register-link");n?s.classList.add("visible"):s.classList.remove("visible");const l=r.filter(w=>["google","facebook","apple","microsoft"].includes(w)),a=r.includes("email"),u=r.includes("magic_link"),f=this.shadow.querySelector(".social-buttons");f.innerHTML="",l.length>0?(f.classList.add("visible"),l.forEach(w=>{const j=document.createElement("button");j.className="social-btn",j.type="button",j.innerHTML=`${dp[w]||""} <span>${fp[w]||`Continue with ${w}`}</span>`,j.addEventListener("click",()=>this.handleSocialLogin(w)),f.appendChild(j)})):f.classList.remove("visible");const m=this.shadow.querySelector(".social-divider");l.length>0&&(a||u)?m.classList.add("visible"):m.classList.remove("visible");const g=this.shadow.querySelector(".email-section"),v=this.shadow.querySelector(".password-group");a?(g.classList.remove("hidden"),v.classList.remove("hidden"),o.classList.remove("hidden")):u?(g.classList.remove("hidden"),v.classList.add("hidden"),o.classList.add("hidden")):(g.classList.add("hidden"),v.classList.add("hidden"),o.classList.add("hidden"));const y=this.shadow.querySelector(".magic-link-section");u?y.classList.add("visible"):y.classList.remove("visible")}}const Ec=document.createElement("template");Ec.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  .form-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 32px;
    background: var(--tenence-bg, #ffffff);
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 8px);
  }

  .form-heading {
    font-size: 1.5em;
    font-weight: 600;
    margin: 0 0 24px;
    text-align: center;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-label {
    display: block;
    margin-bottom: 6px;
    font-weight: 500;
    font-size: 0.9em;
  }

  .form-input {
    display: block;
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-bg, #ffffff);
    color: var(--tenence-text, #1a1a2e);
    font-size: inherit;
    font-family: inherit;
    box-sizing: border-box;
    transition: border-color 0.15s;
  }

  .form-input:focus {
    outline: none;
    border-color: var(--tenence-primary, #6366f1);
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }

  .submit-btn {
    display: block;
    width: 100%;
    padding: 10px 24px;
    margin-top: 20px;
    border: none;
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-primary, #6366f1);
    color: var(--tenence-primary-text, #ffffff);
    font-size: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s;
    font-family: inherit;
  }

  .submit-btn:hover {
    opacity: 0.9;
  }

  .submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .social-divider {
    display: none;
    align-items: center;
    gap: 12px;
    margin: 20px 0;
    font-size: 0.85em;
    color: var(--tenence-muted, #64748b);
  }

  .social-divider.visible {
    display: flex;
  }

  .social-divider::before,
  .social-divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--tenence-border, #e2e8f0);
  }

  .social-buttons {
    display: none;
    flex-direction: column;
    gap: 8px;
  }

  .social-buttons.visible {
    display: flex;
  }

  .social-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 10px 24px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-bg, #ffffff);
    color: var(--tenence-text, #1a1a2e);
    font-size: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
    font-family: inherit;
    box-sizing: border-box;
  }

  .social-btn:hover {
    background: var(--tenence-hover-bg, #f8fafc);
    border-color: var(--tenence-primary, #6366f1);
  }

  .social-btn svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  .magic-link-section {
    display: none;
    margin-top: 16px;
  }

  .magic-link-section.visible {
    display: block;
  }

  .magic-link-btn {
    display: block;
    width: 100%;
    padding: 10px 24px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: transparent;
    color: var(--tenence-primary, #6366f1);
    font-size: inherit;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s;
    font-family: inherit;
    box-sizing: border-box;
  }

  .magic-link-btn:hover {
    background: var(--tenence-hover-bg, #f8fafc);
  }

  .magic-link-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .magic-link-sent {
    display: none;
    margin-top: 12px;
    padding: 8px 12px;
    background: var(--tenence-success-bg, #f0fdf4);
    color: var(--tenence-success, #16a34a);
    border-radius: var(--tenence-radius, 6px);
    font-size: 0.9em;
    text-align: center;
  }

  .magic-link-sent.visible {
    display: block;
  }

  .email-section {
    display: block;
  }

  .email-section.hidden {
    display: none;
  }

  .error-message {
    display: none;
    margin-top: 12px;
    padding: 8px 12px;
    background: var(--tenence-error-bg, #fef2f2);
    color: var(--tenence-error, #dc2626);
    border-radius: var(--tenence-radius, 6px);
    font-size: 0.9em;
    text-align: center;
  }

  .error-message.visible {
    display: block;
  }

  .login-link {
    display: none;
    margin-top: 16px;
    text-align: center;
    font-size: 0.9em;
    color: var(--tenence-muted, #64748b);
  }

  .login-link.visible {
    display: block;
  }

  .login-link a {
    color: var(--tenence-primary, #6366f1);
    text-decoration: none;
    cursor: pointer;
    font-weight: 500;
  }

  .login-link a:hover {
    text-decoration: underline;
  }

  .hidden {
    display: none !important;
  }
</style>
<div class="form-container" part="container">
  <h2 class="form-heading" part="heading">Create Account</h2>

  <div class="social-buttons" part="social-buttons"></div>
  <div class="social-divider" part="divider">or register with email</div>

  <form class="email-section">
    <div class="form-group">
      <label class="form-label" for="name">Name</label>
      <input class="form-input" id="name" type="text" placeholder="Your full name" required part="input-name" />
    </div>
    <div class="form-group">
      <label class="form-label" for="email">Email</label>
      <input class="form-input" id="email" type="email" placeholder="you@example.com" required part="input-email" />
    </div>
    <div class="form-group password-group">
      <label class="form-label" for="password">Password</label>
      <input class="form-input" id="password" type="password" placeholder="Create a password" required part="input-password" />
    </div>
    <div class="form-group confirm-group">
      <label class="form-label" for="confirm-password">Confirm Password</label>
      <input class="form-input" id="confirm-password" type="password" placeholder="Confirm your password" required part="input-confirm-password" />
    </div>
    <button class="submit-btn" type="submit" part="submit-button">Create Account</button>
  </form>

  <div class="magic-link-section" part="magic-link">
    <button class="magic-link-btn" type="button" part="magic-link-button">Send Magic Link Instead</button>
    <div class="magic-link-sent" part="magic-link-sent">Check your email for the sign-in link.</div>
  </div>

  <div class="error-message" part="error"></div>
  <div class="login-link" part="login-link">
    Already have an account? <a class="login-anchor">Sign in</a>
  </div>
</div>
`;const hp={google:'<svg viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>',facebook:'<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg>',apple:'<svg viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor"/></svg>',microsoft:'<svg viewBox="0 0 24 24"><path d="M1 1h10v10H1z" fill="#F25022"/><path d="M13 1h10v10H13z" fill="#7FBA00"/><path d="M1 13h10v10H1z" fill="#00A4EF"/><path d="M13 13h10v10H13z" fill="#FFB900"/></svg>'},gp={google:"Sign up with Google",facebook:"Sign up with Facebook",apple:"Sign up with Apple",microsoft:"Sign up with Microsoft"};class mp extends HTMLElement{static get observedAttributes(){return["api-url","gateway-url","heading","org-id","show-login-link","providers","project-slug","redirect-uri"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(Ec.content.cloneNode(!0))}connectedCallback(){var t,n,r;this.render(),(t=this.shadow.querySelector("form"))==null||t.addEventListener("submit",i=>{i.preventDefault(),this.handleSubmit()}),(n=this.shadow.querySelector(".login-anchor"))==null||n.addEventListener("click",i=>{i.preventDefault(),this.dispatchEvent(new CustomEvent("tenence:show-login",{bubbles:!0,composed:!0}))}),(r=this.shadow.querySelector(".magic-link-btn"))==null||r.addEventListener("click",()=>{this.handleMagicLink()})}attributeChangedCallback(){this.render()}setError(t){const n=this.shadow.querySelector(".error-message");t?(n.textContent=t,n.classList.add("visible")):(n.textContent="",n.classList.remove("visible"))}setLoading(t){const n=this.shadow.querySelector(".submit-btn");n&&(n.disabled=t,n.textContent=t?"Creating account...":"Create Account")}getProviders(){const t=this.getAttribute("providers");if(!t)return["email"];try{const n=JSON.parse(t);if(Array.isArray(n))return n.map(String).filter(Boolean)}catch{}return t.split(",").map(n=>n.trim()).filter(Boolean)}getGatewayUrl(){const t=this.getAttribute("gateway-url")||this.getAttribute("api-url");if(t)return t;const n=Z(this);return(n==null?void 0:n.getGatewayUrl())||""}getProjectSlug(){const t=this.getAttribute("project-slug");if(t)return t;const n=Z(this);return(n==null?void 0:n.getProjectSlug())||""}getOrgId(){const t=this.getAttribute("org-id");if(t)return t;const n=Z(this);return(n==null?void 0:n.getOrgId())||""}getRedirectUri(){return this.getAttribute("redirect-uri")||window.location.href}handleSocialLogin(t){const n=this.getGatewayUrl(),r=this.getProjectSlug(),i=this.getOrgId();if(!n||!r){this.setError("Missing gateway-url or project-slug for social login.");return}const o=this.getRedirectUri(),s=new URLSearchParams({redirect_uri:o});i&&s.set("org_id",i);const l=`${n}/api/gateway/${r}/auth/${t}?${s.toString()}`;this.dispatchEvent(new CustomEvent("tenence:social-login",{bubbles:!0,composed:!0,detail:{provider:t,url:l}})),window.location.href=l}async handleMagicLink(){const t=this.shadow.querySelector("#email"),n=t==null?void 0:t.value.trim();if(!n){this.setError("Please enter your email address.");return}const r=this.getGatewayUrl(),i=this.getProjectSlug(),o=this.getOrgId();if(!r||!i){this.setError("Missing gateway-url or project-slug.");return}const s=this.shadow.querySelector(".magic-link-btn");s&&(s.disabled=!0,s.textContent="Sending..."),this.setError("");try{const l={email:n,redirectUri:this.getRedirectUri()};o&&(l.orgId=o);const a=await fetch(`${r}/api/gateway/${i}/auth/magic-link`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(l)}),u=await a.json();if(!a.ok){this.setError(u.message||"Failed to send magic link");return}this.shadow.querySelector(".magic-link-sent").classList.add("visible"),this.dispatchEvent(new CustomEvent("tenence:magic-link-sent",{bubbles:!0,composed:!0,detail:{email:n}}))}catch(l){this.setError(l instanceof Error?l.message:"Network error")}finally{s&&(s.disabled=!1,s.textContent="Send Magic Link Instead")}}async handleSubmit(){const t=this.shadow.querySelector("#name"),n=this.shadow.querySelector("#email"),r=this.shadow.querySelector("#password"),i=this.shadow.querySelector("#confirm-password"),o=t.value.trim(),s=n.value.trim(),l=r.value,a=i.value;if(!o||!s||!l||!a){this.setError("Please fill in all fields.");return}if(l.length<6){this.setError("Password must be at least 6 characters.");return}if(l!==a){this.setError("Passwords do not match.");return}this.setError("");const u=this.getOrgId()||void 0;this.dispatchEvent(new CustomEvent("tenence:register-submit",{bubbles:!0,composed:!0,detail:{name:o,email:s,password:l,orgId:u}}));const f=this.getGatewayUrl(),m=this.getProjectSlug();if(f&&m){this.setLoading(!0);try{const g={email:s,password:l};o&&(g.name=o),u&&(g.orgId=u);const v=await fetch(`${f}/api/gateway/${m}/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(g)}),y=await v.json();if(!v.ok){const w=y.message||y.error||"Registration failed";this.setError(w),this.dispatchEvent(new CustomEvent("tenence:register-error",{bubbles:!0,composed:!0,detail:{message:w}}));return}this.dispatchEvent(new CustomEvent("tenence:register-success",{bubbles:!0,composed:!0,detail:{...y}}))}catch(g){const v=g instanceof Error?g.message:"Network error";this.setError(v),this.dispatchEvent(new CustomEvent("tenence:register-error",{bubbles:!0,composed:!0,detail:{message:v}}))}finally{this.setLoading(!1)}}else{const g=this.getAttribute("api-url");if(g){this.setLoading(!0);try{const v={name:o,email:s,password:l};u&&(v.orgId=u);const y=await fetch(`${g}/api/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify(v)}),w=await y.json();if(!y.ok){const j=w.message||w.error||"Registration failed";this.setError(j),this.dispatchEvent(new CustomEvent("tenence:register-error",{bubbles:!0,composed:!0,detail:{message:j}}));return}this.dispatchEvent(new CustomEvent("tenence:register-success",{bubbles:!0,composed:!0,detail:{...w}}))}catch(v){const y=v instanceof Error?v.message:"Network error";this.setError(y),this.dispatchEvent(new CustomEvent("tenence:register-error",{bubbles:!0,composed:!0,detail:{message:y}}))}finally{this.setLoading(!1)}}}}render(){const t=this.getAttribute("heading")||"Create Account",n=this.hasAttribute("show-login-link"),r=this.getProviders(),i=this.shadow.querySelector(".form-heading");i.textContent=t;const o=this.shadow.querySelector(".submit-btn");o.textContent="Create Account";const s=this.shadow.querySelector(".login-link");n?s.classList.add("visible"):s.classList.remove("visible");const l=r.filter(j=>["google","facebook","apple","microsoft"].includes(j)),a=r.includes("email"),u=r.includes("magic_link"),f=this.shadow.querySelector(".social-buttons");f.innerHTML="",l.length>0?(f.classList.add("visible"),l.forEach(j=>{const d=document.createElement("button");d.className="social-btn",d.type="button",d.innerHTML=`${hp[j]||""} <span>${gp[j]||`Sign up with ${j}`}</span>`,d.addEventListener("click",()=>this.handleSocialLogin(j)),f.appendChild(d)})):f.classList.remove("visible");const m=this.shadow.querySelector(".social-divider");l.length>0&&(a||u)?m.classList.add("visible"):m.classList.remove("visible");const g=this.shadow.querySelector(".email-section"),v=this.shadow.querySelector(".password-group"),y=this.shadow.querySelector(".confirm-group");a?(g.classList.remove("hidden"),v.classList.remove("hidden"),y.classList.remove("hidden"),o.classList.remove("hidden")):u?(g.classList.remove("hidden"),v.classList.add("hidden"),y.classList.add("hidden"),o.classList.add("hidden")):(g.classList.add("hidden"),v.classList.add("hidden"),y.classList.add("hidden"),o.classList.add("hidden"));const w=this.shadow.querySelector(".magic-link-section");u?w.classList.add("visible"):w.classList.remove("visible")}}const _c=document.createElement("template");_c.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  :host([hidden]) {
    display: none;
  }

  .pricing-grid {
    display: grid;
    gap: 24px;
    padding: 8px;
  }

  .pricing-grid[data-columns="auto"] {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }

  .pricing-grid[data-columns="1"] {
    grid-template-columns: 1fr;
  }

  .pricing-grid[data-columns="2"] {
    grid-template-columns: repeat(2, 1fr);
  }

  .pricing-grid[data-columns="3"] {
    grid-template-columns: repeat(3, 1fr);
  }

  .plan-card {
    position: relative;
    background: var(--tenence-bg, #ffffff);
    border: 1px solid #e2e8f0;
    border-radius: var(--tenence-radius, 12px);
    padding: 32px 24px;
    display: flex;
    flex-direction: column;
    transition: box-shadow 0.2s ease;
  }

  .plan-card:hover {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  }

  .plan-card.featured {
    border: 2px solid var(--tenence-primary, #6366f1);
  }

  .badge {
    display: inline-block;
    align-self: flex-start;
    background: var(--tenence-primary, #6366f1);
    color: #ffffff;
    font-size: 0.75em;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 9999px;
    margin-bottom: 16px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .plan-name {
    font-size: 1.25em;
    font-weight: 700;
    margin: 0 0 8px;
  }

  .plan-price {
    display: flex;
    align-items: baseline;
    gap: 4px;
    margin: 0 0 4px;
  }

  .price-amount {
    font-size: 2.25em;
    font-weight: 800;
    line-height: 1;
  }

  .price-interval {
    font-size: 0.9em;
    color: var(--tenence-muted, #64748b);
  }

  .plan-description {
    color: var(--tenence-muted, #64748b);
    line-height: 1.5;
    margin: 12px 0 20px;
    flex-grow: 0;
  }

  .plan-trial {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 0.85em;
    font-weight: 500;
    color: var(--tenence-accent, #10b981);
    margin-bottom: 16px;
  }

  .plan-max-users {
    font-size: 0.85em;
    color: var(--tenence-muted, #64748b);
    margin-bottom: 16px;
  }

  .highlights {
    list-style: none;
    padding: 0;
    margin: 0 0 24px;
    flex-grow: 1;
  }

  .highlights li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 6px 0;
    line-height: 1.4;
  }

  .highlights li svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: var(--tenence-accent, #10b981);
    margin-top: 1px;
  }

  .cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 12px 24px;
    border: none;
    border-radius: var(--tenence-radius, 8px);
    background: var(--tenence-primary, #6366f1);
    color: #ffffff;
    font-size: 1em;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.15s;
    font-family: inherit;
  }

  .cta-btn:hover {
    opacity: 0.9;
  }

  .loading {
    text-align: center;
    padding: 48px 16px;
    color: var(--tenence-muted, #64748b);
  }

  .loading-spinner {
    display: inline-block;
    width: 32px;
    height: 32px;
    border: 3px solid #e2e8f0;
    border-top-color: var(--tenence-primary, #6366f1);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin-bottom: 12px;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .error {
    text-align: center;
    padding: 48px 16px;
    color: #ef4444;
  }
</style>

<div class="pricing-container" part="container">
  <div class="loading" part="loading">
    <div class="loading-spinner"></div>
    <div>Loading plans...</div>
  </div>
</div>
`;const vp='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';class yp extends HTMLElement{static get observedAttributes(){return["base-url","project-id","purchase-url","columns"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(_c.content.cloneNode(!0))}connectedCallback(){this.fetchPlans()}attributeChangedCallback(){this.fetchPlans()}async fetchPlans(){const t=this.getAttribute("base-url"),n=this.getAttribute("project-id");if(!t||!n)return;const r=this.shadow.querySelector(".pricing-container");r.innerHTML=`
      <div class="loading" part="loading">
        <div class="loading-spinner"></div>
        <div>Loading plans...</div>
      </div>
    `;try{const i=await fetch(`${t}/api/purchase/${n}/plans`);if(!i.ok)throw new Error(`Failed to fetch plans: ${i.status}`);const o=await i.json();this.renderPlans(o)}catch{r.innerHTML='<div class="error" part="error">Failed to load pricing plans.</div>'}}renderPlans(t){const n=this.shadow.querySelector(".pricing-container"),r=this.getAttribute("columns")||"auto",i=document.createElement("div");i.className="pricing-grid",i.setAttribute("data-columns",r),i.setAttribute("part","grid");for(const o of t){const s=document.createElement("div");s.className=`plan-card${o.badge?" featured":""}`,s.setAttribute("part","card"),s.setAttribute("data-testid",`card-plan-${o.id}`);let l="";o.badge&&(l+=`<span class="badge" part="badge">${this.esc(o.badge)}</span>`),l+=`<div class="plan-name" part="plan-name">${this.esc(o.name)}</div>`;const a=this.formatPrice(o.priceInCents),u=o.billingInterval?`/${o.billingInterval}`:"";if(l+=`<div class="plan-price" part="price"><span class="price-amount">${a}</span><span class="price-interval">${this.esc(u)}</span></div>`,o.trialDays&&o.trialDays>0&&(l+=`<div class="plan-trial" part="trial">${o.trialDays}-day free trial</div>`),o.description&&(l+=`<div class="plan-description" part="description">${this.esc(o.description)}</div>`),o.screenshotUrl&&(l+=`<div class="plan-screenshot" part="screenshot"><img src="${this.esc(o.screenshotUrl)}" alt="${this.esc(o.name)} screenshot" style="width:100%;border-radius:var(--tenence-radius,8px);margin-bottom:16px" /></div>`),o.maxUsers&&(l+=`<div class="plan-max-users" part="max-users">Up to ${o.maxUsers} user${o.maxUsers>1?"s":""}</div>`),o.highlights&&o.highlights.length>0){l+='<ul class="highlights" part="highlights">';for(const f of o.highlights)l+=`<li>${vp}<span>${this.esc(f)}</span></li>`;l+="</ul>"}else l+='<div class="highlights" style="flex-grow:1"></div>';l+=`<button class="cta-btn" part="cta-button" data-plan-id="${this.esc(o.id)}" data-plan-name="${this.esc(o.name)}" data-testid="button-select-plan-${o.id}">Get Started</button>`,s.innerHTML=l,i.appendChild(s)}n.innerHTML="",n.appendChild(i),i.querySelectorAll(".cta-btn").forEach(o=>{o.addEventListener("click",s=>{const l=s.currentTarget,a=l.getAttribute("data-plan-id"),u=l.getAttribute("data-plan-name");this.handlePlanSelect(a,u)})})}handlePlanSelect(t,n){this.dispatchEvent(new CustomEvent("tenence:plan-selected",{bubbles:!0,composed:!0,detail:{planId:t,planName:n}}));const r=this.getPurchaseUrl();r&&(window.location.href=r)}getPurchaseUrl(){const t=this.getAttribute("purchase-url");if(t)return t;const n=this.getAttribute("base-url"),r=this.getAttribute("project-id");return n&&r?`${n}/purchase/${r}`:""}formatPrice(t){return t===0?"Free":`$${(t/100).toFixed(2).replace(/\.00$/,"")}`}esc(t){const n=document.createElement("div");return n.textContent=t,n.innerHTML}}function ea(e){try{const t=e.split(".");if(t.length!==3)return null;const n=t[1].replace(/-/g,"+").replace(/_/g,"/"),r=n+"=".repeat((4-n.length%4)%4),i=atob(r);return JSON.parse(i)}catch{return null}}function ta(e){const t=new Uint8Array(e);return crypto.getRandomValues(t),Array.from(t,n=>n.toString(16).padStart(2,"0")).join("")}async function wp(e){const n=new TextEncoder().encode(e),r=await crypto.subtle.digest("SHA-256",n);return btoa(String.fromCharCode(...new Uint8Array(r))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const xp="tenence_session",Xi="tenence_sso_pkce";class kp{constructor(t={}){this._accessToken=null,this._refreshToken=null,this._pendingToken=null,this._orgs=[],this._context={},this._state="unauthenticated",this._listeners=new Map,this._storageKey=t.storageKey||xp,this._gatewayUrl=t.gatewayUrl||"",this._projectSlug=t.projectSlug||"",this._ssoConfig=t.sso||{},this.restore()}get state(){return this._state}get context(){return this._context}get accessToken(){return this._accessToken}get refreshToken(){return this._refreshToken}get pendingToken(){return this._pendingToken}get orgs(){return this._orgs}get isAuthenticated(){return this._state==="authenticated"}get isPendingOrgSelection(){return this._state==="pending_org_selection"}setGatewayUrl(t){this._gatewayUrl=t}setProjectSlug(t){this._projectSlug=t}setSSOConfig(t){this._ssoConfig=t}on(t,n){this._listeners.has(t)||this._listeners.set(t,new Set),this._listeners.get(t).add(n)}off(t,n){var r;(r=this._listeners.get(t))==null||r.delete(n)}onSSOError(t){this.on("sso-error",t)}emit(t,n){var r;(r=this._listeners.get(t))==null||r.forEach(i=>{try{i(n)}catch{}})}async initSSO(t){if(!this._gatewayUrl||!this._projectSlug){const u=new Error("gatewayUrl and projectSlug are required for SSO");throw this.emit("sso-error",{error:u,code:"missing_config"}),u}const n=ta(64),r=await wp(n),i=ta(32);let o=window.location.href;try{const u=new URL(o);u.searchParams.delete("code"),u.searchParams.delete("state"),u.searchParams.delete("error"),u.searchParams.delete("error_description"),o=u.toString()}catch{}const s=(t==null?void 0:t.redirectUri)||this._ssoConfig.redirectUri||o;typeof sessionStorage<"u"&&sessionStorage.setItem(Xi,JSON.stringify({code_verifier:n,state:i,redirect_uri:s}));const l=new URLSearchParams({response_type:"code",code_challenge:r,code_challenge_method:"S256",state:i,redirect_uri:s});t!=null&&t.orgId&&l.set("org_id",t.orgId);const a=`${this._gatewayUrl}/api/gateway/${this._projectSlug}/sso/authorize?${l.toString()}`;window.location.href=a}async handleSSOCallback(){if(typeof window>"u")return;const t=new URLSearchParams(window.location.search),n=t.get("code"),r=t.get("state"),i=t.get("error");if(i){const s=t.get("error_description")||i,l=new Error(s);this.emit("sso-error",{error:l,code:i}),this.cleanupSSOStorage();return}if(!n||!r){this.cleanupSSOStorage();return}let o=null;if(typeof sessionStorage<"u"){const s=sessionStorage.getItem(Xi);if(s)try{o=JSON.parse(s)}catch{}}if(!o){const s=new Error("SSO session data not found. The authorization flow may have expired.");this.emit("sso-error",{error:s,code:"missing_session"});return}if(r!==o.state){const s=new Error("SSO state mismatch. Possible CSRF attack.");this.emit("sso-error",{error:s,code:"state_mismatch"}),this.cleanupSSOStorage();return}if(!this._gatewayUrl||!this._projectSlug){const s=new Error("gatewayUrl and projectSlug are required for SSO token exchange");this.emit("sso-error",{error:s,code:"missing_config"}),this.cleanupSSOStorage();return}try{const s=await fetch(`${this._gatewayUrl}/api/gateway/${this._projectSlug}/sso/token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:n,redirect_uri:o.redirect_uri,code_verifier:o.code_verifier})}),l=await s.json();if(!s.ok){const a=new Error(l.message||"SSO token exchange failed");this.emit("sso-error",{error:a,code:"token_exchange_failed"}),this.cleanupSSOStorage();return}l.pending_token&&l.orgs?this.setPendingOrg(l.pending_token,l.orgs):l.access_token&&this.setToken(l.access_token,l.refresh_token),this.cleanupSSOStorage(),this.cleanupUrlParams()}catch(s){const l=s instanceof Error?s:new Error(String(s));this.emit("sso-error",{error:l,code:"network_error"}),this.cleanupSSOStorage()}}cleanupSSOStorage(){typeof sessionStorage<"u"&&sessionStorage.removeItem(Xi)}cleanupUrlParams(){if(typeof window>"u")return;const t=new URL(window.location.href);t.searchParams.delete("code"),t.searchParams.delete("state"),t.searchParams.delete("error"),t.searchParams.delete("error_description"),window.history.replaceState({},"",t.toString())}setToken(t,n){this._accessToken=t,this._refreshToken=n||this._refreshToken,this._context=this.extractContext(t),this._state="authenticated",this.persist(),this.emit("state-change",{state:this._state}),this.emit("context-change",{context:this._context})}setPendingOrg(t,n){this._pendingToken=t,this._orgs=n,this._accessToken=null,this._refreshToken=null,this._context={},this._state="pending_org_selection",this.persist(),this.emit("state-change",{state:this._state}),this.emit("org-selection-required",{orgs:this._orgs})}async selectOrg(t){if(!this._pendingToken)throw new Error("No pending token available for org selection");if(!this._gatewayUrl||!this._projectSlug)throw new Error("gatewayUrl and projectSlug are required for org selection");const n=await fetch(`${this._gatewayUrl}/api/gateway/${this._projectSlug}/auth/select-org`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pending_token:this._pendingToken,orgId:t})}),r=await n.json();if(!n.ok){const i=new Error(r.message||"Failed to select organization");throw this.emit("error",{error:i}),i}r.pending_token&&(this._pendingToken=r.pending_token),this.setToken(r.access_token,r.refresh_token)}handleLoginResponse(t){t.pending_token&&t.orgs?this.setPendingOrg(t.pending_token,t.orgs):t.access_token&&this.setToken(t.access_token,t.refresh_token)}logout(){this._accessToken=null,this._refreshToken=null,this._pendingToken=null,this._orgs=[],this._context={},this._state="unauthenticated",this.clearStorage(),this.cleanupSSOStorage(),this.emit("state-change",{state:this._state}),this.emit("context-change",{context:this._context})}extractContext(t){const n=ea(t);if(!n)return{};const r=s=>typeof s=="string"?s:void 0,i=s=>Array.isArray(s)&&s.every(l=>typeof l=="string")?s:void 0,o=s=>s!=null&&typeof s=="object"&&!Array.isArray(s)?s:void 0;return{orgId:r(n.org_id),sub:r(n.sub),email:r(n.email),name:r(n.name),roles:i(n.roles),permissions:i(n.permissions),entitlements:o(n.entitlements),featureFlags:o(n.feature_flags),plan:r(n.plan)}}persist(){if(!(typeof localStorage>"u"))try{const t={state:this._state};this._accessToken&&(t.accessToken=this._accessToken),this._refreshToken&&(t.refreshToken=this._refreshToken),this._pendingToken&&(t.pendingToken=this._pendingToken),this._orgs.length>0&&(t.orgs=this._orgs),localStorage.setItem(this._storageKey,JSON.stringify(t))}catch{}}restore(){if(!(typeof localStorage>"u"))try{const t=localStorage.getItem(this._storageKey);if(!t)return;const n=JSON.parse(t),r=typeof n.accessToken=="string"?n.accessToken:null,i=typeof n.refreshToken=="string"?n.refreshToken:null,o=typeof n.pendingToken=="string"?n.pendingToken:null,s=Array.isArray(n.orgs)?n.orgs:[];if(n.state==="authenticated"&&r){const l=ea(r),a=typeof(l==null?void 0:l.exp)=="number"?l.exp:0;if(a>0&&a*1e3<Date.now()){this.clearStorage();return}this._accessToken=r,this._refreshToken=i,this._pendingToken=o,this._orgs=s,this._context=this.extractContext(r),this._state="authenticated"}else n.state==="pending_org_selection"&&o&&(this._pendingToken=o,this._orgs=s,this._state="pending_org_selection")}catch{this.clearStorage()}}clearStorage(){if(!(typeof localStorage>"u"))try{localStorage.removeItem(this._storageKey)}catch{}}}const Go="https://console.tenence.io",Zi=new Map;function Sp(e,t,n){const r=`${e}::${Go}::`,i=Zi.get(r);if(i)return i;const o=(async()=>{const s=(t||Go).replace(/\/+$/,"");let l=`${s}/api/sdk/resolve`;const a=await fetch(l,{headers:{Authorization:`Bearer ${e}`}});if(!a.ok){Zi.delete(r);const f=await a.json().catch(()=>({message:a.statusText}));throw new Error(`Tenence SDK: Failed to resolve config from key — ${f.message||a.statusText}`)}const u=await a.json();return u.branchWarning&&console.warn(`[tenence] ${u.branchWarning}`),{databaseUrl:u.databaseUrl||"",projectId:u.projectId,projectSlug:u.projectSlug,projectName:u.projectName,databaseProvider:u.databaseProvider,apiUrl:u.apiUrl||s,gatewayUrl:u.gatewayUrl||s,jwksUrl:u.jwksUrl,branch:u.branch||null}})();return Zi.set(r,o),o}const bc=document.createElement("template");bc.innerHTML=`
<style>
  :host {
    display: contents;
  }
</style>
<slot></slot>
`;class Ep extends HTMLElement{constructor(){super(),this._ssoHandled=!1,this._stateChangeHandler=t=>{this.dispatchEvent(new CustomEvent("tenence:state-change",{bubbles:!0,composed:!0,detail:t}))},this._orgSelectionRequiredHandler=t=>{this.dispatchEvent(new CustomEvent("tenence:org-selection-required",{bubbles:!0,composed:!0,detail:t}))},this._contextChangeHandler=t=>{this.dispatchEvent(new CustomEvent("tenence:context-change",{bubbles:!0,composed:!0,detail:t}))},this._errorHandler=t=>{this.dispatchEvent(new CustomEvent("tenence:session-error",{bubbles:!0,composed:!0,detail:t}))},this._ssoErrorHandler=t=>{this.dispatchEvent(new CustomEvent("tenence:sso-error",{bubbles:!0,composed:!0,detail:t}))},this._loginSuccessListener=t=>{const n=t.detail;n&&this._session.handleLoginResponse(n)},this._switchTenantListener=t=>{const n=t.detail,r=n==null?void 0:n.tenantId;!r||!this._session.pendingToken||this._session.selectOrg(r).catch(i=>{this.dispatchEvent(new CustomEvent("tenence:session-error",{bubbles:!0,composed:!0,detail:{error:i instanceof Error?i:new Error(String(i))}}))})},this._apiKeyResolved=!1,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(bc.content.cloneNode(!0)),this._session=new kp}static get observedAttributes(){return["gateway-url","project-slug","org-id","sso","sso-redirect-uri","api-key"]}connectedCallback(){this.syncSessionConfig(),this._session.on("state-change",this._stateChangeHandler),this._session.on("context-change",this._contextChangeHandler),this._session.on("error",this._errorHandler),this._session.on("sso-error",this._ssoErrorHandler),this._session.on("org-selection-required",this._orgSelectionRequiredHandler),this.addEventListener("tenence:login-success",this._loginSuccessListener),this.addEventListener("tenence:register-success",this._loginSuccessListener),this.addEventListener("tenence:switch-tenant",this._switchTenantListener),this._session.isAuthenticated?this.dispatchEvent(new CustomEvent("tenence:context-change",{bubbles:!0,composed:!0,detail:{context:this._session.context}})):this._session.isPendingOrgSelection&&this.dispatchEvent(new CustomEvent("tenence:org-selection-required",{bubbles:!0,composed:!0,detail:{orgs:this._session.orgs}})),this.handleSSOIfNeeded()}disconnectedCallback(){this._session.off("state-change",this._stateChangeHandler),this._session.off("context-change",this._contextChangeHandler),this._session.off("error",this._errorHandler),this._session.off("sso-error",this._ssoErrorHandler),this._session.off("org-selection-required",this._orgSelectionRequiredHandler),this.removeEventListener("tenence:login-success",this._loginSuccessListener),this.removeEventListener("tenence:register-success",this._loginSuccessListener),this.removeEventListener("tenence:switch-tenant",this._switchTenantListener)}attributeChangedCallback(){this.syncSessionConfig()}syncSessionConfig(){const t=this.getAttribute("gateway-url")||"",n=this.getAttribute("project-slug")||"";this._session.setGatewayUrl(t),this._session.setProjectSlug(n);const r=this.getAttribute("sso-redirect-uri")||void 0;r&&this._session.setSSOConfig({redirectUri:r});const i=this.getAttribute("api-key");i&&(!t||!n)&&!this._apiKeyResolved&&(this._apiKeyResolved=!0,Sp(i).then(o=>{!this.getAttribute("gateway-url")&&o.gatewayUrl&&(this._session.setGatewayUrl(o.gatewayUrl),this.setAttribute("gateway-url",o.gatewayUrl)),!this.getAttribute("project-slug")&&o.projectSlug&&(this._session.setProjectSlug(o.projectSlug),this.setAttribute("project-slug",o.projectSlug))}).catch(o=>{this.dispatchEvent(new CustomEvent("tenence:session-error",{bubbles:!0,composed:!0,detail:{error:o instanceof Error?o:new Error(String(o))}}))}))}async handleSSOIfNeeded(){if(!(this._ssoHandled||(this._ssoHandled=!0,!this.hasAttribute("sso"))))try{const n=new URLSearchParams(window.location.search);if(n.has("code")&&n.has("state")||n.has("error")){await this._session.handleSSOCallback();return}if(!this._session.isAuthenticated&&!this._session.isPendingOrgSelection){const r=this.getAttribute("sso-redirect-uri")||void 0;await this._session.initSSO({redirectUri:r})}}catch(n){this.dispatchEvent(new CustomEvent("tenence:sso-error",{bubbles:!0,composed:!0,detail:{error:n instanceof Error?n:new Error(String(n)),code:"init_failed"}}))}}get session(){return this._session}get context(){return this._session.context}getGatewayUrl(){return this.getAttribute("gateway-url")||""}getProjectSlug(){return this.getAttribute("project-slug")||""}getOrgId(){return this._session.context.orgId||this.getAttribute("org-id")||void 0}getFeatureFlags(){return this._session.context.featureFlags||{}}getEntitlements(){return this._session.context.entitlements||{}}getPlan(){return this._session.context.plan}getRoles(){return this._session.context.roles||[]}getPermissions(){return this._session.context.permissions||[]}getUserName(){return this._session.context.name}getUserEmail(){return this._session.context.email}getUserId(){return this._session.context.sub}getOrgs(){return this._session.orgs}logout(){this._session.logout()}}const Cc=document.createElement("template");Cc.innerHTML=`
<style>
  :host {
    display: inline-block;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-primary, #6366f1);
    text-decoration: none;
    padding: 6px 12px;
    border-radius: var(--tenence-radius, 8px);
    border: 1px solid var(--tenence-border, #e2e8f0);
    background: var(--tenence-bg, #ffffff);
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
  }

  a:hover {
    background: var(--tenence-hover-bg, #f8fafc);
    border-color: var(--tenence-primary, #6366f1);
  }

  .icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
</style>
<a part="link" target="_blank" rel="noopener noreferrer">
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
  <span class="label"></span>
</a>
`;function _p(e){return`${(e||Go).replace(/\/+$/,"")}/profile`}class bp extends HTMLElement{static get observedAttributes(){return["label","base-url"]}constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(Cc.content.cloneNode(!0))}connectedCallback(){this.render()}attributeChangedCallback(){this.render()}render(){const t=this.getAttribute("label")||"My Profile",n=this.getAttribute("base-url")||void 0,r=_p(n),i=this.shadow.querySelector("a"),o=this.shadow.querySelector(".label");i.href=r,o.textContent=t}}const Lc=document.createElement("template");Lc.innerHTML=`
<style>
  :host {
    display: block;
    font-family: var(--tenence-font, system-ui, -apple-system, sans-serif);
    font-size: var(--tenence-font-size, 14px);
    color: var(--tenence-text, #1a1a2e);
  }

  .callback-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 32px;
    text-align: center;
  }

  .loading-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .spinner {
    width: 32px;
    height: 32px;
    border: 3px solid var(--tenence-border, #e2e8f0);
    border-top-color: var(--tenence-primary, #6366f1);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .loading-text {
    color: var(--tenence-muted, #64748b);
    font-size: 0.95em;
  }

  .error-state {
    display: none;
  }

  .error-state.visible {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .error-icon {
    width: 48px;
    height: 48px;
    color: var(--tenence-error, #dc2626);
  }

  .error-message {
    padding: 12px 16px;
    background: var(--tenence-error-bg, #fef2f2);
    color: var(--tenence-error, #dc2626);
    border-radius: var(--tenence-radius, 6px);
    font-size: 0.9em;
    width: 100%;
    box-sizing: border-box;
  }

  .retry-btn {
    padding: 8px 20px;
    border: 1px solid var(--tenence-border, #e2e8f0);
    border-radius: var(--tenence-radius, 6px);
    background: var(--tenence-bg, #ffffff);
    color: var(--tenence-text, #1a1a2e);
    font-size: inherit;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }

  .retry-btn:hover {
    background: var(--tenence-hover-bg, #f8fafc);
  }

  .hidden {
    display: none !important;
  }
</style>
<div class="callback-container" part="container">
  <div class="loading-state" part="loading">
    <div class="spinner" part="spinner"></div>
    <div class="loading-text" part="loading-text">Completing sign in...</div>
  </div>
  <div class="error-state" part="error">
    <svg class="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>
    <div class="error-message" part="error-message"></div>
    <button class="retry-btn" part="retry-button">Go back</button>
  </div>
</div>
`;class Cp extends HTMLElement{constructor(){super(),this._processed=!1,this.shadow=this.attachShadow({mode:"open"}),this.shadow.appendChild(Lc.content.cloneNode(!0))}static get observedAttributes(){return["gateway-url","project-slug","backend-callback-url","provider"]}connectedCallback(){var t;(t=this.shadow.querySelector(".retry-btn"))==null||t.addEventListener("click",()=>{typeof window<"u"&&window.history.length>1&&window.history.back()}),this._processed||(this._processed=!0,this.processCallback())}getGatewayUrl(){const t=this.getAttribute("gateway-url");if(t)return t;const n=Z(this);return(n==null?void 0:n.getGatewayUrl())||""}getProjectSlug(){const t=this.getAttribute("project-slug");if(t)return t;const n=Z(this);return(n==null?void 0:n.getProjectSlug())||""}showError(t){const n=this.shadow.querySelector(".loading-state"),r=this.shadow.querySelector(".error-state"),i=this.shadow.querySelector(".error-message");n&&n.classList.add("hidden"),i&&(i.textContent=t),r&&r.classList.add("visible"),this.dispatchEvent(new CustomEvent("tenence:auth-error",{bubbles:!0,composed:!0,detail:{error:new Error(t)}}))}async processCallback(){if(typeof window>"u")return;const t=new URLSearchParams(window.location.search),n=new URLSearchParams(window.location.hash.replace(/^#/,"?")),r=t.get("error")||n.get("error");if(r){const a=t.get("error_description")||n.get("error_description")||r;this.showError(a);return}const i=t.get("access_token")||n.get("access_token"),o=t.get("refresh_token")||n.get("refresh_token");if(i&&o){const a=t.get("token_type")||n.get("token_type")||"Bearer",u=parseInt(t.get("expires_in")||n.get("expires_in")||"900",10);this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:{access_token:i,refresh_token:o,token_type:a,expires_in:u}}));return}const s=t.get("pending_token")||n.get("pending_token");if(s){const a=t.get("orgs")||n.get("orgs");let u=[];if(a)try{u=JSON.parse(a)}catch{}this.handlePendingOrgSelection(s,u);return}const l=t.get("code");if(l){await this.handleCodeExchange(l);return}this.showError("No authentication tokens or authorization code found in the URL.")}handlePendingOrgSelection(t,n){const r=this.getGatewayUrl(),i=this.getProjectSlug();if(r){const o=new URL("/gateway/select-org",r);o.searchParams.set("pending_token",t),o.searchParams.set("orgs",JSON.stringify(n)),i&&o.searchParams.set("project_slug",i),window.location.href=o.toString();return}this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:{pending_token:t,orgs:n}}))}resolveProvider(){const t=this.getAttribute("provider");if(t)return t;const r=new URLSearchParams(window.location.search).get("provider");return r||"google"}async handleCodeExchange(t){const r=new URLSearchParams(window.location.search).get("state")||void 0,i=this.resolveProvider(),o=this.getAttribute("backend-callback-url");if(o)try{const a={code:t,provider:i};r&&(a.state=r);const u=await fetch(o,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)}),f=await u.json();if(!u.ok){this.showError(f.message||"Code exchange failed");return}if(f.pending_token&&f.orgs){this.handlePendingOrgSelection(f.pending_token,f.orgs);return}this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:f}));return}catch(a){this.showError(a instanceof Error?a.message:"Network error during code exchange");return}const s=this.getGatewayUrl(),l=this.getProjectSlug();if(!s||!l){this.showError("Cannot exchange authorization code: missing gateway-url or project-slug.");return}if(!r){this.showError("Missing state parameter for authorization code exchange.");return}try{const a={code:t,state:r},u=await fetch(`${s}/api/gateway/${l}/auth/${i}/callback`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),redirect:"manual"});if(u.status>=300&&u.status<400){const m=u.headers.get("location");if(m){try{const g=new URL(m,window.location.origin),v=g.searchParams.get("pending_token");if(v){const j=g.searchParams.get("orgs");let d=[];if(j)try{d=JSON.parse(j)}catch{}this.handlePendingOrgSelection(v,d);return}const y=g.searchParams.get("access_token"),w=g.searchParams.get("refresh_token");if(y&&w){this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:{access_token:y,refresh_token:w,token_type:g.searchParams.get("token_type")||"Bearer",expires_in:parseInt(g.searchParams.get("expires_in")||"900",10)}}));return}}catch{}window.location.href=m;return}}const f=await u.json();if(!u.ok){this.showError(f.message||"Code exchange failed");return}if(f.pending_token&&f.orgs){this.handlePendingOrgSelection(f.pending_token,f.orgs);return}this.dispatchEvent(new CustomEvent("tenence:login-success",{bubbles:!0,composed:!0,detail:f}))}catch(a){this.showError(a instanceof Error?a.message:"Network error during code exchange")}}}function Lp(){typeof customElements>"u"||(customElements.get("tenence-provider")||customElements.define("tenence-provider",Ep),customElements.get("tenence-user-badge")||customElements.define("tenence-user-badge",np),customElements.get("tenence-impersonation-bar")||customElements.define("tenence-impersonation-bar",rp),customElements.get("tenence-tenant-switcher")||customElements.define("tenence-tenant-switcher",ip),customElements.get("tenence-role-indicator")||customElements.define("tenence-role-indicator",op),customElements.get("tenence-paywall")||customElements.define("tenence-paywall",sp),customElements.get("tenence-feature-gate")||customElements.define("tenence-feature-gate",lp),customElements.get("tenence-theme-provider")||customElements.define("tenence-theme-provider",cp),customElements.get("tenence-login-form")||customElements.define("tenence-login-form",pp),customElements.get("tenence-register-form")||customElements.define("tenence-register-form",mp),customElements.get("tenence-pricing-table")||customElements.define("tenence-pricing-table",yp),customElements.get("tenence-profile-link")||customElements.define("tenence-profile-link",bp),customElements.get("tenence-auth-callback")||customElements.define("tenence-auth-callback",Cp))}Lp();const jp=[{email:"alice@riverside.org",name:"Alice Chen",org:"Riverside HOA",position:"President",plan:"Pro"},{email:"bob@riverside.org",name:"Bob Martinez",org:"Riverside HOA",position:"Secretary",plan:"Pro"},{email:"carol@riverside.org",name:"Carol Davis",org:"Riverside HOA",position:"Member",plan:"Pro"},{email:"dave@techfounders.io",name:"Dave Wilson",org:"Tech Founders Board",position:"Chair",plan:"Starter"},{email:"eva@techfounders.io",name:"Eva Park",org:"Tech Founders Board",position:"Secretary",plan:"Starter"},{email:"frank@techfounders.io",name:"Frank Lee",org:"Tech Founders Board",position:"Member",plan:"Starter"}];function Pp(){const[e,t]=I.useState("login"),n=I.useRef(null),r=I.useRef(null);I.useEffect(()=>{const o=n.current;if(!o)return;const s=()=>t("register");return o.addEventListener("tenence:show-register",s),()=>o.removeEventListener("tenence:show-register",s)},[e]),I.useEffect(()=>{const o=r.current;if(!o)return;const s=()=>t("login");return o.addEventListener("tenence:show-login",s),()=>o.removeEventListener("tenence:show-login",s)},[e]);const i=o=>{t("login"),setTimeout(()=>{const s=n.current;if(s){const l=s.shadowRoot;if(l){const a=l.querySelector('input[type="email"]'),u=l.querySelector('input[type="password"]');a&&(a.value=o.email,a.dispatchEvent(new Event("input",{bubbles:!0}))),u&&(u.value="demo123",u.dispatchEvent(new Event("input",{bubbles:!0})))}}},50)};return p.jsxs("div",{style:{display:"flex",minHeight:"100vh"},children:[p.jsx("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:40},children:p.jsxs("div",{style:{width:"100%",maxWidth:440},children:[p.jsxs("div",{style:{marginBottom:32},children:[p.jsx("h1",{style:{fontSize:28,fontWeight:700,marginBottom:4},"data-testid":"text-app-title",children:"InQuorum"}),p.jsx("p",{style:{color:"var(--text-secondary)",fontSize:15},children:"Board Vote Tracker — powered by Tenence"})]}),e==="login"?p.jsx("tenence-login-form",{ref:n,heading:"Sign In","show-register-link":"true","data-testid":"form-login"}):p.jsx("tenence-register-form",{ref:r,heading:"Create Account","show-login-link":"true","data-testid":"form-register"})]})}),p.jsxs("div",{style:{width:360,background:"var(--bg)",borderLeft:"1px solid var(--border)",padding:32,overflowY:"auto"},children:[p.jsx("h3",{style:{fontSize:14,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",color:"var(--text-secondary)",marginBottom:16},children:"Demo Accounts"}),p.jsxs("p",{style:{fontSize:13,color:"var(--text-secondary)",marginBottom:20},children:["All passwords: ",p.jsx("code",{style:{background:"var(--bg-secondary)",padding:"2px 6px",borderRadius:4,fontSize:12},children:"demo123"})]}),jp.map(o=>p.jsxs("button",{onClick:()=>i(o),style:{display:"block",width:"100%",textAlign:"left",padding:"12px 14px",marginBottom:8,background:"var(--bg-secondary)",border:"1px solid var(--border)",borderRadius:"var(--radius)",cursor:"pointer",transition:"all 0.15s"},"data-testid":`button-demo-${o.email.split("@")[0]}`,children:[p.jsx("div",{style:{fontWeight:500,fontSize:14},children:o.name}),p.jsxs("div",{style:{fontSize:12,color:"var(--text-secondary)",marginTop:2,display:"flex",alignItems:"center",gap:6},children:[o.org," · ",o.position,p.jsx("span",{style:{padding:"1px 6px",borderRadius:9999,fontSize:10,fontWeight:600,background:o.plan==="Pro"?"#f0fdf4":"#fefce8",color:o.plan==="Pro"?"#16a34a":"#ca8a04"},children:o.plan})]}),p.jsx("div",{style:{fontSize:12,color:"var(--text-secondary)"},children:o.email})]},o.email))]})]})}const Tp="https://api.tenence.io",zp="";function Np(){const e=document.querySelector("tenence-provider");return(e==null?void 0:e.session)??void 0}function Rp(){const e=Np();return e?e.accessToken??null:localStorage.getItem("tenence_access_token")}async function si(e,t={}){const n=Rp();if(!n)throw new Error("Not authenticated");const r=await fetch(`${Tp}/api/query/${zp}`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({queryName:e,variables:t})});if(!r.ok){const i=await r.json().catch(()=>({error:r.statusText}));throw new Error(i.error||i.message||`Query failed: ${r.status}`)}return r.json()}async function Xn(e,t={}){return(await si(e,t)).rows}async function eo(e,t={}){return(await Xn(e,t))[0]??null}function Ap({motions:e,loading:t,auth:n,onRefresh:r}){return t?p.jsx("p",{style:{color:"var(--text-secondary)",textAlign:"center",padding:40},children:"Loading motions..."}):e.length===0?p.jsxs("div",{className:"card",style:{textAlign:"center",padding:48},children:[p.jsx("p",{style:{fontSize:16,fontWeight:500,marginBottom:4},children:"No motions yet"}),p.jsx("p",{style:{color:"var(--text-secondary)",fontSize:14},children:"Create a motion to start a board vote"})]}):p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:e.map(i=>p.jsx(Ip,{motion:i,auth:n,onRefresh:r},i.id))})}function Ip({motion:e,auth:t,onRefresh:n}){var y,w,j;const r=parseInt(e.yes_count)||0,i=parseInt(e.no_count)||0,o=parseInt(e.abstain_count)||0,s=parseInt(e.total_votes)||0,l=e.status==="open",a=e.created_by===t.user.id,u=JSON.stringify(t.flags),f=((y=t.permissions)==null?void 0:y.includes("can_vote"))||((w=t.roles)==null?void 0:w.includes("Member"))||((j=t.roles)==null?void 0:j.length)>0,m=async d=>{try{const c=await eo("get-member-for-vote",{org_id:t.orgId,user_id:t.user.id});if(!c||!c.can_vote){alert("You are not eligible to vote");return}await si("cast-vote",{motion_id:e.id,org_id:t.orgId,member_id:c.id,user_id:t.user.id,vote:d}),n()}catch(c){alert(c.message)}},g=async()=>{if(confirm("Close this motion and tally the votes?"))try{const d=await eo("get-motion",{motion_id:e.id});if(!d||d.status==="closed"){alert("Motion is already closed");return}const c=await Xn("close-motion-tally",{motion_id:e.id}),h={yes:0,no:0,abstain:0};c.forEach(S=>{h[S.vote]=S.count});const x=h.yes>h.no?"passed":"failed";await si("close-motion",{motion_id:e.id,result:x}),n()}catch(d){alert(d.message)}},v=async()=>{var d;try{const c=await Xn("export-results",{motion_id:e.id}),h=await eo("get-quorum-count",{org_id:t.orgId}),x=(h==null?void 0:h.count)||0,S=Math.ceil(x*2/3),b=[`Motion: ${e.title}`,`Result: ${((d=e.result)==null?void 0:d.toUpperCase())||"OPEN"}`,`Quorum: ${c.length}/${S} needed (${c.length>=S?"MET":"NOT MET"})`,"","Votes:",...c.map(T=>`  ${T.voter_name} (${T.position}): ${T.vote.toUpperCase()} at ${new Date(T.voted_at).toLocaleString()}`)],C=new Blob([b.join(`
`)],{type:"text/plain"}),L=URL.createObjectURL(C),O=document.createElement("a");O.href=L,O.download=`motion-${e.id.slice(0,8)}-results.txt`,O.click(),URL.revokeObjectURL(L)}catch(c){alert(c.message)}};return p.jsxs("div",{className:"card","data-testid":`card-motion-${e.id}`,children:[p.jsx("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8},children:p.jsxs("div",{style:{flex:1},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4},children:[p.jsx("h3",{style:{fontSize:16,fontWeight:600},"data-testid":`text-motion-title-${e.id}`,children:e.title}),p.jsx("span",{className:`badge ${l?"badge-open":e.result==="passed"?"badge-passed":"badge-failed"}`,children:l?"Open":e.result==="passed"?"Passed":"Failed"})]}),e.description&&p.jsx("p",{style:{fontSize:14,color:"var(--text-secondary)",marginBottom:8},children:e.description}),p.jsxs("p",{style:{fontSize:12,color:"var(--text-secondary)"},children:["Proposed by ",e.creator_name," · ",new Date(e.created_at).toLocaleDateString()]})]})}),p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,paddingTop:12,borderTop:"1px solid var(--border)"},children:[p.jsxs("div",{style:{display:"flex",gap:16,fontSize:14},children:[p.jsx(to,{label:"Yes",count:r,color:"var(--success)"}),p.jsx(to,{label:"No",count:i,color:"var(--danger)"}),p.jsx(to,{label:"Abstain",count:o,color:"var(--text-secondary)"}),p.jsxs("span",{style:{color:"var(--text-secondary)",fontSize:13},children:[s," total"]})]}),p.jsxs("div",{style:{display:"flex",gap:6},children:[l&&f&&p.jsxs(p.Fragment,{children:[p.jsx("button",{className:"btn btn-success btn-sm",onClick:()=>m("yes"),"data-testid":`button-vote-yes-${e.id}`,children:"Yes"}),p.jsx("button",{className:"btn btn-danger btn-sm",onClick:()=>m("no"),"data-testid":`button-vote-no-${e.id}`,children:"No"}),p.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>m("abstain"),"data-testid":`button-vote-abstain-${e.id}`,children:"Abstain"})]}),l&&a&&p.jsx("button",{className:"btn btn-outline btn-sm",onClick:g,style:{marginLeft:8},"data-testid":`button-close-motion-${e.id}`,children:"Close Vote"}),!l&&p.jsx("tenence-feature-gate",{flag:"export_results",flags:u,children:p.jsx("button",{className:"btn btn-outline btn-sm",onClick:v,"data-testid":`button-export-results-${e.id}`,children:"Export Results"})})]})]})]})}function to({label:e,count:t,color:n}){return p.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[p.jsx("span",{style:{fontWeight:600,color:n},children:t}),p.jsx("span",{style:{color:"var(--text-secondary)",fontSize:13},children:e})]})}function Mp({auth:e}){const[t,n]=I.useState([]),[r,i]=I.useState(!0);return I.useEffect(()=>{Xn("list-members",{org_id:e.orgId}).then(n).catch(console.error).finally(()=>i(!1))},[e.orgId]),r?p.jsx("p",{style:{color:"var(--text-secondary)",textAlign:"center",padding:40},children:"Loading members..."}):p.jsx("div",{className:"card",style:{padding:0},children:p.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[p.jsx("thead",{children:p.jsxs("tr",{style:{borderBottom:"2px solid var(--border)"},children:[p.jsx("th",{style:xn,children:"Name"}),p.jsx("th",{style:xn,children:"Position"}),p.jsx("th",{style:xn,children:"Email"}),p.jsx("th",{style:{...xn,textAlign:"center"},children:"Can Vote"}),p.jsx("th",{style:{...xn,textAlign:"center"},children:"Tie Breaker"})]})}),p.jsx("tbody",{children:t.map(o=>p.jsxs("tr",{style:{borderBottom:"1px solid var(--border)"},"data-testid":`row-member-${o.user_id}`,children:[p.jsx("td",{style:kn,children:p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[p.jsx("div",{style:{width:28,height:28,borderRadius:"50%",background:"var(--primary-light)",color:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:600},children:o.name.charAt(0)}),p.jsx("span",{style:{fontWeight:500},children:o.name})]})}),p.jsx("td",{style:kn,children:p.jsx("span",{className:"badge",style:{background:o.position==="President"||o.position==="Chair"?"var(--primary-light)":"var(--bg-secondary)",color:o.position==="President"||o.position==="Chair"?"var(--primary)":"var(--text-secondary)"},children:o.position})}),p.jsx("td",{style:{...kn,color:"var(--text-secondary)",fontSize:13},children:o.email}),p.jsx("td",{style:{...kn,textAlign:"center"},children:o.can_vote?"✓":"—"}),p.jsx("td",{style:{...kn,textAlign:"center"},children:o.is_tie_breaker?"✓":"—"})]},o.id))})]})})}const xn={textAlign:"left",padding:"10px 16px",fontSize:13,fontWeight:600,color:"var(--text-secondary)",textTransform:"uppercase",letterSpacing:"0.04em"},kn={padding:"10px 16px",fontSize:14};function Op({auth:e,onClose:t,onCreated:n,maxOpenMotions:r,openMotionCount:i}){const[o,s]=I.useState(""),[l,a]=I.useState(""),[u,f]=I.useState(!1),[m,g]=I.useState(""),v=r!==void 0&&i>=r,y=async w=>{if(w.preventDefault(),!!o.trim()){f(!0),g("");try{await si("create-motion",{org_id:e.orgId,title:o.trim(),description:l.trim()||null,user_id:e.user.id}),n()}catch(j){g(j.message)}finally{f(!1)}}};return p.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:50},onClick:w=>w.target===w.currentTarget&&t(),children:p.jsxs("div",{className:"card",style:{width:"100%",maxWidth:520,boxShadow:"var(--shadow-lg)"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[p.jsx("h2",{style:{fontSize:18,fontWeight:600},children:"New Motion"}),p.jsx("button",{className:"btn btn-outline btn-sm",onClick:t,style:{padding:"4px 8px"},"data-testid":"button-close-modal",children:"✕"})]}),r!==void 0&&p.jsx("div",{style:{background:v?"var(--danger-light)":"var(--bg-secondary)",border:`1px solid ${v?"var(--danger)":"var(--border)"}`,borderRadius:"var(--radius)",padding:"8px 12px",marginBottom:16,fontSize:13,color:v?"var(--danger)":"var(--text-secondary)"},"data-testid":"text-motion-limit",children:v?`You've reached the limit of ${r} open motions on your plan. Close an existing motion or upgrade.`:`Open motions: ${i} / ${r} (plan limit)`}),p.jsxs("form",{onSubmit:y,children:[p.jsxs("div",{className:"form-group",children:[p.jsx("label",{htmlFor:"motion-title",children:"Motion Title"}),p.jsx("input",{id:"motion-title",value:o,onChange:w=>s(w.target.value),placeholder:"e.g., Approve playground renovation",required:!0,disabled:v,"data-testid":"input-motion-title"})]}),p.jsxs("div",{className:"form-group",children:[p.jsx("label",{htmlFor:"motion-description",children:"Description (optional)"}),p.jsx("textarea",{id:"motion-description",value:l,onChange:w=>a(w.target.value),placeholder:"Provide details about the motion...",disabled:v,"data-testid":"input-motion-description"})]}),m&&p.jsx("p",{style:{color:"var(--danger)",fontSize:14,marginBottom:16},"data-testid":"text-error",children:m}),p.jsxs("div",{style:{display:"flex",gap:8,justifyContent:"flex-end"},children:[p.jsx("button",{type:"button",className:"btn btn-outline",onClick:t,children:"Cancel"}),p.jsx("button",{type:"submit",className:"btn btn-primary",disabled:u||!o.trim()||v,"data-testid":"button-submit-motion",children:u?"Creating...":"Create Motion"})]})]})]})})}function Up({motions:e}){const t=e.filter(f=>f.status==="open"),n=e.filter(f=>f.status==="closed"),r=n.filter(f=>f.result==="passed"),i=n.filter(f=>f.result==="failed"),o=e.reduce((f,m)=>f+(parseInt(m.total_votes)||0),0),s=e.reduce((f,m)=>f+(parseInt(m.yes_count)||0),0),l=e.reduce((f,m)=>f+(parseInt(m.no_count)||0),0),a=e.reduce((f,m)=>f+(parseInt(m.abstain_count)||0),0),u=n.length>0?Math.round(r.length/n.length*100):0;return p.jsxs("div",{"data-testid":"section-analytics",children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:16},children:[p.jsx("h2",{style:{fontSize:18,fontWeight:600},children:"Board Analytics"}),p.jsx("span",{style:{padding:"2px 8px",borderRadius:9999,fontSize:11,fontWeight:600,background:"var(--success-light)",color:"var(--success)",textTransform:"uppercase"},children:"Pro"})]}),p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:12,marginBottom:24},children:[p.jsx(Er,{label:"Total Motions",value:e.length}),p.jsx(Er,{label:"Open",value:t.length,color:"var(--primary)"}),p.jsx(Er,{label:"Pass Rate",value:`${u}%`,color:"var(--success)"}),p.jsx(Er,{label:"Total Votes Cast",value:o})]}),p.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[p.jsxs("div",{className:"card",children:[p.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:12,color:"var(--text-secondary)",textTransform:"uppercase",letterSpacing:"0.04em"},children:"Vote Distribution"}),p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[p.jsx(At,{label:"Yes",count:s,total:o,color:"var(--success)"}),p.jsx(At,{label:"No",count:l,total:o,color:"var(--danger)"}),p.jsx(At,{label:"Abstain",count:a,total:o,color:"var(--text-secondary)"})]})]}),p.jsxs("div",{className:"card",children:[p.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:12,color:"var(--text-secondary)",textTransform:"uppercase",letterSpacing:"0.04em"},children:"Motion Outcomes"}),p.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[p.jsx(At,{label:"Passed",count:r.length,total:n.length||1,color:"var(--success)"}),p.jsx(At,{label:"Failed",count:i.length,total:n.length||1,color:"var(--danger)"}),p.jsx(At,{label:"Pending",count:t.length,total:e.length||1,color:"var(--primary)"})]})]})]})]})}function Er({label:e,value:t,color:n}){return p.jsxs("div",{className:"card",style:{textAlign:"center",padding:16},children:[p.jsx("div",{style:{fontSize:28,fontWeight:700,color:n||"var(--text)",marginBottom:4},children:t}),p.jsx("div",{style:{fontSize:12,color:"var(--text-secondary)",fontWeight:500},children:e})]})}function At({label:e,count:t,total:n,color:r}){const i=n>0?Math.round(t/n*100):0;return p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4},children:[p.jsx("span",{style:{fontWeight:500},children:e}),p.jsxs("span",{style:{color:"var(--text-secondary)"},children:[t," (",i,"%)"]})]}),p.jsx("div",{style:{height:6,borderRadius:3,background:"var(--bg-secondary)",overflow:"hidden"},children:p.jsx("div",{style:{height:"100%",width:`${i}%`,background:r,borderRadius:3,transition:"width 0.3s"}})})]})}function $p({auth:e,onLogout:t}){var w,j;const[n,r]=I.useState([]),[i,o]=I.useState("motions"),[s,l]=I.useState(!1),[a,u]=I.useState(!1),[f,m]=I.useState(!0),g=JSON.stringify(e.flags),v=e.plan||((w=e.entitlements)==null?void 0:w.plan_name)||null,y=I.useCallback(async()=>{m(!0);try{const d=await Xn("list-motions");r(d)}catch(d){console.error("Failed to load motions:",d)}finally{m(!1)}},[]);return I.useEffect(()=>{y()},[y,e.orgId]),p.jsxs("div",{children:[p.jsxs("header",{style:{background:"var(--bg)",borderBottom:"1px solid var(--border)",padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:10},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[p.jsx("h1",{style:{fontSize:18,fontWeight:700,color:"var(--primary)"},"data-testid":"text-header-title",children:"InQuorum"}),p.jsx("div",{style:{height:24,width:1,background:"var(--border)"}}),p.jsx("tenence-tenant-switcher",{"data-testid":"component-tenant-switcher"}),v&&p.jsx("span",{style:{padding:"2px 10px",borderRadius:9999,fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.04em",background:v==="Pro"?"var(--success-light)":"var(--warning-light)",color:v==="Pro"?"var(--success)":"var(--warning)"},"data-testid":"badge-plan",children:v})]}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[p.jsx("tenence-role-indicator",{"data-testid":"component-role-indicator"}),p.jsx("tenence-user-badge",{"data-testid":"component-user-badge"}),p.jsx("tenence-profile-link",{"data-testid":"component-profile-link"}),p.jsx("button",{className:"btn btn-outline btn-sm",onClick:t,"data-testid":"button-logout",children:"Logout"})]})]}),p.jsxs("div",{className:"container",style:{paddingTop:24,paddingBottom:48},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24},children:[p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsx("button",{className:`btn ${i==="motions"?"btn-primary":"btn-outline"} btn-sm`,onClick:()=>o("motions"),"data-testid":"button-view-motions",children:"Motions"}),p.jsx("button",{className:`btn ${i==="members"?"btn-primary":"btn-outline"} btn-sm`,onClick:()=>o("members"),"data-testid":"button-view-members",children:"Board Members"}),p.jsx("tenence-feature-gate",{flag:"analytics_dashboard",flags:g,children:p.jsx("button",{className:`btn ${i==="analytics"?"btn-primary":"btn-outline"} btn-sm`,onClick:()=>o("analytics"),"data-testid":"button-view-analytics",children:"Analytics"})})]}),i==="motions"&&p.jsx("button",{className:"btn btn-primary",onClick:()=>l(!0),"data-testid":"button-new-motion",children:"+ New Motion"})]}),p.jsx("tenence-paywall",{feature:"analytics_dashboard",children:p.jsxs("div",{style:{background:"var(--warning-light)",border:"1px solid var(--warning)",borderRadius:"var(--radius)",padding:"12px 16px",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:14},"data-testid":"banner-upgrade",children:[p.jsxs("span",{children:[p.jsx("strong",{children:"Upgrade your plan"})," — Unlock Analytics, Export Results, and Vote Delegation."]}),p.jsx("span",{onClick:()=>u(!0),style:{padding:"4px 12px",borderRadius:"var(--radius)",background:"var(--warning)",color:"white",fontSize:12,fontWeight:600,cursor:"pointer"},"data-testid":"button-upgrade",children:"Upgrade"})]})}),i==="motions"&&p.jsx(Ap,{motions:n,loading:f,auth:e,onRefresh:y}),i==="members"&&p.jsx(Mp,{auth:e}),i==="analytics"&&p.jsx(Up,{motions:n}),s&&p.jsx(Op,{auth:e,onClose:()=>l(!1),onCreated:()=>{l(!1),y()},maxOpenMotions:e.flags.max_open_motions??((j=e.entitlements)==null?void 0:j.max_open_motions),openMotionCount:n.filter(d=>d.status==="open").length}),a&&p.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:50},onClick:d=>d.target===d.currentTarget&&u(!1),children:p.jsxs("div",{className:"card",style:{width:"100%",maxWidth:720,boxShadow:"var(--shadow-lg)"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[p.jsx("h2",{style:{fontSize:18,fontWeight:600},children:"Choose a Plan"}),p.jsx("button",{className:"btn btn-outline btn-sm",onClick:()=>u(!1),style:{padding:"4px 8px"},"data-testid":"button-close-pricing",children:"✕"})]}),p.jsx("tenence-pricing-table",{"data-testid":"component-pricing-table"})]})})]}),p.jsxs("div",{style:{position:"fixed",bottom:0,left:0,right:0,background:"var(--primary)",color:"white",padding:"8px 24px",fontSize:12,display:"flex",alignItems:"center",justifyContent:"space-between",opacity:.9},"data-testid":"text-rls-banner",children:[p.jsxs("span",{children:["Tenence Query Proxy — All queries scoped to ",p.jsx("strong",{children:e.orgId||"—"})," via JWT + RLS"]}),p.jsxs("span",{style:{display:"flex",gap:12,fontSize:11},children:[p.jsxs("span",{children:["Flags: ",Object.keys(e.flags).length," resolved"]}),p.jsxs("span",{children:["Plan: ",v||"None"]})]})]})]})}function Fp(){const[e,t]=I.useState(null),[n,r]=I.useState(!0),i=I.useRef(null),o=window.location.pathname.includes("/auth/callback")||window.location.pathname.includes("/sso/callback"),s=I.useCallback(m=>{const g=m.detail,v=g.context||g,y=g.state;if(y==="unauthenticated"){t(null),r(!1);return}if(y==="pending_org_selection"){r(!1);return}v.sub&&(o&&window.history.replaceState({},"","/inquorum/"),t({user:{id:v.sub,email:v.email||"",name:v.name||""},orgId:v.orgId||null,roles:v.roles||[],permissions:v.permissions||[],entitlements:v.entitlements||{},flags:v.featureFlags||{},plan:v.plan||null})),r(!1)},[o]),l=I.useCallback(m=>{const g=m.detail;console.error("[auth-callback]",g.error||g),window.history.replaceState({},"","/inquorum/"),r(!1)},[]);I.useEffect(()=>{const m=i.current;if(!m){r(!1);return}m.addEventListener("tenence:context-change",s),m.addEventListener("tenence:auth-error",l),m.addEventListener("tenence:session-error",l);const g=setTimeout(()=>r(!1),2e3);return()=>{m.removeEventListener("tenence:context-change",s),m.removeEventListener("tenence:auth-error",l),m.removeEventListener("tenence:session-error",l),clearTimeout(g)}},[s,l]);const a=()=>{var g;const m=i.current;(g=m==null?void 0:m.session)!=null&&g.logout&&m.session.logout(),localStorage.removeItem("tenence_access_token"),t(null)},u="",f=()=>o&&!e?p.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh",flexDirection:"column",gap:16},"data-testid":"sso-callback",children:[p.jsx("tenence-auth-callback",{}),p.jsx("div",{style:{width:32,height:32,border:"3px solid var(--border)",borderTopColor:"var(--primary)",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}),p.jsx("p",{style:{color:"var(--text-secondary)",fontSize:14},children:"Completing sign-in..."}),p.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})]}):n?p.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",minHeight:"100vh"},children:p.jsx("p",{style:{color:"var(--text-secondary)"},children:"Loading..."})}):e?p.jsx("tenence-theme-provider",{children:p.jsx($p,{auth:e,onLogout:a})}):p.jsx(Pp,{});return p.jsx("tenence-provider",{"api-key":u,ref:i,children:f()})}hc(document.getElementById("root")).render(p.jsx(Fp,{}));

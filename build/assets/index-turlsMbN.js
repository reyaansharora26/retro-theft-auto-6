(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const u of a)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function n(a){const u={};return a.integrity&&(u.integrity=a.integrity),a.referrerPolicy&&(u.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?u.credentials="include":a.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(a){if(a.ep)return;a.ep=!0;const u=n(a);fetch(a.href,u)}})();var yc={exports:{}},Uo={},Sc={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lp;function Q0(){if(Lp)return _t;Lp=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=_&&F[_]||F["@@iterator"],typeof F=="function"?F:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,C={};function y(F,oe,Le){this.props=F,this.context=oe,this.refs=C,this.updater=Le||S}y.prototype.isReactComponent={},y.prototype.setState=function(F,oe){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,oe,"setState")},y.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function g(){}g.prototype=y.prototype;function L(F,oe,Le){this.props=F,this.context=oe,this.refs=C,this.updater=Le||S}var D=L.prototype=new g;D.constructor=L,T(D,y.prototype),D.isPureReactComponent=!0;var P=Array.isArray,N=Object.prototype.hasOwnProperty,I={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function Y(F,oe,Le){var We,Ze={},ne=null,he=null;if(oe!=null)for(We in oe.ref!==void 0&&(he=oe.ref),oe.key!==void 0&&(ne=""+oe.key),oe)N.call(oe,We)&&!O.hasOwnProperty(We)&&(Ze[We]=oe[We]);var Ae=arguments.length-2;if(Ae===1)Ze.children=Le;else if(1<Ae){for(var He=Array(Ae),Ue=0;Ue<Ae;Ue++)He[Ue]=arguments[Ue+2];Ze.children=He}if(F&&F.defaultProps)for(We in Ae=F.defaultProps,Ae)Ze[We]===void 0&&(Ze[We]=Ae[We]);return{$$typeof:o,type:F,key:ne,ref:he,props:Ze,_owner:I.current}}function w(F,oe){return{$$typeof:o,type:F.type,key:oe,ref:F.ref,props:F.props,_owner:F._owner}}function R(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function z(F){var oe={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Le){return oe[Le]})}var $=/\/+/g;function X(F,oe){return typeof F=="object"&&F!==null&&F.key!=null?z(""+F.key):oe.toString(36)}function ce(F,oe,Le,We,Ze){var ne=typeof F;(ne==="undefined"||ne==="boolean")&&(F=null);var he=!1;if(F===null)he=!0;else switch(ne){case"string":case"number":he=!0;break;case"object":switch(F.$$typeof){case o:case e:he=!0}}if(he)return he=F,Ze=Ze(he),F=We===""?"."+X(he,0):We,P(Ze)?(Le="",F!=null&&(Le=F.replace($,"$&/")+"/"),ce(Ze,oe,Le,"",function(Ue){return Ue})):Ze!=null&&(R(Ze)&&(Ze=w(Ze,Le+(!Ze.key||he&&he.key===Ze.key?"":(""+Ze.key).replace($,"$&/")+"/")+F)),oe.push(Ze)),1;if(he=0,We=We===""?".":We+":",P(F))for(var Ae=0;Ae<F.length;Ae++){ne=F[Ae];var He=We+X(ne,Ae);he+=ce(ne,oe,Le,He,Ze)}else if(He=x(F),typeof He=="function")for(F=He.call(F),Ae=0;!(ne=F.next()).done;)ne=ne.value,He=We+X(ne,Ae++),he+=ce(ne,oe,Le,He,Ze);else if(ne==="object")throw oe=String(F),Error("Objects are not valid as a React child (found: "+(oe==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":oe)+"). If you meant to render a collection of children, use an array instead.");return he}function fe(F,oe,Le){if(F==null)return F;var We=[],Ze=0;return ce(F,We,"","",function(ne){return oe.call(Le,ne,Ze++)}),We}function se(F){if(F._status===-1){var oe=F._result;oe=oe(),oe.then(function(Le){(F._status===0||F._status===-1)&&(F._status=1,F._result=Le)},function(Le){(F._status===0||F._status===-1)&&(F._status=2,F._result=Le)}),F._status===-1&&(F._status=0,F._result=oe)}if(F._status===1)return F._result.default;throw F._result}var K={current:null},q={transition:null},me={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:q,ReactCurrentOwner:I};function ae(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:fe,forEach:function(F,oe,Le){fe(F,function(){oe.apply(this,arguments)},Le)},count:function(F){var oe=0;return fe(F,function(){oe++}),oe},toArray:function(F){return fe(F,function(oe){return oe})||[]},only:function(F){if(!R(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},_t.Component=y,_t.Fragment=n,_t.Profiler=a,_t.PureComponent=L,_t.StrictMode=r,_t.Suspense=m,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=me,_t.act=ae,_t.cloneElement=function(F,oe,Le){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var We=T({},F.props),Ze=F.key,ne=F.ref,he=F._owner;if(oe!=null){if(oe.ref!==void 0&&(ne=oe.ref,he=I.current),oe.key!==void 0&&(Ze=""+oe.key),F.type&&F.type.defaultProps)var Ae=F.type.defaultProps;for(He in oe)N.call(oe,He)&&!O.hasOwnProperty(He)&&(We[He]=oe[He]===void 0&&Ae!==void 0?Ae[He]:oe[He])}var He=arguments.length-2;if(He===1)We.children=Le;else if(1<He){Ae=Array(He);for(var Ue=0;Ue<He;Ue++)Ae[Ue]=arguments[Ue+2];We.children=Ae}return{$$typeof:o,type:F.type,key:Ze,ref:ne,props:We,_owner:he}},_t.createContext=function(F){return F={$$typeof:f,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:u,_context:F},F.Consumer=F},_t.createElement=Y,_t.createFactory=function(F){var oe=Y.bind(null,F);return oe.type=F,oe},_t.createRef=function(){return{current:null}},_t.forwardRef=function(F){return{$$typeof:d,render:F}},_t.isValidElement=R,_t.lazy=function(F){return{$$typeof:v,_payload:{_status:-1,_result:F},_init:se}},_t.memo=function(F,oe){return{$$typeof:p,type:F,compare:oe===void 0?null:oe}},_t.startTransition=function(F){var oe=q.transition;q.transition={};try{F()}finally{q.transition=oe}},_t.unstable_act=ae,_t.useCallback=function(F,oe){return K.current.useCallback(F,oe)},_t.useContext=function(F){return K.current.useContext(F)},_t.useDebugValue=function(){},_t.useDeferredValue=function(F){return K.current.useDeferredValue(F)},_t.useEffect=function(F,oe){return K.current.useEffect(F,oe)},_t.useId=function(){return K.current.useId()},_t.useImperativeHandle=function(F,oe,Le){return K.current.useImperativeHandle(F,oe,Le)},_t.useInsertionEffect=function(F,oe){return K.current.useInsertionEffect(F,oe)},_t.useLayoutEffect=function(F,oe){return K.current.useLayoutEffect(F,oe)},_t.useMemo=function(F,oe){return K.current.useMemo(F,oe)},_t.useReducer=function(F,oe,Le){return K.current.useReducer(F,oe,Le)},_t.useRef=function(F){return K.current.useRef(F)},_t.useState=function(F){return K.current.useState(F)},_t.useSyncExternalStore=function(F,oe,Le){return K.current.useSyncExternalStore(F,oe,Le)},_t.useTransition=function(){return K.current.useTransition()},_t.version="18.3.1",_t}var Dp;function Jf(){return Dp||(Dp=1,Sc.exports=Q0()),Sc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Np;function e_(){if(Np)return Uo;Np=1;var o=Jf(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function f(d,m,p){var v,_={},x=null,S=null;p!==void 0&&(x=""+p),m.key!==void 0&&(x=""+m.key),m.ref!==void 0&&(S=m.ref);for(v in m)r.call(m,v)&&!u.hasOwnProperty(v)&&(_[v]=m[v]);if(d&&d.defaultProps)for(v in m=d.defaultProps,m)_[v]===void 0&&(_[v]=m[v]);return{$$typeof:e,type:d,key:x,ref:S,props:_,_owner:a.current}}return Uo.Fragment=n,Uo.jsx=f,Uo.jsxs=f,Uo}var Ip;function t_(){return Ip||(Ip=1,yc.exports=e_()),yc.exports}var Ye=t_(),ll={},Mc={exports:{}},Vn={},Ec={exports:{}},wc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function n_(){return Up||(Up=1,(function(o){function e(q,me){var ae=q.length;q.push(me);e:for(;0<ae;){var F=ae-1>>>1,oe=q[F];if(0<a(oe,me))q[F]=me,q[ae]=oe,ae=F;else break e}}function n(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var me=q[0],ae=q.pop();if(ae!==me){q[0]=ae;e:for(var F=0,oe=q.length,Le=oe>>>1;F<Le;){var We=2*(F+1)-1,Ze=q[We],ne=We+1,he=q[ne];if(0>a(Ze,ae))ne<oe&&0>a(he,Ze)?(q[F]=he,q[ne]=ae,F=ne):(q[F]=Ze,q[We]=ae,F=We);else if(ne<oe&&0>a(he,ae))q[F]=he,q[ne]=ae,F=ne;else break e}}return me}function a(q,me){var ae=q.sortIndex-me.sortIndex;return ae!==0?ae:q.id-me.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var f=Date,d=f.now();o.unstable_now=function(){return f.now()-d}}var m=[],p=[],v=1,_=null,x=3,S=!1,T=!1,C=!1,y=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D(q){for(var me=n(p);me!==null;){if(me.callback===null)r(p);else if(me.startTime<=q)r(p),me.sortIndex=me.expirationTime,e(m,me);else break;me=n(p)}}function P(q){if(C=!1,D(q),!T)if(n(m)!==null)T=!0,se(N);else{var me=n(p);me!==null&&K(P,me.startTime-q)}}function N(q,me){T=!1,C&&(C=!1,g(Y),Y=-1),S=!0;var ae=x;try{for(D(me),_=n(m);_!==null&&(!(_.expirationTime>me)||q&&!z());){var F=_.callback;if(typeof F=="function"){_.callback=null,x=_.priorityLevel;var oe=F(_.expirationTime<=me);me=o.unstable_now(),typeof oe=="function"?_.callback=oe:_===n(m)&&r(m),D(me)}else r(m);_=n(m)}if(_!==null)var Le=!0;else{var We=n(p);We!==null&&K(P,We.startTime-me),Le=!1}return Le}finally{_=null,x=ae,S=!1}}var I=!1,O=null,Y=-1,w=5,R=-1;function z(){return!(o.unstable_now()-R<w)}function $(){if(O!==null){var q=o.unstable_now();R=q;var me=!0;try{me=O(!0,q)}finally{me?X():(I=!1,O=null)}}else I=!1}var X;if(typeof L=="function")X=function(){L($)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,fe=ce.port2;ce.port1.onmessage=$,X=function(){fe.postMessage(null)}}else X=function(){y($,0)};function se(q){O=q,I||(I=!0,X())}function K(q,me){Y=y(function(){q(o.unstable_now())},me)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_continueExecution=function(){T||S||(T=!0,se(N))},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_getFirstCallbackNode=function(){return n(m)},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var me=3;break;default:me=x}var ae=x;x=me;try{return q()}finally{x=ae}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(q,me){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ae=x;x=q;try{return me()}finally{x=ae}},o.unstable_scheduleCallback=function(q,me,ae){var F=o.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?F+ae:F):ae=F,q){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=ae+oe,q={id:v++,callback:me,priorityLevel:q,startTime:ae,expirationTime:oe,sortIndex:-1},ae>F?(q.sortIndex=ae,e(p,q),n(m)===null&&q===n(p)&&(C?(g(Y),Y=-1):C=!0,K(P,ae-F))):(q.sortIndex=oe,e(m,q),T||S||(T=!0,se(N))),q},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(q){var me=x;return function(){var ae=x;x=me;try{return q.apply(this,arguments)}finally{x=ae}}}})(wc)),wc}var Fp;function i_(){return Fp||(Fp=1,Ec.exports=n_()),Ec.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function r_(){if(Op)return Vn;Op=1;var o=Jf(),e=i_();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function u(t,i){f(t,i),f(t+"Capture",i)}function f(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},_={};function x(t){return m.call(_,t)?!0:m.call(v,t)?!1:p.test(t)?_[t]=!0:(v[t]=!0,!1)}function S(t,i,s,l){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function T(t,i,s,l){if(i===null||typeof i>"u"||S(t,i,s,l))return!0;if(l)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(t,i,s,l,c,h,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=i,this.sanitizeURL=h,this.removeEmptyString=E}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){y[t]=new C(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];y[i]=new C(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){y[t]=new C(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){y[t]=new C(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){y[t]=new C(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){y[t]=new C(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){y[t]=new C(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){y[t]=new C(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){y[t]=new C(t,5,!1,t.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function L(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(g,L);y[i]=new C(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(g,L);y[i]=new C(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(g,L);y[i]=new C(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){y[t]=new C(t,1,!1,t.toLowerCase(),null,!1,!1)}),y.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){y[t]=new C(t,1,!1,t.toLowerCase(),null,!0,!0)});function D(t,i,s,l){var c=y.hasOwnProperty(i)?y[i]:null;(c!==null?c.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,s,c,l)&&(s=null),l||c===null?x(i)&&(s===null?t.removeAttribute(i):t.setAttribute(i,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(i=c.attributeName,l=c.attributeNamespace,s===null?t.removeAttribute(i):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,l?t.setAttributeNS(l,i,s):t.setAttribute(i,s))))}var P=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),I=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),Y=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),z=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),fe=Symbol.for("react.memo"),se=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),q=Symbol.iterator;function me(t){return t===null||typeof t!="object"?null:(t=q&&t[q]||t["@@iterator"],typeof t=="function"?t:null)}var ae=Object.assign,F;function oe(t){if(F===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+t}var Le=!1;function We(t,i){if(!t||Le)return"";Le=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var l=re}Reflect.construct(t,[],i)}else{try{i.call()}catch(re){l=re}t.call(i.prototype)}else{try{throw Error()}catch(re){l=re}t()}}catch(re){if(re&&l&&typeof re.stack=="string"){for(var c=re.stack.split(`
`),h=l.stack.split(`
`),E=c.length-1,U=h.length-1;1<=E&&0<=U&&c[E]!==h[U];)U--;for(;1<=E&&0<=U;E--,U--)if(c[E]!==h[U]){if(E!==1||U!==1)do if(E--,U--,0>U||c[E]!==h[U]){var B=`
`+c[E].replace(" at new "," at ");return t.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",t.displayName)),B}while(1<=E&&0<=U);break}}}finally{Le=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?oe(t):""}function Ze(t){switch(t.tag){case 5:return oe(t.type);case 16:return oe("Lazy");case 13:return oe("Suspense");case 19:return oe("SuspenseList");case 0:case 2:case 15:return t=We(t.type,!1),t;case 11:return t=We(t.type.render,!1),t;case 1:return t=We(t.type,!0),t;default:return""}}function ne(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case I:return"Portal";case w:return"Profiler";case Y:return"StrictMode";case X:return"Suspense";case ce:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case z:return(t.displayName||"Context")+".Consumer";case R:return(t._context.displayName||"Context")+".Provider";case $:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case fe:return i=t.displayName||null,i!==null?i:ne(t.type)||"Memo";case se:i=t._payload,t=t._init;try{return ne(t(i))}catch{}}return null}function he(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ne(i);case 8:return i===Y?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ae(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function He(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ue(t){var i=He(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,h=s.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return c.call(this)},set:function(E){l=""+E,h.call(this,E)}}),Object.defineProperty(t,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function at(t){t._valueTracker||(t._valueTracker=Ue(t))}function zt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return t&&(l=He(t)?t.checked?"true":"false":t.value),t=l,t!==s?(i.setValue(t),!0):!1}function dt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Et(t,i){var s=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function ue(t,i){var s=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;s=Ae(i.value!=null?i.value:s),t._wrapperState={initialChecked:l,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(t,i){i=i.checked,i!=null&&D(t,"checked",i,!1)}function Ot(t,i){ut(t,i);var s=Ae(i.value),l=i.type;if(s!=null)l==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?kt(t,i.type,s):i.hasOwnProperty("defaultValue")&&kt(t,i.type,Ae(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function k(t,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,s||i===t.value||(t.value=i),t.defaultValue=i}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function kt(t,i,s){(i!=="number"||dt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var gt=Array.isArray;function yt(t,i,s,l){if(t=t.options,i){i={};for(var c=0;c<s.length;c++)i["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=i.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&l&&(t[s].defaultSelected=!0)}else{for(s=""+Ae(s),i=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,l&&(t[c].defaultSelected=!0);return}i!==null||t[c].disabled||(i=t[c])}i!==null&&(i.selected=!0)}}function Xe(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function b(t,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(n(92));if(gt(s)){if(1<s.length)throw Error(n(93));s=s[0]}i=s}i==null&&(i=""),s=i}t._wrapperState={initialValue:Ae(s)}}function M(t,i){var s=Ae(i.value),l=Ae(i.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),i.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),l!=null&&(t.defaultValue=""+l)}function W(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function pe(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function J(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?pe(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var V,ye=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,l,c){MSApp.execUnsafeLocalFunction(function(){return t(i,s,l,c)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(V=V||document.createElement("div"),V.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=V.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ge(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},de=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(t){de.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Se[i]=Se[t]})});function _e(t,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||Se.hasOwnProperty(t)&&Se[t]?(""+i).trim():i+"px"}function we(t,i){t=t.style;for(var s in i)if(i.hasOwnProperty(s)){var l=s.indexOf("--")===0,c=_e(s,i[s],l);s==="float"&&(s="cssFloat"),l?t.setProperty(s,c):t[s]=c}}var Oe=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ze(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function Pe(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var it=null;function H(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ie=null,Me=null,Ne=null;function xe(t){if(t=yo(t)){if(typeof Ie!="function")throw Error(n(280));var i=t.stateNode;i&&(i=Ea(i),Ie(t.stateNode,t.type,i))}}function ve(t){Me?Ne?Ne.push(t):Ne=[t]:Me=t}function Re(){if(Me){var t=Me,i=Ne;if(Ne=Me=null,xe(t),i)for(t=0;t<i.length;t++)xe(i[t])}}function st(t,i){return t(i)}function Ct(){}var St=!1;function Pn(t,i,s){if(St)return t(i,s);St=!0;try{return st(t,i,s)}finally{St=!1,(Me!==null||Ne!==null)&&(Ct(),Re())}}function un(t,i){var s=t.stateNode;if(s===null)return null;var l=Ea(s);if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(n(231,i,typeof s));return s}var Ei=!1;if(d)try{var Xn={};Object.defineProperty(Xn,"passive",{get:function(){Ei=!0}}),window.addEventListener("test",Xn,Xn),window.removeEventListener("test",Xn,Xn)}catch{Ei=!1}function Xt(t,i,s,l,c,h,E,U,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(s,re)}catch(Te){this.onError(Te)}}var $t=!1,ci=null,wi=!1,fi=null,eo={onError:function(t){$t=!0,ci=t}};function na(t,i,s,l,c,h,E,U,B){$t=!1,ci=null,Xt.apply(eo,arguments)}function ia(t,i,s,l,c,h,E,U,B){if(na.apply(this,arguments),$t){if($t){var re=ci;$t=!1,ci=null}else throw Error(n(198));wi||(wi=!0,fi=re)}}function ei(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function to(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function Fr(t){if(ei(t)!==t)throw Error(n(188))}function ra(t){var i=t.alternate;if(!i){if(i=ei(t),i===null)throw Error(n(188));return i!==t?null:t}for(var s=t,l=i;;){var c=s.return;if(c===null)break;var h=c.alternate;if(h===null){if(l=c.return,l!==null){s=l;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===s)return Fr(c),t;if(h===l)return Fr(c),i;h=h.sibling}throw Error(n(188))}if(s.return!==l.return)s=c,l=h;else{for(var E=!1,U=c.child;U;){if(U===s){E=!0,s=c,l=h;break}if(U===l){E=!0,l=c,s=h;break}U=U.sibling}if(!E){for(U=h.child;U;){if(U===s){E=!0,s=h,l=c;break}if(U===l){E=!0,l=h,s=c;break}U=U.sibling}if(!E)throw Error(n(189))}}if(s.alternate!==l)throw Error(n(190))}if(s.tag!==3)throw Error(n(188));return s.stateNode.current===s?t:i}function no(t){return t=ra(t),t!==null?sa(t):null}function sa(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=sa(t);if(i!==null)return i;t=t.sibling}return null}var oa=e.unstable_scheduleCallback,aa=e.unstable_cancelCallback,Gl=e.unstable_shouldYield,Wl=e.unstable_requestPaint,jt=e.unstable_now,A=e.unstable_getCurrentPriorityLevel,j=e.unstable_ImmediatePriority,le=e.unstable_UserBlockingPriority,ie=e.unstable_NormalPriority,Q=e.unstable_LowPriority,Fe=e.unstable_IdlePriority,Be=null,De=null;function qe(t){if(De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(Be,t,void 0,(t.current.flags&128)===128)}catch{}}var Ge=Math.clz32?Math.clz32:pt,rt=Math.log,Qe=Math.LN2;function pt(t){return t>>>=0,t===0?32:31-(rt(t)/Qe|0)|0}var wt=64,Bt=4194304;function Ft(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Rt(t,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,h=t.pingedLanes,E=s&268435455;if(E!==0){var U=E&~c;U!==0?l=Ft(U):(h&=E,h!==0&&(l=Ft(h)))}else E=s&~c,E!==0?l=Ft(E):h!==0&&(l=Ft(h));if(l===0)return 0;if(i!==0&&i!==l&&(i&c)===0&&(c=l&-l,h=i&-i,c>=h||c===16&&(h&4194240)!==0))return i;if((l&4)!==0&&(l|=s&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)s=31-Ge(i),c=1<<s,l|=t[s],i&=~c;return l}function et(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dt(t,i){for(var s=t.suspendedLanes,l=t.pingedLanes,c=t.expirationTimes,h=t.pendingLanes;0<h;){var E=31-Ge(h),U=1<<E,B=c[E];B===-1?((U&s)===0||(U&l)!==0)&&(c[E]=et(U,i)):B<=i&&(t.expiredLanes|=U),h&=~U}}function vt(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=wt;return wt<<=1,(wt&4194240)===0&&(wt=64),t}function Ti(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function rn(t,i,s){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-Ge(i),t[i]=s}function Or(t,i){var s=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-Ge(s),h=1<<c;i[c]=0,l[c]=-1,t[c]=-1,s&=~h}}function Nt(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var l=31-Ge(s),c=1<<l;c&i|t[l]&i&&(t[l]|=i),s&=~c}}var ct=0;function Ln(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var cn,fn,ls,Ai,hd,Xl=!1,la=[],lr=null,ur=null,cr=null,io=new Map,ro=new Map,fr=[],Sg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function pd(t,i){switch(t){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":io.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ro.delete(i.pointerId)}}function so(t,i,s,l,c,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:h,targetContainers:[c]},i!==null&&(i=yo(i),i!==null&&fn(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,c!==null&&i.indexOf(c)===-1&&i.push(c),t)}function Mg(t,i,s,l,c){switch(i){case"focusin":return lr=so(lr,t,i,s,l,c),!0;case"dragenter":return ur=so(ur,t,i,s,l,c),!0;case"mouseover":return cr=so(cr,t,i,s,l,c),!0;case"pointerover":var h=c.pointerId;return io.set(h,so(io.get(h)||null,t,i,s,l,c)),!0;case"gotpointercapture":return h=c.pointerId,ro.set(h,so(ro.get(h)||null,t,i,s,l,c)),!0}return!1}function md(t){var i=kr(t.target);if(i!==null){var s=ei(i);if(s!==null){if(i=s.tag,i===13){if(i=to(s),i!==null){t.blockedOn=i,hd(t.priority,function(){ls(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ua(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=Yl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var l=new s.constructor(s.type,s);it=l,s.target.dispatchEvent(l),it=null}else return i=yo(s),i!==null&&fn(i),t.blockedOn=s,!1;i.shift()}return!0}function gd(t,i,s){ua(t)&&s.delete(i)}function Eg(){Xl=!1,lr!==null&&ua(lr)&&(lr=null),ur!==null&&ua(ur)&&(ur=null),cr!==null&&ua(cr)&&(cr=null),io.forEach(gd),ro.forEach(gd)}function oo(t,i){t.blockedOn===i&&(t.blockedOn=null,Xl||(Xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Eg)))}function ao(t){function i(c){return oo(c,t)}if(0<la.length){oo(la[0],t);for(var s=1;s<la.length;s++){var l=la[s];l.blockedOn===t&&(l.blockedOn=null)}}for(lr!==null&&oo(lr,t),ur!==null&&oo(ur,t),cr!==null&&oo(cr,t),io.forEach(i),ro.forEach(i),s=0;s<fr.length;s++)l=fr[s],l.blockedOn===t&&(l.blockedOn=null);for(;0<fr.length&&(s=fr[0],s.blockedOn===null);)md(s),s.blockedOn===null&&fr.shift()}var us=P.ReactCurrentBatchConfig,ca=!0;function wg(t,i,s,l){var c=ct,h=us.transition;us.transition=null;try{ct=1,jl(t,i,s,l)}finally{ct=c,us.transition=h}}function Tg(t,i,s,l){var c=ct,h=us.transition;us.transition=null;try{ct=4,jl(t,i,s,l)}finally{ct=c,us.transition=h}}function jl(t,i,s,l){if(ca){var c=Yl(t,i,s,l);if(c===null)cu(t,i,l,fa,s),pd(t,l);else if(Mg(c,t,i,s,l))l.stopPropagation();else if(pd(t,l),i&4&&-1<Sg.indexOf(t)){for(;c!==null;){var h=yo(c);if(h!==null&&cn(h),h=Yl(t,i,s,l),h===null&&cu(t,i,l,fa,s),h===c)break;c=h}c!==null&&l.stopPropagation()}else cu(t,i,l,null,s)}}var fa=null;function Yl(t,i,s,l){if(fa=null,t=H(l),t=kr(t),t!==null)if(i=ei(t),i===null)t=null;else if(s=i.tag,s===13){if(t=to(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return fa=t,null}function _d(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(A()){case j:return 1;case le:return 4;case ie:case Q:return 16;case Fe:return 536870912;default:return 16}default:return 16}}var dr=null,ql=null,da=null;function vd(){if(da)return da;var t,i=ql,s=i.length,l,c="value"in dr?dr.value:dr.textContent,h=c.length;for(t=0;t<s&&i[t]===c[t];t++);var E=s-t;for(l=1;l<=E&&i[s-l]===c[h-l];l++);return da=c.slice(t,1<l?1-l:void 0)}function ha(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function pa(){return!0}function xd(){return!1}function jn(t){function i(s,l,c,h,E){this._reactName=s,this._targetInst=c,this.type=l,this.nativeEvent=h,this.target=E,this.currentTarget=null;for(var U in t)t.hasOwnProperty(U)&&(s=t[U],this[U]=s?s(h):h[U]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?pa:xd,this.isPropagationStopped=xd,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=pa)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=pa)},persist:function(){},isPersistent:pa}),i}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=jn(cs),lo=ae({},cs,{view:0,detail:0}),Ag=jn(lo),Kl,Zl,uo,ma=ae({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ql,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==uo&&(uo&&t.type==="mousemove"?(Kl=t.screenX-uo.screenX,Zl=t.screenY-uo.screenY):Zl=Kl=0,uo=t),Kl)},movementY:function(t){return"movementY"in t?t.movementY:Zl}}),yd=jn(ma),Cg=ae({},ma,{dataTransfer:0}),Rg=jn(Cg),bg=ae({},lo,{relatedTarget:0}),Jl=jn(bg),Pg=ae({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),Lg=jn(Pg),Dg=ae({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ng=jn(Dg),Ig=ae({},cs,{data:0}),Sd=jn(Ig),Ug={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Og={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Og[t])?!!i[t]:!1}function Ql(){return kg}var Bg=ae({},lo,{key:function(t){if(t.key){var i=Ug[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ha(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Fg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ql,charCode:function(t){return t.type==="keypress"?ha(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ha(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),zg=jn(Bg),Vg=ae({},ma,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Md=jn(Vg),Hg=ae({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ql}),Gg=jn(Hg),Wg=ae({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xg=jn(Wg),jg=ae({},ma,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Yg=jn(jg),qg=[9,13,27,32],eu=d&&"CompositionEvent"in window,co=null;d&&"documentMode"in document&&(co=document.documentMode);var $g=d&&"TextEvent"in window&&!co,Ed=d&&(!eu||co&&8<co&&11>=co),wd=" ",Td=!1;function Ad(t,i){switch(t){case"keyup":return qg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fs=!1;function Kg(t,i){switch(t){case"compositionend":return Cd(i);case"keypress":return i.which!==32?null:(Td=!0,wd);case"textInput":return t=i.data,t===wd&&Td?null:t;default:return null}}function Zg(t,i){if(fs)return t==="compositionend"||!eu&&Ad(t,i)?(t=vd(),da=ql=dr=null,fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ed&&i.locale!=="ko"?null:i.data;default:return null}}var Jg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rd(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Jg[t.type]:i==="textarea"}function bd(t,i,s,l){ve(l),i=ya(i,"onChange"),0<i.length&&(s=new $l("onChange","change",null,s,l),t.push({event:s,listeners:i}))}var fo=null,ho=null;function Qg(t){Yd(t,0)}function ga(t){var i=gs(t);if(zt(i))return t}function e0(t,i){if(t==="change")return i}var Pd=!1;if(d){var tu;if(d){var nu="oninput"in document;if(!nu){var Ld=document.createElement("div");Ld.setAttribute("oninput","return;"),nu=typeof Ld.oninput=="function"}tu=nu}else tu=!1;Pd=tu&&(!document.documentMode||9<document.documentMode)}function Dd(){fo&&(fo.detachEvent("onpropertychange",Nd),ho=fo=null)}function Nd(t){if(t.propertyName==="value"&&ga(ho)){var i=[];bd(i,ho,t,H(t)),Pn(Qg,i)}}function t0(t,i,s){t==="focusin"?(Dd(),fo=i,ho=s,fo.attachEvent("onpropertychange",Nd)):t==="focusout"&&Dd()}function n0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ga(ho)}function i0(t,i){if(t==="click")return ga(i)}function r0(t,i){if(t==="input"||t==="change")return ga(i)}function s0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var di=typeof Object.is=="function"?Object.is:s0;function po(t,i){if(di(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var c=s[l];if(!m.call(i,c)||!di(t[c],i[c]))return!1}return!0}function Id(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ud(t,i){var s=Id(t);t=0;for(var l;s;){if(s.nodeType===3){if(l=t+s.textContent.length,t<=i&&l>=i)return{node:s,offset:i-t};t=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Id(s)}}function Fd(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Fd(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Od(){for(var t=window,i=dt();i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=dt(t.document)}return i}function iu(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function o0(t){var i=Od(),s=t.focusedElem,l=t.selectionRange;if(i!==s&&s&&s.ownerDocument&&Fd(s.ownerDocument.documentElement,s)){if(l!==null&&iu(s)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(t,s.value.length);else if(t=(i=s.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,h=Math.min(l.start,c);l=l.end===void 0?h:Math.min(l.end,c),!t.extend&&h>l&&(c=l,l=h,h=c),c=Ud(s,h);var E=Ud(s,l);c&&E&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(c.node,c.offset),t.removeAllRanges(),h>l?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=s;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)t=i[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var a0=d&&"documentMode"in document&&11>=document.documentMode,ds=null,ru=null,mo=null,su=!1;function kd(t,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;su||ds==null||ds!==dt(l)||(l=ds,"selectionStart"in l&&iu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),mo&&po(mo,l)||(mo=l,l=ya(ru,"onSelect"),0<l.length&&(i=new $l("onSelect","select",null,i,s),t.push({event:i,listeners:l}),i.target=ds)))}function _a(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var hs={animationend:_a("Animation","AnimationEnd"),animationiteration:_a("Animation","AnimationIteration"),animationstart:_a("Animation","AnimationStart"),transitionend:_a("Transition","TransitionEnd")},ou={},Bd={};d&&(Bd=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function va(t){if(ou[t])return ou[t];if(!hs[t])return t;var i=hs[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in Bd)return ou[t]=i[s];return t}var zd=va("animationend"),Vd=va("animationiteration"),Hd=va("animationstart"),Gd=va("transitionend"),Wd=new Map,Xd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hr(t,i){Wd.set(t,i),u(i,[t])}for(var au=0;au<Xd.length;au++){var lu=Xd[au],l0=lu.toLowerCase(),u0=lu[0].toUpperCase()+lu.slice(1);hr(l0,"on"+u0)}hr(zd,"onAnimationEnd"),hr(Vd,"onAnimationIteration"),hr(Hd,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(Gd,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c0=new Set("cancel close invalid load scroll toggle".split(" ").concat(go));function jd(t,i,s){var l=t.type||"unknown-event";t.currentTarget=s,ia(l,i,void 0,t),t.currentTarget=null}function Yd(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var l=t[s],c=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var E=l.length-1;0<=E;E--){var U=l[E],B=U.instance,re=U.currentTarget;if(U=U.listener,B!==h&&c.isPropagationStopped())break e;jd(c,U,re),h=B}else for(E=0;E<l.length;E++){if(U=l[E],B=U.instance,re=U.currentTarget,U=U.listener,B!==h&&c.isPropagationStopped())break e;jd(c,U,re),h=B}}}if(wi)throw t=fi,wi=!1,fi=null,t}function Ht(t,i){var s=i[gu];s===void 0&&(s=i[gu]=new Set);var l=t+"__bubble";s.has(l)||(qd(i,t,2,!1),s.add(l))}function uu(t,i,s){var l=0;i&&(l|=4),qd(s,t,l,i)}var xa="_reactListening"+Math.random().toString(36).slice(2);function _o(t){if(!t[xa]){t[xa]=!0,r.forEach(function(s){s!=="selectionchange"&&(c0.has(s)||uu(s,!1,t),uu(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[xa]||(i[xa]=!0,uu("selectionchange",!1,i))}}function qd(t,i,s,l){switch(_d(i)){case 1:var c=wg;break;case 4:c=Tg;break;default:c=jl}s=c.bind(null,i,s,t),c=void 0,!Ei||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(c=!0),l?c!==void 0?t.addEventListener(i,s,{capture:!0,passive:c}):t.addEventListener(i,s,!0):c!==void 0?t.addEventListener(i,s,{passive:c}):t.addEventListener(i,s,!1)}function cu(t,i,s,l,c){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var U=l.stateNode.containerInfo;if(U===c||U.nodeType===8&&U.parentNode===c)break;if(E===4)for(E=l.return;E!==null;){var B=E.tag;if((B===3||B===4)&&(B=E.stateNode.containerInfo,B===c||B.nodeType===8&&B.parentNode===c))return;E=E.return}for(;U!==null;){if(E=kr(U),E===null)return;if(B=E.tag,B===5||B===6){l=h=E;continue e}U=U.parentNode}}l=l.return}Pn(function(){var re=h,Te=H(s),Ce=[];e:{var Ee=Wd.get(t);if(Ee!==void 0){var Ve=$l,$e=t;switch(t){case"keypress":if(ha(s)===0)break e;case"keydown":case"keyup":Ve=zg;break;case"focusin":$e="focus",Ve=Jl;break;case"focusout":$e="blur",Ve=Jl;break;case"beforeblur":case"afterblur":Ve=Jl;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=yd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=Rg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=Gg;break;case zd:case Vd:case Hd:Ve=Lg;break;case Gd:Ve=Xg;break;case"scroll":Ve=Ag;break;case"wheel":Ve=Yg;break;case"copy":case"cut":case"paste":Ve=Ng;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=Md}var Ke=(i&4)!==0,Qt=!Ke&&t==="scroll",Z=Ke?Ee!==null?Ee+"Capture":null:Ee;Ke=[];for(var G=re,ee;G!==null;){ee=G;var be=ee.stateNode;if(ee.tag===5&&be!==null&&(ee=be,Z!==null&&(be=un(G,Z),be!=null&&Ke.push(vo(G,be,ee)))),Qt)break;G=G.return}0<Ke.length&&(Ee=new Ve(Ee,$e,null,s,Te),Ce.push({event:Ee,listeners:Ke}))}}if((i&7)===0){e:{if(Ee=t==="mouseover"||t==="pointerover",Ve=t==="mouseout"||t==="pointerout",Ee&&s!==it&&($e=s.relatedTarget||s.fromElement)&&(kr($e)||$e[Gi]))break e;if((Ve||Ee)&&(Ee=Te.window===Te?Te:(Ee=Te.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Ve?($e=s.relatedTarget||s.toElement,Ve=re,$e=$e?kr($e):null,$e!==null&&(Qt=ei($e),$e!==Qt||$e.tag!==5&&$e.tag!==6)&&($e=null)):(Ve=null,$e=re),Ve!==$e)){if(Ke=yd,be="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Ke=Md,be="onPointerLeave",Z="onPointerEnter",G="pointer"),Qt=Ve==null?Ee:gs(Ve),ee=$e==null?Ee:gs($e),Ee=new Ke(be,G+"leave",Ve,s,Te),Ee.target=Qt,Ee.relatedTarget=ee,be=null,kr(Te)===re&&(Ke=new Ke(Z,G+"enter",$e,s,Te),Ke.target=ee,Ke.relatedTarget=Qt,be=Ke),Qt=be,Ve&&$e)t:{for(Ke=Ve,Z=$e,G=0,ee=Ke;ee;ee=ps(ee))G++;for(ee=0,be=Z;be;be=ps(be))ee++;for(;0<G-ee;)Ke=ps(Ke),G--;for(;0<ee-G;)Z=ps(Z),ee--;for(;G--;){if(Ke===Z||Z!==null&&Ke===Z.alternate)break t;Ke=ps(Ke),Z=ps(Z)}Ke=null}else Ke=null;Ve!==null&&$d(Ce,Ee,Ve,Ke,!1),$e!==null&&Qt!==null&&$d(Ce,Qt,$e,Ke,!0)}}e:{if(Ee=re?gs(re):window,Ve=Ee.nodeName&&Ee.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&Ee.type==="file")var Je=e0;else if(Rd(Ee))if(Pd)Je=r0;else{Je=n0;var tt=t0}else(Ve=Ee.nodeName)&&Ve.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(Je=i0);if(Je&&(Je=Je(t,re))){bd(Ce,Je,s,Te);break e}tt&&tt(t,Ee,re),t==="focusout"&&(tt=Ee._wrapperState)&&tt.controlled&&Ee.type==="number"&&kt(Ee,"number",Ee.value)}switch(tt=re?gs(re):window,t){case"focusin":(Rd(tt)||tt.contentEditable==="true")&&(ds=tt,ru=re,mo=null);break;case"focusout":mo=ru=ds=null;break;case"mousedown":su=!0;break;case"contextmenu":case"mouseup":case"dragend":su=!1,kd(Ce,s,Te);break;case"selectionchange":if(a0)break;case"keydown":case"keyup":kd(Ce,s,Te)}var nt;if(eu)e:{switch(t){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else fs?Ad(t,s)&&(lt="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(lt="onCompositionStart");lt&&(Ed&&s.locale!=="ko"&&(fs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&fs&&(nt=vd()):(dr=Te,ql="value"in dr?dr.value:dr.textContent,fs=!0)),tt=ya(re,lt),0<tt.length&&(lt=new Sd(lt,t,null,s,Te),Ce.push({event:lt,listeners:tt}),nt?lt.data=nt:(nt=Cd(s),nt!==null&&(lt.data=nt)))),(nt=$g?Kg(t,s):Zg(t,s))&&(re=ya(re,"onBeforeInput"),0<re.length&&(Te=new Sd("onBeforeInput","beforeinput",null,s,Te),Ce.push({event:Te,listeners:re}),Te.data=nt))}Yd(Ce,i)})}function vo(t,i,s){return{instance:t,listener:i,currentTarget:s}}function ya(t,i){for(var s=i+"Capture",l=[];t!==null;){var c=t,h=c.stateNode;c.tag===5&&h!==null&&(c=h,h=un(t,s),h!=null&&l.unshift(vo(t,h,c)),h=un(t,i),h!=null&&l.push(vo(t,h,c))),t=t.return}return l}function ps(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function $d(t,i,s,l,c){for(var h=i._reactName,E=[];s!==null&&s!==l;){var U=s,B=U.alternate,re=U.stateNode;if(B!==null&&B===l)break;U.tag===5&&re!==null&&(U=re,c?(B=un(s,h),B!=null&&E.unshift(vo(s,B,U))):c||(B=un(s,h),B!=null&&E.push(vo(s,B,U)))),s=s.return}E.length!==0&&t.push({event:i,listeners:E})}var f0=/\r\n?/g,d0=/\u0000|\uFFFD/g;function Kd(t){return(typeof t=="string"?t:""+t).replace(f0,`
`).replace(d0,"")}function Sa(t,i,s){if(i=Kd(i),Kd(t)!==i&&s)throw Error(n(425))}function Ma(){}var fu=null,du=null;function hu(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var pu=typeof setTimeout=="function"?setTimeout:void 0,h0=typeof clearTimeout=="function"?clearTimeout:void 0,Zd=typeof Promise=="function"?Promise:void 0,p0=typeof queueMicrotask=="function"?queueMicrotask:typeof Zd<"u"?function(t){return Zd.resolve(null).then(t).catch(m0)}:pu;function m0(t){setTimeout(function(){throw t})}function mu(t,i){var s=i,l=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(l===0){t.removeChild(c),ao(i);return}l--}else s!=="$"&&s!=="$?"&&s!=="$!"||l++;s=c}while(s);ao(i)}function pr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Jd(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return t;i--}else s==="/$"&&i++}t=t.previousSibling}return null}var ms=Math.random().toString(36).slice(2),Ci="__reactFiber$"+ms,xo="__reactProps$"+ms,Gi="__reactContainer$"+ms,gu="__reactEvents$"+ms,g0="__reactListeners$"+ms,_0="__reactHandles$"+ms;function kr(t){var i=t[Ci];if(i)return i;for(var s=t.parentNode;s;){if(i=s[Gi]||s[Ci]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=Jd(t);t!==null;){if(s=t[Ci])return s;t=Jd(t)}return i}t=s,s=t.parentNode}return null}function yo(t){return t=t[Ci]||t[Gi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function Ea(t){return t[xo]||null}var _u=[],_s=-1;function mr(t){return{current:t}}function Gt(t){0>_s||(t.current=_u[_s],_u[_s]=null,_s--)}function Vt(t,i){_s++,_u[_s]=t.current,t.current=i}var gr={},Mn=mr(gr),Fn=mr(!1),Br=gr;function vs(t,i){var s=t.type.contextTypes;if(!s)return gr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var c={},h;for(h in s)c[h]=i[h];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=c),c}function On(t){return t=t.childContextTypes,t!=null}function wa(){Gt(Fn),Gt(Mn)}function Qd(t,i,s){if(Mn.current!==gr)throw Error(n(168));Vt(Mn,i),Vt(Fn,s)}function eh(t,i,s){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return s;l=l.getChildContext();for(var c in l)if(!(c in i))throw Error(n(108,he(t)||"Unknown",c));return ae({},s,l)}function Ta(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||gr,Br=Mn.current,Vt(Mn,t),Vt(Fn,Fn.current),!0}function th(t,i,s){var l=t.stateNode;if(!l)throw Error(n(169));s?(t=eh(t,i,Br),l.__reactInternalMemoizedMergedChildContext=t,Gt(Fn),Gt(Mn),Vt(Mn,t)):Gt(Fn),Vt(Fn,s)}var Wi=null,Aa=!1,vu=!1;function nh(t){Wi===null?Wi=[t]:Wi.push(t)}function v0(t){Aa=!0,nh(t)}function _r(){if(!vu&&Wi!==null){vu=!0;var t=0,i=ct;try{var s=Wi;for(ct=1;t<s.length;t++){var l=s[t];do l=l(!0);while(l!==null)}Wi=null,Aa=!1}catch(c){throw Wi!==null&&(Wi=Wi.slice(t+1)),oa(j,_r),c}finally{ct=i,vu=!1}}return null}var xs=[],ys=0,Ca=null,Ra=0,ti=[],ni=0,zr=null,Xi=1,ji="";function Vr(t,i){xs[ys++]=Ra,xs[ys++]=Ca,Ca=t,Ra=i}function ih(t,i,s){ti[ni++]=Xi,ti[ni++]=ji,ti[ni++]=zr,zr=t;var l=Xi;t=ji;var c=32-Ge(l)-1;l&=~(1<<c),s+=1;var h=32-Ge(i)+c;if(30<h){var E=c-c%5;h=(l&(1<<E)-1).toString(32),l>>=E,c-=E,Xi=1<<32-Ge(i)+c|s<<c|l,ji=h+t}else Xi=1<<h|s<<c|l,ji=t}function xu(t){t.return!==null&&(Vr(t,1),ih(t,1,0))}function yu(t){for(;t===Ca;)Ca=xs[--ys],xs[ys]=null,Ra=xs[--ys],xs[ys]=null;for(;t===zr;)zr=ti[--ni],ti[ni]=null,ji=ti[--ni],ti[ni]=null,Xi=ti[--ni],ti[ni]=null}var Yn=null,qn=null,Wt=!1,hi=null;function rh(t,i){var s=oi(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=t,i=t.deletions,i===null?(t.deletions=[s],t.flags|=16):i.push(s)}function sh(t,i){switch(t.tag){case 5:var s=t.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Yn=t,qn=pr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Yn=t,qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=zr!==null?{id:Xi,overflow:ji}:null,t.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=oi(18,null,null,0),s.stateNode=i,s.return=t,t.child=s,Yn=t,qn=null,!0):!1;default:return!1}}function Su(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Mu(t){if(Wt){var i=qn;if(i){var s=i;if(!sh(t,i)){if(Su(t))throw Error(n(418));i=pr(s.nextSibling);var l=Yn;i&&sh(t,i)?rh(l,s):(t.flags=t.flags&-4097|2,Wt=!1,Yn=t)}}else{if(Su(t))throw Error(n(418));t.flags=t.flags&-4097|2,Wt=!1,Yn=t}}}function oh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Yn=t}function ba(t){if(t!==Yn)return!1;if(!Wt)return oh(t),Wt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!hu(t.type,t.memoizedProps)),i&&(i=qn)){if(Su(t))throw ah(),Error(n(418));for(;i;)rh(t,i),i=pr(i.nextSibling)}if(oh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(i===0){qn=pr(t.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}t=t.nextSibling}qn=null}}else qn=Yn?pr(t.stateNode.nextSibling):null;return!0}function ah(){for(var t=qn;t;)t=pr(t.nextSibling)}function Ss(){qn=Yn=null,Wt=!1}function Eu(t){hi===null?hi=[t]:hi.push(t)}var x0=P.ReactCurrentBatchConfig;function So(t,i,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(n(309));var l=s.stateNode}if(!l)throw Error(n(147,t));var c=l,h=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(E){var U=c.refs;E===null?delete U[h]:U[h]=E},i._stringRef=h,i)}if(typeof t!="string")throw Error(n(284));if(!s._owner)throw Error(n(290,t))}return t}function Pa(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function lh(t){var i=t._init;return i(t._payload)}function uh(t){function i(Z,G){if(t){var ee=Z.deletions;ee===null?(Z.deletions=[G],Z.flags|=16):ee.push(G)}}function s(Z,G){if(!t)return null;for(;G!==null;)i(Z,G),G=G.sibling;return null}function l(Z,G){for(Z=new Map;G!==null;)G.key!==null?Z.set(G.key,G):Z.set(G.index,G),G=G.sibling;return Z}function c(Z,G){return Z=Tr(Z,G),Z.index=0,Z.sibling=null,Z}function h(Z,G,ee){return Z.index=ee,t?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<G?(Z.flags|=2,G):ee):(Z.flags|=2,G)):(Z.flags|=1048576,G)}function E(Z){return t&&Z.alternate===null&&(Z.flags|=2),Z}function U(Z,G,ee,be){return G===null||G.tag!==6?(G=pc(ee,Z.mode,be),G.return=Z,G):(G=c(G,ee),G.return=Z,G)}function B(Z,G,ee,be){var Je=ee.type;return Je===O?Te(Z,G,ee.props.children,be,ee.key):G!==null&&(G.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===se&&lh(Je)===G.type)?(be=c(G,ee.props),be.ref=So(Z,G,ee),be.return=Z,be):(be=el(ee.type,ee.key,ee.props,null,Z.mode,be),be.ref=So(Z,G,ee),be.return=Z,be)}function re(Z,G,ee,be){return G===null||G.tag!==4||G.stateNode.containerInfo!==ee.containerInfo||G.stateNode.implementation!==ee.implementation?(G=mc(ee,Z.mode,be),G.return=Z,G):(G=c(G,ee.children||[]),G.return=Z,G)}function Te(Z,G,ee,be,Je){return G===null||G.tag!==7?(G=$r(ee,Z.mode,be,Je),G.return=Z,G):(G=c(G,ee),G.return=Z,G)}function Ce(Z,G,ee){if(typeof G=="string"&&G!==""||typeof G=="number")return G=pc(""+G,Z.mode,ee),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case N:return ee=el(G.type,G.key,G.props,null,Z.mode,ee),ee.ref=So(Z,null,G),ee.return=Z,ee;case I:return G=mc(G,Z.mode,ee),G.return=Z,G;case se:var be=G._init;return Ce(Z,be(G._payload),ee)}if(gt(G)||me(G))return G=$r(G,Z.mode,ee,null),G.return=Z,G;Pa(Z,G)}return null}function Ee(Z,G,ee,be){var Je=G!==null?G.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Je!==null?null:U(Z,G,""+ee,be);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:return ee.key===Je?B(Z,G,ee,be):null;case I:return ee.key===Je?re(Z,G,ee,be):null;case se:return Je=ee._init,Ee(Z,G,Je(ee._payload),be)}if(gt(ee)||me(ee))return Je!==null?null:Te(Z,G,ee,be,null);Pa(Z,ee)}return null}function Ve(Z,G,ee,be,Je){if(typeof be=="string"&&be!==""||typeof be=="number")return Z=Z.get(ee)||null,U(G,Z,""+be,Je);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case N:return Z=Z.get(be.key===null?ee:be.key)||null,B(G,Z,be,Je);case I:return Z=Z.get(be.key===null?ee:be.key)||null,re(G,Z,be,Je);case se:var tt=be._init;return Ve(Z,G,ee,tt(be._payload),Je)}if(gt(be)||me(be))return Z=Z.get(ee)||null,Te(G,Z,be,Je,null);Pa(G,be)}return null}function $e(Z,G,ee,be){for(var Je=null,tt=null,nt=G,lt=G=0,pn=null;nt!==null&&lt<ee.length;lt++){nt.index>lt?(pn=nt,nt=null):pn=nt.sibling;var bt=Ee(Z,nt,ee[lt],be);if(bt===null){nt===null&&(nt=pn);break}t&&nt&&bt.alternate===null&&i(Z,nt),G=h(bt,G,lt),tt===null?Je=bt:tt.sibling=bt,tt=bt,nt=pn}if(lt===ee.length)return s(Z,nt),Wt&&Vr(Z,lt),Je;if(nt===null){for(;lt<ee.length;lt++)nt=Ce(Z,ee[lt],be),nt!==null&&(G=h(nt,G,lt),tt===null?Je=nt:tt.sibling=nt,tt=nt);return Wt&&Vr(Z,lt),Je}for(nt=l(Z,nt);lt<ee.length;lt++)pn=Ve(nt,Z,lt,ee[lt],be),pn!==null&&(t&&pn.alternate!==null&&nt.delete(pn.key===null?lt:pn.key),G=h(pn,G,lt),tt===null?Je=pn:tt.sibling=pn,tt=pn);return t&&nt.forEach(function(Ar){return i(Z,Ar)}),Wt&&Vr(Z,lt),Je}function Ke(Z,G,ee,be){var Je=me(ee);if(typeof Je!="function")throw Error(n(150));if(ee=Je.call(ee),ee==null)throw Error(n(151));for(var tt=Je=null,nt=G,lt=G=0,pn=null,bt=ee.next();nt!==null&&!bt.done;lt++,bt=ee.next()){nt.index>lt?(pn=nt,nt=null):pn=nt.sibling;var Ar=Ee(Z,nt,bt.value,be);if(Ar===null){nt===null&&(nt=pn);break}t&&nt&&Ar.alternate===null&&i(Z,nt),G=h(Ar,G,lt),tt===null?Je=Ar:tt.sibling=Ar,tt=Ar,nt=pn}if(bt.done)return s(Z,nt),Wt&&Vr(Z,lt),Je;if(nt===null){for(;!bt.done;lt++,bt=ee.next())bt=Ce(Z,bt.value,be),bt!==null&&(G=h(bt,G,lt),tt===null?Je=bt:tt.sibling=bt,tt=bt);return Wt&&Vr(Z,lt),Je}for(nt=l(Z,nt);!bt.done;lt++,bt=ee.next())bt=Ve(nt,Z,lt,bt.value,be),bt!==null&&(t&&bt.alternate!==null&&nt.delete(bt.key===null?lt:bt.key),G=h(bt,G,lt),tt===null?Je=bt:tt.sibling=bt,tt=bt);return t&&nt.forEach(function(J0){return i(Z,J0)}),Wt&&Vr(Z,lt),Je}function Qt(Z,G,ee,be){if(typeof ee=="object"&&ee!==null&&ee.type===O&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case N:e:{for(var Je=ee.key,tt=G;tt!==null;){if(tt.key===Je){if(Je=ee.type,Je===O){if(tt.tag===7){s(Z,tt.sibling),G=c(tt,ee.props.children),G.return=Z,Z=G;break e}}else if(tt.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===se&&lh(Je)===tt.type){s(Z,tt.sibling),G=c(tt,ee.props),G.ref=So(Z,tt,ee),G.return=Z,Z=G;break e}s(Z,tt);break}else i(Z,tt);tt=tt.sibling}ee.type===O?(G=$r(ee.props.children,Z.mode,be,ee.key),G.return=Z,Z=G):(be=el(ee.type,ee.key,ee.props,null,Z.mode,be),be.ref=So(Z,G,ee),be.return=Z,Z=be)}return E(Z);case I:e:{for(tt=ee.key;G!==null;){if(G.key===tt)if(G.tag===4&&G.stateNode.containerInfo===ee.containerInfo&&G.stateNode.implementation===ee.implementation){s(Z,G.sibling),G=c(G,ee.children||[]),G.return=Z,Z=G;break e}else{s(Z,G);break}else i(Z,G);G=G.sibling}G=mc(ee,Z.mode,be),G.return=Z,Z=G}return E(Z);case se:return tt=ee._init,Qt(Z,G,tt(ee._payload),be)}if(gt(ee))return $e(Z,G,ee,be);if(me(ee))return Ke(Z,G,ee,be);Pa(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,G!==null&&G.tag===6?(s(Z,G.sibling),G=c(G,ee),G.return=Z,Z=G):(s(Z,G),G=pc(ee,Z.mode,be),G.return=Z,Z=G),E(Z)):s(Z,G)}return Qt}var Ms=uh(!0),ch=uh(!1),La=mr(null),Da=null,Es=null,wu=null;function Tu(){wu=Es=Da=null}function Au(t){var i=La.current;Gt(La),t._currentValue=i}function Cu(t,i,s){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===s)break;t=t.return}}function ws(t,i){Da=t,wu=Es=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(kn=!0),t.firstContext=null)}function ii(t){var i=t._currentValue;if(wu!==t)if(t={context:t,memoizedValue:i,next:null},Es===null){if(Da===null)throw Error(n(308));Es=t,Da.dependencies={lanes:0,firstContext:t}}else Es=Es.next=t;return i}var Hr=null;function Ru(t){Hr===null?Hr=[t]:Hr.push(t)}function fh(t,i,s,l){var c=i.interleaved;return c===null?(s.next=s,Ru(i)):(s.next=c.next,c.next=s),i.interleaved=s,Yi(t,l)}function Yi(t,i){t.lanes|=i;var s=t.alternate;for(s!==null&&(s.lanes|=i),s=t,t=t.return;t!==null;)t.childLanes|=i,s=t.alternate,s!==null&&(s.childLanes|=i),s=t,t=t.return;return s.tag===3?s.stateNode:null}var vr=!1;function bu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function qi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function xr(t,i,s){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Tt&2)!==0){var c=l.pending;return c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i,Yi(t,s)}return c=l.interleaved,c===null?(i.next=i,Ru(l)):(i.next=c.next,c.next=i),l.interleaved=i,Yi(t,s)}function Na(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Nt(t,s)}}function hh(t,i){var s=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var c=null,h=null;if(s=s.firstBaseUpdate,s!==null){do{var E={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};h===null?c=h=E:h=h.next=E,s=s.next}while(s!==null);h===null?c=h=i:h=h.next=i}else c=h=i;s={baseState:l.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:l.shared,effects:l.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}function Ia(t,i,s,l){var c=t.updateQueue;vr=!1;var h=c.firstBaseUpdate,E=c.lastBaseUpdate,U=c.shared.pending;if(U!==null){c.shared.pending=null;var B=U,re=B.next;B.next=null,E===null?h=re:E.next=re,E=B;var Te=t.alternate;Te!==null&&(Te=Te.updateQueue,U=Te.lastBaseUpdate,U!==E&&(U===null?Te.firstBaseUpdate=re:U.next=re,Te.lastBaseUpdate=B))}if(h!==null){var Ce=c.baseState;E=0,Te=re=B=null,U=h;do{var Ee=U.lane,Ve=U.eventTime;if((l&Ee)===Ee){Te!==null&&(Te=Te.next={eventTime:Ve,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var $e=t,Ke=U;switch(Ee=i,Ve=s,Ke.tag){case 1:if($e=Ke.payload,typeof $e=="function"){Ce=$e.call(Ve,Ce,Ee);break e}Ce=$e;break e;case 3:$e.flags=$e.flags&-65537|128;case 0:if($e=Ke.payload,Ee=typeof $e=="function"?$e.call(Ve,Ce,Ee):$e,Ee==null)break e;Ce=ae({},Ce,Ee);break e;case 2:vr=!0}}U.callback!==null&&U.lane!==0&&(t.flags|=64,Ee=c.effects,Ee===null?c.effects=[U]:Ee.push(U))}else Ve={eventTime:Ve,lane:Ee,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Te===null?(re=Te=Ve,B=Ce):Te=Te.next=Ve,E|=Ee;if(U=U.next,U===null){if(U=c.shared.pending,U===null)break;Ee=U,U=Ee.next,Ee.next=null,c.lastBaseUpdate=Ee,c.shared.pending=null}}while(!0);if(Te===null&&(B=Ce),c.baseState=B,c.firstBaseUpdate=re,c.lastBaseUpdate=Te,i=c.shared.interleaved,i!==null){c=i;do E|=c.lane,c=c.next;while(c!==i)}else h===null&&(c.shared.lanes=0);Xr|=E,t.lanes=E,t.memoizedState=Ce}}function ph(t,i,s){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],c=l.callback;if(c!==null){if(l.callback=null,l=s,typeof c!="function")throw Error(n(191,c));c.call(l)}}}var Mo={},Ri=mr(Mo),Eo=mr(Mo),wo=mr(Mo);function Gr(t){if(t===Mo)throw Error(n(174));return t}function Pu(t,i){switch(Vt(wo,i),Vt(Eo,t),Vt(Ri,Mo),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:J(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=J(i,t)}Gt(Ri),Vt(Ri,i)}function Ts(){Gt(Ri),Gt(Eo),Gt(wo)}function mh(t){Gr(wo.current);var i=Gr(Ri.current),s=J(i,t.type);i!==s&&(Vt(Eo,t),Vt(Ri,s))}function Lu(t){Eo.current===t&&(Gt(Ri),Gt(Eo))}var Yt=mr(0);function Ua(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Du=[];function Nu(){for(var t=0;t<Du.length;t++)Du[t]._workInProgressVersionPrimary=null;Du.length=0}var Fa=P.ReactCurrentDispatcher,Iu=P.ReactCurrentBatchConfig,Wr=0,qt=null,sn=null,dn=null,Oa=!1,To=!1,Ao=0,y0=0;function En(){throw Error(n(321))}function Uu(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!di(t[s],i[s]))return!1;return!0}function Fu(t,i,s,l,c,h){if(Wr=h,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Fa.current=t===null||t.memoizedState===null?w0:T0,t=s(l,c),To){h=0;do{if(To=!1,Ao=0,25<=h)throw Error(n(301));h+=1,dn=sn=null,i.updateQueue=null,Fa.current=A0,t=s(l,c)}while(To)}if(Fa.current=za,i=sn!==null&&sn.next!==null,Wr=0,dn=sn=qt=null,Oa=!1,i)throw Error(n(300));return t}function Ou(){var t=Ao!==0;return Ao=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?qt.memoizedState=dn=t:dn=dn.next=t,dn}function ri(){if(sn===null){var t=qt.alternate;t=t!==null?t.memoizedState:null}else t=sn.next;var i=dn===null?qt.memoizedState:dn.next;if(i!==null)dn=i,sn=t;else{if(t===null)throw Error(n(310));sn=t,t={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?qt.memoizedState=dn=t:dn=dn.next=t}return dn}function Co(t,i){return typeof i=="function"?i(t):i}function ku(t){var i=ri(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=sn,c=l.baseQueue,h=s.pending;if(h!==null){if(c!==null){var E=c.next;c.next=h.next,h.next=E}l.baseQueue=c=h,s.pending=null}if(c!==null){h=c.next,l=l.baseState;var U=E=null,B=null,re=h;do{var Te=re.lane;if((Wr&Te)===Te)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),l=re.hasEagerState?re.eagerState:t(l,re.action);else{var Ce={lane:Te,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(U=B=Ce,E=l):B=B.next=Ce,qt.lanes|=Te,Xr|=Te}re=re.next}while(re!==null&&re!==h);B===null?E=l:B.next=U,di(l,i.memoizedState)||(kn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=B,s.lastRenderedState=l}if(t=s.interleaved,t!==null){c=t;do h=c.lane,qt.lanes|=h,Xr|=h,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function Bu(t){var i=ri(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=s.dispatch,c=s.pending,h=i.memoizedState;if(c!==null){s.pending=null;var E=c=c.next;do h=t(h,E.action),E=E.next;while(E!==c);di(h,i.memoizedState)||(kn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),s.lastRenderedState=h}return[h,l]}function gh(){}function _h(t,i){var s=qt,l=ri(),c=i(),h=!di(l.memoizedState,c);if(h&&(l.memoizedState=c,kn=!0),l=l.queue,zu(yh.bind(null,s,l,t),[t]),l.getSnapshot!==i||h||dn!==null&&dn.memoizedState.tag&1){if(s.flags|=2048,Ro(9,xh.bind(null,s,l,c,i),void 0,null),hn===null)throw Error(n(349));(Wr&30)!==0||vh(s,i,c)}return c}function vh(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function xh(t,i,s,l){i.value=s,i.getSnapshot=l,Sh(i)&&Mh(t)}function yh(t,i,s){return s(function(){Sh(i)&&Mh(t)})}function Sh(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!di(t,s)}catch{return!0}}function Mh(t){var i=Yi(t,1);i!==null&&_i(i,t,1,-1)}function Eh(t){var i=bi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Co,lastRenderedState:t},i.queue=t,t=t.dispatch=E0.bind(null,qt,t),[i.memoizedState,t]}function Ro(t,i,s,l){return t={tag:t,create:i,destroy:s,deps:l,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=t.next=t):(s=i.lastEffect,s===null?i.lastEffect=t.next=t:(l=s.next,s.next=t,t.next=l,i.lastEffect=t)),t}function wh(){return ri().memoizedState}function ka(t,i,s,l){var c=bi();qt.flags|=t,c.memoizedState=Ro(1|i,s,void 0,l===void 0?null:l)}function Ba(t,i,s,l){var c=ri();l=l===void 0?null:l;var h=void 0;if(sn!==null){var E=sn.memoizedState;if(h=E.destroy,l!==null&&Uu(l,E.deps)){c.memoizedState=Ro(i,s,h,l);return}}qt.flags|=t,c.memoizedState=Ro(1|i,s,h,l)}function Th(t,i){return ka(8390656,8,t,i)}function zu(t,i){return Ba(2048,8,t,i)}function Ah(t,i){return Ba(4,2,t,i)}function Ch(t,i){return Ba(4,4,t,i)}function Rh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function bh(t,i,s){return s=s!=null?s.concat([t]):null,Ba(4,4,Rh.bind(null,i,t),s)}function Vu(){}function Ph(t,i){var s=ri();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Uu(i,l[1])?l[0]:(s.memoizedState=[t,i],t)}function Lh(t,i){var s=ri();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&Uu(i,l[1])?l[0]:(t=t(),s.memoizedState=[t,i],t)}function Dh(t,i,s){return(Wr&21)===0?(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=s):(di(s,i)||(s=Sn(),qt.lanes|=s,Xr|=s,t.baseState=!0),i)}function S0(t,i){var s=ct;ct=s!==0&&4>s?s:4,t(!0);var l=Iu.transition;Iu.transition={};try{t(!1),i()}finally{ct=s,Iu.transition=l}}function Nh(){return ri().memoizedState}function M0(t,i,s){var l=Er(t);if(s={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null},Ih(t))Uh(i,s);else if(s=fh(t,i,s,l),s!==null){var c=Nn();_i(s,t,l,c),Fh(s,i,l)}}function E0(t,i,s){var l=Er(t),c={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null};if(Ih(t))Uh(i,c);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var E=i.lastRenderedState,U=h(E,s);if(c.hasEagerState=!0,c.eagerState=U,di(U,E)){var B=i.interleaved;B===null?(c.next=c,Ru(i)):(c.next=B.next,B.next=c),i.interleaved=c;return}}catch{}finally{}s=fh(t,i,c,l),s!==null&&(c=Nn(),_i(s,t,l,c),Fh(s,i,l))}}function Ih(t){var i=t.alternate;return t===qt||i!==null&&i===qt}function Uh(t,i){To=Oa=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function Fh(t,i,s){if((s&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Nt(t,s)}}var za={readContext:ii,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},w0={readContext:ii,useCallback:function(t,i){return bi().memoizedState=[t,i===void 0?null:i],t},useContext:ii,useEffect:Th,useImperativeHandle:function(t,i,s){return s=s!=null?s.concat([t]):null,ka(4194308,4,Rh.bind(null,i,t),s)},useLayoutEffect:function(t,i){return ka(4194308,4,t,i)},useInsertionEffect:function(t,i){return ka(4,2,t,i)},useMemo:function(t,i){var s=bi();return i=i===void 0?null:i,t=t(),s.memoizedState=[t,i],t},useReducer:function(t,i,s){var l=bi();return i=s!==void 0?s(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=M0.bind(null,qt,t),[l.memoizedState,t]},useRef:function(t){var i=bi();return t={current:t},i.memoizedState=t},useState:Eh,useDebugValue:Vu,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=Eh(!1),i=t[0];return t=S0.bind(null,t[1]),bi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,s){var l=qt,c=bi();if(Wt){if(s===void 0)throw Error(n(407));s=s()}else{if(s=i(),hn===null)throw Error(n(349));(Wr&30)!==0||vh(l,i,s)}c.memoizedState=s;var h={value:s,getSnapshot:i};return c.queue=h,Th(yh.bind(null,l,h,t),[t]),l.flags|=2048,Ro(9,xh.bind(null,l,h,s,i),void 0,null),s},useId:function(){var t=bi(),i=hn.identifierPrefix;if(Wt){var s=ji,l=Xi;s=(l&~(1<<32-Ge(l)-1)).toString(32)+s,i=":"+i+"R"+s,s=Ao++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=y0++,i=":"+i+"r"+s.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},T0={readContext:ii,useCallback:Ph,useContext:ii,useEffect:zu,useImperativeHandle:bh,useInsertionEffect:Ah,useLayoutEffect:Ch,useMemo:Lh,useReducer:ku,useRef:wh,useState:function(){return ku(Co)},useDebugValue:Vu,useDeferredValue:function(t){var i=ri();return Dh(i,sn.memoizedState,t)},useTransition:function(){var t=ku(Co)[0],i=ri().memoizedState;return[t,i]},useMutableSource:gh,useSyncExternalStore:_h,useId:Nh,unstable_isNewReconciler:!1},A0={readContext:ii,useCallback:Ph,useContext:ii,useEffect:zu,useImperativeHandle:bh,useInsertionEffect:Ah,useLayoutEffect:Ch,useMemo:Lh,useReducer:Bu,useRef:wh,useState:function(){return Bu(Co)},useDebugValue:Vu,useDeferredValue:function(t){var i=ri();return sn===null?i.memoizedState=t:Dh(i,sn.memoizedState,t)},useTransition:function(){var t=Bu(Co)[0],i=ri().memoizedState;return[t,i]},useMutableSource:gh,useSyncExternalStore:_h,useId:Nh,unstable_isNewReconciler:!1};function pi(t,i){if(t&&t.defaultProps){i=ae({},i),t=t.defaultProps;for(var s in t)i[s]===void 0&&(i[s]=t[s]);return i}return i}function Hu(t,i,s,l){i=t.memoizedState,s=s(l,i),s=s==null?i:ae({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Va={isMounted:function(t){return(t=t._reactInternals)?ei(t)===t:!1},enqueueSetState:function(t,i,s){t=t._reactInternals;var l=Nn(),c=Er(t),h=qi(l,c);h.payload=i,s!=null&&(h.callback=s),i=xr(t,h,c),i!==null&&(_i(i,t,c,l),Na(i,t,c))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var l=Nn(),c=Er(t),h=qi(l,c);h.tag=1,h.payload=i,s!=null&&(h.callback=s),i=xr(t,h,c),i!==null&&(_i(i,t,c,l),Na(i,t,c))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=Nn(),l=Er(t),c=qi(s,l);c.tag=2,i!=null&&(c.callback=i),i=xr(t,c,l),i!==null&&(_i(i,t,l,s),Na(i,t,l))}};function Oh(t,i,s,l,c,h,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,E):i.prototype&&i.prototype.isPureReactComponent?!po(s,l)||!po(c,h):!0}function kh(t,i,s){var l=!1,c=gr,h=i.contextType;return typeof h=="object"&&h!==null?h=ii(h):(c=On(i)?Br:Mn.current,l=i.contextTypes,h=(l=l!=null)?vs(t,c):gr),i=new i(s,h),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Va,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=h),i}function Bh(t,i,s,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==t&&Va.enqueueReplaceState(i,i.state,null)}function Gu(t,i,s,l){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},bu(t);var h=i.contextType;typeof h=="object"&&h!==null?c.context=ii(h):(h=On(i)?Br:Mn.current,c.context=vs(t,h)),c.state=t.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(Hu(t,i,h,s),c.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(i=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),i!==c.state&&Va.enqueueReplaceState(c,c.state,null),Ia(t,s,c,l),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function As(t,i){try{var s="",l=i;do s+=Ze(l),l=l.return;while(l);var c=s}catch(h){c=`
Error generating stack: `+h.message+`
`+h.stack}return{value:t,source:i,stack:c,digest:null}}function Wu(t,i,s){return{value:t,source:null,stack:s??null,digest:i??null}}function Xu(t,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var C0=typeof WeakMap=="function"?WeakMap:Map;function zh(t,i,s){s=qi(-1,s),s.tag=3,s.payload={element:null};var l=i.value;return s.callback=function(){qa||(qa=!0,oc=l),Xu(t,i)},s}function Vh(t,i,s){s=qi(-1,s),s.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var c=i.value;s.payload=function(){return l(c)},s.callback=function(){Xu(t,i)}}var h=t.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(s.callback=function(){Xu(t,i),typeof l!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),s}function Hh(t,i,s){var l=t.pingCache;if(l===null){l=t.pingCache=new C0;var c=new Set;l.set(i,c)}else c=l.get(i),c===void 0&&(c=new Set,l.set(i,c));c.has(s)||(c.add(s),t=V0.bind(null,t,i,s),i.then(t,t))}function Gh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Wh(t,i,s,l,c){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=qi(-1,1),i.tag=2,xr(s,i,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var R0=P.ReactCurrentOwner,kn=!1;function Dn(t,i,s,l){i.child=t===null?ch(i,null,s,l):Ms(i,t.child,s,l)}function Xh(t,i,s,l,c){s=s.render;var h=i.ref;return ws(i,c),l=Fu(t,i,s,l,h,c),s=Ou(),t!==null&&!kn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,$i(t,i,c)):(Wt&&s&&xu(i),i.flags|=1,Dn(t,i,l,c),i.child)}function jh(t,i,s,l,c){if(t===null){var h=s.type;return typeof h=="function"&&!hc(h)&&h.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=h,Yh(t,i,h,l,c)):(t=el(s.type,null,l,i,i.mode,c),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,(t.lanes&c)===0){var E=h.memoizedProps;if(s=s.compare,s=s!==null?s:po,s(E,l)&&t.ref===i.ref)return $i(t,i,c)}return i.flags|=1,t=Tr(h,l),t.ref=i.ref,t.return=i,i.child=t}function Yh(t,i,s,l,c){if(t!==null){var h=t.memoizedProps;if(po(h,l)&&t.ref===i.ref)if(kn=!1,i.pendingProps=l=h,(t.lanes&c)!==0)(t.flags&131072)!==0&&(kn=!0);else return i.lanes=t.lanes,$i(t,i,c)}return ju(t,i,s,l,c)}function qh(t,i,s){var l=i.pendingProps,c=l.children,h=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Rs,$n),$n|=s;else{if((s&1073741824)===0)return t=h!==null?h.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Vt(Rs,$n),$n|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=h!==null?h.baseLanes:s,Vt(Rs,$n),$n|=l}else h!==null?(l=h.baseLanes|s,i.memoizedState=null):l=s,Vt(Rs,$n),$n|=l;return Dn(t,i,c,s),i.child}function $h(t,i){var s=i.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function ju(t,i,s,l,c){var h=On(s)?Br:Mn.current;return h=vs(i,h),ws(i,c),s=Fu(t,i,s,l,h,c),l=Ou(),t!==null&&!kn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,$i(t,i,c)):(Wt&&l&&xu(i),i.flags|=1,Dn(t,i,s,c),i.child)}function Kh(t,i,s,l,c){if(On(s)){var h=!0;Ta(i)}else h=!1;if(ws(i,c),i.stateNode===null)Ga(t,i),kh(i,s,l),Gu(i,s,l,c),l=!0;else if(t===null){var E=i.stateNode,U=i.memoizedProps;E.props=U;var B=E.context,re=s.contextType;typeof re=="object"&&re!==null?re=ii(re):(re=On(s)?Br:Mn.current,re=vs(i,re));var Te=s.getDerivedStateFromProps,Ce=typeof Te=="function"||typeof E.getSnapshotBeforeUpdate=="function";Ce||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==l||B!==re)&&Bh(i,E,l,re),vr=!1;var Ee=i.memoizedState;E.state=Ee,Ia(i,l,E,c),B=i.memoizedState,U!==l||Ee!==B||Fn.current||vr?(typeof Te=="function"&&(Hu(i,s,Te,l),B=i.memoizedState),(U=vr||Oh(i,s,U,l,Ee,B,re))?(Ce||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=B),E.props=l,E.state=B,E.context=re,l=U):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,dh(t,i),U=i.memoizedProps,re=i.type===i.elementType?U:pi(i.type,U),E.props=re,Ce=i.pendingProps,Ee=E.context,B=s.contextType,typeof B=="object"&&B!==null?B=ii(B):(B=On(s)?Br:Mn.current,B=vs(i,B));var Ve=s.getDerivedStateFromProps;(Te=typeof Ve=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==Ce||Ee!==B)&&Bh(i,E,l,B),vr=!1,Ee=i.memoizedState,E.state=Ee,Ia(i,l,E,c);var $e=i.memoizedState;U!==Ce||Ee!==$e||Fn.current||vr?(typeof Ve=="function"&&(Hu(i,s,Ve,l),$e=i.memoizedState),(re=vr||Oh(i,s,re,l,Ee,$e,B)||!1)?(Te||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,$e,B),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,$e,B)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||U===t.memoizedProps&&Ee===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&Ee===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=$e),E.props=l,E.state=$e,E.context=B,l=re):(typeof E.componentDidUpdate!="function"||U===t.memoizedProps&&Ee===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===t.memoizedProps&&Ee===t.memoizedState||(i.flags|=1024),l=!1)}return Yu(t,i,s,l,h,c)}function Yu(t,i,s,l,c,h){$h(t,i);var E=(i.flags&128)!==0;if(!l&&!E)return c&&th(i,s,!1),$i(t,i,h);l=i.stateNode,R0.current=i;var U=E&&typeof s.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&E?(i.child=Ms(i,t.child,null,h),i.child=Ms(i,null,U,h)):Dn(t,i,U,h),i.memoizedState=l.state,c&&th(i,s,!0),i.child}function Zh(t){var i=t.stateNode;i.pendingContext?Qd(t,i.pendingContext,i.pendingContext!==i.context):i.context&&Qd(t,i.context,!1),Pu(t,i.containerInfo)}function Jh(t,i,s,l,c){return Ss(),Eu(c),i.flags|=256,Dn(t,i,s,l),i.child}var qu={dehydrated:null,treeContext:null,retryLane:0};function $u(t){return{baseLanes:t,cachePool:null,transitions:null}}function Qh(t,i,s){var l=i.pendingProps,c=Yt.current,h=!1,E=(i.flags&128)!==0,U;if((U=E)||(U=t!==null&&t.memoizedState===null?!1:(c&2)!==0),U?(h=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),Vt(Yt,c&1),t===null)return Mu(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,t=l.fallback,h?(l=i.mode,h=i.child,E={mode:"hidden",children:E},(l&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=E):h=tl(E,l,0,null),t=$r(t,l,s,null),h.return=i,t.return=i,h.sibling=t,i.child=h,i.child.memoizedState=$u(s),i.memoizedState=qu,t):Ku(i,E));if(c=t.memoizedState,c!==null&&(U=c.dehydrated,U!==null))return b0(t,i,E,l,U,c,s);if(h){h=l.fallback,E=i.mode,c=t.child,U=c.sibling;var B={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==c?(l=i.child,l.childLanes=0,l.pendingProps=B,i.deletions=null):(l=Tr(c,B),l.subtreeFlags=c.subtreeFlags&14680064),U!==null?h=Tr(U,h):(h=$r(h,E,s,null),h.flags|=2),h.return=i,l.return=i,l.sibling=h,i.child=l,l=h,h=i.child,E=t.child.memoizedState,E=E===null?$u(s):{baseLanes:E.baseLanes|s,cachePool:null,transitions:E.transitions},h.memoizedState=E,h.childLanes=t.childLanes&~s,i.memoizedState=qu,l}return h=t.child,t=h.sibling,l=Tr(h,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=s),l.return=i,l.sibling=null,t!==null&&(s=i.deletions,s===null?(i.deletions=[t],i.flags|=16):s.push(t)),i.child=l,i.memoizedState=null,l}function Ku(t,i){return i=tl({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Ha(t,i,s,l){return l!==null&&Eu(l),Ms(i,t.child,null,s),t=Ku(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function b0(t,i,s,l,c,h,E){if(s)return i.flags&256?(i.flags&=-257,l=Wu(Error(n(422))),Ha(t,i,E,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(h=l.fallback,c=i.mode,l=tl({mode:"visible",children:l.children},c,0,null),h=$r(h,c,E,null),h.flags|=2,l.return=i,h.return=i,l.sibling=h,i.child=l,(i.mode&1)!==0&&Ms(i,t.child,null,E),i.child.memoizedState=$u(E),i.memoizedState=qu,h);if((i.mode&1)===0)return Ha(t,i,E,null);if(c.data==="$!"){if(l=c.nextSibling&&c.nextSibling.dataset,l)var U=l.dgst;return l=U,h=Error(n(419)),l=Wu(h,l,void 0),Ha(t,i,E,l)}if(U=(E&t.childLanes)!==0,kn||U){if(l=hn,l!==null){switch(E&-E){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(l.suspendedLanes|E))!==0?0:c,c!==0&&c!==h.retryLane&&(h.retryLane=c,Yi(t,c),_i(l,t,c,-1))}return dc(),l=Wu(Error(n(421))),Ha(t,i,E,l)}return c.data==="$?"?(i.flags|=128,i.child=t.child,i=H0.bind(null,t),c._reactRetry=i,null):(t=h.treeContext,qn=pr(c.nextSibling),Yn=i,Wt=!0,hi=null,t!==null&&(ti[ni++]=Xi,ti[ni++]=ji,ti[ni++]=zr,Xi=t.id,ji=t.overflow,zr=i),i=Ku(i,l.children),i.flags|=4096,i)}function ep(t,i,s){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Cu(t.return,i,s)}function Zu(t,i,s,l,c){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:c}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=l,h.tail=s,h.tailMode=c)}function tp(t,i,s){var l=i.pendingProps,c=l.revealOrder,h=l.tail;if(Dn(t,i,l.children,s),l=Yt.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ep(t,s,i);else if(t.tag===19)ep(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Vt(Yt,l),(i.mode&1)===0)i.memoizedState=null;else switch(c){case"forwards":for(s=i.child,c=null;s!==null;)t=s.alternate,t!==null&&Ua(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=i.child,i.child=null):(c=s.sibling,s.sibling=null),Zu(i,!1,c,s,h);break;case"backwards":for(s=null,c=i.child,i.child=null;c!==null;){if(t=c.alternate,t!==null&&Ua(t)===null){i.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Zu(i,!0,s,null,h);break;case"together":Zu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ga(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function $i(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),Xr|=i.lanes,(s&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,s=Tr(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=Tr(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function P0(t,i,s){switch(i.tag){case 3:Zh(i),Ss();break;case 5:mh(i);break;case 1:On(i.type)&&Ta(i);break;case 4:Pu(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,c=i.memoizedProps.value;Vt(La,l._currentValue),l._currentValue=c;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Vt(Yt,Yt.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?Qh(t,i,s):(Vt(Yt,Yt.current&1),t=$i(t,i,s),t!==null?t.sibling:null);Vt(Yt,Yt.current&1);break;case 19:if(l=(s&i.childLanes)!==0,(t.flags&128)!==0){if(l)return tp(t,i,s);i.flags|=128}if(c=i.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vt(Yt,Yt.current),l)break;return null;case 22:case 23:return i.lanes=0,qh(t,i,s)}return $i(t,i,s)}var np,Ju,ip,rp;np=function(t,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Ju=function(){},ip=function(t,i,s,l){var c=t.memoizedProps;if(c!==l){t=i.stateNode,Gr(Ri.current);var h=null;switch(s){case"input":c=Et(t,c),l=Et(t,l),h=[];break;case"select":c=ae({},c,{value:void 0}),l=ae({},l,{value:void 0}),h=[];break;case"textarea":c=Xe(t,c),l=Xe(t,l),h=[];break;default:typeof c.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=Ma)}ze(s,l);var E;s=null;for(re in c)if(!l.hasOwnProperty(re)&&c.hasOwnProperty(re)&&c[re]!=null)if(re==="style"){var U=c[re];for(E in U)U.hasOwnProperty(E)&&(s||(s={}),s[E]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?h||(h=[]):(h=h||[]).push(re,null));for(re in l){var B=l[re];if(U=c?.[re],l.hasOwnProperty(re)&&B!==U&&(B!=null||U!=null))if(re==="style")if(U){for(E in U)!U.hasOwnProperty(E)||B&&B.hasOwnProperty(E)||(s||(s={}),s[E]="");for(E in B)B.hasOwnProperty(E)&&U[E]!==B[E]&&(s||(s={}),s[E]=B[E])}else s||(h||(h=[]),h.push(re,s)),s=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,U=U?U.__html:void 0,B!=null&&U!==B&&(h=h||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(h=h||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&Ht("scroll",t),h||U===B||(h=[])):(h=h||[]).push(re,B))}s&&(h=h||[]).push("style",s);var re=h;(i.updateQueue=re)&&(i.flags|=4)}},rp=function(t,i,s,l){s!==l&&(i.flags|=4)};function bo(t,i){if(!Wt)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function wn(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,l=0;if(i)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags&14680064,l|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags,l|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=l,t.childLanes=s,i}function L0(t,i,s){var l=i.pendingProps;switch(yu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(i),null;case 1:return On(i.type)&&wa(),wn(i),null;case 3:return l=i.stateNode,Ts(),Gt(Fn),Gt(Mn),Nu(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(ba(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hi!==null&&(uc(hi),hi=null))),Ju(t,i),wn(i),null;case 5:Lu(i);var c=Gr(wo.current);if(s=i.type,t!==null&&i.stateNode!=null)ip(t,i,s,l,c),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return wn(i),null}if(t=Gr(Ri.current),ba(i)){l=i.stateNode,s=i.type;var h=i.memoizedProps;switch(l[Ci]=i,l[xo]=h,t=(i.mode&1)!==0,s){case"dialog":Ht("cancel",l),Ht("close",l);break;case"iframe":case"object":case"embed":Ht("load",l);break;case"video":case"audio":for(c=0;c<go.length;c++)Ht(go[c],l);break;case"source":Ht("error",l);break;case"img":case"image":case"link":Ht("error",l),Ht("load",l);break;case"details":Ht("toggle",l);break;case"input":ue(l,h),Ht("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!h.multiple},Ht("invalid",l);break;case"textarea":b(l,h),Ht("invalid",l)}ze(s,h),c=null;for(var E in h)if(h.hasOwnProperty(E)){var U=h[E];E==="children"?typeof U=="string"?l.textContent!==U&&(h.suppressHydrationWarning!==!0&&Sa(l.textContent,U,t),c=["children",U]):typeof U=="number"&&l.textContent!==""+U&&(h.suppressHydrationWarning!==!0&&Sa(l.textContent,U,t),c=["children",""+U]):a.hasOwnProperty(E)&&U!=null&&E==="onScroll"&&Ht("scroll",l)}switch(s){case"input":at(l),k(l,h,!0);break;case"textarea":at(l),W(l);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(l.onclick=Ma)}l=c,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=pe(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=E.createElement(s,{is:l.is}):(t=E.createElement(s),s==="select"&&(E=t,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):t=E.createElementNS(t,s),t[Ci]=i,t[xo]=l,np(t,i,!1,!1),i.stateNode=t;e:{switch(E=Pe(s,l),s){case"dialog":Ht("cancel",t),Ht("close",t),c=l;break;case"iframe":case"object":case"embed":Ht("load",t),c=l;break;case"video":case"audio":for(c=0;c<go.length;c++)Ht(go[c],t);c=l;break;case"source":Ht("error",t),c=l;break;case"img":case"image":case"link":Ht("error",t),Ht("load",t),c=l;break;case"details":Ht("toggle",t),c=l;break;case"input":ue(t,l),c=Et(t,l),Ht("invalid",t);break;case"option":c=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},c=ae({},l,{value:void 0}),Ht("invalid",t);break;case"textarea":b(t,l),c=Xe(t,l),Ht("invalid",t);break;default:c=l}ze(s,c),U=c;for(h in U)if(U.hasOwnProperty(h)){var B=U[h];h==="style"?we(t,B):h==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&ye(t,B)):h==="children"?typeof B=="string"?(s!=="textarea"||B!=="")&&ge(t,B):typeof B=="number"&&ge(t,""+B):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(a.hasOwnProperty(h)?B!=null&&h==="onScroll"&&Ht("scroll",t):B!=null&&D(t,h,B,E))}switch(s){case"input":at(t),k(t,l,!1);break;case"textarea":at(t),W(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Ae(l.value));break;case"select":t.multiple=!!l.multiple,h=l.value,h!=null?yt(t,!!l.multiple,h,!1):l.defaultValue!=null&&yt(t,!!l.multiple,l.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=Ma)}switch(s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return wn(i),null;case 6:if(t&&i.stateNode!=null)rp(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(s=Gr(wo.current),Gr(Ri.current),ba(i)){if(l=i.stateNode,s=i.memoizedProps,l[Ci]=i,(h=l.nodeValue!==s)&&(t=Yn,t!==null))switch(t.tag){case 3:Sa(l.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Sa(l.nodeValue,s,(t.mode&1)!==0)}h&&(i.flags|=4)}else l=(s.nodeType===9?s:s.ownerDocument).createTextNode(l),l[Ci]=i,i.stateNode=l}return wn(i),null;case 13:if(Gt(Yt),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Wt&&qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)ah(),Ss(),i.flags|=98560,h=!1;else if(h=ba(i),l!==null&&l.dehydrated!==null){if(t===null){if(!h)throw Error(n(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(n(317));h[Ci]=i}else Ss(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;wn(i),h=!1}else hi!==null&&(uc(hi),hi=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Yt.current&1)!==0?on===0&&(on=3):dc())),i.updateQueue!==null&&(i.flags|=4),wn(i),null);case 4:return Ts(),Ju(t,i),t===null&&_o(i.stateNode.containerInfo),wn(i),null;case 10:return Au(i.type._context),wn(i),null;case 17:return On(i.type)&&wa(),wn(i),null;case 19:if(Gt(Yt),h=i.memoizedState,h===null)return wn(i),null;if(l=(i.flags&128)!==0,E=h.rendering,E===null)if(l)bo(h,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Ua(t),E!==null){for(i.flags|=128,bo(h,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=s,s=i.child;s!==null;)h=s,t=l,h.flags&=14680066,E=h.alternate,E===null?(h.childLanes=0,h.lanes=t,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=E.childLanes,h.lanes=E.lanes,h.child=E.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=E.memoizedProps,h.memoizedState=E.memoizedState,h.updateQueue=E.updateQueue,h.type=E.type,t=E.dependencies,h.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return Vt(Yt,Yt.current&1|2),i.child}t=t.sibling}h.tail!==null&&jt()>bs&&(i.flags|=128,l=!0,bo(h,!1),i.lanes=4194304)}else{if(!l)if(t=Ua(E),t!==null){if(i.flags|=128,l=!0,s=t.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),bo(h,!0),h.tail===null&&h.tailMode==="hidden"&&!E.alternate&&!Wt)return wn(i),null}else 2*jt()-h.renderingStartTime>bs&&s!==1073741824&&(i.flags|=128,l=!0,bo(h,!1),i.lanes=4194304);h.isBackwards?(E.sibling=i.child,i.child=E):(s=h.last,s!==null?s.sibling=E:i.child=E,h.last=E)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=jt(),i.sibling=null,s=Yt.current,Vt(Yt,l?s&1|2:s&1),i):(wn(i),null);case 22:case 23:return fc(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?($n&1073741824)!==0&&(wn(i),i.subtreeFlags&6&&(i.flags|=8192)):wn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function D0(t,i){switch(yu(i),i.tag){case 1:return On(i.type)&&wa(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Ts(),Gt(Fn),Gt(Mn),Nu(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Lu(i),null;case 13:if(Gt(Yt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));Ss()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Gt(Yt),null;case 4:return Ts(),null;case 10:return Au(i.type._context),null;case 22:case 23:return fc(),null;case 24:return null;default:return null}}var Wa=!1,Tn=!1,N0=typeof WeakSet=="function"?WeakSet:Set,je=null;function Cs(t,i){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(l){Kt(t,i,l)}else s.current=null}function Qu(t,i,s){try{s()}catch(l){Kt(t,i,l)}}var sp=!1;function I0(t,i){if(fu=ca,t=Od(),iu(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{s.nodeType,h.nodeType}catch{s=null;break e}var E=0,U=-1,B=-1,re=0,Te=0,Ce=t,Ee=null;t:for(;;){for(var Ve;Ce!==s||c!==0&&Ce.nodeType!==3||(U=E+c),Ce!==h||l!==0&&Ce.nodeType!==3||(B=E+l),Ce.nodeType===3&&(E+=Ce.nodeValue.length),(Ve=Ce.firstChild)!==null;)Ee=Ce,Ce=Ve;for(;;){if(Ce===t)break t;if(Ee===s&&++re===c&&(U=E),Ee===h&&++Te===l&&(B=E),(Ve=Ce.nextSibling)!==null)break;Ce=Ee,Ee=Ce.parentNode}Ce=Ve}s=U===-1||B===-1?null:{start:U,end:B}}else s=null}s=s||{start:0,end:0}}else s=null;for(du={focusedElem:t,selectionRange:s},ca=!1,je=i;je!==null;)if(i=je,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,je=t;else for(;je!==null;){i=je;try{var $e=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if($e!==null){var Ke=$e.memoizedProps,Qt=$e.memoizedState,Z=i.stateNode,G=Z.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:pi(i.type,Ke),Qt);Z.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(be){Kt(i,i.return,be)}if(t=i.sibling,t!==null){t.return=i.return,je=t;break}je=i.return}return $e=sp,sp=!1,$e}function Po(t,i,s){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var c=l=l.next;do{if((c.tag&t)===t){var h=c.destroy;c.destroy=void 0,h!==void 0&&Qu(i,s,h)}c=c.next}while(c!==l)}}function Xa(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var l=s.create;s.destroy=l()}s=s.next}while(s!==i)}}function ec(t){var i=t.ref;if(i!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof i=="function"?i(t):i.current=t}}function op(t){var i=t.alternate;i!==null&&(t.alternate=null,op(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Ci],delete i[xo],delete i[gu],delete i[g0],delete i[_0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ap(t){return t.tag===5||t.tag===3||t.tag===4}function lp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ap(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tc(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(t,i):s.insertBefore(t,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(t,s)):(i=s,i.appendChild(t)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=Ma));else if(l!==4&&(t=t.child,t!==null))for(tc(t,i,s),t=t.sibling;t!==null;)tc(t,i,s),t=t.sibling}function nc(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(nc(t,i,s),t=t.sibling;t!==null;)nc(t,i,s),t=t.sibling}var _n=null,mi=!1;function yr(t,i,s){for(s=s.child;s!==null;)up(t,i,s),s=s.sibling}function up(t,i,s){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(Be,s)}catch{}switch(s.tag){case 5:Tn||Cs(s,i);case 6:var l=_n,c=mi;_n=null,yr(t,i,s),_n=l,mi=c,_n!==null&&(mi?(t=_n,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):_n.removeChild(s.stateNode));break;case 18:_n!==null&&(mi?(t=_n,s=s.stateNode,t.nodeType===8?mu(t.parentNode,s):t.nodeType===1&&mu(t,s),ao(t)):mu(_n,s.stateNode));break;case 4:l=_n,c=mi,_n=s.stateNode.containerInfo,mi=!0,yr(t,i,s),_n=l,mi=c;break;case 0:case 11:case 14:case 15:if(!Tn&&(l=s.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){c=l=l.next;do{var h=c,E=h.destroy;h=h.tag,E!==void 0&&((h&2)!==0||(h&4)!==0)&&Qu(s,i,E),c=c.next}while(c!==l)}yr(t,i,s);break;case 1:if(!Tn&&(Cs(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=s.memoizedProps,l.state=s.memoizedState,l.componentWillUnmount()}catch(U){Kt(s,i,U)}yr(t,i,s);break;case 21:yr(t,i,s);break;case 22:s.mode&1?(Tn=(l=Tn)||s.memoizedState!==null,yr(t,i,s),Tn=l):yr(t,i,s);break;default:yr(t,i,s)}}function cp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new N0),i.forEach(function(l){var c=G0.bind(null,t,l);s.has(l)||(s.add(l),l.then(c,c))})}}function gi(t,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];try{var h=t,E=i,U=E;e:for(;U!==null;){switch(U.tag){case 5:_n=U.stateNode,mi=!1;break e;case 3:_n=U.stateNode.containerInfo,mi=!0;break e;case 4:_n=U.stateNode.containerInfo,mi=!0;break e}U=U.return}if(_n===null)throw Error(n(160));up(h,E,c),_n=null,mi=!1;var B=c.alternate;B!==null&&(B.return=null),c.return=null}catch(re){Kt(c,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)fp(i,t),i=i.sibling}function fp(t,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(gi(i,t),Pi(t),l&4){try{Po(3,t,t.return),Xa(3,t)}catch(Ke){Kt(t,t.return,Ke)}try{Po(5,t,t.return)}catch(Ke){Kt(t,t.return,Ke)}}break;case 1:gi(i,t),Pi(t),l&512&&s!==null&&Cs(s,s.return);break;case 5:if(gi(i,t),Pi(t),l&512&&s!==null&&Cs(s,s.return),t.flags&32){var c=t.stateNode;try{ge(c,"")}catch(Ke){Kt(t,t.return,Ke)}}if(l&4&&(c=t.stateNode,c!=null)){var h=t.memoizedProps,E=s!==null?s.memoizedProps:h,U=t.type,B=t.updateQueue;if(t.updateQueue=null,B!==null)try{U==="input"&&h.type==="radio"&&h.name!=null&&ut(c,h),Pe(U,E);var re=Pe(U,h);for(E=0;E<B.length;E+=2){var Te=B[E],Ce=B[E+1];Te==="style"?we(c,Ce):Te==="dangerouslySetInnerHTML"?ye(c,Ce):Te==="children"?ge(c,Ce):D(c,Te,Ce,re)}switch(U){case"input":Ot(c,h);break;case"textarea":M(c,h);break;case"select":var Ee=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!h.multiple;var Ve=h.value;Ve!=null?yt(c,!!h.multiple,Ve,!1):Ee!==!!h.multiple&&(h.defaultValue!=null?yt(c,!!h.multiple,h.defaultValue,!0):yt(c,!!h.multiple,h.multiple?[]:"",!1))}c[xo]=h}catch(Ke){Kt(t,t.return,Ke)}}break;case 6:if(gi(i,t),Pi(t),l&4){if(t.stateNode===null)throw Error(n(162));c=t.stateNode,h=t.memoizedProps;try{c.nodeValue=h}catch(Ke){Kt(t,t.return,Ke)}}break;case 3:if(gi(i,t),Pi(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{ao(i.containerInfo)}catch(Ke){Kt(t,t.return,Ke)}break;case 4:gi(i,t),Pi(t);break;case 13:gi(i,t),Pi(t),c=t.child,c.flags&8192&&(h=c.memoizedState!==null,c.stateNode.isHidden=h,!h||c.alternate!==null&&c.alternate.memoizedState!==null||(sc=jt())),l&4&&cp(t);break;case 22:if(Te=s!==null&&s.memoizedState!==null,t.mode&1?(Tn=(re=Tn)||Te,gi(i,t),Tn=re):gi(i,t),Pi(t),l&8192){if(re=t.memoizedState!==null,(t.stateNode.isHidden=re)&&!Te&&(t.mode&1)!==0)for(je=t,Te=t.child;Te!==null;){for(Ce=je=Te;je!==null;){switch(Ee=je,Ve=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:Po(4,Ee,Ee.return);break;case 1:Cs(Ee,Ee.return);var $e=Ee.stateNode;if(typeof $e.componentWillUnmount=="function"){l=Ee,s=Ee.return;try{i=l,$e.props=i.memoizedProps,$e.state=i.memoizedState,$e.componentWillUnmount()}catch(Ke){Kt(l,s,Ke)}}break;case 5:Cs(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){pp(Ce);continue}}Ve!==null?(Ve.return=Ee,je=Ve):pp(Ce)}Te=Te.sibling}e:for(Te=null,Ce=t;;){if(Ce.tag===5){if(Te===null){Te=Ce;try{c=Ce.stateNode,re?(h=c.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(U=Ce.stateNode,B=Ce.memoizedProps.style,E=B!=null&&B.hasOwnProperty("display")?B.display:null,U.style.display=_e("display",E))}catch(Ke){Kt(t,t.return,Ke)}}}else if(Ce.tag===6){if(Te===null)try{Ce.stateNode.nodeValue=re?"":Ce.memoizedProps}catch(Ke){Kt(t,t.return,Ke)}}else if((Ce.tag!==22&&Ce.tag!==23||Ce.memoizedState===null||Ce===t)&&Ce.child!==null){Ce.child.return=Ce,Ce=Ce.child;continue}if(Ce===t)break e;for(;Ce.sibling===null;){if(Ce.return===null||Ce.return===t)break e;Te===Ce&&(Te=null),Ce=Ce.return}Te===Ce&&(Te=null),Ce.sibling.return=Ce.return,Ce=Ce.sibling}}break;case 19:gi(i,t),Pi(t),l&4&&cp(t);break;case 21:break;default:gi(i,t),Pi(t)}}function Pi(t){var i=t.flags;if(i&2){try{e:{for(var s=t.return;s!==null;){if(ap(s)){var l=s;break e}s=s.return}throw Error(n(160))}switch(l.tag){case 5:var c=l.stateNode;l.flags&32&&(ge(c,""),l.flags&=-33);var h=lp(t);nc(t,h,c);break;case 3:case 4:var E=l.stateNode.containerInfo,U=lp(t);tc(t,U,E);break;default:throw Error(n(161))}}catch(B){Kt(t,t.return,B)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function U0(t,i,s){je=t,dp(t)}function dp(t,i,s){for(var l=(t.mode&1)!==0;je!==null;){var c=je,h=c.child;if(c.tag===22&&l){var E=c.memoizedState!==null||Wa;if(!E){var U=c.alternate,B=U!==null&&U.memoizedState!==null||Tn;U=Wa;var re=Tn;if(Wa=E,(Tn=B)&&!re)for(je=c;je!==null;)E=je,B=E.child,E.tag===22&&E.memoizedState!==null?mp(c):B!==null?(B.return=E,je=B):mp(c);for(;h!==null;)je=h,dp(h),h=h.sibling;je=c,Wa=U,Tn=re}hp(t)}else(c.subtreeFlags&8772)!==0&&h!==null?(h.return=c,je=h):hp(t)}}function hp(t){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Tn||Xa(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!Tn)if(s===null)l.componentDidMount();else{var c=i.elementType===i.type?s.memoizedProps:pi(i.type,s.memoizedProps);l.componentDidUpdate(c,s.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&ph(i,h,l);break;case 3:var E=i.updateQueue;if(E!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}ph(i,E,s)}break;case 5:var U=i.stateNode;if(s===null&&i.flags&4){s=U;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&s.focus();break;case"img":B.src&&(s.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var Te=re.memoizedState;if(Te!==null){var Ce=Te.dehydrated;Ce!==null&&ao(Ce)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}Tn||i.flags&512&&ec(i)}catch(Ee){Kt(i,i.return,Ee)}}if(i===t){je=null;break}if(s=i.sibling,s!==null){s.return=i.return,je=s;break}je=i.return}}function pp(t){for(;je!==null;){var i=je;if(i===t){je=null;break}var s=i.sibling;if(s!==null){s.return=i.return,je=s;break}je=i.return}}function mp(t){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{Xa(4,i)}catch(B){Kt(i,s,B)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var c=i.return;try{l.componentDidMount()}catch(B){Kt(i,c,B)}}var h=i.return;try{ec(i)}catch(B){Kt(i,h,B)}break;case 5:var E=i.return;try{ec(i)}catch(B){Kt(i,E,B)}}}catch(B){Kt(i,i.return,B)}if(i===t){je=null;break}var U=i.sibling;if(U!==null){U.return=i.return,je=U;break}je=i.return}}var F0=Math.ceil,ja=P.ReactCurrentDispatcher,ic=P.ReactCurrentOwner,si=P.ReactCurrentBatchConfig,Tt=0,hn=null,en=null,vn=0,$n=0,Rs=mr(0),on=0,Lo=null,Xr=0,Ya=0,rc=0,Do=null,Bn=null,sc=0,bs=1/0,Ki=null,qa=!1,oc=null,Sr=null,$a=!1,Mr=null,Ka=0,No=0,ac=null,Za=-1,Ja=0;function Nn(){return(Tt&6)!==0?jt():Za!==-1?Za:Za=jt()}function Er(t){return(t.mode&1)===0?1:(Tt&2)!==0&&vn!==0?vn&-vn:x0.transition!==null?(Ja===0&&(Ja=Sn()),Ja):(t=ct,t!==0||(t=window.event,t=t===void 0?16:_d(t.type)),t)}function _i(t,i,s,l){if(50<No)throw No=0,ac=null,Error(n(185));rn(t,s,l),((Tt&2)===0||t!==hn)&&(t===hn&&((Tt&2)===0&&(Ya|=s),on===4&&wr(t,vn)),zn(t,l),s===1&&Tt===0&&(i.mode&1)===0&&(bs=jt()+500,Aa&&_r()))}function zn(t,i){var s=t.callbackNode;Dt(t,i);var l=Rt(t,t===hn?vn:0);if(l===0)s!==null&&aa(s),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(s!=null&&aa(s),i===1)t.tag===0?v0(_p.bind(null,t)):nh(_p.bind(null,t)),p0(function(){(Tt&6)===0&&_r()}),s=null;else{switch(Ln(l)){case 1:s=j;break;case 4:s=le;break;case 16:s=ie;break;case 536870912:s=Fe;break;default:s=ie}s=Tp(s,gp.bind(null,t))}t.callbackPriority=i,t.callbackNode=s}}function gp(t,i){if(Za=-1,Ja=0,(Tt&6)!==0)throw Error(n(327));var s=t.callbackNode;if(Ps()&&t.callbackNode!==s)return null;var l=Rt(t,t===hn?vn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Qa(t,l);else{i=l;var c=Tt;Tt|=2;var h=xp();(hn!==t||vn!==i)&&(Ki=null,bs=jt()+500,Yr(t,i));do try{B0();break}catch(U){vp(t,U)}while(!0);Tu(),ja.current=h,Tt=c,en!==null?i=0:(hn=null,vn=0,i=on)}if(i!==0){if(i===2&&(c=vt(t),c!==0&&(l=c,i=lc(t,c))),i===1)throw s=Lo,Yr(t,0),wr(t,l),zn(t,jt()),s;if(i===6)wr(t,l);else{if(c=t.current.alternate,(l&30)===0&&!O0(c)&&(i=Qa(t,l),i===2&&(h=vt(t),h!==0&&(l=h,i=lc(t,h))),i===1))throw s=Lo,Yr(t,0),wr(t,l),zn(t,jt()),s;switch(t.finishedWork=c,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:qr(t,Bn,Ki);break;case 3:if(wr(t,l),(l&130023424)===l&&(i=sc+500-jt(),10<i)){if(Rt(t,0)!==0)break;if(c=t.suspendedLanes,(c&l)!==l){Nn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=pu(qr.bind(null,t,Bn,Ki),i);break}qr(t,Bn,Ki);break;case 4:if(wr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,c=-1;0<l;){var E=31-Ge(l);h=1<<E,E=i[E],E>c&&(c=E),l&=~h}if(l=c,l=jt()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*F0(l/1960))-l,10<l){t.timeoutHandle=pu(qr.bind(null,t,Bn,Ki),l);break}qr(t,Bn,Ki);break;case 5:qr(t,Bn,Ki);break;default:throw Error(n(329))}}}return zn(t,jt()),t.callbackNode===s?gp.bind(null,t):null}function lc(t,i){var s=Do;return t.current.memoizedState.isDehydrated&&(Yr(t,i).flags|=256),t=Qa(t,i),t!==2&&(i=Bn,Bn=s,i!==null&&uc(i)),t}function uc(t){Bn===null?Bn=t:Bn.push.apply(Bn,t)}function O0(t){for(var i=t;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var l=0;l<s.length;l++){var c=s[l],h=c.getSnapshot;c=c.value;try{if(!di(h(),c))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(t,i){for(i&=~rc,i&=~Ya,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var s=31-Ge(i),l=1<<s;t[s]=-1,i&=~l}}function _p(t){if((Tt&6)!==0)throw Error(n(327));Ps();var i=Rt(t,0);if((i&1)===0)return zn(t,jt()),null;var s=Qa(t,i);if(t.tag!==0&&s===2){var l=vt(t);l!==0&&(i=l,s=lc(t,l))}if(s===1)throw s=Lo,Yr(t,0),wr(t,i),zn(t,jt()),s;if(s===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,qr(t,Bn,Ki),zn(t,jt()),null}function cc(t,i){var s=Tt;Tt|=1;try{return t(i)}finally{Tt=s,Tt===0&&(bs=jt()+500,Aa&&_r())}}function jr(t){Mr!==null&&Mr.tag===0&&(Tt&6)===0&&Ps();var i=Tt;Tt|=1;var s=si.transition,l=ct;try{if(si.transition=null,ct=1,t)return t()}finally{ct=l,si.transition=s,Tt=i,(Tt&6)===0&&_r()}}function fc(){$n=Rs.current,Gt(Rs)}function Yr(t,i){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,h0(s)),en!==null)for(s=en.return;s!==null;){var l=s;switch(yu(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&wa();break;case 3:Ts(),Gt(Fn),Gt(Mn),Nu();break;case 5:Lu(l);break;case 4:Ts();break;case 13:Gt(Yt);break;case 19:Gt(Yt);break;case 10:Au(l.type._context);break;case 22:case 23:fc()}s=s.return}if(hn=t,en=t=Tr(t.current,null),vn=$n=i,on=0,Lo=null,rc=Ya=Xr=0,Bn=Do=null,Hr!==null){for(i=0;i<Hr.length;i++)if(s=Hr[i],l=s.interleaved,l!==null){s.interleaved=null;var c=l.next,h=s.pending;if(h!==null){var E=h.next;h.next=c,l.next=E}s.pending=l}Hr=null}return t}function vp(t,i){do{var s=en;try{if(Tu(),Fa.current=za,Oa){for(var l=qt.memoizedState;l!==null;){var c=l.queue;c!==null&&(c.pending=null),l=l.next}Oa=!1}if(Wr=0,dn=sn=qt=null,To=!1,Ao=0,ic.current=null,s===null||s.return===null){on=1,Lo=i,en=null;break}e:{var h=t,E=s.return,U=s,B=i;if(i=vn,U.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,Te=U,Ce=Te.tag;if((Te.mode&1)===0&&(Ce===0||Ce===11||Ce===15)){var Ee=Te.alternate;Ee?(Te.updateQueue=Ee.updateQueue,Te.memoizedState=Ee.memoizedState,Te.lanes=Ee.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var Ve=Gh(E);if(Ve!==null){Ve.flags&=-257,Wh(Ve,E,U,h,i),Ve.mode&1&&Hh(h,re,i),i=Ve,B=re;var $e=i.updateQueue;if($e===null){var Ke=new Set;Ke.add(B),i.updateQueue=Ke}else $e.add(B);break e}else{if((i&1)===0){Hh(h,re,i),dc();break e}B=Error(n(426))}}else if(Wt&&U.mode&1){var Qt=Gh(E);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),Wh(Qt,E,U,h,i),Eu(As(B,U));break e}}h=B=As(B,U),on!==4&&(on=2),Do===null?Do=[h]:Do.push(h),h=E;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var Z=zh(h,B,i);hh(h,Z);break e;case 1:U=B;var G=h.type,ee=h.stateNode;if((h.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Sr===null||!Sr.has(ee)))){h.flags|=65536,i&=-i,h.lanes|=i;var be=Vh(h,U,i);hh(h,be);break e}}h=h.return}while(h!==null)}Sp(s)}catch(Je){i=Je,en===s&&s!==null&&(en=s=s.return);continue}break}while(!0)}function xp(){var t=ja.current;return ja.current=za,t===null?za:t}function dc(){(on===0||on===3||on===2)&&(on=4),hn===null||(Xr&268435455)===0&&(Ya&268435455)===0||wr(hn,vn)}function Qa(t,i){var s=Tt;Tt|=2;var l=xp();(hn!==t||vn!==i)&&(Ki=null,Yr(t,i));do try{k0();break}catch(c){vp(t,c)}while(!0);if(Tu(),Tt=s,ja.current=l,en!==null)throw Error(n(261));return hn=null,vn=0,on}function k0(){for(;en!==null;)yp(en)}function B0(){for(;en!==null&&!Gl();)yp(en)}function yp(t){var i=wp(t.alternate,t,$n);t.memoizedProps=t.pendingProps,i===null?Sp(t):en=i,ic.current=null}function Sp(t){var i=t;do{var s=i.alternate;if(t=i.return,(i.flags&32768)===0){if(s=L0(s,i,$n),s!==null){en=s;return}}else{if(s=D0(s,i),s!==null){s.flags&=32767,en=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{on=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=t}while(i!==null);on===0&&(on=5)}function qr(t,i,s){var l=ct,c=si.transition;try{si.transition=null,ct=1,z0(t,i,s,l)}finally{si.transition=c,ct=l}return null}function z0(t,i,s,l){do Ps();while(Mr!==null);if((Tt&6)!==0)throw Error(n(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var h=s.lanes|s.childLanes;if(Or(t,h),t===hn&&(en=hn=null,vn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||$a||($a=!0,Tp(ie,function(){return Ps(),null})),h=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||h){h=si.transition,si.transition=null;var E=ct;ct=1;var U=Tt;Tt|=4,ic.current=null,I0(t,s),fp(s,t),o0(du),ca=!!fu,du=fu=null,t.current=s,U0(s),Wl(),Tt=U,ct=E,si.transition=h}else t.current=s;if($a&&($a=!1,Mr=t,Ka=c),h=t.pendingLanes,h===0&&(Sr=null),qe(s.stateNode),zn(t,jt()),i!==null)for(l=t.onRecoverableError,s=0;s<i.length;s++)c=i[s],l(c.value,{componentStack:c.stack,digest:c.digest});if(qa)throw qa=!1,t=oc,oc=null,t;return(Ka&1)!==0&&t.tag!==0&&Ps(),h=t.pendingLanes,(h&1)!==0?t===ac?No++:(No=0,ac=t):No=0,_r(),null}function Ps(){if(Mr!==null){var t=Ln(Ka),i=si.transition,s=ct;try{if(si.transition=null,ct=16>t?16:t,Mr===null)var l=!1;else{if(t=Mr,Mr=null,Ka=0,(Tt&6)!==0)throw Error(n(331));var c=Tt;for(Tt|=4,je=t.current;je!==null;){var h=je,E=h.child;if((je.flags&16)!==0){var U=h.deletions;if(U!==null){for(var B=0;B<U.length;B++){var re=U[B];for(je=re;je!==null;){var Te=je;switch(Te.tag){case 0:case 11:case 15:Po(8,Te,h)}var Ce=Te.child;if(Ce!==null)Ce.return=Te,je=Ce;else for(;je!==null;){Te=je;var Ee=Te.sibling,Ve=Te.return;if(op(Te),Te===re){je=null;break}if(Ee!==null){Ee.return=Ve,je=Ee;break}je=Ve}}}var $e=h.alternate;if($e!==null){var Ke=$e.child;if(Ke!==null){$e.child=null;do{var Qt=Ke.sibling;Ke.sibling=null,Ke=Qt}while(Ke!==null)}}je=h}}if((h.subtreeFlags&2064)!==0&&E!==null)E.return=h,je=E;else e:for(;je!==null;){if(h=je,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:Po(9,h,h.return)}var Z=h.sibling;if(Z!==null){Z.return=h.return,je=Z;break e}je=h.return}}var G=t.current;for(je=G;je!==null;){E=je;var ee=E.child;if((E.subtreeFlags&2064)!==0&&ee!==null)ee.return=E,je=ee;else e:for(E=G;je!==null;){if(U=je,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Xa(9,U)}}catch(Je){Kt(U,U.return,Je)}if(U===E){je=null;break e}var be=U.sibling;if(be!==null){be.return=U.return,je=be;break e}je=U.return}}if(Tt=c,_r(),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(Be,t)}catch{}l=!0}return l}finally{ct=s,si.transition=i}}return!1}function Mp(t,i,s){i=As(s,i),i=zh(t,i,1),t=xr(t,i,1),i=Nn(),t!==null&&(rn(t,1,i),zn(t,i))}function Kt(t,i,s){if(t.tag===3)Mp(t,t,s);else for(;i!==null;){if(i.tag===3){Mp(i,t,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Sr===null||!Sr.has(l))){t=As(s,t),t=Vh(i,t,1),i=xr(i,t,1),t=Nn(),i!==null&&(rn(i,1,t),zn(i,t));break}}i=i.return}}function V0(t,i,s){var l=t.pingCache;l!==null&&l.delete(i),i=Nn(),t.pingedLanes|=t.suspendedLanes&s,hn===t&&(vn&s)===s&&(on===4||on===3&&(vn&130023424)===vn&&500>jt()-sc?Yr(t,0):rc|=s),zn(t,i)}function Ep(t,i){i===0&&((t.mode&1)===0?i=1:(i=Bt,Bt<<=1,(Bt&130023424)===0&&(Bt=4194304)));var s=Nn();t=Yi(t,i),t!==null&&(rn(t,i,s),zn(t,s))}function H0(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),Ep(t,s)}function G0(t,i){var s=0;switch(t.tag){case 13:var l=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),Ep(t,s)}var wp;wp=function(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps||Fn.current)kn=!0;else{if((t.lanes&s)===0&&(i.flags&128)===0)return kn=!1,P0(t,i,s);kn=(t.flags&131072)!==0}else kn=!1,Wt&&(i.flags&1048576)!==0&&ih(i,Ra,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Ga(t,i),t=i.pendingProps;var c=vs(i,Mn.current);ws(i,s),c=Fu(null,i,l,t,c,s);var h=Ou();return i.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,On(l)?(h=!0,Ta(i)):h=!1,i.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,bu(i),c.updater=Va,i.stateNode=c,c._reactInternals=i,Gu(i,l,t,s),i=Yu(null,i,l,!0,h,s)):(i.tag=0,Wt&&h&&xu(i),Dn(null,i,c,s),i=i.child),i;case 16:l=i.elementType;e:{switch(Ga(t,i),t=i.pendingProps,c=l._init,l=c(l._payload),i.type=l,c=i.tag=X0(l),t=pi(l,t),c){case 0:i=ju(null,i,l,t,s);break e;case 1:i=Kh(null,i,l,t,s);break e;case 11:i=Xh(null,i,l,t,s);break e;case 14:i=jh(null,i,l,pi(l.type,t),s);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:pi(l,c),ju(t,i,l,c,s);case 1:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:pi(l,c),Kh(t,i,l,c,s);case 3:e:{if(Zh(i),t===null)throw Error(n(387));l=i.pendingProps,h=i.memoizedState,c=h.element,dh(t,i),Ia(i,l,null,s);var E=i.memoizedState;if(l=E.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){c=As(Error(n(423)),i),i=Jh(t,i,l,s,c);break e}else if(l!==c){c=As(Error(n(424)),i),i=Jh(t,i,l,s,c);break e}else for(qn=pr(i.stateNode.containerInfo.firstChild),Yn=i,Wt=!0,hi=null,s=ch(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(Ss(),l===c){i=$i(t,i,s);break e}Dn(t,i,l,s)}i=i.child}return i;case 5:return mh(i),t===null&&Mu(i),l=i.type,c=i.pendingProps,h=t!==null?t.memoizedProps:null,E=c.children,hu(l,c)?E=null:h!==null&&hu(l,h)&&(i.flags|=32),$h(t,i),Dn(t,i,E,s),i.child;case 6:return t===null&&Mu(i),null;case 13:return Qh(t,i,s);case 4:return Pu(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Ms(i,null,l,s):Dn(t,i,l,s),i.child;case 11:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:pi(l,c),Xh(t,i,l,c,s);case 7:return Dn(t,i,i.pendingProps,s),i.child;case 8:return Dn(t,i,i.pendingProps.children,s),i.child;case 12:return Dn(t,i,i.pendingProps.children,s),i.child;case 10:e:{if(l=i.type._context,c=i.pendingProps,h=i.memoizedProps,E=c.value,Vt(La,l._currentValue),l._currentValue=E,h!==null)if(di(h.value,E)){if(h.children===c.children&&!Fn.current){i=$i(t,i,s);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var U=h.dependencies;if(U!==null){E=h.child;for(var B=U.firstContext;B!==null;){if(B.context===l){if(h.tag===1){B=qi(-1,s&-s),B.tag=2;var re=h.updateQueue;if(re!==null){re=re.shared;var Te=re.pending;Te===null?B.next=B:(B.next=Te.next,Te.next=B),re.pending=B}}h.lanes|=s,B=h.alternate,B!==null&&(B.lanes|=s),Cu(h.return,s,i),U.lanes|=s;break}B=B.next}}else if(h.tag===10)E=h.type===i.type?null:h.child;else if(h.tag===18){if(E=h.return,E===null)throw Error(n(341));E.lanes|=s,U=E.alternate,U!==null&&(U.lanes|=s),Cu(E,s,i),E=h.sibling}else E=h.child;if(E!==null)E.return=h;else for(E=h;E!==null;){if(E===i){E=null;break}if(h=E.sibling,h!==null){h.return=E.return,E=h;break}E=E.return}h=E}Dn(t,i,c.children,s),i=i.child}return i;case 9:return c=i.type,l=i.pendingProps.children,ws(i,s),c=ii(c),l=l(c),i.flags|=1,Dn(t,i,l,s),i.child;case 14:return l=i.type,c=pi(l,i.pendingProps),c=pi(l.type,c),jh(t,i,l,c,s);case 15:return Yh(t,i,i.type,i.pendingProps,s);case 17:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:pi(l,c),Ga(t,i),i.tag=1,On(l)?(t=!0,Ta(i)):t=!1,ws(i,s),kh(i,l,c),Gu(i,l,c,s),Yu(null,i,l,!0,t,s);case 19:return tp(t,i,s);case 22:return qh(t,i,s)}throw Error(n(156,i.tag))};function Tp(t,i){return oa(t,i)}function W0(t,i,s,l){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(t,i,s,l){return new W0(t,i,s,l)}function hc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function X0(t){if(typeof t=="function")return hc(t)?1:0;if(t!=null){if(t=t.$$typeof,t===$)return 11;if(t===fe)return 14}return 2}function Tr(t,i){var s=t.alternate;return s===null?(s=oi(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function el(t,i,s,l,c,h){var E=2;if(l=t,typeof t=="function")hc(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case O:return $r(s.children,c,h,i);case Y:E=8,c|=8;break;case w:return t=oi(12,s,i,c|2),t.elementType=w,t.lanes=h,t;case X:return t=oi(13,s,i,c),t.elementType=X,t.lanes=h,t;case ce:return t=oi(19,s,i,c),t.elementType=ce,t.lanes=h,t;case K:return tl(s,c,h,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case R:E=10;break e;case z:E=9;break e;case $:E=11;break e;case fe:E=14;break e;case se:E=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=oi(E,s,i,c),i.elementType=t,i.type=l,i.lanes=h,i}function $r(t,i,s,l){return t=oi(7,t,l,i),t.lanes=s,t}function tl(t,i,s,l){return t=oi(22,t,l,i),t.elementType=K,t.lanes=s,t.stateNode={isHidden:!1},t}function pc(t,i,s){return t=oi(6,t,null,i),t.lanes=s,t}function mc(t,i,s){return i=oi(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function j0(t,i,s,l,c){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ti(0),this.expirationTimes=Ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ti(0),this.identifierPrefix=l,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function gc(t,i,s,l,c,h,E,U,B){return t=new j0(t,i,s,U,B),i===1?(i=1,h===!0&&(i|=8)):i=0,h=oi(3,null,null,i),t.current=h,h.stateNode=t,h.memoizedState={element:l,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},bu(h),t}function Y0(t,i,s){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:l==null?null:""+l,children:t,containerInfo:i,implementation:s}}function Ap(t){if(!t)return gr;t=t._reactInternals;e:{if(ei(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(On(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var s=t.type;if(On(s))return eh(t,s,i)}return i}function Cp(t,i,s,l,c,h,E,U,B){return t=gc(s,l,!0,t,c,h,E,U,B),t.context=Ap(null),s=t.current,l=Nn(),c=Er(s),h=qi(l,c),h.callback=i??null,xr(s,h,c),t.current.lanes=c,rn(t,c,l),zn(t,l),t}function nl(t,i,s,l){var c=i.current,h=Nn(),E=Er(c);return s=Ap(s),i.context===null?i.context=s:i.pendingContext=s,i=qi(h,E),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=xr(c,i,E),t!==null&&(_i(t,c,E,h),Na(t,c,E)),E}function il(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Rp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function _c(t,i){Rp(t,i),(t=t.alternate)&&Rp(t,i)}function q0(){return null}var bp=typeof reportError=="function"?reportError:function(t){console.error(t)};function vc(t){this._internalRoot=t}rl.prototype.render=vc.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));nl(t,i,null,null)},rl.prototype.unmount=vc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;jr(function(){nl(null,t,null,null)}),i[Gi]=null}};function rl(t){this._internalRoot=t}rl.prototype.unstable_scheduleHydration=function(t){if(t){var i=Ai();t={blockedOn:null,target:t,priority:i};for(var s=0;s<fr.length&&i!==0&&i<fr[s].priority;s++);fr.splice(s,0,t),s===0&&md(t)}};function xc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Pp(){}function $0(t,i,s,l,c){if(c){if(typeof l=="function"){var h=l;l=function(){var re=il(E);h.call(re)}}var E=Cp(i,l,t,0,null,!1,!1,"",Pp);return t._reactRootContainer=E,t[Gi]=E.current,_o(t.nodeType===8?t.parentNode:t),jr(),E}for(;c=t.lastChild;)t.removeChild(c);if(typeof l=="function"){var U=l;l=function(){var re=il(B);U.call(re)}}var B=gc(t,0,!1,null,null,!1,!1,"",Pp);return t._reactRootContainer=B,t[Gi]=B.current,_o(t.nodeType===8?t.parentNode:t),jr(function(){nl(i,B,s,l)}),B}function ol(t,i,s,l,c){var h=s._reactRootContainer;if(h){var E=h;if(typeof c=="function"){var U=c;c=function(){var B=il(E);U.call(B)}}nl(i,E,t,c)}else E=$0(s,i,t,c,l);return il(E)}cn=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var s=Ft(i.pendingLanes);s!==0&&(Nt(i,s|1),zn(i,jt()),(Tt&6)===0&&(bs=jt()+500,_r()))}break;case 13:jr(function(){var l=Yi(t,1);if(l!==null){var c=Nn();_i(l,t,1,c)}}),_c(t,1)}},fn=function(t){if(t.tag===13){var i=Yi(t,134217728);if(i!==null){var s=Nn();_i(i,t,134217728,s)}_c(t,134217728)}},ls=function(t){if(t.tag===13){var i=Er(t),s=Yi(t,i);if(s!==null){var l=Nn();_i(s,t,i,l)}_c(t,i)}},Ai=function(){return ct},hd=function(t,i){var s=ct;try{return ct=t,i()}finally{ct=s}},Ie=function(t,i,s){switch(i){case"input":if(Ot(t,s),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==t&&l.form===t.form){var c=Ea(l);if(!c)throw Error(n(90));zt(l),Ot(l,c)}}}break;case"textarea":M(t,s);break;case"select":i=s.value,i!=null&&yt(t,!!s.multiple,i,!1)}},st=cc,Ct=jr;var K0={usingClientEntryPoint:!1,Events:[yo,gs,Ea,ve,Re,cc]},Io={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Z0={bundleType:Io.bundleType,version:Io.version,rendererPackageName:Io.rendererPackageName,rendererConfig:Io.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=no(t),t===null?null:t.stateNode},findFiberByHostInstance:Io.findFiberByHostInstance||q0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Be=al.inject(Z0),De=al}catch{}}return Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K0,Vn.createPortal=function(t,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!xc(i))throw Error(n(200));return Y0(t,i,null,s)},Vn.createRoot=function(t,i){if(!xc(t))throw Error(n(299));var s=!1,l="",c=bp;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(c=i.onRecoverableError)),i=gc(t,1,!1,null,null,s,!1,l,c),t[Gi]=i.current,_o(t.nodeType===8?t.parentNode:t),new vc(i)},Vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=no(i),t=t===null?null:t.stateNode,t},Vn.flushSync=function(t){return jr(t)},Vn.hydrate=function(t,i,s){if(!sl(i))throw Error(n(200));return ol(null,t,i,!0,s)},Vn.hydrateRoot=function(t,i,s){if(!xc(t))throw Error(n(405));var l=s!=null&&s.hydratedSources||null,c=!1,h="",E=bp;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(h=s.identifierPrefix),s.onRecoverableError!==void 0&&(E=s.onRecoverableError)),i=Cp(i,null,t,1,s??null,c,!1,h,E),t[Gi]=i.current,_o(t),l)for(t=0;t<l.length;t++)s=l[t],c=s._getVersion,c=c(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,c]:i.mutableSourceEagerHydrationData.push(s,c);return new rl(i)},Vn.render=function(t,i,s){if(!sl(i))throw Error(n(200));return ol(null,t,i,!1,s)},Vn.unmountComponentAtNode=function(t){if(!sl(t))throw Error(n(40));return t._reactRootContainer?(jr(function(){ol(null,null,t,!1,function(){t._reactRootContainer=null,t[Gi]=null})}),!0):!1},Vn.unstable_batchedUpdates=cc,Vn.unstable_renderSubtreeIntoContainer=function(t,i,s,l){if(!sl(s))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return ol(t,i,s,!1,l)},Vn.version="18.3.1-next-f1338f8080-20240426",Vn}var kp;function s_(){if(kp)return Mc.exports;kp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Mc.exports=r_(),Mc.exports}var Bp;function o_(){if(Bp)return ll;Bp=1;var o=s_();return ll.createRoot=o.createRoot,ll.hydrateRoot=o.hydrateRoot,ll}var a_=o_(),Rn=Jf();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qf="182",l_=0,zp=1,u_=2,bl=1,Bm=2,Go=3,Ur=0,Wn=1,nr=2,rr=0,Xs=1,Vp=2,Hp=3,Gp=4,c_=5,is=100,f_=101,d_=102,h_=103,p_=104,m_=200,g_=201,__=202,v_=203,rf=204,sf=205,x_=206,y_=207,S_=208,M_=209,E_=210,w_=211,T_=212,A_=213,C_=214,of=0,af=1,lf=2,Ys=3,uf=4,cf=5,ff=6,df=7,zm=0,R_=1,b_=2,Oi=0,Vm=1,Hm=2,Gm=3,Wm=4,Xm=5,jm=6,Ym=7,qm=300,as=301,qs=302,hf=303,pf=304,kl=306,mf=1e3,ir=1001,gf=1002,xn=1003,P_=1004,ul=1005,bn=1006,Tc=1007,ss=1008,Qn=1009,$m=1010,Km=1011,qo=1012,ed=1013,zi=1014,Ui=1015,or=1016,td=1017,nd=1018,$o=1020,Zm=35902,Jm=35899,Qm=1021,eg=1022,Mi=1023,ar=1026,os=1027,tg=1028,id=1029,$s=1030,rd=1031,sd=1033,Pl=33776,Ll=33777,Dl=33778,Nl=33779,_f=35840,vf=35841,xf=35842,yf=35843,Sf=36196,Mf=37492,Ef=37496,wf=37488,Tf=37489,Af=37490,Cf=37491,Rf=37808,bf=37809,Pf=37810,Lf=37811,Df=37812,Nf=37813,If=37814,Uf=37815,Ff=37816,Of=37817,kf=37818,Bf=37819,zf=37820,Vf=37821,Hf=36492,Gf=36494,Wf=36495,Xf=36283,jf=36284,Yf=36285,qf=36286,L_=3200,ng=0,D_=1,Nr="",li="srgb",Ks="srgb-linear",Ul="linear",Ut="srgb",Ls=7680,Wp=519,N_=512,I_=513,U_=514,od=515,F_=516,O_=517,ad=518,k_=519,Xp=35044,jp="300 es",Fi=2e3,Fl=2001;function ig(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ol(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function B_(){const o=Ol("canvas");return o.style.display="block",o}const Yp={};function qp(...o){const e="THREE."+o.shift();console.log(e,...o)}function ft(...o){const e="THREE."+o.shift();console.warn(e,...o)}function Pt(...o){const e="THREE."+o.shift();console.error(e,...o)}function Ko(...o){const e=o.join(" ");e in Yp||(Yp[e]=!0,ft(...o))}function z_(o,e,n){return new Promise(function(r,a){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:a();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}class Js{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const u=a.indexOf(n);u!==-1&&a.splice(u,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const r=n[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let u=0,f=a.length;u<f;u++)a[u].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ac=Math.PI/180,$f=180/Math.PI;function Jo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(An[o&255]+An[o>>8&255]+An[o>>16&255]+An[o>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]).toLowerCase()}function Mt(o,e,n){return Math.max(e,Math.min(n,o))}function V_(o,e){return(o%e+e)%e}function Cc(o,e,n){return(1-n)*o+n*e}function Fo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Hn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(e=0,n=0){Lt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Mt(this.x,e.x,n.x),this.y=Mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Mt(this.x,e,n),this.y=Mt(this.y,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),u=this.x-e.x,f=this.y-e.y;return this.x=u*r-f*a+e.x,this.y=u*a+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qo{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,u,f,d){let m=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3],x=u[f+0],S=u[f+1],T=u[f+2],C=u[f+3];if(d<=0){e[n+0]=m,e[n+1]=p,e[n+2]=v,e[n+3]=_;return}if(d>=1){e[n+0]=x,e[n+1]=S,e[n+2]=T,e[n+3]=C;return}if(_!==C||m!==x||p!==S||v!==T){let y=m*x+p*S+v*T+_*C;y<0&&(x=-x,S=-S,T=-T,C=-C,y=-y);let g=1-d;if(y<.9995){const L=Math.acos(y),D=Math.sin(L);g=Math.sin(g*L)/D,d=Math.sin(d*L)/D,m=m*g+x*d,p=p*g+S*d,v=v*g+T*d,_=_*g+C*d}else{m=m*g+x*d,p=p*g+S*d,v=v*g+T*d,_=_*g+C*d;const L=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=L,p*=L,v*=L,_*=L}}e[n]=m,e[n+1]=p,e[n+2]=v,e[n+3]=_}static multiplyQuaternionsFlat(e,n,r,a,u,f){const d=r[a],m=r[a+1],p=r[a+2],v=r[a+3],_=u[f],x=u[f+1],S=u[f+2],T=u[f+3];return e[n]=d*T+v*_+m*S-p*x,e[n+1]=m*T+v*x+p*_-d*S,e[n+2]=p*T+v*S+d*x-m*_,e[n+3]=v*T-d*_-m*x-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,u=e._z,f=e._order,d=Math.cos,m=Math.sin,p=d(r/2),v=d(a/2),_=d(u/2),x=m(r/2),S=m(a/2),T=m(u/2);switch(f){case"XYZ":this._x=x*v*_+p*S*T,this._y=p*S*_-x*v*T,this._z=p*v*T+x*S*_,this._w=p*v*_-x*S*T;break;case"YXZ":this._x=x*v*_+p*S*T,this._y=p*S*_-x*v*T,this._z=p*v*T-x*S*_,this._w=p*v*_+x*S*T;break;case"ZXY":this._x=x*v*_-p*S*T,this._y=p*S*_+x*v*T,this._z=p*v*T+x*S*_,this._w=p*v*_-x*S*T;break;case"ZYX":this._x=x*v*_-p*S*T,this._y=p*S*_+x*v*T,this._z=p*v*T-x*S*_,this._w=p*v*_+x*S*T;break;case"YZX":this._x=x*v*_+p*S*T,this._y=p*S*_+x*v*T,this._z=p*v*T-x*S*_,this._w=p*v*_-x*S*T;break;case"XZY":this._x=x*v*_-p*S*T,this._y=p*S*_-x*v*T,this._z=p*v*T+x*S*_,this._w=p*v*_+x*S*T;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],u=n[8],f=n[1],d=n[5],m=n[9],p=n[2],v=n[6],_=n[10],x=r+d+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(v-m)*S,this._y=(u-p)*S,this._z=(f-a)*S}else if(r>d&&r>_){const S=2*Math.sqrt(1+r-d-_);this._w=(v-m)/S,this._x=.25*S,this._y=(a+f)/S,this._z=(u+p)/S}else if(d>_){const S=2*Math.sqrt(1+d-r-_);this._w=(u-p)/S,this._x=(a+f)/S,this._y=.25*S,this._z=(m+v)/S}else{const S=2*Math.sqrt(1+_-r-d);this._w=(f-a)/S,this._x=(u+p)/S,this._y=(m+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,u=e._z,f=e._w,d=n._x,m=n._y,p=n._z,v=n._w;return this._x=r*v+f*d+a*p-u*m,this._y=a*v+f*m+u*d-r*p,this._z=u*v+f*p+r*m-a*d,this._w=f*v-r*d-a*m-u*p,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let r=e._x,a=e._y,u=e._z,f=e._w,d=this.dot(e);d<0&&(r=-r,a=-a,u=-u,f=-f,d=-d);let m=1-n;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,n=Math.sin(n*p)/v,this._x=this._x*m+r*n,this._y=this._y*m+a*n,this._z=this._z*m+u*n,this._w=this._w*m+f*n,this._onChangeCallback()}else this._x=this._x*m+r*n,this._y=this._y*m+a*n,this._z=this._z*m+u*n,this._w=this._w*m+f*n,this.normalize();return this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,n=0,r=0){te.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion($p.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*a,this.y=u[1]*n+u[4]*r+u[7]*a,this.z=u[2]*n+u[5]*r+u[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,u=e.elements,f=1/(u[3]*n+u[7]*r+u[11]*a+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*a+u[12])*f,this.y=(u[1]*n+u[5]*r+u[9]*a+u[13])*f,this.z=(u[2]*n+u[6]*r+u[10]*a+u[14])*f,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,u=e.x,f=e.y,d=e.z,m=e.w,p=2*(f*a-d*r),v=2*(d*n-u*a),_=2*(u*r-f*n);return this.x=n+m*p+f*_-d*v,this.y=r+m*v+d*p-u*_,this.z=a+m*_+u*v-f*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*a,this.y=u[1]*n+u[5]*r+u[9]*a,this.z=u[2]*n+u[6]*r+u[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Mt(this.x,e.x,n.x),this.y=Mt(this.y,e.y,n.y),this.z=Mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Mt(this.x,e,n),this.y=Mt(this.y,e,n),this.z=Mt(this.z,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,u=e.z,f=n.x,d=n.y,m=n.z;return this.x=a*m-u*d,this.y=u*f-r*m,this.z=r*d-a*f,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rc=new te,$p=new Qo;class ht{constructor(e,n,r,a,u,f,d,m,p){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,u,f,d,m,p)}set(e,n,r,a,u,f,d,m,p){const v=this.elements;return v[0]=e,v[1]=a,v[2]=d,v[3]=n,v[4]=u,v[5]=m,v[6]=r,v[7]=f,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,u=this.elements,f=r[0],d=r[3],m=r[6],p=r[1],v=r[4],_=r[7],x=r[2],S=r[5],T=r[8],C=a[0],y=a[3],g=a[6],L=a[1],D=a[4],P=a[7],N=a[2],I=a[5],O=a[8];return u[0]=f*C+d*L+m*N,u[3]=f*y+d*D+m*I,u[6]=f*g+d*P+m*O,u[1]=p*C+v*L+_*N,u[4]=p*y+v*D+_*I,u[7]=p*g+v*P+_*O,u[2]=x*C+S*L+T*N,u[5]=x*y+S*D+T*I,u[8]=x*g+S*P+T*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8];return n*f*v-n*d*p-r*u*v+r*d*m+a*u*p-a*f*m}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=v*f-d*p,x=d*m-v*u,S=p*u-f*m,T=n*_+r*x+a*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=_*C,e[1]=(a*p-v*r)*C,e[2]=(d*r-a*f)*C,e[3]=x*C,e[4]=(v*n-a*m)*C,e[5]=(a*u-d*n)*C,e[6]=S*C,e[7]=(r*m-p*n)*C,e[8]=(f*n-r*u)*C,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,u,f,d){const m=Math.cos(u),p=Math.sin(u);return this.set(r*m,r*p,-r*(m*f+p*d)+f+e,-a*p,a*m,-a*(-p*f+m*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(bc.makeScale(e,n)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,n){return this.premultiply(bc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new ht,Kp=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zp=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H_(){const o={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(a,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===Ut&&(a.r=sr(a.r),a.g=sr(a.g),a.b=sr(a.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(a.applyMatrix3(this.spaces[u].toXYZ),a.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Ut&&(a.r=js(a.r),a.g=js(a.g),a.b=js(a.b))),a},workingToColorSpace:function(a,u){return this.convert(a,this.workingColorSpace,u)},colorSpaceToWorking:function(a,u){return this.convert(a,u,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Nr?Ul:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,u=this.workingColorSpace){return a.fromArray(this.spaces[u].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,u,f){return a.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,u){return Ko("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(a,u)},toWorkingColorSpace:function(a,u){return Ko("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(a,u)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Ks]:{primaries:e,whitePoint:r,transfer:Ul,toXYZ:Kp,fromXYZ:Zp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:Kp,fromXYZ:Zp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),o}const At=H_();function sr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ds;class G_{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ds===void 0&&(Ds=Ol("canvas")),Ds.width=e.width,Ds.height=e.height;const a=Ds.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=Ds}return r.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ol("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),u=a.data;for(let f=0;f<u.length;f++)u[f]=sr(u[f]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(sr(n[r]/255)*255):n[r]=sr(n[r]);return{data:n,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let W_=0;class ld{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let u;if(Array.isArray(a)){u=[];for(let f=0,d=a.length;f<d;f++)a[f].isDataTexture?u.push(Pc(a[f].image)):u.push(Pc(a[f]))}else u=Pc(a);r.url=u}return n||(e.images[this.uuid]=r),r}}function Pc(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?G_.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let X_=0;const Lc=new te;class Un extends Js{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,r=ir,a=ir,u=bn,f=ss,d=Mi,m=Qn,p=Un.DEFAULT_ANISOTROPY,v=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Jo(),this.name="",this.source=new ld(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=u,this.minFilter=f,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const r=e[n];if(r===void 0){ft(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ft(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mf:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case gf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mf:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case gf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=qm;Un.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,n=0,r=0,a=1){Zt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,u=this.w,f=e.elements;return this.x=f[0]*n+f[4]*r+f[8]*a+f[12]*u,this.y=f[1]*n+f[5]*r+f[9]*a+f[13]*u,this.z=f[2]*n+f[6]*r+f[10]*a+f[14]*u,this.w=f[3]*n+f[7]*r+f[11]*a+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,u;const m=e.elements,p=m[0],v=m[4],_=m[8],x=m[1],S=m[5],T=m[9],C=m[2],y=m[6],g=m[10];if(Math.abs(v-x)<.01&&Math.abs(_-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+C)<.1&&Math.abs(T+y)<.1&&Math.abs(p+S+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(p+1)/2,P=(S+1)/2,N=(g+1)/2,I=(v+x)/4,O=(_+C)/4,Y=(T+y)/4;return D>P&&D>N?D<.01?(r=0,a=.707106781,u=.707106781):(r=Math.sqrt(D),a=I/r,u=O/r):P>N?P<.01?(r=.707106781,a=0,u=.707106781):(a=Math.sqrt(P),r=I/a,u=Y/a):N<.01?(r=.707106781,a=.707106781,u=0):(u=Math.sqrt(N),r=O/u,a=Y/u),this.set(r,a,u,n),this}let L=Math.sqrt((y-T)*(y-T)+(_-C)*(_-C)+(x-v)*(x-v));return Math.abs(L)<.001&&(L=1),this.x=(y-T)/L,this.y=(_-C)/L,this.z=(x-v)/L,this.w=Math.acos((p+S+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Mt(this.x,e.x,n.x),this.y=Mt(this.y,e.y,n.y),this.z=Mt(this.z,e.z,n.z),this.w=Mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Mt(this.x,e,n),this.y=Mt(this.y,e,n),this.z=Mt(this.z,e,n),this.w=Mt(this.w,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j_ extends Js{constructor(e=1,n=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=r.depth,this.scissor=new Zt(0,0,e,n),this.scissorTest=!1,this.viewport=new Zt(0,0,e,n);const a={width:e,height:n,depth:r.depth},u=new Un(a);this.textures=[];const f=r.count;for(let d=0;d<f;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,u=this.textures.length;a<u;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new ld(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends j_{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class rg extends Un{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=xn,this.minFilter=xn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y_ extends Un{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=xn,this.minFilter=xn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ea{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let f=0,d=u.count;f<d;f++)e.isMesh===!0?e.getVertexPosition(f,vi):vi.fromBufferAttribute(u,f),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),cl.copy(r.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const a=e.children;for(let u=0,f=a.length;u<f;u++)this.expandByObject(a[u],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),fl.subVectors(this.max,Oo),Ns.subVectors(e.a,Oo),Is.subVectors(e.b,Oo),Us.subVectors(e.c,Oo),Cr.subVectors(Is,Ns),Rr.subVectors(Us,Is),Kr.subVectors(Ns,Us);let n=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-Kr.z,Kr.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,Kr.z,0,-Kr.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-Kr.y,Kr.x,0];return!Dc(n,Ns,Is,Us,fl)||(n=[1,0,0,0,1,0,0,0,1],!Dc(n,Ns,Is,Us,fl))?!1:(dl.crossVectors(Cr,Rr),n=[dl.x,dl.y,dl.z],Dc(n,Ns,Is,Us,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new te,new te,new te,new te,new te,new te,new te,new te],vi=new te,cl=new ea,Ns=new te,Is=new te,Us=new te,Cr=new te,Rr=new te,Kr=new te,Oo=new te,fl=new te,dl=new te,Zr=new te;function Dc(o,e,n,r,a){for(let u=0,f=o.length-3;u<=f;u+=3){Zr.fromArray(o,u);const d=a.x*Math.abs(Zr.x)+a.y*Math.abs(Zr.y)+a.z*Math.abs(Zr.z),m=e.dot(Zr),p=n.dot(Zr),v=r.dot(Zr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const q_=new ea,ko=new te,Nc=new te;class ud{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):q_.setFromPoints(e).getCenter(r);let a=0;for(let u=0,f=e.length;u<f;u++)a=Math.max(a,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);const n=ko.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(ko,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Nc)),this.expandByPoint(ko.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ji=new te,Ic=new te,hl=new te,br=new te,Uc=new te,pl=new te,Fc=new te;class $_{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Ic.copy(e).add(n).multiplyScalar(.5),hl.copy(n).sub(e).normalize(),br.copy(this.origin).sub(Ic);const u=e.distanceTo(n)*.5,f=-this.direction.dot(hl),d=br.dot(this.direction),m=-br.dot(hl),p=br.lengthSq(),v=Math.abs(1-f*f);let _,x,S,T;if(v>0)if(_=f*m-d,x=f*d-m,T=u*v,_>=0)if(x>=-T)if(x<=T){const C=1/v;_*=C,x*=C,S=_*(_+f*x+2*d)+x*(f*_+x+2*m)+p}else x=u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*m)+p;else x=-u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*m)+p;else x<=-T?(_=Math.max(0,-(-f*u+d)),x=_>0?-u:Math.min(Math.max(-u,-m),u),S=-_*_+x*(x+2*m)+p):x<=T?(_=0,x=Math.min(Math.max(-u,-m),u),S=x*(x+2*m)+p):(_=Math.max(0,-(f*u+d)),x=_>0?u:Math.min(Math.max(-u,-m),u),S=-_*_+x*(x+2*m)+p);else x=f>0?-u:u,_=Math.max(0,-(f*x+d)),S=-_*_+x*(x+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(Ic).addScaledVector(hl,x),S}intersectSphere(e,n){Ji.subVectors(e.center,this.origin);const r=Ji.dot(this.direction),a=Ji.dot(Ji)-r*r,u=e.radius*e.radius;if(a>u)return null;const f=Math.sqrt(u-a),d=r-f,m=r+f;return m<0?null:d<0?this.at(m,n):this.at(d,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,u,f,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,a=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,a=(e.min.x-x.x)*p),v>=0?(u=(e.min.y-x.y)*v,f=(e.max.y-x.y)*v):(u=(e.max.y-x.y)*v,f=(e.min.y-x.y)*v),r>f||u>a||((u>r||isNaN(r))&&(r=u),(f<a||isNaN(a))&&(a=f),_>=0?(d=(e.min.z-x.z)*_,m=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,m=(e.min.z-x.z)*_),r>m||d>a)||((d>r||r!==r)&&(r=d),(m<a||a!==a)&&(a=m),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,r,a,u){Uc.subVectors(n,e),pl.subVectors(r,e),Fc.crossVectors(Uc,pl);let f=this.direction.dot(Fc),d;if(f>0){if(a)return null;d=1}else if(f<0)d=-1,f=-f;else return null;br.subVectors(this.origin,e);const m=d*this.direction.dot(pl.crossVectors(br,pl));if(m<0)return null;const p=d*this.direction.dot(Uc.cross(br));if(p<0||m+p>f)return null;const v=-d*br.dot(Fc);return v<0?null:this.at(v/f,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(e,n,r,a,u,f,d,m,p,v,_,x,S,T,C,y){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,u,f,d,m,p,v,_,x,S,T,C,y)}set(e,n,r,a,u,f,d,m,p,v,_,x,S,T,C,y){const g=this.elements;return g[0]=e,g[4]=n,g[8]=r,g[12]=a,g[1]=u,g[5]=f,g[9]=d,g[13]=m,g[2]=p,g[6]=v,g[10]=_,g[14]=x,g[3]=S,g[7]=T,g[11]=C,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,r=e.elements,a=1/Fs.setFromMatrixColumn(e,0).length(),u=1/Fs.setFromMatrixColumn(e,1).length(),f=1/Fs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*f,n[9]=r[9]*f,n[10]=r[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,u=e.z,f=Math.cos(r),d=Math.sin(r),m=Math.cos(a),p=Math.sin(a),v=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const x=f*v,S=f*_,T=d*v,C=d*_;n[0]=m*v,n[4]=-m*_,n[8]=p,n[1]=S+T*p,n[5]=x-C*p,n[9]=-d*m,n[2]=C-x*p,n[6]=T+S*p,n[10]=f*m}else if(e.order==="YXZ"){const x=m*v,S=m*_,T=p*v,C=p*_;n[0]=x+C*d,n[4]=T*d-S,n[8]=f*p,n[1]=f*_,n[5]=f*v,n[9]=-d,n[2]=S*d-T,n[6]=C+x*d,n[10]=f*m}else if(e.order==="ZXY"){const x=m*v,S=m*_,T=p*v,C=p*_;n[0]=x-C*d,n[4]=-f*_,n[8]=T+S*d,n[1]=S+T*d,n[5]=f*v,n[9]=C-x*d,n[2]=-f*p,n[6]=d,n[10]=f*m}else if(e.order==="ZYX"){const x=f*v,S=f*_,T=d*v,C=d*_;n[0]=m*v,n[4]=T*p-S,n[8]=x*p+C,n[1]=m*_,n[5]=C*p+x,n[9]=S*p-T,n[2]=-p,n[6]=d*m,n[10]=f*m}else if(e.order==="YZX"){const x=f*m,S=f*p,T=d*m,C=d*p;n[0]=m*v,n[4]=C-x*_,n[8]=T*_+S,n[1]=_,n[5]=f*v,n[9]=-d*v,n[2]=-p*v,n[6]=S*_+T,n[10]=x-C*_}else if(e.order==="XZY"){const x=f*m,S=f*p,T=d*m,C=d*p;n[0]=m*v,n[4]=-_,n[8]=p*v,n[1]=x*_+C,n[5]=f*v,n[9]=S*_-T,n[2]=T*_-S,n[6]=d*v,n[10]=C*_+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K_,e,Z_)}lookAt(e,n,r){const a=this.elements;return Kn.subVectors(e,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Pr.crossVectors(r,Kn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Pr.crossVectors(r,Kn)),Pr.normalize(),ml.crossVectors(Kn,Pr),a[0]=Pr.x,a[4]=ml.x,a[8]=Kn.x,a[1]=Pr.y,a[5]=ml.y,a[9]=Kn.y,a[2]=Pr.z,a[6]=ml.z,a[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,u=this.elements,f=r[0],d=r[4],m=r[8],p=r[12],v=r[1],_=r[5],x=r[9],S=r[13],T=r[2],C=r[6],y=r[10],g=r[14],L=r[3],D=r[7],P=r[11],N=r[15],I=a[0],O=a[4],Y=a[8],w=a[12],R=a[1],z=a[5],$=a[9],X=a[13],ce=a[2],fe=a[6],se=a[10],K=a[14],q=a[3],me=a[7],ae=a[11],F=a[15];return u[0]=f*I+d*R+m*ce+p*q,u[4]=f*O+d*z+m*fe+p*me,u[8]=f*Y+d*$+m*se+p*ae,u[12]=f*w+d*X+m*K+p*F,u[1]=v*I+_*R+x*ce+S*q,u[5]=v*O+_*z+x*fe+S*me,u[9]=v*Y+_*$+x*se+S*ae,u[13]=v*w+_*X+x*K+S*F,u[2]=T*I+C*R+y*ce+g*q,u[6]=T*O+C*z+y*fe+g*me,u[10]=T*Y+C*$+y*se+g*ae,u[14]=T*w+C*X+y*K+g*F,u[3]=L*I+D*R+P*ce+N*q,u[7]=L*O+D*z+P*fe+N*me,u[11]=L*Y+D*$+P*se+N*ae,u[15]=L*w+D*X+P*K+N*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],u=e[12],f=e[1],d=e[5],m=e[9],p=e[13],v=e[2],_=e[6],x=e[10],S=e[14],T=e[3],C=e[7],y=e[11],g=e[15],L=m*S-p*x,D=d*S-p*_,P=d*x-m*_,N=f*S-p*v,I=f*x-m*v,O=f*_-d*v;return n*(C*L-y*D+g*P)-r*(T*L-y*N+g*I)+a*(T*D-C*N+g*O)-u*(T*P-C*I+y*O)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],m=e[6],p=e[7],v=e[8],_=e[9],x=e[10],S=e[11],T=e[12],C=e[13],y=e[14],g=e[15],L=_*y*p-C*x*p+C*m*S-d*y*S-_*m*g+d*x*g,D=T*x*p-v*y*p-T*m*S+f*y*S+v*m*g-f*x*g,P=v*C*p-T*_*p+T*d*S-f*C*S-v*d*g+f*_*g,N=T*_*m-v*C*m-T*d*x+f*C*x+v*d*y-f*_*y,I=n*L+r*D+a*P+u*N;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return e[0]=L*O,e[1]=(C*x*u-_*y*u-C*a*S+r*y*S+_*a*g-r*x*g)*O,e[2]=(d*y*u-C*m*u+C*a*p-r*y*p-d*a*g+r*m*g)*O,e[3]=(_*m*u-d*x*u-_*a*p+r*x*p+d*a*S-r*m*S)*O,e[4]=D*O,e[5]=(v*y*u-T*x*u+T*a*S-n*y*S-v*a*g+n*x*g)*O,e[6]=(T*m*u-f*y*u-T*a*p+n*y*p+f*a*g-n*m*g)*O,e[7]=(f*x*u-v*m*u+v*a*p-n*x*p-f*a*S+n*m*S)*O,e[8]=P*O,e[9]=(T*_*u-v*C*u-T*r*S+n*C*S+v*r*g-n*_*g)*O,e[10]=(f*C*u-T*d*u+T*r*p-n*C*p-f*r*g+n*d*g)*O,e[11]=(v*d*u-f*_*u-v*r*p+n*_*p+f*r*S-n*d*S)*O,e[12]=N*O,e[13]=(v*C*a-T*_*a+T*r*x-n*C*x-v*r*y+n*_*y)*O,e[14]=(T*d*a-f*C*a-T*r*m+n*C*m+f*r*y-n*d*y)*O,e[15]=(f*_*a-v*d*a+v*r*m-n*_*m-f*r*x+n*d*x)*O,this}scale(e){const n=this.elements,r=e.x,a=e.y,u=e.z;return n[0]*=r,n[4]*=a,n[8]*=u,n[1]*=r,n[5]*=a,n[9]*=u,n[2]*=r,n[6]*=a,n[10]*=u,n[3]*=r,n[7]*=a,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),u=1-r,f=e.x,d=e.y,m=e.z,p=u*f,v=u*d;return this.set(p*f+r,p*d-a*m,p*m+a*d,0,p*d+a*m,v*d+r,v*m-a*f,0,p*m-a*d,v*m+a*f,u*m*m+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,u,f){return this.set(1,r,u,0,e,1,f,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,u=n._x,f=n._y,d=n._z,m=n._w,p=u+u,v=f+f,_=d+d,x=u*p,S=u*v,T=u*_,C=f*v,y=f*_,g=d*_,L=m*p,D=m*v,P=m*_,N=r.x,I=r.y,O=r.z;return a[0]=(1-(C+g))*N,a[1]=(S+P)*N,a[2]=(T-D)*N,a[3]=0,a[4]=(S-P)*I,a[5]=(1-(x+g))*I,a[6]=(y+L)*I,a[7]=0,a[8]=(T+D)*O,a[9]=(y-L)*O,a[10]=(1-(x+C))*O,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;if(e.x=a[12],e.y=a[13],e.z=a[14],this.determinant()===0)return r.set(1,1,1),n.identity(),this;let u=Fs.set(a[0],a[1],a[2]).length();const f=Fs.set(a[4],a[5],a[6]).length(),d=Fs.set(a[8],a[9],a[10]).length();this.determinant()<0&&(u=-u),xi.copy(this);const p=1/u,v=1/f,_=1/d;return xi.elements[0]*=p,xi.elements[1]*=p,xi.elements[2]*=p,xi.elements[4]*=v,xi.elements[5]*=v,xi.elements[6]*=v,xi.elements[8]*=_,xi.elements[9]*=_,xi.elements[10]*=_,n.setFromRotationMatrix(xi),r.x=u,r.y=f,r.z=d,this}makePerspective(e,n,r,a,u,f,d=Fi,m=!1){const p=this.elements,v=2*u/(n-e),_=2*u/(r-a),x=(n+e)/(n-e),S=(r+a)/(r-a);let T,C;if(m)T=u/(f-u),C=f*u/(f-u);else if(d===Fi)T=-(f+u)/(f-u),C=-2*f*u/(f-u);else if(d===Fl)T=-f/(f-u),C=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=_,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,a,u,f,d=Fi,m=!1){const p=this.elements,v=2/(n-e),_=2/(r-a),x=-(n+e)/(n-e),S=-(r+a)/(r-a);let T,C;if(m)T=1/(f-u),C=f/(f-u);else if(d===Fi)T=-2/(f-u),C=-(f+u)/(f-u);else if(d===Fl)T=-1/(f-u),C=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=_,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Fs=new te,xi=new Jt,K_=new te(0,0,0),Z_=new te(1,1,1),Pr=new te,ml=new te,Kn=new te,Jp=new Jt,Qp=new Qo;class Vi{constructor(e=0,n=0,r=0,a=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,u=a[0],f=a[4],d=a[8],m=a[1],p=a[5],v=a[9],_=a[2],x=a[6],S=a[10];switch(n){case"XYZ":this._y=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-f,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-f,p));break;case"YZX":this._z=Math.asin(Mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-v,S),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class sg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J_=0;const em=new te,Os=new Qo,Qi=new Jt,gl=new te,Bo=new te,Q_=new te,ev=new Qo,tm=new te(1,0,0),nm=new te(0,1,0),im=new te(0,0,1),rm={type:"added"},tv={type:"removed"},ks={type:"childadded",child:null},Oc={type:"childremoved",child:null};class yn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new te,n=new Vi,r=new Qo,a=new te(1,1,1);function u(){r.setFromEuler(n,!1)}function f(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ht}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,n){return Os.setFromAxisAngle(e,n),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,n){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?gl.copy(e):gl.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Bo,gl,this.up):Qi.lookAt(gl,Bo,this.up),this.quaternion.setFromRotationMatrix(Qi),a&&(Qi.extractRotation(a.matrixWorld),Os.setFromRotationMatrix(Qi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),ks.child=e,this.dispatchEvent(ks),ks.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(tv),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const f=this.children[r].getObjectByProperty(e,n);if(f!==void 0)return f}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let u=0,f=a.length;u<f;u++)a[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,Q_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,ev,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let u=0,f=a.length;u<f;u++)a[u].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(d=>({...d})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function u(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];u(e.shapes,_)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(u(e.materials,this.material[m]));a.material=d}else a.material=u(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];a.animations.push(u(e.animations,m))}}if(n){const d=f(e.geometries),m=f(e.materials),p=f(e.textures),v=f(e.images),_=f(e.shapes),x=f(e.skeletons),S=f(e.animations),T=f(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=a,r;function f(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}yn.DEFAULT_UP=new te(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new te,er=new te,kc=new te,tr=new te,Bs=new te,zs=new te,sm=new te,Bc=new te,zc=new te,Vc=new te,Hc=new Zt,Gc=new Zt,Wc=new Zt;class Si{constructor(e=new te,n=new te,r=new te){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),yi.subVectors(e,n),a.cross(yi);const u=a.lengthSq();return u>0?a.multiplyScalar(1/Math.sqrt(u)):a.set(0,0,0)}static getBarycoord(e,n,r,a,u){yi.subVectors(a,n),er.subVectors(r,n),kc.subVectors(e,n);const f=yi.dot(yi),d=yi.dot(er),m=yi.dot(kc),p=er.dot(er),v=er.dot(kc),_=f*p-d*d;if(_===0)return u.set(0,0,0),null;const x=1/_,S=(p*m-d*v)*x,T=(f*v-d*m)*x;return u.set(1-S-T,T,S)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,n,r,a,u,f,d,m){return this.getBarycoord(e,n,r,a,tr)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,tr.x),m.addScaledVector(f,tr.y),m.addScaledVector(d,tr.z),m)}static getInterpolatedAttribute(e,n,r,a,u,f){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,r),Wc.fromBufferAttribute(e,a),f.setScalar(0),f.addScaledVector(Hc,u.x),f.addScaledVector(Gc,u.y),f.addScaledVector(Wc,u.z),f}static isFrontFacing(e,n,r,a){return yi.subVectors(r,n),er.subVectors(e,n),yi.cross(er).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),er.subVectors(this.a,this.b),yi.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,u){return Si.getInterpolation(e,this.a,this.b,this.c,n,r,a,u)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,u=this.c;let f,d;Bs.subVectors(a,r),zs.subVectors(u,r),Bc.subVectors(e,r);const m=Bs.dot(Bc),p=zs.dot(Bc);if(m<=0&&p<=0)return n.copy(r);zc.subVectors(e,a);const v=Bs.dot(zc),_=zs.dot(zc);if(v>=0&&_<=v)return n.copy(a);const x=m*_-v*p;if(x<=0&&m>=0&&v<=0)return f=m/(m-v),n.copy(r).addScaledVector(Bs,f);Vc.subVectors(e,u);const S=Bs.dot(Vc),T=zs.dot(Vc);if(T>=0&&S<=T)return n.copy(u);const C=S*p-m*T;if(C<=0&&p>=0&&T<=0)return d=p/(p-T),n.copy(r).addScaledVector(zs,d);const y=v*T-S*_;if(y<=0&&_-v>=0&&S-T>=0)return sm.subVectors(u,a),d=(_-v)/(_-v+(S-T)),n.copy(a).addScaledVector(sm,d);const g=1/(y+C+x);return f=C*g,d=x*g,n.copy(r).addScaledVector(Bs,f).addScaledVector(zs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},_l={h:0,s:0,l:0};function Xc(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class xt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,n),this}setRGB(e,n,r,a=At.workingColorSpace){return this.r=e,this.g=n,this.b=r,At.colorSpaceToWorking(this,a),this}setHSL(e,n,r,a=At.workingColorSpace){if(e=V_(e,1),n=Mt(n,0,1),r=Mt(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,f=2*r-u;this.r=Xc(f,u,e+1/3),this.g=Xc(f,u,e),this.b=Xc(f,u,e-1/3)}return At.colorSpaceToWorking(this,a),this}setStyle(e,n=li){function r(u){u!==void 0&&parseFloat(u)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=a[1],d=a[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:ft("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=a[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(u,16),n);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=li){const r=og[e.toLowerCase()];return r!==void 0?this.setHex(r,n):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return At.workingToColorSpace(Cn.copy(this),e),Math.round(Mt(Cn.r*255,0,255))*65536+Math.round(Mt(Cn.g*255,0,255))*256+Math.round(Mt(Cn.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=At.workingColorSpace){At.workingToColorSpace(Cn.copy(this),n);const r=Cn.r,a=Cn.g,u=Cn.b,f=Math.max(r,a,u),d=Math.min(r,a,u);let m,p;const v=(d+f)/2;if(d===f)m=0,p=0;else{const _=f-d;switch(p=v<=.5?_/(f+d):_/(2-f-d),f){case r:m=(a-u)/_+(a<u?6:0);break;case a:m=(u-r)/_+2;break;case u:m=(r-a)/_+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,n=At.workingColorSpace){return At.workingToColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=li){At.workingToColorSpace(Cn.copy(this),e);const n=Cn.r,r=Cn.g,a=Cn.b;return e!==li?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+n,Lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Lr),e.getHSL(_l);const r=Cc(Lr.h,_l.h,n),a=Cc(Lr.s,_l.s,n),u=Cc(Lr.l,_l.l,n);return this.setHSL(r,a,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*a,this.g=u[1]*n+u[4]*r+u[7]*a,this.b=u[2]*n+u[5]*r+u[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new xt;xt.NAMES=og;let nv=0;class ta extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=Xs,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=sf,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){ft(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){ft(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(r.blending=this.blending),this.side!==Ur&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==rf&&(r.blendSrc=this.blendSrc),this.blendDst!==sf&&(r.blendDst=this.blendDst),this.blendEquation!==is&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(u){const f=[];for(const d in u){const m=u[d];delete m.metadata,f.push(m)}return f}if(n){const u=a(e.textures),f=a(e.images);u.length>0&&(r.textures=u),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let u=0;u!==a;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xo extends ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=zm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new te,vl=new Lt;let iv=0;class Bi{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Xp,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,u=this.itemSize;a<u;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)vl.fromBufferAttribute(this,n),vl.applyMatrix3(e),this.setXY(n,vl.x,vl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix3(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(e),this.setXYZ(n,tn.x,tn.y,tn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Fo(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Hn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Fo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Fo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Fo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Fo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array),a=Hn(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,u){return e*=this.itemSize,this.normalized&&(n=Hn(n,this.array),r=Hn(r,this.array),a=Hn(a,this.array),u=Hn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xp&&(e.usage=this.usage),e}}class ag extends Bi{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class lg extends Bi{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class gn extends Bi{constructor(e,n,r){super(new Float32Array(e),n,r)}}let rv=0;const ai=new Jt,jc=new yn,Vs=new te,Zn=new ea,zo=new ea,mn=new te;class ui extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?lg:ag)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ht().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,r){return ai.makeTranslation(e,n,r),this.applyMatrix4(ai),this}scale(e,n,r){return ai.makeScale(e,n,r),this.applyMatrix4(ai),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let a=0,u=e.length;a<u;a++){const f=e[a];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,n.count);for(let a=0;a<r;a++){const u=e[a];n.setXYZ(a,u.x,u.y,u.z||0)}e.length>n.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const u=n[r];Zn.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ud);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const r=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let u=0,f=n.length;u<f;u++){const d=n[u];zo.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Zn.min,zo.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,zo.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(zo.min),Zn.expandByPoint(zo.max))}Zn.getCenter(r);let a=0;for(let u=0,f=e.count;u<f;u++)mn.fromBufferAttribute(e,u),a=Math.max(a,r.distanceToSquared(mn));if(n)for(let u=0,f=n.length;u<f;u++){const d=n[u],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)mn.fromBufferAttribute(d,p),m&&(Vs.fromBufferAttribute(e,p),mn.add(Vs)),a=Math.max(a,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),d=[],m=[];for(let Y=0;Y<r.count;Y++)d[Y]=new te,m[Y]=new te;const p=new te,v=new te,_=new te,x=new Lt,S=new Lt,T=new Lt,C=new te,y=new te;function g(Y,w,R){p.fromBufferAttribute(r,Y),v.fromBufferAttribute(r,w),_.fromBufferAttribute(r,R),x.fromBufferAttribute(u,Y),S.fromBufferAttribute(u,w),T.fromBufferAttribute(u,R),v.sub(p),_.sub(p),S.sub(x),T.sub(x);const z=1/(S.x*T.y-T.x*S.y);isFinite(z)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(_,-S.y).multiplyScalar(z),y.copy(_).multiplyScalar(S.x).addScaledVector(v,-T.x).multiplyScalar(z),d[Y].add(C),d[w].add(C),d[R].add(C),m[Y].add(y),m[w].add(y),m[R].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let Y=0,w=L.length;Y<w;++Y){const R=L[Y],z=R.start,$=R.count;for(let X=z,ce=z+$;X<ce;X+=3)g(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const D=new te,P=new te,N=new te,I=new te;function O(Y){N.fromBufferAttribute(a,Y),I.copy(N);const w=d[Y];D.copy(w),D.sub(N.multiplyScalar(N.dot(w))).normalize(),P.crossVectors(I,w);const z=P.dot(m[Y])<0?-1:1;f.setXYZW(Y,D.x,D.y,D.z,z)}for(let Y=0,w=L.length;Y<w;++Y){const R=L[Y],z=R.start,$=R.count;for(let X=z,ce=z+$;X<ce;X+=3)O(e.getX(X+0)),O(e.getX(X+1)),O(e.getX(X+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Bi(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new te,u=new te,f=new te,d=new te,m=new te,p=new te,v=new te,_=new te;if(e)for(let x=0,S=e.count;x<S;x+=3){const T=e.getX(x+0),C=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,y),v.subVectors(f,u),_.subVectors(a,u),v.cross(_),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),d.add(v),m.add(v),p.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,S=n.count;x<S;x+=3)a.fromBufferAttribute(n,x+0),u.fromBufferAttribute(n,x+1),f.fromBufferAttribute(n,x+2),v.subVectors(f,u),_.subVectors(a,u),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)mn.fromBufferAttribute(e,n),mn.normalize(),e.setXYZ(n,mn.x,mn.y,mn.z)}toNonIndexed(){function e(d,m){const p=d.array,v=d.itemSize,_=d.normalized,x=new p.constructor(m.length*v);let S=0,T=0;for(let C=0,y=m.length;C<y;C++){d.isInterleavedBufferAttribute?S=m[C]*d.data.stride+d.offset:S=m[C]*v;for(let g=0;g<v;g++)x[T++]=p[S++]}return new Bi(x,v,_)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ui,r=this.index.array,a=this.attributes;for(const d in a){const m=a[d],p=e(m,r);n.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const m=[],p=u[d];for(let v=0,_=p.length;v<_;v++){const x=p[v],S=e(x,r);m.push(S)}n.morphAttributes[d]=m}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,m=f.length;d<m;d++){const p=f[d];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const a={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,x=p.length;_<x;_++){const S=p[_];v.push(S.toJSON(e.data))}v.length>0&&(a[m]=v,u=!0)}u&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const p in a){const v=a[p];this.setAttribute(p,v.clone(n))}const u=e.morphAttributes;for(const p in u){const v=[],_=u[p];for(let x=0,S=_.length;x<S;x++)v.push(_[x].clone(n));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let p=0,v=f.length;p<v;p++){const _=f[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const om=new Jt,Jr=new $_,xl=new ud,am=new te,yl=new te,Sl=new te,Ml=new te,Yc=new te,El=new te,lm=new te,wl=new te;class ot extends yn{constructor(e=new ui,n=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=a.length;u<f;u++){const d=a[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,u=r.morphAttributes.position,f=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(u&&d){El.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const v=d[m],_=u[m];v!==0&&(Yc.fromBufferAttribute(_,e),f?El.addScaledVector(Yc,v):El.addScaledVector(Yc.sub(n),v))}n.add(El)}return n}raycast(e,n){const r=this.geometry,a=this.material,u=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),xl.copy(r.boundingSphere),xl.applyMatrix4(u),Jr.copy(e.ray).recast(e.near),!(xl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(xl,am)===null||Jr.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(om.copy(u).invert(),Jr.copy(e.ray).applyMatrix4(om),!(r.boundingBox!==null&&Jr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Jr)))}_computeIntersections(e,n,r){let a;const u=this.geometry,f=this.material,d=u.index,m=u.attributes.position,p=u.attributes.uv,v=u.attributes.uv1,_=u.attributes.normal,x=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(f))for(let T=0,C=x.length;T<C;T++){const y=x[T],g=f[y.materialIndex],L=Math.max(y.start,S.start),D=Math.min(d.count,Math.min(y.start+y.count,S.start+S.count));for(let P=L,N=D;P<N;P+=3){const I=d.getX(P),O=d.getX(P+1),Y=d.getX(P+2);a=Tl(this,g,e,r,p,v,_,I,O,Y),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const T=Math.max(0,S.start),C=Math.min(d.count,S.start+S.count);for(let y=T,g=C;y<g;y+=3){const L=d.getX(y),D=d.getX(y+1),P=d.getX(y+2);a=Tl(this,f,e,r,p,v,_,L,D,P),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}else if(m!==void 0)if(Array.isArray(f))for(let T=0,C=x.length;T<C;T++){const y=x[T],g=f[y.materialIndex],L=Math.max(y.start,S.start),D=Math.min(m.count,Math.min(y.start+y.count,S.start+S.count));for(let P=L,N=D;P<N;P+=3){const I=P,O=P+1,Y=P+2;a=Tl(this,g,e,r,p,v,_,I,O,Y),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const T=Math.max(0,S.start),C=Math.min(m.count,S.start+S.count);for(let y=T,g=C;y<g;y+=3){const L=y,D=y+1,P=y+2;a=Tl(this,f,e,r,p,v,_,L,D,P),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}}}function sv(o,e,n,r,a,u,f,d){let m;if(e.side===Wn?m=r.intersectTriangle(f,u,a,!0,d):m=r.intersectTriangle(a,u,f,e.side===Ur,d),m===null)return null;wl.copy(d),wl.applyMatrix4(o.matrixWorld);const p=n.ray.origin.distanceTo(wl);return p<n.near||p>n.far?null:{distance:p,point:wl.clone(),object:o}}function Tl(o,e,n,r,a,u,f,d,m,p){o.getVertexPosition(d,yl),o.getVertexPosition(m,Sl),o.getVertexPosition(p,Ml);const v=sv(o,e,n,r,yl,Sl,Ml,lm);if(v){const _=new te;Si.getBarycoord(lm,yl,Sl,Ml,_),a&&(v.uv=Si.getInterpolatedAttribute(a,d,m,p,_,new Lt)),u&&(v.uv1=Si.getInterpolatedAttribute(u,d,m,p,_,new Lt)),f&&(v.normal=Si.getInterpolatedAttribute(f,d,m,p,_,new te),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new te,materialIndex:0};Si.getNormal(yl,Sl,Ml,x.normal),v.face=x,v.barycoord=_}return v}class nn extends ui{constructor(e=1,n=1,r=1,a=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:u,depthSegments:f};const d=this;a=Math.floor(a),u=Math.floor(u),f=Math.floor(f);const m=[],p=[],v=[],_=[];let x=0,S=0;T("z","y","x",-1,-1,r,n,e,f,u,0),T("z","y","x",1,-1,r,n,-e,f,u,1),T("x","z","y",1,1,e,r,n,a,f,2),T("x","z","y",1,-1,e,r,-n,a,f,3),T("x","y","z",1,-1,e,n,r,a,u,4),T("x","y","z",-1,-1,e,n,-r,a,u,5),this.setIndex(m),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(v,3)),this.setAttribute("uv",new gn(_,2));function T(C,y,g,L,D,P,N,I,O,Y,w){const R=P/O,z=N/Y,$=P/2,X=N/2,ce=I/2,fe=O+1,se=Y+1;let K=0,q=0;const me=new te;for(let ae=0;ae<se;ae++){const F=ae*z-X;for(let oe=0;oe<fe;oe++){const Le=oe*R-$;me[C]=Le*L,me[y]=F*D,me[g]=ce,p.push(me.x,me.y,me.z),me[C]=0,me[y]=0,me[g]=I>0?1:-1,v.push(me.x,me.y,me.z),_.push(oe/O),_.push(1-ae/Y),K+=1}}for(let ae=0;ae<Y;ae++)for(let F=0;F<O;F++){const oe=x+F+fe*ae,Le=x+F+fe*(ae+1),We=x+(F+1)+fe*(ae+1),Ze=x+(F+1)+fe*ae;m.push(oe,Le,Ze),m.push(Le,We,Ze),q+=6}d.addGroup(S,q,w),S+=q,x+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zs(o){const e={};for(const n in o){e[n]={};for(const r in o[n]){const a=o[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function In(o){const e={};for(let n=0;n<o.length;n++){const r=Zs(o[n]);for(const a in r)e[a]=r[a]}return e}function ov(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function ug(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const av={clone:Zs,merge:In};var lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=uv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=ov(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const f=this.uniforms[a].value;f&&f.isTexture?n.uniforms[a]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?n.uniforms[a]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[a]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[a]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[a]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[a]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[a]={type:"m4",value:f.toArray()}:n.uniforms[a]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class cg extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new te,um=new Lt,cm=new Lt;class Jn extends cg{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$f*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $f*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,n){return this.getViewBounds(e,um,cm),n.subVectors(cm,um)}setViewOffset(e,n,r,a,u,f){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ac*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,u=-.5*a;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,p=f.fullHeight;u+=f.offsetX*a/m,n-=f.offsetY*r/p,a*=f.width/m,r*=f.height/p}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+a,n,n-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hs=-90,Gs=1;class cv extends yn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jn(Hs,Gs,e,n);a.layers=this.layers,this.add(a);const u=new Jn(Hs,Gs,e,n);u.layers=this.layers,this.add(u);const f=new Jn(Hs,Gs,e,n);f.layers=this.layers,this.add(f);const d=new Jn(Hs,Gs,e,n);d.layers=this.layers,this.add(d);const m=new Jn(Hs,Gs,e,n);m.layers=this.layers,this.add(m);const p=new Jn(Hs,Gs,e,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,u,f,d,m]=n;for(const p of n)this.remove(p);if(e===Fi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Fl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of n)this.add(p),p.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,d,m,p,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,u),e.setRenderTarget(r,1,a),e.render(n,f),e.setRenderTarget(r,2,a),e.render(n,d),e.setRenderTarget(r,3,a),e.render(n,m),e.setRenderTarget(r,4,a),e.render(n,p),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,a),e.render(n,v),e.setRenderTarget(_,x,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class fg extends Un{constructor(e=[],n=as,r,a,u,f,d,m,p,v){super(e,n,r,a,u,f,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dg extends ki{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new fg(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new nn(5,5,5),u=new Hi({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:rr});u.uniforms.tEquirect.value=n;const f=new ot(a,u),d=n.minFilter;return n.minFilter===ss&&(n.minFilter=bn),new cv(1,10,this).update(e,f),n.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(e,n=!0,r=!0,a=!0){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(n,r,a);e.setRenderTarget(u)}}class Ni extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fv={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,u=null,f=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(p&&e.hand){f=!0;for(const C of e.hand.values()){const y=n.getJointPose(C,r),g=this._getHandJoint(p,C);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=v.position.distanceTo(_.position),S=.02,T=.005;p.inputState.pinching&&x>S+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=S-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&u!==null&&(a=u),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return d!==null&&(d.visible=a!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=f!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Ni;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}class cd{constructor(e,n=1,r=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=n,this.far=r}clone(){return new cd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dv extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class hv extends Un{constructor(e=null,n=1,r=1,a,u,f,d,m,p=xn,v=xn,_,x){super(null,f,d,m,p,v,a,u,_,x),this.isDataTexture=!0,this.image={data:e,width:n,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $c=new te,pv=new te,mv=new ht;class ns{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=$c.subVectors(r,n).cross(pv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta($c),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/a;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||mv.getNormalMatrix(e),a=this.coplanarPoint($c).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qr=new ud,gv=new Lt(.5,.5),Al=new te;class fd{constructor(e=new ns,n=new ns,r=new ns,a=new ns,u=new ns,f=new ns){this.planes=[e,n,r,a,u,f]}set(e,n,r,a,u,f){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(a),d[4].copy(u),d[5].copy(f),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Fi,r=!1){const a=this.planes,u=e.elements,f=u[0],d=u[1],m=u[2],p=u[3],v=u[4],_=u[5],x=u[6],S=u[7],T=u[8],C=u[9],y=u[10],g=u[11],L=u[12],D=u[13],P=u[14],N=u[15];if(a[0].setComponents(p-f,S-v,g-T,N-L).normalize(),a[1].setComponents(p+f,S+v,g+T,N+L).normalize(),a[2].setComponents(p+d,S+_,g+C,N+D).normalize(),a[3].setComponents(p-d,S-_,g-C,N-D).normalize(),r)a[4].setComponents(m,x,y,P).normalize(),a[5].setComponents(p-m,S-x,g-y,N-P).normalize();else if(a[4].setComponents(p-m,S-x,g-y,N-P).normalize(),n===Fi)a[5].setComponents(p+m,S+x,g+y,N+P).normalize();else if(n===Fl)a[5].setComponents(m,x,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const n=gv.distanceTo(e.center);return Qr.radius=.7071067811865476+n,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(Al.x=a.normal.x>0?e.max.x:e.min.x,Al.y=a.normal.y>0?e.max.y:e.min.y,Al.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zo extends Un{constructor(e,n,r=zi,a,u,f,d=xn,m=xn,p,v=ar,_=1){if(v!==ar&&v!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:n,depth:_};super(x,a,u,f,d,m,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ld(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class _v extends Zo{constructor(e,n=zi,r=as,a,u,f=xn,d=xn,m,p=ar){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,n,r,a,u,f,d,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hg extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jo extends ui{constructor(e=1,n=1,r=4,a=8,u=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:r,radialSegments:a,heightSegments:u},n=Math.max(0,n),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),u=Math.max(1,Math.floor(u));const f=[],d=[],m=[],p=[],v=n/2,_=Math.PI/2*e,x=n,S=2*_+x,T=r*2+u,C=a+1,y=new te,g=new te;for(let L=0;L<=T;L++){let D=0,P=0,N=0,I=0;if(L<=r){const w=L/r,R=w*Math.PI/2;P=-v-e*Math.cos(R),N=e*Math.sin(R),I=-e*Math.cos(R),D=w*_}else if(L<=r+u){const w=(L-r)/u;P=-v+w*n,N=e,I=0,D=_+w*x}else{const w=(L-r-u)/r,R=w*Math.PI/2;P=v+e*Math.sin(R),N=e*Math.cos(R),I=e*Math.sin(R),D=_+x+w*_}const O=Math.max(0,Math.min(1,D/S));let Y=0;L===0?Y=.5/a:L===T&&(Y=-.5/a);for(let w=0;w<=a;w++){const R=w/a,z=R*Math.PI*2,$=Math.sin(z),X=Math.cos(z);g.x=-N*X,g.y=P,g.z=N*$,d.push(g.x,g.y,g.z),y.set(-N*X,I,N*$),y.normalize(),m.push(y.x,y.y,y.z),p.push(R+Y,O)}if(L>0){const w=(L-1)*C;for(let R=0;R<a;R++){const z=w+R,$=w+R+1,X=L*C+R,ce=L*C+R+1;f.push(z,$,X),f.push($,ce,X)}}}this.setIndex(f),this.setAttribute("position",new gn(d,3)),this.setAttribute("normal",new gn(m,3)),this.setAttribute("uv",new gn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Di extends ui{constructor(e=1,n=1,r=1,a=32,u=1,f=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:u,openEnded:f,thetaStart:d,thetaLength:m};const p=this;a=Math.floor(a),u=Math.floor(u);const v=[],_=[],x=[],S=[];let T=0;const C=[],y=r/2;let g=0;L(),f===!1&&(e>0&&D(!0),n>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(S,2));function L(){const P=new te,N=new te;let I=0;const O=(n-e)/r;for(let Y=0;Y<=u;Y++){const w=[],R=Y/u,z=R*(n-e)+e;for(let $=0;$<=a;$++){const X=$/a,ce=X*m+d,fe=Math.sin(ce),se=Math.cos(ce);N.x=z*fe,N.y=-R*r+y,N.z=z*se,_.push(N.x,N.y,N.z),P.set(fe,O,se).normalize(),x.push(P.x,P.y,P.z),S.push(X,1-R),w.push(T++)}C.push(w)}for(let Y=0;Y<a;Y++)for(let w=0;w<u;w++){const R=C[w][Y],z=C[w+1][Y],$=C[w+1][Y+1],X=C[w][Y+1];(e>0||w!==0)&&(v.push(R,z,X),I+=3),(n>0||w!==u-1)&&(v.push(z,$,X),I+=3)}p.addGroup(g,I,0),g+=I}function D(P){const N=T,I=new Lt,O=new te;let Y=0;const w=P===!0?e:n,R=P===!0?1:-1;for(let $=1;$<=a;$++)_.push(0,y*R,0),x.push(0,R,0),S.push(.5,.5),T++;const z=T;for(let $=0;$<=a;$++){const ce=$/a*m+d,fe=Math.cos(ce),se=Math.sin(ce);O.x=w*se,O.y=y*R,O.z=w*fe,_.push(O.x,O.y,O.z),x.push(0,R,0),I.x=fe*.5+.5,I.y=se*.5*R+.5,S.push(I.x,I.y),T++}for(let $=0;$<a;$++){const X=N+$,ce=z+$;P===!0?v.push(ce,ce+1,X):v.push(ce+1,ce,X),Y+=3}p.addGroup(g,Y,P===!0?1:2),g+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn extends ui{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const u=e/2,f=n/2,d=Math.floor(r),m=Math.floor(a),p=d+1,v=m+1,_=e/d,x=n/m,S=[],T=[],C=[],y=[];for(let g=0;g<v;g++){const L=g*x-f;for(let D=0;D<p;D++){const P=D*_-u;T.push(P,-L,0),C.push(0,0,1),y.push(D/d),y.push(1-g/m)}}for(let g=0;g<m;g++)for(let L=0;L<d;L++){const D=L+p*g,P=L+p*(g+1),N=L+1+p*(g+1),I=L+1+p*g;S.push(D,P,I),S.push(P,N,I)}this.setIndex(S),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(C,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yo extends ui{constructor(e=1,n=32,r=16,a=0,u=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:u,thetaStart:f,thetaLength:d},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const m=Math.min(f+d,Math.PI);let p=0;const v=[],_=new te,x=new te,S=[],T=[],C=[],y=[];for(let g=0;g<=r;g++){const L=[],D=g/r;let P=0;g===0&&f===0?P=.5/n:g===r&&m===Math.PI&&(P=-.5/n);for(let N=0;N<=n;N++){const I=N/n;_.x=-e*Math.cos(a+I*u)*Math.sin(f+D*d),_.y=e*Math.cos(f+D*d),_.z=e*Math.sin(a+I*u)*Math.sin(f+D*d),T.push(_.x,_.y,_.z),x.copy(_).normalize(),C.push(x.x,x.y,x.z),y.push(I+P,1-D),L.push(p++)}v.push(L)}for(let g=0;g<r;g++)for(let L=0;L<n;L++){const D=v[g][L+1],P=v[g][L],N=v[g+1][L],I=v[g+1][L+1];(g!==0||f>0)&&S.push(D,P,I),(g!==r-1||m<Math.PI)&&S.push(P,N,I)}this.setIndex(S),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(C,3)),this.setAttribute("uv",new gn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vv extends Hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class It extends ta{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ng,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xv extends ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yv extends ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Bl extends yn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Sv extends Bl{constructor(e,n,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Kc=new Jt,fm=new te,dm=new te;class pg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fd,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;fm.setFromMatrixPosition(e.matrixWorld),n.position.copy(fm),dm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(dm),n.updateMatrixWorld(),Kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,n.coordinateSystem,n.reversedDepth),n.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Mv extends pg{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class hm extends Bl{constructor(e,n,r=0,a=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new Mv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class dd extends cg{constructor(e=-1,n=1,r=1,a=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let u=r-e,f=r+e,d=a+n,m=a-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,f=u+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(u,f,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Ev extends pg{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wv extends Bl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Ev}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class Tv extends Bl{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Av extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function pm(o,e,n,r){const a=Cv(r);switch(n){case Qm:return o*e;case tg:return o*e/a.components*a.byteLength;case id:return o*e/a.components*a.byteLength;case $s:return o*e*2/a.components*a.byteLength;case rd:return o*e*2/a.components*a.byteLength;case eg:return o*e*3/a.components*a.byteLength;case Mi:return o*e*4/a.components*a.byteLength;case sd:return o*e*4/a.components*a.byteLength;case Pl:case Ll:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Nl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vf:case yf:return Math.max(o,16)*Math.max(e,8)/4;case _f:case xf:return Math.max(o,8)*Math.max(e,8)/2;case Sf:case Mf:case wf:case Tf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ef:case Af:case Cf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bf:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Pf:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Df:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case If:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ff:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Of:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case kf:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Bf:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zf:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Hf:case Gf:case Wf:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Xf:case jf:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Yf:case qf:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Cv(o){switch(o){case Qn:case $m:return{byteLength:1,components:1};case qo:case Km:case or:return{byteLength:2,components:1};case td:case nd:return{byteLength:2,components:4};case zi:case ed:case Ui:return{byteLength:4,components:1};case Zm:case Jm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mg(){let o=null,e=!1,n=null,r=null;function a(u,f){n(u,f),r=o.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=o.requestAnimationFrame(a),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function Rv(o){const e=new WeakMap;function n(d,m){const p=d.array,v=d.usage,_=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,v),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,m,p){const v=m.array,_=m.updateRanges;if(o.bindBuffer(p,d),_.length===0)o.bufferSubData(p,0,v);else{_.sort((S,T)=>S.start-T.start);let x=0;for(let S=1;S<_.length;S++){const T=_[x],C=_[S];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++x,_[x]=C)}_.length=x+1;for(let S=0,T=_.length;S<T;S++){const C=_[S];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function f(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,n(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:a,remove:u,update:f}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uv=`#ifdef USE_AOMAP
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
#endif`,Fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ov=`#ifdef USE_BATCHING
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
#endif`,kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hv=`#ifdef USE_IRIDESCENCE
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
#endif`,Gv=`#ifdef USE_BUMPMAP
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
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Qv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#endif`,Sx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rx=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ty=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,Xy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,Yy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,Ky=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Jy=`#define STANDARD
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
}`,Qy=`#define STANDARD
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
}`,eS=`#define TOON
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
}`,tS=`#define TOON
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
}`,nS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,sS=`uniform vec3 color;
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
}`,oS=`uniform float rotation;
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
}`,aS=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:bv,alphahash_pars_fragment:Pv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Nv,alphatest_pars_fragment:Iv,aomap_fragment:Uv,aomap_pars_fragment:Fv,batching_pars_vertex:Ov,batching_vertex:kv,begin_vertex:Bv,beginnormal_vertex:zv,bsdfs:Vv,iridescence_fragment:Hv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Yv,color_fragment:qv,color_pars_fragment:$v,color_pars_vertex:Kv,color_vertex:Zv,common:Jv,cube_uv_reflection_fragment:Qv,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:rx,colorspace_fragment:sx,colorspace_pars_fragment:ox,envmap_fragment:ax,envmap_common_pars_fragment:lx,envmap_pars_fragment:ux,envmap_pars_vertex:cx,envmap_physical_pars_fragment:Sx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:hx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:_x,lights_lambert_fragment:vx,lights_lambert_pars_fragment:xx,lights_pars_begin:yx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Ex,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Cx,lights_fragment_begin:Rx,lights_fragment_maps:bx,lights_fragment_end:Px,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ix,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:kx,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Vx,morphcolor_vertex:Hx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:jx,normal_fragment_maps:Yx,normal_pars_fragment:qx,normal_pars_vertex:$x,normal_vertex:Kx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:ey,iridescence_pars_fragment:ty,opaque_fragment:ny,packing:iy,premultiplied_alpha_fragment:ry,project_vertex:sy,dithering_fragment:oy,dithering_pars_fragment:ay,roughnessmap_fragment:ly,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:cy,shadowmap_pars_vertex:fy,shadowmap_vertex:dy,shadowmask_pars_fragment:hy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:_y,specularmap_fragment:vy,specularmap_pars_fragment:xy,tonemapping_fragment:yy,tonemapping_pars_fragment:Sy,transmission_fragment:My,transmission_pars_fragment:Ey,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:Ay,worldpos_vertex:Cy,background_vert:Ry,background_frag:by,backgroundCube_vert:Py,backgroundCube_frag:Ly,cube_vert:Dy,cube_frag:Ny,depth_vert:Iy,depth_frag:Uy,distance_vert:Fy,distance_frag:Oy,equirect_vert:ky,equirect_frag:By,linedashed_vert:zy,linedashed_frag:Vy,meshbasic_vert:Hy,meshbasic_frag:Gy,meshlambert_vert:Wy,meshlambert_frag:Xy,meshmatcap_vert:jy,meshmatcap_frag:Yy,meshnormal_vert:qy,meshnormal_frag:$y,meshphong_vert:Ky,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:Qy,meshtoon_vert:eS,meshtoon_frag:tS,points_vert:nS,points_frag:iS,shadow_vert:rS,shadow_frag:sS,sprite_vert:oS,sprite_frag:aS},ke={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ii={basic:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:In([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:In([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:In([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new xt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:In([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:In([ke.points,ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:In([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:In([ke.common,ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:In([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:In([ke.sprite,ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:In([ke.common,ke.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:In([ke.lights,ke.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ii.physical={uniforms:In([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Cl={r:0,b:0,g:0},es=new Vi,lS=new Jt;function uS(o,e,n,r,a,u,f){const d=new xt(0);let m=u===!0?0:1,p,v,_=null,x=0,S=null;function T(D){let P=D.isScene===!0?D.background:null;return P&&P.isTexture&&(P=(D.backgroundBlurriness>0?n:e).get(P)),P}function C(D){let P=!1;const N=T(D);N===null?g(d,m):N&&N.isColor&&(g(N,1),P=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,f):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(o.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(D,P){const N=T(P);N&&(N.isCubeTexture||N.mapping===kl)?(v===void 0&&(v=new ot(new nn(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Zs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,O,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(v)),es.copy(P.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),v.material.uniforms.envMap.value=N,v.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(lS.makeRotationFromEuler(es)),v.material.toneMapped=At.getTransfer(N.colorSpace)!==Ut,(_!==N||x!==N.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,_=N,x=N.version,S=o.toneMapping),v.layers.enableAll(),D.unshift(v,v.geometry,v.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new ot(new Gn(2,2),new Hi({name:"BackgroundMaterial",uniforms:Zs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.toneMapped=At.getTransfer(N.colorSpace)!==Ut,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||x!==N.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,_=N,x=N.version,S=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function g(D,P){D.getRGB(Cl,ug(o)),r.buffers.color.setClear(Cl.r,Cl.g,Cl.b,P,f)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,P=1){d.set(D),m=P,g(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(D){m=D,g(d,m)},render:C,addToRenderList:y,dispose:L}}function cS(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},a=x(null);let u=a,f=!1;function d(R,z,$,X,ce){let fe=!1;const se=_(X,$,z);u!==se&&(u=se,p(u.object)),fe=S(R,X,$,ce),fe&&T(R,X,$,ce),ce!==null&&e.update(ce,o.ELEMENT_ARRAY_BUFFER),(fe||f)&&(f=!1,P(R,z,$,X),ce!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function m(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function _(R,z,$){const X=$.wireframe===!0;let ce=r[R.id];ce===void 0&&(ce={},r[R.id]=ce);let fe=ce[z.id];fe===void 0&&(fe={},ce[z.id]=fe);let se=fe[X];return se===void 0&&(se=x(m()),fe[X]=se),se}function x(R){const z=[],$=[],X=[];for(let ce=0;ce<n;ce++)z[ce]=0,$[ce]=0,X[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:X,object:R,attributes:{},index:null}}function S(R,z,$,X){const ce=u.attributes,fe=z.attributes;let se=0;const K=$.getAttributes();for(const q in K)if(K[q].location>=0){const ae=ce[q];let F=fe[q];if(F===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(F=R.instanceColor)),ae===void 0||ae.attribute!==F||F&&ae.data!==F.data)return!0;se++}return u.attributesNum!==se||u.index!==X}function T(R,z,$,X){const ce={},fe=z.attributes;let se=0;const K=$.getAttributes();for(const q in K)if(K[q].location>=0){let ae=fe[q];ae===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor));const F={};F.attribute=ae,ae&&ae.data&&(F.data=ae.data),ce[q]=F,se++}u.attributes=ce,u.attributesNum=se,u.index=X}function C(){const R=u.newAttributes;for(let z=0,$=R.length;z<$;z++)R[z]=0}function y(R){g(R,0)}function g(R,z){const $=u.newAttributes,X=u.enabledAttributes,ce=u.attributeDivisors;$[R]=1,X[R]===0&&(o.enableVertexAttribArray(R),X[R]=1),ce[R]!==z&&(o.vertexAttribDivisor(R,z),ce[R]=z)}function L(){const R=u.newAttributes,z=u.enabledAttributes;for(let $=0,X=z.length;$<X;$++)z[$]!==R[$]&&(o.disableVertexAttribArray($),z[$]=0)}function D(R,z,$,X,ce,fe,se){se===!0?o.vertexAttribIPointer(R,z,$,ce,fe):o.vertexAttribPointer(R,z,$,X,ce,fe)}function P(R,z,$,X){C();const ce=X.attributes,fe=$.getAttributes(),se=z.defaultAttributeValues;for(const K in fe){const q=fe[K];if(q.location>=0){let me=ce[K];if(me===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(me=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(me=R.instanceColor)),me!==void 0){const ae=me.normalized,F=me.itemSize,oe=e.get(me);if(oe===void 0)continue;const Le=oe.buffer,We=oe.type,Ze=oe.bytesPerElement,ne=We===o.INT||We===o.UNSIGNED_INT||me.gpuType===ed;if(me.isInterleavedBufferAttribute){const he=me.data,Ae=he.stride,He=me.offset;if(he.isInstancedInterleavedBuffer){for(let Ue=0;Ue<q.locationSize;Ue++)g(q.location+Ue,he.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ue=0;Ue<q.locationSize;Ue++)y(q.location+Ue);o.bindBuffer(o.ARRAY_BUFFER,Le);for(let Ue=0;Ue<q.locationSize;Ue++)D(q.location+Ue,F/q.locationSize,We,ae,Ae*Ze,(He+F/q.locationSize*Ue)*Ze,ne)}else{if(me.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)g(q.location+he,me.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let he=0;he<q.locationSize;he++)y(q.location+he);o.bindBuffer(o.ARRAY_BUFFER,Le);for(let he=0;he<q.locationSize;he++)D(q.location+he,F/q.locationSize,We,ae,F*Ze,F/q.locationSize*he*Ze,ne)}}else if(se!==void 0){const ae=se[K];if(ae!==void 0)switch(ae.length){case 2:o.vertexAttrib2fv(q.location,ae);break;case 3:o.vertexAttrib3fv(q.location,ae);break;case 4:o.vertexAttrib4fv(q.location,ae);break;default:o.vertexAttrib1fv(q.location,ae)}}}}L()}function N(){Y();for(const R in r){const z=r[R];for(const $ in z){const X=z[$];for(const ce in X)v(X[ce].object),delete X[ce];delete z[$]}delete r[R]}}function I(R){if(r[R.id]===void 0)return;const z=r[R.id];for(const $ in z){const X=z[$];for(const ce in X)v(X[ce].object),delete X[ce];delete z[$]}delete r[R.id]}function O(R){for(const z in r){const $=r[z];if($[R.id]===void 0)continue;const X=$[R.id];for(const ce in X)v(X[ce].object),delete X[ce];delete $[R.id]}}function Y(){w(),f=!0,u!==a&&(u=a,p(u.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:y,disableUnusedAttributes:L}}function fS(o,e,n){let r;function a(p){r=p}function u(p,v){o.drawArrays(r,p,v),n.update(v,r,1)}function f(p,v,_){_!==0&&(o.drawArraysInstanced(r,p,v,_),n.update(v,r,_))}function d(p,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,_);let S=0;for(let T=0;T<_;T++)S+=v[T];n.update(S,r,1)}function m(p,v,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<p.length;T++)f(p[T],v[T],x[T]);else{S.multiDrawArraysInstancedWEBGL(r,p,0,v,0,x,0,_);let T=0;for(let C=0;C<_;C++)T+=v[C]*x[C];n.update(T,r,1)}}this.setMode=a,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function dS(o,e,n,r){let a;function u(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");a=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function f(O){return!(O!==Mi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const Y=O===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Qn&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ui&&!Y)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const v=m(p);v!==p&&(ft("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=n.logarithmicDepthBuffer===!0,x=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),N=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:P,maxSamples:N,samples:I}}function hS(o){const e=this;let n=null,r=0,a=!1,u=!1;const f=new ns,d=new ht,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||r!==0||a;return a=x,r=_.length,S},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,x){n=v(_,x,0)},this.setState=function(_,x,S){const T=_.clippingPlanes,C=_.clipIntersection,y=_.clipShadows,g=o.get(_);if(!a||T===null||T.length===0||u&&!y)u?v(null):p();else{const L=u?0:r,D=L*4;let P=g.clippingState||null;m.value=P,P=v(T,x,D,S);for(let N=0;N!==D;++N)P[N]=n[N];g.clippingState=P,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,S,T){const C=_!==null?_.length:0;let y=null;if(C!==0){if(y=m.value,T!==!0||y===null){const g=S+C*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<g)&&(y=new Float32Array(g));for(let D=0,P=S;D!==C;++D,P+=4)f.copy(_[D]).applyMatrix4(L,d),f.normal.toArray(y,P),y[P+3]=f.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}function pS(o){let e=new WeakMap;function n(f,d){return d===hf?f.mapping=as:d===pf&&(f.mapping=qs),f}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===hf||d===pf)if(e.has(f)){const m=e.get(f).texture;return n(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const p=new dg(m.height);return p.fromEquirectangularTexture(o,f),e.set(f,p),f.addEventListener("dispose",a),n(p.texture,f.mapping)}else return null}}return f}function a(f){const d=f.target;d.removeEventListener("dispose",a);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}const Ir=4,mm=[.125,.215,.35,.446,.526,.582],rs=20,mS=256,Vo=new dd,gm=new xt;let Zc=null,Jc=0,Qc=0,ef=!1;const gS=new te;class _m{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,r=.1,a=100,u={}){const{size:f=256,position:d=gS}=u;Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,a,m,d),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Jc,Qc),this._renderer.xr.enabled=ef,e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===as||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:or,format:Mi,colorSpace:Ks,depthBuffer:!1},a=vm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vm(e,n,r);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=_S(u)),this._blurMaterial=xS(u,e,n),this._ggxMaterial=vS(u,e,n)}return a}_compileMaterial(e){const n=new ot(new ui,e);this._renderer.compile(n,Vo)}_sceneToCubeUV(e,n,r,a,u){const m=new Jn(90,1,n,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,S=_.toneMapping;_.getClearColor(gm),_.toneMapping=Oi,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ot(new nn,new Xo({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let g=!1;const L=e.background;L?L.isColor&&(y.color.copy(L),e.background=null,g=!0):(y.color.copy(gm),g=!0);for(let D=0;D<6;D++){const P=D%3;P===0?(m.up.set(0,p[D],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[D],u.y,u.z)):P===1?(m.up.set(0,0,p[D]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[D],u.z)):(m.up.set(0,p[D],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[D]));const N=this._cubeSize;Ws(a,P*N,D>2?N:0,N,N),_.setRenderTarget(a),g&&_.render(C,m),_.render(e,m)}_.toneMapping=S,_.autoClear=x,e.background=L}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===as||e.mapping===qs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());const u=a?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=u;const d=u.uniforms;d.envMap.value=e;const m=this._cubeSize;Ws(n,0,0,3*m,2*m),r.setRenderTarget(n),r.render(f,Vo)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodMeshes.length;for(let u=1;u<a;u++)this._applyGGXFilter(e,u-1,u);n.autoClear=r}_applyGGXFilter(e,n,r){const a=this._renderer,u=this._pingPongRenderTarget,f=this._ggxMaterial,d=this._lodMeshes[r];d.material=f;const m=f.uniforms,p=r/(this._lodMeshes.length-1),v=n/(this._lodMeshes.length-1),_=Math.sqrt(p*p-v*v),x=0+p*1.25,S=_*x,{_lodMax:T}=this,C=this._sizeLods[r],y=3*C*(r>T-Ir?r-T+Ir:0),g=4*(this._cubeSize-C);m.envMap.value=e.texture,m.roughness.value=S,m.mipInt.value=T-n,Ws(u,y,g,3*C,2*C),a.setRenderTarget(u),a.render(d,Vo),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=T-r,Ws(e,y,g,3*C,2*C),a.setRenderTarget(e),a.render(d,Vo)}_blur(e,n,r,a,u){const f=this._pingPongRenderTarget;this._halfBlur(e,f,n,r,a,"latitudinal",u),this._halfBlur(f,e,r,r,a,"longitudinal",u)}_halfBlur(e,n,r,a,u,f,d){const m=this._renderer,p=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[a];_.material=p;const x=p.uniforms,S=this._sizeLods[r]-1,T=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*rs-1),C=u/T,y=isFinite(u)?1+Math.floor(v*C):rs;y>rs&&ft(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${rs}`);const g=[];let L=0;for(let O=0;O<rs;++O){const Y=O/C,w=Math.exp(-Y*Y/2);g.push(w),O===0?L+=w:O<y&&(L+=2*w)}for(let O=0;O<g.length;O++)g[O]=g[O]/L;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=f==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:D}=this;x.dTheta.value=T,x.mipInt.value=D-r;const P=this._sizeLods[a],N=3*P*(a>D-Ir?a-D+Ir:0),I=4*(this._cubeSize-P);Ws(n,N,I,3*P,2*P),m.setRenderTarget(n),m.render(_,Vo)}}function _S(o){const e=[],n=[],r=[];let a=o;const u=o-Ir+1+mm.length;for(let f=0;f<u;f++){const d=Math.pow(2,a);e.push(d);let m=1/d;f>o-Ir?m=mm[f-o+Ir-1]:f===0&&(m=0),n.push(m);const p=1/(d-2),v=-p,_=1+p,x=[v,v,_,v,_,_,v,v,_,_,v,_],S=6,T=6,C=3,y=2,g=1,L=new Float32Array(C*T*S),D=new Float32Array(y*T*S),P=new Float32Array(g*T*S);for(let I=0;I<S;I++){const O=I%3*2/3-1,Y=I>2?0:-1,w=[O,Y,0,O+2/3,Y,0,O+2/3,Y+1,0,O,Y,0,O+2/3,Y+1,0,O,Y+1,0];L.set(w,C*T*I),D.set(x,y*T*I);const R=[I,I,I,I,I,I];P.set(R,g*T*I)}const N=new ui;N.setAttribute("position",new Bi(L,C)),N.setAttribute("uv",new Bi(D,y)),N.setAttribute("faceIndex",new Bi(P,g)),r.push(new ot(N,null)),a>Ir&&a--}return{lodMeshes:r,sizeLods:e,sigmas:n}}function vm(o,e,n){const r=new ki(o,e,n);return r.texture.mapping=kl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ws(o,e,n,r,a){o.viewport.set(e,n,r,a),o.scissor.set(e,n,r,a)}function vS(o,e,n){return new Hi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function xS(o,e,n){const r=new Float32Array(rs),a=new te(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:zl(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function xm(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function ym(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function yS(o){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===hf||m===pf,v=m===as||m===qs;if(p||v){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new _m(o)),_=p?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const S=d.image;return p&&S&&S.height>0||v&&S&&a(S)?(n===null&&(n=new _m(o)),_=p?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function a(d){let m=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&m++;return m===p}function u(d){const m=d.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function SS(o){const e={};function n(r){if(e[r]!==void 0)return e[r];const a=o.getExtension(r);return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&Ko("WebGLRenderer: "+r+" extension not supported."),a}}}function MS(o,e,n,r){const a={},u=new WeakMap;function f(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",f),delete a[x.id];const S=u.get(x);S&&(e.remove(S),u.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function d(_,x){return a[x.id]===!0||(x.addEventListener("dispose",f),a[x.id]=!0,n.memory.geometries++),x}function m(_){const x=_.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function p(_){const x=[],S=_.index,T=_.attributes.position;let C=0;if(S!==null){const L=S.array;C=S.version;for(let D=0,P=L.length;D<P;D+=3){const N=L[D+0],I=L[D+1],O=L[D+2];x.push(N,I,I,O,O,N)}}else if(T!==void 0){const L=T.array;C=T.version;for(let D=0,P=L.length/3-1;D<P;D+=3){const N=D+0,I=D+1,O=D+2;x.push(N,I,I,O,O,N)}}else return;const y=new(ig(x)?lg:ag)(x,1);y.version=C;const g=u.get(_);g&&e.remove(g),u.set(_,y)}function v(_){const x=u.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&p(_)}else p(_);return u.get(_)}return{get:d,update:m,getWireframeAttribute:v}}function ES(o,e,n){let r;function a(x){r=x}let u,f;function d(x){u=x.type,f=x.bytesPerElement}function m(x,S){o.drawElements(r,S,u,x*f),n.update(S,r,1)}function p(x,S,T){T!==0&&(o.drawElementsInstanced(r,S,u,x*f,T),n.update(S,r,T))}function v(x,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,u,x,0,T);let y=0;for(let g=0;g<T;g++)y+=S[g];n.update(y,r,1)}function _(x,S,T,C){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)p(x[g]/f,S[g],C[g]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,u,x,0,C,0,T);let g=0;for(let L=0;L<T;L++)g+=S[L]*C[L];n.update(g,r,1)}}this.setMode=a,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function wS(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,f,d){switch(n.calls++,f){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:Pt("WebGLInfo: Unknown draw mode:",f);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function TS(o,e,n){const r=new WeakMap,a=new Zt;function u(f,d,m){const p=f.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let R=function(){Y.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var S=R;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let P=0;T===!0&&(P=1),C===!0&&(P=2),y===!0&&(P=3);let N=d.attributes.position.count*P,I=1;N>e.maxTextureSize&&(I=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const O=new Float32Array(N*I*4*_),Y=new rg(O,N,I,_);Y.type=Ui,Y.needsUpdate=!0;const w=P*4;for(let z=0;z<_;z++){const $=g[z],X=L[z],ce=D[z],fe=N*I*4*z;for(let se=0;se<$.count;se++){const K=se*w;T===!0&&(a.fromBufferAttribute($,se),O[fe+K+0]=a.x,O[fe+K+1]=a.y,O[fe+K+2]=a.z,O[fe+K+3]=0),C===!0&&(a.fromBufferAttribute(X,se),O[fe+K+4]=a.x,O[fe+K+5]=a.y,O[fe+K+6]=a.z,O[fe+K+7]=0),y===!0&&(a.fromBufferAttribute(ce,se),O[fe+K+8]=a.x,O[fe+K+9]=a.y,O[fe+K+10]=a.z,O[fe+K+11]=ce.itemSize===4?a.w:1)}}x={count:_,texture:Y,size:new Lt(N,I)},r.set(d,x),d.addEventListener("dispose",R)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",f.morphTexture,n);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const C=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",C),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,n),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function AS(o,e,n,r){let a=new WeakMap;function u(m){const p=r.render.frame,v=m.geometry,_=e.get(m,v);if(a.get(_)!==p&&(e.update(_),a.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),a.get(m)!==p&&(n.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,o.ARRAY_BUFFER),a.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return _}function f(){a=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:u,dispose:f}}const CS={[Vm]:"LINEAR_TONE_MAPPING",[Hm]:"REINHARD_TONE_MAPPING",[Gm]:"CINEON_TONE_MAPPING",[Wm]:"ACES_FILMIC_TONE_MAPPING",[jm]:"AGX_TONE_MAPPING",[Ym]:"NEUTRAL_TONE_MAPPING",[Xm]:"CUSTOM_TONE_MAPPING"};function RS(o,e,n,r,a){const u=new ki(e,n,{type:o,depthBuffer:r,stencilBuffer:a}),f=new ki(e,n,{type:or,depthBuffer:!1,stencilBuffer:!1}),d=new ui;d.setAttribute("position",new gn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new gn([0,2,0,0,2,0],2));const m=new vv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ot(d,m),v=new dd(-1,1,1,-1,0,1);let _=null,x=null,S=!1,T,C=null,y=[],g=!1;this.setSize=function(L,D){u.setSize(L,D),f.setSize(L,D);for(let P=0;P<y.length;P++){const N=y[P];N.setSize&&N.setSize(L,D)}},this.setEffects=function(L){y=L,g=y.length>0&&y[0].isRenderPass===!0;const D=u.width,P=u.height;for(let N=0;N<y.length;N++){const I=y[N];I.setSize&&I.setSize(D,P)}},this.begin=function(L,D){if(S||L.toneMapping===Oi&&y.length===0)return!1;if(C=D,D!==null){const P=D.width,N=D.height;(u.width!==P||u.height!==N)&&this.setSize(P,N)}return g===!1&&L.setRenderTarget(u),T=L.toneMapping,L.toneMapping=Oi,!0},this.hasRenderPass=function(){return g},this.end=function(L,D){L.toneMapping=T,S=!0;let P=u,N=f;for(let I=0;I<y.length;I++){const O=y[I];if(O.enabled!==!1&&(O.render(L,N,P,D),O.needsSwap!==!1)){const Y=P;P=N,N=Y}}if(_!==L.outputColorSpace||x!==L.toneMapping){_=L.outputColorSpace,x=L.toneMapping,m.defines={},At.getTransfer(_)===Ut&&(m.defines.SRGB_TRANSFER="");const I=CS[x];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=P.texture,L.setRenderTarget(C),L.render(p,v),C=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f.dispose(),d.dispose(),m.dispose()}}const gg=new Un,Kf=new Zo(1,1),_g=new rg,vg=new Y_,xg=new fg,Sm=[],Mm=[],Em=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Qs(o,e,n){const r=o[0];if(r<=0||r>0)return o;const a=e*n;let u=Sm[a];if(u===void 0&&(u=new Float32Array(a),Sm[a]=u),e!==0){r.toArray(u,0);for(let f=1,d=0;f!==e;++f)d+=n,o[f].toArray(u,d)}return u}function an(o,e){if(o.length!==e.length)return!1;for(let n=0,r=o.length;n<r;n++)if(o[n]!==e[n])return!1;return!0}function ln(o,e){for(let n=0,r=e.length;n<r;n++)o[n]=e[n]}function Vl(o,e){let n=Mm[e];n===void 0&&(n=new Int32Array(e),Mm[e]=n);for(let r=0;r!==e;++r)n[r]=o.allocateTextureUnit();return n}function bS(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function PS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;o.uniform2fv(this.addr,e),ln(n,e)}}function LS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(an(n,e))return;o.uniform3fv(this.addr,e),ln(n,e)}}function DS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;o.uniform4fv(this.addr,e),ln(n,e)}}function NS(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(an(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),ln(n,e)}else{if(an(n,r))return;Tm.set(r),o.uniformMatrix2fv(this.addr,!1,Tm),ln(n,r)}}function IS(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(an(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),ln(n,e)}else{if(an(n,r))return;wm.set(r),o.uniformMatrix3fv(this.addr,!1,wm),ln(n,r)}}function US(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(an(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),ln(n,e)}else{if(an(n,r))return;Em.set(r),o.uniformMatrix4fv(this.addr,!1,Em),ln(n,r)}}function FS(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function OS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;o.uniform2iv(this.addr,e),ln(n,e)}}function kS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;o.uniform3iv(this.addr,e),ln(n,e)}}function BS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;o.uniform4iv(this.addr,e),ln(n,e)}}function zS(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function VS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(an(n,e))return;o.uniform2uiv(this.addr,e),ln(n,e)}}function HS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(an(n,e))return;o.uniform3uiv(this.addr,e),ln(n,e)}}function GS(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(an(n,e))return;o.uniform4uiv(this.addr,e),ln(n,e)}}function WS(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a);let u;this.type===o.SAMPLER_2D_SHADOW?(Kf.compareFunction=n.isReversedDepthBuffer()?ad:od,u=Kf):u=gg,n.setTexture2D(e||u,a)}function XS(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||vg,a)}function jS(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||xg,a)}function YS(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||_g,a)}function qS(o){switch(o){case 5126:return bS;case 35664:return PS;case 35665:return LS;case 35666:return DS;case 35674:return NS;case 35675:return IS;case 35676:return US;case 5124:case 35670:return FS;case 35667:case 35671:return OS;case 35668:case 35672:return kS;case 35669:case 35673:return BS;case 5125:return zS;case 36294:return VS;case 36295:return HS;case 36296:return GS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return YS}}function $S(o,e){o.uniform1fv(this.addr,e)}function KS(o,e){const n=Qs(e,this.size,2);o.uniform2fv(this.addr,n)}function ZS(o,e){const n=Qs(e,this.size,3);o.uniform3fv(this.addr,n)}function JS(o,e){const n=Qs(e,this.size,4);o.uniform4fv(this.addr,n)}function QS(o,e){const n=Qs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function eM(o,e){const n=Qs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function tM(o,e){const n=Qs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function nM(o,e){o.uniform1iv(this.addr,e)}function iM(o,e){o.uniform2iv(this.addr,e)}function rM(o,e){o.uniform3iv(this.addr,e)}function sM(o,e){o.uniform4iv(this.addr,e)}function oM(o,e){o.uniform1uiv(this.addr,e)}function aM(o,e){o.uniform2uiv(this.addr,e)}function lM(o,e){o.uniform3uiv(this.addr,e)}function uM(o,e){o.uniform4uiv(this.addr,e)}function cM(o,e,n){const r=this.cache,a=e.length,u=Vl(n,a);an(r,u)||(o.uniform1iv(this.addr,u),ln(r,u));let f;this.type===o.SAMPLER_2D_SHADOW?f=Kf:f=gg;for(let d=0;d!==a;++d)n.setTexture2D(e[d]||f,u[d])}function fM(o,e,n){const r=this.cache,a=e.length,u=Vl(n,a);an(r,u)||(o.uniform1iv(this.addr,u),ln(r,u));for(let f=0;f!==a;++f)n.setTexture3D(e[f]||vg,u[f])}function dM(o,e,n){const r=this.cache,a=e.length,u=Vl(n,a);an(r,u)||(o.uniform1iv(this.addr,u),ln(r,u));for(let f=0;f!==a;++f)n.setTextureCube(e[f]||xg,u[f])}function hM(o,e,n){const r=this.cache,a=e.length,u=Vl(n,a);an(r,u)||(o.uniform1iv(this.addr,u),ln(r,u));for(let f=0;f!==a;++f)n.setTexture2DArray(e[f]||_g,u[f])}function pM(o){switch(o){case 5126:return $S;case 35664:return KS;case 35665:return ZS;case 35666:return JS;case 35674:return QS;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return hM}}class mM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=qS(n.type)}}class gM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=pM(n.type)}}class _M{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let u=0,f=a.length;u!==f;++u){const d=a[u];d.setValue(e,n[d.id],r)}}}const tf=/(\w+)(\])?(\[|\.)?/g;function Am(o,e){o.seq.push(e),o.map[e.id]=e}function vM(o,e,n){const r=o.name,a=r.length;for(tf.lastIndex=0;;){const u=tf.exec(r),f=tf.lastIndex;let d=u[1];const m=u[2]==="]",p=u[3];if(m&&(d=d|0),p===void 0||p==="["&&f+2===a){Am(n,p===void 0?new mM(d,o,e):new gM(d,o,e));break}else{let _=n.map[d];_===void 0&&(_=new _M(d),Am(n,_)),n=_}}}class Il{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const d=e.getActiveUniform(n,f),m=e.getUniformLocation(n,d.name);vM(d,m,this)}const a=[],u=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(f):u.push(f);a.length>0&&(this.seq=a.concat(u))}setValue(e,n,r,a){const u=this.map[n];u!==void 0&&u.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let u=0,f=n.length;u!==f;++u){const d=n[u],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,u=e.length;a!==u;++a){const f=e[a];f.id in n&&r.push(f)}return r}}function Cm(o,e,n){const r=o.createShader(e);return o.shaderSource(r,n),o.compileShader(r),r}const xM=37297;let yM=0;function SM(o,e){const n=o.split(`
`),r=[],a=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let f=a;f<u;f++){const d=f+1;r.push(`${d===e?">":" "} ${d}: ${n[f]}`)}return r.join(`
`)}const Rm=new ht;function MM(o){At._getMatrix(Rm,At.workingColorSpace,o);const e=`mat3( ${Rm.elements.map(n=>n.toFixed(4))} )`;switch(At.getTransfer(o)){case Ul:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function bm(o,e,n){const r=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const d=parseInt(f[1]);return n.toUpperCase()+`

`+u+`

`+SM(o.getShaderSource(e),d)}else return u}function EM(o,e){const n=MM(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const wM={[Vm]:"Linear",[Hm]:"Reinhard",[Gm]:"Cineon",[Wm]:"ACESFilmic",[jm]:"AgX",[Ym]:"Neutral",[Xm]:"Custom"};function TM(o,e){const n=wM[e];return n===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Rl=new te;function AM(){At.getLuminanceCoefficients(Rl);const o=Rl.x.toFixed(4),e=Rl.y.toFixed(4),n=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function RM(o){const e=[];for(const n in o){const r=o[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function bM(o,e){const n={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const u=o.getActiveAttrib(e,a),f=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[f]={type:u.type,location:o.getAttribLocation(e,f),locationSize:d}}return n}function Wo(o){return o!==""}function Pm(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lm(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(o){return o.replace(PM,DM)}const LM=new Map;function DM(o,e){let n=mt[e];if(n===void 0){const r=LM.get(e);if(r!==void 0)n=mt[r],ft('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Zf(n)}const NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(o){return o.replace(NM,IM)}function IM(o,e,n,r){let a="";for(let u=parseInt(e);u<parseInt(n);u++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return a}function Nm(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const UM={[bl]:"SHADOWMAP_TYPE_PCF",[Go]:"SHADOWMAP_TYPE_VSM"};function FM(o){return UM[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const OM={[as]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[kl]:"ENVMAP_TYPE_CUBE_UV"};function kM(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":OM[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const BM={[qs]:"ENVMAP_MODE_REFRACTION"};function zM(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VM={[zm]:"ENVMAP_BLENDING_MULTIPLY",[R_]:"ENVMAP_BLENDING_MIX",[b_]:"ENVMAP_BLENDING_ADD"};function HM(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":VM[o.combine]||"ENVMAP_BLENDING_NONE"}function GM(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function WM(o,e,n,r){const a=o.getContext(),u=n.defines;let f=n.vertexShader,d=n.fragmentShader;const m=FM(n),p=kM(n),v=zM(n),_=HM(n),x=GM(n),S=CM(n),T=RM(u),C=a.createProgram();let y,g,L=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Wo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(y=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+v:"",n.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oi?"#define TONE_MAPPING":"",n.toneMapping!==Oi?mt.tonemapping_pars_fragment:"",n.toneMapping!==Oi?TM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,EM("linearToOutputTexel",n.outputColorSpace),AM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wo).join(`
`)),f=Zf(f),f=Pm(f,n),f=Lm(f,n),d=Zf(d),d=Pm(d,n),d=Lm(d,n),f=Dm(f),d=Dm(d),n.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const D=L+y+f,P=L+g+d,N=Cm(a,a.VERTEX_SHADER,D),I=Cm(a,a.FRAGMENT_SHADER,P);a.attachShader(C,N),a.attachShader(C,I),n.index0AttributeName!==void 0?a.bindAttribLocation(C,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(C,0,"position"),a.linkProgram(C);function O(z){if(o.debug.checkShaderErrors){const $=a.getProgramInfoLog(C)||"",X=a.getShaderInfoLog(N)||"",ce=a.getShaderInfoLog(I)||"",fe=$.trim(),se=X.trim(),K=ce.trim();let q=!0,me=!0;if(a.getProgramParameter(C,a.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(a,C,N,I);else{const ae=bm(a,N,"vertex"),F=bm(a,I,"fragment");Pt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(C,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+fe+`
`+ae+`
`+F)}else fe!==""?ft("WebGLProgram: Program Info Log:",fe):(se===""||K==="")&&(me=!1);me&&(z.diagnostics={runnable:q,programLog:fe,vertexShader:{log:se,prefix:y},fragmentShader:{log:K,prefix:g}})}a.deleteShader(N),a.deleteShader(I),Y=new Il(a,C),w=bM(a,C)}let Y;this.getUniforms=function(){return Y===void 0&&O(this),Y};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(C,xM)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(C),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yM++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=N,this.fragmentShader=I,this}let XM=0;class jM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),u=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(a)===!1&&(f.add(a),a.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new YM(e),n.set(e,r)),r}}class YM{constructor(e){this.id=XM++,this.code=e,this.usedTimes=0}}function qM(o,e,n,r,a,u,f){const d=new sg,m=new jM,p=new Set,v=[],_=new Map,x=a.logarithmicDepthBuffer;let S=a.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return p.add(w),w===0?"uv":`uv${w}`}function y(w,R,z,$,X){const ce=$.fog,fe=X.geometry,se=w.isMeshStandardMaterial?$.environment:null,K=(w.isMeshStandardMaterial?n:e).get(w.envMap||se),q=K&&K.mapping===kl?K.image.height:null,me=T[w.type];w.precision!==null&&(S=a.getMaxPrecision(w.precision),S!==w.precision&&ft("WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const ae=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,F=ae!==void 0?ae.length:0;let oe=0;fe.morphAttributes.position!==void 0&&(oe=1),fe.morphAttributes.normal!==void 0&&(oe=2),fe.morphAttributes.color!==void 0&&(oe=3);let Le,We,Ze,ne;if(me){const St=Ii[me];Le=St.vertexShader,We=St.fragmentShader}else Le=w.vertexShader,We=w.fragmentShader,m.update(w),Ze=m.getVertexShaderID(w),ne=m.getFragmentShaderID(w);const he=o.getRenderTarget(),Ae=o.state.buffers.depth.getReversed(),He=X.isInstancedMesh===!0,Ue=X.isBatchedMesh===!0,at=!!w.map,zt=!!w.matcap,dt=!!K,Et=!!w.aoMap,ue=!!w.lightMap,ut=!!w.bumpMap,Ot=!!w.normalMap,k=!!w.displacementMap,kt=!!w.emissiveMap,gt=!!w.metalnessMap,yt=!!w.roughnessMap,Xe=w.anisotropy>0,b=w.clearcoat>0,M=w.dispersion>0,W=w.iridescence>0,pe=w.sheen>0,J=w.transmission>0,V=Xe&&!!w.anisotropyMap,ye=b&&!!w.clearcoatMap,ge=b&&!!w.clearcoatNormalMap,Se=b&&!!w.clearcoatRoughnessMap,de=W&&!!w.iridescenceMap,_e=W&&!!w.iridescenceThicknessMap,we=pe&&!!w.sheenColorMap,Oe=pe&&!!w.sheenRoughnessMap,ze=!!w.specularMap,Pe=!!w.specularColorMap,it=!!w.specularIntensityMap,H=J&&!!w.transmissionMap,Ie=J&&!!w.thicknessMap,Me=!!w.gradientMap,Ne=!!w.alphaMap,xe=w.alphaTest>0,ve=!!w.alphaHash,Re=!!w.extensions;let st=Oi;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(st=o.toneMapping);const Ct={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:Le,fragmentShader:We,defines:w.defines,customVertexShaderID:Ze,customFragmentShaderID:ne,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Ue,batchingColor:Ue&&X._colorsTexture!==null,instancing:He,instancingColor:He&&X.instanceColor!==null,instancingMorph:He&&X.morphTexture!==null,outputColorSpace:he===null?o.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ks,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:zt,envMap:dt,envMapMode:dt&&K.mapping,envMapCubeUVHeight:q,aoMap:Et,lightMap:ue,bumpMap:ut,normalMap:Ot,displacementMap:k,emissiveMap:kt,normalMapObjectSpace:Ot&&w.normalMapType===D_,normalMapTangentSpace:Ot&&w.normalMapType===ng,metalnessMap:gt,roughnessMap:yt,anisotropy:Xe,anisotropyMap:V,clearcoat:b,clearcoatMap:ye,clearcoatNormalMap:ge,clearcoatRoughnessMap:Se,dispersion:M,iridescence:W,iridescenceMap:de,iridescenceThicknessMap:_e,sheen:pe,sheenColorMap:we,sheenRoughnessMap:Oe,specularMap:ze,specularColorMap:Pe,specularIntensityMap:it,transmission:J,transmissionMap:H,thicknessMap:Ie,gradientMap:Me,opaque:w.transparent===!1&&w.blending===Xs&&w.alphaToCoverage===!1,alphaMap:Ne,alphaTest:xe,alphaHash:ve,combine:w.combine,mapUv:at&&C(w.map.channel),aoMapUv:Et&&C(w.aoMap.channel),lightMapUv:ue&&C(w.lightMap.channel),bumpMapUv:ut&&C(w.bumpMap.channel),normalMapUv:Ot&&C(w.normalMap.channel),displacementMapUv:k&&C(w.displacementMap.channel),emissiveMapUv:kt&&C(w.emissiveMap.channel),metalnessMapUv:gt&&C(w.metalnessMap.channel),roughnessMapUv:yt&&C(w.roughnessMap.channel),anisotropyMapUv:V&&C(w.anisotropyMap.channel),clearcoatMapUv:ye&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:ge&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&C(w.sheenRoughnessMap.channel),specularMapUv:ze&&C(w.specularMap.channel),specularColorMapUv:Pe&&C(w.specularColorMap.channel),specularIntensityMapUv:it&&C(w.specularIntensityMap.channel),transmissionMapUv:H&&C(w.transmissionMap.channel),thicknessMapUv:Ie&&C(w.thicknessMap.channel),alphaMapUv:Ne&&C(w.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(Ot||Xe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!fe.attributes.uv&&(at||Ne),fog:!!ce,useFog:w.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Ae,skinning:X.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:oe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:st,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Ut,decodeVideoTextureEmissive:kt&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nr,flipSided:w.side===Wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Re&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&w.extensions.multiDraw===!0||Ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ct.vertexUv1s=p.has(1),Ct.vertexUv2s=p.has(2),Ct.vertexUv3s=p.has(3),p.clear(),Ct}function g(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const z in w.defines)R.push(z),R.push(w.defines[z]);return w.isRawShaderMaterial===!1&&(L(R,w),D(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function L(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function D(w,R){d.disableAll(),R.instancing&&d.enable(0),R.instancingColor&&d.enable(1),R.instancingMorph&&d.enable(2),R.matcap&&d.enable(3),R.envMap&&d.enable(4),R.normalMapObjectSpace&&d.enable(5),R.normalMapTangentSpace&&d.enable(6),R.clearcoat&&d.enable(7),R.iridescence&&d.enable(8),R.alphaTest&&d.enable(9),R.vertexColors&&d.enable(10),R.vertexAlphas&&d.enable(11),R.vertexUv1s&&d.enable(12),R.vertexUv2s&&d.enable(13),R.vertexUv3s&&d.enable(14),R.vertexTangents&&d.enable(15),R.anisotropy&&d.enable(16),R.alphaHash&&d.enable(17),R.batching&&d.enable(18),R.dispersion&&d.enable(19),R.batchingColor&&d.enable(20),R.gradientMap&&d.enable(21),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function P(w){const R=T[w.type];let z;if(R){const $=Ii[R];z=av.clone($.uniforms)}else z=w.uniforms;return z}function N(w,R){let z=_.get(R);return z!==void 0?++z.usedTimes:(z=new WM(o,R,w,u),v.push(z),_.set(R,z)),z}function I(w){if(--w.usedTimes===0){const R=v.indexOf(w);v[R]=v[v.length-1],v.pop(),_.delete(w.cacheKey),w.destroy()}}function O(w){m.remove(w)}function Y(){m.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:P,acquireProgram:N,releaseProgram:I,releaseShaderCache:O,programs:v,dispose:Y}}function $M(){let o=new WeakMap;function e(f){return o.has(f)}function n(f){let d=o.get(f);return d===void 0&&(d={},o.set(f,d)),d}function r(f){o.delete(f)}function a(f,d,m){o.get(f)[d]=m}function u(){o=new WeakMap}return{has:e,get:n,remove:r,update:a,dispose:u}}function KM(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Im(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Um(){const o=[];let e=0;const n=[],r=[],a=[];function u(){e=0,n.length=0,r.length=0,a.length=0}function f(_,x,S,T,C,y){let g=o[e];return g===void 0?(g={id:_.id,object:_,geometry:x,material:S,groupOrder:T,renderOrder:_.renderOrder,z:C,group:y},o[e]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=S,g.groupOrder=T,g.renderOrder=_.renderOrder,g.z=C,g.group=y),e++,g}function d(_,x,S,T,C,y){const g=f(_,x,S,T,C,y);S.transmission>0?r.push(g):S.transparent===!0?a.push(g):n.push(g)}function m(_,x,S,T,C,y){const g=f(_,x,S,T,C,y);S.transmission>0?r.unshift(g):S.transparent===!0?a.unshift(g):n.unshift(g)}function p(_,x){n.length>1&&n.sort(_||KM),r.length>1&&r.sort(x||Im),a.length>1&&a.sort(x||Im)}function v(){for(let _=e,x=o.length;_<x;_++){const S=o[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:a,init:u,push:d,unshift:m,finish:v,sort:p}}function ZM(){let o=new WeakMap;function e(r,a){const u=o.get(r);let f;return u===void 0?(f=new Um,o.set(r,[f])):a>=u.length?(f=new Um,u.push(f)):f=u[a],f}function n(){o=new WeakMap}return{get:e,dispose:n}}function JM(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new xt};break;case"SpotLight":n={position:new te,direction:new te,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new te,halfWidth:new te,halfHeight:new te};break}return o[e.id]=n,n}}}function QM(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let eE=0;function tE(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function nE(o){const e=new JM,n=QM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new te);const a=new te,u=new Jt,f=new Jt;function d(p){let v=0,_=0,x=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let S=0,T=0,C=0,y=0,g=0,L=0,D=0,P=0,N=0,I=0,O=0;p.sort(tE);for(let w=0,R=p.length;w<R;w++){const z=p[w],$=z.color,X=z.intensity,ce=z.distance;let fe=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===$s?fe=z.shadow.map.texture:fe=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=$.r*X,_+=$.g*X,x+=$.b*X;else if(z.isLightProbe){for(let se=0;se<9;se++)r.probe[se].addScaledVector(z.sh.coefficients[se],X);O++}else if(z.isDirectionalLight){const se=e.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const K=z.shadow,q=n.get(z);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,r.directionalShadow[S]=q,r.directionalShadowMap[S]=fe,r.directionalShadowMatrix[S]=z.shadow.matrix,L++}r.directional[S]=se,S++}else if(z.isSpotLight){const se=e.get(z);se.position.setFromMatrixPosition(z.matrixWorld),se.color.copy($).multiplyScalar(X),se.distance=ce,se.coneCos=Math.cos(z.angle),se.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),se.decay=z.decay,r.spot[C]=se;const K=z.shadow;if(z.map&&(r.spotLightMap[N]=z.map,N++,K.updateMatrices(z),z.castShadow&&I++),r.spotLightMatrix[C]=K.matrix,z.castShadow){const q=n.get(z);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,r.spotShadow[C]=q,r.spotShadowMap[C]=fe,P++}C++}else if(z.isRectAreaLight){const se=e.get(z);se.color.copy($).multiplyScalar(X),se.halfWidth.set(z.width*.5,0,0),se.halfHeight.set(0,z.height*.5,0),r.rectArea[y]=se,y++}else if(z.isPointLight){const se=e.get(z);if(se.color.copy(z.color).multiplyScalar(z.intensity),se.distance=z.distance,se.decay=z.decay,z.castShadow){const K=z.shadow,q=n.get(z);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,r.pointShadow[T]=q,r.pointShadowMap[T]=fe,r.pointShadowMatrix[T]=z.shadow.matrix,D++}r.point[T]=se,T++}else if(z.isHemisphereLight){const se=e.get(z);se.skyColor.copy(z.color).multiplyScalar(X),se.groundColor.copy(z.groundColor).multiplyScalar(X),r.hemi[g]=se,g++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const Y=r.hash;(Y.directionalLength!==S||Y.pointLength!==T||Y.spotLength!==C||Y.rectAreaLength!==y||Y.hemiLength!==g||Y.numDirectionalShadows!==L||Y.numPointShadows!==D||Y.numSpotShadows!==P||Y.numSpotMaps!==N||Y.numLightProbes!==O)&&(r.directional.length=S,r.spot.length=C,r.rectArea.length=y,r.point.length=T,r.hemi.length=g,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=P,r.spotShadowMap.length=P,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=P+N-I,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=O,Y.directionalLength=S,Y.pointLength=T,Y.spotLength=C,Y.rectAreaLength=y,Y.hemiLength=g,Y.numDirectionalShadows=L,Y.numPointShadows=D,Y.numSpotShadows=P,Y.numSpotMaps=N,Y.numLightProbes=O,r.version=eE++)}function m(p,v){let _=0,x=0,S=0,T=0,C=0;const y=v.matrixWorldInverse;for(let g=0,L=p.length;g<L;g++){const D=p[g];if(D.isDirectionalLight){const P=r.directional[_];P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),_++}else if(D.isSpotLight){const P=r.spot[S];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(D.matrixWorld),a.setFromMatrixPosition(D.target.matrixWorld),P.direction.sub(a),P.direction.transformDirection(y),S++}else if(D.isRectAreaLight){const P=r.rectArea[T];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),f.identity(),u.copy(D.matrixWorld),u.premultiply(y),f.extractRotation(u),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),P.halfWidth.applyMatrix4(f),P.halfHeight.applyMatrix4(f),T++}else if(D.isPointLight){const P=r.point[x];P.position.setFromMatrixPosition(D.matrixWorld),P.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const P=r.hemi[C];P.direction.setFromMatrixPosition(D.matrixWorld),P.direction.transformDirection(y),C++}}}return{setup:d,setupView:m,state:r}}function Fm(o){const e=new nE(o),n=[],r=[];function a(v){p.camera=v,n.length=0,r.length=0}function u(v){n.push(v)}function f(v){r.push(v)}function d(){e.setup(n)}function m(v){e.setupView(n,v)}const p={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:m,pushLight:u,pushShadow:f}}function iE(o){let e=new WeakMap;function n(a,u=0){const f=e.get(a);let d;return f===void 0?(d=new Fm(o),e.set(a,[d])):u>=f.length?(d=new Fm(o),f.push(d)):d=f[u],d}function r(){e=new WeakMap}return{get:n,dispose:r}}const rE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oE=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],aE=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],Om=new Jt,Ho=new te,nf=new te;function lE(o,e,n){let r=new fd;const a=new Lt,u=new Lt,f=new Zt,d=new xv,m=new yv,p={},v=n.maxTextureSize,_={[Ur]:Wn,[Wn]:Ur,[nr]:nr},x=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:rE,fragmentShader:sE}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const T=new ui;T.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new ot(T,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let g=this.type;this.render=function(I,O,Y){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;I.type===Bm&&(ft("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),I.type=bl);const w=o.getRenderTarget(),R=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),$=o.state;$.setBlending(rr),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const X=g!==this.type;X&&O.traverse(function(ce){ce.material&&(Array.isArray(ce.material)?ce.material.forEach(fe=>fe.needsUpdate=!0):ce.material.needsUpdate=!0)});for(let ce=0,fe=I.length;ce<fe;ce++){const se=I[ce],K=se.shadow;if(K===void 0){ft("WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;a.copy(K.mapSize);const q=K.getFrameExtents();if(a.multiply(q),u.copy(K.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(u.x=Math.floor(v/q.x),a.x=u.x*q.x,K.mapSize.x=u.x),a.y>v&&(u.y=Math.floor(v/q.y),a.y=u.y*q.y,K.mapSize.y=u.y)),K.map===null||X===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Go){if(se.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new ki(a.x,a.y,{format:$s,type:or,minFilter:bn,magFilter:bn,generateMipmaps:!1}),K.map.texture.name=se.name+".shadowMap",K.map.depthTexture=new Zo(a.x,a.y,Ui),K.map.depthTexture.name=se.name+".shadowMapDepth",K.map.depthTexture.format=ar,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=xn,K.map.depthTexture.magFilter=xn}else{se.isPointLight?(K.map=new dg(a.x),K.map.depthTexture=new _v(a.x,zi)):(K.map=new ki(a.x,a.y),K.map.depthTexture=new Zo(a.x,a.y,zi)),K.map.depthTexture.name=se.name+".shadowMap",K.map.depthTexture.format=ar;const ae=o.state.buffers.depth.getReversed();this.type===bl?(K.map.depthTexture.compareFunction=ae?ad:od,K.map.depthTexture.minFilter=bn,K.map.depthTexture.magFilter=bn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=xn,K.map.depthTexture.magFilter=xn)}K.camera.updateProjectionMatrix()}const me=K.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<me;ae++){if(K.map.isWebGLCubeRenderTarget)o.setRenderTarget(K.map,ae),o.clear();else{ae===0&&(o.setRenderTarget(K.map),o.clear());const F=K.getViewport(ae);f.set(u.x*F.x,u.y*F.y,u.x*F.z,u.y*F.w),$.viewport(f)}if(se.isPointLight){const F=K.camera,oe=K.matrix,Le=se.distance||F.far;Le!==F.far&&(F.far=Le,F.updateProjectionMatrix()),Ho.setFromMatrixPosition(se.matrixWorld),F.position.copy(Ho),nf.copy(F.position),nf.add(oE[ae]),F.up.copy(aE[ae]),F.lookAt(nf),F.updateMatrixWorld(),oe.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Om.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Om,F.coordinateSystem,F.reversedDepth)}else K.updateMatrices(se);r=K.getFrustum(),P(O,Y,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===Go&&L(K,Y),K.needsUpdate=!1}g=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,z)};function L(I,O){const Y=e.update(C);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ki(a.x,a.y,{format:$s,type:or})),x.uniforms.shadow_pass.value=I.map.depthTexture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(O,null,Y,x,C,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(O,null,Y,S,C,null)}function D(I,O,Y,w){let R=null;const z=Y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)R=z;else if(R=Y.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const $=R.uuid,X=O.uuid;let ce=p[$];ce===void 0&&(ce={},p[$]=ce);let fe=ce[X];fe===void 0&&(fe=R.clone(),ce[X]=fe,O.addEventListener("dispose",N)),R=fe}if(R.visible=O.visible,R.wireframe=O.wireframe,w===Go?R.side=O.shadowSide!==null?O.shadowSide:O.side:R.side=O.shadowSide!==null?O.shadowSide:_[O.side],R.alphaMap=O.alphaMap,R.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,R.map=O.map,R.clipShadows=O.clipShadows,R.clippingPlanes=O.clippingPlanes,R.clipIntersection=O.clipIntersection,R.displacementMap=O.displacementMap,R.displacementScale=O.displacementScale,R.displacementBias=O.displacementBias,R.wireframeLinewidth=O.wireframeLinewidth,R.linewidth=O.linewidth,Y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const $=o.properties.get(R);$.light=Y}return R}function P(I,O,Y,w,R){if(I.visible===!1)return;if(I.layers.test(O.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===Go)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld);const X=e.update(I),ce=I.material;if(Array.isArray(ce)){const fe=X.groups;for(let se=0,K=fe.length;se<K;se++){const q=fe[se],me=ce[q.materialIndex];if(me&&me.visible){const ae=D(I,me,w,R);I.onBeforeShadow(o,I,O,Y,X,ae,q),o.renderBufferDirect(Y,null,X,ae,I,q),I.onAfterShadow(o,I,O,Y,X,ae,q)}}}else if(ce.visible){const fe=D(I,ce,w,R);I.onBeforeShadow(o,I,O,Y,X,fe,null),o.renderBufferDirect(Y,null,X,fe,I,null),I.onAfterShadow(o,I,O,Y,X,fe,null)}}const $=I.children;for(let X=0,ce=$.length;X<ce;X++)P($[X],O,Y,w,R)}function N(I){I.target.removeEventListener("dispose",N);for(const Y in p){const w=p[Y],R=I.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const uE={[of]:af,[lf]:ff,[uf]:df,[Ys]:cf,[af]:of,[ff]:lf,[df]:uf,[cf]:Ys};function cE(o,e){function n(){let H=!1;const Ie=new Zt;let Me=null;const Ne=new Zt(0,0,0,0);return{setMask:function(xe){Me!==xe&&!H&&(o.colorMask(xe,xe,xe,xe),Me=xe)},setLocked:function(xe){H=xe},setClear:function(xe,ve,Re,st,Ct){Ct===!0&&(xe*=st,ve*=st,Re*=st),Ie.set(xe,ve,Re,st),Ne.equals(Ie)===!1&&(o.clearColor(xe,ve,Re,st),Ne.copy(Ie))},reset:function(){H=!1,Me=null,Ne.set(-1,0,0,0)}}}function r(){let H=!1,Ie=!1,Me=null,Ne=null,xe=null;return{setReversed:function(ve){if(Ie!==ve){const Re=e.get("EXT_clip_control");ve?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Ie=ve;const st=xe;xe=null,this.setClear(st)}},getReversed:function(){return Ie},setTest:function(ve){ve?he(o.DEPTH_TEST):Ae(o.DEPTH_TEST)},setMask:function(ve){Me!==ve&&!H&&(o.depthMask(ve),Me=ve)},setFunc:function(ve){if(Ie&&(ve=uE[ve]),Ne!==ve){switch(ve){case of:o.depthFunc(o.NEVER);break;case af:o.depthFunc(o.ALWAYS);break;case lf:o.depthFunc(o.LESS);break;case Ys:o.depthFunc(o.LEQUAL);break;case uf:o.depthFunc(o.EQUAL);break;case cf:o.depthFunc(o.GEQUAL);break;case ff:o.depthFunc(o.GREATER);break;case df:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ne=ve}},setLocked:function(ve){H=ve},setClear:function(ve){xe!==ve&&(Ie&&(ve=1-ve),o.clearDepth(ve),xe=ve)},reset:function(){H=!1,Me=null,Ne=null,xe=null,Ie=!1}}}function a(){let H=!1,Ie=null,Me=null,Ne=null,xe=null,ve=null,Re=null,st=null,Ct=null;return{setTest:function(St){H||(St?he(o.STENCIL_TEST):Ae(o.STENCIL_TEST))},setMask:function(St){Ie!==St&&!H&&(o.stencilMask(St),Ie=St)},setFunc:function(St,Pn,un){(Me!==St||Ne!==Pn||xe!==un)&&(o.stencilFunc(St,Pn,un),Me=St,Ne=Pn,xe=un)},setOp:function(St,Pn,un){(ve!==St||Re!==Pn||st!==un)&&(o.stencilOp(St,Pn,un),ve=St,Re=Pn,st=un)},setLocked:function(St){H=St},setClear:function(St){Ct!==St&&(o.clearStencil(St),Ct=St)},reset:function(){H=!1,Ie=null,Me=null,Ne=null,xe=null,ve=null,Re=null,st=null,Ct=null}}}const u=new n,f=new r,d=new a,m=new WeakMap,p=new WeakMap;let v={},_={},x=new WeakMap,S=[],T=null,C=!1,y=null,g=null,L=null,D=null,P=null,N=null,I=null,O=new xt(0,0,0),Y=0,w=!1,R=null,z=null,$=null,X=null,ce=null;const fe=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,K=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),se=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),se=K>=2);let me=null,ae={};const F=o.getParameter(o.SCISSOR_BOX),oe=o.getParameter(o.VIEWPORT),Le=new Zt().fromArray(F),We=new Zt().fromArray(oe);function Ze(H,Ie,Me,Ne){const xe=new Uint8Array(4),ve=o.createTexture();o.bindTexture(H,ve),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Re=0;Re<Me;Re++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Ie,0,o.RGBA,1,1,Ne,0,o.RGBA,o.UNSIGNED_BYTE,xe):o.texImage2D(Ie+Re,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,xe);return ve}const ne={};ne[o.TEXTURE_2D]=Ze(o.TEXTURE_2D,o.TEXTURE_2D,1),ne[o.TEXTURE_CUBE_MAP]=Ze(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[o.TEXTURE_2D_ARRAY]=Ze(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ne[o.TEXTURE_3D]=Ze(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),d.setClear(0),he(o.DEPTH_TEST),f.setFunc(Ys),ut(!1),Ot(zp),he(o.CULL_FACE),Et(rr);function he(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Ae(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function He(H,Ie){return _[H]!==Ie?(o.bindFramebuffer(H,Ie),_[H]=Ie,H===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Ie),H===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ue(H,Ie){let Me=S,Ne=!1;if(H){Me=x.get(Ie),Me===void 0&&(Me=[],x.set(Ie,Me));const xe=H.textures;if(Me.length!==xe.length||Me[0]!==o.COLOR_ATTACHMENT0){for(let ve=0,Re=xe.length;ve<Re;ve++)Me[ve]=o.COLOR_ATTACHMENT0+ve;Me.length=xe.length,Ne=!0}}else Me[0]!==o.BACK&&(Me[0]=o.BACK,Ne=!0);Ne&&o.drawBuffers(Me)}function at(H){return T!==H?(o.useProgram(H),T=H,!0):!1}const zt={[is]:o.FUNC_ADD,[f_]:o.FUNC_SUBTRACT,[d_]:o.FUNC_REVERSE_SUBTRACT};zt[h_]=o.MIN,zt[p_]=o.MAX;const dt={[m_]:o.ZERO,[g_]:o.ONE,[__]:o.SRC_COLOR,[rf]:o.SRC_ALPHA,[E_]:o.SRC_ALPHA_SATURATE,[S_]:o.DST_COLOR,[x_]:o.DST_ALPHA,[v_]:o.ONE_MINUS_SRC_COLOR,[sf]:o.ONE_MINUS_SRC_ALPHA,[M_]:o.ONE_MINUS_DST_COLOR,[y_]:o.ONE_MINUS_DST_ALPHA,[w_]:o.CONSTANT_COLOR,[T_]:o.ONE_MINUS_CONSTANT_COLOR,[A_]:o.CONSTANT_ALPHA,[C_]:o.ONE_MINUS_CONSTANT_ALPHA};function Et(H,Ie,Me,Ne,xe,ve,Re,st,Ct,St){if(H===rr){C===!0&&(Ae(o.BLEND),C=!1);return}if(C===!1&&(he(o.BLEND),C=!0),H!==c_){if(H!==y||St!==w){if((g!==is||P!==is)&&(o.blendEquation(o.FUNC_ADD),g=is,P=is),St)switch(H){case Xs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vp:o.blendFunc(o.ONE,o.ONE);break;case Hp:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Gp:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Pt("WebGLState: Invalid blending: ",H);break}else switch(H){case Xs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vp:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Hp:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gp:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",H);break}L=null,D=null,N=null,I=null,O.set(0,0,0),Y=0,y=H,w=St}return}xe=xe||Ie,ve=ve||Me,Re=Re||Ne,(Ie!==g||xe!==P)&&(o.blendEquationSeparate(zt[Ie],zt[xe]),g=Ie,P=xe),(Me!==L||Ne!==D||ve!==N||Re!==I)&&(o.blendFuncSeparate(dt[Me],dt[Ne],dt[ve],dt[Re]),L=Me,D=Ne,N=ve,I=Re),(st.equals(O)===!1||Ct!==Y)&&(o.blendColor(st.r,st.g,st.b,Ct),O.copy(st),Y=Ct),y=H,w=!1}function ue(H,Ie){H.side===nr?Ae(o.CULL_FACE):he(o.CULL_FACE);let Me=H.side===Wn;Ie&&(Me=!Me),ut(Me),H.blending===Xs&&H.transparent===!1?Et(rr):Et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),f.setFunc(H.depthFunc),f.setTest(H.depthTest),f.setMask(H.depthWrite),u.setMask(H.colorWrite);const Ne=H.stencilWrite;d.setTest(Ne),Ne&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),kt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?he(o.SAMPLE_ALPHA_TO_COVERAGE):Ae(o.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function Ot(H){H!==l_?(he(o.CULL_FACE),H!==z&&(H===zp?o.cullFace(o.BACK):H===u_?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ae(o.CULL_FACE),z=H}function k(H){H!==$&&(se&&o.lineWidth(H),$=H)}function kt(H,Ie,Me){H?(he(o.POLYGON_OFFSET_FILL),(X!==Ie||ce!==Me)&&(o.polygonOffset(Ie,Me),X=Ie,ce=Me)):Ae(o.POLYGON_OFFSET_FILL)}function gt(H){H?he(o.SCISSOR_TEST):Ae(o.SCISSOR_TEST)}function yt(H){H===void 0&&(H=o.TEXTURE0+fe-1),me!==H&&(o.activeTexture(H),me=H)}function Xe(H,Ie,Me){Me===void 0&&(me===null?Me=o.TEXTURE0+fe-1:Me=me);let Ne=ae[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},ae[Me]=Ne),(Ne.type!==H||Ne.texture!==Ie)&&(me!==Me&&(o.activeTexture(Me),me=Me),o.bindTexture(H,Ie||ne[H]),Ne.type=H,Ne.texture=Ie)}function b(){const H=ae[me];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function M(){try{o.compressedTexImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function W(){try{o.compressedTexImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function pe(){try{o.texSubImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function J(){try{o.texSubImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function V(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function ye(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function ge(){try{o.texStorage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function Se(){try{o.texStorage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function de(){try{o.texImage2D(...arguments)}catch(H){Pt("WebGLState:",H)}}function _e(){try{o.texImage3D(...arguments)}catch(H){Pt("WebGLState:",H)}}function we(H){Le.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),Le.copy(H))}function Oe(H){We.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),We.copy(H))}function ze(H,Ie){let Me=p.get(Ie);Me===void 0&&(Me=new WeakMap,p.set(Ie,Me));let Ne=Me.get(H);Ne===void 0&&(Ne=o.getUniformBlockIndex(Ie,H.name),Me.set(H,Ne))}function Pe(H,Ie){const Ne=p.get(Ie).get(H);m.get(Ie)!==Ne&&(o.uniformBlockBinding(Ie,Ne,H.__bindingPointIndex),m.set(Ie,Ne))}function it(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),f.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},me=null,ae={},_={},x=new WeakMap,S=[],T=null,C=!1,y=null,g=null,L=null,D=null,P=null,N=null,I=null,O=new xt(0,0,0),Y=0,w=!1,R=null,z=null,$=null,X=null,ce=null,Le.set(0,0,o.canvas.width,o.canvas.height),We.set(0,0,o.canvas.width,o.canvas.height),u.reset(),f.reset(),d.reset()}return{buffers:{color:u,depth:f,stencil:d},enable:he,disable:Ae,bindFramebuffer:He,drawBuffers:Ue,useProgram:at,setBlending:Et,setMaterial:ue,setFlipSided:ut,setCullFace:Ot,setLineWidth:k,setPolygonOffset:kt,setScissorTest:gt,activeTexture:yt,bindTexture:Xe,unbindTexture:b,compressedTexImage2D:M,compressedTexImage3D:W,texImage2D:de,texImage3D:_e,updateUBOMapping:ze,uniformBlockBinding:Pe,texStorage2D:ge,texStorage3D:Se,texSubImage2D:pe,texSubImage3D:J,compressedTexSubImage2D:V,compressedTexSubImage3D:ye,scissor:we,viewport:Oe,reset:it}}function fE(o,e,n,r,a,u,f){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Lt,v=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(b,M){return S?new OffscreenCanvas(b,M):Ol("canvas")}function C(b,M,W){let pe=1;const J=Xe(b);if((J.width>W||J.height>W)&&(pe=W/Math.max(J.width,J.height)),pe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const V=Math.floor(pe*J.width),ye=Math.floor(pe*J.height);_===void 0&&(_=T(V,ye));const ge=M?T(V,ye):_;return ge.width=V,ge.height=ye,ge.getContext("2d").drawImage(b,0,0,V,ye),ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+V+"x"+ye+")."),ge}else return"data"in b&&ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function y(b){return b.generateMipmaps}function g(b){o.generateMipmap(b)}function L(b){return b.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?o.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(b,M,W,pe,J=!1){if(b!==null){if(o[b]!==void 0)return o[b];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let V=M;if(M===o.RED&&(W===o.FLOAT&&(V=o.R32F),W===o.HALF_FLOAT&&(V=o.R16F),W===o.UNSIGNED_BYTE&&(V=o.R8)),M===o.RED_INTEGER&&(W===o.UNSIGNED_BYTE&&(V=o.R8UI),W===o.UNSIGNED_SHORT&&(V=o.R16UI),W===o.UNSIGNED_INT&&(V=o.R32UI),W===o.BYTE&&(V=o.R8I),W===o.SHORT&&(V=o.R16I),W===o.INT&&(V=o.R32I)),M===o.RG&&(W===o.FLOAT&&(V=o.RG32F),W===o.HALF_FLOAT&&(V=o.RG16F),W===o.UNSIGNED_BYTE&&(V=o.RG8)),M===o.RG_INTEGER&&(W===o.UNSIGNED_BYTE&&(V=o.RG8UI),W===o.UNSIGNED_SHORT&&(V=o.RG16UI),W===o.UNSIGNED_INT&&(V=o.RG32UI),W===o.BYTE&&(V=o.RG8I),W===o.SHORT&&(V=o.RG16I),W===o.INT&&(V=o.RG32I)),M===o.RGB_INTEGER&&(W===o.UNSIGNED_BYTE&&(V=o.RGB8UI),W===o.UNSIGNED_SHORT&&(V=o.RGB16UI),W===o.UNSIGNED_INT&&(V=o.RGB32UI),W===o.BYTE&&(V=o.RGB8I),W===o.SHORT&&(V=o.RGB16I),W===o.INT&&(V=o.RGB32I)),M===o.RGBA_INTEGER&&(W===o.UNSIGNED_BYTE&&(V=o.RGBA8UI),W===o.UNSIGNED_SHORT&&(V=o.RGBA16UI),W===o.UNSIGNED_INT&&(V=o.RGBA32UI),W===o.BYTE&&(V=o.RGBA8I),W===o.SHORT&&(V=o.RGBA16I),W===o.INT&&(V=o.RGBA32I)),M===o.RGB&&(W===o.UNSIGNED_INT_5_9_9_9_REV&&(V=o.RGB9_E5),W===o.UNSIGNED_INT_10F_11F_11F_REV&&(V=o.R11F_G11F_B10F)),M===o.RGBA){const ye=J?Ul:At.getTransfer(pe);W===o.FLOAT&&(V=o.RGBA32F),W===o.HALF_FLOAT&&(V=o.RGBA16F),W===o.UNSIGNED_BYTE&&(V=ye===Ut?o.SRGB8_ALPHA8:o.RGBA8),W===o.UNSIGNED_SHORT_4_4_4_4&&(V=o.RGBA4),W===o.UNSIGNED_SHORT_5_5_5_1&&(V=o.RGB5_A1)}return(V===o.R16F||V===o.R32F||V===o.RG16F||V===o.RG32F||V===o.RGBA16F||V===o.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function P(b,M){let W;return b?M===null||M===zi||M===$o?W=o.DEPTH24_STENCIL8:M===Ui?W=o.DEPTH32F_STENCIL8:M===qo&&(W=o.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===$o?W=o.DEPTH_COMPONENT24:M===Ui?W=o.DEPTH_COMPONENT32F:M===qo&&(W=o.DEPTH_COMPONENT16),W}function N(b,M){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function I(b){const M=b.target;M.removeEventListener("dispose",I),Y(M),M.isVideoTexture&&v.delete(M)}function O(b){const M=b.target;M.removeEventListener("dispose",O),R(M)}function Y(b){const M=r.get(b);if(M.__webglInit===void 0)return;const W=b.source,pe=x.get(W);if(pe){const J=pe[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(b),Object.keys(pe).length===0&&x.delete(W)}r.remove(b)}function w(b){const M=r.get(b);o.deleteTexture(M.__webglTexture);const W=b.source,pe=x.get(W);delete pe[M.__cacheKey],f.memory.textures--}function R(b){const M=r.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),r.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let J=0;J<M.__webglFramebuffer[pe].length;J++)o.deleteFramebuffer(M.__webglFramebuffer[pe][J]);else o.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)o.deleteFramebuffer(M.__webglFramebuffer[pe]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=b.textures;for(let pe=0,J=W.length;pe<J;pe++){const V=r.get(W[pe]);V.__webglTexture&&(o.deleteTexture(V.__webglTexture),f.memory.textures--),r.remove(W[pe])}r.remove(b)}let z=0;function $(){z=0}function X(){const b=z;return b>=a.maxTextures&&ft("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),z+=1,b}function ce(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function fe(b,M){const W=r.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&W.__version!==b.version){const pe=b.image;if(pe===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(W,b,M);return}}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,W.__webglTexture,o.TEXTURE0+M)}function se(b,M){const W=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ne(W,b,M);return}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,W.__webglTexture,o.TEXTURE0+M)}function K(b,M){const W=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ne(W,b,M);return}n.bindTexture(o.TEXTURE_3D,W.__webglTexture,o.TEXTURE0+M)}function q(b,M){const W=r.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&W.__version!==b.version){he(W,b,M);return}n.bindTexture(o.TEXTURE_CUBE_MAP,W.__webglTexture,o.TEXTURE0+M)}const me={[mf]:o.REPEAT,[ir]:o.CLAMP_TO_EDGE,[gf]:o.MIRRORED_REPEAT},ae={[xn]:o.NEAREST,[P_]:o.NEAREST_MIPMAP_NEAREST,[ul]:o.NEAREST_MIPMAP_LINEAR,[bn]:o.LINEAR,[Tc]:o.LINEAR_MIPMAP_NEAREST,[ss]:o.LINEAR_MIPMAP_LINEAR},F={[N_]:o.NEVER,[k_]:o.ALWAYS,[I_]:o.LESS,[od]:o.LEQUAL,[U_]:o.EQUAL,[ad]:o.GEQUAL,[F_]:o.GREATER,[O_]:o.NOTEQUAL};function oe(b,M){if(M.type===Ui&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===bn||M.magFilter===Tc||M.magFilter===ul||M.magFilter===ss||M.minFilter===bn||M.minFilter===Tc||M.minFilter===ul||M.minFilter===ss)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(b,o.TEXTURE_WRAP_S,me[M.wrapS]),o.texParameteri(b,o.TEXTURE_WRAP_T,me[M.wrapT]),(b===o.TEXTURE_3D||b===o.TEXTURE_2D_ARRAY)&&o.texParameteri(b,o.TEXTURE_WRAP_R,me[M.wrapR]),o.texParameteri(b,o.TEXTURE_MAG_FILTER,ae[M.magFilter]),o.texParameteri(b,o.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(o.texParameteri(b,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(b,o.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==ul&&M.minFilter!==ss||M.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");o.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function Le(b,M){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",I));const pe=M.source;let J=x.get(pe);J===void 0&&(J={},x.set(pe,J));const V=ce(M);if(V!==b.__cacheKey){J[V]===void 0&&(J[V]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,W=!0),J[V].usedTimes++;const ye=J[b.__cacheKey];ye!==void 0&&(J[b.__cacheKey].usedTimes--,ye.usedTimes===0&&w(M)),b.__cacheKey=V,b.__webglTexture=J[V].texture}return W}function We(b,M,W){return Math.floor(Math.floor(b/W)/M)}function Ze(b,M,W,pe){const V=b.updateRanges;if(V.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,W,pe,M.data);else{V.sort((_e,we)=>_e.start-we.start);let ye=0;for(let _e=1;_e<V.length;_e++){const we=V[ye],Oe=V[_e],ze=we.start+we.count,Pe=We(Oe.start,M.width,4),it=We(we.start,M.width,4);Oe.start<=ze+1&&Pe===it&&We(Oe.start+Oe.count-1,M.width,4)===Pe?we.count=Math.max(we.count,Oe.start+Oe.count-we.start):(++ye,V[ye]=Oe)}V.length=ye+1;const ge=o.getParameter(o.UNPACK_ROW_LENGTH),Se=o.getParameter(o.UNPACK_SKIP_PIXELS),de=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let _e=0,we=V.length;_e<we;_e++){const Oe=V[_e],ze=Math.floor(Oe.start/4),Pe=Math.ceil(Oe.count/4),it=ze%M.width,H=Math.floor(ze/M.width),Ie=Pe,Me=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,it),o.pixelStorei(o.UNPACK_SKIP_ROWS,H),n.texSubImage2D(o.TEXTURE_2D,0,it,H,Ie,Me,W,pe,M.data)}b.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,ge),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Se),o.pixelStorei(o.UNPACK_SKIP_ROWS,de)}}function ne(b,M,W){let pe=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pe=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pe=o.TEXTURE_3D);const J=Le(b,M),V=M.source;n.bindTexture(pe,b.__webglTexture,o.TEXTURE0+W);const ye=r.get(V);if(V.version!==ye.__version||J===!0){n.activeTexture(o.TEXTURE0+W);const ge=At.getPrimaries(At.workingColorSpace),Se=M.colorSpace===Nr?null:At.getPrimaries(M.colorSpace),de=M.colorSpace===Nr||ge===Se?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let _e=C(M.image,!1,a.maxTextureSize);_e=yt(M,_e);const we=u.convert(M.format,M.colorSpace),Oe=u.convert(M.type);let ze=D(M.internalFormat,we,Oe,M.colorSpace,M.isVideoTexture);oe(pe,M);let Pe;const it=M.mipmaps,H=M.isVideoTexture!==!0,Ie=ye.__version===void 0||J===!0,Me=V.dataReady,Ne=N(M,_e);if(M.isDepthTexture)ze=P(M.format===os,M.type),Ie&&(H?n.texStorage2D(o.TEXTURE_2D,1,ze,_e.width,_e.height):n.texImage2D(o.TEXTURE_2D,0,ze,_e.width,_e.height,0,we,Oe,null));else if(M.isDataTexture)if(it.length>0){H&&Ie&&n.texStorage2D(o.TEXTURE_2D,Ne,ze,it[0].width,it[0].height);for(let xe=0,ve=it.length;xe<ve;xe++)Pe=it[xe],H?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,we,Oe,Pe.data):n.texImage2D(o.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,we,Oe,Pe.data);M.generateMipmaps=!1}else H?(Ie&&n.texStorage2D(o.TEXTURE_2D,Ne,ze,_e.width,_e.height),Me&&Ze(M,_e,we,Oe)):n.texImage2D(o.TEXTURE_2D,0,ze,_e.width,_e.height,0,we,Oe,_e.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){H&&Ie&&n.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,ze,it[0].width,it[0].height,_e.depth);for(let xe=0,ve=it.length;xe<ve;xe++)if(Pe=it[xe],M.format!==Mi)if(we!==null)if(H){if(Me)if(M.layerUpdates.size>0){const Re=pm(Pe.width,Pe.height,M.format,M.type);for(const st of M.layerUpdates){const Ct=Pe.data.subarray(st*Re/Pe.data.BYTES_PER_ELEMENT,(st+1)*Re/Pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,st,Pe.width,Pe.height,1,we,Ct)}M.clearLayerUpdates()}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,0,Pe.width,Pe.height,_e.depth,we,Pe.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xe,ze,Pe.width,Pe.height,_e.depth,0,Pe.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Me&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,xe,0,0,0,Pe.width,Pe.height,_e.depth,we,Oe,Pe.data):n.texImage3D(o.TEXTURE_2D_ARRAY,xe,ze,Pe.width,Pe.height,_e.depth,0,we,Oe,Pe.data)}else{H&&Ie&&n.texStorage2D(o.TEXTURE_2D,Ne,ze,it[0].width,it[0].height);for(let xe=0,ve=it.length;xe<ve;xe++)Pe=it[xe],M.format!==Mi?we!==null?H?Me&&n.compressedTexSubImage2D(o.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,we,Pe.data):n.compressedTexImage2D(o.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,Pe.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,Pe.width,Pe.height,we,Oe,Pe.data):n.texImage2D(o.TEXTURE_2D,xe,ze,Pe.width,Pe.height,0,we,Oe,Pe.data)}else if(M.isDataArrayTexture)if(H){if(Ie&&n.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,ze,_e.width,_e.height,_e.depth),Me)if(M.layerUpdates.size>0){const xe=pm(_e.width,_e.height,M.format,M.type);for(const ve of M.layerUpdates){const Re=_e.data.subarray(ve*xe/_e.data.BYTES_PER_ELEMENT,(ve+1)*xe/_e.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ve,_e.width,_e.height,1,we,Oe,Re)}M.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,we,Oe,_e.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,ze,_e.width,_e.height,_e.depth,0,we,Oe,_e.data);else if(M.isData3DTexture)H?(Ie&&n.texStorage3D(o.TEXTURE_3D,Ne,ze,_e.width,_e.height,_e.depth),Me&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,we,Oe,_e.data)):n.texImage3D(o.TEXTURE_3D,0,ze,_e.width,_e.height,_e.depth,0,we,Oe,_e.data);else if(M.isFramebufferTexture){if(Ie)if(H)n.texStorage2D(o.TEXTURE_2D,Ne,ze,_e.width,_e.height);else{let xe=_e.width,ve=_e.height;for(let Re=0;Re<Ne;Re++)n.texImage2D(o.TEXTURE_2D,Re,ze,xe,ve,0,we,Oe,null),xe>>=1,ve>>=1}}else if(it.length>0){if(H&&Ie){const xe=Xe(it[0]);n.texStorage2D(o.TEXTURE_2D,Ne,ze,xe.width,xe.height)}for(let xe=0,ve=it.length;xe<ve;xe++)Pe=it[xe],H?Me&&n.texSubImage2D(o.TEXTURE_2D,xe,0,0,we,Oe,Pe):n.texImage2D(o.TEXTURE_2D,xe,ze,we,Oe,Pe);M.generateMipmaps=!1}else if(H){if(Ie){const xe=Xe(_e);n.texStorage2D(o.TEXTURE_2D,Ne,ze,xe.width,xe.height)}Me&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,we,Oe,_e)}else n.texImage2D(o.TEXTURE_2D,0,ze,we,Oe,_e);y(M)&&g(pe),ye.__version=V.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function he(b,M,W){if(M.image.length!==6)return;const pe=Le(b,M),J=M.source;n.bindTexture(o.TEXTURE_CUBE_MAP,b.__webglTexture,o.TEXTURE0+W);const V=r.get(J);if(J.version!==V.__version||pe===!0){n.activeTexture(o.TEXTURE0+W);const ye=At.getPrimaries(At.workingColorSpace),ge=M.colorSpace===Nr?null:At.getPrimaries(M.colorSpace),Se=M.colorSpace===Nr||ye===ge?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const de=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,we=[];for(let ve=0;ve<6;ve++)!de&&!_e?we[ve]=C(M.image[ve],!0,a.maxCubemapSize):we[ve]=_e?M.image[ve].image:M.image[ve],we[ve]=yt(M,we[ve]);const Oe=we[0],ze=u.convert(M.format,M.colorSpace),Pe=u.convert(M.type),it=D(M.internalFormat,ze,Pe,M.colorSpace),H=M.isVideoTexture!==!0,Ie=V.__version===void 0||pe===!0,Me=J.dataReady;let Ne=N(M,Oe);oe(o.TEXTURE_CUBE_MAP,M);let xe;if(de){H&&Ie&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,it,Oe.width,Oe.height);for(let ve=0;ve<6;ve++){xe=we[ve].mipmaps;for(let Re=0;Re<xe.length;Re++){const st=xe[Re];M.format!==Mi?ze!==null?H?Me&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,0,0,st.width,st.height,ze,st.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,it,st.width,st.height,0,st.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,0,0,st.width,st.height,ze,Pe,st.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,it,st.width,st.height,0,ze,Pe,st.data)}}}else{if(xe=M.mipmaps,H&&Ie){xe.length>0&&Ne++;const ve=Xe(we[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,it,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(_e){H?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,we[ve].width,we[ve].height,ze,Pe,we[ve].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,it,we[ve].width,we[ve].height,0,ze,Pe,we[ve].data);for(let Re=0;Re<xe.length;Re++){const Ct=xe[Re].image[ve].image;H?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,0,0,Ct.width,Ct.height,ze,Pe,Ct.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,it,Ct.width,Ct.height,0,ze,Pe,Ct.data)}}else{H?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ze,Pe,we[ve]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,it,ze,Pe,we[ve]);for(let Re=0;Re<xe.length;Re++){const st=xe[Re];H?Me&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,0,0,ze,Pe,st.image[ve]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,it,ze,Pe,st.image[ve])}}}y(M)&&g(o.TEXTURE_CUBE_MAP),V.__version=J.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Ae(b,M,W,pe,J,V){const ye=u.convert(W.format,W.colorSpace),ge=u.convert(W.type),Se=D(W.internalFormat,ye,ge,W.colorSpace),de=r.get(M),_e=r.get(W);if(_e.__renderTarget=M,!de.__hasExternalTextures){const we=Math.max(1,M.width>>V),Oe=Math.max(1,M.height>>V);J===o.TEXTURE_3D||J===o.TEXTURE_2D_ARRAY?n.texImage3D(J,V,Se,we,Oe,M.depth,0,ye,ge,null):n.texImage2D(J,V,Se,we,Oe,0,ye,ge,null)}n.bindFramebuffer(o.FRAMEBUFFER,b),kt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pe,J,_e.__webglTexture,0,k(M)):(J===o.TEXTURE_2D||J>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pe,J,_e.__webglTexture,V),n.bindFramebuffer(o.FRAMEBUFFER,null)}function He(b,M,W){if(o.bindRenderbuffer(o.RENDERBUFFER,b),M.depthBuffer){const pe=M.depthTexture,J=pe&&pe.isDepthTexture?pe.type:null,V=P(M.stencilBuffer,J),ye=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;kt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,k(M),V,M.width,M.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,k(M),V,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,V,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,ye,o.RENDERBUFFER,b)}else{const pe=M.textures;for(let J=0;J<pe.length;J++){const V=pe[J],ye=u.convert(V.format,V.colorSpace),ge=u.convert(V.type),Se=D(V.internalFormat,ye,ge,V.colorSpace);kt(M)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,k(M),Se,M.width,M.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,k(M),Se,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,Se,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ue(b,M,W){const pe=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=r.get(M.depthTexture);if(J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),pe){if(J.__webglInit===void 0&&(J.__webglInit=!0,M.depthTexture.addEventListener("dispose",I)),J.__webglTexture===void 0){J.__webglTexture=o.createTexture(),n.bindTexture(o.TEXTURE_CUBE_MAP,J.__webglTexture),oe(o.TEXTURE_CUBE_MAP,M.depthTexture);const de=u.convert(M.depthTexture.format),_e=u.convert(M.depthTexture.type);let we;M.depthTexture.format===ar?we=o.DEPTH_COMPONENT24:M.depthTexture.format===os&&(we=o.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,we,M.width,M.height,0,de,_e,null)}}else fe(M.depthTexture,0);const V=J.__webglTexture,ye=k(M),ge=pe?o.TEXTURE_CUBE_MAP_POSITIVE_X+W:o.TEXTURE_2D,Se=M.depthTexture.format===os?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(M.depthTexture.format===ar)kt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Se,ge,V,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,Se,ge,V,0);else if(M.depthTexture.format===os)kt(M)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Se,ge,V,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,Se,ge,V,0);else throw new Error("Unknown depthTexture format")}function at(b){const M=r.get(b),W=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const pe=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pe){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pe.removeEventListener("dispose",J)};pe.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=pe}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let pe=0;pe<6;pe++)Ue(M.__webglFramebuffer[pe],b,pe);else{const pe=b.texture.mipmaps;pe&&pe.length>0?Ue(M.__webglFramebuffer[0],b,0):Ue(M.__webglFramebuffer,b,0)}else if(W){M.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(n.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[pe]),M.__webglDepthbuffer[pe]===void 0)M.__webglDepthbuffer[pe]=o.createRenderbuffer(),He(M.__webglDepthbuffer[pe],b,!1);else{const J=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[pe];o.bindRenderbuffer(o.RENDERBUFFER,V),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,V)}}else{const pe=b.texture.mipmaps;if(pe&&pe.length>0?n.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),He(M.__webglDepthbuffer,b,!1);else{const J=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,V),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,V)}}n.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(b,M,W){const pe=r.get(b);M!==void 0&&Ae(pe.__webglFramebuffer,b,b.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),W!==void 0&&at(b)}function dt(b){const M=b.texture,W=r.get(b),pe=r.get(M);b.addEventListener("dispose",O);const J=b.textures,V=b.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture()),pe.__version=M.version,f.memory.textures++),V){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let Se=0;Se<M.mipmaps.length;Se++)W.__webglFramebuffer[ge][Se]=o.createFramebuffer()}else W.__webglFramebuffer[ge]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)W.__webglFramebuffer[ge]=o.createFramebuffer()}else W.__webglFramebuffer=o.createFramebuffer();if(ye)for(let ge=0,Se=J.length;ge<Se;ge++){const de=r.get(J[ge]);de.__webglTexture===void 0&&(de.__webglTexture=o.createTexture(),f.memory.textures++)}if(b.samples>0&&kt(b)===!1){W.__webglMultisampledFramebuffer=o.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<J.length;ge++){const Se=J[ge];W.__webglColorRenderbuffer[ge]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);const de=u.convert(Se.format,Se.colorSpace),_e=u.convert(Se.type),we=D(Se.internalFormat,de,_e,Se.colorSpace,b.isXRRenderTarget===!0),Oe=k(b);o.renderbufferStorageMultisample(o.RENDERBUFFER,Oe,we,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ge,o.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}o.bindRenderbuffer(o.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=o.createRenderbuffer(),He(W.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(V){n.bindTexture(o.TEXTURE_CUBE_MAP,pe.__webglTexture),oe(o.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)Ae(W.__webglFramebuffer[ge][Se],b,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else Ae(W.__webglFramebuffer[ge],b,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(M)&&g(o.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ye){for(let ge=0,Se=J.length;ge<Se;ge++){const de=J[ge],_e=r.get(de);let we=o.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(we=b.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(we,_e.__webglTexture),oe(we,de),Ae(W.__webglFramebuffer,b,de,o.COLOR_ATTACHMENT0+ge,we,0),y(de)&&g(we)}n.unbindTexture()}else{let ge=o.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ge=b.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(ge,pe.__webglTexture),oe(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)Ae(W.__webglFramebuffer[Se],b,M,o.COLOR_ATTACHMENT0,ge,Se);else Ae(W.__webglFramebuffer,b,M,o.COLOR_ATTACHMENT0,ge,0);y(M)&&g(ge),n.unbindTexture()}b.depthBuffer&&at(b)}function Et(b){const M=b.textures;for(let W=0,pe=M.length;W<pe;W++){const J=M[W];if(y(J)){const V=L(b),ye=r.get(J).__webglTexture;n.bindTexture(V,ye),g(V),n.unbindTexture()}}}const ue=[],ut=[];function Ot(b){if(b.samples>0){if(kt(b)===!1){const M=b.textures,W=b.width,pe=b.height;let J=o.COLOR_BUFFER_BIT;const V=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ye=r.get(b),ge=M.length>1;if(ge)for(let de=0;de<M.length;de++)n.bindFramebuffer(o.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const Se=b.texture.mipmaps;Se&&Se.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let de=0;de<M.length;de++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=o.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=o.STENCIL_BUFFER_BIT)),ge){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);const _e=r.get(M[de]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,W,pe,0,0,W,pe,J,o.NEAREST),m===!0&&(ue.length=0,ut.length=0,ue.push(o.COLOR_ATTACHMENT0+de),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ue.push(V),ut.push(V),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ut)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ge)for(let de=0;de<M.length;de++){n.bindFramebuffer(o.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);const _e=r.get(M[de]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+de,o.TEXTURE_2D,_e,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&m){const M=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function k(b){return Math.min(a.maxSamples,b.samples)}function kt(b){const M=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gt(b){const M=f.render.frame;v.get(b)!==M&&(v.set(b,M),b.update())}function yt(b,M){const W=b.colorSpace,pe=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==Ks&&W!==Nr&&(At.getTransfer(W)===Ut?(pe!==Mi||J!==Qn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",W)),M}function Xe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(p.width=b.naturalWidth||b.width,p.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(p.width=b.displayWidth,p.height=b.displayHeight):(p.width=b.width,p.height=b.height),p}this.allocateTextureUnit=X,this.resetTextureUnits=$,this.setTexture2D=fe,this.setTexture2DArray=se,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=zt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=kt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function dE(o,e){function n(r,a=Nr){let u;const f=At.getTransfer(a);if(r===Qn)return o.UNSIGNED_BYTE;if(r===td)return o.UNSIGNED_SHORT_4_4_4_4;if(r===nd)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Zm)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Jm)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===$m)return o.BYTE;if(r===Km)return o.SHORT;if(r===qo)return o.UNSIGNED_SHORT;if(r===ed)return o.INT;if(r===zi)return o.UNSIGNED_INT;if(r===Ui)return o.FLOAT;if(r===or)return o.HALF_FLOAT;if(r===Qm)return o.ALPHA;if(r===eg)return o.RGB;if(r===Mi)return o.RGBA;if(r===ar)return o.DEPTH_COMPONENT;if(r===os)return o.DEPTH_STENCIL;if(r===tg)return o.RED;if(r===id)return o.RED_INTEGER;if(r===$s)return o.RG;if(r===rd)return o.RG_INTEGER;if(r===sd)return o.RGBA_INTEGER;if(r===Pl||r===Ll||r===Dl||r===Nl)if(f===Ut)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Pl)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ll)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Dl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Pl)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ll)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Dl)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_f||r===vf||r===xf||r===yf)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===_f)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vf)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xf)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yf)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sf||r===Mf||r===Ef||r===wf||r===Tf||r===Af||r===Cf)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===Sf||r===Mf)return f===Ut?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Ef)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===wf)return u.COMPRESSED_R11_EAC;if(r===Tf)return u.COMPRESSED_SIGNED_R11_EAC;if(r===Af)return u.COMPRESSED_RG11_EAC;if(r===Cf)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Rf||r===bf||r===Pf||r===Lf||r===Df||r===Nf||r===If||r===Uf||r===Ff||r===Of||r===kf||r===Bf||r===zf||r===Vf)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Rf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===bf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Df)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===If)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ff)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Of)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vf)return f===Ut?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hf||r===Gf||r===Wf)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Hf)return f===Ut?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gf)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wf)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xf||r===jf||r===Yf||r===qf)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Xf)return u.COMPRESSED_RED_RGTC1_EXT;if(r===jf)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qf)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===$o?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:n}}const hE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pE=`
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

}`;class mE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const r=new hg(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Hi({vertexShader:hE,fragmentShader:pE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ot(new Gn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gE extends Js{constructor(e,n){super();const r=this;let a=null,u=1,f=null,d="local-floor",m=1,p=null,v=null,_=null,x=null,S=null,T=null;const C=typeof XRWebGLBinding<"u",y=new mE,g={},L=n.getContextAttributes();let D=null,P=null;const N=[],I=[],O=new Lt;let Y=null;const w=new Jn;w.viewport=new Zt;const R=new Jn;R.viewport=new Zt;const z=[w,R],$=new Av;let X=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let he=N[ne];return he===void 0&&(he=new qc,N[ne]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ne){let he=N[ne];return he===void 0&&(he=new qc,N[ne]=he),he.getGripSpace()},this.getHand=function(ne){let he=N[ne];return he===void 0&&(he=new qc,N[ne]=he),he.getHandSpace()};function fe(ne){const he=I.indexOf(ne.inputSource);if(he===-1)return;const Ae=N[he];Ae!==void 0&&(Ae.update(ne.inputSource,ne.frame,p||f),Ae.dispatchEvent({type:ne.type,data:ne.inputSource}))}function se(){a.removeEventListener("select",fe),a.removeEventListener("selectstart",fe),a.removeEventListener("selectend",fe),a.removeEventListener("squeeze",fe),a.removeEventListener("squeezestart",fe),a.removeEventListener("squeezeend",fe),a.removeEventListener("end",se),a.removeEventListener("inputsourceschange",K);for(let ne=0;ne<N.length;ne++){const he=I[ne];he!==null&&(I[ne]=null,N[ne].disconnect(he))}X=null,ce=null,y.reset();for(const ne in g)delete g[ne];e.setRenderTarget(D),S=null,x=null,_=null,a=null,P=null,Ze.stop(),r.isPresenting=!1,e.setPixelRatio(Y),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){u=ne,r.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){d=ne,r.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||f},this.setReferenceSpace=function(ne){p=ne},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _===null&&C&&(_=new XRWebGLBinding(a,n)),_},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(ne){if(a=ne,a!==null){if(D=e.getRenderTarget(),a.addEventListener("select",fe),a.addEventListener("selectstart",fe),a.addEventListener("selectend",fe),a.addEventListener("squeeze",fe),a.addEventListener("squeezestart",fe),a.addEventListener("squeezeend",fe),a.addEventListener("end",se),a.addEventListener("inputsourceschange",K),L.xrCompatible!==!0&&await n.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(O),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,He=null,Ue=null;L.depth&&(Ue=L.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ae=L.stencil?os:ar,He=L.stencil?$o:zi);const at={colorFormat:n.RGBA8,depthFormat:Ue,scaleFactor:u};_=this.getBinding(),x=_.createProjectionLayer(at),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),P=new ki(x.textureWidth,x.textureHeight,{format:Mi,type:Qn,depthTexture:new Zo(x.textureWidth,x.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Ae={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(a,n,Ae),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),P=new ki(S.framebufferWidth,S.framebufferHeight,{format:Mi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(m),p=null,f=await a.requestReferenceSpace(d),Ze.setContext(a),Ze.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(ne){for(let he=0;he<ne.removed.length;he++){const Ae=ne.removed[he],He=I.indexOf(Ae);He>=0&&(I[He]=null,N[He].disconnect(Ae))}for(let he=0;he<ne.added.length;he++){const Ae=ne.added[he];let He=I.indexOf(Ae);if(He===-1){for(let at=0;at<N.length;at++)if(at>=I.length){I.push(Ae),He=at;break}else if(I[at]===null){I[at]=Ae,He=at;break}if(He===-1)break}const Ue=N[He];Ue&&Ue.connect(Ae)}}const q=new te,me=new te;function ae(ne,he,Ae){q.setFromMatrixPosition(he.matrixWorld),me.setFromMatrixPosition(Ae.matrixWorld);const He=q.distanceTo(me),Ue=he.projectionMatrix.elements,at=Ae.projectionMatrix.elements,zt=Ue[14]/(Ue[10]-1),dt=Ue[14]/(Ue[10]+1),Et=(Ue[9]+1)/Ue[5],ue=(Ue[9]-1)/Ue[5],ut=(Ue[8]-1)/Ue[0],Ot=(at[8]+1)/at[0],k=zt*ut,kt=zt*Ot,gt=He/(-ut+Ot),yt=gt*-ut;if(he.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(yt),ne.translateZ(gt),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ue[10]===-1)ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Xe=zt+gt,b=dt+gt,M=k-yt,W=kt+(He-yt),pe=Et*dt/b*Xe,J=ue*dt/b*Xe;ne.projectionMatrix.makePerspective(M,W,pe,J,Xe,b),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function F(ne,he){he===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(he.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(a===null)return;let he=ne.near,Ae=ne.far;y.texture!==null&&(y.depthNear>0&&(he=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),$.near=R.near=w.near=he,$.far=R.far=w.far=Ae,(X!==$.near||ce!==$.far)&&(a.updateRenderState({depthNear:$.near,depthFar:$.far}),X=$.near,ce=$.far),$.layers.mask=ne.layers.mask|6,w.layers.mask=$.layers.mask&3,R.layers.mask=$.layers.mask&5;const He=ne.parent,Ue=$.cameras;F($,He);for(let at=0;at<Ue.length;at++)F(Ue[at],He);Ue.length===2?ae($,w,R):$.projectionMatrix.copy(w.projectionMatrix),oe(ne,$,He)};function oe(ne,he,Ae){Ae===null?ne.matrix.copy(he.matrixWorld):(ne.matrix.copy(Ae.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(he.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(he.projectionMatrix),ne.projectionMatrixInverse.copy(he.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=$f*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(x===null&&S===null))return m},this.setFoveation=function(ne){m=ne,x!==null&&(x.fixedFoveation=ne),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ne)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh($)},this.getCameraTexture=function(ne){return g[ne]};let Le=null;function We(ne,he){if(v=he.getViewerPose(p||f),T=he,v!==null){const Ae=v.views;S!==null&&(e.setRenderTargetFramebuffer(P,S.framebuffer),e.setRenderTarget(P));let He=!1;Ae.length!==$.cameras.length&&($.cameras.length=0,He=!0);for(let dt=0;dt<Ae.length;dt++){const Et=Ae[dt];let ue=null;if(S!==null)ue=S.getViewport(Et);else{const Ot=_.getViewSubImage(x,Et);ue=Ot.viewport,dt===0&&(e.setRenderTargetTextures(P,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(P))}let ut=z[dt];ut===void 0&&(ut=new Jn,ut.layers.enable(dt),ut.viewport=new Zt,z[dt]=ut),ut.matrix.fromArray(Et.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Et.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ue.x,ue.y,ue.width,ue.height),dt===0&&($.matrix.copy(ut.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),He===!0&&$.cameras.push(ut)}const Ue=a.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&C){_=r.getBinding();const dt=_.getDepthInformation(Ae[0]);dt&&dt.isValid&&dt.texture&&y.init(dt,a.renderState)}if(Ue&&Ue.includes("camera-access")&&C){e.state.unbindTexture(),_=r.getBinding();for(let dt=0;dt<Ae.length;dt++){const Et=Ae[dt].camera;if(Et){let ue=g[Et];ue||(ue=new hg,g[Et]=ue);const ut=_.getCameraImage(Et);ue.sourceTexture=ut}}}}for(let Ae=0;Ae<N.length;Ae++){const He=I[Ae],Ue=N[Ae];He!==null&&Ue!==void 0&&Ue.update(He,he,p||f)}Le&&Le(ne,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),T=null}const Ze=new mg;Ze.setAnimationLoop(We),this.setAnimationLoop=function(ne){Le=ne},this.dispose=function(){}}}const ts=new Vi,_E=new Jt;function vE(o,e){function n(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,ug(o)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function a(y,g,L,D,P){g.isMeshBasicMaterial||g.isMeshLambertMaterial?u(y,g):g.isMeshToonMaterial?(u(y,g),_(y,g)):g.isMeshPhongMaterial?(u(y,g),v(y,g)):g.isMeshStandardMaterial?(u(y,g),x(y,g),g.isMeshPhysicalMaterial&&S(y,g,P)):g.isMeshMatcapMaterial?(u(y,g),T(y,g)):g.isMeshDepthMaterial?u(y,g):g.isMeshDistanceMaterial?(u(y,g),C(y,g)):g.isMeshNormalMaterial?u(y,g):g.isLineBasicMaterial?(f(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?m(y,g,L,D):g.isSpriteMaterial?p(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function u(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,n(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Wn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,n(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Wn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,n(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,n(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const L=e.get(g),D=L.envMap,P=L.envMapRotation;D&&(y.envMap.value=D,ts.copy(P),ts.x*=-1,ts.y*=-1,ts.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),y.envMapRotation.value.setFromMatrix4(_E.makeRotationFromEuler(ts)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,y.aoMapTransform))}function f(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function m(y,g,L,D){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*L,y.scale.value=D*.5,g.map&&(y.map.value=g.map,n(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,n(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,n(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function _(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function S(y,g,L){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Wn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,g){g.matcap&&(y.matcap.value=g.matcap)}function C(y,g){const L=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function xE(o,e,n,r){let a={},u={},f=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,D){const P=D.program;r.uniformBlockBinding(L,P)}function p(L,D){let P=a[L.id];P===void 0&&(T(L),P=v(L),a[L.id]=P,L.addEventListener("dispose",y));const N=D.program;r.updateUBOMapping(L,N);const I=e.render.frame;u[L.id]!==I&&(x(L),u[L.id]=I)}function v(L){const D=_();L.__bindingPointIndex=D;const P=o.createBuffer(),N=L.__size,I=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,P),o.bufferData(o.UNIFORM_BUFFER,N,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,P),P}function _(){for(let L=0;L<d;L++)if(f.indexOf(L)===-1)return f.push(L),L;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const D=a[L.id],P=L.uniforms,N=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let I=0,O=P.length;I<O;I++){const Y=Array.isArray(P[I])?P[I]:[P[I]];for(let w=0,R=Y.length;w<R;w++){const z=Y[w];if(S(z,I,w,N)===!0){const $=z.__offset,X=Array.isArray(z.value)?z.value:[z.value];let ce=0;for(let fe=0;fe<X.length;fe++){const se=X[fe],K=C(se);typeof se=="number"||typeof se=="boolean"?(z.__data[0]=se,o.bufferSubData(o.UNIFORM_BUFFER,$+ce,z.__data)):se.isMatrix3?(z.__data[0]=se.elements[0],z.__data[1]=se.elements[1],z.__data[2]=se.elements[2],z.__data[3]=0,z.__data[4]=se.elements[3],z.__data[5]=se.elements[4],z.__data[6]=se.elements[5],z.__data[7]=0,z.__data[8]=se.elements[6],z.__data[9]=se.elements[7],z.__data[10]=se.elements[8],z.__data[11]=0):(se.toArray(z.__data,ce),ce+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,$,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,D,P,N){const I=L.value,O=D+"_"+P;if(N[O]===void 0)return typeof I=="number"||typeof I=="boolean"?N[O]=I:N[O]=I.clone(),!0;{const Y=N[O];if(typeof I=="number"||typeof I=="boolean"){if(Y!==I)return N[O]=I,!0}else if(Y.equals(I)===!1)return Y.copy(I),!0}return!1}function T(L){const D=L.uniforms;let P=0;const N=16;for(let O=0,Y=D.length;O<Y;O++){const w=Array.isArray(D[O])?D[O]:[D[O]];for(let R=0,z=w.length;R<z;R++){const $=w[R],X=Array.isArray($.value)?$.value:[$.value];for(let ce=0,fe=X.length;ce<fe;ce++){const se=X[ce],K=C(se),q=P%N,me=q%K.boundary,ae=q+me;P+=me,ae!==0&&N-ae<K.storage&&(P+=N-ae),$.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=P,P+=K.storage}}}const I=P%N;return I>0&&(P+=N-I),L.__size=P,L.__cache={},this}function C(L){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ft("WebGLRenderer: Unsupported uniform value type.",L),D}function y(L){const D=L.target;D.removeEventListener("dispose",y);const P=f.indexOf(D.__bindingPointIndex);f.splice(P,1),o.deleteBuffer(a[D.id]),delete a[D.id],delete u[D.id]}function g(){for(const L in a)o.deleteBuffer(a[L]);f=[],a={},u={}}return{bind:m,update:p,dispose:g}}const yE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function SE(){return Li===null&&(Li=new hv(yE,16,16,$s,or),Li.name="DFG_LUT",Li.minFilter=bn,Li.magFilter=bn,Li.wrapS=ir,Li.wrapT=ir,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class ME{constructor(e={}){const{canvas:n=B_(),context:r=null,depth:a=!0,stencil:u=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1,outputBufferType:S=Qn}=e;this.isWebGLRenderer=!0;let T;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=r.getContextAttributes().alpha}else T=f;const C=S,y=new Set([sd,rd,id]),g=new Set([Qn,zi,qo,$o,td,nd]),L=new Uint32Array(4),D=new Int32Array(4);let P=null,N=null;const I=[],O=[];let Y=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1;this._outputColorSpace=li;let z=0,$=0,X=null,ce=-1,fe=null;const se=new Zt,K=new Zt;let q=null;const me=new xt(0);let ae=0,F=n.width,oe=n.height,Le=1,We=null,Ze=null;const ne=new Zt(0,0,F,oe),he=new Zt(0,0,F,oe);let Ae=!1;const He=new fd;let Ue=!1,at=!1;const zt=new Jt,dt=new te,Et=new Zt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function Ot(){return X===null?Le:1}let k=r;function kt(A,j){return n.getContext(A,j)}try{const A={alpha:!0,depth:a,stencil:u,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",st,!1),n.addEventListener("webglcontextrestored",Ct,!1),n.addEventListener("webglcontextcreationerror",St,!1),k===null){const j="webgl2";if(k=kt(j,A),k===null)throw kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Pt("WebGLRenderer: "+A.message),A}let gt,yt,Xe,b,M,W,pe,J,V,ye,ge,Se,de,_e,we,Oe,ze,Pe,it,H,Ie,Me,Ne,xe;function ve(){gt=new SS(k),gt.init(),Me=new dE(k,gt),yt=new dS(k,gt,e,Me),Xe=new cE(k,gt),yt.reversedDepthBuffer&&x&&Xe.buffers.depth.setReversed(!0),b=new wS(k),M=new $M,W=new fE(k,gt,Xe,M,yt,Me,b),pe=new pS(w),J=new yS(w),V=new Rv(k),Ne=new cS(k,V),ye=new MS(k,V,b,Ne),ge=new AS(k,ye,V,b),it=new TS(k,yt,W),Oe=new hS(M),Se=new qM(w,pe,J,gt,yt,Ne,Oe),de=new vE(w,M),_e=new ZM,we=new iE(gt),Pe=new uS(w,pe,J,Xe,ge,T,m),ze=new lE(w,ge,yt),xe=new xE(k,b,yt,Xe),H=new fS(k,gt,b),Ie=new ES(k,gt,b),b.programs=Se.programs,w.capabilities=yt,w.extensions=gt,w.properties=M,w.renderLists=_e,w.shadowMap=ze,w.state=Xe,w.info=b}ve(),C!==Qn&&(Y=new RS(C,n.width,n.height,a,u));const Re=new gE(w,k);this.xr=Re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(A){A!==void 0&&(Le=A,this.setSize(F,oe,!1))},this.getSize=function(A){return A.set(F,oe)},this.setSize=function(A,j,le=!0){if(Re.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,oe=j,n.width=Math.floor(A*Le),n.height=Math.floor(j*Le),le===!0&&(n.style.width=A+"px",n.style.height=j+"px"),Y!==null&&Y.setSize(n.width,n.height),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(F*Le,oe*Le).floor()},this.setDrawingBufferSize=function(A,j,le){F=A,oe=j,Le=le,n.width=Math.floor(A*le),n.height=Math.floor(j*le),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(C===Qn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(ne)},this.setViewport=function(A,j,le,ie){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,j,le,ie),Xe.viewport(se.copy(ne).multiplyScalar(Le).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,j,le,ie){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,j,le,ie),Xe.scissor(K.copy(he).multiplyScalar(Le).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){Xe.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){We=A},this.setTransparentSort=function(A){Ze=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,le=!0){let ie=0;if(A){let Q=!1;if(X!==null){const Fe=X.texture.format;Q=y.has(Fe)}if(Q){const Fe=X.texture.type,Be=g.has(Fe),De=Pe.getClearColor(),qe=Pe.getClearAlpha(),Ge=De.r,rt=De.g,Qe=De.b;Be?(L[0]=Ge,L[1]=rt,L[2]=Qe,L[3]=qe,k.clearBufferuiv(k.COLOR,0,L)):(D[0]=Ge,D[1]=rt,D[2]=Qe,D[3]=qe,k.clearBufferiv(k.COLOR,0,D))}else ie|=k.COLOR_BUFFER_BIT}j&&(ie|=k.DEPTH_BUFFER_BIT),le&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",st,!1),n.removeEventListener("webglcontextrestored",Ct,!1),n.removeEventListener("webglcontextcreationerror",St,!1),Pe.dispose(),_e.dispose(),we.dispose(),M.dispose(),pe.dispose(),J.dispose(),ge.dispose(),Ne.dispose(),xe.dispose(),Se.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",ci),Re.removeEventListener("sessionend",wi),fi.stop()};function st(A){A.preventDefault(),qp("WebGLRenderer: Context Lost."),R=!0}function Ct(){qp("WebGLRenderer: Context Restored."),R=!1;const A=b.autoReset,j=ze.enabled,le=ze.autoUpdate,ie=ze.needsUpdate,Q=ze.type;ve(),b.autoReset=A,ze.enabled=j,ze.autoUpdate=le,ze.needsUpdate=ie,ze.type=Q}function St(A){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pn(A){const j=A.target;j.removeEventListener("dispose",Pn),un(j)}function un(A){Ei(A),M.remove(A)}function Ei(A){const j=M.get(A).programs;j!==void 0&&(j.forEach(function(le){Se.releaseProgram(le)}),A.isShaderMaterial&&Se.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,le,ie,Q,Fe){j===null&&(j=ue);const Be=Q.isMesh&&Q.matrixWorld.determinant()<0,De=sa(A,j,le,ie,Q);Xe.setMaterial(ie,Be);let qe=le.index,Ge=1;if(ie.wireframe===!0){if(qe=ye.getWireframeAttribute(le),qe===void 0)return;Ge=2}const rt=le.drawRange,Qe=le.attributes.position;let pt=rt.start*Ge,wt=(rt.start+rt.count)*Ge;Fe!==null&&(pt=Math.max(pt,Fe.start*Ge),wt=Math.min(wt,(Fe.start+Fe.count)*Ge)),qe!==null?(pt=Math.max(pt,0),wt=Math.min(wt,qe.count)):Qe!=null&&(pt=Math.max(pt,0),wt=Math.min(wt,Qe.count));const Bt=wt-pt;if(Bt<0||Bt===1/0)return;Ne.setup(Q,ie,De,le,qe);let Ft,Rt=H;if(qe!==null&&(Ft=V.get(qe),Rt=Ie,Rt.setIndex(Ft)),Q.isMesh)ie.wireframe===!0?(Xe.setLineWidth(ie.wireframeLinewidth*Ot()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(Q.isLine){let et=ie.linewidth;et===void 0&&(et=1),Xe.setLineWidth(et*Ot()),Q.isLineSegments?Rt.setMode(k.LINES):Q.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else Q.isPoints?Rt.setMode(k.POINTS):Q.isSprite&&Rt.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Ko("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const et=Q._multiDrawStarts,Dt=Q._multiDrawCounts,vt=Q._multiDrawCount,Sn=qe?V.get(qe).bytesPerElement:1,Ti=M.get(ie).currentProgram.getUniforms();for(let rn=0;rn<vt;rn++)Ti.setValue(k,"_gl_DrawID",rn),Rt.render(et[rn]/Sn,Dt[rn])}else if(Q.isInstancedMesh)Rt.renderInstances(pt,Bt,Q.count);else if(le.isInstancedBufferGeometry){const et=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Dt=Math.min(le.instanceCount,et);Rt.renderInstances(pt,Bt,Dt)}else Rt.render(pt,Bt)};function Xn(A,j,le){A.transparent===!0&&A.side===nr&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Fr(A,j,le),A.side=Ur,A.needsUpdate=!0,Fr(A,j,le),A.side=nr):Fr(A,j,le)}this.compile=function(A,j,le=null){le===null&&(le=A),N=we.get(le),N.init(j),O.push(N),le.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),A!==le&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),N.setupLights();const ie=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Fe=Q.material;if(Fe)if(Array.isArray(Fe))for(let Be=0;Be<Fe.length;Be++){const De=Fe[Be];Xn(De,le,Q),ie.add(De)}else Xn(Fe,le,Q),ie.add(Fe)}),N=O.pop(),ie},this.compileAsync=function(A,j,le=null){const ie=this.compile(A,j,le);return new Promise(Q=>{function Fe(){if(ie.forEach(function(Be){M.get(Be).currentProgram.isReady()&&ie.delete(Be)}),ie.size===0){Q(A);return}setTimeout(Fe,10)}gt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Xt=null;function $t(A){Xt&&Xt(A)}function ci(){fi.stop()}function wi(){fi.start()}const fi=new mg;fi.setAnimationLoop($t),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){Xt=A,Re.setAnimationLoop(A),A===null?fi.stop():fi.start()},Re.addEventListener("sessionstart",ci),Re.addEventListener("sessionend",wi),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;const le=Re.enabled===!0&&Re.isPresenting===!0,ie=Y!==null&&(X===null||le)&&Y.begin(w,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(j),j=Re.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,j,X),N=we.get(A,O.length),N.init(j),O.push(N),zt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),He.setFromProjectionMatrix(zt,Fi,j.reversedDepth),at=this.localClippingEnabled,Ue=Oe.init(this.clippingPlanes,at),P=_e.get(A,I.length),P.init(),I.push(P),Re.enabled===!0&&Re.isPresenting===!0){const Be=w.xr.getDepthSensingMesh();Be!==null&&eo(Be,j,-1/0,w.sortObjects)}eo(A,j,0,w.sortObjects),P.finish(),w.sortObjects===!0&&P.sort(We,Ze),ut=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ut&&Pe.addToRenderList(P,A),this.info.render.frame++,Ue===!0&&Oe.beginShadows();const Q=N.state.shadowsArray;if(ze.render(Q,A,j),Ue===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ie&&Y.hasRenderPass())===!1){const Be=P.opaque,De=P.transmissive;if(N.setupLights(),j.isArrayCamera){const qe=j.cameras;if(De.length>0)for(let Ge=0,rt=qe.length;Ge<rt;Ge++){const Qe=qe[Ge];ia(Be,De,A,Qe)}ut&&Pe.render(A);for(let Ge=0,rt=qe.length;Ge<rt;Ge++){const Qe=qe[Ge];na(P,A,Qe,Qe.viewport)}}else De.length>0&&ia(Be,De,A,j),ut&&Pe.render(A),na(P,A,j)}X!==null&&$===0&&(W.updateMultisampleRenderTarget(X),W.updateRenderTargetMipmap(X)),ie&&Y.end(w),A.isScene===!0&&A.onAfterRender(w,A,j),Ne.resetDefaultState(),ce=-1,fe=null,O.pop(),O.length>0?(N=O[O.length-1],Ue===!0&&Oe.setGlobalState(w.clippingPlanes,N.state.camera)):N=null,I.pop(),I.length>0?P=I[I.length-1]:P=null};function eo(A,j,le,ie){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)N.pushLight(A),A.castShadow&&N.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||He.intersectsSprite(A)){ie&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);const Be=ge.update(A),De=A.material;De.visible&&P.push(A,Be,De,le,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||He.intersectsObject(A))){const Be=ge.update(A),De=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Et.copy(Be.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(De)){const qe=Be.groups;for(let Ge=0,rt=qe.length;Ge<rt;Ge++){const Qe=qe[Ge],pt=De[Qe.materialIndex];pt&&pt.visible&&P.push(A,Be,pt,le,Et.z,Qe)}}else De.visible&&P.push(A,Be,De,le,Et.z,null)}}const Fe=A.children;for(let Be=0,De=Fe.length;Be<De;Be++)eo(Fe[Be],j,le,ie)}function na(A,j,le,ie){const{opaque:Q,transmissive:Fe,transparent:Be}=A;N.setupLightsView(le),Ue===!0&&Oe.setGlobalState(w.clippingPlanes,le),ie&&Xe.viewport(se.copy(ie)),Q.length>0&&ei(Q,j,le),Fe.length>0&&ei(Fe,j,le),Be.length>0&&ei(Be,j,le),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function ia(A,j,le,ie){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ie.id]===void 0){const pt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ie.id]=new ki(1,1,{generateMipmaps:!0,type:pt?or:Qn,minFilter:ss,samples:yt.samples,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Fe=N.state.transmissionRenderTarget[ie.id],Be=ie.viewport||se;Fe.setSize(Be.z*w.transmissionResolutionScale,Be.w*w.transmissionResolutionScale);const De=w.getRenderTarget(),qe=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(Fe),w.getClearColor(me),ae=w.getClearAlpha(),ae<1&&w.setClearColor(16777215,.5),w.clear(),ut&&Pe.render(le);const rt=w.toneMapping;w.toneMapping=Oi;const Qe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),N.setupLightsView(ie),Ue===!0&&Oe.setGlobalState(w.clippingPlanes,ie),ei(A,le,ie),W.updateMultisampleRenderTarget(Fe),W.updateRenderTargetMipmap(Fe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let wt=0,Bt=j.length;wt<Bt;wt++){const Ft=j[wt],{object:Rt,geometry:et,material:Dt,group:vt}=Ft;if(Dt.side===nr&&Rt.layers.test(ie.layers)){const Sn=Dt.side;Dt.side=Wn,Dt.needsUpdate=!0,to(Rt,le,ie,et,Dt,vt),Dt.side=Sn,Dt.needsUpdate=!0,pt=!0}}pt===!0&&(W.updateMultisampleRenderTarget(Fe),W.updateRenderTargetMipmap(Fe))}w.setRenderTarget(De,qe,Ge),w.setClearColor(me,ae),Qe!==void 0&&(ie.viewport=Qe),w.toneMapping=rt}function ei(A,j,le){const ie=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Fe=A.length;Q<Fe;Q++){const Be=A[Q],{object:De,geometry:qe,group:Ge}=Be;let rt=Be.material;rt.allowOverride===!0&&ie!==null&&(rt=ie),De.layers.test(le.layers)&&to(De,j,le,qe,rt,Ge)}}function to(A,j,le,ie,Q,Fe){A.onBeforeRender(w,j,le,ie,Q,Fe),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(w,j,le,ie,A,Fe),Q.transparent===!0&&Q.side===nr&&Q.forceSinglePass===!1?(Q.side=Wn,Q.needsUpdate=!0,w.renderBufferDirect(le,j,ie,Q,A,Fe),Q.side=Ur,Q.needsUpdate=!0,w.renderBufferDirect(le,j,ie,Q,A,Fe),Q.side=nr):w.renderBufferDirect(le,j,ie,Q,A,Fe),A.onAfterRender(w,j,le,ie,Q,Fe)}function Fr(A,j,le){j.isScene!==!0&&(j=ue);const ie=M.get(A),Q=N.state.lights,Fe=N.state.shadowsArray,Be=Q.state.version,De=Se.getParameters(A,Q.state,Fe,j,le),qe=Se.getProgramCacheKey(De);let Ge=ie.programs;ie.environment=A.isMeshStandardMaterial?j.environment:null,ie.fog=j.fog,ie.envMap=(A.isMeshStandardMaterial?J:pe).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Pn),Ge=new Map,ie.programs=Ge);let rt=Ge.get(qe);if(rt!==void 0){if(ie.currentProgram===rt&&ie.lightsStateVersion===Be)return no(A,De),rt}else De.uniforms=Se.getUniforms(A),A.onBeforeCompile(De,w),rt=Se.acquireProgram(De,qe),Ge.set(qe,rt),ie.uniforms=De.uniforms;const Qe=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qe.clippingPlanes=Oe.uniform),no(A,De),ie.needsLights=aa(A),ie.lightsStateVersion=Be,ie.needsLights&&(Qe.ambientLightColor.value=Q.state.ambient,Qe.lightProbe.value=Q.state.probe,Qe.directionalLights.value=Q.state.directional,Qe.directionalLightShadows.value=Q.state.directionalShadow,Qe.spotLights.value=Q.state.spot,Qe.spotLightShadows.value=Q.state.spotShadow,Qe.rectAreaLights.value=Q.state.rectArea,Qe.ltc_1.value=Q.state.rectAreaLTC1,Qe.ltc_2.value=Q.state.rectAreaLTC2,Qe.pointLights.value=Q.state.point,Qe.pointLightShadows.value=Q.state.pointShadow,Qe.hemisphereLights.value=Q.state.hemi,Qe.directionalShadowMap.value=Q.state.directionalShadowMap,Qe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Qe.spotShadowMap.value=Q.state.spotShadowMap,Qe.spotLightMatrix.value=Q.state.spotLightMatrix,Qe.spotLightMap.value=Q.state.spotLightMap,Qe.pointShadowMap.value=Q.state.pointShadowMap,Qe.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.currentProgram=rt,ie.uniformsList=null,rt}function ra(A){if(A.uniformsList===null){const j=A.currentProgram.getUniforms();A.uniformsList=Il.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function no(A,j){const le=M.get(A);le.outputColorSpace=j.outputColorSpace,le.batching=j.batching,le.batchingColor=j.batchingColor,le.instancing=j.instancing,le.instancingColor=j.instancingColor,le.instancingMorph=j.instancingMorph,le.skinning=j.skinning,le.morphTargets=j.morphTargets,le.morphNormals=j.morphNormals,le.morphColors=j.morphColors,le.morphTargetsCount=j.morphTargetsCount,le.numClippingPlanes=j.numClippingPlanes,le.numIntersection=j.numClipIntersection,le.vertexAlphas=j.vertexAlphas,le.vertexTangents=j.vertexTangents,le.toneMapping=j.toneMapping}function sa(A,j,le,ie,Q){j.isScene!==!0&&(j=ue),W.resetTextureUnits();const Fe=j.fog,Be=ie.isMeshStandardMaterial?j.environment:null,De=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ks,qe=(ie.isMeshStandardMaterial?J:pe).get(ie.envMap||Be),Ge=ie.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,rt=!!le.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Qe=!!le.morphAttributes.position,pt=!!le.morphAttributes.normal,wt=!!le.morphAttributes.color;let Bt=Oi;ie.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Bt=w.toneMapping);const Ft=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Rt=Ft!==void 0?Ft.length:0,et=M.get(ie),Dt=N.state.lights;if(Ue===!0&&(at===!0||A!==fe)){const cn=A===fe&&ie.id===ce;Oe.setState(ie,A,cn)}let vt=!1;ie.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Dt.state.version||et.outputColorSpace!==De||Q.isBatchedMesh&&et.batching===!1||!Q.isBatchedMesh&&et.batching===!0||Q.isBatchedMesh&&et.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&et.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&et.instancing===!1||!Q.isInstancedMesh&&et.instancing===!0||Q.isSkinnedMesh&&et.skinning===!1||!Q.isSkinnedMesh&&et.skinning===!0||Q.isInstancedMesh&&et.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&et.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&et.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&et.instancingMorph===!1&&Q.morphTexture!==null||et.envMap!==qe||ie.fog===!0&&et.fog!==Fe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Oe.numPlanes||et.numIntersection!==Oe.numIntersection)||et.vertexAlphas!==Ge||et.vertexTangents!==rt||et.morphTargets!==Qe||et.morphNormals!==pt||et.morphColors!==wt||et.toneMapping!==Bt||et.morphTargetsCount!==Rt)&&(vt=!0):(vt=!0,et.__version=ie.version);let Sn=et.currentProgram;vt===!0&&(Sn=Fr(ie,j,Q));let Ti=!1,rn=!1,Or=!1;const Nt=Sn.getUniforms(),ct=et.uniforms;if(Xe.useProgram(Sn.program)&&(Ti=!0,rn=!0,Or=!0),ie.id!==ce&&(ce=ie.id,rn=!0),Ti||fe!==A){Xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Nt.setValue(k,"projectionMatrix",A.projectionMatrix),Nt.setValue(k,"viewMatrix",A.matrixWorldInverse);const fn=Nt.map.cameraPosition;fn!==void 0&&fn.setValue(k,dt.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),fe!==A&&(fe=A,rn=!0,Or=!0)}if(et.needsLights&&(Dt.state.directionalShadowMap.length>0&&Nt.setValue(k,"directionalShadowMap",Dt.state.directionalShadowMap,W),Dt.state.spotShadowMap.length>0&&Nt.setValue(k,"spotShadowMap",Dt.state.spotShadowMap,W),Dt.state.pointShadowMap.length>0&&Nt.setValue(k,"pointShadowMap",Dt.state.pointShadowMap,W)),Q.isSkinnedMesh){Nt.setOptional(k,Q,"bindMatrix"),Nt.setOptional(k,Q,"bindMatrixInverse");const cn=Q.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Nt.setValue(k,"boneTexture",cn.boneTexture,W))}Q.isBatchedMesh&&(Nt.setOptional(k,Q,"batchingTexture"),Nt.setValue(k,"batchingTexture",Q._matricesTexture,W),Nt.setOptional(k,Q,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",Q._indirectTexture,W),Nt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",Q._colorsTexture,W));const Ln=le.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&it.update(Q,le,Sn),(rn||et.receiveShadow!==Q.receiveShadow)&&(et.receiveShadow=Q.receiveShadow,Nt.setValue(k,"receiveShadow",Q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ct.envMap.value=qe,ct.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&j.environment!==null&&(ct.envMapIntensity.value=j.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=SE()),rn&&(Nt.setValue(k,"toneMappingExposure",w.toneMappingExposure),et.needsLights&&oa(ct,Or),Fe&&ie.fog===!0&&de.refreshFogUniforms(ct,Fe),de.refreshMaterialUniforms(ct,ie,Le,oe,N.state.transmissionRenderTarget[A.id]),Il.upload(k,ra(et),ct,W)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Il.upload(k,ra(et),ct,W),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Nt.setValue(k,"center",Q.center),Nt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),Nt.setValue(k,"normalMatrix",Q.normalMatrix),Nt.setValue(k,"modelMatrix",Q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const cn=ie.uniformsGroups;for(let fn=0,ls=cn.length;fn<ls;fn++){const Ai=cn[fn];xe.update(Ai,Sn),xe.bind(Ai,Sn)}}return Sn}function oa(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function aa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,j,le){const ie=M.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),M.get(A.texture).__webglTexture=j,M.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:le,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){const le=M.get(A);le.__webglFramebuffer=j,le.__useDefaultFramebuffer=j===void 0};const Gl=k.createFramebuffer();this.setRenderTarget=function(A,j=0,le=0){X=A,z=j,$=le;let ie=null,Q=!1,Fe=!1;if(A){const De=M.get(A);if(De.__useDefaultFramebuffer!==void 0){Xe.bindFramebuffer(k.FRAMEBUFFER,De.__webglFramebuffer),se.copy(A.viewport),K.copy(A.scissor),q=A.scissorTest,Xe.viewport(se),Xe.scissor(K),Xe.setScissorTest(q),ce=-1;return}else if(De.__webglFramebuffer===void 0)W.setupRenderTarget(A);else if(De.__hasExternalTextures)W.rebindTextures(A,M.get(A.texture).__webglTexture,M.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&M.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(A)}}const qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);const Ge=M.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[j])?ie=Ge[j][le]:ie=Ge[j],Q=!0):A.samples>0&&W.useMultisampledRTT(A)===!1?ie=M.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?ie=Ge[le]:ie=Ge,se.copy(A.viewport),K.copy(A.scissor),q=A.scissorTest}else se.copy(ne).multiplyScalar(Le).floor(),K.copy(he).multiplyScalar(Le).floor(),q=Ae;if(le!==0&&(ie=Gl),Xe.bindFramebuffer(k.FRAMEBUFFER,ie)&&Xe.drawBuffers(A,ie),Xe.viewport(se),Xe.scissor(K),Xe.setScissorTest(q),Q){const De=M.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,De.__webglTexture,le)}else if(Fe){const De=j;for(let qe=0;qe<A.textures.length;qe++){const Ge=M.get(A.textures[qe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+qe,Ge.__webglTexture,le,De)}}else if(A!==null&&le!==0){const De=M.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,le)}ce=-1},this.readRenderTargetPixels=function(A,j,le,ie,Q,Fe,Be,De=0){if(!(A&&A.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=M.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(qe=qe[Be]),qe){Xe.bindFramebuffer(k.FRAMEBUFFER,qe);try{const Ge=A.textures[De],rt=Ge.format,Qe=Ge.type;if(!yt.textureFormatReadable(rt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Qe)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-ie&&le>=0&&le<=A.height-Q&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(j,le,ie,Q,Me.convert(rt),Me.convert(Qe),Fe))}finally{const Ge=X!==null?M.get(X).__webglFramebuffer:null;Xe.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,j,le,ie,Q,Fe,Be,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=M.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(qe=qe[Be]),qe)if(j>=0&&j<=A.width-ie&&le>=0&&le<=A.height-Q){Xe.bindFramebuffer(k.FRAMEBUFFER,qe);const Ge=A.textures[De],rt=Ge.format,Qe=Ge.type;if(!yt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.bufferData(k.PIXEL_PACK_BUFFER,Fe.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+De),k.readPixels(j,le,ie,Q,Me.convert(rt),Me.convert(Qe),0);const wt=X!==null?M.get(X).__webglFramebuffer:null;Xe.bindFramebuffer(k.FRAMEBUFFER,wt);const Bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await z_(k,Bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,pt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Fe),k.deleteBuffer(pt),k.deleteSync(Bt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,le=0){const ie=Math.pow(2,-le),Q=Math.floor(A.image.width*ie),Fe=Math.floor(A.image.height*ie),Be=j!==null?j.x:0,De=j!==null?j.y:0;W.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,Be,De,Q,Fe),Xe.unbindTexture()};const Wl=k.createFramebuffer(),jt=k.createFramebuffer();this.copyTextureToTexture=function(A,j,le=null,ie=null,Q=0,Fe=null){Fe===null&&(Q!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=Q,Q=0):Fe=0);let Be,De,qe,Ge,rt,Qe,pt,wt,Bt;const Ft=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(le!==null)Be=le.max.x-le.min.x,De=le.max.y-le.min.y,qe=le.isBox3?le.max.z-le.min.z:1,Ge=le.min.x,rt=le.min.y,Qe=le.isBox3?le.min.z:0;else{const Ln=Math.pow(2,-Q);Be=Math.floor(Ft.width*Ln),De=Math.floor(Ft.height*Ln),A.isDataArrayTexture?qe=Ft.depth:A.isData3DTexture?qe=Math.floor(Ft.depth*Ln):qe=1,Ge=0,rt=0,Qe=0}ie!==null?(pt=ie.x,wt=ie.y,Bt=ie.z):(pt=0,wt=0,Bt=0);const Rt=Me.convert(j.format),et=Me.convert(j.type);let Dt;j.isData3DTexture?(W.setTexture3D(j,0),Dt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(W.setTexture2DArray(j,0),Dt=k.TEXTURE_2D_ARRAY):(W.setTexture2D(j,0),Dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const vt=k.getParameter(k.UNPACK_ROW_LENGTH),Sn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ti=k.getParameter(k.UNPACK_SKIP_PIXELS),rn=k.getParameter(k.UNPACK_SKIP_ROWS),Or=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,rt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe);const Nt=A.isDataArrayTexture||A.isData3DTexture,ct=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){const Ln=M.get(A),cn=M.get(j),fn=M.get(Ln.__renderTarget),ls=M.get(cn.__renderTarget);Xe.bindFramebuffer(k.READ_FRAMEBUFFER,fn.__webglFramebuffer),Xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ls.__webglFramebuffer);for(let Ai=0;Ai<qe;Ai++)Nt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,M.get(A).__webglTexture,Q,Qe+Ai),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,M.get(j).__webglTexture,Fe,Bt+Ai)),k.blitFramebuffer(Ge,rt,Be,De,pt,wt,Be,De,k.DEPTH_BUFFER_BIT,k.NEAREST);Xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||M.has(A)){const Ln=M.get(A),cn=M.get(j);Xe.bindFramebuffer(k.READ_FRAMEBUFFER,Wl),Xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,jt);for(let fn=0;fn<qe;fn++)Nt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,Q,Qe+fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,Q),ct?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,Fe,Bt+fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,Fe),Q!==0?k.blitFramebuffer(Ge,rt,Be,De,pt,wt,Be,De,k.COLOR_BUFFER_BIT,k.NEAREST):ct?k.copyTexSubImage3D(Dt,Fe,pt,wt,Bt+fn,Ge,rt,Be,De):k.copyTexSubImage2D(Dt,Fe,pt,wt,Ge,rt,Be,De);Xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ct?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Dt,Fe,pt,wt,Bt,Be,De,qe,Rt,et,Ft.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,Fe,pt,wt,Bt,Be,De,qe,Rt,Ft.data):k.texSubImage3D(Dt,Fe,pt,wt,Bt,Be,De,qe,Rt,et,Ft):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Fe,pt,wt,Be,De,Rt,et,Ft.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Fe,pt,wt,Ft.width,Ft.height,Rt,Ft.data):k.texSubImage2D(k.TEXTURE_2D,Fe,pt,wt,Be,De,Rt,et,Ft);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Sn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ti),k.pixelStorei(k.UNPACK_SKIP_ROWS,rn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Or),Fe===0&&j.generateMipmaps&&k.generateMipmap(Dt),Xe.unbindTexture()},this.initRenderTarget=function(A){M.get(A).__webglFramebuffer===void 0&&W.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?W.setTextureCube(A,0):A.isData3DTexture?W.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?W.setTexture2DArray(A,0):W.setTexture2D(A,0),Xe.unbindTexture()},this.resetState=function(){z=0,$=0,X=null,Xe.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),n.unpackColorSpace=At._getUnpackColorSpace()}}function EE({onVehicleChange:o,onHealthChange:e,onAmmoChange:n,onMoneyChange:r,onWantedChange:a,onMissionChange:u,onMissionProgress:f}){const d=Rn.useRef(null),m=Rn.useRef(null);return Rn.useEffect(()=>{if(!d.current)return;const p=new dv;p.background=new xt(8900331),p.fog=new cd(8900331,0,800);const v=new Jn(75,window.innerWidth/window.innerHeight,.1,2e3),_=new ME({antialias:!0});_.setSize(window.innerWidth,window.innerHeight),_.shadowMap.enabled=!0,_.shadowMap.type=Bm,d.current.appendChild(_.domElement);const x=new Tv(16777215,.5);p.add(x);const S=new wv(16774374,1.2);S.position.set(100,200,100),S.castShadow=!0,S.shadow.camera.left=-200,S.shadow.camera.right=200,S.shadow.camera.top=200,S.shadow.camera.bottom=-200,S.shadow.camera.far=500,S.shadow.mapSize.width=4096,S.shadow.mapSize.height=4096,S.shadow.bias=-1e-4,p.add(S);const T=new Sv(8900331,5592405,.6);p.add(T);const C=new Gn(2e3,2e3,100,100),y=new It({color:3824186,roughness:.9,metalness:.1}),g=new ot(C,y);g.rotation.x=-Math.PI/2,g.receiveShadow=!0;const L=C.attributes.position;for(let J=0;J<L.count;J++){const V=Math.random()*.5;L.setY(J,V)}C.computeVertexNormals(),p.add(g);const D=new It({color:2763306,roughness:.7,metalness:.2}),P=new It({color:8421504,roughness:.8});for(let J=-500;J<=500;J+=80){const V=new ot(new Gn(1e3,12),D);V.rotation.x=-Math.PI/2,V.position.set(0,.2,J),V.receiveShadow=!0,p.add(V);const ye=new ot(new Gn(1e3,3),P);ye.rotation.x=-Math.PI/2,ye.position.set(0,.3,J+7.5),ye.receiveShadow=!0,p.add(ye);const ge=new ot(new Gn(1e3,3),P);ge.rotation.x=-Math.PI/2,ge.position.set(0,.3,J-7.5),ge.receiveShadow=!0,p.add(ge);const Se=new ot(new Gn(12,1e3),D);Se.rotation.x=-Math.PI/2,Se.position.set(J,.2,0),Se.receiveShadow=!0,p.add(Se)}const N=new Xo({color:16776960});for(let J=-500;J<=500;J+=80)for(let V=-500;V<=500;V+=25){const ye=new ot(new Gn(.4,6),N);ye.rotation.x=-Math.PI/2,ye.position.set(J,.25,V),p.add(ye)}for(let J=0;J<120;J++){const V=15+Math.random()*30,ye=20+Math.random()*100,ge=15+Math.random()*30,Se=.5,de=new Ni,_e=new xt().setHSL(.1,.2+Math.random()*.1,.3+Math.random()*.2),we=new It({color:_e,roughness:.7,metalness:.3}),Oe=new ot(new nn(V,ye,Se),we);Oe.position.z=ge/2,Oe.castShadow=!0,Oe.receiveShadow=!0,de.add(Oe);const ze=new ot(new nn(V,ye,Se),we);ze.position.z=-ge/2,ze.castShadow=!0,ze.receiveShadow=!0,de.add(ze);const Pe=new ot(new nn(Se,ye,ge),we);Pe.position.x=-V/2,Pe.castShadow=!0,Pe.receiveShadow=!0,de.add(Pe);const it=new ot(new nn(Se,ye,ge),we);it.position.x=V/2,it.castShadow=!0,it.receiveShadow=!0,de.add(it);const H=new It({color:5592405,roughness:.8,metalness:.2}),Ie=Math.floor(ye/5);for(let Xt=0;Xt<Ie;Xt++){const $t=new ot(new nn(V-Se*2,.3,ge-Se*2),H);$t.position.y=-ye/2+Xt*5,$t.receiveShadow=!0,de.add($t)}const Me=new ot(new nn(V,Se,ge),we);Me.position.y=ye/2,Me.castShadow=!0,Me.receiveShadow=!0,de.add(Me);const Ne=3,xe=4,ve=new It({color:3809034,roughness:.9,metalness:.1}),Re=new ot(new nn(Ne,xe,Se+.2),ve);Re.position.set(0,-ye/2+xe/2,ge/2),de.add(Re);const st=new It({color:8947848,roughness:.5,metalness:.5}),Ct=new ot(new nn(Ne+.5,xe+.5,Se+.3),st);Ct.position.set(0,-ye/2+xe/2,ge/2),de.add(Ct);const St=new It({color:13421772,roughness:.8,metalness:.1});if(V>20&&Math.random()>.5){const Xt=new ot(new nn(Se*.8,ye,ge*.6),St);Xt.position.x=(Math.random()-.5)*(V-10),Xt.position.z=(Math.random()-.5)*(ge-10),Xt.receiveShadow=!0,de.add(Xt)}const Pn=new It({color:9127187,roughness:.7});for(let Xt=0;Xt<Math.floor(Math.random()*3)+1;Xt++){const $t=new ot(new nn(3,1.5,2),Pn);$t.position.set((Math.random()-.5)*(V-8),-ye/2+.75,(Math.random()-.5)*(ge-8)),$t.castShadow=!0,$t.receiveShadow=!0,de.add($t)}const un=new It({color:Math.random()>.3?16777164:0,emissive:Math.random()>.3?16777130:0,emissiveIntensity:.3,roughness:.1,metalness:.9});for(let Xt=1;Xt<ye/5;Xt++)for(let $t=0;$t<V/4;$t++){if(!(Xt===1&&Math.abs($t*4-V/2)<Ne)){const wi=new ot(new Gn(2.5,3),un);wi.position.set(-V/2+4+$t*4,-ye/2+3+Xt*5,ge/2+.3),de.add(wi)}const ci=new ot(new Gn(2.5,3),un);ci.position.set(-V/2+4+$t*4,-ye/2+3+Xt*5,-ge/2-.3),ci.rotation.y=Math.PI,de.add(ci)}let Ei=(Math.random()-.5)*900,Xn=(Math.random()-.5)*900;Ei=Math.floor(Ei/80)*80+(Ei>0?25:-25),Xn=Math.floor(Xn/80)*80+(Xn>0?25:-25),de.position.set(Ei,ye/2+.3,Xn),p.add(de)}const I=new Ni,O=new ot(new Di(3,4,200,16),new It({color:13421772,roughness:.4,metalness:.6}));O.position.y=100,O.castShadow=!0,I.add(O);const Y=new ot(new Di(8,6,15,16),new It({color:8947848,roughness:.3,metalness:.7}));Y.position.y=140,Y.castShadow=!0,I.add(Y);for(let J=0;J<16;J++){const V=J/16*Math.PI*2,ye=new ot(new Gn(2,10),new It({color:8947967,transparent:!0,opacity:.6,emissive:4474111,emissiveIntensity:.3}));ye.position.set(Math.sin(V)*7,140,Math.cos(V)*7),ye.rotation.y=-V,I.add(ye)}const w=new ot(new Di(10,8,12,16),new It({color:11184810,roughness:.3,metalness:.7}));w.position.y=115,w.castShadow=!0,I.add(w);for(let J=0;J<20;J++){const V=J/20*Math.PI*2,ye=new ot(new Gn(2.5,8),new It({color:8947967,transparent:!0,opacity:.6,emissive:4474111,emissiveIntensity:.3}));ye.position.set(Math.sin(V)*9,115,Math.cos(V)*9),ye.rotation.y=-V,I.add(ye)}const R=new ot(new Di(.5,2,60,8),new It({color:16711680,roughness:.5,metalness:.8,emissive:3342336,emissiveIntensity:.5}));R.position.y=180,R.castShadow=!0,I.add(R);const z=new hm(16711680,2,100);z.position.y=210,I.add(z);const $=new ot(new Di(15,20,8,16),new It({color:10066329,roughness:.6,metalness:.4}));$.position.y=4,$.castShadow=!0,$.receiveShadow=!0,I.add($),I.position.set(250,0,-100),p.add(I);const X=new Ni,ce=new jo(.5,1.5,4,8),fe=new It({color:2245802,roughness:.7}),se=new ot(ce,fe);se.castShadow=!0,X.add(se);const K=new Yo(.4,16,16),q=new It({color:16767916,roughness:.6}),me=new ot(K,q);me.position.y=1.5,me.castShadow=!0,X.add(me);const ae=new jo(.15,.8,4,8),F=new It({color:16767916,roughness:.6}),oe=new ot(ae,F);oe.position.set(-.6,.3,0),oe.rotation.z=.3,oe.castShadow=!0,X.add(oe);const Le=new ot(ae,F);Le.position.set(.6,.3,0),Le.rotation.z=-.3,Le.castShadow=!0,X.add(Le);const We=new Ni,Ze=new ot(new nn(.15,.15,.8),new It({color:2236962,metalness:.8,roughness:.3}));Ze.castShadow=!0,We.add(Ze);const ne=new ot(new nn(.12,.3,.15),new It({color:4859153,roughness:.8}));ne.position.set(0,-.2,-.15),ne.castShadow=!0,We.add(ne),We.position.set(.5,.3,.3),We.rotation.y=-Math.PI/4,X.add(We),X.position.set(0,2,0),p.add(X);const he=[],Ae=[16711680,65280,255,16776960,16711935,65535,16777215,0,16753920,8388736],He=["sedan","suv","sports","truck"];for(let J=0;J<20;J++){const V=new Ni,ye=He[Math.floor(Math.random()*He.length)];let ge=4,Se=1.5,de=8;ye==="suv"?(Se=2,ge=4.5):ye==="sports"?(Se=1.2,de=7,ge=4.2):ye==="truck"&&(de=10,ge=4.5,Se=2.2);const _e=new ot(new nn(ge,Se,de),new It({color:Ae[Math.floor(Math.random()*Ae.length)],roughness:.3,metalness:.8}));_e.position.y=1,_e.castShadow=!0,V.add(_e);const we=new ot(new nn(ge-.5,Se*.8,de*.5),new It({color:1118481,roughness:.2,metalness:.7,transparent:!0,opacity:.3}));we.position.y=Se+Se*.4,we.position.z=-.5,we.castShadow=!0,V.add(we);const Oe=new Di(.6,.6,.6,16),ze=new It({color:657930,roughness:.9});[{x:-ge/2-.2,y:.6,z:de/3},{x:ge/2+.2,y:.6,z:de/3},{x:-ge/2-.2,y:.6,z:-de/3},{x:ge/2+.2,y:.6,z:-de/3}].forEach(xe=>{const ve=new ot(Oe,ze);ve.rotation.z=Math.PI/2,ve.position.set(xe.x,xe.y,xe.z),ve.castShadow=!0,V.add(ve);const Re=new ot(new Di(.3,.3,.65,8),new It({color:13421772,metalness:.9,roughness:.1}));Re.rotation.z=Math.PI/2,Re.position.set(xe.x,xe.y,xe.z),V.add(Re)});const it=new It({color:16777130,emissive:16777130,emissiveIntensity:.5}),H=new ot(new nn(.4,.3,.2),it);H.position.set(-ge/2+.5,1,de/2+.1),V.add(H);const Ie=H.clone();Ie.position.x=ge/2-.5,V.add(Ie);const Me=[];for(let xe=-500;xe<=500;xe+=80)Me.push({x:xe,z:Math.random()*800-400}),Me.push({x:Math.random()*800-400,z:xe});const Ne=Me[Math.floor(Math.random()*Me.length)];V.position.set(Ne.x,0,Ne.z),V.rotation.y=Math.random()*Math.PI*2,p.add(V),he.push({mesh:V,model:ye,speed:0,targetSpeed:.1+Math.random()*.2,isAI:!0})}const Ue=[];for(let J=0;J<30;J++){const V=new Ni,ye=new ot(new jo(.4,1.2,4,8),new It({color:new xt().setHSL(Math.random(),.5,.4),roughness:.8}));ye.castShadow=!0,V.add(ye);const ge=new ot(new Yo(.35,12,12),new It({color:16767916,roughness:.6}));ge.position.y=1.2,ge.castShadow=!0,V.add(ge);let Se=(Math.random()-.5)*900,de=(Math.random()-.5)*900;Se=Math.floor(Se/80)*80+(Math.random()>.5?10:-10),de=Math.floor(de/80)*80+(Math.random()>.5?10:-10),V.position.set(Se,1.5,de),V.rotation.y=Math.random()*Math.PI*2,p.add(V),Ue.push({mesh:V,velocity:new te((Math.random()-.5)*.05,0,(Math.random()-.5)*.05),health:100,changeDirectionTimer:Math.random()*200})}const at=new hm(16755200,5,10);at.visible=!1,p.add(at);const zt=[],dt=[];[{x:100,z:100,mission:"Financial District Heist",type:"heist"},{x:-150,z:200,mission:"Gardiner Expressway Race",type:"race"},{x:250,z:-100,mission:"CN Tower Assassination",type:"assassination"}].forEach(J=>{const V=new ot(new Di(2,0,5,4),new Xo({color:16711935,transparent:!0,opacity:.7}));V.position.set(J.x,5,J.z),V.rotation.y=Math.PI/4,p.add(V),dt.push({mesh:V,...J,active:!0})});const ue={player:{position:new te(0,2,0),velocity:new te(0,0,0),rotation:0,speed:.2,runSpeed:.4,health:100,maxHealth:100,inVehicle:!1,currentVehicle:null,weapon:"pistol",ammo:30,maxAmmo:30,money:0,wantedLevel:0,wantedTimer:0},camera:{distance:12,height:6,angle:0,pitch:.3},mission:{current:null,progress:0,targets:[],targetCount:0},keys:{},mouse:{x:0,y:0,buttons:0},pointerLocked:!1,time:0},ut=J=>{ue.keys[J.key.toLowerCase()]=!0,J.key.toLowerCase()==="e"&&(ue.player.inVehicle?(ue.player.inVehicle=!1,ue.player.position.copy(ue.player.currentVehicle.mesh.position),ue.player.position.y=2,X.position.copy(ue.player.position),X.visible=!0,ue.player.currentVehicle.isAI=!0,ue.player.currentVehicle=null,o(!1)):he.forEach(V=>{ue.player.position.distanceTo(V.mesh.position)<6&&(ue.player.inVehicle=!0,ue.player.currentVehicle=V,V.isAI=!1,X.visible=!1,o(!0))})),J.key.toLowerCase()==="f"&&!ue.mission.current&&dt.forEach(V=>{if(!V.active)return;ue.player.position.distanceTo(V.mesh.position)<10&&(ue.mission.current=V,ue.mission.progress=0,V.active=!1,V.mesh.visible=!1,u(V.mission),V.type==="combat"&&(ue.mission.targetCount=5,ue.mission.targets=Ue.slice(0,5)))}),J.key.toLowerCase()==="r"&&(ue.player.ammo=ue.player.maxAmmo,n(ue.player.ammo))},Ot=J=>{ue.keys[J.key.toLowerCase()]=!1},k=J=>{ue.pointerLocked&&(ue.camera.angle-=J.movementX*.003,ue.camera.pitch=Math.max(-.5,Math.min(1,ue.camera.pitch-J.movementY*.002)))},kt=J=>{ue.mouse.buttons=J.buttons},gt=()=>{ue.mouse.buttons=0},yt=()=>{ue.pointerLocked||_.domElement.requestPointerLock()},Xe=()=>{ue.pointerLocked=document.pointerLockElement===_.domElement};document.addEventListener("keydown",ut),document.addEventListener("keyup",Ot),document.addEventListener("mousemove",k),document.addEventListener("mousedown",kt),document.addEventListener("mouseup",gt),_.domElement.addEventListener("click",yt),document.addEventListener("pointerlockchange",Xe);function b(){if(ue.player.ammo<=0||ue.player.inVehicle)return;ue.player.ammo--,n(ue.player.ammo),at.position.copy(X.position),at.position.y+=1.5,at.position.x+=Math.sin(X.rotation.y)*.5,at.position.z+=Math.cos(X.rotation.y)*.5,at.visible=!0,setTimeout(()=>{at.visible=!1},50);const J=new Yo(.1),V=new Xo({color:16776960}),ye=new ot(J,V);ye.position.copy(at.position),p.add(ye);const ge=new te(Math.sin(ue.camera.angle),-ue.camera.pitch*.5,Math.cos(ue.camera.angle)).normalize();zt.push({mesh:ye,velocity:ge.multiplyScalar(3),life:100}),Ue.forEach(Se=>{if(ye.position.distanceTo(Se.mesh.position)<30){const _e=Se.mesh.position.clone().sub(ye.position).normalize();ge.clone().dot(_e)>.95&&(Se.health-=50,Se.health<=0&&(p.remove(Se.mesh),ue.player.money+=100,r(ue.player.money),ue.player.wantedLevel<5&&(ue.player.wantedLevel++,ue.player.wantedTimer=500,a(ue.player.wantedLevel)),ue.mission.current?.type==="combat"&&ue.mission.targets.includes(Se)&&(ue.mission.progress+=20,f(ue.mission.progress),ue.mission.progress>=100&&(ue.player.money+=1e3,r(ue.player.money),ue.mission.current=null,u(null)))))}})}let M=0;function W(){requestAnimationFrame(W),ue.time++,ue.mouse.buttons===1&&M<=0&&(b(),M=10),M>0&&M--;for(let de=zt.length-1;de>=0;de--){const _e=zt[de];_e.mesh.position.add(_e.velocity),_e.life--,_e.life<=0&&(p.remove(_e.mesh),zt.splice(de,1))}if(ue.player.wantedTimer>0?ue.player.wantedTimer--:ue.player.wantedLevel>0&&(ue.player.wantedLevel=Math.max(0,ue.player.wantedLevel-.01),a(Math.floor(ue.player.wantedLevel))),he.forEach(de=>{de.isAI&&(de.mesh.position.x+=Math.sin(de.mesh.rotation.y)*de.targetSpeed,de.mesh.position.z+=Math.cos(de.mesh.rotation.y)*de.targetSpeed,Math.random()<.01&&(de.mesh.rotation.y+=(Math.random()-.5)*.1),(de.mesh.position.x>500||de.mesh.position.x<-500)&&(de.mesh.rotation.y+=Math.PI),(de.mesh.position.z>500||de.mesh.position.z<-500)&&(de.mesh.rotation.y+=Math.PI))}),Ue.forEach(de=>{de.health<=0||(de.changeDirectionTimer--,de.changeDirectionTimer<=0&&(de.velocity.set((Math.random()-.5)*.05,0,(Math.random()-.5)*.05),de.changeDirectionTimer=100+Math.random()*200),de.mesh.position.add(de.velocity),de.velocity.length()>.001&&(de.mesh.rotation.y=Math.atan2(de.velocity.x,de.velocity.z)),de.mesh.position.x=Math.max(-500,Math.min(500,de.mesh.position.x)),de.mesh.position.z=Math.max(-500,Math.min(500,de.mesh.position.z)))}),dt.forEach(de=>{de.active&&(de.mesh.rotation.y+=.02,de.mesh.position.y=5+Math.sin(ue.time*.05)*.5)}),ue.player.inVehicle){if(ue.player.currentVehicle){const de=ue.player.currentVehicle;let _e=0,we=0;ue.keys.w&&(_e=.8),ue.keys.s&&(_e=-.5),ue.keys.a&&(we=.06),ue.keys.d&&(we=-.06),ue.keys[" "]&&ue.player.velocity.multiplyScalar(.92),de.mesh.rotation.y+=we*(Math.abs(ue.player.velocity.length())*.5),ue.player.velocity.x+=Math.sin(de.mesh.rotation.y)*_e,ue.player.velocity.z+=Math.cos(de.mesh.rotation.y)*_e,ue.player.velocity.multiplyScalar(.97);const Oe=2;ue.player.velocity.length()>Oe&&ue.player.velocity.normalize().multiplyScalar(Oe),de.mesh.position.x+=ue.player.velocity.x,de.mesh.position.z+=ue.player.velocity.z,de.mesh.position.y=0,ue.player.position.copy(de.mesh.position)}}else{const de=ue.keys.shift?ue.player.runSpeed:ue.player.speed;let _e=0,we=0;if(ue.keys.w&&(we-=1),ue.keys.s&&(we+=1),ue.keys.a&&(_e-=1),ue.keys.d&&(_e+=1),_e!==0||we!==0){const Oe=Math.atan2(_e,we)+ue.camera.angle;ue.player.velocity.x=Math.sin(Oe)*de,ue.player.velocity.z=Math.cos(Oe)*de}else ue.player.velocity.x*=.8,ue.player.velocity.z*=.8;ue.player.position.add(ue.player.velocity),ue.player.position.y=2,X.position.copy(ue.player.position),(_e!==0||we!==0)&&(X.rotation.y=ue.camera.angle)}const J=ue.player.inVehicle?15:ue.camera.distance,V=ue.player.inVehicle?7:ue.camera.height,ye=ue.player.position.x-Math.sin(ue.camera.angle)*J*Math.cos(ue.camera.pitch),ge=ue.player.position.z-Math.cos(ue.camera.angle)*J*Math.cos(ue.camera.pitch),Se=ue.player.position.y+V+Math.sin(ue.camera.pitch)*J;v.position.x+=(ye-v.position.x)*.1,v.position.y+=(Se-v.position.y)*.1,v.position.z+=(ge-v.position.z)*.1,v.lookAt(ue.player.position),_.render(p,v)}W();const pe=()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",pe),m.current={scene:p,camera:v,renderer:_,gameState:ue},()=>{document.removeEventListener("keydown",ut),document.removeEventListener("keyup",Ot),document.removeEventListener("mousemove",k),document.removeEventListener("mousedown",kt),document.removeEventListener("mouseup",gt),document.removeEventListener("pointerlockchange",Xe),window.removeEventListener("resize",pe),d.current&&_.domElement&&d.current.removeChild(_.domElement),_.dispose()}},[o,e,n,r,a,u,f]),Ye.jsx("div",{ref:d,className:"w-full h-full"})}/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),TE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,n,r)=>r?r.toUpperCase():n.toLowerCase()),km=o=>{const e=TE(o);return e.charAt(0).toUpperCase()+e.slice(1)},yg=(...o)=>o.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var AE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=Rn.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:u,iconNode:f,...d},m)=>Rn.createElement("svg",{ref:m,...AE,width:e,height:e,stroke:o,strokeWidth:r?Number(n)*24/Number(e):n,className:yg("lucide",a),...d},[...f.map(([p,v])=>Rn.createElement(p,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hl=(o,e)=>{const n=Rn.forwardRef(({className:r,...a},u)=>Rn.createElement(CE,{ref:u,iconNode:e,className:yg(`lucide-${wE(km(o))}`,`lucide-${o}`,r),...a}));return n.displayName=km(o),n};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],bE=Hl("car",RE);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],LE=Hl("crosshair",PE);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],NE=Hl("heart",DE);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],UE=Hl("target",IE);function FE(){const[o,e]=Rn.useState(!1),[n,r]=Rn.useState(!1),[a,u]=Rn.useState(100),[f,d]=Rn.useState(30),[m,p]=Rn.useState(0),[v,_]=Rn.useState(0),[x,S]=Rn.useState(null),[T,C]=Rn.useState(0);return Ye.jsx("div",{className:"w-full h-screen bg-black relative overflow-hidden",children:o?Ye.jsxs(Ye.Fragment,{children:[Ye.jsx(EE,{onVehicleChange:r,onHealthChange:u,onAmmoChange:d,onMoneyChange:p,onWantedChange:_,onMissionChange:S,onMissionProgress:C}),Ye.jsxs("div",{className:"absolute top-4 left-4 text-white space-y-2",children:[Ye.jsx("div",{className:"bg-black/70 px-4 py-3 rounded backdrop-blur-sm border border-red-900/50",children:Ye.jsxs("div",{className:"flex items-center gap-3",children:[Ye.jsx(NE,{className:"text-red-500",size:20,fill:"currentColor"}),Ye.jsx("div",{className:"w-32",children:Ye.jsx("div",{className:"bg-red-900/30 h-3 rounded-full overflow-hidden",children:Ye.jsx("div",{className:"bg-gradient-to-r from-red-600 to-red-400 h-full transition-all",style:{width:`${a}%`}})})}),Ye.jsx("span",{className:"text-sm font-bold",children:a})]})}),v>0&&Ye.jsx("div",{className:"bg-black/70 px-4 py-2 rounded backdrop-blur-sm border border-yellow-900/50",children:Ye.jsxs("div",{className:"flex items-center gap-2",children:[Ye.jsx("span",{className:"text-yellow-400 text-sm font-bold",children:"WANTED"}),Ye.jsx("div",{className:"flex gap-1",children:[...Array(5)].map((y,g)=>Ye.jsx("div",{className:`w-4 h-4 ${g<v?"bg-yellow-400":"bg-gray-600"}`,style:{clipPath:"polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"}},g))})]})}),Ye.jsx("div",{className:"bg-black/70 px-4 py-3 rounded backdrop-blur-sm border border-orange-900/50",children:Ye.jsxs("div",{className:"flex items-center gap-3",children:[Ye.jsx(LE,{className:"text-orange-400",size:20}),Ye.jsxs("span",{className:"text-sm font-bold",children:[f," / ∞"]})]})}),Ye.jsx("div",{className:"bg-black/70 px-4 py-2 rounded backdrop-blur-sm border border-green-900/50",children:Ye.jsxs("p",{className:"text-green-400 font-bold",children:["$",m.toLocaleString()]})})]}),n&&Ye.jsx("div",{className:"absolute bottom-4 left-4",children:Ye.jsxs("div",{className:"bg-black/70 px-6 py-3 rounded backdrop-blur-sm border border-blue-900/50 flex items-center gap-3",children:[Ye.jsx(bE,{size:24,className:"text-blue-400"}),Ye.jsxs("div",{children:[Ye.jsx("p",{className:"text-white text-sm font-bold",children:"IN VEHICLE"}),Ye.jsx("p",{className:"text-gray-400 text-xs",children:"Press E to exit"})]})]})}),x&&Ye.jsx("div",{className:"absolute top-4 right-4 max-w-sm",children:Ye.jsx("div",{className:"bg-black/70 px-6 py-4 rounded backdrop-blur-sm border border-purple-900/50",children:Ye.jsxs("div",{className:"flex items-start gap-3",children:[Ye.jsx(UE,{className:"text-purple-400 mt-1",size:20}),Ye.jsxs("div",{className:"flex-1",children:[Ye.jsx("p",{className:"text-purple-400 text-xs font-bold mb-1",children:"CURRENT MISSION"}),Ye.jsx("p",{className:"text-white text-sm font-bold mb-2",children:x}),Ye.jsx("div",{className:"bg-purple-900/30 h-2 rounded-full overflow-hidden",children:Ye.jsx("div",{className:"bg-gradient-to-r from-purple-600 to-purple-400 h-full transition-all",style:{width:`${T}%`}})})]})]})})}),Ye.jsx("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",children:Ye.jsxs("div",{className:"relative w-8 h-8",children:[Ye.jsx("div",{className:"absolute top-0 left-1/2 w-0.5 h-2 bg-white/70 -translate-x-1/2"}),Ye.jsx("div",{className:"absolute bottom-0 left-1/2 w-0.5 h-2 bg-white/70 -translate-x-1/2"}),Ye.jsx("div",{className:"absolute left-0 top-1/2 w-2 h-0.5 bg-white/70 -translate-y-1/2"}),Ye.jsx("div",{className:"absolute right-0 top-1/2 w-2 h-0.5 bg-white/70 -translate-y-1/2"})]})}),Ye.jsx("div",{className:"absolute bottom-4 right-4 bg-black/50 px-3 py-1 rounded backdrop-blur-sm",children:Ye.jsx("p",{className:"text-white/50 text-xs",children:"Toronto Underground v1.0"})})]}):Ye.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-black",children:Ye.jsxs("div",{className:"text-center space-y-8 p-8",children:[Ye.jsx("h1",{className:"text-7xl font-bold text-white mb-4 tracking-wider",children:"TORONTO UNDERGROUND"}),Ye.jsx("p",{className:"text-2xl text-gray-300 mb-8 italic",children:"The 6ix. Where Dreams and Crime Collide."}),Ye.jsx("button",{onClick:()=>e(!0),className:"px-12 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white text-xl font-bold rounded-lg hover:from-red-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-2xl",children:"START GAME"}),Ye.jsxs("div",{className:"text-gray-400 text-sm mt-8 space-y-2 max-w-md mx-auto",children:[Ye.jsx("p",{className:"text-lg font-bold text-white mb-3",children:"CONTROLS"}),Ye.jsxs("div",{className:"grid grid-cols-2 gap-2 text-left",children:[Ye.jsx("p",{children:"WASD - Move"}),Ye.jsx("p",{children:"Mouse - Look Around"}),Ye.jsx("p",{children:"SHIFT - Run"}),Ye.jsx("p",{children:"E - Enter/Exit Vehicle"}),Ye.jsx("p",{children:"SPACE - Jump/Handbrake"}),Ye.jsx("p",{children:"Left Click - Shoot"}),Ye.jsx("p",{children:"Right Click - Aim"}),Ye.jsx("p",{children:"R - Reload"}),Ye.jsx("p",{children:"1-3 - Switch Weapon"}),Ye.jsx("p",{children:"F - Accept Mission"})]})]})]})})})}a_.createRoot(document.getElementById("root")).render(Ye.jsx(FE,{}));

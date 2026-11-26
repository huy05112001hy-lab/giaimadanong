/*! © Dev Loc CD · Giải mã đàn ông · thiết kế & mã nguồn website */
(()=>{var vp=Object.defineProperty;var _p=(r,e,t)=>e in r?vp(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var ke=(r,e,t)=>_p(r,typeof e!="symbol"?e+"":e,t);(()=>{"use strict";let r=window.AudioContext||window.webkitAudioContext,e=null,t=null,n=!1,i=null;function s(){e=new r,t=e.createGain(),t.gain.value=.5,t.connect(e.destination);let L=e.sampleRate,U=e.createBuffer(1,L,e.sampleRate),q=U.getChannelData(0);for(let z=0;z<L;z++)q[z]=Math.random()*2-1;i=U}let o=(L,U,q,z=.2,Z="sine")=>{let W=e.createOscillator(),K=e.createGain();W.type=Z,W.frequency.value=L,K.gain.setValueAtTime(0,U),K.gain.linearRampToValueAtTime(z,U+.012),K.gain.exponentialRampToValueAtTime(8e-4,U+q),W.connect(K),K.connect(t),W.start(U),W.stop(U+q+.05)},a=(L,U,q,z,Z=.25,W=.8)=>{let K=e.createBufferSource(),ie=e.createBiquadFilter(),pe=e.createGain();K.buffer=i,K.loop=!0,ie.type="bandpass",ie.Q.value=W,ie.frequency.setValueAtTime(q,L),ie.frequency.exponentialRampToValueAtTime(z,L+U),pe.gain.setValueAtTime(0,L),pe.gain.linearRampToValueAtTime(Z,L+U*.3),pe.gain.exponentialRampToValueAtTime(8e-4,L+U),K.connect(ie),ie.connect(pe),pe.connect(t),K.start(L),K.stop(L+U+.05)},u={bell(L){[1318.5,1975.5,2637].forEach((U,q)=>o(U,L,1.4-q*.3,.16-q*.04))},curtain(L){a(L,.75,380,1500,.22),a(L+.1,.6,900,300,.1)},flip(L){a(L,.09,2600,1400,.2,2),o(880,L+.05,.12,.07,"triangle")},page(L){a(L,.28,1800,4200,.16,1.2)},ok(L){o(783.99,L,.22,.15,"triangle"),o(1046.5,L+.11,.22,.15,"triangle"),o(1318.5,L+.22,.5,.15,"triangle")},bad(L){o(196,L,.3,.2,"triangle"),o(174.6,L+.14,.4,.18,"triangle")},tick(L){o(1500,L,.05,.06,"square")},clap(L){for(let U=0;U<14;U++)a(L+U*.07+Math.random()*.03,.06,1400+Math.random()*1200,900,.16,1.5)},unlock(L){o(523.25,L,.08,.14,"square"),a(L+.05,.12,3e3,800,.2,3),u.ok(L+.2)}},l={C3:130.81,F2:87.31,G2:98,A2:110,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,C6:1046.5},d=[["C3",["E4","G4"],["E5","G5","C6"]],["A2",["E4","A4"],["A5",null,"E5"]],["F2",["F4","A4"],["F5","A5","G5"]],["G2",["D4","G4"],["D5",null,null]],["C3",["E4","G4"],["G5","E5","C5"]],["A2",["E4","A4"],["E5",null,"A5"]],["D3",["F4","A4"],["F5","E5","D5"]],["G2",["D4","G4"],["G5",null,null]],["F2",["F4","A4"],["A5","C6","A5"]],["E3",["E4","G4"],["G5",null,"E5"]],["D3",["F4","A4"],["F5","D5","F5"]],["G2",["D4","G4"],["E5","D5",null]],["C3",["E4","G4"],["C5","E5","G5"]],["F2",["F4","A4"],["A5",null,"F5"]],["G2",["D4","F4"],["D5","B4","D5"]],["C3",["E4","G4"],["C5",null,null]]],h=.52,p=null,f=null,m=0,y=0,g=0,_=!1,v=(L,U,q,z=1.5)=>{let Z=e.createGain();Z.gain.setValueAtTime(0,U),Z.gain.linearRampToValueAtTime(q,U+.008),Z.gain.exponentialRampToValueAtTime(6e-4,U+z),Z.connect(p),[[1,1],[2.01,.32],[4.02,.1]].forEach(W=>{let K=e.createOscillator(),ie=e.createGain();K.frequency.value=L*W[0],ie.gain.value=W[1],K.connect(ie),ie.connect(Z),K.start(U),K.stop(U+z+.05)})},x=(L,U,q,z)=>{let Z=e.createOscillator(),W=e.createGain();Z.type="triangle",Z.frequency.value=L,W.gain.setValueAtTime(0,U),W.gain.linearRampToValueAtTime(q,U+.02),W.gain.exponentialRampToValueAtTime(6e-4,U+z),Z.connect(W),W.connect(p),Z.start(U),Z.stop(U+z+.05)};function E(){if(!(!_||!e))for(;y<e.currentTime+.6;){let L=d[g%d.length],U=y,q=Math.floor(g/d.length)%2;x(l[L[0]],U,.2,h*2.6),L[1].forEach(z=>{x(l[z],U+h,.055,h*.9),x(l[z],U+h*2,.05,h*.9)}),L[2].forEach((z,Z)=>{z?v(l[z],U+h*Z+(Z?.012:0),.13):q&&Z===1&&L[2][0]&&v(l[L[2][0]]/2,U+h*1.5,.05,1)}),y+=h*3,g++}}function F(L){e&&(L&&!_?(_=!0,p||(p=e.createGain(),f=e.createBiquadFilter(),f.type="lowpass",f.frequency.value=5200,p.connect(f),f.connect(t)),p.gain.cancelScheduledValues(e.currentTime),p.gain.setValueAtTime(0,e.currentTime),p.gain.linearRampToValueAtTime(.32,e.currentTime+1.6),y=e.currentTime+1.3,g=0,clearInterval(m),m=setInterval(E,200)):!L&&_&&(_=!1,clearInterval(m),p.gain.cancelScheduledValues(e.currentTime),p.gain.setTargetAtTime(0,e.currentTime,.25)))}function C(L){f&&e&&f.frequency.setTargetAtTime(L?5200:950,e.currentTime,.5)}document.addEventListener("visibilitychange",()=>{!e||!n||(document.hidden?F(!1):F(!0))});let B=L=>{!n||!e||!u[L]||(e.state==="suspended"&&e.resume(),u[L](e.currentTime+.01))};function V(L){if(n=L===void 0?!n:!!L,n){if(!r)return n=!1,!1;e||s(),e.resume(),B("bell")}e&&F(n);try{localStorage.setItem("gmdo-snd",n?"1":"0")}catch{}return document.documentElement.classList.toggle("snd-on",n),n}window.SND={toggle:V,play:B,room:C,get on(){return n}}})();(function(){var r="1.3.27";function e(m,y,g){return Math.max(m,Math.min(y,g))}function t(m,y,g){return(1-g)*m+g*y}function n(m,y,g,_){return t(m,y,1-Math.exp(-g*_))}function i(m,y){return(m%y+y)%y}var s=class{constructor(){ke(this,"isRunning",!1);ke(this,"value",0);ke(this,"from",0);ke(this,"to",0);ke(this,"currentTime",0);ke(this,"lerp");ke(this,"duration");ke(this,"easing");ke(this,"onUpdate")}advance(m){if(!this.isRunning)return;let y=!1;if(this.duration&&this.easing){this.currentTime+=m;let g=e(0,this.currentTime/this.duration,1);y=g>=1;let _=y?1:this.easing(g);this.value=this.from+(this.to-this.from)*_}else this.lerp?(this.value=n(this.value,this.to,this.lerp*60,m),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,y=!0)):(this.value=this.to,y=!0);y&&this.stop(),this.onUpdate?.(this.value,y)}stop(){this.isRunning=!1}fromTo(m,y,{lerp:g,duration:_,easing:v,onStart:x,onUpdate:E}){this.from=this.value=m,this.to=y,this.lerp=g,this.duration=_,this.easing=v,this.currentTime=0,this.isRunning=!0,x?.(),this.onUpdate=E}};function o(m,y){let g;return function(..._){clearTimeout(g),g=setTimeout(()=>{g=void 0,m.apply(this,_)},y)}}var a=class{constructor(m,y,{autoResize:g=!0,debounce:_=250}={}){ke(this,"width",0);ke(this,"height",0);ke(this,"scrollHeight",0);ke(this,"scrollWidth",0);ke(this,"debouncedResize");ke(this,"wrapperResizeObserver");ke(this,"contentResizeObserver");ke(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ke(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ke(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=m,this.content=y,g&&(this.debouncedResize=o(this.resize,_),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},u=class{constructor(){ke(this,"events",{})}emit(m,...y){let g=this.events[m]||[];for(let _=0,v=g.length;_<v;_++)g[_]?.(...y)}on(m,y){return this.events[m]?this.events[m].push(y):this.events[m]=[y],()=>{this.events[m]=this.events[m]?.filter(g=>y!==g)}}off(m,y){this.events[m]=this.events[m]?.filter(g=>y!==g)}destroy(){this.events={}}};let l={passive:!1};function d(m,y){return m===1?16.666666666666668:m===2?y:1}var h=class{constructor(m,y={wheelMultiplier:1,touchMultiplier:1}){ke(this,"touchStart",{x:0,y:0});ke(this,"lastDelta",{x:0,y:0});ke(this,"window",{width:0,height:0});ke(this,"emitter",new u);ke(this,"onTouchStart",m=>{let{clientX:y,clientY:g}=m.targetTouches?m.targetTouches[0]:m;this.touchStart.x=y,this.touchStart.y=g,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:m})});ke(this,"onTouchMove",m=>{let{clientX:y,clientY:g}=m.targetTouches?m.targetTouches[0]:m,_=-(y-this.touchStart.x)*this.options.touchMultiplier,v=-(g-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=y,this.touchStart.y=g,this.lastDelta={x:_,y:v},this.emitter.emit("scroll",{deltaX:_,deltaY:v,event:m})});ke(this,"onTouchEnd",m=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:m})});ke(this,"onWheel",m=>{let{deltaX:y,deltaY:g,deltaMode:_}=m,v=d(_,this.window.width),x=d(_,this.window.height);y*=v,g*=x,y*=this.options.wheelMultiplier,g*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:y,deltaY:g,event:m})});ke(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=m,this.options=y,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,l),this.element.addEventListener("touchstart",this.onTouchStart,l),this.element.addEventListener("touchmove",this.onTouchMove,l),this.element.addEventListener("touchend",this.onTouchEnd,l)}on(m,y){return this.emitter.on(m,y)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,l),this.element.removeEventListener("touchstart",this.onTouchStart,l),this.element.removeEventListener("touchmove",this.onTouchMove,l),this.element.removeEventListener("touchend",this.onTouchEnd,l)}};let p=m=>Math.min(1,1.001-2**(-10*m));var f=class{constructor({wrapper:m=window,content:y=document.documentElement,eventsTarget:g=m,smoothWheel:_=!0,syncTouch:v=!1,syncTouchLerp:x=.075,touchInertiaExponent:E=1.7,duration:F,easing:C,lerp:B=.1,infinite:V=!1,orientation:L="vertical",gestureOrientation:U=L==="horizontal"?"both":"vertical",touchMultiplier:q=1,wheelMultiplier:z=1,autoResize:Z=!0,prevent:W,virtualScroll:K,overscroll:ie=!0,autoRaf:pe=!1,anchors:he=!1,autoToggle:Ce=!1,allowNestedScroll:Pe=!1,__experimental__naiveDimensions:de=!1,naiveDimensions:fe=de,stopInertiaOnNavigate:Ae=!1,respectReducedMotion:Me=!0}={}){ke(this,"_isScrolling",!1);ke(this,"_isStopped",!1);ke(this,"_isLocked",!1);ke(this,"_preventNextNativeScrollEvent",!1);ke(this,"_resetVelocityTimeout",null);ke(this,"_rafId",null);ke(this,"_isDraggingSelection",!1);ke(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ke(this,"isTouching");ke(this,"isIos");ke(this,"time",0);ke(this,"userData",{});ke(this,"lastVelocity",0);ke(this,"velocity",0);ke(this,"direction",0);ke(this,"options");ke(this,"targetScroll");ke(this,"animatedScroll");ke(this,"animate",new s);ke(this,"emitter",new u);ke(this,"dimensions");ke(this,"virtualScroll");ke(this,"onScrollEnd",m=>{m instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&m.stopPropagation()});ke(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ke(this,"onTransitionEnd",m=>{m.propertyName?.includes("overflow")&&m.target===this.rootElement&&this.checkOverflow()});ke(this,"onClick",m=>{let y=m.composedPath().filter(_=>_ instanceof HTMLAnchorElement&&_.href).map(_=>new URL(_.href)),g=new URL(window.location.href);if(this.options.anchors){let _=y.find(v=>g.host===v.host&&g.pathname===v.pathname&&v.hash);if(_){let v=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,x=decodeURIComponent(_.hash);this.scrollTo(x,v);return}}if(this.options.stopInertiaOnNavigate&&y.some(_=>g.host===_.host&&g.pathname!==_.pathname)){this.reset();return}});ke(this,"onPointerDown",m=>{m.button===1&&this.reset()});ke(this,"onVirtualScroll",m=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(m)===!1)return;let{deltaX:y,deltaY:g,event:_}=m;if(this.emitter.emit("virtual-scroll",{deltaX:y,deltaY:g,event:_}),_.ctrlKey||_.lenisStopPropagation)return;let v=_.type.includes("touch"),x=_.type.includes("wheel");if(v&&this.isIos&&(_.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(_)),this._isDraggingSelection)){_.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=_.type==="touchstart"||_.type==="touchmove";let E=y===0&&g===0;if(this.options.syncTouch&&v&&_.type==="touchstart"&&E&&!this.isStopped&&!this.isLocked){this.reset();return}let F=this.options.gestureOrientation==="vertical"&&g===0||this.options.gestureOrientation==="horizontal"&&y===0;if(E||F)return;let C=_.composedPath();C=C.slice(0,C.indexOf(this.rootElement));let B=this.options.prevent,V=Math.abs(y)>=Math.abs(g)?"horizontal":"vertical";if(C.find(z=>z instanceof HTMLElement&&(typeof B=="function"&&B?.(z)||z.hasAttribute?.("data-lenis-prevent")||V==="vertical"&&z.hasAttribute?.("data-lenis-prevent-vertical")||V==="horizontal"&&z.hasAttribute?.("data-lenis-prevent-horizontal")||v&&z.hasAttribute?.("data-lenis-prevent-touch")||x&&z.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(z,{deltaX:y,deltaY:g}))))return;if(this.isStopped||this.isLocked){_.cancelable&&_.preventDefault();return}if(!(this.options.syncTouch&&v||this.options.smoothWheel&&x)){this.isScrolling="native",this.animate.stop(),_.lenisStopPropagation=!0;return}let L=g;this.options.gestureOrientation==="both"?L=Math.abs(g)>Math.abs(y)?g:y:this.options.gestureOrientation==="horizontal"&&(L=y),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&g>0||this.animatedScroll===this.limit&&g<0))&&(_.lenisStopPropagation=!0),_.cancelable&&_.preventDefault();let U=v&&this.options.syncTouch,q=v&&_.type==="touchend";q&&(L=Math.sign(L)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+L,{programmatic:!1,...U?{lerp:q?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ke(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let m=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-m,this.direction=Math.sign(this.animatedScroll-m),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});ke(this,"raf",m=>{let y=m-(this.time||m);this.time=m,this.animate.advance(y*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=r,window.lenis||(window.lenis={}),window.lenis.version=r,L==="horizontal"&&(window.lenis.horizontal=!0),v===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!m||m===document.documentElement)&&(m=window),typeof F=="number"&&typeof C!="function"?C=p:typeof C=="function"&&typeof F!="number"&&(F=1),this.options={wrapper:m,content:y,eventsTarget:g,smoothWheel:_,syncTouch:v,syncTouchLerp:x,touchInertiaExponent:E,duration:F,easing:C,lerp:B,infinite:V,gestureOrientation:U,orientation:L,touchMultiplier:q,wheelMultiplier:z,autoResize:Z,prevent:W,virtualScroll:K,overscroll:ie,autoRaf:pe,anchors:he,autoToggle:Ce,allowNestedScroll:Pe,naiveDimensions:fe,stopInertiaOnNavigate:Ae,respectReducedMotion:Me},this.dimensions=new a(m,y,{autoResize:Z}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new h(g,{touchMultiplier:q,wheelMultiplier:z}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(m,y){return this.emitter.on(m,y)}off(m,y){return this.emitter.off(m,y)}get overflow(){let m=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[m]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(m){this.isHorizontal?this.options.wrapper.scrollTo({left:m,behavior:"instant"}):this.options.wrapper.scrollTo({top:m,behavior:"instant"})}isTouchOnSelectionHandle(m){let y=window.getSelection();if(!y||y.isCollapsed||y.rangeCount===0)return!1;let g=m.targetTouches[0]??m.changedTouches[0];if(!g)return!1;let _=y.getRangeAt(0).getClientRects();if(_.length===0)return!1;let v=_[0],x=_[_.length-1],E=Math.hypot(g.clientX-v.left,g.clientY-v.top)<=40,F=Math.hypot(g.clientX-x.right,g.clientY-x.bottom)<=40;return E||F}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(m,{offset:y=0,immediate:g=!1,lock:_=!1,programmatic:v=!0,lerp:x=v?this.options.lerp:void 0,duration:E=v?this.options.duration:void 0,easing:F=v?this.options.easing:void 0,onStart:C,onComplete:B,force:V=!1,userData:L}={}){if(this.prefersReducedMotion&&(v?g=!0:(x=1,E=void 0,F=void 0)),(this.isStopped||this.isLocked)&&!V)return;let U=m,q=y;if(typeof U=="string"&&["top","left","start","#"].includes(U))U=0;else if(typeof U=="string"&&["bottom","right","end"].includes(U))U=this.limit;else{let z=null;if(typeof U=="string"?(z=U.startsWith("#")?document.getElementById(U.slice(1)):document.querySelector(U),z||(U==="#top"?U=0:console.warn("Lenis: Target not found",U))):U instanceof Element&&(z=U),z){if(this.options.wrapper!==window){let he=this.rootElement.getBoundingClientRect();q-=this.isHorizontal?he.left:he.top}let Z=z.getBoundingClientRect(),W=getComputedStyle(z),K=this.isHorizontal?Number.parseFloat(W.scrollMarginLeft):Number.parseFloat(W.scrollMarginTop),ie=getComputedStyle(this.rootElement),pe=this.isHorizontal?Number.parseFloat(ie.scrollPaddingLeft):Number.parseFloat(ie.scrollPaddingTop);U=(this.isHorizontal?Z.left:Z.top)+this.animatedScroll-(Number.isNaN(K)?0:K)-(Number.isNaN(pe)?0:pe)}}if(typeof U=="number"){if(U+=q,this.options.infinite){if(v){this.targetScroll=this.animatedScroll=this.scroll;let z=U-this.animatedScroll;z>this.limit/2?U-=this.limit:z<-this.limit/2&&(U+=this.limit)}}else U=e(0,U,this.limit);if(U===this.targetScroll){C?.(this),B?.(this);return}if(this.userData=L??{},g){this.animatedScroll=this.targetScroll=U,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),B?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}v||(this.targetScroll=U),typeof E=="number"&&typeof F!="function"?F=p:typeof F=="function"&&typeof E!="number"&&(E=1),this.animate.fromTo(this.animatedScroll,U,{duration:E,easing:F,lerp:x,onStart:()=>{_&&(this.isLocked=!0),this.isScrolling="smooth",C?.(this)},onUpdate:(z,Z)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=z-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=z,this.setScroll(this.scroll),v&&(this.targetScroll=z),Z||this.emit(),Z&&(this.reset(),this.emit(),B?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(m,{deltaX:y,deltaY:g}){let _=Date.now();m._lenis||(m._lenis={});let v=m._lenis,x,E,F,C,B,V,L,U,q,z;if(_-(v.time??0)>2e3){v.time=Date.now();let Pe=window.getComputedStyle(m);if(v.computedStyle=Pe,x=["auto","overlay","scroll"].includes(Pe.overflowX),E=["auto","overlay","scroll"].includes(Pe.overflowY),B=["auto"].includes(Pe.overscrollBehaviorX),V=["auto"].includes(Pe.overscrollBehaviorY),v.hasOverflowX=x,v.hasOverflowY=E,!(x||E))return!1;L=m.scrollWidth,U=m.scrollHeight,q=m.clientWidth,z=m.clientHeight,F=L>q,C=U>z,v.isScrollableX=F,v.isScrollableY=C,v.scrollWidth=L,v.scrollHeight=U,v.clientWidth=q,v.clientHeight=z,v.hasOverscrollBehaviorX=B,v.hasOverscrollBehaviorY=V}else F=v.isScrollableX,C=v.isScrollableY,x=v.hasOverflowX,E=v.hasOverflowY,L=v.scrollWidth,U=v.scrollHeight,q=v.clientWidth,z=v.clientHeight,B=v.hasOverscrollBehaviorX,V=v.hasOverscrollBehaviorY;if(!(x&&F||E&&C))return!1;let Z=Math.abs(y)>=Math.abs(g)?"horizontal":"vertical",W,K,ie,pe,he,Ce;if(Z==="horizontal")W=Math.round(m.scrollLeft),K=L-q,ie=y,pe=x,he=F,Ce=B;else if(Z==="vertical")W=Math.round(m.scrollTop),K=U-z,ie=g,pe=E,he=C,Ce=V;else return!1;return!Ce&&(W>=K||W<=0)?!0:(ie>0?W<K:W>0)&&pe&&he}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let m=this.options.wrapper;return this.isHorizontal?m.scrollX??m.scrollLeft:m.scrollY??m.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(m){this._isScrolling!==m&&(this._isScrolling=m,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(m){this._isStopped!==m&&(this._isStopped=m,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(m){this._isLocked!==m&&(this._isLocked=m,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let m="lenis";return this.options.autoToggle&&(m+=" lenis-autoToggle"),this.isStopped&&(m+=" lenis-stopped"),this.isLocked&&(m+=" lenis-locked"),this.isScrolling&&(m+=" lenis-scrolling"),this.isScrolling==="smooth"&&(m+=" lenis-smooth"),m}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(m=>{this.rootElement.classList.add(m)})}cleanUpClassName(){for(let m of Array.from(this.rootElement.classList))(m==="lenis"||m.startsWith("lenis-"))&&this.rootElement.classList.remove(m)}};globalThis.Lenis=f,globalThis.Lenis.prototype=f.prototype})();(()=>{"use strict";let r=(Q,te=document)=>te.querySelector(Q),e=(Q,te=document)=>[...te.querySelectorAll(Q)],t=document.documentElement,n=(Q,te=0,ce=1)=>Q<te?te:Q>ce?ce:Q,i=matchMedia("(prefers-reduced-motion: reduce)"),s=matchMedia("(hover: hover) and (pointer: fine)"),o="https://zalo.me/0972405610",a=Q=>new Promise(te=>setTimeout(te,i.matches?0:Q)),u=null;if(window.Lenis&&s.matches&&!i.matches){u=new window.Lenis({lerp:.1,smoothWheel:!0,wheelMultiplier:.95});let Q=te=>{u.raf(te),requestAnimationFrame(Q)};requestAnimationFrame(Q)}u&&document.documentElement.classList.contains("is-loading")&&(u.stop(),addEventListener("loader-done",()=>u.start(),{once:!0}));function l(Q,te){u?u.scrollTo(Q,{duration:te?2.4:1.5}):window.scrollTo({top:Q,behavior:i.matches?"auto":"smooth"})}let d=Q=>Q.getBoundingClientRect().top+window.scrollY;function h(Q,te=-84){Q&&l(Math.max(0,d(Q)+te))}let p=r("#toast"),f=0;function m(Q){p&&(p.textContent=Q,p.classList.add("is-on"),clearTimeout(f),f=setTimeout(()=>p.classList.remove("is-on"),4800))}async function y(Q){try{return await navigator.clipboard.writeText(Q),!0}catch{let ce=document.createElement("textarea");ce.value=Q,ce.setAttribute("readonly",""),ce.style.cssText="position:fixed;left:-9999px;opacity:0",document.body.append(ce),ce.select();let I=!1;try{I=document.execCommand("copy")}catch{I=!1}return ce.remove(),I}}function g(Q){y(Q).then(te=>m(te?"Đã chép sẵn tin nhắn. Zalo mở ra, bạn dán vào khung chat rồi gửi là xong.":"Đang mở Zalo của Huy…"))}let _=r("#menu"),v=r(".menu-btn"),x=null;function E(){x=document.activeElement,_.hidden=!1,v.setAttribute("aria-expanded","true"),u?u.stop():document.body.style.overflow="hidden",requestAnimationFrame(()=>{let Q=r(".menu__nav a",_);Q&&Q.focus({preventScroll:!0})})}function F(Q=!0){!_||_.hidden||(_.hidden=!0,v.setAttribute("aria-expanded","false"),u?u.start():document.body.style.overflow="",Q&&x&&x.focus&&x.focus({preventScroll:!0}))}_&&v&&(v.addEventListener("click",()=>_.hidden?E():F()),r(".menu__close",_).addEventListener("click",()=>F()),_.addEventListener("click",Q=>{Q.target===_&&F()}),addEventListener("keydown",Q=>{if(!_.hidden){if(Q.key==="Escape"){Q.preventDefault(),F();return}if(Q.key==="Tab"){let te=e("a, button",_).filter(Re=>Re.offsetParent!==null),ce=te[0],I=te[te.length-1];Q.shiftKey&&document.activeElement===ce?(Q.preventDefault(),I.focus()):!Q.shiftKey&&document.activeElement===I&&(Q.preventDefault(),ce.focus())}}}));let C=matchMedia("(max-width: 900px)"),B=()=>C.matches?innerHeight*.2:0;document.addEventListener("click",Q=>{if(Q.button!==0||Q.metaKey||Q.ctrlKey||Q.shiftKey||Q.altKey)return;let te=Q.target.closest("[data-zalo]");te&&g(te.dataset.zalo);let ce=Q.target.closest('a[href^="#"]');if(!ce)return;let I=ce.getAttribute("href").slice(1);if(!I)return;let Re=document.getElementById(I);if(Re)if(Q.preventDefault(),F(!1),I==="main")l(0);else if(Re.classList.contains("step")){let Ie=r(".bill",Re);l(Math.max(0,d(Ie)+Ie.offsetHeight/2-innerHeight/2-B()),!0)}else if(I==="bay-man"){let Ie=r(".story__head .bill");l(Math.max(0,d(Ie)+Ie.offsetHeight/2-innerHeight/2-B()),!0)}else if(Re.matches(".book")&&window.pickBook)window.pickBook(Re),h(r("#ke-sach"),-96);else{if(Re.matches(".book")){let Ie=r("details",Re);Ie&&(Ie.open=!0)}h(Re,Re.hasAttribute("data-stage")?0:-84)}});let V=r("#top"),L=e("[data-stage]"),U=e(".step"),q=e("#chapRail li"),z=r(".story__head .bill"),Z=r(".final"),W=r(".story"),K=[[0,0]],ie=-1,pe=!0,he=-1,Ce=!1,Pe=!0,de=r("#ha-man"),fe=r("#nowPlaying"),Ae=["I","II","III","IV","V","VI","VII"];function Me(){let Q=innerHeight,te=B();if(K=[[Q*.5,0]],z&&K.push([d(z)+z.offsetHeight/2-te,.55]),U.forEach((ce,I)=>{let Re=r(".bill",ce);K.push([d(Re)+Re.offsetHeight/2-te,I+1])}),Z){let ce=d(Z);K.push([ce-Q*.6,7.38],[ce+Q*.42,8])}}function ge(Q){if(Q<=K[0][0])return K[0][1];for(let te=1;te<K.length;te++)if(Q<=K[te][0]){let ce=K[te-1],I=K[te];return ce[1]+(I[1]-ce[1])*((Q-ce[0])/Math.max(1,I[0]-ce[0]))}return K[K.length-1][1]}function P(){let Q=innerHeight,te=window.WORLD,ce=ge(window.scrollY+Q/2),I=V?V.offsetHeight:0,Re=!1,Ie=!1;L.forEach(Oe=>{let Ke=Oe.getBoundingClientRect();Ke.top<=I&&Ke.bottom>=I&&(Re=!0),Ke.bottom>0&&Ke.top<Q&&(Ie=!0)}),V&&V.classList.toggle("is-solid",!Re),Ie!==pe&&(pe=Ie,te&&te.pause(!Ie||Ce));let Ee=W?W.getBoundingClientRect():null;t.classList.toggle("in-story",ce>.78&&!!Ee&&Ee.bottom>Q*.55),t.classList.toggle("is-scrolled",ce>.12);let Se=ce>=.78&&ce<7.3&&Ee&&Ee.bottom>Q*.3?Math.round(ce)-1:-1;if(Se!==ie&&(ie=Se,U.forEach((Oe,Ke)=>Oe.classList.toggle("is-on",Ke===Se)),q.forEach((Oe,Ke)=>Oe.classList.toggle("is-on",Ke===Se))),Z&&Z.classList.toggle("is-on",ce>7.7),fe){let Oe=Ie?ce>7.5?"Chào khán giả":Se>=0?"Đang diễn · Màn "+Ae[Se]:ce<.5?"Sắp mở màn":"Giữa hai màn":"Sau cánh gà";fe.textContent!==Oe&&(fe.textContent=Oe)}if(de){let Oe=de.getBoundingClientRect(),Ke=Math.min(1,Math.max(0,-Oe.top/Math.max(1,Oe.height-Q)));if(Math.abs(Ke-he)>.002){let kt=Math.min(1,Ke/.62),Be=kt*kt*(3-2*kt);de.style.setProperty("--c",Be.toFixed(4)),de.style.setProperty("--v",Math.min(1,Ke/.3).toFixed(4)),de.classList.toggle("is-shut",Ke>.7),t.classList.toggle("fall-on",Ke>.3),Ke>.2!=he>.2&&he>=0&&window.SND&&window.SND.play("curtain"),he=Ke}let Gt=Ke>.66&&Oe.bottom>0;Gt!==Ce&&(Ce=Gt,te&&Ie&&te.pause(Gt));let $t=Ie&&(Ke<.5||Oe.bottom<0);$t!==Pe&&(Pe=$t,window.SND&&window.SND.room&&window.SND.room($t))}te&&Ie&&!Ce&&te.progress(ce)}let R=!1;function X(){R||(R=!0,requestAnimationFrame(()=>{R=!1,P()}))}addEventListener("scroll",X,{passive:!0});let G=0;addEventListener("resize",()=>{cancelAnimationFrame(G),G=requestAnimationFrame(()=>{Me(),P()})}),addEventListener("world-ready",()=>{Me(),P(),window.WORLD&&window.WORLD.pause(!pe)}),addEventListener("loader-done",()=>{Me(),P()});let D=[{ask:"Giải mã thử một câu.",hint:"Anh ấy nhắn: “Anh bận.” Bạn trả lời sao?",opts:[{t:"Bận gì mà bận hoài vậy? Hay anh chán em rồi?",k:"r",why:"Bạn đọc “bận” thành “hết thương”. Anh ấy thấy bị tra hỏi nên lùi lại."},{t:"Anh cứ lo việc đi. Xong thì kể em nghe hôm nay có gì nha.",k:"g",re:"Xong rồi nè. Nay mệt mà nhắn với em thấy đỡ hẳn."},{t:"Ừ.",k:"a",why:"Bạn im để anh ấy tự hiểu. Anh ấy không hiểu, chỉ thấy bạn lạnh đi."}]},{ask:"Hôm sau anh ấy ít nói hẳn.",hint:"Hỏi thì anh bảo: “Không sao đâu.”",opts:[{t:"Ok, không sao thì thôi.",k:"a",why:"Bạn tin câu chữ mà bỏ qua tín hiệu. Anh ấy thấy mình không được hiểu."},{t:"Không sao là sao? Anh nói rõ đi, nói ngay đi!",k:"r",why:"Ép anh ấy nói lúc chưa sẵn sàng thì anh ấy càng đóng cửa lại."},{t:"Em thấy anh hơi khác mọi ngày. Khi nào muốn nói thì em nghe nha.",k:"g",re:"Thật ra anh đang áp lực chuyện công việc. Cảm ơn em đã không hỏi dồn."}]},{ask:"Tối đó anh ấy nhắn:",hint:"“Cuối tuần này anh rảnh.” Câu này nghĩa là gì?",opts:[{t:"Trùng hợp ghê, em cũng rảnh. Anh có gợi ý gì không?",k:"g",re:"Vậy thứ bảy cà phê với anh nha?"},{t:"Vậy đi chơi với em đi, em đặt chỗ hết rồi!",k:"r",why:"Bạn làm luôn phần của anh ấy thì anh ấy hết đường chủ động."},{t:"Dạ, vậy anh nghỉ ngơi cho khỏe ạ.",k:"a",why:"Anh ấy vừa mở lời, bạn lại đọc thành một câu thông báo."}]}],k=r("#cue");if(k){let Gt=function(){let Be=D[Re];Oe(Be.ask,Be.hint),te.textContent="",Be.opts.forEach(yt=>{let dt=document.createElement("button");dt.type="button",dt.className="opt",dt.textContent=yt.t,yt.flat&&(dt.disabled=!0,dt.classList.add("is-flat"),dt.dataset.k=yt.k),dt.addEventListener("click",()=>kt(yt,dt)),te.append(dt)})},$t=function(){Oe("Anh ấy tự rủ bạn đi cà phê.","Bạn chỉ đọc đúng ba câu. Người bước tới là anh ấy."),te.textContent="";let Be=document.createElement("a");Be.className="opt opt--go",Be.href="#bay-man",Be.textContent="Xem vở diễn bảy màn";let yt=document.createElement("button");yt.type="button",yt.className="opt opt--go",yt.textContent="Diễn lại từ đầu",yt.addEventListener("click",()=>{Re=0,D.forEach(dt=>dt.opts.forEach(Qt=>{Qt.flat=!1})),Ee(""),Se("",""),I("step",0),I("pose","b",null),I("pose","g",null),Gt()}),te.append(Be,yt)},Q=r("#cueAsk"),te=r("#cueOpts"),ce=r("#cueSay"),I=(Be,...yt)=>{window.WORLD&&window.WORLD[Be](...yt)},Re=0,Ie=!1,Ee=Be=>{k.dataset.lamp=Be||"",I("cue",Be==="g"?"green":Be==="a"?"amber":Be==="r"?"red":"idle")},Se=(Be,yt)=>{if(ce.textContent="",Be){let dt=document.createElement("b");dt.textContent=Be+" ",ce.append(dt)}ce.append(yt)},Oe=(Be,yt)=>{Q.textContent="";let dt=document.createElement("b");dt.textContent=Be,Q.append(dt," "+yt)},Ke=()=>new Promise(Be=>{let yt=!1,dt=()=>{yt||(yt=!0,removeEventListener("stage:arrive",dt),Be())};addEventListener("stage:arrive",dt),setTimeout(dt,i.matches?60:2500)});async function kt(Be,yt){if(Ie)return;Ie=!0,t.classList.add("is-engaged"),e(".opt",te).forEach(Qt=>{Qt.disabled=!0}),yt.classList.add("is-sent");let dt=!window.WORLD||!window.WORLD.debug.S.engaged;if(I("engage"),Ee(""),Se("Bạn:","“"+Be.t+"”"),dt&&await a(1500),I("pose","g","send"),I("fly","g"),await a(480),I("pose","g","wait"),await Ke(),I("pose","b","got"),await a(900),I("pose","b","read"),await a(900),Be.k!=="g"){oe("bad"),Ee(Be.k),I("pose","b",Be.k==="r"?"back":"cold"),I("pose","g","oops"),Se(Be.k==="r"?"Đèn đỏ, đọc lệch.":"Đèn vàng, đọc thiếu.",Be.why),Be.flat=!0,await a(2800),I("pose","b",null),I("pose","g",null),Ie=!1,Gt();return}if(oe("ok"),Ee("g"),I("pose","b","type"),I("pose","g","happy"),Se("Đèn xanh, đọc đúng.","Bạn hiểu điều anh ấy chưa nói ra, nên anh ấy muốn nói tiếp."),await a(1500),I("fly","b"),await Ke(),Se("Anh ấy:","“"+Be.re+"”"),I("step",Re+1),I("pose","b","near"),Re===D.length-1){I("pose","b","ask"),I("pose","g","yes"),I("cheer"),await a(1100),Ie=!1,$t();return}await a(1900),Re++,I("pose","g",null),Ie=!1,Gt()}Gt()}addEventListener("stage:tap",Q=>{Q.detail&&Q.detail.open&&t.classList.add("is-engaged")});let w={1:{no:"Cuốn 1",title:"Cẩm nang chinh phục đàn ông",txt:"Bắt đầu từ Phần I và Phần IV: điều gì thật sự thu hút đàn ông, và dấu hiệu một người đàn ông thực sự có tình cảm với bạn.",href:"#cuon-1",zalo:"Chào anh Huy, em muốn đặt cuốn Cẩm nang chinh phục đàn ông ạ."},2:{no:"Cuốn 3",title:"Bộ công cụ chinh phục đàn ông",txt:"Có sẵn 30 cách mở đầu cuộc trò chuyện với người đàn ông bạn thích và 50 câu nói giúp bạn bật đèn xanh tinh tế.",href:"#cuon-3",zalo:"Chào anh Huy, em muốn đặt cuốn Bộ công cụ chinh phục đàn ông ạ."},3:{no:"Cuốn 2",title:"Giải mã đàn ông",txt:"Phần II giải mã những hành động khó hiểu: khi đàn ông bỗng nhiên ít nhắn tin hơn, khi anh ấy thay đổi.",href:"#cuon-2",zalo:"Chào anh Huy, em muốn đặt cuốn Giải mã đàn ông ạ."},4:{no:"Cuốn 2",title:"Giải mã đàn ông",txt:"Từ thế giới bên trong của đàn ông đến nghệ thuật giữ một người đàn ông muốn ở lại, kèm 30 nguyên tắc để hiểu và yêu tốt hơn.",href:"#cuon-2",zalo:"Chào anh Huy, em muốn đặt cuốn Giải mã đàn ông ạ."},5:{no:"Dịch vụ 1",title:"Coaching nhắn tin 1-1",txt:"Huy kèm bạn thực chiến: cách mở đầu, duy trì và kéo dài cuộc trò chuyện, từ giai đoạn làm quen đến tỏ tình.",href:"#dong-hanh",zalo:"Chào anh Huy, em muốn đăng ký khóa coaching nhắn tin ạ."},6:{no:"Dịch vụ 2",title:"Tư vấn chuyện tình cảm",txt:"Lắng nghe tình huống của bạn, phân tích tâm lý đối phương và định hướng mối quan hệ. Thông tin được bảo mật.",href:"#dong-hanh",zalo:"Chào anh Huy, em muốn đặt lịch tư vấn chuyện tình cảm ạ."}},O=r("#pickChips"),Y=r("#pickOut");O&&Y&&O.addEventListener("click",Q=>{let te=Q.target.closest("[data-pick]");if(!te)return;let ce=w[te.dataset.pick];e(".chip",O).forEach(Ee=>Ee.setAttribute("aria-pressed",String(Ee===te))),Y.classList.remove("is-in"),Y.offsetWidth,Y.classList.add("is-in","is-set"),r("#seatNo").textContent="0"+te.dataset.pick,oe("page"),r(".ticket__no",Y).textContent="Vé mời · "+ce.no,r(".ticket__title",Y).textContent=ce.title,r(".ticket__txt",Y).textContent=ce.txt;let I=r(".ticket__act",Y);I.textContent="";let Re=document.createElement("a");Re.className="btn btn--line",Re.href=ce.href,Re.innerHTML="<span>Xem chi tiết</span>";let Ie=document.createElement("a");Ie.className="btn btn--rose",Ie.href=o,Ie.target="_blank",Ie.rel="noopener",Ie.dataset.zalo=ce.zalo,Ie.innerHTML="<span>Nhắn Zalo</span>",I.append(Ie,Re)});let ue=r("#zoom"),j=r("#zoomImg");ue&&ue.showModal&&(document.addEventListener("click",Q=>{let te=Q.target.closest("[data-zoom]");if(te){j.src=te.dataset.zoom,j.alt=r("img",te).alt,ue.showModal(),u&&u.stop();return}(Q.target===ue||Q.target.closest(".zoom__close"))&&ue.close()}),ue.addEventListener("close",()=>{u&&u.start()}));let le=e(".dcards li, .peek, .book__body, .svc, .cards li, .quote, .snaps li, .deal, .tag, .format, .cell, .mk, .lockgame__demo, h2");if("IntersectionObserver"in window&&!i.matches){let Q=new IntersectionObserver(te=>te.forEach(ce=>{ce.isIntersecting&&(ce.target.classList.add("is-in"),Q.unobserve(ce.target))}),{threshold:.14,rootMargin:"0px 0px -6% 0px"});le.forEach((te,ce)=>{te.getBoundingClientRect().top>innerHeight*.9&&(te.classList.add("rv"),te.style.setProperty("--rv",ce%4*70+"ms"),Q.observe(te))})}let ae=r("#ke-sach");if(ae){let Q=e(".book",ae),te=matchMedia("(min-width: 901px)");ae.classList.add("is-shelf"),Q.forEach((ce,I)=>{let Re=r(".book3d",ce),Ie=document.createElement("span");Ie.className="book__plate",Ie.textContent=r(".book__no",ce).textContent,Ie.setAttribute("aria-hidden","true"),r(".book__cover",ce).appendChild(Ie),Re.setAttribute("role","button"),Re.tabIndex=0,Re.setAttribute("aria-label","Chọn "+r("h3",ce).textContent),Re.addEventListener("keydown",Ee=>{(Ee.key==="Enter"||Ee.key===" ")&&(Ee.preventDefault(),Re.click())}),ce.style.setProperty("--i",I)}),window.pickBook=(ce,I)=>{Q.forEach(Ie=>{let Ee=Ie===ce;Ie.classList.toggle("is-sel",Ee),r(".book3d",Ie).setAttribute("aria-pressed",String(Ee))}),ae.dataset.sel=Q.indexOf(ce);let Re=r("details",ce);Re&&te.matches&&(Re.open=!0),I&&window.SND&&window.SND.play("flip")},window.pickBook(Q[0])}let oe=Q=>{window.SND&&window.SND.play(Q)},be=r("#sndBtn");be&&be.addEventListener("click",()=>{if(!window.SND)return;let Q=window.SND.toggle();be.setAttribute("aria-pressed",String(Q)),be.setAttribute("aria-label",Q?"Tắt tiếng nhà hát":"Bật tiếng nhà hát"),m(Q?"Đã bật nhạc và tiếng nhà hát.":"Đã tắt tiếng."),Q&&window.SND.room&&window.SND.room(Pe)}),addEventListener("stage:curtain",()=>oe("curtain")),addEventListener("stage:tap",Q=>{Q.detail&&Q.detail.rose?oe("clap"):Q.detail&&Q.detail.open?oe("curtain"):oe("tick")});let Te=e(".dcard");if(Te.length){let Q=r("#deskN"),te=r("#deskDone");Te.forEach(ce=>ce.addEventListener("click",()=>{let I=ce.getAttribute("aria-pressed")!=="true";ce.setAttribute("aria-pressed",String(I)),oe("flip");let Re=Te.filter(Ie=>Ie.classList.contains("is-seen")||Ie===ce&&I).length;I&&ce.classList.add("is-seen"),Q.textContent=String(Re),Re===Te.length&&te.hidden&&(te.hidden=!1,oe("unlock"),Ne(te))}))}function Ne(Q){if(i.matches)return;let te=Q.getBoundingClientRect();for(let ce=0;ce<18;ce++){let I=document.createElement("i");I.className="pop-heart",I.style.left=te.left+te.width*Math.random()+"px",I.style.top=te.top+te.height*.5+"px",I.style.setProperty("--dx",((Math.random()-.5)*240).toFixed(0)+"px"),I.style.setProperty("--dy",(-120-Math.random()*220).toFixed(0)+"px"),I.style.animationDelay=(Math.random()*.25).toFixed(2)+"s",ce%3===0&&(I.style.background="#19C2A8"),ce%4===0&&(I.style.background="#E9BC5E"),document.body.append(I),setTimeout(()=>I.remove(),1900)}}let Ve=r("#reader"),it=r("#rbook"),st=r("#readerAt");if(Ve&&Ve.showModal){let Re=function(Ee){let Se=document.getElementById(Ee),Oe=r(".book3d img",Se),Ke=r("h3",Se).textContent,Gt=e(".toc li",Se),$t=r("[data-zalo]",Se),kt=[ce(`<img src="${Oe.getAttribute("src")}" alt="">`,"rface--cover"),ce(`<em>Mục lục</em><h4></h4><p>${r(".book__tag",Se).textContent}</p>`,"rface--intro")];Gt.forEach(Be=>kt.push(ce(`<em>${r("b",Be).textContent}</em>${r("span",Be).innerHTML}`,"rface--toc"))),kt.push(ce(`<em>Đọc tiếp trong sách</em><p>Mục lục đến đây là hết. Phần còn lại nằm trong cuốn sách.</p><a class="btn btn--rose" href="${o}" target="_blank" rel="noopener" data-zalo="${$t?$t.dataset.zalo:""}"><span>Đặt cuốn này</span></a>`,"rface--end")),kt.length%2&&kt.push(ce("","rface--blank")),it.textContent="",Q=[];for(let Be=0;Be<kt.length;Be+=2){let yt=document.createElement("div");yt.className="rleaf",yt.innerHTML=`<div class="rside rside--f">${kt[Be]}</div><div class="rside rside--b">${kt[Be+1]}</div>`,it.append(yt),Q.push(yt)}r(".rface--intro h4",it).textContent=Ke,it.style.setProperty("--c",getComputedStyle(Se).getPropertyValue("--c")),te=0,I()},Q=[],te=0,ce=(Ee,Se)=>`<div class="rface ${Se}">${Ee}</div>`,I=()=>{Q.forEach((Ee,Se)=>{let Oe=Se<te;Ee.classList.toggle("is-turned",Oe),Ee.style.zIndex=String(Oe?Se+1:Q.length-Se)}),it.dataset.at=te===0?"start":te===Q.length?"end":"mid",st.textContent=te===0?"Bìa":te===Q.length?"Hết mục lục":"Trang "+(te*2-1)+"–"+te*2},Ie=Ee=>{let Se=Math.max(0,Math.min(Q.length,te+Ee));Se!==te&&(te=Se,I(),oe("page"))};document.addEventListener("click",Ee=>{let Se=Ee.target.closest("[data-read]");if(Se){Re(Se.dataset.read),Ve.showModal(),u&&u.stop(),oe("page"),setTimeout(()=>Ie(1),450);return}if(!Ve.open)return;if(Ee.target===Ve||Ee.target.closest("[data-reader-close]")){Ve.close();return}let Oe=Ee.target.closest("[data-turn]");if(Oe){Ie(Number(Oe.dataset.turn));return}let Ke=Ee.target.closest(".rleaf");Ke&&!Ee.target.closest("a")&&Ie(Ke.classList.contains("is-turned")?-1:1)}),Ve.addEventListener("keydown",Ee=>{Ee.key==="ArrowRight"&&Ie(1),Ee.key==="ArrowLeft"&&Ie(-1)}),Ve.addEventListener("close",()=>{u&&u.start()}),e(".book3d").forEach(Ee=>{Ee.style.cursor="pointer",Ee.addEventListener("click",()=>{let Se=Ee.closest(".book");if(window.pickBook&&!Se.classList.contains("is-sel")){window.pickBook(Se,!0);return}let Oe=r("[data-read]",Se);Oe&&Oe.click()})})}let De=r("#footlights");if(De){let Q=Math.max(12,Math.min(36,Math.round(innerWidth/44)));for(let Re=0;Re<Q;Re++)De.append(document.createElement("i"));let te=[...De.children],ce=-1,I=()=>{let Re=document.documentElement.scrollHeight-innerHeight,Ie=Re>0?scrollY/Re:0,Ee=Math.round(Ie*Q);De.classList.toggle("is-on",scrollY>innerHeight*.6),Ee!==ce&&(ce=Ee,te.forEach((Se,Oe)=>Se.classList.toggle("is-lit",Oe<Ee)))};addEventListener("scroll",I,{passive:!0}),I()}let je=r("#reel"),xt=r("#reelBar");if(je){let Q=()=>{let ce=je.scrollWidth-je.clientWidth;xt.style.transform=`scaleX(${ce>0?Math.max(.08,je.scrollLeft/ce):1})`};je.addEventListener("scroll",Q,{passive:!0}),Q(),e("[data-reel]").forEach(ce=>ce.addEventListener("click",()=>{let I=r(".cell",je);je.scrollBy({left:Number(ce.dataset.reel)*(I.offsetWidth+18),behavior:i.matches?"auto":"smooth"})}));let te=null;je.addEventListener("pointerdown",ce=>{ce.pointerType==="mouse"&&(te={x:ce.clientX,l:je.scrollLeft},je.classList.add("is-drag"))}),addEventListener("pointermove",ce=>{te&&(je.scrollLeft=te.l-(ce.clientX-te.x))}),addEventListener("pointerup",()=>{te=null,je.classList.remove("is-drag")})}let Mt=Q=>Q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/[^a-z0-9]/g,""),Ue=Q=>{let te=2166136261;for(let ce=0;ce<Q.length;ce++)te^=Q.charCodeAt(ce),te=Math.imul(te,16777619);return(te>>>0).toString(36)},tt=Q=>btoa(String.fromCharCode(...Q)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),ht=r("#mkForm");if(ht&&(ht.addEventListener("submit",Q=>{Q.preventDefault();let te=new FormData(ht),ce=[[te.get("q1"),te.get("a1")],[te.get("q2"),te.get("a2")]].map(Oe=>[String(Oe[0]||"").trim(),Mt(String(Oe[1]||""))]).filter(Oe=>Oe[0]&&Oe[1]);if(!ce.length){m("Đáp án cần có ít nhất một chữ cái hoặc chữ số.");return}let I=new TextEncoder,Re=I.encode(ce.map(Oe=>Oe[1]).join("|")),Ie=I.encode(String(te.get("msg")).trim()).map((Oe,Ke)=>Oe^Re[Ke%Re.length]),Ee={f:String(te.get("from")).trim(),q:ce.map(Oe=>[Oe[0],Ue(Oe[1])]),m:tt(Ie)},Se=new URL("mo-khoa.html",location.href);Se.hash=tt(I.encode(JSON.stringify(Ee))),r("#mkOut").hidden=!1,r("#mkLink").value=Se.href,r("#mkTry").href=Se.href,r("#hlock").classList.add("is-locked"),y(Se.href).then(Oe=>m(Oe?"Đã khóa và chép link. Gửi cho anh ấy thôi.":"Đã khóa. Chép link bên dưới để gửi anh ấy."))}),r("#mkCopy").addEventListener("click",()=>y(r("#mkLink").value).then(()=>m("Đã chép link.")))),s.matches&&!i.matches){e("main > section:not([data-stage]), .foot").forEach(Se=>Se.addEventListener("pointermove",Oe=>{let Ke=Se.getBoundingClientRect();Se.style.setProperty("--mx",Oe.clientX-Ke.left+"px"),Se.style.setProperty("--my",Oe.clientY-Ke.top+"px")},{passive:!0})),e(".book3d, .svc, .cards li, .snaps button, .ticket, .deal, .quote, .format, .tag, .cell, .hlock, .faq__item, .dcard").forEach(Se=>{let Oe=Se.matches(".book3d, .hlock")?16:Se.matches(".svc, .deal, .ticket")?5:8;Se.addEventListener("pointermove",Ke=>{let Gt=Se.getBoundingClientRect(),$t=(Ke.clientX-Gt.left)/Gt.width-.5,kt=(Ke.clientY-Gt.top)/Gt.height-.5;Se.style.setProperty("--ry",($t*Oe).toFixed(2)+"deg"),Se.style.setProperty("--rx",(-kt*Oe).toFixed(2)+"deg"),Se.style.setProperty("--gx",(($t+.5)*100).toFixed(1)+"%"),Se.style.setProperty("--gy",((kt+.5)*100).toFixed(1)+"%"),Se.classList.add("is-tilt")},{passive:!0}),Se.addEventListener("pointerleave",()=>Se.classList.remove("is-tilt"))}),e(".btn, .chip, .menu-btn").forEach(Se=>{Se.addEventListener("pointermove",Oe=>{let Ke=Se.getBoundingClientRect();Se.style.translate=`${((Oe.clientX-Ke.left)/Ke.width-.5)*8}px ${((Oe.clientY-Ke.top)/Ke.height-.5)*6}px`},{passive:!0}),Se.addEventListener("pointerleave",()=>{Se.style.translate=""})});let Q=document.createElement("div");Q.className="spot",Q.setAttribute("aria-hidden","true"),document.body.append(Q);let te=0,ce=0,I=0,Re=0,Ie=!1;addEventListener("pointermove",Se=>{Se.pointerType!=="touch"&&(I=Se.clientX,Re=Se.clientY,Ie||(Ie=!0,te=I,ce=Re,Q.classList.add("is-on")),Q.classList.toggle("is-hot",!!Se.target.closest("a, button, summary, input, textarea, [data-stage]")))},{passive:!0}),document.addEventListener("pointerleave",()=>{Ie=!1,Q.classList.remove("is-on")});let Ee=()=>{te+=(I-te)*.2,ce+=(Re-ce)*.2,Q.style.translate=`${te.toFixed(1)}px ${ce.toFixed(1)}px`,requestAnimationFrame(Ee)};requestAnimationFrame(Ee)}if(!i.matches){let Q=["i-heart","i-lock","i-heart","i-rose"];e("main > section:not([data-stage])").forEach((te,ce)=>{let I=document.createElement("div");I.className="fx",I.setAttribute("aria-hidden","true");for(let Re=0;Re<9;Re++){let Ie=16+(Re*37+ce*13)%30;I.insertAdjacentHTML("beforeend",`<svg class="ic fx__i fx__i--${(Re+ce)%3}" style="left:${(Re*11.3+ce*7)%96}%;width:${Ie}px;height:${Ie}px;animation-duration:${14+(Re*5+ce)%13}s;animation-delay:-${(Re*3.7+ce)%15}s"><use href="#${Q[(Re+ce)%4]}"/></svg>`)}te.prepend(I)})}let wn=r(".top__bulbs");if(wn)for(let Q=0;Q<40;Q++){let te=document.createElement("i");wn.append(te)}let Xn=r(".foot__bulbs");if(Xn){let Q=Math.max(14,Math.min(44,Math.round(innerWidth/34)));for(let te=0;te<Q;te++){let ce=document.createElement("i");ce.style.setProperty("--i",te),Xn.append(ce)}}Me(),P(),addEventListener("load",()=>{Me(),P()})})();var Yl="170";var xd=2;var yp=0,fa=1,hi=2;var ga=2;var ar=100,xp=101,Mp=102;var Sp=200,Ep=201,bp=202,wp=203,Zl=204,Jl=205,Tp=206,Ap=207,Rp=208,Cp=209,Fp=210,Pp=211,Lp=212,Ip=213,Dp=214,Up=0,Np=1,Op=2,Bp=3,zp=4,kp=5,Hp=6,Vp=7;var Md=7;var Sd=300,Zr=301,Jr=302,Kl=303,$l=304,Bo=306,Ql=1e3,$s=1001,ec=1002,ti=1003,Gp=1004;var Aa=1005;var Mi=1006,ul=1007;var Xr=1008;var Vi=1009,Ed=1010,bd=1011,Qs=1012,xh=1013,cr=1014,oi=1015,va=1016,Mh=1017,Sh=1018,Kr=1020,wd=35902,Td=1021,Ad=1022,li=1023,Rd=1024,Cd=1025,ea=1026,$r=1027,Eh=1028,bh=1029,Fd=1030,wh=1031;var Th=1033,oo=33776,lo=33777,co=33778,ho=33779,tc=35840,nc=35841,ic=35842,rc=35843,sc=36196,ac=37492,oc=37496,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,pc=37813,mc=37814,fc=37815,gc=37816,vc=37817,_c=37818,yc=37819,xc=37820,Mc=37821,uo=36492,Sc=36494,Ec=36495,Pd=36283,bc=36284,wc=36285,Tc=36286;var mo=2300,Ac=2301,dl=2302,cu=2400,hu=2401,uu=2402;var Wr="",cn="srgb",us="srgb-linear",zo="linear",At="srgb";var Tr=7680;var Wp=512,Xp=513,jp=514,qp=515,Yp=516,Zp=517,Jp=518,Kp=519,Rc=35044;var du="300 es",Qr=2e3,fo=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,Cc=180/Math.PI;function Si(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(on[255&r]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]+"-"+on[255&e]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[63&t|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[255&n]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function rn(r,e,t){return Math.max(e,Math.min(t,r))}function $p(r,e){return(r%e+e)%e}function pl(r,e,t){return(1-t)*r+t*e}function ai(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ve=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class r{constructor(e,t,n,i,s,o,a,u,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,u,l)}set(e,t,n,i,s,o,a,u,l){let d=this.elements;return d[0]=e,d[1]=i,d[2]=a,d[3]=t,d[4]=s,d[5]=u,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],d=n[4],h=n[7],p=n[2],f=n[5],m=n[8],y=i[0],g=i[3],_=i[6],v=i[1],x=i[4],E=i[7],F=i[2],C=i[5],B=i[8];return s[0]=o*y+a*v+u*F,s[3]=o*g+a*x+u*C,s[6]=o*_+a*E+u*B,s[1]=l*y+d*v+h*F,s[4]=l*g+d*x+h*C,s[7]=l*_+d*E+h*B,s[2]=p*y+f*v+m*F,s[5]=p*g+f*x+m*C,s[8]=p*_+f*E+m*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-n*s*d+n*a*u+i*s*l-i*o*u}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8],h=d*o-a*l,p=a*u-d*s,f=l*s-o*u,m=t*h+n*p+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(i*l-d*n)*y,e[2]=(a*n-i*o)*y,e[3]=p*y,e[4]=(d*t-i*u)*y,e[5]=(i*s-a*t)*y,e[6]=f*y,e[7]=(n*u-l*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*o+l*a)+o+e,-i*l,i*u,-i*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new ot;function Ld(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function go(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qp(){let r=go("canvas");return r.style.display="block",r}var pu={};function Ys(r){r in pu||(pu[r]=!0,console.warn(r))}var vt={enabled:!0,workingColorSpace:us,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===At&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wr?zo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ei(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function qr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var mu=[.64,.33,.3,.6,.15,.06],fu=[.2126,.7152,.0722],gu=[.3127,.329],vu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ar;vt.define({[us]:{primaries:mu,whitePoint:gu,transfer:zo,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:fu,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:mu,whitePoint:gu,transfer:At,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:fu,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var Fc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ar===void 0&&(Ar=go("canvas")),Ar.width=e.width,Ar.height=e.height;let n=Ar.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ar}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=255*Ei(s[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ei(t[n]/255)):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(fl(i[o].image)):s.push(fl(i[o]))}else s=fl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Fc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,xn=class r extends Gi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,o=1008,a=1023,u=1009,l=r.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Si(),this.name="",this.source=new vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ql:e.x=e.x-Math.floor(e.x);break;case $s:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ql:e.y=e.y-Math.floor(e.y);break;case $s:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=Sd,xn.DEFAULT_ANISOTROPY=1;var mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,u=e.elements,l=u[0],d=u[4],h=u[8],p=u[1],f=u[5],m=u[9],y=u[2],g=u[6],_=u[10];if(Math.abs(d-p)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,E=(f+1)/2,F=(_+1)/2,C=(d+p)/4,B=(h+y)/4,V=(m+g)/4;return x>E&&x>F?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=C/n,s=B/n):E>F?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=C/i,s=V/i):F<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(F),n=B/s,i=V/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(h-y)/v,this.z=(p-d)/v,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ti,this.minFilter=ti,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ti,this.minFilter=ti,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let u=n[i+0],l=n[i+1],d=n[i+2],h=n[i+3],p=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(a===0)return e[t+0]=u,e[t+1]=l,e[t+2]=d,void(e[t+3]=h);if(a===1)return e[t+0]=p,e[t+1]=f,e[t+2]=m,void(e[t+3]=y);if(h!==y||u!==p||l!==f||d!==m){let g=1-a,_=u*p+l*f+d*m+h*y,v=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let F=Math.sqrt(x),C=Math.atan2(F,_*v);g=Math.sin(g*C)/F,a=Math.sin(a*C)/F}let E=a*v;if(u=u*g+p*E,l=l*g+f*E,d=d*g+m*E,h=h*g+y*E,g===1-a){let F=1/Math.sqrt(u*u+l*l+d*d+h*h);u*=F,l*=F,d*=F,h*=F}}e[t]=u,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],u=n[i+1],l=n[i+2],d=n[i+3],h=s[o],p=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+d*h+u*f-l*p,e[t+1]=u*m+d*p+l*h-a*f,e[t+2]=l*m+d*f+a*p-u*h,e[t+3]=d*m-a*h-u*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(n/2),d=a(i/2),h=a(s/2),p=u(n/2),f=u(i/2),m=u(s/2);switch(o){case"XYZ":this._x=p*d*h+l*f*m,this._y=l*f*h-p*d*m,this._z=l*d*m+p*f*h,this._w=l*d*h-p*f*m;break;case"YXZ":this._x=p*d*h+l*f*m,this._y=l*f*h-p*d*m,this._z=l*d*m-p*f*h,this._w=l*d*h+p*f*m;break;case"ZXY":this._x=p*d*h-l*f*m,this._y=l*f*h+p*d*m,this._z=l*d*m+p*f*h,this._w=l*d*h-p*f*m;break;case"ZYX":this._x=p*d*h-l*f*m,this._y=l*f*h+p*d*m,this._z=l*d*m-p*f*h,this._w=l*d*h+p*f*m;break;case"YZX":this._x=p*d*h+l*f*m,this._y=l*f*h+p*d*m,this._z=l*d*m-p*f*h,this._w=l*d*h-p*f*m;break;case"XZY":this._x=p*d*h-l*f*m,this._y=l*f*h-p*d*m,this._z=l*d*m+p*f*h,this._w=l*d*h+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],u=t[9],l=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(d-u)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(d-u)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(u+d)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(u+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,u=t._y,l=t._z,d=t._w;return this._x=n*d+o*a+i*l-s*u,this._y=i*d+o*u+s*a-n*l,this._z=s*d+o*l+n*u-i*a,this._w=o*d-n*a-i*u-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let u=1-a*a;if(u<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(u),d=Math.atan2(l,a),h=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*i-a*n),d=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+u*l+o*h-a*d,this.y=n+u*d+a*l-s*h,this.z=i+u*h+s*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,u=t.z;return this.x=i*u-s*a,this.y=s*o-n*u,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new T,yu=new un,Pn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Ca.subVectors(this.max,Ns),Rr.subVectors(e.a,Ns),Cr.subVectors(e.b,Ns),Fr.subVectors(e.c,Ns),Ui.subVectors(Cr,Rr),Ni.subVectors(Fr,Cr),Qi.subVectors(Rr,Fr);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return!!vl(t,Rr,Cr,Fr,Ca)&&(t=[1,0,0,0,1,0,0,0,1],!!vl(t,Rr,Cr,Fr,Ca)&&(Fa.crossVectors(Ui,Ni),t=[Fa.x,Fa.y,Fa.z],vl(t,Rr,Cr,Fr,Ca)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize($n).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new T,new T,new T,new T,new T,new T,new T,new T],$n=new T,Ra=new Pn,Rr=new T,Cr=new T,Fr=new T,Ui=new T,Ni=new T,Qi=new T,Ns=new T,Ca=new T,Fa=new T,er=new T;function vl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){er.fromArray(r,s);let a=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),u=e.dot(er),l=t.dot(er),d=n.dot(er);if(Math.max(-Math.max(u,l,d),Math.min(u,l,d))>a)return!1}return!0}var nm=new Pn,Os=new T,_l=new T,Ln=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(_l)),this.expandByPoint(Os.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new T,yl=new T,Pa=new T,Oi=new T,xl=new T,La=new T,Ml=new T,hr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yl.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(yl);let s=.5*e.distanceTo(t),o=-this.direction.dot(Pa),a=Oi.dot(this.direction),u=-Oi.dot(Pa),l=Oi.lengthSq(),d=Math.abs(1-o*o),h,p,f,m;if(d>0)if(h=o*u-a,p=o*a-u,m=s*d,h>=0)if(p>=-m)if(p<=m){let y=1/d;h*=y,p*=y,f=h*(h+o*p+2*a)+p*(o*h+p+2*u)+l}else p=s,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*u)+l;else p=-s,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*u)+l;else p<=-m?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-u),s),f=-h*h+p*(p+2*u)+l):p<=m?(h=0,p=Math.min(Math.max(-s,-u),s),f=p*(p+2*u)+l):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-u),s),f=-h*h+p*(p+2*u)+l);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(yl).addScaledVector(Pa,p),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,u,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),d>=0?(s=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||s>i?null:((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-p.z)*h,u=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,u=(e.min.z-p.z)*h),n>u||a>i?null:((a>n||n!=n)&&(n=a),(u<i||i!=i)&&(i=u),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,s){xl.subVectors(t,e),La.subVectors(n,e),Ml.crossVectors(xl,La);let o,a=this.direction.dot(Ml);if(a>0){if(i)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}Oi.subVectors(this.origin,e);let u=o*this.direction.dot(La.crossVectors(Oi,La));if(u<0)return null;let l=o*this.direction.dot(xl.cross(Oi));if(l<0||u+l>a)return null;let d=-o*Oi.dot(Ml);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class r{constructor(e,t,n,i,s,o,a,u,l,d,h,p,f,m,y,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,u,l,d,h,p,f,m,y,g)}set(e,t,n,i,s,o,a,u,l,d,h,p,f,m,y,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=u,_[2]=l,_[6]=d,_[10]=h,_[14]=p,_[3]=f,_[7]=m,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(i),l=Math.sin(i),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let p=o*d,f=o*h,m=a*d,y=a*h;t[0]=u*d,t[4]=-u*h,t[8]=l,t[1]=f+m*l,t[5]=p-y*l,t[9]=-a*u,t[2]=y-p*l,t[6]=m+f*l,t[10]=o*u}else if(e.order==="YXZ"){let p=u*d,f=u*h,m=l*d,y=l*h;t[0]=p+y*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=f*a-m,t[6]=y+p*a,t[10]=o*u}else if(e.order==="ZXY"){let p=u*d,f=u*h,m=l*d,y=l*h;t[0]=p-y*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*d,t[9]=y-p*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){let p=o*d,f=o*h,m=a*d,y=a*h;t[0]=u*d,t[4]=m*l-f,t[8]=p*l+y,t[1]=u*h,t[5]=y*l+p,t[9]=f*l-m,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){let p=o*u,f=o*l,m=a*u,y=a*l;t[0]=u*d,t[4]=y-p*h,t[8]=m*h+f,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=f*h+m,t[10]=p-y*h}else if(e.order==="XZY"){let p=o*u,f=o*l,m=a*u,y=a*l;t[0]=u*d,t[4]=-h,t[8]=l*d,t[1]=p*h+y,t[5]=o*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*d,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,rm)}lookAt(e,t,n){let i=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Bi.crossVectors(n,Cn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Bi.crossVectors(n,Cn)),Bi.normalize(),Ia.crossVectors(Cn,Bi),i[0]=Bi.x,i[4]=Ia.x,i[8]=Cn.x,i[1]=Bi.y,i[5]=Ia.y,i[9]=Cn.y,i[2]=Bi.z,i[6]=Ia.z,i[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],d=n[1],h=n[5],p=n[9],f=n[13],m=n[2],y=n[6],g=n[10],_=n[14],v=n[3],x=n[7],E=n[11],F=n[15],C=i[0],B=i[4],V=i[8],L=i[12],U=i[1],q=i[5],z=i[9],Z=i[13],W=i[2],K=i[6],ie=i[10],pe=i[14],he=i[3],Ce=i[7],Pe=i[11],de=i[15];return s[0]=o*C+a*U+u*W+l*he,s[4]=o*B+a*q+u*K+l*Ce,s[8]=o*V+a*z+u*ie+l*Pe,s[12]=o*L+a*Z+u*pe+l*de,s[1]=d*C+h*U+p*W+f*he,s[5]=d*B+h*q+p*K+f*Ce,s[9]=d*V+h*z+p*ie+f*Pe,s[13]=d*L+h*Z+p*pe+f*de,s[2]=m*C+y*U+g*W+_*he,s[6]=m*B+y*q+g*K+_*Ce,s[10]=m*V+y*z+g*ie+_*Pe,s[14]=m*L+y*Z+g*pe+_*de,s[3]=v*C+x*U+E*W+F*he,s[7]=v*B+x*q+E*K+F*Ce,s[11]=v*V+x*z+E*ie+F*Pe,s[15]=v*L+x*Z+E*pe+F*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],u=e[9],l=e[13],d=e[2],h=e[6],p=e[10],f=e[14];return e[3]*(+s*u*h-i*l*h-s*a*p+n*l*p+i*a*f-n*u*f)+e[7]*(+t*u*f-t*l*p+s*o*p-i*o*f+i*l*d-s*u*d)+e[11]*(+t*l*h-t*a*f-s*o*h+n*o*f+s*a*d-n*l*d)+e[15]*(-i*a*d-t*u*h+t*a*p+i*o*h-n*o*p+n*u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8],h=e[9],p=e[10],f=e[11],m=e[12],y=e[13],g=e[14],_=e[15],v=h*g*l-y*p*l+y*u*f-a*g*f-h*u*_+a*p*_,x=m*p*l-d*g*l-m*u*f+o*g*f+d*u*_-o*p*_,E=d*y*l-m*h*l+m*a*f-o*y*f-d*a*_+o*h*_,F=m*h*u-d*y*u-m*a*p+o*y*p+d*a*g-o*h*g,C=t*v+n*x+i*E+s*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return e[0]=v*B,e[1]=(y*p*s-h*g*s-y*i*f+n*g*f+h*i*_-n*p*_)*B,e[2]=(a*g*s-y*u*s+y*i*l-n*g*l-a*i*_+n*u*_)*B,e[3]=(h*u*s-a*p*s-h*i*l+n*p*l+a*i*f-n*u*f)*B,e[4]=x*B,e[5]=(d*g*s-m*p*s+m*i*f-t*g*f-d*i*_+t*p*_)*B,e[6]=(m*u*s-o*g*s-m*i*l+t*g*l+o*i*_-t*u*_)*B,e[7]=(o*p*s-d*u*s+d*i*l-t*p*l-o*i*f+t*u*f)*B,e[8]=E*B,e[9]=(m*h*s-d*y*s-m*n*f+t*y*f+d*n*_-t*h*_)*B,e[10]=(o*y*s-m*a*s+m*n*l-t*y*l-o*n*_+t*a*_)*B,e[11]=(d*a*s-o*h*s-d*n*l+t*h*l+o*n*f-t*a*f)*B,e[12]=F*B,e[13]=(d*y*i-m*h*i+m*n*p-t*y*p-d*n*g+t*h*g)*B,e[14]=(m*a*i-o*y*i-m*n*u+t*y*u+o*n*g-t*a*g)*B,e[15]=(o*h*i-d*a*i+d*n*u-t*h*u-o*n*p+t*a*p)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,u=e.z,l=s*o,d=s*a;return this.set(l*o+n,l*a-i*u,l*u+i*a,0,l*a+i*u,d*a+n,d*u-i*o,0,l*u-i*a,d*u+i*o,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,u=t._w,l=s+s,d=o+o,h=a+a,p=s*l,f=s*d,m=s*h,y=o*d,g=o*h,_=a*h,v=u*l,x=u*d,E=u*h,F=n.x,C=n.y,B=n.z;return i[0]=(1-(y+_))*F,i[1]=(f+E)*F,i[2]=(m-x)*F,i[3]=0,i[4]=(f-E)*C,i[5]=(1-(p+_))*C,i[6]=(g+v)*C,i[7]=0,i[8]=(m+x)*B,i[9]=(g-v)*B,i[10]=(1-(p+y))*B,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Pr.set(i[0],i[1],i[2]).length(),o=Pr.set(i[4],i[5],i[6]).length(),a=Pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Qn.copy(this);let u=1/s,l=1/o,d=1/a;return Qn.elements[0]*=u,Qn.elements[1]*=u,Qn.elements[2]*=u,Qn.elements[4]*=l,Qn.elements[5]*=l,Qn.elements[6]*=l,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=2e3){let u=this.elements,l=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i),f,m;if(a===Qr)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else{if(a!==fo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);f=-o/(o-s),m=-o*s/(o-s)}return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=f,u[14]=m,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=2e3){let u=this.elements,l=1/(t-e),d=1/(n-i),h=1/(o-s),p=(t+e)*l,f=(n+i)*d,m,y;if(a===Qr)m=(o+s)*h,y=-2*h;else{if(a!==fo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);m=s*h,y=-1*h}return u[0]=2*l,u[4]=0,u[8]=0,u[12]=-p,u[1]=0,u[5]=2*d,u[9]=0,u[13]=-f,u[2]=0,u[6]=0,u[10]=y,u[14]=-m,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pr=new T,Qn=new et,im=new T(0,0,0),rm=new T(1,1,1),Bi=new T,Ia=new T,Cn=new T,xu=new et,Mu=new un,gn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],u=i[1],l=i[5],d=i[9],h=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},sm=0,Su=new T,Lr=new un,gi=new et,Da=new T,Bs=new T,am=new T,om=new un,Eu=new T(1,0,0),bu=new T(0,1,0),wu=new T(0,0,1),Tu={type:"added"},lm={type:"removed"},Ir={type:"childadded",child:null},Sl={type:"childremoved",child:null},sn=class r extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new T,t=new gn,n=new un,i=new T(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ot}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Bs,Da,this.up):gi.lookAt(Da,Bs,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Lr.setFromRotationMatrix(gi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let l=0,d=u.length;l<d;l++){let h=u[l];s(e.shapes,h)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(s(e.materials,this.material[u]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];i.animations.push(s(e.animations,u))}}if(t){let a=o(e.geometries),u=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let u=[];for(let l in a){let d=a[l];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};sn.DEFAULT_UP=new T(0,1,0),sn.DEFAULT_MATRIX_AUTO_UPDATE=!0,sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new T,vi=new T,El=new T,_i=new T,Dr=new T,Ur=new T,Au=new T,bl=new T,wl=new T,Tl=new T,Al=new mt,Rl=new mt,Cl=new mt,xi=class r{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ei.subVectors(i,t),vi.subVectors(n,t),El.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(vi),u=ei.dot(El),l=vi.dot(vi),d=vi.dot(El),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let p=1/h,f=(l*u-a*d)*p,m=(o*d-a*u)*p;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,i,s,o,a,u){return this.getBarycoord(e,t,n,i,_i)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,_i.x),u.addScaledVector(o,_i.y),u.addScaledVector(a,_i.z),u)}static getInterpolatedAttribute(e,t,n,i,s,o){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Al,s.x),o.addScaledVector(Rl,s.y),o.addScaledVector(Cl,s.z),o}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),vi.subVectors(e,t),ei.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),.5*ei.cross(vi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Dr.subVectors(i,n),Ur.subVectors(s,n),bl.subVectors(e,n);let u=Dr.dot(bl),l=Ur.dot(bl);if(u<=0&&l<=0)return t.copy(n);wl.subVectors(e,i);let d=Dr.dot(wl),h=Ur.dot(wl);if(d>=0&&h<=d)return t.copy(i);let p=u*h-d*l;if(p<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(Dr,o);Tl.subVectors(e,s);let f=Dr.dot(Tl),m=Ur.dot(Tl);if(m>=0&&f<=m)return t.copy(s);let y=f*l-u*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ur,a);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return Au.subVectors(s,i),a=(h-d)/(h-d+(f-m)),t.copy(i).addScaledVector(Au,a);let _=1/(g+y+p);return o=y*_,a=p*_,t.copy(n).addScaledVector(Dr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Fl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=$p(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Fl(o,s,e+1/3),this.g=Fl(o,s,e),this.b=Fl(o,s,e-1/3)}return vt.toWorkingColorSpace(this,i),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return vt.fromWorkingColorSpace(ln.copy(this),e),65536*Math.round(rn(255*ln.r,0,255))+256*Math.round(rn(255*ln.g,0,255))+Math.round(rn(255*ln.b,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,s=ln.b,o=Math.max(n,i,s),a=Math.min(n,i,s),u,l,d=(a+o)/2;if(a===o)u=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:u=(i-s)/h+(i<s?6:0);break;case i:u=(s-n)/h+2;break;case s:u=(n-i)/h+4}u/=6}return e.h=u,e.s=l,e.l=d,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=cn){vt.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ua);let n=pl(zi.h,Ua.h,t),i=pl(zi.s,Ua.s,t),s=pl(zi.l,Ua.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Je;Je.NAMES=Id;var cm=0,wi=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Si(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let o=[];for(let a in s){let u=s[a];delete u.metadata,o.push(u)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},In=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},F0=hm();function hm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let u=0;u<256;++u){let l=u-127;l<-27?(n[u]=0,n[256|u]=32768,i[u]=24,i[256|u]=24):l<-14?(n[u]=1024>>-l-14,n[256|u]=1024>>-l-14|32768,i[u]=-l-1,i[256|u]=-l-1):l<=15?(n[u]=l+15<<10,n[256|u]=l+15<<10|32768,i[u]=13,i[256|u]=13):l<128?(n[u]=31744,n[256|u]=64512,i[u]=24,i[256|u]=24):(n[u]=31744,n[256|u]=64512,i[u]=13,i[256|u]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let u=1;u<1024;++u){let l=u<<13,d=0;for(;!(8388608&l);)l<<=1,d-=8388608;l&=-8388609,d+=947912704,s[u]=l|d}for(let u=1024;u<2048;++u)s[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)o[u]=u<<23;o[31]=1199570944,o[32]=2147483648;for(let u=33;u<63;++u)o[u]=2147483648+(u-32<<23);o[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(a[u]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}var Wt=new T,Na=new ve,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var yo=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xo=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},um=0,Hn=new et,Pl=new sn,Nr=new T,Fn=new Pn,zs=new Pn,Kt=new T,Ct=class r extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ld(e)?xo:yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new T,1/0);if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Fn.min,zs.min),Fn.expandByPoint(Kt),Kt.addVectors(Fn.max,zs.max),Fn.expandByPoint(Kt)):(Fn.expandByPoint(zs.min),Fn.expandByPoint(zs.max))}Fn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Kt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],u=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Kt.fromBufferAttribute(a,l),u&&(Nr.fromBufferAttribute(e,l),Kt.add(Nr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],u=[];for(let V=0;V<n.count;V++)a[V]=new T,u[V]=new T;let l=new T,d=new T,h=new T,p=new ve,f=new ve,m=new ve,y=new T,g=new T;function _(V,L,U){l.fromBufferAttribute(n,V),d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,U),p.fromBufferAttribute(s,V),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,U),d.sub(l),h.sub(l),f.sub(p),m.sub(p);let q=1/(f.x*m.y-m.x*f.y);isFinite(q)&&(y.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(q),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(q),a[V].add(y),a[L].add(y),a[U].add(y),u[V].add(g),u[L].add(g),u[U].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let V=0,L=v.length;V<L;++V){let U=v[V],q=U.start;for(let z=q,Z=q+U.count;z<Z;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new T,E=new T,F=new T,C=new T;function B(V){F.fromBufferAttribute(i,V),C.copy(F);let L=a[V];x.copy(L),x.sub(F.multiplyScalar(F.dot(L))).normalize(),E.crossVectors(C,L);let U=E.dot(u[V])<0?-1:1;o.setXYZW(V,x.x,x.y,x.z,U)}for(let V=0,L=v.length;V<L;++V){let U=v[V],q=U.start;for(let z=q,Z=q+U.count;z<Z;z+=3)B(e.getX(z+0)),B(e.getX(z+1)),B(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new T,s=new T,o=new T,a=new T,u=new T,l=new T,d=new T,h=new T;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),d.subVectors(o,s),h.subVectors(i,s),d.cross(h),a.fromBufferAttribute(n,m),u.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(d),u.add(d),l.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,u.x,u.y,u.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,s),h.subVectors(i,s),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,u){let l=a.array,d=a.itemSize,h=a.normalized,p=new l.constructor(u.length*d),f=0,m=0;for(let y=0,g=u.length;y<g;y++){f=a.isInterleavedBufferAttribute?u[y]*a.data.stride+a.offset:u[y]*d;for(let _=0;_<d;_++)p[m++]=l[f++]}return new zt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let u=e(i[a],n);t.setAttribute(a,u)}let s=this.morphAttributes;for(let a in s){let u=[],l=s[a];for(let d=0,h=l.length;d<h;d++){let p=e(l[d],n);u.push(p)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,u=o.length;a<u;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let l=n[u];e.data.attributes[u]=l.toJSON(e.data)}let i={},s=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],d=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(i[u]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(t))}let s=e.morphAttributes;for(let l in s){let d=[],h=s[l];for(let p=0,f=h.length;p<f;p++)d.push(h[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new et,tr=new hr,Oa=new Ln,Cu=new T,Ba=new T,za=new T,ka=new T,Ll=new T,Ha=new T,Fu=new T,Va=new T,_t=class extends sn{constructor(e=new Ct,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ha.set(0,0,0);for(let u=0,l=s.length;u<l;u++){let d=a[u],h=s[u];d!==0&&(Ll.fromBufferAttribute(h,e),o?Ha.addScaledVector(Ll,d):Ha.addScaledVector(Ll.sub(t),d))}t.add(Ha)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),tr.copy(e.ray).recast(e.near),Oa.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Oa,Cu)===null||tr.origin.distanceToSquared(Cu)>(e.far-e.near)**2))return;Ru.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Ru),n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,tr)}}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],_=o[g.materialIndex];for(let v=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));v<x;v+=3)i=Ga(this,_,e,n,l,d,h,a.getX(v),a.getX(v+1),a.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);m<y;m+=3)i=Ga(this,o,e,n,l,d,h,a.getX(m),a.getX(m+1),a.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(u!==void 0)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],_=o[g.materialIndex];for(let v=Math.max(g.start,f.start),x=Math.min(u.count,Math.min(g.start+g.count,f.start+f.count));v<x;v+=3)i=Ga(this,_,e,n,l,d,h,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let m=Math.max(0,f.start),y=Math.min(u.count,f.start+f.count);m<y;m+=3)i=Ga(this,o,e,n,l,d,h,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Ga(r,e,t,n,i,s,o,a,u,l){r.getVertexPosition(a,Ba),r.getVertexPosition(u,za),r.getVertexPosition(l,ka);let d=function(h,p,f,m,y,g,_,v){let x;if(x=p.side===1?m.intersectTriangle(_,g,y,!0,v):m.intersectTriangle(y,g,_,p.side===0,v),x===null)return null;Va.copy(v),Va.applyMatrix4(h.matrixWorld);let E=f.ray.origin.distanceTo(Va);return E<f.near||E>f.far?null:{distance:E,point:Va.clone(),object:h}}(r,e,t,n,Ba,za,ka,Fu);if(d){let h=new T;xi.getBarycoord(Fu,Ba,za,ka,h),i&&(d.uv=xi.getInterpolatedAttribute(i,a,u,l,h,new ve)),s&&(d.uv1=xi.getInterpolatedAttribute(s,a,u,l,h,new ve)),o&&(d.normal=xi.getInterpolatedAttribute(o,a,u,l,h,new T),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:u,c:l,normal:new T,materialIndex:0};xi.getNormal(Ba,za,ka,p.normal),d.face=p,d.barycoord=h}return d}var es=class r extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let u=[],l=[],d=[],h=[],p=0,f=0;function m(y,g,_,v,x,E,F,C,B,V,L){let U=E/B,q=F/V,z=E/2,Z=F/2,W=C/2,K=B+1,ie=V+1,pe=0,he=0,Ce=new T;for(let Pe=0;Pe<ie;Pe++){let de=Pe*q-Z;for(let fe=0;fe<K;fe++){let Ae=fe*U-z;Ce[y]=Ae*v,Ce[g]=de*x,Ce[_]=W,l.push(Ce.x,Ce.y,Ce.z),Ce[y]=0,Ce[g]=0,Ce[_]=C>0?1:-1,d.push(Ce.x,Ce.y,Ce.z),h.push(fe/B),h.push(1-Pe/V),pe+=1}}for(let Pe=0;Pe<V;Pe++)for(let de=0;de<B;de++){let fe=p+de+K*Pe,Ae=p+de+K*(Pe+1),Me=p+(de+1)+K*(Pe+1),ge=p+(de+1)+K*Pe;u.push(fe,Ae,ge),u.push(Ae,Me,ge),he+=6}a.addGroup(f,he,L),f+=he,p+=pe}m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(u),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ts(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(r){let e={};for(let t=0;t<r.length;t++){let n=ts(r[t]);for(let i in n)e[i]=n[i]}return e}function Dd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var dm={clone:ts,merge:fn},vn=class extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},na=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Qr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new T,Pu=new ve,Lu=new ve,hn=class extends na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Cc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*po*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Cc*Math.atan(Math.tan(.5*po*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Lu),t.subVectors(Lu,Pu)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*po*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/u,t-=o.offsetY*n/l,i*=o.width/u,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Or=-90,Ic=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Or,1,e,t);i.layers=this.layers,this.add(i);let s=new hn(Or,1,e,t);s.layers=this.layers,this.add(s);let o=new hn(Or,1,e,t);o.layers=this.layers,this.add(o);let a=new hn(Or,1,e,t);a.layers=this.layers,this.add(a);let u=new hn(Or,1,e,t);u.layers=this.layers,this.add(u);let l=new hn(Or,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,u]=t;for(let l of t)this.remove(l);if(e===Qr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else{if(e!==fo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,u,l,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,u),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,p,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Mo=class extends xn{constructor(e,t,n,i,s,o,a,u,l,d){super(e=e!==void 0?e:[],t=t!==void 0?t:Zr,n,i,s,o,a,u,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dc=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Mo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new es(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new _t(i,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Mi),new Ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Il=new T,pm=new T,mm=new ot,yi=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Il.subVectors(n,t).cross(pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mm.getNormalMatrix(e),i=this.coplanarPoint(Il).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Ln,Wa=new T,ns=class{constructor(e=new yi,t=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],u=i[3],l=i[4],d=i[5],h=i[6],p=i[7],f=i[8],m=i[9],y=i[10],g=i[11],_=i[12],v=i[13],x=i[14],E=i[15];if(n[0].setComponents(u-s,p-l,g-f,E-_).normalize(),n[1].setComponents(u+s,p+l,g+f,E+_).normalize(),n[2].setComponents(u+o,p+d,g+m,E+v).normalize(),n[3].setComponents(u-o,p-d,g-m,E-v).normalize(),n[4].setComponents(u-a,p-h,g-y,E-x).normalize(),t===Qr)n[5].setComponents(u+a,p+h,g+y,E+x).normalize();else{if(t!==fo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(a,h,y,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wa.x=i.normal.x>0?e.max.x:e.min.x,Wa.y=i.normal.y>0?e.max.y:e.min.y,Wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ud(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function fm(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(s,o){let a=s.array,u=s.usage,l=a.byteLength,d=r.createBuffer(),h;if(r.bindBuffer(o,d),r.bufferData(o,a,u),s.onUploadCallback(),a instanceof Float32Array)h=r.FLOAT;else if(a instanceof Uint16Array)h=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(a instanceof Int16Array)h=r.SHORT;else if(a instanceof Uint32Array)h=r.UNSIGNED_INT;else if(a instanceof Int32Array)h=r.INT;else if(a instanceof Int8Array)h=r.BYTE;else if(a instanceof Uint8Array)h=r.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);h=r.UNSIGNED_BYTE}return{buffer:d,type:h,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:l}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let u=o.array,l=o.updateRanges;if(r.bindBuffer(a,s),l.length===0)r.bufferSubData(a,0,u);else{l.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<l.length;h++){let p=l[d],f=l[h];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++d,l[d]=f)}l.length=d+1;for(let h=0,p=l.length;h<p;h++){let f=l[h];r.bufferSubData(a,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}o.clearUpdateRanges()}o.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var ci=class r extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),u=Math.floor(i),l=a+1,d=u+1,h=e/a,p=t/u,f=[],m=[],y=[],g=[];for(let _=0;_<d;_++){let v=_*p-o;for(let x=0;x<l;x++){let E=x*h-s;m.push(E,-v,0),y.push(0,0,1),g.push(x/a),g.push(1-_/u)}}for(let _=0;_<u;_++)for(let v=0;v<a;v++){let x=v+l*_,E=v+l*(_+1),F=v+1+l*(_+1),C=v+1+l*_;f.push(x,E,C),f.push(E,F,C)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ct={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},we={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},si={basic:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:fn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:fn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:fn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Je(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:fn([we.points,we.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:fn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:fn([we.common,we.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:fn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:fn([we.sprite,we.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:fn([we.common,we.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:fn([we.lights,we.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};si.physical={uniforms:fn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Xa={r:0,b:0,g:0},ir=new gn,gm=new et;function vm(r,e,t,n,i,s,o){let a=new Je(0),u,l,d=s===!0?0:1,h=null,p=0,f=null;function m(g){let _=g.isScene===!0?g.background:null;return _&&_.isTexture&&(_=(g.backgroundBlurriness>0?t:e).get(_)),_}function y(g,_){g.getRGB(Xa,Dd(r)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(g,_=1){a.set(g),d=_,y(a,d)},getClearAlpha:function(){return d},setClearAlpha:function(g){d=g,y(a,d)},render:function(g){let _=!1,v=m(g);v===null?y(a,d):v&&v.isColor&&(y(v,1),_=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(g,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===Bo)?(l===void 0&&(l=new _t(new es(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ts(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,E,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(ir)),l.material.toneMapped=vt.getTransfer(v.colorSpace)!==At,h===v&&p===v.version&&f===r.toneMapping||(l.material.needsUpdate=!0,h=v,p=v.version,f=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new _t(new ci(2,2),new vn({name:"BackgroundMaterial",uniforms:ts(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=vt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),h===v&&p===v.version&&f===r.toneMapping||(u.material.needsUpdate=!0,h=v,p=v.version,f=r.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}}}function _m(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,o=!1;function a(_){return r.bindVertexArray(_)}function u(_){return r.deleteVertexArray(_)}function l(_){let v=[],x=[],E=[];for(let F=0;F<t;F++)v[F]=0,x[F]=0,E[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:E,object:_,attributes:{},index:null}}function d(){let _=s.newAttributes;for(let v=0,x=_.length;v<x;v++)_[v]=0}function h(_){p(_,0)}function p(_,v){let x=s.newAttributes,E=s.enabledAttributes,F=s.attributeDivisors;x[_]=1,E[_]===0&&(r.enableVertexAttribArray(_),E[_]=1),F[_]!==v&&(r.vertexAttribDivisor(_,v),F[_]=v)}function f(){let _=s.newAttributes,v=s.enabledAttributes;for(let x=0,E=v.length;x<E;x++)v[x]!==_[x]&&(r.disableVertexAttribArray(x),v[x]=0)}function m(_,v,x,E,F,C,B){B===!0?r.vertexAttribIPointer(_,v,x,F,C):r.vertexAttribPointer(_,v,x,E,F,C)}function y(){g(),o=!0,s!==i&&(s=i,a(s.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(_,v,x,E,F){let C=!1,B=function(V,L,U){let q=U.wireframe===!0,z=n[V.id];z===void 0&&(z={},n[V.id]=z);let Z=z[L.id];Z===void 0&&(Z={},z[L.id]=Z);let W=Z[q];return W===void 0&&(W=l(r.createVertexArray()),Z[q]=W),W}(E,x,v);s!==B&&(s=B,a(s.object)),C=function(V,L,U,q){let z=s.attributes,Z=L.attributes,W=0,K=U.getAttributes();for(let ie in K)if(K[ie].location>=0){let pe=z[ie],he=Z[ie];if(he===void 0&&(ie==="instanceMatrix"&&V.instanceMatrix&&(he=V.instanceMatrix),ie==="instanceColor"&&V.instanceColor&&(he=V.instanceColor)),pe===void 0||pe.attribute!==he||he&&pe.data!==he.data)return!0;W++}return s.attributesNum!==W||s.index!==q}(_,E,x,F),C&&function(V,L,U,q){let z={},Z=L.attributes,W=0,K=U.getAttributes();for(let ie in K)if(K[ie].location>=0){let pe=Z[ie];pe===void 0&&(ie==="instanceMatrix"&&V.instanceMatrix&&(pe=V.instanceMatrix),ie==="instanceColor"&&V.instanceColor&&(pe=V.instanceColor));let he={};he.attribute=pe,pe&&pe.data&&(he.data=pe.data),z[ie]=he,W++}s.attributes=z,s.attributesNum=W,s.index=q}(_,E,x,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,function(V,L,U,q){d();let z=q.attributes,Z=U.getAttributes(),W=L.defaultAttributeValues;for(let K in Z){let ie=Z[K];if(ie.location>=0){let pe=z[K];if(pe===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(pe=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(pe=V.instanceColor)),pe!==void 0){let he=pe.normalized,Ce=pe.itemSize,Pe=e.get(pe);if(Pe===void 0)continue;let de=Pe.buffer,fe=Pe.type,Ae=Pe.bytesPerElement,Me=fe===r.INT||fe===r.UNSIGNED_INT||pe.gpuType===xh;if(pe.isInterleavedBufferAttribute){let ge=pe.data,P=ge.stride,R=pe.offset;if(ge.isInstancedInterleavedBuffer){for(let X=0;X<ie.locationSize;X++)p(ie.location+X,ge.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let X=0;X<ie.locationSize;X++)h(ie.location+X);r.bindBuffer(r.ARRAY_BUFFER,de);for(let X=0;X<ie.locationSize;X++)m(ie.location+X,Ce/ie.locationSize,fe,he,P*Ae,(R+Ce/ie.locationSize*X)*Ae,Me)}else{if(pe.isInstancedBufferAttribute){for(let ge=0;ge<ie.locationSize;ge++)p(ie.location+ge,pe.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ge=0;ge<ie.locationSize;ge++)h(ie.location+ge);r.bindBuffer(r.ARRAY_BUFFER,de);for(let ge=0;ge<ie.locationSize;ge++)m(ie.location+ge,Ce/ie.locationSize,fe,he,Ce*Ae,Ce/ie.locationSize*ge*Ae,Me)}}else if(W!==void 0){let he=W[K];if(he!==void 0)switch(he.length){case 2:r.vertexAttrib2fv(ie.location,he);break;case 3:r.vertexAttrib3fv(ie.location,he);break;case 4:r.vertexAttrib4fv(ie.location,he);break;default:r.vertexAttrib1fv(ie.location,he)}}}}f()}(_,v,x,E),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))},reset:y,resetDefaultState:g,dispose:function(){y();for(let _ in n){let v=n[_];for(let x in v){let E=v[x];for(let F in E)u(E[F].object),delete E[F];delete v[x]}delete n[_]}},releaseStatesOfGeometry:function(_){if(n[_.id]===void 0)return;let v=n[_.id];for(let x in v){let E=v[x];for(let F in E)u(E[F].object),delete E[F];delete v[x]}delete n[_.id]},releaseStatesOfProgram:function(_){for(let v in n){let x=n[v];if(x[_.id]===void 0)continue;let E=x[_.id];for(let F in E)u(E[F].object),delete E[F];delete x[_.id]}},initAttributes:d,enableAttribute:h,disableUnusedAttributes:f}}function ym(r,e,t){let n;function i(s,o,a){a!==0&&(r.drawArraysInstanced(n,s,o,a),t.update(o,n,a))}this.setMode=function(s){n=s},this.render=function(s,o){r.drawArrays(n,s,o),t.update(o,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,o,0,a);let u=0;for(let l=0;l<a;l++)u+=o[l];t.update(u,n,1)},this.renderMultiDrawInstances=function(s,o,a,u){if(a===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let d=0;d<s.length;d++)i(s[d],o[d],u[d]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,o,0,u,0,a);let d=0;for(let h=0;h<a;h++)d+=o[h]*u[h];t.update(d,n,1)}}}function xm(r,e,t,n){let i;function s(p){if(p==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let u=t.logarithmicDepthBuffer===!0,l=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),h=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(p){return p===li||n.convert(p)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let f=p===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Vi&&n.convert(p)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==oi&&!f)},precision:o,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:h,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Mm(r){let e=this,t=null,n=0,i=!1,s=!1,o=new yi,a=new ot,u={value:null,needsUpdate:!1};function l(d,h,p,f){let m=d!==null?d.length:0,y=null;if(m!==0){if(y=u.value,f!==!0||y===null){let g=p+4*m,_=h.matrixWorldInverse;a.getNormalMatrix(_),(y===null||y.length<g)&&(y=new Float32Array(g));for(let v=0,x=p;v!==m;++v,x+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(y,x),y[x+3]=o.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=l(d,h,0)},this.setState=function(d,h,p){let f=d.clippingPlanes,m=d.clipIntersection,y=d.clipShadows,g=r.get(d);if(!i||f===null||f.length===0||s&&!y)s?l(null):function(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let _=s?0:n,v=4*_,x=g.clippingState||null;u.value=x,x=l(f,h,v,p);for(let E=0;E!==v;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}}}function Sm(r){let e=new WeakMap;function t(i,s){return s===Kl?i.mapping=Zr:s===$l&&(i.mapping=Jr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Kl||s===$l){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let a=new Dc(o.height);return a.fromEquirectangularTexture(r,i),e.set(i,a),i.addEventListener("dispose",n),t(a.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var So=class extends na{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,u=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=d*this.view.offsetY,u=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=[.125,.215,.35,.446,.526,.582],ks=20,Dl=new So,Du=new Je,Ul=null,Nl=0,Ol=0,Bl=!1,sr=(1+Math.sqrt(5))/2,Br=1/sr,Uu=[new T(-sr,Br,0),new T(sr,Br,0),new T(-Br,0,sr),new T(Br,0,sr),new T(0,sr,-Br),new T(0,sr,Br),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],is=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ul,Nl,Ol),this._renderer.xr.enabled=Bl,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:va,format:li,colorSpace:us,depthBuffer:!1},i=Nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],u=[],l=[],d=o,h=o-4+1+Iu.length;for(let p=0;p<h;p++){let f=Math.pow(2,d);u.push(f);let m=1/f;p>o-4?m=Iu[p-o+4-1]:p===0&&(m=0),l.push(m);let y=1/(f-2),g=-y,_=1+y,v=[g,g,_,g,_,_,g,g,_,_,g,_],x=6,E=6,F=3,C=2,B=1,V=new Float32Array(F*E*x),L=new Float32Array(C*E*x),U=new Float32Array(B*E*x);for(let z=0;z<x;z++){let Z=z%3*2/3-1,W=z>2?0:-1,K=[Z,W,0,Z+2/3,W,0,Z+2/3,W+1,0,Z,W,0,Z+2/3,W+1,0,Z,W+1,0];V.set(K,F*E*z),L.set(v,C*E*z);let ie=[z,z,z,z,z,z];U.set(ie,B*E*z)}let q=new Ct;q.setAttribute("position",new zt(V,F)),q.setAttribute("uv",new zt(L,C)),q.setAttribute("faceIndex",new zt(U,B)),a.push(q),d>4&&d--}return{lodPlanes:a,sizeLods:u,sigmas:l}}(s)),this._blurMaterial=function(o,a,u){let l=new Float32Array(ks),d=new T(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/u,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:d}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Dl)}_sceneToCubeUV(e,t,n,i){let s=new hn(90,1,t,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],u=this._renderer,l=u.autoClear,d=u.toneMapping;u.getClearColor(Du),u.toneMapping=0,u.autoClear=!1;let h=new In({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new _t(new es,h),f=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,f=!0):(h.color.copy(Du),f=!0);for(let y=0;y<6;y++){let g=y%3;g===0?(s.up.set(0,o[y],0),s.lookAt(a[y],0,0)):g===1?(s.up.set(0,0,o[y]),s.lookAt(0,a[y],0)):(s.up.set(0,o[y],0),s.lookAt(0,0,a[y]));let _=this._cubeSize;ja(i,g*_,y>2?_:0,_,_),u.setRenderTarget(i),f&&u.render(p,s),u.render(e,s)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Zr||e.mapping===Jr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;ja(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,Dl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uu[(i-s-1)%Uu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=new _t(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,m=s/f,y=isFinite(s)?1+Math.floor(3*m):ks;y>ks&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let g=[],_=0;for(let E=0;E<ks;++E){let F=E/m,C=Math.exp(-F*F/2);g.push(C),E===0?_+=C:E<y&&(_+=2*C)}for(let E=0;E<g.length;E++)g[E]=g[E]/_;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=f,h.mipInt.value=v-n;let x=this._sizeLods[i];ja(t,3*x*(i>v-4?i-v+4:0),4*(this._cubeSize-x),3*x,2*x),u.setRenderTarget(t),u.render(d,Dl)}};function Nu(r,e,t){let n=new bi(r,e,t);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ou(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function Em(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,o=s===Kl||s===$l,a=s===Zr||s===Jr;if(o||a){let u=e.get(i),l=u!==void 0?u.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new is(r)),u=o?t.fromEquirectangular(i,u):t.fromCubemap(i,u),u.texture.pmremVersion=i.pmremVersion,e.set(i,u),u.texture;if(u!==void 0)return u.texture;{let d=i.image;return o&&d&&d.height>0||a&&d&&function(h){let p=0,f=6;for(let m=0;m<f;m++)h[m]!==void 0&&p++;return p===f}(d)?(t===null&&(t=new is(r)),u=o?t.fromEquirectangular(i):t.fromCubemap(i),u.texture.pmremVersion=i.pmremVersion,e.set(i,u),i.addEventListener("dispose",n),u.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function bm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wm(r,e,t,n){let i={},s=new WeakMap;function o(u){let l=u.target;l.index!==null&&e.remove(l.index);for(let h in l.attributes)e.remove(l.attributes[h]);for(let h in l.morphAttributes){let p=l.morphAttributes[h];for(let f=0,m=p.length;f<m;f++)e.remove(p[f])}l.removeEventListener("dispose",o),delete i[l.id];let d=s.get(l);d&&(e.remove(d),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(u){let l=[],d=u.index,h=u.attributes.position,p=0;if(d!==null){let y=d.array;p=d.version;for(let g=0,_=y.length;g<_;g+=3){let v=y[g+0],x=y[g+1],E=y[g+2];l.push(v,x,x,E,E,v)}}else{if(h===void 0)return;{let y=h.array;p=h.version;for(let g=0,_=y.length/3-1;g<_;g+=3){let v=g+0,x=g+1,E=g+2;l.push(v,x,x,E,E,v)}}}let f=new(Ld(l)?xo:yo)(l,1);f.version=p;let m=s.get(u);m&&e.remove(m),s.set(u,f)}return{get:function(u,l){return i[l.id]===!0||(l.addEventListener("dispose",o),i[l.id]=!0,t.memory.geometries++),l},update:function(u){let l=u.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let h in d){let p=d[h];for(let f=0,m=p.length;f<m;f++)e.update(p[f],r.ARRAY_BUFFER)}},getWireframeAttribute:function(u){let l=s.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&a(u)}else a(u);return s.get(u)}}}function Tm(r,e,t){let n,i,s;function o(a,u,l){l!==0&&(r.drawElementsInstanced(n,u,i,a*s,l),t.update(u,n,l))}this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,s=a.bytesPerElement},this.render=function(a,u){r.drawElements(n,u,i,a*s),t.update(u,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,i,a,0,l);let d=0;for(let h=0;h<l;h++)d+=u[h];t.update(d,n,1)},this.renderMultiDrawInstances=function(a,u,l,d){if(l===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<a.length;p++)o(a[p]/s,u[p],d[p]);else{h.multiDrawElementsInstancedWEBGL(n,u,0,i,a,0,d,0,l);let p=0;for(let f=0;f<l;f++)p+=u[f]*d[f];t.update(p,n,1)}}}function Am(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Rm(r,e,t){let n=new WeakMap,i=new mt;return{update:function(s,o,a){let u=s.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,h=n.get(o);if(h===void 0||h.count!==d){let V=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",V)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),m===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let F=new Float32Array(x*E*4*d),C=new _o(F,x,E,d);C.type=oi,C.needsUpdate=!0;let B=4*v;for(let L=0;L<d;L++){let U=y[L],q=g[L],z=_[L],Z=x*E*4*L;for(let W=0;W<U.count;W++){let K=W*B;p===!0&&(i.fromBufferAttribute(U,W),F[Z+K+0]=i.x,F[Z+K+1]=i.y,F[Z+K+2]=i.z,F[Z+K+3]=0),f===!0&&(i.fromBufferAttribute(q,W),F[Z+K+4]=i.x,F[Z+K+5]=i.y,F[Z+K+6]=i.z,F[Z+K+7]=0),m===!0&&(i.fromBufferAttribute(z,W),F[Z+K+8]=i.x,F[Z+K+9]=i.y,F[Z+K+10]=i.z,F[Z+K+11]=z.itemSize===4?i.w:1)}}h={count:d,texture:C,size:new ve(x,E)},n.set(o,h),o.addEventListener("dispose",V)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let m=0;m<u.length;m++)p+=u[m];let f=o.morphTargetsRelative?1:1-p;a.getUniforms().setValue(r,"morphTargetBaseInfluence",f),a.getUniforms().setValue(r,"morphTargetInfluences",u)}a.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}}}function Cm(r,e,t,n){let i=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,u=o.geometry,l=e.get(o,u);if(i.get(l)!==a&&(e.update(l),i.set(l,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),i.get(o)!==a&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),i.set(o,a))),o.isSkinnedMesh){let d=o.skeleton;i.get(d)!==a&&(d.update(),i.set(d,a))}return l},dispose:function(){i=new WeakMap}}}var Eo=class extends xn{constructor(e,t,n,i,s,o,a,u,l,d=1026){if(d!==ea&&d!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ea&&(n=cr),n===void 0&&d===$r&&(n=Kr),super(null,i,s,o,a,u,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ti,this.minFilter=u!==void 0?u:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nd=new xn,zu=new Eo(1,1),Od=new _o,Bd=new Lc,zd=new Mo,ku=[],Hu=[],Vu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function ds(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=ku[i];if(s===void 0&&(s=new Float32Array(i),ku[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ko(r,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Fm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Pm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),qt(t,e)}}function Lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),qt(t,e)}}function Im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),qt(t,e)}}function Dm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Wu.set(n),r.uniformMatrix2fv(this.addr,!1,Wu),qt(t,n)}}function Um(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Gu.set(n),r.uniformMatrix3fv(this.addr,!1,Gu),qt(t,n)}}function Nm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;Vu.set(n),r.uniformMatrix4fv(this.addr,!1,Vu),qt(t,n)}}function Om(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Bm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),qt(t,e)}}function zm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),qt(t,e)}}function km(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),qt(t,e)}}function Hm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Vm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),qt(t,e)}}function Gm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),qt(t,e)}}function Wm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),qt(t,e)}}function Xm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(zu.compareFunction=515,s=zu):s=Nd,t.setTexture2D(e||s,i)}function jm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Bd,i)}function qm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zd,i)}function Ym(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Od,i)}function Zm(r,e){r.uniform1fv(this.addr,e)}function Jm(r,e){let t=ds(e,this.size,2);r.uniform2fv(this.addr,t)}function Km(r,e){let t=ds(e,this.size,3);r.uniform3fv(this.addr,t)}function $m(r,e){let t=ds(e,this.size,4);r.uniform4fv(this.addr,t)}function Qm(r,e){let t=ds(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ef(r,e){let t=ds(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function tf(r,e){let t=ds(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function nf(r,e){r.uniform1iv(this.addr,e)}function rf(r,e){r.uniform2iv(this.addr,e)}function sf(r,e){r.uniform3iv(this.addr,e)}function af(r,e){r.uniform4iv(this.addr,e)}function of(r,e){r.uniform1uiv(this.addr,e)}function lf(r,e){r.uniform2uiv(this.addr,e)}function cf(r,e){r.uniform3uiv(this.addr,e)}function hf(r,e){r.uniform4uiv(this.addr,e)}function uf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Nd,s[o])}function df(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Bd,s[o])}function pf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zd,s[o])}function mf(r,e,t){let n=this.cache,i=e.length,s=ko(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Od,s[o])}var Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return Fm;case 35664:return Pm;case 35665:return Lm;case 35666:return Im;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Hm;case 36294:return Vm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}(t.type)}},Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return $m;case 35674:return Qm;case 35675:return ef;case 35676:return tf;case 5124:case 35670:return nf;case 35667:case 35671:return rf;case 35668:case 35672:return sf;case 35669:case 35673:return af;case 5125:return of;case 36294:return lf;case 36295:return cf;case 36296:return hf;case 35678:case 36198:case 36298:case 36306:case 35682:return uf;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return mf}}(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Xu(r,e){r.seq.push(e),r.map[e.id]=e}function ff(r,e,t){let n=r.name,i=n.length;for(zl.lastIndex=0;;){let s=zl.exec(n),o=zl.lastIndex,a=s[1],u=s[2]==="]",l=s[3];if(u&&(a|=0),l===void 0||l==="["&&o+2===i){Xu(t,l===void 0?new Uc(a,r,e):new Nc(a,r,e));break}{let d=t.map[a];d===void 0&&(d=new Oc(a),Xu(t,d)),t=d}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);ff(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function ju(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var gf=0,qu=new ot;function Yu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(a,u){let l=a.split(`
`),d=[],h=Math.max(u-6,0),p=Math.min(u+6,l.length);for(let f=h;f<p;f++){let m=f+1;d.push(`${m===u?">":" "} ${m}: ${l[f]}`)}return d.join(`
`)}(r.getShaderSource(e),o)}return i}function vf(r,e){let t=function(n){vt._getMatrix(qu,vt.workingColorSpace,n);let i=`mat3( ${qu.elements.map(s=>s.toFixed(4))} )`;switch(vt.getTransfer(n)){case zo:return[i,"LinearTransferOETF"];case At:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _f(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qa=new T;function yf(){return vt.getLuminanceCoefficients(qa),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${qa.x.toFixed(4)}, ${qa.y.toFixed(4)}, ${qa.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hs(r){return r!==""}function Zu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ju(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(r){return r.replace(xf,Sf)}var Mf=new Map;function Sf(r,e){let t=ct[e];if(t===void 0){let n=Mf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Bc(t)}var Ef=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(r){return r.replace(Ef,bf)}function bf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $u(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wf(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,u=function(q){let z="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===1?z="SHADOWMAP_TYPE_PCF":q.shadowMapType===2?z="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===3&&(z="SHADOWMAP_TYPE_VSM"),z}(t),l=function(q){let z="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case Zr:case Jr:z="ENVMAP_TYPE_CUBE";break;case Bo:z="ENVMAP_TYPE_CUBE_UV"}return z}(t),d=function(q){let z="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===Jr&&(z="ENVMAP_MODE_REFRACTION"),z}(t),h=function(q){let z="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case 0:z="ENVMAP_BLENDING_MULTIPLY";break;case 1:z="ENVMAP_BLENDING_MIX";break;case 2:z="ENVMAP_BLENDING_ADD"}return z}(t),p=function(q){let z=q.envMapCubeUVHeight;if(z===null)return null;let Z=Math.log2(z)-2,W=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:W,maxMip:Z}}(t),f=function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}(t),m=function(q){let z=[];for(let Z in q){let W=q[Z];W!==!1&&z.push("#define "+Z+" "+W)}return z.join(`
`)}(s),y=i.createProgram(),g,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),_.length>0&&(_+=`
`)):(g=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),_=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ct.tonemapping_pars_fragment:"",t.toneMapping!==0?_f("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,vf("linearToOutputTexel",t.outputColorSpace),yf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=Bc(o),o=Zu(o,t),o=Ju(o,t),a=Bc(a),a=Zu(a,t),a=Ju(a,t),o=Ku(o),a=Ku(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=v+g+o,E=v+_+a,F=ju(i,i.VERTEX_SHADER,x),C=ju(i,i.FRAGMENT_SHADER,E);function B(q){if(r.debug.checkShaderErrors){let z=i.getProgramInfoLog(y).trim(),Z=i.getShaderInfoLog(F).trim(),W=i.getShaderInfoLog(C).trim(),K=!0,ie=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,F,C);else{let pe=Yu(i,F,"vertex"),he=Yu(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+z+`
`+pe+`
`+he)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):Z!==""&&W!==""||(ie=!1);ie&&(q.diagnostics={runnable:K,programLog:z,vertexShader:{log:Z,prefix:g},fragmentShader:{log:W,prefix:_}})}i.deleteShader(F),i.deleteShader(C),V=new Yr(i,y),L=function(z,Z){let W={},K=z.getProgramParameter(Z,z.ACTIVE_ATTRIBUTES);for(let ie=0;ie<K;ie++){let pe=z.getActiveAttrib(Z,ie),he=pe.name,Ce=1;pe.type===z.FLOAT_MAT2&&(Ce=2),pe.type===z.FLOAT_MAT3&&(Ce=3),pe.type===z.FLOAT_MAT4&&(Ce=4),W[he]={type:pe.type,location:z.getAttribLocation(Z,he),locationSize:Ce}}return W}(i,y)}let V,L;i.attachShader(y,F),i.attachShader(y,C),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y),this.getUniforms=function(){return V===void 0&&B(this),V},this.getAttributes=function(){return L===void 0&&B(this),L};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(y,37297)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gf++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=C,this}var Tf=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=Tf++,this.code=e,this.usedTimes=0}};function Af(r,e,t,n,i,s,o){let a=new ta,u=new zc,l=new Set,d=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return l.add(g),g===0?"uv":`uv${g}`}return{getParameters:function(g,_,v,x,E){let F=x.fog,C=E.geometry,B=g.isMeshStandardMaterial?x.environment:null,V=(g.isMeshStandardMaterial?t:e).get(g.envMap||B),L=V&&V.mapping===Bo?V.image.height:null,U=m[g.type];g.precision!==null&&(f=i.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,z=q!==void 0?q.length:0,Z,W,K,ie,pe=0;if(C.morphAttributes.position!==void 0&&(pe=1),C.morphAttributes.normal!==void 0&&(pe=2),C.morphAttributes.color!==void 0&&(pe=3),U){let Re=si[U];Z=Re.vertexShader,W=Re.fragmentShader}else Z=g.vertexShader,W=g.fragmentShader,u.update(g),K=u.getVertexShaderID(g),ie=u.getFragmentShaderID(g);let he=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),Pe=E.isInstancedMesh===!0,de=E.isBatchedMesh===!0,fe=!!g.map,Ae=!!g.matcap,Me=!!V,ge=!!g.aoMap,P=!!g.lightMap,R=!!g.bumpMap,X=!!g.normalMap,G=!!g.displacementMap,D=!!g.emissiveMap,k=!!g.metalnessMap,w=!!g.roughnessMap,O=g.anisotropy>0,Y=g.clearcoat>0,ue=g.dispersion>0,j=g.iridescence>0,le=g.sheen>0,ae=g.transmission>0,oe=O&&!!g.anisotropyMap,be=Y&&!!g.clearcoatMap,Te=Y&&!!g.clearcoatNormalMap,Ne=Y&&!!g.clearcoatRoughnessMap,Ve=j&&!!g.iridescenceMap,it=j&&!!g.iridescenceThicknessMap,st=le&&!!g.sheenColorMap,De=le&&!!g.sheenRoughnessMap,je=!!g.specularMap,xt=!!g.specularColorMap,Mt=!!g.specularIntensityMap,Ue=ae&&!!g.transmissionMap,tt=ae&&!!g.thicknessMap,ht=!!g.gradientMap,wn=!!g.alphaMap,Xn=g.alphaTest>0,Q=!!g.alphaHash,te=!!g.extensions,ce=0;g.toneMapped&&(he!==null&&he.isXRRenderTarget!==!0||(ce=r.toneMapping));let I={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:W,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:ie,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:de,batchingColor:de&&E._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&E.instanceColor!==null,instancingMorph:Pe&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:he===null?r.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:us,alphaToCoverage:!!g.alphaToCoverage,map:fe,matcap:Ae,envMap:Me,envMapMode:Me&&V.mapping,envMapCubeUVHeight:L,aoMap:ge,lightMap:P,bumpMap:R,normalMap:X,displacementMap:p&&G,emissiveMap:D,normalMapObjectSpace:X&&g.normalMapType===1,normalMapTangentSpace:X&&g.normalMapType===0,metalnessMap:k,roughnessMap:w,anisotropy:O,anisotropyMap:oe,clearcoat:Y,clearcoatMap:be,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ne,dispersion:ue,iridescence:j,iridescenceMap:Ve,iridescenceThicknessMap:it,sheen:le,sheenColorMap:st,sheenRoughnessMap:De,specularMap:je,specularColorMap:xt,specularIntensityMap:Mt,transmission:ae,transmissionMap:Ue,thicknessMap:tt,gradientMap:ht,opaque:g.transparent===!1&&g.blending===1&&g.alphaToCoverage===!1,alphaMap:wn,alphaTest:Xn,alphaHash:Q,combine:g.combine,mapUv:fe&&y(g.map.channel),aoMapUv:ge&&y(g.aoMap.channel),lightMapUv:P&&y(g.lightMap.channel),bumpMapUv:R&&y(g.bumpMap.channel),normalMapUv:X&&y(g.normalMap.channel),displacementMapUv:G&&y(g.displacementMap.channel),emissiveMapUv:D&&y(g.emissiveMap.channel),metalnessMapUv:k&&y(g.metalnessMap.channel),roughnessMapUv:w&&y(g.roughnessMap.channel),anisotropyMapUv:oe&&y(g.anisotropyMap.channel),clearcoatMapUv:be&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:Te&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:it&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:st&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(g.sheenRoughnessMap.channel),specularMapUv:je&&y(g.specularMap.channel),specularColorMapUv:xt&&y(g.specularColorMap.channel),specularIntensityMapUv:Mt&&y(g.specularIntensityMap.channel),transmissionMapUv:Ue&&y(g.transmissionMap.channel),thicknessMapUv:tt&&y(g.thicknessMap.channel),alphaMapUv:wn&&y(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(X||O),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(fe||wn),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:E.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:fe&&g.map.isVideoTexture===!0&&vt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:D&&g.emissiveMap.isVideoTexture===!0&&vt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===1,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:te&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&g.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return I.vertexUv1s=l.has(1),I.vertexUv2s=l.has(2),I.vertexUv3s=l.has(3),l.clear(),I},getProgramCacheKey:function(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let v in g.defines)_.push(v),_.push(g.defines[v]);return g.isRawShaderMaterial===!1&&(function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}(_,g),function(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}(_,g),_.push(r.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()},getUniforms:function(g){let _=m[g.type],v;if(_){let x=si[_];v=dm.clone(x.uniforms)}else v=g.uniforms;return v},acquireProgram:function(g,_){let v;for(let x=0,E=d.length;x<E;x++){let F=d[x];if(F.cacheKey===_){v=F,++v.usedTimes;break}}return v===void 0&&(v=new wf(r,_,g,s),d.push(v)),v},releaseProgram:function(g){if(--g.usedTimes==0){let _=d.indexOf(g);d[_]=d[d.length-1],d.pop(),g.destroy()}},releaseShaderCache:function(g){u.remove(g)},programs:d,dispose:function(){u.dispose()}}}function Rf(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Cf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Qu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ed(){let r=[],e=0,t=[],n=[],i=[];function s(o,a,u,l,d,h){let p=r[e];return p===void 0?(p={id:o.id,object:o,geometry:a,material:u,groupOrder:l,renderOrder:o.renderOrder,z:d,group:h},r[e]=p):(p.id=o.id,p.object=o,p.geometry=a,p.material=u,p.groupOrder=l,p.renderOrder=o.renderOrder,p.z=d,p.group=h),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,a,u,l,d,h){let p=s(o,a,u,l,d,h);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):t.push(p)},unshift:function(o,a,u,l,d,h){let p=s(o,a,u,l,d,h);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,a=r.length;o<a;o++){let u=r[o];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}},sort:function(o,a){t.length>1&&t.sort(o||Cf),n.length>1&&n.sort(a||Qu),i.length>1&&i.sort(a||Qu)}}}function Ff(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new ed,r.set(e,[i])):t>=n.length?(i=new ed,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function Pf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Je};break;case"SpotLight":t={position:new T,direction:new T,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new T,halfWidth:new T,halfHeight:new T}}return r[e.id]=t,t}}}var Lf=0;function If(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Df(r){let e=new Pf,t=function(){let a={};return{get:function(u){if(a[u.id]!==void 0)return a[u.id];let l;switch(u.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3}}return a[u.id]=l,l}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new T);let i=new T,s=new et,o=new et;return{setup:function(a){let u=0,l=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let h=0,p=0,f=0,m=0,y=0,g=0,_=0,v=0,x=0,E=0,F=0;a.sort(If);for(let B=0,V=a.length;B<V;B++){let L=a[B],U=L.color,q=L.intensity,z=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*q,l+=U.g*q,d+=U.b*q;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],q);F++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.directionalShadow[h]=ie,n.directionalShadowMap[h]=Z,n.directionalShadowMatrix[h]=L.shadow.matrix,g++}n.directional[h]=W,h++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(U).multiplyScalar(q),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[f]=W;let K=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,K.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[f]=K.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.spotShadow[f]=ie,n.spotShadowMap[f]=Z,v++}f++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(U).multiplyScalar(q),W.halfWidth.set(.5*L.width,0,0),W.halfHeight.set(0,.5*L.height,0),n.rectArea[m]=W,m++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=W,p++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(q),W.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[y]=W,y++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=l,n.ambient[2]=d;let C=n.hash;C.directionalLength===h&&C.pointLength===p&&C.spotLength===f&&C.rectAreaLength===m&&C.hemiLength===y&&C.numDirectionalShadows===g&&C.numPointShadows===_&&C.numSpotShadows===v&&C.numSpotMaps===x&&C.numLightProbes===F||(n.directional.length=h,n.spot.length=f,n.rectArea.length=m,n.point.length=p,n.hemi.length=y,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=F,C.directionalLength=h,C.pointLength=p,C.spotLength=f,C.rectAreaLength=m,C.hemiLength=y,C.numDirectionalShadows=g,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=x,C.numLightProbes=F,n.version=Lf++)},setupView:function(a,u){let l=0,d=0,h=0,p=0,f=0,m=u.matrixWorldInverse;for(let y=0,g=a.length;y<g;y++){let _=a[y];if(_.isDirectionalLight){let v=n.directional[l];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),l++}else if(_.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[f];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),f++}}},state:n}}function td(r){let e=new Df(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Uf(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new td(r),e.set(t,[s])):n>=i.length?(s=new td(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Hc=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nf(r,e,t){let n=new ns,i=new ve,s=new ve,o=new mt,a=new Hc({depthPacking:3201}),u=new Vc,l={},d=t.maxTextureSize,h={[yp]:1,[fa]:0,[hi]:2},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _t(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function v(C,B){let V=e.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new bi(i.x,i.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(B,null,V,p,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(B,null,V,f,y,null)}function x(C,B,V,L){let U=null,q=V.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(q!==void 0)U=q;else if(U=V.isPointLight===!0?u:a,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let z=U.uuid,Z=B.uuid,W=l[z];W===void 0&&(W={},l[z]=W);let K=W[Z];K===void 0&&(K=U.clone(),W[Z]=K,B.addEventListener("dispose",F)),U=K}return U.visible=B.visible,U.wireframe=B.wireframe,U.side=L===3?B.shadowSide!==null?B.shadowSide:B.side:B.shadowSide!==null?B.shadowSide:h[B.side],U.alphaMap=B.alphaMap,U.alphaTest=B.alphaTest,U.map=B.map,U.clipShadows=B.clipShadows,U.clippingPlanes=B.clippingPlanes,U.clipIntersection=B.clipIntersection,U.displacementMap=B.displacementMap,U.displacementScale=B.displacementScale,U.displacementBias=B.displacementBias,U.wireframeLinewidth=B.wireframeLinewidth,U.linewidth=B.linewidth,V.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=V),U}function E(C,B,V,L,U){if(C.visible===!1)return;if(C.layers.test(B.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&U===3)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld);let z=e.update(C),Z=C.material;if(Array.isArray(Z)){let W=z.groups;for(let K=0,ie=W.length;K<ie;K++){let pe=W[K],he=Z[pe.materialIndex];if(he&&he.visible){let Ce=x(C,he,L,U);C.onBeforeShadow(r,C,B,V,z,Ce,pe),r.renderBufferDirect(V,null,z,Ce,C,pe),C.onAfterShadow(r,C,B,V,z,Ce,pe)}}}else if(Z.visible){let W=x(C,Z,L,U);C.onBeforeShadow(r,C,B,V,z,W,null),r.renderBufferDirect(V,null,z,W,C,null),C.onAfterShadow(r,C,B,V,z,W,null)}}let q=C.children;for(let z=0,Z=q.length;z<Z;z++)E(q[z],B,V,L,U)}function F(C){C.target.removeEventListener("dispose",F);for(let B in l){let V=l[B],L=C.target.uuid;L in V&&(V[L].dispose(),delete V[L])}}this.render=function(C,B,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let L=r.getRenderTarget(),U=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),z=r.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Z=_!==3&&this.type===3,W=_===3&&this.type!==3;for(let K=0,ie=C.length;K<ie;K++){let pe=C[K],he=pe.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;i.copy(he.mapSize);let Ce=he.getFrameExtents();if(i.multiply(Ce),s.copy(he.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/Ce.x),i.x=s.x*Ce.x,he.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/Ce.y),i.y=s.y*Ce.y,he.mapSize.y=s.y)),he.map===null||Z===!0||W===!0){let de=this.type!==3?{minFilter:ti,magFilter:ti}:{};he.map!==null&&he.map.dispose(),he.map=new bi(i.x,i.y,de),he.map.texture.name=pe.name+".shadowMap",he.camera.updateProjectionMatrix()}r.setRenderTarget(he.map),r.clear();let Pe=he.getViewportCount();for(let de=0;de<Pe;de++){let fe=he.getViewport(de);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),z.viewport(o),he.updateMatrices(pe,de),n=he.getFrustum(),E(B,V,he.camera,pe,this.type)}he.isPointLightShadow!==!0&&this.type===3&&v(he,V),he.needsUpdate=!1}_=this.type,g.needsUpdate=!1,r.setRenderTarget(L,U,q)}}var Of={[Up]:1,[Op]:6,[zp]:7,[Bp]:5,[Np]:0,[Hp]:2,[Vp]:4,[kp]:3};function Bf(r,e){let t=new function(){let w=!1,O=new mt,Y=null,ue=new mt(0,0,0,0);return{setMask:function(j){Y===j||w||(r.colorMask(j,j,j,j),Y=j)},setLocked:function(j){w=j},setClear:function(j,le,ae,oe,be){be===!0&&(j*=oe,le*=oe,ae*=oe),O.set(j,le,ae,oe),ue.equals(O)===!1&&(r.clearColor(j,le,ae,oe),ue.copy(O))},reset:function(){w=!1,Y=null,ue.set(-1,0,0,0)}}},n=new function(){let w=!1,O=!1,Y=null,ue=null,j=null;return{setReversed:function(le){if(O!==le){let ae=e.get("EXT_clip_control");O?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let oe=j;j=null,this.setClear(oe)}O=le},getReversed:function(){return O},setTest:function(le){le?Me(r.DEPTH_TEST):ge(r.DEPTH_TEST)},setMask:function(le){Y===le||w||(r.depthMask(le),Y=le)},setFunc:function(le){if(O&&(le=Of[le]),ue!==le){switch(le){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}ue=le}},setLocked:function(le){w=le},setClear:function(le){j!==le&&(O&&(le=1-le),r.clearDepth(le),j=le)},reset:function(){w=!1,Y=null,ue=null,j=null,O=!1}}},i=new function(){let w=!1,O=null,Y=null,ue=null,j=null,le=null,ae=null,oe=null,be=null;return{setTest:function(Te){w||(Te?Me(r.STENCIL_TEST):ge(r.STENCIL_TEST))},setMask:function(Te){O===Te||w||(r.stencilMask(Te),O=Te)},setFunc:function(Te,Ne,Ve){Y===Te&&ue===Ne&&j===Ve||(r.stencilFunc(Te,Ne,Ve),Y=Te,ue=Ne,j=Ve)},setOp:function(Te,Ne,Ve){le===Te&&ae===Ne&&oe===Ve||(r.stencilOp(Te,Ne,Ve),le=Te,ae=Ne,oe=Ve)},setLocked:function(Te){w=Te},setClear:function(Te){be!==Te&&(r.clearStencil(Te),be=Te)},reset:function(){w=!1,O=null,Y=null,ue=null,j=null,le=null,ae=null,oe=null,be=null}}},s=new WeakMap,o=new WeakMap,a={},u={},l=new WeakMap,d=[],h=null,p=!1,f=null,m=null,y=null,g=null,_=null,v=null,x=null,E=new Je(0,0,0),F=0,C=!1,B=null,V=null,L=null,U=null,q=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,W=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=W>=1):K.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=W>=2);let ie=null,pe={},he=r.getParameter(r.SCISSOR_BOX),Ce=r.getParameter(r.VIEWPORT),Pe=new mt().fromArray(he),de=new mt().fromArray(Ce);function fe(w,O,Y,ue){let j=new Uint8Array(4),le=r.createTexture();r.bindTexture(w,le),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<Y;ae++)w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY?r.texImage3D(O,0,r.RGBA,1,1,ue,0,r.RGBA,r.UNSIGNED_BYTE,j):r.texImage2D(O+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,j);return le}let Ae={};function Me(w){a[w]!==!0&&(r.enable(w),a[w]=!0)}function ge(w){a[w]!==!1&&(r.disable(w),a[w]=!1)}Ae[r.TEXTURE_2D]=fe(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=fe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=fe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=fe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Me(r.DEPTH_TEST),n.setFunc(3),G(!1),D(1),Me(r.CULL_FACE),X(0);let P={[ar]:r.FUNC_ADD,[xp]:r.FUNC_SUBTRACT,[Mp]:r.FUNC_REVERSE_SUBTRACT};P[103]=r.MIN,P[104]=r.MAX;let R={[Sp]:r.ZERO,[Ep]:r.ONE,[bp]:r.SRC_COLOR,[Zl]:r.SRC_ALPHA,[Fp]:r.SRC_ALPHA_SATURATE,[Rp]:r.DST_COLOR,[Tp]:r.DST_ALPHA,[wp]:r.ONE_MINUS_SRC_COLOR,[Jl]:r.ONE_MINUS_SRC_ALPHA,[Cp]:r.ONE_MINUS_DST_COLOR,[Ap]:r.ONE_MINUS_DST_ALPHA,[Pp]:r.CONSTANT_COLOR,[Lp]:r.ONE_MINUS_CONSTANT_COLOR,[Ip]:r.CONSTANT_ALPHA,[Dp]:r.ONE_MINUS_CONSTANT_ALPHA};function X(w,O,Y,ue,j,le,ae,oe,be,Te){if(w!==0){if(p===!1&&(Me(r.BLEND),p=!0),w===5)j=j||O,le=le||Y,ae=ae||ue,O===m&&j===_||(r.blendEquationSeparate(P[O],P[j]),m=O,_=j),Y===y&&ue===g&&le===v&&ae===x||(r.blendFuncSeparate(R[Y],R[ue],R[le],R[ae]),y=Y,g=ue,v=le,x=ae),oe.equals(E)!==!1&&be===F||(r.blendColor(oe.r,oe.g,oe.b,be),E.copy(oe),F=be),f=w,C=!1;else if(w!==f||Te!==C){if(m===ar&&_===ar||(r.blendEquation(r.FUNC_ADD),m=ar,_=ar),Te)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}y=null,g=null,v=null,x=null,E.set(0,0,0),F=0,f=w,C=Te}}else p===!0&&(ge(r.BLEND),p=!1)}function G(w){B!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),B=w)}function D(w){w!==0?(Me(r.CULL_FACE),w!==V&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ge(r.CULL_FACE),V=w}function k(w,O,Y){w?(Me(r.POLYGON_OFFSET_FILL),U===O&&q===Y||(r.polygonOffset(O,Y),U=O,q=Y)):ge(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:Me,disable:ge,bindFramebuffer:function(w,O){return u[w]!==O&&(r.bindFramebuffer(w,O),u[w]=O,w===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=O),w===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(w,O){let Y=d,ue=!1;if(w){Y=l.get(O),Y===void 0&&(Y=[],l.set(O,Y));let j=w.textures;if(Y.length!==j.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let le=0,ae=j.length;le<ae;le++)Y[le]=r.COLOR_ATTACHMENT0+le;Y.length=j.length,ue=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,ue=!0);ue&&r.drawBuffers(Y)},useProgram:function(w){return h!==w&&(r.useProgram(w),h=w,!0)},setBlending:X,setMaterial:function(w,O){w.side===2?ge(r.CULL_FACE):Me(r.CULL_FACE);let Y=w.side===1;O&&(Y=!Y),G(Y),w.blending===1&&w.transparent===!1?X(0):X(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let ue=w.stencilWrite;i.setTest(ue),ue&&(i.setMask(w.stencilWriteMask),i.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),i.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),k(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Me(r.SAMPLE_ALPHA_TO_COVERAGE):ge(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:D,setLineWidth:function(w){w!==L&&(Z&&r.lineWidth(w),L=w)},setPolygonOffset:k,setScissorTest:function(w){w?Me(r.SCISSOR_TEST):ge(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+z-1),ie!==w&&(r.activeTexture(w),ie=w)},bindTexture:function(w,O,Y){Y===void 0&&(Y=ie===null?r.TEXTURE0+z-1:ie);let ue=pe[Y];ue===void 0&&(ue={type:void 0,texture:void 0},pe[Y]=ue),ue.type===w&&ue.texture===O||(ie!==Y&&(r.activeTexture(Y),ie=Y),r.bindTexture(w,O||Ae[w]),ue.type=w,ue.texture=O)},unbindTexture:function(){let w=pe[ie];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,O){let Y=o.get(O);Y===void 0&&(Y=new WeakMap,o.set(O,Y));let ue=Y.get(w);ue===void 0&&(ue=r.getUniformBlockIndex(O,w.name),Y.set(w,ue))},uniformBlockBinding:function(w,O){let Y=o.get(O).get(w);s.get(O)!==Y&&(r.uniformBlockBinding(O,Y,w.__bindingPointIndex),s.set(O,Y))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){Pe.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),Pe.copy(w))},viewport:function(w){de.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),de.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},ie=null,pe={},u={},l=new WeakMap,d=[],h=null,p=!1,f=null,m=null,y=null,g=null,_=null,v=null,x=null,E=new Je(0,0,0),F=0,C=!1,B=null,V=null,L=null,U=null,q=null,Pe.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function nd(r,e,t,n){let i=function(s){switch(s){case Vi:case Ed:return{byteLength:1,components:1};case Qs:case bd:case va:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case cr:case xh:case oi:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case Td:case Rd:return r*e;case Cd:return r*e*2;case Eh:case bh:return r*e/i.components*i.byteLength;case Fd:case wh:return r*e*2/i.components*i.byteLength;case Ad:return r*e*3/i.components*i.byteLength;case li:case Th:return r*e*4/i.components*i.byteLength;case oo:case lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case co:case ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nc:case rc:return Math.max(r,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(r,8)*Math.max(e,8)/2;case sc:case ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case oc:case lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case uo:case Sc:case Ec:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Pd:case bc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case wc:case Tc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new ve,d=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,R){return f?new OffscreenCanvas(P,R):go("canvas")}function y(P,R,X){let G=1,D=ge(P);if((D.width>X||D.height>X)&&(G=X/Math.max(D.width,D.height)),G<1){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let k=Math.floor(G*D.width),w=Math.floor(G*D.height);h===void 0&&(h=m(k,w));let O=R?m(k,w):h;return O.width=k,O.height=w,O.getContext("2d").drawImage(P,0,0,k,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+w+")."),O}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),P}return P}function g(P){return P.generateMipmaps}function _(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(P,R,X,G,D=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let k=R;if(R===r.RED&&(X===r.FLOAT&&(k=r.R32F),X===r.HALF_FLOAT&&(k=r.R16F),X===r.UNSIGNED_BYTE&&(k=r.R8)),R===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(k=r.R8UI),X===r.UNSIGNED_SHORT&&(k=r.R16UI),X===r.UNSIGNED_INT&&(k=r.R32UI),X===r.BYTE&&(k=r.R8I),X===r.SHORT&&(k=r.R16I),X===r.INT&&(k=r.R32I)),R===r.RG&&(X===r.FLOAT&&(k=r.RG32F),X===r.HALF_FLOAT&&(k=r.RG16F),X===r.UNSIGNED_BYTE&&(k=r.RG8)),R===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(k=r.RG8UI),X===r.UNSIGNED_SHORT&&(k=r.RG16UI),X===r.UNSIGNED_INT&&(k=r.RG32UI),X===r.BYTE&&(k=r.RG8I),X===r.SHORT&&(k=r.RG16I),X===r.INT&&(k=r.RG32I)),R===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(k=r.RGB8UI),X===r.UNSIGNED_SHORT&&(k=r.RGB16UI),X===r.UNSIGNED_INT&&(k=r.RGB32UI),X===r.BYTE&&(k=r.RGB8I),X===r.SHORT&&(k=r.RGB16I),X===r.INT&&(k=r.RGB32I)),R===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(k=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(k=r.RGBA16UI),X===r.UNSIGNED_INT&&(k=r.RGBA32UI),X===r.BYTE&&(k=r.RGBA8I),X===r.SHORT&&(k=r.RGBA16I),X===r.INT&&(k=r.RGBA32I)),R===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(k=r.RGB9_E5),R===r.RGBA){let w=D?zo:vt.getTransfer(G);X===r.FLOAT&&(k=r.RGBA32F),X===r.HALF_FLOAT&&(k=r.RGBA16F),X===r.UNSIGNED_BYTE&&(k=w===At?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(k=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(k=r.RGB5_A1)}return k!==r.R16F&&k!==r.R32F&&k!==r.RG16F&&k!==r.RG32F&&k!==r.RGBA16F&&k!==r.RGBA32F||e.get("EXT_color_buffer_float"),k}function E(P,R){let X;return P?R===null||R===cr||R===Kr?X=r.DEPTH24_STENCIL8:R===oi?X=r.DEPTH32F_STENCIL8:R===Qs&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===cr||R===Kr?X=r.DEPTH_COMPONENT24:R===oi?X=r.DEPTH_COMPONENT32F:R===Qs&&(X=r.DEPTH_COMPONENT16),X}function F(P,R){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==Mi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function C(P){let R=P.target;R.removeEventListener("dispose",C),function(X){let G=n.get(X);if(G.__webglInit===void 0)return;let D=X.source,k=p.get(D);if(k){let w=k[G.__cacheKey];w.usedTimes--,w.usedTimes===0&&V(X),Object.keys(k).length===0&&p.delete(D)}n.remove(X)}(R),R.isVideoTexture&&d.delete(R)}function B(P){let R=P.target;R.removeEventListener("dispose",B),function(X){let G=n.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),n.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(G.__webglFramebuffer[k]))for(let w=0;w<G.__webglFramebuffer[k].length;w++)r.deleteFramebuffer(G.__webglFramebuffer[k][w]);else r.deleteFramebuffer(G.__webglFramebuffer[k]);G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[k])}else{if(Array.isArray(G.__webglFramebuffer))for(let k=0;k<G.__webglFramebuffer.length;k++)r.deleteFramebuffer(G.__webglFramebuffer[k]);else r.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let k=0;k<G.__webglColorRenderbuffer.length;k++)G.__webglColorRenderbuffer[k]&&r.deleteRenderbuffer(G.__webglColorRenderbuffer[k]);G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let D=X.textures;for(let k=0,w=D.length;k<w;k++){let O=n.get(D[k]);O.__webglTexture&&(r.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(D[k])}n.remove(X)}(R)}function V(P){let R=n.get(P);r.deleteTexture(R.__webglTexture);let X=P.source;delete p.get(X)[R.__cacheKey],o.memory.textures--}let L=0;function U(P,R){let X=n.get(P);if(P.isVideoTexture&&function(G){let D=o.render.frame;d.get(G)!==D&&(d.set(G,D),G.update())}(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let G=P.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void ie(X,P,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+R)}let q={[Ql]:r.REPEAT,[$s]:r.CLAMP_TO_EDGE,[ec]:r.MIRRORED_REPEAT},z={[ti]:r.NEAREST,[Gp]:r.NEAREST_MIPMAP_NEAREST,[Aa]:r.NEAREST_MIPMAP_LINEAR,[Mi]:r.LINEAR,[ul]:r.LINEAR_MIPMAP_NEAREST,[Xr]:r.LINEAR_MIPMAP_LINEAR},Z={[Wp]:r.NEVER,[Kp]:r.ALWAYS,[Xp]:r.LESS,[qp]:r.LEQUAL,[jp]:r.EQUAL,[Jp]:r.GEQUAL,[Yp]:r.GREATER,[Zp]:r.NOTEQUAL};function W(P,R){if(R.type!==oi||e.has("OES_texture_float_linear")!==!1||R.magFilter!==Mi&&R.magFilter!==ul&&R.magFilter!==Aa&&R.magFilter!==Xr&&R.minFilter!==Mi&&R.minFilter!==ul&&R.minFilter!==Aa&&R.minFilter!==Xr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,q[R.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,q[R.wrapT]),P!==r.TEXTURE_3D&&P!==r.TEXTURE_2D_ARRAY||r.texParameteri(P,r.TEXTURE_WRAP_R,q[R.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,z[R.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,z[R.minFilter]),R.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ti||R.minFilter!==Aa&&R.minFilter!==Xr||R.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function K(P,R){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",C));let G=R.source,D=p.get(G);D===void 0&&(D={},p.set(G,D));let k=function(w){let O=[];return O.push(w.wrapS),O.push(w.wrapT),O.push(w.wrapR||0),O.push(w.magFilter),O.push(w.minFilter),O.push(w.anisotropy),O.push(w.internalFormat),O.push(w.format),O.push(w.type),O.push(w.generateMipmaps),O.push(w.premultiplyAlpha),O.push(w.flipY),O.push(w.unpackAlignment),O.push(w.colorSpace),O.join()}(R);if(k!==P.__cacheKey){D[k]===void 0&&(D[k]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),D[k].usedTimes++;let w=D[P.__cacheKey];w!==void 0&&(D[P.__cacheKey].usedTimes--,w.usedTimes===0&&V(R)),P.__cacheKey=k,P.__webglTexture=D[k].texture}return X}function ie(P,R,X){let G=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(G=r.TEXTURE_3D);let D=K(P,R),k=R.source;t.bindTexture(G,P.__webglTexture,r.TEXTURE0+X);let w=n.get(k);if(k.version!==w.__version||D===!0){t.activeTexture(r.TEXTURE0+X);let O=vt.getPrimaries(vt.workingColorSpace),Y=R.colorSpace===Wr?null:vt.getPrimaries(R.colorSpace),ue=R.colorSpace===Wr||O===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let j=y(R.image,!1,i.maxTextureSize);j=Me(R,j);let le=s.convert(R.format,R.colorSpace),ae=s.convert(R.type),oe,be=x(R.internalFormat,le,ae,R.colorSpace,R.isVideoTexture);W(G,R);let Te=R.mipmaps,Ne=R.isVideoTexture!==!0,Ve=w.__version===void 0||D===!0,it=k.dataReady,st=F(R,j);if(R.isDepthTexture)be=E(R.format===$r,R.type),Ve&&(Ne?t.texStorage2D(r.TEXTURE_2D,1,be,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,be,j.width,j.height,0,le,ae,null));else if(R.isDataTexture)if(Te.length>0){Ne&&Ve&&t.texStorage2D(r.TEXTURE_2D,st,be,Te[0].width,Te[0].height);for(let De=0,je=Te.length;De<je;De++)oe=Te[De],Ne?it&&t.texSubImage2D(r.TEXTURE_2D,De,0,0,oe.width,oe.height,le,ae,oe.data):t.texImage2D(r.TEXTURE_2D,De,be,oe.width,oe.height,0,le,ae,oe.data);R.generateMipmaps=!1}else Ne?(Ve&&t.texStorage2D(r.TEXTURE_2D,st,be,j.width,j.height),it&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,j.width,j.height,le,ae,j.data)):t.texImage2D(r.TEXTURE_2D,0,be,j.width,j.height,0,le,ae,j.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ne&&Ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,be,Te[0].width,Te[0].height,j.depth);for(let De=0,je=Te.length;De<je;De++)if(oe=Te[De],R.format!==li)if(le!==null)if(Ne){if(it)if(R.layerUpdates.size>0){let xt=nd(oe.width,oe.height,R.format,R.type);for(let Mt of R.layerUpdates){let Ue=oe.data.subarray(Mt*xt/oe.data.BYTES_PER_ELEMENT,(Mt+1)*xt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,De,0,0,Mt,oe.width,oe.height,1,le,Ue)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,De,0,0,0,oe.width,oe.height,j.depth,le,oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,De,be,oe.width,oe.height,j.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?it&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,De,0,0,0,oe.width,oe.height,j.depth,le,ae,oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,De,be,oe.width,oe.height,j.depth,0,le,ae,oe.data)}else{Ne&&Ve&&t.texStorage2D(r.TEXTURE_2D,st,be,Te[0].width,Te[0].height);for(let De=0,je=Te.length;De<je;De++)oe=Te[De],R.format!==li?le!==null?Ne?it&&t.compressedTexSubImage2D(r.TEXTURE_2D,De,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(r.TEXTURE_2D,De,be,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?it&&t.texSubImage2D(r.TEXTURE_2D,De,0,0,oe.width,oe.height,le,ae,oe.data):t.texImage2D(r.TEXTURE_2D,De,be,oe.width,oe.height,0,le,ae,oe.data)}else if(R.isDataArrayTexture)if(Ne){if(Ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,be,j.width,j.height,j.depth),it)if(R.layerUpdates.size>0){let De=nd(j.width,j.height,R.format,R.type);for(let je of R.layerUpdates){let xt=j.data.subarray(je*De/j.data.BYTES_PER_ELEMENT,(je+1)*De/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,je,j.width,j.height,1,le,ae,xt)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,ae,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,be,j.width,j.height,j.depth,0,le,ae,j.data);else if(R.isData3DTexture)Ne?(Ve&&t.texStorage3D(r.TEXTURE_3D,st,be,j.width,j.height,j.depth),it&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,ae,j.data)):t.texImage3D(r.TEXTURE_3D,0,be,j.width,j.height,j.depth,0,le,ae,j.data);else if(R.isFramebufferTexture){if(Ve)if(Ne)t.texStorage2D(r.TEXTURE_2D,st,be,j.width,j.height);else{let De=j.width,je=j.height;for(let xt=0;xt<st;xt++)t.texImage2D(r.TEXTURE_2D,xt,be,De,je,0,le,ae,null),De>>=1,je>>=1}}else if(Te.length>0){if(Ne&&Ve){let De=ge(Te[0]);t.texStorage2D(r.TEXTURE_2D,st,be,De.width,De.height)}for(let De=0,je=Te.length;De<je;De++)oe=Te[De],Ne?it&&t.texSubImage2D(r.TEXTURE_2D,De,0,0,le,ae,oe):t.texImage2D(r.TEXTURE_2D,De,be,le,ae,oe);R.generateMipmaps=!1}else if(Ne){if(Ve){let De=ge(j);t.texStorage2D(r.TEXTURE_2D,st,be,De.width,De.height)}it&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,le,ae,j)}else t.texImage2D(r.TEXTURE_2D,0,be,le,ae,j);g(R)&&_(G),w.__version=k.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function pe(P,R,X,G,D,k){let w=s.convert(X.format,X.colorSpace),O=s.convert(X.type),Y=x(X.internalFormat,w,O,X.colorSpace),ue=n.get(R),j=n.get(X);if(j.__renderTarget=R,!ue.__hasExternalTextures){let le=Math.max(1,R.width>>k),ae=Math.max(1,R.height>>k);D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?t.texImage3D(D,k,Y,le,ae,R.depth,0,w,O,null):t.texImage2D(D,k,Y,le,ae,0,w,O,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),Ae(R)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,D,j.__webglTexture,0,fe(R)):(D===r.TEXTURE_2D||D>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,D,j.__webglTexture,k),t.bindFramebuffer(r.FRAMEBUFFER,null)}function he(P,R,X){if(r.bindRenderbuffer(r.RENDERBUFFER,P),R.depthBuffer){let G=R.depthTexture,D=G&&G.isDepthTexture?G.type:null,k=E(R.stencilBuffer,D),w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=fe(R);Ae(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,O,k,R.width,R.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,O,k,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,k,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,w,r.RENDERBUFFER,P)}else{let G=R.textures;for(let D=0;D<G.length;D++){let k=G[D],w=s.convert(k.format,k.colorSpace),O=s.convert(k.type),Y=x(k.internalFormat,w,O,k.colorSpace),ue=fe(R);X&&Ae(R)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,Y,R.width,R.height):Ae(R)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,Y,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Y,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ce(P){let R=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let G=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),G){let D=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,G.removeEventListener("dispose",D)};G.addEventListener("dispose",D),R.__depthDisposeCallback=D}R.__boundDepthTexture=G}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,G),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(D.depthTexture);k.__renderTarget=D,k.__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let w=k.__webglTexture,O=fe(D);if(D.depthTexture.format===ea)Ae(D)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0);else{if(D.depthTexture.format!==$r)throw new Error("Unknown depthTexture format");Ae(D)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0)}})(R.__webglFramebuffer,P)}else if(X){R.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[G]),R.__webglDepthbuffer[G]===void 0)R.__webglDepthbuffer[G]=r.createRenderbuffer(),he(R.__webglDepthbuffer[G],P,!1);else{let D=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer[G];r.bindRenderbuffer(r.RENDERBUFFER,k),r.framebufferRenderbuffer(r.FRAMEBUFFER,D,r.RENDERBUFFER,k)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),he(R.__webglDepthbuffer,P,!1);else{let G=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,G,r.RENDERBUFFER,D)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Pe=[],de=[];function fe(P){return Math.min(i.maxSamples,P.samples)}function Ae(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Me(P,R){let X=P.colorSpace,G=P.format,D=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==us&&X!==Wr&&(vt.getTransfer(X)===At?G===li&&D===Vi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=function(){let P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P},this.resetTextureUnits=function(){L=0},this.setTexture2D=U,this.setTexture2DArray=function(P,R){let X=n.get(P);P.version>0&&X.__version!==P.version?ie(X,P,R):t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+R)},this.setTexture3D=function(P,R){let X=n.get(P);P.version>0&&X.__version!==P.version?ie(X,P,R):t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+R)},this.setTextureCube=function(P,R){let X=n.get(P);P.version>0&&X.__version!==P.version?function(G,D,k){if(D.image.length!==6)return;let w=K(G,D),O=D.source;t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+k);let Y=n.get(O);if(O.version!==Y.__version||w===!0){t.activeTexture(r.TEXTURE0+k);let ue=vt.getPrimaries(vt.workingColorSpace),j=D.colorSpace===Wr?null:vt.getPrimaries(D.colorSpace),le=D.colorSpace===Wr||ue===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,D.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,D.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ae=D.isCompressedTexture||D.image[0].isCompressedTexture,oe=D.image[0]&&D.image[0].isDataTexture,be=[];for(let Ue=0;Ue<6;Ue++)be[Ue]=ae||oe?oe?D.image[Ue].image:D.image[Ue]:y(D.image[Ue],!0,i.maxCubemapSize),be[Ue]=Me(D,be[Ue]);let Te=be[0],Ne=s.convert(D.format,D.colorSpace),Ve=s.convert(D.type),it=x(D.internalFormat,Ne,Ve,D.colorSpace),st=D.isVideoTexture!==!0,De=Y.__version===void 0||w===!0,je=O.dataReady,xt,Mt=F(D,Te);if(W(r.TEXTURE_CUBE_MAP,D),ae){st&&De&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,it,Te.width,Te.height);for(let Ue=0;Ue<6;Ue++){xt=be[Ue].mipmaps;for(let tt=0;tt<xt.length;tt++){let ht=xt[tt];D.format!==li?Ne!==null?st?je&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,0,0,ht.width,ht.height,Ne,ht.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,it,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,0,0,ht.width,ht.height,Ne,Ve,ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,it,ht.width,ht.height,0,Ne,Ve,ht.data)}}}else{if(xt=D.mipmaps,st&&De){xt.length>0&&Mt++;let Ue=ge(be[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,it,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(oe){st?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,be[Ue].width,be[Ue].height,Ne,Ve,be[Ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,it,be[Ue].width,be[Ue].height,0,Ne,Ve,be[Ue].data);for(let tt=0;tt<xt.length;tt++){let ht=xt[tt].image[Ue].image;st?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,0,0,ht.width,ht.height,Ne,Ve,ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,it,ht.width,ht.height,0,Ne,Ve,ht.data)}}else{st?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Ne,Ve,be[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,it,Ne,Ve,be[Ue]);for(let tt=0;tt<xt.length;tt++){let ht=xt[tt];st?je&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,0,0,Ne,Ve,ht.image[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,it,Ne,Ve,ht.image[Ue])}}}g(D)&&_(r.TEXTURE_CUBE_MAP),Y.__version=O.version,D.onUpdate&&D.onUpdate(D)}G.__version=D.version}(X,P,R):t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+R)},this.rebindTextures=function(P,R,X){let G=n.get(P);R!==void 0&&pe(G.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ce(P)},this.setupRenderTarget=function(P){let R=P.texture,X=n.get(P),G=n.get(R);P.addEventListener("dispose",B);let D=P.textures,k=P.isWebGLCubeRenderTarget===!0,w=D.length>1;if(w||(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=R.version,o.memory.textures++),k){X.__webglFramebuffer=[];for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[O]=[];for(let Y=0;Y<R.mipmaps.length;Y++)X.__webglFramebuffer[O][Y]=r.createFramebuffer()}else X.__webglFramebuffer[O]=r.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let O=0;O<R.mipmaps.length;O++)X.__webglFramebuffer[O]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(w)for(let O=0,Y=D.length;O<Y;O++){let ue=n.get(D[O]);ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let O=0;O<D.length;O++){let Y=D[O];X.__webglColorRenderbuffer[O]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[O]);let ue=s.convert(Y.format,Y.colorSpace),j=s.convert(Y.type),le=x(Y.internalFormat,ue,j,Y.colorSpace,P.isXRRenderTarget===!0),ae=fe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,le,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,X.__webglColorRenderbuffer[O])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),he(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(k){t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),W(r.TEXTURE_CUBE_MAP,R);for(let O=0;O<6;O++)if(R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)pe(X.__webglFramebuffer[O][Y],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,Y);else pe(X.__webglFramebuffer[O],P,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);g(R)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let O=0,Y=D.length;O<Y;O++){let ue=D[O],j=n.get(ue);t.bindTexture(r.TEXTURE_2D,j.__webglTexture),W(r.TEXTURE_2D,ue),pe(X.__webglFramebuffer,P,ue,r.COLOR_ATTACHMENT0+O,r.TEXTURE_2D,0),g(ue)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let O=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(O,G.__webglTexture),W(O,R),R.mipmaps&&R.mipmaps.length>0)for(let Y=0;Y<R.mipmaps.length;Y++)pe(X.__webglFramebuffer[Y],P,R,r.COLOR_ATTACHMENT0,O,Y);else pe(X.__webglFramebuffer,P,R,r.COLOR_ATTACHMENT0,O,0);g(R)&&_(O),t.unbindTexture()}P.depthBuffer&&Ce(P)},this.updateRenderTargetMipmap=function(P){let R=P.textures;for(let X=0,G=R.length;X<G;X++){let D=R[X];if(g(D)){let k=v(P),w=n.get(D).__webglTexture;t.bindTexture(k,w),_(k),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(Ae(P)===!1){let R=P.textures,X=P.width,G=P.height,D=r.COLOR_BUFFER_BIT,k=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=n.get(P),O=R.length>1;if(O)for(let Y=0;Y<R.length;Y++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let Y=0;Y<R.length;Y++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(D|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(D|=r.STENCIL_BUFFER_BIT)),O){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,w.__webglColorRenderbuffer[Y]);let ue=n.get(R[Y]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ue,0)}r.blitFramebuffer(0,0,X,G,0,0,X,G,D,r.NEAREST),u===!0&&(Pe.length=0,de.length=0,Pe.push(r.COLOR_ATTACHMENT0+Y),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pe.push(k),de.push(k),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,de)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),O)for(let Y=0;Y<R.length;Y++){t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,w.__webglColorRenderbuffer[Y]);let ue=n.get(R[Y]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.TEXTURE_2D,ue,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&u){let R=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ae}function kf(r,e){return{convert:function(t,n=""){let i,s=vt.getTransfer(n);if(t===Vi)return r.UNSIGNED_BYTE;if(t===Mh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Sh)return r.UNSIGNED_SHORT_5_5_5_1;if(t===wd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Ed)return r.BYTE;if(t===bd)return r.SHORT;if(t===Qs)return r.UNSIGNED_SHORT;if(t===xh)return r.INT;if(t===cr)return r.UNSIGNED_INT;if(t===oi)return r.FLOAT;if(t===va)return r.HALF_FLOAT;if(t===Td)return r.ALPHA;if(t===Ad)return r.RGB;if(t===li)return r.RGBA;if(t===Rd)return r.LUMINANCE;if(t===Cd)return r.LUMINANCE_ALPHA;if(t===ea)return r.DEPTH_COMPONENT;if(t===$r)return r.DEPTH_STENCIL;if(t===Eh)return r.RED;if(t===bh)return r.RED_INTEGER;if(t===Fd)return r.RG;if(t===wh)return r.RG_INTEGER;if(t===Th)return r.RGBA_INTEGER;if(t===oo||t===lo||t===co||t===ho)if(s===At){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===oo)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===lo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===co)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===ho)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===oo)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===lo)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===co)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ho)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===tc||t===nc||t===ic||t===rc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===tc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===nc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ic)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===rc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===sc||t===ac||t===oc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===sc||t===ac)return s===At?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===oc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===lc||t===cc||t===hc||t===uc||t===dc||t===pc||t===mc||t===fc||t===gc||t===vc||t===_c||t===yc||t===xc||t===Mc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===lc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===cc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===hc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===uc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===dc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===pc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===mc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===fc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===gc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===vc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===_c)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===xc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Mc)return s===At?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===uo||t===Sc||t===Ec){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===uo)return s===At?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Sc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ec)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Pd||t===bc||t===wc||t===Tc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===uo)return i.COMPRESSED_RED_RGTC1_EXT;if(t===bc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===wc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Tc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Kr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Gc=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hf={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),_=this._getHandJoint(l,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return a!==null&&(a.visible=i!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new xn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Gi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",u=1,l=null,d=null,h=null,p=null,f=null,m=null,y=new Wc,g=t.getContextAttributes(),_=null,v=null,x=[],E=[],F=new ve,C=null,B=new hn;B.viewport=new mt;let V=new hn;V.viewport=new mt;let L=[B,V],U=new Gc,q=null,z=null;function Z(de){let fe=E.indexOf(de.inputSource);if(fe===-1)return;let Ae=x[fe];Ae!==void 0&&(Ae.update(de.inputSource,de.frame,l||o),Ae.dispatchEvent({type:de.type,data:de.inputSource}))}function W(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",K);for(let de=0;de<x.length;de++){let fe=E[de];fe!==null&&(E[de]=null,x[de].disconnect(fe))}q=null,z=null,y.reset(),e.setRenderTarget(_),f=null,p=null,h=null,i=null,v=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}function K(de){for(let fe=0;fe<de.removed.length;fe++){let Ae=de.removed[fe],Me=E.indexOf(Ae);Me>=0&&(E[Me]=null,x[Me].disconnect(Ae))}for(let fe=0;fe<de.added.length;fe++){let Ae=de.added[fe],Me=E.indexOf(Ae);if(Me===-1){for(let P=0;P<x.length;P++){if(P>=E.length){E.push(Ae),Me=P;break}if(E[P]===null){E[P]=Ae,Me=P;break}}if(Me===-1)break}let ge=x[Me];ge&&ge.connect(Ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let fe=x[de];return fe===void 0&&(fe=new Zs,x[de]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(de){let fe=x[de];return fe===void 0&&(fe=new Zs,x[de]=fe),fe.getGripSpace()},this.getHand=function(de){let fe=x[de];return fe===void 0&&(fe=new Zs,x[de]=fe),fe.getHandSpace()},this.setFramebufferScaleFactor=function(de){s=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(de){l=de},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(F),i.renderState.layers===void 0){let fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new bi(f.framebufferWidth,f.framebufferHeight,{format:li,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let fe=null,Ae=null,Me=null;g.depth&&(Me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=g.stencil?$r:ea,Ae=g.stencil?Kr:cr);let ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=new XRWebGLBinding(i,t),p=h.createProjectionLayer(ge),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new bi(p.textureWidth,p.textureHeight,{format:li,type:Vi,depthTexture:new Eo(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};let ie=new T,pe=new T;function he(de,fe){fe===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(fe.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let fe=de.near,Ae=de.far;y.texture!==null&&(y.depthNear>0&&(fe=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),U.near=V.near=B.near=fe,U.far=V.far=B.far=Ae,q===U.near&&z===U.far||(i.updateRenderState({depthNear:U.near,depthFar:U.far}),q=U.near,z=U.far),B.layers.mask=2|de.layers.mask,V.layers.mask=4|de.layers.mask,U.layers.mask=B.layers.mask|V.layers.mask;let Me=de.parent,ge=U.cameras;he(U,Me);for(let P=0;P<ge.length;P++)he(ge[P],Me);ge.length===2?function(P,R,X){ie.setFromMatrixPosition(R.matrixWorld),pe.setFromMatrixPosition(X.matrixWorld);let G=ie.distanceTo(pe),D=R.projectionMatrix.elements,k=X.projectionMatrix.elements,w=D[14]/(D[10]-1),O=D[14]/(D[10]+1),Y=(D[9]+1)/D[5],ue=(D[9]-1)/D[5],j=(D[8]-1)/D[0],le=(k[8]+1)/k[0],ae=w*j,oe=w*le,be=G/(-j+le),Te=be*-j;if(R.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Te),P.translateZ(be),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),D[10]===-1)P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{let Ne=w+be,Ve=O+be,it=ae-Te,st=oe+(G-Te),De=Y*O/Ve*Ne,je=ue*O/Ve*Ne;P.projectionMatrix.makePerspective(it,st,De,je,Ne,Ve),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}(U,B,V):U.projectionMatrix.copy(B.projectionMatrix),function(P,R,X){X===null?P.matrix.copy(R.matrixWorld):(P.matrix.copy(X.matrixWorld),P.matrix.invert(),P.matrix.multiply(R.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*Cc*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}(de,U,Me)},this.getCamera=function(){return U},this.getFoveation=function(){if(p!==null||f!==null)return u},this.setFoveation=function(de){u=de,p!==null&&(p.fixedFoveation=de),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=de)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)};let Ce=null,Pe=new Ud;Pe.setAnimationLoop(function(de,fe){if(d=fe.getViewerPose(l||o),m=fe,d!==null){let Ae=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Me=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,Me=!0);for(let P=0;P<Ae.length;P++){let R=Ae[P],X=null;if(f!==null)X=f.getViewport(R);else{let D=h.getViewSubImage(p,R);X=D.viewport,P===0&&(e.setRenderTargetTextures(v,D.colorTexture,p.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(v))}let G=L[P];G===void 0&&(G=new hn,G.layers.enable(P),G.viewport=new mt,L[P]=G),G.matrix.fromArray(R.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(R.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(X.x,X.y,X.width,X.height),P===0&&(U.matrix.copy(G.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Me===!0&&U.cameras.push(G)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let P=h.getDepthInformation(Ae[0]);P&&P.isValid&&P.texture&&y.init(e,P,i.renderState)}}for(let Ae=0;Ae<x.length;Ae++){let Me=E[Ae],ge=x[Ae];Me!==null&&ge!==void 0&&ge.update(Me,fe,l||o)}Ce&&Ce(de,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),m=null}),this.setAnimationLoop=function(de){Ce=de},this.dispose=function(){}}},rr=new gn,Vf=new et;function Gf(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,u=o.envMapRotation;a&&(i.envMap.value=a,rr.copy(u),rr.x*=-1,rr.y*=-1,rr.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),i.envMapRotation.value.setFromMatrix4(Vf.makeRotationFromEuler(rr)),i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Dd(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,o,a,u){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(l,d){d.gradientMap&&(l.gradientMap.value=d.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(l,d){l.specular.value.copy(d.specular),l.shininess.value=Math.max(d.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(l,d){l.metalness.value=d.metalness,d.metalnessMap&&(l.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,l.metalnessMapTransform)),l.roughness.value=d.roughness,d.roughnessMap&&(l.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,l.roughnessMapTransform)),d.envMap&&(l.envMapIntensity.value=d.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(l,d,h){l.ior.value=d.ior,d.sheen>0&&(l.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),l.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(l.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,l.sheenColorMapTransform)),d.sheenRoughnessMap&&(l.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,l.sheenRoughnessMapTransform))),d.clearcoat>0&&(l.clearcoat.value=d.clearcoat,l.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(l.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,l.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(l.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===1&&l.clearcoatNormalScale.value.negate())),d.dispersion>0&&(l.dispersion.value=d.dispersion),d.iridescence>0&&(l.iridescence.value=d.iridescence,l.iridescenceIOR.value=d.iridescenceIOR,l.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(l.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,l.iridescenceMapTransform)),d.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),d.transmission>0&&(l.transmission.value=d.transmission,l.transmissionSamplerMap.value=h.texture,l.transmissionSamplerSize.value.set(h.width,h.height),d.transmissionMap&&(l.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,l.transmissionMapTransform)),l.thickness.value=d.thickness,d.thicknessMap&&(l.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=d.attenuationDistance,l.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(l.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(l.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=d.specularIntensity,l.specularColor.value.copy(d.specularColor),d.specularColorMap&&(l.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,l.specularColorMapTransform)),d.specularIntensityMap&&(l.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,l.specularIntensityMapTransform))}(i,s,u)):s.isMeshMatcapMaterial?(n(i,s),function(l,d){d.matcap&&(l.matcap.value=d.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(l,d){let h=e.get(d).light;l.referencePosition.value.setFromMatrixPosition(h.matrixWorld),l.nearDistance.value=h.shadow.camera.near,l.farDistance.value=h.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(l,d){l.diffuse.value.copy(d.color),l.opacity.value=d.opacity,d.map&&(l.map.value=d.map,t(d.map,l.mapTransform))}(i,s),s.isLineDashedMaterial&&function(l,d){l.dashSize.value=d.dashSize,l.totalSize.value=d.dashSize+d.gapSize,l.scale.value=d.scale}(i,s)):s.isPointsMaterial?function(l,d,h,p){l.diffuse.value.copy(d.color),l.opacity.value=d.opacity,l.size.value=d.size*h,l.scale.value=.5*p,d.map&&(l.map.value=d.map,t(d.map,l.uvTransform)),d.alphaMap&&(l.alphaMap.value=d.alphaMap,t(d.alphaMap,l.alphaMapTransform)),d.alphaTest>0&&(l.alphaTest.value=d.alphaTest)}(i,s,o,a):s.isSpriteMaterial?function(l,d){l.diffuse.value.copy(d.color),l.opacity.value=d.opacity,l.rotation.value=d.rotation,d.map&&(l.map.value=d.map,t(d.map,l.mapTransform)),d.alphaMap&&(l.alphaMap.value=d.alphaMap,t(d.alphaMap,l.alphaMapTransform)),d.alphaTest>0&&(l.alphaTest.value=d.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Wf(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function u(h,p,f,m){let y=h.value,g=p+"_"+f;if(m[g]===void 0)return m[g]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=m[g];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return m[g]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function l(h){let p={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(p.boundary=4,p.storage=4):h.isVector2?(p.boundary=8,p.storage=8):h.isVector3||h.isColor?(p.boundary=16,p.storage=12):h.isVector4?(p.boundary=16,p.storage=16):h.isMatrix3?(p.boundary=48,p.storage=48):h.isMatrix4?(p.boundary=64,p.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),p}function d(h){let p=h.target;p.removeEventListener("dispose",d);let f=o.indexOf(p.__bindingPointIndex);o.splice(f,1),r.deleteBuffer(i[p.id]),delete i[p.id],delete s[p.id]}return{bind:function(h,p){let f=p.program;n.uniformBlockBinding(h,f)},update:function(h,p){let f=i[h.id];f===void 0&&(function(g){let _=g.uniforms,v=0,x=16;for(let F=0,C=_.length;F<C;F++){let B=Array.isArray(_[F])?_[F]:[_[F]];for(let V=0,L=B.length;V<L;V++){let U=B[V],q=Array.isArray(U.value)?U.value:[U.value];for(let z=0,Z=q.length;z<Z;z++){let W=l(q[z]),K=v%x,ie=K%W.boundary,pe=K+ie;v+=ie,pe!==0&&x-pe<W.storage&&(v+=x-pe),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=W.storage}}}let E=v%x;E>0&&(v+=x-E),g.__size=v,g.__cache={}}(h),f=function(g){let _=function(){for(let F=0;F<a;F++)if(o.indexOf(F)===-1)return o.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();g.__bindingPointIndex=_;let v=r.createBuffer(),x=g.__size,E=g.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,x,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}(h),i[h.id]=f,h.addEventListener("dispose",d));let m=p.program;n.updateUBOMapping(h,m);let y=e.render.frame;s[h.id]!==y&&(function(g){let _=i[g.id],v=g.uniforms,x=g.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,F=v.length;E<F;E++){let C=Array.isArray(v[E])?v[E]:[v[E]];for(let B=0,V=C.length;B<V;B++){let L=C[B];if(u(L,E,B,x)===!0){let U=L.__offset,q=Array.isArray(L.value)?L.value:[L.value],z=0;for(let Z=0;Z<q.length;Z++){let W=q[Z],K=l(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,U+z,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(h),s[h.id]=y)},dispose:function(){for(let h in i)r.deleteBuffer(i[h]);o=[],i={},s={}}}}var bo=class{constructor(e={}){let{canvas:t=Qp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,_=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=0,this.toneMappingExposure=1;let E=this,F=!1,C=0,B=0,V=null,L=-1,U=null,q=new mt,z=new mt,Z=null,W=new Je(0),K=0,ie=t.width,pe=t.height,he=1,Ce=null,Pe=null,de=new mt(0,0,ie,pe),fe=new mt(0,0,ie,pe),Ae=!1,Me=new ns,ge=!1,P=!1,R=new et,X=new et,G=new T,D=new mt,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function O(){return V===null?he:1}let Y,ue,j,le,ae,oe,be,Te,Ne,Ve,it,st,De,je,xt,Mt,Ue,tt,ht,wn,Xn,Q,te,ce,I=n;function Re(A,$){return t.getContext(A,$)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yl}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),I===null){let $="webgl2";if(I=Re($,A),I===null)throw Re($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Ie(){Y=new bm(I),Y.init(),Q=new kf(I,Y),ue=new xm(I,Y,e,Q),j=new Bf(I,Y),ue.reverseDepthBuffer&&p&&j.buffers.depth.setReversed(!0),le=new Am(I),ae=new Rf,oe=new zf(I,Y,j,ae,ue,Q,le),be=new Sm(E),Te=new Em(E),Ne=new fm(I),te=new _m(I,Ne),Ve=new wm(I,Ne,le,te),it=new Cm(I,Ve,Ne,le),ht=new Rm(I,ue,oe),Mt=new Mm(ae),st=new Af(E,be,Te,Y,ue,te,Mt),De=new Gf(E,ae),je=new Ff,xt=new Uf(Y),tt=new vm(E,be,Te,j,it,f,u),Ue=new Nf(E,it,ue),ce=new Wf(I,le,ue,j),wn=new ym(I,Y,le),Xn=new Tm(I,Y,le),le.programs=st.programs,E.capabilities=ue,E.extensions=Y,E.properties=ae,E.renderLists=je,E.shadowMap=Ue,E.state=j,E.info=le}Ie();let Ee=new Xc(E,I);function Se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let A=le.autoReset,$=Ue.enabled,re=Ue.autoUpdate,me=Ue.needsUpdate,ee=Ue.type;Ie(),le.autoReset=A,Ue.enabled=$,Ue.autoUpdate=re,Ue.needsUpdate=me,Ue.type=ee}function Ke(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let $=A.target;$.removeEventListener("dispose",Gt),function(re){(function(me){let ee=ae.get(me).programs;ee!==void 0&&(ee.forEach(function(ye){st.releaseProgram(ye)}),me.isShaderMaterial&&st.releaseShaderCache(me))})(re),ae.remove(re)}($)}function $t(A,$,re){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,_r(A,$,re),A.side=0,A.needsUpdate=!0,_r(A,$,re),A.side=2):_r(A,$,re)}this.xr=Ee,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(ie,pe,!1))},this.getSize=function(A){return A.set(ie,pe)},this.setSize=function(A,$,re=!0){Ee.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ie=A,pe=$,t.width=Math.floor(A*he),t.height=Math.floor($*he),re===!0&&(t.style.width=A+"px",t.style.height=$+"px"),this.setViewport(0,0,A,$))},this.getDrawingBufferSize=function(A){return A.set(ie*he,pe*he).floor()},this.setDrawingBufferSize=function(A,$,re){ie=A,pe=$,he=re,t.width=Math.floor(A*re),t.height=Math.floor($*re),this.setViewport(0,0,A,$)},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,$,re,me){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,$,re,me),j.viewport(q.copy(de).multiplyScalar(he).round())},this.getScissor=function(A){return A.copy(fe)},this.setScissor=function(A,$,re,me){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,$,re,me),j.scissor(z.copy(fe).multiplyScalar(he).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){j.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Pe=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(A=!0,$=!0,re=!0){let me=0;if(A){let ee=!1;if(V!==null){let ye=V.texture.format;ee=ye===Th||ye===wh||ye===bh}if(ee){let ye=V.texture.type,Le=ye===Vi||ye===cr||ye===Qs||ye===Kr||ye===Mh||ye===Sh,ze=tt.getClearColor(),Ge=tt.getClearAlpha(),$e=ze.r,Qe=ze.g,We=ze.b;Le?(m[0]=$e,m[1]=Qe,m[2]=We,m[3]=Ge,I.clearBufferuiv(I.COLOR,0,m)):(y[0]=$e,y[1]=Qe,y[2]=We,y[3]=Ge,I.clearBufferiv(I.COLOR,0,y))}else me|=I.COLOR_BUFFER_BIT}$&&(me|=I.DEPTH_BUFFER_BIT),re&&(me|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),je.dispose(),xt.dispose(),ae.dispose(),be.dispose(),Te.dispose(),it.dispose(),te.dispose(),ce.dispose(),st.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Be),Ee.removeEventListener("sessionend",yt),dt.stop()},this.renderBufferDirect=function(A,$,re,me,ee,ye){$===null&&($=k);let Le=ee.isMesh&&ee.matrixWorld.determinant()<0,ze=function(nt,Ht,Xt,rt,qe){Ht.isScene!==!0&&(Ht=k),oe.resetTextureUnits();let _n=Ht.fog,Pi=rt.isMeshStandardMaterial?Ht.environment:null,On=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:us,jn=(rt.isMeshStandardMaterial?Te:be).get(rt.envMap||Pi),qn=rt.vertexColors===!0&&!!Xt.attributes.color&&Xt.attributes.color.itemSize===4,Li=!!Xt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),xr=!!Xt.morphAttributes.position,Yn=!!Xt.morphAttributes.normal,xa=!!Xt.morphAttributes.color,di=0;rt.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(di=E.toneMapping));let ii=Xt.morphAttributes.position||Xt.morphAttributes.normal||Xt.morphAttributes.color,ri=ii!==void 0?ii.length:0,lt=ae.get(rt),ji=_.state.lights;if(ge===!0&&(P===!0||nt!==U)){let an=nt===U&&rt.id===L;Mt.setState(rt,nt,an)}let dn=!1;rt.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==ji.state.version||lt.outputColorSpace!==On||qe.isBatchedMesh&&lt.batching===!1?dn=!0:qe.isBatchedMesh||lt.batching!==!0?qe.isBatchedMesh&&lt.batchingColor===!0&&qe.colorTexture===null||qe.isBatchedMesh&&lt.batchingColor===!1&&qe.colorTexture!==null||qe.isInstancedMesh&&lt.instancing===!1?dn=!0:qe.isInstancedMesh||lt.instancing!==!0?qe.isSkinnedMesh&&lt.skinning===!1?dn=!0:qe.isSkinnedMesh||lt.skinning!==!0?qe.isInstancedMesh&&lt.instancingColor===!0&&qe.instanceColor===null||qe.isInstancedMesh&&lt.instancingColor===!1&&qe.instanceColor!==null||qe.isInstancedMesh&&lt.instancingMorph===!0&&qe.morphTexture===null||qe.isInstancedMesh&&lt.instancingMorph===!1&&qe.morphTexture!==null||lt.envMap!==jn||rt.fog===!0&&lt.fog!==_n?dn=!0:lt.numClippingPlanes===void 0||lt.numClippingPlanes===Mt.numPlanes&&lt.numIntersection===Mt.numIntersection?(lt.vertexAlphas!==qn||lt.vertexTangents!==Li||lt.morphTargets!==xr||lt.morphNormals!==Yn||lt.morphColors!==xa||lt.toneMapping!==di||lt.morphTargetsCount!==ri)&&(dn=!0):dn=!0:dn=!0:dn=!0:dn=!0:(dn=!0,lt.__version=rt.version);let Bn=lt.currentProgram;dn===!0&&(Bn=_r(rt,Ht,qe));let ys=!1,pi=!1,xs=!1,Nt=Bn.getUniforms(),Zn=lt.uniforms;if(j.useProgram(Bn.program)&&(ys=!0,pi=!0,xs=!0),rt.id!==L&&(L=rt.id,pi=!0),ys||U!==nt){j.buffers.depth.getReversed()?(R.copy(nt.projectionMatrix),function(en){let Pt=en.elements;Pt[2]=.5*Pt[2]+.5*Pt[3],Pt[6]=.5*Pt[6]+.5*Pt[7],Pt[10]=.5*Pt[10]+.5*Pt[11],Pt[14]=.5*Pt[14]+.5*Pt[15]}(R),function(en){let Pt=en.elements;Pt[11]===-1?(Pt[10]=-Pt[10]-1,Pt[14]=-Pt[14]):(Pt[10]=-Pt[10],Pt[14]=1-Pt[14])}(R),Nt.setValue(I,"projectionMatrix",R)):Nt.setValue(I,"projectionMatrix",nt.projectionMatrix),Nt.setValue(I,"viewMatrix",nt.matrixWorldInverse);let an=Nt.map.cameraPosition;an!==void 0&&an.setValue(I,G.setFromMatrixPosition(nt.matrixWorld)),ue.logarithmicDepthBuffer&&Nt.setValue(I,"logDepthBufFC",2/(Math.log(nt.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Nt.setValue(I,"isOrthographic",nt.isOrthographicCamera===!0),U!==nt&&(U=nt,pi=!0,xs=!0)}if(qe.isSkinnedMesh){Nt.setOptional(I,qe,"bindMatrix"),Nt.setOptional(I,qe,"bindMatrixInverse");let an=qe.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Nt.setValue(I,"boneTexture",an.boneTexture,oe))}qe.isBatchedMesh&&(Nt.setOptional(I,qe,"batchingTexture"),Nt.setValue(I,"batchingTexture",qe._matricesTexture,oe),Nt.setOptional(I,qe,"batchingIdTexture"),Nt.setValue(I,"batchingIdTexture",qe._indirectTexture,oe),Nt.setOptional(I,qe,"batchingColorTexture"),qe._colorsTexture!==null&&Nt.setValue(I,"batchingColorTexture",qe._colorsTexture,oe));let qi=Xt.morphAttributes;qi.position===void 0&&qi.normal===void 0&&qi.color===void 0||ht.update(qe,Xt,Bn),(pi||lt.receiveShadow!==qe.receiveShadow)&&(lt.receiveShadow=qe.receiveShadow,Nt.setValue(I,"receiveShadow",qe.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Zn.envMap.value=jn,Zn.flipEnvMap.value=jn.isCubeTexture&&jn.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Ht.environment!==null&&(Zn.envMapIntensity.value=Ht.environmentIntensity),pi&&(Nt.setValue(I,"toneMappingExposure",E.toneMappingExposure),lt.needsLights&&(gt=xs,(St=Zn).ambientLightColor.needsUpdate=gt,St.lightProbe.needsUpdate=gt,St.directionalLights.needsUpdate=gt,St.directionalLightShadows.needsUpdate=gt,St.pointLights.needsUpdate=gt,St.pointLightShadows.needsUpdate=gt,St.spotLights.needsUpdate=gt,St.spotLightShadows.needsUpdate=gt,St.rectAreaLights.needsUpdate=gt,St.hemisphereLights.needsUpdate=gt),_n&&rt.fog===!0&&De.refreshFogUniforms(Zn,_n),De.refreshMaterialUniforms(Zn,rt,he,pe,_.state.transmissionRenderTarget[nt.id]),Yr.upload(I,_s(lt),Zn,oe));var St,gt;if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Yr.upload(I,_s(lt),Zn,oe),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Nt.setValue(I,"center",qe.center),Nt.setValue(I,"modelViewMatrix",qe.modelViewMatrix),Nt.setValue(I,"normalMatrix",qe.normalMatrix),Nt.setValue(I,"modelMatrix",qe.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let an=rt.uniformsGroups;for(let en=0,Pt=an.length;en<Pt;en++){let zn=an[en];ce.update(zn,Bn),ce.bind(zn,Bn)}}return Bn}(A,$,re,me,ee);j.setMaterial(me,Le);let Ge=re.index,$e=1;if(me.wireframe===!0){if(Ge=Ve.getWireframeAttribute(re),Ge===void 0)return;$e=2}let Qe=re.drawRange,We=re.attributes.position,at=Qe.start*$e,Ft=(Qe.start+Qe.count)*$e;ye!==null&&(at=Math.max(at,ye.start*$e),Ft=Math.min(Ft,(ye.start+ye.count)*$e)),Ge!==null?(at=Math.max(at,0),Ft=Math.min(Ft,Ge.count)):We!=null&&(at=Math.max(at,0),Ft=Math.min(Ft,We.count));let Tt=Ft-at;if(Tt<0||Tt===1/0)return;let se;te.setup(ee,me,ze,re,Ge);let ft=wn;if(Ge!==null&&(se=Ne.get(Ge),ft=Xn,ft.setIndex(se)),ee.isMesh)me.wireframe===!0?(j.setLineWidth(me.wireframeLinewidth*O()),ft.setMode(I.LINES)):ft.setMode(I.TRIANGLES);else if(ee.isLine){let nt=me.linewidth;nt===void 0&&(nt=1),j.setLineWidth(nt*O()),ee.isLineSegments?ft.setMode(I.LINES):ee.isLineLoop?ft.setMode(I.LINE_LOOP):ft.setMode(I.LINE_STRIP)}else ee.isPoints?ft.setMode(I.POINTS):ee.isSprite&&ft.setMode(I.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)ft.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let nt=ee._multiDrawStarts,Ht=ee._multiDrawCounts,Xt=ee._multiDrawCount,rt=Ge?Ne.get(Ge).bytesPerElement:1,qe=ae.get(me).currentProgram.getUniforms();for(let _n=0;_n<Xt;_n++)qe.setValue(I,"_gl_DrawID",_n),ft.render(nt[_n]/rt,Ht[_n])}else if(ee.isInstancedMesh)ft.renderInstances(at,Tt,ee.count);else if(re.isInstancedBufferGeometry){let nt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ht=Math.min(re.instanceCount,nt);ft.renderInstances(at,Tt,Ht)}else ft.render(at,Tt)},this.compile=function(A,$,re=null){re===null&&(re=A),_=xt.get(re),_.init($),x.push(_),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))}),A!==re&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))}),_.setupLights();let me=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ye=ee.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let ze=ye[Le];$t(ze,re,ee),me.add(ze)}else $t(ye,re,ee),me.add(ye)}),x.pop(),_=null,me},this.compileAsync=function(A,$,re=null){let me=this.compile(A,$,re);return new Promise(ee=>{function ye(){me.forEach(function(Le){ae.get(Le).currentProgram.isReady()&&me.delete(Le)}),me.size!==0?setTimeout(ye,10):ee(A)}Y.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let kt=null;function Be(){dt.stop()}function yt(){dt.start()}let dt=new Ud;function Qt(A,$,re,me){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Me.intersectsSprite(A)){me&&D.setFromMatrixPosition(A.matrixWorld).applyMatrix4(X);let ye=it.update(A),Le=A.material;Le.visible&&g.push(A,ye,Le,re,D.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Me.intersectsObject(A))){let ye=it.update(A),Le=A.material;if(me&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),D.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),D.copy(ye.boundingSphere.center)),D.applyMatrix4(A.matrixWorld).applyMatrix4(X)),Array.isArray(Le)){let ze=ye.groups;for(let Ge=0,$e=ze.length;Ge<$e;Ge++){let Qe=ze[Ge],We=Le[Qe.materialIndex];We&&We.visible&&g.push(A,ye,We,re,D.z,Qe)}}else Le.visible&&g.push(A,ye,Le,re,D.z,null)}}let ee=A.children;for(let ye=0,Le=ee.length;ye<Le;ye++)Qt(ee[ye],$,re,me)}function vs(A,$,re,me){let ee=A.opaque,ye=A.transmissive,Le=A.transparent;_.setupLightsView(re),ge===!0&&Mt.setGlobalState(E.clippingPlanes,re),me&&j.viewport(q.copy(me)),ee.length>0&&vr(ee,$,re),ye.length>0&&vr(ye,$,re),Le.length>0&&vr(Le,$,re),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Nn(A,$,re,me){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[me.id]===void 0&&(_.state.transmissionRenderTarget[me.id]=new bi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?va:Vi,minFilter:Xr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let ee=_.state.transmissionRenderTarget[me.id],ye=me.viewport||q;ee.setSize(ye.z,ye.w);let Le=E.getRenderTarget();E.setRenderTarget(ee),E.getClearColor(W),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),w&&tt.render(re);let ze=E.toneMapping;E.toneMapping=0;let Ge=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),_.setupLightsView(me),ge===!0&&Mt.setGlobalState(E.clippingPlanes,me),vr(A,re,me),oe.updateMultisampleRenderTarget(ee),oe.updateRenderTargetMipmap(ee),Y.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Qe=0,We=$.length;Qe<We;Qe++){let at=$[Qe],Ft=at.object,Tt=at.geometry,se=at.material,ft=at.group;if(se.side===2&&Ft.layers.test(me.layers)){let nt=se.side;se.side=1,se.needsUpdate=!0,Fi(Ft,re,me,Tt,se,ft),se.side=nt,se.needsUpdate=!0,$e=!0}}$e===!0&&(oe.updateMultisampleRenderTarget(ee),oe.updateRenderTargetMipmap(ee))}E.setRenderTarget(Le),E.setClearColor(W,K),Ge!==void 0&&(me.viewport=Ge),E.toneMapping=ze}function vr(A,$,re){let me=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,ye=A.length;ee<ye;ee++){let Le=A[ee],ze=Le.object,Ge=Le.geometry,$e=me===null?Le.material:me,Qe=Le.group;ze.layers.test(re.layers)&&Fi(ze,$,re,Ge,$e,Qe)}}function Fi(A,$,re,me,ee,ye){A.onBeforeRender(E,$,re,me,ee,ye),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(E,$,re,me,A,ye),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=!0,E.renderBufferDirect(re,$,me,ee,A,ye),ee.side=0,ee.needsUpdate=!0,E.renderBufferDirect(re,$,me,ee,A,ye),ee.side=2):E.renderBufferDirect(re,$,me,ee,A,ye),A.onAfterRender(E,$,re,me,ee,ye)}function _r(A,$,re){$.isScene!==!0&&($=k);let me=ae.get(A),ee=_.state.lights,ye=_.state.shadowsArray,Le=ee.state.version,ze=st.getParameters(A,ee.state,ye,$,re),Ge=st.getProgramCacheKey(ze),$e=me.programs;me.environment=A.isMeshStandardMaterial?$.environment:null,me.fog=$.fog,me.envMap=(A.isMeshStandardMaterial?Te:be).get(A.envMap||me.environment),me.envMapRotation=me.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",Gt),$e=new Map,me.programs=$e);let Qe=$e.get(Ge);if(Qe!==void 0){if(me.currentProgram===Qe&&me.lightsStateVersion===Le)return yr(A,ze),Qe}else ze.uniforms=st.getUniforms(A),A.onBeforeCompile(ze,E),Qe=st.acquireProgram(ze,Ge),$e.set(Ge,Qe),me.uniforms=ze.uniforms;let We=me.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(We.clippingPlanes=Mt.uniform),yr(A,ze),me.needsLights=function(at){return at.isMeshLambertMaterial||at.isMeshToonMaterial||at.isMeshPhongMaterial||at.isMeshStandardMaterial||at.isShadowMaterial||at.isShaderMaterial&&at.lights===!0}(A),me.lightsStateVersion=Le,me.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.directionalShadowMap.value=ee.state.directionalShadowMap,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotShadowMap.value=ee.state.spotShadowMap,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMap.value=ee.state.pointShadowMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),me.currentProgram=Qe,me.uniformsList=null,Qe}function _s(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function yr(A,$){let re=ae.get(A);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}dt.setAnimationLoop(function(A){kt&&kt(A)}),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(A){kt=A,Ee.setAnimationLoop(A),A===null?dt.stop():dt.start()},Ee.addEventListener("sessionstart",Be),Ee.addEventListener("sessionend",yt),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(F===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,$,V),_=xt.get(A,x.length),_.init($),x.push(_),X.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Me.setFromProjectionMatrix(X),P=this.localClippingEnabled,ge=Mt.init(this.clippingPlanes,P),g=je.get(A,v.length),g.init(),v.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let ye=E.xr.getDepthSensingMesh();ye!==null&&Qt(ye,$,-1/0,E.sortObjects)}Qt(A,$,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(Ce,Pe),w=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,w&&tt.addToRenderList(g,A),this.info.render.frame++,ge===!0&&Mt.beginShadows();let re=_.state.shadowsArray;Ue.render(re,A,$),ge===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=g.opaque,ee=g.transmissive;if(_.setupLights(),$.isArrayCamera){let ye=$.cameras;if(ee.length>0)for(let Le=0,ze=ye.length;Le<ze;Le++)Nn(me,ee,A,ye[Le]);w&&tt.render(A);for(let Le=0,ze=ye.length;Le<ze;Le++){let Ge=ye[Le];vs(g,A,Ge,Ge.viewport)}}else ee.length>0&&Nn(me,ee,A,$),w&&tt.render(A),vs(g,A,$);V!==null&&(oe.updateMultisampleRenderTarget(V),oe.updateRenderTargetMipmap(V)),A.isScene===!0&&A.onAfterRender(E,A,$),te.resetDefaultState(),L=-1,U=null,x.pop(),x.length>0?(_=x[x.length-1],ge===!0&&Mt.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,v.pop(),g=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,$,re){ae.get(A.texture).__webglTexture=$,ae.get(A.depthTexture).__webglTexture=re;let me=ae.get(A);me.__hasExternalTextures=!0,me.__autoAllocateDepthBuffer=re===void 0,me.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),me.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,$){let re=ae.get(A);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,re=0){V=A,C=$,B=re;let me=!0,ee=null,ye=!1,Le=!1;if(A){let ze=ae.get(A);if(ze.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),me=!1;else if(ze.__webglFramebuffer===void 0)oe.setupRenderTarget(A);else if(ze.__hasExternalTextures)oe.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(ze.__boundDepthTexture!==Qe){if(Qe!==null&&ae.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);let $e=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ee=Array.isArray($e[$])?$e[$][re]:$e[$],ye=!0):ee=A.samples>0&&oe.useMultisampledRTT(A)===!1?ae.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?$e[re]:$e,q.copy(A.viewport),z.copy(A.scissor),Z=A.scissorTest}else q.copy(de).multiplyScalar(he).floor(),z.copy(fe).multiplyScalar(he).floor(),Z=Ae;if(j.bindFramebuffer(I.FRAMEBUFFER,ee)&&me&&j.drawBuffers(A,ee),j.viewport(q),j.scissor(z),j.setScissorTest(Z),ye){let ze=ae.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,re)}else if(Le){let ze=ae.get(A.texture),Ge=$||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,re||0,Ge)}L=-1},this.readRenderTargetPixels=function(A,$,re,me,ee,ye,Le){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le]),ze){j.bindFramebuffer(I.FRAMEBUFFER,ze);try{let Ge=A.texture,$e=Ge.format,Qe=Ge.type;if(!ue.textureFormatReadable($e))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Qe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");$>=0&&$<=A.width-me&&re>=0&&re<=A.height-ee&&I.readPixels($,re,me,ee,Q.convert($e),Q.convert(Qe),ye)}finally{let Ge=V!==null?ae.get(V).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,$,re,me,ee,ye,Le){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(ze=ze[Le]),ze){let Ge=A.texture,$e=Ge.format,Qe=Ge.type;if(!ue.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=A.width-me&&re>=0&&re<=A.height-ee){j.bindFramebuffer(I.FRAMEBUFFER,ze);let We=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),I.readPixels($,re,me,ee,Q.convert($e),Q.convert(Qe),0);let at=V!==null?ae.get(V).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,at);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(Tt,se,ft){return new Promise(function(nt,Ht){setTimeout(function Xt(){switch(Tt.clientWaitSync(se,Tt.SYNC_FLUSH_COMMANDS_BIT,0)){case Tt.WAIT_FAILED:Ht();break;case Tt.TIMEOUT_EXPIRED:setTimeout(Xt,ft);break;default:nt()}},ft)})}(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,We),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.deleteBuffer(We),I.deleteSync(Ft),ye}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,$=null,re=0){A.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1]);let me=Math.pow(2,-re),ee=Math.floor(A.image.width*me),ye=Math.floor(A.image.height*me),Le=$!==null?$.x:0,ze=$!==null?$.y:0;oe.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,Le,ze,ee,ye),j.unbindTexture()},this.copyTextureToTexture=function(A,$,re=null,me=null,ee=0){let ye,Le,ze,Ge,$e,Qe,We,at,Ft;A.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),me=arguments[0]||null,A=arguments[1],$=arguments[2],ee=arguments[3]||0,re=null);let Tt=A.isCompressedTexture?A.mipmaps[ee]:A.image;re!==null?(ye=re.max.x-re.min.x,Le=re.max.y-re.min.y,ze=re.isBox3?re.max.z-re.min.z:1,Ge=re.min.x,$e=re.min.y,Qe=re.isBox3?re.min.z:0):(ye=Tt.width,Le=Tt.height,ze=Tt.depth||1,Ge=0,$e=0,Qe=0),me!==null?(We=me.x,at=me.y,Ft=me.z):(We=0,at=0,Ft=0);let se=Q.convert($.format),ft=Q.convert($.type),nt;$.isData3DTexture?(oe.setTexture3D($,0),nt=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(oe.setTexture2DArray($,0),nt=I.TEXTURE_2D_ARRAY):(oe.setTexture2D($,0),nt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let Ht=I.getParameter(I.UNPACK_ROW_LENGTH),Xt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),rt=I.getParameter(I.UNPACK_SKIP_PIXELS),qe=I.getParameter(I.UNPACK_SKIP_ROWS),_n=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Qe);let Pi=A.isDataArrayTexture||A.isData3DTexture,On=$.isDataArrayTexture||$.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let jn=ae.get(A),qn=ae.get($),Li=ae.get(jn.__renderTarget),xr=ae.get(qn.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,Li.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,xr.__webglFramebuffer);for(let Yn=0;Yn<ze;Yn++)Pi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,ee,Qe+Yn),A.isDepthTexture?(On&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ae.get($).__webglTexture,ee,Ft+Yn),I.blitFramebuffer(Ge,$e,ye,Le,We,at,ye,Le,I.DEPTH_BUFFER_BIT,I.NEAREST)):On?I.copyTexSubImage3D(nt,ee,We,at,Ft+Yn,Ge,$e,ye,Le):I.copyTexSubImage2D(nt,ee,We,at,Ft+Yn,Ge,$e,ye,Le);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else On?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(nt,ee,We,at,Ft,ye,Le,ze,se,ft,Tt.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(nt,ee,We,at,Ft,ye,Le,ze,se,Tt.data):I.texSubImage3D(nt,ee,We,at,Ft,ye,Le,ze,se,ft,Tt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ee,We,at,ye,Le,se,ft,Tt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ee,We,at,Tt.width,Tt.height,se,Tt.data):I.texSubImage2D(I.TEXTURE_2D,ee,We,at,ye,Le,se,ft,Tt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,rt),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_n),ee===0&&$.generateMipmaps&&I.generateMipmap(nt),j.unbindTexture()},this.copyTextureToTexture3D=function(A,$,re=null,me=null,ee=0){return A.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,me=arguments[1]||null,A=arguments[2],$=arguments[3],ee=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,$,re,me,ee)},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&oe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?oe.setTextureCube(A,0):A.isData3DTexture?oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?oe.setTexture2DArray(A,0):oe.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){C=0,B=0,V=null,j.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var rs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new T,wo=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ss=class extends wi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,Vs=new T,kr=new T,Hr=new T,Vr=new ve,Gs=new ve,kd=new et,Ya=new T,Ws=new T,Za=new T,id=new ve,kl=new ve,rd=new ve,ia=class extends sn{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jc(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new wo(n,3,0,!1)),zr.setAttribute("uv",new wo(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),kd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Hr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Ja(Ya.set(-.5,-.5,0),Hr,o,kr,i,s),Ja(Ws.set(.5,-.5,0),Hr,o,kr,i,s),Ja(Za.set(.5,.5,0),Hr,o,kr,i,s),id.set(0,0),kl.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(Ya,Ws,Za,!1,Vs);if(a===null&&(Ja(Ws.set(-.5,.5,0),Hr,o,kr,i,s),kl.set(0,1),a=e.ray.intersectTriangle(Ya,Za,Ws,!1,Vs),a===null))return;let u=e.ray.origin.distanceTo(Vs);u<e.near||u>e.far||t.push({distance:u,point:Vs.clone(),uv:xi.getInterpolation(Vs,Ya,Ws,Za,id,kl,rd,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ja(r,e,t,n,i,s){Vr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Gs.x=s*Vr.x-i*Vr.y,Gs.y=i*Vr.x+s*Vr.y):Gs.copy(Vr),r.copy(e),r.x+=Gs.x,r.y+=Gs.y,r.applyMatrix4(kd)}var P0=new T,L0=new T;var I0=new T,D0=new mt,U0=new mt,N0=new T,O0=new et,B0=new T,z0=new Ln,k0=new et,H0=new hr;var qc=class extends xn{constructor(e=null,t=1,n=1,i,s,o,a,u,l=1003,d=1003,h,p){super(null,o,a,u,l,d,i,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},V0=new et,G0=new et;var To=class extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new et,sd=new et,Ka=[],ad=new Pn,Xf=new et,Xs=new _t,js=new Ln,Wi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),ad.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),js.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),e.ray.intersectsSphere(js)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gr),sd.multiplyMatrices(n,Gr),Xs.matrixWorld=sd,Xs.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let u=Ka[o];u.instanceId=s,u.object=this,t.push(u)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(i*this.count),i,this.count,Eh,oi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,u=i*e;s[u]=a,s.set(n,u+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},W0=new et,X0=new Je(1,1,1),j0=new ns,q0=new Pn,Y0=new Ln,Z0=new T,J0=new T,K0=new T,$0=new Yc,Q0=new _t;var eg=new T,tg=new T,ng=new et,ig=new hr,rg=new Ln,sg=new T,ag=new T;var og=new T,lg=new T;var ra=class extends wi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new et,Zc=new hr,$a=new Ln,Qa=new T,sa=class extends sn{constructor(e=new Ct,t=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),$a.radius+=s,e.ray.intersectsSphere($a)===!1)return;od.copy(i).invert(),Zc.copy(e.ray).applyMatrix4(od);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,l=n.index,d=n.attributes.position;if(l!==null)for(let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);h<p;h++){let f=l.getX(h);Qa.fromBufferAttribute(d,f),ld(Qa,f,u,i,e,t,this)}else for(let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);h<p;h++)Qa.fromBufferAttribute(d,h),ld(Qa,h,u,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function ld(r,e,t,n,i,s,o){let a=Zc.distanceSqToPoint(r);if(a<t){let u=new T;Zc.closestPointToPoint(r,u),u.applyMatrix4(n);let l=i.ray.origin.distanceTo(u);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ur=class extends xn{constructor(e,t,n,i,s,o,a,u,l){super(e,t,n,i,s,o,a,u,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;o=t||e*n[s-1];let a,u=0,l=s-1;for(;u<=l;)if(i=Math.floor(u+(l-u)/2),a=n[i]-o,a<0)u=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===o)return i/(s-1);let d=n[i];return(i+(o-d)/(n[i+1]-d))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),u=t||(o.isVector2?new ve:new T);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,i=[],s=[],o=[],a=new T,u=new et;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new T)}s[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,d=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(u.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(rn(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(u.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends Vn{constructor(e=0,t=0,n=1,i=1,s=0,o=2*Math.PI,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new ve){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=o?0:i),this.aClockwise!==!0||o||(s===i?s=-i:s-=i);let a=this.aStartAngle+e*s,u=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=u-this.aX,f=l-this.aY;u=p*d-f*h+this.aX,l=p*h+f*d+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends aa{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let r=0,e=0,t=0,n=0;function i(s,o,a,u){r=s,e=a,t=-3*s+3*o-2*a-u,n=2*s-2*o+a+u}return{initCatmullRom:function(s,o,a,u,l){i(o,a,l*(a-s),l*(u-o))},initNonuniformCatmullRom:function(s,o,a,u,l,d,h){let p=(o-s)/l-(a-s)/(l+d)+(a-o)/d,f=(a-o)/d-(u-o)/(d+h)+(u-a)/h;p*=d,f*=d,i(o,a,p,f)},calc:function(s){let o=s*s;return r+e*s+t*o+n*(o*s)}}}var eo=new T,Hl=new Rh,Vl=new Rh,Gl=new Rh,as=class extends Vn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a,u,l=Math.floor(o),d=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:d===0&&l===s-1&&(l=s-2,d=1),this.closed||l>0?a=i[(l-1)%s]:(eo.subVectors(i[0],i[1]).add(i[0]),a=eo);let h=i[l%s],p=i[(l+1)%s];if(this.closed||l+2<s?u=i[(l+2)%s]:(eo.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=eo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(a.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(u),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Hl.initNonuniformCatmullRom(a.x,h.x,p.x,u.x,m,y,g),Vl.initNonuniformCatmullRom(a.y,h.y,p.y,u.y,m,y,g),Gl.initNonuniformCatmullRom(a.z,h.z,p.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(a.x,h.x,p.x,u.x,this.tension),Vl.initCatmullRom(a.y,h.y,p.y,u.y,this.tension),Gl.initCatmullRom(a.z,h.z,p.z,u.z,this.tension));return n.set(Hl.calc(d),Vl.calc(d),Gl.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(r,e,t,n,i){let s=.5*(n-e),o=.5*(i-t),a=r*r;return(2*t-2*n+s+o)*(r*a)+(-3*t+3*n-2*s-o)*a+s*r+t}function Js(r,e,t,n){return function(i,s){let o=1-i;return o*o*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function Ks(r,e,t,n,i){return function(s,o){let a=1-s;return a*a*a*o}(r,e)+function(s,o){let a=1-s;return 3*a*a*s*o}(r,t)+function(s,o){return 3*(1-s)*s*s*o}(r,n)+function(s,o){return s*s*s*o}(r,i)}var Ao=class extends Vn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,i.x,s.x,o.x,a.x),Ks(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Vn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,i.x,s.x,o.x,a.x),Ks(e,i.y,s.y,o.y,a.y),Ks(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends Vn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Vn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Vn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Js(e,i.x,s.x,o.x),Js(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Vn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Js(e,i.x,s.x,o.x),Js(e,i.y,s.y,o.y),Js(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,u=i[o===0?o:o-1],l=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(cd(a,u.x,l.x,d.x,h.x),cd(a,u.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:as,CubicBezierCurve:Ao,CubicBezierCurve3:Kc,EllipseCurve:aa,LineCurve:Ro,LineCurve3:$c,QuadraticBezierCurve:Co,QuadraticBezierCurve3:Fo,SplineCurve:Po}),Qc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],u=a.getLength(),l=u===0?0:1-o/u;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(a);for(let l=0;l<u.length;l++){let d=u[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Lo[i.type]().fromJSON(i))}return this}},Ti=class extends Qc{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ro(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Co(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Ao(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Po(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,u){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,i,s,o,a,u),this}absellipse(e,t,n,i,s,o,a,u){let l=new aa(e,t,n,i,s,o,a,u);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Io=class r extends Ct{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rn(i,0,2*Math.PI);let s=[],o=[],a=[],u=[],l=[],d=1/t,h=new T,p=new ve,f=new T,m=new T,y=new T,g=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,f.x=1*_,f.y=-g,f.z=0*_,y.copy(f),f.normalize(),u.push(f.x,f.y,f.z);break;case e.length-1:u.push(y.x,y.y,y.z);break;default:g=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,f.x=1*_,f.y=-g,f.z=0*_,m.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),u.push(f.x,f.y,f.z),y.copy(m)}for(let v=0;v<=t;v++){let x=n+v*d*i,E=Math.sin(x),F=Math.cos(x);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*E,h.y=e[C].y,h.z=e[C].x*F,o.push(h.x,h.y,h.z),p.x=v/t,p.y=C/(e.length-1),a.push(p.x,p.y);let B=u[3*C+0]*E,V=u[3*C+1],L=u[3*C+0]*F;l.push(B,V,L)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let E=x+v*e.length,F=E,C=E+e.length,B=E+e.length+1,V=E+1;s.push(F,C,V),s.push(B,V,C)}this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},os=class r extends Io{constructor(e=1,t=1,n=4,i=8){let s=new Ti;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},ls=class r extends Ct{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],u=[],l=new T,d=new ve;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,u.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xi=class r extends Ct{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,u=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};let l=this;i=Math.floor(i),s=Math.floor(s);let d=[],h=[],p=[],f=[],m=0,y=[],g=n/2,_=0;function v(x){let E=m,F=new ve,C=new T,B=0,V=x===!0?e:t,L=x===!0?1:-1;for(let q=1;q<=i;q++)h.push(0,g*L,0),p.push(0,L,0),f.push(.5,.5),m++;let U=m;for(let q=0;q<=i;q++){let z=q/i*u+a,Z=Math.cos(z),W=Math.sin(z);C.x=V*W,C.y=g*L,C.z=V*Z,h.push(C.x,C.y,C.z),p.push(0,L,0),F.x=.5*Z+.5,F.y=.5*W*L+.5,f.push(F.x,F.y),m++}for(let q=0;q<i;q++){let z=E+q,Z=U+q;x===!0?d.push(Z,Z+1,z):d.push(Z+1,Z,z),B+=3}l.addGroup(_,B,x===!0?1:2),_+=B}(function(){let x=new T,E=new T,F=0,C=(t-e)/n;for(let B=0;B<=s;B++){let V=[],L=B/s,U=L*(t-e)+e;for(let q=0;q<=i;q++){let z=q/i,Z=z*u+a,W=Math.sin(Z),K=Math.cos(Z);E.x=U*W,E.y=-L*n+g,E.z=U*K,h.push(E.x,E.y,E.z),x.set(W,C,K).normalize(),p.push(x.x,x.y,x.z),f.push(z,1-L),V.push(m++)}y.push(V)}for(let B=0;B<i;B++)for(let V=0;V<s;V++){let L=y[V][B],U=y[V+1][B],q=y[V+1][B+1],z=y[V][B+1];(e>0||V!==0)&&(d.push(L,U,z),F+=3),(t>0||V!==s-1)&&(d.push(U,q,z),F+=3)}l.addGroup(_,F,0),_+=F})(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mn=class r extends Xi{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dr=class r extends Ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];function a(p,f,m,y){let g=y+1,_=[];for(let v=0;v<=g;v++){_[v]=[];let x=p.clone().lerp(m,v/g),E=f.clone().lerp(m,v/g),F=g-v;for(let C=0;C<=F;C++)_[v][C]=C===0&&v===g?x:x.clone().lerp(E,C/F)}for(let v=0;v<g;v++)for(let x=0;x<2*(g-v)-1;x++){let E=Math.floor(x/2);x%2==0?(u(_[v][E+1]),u(_[v+1][E]),u(_[v][E])):(u(_[v][E+1]),u(_[v+1][E+1]),u(_[v+1][E]))}}function u(p){s.push(p.x,p.y,p.z)}function l(p,f){let m=3*p;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function d(p,f,m,y){y<0&&p.x===1&&(o[f]=p.x-1),m.x===0&&m.z===0&&(o[f]=y/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}(function(p){let f=new T,m=new T,y=new T;for(let g=0;g<t.length;g+=3)l(t[g+0],f),l(t[g+1],m),l(t[g+2],y),a(f,m,y,p)})(i),function(p){let f=new T;for(let m=0;m<s.length;m+=3)f.x=s[m+0],f.y=s[m+1],f.z=s[m+2],f.normalize().multiplyScalar(p),s[m+0]=f.x,s[m+1]=f.y,s[m+2]=f.z}(n),function(){let p=new T;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let y=h(p)/2/Math.PI+.5,g=(f=p,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);o.push(y,1-g)}var f;(function(){let m=new T,y=new T,g=new T,_=new T,v=new ve,x=new ve,E=new ve;for(let F=0,C=0;F<s.length;F+=9,C+=6){m.set(s[F+0],s[F+1],s[F+2]),y.set(s[F+3],s[F+4],s[F+5]),g.set(s[F+6],s[F+7],s[F+8]),v.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),E.set(o[C+4],o[C+5]),_.copy(m).add(y).add(g).divideScalar(3);let B=h(_);d(v,C+0,m,B),d(x,C+2,y,B),d(E,C+4,g,B)}})(),function(){for(let m=0;m<o.length;m+=6){let y=o[m+0],g=o[m+2],_=o[m+4],v=Math.max(y,g,_),x=Math.min(y,g,_);v>.9&&x<.1&&(y<.2&&(o[m+0]+=1),g<.2&&(o[m+2]+=1),_<.2&&(o[m+4]+=1))}}()}(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},eh=class r extends dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},to=new T,no=new T,Wl=new T,io=new xi,th=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(po*t),o=e.getIndex(),a=e.getAttribute("position"),u=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),p={},f=[];for(let m=0;m<u;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:g,c:_}=io;if(y.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),_.fromBufferAttribute(a,l[2]),io.getNormal(Wl),h[0]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let x=(v+1)%3,E=h[v],F=h[x],C=io[d[v]],B=io[d[x]],V=`${E}_${F}`,L=`${F}_${E}`;L in p&&p[L]?(Wl.dot(p[L].normal)<=s&&(f.push(C.x,C.y,C.z),f.push(B.x,B.y,B.z)),p[L]=null):V in p||(p[V]={index0:l[v],index1:l[x],normal:Wl.clone()})}}for(let m in p)if(p[m]){let{index0:y,index1:g}=p[m];to.fromBufferAttribute(a,y),no.fromBufferAttribute(a,g),f.push(to.x,to.y,to.z),f.push(no.x,no.y,no.z)}this.setAttribute("position",new Xe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yt=class extends Ti{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ti().fromJSON(i))}return this}},jf=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=hd(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,u,l,d,h,p,f;if(n&&(s=function(m,y,g,_){let v=[],x,E,F,C,B;for(x=0,E=y.length;x<E;x++)F=y[x]*_,C=x<E-1?y[x+1]*_:m.length,B=hd(m,F,C,_,!1),B===B.next&&(B.steiner=!0),v.push(e0(B));for(v.sort(Kf),x=0;x<v.length;x++)g=$f(v[x],g);return g}(r,e,s,t)),r.length>80*t){a=l=r[0],u=d=r[1];for(let m=t;m<i;m+=t)h=r[m],p=r[m+1],h<a&&(a=h),p<u&&(u=p),h>l&&(l=h),p>d&&(d=p);f=Math.max(l-a,d-u),f=f!==0?32767/f:0}return oa(s,o,t,a,u,f,0),o};function hd(r,e,t,n,i){let s,o;if(i===function(a,u,l,d){let h=0;for(let p=u,f=l-d;p<l;p+=d)h+=(a[f]-a[p])*(a[p+1]+a[f+1]),f=p;return h}(r,e,t,n)>0)for(s=e;s<t;s+=n)o=ud(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=ud(s,r[s],r[s+1],o);return o&&Ho(o,o.next)&&(ca(o),o=o.next),o}function pr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ho(n,n.next)&&Bt(n.prev,n,n.next)!==0)n=n.next;else{if(ca(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function oa(r,e,t,n,i,s,o){if(!r)return;!o&&s&&function(d,h,p,f){let m=d;do m.z===0&&(m.z=nh(m.x,m.y,h,p,f)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==d);m.prevZ.nextZ=null,m.prevZ=null,function(y){let g,_,v,x,E,F,C,B,V=1;do{for(_=y,y=null,E=null,F=0;_;){for(F++,v=_,C=0,g=0;g<V&&(C++,v=v.nextZ,v);g++);for(B=V;C>0||B>0&&v;)C!==0&&(B===0||!v||_.z<=v.z)?(x=_,_=_.nextZ,C--):(x=v,v=v.nextZ,B--),E?E.nextZ=x:y=x,x.prevZ=E,E=x;_=v}E.nextZ=null,V*=2}while(F>1)}(m)}(r,n,i,s);let a,u,l=r;for(;r.prev!==r.next;)if(a=r.prev,u=r.next,s?Yf(r,n,i,s):qf(r))e.push(a.i/t|0),e.push(r.i/t|0),e.push(u.i/t|0),ca(r),r=u.next,l=u.next;else if((r=u)===l){o?o===1?oa(r=Zf(pr(r),e,t),e,t,n,i,s,2):o===2&&Jf(r,e,t,n,i,s):oa(pr(r),e,t,n,i,s,1);break}}function qf(r){let e=r.prev,t=r,n=r.next;if(Bt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,u=t.y,l=n.y,d=i<s?i<o?i:o:s<o?s:o,h=a<u?a<l?a:l:u<l?u:l,p=i>s?i>o?i:o:s>o?s:o,f=a>u?a>l?a:l:u>l?u:l,m=n.next;for(;m!==e;){if(m.x>=d&&m.x<=p&&m.y>=h&&m.y<=f&&jr(i,a,s,u,o,l,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yf(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Bt(i,s,o)>=0)return!1;let a=i.x,u=s.x,l=o.x,d=i.y,h=s.y,p=o.y,f=a<u?a<l?a:l:u<l?u:l,m=d<h?d<p?d:p:h<p?h:p,y=a>u?a>l?a:l:u>l?u:l,g=d>h?d>p?d:p:h>p?h:p,_=nh(f,m,e,t,n),v=nh(y,g,e,t,n),x=r.prevZ,E=r.nextZ;for(;x&&x.z>=_&&E&&E.z<=v;){if(x.x>=f&&x.x<=y&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&jr(a,d,u,h,l,p,x.x,x.y)&&Bt(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=f&&E.x<=y&&E.y>=m&&E.y<=g&&E!==i&&E!==o&&jr(a,d,u,h,l,p,E.x,E.y)&&Bt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=_;){if(x.x>=f&&x.x<=y&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&jr(a,d,u,h,l,p,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=y&&E.y>=m&&E.y<=g&&E!==i&&E!==o&&jr(a,d,u,h,l,p,E.x,E.y)&&Bt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Zf(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ho(i,s)&&Hd(i,n,n.next,s)&&la(i,s)&&la(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),ca(n),ca(n.next),n=r=s),n=n.next}while(n!==r);return pr(n)}function Jf(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t0(o,a)){let u=Vd(o,a);return o=pr(o,o.next),u=pr(u,u.next),oa(o,e,t,n,i,s,0),void oa(u,e,t,n,i,s,0)}a=a.next}o=o.next}while(o!==r)}function Kf(r,e){return r.x-e.x}function $f(r,e){let t=function(i,s){let o,a=s,u=-1/0,l=i.x,d=i.y;do{if(d<=a.y&&d>=a.next.y&&a.next.y!==a.y){let g=a.x+(d-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=l&&g>u&&(u=g,o=a.x<a.next.x?a:a.next,g===l))return o}a=a.next}while(a!==s);if(!o)return null;let h=o,p=o.x,f=o.y,m,y=1/0;a=o;do l>=a.x&&a.x>=p&&l!==a.x&&jr(d<f?l:u,d,p,f,d<f?u:l,d,a.x,a.y)&&(m=Math.abs(d-a.y)/(l-a.x),la(a,i)&&(m<y||m===y&&(a.x>o.x||a.x===o.x&&Qf(o,a)))&&(o=a,y=m)),a=a.next;while(a!==h);return o}(r,e);if(!t)return e;let n=Vd(t,r);return pr(n,n.next),pr(t,t.next)}function Qf(r,e){return Bt(r.prev,r,e.prev)<0&&Bt(e.next,r,r.next)<0}function nh(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function e0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function jr(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function t0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Hd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(la(r,e)&&la(e,r)&&function(t,n){let i=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(Bt(r.prev,r,e.prev)||Bt(r,e.prev,e))||Ho(r,e)&&Bt(r.prev,r,r.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ho(r,e){return r.x===e.x&&r.y===e.y}function Hd(r,e,t,n){let i=so(Bt(r,e,t)),s=so(Bt(r,e,n)),o=so(Bt(t,n,r)),a=so(Bt(t,n,e));return i!==s&&o!==a||!(i!==0||!ro(r,t,e))||!(s!==0||!ro(r,n,e))||!(o!==0||!ro(t,r,n))||!(a!==0||!ro(t,e,n))}function ro(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function so(r){return r>0?1:r<0?-1:0}function la(r,e){return Bt(r.prev,r,r.next)<0?Bt(r,e,r.next)>=0&&Bt(r,r.prev,e)>=0:Bt(r,e,r.prev)<0||Bt(r,r.next,e)<0}function Vd(r,e){let t=new ih(r.i,r.x,r.y),n=new ih(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ud(r,e,t,n){let i=new ih(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ca(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ih(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Hi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];dd(e),pd(n,e);let o=e.length;t.forEach(dd);for(let u=0;u<t.length;u++)i.push(o),o+=t[u].length,pd(n,t[u]);let a=jf(n,i);for(let u=0;u<a.length;u+=3)s.push(a.slice(u,u+3));return s}};function dd(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function pd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var mr=class r extends Ct{constructor(e=new Yt([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,u=e.length;a<u;a++)o(e[a]);function o(a){let u=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:n0,x,E,F,C,B,V=!1;_&&(x=_.getSpacedPoints(d),V=!0,p=!1,E=_.computeFrenetFrames(d,!1),F=new T,C=new T,B=new T),p||(g=0,f=0,m=0,y=0);let L=a.extractPoints(l),U=L.shape,q=L.holes;if(!Hi.isClockWise(U)){U=U.reverse();for(let G=0,D=q.length;G<D;G++){let k=q[G];Hi.isClockWise(k)&&(q[G]=k.reverse())}}let z=Hi.triangulateShape(U,q),Z=U;for(let G=0,D=q.length;G<D;G++){let k=q[G];U=U.concat(k)}function W(G,D,k){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(D,k)}let K=U.length,ie=z.length;function pe(G,D,k){let w,O,Y,ue=G.x-D.x,j=G.y-D.y,le=k.x-G.x,ae=k.y-G.y,oe=ue*ue+j*j,be=ue*ae-j*le;if(Math.abs(be)>Number.EPSILON){let Te=Math.sqrt(oe),Ne=Math.sqrt(le*le+ae*ae),Ve=D.x-j/Te,it=D.y+ue/Te,st=((k.x-ae/Ne-Ve)*ae-(k.y+le/Ne-it)*le)/(ue*ae-j*le);w=Ve+ue*st-G.x,O=it+j*st-G.y;let De=w*w+O*O;if(De<=2)return new ve(w,O);Y=Math.sqrt(De/2)}else{let Te=!1;ue>Number.EPSILON?le>Number.EPSILON&&(Te=!0):ue<-Number.EPSILON?le<-Number.EPSILON&&(Te=!0):Math.sign(j)===Math.sign(ae)&&(Te=!0),Te?(w=-j,O=ue,Y=Math.sqrt(oe)):(w=ue,O=j,Y=Math.sqrt(oe/2))}return new ve(w/Y,O/Y)}let he=[];for(let G=0,D=Z.length,k=D-1,w=G+1;G<D;G++,k++,w++)k===D&&(k=0),w===D&&(w=0),he[G]=pe(Z[G],Z[k],Z[w]);let Ce=[],Pe,de=he.concat();for(let G=0,D=q.length;G<D;G++){let k=q[G];Pe=[];for(let w=0,O=k.length,Y=O-1,ue=w+1;w<O;w++,Y++,ue++)Y===O&&(Y=0),ue===O&&(ue=0),Pe[w]=pe(k[w],k[Y],k[ue]);Ce.push(Pe),de=de.concat(Pe)}for(let G=0;G<g;G++){let D=G/g,k=f*Math.cos(D*Math.PI/2),w=m*Math.sin(D*Math.PI/2)+y;for(let O=0,Y=Z.length;O<Y;O++){let ue=W(Z[O],he[O],w);Me(ue.x,ue.y,-k)}for(let O=0,Y=q.length;O<Y;O++){let ue=q[O];Pe=Ce[O];for(let j=0,le=ue.length;j<le;j++){let ae=W(ue[j],Pe[j],w);Me(ae.x,ae.y,-k)}}}let fe=m+y;for(let G=0;G<K;G++){let D=p?W(U[G],de[G],fe):U[G];V?(C.copy(E.normals[0]).multiplyScalar(D.x),F.copy(E.binormals[0]).multiplyScalar(D.y),B.copy(x[0]).add(C).add(F),Me(B.x,B.y,B.z)):Me(D.x,D.y,0)}for(let G=1;G<=d;G++)for(let D=0;D<K;D++){let k=p?W(U[D],de[D],fe):U[D];V?(C.copy(E.normals[G]).multiplyScalar(k.x),F.copy(E.binormals[G]).multiplyScalar(k.y),B.copy(x[G]).add(C).add(F),Me(B.x,B.y,B.z)):Me(k.x,k.y,h/d*G)}for(let G=g-1;G>=0;G--){let D=G/g,k=f*Math.cos(D*Math.PI/2),w=m*Math.sin(D*Math.PI/2)+y;for(let O=0,Y=Z.length;O<Y;O++){let ue=W(Z[O],he[O],w);Me(ue.x,ue.y,h+k)}for(let O=0,Y=q.length;O<Y;O++){let ue=q[O];Pe=Ce[O];for(let j=0,le=ue.length;j<le;j++){let ae=W(ue[j],Pe[j],w);V?Me(ae.x,ae.y+x[d-1].y,x[d-1].x+k):Me(ae.x,ae.y,h+k)}}}function Ae(G,D){let k=G.length;for(;--k>=0;){let w=k,O=k-1;O<0&&(O=G.length-1);for(let Y=0,ue=d+2*g;Y<ue;Y++){let j=K*Y,le=K*(Y+1);P(D+w+j,D+O+j,D+O+le,D+w+le)}}}function Me(G,D,k){u.push(G),u.push(D),u.push(k)}function ge(G,D,k){R(G),R(D),R(k);let w=i.length/3,O=v.generateTopUV(n,i,w-3,w-2,w-1);X(O[0]),X(O[1]),X(O[2])}function P(G,D,k,w){R(G),R(D),R(w),R(D),R(k),R(w);let O=i.length/3,Y=v.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);X(Y[0]),X(Y[1]),X(Y[3]),X(Y[1]),X(Y[2]),X(Y[3])}function R(G){i.push(u[3*G+0]),i.push(u[3*G+1]),i.push(u[3*G+2])}function X(G){s.push(G.x),s.push(G.y)}(function(){let G=i.length/3;if(p){let D=0,k=K*D;for(let w=0;w<ie;w++){let O=z[w];ge(O[2]+k,O[1]+k,O[0]+k)}D=d+2*g,k=K*D;for(let w=0;w<ie;w++){let O=z[w];ge(O[0]+k,O[1]+k,O[2]+k)}}else{for(let D=0;D<ie;D++){let k=z[D];ge(k[2],k[1],k[0])}for(let D=0;D<ie;D++){let k=z[D];ge(k[0]+K*d,k[1]+K*d,k[2]+K*d)}}n.addGroup(G,i.length/3-G,0)})(),function(){let G=i.length/3,D=0;Ae(Z,D),D+=Z.length;for(let k=0,w=q.length;k<w;k++){let O=q[k];Ae(O,D),D+=O.length}n.addGroup(G,i.length/3-G,1)}()}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Lo[i.type]().fromJSON(i)),new r(n,e.options)}},n0={generateTopUV:function(r,e,t,n,i){let s=e[3*t],o=e[3*t+1],a=e[3*n],u=e[3*n+1],l=e[3*i],d=e[3*i+1];return[new ve(s,o),new ve(a,u),new ve(l,d)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[3*t],a=e[3*t+1],u=e[3*t+2],l=e[3*n],d=e[3*n+1],h=e[3*n+2],p=e[3*i],f=e[3*i+1],m=e[3*i+2],y=e[3*s],g=e[3*s+1],_=e[3*s+2];return Math.abs(a-d)<Math.abs(o-l)?[new ve(o,1-u),new ve(l,1-h),new ve(p,1-m),new ve(y,1-_)]:[new ve(a,1-u),new ve(d,1-h),new ve(f,1-m),new ve(g,1-_)]}},ha=class r extends dr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fr=class r extends dr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},rh=class r extends Ct{constructor(e=.5,t=1,n=32,i=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n);let a=[],u=[],l=[],d=[],h=e,p=(t-e)/(i=Math.max(1,i)),f=new T,m=new ve;for(let y=0;y<=i;y++){for(let g=0;g<=n;g++){let _=s+g/n*o;f.x=h*Math.cos(_),f.y=h*Math.sin(_),u.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,d.push(m.x,m.y)}h+=p}for(let y=0;y<i;y++){let g=y*(n+1);for(let _=0;_<n;_++){let v=_+g,x=v,E=v+n+1,F=v+n+2,C=v+1;a.push(x,E,C),a.push(E,F,C)}}this.setIndex(a),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ua=class r extends Ct{constructor(e=new Yt([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,u=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(a,u,d),a+=u,u=0;function l(d){let h=i.length/3,p=d.extractPoints(t),f=p.shape,m=p.holes;Hi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,_=m.length;g<_;g++){let v=m[g];Hi.isClockWise(v)===!0&&(m[g]=v.reverse())}let y=Hi.triangulateShape(f,m);for(let g=0,_=m.length;g<_;g++){let v=m[g];f=f.concat(v)}for(let g=0,_=f.length;g<_;g++){let v=f[g];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,_=y.length;g<_;g++){let v=y[g],x=v[0]+h,E=v[1]+h,F=v[2]+h;n.push(x,E,F),u+=3}}this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(s,3)),this.setAttribute("uv",new Xe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}},Dn=class r extends Ct{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+a,Math.PI),l=0,d=[],h=new T,p=new T,f=[],m=[],y=[],g=[];for(let _=0;_<=n;_++){let v=[],x=_/n,E=0;_===0&&o===0?E=.5/t:_===n&&u===Math.PI&&(E=-.5/t);for(let F=0;F<=t;F++){let C=F/t;h.x=-e*Math.cos(i+C*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+C*s)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),g.push(C+E,1-x),v.push(l++)}d.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let x=d[_][v+1],E=d[_][v],F=d[_+1][v],C=d[_+1][v+1];(_!==0||o>0)&&f.push(x,E,C),(_!==n-1||u<Math.PI)&&f.push(E,F,C)}this.setIndex(f),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},sh=class r extends dr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ai=class r extends Ct{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],u=[],l=[],d=new T,h=new T,p=new T;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let y=m/i*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(y),h.y=(e+t*Math.cos(g))*Math.sin(y),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let y=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,_=(i+1)*(f-1)+m,v=(i+1)*f+m;o.push(y,g,v),o.push(g,_,v)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ah=class r extends Ct{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],u=[],l=[],d=[],h=new T,p=new T,f=new T,m=new T,y=new T,g=new T,_=new T;for(let x=0;x<=n;++x){let E=x/n*s*Math.PI*2;v(E,s,o,e,f),v(E+.01,s,o,e,m),g.subVectors(m,f),_.addVectors(m,f),y.crossVectors(g,_),_.crossVectors(y,g),y.normalize(),_.normalize();for(let F=0;F<=i;++F){let C=F/i*Math.PI*2,B=-t*Math.cos(C),V=t*Math.sin(C);h.x=f.x+(B*_.x+V*y.x),h.y=f.y+(B*_.y+V*y.y),h.z=f.z+(B*_.z+V*y.z),u.push(h.x,h.y,h.z),p.subVectors(h,f).normalize(),l.push(p.x,p.y,p.z),d.push(x/n),d.push(F/i)}}for(let x=1;x<=n;x++)for(let E=1;E<=i;E++){let F=(i+1)*(x-1)+(E-1),C=(i+1)*x+(E-1),B=(i+1)*x+E,V=(i+1)*(x-1)+E;a.push(F,C,V),a.push(C,B,V)}function v(x,E,F,C,B){let V=Math.cos(x),L=Math.sin(x),U=F/E*x,q=Math.cos(U);B.x=C*(2+q)*.5*V,B.y=C*(2+q)*L*.5,B.z=C*Math.sin(U)*.5}this.setIndex(a),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},cs=class r extends Ct{constructor(e=new Fo(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,u=new T,l=new ve,d=new T,h=[],p=[],f=[],m=[];function y(g){d=e.getPointAt(g/t,d);let _=o.normals[g],v=o.binormals[g];for(let x=0;x<=i;x++){let E=x/i*Math.PI*2,F=Math.sin(E),C=-Math.cos(E);u.x=C*_.x+F*v.x,u.y=C*_.y+F*v.y,u.z=C*_.z+F*v.z,u.normalize(),p.push(u.x,u.y,u.z),a.x=d.x+n*u.x,a.y=d.y+n*u.y,a.z=d.z+n*u.z,h.push(a.x,a.y,a.z)}}(function(){for(let g=0;g<t;g++)y(g);y(s===!1?t:0),function(){for(let g=0;g<=t;g++)for(let _=0;_<=i;_++)l.x=g/t,l.y=_/i,f.push(l.x,l.y)}(),function(){for(let g=1;g<=t;g++)for(let _=1;_<=i;_++){let v=(i+1)*(g-1)+(_-1),x=(i+1)*g+(_-1),E=(i+1)*g+_,F=(i+1)*(g-1)+_;m.push(v,x,F),m.push(x,E,F)}}()})(),this.setIndex(m),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oh=class extends Ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new T,s=new T;if(e.index!==null){let o=e.attributes.position,a=e.index,u=e.groups;u.length===0&&(u=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,d=u.length;l<d;++l){let h=u[l],p=h.start;for(let f=p,m=p+h.count;f<m;f+=3)for(let y=0;y<3;y++){let g=a.getX(f+y),_=a.getX(f+(y+1)%3);i.fromBufferAttribute(o,g),s.fromBufferAttribute(o,_),md(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,u=o.count/3;a<u;a++)for(let l=0;l<3;l++){let d=3*a+l,h=3*a+(l+1)%3;i.fromBufferAttribute(o,d),s.fromBufferAttribute(o,h),md(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function md(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var cg=Object.freeze({__proto__:null,BoxGeometry:es,CapsuleGeometry:os,CircleGeometry:ls,ConeGeometry:Mn,CylinderGeometry:Xi,DodecahedronGeometry:eh,EdgesGeometry:th,ExtrudeGeometry:mr,IcosahedronGeometry:ha,LatheGeometry:Io,OctahedronGeometry:fr,PlaneGeometry:ci,PolyhedronGeometry:dr,RingGeometry:rh,ShapeGeometry:ua,SphereGeometry:Dn,TetrahedronGeometry:sh,TorusGeometry:Ai,TorusKnotGeometry:ah,TubeGeometry:cs,WireframeGeometry:oh});var Vt=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ao(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function i0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var hs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break n}if(e>=s)break t;{let a=t[1];e<a&&(n=2,s=a);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0}}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],u=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:s=e,a=2*t-n;break;case uu:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case hu:o=e,u=2*n-t;break;case uu:o=1,u=n+i[1]-i[0];break;default:o=e-1,u=t}let l=.5*(n-t),d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(u-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),y=m*m,g=y*m,_=-p*g+2*p*y-p*m,v=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,x=(-1-f)*g+(1.5+f)*y+.5*m,E=f*g-f*y;for(let F=0;F!==a;++F)s[F]=_*o[d+F]+v*o[l+F]+x*o[u+F]+E*o[h+F];return s}},ch=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,d=(n-t)/(i-t),h=1-d;for(let p=0;p!==a;++p)s[p]=o[l+p]*h+o[u+p]*d;return s}},hh=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,u),e=!1;break}if(o!==null&&o>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,u,o),e=!1;break}o=u}if(i!==void 0&&i0(i))for(let a=0,u=i.length;a!==u;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dl,s=e.length-1,o=1;for(let a=1;a<s;++a){let u=!1,l=e[a];if(l!==e[a+1]&&(a!==1||l!==e[0]))if(i)u=!0;else{let d=a*n,h=d-n,p=d+n;for(let f=0;f!==n;++f){let m=t[d+f];if(m!==t[h+f]||m!==t[p+f]){u=!0;break}}}if(u){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,u=o*n,l=0;l!==n;++l)t[u+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=Ac;var or=class extends ni{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool",or.prototype.ValueBufferType=Array,or.prototype.DefaultInterpolation=mo,or.prototype.InterpolantFactoryMethodLinear=void 0,or.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ni{};uh.prototype.ValueTypeName="color";var dh=class extends ni{};dh.prototype.ValueTypeName="number";var ph=class extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=(n-t)/(i-t),l=e*a;for(let d=l+a;l!==d;l+=4)un.slerpFlat(s,0,o,l-a,o,l,u);return s}},Do=class extends ni{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion",Do.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends ni{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string",lr.prototype.ValueBufferType=Array,lr.prototype.DefaultInterpolation=mo,lr.prototype.InterpolantFactoryMethodLinear=void 0,lr.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends ni{};mh.prototype.ValueTypeName="vector";var fh=class{constructor(e,t,n){let i=this,s,o=!1,a=0,u=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){u++,o===!1&&i.onStart!==void 0&&i.onStart(d,a,u),o=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,u),a===u&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return s?s(d):d},this.setURLModifier=function(d){return s=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null}}},r0=new fh,gh=class{constructor(e){this.manager=e!==void 0?e:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gh.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Uo=class extends da{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xl=new et,fd=new T,gd=new T,No=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var vd=new et,qs=new T,jl=new T,vh=class extends No{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(qs),jl.copy(n.position),jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jl),n.updateMatrixWorld(),i.makeTranslation(-qs.x,-qs.y,-qs.z),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},pa=class extends da{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_h=class extends No{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hg=new et,ug=new et,dg=new et;var pg=new T,mg=new un,fg=new T,gg=new T;var vg=new T,_g=new un,yg=new T,xg=new T;var Ch="\\[\\]\\.:\\/",s0=new RegExp("["+Ch+"]","g"),ql="[^"+Ch+"]",a0="[^"+Ch.replace("\\.","")+"]",o0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ql)+/(WCOD+)?/.source.replace("WCOD",a0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql)+"$"),l0=["material","materials","bones","map"],Ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);l0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let u=n(a.children);if(u)return u}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=class{constructor(r,e,t){let n=t||Ut.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray],Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var _d=new et,Oo=class{constructor(e,t,n=0,i=1/0){this.ray=new hr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(e,t=!0,n=[]){return yh(e,this,n,t),n.sort(yd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)yh(e[i],this,n,t);return n.sort(yd),n}};function yd(r,e){return r.distance-e.distance}function yh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)yh(s[o],e,t,!0)}}var Sg=new ve;var Eg=new T,bg=new T;var wg=new T;var Tg=new T,Ag=new et,Rg=new et;var Cg=new T,Fg=new Je,Pg=new Je;var Lg=new T,Ig=new T,Dg=new T;var Ug=new T,Ng=new na;var Og=new Pn;var Bg=new T;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yl}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yl);var ps=Math.PI/180,c0=(r,e,t)=>r+(e-r)*t,ui=r=>new Je(r),Wd={anh:["#FFD8C0","#4B2D22","#5452B4","#FFFFFF","#7F97C6","#A9BCDF","#FFFFFF","#F7A9C2","#2B2233","#CFF0FF"],em:["#FFDCC7","#8C4F33","#F26C9C","#FFF3EA","#FFF7F0","#FFFFFF","#EF5289","#FF4F86","#2B2233","#FFE9F2"],huy:["#FFD8C0","#2A1E22","#EE4F85","#FFFFFF","#FFF6EE","#FFDDE8","#FFFFFF","#D93A72","#2B2233","#CFF0FF"]},h0=[.56,.36,.86,.8,.84,.8,.36,.32,.22,.2],_a={rest:{oL:1,oR:1,happy:0,heart:0,brow:0,raise:0,blush:.55,mouth:0,smile:.7,w:.022},smile:{oL:1,oR:1,happy:0,heart:0,brow:0,raise:.2,blush:.7,mouth:.55,smile:1,w:.028},joy:{oL:1,oR:1,happy:1,heart:0,brow:0,raise:.5,blush:.9,mouth:1,smile:1,w:.032},sad:{oL:.82,oR:.82,happy:0,heart:0,brow:1,raise:-.2,blush:.2,mouth:0,smile:-1,w:.02},wow:{oL:1.12,oR:1.12,happy:0,heart:0,brow:0,raise:1,blush:.5,mouth:.6,smile:0,w:.013},love:{oL:1,oR:1,happy:0,heart:1,brow:0,raise:.6,blush:1,mouth:.8,smile:1,w:.028},shy:{oL:.8,oR:.8,happy:0,heart:0,brow:.5,raise:0,blush:1.25,mouth:0,smile:.5,w:.014},wink:{oL:1,oR:0,happy:0,heart:0,brow:0,raise:.3,blush:.8,mouth:.7,smile:1,w:.026},cold:{oL:.5,oR:.5,happy:0,heart:0,brow:-.8,raise:-.5,blush:0,mouth:0,smile:-.35,w:.016},type:{oL:.8,oR:.8,happy:0,heart:0,brow:0,raise:0,blush:.5,mouth:0,smile:.3,w:.012},sleep:{oL:0,oR:0,happy:0,heart:0,brow:0,raise:-.3,blush:.6,mouth:0,smile:.4,w:.012},peek:{oL:1.08,oR:1.08,happy:0,heart:0,brow:.5,raise:.6,blush:1.2,mouth:.25,smile:.2,w:.012}},u0=`
uniform vec3 uPal[10]; uniform float uRgh[10];
uniform vec3 uHeadC, uIrisA, uIrisB, uLine, uBrow; uniform vec4 uFA, uFB, uFC; uniform float uIsHead, uGlow;
varying vec4 vInfo; varying vec3 vLoc; varying vec3 vONrm;
float fEll(vec2 p, vec2 r){ float k0=length(p/r), k1=length(p/(r*r)); return k0*(k0-1.)/max(k1,1e-5); }
float fSeg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h); }
float fHeart(vec2 p){ p.x=abs(p.x); if(p.y+p.x>1.) return length(p-vec2(.25,.75))-.35355; vec2 a=p-vec2(0.,1.), b=p-.5*max(p.x+p.y,0.); return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y); }
vec3 faceCol(vec3 base, vec3 lp){
  float m=smoothstep(.03,.075,lp.z); if(m<=0.) return base;
  vec2 f=lp.xy; float aa=max(fwidth(f.x),fwidth(f.y))*1.1+1e-5; vec3 c=base;
  #define FILL(d,col,al) c=mix(c,col,(1.-smoothstep(-aa,aa,d))*clamp(al,0.,1.)*m)
  for(int i=0;i<2;i++){
    float s=i==0?1.:-1.;
    vec2 b=f-vec2(s*.120,-.082);
    c=mix(c,vec3(1.,.45,.55),(1.-smoothstep(0.,1.,length(b/vec2(.044,.027))))*.5*min(uFB.z,1.4)*m);
    for(int k=-1;k<=1;k++){ float kx=float(k)*.013; FILL(fSeg(b,vec2(kx-.004,-.008),vec2(kx+.004,.008))-.0019,vec3(.97,.36,.48),uFB.z*.75); }
    float open=i==0?uFA.x:uFA.y;
    vec2 q=f-vec2(s*.080,-.030); q.x*=s;
    float o=max(open,.001), ry=.047*o; vec2 R=vec2(.037,ry);
    float vis=(1.-uFA.z)*(1.-uFA.w)*smoothstep(.1,.3,open);
    FILL(fEll(q-vec2(0.,.0055*o),R+vec2(.0045,.0068)),uLine,vis);
    vec2 gz=vec2(uFC.y*s,uFC.z)*vec2(.009,.007);
    vec3 iris=mix(uIrisB,uIrisA,smoothstep(-ry*.95,ry*.55,q.y));
    iris=mix(iris,uIrisA*.5,1.-smoothstep(-.003,.004,fEll(q-gz-vec2(0.,.003),vec2(.0165,.023*min(o,1.)))));
    iris=mix(iris,mix(uIrisB,vec3(1.),.45),(1.-smoothstep(0.,.02,length((q-gz-vec2(0.,-ry*.62))/vec2(1.5,1.))))*.75);
    iris=mix(iris,vec3(1.),1.-smoothstep(-aa,aa,length(q-gz*.4-vec2(-.013*s,.018*o))-.0118));
    iris=mix(iris,vec3(1.),1.-smoothstep(-aa,aa,length(q-gz*.4-vec2(.013*s,-.019*o))-.0056));
    iris=mix(iris,vec3(1.),(1.-smoothstep(-aa,aa,length(q-gz*.4-vec2(.019*s,-.008*o))-.0026))*.9);
    FILL(fEll(q,R),iris,vis);
    float shut=(1.-smoothstep(.1,.3,open))*(1.-uFA.z)*(1.-uFA.w);
    FILL(max(abs(length(q-vec2(0.,.030))-.036)-.0052,q.y+.001),uLine,shut);
    FILL(max(abs(length(q-vec2(0.,-.036))-.040)-.0058,-q.y-.010),uLine,uFA.z*(1.-uFA.w));
    vec2 hq=(q-vec2(0.,-.040))/.082;
    FILL(fHeart(hq)*.082,vec3(1.,.27,.52),uFA.w);
    FILL(length(q-vec2(-.014*s,.016))-.0085,vec3(1.),uFA.w);
    vec2 bc=vec2(0.,.074+uFB.y*.013);
    FILL(fSeg(q,bc+vec2(-.022,uFB.x*.013-.002),bc+vec2(.022,-uFB.x*.013))-.0042,uBrow,.92);
  }
  vec2 mq=f-vec2(0.,-.103); float sm=uFC.x, op=uFB.w, w=uFC.w, ao=smoothstep(.05,.22,op);
  float yc=-sm*.011*(1.-(mq.x*mq.x)/(w*w));
  FILL(max(abs(mq.y-yc)-.0031,abs(mq.x)-w),uLine,1.-ao);
  float h=.034*op+.004, dm=max(fEll(mq-vec2(0.,-h*.34),vec2(w,h)),mq.y-.0045-sm*.002*(1.-abs(mq.x)/w)*0.);
  FILL(dm-.0032,uLine,ao);
  FILL(dm,vec3(.56,.12,.22),ao);
  FILL(max(fEll(mq-vec2(0.,-h*1.02),vec2(w*.66,h*.56)),dm+.0015),vec3(1.,.52,.6),ao);
  return c;
}
vec3 slotCol(float s, vec3 lp){ vec3 c=uPal[int(s)]; if(uIsHead>.5&&s<.5) c=faceCol(c,lp); return c; }
`;function Xd(r){let e=new Vt({roughness:.6,metalness:0,envMapIntensity:1});return e.userData.u=r,e.onBeforeCompile=t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 info; varying vec4 vInfo; varying vec3 vLoc; varying vec3 vONrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vInfo=info; vLoc=position; vONrm=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+u0).replace("#include <color_fragment>",`#include <color_fragment>
        float s1=floor(vInfo.x*255.+.5), s2=floor(vInfo.y*255.+.5), sv=vInfo.z*2.-1.;
        float sw=max(fwidth(sv),.02), st=s1==s2?0.:smoothstep(-sw,sw,sv);
        vec3 lpF=vLoc-uHeadC;
        diffuseColor.rgb=mix(slotCol(s1,lpF),slotCol(s2,lpF),st);
        float slotN=st<.5?s1:s2, cav=vInfo.w;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(uRgh[int(s1)],uRgh[int(s2)],st);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if(slotN>8.5) totalEmissiveRadiance+=uPal[9]*uGlow;`).replace("#include <opaque_fragment>",`
        vec3 vdir=normalize(vViewPosition); float fres=pow(1.-clamp(dot(normal,vdir),0.,1.),3.2);
        outgoingLight*=mix(mix(diffuseColor.rgb,vec3(1.),.35)*.62,vec3(1.),cav);
        outgoingLight+=mix(diffuseColor.rgb,vec3(1.,.93,.95),.6)*fres*.34*cav;
        if(uIsHead>.5&&slotN>.5&&slotN<1.5){
          vec3 on=normalize(vONrm); float ang=atan(lpF.x,lpF.z);
          float band=on.y-.60+sin(ang*13.)*.035+sin(ang*29.)*.016;
          float ring=smoothstep(.085,.0,abs(band))*smoothstep(-.3,.25,on.z)*.26;
          outgoingLight+=mix(diffuseColor.rgb,vec3(1.,.96,.9),.75)*ring;
        }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"ltt-char-1",e}async function jd(r=window.MODELS||"assets/models/"){let[e,t]=await Promise.all([fetch(r+"chars.json").then(i=>i.json()),fetch(r+"chars.bin").then(i=>i.arrayBuffer())]),n={};for(let i in e){let s=e[i].base;n[i]=e[i].parts.map(o=>{let a=new Uint16Array(t,s+o.off[0],o.nv*3),u=new Int8Array(t,s+o.off[1],o.nv*3),l=new Float32Array(o.nv*3),d=new Float32Array(o.nv*3);for(let p=0;p<o.nv*3;p++){let f=p%3;l[p]=o.lo[f]+a[p]/65535*(o.hi[f]-o.lo[f]),d[p]=u[p]/127}let h=new Ct;return h.setAttribute("position",new zt(l,3)),h.setAttribute("normal",new zt(d,3)),h.setAttribute("info",new zt(new Uint8Array(t,s+o.off[2],o.nv*4),4,!0)),h.setIndex(new zt(new Uint16Array(t,s+o.off[3],o.ni),1)),h.computeBoundingSphere(),h.computeBoundingBox(),{...o,geo:h}})}return n.huy&&n.anh&&(n.huy=n.anh.map(i=>i.name==="head"?n.huy[0]:i)),n}var Vo=class{constructor(e,t){this.tag=t,this.root=new pt,this.J={},this.opt={},this.face={..._a.rest,gx:0,gy:0},this.goal={..._a.rest,gx:0,gy:0},this.blinkT=1.5+Math.random()*3,this.blink=0,this.t=Math.random()*10;let n=Wd[t].map(ui),i=t==="em";this.base=Wd[t].map(ui),this.u={uPal:{value:n},uRgh:{value:h0},uHeadC:{value:new T},uIsHead:{value:0},uGlow:{value:1.6},uIrisA:{value:ui(i?"#4A2418":"#33215E")},uIrisB:{value:ui(i?"#C4703F":"#8E6BE0")},uLine:{value:ui("#2A1622")},uBrow:{value:ui(i?"#6E3B26":"#3A2219")},uFA:{value:new mt(1,1,0,0)},uFB:{value:new mt(0,0,.5,0)},uFC:{value:new mt(.6,0,0,.022)}},this.matBody=Xd(this.u),this.matHead=Xd({...this.u,uIsHead:{value:1}});let s={};e[t].forEach(o=>{s[o.name]=o.pivot}),e[t].forEach(o=>{let a=new pt;a.name=o.name;let u=new _t(o.geo,o.name==="head"?this.matHead:this.matBody);u.castShadow=u.receiveShadow=!0,a.add(u);let l=o.parent?this.J[o.parent]:this.root,d=o.parent?s[o.parent]:[0,0,0];if(o.local){let h=e[t].find(p=>p.name===o.parent).hand;a.position.set(h[0]-d[0],h[1]-d[1],h[2]-d[2]),a.visible=!1}else a.position.set(o.pivot[0]-d[0],o.pivot[1]-d[1],o.pivot[2]-d[2]);o.opt&&(a.visible=!1,(this.opt[o.opt]=this.opt[o.opt]||[]).push({o:a,swap:o.swap})),o.face&&this.u.uHeadC.value.set(o.face[0]-o.pivot[0],o.face[1]-o.pivot[1],o.face[2]-o.pivot[2]),a.userData.rest=a.position.clone(),l.add(a),this.J[o.name]=a}),this.pose({})}wear(e,t){(this.opt[e]||[]).forEach(n=>{n.o.visible=!!t,n.swap&&(this.J[n.swap].children[0].visible=!t)})}pose(e,t=1){let n={armUL:[0,0,11],armUR:[0,0,-11],armFL:[-8,0,0],armFR:[-8,0,0]};for(let i in this.J){if(i==="phone")continue;let s=e[i]||n[i]||[0,0,0],o=this.J[i],a=new un().setFromEuler(new gn(s[0]*ps,s[1]*ps,s[2]*ps,"YXZ"));t>=1?o.quaternion.copy(a):o.quaternion.slerp(a,t)}return e.y!==void 0&&(this.J.torso.position.y=this.J.torso.userData.rest.y+e.y),this}phone(e,t=[-100,0,0],n=[0,-.012,.03]){let i=this.J.phone;return i.visible=!!e,e&&(i.rotation.set(t[0]*ps,t[1]*ps,t[2]*ps),i.position.copy(i.userData.rest).add(new T(...n))),this}setFace(e,t){return Object.assign(this.goal,typeof e=="string"?_a[e]:e,t),this}snapFace(){return Object.assign(this.face,this.goal),this}update(e,t){this.t+=e;let n=this.face,i=this.goal,s=1-Math.exp(-10*e);for(let a in i)n[a]=c0(n[a],i[a],s);t||(this.blinkT-=e,this.blinkT<0&&(this.blinkT=2.2+Math.random()*3.5,this.blink=1)),this.blink=Math.max(0,this.blink-e*7);let o=1-Math.sin(Math.min(1,this.blink)*Math.PI)*.98;this.u.uFA.value.set(n.oL*o,n.oR*o,n.happy,n.heart),this.u.uFB.value.set(n.brow,n.raise,n.blush,n.mouth),this.u.uFC.value.set(n.smile,n.gx,n.gy,n.w)}};function qd(r){let e=new rs,t=new Dn(20,32,16),n=[],i=ui("#FFF4F7"),s=ui("#FFD3E2"),o=ui("#F7A9C4"),a=t.attributes.position;for(let h=0;h<a.count;h++){let p=a.getY(h)/20,f=p>0?s.clone().lerp(i,p):s.clone().lerp(o,-p);n.push(f.r*1.25,f.g*1.25,f.b*1.25)}t.setAttribute("color",new Xe(n,3)),e.add(new _t(t,new In({vertexColors:!0,side:fa,toneMapped:!1})));let u=(h,p,f,m,y,g,_="#ffffff")=>{let v=new _t(new ci(m,y),new In({color:ui(_).multiplyScalar(g),toneMapped:!1,side:hi}));v.position.set(h,p,f),v.lookAt(0,0,0),e.add(v)};u(-7,9,8,9,7,7),u(9,5,4,5,8,3.2,"#FFE6D0"),u(0,6,-11,12,5,4.2,"#FFD0E4"),u(0,14,0,9,9,2.4);let l=new is(r),d=l.fromScene(e,.035);return l.dispose(),d.texture}var bn=document,Kd=bn.documentElement,gr=bn.getElementById("world"),Sn=matchMedia("(prefers-reduced-motion: reduce)").matches,Yd=matchMedia("(pointer: coarse)").matches,ya=new URLSearchParams(location.search),Ri=Math.PI/180,Lt=Math.PI*2,Wn=(r,e=0,t=1)=>r<e?e:r>t?t:r,Et=(r,e,t)=>r+(e-r)*t,Ci=r=>(r=Wn(r),r*r*(3-2*r)),En=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),Dt=r=>new Je(r);function d0(r){let e=r>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,e/4294967296)}var jo=()=>{Kd.classList.add("world-off"),dispatchEvent(new Event("world-fail"))},ms=(r,e)=>dispatchEvent(new CustomEvent(r,{detail:e})),Un=3.2,Gn=3.55,Go=1.15,fs=3.5,Fh=3.75,Ph="#19C2A8",Zt="#E8477F",wt="#F3CB78",Wo={y:-.045,legUL:[-88,0,4],legLL:[86,0,0],legUR:[-88,0,-4],legLR:[86,0,0]},Zd={stand:{},phone:{head:[12,-10,0],armUR:[-46,0,-4],armFR:[-82,30,0]},low:{head:[14,8,0],armUR:[-30,0,-8],armFR:[-70,20,0]},type:{head:[17,-3,0],armUR:[-42,0,-2],armFR:[-86,36,0],armUL:[-42,0,2],armFL:[-86,-36,0]},send:{head:[-5,8,0],torso:[-4,0,0],armUR:[-84,0,-8],armFR:[-26,10,0],armUL:[14,0,20]},nervous:{head:[9,14,6],armUR:[-46,0,-4],armFR:[-82,30,0],armUL:[-150,0,26],armFL:[-118,0,0]},sad:{head:[25,0,0],torso:[9,0,0],armUR:[-6,0,-5],armFR:[-12,0,0],armUL:[0,0,5]},cheer:{head:[-12,0,0],armUR:[-12,0,-150],armFR:[-24,0,0],armUL:[-12,0,150],armFL:[-24,0,0]},wave:{head:[-4,0,-6],armUR:[-10,0,-150],armFR:[-30,0,0],armUL:[0,0,14]},shy:{head:[10,16,8],torso:[0,8,0],armUR:[24,0,-3],armFR:[-34,-40,0],armUL:[24,0,3],armFL:[-34,40,0],legUR:[0,-18,0]},cold:{head:[-6,-46,0],torso:[0,-34,0],armUR:[-6,0,-8],armFR:[-12,0,0]},back:{head:[4,30,0],torso:[-8,14,0],armUR:[-70,0,-30],armFR:[-70,0,0],armUL:[-70,0,30],armFL:[-70,0,0]},peek:{head:[6,0,-8],torso:[4,0,-4],armUR:[-60,0,-4],armFR:[-110,30,0],armUL:[-60,0,4],armFL:[-110,-30,0]},sit:{...Wo,armUR:[-34,0,-5],armFR:[-74,30,0],armUL:[-16,0,9],armFL:[-44,0,0],head:[8,-8,0]},sitType:{...Wo,head:[15,-3,0],armUR:[-36,0,-2],armFR:[-84,36,0],armUL:[-36,0,2],armFL:[-84,-36,0]},sitJoy:{...Wo,head:[-8,0,0],armUR:[-20,0,-30],armFR:[-90,0,0],armUL:[-20,0,30],armFL:[-90,0,0]},ground:{y:-.186,torso:[-8,0,0],legUL:[-82,0,12],legLL:[8,0,0],legUR:[-82,0,-12],legLR:[8,0,0],head:[16,-8,0],armUR:[-34,0,-4],armFR:[-88,30,0],armUL:[12,0,24]},hold:{head:[-4,0,0],armUR:[-56,0,-3],armFR:[-18,18,0],armUL:[-56,0,3],armFL:[-18,-18,0]},offer:{head:[-6,0,0],torso:[6,0,0],armUR:[-78,0,-4],armFR:[-20,0,0],armUL:[10,0,16]},lean:{...Wo,head:[-4,0,-16],torso:[0,0,-5],armUR:[-20,0,-4],armFR:[-50,20,0],armUL:[-30,0,10],armFL:[-60,-30,0]},bow:{torso:[34,0,0],head:[16,0,0],armUR:[-10,0,-28],armFR:[-10,0,0],armUL:[-10,0,28],armFL:[-10,0,0]},teach:{head:[-4,-18,0],armUR:[-16,0,-128],armFR:[-22,0,0],armUL:[-26,0,8],armFL:[-66,-20,0]}},Lh=["torso","head","armUL","armFL","armUR","armFR","legUL","legLL","legUR","legLR"],p0={armUL:[0,0,11],armUR:[0,0,-11],armFL:[-8,0,0],armFR:[-8,0,0]},m0=[0,0,0],$d=r=>{let e={y:r.y||0};return Lh.forEach(t=>{e[t]=(r[t]||p0[t]||m0).slice()}),e},f0={armUL:"armUR",armUR:"armUL",armFL:"armFR",armFR:"armFL",legUL:"legUR",legUR:"legUL",legLL:"legLR",legLR:"legLL",torso:"torso",head:"head"},g0=r=>{let e={y:r.y};return Lh.forEach(t=>{let n=r[t];e[f0[t]]=[n[0],-n[1],-n[2]]}),e},qo={anh:{},em:{},huy:{}};for(let r in Zd){let e=$d(Zd[r]);qo.anh[r]=e,qo.huy[r]=e,qo.em[r]=g0(e)}function v0(r,e,t,n){return n.y=Et(r.y,e.y,t),Lh.forEach(i=>{let s=r[i],o=e[i],a=n[i]||(n[i]=[0,0,0]);a[0]=Et(s[0],o[0],t),a[1]=Et(s[1],o[1],t),a[2]=Et(s[2],o[2],t)}),n}var Jt=(r,e,t,n,i,s=0,o="",a=0)=>({x:r,z:e,ry:t,pose:n,face:i,phone:s,bub:o,lift:a}),Qd={x:4.6,z:-1.2,ry:-90,pose:"stand",face:"rest",phone:0,bub:"",lift:0,gone:1},gs=[{name:"mo-man",sky:["#FF9CC0","#FFD0DF","#FFF2E8"],sun:[.74,.66,.085,"#FFF6DC"],star:0,lit:0,key:["#FFF4EA",2.5],exp:1.02,ink:"#5A2440",cam:[20.2,2.3,0,2.15],spot:[.6,"#FFF3E0"],g:Jt(-1.25,-.55,26,"phone","rest",1),b:Jt(2.4,-.75,-34,"low","rest",1)},{name:"gap-anh",sky:["#8FC1FF","#D5E8FF","#FFEFF2"],sun:[.2,.74,.07,"#FFF8D8"],star:0,lit:0,key:["#FFF7E4",2.7],exp:1.02,ink:"#4A2A55",cam:[8.7,1.4,-5,1.18],spot:[.42,"#FFF6E6"],g:Jt(-1.45,-.35,40,"peek","peek",0,"heart"),b:Jt(.92,-.55,-18,"sit","rest",1)},{name:"dem-soan-tin",sky:["#1B1A55","#43358C","#B06BB4"],sun:[.74,.82,.085,"#FFF6DC"],star:1,lit:1,key:["#C4CBFF",1.5],exp:.98,ink:"#16103A",cam:[8.9,1.35,4,1.05],spot:[.9,"#CFE0FF"],g:Jt(-1.2,-.28,24,"sitType","type",1),b:Jt(1.55,-.6,-26,"low","rest",1,"q")},{name:"hoi-huy",sky:["#FFB6A0","#FFDCCB","#FFF4E4"],sun:[.5,1.3,.05,"#FFFFFF"],star:0,lit:.15,key:["#FFF8EC",2.7],exp:1.02,ink:"#3F2A4A",cam:[8.6,1.45,-4,1.22],spot:[.45,"#FFF6E6"],g:Jt(-1.1,-.3,46,"phone","wow",1),b:Qd,h:Jt(.72,-.4,-30,"teach","joy")},{name:"giai-ma",sky:["#8250B4","#F2729E","#FFBE72"],sun:[.5,.3,.19,"#FFD27A"],star:.12,lit:.45,key:["#FFBE84",2.3],exp:1,ink:"#3A1838",cam:[8,1.3,5,1],spot:[.55,"#FFE2B8"],g:Jt(-.44,-.5,14,"sitType","smile",1),b:Jt(.44,-.5,-14,"sitType","joy",1)},{name:"buoi-hen",sky:["#5FD0C0","#CFF5E8","#FFF4D6"],sun:[.8,.72,.07,"#FFF8D8"],star:0,lit:0,key:["#FFF5D8",2.7],exp:1.02,ink:"#4A2A45",cam:[8.2,1.3,-5,1],spot:[.4,"#FFF6E6"],g:Jt(-.62,-.45,44,"sit","smile"),b:Jt(.62,-.45,-44,"sitJoy","joy")},{name:"ngo-loi",sky:["#FF8DB8","#FFCFE0","#FFF8F0"],sun:[.5,.7,.12,"#FFFFFF"],star:0,lit:0,key:["#FFF3E4",2.9],exp:1.04,ink:"#6A2A4A",cam:[7.9,1.3,4,1.08],spot:[.5,"#FFF0F5"],g:Jt(-.5,-.45,50,"shy","love"),b:Jt(.36,-.45,-60,"offer","smile",0,"ask")},{name:"o-lai",sky:["#F08A5C","#FFC380","#FFEDBE"],sun:[.36,.34,.2,"#FFC56E"],star:0,lit:.35,key:["#FFBB74",2.4],exp:1,ink:"#4A2030",cam:[7.7,1.25,-4,.98],spot:[.5,"#FFE0B0"],g:Jt(.285,-.5,-6,"lean","joy"),b:Jt(-.285,-.5,6,"lean","joy")},{name:"chao-khan-gia",sky:["#FF86B4","#FFC4D8","#FFF1EA"],sun:[.5,.62,.16,"#FFFFFF"],star:0,lit:.2,key:["#FFF4EA",2.8],exp:1.05,ink:"#5A2440",cam:[9.6,1.6,0,1.4],spot:[.75,"#FFF3E0"],g:Jt(-.8,-.35,10,"wave","joy"),b:Jt(.2,-.35,-6,"wave","smile"),h:Jt(1.25,-.5,-14,"cheer","joy")}];gs.forEach(r=>{r.sky=r.sky.map(Dt),r.sun[3]=Dt(r.sun[3]),r.key[0]=Dt(r.key[0]),r.ink=Dt(r.ink),r.spot[1]=Dt(r.spot[1]),r.h||(r.h={...Qd,x:4.8})});var Xo=gs.length-1,Jd={g:{send:["send","smile"],wait:["nervous","shy"],oops:["sad","sad"],happy:["cheer","joy"],yes:["shy","love"]},b:{got:["phone","wow","!"],read:["phone","rest"],cold:["cold","cold","seen"],back:["back","wow","sweat"],type:["type","type","dots"],near:["wave","smile"],ask:["offer","love","cafe"]}},_0=[[8,"em",2,"#FFFFFF"],[8,"em",3,"#FFFFFF"],[8,"em",4,"#FFFFFF"],[8,"em",6,"#FFFFFF"],[8,"em",7,"#F6C453"],[8,"anh",2,"#2E3160"],[8,"anh",4,"#2E3160"],[8,"anh",5,"#2E3160"],[8,"anh",6,"#20212E"],[8,"anh",7,"#FF6FA0"],[2,"em",2,"#B9A6F2"],[2,"em",6,"#8E7BE0"],[2,"anh",2,"#7F97C6"],[5,"em",2,"#E23B77"],[5,"anh",2,"#2E3160"],[6,"em",2,"#FF8DB4"],[6,"anh",2,"#2E3160"],[6,"anh",3,"#FFFFFF"],[7,"em",1,"#EDE7EE"],[7,"anh",1,"#E3DEE6"],[7,"anh",2,"#9A7B6C"],[7,"em",2,"#B58AC0"]].map(r=>[r[0],r[1],r[2],Dt(r[3])]),y0=[2.4,1.75,1.1,.45];async function x0(){try{await Promise.race([Promise.all([bn.fonts.load('800 40px "Shantell Sans"',"Giải mã Đàn ông đèn xanh"),bn.fonts.load('600 40px "Be Vietnam Pro"',"Đã xem")]),new Promise(c=>setTimeout(c,2500))])}catch{}let r;try{r=new bo({canvas:gr,antialias:!0,powerPreference:"high-performance",alpha:!!ya.get("cut")})}catch{return jo()}if(!r.capabilities.isWebGL2)return jo();r.toneMapping=Md,r.shadowMap.enabled=!0,r.shadowMap.type=xd;let e=new rs;e.environment=qd(r),e.environmentIntensity=.55,e.background=Dt("#FBDDE6");let t=new hn(24,1,.3,90),n=new ma("#FFF1E6",2.5);n.castShadow=!0,n.shadow.mapSize.setScalar(Yd?1024:2048),Object.assign(n.shadow.camera,{left:-6,right:6,top:6,bottom:-3,near:.5,far:26}),n.shadow.bias=-6e-4,n.shadow.normalBias=.016,n.shadow.radius=5,n.position.set(-3.4,7.5,8.5),n.target.position.set(0,1.2,-1);let i=new Uo("#FFEAF1","#F6B9CC",.6),s=new ma("#FFC2DA",.7);s.position.set(3.5,4,-4),e.add(n,n.target,i,s);let o=d0(20261121),a={boot:!0,bootN:0,gotP:0,p:0,pT:0,sp:0,t:0,paused:!1,hidden:!1,frames:0,ptr:{x:0,y:0,has:!1},engaged:0,open:0,openV:0,wide:!0,q:1,cue:"idle",cueK:[0,0,0],step:0,sig:0,rose:0,lvl:0,want:0,scene:0,tr:null,since:99,eo:0,tx:0,camSnap:1,over:null,camO:null},u=new Map,l=(c,M=.78,S=0)=>{let b=c+M+S;return u.has(b)||u.set(b,new Vt({color:c,roughness:M,emissive:S?c:"#000",emissiveIntensity:S})),u.get(b)},d=null,h=(c,M,S,b=0,H=0,J=0,ne=0,_e=0,He=0)=>{let Fe=new _t(M,S);return Fe.position.set(b,H,J),Fe.rotation.set(ne,_e,He),Fe.castShadow=Fe.receiveShadow=!0,c.add(Fe),d&&!S.transparent&&!S.userData.noInk&&M.type!=="PlaneGeometry"&&d(Fe),Fe},p=(c,M,S,b=.03)=>{b=Math.min(b,c*.45,M*.45,S*.45);let H=new Yt,J=c/2-b,ne=M/2-b;H.absarc(J,ne,b,0,Math.PI/2),H.absarc(-J,ne,b,Math.PI/2,Math.PI),H.absarc(-J,-ne,b,Math.PI,Math.PI*1.5),H.absarc(J,-ne,b,Math.PI*1.5,Lt);let _e=new mr(H,{depth:Math.max(S-2*b,.001),bevelEnabled:!0,bevelThickness:b,bevelSize:b*0,bevelSegments:3,curveSegments:6});return _e.translate(0,0,-Math.max(S-2*b,.001)/2),_e},f=(c,M=24)=>new Dn(c,M,Math.round(M*.7)),m=(c,M,S,b=24)=>new Xi(c,M,S,b),y=(c,M)=>new os(c,M,6,14),g=(c,M)=>new ci(c,M),_=.05,v=(c,M=_)=>new mr(c,{depth:M,bevelEnabled:!1,curveSegments:20}),x=c=>{let M=new Yt;return c.forEach((S,b)=>b?M.lineTo(S[0],S[1]):M.moveTo(S[0],S[1])),M.closePath(),M},E=(c,M=_)=>{let S=new Yt;return S.absarc(0,0,c,0,Lt),v(S,M)},F=(c,M,S)=>{let b=new Yt,H=c/2-S,J=M/2-S;return b.absarc(H,J,S,0,Math.PI/2),b.absarc(-H,J,S,Math.PI/2,Math.PI),b.absarc(-H,-J,S,Math.PI,Math.PI*1.5),b.absarc(H,-J,S,Math.PI*1.5,Lt),b},C=new Map,B=c=>{if(!C.has(c)){let M=new Vt({color:c,roughness:.92});M.userData.noInk=1,C.set(c,M)}return C.get(c)},V=new In;V.userData.noInk=1;let L=(c,M,S,b=1)=>M.forEach(H=>{let J=new _t(E(H[2]*b),B(S));J.position.set(H[0]*b,H[1]*b,0),J.castShadow=J.receiveShadow=!0,c.add(J);let ne=new _t(E(H[2]*b+.016,.02),V);ne.position.set(H[0]*b,H[1]*b,-.012),c.add(ne)}),U=(c=1)=>{let M=new Yt;return M.moveTo(0,-.5*c),M.bezierCurveTo(-.95*c,.05*c,-.55*c,.75*c,0,.32*c),M.bezierCurveTo(.55*c,.75*c,.95*c,.05*c,0,-.5*c),M},q=c=>{let M=[];for(let S=0;S<10;S++){let b=S/10*Lt+Math.PI/2,H=S%2?c*.45:c;M.push([Math.cos(b)*H,Math.sin(b)*H])}return x(M)},z=(c,M,S,b=0,H=Yt)=>{let J=new H;return J.moveTo(-c,b),J.lineTo(-c,M-S),J.absarc(-c+S,M-S,S,Math.PI,Math.PI/2,!0),J.lineTo(c-S,M),J.absarc(c-S,M-S,S,Math.PI/2,0,!0),J.lineTo(c,b),J.closePath(),J};function Z(c,M,S,b,H,J=54,ne=768){let _e=bn.createElement("canvas");_e.width=ne,_e.height=Math.round(ne*S/M);let He=_e.getContext("2d");b&&(He.fillStyle=b,He.fillRect(0,0,_e.width,_e.height)),He.textAlign="center",He.textBaseline="middle",c.forEach((Ye,pn)=>{He.font=`${Ye[1]||600} ${Ye[2]||J}px ${Ye[3]||'"Be Vietnam Pro", sans-serif'}`,He.fillStyle=Ye[4]||H,He.fillText(Ye[0],_e.width/2,_e.height*(pn+1)/(c.length+1))});let Fe=new ur(_e);return Fe.colorSpace=cn,Fe.anisotropy=4,new Vt({map:Fe,roughness:.85,transparent:!b})}let W='"Shantell Sans", sans-serif',K={uW:{value:.0035},uAsp:{value:1},uInk:{value:Dt("#5A2440")}},ie=new vn({uniforms:K,side:fa,vertexShader:`uniform float uW,uAsp;void main(){vec3 nn=normal;vec4 mv=vec4(position,1.);
    #ifdef USE_INSTANCING
    mat3 im=mat3(instanceMatrix);nn/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]));nn=im*nn;mv=instanceMatrix*mv;
    #endif
    nn=normalMatrix*nn;mv=modelViewMatrix*mv;gl_Position=projectionMatrix*mv;
    vec2 d=nn.xy/max(length(nn.xy),1e-4);gl_Position.xy+=d*vec2(uAsp,1.)*uW*clamp(9./max(-mv.z,.1),.4,1.25)*gl_Position.w;}`,fragmentShader:`uniform vec3 uInk;void main(){gl_FragColor=vec4(uInk,1.);
    #include <colorspace_fragment>
    }`});d=c=>{let M;return c.isInstancedMesh?(M=new Wi(c.geometry,ie,c.count),M.instanceMatrix=c.instanceMatrix,M.frustumCulled=!1):M=new _t(c.geometry,ie),c.add(M),c};let pe=[],he=(c,M=1.5,S=.12,b=c)=>{let H=new Vt({color:c,roughness:.35,emissive:b,emissiveIntensity:M*S});return pe.push({m:H,base:M,day:S}),H},Ce=he("#FFF1C9",1.7,.25,"#FFC85A"),Pe=[],de=(()=>{let c=bn.createElement("canvas");c.width=c.height=128;let M=c.getContext("2d"),S=M.createRadialGradient(64,64,4,64,64,64);return S.addColorStop(0,"rgba(255,255,255,1)"),S.addColorStop(.3,"rgba(255,255,255,.34)"),S.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=S,M.fillRect(0,0,128,128),new ur(c)})(),fe=(c,M,S=.8)=>{let b=new ia(new ss({map:de,color:c,transparent:!0,depthWrite:!1,blending:ga,opacity:S}));return b.scale.setScalar(M),b},Ae=c=>{let M=[],S=[],b=[];c.forEach(J=>{let ne=J[0].index?J[0].toNonIndexed():J[0].clone();J[2]&&ne.applyMatrix4(J[2]);let _e=Dt(J[1]),He=ne.attributes.position.count;M.push(...ne.attributes.position.array),S.push(...ne.attributes.normal.array);for(let Fe=0;Fe<He;Fe++)b.push(_e.r,_e.g,_e.b)});let H=new Ct;return H.setAttribute("position",new Xe(M,3)),H.setAttribute("normal",new Xe(S,3)),H.setAttribute("color",new Xe(b,3)),H},Me=(c,M,S,b=1,H=1,J=1,ne=0)=>new et().compose(new T(c,M,S),new un().setFromEuler(new gn(0,0,ne)),new T(b,H,J)),ge=new pt;e.add(ge);let P=new Vt({color:"#FBDCE5",roughness:.95});P.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <color_fragment>",`#include <color_fragment>
      float st=smoothstep(.42,.5,abs(fract(vP.x*1.6)-.5));
      vec3 col=mix(vec3(.992,.90,.925),vec3(.985,.855,.895),st*.55);
      float dm=abs(fract(vP.x*1.6+.5)-.5)+abs(fract(vP.y*.8)-.5);col=mix(col,vec3(1.,.95,.96),smoothstep(.09,.05,dm)*.55);
      vec2 pn=vec2(abs(fract((vP.x+1.9)/3.8)-.5)*3.8,abs(vP.y-2.9));float bx=max(pn.x-1.5,pn.y-2.35);col=mix(col,vec3(1.,.965,.97),smoothstep(.03,.0,abs(bx))*.9*step(.0,vP.y));col=mix(col,vec3(.975,.83,.875),smoothstep(.03,.0,abs(bx+.07))*.6*step(.0,vP.y));
      col=mix(col,vec3(.97,.78,.84),smoothstep(-.02,-.06,vP.y));col=mix(col,vec3(.91,.72,.42),smoothstep(.035,.0,abs(vP.y+.04)));
      diffuseColor.rgb=col;`)};{let c=new Yt;c.moveTo(-16,-5),c.lineTo(16,-5),c.lineTo(16,12),c.lineTo(-16,12),c.closePath(),c.holes.push(z(Un+.05,Gn+.05,Go,-1.6,Ti));let M=new _t(new ua(c,24),P);M.position.z=.42,M.receiveShadow=!0,ge.add(M)}let R=(c,M,S)=>{let H=Un+c,J=Gn+c,ne=Go+c*.8,_e=Un+M,He=Gn+M,Fe=Math.max(Go+M*.8,.2),Ye=new Yt;return Ye.moveTo(-H,-1.62),Ye.lineTo(-H,J-ne),Ye.absarc(-H+ne,J-ne,ne,Math.PI,Math.PI/2,!0),Ye.lineTo(H-ne,J),Ye.absarc(H-ne,J-ne,ne,Math.PI/2,0,!0),Ye.lineTo(H,-1.62),Ye.lineTo(_e,-1.62),Ye.lineTo(_e,He-Fe),Ye.absarc(_e-Fe,He-Fe,Fe,0,Math.PI/2,!1),Ye.lineTo(-_e+Fe,He),Ye.absarc(-_e+Fe,He-Fe,Fe,Math.PI/2,Math.PI,!1),Ye.lineTo(-_e,-1.62),Ye.closePath(),new mr(Ye,{depth:S,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2,curveSegments:28})};h(ge,R(.62,0,.34),l("#FFF3EE",.7),0,0,.44),h(ge,R(.5,.36,.1),l("#F7A6C0",.6),0,0,.8),h(ge,R(.1,0,.12),l(wt,.32),0,0,.8).material.metalness=.3,h(ge,R(.72,.62,.16),l(wt,.32),0,0,.52);let X=l("#F59BB8",.75);h(ge,p(Un*2+1.5,1.5,.5,.04),l("#FFF3EE",.7),0,-.86,.75),h(ge,p(Un*2+1.1,.9,.1,.03),X,0,-.82,1.02),h(ge,p(Un*2+1.56,.09,.6,.03),l(wt,.32),0,-.075,.76).material.metalness=.3;for(let c=-4;c<=4;c++)c&&h(ge,v(U(.13),.03),l("#FFF3EE",.6),c*.74,-.8,1.07);let G=he("#FFF3CF",1.9,.5,"#FFD27A");for(let c=-4;c<=4;c++){let M=new pt;M.position.set(c*.72,-.02,1.02),ge.add(M),h(M,new Dn(.11,18,10,0,Lt,0,Math.PI/2),l(wt,.32),0,0,0,-.9).scale.z=.55,h(M,f(.055,12),G,0,.03,-.05)}let D=new pt;D.position.set(0,Gn+.78,.86),ge.add(D),h(D,v(F(3.3,.62,.31),.1),l("#FFF3EE",.6),0,0,0),h(D,v(F(3.42,.74,.37),.06),l(wt,.32),0,0,-.03).material.metalness=.3;let k=new _t(g(3.1,.5),new In({transparent:!0}));k.position.set(0,0,.105),D.add(k),h(D,v(U(.42),.12),l("#F2457F",.35),0,.58,-.02),h(D,v(U(.52),.08),l(wt,.32),0,.575,-.05);{let c=new Yt;c.absarc(0,.09,.085,0,Lt),h(D,v(c,.03),l("#5A1638",.5),0,.56,.1),h(D,v(x([[-.035,.07],[.035,.07],[.075,-.13],[-.075,-.13]]),.03),l("#5A1638",.5),0,.56,.1)}let w=(()=>{let c=new Yt;c.absarc(0,0,.17,0,Lt);let M=new Ti;return M.absarc(0,0,.08,0,Lt,!0),c.holes.push(M),[v(c,.05),v(x([[-.035,-.15],[.035,-.15],[.035,-.95],[.16,-.95],[.16,-.84],[.09,-.84],[.09,-.76],[.16,-.76],[.16,-.66],[.035,-.66],[.035,-.15],[-.035,-.15]]),.05),v(x([[-.035,-.15],[.035,-.15],[.035,-1],[-.035,-1]]),.05)]})();[-1,1].forEach(c=>{let M=new pt;M.position.set(c*.2,1.02,-.09),M.rotation.z=c*2.3,M.scale.setScalar(1.05),w.forEach(S=>h(M,S,l(wt,.32))),D.add(M);for(let S=0;S<5;S++){let b=new Yt;b.absellipse(0,0,.2,.075,0,Lt),h(D,v(b,.04),l(wt,.32),c*(1.95+S*.2),-.05+S*.2-S*S*.012,-.02,0,0,c*(.5+S*.16))}h(ge,E(.24,.08),l(wt,.32),c*(Un+.82),Gn+.5,.62),h(ge,v(q(.15),.05),l("#F2457F",.4),c*(Un+.82),Gn+.5,.7)});let O=[];{let c=Un+.25,M=Gn+.25,S=Go+.2,b=9,H=7,J=9;for(let ne=0;ne<b;ne++)O.push([-c,.25+(M-S-.25)*ne/(b-1)]);for(let ne=1;ne<H;ne++){let _e=Math.PI-Math.PI/2*ne/H;O.push([-c+S+Math.cos(_e)*S,M-S+Math.sin(_e)*S])}for(let ne=0;ne<J;ne++)O.push([Et(-c+S,c-S,ne/(J-1)),M]);for(let ne=1;ne<H;ne++){let _e=Math.PI/2-Math.PI/2*ne/H;O.push([c-S+Math.cos(_e)*S,M-S+Math.sin(_e)*S])}for(let ne=b-1;ne>=0;ne--)O.push([c,.25+(M-S-.25)*ne/(b-1)])}let Y=O.length,ue=new Wi(f(.062,12),new In({toneMapped:!1}),Y),j=new et,le=new un,ae=new T(1,1,1),oe=new T,be=new T,Te=new un,Ne=new Je;O.forEach((c,M)=>{ue.setMatrixAt(M,j.compose(oe.set(c[0],c[1],.93),le,ae)),ue.setColorAt(M,Ne.set("#FFE6A8"))}),ge.add(ue);let Ve=Dt("#FFE9B0").multiplyScalar(1.9),it=Dt("#E9A9A0"),st=Dt(Ph).multiplyScalar(2.2),De=[new Vt({color:"#FF5A6E",roughness:.3,emissive:"#FF2E4D",emissiveIntensity:.08}),new Vt({color:"#FFD166",roughness:.3,emissive:"#FFB020",emissiveIntensity:.08}),new Vt({color:"#39E0C6",roughness:.3,emissive:Ph,emissiveIntensity:.08})],je=[],xt=(c,M=1)=>{let S=new pt;return S.scale.setScalar(M),c.add(S),h(S,p(.34,.9,.2,.08),l("#3A2233",.5),0,0,0),h(S,p(.4,.06,.26,.02),l(wt,.32),0,.47,0),h(S,p(.4,.06,.26,.02),l(wt,.32),0,-.47,0),[.27,0,-.27].forEach((b,H)=>{h(S,m(.115,.115,.06,24),l("#2A1626",.5),0,b,.1,Math.PI/2);let J=h(S,new Dn(.095,20,12,0,Lt,0,Math.PI/2),De[H],0,b,.11,Math.PI/2),ne=fe(["#FF4D6A","#FFC24A","#2BE8CC"][H],1.1,0);ne.position.set(0,b,.2),S.add(ne),je.push(ne)}),S};{let c=new pt;c.position.set(-(Un+.31),2,.98),ge.add(c),xt(c,.62)}let Mt=new pt;ge.add(Mt);let Ue=96,tt=()=>new Vt({roughness:.8}),ht=(c,M)=>{let S=new Wi(c,M,Ue);return S.count=0,S.frustumCulled=!1,Mt.add(S),S},wn=ht(p(.74,1,.16,.14),l("#D43C74",.9)),Xn=ht(p(.6,.07,.18,.03),l(wt,.4)),Q=[],te="#FFFFFF",ce=new et,I=(()=>{let c=new os(.105,.3,6,14);return c.rotateZ(Math.PI/2),c.scale(1,1,.8),c})(),Re=Ae([[m(.05,.058,.14,12),te,Me(0,.15,0)],[f(.036,8),te,Me(-.148,.29,-.01,.6,1,.8)],[f(.036,8),te,Me(.148,.29,-.01,.6,1,.8)],[f(.145,14),te,Me(0,.29,-.02)]]),Ie=[Ae([[f(.158,16),te,Me(0,.315,.012,1,.93,1)]]),Ae([[f(.162,16),te,Me(0,.31,.012)],[p(.3,.34,.12,.055),te,Me(0,.14,.075)]]),Ae([[f(.16,16),te,Me(0,.31,.012)],[f(.075,12),te,Me(0,.485,.02)]]),Ae([[f(.16,16),te,Me(0,.31,.012)],[f(.05,10),te,Me(0,.36,.165)],[y(.04,.16),te,Me(0,.22,.2,1,1,.8)]])],Ee=ht(I,tt()),Se=ht(Re,tt()),Oe=Ie.map(c=>ht(c,tt())),Ke=["#1F1719","#2A1C1A","#33221C","#4B2D22","#5E3B29","#7A4E35","#2A1C1A","#A8734A"].map(Dt),Gt=["#F7D6BC","#EFC4A4","#E3B08C"].map(Dt),$t=["#FFFFFF","#FFD9E5","#9BE8DA","#FFE08A","#C9B6FF","#8FC4F5","#FF9EC2","#F7D7B5","#FFFFFF"].map(Dt);{let c=0;[[4.4,-1.02,32,.86,0],[5.7,-1.16,32,.9,.43],[7,-1.32,32,.94,.15]].forEach(M=>{for(let S=0;S<M[2]&&c<Ue;S++,c++){let b=(S-(M[2]-1)/2)*M[3]+M[4];if(wn.setMatrixAt(c,j.compose(oe.set(b,M[1]+.5,M[0]),le,ae)),Xn.setMatrixAt(c,j.compose(oe.set(b,M[1]+1,M[0]),le,ae)),o()<.2)continue;let H=[0,1,1,2,3,0,1][o()*7|0],J=Oe[H],ne={i:Q.length,hi:J.count++,v:H,x:b+(o()-.5)*.08,y:M[1]+1.07,z:M[0]-.17,ph:o()*Lt,sp:.5+o()*.9,s:.92+o()*.16,lean:(o()-.5)*.12,yaw:(o()-.5)*.3};Q.push(ne),Ee.setColorAt(ne.i,$t[o()*$t.length|0]),Se.setColorAt(ne.i,Gt[o()*3|0]),J.setColorAt(ne.hi,Ke[o()*Ke.length|0])}wn.count=Xn.count=c}),Ee.count=Se.count=Q.length}[wn,Xn,Ee,Se,...Oe].forEach(c=>{c.instanceColor&&(c.instanceColor.needsUpdate=!0),d(c),c.children[0].count=c.count});let kt=c=>{h(c,p(.14,.42,.06,.03),l(wt,.32),0,0,0),h(c,y(.02,.14),l(wt,.32),0,-.04,.09,Math.PI/2),h(c,m(.085,.05,.06,16),l(wt,.32),0,.02,.18),h(c,f(.13,18),G,0,.17,.18).add(fe("#FFE0A0",1.2,.32))};[-10.25,-4.62,4.62,10.25].forEach(c=>{h(ge,p(.44,7.6,.14,.04),l("#FFF3EE",.8),c,2.5,.45),h(ge,p(.6,.2,.2,.04),l(wt,.32),c,6,.47),h(ge,p(.56,.22,.2,.04),l(wt,.32),c,-.02,.47),h(ge,p(.1,5.5,.04,.02),l("#F7A6C0",.7),c,2.95,.53);let M=new pt;M.position.set(c,3.3,.56),ge.add(M),kt(M)});{let c=l(wt,.32),M=-9.82,S=-5.05,b=.42,H=5.72,J=.44;h(ge,p(S-M,.05,.05,.02),c,(M+S)/2,H,J),h(ge,p(S-M,.05,.05,.02),c,(M+S)/2,b,J),h(ge,p(.05,H-b,.05,.02),c,M,(b+H)/2,J),h(ge,p(.05,H-b,.05,.02),c,S,(b+H)/2,J),[[M,b],[S,b],[M,H],[S,H]].forEach(ne=>h(ge,E(.11,.06),c,ne[0],ne[1],J))}let Be=new pt;Be.position.set(5,7.3,1.6),ge.add(Be);{let c=l(wt,.3),M=new Vt({color:"#FFE3EE",roughness:.08,metalness:.35,emissive:"#FF9EC0",emissiveIntensity:.25});M.userData.noInk=1,h(Be,m(.02,.02,1.3,8),c,0,-.65,0),h(Be,f(.1,14),c,0,-1.3,0),h(Be,new Ai(.62,.035,10,40),c,0,-1.62,0,Math.PI/2),h(Be,new Ai(.36,.03,10,32),c,0,-1.95,0,Math.PI/2),h(Be,new Mn(.2,.3,16),c,0,-1.42,0);for(let S=0;S<8;S++){let b=S/8*Lt,H=Math.cos(b)*.62,J=Math.sin(b)*.62;h(Be,m(.03,.045,.09,10),c,H,-1.56,J);let ne=h(Be,f(.06,10),G,H,-1.47,J);S%2===0&&ne.add(fe("#FFE0A0",.7,.3)),h(Be,new fr(.055),M,H,-1.78,J).scale.y=1.7,h(Be,y(.006,.5),c,H*.5,-1.42,J*.5,0,-b,1)}for(let S=0;S<6;S++){let b=S/6*Lt+.3;h(Be,new fr(.05),M,Math.cos(b)*.36,-2.1,Math.sin(b)*.36).scale.y=1.8}h(Be,new fr(.09),M,0,-2.28,0).scale.y=1.8,Be.add(fe("#FFD9A0",3.2,.22)).position.y=-1.7}let yt=new Vt({color:"#F6D2B4",roughness:.42}),dt={uRot:{value:0},uTint:{value:Dt("#FFFFFF")}};yt.onBeforeCompile=c=>{Object.assign(c.uniforms,dt),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform float uRot;uniform vec3 uTint;
      float fh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
      vec2 w=vP.xz-vec2(0.,-1.05);float rr=length(w);float inD=1.-smoothstep(2.18,2.2,rr);
      float cs=cos(uRot),sn=sin(uRot);vec2 q=mix(vP.xz,vec2(w.x*cs-w.y*sn,w.x*sn+w.y*cs),inD);
      float pl=q.x*3.2,id=floor(pl),fx=fract(pl);float tone=fh(vec2(id,3.))*.09;
      float seam=smoothstep(.0,.035,fx)*smoothstep(1.,.965,fx);
      float butt=smoothstep(.0,.012,abs(fract(q.y*.55+fh(vec2(id,9.)))-.5));
      vec3 col=mix(vec3(.985,.86,.76),vec3(.96,.79,.69),tone*9.);col*=mix(.86,1.,seam*butt);
      float ring=smoothstep(.03,.0,abs(rr-2.2))+smoothstep(.02,.0,abs(rr-2.08))*.5;col=mix(col,vec3(.91,.62,.42),ring*.7);
      col=mix(col,vec3(1.,.9,.86),inD*.18);
      diffuseColor.rgb=col*uTint;`)};{let c=new _t(g(12,5.2),yt);c.rotation.x=-Math.PI/2,c.position.set(0,0,-1.55),c.receiveShadow=!0,e.add(c)}let Qt={uTop:{value:Dt("#FF9CC0")},uMid:{value:Dt("#FFD0DF")},uBot:{value:Dt("#FFF2E8")},uStar:{value:0},uT:{value:0},uSun:{value:new T(.7,.66,.09)},uSunC:{value:Dt("#FFF6DC")},uDim:{value:1}},vs=new _t(g(13,6.4),new vn({uniforms:Qt,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 uTop,uMid,uBot,uSun,uSunC;uniform float uStar,uT,uDim;varying vec2 vU;
    float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
    void main(){vec2 u=vU;float y=u.y;
      vec3 c=mix(uBot,uMid,smoothstep(.02,.42,y));c=mix(c,uTop,smoothstep(.36,.92,y));
      vec2 sp=(u-uSun.xy)*vec2(13./6.4,1.);float sd=length(sp);
      c+=uSunC*(smoothstep(uSun.z*3.6,0.,sd)*.22);c=mix(c,uSunC,smoothstep(uSun.z,uSun.z-.006,sd));
      float band=vn(vec2(u.x*5.+uT*.008,y*16.))*.65+vn(vec2(u.x*11.+3.,y*34.))*.35;
      c=mix(c,mix(uBot,vec3(1.),.4),smoothstep(.57,.76,band)*smoothstep(.2,.4,y)*smoothstep(.98,.6,y)*.5*(1.-uStar*.75));
      vec2 g=vec2(u.x*40.,y*20.);vec2 i=floor(g);float s=h21(i);
      float st=step(.9,s)*smoothstep(.2,.0,length(fract(g)-.5-(vec2(h21(i+3.),h21(i+7.))-.5)*.6))*(.55+.45*sin(uT*2.+s*50.));
      c+=vec3(1.,.96,.86)*st*uStar*smoothstep(.2,.45,y);
      c*=.97+.03*vn(u*vec2(260.,130.));c*=uDim;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));vs.position.set(0,2.6,-3.6),e.add(vs),[-1,1].forEach(c=>[0,1].forEach(M=>{let S=h(e,p(1.5,5.4,.07,.02),l(M?"#D9457A":"#E76093",.9),c*(Un+.55+M*.28),2.5,-1-M*1.25,0,c*-.5,0);S.userData.wing=1})),h(e,p(8,.7,.08,.02),l("#D9457A",.9),0,Gn+.55,-.2);let Nn={uOpen:{value:0},uT:{value:0},uVel:{value:0},uSide:{value:1},uGlow:{value:Dt("#000")},uFlat:{value:0}},vr="uniform float uFlat;vec3 l2s(vec3 c){c=max(c,vec3(0.));return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));}vec3 s2l(vec3 c){c=max(c,vec3(0.));return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}",Fi=new ur(bn.createElement("canvas"));Fi.colorSpace=cn,Fi.anisotropy=8;function _r(){let c=Fi.image;c.width=2048,c.height=Math.round(2048*Fh/(fs*2));let M=c.getContext("2d");window.GMDO_CUR&&window.GMDO_CUR(M,c.width,c.height),Fi.needsUpdate=!0}let _s=c=>{let M=new Vt({map:Fi,roughness:.82,side:hi}),S={...Nn,uSide:{value:c}};return M.onBeforeCompile=b=>{Object.assign(b.uniforms,S),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uOpen,uT,uVel,uSide,uFlat;varying float vFold;varying float vV;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
vMapUv=vec2(uSide>0.?uv.x*.5:1.-uv.x*.5,uv.y);
#endif`).replace("#include <beginnormal_vertex>",`float cu=uv.x,cv=uv.y;float cw=mix(1.,.165,uOpen);float nF=13.;float cph=cu*nF*6.2831853+.6;
          float camp=mix(.032,.1,uOpen)*(.55+.45*(1.-cv))*smoothstep(0.,.05,cu);
          float cdz=cos(cph)*camp*nF*6.2831853/(${fs.toFixed(2)}*cw);
          vec3 objectNormal=normalize(vec3(-cdz*.55,0.,1.));`).replace("#include <begin_vertex>",`float hem=(1.-cv);float lag=uVel*hem*hem*.5*cu;
          float sway=sin(uT*1.15+cu*5.+cv*2.)*.014*hem+sin(uT*.7+cu*9.)*.006;
          float fl=1.-uFlat;vec3 transformed=vec3(position.x*cw+lag,position.y+abs(sin(cph*.5))*.018*hem*(1.+uOpen)*fl,(sin(cph)*camp+sway)*fl+cu*.02+(uSide>0.?.004:0.)*uFlat);
          vFold=sin(cph);vV=cv;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying float vFold;varying float vV;uniform vec3 uGlow;uniform float uOpen;`+vr).replace("#include <tonemapping_fragment>",`#include <tonemapping_fragment>
if(uFlat>0.){gl_FragColor.rgb=mix(gl_FragColor.rgb,s2l(l2s(texC)*(.74+.26*(vFold*.5+.5))),uFlat);}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 texC=diffuseColor.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.2,.44),smoothstep(.25,.7,uOpen)*step(.2,vV));diffuseColor.rgb*=mix(.7,1.1,vFold*.5+.5)*mix(.86,1.,smoothstep(1.,.86,vV));`).replace("#include <opaque_fragment>",`vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(abs(dot(normal,vd)),0.,1.),2.2);
          outgoingLight+=vec3(1.,.72,.82)*fr*.3+uGlow*(.25+.75*smoothstep(.5,0.,vV));
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"ltt-cur-"+c,M.userData.noInk=1,M},yr=new ci(fs,Fh,150,20);yr.translate(fs/2,Fh/2,0);let A=new _t(yr,_s(1)),$=new _t(yr,_s(-1));A.position.set(-fs+.04,-.02,.2),$.position.set(fs-.04,-.02,.2),$.scale.x=-1,[A,$].forEach(c=>{c.receiveShadow=!0,c.frustumCulled=!1,e.add(c)});let re=(c,M,S=0)=>{let b=new Vt({color:c,roughness:M,metalness:S});return b.onBeforeCompile=H=>{H.uniforms.uFlat=Nn.uFlat,H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFlat;`).replace("#include <tonemapping_fragment>",`#include <tonemapping_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,diffuse,uFlat);`)},b.customProgramCacheKey=()=>"ltt-flat-"+c+M+S,b},me=re("#D9366F",.85),ee=re(wt,.34,.5);{let c=new Yt,M=5,S=(Un*2+.5)/M,b=-Un-.25;c.moveTo(b,0),c.lineTo(b,-.5);for(let J=0;J<M;J++)c.quadraticCurveTo(b+(J+.5)*S,-1.12,b+(J+1)*S,-.5);c.lineTo(-b,0),c.closePath(),h(e,v(c,.06),me,0,Gn+.12,.3);let H=new Yt;H.moveTo(b,-.5);for(let J=0;J<M;J++)H.quadraticCurveTo(b+(J+.5)*S,-1.12,b+(J+1)*S,-.5);for(let J=M-1;J>=0;J--)H.quadraticCurveTo(b+(J+.5)*S,-1.26,b+J*S,-.62);H.closePath(),h(e,v(H,.07),ee,0,Gn+.12,.3);for(let J=0;J<=M;J++)h(e,y(.035,.34),ee,b+J*S,Gn-.62,.37),h(e,f(.07,12),ee,b+J*S,Gn-.36,.37)}let ye=()=>new vn({transparent:!0,depthWrite:!1,side:hi,blending:ga,uniforms:{uC:{value:Dt("#FFF3E0")},uA:{value:.3}},vertexShader:"varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){vU=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform vec3 uC;uniform float uA;varying vec2 vU;varying vec3 vN;varying vec3 vV;void main(){float e=pow(abs(dot(normalize(vN),normalize(vV))),1.6);float a=e*smoothstep(0.,.25,vU.y)*mix(.35,1.,vU.y)*uA;gl_FragColor=vec4(uC*a,a);
      #include <colorspace_fragment>
    }`}),Le=()=>{let c=new Xi(.09,.62,1,28,1,!0);c.translate(0,-.5,0);let M=new _t(c,ye());M.frustumCulled=!1,M.renderOrder=12,e.add(M);let S=new _t(new ls(.72,36),new In({map:de,transparent:!0,depthWrite:!1,blending:ga,opacity:.3,color:"#FFF3E0"}));return S.rotation.x=-Math.PI/2,S.renderOrder=3,e.add(S),{m:M,pool:S,src:new T,x:0,z:0}},ze=[Le(),Le()];ze[0].src.set(-1.9,5.3,.1),ze[1].src.set(1.9,5.3,.1);let Ge=70,$e=new Ct,Qe=new Float32Array(Ge*3),We=[];$e.setAttribute("position",new zt(Qe,3));for(let c=0;c<Ge;c++)We.push({x:(o()-.5)*6,y:o()*3.4,z:-2.4+o()*2.6,w:.4+o()});let at=new sa($e,new ra({map:de,size:.05,color:"#FFF4D8",transparent:!0,opacity:.55,depthWrite:!1,blending:ga}));at.frustumCulled=!1,e.add(at);let Ft=gs.map(()=>({kids:[]})),Tt=l("#A9627F",.9),se=(c,M,S,b,H,J,ne=0)=>{let _e=new pt,He=new pt;if(_e.add(He),J(He),_e.position.set(S,b,H),ne&&(He.rotation.y=ne*Ri),M==="T"){let Fe=new Pn().setFromObject(He),Ye=Fe.max.y,pn=Math.min((Fe.max.x-Fe.min.x)*.32,1.6),nn=(Fe.max.x+Fe.min.x)/2;[-1,1].forEach(Rs=>{let kn=new _t(m(.013,.013,7,5),Tt);kn.position.set(nn+Rs*pn,Ye+3.5-.04,Fe.min.z+.02),_e.add(kn)})}return _e.userData={from:M,x:S,y:b,z:H,n:Ft[c].kids.length,ph:o()*Lt},_e.visible=!1,e.add(_e),Ft[c].kids.push(_e),_e},ft=(c,M=1,S="#FFFFFF")=>L(c,[[0,0,.3],[-.3,-.05,.22],[.3,-.04,.24],[.12,.12,.2],[-.52,-.1,.14],[.54,-.1,.15],[-.15,-.12,.16],[.2,-.13,.15]],S,M),nt=(c,M,S,b,H=0)=>{let J=new Yt;J.moveTo(-M/2,0),J.bezierCurveTo(-M*.25+H,S*1.3,M*.25+H,S*1.3,M/2,0),J.closePath(),h(c,v(J),l(b,.92),0,0,0)},Ht=(c,M,S=1,b="#B5766A")=>{h(c,v(x([[-.06*S,0],[.06*S,0],[.035*S,.8*S],[-.035*S,.8*S]])),l(b,.9),0,0,0);let H=new pt;H.position.z=.02,c.add(H),L(H,[[0,1.05,.42],[-.3,.85,.3],[.3,.88,.31],[0,1.4,.27]],M,S)},Xt=(c,M,S=0)=>{let b=[1.1,1.7,1.3,2.1,1.5,1,1.8,1.25,1.55,.95],H=-3.6;b.forEach((J,ne)=>{let _e=.62+ne%3*.12;if(h(c,v(x([[0,0],[_e,0],[_e,J],[_e*.5,J+(ne%2?.22:0)],[0,J]])),l(M,.92),H,0,0),S)for(let He=0;He<Math.floor(J/.32);He++)for(let Fe=0;Fe<2;Fe++)(ne+He+Fe)%3&&h(c,v(F(.1,.13,.02),.02),Ce,H+.18+Fe*.24,.25+He*.3,_);H+=_e+.04})},rt=(c,M,S,b=0,H=0,J=0,ne=0)=>h(c,v(U(S)),l(M,.7),b,H,J,0,0,ne),qe=(c,M=0)=>{if(h(c,y(.03,1.5),l("#7A5E9A",.5),0,.78,0),h(c,m(.08,.12,.08),l("#7A5E9A",.5),0,.04,0),h(c,f(.13),he("#FFE9A8",1.9,.2),0,1.62,0),h(c,m(.02,.18,.09,20),l(Zt,.5),0,1.75,0),M){let S=new pa("#FFD08A",0,6,1.5);S.position.set(0,1.5,.3),S.userData.k=M,c.add(S),Pe.push(S)}},_n=(c,M=1)=>{h(c,p(M,.05,.3),l("#FFF3EA",.6),0,.122,-.02),h(c,p(M,.26,.05),l("#FFF3EA",.6),0,.37,-.17,-.12),[-1,1].forEach(S=>{h(c,y(.022,.09),l(Zt,.5),S*(M/2-.09),.055,.08),h(c,y(.022,.4),l(Zt,.5),S*(M/2-.09),.2,-.16,-.1)})},Pi=c=>{h(c,m(.15,.14,.035,24),l("#FFF3EA",.6),0,.128,0),h(c,y(.024,.06),l("#F28BB0",.5),0,.055,0),h(c,m(.09,.1,.02,20),l("#F28BB0",.5),0,.01,0)},On=(c,M,S,b)=>{h(c,m(.045,.036,.08,16),l("#FFFFFF",.3),M,S,b),h(c,m(.04,.04,.012,16),l("#C99A6B",.5),M,S+.036,b)},jn=c=>{h(c,m(.36,.36,.04,36),l("#FFFFFF",.4),0,.31,0),h(c,y(.03,.26),l("#F28BB0",.5),0,.15,0),h(c,m(.16,.2,.03,24),l("#F28BB0",.5),0,.015,0)},qn=(c,M="#7BD49A",S=1,b="")=>{[[0,.13,0,.2],[-.2,.1,.03,.15],[.2,.1,-.02,.16]].forEach(H=>{let J=h(c,f(H[3]*S,14),l(M,.85),H[0]*S,H[1]*S,H[2]*S);J.scale.y=.85}),b&&[[-.1,.26,.1],[.12,.22,.12],[.02,.3,-.02],[-.24,.17,.12]].forEach(H=>h(c,f(.035*S,8),l(b,.5),H[0]*S,H[1]*S,H[2]*S))},Li=(c,M=1.5,S=9)=>{for(let H=0;H<S;H++){let J=(H+.5)/S,ne=Et(-M,M,J),_e=-Math.sin(Math.PI*J)*.34;h(c,y(.004,.08),l("#FFFFFF",.6),ne,_e-.02,0);let He=h(c,f(.085,12),he(["#FFB45E","#FF7FAE","#7BE3D2"][H%3],1.8,.45),ne,_e-.13,0);He.scale.y=1.15}let b=new as([...Array(9)].map((H,J)=>new T(Et(-M,M,J/8),-Math.sin(Math.PI*J/8)*.34+.02,0)));h(c,new cs(b,24,.006,5),l("#FFFFFF",.6))},xr=(c,M,S,b,H="#FFFFFF")=>{let J=F(M,S,.06),ne=new Ti,_e=M*.52,He=S*.5;ne.moveTo(-_e/2,-He/2+.1),ne.lineTo(-_e/2,He/2-_e/2+.1),ne.absarc(0,He/2-_e/2+.1,_e/2,Math.PI,0,!0),ne.lineTo(_e/2,-He/2+.1),ne.closePath(),J.holes.push(ne),h(c,v(J),l(b,.92),0,S/2,0),h(c,g(_e+.04,He+.04),Ce,0,S/2+.1,.012),h(c,p(_e+.16,.06,.1,.02),l(H,.7),0,S/2-He/2+.08,.06),h(c,p(.03,He,.03,.01),l(H,.7),0,S/2+.1,.04)},Yn=(c,M,S)=>{h(c,m(.11,.19,1.1,12),l("#9A6650",.85),0,.55,0),h(c,m(.05,.08,.5,8),l("#9A6650",.85),.26,1,0,0,0,-.9),h(c,m(.05,.08,.5,8),l("#9A6650",.85),-.26,1.05,0,0,0,.9),[[0,1.75,0,.55],[-.55,1.5,.05,.42],[.55,1.52,-.05,.44],[0,1.45,.35,.4],[-.3,2.05,0,.36],[.32,2.02,.05,.36],[0,1.5,-.4,.42]].forEach((b,H)=>h(c,new ha(b[3],3),l(H%3===1?S:M,.85),b[0],b[1],b[2]))},xa=(c,M,S,b,H="#F2457F",J=1)=>{h(c,y(.008*J,.16*J),l("#5FBF7E",.8),M,S+.09*J,b),h(c,f(.045*J,10),l(H,.5),M,S+.21*J,b),h(c,f(.028*J,8),l("#FFB3CF",.5),M+.01,S+.235*J,b+.012)},di=(c,M,S=0)=>M.forEach((b,H)=>{let J=(H-(M.length-1)/2)*.26,ne=1.25+H%2*.32+H%3*.1;if(h(c,m(.004,.004,ne,4),l("#FFFFFF",.6),J*.5,ne/2,0,0,0,-J*.28),S)h(c,v(U(.24),.1),l(b,.3),J,ne+.1,-.05);else{let _e=h(c,f(.17,16),l(b,.3),J,ne+.12,0);_e.scale.y=1.18,h(c,new Mn(.03,.05,8),l(b,.3),J,ne-.08,0)}}),ii=(c,M,S,b,H=0,J=0,ne=0)=>{let _e=new pt;_e.position.set(H,0,J),_e.rotation.y=ne,c.add(_e),h(_e,p(M,M*.8,M,.02),l(S,.7),0,M*.4,0),h(_e,p(M*1.03,M*.82,M*.18,.01),l(b,.5),0,M*.4,0),h(_e,p(M*.18,M*.82,M*1.03,.01),l(b,.5),0,M*.4,0),[-1,1].forEach(He=>h(_e,f(M*.14,10),l(b,.5),He*M*.13,M*.88,0).scale.set(1.3,.8,.7))},ri=(c,M=6,S=1)=>{let b=["#FF5F96","#FFD166","#FFFFFF","#FF9EC2","#B79BFF"];for(let H=0;H<M;H++){let J=(H-(M-1)/2)*S/M+(o()-.5)*.04,ne=.12+o()*.1,_e=(o()-.5)*.12;h(c,m(.007,.007,ne,5),l("#5FBF7E",.8),J,ne/2,_e),h(c,f(.036,8),l(b[H%5],.5),J,ne+.03,_e).scale.y=1.35,h(c,f(.03,6),l("#6CC985",.8),J+.03,ne*.4,_e).scale.set(1.4,.5,.5)}},lt=c=>[[0,0,1],[.5,.22,.7],[-.42,.3,.6]].forEach(M=>h(c,v(x([[-.16,.05],[-.06,.1],[0,0],[.06,.1],[.16,.05],[.06,.06],[0,-.05],[-.06,.06]]),.02),l("#6A3A5E",.8),M[0],M[1],0).scale.setScalar(M[2])),ji=(c,M=5,S="#FFFFFF")=>{for(let b=0;b<M;b++)h(c,p(.06,.3,.035,.02),l(S,.7),(b-(M-1)/2)*.2,.15,0);h(c,p(M*.2,.035,.025,.01),l(S,.7),0,.2,-.02),h(c,p(M*.2,.035,.025,.01),l(S,.7),0,.09,-.02)},dn=(c,M=2.9,S=13)=>{for(let H=0;H<S;H++){let J=(H+.5)/S,ne=Et(-M,M,J),_e=-Math.sin(Math.PI*J)*.4;h(c,v(x([[-.14,0],[.14,0],[0,-.3]]),.02),l(["#FF5F96","#FFD166","#7BE3D2","#FFFFFF"][H%4],.7),ne,_e,0)}let b=new as([...Array(9)].map((H,J)=>new T(Et(-M,M,J/8),-Math.sin(Math.PI*J/8)*.4+.01,0)));h(c,new cs(b,24,.008,5),l("#FFFFFF",.6))},Bn=(c,M,S,b,H="#FFFFFF")=>{h(c,m(.5,.5,.014,40),l(b,.95),0,.007,0).scale.set(M,1,S),h(c,m(.4,.4,.016,40),l(H,.95),0,.008,0).scale.set(M,1,S),h(c,m(.33,.33,.018,40),l(b,.95),0,.009,0).scale.set(M,1,S)},ys=c=>{let M=l("#3A2233",.5),S=l(Zt,.5);[-.32,.32].forEach(H=>{h(c,new Ai(.2,.018,8,28),M,H,.22,0),h(c,m(.02,.02,.03,8),S,H,.22,0,Math.PI/2)});let b=(H,J)=>{let ne=new T(...H),_e=new T(...J);h(c,m(.014,.014,ne.distanceTo(_e),6),S,(H[0]+J[0])/2,(H[1]+J[1])/2,0).quaternion.setFromUnitVectors(new T(0,1,0),_e.sub(ne).normalize())};b([-.32,.22,0],[-.05,.22,0]),b([-.05,.22,0],[.2,.52,0]),b([-.32,.22,0],[-.12,.52,0]),b([-.12,.52,0],[.2,.52,0]),b([.32,.22,0],[.22,.62,0]),b([-.05,.22,0],[-.14,.58,0]),h(c,p(.16,.03,.08,.01),M,-.14,.6,0),h(c,m(.012,.012,.26,6),M,.22,.64,0,Math.PI/2),h(c,p(.2,.14,.16,.02),l("#F7C9A0",.8),.36,.56,0),[["#FF5F96",-.04],["#FFD166",.04],["#FFFFFF",0]].forEach((H,J)=>h(c,f(.04,8),l(H[0],.5),.36+H[1],.66+(J===2?.03:0),0))},pi=(c,M,S,b,H="#FFF3EA")=>{let J=new pt;J.position.set(M,S,b),c.add(J);let ne=l(H,.8);h(J,f(.075,12),ne,0,.06,0).scale.set(1.25,.9,1),h(J,f(.06,12),ne,.09,.14,0),[-1,1].forEach(_e=>h(J,new Mn(.022,.045,4),ne,.09,.2,_e*.032)),h(J,y(.012,.1),ne,-.12,.1,0,0,0,.6)},xs=c=>{h(c,m(.11,.08,.16,14),l("#F7C9A0",.7),.4,.08,0),[[0,.32,0,.14],[-.09,.24,.03,.1],[.09,.25,-.02,.1]].forEach(M=>h(c,f(M[3],12),l("#8ADB95",.85),.4+M[0],M[1],M[2]))};se(0,"T",-1.9,2.75,-2.9,c=>ft(c,1.15)),se(0,"T",1.5,3.05,-3,c=>ft(c,.9,"#FFF4F7")),se(0,"T",.1,2.45,-3.1,c=>ft(c,.7)),se(0,"U",-1.2,0,-3.05,c=>{nt(c,5.2,1,"#FFB7CF")}),se(0,"U",1.9,0,-2.85,c=>nt(c,4.4,.8,"#FF9DBE",.3)),se(0,"U",-2.55,0,-2.3,c=>Ht(c,"#FF86AE",1.25)),se(0,"U",2.5,0,-2.4,c=>Ht(c,"#FFC96B",1.05)),se(0,"U",-.3,0,-2.55,c=>Ht(c,"#7BD4B0",.9)),se(0,"R",1.55,0,-1.75,c=>qe(c)),se(0,"U",-2.2,0,-1.2,c=>qn(c,"#7BD49A",1.1,"#FFFFFF")),se(0,"U",.35,0,-1.9,c=>qn(c,"#8ADB95",.9,"#FF5F96"));let Nt=se(0,"T",.35,2.42,-1.45,c=>{xt(c,1),h(c,p(.9,.2,.06,.05),l("#FFF3EE",.6),0,-.66,.02),h(c,g(.84,.15),Z([["ĐÈN HIỆU",800,96,W,"#C2255C"]],.84,.15,"#FFF3EE","#C2255C",96),0,-.66,.055)});Nt.userData.need="engaged",se(0,"T",-.6,3.3,-2,c=>dn(c,2.7,13)),se(0,"U",-2.85,0,-1.55,c=>di(c,["#FF5F96","#7BE3D2","#FFD166"])),se(0,"U",-.75,0,-2.05,c=>ji(c,9)),se(0,"U",2.3,0,-1.25,c=>ji(c,5)),se(0,"U",-.55,0,-1.2,c=>ri(c,7,1.1)),se(0,"U",2.2,0,-.6,c=>ri(c,5,.7)),se(0,"T",2.1,2.5,-3.05,lt),se(0,"L",-2.75,0,-.55,c=>ys(c),18),se(1,"L",-2.35,0,-2.2,c=>{h(c,v(F(1.5,2.3,.06)),l("#F7C9A0",.9),0,1.15,0);for(let M=0;M<4;M++){h(c,p(1.4,.05,.16,.01),l("#FFF3EA",.7),0,.34+M*.5,.1);let S=-.6;for(;S<.56;){let b=.06+o()*.06,H=.26+o()*.14;h(c,p(b,H,.12,.01),l(["#FF7FAE","#5AA9F0","#FFD166","#7BD4B0","#B79BFF","#F2457F"][o()*6|0],.7),S+b/2,.37+M*.5+H/2,.1,0,0,o()<.15?.18:0),S+=b+.012}}}),se(1,"T",.2,1.25,-3,c=>{xr(c,2.6,2.3,"#FFE7D6"),h(c,v(x([[-1.4,2.3],[1.4,2.3],[1.25,2.62],[-1.25,2.62]])),l(Zt,.8),0,0,0)}),se(1,"T",1.2,2.5,-1.2,c=>{[-.5,.1,.7].forEach((M,S)=>{h(c,y(.006,.5+S*.12),l("#FFFFFF",.6),M,.5-S*.06,0),h(c,new Mn(.16,.16,20,1,!0),l([Zt,"#FFD166","#7BE3D2"][S],.6),M,.12-S*.12,0).material.side=hi,h(c,f(.05,10),he("#FFF3B0",1.8,.5),M,.06-S*.12,0)})}),se(1,"R",.95,0,-.55,c=>{let M=new pt;M.position.set(.42,0,.12),jn(M),c.add(M),On(c,.34,.37,.2);let S=new pt;S.position.set(-.03,0,-.03),Pi(S),c.add(S),h(c,p(.2,.03,.26,.01),l("#5AA9F0",.6),.56,.345,.05,0,.3,0)}),se(1,"L",-1.95,0,-.5,c=>{h(c,m(.13,.1,.2,14),l("#F7C9A0",.7),0,.1,0),[[0,.52,0,.2],[-.13,.38,.03,.14],[.13,.4,-.02,.14],[0,.3,.1,.12]].forEach(M=>h(c,f(M[3],12),l("#7BD49A",.85),M[0],M[1],M[2]))}),se(1,"U",1.9,0,-2.3,c=>{h(c,p(.7,1.5,.08,.03),l("#FFF3EA",.8),0,.75,0),h(c,g(.6,1.3),Z([["CÀ PHÊ",800,120,W,"#C2255C"],["SÁCH",800,150,W,"#2A141D"],["mở cửa 7:00",600,96,0,"#74555F"]],.6,1.3,"#FFF3EA","#2A141D"),0,.78,.045)}),se(1,"U",-.2,0,-.45,c=>Bn(c,3.4,1.5,"#FFD9E5")),se(1,"T",-.95,2.75,-1.7,c=>{[-.4,.3].forEach((M,S)=>{h(c,m(.004,.004,.5,4),l("#FFFFFF",.6),M,.25,0),h(c,m(.1,.07,.1,12),l("#F7C9A0",.7),M,-.04,0),[[0,-.16,.13],[-.09,-.1,.09],[.09,-.12,.09],[0,-.28,.08]].forEach(b=>h(c,f(b[2],10),l(S?"#8ADB95":"#7BD49A",.85),M+b[0],b[1],0))})}),se(1,"R",2.85,0,-1.35,c=>{h(c,p(.9,.8,.5,.04),l("#FFF3EA",.8),0,.4,0),h(c,p(1,.06,.58,.02),l("#F7C9A0",.7),0,.83,0),h(c,p(.3,.34,.28,.04),l(Zt,.4),-.22,1.03,0),h(c,m(.03,.03,.1,8),l("#3A2233",.4),-.22,.92,.12),On(c,-.22,.88,.16),h(c,m(.14,.14,.02,20),l("#FFFFFF",.4),.22,.87,0),h(c,new Dn(.13,16,10,0,Lt,0,Math.PI/2),new Vt({color:"#DFF3FF",roughness:.1,transparent:!0,opacity:.45}),.22,.88,0),h(c,m(.07,.08,.07,14),l("#FF9EC2",.6),.22,.92,0)},-24),se(1,"U",-1.15,0,-1.55,c=>{jn(c),On(c,0,.37,0),[-1,1].forEach(M=>{let S=new pt;S.position.set(M*.55,0,0),Pi(S),c.add(S)})}),se(1,"U",.1,0,-2.5,c=>ri(c,8,1.6)),se(1,"T",-2.35,2.48,-2.15,c=>pi(c,0,0,.1,"#FFD9B8")),se(2,"T",-1.62,0,-2.2,c=>{h(c,v(F(3.3,3.4,.05)),l("#C9C4F6",.95),0,1.7,0);for(let b=0;b<5;b++)for(let H=0;H<6;H++)h(c,v(U(.07),.012),l("#B5AFEF",.95),-1.4+H*.56+b%2*.28,.5+b*.62,_);h(c,v(F(1.12,1.36,.1),.05),l("#FFFFFF",.7),.78,2,_),h(c,v(F(.96,1.2,.06),.02),l("#34338A",.4),.78,2,_+.05),h(c,E(.2,.02),he("#FFF3C4",1.6,.8),.95,2.25,_+.07),h(c,p(.03,1.2,.03,.01),l("#FFFFFF",.7),.78,2,_+.1),h(c,p(.96,.03,.03,.01),l("#FFFFFF",.7),.78,2,_+.1),[-1,1].forEach(b=>h(c,v(x([[-.2,.75],[.2,.75],[.12,-.1],[.3,-.75],[-.2,-.75]]),.03),l("#F28BB0",.9),.78+b*.66,2,_+.1).scale.x=-b),h(c,p(1.7,.06,.08,.02),l(wt,.4),.78,2.78,_+.12),h(c,p(1,.05,.2,.01),l("#FFFFFF",.7),-.8,2.3,.12);let M=-1.22;["#FF7FAE","#FFD166","#7BE3D2","#B79BFF","#F2457F","#5AA9F0"].forEach((b,H)=>{let J=.08+H%3*.02,ne=.3+H%2*.08;h(c,p(J,ne,.16,.01),l(b,.7),M+J/2,2.33+ne/2,.12),M+=J+.012}),h(c,m(.07,.05,.1,10),l("#F7C9A0",.7),-.42,2.38,.12),h(c,f(.09,10),l("#7BD49A",.85),-.42,2.5,.12),[[-1.1,1.45,"#FF8DB4"],[-.55,1.5,"#FFD166"]].forEach((b,H)=>{h(c,v(F(.42,.5,.03),.03),l(wt,.4),b[0],b[1],_,0,0,H?.05:-.04),h(c,v(F(.33,.41,.02),.02),l("#FFF7F4",.8),b[0],b[1],_+.03,0,0,H?.05:-.04),h(c,v(H?q(.11):U(.12),.02),l(b[2],.6),b[0],b[1],_+.05)});let S=new pt;S.position.set(-.1,3.22,.1),S.scale.setScalar(.82),Li(S,1.85,11),c.add(S)}),se(2,"U",.1,0,-1.3,c=>{h(c,p(.12,3.4,1.9,.03),l("#EDEAFF",.9),0,1.7,0),h(c,p(.16,.14,1.94,.03),l("#FFFFFF",.8),0,.07,0)}),se(2,"L",-1.45,0,-.52,c=>{h(c,p(1.62,.1,.74,.03),l("#FFFFFF",.7),0,.05,0),h(c,p(1.54,.09,.7,.04),l("#FFE4EC",.9),0,.102,0),h(c,p(.09,.66,.78,.04),l("#F28BB0",.7),-.82,.33,0),h(c,v(U(.13),.03),l("#FFFFFF",.7),-.77,.5,0,0,Math.PI/2,0),h(c,p(.32,.11,.5,.05),l("#FFFFFF",.85),-.56,.2,0),h(c,p(.62,.07,.72,.03),l("#B79BFF",.9),.46,.165,-0).position.x=-.05-.2;let M=new pt;M.position.set(-.56,.26,.08),c.add(M);let S=l("#E2B48C",.9);h(M,f(.075,12),S,0,.06,0),h(M,f(.06,12),S,0,.16,0),[-1,1].forEach(b=>h(M,f(.024,8),S,b*.045,.215,0))}),se(2,"U",-1.05,0,0,c=>Bn(c,1.9,.8,"#FFD9E5","#FFF3F7")),se(2,"R",-.32,0,-.82,c=>{h(c,p(.34,.42,.3,.03),l("#FFFFFF",.7),0,.21,0),h(c,p(.28,.12,.02,.01),l("#F28BB0",.6),0,.28,.16),h(c,m(.05,.07,.04,12),l(wt,.4),0,.44,0),h(c,m(.012,.012,.2,6),l(wt,.4),0,.54,0),h(c,new Mn(.13,.16,16,1,!0),he("#FFE9B0",1.6,.9),0,.68,0).material.side=hi;let M=new pa("#FFD9A0",0,4,1.6);M.position.set(0,.7,.2),M.userData.k=.5,c.add(M),Pe.push(M)}),se(2,"T",1.95,0,-2.55,c=>{h(c,v(x([[-1.05,0],[1.05,0],[1.05,2],[0,2.7],[-1.05,2]])),l("#FFC9DC",.92),0,0,0);let M=new pt;M.position.set(0,.8,.03),xr(M,1,1.25,"#FFAFCB"),c.add(M),h(c,v(x([[-1.2,1.95],[0,2.8],[1.2,1.95],[1.05,1.9],[0,2.62],[-1.05,1.9]])),l(Zt,.8),0,0,.03),rt(c,"#FFFFFF",.2,0,2.2,.06)}),[[.75,3.05,.11],[1.4,3.3,.09],[2.65,3.2,.1],[2.95,2.6,.08]].forEach((c,M)=>se(2,"T",c[0],c[1],-3.2+M*.03,S=>h(S,v(q(c[2])),he("#FFE9A8",1.6,.5),0,0,0))),se(2,"U",2.75,0,-1.6,c=>qe(c,1)),se(2,"U",.85,0,-1.9,c=>ji(c,6)),se(2,"U",.7,0,-1.2,c=>qn(c,"#5FB8A0",1,"#FFD166")),se(2,"U",2.3,0,-.25,c=>ri(c,5,.7)),se(3,"T",.35,.95,-2.2,c=>{h(c,p(2.7,1.55,.08,.04),l("#F7E2C6",.7),0,.78,0),h(c,g(2.5,1.36),Z([["Anh ấy nói vậy,",800,96,W,"#FFFFFF"],["nghĩa là gì?",800,96,W,"#FFC2D6"],["đạo diễn: Huy",500,46,0,"#CDEBDD"]],2.5,1.36,"#2F7F78","#fff",54,1024),0,.78,.05)}),se(3,"L",-2.45,0,-1.9,c=>{h(c,p(1.1,.1,.5,.03),l("#FFF3EA",.7),0,.62,0),[-1,1].forEach(M=>h(c,y(.03,.56),l("#F28BB0",.5),M*.45,.3,0)),h(c,v(F(1,1.25,.2)),l(wt,.4),0,1.38,-.1),h(c,v(F(.82,1.07,.14),.02),new Vt({color:"#DFF3FF",roughness:.08,metalness:.6}),0,1.38,-.05);for(let M=0;M<12;M++){let S=M/12*Lt;h(c,f(.045,10),G,Math.cos(S)*.52,1.38+Math.sin(S)*.64,-.03)}h(c,m(.05,.04,.16,12),l(Zt,.4),-.3,.75,.08),h(c,m(.035,.035,.1,12),l(wt,.3),-.3,.88,.08),h(c,p(.18,.05,.12,.02),l("#7BE3D2",.5),.25,.7,.1)}),se(3,"R",2.3,0,-1.6,c=>{[[-.25,-.2],[.25,-.2],[-.25,.2],[.25,.2]].forEach(M=>h(c,y(.02,.66),l("#9A6650",.7),M[0],.34,M[1],M[1]>0?.25:-.25)),h(c,p(.6,.04,.46,.02),l(Zt,.8),0,.44,0),h(c,p(.6,.3,.03,.02),l(Zt,.8),0,.92,-.2),[-1,1].forEach(M=>h(c,y(.018,.5),l("#9A6650",.7),M*.3,.78,-.2)),h(c,g(.5,.2),Z([["HUY",800,150,W,"#FFFFFF"]],.5,.2,Zt,"#fff"),0,.92,-.18)}),se(3,"T",-1,3,-1.3,c=>Li(c,1.7,8)),se(3,"U",1.5,0,-.2,c=>{["#FF7FAE","#5AA9F0","#FFD166"].forEach((M,S)=>h(c,p(.26,.055,.2,.015),l(M,.6),S%2*.02,.03+S*.057,0,0,S*.25,0))}),se(3,"L",-.75,0,-2.5,c=>{[-.6,.6].forEach(M=>{h(c,y(.02,1.5),l("#9A6650",.7),M,.78,0),h(c,p(.3,.04,.3,.01),l("#9A6650",.7),M,.02,0)}),h(c,y(.02,1.2),l(wt,.4),0,1.55,0,0,0,Math.PI/2),["#FF7FAE","#FFFFFF","#7BE3D2","#FFD166","#B79BFF"].forEach((M,S)=>{let b=-.42+S*.21;h(c,m(.006,.006,.08,4),l("#3A2233",.5),b,1.5,0),h(c,v(x([[-.07,0],[.07,0],[.15,-.75-S%2*.12],[-.15,-.75-S%2*.12]]),.03),l(M,.85),b,1.45,0,0,.5,0)})}),se(3,"U",1.55,0,-2.35,c=>{[[-.2,0],[.2,0],[0,-.2]].forEach(M=>h(c,y(.014,1.3),l("#3A2233",.5),M[0]*.5,.65,M[1]*.5,M[1]?.14:0,0,M[0]*-.5)),h(c,m(.13,.17,.26,16),l("#3A2233",.5),0,1.42,.05,1),h(c,m(.15,.15,.02,16),he("#FFF3C4",2,.8),0,1.36,.15,1)}),se(3,"U",-2.95,0,-.75,c=>{ii(c,.5,"#F7C9A0","#9A6650"),h(c,v(q(.16),.03),he("#FFE08A",1.2,.6),.05,.62,0),h(c,new Mn(.12,.3,14),l("#B79BFF",.6),-.14,.55,.1,0,0,.3)}),se(3,"T",1.9,2.75,-2.1,c=>{h(c,p(.86,.3,.08,.05),l("#3A2233",.5),0,0,0),h(c,g(.76,.2),Z([["ĐANG TẬP",800,130,W,"#FF6F8E"]],.76,.2,"#3A2233","#FF6F8E"),0,0,.045)}),se(4,"U",0,0,-3.1,c=>Xt(c,"#B0589A",1)),se(4,"U",.4,0,-2.7,c=>{nt(c,7.5,.62,"#D56A9C")}),se(4,"U",0,0,-.52,c=>_n(c,1.5)),se(4,"R",1.4,0,-.95,c=>qe(c,.7)),se(4,"L",-2.3,0,-1.7,c=>Yn(c,"#FF86AE","#FFB0C8")),se(4,"T",-.4,2.85,-2.9,c=>ft(c,1.1,"#FFC9B8")),se(4,"T",2,3.2,-3,c=>ft(c,.8,"#FFB0B8")),se(4,"U",2.5,0,-1.6,c=>qn(c,"#56B878",1.2,"#FFD166")),se(4,"L",-1.2,0,-1.05,c=>ys(c),12),se(4,"U",.8,0,-1.15,c=>ri(c,9,1.6)),se(4,"T",1.3,2.7,-3.05,lt),se(4,"U",-.2,0,-1.5,c=>ji(c,13)),se(4,"U",-2.6,0,-.6,c=>qn(c,"#6CC985",1.1,"#FFFFFF")),se(4,"U",.95,0,-.3,c=>pi(c,0,0,0)),se(5,"U",0,0,-.45,c=>{jn(c),[-1,1].forEach(M=>{let S=new pt;S.position.set(M*.62,0,-.03),Pi(S),c.add(S),On(c,M*.15,.37,.04)}),h(c,m(.035,.03,.12,12),l("#FFFFFF",.3),0,.39,-.12),xa(c,0,.4,-.12,"#F2457F",.8)}),se(5,"T",0,3.05,-1.5,c=>Li(c,2.5,13)),se(5,"L",-2,0,-2.2,c=>{h(c,p(1.5,.9,.5,.05),l("#FFF3EA",.8),0,.45,0),h(c,p(1.6,.08,.6,.03),l("#F7C9A0",.7),0,.92,0);for(let M=0;M<7;M++)h(c,p(.23,.06,.6,.02),l(M%2?"#FFFFFF":"#5FD0C0",.6),(M-3)*.23,1.92,.22,.5);[-.72,.72].forEach(M=>h(c,y(.02,1),l("#FFFFFF",.5),M,1.42,-.2)),h(c,p(1.6,.08,.5,.03),l("#5FD0C0",.6),0,1.98,-.05),[-.4,0,.4].forEach(M=>On(c,M,1,.1))}),se(5,"U",2.35,0,-2.3,c=>Ht(c,"#7BD4B0",1.5)),se(5,"U",1.35,0,-1.55,c=>qn(c,"#7BD49A",1.1,"#FF5F96")),se(5,"T",1.6,2.6,-3,c=>ft(c,1)),se(5,"U",0,0,-.45,c=>Bn(c,2.6,1.4,"#CFF5E8","#FFFFFF")),se(5,"R",2.15,0,-1.4,c=>{jn(c),On(c,.1,.37,0),[-1,1].forEach(M=>{let S=new pt;S.position.set(M*.58,0,0),Pi(S),c.add(S)}),h(c,y(.02,1.6),l("#FFFFFF",.5),0,1.1,0),h(c,new Mn(.95,.32,10),l(Zt,.6),0,1.98,0),h(c,f(.045),l("#FFFFFF",.4),0,2.16,0)}),se(5,"U",-1.15,0,-1.2,c=>{h(c,p(.5,.78,.04,.02),l("#3A2233",.6),0,.4,0,-.2),h(c,g(.42,.66),Z([["HÔM NAY",800,110,W,"#FFD166"],["bạc xỉu",800,120,W,"#FFFFFF"],["& chuyện trò",600,80,0,"#FFC2D6"]],.42,.66,"#3A2233","#fff"),0,.4,.03,-.2),h(c,p(.5,.7,.04,.02),l("#F7C9A0",.7),0,.36,-.16,.2)}),se(5,"T",-.2,3.3,-2.3,c=>dn(c,2.8,13)),se(5,"U",.9,0,-2.2,c=>ri(c,9,1.8)),se(5,"U",-2.85,0,-.85,c=>di(c,["#5FD0C0","#FF7FAE"])),se(6,"U",-.07,0,-.85,c=>{h(c,new Ai(1.15,.06,12,48,Math.PI),l("#FFFFFF",.5),0,.5,0),[-1.15,1.15].forEach(S=>h(c,y(.06,.5),l("#FFFFFF",.5),S,.25,0));let M=["#FF8DB4","#FFFFFF","#FFC2D4","#FF5F96","#FFD166","#7BE3D2"];for(let S=0;S<40;S++){let b=S/39*Math.PI,H=1.15+(o()-.5)*.1;h(c,f(.075+o()*.055,12),l(M[S%6],.7),Math.cos(b)*H,.5+Math.sin(b)*H,(o()-.5)*.16)}}),[[-1.9,"#FF8FB4"],[1.75,"#FFC2D4"]].forEach(c=>se(6,"U",c[0],0,-.6,M=>{h(M,m(.07,.09,.62,14),l("#FFFFFF",.6),0,.31,0),[[0,.72,0,.14],[-.1,.66,.06,.1],[.1,.67,.04,.1],[0,.66,-.09,.1]].forEach((S,b)=>h(M,f(S[3],12),l([c[1],"#FFFFFF","#FFC2D4","#FF5F96"][b],.7),S[0],S[1],S[2]))})),[[-2.2,2.9,.3,"#FF5F96"],[-1.2,3.2,.2,"#FFFFFF"],[1.1,3.25,.22,"#FFB3CF"],[2.25,2.85,.32,"#F2457F"],[.1,3.35,.16,"#FFD166"]].forEach((c,M)=>se(6,"T",c[0],c[1],-2.2-M*.12,S=>rt(S,c[3],c[2]))),se(6,"U",-1,0,-3,c=>nt(c,5,.9,"#FFB7CF")),se(6,"U",2,0,-2.8,c=>nt(c,4.2,.7,"#FF9DBE",-.3)),se(6,"U",-.07,0,.05,c=>{h(c,p(.9,.016,1.9,.005),l("#F2457F",.95),0,.008,0),h(c,p(1,.012,2,.005),l(wt,.5),0,.005,0),[-1,1].forEach(M=>[-.7,-.2,.3].forEach(S=>{h(c,m(.035,.04,.1,10),l("#FFFFFF",.5),M*.62,.05,S),h(c,f(.022,8),he("#FFE9A8",2,.9),M*.62,.12,S).scale.y=1.5}))}),se(6,"U",-2.7,0,-1,c=>di(c,["#FF5F96","#FFFFFF","#F2457F"],1)),se(6,"U",2.65,0,-1.1,c=>di(c,["#FFB3CF","#F2457F","#FFD166"],1)),se(6,"U",1.3,0,-1.25,c=>{ii(c,.34,"#FFFFFF",Zt),ii(c,.24,"#7BE3D2","#FFFFFF",.34,.1,.4),ii(c,.2,"#FFD166",Zt,.1,.32,-.3)}),se(6,"U",-1.25,0,-1.3,c=>ri(c,8,1.2)),se(6,"T",0,3.25,-1.55,c=>Li(c,2.6,13)),se(7,"U",0,0,-.52,c=>_n(c,1.2)),se(7,"L",-1.5,0,-1.25,c=>Yn(c,"#FFB347","#FF8F5A")),se(7,"R",1.5,0,-1,c=>qe(c,.6)),se(7,"U",.5,0,-3,c=>nt(c,8,.75,"#F59A62")),se(7,"U",2.3,0,-2.3,c=>{h(c,v(x([[-.6,0],[.6,0],[.6,.8],[0,1.3],[-.6,.8]])),l("#FFE8C8",.92),0,0,0),h(c,v(x([[-.72,.76],[0,1.4],[.72,.76],[.6,.7],[0,1.22],[-.6,.7]])),l("#D9694F",.8),0,0,.03),h(c,v(F(.22,.4,.04),.02),l("#7BD4B0",.7),-.2,.2,_),h(c,v(F(.26,.24,.03),.02),Ce,.22,.45,_)}),se(7,"T",.3,3,-2.9,c=>ft(c,1.2,"#FFD9A8")),se(7,"U",-2.6,0,-1.9,c=>qn(c,"#8ADB95",1.1,"#FFD166")),se(7,"U",2.25,0,-1.75,c=>ji(c,8,"#FFF3EA")),se(7,"T",-.6,2.75,-3.05,lt),se(7,"U",.1,0,-1.25,c=>ri(c,10,2)),se(7,"U",1,0,-.35,c=>pi(c,0,0,0,"#FFD9B8")),se(7,"U",-.2,0,0,c=>Bn(c,2.2,.7,"#FFE2B8","#FFF3EA")),se(7,"U",-2.7,0,-.8,c=>{ii(c,.3,"#F7C9A0","#D9694F"),xs(c)}),se(8,"T",0,3.2,-1.3,c=>dn(c,2.9,13)),[[-2.1,2.7,.26],[2.2,2.85,.22],[-.9,3.05,.15],[1,3,.17]].forEach((c,M)=>se(8,"T",c[0],c[1],-2.6-M*.1,S=>h(S,v(q(c[2])),he("#FFE08A",1.4,.6),0,0,0))),[-2.35,2.5].forEach((c,M)=>se(8,"U",c,0,-1.3,S=>{h(S,m(.2,.14,.26,16),l("#F7C9A0",.7),0,.13,0);for(let b=0;b<9;b++){let H=b/9*Lt;xa(S,Math.cos(H)*.12,.2+b%3*.05,Math.sin(H)*.1,["#F2457F","#FFFFFF","#FF8DB4"][b%3],1.3)}})),se(8,"U",0,0,-3,c=>nt(c,8.5,.9,"#FFB7CF")),se(8,"U",-1.5,0,-2.4,c=>Ht(c,"#FF86AE",1.3)),se(8,"U",1.2,0,-2.5,c=>Ht(c,"#FFC96B",1.1)),se(8,"U",-2.85,0,-.7,c=>di(c,["#FF5F96","#FFD166","#7BE3D2","#FFFFFF"])),se(8,"U",2.95,0,-.75,c=>di(c,["#F2457F","#FFFFFF","#FFB3CF"],1)),se(8,"U",-1.75,0,-.9,c=>{ii(c,.32,Zt,"#FFFFFF"),ii(c,.22,"#FFD166",Zt,.32,.08,.5)}),se(8,"T",0,2.5,-2.3,c=>{h(c,v(F(3,.5,.25),.06),l("#FFF3EE",.7),0,0,0),h(c,v(F(3.12,.62,.31),.04),l(wt,.4),0,0,-.03),h(c,g(2.8,.4),Z([["CẢM ƠN KHÁN GIẢ",800,96,W,"#C2255C"]],2.8,.4,"#FFF3EE","#C2255C",96,1024),0,0,.065)});let Zn;try{Zn=await jd()}catch{return jo()}let qi=c=>{let M=new Vo(Zn,c);return e.add(M.root),{tag:c,c:M,pose:$d({}),tmp:{},tmp2:{},x:0,z:0,ry:0,y:0,vis:1,act:null,hop:0,bubble:"",bubT:0,hairV:0,hairA:0}},St=qi("anh"),gt=qi("em"),an=qi("huy"),en=[gt,St,an];en.forEach(c=>{let M=[];c.c.root.traverse(S=>{S.isMesh&&M.push(S)}),M.forEach(d),c.x=5});let Pt=c=>c===St?"b":c===gt?"g":"h",zn=(c,M,S,b)=>{let H=new pt;b(H),H.visible=!1,c.c.J[M].add(H),(c.acc=c.acc||[]).push({g:H,scenes:S})},Yi=(c,M,S=Lt)=>new Ai(c,M,10,36,S),Ih=(c,M,S=.075)=>{[-1,1].forEach(b=>{let H=h(c,f(S,14),l(M,.5),b*S*.92,0,0);H.scale.set(1,.72,.5),H.rotation.z=b*-.35}),h(c,f(S*.42,10),l(M,.45),0,0,S*.12)};zn(gt,"head",[1,3],c=>{c.position.set(-.13,.335,.08),c.rotation.set(-.25,.2,.5),Ih(c,"#19C2A8",.07)}),zn(gt,"head",[2],c=>{c.position.set(0,.285,-.01),c.rotation.z=-.12,h(c,Yi(.19,.05),l("#FFFFFF",.95),0,0,0,Math.PI/2).scale.set(1.06,1.06,1);let S=h(c,new Mn(.19,.36,20,1,!0),l("#B9A6F2",.9),.035,.17,0,0,0,-.2);S.material.side=hi,h(c,f(.05,12),l("#FFFFFF",.95),.075,.35,0)}),zn(gt,"head",[4],c=>{c.position.set(0,.19,-.02),c.rotation.x=-.22,h(c,new Dn(.262,26,14,0,Lt,0,Math.PI*.45),l("#FF8DB4",.95),0,0,0),h(c,Yi(.256,.036),l("#FFF3EA",.95),0,.04,0,Math.PI/2),h(c,f(.06,12),l("#FFF3EA",.95),0,.285,0)}),zn(gt,"head",[5],c=>{c.position.set(.04,.335,0),c.rotation.set(-.12,0,-.3),h(c,f(.2,22),l("#C2255C",.9),0,0,0).scale.set(1,.34,1),h(c,m(.012,.012,.05,8),l("#C2255C",.9),0,.075,0),h(c,Yi(.13,.022),l("#A01E4C",.9),-.02,-.045,0,Math.PI/2)}),zn(gt,"head",[6],c=>{c.position.set(0,.3,-.005),c.rotation.x=-.16;let M=["#FFFFFF","#FFD166","#FF8DB4","#FFFFFF","#7BE3D2","#FF8DB4"];for(let S=0;S<14;S++){let b=S/14*Lt;h(c,f(S%2?.034:.042,10),l(M[S%M.length],.55),Math.sin(b)*.185,Math.sin(b*3)*.008,Math.cos(b)*.185)}h(c,Yi(.18,.012),l("#4FB58A",.8),0,-.01,0,Math.PI/2)}),zn(St,"head",[1],c=>{c.position.set(0,.16,-.02);let M=l("#2B2233",.5);h(c,Yi(.238,.017,Math.PI),M,0,0,0),[-1,1].forEach(S=>{h(c,m(.062,.062,.05,18),l("#F2457F",.45),S*.232,-.01,0,0,0,Math.PI/2),h(c,m(.045,.045,.06,14),M,S*.236,-.01,0,0,0,Math.PI/2)})}),zn(St,"head",[2],c=>{c.position.set(0,.2,-.01),c.rotation.x=-.2,h(c,new Dn(.238,26,14,0,Lt,0,Math.PI*.47),l("#7F97C6",.95),0,0,0),h(c,Yi(.232,.034),l("#EAF0FF",.95),0,.02,0,Math.PI/2),h(c,f(.055,12),l("#EAF0FF",.95),0,.255,0)}),zn(St,"head",[4],c=>{c.position.set(0,.218,0),c.rotation.x=-.05,h(c,new Dn(.254,26,14,0,Lt,0,Math.PI*.47),l("#19C2A8",.9),0,0,0),h(c,Yi(.25,.02),l("#0A7D6C",.9),0,.024,0,Math.PI/2),h(c,new Xi(.18,.18,.022,24,1,!1,-Math.PI/2,Math.PI),l("#0A7D6C",.9),0,.018,.16,.3),h(c,f(.052,12),l("#0A7D6C",.8),0,.245,-.01)}),zn(St,"torso",[5,6],c=>{c.position.set(0,.318,.118),c.rotation.x=-.15,Ih(c,"#F2457F",.045)});let Tn=new pt;h(Tn,new Mn(.085,.24,14),l("#FFF3EA",.7),0,-.04,0,Math.PI),h(Tn,p(.07,.03,.03,.01),l(Zt,.5),0,-.1,.03),[[0,.16,0,"#F2457F"],[-.055,.12,.02,"#FFFFFF"],[.055,.12,.02,"#FF8DB4"],[0,.11,.06,"#FFD166"],[-.03,.13,-.05,"#F2457F"],[.035,.13,-.045,"#FFFFFF"],[0,.09,-.02,"#FF5F96"]].forEach(c=>{h(Tn,f(.042,10),l(c[3],.5),c[0],c[1],c[2]),h(Tn,f(.02,6),l("#FFFFFF",.5),c[0]+.008,c[1]+.03,c[2]+.012)}),[-1,1].forEach(c=>h(Tn,f(.04,8),l("#6CC985",.8),c*.085,.07,0).scale.set(1.2,.4,.7)),Tn.scale.setScalar(1.25),Tn.rotation.z=.3,Tn.visible=!1,e.add(Tn);let Ms={},ep={ask:2.05,cafe:1.9,seen:1},tp=c=>{if(Ms[c])return Ms[c];let M=ep[c]||1,S=bn.createElement("canvas");S.width=Math.round(320*M),S.height=200;let b=S.getContext("2d"),H=S.width;b.fillStyle="#fff",b.strokeStyle=Zt,b.lineWidth=7,b.beginPath(),b.roundRect(10,10,H-20,140,50),b.fill(),b.stroke(),b.beginPath(),b.moveTo(H/2-30,148),b.lineTo(H/2,192),b.lineTo(H/2+30,148),b.closePath(),b.fill(),b.stroke(),b.fillRect(H/2-32,138,64,14),b.textAlign="center",b.textBaseline="middle",b.fillStyle="#C2255C";let J=(_e,He,Fe)=>{b.beginPath(),b.moveTo(_e,He+Fe*.9),b.bezierCurveTo(_e-Fe*1.5,He-Fe*.1,_e-Fe*.7,He-Fe*1.1,_e,He-Fe*.35),b.bezierCurveTo(_e+Fe*.7,He-Fe*1.1,_e+Fe*1.5,He-Fe*.1,_e,He+Fe*.9),b.fill()};c==="dots"?[100,160,220].forEach(_e=>{b.beginPath(),b.arc(_e,82,15,0,Lt),b.fill()}):c==="heart"?(b.fillStyle="#FF4F86",J(160,78,44)):c==="q"?(b.fillStyle="#7C6BC4",b.font=`800 104px ${W}`,b.fillText("?",160,84)):c==="!"?(b.font='700 104px "Be Vietnam Pro", sans-serif',b.fillText("!",160,84)):c==="sweat"?(b.fillStyle="#5AA9F0",b.font=`800 60px ${W}`,b.fillText("ơ…",150,82),b.beginPath(),b.moveTo(236,50),b.bezierCurveTo(214,86,224,104,236,104),b.bezierCurveTo(248,104,258,86,236,50),b.fill()):c==="seen"?(b.fillStyle="#74555F",b.font='600 50px "Be Vietnam Pro", sans-serif',b.fillText("Đã xem",160,82)):c==="ask"?(b.font=`800 46px ${W}`,b.fillText("Làm người yêu anh nhé?",H/2,82)):c==="cafe"&&(b.font=`800 46px ${W}`,b.fillText("Cà phê với anh nha?",H/2,82));let ne=new ur(S);return ne.colorSpace=cn,ne.userData={k:M},Ms[c]=ne};en.forEach(c=>{c.sp=new ia(new ss({transparent:!0,depthWrite:!1})),c.sp.scale.set(0,0,1),c.sp.center.set(.5,0),c.sp.renderOrder=20,e.add(c.sp)});let Ma=300,Ss=new Ct,Es=new Float32Array(Ma*3),Zi=new Float32Array(Ma*4),Mr=[];Ss.setAttribute("position",new zt(Es,3)),Ss.setAttribute("aD",new zt(Zi,4));let Yo={uPx:{value:1}},Zo=new sa(Ss,new vn({uniforms:Yo,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aD;uniform float uPx;varying vec4 vD;void main(){vD=aD;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aD.x*uPx/-mv.z;}",fragmentShader:`varying vec4 vD;void main(){vec2 p=(gl_PointCoord-.5)*vec2(2.2,-2.2);float c=cos(vD.z),s=sin(vD.z);p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);p.y+=.55;p.x=abs(p.x);
      float d=(p.y+p.x>1.)?length(p-vec2(.25,.75))-.35355:sqrt(min(dot(p-vec2(0.,1.),p-vec2(0.,1.)),dot(p-.5*max(p.x+p.y,0.),p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);
      float a=1.-smoothstep(-.04,.04,d);if(a<.02)discard;vec3 col=vD.w>1.5?vec3(.2,.86,.74):mix(vec3(1.,.31,.53),vec3(1.,.72,.82),vD.w);col=mix(col,vec3(1.),smoothstep(.0,-.5,d)*.25);gl_FragColor=vec4(col,a*vD.y);
      #include <colorspace_fragment>
    }`}));Zo.frustumCulled=!1,Zo.renderOrder=15,e.add(Zo);function Jn(c,M=10,S=.25,b=.7,H=0){for(let J=0;J<M&&Mr.length<Ma;J++)Mr.push({x:c.x+(o()-.5)*S,y:c.y+(o()-.5)*S*.5,z:c.z+(o()-.5)*S,vx:(o()-.5)*.5,vy:b*(.6+o()*.8),vz:(o()-.5)*.3,t:0,life:1.4+o()*1.2,s:.09+o()*.1,r:(o()-.5)*.8,w:H?2:o()})}let Dh=120,Sr=new Wi(new ls(.035,8),new Vt({side:hi,roughness:.7}),Dh),Uh=[],np=["#FFB3CF","#FFFFFF","#FF7FAE","#FFD166","#7BE3D2"].map(Dt);for(let c=0;c<Dh;c++)Uh.push({x:(o()-.5)*6,y:o()*3.8,z:-2.6+o()*2.6,r:o()*Lt,w:.6+o()*1.4}),Sr.setColorAt(c,np[c%5]);Sr.frustumCulled=!1,e.add(Sr);let ip=(()=>{let c=[[m(.007,.007,.3,6),"#4FAE72",Me(0,0,0)],[f(.03,8),"#5FBF7E",Me(.045,-.03,0,1.5,.28,.8,.5)],[f(.03,8),"#5FBF7E",Me(-.04,.03,0,1.4,.28,.8,-.6)],[new Mn(.034,.05,8),"#4FAE72",Me(0,.15,0,1,-1,1)],[f(.05,12),"#E8336F",Me(0,.2,0,1,.95,1)],[f(.03,10),"#B81F58",Me(0,.235,0)]];for(let M=0;M<5;M++){let S=M/5*Lt;c.push([f(.034,8),M%2?"#F2457F":"#FF6F9C",Me(Math.cos(S)*.034,.205,Math.sin(S)*.034,1,1.15,1)])}return Ae(c)})(),Nh=40,Kn=new Wi(ip,new Vt({vertexColors:!0,roughness:.55}),Nh),bs=[];Kn.count=0,Kn.frustumCulled=!1,Kn.castShadow=!0,e.add(Kn),d(Kn);function Oh(c=0){bs.length>=Nh&&bs.shift();let M=Wn(c*2.6+(o()-.5)*.8,-2.7,2.7),S=.16-o()*.34;bs.push({a:new T(M*.6+(o()-.5),-1.2,5.5),b:new T(M,.055,S),t:0,d:1+o()*.3,r:o()*Lt,done:0})}let Jo=()=>{let c=new pt,M=new _t(f(.05,14),new In({color:"#D8FFF7",toneMapped:!1}));c.add(M);let S=fe("#2BE8CC",.75,.9);return c.add(S),c.visible=!1,e.add(c),{m:c,h:S,core:M,fl:null}},Ko=[Jo(),Jo(),Jo()],Bh=(c,M)=>c.c.J.phone.getWorldPosition(M);function Sa(c,M,S=1.9,b=!1,H="#2BE8CC"){let J=Ko.find(ne=>!ne.fl)||Ko[0];J.h.material.color.set(H),J.fl={from:c,to:M,t:Sn?S:0,dur:S,done:!1,loop:b,a:new T,b:new T,wake:0,teal:H==="#2BE8CC"}}let yn=1,tn=1;function $o(){yn=gr.clientWidth||innerWidth,tn=gr.clientHeight||innerHeight,a.wide=yn>tn*.9;let c=Math.min(devicePixelRatio||1,Yd?1.6:2)*a.q;r.setPixelRatio(+ya.get("dpr")||c),r.setSize(yn,tn,!1),t.aspect=yn/tn,t.fov=a.wide?24:30,K.uAsp.value=tn/yn,K.uW.value=2*Math.max(1.2,tn/600)/tn,a.vo=null,a.wide&&!ya.get("nooff")&&t.setViewOffset(yn,tn,-yn*.16,0,yn,tn),a.intro&&(a.intro.t=1),t.updateProjectionMatrix(),Yo.uPx.value=r.getDrawingBufferSize(new ve).y/(2*Math.tan(t.fov*Ri/2))}function ws(){a.scene=a.want,a.since=-.05,en.forEach(c=>{c.vis0=void 0,c.snapP=1,a.scene&&(c.act=null)}),Ft.forEach(c=>c.kids.forEach(M=>{M.userData.s=0,M.visible=!1}))}let Er={sky:[new Je,new Je,new Je]},ut=new T,zh=new T,Ji=new gn,M0=new T(0,1,0),Ot={d:16,h:2,yaw:0,look:1.8,px:0,py:0},Qo=new T,el=new T,rp=new ve,kh=c=>Math.log(Math.tan(c*Ri/2)),sp=c=>c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2,Hh=(c,M,S,b,H)=>{Qo.set(M,S,c).project(t),el.set(b,H,c).project(t);let J=(Qo.x*.5+.5)*yn,ne=(.5-Qo.y*.5)*tn,_e=(el.x*.5+.5)*yn,He=(.5-el.y*.5)*tn,Fe=(_e-J)/(b-M),Ye=(He-ne)/(H-S);return{ax:Fe,ex:J-Fe*M,ay:Ye,fy:ne-Ye*S}};function ap(c,M,S){let b=a.intro,H=b.o,J=t.position.x,ne=t.position.y,_e=t.position.z,He=Ot.look;if(!b.c){let pn=t.view,nn=yn/2-(pn&&pn.enabled?pn.offsetX:0),Rs=tn/2-(pn&&pn.enabled?pn.offsetY:0),kn=H.K*(_e-H.ZC);b.c={x:H.XC+(nn-H.AX)/H.K,y:H.YC+(H.AY-Rs)/H.K,f:2*Math.atan(tn/2/kn)/Ri,f1:t.fov}}b.t=Math.min(1,b.t+(a.rdt||c)/b.dur);let Fe=b.e=sp(b.t),Ye=b.c;t.position.set(Et(Ye.x,J,Fe),Et(Ye.y,ne,Fe),_e),t.lookAt(Et(Ye.x,M,Fe),Et(Ye.y,He,Fe),S),t.fov=2*Math.atan(Math.exp(Et(kh(Ye.f),kh(Ye.f1),Fe)))/Ri,t.updateProjectionMatrix(),Yo.uPx.value=r.getDrawingBufferSize(rp).y/(2*Math.tan(t.fov*Ri/2)),Nn.uFlat.value=1-Ci((Fe-.7)/.3),t.updateMatrixWorld(),b.mc=Hh(H.ZC,-2.4,1,2.4,2.7),b.mv=Hh(H.ZV,-2.4,2.9,2.4,3.5)}let op=c=>c<=0?0:c>=1?1:1+2.2*Math.pow(c-1,3)+1.2*Math.pow(c-1,2),S0=0,Vh=0;function Gh(c){let M=Sn?0:1,S=a.t+=c;a.p=a.pT;let b=Wn(a.pT,0,Xo);Math.abs(b-a.want)>.56&&(a.want=Math.round(b));let H=0;a.since+=c,a.boot&&(a.want=Math.round(b),a.tr=null,a.want!==a.scene&&(ws(),a.since=99),a.open=a.engaged||a.want>=1?1:0,a.camSnap=1,a.gotP&&bn.documentElement.classList.contains("is-loaded")&&++a.bootN>3&&(a.boot=!1));let J=a.engaged||a.want>=1?1:0;if(a.want!==a.scene&&!a.tr&&(Sn||a.eo<.03?ws():J&&(a.tr={ph:0,t:0},ms("stage:curtain",{to:a.want}))),a.tr){let N=a.tr;N.t+=c,N.ph===0?(H=Ci(N.t/.42),N.t>=.42&&(ws(),N.ph=1,N.t=0)):N.ph===1?(H=1,N.t>=.16&&(a.want!==a.scene&&ws(),N.ph=2,N.t=0)):(H=1-Ci(N.t/.62),N.t>=.62&&(a.tr=null))}let ne=a.scene;a.sp=ne;let _e=Math.min(ne,Xo-1),He=ne-_e,Fe=gs[_e],Ye=gs[_e+1],pn=He,nn=He,Rs=0,kn=0,hp=a.eo;a.open=Sn?J:En(a.open,J,J?1.5:2.4,c);let br=1-Ci(a.open),ba=Ci(a.open)*(1-H);a.eo=ba,a.openV=En(a.openV,(ba-hp)/Math.max(c,.001),6,c),Nn.uOpen.value=ba,Nn.uT.value=S*M,Nn.uVel.value=Wn(a.openV*.6,-1,1);let Ii=1-ba;Mt.visible=br>.01,Mt.position.y=-Ci((1-br)*2.4)*3.2,Be.rotation.z=Math.sin(S*.6)*.03*M,Mt.visible&&(Q.forEach(N=>{let xe=S*N.sp+N.ph,Ze=Math.sin(xe*.23)>.86?Math.sin(xe*1.1)*.35:0;le.setFromEuler(Ji.set(Math.sin(xe*.7)*.02*M,(N.yaw+Ze)*M,(N.lean+Math.sin(xe*.5)*.035)*M)),j.compose(oe.set(N.x,N.y+Math.sin(xe)*.012*M,N.z),le,ae.setScalar(N.s)),Ee.setMatrixAt(N.i,j),Se.setMatrixAt(N.i,j),Oe[N.v].setMatrixAt(N.hi,j)}),ae.set(1,1,1),le.identity(),Ee.instanceMatrix.needsUpdate=Se.instanceMatrix.needsUpdate=!0,Oe.forEach(N=>{N.instanceMatrix.needsUpdate=!0}));for(let N=0;N<3;N++)Er.sky[N].copy(Fe.sky[N]).lerp(Ye.sky[N],nn);Qt.uTop.value.copy(Er.sky[0]),Qt.uMid.value.copy(Er.sky[1]),Qt.uBot.value.copy(Er.sky[2]);let Cs=Et(Fe.star,Ye.star,nn);Qt.uStar.value=Cs,Qt.uT.value=S,Qt.uSun.value.set(Et(Fe.sun[0],Ye.sun[0],nn),Et(Fe.sun[1],Ye.sun[1],nn)-kn*.5,Et(Fe.sun[2],Ye.sun[2],nn)),Qt.uSunC.value.copy(Fe.sun[3]).lerp(Ye.sun[3],nn),Qt.uDim.value=1-kn*.55;let Yh=Math.max(Et(Fe.lit,Ye.lit,nn),kn*.9);n.color.copy(Fe.key[0]).lerp(Ye.key[0],nn),n.intensity=Et(Fe.key[1],Ye.key[1],nn)*(1-kn*.62),i.intensity=(.62-Cs*.2)*(1-kn*.45),i.color.copy(Er.sky[1]).lerp(Wh,.55),e.environmentIntensity=(.55-.22*Cs)*(1-kn*.4),s.intensity=.7-.3*Cs,r.toneMappingExposure=Et(Fe.exp,Ye.exp,nn),K.uInk.value.copy(Fe.ink).lerp(Ye.ink,nn),dt.uTint.value.copy(Er.sky[2]).lerp(Wh,.6).multiplyScalar(1-Cs*.28),dt.uRot.value=0,pe.forEach(N=>{N.m.emissiveIntensity=N.base*Et(N.day,1,Yh)}),Pe.forEach(N=>{N.intensity=Yh*5*N.userData.k}),Vh+=c*(a.cue==="green"?9:4.5),a.sig=En(a.sig,a.cue==="green"?1:0,5,c);for(let N=0;N<Y;N++){let xe=Sn||((N-Math.floor(Vh))%4+4)%4<2?1:.25;Ne.copy(it).lerp(Ve,xe).lerp(st,a.sig*xe),ue.setColorAt(N,Ne)}ue.instanceColor.needsUpdate=!0;let up=a.cue==="red"?[1,0,0]:a.cue==="amber"?[0,1,0]:a.cue==="green"?[0,0,1]:[0,0,Ii>.5||ne<.5?(.35+.65*(.5+.5*Math.sin(S*3.2)))*(a.cue==="off"?0:1):0];for(let N=0;N<3;N++)a.cueK[N]=En(a.cueK[N],up[N],9,c),De[N].emissiveIntensity=.08+a.cueK[N]*2.6,je[N].material.opacity=a.cueK[N]*.7,je[N+3].material.opacity=a.cueK[N]*.8;Nn.uGlow.value.set(Ph).multiplyScalar(a.cueK[2]*Ii*.1),Ft.forEach((N,xe)=>{let Ze=Math.abs(ne-xe);N.kids.forEach(It=>{let bt=It.userData,An=bt.n,Di=Ze<.5?Wn(a.since*2.4-An*.05+(a.since>50?9:0)):0;bt.need==="engaged"&&(Di*=a.engaged?1:0),bt.s=Sn?Di:Ze<.5?En(bt.s||0,Di,9,c):0;let Rn=bt.s;if(It.visible=Rn>.003&&!a.solo,!It.visible)return;let Is=op(Rn),Ki=Math.sin(S*1.1+bt.ph)*M;bt.from==="T"?(It.position.set(bt.x,bt.y+(1-Is)*5.2,bt.z),It.rotation.z=Ki*.012+(1-Rn)*Math.sin(bt.ph)*.12,It.position.x+=Ki*.012):bt.from==="L"||bt.from==="R"?It.position.set(bt.x+(bt.from==="L"?-1:1)*(1-Is)*4.6,bt.y,bt.z):(It.position.set(bt.x,bt.y,bt.z),It.scale.set(1,Math.max(Is,.001),1),It.rotation.x=(1-Rn)*-.5)})}),en.forEach(N=>N.c.u.uPal.value.forEach((xe,Ze)=>xe.copy(N.c.base[Ze]))),_0.forEach(N=>{let xe=Wn((.5-Math.abs(ne-N[0]))*14+.5);xe>0&&(N[1]==="em"?gt:St).c.u.uPal.value[N[2]].lerp(N[3],xe)}),en.forEach(N=>{let xe=Pt(N),Ze=Fe[xe],It=Ye[xe],bt=qo[N.tag],An=ne<.5&&N.act&&Jd[xe]&&Jd[xe][N.act],Di=He<.5?Ze:It,Rn=a.over&&a.over[xe],Is=Rn?bt[Rn[0]]:An?bt[An[0]]:bt[Di.pose];v0(N.pose,Is,Sn||N.snapP?1:1-Math.exp(-(An?7:9)*c),N.pose);let Ki=ne>7.5?1:ne>6.5?2:0;if(N.wearK!==Ki&&(N.wearK!==void 0&&N.vis>.5&&!Sn&&(N.c.J.head.getWorldPosition(ut),Jn(ut,12,.6,.9)),N.wearK=Ki,N.c.wear("wed",Ki===1&&N!==an),N.c.wear("old",Ki===2)),N.acc){let $i=Math.round(ne);N.accK!==$i&&(N.accK!==void 0&&N.vis>.5&&!Sn&&N.acc.some(Us=>Us.scenes.includes($i)!==Us.g.visible)&&(N.c.J.head.getWorldPosition(ut),Jn(ut,10,.5,.8)),N.accK=$i,N.acc.forEach(Us=>{Us.g.visible=Us.scenes.includes($i)}))}N.hop=Math.max(0,N.hop-c*2.2);let mp=Math.sin(N.hop*Math.PI)*.16*(N.hop>0?1:0),fp=Math.sin(S*1.7+(N===gt?1.3:0))*.004;N.c.pose(N.pose),N.c.J.torso.position.y=N.c.J.torso.userData.rest.y+N.pose.y+fp;let eu=N.c.J.head;Ji.set(a.ptr.y*-.1,a.ptr.x*.18,0),eu.quaternion.multiply(Te.setFromEuler(Ji));let ol=Et(Ze.x,It.x,pn)*(a.wide?1:.86),ll=Et(Ze.z,It.z,pn),cl=Et(Ze.ry,It.ry,pn),tu=Et(Ze.gone||0,It.gone||0,pn);N===St&&ne<.5&&(ol=y0[a.step]*(a.wide?1:.86)+(N.act==="back"?.16:0),ll=Et(-.75,-.55,a.step/3),cl=Et(-34,-52,a.step/3));let nu=0,hl=-1.05,iu=Math.cos(nu),ru=Math.sin(nu),su=ol*iu-(ll-hl)*ru,au=ol*ru+(ll-hl)*iu+hl,Ds=N.vis0===void 0;N.vis0=1,N.snapP=0,N.x=Ds||Sn?su:En(N.x,su,9,c),N.z=Ds||Sn?au:En(N.z,au,9,c),N.vis=Ds?1-tu:En(N.vis,1-tu,8,c),N.ry=Ds?cl:En(N.ry,cl,9,c),N.c.root.position.set(N.x,mp,N.z),N.c.root.rotation.set(0,N.ry*Ri,0),N.c.root.scale.setScalar(Math.max(N.vis,1e-4)),N.c.root.visible=N.vis>.02&&(!a.solo||a.solo===xe);let wa=Rn?Rn[1]:An?An[1]:Di.face;N.faceN!==wa&&(N.faceN=wa,N.c.setFace(wa),Ds&&N.c.snapFace()),N.c.goal.gx=Wn(a.ptr.x*1.4-N.ry/70,-1,1)*(_a[wa].heart?0:1),N.c.goal.gy=Wn(-a.ptr.y,-1,1)*.8;let gp=Rn?Rn[3]:An?/send|oops|wait|got|read|type|cold/.test(N.act):Di.phone;if(N.c.J.phone.visible=!!gp&&N.vis>.5,N.c.J.phone.visible){let $i=N.tag==="em"?1:-1;N.c.J.phone.rotation.set(-1.75,$i*.35,0),N.c.J.phone.position.copy(N.c.J.phone.userData.rest).add(ut.set($i*-.012,-.016,.03))}N.c.J.hairBack&&(N.hairV+=(-N.hairA*60-N.hairV*9+(Math.sin(S*1.3)*.2+Rs*2)*3)*c,N.hairA=Wn(N.hairA+N.hairV*c,-.5,.5),N.c.J.hairBack.rotation.x=N.hairA*.5+Math.max(0,-N.pose.head[0])*Ri*.6),N.c.update(c,!!Sn);let wr=Rn?Rn[2]||"":An?An[2]||"":Di.bub,ou=wr&&N.vis>.6&&Ii<.4?1:0;wr&&N.bubble!==wr&&(N.bubble=wr,N.sp.material.map=tp(wr),N.sp.material.needsUpdate=!0),N.bubT=En(N.bubT,ou,9,c);let lu=N.bubT*(1+Math.sin(N.bubT*Math.PI)*.18),Ta=N.sp.material.map?N.sp.material.map.userData.k:1;eu.getWorldPosition(ut),N.sp.position.set(ut.x+(N===gt?-.12:.1)*(Ta>1?3.4:1),ut.y+.5+Math.sin(S*2+N.x)*.012,ut.z+.12),N.sp.scale.set(.56*lu*Ta*(Ta>1?.8:1),.35*lu*(Ta>1?.8:1),1),wr==="heart"&&ou&&o()<c*1.4&&Jn(ut.set(ut.x,ut.y+.5,ut.z),1,.2,.5)}),Tn.visible=(ne===6||ne===0&&St.act==="ask")&&St.vis>.5,Tn.visible&&(Bh(St,ut),Tn.position.set(ut.x-.02,ut.y+.05,ut.z+.02));let Zh=Fe.spot,Jh=Ye.spot,rl=(Et(Zh[0],Jh[0],nn)+kn*.35)*(1-Ii);[gt,Math.abs(ne-3)<.5?an:St].forEach((N,xe)=>{let Ze=ze[xe],It=N.vis>.5?1:0;Ze.x=En(Ze.x,N.x,5,c),Ze.z=En(Ze.z,N.z,5,c),ut.set(Ze.x,0,Ze.z).sub(Ze.src);let bt=ut.length();Ze.m.position.copy(Ze.src),Ze.m.quaternion.setFromUnitVectors(oe.set(0,-1,0),ut.normalize()),Ze.m.scale.set(1.15,bt,1.15);let An=Ze.m.material.uniforms.uC.value.copy(Zh[1]).lerp(Jh[1],nn);ne<.5&&xe===1&&An.lerp(lp,a.sig*.8),Ze.m.material.uniforms.uA.value=rl*It*.42,Ze.pool.position.set(Ze.x,.012,Ze.z),Ze.pool.material.opacity=rl*It*.55,Ze.pool.material.color.copy(An)}),at.material.opacity=(.25+rl*.5)*(1-Ii),We.forEach((N,xe)=>{Qe[xe*3]=N.x+Math.sin(S*.3*N.w+xe)*.3,Qe[xe*3+1]=(N.y+S*.05*N.w)%3.6,Qe[xe*3+2]=N.z+Math.cos(S*.25*N.w+xe)*.2}),$e.attributes.position.needsUpdate=!0;let Fs=N=>ne===N&&Ii<.2;a.loopT=(a.loopT||0)-c,a.loopT<0&&M&&(a.loopT=1.9,Fs(4)&&(Sa(a.flip?St:gt,a.flip?gt:St,1.6,!0,a.flip?"#FFD27A":"#2BE8CC"),a.flip=!a.flip),Fs(2)&&Sa(gt,St,2.4,!0),(Fs(6)||Fs(7)||Fs(8))&&(St.c.J.head.getWorldPosition(ut),gt.c.J.head.getWorldPosition(zh),Jn(ut.lerp(zh,.5).add(be.set(0,.35,0)),3,.5,.6))),Ko.forEach(N=>{let xe=N.fl;if(!xe){N.m.visible=!1;return}xe.t+=c;let Ze=Wn(xe.t/xe.dur),It=Ze*Ze*(3-2*Ze);xe.to.c.J.head.getWorldPosition(xe.b),xe.b.y+=.42,(Ze<.08||!xe.set)&&(Bh(xe.from,xe.a),xe.set=1);let bt=Math.sin(Math.PI*It)**.7;ut.lerpVectors(xe.a,xe.b,It),ut.y+=bt*.7+Math.sin(It*9)*.03,ut.z+=bt*.2,N.m.visible=xe.from.vis>.5&&xe.to.vis>.5&&Ii<.5,N.m.position.copy(ut),N.h.scale.setScalar(.6+Math.sin(xe.t*14)*.08),xe.wake-=c,xe.wake<0&&Ze<1&&(xe.wake=.07,Jn(ut,1,.04,.1,xe.teal)),Ze>=1&&!xe.done&&(xe.done=!0,Jn(ut,6,.2,.6,xe.teal),xe.loop||ms("stage:arrive",{from:xe.from===gt?"g":"b"}),N.fl=null,N.m.visible=!1)});for(let N=Mr.length-1;N>=0;N--){let xe=Mr[N];if(xe.t+=c,xe.t>xe.life){Mr.splice(N,1);continue}xe.x+=xe.vx*c,xe.y+=xe.vy*c,xe.z+=xe.vz*c,xe.vy*=1-.6*c,xe.vx+=Math.sin(xe.t*5+xe.w*9)*.3*c}for(let N=0;N<Ma;N++){let xe=Mr[N];if(xe){let Ze=xe.t/xe.life;Es[N*3]=xe.x,Es[N*3+1]=xe.y,Es[N*3+2]=xe.z,Zi[N*4]=xe.s*Math.min(1,Ze*6),Zi[N*4+1]=1-Ci((Ze-.6)/.4),Zi[N*4+2]=xe.r+Math.sin(xe.t*3)*.3,Zi[N*4+3]=xe.w}else Zi[N*4]=0,Zi[N*4+1]=0,Es[N*3+1]=-99}Ss.attributes.position.needsUpdate=Ss.attributes.aD.needsUpdate=!0;let Kh=Math.max(Ci(1-Math.abs(ne-6)*2.4),Ci((ne-7.6)/.3))*(1-Ii);Uh.forEach((N,xe)=>{N.y-=c*(.35+N.w*.12)*M,N.y<0&&(N.y=3.8,N.x=(o()-.5)*6),oe.set(N.x+Math.sin(S*N.w+xe)*.25,N.y,N.z),Ji.set(S*N.w+xe,S*N.w*.7,N.r),Sr.setMatrixAt(xe,j.compose(oe,le.setFromEuler(Ji),ae.setScalar(Math.max(Kh,1e-4))))}),Sr.instanceMatrix.needsUpdate=!0,Sr.visible=Kh>.01&&!a.solo,ae.set(1,1,1),bs.forEach((N,xe)=>{N.t=Math.min(N.t+c/N.d,1);let Ze=N.t,It=Et(N.a.y,N.b.y,Ze)+Math.sin(Math.PI*Ze)*2.6;oe.lerpVectors(N.a,N.b,Ze).setY(It),le.setFromEuler(Ji.set(Math.PI/2-.12+(1-Ze)*7,N.r+(1-Ze)*3,0,"YXZ")),N.t>=1&&!N.done&&(N.done=1,Jn(oe,4,.2,.5)),Kn.setMatrixAt(xe,j.compose(oe,le,ae))}),Ji.order="XYZ",Kn.count=ne===Xo?bs.length:0,Kn.instanceMatrix.needsUpdate=!0,Kn.children[0]&&(Kn.children[0].count=Kn.count);let Ps=a.camO||(He?Ye.cam:Fe.cam),dp=a.wide?1:ne===0&&!a.camO?1.38:1.72,pp=br*(a.wide?1.2:6),Ls=Sn||a.camSnap?1:1-Math.exp(-3.4*c);a.camSnap=0,Ot.d+=(Ps[0]*dp+pp-Ot.d)*Ls,Ot.h+=(Ps[1]+br*(a.wide?.15:.5)-Ot.h)*Ls,Ot.yaw+=(Ps[2]*(1-br)-Ot.yaw)*Ls,Ot.look+=(Ps[3]+br*(a.wide?.1:.45)-Ot.look)*Ls,a.tx+=((a.wide&&ne===0&&!a.camO?-.5:0)+(Ps[4]||0)-a.tx)*Ls,!a.wide&&a.vo===null&&(a.vo=.2,t.setViewOffset(yn,tn,0,tn*.2,yn,tn),t.updateProjectionMatrix());let $h=a.ptr.has&&!a.intro;Ot.px=En(Ot.px,$h?a.ptr.x:0,2.2,c),Ot.py=En(Ot.py,$h?a.ptr.y:0,2.2,c);let Qh=(Ot.yaw+Ot.px*2.6)*Ri,sl=-.7,al=a.tx;t.position.set(al+Math.sin(Qh)*Ot.d,Ot.h+Ot.py*-.14,sl+Math.cos(Qh)*Ot.d),t.lookAt(al,Ot.look,sl),a.intro&&ap(c,al,sl)}let Wh=Dt("#FFFFFF"),lp=Dt("#7BF0DD"),tl=new Oo,nl=new ve,Ea=new Ln,cp=c=>!!(c.target&&c.target.closest&&c.target.closest("[data-stage]")&&!c.target.closest("a,button,input,textarea,label,summary,[data-nostage]"));addEventListener("pointermove",c=>{a.ptr.x=c.clientX/yn*2-1,a.ptr.y=c.clientY/tn*2-1,a.ptr.has=c.pointerType!=="touch"},{passive:!0}),addEventListener("click",c=>{if(a.paused||!cp(c))return;if(a.open<.5&&!a.engaged){a.engaged=1,ms("stage:tap",{open:1});return}let M=gr.getBoundingClientRect();if(nl.set((c.clientX-M.left)/M.width*2-1,-((c.clientY-M.top)/M.height*2-1)),a.sp>7.5){Oh(nl.x-(a.wide?.4:0)),ms("stage:tap",{rose:1});return}tl.setFromCamera(nl,t);let S=null;en.forEach(b=>{b.vis<.5||(b.c.J.head.getWorldPosition(Ea.center),Ea.center.y-=.12,Ea.radius=.34,tl.ray.intersectsSphere(Ea)&&(S=b))}),S?(S.hop=1,S.c.setFace(S.taps>3?"wink":S===gt?"shy":"joy"),S.faceN="",S.taps=(S.taps||0)+1,S.c.J.head.getWorldPosition(ut),Jn(ut.add(be.set(0,.3,0)),8,.3,.8),setTimeout(()=>{S.faceN=""},1100),ms("stage:tap",{who:S.tag})):(tl.ray.at(Ot.d,ut),Jn(ut,3,.1,.5),ms("stage:tap",{}))});function Xh(){let c=a.intro;!c||!c.mc||(c.o.frame(c.mc,c.mv,c.t,c.e),c.t>=1&&(a.intro=null,Nn.uFlat.value=0,t.fov=c.c.f1,t.updateProjectionMatrix(),c.o.done()))}let Ts=performance.now(),As=0,il=!1;function jh(c){requestAnimationFrame(jh);let M=Math.min((c-Ts)/1e3,.05),S=Math.min((c-Ts)/1e3,.25);Ts=c,!(a.paused||a.hidden)&&(a.rdt=S,Gh(M),a.rdt=0,r.render(e,t),a.frames++,Xh(),!il&&a.frames>2&&(il=!0,Kd.classList.add("stage-on"),dispatchEvent(new Event("world-ready"))),a.frames>60&&!ya.get("dpr")&&(As=M>.036?As+1:Math.max(0,As-1),As>70&&a.lvl<3&&(As=0,a.lvl++,a.lvl===1?(n.shadow.mapSize.setScalar(1024),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null),n.shadow.radius=3):a.lvl===2?(n.castShadow=!1,Pe.forEach(b=>{b.visible=!1})):(a.q=(devicePixelRatio||1)>1.4?.75:.9,$o()))))}bn.addEventListener("visibilitychange",()=>{a.hidden=bn.hidden,Ts=performance.now()}),addEventListener("resize",$o),$o();let qh=()=>{_r();let c=Z([["GIẢI MÃ ĐÀN ÔNG",800,88,W,"#C2255C"]],3.1,.5,null,"#C2255C",84,1024);k.material.map=c.map,k.material.needsUpdate=!0};qh(),bn.fonts&&bn.fonts.ready&&bn.fonts.ready.then(()=>{qh();for(let c in Ms)delete Ms[c];en.forEach(c=>{c.bubble=""})}),ya.get("open")&&(a.engaged=1),window.WORLD={progress(c){a.pT=c,a.gotP=1},pause(c){a.paused=!!c,Ts=performance.now()},intro(c){return!il||Sn||a.intro||a.paused||a.want>=1||a.engaged||a.open>.02?!1:(a.intro={o:c,t:0,dur:c.dur||2.3},Ot.px=Ot.py=0,Nn.uFlat.value=1,a.camSnap=1,gr.style.transition="none",gr.style.opacity="1",!0)},engage(){a.engaged=1},cue(c){a.cue=c||"idle",c==="green"&&(St.c.J.head.getWorldPosition(ut),Jn(ut.add(be.set(0,.4,0)),10,.5,.8,1))},step(c){a.step=Wn(c|0,0,3)},pose(c,M){a.engaged=1;let S=c==="g"?gt:St;S.act=M||null,(M==="happy"||M==="ask")&&(S.hop=1)},fly(c){a.engaged=1,c==="g"?Sa(gt,St):Sa(St,gt,1.9,!1,"#FFD27A")},cheer(){gt.c.J.head.getWorldPosition(ut),Jn(ut.add(be.set(.5,.3,0)),44,2.2,1.1)},rose(c){Oh(c||0)},debug:{S:a,cast:en,SC:gs,warp(c){for(let M=0,S=Math.round(c*30);M<S;M++)Gh(1/30);r.render(e,t),Xh()},jump(c){a.pT=c,a.want=Math.round(Wn(c,0,Xo)),a.tr=null,ws(),a.since=99,a.camSnap=1},over(c){a.over=c},solo(c){a.solo=c,e.background=null,r.setClearColor(0,0);let M=new Set(en.map(S=>S.c.root));M.add(Tn),e.children.forEach(S=>{!S.isLight&&!M.has(S)&&(S.visible=!1)})},cam(c){a.camO=c,a.camSnap=1}}},requestAnimationFrame(jh)}gr?x0():jo();})();

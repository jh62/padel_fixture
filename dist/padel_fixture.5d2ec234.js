let t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;class r{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,s=this.t;if(e&&void 0===t){let e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}}let a=(t,...e)=>new r(1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]),t,s),l=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e,i="";for(let e of t.cssRules)i+=e.cssText;return new r("string"==typeof(e=i)?e:e+"",void 0,s)})(t):t,{is:o,defineProperty:n,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:c,getPrototypeOf:p}=Object,u=globalThis,m=u.trustedTypes,b=m?m.emptyScript:"",f=u.reactiveElementPolyfillSupport,g={toAttribute(t,e){switch(e){case Boolean:t=t?b:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},y=(t,e)=>!o(t,e),$={attribute:!0,type:String,converter:g,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;class v extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&n(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){let a=i?.call(this);r?.call(this,e),this.requestUpdate(t,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty("elementProperties"))return;let t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty("finalized"))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty("properties")){let t=this.properties;for(let e of[...h(t),...c(t)])this.createProperty(e,t[e])}let t=this[Symbol.metadata];if(null!==t){let e=litPropertyMetadata.get(t);if(void 0!==e)for(let[t,s]of e)this.elementProperties.set(t,s)}for(let[t,e]of(this._$Eh=new Map,this.elementProperties)){let s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t))for(let s of new Set(t.flat(1/0).reverse()))e.unshift(l(s));else void 0!==t&&e.push(l(t));return e}static _$Eu(t,e){let s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map;for(let e of this.constructor.elementProperties.keys())this.hasOwnProperty(e)&&(t.set(e,this[e]),delete this[e]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let e of i){let i=document.createElement("style"),r=t.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){let r=(void 0!==s.converter?.toAttribute?s.converter:g).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){let t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:g;this._$Em=i;let a=r.fromAttribute(e,t.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){let a=this.constructor;if(!1===i&&(r=this[t]),!(((s??=a.getPropertyOptions(t)).hasChanged??y)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==r||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[e,s]of t){let{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1,e=this._$AL;try{(t=this.shouldUpdate(e))?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}}v.elementStyles=[],v.shadowRootOptions={mode:"open"},v.elementProperties=new Map,v.finalized=new Map,f?.({ReactiveElement:v}),(u.reactiveElementVersions??=[]).push("2.1.2");let _=globalThis,A=t=>t,w=_.trustedTypes,E=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,x="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+P,C=`<${S}>`,M=document,N=()=>M.createComment(""),R=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,O="[ 	\n\f\r]",T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k=/-->/g,j=/>/g,D=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,B=/"/g,L=/^(?:script|style|textarea|title)$/i,I=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),z=I(1),q=(I(2),I(3),Symbol.for("lit-noChange")),V=Symbol.for("lit-nothing"),J=new WeakMap,W=M.createTreeWalker(M,129);function G(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}class F{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,a=0,l=t.length-1,o=this.parts,[n,d]=((t,e)=>{let s=t.length-1,i=[],r,a=2===e?"<svg>":3===e?"<math>":"",l=T;for(let e=0;e<s;e++){let s=t[e],o,n,d=-1,h=0;for(;h<s.length&&(l.lastIndex=h,null!==(n=l.exec(s)));)h=l.lastIndex,l===T?"!--"===n[1]?l=k:void 0!==n[1]?l=j:void 0!==n[2]?(L.test(n[2])&&(r=RegExp("</"+n[2],"g")),l=D):void 0!==n[3]&&(l=D):l===D?">"===n[0]?(l=r??T,d=-1):void 0===n[1]?d=-2:(d=l.lastIndex-n[2].length,o=n[1],l=void 0===n[3]?D:'"'===n[3]?B:H):l===B||l===H?l=D:l===k||l===j?l=T:(l=D,r=void 0);let c=l===D&&t[e+1].startsWith("/>")?" ":"";a+=l===T?s+C:d>=0?(i.push(o),s.slice(0,d)+x+s.slice(d)+P+c):s+P+(-2===d?e:c)}return[G(t,a+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]})(t,e);if(this.el=F.createElement(n,s),W.currentNode=this.el.content,2===e||3===e){let t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=W.nextNode())&&o.length<l;){if(1===i.nodeType){if(i.hasAttributes())for(let t of i.getAttributeNames())if(t.endsWith(x)){let e=d[a++],s=i.getAttribute(t).split(P),l=/([.?@])?(.*)/.exec(e);o.push({type:1,index:r,name:l[2],strings:s,ctor:"."===l[1]?Y:"?"===l[1]?tt:"@"===l[1]?te:X}),i.removeAttribute(t)}else t.startsWith(P)&&(o.push({type:6,index:r}),i.removeAttribute(t));if(L.test(i.tagName)){let t=i.textContent.split(P),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],N()),W.nextNode(),o.push({type:2,index:++r});i.append(t[e],N())}}}else if(8===i.nodeType)if(i.data===S)o.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(P,t+1));)o.push({type:7,index:r}),t+=P.length-1}r++}}static createElement(t,e){let s=M.createElement("template");return s.innerHTML=t,s}}function K(t,e,s=t,i){if(e===q)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl,a=R(e)?void 0:e._$litDirective$;return r?.constructor!==a&&(r?._$AO?.(!1),void 0===a?r=void 0:(r=new a(t))._$AT(t,s,i),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=K(t,r._$AS(t,e.values),r,i)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??M).importNode(e,!0);W.currentNode=i;let r=W.nextNode(),a=0,l=0,o=s[0];for(;void 0!==o;){if(a===o.index){let e;2===o.type?e=new Q(r,r.nextSibling,this,t):1===o.type?e=new o.ctor(r,o.name,o.strings,this,t):6===o.type&&(e=new ts(r,this,t)),this._$AV.push(e),o=s[++l]}a!==o?.index&&(r=W.nextNode(),a++)}return W.currentNode=M,i}p(t){let e=0;for(let s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){let s;R(t=K(this,t,e))?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):U(s=t)||"function"==typeof s?.[Symbol.iterator]?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&R(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=F.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let t=new Z(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=J.get(t.strings);return void 0===e&&J.set(t.strings,e=new F(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new Q(this.O(N()),this.O(N()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=V}_$AI(t,e=this,s,i){let r=this.strings,a=!1;if(void 0===r)(a=!R(t=K(this,t,e,0))||t!==this._$AH&&t!==q)&&(this._$AH=t);else{let i,l,o=t;for(t=r[0],i=0;i<r.length-1;i++)(l=K(this,o[s+i],e,i))===q&&(l=this._$AH[i]),a||=!R(l)||l!==this._$AH[i],l===V?t=V:t!==V&&(t+=(l??"")+r[i+1]),this._$AH[i]=l}a&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Y extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class tt extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class te extends X{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??V)===q)return;let s=this._$AH,i=t===V&&s!==V||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==V&&(s===V||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ts{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}let ti=_.litHtmlPolyfillSupport;ti?.(F,Q),(_.litHtmlVersions??=[]).push("3.3.3");let tr=globalThis;class ta extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{let i=s?.renderBefore??e,r=i._$litPart$;if(void 0===r){let t=s?.renderBefore??null;i._$litPart$=r=new Q(e.insertBefore(N(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}ta._$litElement$=!0,ta.finalized=!0,tr.litElementHydrateSupport?.({LitElement:ta});let tl=tr.litElementPolyfillSupport;tl?.({LitElement:ta}),(tr.litElementVersions??=[]).push("4.2.2");let to="players";function tn(t){localStorage.setItem(to,JSON.stringify(t))}customElements.define("home-page",class extends ta{static properties={courts:{type:Number},matches:{state:!0},players:{state:!0},newPlayerName:{state:!0},newPlayerLevel:{type:Number},editingPlayerId:{state:!0},editPlayerName:{state:!0},editPlayerLevel:{type:Number},playerToDelete:{state:!0}};constructor(){super(),this.courts=1,this.matches=[],this.players=JSON.parse(localStorage.getItem(to)??"[]").map(t=>({...t,level:Math.max(1,Math.min(9,Number(t.level)||9))})),this.newPlayerName="",this.newPlayerLevel=5,this.editingPlayerId=null,this.editPlayerName="",this.editPlayerLevel=5,this.playerToDelete=null}createRenderRoot(){return this}capitalize(t){return t.toLowerCase().trim().split(" ").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}addPlayer(){if(!this.newPlayerName.trim())return;let t={id:Date.now().toString(36)+Math.random().toString(36).slice(2),name:this.capitalize(this.newPlayerName),level:Math.max(1,Math.min(9,this.newPlayerLevel)),selected:!0};this.players=[...this.players,t],tn(this.players),this.newPlayerName="",this.newPlayerLevel=5}togglePlayer(t){this.players=this.players.map(e=>e.id===t?{...e,selected:!e.selected}:e),tn(this.players)}openEditModal(t){this.editingPlayerId=t.id,this.editPlayerName=t.name,this.editPlayerLevel=t.level,this.querySelector("#edit-dialog").showModal()}closeEditModal(){this.editingPlayerId=null,this.querySelector("#edit-dialog").close()}saveEditedPlayer(){this.editPlayerName.trim()&&(this.players=this.players.map(t=>t.id===this.editingPlayerId?{...t,name:this.capitalize(this.editPlayerName),level:Math.max(1,Math.min(9,this.editPlayerLevel))}:t),tn(this.players),this.closeEditModal())}confirmDeletePlayer(t){this.playerToDelete=t,this.querySelector("#delete-dialog").showModal()}closeDeleteModal(){this.playerToDelete=null,this.querySelector("#delete-dialog").close()}executeDeletePlayer(){this.playerToDelete&&(this.players=this.players.filter(t=>t.id!==this.playerToDelete.id),tn(this.players),this.editingPlayerId===this.playerToDelete.id&&this.closeEditModal(),this.closeDeleteModal())}generate(){let t=function(t,e,s=[]){var i,r;let a,l=Math.min(e,Math.floor(t.length/4));if(0===l)return[];let o=(i=t,r=s,a={},i.forEach(t=>{a[t.id]={played:0,rested:0,consecutiveRests:0,partners:{},opponents:{}}}),r.forEach(t=>{let e=new Set;t.forEach(t=>{let s=t.teamA.map(t=>t.id),i=t.teamB.map(t=>t.id);s.forEach(t=>e.add(t)),i.forEach(t=>e.add(t)),a[s[0]]&&a[s[1]]&&(a[s[0]].partners[s[1]]=(a[s[0]].partners[s[1]]||0)+1,a[s[1]].partners[s[0]]=(a[s[1]].partners[s[0]]||0)+1),a[i[0]]&&a[i[1]]&&(a[i[0]].partners[i[1]]=(a[i[0]].partners[i[1]]||0)+1,a[i[1]].partners[i[0]]=(a[i[1]].partners[i[0]]||0)+1),s.forEach(t=>{i.forEach(e=>{a[t]&&a[e]&&(a[t].opponents[e]=(a[t].opponents[e]||0)+1,a[e].opponents[t]=(a[e].opponents[t]||0)+1)})})}),i.forEach(t=>{e.has(t.id)?(a[t.id].played++,a[t.id].consecutiveRests=0):(a[t.id].rested++,a[t.id].consecutiveRests++)})}),a),n=null,d=1/0;for(let e=0;e<500;e++){let{matches:e,leftOut:s}=function(t,e,s){let i=4*e,r=[...t].sort((t,e)=>{let i=50*s[t.id].consecutiveRests-10*s[t.id].played+20*Math.random();return 50*s[e.id].consecutiveRests-10*s[e.id].played+20*Math.random()-i}),a=r.slice(0,i),l=r.slice(i),o=a.sort(()=>Math.random()-.5),n=[];for(let t=0;t<e;t++){let e=o.slice(4*t,4*t+4);n.push({court:t+1,teamA:[e[0],e[1]],teamB:[e[2],e[3]],strengthA:e[0].level+e[1].level,strengthB:e[2].level+e[3].level,completed:!1,scoreA:"",scoreB:""})}return{matches:n,leftOut:l}}(t,l,o),i=function(t,e,s){let i=0;for(let r of(e.forEach(t=>{s[t.id].consecutiveRests>=1&&(i+=2e3)}),t)){i+=15*Math.abs(r.strengthA-r.strengthB);let t=r.teamA[0].id,e=r.teamA[1].id,a=r.teamB[0].id,l=r.teamB[1].id;s[t].partners[e]&&(i+=200*s[t].partners[e]),s[a].partners[l]&&(i+=200*s[a].partners[l]);let o=[a,l];[t,e].forEach(t=>{o.forEach(e=>{s[t].opponents[e]&&(i+=50*s[t].opponents[e])})})}return i}(e,s,o);i<d&&(d=i,n=e)}return n}(this.players.filter(t=>t.selected),this.courts,this.matches);t&&t.length>0?this.matches=[...this.matches,t]:alert("No hay suficientes jugadores seleccionados para llenar las canchas.")}clearMatches(){this.matches=[]}updateScore(t,e,s,i){let r=[...this.matches];r[t][e][`score${s}`]=i,this.matches=r}toggleMatch(t,e){let s=[...this.matches];s[t][e].completed=!s[t][e].completed,this.matches=s}getLeaderboard(){let t={};return this.players.forEach(e=>{t[e.id]={name:e.name,wins:0}}),this.matches.forEach(e=>{e.forEach(e=>{let s=Number(e.scoreA)||0,i=Number(e.scoreB)||0;s>i?e.teamA.forEach(e=>{t[e.id]&&t[e.id].wins++}):i>s&&e.teamB.forEach(e=>{t[e.id]&&t[e.id].wins++})})}),Object.values(t).sort((t,e)=>e.wins-t.wins)}openResultsModal(){this.requestUpdate(),this.querySelector("#results-dialog").showModal()}closeResultsModal(){this.querySelector("#results-dialog").close()}render(){let t=this.players.filter(t=>t.selected).length,e=this.getLeaderboard();return z`
      <div class="container py-4 max-w-md mx-auto">
        <!-- Modal de Edición Nativo -->
        <dialog
          id="edit-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3
            class="h5 mb-3 font-weight-bold"
            title="Modificar datos del jugador">
            Editar Jugador
          </h3>
          <div class="mb-3">
            <label class="form-label small fw-bold">Nombre</label>
            <input
              type="text"
              class="form-control"
              title="Nuevo nombre del jugador"
              .value=${this.editPlayerName}
              @input=${t=>this.editPlayerName=t.target.value} />
          </div>
          <div class="mb-4">
            <label class="form-label small fw-bold">Categoría</label>
            <input
              type="number"
              class="form-control"
              min="1"
              max="9"
              title="Nueva categoría (1 a 9)"
              .value=${this.editPlayerLevel}
              @input=${t=>this.editPlayerLevel=Number(t.target.value)} />
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <button
              class="btn btn-outline-danger"
              title="Eliminar este jugador"
              @click=${()=>{let t=this.players.find(t=>t.id===this.editingPlayerId);t&&this.confirmDeletePlayer(t)}}>
              <i class="bi bi-trash"></i>
            </button>
            <div class="d-flex gap-2">
              <button
                class="btn btn-light"
                @click=${this.closeEditModal}
                title="Cancelar edición">
                Cancelar
              </button>
              <button
                class="btn btn-primary"
                @click=${this.saveEditedPlayer}
                title="Guardar cambios">
                Guardar
              </button>
            </div>
          </div>
        </dialog>

        <!-- Modal de Confirmación de Borrado Nativo -->
        <dialog
          id="delete-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-danger">
            Confirmar borrado
          </h3>
          <p class="mb-4">
            ¿Eliminar a <strong>${this.playerToDelete?.name}</strong> de la
            lista?
          </p>
          <div class="d-flex justify-content-end gap-2">
            <button
              class="btn btn-light"
              @click=${this.closeDeleteModal}
              title="Cancelar borrado">
              No, cancelar
            </button>
            <button
              class="btn btn-danger"
              @click=${this.executeDeletePlayer}
              title="Confirmar borrado">
              Sí, borrar
            </button>
          </div>
        </dialog>

        <!-- Modal de Resultados -->
        <dialog
          id="results-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-center">
            Resultados Individuales
          </h3>
          <div
            class="d-flex flex-column gap-2 mb-4 overflow-auto"
            style="max-height: 300px;">
            ${e.map((t,e)=>z`
                <div
                  class="d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <span class="font-weight-bold"
                    >${e+1}. ${t.name}</span
                  >
             

                  <span
                    class="badge bg-warning bg-opacity-25 text-warning-emphasis border border-warning fs-9">
                    ${t.wins} <i class="bi bi-trophy-fill me-1"></i>
                  </span>
                </div>
              `)}
          </div>
          <div class="d-flex justify-content-end">
            <button
              class="btn btn-primary"
              @click=${this.closeResultsModal}>
              Cerrar
            </button>
          </div>
        </dialog>

        <!-- Sección de Jugadores -->
        <div class="mb-4">
          <div
            class="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
            <h2
              class="h4 m-0 font-weight-bold"
              title="Administra los jugadores disponibles">
              Jugadores
            </h2>
            <span
              class="badge bg-primary fs-6"
              title="Jugadores activos para la generación">
              <i class="bi bi-people-fill me-1"></i>
              ${t}/${this.players.length} activos
            </span>
          </div>

          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              placeholder="Nombre"
              title="Nombre del jugador"
              .value=${this.newPlayerName}
              @input=${t=>this.newPlayerName=t.target.value} />
            <input
              type="number"
              class="form-control text-center"
              style="max-width: 80px;"
              min="1"
              max="9"
              title="Categoría: 1 (Profesional) a 9 (Inicial)"
              .value=${this.newPlayerLevel}
              @input=${t=>this.newPlayerLevel=Number(t.target.value)} />
            <button
              class="btn btn-primary font-weight-bold"
              type="button"
              title="Añadir jugador a la lista"
              @click=${this.addPlayer}>
              Añadir
            </button>
          </div>

          <div
            class="d-flex flex-column gap-2 overflow-auto"
            style="max-height: 200px;">
            ${this.players.map(t=>z`
                <label
                  class="list-group-item d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <div class="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      class="form-check-input m-0"
                      title="Incluir en el armado de partidos"
                      .checked=${t.selected}
                      @change=${()=>this.togglePlayer(t.id)} />
                    <span class="ms-2 font-weight-medium">
                      <i class="bi bi-person-fill text-secondary me-1"></i
                      >${t.name}
                    </span>
                  </div>
                  <div class="d-flex align-items-center gap-1">
                    <span
                      class="badge bg-secondary rounded-pill me-1"
                      title="Categoría del jugador">
                      <i class="bi bi-tag-fill me-1"></i>Cat. ${t.level}
                    </span>
                    <button
                      class="btn btn-sm btn-outline-secondary border-0 py-0 px-1"
                      title="Editar jugador"
                      @click=${e=>{e.preventDefault(),this.openEditModal(t)}}>
                      <i class="bi bi-pencil-square"></i>
                    </button>
                    <button
                      class="btn btn-sm btn-outline-danger border-0 py-0 px-1"
                      title="Borrar jugador"
                      @click=${e=>{e.preventDefault(),this.confirmDeletePlayer(t)}}>
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </label>
              `)}
          </div>
        </div>

        <!-- Sección de Configuración -->
        <div class="mb-4">
          <h2
            class="h4 pb-2 mb-3 border-bottom font-weight-bold"
            title="Opciones para generar los partidos">
            Canchas
          </h2>
          <div class="row g-2 align-items-center">
            <div class="col-auto">
              <label class="col-form-label fs-5">Cantidad 🟩:</label>
            </div>
            <div class="col-auto">
              <input
                type="number"
                class="form-control text-center fs-5"
                style="width: 80px;"
                min="1"
                title="Cantidad de canchas disponibles"
                .value=${this.courts}
                @input=${t=>this.courts=Number(t.target.value)} />
            </div>
            <div class="col d-flex gap-2">
              <button
                class="btn btn-success w-100 fw-bold fs-5"
                title="Generar distribución de partidos"
                @click=${this.generate}>
                Generar
              </button>
              <button
                class="btn btn-outline-danger w-100 fw-bold fs-5"
                title="Borrar todos los partidos y reiniciar"
                @click=${this.clearMatches}>
                Limpiar
              </button>
            </div>
          </div>
        </div>

        <!-- Vista de Partidos -->
        ${this.matches.length>0?z`
              <div class="mt-4">
                <h2 class="h4 pb-2 mb-3 border-bottom font-weight-bold">
                  Partidos
                </h2>

                ${this.matches.map((t,e)=>z`
                    <div class="mb-4">
                      <h3 class="h6 text-uppercase text-muted fw-bold mb-3">
                        Ronda ${e+1}
                      </h3>

                      ${t.map((t,s)=>z`
                          <div
                            class="card mb-3 shadow-sm ${t.completed?"opacity-75 bg-light":""}">
                            <div
                              class="card-header d-flex justify-content-between align-items-center py-2 bg-white">
                              <span
                                class="fw-bold text-primary"
                                title="Cancha asignada">
                                Cancha ${t.court}
                              </span>
                              <div class="form-check m-0">
                                <input
                                  type="checkbox"
                                  class="form-check-input"
                                  id="completed-${e}-${s}"
                                  .checked=${t.completed}
                                  @change=${()=>this.toggleMatch(e,s)} />
                                <label
                                  class="form-check-label small fw-bold ms-1"
                                  for="completed-${e}-${s}"
                                  title="Marcar como completado">
                                  Finalizado
                                </label>
                              </div>
                            </div>

                            <div class="card-body p-3">
                              <div
                                class="row g-2 align-items-center text-center">
                                <!-- Equipo A -->
                                <div
                                  class="col bg-primary bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${t.strengthA}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${t.teamA[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${t.teamA[1].name}</span
                                  >
                                </div>

                                <!-- Resultados -->
                                <div
                                  class="col-auto d-flex flex-column align-items-center px-1">
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-primary bg-opacity-10 border-primary text-primary"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 1"
                                    .value=${t.scoreA}
                                    @input=${t=>this.updateScore(e,s,"A",t.target.value)}
                                    ?disabled=${t.completed} />
                                  <span
                                    class="badge text-muted my-1"
                                    style="font-size: 0.65rem;"
                                    >VS</span
                                  >
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-danger bg-opacity-10 border-danger text-danger"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 2"
                                    .value=${t.scoreB}
                                    @input=${t=>this.updateScore(e,s,"B",t.target.value)}
                                    ?disabled=${t.completed} />
                                </div>

                                <!-- Equipo B -->
                                <div
                                  class="col bg-danger bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${t.strengthB}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${t.teamB[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${t.teamB[1].name}</span
                                  >
                                </div>
                              </div>
                            </div>
                          </div>
                        `)}
                    </div>
                  `)}

                <!-- Botón Ver Resultados al final -->
                <div class="mt-4 text-center pb-4">
                  <button
                    class="btn btn-info fw-bold w-100 fs-5 text-white"
                    @click=${this.openResultsModal}>
                    Ver resultados
                  </button>
                </div>
              </div>
            `:""}
      </div>
    `}});class td extends ta{static properties={};static styles=a`
    :host {
      display: block;
    }
  `;createRenderRoot(){return this}render(){return z`<home-page></home-page> `}}customElements.define("app-root",td);
//# sourceMappingURL=padel_fixture.5d2ec234.js.map

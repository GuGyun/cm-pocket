const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/wall3d-DPyVE6R_.js","assets/index-C5IzSnE7.js"])))=>i.map(i=>d[i]);
import{C as e,S as t,_ as n,a as r,b as i,c as a,d as o,f as s,g as c,h as l,i as u,l as d,m as f,n as p,o as m,p as h,r as g,s as _,t as v,u as y,v as b,x,y as S}from"./index-C5IzSnE7.js";var C=e(x(),1),w=e(x()),ee=C.createContext(!1),te=()=>C.useContext(ee);ee.Provider;var T=i(),ne=C.createContext(function(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}()),re=()=>C.useContext(ne),ie=class extends f{#e;#t=void 0;#n=void 0;#r=void 0;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p=new Set;constructor(e,t){super(),this.options=t,this.#e=e,this.#a=null,this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(this.#t.addObserver(this),ae(this.#t,this.options)?this.#m():this.updateResult(),this.#y())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return oe(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return oe(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#b(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=`boolean`&&typeof this.options.enabled!=`function`&&typeof a(this.options.enabled,this.#t)!=`boolean`)throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);this.#S(),this.#t.setOptions(this.options),t._defaulted&&!d(this.options,t)&&this.#e.getQueryCache().notify({type:`observerOptionsUpdated`,query:this.#t,observer:this});let r=this.hasListeners();r&&se(this.#t,n,this.options,t)&&this.#m(),this.updateResult(),r&&(this.#t!==n||a(this.options.enabled,this.#t)!==a(t.enabled,this.#t)||a(this.options.staleTime,this.#t)!==a(t.staleTime,this.#t))&&this.#g();let i=this.#_();r&&(this.#t!==n||a(this.options.enabled,this.#t)!==a(t.enabled,this.#t)||i!==this.#f)&&this.#v(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);return d(this.getCurrentResult(),n)||(this.#r=n,this.#i=e),n}getCurrentResult(){return this.#r}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),t?.(n),Reflect.get(e,n))})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t),r=()=>{},i,a=new Promise(e=>{i=e,r=this.#e.getQueryCache().subscribe(i=>{i.type===`updated`&&i.query.queryHash===n.queryHash&&n.state.data!==void 0&&(r(),e(this.createResult(n,t)))})});return Promise.race([n.fetch(t).then(()=>{let e=this.createResult(n,t);return i?.(e),e}).finally(()=>{r()}),a])}fetch(e){return this.#m({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#r))}#m(e){this.#S();let t=this.#t.fetch(this.options,e);return e?.throwOnError||(t=t.catch(m)),t}#h(e){return!u()&&a(this.options.enabled,this.#t)!==!1&&r(e)}#g(){this.#b();let e=a(this.options.staleTime,this.#t);if(this.#r.isStale||!this.#h(e))return;let t=o(this.#r.dataUpdatedAt,e)+1;this.#u=s.setTimeout(()=>{this.#r.isStale||this.updateResult()},t)}#_(){return a(this.options.refetchInterval,this.#t)??!1}#v(e){this.#x(),this.#f=e,this.#f!==0&&this.#h(this.#f)&&(this.#d=s.setInterval(()=>{(this.options.refetchIntervalInBackground||h.isFocused())&&this.#m()},this.#f))}#y(){this.#g(),this.#v(this.#_())}#b(){this.#u!==void 0&&(s.clearTimeout(this.#u),this.#u=void 0)}#x(){this.#d!==void 0&&(s.clearInterval(this.#d),this.#d=void 0)}createResult(e,t){let n=this.#t,r=this.options,i=this.#r,o=this.#i,s=e===n?this.#n:e.state,{state:c}=e,l={...c},u=!1,d;if(t._optimisticResults){let i=this.hasListeners(),a=!i&&ae(e,t),o=i&&se(e,n,t,r);(a||o)&&(l={...l,...p(c.data,e.options)}),t._optimisticResults===`isRestoring`&&(l.fetchStatus=`idle`)}let{error:f,errorUpdatedAt:m,status:h}=l;d=l.data;let g=!1;if(t.placeholderData!==void 0&&d===void 0&&h===`pending`){let e,n=i?.isPlaceholderData&&t.placeholderData===o?.placeholderData;n?(e=i.data,g=!0):e=typeof t.placeholderData==`function`?t.placeholderData(this.#l?.state.data,this.#l):t.placeholderData,(n||e!==void 0)&&(h=`success`,d=_(t.select&&!g?this.#s:i?.data,e,t),u=!0)}if(t.select&&d!==void 0&&!g){if(d===this.#s&&t.select===this.#o)d=this.#c;else try{this.#o=t.select,this.#s=d,d=t.select(d),d=_(i?.data,d,t),this.#c=d,this.#a=null}catch(e){this.#a=e}}else d===void 0&&(this.#s=void 0,this.#a=null);this.#a&&(f=this.#a,d=this.#c,m=i?.error===f?i.errorUpdatedAt:Date.now(),h=`error`,u=!1);let v=l.fetchStatus===`fetching`,y=h===`pending`,b=h===`error`,x=y&&v,S=d!==void 0;return{status:h,fetchStatus:l.fetchStatus,isPending:y,isSuccess:h===`success`,isError:b,isInitialLoading:x,isLoading:x,data:d,dataUpdatedAt:l.dataUpdatedAt,error:f,errorUpdatedAt:m,failureCount:l.fetchFailureCount,failureReason:l.fetchFailureReason,errorUpdateCount:l.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:l.dataUpdateCount>s.dataUpdateCount||l.errorUpdateCount>s.errorUpdateCount,isFetching:v,isRefetching:v&&!y,isLoadingError:b&&!S,isPaused:l.fetchStatus===`paused`,isPlaceholderData:u,isRefetchError:b&&S,isStale:ce(e,t),refetch:this.refetch,isEnabled:a(t.enabled,e)!==!1}}updateResult(){let e=this.#r,t=this.createResult(this.#t,this.options);if(this.#i=this.options,this.#t.state.data!==void 0&&(this.#l=this.#t),d(t,e))return;this.#r=t;let n=(()=>{if(!e)return!0;let{notifyOnChangeProps:t}=this.options,n=typeof t==`function`?t():t;if(n===`all`||!n&&!this.#p.size||this.options.throwOnError&&this.#r.error!==e.error)return!0;for(let t of n??this.#p)if(this.#r[t]!==e[t])return!0;return!1})();g.batch(()=>{n&&this.listeners.forEach(e=>{e(this.#r)}),this.#e.getQueryCache().notify({query:this.#t,type:`observerResultsUpdated`})})}#S(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;this.#t=e,this.#n=e.state,this.hasListeners()&&(t?.removeObserver(this),e.addObserver(this))}onQueryUpdate(){this.updateResult(),this.hasListeners()&&this.#y()}};function ae(e,t){return function(e,t){return a(t.enabled,e)!==!1&&e.state.data===void 0&&(e.state.status!==`error`||a(t.retryOnMount,e)!==!1)}(e,t)||e.state.data!==void 0&&oe(e,t,t.refetchOnMount)}function oe(e,t,n){if(a(t.enabled,e)!==!1&&a(t.staleTime,e)!==`static`){let r=a(n,e);return r===`always`||r!==!1&&ce(e,t)}return!1}function se(e,t,n,r){return(e!==t||a(r.enabled,e)===!1)&&(!n.suspense||e.state.status!==`error`)&&ce(e,n)}function ce(e,t){return a(t.enabled,e)!==!1&&e.isStaleByTime(a(t.staleTime,e))}var le=(e,t,n)=>{let r=n?.state.status===`error`&&typeof e.throwOnError==`function`?y(e.throwOnError,[n.state.error,n]):e.throwOnError;(e.suspense||r)&&(t.isReset()||(e.retryOnMount=!1))},ue=e=>{C.useEffect(()=>{e.clearReset()},[e])},de=({result:e,errorResetBoundary:t,throwOnError:n,query:r,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&r&&(i&&e.data===void 0||y(n,[e.error,r])),et=e=>{if(e.suspense){let t=1e3,n=e=>e===`static`?e:Math.max(e??t,t),r=e.staleTime;e.staleTime=typeof r==`function`?(...e)=>n(r(...e)):n(r),typeof e.gcTime==`number`&&(e.gcTime=Math.max(e.gcTime,t))}},tt=(e,t)=>e?.suspense&&t.isPending,nt=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()});function rt(e,t,n){let r=te(),i=re(),a=l(n),o=a.defaultQueryOptions(e),s=a.getQueryCache().get(o.queryHash),c=e.subscribed!==!1;o._optimisticResults=r?`isRestoring`:c?`optimistic`:void 0,et(o),le(o,i,s),ue(i);let[u]=C.useState(()=>new t(a,o)),d=u.getOptimisticResult(o);C.useEffect(()=>{u.setOptions(o)},[o,u]);let f=!r&&c;if(C.useSyncExternalStore(C.useCallback(e=>{let t=f?u.subscribe(g.batchCalls(e)):m;return u.updateResult(),t},[u,f]),()=>u.getCurrentResult(),()=>u.getCurrentResult()),tt(o,d))throw nt(o,u,i);if(de({result:d,errorResetBoundary:i,throwOnError:o.throwOnError,query:s,suspense:o.suspense}))throw d.error;return o.notifyOnChangeProps?d:u.trackResult(d)}function it(e,t){return rt(e,ie,t)}var at=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,48H76V40A12,12,0,0,0,64,28H48A36,36,0,0,0,12,64V176a36,36,0,0,0,36,36H232a12,12,0,0,0,12-12V60A12,12,0,0,0,232,48ZM36,64A12,12,0,0,1,48,52h4v88H48a35.59,35.59,0,0,0-12,2.06ZM220,188H48a12,12,0,0,1,0-24H64a12,12,0,0,0,12-12V72H220ZM104,136a12,12,0,0,0,0,24h12v4a12,12,0,0,0,24,0v-4h16v4a12,12,0,0,0,24,0v-4h12a12,12,0,0,0,0-24H180V124h12a12,12,0,0,0,0-24H180V96a12,12,0,0,0-24,0v4H140V96a12,12,0,0,0-24,0v4H104a12,12,0,0,0,0,24h12v12Zm36-12h16v12H140Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,64V200H48a24,24,0,0,1,0-48H64V64Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M232,56H72V40a8,8,0,0,0-8-8H48A32,32,0,0,0,16,64V176a32,32,0,0,0,32,32H232a8,8,0,0,0,8-8V64A8,8,0,0,0,232,56ZM32,64A16,16,0,0,1,48,48h8v96H48a31.82,31.82,0,0,0-16,4.29ZM224,192H48a16,16,0,0,1,0-32H64a8,8,0,0,0,8-8V72H224ZM104,136a8,8,0,0,0,0,16h16v8a8,8,0,0,0,16,0v-8h24v8a8,8,0,0,0,16,0v-8h16a8,8,0,0,0,0-16H176V120h16a8,8,0,0,0,0-16H176V96a8,8,0,0,0-16,0v8H136V96a8,8,0,0,0-16,0v8H104a8,8,0,0,0,0,16h16v16Zm32-16h24v16H136Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M136,120h24v16H136ZM240,64V200a8,8,0,0,1-8,8H48a32,32,0,0,1-32-32V64A32,32,0,0,1,48,32H64a8,8,0,0,1,8,8V56H232A8,8,0,0,1,240,64ZM56,48H48A16,16,0,0,0,32,64v84.29A31.82,31.82,0,0,1,48,144h8Zm120,88V120h16a8,8,0,0,0,0-16H176V96a8,8,0,0,0-16,0v8H136V96a8,8,0,0,0-16,0v8H104a8,8,0,0,0,0,16h16v16H104a8,8,0,0,0,0,16h16v8a8,8,0,0,0,16,0v-8h24v8a8,8,0,0,0,16,0v-8h16a8,8,0,0,0,0-16Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,58H70V40a6,6,0,0,0-6-6H48A30,30,0,0,0,18,64V176a30,30,0,0,0,30,30H232a6,6,0,0,0,6-6V64A6,6,0,0,0,232,58ZM30,64A18,18,0,0,1,48,46H58V146H48a29.87,29.87,0,0,0-18,6ZM226,194H48a18,18,0,0,1,0-36H64a6,6,0,0,0,6-6V70H226ZM104,138a6,6,0,0,0,0,12h18v10a6,6,0,0,0,12,0V150h28v10a6,6,0,0,0,12,0V150h18a6,6,0,0,0,0-12H174V118h18a6,6,0,0,0,0-12H174V96a6,6,0,0,0-12,0v10H134V96a6,6,0,0,0-12,0v10H104a6,6,0,0,0,0,12h18v20Zm30-20h28v20H134Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,56H72V40a8,8,0,0,0-8-8H48A32,32,0,0,0,16,64V176a32,32,0,0,0,32,32H232a8,8,0,0,0,8-8V64A8,8,0,0,0,232,56ZM32,64A16,16,0,0,1,48,48h8v96H48a31.82,31.82,0,0,0-16,4.29ZM224,192H48a16,16,0,0,1,0-32H64a8,8,0,0,0,8-8V72H224ZM104,136a8,8,0,0,0,0,16h16v8a8,8,0,0,0,16,0v-8h24v8a8,8,0,0,0,16,0v-8h16a8,8,0,0,0,0-16H176V120h16a8,8,0,0,0,0-16H176V96a8,8,0,0,0-16,0v8H136V96a8,8,0,0,0-16,0v8H104a8,8,0,0,0,0,16h16v16Zm32-16h24v16H136Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,60H68V40a4,4,0,0,0-4-4H48A28,28,0,0,0,20,64V176a28,28,0,0,0,28,28H232a4,4,0,0,0,4-4V64A4,4,0,0,0,232,60ZM28,64A20,20,0,0,1,48,44H60V148H48a27.94,27.94,0,0,0-20,8.42ZM228,196H48a20,20,0,0,1,0-40H64a4,4,0,0,0,4-4V68H228ZM104,140a4,4,0,0,0,0,8h20v12a4,4,0,0,0,8,0V148h32v12a4,4,0,0,0,8,0V148h20a4,4,0,0,0,0-8H172V116h20a4,4,0,0,0,0-8H172V96a4,4,0,0,0-8,0v12H132V96a4,4,0,0,0-8,0v12H104a4,4,0,0,0,0,8h20v24Zm28-24h32v24H132Z`}))]]),ot=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z`}))]]),st=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,52H182.42L170,33.34A12,12,0,0,0,160,28H96a12,12,0,0,0-10,5.34L73.57,52H48A28,28,0,0,0,20,80V192a28,28,0,0,0,28,28H208a28,28,0,0,0,28-28V80A28,28,0,0,0,208,52Zm4,140a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V80a4,4,0,0,1,4-4H80a12,12,0,0,0,10-5.34L102.42,52h51.15L166,70.66A12,12,0,0,0,176,76h32a4,4,0,0,1,4,4ZM128,84a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,84Zm0,72a24,24,0,1,1,24-24A24,24,0,0,1,128,156Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,64H176L160,40H96L80,64H48A16,16,0,0,0,32,80V192a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V80A16,16,0,0,0,208,64ZM128,168a36,36,0,1,1,36-36A36,36,0,0,1,128,168Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,58H179.21L165,36.67A6,6,0,0,0,160,34H96a6,6,0,0,0-5,2.67L76.78,58H48A22,22,0,0,0,26,80V192a22,22,0,0,0,22,22H208a22,22,0,0,0,22-22V80A22,22,0,0,0,208,58Zm10,134a10,10,0,0,1-10,10H48a10,10,0,0,1-10-10V80A10,10,0,0,1,48,70H80a6,6,0,0,0,5-2.67L99.21,46h57.57L171,67.33A6,6,0,0,0,176,70h32a10,10,0,0,1,10,10ZM128,90a42,42,0,1,0,42,42A42,42,0,0,0,128,90Zm0,72a30,30,0,1,1,30-30A30,30,0,0,1,128,162Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,60H178.13L163.32,37.78A4,4,0,0,0,160,36H96a4,4,0,0,0-3.32,1.78L77.85,60H48A20,20,0,0,0,28,80V192a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V80A20,20,0,0,0,208,60Zm12,132a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V80A12,12,0,0,1,48,68H80a4,4,0,0,0,3.33-1.78L98.13,44h59.72l14.82,22.22A4,4,0,0,0,176,68h32a12,12,0,0,1,12,12ZM128,92a40,40,0,1,0,40,40A40,40,0,0,0,128,92Zm0,72a32,32,0,1,1,32-32A32,32,0,0,1,128,164Z`}))]]),ct=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L137,128ZM57,128l71.52-71.51a12,12,0,0,0-17-17l-80,80a12,12,0,0,0,0,17l80,80a12,12,0,0,0,17-17Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M200,48V208l-80-80Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M203.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,208,208V48A8,8,0,0,0,203.06,40.61ZM192,188.69,131.31,128,192,67.31Zm-66.34,13.65a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L51.31,128Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,48V208a8,8,0,0,1-13.66,5.66L128,147.31V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,128,48v60.69l66.34-66.35A8,8,0,0,1,208,48Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M204.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L128.49,128ZM48.49,128l75.75-75.76a6,6,0,0,0-8.48-8.48l-80,80a6,6,0,0,0,0,8.48l80,80a6,6,0,1,0,8.48-8.48Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M205.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L131.31,128ZM51.31,128l74.35-74.34a8,8,0,0,0-11.32-11.32l-80,80a8,8,0,0,0,0,11.32l80,80a8,8,0,0,0,11.32-11.32Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M202.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L125.66,128ZM45.66,128l77.17-77.17a4,4,0,0,0-5.66-5.66l-80,80a4,4,0,0,0,0,5.66l80,80a4,4,0,1,0,5.66-5.66Z`}))]]),lt=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M144.49,136.49l-80,80a12,12,0,0,1-17-17L119,128,47.51,56.49a12,12,0,0,1,17-17l80,80A12,12,0,0,1,144.49,136.49Zm80-17-80-80a12,12,0,1,0-17,17L199,128l-71.52,71.51a12,12,0,0,0,17,17l80-80A12,12,0,0,0,224.49,119.51Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M136,128,56,208V48Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M141.66,122.34l-80-80A8,8,0,0,0,48,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,141.66,122.34ZM64,188.69V67.31L124.69,128Zm157.66-55-80,80a8,8,0,0,1-11.32-11.32L204.69,128,130.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,221.66,133.66Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M221.66,133.66l-80,80A8,8,0,0,1,128,208V147.31L61.66,213.66A8,8,0,0,1,48,208V48a8,8,0,0,1,13.66-5.66L128,108.69V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,221.66,133.66Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M140.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L127.51,128,51.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,140.24,132.24Zm80-8.48-80-80a6,6,0,0,0-8.48,8.48L207.51,128l-75.75,75.76a6,6,0,1,0,8.48,8.48l80-80A6,6,0,0,0,220.24,123.76Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M141.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L124.69,128,50.34,53.66A8,8,0,0,1,61.66,42.34l80,80A8,8,0,0,1,141.66,133.66Zm80-11.32-80-80a8,8,0,0,0-11.32,11.32L204.69,128l-74.35,74.34a8,8,0,0,0,11.32,11.32l80-80A8,8,0,0,0,221.66,122.34Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M138.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L130.34,128,53.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,138.83,130.83Zm80-5.66-80-80a4,4,0,0,0-5.66,5.66L210.34,128l-77.17,77.17a4,4,0,0,0,5.66,5.66l80-80A4,4,0,0,0,218.83,125.17Z`}))]]),ut=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M248.23,112.31A20,20,0,0,0,232,104H220V88a20,20,0,0,0-20-20H132L105.34,48a20.12,20.12,0,0,0-12-4H40A20,20,0,0,0,20,64V208a12,12,0,0,0,12,12H211.1a12,12,0,0,0,11.33-8l28.49-81.47.06-.17A20,20,0,0,0,248.23,112.31ZM92,68l28.8,21.6A12,12,0,0,0,128,92h68v12H69.77a20,20,0,0,0-18.94,13.58L44,137.15V68ZM202.59,196H48.89l23.72-68H226.37Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,88v24H69.77a8,8,0,0,0-7.59,5.47L32,208V64a8,8,0,0,1,8-8H93.33a8,8,0,0,1,4.8,1.6L128,80h72A8,8,0,0,1,208,88Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M243.36,111.81A14,14,0,0,0,232,106H214V88a14,14,0,0,0-14-14H130L101.74,52.8a14.06,14.06,0,0,0-8.4-2.8H40A14,14,0,0,0,26,64V208a6,6,0,0,0,6,6H211.1a6,6,0,0,0,5.69-4.1l28.49-85.47A14,14,0,0,0,243.36,111.81ZM40,62H93.34a2,2,0,0,1,1.2.4L124.4,84.8A6,6,0,0,0,128,86h72a2,2,0,0,1,2,2v18H69.77a14,14,0,0,0-13.28,9.57L38,171V64A2,2,0,0,1,40,62Zm193.9,58.63L206.78,202H40.33l27.54-82.63a2,2,0,0,1,1.9-1.37H232a2,2,0,0,1,1.9,2.63Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M241.72,113a11.88,11.88,0,0,0-9.73-5H212V88a12,12,0,0,0-12-12H129.33l-28.8-21.6a12.05,12.05,0,0,0-7.2-2.4H40A12,12,0,0,0,28,64V208a4,4,0,0,0,4,4H211.09a4,4,0,0,0,3.79-2.74l28.49-85.47A11.86,11.86,0,0,0,241.72,113ZM40,60H93.33a4,4,0,0,1,2.4.8L125.6,83.2a4,4,0,0,0,2.4.8h72a4,4,0,0,1,4,4v20H69.76a12,12,0,0,0-11.38,8.21L36,183.35V64A4,4,0,0,1,40,60Zm195.78,61.26L208.2,204H37.55L66,118.74A4,4,0,0,1,69.76,116H232a4,4,0,0,1,3.79,5.26Z`}))]]),dt=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M160,88a16,16,0,1,1,16,16A16,16,0,0,1,160,88Zm76-32V160a20,20,0,0,1-20,20H204v20a20,20,0,0,1-20,20H40a20,20,0,0,1-20-20V88A20,20,0,0,1,40,68H60V56A20,20,0,0,1,80,36H216A20,20,0,0,1,236,56ZM180,180H80a20,20,0,0,1-20-20V92H44V196H180Zm-21.66-24L124,121.66,89.66,156ZM212,60H84v67.72l25.86-25.86a20,20,0,0,1,28.28,0L192.28,156H212Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M224,56v82.06l-23.72-23.72a8,8,0,0,0-11.31,0L163.31,140,113.66,90.34a8,8,0,0,0-11.32,0L64,128.69V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M216,42H72A14,14,0,0,0,58,56V74H40A14,14,0,0,0,26,88V200a14,14,0,0,0,14,14H184a14,14,0,0,0,14-14V182h18a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42ZM70,56a2,2,0,0,1,2-2H216a2,2,0,0,1,2,2v67.57L204.53,110.1a14,14,0,0,0-19.8,0l-21.42,21.41L117.9,86.1a14,14,0,0,0-19.8,0L70,114.2ZM186,200a2,2,0,0,1-2,2H40a2,2,0,0,1-2-2V88a2,2,0,0,1,2-2H58v82a14,14,0,0,0,14,14H186Zm30-30H72a2,2,0,0,1-2-2V131.17l36.58-36.58a2,2,0,0,1,2.83,0l49.66,49.66a6,6,0,0,0,8.49,0l25.65-25.66a2,2,0,0,1,2.83,0l22,22V168A2,2,0,0,1,216,170ZM162,84a10,10,0,1,1,10,10A10,10,0,0,1,162,84Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M216,44H72A12,12,0,0,0,60,56V76H40A12,12,0,0,0,28,88V200a12,12,0,0,0,12,12H184a12,12,0,0,0,12-12V180h20a12,12,0,0,0,12-12V56A12,12,0,0,0,216,44ZM68,56a4,4,0,0,1,4-4H216a4,4,0,0,1,4,4v72.4l-16.89-16.89a12,12,0,0,0-17,0l-22.83,22.83L116.49,87.51a12,12,0,0,0-17,0L68,119ZM188,200a4,4,0,0,1-4,4H40a4,4,0,0,1-4-4V88a4,4,0,0,1,4-4H60v84a12,12,0,0,0,12,12H188Zm28-28H72a4,4,0,0,1-4-4V130.34l37.17-37.17a4,4,0,0,1,5.66,0l49.66,49.66a4,4,0,0,0,5.65,0l25.66-25.66a4,4,0,0,1,5.66,0L220,139.71V168A4,4,0,0,1,216,172ZM164,84a8,8,0,1,1,8,8A8,8,0,0,1,164,84Z`}))]]),en=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M226.83,221.17l-52.7-52.7a84.1,84.1,0,1,0-5.66,5.66l52.7,52.7a4,4,0,0,0,5.66-5.66ZM36,112a76,76,0,1,1,76,76A76.08,76.08,0,0,1,36,112Z`}))]]),tn=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M108,108a12,12,0,0,1,12-12h56a12,12,0,0,1,0,24H120A12,12,0,0,1,108,108Zm68,28H120a12,12,0,0,0,0,24h56a12,12,0,0,0,0-24Zm52-88V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28H208A20,20,0,0,1,228,48ZM52,204H68V52H52ZM204,52H92V204H204Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M80,40V216H48a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,208H48V48H80Zm96-56H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M182,112a6,6,0,0,1-6,6H112a6,6,0,0,1,0-12h64A6,6,0,0,1,182,112Zm-6,26H112a6,6,0,0,0,0,12h64a6,6,0,0,0,0-12Zm46-90V208a14,14,0,0,1-14,14H48a14,14,0,0,1-14-14V48A14,14,0,0,1,48,34H208A14,14,0,0,1,222,48ZM48,210H74V46H48a2,2,0,0,0-2,2V208A2,2,0,0,0,48,210ZM210,48a2,2,0,0,0-2-2H86V210H208a2,2,0,0,0,2-2Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M180,112a4,4,0,0,1-4,4H112a4,4,0,0,1,0-8h64A4,4,0,0,1,180,112Zm-4,28H112a4,4,0,0,0,0,8h64a4,4,0,0,0,0-8Zm44-92V208a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V48A12,12,0,0,1,48,36H208A12,12,0,0,1,220,48ZM48,212H76V44H48a4,4,0,0,0-4,4V208A4,4,0,0,0,48,212ZM212,48a4,4,0,0,0-4-4H84V212H208a4,4,0,0,0,4-4Z`}))]]),nn=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M238.15,70.54,185.46,17.86a20,20,0,0,0-28.29,0L17.85,157.17a20,20,0,0,0,0,28.29l52.69,52.68a20,20,0,0,0,28.29,0L238.15,98.83A20,20,0,0,0,238.15,70.54ZM84.68,218.34l-47-47L64,145l23.52,23.52a12,12,0,0,0,17-17L81,128l15-15,23.51,23.52a12,12,0,0,0,17-17L113,96l15-15,23.52,23.52a12,12,0,0,0,17-17L145,64l26.35-26.34,47,47Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M229.66,90.34,90.34,229.66a8,8,0,0,1-11.31,0L26.34,177a8,8,0,0,1,0-11.31L165.66,26.34a8,8,0,0,1,11.31,0L229.66,79A8,8,0,0,1,229.66,90.34Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M235.32,73.37,182.63,20.69a16,16,0,0,0-22.63,0L20.68,160a16,16,0,0,0,0,22.63l52.69,52.68a16,16,0,0,0,22.63,0L235.32,96A16,16,0,0,0,235.32,73.37ZM84.68,224,32,171.31l32-32,26.34,26.35a8,8,0,0,0,11.32-11.32L75.31,128,96,107.31l26.34,26.35a8,8,0,0,0,11.32-11.32L107.31,96,128,75.31l26.34,26.35a8,8,0,0,0,11.32-11.32L139.31,64l32-32L224,84.69Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M235.32,96,96,235.31a16,16,0,0,1-22.63,0L20.68,182.63a16,16,0,0,1,0-22.63l29.17-29.17a4,4,0,0,1,5.66,0l34.83,34.83a8,8,0,0,0,11.71-.43,8.18,8.18,0,0,0-.6-11.09L66.82,119.51a4,4,0,0,1,0-5.65l15-15a4,4,0,0,1,5.66,0l34.83,34.83a8,8,0,0,0,11.71-.43,8.18,8.18,0,0,0-.6-11.09L98.83,87.51a4,4,0,0,1,0-5.65l15-15a4,4,0,0,1,5.65,0l34.83,34.83a8,8,0,0,0,11.72-.43,8.18,8.18,0,0,0-.61-11.09L130.83,55.51a4,4,0,0,1,0-5.65L160,20.69a16,16,0,0,1,22.63,0l52.69,52.68A16,16,0,0,1,235.32,96Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M233.91,74.79,181.22,22.1a14,14,0,0,0-19.8,0L22.09,161.41a14,14,0,0,0,0,19.8L74.78,233.9a14,14,0,0,0,19.8,0L233.91,94.59A14,14,0,0,0,233.91,74.79ZM225.42,86.1,86.1,225.41h0a2,2,0,0,1-2.83,0L30.58,172.73a2,2,0,0,1,0-2.83L64,136.48l27.76,27.76a6,6,0,1,0,8.48-8.48L72.48,128,96,104.48l27.76,27.76a6,6,0,0,0,8.48-8.48L104.48,96,128,72.49l27.76,27.75a6,6,0,0,0,8.48-8.48L136.49,64,169.9,30.59a2,2,0,0,1,2.83,0l52.69,52.68A2,2,0,0,1,225.42,86.1Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M235.32,73.37,182.63,20.69a16,16,0,0,0-22.63,0L20.68,160a16,16,0,0,0,0,22.63l52.69,52.68a16,16,0,0,0,22.63,0L235.32,96A16,16,0,0,0,235.32,73.37ZM84.68,224,32,171.31l32-32,26.34,26.35a8,8,0,0,0,11.32-11.32L75.31,128,96,107.31l26.34,26.35a8,8,0,0,0,11.32-11.32L107.31,96,128,75.31l26.34,26.35a8,8,0,0,0,11.32-11.32L139.31,64l32-32L224,84.69Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M232.49,76.2,179.8,23.51a12,12,0,0,0-17,0L23.51,162.83a12,12,0,0,0,0,17L76.2,232.49a12,12,0,0,0,17,0L232.49,93.17A12,12,0,0,0,232.49,76.2Zm-5.66,11.31L87.51,226.83a4,4,0,0,1-5.65,0L29.17,174.14a4,4,0,0,1,0-5.65L64,133.66l29.17,29.17a4,4,0,1,0,5.66-5.66L69.65,128,96,101.66l29.17,29.17a4,4,0,0,0,5.66-5.66L101.65,96,128,69.66l29.17,29.17a4,4,0,1,0,5.66-5.66L133.66,64l34.83-34.83a4,4,0,0,1,5.65,0l52.69,52.69A4,4,0,0,1,226.83,87.51Z`}))]]),rn=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M243.14,131.54l-32-80h0a12,12,0,0,0-13.73-7.25L140,57V40a12,12,0,0,0-24,0V62.37L53.4,76.29a12,12,0,0,0-8.54,7.25h0l0,0v0l-32,79.92A12,12,0,0,0,12,168c0,12.13,6.2,22.43,17.45,29A55,55,0,0,0,56,204a55,55,0,0,0,26.55-7C93.8,190.43,100,180.13,100,168a12,12,0,0,0-.86-4.46L72.38,96.65,116,87V204H104a12,12,0,0,0,0,24h48a12,12,0,0,0,0-24H140V81.63l40.42-9-23.56,58.9A12,12,0,0,0,156,136c0,12.13,6.2,22.43,17.45,29a53.78,53.78,0,0,0,53.1,0C237.8,158.43,244,148.13,244,136A12,12,0,0,0,243.14,131.54ZM56,180c-3.71,0-18-1.87-19.81-10.18L56,120.31l19.81,49.51C74,178.13,59.71,180,56,180Zm144-32c-3.71,0-18-1.87-19.81-10.18L200,88.31l19.81,49.51C218,146.13,203.71,148,200,148Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M239.43,133l-32-80A8,8,0,0,0,200,48a8.27,8.27,0,0,0-1.73.21L136,62V40a8,8,0,0,0-16,0V65.58L54.27,80.21A8,8,0,0,0,48.57,85l-32,80a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133Zm-160,35H32.62L56,109.54Zm97.24-32L200,77.54,223.38,136Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M237.57,133.77l-32-80h0a6,6,0,0,0-6.86-3.63L134,64.52V40a6,6,0,0,0-12,0V67.19l-67.3,15a6,6,0,0,0-4.27,3.63h0v0l-32,80A6.1,6.1,0,0,0,18,168c0,21.86,23.31,30,38,30s38-8.14,38-30a6.1,6.1,0,0,0-.43-2.23L64.19,92.33,122,79.48V210H104a6,6,0,0,0,0,12h48a6,6,0,0,0,0-12H134V76.81l56.21-12.49-27.78,69.45A6.1,6.1,0,0,0,162,136c0,21.86,23.31,30,38,30s38-8.14,38-30A6.1,6.1,0,0,0,237.57,133.77ZM56,186a36.89,36.89,0,0,1-17.48-4.56c-5.37-3.13-8.15-7.18-8.49-12.37l26-64.91,26,64.91C81.06,182.85,62.58,186,56,186Zm144-32a36.89,36.89,0,0,1-17.48-4.56c-5.37-3.13-8.15-7.18-8.49-12.37l26-64.91,26,64.91C225.06,150.85,206.58,154,200,154Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M235.71,134.51l-32-80h0a4,4,0,0,0-4.57-2.41L132,67V40a4,4,0,0,0-8,0V68.79L55.13,84.1a4,4,0,0,0-2.84,2.41h0v0h0l-32,80A4,4,0,0,0,20,168c0,20.4,22.08,28,36,28s36-7.6,36-28a4,4,0,0,0-.29-1.49L61.46,90.88,124,77V212H104a4,4,0,0,0,0,8h48a4,4,0,0,0,0-8H132V75.21l61.47-13.66-29.18,73A4,4,0,0,0,164,136c0,20.4,22.08,28,36,28s36-7.6,36-28A4,4,0,0,0,235.71,134.51ZM56,188c-7.15,0-27.37-3.56-28-19.27l28-70,28,70C83.37,184.44,63.15,188,56,188Zm144-32c-7.15,0-27.37-3.56-28-19.27l28-70,28,70C227.37,152.44,207.15,156,200,156Z`}))]]),an=new Map([[`bold`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M249.45,69.31a12,12,0,0,0-12.51,1L212,88.43V72a20,20,0,0,0-20-20H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V167.57l24.94,18.14A12,12,0,0,0,256,176V80A12,12,0,0,0,249.45,69.31ZM188,180H36V76H188Zm44-27.57-20-14.54V118.11l20-14.54Z`}))],[`duotone`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M200,72V184a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V72a8,8,0,0,1,8-8H192A8,8,0,0,1,200,72Z`,opacity:`0.2`}),C.createElement(`path`,{d:`M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z`}))],[`fill`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z`}))],[`light`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M250.83,74.71a6,6,0,0,0-6.16.3L206,100.79V72a14,14,0,0,0-14-14H32A14,14,0,0,0,18,72V184a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V155.21L244.67,181a6,6,0,0,0,9.33-5V80A6,6,0,0,0,250.83,74.71ZM194,184a2,2,0,0,1-2,2H32a2,2,0,0,1-2-2V72a2,2,0,0,1,2-2H192a2,2,0,0,1,2,2Zm48-19.21-36-24V115.21l36-24Z`}))],[`regular`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z`}))],[`thin`,C.createElement(C.Fragment,null,C.createElement(`path`,{d:`M249.89,76.47a4,4,0,0,0-4.11.2L204,104.53V72a12,12,0,0,0-12-12H32A12,12,0,0,0,20,72V184a12,12,0,0,0,12,12H192a12,12,0,0,0,12-12V151.47l41.78,27.86A4,4,0,0,0,252,176V80A4,4,0,0,0,249.89,76.47ZM196,184a4,4,0,0,1-4,4H32a4,4,0,0,1-4-4V72a4,4,0,0,1,4-4H192a4,4,0,0,1,4,4Zm48-15.47-40-26.67V114.14l40-26.67Z`}))]]),on=C.createContext({color:`currentColor`,size:`1em`,weight:`regular`,mirrored:!1}),E=C.forwardRef((e,t)=>{let{alt:n,color:r,size:i,weight:a,mirrored:o,children:s,weights:c,...l}=e,{color:u=`currentColor`,size:d,weight:f=`regular`,mirrored:p=!1,...m}=C.useContext(on);return C.createElement(`svg`,{ref:t,xmlns:`http://www.w3.org/2000/svg`,width:i??d,height:i??d,fill:r??u,viewBox:`0 0 256 256`,transform:o||p?`scale(-1, 1)`:void 0,...m,...l},!!n&&C.createElement(`title`,null,n),s,c.get(a??f))});E.displayName=`IconBase`;var sn=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:at}));sn.displayName=`BlueprintIcon`;var cn=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:ot}));cn.displayName=`BookOpenIcon`;var D=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:st}));D.displayName=`CameraIcon`;var ln=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:ct}));ln.displayName=`CaretDoubleLeftIcon`;var un=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:lt}));un.displayName=`CaretDoubleRightIcon`;var O=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:ut}));O.displayName=`FolderOpenIcon`;var dn=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:dt}));dn.displayName=`ImagesIcon`;var er=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:en}));er.displayName=`MagnifyingGlassIcon`;var tr=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:tn}));tr.displayName=`NotebookIcon`;var nr=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:nn}));nr.displayName=`RulerIcon`;var rr=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:rn}));rr.displayName=`ScalesIcon`;var ir=C.forwardRef((e,t)=>C.createElement(E,{ref:t,...e,weights:an}));ir.displayName=`VideoCameraIcon`;var ar={400:[[[400,540,670,800,1170,1340,1500,1670],[380,500,630,750,1090,1250,1400,1560],[360,470,590,710,1030,1180,1320,1470],[340,450,560,670,980,1120,1250,1400],[310,420,520,620,910,1030,1160,1290]],[[520,700,870,1050,1520,1730,1940,2170],[490,650,810,980,1420,1620,1810,2030],[460,610,770,920,1340,1530,1710,1910],[440,580,730,870,1270,1450,1620,1820],[410,540,680,810,1180,1340,1500,1680]],[[300,390,570,780,1250,1550,1860,2220],[300,360,540,730,1170,1450,1740,2070],[300,340,510,690,1100,1370,1640,1960],[300,330,480,650,1050,1300,1550,1860],[300,300,440,610,970,1210,1440,1720]],[[null,320,400,480,780,1020,1270,1590],[null,300,380,450,730,950,1190,1490],[null,300,360,430,690,900,1120,1410],[null,300,340,410,650,850,1060,1330],[null,300,310,380,600,790,990,1240]],[[null,420,520,630,1010,1320,1650,2070],[null,390,490,590,950,1240,1550,1940],[null,370,460,550,890,1170,1460,1830],[null,350,440,530,850,1110,1380,1730],[null,330,410,490,780,1030,1280,1600]]],500:[[[500,670,840,1e3,1460,1670,1860,2090],[470,630,780,940,1360,1560,1740,1950],[440,590,740,890,1290,1470,1640,1840],[420,560,700,840,1220,1400,1560,1750],[390,520,650,780,1130,1290,1440,1620]],[[650,870,1090,1300,1890,2170,2420,2710],[610,810,1020,1220,1770,2030,2270,2540],[580,770,960,1450,1670,1910,2140,2390],[550,730,910,1090,1590,1810,2030,2270],[510,670,840,1010,1470,1680,1880,2100]],[[300,490,720,970,1560,1940,2320,2770],[300,450,670,910,1460,1820,2170,2590],[300,430,630,860,1380,1710,2050,2440],[300,410,600,820,1310,1630,1940,2320],[300,380,550,760,1210,1510,1800,2150]],[[null,400,500,600,970,1270,1590,1990],[null,380,470,570,910,1190,1490,1860],[null,360,450,530,860,1120,1400,1760],[null,340,420,510,810,1060,1330,1670],[null,310,390,470,750,990,1230,1540]],[[null,520,650,780,1260,1650,2060,2590],[null,490,610,730,1180,1550,1930,2420],[null,460,580,690,1110,1460,1820,2280],[null,440,550,660,1060,1380,1730,2160],[null,410,510,610,980,1280,1600,2e3]]],600:[[[600,800,1e3,1200,1750,2e3,2240,2500],[560,750,940,1130,1640,1870,2090,2340],[530,710,890,1060,1540,1760,1970,2210],[510,670,840,1010,1460,1670,1870,2090],[470,620,780,930,1360,1550,1730,1940]],[[780,1040,1300,1560,2270,2600,2900,3250],[730,980,1220,1460,2130,2430,2720,3040],[690,920,1150,1380,2e3,2290,2560,2870],[660,870,1090,1310,1900,2170,2430,2720],[610,810,1010,1210,1760,2010,2250,2520]],[[360,580,860,1170,1870,2330,2780,3320],[340,540,800,1090,1750,2180,2600,3110],[320,510,760,1030,1650,2050,2460,2930],[310,490,720,980,1570,1950,2330,2780],[300,450,660,910,1450,1810,2160,2580]],[[null,480,600,720,1170,1520,1910,2390],[null,450,570,680,1090,1430,1780,2230],[null,430,530,640,1030,1350,1680,2110],[null,410,510,610,980,1280,1590,2e3],[null,380,470,560,900,1180,1480,1850]],[[null,630,780,940,1510,1980,2480,3100],[null,590,730,880,1420,1850,2320,2900],[null,550,690,830,1340,1750,2180,2740],[null,530,660,790,1270,1660,2070,2600],[null,490,610,730,1170,1540,1920,2400]]]},or={400:[[[520,700,870,1050,1520,1730,1940,2170],[490,650,810,980,1420,1620,1810,2030],[460,610,770,920,1340,1530,1710,1910],[440,580,730,870,1270,1450,1620,1820],[410,540,680,810,1180,1340,1500,1680]],[[680,900,1130,1360,1970,2250,2520,2820],[640,850,1060,1270,1840,2110,2360,2640],[600,800,1e3,1200,1740,1990,2220,2490],[570,760,950,1140,1650,1890,2110,2360],[530,700,880,1050,1530,1750,1950,2180]],[[320,500,740,1010,1620,2020,2410,2880],[300,470,700,950,1520,1890,2260,2700],[300,450,660,890,1430,1780,2130,2540],[300,420,620,850,1360,1690,2020,2410],[300,390,580,790,1260,1570,1870,2230]],[[null,420,520,630,1010,1320,1640,2070],[null,390,490,590,950,1240,1550,1940],[null,370,460,550,890,1170,1460,1830],[null,350,440,530,850,1110,1380,1730],[null,330,410,490,780,1030,1280,1600]],[[null,540,680,820,1310,1720,2150,2690],[null,510,640,760,1230,1610,2010,2520],[null,480,600,720,1160,1520,1890,2370],[null,460,570,680,1100,1440,1800,2250],[null,420,530,630,1020,1330,1660,2080]]],500:[[[650,870,1090,1300,1890,2170,2420,2710],[610,810,1020,1220,1770,2030,2270,2540],[580,770,960,1450,1670,1910,2140,2390],[550,730,910,1090,1590,1810,2030,2270],[510,670,840,1010,1470,1680,1880,2100]],[[850,1130,1410,1700,2460,2810,3142,3518],[790,1060,1320,1590,2300,2630,2940,3300],[750,1e3,1250,1500,2170,2480,2780,3110],[710,940,1180,1420,2060,2360,2630,2950],[660,880,1090,1310,1910,2180,2440,2730]],[[390,630,930,1270,2030,2520,3020,3600],[370,590,870,1180,1900,2360,2820,3370],[350,560,820,1120,1790,2230,2660,3180],[330,530,780,1060,1700,2110,2520,3010],[310,490,720,980,1570,1960,2340,2790]],[[null,520,650,780,1260,1650,2060,2590],[null,490,610,730,1180,1550,1930,2420],[null,460,580,690,1110,1460,1820,2280],[null,440,550,660,1060,1380,1730,2160],[null,410,510,610,980,1280,1600,2e3]],[[null,680,850,1020,1640,2150,2680,3360],[null,640,790,950,1530,2010,2510,3140],[null,600,750,900,1450,1890,2370,2960],[null,570,710,850,1370,1800,2240,2810],[null,530,660,790,1270,1660,2080,2600]]],600:[[[780,1040,1300,1560,2270,2600,2900,3250],[730,980,1220,1460,2130,2430,2720,3040],[690,920,1150,1380,2e3,2290,2560,2870],[660,870,1090,1310,1900,2170,2430,2720],[610,810,1010,1210,1760,2010,2250,2520]],[[1020,1350,1690,2030,2950,3380,3770,4230],[950,1270,1580,1900,2760,3160,3530,3950],[900,1190,1490,1790,2600,2980,3330,3730],[850,1130,1420,1700,2470,2830,3160,3540],[790,1050,1310,1580,2290,2620,2930,3270]],[[470,750,1110,1520,2430,3030,3620,4320],[440,710,1040,1420,2280,2830,3380,4040],[420,670,980,1340,2150,2670,3190,3810],[400,630,930,1270,2040,2530,3030,3610],[370,590,860,1180,1880,2350,2800,3350]],[[null,630,780,940,1510,1980,2480,3100],[null,590,730,880,1420,1850,2320,2900],[null,550,690,830,1340,1750,2180,2740],[null,530,660,790,1270,1660,2070,2600],[null,490,610,730,1170,1540,1920,2400]],[[null,810,1020,1220,1970,2570,3220,4030],[null,760,950,1140,1840,2410,3010,3770],[null,720,900,1080,1740,2270,2840,3560],[null,680,850,1020,1650,2150,2690,3370],[null,630,790,950,1520,1990,2490,3120]]]},sr={400:[[210,280,350,420,490,560,620,700],[200,260,330,390,460,520,580,650],[190,250,310,370,430,490,550,620],[180,240,290,350,410,470,520,590],[170,220,270,330,380,430,480,540]],500:[[260,350,440,530,610,700,780,870],[250,330,410,490,570,650,730,820],[230,310,390,460,540,620,690,760],[220,290,370,440,510,580,650,730],[210,270,340,410,470,540,600,680]],600:[[320,420,520,630,730,840,930,1050],[300,390,490,590,680,780,870,980],[280,370,460,560,650,740,820,920],[270,350,440,530,610,700,780,880],[250,330,410,490,570,650,720,810]]},cr={400:[[150,200,250,300,340,390,440,490],[150,190,230,280,320,370,410,460],[150,180,220,260,300,350,390,430],[150,170,210,250,290,330,370,410],[150,150,190,230,270,310,340,380]],500:[[190,250,310,370,430,490,550,610],[170,230,290,350,400,460,510,570],[160,220,270,330,380,430,480,540],[160,210,260,310,360,410,460,510],[150,190,240,290,330,380,420,470]],600:[[220,300,370,440,510,590,660,730],[210,280,350,410,480,550,610,690],[200,260,330,390,450,520,580,650],[190,250,310,370,430,490,550,610],[170,230,290,340,400,460,510,570]]},lr={10:9.53,13:12.7,16:15.9,19:19.1,22:22.2,25:25.4,29:28.6,32:31.8},k=Object.keys(lr).map(Number),ur=[{name:`SD400`,fy:400},{name:`SD500`,fy:500},{name:`SD600`,fy:600}],dr=[21,24,27,30,35],ei=[...dr,40],A=[{name:`기둥`,fck:27,rule:`simple`,rows:{normal:0}},{name:`보`,fck:27,rule:`simple`,rows:{normal:0,top:1}},{name:`슬래브`,fck:27,rule:`slab`,rows:{normal:2}},{name:`벽체`,fck:27,rule:`slab`,rows:{normal:2}},{name:`기초`,fck:24,rule:`found`,rows:{normal:3,top:4}}];function ti(e){return e<=16?`SD500`:`SD600`}var ni=(e,t)=>Math.ceil(Math.max(e,t)/10-1e-9)*10,j=(e,t=1)=>e.toLocaleString(`ko-KR`,{maximumFractionDigits:t});function ri(e,t){return{value:t??e,calc:e,table:t??void 0}}function ii(e,t,n,r,i){let a=lr[n]??n,o=t?1.3:1,s=n<=19?.8:1,c=Math.sqrt(i),l=[],u=.6*a*r*o*s/c;if(e.rule===`simple`)l.push({label:`정착 ld`,text:`0.6·db·fy/√fck × α × ${s} = 0.6 × ${j(a,2)} × ${r} / ${j(c,3)} × ${o} × ${s} = ${j(u)}mm`});else{let t=e.rule===`found`?50:20+a/2,n=Math.min(2.5,t/a);u=.9*a*r*o*s/c/n,l.push({label:`c/db`,text:`${j(t,2)} / ${j(a,2)} = ${j(t/a,2)}${t/a>2.5?` → 상한 2.5`:``}`},{label:`정착 ld`,text:`0.9·db·fy/√fck × α·γ ÷ (c/db) = 0.9 × ${j(a,2)} × ${r} / ${j(c,3)} × ${o} × ${s} ÷ ${j(n,2)} = ${j(u)}mm`})}let d=t?e.rows.top:e.rows.normal,f=dr.indexOf(i),p=k.indexOf(n),m=e=>d===void 0?void 0:e[r]?.[d]?.[f]?.[p],h=ri(ni(u,300),m(ar)),g=ri(ni(1.3*u,300),m(or));return l.push({label:`B급 이음`,text:`1.3 × ${j(u)} = ${j(1.3*u)}mm`}),{ld:h,lap:g,steps:l}}function ai(e,t,n,r){let i=lr[e]??e,a=Math.sqrt(n),o=t<=550,s=r.ties&&o,c=(r.cover?.7:1)*(s?.8:1),l=.24*(i*t/a),u=l*c,d=Math.max(8*i,150),f=r.cover?cr:sr,p=s?void 0:f[t]?.[dr.indexOf(n)]?.[k.indexOf(e)],m=[{label:`기본 lhb`,text:`0.24·β·db·fy/(λ√fck) = 0.24 × ${j(i,2)} × ${t} / ${j(a,3)} = ${j(l)}mm`},{label:`갈고리 ldh`,text:`${j(l)} × ${j(c,2)} = ${j(u)}mm (최소 ${j(d)}mm)`}],h=ni(u,d);return{ldh:{value:h,calc:h,table:p??void 0},tail:Math.ceil(r.angle===90?12*i:Math.max(4*i,60)),tiesAllowed:o,steps:m}}function M({id:e,label:t,value:n,options:r,onSelect:i}){let a=r.findIndex(([e])=>e===n);return T.jsxs(`fieldset`,{className:`seg live${e===`hbMode`?` modes`:``}`,style:{border:0},"aria-label":t,id:e,"data-for":e,children:[T.jsx(`i`,{className:`thumb`,"aria-hidden":`true`,style:{width:`calc((100% - 2px) / ${r.length} - 2px)`,transform:`translateX(calc(${a*100}% + ${2+a*2}px))`}}),r.map(([e,t,r])=>T.jsx(`button`,{type:`button`,"data-val":e,"aria-label":r,"aria-pressed":e===n,onClick:()=>i(e),children:t},e))]})}var oi=`gamri-board-v1`,si=`gamri-quick-v1`,N={bSite:`현장명`,bWork:`공종`,bLoc:`위치`,bText:`내용`,bDate:`날짜`},ci=[`bSite`,`bWork`];function P(){let e=new Date;return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(e=>String(e).padStart(2,`0`)).join(`-`)}function li(e){try{return JSON.parse(localStorage.getItem(e)??`{}`)??{}}catch{return{}}}function F(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function ui(){let e=li(oi);return{bSite:typeof e.bSite==`string`?e.bSite:``,bWork:typeof e.bWork==`string`?e.bWork:``,bLoc:``,bText:``,bDate:P(),bSize:e.bSize===`s`||e.bSize===`l`?e.bSize:`m`,bStyle:e.bStyle===`green`?`green`:`white`,bPos:typeof e.bPos==`string`&&[`tl`,`tr`,`bl`,`br`].includes(e.bPos)?e.bPos:`br`}}function di(e){let t=li(si);function n(e,n,r=[]){let i=t[e],a=Array.isArray(i)?i.filter(e=>typeof e==`string`):r;return n&&!a.includes(n)?[n,...a]:a}return{bSite:n(`site`,e.bSite),bWork:n(`work`,e.bWork,[`가설공사(비계)`,`거푸집·동바리`,`철근공사`,`콘크리트공사`,`한중 콘크리트`,`방수공사`,`조적공사`,`창호공사`,`안전시설`,`자재 반입`])}}function ea(e,t,n){let r=[];for(let i of t.split(`
`)){let t=``;for(let a of i){let i=t+a;e.measureText(i).width>n&&t?(r.push(t),t=a):t=i}r.push(t)}return r}function ta(e,t,n,r){let i=Object.entries(N).map(([e,t])=>[t,e===`bDate`?r.bDate.replaceAll(`-`,`.`):r[e].trim()]).filter(([,e])=>e);if(!i.length)return;let a={s:.4,m:.52,l:.66}[r.bSize]??.52,o=r.bStyle===`green`,s=Math.round(Math.min(t,n)*a),c=s/15,l=c*1.32,u=c*.45,d=c*.32,f=`500 ${c}px "Noto Sans KR",system-ui,sans-serif`,p=`700 ${c}px "Noto Sans KR",system-ui,sans-serif`,m=Math.max(1.5,c*.07),h=c*3.6,g=s-h-u*2;e.font=f;let _=i.map(([t,n])=>{let r=ea(e,n,g),i=t===`내용`?4:2;return r.length>i&&(r=r.slice(0,i),r[i-1]=(r[i-1]??``).replace(/.$/u,`…`)),[t,r,r.length*l+d*2]}),v=r.bPos||`br`,y=_.reduce((e,t)=>e+t[2],0),b=v[1]===`r`?t-s:0,x=v[0]===`b`?n-y:0;e.fillStyle=o?`#1f4a36`:`#ffffff`,e.fillRect(b,x,s,y),e.fillStyle=o?`#173a2a`:`#eef1f5`,e.fillRect(b,x,h,y),e.strokeStyle=o?`#e8efe9`:`#111111`,e.lineWidth=m,e.strokeRect(b+m/2,x+m/2,s-m,y-m),e.beginPath(),e.moveTo(b+h,x),e.lineTo(b+h,x+y);let S=x;for(let[t,n]of _.entries())t&&(e.moveTo(b,S),e.lineTo(b+s,S)),S+=n[2];e.stroke(),e.fillStyle=o?`#ffffff`:`#111111`,e.textBaseline=`middle`,S=x;for(let[t,n,r]of _){e.font=p,e.textAlign=`center`,e.fillText(t,b+h/2,S+r/2),e.font=f,e.textAlign=`left`;for(let[t,r]of n.entries())e.fillText(r,b+h+u,S+d+l*t+l/2);S+=r}}function na(e){let t=URL.createObjectURL(e),n=document.createElement(`canvas`),r=e.type.startsWith(`video`)||/\.(?:mov|mp4|m4v|webm|3gp)$/iu.test(e.name);return new Promise((e,i)=>{let a=r?document.createElement(`video`):new Image;a.onerror=()=>{URL.revokeObjectURL(t),i(Error(`파일을 읽지 못했습니다`))},a instanceof HTMLVideoElement?(n.className=`ov`,a.playsInline=!0,a.muted=!0,a.preload=`auto`,a.onloadedmetadata=()=>{let r=Math.min(1,1280/Math.max(a.videoWidth,a.videoHeight));n.width=Math.round(a.videoWidth*r/2)*2,n.height=Math.round(a.videoHeight*r/2)*2,e({url:t,src:a,canvas:n})},a.src=t,a.play().then(()=>{a.pause(),a.currentTime=0}).catch(()=>{})):(a.onload=()=>{let r=Math.min(1,2560/Math.max(a.naturalWidth,a.naturalHeight));n.width=Math.round(a.naturalWidth*r),n.height=Math.round(a.naturalHeight*r),e({url:t,src:a,canvas:n})},a.src=t)})}function ra(e){e.src instanceof HTMLVideoElement&&(e.src.pause(),e.node?.disconnect()),e.src.removeAttribute(`src`),URL.revokeObjectURL(e.url)}function I({canvas:e,src:t},n,r=!1){let i=e.getContext(`2d`);if(!i)throw Error(`캔버스를 열지 못했습니다`);let{width:a,height:o}=e;i.clearRect(0,0,a,o),(r||t instanceof HTMLImageElement)&&i.drawImage(t,0,0,a,o),ta(i,a,o,n)}function ia(e,t){let n=t;for(let t of e){let e=t.src;if(e instanceof HTMLVideoElement){try{(n??=new AudioContext).resume().catch(()=>{}),t.node??=n.createMediaElementSource(e)}catch{}e.muted=!t.node,e.play().then(()=>e.pause()).catch(()=>{})}}return n}function aa(){for(let e of[`video/mp4;codecs=avc1.42E01E,mp4a.40.2`,`video/mp4;codecs=avc1,mp4a`,`video/mp4`,`video/webm;codecs=vp9,opus`,`video/webm;codecs=vp8,opus`,`video/webm`])try{if(MediaRecorder.isTypeSupported(e))return e}catch{}return``}function oa(e,t,n){return new Promise((r,i)=>{let a=new AbortController;function o(){clearTimeout(s),a.abort(),t===`ended`&&!e.ended?i(Error(`영상 재생이 중단됐습니다`)):r()}let s=setTimeout(o,n);e.addEventListener(t,o,{signal:a.signal}),e.addEventListener(`error`,o,{signal:a.signal})})}async function sa(e,t,n,r){let i=document.createElement(`canvas`);if(i.width=e.canvas.width,i.height=e.canvas.height,!window.MediaRecorder||!i.captureStream)throw Error(`이 브라우저는 영상 녹화를 지원하지 않습니다`);let a=i.captureStream(30),o=function(e){if(e&&e.context instanceof AudioContext)return e.context.createMediaStreamDestination()}(e.node),s=aa(),c=[],l=0,u;try{if(o){e.node?.connect(o);for(let e of o.stream.getAudioTracks())a.addTrack(e)}let d=new MediaRecorder(a,s?{mimeType:s,videoBitsPerSecond:5e6}:{});u=d,d.ondataavailable=e=>{e.data.size&&c.push(e.data)},t.pause(),t.currentTime=0,t.seeking&&await oa(t,`seeked`,800);let f=()=>I({...e,canvas:i},n,!0),p=()=>{f(),r(Math.min(99,Math.round(100*t.currentTime/(t.duration||1)))),l=requestAnimationFrame(p)};f(),d.start(500),t.muted=!e.node;try{await t.play()}catch{t.muted=!0,await t.play()}p(),t.ended||await oa(t,`ended`,((Number.isFinite(t.duration)?t.duration:120)+15)*1e3),cancelAnimationFrame(l),f(),await new Promise(e=>{setTimeout(e,250)});let m=new Promise(e=>{d.onstop=()=>e()});if(d.stop(),await m,!c.length)throw Error(`녹화된 데이터가 없습니다`);return new Blob(c,{type:(d.mimeType||s||`video/mp4`).split(`;`)[0]})}finally{cancelAnimationFrame(l),t.pause(),t.muted=!0,u?.state===`recording`&&u.stop();for(let e of a.getTracks())e.stop();o&&e.node?.disconnect(o)}}async function ca(e,t,n,r){let i;e.src instanceof HTMLVideoElement?i=await sa(e,e.src,t,r):(I(e,t),i=await new Promise((t,n)=>{e.canvas.toBlob(e=>{e?t(e):n(Error(`사진 합성 실패`))},`image/jpeg`,.9)}));let a=new Map([[`video/mp4`,`mp4`],[`video/webm`,`webm`]]).get(i.type)??`jpg`,o=[t.bLoc,t.bWork].map(e=>e.trim()).filter(Boolean).join(`_`)||`보드판`,s=`${(t.bDate||P()).replaceAll(`-`,``)}_${o.replaceAll(/[\\/:*?"<>|\n]/gu,` `)}${n}.${a}`;return new File([i],s,{type:i.type})}function la({item:e,board:t,remove:n,busy:r}){let i=C.useRef(null),{src:a,canvas:o}=e,s=a instanceof HTMLVideoElement?a:null;return C.useEffect(()=>{i.current?.replaceChildren(...s?[s,o]:[o])},[s,o]),C.useEffect(()=>{let n=requestAnimationFrame(()=>I(e,t));return()=>cancelAnimationFrame(n)},[e,t]),T.jsxs(`figure`,{className:s?`vf`:``,children:[T.jsx(`div`,{ref:i}),s&&T.jsxs(`button`,{type:`button`,className:`tag`,disabled:r,onClick:function(){s&&!r&&(s.paused?s.play().catch(()=>{}):s.pause())},children:[`영상 재생 / 정지 · `,Math.floor(s.duration/60),`:`,String(Math.floor(s.duration%60)).padStart(2,`0`)]}),T.jsx(`button`,{type:`button`,className:`x`,disabled:r,"aria-label":`파일 빼기`,onClick:n,children:`×`})]})}function ua(e){return(/iPhone|iPad|iPod/u.test(navigator.userAgent)||/Macintosh/u.test(navigator.userAgent)&&navigator.maxTouchPoints>1)&&!!navigator.canShare?.({files:e})}function da({board:e,reset:t,notify:n}){let[r,i]=C.useState([]),[a,o]=C.useState();C.useEffect(()=>()=>{for(let e of a?.downloads??[])URL.revokeObjectURL(e)},[a]);let[s,c]=C.useState(!1),[l,u]=C.useState(``),d=C.useRef(void 0),f=C.useRef(new Set);C.useEffect(()=>{let e=f.current;return()=>{for(let t of e)ra(t);d.current?.close()}},[]);async function p(e){o(void 0),c(!0),u(``);for(let t of e)try{let e=await na(t);f.current.add(e),i(t=>[...t,e])}catch{n(`파일을 읽지 못했습니다`)}c(!1)}function m(e){ra(e),f.current.delete(e),o(void 0),u(``),i(t=>t.filter(t=>t!==e))}let h=a?.board===e?a.files:[];function g(e,t){for(let[n,r]of e.entries()){let e=document.createElement(`a`);e.href=t[n]??``,e.download=r.name,document.body.append(e),e.click(),e.remove()}u(`다운로드 폴더에 저장했어요. 휴대폰은 갤러리 앱에서도 보여요.`)}async function _(e){try{await navigator.share({files:e}),o(void 0),u(`마쳤어요. 이미지 저장을 눌렀다면 사진 앱에 있어요.`)}catch(e){let t=e instanceof Error?e.name:``;u(t===`NotAllowedError`?`준비됐어요. 아래 버튼을 한 번 더 눌러 주세요.`:t===`AbortError`?``:`저장하지 못했습니다.`)}}function v(e){e.files?.length&&p([...e.files]),e.value=``}return T.jsxs(`div`,{className:`group media-panel`,children:[T.jsx(`h2`,{className:`cap`,children:`사진·영상`}),T.jsxs(`div`,{className:`pick`,children:[T.jsxs(`label`,{className:`main`,children:[T.jsx(`input`,{id:`bCam`,type:`file`,accept:`image/*`,capture:`environment`,disabled:s,onChange:e=>v(e.currentTarget)}),T.jsx(D,{weight:`fill`,size:22,"aria-hidden":!0}),`사진`]}),T.jsxs(`label`,{children:[T.jsx(`input`,{id:`bVid`,type:`file`,accept:`video/*`,capture:`environment`,disabled:s,onChange:e=>v(e.currentTarget)}),T.jsx(ir,{weight:`fill`,size:22,"aria-hidden":!0}),`영상`]}),T.jsxs(`label`,{children:[T.jsx(`input`,{id:`bLib`,type:`file`,accept:`image/*,video/*`,multiple:!0,disabled:s,onChange:e=>v(e.currentTarget)}),T.jsx(dn,{weight:`fill`,size:22,"aria-hidden":!0}),`앨범`]})]}),T.jsx(`div`,{className:`prev`,id:`prev`,children:r.map(t=>T.jsx(la,{item:t,board:e,remove:()=>m(t),busy:s},t.url))}),r.length?T.jsxs(`div`,{className:`actions`,children:[T.jsx(`button`,{type:`button`,className:`btn pri`,id:`bSave`,disabled:s,onClick:async function(){c(!0),u(``),o(void 0);try{d.current=ia(r,d.current);let t=[];for(let[n,i]of r.entries())t.push(await ca(i,e,r.length>1?`_${n+1}`:``,e=>u(`${n+1}번 영상에 보드를 입히는 중… ${e}% (화면을 켜 두세요)`)));if(u(``),ua(t))o({board:e,files:t,downloads:[]}),_(t);else{let n=t.map(e=>URL.createObjectURL(e));o({board:e,files:t,downloads:n}),g(t,n)}}catch(e){u(e instanceof Error?e.message:`저장 실패`)}finally{c(!1)}},children:`저장`}),T.jsx(`button`,{type:`button`,className:`btn`,id:`bReset`,disabled:s,onClick:()=>{for(let e of r)m(e);t()},children:`새로`})]}):T.jsxs(`div`,{className:`empty`,id:`noPhoto`,children:[T.jsx(`div`,{className:`sample`,"aria-hidden":`true`,children:T.jsx(`div`,{className:`sample-board`,"data-size":e.bSize,"data-pos":e.bPos,"data-color":e.bStyle})}),T.jsxs(`div`,{children:[T.jsx(`b`,{children:`선택한 위치에 보드가 붙어요`}),`영상은 저장할 때 재생 시간만큼 걸려요.`]})]}),T.jsxs(`div`,{className:`status`,id:`bSt`,"aria-live":`polite`,children:[l,h.length>0&&(a?.downloads.length?T.jsxs(T.Fragment,{children:[h.map((e,t)=>T.jsxs(`a`,{href:a.downloads[t],className:`block`,download:e.name,children:[e.name,` 다시 받기`]},e.name)),navigator.canShare?.({files:h})&&T.jsx(`button`,{type:`button`,className:`btn w-full`,onClick:()=>_(h),children:`다른 앱으로 공유`})]}):T.jsxs(T.Fragment,{children:[T.jsxs(`button`,{type:`button`,className:`btn pri w-full`,disabled:s,onClick:()=>_(h),children:[`사진 앱에 저장 (`,h.length,`개)`]}),T.jsx(`div`,{children:`공유 창에서 이미지 저장 또는 동영상 저장을 고르세요.`})]}))]})]})}function eo({name:e,initial:t,finish:n}){let r=C.useRef(null);return C.useEffect(()=>{r.current?.focus(),r.current?.select()},[]),T.jsx(`input`,{ref:r,defaultValue:t,className:`qin`,placeholder:`${N[e]} 입력`,enterKeyHint:`done`,onBlur:e=>n(e.target.value.trim()),onKeyDown:e=>{e.nativeEvent.isComposing||(e.key===`Escape`&&n(``),e.key===`Enter`&&(e.preventDefault(),e.currentTarget.blur()))}})}function to({board:e,lists:t,update:n,choose:r}){let[i,a]=C.useState(!1),[o,s]=C.useState();function c(i,a,o){if(s(void 0),!o||a===o)return;let c=t[i].filter(e=>e!==o);a?c.splice(c.indexOf(a),1,o):c.unshift(o),n(i,c),a&&e[i].trim()===a&&r(i,o)}return T.jsxs(`div`,{className:`group quick`,children:[T.jsxs(`div`,{className:`capbar`,children:[T.jsx(`h2`,{className:`cap`,children:`빠른 선택`}),T.jsx(`button`,{type:`button`,id:`qEdit`,onClick:()=>{a(!i),s(void 0)},children:i?`완료`:`편집`})]}),ci.map(a=>T.jsxs(`div`,{className:`qrow`,children:[T.jsx(`span`,{children:N[a]}),T.jsxs(`div`,{className:`qchips`,id:a===`bSite`?`qSite`:`qWork`,children:[!i&&!t[a].length&&T.jsxs(`em`,{children:[N[a],`을 입력하면 여기에 저장돼요`]}),(i?[``,...t[a]]:t[a]).map(l=>o?.field===a&&o.value===l?T.jsx(eo,{initial:l,name:a,finish:e=>c(a,l,e)},l):T.jsxs(`div`,{className:`qchip flex shrink-0 items-center`,children:[T.jsx(`button`,{type:`button`,className:l?``:`qadd`,"aria-pressed":!i&&e[a].trim()===l,onClick:()=>{i?s({field:a,value:l}):r(a,l)},children:l||`＋ 추가`}),i&&l&&T.jsx(`button`,{type:`button`,className:`qremove`,"aria-label":`${l} 지우기`,onClick:()=>n(a,t[a].filter(e=>e!==l)),children:T.jsx(`svg`,{"aria-hidden":`true`,width:`14`,height:`14`,viewBox:`0 0 14 14`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:T.jsx(`path`,{d:`M3 3l8 8M11 3l-8 8`})})})]},l))]})]},a))]})}var L=`https://www.law.go.kr/법령/`,no=[{c:`비계`,t:`비계의 점검 및 보수`,s:`산업안전보건기준에 관한 규칙 제58조`,l:`${L}산업안전보건기준에관한규칙/제58조`,b:[`비·눈 등 기상악화로 작업중지 후, 또는 비계 조립·해체·변경 후 작업 시작 전 점검, 이상 시 즉시 보수`,`1. 발판 재료 손상, 부착·걸림 상태`,`2. 연결부·접속부 풀림`,`3. 연결 재료·철물 손상·부식`,`4. 손잡이 탈락`,`5. 기둥의 침하, 변형, 변위 또는 흔들림`,`6. 로프 부착 상태, 매단 장치 흔들림`],m:`밑받침 침하 지적 근거: 제58조 제5호 + 제70조 제1호 + 제69조 제2호. 강설 후 작업 재개 전 점검으로 동절기에 자주 씀.`},{c:`비계`,t:`비계 조립·해체 및 변경`,s:`산업안전보건기준에 관한 규칙 제57조`,l:`${L}산업안전보건기준에관한규칙/제57조`,b:[`달비계 또는 높이 5m 이상 비계 조립·해체·변경 시 관리감독자 지휘, 비작업자 출입금지, 악천후 작업중지`,`연결·해체 작업 시 폭 20cm 이상 발판 + 안전대`,`강관비계는 쌍줄 원칙 (별도 작업발판 시설 시 외줄 가능)`]},{c:`비계`,t:`강관비계의 구조`,s:`산업안전보건기준에 관한 규칙 제60조`,l:`${L}산업안전보건기준에관한규칙/제60조`,b:[`비계기둥 간격: 띠장 방향 1.85m 이하, 장선 방향 1.5m 이하 (구조검토·조립도 작성 시 특정 작업에 한해 각 2.7m 이하)`,`띠장 간격 2.0m 이하`,`최상부에서 31m 되는 지점 밑부분 비계기둥은 2개 강관으로 묶어 세움`,`비계기둥 간 적재하중 400kg 초과 금지`]},{c:`비계`,t:`강관틀비계`,s:`산업안전보건기준에 관한 규칙 제62조`,l:`${L}산업안전보건기준에관한규칙/제62조`,b:[`밑받침 철물 사용, 고저차 있으면 조절형 밑받침 철물`,`높이 20m 초과 또는 중량물 적재 시 주틀 간격 1.8m 이하`,`교차가새, 최상층 및 5층 이내마다 수평재`,`벽이음: 수직 6m, 수평 8m 이내마다`,`띠장 방향 길이 4m 이하 + 높이 10m 초과 시 10m 이내마다 버팀기둥`]},{c:`비계`,t:`달비계의 구조`,s:`산업안전보건기준에 관한 규칙 제63조`,l:`${L}산업안전보건기준에관한규칙/제63조`,b:[`① 곤돌라형 달비계`,`와이어로프 사용 금지: 이음매 있음 / 한 꼬임 소선 10% 이상 절단(비자전로프: 호칭지름 6배 길이 내 4개 이상 또는 30배 내 8개 이상) / 지름 감소 공칭지름 7% 초과 / 꼬임 / 심한 변형·부식 / 열·전기충격 손상`,`달기 체인 사용 금지: 길이 제조 시보다 5% 초과 / 링 단면지름 10% 초과 감소 / 균열·심한 변형`,`달기 와이어로프·체인·강선·강대는 한쪽은 비계 보 등에, 다른 쪽은 내민 보·앵커볼트·건축물 보 등에 풀리지 않게 설치`,`작업발판 폭 40cm 이상, 틈새 없게, 보 등에 연결·고정`,`흔들림·뒤집힘 방지 버팀, 선반 비계는 보 접속부·교차부 확실히 연결`,`추락 방지: 구명줄 설치, 안전대 착용 후 안전줄을 구명줄에 체결, 가능한 구조면 안전난간`,`② 작업의자형 달비계`,`작업대 견고한 구조, 4개 모서리에 로프 연결`,`작업용 섬유로프는 2개 이상 견고한 고정점에 결속, 작업용 섬유로프와 구명줄은 다른 고정점에 결속`,`근로자 조종 없이 하강하지 않을 것, 고정점 로프는 풀지 못하게 하고 경고표지 부착`,`모서리·날카로운 물체에 닿는 로프는 보호 덮개`,`섬유로프·섬유벨트 사용 금지: 꼬임 끊어짐 / 심한 손상·부식 / 2개 이상 연결 / 작업높이보다 짧음`,`구명줄 설치, 안전대 착용 후 안전줄을 구명줄에 체결`],m:`외벽 도장·실링 등 로프 작업(작업의자형) 점검 시 ② 위주로 확인.`},{c:`비계`,t:`걸침비계의 구조`,s:`산업안전보건기준에 관한 규칙 제66조의2`,l:`${L}산업안전보건기준에관한규칙/제66조의2`,b:[`적용: 선박 및 보트 건조작업에서 걸침비계를 설치하는 경우`,`1. 매달림부재 고정부는 구조물에서 이탈되지 않게 견고히 고정`,`2. 비계재료 간 움직임·뒤집힘 없이 철물·철선으로 결속 (작업발판 밑 띠장·장선 수평부재 간 결속은 철선 사용 금지)`,`3. 매달림부재 안전율 4 이상`,`4. 구조검토로 설계한 최대적재하중 초과 적재 금지, 근로자에게 최대적재하중 고지`],m:`원문 적용 대상은 선박·보트 건조작업입니다. 건축현장에 직접 근거로 쓸 때는 적용 여부 확인 필요.`},{c:`비계`,t:`말비계`,s:`산업안전보건기준에 관한 규칙 제67조`,l:`${L}산업안전보건기준에관한규칙/제67조`,b:[`1. 지주부재 하단 미끄럼 방지장치, 양측 끝부분에 올라서서 작업 금지`,`2. 지주부재와 수평면 기울기 75도 이하, 지주부재 사이 고정 보조부재 설치`,`3. 높이 2m 초과 시 작업발판 폭 40cm 이상`]},{c:`비계`,t:`이동식비계`,s:`산업안전보건기준에 관한 규칙 제68조`,l:`${L}산업안전보건기준에관한규칙/제68조`,b:[`1. 바퀴는 브레이크·쐐기 등으로 고정 후 비계 일부를 견고한 시설물에 고정하거나 아웃트리거 설치`,`2. 승강용 사다리 견고하게 설치`,`3. 최상부 작업 시 안전난간 설치`,`4. 작업발판 항상 수평, 안전난간을 딛거나 받침대·사다리 위에서 작업 금지`,`5. 작업발판 최대적재하중 250kg 이하`]},{c:`비계`,t:`시스템 비계의 구조`,s:`산업안전보건기준에 관한 규칙 제69조`,l:`${L}산업안전보건기준에관한규칙/제69조`,b:[`1. 수직재·수평재·가새재 견고 연결`,`2. 밑단 수직재와 받침철물 밀착, 겹침길이 ≥ 받침철물 전체길이의 1/3`,`3. 수평재는 수직재와 직각, 흔들림 없게`,`4. 수직재 간 연결철물 이탈 방지`,`5. 벽 연결재 설치간격은 제조사 기준`]},{c:`비계`,t:`시스템비계 조립 작업 시 준수사항`,s:`산업안전보건기준에 관한 규칙 제70조`,l:`${L}산업안전보건기준에관한규칙/제70조`,b:[`1. 밑받침 철물 사용, 고저차 있으면 조절형 밑받침 철물로 수평·수직 유지`,`2. 경사 바닥은 피벗형 받침 철물 또는 쐐기로 수평 유지`,`3. 가공전로 근접 시 이설·절연 방호구`,`4. 지정 통로로만 이동`,`5. 같은 수직면 상하 동시작업 금지`,`6. 작업발판 최대적재하중 초과 금지 + 표지판 부착`]},{c:`안전시설`,t:`조도`,s:`산업안전보건기준에 관한 규칙 제8조`,l:`${L}산업안전보건기준에관한규칙/제8조`,b:[`상시 작업장소 작업면 조도 (갱내·감광재료 취급 작업장 제외)`,`초정밀작업 750lux 이상 / 정밀작업 300lux 이상 / 보통작업 150lux 이상 / 그 밖의 작업 75lux 이상`]},{c:`안전시설`,t:`안전난간의 구조 및 설치요건`,s:`산업안전보건기준에 관한 규칙 제13조`,l:`${L}산업안전보건기준에관한규칙/제13조`,b:[`1. 상부 난간대·중간 난간대·발끝막이판·난간기둥으로 구성 (중간 난간대·발끝막이판·난간기둥은 비슷한 구조·성능으로 대체 가능)`,`2. 상부 난간대 바닥면등에서 90cm 이상. 120cm 이하 설치 시 중간 난간대는 중간에, 120cm 이상이면 중간 난간대 2단 이상 균등·상하 간격 60cm 이하 (난간기둥 간격 25cm 이하면 중간 난간대 생략 가능)`,`3. 발끝막이판 높이 10cm 이상 (낙하 위험 없거나 방지망 등 조치한 장소 제외)`,`4. 난간기둥은 난간대를 견고히 떠받칠 적정 간격`,`5. 상부·중간 난간대는 전체 길이에 걸쳐 바닥면등과 평행`,`6. 난간대는 지름 2.7cm 이상 금속제 파이프 또는 그 이상 강도 재료`,`7. 가장 취약한 지점·방향으로 작용하는 100kg 이상 하중에 견딜 것`]},{c:`안전시설`,t:`낙하물에 의한 위험의 방지`,s:`산업안전보건기준에 관한 규칙 제14조`,l:`${L}산업안전보건기준에관한규칙/제14조`,b:[`① 바닥·도로·통로 등 낙하물 위험 시 보호망 설치 등 조치`,`② 물체 낙하·비래 위험 시 낙하물 방지망, 수직보호망 또는 방호선반, 출입금지구역, 보호구 착용. 낙하물 방지망·수직보호망은 KS 성능기준 적합품`,`③ 낙하물 방지망·방호선반: 높이 10m 이내마다 설치, 내민 길이 벽면에서 2m 이상, 수평면과 각도 20~30도`]},{c:`안전시설`,t:`비상구의 설치`,s:`산업안전보건기준에 관한 규칙 제17조`,l:`${L}산업안전보건기준에관한규칙/제17조`,b:[`적용: 별표 1 위험물질 제조·취급 작업장과 그 작업장이 있는 건축물 (작업장 바닥 가로·세로 각 3m 미만 제외)`,`1. 출입구와 다른 방향, 출입구에서 3m 이상 떨어질 것`,`2. 작업장 각 부분에서 비상구 또는 출입구까지 수평거리 50m 이하 (피난층·직통계단 설치 부분은 충족으로 봄)`,`3. 너비 0.75m 이상, 높이 1.5m 이상`,`4. 문은 피난 방향으로 열리고 실내에서 항상 열 수 있는 구조, 항상 사용 가능한 상태 유지`]},{c:`안전시설`,t:`경보용 설비 등`,s:`산업안전보건기준에 관한 규칙 제19조`,l:`${L}산업안전보건기준에관한규칙/제19조`,b:[`연면적 400㎡ 이상 또는 상시 50명 이상 작업하는 옥내작업장: 비상시 신속히 알릴 경보용 설비 또는 기구 설치`]},{c:`안전시설`,t:`통로의 조명`,s:`산업안전보건기준에 관한 규칙 제21조`,l:`${L}산업안전보건기준에관한규칙/제21조`,b:[`통로에 75lux 이상 채광 또는 조명 (갱도·상시 통행하지 않는 지하실 등에서 휴대용 조명기구 사용 시 제외)`]},{c:`안전시설`,t:`가설통로의 구조`,s:`산업안전보건기준에 관한 규칙 제23조`,l:`${L}산업안전보건기준에관한규칙/제23조`,b:[`1. 견고한 구조`,`2. 경사 30도 이하 (계단 설치 또는 높이 2m 미만으로 튼튼한 손잡이 설치 시 제외)`,`3. 경사 15도 초과 시 미끄러지지 않는 구조`,`4. 추락 위험 장소에 안전난간 (작업상 부득이하면 필요 부분만 임시 해체)`,`5. 수직갱 가설통로 길이 15m 이상이면 10m 이내마다 계단참`,`6. 건설공사 높이 8m 이상 비계다리는 7m 이내마다 계단참`]},{c:`안전시설`,t:`사다리식 통로 등의 구조`,s:`산업안전보건기준에 관한 규칙 제24조`,l:`${L}산업안전보건기준에관한규칙/제24조`,b:[`견고한 구조, 심한 손상·부식 없는 재료, 발판 간격 일정`,`발판과 벽 사이 15cm 이상, 폭 30cm 이상`,`넘어짐·미끄러짐 방지 조치, 상단은 걸쳐놓은 지점에서 60cm 이상 올라가게`,`통로 길이 10m 이상이면 5m 이내마다 계단참`,`기울기 75도 이하 (고정식은 90도 이하, 높이 7m 이상이면 바닥에서 2.5m 지점부터 등받이울 또는 KS 개인용 추락 방지 시스템 + 전신안전대)`,`접이식 사다리 기둥은 사용 중 접히거나 펼쳐지지 않게 철물 등으로 고정`]},{c:`안전시설`,t:`추락의 방지 (추락방호망)`,s:`산업안전보건기준에 관한 규칙 제42조`,l:`${L}산업안전보건기준에관한규칙/제42조`,b:[`작업발판 설치 곤란 시 추락방호망: 작업면~망 수직거리 10m 이하`,`망 처짐 짧은 변의 12% 이상, 외부 설치 시 내민 길이 3m 이상`,`그물코 20mm 이하면 낙하물방지망 겸용 인정`,`발판·방호망 곤란 시 3개 이상 버팀대 이동식 사다리 가능 (2024.6.28 신설, 조건부)`]},{c:`안전시설`,t:`개구부 등의 방호 조치`,s:`산업안전보건기준에 관한 규칙 제43조`,l:`${L}산업안전보건기준에관한규칙/제43조`,b:[`① 작업발판·통로 끝, 개구부 등 추락 위험 장소: 안전난간·울타리·수직형 추락방망·덮개 등을 충분한 강도로 설치`,`덮개는 뒤집히거나 떨어지지 않게, 어두운 곳에서도 개구부임을 표시, 수직형 추락방망은 KS 성능기준 적합품`,`② 난간등 설치 곤란·임시 해체 시 제42조②의 추락방호망 설치, 그마저 곤란하면 안전대 착용 등 조치`]},{c:`안전시설`,t:`안전대의 부착설비 등`,s:`산업안전보건기준에 관한 규칙 제44조`,l:`${L}산업안전보건기준에관한규칙/제44조`,b:[`① 높이 2m 이상 추락 위험 장소에서 안전대 착용 시 안전대를 걸 수 있는 설비 설치, 지지로프는 처짐·풀림 방지`,`② 안전대·부속설비 이상 유무를 작업 시작 전 점검`]},{c:`안전시설`,t:`토사등에 의한 위험 방지`,s:`산업안전보건기준에 관한 규칙 제50조`,l:`${L}산업안전보건기준에관한규칙/제50조`,b:[`1. 지반은 안전한 경사, 낙하 위험 토석 제거 또는 옹벽·흙막이 지보공 설치`,`2. 붕괴·낙하 원인이 되는 빗물·지하수 배제`,`3. 갱내 낙반·측벽 붕괴 위험 시 지보공 설치·부석 제거`]},{c:`안전시설`,t:`구축물등의 안전 유지`,s:`산업안전보건기준에 관한 규칙 제51조`,l:`${L}산업안전보건기준에관한규칙/제51조`,b:[`고정하중·적재하중·시공 및 해체 중 하중·적설·풍압·지진·진동·충격 등에 의한 전도·폭발·붕괴 예방`,`설계도면, 시방서, 구조설계도서(건축물의 구조기준 등에 관한 규칙 제2조제15호), 해체계획서 등 설계도서를 준수해 필요한 조치`]},{c:`안전시설`,t:`구축물등의 안전성 평가`,s:`산업안전보건기준에 관한 규칙 제52조`,l:`${L}산업안전보건기준에관한규칙/제52조`,b:[`다음 경우 구조검토·안전진단 등 안전성 평가로 위험 사전 제거`,`1. 인근 굴착·항타 등으로 침하·균열, 붕괴 위험 예상`,`2. 지진·동해·부동침하로 균열·비틀림 발생`,`3. 자중·적설·풍압 등 부가하중으로 붕괴 위험`,`4. 화재 등으로 내력 심하게 저하`,`5. 오래 사용하지 않던 구축물 재사용`,`6. 주요구조부 설계·시공 방법의 전부 또는 일부 변경`,`7. 그 밖의 잠재위험 예상`]},{c:`안전시설`,t:`계측장치의 설치 등`,s:`산업안전보건기준에 관한 규칙 제53조`,l:`${L}산업안전보건기준에관한규칙/제53조`,b:[`다음 경우 계측장치 설치, 계측결과로 안전성 검토`,`1. 유해위험방지계획서 심사 시 계측시공을 지시받은 경우 (영 제42조③ 1·2호 공사)`,`2. 영 제42조③ 3~6호 공사에서 토사·구축물 붕괴 위험이 있는 경우`,`3. 설계도서에서 계측장치 설치를 정한 경우`]},{c:`거푸집·동바리`,t:`조립도`,s:`산업안전보건기준에 관한 규칙 제331조`,l:`${L}산업안전보건기준에관한규칙/제331조`,b:[`구조 검토 후 조립도 작성`,`조립도에 부재 재질·단면규격·설치간격·이음방법 명시`]},{c:`거푸집·동바리`,t:`작업발판 일체형 거푸집의 안전조치`,s:`산업안전보건기준에 관한 규칙 제331조의3`,l:`${L}산업안전보건기준에관한규칙/제331조의3`,b:[`① 대상: 갱 폼, 슬립 폼, 클라이밍 폼, 터널 라이닝 폼, 그 밖에 거푸집과 작업발판이 일체로 제작된 거푸집`,`② 갱 폼 조립·이동·양중·해체 시`,`1. 작업 범위·절차를 근로자에게 미리 주지`,`2. 구조물 내부에서 갱 폼 작업발판으로 안전하게 출입할 이동통로 설치`,`3. 지지·고정철물 이상 유무 수시점검, 이상 시 교체`,`4. 인양장비에 매단 후 조립·해체, 매달기 전에 지지·고정철물 먼저 해체 금지`,`5. 작업발판용 케이지에 근로자가 탑승한 상태로 인양 금지`,`③ 슬립 폼·클라이밍 폼 등 (제2~5호) 조립 등 작업 시`,`1. 거푸집 부재 변형, 연결·지지재 이상 유무 확인`,`2. 이동·양중·운반 장비 고장·오조작 위험 장소 출입금지 등 조치`,`3. 콘크리트면 지지 시 굳기·자중·풍압으로 이탈·낙하 우려 있으면 설계도서 양생기간 준수 또는 견고하게 지지`,`4. 연결·지지 형식 부재는 인양장비에 매단 후 작업하는 등 낙하·붕괴·전도 방지`],m:`갱폼 인양 전 고정철물 선해체, 케이지 탑승 인양이 대표 지적 사항.`},{c:`거푸집·동바리`,t:`동바리 조립 시 안전조치`,s:`산업안전보건기준에 관한 규칙 제332조`,l:`${L}산업안전보건기준에관한규칙/제332조`,b:[`침하 방지 (받침목·깔판·콘크리트 타설 등)`,`상하 고정·미끄럼 방지, 상하부 동바리 동일 수직선`,`U헤드 등 단판 설치, 전용철물 연결`,`깔판·받침목 2단 이상 금지 (부득이한 경우 제외)`]},{c:`거푸집·동바리`,t:`동바리 유형별 조립 기준`,s:`산업안전보건기준에 관한 규칙 제332조의2`,l:`${L}산업안전보건기준에관한규칙/제332조의2`,b:[`파이프서포트: 3개 이상 이어 사용 금지, 이을 때 4개 이상 볼트/전용철물, 높이 3.5m 초과 시 2m 이내마다 2방향 수평연결재`,`강관틀: 교차가새, 최상단 및 5단 이내마다 수평연결재·띠장틀`,`조립강주: 높이 4m 초과 시 4m 이내마다 2방향 수평연결재`,`시스템동바리: 수평재 직각, 조립도대로 가새재, 받침철물 겹침길이 1/3 이상`]},{c:`거푸집·동바리`,t:`조립·해체 등 작업 시 준수사항`,s:`산업안전보건기준에 관한 규칙 제333조`,l:`${L}산업안전보건기준에관한규칙/제333조`,b:[`조립·해체 구역 출입금지, 악천후 작업중지`,`철근 양중 시 2곳 이상 묶어 수평 운반`,`2m 이상 작업발판 또는 안전대`]},{c:`거푸집·동바리`,t:`콘크리트 타설작업`,s:`산업안전보건기준에 관한 규칙 제334조`,l:`${L}산업안전보건기준에관한규칙/제334조`,b:[`당일 작업 전 거푸집·동바리 변형·변위·지반침하 점검`,`타설 중 감시자 배치`,`설계도서상 양생기간 준수 후 해체`,`편심 없게 분산 타설`]},{c:`거푸집·동바리`,t:`콘크리트 타설장비 사용 시의 준수사항`,s:`산업안전보건기준에 관한 규칙 제335조`,l:`${L}산업안전보건기준에관한규칙/제335조`,b:[`대상: 콘크리트 플레이싱 붐, 콘크리트 분배기, 콘크리트 펌프카 등`,`1. 작업 시작 전 장비 점검, 이상 시 즉시 보수`,`2. 난간 등에서 작업하는 근로자가 호스 요동·선회로 추락하지 않도록 안전난간 설치 등 조치`,`3. 붐 조정 시 주변 전선 등에 의한 위험 예방 조치`,`4. 지반 침하, 아웃트리거 등 지지구조물 손상으로 넘어질 우려 시 방지 조치`]},{c:`거푸집·동바리`,t:`거푸집널 해체 시기 (압축강도 시험 시)`,s:`KCS 14 20 12 표 3.3-1`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2012`,b:[`현장양생공시체(KCI-CT 118) 기준`,`기초·보·기둥·벽 등 측면: 5MPa 이상 (내구성 중요 구조물 10MPa 이상)`,`슬래브·보 밑면, 아치 내면 (단층): 설계기준압축강도 2/3 이상, 최소 14MPa 이상`,`슬래브·보 밑면, 아치 내면 (다층): 설계기준압축강도 이상 (필러동바리 구조계산 시 단축 가능, 최소 14MPa)`,`연속 다층 시공 시 타설층 포함 최소 3개 층 동바리 존치 또는 재설치 (3.3.2)`]},{c:`거푸집·동바리`,t:`강도시험 없이 측면 거푸집 해체`,s:`KCS 14 20 12 표 3.3-2`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2012`,b:[`평균기온 10℃ 이상일 때만 적용`,`20℃ 이상: 조강 2일, 보통·고로1종 4일, 고로2종 5일`,`10℃ 이상 20℃ 미만: 조강 3일, 보통·고로1종 6일, 고로2종 8일`],m:`동절기에는 재령만으로 해체 불가. 현장양생 공시체 강도로 판단.`},{c:`한중 콘크리트`,t:`한중 콘크리트 적용 조건`,s:`KCS 14 20 40 1.1`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2040`,b:[`타설일 일평균기온 4℃ 이하`,`또는 타설 완료 후 24시간 동안 일최저기온 0℃ 이하 예상`,`또는 그 이후라도 초기동해 위험이 있는 경우`]},{c:`한중 콘크리트`,t:`재료·배합`,s:`KCS 14 20 40 2장`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2040`,b:[`동결 골재, 빙설 혼입 골재 사용 금지`,`가열은 물 또는 골재만, 시멘트 직접 가열 금지`,`혼화재 최대: 플라이애시 15%, 고로슬래그 미분말 30%, 혼합 30% (플라이애시 최대 15%)`,`공기연행콘크리트 원칙, 물-결합재비 60% 이하`,`기온보정값(Tn): 보통포틀랜드, 재령 28일 예상평균기온 0℃ 이상 4℃ 미만 → 6MPa (보온양생 계획 승인 조건)`]},{c:`한중 콘크리트`,t:`타설 온도`,s:`KCS 14 20 40 3.3`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2040`,b:[`타설 시 콘크리트 온도 5~20℃`,`기상조건 가혹하거나 단면 두께 300mm 이하는 최저 10℃ 이상`,`철근·거푸집에 빙설 부착 금지, 동결 지반은 녹인 후 타설`,`타설 직후 시트 등으로 덮고 방풍`]},{c:`한중 콘크리트`,t:`양생`,s:`KCS 14 20 40 3.4`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2040`,b:[`소요 압축강도 얻을 때까지 콘크리트 온도 5℃ 이상 유지, 도달 후 2일간 0℃ 이상 유지`,`소요 압축강도(표 3.4-1): 보통 노출 5MPa / 물로 포화되는 부분 15·12·10MPa (단면 300 이하·300~800·800 초과)`,`양생일수 표준(표 3.4-2, 보통 노출·보통포틀랜드): 5℃ 4일, 10℃ 3일 (조강 3일/2일, 혼합 B종 5일/4일)`,`초기양생 종료는 KCI-CT 118 현장양생 공시체로 강도 확인 후 책임기술자 승인`,`급열 시 시험가열 후 설비 수량·배치 결정, 양생 종료 후 급냉 금지`]},{c:`한중 콘크리트`,t:`현장 품질관리`,s:`KCS 14 20 40 3.5`,l:`https://www.kcsc.re.kr/standardCode/viewer/KCS%2014%2020%2040`,b:[`양생 중 콘크리트 온도, 보온 공간 온도, 기온을 자기온도기록계로 기록`,`거푸집·동바리 해체 시기도 현장양생 공시체 강도시험으로 판단`]},{c:`동절기 체크`,t:`동절기 감리 체크포인트 6단계`,s:`KCS 14 20 40, KCS 14 20 12, 감리세부기준 제17조, 산안규칙 제58·332·334조 기반 요약`,l:``,b:[`1. 타설 전: 일평균 4℃ 이하 예보 시 한중 콘크리트 시공계획서(보온양생·가열설비·온도관리) 검토`,`2. 레미콘 주문: 기온보정값 반영 호칭강도 확인`,`3. 타설 시: 콘크리트 온도 5~20℃(얇은 부재 10℃ 이상), 빙설 제거, 입회`,`4. 양생 중: 자기온도기록계 기록, 5℃ 이상 유지, 갈탄 등 급열 시 질식·화재 관리`,`5. 해체 시: 현장양생 공시체 강도 확인`,`6. 강설·한파 후: 비계 점검(제58조), 동바리 지반 동결·융해 침하 점검`],m:`원문 조항을 묶은 요약입니다. 개별 수치는 각 조항 카드에서 확인하세요.`},{c:`감리 업무`,t:`감리자의 업무 (위반 시 시정통지)`,s:`주택법 제44조`,l:`${L}주택법/제44조`,b:[`감리자 업무: 설계도서대로 시공 확인, 자재 기준 적합 확인, 품질시험 실시 확인, 마감자재 목록표·영상물 동일 확인, 하수급인 시공자격 확인`,`업무수행 상황을 사업계획승인권자·사업주체에 보고`,`위반사항 발견 시 지체 없이 시공자·사업주체에 시정 통지, 7일 이내 사업계획승인권자에 보고`,`시정 통지 받으면 즉시 공사 중지 → 시정 → 감리자 확인. 이의는 공사 중지 후 서면 이의신청`]},{c:`감리 업무`,t:`감리자 교체·지정제한 / 실태점검`,s:`주택법 제43조③, 제48조`,l:`${L}주택법/제43조`,b:[`위반사항 묵인 등 사유 시 감리자 교체, 1년 범위 지정 제한 가능`,`사업계획승인권자가 시험·자재확인 이행 실태 점검, 소홀 시 시정명령 또는 교체`]},{c:`감리 업무`,t:`감리자 지정·교체 사유·업무`,s:`주택법 시행령 제47~50조`,l:`${L}주택법시행령/제49조`,b:[`제47조: 300세대 이상은 건진법 등록 건설엔지니어링사업자, 감리원 상주, 타 공사 중복 배치 금지, 착공신고·시험·자재확인 시 서명·날인`,`제48조 교체 사유: 위반 묵인 / 시정통지 3회 이상 잘못 판정 / 미상주 1개월 이상 / 서류 거짓 / 포기`,`제49조: 시공계획·예정공정표·시공도면 검토·확인, 주요 공정 완료 확인, 방수·방음·단열·재해예방·안전관리 등 검토`,`제50조: 이의신청 받은 날부터 10일 이내 회신`]},{c:`감리 업무`,t:`시공상세도 승인 (3일 이내)`,s:`주택건설공사 감리업무 세부기준 제15조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`검토 8항목: 설계도서·관계규정 일치 / 이해 가능 / 시공 가능 / 안전성(주요구조부·주철근 변경 시 구조기술사 서명날인) / 가설시설물은 관련기술사 서명날인 구조계산서 첨부 / 계산 정확성 / 제도 품질 / 유의사항`,`명확히 확인할 상세도: 비계·동바리·거푸집 설치상세도 및 구조계산서, 철근 배근도(유효간격·피복·스페이서·Chair-Bar), 시공·신축이음 등`,`제출일부터 3일 이내 검토·통보. 곤란 시 사유 통보. 통보 없으면 승인 간주`],m:`기한 관리 주의. 고시 2024-595호 이후 개정 여부 확인 필요.`},{c:`감리 업무`,t:`시공확인 (검측·입회)`,s:`주택건설공사 감리업무 세부기준 제17조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`설계도서·시공상세도와 다르면 즉시 공사중지 → 시정지시 → 이행 확인 → 재개 지시`,`검측점검표(별지 제5호), 검측요청서(별지 제6호, 시공자 자체 합격 의견 포함)`,`콘크리트 타설, 매몰 공종은 감리원 반드시 입회`,`불합격 시 사유 통보 → 보완 후 재검측, 미이행 시 사업계획승인권자 즉시 보고`]},{c:`감리 업무`,t:`자재의 확인 및 관리`,s:`주택건설공사 감리업무 세부기준 제20조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`주요자재 관리대장(별지 제9호)`,`반입 시 수급계획 부합, 견본품 일치(시험성적서·품질시험 포함), 설계 물량 일치 확인·기록`,`이상 시 사업주체 통보 → 부당하면 사업계획승인권자 즉시 보고`,`마감자재 목록표·영상물 동일성 확인`]},{c:`감리 업무`,t:`품질관리 및 시험`,s:`주택건설공사 감리업무 세부기준 제21조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`시공 전 설계도서상 재료원 확인, 변경 시 사업주체와 협의`,`견본품 감리사무실 비치 → 반입자재 검수 기준`,`품질시험·검사성과총괄표(별지 제10호), 중점품질관리대상(별지 제11호), 콘크리트 타설 관리대장(별지 제12호)`]},{c:`감리 업무`,t:`안전관리`,s:`주택건설공사 감리업무 세부기준 제22조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`안전관리계획서 착공 전 적정성 검토`,`동절기 등 자체안전점검 계획 수립·실시 여부 확인 (③ 제5호)`,`총괄감리원은 안전관리담당자 지정, 추락·낙하, 중량물, 크레인 등 위험작업 수시 입회`,`사고 시 응급조치 지시, 보고, 공사사고 관리대장(별지 제13호)`]},{c:`감리 업무`,t:`감리자의 의견제시 (7일/14일)`,s:`주택건설공사 감리업무 세부기준 제26조`,l:`https://www.law.go.kr/행정규칙/주택건설공사감리업무세부기준`,b:[`시공자의 공법변경 등 중요 기술사항 요구 시 7일 이내 검토의견서 첨부해 사업주체에 보고`,`전문성 필요 시 14일 이내 비상주감리원 검토의견서 첨부 통보`]},{c:`가설구조물`,t:`가설구조물 구조적 안전성 확인 대상`,s:`건설기술 진흥법 시행령 제101조의2`,l:`${L}건설기술진흥법시행령/제101조의2`,b:[`높이 31m 이상 비계, 브라켓 비계`,`작업발판 일체형 거푸집(갱폼 등), 높이 5m 이상 거푸집·동바리`,`터널 지보공, 높이 2m 이상 흙막이 지보공`,`동력으로 움직이는 가설구조물, 높이 10m 이상 작업발판·안전시설물 일체형, 현장 복합형 가설구조물`,`관계전문가: 해당 시공사에 고용되지 않은 건축구조·토목구조·토질및기초·건설기계 기술사`,`시공 전 시공상세도 + 관계전문가 서명·기명날인 구조계산서 제출`],m:`아파트 현장의 갱폼, 브라켓 비계, 층고 5m 이상 동바리가 대표 대상. 세부기준 제15조①5호와 묶어 검토의견서 근거로 사용.`},{c:`가설구조물`,t:`안전관리계획의 수립`,s:`건설기술 진흥법 시행령 제98조`,l:`${L}건설기술진흥법시행령/제98조`,b:[`대상: 1·2종 시설물, 지하 10m 이상 굴착, 10층 이상 16층 미만 건축물, 타워크레인·항타기 등 사용 공사, 제101조의2 가설구조물 사용 공사 등`,`제출 전 건설사업관리기술인(감리) 검토·확인, 착공 전 제출, 변경 시도 동일`]}],ro=[`주택법`,`주택법 시행령`,`건설기술 진흥법 시행령`,`산업안전보건기준에 관한 규칙`,`주택건설공사 감리업무 세부기준`,`KCS 14 20 12`,`KCS 14 20 40`];function R(e){if(e.includes(`요약`))return`종합 정리`;let t=/^KCS \d+ \d+ \d+/u.exec(e);return t?t[0]:e.replace(/\s*제\d.*$/u,``).trim()}function io(e){let t=ro.indexOf(R(e));return t===-1?ro.length+ +(R(e)===`종합 정리`):t}function ao(e){let t=/제(?<no>\d+)조(?:의(?<sub>\d+))?/u.exec(e);return t?[Number(t.groups?.no),Number(t.groups?.sub??0)]:(e.replace(/^KCS \d+ \d+ \d+/u,``).match(/\d+/gu)??[]).map(Number)}var oo=[...new Set(no.map(e=>e.c))],so=[...no].sort(function(e,t){let n=io(e.s)-io(t.s);if(n)return n;let r=R(e.s).localeCompare(R(t.s),`ko`);if(r)return r;let i=ao(e.s),a=ao(t.s);for(let e=0;e<Math.max(i.length,a.length);e+=1){let t=(i[e]??-1)-(a[e]??-1);if(t)return t}return 0}),co={queryKey:[`laws`],queryFn:async function(){let e=await fetch(`/cm-pocket/laws.json`);if(!e.ok)throw Error(`법령 파일을 받지 못했습니다`);let{built:t,docs:n,arts:r}=await e.json();return{built:t,docs:n,articles:r.map((e,t)=>{let r=n[e[0]];if(!r)throw Error(`조문의 출처를 찾지 못했습니다`);return{id:t,doc:r,row:e,hay:[r.n,e[1],e[2],e[4]].join(` `).toLowerCase()}})}},networkMode:`always`,staleTime:1/0,gcTime:1/0,retry:!1},lo=[[`전체`,()=>!0],[`산업안전보건`,e=>/^산업안전보건(?:법|기준)/u.test(e)],[`건설기술진흥법`,e=>e.startsWith(`건설기술 진흥법`)],[`주택법`,e=>e.startsWith(`주택법`)],[`감리·사업관리`,e=>/감리|사업관리방식/u.test(e)],[`안전·품질 지침`,e=>/표준안전|안전관리 업무|품질관리 업무|산업안전보건관리비|안전보건대장|안전보건교육|타워크레인/u.test(e)],[`건축법`,e=>e.startsWith(`건축법`)],[`건설산업기본법`,e=>e.startsWith(`건설산업기본법`)],[`중대재해`,e=>/중대재해/u.test(e)],[`시설물안전법`,e=>/시설물의 안전/u.test(e)],[`기타 기준`,e=>/주택건설기준|구조기준/u.test(e)]],uo=/(?:이|가|을|를|은|는|에|의|및|으로|로|에서|함|됨|부족|불량|미설치|미흡|없음|안됨|상태|확인|발견|일부|있음)$/u;function es(e){return[...new Set(e.toLowerCase().split(/[\s,.·/()[\]~\-+:;]+/u).map(e=>e.replace(uo,``)).filter(e=>e.length>=2&&!/^\d+(?:cm|mm|m)?$/u.test(e)))]}function ts(e,t,n){let r=es(e),i=r.map(e=>{let n=t.filter(t=>t.hay.includes(e)).length;return{term:e,weight:n?Math.log(t.length/n):0}});return t.map(e=>{let t=0,n=0,a=e.row[2].toLowerCase();for(let{term:r,weight:o}of i)e.hay.includes(r)&&(n++,t+=o*(a.includes(r)?2.5:1));return n<2&&r.length>1&&(t*=.4),/산업안전보건기준|감리업무 세부기준|표준안전/u.test(e.doc.n)&&(t*=1.2),{article:e,score:t}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).slice(0,n).map(e=>e.article)}function ns(e){let t=es(e);return so.map(e=>({note:e,score:t.filter(t=>`${e.t} ${e.b.join(` `)}`.includes(t)).length})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).slice(0,4).map(e=>e.note)}function rs({text:e,select:t,notify:n}){let[r,i]=C.useState(!1),a=C.useRef(null),{data:o,isPending:s}=it({...co,enabled:r});C.useEffect(()=>{r&&a.current?.scrollIntoView({block:`start`})},[r]);let l=C.useMemo(()=>r&&o?ts(e,o.articles,4):[],[r,o,e]),u=r&&!l.length&&!s?ns(e):[];return T.jsxs(T.Fragment,{children:[T.jsxs(`button`,{type:`button`,className:`lawbtn`,id:`lawBtn`,onClick:function(){e.trim()?i(!0):(n(`내용에 발견한 문제를 적어 주세요`),document.querySelector(`#bText`)?.focus())},disabled:r&&s,children:[T.jsx(rr,{weight:`duotone`,"aria-hidden":!0}),T.jsx(`span`,{children:`내용으로 관련 법령 보기`}),T.jsx(`em`,{children:`참고용`})]}),r&&T.jsxs(`div`,{id:`lawBox`,ref:a,children:[T.jsx(`h2`,{className:`cap`,children:`관련 법령 (참고용)`}),T.jsxs(`div`,{className:`group`,id:`lawList`,children:[s&&T.jsx(`div`,{className:`law load`,children:`법령 원문에서 후보를 찾는 중…`}),l.map(e=>T.jsxs(`div`,{className:`law`,children:[T.jsxs(`div`,{className:`art`,children:[e.doc.n,` `,e.row[1],T.jsx(`span`,{className:`badge ok`,children:`원문`}),e.row[5]&&T.jsx(`span`,{className:`badge`,children:`개정 예정`})]}),T.jsx(`h4`,{children:e.row[2]}),T.jsx(c,{to:`/`,hash:`handbook`,onClick:()=>t({article:e}),children:`원문 보기 ›`})]},e.id)),u.map(e=>T.jsxs(`div`,{className:`law`,children:[T.jsx(`div`,{className:`art`,children:e.s}),T.jsx(`h4`,{children:e.t}),T.jsx(c,{to:`/`,hash:`handbook`,onClick:()=>t({title:e.t}),children:`핵심 정리 보기 ›`})]},e.t)),!s&&!l.length&&!u.length&&T.jsx(`div`,{className:`law load`,children:`맞는 조항을 찾지 못했습니다. 내용을 조금 더 구체적으로 적어 보세요.`})]}),T.jsx(`p`,{className:`foot`,children:`내용의 단어로 찾은 참고 정보입니다. 적용 전 원문을 확인하세요.`})]})]})}var is={bSite:`구미 대광로제비앙`,bWork:`가설공사(비계)`,bLoc:`105동 외부 3층`,bText:`시스템비계 밑받침 하부 지반 침하`,bDate:``},as=[[`bSize`,`크기`,[[`s`,`작게`],[`m`,`보통`],[`l`,`크게`]]],[`bStyle`,`색`,[[`white`,`흰색`],[`green`,`칠판`]]],[`bPos`,`위치`,[[`tl`,`↖`,`왼쪽 위`],[`tr`,`↗`,`오른쪽 위`],[`bl`,`↙`,`왼쪽 아래`],[`br`,`↘`,`오른쪽 아래`]]]];function os({select:e,notify:t}){let[n,r]=C.useState(ui),[i,a]=C.useState(()=>di(n));function o(e,t){let i={...n,[e]:t};r(i);let{bSite:a,bWork:o,bSize:s,bStyle:c,bPos:l}=i;F(oi,{bSite:a,bWork:o,bSize:s,bStyle:c,bPos:l})}function s(e,t){let n={...i,[e]:t};a(n),F(si,{site:n.bSite,work:n.bWork})}function c(e){if(e!==`bSite`&&e!==`bWork`)return;let t=n[e].trim();t&&s(e,[t,...i[e].filter(e=>e!==t)].slice(0,20))}return T.jsxs(T.Fragment,{children:[T.jsx(to,{board:n,lists:i,choose:o,update:s}),T.jsxs(`div`,{className:`board-columns`,children:[T.jsxs(`div`,{className:`board-fields`,children:[T.jsxs(`div`,{className:`group`,children:[T.jsx(`h2`,{className:`cap`,children:`보드 내용`}),Object.keys(N).map(e=>{let t={id:e,placeholder:is[e],value:n[e],onBlur:()=>c(e)};return T.jsxs(`div`,{className:e===`bText`?`cellrow top`:`cellrow`,children:[T.jsx(`label`,{htmlFor:e,children:N[e]}),e===`bText`?T.jsx(`textarea`,{...t,onChange:t=>o(e,t.target.value)}):T.jsx(`input`,{...t,type:e===`bDate`?`date`:`text`,onChange:t=>o(e,t.target.value)})]},e)}),T.jsx(`p`,{className:`foot`,children:`빈칸은 보드에 표시되지 않아요. 새 현장명과 공종은 빠른 선택에 저장돼요.`})]}),T.jsx(rs,{text:n.bText,select:e,notify:t},n.bText)]}),T.jsxs(`div`,{className:`board-media`,children:[T.jsxs(`div`,{className:`group`,children:[T.jsx(`h2`,{className:`cap`,children:`보드 모양`}),as.map(([e,t,r])=>T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:t}),T.jsx(M,{label:t,id:e,value:n[e],options:r,onSelect:t=>o(e,t)})]},e))]}),T.jsx(da,{board:n,notify:t,reset:()=>r({...n,bLoc:``,bText:``,bDate:P()})})]})]})]})}var ss={ts:`start`,te:`end`},cs=new Set([`c`,`z`,`x`,`g`,`k`,`b`,`r`,`a`,`s`]);function z({x:e,y:t,anchor:n,text:r,className:i}){return T.jsx(`text`,{x:e,y:t,textAnchor:n,className:i,children:r.split(`|`).map((t,n)=>T.jsx(`tspan`,{x:e,dy:n?14:0,children:t},t))})}var B=e=>e.split(`|`).length-1;function ls(e){let[t=``,...n]=e.split(` `);if(cs.has(t))return T.jsx(`path`,{className:`d-${t}`,d:n.join(` `)});if(t.startsWith(`m`)){let[e=0,r=0]=n.slice(0,2).map(Number),i=n.slice(2).join(` `),a={mr:-1,ml:1}[t];return a?T.jsxs(T.Fragment,{children:[T.jsx(`path`,{className:`d-m`,d:`M${e+a} ${r}L${e+a*8} ${r-5}V${r+5}Z`}),T.jsx(z,{className:`d-n`,x:e+a*11,y:r+4,anchor:a>0?`start`:`end`,text:i})]}):T.jsxs(T.Fragment,{children:[T.jsx(`path`,{className:`d-m`,d:`M${e} ${r-1}L${e-5} ${r-8}H${e+5}Z`}),T.jsx(z,{className:`d-n`,x:e,y:r-12-B(i)*14,anchor:`middle`,text:i})]})}if(t.startsWith(`o`)||t.startsWith(`p`))return n.map(e=>{let[n,r]=e.split(`,`);return T.jsx(`circle`,{className:`d-o${t.slice(1)}`,cx:n,cy:r,r:t.startsWith(`p`)?2.2:3.2},e)});if(t.startsWith(`t`)){let[e=0,r=0]=n.slice(0,2).map(Number),i=ss[t]??`middle`;return T.jsx(z,{x:e,y:r,anchor:i,text:n.slice(2).join(` `)})}let[r=0,i=0,a=0]=n.slice(0,3).map(Number);if(t===`l`){let e=Number(n[3]),t=n.slice(4).join(` `),o=a>=r;return T.jsxs(T.Fragment,{children:[T.jsx(`path`,{className:`d-l`,d:`M${r} ${i}L${a} ${e}`}),T.jsx(`circle`,{className:`d-l`,cx:r,cy:i,r:`2`}),T.jsx(z,{x:a+(o?4:-4),y:e+4-B(t)*7,anchor:o?`start`:`end`,text:t})]})}let o=n.slice(3).join(` `);return t===`h`||t===`j`?T.jsxs(T.Fragment,{children:[T.jsx(`path`,{className:`d-h`,d:`M${r} ${a}H${i}M${r} ${a-4}V${a+4}M${i} ${a-4}V${a+4}`}),T.jsx(z,{className:`d-n`,x:(r+i)/2,y:t===`h`?a-7-B(o)*14:a+16,anchor:`middle`,text:o})]}):T.jsxs(T.Fragment,{children:[T.jsx(`path`,{className:`d-h`,d:`M${a} ${r}V${i}M${a-4} ${r}H${a+4}M${a-4} ${i}H${a+4}`}),T.jsx(z,{className:`d-n`,x:a+(t===`v`?7:-7),y:(r+i)/2+4-B(o)*7,anchor:t===`v`?`start`:`end`,text:o})]})}function us({caption:e,height:t,art:n}){return T.jsxs(`figure`,{children:[T.jsx(`svg`,{viewBox:`0 0 340 ${t}`,role:`img`,"aria-label":e,children:n.split(`
`).map(e=>e.trim()).filter(Boolean).map((e,t)=>T.jsx(`g`,{children:ls(e)},t))}),T.jsx(`figcaption`,{children:e})]})}var V=(e,t,n)=>({caption:e,height:t,art:n}),ds=e=>`
  c M18 ${e-14}H40V${e}H164V${e-14}H198V${e}H322V${e-14}H336V${e+104}H322V${e+50}H198V${e+104}H164V${e+50}H40V${e+104}H18Z
  h 40 164 18 L1
  h 198 322 18 L2`,ec=(e,t)=>`
  b M336 ${e+8}H29A6 6 0 0 0 23 ${e+14}V${e+66}
  b M28.5 ${e+66}V${e+20}A6 6 0 0 1 34.5 ${e+14}H71
  b M96 ${e+14}H108L112 ${e+8}M127 ${e+14}H235M254 ${e+14}H266L270 ${e+8}M285 ${e+14}H336
  r M55.5 ${e+36}H148.5M213.5 ${e+36}H306.5
  r ${t?`M28 ${e+42}H176M186 ${e+42}H336`:`M34.5 ${e+92}V${e+48}A6 6 0 0 1 40.5 ${e+42}H154L160 ${e+36}H188M176 ${e+42}H336`}`,tc=(e,t,n)=>[40,198].map((r,i)=>`j ${r} ${r+31} ${e} ${t.replace(`#`,`L${i+1}`)}
        j ${r+31} ${r+93} ${e} ${n}
        j ${r+93} ${r+124} ${e} ${t.replace(`#`,`L${i+1}`)}`).join(`
`);function H(e){let t=e===`closed`||e===`open`?`압축이음`:`연속 또는 B급`;return`${ds(98)}
    ${ec(98,e===`closed`)}
    h 40 71 44 0.25L1
    h 127 164 44 ①
    h 198 235 44 ①
    ${e===`seismic`?`h 285 322 44 0.3L2`:``}
    h 23 40 72 ②
    h 97 113 72 ${t}
    h 255 271 72 ${t}
    ${e===`closed`?`j 28 40 164 150
           j 164 176 164 150
           j 186 198 164 150`:`l 182 137 204 166 연속 또는 B급 인장이음`}
    j 40 55.5 190 0.125L1
    j 148.5 164 190 0.125L1
    j 198 213.5 190 0.125L2
    j 306.5 322 190 0.125L2
    ${tc(216,`단부|0.25#`,`중앙부`)}`}function U(e){let t=[47,53,59,65,71],n=[...t,83.4,95.8,108.2,120.6,...t.map(e=>204-e)],r=e===`seismic`?`50mm`:`S/2`,i=[40,133,198,291].map(e=>`h ${e} ${e+31} 44 0.25L${e<170?1:2}`).join(`
`);return`${ds(76)}
    z M40 76H71V126H40ZM133 76H164V126H133ZM198 76H229V126H198ZM291 76H322V126H291Z
    s ${[...n,...n.map(e=>e+158)].map(e=>`M${e} 82V120`).join(``)}
    ${ec(76,e===`closed`)}
    ${e===`seismic`?`w 76 126 16 h`:i}
    j 40 47 142 ${r}
    j 157 164 142 ${r}
    j 198 205 142 ${r}
    j 315 322 142 ${r}
    ${e===`seismic`?tc(190,`2h|후프철근`,`중앙부|폐쇄형`):tc(190,`단부|0.25#`,`중앙부`)}`}var W=(e,t)=>`
  c M${t===`both`?`${e-32} 24`:`${e-12} 24`}H${e+76}V54H${e+56}V130H${e-12}${t===`both`?`V54H${e-32}`:``}Z
  ob ${e+7},39 ${e+37},39
  or ${e+6},114 ${e+38},114`,G=(e,t)=>`
  s M${e+13} 50L${e+1} 37V114A6 6 0 0 0 ${e+6} 120H${e+38}A6 6 0 0 0 ${e+43} 114V37L${e+31} 50
  s ${t?`M${e+7} 55L${e-4} 43V36`:`M${e-4} 50V36`}A5 5 0 0 1 ${e+1} 31H${e+43}A5 5 0 0 1 ${e+48} 36V50`,nc=(e,t)=>`s M${t?e-16:e+16} 32H${e}V120H${e+44}V32H${t?e+60:e+28}`,K=(e,t,n)=>`
  c M30 30H56V56H284V30H310V150H284V120H56V150H30Z
  z ${e}
  z ${t}
  g M56 88H284
  t 43 92 기둥
  t 297 92 기둥
  ${n}`,rc=`h 56 113 24 Ln/4
  h 113 227 24 Ln/2
  h 227 284 24 Ln/4`,ic=(e,t,n,r)=>V(e,202,`c M10 44H${t+164}V76H${t+130}V166H40V76H10Z
     z M130 76H${t+130}V166H130Z
     s M49 56H119V156H49Z
     ob 56,62 112,62
     or 56,150 112,150
     a M100 62V51H${t+121}V160H100V150
     oa ${t+115},57 ${t+115},154
     g M100 34V48M130 34V72
     h 100 130 32 압축 정착길이
     j 40 130 100 b
     j 130 ${t+130} 178 B
     l ${t+115} 57 ${t+150} 24 ${n}
     l ${t+121} 116 ${t+146} 112 ${r}
     l ${t+115} 154 ${t+146} 158 ${n}`),ac={id:`beam`,name:`보`,groups:[{title:`배근`,details:[{no:`3.1 a`,title:`내부보 · 폐쇄형 스터럽`,sheet:`S-105`,figures:[V(`주철근`,252,H(`closed`)),V(`스터럽 (파란 구간이 단부)`,226,U(`closed`)),V(`폐쇄형 스터럽`,144,W(148,`both`)+G(148,!1))],notes:[`① 내부 받침부의 상부근은 0.3L1과 0.3L2 중 큰 값까지 양쪽으로 연장`,`② 외부 받침부는 표준갈고리가 있는 인장 정착길이 확보`,`받침부까지 연장하는 하부근은 중앙부 하부근의 1/4 이상(단순부재는 1/3 이상), 받침부 안으로 150`,`첫 스터럽은 기둥 면에서 S/2`]},{no:`3.1 b`,title:`내부보 · 개방형 스터럽`,sheet:`S-105`,figures:[V(`주철근`,252,H(`open`)),V(`스터럽 (파란 구간이 단부)`,226,U(`open`)),V(`개방형 스터럽 두 가지`,144,`${W(66,`both`)}
               ${nc(66,!0)}
               ${W(230,`both`)}
               ${nc(230,!1)}`)],notes:[`① 내부 받침부의 상부근은 0.3L1과 0.3L2 중 큰 값까지 양쪽으로 연장`,`② 외부 받침부는 표준갈고리가 있는 인장 정착길이 확보`,`받침부를 지나는 하부근은 1/4 이상(단순부재는 1/3 이상)을 연속하거나 B급 인장이음, 외단부는 갈고리로 정착`,`상부 중앙의 이음은 압축이음`]},{no:`3.1 c`,title:`테두리보`,sheet:`S-105`,figures:[V(`주철근`,252,H(`edge`)),V(`스터럽 (파란 구간이 단부)`,226,U(`open`)),V(`폐쇄형 스터럽 (후프철근)`,144,W(140,`right`)+G(140,!0))],notes:[`① 내부 받침부의 상부근은 0.3L1과 0.3L2 중 큰 값까지 양쪽으로 연장`,`② 외부 받침부는 표준갈고리가 있는 인장 정착길이 확보`,`연속 상부근은 양쪽 받침부 상부근의 1/6 이상, 연속 하부근은 중앙부 하부근의 1/4 이상(단순부재는 1/3 이상)`,`연속하지 않으면 B급 인장이음`]},{no:`3.2`,title:`내진 설계 (중간모멘트골조)`,sheet:`S-105`,figures:[V(`주철근`,252,H(`seismic`)),V(`스터럽`,226,U(`seismic`))],notes:[`기둥 면에서 부재 높이의 2배(2h) 구간은 폐쇄형 스터럽, 첫 스터럽은 50mm`,`2h 구간의 간격은 d/4, 주철근 지름의 8배, 스터럽 지름의 24배, 300mm 중 최솟값 이하`,`그 밖의 구간도 전 길이에 걸쳐 d/2 이하`,`연속 상부근은 양쪽 받침부 상부근의 1/5 이상`,`연속 하부근은 받침부 상부근의 1/3 이상, 양단 상부근의 1/5 이상, 중앙부 하부근의 1/4 이상(단순부재는 1/3 이상)`,`① 상부근은 0.3L1과 0.3L2 중 큰 값, ② 외부 받침부는 갈고리 정착길이`,`중간모멘트골조와 전이부재의 주철근은 내진용 철근(SD400S, SD500S, SD600S) 사용. 구조일반사항에 적힌 근거는 KDS 41 17 00 9.3.1`]},{no:`3.3`,title:`스터럽 형태`,sheet:`S-106`,figures:[V(`폐쇄형: 슬래브가 있는 보`,182,`${W(38,`both`)}
               ${G(38,!1)}
               ${W(144,`right`)}
               ${G(144,!0)}
               ${W(260,`both`)}
               ${G(260,!0)}
               t 60 152 (a) 비내진|내부보
               t 226 152 (b) 테두리보, 내진상세 적용 보|(후프철근)`),V(`폐쇄형: (c) 양쪽에 슬래브 없음, (d) 그 밖의 형태`,196,`c M10 34H78V150H10Z
               s M18 42H70V142H18ZM29 45L41 57M21 53L33 65M59 45L47 57M67 53L55 65
               ob 25,49 63,49
               or 25,135 63,135
               t 44 22 135° 갈고리
               t 44 172 여유길이 6db
               s M130 142V42H172V142M125 48V147H177V48
               w 48 142 118 ①
               s M212 106V42H254V106M207 78V142H259V78
               w 78 106 200 ②
               s M294 106V42H330V142H289V78
               w 78 106 282 ②
               ts 116 172 ① 450mm 이상
               ts 226 172 ② 1.3ld
               t 224 22 비틀림이 큰 부재에는 쓰지 않음`),V(`개방형`,138,`c M10 24H110V50H92V124H28V50H10Z
               s M18 32H36V116H84V32H102
               c M120 24H220V50H202V124H138V50H120Z
               s M164 32H146V116H194V32H176
               c M230 24H330V50H316V124H244V50H230Z
               s M266 32H252V116H280V32M294 32H308V116H280
               ob 42,38 78,38 152,38 188,38 258,38 275,38 285,38 302,38
               or 42,110 78,110 152,110 188,110 258,110 275,110 285,110 302,110`),V(`후프철근과 연결철근(Cross-tie)`,196,`s M61 48L52 38A6 6 0 0 1 57 28H106A6 6 0 0 1 112 34V48
               t 84 18 B 연결철근
               s M20 72H74V166H20ZM32 75L44 87M23 84L35 96
               s M112 88L100 75V166H154V75L142 88
               t 47 186 A 후프철근
               t 127 186 C U형 스터럽
               l 112 42 178 38 90° 여유길이|6db, 75mm 이상
               l 145 85 178 84 135° 여유길이|6db, 75mm 이상
               ts 182 126 연결철근은 매 단 설치,|90° 갈고리 위치는|번갈아 배치`),V(`후프철근 설치 단면`,176,`c M14 30H156V58H142V142H28V58H14Z
               s M36 38H104V134H36ZM66 40H134V132H66ZM38 40L52 52M132 42L118 54
               ob 42,46 74,46 97,46 128,46
               or 42,126 74,126 97,126 128,126
               t 85 160 A 2개 겹침
               c M184 30H326V58H312V142H198V58H184Z
               s M206 42V134H304V42M206 42L219 54M304 42L291 54
               s M238 42V134M272 42V134M238 42L249 53M272 42L261 53
               s M203 47L209 37H301V49
               ob 212,46 244,46 266,46 298,46
               or 212,128 244,128 266,128 298,128
               t 255 160 C 2개 + B`)],notes:[`개방형은 비틀림이 없고 전단으로만 배근하는 보, 내진 설계 대상이 아닌 보에 사용`,`겹침형 폐쇄스터럽은 비틀림이 크게 생기는 부재에 쓰지 않음`,`한쪽에만 슬래브가 있는 테두리보처럼 비틀림이 작용하는 보와 내진상세 적용 보에는 후프철근을 반드시 적용`]}]},{title:`정착·이음`,details:[{no:`3.4·3.5`,title:`캔틸레버 보, 큰 보와 작은 보의 정착`,sheet:`S-106`,figures:[V(`캔틸레버 보`,250,`c M84 64H322V132H160V234H84Z
               s M92 96H152M92 114H152M92 132H152M92 150H152M92 168H152M92 186H152M92 204H152M92 222H152
               s M173 70V126M191 70V126M209 70V126M227 70V126M245 70V126M263 70V126M281 70V126M299 70V126
               b M313 112V79A6 6 0 0 0 307 73H98A6 6 0 0 0 92 79V130
               b M99 234V86A6 6 0 0 1 105 80H128M146 234V86A6 6 0 0 1 152 80H166
               r M126 88H316M126 124H316
               h 92 160 40 표준갈고리가 있는|인장 정착길이
               w 73 130 62 90°|표준갈고리
               w 88 96 80
               l 92 92 70 158 S/2
               j 126 160 144 150
               j 160 173 144 S/2
               l 290 88 262 158 슬래브 하부근
               md 270 64 캔틸레버 보
               mr 84 200 기둥`),V(`큰 보와 작은 보`,198,`c M66 60H326V140H150V172H66Z
               s M82 68H134A6 6 0 0 1 140 74V156A6 6 0 0 1 134 162H82A6 6 0 0 1 76 156V74A6 6 0 0 1 82 68ZM131 80L119 92
               s M163 66V134M184 66V134M205 66V134M226 66V134M247 66V134M268 66V134M289 66V134M310 66V134
               ob 134,74.5
               or 82.5,155.5 133.5,155.5
               b M326 82H92A6 6 0 0 0 86 88V130
               r M116 130H326
               h 86 150 36 표준갈고리가 있는|인장 정착길이
               l 86 112 60 112 90°|표준갈고리
               j 116 150 146 150
               j 150 163 146 S/2
               md 250 60 작은 보
               mr 66 80 큰 보`)],notes:[`상부근은 표준갈고리가 있는 인장 정착길이를 확보하고 90°로 꺾어 정착`,`하부근은 받침부 안으로 150`,`캔틸레버 경간이 짧으면 기둥 철근을 휘어서 가공`]},{no:`3.6`,title:`층 레벨이 다른 보`,sheet:`S-106`,figures:[V(`(a) e/D ≤ 1/6 또는 e ≤ 75mm`,196,`c M140 20H200V74H320V128H200V160H140V114H20V60H140Z
               b M20 68H140L200 82H320
               r M20 106H174M166 120H320
               j 140 174 134 150
               h 166 200 112 150
               v 60 74 214 e
               w 114 128 128 e
               j 140 200 172 D
               t 170 44 기둥
               t 60 91 보
               t 280 101 보`),V(`(b) e/D > 1/6 또는 e > 75mm`,232,`c M140 20H200V90H320V158H200V194H140V128H20V60H140Z
               b M20 68H184A6 6 0 0 1 190 74V114M108 100H320
               r M20 120H174M166 150H320
               h 140 190 42 ldh
               h 108 200 92 인장 정착길이
               j 140 174 132 150
               j 166 200 168 150
               v 60 90 214 e
               w 128 158 128 e
               j 140 200 206 D
               t 60 98 보
               t 280 128 보`)],notes:[`(a) 상부근은 기둥 안에서 굽혀 연속, 하부근은 양쪽에서 150씩 정착`,`(b) 높은 쪽 상부근은 갈고리(ldh), 낮은 쪽 상부근은 인장 정착길이로 각각 정착`]},{no:`3.8`,title:`보의 이음 위치`,sheet:`S-106`,figures:[V(`일반보`,168,K(`M113 56H227V88H113Z`,`M56 88H113V120H56ZM227 88H284V120H227Z`,`${rc}
                 t 170 76 상부근
                 t 84 108 하부근
                 t 256 108 하부근
                 j 56 284 138 Ln`)),V(`중간모멘트골조·특별지진하중 적용 보`,194,K(`M113 56H227V88H113Z`,`M78 88H142V120H78ZM198 88H262V120H198Z`,`${rc}
                 t 170 76 상부근
                 t 110 108 하부근
                 t 230 108 하부근
                 j 56 78 136 D 이상
                 j 142 198 136 Ln/4
                 j 262 284 136 D 이상
                 j 56 284 164 Ln`)),V(`지중보: 지반력·수압을 받지 않음`,170,K(`M113 56H227V88H113Z`,`M84 88H113V120H84ZM227 88H256V120H227Z`,`h 56 113 24 Ln/4
                 h 227 284 24 Ln/4
                 t 170 76 상부근
                 l 98 104 124 104 하부근
                 j 56 284 138 Ln`)),V(`지중보: 지반력·수압을 받음`,170,K(`M84 56H113V88H84ZM227 56H256V88H227Z`,`M113 88H227V120H113Z`,`h 56 113 24 Ln/4
                 h 227 284 24 Ln/4
                 l 98 72 124 72 상부근
                 t 170 108 하부근
                 j 56 284 138 Ln`))],notes:[`파란 구간이 바람직한 이음 위치, 나머지는 이음하면 좋지 않은 위치`,`중간모멘트골조와 특별지진하중 적용 보의 겹침이음은 기둥 면에서 보 춤(D) 이상, 최소 1,500mm 떨어진 구간에 적용`]}]},{title:`보강·덧살·이어치기`,details:[{no:`3.7`,title:`보 관통 슬리브 보강`,sheet:`S-106`,figures:[V(`슬리브를 둘 수 있는 범위`,168,`c M30 30H56V56H284V30H310V146H284V116H56V146H30Z
               z M113 76H227V96H113Z
               h 56 113 24 Ln/4
               h 113 227 24 Ln/2
               h 227 284 24 Ln/4
               v 76 96 236 H/3 이하
               j 56 284 136 Ln
               t 170 90 바람직한 범위
               t 43 46 기둥
               t 297 46 기둥
               t 84 90 보`),V(`크기와 간격`,166,`c M30 36H98V54H82V124H46V54H30Z
               z M46 84H82V104H46Z
               w 36 124 22 H
               v 104 124 88 d
               c M128 36H326V124H128Z
               g M128 54H326
               z M157 94A10 10 0 1 0 177 94A10 10 0 1 0 157 94ZM217 94A10 10 0 1 0 237 94A10 10 0 1 0 217 94ZM277 94A10 10 0 1 0 297 94A10 10 0 1 0 277 94Z
               j 227 287 138 구경의 3배 이상
               l 167 86 186 20 관통구 (지름 H/3 이하)
               t 64 142 단면`),V(`보강근`,190,`c M8 32H270V152H8Z
               b M8 40H270
               r M8 144H270
               k M134 94A16 16 0 1 0 166 94A16 16 0 1 0 134 94Z
               a M96 46H128L218 138H240M50 46H76L166 138H190M204 46H172L82 138H60M250 46H224L134 138H110
               a M70 75H230M70 113H230
               s M128 40V144M172 40V144M141 40V76M150 40V74M159 40V76M141 112V144M150 114V144M159 112V144
               h 134 166 24 H/3 이하
               j 60 82 160 12db 이상
               l 159 54 282 28 상부 늑근
               l 172 66 282 50 보강 늑근
               l 205 65 282 76 경사근|(복배근)
               l 222 113 282 108 횡근|(복배근)
               l 159 128 282 136 하부 늑근`)],tables:[[[`보 춤 H`,`500~700`,`700~900`,`900`],[`최소 d`,`150`,`200`,`250`]],[[`관통구`,`경사근`,`보강 늑근`,`횡근`,`상하 늑근`],[`100 미만`,`2-HD13`,`2-HD13`,`2-HD13`,`없음`],[`100~199`,`4-HD13`,`2-HD13`,`2-HD13`,`3-HD13`],[`200~250`,`4-HD16`,`2-HD16`,`2-HD16`,`4-HD13`]]],notes:[`보 단부는 피하고, 보 춤의 중심 부근에 배치`,`지름이 보 춤의 1/10 이하이면 보강하지 않아도 됨`,`경사근과 횡근은 복배근, 횡근은 관통구가 나란히 있을 때 해당`,`지름이 250을 넘으면 반드시 구조 검토`,`구조설계자와 협의한 뒤 적용`]},{no:`3.9`,title:`보 측면 덧살`,sheet:`S-106`,figures:[ic(`100 ≤ B < 150`,30,`HD16`,`HD10, 보 스터럽과|같은 간격`),ic(`150 ≤ B < 200`,44,`보 주근과 동일`,`HD10, 보 스터럽과|같은 간격`),ic(`200 ≤ B < 2b/3`,62,`보 주근과 동일`,`보 스터럽과 같은|지름·간격`)],tables:[[[`덧살 폭 B`,`① 주근`,`② 띠철근`],[`100 이상 150 미만`,`HD16`,`HD10, 보 스터럽 간격`],[`150 이상 200 미만`,`보 주근과 동일`,`HD10, 보 스터럽 간격`],[`200 이상 2b/3 미만`,`보 주근과 동일`,`보 스터럽 지름·간격과 동일`]]],notes:[`덧살 철근은 기존 보 안으로 압축철근 정착길이만큼 정착`,`덧살 폭이 2b/3 이상이면 별도 산정`]},{no:`3.10`,title:`보 상·하단 덧살`,sheet:`S-106`,figures:[V(`상단 덧살 (보 중앙부)`,192,`c M30 80H310V160H30Z
               z M30 44H200V80H30Z
               s M48 88V152M72 88V152M96 88V152M120 88V152M144 88V152M168 88V152M216 88V152M240 88V152M264 88V152M288 88V152
               a M30 52H184A6 6 0 0 1 190 58V122M60 52V116M84 52V116M108 52V116M132 52V116M156 52V116
               b M30 88H310
               r M30 152H310
               v 44 80 214 100~150
               v 80 122 204 압축 정착길이
               l 100 52 120 24 2-HD16, 띠철근은 스터럽 간격`),V(`상단 단차 (보 중앙부)`,196,`c M30 80H310V160H30Z
               z M30 44H200V80H30Z
               s M48 52V152M72 52V152M96 52V152M120 52V152M144 52V152M168 52V152M216 88V152M240 88V152M264 88V152M288 88V152
               b M30 52H184A6 6 0 0 1 190 58V130M90 88H310
               r M30 152H310
               l 80 52 96 24 보 상부근
               v 44 80 214 150 이상
               v 80 130 204 인장 정착길이
               j 90 200 170 인장 정착길이`),V(`하단 덧살 (보 양단부)`,186,`c M30 24H310V104H30Z
               z M30 104H200V140H30Z
               s M48 32V96M72 32V96M96 32V96M120 32V96M144 32V96M168 32V96M216 32V96M240 32V96M264 32V96M288 32V96
               a M30 132H184A6 6 0 0 0 190 126V62M60 132V68M84 132V68M108 132V68M132 132V68M156 132V68
               b M30 32H310
               r M30 96H310
               v 104 140 214 100~150
               v 62 104 204 압축 정착길이
               l 100 132 120 162 HD16, 띠철근은 스터럽 간격`),V(`하단 단차 (보 양단부)`,190,`c M30 40H310V120H30Z
               z M30 120H200V156H30Z
               s M48 48V148M72 48V148M96 48V148M120 48V148M144 48V148M168 48V148M216 48V112M240 48V112M264 48V112M288 48V112
               b M30 48H310
               r M30 148H184A6 6 0 0 0 190 142V70M90 112H310
               l 80 148 96 172 보 하부근
               v 120 156 214 150 이상
               v 70 120 204 인장 정착길이
               h 90 200 30 인장 정착길이`),V(`단면: 상단 덧살 / 상단 단차`,188,`c M20 44H150V72H120V160H50V72H20Z
               z M50 44H120V84H50Z
               s M60 90H110V154H60Z
               a M56 122V52H114V122
               oa 62,58 108,58
               ob 66,96 104,96
               or 66,148 104,148
               v 84 122 130 압축|정착길이
               l 108 58 140 26 HD16
               t 85 180 상단 덧살
               c M196 44H326V72H296V160H226V72H196Z
               z M226 44H296V84H226Z
               s M236 52H286V154H236Z
               ob 242,58 280,58
               or 242,148 280,148
               l 280 58 284 26 보 상부근
               t 261 180 상단 단차`),V(`단면: 하단 덧살 / 하단 단차`,188,`c M20 24H150V52H120V156H50V52H20Z
               z M50 116H120V156H50Z
               s M60 34H110V110H60Z
               a M56 78V148H114V78
               ob 66,40 104,40
               or 66,104 104,104
               oa 62,142 108,142
               v 78 116 130 압축|정착길이
               l 62 142 40 142 HD16
               t 85 180 하단 덧살
               c M196 24H326V52H296V156H226V52H196Z
               z M226 116H296V156H226Z
               s M236 34H286V148H236Z
               ob 242,40 280,40
               or 242,142 280,142
               l 280 142 298 158 하부근
               t 261 180 하단 단차`)],notes:[`덧살은 압축측일 때의 상세. 상단 덧살이 양단부에, 하단 덧살이 중앙부에 있으면(인장측) 인장 정착길이를 적용하고 구조기술자 확인`,`단차에 압축 정착길이를 쓰려면 책임구조기술자 확인`]},{no:`3.11`,title:`보 이어치기 접합부`,sheet:`S-106`,figures:[V(`이어치는 면의 보강`,232,`c M14 54H286V152H14Z
               z M14 54H156V103H164V152H14Z
               b M14 64H286
               r M14 142H286
               a M76 87H248M76 119H248
               s M130 58V148M147 58V148M181 58V148M198 58V148
               h 76 156 40 인장 정착길이
               h 156 164 40 40
               h 164 248 40 인장 정착길이
               v 54 87 294 D/3
               v 87 119 294 D/3
               v 119 152 294 D/3
               v 54 152 324 D
               j 130 147 164 75
               j 147 164 164 75
               j 164 181 164 75
               j 181 198 164 75
               t 48 107 먼저 친 부분
               l 270 64 276 22 보 상부근
               l 272 142 284 168 보 하부근
               l 84 87 83.6 184 보강철근
               l 84 119 83.6 184
               l 164 134 163.6 210 거친면 처리 (메탈라스)
               l 198 134 226 206 스터럽`),V(`보 단면`,150,`c M110 12H210V138H110Z
               s M120 22H200V128H120ZM122 24L136 36M198 24L184 36
               ob 127,30 149,30 171,30 193,30
               or 127,121 149,121 171,121 193,121
               oa 126,60 194,60 126,90 194,90
               l 194 60 232 60 보강철근
               l 194 90 232 90 보강철근
               l 171 30 232 24 보 상부근
               l 171 121 232 118 보 하부근`)],tables:[[[`보 폭`,`보강철근`],[`400 이하`,`HD13`],[`600 이하`,`HD16`],[`900 이하`,`HD19`],[`1,200 이하`,`HD22`],[`1,600 이하`,`HD25`],[`2,000 이하`,`HD29`]]],notes:[`보강철근은 보 춤(D)의 1/3 지점마다 넣고, 이음면 양쪽으로 인장 정착길이 확보`,`이음면의 40 구간은 정착길이에 넣지 않음`,`이음면 앞뒤로 스터럽을 75 간격으로 배치`,`이음면은 거칠게 처리(메탈라스)`]}]}]},q=(e,t,n)=>Array.from({length:Math.floor((t-e)/n)+1},(t,r)=>e+r*n),J=(e,t=134,n=186)=>`s ${e.map(e=>`M${t} ${e}H${n}`).join(``)}`,oc=(e,t,n,r)=>Math.round((e+(t-e)*r/(n-1))*10)/10;function Y(e,t,n,[r,i],[a,o],s,c=!1){let[l,u,d,f]=[e+7,t+7,e+n-7,t+n-7],p=e=>oc(l+5,d-5,r,e),m=e=>oc(u+5,f-5,i,e),h=new Set;for(let e=0;e<r;e++)h.add(`${p(e)},${u+5}`).add(`${p(e)},${f-5}`);for(let e=0;e<i;e++)h.add(`${l+5},${m(e)}`).add(`${d-5},${m(e)}`);let g=s===135?`M${l} ${u+7}L${l+11} ${u+18}M${l+7} ${u}L${l+18} ${u+11}`:`M${l+3} ${u+3}H${l+17}M${l+3} ${u+3}V${u+17}`;return`c M${e} ${t}H${e+n}V${t+n}H${e}Z
    s M${l} ${u}H${d}V${f}H${l}Z${g}${a.map(e=>`M${p(e)+3} ${u}V${f}`).join(``)}${o.map(e=>`M${l} ${m(e)+3}H${d}`).join(``)}
    ob ${[...h].join(` `)}
    pa ${c?[...h].map(t=>{let[r=0,i=0]=t.split(`,`).map(Number);return`${r+(r>e+n/2?-5.5:5.5)},${i}`}).join(` `):``}`}var sc=[[1],[1]],cc=[[1,2],[1,2]];function lc(e,t,n){let r=([e,t,n],r)=>`${Y(r,10,88,[3,3],sc,e,t)}
     ${Y(r,138,88,[4,4],cc,e,t)}
     t ${r+44} 114 ${n}
     t ${r+44} 242 ${n}`;return V(e,262,`${r(t,46)}
${r(n,206)}`)}var uc=e=>e?`c M96 34H300V74H190V222H300V262H190V412H222V446H98V412H130V262H96V222H130V74H96Z`:`c M130 34H300V74H190V222H300V262H190V412H222V446H98V412H130Z`,dc=`b M160 222V50M138 222V48A6 6 0 0 1 144 42H168
  b M182 222V54A6 6 0 0 0 176 48H152`,el=e=>`
  r ${e?`M96 68H300M96 256H300`:`M142 48H300M142 236H300`}
  h 144 168 24 90° 표준갈고리`;function tl(e){let[t,n]=e?[68,256]:[48,236],r=e?88:122,i=e?`Ls,|Lsc`:`Ls`;return V(`기둥 입면`,468,`${uc(e)}
     ${J([...q(t+9,206,18),213,...q(n+9,396,18),403])}
     ${el(e)}
     ${dc}
     b M138 412V282L145 222V166M182 412V282L175 222V166M154 412V186
     a M167 304V166
     a M120 438H139A6 6 0 0 0 145 432V360M200 438H181A6 6 0 0 1 175 432V360
     w ${t} ${t+9} ${r} S1/2
     ${e?``:`w 57 75 ${r} S1`}
     w 213 222 ${r} S1/2
     w ${n} ${n+9} ${r} S2/2
     ${e?``:`w 245 263 ${r} S2`}
     w 403 412 ${r} S2/2
     w 166 222 ${e?56:84} ${i}
     w 360 412 ${e?56:84} ${i}
     v ${t+45} ${t+63} 200 S1
     v ${t+63} ${t+81} 200 S1
     v ${n+81} ${n+99} 200 S2
     v ${n+99} ${n+117} 200 S2
     l 154 196 208 158 위층에 이어지지 않는 철근:|보 밑면에서 위로 Ld
     l 167 184 208 198 다우얼 철근: 바닥에서|위로 Ls, 아래로 Ld
     l 178.5 252 214 280 철근 굽힘점, 기울기 1/6
     l 182 ${e?283:281} 214 302 보조 띠철근: 굽힘점|아래 150 이내
     t 260 ${e?56:64} 보
     t 260 ${e?244:252} 보
     mr 130 330 기둥
     t 160 462 기초`)}var nl=lc(`띠철근 단면 (90° 갈고리)`,[90,!1,`중앙부`],[90,!0,`단부 (이음 구간)`]);function rl(e){let t=[[74,116],[180,222],[262,304],[370,412]],n=e?88:122;return V(`기둥 입면`,468,`${uc(e)}
     ${t.map(([e,t])=>`z M130 ${e}H190V${t}H130Z`).join(`
`)}
     ${J([54,68,242,256,...t.flatMap(([e=0])=>q(e+5,e+40,8)),132,148,164,320,336,352])}
     r M142 48H300M142 236H300${e?`M96 48H142M96 236H142`:``}
     h 144 168 24 90° 표준갈고리
     b M138 168V48A6 6 0 0 1 144 42H168M160 168V50
     b M182 168V54A6 6 0 0 0 176 48H152
     b M138 352V176L145 166V126M182 352V176L175 166V126M166 352V126
     b M120 438H132A6 6 0 0 0 138 432V360L145 350V310M200 438H188A6 6 0 0 1 182 432V360L175 350V310
     w 48 54 ${n} So1/2
     w 54 68 ${n-36} S1
     w 74 79 ${n} So1/2
     w 217 222 ${n} So1/2
     w 236 242 ${n} So2/2
     w 242 257 ${n-36} S2
     w 262 267 ${n} So2/2
     w 407 412 ${n} So2/2
     w 126 168 ${n} 인장이음
     w 310 352 ${n} 인장이음
     v 95 103 200 So1
     v 132 148 200 S1
     v 164 180 200 S1
     v 193 201 200 So1
     v 283 291 200 So2
     v 320 336 200 S2
     v 352 370 200 S2
     v 383 391 200 So2
     ${t.map(([e,t])=>`v ${e} ${t} 238 Lo`).join(`
`)}
     v 74 222 274 Ln
     v 262 412 274 Ln
     t 262 64 보
     t 262 252 보
     mr 130 290 기둥
     t 160 462 기초`)}var il=lc(`띠철근 단면`,[135,!1,`단부(Lo): 135° 후프철근`],[90,!0,`중앙부: 90°, 이음`]),al=[[`구분`,`기준`,`적용`],[`Lo (단부 구간)`,`순경간의 1/6, 단면 최대치수, 450mm`,`최댓값`],[`So (단부 간격)`,`주근 최소지름의 8배, 띠철근 지름의 24배, 단면 최소치수의 1/2, 300mm`,`최솟값`],[`S (중앙부 간격)`,`주근 지름의 16배, 띠철근 지름의 48배, 단면 최소치수, So의 2배`,`최솟값`]],ol=`s M20 92H66V138H20ZM52 94L62 104M56 90L64 98
  s M20 148H66V194H20ZM24 182L34 192M22 188L30 196
  ob 26,98 60,98 26,132 60,132 26,154 60,154 26,188 60,188
  t 43 212 교차배근`;function sl(e){let t=e?88:122;return V(`기둥 입면`,366,`c ${e?`M96 34H300V74H190V262H300V302H190V346H130V302H96V262H130V74H96Z`:`M130 34H300V74H190V262H300V302H190V346H130Z`}
     ${J([54,65,...q(80,257,11),273,284,295,...q(308,342,11)])}
     r M142 48H300M142 276H300${e?`M96 48H142M96 276H142`:``}
     h 144 168 24 90° 표준갈고리
     b M138 262V48A6 6 0 0 1 144 42H168M160 262V50
     b M182 262V54A6 6 0 0 0 176 48H152
     b M138 346V318L145 276V210M182 346V318L175 276V210M166 346V210
     ${ol}
     w 48 54 ${t} So1/2
     w 74 80 ${t} So1/2
     w 256 262 ${t} So1/2
     w 210 250 122 이음길이
     v 74 262 312 Ln
     v 124 135 200 So1
     l 186 146 214 164 전 부재 길이에|So1 ≤ bmin/4
     l 141 300 210 328 철근 굽힘점
     t 270 64 보
     t 270 292 보
     mr 130 326 기둥`)}var cl=V(`띠철근 단면 (모두 135° 갈고리)`,142,`${Y(50,10,100,[4,4],cc,135)}
   ${Y(190,10,100,[4,4],cc,135,!0)}
   t 100 132 일반 구간
   t 240 132 이음 구간`),X=e=>`z ${e}
k ${e}`;function ll(e,t,n){let r=e=>t.includes(e),i=[];return r(`n`)&&i.push(X(`M70 34H100V68H70Z`),X(`M218 34H248V75H218Z`)),r(`s`)&&i.push(X(`M70 112H100V146H70Z`),X(`M218 105H248V146H218Z`)),r(`w`)&&i.push(X(`M28 75H63V105H28Z`),X(`M182 75H216V105H182Z`)),i.push(X(`M107 75H142V105H107Z`),X(`M290 75H316V105H290Z`),Y(63,68,44,[3,3],[[],[]],135),`c M216 75H290V105H216Z
     s M221 80H285V100H221ZM221 86L230 94M227 80L236 88M247 80V100M266 80V100
     ob 226,85 247,85 266,85 280,85 226,95 247,95 266,95 280,95
     h 70 100 26 보 폭
     h 218 248 26 보 폭
     v 75 105 148 보|폭
     v 75 105 321 보|폭
     l 266 90 268 60 수직 교차배근
     l 74 79 53 130 135° 내진|갈고리
     l 226 88 206 130 135° 내진|갈고리
     t 124 46 건물|내부
     ${r(`w`)?`t 44 46 건물|내부
t 198 46 건물|내부`:``}
     t 85 180 정사각형 기둥
     t 253 180 긴 기둥
     ${n}`),V(e,190,i.join(`
`))}var ul=e=>V(e===3?`최하층 주각부: 인장이음`:`최하층 주각부: 압축이음`,222,`c M130 14H210V110H300V200H40V110H130Z
     ${J([24,42,60,78,100],134,206)}
     b M138 110V14M202 110V14M168 110V14
     a M116 176H138A6 6 0 0 0 144 170V46M224 176H202A6 6 0 0 1 196 170V46
     ${e===3?`a M190 176H180A6 6 0 0 1 174 170V46`:``}
     w 46 110 122 이음길이
     w 110 176 100 ldh
     v 100 110 226 띠철근 간격의 1/2
     l 196 150 236 150 다우얼바
     l 160 110 236 72 거친면 처리
     mr 130 26 기둥
     t 170 216 기초 또는 기초보`),dl=[[[2,2],[[],[]]],[[3,2],[[],[]]],[[3,3],[[],[]]],[[4,3],[[1],[]]],[[4,4],[[1],[1]]],[[5,4],[[2],[1]]],[[5,5],[[2],[2]]],[[6,5],[[2,3],[2]]],[[6,6],[[2,3],[2,3]]],[[7,6],[[2,4],[2,3]]],[[7,7],[[2,4],[2,4]]]],eu=[[[3,2],[[1],[]]],[[3,3],[[1],[1]]],[[4,3],[[1,2],[1]]],[[4,4],[[1,2],[1,2]]],[[5,4],[[1,2,3],[1,2]]],[[5,5],[[1,2,3],[1,2,3]]]];function tu(e,t){return V(e,Math.ceil(t.length/3)*134+4,t.map(([e,t],n)=>{let r=14+n%3*110,i=26+Math.floor(n/3)*134,a=oc(r+12,r+78,e[0],e[0]-2);return`${Y(r,i,90,e,t,135)}
          ${n||e[0]>2?`h ${a} ${r+78} ${i-5} S`:``}
          t ${r+45} ${i+104} ${2*(e[0]+e[1])-4}개`}).join(`
`))}var nu={id:`column`,name:`기둥`,groups:[{title:`배근`,details:[{no:`4.1.1`,title:`일반 · 외부 기둥`,sheet:`S-107`,figures:[tl(!1),nl],notes:[`4면 중 한 면이라도 보가 없으면 외부 기둥으로 봄`,`띠철근 최대간격 S1, S2는 주근 지름의 16배, 띠철근 지름의 48배, 단면 최소치수 중 최솟값 이하`,`첫 띠철근은 바닥면 위와 슬래브 하부철근 아래에서 각각 S/2`,`위아래 기둥면이 75mm 이상 어긋나면 별도 연결철근(다우얼)을 두고 위아래로 각각 정착·이음길이 확보`,`Ls는 인장철근 이음길이, Ld는 인장철근 정착길이. 그림의 초록 선은 슬래브 하부철근`]},{no:`4.1.2`,title:`일반 · 내부 기둥`,sheet:`S-107`,figures:[tl(!0),nl],notes:[`4면이 모두 보로 구속된 기둥`,`띠철근 최대간격 S1, S2는 주근 지름의 16배, 띠철근 지름의 48배, 단면 최소치수 중 최솟값 이하`,`보 아래 첫 띠철근은 가장 얕은 보의 최하단 수평철근(그림의 초록 선)에서 S/2이면서 75mm 이내`,`Ls와 Ld는 인장철근 이음길이와 정착길이, Lsc와 Ldc는 압축철근 이음길이와 정착길이. 내부 기둥은 Lsc, Ldc도 가능`]},{no:`4.2.1`,title:`내진 · 외부 기둥`,sheet:`S-107`,figures:[rl(!1),il],tables:[al],notes:[`중간모멘트골조에 적용. 파란 구간(Lo)은 간격 So의 후프철근`,`첫 띠철근은 접합면에서 So/2 이내`,`소성힌지 구간은 겹침이음과 용접이음 불가, 기계식이음은 가능`,`중앙부 이음 구간도 전수이음 불가. 단면 그림의 작은 점은 이음 철근`,`중간·특수모멘트골조의 주철근은 내진용 철근(SD400S, SD500S, SD600S)`,`구조일반사항에 적힌 근거: KDS 14 20 80 (4.3), KDS 41 17 00 (9.3.1, 9.3.2)`]},{no:`4.2.2`,title:`내진 · 내부 기둥`,sheet:`S-107`,figures:[rl(!0),il],tables:[al],notes:[`4면에 모두 보가 붙은 기둥만 해당. 한 면이라도 없으면 외부 기둥 배근을 따르고 책임구조기술자가 판단`,`소성힌지 구간은 겹침이음과 용접이음 불가, 기계식이음은 가능`,`접합부의 횡방향 철근은 비슷한 깊이의 보나 슬래브로 4면이 구속되고 주요 지진하중 저항 시스템이 아니면 생략 가능`,`중간·특수모멘트골조의 주철근은 내진용 철근(SD400S, SD500S, SD600S)`,`구조일반사항에 적힌 근거: KDS 41 17 00 (9.3.1, 9.3.2), KDS 14 20 22 (4.10(2))`]},{no:`4.3.1`,title:`전이기둥 · 외부`,sheet:`S-107`,figures:[sl(!1),cl],notes:[`특별지진하중이 적용되는 기둥. 전 부재 길이에 같은 간격 So로 배근`,`So는 단면 최소치수의 1/4 이하. 150mm보다 작게 할 필요는 없음`,`첫 띠철근은 접합면에서 So/2 이내`,`후프철근의 갈고리 위치는 위아래로 번갈아 배치`,`소성힌지 구간은 겹침이음과 용접이음 불가`,`주철근은 내진용 철근(SD400S, SD500S, SD600S)`]},{no:`4.3.2`,title:`전이기둥 · 내부`,sheet:`S-107`,figures:[sl(!0),cl],notes:[`4면이 모두 보로 구속된 전이기둥. 배근 기준은 외부와 같음`,`So는 단면 최소치수의 1/4 이하. 150mm보다 작게 할 필요는 없음`,`첫 띠철근은 접합면에서 So/2 이내, 갈고리 위치는 번갈아 배치`]},{no:`4.3.3`,title:`필로티 기둥`,sheet:`S-107`,figures:[V(`기둥 입면`,384,`c M144 10H176V44H290V90H190V310H226V352H94V310H130V90H60V44H144Z
               ${J([54,66,78,...q(98,306,11),322,334])}
               b M138 310V58A6 6 0 0 1 144 52H168M160 310V60
               b M182 310V64A6 6 0 0 0 176 58H152
               b M116 344H132A6 6 0 0 0 138 338V322L145 306V240M204 344H188A6 6 0 0 1 182 338V322L175 306V240
               s M20 112H66V158H20ZM52 114L62 124M56 110L64 118
               s M20 168H66V214H20ZM24 202L34 212M22 208L30 216
               ob 26,118 60,118 26,152 60,152 26,174 60,174 26,208 60,208
               t 43 232 교차배근
               w 240 310 122 50db 이상
               l 152 52 206 26 90° 표준갈고리
               v 90 98 202 75
               v 302 310 202 75
               l 186 164 212 152 전 구간 간격|h의 1/4 이하
               l 145 290 212 270 하부철근 절곡이음
               j 130 190 362 h
               t 250 72 전이보
               mr 130 214 기둥
               ml 226 338 기초`),V(`띠철근 단면 (모두 135° 갈고리)`,142,`${Y(50,14,92,[3,3],sc,135)}
               ${Y(198,14,92,[3,3],sc,135,!0)}
               t 96 124 일반 구간
               t 244 124 이음 구간 (절곡 이음,|절곡 없는 이음 모두)`)],notes:[`첫 띠철근은 위아래 접합면에서 75`,`간격은 단면 최소치수의 1/4 이하. 150mm보다 작게 할 필요는 없음`,`이음길이는 50db 이상`,`소성힌지 구간은 겹침이음과 용접이음 불가`,`주철근은 내진용 철근(SD400S, SD500S, SD600S)`]},{no:`4.9`,title:`띠철근 배근 (주근 4~24개)`,sheet:`S-108`,figures:[tu(`주근 순간격 S ≤ 150mm`,dl),tu(`주근 순간격 S > 150mm`,eu)],notes:[`S는 띠철근으로 횡지지된 주근과 옆 주근 사이의 순간격`,`모서리 주근과 하나 건너 있는 주근은 135° 이하로 구부린 띠철근 모서리로 횡지지`,`어떤 주근도 횡지지된 주근에서 순간격 150mm 이상 떨어지지 않게 배치`]}]},{title:`정착·이음`,details:[{no:`4.5.1`,title:`기둥과 기둥의 이음`,sheet:`S-108`,figures:[V(`어긋남 e < 75mm: 굽혀서 이음`,288,`c M130 14H200V120H290V146H214V270H116V146H40V120H130Z
               ${J([30,50,70,90,110],134,196)}
               ${J([149,169,189,209,229,249],122,208)}
               r M40 139H290
               b M126 270V198L140 120V50M204 270V198L190 120V50
               b M134.5 120V14M195.5 120V14
               w 50 120 104 이음길이
               h 116 130 100 e
               h 200 214 100 e
               v 110 120 240 S/2
               v 139 149 240 S/2
               v 149 169 240 S
               v 169 189 240 S
               l 131 170 84 196 최대 경사|1/6 이하
               l 264 139 266 216 슬래브 하부근
               md 62 120 슬래브
               mr 130 30 기둥`),V(`75mm < e < 150mm: 별도 이음근`,306,`c M140 14H196V120H290V166H220V288H116V166H40V120H140Z
               ${J([30,50,70,90,110],144,192)}
               ${J([168,188,208,228,248,268],122,214)}
               r M40 158H290
               b M146 120V14M190 120V14
               b M126 288V134A6 6 0 0 1 132 128H156M210 288V134A6 6 0 0 0 204 128H180
               a M152.5 48V226M183.5 48V226
               w 48 120 104 이음길이
               w 120 226 104 이음길이
               h 116 140 100 e
               h 196 220 100 e
               v 110 120 244 S/2
               v 158 168 244 S/2
               l 183.5 212 240 220 별도 이음근
               l 250 158 256 196 최하단 수평철근
               t 266 146 보
               mr 140 28 기둥`)],notes:[`내부 기둥 기준`,`첫 띠철근은 바닥면 위와 슬래브 하부근(보가 있으면 최하단 수평철근) 아래에서 각각 S/2`]},{no:`4.5.2`,title:`기둥 주근의 정착`,sheet:`S-108`,figures:[V(`최상층 주두부`,182,`c M60 30H280V96H210V166H130V96H60Z
               ${J([48,66,84,102,120,138,156],134,206)}
               b M138 166V44A6 6 0 0 1 144 38H164M202 166V44A6 6 0 0 0 196 38H176M158 166V46M182 166V46
               w 38 96 118 ldh
               v 30 96 226 보 춤
               l 148 38 128 14 90° 표준갈고리
               mr 130 146 기둥
               t 76 48 보`),ul(3),ul(2)],notes:[`주두부의 주근은 90° 표준갈고리로 안쪽으로 꺾고, 갈고리 정착길이(ldh) 확보`,`주각부 인장이음: 다우얼바 개수는 주근과 동일`,`주각부 압축이음: 다우얼바 개수는 주근의 50% 이상, 내부 기둥은 다우얼바 단면적이 기둥 단면적의 0.005배 이상`,`기초 두께가 주근 정착길이 이상이면 표준갈고리 생략 가능`,`4면에 보가 붙는 지하주차장 내부 기둥은 압축이음과 압축정착 적용`]},{no:`4.7`,title:`주근 이음 위치`,sheet:`S-108`,figures:[V(`일반 기둥 / 중간모멘트·전이기둥`,282,`c M60 14H100V40H140V66H100V234H140V262H30V234H60V66H60Z
               c M230 14H270V40H310V66H270V234H310V262H200V234H230V66H230Z
               z M60 108H100V192H60Z
               g M60 192H100M66 200H94M66 208H94M66 216H94M66 224H94
               z M230 108H270V192H230Z
               b M68 262V14M92 262V14M238 262V14M262 262V14
               w 66 108 52 H/4
               w 108 192 52 H/2
               w 192 234 52 H/4
               v 66 108 278 H/4
               v 108 192 278 H/2
               v 192 234 278 H/4
               w 66 234 17 H
               v 66 234 318 H
               t 80 90 부적합
               t 80 154 적합
               t 80 216 가능
               t 250 90 기계식
               t 250 154 겹침
               t 250 216 기계식
               t 84 278 일반
               t 256 278 내진`)],notes:[`일반 기둥: 가운데 H/2가 좋은 위치, 아래 H/4는 가능, 위 H/4는 피함`,`피해야 할 위치에서 이으면 이음 개수가 절반을 넘지 않게 함. 넘으면 철근 간격 제한을 만족해야 함`,`중간모멘트골조와 특별지진하중(전이기둥) 적용 기둥: 겹침이음은 가운데 H/2만 가능, 위아래 H/4는 기계식이음만 가능`]},{no:`4.8`,title:`철근 압접 유의사항`,sheet:`S-108`,figures:[V(`압접 위치`,300,`c M50 34H290V64H210V204H290V232H218V290H122V232H50V204H130V64H50Z
               b M112 42H140A6 6 0 0 1 146 48V204L136 232V290
               b M148 42H162A6 6 0 0 1 168 48V290
               b M224 42H200A6 6 0 0 0 194 48V204L204 232V290
               oa 194,178 146,139 168,100
               h 112 146 24 90° 표준갈고리
               v 178 204 222 최소|500
               v 139 178 222 750
               v 100 204 262 최장|2,000
               l 168 100 116 100 압접부
               md 80 204 슬래브
               mr 122 264 기둥`),V(`압접면의 형상`,230,`k M20 40H72L80 52V64L72 76H20M140 40H88L80 52V64L88 76H140
               h 72 88 28 ≤ 3
               k M72 52H98M94 60Q98 54 91 45
               ts 101 60 ≤ 70
               t 80 100 맞댄 면의 틈
               k M200 44H240Q258 32 272 44H312M200 72H238Q254 84 270 72H312
               b M252 38V78
               a M260 38V78
               h 252 260 28 ≤ D/4
               v 44 72 318 D
               t 256 100 압접면의 엇갈림
               k M100 142H140Q158 128 176 148H216M100 170H140Q158 188 176 176H216
               g M100 156H216M100 162H216
               v 148 176 224 D
               l 158 159 180 206 ≤ D/5
               t 60 160 편심 거리`),V(`압접 후 형태`,186,`k M66 30V58Q50 76 66 94V122M106 30V58Q122 76 106 94V122
               g M86 24V128
               b M58 76H114
               h 58 114 22 ≥ 1.4D
               w 58 94 46 ≥ 1.2D
               j 66 106 134 D
               t 86 176 가능 (O)
               k M226 30V68Q212 76 226 84V122M266 30V68Q280 76 266 84V122
               g M246 24V128
               b M219 76H273
               v 68 84 288 ≤ 1.2D
               j 226 266 134 D
               t 246 176 불가 (X)`)],notes:[`압접면은 연마기로 갈아 상하 틈이 3mm를 넘지 않게 함. 맞댄 면의 ≤ 70은 원본 표기 그대로이며 단위는 적혀 있지 않음`,`부푼 부분의 지름은 1.4D 이상, 길이는 1.2D 이상. 길이가 1.2D 이하로 좁게 부푼 것은 불가`,`압접 위치는 슬래브 바닥에서 500 이상 2,000 이하, 압접부끼리는 750 떨어지게 함`]}]},{title:`접합·덧살`,details:[{no:`4.4`,title:`전이기둥과 전이보·전이슬래브 접합부`,sheet:`S-108`,figures:[ll(`내부 접합부`,`nesw`,``),ll(`외부 접합부`,`new`,`t 94 138 건물 외부
t 266 138 건물 외부`),ll(`모서리 접합부`,`ne`,`t 34 60 건물 외부
t 94 138 건물 외부
t 196 50 건물|외부
t 266 138 건물 외부`)],notes:[`접합부 안에도 기둥 띠철근을 135° 내진 갈고리로 배근`,`긴 기둥은 연결철근을 두고 수직으로 갈고리 위치를 번갈아 배치`]},{no:`4.6`,title:`기둥 덧살`,sheet:`S-108`,figures:[V(`(a) 덧살 두께 300 미만`,232,`z M66 44H106V164H66V112H76V96H66Z
               z M196 44H236V164H196Z
               k M66 44H106V164H66V112H76V96H66ZM196 44H236V164H196Z
               c M106 44H196V164H106Z
               s M114 54H188V154H114Z
               ob 120,60 182,60 120,148 182,148
               a M132 49H72V91H132V86
               a M132 159H72V123L122 73L128 79
               a M170 49H230V159H170
               oa 77,55 77,85 77,153 224,55 224,104 224,153
               h 106 132 34 압축 정착길이
               j 170 196 174 압축 정착길이
               j 66 106 206 100~300
               j 106 196 206 D
               j 196 236 206 100~300
               l 224 55 262 42 HD19
               l 224 104 262 92 HD10|@300 이하
               l 230 130 262 138 띠철근|HD10@200
               t 154 112 기존 기둥`),V(`(b) 덧살 두께 300 이상`,232,`z M50 44H106V164H78V142H50Z
               z M196 44H252V164H196Z
               k M50 44H106V164H78V142H50ZM196 44H252V164H196Z
               c M106 44H196V164H106Z
               s M114 54H188V154H114Z
               ob 120,60 182,60 120,148 182,148
               a M132 49H56V136H132
               a M132 159H84V110
               a M170 49H246V159H170
               oa 61,55 61,131 89,153 240,55 240,104 240,153
               h 106 132 34 압축 정착길이
               w 110 136 42 압축|정착|길이
               j 170 196 174 압축 정착길이
               j 50 106 206 300 이상
               j 106 196 206 D
               j 196 252 206 300 이상
               l 240 55 272 42 HD19
               l 240 104 272 92 HD10|@300 이하
               l 246 130 272 138 띠철근|HD10@200
               t 154 112 기존 기둥`)],notes:[`모서리 HD19, 중간 HD10@300 이하, 띠철근 HD10@200은 두 경우 공통`,`덧살 띠철근은 기둥 안으로 압축철근 정착길이만큼 정착`,`(a) 홈이 있는 면은 띠철근을 위아래로 나누고, 각각 기둥 안으로 정착`,`(b) 모서리가 파인 면은 띠철근 두 개를 압축철근 정착길이만큼 겹침`]}]}]},ru=`s M136 21H204M136 39H204M136 57H204M136 75H204M136 93H204M136 111H204M136 136H204M136 160H204M136 180H204
  b M148 120V14M192 120V14
  b M10 128H310
  r M10 146H84M256 146H310
  pr 25,132.5 50,132.5 75,132.5 265,132.5 285,132.5 304,132.5 25,141.5 50,141.5 75,141.5 265,141.5 285,141.5 304,141.5
  mr 136 34 기둥
  mr 60 186 기초
  a M143 54V186A6 6 0 0 1 137 192H100M197 54V186A6 6 0 0 0 203 192H240
  w 54 120 128 인장 또는|압축 이음길이
  g M136 120H204
  v 93 111 214 S
  v 111 120 214 S/2
  v 136 160 212 300 이하
  h 256 280 112 ld
  l 197 66 226 50 다우얼바
  l 178 120 236 84 이어치기 장소`,iu={id:`footing`,name:`기초`,groups:[{details:[{no:`6.1`,title:`직접 기초`,sheet:`S-111`,figures:[V(`기둥과 기초`,252,`c M136 14H204V120H310V154H280V214H60V154H10V120H136Z
               ${ru}
               r M70 202H270
               or 80,197 110,197 140,197 170,197 200,197 230,197 260,197
               j 60 70 224 75
               j 270 280 224 75
               v 202 214 288 75
               v 120 214 318 D
               j 100 143 224 90° 표준갈고리`)],notes:[`D는 기초 두께`,`지반의 설계 허용지내력은 설계도서에 명시된 값 이상 확보`,`같은 건물 안에서 지내력이 서로 다르면, 도면 값 이상이더라도 구조설계자와 협의`,`독립기초는 기둥에서 기초 끝까지 거리가 긴 방향의 철근을 아래에 배근 (줄기초는 벽체의 직각 방향 철근)`,`바닥판 하부근은 기초 안으로 ld. 내수판 설계 시 기초 안으로 전 구간 연속 가능`]},{no:`6.2`,title:`말뚝 기초`,sheet:`S-111`,figures:[V(`말뚝 배치 (평면)`,238,`c M60 40H300V200H60Z
               ${[90,135,180,225,270].flatMap(e=>[70,120,170].map(t=>`z M${e-11} ${t}A11 11 0 1 0 ${e+11} ${t}A11 11 0 1 0 ${e-11} ${t}Z`)).join(`
`)}
               k M150 104H210V136H150Z
               h 90 135 28 2.5d 이상
               h 270 300 28 1.25d 이상
               w 70 120 52 2.5d|이상
               w 170 200 52 1.25d|이상
               t 180 125 기둥
               r M64 95H296
               b M157 44V196
               t 248 91 주근
               ts 161 91 부근
               t 180 226 d: 말뚝 지름`),V(`기둥과 기초 단면`,290,`c M136 14H204V120H310V154H280V222H60V154H10V120H136Z
               ${ru}
               z M82 210H106V262H82ZM126 210H150V262H126ZM190 210H214V262H190ZM234 210H258V262H234Z
               k M82 210H106V262M82 210V262M126 210H150V262M126 210V262M190 210H214V262M190 210V262M234 210H258V262M234 210V262
               r M70 202H270
               or 80,197 110,197 140,197 170,197 200,197 230,197 260,197
               v 202 210 288 50
               v 210 222 288 100
               v 120 222 318 D
               j 60 70 234 75
               j 270 280 234 75
               j 100 143 234 90° 표준갈고리
               t 170 282 말뚝`)],notes:[`D는 기초 두께`,`말뚝 한 개의 설계 허용지지력은 설계도서에 명시된 값 이상 확보`,`두 방향 중 기둥에서 말뚝 중심까지 거리가 긴 방향의 철근을 아래에 배근`,`도면에 없는 말뚝 간격은 지름의 2.5배 이상, 기초 측면에서 말뚝 중심까지는 1.25배 이상`,`말뚝 매입 깊이가 3m 이하이면 구조설계자와 협의해 기초 형태를 검토`,`하부근은 말뚝 머리 위 50, 말뚝은 기초 안으로 100 묻음`]},{no:`6.3`,title:`기초와 벽체 접합 (지내력 기초)`,sheet:`S-111`,figures:[V(`벽체와 기초`,236,`c M120 14H164V104H320V134H250V200H30V104H120Z
               b M129 104V14M155 104V14
               a M134 48V172A6 6 0 0 1 128 178H92M150 48V172A6 6 0 0 0 156 178H192
               b M196 112H320
               r M196 126H320
               r M42 188H238
               or 124,30 124,58 124,86 160,30 160,58 160,86
               w 58 86 112 S
               w 86 104 112 S/2
               j 196 250 144 ld
               j 30 42 210 75
               j 42 120 210 ld
               j 238 250 210 75
               v 188 200 256 75
               pr 215,116.3 245,116.3 275,116.3 305,116.3 215,121.7 245,121.7 275,121.7 305,121.7
               pr 55,183.6 85,183.6 115,183.6 142,183.6 170,183.6 200,183.6 230,183.6
               mr 120 36 벽체
               md 296 104 바닥판
               t 62 150 기초`)],notes:[`ld는 인장철근 정착길이. 기초 하부근은 벽면에서 ld 이상 확보`,`바닥판 철근은 기초 안으로 ld`]},{no:`6.4`,title:`기초와 벽체 접합 (파일 기초)`,sheet:`S-111`,figures:[V(`말뚝 두 줄: 직선 정착`,262,`c M120 14H164V104H320V134H250V206H30V104H120Z
               z M66 192H96V234H66ZM186 192H216V234H186Z
               k M66 234V192H96V234M186 234V192H216V234
               b M129 104V14M155 104V14
               a M134 48V168A6 6 0 0 1 128 174H102M150 48V168A6 6 0 0 0 156 174H180
               s M72 234V156M90 234V156M192 234V156M210 234V156
               b M196 112H320
               r M196 126H320
               r M42 182H238
               w 58 86 112 S
               w 86 104 112 S/2
               or 124,30 124,58 124,86 160,30 160,58 160,86
               v 182 192 256 50
               v 192 206 256 100
               j 30 42 240 75
               j 42 120 240 ld
               j 238 250 240 75
               j 196 250 140 ld
               pr 220,116.3 250,116.3 280,116.3 305,116.3 220,121.7 250,121.7 280,121.7 305,121.7
               pr 50,177.6 110,177.6 141,177.6 172,177.6 230,177.6
               mr 120 36 벽체
               md 296 104 바닥판
               t 62 140 기초`),V(`말뚝 한 줄: 갈고리 정착`,250,`c M130 14H174V104H320V206H50V104H130Z
               z M136 192H168V234H136Z
               k M136 234V192H168V234
               b M139 104V14M165 104V14
               a M144 48V168A6 6 0 0 1 138 174H110M160 48V168A6 6 0 0 0 166 174H194
               s M142 234V156M162 234V156
               b M62 114H320
               r M62 150V176A6 6 0 0 0 68 182H320
               or 134,30 134,58 134,86 170,30 170,58 170,86
               w 150 182 44 90°|표준|갈고리
               w 58 86 122 S
               w 86 104 122 S/2
               j 50 62 214 75
               j 62 136 214 ldh
               v 182 192 300 50
               v 192 206 300 100
               pr 80,118.5 110,118.5 200,118.5 235,118.5 270,118.5 85,177.6 112,177.6 200,177.6 235,177.6 270,177.6
               mr 130 36 벽체
               t 230 150 기초`)],notes:[`기초 내민 길이가 기초 철근 정착길이 이상이면 표준갈고리 생략 가능`,`철근 끝에서 기초 측면까지 75`]},{no:`6.5`,title:`파일 두부 정리 (원커팅 공법 예)`,sheet:`S-111`,figures:[V(`말뚝 머리 단면`,282,`c M40 14H250V124H40Z
               c M90 104H112V264H90ZM168 104H190V264H168Z
               z M112 204H168V264H112Z
               g M30 124H90M190 124H262
               a M120 34V200M132 34V200M148 34V200M160 34V200
               s M106 100H174
               s M112 202H168
               v 34 104 204 300
               v 104 202 204 D 또는|300 이상
               w 104 124 82 100
               w 14 124 34 기초|두께
               l 120 60 84 44 6-HD13
               l 174 100 262 90 상부 지지철물
               l 168 202 226 230 하부 지지철판
               l 30 124 44 146 버림
               t 210 26 기초`),V(`말뚝 평면`,176,`c M110 84A60 60 0 1 0 230 84A60 60 0 1 0 110 84ZM128 84A42 42 0 1 1 212 84A42 42 0 1 1 128 84Z
               s M203 84A18 18 0 0 1 186.5 112.6A18 18 0 0 1 153.5 112.6A18 18 0 0 1 137 84A18 18 0 0 1 153.5 55.4A18 18 0 0 1 186.5 55.4A18 18 0 0 1 203 84
               oa 203,84 186.5,112.6 153.5,112.6 137,84 153.5,55.4 186.5,55.4
               j 110 230 156 D (말뚝 지름)
               l 203 84 246 60 6-HD13`)],notes:[`보강철근 6-HD13을 말뚝 머리 위로 300, 아래로 말뚝 지름 D 또는 300 이상 넣음`,`말뚝은 기초 안으로 100 묻음`,`원커팅 공법을 쓸 때의 예시`]},{no:`6.6`,title:`기초 철근 정착길이`,sheet:`S-111`,figures:[V(`정착길이가 모자라면: 갈고리`,178,`c M170 14H214V54H310V134H70V54H170Z
               b M82 64H310
               r M82 86V118A6 6 0 0 0 88 124H310
               w 86 124 64 표준갈고리|12db
               j 70 82 146 피복
               j 82 170 146 ldh
               t 192 32 기둥|벽체
               t 130 98 기초
               v 54 134 290 기초|두께`),V(`정착길이가 충분하면: 직선`,178,`c M170 14H214V54H310V134H70V54H170Z
               b M82 64H310
               r M82 124H310
               j 70 82 146 피복
               j 82 170 146 인장 정착길이
               t 192 32 기둥|벽체
               t 130 98 기초
               v 54 134 290 기초|두께`)],notes:[`정착길이는 기둥이나 벽체 면에서 철근 끝까지의 수평거리로 확인`]},{no:`6.7`,title:`기초 단차 부분 배근 (지내력 기초)`,sheet:`S-111`,figures:[V(`높은 매트 A와 낮은 매트 B`,286,`c M170 14H204V178H324V236H142L108 138H20V84H170Z
               b M178 84V14M196 84V14
               a M178 134V40M190 134V40
               b M20 94H190A6 6 0 0 1 196 100V226
               r M20 128H178
               b M166 188H324
               r M106 94L146 220A8 8 0 0 0 154 226H324
               v 40 84 212 Ls
               v 84 134 212 ld
               h 116 178 118 ld
               j 166 204 196 ld
               j 142 204 246 기초 두께와 같게
               v 226 236 306 75
               pr 173.8,28 172.5,52 172.5,74 200.8,28 200.8,52 200.8,74 200.8,112 200.8,130 200.8,164 200.8,176
               pr 30,89.5 60,89.5 90,89.5 130,89.5 30,132.5 55,132.5 80,132.5 100,132.5
               pr 109.6,121.4 119,151 125.4,171 131.7,191 138,211
               pr 215,183.5 250,183.5 290,183.5 165,230.5 190,230.5 215,230.5 240,230.5 265,230.5 290,230.5
               mr 170 40 벽체
               t 50 116 매트 A
               t 280 212 매트 B
               l 196 150 226 158 큰 쪽의 상부근
               l 126 158 100 178 큰 쪽의 하부근
               l 113 152 94 214 터파기면`)],notes:[`세로 철근은 매트 A, B 중 큰 상부근으로, 경사 철근은 큰 하부근으로 배근`,`인장 정착길이를 확보하지 못하면 90° 표준갈고리 사용`,`터파기면은 허용지내력 이상 확보`,`구조계산서에 별도 상세가 있으면 그 상세를 적용`,`Ls는 인장철근 이음길이, ld는 인장철근 정착길이`]}]}]},au={id:`misc`,name:`기타`,groups:[{details:[{no:`7.1`,title:`계단`,sheet:`S-111`,figures:[V(`단면 위치 (평면)`,126,`c M80 14V110H260V14ZM92 26H248V98H92Z
               k M140 26V98M200 26V98M140 62H200M140 26L200 62M140 62L200 98
               g M178 44H276M64 80H162
               t 286 48 A
               t 54 84 B`),V(`위쪽 계단참 (A 단면)`,232,`c M20 206V178H52V152H88V126H124V100H160V74H276V24H306V150H276V100H200L54 206H20Z
               b M301 116V88A6 6 0 0 0 295 82H190L46 186.6
               r M292 93H176
               r M60 191.6L211 82H258
               b M283 150V24M296 150V24
               h 211 258 64 ld
               j 276 301 160 ldh
               pr 77.5,169 117.5,140 157.5,110.9 92.5,162.7 132.5,133.7 172.5,104.6 226,86.4 256,86.4 240,88.6 268,88.6
               or 291,87
               ml 306 40 벽체
               v 82 116 310 90°
               k M206 110L146 153.6M203.6 106.8L208.4 113.2M143.6 150.4L148.4 156.8
               k M214 121L121.7 188.1M211.6 117.8L216.4 124.2M119.3 184.9L124.1 191.3
               t 136 164 ld
               ts 178 168 계단길이/3
               l 291 87 270 34 1-HD10 이상
               l 194 88 176 44 보강 상세는 구조도면 참조`),V(`아래쪽 계단참 (B 단면)`,242,`c M34 70H64V130H168V104H204V78H240V52H276V26H310L324 44L164 158H64V210H34Z
               b M39 172V144A6 6 0 0 1 45 138H176
               r M42 150H162L316 41
               b M306 35.4L147 150H100
               b M44 210V70M57 210V70
               j 100 147 170 ld
               j 39 64 220 ldh
               pr 80,142.4 110,142.4 140,142.4 95,145.6 125,145.6 192.5,122.5 232.5,93.7 272.5,64.8 207.5,112.5 247.5,84.2 287.5,55.9
               ml 64 116 벽체
               w 138 172 30 90°
               k M171 168L231.4 125M168.7 164.7L173.3 171.3M229.1 121.7L233.7 128.3
               k M179 179L272 113M176.7 175.7L181.3 182.3M269.7 109.7L274.3 116.3
               ts 236 124 ld
               ts 236 162 계단길이/3
               l 160 146 150 82 보강 상세는|구조도면 참조`)],notes:[`주철근 간격은 위험단면에서 슬래브 두께의 2배 이하, 300mm 이하. 그 밖은 3배 이하, 450mm 이하`,`불연속 단부의 모서리와 직교하는 철근은 테두리보, 기둥, 벽체 속에 150mm 이상 묻음`,`벽체에 정착하는 갈고리 안쪽에 HD10 1개 이상 배치 (위쪽 계단참)`,`꺾이는 곳의 안쪽 철근은 이어서 굽히지 않고 서로 엇갈려 반대쪽까지 넣은 뒤 정착길이 ld 확보`]},{no:`7.2`,title:`ELEV. HOOK 보강`,sheet:`S-112`,figures:[V(`단면`,208,`c M42 50H320V98H42Z
               b M42 58H320
               r M42 90H320
               s M56 74H132A8 8 0 0 1 140 82V122A30 30 0 0 0 200 122V82A8 8 0 0 1 208 74H290
               oa 104,66 116,66 128,66 104,82 116,82 128,82 212,66 224,66 236,66 212,82 224,82 236,82
               ob 170,66
               or 170,82
               w 98 118 122 50
               w 118 152 122 100
               j 56 140 170 인장 정착길이
               j 140 200 170 200
               j 200 290 170 인장 정착길이
               w 50 98 36 설계|치수
               l 170 66 156 26 기존 배근
               md 72 50 슬래브
               l 224 66 236 28 보강 3-HD13|(상·하부)
               l 200 118 226 132 φ22 고리`),V(`평면`,168,`c M30 20H310V150H30Z
               a M100 20V150M110 20V150M120 20V150M220 20V150M230 20V150M240 20V150
               a M30 60H310M30 67H310M30 74H310M30 96H310M30 103H310M30 110H310
               s M70 85H270
               l 200 85 264 46 고리
               t 170 50 3-HD13 (상·하부)
               t 170 136 가로·세로 모두 고리 양옆에`)],notes:[`고리는 φ22 아연도금 기성제품, 구부림 지름 200`,`보강철근은 양쪽 각 3-HD13 (상·하부), 지지벽체까지 연장해 정착`]},{no:`7.3`,title:`ELEV. 기계실 슬래브 보강`,sheet:`S-112`,figures:[V(`헌치 위치 (평면)`,236,`c M90 14H250V206H90Z
               z M106 26H118V194H106ZM222 26H234V194H222Z
               g M106 26H234V194H106ZM118 26V194M222 26V194
               k M112 108H118V172H112ZM222 48H228V112H222ZM118 122L222 64M118 129L222 71M118 154L222 96M118 161L222 103
               l 196 82 264 60 권상기|설치용 빔
               l 112 184 118 226 헌치: 빔을 받치는 양쪽 전 구간`),V(`슬래브 헌치 단면`,226,`c M70 14H112V74H310V106H146L112 140V212H70Z
               b M78 212V14M104 212V14
               b M310 82H78V136
               r M310 98H78
               a M78 206V156L156 86H236
               oa 82,86 100,86 82,95 100,95
               oa 82,158 96,140 118,120 140,100 158,90
               k M124 20H160V26H146V62H160V68H124V62H138V26H124Z
               h 156 236 60 500
               j 112 146 152 200
               v 106 140 160 200
               l 82 86 58 86 4-D13
               l 196 86 212 124 HD13@150
               l 96 140 206 186 HD10
               ts 170 34 권상기 빔
               mr 70 180 벽체
               md 286 74 슬래브`)],notes:[`헌치는 권상기 빔을 지지하는 양쪽 슬래브 하부 전 구간에 설치`,`벽체와 슬래브 철근은 기존 배근과 동일`]},{no:`7.4`,title:`짧은 벽체 미표기 배근`,sheet:`S-112`,figures:[V(`평면`,186,`c M60 40H200V170H156V84H60Z
               r M68 48H192V170M164 170V76H68V48
               s M164 48H192V76H164Z
               ob 170,54 186,54 170,70 186,70 170,110 186,110 170,150 186,150
               ob 74,54 74,70
               oa 116,54 116,70
               j 60 156 100 L
               l 186 54 214 40 모서리 4-HDXX|(인접 벽체 중|큰 철근)
               l 74 54 66 22 2-HD10
               l 116 54 124 22 추가 철근
               w 40 84 52 벽체|두께
               t 32 112 개구부
               l 186 110 216 100 벽체 배근도|참조
               ml 200 140 벽체`)],tables:[[[`벽 길이 L`,`추가 수직근`],[`300 이하`,`없음`],[`300 초과 600 미만`,`2-HD10`],[`600 이상 800 미만`,`4-HD10`]],[[`벽체 두께`,`수평근`],[`200 이하`,`HD10@350 (외기에 접하면 @300)`],[`200 초과 250 이하`,`HD10@280`],[`250 초과 300 이하`,`HD10@230`]]],notes:[`도면에 배근이 표기되지 않은 짧은 벽체에 적용`,`HDXX는 벽체 일람표 참조`]},{no:`7.5`,title:`짧은 벽체 미표기 접합`,sheet:`S-112`,figures:[V(`한쪽으로 접합`,196,`c M20 40H200V170H160V80H20Z
               r M20 48H192V162H168V72H20
               s M168 48H192V72H168Z
               ob 174,54 186,54 174,66 186,66 174,100 186,100 174,130 186,130 174,156 186,156 60,54 60,66 110,54 110,66
               v 40 170 220 수직철근|개수 적용 구간
               w 80 170 152 L
               l 186 54 214 22 모서리 4-HDXX
               l 174 130 140 186 짧은 벽체 배근
               t 80 104 긴 벽체: 일람표`),V(`양쪽으로 접합 1`,262,`c M60 14H98V80H230V210H192V120H60Z
               r M68 14V112H200M90 14V88H222V210M200 210V112
               s M68 88H90V112H68ZM200 88H222V112H200Z
               ob 74,94 84,94 74,106 84,106 206,94 216,94 206,106 216,106 74,40 84,40 206,150 216,150 206,186 216,186
               oa 140,94 140,106
               h 98 192 70 L
               l 216 94 246 60 모서리|4-HDXX
               l 74 106 52 140 모서리|4-HDXX
               l 140 106 132 164 짧은 벽체 배근
               j 60 230 224 수직철근 개수 적용 구간
               t 146 206 양 끝 벽체: 일람표`),V(`양쪽으로 접합 2`,234,`c M170 14H210V160H320V200H170V100H20V60H170Z
               r M20 68H178V22H202V168H320M20 92H178V192H320
               s M178 68H202V92H178ZM178 168H202V192H178Z
               oa 184,28 196,28
               ob 184,74 196,74 184,86 196,86 184,174 196,174 184,186 196,186 60,74 60,86 110,74 110,86 250,174 250,186 290,174 290,186
               oa 184,130 196,130
               w 14 200 84
               te 78 130 수직철근|개수 적용|구간
               ts 236 220 긴 벽체: 일람표
               w 14 60 160 L
               w 100 160 160 L
               l 196 28 232 34 짧은 벽체 배근
               l 196 80 232 90 모서리 4-HDXX
               l 196 130 232 130 짧은 벽체 배근
               l 184 186 150 216 모서리 4-HDXX`)],notes:[`L 구간의 추가 철근은 7.4 표를 따름`,`모서리는 4-HDXX, 인접한 벽체와 비교해 큰 철근 사용`,`수직철근 개수는 모서리를 포함한 짧은 벽체 전체 구간에 적용`]},{no:`7.6`,title:`기둥+벽체 접합`,sheet:`S-112`,figures:[V(`평면`,178,`c M70 40H150V84H290V124H70Z
               s M78 48H142V116H78Z
               ob 85,55 135,55 85,109 135,109
               r M98 92H282V116H98
               ob 180,97 180,111 220,97 220,111 274,97 274,111
               g M104 90L116 118M116 90L104 118
               h 70 150 30 기둥 폭
               h 150 290 30 평면도 확인
               w 40 124 62 기둥|폭
               v 84 124 298 벽체|두께
               j 98 150 134 인장 정착길이
               t 110 78 기둥
               t 220 78 벽체
               l 110 104 56 144 삭제
               l 220 111 226 148 벽체 일람표의|수직근 배치`)],notes:[`벽체 수평근은 기둥 안으로 인장 정착길이만큼 정착`,`기둥 안에 놓이는 벽체 수직근은 삭제하고, 기둥에 들어가지 않는 부분만 벽체 일람표대로 배근`]},{no:`7.7`,title:`자재인양구`,sheet:`S-112`,figures:[V(`개구부로 처리: 나중 타설 부분`,158,`c M20 40H320V104H20Z
               z M100 40H240V72H230V104H110V72H100Z
               k M100 40V72H110V104M240 40V72H230V104
               b M20 48H94M106 48H234M246 48H320
               r M20 96H104M116 96H224M236 96H320
               w 40 104 60 t
               j 100 110 116 20 이상
               l 160 48 176 20 수축·온도 철근량
               pr 130,52.5 150,52.5 190,52.5 210,52.5 130,91.5 150,91.5 190,91.5 210,91.5 170,52.5 170,91.5
               md 60 40 슬래브
               t 170 78 나중 타설`),V(`시공이음(C.J)으로 처리`,156,`c M130 40H320V104H130Z
               g M50 40H130M50 104H130M50 40L130 104M50 104L130 40
               b M50 50H320
               r M50 94H320
               or 170,56 220,56 270,56 170,88 220,88 270,88
               h 50 130 28 Ls
               l 90 50 150 22 다우얼바 (구부림 금지)
               md 298 40 슬래브
               t 90 126 자재인양구`)],notes:[`개구부로 처리하면 2.4 슬래브 개구부 보강을 적용하고, 나중 타설 부분은 위 그림을 따름`,`자재인양구는 슬래브의 중간대와 중간대가 만나는 부분에 둠`,`Ls는 인장철근 이음길이. 다우얼바는 구부리지 않음`]},{no:`7.8`,title:`난간`,sheet:`S-112`,figures:[V(`두께 150~200 (복배근)`,232,`c M100 24L172 36V56H140L134 66V146H300V178H100Z
               b M110 168V42A6 6 0 0 1 116 36L160 44M126 40V166
               b M300 154H110
               r M300 170H110
               b M110 164A6 6 0 0 0 116 170H146
               or 114.6,70 114.6,100 114.6,130 121.4,70 121.4,100 121.4,130
               pr 116,158.4 121,158.4 116,165.6 121,165.6
               md 240 146 슬래브
               w 24 146 88 1,500|이하
               l 160 44 190 30 HD10 이상
               l 126 90 160 90 수직·수평 모두 HD10@300 이하
               j 110 146 190 90° 표준갈고리`),V(`두께 140 이하 (단배근)`,216,`c M100 24L160 36V56H132L126 66V126H300V158H100Z
               b M116 146V42A6 6 0 0 1 122 36L150 42M116 144A6 6 0 0 0 122 150H146
               r M300 134H110V150H300
               or 121,48 121,72 121,98
               pr 121,138.4 121,145.6
               md 240 126 슬래브
               w 24 126 88 500|이하
               l 150 42 180 30 HD10 이상
               l 116 84 160 84 수직·수평 모두 HD10@250 이하
               l 121 138 158 108 HD10 이상
               j 116 146 170 90° 표준갈고리`),V(`두께 150~200, 아래에 보나 벽체가 있는 경우`,262,`c M100 20L176 33V52H148L140 62V120H300V152H140V250H100Z
               s M106 126H134V240H106Z
               b M111 200V38A6 6 0 0 1 117 32L164 40M129 200V35
               b M300 127H112
               r M300 145H112
               or 115.8,48 115.8,75 115.8,102 124.2,48 124.2,75 124.2,102
               pr 111,131.4 129,131.4 110.5,235.4 129.5,235.4
               w 20 120 88 1,500|이하
               w 120 200 88 ld
               l 164 40 192 28 D10 이상
               l 129 88 160 88 수직·수평 모두 D10@300 이하
               md 250 120 슬래브
               ml 140 214 보 또는 벽체`),V(`두께 140 이하, 아래에 보나 벽체가 있는 경우`,262,`c M100 20L164 33V52H134L128 62V120H300V152H140V250H100Z
               s M106 126H134V240H106Z
               b M112 200V38A6 6 0 0 1 118 32L152 39
               b M300 127H112
               r M300 145H112
               or 116.8,48 116.8,75 116.8,102
               pr 111,131.4 129,131.4 110.5,235.4 129.5,235.4
               w 20 120 88 500|이하
               w 120 200 88 ld
               l 152 39 184 28 D10 이상
               l 112 88 160 88 수직·수평 모두 D10@250 이하
               md 250 120 슬래브
               ml 140 214 보 또는 벽체`)],notes:[`두께 150~200: 높이 1,500 이하, HD10@300 이하 복배근`,`두께 140 이하: 높이 500 이하, HD10@250 이하 단배근`,`슬래브에 바로 세우면 90° 표준갈고리로 정착, 아래에 보나 벽체가 있으면 인장 정착길이 ld만큼 내려 정착`]},{no:`7.9`,title:`DELAY JOINT`,sheet:`S-112`,figures:[V(`지연 조인트 단면`,162,`c M20 44H320V108H20Z
               z M120 44H220V108H120Z
               k M120 44L117 52L123 60L117 68L123 76L117 84L123 92L117 100L120 108M220 44L217 52L223 60L217 68L223 76L217 84L223 92L217 100L220 108
               b M20 60H214
               b M126 66H320
               r M20 92H214
               r M126 86H320
               h 120 220 30 이어치기 부분
               j 120 220 122 900 이상, 이음길이 확보
               l 222 76 246 136 거친면|(6mm 요철)
               pr 40,55.5 72,55.5 104,55.5 145,55.5 170,55.5 195,55.5 235,61.5 262,61.5 285,61.5
               pr 40,96.5 72,96.5 104,96.5 145,96.5 170,96.5 195,96.5 235,90.5 262,90.5 285,90.5
               md 62 44 슬래브
               v 44 108 296 T`)],notes:[`바닥슬래브의 온도하중과 건조수축 응력을 줄이려고 두는 이음`,`시공계획에 따라 4주 간격을 두고 지연 조인트부를 타설`,`현장 시공계획과 타설 시기에 따라 조정 가능`]},{no:`7.10`,title:`강재 집수정 보강`,sheet:`S-112`,figures:[V(`단면`,176,`c M20 34H120V90H220V34H320V94H246L236 144H104L94 94H20Z
               c M120 34V126H220V34
               b M20 42H112
               b M228 42H320
               r M20 86H112M228 86H320
               oa 92,48 100,48 108,48 92,80 100,80 108,80 232,48 240,48 248,48 232,80 240,80 248,80
               pr 36,46.5 64,46.5 262,46.5 286,46.5 36,81.5 64,81.5 262,81.5 286,81.5
               t 56 68 기초
               v 34 94 300 두께
               t 170 80 집수정
               l 108 48 124 18 보강철근 (기초 철근과 같은 철근)
               l 50 42 58 18 상부철근`),V(`평면`,294,`c M44 20H310V230H44Z
               s M50 20V230M74 20V230M266 20V230M290 20V230M98 20V80M122 20V80M146 20V80M170 20V80M194 20V80M218 20V80M242 20V80M98 170V230M122 170V230M146 170V230M170 170V230M194 170V230M218 170V230M242 170V230M44 40H310M44 210H310M44 62H310M44 188H310M44 84H122M44 106H122M44 128H122M44 150H122M218 84H310M218 106H310M218 128H310M218 150H310
               k M122 80H218V170H122Z
               k M122 80L218 170M218 80L122 170
               a M104 26V224M110 26V224M116 26V224M224 26V224M230 26V224M236 26V224
               a M52 66H288M52 71H288M52 76H288M52 174H288M52 179H288M52 184H288
               j 52 122 244 인장 정착길이
               j 218 288 244 인장 정착길이
               w 26 80 38 인장|정착|길이
               w 170 224 38 인장|정착|길이
               t 174 286 끊어진 개수의 1/2씩, 최소 2-HDXX (상·하부)
               t 170 128 집수정`)],notes:[`집수정으로 끊어진 기초 철근 개수의 1/2씩을 양쪽에 보강`,`최소 2-HDXX (상·하부), 주근 크기 이상`,`보강철근은 집수정에서 인장 정착길이만큼 연장`]}]}]},ou=V(`상부 절단근(CUT BAR) 연장`,128,`c M20 60H320V98H20Z
   b M20 69H210
   b M20 75H150L166 90H320
   r M20 93H320
   g M150 30V112
   h 150 210 42 묻힘길이: 유효깊이 d, 12db 이상
   l 150 106 130 118 구간 경계선`),su=(e,t)=>[`${e}: 간격은 슬래브 두께의 2배 이하, 300mm 이하`,`${t}: 간격은 슬래브 두께의 3배 이하, 450mm 이하`,`단부 정착은 ldh 또는 ld를 확보`,`상부 절단근은 구간 경계선에서 부재의 유효깊이 d, 12db 이상 더 연장`];function cu(e,t,n,r,i){let a=(72+e)/2,o=t=>`M${t} 58V${e+14}`,s=[0,126];return`c M58 60H322V${e+12}H58Z
    k M70 72H184V${e}H70ZM196 72H310V${e}H196Z
    ${n}
    g M98.5 72V${e}M155.5 72V${e}M224.5 72V${e}M281.5 72V${e}
    b ${[88,e-24].map(e=>`M62 ${e}H322`).join(``)}
    r ${[95,e-17].map(e=>`M62 ${e}H322`).join(``)}
    b M62 ${a-14}H111M143 ${a-14}H237M269 ${a-14}H322
    b M62 ${a-5}H95L101 ${a+3}H149L155 ${a-5}H221L227 ${a+3}H275L281 ${a-5}H322
    r M62 ${a+12}H322
    b ${s.map(e=>o(e+77)+o(e+166)).join(``)}
    r ${s.map(e=>o(e+84)+o(e+173)).join(``)}
    b ${s.map(n=>`M${n+113} 58V${72+t+12}M${n+113} ${e-t-12}V${e+14}M${n+122} 58V${72+t-3}L${n+129} ${72+t+5}V${e-t-5}L${n+122} ${e-t+3}V${e+14}`).join(``)}
    r ${s.map(e=>o(e+139)).join(``)}
    h 70 184 19 Lx1
    h 196 310 19 Lx2
    h 70 98.5 51 0.25|Lx1
    h 155.5 184 51 0.25|Lx1
    h 196 224.5 51 0.25|Lx2
    h 281.5 310 51 0.25|Lx2
    ${i}
    w 72 ${e} 20 Ly
    t 74 ${e+27} ${r.y[0]}
    t 88 ${e+27} ${r.y[1]}
    t 111 ${e+27} ${r.y[2]}
    t 125 ${e+27} ${r.y[3]}
    t 140 ${e+27} ${r.y[4]}
    ts 324 90 ${r.x[0]}
    ts 324 103 ${r.x[1]}
    ts 324 ${a-13} ${r.x[2]}
    ts 324 ${a+1} ${r.x[3]}
    ts 324 ${a+15} ${r.x[4]}`}var lu=`g M40 24V66M54 24V66M88 24V66
  h 40 54 34 ①
  h 54 88 34 ②
  ts 214 18 ① ldh 또는 ld
  ts 214 34 ② 0.25Lx1`,uu=V(`중앙부 단면 (Lx 방향)`,186,`c M30 60H330V104H200V138H176V104H54V166H30Z
   b M39 156V74A6 6 0 0 1 45 68H112
   b M144 68H240
   b M46 156V81A6 6 0 0 1 52 75H92L108 90H136L152 75H224L240 90H330
   r M50 97H330
   pr 66,79.5 84,79.5 164,79.5 188,79.5 212,79.5 122,85.5 262,85.5 286,85.5 310,85.5
   pr 66,92.5 84,92.5 164,92.5 188,92.5 212,92.5
   ${lu}
   l 104 68 122 50 A 상부 절단근
   l 122 90 104 126 B 절곡근
   l 150 97 150 156 C 하부근`),du=(e,t)=>V(`양단부 단면 (Lx 방향)`,176,`c M30 60H330V100H200V134H176V100H54V156H30Z
     b M39 146V75A6 6 0 0 1 45 69H330
     r M46 92H330
     pr 66,73.5 98,73.5 130,73.5 162,73.5 214,73.5 246,73.5 278,73.5 310,73.5
     pr 66,87.5 98,87.5 130,87.5 162,87.5 214,87.5 246,87.5 278,87.5 310,87.5
     ${lu}
     l 118 69 136 50 ${e} 상부근
     l 230 92 246 122 ${t} 하부근`),ed={id:`slab`,name:`슬래브`,groups:[{details:[{no:`2.1`,title:`일방향 슬래브 배근`,sheet:`S-104`,figures:[V(`배근 구간과 철근 (평면)`,306,cu(272,57,`z M70 72H184V129H70ZM196 72H310V129H196ZM70 215H184V272H70ZM196 215H310V272H196Z`,{x:[`G`,`H`,`A`,`B`,`C`],y:[`I`,`J`,`D`,`E`,`F`]},`w 72 129 52 0.5|Lx1
                 w 215 272 52 0.5|Lx1`)),uu,du(`G`,`H`),ou],notes:[`적용: 4변 지지, Ly/Lx > 2`,`파란 구간이 양단부. A·D 상부 절단근, B·E 절곡근, C·F 하부근, G·I 양단부 상부근, H·J 양단부 하부근`,...su(`중앙부 주철근(최대 휨모멘트 단면)`,`양단부 철근과 배력 방향 철근`)]},{no:`2.2`,title:`이방향 슬래브 배근`,sheet:`S-104`,figures:[V(`배근 구간과 철근 (평면)`,258,cu(224,28.5,`z M70 72H184V224H70ZM98.5 100.5V195.5H155.5V100.5ZM196 72H310V224H196ZM224.5 100.5V195.5H281.5V100.5Z`,{x:[`E`,`F`,`A`,`B`,`C`],y:[`K`,`L`,`G`,`H`,`I`]},`w 72 100.5 52 0.25|Lx1
                 w 195.5 224 52 0.25|Lx1`)),uu,du(`E`,`F`),ou],notes:[`적용: 4변 지지, Ly/Lx ≤ 2`,`파란 구간이 양단부. A·G 상부 절단근, B·H 절곡근, C·I 하부근, E·K 양단부 상부근, F·L 양단부 하부근`,...su(`두 방향의 중앙부 철근(최대 휨모멘트 단면)`,`두 방향의 양단부 철근`)]},{no:`2.3`,title:`떨어진 겹침이음`,sheet:`S-104`,figures:[V(`간격이 A 이하: 겹침이음`,176,`b M110 150V60M170 150V60M230 150V60
               a M130 110V24M190 110V24M250 110V24
               g M80 85H280
               h 170 190 42 A
               w 60 110 80 인장 겹침|이음길이
               ts 284 89 경계선`),V(`간격이 A 초과: 각각 정착`,176,`b M110 150V38M170 150V38M230 150V38
               a M144 132V20M204 132V20M264 132V20
               g M80 85H290
               h 204 230 24 A 초과
               w 85 132 86 인장 정착길이
               ts 294 89 경계선`)],notes:[`A는 소요 겹침이음길이의 1/5과 150mm 중 작은 값`,`철근 사이가 A보다 멀면 겹침이음으로 보지 않고, 경계선에서 인장 정착길이만큼 연장`]},{no:`2.4`,title:`개구부 보강`,sheet:`S-104`,figures:[V(`보강 배근 (평면)`,340,`c M62 48H322V270H62Z
               s M80 48V270M104 48V270M280 48V270M304 48V270M62 66H322M62 252H322M158 48V118M173 48V118M188 48V118M203 48V118M218 48V118M158 200V270M173 200V270M188 200V270M203 200V270M218 200V270M62 90H322M62 228H322M62 130H147M229 130H322M62 145H147M229 145H322M62 159H147M229 159H322M62 173H147M229 173H322M62 188H147M229 188H322
               k M147 118H229V200H147Z
               k M147 118L229 200M229 118L147 200
               a M140 54V264M236 54V264M66 111H316M66 207H316
               a M184 59L288 163M288 155L184 259M192 259L88 155M88 163L192 59
               w 200 264 54 인장|정착|길이
               j 66 147 280 인장 정착길이
               l 173 84 150 22 개구부로 끊어진|슬래브 주근
               l 208 83 214 22 대각 보강근: 모서리|양쪽으로 인장 정착길이
               l 236 244 224 318 양측 보강근: 끊어진 개수의|1/2씩, 최소 1-HD13
               t 188 163 개구부`),V(`개구부 가장자리 단면`,132,`c M90 48H320V94H90Z
               b M320 57H105A6 6 0 0 0 99 63V79
               r M320 85H112A6 6 0 0 1 106 79V65
               oa 112,63 112,79
               pr 160,61.5 200,61.5 240,61.5 280,61.5 160,80.5 200,80.5 240,80.5 280,80.5
               t 48 74 개구부
               l 112 63 134 22 끊어진 개수만큼 배근|최소 1-HD13 (상·하부)
               l 99 76 120 114 90° 표준갈고리`)],notes:[`절단된 철근과 같은 단면적을 개구부 양쪽에 1/2씩 보강, 최소 1-HD13 (상·하부)`,`대각 보강근은 1-HD13 (상·하부) 또는 주근 크기 이상`,`보강근은 개구부에서 인장 정착길이만큼 연장`,`개구부가 300mm, 슬래브 두께의 2배 이하이고 주근이 끊기지 않으면 보강 생략`,`도면에 없거나 크기가 다른 개구부는 설계자와 협의한 뒤 시공`]},{no:`2.5`,title:`단차 부분 배근`,sheet:`S-104`,figures:[V(`(a) H ≤ 75mm 또는 t/4: 굽혀서 연속`,126,`c M34 40H190V56H300V100H140V84H34Z
               b M34 48H140L190 64H300
               r M34 76H140L190 92H300
               pr 50,52.5 90,52.5 130,52.5 165,60.5 210,68.5 245,68.5 280,68.5
               pr 50,71.5 90,71.5 130,71.5 165,79.5 210,87.5 245,87.5 280,87.5
               h 140 190 28 1.5t
               w 40 84 26 t
               v 40 56 208 H
               v 56 100 308 t`),V(`(b) t/4 < H ≤ t, H ≤ 150: 갈고리로 겹침`,186,`c M34 56H196V82H300V134H146V108H34Z
               b M34 64H178A6 6 0 0 1 184 70V108
               b M78 90H300
               r M34 100H266
               r M154 82V120A6 6 0 0 0 160 126H300
               pr 50,68.5 90,68.5 130,68.5 50,95.5 66,95.5 215,94.5 284,94.5 200,121.5 240,121.5 280,121.5
               oa 178,70 160,120
               h 78 184 20 인장 이음길이
               h 146 196 44 1.5t
               j 154 266 148 인장 이음길이
               w 56 108 26 t
               v 56 82 212 H
               v 82 134 308 t
               l 178 70 226 36 1-HD13 또는|주근 이상
               l 154 114 122 130 90° 표준갈고리
               l 160 120 122 164 1-HD13 또는|주근 이상`),V(`(c) t < H ≤ 2t: 폐쇄형 스터럽 추가`,238,`c M34 60H204V132H300V176H128V104H34Z
               b M34 68H172A6 6 0 0 1 178 74V108
               r M34 96H166
               s M141 73H191V163H141Z
               b M148 106V134A6 6 0 0 0 154 140H300
               r M156 148V162A6 6 0 0 0 162 168H300
               pr 62,72.5 106,72.5 62,91.5 106,91.5 226,144.5 270,144.5 226,163.5 270,163.5
               oa 146.5,78.5 185.5,78.5 146.5,157.5 185.5,157.5
               h 128 204 26 2t
               v 60 68 50
               t 50 53 20
               v 60 73 134
               t 134 53 40
               h 191 204 53 40
               j 128 141 192 40
               v 168 176 286
               t 286 190 20
               j 106 128 116 S/2
               j 62 106 116 S
               j 204 226 192 S/2
               j 226 270 192 S
               w 60 104 26 t
               v 60 132 314 H
               v 132 176 308 t
               l 185.5 78.5 214 70 1-HD13 또는|주근 이상
               l 178 102 214 106 90° 표준갈고리
               l 141 150 116 158 폐쇄형 스터럽|슬래브 배근간격
               t 170 232 스터럽 네 모서리에 1-HD13 또는 주근 이상`),V(`(d) 두께가 다른 슬래브`,138,`c M34 20H290V56H196V84H34Z
               b M34 28H290
               r M90 47H290
               r M34 76H180A6 6 0 0 0 186 70V36
               pr 60,32.5 100,32.5 140,32.5 210,32.5 240,32.5 270,32.5 50,71.5 90,71.5 130,71.5 210,42.5 240,42.5 270,42.5
               oa 180,70
               j 90 186 100 인장 이음길이
               w 20 84 26 t2
               v 20 56 298 t1
               v 56 84 298 t2−t1
               l 186 62 208 74 90° 표준갈고리
               l 180 70 206 108 1-D13 또는 주근 이상`)],notes:[`(c)의 콘크리트 면에서 스터럽까지 40, 슬래브 철근까지 20`,`H > 2t이면 구조설계자와 협의`,`슬래브 중앙부의 단차는 하부근도 90° 표준갈고리로 정착`]},{no:`2.6`,title:`슬래브와 벽체 접합부`,sheet:`S-105`,figures:[V(`외벽에 정착`,256,`c M96 40H176V120H320V166H176V240H96Z
               b M114 40V240M158 40V240
               or 107.5,56 107.5,78 107.5,100 107.5,186 107.5,206 107.5,226 164.5,56 164.5,78 164.5,100 164.5,186 164.5,206 164.5,226
               or 196,134 228,134 260,134 292,134 196,152 228,152 260,152 292,152
               b M320 129H113.5A6 6 0 0 0 107.5 135V168
               r M121 157H320
               g M98 146A36 36 0 1 0 170 146A36 36 0 1 0 98 146Z
               g M121 158V214M176 166V214
               h 96 176 28 벽체 두께
               j 121 176 210 150
               t 46 150 실외
               t 240 70 실내
               md 280 120 슬래브
               mr 96 78 벽체`),V(`확대: 표준갈고리와 150`,240,`c M94 20H226V66H320V172H226V214H94Z
               b M130 20V214M190 20V214
               or 121.5,36 198.5,36
               b M320 84H124A8 8 0 0 0 116 92V152
               r M139 154H320
               g M139 156V200M226 172V200
               w 84 152 82 90°|표준갈고리
               j 139 226 196 150
               l 121.5 36 82 36 가로근
               l 130 206 60 206 세로근
               ts 240 80 상부근
               ts 240 148 하부근`)],notes:[`벽체 가로근은 세로근 바깥쪽에 배치`,`슬래브 상부근은 바깥쪽 세로근까지 넣고, 세로근 바깥에서 90° 표준갈고리로 꺾어 내림`,`하부근은 바깥쪽 세로근 앞까지 넣고, 벽체 안쪽 면에서 150 확보`]},{no:`2.7`,title:`슬래브와 보 접합부`,sheet:`S-105`,figures:[V(`(a) 보 연속단`,222,`c M14 64H290V112H202V206H118V112H14Z
               s M134 78H186A6 6 0 0 1 192 84V190A6 6 0 0 1 186 196H134A6 6 0 0 1 128 190V84A6 6 0 0 1 134 78ZM137 88L149 100M183 88L171 100
               ob 134,84 147,84 160,84 173,84 186,84
               or 134,190 160,190 186,190
               b M14 72H290
               r M14 104H153
               r M167 104H290
               or 22,77.5 58,77.5 94,77.5 226,77.5 262,77.5 22,98.5 58,98.5 94,98.5 226,98.5 262,98.5
               j 58 94 126 S1
               j 94 118 126 S1/2
               j 118 153 126 150
               j 167 202 126 150
               j 202 226 126 S2/2
               j 226 262 126 S2
               v 64 112 296 슬래브|두께
               md 50 64 슬래브
               mr 118 176 보
               l 160 72 182 22 상부근을 보 주근 위에|올려놓지 않음`),V(`(b) 보 불연속단 (지붕층)`,292,`c M84 60H326V116H204V190H176V276H84Z
               s M104 78H184A6 6 0 0 1 190 84V174A6 6 0 0 1 184 180H104A6 6 0 0 1 98 174V84A6 6 0 0 1 104 78ZM181 90L168 103
               ob 104.5,84.5 144,84.5 183.5,84.5
               or 113,174 154,174 183.5,174
               b M326 69H128A6 6 0 0 0 122 75V126
               r M142 107H326
               b M106 276V102A6 6 0 0 1 112 96H142
               b M162 276V148
               or 99.5,208 99.5,238 168.5,208 168.5,238
               or 222,74.5 258,74.5 294,74.5 222,101.5 258,101.5 294,101.5
               g M122 44V69M204 44V60
               h 122 204 44 표준갈고리가 있는|인장 정착길이
               w 78 126 74 90°|표준갈고리
               h 142 204 138 150
               h 204 222 138 S/2
               h 222 258 138 S
               w 148 190 146 150
               mr 84 226 벽체
               md 278 60 지붕층 슬래브`)],notes:[`슬래브 상부근은 보 주근 위에 올려놓지 않고, 각 부재의 피복두께를 유지`,`하부근은 보 면에서 150 넣고, 첫 철근은 보 면에서 S/2에 배치 (S1, S2는 양쪽 슬래브의 배근간격)`,`불연속단의 상부근은 표준갈고리가 있는 인장 정착길이를 확보`]}]}]},td=[`벽 두께가 달라지면 수직철근을 철근 구부림 가공 기준에 맞게 가공`,`위아래 층 수직철근은 정착길이와 이음길이를 충분히 확보`];function nd(e,t=!0){let n=[44,88,132,176];return V(`입면`,222,`c M50 20H310V200H50Z
     b M64 20V200M124 20V200M184 20V200M244 20V200
     r ${n.map(e=>`M60 ${e}H310`).join(``)}
     a ${n.filter((t,n)=>n%e===0).map(e=>`M58 ${e-5}H150`).join(``)}
     ${t?`g M108 20V200`:``}
     v 88 132 318 A
     v 132 176 318 A
     ${e===1?``:`w 44 132 42 2A`}
     h 58 150 70 B급 이음길이
     l 80 ${e===1?171:127} 100 212 U형 철근
     l 244 150 262 156 수직근`)}var rd=(e,t,n,r)=>r?`M${e-9} ${t}H${e+5}V${n-4}A4 4 0 0 1 ${e+1} ${n}L${e-9} ${n-11}`:`M${e-9} ${t+11}L${e+1} ${t}A4 4 0 0 1 ${e+5} ${t+4}V${n}H${e-9}`,id=(e,t,n)=>e.map((e,r)=>rd(e,t,n,r%2==1)).join(``);function ad(e,t,n,r){let i=Array.from({length:Math.floor(264/t)+1},(e,n)=>36+n*t),a=i.at(-1)??300,o=36+t*n*2;return V(e,150,`c M20 36H${a+22}V108H20Z
     r M28 55H${a+4}M28 89H${a+4}
     a M${a-58} 50H${a+6}A6 6 0 0 1 ${a+12} 56V88A6 6 0 0 1 ${a+6} 94H${a-58}
     s ${id(i.filter((e,t)=>t%n===n-1&&t<i.length-1),45,99)}
     ob ${i.map(e=>`${e},60.5 ${e},83.5`).join(` `)}
     h ${o} ${o+t} 32 ${r.replace(` `,`|`)}
     h ${o+t} ${o+t*2} 32 ${r.replace(` `,`|`)}
     l ${a+12} 72 ${a-4} 18 U-BAR
     l ${36+t*(2*n-1)+5} 76 ${36+t*(2*n-1)+13} 128 횡방향 띠철근 (수평철근과 같은 지름)`)}var od=(e,t)=>[66+56*e,104+14*e+40*t],sd=[ed,ac,nu,{id:`wall`,name:`벽체`,groups:[{title:`수직철근 이음`,details:[{no:`5.1.1`,title:`일반적인 경우`,sheet:`S-109`,figures:[V(`벽체 단면`,250,`c M130 14H200V130H310V170H200V240H130V170H30V130H130Z
               b M144 240V66L149 56M186 240V66L181 56
               b M150 130V14M180 130V14
               or 139,34 139,72 139,110 139,190 139,226 191,34 191,72 191,110 191,190 191,226
               w 56 130 122 인장 이음길이
               v 72 110 212 S
               v 110 130 212 S/2
               h 191 200 54 20
               l 191 226 226 216 수평철근
               l 144 206 112 206 수직철근
               md 70 130 슬래브
               mr 130 34 벽체`)],notes:[`아래층 수직철근을 슬래브 윗면에서 인장 이음길이만큼 올려 이음`,`첫 수평철근은 슬래브 윗면에서 S/2, 이후 간격 S`,`벽체 면에서 수평철근까지 20`]},{no:`5.1.2`,title:`철근 간격이 다를 경우`,sheet:`S-109`,figures:[V(`철근 사이가 기준값 이하: 그대로 이음`,196,`b M96 180V50M186 180V50M276 180V50
               b M116 118V14M192 118V14M256 118V14
               g M60 118H310
               w 50 118 84 인장|이음길이
               j 96 116 134 S
               j 256 276 134 S
               l 300 118 290 164 슬래브 윗면
               te 334 190 벽체`),V(`철근 사이가 기준값 초과: 다우얼바 추가`,230,`b M96 214V54M160 214V54M224 214V54M288 214V54
               b M128 118V14M256 118V14
               a M133 180V54M261 180V54
               g M60 118H310
               w 54 118 84 인장|이음길이
               w 118 180 84 인장|정착길이
               h 96 128 40 S
               h 128 160 40 S
               h 224 256 40 S
               h 256 288 40 S
               l 133 166 176 200 다우얼바
               ts 6 226 점선: 슬래브 윗면
               te 334 210 벽체`)],notes:[`기준값은 이음길이 Ls의 1/5과 150mm 중 작은 값`,`기준값을 넘으면 위층 철근 자리마다 다우얼바를 두고, 위로 이음길이, 아래로 정착길이 확보`]},{no:`5.1.3`,title:`내력벽 두께가 변할 경우`,sheet:`S-109`,figures:[V(`(1) e/D ≤ 1/6, e ≤ 75mm: 굽혀서 이음`,252,`c M140 14H200V120H310V166H208V240H132V166H30V120H140Z
               b M144 240V166L154 120V54M196 240V166L186 120V54
               b M150 120V14M190 120V14
               w 54 120 126 인장 이음길이
               h 200 208 104 e
               v 120 166 300 D
               pr 146,30 146,62 146,94 194,30 194,62 194,94 139.5,186 139.5,222 200.5,186 200.5,222
               md 70 120 슬래브
               mr 140 34 벽체
               l 196 206 226 200 수직철근
               l 200.5 222 226 226 수평철근`),V(`(2) e/D > 1/6, e > 75mm: 다우얼바`,268,`c M146 14H194V120H310V166H216V256H124V166H30V120H146Z
               b M134 256V136A6 6 0 0 1 140 130H196M206 256V142A6 6 0 0 0 200 136H144
               b M154 120V14M186 120V14
               a M160 212V54M180 212V54
               w 54 120 132 인장 이음길이
               w 120 212 116 인장|정착길이
               h 194 216 104 e
               v 120 166 300 D
               pr 149.5,28 149.5,42 190.5,28 190.5,42 149.5,70 149.5,98 190.5,70 190.5,98 129.5,190 129.5,230 210.5,190 210.5,230
               md 70 120 슬래브
               mr 146 34 벽체
               l 180 196 232 206 다우얼바`),V(`벽체 입면: (1) 굽혀서 이음 / (2) 다우얼바`,230,`b M60 200V54M100 200V54M140 200V54
               b M64 118V14M104 118V14M144 118V14
               g M46 118H158
               w 54 118 40 인장|이음
               b M220 210V130M260 210V130M300 210V130
               b M224 118V14M264 118V14M304 118V14
               a M228 180V54M268 180V54M308 180V54
               g M206 118H322
               w 54 118 204 인장|이음
               w 118 180 204 인장|정착
               t 100 224 점선: 슬래브 윗면`)],notes:[`e는 위아래 벽면의 차이, D는 슬래브 두께`,`(2) 아래층 수직철근은 90°로 꺾어 정착하고, 다우얼바로 위층 철근과 이음`]}]},{title:`단부 보강`,details:[{no:`5.2.1`,title:`일자형 벽체`,sheet:`S-109`,figures:[V(`수평 단면`,144,`c M40 40H320V98H40Z
               r M58 55H320M58 83H320
               a M154 52L145 50H58A6 6 0 0 0 52 56V82A6 6 0 0 0 58 88H145L154 86
               ob 64,60 64,78 134,60 134,78 204,60 204,78 274,60 274,78
               h 52 154 30 B급 이음길이
               j 64 134 112 S
               j 134 204 112 S
               j 204 274 112 S
               w 40 98 32 벽|두께
               l 110 50 176 16 U형 철근
               l 230 55 242 16 수평근
               l 274 60 284 28 수직근`),nd(1,!1)],notes:[`S는 수직철근 간격, A는 벽체 수평근 간격`,`U형 철근은 수평근과 같은 간격 A로 배근 (U형 철근 적용 벽체에 한함)`,`U형 철근과 수평근은 B급 이음길이로 겹침`]},{no:`5.2.2`,title:`T형 벽체`,sheet:`S-109`,figures:[V(`수평 단면`,214,`c M50 14H110V70H290V126H110V190H50Z
               r M64 14V190M96 14V190M72 85H290M72 111H290
               a M182 82L173 80H64A6 6 0 0 0 58 86V110A6 6 0 0 0 64 116H173L182 114
               ob 69,30 91,30 69,56 91,56 69,90 91,90 69,106 91,106 69,136 91,136 69,168 91,168 155,90 155,106 219,90 219,106 283,90 283,106
               j 91 155 138 S
               j 50 58 180 20
               j 58 182 180 B급 이음길이
               v 70 126 298 벽|두께
               l 140 80 154 32 U형 철근
               l 230 85 242 44 수평근
               l 219 106 232 154 수직근`),nd(1)],notes:[`U형 철근은 직교하는 벽체의 바깥쪽 철근까지 넣음`,`U형 철근은 수평근과 같은 간격 A, 겹침은 B급 이음길이`]},{no:`5.2.3`,title:`모서리 벽체`,sheet:`S-109`,figures:[V(`수평 단면`,240,`c M80 50H300V106H140V224H80Z
               r M136 65H300M136 91H300M95 112V224M125 112V224
               a M214 62L205 60H101A6 6 0 0 0 95 66V90A6 6 0 0 0 101 96H205L214 94
               a M92 190L90 181V72A6 6 0 0 1 96 66H124A6 6 0 0 1 130 72V181L128 190
               ob 101,72 124,72 101,90 124,90 180,70 180,86 236,70 236,86 284,70 284,86 99.5,140 120.5,140 99.5,190 120.5,190
               h 95 214 34 B급 이음길이
               w 66 190 42 B급|이음|길이
               w 90 140 68 S2
               w 140 190 68 S2
               j 124 180 120 S1
               j 180 236 120 S1
               v 50 106 308 벽|두께
               l 160 96 170 166 U형 철근
               l 250 65 258 24 수평근
               l 236 86 250 154 수직근`),nd(2)],notes:[`두 방향의 수평철근 간격이 같으면: 방향별 U형 철근을 한 단씩 걸러서 배근 (한 방향 기준 2A)`,`두 방향의 수평철근 간격이 다르면: 방향별 U형 철근을 그 방향 수평철근과 같은 간격으로 배근`]}]},{title:`층별 상세`,details:[{no:`5.3.1·2`,title:`최상층 벽체`,sheet:`S-109`,figures:[V(`한쪽에만 슬래브가 있는 벽`,244,`c M90 50H290V104H160V206H90Z
               r M98 95H290
               b M290 65H116A6 6 0 0 0 110 71V116
               b M104 206V64A6 6 0 0 1 110 58H166M146 206V79A6 6 0 0 1 152 73H204
               or 98.5,136 98.5,176 151.5,136 151.5,176
               pr 214,69.5 240,69.5 266,69.5 214,90.5 240,90.5 266,90.5
               h 110 166 40 90° 표준갈고리
               md 208 50 슬래브
               mr 90 124 벽체
               v 104 136 176 S/2
               v 136 176 176 S
               v 50 104 298 슬래브|두께
               j 90 160 216 벽체 두께
               l 104 154 80 154 벽체 수직근
               l 98.5 176 80 180 벽체 수평근
               l 252 65 256 22 슬래브 상부근
               l 236 95 246 132 슬래브 하부근`),V(`양쪽에 슬래브가 있는 벽`,240,`c M20 50H290V104H206V204H134V104H20Z
               b M20 71H290
               r M20 91H290
               b M150 204V64A6 6 0 0 0 144 58H92M190 204V64A6 6 0 0 1 196 58H248
               or 144.5,136 144.5,176 195.5,136 195.5,176
               pr 28,66.5 66,66.5 104,66.5 236,66.5 274,66.5 28,95.5 66,95.5 104,95.5 236,95.5 274,95.5
               h 196 248 40 90° 표준갈고리
               h 66 104 40 S1
               j 104 134 116 S1/2
               v 104 136 222 S2/2
               v 136 176 222 S2
               v 50 104 298 슬래브|두께
               j 134 206 214 벽체 두께
               md 281 50 지붕층|슬래브
               mr 134 170 벽체`)],notes:[`최상층 벽체 수직철근 끝은 90° 표준갈고리로 슬래브에 정착해 일체성 확보`,`한쪽 슬래브인 벽은 수직철근을 슬래브 쪽으로, 양쪽 슬래브인 벽은 바깥 양쪽으로 꺾음`]},{no:`5.3.3·4`,title:`상하층 두께가 다른 벽체 (한쪽 단차)`,sheet:`S-109`,figures:[V(`두께 차 / 슬래브 두께 ≥ 1/6: 다우얼바`,262,`c M130 14H184V120H310V166H206V250H130V166H30V120H130Z
               b M142 250V64L147 54M148 120V14M172 120V14
               b M30 133H310
               r M30 156H310
               pr 60,128.5 95,128.5 235,128.5 265,128.5 60,160.5 95,160.5 235,160.5 265,160.5
               b M196 250V131A6 6 0 0 0 190 125H130
               a M178 214V64L173 54
               w 54 120 122 인장 이음길이
               w 120 214 122 인장 정착길이
               v 120 166 300 D
               pr 143.5,32 137.5,72 137.5,104 137.5,190 137.5,226 176.5,32 181.8,72 181.8,104 200.5,190 200.5,226
               md 54 120 슬래브
               mr 130 236 벽체
               l 178 200 224 206 다우얼바
               l 150 125 224 98 90° 표준갈고리`),V(`두께 차 / 슬래브 두께 < 1/6: 굽혀서 이음`,252,`c M140 14H200V120H310V166H208V240H140V166H30V120H140Z
               b M30 133H310
               r M30 156H310
               pr 60,128.5 95,128.5 235,128.5 265,128.5 60,160.5 95,160.5 235,160.5 265,160.5
               b M152 240V64L157 54M158 120V14M182 120V14
               b M198 240V166L188 120V64L183 54
               w 54 120 132 인장 이음길이
               h 200 208 104 e
               v 120 166 300 D
               pr 153.5,32 147.5,72 147.5,104 147.5,190 147.5,222 186.5,32 192.5,72 192.5,104 202.5,190 202.5,222
               md 80 120 슬래브
               mr 140 206 벽체`)],notes:[`e/D는 벽체 두께 차를 슬래브 두께로 나눈 값`,...td]},{no:`5.3.5`,title:`상하층 두께가 다른 벽체 (양쪽 단차)`,sheet:`S-109`,figures:[V(`두께 차 / 슬래브 두께 < 1/6`,252,`c M140 14H200V120H310V166H208V240H132V166H30V120H140Z
               b M30 133H310
               r M30 156H310
               pr 60,128.5 95,128.5 235,128.5 265,128.5 60,160.5 95,160.5 235,160.5 265,160.5
               b M144 240V166L154 120V64L159 54M196 240V166L186 120V64L181 54
               pr 144.5,32 144.5,66 144.5,98 195.5,32 195.5,66 195.5,98 139.5,190 139.5,224 200.5,190 200.5,224
               md 80 120 슬래브
               mr 132 206 벽체
               b M149 120V14M191 120V14
               w 54 120 132 인장 정착길이
               h 200 208 104 e
               v 120 166 300 D
               l 196 166 226 200 굽힘 시작점|(슬래브 밑면)`)],notes:[...td,`이 상세의 겹치는 길이는 인장철근 정착길이로 확보`]},{no:`5.3.6`,title:`최하층 접합부`,sheet:`S-109`,figures:[V(`벽체와 기초`,286,`c M140 14H200V120H320V250H40V120H140Z
               b M152 120V14M188 120V14
               a M158 50V224A8 8 0 0 1 150 232H104M182 50V224A8 8 0 0 0 190 232H236
               b M40 132H320
               r M40 239H320
               or 146,34 146,68 146,102 194,34 194,68 194,102
               w 50 120 132 인장 이음길이
               v 68 102 208 S
               v 102 120 208 S/2
               w 120 232 94 표준갈고리|인장|정착길이
               v 120 250 288 기초|두께
               j 190 236 256 90° 표준갈고리
               pr 70,136.5 110,136.5 230,136.5 265,136.5 70,234.5 125,234.5 170,234.5 215,234.5 265,234.5
               mr 140 30 벽체
               md 272 120 기초
               l 56 239 60 270 기초 주근`)],notes:[`기초 두께가 벽체 수직철근 정착길이 이상이면 표준갈고리 생략 가능`,`이때는 시공 중 수직철근을 지지하기 위한 최소 길이만 필요`]}]},{title:`배근 상세`,details:[{no:`5.3.7`,title:`수평철근 배근 (벽 길이 1m 이하)`,sheet:`S-110`,figures:[V(`입면`,186,`c M80 34H250V176H80Z
               b M94 34V176M142 34V176M190 34V176M236 34V176
               s M86 76H244M86 71H112M86 136H244M86 131H112
               h 80 250 22 벽 길이 1m 이하
               l 244 76 268 66 후프철근
               l 236 110 268 110 수직근
               mr 80 104 벽체`),V(`기둥식 후프철근`,128,`c M60 30H280V92H60Z
               s M72 42H268V80H72ZM72 50L84 62M80 42L92 54
               ob 80,50 130,50 210,50 260,50 80,72 130,72 210,72 260,72
               j 60 280 104 벽 길이 1m 이하
               l 90 52 104 18 갈고리 여유길이 6db`),V(`대체 가능: U형 띠철근 2개`,128,`c M60 26H280V88H60Z
               s M90 34H262A8 8 0 0 1 270 42V72A8 8 0 0 1 262 80H90
               s M250 40H78A8 8 0 0 0 70 48V66A8 8 0 0 0 78 74H250
               ob 80,48 260,48 80,66 260,66
               j 78 262 102 인장 정착길이`)],notes:[`벽 길이가 1m 이하이면 수평철근을 기둥처럼 후프철근으로 배근`,`U형 띠철근 2개를 인장 정착길이만큼 겹쳐 대신할 수 있음`]},{no:`5.3.8`,title:`기둥식 배근 벽체`,sheet:`S-110`,figures:[ad(`수직근 순간격 150mm 미만: 하나 건너 하나씩`,29,2,`150 미만`),ad(`수직근 순간격 150mm 이상: 수직근마다`,44,1,`150 이상`)],tables:[[[`띠철근 수직간격 h`,`기준 (셋 중 최솟값)`],[`h1`,`벽체 두께 이하`],[`h2`,`수직철근 지름의 16배 이하 (HD13 이상 @200, HD10 이하 @150)`],[`h3`,`벽체 일람표의 수평철근 수직간격`]]],notes:[`벽체 배근도에 기둥식 배근으로 명기된 경우에만 시공`,`횡방향 띠철근은 수평철근과 같은 지름`]},{no:`5.3.9`,title:`지하외벽 전단보강`,sheet:`S-110`,figures:[V(`전단보강근 거는 모양 (입체)`,226,function(){let e=[0,1,2,3],t=(t,n)=>`
    r ${[0,1].map(e=>`M${40+t} ${97.5+n+40*e}L${264+t} ${153.5+n+40*e}`).join(``)}
    b ${e.map(e=>{let[r,i]=od(e,0);return`M${r+t} ${i+n-18}V${i+n+68}`}).join(``)}`,n=[0,1].flatMap(t=>e.map(e=>od(e,t))).map(([e,t])=>`M${e+9} ${t+8}L${e-3} ${t+3}L${e+33} ${t-47}L${e+43} ${t-40}`).join(``);return`${t(36,-46)}
    ${t(0,0)}
    a ${n}
    k M102 30L158 44L214 58L270 72M102 26V34M158 40V48M214 54V62M270 68V76
    t 132 30 S
    t 188 44 S
    t 244 58 S
    w 104 144 34 h
    l 252 174 270 200 수평 철근
    l 178 176 170 214 수직 철근
    l 266 104 292 88 전단|보강근`}()),V(`수평 단면`,168,`c M38 44H320V112H38Z
               r M38 60H320M38 96H320
               a ${id([64,122,180,238,296],50,106)}
               ob ${[64,93,122,151,180,209,238,267,296].map(e=>`${e},55.5 ${e},100.5`).join(` `)}
               j 64 122 124 S
               j 122 180 124 S
               j 180 238 124 S
               j 238 296 124 S
               w 44 112 30 벽|두께
               t 58 36 내측
               ts 34 162 외측 (흙에 닿는 면)
               l 185 78 140 22 전단보강 철근
               l 267 55.5 274 22 수직 철근`),V(`수직 단면과 철근 형상`,216,`c M44 14H108V184H44Z
               b M56 14V184M96 14V184
               a M50 36H102M50 78H102M50 120H102M50 162H102
               w 36 78 34 h
               w 78 120 34 h
               w 120 162 34 h
               j 44 108 194 벽 두께
               l 96 56 124 50 수직 철근
               l 78 162 124 156 전단보강 철근
               a M214 96L198 80A8 8 0 0 1 204 68H290A6 6 0 0 1 296 74V102
               t 204 52 135°
               t 296 56 90°
               t 212 114 6db
               t 284 120 HD10~16: 6db
               t 281 136 HD19~25: 12db`)],notes:[`전단보강근은 수평철근과 수직철근의 교차점에 걸어 배근`,`지하외벽은 수직철근이 수평철근의 바깥쪽`,`135° 갈고리 쪽 여유길이는 6db, 90° 갈고리 쪽은 HD10~HD16이 6db, HD19~HD25가 12db`]},{no:`5.3.10`,title:`토압이 작용하는 벽체`,sheet:`S-110`,figures:[V(`지하외벽 단면`,446,`c M24 52H236V422H24V322H170V132H150V88H24Z
               s M158 68H228V124H158Z
               b M24 60H206A6 6 0 0 1 212 66V98
               r M24 80H184
               b M224 322V82A6 6 0 0 0 218 76H196M182 322V98
               b M24 332H224A6 6 0 0 1 230 338V364
               r M24 406H224A6 6 0 0 0 230 400V374
               a M218 226V392A6 6 0 0 1 212 398H192M188 262V392A6 6 0 0 1 182 398H160
               or 194,152 194,178 194,204 194,230 194,256 194,282 194,308 212,152 212,178 212,204 212,230 212,256 212,282 212,308
               ob 164.5,74.5 188,74.5
               or 164.5,117.5 194,117.5 217.5,117.5
               pr 60,64.5 96,64.5 132,64.5 60,75.5 96,75.5 132,75.5
               pr 44,336.5 80,336.5 116,336.5 152,336.5 44,401.5 80,401.5 116,401.5 152,401.5
               g M170 322H236
               h 150 212 20 ldh
               h 96 132 44 S
               h 132 150 44 S/2
               h 150 184 44 150
               w 98 132 142 150
               v 66 98 244 90° 표준갈고리
               v 226 322 246 인장|이음길이
               w 262 322 162 압축|이음길이
               v 322 332 246 40 이상
               v 332 364 246 90°|표준갈고리
               v 374 406 246 90°|표준갈고리
               v 406 422 246 75
               v 322 422 318 D
               l 224 164 252 160 벽체 수직근
               l 212 178 252 180 벽체 수평근
               t 276 212 토압 쪽
               t 90 220 실내 쪽
               md 54 52 지붕층 슬래브
               ml 236 138 벽체
               md 84 322 지하 바닥`)],notes:[`벽체 수평근은 수직근 안쪽에 배치`,`토압 쪽 수직근은 인장 이음길이, 실내 쪽 수직근은 압축 이음길이 확보`,`지붕층 슬래브 상부근은 갈고리 정착길이(ldh), 하부근은 보 안으로 150, 첫 철근은 S/2`,`바닥 상·하부근의 끝은 90° 표준갈고리로 정착`]},{no:`5.3.11`,title:`개구부 배근`,sheet:`S-110`,figures:[V(`보강 배근 (입면)`,254,`k M100 60H230V180H100Z
               k M100 60L230 180M230 60L100 180
               a M88 18V222M94 18V222M236 18V222M242 18V222M50 48H280M50 54H280M50 186H280M50 192H280
               h 242 280 34 ld
               w 18 48 44 ld
               t 165 124 개구부
               l 242 130 258 130 최소|2-HD16
               l 150 192 166 236 최소 2-HD16`),V(`개구부 옆 단면`,170,`c M90 44H300V100H90Z
               r M105 59H300M105 85H300
               a M188 56L179 54H105A6 6 0 0 0 99 60V84A6 6 0 0 0 105 90H179L188 88
               oa 109,64 109,80
               ob 165,64 165,80 221,64 221,80 277,64 277,80
               j 99 188 112 B급 이음길이
               j 109 165 140 S
               j 165 221 140 S
               j 221 277 140 S
               v 44 100 308 벽|두께
               t 46 76 개구부
               l 109 64 100 22 최소 2-HD16
               l 150 54 164 22 U형 철근
               l 236 59 244 22 수평근`)],notes:[`ld는 인장철근 정착길이, 600mm 이상`,`끊어진 철근의 1/2씩을 개구부 양쪽에 배근, 최소 2-HD16. 가로·세로 모두 보강`,`개구부가 300mm 이하이고 주근이 끊기지 않으면 보강 생략 가능`,`개구부 위나 아래에 보(헛보 포함)가 있으면 보강근 생략 가능`]},{no:`5.3.12`,title:`SET-BACK 부분`,sheet:`S-110`,figures:[V(`위층 벽이 들어간 부분`,346,`c M178 20H204V140H296V164H204V194H172V314H146V194H62V168H146V140H178Z
               s M150 144H200V190H150Z
               a M184 40V186M198 40V186M152 150V294M166 150V294
               a M150 146H290M150 158H290M72 174H200M72 188H200
               v 40 140 216 1,500
               w 194 294 134 1,500
               h 204 290 132 1,000
               h 72 146 160 1,000
               w 168 194 54 슬래브|두께
               j 146 172 322 벽체 두께
               h 146 178 34 SET-BACK
               v 140 194 306 400|이상
               l 198 70 226 60 ① 수직 추가근
               l 270 158 262 186 ②
               l 90 188 100 212 ②
               l 152 270 124 280 ① 수직 추가근
               l 196 190 216 226 ③ 보, 스터럽|HD10@100 (폐쇄형)
               t 84 110 세대 안
               mr 178 66 벽체
               ml 172 304 벽체
               md 72 168 슬래브
               l 288 142 292 84 지붕|슬래브`)],tables:[[[`층 차이`,`①`,`②`,`③`,`비고`],[`2개 층 이하`,`HD10`,`HD10`,`12-HD16 (상·하 각 6)`,`X: 2-HD13`],[`3개 층`,`HD13`,`HD13`,`12-SHD19 (상·하 각 6)`,`X: 2-HD13`]]],notes:[`①은 아래 1개 층 벽체 수직근과 같은 간격으로 추가, ②는 슬래브 상·하부 추가근`,`4개 층 이상 차이가 나면 책임구조기술자와 협의`,`구조계산서에 별도 상세가 있으면 그 상세를 적용`,`비고의 X: 2-HD13은 예시`]},{no:`5.3.13`,title:`외기에 접하는 벽체 줄눈`,sheet:`S-110`,figures:[V(`양각줄눈 (면 밖으로 돌출)`,206,`c M130 40H230V190H130Z
               z M116 60H130V104H116ZM116 130H130V174H116Z
               b M154 40V190M206 40V190
               or 148,56 148,92 148,128 148,164 212,56 212,92 212,128 212,164
               h 130 230 26 벽체 구조 치수
               h 130 145 78 피복
               j 215 230 100 피복
               l 122 84 100 84 줄눈
               l 206 52 252 52 수직근
               l 212 92 252 92 수평근
               t 70 180 외부
               t 270 180 내부`),V(`음각줄눈 (면 안으로 파임)`,206,`c M120 40H230V190H120V126L130 122V106L120 102Z
               b M154 40V190M206 40V190
               g M130 24V190
               or 148,56 148,92 148,128 148,164 212,56 212,92 212,128 212,164
               h 130 230 26 벽체 구조 치수
               j 130 145 96 피복
               j 215 230 100 피복
               l 122 114 100 100 줄눈
               l 206 52 252 52 수직근
               l 212 92 252 92 수평근
               t 70 180 외부
               t 270 180 내부`)],notes:[`양각줄눈은 돌출부를 뺀 벽면부터가 구조 치수이고 피복두께도 그 면에서 잼`,`음각줄눈은 파인 깊이를 뺀 나머지가 구조 치수이고, 피복두께는 줄눈 바닥에서 잼`]}]}]},iu,au],cd=[[`b`,`상부근·수직근`],[`r`,`하부근·수평근`],[`a`,`보강근·이음근`],[`s`,`스터럽·띠철근`],[`dot`,`점: 직각 방향 철근(가로근)`]];function ld(){let[e,t]=C.useState(`slab`),n=sd.find(t=>t.id===e);return T.jsxs(`div`,{className:`details`,children:[T.jsx(`fieldset`,{className:`members`,"aria-label":`부재`,children:sd.map(n=>T.jsxs(`button`,{type:`button`,"aria-pressed":n.id===e,onClick:()=>t(n.id),children:[n.name,T.jsx(`small`,{children:n.groups.flatMap(e=>e.details).length})]},n.id))}),T.jsx(`div`,{className:`legend`,children:cd.map(([e,t])=>T.jsx(`span`,{className:`d-key-${e}`,children:t},e))}),n?.groups.map(e=>T.jsxs(`section`,{children:[e.title&&T.jsx(`h2`,{children:e.title}),T.jsx(`div`,{className:`group`,children:e.details.map(e=>T.jsxs(`details`,{children:[T.jsxs(`summary`,{children:[T.jsx(`b`,{children:e.no}),T.jsx(`span`,{children:e.title})]}),T.jsx(`div`,{className:`figures`,children:e.figures.map(e=>T.jsx(us,{...e},e.caption))}),e.tables?.map(([e=[],...t])=>T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsx(`tr`,{children:e.map(e=>T.jsx(`th`,{children:e},e))})}),T.jsx(`tbody`,{children:t.map(t=>T.jsx(`tr`,{children:t.map((t,n)=>T.jsx(`td`,{children:t},e[n]))},t.join(`,`)))})]},e.join(`,`))),T.jsx(`ul`,{children:e.notes.map(e=>T.jsx(`li`,{children:e},e))}),T.jsxs(`p`,{className:`foot`,children:[`현장 구조일반사항 `,e.sheet,` 참고`]})]},e.no))})]},e.title??n.id)),T.jsx(`p`,{className:`foot`,children:`이해를 돕기 위해 새로 그린 그림이며 축척은 맞지 않아요. 시공과 검측은 구조도면과 구조일반사항 원본으로 확인하세요.`})]})}function Z({from:e,to:t,className:n}){let[r,i]=e,[a,o]=t,[s,c]=i===o?[0,6]:[6,0];return T.jsx(`path`,{className:n,d:`M${r} ${i}L${a} ${o}M${r-s} ${i-c}L${r+s} ${i+c}M${a-s} ${o-c}L${a+s} ${o+c}`})}function Q({title:e,height:t,children:n}){return T.jsxs(`figure`,{children:[T.jsx(`svg`,{viewBox:`0 0 340 ${t}`,role:`img`,"aria-label":e,children:n}),T.jsx(`figcaption`,{children:e})]})}function ud({length:e,tail:t}){return T.jsxs(Q,{title:`90° 표준갈고리`,height:208,children:[T.jsx(`path`,{className:`face`,d:`M60 48V178`}),T.jsx(`path`,{className:`hatch`,d:`M60 52L46 66M60 70L46 84M60 88L46 102M60 106L46 120M60 124L46 138M60 142L46 156M60 160L46 174`}),T.jsx(`path`,{className:`bar`,d:`M42 76H240A34 34 0 0 1 274 110V192`}),T.jsx(`path`,{className:`guide`,d:`M280 24V72M214 110H268M214 192H268`}),T.jsx(Z,{className:`ld`,from:[60,34],to:[280,34]}),T.jsxs(`text`,{className:`ld`,x:`170`,y:`25`,textAnchor:`middle`,children:[`ldh `,e]}),T.jsx(Z,{className:`tail`,from:[226,110],to:[226,192]}),T.jsx(`text`,{className:`tail`,x:`214`,y:`148`,textAnchor:`end`,children:`12db 이상`}),T.jsx(`text`,{className:`tail`,x:`214`,y:`168`,textAnchor:`end`,children:t}),T.jsx(`text`,{x:`46`,y:`198`,children:`위험단면`})]})}function dd({length:e,tail:t}){return T.jsxs(Q,{title:`180° 표준갈고리`,height:208,children:[T.jsx(`path`,{className:`face`,d:`M60 48V178`}),T.jsx(`path`,{className:`hatch`,d:`M60 52L46 66M60 70L46 84M60 88L46 102M60 106L46 120M60 124L46 138M60 142L46 156M60 160L46 174`}),T.jsx(`path`,{className:`bar`,d:`M42 76H246A28 28 0 0 1 246 132H186`}),T.jsx(`path`,{className:`guide`,d:`M280 24V100M246 138V164M186 138V164`}),T.jsx(Z,{className:`ld`,from:[60,34],to:[280,34]}),T.jsxs(`text`,{className:`ld`,x:`170`,y:`25`,textAnchor:`middle`,children:[`ldh `,e]}),T.jsx(Z,{className:`tail`,from:[186,156],to:[246,156]}),T.jsx(`text`,{className:`tail`,x:`216`,y:`180`,textAnchor:`middle`,children:`4db, 60mm 이상`}),T.jsx(`text`,{className:`tail`,x:`216`,y:`199`,textAnchor:`middle`,children:t}),T.jsx(`text`,{x:`46`,y:`198`,children:`위험단면`})]})}function ef({hooked:e}){return T.jsxs(Q,{title:`단부기둥에 정착하는 경우`,height:186,children:[T.jsx(`path`,{className:`face`,d:`M90 14V176M200 14V76M320 76H200M320 136H200V176`}),T.jsx(`path`,{className:`bar`,d:e?`M320 90H122A16 16 0 0 0 106 106V160`:`M320 90H100`}),T.jsx(`path`,{className:`guide`,d:`M100 40V84M200 40V76`}),T.jsx(Z,{className:`ld`,from:[100,48],to:[200,48]}),T.jsx(`text`,{className:`ld`,x:`150`,y:`38`,textAnchor:`middle`,children:e?`ldh`:`ld`}),e&&T.jsxs(T.Fragment,{children:[T.jsx(Z,{className:`tail`,from:[74,106],to:[74,160]}),T.jsx(`text`,{className:`tail`,x:`64`,y:`138`,textAnchor:`end`,children:`12db`})]}),T.jsx(`text`,{x:`208`,y:`56`,children:`기둥 면 = 위험단면`}),T.jsx(`text`,{x:`260`,y:`122`,textAnchor:`middle`,children:`보`}),T.jsx(`text`,{x:`150`,y:`172`,textAnchor:`middle`,children:`기둥`})]})}function tf(){return T.jsxs(Q,{title:`인접보에 정착하는 경우`,height:186,children:[T.jsx(`path`,{className:`face`,d:`M20 76H120V14M200 14V76H320M20 136H120V176M200 176V136H320`}),T.jsx(`path`,{className:`bar`,d:`M320 90H66`}),T.jsx(`path`,{className:`guide`,d:`M66 40V84M200 40V76`}),T.jsx(Z,{className:`ld`,from:[66,48],to:[200,48]}),T.jsx(`text`,{className:`ld`,x:`96`,y:`38`,textAnchor:`middle`,children:`ld`}),T.jsx(`text`,{x:`208`,y:`56`,children:`기둥 면 = 위험단면`}),T.jsx(`text`,{x:`260`,y:`122`,textAnchor:`middle`,children:`보`}),T.jsx(`text`,{x:`160`,y:`172`,textAnchor:`middle`,children:`기둥`})]})}function nf({hooked:e,angle:t,length:n,tail:r}){let i={length:`${n.toLocaleString(`ko-KR`)}mm`,tail:`= ${r.toLocaleString(`ko-KR`)}mm`};return e?T.jsxs(`div`,{className:`rbfig`,children:[t===90?T.jsx(ud,{...i}):T.jsx(dd,{...i}),t===90&&T.jsx(ef,{hooked:!0})]}):T.jsxs(`div`,{className:`rbfig`,children:[T.jsx(tf,{}),T.jsx(ef,{hooked:!1})]})}var rf=`gamri.rebar.v2`,af={member:1,d:22,grade:`SD600`,fck:27,top:!1,mode:`hook`,angle:90,cover:!1,ties:!1};function of(){try{let e={...af,...JSON.parse(localStorage.getItem(rf)??``)};if(A[e.member]&&k.includes(e.d))return e}catch{}return af}function sf({name:e,length:t}){let{value:n,calc:r,table:i}=t,a=n===i,o=a&&Math.abs(n-r)/r>.05,s=`표에 없음 · 계산값`;return a?s=`현장 표 값`:i!==void 0&&(s=`현장 표는 ${i.toLocaleString(`ko-KR`)}mm`),T.jsxs(`div`,{children:[T.jsx(`span`,{children:e}),T.jsxs(`b`,{children:[n.toLocaleString(`ko-KR`),T.jsx(`small`,{children:`mm`})]}),T.jsx(`em`,{children:s}),o&&T.jsxs(`em`,{className:`rbwarn`,children:[`계산하면 `,r.toLocaleString(`ko-KR`),`mm. 표 오기인지 확인 필요`]})]})}var cf=A[0];function lf(){let[e,t]=C.useState(of),n=A[e.member]??cf,r=ur.find(t=>t.name===e.grade)?.fy??600,i=n.name===`기둥`,a=e.top&&!i,o=ii(n,a,e.d,r,e.fck),s=e.mode===`hook`,c=ai(e.d,r,e.fck,e),l=s?[...c.steps,...o.steps]:o.steps,u=n=>{let r={...e,...n};t(r),localStorage.setItem(rf,JSON.stringify(r))};return T.jsxs(`div`,{className:`rebar`,children:[T.jsxs(`div`,{className:`group`,children:[T.jsx(`h2`,{className:`cap`,children:`조건`}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:`정착`}),T.jsx(M,{label:`정착 방식`,id:`rbMode`,value:e.mode,onSelect:e=>u({mode:e===`straight`?`straight`:`hook`}),options:[[`hook`,`표준갈고리`],[`straight`,`직선`]]})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`label`,{htmlFor:`rbMember`,children:`부재`}),T.jsx(`select`,{id:`rbMember`,value:e.member,onChange:e=>{let t=Number(e.target.value),n=A[t]??cf;u({member:t,fck:n.fck,top:!1})},children:A.map((e,t)=>T.jsx(`option`,{value:t,children:e.name},e.name))})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`label`,{htmlFor:`rbSize`,children:`철근`}),T.jsx(`select`,{id:`rbSize`,value:e.d,onChange:e=>{let t=Number(e.target.value);u({d:t,grade:ti(t)})},children:k.map(e=>T.jsxs(`option`,{value:e,children:[`D`,e]},e))})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`label`,{htmlFor:`rbGrade`,children:`강종`}),T.jsx(`select`,{id:`rbGrade`,value:e.grade,onChange:e=>u({grade:e.target.value}),children:ur.map(e=>T.jsxs(`option`,{value:e.name,children:[e.name,` (fy `,e.fy,`MPa)`]},e.name))})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`label`,{htmlFor:`rbFck`,children:`fck`}),T.jsx(`select`,{id:`rbFck`,value:e.fck,onChange:e=>u({fck:Number(e.target.value)}),children:ei.map(e=>T.jsxs(`option`,{value:e,children:[e,` MPa`]},e))})]}),!i&&T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:`위치`}),T.jsx(M,{label:`철근 위치`,id:`rbTop`,value:e.top?`top`:`normal`,onSelect:e=>u({top:e===`top`}),options:[[`normal`,`일반`],[`top`,`상부근 ×1.3`]]})]}),s&&T.jsxs(T.Fragment,{children:[T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:`갈고리`}),T.jsx(M,{label:`갈고리 각도`,id:`rbAngle`,value:String(e.angle),onSelect:e=>u({angle:e===`180`?180:90}),options:[[`90`,`90°`],[`180`,`180°`]]})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:`측면 피복`}),T.jsx(M,{label:`측면 피복`,id:`rbCover`,value:e.cover?`y`:`n`,onSelect:e=>u({cover:e===`y`}),options:[[`n`,`70 미만`],[`y`,`70 이상 ×0.7`]]})]}),T.jsxs(`div`,{className:`cellrow`,children:[T.jsx(`span`,{children:`띠철근`}),T.jsx(M,{label:`띠철근·스터럽`,id:`rbTies`,value:e.ties&&c.tiesAllowed?`y`:`n`,onSelect:e=>u({ties:e===`y`}),options:[[`n`,`없음`],[`y`,`3db 이하 ×0.8`]]})]}),!c.tiesAllowed&&T.jsx(`p`,{className:`foot`,children:`fy 550MPa 초과 철근(SD600)은 띠철근 보정 0.8을 쓸 수 없어요.`})]}),T.jsx(`p`,{className:`foot`,children:`부재를 고르면 현장 fck가 들어가요. 지하주차장 PC는 기둥 35, 보 30, 슬래브 40으로 바꿔 주세요. 상부근은 철근 아래 콘크리트가 300mm를 넘는 수평철근이에요.`})]}),T.jsxs(`div`,{className:`group rbres`,"aria-live":`polite`,children:[T.jsxs(`h2`,{className:`cap`,children:[n.name,` `,a&&`상부근 `,`HD`,e.d,` (`,e.grade,`)`]}),T.jsxs(`div`,{className:`rbnums`,children:[s?T.jsx(sf,{name:`정착길이 ldh (${e.angle}°)`,length:c.ldh}):T.jsx(sf,{name:`정착길이 ld (직선)`,length:o.ld}),T.jsx(sf,{name:`이음길이 (B급)`,length:o.lap})]}),T.jsxs(`p`,{className:`foot`,children:[`A급 이음은 `,o.ld.value.toLocaleString(`ko-KR`),`mm. 배근량이 소요량의 2배 이상이고 이음 비율이 50% 이하일 때만 쓸 수 있어요.`,r===600&&` SD600 최소 피복은 ${function(e,t){return e===`simple`?{29:50,32:60}[t]??40:{10:20,13:30,16:40,19:40,22:50,25:50,29:60}[t]??70}(n.rule,e.d)}mm예요(부재별 피복 기준과 비교해 큰 값).`]}),T.jsx(nf,{hooked:s,angle:e.angle,length:c.ldh.value,tail:c.tail}),T.jsx(`ol`,{className:`rbsteps`,children:l.map(e=>T.jsxs(`li`,{children:[T.jsx(`b`,{children:e.label}),` `,e.text]},e.label))})]}),T.jsxs(`div`,{className:`group`,children:[T.jsx(`h2`,{className:`cap`,children:`기준`}),T.jsxs(`ul`,{className:`rbnote`,children:[T.jsx(`li`,{children:`직선 정착과 이음은 현장 구조일반사항 S-101~S-103(2025. 05.)의 표 값이에요. fck 40, 기초 HD10, 슬래브·벽체 상부근처럼 표에 없는 조건만 같은 식으로 계산해요.`}),T.jsx(`li`,{children:`직선 정착: 기둥·보는 약산식, 슬래브·벽체는 c = 20 + db/2, 기초는 c = 50mm인 정밀식. 300mm 이상, B급 이음 = 1.3 ld.`}),T.jsx(`li`,{children:`표의 전제: 슬래브는 두께 300mm 이하. 기초는 철근 간격 100mm 이상, 상부 피복 40mm 이상(SD600은 HD22·25 50, HD29 60, HD32 70mm).`}),s&&T.jsx(`li`,{children:`갈고리 정착은 현행 KDS 14 20 52 식(계수 0.24)으로 계산해요. 현장 표는 0.25로 작성돼 조금 더 길어요. 8db 이상, 150mm 이상. 측면 피복 70mm 이상(90°는 갈고리 넘어선 부분도 50mm 이상)이면 0.7, 3db 이하 간격 띠철근·스터럽으로 둘러싸면 0.8. SD600은 KDS 14 20 52 4.1.5(6)에 따라 0.8을 쓸 수 없어요.`}),T.jsx(`li`,{children:`3개 다발철근은 20%, 4개는 33% 늘려요. HD35 초과 철근은 겹침이음을 할 수 없어요.`})]})]})]})}var uf=C.lazy(async()=>{let{Wall3d:e}=await v(async()=>{let{Wall3d:e}=await import(`./wall3d-DPyVE6R_.js`);return{Wall3d:e}},__vite__mapDeps([0,1]));return{default:e}});function df(){let[e,t]=C.useState(!1);C.useEffect(()=>{let e=new AbortController;return import(new URL(`/cm-pocket/cad.js`,document.baseURI).href).then(({mountCad:t})=>{e.signal.aborted||t(e.signal)}).catch(()=>t(!0)),()=>e.abort()},[]);let[n,r]=C.useState(`cad`);return T.jsxs(T.Fragment,{children:[T.jsx(M,{label:`도면 도구`,id:`cadMode`,value:n,onSelect:r,options:[[`cad`,`도면 보기`],[`wall3d`,`3D 배근`],[`rebar`,`정착·이음`],[`details`,`구조일반사항`]]}),T.jsxs(`div`,{className:`cadpane`,hidden:n!==`cad`,children:[e&&T.jsx(`p`,{role:`alert`,children:`도면 해석기를 불러오지 못했습니다.`}),T.jsxs(`div`,{className:`cadbar`,children:[T.jsxs(`label`,{className:`btn pri cadopen`,children:[T.jsx(`input`,{id:`cadFile`,type:`file`,accept:`.dxf,.dwg,application/dxf,image/vnd.dxf,application/octet-stream`}),T.jsx(O,{weight:`fill`,size:20,"aria-hidden":!0}),`도면 열기`]}),T.jsxs(`div`,{className:`cadmeta`,children:[T.jsx(`b`,{id:`cadName`,children:`DWG · DXF`}),T.jsx(`span`,{id:`cadSt`,children:`기기에 저장된 도면을 열 수 있어요`})]})]}),T.jsxs(`div`,{className:`cadwrap`,children:[T.jsx(`canvas`,{id:`cadCv`,"aria-label":`도면`}),T.jsxs(`div`,{className:`cadempty`,id:`cadEmpty`,children:[T.jsx(sn,{size:52,weight:`duotone`,"aria-hidden":!0}),T.jsx(`b`,{children:`도면을 열어 주세요`}),`두 점을 선택하면 거리를 잴 수 있어요.`,T.jsx(`br`,{}),`두 손가락이나 마우스로 확대하고 이동해 보세요.`]}),T.jsxs(`div`,{className:`cadtools`,id:`cadTools`,hidden:!0,children:[T.jsx(`button`,{type:`button`,id:`cadMeasure`,"aria-pressed":`true`,children:`측정`}),T.jsx(`button`,{type:`button`,id:`cadDraw`,"aria-pressed":`false`,children:`선`}),T.jsx(`button`,{type:`button`,id:`cadSelect`,"aria-pressed":`false`,children:`선택`}),T.jsx(`button`,{type:`button`,id:`cadSnap`,"aria-pressed":`true`,children:`스냅`}),T.jsx(`button`,{type:`button`,id:`cadOrtho`,"aria-pressed":`false`,children:`직교`}),T.jsx(`button`,{type:`button`,id:`cadFit`,children:`전체`}),T.jsx(`button`,{type:`button`,id:`cadClear`,children:`지우기`})]}),T.jsxs(`div`,{className:`cadline`,id:`cadLine`,hidden:!0,children:[T.jsx(`button`,{type:`button`,id:`cadWhite`,className:`swatch`,"aria-label":`흰색 선`,"aria-pressed":`true`}),T.jsx(`button`,{type:`button`,id:`cadRed`,className:`swatch red`,"aria-label":`빨간색 선`,"aria-pressed":`false`}),T.jsxs(`form`,{id:`cadLineEdit`,hidden:!0,children:[T.jsxs(`label`,{children:[T.jsx(`input`,{id:`cadLineLen`,"aria-label":`선 길이`,inputMode:`decimal`,autoComplete:`off`}),T.jsx(`span`,{id:`cadLineUnit`})]}),T.jsx(`button`,{type:`submit`,children:`적용`})]}),T.jsx(`button`,{type:`button`,id:`cadLineDel`,hidden:!0,children:`삭제`})]}),T.jsx(`div`,{className:`cadres`,id:`cadRes`})]})]}),n===`wall3d`&&T.jsx(C.Suspense,{fallback:T.jsx(`p`,{className:`foot`,children:`3D 배근을 불러오는 중…`}),children:T.jsx(uf,{})}),n===`rebar`&&T.jsx(lf,{}),n===`details`&&T.jsx(ld,{})]})}function $({text:e,terms:t}){if(!t.length)return e;let n=RegExp(`(${t.map(e=>e.replaceAll(/[.*+?^{}$()|[\]\\]/gu,`\\$&`)).join(`|`)})`,`giu`),r=0;return e.split(n).map((e,t)=>(r+=e.length,t%2?T.jsx(`mark`,{children:e},r):e))}function ep({article:e,terms:t,expanded:n=!1}){let{row:r,doc:i}=e,[,a,o,s,c,l]=r,[u,d]=C.useState(n),[f,p]=C.useState(!1),m=i.k===`법령`&&/^제\d/u.test(a)?`https://www.law.go.kr/법령/${encodeURIComponent(i.n.replaceAll(/\s/gu,``))}/${encodeURIComponent(a)}`:i.url;return T.jsxs(`article`,{className:`card art2`,children:[T.jsxs(`div`,{className:`meta`,children:[T.jsx(`b`,{children:i.n}),` · `,s]}),T.jsxs(`h3`,{children:[a,` `,o&&T.jsx($,{terms:t,text:`(${o})`}),l&&T.jsx(`span`,{className:`badge2`,children:`개정 예정`})]}),T.jsx(`div`,{className:u?`body`:`body clip`,children:T.jsx($,{text:c,terms:t})}),f&&T.jsxs(`div`,{className:`up`,children:[`[개정 예정, `,i.up?.eff,` 시행]`,`
`,l]}),T.jsxs(`div`,{className:`tools`,children:[T.jsx(`button`,{type:`button`,onClick:()=>d(!u),children:u?`접기`:`펼치기`}),l&&T.jsxs(`button`,{type:`button`,onClick:()=>p(!f),children:[`개정 예정 내용 (`,i.up?.eff,` 시행)`]}),m&&T.jsx(`a`,{href:m,target:`_blank`,rel:`noopener noreferrer`,children:`국가법령정보센터 ›`})]})]})}function tp({category:e,terms:t}){let n=so.filter(n=>(e===`전체`||e===n.c)&&t.every(e=>[n.t,n.s,n.c,...n.b,n.m].join(` `).toLowerCase().includes(e)));return T.jsxs(T.Fragment,{children:[T.jsxs(`div`,{className:`count`,id:`cnt`,children:[n.length,`개 항목`]}),T.jsxs(`div`,{id:`list`,children:[n.map((e,r)=>T.jsxs(C.Fragment,{children:[R(n[r-1]?.s??``)!==R(e.s)&&T.jsx(`h2`,{className:`lawhead`,children:R(e.s)}),T.jsxs(`article`,{className:`card`,children:[T.jsx(`h3`,{children:T.jsx($,{terms:t,text:e.t})}),T.jsxs(`div`,{className:`src`,children:[e.l?T.jsx(`a`,{href:e.l,target:`_blank`,rel:`noopener noreferrer`,children:T.jsx($,{terms:t,text:e.s})}):e.s,` `,`· `,e.c]}),T.jsx(`ul`,{children:e.b.map(e=>T.jsx(`li`,{children:T.jsx($,{terms:t,text:e})},e))}),e.m&&T.jsxs(`div`,{className:`memo`,children:[T.jsx(`b`,{children:`실무 메모`}),` `,T.jsx($,{terms:t,text:e.m})]})]})]},e.t)),n.length===0&&T.jsx(`div`,{className:`empty`,children:`찾는 항목이 없습니다. 법령 원문에서 찾아 보세요.`})]}),T.jsx(`p`,{className:`hint`,children:`원문 확인일 2026-12-18 (국가법령정보센터, 국가건설기준센터). 실무 메모는 작성자의 해석입니다.`})]})}function np({category:e,terms:t,article:n,documentName:r,showDoc:i,limit:a,more:o}){let{data:s,isError:c,refetch:l}=it(co);if(c)return T.jsxs(`div`,{className:`empty`,children:[`법령 원문을 불러오지 못했습니다.`,` `,T.jsx(`button`,{type:`button`,onClick:()=>l(),children:`다시 시도`})]});if(!s)return T.jsx(`div`,{className:`empty`,children:`법령 원문을 불러오는 중…`});let u=lo.find(([t])=>t===e)?.[1]??(()=>!0),d=s.docs.filter(e=>u(e.n)),f=!t.length&&!r&&!n,p=n?[n]:s.articles.filter(e=>r?e.doc.n===r:f||!u(e.doc.n)?!1:t.every(t=>/^제?\d+조(?:의\d+)?$/u.test(t)?e.row[1]===(t.startsWith(`제`)?t:`제${t}`):e.hay.includes(t)));return T.jsxs(T.Fragment,{children:[T.jsx(`div`,{className:`count`,id:`cnt`,children:f?`${d.length}개 법령·규칙 · 검색어를 넣으면 조문을 찾습니다`:`${r??``} ${p.length.toLocaleString()}개 조문`}),T.jsxs(`div`,{id:`list`,className:f?`document-list`:`article-list`,children:[f&&d.map(e=>T.jsxs(`article`,{className:`card`,children:[T.jsx(`h3`,{children:e.n}),T.jsxs(`div`,{className:`src`,children:[e.k,` · 시행 `,e.eff,` `,e.no&&`· 제${e.no}호`,` `,e.up&&`· 개정 예정 ${e.up.eff}`]}),T.jsx(`button`,{type:`button`,className:`btn`,onClick:()=>i(e.n),children:`조문 보기`})]},e.n)),p.slice(0,a).map(e=>T.jsx(ep,{article:e,terms:t,expanded:!!n},e.id)),!f&&p.length===0&&T.jsx(`div`,{className:`empty`,children:`찾는 조문이 없습니다. 단어를 줄이거나 바꿔 보세요.`})]}),p.length>a&&T.jsx(`button`,{type:`button`,id:`more`,className:`btn more`,onClick:o,children:`더 보기`}),T.jsxs(`p`,{className:`hint`,children:[`법령 `,s.docs.filter(e=>e.k===`법령`).length,`개·행정규칙`,` `,s.docs.filter(e=>e.k===`행정규칙`).length,`개, 조문`,` `,s.articles.length.toLocaleString(),`개. `,s.built,` 기준. 정확한 적용은 국가법령정보센터 원문으로 확인하세요.`]})]})}function rp({selection:e}){let[t,n]=C.useState(!!e&&`article`in e),[r,i]=C.useState(e&&`title`in e?e.title:``),[a,o]=C.useState(`전체`),[s,c]=C.useState(e&&`article`in e?e.article:void 0),[l,u]=C.useState(),[d,f]=C.useState(50),p=C.useDeferredValue(r).trim().toLowerCase().split(/\s+/u).filter(Boolean);function m(e=`전체`){o(e),u(void 0),c(void 0),f(50)}let h=t?lo.map(([e])=>e):[`전체`,...oo];return T.jsxs(T.Fragment,{children:[T.jsxs(`div`,{className:`handbook-controls`,children:[T.jsx(M,{label:`핸드북`,id:`hbMode`,value:t?`full`:`core`,onSelect:e=>{n(e===`full`),m()},options:[[`core`,`핵심 정리`],[`full`,`법령 원문`]]}),T.jsxs(`div`,{className:`search`,children:[T.jsxs(`div`,{className:`sbox`,children:[T.jsx(er,{weight:`bold`,"aria-hidden":!0}),T.jsx(`input`,{id:`q`,type:`search`,value:r,placeholder:t?`비계 침하, 제58조 등`:`침하, 겹침길이, 한중, 해체`,"aria-label":`핸드북 검색`,autoComplete:`off`,onChange:e=>{i(e.target.value),m(a)}})]}),T.jsx(`div`,{className:`chips`,id:`cats`,children:h.map(e=>T.jsx(`button`,{type:`button`,"aria-pressed":a===e,onClick:()=>m(e),children:e},e))})]})]}),T.jsx(`div`,{className:`handbook-results`,children:t?T.jsx(np,{category:a,terms:p,article:s,documentName:l,showDoc:e=>{u(e),scrollTo(0,0)},limit:d,more:()=>f(d+50)}):T.jsx(tp,{category:a,terms:p})})]})}var ip={board:{title:`보드판`,icon:D},cad:{title:`도면`,icon:nr},handbook:{title:`핸드북`,icon:cn}},ap=Object.keys(ip),op=`gamri-sidebar-v1`,sp=e=>Math.max(200,Math.min(320,e));function cp(){try{let e=JSON.parse(localStorage.getItem(op)??`{}`);return{collapsed:e.collapsed===!0,width:Number.isFinite(e.width)?sp(e.width):240}}catch{return{collapsed:!1,width:240}}}function lp({view:e}){let[t,n]=C.useState(cp),{collapsed:r,width:i}=t;function a(e){n(e),F(op,e)}return T.jsxs(`nav`,{"aria-label":`주요 메뉴`,"data-collapsed":r,children:[T.jsxs(`div`,{className:`sidebar-head`,style:{width:r?72:i},children:[T.jsxs(`div`,{className:`brand`,children:[T.jsx(tr,{weight:`fill`,size:26,"aria-hidden":!0}),`CM포켓`]}),T.jsx(`button`,{type:`button`,"aria-expanded":!r,"aria-label":r?`사이드바 펼치기`:`사이드바 접기`,onClick:()=>a({...t,collapsed:!r}),children:T.jsx(r?un:ln,{weight:`bold`,size:16,"aria-hidden":!0})})]}),T.jsxs(`div`,{className:`nav-links`,children:[T.jsx(`div`,{"aria-hidden":!0,className:`nav-indicator`,style:{transform:`translateX(${ap.indexOf(e)*100}%)`}}),ap.map(t=>{let{title:n,icon:r}=ip[t],i=t===e;return T.jsxs(c,{to:`/`,hash:t,activeOptions:{includeHash:!0},"data-t":t,"aria-label":n,"aria-current":i?`page`:!1,title:n,className:i?`on`:``,children:[T.jsx(r,{weight:i?`fill`:`bold`,size:24,"aria-hidden":!0}),T.jsx(`span`,{children:n})]},t)})]}),!r&&T.jsx(`input`,{className:`sidebar-resize`,type:`range`,"aria-label":`사이드바 너비`,value:i,min:200,max:320,onChange:e=>a({collapsed:r,width:e.target.valueAsNumber}),onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId)},onPointerMove:e=>{e.currentTarget.hasPointerCapture(e.pointerId)&&n({collapsed:r,width:sp(Math.round(e.clientX))})},onLostPointerCapture:()=>F(op,t)})]})}var up=t({component:()=>dp});function dp(){let e=function(e){let t=S();return b(t.stores.location,n(e,t))}({select:e=>e.hash}),t=e===`cad`||e===`handbook`?e:`board`,[r,i]=w.useState({key:0}),[a,o]=w.useState(``);return w.useEffect(()=>{if(!(`serviceWorker`in navigator))return;let e=navigator.serviceWorker,t=e=>{e.data===`cached`&&o(`오프라인 준비 완료. 이제 인터넷 없이 열립니다`)};return e.addEventListener(`message`,t),e.register(`/cm-pocket/sw.js`).catch(()=>o(`오프라인 준비에 실패했습니다`)),()=>e.removeEventListener(`message`,t)},[]),w.useEffect(()=>{if(!a)return;let e=setTimeout(()=>o(``),3500);return()=>clearTimeout(e)},[a]),T.jsxs(`div`,{id:t,className:`app`,children:[T.jsx(lp,{view:t}),T.jsxs(`div`,{className:`workspace`,children:[T.jsx(`header`,{children:T.jsx(`h1`,{id:`sub`,children:ip[t].title})}),T.jsxs(`main`,{children:[T.jsx(`section`,{"data-v":`board`,className:t===`board`?`on`:``,children:T.jsx(os,{select:e=>i(t=>({key:t.key+1,target:e})),notify:o})}),T.jsx(`section`,{"data-v":`cad`,className:t===`cad`?`on`:``,children:T.jsx(df,{})}),T.jsx(`section`,{"data-v":`handbook`,className:t===`handbook`?`on`:``,children:T.jsx(rp,{selection:r.target},r.key)})]})]}),T.jsx(`output`,{className:a?`toast on`:`toast`,children:a})]})}export{ii as a,dp as component,ti as i,M as n,O as o,A as r,E as s,up as t};
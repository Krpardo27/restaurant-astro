import{j as n}from"./jsx-runtime.u17CrQMm.js";import{G}from"./iconBase.CZAtBSaR.js";import{u as M}from"./order.DCMaUe2H.js";import{f as W,c as Oe}from"./index.Cm4gTwYO.js";import{Z as Ee,V as ae,$ as oe,a as se,s as ie,u as Ie,N as Ce}from"./label.BwTp1QWh.js";import{r as s,R as h}from"./index.UHp1VM9r.js";import{O as P,_ as le,X as ze,y as De,M as Pe,Y as B,g as de,H as ce,ad as q,D as Q,K,$ as ue,F as pe,V as fe,a5 as Se,P as D,l as H,a8 as ee,T as V,A as re,G as Te,a9 as Fe}from"./portal.BM2gsI8R.js";import{f as me,s as he,h as Le,L as Ae,z as Ge,Q as Me}from"./dialog.DyhWpf17.js";import{a as te,b as Ve,i as He}from"./client.DLXegQg0.js";import{n as Ue}from"./router.BbErJDeQ.js";import{y as U}from"./index.DEBW5JZq.js";function We(e,r,t){let[a,o]=s.useState(t),d=e!==void 0,i=s.useRef(d),u=s.useRef(!1),l=s.useRef(!1);return d&&!i.current&&!u.current?(u.current=!0,i.current=d,console.error("A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen.")):!d&&i.current&&!l.current&&(l.current=!0,i.current=d,console.error("A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen.")),[d?e:a,P(p=>(d||le.flushSync(()=>o(p)),r?.(p)))]}function Be(e){let[r]=s.useState(e);return r}function xe(e={},r=null,t=[]){for(let[a,o]of Object.entries(e))ge(t,be(r,a),o);return t}function be(e,r){return e?e+"["+r+"]":r}function ge(e,r,t){if(Array.isArray(t))for(let[a,o]of t.entries())ge(e,be(r,a.toString()),o);else t instanceof Date?e.push([r,t.toISOString()]):typeof t=="boolean"?e.push([r,t?"1":"0"]):typeof t=="string"?e.push([r,t]):typeof t=="number"?e.push([r,`${t}`]):t==null?e.push([r,""]):Qe(t)&&!s.isValidElement(t)&&xe(t,r,e)}function qe(e){var r,t;let a=(r=e?.form)!=null?r:e.closest("form");if(a){for(let o of a.elements)if(o!==e&&(o.tagName==="INPUT"&&o.type==="submit"||o.tagName==="BUTTON"&&o.type==="submit"||o.nodeName==="INPUT"&&o.type==="image")){o.click();return}(t=a.requestSubmit)==null||t.call(a)}}function Qe(e){if(Object.prototype.toString.call(e)!=="[object Object]")return!1;let r=Object.getPrototypeOf(e);return r===null||Object.getPrototypeOf(r)===null}let Ke=s.createContext(null);function Xe({children:e}){let r=s.useContext(Ke);if(!r)return h.createElement(h.Fragment,null,e);let{target:t}=r;return t?le.createPortal(h.createElement(h.Fragment,null,e),t):null}function Ye({data:e,form:r,disabled:t,onReset:a,overrides:o}){let[d,i]=s.useState(null),u=ze();return s.useEffect(()=>{if(a&&d)return u.addEventListener(d,"reset",a)},[d,r,a]),h.createElement(Xe,null,h.createElement(_e,{setForm:i,formId:r}),xe(e).map(([l,p])=>h.createElement(me,{features:he.Hidden,...De({key:l,as:"input",type:"hidden",hidden:!0,readOnly:!0,form:r,disabled:t,name:l,value:p,...o})})))}function _e({setForm:e,formId:r}){return s.useEffect(()=>{if(r){let t=document.getElementById(r);t&&e(t)}},[e,r]),r?null:h.createElement(me,{features:he.Hidden,as:"input",type:"hidden",hidden:!0,readOnly:!0,ref:t=>{if(!t)return;let a=t.closest("form");a&&e(a)}})}function Ze(e,r){return e!==null&&r!==null&&typeof e=="object"&&typeof r=="object"&&"id"in e&&"id"in r?e.id===r.id:e===r}function Je(e=Ze){return s.useCallback((r,t)=>{if(typeof e=="string"){let a=e;return r?.[a]===t?.[a]}return e(r,t)},[e])}var er=(e=>(e[e.RegisterOption=0]="RegisterOption",e[e.UnregisterOption=1]="UnregisterOption",e))(er||{});let rr={0(e,r){let t=[...e.options,{id:r.id,element:r.element,propsRef:r.propsRef}];return{...e,options:Te(t,a=>a.element.current)}},1(e,r){let t=e.options.slice(),a=e.options.findIndex(o=>o.id===r.id);return a===-1?e:(t.splice(a,1),{...e,options:t})}},X=s.createContext(null);X.displayName="RadioGroupDataContext";function Y(e){let r=s.useContext(X);if(r===null){let t=new Error(`<${e} /> is missing a parent <RadioGroup /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,Y),t}return r}let _=s.createContext(null);_.displayName="RadioGroupActionsContext";function Z(e){let r=s.useContext(_);if(r===null){let t=new Error(`<${e} /> is missing a parent <RadioGroup /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,Z),t}return r}function tr(e,r){return Se(r.type,rr,e,r)}let nr="div";function ar(e,r){let t=s.useId(),a=de(),{id:o=`headlessui-radiogroup-${t}`,value:d,form:i,name:u,onChange:l,by:p,disabled:x=a||!1,defaultValue:v,tabIndex:O=0,...N}=e,j=Je(p),[w,E]=s.useReducer(tr,{options:[]}),f=w.options,[S,T]=ae(),[I,F]=ce(),C=s.useRef(null),L=q(C,r),b=Be(v),[g,z]=We(d,l,b),R=s.useMemo(()=>f.find(c=>!c.propsRef.current.disabled),[f]),k=s.useMemo(()=>f.some(c=>j(c.propsRef.current.value,g)),[f,g]),y=P(c=>{var A;if(x||j(c,g))return!1;let m=(A=f.find($=>j($.propsRef.current.value,c)))==null?void 0:A.propsRef.current;return m!=null&&m.disabled?!1:(z?.(c),!0)}),ye=P(c=>{if(!C.current)return;let A=f.filter(m=>m.propsRef.current.disabled===!1).map(m=>m.element.current);switch(c.key){case D.Enter:qe(c.currentTarget);break;case D.ArrowLeft:case D.ArrowUp:if(c.preventDefault(),c.stopPropagation(),ee(A,V.Previous|V.WrapAround)===re.Success){let m=f.find($=>H($.element.current));m&&y(m.propsRef.current.value)}break;case D.ArrowRight:case D.ArrowDown:if(c.preventDefault(),c.stopPropagation(),ee(A,V.Next|V.WrapAround)===re.Success){let m=f.find($=>H($.element.current));m&&y(m.propsRef.current.value)}break;case D.Space:{c.preventDefault(),c.stopPropagation();let m=f.find($=>H($.element.current));m&&y(m.propsRef.current.value)}break}}),J=P(c=>(E({type:0,...c}),()=>E({type:1,id:c.id}))),je=s.useMemo(()=>({value:g,firstOption:R,containsCheckedOption:k,disabled:x,compare:j,tabIndex:O,...w}),[g,R,k,x,j,O,w]),Ne=s.useMemo(()=>({registerOption:J,change:y}),[J,y]),ke={ref:L,id:o,role:"radiogroup","aria-labelledby":S,"aria-describedby":I,onKeyDown:ye},we=Q({value:g}),Re=s.useCallback(()=>{if(b!==void 0)return y(b)},[y,b]),$e=K();return h.createElement(F,{name:"RadioGroup.Description"},h.createElement(T,{name:"RadioGroup.Label"},h.createElement(_.Provider,{value:Ne},h.createElement(X.Provider,{value:je},u!=null&&h.createElement(Ye,{disabled:x,data:{[u]:g||"on"},overrides:{type:"radio",checked:g!=null},form:i,onReset:Re}),$e({ourProps:ke,theirProps:N,slot:we,defaultTag:nr,name:"RadioGroup"})))))}let or="div";function sr(e,r){var t;let a=Y("RadioGroup.Option"),o=Z("RadioGroup.Option"),d=s.useId(),{id:i=`headlessui-radiogroup-option-${d}`,value:u,disabled:l=a.disabled||!1,autoFocus:p=!1,...x}=e,v=s.useRef(null),O=q(v,r),[N,j]=ae(),[w,E]=ce(),f=ue({value:u,disabled:l});pe(()=>o.registerOption({id:i,element:v,propsRef:f}),[i,o,v,f]);let S=P(k=>{var y;if(ie(k.currentTarget))return k.preventDefault();o.change(u)&&((y=v.current)==null||y.focus())}),T=((t=a.firstOption)==null?void 0:t.id)===i,{isFocusVisible:I,focusProps:F}=oe({autoFocus:p}),{isHovered:C,hoverProps:L}=se({isDisabled:l}),b=a.compare(a.value,u),g=fe({ref:O,id:i,role:"radio","aria-checked":b?"true":"false","aria-labelledby":N,"aria-describedby":w,"aria-disabled":l?!0:void 0,tabIndex:l?-1:b||!a.containsCheckedOption&&T?a.tabIndex:-1,onClick:l?void 0:S,autoFocus:p},F,L),z=Q({checked:b,disabled:l,active:I,hover:C,focus:I,autofocus:p}),R=K();return h.createElement(E,{name:"RadioGroup.Description"},h.createElement(j,{name:"RadioGroup.Label"},R({ourProps:g,theirProps:x,slot:z,defaultTag:or,name:"RadioGroup.Option"})))}let ir="span";function lr(e,r){var t;let a=Y("Radio"),o=Z("Radio"),d=s.useId(),i=Ie(),u=de(),{id:l=i||`headlessui-radio-${d}`,value:p,disabled:x=a.disabled||u||!1,autoFocus:v=!1,...O}=e,N=s.useRef(null),j=q(N,r),w=Ce(),E=Fe(),f=ue({value:p,disabled:x});pe(()=>o.registerOption({id:l,element:N,propsRef:f}),[l,o,N,f]);let S=P(R=>{var k;if(ie(R.currentTarget))return R.preventDefault();o.change(p)&&((k=N.current)==null||k.focus())}),{isFocusVisible:T,focusProps:I}=oe({autoFocus:v}),{isHovered:F,hoverProps:C}=se({isDisabled:x}),L=((t=a.firstOption)==null?void 0:t.id)===l,b=a.compare(a.value,p),g=fe({ref:j,id:l,role:"radio","aria-checked":b?"true":"false","aria-labelledby":w,"aria-describedby":E,"aria-disabled":x?!0:void 0,tabIndex:x?-1:b||!a.containsCheckedOption&&L?a.tabIndex:-1,autoFocus:v,onClick:x?void 0:S},I,C),z=Q({checked:b,disabled:x,hover:F,focus:T,autofocus:v});return K()({ourProps:g,theirProps:O,slot:z,defaultTag:ir,name:"Radio"})}let dr=B(ar),cr=B(sr),ve=B(lr),ur=Ee,pr=Pe,fr=Object.assign(dr,{Option:cr,Radio:ve,Label:ur,Description:pr});function mr(e){return G({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"m112 112 20 320c.95 18.49 14.4 32 32 32h184c17.67 0 30.87-13.51 32-32l20-320"},child:[]},{tag:"path",attr:{strokeLinecap:"round",strokeMiterlimit:"10",strokeWidth:"32",d:"M80 112h352"},child:[]},{tag:"path",attr:{fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M192 112V72h0a23.93 23.93 0 0 1 24-24h80a23.93 23.93 0 0 1 24 24h0v40m-64 64v224m-72-224 8 224m136-224-8 224"},child:[]}]})(e)}function hr(e){return G({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M400 256H112"},child:[]}]})(e)}function xr(e){return G({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z"},child:[]}]})(e)}function br(e){return G({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M368 80h64a16 16 0 0 1 16 16v34a46 46 0 0 1-46 46h-34M96 80h272v192a80 80 0 0 1-80 80H176a80 80 0 0 1-80-80V80h0zM64 416h336"},child:[]}]})(e)}function gr(e){return G({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{fill:"none",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"32",d:"M256 112v288m144-144H112"},child:[]}]})(e)}const ne=[{name:"Chico"},{name:"Mediano"},{name:"Grande"}];function vr({item:e}){const{updateItemSize:r}=M(),t=ne.find(o=>o.name===e.size),a=o=>{r(e,o.name)};return n.jsx(fr,{value:t,onChange:a,className:"flex flex-wrap gap-2",children:ne.map(o=>n.jsx(ve,{value:o,className:`\r
            group\r
            cursor-default\r
            rounded-full\r
            border\r
            border-zinc-200\r
            bg-white\r
            px-4\r
            py-2\r
            transition-all\r
            data-checked:border-amber-500\r
            data-checked:bg-amber-500\r
            data-checked:text-white\r
          `,children:n.jsxs("div",{className:"flex items-center gap-2",children:[n.jsx(br,{size:16,className:`\r
                text-zinc-500\r
                group-data-checked:text-white\r
              `}),n.jsx("span",{className:"font-medium text-sm",children:o.name})]})},o.name))})}const yr=1;function jr({item:e}){const r=e.quantity===yr,{deleteItem:t,increaseQuantity:a,decreaseQuantity:o}=M();return n.jsxs("article",{className:`\r
        bg-white\r
        rounded-2xl\r
        border border-zinc-100\r
        shadow-sm\r
        p-5\r
        transition-all\r
        hover:shadow-md\r
      `,children:[n.jsxs("div",{className:"flex items-start justify-between gap-4",children:[n.jsxs("div",{children:[n.jsx("h3",{className:"text-lg font-bold text-zinc-900",children:e.name}),n.jsx("p",{className:"mt-1 text-amber-500 text-xl font-black",children:W(e.price)})]}),n.jsx("button",{type:"button",onClick:()=>t(e),className:`\r
            p-2\r
            rounded-full\r
            text-red-500\r
            hover:bg-red-50\r
            transition-colors\r
            cursor-pointer\r
          `,children:n.jsx(mr,{size:22})})]}),n.jsxs("div",{className:"mt-5 flex flex-col gap-4",children:[e.size&&n.jsx(vr,{item:e}),n.jsxs("div",{className:"flex items-center justify-between",children:[n.jsxs("div",{className:`\r
        flex items-center\r
        rounded-2xl\r
        border\r
        border-zinc-200\r
        bg-zinc-50\r
        overflow-hidden\r
      `,children:[n.jsx("button",{type:"button",onClick:()=>o(e),disabled:r,className:`\r
          w-11\r
          h-11\r
          flex\r
          items-center\r
          justify-center\r
          hover:bg-zinc-100\r
          transition\r
          disabled:opacity-40\r
        `,children:n.jsx(hr,{size:18})}),n.jsx("span",{className:`\r
          min-w-12\r
          text-center\r
          font-bold\r
          text-lg\r
        `,children:e.quantity}),n.jsx("button",{type:"button",onClick:()=>a(e),className:`\r
          w-11\r
          h-11\r
          flex\r
          items-center\r
          justify-center\r
          hover:bg-zinc-100\r
          transition\r
        `,children:n.jsx(gr,{size:18})})]}),n.jsxs("div",{className:"text-right",children:[n.jsx("p",{className:"text-sm text-zinc-500",children:"Subtotal"}),n.jsx("p",{className:"text-xl font-black text-zinc-900",children:W(e.subtotal)})]})]})]})]})}function Nr(){const{order:e}=M(),r=async t=>{t.preventDefault();const o=new FormData(t.currentTarget).get("name")?.toString()??"",{data:d,error:i}=await te.orders.createOrder({name:o,order:e}),u=Ve(i)?i.issues:[];if(i&&u.length){u.forEach(p=>U.error(p.message));return}const l=He(i)?i.message:null;if(l){U.error(l);return}d&&!i&&(U.success(d.message),await te.auth.signOut(),setTimeout(()=>{Ue("/")},5e3))};return n.jsxs("form",{className:"mt-5",onSubmit:r,children:[n.jsxs("div",{className:"space-y-3",children:[n.jsx("label",{htmlFor:"name",className:"font-bold text-lg",children:"Tu Nombre:"}),n.jsx("input",{type:"text",id:"name",name:"name",placeholder:"Coloca tu Nombre",className:"border border-gray-300 p-2 w-full rounded-xl"})]}),n.jsx("button",{className:"bg-indigo-600 hover:bg-indigo-700 text-white w-full rounded-xl py-3 mt-5 text-lg font-bold uppercase cursor-pointer",type:"submit",children:"Realizar Pedido"})]})}function kr(){const{order:e}=M(),r=Oe(e);return n.jsx(n.Fragment,{children:e.length===0?n.jsx("p",{className:"text-gray-600 text-center mt-10",children:"No hay productos en el pedido. Agrega algunos para verlos aquí."}):n.jsx(n.Fragment,{children:n.jsxs("div",{className:"mt-6 space-y-4",children:[e.map(t=>{const a=t.size?`${t.size}-${t.id}`:t.id;return n.jsx(jr,{item:t},a)}),n.jsxs("div",{className:"border-t border-gray-200 p-6",children:[n.jsx("div",{className:"mb-4 flex items-center justify-between text-lg font-bold",children:n.jsxs("span",{children:["Total a pagar: ",W(r)]})}),n.jsx(Nr,{})]})]})})})}function Tr(){const{isOrderDrawerOpen:e,toggleOrderDrawer:r}=M();return n.jsx("div",{children:n.jsxs(Le,{open:e,onClose:r,className:"relative z-50",children:[n.jsx(Ae,{transition:!0,className:`\r
          fixed inset-0 bg-black/50\r
          transition-opacity duration-300\r
          data-closed:opacity-0\r
        `}),n.jsx("div",{className:"fixed inset-0 overflow-hidden",children:n.jsx("div",{className:"absolute inset-0 overflow-hidden",children:n.jsx("div",{className:`\r
              pointer-events-none\r
              fixed inset-y-0 right-0\r
              flex max-w-full\r
            `,children:n.jsx(Ge,{transition:!0,className:`\r
                pointer-events-auto\r
                w-screen max-w-md\r
                transform\r
                bg-white\r
                shadow-xl\r
                transition\r
                duration-300\r
                ease-in-out\r
                data-closed:translate-x-full\r
              `,children:n.jsxs("div",{className:"flex h-full flex-col overflow-y-auto",children:[n.jsx("div",{className:"border-b border-gray-200 px-6 py-5",children:n.jsxs("div",{className:"flex items-start justify-between gap-4",children:[n.jsx(Me,{className:"text-2xl font-bold text-gray-900",children:"Resumen de Pedido"}),n.jsxs("button",{type:"button",onClick:r,className:`\r
                        rounded-lg\r
                        p-2\r
                        text-gray-500\r
                        transition-colors\r
                        hover:bg-gray-100\r
                        hover:text-gray-700\r
                      `,children:[n.jsx("span",{className:"sr-only",children:"Cerrar panel"}),n.jsx(xr,{size:28})]})]})}),n.jsxs("div",{className:"flex-1 py-4 mt-6 px-4",children:[n.jsx("p",{className:"text-gray-600",children:"Aquí puedes renderizar los productos del pedido."}),n.jsx(kr,{})]})]})})})})})]})})}export{Tr as default};

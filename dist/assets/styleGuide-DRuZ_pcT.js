import{$n as e,A as t,At as n,B as r,Bt as i,C as a,D as o,Dt as s,E as c,Et as l,F as u,Fn as d,Fr as f,Ft as p,G as m,Gt as h,H as ee,Ht as g,Ir as te,J as ne,Jn as _,Jt as re,K as ie,Kn as ae,Kt as oe,L as se,M as v,Mt as ce,N as y,Nt as le,O as b,Ot as ue,P as x,Pr as de,Pt as fe,Q as pe,Qn as me,R as he,S as ge,St as S,T as _e,Tt as C,U as w,Ut as ve,V as ye,Vt as be,W as xe,Wt as Se,X as Ce,Xn as we,Y as Te,Yn as Ee,Yt as De,Z as Oe,Zn as ke,Zt as T,_t as E,a as Ae,an as je,ar as Me,b as Ne,bt as Pe,c as Fe,dr as Ie,dt as Le,er as Re,et as ze,f as Be,fr as Ve,ft as He,g as Ue,gn as We,gt as Ge,h as Ke,hr as qe,ht as Je,i as D,ir as O,it as Ye,j as Xe,jt as Ze,k as Qe,l as $e,lr as et,lt as tt,m as nt,mn as rt,mr as it,mt as at,n as ot,nr as st,nt as ct,o as k,p as lt,pt as ut,q as dt,qn as ft,qt as pt,r as A,rr as mt,rt as ht,s as gt,sr as _t,t as vt,tr as yt,tt as bt,u as xt,ur as St,ut as Ct,v as wt,vn as Tt,vr as Et,vt as Dt,w as Ot,wr as kt,wt as j,x as At,y as jt,yt as Mt,z as Nt,zt as Pt}from"./table-CmvCoeK5.js";var Ft={name:`inbox`,size:24,node:[[`polyline`,{points:`22 12 16 12 14 15 10 15 8 12 2 12`,key:`o97t9d`}],[`path`,{d:`M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11`,key:`1gpv7n`}]]};Ft.node;var It=Et(Ft),M=te(f(),1),N=Me(),Lt=Object.defineProperty,P=(e,t)=>Lt(e,`name`,{value:t,configurable:!0}),Rt=`Checkbox`,[zt,Bt]=yt(Rt),[Vt,Ht]=zt(Rt);function Ut(t){let{__scopeCheckbox:n,checked:r,children:i,defaultChecked:a,disabled:o,form:s,name:c,onCheckedChange:l,required:u,value:d=`on`,internal_do_not_use_render:f}=t,[p,m]=e({prop:r,defaultProp:a??!1,onChange:l,caller:Rt}),[h,ee]=M.useState(null),[g,te]=M.useState(null),[ne,_]=M.useState(null),re=ke(),ie=h?!!s||!!h.closest(`form`):!re,ae={checked:p,disabled:o,setChecked:m,control:h,setControl:ee,name:c,form:s,value:d,userClick:ne,onUserClick:_,required:u,defaultChecked:!F(a)&&a,isFormControl:ie,bubbleInput:g,setBubbleInput:te};return(0,N.jsx)(Vt,{scope:n,...ae,children:Zt(f)?f(ae):i})}P(Ut,`CheckboxProvider`);var Wt=`CheckboxTrigger`,Gt=M.forwardRef(P(function({__scopeCheckbox:e,onKeyDown:t,onClick:n,...r},i){let{control:a,value:o,disabled:s,checked:c,required:l,setControl:u,setChecked:d,onUserClick:f,isFormControl:p,bubbleInput:m}=Ht(Wt,e),h=mt(i,u),ee=M.useRef(c);return M.useEffect(()=>{let e=a?.form;if(e){let t=P(()=>d(ee.current),`reset`);return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)}},[a,d]),(0,N.jsx)(st.button,{type:`button`,role:`checkbox`,"aria-checked":F(c)?`mixed`:c,"aria-required":l,"data-state":Qt(c),"data-disabled":s?``:void 0,disabled:s,value:o,...r,ref:h,onKeyDown:Re(t,e=>{e.key===`Enter`&&e.preventDefault()}),onClick:Re(n,e=>{let t=e.isPropagationStopped();f({requestedChecked:F(c)?!0:!c,hasConsumerStoppedPropagation:t}),d(e=>F(e)?!0:!e),m&&p&&(t||e.stopPropagation())})})},`CheckboxTrigger`)),Kt=M.forwardRef(P(function(e,t){let{__scopeCheckbox:n,name:r,checked:i,defaultChecked:a,required:o,disabled:s,value:c,onCheckedChange:l,form:u,...d}=e;return(0,N.jsx)(Ut,{__scopeCheckbox:n,checked:i,defaultChecked:a,disabled:s,required:o,onCheckedChange:l,name:r,form:u,value:c,internal_do_not_use_render:({isFormControl:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Gt,{...d,ref:t,__scopeCheckbox:n}),e&&(0,N.jsx)(Xt,{__scopeCheckbox:n})]})})},`Checkbox`)),qt=`CheckboxIndicator`,Jt=M.forwardRef(P(function(e,t){let{__scopeCheckbox:n,forceMount:r,...i}=e,a=Ht(qt,n);return(0,N.jsx)(me,{present:r||F(a.checked)||a.checked===!0,children:(0,N.jsx)(st.span,{"data-state":Qt(a.checked),"data-disabled":a.disabled?``:void 0,...i,ref:t,style:{pointerEvents:`none`,...e.style}})})},`CheckboxIndicator`)),Yt=`CheckboxBubbleInput`,Xt=M.forwardRef(P(function({__scopeCheckbox:e,onClick:t,...n},r){let{control:i,userClick:a,checked:o,defaultChecked:s,required:c,disabled:l,name:u,value:d,form:f,bubbleInput:p,setBubbleInput:m}=Ht(Yt,e),h=mt(r,m),ee=we(i),g=M.useRef(!1),te=M.useRef(o),ne=M.useRef(a),_=M.useRef(null);M.useEffect(()=>{let e=p;if(!e)return;let t=window.HTMLInputElement.prototype,n=Object.getOwnPropertyDescriptor(t,`checked`).set;if(!n)return;let r=te.current!==o;te.current=o;let i=a!==null&&a!==ne.current;if(ne.current=a,i)_.current=r?null:a,r&&(e.indeterminate=F(o),n.call(e,!F(o)&&o)),e.dispatchEvent(new Event(`click`,{bubbles:!a.hasConsumerStoppedPropagation}));else if(r){let t=_.current;_.current=null;let r=t?.requestedChecked===o;g.current=!0,e.indeterminate=F(o),n.call(e,!F(o)&&o),e.dispatchEvent(new Event(`click`,{bubbles:!(r&&t.hasConsumerStoppedPropagation)})),g.current=!1}},[p,o,a]);let re=M.useRef(!F(o)&&o);return(0,N.jsx)(st.input,{type:`checkbox`,"aria-hidden":!0,defaultChecked:s??re.current,required:c,disabled:l,name:u,value:d,form:f,...n,tabIndex:-1,ref:h,onClick:Re(t,e=>{g.current&&e.stopPropagation()}),style:{...n.style,...ee,position:`absolute`,pointerEvents:`none`,opacity:0,margin:0,transform:`translateX(-100%)`}})},`CheckboxBubbleInput`));function Zt(e){return typeof e==`function`}P(Zt,`isFunction`);function F(e){return e===`indeterminate`}P(F,`isIndeterminate`);function Qt(e){return F(e)?`indeterminate`:e?`checked`:`unchecked`}P(Qt,`getState`);var $t=de(),I=e=>`:is([data-force~="${e}"], [data-force~="${e}"] *)`;function en(e){return e.replace(/:focus-visible(?![-\w])/g,I(`focus`)).replace(/:focus-within(?![-\w])/g,I(`focus`)).replace(/:focus(?![-\w])/g,I(`focus`)).replace(/(?<!\(hover\s?):hover(?![-\w])/g,I(`hover`)).replace(/:active(?![-\w])/g,I(`pressed`))}async function tn(){let e=[...document.querySelectorAll(`style:not(#forced-states)`)].map(e=>e.textContent??``),t=await Promise.all([...document.querySelectorAll(`link[rel="stylesheet"]`)].map(e=>fetch(e.href).then(e=>e.ok?e.text():``)));return[...e,...t].join(`
`)}var nn=`style-guide:styles-changed`;async function rn(){let e=en(await tn()),t=document.getElementById(`forced-states`);t||(t=document.createElement(`style`),t.id=`forced-states`,document.head.appendChild(t)),t.textContent=e,window.dispatchEvent(new Event(nn))}var an=null;function on(){if(!an){let e=document.createElement(`canvas`);e.width=e.height=1,an=e.getContext(`2d`,{willReadFrequently:!0})}return an}function sn(e,t=document.body){let n=document.createElement(`span`);n.style.color=`var(--${e})`,t.appendChild(n);let r=getComputedStyle(n).color;return n.remove(),r}function cn(e){let t=on();t.clearRect(0,0,1,1),t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return[n,r,i,a/255]}function ln([e,t,n,r]){return`#${[e,t,n].map(e=>e.toString(16).padStart(2,`0`)).join(``)}${r<1?Math.round(r*255).toString(16).padStart(2,`0`):``}`.toUpperCase()}function un([e,t,n,r],[i,a,o]){return[e*r+i*(1-r),t*r+a*(1-r),n*r+o*(1-r),1]}function dn([e,t,n]){let r=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return .2126*r(e)+.7152*r(t)+.0722*r(n)}function fn(e,t){let n=dn(un(e,t)),r=dn(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function pn(){let[e,t]=(0,M.useState)(0);return(0,M.useEffect)(()=>{let e=()=>t(e=>e+1);return window.addEventListener(nn,e),()=>window.removeEventListener(nn,e)},[]),e}function L(e,t=[]){let n=pn(),[r,i]=(0,M.useState)();return(0,M.useLayoutEffect)(()=>i(e()),[n,...t]),r}function R({title:e,description:t,children:n,id:r}){return(0,N.jsxs)(`section`,{id:r,className:`flex min-w-0 scroll-mt-28 flex-col gap-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,N.jsx)(`h2`,{className:`font-heading text-lg font-semibold`,children:e}),t&&(0,N.jsx)(`p`,{className:`max-w-3xl text-sm text-muted-foreground`,children:t})]}),n]})}function z({children:e}){return(0,N.jsx)(`h2`,{className:`text-base font-semibold text-foreground`,children:e})}function B({children:e,className:t}){return(0,N.jsx)(`code`,{className:O(`rounded-sm bg-muted px-1 py-0.5 font-mono text-xs break-words`,t),children:e})}function mn({src:e,width:t=375,height:n}){let r=(0,M.useRef)(null),[i,a]=(0,M.useState)(n??200);return(0,M.useEffect)(()=>{if(n)return;let e=r.current;if(!e)return;let t,i=()=>{let n=e.contentDocument;n?.body&&(t?.disconnect(),t=new ResizeObserver(()=>a(n.documentElement.scrollHeight)),t.observe(n.body))};return e.addEventListener(`load`,i),i(),()=>{e.removeEventListener(`load`,i),t?.disconnect()}},[n,e]),(0,N.jsx)(`div`,{className:`w-fit rounded-4xl border-8 border-foreground bg-background p-1 shadow-lg`,children:(0,N.jsx)(`iframe`,{ref:r,src:e,width:t,height:n??i,title:`Phone preview`,className:`block rounded-3xl`})})}function hn({src:e,height:t=360}){return(0,N.jsx)(`iframe`,{src:e,height:t,title:`Open preview`,className:`block w-full rounded-xl border border-dashed bg-background`})}var gn={live:`Live (try it)`,default:`Default`,hover:`Hover`,focus:`Focus`,pressed:`Pressed`,disabled:`Disabled`,error:`Error`,selected:`Selected`,filled:`Filled`};function _n({state:e,children:t}){return(0,N.jsx)(`div`,{"data-force":e===`hover`||e===`focus`||e===`pressed`?e:void 0,className:O(`flex w-fit`,e!==`live`&&e!==`disabled`&&`pointer-events-none`),inert:e!==`live`||void 0,children:t})}var vn=e=>({disabled:e===`disabled`,invalid:e===`error`,selected:e===`selected`,filled:e===`filled`||e===`error`}),yn=`text-xs font-medium whitespace-nowrap text-muted-foreground`;function V({rows:e,states:t,render:n}){return e.length===1?(0,N.jsx)(`div`,{className:`flex flex-wrap gap-x-6 gap-y-5`,children:t.map(t=>(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsx)(`span`,{className:yn,children:gn[t]}),(0,N.jsx)(_n,{state:t,children:n(e[0],vn(t))})]},t))}):(0,N.jsx)(bn,{rows:e,columns:t,columnLabel:e=>gn[e],render:(e,t)=>(0,N.jsx)(_n,{state:t,children:n(e,vn(t))})})}function bn({rows:e,columns:t,render:n,columnLabel:r=e=>e,rowHeading:i=`Variant`}){let a=e.length>1;return(0,N.jsx)(`div`,{className:`overflow-x-auto`,children:(0,N.jsxs)(`table`,{className:`border-separate border-spacing-x-0 border-spacing-y-0 text-left`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsxs)(`tr`,{children:[a&&(0,N.jsx)(`th`,{className:O(yn,`pr-6 pb-3`),children:i}),t.map(e=>(0,N.jsx)(`th`,{className:O(yn,`pr-6 pb-3 align-bottom`),children:r(e)},e))]})}),(0,N.jsx)(`tbody`,{children:e.map(e=>(0,N.jsxs)(`tr`,{children:[a&&(0,N.jsx)(`th`,{className:`py-3 pr-6 align-middle text-xs font-normal whitespace-nowrap`,children:(0,N.jsx)(B,{children:e})}),t.map(t=>(0,N.jsx)(`td`,{className:`py-3 pr-6 align-middle`,children:n(e,t)},t))]},e))})]})})}function H({label:e,children:t}){return(0,N.jsxs)(`div`,{className:`flex flex-col items-start gap-2`,children:[t,e&&(0,N.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:e})]})}function xn({target:e}){let t=L(()=>{let t=new Map;return e.current?.querySelectorAll(`[data-slot]`).forEach(e=>{let n=e.dataset.slot,r=[e.dataset.variant,e.dataset.size].filter(Boolean).join(` · `),i=r?`${n} (${r})`:n;t.has(i)||t.set(i,typeof e.className==`string`?e.className:``)}),[...t]});return t?.length?(0,N.jsxs)(`details`,{className:`rounded-lg border`,children:[(0,N.jsxs)(`summary`,{className:`cursor-pointer px-3 py-2 text-sm font-medium`,children:[`Class names used (`,t.length,`)`]}),(0,N.jsx)(`dl`,{className:`flex flex-col gap-3 border-t px-3 py-3`,children:t.map(([e,t])=>(0,N.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,N.jsx)(`dt`,{children:(0,N.jsx)(E,{variant:`outline`,className:`font-mono`,children:e})}),(0,N.jsx)(`dd`,{className:`font-mono text-xs break-words text-muted-foreground`,children:t})]},e))})]}):null}var Sn=`import { RouterProvider } from 'react-router'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { router } from '@/app/router'

export default function App() {
  return (
    <TooltipProvider>
      <RouterProvider router={router} />
      <Toaster position="top-center" />
    </TooltipProvider>
  )
}
`,Cn=`import { Compass, House, Library, LibraryBig, Network, UserRound, type LucideIcon } from 'lucide-react'
import type { AccountType } from '@/domain/types'

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  'community-partner': 'Community Partner',
  provider: 'Provider',
}

export interface NavItem {
  label: string
  /** Path inside the account type, without the leading \`/{accountType}/\`. */
  path: string
  icon: LucideIcon
  /** Which side of the search field the item sits on in the desktop bar. */
  group: 'start' | 'end'
  /** Opens the Profile menu (profile link and demo controls) instead of linking straight to the screen. */
  menu?: boolean
  /** Also shown in the phone top bar. Every item is in the menu Sheet on phone and tablet. */
  phone?: boolean
  /** Other paths that show the same screen (for example, another list selected), so the item stays active there. */
  sameScreen?: string[]
}

/**
 * Top navigation, from the low-fi wireframe:
 * Home, Explore | Search | My Resources, My Network, Profile.
 * Community Partners also have Resources after Explore (user decision, December 2026).
 * Both account types use the same labels. Where Provider has no matching
 * screen (Explore), the item goes to a "Not yet specified" placeholder.
 * Profile is a dropdown that also holds the demo controls.
 */
export const NAVIGATION: Record<AccountType, NavItem[]> = {
  'community-partner': [
    { label: 'Home', path: 'home', icon: House, group: 'start' },
    { label: 'Explore', path: 'explore', icon: Compass, group: 'start', phone: true },
    { label: 'Resources', path: 'resources', icon: LibraryBig, group: 'start' },
    {
      label: 'My Resources',
      path: 'my-resources',
      icon: Library,
      group: 'end',
      phone: true,
      sameScreen: ['my-resources/lists', 'my-resources/lists/:listId'],
    },
    { label: 'My Network', path: 'my-network', icon: Network, group: 'end' },
    { label: 'Profile', path: 'profile', icon: UserRound, group: 'end', menu: true },
  ],
  provider: [
    { label: 'Home', path: 'home', icon: House, group: 'start' },
    { label: 'Explore', path: 'explore', icon: Compass, group: 'start', phone: true },
    { label: 'My Resources', path: 'my-resources', icon: Library, group: 'end', phone: true },
    { label: 'My Network', path: 'my-network', icon: Network, group: 'end' },
    { label: 'Profile', path: 'profile', icon: UserRound, group: 'end', menu: true },
  ],
}

export const homePath = (accountType: AccountType) => \`/\${accountType}/home\`
export const navPath = (accountType: AccountType, item: NavItem) => \`/\${accountType}/\${item.path}\`
`,wn=`// URLs to records, for the signed-in account type. The two account types are
// siloed, so some records have no page for one of them (undefined).
import type { AccountType, OrganizationId, Resource, ResourceId, Status } from '@/domain/types'
import type { Session } from '@/store/demo-store'

/** An organization's profile page. */
export function organizationPath(accountType: AccountType, organizationId: OrganizationId): string {
  const kind = organizationId.startsWith('cp-') ? 'community-partners' : 'providers'
  return \`/\${accountType}/my-network/all/\${kind}/\${organizationId}\`
}

/**
 * A resource's page. Community Partners can open any resource; Providers only
 * their own published ones.
 */
export function resourcePagePath(session: Session, resource: Pick<Resource, 'id' | 'provider_id'>): string | undefined {
  if (session.accountType === 'community-partner') return \`/community-partner/explore/\${resource.id}\`
  return resource.provider_id === session.providerId ? \`/provider/my-resources/published/\${resource.id}\` : undefined
}

/** Community Partner My Resources screens. */
export const myResourcesPaths = {
  home: '/community-partner/my-resources',
  list: (listId: string) => \`/community-partner/my-resources/lists/\${listId}\`,
  status: (status: Status) => \`/community-partner/my-resources/status/\${status}\`,
  pending: '/community-partner/my-resources/pending-feedback',
  /** The feedback flow for a resource pending feedback (placeholder until the flow is built). */
  pendingReview: (resourceId: ResourceId) => \`/community-partner/my-resources/pending-feedback/\${resourceId}\`,
  /** Give feedback on any resource (placeholder until the flow is built). */
  review: (resourceId: ResourceId) => \`/community-partner/explore/\${resourceId}/give-feedback\`,
}

/** My Network, a top-level page with All organizations and My Links tabs (src/domain/network.ts). */
export const networkPath = (accountType: AccountType) => \`/\${accountType}/my-network\`

/**
 * Community Partner Explore and Resources screens. Their filters are in the URL search (src/domain/explore.ts).
 * Explore is quick discovery (tiles and picks); Resources is every resource with the full filters (user decision, December 2026).
 */
export const explorePaths = {
  home: '/community-partner/explore',
  resources: '/community-partner/resources',
  find: '/community-partner/explore/find',
  resource: (resourceId: ResourceId) => \`/community-partner/explore/\${resourceId}\`,
}

/**
 * Full-screen flows, shown without the top navigation (user decision): Help me find a
 * resource and Give feedback.
 */
export function isFocusedFlow(pathname: string): boolean {
  return (
    pathname === explorePaths.find ||
    /^\\/community-partner\\/explore\\/[^/]+\\/give-feedback$/.test(pathname) ||
    /^\\/community-partner\\/my-resources\\/pending-feedback\\/[^/]+$/.test(pathname)
  )
}
`,Tn=`import { useEffect, type ComponentType } from 'react'
import { createHashRouter, Navigate, Outlet, useLocation, type RouteObject } from 'react-router'
import { AppShell } from '@/components/layout/app-shell'
import type { AccountType } from '@/domain/types'
import { ExplorePage } from '@/pages/explore-page'
import { ResourcesPage } from '@/pages/resources-page'
import { FeedbackPage } from '@/pages/feedback-page'
import { FindPage } from '@/pages/find-page'
import { HomePage } from '@/pages/home-page'
import { OrganizationPage, OwnProfilePage } from '@/pages/organization-page'
import { MyResourcesPage, MyResourcesRedirect, PendingFeedbackPage, StatusPage } from '@/pages/my-resources-page'
import { NetworkPage, NetworkRedirect } from '@/pages/network-page'
import { OrgResourcesPage } from '@/pages/org-resources-page'
import { OwnProviderProfilePage, ProviderOrganizationPage } from '@/pages/provider-profile-page'
import { ResourcePage } from '@/pages/resource-page'
import { ScreenPage, type ScreenPageProps } from '@/pages/screen-page'
import { useDemoStore } from '@/store/demo-store'
import { homePath } from './navigation'
import { SITEMAP, type Screen } from './sitemap'
import type { ScreenHandle } from './visit-history'

/** My Network moved from /{accountType}/organizations to /{accountType}/my-network. */
function OldNetworkRedirect() {
  const { pathname, search } = useLocation()
  return <Navigate to={pathname.replace('/organizations', '/my-network') + search} replace />
}

/** Redirects to the current account's home. */
function HomeRedirect() {
  const accountType = useDemoStore((s) => s.session.accountType)
  return <Navigate to={homePath(accountType)} replace />
}

/**
 * The URL decides the account type, so shared or refreshed links open as the
 * right account.
 */
function AccountRoute({ accountType }: { accountType: AccountType }) {
  const current = useDemoStore((s) => s.session.accountType)
  const switchAccount = useDemoStore((s) => s.switchAccount)

  useEffect(() => {
    if (accountType !== current) switchAccount(accountType)
  }, [accountType, current, switchAccount])

  if (accountType !== current) return null
  return <Outlet />
}

const forBothAccounts = (path: string, page: ComponentType<ScreenPageProps>) =>
  Object.fromEntries((Object.keys(SITEMAP) as AccountType[]).map((type) => [\`\${type}/\${path}\`, page]))

/**
 * Screens that have been built, keyed by account type and sitemap path.
 * Every other screen renders as a placeholder (ScreenPage).
 */
const BUILT_SCREENS: Partial<Record<string, ComponentType<ScreenPageProps>>> = {
  'community-partner/home': HomePage,
  'community-partner/explore': ExplorePage,
  'community-partner/explore/find': FindPage,
  'community-partner/resources': ResourcesPage,
  'community-partner/explore/:resourceId': ResourcePage,
  'community-partner/explore/:resourceId/give-feedback': FeedbackPage,
  'community-partner/my-resources': MyResourcesPage,
  'community-partner/my-resources/lists': MyResourcesPage,
  'community-partner/my-resources/lists/:listId': MyResourcesPage,
  'community-partner/my-resources/status': MyResourcesRedirect,
  'community-partner/my-resources/status/:status': StatusPage,
  'community-partner/my-resources/pending-feedback': PendingFeedbackPage,
  'community-partner/my-resources/pending-feedback/:resourceId': FeedbackPage,
  'community-partner/profile': OwnProfilePage,
  'provider/profile': OwnProviderProfilePage,
  ...forBothAccounts('my-network', NetworkPage),
  ...forBothAccounts('my-network/all', NetworkRedirect),
  ...forBothAccounts('my-network/all/providers', NetworkRedirect),
  ...forBothAccounts('my-network/all/community-partners', NetworkRedirect),
  ...forBothAccounts('my-network/links', NetworkRedirect),
  ...forBothAccounts('my-network/all/providers/:organizationId', ProviderOrganizationPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId', OrganizationPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId/status/:status', OrgResourcesPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId/lists/:listId', OrgResourcesPage),
}

/** One route per sitemap screen, nested as in the sitemap. */
function screenRoutes(accountType: AccountType, screens: Screen[], trail: Screen[] = []): RouteObject[] {
  return screens.map((screen) => {
    const path = [...trail, screen]
    const Page = BUILT_SCREENS[[accountType, ...path.map((s) => s.path)].join('/')] ?? ScreenPage
    return {
      path: screen.path,
      children: [
        { index: true, element: <Page accountType={accountType} trail={path} />, handle: { accountType, trail: path } satisfies ScreenHandle },
        ...screenRoutes(accountType, screen.children ?? [], path),
      ],
    }
  })
}

const accountRoutes = (Object.keys(SITEMAP) as AccountType[]).map(
  (accountType): RouteObject => ({
    path: accountType,
    element: <AccountRoute accountType={accountType} />,
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      ...screenRoutes(accountType, SITEMAP[accountType]),
      // My Network was at /organizations: old links still open it.
      { path: 'organizations/*', element: <OldNetworkRedirect /> },
      { path: '*', element: <Navigate to={homePath(accountType)} replace /> },
    ],
  }),
)

export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomeRedirect /> },
      ...accountRoutes,
      { path: '*', element: <HomeRedirect /> },
    ],
  },
]

// Hash routing: GitHub Pages serves only index.html, so refreshes must not hit the server.
export const router = createHashRouter(routes)
`,En=`import type { Crumb } from '@/components/layout/back-link'
import type { AccountType, DemoData } from '@/domain/types'
import type { Session } from '@/store/demo-store'
import { paramLabel } from './screen-params'
import type { Screen } from './sitemap'

/**
 * The trail to a sitemap screen (the back link uses its parent), with parameters resolved to record names.
 * Returns \`notFound\` with the last good crumb if a parameter names a record that doesn't exist.
 */
export function screenCrumbs(
  accountType: AccountType,
  trail: Screen[],
  params: Record<string, string | undefined>,
  data: DemoData,
  session: Session,
): { crumbs: Crumb[]; url: string } | { notFound: Crumb } {
  const crumbs: Crumb[] = []
  let url = \`/\${accountType}\`
  for (const screen of trail) {
    let label = screen.title
    if (screen.param) {
      const value = params[screen.path.slice(1)] ?? ''
      const found = paramLabel(screen.param, value, data, session, params)
      if (!found) return { notFound: crumbs.at(-1) ?? { label: 'Home', to: \`/\${accountType}/home\` } }
      label = found
      url += \`/\${encodeURIComponent(value)}\`
    } else {
      url += \`/\${screen.path}\`
    }
    crumbs.push({ label, to: url })
  }
  return { crumbs, url }
}
`,Dn=`// Sample values and labels for URL parameters, so placeholder screens can
// link to real seed data and show what they are about.
import { pendingFeedback } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type DemoData, type Status } from '@/domain/types'
import type { Session } from '@/store/demo-store'
import type { ParamKind } from './sitemap'

export interface ParamOption {
  value: string
  label: string
}

/** How many sample links a placeholder shows for long collections. */
const MAX_SAMPLES = 3

type Params = Record<string, string | undefined>

/** Example values for a parameter, scoped to the signed-in organization. */
export function paramSamples(kind: ParamKind, data: DemoData, session: Session, params: Params): ParamOption[] {
  const resourceName = (id: string) => data.resources.find((r) => r.id === id)?.name ?? id
  switch (kind) {
    case 'listId':
      return data.lists
        .filter((l) => l.community_partner_id === session.communityPartnerId)
        .map((l) => ({ value: l.id, label: l.name }))
    case 'status':
      return STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }))
    case 'pendingResourceId':
      return pendingFeedback(data, session.communityPartnerId).map((i) => ({
        value: i.resource_id,
        label: resourceName(i.resource_id),
      }))
    case 'resourceId':
      return data.resources.slice(0, MAX_SAMPLES).map((r) => ({ value: r.id, label: r.name }))
    case 'publishedResourceId':
      return data.resources
        .filter((r) => r.provider_id === session.providerId)
        .slice(0, MAX_SAMPLES)
        .map((r) => ({ value: r.id, label: r.name }))
    case 'feedbackId':
      return data.feedback
        .filter((f) => f.resource_id === params.resourceId)
        .slice(0, MAX_SAMPLES)
        .map((f) => ({ value: f.id, label: feedbackLabel(data, f.id) }))
    case 'communityPartnerId':
      return data.communityPartners.slice(0, MAX_SAMPLES).map((o) => ({ value: o.id, label: o.name }))
    case 'organizationListId':
      return data.lists
        .filter((l) => l.community_partner_id === params.organizationId)
        .map((l) => ({ value: l.id, label: l.name }))
    case 'providerId':
      return data.providers.slice(0, MAX_SAMPLES).map((o) => ({ value: o.id, label: o.name }))
    case 'providerListId':
      return [] // Provider lists are not specified yet, so there is no seed data.
  }
}

function feedbackLabel(data: DemoData, feedbackId: string) {
  const f = data.feedback.find((x) => x.id === feedbackId)
  const org = data.communityPartners.find((o) => o.id === f?.community_partner_id)
  return \`Feedback from \${org?.name ?? 'a Community Partner'}\`
}

/** Label for a parameter value, or undefined if it does not exist for this organization. */
export function paramLabel(
  kind: ParamKind,
  value: string,
  data: DemoData,
  session: Session,
  params: Params,
): string | undefined {
  switch (kind) {
    case 'status':
      return STATUS_LABELS[value as Status]
    case 'feedbackId': {
      const f = data.feedback.find((x) => x.id === value && x.resource_id === params.resourceId)
      return f && feedbackLabel(data, f.id)
    }
    case 'resourceId':
    case 'pendingResourceId':
      return data.resources.find((r) => r.id === value)?.name
    case 'listId':
    case 'publishedResourceId':
    case 'communityPartnerId':
    case 'organizationListId':
    case 'providerId':
    case 'providerListId':
      return paramSamples(kind, data, session, params).find((o) => o.value === value)?.label ??
        lookupAll(kind, value, data, session)
  }
}

// paramSamples is capped; look up the full collection for valid values beyond the samples.
function lookupAll(kind: ParamKind, value: string, data: DemoData, session: Session) {
  switch (kind) {
    case 'publishedResourceId':
      return data.resources.find((r) => r.id === value && r.provider_id === session.providerId)?.name
    case 'communityPartnerId':
      return data.communityPartners.find((o) => o.id === value)?.name
    case 'providerId':
      return data.providers.find((o) => o.id === value)?.name
    default:
      return undefined
  }
}
`,On=`import type { AccountType } from '@/domain/types'

/**
 * Every screen in the two sitemaps in claude/app-fundamentals.md.
 * Routes, navigation and placeholder screens are all built from this tree.
 * The two account types are siloed: each has its own tree.
 */

/** Kinds of URL parameter; see src/app/screen-params.ts for samples and labels. */
export type ParamKind =
  | 'listId'
  | 'status'
  | 'pendingResourceId'
  | 'resourceId'
  | 'publishedResourceId'
  | 'feedbackId'
  | 'communityPartnerId'
  | 'organizationListId'
  | 'providerId'
  | 'providerListId'

export interface Screen {
  /** URL segment. A parameter segment is \`:name\` and needs \`param\`. */
  path: string
  title: string
  /** What the screen is for, from the spec. Shown on the placeholder. */
  description: string
  param?: ParamKind
  children?: Screen[]
  /** Behavior not yet specified in the spec. */
  unspecified?: boolean
}

/** A top-level screen of an account type's sitemap. */
export type Section = Screen

const viewResourceCP: Screen = {
  path: ':resourceId',
  param: 'resourceId',
  title: 'View a resource',
  description: 'Everything about one resource, with options to save it and give feedback.',
  children: [
    { path: 'feedback', title: 'All feedback', description: 'Feedback from Community Partners who used this resource.' },
    { path: 'give-feedback', title: 'Give feedback', description: 'The feedback flow for this resource.' },
    { path: 'changelog', title: 'Changelog', description: 'Updates the Provider has published for this resource.' },
  ],
}

const organizations = (): Section => ({
  path: 'my-network',
  title: 'My Network',
  description: 'Find Community Partners and Providers, and see the organizations you link with.',
  children: [
    {
      path: 'all',
      title: 'All organizations',
      description: 'Every organization on The Link.',
      children: [
        {
          path: 'community-partners',
          title: 'Community Partners',
          description: 'Organizations that find, use and give feedback on resources.',
          children: [
            {
              path: ':organizationId',
              param: 'communityPartnerId',
              title: 'View an organization',
              description: "A Community Partner's profile.",
              // Not in the spec's sitemap: the profile's "Organization's resources" rows open these (user decision).
              children: [
                {
                  path: 'status',
                  title: 'Resources by status',
                  description: "This organization's saved resources, by status.",
                  children: [
                    { path: ':status', param: 'status', title: 'Status', description: "This organization's saved resources with this status." },
                  ],
                },
                {
                  path: 'lists',
                  title: 'Lists',
                  description: "This organization's lists.",
                  children: [
                    { path: ':listId', param: 'organizationListId', title: 'List', description: 'Resources on this list.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          path: 'providers',
          title: 'Providers',
          description: 'Organizations that publish resources.',
          children: [{ path: ':organizationId', param: 'providerId', title: 'View an organization', description: "A Provider's profile." }],
        },
      ],
    },
    {
      path: 'links',
      title: 'My Links',
      description: 'Organizations you have connected with on the platform.',
      unspecified: true,
    },
  ],
})

export const SITEMAP: Record<AccountType, Section[]> = {
  'community-partner': [
    {
      path: 'home',
      title: 'Home',
      description: 'What you have going on, and updates from your network.',
    },
    {
      path: 'explore',
      title: 'Explore',
      description: 'Discover resources by goal, type and audience, with picks for you.',
      children: [
        {
          path: 'find',
          title: 'Help me find a resource',
          description: 'A guided search for the right resource.',
        },
        viewResourceCP,
      ],
    },
    {
      // Split from Explore (user decision, December 2026): the full list with every filter.
      path: 'resources',
      title: 'Resources',
      description: 'Every resource on The Link, with all the filters.',
    },
    {
      path: 'my-resources',
      title: 'My Resources',
      description: "Everything on your organization's lists.",
      children: [
        {
          path: 'lists',
          title: 'All lists',
          description: 'Your lists. Each saved resource is on exactly one list.',
          children: [
            { path: ':listId', param: 'listId', title: 'View a list', description: 'Resources on this list, grouped by status.' },
          ],
        },
        {
          path: 'status',
          title: 'Resources by status',
          description: 'Your saved resources across all lists, by status.',
          children: [
            { path: ':status', param: 'status', title: 'Status', description: 'Every saved resource with this status, across all lists.' },
          ],
        },
        {
          path: 'pending-feedback',
          title: 'Resources pending feedback',
          description: 'Resources you completed but have not given feedback on yet.',
          children: [
            { path: ':resourceId', param: 'pendingResourceId', title: 'Feedback flow', description: 'Give feedback on a resource you completed.' },
          ],
        },
      ],
    },
    organizations(),
    {
      path: 'profile',
      title: 'Profile',
      description: "Your organization's public profile. Details and resource use are tabs on the page (user decision).",
      children: [{ path: 'edit', title: 'Edit details', description: "Change your organization's details." }],
    },
  ],

  provider: [
    {
      path: 'home',
      title: 'Home',
      description: 'Your home feed.',
      unspecified: true,
    },
    {
      // In the top navigation wireframe but not in the Provider sitemap.
      path: 'explore',
      title: 'Explore',
      description: 'Shown in the top navigation wireframe. The spec does not yet say what Providers explore.',
      unspecified: true,
    },
    {
      path: 'my-resources',
      title: 'My Resources',
      description: 'The resources you publish, and how they are used.',
      children: [
        {
          path: 'published',
          title: 'Published resources',
          description: 'Every resource your organization has published.',
          children: [
            {
              path: ':resourceId',
              param: 'publishedResourceId',
              title: 'View a resource',
              description: 'One of your resources: details, feedback, usage and updates.',
              children: [
                {
                  path: 'details',
                  title: 'Details',
                  description: 'What Community Partners see about this resource.',
                  children: [{ path: 'edit', title: 'Edit details', description: "Change this resource's details." }],
                },
                {
                  path: 'feedback',
                  title: 'All feedback',
                  description: 'Feedback Community Partners have given on this resource.',
                  children: [
                    { path: ':feedbackId', param: 'feedbackId', title: 'Feedback page', description: 'One piece of feedback in full.' },
                  ],
                },
                { path: 'usage', title: 'Usage and stats', description: 'How Community Partners are using this resource.', unspecified: true },
                {
                  path: 'updates',
                  title: 'Updates',
                  description: 'Updates from feedback received, plus your own updates.',
                  unspecified: true,
                },
              ],
            },
          ],
        },
        {
          path: 'post',
          title: 'Post a resource',
          description: 'Publish a new resource.',
          children: [{ path: 'details', title: 'Resource details', description: 'Describe the new resource.' }],
        },
        {
          path: 'lists',
          title: 'My lists',
          description: "Your organization's lists.",
          unspecified: true,
          children: [
            { path: ':listId', param: 'providerListId', title: 'View a list', description: 'One of your lists.', unspecified: true },
          ],
        },
      ],
    },
    organizations(),
    {
      path: 'profile',
      title: 'Profile',
      description: "Your organization's public profile, with the resources it publishes (user decision).",
      children: [{ path: 'edit', title: 'Edit details', description: "Change your organization's details." }],
    },
  ],
}
`,kn=`import { useEffect } from 'react'
import { useLocation, useMatches, useNavigationType } from 'react-router'
import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Crumb } from '@/components/layout/back-link'
import type { AccountType } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'
import { isFocusedFlow } from './paths'
import { screenCrumbs } from './screen-crumbs'
import type { Screen } from './sitemap'

/** Set on every screen route so the shell can name the page being visited. */
export interface ScreenHandle {
  accountType: AccountType
  trail: Screen[]
}

interface Visit extends Crumb {
  /** The history entry this one was opened from. */
  from?: string
}

interface VisitState {
  /** Pages visited in this tab, keyed by the router's history entry key. */
  visits: Record<string, Visit>
  /** The entry being shown. */
  current?: string
  record: (key: string, visit: Crumb, how: 'PUSH' | 'REPLACE' | 'POP') => void
}

/** Kept per tab (sessionStorage), like the browser history it mirrors, so a refresh keeps the back link. */
const useVisits = create<VisitState>()(
  persist(
    (set) => ({
      visits: {},
      record: (key, visit, how) =>
        set((s) => {
          const known = s.visits[key]
          // A new entry came from the page on screen; a replaced one inherits that page's origin;
          // going back or forward to an entry we know keeps its origin.
          const from =
            known && s.current === key
              ? known.from // the same page again (its name changed)
              : how === 'PUSH' ? s.current : how === 'REPLACE' && s.current ? s.visits[s.current]?.from : known?.from
          return { current: key, visits: { ...s.visits, [key]: { ...visit, from: from === key ? undefined : from } } }
        }),
    }),
    { name: 'htlink-visits', storage: createJSONStorage(() => sessionStorage) },
  ),
)

/** Records the current screen's name and URL against its history position. Call once, in the shell. */
export function useRecordVisit() {
  const location = useLocation()
  const matches = useMatches()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore((s) => s.session)
  const record = useVisits((s) => s.record)
  const how = useNavigationType()

  const match = matches.at(-1)
  const handle = match?.handle as ScreenHandle | undefined
  const to = location.pathname + location.search
  const resolved = handle ? screenCrumbs(handle.accountType, handle.trail, match!.params, data, session) : undefined
  const label = resolved && 'crumbs' in resolved ? resolved.crumbs.at(-1)?.label : undefined

  useEffect(() => {
    if (label) record(location.key, { label, to }, how)
  }, [location.key, label, to, how, record])
}

/**
 * The page the user came from in this tab, if the app knows it. Full-screen flows (Give
 * feedback, Help me find a resource) and earlier visits to this same page are skipped, so after
 * feedback the resource page leads back to where the partner was before (user decision).
 * \`direct\` says whether it is the browser's previous entry, so going back can be a real history step.
 */
export function usePreviousVisit(): (Crumb & { direct: boolean }) | undefined {
  const location = useLocation()
  return useVisits(
    useShallow((s) => {
      let from = s.visits[location.key]?.from
      let direct = true
      const seen = new Set<string>()
      while (from && !seen.has(from)) {
        seen.add(from)
        const visit = s.visits[from]
        if (!visit) return undefined
        const pathname = visit.to.split('?')[0]
        if (!isFocusedFlow(pathname) && visit.to !== location.pathname + location.search && pathname !== location.pathname) {
          return { label: visit.label, to: visit.to, direct }
        }
        direct = false
        from = visit.from
      }
      return undefined
    }),
  )
}

/**
 * The page the user came from before this screen: earlier entries on the same screen (steps of
 * a flow, kept in the URL search) are skipped. Help me find a resource's Exit uses it.
 */
export function useOriginVisit(): Crumb | undefined {
  const location = useLocation()
  return useVisits((s) => {
    let from = s.visits[location.key]?.from
    const seen = new Set<string>()
    while (from && !seen.has(from)) {
      seen.add(from)
      const visit = s.visits[from]
      if (!visit) return undefined
      if (visit.to.split('?')[0] !== location.pathname) return visit
      from = visit.from
    }
    return undefined
  })
}
`,An=`import { ChoiceTiles } from '@/components/explore/choice-tiles'
import { AUDIENCES, type Audience } from '@/domain/types'

interface AudienceTilesProps {
  picked: readonly Audience[]
  onToggle: (audience: Audience) => void
  /** The audiences on the partner's profile, tagged so the likely picks stand out (not picked for them). */
  yours: readonly Audience[]
}

/** Who it's for, as tiles (user decision, December 2026): picking one narrows Picked for you on Explore. */
export function AudienceTiles({ picked, onToggle, yours }: AudienceTilesProps) {
  return (
    <ChoiceTiles
      title="Who is it for?"
      description="Choose the communities you want to reach."
      values={AUDIENCES}
      picked={picked}
      onToggle={onToggle}
      marked={yours}
      markLabel="You serve"
    />
  )
}
`,jn=`import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ChoiceTilesProps<T extends string> {
  title: string
  description?: string
  values: readonly T[]
  picked: readonly T[]
  onToggle: (value: T) => void
  /** Values to tag, for example the audiences the partner serves. */
  marked?: readonly T[]
  markLabel?: string
  /** Extra tiles after the choices, as \`li\` elements. */
  children?: ReactNode
}

/**
 * Explore's multi-select tiles (community goals, who it's for): each tile picks or unpicks one
 * value, which narrows Picked for you below.
 */
export function ChoiceTiles<T extends string>({
  title,
  description,
  values,
  picked,
  onToggle,
  marked = [],
  markLabel,
  children,
}: ChoiceTilesProps<T>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">{title}</h2>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {values.map((value) => {
            const on = picked.includes(value)
            const mark = markLabel && marked.includes(value)
            return (
              <li key={value} className="flex">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle(value)}
                  className={cn(
                    'relative flex min-h-24 w-full flex-col items-start justify-end gap-2 rounded-xl border bg-surface p-3 pr-9 text-left font-heading text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                    on && 'border-primary bg-muted',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'absolute top-3 right-3 flex size-5 items-center justify-center rounded-full border-2 border-muted-foreground/60 bg-card',
                      on && 'border-primary bg-primary text-primary-foreground',
                    )}
                  >
                    {on && <Check className="size-3" />}
                  </span>
                  {mark && (
                    <Badge variant="secondary" className="h-auto max-w-full font-sans font-medium whitespace-normal">
                      {markLabel}
                    </Badge>
                  )}
                  {value}
                </button>
              </li>
            )
          })}
          {children}
        </ul>
      </CardContent>
    </Card>
  )
}
`,Mn=`import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { FilterChips } from '@/components/filters/filter-chips'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  exploreSearch,
  filterTags,
  hasFilters,
  hiddenIds,
  newPicks,
  noFilters,
  recommendations,
  topMatches,
  type ExploreFilters,
} from '@/domain/explore'
import { resourceRating } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData, Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'

type TabId = 'first' | 'used' | 'rated' | 'new'

interface ExplorePicksProps {
  data: DemoData
  cpId: CommunityPartnerId
  /** The tiles picked above on Explore. */
  filters: ExploreFilters
  /** Changes the picks, for example when a tag is removed. */
  onChange: (next: Partial<ExploreFilters>) => void
}

/**
 * "Picked for you", below Explore's tiles (user decision, December 2026). With no tiles picked,
 * its tabs are the recommendation rows and the newest resources. Once tiles are picked, the
 * first tab becomes Top matches for them, and the other tabs are narrowed to them too. All
 * resources, top right, opens Resources with the same filters.
 */
export function ExplorePicks({ data, cpId, filters, onChange }: ExplorePicksProps) {
  const clearNotInterested = useDemoStore((s) => s.clearNotInterested)
  const [tab, setTab] = useState<TabId>('first')
  const filtered = hasFilters(filters)
  const rows = recommendations(data, cpId, filters)
  const hidden = hiddenIds(data, cpId).size
  const tabs: { id: TabId; label: string }[] = [
    { id: 'first', label: filtered ? 'Top matches' : 'For your audience' },
    { id: 'used', label: 'Used by organizations like yours' },
    { id: 'rated', label: 'Highest rated' },
    { id: 'new', label: 'New' },
  ]
  const shown = (): { reason?: string; resources: Resource[] } => {
    const row = (id: 'audience' | 'used' | 'rated') => rows.find((r) => r.id === id)!
    switch (tab) {
      case 'first':
        return filtered ? { resources: topMatches(data, cpId, filters) } : row('audience')
      case 'used':
      case 'rated':
        return row(tab)
      case 'new':
        return {
          reason: 'The latest resources on The Link, newest first.',
          resources: newPicks(data, cpId, filters),
        }
    }
  }

  const renderCard = (r: Resource, size: 'sm' | 'md') => (
    <ResourceCard
      size={size}
      resource={r}
      provider={data.providers.find((p) => p.id === r.provider_id)}
      rating={resourceRating(data, r.id)}
      to={explorePaths.resource(r.id)}
      tags={size === 'sm' ? true : undefined}
      save="compact"
      menu={<NotInterestedMenu resource={r} labelled />}
    />
  )

  const panel = ({ reason, resources }: { reason?: string; resources: Resource[] }) => (
    <>
      {reason && <p className="text-sm text-muted-foreground">{reason}</p>}
      {resources.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {filtered
            ? 'Nothing here matches what you picked. Try another tab or fewer choices.'
            : 'Nothing new to suggest here right now.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {/* The first pick leads, as the full card. The rest follow as compact cards. */}
          <div className="xl:col-span-1">{renderCard(resources[0], 'md')}</div>
          {resources.length > 1 && (
            <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 xl:col-span-2">
              {resources.slice(1).map((r) => (
                <li key={r.id}>{renderCard(r, 'sm')}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Picked for you</h2>
        </CardTitle>
        <CardAction>
          {/* Every result for the picks, with all the filters. */}
          <Button asChild variant="ghost" size="sm">
            <Link to={{ pathname: explorePaths.resources, search: exploreSearch('browse', filters) }}>
              All resources
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div
            role="group"
            aria-label="Show picks by type"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 md:flex-wrap md:overflow-visible"
          >
            {tabs.map((t) => (
              <Button
                key={t.id}
                variant={tab === t.id ? 'default' : 'outline'}
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className="shrink-0"
              >
                {t.label}
              </Button>
            ))}
          </div>
          {/* The tiles picked above, as on Resources: they narrow every tab. */}
          <FilterChips
            chips={filterTags(filters).map((c) => ({
              id: c.label,
              label: c.label,
              onRemove: () => onChange(c.clear),
            }))}
            onClearAll={() => onChange(noFilters())}
          />
          <div className="flex flex-col gap-4">{panel(shown())}</div>
        </div>
        {hidden > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            You've hidden {plural(hidden, 'recommendation')}.
            <Button variant="link" size="sm" className="h-auto p-0" onClick={() => clearNotInterested()}>
              Show {hidden === 1 ? 'it' : 'them'} again
            </Button>
          </p>
        )}
      </CardContent>
    </Card>
  )
}
`,Nn=`import { Compass } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FilterGroup, FilterLink } from '@/components/filters/filter-group'
import {
  exploreSearch,
  pickedSubs,
  toggleCategory,
  toggleFilter,
  toggleSubcategory,
  type ExploreFilters,
  type ExploreListKey,
  type ExploreNavState,
} from '@/domain/explore'
import { guidedSearchFilters } from '@/domain/guided-search'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category, type DemoData, type GuidedSearch, type Resource } from '@/domain/types'

interface ExploreSidebarProps {
  data: DemoData
  filters: ExploreFilters
  /** This partner's Help me find a resource searches, listed first under Saved searches. */
  guidedSearches: GuidedSearch[]
  /** Inside the phone and tablet sheet: no cards, and picking something closes the sheet. */
  bare?: boolean
  onNavigate?: () => void
}

/**
 * The filters on Resources (from the wireframe for Explore, before the split): resources by type
 * (a picked type lists its subcategories), by community goal, who it's for and what it helps
 * with (user decision), and saved searches. All but saved searches are multi-select (user decision): picking one adds to the filters.
 * Every choice is a link to the Browse tab, so it goes into history.
 */
export function ExploreSidebar({ data, filters, guidedSearches, bare = false, onNavigate }: ExploreSidebarProps) {
  const base = filters
  // A filter picked here ends results from Help me find a resource: the banner goes, and Explore
  // points to Saved searches, where the search still is (user decision).
  const to = (next: Partial<ExploreFilters>) => ({ search: exploreSearch('browse', { ...base, ...next, fromFind: '' }) })
  const leaving: ExploreNavState | undefined = base.fromFind ? { findMoved: true } : undefined
  // On the page the groups are sections of one card, split by lines; in the sheet they are plain sections.
  const section = bare ? undefined : 'border-t pt-5 first:border-t-0 first:pt-0'
  const count = (match: (r: Resource) => boolean) => data.resources.filter(match).length
  /** A multi-select group whose values each resource lists (goals, audiences, barriers). */
  const checkGroup = <K extends ExploreListKey>(
    title: string,
    key: K,
    values: readonly ExploreFilters[K][number][],
    of: (r: Resource) => readonly string[],
  ) => (
    <FilterGroup title={title} bare className={section}>
      {values.map((value) => (
        <li key={value}>
          <FilterLink
            to={to(toggleFilter(base, key, value))}
            selected={(filters[key] as string[]).includes(value)}
            check
            count={count((r) => of(r).includes(value))}
            onNavigate={onNavigate}
            state={leaving}
          >
            {value}
          </FilterLink>
        </li>
      ))}
    </FilterGroup>
  )

  const groups = (
    <>
      <FilterGroup title="Resources by type" bare className={section}>
        {(Object.keys(CATEGORIES) as Category[]).map((category) => {
          const picked = filters.categories.includes(category)
          const subs = pickedSubs(filters, category)
          return (
            <li key={category}>
              <FilterLink
                to={to(toggleCategory(base, category))}
                selected={picked && subs.length === 0}
                emphasis={picked}
                count={count((r) => r.category === category)}
                onNavigate={onNavigate}
                state={leaving}
              >
                {category}
              </FilterLink>
              {picked && (
                <ul className="mt-1 mb-2 ml-3 flex flex-col border-l pl-2">
                  {CATEGORIES[category].map((sub) => (
                    <li key={sub}>
                      <FilterLink
                        to={to(toggleSubcategory(base, sub))}
                        selected={subs.includes(sub)}
                        check
                        count={count((r) => r.subcategory === sub)}
                        onNavigate={onNavigate}
                        state={leaving}
                      >
                        {sub}
                      </FilterLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </FilterGroup>

      {checkGroup('Resources by community goal', 'goals', COMMUNITY_GOALS, (r) => r.community_goals)}
      {checkGroup('Who it’s for', 'audiences', AUDIENCES, (r) => r.audiences)}
      {checkGroup('What it helps with', 'barriers', BARRIERS, (r) => r.barriers)}

      <FilterGroup title="Saved searches" bare className={section}>
        {guidedSearches.map((g) => (
          <li key={g.id}>
            <FilterLink
              to={{ search: exploreSearch('browse', guidedSearchFilters(g)) }}
              selected={filters.fromFind === g.id}
              onNavigate={onNavigate}
            >
              <span className="flex min-w-0 items-center gap-2">
                <Compass aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
                {g.name}
              </span>
            </FilterLink>
          </li>
        ))}
        {/* Searches are saved only from Help me find a resource (user decision). */}
        {guidedSearches.length === 0 && <li className="px-2 py-2 text-sm text-muted-foreground">No saved searches yet.</li>}
      </FilterGroup>
    </>
  )

  if (bare) return <div className="flex flex-col gap-8">{groups}</div>
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Filters</h2>
        </CardTitle>
        <CardDescription>Choices in one group widen results. Different groups narrow them.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{groups}</CardContent>
    </Card>
  )
}
`,Pn=`import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { ChoiceTiles } from '@/components/explore/choice-tiles'
import { COMMUNITY_GOALS, type CommunityGoal } from '@/domain/types'

interface GoalTilesProps {
  picked: readonly CommunityGoal[]
  onToggle: (goal: CommunityGoal) => void
}

/**
 * Community goals as tiles (user decision): picking one narrows Picked for you on Explore.
 * The last tile leads to Help me find a resource.
 */
export function GoalTiles({ picked, onToggle }: GoalTilesProps) {
  return (
    <ChoiceTiles
      title="What do you want to achieve?"
      description="Choose one or more community goals."
      values={COMMUNITY_GOALS}
      picked={picked}
      onToggle={onToggle}
    >
      <li className="col-span-2 flex">
        <Link
          to={explorePaths.find}
          className="flex min-h-24 w-full flex-col justify-end gap-1 rounded-xl bg-primary p-4 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <span className="font-heading text-sm font-semibold">Not sure what you’re looking for?</span>
          <span className="flex items-center gap-1 text-sm font-semibold">
            Get help finding it
            <ArrowRight aria-hidden className="size-4" />
          </span>
        </Link>
      </li>
    </ChoiceTiles>
  )
}
`,Fn=`import { EyeOff, MoreHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { NOT_INTERESTED_REASONS, type Resource } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

/**
 * "Not interested" on a recommendation (claude/lists.md): pick a reason and it's
 * hidden from your recommendations. Not a list or status action. A toast offers Undo.
 */
export function NotInterestedMenu({ resource, labelled = false }: { resource: Pick<Resource, 'id' | 'name'>; labelled?: boolean }) {
  const markNotInterested = useDemoStore((s) => s.markNotInterested)
  const clearNotInterested = useDemoStore((s) => s.clearNotInterested)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {labelled ? (
          <Button variant="ghost" size="sm">
            <EyeOff data-icon="inline-start" />
            Not interested<span className="sr-only"> in {resource.name}</span>
          </Button>
        ) : (
          <Button variant="ghost" size="icon-sm" aria-label={\`More for \${resource.name}\`}>
            <MoreHorizontal />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex items-center gap-2">
          <EyeOff className="size-4" aria-hidden />
          Not interested
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Tell us why</DropdownMenuLabel>
        {NOT_INTERESTED_REASONS.map((reason) => (
          <DropdownMenuItem
            key={reason}
            onSelect={() => {
              markNotInterested(resource.id, reason)
              toast(\`\${resource.name} is hidden from your recommendations\`, {
                action: { label: 'Undo', onClick: () => clearNotInterested(resource.id) },
              })
            }}
          >
            {reason}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`,In=`import { Check } from 'lucide-react'
import { CategoryIcon } from '@/components/resource/category-icon'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { pickedSubs, type ExploreFilters } from '@/domain/explore'
import { CATEGORIES, type Category } from '@/domain/types'
import { cn } from '@/lib/utils'

interface TypeTilesProps {
  filters: ExploreFilters
  onToggleCategory: (category: Category) => void
  onToggleSub: (sub: string) => void
}

/**
 * Resource types as tiles, each listing its subcategories. Like the goal tiles, picking a type
 * or one of its subcategories narrows Picked for you on Explore.
 */
export function TypeTiles({ filters, onToggleCategory, onToggleSub }: TypeTilesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Browse by type</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(CATEGORIES) as Category[]).map((category) => {
            const picked = filters.categories.includes(category)
            const subs = pickedSubs(filters, category)
            return (
              <li key={category} className="flex">
                <div className={cn('flex w-full flex-col gap-3 rounded-xl border bg-surface p-4', picked && 'border-primary')}>
                  <CategoryIcon category={category} size="lg" className="size-14" />
                  <button
                    type="button"
                    aria-pressed={picked && subs.length === 0}
                    onClick={() => onToggleCategory(category)}
                    className="flex items-center justify-between gap-2 rounded-md text-left font-heading text-lg font-semibold hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {category}
                    {picked && subs.length === 0 && <Check aria-hidden className="size-4 shrink-0" />}
                  </button>
                  <ul className="flex flex-col">
                    {CATEGORIES[category].map((sub) => {
                      const on = subs.includes(sub)
                      return (
                        <li key={sub} className="border-t">
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() => onToggleSub(sub)}
                            className={cn(
                              'flex w-full items-center justify-between gap-2 py-2 text-left text-sm hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                              on && 'font-semibold',
                            )}
                          >
                            {sub}
                            {on && <Check aria-hidden className="size-4 shrink-0" />}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
`,Ln=`import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface FilterChip {
  id: string
  label: string
  onRemove: () => void
}

interface FilterChipsProps {
  chips: FilterChip[]
  /** Shown from two chips up. */
  onClearAll: () => void
  /** Outline chips on a white fill, for a tinted panel (Explore's Help me find a resource banner). */
  onMuted?: boolean
}

/** The filters that are on, each removable, with Clear all. Shared by Resources, Explore's picks and My Network. */
export function FilterChips({ chips, onClearAll, onMuted = false }: FilterChipsProps) {
  if (!chips.length) return null
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => (
        <li key={c.id}>
          <Button
            variant={onMuted ? 'outline' : 'secondary'}
            size="sm"
            className={cn(onMuted && 'bg-background')}
            onClick={c.onRemove}
            aria-label={\`Remove filter \${c.label}\`}
          >
            {c.label}
            <X data-icon="inline-end" />
          </Button>
        </li>
      ))}
      {chips.length > 1 && (
        <li>
          <Button variant="ghost" size="sm" onClick={onClearAll}>
            Clear all
          </Button>
        </li>
      )}
    </ul>
  )
}
`,Rn=`import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * The pieces of a filter sidebar, shared by Explore and My Network: a titled group (a card, or
 * a plain section inside the phone and tablet sheet) of links that each turn a filter on or off.
 */
export function FilterGroup({ title, bare, className, children }: { title: string; bare: boolean; className?: string; children: ReactNode }) {
  const list = (
    <nav aria-label={title}>
      <ul className="-mx-2 flex flex-col">{children}</ul>
    </nav>
  )
  if (bare) {
    return (
      <section className={cn('flex flex-col gap-2', className)}>
        <h2 className="text-sm font-semibold">{title}</h2>
        {list}
      </section>
    )
  }
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-base font-semibold">{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>{list}</CardContent>
    </Card>
  )
}

interface FilterLinkProps {
  to: { search: string }
  /** This exact filter is on. */
  selected: boolean
  /** Bold without the highlight: a type whose subcategory is picked. */
  emphasis?: boolean
  /** Multi-select: a tick shows when picked. */
  check?: boolean
  count?: number
  onNavigate?: () => void
  /** History state for the link, such as Explore pointing to Saved searches. */
  state?: unknown
  children: ReactNode
}

export function FilterLink({ to, selected, emphasis, check, count, onNavigate, state, children }: FilterLinkProps) {
  return (
    <Link
      to={to}
      state={state}
      onClick={onNavigate}
      aria-current={selected ? 'true' : undefined}
      className={cn(
        'flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted',
        selected && 'bg-muted font-semibold',
        emphasis && 'font-semibold',
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        {check && (
          <span
            aria-hidden
            className={cn(
              'flex size-4 shrink-0 items-center justify-center rounded-sm border',
              selected && 'border-primary bg-primary text-primary-foreground',
            )}
          >
            {selected && <Check className="size-3" />}
          </span>
        )}
        {children}
      </span>
      {count !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{count}</span>}
    </Link>
  )
}
`,zn=`import { SlidersHorizontal } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

interface FiltersLayoutProps {
  /** The filters: in cards beside the content from \`lg\`, bare in a sheet below it. \`onNavigate\` closes the sheet. */
  sidebar: (bare: boolean, onNavigate?: () => void) => ReactNode
  /** Says what the sheet's filters cover. */
  description: string
  /** How many filters are on, shown on the Filters button. */
  activeCount: number
  /** The page content. Place \`filtersButton\` (shown below \`lg\` only) where it belongs, usually beside the tabs. */
  children: (filtersButton: ReactNode) => ReactNode
  /** Optional: a heading row across the top, above the filters and the content. */
  header?: (filtersButton: ReactNode) => ReactNode
}

/**
 * A filter sidebar beside the page content, shared by Explore and My Network: a column on the
 * left from \`lg\`, and a Filters button that opens the same filters in a sheet below it.
 */
export function FiltersLayout({ sidebar, description, activeCount, children, header }: FiltersLayoutProps) {
  const [open, setOpen] = useState(false)
  const filtersButton = (
    <Button variant="outline" className="lg:hidden" onClick={() => setOpen(true)}>
      <SlidersHorizontal data-icon="inline-start" />
      Filters
      {activeCount > 0 && <span className="text-muted-foreground">({activeCount})</span>}
    </Button>
  )
  return (
    <>
      {header?.(filtersButton)}
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">
          {sidebar(false)}
        </aside>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-9">{children(filtersButton)}</div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="overflow-y-auto lg:hidden">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-6">{sidebar(true, () => setOpen(false))}</div>
        </SheetContent>
      </Sheet>
    </>
  )
}
`,Bn=`import { Check } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface AnswerOptionProps {
  selected: boolean
  onToggle: () => void
  children: ReactNode
  /** A second line, such as a format's subcategories. */
  hint?: ReactNode
  className?: string
}

/** One answer in Help me find a resource: a large card that toggles (every question is multi-select). */
export function AnswerOption({ selected, onToggle, children, hint, className }: AnswerOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        'group flex min-h-14 w-full items-center gap-3 rounded-xl border bg-background px-4 py-3 text-left outline-none',
        'transition duration-200 ease-out hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50',
        selected && 'border-primary shadow-sm ring-1 ring-primary hover:border-primary',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200',
          selected ? 'border-primary bg-primary text-primary-foreground' : 'group-hover:border-foreground/40',
        )}
      >
        <Check className={cn('size-3.5 transition-transform duration-200 ease-out', selected ? 'scale-100' : 'scale-0')} />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium">{children}</span>
        {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
      </span>
    </button>
  )
}

interface OtherOptionProps {
  value: string
  /** Called as the person types (debounced) and when they clear it. */
  onChange: (value: string) => void
  /** What the text is about, for the field's label: "Who this is for". */
  about: string
  placeholder: string
}

/**
 * "Other": opens a text box (user decision). The text is matched against resource tags,
 * so the hint says so.
 */
export function OtherOption({ value, onChange, about, placeholder }: OtherOptionProps) {
  const [open, setOpen] = useState(value !== '')
  const [text, setText] = useState(value)
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const changed = useRef(onChange)
  changed.current = onChange

  // Pick up the URL's value when it changes from outside (Back, a reopened search).
  useEffect(() => {
    setText(value)
    if (value) setOpen(true)
  }, [value])

  useEffect(() => {
    if (text.trim() === value) return
    const t = setTimeout(() => changed.current(text.trim()), 350)
    return () => clearTimeout(t)
  }, [text, value])

  const toggle = () => {
    if (open) {
      setOpen(false)
      setText('')
      onChange('')
    } else {
      setOpen(true)
      requestAnimationFrame(() => input.current?.focus())
    }
  }

  return (
    // Stays in its own grid cell when opened, so the card doesn't move (user decision), and
    // sits at the top of it, so the text box doesn't stretch the card.
    <div className="flex flex-col gap-2 self-start">
      <AnswerOption selected={open} onToggle={toggle}>
        Other
      </AnswerOption>
      {open && (
        <div className="flex flex-col gap-1.5 pl-1">
          <label htmlFor={id} className="sr-only">
            {about}: other
          </label>
          <Input
            ref={input}
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="h-11 bg-background"
          />
          <p className="text-xs text-muted-foreground">We’ll look for resources tagged with this.</p>
        </div>
      )}
    </div>
  )
}
`,Vn=`import { useId, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { FindAnswers } from '@/domain/guided-search'

/** The answers so far, one line per question, for the request. */
export function answerLines(a: FindAnswers): { label: string; value: string }[] {
  const join = (items: string[], other: string, unknown = false) =>
    unknown ? 'I don’t know' : [...items, ...(other ? [\`Other: \${other}\`] : [])].join(', ')
  return [
    { label: 'Who it’s for', value: join(a.audiences, a.otherAudience) },
    { label: 'Goal', value: join(a.goals, a.otherGoal, a.goalUnknown) },
    { label: 'What’s in the way', value: join(a.barriers, a.otherBarrier, a.barrierUnknown) },
    { label: 'Formats that worked', value: a.categoriesNone ? 'None of these' : a.typeUnknown ? 'I don’t know' : a.categories.join(', ') },
    { label: 'What worked well', value: a.subcategoriesNone ? 'None of these' : a.subUnknown ? 'I don’t know' : a.subcategories.join(', ') },
  ].filter((l) => l.value)
}

interface RequestDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  answers: FindAnswers
}

/**
 * "Request something" / email support (flow chart, design notes). A prototype: nothing is
 * sent, a toast confirms.
 */
export function RequestDialog({ open, onOpenChange, answers }: RequestDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open && <RequestForm answers={answers} onClose={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function RequestForm({ answers, onClose }: { answers: FindAnswers; onClose: () => void }) {
  const [note, setNote] = useState('')
  const id = useId()
  const lines = answerLines(answers)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    toast.success('Request sent', { description: 'The Link’s support team will email you about it.' })
    onClose()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <DialogHeader>
        <DialogTitle>Request something</DialogTitle>
        <DialogDescription>
          Tell The Link’s support team what you couldn’t find. We’ll send your answers too, so they know what you need.
        </DialogDescription>
      </DialogHeader>
      {lines.length > 0 && (
        <dl className="grid gap-2 rounded-lg bg-muted p-3 text-sm sm:grid-cols-3">
          {lines.map((l) => (
            <div key={l.label} className="contents">
              <dt className="text-muted-foreground">{l.label}</dt>
              <dd className="sm:col-span-2">{l.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>What are you looking for? (optional)</Label>
        <Textarea
          id={id}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="For example, a short video in Mixteco about heat safety"
          rows={3}
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Send request</Button>
      </DialogFooter>
    </form>
  )
}
`,Hn=`import { Compass } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * "Not sure where to start?", leading to Help me find a resource. In Explore's header, and
 * under the top navigation's search while it has focus.
 */
export function FindPrompt({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-lg bg-muted p-3 sm:flex-row sm:items-center sm:gap-4 sm:pl-4', className)}>
      <span className="text-sm">Not sure where to start?</span>
      <Button asChild size="sm" className="w-fit">
        <Link to={explorePaths.find} onClick={onNavigate}>
          <Compass data-icon="inline-start" />
          Help me find something
        </Link>
      </Button>
    </div>
  )
}
`,Un=`import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { StarRating } from '@/components/resource/star-rating'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { FindAnswers } from '@/domain/guided-search'
import { resourceRating } from '@/domain/selectors'
import type { DemoData, Resource } from '@/domain/types'

/** The answers a resource fits, as short labels: why it's a match. */
function reasons(r: Resource, a: FindAnswers): string[] {
  return [
    ...a.audiences.filter((x) => r.audiences.includes(x)),
    ...a.goals.filter((x) => r.community_goals.includes(x)),
    ...a.barriers.filter((x) => r.barriers.includes(x)),
    ...[a.otherAudience, a.otherGoal, a.otherBarrier].filter(
      (t) => t && r.tags.some((g) => g.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(g.toLowerCase())),
    ),
  ]
}

/**
 * A match in Help me find a resource. \`find-match\` gives each card its own view transition,
 * so when the top three change, cards that stay slide to their new place (src/index.css).
 */
export function MatchCard({ data, resource, answers, rank }: { data: DemoData; resource: Resource; answers: FindAnswers; rank: number }) {
  const provider = data.providers.find((p) => p.id === resource.provider_id)
  const rating = resourceRating(data, resource.id)
  const why = reasons(resource, answers)
  return (
    <Card
      size="sm"
      className="find-match relative h-full transition-shadow hover:shadow-md has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
    >
      <CardHeader>
        <CardTitle className="flex items-start gap-2">
          <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold tabular-nums">
            {rank}
          </span>
          <h3 className="line-clamp-2 text-base leading-snug">
            <Link to={explorePaths.resource(resource.id)} className="outline-none after:absolute after:inset-0 hover:underline">
              {resource.name}
            </Link>
          </h3>
        </CardTitle>
        <CardDescription className="flex flex-col gap-0.5 pl-8">
          <span className="line-clamp-1">{provider?.name}</span>
          <span>
            {resource.category} / {resource.subcategory}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col gap-3 pl-11">
        {why.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            <span className="sr-only">Matches:</span>
            {why.slice(0, 3).map((w) => (
              <Badge key={w} variant="secondary">
                {w}
              </Badge>
            ))}
            {why.length > 3 && <Badge variant="outline">+{why.length - 3}</Badge>}
          </div>
        )}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {rating.average === null ? (
            'No ratings yet'
          ) : (
            <>
              <StarRating value={rating.average} size="sm" />
              <span className="tabular-nums">
                {rating.average.toFixed(1)} ({rating.count}
                <span className="sr-only"> {rating.count === 1 ? 'rating' : 'ratings'}</span>)
              </span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
`,Wn=`import { cn } from '@/lib/utils'

interface FlowProgressProps {
  /** One label per segment, for screen readers (no visible step names, user decision). */
  labels: string[]
  /** The segment for the current question. */
  current: number
  /** Whether an earlier question can be revisited. */
  canJump: (index: number) => boolean
  onJump: (index: number) => void
}

/**
 * The segmented progress bar at the top of the full-screen flows (Help me find a resource,
 * Give feedback). Answered questions can be revisited.
 */
export function FlowProgress({ labels, current, canJump, onJump }: FlowProgressProps) {
  return (
    <nav aria-label="Questions">
      <ol className="flex gap-1.5 md:gap-2">
        {labels.map((label, i) => {
          const done = i < current
          const here = i === current
          const reachable = done && canJump(i)
          const bar = (
            <span
              aria-hidden
              className={cn('block h-1.5 rounded-full bg-border transition-colors duration-300', (done || here) && 'bg-primary')}
            />
          )
          const name = \`Question \${i + 1} of \${labels.length}: \${label}\`
          return (
            <li key={label} aria-current={here ? 'step' : undefined} className="min-w-0 flex-1">
              {reachable ? (
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  className="block w-full rounded-sm py-1.5 outline-none hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {bar}
                  <span className="sr-only">{name} (answered, go back)</span>
                </button>
              ) : (
                <div className="py-1.5">
                  {bar}
                  <span className="sr-only">{name}</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
`,Gn=`import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode, RefObject } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface FlowQuestionProps {
  /** Id for the heading, which labels the section. */
  id: string
  /** Focused when a new question opens (the flows do this themselves). */
  headingRef: RefObject<HTMLHeadingElement | null>
  title: ReactNode
  intro?: ReactNode
  /** A small heading, for a question that sits above a larger one. */
  small?: boolean
  /** The answers. */
  children: ReactNode
  /** Help me find a resource is wider, for its answer cards. */
  wide?: boolean
  /** Hidden on the first question. */
  onBack?: () => void
  onNext: () => void
  nextLabel: string
  nextDisabled: boolean
  /** Shown before Next, such as Start over. */
  actions?: ReactNode
  /** Centers Next, for a first question with no Back. */
  centered?: boolean
}

/**
 * One question of a full-screen flow (Help me find a resource, Give feedback): a large centered
 * question and intro, the answers, then Back and Next.
 */
export function FlowQuestion({ id, headingRef, title, intro, small, children, wide, onBack, onNext, nextLabel, nextDisabled, actions, centered }: FlowQuestionProps) {
  return (
    <section aria-labelledby={id} className={cn('mx-auto flex w-full flex-col gap-8 py-2 md:py-6', wide ? 'max-w-3xl' : 'max-w-2xl')}>
      <div className="flex flex-col gap-3 text-center">
        <h1
          id={id}
          ref={headingRef}
          tabIndex={-1}
          className={cn(
            'font-heading font-semibold tracking-tight text-balance outline-none',
            small ? 'text-lg' : 'text-3xl md:text-4xl',
          )}
        >
          {title}
        </h1>
        {intro && <p className="mx-auto max-w-xl text-base text-pretty">{intro}</p>}
      </div>

      {children}

      <div className="flex items-center justify-between gap-3">
        {!centered && (
          <Button variant="ghost" onClick={onBack} disabled={!onBack} className={cn(!onBack && 'invisible')}>
            <ArrowLeft data-icon="inline-start" />
            Back
          </Button>
        )}
        <div className={cn('flex flex-wrap items-center gap-2', centered ? 'w-full justify-center' : 'justify-end')}>
          {actions}
          <Button size="lg" onClick={onNext} disabled={nextDisabled} className="min-w-32">
            {nextLabel}
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  )
}
`,Kn=`import { useEffect, useId, useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface FlowTextareaProps {
  label: string
  /** Visually hidden label, when the question itself says what to write. */
  hideLabel?: boolean
  value: string
  /** Called as the person types (debounced, since answers live in the URL) and on blur. */
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  rows?: number
  autoFocus?: boolean
  className?: string
}

/** A free-text answer in a full-screen flow. */
export function FlowTextarea({ label, hideLabel, value, onChange, placeholder, hint, rows = 3, autoFocus, className }: FlowTextareaProps) {
  const [text, setText] = useState(value)
  const id = useId()
  const changed = useRef(onChange)
  changed.current = onChange

  // Pick up the URL's value when it changes from outside (Back, reopened feedback).
  useEffect(() => setText(value), [value])
  useEffect(() => {
    if (text === value) return
    const t = setTimeout(() => changed.current(text), 350)
    return () => clearTimeout(t)
  }, [text, value])

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className={cn(hideLabel && 'sr-only')}>
        {label}
      </Label>
      <Textarea
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => text !== value && onChange(text)}
        placeholder={placeholder}
        rows={rows}
        autoFocus={autoFocus}
        className="bg-background text-base"
      />
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  )
}
`,qn=`import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { TileHeading } from '@/components/home/tile-heading'
import { ResourceCard } from '@/components/resource/resource-card'
import { Card } from '@/components/ui/card'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type CommunityPartnerId, type DemoData } from '@/domain/types'
import { plural } from '@/lib/format'

/** How many resources in use Home shows; the rest are in My Resources. */
const SHOWN = 4

/** How many viewed resources Pick up where you left off shows. */
const PICK_UP = 3

/** Currently using: resources in use, then My Resources by status (home feed mockup). */
export function CurrentlyUsing({ rows, className }: { rows: SavedRow[]; className?: string }) {
  const inUse = rows.filter((r) => r.item.status === 'currently_using')

  return (
    <Card role="region" aria-labelledby="quick-title" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="quick-title" title="Currently using" />
        <p className="text-muted-foreground">{plural(inUse.length, 'resource')} from your lists</p>
      </div>
      <div className="flex flex-col gap-5 px-(--card-spacing)">
        {inUse.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {inUse.slice(0, SHOWN).map((row) => {
              return (
                <li key={row.item.id}>
                  <ResourceCard size="sm" resource={row.resource} provider={{ id: row.resource.provider_id, name: row.providerName }} to={explorePaths.resource(row.resource.id)} />
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-muted-foreground">Set a saved resource to “Currently using” and it will show here.</p>
        )}
        <div className="border-t pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-sm font-semibold text-muted-foreground">My Resources by status</p>
            <Link to={myResourcesPaths.home} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
              My Resources
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-2 flex flex-wrap gap-2">
            {STATUSES.map((status) => (
              <li key={status}>
                <Link
                  to={myResourcesPaths.status(status)}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-muted px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-border hover:text-foreground"
                >
                  {STATUS_LABELS[status]}
                  <b className="font-semibold text-foreground">{rows.filter((r) => r.item.status === status).length}</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  )
}

/** Pick up where you left off: the resources you opened last, as the same tiles as Currently using. */
export function PickUp({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const viewed = data.recentViews
    .filter((v) => v.community_partner_id === cpId)
    .reverse()
    .flatMap((v) => data.resources.find((r) => r.id === v.resource_id) ?? [])
    .slice(0, PICK_UP)
  return (
    <Card role="region" aria-labelledby="pickup-title" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="pickup-title" title="Pick up where you left off" />
        <p className="text-muted-foreground">Last three resources viewed</p>
      </div>
      {viewed.length ? (
        <ul aria-label="Resources you viewed last" className="flex flex-col gap-2.5 px-(--card-spacing)">
          {viewed.map((resource) => (
            <li key={resource.id}>
              <ResourceCard size="sm" resource={resource} provider={data.providers.find((p) => p.id === resource.provider_id)} to={explorePaths.resource(resource.id)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-(--card-spacing) text-muted-foreground">Resources you open will show here.</p>
      )}
    </Card>
  )
}
`,Jn=`import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, organizationPath } from '@/app/paths'
import { Card } from '@/components/ui/card'
import { feedbackImpact } from '@/domain/home'
import { savedPlacement } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData } from '@/domain/types'
import { formatDate } from '@/lib/format'

/**
 * "You asked. They changed it.": the latest Provider update prompted by this partner's
 * feedback, as the partner's suggestion and the Provider's change (home feed mockup).
 * Nothing shows when no update came from the partner's feedback.
 */
export function FeedbackHighlight({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const [latest, other] = feedbackImpact(data, cpId)
  if (!latest) return null
  const resource = data.resources.find((r) => r.id === latest.resource_id)
  const provider = data.providers.find((p) => p.id === latest.provider_id)
  const feedback = data.feedback.find((f) => f.community_partner_id === cpId && f.resource_id === latest.resource_id)
  if (!resource || !provider) return null
  const status = savedPlacement(data, cpId, resource.id)?.item.status
  const otherResource = other && data.resources.find((r) => r.id === other.resource_id)

  return (
    <Card role="complementary" aria-labelledby="changed-title" className={\`bg-muted \${className ?? ''}\`}>
      <div className="flex flex-col gap-3 px-(--card-spacing)">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          <Sparkles className="size-4" aria-hidden />A Provider acted on your feedback
        </p>
        <h2 id="changed-title" className="font-heading text-xl leading-tight font-bold tracking-tight lg:text-2xl">
          You asked. They changed&nbsp;it.
        </h2>
      </div>

      <div className="flex flex-col px-(--card-spacing)">
        {feedback?.suggested_change && (
          <>
            <figure className="flex flex-col gap-2 rounded-2xl bg-card p-4">
              <figcaption className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                You suggested · {formatDate(feedback.submitted_on)}
              </figcaption>
              {feedback.suggested_change_comment && (
                <blockquote className="font-heading text-lg leading-snug font-semibold">“{feedback.suggested_change_comment}”</blockquote>
              )}
              <p className="text-sm text-muted-foreground">Suggested change: {feedback.suggested_change}</p>
            </figure>
            <span
              aria-hidden
              className="relative z-10 -my-3.5 flex size-10 items-center justify-center self-center rounded-full bg-primary text-primary-foreground ring-4 ring-muted"
            >
              <ArrowDown className="size-5" />
            </span>
          </>
        )}
        <figure className="flex flex-col gap-2 rounded-2xl bg-primary p-4 pt-6 text-primary-foreground">
          <figcaption className="text-xs font-semibold tracking-wider uppercase">
            <Link to={organizationPath('community-partner', provider.id)} className="hover:underline">
              {provider.name}
            </Link>{' '}
            changed it · {formatDate(latest.published_on)}
          </figcaption>
          <p className="font-semibold">
            <Link to={explorePaths.resource(resource.id)} className="hover:underline">
              {resource.name}
            </Link>
          </p>
          <blockquote className="font-heading text-lg leading-snug font-semibold">
            “{latest.title}. {latest.summary}”
          </blockquote>
          {status === 'currently_using' && <p className="text-sm opacity-80">You are Currently using this</p>}
        </figure>
      </div>

      <div className="flex flex-col gap-3 px-(--card-spacing)">
        <Link to={explorePaths.resource(resource.id)} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
          See the changelog
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        {other && otherResource && (
          <p className="text-sm text-muted-foreground">
            Also: <Link to={explorePaths.resource(otherResource.id)} className="font-semibold text-foreground hover:underline">{other.title}</Link>
          </p>
        )}
      </div>
    </Card>
  )
}
`,Yn=`import { ArrowRight, Bookmark, Clock, Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { describeFilters, describeFiltersShort, exploreSearch, readFilters } from '@/domain/explore'
import type { CommunityPartner, DemoData } from '@/domain/types'

/**
 * The greeting, the big search, and the partner's saved and recent searches (home feed
 * mockup). Search opens Resources, like the search in the top navigation.
 */
export function HomeHero({ data, partner }: { data: DemoData; partner?: CommunityPartner }) {
  const navigate = useNavigate()
  const recent = data.recentSearches.find((r) => r.community_partner_id === partner?.id)
  const recentFilters = recent ? readFilters(new URLSearchParams(recent.search)) : undefined
  const guided = data.guidedSearches.filter((g) => g.community_partner_id === partner?.id)

  return (
    <section aria-labelledby="ask-title" className="flex flex-col gap-3 py-2 md:py-4">
      <p className="text-muted-foreground">
        Welcome back, <strong className="font-semibold text-foreground">{partner?.name}</strong>
      </p>
      <h1 id="ask-title" className="max-w-4xl font-heading text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        What do you want to get done next?
      </h1>
      <form
        role="search"
        aria-labelledby="ask-title"
        className="mt-2 flex items-center gap-2 rounded-full border-2 bg-card p-1.5 pl-4 shadow-tile focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 md:p-2 md:pl-6"
        onSubmit={(event) => {
          event.preventDefault()
          const query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
          navigate({ pathname: explorePaths.resources, search: exploreSearch('browse', { query }) })
        }}
      >
        <Search className="size-5 shrink-0 text-muted-foreground md:size-6" aria-hidden />
        <label htmlFor="goal" className="sr-only">
          Describe a goal or search for a resource
        </label>
        <input
          id="goal"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Describe a goal, e.g. reach more seniors"
          className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:h-12 md:text-lg"
        />
        <Button type="submit" size="lg" className="shrink-0">
          Search
          <ArrowRight data-icon="inline-end" className="max-md:hidden" />
        </Button>
      </form>
      {(guided.length > 0 || recent) && (
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <p id="recent-label" className="shrink-0 text-sm font-semibold text-muted-foreground">
            Saved and recent
          </p>
          <ul aria-labelledby="recent-label" className="flex flex-wrap gap-2">
            {guided.map((g) => (
              <li key={g.id} className="min-w-0">
                <Button asChild variant="outline" size="sm" className="max-w-full">
                  <Link to={{ pathname: explorePaths.find, search: \`?\${g.search}&saved=\${g.id}\` }}>
                    <Bookmark data-icon="inline-start" />
                    <span className="sr-only">Saved: </span>
                    <span className="truncate">{g.name}</span>
                  </Link>
                </Button>
              </li>
            ))}
            {recent && recentFilters && (
              <li className="min-w-0">
                <Button asChild variant="outline" size="sm" className="max-w-full">
                  <Link to={{ pathname: explorePaths.resources, search: \`?\${recent.search}\` }} title={describeFilters(recentFilters)}>
                    <Clock data-icon="inline-start" />
                    <span className="sr-only">Recent: </span>
                    <span className="truncate">{describeFiltersShort(recentFilters)}</span>
                  </Link>
                </Button>
              </li>
            )}
          </ul>
        </div>
      )}
    </section>
  )
}
`,Xn=`import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { RateResource } from '@/components/resource/rate-resource'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import type { SavedRow } from '@/domain/selectors'
import { formatDate } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'

/**
 * Feedback waiting: the full-width dark banner from the home feed mockup. The oldest is
 * "Next to review"; the rest are listed beside it. Shown only when something is pending.
 */
export function PendingBanner({ rows }: { rows: SavedRow[] }) {
  const pending = rows.filter((r) => r.pendingFeedback).sort((a, b) => a.item.status_changed_on.localeCompare(b.item.status_changed_on))
  if (!pending.length) return null
  const [next, ...later] = pending

  return (
    <section
      aria-labelledby="waiting-title"
      className="flex flex-col gap-6 rounded-3xl bg-primary p-5 text-primary-foreground shadow-tile md:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-4">
          <span aria-hidden className="font-heading text-5xl leading-none font-bold md:text-6xl">
            {pending.length}
          </span>
          <h2 id="waiting-title" className="font-heading text-lg leading-snug font-bold md:text-2xl">
            <span className="sr-only">{pending.length} </span>
            {pending.length === 1 ? 'resource is' : 'resources are'} waiting for your feedback
            <span className="mt-1 hidden font-sans text-sm font-normal opacity-80 md:block">
              Feedback like yours is how Providers change what they offer.
            </span>
          </h2>
        </div>
        <Link to={myResourcesPaths.pending} className="hidden items-center gap-1.5 font-semibold hover:underline md:inline-flex">
          See Resources pending feedback
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="grid gap-3 md:gap-4 lg:grid-cols-5">
        <NextToReview row={next} />

        {later.length > 0 && (
          <ol aria-label="Also waiting" className="flex flex-col gap-3 lg:col-span-2">
            {later.map((row) => (
              <li key={row.item.id}>
                <AlsoWaitingRow row={row} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

/** The oldest resource waiting for feedback, as the feature card on the banner. */
export function NextToReview({ row: next }: { row: SavedRow }) {
  const provider = useDemoStore((s) => s.data.providers.find((p) => p.id === next.resource.provider_id))
  return (
    <ResourceCard
      size="feature"
      className="lg:col-span-3"
      resource={next.resource}
      to={explorePaths.resource(next.resource.id)}
      provider={provider ?? { id: next.resource.provider_id, name: next.providerName }}
      label="Next to review"
      meta={\`Completed use \${formatDate(next.item.status_changed_on)}\`}
      action={<RateResource giveFeedbackPath={myResourcesPaths.pendingReview(next.resource.id)} size="lg" label="Your rating" />}
    />
  )
}

/** One of the other resources waiting for feedback: a small card with Give feedback. */
export function AlsoWaitingRow({ row }: { row: SavedRow }) {
  return (
    <ResourceCard
      size="sm"
      className="bg-card/95"
      resource={row.resource}
      to={explorePaths.resource(row.resource.id)}
      meta={\`Completed use \${formatDate(row.item.status_changed_on)}\`}
      action={
        <Button asChild variant="outline" size="sm" className="relative z-10 shrink-0">
          <Link to={myResourcesPaths.pendingReview(row.resource.id)}>
            Give feedback<span className="sr-only"> on {row.resource.name}</span>
          </Link>
        </Button>
      }
    />
  )
}
`,Zn=`import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { TileHeading } from '@/components/home/tile-heading'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { exploreSearch, hiddenIds, recommendations } from '@/domain/explore'
import { resourceRating } from '@/domain/selectors'
import { COMMUNITY_GOALS, type CommunityPartnerId, type DemoData, type Resource } from '@/domain/types'

interface Pick {
  resource: Resource
  why: string
}

/** One pick from each recommendation row, topped up from the rest, with why it was picked. */
function picksFor(data: DemoData, cpId: CommunityPartnerId): Pick[] {
  const me = data.communityPartners.find((c) => c.id === cpId)
  const mine = new Set((me?.populations_served ?? []).map((p) => p.toLowerCase()))
  const rows = recommendations(data, cpId)
  const why = (rowId: string, resource: Resource): string => {
    if (rowId === 'audience') {
      const provider = data.providers.find((p) => p.id === resource.provider_id)
      const shared = (provider?.populations_served ?? []).filter((p) => mine.has(p.toLowerCase())).slice(0, 2)
      if (shared.length) return \`Serves communities you serve: \${shared.join(' and ')}.\`
    }
    return rowId === 'used' ? 'Used by organizations like yours.' : rowId === 'rated' ? 'Rated 4 or more by organizations like yours.' : 'Fits your target audience.'
  }
  const chosen: Pick[] = []
  const seen = new Set<string>()
  const add = (rowId: string, resource: Resource) => {
    if (chosen.length >= 3 || seen.has(resource.id)) return
    seen.add(resource.id)
    chosen.push({ resource, why: why(rowId, resource) })
  }
  rows.forEach((row) => row.resources[0] && add(row.id, row.resources[0]))
  rows.forEach((row) => row.resources.forEach((r) => add(row.id, r)))
  return chosen
}

/** Find something new (goal chips and Help me find a resource) beside Picked for you (home feed mockup). */
export function Picks({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  // Fixed when the page opens, so saving a pick doesn't make its card vanish.
  const [picks] = useState(() => picksFor(data, cpId))
  const hidden = hiddenIds(data, cpId)
  const shown = picks.filter((p) => !hidden.has(p.resource.id))
  // Goals the picks support first, then the rest of the set list.
  const goals = [...new Set([...picks.flatMap((p) => p.resource.community_goals), ...COMMUNITY_GOALS])].slice(0, 3)

  return (
    <div className={className}>
      <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-4 lg:gap-6">
        <Card role="region" aria-labelledby="find-title" className="bg-muted">
          <div className="flex flex-col gap-1 px-(--card-spacing)">
            <TileHeading id="find-title" title="Find something new" />
            <p className="text-muted-foreground">Start with what you want to get done.</p>
          </div>
          <ul className="flex flex-wrap gap-2 px-(--card-spacing)">
            {goals.map((goal) => (
              <li key={goal}>
                <Button asChild variant="outline" size="sm" className="h-auto min-h-8 py-1.5 text-left whitespace-normal">
                  <Link to={{ pathname: explorePaths.home, search: exploreSearch('browse', { goals: [goal] }) }}>{goal}</Link>
                </Button>
              </li>
            ))}
          </ul>
          <div className="px-(--card-spacing)">
            <Button asChild className="w-full">
              <Link to={explorePaths.find}>
                Help me find a resource
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </Card>

        <section aria-labelledby="picks-title" className="flex min-w-0 flex-col gap-3 lg:col-span-3">
          <TileHeading id="picks-title" title="Picked for you" to={explorePaths.resources} linkLabel="All resources" className="px-1">
            <p className="text-sm text-muted-foreground md:hidden">Swipe for all</p>
          </TileHeading>
          <ul className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6">
            {shown.map(({ resource, why }) => (
              <li key={resource.id} className="flex w-5/6 shrink-0 snap-start md:w-auto">
                <ResourceCard
                  resource={resource}
                  provider={data.providers.find((p) => p.id === resource.provider_id)}
                  rating={resourceRating(data, resource.id)}
                  to={explorePaths.resource(resource.id)}
                  reason={why}
                  save="compact"
                  status
                  menu={<NotInterestedMenu resource={resource} labelled />}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
`,Qn=`import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

/** A Home tile's title, with an optional "see all" link on the right. */
export function TileHeading({
  id,
  title,
  to,
  linkLabel,
  className,
  children,
}: {
  id: string
  title: string
  to?: string
  linkLabel?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={cn('flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1', className)}>
      <h2 id={id} className="font-heading text-xl font-bold tracking-tight lg:text-2xl">
        {title}
      </h2>
      {children}
      {to && linkLabel && (
        <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
          {linkLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}
`,$n=`import { Button } from '@/components/ui/button'
import { HOME_UPDATE_KINDS, type HomeUpdateKind } from '@/domain/home'

export const FILTER_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Your feedback made a difference',
  new_resource: 'New resources',
  resource_update: 'Updates to your resources',
  feedback: 'Feedback from your network',
  completed: 'Completed by your network',
}

interface UpdateTypeFilterProps {
  /** Picked kinds; none picked shows every update. */
  picked: HomeUpdateKind[]
  counts: Record<HomeUpdateKind, number>
  total: number
  onToggle: (kind: HomeUpdateKind) => void
  onClear: () => void
}

/**
 * Filter Home's updates by type: a row of pills above the feed (home feed mockup).
 * Multi-select, like Explore's filters (user decision): each pick adds a type, and "All"
 * (or no pick) shows every update.
 */
export function UpdateTypeFilter({ picked, counts, total, onToggle, onClear }: UpdateTypeFilterProps) {
  const kinds = HOME_UPDATE_KINDS.filter((k) => counts[k] > 0 || picked.includes(k))
  const pill = (label: string, count: number, on: boolean, onClick: () => void) => (
    <Button key={label} variant={on ? 'default' : 'outline'} aria-pressed={on} onClick={onClick} className="shrink-0">
      {label}
      <span className={on ? 'font-semibold opacity-70' : 'font-semibold text-muted-foreground'}>{count}</span>
    </Button>
  )
  return (
    <div role="group" aria-label="Show updates by type" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 md:flex-wrap md:overflow-visible">
      {pill('All', total, picked.length === 0, onClear)}
      {kinds.map((kind) => pill(FILTER_LABELS[kind], counts[kind], picked.includes(kind), () => onToggle(kind)))}
    </div>
  )
}
`,er=`import { CircleCheck, FilePlus, MessageSquare, RefreshCw, Sparkles, Star, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths, organizationPath } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import type { HomeUpdate, HomeUpdateKind } from '@/domain/home'
import { pendingFeedback } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData, Resource } from '@/domain/types'
import { formatDate } from '@/lib/format'

export const UPDATE_ICONS: Record<HomeUpdateKind, LucideIcon> = {
  feedback_impact: Sparkles,
  new_resource: FilePlus,
  resource_update: RefreshCw,
  feedback: MessageSquare,
  completed: CircleCheck,
}

const KIND_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Provider responded to your feedback',
  new_resource: 'New resource',
  resource_update: 'Resource update',
  feedback: 'Feedback received',
  completed: 'Completed',
}

/** How many show at first, and the most "Show more" reaches: Home is not an endless feed (user request). */
const FIRST = 8
const MOST = 20

interface UpdatesFeedProps {
  data: DemoData
  cpId: CommunityPartnerId
  updates: HomeUpdate[]
  filtered?: boolean
}

/** Home's "Updates": relevant news from the partner's network, newest first. */
export function UpdatesFeed({ data, cpId, updates, filtered = false }: UpdatesFeedProps) {
  const [shown, setShown] = useState(FIRST)
  const pendingIds = new Set(pendingFeedback(data, cpId).map((i) => i.resource_id))
  if (!updates.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>{filtered ? 'No updates of this type' : 'No updates yet'}</EmptyTitle>
          <EmptyDescription>
            {filtered
              ? 'Pick another type, or show all updates.'
              : 'Link with organizations and save resources to hear about new resources, updates and feedback.'}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  const visible = updates.slice(0, Math.min(shown, MOST))
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col divide-y">
        {visible.map((u) => {
          const org = data.providers.find((p) => p.id === u.organizationId) ?? data.communityPartners.find((c) => c.id === u.organizationId)
          const resource = data.resources.find((r) => r.id === u.resourceId)
          if (!org || !resource) return null
          const Icon = UPDATE_ICONS[u.kind]
          const orgLink = (
            <Link to={organizationPath('community-partner', org.id)} className="hover:underline">
              {org.name}
            </Link>
          )
          const resourceLink = (
            <Link to={explorePaths.resource(resource.id)} className="underline underline-offset-4">
              {resource.name}
            </Link>
          )
          // What the partner said about this resource, for "You asked" and the feedback quote.
          const ownFeedback = data.feedback.find((f) => f.community_partner_id === cpId && f.resource_id === resource.id)
          const theirFeedback = data.feedback.find((f) => \`fb-\${f.id}\` === u.id)
          const pending = u.kind === 'resource_update' && pendingIds.has(resource.id)

          return (
            <li key={u.id} className="flex items-start gap-3 py-5 first:pt-0 md:gap-4">
              <OrgAvatarLink organization={org} className="size-8 md:size-10" />
              <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:items-start md:gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <Icon className="size-4" aria-hidden />
                      {KIND_LABELS[u.kind]}
                    </span>
                    <span>{formatDate(u.on)}</span>
                  </p>
                  <p className="font-heading leading-snug font-semibold md:text-lg">{sentence(u, orgLink, resourceLink)}</p>

                  {u.update && (
                    <p className="border-l-4 pl-3.5 text-muted-foreground">
                      <span className="font-medium text-foreground">{u.update.title}.</span> {u.update.summary}
                    </p>
                  )}
                  {u.kind === 'feedback_impact' && ownFeedback?.suggested_change && (
                    <p className="rounded-xl bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
                      <b className="font-semibold text-foreground">You asked</b> on {formatDate(ownFeedback.submitted_on)} ({ownFeedback.suggested_change})
                      {ownFeedback.suggested_change_comment && <>: “{ownFeedback.suggested_change_comment}”</>}
                    </p>
                  )}
                  {u.kind === 'feedback' && theirFeedback && (
                    <>
                      {(theirFeedback.goal_helpfulness_comment ?? theirFeedback.recommend_reason) && (
                        <p className="border-l-4 pl-3.5 text-muted-foreground">
                          “{theirFeedback.goal_helpfulness_comment ?? theirFeedback.recommend_reason}”
                        </p>
                      )}
                      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        {u.rating && (
                          <span className="inline-flex items-center gap-1.5">
                            <Star className="size-4 fill-current text-foreground" aria-hidden />
                            Experience {u.rating} out of 5
                          </span>
                        )}
                        {theirFeedback.would_recommend === 'Yes' && <span>Would recommend</span>}
                      </p>
                    </>
                  )}
                  {u.kind === 'new_resource' && <NewResourceBox resource={resource} />}
                  {pending && <p className="text-sm text-muted-foreground">You completed this resource and feedback is still pending.</p>}
                </div>
                <div className="shrink-0">
                  {pending ? (
                    <Button asChild>
                      <Link to={myResourcesPaths.pendingReview(resource.id)}>
                        Give feedback<span className="sr-only"> on {resource.name}</span>
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline">
                      <Link to={explorePaths.resource(resource.id)}>
                        {ACTION_LABELS[u.kind]}
                        <span className="sr-only"> for {resource.name}</span>
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      {shown < MOST && updates.length > shown && (
        <Button variant="outline" className="self-center" onClick={() => setShown(MOST)}>
          Show more
        </Button>
      )}
    </div>
  )
}

const ACTION_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Changelog',
  resource_update: 'Changelog',
  feedback: 'All feedback',
  new_resource: 'View resource',
  completed: 'View resource',
}

function sentence(u: HomeUpdate, org: ReactNode, resource: ReactNode): ReactNode {
  switch (u.kind) {
    case 'new_resource':
      return <>{org} posted a new resource: {resource}</>
    case 'feedback_impact':
      return <>{org} changed {resource}</>
    case 'resource_update':
      return <>{org} updated {resource}</>
    case 'feedback':
      return <>{org} shared feedback on {resource}</>
    case 'completed':
      return <>{org} completed using {resource}</>
  }
}

/** A new resource in the feed: a small card with its category and the start of its description. */
export function NewResourceBox({ resource }: { resource: Resource }) {
  return <ResourceCard size="sm" resource={resource} to={explorePaths.resource(resource.id)} tags description />
}
`,tr=`import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { isFocusedFlow } from '@/app/paths'
import { useRecordVisit } from '@/app/visit-history'
import { TopNav } from './top-nav'

/**
 * Responsive frame for every screen: the top navigation (except in the full-screen flows), then the page.
 * No sidebar and no bottom tab bar. Demo controls are in the Profile menu.
 */
export function AppShell() {
  useRecordVisit()
  useScrollToTop()
  // Full-screen flows (Help me find a resource, Give feedback) have no top navigation (user decision).
  const focused = isFocusedFlow(useLocation().pathname)
  return (
    <div className="flex min-h-svh flex-col">
      {!focused && <TopNav />}
      <main className="mx-auto flex w-full max-w-page flex-1 flex-col gap-6 px-4 pt-6 pb-10 md:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

/**
 * A new page opens at the top. Back and Forward (POP) are left to the browser, and changes
 * within a page (filters, answers) keep their place.
 */
function useScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const last = useRef(pathname)
  useLayoutEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    if (navigationType !== 'POP') window.scrollTo({ top: 0 })
  }, [pathname, navigationType])
}
`,nr=`import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { usePreviousVisit } from '@/app/visit-history'

export interface Crumb {
  label: string
  to: string
}

interface BackLinkProps {
  /** Ancestors then the current screen, as \`screenCrumbs\` returns them. The parent is the fallback target. */
  items: Crumb[]
}

/**
 * An arrow and a link back to the page the user was on, named after it (user decision: no breadcrumbs).
 * With no earlier page in this tab (a shared link, a new tab), it goes to the parent screen instead.
 */
export function BackLink({ items }: BackLinkProps) {
  const navigate = useNavigate()
  const previous = usePreviousVisit()
  const target = previous ?? items.at(-2)
  if (!target) return null
  return (
    <Link
      to={target.to}
      onClick={(e) => {
        // A real history step when it is the previous entry, so the browser's back and forward stay in step.
        if (!previous?.direct || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(-1)
      }}
      className="-ml-1 flex w-fit items-center gap-1.5 rounded-md px-1 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ArrowLeft className="size-4" aria-hidden />
      <span>
        <span className="sr-only">Back to </span>
        {target.label}
      </span>
    </Link>
  )
}
`,rr=`import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export function initials(name: string) {
  return name
    .split(/\\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

interface OrgAvatarProps {
  name: string
  logoUrl?: string
  className?: string
}

/** An organization's logo, falling back to its initials. */
export function OrgAvatar({ name, logoUrl, className }: OrgAvatarProps) {
  return (
    <Avatar className={cn('rounded-md after:rounded-md', className)}>
      {logoUrl && <AvatarImage src={logoUrl} alt="" className="rounded-md" />}
      <AvatarFallback className="rounded-md text-xs">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}
`,ir=`import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  description?: string
  /** Page-level actions; they wrap below the title on phones. */
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">{title}</h1>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  )
}
`,ar=`import { ChevronDown, RotateCcw, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS, homePath } from '@/app/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import type { AccountType } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { OrgAvatar } from './org-avatar'

interface ProfileMenuProps {
  /** Where the profile screen is. */
  profilePath: string
  /** True when the current screen is inside Profile; underlines the desktop trigger. */
  active?: boolean
  /** \`text\` is the desktop "Profile" link; \`avatar\` is the phone and tablet button. */
  variant?: 'text' | 'avatar'
}

/**
 * The Profile item in the top navigation, as a dropdown.
 * It links to the profile and holds the demo controls: view the app as a
 * Community Partner or a Provider, and restart the demo.
 */
export function ProfileMenu({ profilePath, active = false, variant = 'text' }: ProfileMenuProps) {
  const navigate = useNavigate()
  const accountType = useDemoStore((s) => s.session.accountType)
  const switchAccount = useDemoStore((s) => s.switchAccount)
  const restartDemo = useDemoStore((s) => s.restartDemo)
  const accounts = useDemoStore(
    useShallow((s) => ({
      'community-partner': s.data.communityPartners.find((o) => o.id === s.session.communityPartnerId),
      provider: s.data.providers.find((o) => o.id === s.session.providerId),
    })),
  )
  const current = accounts[accountType]

  const viewAs = (value: string) => {
    const type = value as AccountType
    if (type === accountType) return
    switchAccount(type)
    navigate(homePath(type))
  }

  /** Restores the seed data straight away, with no confirmation or message, and goes home. */
  const restart = () => {
    restartDemo()
    navigate(homePath(useDemoStore.getState().session.accountType))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === 'text' ? (
          <button
            type="button"
            data-active={active || undefined}
            className={cn(
              navigationMenuTriggerStyle(),
              'gap-1 px-3 decoration-2 underline-offset-8 data-active:font-semibold data-active:underline',
            )}
          >
            Profile
            <ChevronDown className="size-3 text-muted-foreground" aria-hidden />
          </button>
        ) : (
          <Button variant="ghost" size="icon" aria-label="Profile">
            <OrgAvatar name={current?.name ?? ''} logoUrl={current?.logo_url} className="size-7" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center gap-2 font-normal">
          <OrgAvatar name={current?.name ?? ''} logoUrl={current?.logo_url} className="size-8" />
          <span className="grid min-w-0 leading-tight">
            <span className="truncate font-medium text-foreground">{current?.name}</span>
            <span className="truncate text-xs text-muted-foreground">{ACCOUNT_TYPE_LABELS[accountType]}</span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link to={profilePath}>
            <UserRound />
            View profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">Demo: view the app as</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={accountType} onValueChange={viewAs}>
          {(Object.keys(ACCOUNT_TYPE_LABELS) as AccountType[]).map((type) => (
            <DropdownMenuRadioItem key={type} value={type}>
              <span className="grid min-w-0 leading-tight">
                <span className="truncate">{ACCOUNT_TYPE_LABELS[type]}</span>
                <span className="truncate text-xs text-muted-foreground">{accounts[type]?.name}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={restart}>
          <RotateCcw />
          Restart demo
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`,or=`import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/ui/item'

export interface ScreenLink {
  to: string
  title: string
  description?: string
}

export interface ScreenLinkGroup {
  heading: string
  links: ScreenLink[]
  /** Shown when \`links\` is empty. */
  emptyText?: string
}

/** Links to the screens below this one, as full-width rows that work on every size. */
export function ScreenLinks({ groups }: { groups: ScreenLinkGroup[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={group.heading} className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted-foreground">{group.heading}</h2>
          {group.links.length === 0 ? (
            <p className="text-sm text-muted-foreground">{group.emptyText ?? 'Nothing here yet.'}</p>
          ) : (
            <ItemGroup className="gap-2">
              {group.links.map((link) => (
                <Item key={link.to} variant="outline" asChild>
                  <Link to={link.to}>
                    <ItemContent>
                      <ItemTitle>{link.title}</ItemTitle>
                      {link.description && <ItemDescription>{link.description}</ItemDescription>}
                    </ItemContent>
                    <ItemActions>
                      <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                    </ItemActions>
                  </Link>
                </Item>
              ))}
            </ItemGroup>
          )}
        </section>
      ))}
    </div>
  )
}
`,sr=`import { Search } from 'lucide-react'
import { useState, type ComponentProps, type FocusEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { explorePaths } from '@/app/paths'
import { FindPrompt } from '@/components/find/find-prompt'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { exploreSearch, readFilters } from '@/domain/explore'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * The search field from the top navigation wireframe. For Community Partners,
 * submitting opens Explore's Browse tab with the search (keeping any other filters
 * when already on Explore). Providers have no Explore yet, so it does nothing for them.
 * While it has focus, a panel below offers Help me find a resource (user decision).
 */
export function SearchField({
  className,
  onSearch,
  ...props
}: ComponentProps<typeof InputGroupInput> & { onSearch?: () => void }) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  // Searching on Resources keeps its filters; anywhere else it starts afresh.
  const onResources = pathname === explorePaths.resources
  const current = onResources ? readFilters(params) : undefined
  const [open, setOpen] = useState(false)
  // The panel stays while focus is anywhere in the field or the panel.
  const leave = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div
      className={cn('relative w-full', className)}
      onFocus={() => setOpen(true)}
      onBlur={leave}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          if (accountType !== 'community-partner') return
          const query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
          navigate({
            pathname: explorePaths.resources,
            search: exploreSearch('browse', { ...current, query }),
          })
          onSearch?.()
        }}
      >
        <InputGroup>
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            key={current?.query ?? ''}
            name="q"
            type="search"
            placeholder={accountType === 'community-partner' ? 'Search resources' : 'Search'}
            aria-label="Search resources"
            defaultValue={current?.query ?? ''}
            {...props}
          />
        </InputGroup>
      </form>
      {open && accountType === 'community-partner' && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1">
          <FindPrompt
            onNavigate={() => {
              setOpen(false)
              onSearch?.()
            }}
          />
        </div>
      )}
    </div>
  )
}
`,cr=`import { Link2, Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, matchPath, useLocation } from 'react-router'
import { homePath, NAVIGATION, navPath, type NavItem } from '@/app/navigation'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { ProfileMenu } from './profile-menu'
import { SearchField } from './search-field'

/**
 * The product's top navigation, from the low-fi wireframe.
 * Desktop: logo, Home, Explore (and Resources for Community Partners), search, then My Resources, My Network and Profile.
 * Tablet: logo, centered search, Profile and a menu button.
 * Phone: logo mark, Explore, My Resources, Profile and a menu button; search is in the menu.
 * On tablet and phone every link is also in the menu Sheet. Profile is always a dropdown (ProfileMenu).
 */
export function TopNav() {
  const accountType = useDemoStore((s) => s.session.accountType)
  const items = NAVIGATION[accountType].filter((item) => !item.menu)
  const profile = NAVIGATION[accountType].find((item) => item.menu)
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  // Active only on the section's own screen, not on its sub pages (user decision).
  const isActive = (item: NavItem) =>
    [item.path, ...(item.sameScreen ?? [])].some(
      (path) => matchPath({ path: \`/\${accountType}/\${path}\`, end: true }, pathname) !== null,
    )

  const linkGroup = (label: string, groupItems: NavItem[]) => (
    <NavigationMenu viewport={false} aria-label={label}>
      <NavigationMenuList className="gap-1">
        {groupItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <NavigationMenuLink
                asChild
                active={isActive(item)}
                className="px-3 font-medium decoration-2 underline-offset-8 data-active:bg-transparent data-active:font-semibold data-active:underline data-active:hover:bg-muted"
              >
                <Link to={navPath(accountType, item)} aria-current={isActive(item) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
      </NavigationMenuList>
    </NavigationMenu>
  )

  return (
    // The dark theme tokens apply inside the header only, giving it the dark style (user decision).
    <header className="dark sticky top-0 z-30 bg-card text-foreground">
      <div className="flex h-16 items-center gap-2 px-4 md:gap-4 md:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-6 md:flex-1 md:basis-0">
          <Link
            to={homePath(accountType)}
            aria-label="The Link, home"
            className="flex shrink-0 items-center gap-2 rounded-md font-heading font-semibold"
          >
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Link2 className="size-4" aria-hidden />
            </span>
            <span className="hidden md:inline">The Link</span>
          </Link>
          <div className="hidden lg:block">{linkGroup('Main', items.filter((item) => item.group === 'start'))}</div>
        </div>


        {/* Center column: on tablet and desktop the two sides share the leftover width equally, so search stays centered. */}
        <SearchField className="hidden min-w-0 max-w-md md:block" />

        <div className="ml-auto flex items-center gap-1 md:ml-0 md:flex-1 md:basis-0 md:justify-end">
          {/* Phone */}
          <div className="md:hidden">
            {linkGroup('Main', items.filter((item) => item.phone))}
          </div>
          {/* Desktop */}
          <div className="hidden items-center gap-1 lg:flex">
            {linkGroup('Your organization', items.filter((item) => item.group === 'end'))}
            {profile && <ProfileMenu profilePath={navPath(accountType, profile)} active={isActive(profile)} />}
          </div>
          {/* Phone and tablet */}
          <div className="flex items-center lg:hidden">
            {profile && <ProfileMenu profilePath={navPath(accountType, profile)} variant="avatar" />}
            <Button variant="ghost" size="icon-lg" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="size-6" />
            </Button>
          </div>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        {/* Opening the menu doesn't focus search, which would bring up the phone keyboard (user decision). */}
        <SheetContent side="right" className="lg:hidden" onOpenAutoFocus={(e) => e.preventDefault()}>
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription className="sr-only">Search and main navigation</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <SearchField className="md:hidden" onSearch={() => setMenuOpen(false)} />
            <nav aria-label="Main">
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={navPath(accountType, item)}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted',
                        isActive(item) && 'bg-muted font-semibold',
                      )}
                      aria-current={isActive(item) ? 'page' : undefined}
                    >
                      <item.icon className="size-5 text-muted-foreground" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
`,lr=`import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ListNameDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  /** The name to start from, when renaming. */
  initialName?: string
  submitLabel: string
  onSubmit: (name: string) => void
}

/** Ask for a list name: creating a list, or renaming one. */
export function ListNameDialog({ open, onOpenChange, ...form }: ListNameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {/* Remounts each time the dialog opens, so the field starts fresh. */}
        {open && <NameForm {...form} onCancel={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  )
}

function NameForm({
  title,
  description,
  initialName = '',
  submitLabel,
  onSubmit,
  onCancel,
}: Omit<ListNameDialogProps, 'open' | 'onOpenChange'> & { onCancel: () => void }) {
  const [name, setName] = useState(initialName)
  const id = useId()
  const trimmed = name.trim()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!trimmed) return
    onSubmit(trimmed)
    onCancel()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>List name</Label>
        <Input
          id={id}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="For example, Fall outreach"
          autoComplete="off"
        />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!trimmed || trimmed === initialName}>
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
`,ur=`import { ArrowRight, ListFilter, MessageSquareWarning, MoreHorizontal, Pencil, Search, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type List } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'
import { SavedResourcesTable } from './saved-resources-table'

/** The selected list: rename/delete and filters, pending feedback, and resources grouped by status. */
export function ListPanel({ list, rows }: { list: List; rows: SavedRow[] }) {
  const [tags, setTags] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const allTags = useMemo(() => [...new Set(rows.flatMap((r) => r.resource.tags))].sort(), [rows])
  const q = query.trim().toLowerCase()
  const filtering = tags.length > 0 || q.length > 0
  const filtered = rows.filter(
    (r) =>
      (!tags.length || r.resource.tags.some((t) => tags.includes(t))) &&
      (!q || \`\${r.resource.name} \${r.providerName}\`.toLowerCase().includes(q)),
  )
  const pending = rows.filter((r) => r.pendingFeedback)
  const groups = STATUSES.map((status) => ({ status, rows: filtered.filter((r) => r.item.status === status) }))
  const firstOpen = groups.find((g) => g.rows.length)?.status
  const clear = () => {
    setTags([])
    setQuery('')
  }

  return (
    <section className="min-w-0" aria-labelledby="list-name">
      <Card className="min-w-0">
        {/* pb-4: shadcn Card drops its bottom padding when any card inside has a footer. */}
        <CardContent className="flex flex-col gap-8 pb-4">
          {/* The list's name, filter and search sit inside its card (user decision). */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-1">
              <h2 id="list-name" className="truncate font-heading text-xl font-semibold tracking-tight">
                {list.name}
              </h2>
              <ListActions list={list} count={rows.length} />
            </div>
            <div className="flex flex-wrap gap-2">
              <TagFilter allTags={allTags} selected={tags} onChange={setTags} />
              <InputGroup className="w-full sm:w-56">
                <InputGroupAddon>
                  <Search aria-hidden />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  placeholder="Search this list"
                  aria-label={\`Search \${list.name}\`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </InputGroup>
            </div>
          </div>
          {pending.length > 0 && (
            <div className="flex flex-col gap-3 rounded-lg bg-muted p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm font-medium">
                <MessageSquareWarning className="size-4 shrink-0" aria-hidden />
                {pending.length === 1
                  ? '1 resource on this list is waiting for your feedback'
                  : \`\${pending.length} resources on this list are waiting for your feedback\`}
              </p>
              <Button asChild size="sm" className="w-fit">
                <Link to={myResourcesPaths.pendingReview(pending[0].resource.id)}>
                  Review {pending.length > 1 && \`(1 of \${pending.length})\`}
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          )}

          {rows.length === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>This list is empty</EmptyTitle>
                <EmptyDescription>
                  Save resources to it from <Link to={explorePaths.home}>Explore</Link> or a resource page.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <>
              {filtering && (
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  Showing {plural(filtered.length, 'resource')} of {rows.length}
                  {tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                  <Button variant="ghost" size="sm" onClick={clear}>
                    <X data-icon="inline-start" />
                    Clear filters
                  </Button>
                </div>
              )}

              <Accordion key={\`\${list.id}-\${firstOpen}\`} type="multiple" defaultValue={firstOpen ? [firstOpen] : []}>
                {groups.map((g) => (
                  <AccordionItem key={g.status} value={g.status}>
                    <AccordionTrigger className="text-base" disabled={!g.rows.length}>
                      {STATUS_LABELS[g.status]} ({g.rows.length})
                    </AccordionTrigger>
                    {/* h-auto: shadcn fixes the open height, which clips rows when a status or filter changes the group. */}
                    <AccordionContent className="h-auto pb-10">
                      <SavedResourcesTable rows={g.rows} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

function TagFilter({ allTags, selected, onChange }: { allTags: string[]; selected: string[]; onChange: (tags: string[]) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" disabled={!allTags.length}>
          <ListFilter data-icon="inline-start" />
          Filter by tags{selected.length > 0 && \` (\${selected.length})\`}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 w-60 overflow-y-auto">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Show resources with any of these tags</DropdownMenuLabel>
        {allTags.map((t) => (
          <DropdownMenuCheckboxItem
            key={t}
            checked={selected.includes(t)}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={(on) => onChange(on ? [...selected, t] : selected.filter((x) => x !== t))}
          >
            {t}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Rename or delete the list. Deleting asks first and says what happens (claude/lists.md). */
function ListActions({ list, count }: { list: List; count: number }) {
  const { renameList, deleteList } = useDemoStore(useShallow((s) => ({ renameList: s.renameList, deleteList: s.deleteList })))
  const navigate = useNavigate()
  const [renaming, setRenaming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={\`Actions for \${list.name}\`}>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onSelect={() => setRenaming(true)}>
            <Pencil />
            Rename list
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(true)}>
            <Trash2 />
            Delete list
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ListNameDialog
        open={renaming}
        onOpenChange={setRenaming}
        title="Rename list"
        initialName={list.name}
        submitLabel="Rename"
        onSubmit={(name) => renameList(list.id, name)}
      />

      <AlertDialog open={deleting} onOpenChange={setDeleting}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete “{list.name}”?</AlertDialogTitle>
            <AlertDialogDescription>
              {count
                ? \`Its \${plural(count, 'resource')} will be removed from My Resources. Your usage history and feedback are kept.\`
                : 'The list is empty.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                deleteList(list.id)
                navigate(myResourcesPaths.home, { replace: true })
              }}
            >
              Delete list
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
`,dr=`import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { List } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'
import { SideMenu, SideMenuPicker, type SideMenuItem } from './side-menu'

interface MyListsProps {
  lists: List[]
  counts: Map<string, number>
  selectedId?: string
}

export function useNewList() {
  const createList = useDemoStore((s) => s.createList)
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const dialog = (
    <ListNameDialog
      open={open}
      onOpenChange={setOpen}
      title="New list"
      description="Save resources to it from Explore or a resource page, or move them here from another list."
      submitLabel="Create list"
      onSubmit={(name) => navigate(myResourcesPaths.list(createList(name)))}
    />
  )
  return { open: () => setOpen(true), dialog }
}

/**
 * "My Lists": every list with its count, and New list. On Home it is a titled card with New list
 * in its header; beside the selected list (My Resources, desktop) the section heading names it,
 * so it drops its title and New list sits at the foot of the menu (user decision).
 */
export function MyLists({ lists, counts, selectedId, inSection = false, className }: MyListsProps & { inSection?: boolean; className?: string }) {
  const newList = useNewList()
  const newListButton = (
    <Button variant="outline" size="sm" onClick={newList.open} className={cn(inSection && 'mt-2 w-full')}>
      <Plus data-icon="inline-start" />
      New list
    </Button>
  )
  return (
    <Card size={inSection ? 'sm' : 'default'} className={className}>
      {!inSection && (
        <CardHeader>
          <CardTitle>
            <h2 className="font-heading text-lg font-semibold">My Lists</h2>
          </CardTitle>
          <CardAction>{newListButton}</CardAction>
        </CardHeader>
      )}
      <CardContent>
        <SideMenu label="My Lists" items={menuItems(lists, counts)} selectedId={selectedId} className={cn(!inSection && '-mx-2')} />
        {inSection && newListButton}
      </CardContent>
      {newList.dialog}
    </Card>
  )
}

/** The same lists as a dropdown, for phones and tablets. */
export function MyListsPicker({ lists, counts, selectedId, className }: MyListsProps & { className?: string }) {
  const navigate = useNavigate()
  return (
    <SideMenuPicker
      label="Choose a list"
      items={menuItems(lists, counts)}
      selectedId={selectedId}
      onSelect={(id) => navigate(myResourcesPaths.list(id))}
      className={className}
    />
  )
}

const menuItems = (lists: List[], counts: Map<string, number>): SideMenuItem[] =>
  lists.map((l) => ({ id: l.id, label: l.name, count: counts.get(l.id) ?? 0, to: myResourcesPaths.list(l.id) }))
`,fr=`import { MessageSquareText } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { StarRating } from '@/components/resource/star-rating'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { FEEDBACK_STEP_LABELS, feedbackStoppedAt } from '@/domain/feedback-flow'
import type { ReviewRow } from '@/domain/selectors'
import type { Feedback } from '@/domain/types'
import { formatDate } from '@/lib/format'
import { SideMenu, SideMenuPicker } from './side-menu'

/** What the partner said about using it: their stars, or why they didn't use it. */
function Outcome({ feedback: f }: { feedback: Feedback }) {
  if (f.used === 'Not yet') return <span className="text-muted-foreground">Haven’t used it yet</span>
  if (f.used === 'No') return <span>Didn’t use it{f.not_used_reason && \`: \${f.not_used_reason}\`}</span>
  return f.experience_rating !== null ? (
    <StarRating value={f.experience_rating} size="sm" />
  ) : (
    <span className="text-muted-foreground">Not rated yet</span>
  )
}

type ReviewView = 'completed' | 'in-progress' | 'top' | 'low'

const VIEWS: {
  id: ReviewView
  label: string
  description: string
  empty: string
  match: (r: ReviewRow) => boolean
}[] = [
  {
    id: 'in-progress',
    label: 'In progress',
    description: 'Reviews you left part-way. They’re published as they are; finish them any time.',
    empty: 'Nothing in progress. Reviews you leave part-way show here.',
    match: (r) => !r.complete,
  },
  {
    id: 'completed',
    label: 'Completed',
    description: 'Reviews you finished.',
    empty: 'Reviews you finish will show here.',
    match: (r) => r.complete,
  },
  {
    id: 'top',
    label: 'Top rated',
    description: 'Resources you gave 4 or 5 stars.',
    empty: 'No 4 or 5 star reviews yet.',
    match: (r) => (r.feedback.experience_rating ?? 0) >= 4,
  },
  {
    id: 'low',
    label: 'Bottom rated',
    description: 'Resources you gave 1 or 2 stars.',
    empty: 'No 1 or 2 star reviews.',
    match: (r) => r.feedback.experience_rating !== null && r.feedback.experience_rating <= 2,
  },
]

/**
 * My reviews (user decision): every review the partner has given, laid out like My Lists: a
 * menu of views on the left (a dropdown on phones and tablets) beside a table. Views: In progress
 * (published part-way from the flow's Exit), Completed, Top rated (4–5 stars) and Bottom rated
 * (1–2 stars). The view lives in the URL (?reviews=). Each row opens the flow to edit or finish.
 */
export function MyReviews({ rows }: { rows: ReviewRow[] }) {
  const [params, setParams] = useSearchParams()
  const fallback: ReviewView = rows.some((r) => !r.complete) ? 'in-progress' : 'completed'
  const view = VIEWS.find((v) => v.id === params.get('reviews')) ?? VIEWS.find((v) => v.id === fallback)!
  const items = VIEWS.map((v) => ({ id: v.id, label: v.label, count: rows.filter(v.match).length }))
  const pick = (id: string) =>
    setParams(
      (p) => {
        p.set('reviews', id)
        return p
      },
      { replace: true, preventScrollReset: true },
    )
  const shown = rows.filter(view.match)

  return (
    <section aria-labelledby="my-reviews" className="grid items-start gap-6 lg:grid-cols-12">
      <Card size="sm" className="hidden lg:col-span-3 lg:flex">
        <CardContent>
          <SideMenu label="My reviews" items={items} selectedId={view.id} onSelect={pick} />
        </CardContent>
      </Card>

      <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">
        {/* Phones and tablets: the same views as a dropdown, as My Lists does. */}
        <SideMenuPicker label="Choose a view" items={items} selectedId={view.id} onSelect={pick} className="lg:hidden" />
        {/* The view's name sits inside its card, styled like the selected list's (user decision). */}
        <Card className="min-w-0">
          <CardContent className="flex flex-col gap-4">
            <h3 id="my-reviews-view" className="truncate font-heading text-xl font-semibold tracking-tight">
              {view.label}
            </h3>
            <p className="text-sm text-muted-foreground">{view.description}</p>
            <ReviewsTable
              rows={shown}
              empty={view.empty}
              dateLabel={view.id === 'completed' ? 'Shared' : view.id === 'in-progress' ? 'Last saved' : 'Date'}
            />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function ReviewsTable({ rows, empty, dateLabel }: { rows: ReviewRow[]; empty: string; dateLabel: string }) {
  if (!rows.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquareText />
          </EmptyMedia>
          <EmptyTitle>No reviews here</EmptyTitle>
          <EmptyDescription>{empty}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  const progress = (r: ReviewRow) => {
    const stopped = feedbackStoppedAt(r.feedback)
    return stopped ? \`Next: \${FEEDBACK_STEP_LABELS[stopped]}\` : undefined
  }
  const action = (r: ReviewRow) => (
    <Button asChild variant="outline" size="sm">
      <Link to={myResourcesPaths.review(r.resource.id)}>
        {r.complete ? 'Edit' : 'Finish review'}
        <span className="sr-only">, {r.resource.name}</span>
      </Link>
    </Button>
  )
  return (
    <>
      <Table className="hidden md:table">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Your review</TableHead>
            <TableHead>{dateLabel}</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.feedback.id}>
              <TableCell className="max-w-56 font-medium whitespace-normal">
                <Link to={explorePaths.resource(r.resource.id)} className="hover:underline">
                  {r.resource.name}
                </Link>
              </TableCell>
              <TableCell className="max-w-40 whitespace-normal text-muted-foreground">{r.providerName}</TableCell>
              <TableCell className="max-w-64 whitespace-normal">
                <Outcome feedback={r.feedback} />
                {progress(r) && <span className="block text-xs text-muted-foreground">{progress(r)}</span>}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">{formatDate(r.feedback.submitted_on)}</TableCell>
              <TableCell className="text-right">{action(r)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ul className="flex flex-col divide-y md:hidden">
        {rows.map((r) => (
          <li key={r.feedback.id} className="flex flex-col gap-2 py-3 first:pt-0">
            <div className="flex min-w-0 flex-col gap-0.5">
              <Link to={explorePaths.resource(r.resource.id)} className="text-sm font-medium hover:underline">
                {r.resource.name}
              </Link>
              <span className="text-xs text-muted-foreground">
                {r.providerName} · {formatDate(r.feedback.submitted_on)}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <div className="flex flex-col gap-0.5">
                <Outcome feedback={r.feedback} />
                {progress(r) && <span className="text-xs text-muted-foreground">{progress(r)}</span>}
              </div>
              {action(r)}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
`,pr=`import { StarRating } from '@/components/resource/star-rating'

interface RatingSummaryProps {
  rating: { average: number | null; count: number }
  ownRating: number | null
}

/** The average rating from all partners, with this organization's own rating under it. */
export function RatingSummary({ rating, ownRating }: RatingSummaryProps) {
  return (
    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        {rating.average === null ? (
          'No ratings yet'
        ) : (
          <>
            <StarRating value={rating.average} size="sm" />
            <span className="whitespace-nowrap">
              {rating.average.toFixed(1)} ({rating.count})<span className="sr-only"> average from {rating.count} ratings</span>
            </span>
          </>
        )}
      </span>
      <span className="whitespace-nowrap">You: {ownRating === null ? 'not rated' : \`\${ownRating} out of 5\`}</span>
    </div>
  )
}
`,mr=`import { BookmarkX, ExternalLink, FolderInput, MessageSquarePlus, MoreHorizontal, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { SavedRow } from '@/domain/selectors'
import { useDemoStore } from '@/store/demo-store'
import { ListNameDialog } from './list-name-dialog'

/** View, review, move to another list, or remove a saved resource (claude/lists.md, My Resources). */
export function SavedResourceActions({ row }: { row: SavedRow }) {
  const { resource, list } = row
  const communityPartnerId = useDemoStore((s) => s.session.communityPartnerId)
  const lists = useDemoStore(useShallow((s) => s.data.lists.filter((l) => l.community_partner_id === communityPartnerId)))
  const { saveToList, saveToNewList, removeFromList } = useDemoStore(
    useShallow((s) => ({ saveToList: s.saveToList, saveToNewList: s.saveToNewList, removeFromList: s.removeFromList })),
  )
  const [newListOpen, setNewListOpen] = useState(false)
  const reviewPath = row.pendingFeedback ? myResourcesPaths.pendingReview(resource.id) : myResourcesPaths.review(resource.id)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={\`More actions for \${resource.name}\`}>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuItem asChild>
            <Link to={explorePaths.resource(resource.id)}>
              <ExternalLink />
              View resource
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to={reviewPath}>
              <MessageSquarePlus />
              {row.pendingFeedback ? 'Give feedback (pending)' : 'Review'}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <FolderInput />
              Move to another list
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-60">
              <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                Moving resets the status to Want to use.
              </DropdownMenuLabel>
              <DropdownMenuRadioGroup value={list.id} onValueChange={(listId) => listId !== list.id && saveToList(resource.id, listId)}>
                {lists.map((l) => (
                  <DropdownMenuRadioItem key={l.id} value={l.id}>
                    {l.name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => setNewListOpen(true)}>
                <Plus />
                New list…
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => removeFromList(resource.id)}>
            <BookmarkX />
            Remove from My Resources
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ListNameDialog
        open={newListOpen}
        onOpenChange={setNewListOpen}
        title="New list"
        description={\`\${resource.name} will move from \${list.name} to the new list, with the status Want to use.\`}
        submitLabel="Create and move"
        onSubmit={(name) => saveToNewList(resource.id, name)}
      />
    </>
  )
}
`,hr=`import { MessageSquarePlus } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import { Button } from '@/components/ui/button'
import type { SavedRow } from '@/domain/selectors'

/** A saved resource on My Resources: a small card with its list, its status and a Review link. */
export function SavedResourceCard({ row }: { row: SavedRow }) {
  const { resource } = row
  return (
    <ResourceCard
      size="sm"
      resource={resource}
      to={explorePaths.resource(resource.id)}
      provider={{ id: resource.provider_id, name: row.providerName }}
      tags
      save="icon"
      status
      tray={
        <>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link to={row.pendingFeedback ? myResourcesPaths.pendingReview(resource.id) : myResourcesPaths.review(resource.id)}>
              <MessageSquarePlus data-icon="inline-start" />
              Review
            </Link>
          </Button>
        </>
      }
    />
  )
}
`,gr=`import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { SavedRow } from '@/domain/selectors'
import { RatingSummary } from './rating-summary'
import { SavedResourceActions } from './saved-resource-actions'
import { StatusSelect } from './status-select'

const MAX_TAGS = 2

function Tags({ tags }: { tags: string[] }) {
  const rest = tags.length - MAX_TAGS
  return (
    <div className="flex flex-wrap gap-1">
      {tags.slice(0, MAX_TAGS).map((t) => (
        <Badge key={t} variant="outline">
          {t}
        </Badge>
      ))}
      {rest > 0 && <Badge variant="outline">+{rest}</Badge>}
    </div>
  )
}

const resourcePath = (row: SavedRow) => explorePaths.resource(row.resource.id)

/**
 * Saved resources as a table (tablet and desktop) or stacked rows (phone).
 * Columns follow the My Resources wireframe: name, provider, category, tags,
 * rating, actions. Status is changed in the actions column.
 */
export function SavedResourcesTable({ rows, showList = false }: { rows: SavedRow[]; showList?: boolean }) {
  return (
    <>
      <Table className="hidden md:table">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            {showList && <TableHead>List</TableHead>}
            <TableHead>Category</TableHead>
            <TableHead className="hidden lg:table-cell">Tags</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.item.id}>
              <TableCell className="max-w-56 font-medium whitespace-normal">
                <Link to={resourcePath(row)} className="hover:underline">
                  {row.resource.name}
                </Link>
              </TableCell>
              <TableCell className="max-w-40 whitespace-normal text-muted-foreground">{row.providerName}</TableCell>
              {showList && <TableCell className="max-w-40 whitespace-normal">{row.list.name}</TableCell>}
              <TableCell className="max-w-40 whitespace-normal">
                {row.resource.category}
                <span className="block text-xs text-muted-foreground">{row.resource.subcategory}</span>
              </TableCell>
              <TableCell className="hidden max-w-48 whitespace-normal lg:table-cell">
                <Tags tags={row.resource.tags} />
              </TableCell>
              <TableCell>
                <RatingSummary rating={row.rating} ownRating={row.ownRating} />
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1">
                  <StatusSelect resourceId={row.resource.id} status={row.item.status} resourceName={row.resource.name} size="sm" className="w-36" />
                  <SavedResourceActions row={row} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ul className="flex flex-col divide-y md:hidden">
        {rows.map((row) => (
          <li key={row.item.id} className="flex flex-col gap-2 py-3 first:pt-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-col gap-0.5">
                <Link to={resourcePath(row)} className="text-sm font-medium hover:underline">
                  {row.resource.name}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {row.providerName} · {row.resource.category} / {row.resource.subcategory}
                  {showList && \` · \${row.list.name}\`}
                </span>
              </div>
              <SavedResourceActions row={row} />
            </div>
            <Tags tags={row.resource.tags} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <RatingSummary rating={row.rating} ownRating={row.ownRating} />
              <StatusSelect resourceId={row.resource.id} status={row.item.status} resourceName={row.resource.name} size="sm" className="w-40" />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
`,_r=`import { Link } from 'react-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export interface SideMenuItem {
  id: string
  label: string
  count: number
  /** A link (My Lists) or, without one, a button that calls \`onSelect\` (My reviews). */
  to?: string
}

interface SideMenuProps {
  label: string
  items: SideMenuItem[]
  selectedId?: string
  onSelect?: (id: string) => void
  className?: string
}

/** A menu of views, each with its count, as on My Lists and My reviews. The selected one is highlighted. */
export function SideMenu({ label, items, selectedId, onSelect, className }: SideMenuProps) {
  return (
    <nav aria-label={label}>
      <ul className={cn('flex flex-col', className)}>
        {items.map((item) => {
          const selected = item.id === selectedId
          const classes = cn(
            'flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
            selected && 'bg-muted font-semibold',
          )
          const content = (
            <>
              <span className="min-w-0 truncate">{item.label}</span>
              <span className="text-muted-foreground tabular-nums">{item.count}</span>
            </>
          )
          return (
            <li key={item.id}>
              {item.to ? (
                <Link to={item.to} aria-current={selected ? 'page' : undefined} className={classes}>
                  {content}
                </Link>
              ) : (
                <button type="button" onClick={() => onSelect?.(item.id)} aria-current={selected ? 'true' : undefined} className={classes}>
                  {content}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** The same menu as a dropdown, for phones and tablets. */
export function SideMenuPicker({
  label,
  items,
  selectedId,
  onSelect,
  className,
}: Omit<SideMenuProps, 'onSelect'> & { onSelect: (id: string) => void }) {
  return (
    <Select value={selectedId} onValueChange={onSelect}>
      <SelectTrigger className={cn('w-full', className)} aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.id} value={item.id}>
            {item.label} ({item.count})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
`,vr=`import { ArrowRight, PackageOpen } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import type { SavedRow } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type Status } from '@/domain/types'
import { cn } from '@/lib/utils'
import { SavedResourceCard } from './saved-resource-card'

type View = Status | 'pending'
const LATEST = 3

const label = (v: View) => (v === 'pending' ? 'Feedback pending' : STATUS_LABELS[v])

/**
 * The status totals across all lists, as cards. Choosing a card shows its most
 * recent resources below, with "View all" to the full status page.
 */
export function StatusOverview({ rows }: { rows: SavedRow[] }) {
  const [view, setView] = useState<View>('want_to_use')
  const inView = (v: View) => rows.filter((r) => (v === 'pending' ? r.pendingFeedback : r.item.status === v))
  const shown = inView(view)
    .slice()
    .sort((a, b) => b.item.status_changed_on.localeCompare(a.item.status_changed_on))
  const views: View[] = [...STATUSES, 'pending']

  return (
    <div className="flex flex-col gap-8">
      {/* The number leads each tile; on phones the fifth tile takes the full row instead of sitting alone. */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {views.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={view === v}
            onClick={() => setView(v)}
            className={cn(
              'flex flex-col-reverse gap-1 rounded-xl bg-card p-4 text-left ring-1 ring-foreground/10 transition-colors outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50',
              'last:col-span-2 md:last:col-span-1',
              view === v && 'ring-2 ring-foreground hover:bg-card',
            )}
          >
            <span className="text-sm font-medium">{label(v)}</span>
            <span className="font-heading text-3xl font-semibold tabular-nums">{inView(v).length}</span>
          </button>
        ))}
      </div>

      {/* The chosen status's latest resources, straight on the page: no card around the cards. */}
      <div className="flex flex-col gap-4">
        <div className="flex min-h-8 items-center justify-between gap-3">
          <h3 className="truncate font-heading text-xl font-semibold tracking-tight">{label(view)}</h3>
          {shown.length > 0 && (
            <Button asChild variant="outline" size="sm">
              <Link to={view === 'pending' ? myResourcesPaths.pending : myResourcesPaths.status(view)}>
                View all {shown.length}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          )}
        </div>
        {shown.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.slice(0, LATEST).map((row) => (
              <li key={row.item.id}>
                <SavedResourceCard row={row} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <PackageOpen />
              </EmptyMedia>
              <EmptyTitle>Nothing here</EmptyTitle>
              <EmptyDescription>
                {view === 'pending'
                  ? 'You’ve given feedback on everything you’ve completed.'
                  : \`None of your saved resources are “\${label(view)}”.\`}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  )
}
`,yr=`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { STATUSES, STATUS_LABELS, type ResourceId, type Status } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

interface StatusSelectProps {
  resourceId: ResourceId
  /** Without a status (the resource isn't saved yet) the select is disabled. */
  status?: Status
  /** Names the resource for screen readers when several selects share a page. */
  resourceName?: string
  size?: 'sm' | 'default'
  className?: string
}

/** Change a saved resource's status. Any status can be chosen at any time (claude/lists.md). */
export function StatusSelect({ resourceId, status, resourceName, size = 'default', className }: StatusSelectProps) {
  const setStatus = useDemoStore((s) => s.setStatus)
  return (
    <Select value={status ?? ''} disabled={!status} onValueChange={(value) => setStatus(resourceId, value as Status)}>
      <SelectTrigger size={size} className={className} aria-label={resourceName ? \`Status of \${resourceName}\` : 'Status'}>
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {STATUS_LABELS[s]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
`,br=`import { FilterGroup, FilterLink } from '@/components/filters/filter-group'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ORG_KIND_LABELS,
  networkSearch,
  toggleNetworkFilter,
  type NetworkFilterKey,
  type NetworkFilters,
  type NetworkOrg,
  type OrgKind,
} from '@/domain/network'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category } from '@/domain/types'

interface NetworkSidebarProps {
  /** Explore's view name when the filters are on Explore's Organizations tab. */
  view?: string
  filters: NetworkFilters
  /** The organizations on this tab, for the counts. */
  orgs: NetworkOrg[]
  states: string[]
  /** Inside the phone and tablet sheet: no cards, and picking something closes the sheet. */
  bare?: boolean
  onNavigate?: () => void
}

/**
 * My Network's filters, styled like Explore's (user decision): organization type first, then what
 * a Provider offers, who they serve and where they are. Every choice is a link, so it goes into history.
 */
export function NetworkSidebar({ view, filters, orgs, states, bare = false, onNavigate }: NetworkSidebarProps) {
  // On the page the groups are sections of one card, split by lines; in the sheet they are plain sections.
  const section = bare ? undefined : 'border-t pt-5 first:border-t-0 first:pt-0'
  const providers = orgs.filter((o) => o.kind === 'provider')

  const group = <V extends string>(
    title: string,
    key: NetworkFilterKey,
    values: readonly V[],
    count: (v: V) => number,
    label: (v: V) => string = (v) => v,
  ) => (
    <FilterGroup title={title} bare className={section}>
      {values.map((value) => (
        <li key={value}>
          <FilterLink
            to={{ search: networkSearch('all', { ...filters, ...toggleNetworkFilter(filters, key, value) }, view) }}
            selected={(filters[key] as string[]).includes(value)}
            check
            count={count(value)}
            onNavigate={onNavigate}
          >
            {label(value)}
          </FilterLink>
        </li>
      ))}
    </FilterGroup>
  )

  const groups = (
    <>
      {group<OrgKind>(
        'Organization type',
        'kinds',
        ['provider', 'community-partner'],
        (k) => orgs.filter((o) => o.kind === k).length,
        (k) => ORG_KIND_LABELS[k],
      )}
      {group<Category>('Resources they offer', 'categories', Object.keys(CATEGORIES) as Category[], (c) =>
        providers.filter((o) => o.categories.includes(c)).length,
      )}
      {group('Community goals they support', 'goals', COMMUNITY_GOALS, (g) => providers.filter((o) => o.goals.includes(g)).length)}
      {group('Who they serve', 'audiences', AUDIENCES, (a) => orgs.filter((o) => o.audiences.includes(a)).length)}
      {group('What they help with', 'barriers', BARRIERS, (b) => providers.filter((o) => o.barriers.includes(b)).length)}
      {group('State', 'states', states, (s) => orgs.filter((o) => o.state === s).length)}
    </>
  )

  if (bare) return <div className="flex flex-col gap-8">{groups}</div>
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Filters</h2>
        </CardTitle>
        <CardDescription>Choices in one group widen results. Different groups narrow them.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">{groups}</CardContent>
    </Card>
  )
}
`,xr=`import { MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { LinkButton } from '@/components/organization/link-button'
import { StarRating } from '@/components/resource/star-rating'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CategoryIcon } from '@/components/resource/category-icon'
import type { NetworkOrg } from '@/domain/network'
import type { AccountType } from '@/domain/types'
import { plural } from '@/lib/format'

interface OrgCardProps {
  org: NetworkOrg
  accountType: AccountType
  onLinkChange?: (org: NetworkOrg, linked: boolean) => void
  /** Why it's recommended, shown above the actions. */
  reason?: string
}

/**
 * An organization in My Network: who they are and where, what they offer (Providers) or who they
 * serve (Community Partners), links in common, and Link.
 */
export function OrgCard({ org, accountType, onLinkChange, reason }: OrgCardProps) {
  const isProvider = org.kind === 'provider'
  const tags = isProvider ? org.categories.slice(0, 3) : org.audiences.slice(0, 3)
  return (
    <Card className="h-full gap-4 p-4">
      <div className="flex items-start gap-3">
        <OrgAvatar name={org.name} logoUrl={org.logoUrl} className="size-12" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-xs font-medium text-muted-foreground">{isProvider ? 'Provider' : 'Community Partner'}</p>
          <h3 className="font-heading text-base leading-snug font-semibold">
            <Link to={organizationPath(accountType, org.id)} className="hover:underline">
              {org.name}
            </Link>
          </h3>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {org.city}, {org.state}
          </p>
        </div>
      </div>

      <p className="line-clamp-2 text-sm text-muted-foreground">{org.summary}</p>

      {tags.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground">{isProvider ? 'Offers' : 'Serves'}</p>
          <ul className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t}>
                <Badge variant="secondary">
                  {isProvider && <CategoryIcon category={t} />}
                  {t}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}

      {reason && (
        <p className="flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm leading-snug">
          <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            <b className="font-semibold">Why this?</b> {reason}
          </span>
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t pt-4">
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          {isProvider ? (
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span className="font-medium text-foreground">{plural(org.resources.length, 'resource')}</span>
              {org.rating.average !== null && (
                <>
                  ·
                  <StarRating value={org.rating.average} size="sm" />
                  <span className="font-medium text-foreground">{org.rating.average.toFixed(1)}</span>
                </>
              )}
            </span>
          ) : (
            <span>
              <span className="font-medium text-foreground">{org.partner?.organization_size}</span> staff
            </span>
          )}
          <span>{org.inCommon ? \`\${plural(org.inCommon, 'link')} in common\` : 'No links in common'}</span>
        </div>
        <LinkButton
          organizationId={org.id}
          organizationName={org.name}
          size="sm"
          onChange={(linked) => onLinkChange?.(org, linked)}
        />
      </div>
    </Card>
  )
}
`,Sr=`import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { LinkButton } from '@/components/organization/link-button'
import { StarRating } from '@/components/resource/star-rating'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CategoryIcon } from '@/components/resource/category-icon'
import type { NetworkOrg } from '@/domain/network'
import type { AccountType } from '@/domain/types'
import { plural } from '@/lib/format'

interface OrgResultProps {
  org: NetworkOrg
  accountType: AccountType
  onLinkChange?: (org: NetworkOrg, linked: boolean) => void
}

/**
 * An organization in a list of results, laid out like a resource result on Explore: logo, then who
 * they are, where, what they offer (Providers) or who they serve (Community Partners), then Link
 * with what they have and the links you share.
 */
export function OrgResult({ org, accountType, onLinkChange }: OrgResultProps) {
  const isProvider = org.kind === 'provider'
  const tags = isProvider ? org.categories.slice(0, 3) : org.audiences.slice(0, 3)
  return (
    <Card className="flex-col gap-4 p-4 sm:flex-row sm:gap-5">
      <OrgAvatar name={org.name} logoUrl={org.logoUrl} className="size-16 shrink-0 self-start sm:size-24" />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-muted-foreground">{isProvider ? 'Provider' : 'Community Partner'}</p>
          <h3 className="font-heading text-lg leading-snug font-semibold">
            <Link to={organizationPath(accountType, org.id)} className="hover:underline">
              {org.name}
            </Link>
          </h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {org.city}, {org.state}
          </p>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{org.summary}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{isProvider ? 'Offers' : 'Serves'}</span>
            <ul className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <li key={t}>
                  <Badge variant="secondary">
                    {isProvider && <CategoryIcon category={t} />}
                    {t}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:w-52">
        <LinkButton organizationId={org.id} organizationName={org.name} onChange={(linked) => onLinkChange?.(org, linked)} />
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          {isProvider ? (
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span className="font-medium text-foreground">{plural(org.resources.length, 'resource')}</span>
              {org.rating.average !== null && (
                <>
                  ·
                  <StarRating value={org.rating.average} size="sm" />
                  <span className="font-medium text-foreground">{org.rating.average.toFixed(1)}</span>
                </>
              )}
            </span>
          ) : (
            <span>
              <span className="font-medium text-foreground">{org.partner?.organization_size}</span> staff
            </span>
          )}
          <span>{org.inCommon ? \`\${plural(org.inCommon, 'link')} in common\` : 'No links in common'}</span>
        </div>
      </div>
    </Card>
  )
}
`,Cr=`import { Network, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { networkPath } from '@/app/paths'
import { FilterChips } from '@/components/filters/filter-chips'
import { FiltersLayout } from '@/components/filters/filters-layout'
import { NetworkSidebar } from '@/components/network/network-sidebar'
import { OrgResult } from '@/components/network/org-result'
import { RecommendedOrgs } from '@/components/network/recommended-orgs'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  NETWORK_SORTS,
  ORG_KIND_LABELS,
  activeNetworkFilters,
  matchesNetwork,
  networkOrgs,
  networkSearch,
  networkStates,
  noNetworkFilters,
  readNetworkFilters,
  recommendedOrgs,
  sortNetwork,
  tabOrgs,
  toggleNetworkFilter,
  type NetworkFilterKey,
  type NetworkFilters,
  type NetworkOrg,
  type NetworkSort,
  type NetworkTab,
  type OrgKind,
} from '@/domain/network'
import type { AccountType } from '@/domain/types'
import { plural } from '@/lib/format'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'

interface OrganizationsViewProps {
  /** All organizations (on Explore) lists those you're not linked to; My Links (on My Network) lists those you are. */
  mode: NetworkTab
  accountType: AccountType
  /** The view name Explore gives the URL, so filters stay on its Organizations tab. */
  view?: string
}

/**
 * Organizations as a list with Explore-style filters on the left: Explore's Organizations tab
 * (user decision, December 2026) and My Network's My Links. The filters live in the URL.
 */
export function OrganizationsView({ mode, accountType, view }: OrganizationsViewProps) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const viewerId = useDemoStore((s) => signedInOrganization(s.session))

  const filters = readNetworkFilters(params)
  const all = useMemo(() => networkOrgs(data, viewerId), [data, viewerId])
  const pool = tabOrgs(all, mode)
  const results = sortNetwork(pool.filter((o) => matchesNetwork(o, filters)), filters.sort)

  const go = (next: Partial<NetworkFilters> = {}, replace = false) =>
    navigate({ search: networkSearch('all', { ...filters, ...next }, view) }, { replace, preventScrollReset: true })
  const findOrganizations = () => navigate({ pathname: \`/\${accountType}/explore\`, search: networkSearch('all', {}, 'organizations') })

  const onLinkChange = (org: NetworkOrg, linked: boolean) => {
    if (linked && mode === 'all') {
      toast(\`Linked with \${org.name}\`, { action: { label: 'View in My Links', onClick: () => navigate(networkPath(accountType)) } })
    } else if (!linked && mode === 'links') {
      toast(\`Unlinked from \${org.name}\`)
    }
  }

  // States in this list, plus any picked, so none shows a count of 0.
  const states = [...new Set([...networkStates(pool), ...filters.states])].sort()

  const sidebar = (bare: boolean, onNavigate?: () => void) => (
    <NetworkSidebar view={view} filters={filters} orgs={pool} states={states} bare={bare} onNavigate={onNavigate} />
  )

  const chipLabel = (key: NetworkFilterKey, value: string) =>
    key === 'kinds' ? ORG_KIND_LABELS[value as OrgKind] : value
  const keys: NetworkFilterKey[] = ['kinds', 'categories', 'goals', 'audiences', 'barriers', 'states']
  const chips = keys.flatMap((key) =>
    (filters[key] as string[]).map((value) => ({
      id: \`\${key}:\${value}\`,
      label: chipLabel(key, value),
      onRemove: () => go(toggleNetworkFilter(filters, key, value)),
    })),
  )
  const active = activeNetworkFilters(filters)

  const recommendations = mode === 'all' ? recommendedOrgs(data, viewerId, all) : []

  return (
    <>
      <RecommendedOrgs recommendations={recommendations} accountType={accountType} onLinkChange={onLinkChange} />

      <FiltersLayout
        header={(filtersButton) => (
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-1">
              <h2 className="font-heading text-xl font-semibold tracking-tight">{mode === 'all' ? 'All organizations' : 'My Links'}</h2>
              {/* Not shown (user decision), but still announced to screen readers as filters change. */}
              <p className="sr-only" aria-live="polite">
                {plural(results.length, 'organization')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {filtersButton}
              <InputGroup className="w-full sm:w-72">
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  type="search"
                  aria-label="Search organizations"
                  placeholder="Search by name, place or who they serve"
                  value={filters.query}
                  onChange={(e) => go({ query: e.target.value }, true)}
                />
              </InputGroup>
              <Select value={filters.sort} onValueChange={(v) => go({ sort: v as NetworkSort })}>
                <SelectTrigger className="w-60" aria-label="Sort by">
                  <span className="text-muted-foreground">Sort:</span>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(NETWORK_SORTS) as NetworkSort[]).map((s) => (
                    <SelectItem key={s} value={s}>
                      {NETWORK_SORTS[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        sidebar={sidebar}
        description="Narrow by organization type, what they offer, who they serve or where they are."
        activeCount={active}
      >
        {() => (
          <>
            <FilterChips chips={chips} onClearAll={() => go(noNetworkFilters)} />

            {results.length === 0 ? (
              <NoResults mode={mode} filtered={active > 0} onClear={() => go(noNetworkFilters)} onFind={findOrganizations} />
            ) : (
              <ul className="flex flex-col gap-4">
                {results.map((org) => (
                  <li key={org.id}>
                    <OrgResult org={org} accountType={accountType} onLinkChange={onLinkChange} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </FiltersLayout>
    </>
  )
}

interface NoResultsProps {
  mode: NetworkTab
  filtered: boolean
  onClear: () => void
  onFind: () => void
}

function NoResults({ mode, filtered, onClear, onFind }: NoResultsProps) {
  if (filtered) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <SlidersHorizontal />
          </EmptyMedia>
          <EmptyTitle>No organizations match</EmptyTitle>
          <EmptyDescription>Try removing a filter or searching for something broader.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline" onClick={onClear}>
            Clear filters
          </Button>
        </EmptyContent>
      </Empty>
    )
  }
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Network />
        </EmptyMedia>
        <EmptyTitle>{mode === 'links' ? 'No links yet' : 'You’re linked with everyone'}</EmptyTitle>
        <EmptyDescription>
          {mode === 'links' ? 'Link with organizations to see them here.' : 'Every organization on The Link is in My Links.'}
        </EmptyDescription>
      </EmptyHeader>
      {mode === 'links' && (
        <EmptyContent>
          <Button variant="outline" onClick={onFind}>
            Find organizations
          </Button>
        </EmptyContent>
      )}
    </Empty>
  )
}
`,wr=`import { OrgCard } from '@/components/network/org-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { NetworkOrg, OrgRecommendation } from '@/domain/network'
import type { AccountType } from '@/domain/types'

interface RecommendedOrgsProps {
  recommendations: OrgRecommendation[]
  accountType: AccountType
  onLinkChange: (org: NetworkOrg, linked: boolean) => void
}

/** A shelf of organizations to link with, above All organizations (like Picked for you on Explore). */
export function RecommendedOrgs({ recommendations, accountType, onLinkChange }: RecommendedOrgsProps) {
  if (!recommendations.length) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Recommended links</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recommendations.map(({ org, reason }) => (
            <li key={org.id}>
              <OrgCard org={org} accountType={accountType} onLinkChange={onLinkChange} reason={reason} />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
`,Tr=`import { Ban, Bookmark, CircleCheck, MessageSquare, Play, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item'
import type { Activity, ActivityKind } from '@/domain/selectors'
import { formatDate } from '@/lib/format'

export interface ActivityRow {
  activity: Activity
  resourceName: string
  /** The resource's page, if the viewer can open it. */
  to?: string
}

const ICONS: Record<ActivityKind, LucideIcon> = {
  saved: Bookmark,
  started: Play,
  completed: CircleCheck,
  stopped: Ban,
  reviewed: MessageSquare,
}

function sentence({ activity: a }: ActivityRow, resource: ReactNode): ReactNode {
  switch (a.kind) {
    case 'saved':
      return a.listName ? (
        <>
          Added {resource} to ‘{a.listName}’
        </>
      ) : (
        <>Saved {resource}</>
      )
    case 'started':
      return <>Started using {resource}</>
    case 'completed':
      return <>Completed use of {resource}</>
    case 'stopped':
      return <>Stopped using {resource} before finishing</>
    case 'reviewed':
      return <>Reviewed {resource}</>
  }
}

/** A Community Partner's resource activity, newest first, a page at a time. */
export function ActivityFeed({ rows, pageSize = 10 }: { rows: ActivityRow[]; pageSize?: number }) {
  const [shown, setShown] = useState(pageSize)
  if (!rows.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>No activity yet</EmptyTitle>
          <EmptyDescription>Saving, using and reviewing resources will show here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  return (
    <div className="flex flex-col gap-4">
      <ItemGroup className="gap-2">
        {rows.slice(0, shown).map((row) => {
          const Icon = ICONS[row.activity.kind]
          const resource = row.to ? (
            <Link to={row.to} className="font-medium underline underline-offset-4">
              {row.resourceName}
            </Link>
          ) : (
            <span className="font-medium">{row.resourceName}</span>
          )
          return (
            <Item key={row.activity.id} variant="outline" size="sm">
              <ItemMedia variant="icon">
                <Icon aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="block font-normal">{sentence(row, resource)}</ItemTitle>
                <ItemDescription>{formatDate(row.activity.on)}</ItemDescription>
              </ItemContent>
            </Item>
          )
        })}
      </ItemGroup>
      {shown < rows.length && (
        <Button variant="outline" className="self-center" onClick={() => setShown((n) => n + pageSize)}>
          Show more
        </Button>
      )}
    </div>
  )
}
`,Er=`import { Check, ChevronDown, Plus, Unlink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { linkedOrganizationIds } from '@/domain/selectors'
import type { OrganizationId } from '@/domain/types'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'

interface LinkButtonProps {
  organizationId: OrganizationId
  organizationName: string
  size?: 'default' | 'sm'
  /** After linking or unlinking, for example to confirm it when the card leaves the list. */
  onChange?: (linked: boolean) => void
}

/**
 * Link the signed-in organization with this one, or unlink.
 * Links are mutual and immediate; how linking works is not yet specified.
 */
export function LinkButton({ organizationId, organizationName, size = 'default', onChange }: LinkButtonProps) {
  const linked = useDemoStore((s) => linkedOrganizationIds(s.data, signedInOrganization(s.session)).has(organizationId))
  const linkWith = useDemoStore((s) => s.linkWith)
  const unlinkFrom = useDemoStore((s) => s.unlinkFrom)

  if (!linked) {
    return (
      <Button
        size={size}
        onClick={() => {
          linkWith(organizationId)
          onChange?.(true)
        }}
      >
        <Plus />
        Link
      </Button>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size={size}>
          <Check />
          Linked
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem variant="destructive" onSelect={() => {
            unlinkFrom(organizationId)
            onChange?.(false)
          }}
        >
          <Unlink />
          Unlink from {organizationName}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`,Dr=`import { OrgStack } from '@/components/resource/org-stack'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { plural } from '@/lib/format'

type Org = { id: string; name: string; logo_url?: string }

interface LinkGroup {
  label: string
  linked: Org[]
  /** How many of them the viewer is also linked with. Omit on your own profile. */
  inCommon?: number
}

/** "Links and connections": who the organization is linked with, by type. */
export function LinksCard({ groups }: { groups: LinkGroup[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Links and connections</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        {groups.map((g) => (
          <section key={g.label} className="flex flex-col gap-2" aria-label={g.label}>
            <h3 className="text-sm font-medium">{g.label}</h3>
            {g.linked.length ? (
              <>
                <OrgStack orgs={g.linked} max={4} />
                <p className="text-sm text-muted-foreground">
                  {plural(g.linked.length, 'link')}
                  {g.inCommon !== undefined && \` · \${g.inCommon} in common\`}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No links yet</p>
            )}
          </section>
        ))}
      </CardContent>
    </Card>
  )
}
`,Or=`import { Link } from 'react-router'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { organizationPath } from '@/app/paths'
import type { OrganizationId } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

interface OrgAvatarLinkProps {
  organization: { id: string; name: string; logo_url?: string }
  className?: string
}

/** An organization's avatar that opens its profile. Hover or focus shows the name. */
export function OrgAvatarLink({ organization: o, className }: OrgAvatarLinkProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={organizationPath(accountType, o.id as OrganizationId)}
          aria-label={o.name}
          className="relative shrink-0 rounded-md outline-none hover:z-10 focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <OrgAvatar name={o.name} logoUrl={o.logo_url} className={cn('transition-opacity hover:opacity-80', className)} />
        </Link>
      </TooltipTrigger>
      <TooltipContent>{o.name}</TooltipContent>
    </Tooltip>
  )
}
`,kr=`import { DetailList } from '@/components/resource/detail-list'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CommunityPartner } from '@/domain/types'

/** A Community Partner's public details, in a narrow column. */
export function OrgDetailsCard({ organization: o }: { organization: CommunityPartner }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Organization details</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <DetailList
          layout="stacked"
          items={[
            { label: 'Populations served', value: o.populations_served.join(', ') },
            { label: 'Geographic area served', value: o.geographic_area.join('; ') },
            {
              label: 'Contact',
              value: (
                <span className="flex flex-col">
                  <span>
                    {o.contact_name}, {o.contact_role}
                  </span>
                  <a href={\`mailto:\${o.contact_email}\`} className="break-all underline underline-offset-4">
                    {o.contact_email}
                  </a>
                  <span>{o.contact_phone}</span>
                </span>
              ),
            },
            { label: 'Address', value: \`\${o.address_line_1}, \${o.city}, \${o.state} \${o.zip_code}\` },
            { label: 'Mission', value: o.mission_statement },
            { label: 'Vision', value: o.vision_statement },
            { label: 'Organization size', value: \`\${o.organization_size} people (\${o.staff_count} staff)\` },
            { label: 'Year founded', value: String(o.year_founded) },
          ]}
        />
      </CardContent>
    </Card>
  )
}
`,Ar=`import type { ReactNode } from 'react'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { OrgStack } from '@/components/resource/org-stack'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { plural } from '@/lib/format'

interface OrgProfileHeaderProps {
  organization: { name: string; logo_url?: string; city: string; state: string; website: string }
  /** "Community Partner" or "Provider". */
  typeLabel: string
  /** Every organization linked with this one, for the avatar stack. */
  links: { id: string; name: string; logo_url?: string }[]
  /** The main action: Link, or Edit details on your own profile. */
  action: ReactNode
  /** A short statement beside the name: a Community Partner's vision, a Provider's description. */
  statement?: { label: string; text: string }
}

/** The top of an organization's public profile. */
export function OrgProfileHeader({ organization: o, typeLabel, links, action, statement }: OrgProfileHeaderProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <OrgAvatar name={o.name} logoUrl={o.logo_url} className="size-20 text-xl md:size-24" />
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col items-start gap-2">
              <Badge variant="secondary">{typeLabel}</Badge>
              <h1 className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">{o.name}</h1>
              <p className="text-sm text-muted-foreground">
                {o.city}, {o.state} ·{' '}
                <a href={o.website} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  {o.website.replace(/^https?:\\/\\//, '')}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {action}
              <div className="flex items-center gap-2">
                <OrgStack orgs={links} />
                <span className="text-sm text-muted-foreground">
                  {links.length ? plural(links.length, 'link') : 'No links yet'}
                </span>
              </div>
            </div>
          </div>
        </div>
        {statement && (
          <figure className="flex flex-col gap-1 rounded-lg bg-muted p-4 lg:max-w-sm">
            <figcaption className="text-xs font-medium text-muted-foreground">{statement.label}</figcaption>
            <blockquote className="text-sm leading-relaxed">{statement.text}</blockquote>
          </figure>
        )}
      </CardContent>
    </Card>
  )
}
`,jr=`import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export interface ResourceRow {
  label: string
  count: number
  to: string
}

interface OrgResourcesCardProps {
  byStatus: ResourceRow[]
  lists: ResourceRow[]
  className?: string
}

/** "Organization's resources": saved resources by status and by list. Rows with resources link to them. */
export function OrgResourcesCard({ byStatus, lists, className }: OrgResourcesCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Organization's resources</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <RowGroup heading="By status" rows={byStatus} />
        <RowGroup heading="Lists" rows={lists} empty="No lists yet" />
      </CardContent>
    </Card>
  )
}

function RowGroup({ heading, rows, empty }: { heading: string; rows: ResourceRow[]; empty?: string }) {
  return (
    <section className="flex flex-col gap-1" aria-label={heading}>
      <h3 className="text-xs font-medium text-muted-foreground">{heading}</h3>
      {rows.length === 0 && empty && <p className="text-sm text-muted-foreground">{empty}</p>}
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li key={r.to}>
            {r.count > 0 ? (
              <Link
                to={r.to}
                className="-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
              >
                <span className="underline underline-offset-4">{r.label}</span>
                <span className="tabular-nums">{r.count}</span>
              </Link>
            ) : (
              <span className="flex items-center justify-between gap-3 py-1.5 text-sm text-muted-foreground">
                <span>{r.label}</span>
                <span className="tabular-nums">0</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
`,Mr=`import { DetailList } from '@/components/resource/detail-list'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Provider } from '@/domain/types'

/** A Provider's public details, in a narrow column. */
export function ProviderDetailsCard({ organization: o }: { organization: Provider }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Organization details</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <DetailList
          layout="stacked"
          items={[
            { label: 'Populations served', value: o.populations_served.join(', ') },
            { label: 'Resources and expertise', value: o.resources_and_expertise.join(', ') },
            { label: 'Cost', value: o.cost_range },
            { label: 'Adaptable', value: o.adaptation_notes ? \`\${o.adaptable}. \${o.adaptation_notes}\` : o.adaptable },
            {
              label: 'Contact',
              value: (
                <span className="flex flex-col">
                  <span>
                    {o.contact_name}, {o.contact_role}
                  </span>
                  <a href={\`mailto:\${o.contact_email}\`} className="break-all underline underline-offset-4">
                    {o.contact_email}
                  </a>
                  <span>{o.contact_phone}</span>
                </span>
              ),
            },
            { label: 'Address', value: \`\${o.address_line_1}, \${o.city}, \${o.state} \${o.zip_code}\` },
          ]}
        />
      </CardContent>
    </Card>
  )
}
`,Nr=`import { StarRating } from '@/components/resource/star-rating'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { plural } from '@/lib/format'

export interface ProviderStats {
  published: number
  rating: { average: number | null; count: number }
  feedback: number
  /** Community Partners with one of these resources at each status right now. */
  partnersUsing: number
  partnersCompleted: number
}

/** A Provider's resources at a glance: what they publish and how it's received. */
export function ProviderStatsCard({ stats, className }: { stats: ProviderStats; className?: string }) {
  const rows: [string, string][] = [
    ['Resources published', String(stats.published)],
    ['Feedback received', String(stats.feedback)],
    ['Organizations using now', String(stats.partnersUsing)],
    ['Organizations that completed use', String(stats.partnersCompleted)],
  ]
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Published resources</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <StarRating value={stats.rating.average} />
            {stats.rating.average !== null && <span className="font-semibold">{stats.rating.average.toFixed(1)}</span>}
          </div>
          <span className="text-sm text-muted-foreground">
            {stats.rating.count ? \`Average of \${plural(stats.rating.count, 'rating')}\` : 'No ratings yet'}
          </span>
        </div>
        <dl className="flex flex-col">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 py-1.5 text-sm">
              <dt>{label}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}
`,Pr=`import { Globe, HandCoins, MapPin, SlidersHorizontal, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Provider } from '@/domain/types'

/** The Provider behind a resource. Cost and adaptability are the Provider's, not the resource's. */
export function AboutProvider({ provider }: { provider: Provider }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-14 shrink-0" />
        <h2 className="min-w-40 flex-1 font-heading text-lg leading-snug font-semibold">About {provider.name}</h2>
        <Button asChild variant="outline">
          <Link to={organizationPath('community-partner', provider.id)}>
            View Provider<span className="sr-only">, {provider.name}</span>
          </Link>
        </Button>
      </div>
      <p className="max-w-prose text-sm leading-relaxed">{provider.description}</p>
      <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Fact icon={HandCoins} label="Cost" value={provider.cost_range} />
        <Fact icon={MapPin} label="Location" value={\`\${provider.city}, \${provider.state}\`} />
        <Fact
          icon={SlidersHorizontal}
          label="Adaptable"
          value={provider.adaptation_notes ? \`\${provider.adaptable}. \${provider.adaptation_notes}\` : provider.adaptable}
        />
        <Fact
          icon={Globe}
          label="Website"
          value={
            <a href={provider.website} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
              {provider.website.replace(/^https?:\\/\\//, '')}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          }
        />
      </dl>
      <dl className="grid gap-x-6 gap-y-5 border-t pt-5 sm:grid-cols-2">
        <Chips label="Populations served" values={provider.populations_served} />
        <Chips label="Resources and expertise" values={provider.resources_and_expertise} />
      </dl>
    </section>
  )
}

function Fact({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: ReactNode }) {
  return (
    <div className="relative flex flex-col pl-8">
      <dt className="text-sm text-muted-foreground">
        <Icon aria-hidden className="absolute top-0 left-0 size-5" />
        {label}
      </dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  )
}

function Chips({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex flex-wrap gap-1.5">
        {values.map((v) => (
          <Badge key={v} variant="secondary" className="h-auto whitespace-normal">
            {v}
          </Badge>
        ))}
      </dd>
    </div>
  )
}
`,Fr=`import type { Category } from '@/domain/types'
import { cn } from '@/lib/utils'

const urls = import.meta.glob('../../../data/resource icons/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** The file name stem each resource category's icons use in \`data/resource icons\`. */
const FILE: Record<Category, string> = {
  'Tools & Materials': 'materials',
  'Expert Help': 'expert-help',
  'Training or Coaching': 'training',
  'Connections & Networks': 'networks',
}

interface CategoryIconProps {
  /** A main resource category. A subcategory takes its category's icon. Anything else shows nothing. */
  category: string
  /** \`sm\` is drawn for tags and chips, \`lg\` for headers and tiles. Size it with \`className\`. */
  size?: 'sm' | 'lg'
  className?: string
}

/** A resource category's icon. Decorative: the category's name is always beside it. */
export function CategoryIcon({ category, size = 'sm', className }: CategoryIconProps) {
  const stem = FILE[category as Category]
  const src = stem && urls[\`../../../data/resource icons/\${stem}-\${size === 'sm' ? 'small' : 'large'}.svg\`]
  if (!src) return null
  return (
    <img
      src={src}
      alt=""
      // Badges leave room for a leading icon when they find this.
      data-icon={size === 'sm' ? 'inline-start' : undefined}
      className={cn('shrink-0', size === 'sm' ? 'size-4' : 'size-12', className)}
    />
  )
}
`,Ir=`import { ChevronDown, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { organizationPath } from '@/app/paths'
import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import type { FeedbackSummary } from '@/domain/selectors'
import type { CommunityPartner, Feedback } from '@/domain/types'
import { plural } from '@/lib/format'
import { FeedbackEntry } from './feedback-entry'
import { StarRating } from './star-rating'

/** How many entries show before "Show all". */
const FIRST = 3

interface CommunityFeedbackProps {
  feedback: Feedback[]
  summary: FeedbackSummary
  rating: { average: number | null; count: number }
  partnerById: (id: string) => CommunityPartner | undefined
}

/** Everyone's feedback on a resource: the scores first, then each partner's words. */
export function CommunityFeedback({ feedback, summary, rating, partnerById }: CommunityFeedbackProps) {
  const [all, setAll] = useState(false)
  const shown = all ? feedback : feedback.slice(0, FIRST)

  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-heading text-lg font-semibold">Feedback from Community Partners</h2>
      {feedback.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MessageSquare />
            </EmptyMedia>
            <EmptyTitle>No feedback yet</EmptyTitle>
            <EmptyDescription>Be the first to share how this resource worked for you.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <>
          {rating.average !== null && (
            <div className="grid items-center gap-6 rounded-2xl bg-muted p-5 sm:grid-cols-3">
              <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                <span className="font-heading text-5xl leading-none font-semibold">{rating.average.toFixed(1)}</span>
                <div className="flex flex-col gap-1">
                  <StarRating value={rating.average} />
                  <span className="text-sm text-muted-foreground">{plural(rating.count, 'rating')}</span>
                </div>
              </div>
              <dl className="flex flex-col gap-4 sm:col-span-2">
                {summary.helped !== null && (
                  <Score label="Helped with the goal" value={\`\${summary.helped.toFixed(1)} out of 5\`} share={summary.helped / 5} />
                )}
                {summary.fit !== null && (
                  <Score label="Fit for their community" value={\`\${summary.fit.toFixed(1)} out of 5\`} share={summary.fit / 5} />
                )}
                {summary.recommendAnswers > 0 && (
                  <Score
                    label="Would recommend"
                    value={\`\${summary.recommendYes} of \${summary.recommendAnswers}\`}
                    share={summary.recommendYes / summary.recommendAnswers}
                  />
                )}
              </dl>
            </div>
          )}
          <ul className="flex flex-col divide-y">
            {shown.map((f) => {
              const partner = partnerById(f.community_partner_id)
              if (!partner) return null
              return (
                <li key={f.id} className="py-5 first:pt-0 last:pb-0">
                  <FeedbackEntry
                    feedback={f}
                    title={partner.name}
                    to={organizationPath('community-partner', partner.id)}
                    media={<OrgAvatarLink organization={partner} className="size-10" />}
                    condensed
                  />
                </li>
              )
            })}
          </ul>
          {!all && feedback.length > FIRST && (
            <Button variant="outline" className="w-fit" onClick={() => setAll(true)}>
              Show all {feedback.length}
              <ChevronDown />
            </Button>
          )}
        </>
      )}
    </section>
  )
}

/** A labelled score with a bar. The bar repeats the value, so it's hidden from screen readers. */
function Score({ label, value, share }: { label: string; value: string; share: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between gap-3 text-sm">
        <dt>{label}</dt>
        <dd className="font-semibold whitespace-nowrap tabular-nums">{value}</dd>
      </div>
      <div aria-hidden className="h-2 overflow-hidden rounded-full bg-border">
        <svg className="block size-full fill-foreground" viewBox="0 0 100 1" preserveAspectRatio="none">
          <rect width={share * 100} height="1" />
        </svg>
      </div>
    </div>
  )
}
`,Lr=`import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface Detail {
  label: string
  value: ReactNode
}

interface DetailListProps {
  items: Detail[]
  /** \`columns\`: label beside value from 640px up. \`stacked\`: label above value always, for narrow columns. */
  layout?: 'columns' | 'stacked'
  className?: string
}

/** Label and value pairs. Empty values are skipped. */
export function DetailList({ items, layout = 'columns', className }: DetailListProps) {
  const shown = items.filter((d) => d.value !== null && d.value !== undefined && d.value !== '')
  if (layout === 'stacked') {
    return (
      <dl className={cn('flex flex-col gap-4', className)}>
        {shown.map((d) => (
          <div key={d.label} className="flex flex-col gap-1">
            <dt className="text-xs font-medium text-muted-foreground">{d.label}</dt>
            <dd className="text-sm">{d.value}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return (
    <dl className={cn('grid gap-x-6 gap-y-3 sm:grid-cols-3', className)}>
      {shown.map((d) => (
        <div key={d.label} className="contents">
          <dt className="text-sm text-muted-foreground">{d.label}</dt>
          <dd className="text-sm sm:col-span-2">{d.value}</dd>
        </div>
      ))}
    </dl>
  )
}
`,Rr=`import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Feedback } from '@/domain/types'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DetailList, type Detail } from './detail-list'
import { StarRating } from './star-rating'

interface FeedbackEntryProps {
  feedback: Feedback
  /** Who or what the entry is headed by: the partner on a resource page, the resource on a profile. */
  title: string
  /** Where the title links to. Without it the title is plain text. */
  to?: string
  /** Shown before the title, for example the partner's avatar. */
  media?: ReactNode
  /** Show their goal and one comment, with every answer behind "See full feedback". */
  condensed?: boolean
}

const withComment = (main: string | number | null, comment: string | null) =>
  main === null ? comment : comment ? \`\${main}. \${comment}\` : String(main)

const outOfFive = (score: number | null, comment: string | null) =>
  score === null ? comment : withComment(\`\${score} out of 5\`, comment)

/** One Community Partner's feedback on a resource. The private note is never shown. */
export function FeedbackEntry({ feedback: f, title, to, media, condensed = false }: FeedbackEntryProps) {
  const details: Detail[] =
    f.used === 'Yes'
      ? [
          { label: 'Their goal', value: f.goal },
          { label: 'Helped with the goal', value: outOfFive(f.goal_helpfulness, f.goal_helpfulness_comment) },
          { label: 'Fit for their community', value: outOfFive(f.community_fit, f.community_fit_comment) },
          { label: 'Suggested change', value: withComment(f.suggested_change, f.suggested_change_comment) },
          { label: 'Would recommend', value: withComment(f.would_recommend, f.recommend_reason) },
        ]
      : [{ label: f.used === 'No' ? "Why they didn't use it" : 'Not used yet', value: f.not_used_reason }]

  const [open, setOpen] = useState(false)
  const answersId = useId()
  const comment = f.recommend_reason ?? f.goal_helpfulness_comment ?? f.community_fit_comment
  // Nothing to fold away when there's no comment to lead with, or only a reason for not using it.
  const folds = condensed && f.used === 'Yes' && !!comment

  return (
    <article className="flex flex-col gap-3">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {media}
        <div className="grid min-w-0 flex-1 leading-tight">
          {to ? (
            <Link to={to} className="truncate text-sm font-medium hover:underline">
              {title}
            </Link>
          ) : (
            <span className="truncate text-sm font-medium">{title}</span>
          )}
          <span className="text-xs text-muted-foreground">{formatDate(f.submitted_on)}</span>
        </div>
        {f.experience_rating !== null ? (
          <StarRating value={f.experience_rating} size="sm" />
        ) : (
          <Badge variant="outline">{f.used === 'No' ? "Didn't use it" : 'Not used yet'}</Badge>
        )}
      </header>
      {folds && !open && (
        <div className="flex flex-col gap-1">
          <p className="max-w-prose text-base leading-relaxed">“{comment}”</p>
          {f.goal && <p className="text-sm text-muted-foreground">Their goal: {f.goal}</p>}
        </div>
      )}
      <div id={answersId} hidden={folds && !open}>
        <DetailList items={details} />
      </div>
      {folds && (
        <Button
          variant="ghost"
          size="sm"
          className="-mt-1 -ml-4 w-fit"
          aria-expanded={open}
          aria-controls={answersId}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show less' : 'See full feedback'}
          <span className="sr-only"> from {title}</span>
          <ChevronDown className={cn('transition-transform motion-reduce:transition-none', open && 'rotate-180')} />
        </Button>
      )}
    </article>
  )
}
`,zr=`import { useState } from 'react'
import { Link } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { isFeedbackComplete } from '@/domain/feedback-flow'
import { savedPlacement } from '@/domain/selectors'
import type { Feedback, Resource } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { RateResource } from './rate-resource'
import { SaveToList } from './save-to-list'
import { StarRating } from './star-rating'

/**
 * new: not saved. saved: on a list, not used yet. review: used (or being used), no feedback.
 * reviewed: feedback given, finished or not.
 */
type Stage = 'new' | 'saved' | 'review' | 'reviewed'

interface NextStepProps {
  resource: Resource
  ownFeedback?: Feedback
  savedBy: number
  giveFeedbackPath: string
}

/**
 * The one thing to do next with a resource (user decision): save it when it's new to the
 * partner, review it once they've used it. The other actions stay below, quieter.
 */
export function NextStep({ resource, ownFeedback, savedBy, giveFeedbackPath }: NextStepProps) {
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, s.session.communityPartnerId, resource.id)))
  const status = placement?.item.status
  const stage: Stage = ownFeedback ? 'reviewed' : !status ? 'new' : status === 'want_to_use' ? 'saved' : 'review'

  // Only a change made here animates; the page opens still.
  const [openedAt] = useState(stage)
  const arrive = stage !== openedAt && 'animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none'

  return (
    <div className="grid items-start gap-4 md:max-lg:grid-cols-2 lg:gap-6">
      {stage === 'review' && (
        <Card className={cn('dark', arrive)}>
          <CardContent className="flex flex-col items-center gap-6 py-3 text-center">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-lg font-semibold">
                {status === 'currently_using' ? 'How is it working for you?' : 'How did it work for you?'}
              </h2>
              <p className="text-sm text-pretty">
                Feedback like yours is how Providers change what they offer.
              </p>
            </div>
            <RateResource giveFeedbackPath={giveFeedbackPath} size="lg" caption={false} strong />
          </CardContent>
        </Card>
      )}

      {stage === 'reviewed' && ownFeedback && (
        <Card className={cn(arrive)}>
          <CardContent>
            <OwnFeedback feedback={ownFeedback} giveFeedbackPath={giveFeedbackPath} />
          </CardContent>
        </Card>
      )}

      <Card className={cn((stage === 'new' || stage === 'saved') && 'md:max-lg:col-span-2')}>
        <CardContent className="flex flex-col gap-3">
          {stage === 'new' && <h2 className="text-center font-heading text-lg font-semibold">Want to use this?</h2>}
          {stage === 'saved' && (
            <h2 className={cn('text-center font-heading text-lg font-semibold', arrive)}>It’s on your list</h2>
          )}
          {/* Always in the same place in the tree, so saving never drops keyboard focus. */}
          <SaveToList resourceId={resource.id} resourceName={resource.name} prominent={stage === 'new'} />
          <p className="text-center text-sm text-muted-foreground">{plural(savedBy, 'organization')} saved this</p>
          {(stage === 'new' || stage === 'saved') && (
            <div className="mt-2 flex flex-col items-center gap-2 border-t pt-5">
              <p className="text-sm font-medium">Already used it?</p>
              <RateResource giveFeedbackPath={giveFeedbackPath} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

/** What this organization said. One feedback per resource, editable (user decision). */
function OwnFeedback({ feedback: f, giveFeedbackPath }: { feedback: Feedback; giveFeedbackPath: string }) {
  const complete = isFeedbackComplete(f)
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <h2 className="font-heading text-lg font-semibold">Your feedback</h2>
      {/* Not used: the reason takes the stars' place (user decision). */}
      {f.used === 'Yes' ? (
        f.experience_rating !== null && <StarRating value={f.experience_rating} size="lg" />
      ) : (
        <p className="text-sm text-pretty">
          {f.used === 'Not yet' ? (
            'We haven’t used it yet'
          ) : (
            <>
              Didn’t use it
              {f.not_used_reason && <>: {f.not_used_reason}</>}
            </>
          )}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {complete ? 'Shared' : 'Started'} {formatDate(f.submitted_on)}
      </p>
      {/* Feedback saved part-way on Exit is still the next step. */}
      <Button asChild variant={complete ? 'outline' : 'default'} size={complete ? 'default' : 'lg'} className="mt-2 w-full">
        <Link to={giveFeedbackPath}>{complete ? 'Edit feedback' : 'Finish your feedback'}</Link>
      </Button>
    </div>
  )
}
`,Br=`import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { AvatarGroupCount } from '@/components/ui/avatar'

interface OrgStackProps {
  orgs: { id: string; name: string; logo_url?: string }[]
  /** How many avatars to show before the "+N" count. */
  max?: number
}

/** Overlapping organization avatars, each opening that organization's profile, with a count of the rest. */
export function OrgStack({ orgs, max = 3 }: OrgStackProps) {
  if (!orgs.length) return null
  const rest = orgs.length - max
  return (
    <ul className="flex -space-x-2">
      {orgs.slice(0, max).map((o) => (
        <li key={o.id} className="flex">
          <OrgAvatarLink organization={o} className="size-9 ring-2 ring-background" />
        </li>
      ))}
      {rest > 0 && (
        <li className="flex">
          <AvatarGroupCount className="size-9 rounded-md text-xs ring-2 ring-background">+{rest}</AvatarGroupCount>
        </li>
      )}
    </ul>
  )
}
`,Vr=`import { Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

interface RateResourceProps {
  /** The Give feedback screen. Each star links there with its rating. */
  giveFeedbackPath: string
  /** \`sm\` for result cards, \`lg\` for the feature card. */
  size?: 'default' | 'xs' | 'sm' | 'lg'
  /** A label in line with the stars, on their left, such as "Your rating". Without it the stars are centered over "Share your feedback". */
  label?: string
  /** "Share your feedback" under the stars. Turn off where a heading already asks. */
  caption?: boolean
  /** Unfilled stars in the full text color, not muted: for the dark card, where muted reads as gray. */
  strong?: boolean
}

/**
 * "Share your feedback": five stars that start the feedback flow.
 * Hovering or focusing a star fills the stars up to it.
 */
export function RateResource({ giveFeedbackPath, size = 'default', label, caption = true, strong = false }: RateResourceProps) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className={cn('flex gap-1', label ? 'flex-row flex-wrap items-center gap-x-4 gap-y-1' : 'flex-col items-center')}>
      {label && <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</span>}
      <div className="flex items-center gap-1" onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: 5 }, (_, i) => {
          const rating = i + 1
          return (
            <Link
              key={rating}
              to={\`\${giveFeedbackPath}?rating=\${rating}\`}
              aria-label={\`Rate \${rating} out of 5\`}
              onMouseEnter={() => setHovered(rating)}
              onFocus={() => setHovered(rating)}
              onBlur={() => setHovered(0)}
              className="rounded-sm p-0.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Star
                aria-hidden
                className={cn(
                  size === 'xs'
                    ? 'size-3.5 transition-colors'
                    : size === 'sm'
                      ? 'size-5 transition-colors'
                      : size === 'lg'
                        ? 'size-9 transition-colors'
                        : 'size-7 transition-colors',
                  rating <= hovered ? 'fill-foreground text-foreground' : strong ? 'text-foreground' : 'text-muted-foreground',
                )}
              />
            </Link>
          )
        })}
      </div>
      {!label && caption && <span className={cn('text-muted-foreground', size === 'sm' ? 'text-xs' : 'text-sm')}>Share your feedback</span>}
    </div>
  )
}
`,Hr=`import { Star } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Provider, Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { CategoryIcon } from './category-icon'
import { ResourceImage } from './resource-image'
import { StatusSelect } from '@/components/my-resources/status-select'
import { savedPlacement } from '@/domain/selectors'
import { useShallow } from 'zustand/react/shallow'
import { RateResource } from './rate-resource'
import { SaveToList } from './save-to-list'

/** Below this card width, the medium card stacks its provider and community feedback (the mobile version). */
const MD_MIN_WIDTH = 360

/** True while the element is narrower than \`limit\` px. Measures the element, not the window, so it works in any column. */
function useNarrow(ref: RefObject<HTMLElement | null>, limit: number) {
  const [narrow, setNarrow] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setNarrow(el.getBoundingClientRect().width < limit)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, limit])
  return narrow
}

/** Below this card width, the feature card stacks its image above its details. */
const FEATURE_MIN_WIDTH = 540

export type ResourceCardSize = 'sm' | 'md' | 'lg' | 'feature'

interface ResourceCardProps {
  /**
   * sm: a row for lists and feeds. md: a portrait card for grids. lg: a wide card for search results,
   * which stacks into md below the md breakpoint. feature: one resource leading a section, such as Next to review on
   * Home: an image beside a label, the title, the provider and one action; below 540px it stacks.
   */
  size?: ResourceCardSize
  resource: Resource
  /** Where the card links to. The whole card is one link; the controls sit above it. Without it the card isn't a link. */
  to?: string
  /** Leave out on a provider's own pages, or where the provider is already named. */
  provider?: Pick<Provider, 'id' | 'name'> & { logo_url?: string }
  /** Leave out to hide the rating line. */
  rating?: { average: number | null; count: number }
  /** Category and subcategory chips. On by default for md and lg, off for sm (which shows only the category). */
  tags?: boolean
  /** sm only: the first two lines of the description. */
  description?: boolean
  /** feature only: the label in the first chip, such as "Next to review". */
  label?: string
  /** A muted line under the details, such as when it was completed. On lg it defaults to the published date; pass false to hide it. */
  meta?: ReactNode
  /** lg only: this organization's own rating, shown as Your review beside the community's. null means it hasn't reviewed it. */
  ownRating?: number | null
  /** lg only: the Give feedback screen. When there's no review of its own yet, Your review shows five empty stars that link here with their rating. */
  reviewPath?: string
  /** md only: why it was picked. */
  reason?: string
  /** lg only: how many organizations saved it, shown in the rail under the list button. */
  savedBy?: number
  /**
   * The list control. full and compact are buttons in the tray (full adds the status picker once saved);
   * icon is a bookmark button in the corner, for when the list matters less.
   */
  save?: 'full' | 'compact' | 'icon'
  /**
   * The status picker for a saved resource, disabled until it is saved. On sm and md it sits in the footer beside
   * the list button (on sm a list icon becomes that button). lg always has it in the rail.
   */
  status?: boolean
  /** A menu such as Not interested: in the corner on sm, or to the right of Save to list when the footer has it. On md it is a labelled button, inside the reason if there is one, otherwise in the footer. On lg it is a labelled button at the bottom of the rail. */
  menu?: ReactNode
  /** One more control: at the end of an sm row, or in the footer of md. */
  action?: ReactNode
  /** More controls for the tray, below the details. */
  tray?: ReactNode
  className?: string
}

/**
 * A resource as a card, in three sizes. Every part is optional and each placement turns on the ones it
 * needs (see the Resource cards page in the style guide). Always in this order: title, provider, tags,
 * rating, then the reason and controls.
 */
export function ResourceCard({
  size = 'md',
  resource,
  to,
  provider,
  rating,
  tags = size !== 'sm',
  description = false,
  meta,
  ownRating,
  reviewPath,
  reason,
  savedBy,
  save,
  menu,
  status = false,
  label,
  action,
  tray,
  className,
}: ResourceCardProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const cardRef = useRef<HTMLDivElement>(null)
  const narrow = useNarrow(cardRef, size === 'feature' ? FEATURE_MIN_WIDTH : MD_MIN_WIDTH)
  const stacked = narrow && size === 'md'
  // lg: a resource marked Completed use gets a dark reviews panel.
  const completed = useDemoStore(
    (s) => size === 'lg' && savedPlacement(s.data, s.session.communityPartnerId, resource.id)?.item.status === 'completed_use',
  )

  // On md the menu is a labelled button: inside the reason when there is one, otherwise in the footer.
  const menuInReason = size === 'md' && !!reason
  // On sm, the list selector stays in the corner on its own. Next to the status picker both go in the footer.
  const smStatus = size === 'sm' && status
  const footerSave = save === 'full' || save === 'compact' ? save : smStatus && save === 'icon' ? 'compact' : undefined
  // On sm the menu sits in the corner, or in the footer to the right of a Save to list button.
  const menuInTray = (size === 'md' && !reason) || (size === 'sm' && !!footerSave)
  const cornerMenu = size === 'sm' && !footerSave ? menu : undefined
  const iconSave = save === 'icon' && size !== 'lg' && !smStatus
  const corner = (iconSave || cornerMenu) && (
    <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1 self-start">
      {iconSave && <SaveToList resourceId={resource.id} resourceName={resource.name} display="icon" />}
      {cornerMenu}
    </div>
  )
  const showStatus = status && (size === 'sm' || size === 'md')
  const trayControls = size !== 'lg' && (footerSave || showStatus || tray || (menuInTray && menu)) && (
    <div className="relative z-10 flex min-w-0 flex-wrap items-center gap-2">
      {footerSave && (
        <div className={cn('flex flex-col gap-2', size === 'md' || smStatus ? 'min-w-0 flex-auto' : 'min-w-40 flex-1')}>
          <SaveToList resourceId={resource.id} resourceName={resource.name} display={footerSave} />
        </div>
      )}
      {showStatus && <CardStatus resource={resource} className="w-auto min-w-0 flex-1 basis-20" />}
      {menuInTray && menu}
      {tray}
    </div>
  )

  // lg: the rail beside the details: list, how many saved it, status.
  const rail = size === 'lg' && (save === 'full' || tray || menu || savedBy !== undefined) && (
    <div className={cn('relative z-10 flex min-w-0 shrink-0 flex-col gap-3 rounded-2xl bg-muted p-2 md:w-60 md:p-3')}>
      {save === 'full' ? (
        <SaveToList
          resourceId={resource.id}
          resourceName={resource.name}
          display="full"
          between={savedBy !== undefined && <SavedBy count={savedBy} />}
        />
      ) : (
        savedBy !== undefined && <SavedBy count={savedBy} />
      )}
      {menu}
      {tray}
    </div>
  )

  const details = (
    <Details
      size={size}
      resource={resource}
      to={to}
      provider={provider}
      rating={rating}
      tags={tags}
      description={description}
      meta={meta}
      ownRating={ownRating}
      reviewPath={reviewPath}
      completed={completed}
      action={size === 'sm' ? undefined : action}
      stacked={stacked}
      reason={reason}
      reasonMenu={menuInReason ? menu : undefined}
    />
  )

  const base = cn('relative h-full w-full transition-shadow has-focus-visible:ring-3 has-focus-visible:ring-ring/50')

  if (size === 'feature') {
    return (
      <Card ref={cardRef} className={cn(base, 'gap-0 rounded-2xl p-4 shadow-none hover:shadow-md', className)}>
        <div className={cn('flex gap-6', narrow ? 'flex-col' : 'flex-row')}>
          {/* Wide: the image fills whatever height the details make, without adding to it. */}
          <div className={cn('shrink-0', narrow ? '' : 'relative w-56')}>
            <ResourceImage src={resource.image_url} size="sm" className={narrow ? 'aspect-video' : 'absolute inset-0'} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
            {label && (
              <Badge variant="secondary" className="h-6 px-3 text-xs font-semibold tracking-wide uppercase">
                {label}
              </Badge>
            )}
            <h3 className="font-heading text-2xl leading-tight font-semibold">
              {to ? (
                <Link to={to} className="outline-none after:absolute after:inset-0">
                  {resource.name}
                </Link>
              ) : (
                resource.name
              )}
            </h3>
            {provider && (
              <div className="flex min-w-0 items-center gap-3">
                <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-9 shrink-0" />
                <div className="flex min-w-0 flex-col">
                  <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
                  <ProviderLink provider={provider} accountType={accountType} wrap />
                </div>
              </div>
            )}
            {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
            {action && <div className={cn('relative z-10 mt-auto flex flex-col', narrow ? 'w-full' : 'items-start')}>{action}</div>}
          </div>
        </div>
      </Card>
    )
  }

  if (size === 'sm') {
    return (
      <Card className={cn(base, 'gap-0 rounded-2xl border bg-card p-0 shadow-none! hover:bg-muted', className)}>
        <div className="flex flex-wrap items-start gap-x-4 gap-y-3 p-4">
          <ResourceImage src={resource.image_url} size="sm" className="size-12 shrink-0 rounded-lg" />
          {details}
          {corner}
          {action && <div className="self-center">{action}</div>}
        </div>
        {trayControls && <div className="border-t bg-muted/50 p-4">{trayControls}</div>}
      </Card>
    )
  }

  if (size === 'md') {
    return (
      <Card ref={cardRef} className={cn(base, 'gap-0 p-0 hover:shadow-md', className)}>
        <div className="relative p-4 pb-0">
          <ResourceImage src={resource.image_url} size="sm" className="aspect-video" />
          {corner && <div className="absolute top-6 right-6 rounded-full bg-card shadow-sm">{corner}</div>}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">{details}</div>
        {trayControls && <div className="border-t bg-muted/50 p-4">{trayControls}</div>}
      </Card>
    )
  }

  return (
    <Card className={cn(base, 'gap-4 p-4 hover:shadow-md md:flex-row md:gap-6', className)}>
      {/* The image fills whatever height the details and rail make, without adding to it. */}
      <div className="relative shrink-0 md:w-56">
        <ResourceImage src={resource.image_url} size="sm" className="aspect-video md:absolute md:inset-0 md:aspect-auto" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 md:py-2">{details}</div>
      {rail}
    </Card>
  )
}

function SavedBy({ count }: { count: number }) {
  return <p className="text-xs text-muted-foreground">{plural(count, 'organization')} saved this</p>
}

type DetailsProps = Pick<
  ResourceCardProps,
  'provider' | 'rating' | 'description' | 'meta' | 'ownRating' | 'reviewPath' | 'action' | 'reason' | 'to'
> & {
  /** lg: the reviews panel is dark. */
  completed?: boolean
  reasonMenu?: ReactNode
  /** md only: the mobile version, with the provider and community feedback stacked. */
  stacked?: boolean
  size: ResourceCardSize
  resource: Resource
  tags: boolean
}

/**
 * The part every size shares. sm and md: title, provider, tags, rating, note, reason. lg follows the
 * wide design: provider with a Published by label, then the title, tags, a note, and a panel with the
 * ratings and the Review resource button.
 */
function Details({
  size,
  resource,
  to,
  provider,
  rating,
  tags,
  description,
  meta,
  ownRating,
  reviewPath,
  action,
  reason,
  reasonMenu,
  stacked,
  completed,
}: DetailsProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const sm = size === 'sm'
  const lg = size === 'lg'
  const md = size === 'md'

  const title = (
    <h3
      className={cn(
        'font-heading leading-snug font-semibold',
        lg ? 'text-xl leading-tight' : md ? 'line-clamp-3 text-xl leading-tight' : 'line-clamp-2 text-sm',
      )}
    >
      {to ? (
        <Link to={to} className="outline-none after:absolute after:inset-0">
          {resource.name}
        </Link>
      ) : (
        resource.name
      )}
    </h3>
  )

  const providerLine = provider && (
    <div className={cn('flex min-w-0 items-center gap-3', md && 'min-w-32 flex-1')}>
      {!sm && <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className={lg || md ? 'size-9 shrink-0' : 'size-5 shrink-0'} />}
      {lg || md ? (
        <div className="flex min-w-0 flex-col">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
          <ProviderLink provider={provider} accountType={accountType} wrap={md} />
        </div>
      ) : (
        <p className="flex min-w-0 text-sm text-muted-foreground">
          <ProviderLink provider={provider} accountType={accountType} />
        </p>
      )}
    </div>
  )

  const tagList = tags && (
    <div className="flex flex-wrap gap-1.5">
      <Badge variant="secondary" className="max-w-full">
        <CategoryIcon category={resource.category} />
        <span className="truncate">{resource.category}</span>
      </Badge>
      {!sm && (
        <Badge variant="secondary" className="max-w-full">
          <CategoryIcon category={resource.category} />
          <span className="truncate">{resource.subcategory}</span>
        </Badge>
      )}
    </div>
  )

  const note = meta && <p className="text-sm text-muted-foreground">{meta}</p>

  if (size === 'md') {
    return (
      <>
        {title}
        {tagList}
        {reason && (
          <div className="flex flex-col gap-1 rounded-xl bg-muted px-4 py-3 text-sm leading-snug">
            <p>
              <b className="font-semibold">Why this?</b> {reason}
            </p>
            {reasonMenu && <div className="relative z-10 flex justify-end">{reasonMenu}</div>}
          </div>
        )}
        {note}
        {(providerLine || rating) && !stacked && (
          <div className="mt-auto flex flex-wrap items-start justify-between gap-x-4 gap-y-3 pt-1">
            {providerLine}
            {rating && (
              <div className="flex shrink-0 flex-col gap-1">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Community feedback</span>
                <RatingLine rating={rating} />
              </div>
            )}
          </div>
        )}
        {(provider || rating) && stacked && (
          <div className="mt-auto flex flex-col gap-4 pt-1">
            {provider && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
                <div className="flex min-w-0 items-center gap-3">
                  <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-10 shrink-0" />
                  <ProviderLink provider={provider} accountType={accountType} className="text-base" wrap />
                </div>
              </div>
            )}
            {rating && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Community feedback</span>
                <RatingLine rating={rating} large />
              </div>
            )}
          </div>
        )}
        {action && <div className="relative z-10 flex flex-col">{action}</div>}
      </>
    )
  }

  // lg: provider, title, tags and the published date, then a lighter panel with the ratings.
  if (lg) {
    const showReviews = rating || ownRating !== undefined
    return (
      <>
        {providerLine}
        {title}
        {tagList}
        {note}
        {showReviews && (
          <div
            className={cn(
              'relative z-10 mt-auto flex flex-wrap items-center gap-x-10 gap-y-3 rounded-2xl p-4',
              completed ? 'dark bg-card text-card-foreground' : 'bg-muted/50',
            )}
          >
            <LgRatings rating={rating} ownRating={ownRating} reviewPath={reviewPath} />
          </div>
        )}
      </>
    )
  }

  return (
    <div className={cn('flex min-w-0 flex-1 flex-col', sm ? 'min-w-40 gap-1.5' : 'gap-2')}>
      {title}
      {providerLine}
      {sm && description && <p className="line-clamp-2 text-sm text-muted-foreground">{resource.description}</p>}
      {tagList}
      {rating && <RatingLine rating={rating} />}
      {note}
      {reason && (
        <div className="flex flex-col gap-1 rounded-xl bg-muted px-3 py-2 text-sm leading-snug">
          <p>
            <b className="font-semibold">Why this?</b> {reason}
          </p>
          {reasonMenu && <div className="relative z-10 flex justify-end">{reasonMenu}</div>}
        </div>
      )}
    </div>
  )
}

function ProviderLink({
  provider,
  accountType,
  className,
  wrap = false,
}: {
  provider: NonNullable<ResourceCardProps['provider']>
  accountType: Parameters<typeof organizationPath>[0]
  className?: string
  /** Let a long name run to two lines instead of cutting it off. */
  wrap?: boolean
}) {
  return (
    <Link
      to={organizationPath(accountType, provider.id)}
      className={cn(
        'relative z-10 text-sm text-muted-foreground hover:text-foreground hover:underline',
        wrap ? 'line-clamp-2' : 'truncate',
        className,
      )}
    >
      {provider.name}
    </Link>
  )
}

/** One star, the average out of 5 and the review count: "★ 4.5 / 5 · 25 reviews". */
function RatingLine({
  rating,
  hideCount = false,
  large = false,
}: {
  rating: { average: number | null; count: number }
  hideCount?: boolean
  large?: boolean
}) {
  if (rating.average === null) return <p className={cn('text-muted-foreground', large ? 'text-sm' : 'text-xs')}>No ratings yet</p>
  return (
    <p className={cn('flex items-center gap-1.5 text-muted-foreground', large ? 'text-sm' : 'text-xs')}>
      <Star className={cn('shrink-0 fill-current text-foreground', large ? 'size-4' : 'size-3.5')} aria-hidden />
      <span className="font-medium whitespace-nowrap text-foreground">{rating.average.toFixed(1)} / 5</span>
      {!hideCount && <span className="whitespace-nowrap">· {plural(rating.count, 'review')}</span>}
    </p>
  )
}

/** The status picker for a card: this organization's status for the resource, disabled until it is saved. */
function CardStatus({ resource, className }: { resource: Resource; className?: string }) {
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, s.session.communityPartnerId, resource.id)))
  return (
    <StatusSelect resourceId={resource.id} status={placement?.item.status} resourceName={resource.name} size="sm" className={className} />
  )
}

/** The community rating and this organization's own review, each under a small label. */
function LgRatings({
  rating,
  ownRating,
  reviewPath,
}: {
  rating?: { average: number | null; count: number }
  ownRating?: number | null
  reviewPath?: string
}) {
  return (
    <>
      {rating && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Community</span>
          <RatingLine rating={rating} />
        </div>
      )}
      {ownRating !== undefined && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Your review</span>
          {ownRating !== null ? (
            <RatingLine rating={{ average: ownRating, count: 1 }} hideCount />
          ) : reviewPath ? (
            // No review yet: five empty stars. Hover fills them up to that star; a click opens the review with that rating.
            <RateResource giveFeedbackPath={reviewPath} size="xs" caption={false} />
          ) : (
            <span className="text-sm text-muted-foreground">Not reviewed yet</span>
          )}
        </div>
      )}
    </>
  )
}
`,Ur=`import { ArrowUpRight, Check, UsersRound, type LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { Audience, Resource } from '@/domain/types'
import { cn } from '@/lib/utils'
import { GOAL_ICONS } from './resource-icons'

interface ResourceFitProps {
  resource: Resource
  /** The audiences on the signed-in partner's profile. Any the resource is also for show as matched. */
  yours: readonly Audience[]
}

/**
 * Who the resource is for, what it helps with and its community goals: the fields guided matching uses.
 * Audiences have no icons of their own, so no community is reduced to a symbol.
 */
export function ResourceFit({ resource, yours }: ResourceFitProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6">
        <h2 className="font-heading text-lg font-semibold">Is it a fit for your community?</h2>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
          <FitGroup title="Who it’s for">
            {resource.audiences.map((a) => (
              <AudienceItem key={a} label={a} matched={yours.includes(a)} />
            ))}
          </FitGroup>
          <FitGroup title={resource.community_goals.length > 1 ? 'Community goals' : 'Community goal'}>
            {resource.community_goals.map((g) => (
              <FitItem key={g} icon={GOAL_ICONS[g]} label={g} />
            ))}
          </FitGroup>
          <section className="flex flex-col gap-4">
            <h3 className="border-b pb-3 font-heading text-base font-semibold">Tagged with</h3>
            <ul className="flex flex-wrap gap-1.5">
              {resource.tags.map((t) => (
                <li key={t}>
                  <Badge variant="outline">{t}</Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <dl className="flex min-w-0 flex-col gap-3 text-sm">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <dt className="text-muted-foreground">Link</dt>
              <dd className="min-w-0">
                <a href={resource.link} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
                  {resource.link}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <a href={resource.link} target="_blank" rel="noreferrer">
              View resource
              <ArrowUpRight />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function FitGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="border-b pb-3 font-heading text-base font-semibold">{title}</h3>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}

function FitItem({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 text-sm leading-snug font-medium">{label}</span>
    </li>
  )
}

/**
 * An audience, matched or not against the partner's profile. A match is a filled check with
 * "Matches your organization"; no match looks like any other item in the card.
 */
function AudienceItem({ label, matched }: { label: string; matched: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <span
        aria-hidden
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-full',
          matched ? 'bg-primary text-primary-foreground' : 'bg-muted',
        )}
      >
        {matched ? <Check className="size-5" /> : <UsersRound className="size-5" />}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 text-sm leading-snug">
        <span className="font-medium">{label}</span>
        {matched && <span className="text-xs font-semibold">Matches your organization</span>}
      </span>
    </li>
  )
}
`,Wr=`import {
  BriefcaseBusiness,
  ChartColumn,
  HandCoins,
  HandHeart,
  Handshake,
  HeartPulse,
  Languages,
  Megaphone,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import type { CommunityGoal } from '@/domain/types'

export const GOAL_ICONS: Record<CommunityGoal, LucideIcon> = {
  'Education and awareness': Megaphone,
  'Capacity building': TrendingUp,
  'Service delivery': HandHeart,
  'Health outcomes': HeartPulse,
  'Language access': Languages,
  'Community engagement': UsersRound,
  'Workforce support': BriefcaseBusiness,
  'Data and evaluation': ChartColumn,
  'Funding and sustainability': HandCoins,
  'Partnerships and networks': Handshake,
}
`,Gr=`import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ResourceImageProps {
  /** The resource's \`image_url\`. Without it, a "No image yet" stand-in shows. */
  src?: string
  /** Set the size and aspect ratio here, for example \`aspect-video\`. */
  className?: string
  /** \`sm\` drops the caption, for cards. */
  size?: 'default' | 'sm'
}

/** A resource's image, cropped to fill its box. Decorative: the resource's name is always beside it. */
export function ResourceImage({ src, className, size = 'default' }: ResourceImageProps) {
  if (src) {
    return (
      <div className={cn('relative overflow-hidden rounded-lg bg-muted', className)}>
        <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label="No image yet"
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted text-muted-foreground',
        className,
      )}
    >
      <ImageOff className={size === 'sm' ? 'size-6' : 'size-8'} aria-hidden />
      {size === 'default' && <span className="text-sm">No image yet</span>}
    </div>
  )
}
`,Kr=`import { Bookmark, BookmarkCheck, BookmarkX, ChevronDown, Plus } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { useShallow } from 'zustand/react/shallow'
import { myResourcesPaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { savedPlacement } from '@/domain/selectors'
import { StatusSelect } from '@/components/my-resources/status-select'
import type { ResourceId } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

/**
 * Save a resource to one of the partner's lists, following claude/lists.md:
 * choose a list or create one; it's added as "Want to use" (or moved, if it was
 * on another list). Once saved, the status dropdown below changes its status.
 * The user chose this over the spec's "Have you already used this?" prompt.
 * Every save shows a success toast with Undo and View list (user decision, December 2026).
 */
interface SaveToListProps {
  resourceId: ResourceId
  /** Names the controls for screen readers when several share a page. */
  resourceName?: string
  /**
   * full: "Saved to <list>" and the status picker (resource page).
   * compact: just the list's name, no status picker (cards that place it themselves).
   * icon: an icon button only, for cards already shown inside their list.
   */
  display?: 'full' | 'compact' | 'icon'
  /** full only: shown between the list button and the status picker. */
  between?: ReactNode
  /** full only: show the status picker before the resource is saved too, disabled. */
  alwaysShowStatus?: boolean
  /** full only: a large filled button, where saving is the page's main action. */
  prominent?: boolean
}

export function SaveToList({
  resourceId,
  resourceName,
  display = 'full',
  between,
  alwaysShowStatus = false,
  prominent = false,
}: SaveToListProps) {
  const compact = display !== 'full'
  const communityPartnerId = useDemoStore((s) => s.session.communityPartnerId)
  const lists = useDemoStore(useShallow((s) => s.data.lists.filter((l) => l.community_partner_id === s.session.communityPartnerId)))
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, communityPartnerId, resourceId)))
  const { saveToList, saveToNewList, removeFromList, undoSave } = useDemoStore(
    useShallow((s) => ({
      saveToList: s.saveToList,
      saveToNewList: s.saveToNewList,
      removeFromList: s.removeFromList,
      undoSave: s.undoSave,
    })),
  )
  const navigate = useNavigate()

  /** The toast after a save. Undo puts the resource back as it was (and deletes a list made for it). */
  const confirmSave = (listId: string, listName: string, createdListId?: string) => {
    const previous = placement?.item
    toast.success(\`\${previous ? 'Moved' : 'Saved'} to \${listName}\`, {
      description: resourceName,
      cancel: { label: 'Undo', onClick: () => undoSave(resourceId, previous, createdListId) },
      action: { label: 'View list', onClick: () => navigate(myResourcesPaths.list(listId)) },
    })
  }

  const [newListOpen, setNewListOpen] = useState(false)
  const [newListName, setNewListName] = useState('')
  const choose = (listId: string) => {
    if (listId === placement?.list.id) return
    saveToList(resourceId, listId)
    confirmSave(listId, lists.find((l) => l.id === listId)?.name ?? 'your list')
  }

  const createAndSave = (event: FormEvent) => {
    event.preventDefault()
    const name = newListName.trim()
    if (!name) return
    const listId = saveToNewList(resourceId, name)
    confirmSave(listId, name, listId)
    setNewListOpen(false)
    setNewListName('')
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {display === 'icon' ? (
            <Button
              variant="ghost"
              size="sm"
              className="gap-0.5 px-1.5"
              aria-label={
                placement
                  ? \`Change list for \${resourceName ?? 'this resource'}, now \${placement.list.name}\`
                  : \`Save \${resourceName ?? 'this resource'} to a list\`
              }
            >
              {placement ? <BookmarkCheck /> : <Bookmark />}
              <ChevronDown className="size-3.5! text-muted-foreground" />
            </Button>
          ) : (
            <Button
              variant={placement ? 'secondary' : prominent ? 'default' : 'outline'}
              size={compact ? 'sm' : prominent ? 'lg' : 'default'}
              className="w-full"
              aria-label={compact && placement ? \`List for \${resourceName ?? 'this resource'}: \${placement.list.name}\` : undefined}
            >
              {placement ? <BookmarkCheck /> : <Bookmark />}
              <span className="truncate">
                {placement ? (compact ? placement.list.name : \`Saved to \${placement.list.name}\`) : 'Save to list'}
              </span>
              <ChevronDown className="ml-auto" />
            </Button>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align={display === 'icon' ? 'end' : 'start'} className="w-64">
          <DropdownMenuLabel className="text-xs text-muted-foreground">
            {placement ? 'Move to another list' : 'Save to a list'}
          </DropdownMenuLabel>
          {lists.length === 0 && <p className="px-2 py-1.5 text-sm text-muted-foreground">You don't have any lists yet.</p>}
          <DropdownMenuRadioGroup value={placement?.list.id ?? ''} onValueChange={choose}>
            {lists.map((l) => (
              <DropdownMenuRadioItem key={l.id} value={l.id}>
                {l.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setNewListOpen(true)}>
            <Plus />
            New list…
          </DropdownMenuItem>
          {placement && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => removeFromList(resourceId)}>
                <BookmarkX />
                Remove from My Resources
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {display === 'full' && between}
      {(placement || alwaysShowStatus) && !compact && (
        <StatusSelect resourceId={resourceId} status={placement?.item.status} resourceName={resourceName} className="w-full" />
      )}

      <Dialog open={newListOpen} onOpenChange={setNewListOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={createAndSave} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>New list</DialogTitle>
              <DialogDescription>
                {placement
                  ? \`This resource will move from \${placement.list.name} to the new list.\`
                  : 'This resource will be saved to the new list.'}
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label htmlFor="new-list-name">List name</Label>
              <Input
                id="new-list-name"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="For example, Fall outreach"
                autoComplete="off"
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setNewListOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!newListName.trim()}>
                Create and save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
`,qr=`import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  /** 0 to 5. Shown to the nearest whole star. Null shows five empty stars. */
  value: number | null
  size?: 'default' | 'sm' | 'lg'
  className?: string
}

/** A read-only star rating. */
export function StarRating({ value, size = 'default', className }: StarRatingProps) {
  const filled = value === null ? 0 : Math.round(value)
  return (
    <span
      role="img"
      aria-label={value === null ? 'Not rated' : \`\${Number(value.toFixed(1))} out of 5 stars\`}
      className={cn('flex items-center gap-0.5', className)}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            size === 'sm' ? 'size-3.5' : size === 'lg' ? 'size-7' : 'size-5',
            i < filled ? 'fill-foreground text-foreground' : 'text-muted-foreground/40',
          )}
        />
      ))}
    </span>
  )
}
`,Jr=`import { MessageSquareReply } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import type { ResourceUpdate } from '@/domain/types'
import { formatDate } from '@/lib/format'

interface UpdateEntryProps {
  update: ResourceUpdate
  /** Name the resource, for lists that mix resources (a Provider's profile). \`to\` links it. */
  resource?: { name: string; to?: string }
}

/** One update a Provider published for a resource. */
export function UpdateEntry({ update, resource }: UpdateEntryProps) {
  return (
    <article className="flex flex-col gap-1">
      {resource && (
        <span className="text-xs text-muted-foreground">
          {resource.to ? (
            <Link to={resource.to} className="underline underline-offset-4">
              {resource.name}
            </Link>
          ) : (
            resource.name
          )}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-medium">{update.title}</h3>
        {update.prompted_by_feedback && (
          <Badge variant="secondary">
            <MessageSquareReply aria-hidden />
            In response to feedback
          </Badge>
        )}
      </div>
      <p className="text-sm text-muted-foreground">{update.summary}</p>
      <time dateTime={update.published_on} className="text-xs text-muted-foreground">
        {formatDate(update.published_on)}
      </time>
    </article>
  )
}
`,Yr=`import * as React from "react"
import { cn } from "cn"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger relative flex flex-1 items-center justify-start gap-2 rounded-lg border border-transparent py-2.5 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:after:border-ring disabled:pointer-events-none disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          className
        )}
        {...props}
      >
        <ChevronDownIcon data-slot="accordion-trigger-icon" className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
        <ChevronUpIcon data-slot="accordion-trigger-icon" className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          "h-(--radix-accordion-content-height) pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
`,Xr=`import * as React from "react"
import { cn } from "cn"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"

function AlertDialog({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> & {
  size?: "default" | "sm"
}) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(
          "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Action
        data-slot="alert-dialog-action"
        className={cn(className)}
        {...props}
      />
    </Button>
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <Button variant={variant} size={size} asChild>
      <AlertDialogPrimitive.Cancel
        data-slot="alert-dialog-cancel"
        className={cn(className)}
        {...props}
      />
    </Button>
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
`,Zr=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
`,Qr=`import * as React from "react"
import { cn } from "cn"
import { Avatar as AvatarPrimitive } from "radix-ui"

function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
`,$r=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
`,ei=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border-2 border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-card hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-2 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-7 gap-1 px-3 text-xs has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3.5 text-[0.8rem] has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-6 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
`,ti=`import * as React from "react"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-3xl bg-card py-(--card-spacing) text-sm text-card-foreground shadow-tile [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-3xl *:[img:last-child]:rounded-b-3xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-3xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-3xl border-t bg-muted/50 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
`,ni=`import * as React from "react"
import { cn } from "cn"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { CheckIcon } from "lucide-react"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
`,ri=`"use client"

import * as React from "react"
import { cn } from "cn"
import { Dialog as DialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close data-slot="dialog-close" asChild>
            <Button
              variant="ghost"
              className="absolute top-2 right-2"
              size="icon-sm"
            >
              <XIcon
              />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-base leading-none font-medium",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
`,ii=`import * as React from "react"
import { cn } from "cn"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { CheckIcon, ChevronRightIcon } from "lucide-react"

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        className={cn("z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:overflow-hidden data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span
        className="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn("z-50 min-w-[96px] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
`,ai=`import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center gap-2", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "font-heading text-sm font-medium tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
`,oi=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 has-disabled:[&:not(:has([popover]_:disabled))]:bg-input/50 has-disabled:[&:not(:has([popover]_:disabled))]:opacity-50 dark:has-disabled:[&:not(:has([popover]_:disabled))]:bg-input/80 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:border-ring has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:border-destructive has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-3 has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
`,si=`import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
`,ci=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { Separator } from "@/components/ui/separator"

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        "group/item-group flex w-full flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border",
        muted: "border-transparent bg-muted/50",
      },
      size: {
        default: "gap-2.5 px-3 py-2.5",
        sm: "gap-2.5 px-3 py-2.5",
        xs: "gap-2 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0 in-data-[slot=menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return (
    <Comp
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cn(itemVariants({ variant, size, className }))}
      {...props}
    />
  )
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image:
          "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-left text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
`,li=`"use client"

import * as React from "react"
import { cn } from "cn"
import { Label as LabelPrimitive } from "radix-ui"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
`,ui=`import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { ChevronDownIcon } from "lucide-react"

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon className="relative top-px ml-1 size-3 transition duration-300 group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-1 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:ring-1 group-data-[viewport=false]/navigation-menu:ring-foreground/10 group-data-[viewport=false]/navigation-menu:duration-300 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none md:absolute md:w-auto group-data-[viewport=false]/navigation-menu:data-open:animate-in group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div
      className={cn(
        "absolute top-full left-0 isolate z-50 flex justify-center"
      )}
    >
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center relative mt-1.5 h-(--radix-navigation-menu-viewport-height) w-full overflow-hidden rounded-lg bg-popover text-popover-foreground shadow ring-1 ring-foreground/10 duration-100 md:w-(--radix-navigation-menu-viewport-width) data-open:animate-in data-open:zoom-in-90 data-closed:animate-out data-closed:zoom-out-90",
          className
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
`,di=`import * as React from "react"
import { cn } from "cn"
import { Select as SelectPrimitive } from "radix-ui"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react"

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", position ==="popper"&&"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          className={cn(
            "data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)",
            position === "popper" && ""
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
`,fi=`import * as React from "react"
import { cn } from "cn"
import { Separator as SeparatorPrimitive } from "radix-ui"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
`,pi=`"use client"

import * as React from "react"
import { cn } from "cn"
import { Dialog as SheetPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-[side=bottom]:data-open:slide-in-from-bottom-10 data-[side=left]:data-open:slide-in-from-left-10 data-[side=right]:data-open:slide-in-from-right-10 data-[side=top]:data-open:slide-in-from-top-10 data-closed:animate-out data-closed:fade-out-0 data-[side=bottom]:data-closed:slide-out-to-bottom-10 data-[side=left]:data-closed:slide-out-to-left-10 data-[side=right]:data-closed:slide-out-to-right-10 data-[side=top]:data-closed:slide-out-to-top-10",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" asChild>
            <Button
              variant="ghost"
              className="absolute top-3 right-3"
              size="icon-sm"
            >
              <XIcon
              />
              <span className="sr-only">Close</span>
            </Button>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
`,mi=`"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      // The app has no dark mode, so toasts stay light (next-themes removed).
      theme="light"
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
`,hi=`"use client"

import * as React from "react"
import { cn } from "cn"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
`,gi=`import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
`,_i=`import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
`,vi=`"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
`,yi=`/** Minimal RFC 4180 parser: quoted fields, escaped quotes, commas and newlines in quotes. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"'
        i++
      } else if (ch === '"') {
        quoted = false
      } else {
        field += ch
      }
    } else if (ch === '"') {
      quoted = true
    } else if (ch === ',') {
      row.push(field)
      field = ''
    } else if (ch === '\\n' || ch === '\\r') {
      if (ch === '\\r' && text[i + 1] === '\\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += ch
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }

  const [header, ...body] = rows.filter((r) => r.some((cell) => cell.trim() !== ''))
  return body.map((cells) =>
    Object.fromEntries(header.map((key, i) => [key.trim(), (cells[i] ?? '').trim()])),
  )
}
`,bi=`// Seed data. The CSVs in /data are the source; they are bundled at build time.
// See scripts/generate-data.py (how they were made) and scripts/validate-data.mjs (rules).
import providersCsv from '../../data/providers.csv?raw'
import communityPartnersCsv from '../../data/community-partners.csv?raw'
import resourcesCsv from '../../data/resources.csv?raw'
import feedbackCsv from '../../data/feedback.csv?raw'
import listsCsv from '../../data/lists.csv?raw'
import listItemsCsv from '../../data/list-items.csv?raw'
import usageEventsCsv from '../../data/usage-events.csv?raw'
import resourceUpdatesCsv from '../../data/resource-updates.csv?raw'
import linksCsv from '../../data/links.csv?raw'
import recentSearchesCsv from '../../data/recent-searches.csv?raw'
import recentViewsCsv from '../../data/recent-views.csv?raw'
import guidedSearchesCsv from '../../data/guided-searches.csv?raw'
import type {
  CommunityPartner,
  DemoData,
  Feedback,
  GuidedSearch,
  Link,
  List,
  ListItem,
  Provider,
  Resource,
  ResourceUpdate,
  RecentSearch,
  RecentView,
  UsageEvent,
} from '@/domain/types'
import { parseCsv } from './csv'

const logoUrls = import.meta.glob('../../data/logos/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Map a CSV \`logo_url\` such as \`logos/cp-001.svg\` to its bundled URL. */
function logo(path: string): string {
  return logoUrls[\`../../data/\${path}\`] ?? ''
}

const imageUrls = import.meta.glob('../../data/resource images/*.{png,jpg,jpeg,JPG}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Map a CSV \`image_url\` such as \`resource images/teachers.png\` to its bundled URL. */
function resourceImage(path: string): string {
  return imageUrls[\`../../data/\${path}\`] ?? ''
}

const list = (value: string) =>
  value
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
const orNull = (value: string) => (value === '' ? null : value)
const numOrNull = (value: string) => (value === '' ? null : Number(value))

function toProvider(r: Record<string, string>): Provider {
  return {
    ...(r as unknown as Provider),
    logo_url: logo(r.logo_url),
    populations_served: list(r.populations_served),
    resources_and_expertise: list(r.resources_and_expertise),
    adaptable: r.adaptable as Provider['adaptable'],
  }
}

function toCommunityPartner(r: Record<string, string>): CommunityPartner {
  return {
    ...(r as unknown as CommunityPartner),
    logo_url: logo(r.logo_url),
    geographic_area: list(r.geographic_area),
    populations_served: list(r.populations_served),
    audiences: list(r.audiences) as CommunityPartner['audiences'],
    staff_count: Number(r.staff_count),
    year_founded: Number(r.year_founded),
  }
}

function toResource(r: Record<string, string>): Resource {
  return {
    id: r.id as Resource['id'],
    provider_id: r.provider_id as Resource['provider_id'],
    name: r.name,
    category: r.category,
    subcategory: r.subcategory,
    tags: list(r.tags),
    description: r.description,
    link: r.link,
    image_url: resourceImage(r.image_url),
    community_goals: list(r.community_goals) as Resource['community_goals'],
    audiences: list(r.audiences) as Resource['audiences'],
    barriers: list(r.barriers) as Resource['barriers'],
    published_on: r.published_on,
  }
}

function toFeedback(r: Record<string, string>): Feedback {
  return {
    id: r.id,
    resource_id: r.resource_id as Feedback['resource_id'],
    community_partner_id: r.community_partner_id as Feedback['community_partner_id'],
    submitted_on: r.submitted_on,
    used: r.used as Feedback['used'],
    not_used_reason: orNull(r.not_used_reason),
    experience_rating: numOrNull(r.experience_rating),
    goal: orNull(r.goal),
    goal_helpfulness: numOrNull(r.goal_helpfulness),
    goal_helpfulness_comment: orNull(r.goal_helpfulness_comment),
    community_fit: numOrNull(r.community_fit),
    community_fit_comment: orNull(r.community_fit_comment),
    suggested_change: orNull(r.suggested_change),
    suggested_change_comment: orNull(r.suggested_change_comment),
    would_recommend: orNull(r.would_recommend) as Feedback['would_recommend'],
    recommend_reason: orNull(r.recommend_reason),
    private_note: orNull(r.private_note),
  }
}

function toResourceUpdate(r: Record<string, string>): ResourceUpdate {
  return {
    id: r.id,
    resource_id: r.resource_id as ResourceUpdate['resource_id'],
    provider_id: r.provider_id as ResourceUpdate['provider_id'],
    published_on: r.published_on,
    title: r.title,
    summary: r.summary,
    prompted_by_feedback: r.prompted_by_feedback === 'Yes',
  }
}

// Generated CSVs have no list-valued or nullable columns, so rows map directly.
const asList = (r: Record<string, string>) => r as unknown as List
const asListItem = (r: Record<string, string>) => r as unknown as ListItem
const asUsageEvent = (r: Record<string, string>) => r as unknown as UsageEvent
const asLink = (r: Record<string, string>) => r as unknown as Link
const asRecentSearch = (r: Record<string, string>) => r as unknown as RecentSearch
const asRecentView = (r: Record<string, string>) => r as unknown as RecentView
const asGuidedSearch = (r: Record<string, string>) => r as unknown as GuidedSearch

const SEED: DemoData = Object.freeze({
  providers: parseCsv(providersCsv).map(toProvider),
  communityPartners: parseCsv(communityPartnersCsv).map(toCommunityPartner),
  resources: parseCsv(resourcesCsv).map(toResource),
  feedback: parseCsv(feedbackCsv).map(toFeedback),
  lists: parseCsv(listsCsv).map(asList),
  listItems: parseCsv(listItemsCsv).map(asListItem),
  usageEvents: parseCsv(usageEventsCsv).map(asUsageEvent),
  resourceUpdates: parseCsv(resourceUpdatesCsv).map(toResourceUpdate),
  links: parseCsv(linksCsv).map(asLink),
  guidedSearches: parseCsv(guidedSearchesCsv).map(asGuidedSearch),
  recentSearches: parseCsv(recentSearchesCsv).map(asRecentSearch),
  recentViews: parseCsv(recentViewsCsv).map(asRecentView),
  notInterested: [],
})

/** A fresh deep copy of the seed, so state can never mutate it. */
export function createSeed(): DemoData {
  return structuredClone(SEED)
}
`,xi=`// Explore: filtering, sorting and recommendations. Pure functions over DemoData.
import { toggle } from '@/lib/toggle'
import { resourceRating, savedByCount } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  EXPLORE_SORTS,
  type Category,
  type CommunityGoal,
  type CommunityPartnerId,
  type DemoData,
  type ExploreSort,
  type Resource,
} from './types'

export type ExploreTab = 'recommended' | 'new' | 'browse'

/** Explore's state. It lives in the URL, so history, the back link and saved searches all work. */
export interface ExploreFilters {
  query: string
  /** Picked types (multi-select, user decision). */
  categories: Category[]
  /**
   * Picked subcategories (multi-select), each within a picked type. A type with
   * subcategories picked filters by just those; otherwise by the whole type.
   */
  subcategories: string[]
  /** Picked community goals (multi-select, user decision): a resource with any of them matches. */
  goals: CommunityGoal[]
  /** Who it's for (multi-select): a resource for any of them matches. */
  audiences: Audience[]
  /** What it helps with (multi-select): a resource helping with any of them matches. */
  barriers: Barrier[]
  sort: ExploreSort
  /**
   * The guided search ("Help me find a resource") these results came from, by id, for the
   * banner back to it. Not a filter: it stays as filters change.
   */
  fromFind: string
}

/** History state on Explore links. findMoved: results from Help me find a resource just ended, so point to Saved searches. */
export interface ExploreNavState {
  findMoved?: boolean
}

/** No filters at all, keeping a sort. */
export const noFilters = (sort: ExploreSort = DEFAULT_SORT): ExploreFilters => ({
  query: '',
  categories: [],
  subcategories: [],
  goals: [],
  audiences: [],
  barriers: [],
  sort,
  fromFind: '',
})

export const DEFAULT_SORT: ExploreSort = 'completed'

const isCategory = (v: string | null): v is Category => v !== null && v in CATEGORIES
const isGoal = (v: string | null): v is CommunityGoal => COMMUNITY_GOALS.includes(v as CommunityGoal)
const isAudience = (v: string | null): v is Audience => AUDIENCES.includes(v as Audience)
const isBarrier = (v: string | null): v is Barrier => BARRIERS.includes(v as Barrier)
const isSort = (v: string | null): v is ExploreSort => v !== null && v in EXPLORE_SORTS

/** Explore's two views: Resources (the default) and Organizations. */
export type ExploreView = 'resources' | 'organizations'

export const readExploreView = (params: URLSearchParams): ExploreView =>
  params.get('view') === 'organizations' ? 'organizations' : 'resources'

export function readTab(params: URLSearchParams): ExploreTab {
  const tab = params.get('tab')
  return tab === 'new' || tab === 'browse' ? tab : 'recommended'
}

/** The subcategories of a type. */
export const subcategoriesOf = (category: Category): readonly string[] => CATEGORIES[category]

/** The type a subcategory belongs to. */
export function categoryOf(subcategory: string): Category | undefined {
  return (Object.keys(CATEGORIES) as Category[]).find((c) => subcategoriesOf(c).includes(subcategory))
}

/** Keeps only known types, and subcategories whose type is picked; no repeats. */
function cleanTypes(categories: (string | null)[], subcategories: string[]) {
  const cats = [...new Set(categories.filter(isCategory))]
  const subs = [...new Set(subcategories)].filter((s) => {
    const c = categoryOf(s)
    return c !== undefined && cats.includes(c)
  })
  return { categories: cats, subcategories: subs }
}

/** Reads filters from the URL, ignoring anything unknown. */
export function readFilters(params: URLSearchParams): ExploreFilters {
  const sort = params.get('sort')
  return {
    query: params.get('q')?.trim() ?? '',
    ...cleanTypes(params.getAll('type'), params.getAll('sub')),
    goals: [...new Set(params.getAll('goal').filter(isGoal))],
    audiences: [...new Set(params.getAll('for').filter(isAudience))],
    barriers: [...new Set(params.getAll('barrier').filter(isBarrier))],
    sort: isSort(sort) ? sort : DEFAULT_SORT,
    fromFind: params.get('from_find') ?? '',
  }
}

/** Picks or unpicks a type. Unpicking it also drops its subcategories. */
export function toggleCategory(f: ExploreFilters, category: Category): Pick<ExploreFilters, 'categories' | 'subcategories'> {
  if (!f.categories.includes(category)) return { categories: [...f.categories, category], subcategories: f.subcategories }
  return {
    categories: f.categories.filter((c) => c !== category),
    subcategories: f.subcategories.filter((s) => categoryOf(s) !== category),
  }
}

/** Picks or unpicks a subcategory (its type is picked too). */
export function toggleSubcategory(f: ExploreFilters, sub: string): Pick<ExploreFilters, 'categories' | 'subcategories'> {
  const category = categoryOf(sub)!
  const categories = f.categories.includes(category) ? f.categories : [...f.categories, category]
  return { categories, subcategories: toggle(f.subcategories, sub) }
}

/** The multi-select groups that are plain lists: community goals, who it's for and what it helps with. */
export type ExploreListKey = 'goals' | 'audiences' | 'barriers'

/** Picks or unpicks a community goal, audience or barrier. */
export function toggleFilter<K extends ExploreListKey>(f: ExploreFilters, key: K, value: ExploreFilters[K][number]): Partial<ExploreFilters> {
  return { [key]: toggle(f[key] as string[], value) }
}

/**
 * The filters that are on, as removable tags (Resources and Explore's picks): each with the change
 * that removes it. A type with subcategories picked shows only those; removing the last one removes the type too.
 */
export function filterTags(f: ExploreFilters): { label: string; clear: Partial<ExploreFilters> }[] {
  const tags: { label: string; clear: Partial<ExploreFilters> }[] = []
  if (f.query) tags.push({ label: \`“\${f.query}”\`, clear: { query: '' } })
  for (const category of f.categories) {
    const subs = pickedSubs(f, category)
    if (!subs.length) tags.push({ label: category, clear: toggleCategory(f, category) })
    for (const sub of subs) {
      tags.push({ label: sub, clear: subs.length === 1 ? toggleCategory(f, category) : toggleSubcategory(f, sub) })
    }
  }
  for (const key of ['goals', 'audiences', 'barriers'] as const) {
    for (const value of f[key]) tags.push({ label: value, clear: toggleFilter(f, key, value) })
  }
  return tags
}

/** Picked subcategories within one type. */
export const pickedSubs = (f: ExploreFilters, category: Category) =>
  f.subcategories.filter((s) => categoryOf(s) === category)

/** The URL search for a tab and filters. Defaults are left out to keep links short. */
export function exploreSearch(tab: ExploreTab, filters: Partial<ExploreFilters> = {}): string {
  const p = new URLSearchParams()
  if (tab !== 'recommended') p.set('tab', tab)
  if (filters.query) p.set('q', filters.query)
  for (const c of filters.categories ?? []) p.append('type', c)
  for (const s of filters.subcategories ?? []) p.append('sub', s)
  for (const g of filters.goals ?? []) p.append('goal', g)
  for (const a of filters.audiences ?? []) p.append('for', a)
  for (const b of filters.barriers ?? []) p.append('barrier', b)
  if (filters.sort && filters.sort !== DEFAULT_SORT) p.set('sort', filters.sort)
  if (filters.fromFind) p.set('from_find', filters.fromFind)
  const s = p.toString()
  return s ? \`?\${s}\` : ''
}

/** Whether a saved search is exactly what's on screen (Browse tab). */
export function sameFilters(a: ExploreFilters, b: ExploreFilters): boolean {
  return (
    a.query.toLowerCase() === b.query.toLowerCase() &&
    sameSet(a.categories, b.categories) &&
    sameSet(a.subcategories, b.subcategories) &&
    sameSet(a.goals, b.goals) &&
    sameSet(a.audiences, b.audiences) &&
    sameSet(a.barriers, b.barriers) &&
    a.sort === b.sort
  )
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x))

export const hasFilters = (f: ExploreFilters) =>
  Boolean(f.query || f.categories.length || f.goals.length || f.audiences.length || f.barriers.length)

/** Types: any picked type matches; a type with picked subcategories matches only those. */
function matchesTypes(r: Resource, f: ExploreFilters): boolean {
  if (!f.categories.length) return true
  if (!f.categories.includes(r.category as Category)) return false
  const subs = pickedSubs(f, r.category as Category)
  return subs.length === 0 || subs.includes(r.subcategory)
}

/** Search covers the name, description, tags, type, goals and provider. Every word must match. */
function matchesQuery(data: DemoData, r: Resource, query: string): boolean {
  const words = query.toLowerCase().split(/\\s+/).filter(Boolean)
  if (!words.length) return true
  const provider = data.providers.find((p) => p.id === r.provider_id)?.name ?? ''
  const text = [r.name, r.description, r.tags.join(' '), r.category, r.subcategory, r.community_goals.join(' '), provider]
    .join(' ')
    .toLowerCase()
  return words.every((w) => text.includes(w))
}

/** Partners whose list status for this resource is "Completed use". */
export function completedCount(data: DemoData, resourceId: Resource['id']): number {
  return data.listItems.filter((i) => i.resource_id === resourceId && i.status === 'completed_use').length
}

export function filterResources(data: DemoData, f: ExploreFilters): Resource[] {
  return data.resources.filter(
    (r) =>
      matchesTypes(r, f) &&
      (!f.goals.length || f.goals.some((g) => r.community_goals.includes(g))) &&
      (!f.audiences.length || f.audiences.some((a) => r.audiences.includes(a))) &&
      (!f.barriers.length || f.barriers.some((b) => r.barriers.includes(b))) &&
      matchesQuery(data, r, f.query),
  )
}

export function sortResources(data: DemoData, resources: Resource[], sort: ExploreSort): Resource[] {
  const score = (r: Resource): number[] => {
    switch (sort) {
      case 'completed':
        return [completedCount(data, r.id), savedByCount(data, r.id)]
      case 'rated': {
        const { average, count } = resourceRating(data, r.id)
        return [average ?? -1, count]
      }
      case 'saved':
        return [savedByCount(data, r.id), completedCount(data, r.id)]
      case 'newest':
        return [Date.parse(r.published_on)]
    }
  }
  const scored = resources.map((r) => ({ r, s: score(r) }))
  scored.sort((a, b) => {
    for (let i = 0; i < a.s.length; i++) if (b.s[i] !== a.s[i]) return b.s[i] - a.s[i]
    return a.r.name.localeCompare(b.r.name)
  })
  return scored.map((x) => x.r)
}

/** Resources this partner has hidden with "Not interested". */
export function hiddenIds(data: DemoData, cpId: CommunityPartnerId): Set<string> {
  return new Set(data.notInterested.filter((n) => n.community_partner_id === cpId).map((n) => n.resource_id))
}

/**
 * Partners like this one: they serve at least one of the same populations,
 * or are the same size. Used by two of the recommendation rows.
 */
export function similarPartnerIds(data: DemoData, cpId: CommunityPartnerId): Set<string> {
  const me = data.communityPartners.find((c) => c.id === cpId)
  if (!me) return new Set()
  const pops = new Set(me.populations_served.map((p) => p.toLowerCase()))
  return new Set(
    data.communityPartners
      .filter(
        (c) =>
          c.id !== cpId &&
          (c.organization_size === me.organization_size || c.populations_served.some((p) => pops.has(p.toLowerCase()))),
      )
      .map((c) => c.id),
  )
}

export interface RecommendationRow {
  id: 'audience' | 'used' | 'rated'
  title: string
  /** Why these were picked, in plain words. */
  reason: string
  resources: Resource[]
}

const ROW_SIZE = 5

/**
 * "Recommended for you": three rows of up to five resources (user decision: simple rules).
 * Leaves out anything on the partner's lists or marked "Not interested", and never repeats a resource across rows.
 */
export function recommendations(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters): RecommendationRow[] {
  const me = data.communityPartners.find((c) => c.id === cpId)
  if (!me) return []
  const shown = new Set<string>()
  const pool = picksPool(data, cpId, filters)
  const take = (ranked: { r: Resource; score: number[] }[]) => {
    const picked = ranked
      .filter((x) => !shown.has(x.r.id) && x.score[0] > 0)
      .sort((a, b) => {
        for (let i = 0; i < a.score.length; i++) if (b.score[i] !== a.score[i]) return b.score[i] - a.score[i]
        return a.r.name.localeCompare(b.r.name)
      })
      .slice(0, ROW_SIZE)
      .map((x) => x.r)
    picked.forEach((r) => shown.add(r.id))
    return picked
  }

  // Fits your target audience: the provider serves populations this partner serves.
  const myPops = new Set(me.populations_served.map((p) => p.toLowerCase()))
  const audience = take(
    pool.map((r) => {
      const provider = data.providers.find((p) => p.id === r.provider_id)
      const overlap = provider?.populations_served.filter((p) => myPops.has(p.toLowerCase())).length ?? 0
      return { r, score: [overlap, resourceRating(data, r.id).average ?? 0] }
    }),
  )

  // Used by organizations like yours: saved by similar partners.
  const similar = similarPartnerIds(data, cpId)
  const used = take(
    pool.map((r) => {
      const by = new Set(
        data.listItems.filter((i) => i.resource_id === r.id && similar.has(i.community_partner_id)).map((i) => i.community_partner_id),
      )
      return { r, score: [by.size, completedCount(data, r.id)] }
    }),
  )

  // Highly rated by similar organizations: their average experience rating is 4 or more.
  const rated = take(
    pool.map((r) => {
      const ratings = data.feedback
        .filter((f) => f.resource_id === r.id && similar.has(f.community_partner_id) && f.experience_rating !== null)
        .map((f) => f.experience_rating as number)
      const avg = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0
      return { r, score: [avg >= 4 ? avg : 0, ratings.length] }
    }),
  )

  return [
    {
      id: 'audience',
      title: 'Fits your target audience',
      reason: 'From providers who serve the same communities you do.',
      resources: audience,
    },
    {
      id: 'used',
      title: 'Used by organizations like yours',
      reason: 'Saved by organizations that serve similar communities or are your size.',
      resources: used,
    },
    {
      id: 'rated',
      title: 'Highly rated by similar organizations',
      reason: 'Rated 4 or more by organizations like yours.',
      resources: rated,
    },
  ]
}

/**
 * "New" picks: the latest resources, newest first, leaving out anything on the partner's lists
 * or marked "Not interested" (the same rule as the other picks).
 */
export function newPicks(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters, size = ROW_SIZE): Resource[] {
  return sortResources(data, picksPool(data, cpId, filters), 'newest').slice(0, size)
}

/**
 * "Top matches" on Explore: the best matches for the tiles picked (most completed first, as
 * Resources sorts by default), leaving out the partner's saved and hidden resources like the other picks.
 */
export function topMatches(data: DemoData, cpId: CommunityPartnerId, filters: ExploreFilters, size = ROW_SIZE): Resource[] {
  return sortResources(data, picksPool(data, cpId, filters), DEFAULT_SORT).slice(0, size)
}

/**
 * What picks are chosen from: resources not on the partner's lists or marked "Not interested",
 * narrowed by Explore's tiles when any are picked.
 */
function picksPool(data: DemoData, cpId: CommunityPartnerId, filters?: ExploreFilters): Resource[] {
  const saved = new Set(data.listItems.filter((i) => i.community_partner_id === cpId).map((i) => i.resource_id))
  const hidden = hiddenIds(data, cpId)
  const pool = filters && hasFilters(filters) ? filterResources(data, filters) : data.resources
  return pool.filter((r) => !saved.has(r.id) && !hidden.has(r.id))
}

const orList = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : \`\${items.slice(0, -1).join(', ')} or \${items[items.length - 1]}\`

/**
 * A search in a few words, for chips, named like a saved search ("Farmworkers +2 · Language
 * access"): the keyword when there is one, otherwise the first of each group picked with how
 * many more there are, for at most two groups. The full sentence is \`describeFilters\`.
 */
export function describeFiltersShort(f: ExploreFilters): string {
  if (f.query) return \`“\${f.query}”\`
  const types = f.categories.flatMap((c) => {
    const subs = pickedSubs(f, c)
    return subs.length ? subs : [c]
  })
  const first = (items: string[]) => (items.length ? items[0] + (items.length > 1 ? \` +\${items.length - 1}\` : '') : '')
  const parts = [types, f.goals, f.audiences, f.barriers].map(first).filter(Boolean)
  return parts.slice(0, 2).join(' · ') || 'All resources'
}

/**
 * A search in words, as on Home's "Continue your last search":
 * "Resources matching “spanish” in Guides or Templates with goal Education and awareness".
 */
export function describeFilters(f: ExploreFilters): string {
  const types = f.categories.flatMap((c) => {
    const subs = pickedSubs(f, c)
    return subs.length ? subs : [c]
  })
  let text = 'Resources'
  if (f.query) text += \` matching “\${f.query}”\`
  if (types.length) text += \` in \${orList(types)}\`
  if (f.audiences.length) text += \` for \${orList(f.audiences)}\`
  if (f.goals.length) text += \` with goal \${orList(f.goals)}\`
  if (f.barriers.length) text += \` that help with \${orList(f.barriers.map((b) => b.toLowerCase()))}\`
  return text
}
`,Si=`// Give feedback (Community Partner): the question-by-question flow from the user story
// "Provide feedback on the resource". The step and answers live in the URL, so Back and a
// refresh work. Pure functions; saving goes through workflow.saveFeedback.
import type { Feedback, FeedbackUsed } from './types'

/** Every question, in order. "Yes" answers the rating and "No" the reason on the "used" question itself; the rest are only on "Yes". */
export const FEEDBACK_STEPS = ['used', 'goal', 'helped', 'fit', 'change', 'recommend', 'note'] as const
export type FeedbackStep = (typeof FEEDBACK_STEPS)[number]

/** Each question in a few words: for the progress bar and for where unfinished feedback stopped. */
export const FEEDBACK_STEP_LABELS: Record<FeedbackStep, string> = {
  used: 'Did you use it',
  goal: 'Your goal',
  helped: 'How well it helped',
  fit: 'Fit for your community',
  change: 'What you’d change',
  recommend: 'Would you recommend it',
  note: 'Anything else',
}

const YES_PATH: FeedbackStep[] = ['used', 'goal', 'helped', 'fit', 'change', 'recommend', 'note']
const NO_PATH: FeedbackStep[] = ['used']

/** "No" covers "not yet" too, as one of its reasons (user decision: no separate "Not yet" answer). */
export const NOT_YET = 'We haven’t used it yet'

/** Why a resource wasn't used: a fixed list (user story), from the reasons in the seed data. */
export const NOT_USED_REASONS = [
  NOT_YET,
  'Not available in our language',
  'Not relevant to our community',
  'Not accessible for our members',
  'Not available in our area',
  'Not enough time',
  'Cost was too high',
  'Found another resource',
] as const

/** What would make it a better fit: options (user story), from the seed data, then a comment. */
export const SUGGESTED_CHANGES = [
  'No changes needed',
  'More local examples',
  'Translate into another language',
  'Shorter or more flexible format',
  'Accessibility improvements',
] as const

export interface FeedbackAnswers {
  used: 'Yes' | 'No' | ''
  reason: string
  /** 1–5; 0 is unanswered. */
  rating: number
  goal: string
  /** 1–5 scales; 0 is unanswered. */
  helped: number
  helpedComment: string
  fit: number
  fitComment: string
  change: string
  changeComment: string
  recommend: 'Yes' | 'No' | ''
  recommendReason: string
  note: string
}

const PARAMS: Record<keyof FeedbackAnswers, string> = {
  used: 'used',
  reason: 'reason',
  rating: 'rating',
  goal: 'goal',
  helped: 'helped',
  helpedComment: 'helped_note',
  fit: 'fit',
  fitComment: 'fit_note',
  change: 'change',
  changeComment: 'change_note',
  recommend: 'recommend',
  recommendReason: 'recommend_note',
  note: 'note',
}

const scale = (v: string | null) => {
  const n = Number(v)
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 0
}
const oneOf = <T extends string>(v: string | null, options: readonly T[]): T | '' => (options.includes(v as T) ? (v as T) : '')

/**
 * The flow's state from the URL. A star clicked elsewhere arrives as ?rating=n alone: that
 * rating is filled in and "Did you use it?" starts as Yes (user decision).
 */
export function readFeedback(params: URLSearchParams): { step: FeedbackStep; answers: FeedbackAnswers; started: boolean } {
  const get = (k: keyof FeedbackAnswers) => params.get(PARAMS[k]) ?? ''
  const rating = scale(params.get('rating'))
  const answers: FeedbackAnswers = {
    used: oneOf(params.get('used'), ['Yes', 'No'] as const) || (rating ? 'Yes' : ''),
    reason: oneOf(params.get('reason'), NOT_USED_REASONS),
    rating,
    goal: get('goal'),
    helped: scale(params.get('helped')),
    helpedComment: get('helpedComment'),
    fit: scale(params.get('fit')),
    fitComment: get('fitComment'),
    change: oneOf(params.get('change'), SUGGESTED_CHANGES),
    changeComment: get('changeComment'),
    recommend: oneOf(params.get('recommend'), ['Yes', 'No'] as const),
    recommendReason: get('recommendReason'),
    note: get('note'),
  }
  const step = oneOf(params.get('step'), FEEDBACK_STEPS) || 'used'
  return { step: stepsFor(answers).includes(step) ? step : 'used', answers, started: params.has('step') }
}

/** The URL search for a step and answers. Blank answers are left out. */
export function feedbackSearch(step: FeedbackStep, a: FeedbackAnswers): string {
  const p = new URLSearchParams({ step })
  for (const k of Object.keys(PARAMS) as (keyof FeedbackAnswers)[]) {
    const v = a[k]
    if (v) p.set(PARAMS[k], String(v))
  }
  return \`?\${p}\`
}

/** The questions on this person's path: "No" is one question, with the reason below it. Before an answer, the longer "Yes" path. */
export const stepsFor = (a: FeedbackAnswers): FeedbackStep[] => (a.used === 'No' ? NO_PATH : YES_PATH)

/** Whether Next can be pressed. Comments, the recommend reason and the private note are optional. */
export function isAnswered(step: FeedbackStep, a: FeedbackAnswers): boolean {
  switch (step) {
    case 'used':
      return a.used === 'No' ? a.reason !== '' : a.used === 'Yes' ? a.rating > 0 : false
    case 'goal':
      return a.goal.trim() !== ''
    case 'helped':
      return a.helped > 0
    case 'fit':
      return a.fit > 0
    case 'change':
      return a.change !== ''
    case 'recommend':
      return a.recommend !== ''
    case 'note':
      return true
  }
}

/** The step after this one, or 'done' at the end of the path. */
export function nextFeedbackStep(step: FeedbackStep, a: FeedbackAnswers): FeedbackStep | 'done' {
  const path = stepsFor(a)
  return path[path.indexOf(step) + 1] ?? 'done'
}

/** Where to pick up saved feedback: the first unanswered question, or the start when it's all answered. */
export function resumeStep(a: FeedbackAnswers): FeedbackStep {
  return stepsFor(a).find((s) => s !== 'note' && !isAnswered(s, a)) ?? 'used'
}

/** Whether every question on the path has been answered (Exit can save it part-way). */
export function isFeedbackComplete(f: Feedback): boolean {
  const a = fromFeedback(f)
  return stepsFor(a).every((s) => isAnswered(s, a))
}

/** Whether anything has been answered, so Exit has something to save. */
export const hasAnswers = (a: FeedbackAnswers) => a.used !== ''

const orNull = (v: string) => v.trim() || null

/** The answers as a feedback record's fields. Answers off the person's path are dropped. */
export function toFeedbackFields(a: FeedbackAnswers): Omit<Feedback, 'id' | 'resource_id' | 'community_partner_id' | 'submitted_on'> {
  const notYet = a.used === 'No' && a.reason === NOT_YET
  const used: FeedbackUsed = notYet ? 'Not yet' : a.used === 'No' ? 'No' : 'Yes'
  const yes = used === 'Yes'
  return {
    used,
    not_used_reason: used === 'No' ? orNull(a.reason) : null,
    experience_rating: yes && a.rating ? a.rating : null,
    goal: yes ? orNull(a.goal) : null,
    goal_helpfulness: yes && a.helped ? a.helped : null,
    goal_helpfulness_comment: yes ? orNull(a.helpedComment) : null,
    community_fit: yes && a.fit ? a.fit : null,
    community_fit_comment: yes ? orNull(a.fitComment) : null,
    suggested_change: yes ? orNull(a.change) : null,
    suggested_change_comment: yes ? orNull(a.changeComment) : null,
    would_recommend: yes && a.recommend ? a.recommend : null,
    recommend_reason: yes ? orNull(a.recommendReason) : null,
    private_note: yes ? orNull(a.note) : null,
  }
}

/** Earlier feedback as answers, to edit it (user decision: one feedback per resource, editable). */
export function fromFeedback(f: Feedback): FeedbackAnswers {
  const known = <T extends string>(v: string | null, options: readonly T[]) => (options.includes(v as T) ? (v as T) : '')
  return {
    used: f.used === 'Yes' ? 'Yes' : 'No',
    reason: f.used === 'Not yet' ? NOT_YET : known(f.not_used_reason, NOT_USED_REASONS),
    rating: f.experience_rating ?? 0,
    goal: f.goal ?? '',
    helped: f.goal_helpfulness ?? 0,
    helpedComment: f.goal_helpfulness_comment ?? '',
    fit: f.community_fit ?? 0,
    fitComment: f.community_fit_comment ?? '',
    change: known(f.suggested_change, SUGGESTED_CHANGES),
    changeComment: f.suggested_change_comment ?? '',
    recommend: f.would_recommend ?? '',
    recommendReason: f.recommend_reason ?? '',
    note: f.private_note ?? '',
  }
}

/** Where unfinished feedback stopped, for My reviews; undefined when it's complete. */
export function feedbackStoppedAt(f: Feedback): FeedbackStep | undefined {
  const a = fromFeedback(f)
  return stepsFor(a).find((s) => !isAnswered(s, a))
}
`,Ci=`// Help me find a resource (Community Partner): a guided search, one question at a time.
// From the user story and flow (Figma). Pure functions over DemoData; the answers and the
// step live in the URL, so Back works and a saved search reopens where it was saved.
import { categoryOf, completedCount, DEFAULT_SORT, noFilters, similarPartnerIds, type ExploreFilters } from './explore'
import { resourceRating } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  type Category,
  type CommunityGoal,
  type CommunityPartnerId,
  type DemoData,
  type GuidedSearch,
  type Resource,
} from './types'

/** The five questions, in order. After the last (or "I don't know"), the results open in Explore. */
export const FIND_QUESTIONS = ['for', 'goal', 'barrier', 'type', 'sub'] as const
export type FindQuestion = (typeof FIND_QUESTIONS)[number]
export type FindStep = FindQuestion

export interface FindAnswers {
  /** 1. Who is this for? Starts as the partner's profile audiences (user decision). */
  audiences: Audience[]
  /** "Other": free text, matched against resource tags (user decision). */
  otherAudience: string
  /** 2. What goal are you hoping to achieve? */
  goals: CommunityGoal[]
  otherGoal: string
  goalUnknown: boolean
  /** 3. What's stopping you from achieving this goal? */
  barriers: Barrier[]
  otherBarrier: string
  barrierUnknown: boolean
  /** 4. Which formats have worked for you before? */
  categories: Category[]
  /** "None of these have worked". */
  categoriesNone: boolean
  typeUnknown: boolean
  /** 5. Which of these have worked well? Subcategories of the picked formats. */
  subcategories: string[]
  subcategoriesNone: boolean
  subUnknown: boolean
}

export const EMPTY_ANSWERS: FindAnswers = {
  audiences: [],
  otherAudience: '',
  goals: [],
  otherGoal: '',
  goalUnknown: false,
  barriers: [],
  otherBarrier: '',
  barrierUnknown: false,
  categories: [],
  categoriesNone: false,
  typeUnknown: false,
  subcategories: [],
  subcategoriesNone: false,
  subUnknown: false,
}

const isStep = (v: string | null): v is FindStep => FIND_QUESTIONS.includes(v as FindQuestion)
const pick = <T extends string>(values: string[], allowed: readonly T[]) =>
  [...new Set(values)].filter((v): v is T => allowed.includes(v as T))

export interface FindState {
  step: FindStep
  answers: FindAnswers
  /** The URL has answers (false only on a fresh start, before the profile audiences are filled in). */
  started: boolean
}

/** Reads the step and answers from the URL, ignoring anything unknown. */
export function readFind(params: URLSearchParams): FindState {
  const step = params.get('step')
  const unknown = params.getAll('unknown')
  const none = params.getAll('none')
  const categories = pick(params.getAll('type'), Object.keys(CATEGORIES) as Category[])
  const answers: FindAnswers = {
    audiences: pick(params.getAll('for'), AUDIENCES),
    otherAudience: params.get('for_other')?.trim() ?? '',
    goals: pick(params.getAll('goal'), COMMUNITY_GOALS),
    otherGoal: params.get('goal_other')?.trim() ?? '',
    goalUnknown: unknown.includes('goal'),
    barriers: pick(params.getAll('barrier'), BARRIERS),
    otherBarrier: params.get('barrier_other')?.trim() ?? '',
    barrierUnknown: unknown.includes('barrier'),
    categories,
    categoriesNone: none.includes('type'),
    typeUnknown: unknown.includes('type'),
    // Only subcategories of a picked format count (any format, when the formats were "I don't know").
    subcategories: [...new Set(params.getAll('sub'))].filter((s) => {
      const c = categoryOf(s)
      return c !== undefined && (categories.includes(c) || unknown.includes('type'))
    }),
    subcategoriesNone: none.includes('sub'),
    subUnknown: unknown.includes('sub'),
  }
  return {
    // A search saved at the old matches screen reopens at its last answered question.
    step: isStep(step) ? step : step === 'matches' ? lastAnswered(answers) : 'for',
    started: [...params.keys()].some((k) => k !== 'step' && k !== 'saved'),
    answers,
  }
}

/** The last question with an answer (the first question if none). */
export const lastAnswered = (a: FindAnswers): FindQuestion =>
  [...FIND_QUESTIONS].reverse().find((q) => isAnswered(q, a)) ?? 'for'

/** The URL search for a step and answers. */
export function findSearch(step: FindStep, a: FindAnswers): string {
  const p = new URLSearchParams()
  p.set('step', step)
  for (const v of a.audiences) p.append('for', v)
  if (a.otherAudience) p.set('for_other', a.otherAudience)
  for (const v of a.goals) p.append('goal', v)
  if (a.otherGoal) p.set('goal_other', a.otherGoal)
  if (a.goalUnknown) p.append('unknown', 'goal')
  for (const v of a.barriers) p.append('barrier', v)
  if (a.otherBarrier) p.set('barrier_other', a.otherBarrier)
  if (a.barrierUnknown) p.append('unknown', 'barrier')
  for (const v of a.categories) p.append('type', v)
  if (a.categoriesNone) p.append('none', 'type')
  if (a.typeUnknown) p.append('unknown', 'type')
  for (const v of a.subcategories) p.append('sub', v)
  if (a.subcategoriesNone) p.append('none', 'sub')
  if (a.subUnknown) p.append('unknown', 'sub')
  return \`?\${p.toString()}\`
}

/** Whether a question has an answer, so Next can be pressed. */
export function isAnswered(step: FindQuestion, a: FindAnswers): boolean {
  switch (step) {
    case 'for':
      return a.audiences.length > 0 || a.otherAudience !== ''
    case 'goal':
      return a.goalUnknown || a.goals.length > 0 || a.otherGoal !== ''
    case 'barrier':
      return a.barrierUnknown || a.barriers.length > 0 || a.otherBarrier !== ''
    case 'type':
      return a.categoriesNone || a.typeUnknown || a.categories.length > 0
    case 'sub':
      return a.subcategoriesNone || a.subUnknown || a.subcategories.length > 0
  }
}

/**
 * Where Next goes: the next question, or 'results' (Explore with the answers as filters,
 * user decision) after the last question, or after "None of these have worked" for formats
 * (there are no subcategories to ask about). "I don't know" moves on to the next question
 * (user decision); it just doesn't narrow anything.
 */
export function nextStep(step: FindQuestion, a: FindAnswers): FindQuestion | 'results' {
  if (step === 'type' && a.categoriesNone) return 'results'
  const i = FIND_QUESTIONS.indexOf(step)
  return FIND_QUESTIONS[i + 1] ?? 'results'
}

/**
 * Answers that belong to questions after this one are dropped when an earlier answer
 * ends the flow, so a later answer never narrows results the person can't see.
 */
export function answersUpTo(step: FindStep, a: FindAnswers): FindAnswers {
  const keep = FIND_QUESTIONS.slice(0, FIND_QUESTIONS.indexOf(step) + 1)
  return {
    ...EMPTY_ANSWERS,
    ...(keep.includes('for') && { audiences: a.audiences, otherAudience: a.otherAudience }),
    ...(keep.includes('goal') && { goals: a.goals, otherGoal: a.otherGoal, goalUnknown: a.goalUnknown }),
    ...(keep.includes('barrier') && { barriers: a.barriers, otherBarrier: a.otherBarrier, barrierUnknown: a.barrierUnknown }),
    ...(keep.includes('type') && { categories: a.categories, categoriesNone: a.categoriesNone, typeUnknown: a.typeUnknown }),
    ...(keep.includes('sub') && {
      subcategories: a.subcategories,
      subcategoriesNone: a.subcategoriesNone,
      subUnknown: a.subUnknown,
    }),
  }
}

/** "Other" text matches a tag when either contains the other, ignoring case. */
function matchesTags(r: Resource, text: string): boolean {
  const t = text.toLowerCase()
  return r.tags.some((tag) => {
    const g = tag.toLowerCase()
    return g.includes(t) || t.includes(g)
  })
}

/** Picked options in a question widen it; "Other" text adds a tag match. Nothing picked matches all. */
function matchesQuestion<T>(picked: T[], other: string, has: (v: T) => boolean, r: Resource): boolean | null {
  if (!picked.length && !other) return null
  return picked.some(has) || (other !== '' && matchesTags(r, other))
}

/**
 * The formats and subcategories that narrow results. When the formats were "I don't know",
 * the picked subcategories bring their own formats (as in Explore).
 */
function pickedTypes(a: FindAnswers): { categories: Category[]; subcategories: string[] } {
  const subcategories = a.subcategoriesNone || a.subUnknown ? [] : a.subcategories
  const categories =
    a.categoriesNone || a.typeUnknown
      ? [...new Set(subcategories.map((s) => categoryOf(s)).filter((c): c is Category => c !== undefined))]
      : a.categories
  return { categories, subcategories }
}

/** Which answered questions a resource fits: null where the question narrows nothing. */
function fit(r: Resource, a: FindAnswers): (boolean | null)[] {
  const types = pickedTypes(a)
  const subs = types.subcategories.filter((s) => categoryOf(s) === r.category)
  return [
    matchesQuestion(a.audiences, a.otherAudience, (v) => r.audiences.includes(v), r),
    a.goalUnknown ? null : matchesQuestion(a.goals, a.otherGoal, (v) => r.community_goals.includes(v), r),
    a.barrierUnknown ? null : matchesQuestion(a.barriers, a.otherBarrier, (v) => r.barriers.includes(v), r),
    types.categories.length ? types.categories.includes(r.category as Category) : null,
    // A format with subcategories picked only matches those (as in Explore).
    subs.length ? subs.includes(r.subcategory) : null,
  ]
}

export interface FindResults {
  /** Resources that fit every answered question, best first. */
  matches: Resource[]
  /** With no exact matches: the resources that fit the most questions, best first. */
  closest: Resource[]
  /** The three to show: the best exact matches, or the closest. */
  top: Resource[]
}

/**
 * Ranks by fit, then by how many similar partners are using or finished it, then rating,
 * then completions (simple rules, like Explore's recommendations).
 */
export function findResults(data: DemoData, cpId: CommunityPartnerId, answers: FindAnswers): FindResults {
  const similar = similarPartnerIds(data, cpId)
  const scored = data.resources.map((r) => {
    const f = fit(r, answers)
    const asked = f.filter((x) => x !== null).length
    const met = f.filter((x) => x === true).length
    const usedBySimilar = new Set(
      data.listItems
        .filter((i) => i.resource_id === r.id && similar.has(i.community_partner_id) && i.status !== 'want_to_use')
        .map((i) => i.community_partner_id),
    ).size
    return { r, exact: met === asked, score: [met, usedBySimilar, resourceRating(data, r.id).average ?? 0, completedCount(data, r.id)] }
  })
  const rank = (xs: typeof scored) =>
    [...xs]
      .sort((a, b) => {
        for (let i = 0; i < a.score.length; i++) if (b.score[i] !== a.score[i]) return b.score[i] - a.score[i]
        return a.r.name.localeCompare(b.r.name)
      })
      .map((x) => x.r)
  const matches = rank(scored.filter((x) => x.exact))
  const closest = matches.length ? [] : rank(scored.filter((x) => x.score[0] > 0))
  return { matches, closest, top: (matches.length ? matches : closest).slice(0, 3) }
}

/**
 * "Go to all results": the same answers as Explore filters (user decision). Explore has one
 * search box, so it gets the first "Other" text.
 */
export function toExploreFilters(a: FindAnswers): ExploreFilters {
  return {
    ...noFilters(DEFAULT_SORT),
    query: [a.otherAudience, a.goalUnknown ? '' : a.otherGoal, a.barrierUnknown ? '' : a.otherBarrier].find(Boolean) ?? '',
    audiences: a.audiences,
    goals: a.goalUnknown ? [] : a.goals,
    barriers: a.barrierUnknown ? [] : a.barriers,
    ...pickedTypes(a),
  }
}

/** A short name for a saved search, which the partner can change: "Farmworkers +2 · Language access". */
export function suggestName(a: FindAnswers): string {
  const first = (items: string[], other: string) => {
    const all = [...items, ...(other ? [other] : [])]
    return all.length ? all[0] + (all.length > 1 ? \` +\${all.length - 1}\` : '') : ''
  }
  const parts = [first(a.audiences, a.otherAudience), first(a.goals, a.otherGoal), first(a.barriers, a.otherBarrier)].filter(Boolean)
  return parts.slice(0, 2).join(' · ') || 'My search'
}

/** The question a saved search stopped at, in words, for Home. */
export function stepLabel(step: FindStep): string {
  return \`Question \${FIND_QUESTIONS.indexOf(step) + 1} of \${FIND_QUESTIONS.length}\`
}

/**
 * The name to autosave under. A new search, or one still under the name we suggested, takes
 * the suggestion for the latest answers; a name the partner gave it is kept.
 */
export function autosaveName(saved: GuidedSearch | undefined, answers: FindAnswers): string {
  if (!saved) return suggestName(answers)
  const before = readFind(new URLSearchParams(saved.search)).answers
  return saved.name === suggestName(before) ? suggestName(answers) : saved.name
}

/**
 * Explore's filters for a search at a question: the answers so far, but at the end of the flow
 * ("I don't know", "None of these" or the last question) only up to that question.
 */
export function findExploreFilters(step: FindStep, answers: FindAnswers): ExploreFilters {
  return toExploreFilters(nextStep(step, answers) === 'results' ? answersUpTo(step, answers) : answers)
}

/** Explore's filters for a saved guided search, marked as coming from it (for Explore's banner). */
export function guidedSearchFilters(search: GuidedSearch): ExploreFilters {
  const { step, answers } = readFind(new URLSearchParams(search.search))
  return { ...findExploreFilters(step, answers), fromFind: search.id }
}
`,wi=`// Home (Community Partner): updates from the partner's network, and what its feedback changed.
import { linkedOrganizationIds } from './selectors'
import type { CommunityPartnerId, DemoData, OrganizationId, ResourceId, ResourceUpdate } from './types'

export type HomeUpdateKind = 'feedback_impact' | 'new_resource' | 'resource_update' | 'feedback' | 'completed'

/** Every kind, in the order the type filter lists them. */
export const HOME_UPDATE_KINDS: HomeUpdateKind[] = ['feedback_impact', 'new_resource', 'resource_update', 'feedback', 'completed']

export interface HomeUpdate {
  id: string
  kind: HomeUpdateKind
  on: string
  /** Who did it: the provider, or the linked community partner. */
  organizationId: OrganizationId
  resourceId: ResourceId
  /** For resource updates (and feedback impact): the update's title and summary. */
  update?: Pick<ResourceUpdate, 'title' | 'summary'>
  /** For feedback: the experience rating, if given. */
  rating?: number | null
}

/**
 * "Updates" on Home, newest first (user request):
 * - a Provider the partner is linked with posted a new resource;
 * - a Provider updated a resource because of this partner's feedback ("Your feedback made a
 *   difference", user decision: part of the feed, not a panel of its own);
 * - a resource the partner saved or reviewed got an update (from any Provider);
 * - an organization the partner is linked with posted feedback;
 * - an organization the partner is linked with completed a resource.
 */
export function homeUpdates(data: DemoData, cpId: CommunityPartnerId): HomeUpdate[] {
  const linked = linkedOrganizationIds(data, cpId)
  const engaged = new Set<string>([
    ...data.listItems.filter((i) => i.community_partner_id === cpId).map((i) => i.resource_id),
    ...data.feedback.filter((f) => f.community_partner_id === cpId).map((f) => f.resource_id),
  ])
  const impact = new Set(feedbackImpact(data, cpId).map((u) => u.id))
  const rows: HomeUpdate[] = [
    ...data.resources
      .filter((r) => linked.has(r.provider_id))
      .map((r): HomeUpdate => ({
        id: \`new-\${r.id}\`,
        kind: 'new_resource',
        on: r.published_on,
        organizationId: r.provider_id,
        resourceId: r.id,
      })),
    ...data.resourceUpdates
      .filter((u) => engaged.has(u.resource_id) || impact.has(u.id))
      .map((u): HomeUpdate => ({
        id: \`upd-\${u.id}\`,
        kind: impact.has(u.id) ? 'feedback_impact' : 'resource_update',
        on: u.published_on,
        organizationId: u.provider_id,
        resourceId: u.resource_id,
        update: { title: u.title, summary: u.summary },
      })),
    ...data.feedback
      .filter((f) => linked.has(f.community_partner_id))
      .map((f): HomeUpdate => ({
        id: \`fb-\${f.id}\`,
        kind: 'feedback',
        on: f.submitted_on,
        organizationId: f.community_partner_id,
        resourceId: f.resource_id,
        rating: f.experience_rating,
      })),
    ...data.usageEvents
      .filter((e) => linked.has(e.community_partner_id) && e.status === 'completed_use')
      .map((e): HomeUpdate => ({
        id: \`use-\${e.id}\`,
        kind: 'completed',
        on: e.on,
        organizationId: e.community_partner_id,
        resourceId: e.resource_id,
      })),
  ]
  return rows.sort((a, b) => b.on.localeCompare(a.on) || a.id.localeCompare(b.id))
}

/**
 * "Your feedback made a difference": Provider updates prompted by feedback, on resources
 * this partner gave feedback on before the update was published. Newest first.
 */
export function feedbackImpact(data: DemoData, cpId: CommunityPartnerId): ResourceUpdate[] {
  const mine = data.feedback.filter((f) => f.community_partner_id === cpId)
  return data.resourceUpdates
    .filter((u) => u.prompted_by_feedback && mine.some((f) => f.resource_id === u.resource_id && f.submitted_on <= u.published_on))
    .sort((a, b) => b.published_on.localeCompare(a.published_on))
}
`,Ti=`// My Network: finding organizations and listing your links. Pure functions over DemoData.
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { linkedOrganizationIds, resourceRating } from './selectors'
import {
  AUDIENCES,
  BARRIERS,
  CATEGORIES,
  COMMUNITY_GOALS,
  type Audience,
  type Barrier,
  type Category,
  type CommunityGoal,
  type CommunityPartner,
  type DemoData,
  type OrganizationId,
  type Provider,
  type Resource,
} from './types'

export type NetworkTab = 'all' | 'links'
export type OrgKind = 'provider' | 'community-partner'

export const ORG_KIND_LABELS: Record<OrgKind, string> = {
  provider: 'Providers',
  'community-partner': 'Community Partners',
}

export const NETWORK_SORTS = {
  common: 'Most links in common',
  name: 'Name A–Z',
  resources: 'Most resources',
} as const
export type NetworkSort = keyof typeof NETWORK_SORTS
const DEFAULT_SORT: NetworkSort = 'common'

/**
 * My Network's filters. They live in the URL, as on Explore. Multi-select: within a group any
 * pick matches, and groups add to each other. Every group but type, audiences and state is
 * about what a Provider offers, so picking one shows only Providers.
 */
export interface NetworkFilters {
  query: string
  kinds: OrgKind[]
  categories: Category[]
  goals: CommunityGoal[]
  audiences: Audience[]
  barriers: Barrier[]
  states: string[]
  sort: NetworkSort
}

/** One organization as My Network shows it. */
export interface NetworkOrg {
  id: OrganizationId
  kind: OrgKind
  name: string
  logoUrl: string
  city: string
  state: string
  summary: string
  audiences: Audience[]
  /** Provider only. */
  provider?: Provider
  resources: Resource[]
  categories: Category[]
  goals: CommunityGoal[]
  barriers: Barrier[]
  rating: { average: number | null; count: number }
  /** Community Partner only. */
  partner?: CommunityPartner
  inCommon: number
  linked: boolean
}

const unique = <T>(items: T[]) => [...new Set(items)]

/** Every organization other than the viewer, with what the cards and filters need. */
export function networkOrgs(data: DemoData, viewerId: OrganizationId): NetworkOrg[] {
  const viewerLinks = linkedOrganizationIds(data, viewerId)
  const inCommon = (id: OrganizationId) => {
    const theirs = linkedOrganizationIds(data, id)
    return [...theirs].filter((x) => x !== viewerId && viewerLinks.has(x)).length
  }
  const providers: NetworkOrg[] = data.providers.map((p) => {
    const resources = data.resources.filter((r) => r.provider_id === p.id)
    const ratings = resources.map((r) => resourceRating(data, r.id)).filter((r) => r.average !== null)
    const count = ratings.reduce((n, r) => n + r.count, 0)
    const average = count ? ratings.reduce((sum, r) => sum + (r.average as number) * r.count, 0) / count : null
    return {
      id: p.id,
      kind: 'provider',
      name: p.name,
      logoUrl: p.logo_url,
      city: p.city,
      state: p.state,
      summary: p.description,
      audiences: byFrequency(resources.flatMap((r) => r.audiences)),
      provider: p,
      resources,
      categories: byFrequency(resources.map((r) => r.category as Category)),
      goals: unique(resources.flatMap((r) => r.community_goals)),
      barriers: unique(resources.flatMap((r) => r.barriers)),
      rating: { average, count },
      inCommon: inCommon(p.id),
      linked: viewerLinks.has(p.id),
    }
  })
  const partners: NetworkOrg[] = data.communityPartners.map((c) => ({
    id: c.id,
    kind: 'community-partner',
    name: c.name,
    logoUrl: c.logo_url,
    city: c.city,
    state: c.state,
    summary: c.mission_statement,
    audiences: c.audiences,
    partner: c,
    resources: [],
    categories: [],
    goals: [],
    barriers: [],
    rating: { average: null, count: 0 },
    inCommon: inCommon(c.id),
    linked: viewerLinks.has(c.id),
  }))
  return [...providers, ...partners].filter((o) => o.id !== viewerId)
}

/** Distinct values, most common first. */
function byFrequency<T extends string>(items: T[]): T[] {
  const counts = new Map<T, number>()
  for (const i of items) counts.set(i, (counts.get(i) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([v]) => v)
}

/** The organizations on a tab: All organizations lists those you're not linked to (user decision). */
export const tabOrgs = (orgs: NetworkOrg[], tab: NetworkTab) => orgs.filter((o) => o.linked === (tab === 'links'))

export function readNetworkTab(params: URLSearchParams): NetworkTab {
  return params.get('tab') === 'links' ? 'links' : 'all'
}

const pick = <T extends string>(params: URLSearchParams, key: string, valid: (v: string) => boolean) =>
  unique(params.getAll(key).filter(valid)) as T[]

export function readNetworkFilters(params: URLSearchParams): NetworkFilters {
  const sort = params.get('sort')
  return {
    query: params.get('q')?.trim() ?? '',
    kinds: pick(params, 'kind', (v) => v in ORG_KIND_LABELS),
    categories: pick(params, 'type', (v) => v in CATEGORIES),
    goals: pick(params, 'goal', (v) => COMMUNITY_GOALS.includes(v as CommunityGoal)),
    audiences: pick(params, 'for', (v) => AUDIENCES.includes(v as Audience)),
    barriers: pick(params, 'barrier', (v) => BARRIERS.includes(v as Barrier)),
    states: pick(params, 'state', Boolean),
    sort: sort !== null && sort in NETWORK_SORTS ? (sort as NetworkSort) : DEFAULT_SORT,
  }
}

/** The URL search for a tab and filters. Defaults are left out. */
export function networkSearch(tab: NetworkTab, f: Partial<NetworkFilters> = {}, view?: string): string {
  const p = new URLSearchParams()
  // Explore's Organizations tab shares the URL with the resource filters, so it names its view.
  if (view) p.set('view', view)
  if (tab !== 'all') p.set('tab', tab)
  if (f.query) p.set('q', f.query)
  const many: [string, string[] | undefined][] = [
    ['kind', f.kinds],
    ['type', f.categories],
    ['goal', f.goals],
    ['for', f.audiences],
    ['barrier', f.barriers],
    ['state', f.states],
  ]
  for (const [key, values] of many) for (const v of values ?? []) p.append(key, v)
  if (f.sort && f.sort !== DEFAULT_SORT) p.set('sort', f.sort)
  const s = p.toString()
  return s ? \`?\${s}\` : ''
}

/** The filter groups that are lists of values (everything but query and sort). */
export type NetworkFilterKey = Exclude<keyof NetworkFilters, 'query' | 'sort'>

/** Picks or unpicks one value in a group. */
export function toggleNetworkFilter(f: NetworkFilters, key: NetworkFilterKey, value: string): Partial<NetworkFilters> {
  return { [key]: toggle(f[key] as string[], value) }
}

export const noNetworkFilters: Partial<NetworkFilters> = {
  query: '',
  kinds: [],
  categories: [],
  goals: [],
  audiences: [],
  barriers: [],
  states: [],
}

export const activeNetworkFilters = (f: NetworkFilters) =>
  (f.query ? 1 : 0) +
  f.kinds.length +
  f.categories.length +
  f.goals.length +
  f.audiences.length +
  f.barriers.length +
  f.states.length

/** Whether a Provider-only group is picked, so Community Partners drop out. */
const providerOnly = (f: NetworkFilters) =>
  Boolean(f.categories.length || f.goals.length || f.barriers.length)

const anyOf = <T>(picked: T[], has: (v: T) => boolean) => picked.length === 0 || picked.some(has)

/** Whether an organization matches the filters. */
export function matchesNetwork(o: NetworkOrg, f: NetworkFilters): boolean {
  if (o.kind === 'community-partner' && providerOnly(f)) return false
  const words = f.query.toLowerCase().split(/\\s+/).filter(Boolean)
  const text = [o.name, o.city, o.state, o.summary, o.audiences.join(' ')].join(' ').toLowerCase()
  return (
    words.every((w) => text.includes(w)) &&
    anyOf(f.kinds, (k) => o.kind === k) &&
    anyOf(f.categories, (c) => o.categories.includes(c)) &&
    anyOf(f.goals, (x) => o.goals.includes(x)) &&
    anyOf(f.audiences, (a) => o.audiences.includes(a)) &&
    anyOf(f.barriers, (b) => o.barriers.includes(b)) &&
    anyOf(f.states, (s) => o.state === s)
  )
}

export function sortNetwork(orgs: NetworkOrg[], sort: NetworkSort): NetworkOrg[] {
  const byName = (a: NetworkOrg, b: NetworkOrg) => a.name.localeCompare(b.name)
  const compare: Record<NetworkSort, (a: NetworkOrg, b: NetworkOrg) => number> = {
    common: (a, b) => b.inCommon - a.inCommon || byName(a, b),
    name: byName,
    resources: (a, b) => b.resources.length - a.resources.length || byName(a, b),
  }
  return [...orgs].sort(compare[sort])
}

/** Every state an organization is in, A–Z. */
export function networkStates(orgs: NetworkOrg[]): string[] {
  return unique(orgs.map((o) => o.state)).sort()
}

export interface OrgRecommendation {
  org: NetworkOrg
  /** Why it's suggested, in plain words. */
  reason: string
}

const andList = (items: string[]) => (items.length <= 1 ? (items[0] ?? '') : \`\${items.slice(0, -1).join(', ')} and \${items[items.length - 1]}\`)

/**
 * "Recommended links" on All organizations (simple rules): organizations you're not linked
 * with that share links with you or serve the same people you do. Most links in common first, then most shared
 * audiences.
 */
export function recommendedOrgs(data: DemoData, viewerId: OrganizationId, orgs: NetworkOrg[], size = 3): OrgRecommendation[] {
  const partner = data.communityPartners.find((c) => c.id === viewerId)
  const mine = new Set<string>(
    partner ? partner.audiences : data.resources.filter((r) => r.provider_id === viewerId).flatMap((r) => r.audiences),
  )
  return orgs
    .filter((o) => !o.linked)
    .map((org) => ({ org, shared: org.audiences.filter((a) => mine.has(a)) }))
    .filter((x) => x.org.inCommon > 0 || x.shared.length > 0)
    .sort((a, b) => b.org.inCommon - a.org.inCommon || b.shared.length - a.shared.length || a.org.name.localeCompare(b.org.name))
    .slice(0, size)
    .map(({ org, shared }) => ({
      org,
      reason: [
        org.inCommon > 0 ? \`\${plural(org.inCommon, 'link')} in common\` : '',
        shared.length ? \`Serves \${andList(shared.slice(0, 2).map((a) => a.toLowerCase()))}, like you\` : '',
      ]
        .filter(Boolean)
        .join('. ') + '.',
    }))
}
`,Ei=`// Derived values. Computed from state, never stored (see CLAUDE.md).
import type {
  CommunityPartner,
  CommunityPartnerId,
  DemoData,
  Feedback,
  List,
  ListItem,
  OrganizationId,
  Resource,
  ResourceId,
  ResourceUpdate,
  Status,
} from './types'
import { isFeedbackComplete } from './feedback-flow'

/** Saved resources with status Completed use that the partner has not given feedback on. */
export function pendingFeedback(data: DemoData, communityPartnerId: CommunityPartnerId): ListItem[] {
  const reviewed = new Set(
    data.feedback.filter((f) => f.community_partner_id === communityPartnerId).map((f) => f.resource_id),
  )
  return data.listItems.filter(
    (i) =>
      i.community_partner_id === communityPartnerId && i.status === 'completed_use' && !reviewed.has(i.resource_id),
  )
}

/** The list a partner has saved a resource to, with its status there. */
export function savedPlacement(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
): { item: ListItem; list: List } | null {
  const item = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  const list = item && data.lists.find((l) => l.id === item.list_id)
  return item && list ? { item, list } : null
}

/** How many Community Partners have the resource on one of their lists. */
export function savedByCount(data: DemoData, resourceId: ResourceId): number {
  return new Set(data.listItems.filter((i) => i.resource_id === resourceId).map((i) => i.community_partner_id)).size
}

/** Community Partners whose saved copy of the resource currently has this status. */
export function partnersWithStatus(data: DemoData, resourceId: ResourceId, status: Status): CommunityPartner[] {
  const ids = new Set(
    data.listItems.filter((i) => i.resource_id === resourceId && i.status === status).map((i) => i.community_partner_id),
  )
  return data.communityPartners.filter((o) => ids.has(o.id))
}

/** All feedback on a resource, newest first. */
export function resourceFeedback(data: DemoData, resourceId: ResourceId): Feedback[] {
  return data.feedback
    .filter((f) => f.resource_id === resourceId)
    .sort((a, b) => b.submitted_on.localeCompare(a.submitted_on))
}

/** The average experience rating and how many ratings it is based on. Average is null with no ratings. */
export function resourceRating(data: DemoData, resourceId: ResourceId): { average: number | null; count: number } {
  const ratings = data.feedback
    .filter((f) => f.resource_id === resourceId && f.experience_rating !== null)
    .map((f) => f.experience_rating as number)
  if (!ratings.length) return { average: null, count: 0 }
  return { average: ratings.reduce((a, b) => a + b, 0) / ratings.length, count: ratings.length }
}

export interface FeedbackSummary {
  /** Average "helped with the goal" and "fit for their community" scores, out of 5. Null with no answers. */
  helped: number | null
  fit: number | null
  recommendYes: number
  recommendAnswers: number
}

/** The scores in a resource's feedback, averaged over the partners who answered each question. */
export function feedbackSummary(feedback: Feedback[]): FeedbackSummary {
  const average = (scores: (number | null)[]) => {
    const given = scores.filter((n) => n !== null)
    return given.length ? given.reduce((a, b) => a + b, 0) / given.length : null
  }
  return {
    helped: average(feedback.map((f) => f.goal_helpfulness)),
    fit: average(feedback.map((f) => f.community_fit)),
    recommendYes: feedback.filter((f) => f.would_recommend === 'Yes').length,
    recommendAnswers: feedback.filter((f) => f.would_recommend !== null).length,
  }
}

/** A resource's updates (changelog), newest first. */
export function resourceUpdates(data: DemoData, resourceId: ResourceId): ResourceUpdate[] {
  return data.resourceUpdates
    .filter((u) => u.resource_id === resourceId)
    .sort((a, b) => b.published_on.localeCompare(a.published_on))
}

/** Ids of every organization linked with this one. */
export function linkedOrganizationIds(data: DemoData, organizationId: OrganizationId): Set<OrganizationId> {
  const ids = new Set<OrganizationId>()
  for (const l of data.links) {
    if (l.organization_a_id === organizationId) ids.add(l.organization_b_id)
    else if (l.organization_b_id === organizationId) ids.add(l.organization_a_id)
  }
  return ids
}

export type ActivityKind = 'saved' | 'started' | 'completed' | 'stopped' | 'reviewed'

export interface Activity {
  id: string
  kind: ActivityKind
  on: string // ISO date
  resourceId: ResourceId
  /** For saves: the list, if the resource is still on the list it was saved to that day. */
  listName?: string
}

const ACTIVITY_BY_STATUS: Record<Status, ActivityKind> = {
  want_to_use: 'saved',
  currently_using: 'started',
  completed_use: 'completed',
  did_not_finish: 'stopped',
}

/** A Community Partner's resource activity (usage history and reviews), newest first. */
export function partnerActivity(data: DemoData, communityPartnerId: CommunityPartnerId): Activity[] {
  const items = data.listItems.filter((i) => i.community_partner_id === communityPartnerId)
  const listName = (id: string) => data.lists.find((l) => l.id === id)?.name
  const usage: Activity[] = data.usageEvents
    .filter((u) => u.community_partner_id === communityPartnerId)
    .map((u) => {
      const item = u.status === 'want_to_use' ? items.find((i) => i.resource_id === u.resource_id && i.added_on === u.on) : undefined
      return {
        id: u.id,
        kind: ACTIVITY_BY_STATUS[u.status],
        on: u.on,
        resourceId: u.resource_id,
        listName: item && listName(item.list_id),
      }
    })
  const reviews: Activity[] = data.feedback
    .filter((f) => f.community_partner_id === communityPartnerId)
    .map((f) => ({ id: f.id, kind: 'reviewed', on: f.submitted_on, resourceId: f.resource_id }))
  return [...usage, ...reviews].sort((a, b) => b.on.localeCompare(a.on) || b.id.localeCompare(a.id))
}

/**
 * An organization's links, split by type, with how many of each the viewer
 * is also linked with (\`inCommon\` is omitted when viewing your own profile).
 */
export function organizationLinks(data: DemoData, organizationId: OrganizationId, viewerId: OrganizationId) {
  const linked = linkedOrganizationIds(data, organizationId)
  const viewerLinks = linkedOrganizationIds(data, viewerId)
  const isOwn = organizationId === viewerId
  const partners = data.communityPartners.filter((o) => linked.has(o.id))
  const providers = data.providers.filter((o) => linked.has(o.id))
  const inCommon = (orgs: { id: OrganizationId }[]) => (isOwn ? undefined : orgs.filter((o) => viewerLinks.has(o.id)).length)
  return {
    all: [...partners, ...providers],
    groups: [
      { label: 'Community Partners', linked: partners, inCommon: inCommon(partners) },
      { label: 'Providers', linked: providers, inCommon: inCommon(providers) },
    ],
  }
}

/** One saved resource in My Resources, with what the tables and cards show. */
export interface SavedRow {
  item: ListItem
  list: List
  resource: Resource
  providerName: string
  rating: { average: number | null; count: number }
  /** This partner's own experience rating, if its feedback has one. */
  ownRating: number | null
  /** Completed use, with no feedback from this partner yet. */
  pendingFeedback: boolean
}

/** Everything on a partner's lists, newest addition first. */
export function savedRows(data: DemoData, communityPartnerId: CommunityPartnerId): SavedRow[] {
  const own = new Map(
    data.feedback.filter((f) => f.community_partner_id === communityPartnerId).map((f) => [f.resource_id, f]),
  )
  return data.listItems
    .filter((i) => i.community_partner_id === communityPartnerId)
    .flatMap((item) => {
      const list = data.lists.find((l) => l.id === item.list_id)
      const resource = data.resources.find((r) => r.id === item.resource_id)
      if (!list || !resource) return []
      return [
        {
          item,
          list,
          resource,
          providerName: data.providers.find((p) => p.id === resource.provider_id)?.name ?? '',
          rating: resourceRating(data, resource.id),
          ownRating: own.get(resource.id)?.experience_rating ?? null,
          pendingFeedback: item.status === 'completed_use' && !own.has(resource.id),
        },
      ]
    })
    .sort((a, b) => b.item.added_on.localeCompare(a.item.added_on))
}

export interface ReviewRow {
  feedback: Feedback
  resource: Resource
  providerName: string
  complete: boolean
}

/** A partner's feedback (My reviews on My Resources), newest first, split by whether it was finished. */
export function myReviews(data: DemoData, communityPartnerId: CommunityPartnerId): ReviewRow[] {
  return data.feedback
    .filter((f) => f.community_partner_id === communityPartnerId)
    .flatMap((feedback) => {
      const resource = data.resources.find((r) => r.id === feedback.resource_id)
      if (!resource) return []
      const providerName = data.providers.find((p) => p.id === resource.provider_id)?.name ?? ''
      return [{ feedback, resource, providerName, complete: isFeedbackComplete(feedback) }]
    })
    .sort((a, b) => b.feedback.submitted_on.localeCompare(a.feedback.submitted_on))
}
`,Di=`// Data model. CSV-backed entities mirror the columns in /data one-to-one.
// Generated entities (lists, list items, usage) have no CSV.

export type ProviderId = \`pr-\${string}\`
export type CommunityPartnerId = \`cp-\${string}\`
export type ResourceId = \`res-\${string}\`
export type OrganizationId = ProviderId | CommunityPartnerId

export type AccountType = 'community-partner' | 'provider'

export interface Provider {
  id: ProviderId
  name: string
  logo_url: string
  website: string
  address_line_1: string
  city: string
  state: string
  zip_code: string
  contact_name: string
  contact_role: string
  contact_email: string
  contact_phone: string
  populations_served: string[]
  description: string
  resources_and_expertise: string[]
  cost_range: string
  adaptable: 'Yes' | 'No' | 'Limited'
  adaptation_notes: string
}

export interface CommunityPartner {
  id: CommunityPartnerId
  name: string
  logo_url: string
  registration_number: string
  website: string
  address_line_1: string
  city: string
  state: string
  zip_code: string
  contact_name: string
  contact_role: string
  contact_email: string
  contact_phone: string
  geographic_area: string[]
  organization_size: string
  staff_count: number
  year_founded: number
  populations_served: string[]
  /** Who the partner serves, from AUDIENCES: the first answer in Help me find a resource. */
  audiences: Audience[]
  vision_statement: string
  mission_statement: string
}

export interface Resource {
  id: ResourceId
  provider_id: ProviderId
  name: string
  category: string
  subcategory: string
  tags: string[]
  description: string
  link: string
  /** Bundled URL of its image; empty if it has none. */
  image_url: string
  /** One or two of COMMUNITY_GOALS. */
  community_goals: CommunityGoal[]
  /** Who it's for: one to three of AUDIENCES, filled in by the Provider (user decision). */
  audiences: Audience[]
  /** What it helps with: one or two of BARRIERS, filled in by the Provider (user decision). */
  barriers: Barrier[]
  /** When it was added to The Link (ISO date). */
  published_on: string
  // The CSV's \`rating\` column is not stored: rating is derived from feedback.
}

export type FeedbackUsed = 'Yes' | 'No' | 'Not yet'

export interface Feedback {
  id: string
  resource_id: ResourceId
  community_partner_id: CommunityPartnerId
  submitted_on: string // ISO date
  used: FeedbackUsed
  not_used_reason: string | null
  experience_rating: number | null
  goal: string | null
  goal_helpfulness: number | null
  goal_helpfulness_comment: string | null
  community_fit: number | null
  community_fit_comment: string | null
  suggested_change: string | null
  suggested_change_comment: string | null
  would_recommend: 'Yes' | 'No' | null
  recommend_reason: string | null
  private_note: string | null
}

export const STATUSES = [
  'want_to_use',
  'currently_using',
  'completed_use',
  'did_not_finish',
] as const
export type Status = (typeof STATUSES)[number]

export const STATUS_LABELS: Record<Status, string> = {
  want_to_use: 'Want to use',
  currently_using: 'Currently using',
  completed_use: 'Completed use',
  did_not_finish: 'Did not finish',
}

/** Resource types: categories and their subcategories (validated in scripts/validate-data.mjs). */
export const CATEGORIES = {
  'Tools & Materials': ['Guides', 'Tools', 'Data', 'Curricula', 'Templates', 'Evidence summaries'],
  'Expert Help': ['Consultation', 'Translation', 'Interpretation', 'Adaptation', 'Technical assistance'],
  'Training or Coaching': ['Workshops', 'Ongoing coaching', 'Skill-building', 'Mentoring'],
  'Connections & Networks': ['Peer exchange', 'Introductions', 'Expert referrals', 'Communities of practice'],
} as const satisfies Record<string, readonly string[]>
export type Category = keyof typeof CATEGORIES

/** The set list of community goals a resource supports (user decision: replaces free text). */
export const COMMUNITY_GOALS = [
  'Education and awareness',
  'Capacity building',
  'Service delivery',
  'Health outcomes',
  'Language access',
  'Community engagement',
  'Workforce support',
  'Data and evaluation',
  'Funding and sustainability',
  'Partnerships and networks',
] as const
export type CommunityGoal = (typeof COMMUNITY_GOALS)[number]

/**
 * Who a resource is for (user decision, December 2026). Providers pick these; tags cover
 * anything else. Community Partners pick from the same list for their profile.
 */
export const AUDIENCES = [
  'Older adults',
  'Children and youth',
  'Parents and caregivers',
  'Immigrants and refugees',
  'People with limited English',
  'Farmworkers',
  'Rural communities',
  'Low-income households',
  'People with disabilities',
  'Native American and Indigenous communities',
  'Faith communities',
  'Our staff and volunteers',
] as const
export type Audience = (typeof AUDIENCES)[number]

/** What gets in the way: the barriers a resource helps with (user story, Help me find a resource). */
export const BARRIERS = [
  'Language barriers',
  'Attendance and engagement',
  'Lack of skills or experience in the community',
  'Not enough knowledge or information',
] as const
export type Barrier = (typeof BARRIERS)[number]

/** A Community Partner's own list. Lists hold resources only. */
export interface List {
  id: string
  community_partner_id: CommunityPartnerId
  name: string
  created_on: string
}

/** Membership of a resource on a list. One per (partner, resource). */
export interface ListItem {
  id: string
  community_partner_id: CommunityPartnerId
  list_id: string
  resource_id: ResourceId
  status: Status
  added_on: string
  status_changed_on: string
}

/** Append-only status history. Survives removal from a list. */
export interface UsageEvent {
  id: string
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  status: Status
  on: string
  source: 'save' | 'user' | 'feedback-prompt'
}

/** A change a Provider published for a resource: the resource's changelog. */
export interface ResourceUpdate {
  id: string
  resource_id: ResourceId
  provider_id: ProviderId
  published_on: string // ISO date
  title: string
  summary: string
  /** The update answers a suggested change in feedback. */
  prompted_by_feedback: boolean
}

/**
 * Two organizations that have linked on The Link. Links are mutual: one record
 * per pair, ids in sorted order. How linking works is not yet specified.
 */
export interface Link {
  id: string
  organization_a_id: OrganizationId
  organization_b_id: OrganizationId
  linked_on: string // ISO date
}

/** How Explore's Browse tab sorts resources. */
export const EXPLORE_SORTS = {
  completed: 'Most completed',
  rated: 'Highest rated',
  saved: 'Most saved',
  newest: 'Newest',
} as const
export type ExploreSort = keyof typeof EXPLORE_SORTS

/**
 * A saved Help me find a resource search: its answers and step, as the flow's URL query
 * (src/domain/guided-search.ts). Opening it resumes the flow where it was saved (user decision).
 */
export interface GuidedSearch {
  id: string
  community_partner_id: CommunityPartnerId
  name: string
  /** The flow's URL query, without the leading "?". */
  search: string
  saved_on: string
}

/** A partner's last Explore search, for "Continue your last search" on Home. One per partner. */
export interface RecentSearch {
  id: string
  community_partner_id: CommunityPartnerId
  /** Explore's URL query, without the leading "?" (src/domain/explore.ts). */
  search: string
  searched_on: string
}

/**
 * A resource a partner opened, for "Pick up where you left off" on Home. Latest last; a resource
 * viewed again moves to the end, and only the most recent few per partner are kept.
 */
export interface RecentView {
  id: string
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  viewed_on: string
}

export const NOT_INTERESTED_REASONS = [
  'Not relevant to our work',
  'We use something similar',
  'Not right for our community',
  'Other',
] as const
export type NotInterestedReason = (typeof NOT_INTERESTED_REASONS)[number]

/**
 * "Not interested" on a recommendation (claude/lists.md): hides it from this
 * partner's recommendations. Not a list or status action. Starts empty.
 */
export interface NotInterested {
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  reason: NotInterestedReason
  on: string
}

export interface DemoData {
  providers: Provider[]
  communityPartners: CommunityPartner[]
  resources: Resource[]
  feedback: Feedback[]
  lists: List[]
  listItems: ListItem[]
  usageEvents: UsageEvent[]
  resourceUpdates: ResourceUpdate[]
  links: Link[]
  guidedSearches: GuidedSearch[]
  recentSearches: RecentSearch[]
  recentViews: RecentView[]
  notInterested: NotInterested[]
}
`,Oi=`// Every state change in the demo. Pure functions: they take DemoData and
// return new DemoData, never mutating it. Rules are from claude/lists.md.
import type {
  CommunityPartnerId,
  DemoData,
  Feedback,
  FeedbackUsed,
  List,
  ListItem,
  NotInterestedReason,
  OrganizationId,
  ResourceId,
  Status,
  UsageEvent,
} from './types'

/** Today's date in the browser's time zone, as an ISO date (YYYY-MM-DD). */
export function today(): string {
  const d = new Date()
  return \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`
}

const newId = (prefix: string) => \`\${prefix}-\${crypto.randomUUID().slice(0, 8)}\`

function usageEvent(
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  status: Status,
  source: UsageEvent['source'],
): UsageEvent {
  return {
    id: newId('ue'),
    community_partner_id: communityPartnerId,
    resource_id: resourceId,
    status,
    on: today(),
    source,
  }
}

/** Create an empty list for a Community Partner. */
export function createList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  name: string,
): { data: DemoData; list: List } {
  const list: List = { id: newId('lst'), community_partner_id: communityPartnerId, name: name.trim(), created_on: today() }
  return { data: { ...data, lists: [...data.lists, list] }, list }
}

/**
 * Save a resource to a list. Its status becomes "Want to use".
 * A resource is on exactly one list, so if it is already on another list it moves.
 */
export function saveToList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  listId: string,
): DemoData {
  const existing = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  if (existing?.list_id === listId) return data

  const on = today()
  const listItems: ListItem[] = existing
    ? data.listItems.map((i) =>
        i === existing ? { ...i, list_id: listId, status: 'want_to_use', status_changed_on: on } : i,
      )
    : [
        ...data.listItems,
        {
          id: newId('li'),
          community_partner_id: communityPartnerId,
          list_id: listId,
          resource_id: resourceId,
          status: 'want_to_use',
          added_on: on,
          status_changed_on: on,
        },
      ]
  return {
    ...data,
    listItems,
    usageEvents: [...data.usageEvents, usageEvent(communityPartnerId, resourceId, 'want_to_use', 'save')],
  }
}

/** Change a saved resource's status. Does nothing if the resource is on no list. */
export function setStatus(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  status: Status,
  source: Exclude<UsageEvent['source'], 'save'> = 'user',
): DemoData {
  const item = data.listItems.find(
    (i) => i.community_partner_id === communityPartnerId && i.resource_id === resourceId,
  )
  if (!item || item.status === status) return data
  return {
    ...data,
    listItems: data.listItems.map((i) => (i === item ? { ...i, status, status_changed_on: today() } : i)),
    usageEvents: [...data.usageEvents, usageEvent(communityPartnerId, resourceId, status, source)],
  }
}

/** Rename one of a partner's lists. Blank names are ignored. */
export function renameList(data: DemoData, communityPartnerId: CommunityPartnerId, listId: string, name: string): DemoData {
  const trimmed = name.trim()
  if (!trimmed) return data
  return {
    ...data,
    lists: data.lists.map((l) =>
      l.id === listId && l.community_partner_id === communityPartnerId ? { ...l, name: trimmed } : l,
    ),
  }
}

/**
 * Delete a list. Its resources leave My Resources with it; their usage data and
 * feedback are kept (claude/lists.md).
 */
export function deleteList(data: DemoData, communityPartnerId: CommunityPartnerId, listId: string): DemoData {
  const list = data.lists.find((l) => l.id === listId && l.community_partner_id === communityPartnerId)
  if (!list) return data
  return {
    ...data,
    lists: data.lists.filter((l) => l !== list),
    listItems: data.listItems.filter((i) => i.list_id !== listId),
  }
}

/**
 * Undo a save (the toast after Save to list): put the resource back as it was before, on its
 * old list with its old status, or off My Resources if it wasn't saved. A list made for the save
 * (\`createdListId\`) is deleted too.
 */
export function undoSave(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  previous: ListItem | undefined,
  createdListId?: string,
): DemoData {
  const others = data.listItems.filter((i) => !(i.community_partner_id === communityPartnerId && i.resource_id === resourceId))
  const restored = { ...data, listItems: previous ? [...others, previous] : others }
  return createdListId ? deleteList(restored, communityPartnerId, createdListId) : restored
}

/** Remove a resource from its list, and so from My Resources. Usage and feedback are kept. */
export function removeFromList(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
): DemoData {
  return {
    ...data,
    listItems: data.listItems.filter(
      (i) => !(i.community_partner_id === communityPartnerId && i.resource_id === resourceId),
    ),
  }
}

const linkPair = (a: OrganizationId, b: OrganizationId): [OrganizationId, OrganizationId] => (a < b ? [a, b] : [b, a])

/**
 * Link two organizations. Links are mutual and immediate (there is no request step).
 * How linking works is not yet specified; this is the simplest version.
 */
export function link(data: DemoData, from: OrganizationId, to: OrganizationId): DemoData {
  if (from === to) return data
  const [a, b] = linkPair(from, to)
  if (data.links.some((l) => l.organization_a_id === a && l.organization_b_id === b)) return data
  return { ...data, links: [...data.links, { id: newId('lnk'), organization_a_id: a, organization_b_id: b, linked_on: today() }] }
}

/** Remove the link between two organizations. */
export function unlink(data: DemoData, from: OrganizationId, to: OrganizationId): DemoData {
  const [a, b] = linkPair(from, to)
  return { ...data, links: data.links.filter((l) => !(l.organization_a_id === a && l.organization_b_id === b)) }
}

/** "Not interested" on a recommendation: hides it for this partner, with a reason (claude/lists.md). */
export function markNotInterested(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  reason: NotInterestedReason,
): DemoData {
  const others = data.notInterested.filter(
    (n) => !(n.community_partner_id === communityPartnerId && n.resource_id === resourceId),
  )
  return {
    ...data,
    notInterested: [...others, { community_partner_id: communityPartnerId, resource_id: resourceId, reason, on: today() }],
  }
}

/** Shows hidden recommendations again: one resource, or all of this partner's. */
export function clearNotInterested(data: DemoData, communityPartnerId: CommunityPartnerId, resourceId?: ResourceId): DemoData {
  return {
    ...data,
    notInterested: data.notInterested.filter(
      (n) => !(n.community_partner_id === communityPartnerId && (!resourceId || n.resource_id === resourceId)),
    ),
  }
}

/** Remembers a partner's last Explore search (one per partner), for Home. */
export function recordSearch(data: DemoData, communityPartnerId: CommunityPartnerId, search: string): DemoData {
  const mine = data.recentSearches.find((r) => r.community_partner_id === communityPartnerId)
  if (mine?.search === search) return data
  const others = data.recentSearches.filter((r) => r.community_partner_id !== communityPartnerId)
  return {
    ...data,
    recentSearches: [...others, { id: mine?.id ?? newId('rs'), community_partner_id: communityPartnerId, search, searched_on: today() }],
  }
}

/** How many views are kept for each partner. */
const MAX_VIEWS = 10

/** Remembers that a partner opened a resource, for Pick up where you left off on Home. */
export function recordView(data: DemoData, communityPartnerId: CommunityPartnerId, resourceId: ResourceId): DemoData {
  const mine = data.recentViews.filter((v) => v.community_partner_id === communityPartnerId)
  if (mine[mine.length - 1]?.resource_id === resourceId) return data
  const kept = mine.filter((v) => v.resource_id !== resourceId).slice(-(MAX_VIEWS - 1))
  const others = data.recentViews.filter((v) => v.community_partner_id !== communityPartnerId)
  return {
    ...data,
    recentViews: [...others, ...kept, { id: newId('rv'), community_partner_id: communityPartnerId, resource_id: resourceId, viewed_on: today() }],
  }
}

/**
 * Saves a Help me find a resource search (its URL query) under a name. With an id it updates
 * that saved search (saving again from a reopened one), otherwise it adds one.
 */
export function saveGuidedSearch(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  search: { id?: string; name: string; search: string },
): { data: DemoData; id: string } {
  const existing = search.id
    ? data.guidedSearches.find((g) => g.id === search.id && g.community_partner_id === communityPartnerId)
    : undefined
  const saved = {
    id: existing?.id ?? newId('gs'),
    community_partner_id: communityPartnerId,
    name: search.name.trim(),
    search: search.search.replace(/^\\?/, ''),
    saved_on: today(),
  }
  return {
    id: saved.id,
    data: {
      ...data,
      guidedSearches: existing
        ? data.guidedSearches.map((g) => (g === existing ? saved : g))
        : [...data.guidedSearches, saved],
    },
  }
}

/** The list status that follows "Did you use it?" (user decision). */
export const STATUS_AFTER_FEEDBACK: Record<FeedbackUsed, Status> = {
  Yes: 'completed_use',
  'Not yet': 'want_to_use',
  No: 'did_not_finish',
}

/**
 * Saves a partner's feedback on a resource: one per partner per resource (user decision), so
 * giving it again replaces the earlier one. Also used for answers saved on Exit, which are
 * published too (user decision). The resource's rating follows, since it is worked out from
 * feedback, and its status on the partner's lists follows "Did you use it?" (user decision).
 */
export function saveFeedback(
  data: DemoData,
  communityPartnerId: CommunityPartnerId,
  resourceId: ResourceId,
  fields: Omit<Feedback, 'id' | 'resource_id' | 'community_partner_id' | 'submitted_on'>,
): DemoData {
  const existing = data.feedback.find((f) => f.community_partner_id === communityPartnerId && f.resource_id === resourceId)
  const saved: Feedback = {
    ...fields,
    id: existing?.id ?? newId('fb'),
    resource_id: resourceId,
    community_partner_id: communityPartnerId,
    submitted_on: today(),
  }
  const next = {
    ...data,
    feedback: existing ? data.feedback.map((f) => (f === existing ? saved : f)) : [...data.feedback, saved],
  }
  return setStatus(next, communityPartnerId, resourceId, STATUS_AFTER_FEEDBACK[fields.used], 'feedback-prompt')
}
`,ki=`/** "Oct 6, 2026" from an ISO date (YYYY-MM-DD), read as a local date. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** "1 organization", "32 organizations". */
export function plural(count: number, one: string, many = \`\${one}s\`): string {
  return \`\${count} \${count === 1 ? one : many}\`
}
`,Ai=`/** Adds the value to the list, or removes it if it's there. Returns a new list. */
export const toggle = <T,>(list: readonly T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
`,ji=`export { cn } from "cn"
`,Mi=`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`,Ni=`import { useNavigate, useSearchParams } from 'react-router'
import { AudienceTiles } from '@/components/explore/audience-tiles'
import { ExplorePicks } from '@/components/explore/explore-picks'
import { GoalTiles } from '@/components/explore/goal-tiles'
import { TypeTiles } from '@/components/explore/type-tiles'
import { PageHeader } from '@/components/layout/page-header'
import { OrganizationsView } from '@/components/network/organizations-view'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  exploreSearch,
  noFilters,
  readExploreView,
  readFilters,
  toggleCategory,
  toggleFilter,
  toggleSubcategory,
  type ExploreFilters,
} from '@/domain/explore'
import type { ScreenPageProps } from '@/pages/screen-page'
import { useDemoStore } from '@/store/demo-store'

/**
 * Explore for Community Partners, with two views (user decision, December 2026): Resources, and
 * Organizations to link with. Switching views starts a fresh set of filters.
 */
export function ExplorePage({ accountType }: ScreenPageProps) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const view = readExploreView(params)
  return (
    <>
      <PageHeader title="Explore" />

      <Tabs value={view} onValueChange={(v) => navigate({ search: v === 'organizations' ? '?view=organizations' : '' })}>
        <TabsList variant="line">
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="organizations">Organizations</TabsTrigger>
        </TabsList>
      </Tabs>

      {view === 'resources' ? <ResourcesView /> : <OrganizationsView mode="all" accountType={accountType} view="organizations" />}
    </>
  )
}

/**
 * Explore's Resources view, for quick discovery (user decision, December 2026): tiles for
 * community goals, types and who it's for, then Picked for you, narrowed by the tiles picked,
 * with a link to Resources for every result and all the filters. The picks live in the URL.
 */
function ResourcesView() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const yours = data.communityPartners.find((c) => c.id === cpId)?.audiences ?? []

  // Only the groups Explore has tiles for; the rest of the filters are on Resources.
  const read = readFilters(params)
  const filters: ExploreFilters = {
    ...noFilters(),
    categories: read.categories,
    subcategories: read.subcategories,
    goals: read.goals,
    audiences: read.audiences,
  }
  const go = (next: Partial<ExploreFilters>) => navigate({ search: exploreSearch('browse', { ...filters, ...next }) }, { replace: true })

  return (
    <>
      <GoalTiles picked={filters.goals} onToggle={(goal) => go(toggleFilter(filters, 'goals', goal))} />

      <TypeTiles
        filters={filters}
        onToggleCategory={(category) => go(toggleCategory(filters, category))}
        onToggleSub={(sub) => go(toggleSubcategory(filters, sub))}
      />

      <AudienceTiles yours={yours} picked={filters.audiences} onToggle={(audience) => go(toggleFilter(filters, 'audiences', audience))} />

      <ExplorePicks data={data} cpId={cpId} filters={filters} onChange={go} />
    </>
  )
}
`,Pi=`import { CircleCheck, Lock, Star, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { explorePaths } from '@/app/paths'
import { useOriginVisit } from '@/app/visit-history'
import { AnswerOption } from '@/components/find/answer-option'
import { FlowQuestion } from '@/components/flow/flow-question'
import { FlowProgress } from '@/components/flow/flow-progress'
import { FlowTextarea } from '@/components/flow/flow-textarea'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  FEEDBACK_STEP_LABELS,
  feedbackSearch,
  fromFeedback,
  hasAnswers,
  isAnswered,
  nextFeedbackStep,
  NOT_USED_REASONS,
  NOT_YET,
  readFeedback,
  resumeStep,
  stepsFor,
  SUGGESTED_CHANGES,
  toFeedbackFields,
  type FeedbackAnswers,
  type FeedbackStep,
} from '@/domain/feedback-flow'
import { resourceRating, savedPlacement } from '@/domain/selectors'
import { STATUS_LABELS, type Resource, type ResourceId } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'


const RATING_WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

/**
 * Community Partner: Give feedback (user story "Provide feedback on the resource", flow in
 * Figma). Full screen and one question at a time, like Help me find a resource (user
 * decision). Stars elsewhere open it with their rating filled in and "Did you use it?" as
 * Yes; Review buttons open it empty. Earlier feedback opens to be edited (one per resource,
 * user decision). Close asks to save what has been answered and exit, or discard it.
 */
export function FeedbackPage() {
  const resourceId = (useParams().resourceId ?? '') as ResourceId
  const location = useLocation()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const saveFeedback = useDemoStore((s) => s.saveFeedback)
  const resource = data.resources.find((r) => r.id === resourceId)
  const existing = data.feedback.find((f) => f.resource_id === resourceId && f.community_partner_id === cpId)
  // A resource already marked Completed use opens "Did you use it?" with Yes selected (claude/lists.md).
  const completed = useDemoStore((s) => savedPlacement(s.data, s.session.communityPartnerId, resourceId)?.item.status === 'completed_use')
  const origin = useOriginVisit()
  const exit = origin ?? { label: 'the resource', to: explorePaths.resource(resourceId) }

  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const done = params.get('step') === 'done'
  const { step, answers, started } = readFeedback(params)
  const [confirmingCancel, setConfirmingCancel] = useState(false)

  const go = (to: FeedbackStep | 'done', next: FeedbackAnswers, replace = false) =>
    navigate(
      { search: to === 'done' ? '?step=done' : feedbackSearch(to, next) },
      // Answer changes replace the entry, so Back moves between questions.
      { replace, preventScrollReset: replace },
    )
  const answer = (next: FeedbackAnswers) => go(step, next, true)

  // Opening: earlier feedback comes back to edit, where it was left; a star's rating is filled in.
  useEffect(() => {
    if (started || done) return
    const fromStars = answers.rating > 0
    const base = existing ? { ...fromFeedback(existing), ...(fromStars ? { used: 'Yes' as const, rating: answers.rating } : {}) } : answers
    const start = completed && base.used === '' ? { ...base, used: 'Yes' as const } : base
    go(existing && !fromStars ? resumeStep(start) : 'used', start, true)
  }, [started, done])

  // A new question starts at the top, with its heading focused.
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [step, done])

  if (!resource || (!started && !done)) return null
  const provider = data.providers.find((p) => p.id === resource.provider_id)

  const path = stepsFor(answers)
  const following = nextFeedbackStep(step, answers)
  const next = () => {
    if (following !== 'done') return go(following, answers)
    saveFeedback(resource.id, toFeedbackFields(answers))
    go('done', answers)
  }
  const back = () => {
    const i = path.indexOf(step)
    if (i > 0) go(path[i - 1], answers)
  }
  // Close asks first, encouraging the person to save and finish later, unless there is nothing to lose.
  const cancel = () => {
    if (done || !hasAnswers(answers)) return navigate(exit.to)
    setConfirmingCancel(true)
  }
  // Keeps what has been answered, to finish another time.
  const saveForLater = () => {
    saveFeedback(resource.id, toFeedbackFields(answers))
    navigate(exit.to)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        {done ? (
          <div aria-hidden className="h-1.5 rounded-full bg-primary motion-safe:animate-in motion-safe:fade-in" />
        ) : (
          <FlowProgress
            labels={path.map((s) => FEEDBACK_STEP_LABELS[s])}
            current={path.indexOf(step)}
            canJump={(i) => isAnswered(path[i], answers)}
            onJump={(i) => go(path[i], answers)}
          />
        )}
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            Feedback on <span className="font-medium text-foreground">{resource.name}</span>
          </p>
          <Button variant="ghost" size="sm" onClick={cancel}>
            <X data-icon="inline-start" />
            Close
            <span className="sr-only">, back to {exit.label}</span>
          </Button>
        </div>
      </div>

      {done ? (
        <Done resource={resource} providerName={provider?.name ?? 'the Provider'} exit={exit} heading={heading} />
      ) : (
        <FlowQuestion
          id="feedback-question"
          headingRef={heading}
          title={questionTitle(step, resource)}
          intro={INTROS[step]}
          small={step === 'used'}
          onBack={step === 'used' ? undefined : back}
          onNext={next}
          nextLabel={
            following === 'done'
              ? answers.used === 'No'
                ? 'Finish'
                : 'Send feedback'
              : step === 'used'
                ? 'Share detailed feedback'
                : 'Next'
          }
          centered={step === 'used'}
          nextDisabled={!isAnswered(step, answers)}
        >
          <Question step={step} answers={answers} onAnswer={answer} />
        </FlowQuestion>
      )}

      <AlertDialog open={confirmingCancel} onOpenChange={setConfirmingCancel}>
        <AlertDialogContent>
          <Button variant="ghost" size="icon-sm" className="absolute top-2 right-2" onClick={() => setConfirmingCancel(false)}>
            <X />
            <span className="sr-only">Close, keep working on my feedback</span>
          </Button>
          <AlertDialogHeader>
            <AlertDialogTitle>Save your progress?</AlertDialogTitle>
            <AlertDialogDescription>
              Your answers help the Provider improve this resource for other organizations, and the more detail you can share, the better.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="ghost" onClick={() => navigate(exit.to)}>
              Discard progress
            </AlertDialogCancel>
            <AlertDialogAction onClick={saveForLater}>Save and exit</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function questionTitle(step: FeedbackStep, resource: Resource): string {
  switch (step) {
    case 'used':
      return \`Did you use \${resource.name}?\`
    case 'goal':
      return 'What was your goal in using it?'
    case 'helped':
      return 'How well did it help you reach that goal?'
    case 'fit':
      return 'How appropriate was it for the community you work with?'
    case 'change':
      return 'What would make it a better fit?'
    case 'recommend':
      return 'Would you recommend it to others?'
    case 'note':
      return 'Anything else you’d like us to know?'
  }
}

/** The line under each question. */
const INTROS: Partial<Record<FeedbackStep, ReactNode>> = {
  goal: 'A sentence or two is plenty.',
  helped: 'Be honest: low scores help Providers just as much as high ones.',
  fit: 'Think about language, culture and how people in your community live.',
  change: 'Pick the change that would matter most.',
  recommend: 'To another organization like yours.',
  note: (
    <span className="inline-flex items-center gap-1.5">
      <Lock aria-hidden className="size-4 shrink-0" />
      This stays private. It won’t be shared with the Provider.
    </span>
  ),
}

interface QuestionProps {
  step: FeedbackStep
  answers: FeedbackAnswers
  onAnswer: (next: FeedbackAnswers) => void
}

/** The answers to the current question. Single choices replace each other. */
function Question({ step, answers: a, onAnswer }: QuestionProps) {
  const set = (patch: Partial<FeedbackAnswers>) => onAnswer({ ...a, ...patch })
  const grid = 'grid gap-3 sm:grid-cols-2'

  switch (step) {
    case 'used':
      return (
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap justify-center gap-3">
            {(['Yes', 'No'] as const).map((v) => (
              <AnswerOption key={v} className="w-auto pr-6" selected={a.used === v} onToggle={() => set({ used: a.used === v ? '' : v })}>
                {v}
              </AnswerOption>
            ))}
          </div>
          {a.used === 'Yes' && (
            <div className="mt-8 flex flex-col gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2">
              <h2 className="text-center font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">Overall, how would you rate your experience?</h2>
              <p className="text-center text-base">Think about the whole experience, from finding it to using it.</p>
              <StarAnswer value={a.rating} onChange={(rating) => set({ rating })} />
              {a.rating > 0 && (
                <Alert className="mt-4">
                  <CircleCheck />
                  <AlertTitle>Thank you for your feedback</AlertTitle>
                  <AlertDescription>
                    We’ve got your rating. The more detail you can provide, the better this resource can be improved for other organizations.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
          {a.used === 'No' && (
            <div className="flex flex-col gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2">
              <h2 className="text-center font-heading text-xl font-semibold tracking-tight">What got in the way?</h2>
              <div className={grid}>
                {NOT_USED_REASONS.map((r) => (
                  <AnswerOption
                    key={r}
                    selected={a.reason === r}
                    onToggle={() => set({ reason: a.reason === r ? '' : r })}
                    hint={r === NOT_YET ? 'You can rate it once you have' : undefined}
                  >
                    {r}
                  </AnswerOption>
                ))}
              </div>
              {a.reason !== '' && a.reason !== NOT_YET && (
                <Alert>
                  <CircleCheck />
                  <AlertDescription>Thanks for your feedback. It will be shared with the Provider.</AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </div>
      )
    case 'goal':
      return (
        <FlowTextarea
          label="Your goal"
          hideLabel
          value={a.goal}
          onChange={(goal) => set({ goal })}
          placeholder="For example, help families understand the new clinic hours"
          autoFocus
        />
      )
    case 'helped':
      return (
        <div className="flex flex-col gap-6">
          <ScaleAnswer value={a.helped} onChange={(helped) => set({ helped })} low="Not at all" high="Completely" />
          <FlowTextarea label="Tell us more (optional)" value={a.helpedComment} onChange={(helpedComment) => set({ helpedComment })} />
        </div>
      )
    case 'fit':
      return (
        <div className="flex flex-col gap-6">
          <ScaleAnswer value={a.fit} onChange={(fit) => set({ fit })} low="Not at all" high="Very appropriate" />
          <FlowTextarea label="Tell us more (optional)" value={a.fitComment} onChange={(fitComment) => set({ fitComment })} />
        </div>
      )
    case 'change':
      return (
        <div className="flex flex-col gap-6">
          <div className={grid}>
            {SUGGESTED_CHANGES.map((c) => (
              <AnswerOption key={c} selected={a.change === c} onToggle={() => set({ change: a.change === c ? '' : c })}>
                {c}
              </AnswerOption>
            ))}
          </div>
          <FlowTextarea
            label="Anything specific? (optional)"
            value={a.changeComment}
            onChange={(changeComment) => set({ changeComment })}
          />
        </div>
      )
    case 'recommend':
      return (
        <div className="flex flex-col gap-6">
          <div className={grid}>
            {(['Yes', 'No'] as const).map((v) => (
              <AnswerOption key={v} selected={a.recommend === v} onToggle={() => set({ recommend: a.recommend === v ? '' : v })}>
                {v}
              </AnswerOption>
            ))}
          </div>
          <FlowTextarea label="Why? (optional)" value={a.recommendReason} onChange={(recommendReason) => set({ recommendReason })} />
        </div>
      )
    case 'note':
      return (
        <FlowTextarea
          label="Anything else (optional)"
          hideLabel
          value={a.note}
          onChange={(note) => set({ note })}
          placeholder="Optional"
          rows={4}
          autoFocus
        />
      )
  }
}

/** Five large stars; the chosen rating also shows in words. */
function StarAnswer({ value, onChange }: { value: number; onChange: (rating: number) => void }) {
  const [hovered, setHovered] = useState(0)
  const shown = hovered || value
  return (
    <div className="flex flex-col items-center gap-3">
      <div role="radiogroup" aria-label="Overall rating" className="flex items-center gap-1 sm:gap-2" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={\`\${n} out of 5, \${RATING_WORDS[n]}\`}
            onClick={() => onChange(n)}
            onMouseEnter={() => setHovered(n)}
            className="rounded-lg p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Star
              aria-hidden
              className={cn(
                'size-10 transition duration-150 ease-out sm:size-12',
                n <= shown ? 'fill-foreground text-foreground' : 'text-muted-foreground/40',
                n <= shown && 'motion-safe:scale-105',
              )}
            />
          </button>
        ))}
      </div>
      <p className="h-6 text-base font-medium" aria-live="polite">
        {shown ? \`\${RATING_WORDS[shown]} · \${shown} out of 5\` : ''}
      </p>
    </div>
  )
}

/** A 1–5 scale as five numbered buttons with words at the ends (user decision). */
function ScaleAnswer({ value, onChange, low, high }: { value: number; onChange: (n: number) => void; low: string; high: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div role="radiogroup" aria-label={\`1 is \${low}, 5 is \${high}\`} className="grid grid-cols-5 gap-2 sm:gap-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={n === 1 ? \`1, \${low}\` : n === 5 ? \`5, \${high}\` : String(n)}
            onClick={() => onChange(n)}
            className={cn(
              'flex h-14 items-center justify-center rounded-xl border bg-background text-lg font-semibold outline-none',
              'transition duration-200 ease-out hover:border-foreground/30 focus-visible:ring-3 focus-visible:ring-ring/50',
              value === n && 'border-primary bg-primary text-primary-foreground hover:border-primary',
            )}
          >
            {n}
          </button>
        ))}
      </div>
      <div aria-hidden className="flex justify-between gap-4 text-sm text-muted-foreground">
        <span>{low}</span>
        <span className="text-right">{high}</span>
      </div>
    </div>
  )
}

interface DoneProps {
  resource: Resource
  providerName: string
  exit: { label: string; to: string }
  heading: RefObject<HTMLHeadingElement | null>
}

/** After sending: thanks, what happened (the rating, who was told) and the way out. Nothing is sent in the prototype. */
function Done({ resource, providerName, exit, heading }: DoneProps) {
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const own = data.feedback.find((f) => f.resource_id === resource.id && f.community_partner_id === cpId)
  const rating = resourceRating(data, resource.id)
  const item = data.listItems.find((i) => i.resource_id === resource.id && i.community_partner_id === cpId)
  const message =
    own?.used === 'Yes' && rating.average !== null
      ? \`\${resource.name} is now rated \${rating.average.toFixed(1)} from \${plural(rating.count, 'review')}. We’ve let \${providerName} and the HTG team know.\`
      : own?.used === 'Not yet'
        ? 'Come back and rate it once you’ve used it.'
        : \`\${providerName} and the HTG team will see why it didn’t work for you.\`
  return (
    <section aria-labelledby="feedback-done" className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 py-6 text-center md:py-12">
      <CircleCheck
        aria-hidden
        className="size-14 text-primary motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500 motion-safe:ease-out"
      />
      <div className="flex flex-col gap-3">
        <h1
          id="feedback-done"
          ref={heading}
          tabIndex={-1}
          className="font-heading text-3xl font-semibold tracking-tight text-balance outline-none md:text-4xl"
        >
          Thanks for your feedback
        </h1>
        <p className="text-base text-pretty">{message}</p>
        {/* The first answer sets the list status (user decision). */}
        {item && (
          <p className="text-base text-pretty">
            It’s now marked <span className="font-medium">{STATUS_LABELS[item.status]}</span> on your list.
          </p>
        )}
      </div>
      <Button asChild size="lg">
        <Link to={exit.to}>Done</Link>
      </Button>
    </section>
  )
}
`,Fi=`import { ArrowRight, Check, ChevronDown, CircleCheck, LoaderCircle, MessageSquarePlus, Pencil, RotateCcw, X } from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { explorePaths } from '@/app/paths'
import { useOriginVisit } from '@/app/visit-history'
import { AnswerOption, OtherOption } from '@/components/find/answer-option'
import { RequestDialog } from '@/components/find/find-dialogs'
import { FlowQuestion } from '@/components/flow/flow-question'
import { FlowProgress } from '@/components/flow/flow-progress'
import { MatchCard } from '@/components/find/match-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { categoryOf, exploreSearch, subcategoriesOf } from '@/domain/explore'
import {
  autosaveName,
  EMPTY_ANSWERS,
  FIND_QUESTIONS,
  findExploreFilters,
  findResults,
  findSearch,
  isAnswered,
  nextStep,
  readFind,
  type FindAnswers,
  type FindQuestion,
  type FindResults,
  type FindStep,
} from '@/domain/guided-search'
import { AUDIENCES, BARRIERS, CATEGORIES, COMMUNITY_GOALS, type Category, type DemoData } from '@/domain/types'
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

const STEP_LABELS: Record<FindQuestion, string> = {
  for: 'Who it’s for',
  goal: 'Goal',
  barrier: 'What’s in the way',
  type: 'Formats',
  sub: 'What’s worked',
}

const QUESTIONS: Record<FindQuestion, { title: string; intro: string }> = {
  for: {
    title: 'Who is this for?',
    intro: 'We’ve started with the communities in your profile. Change them if this is for someone else.',
  },
  goal: {
    title: 'What goal are you hoping to achieve?',
    intro: 'We’ll narrow resources down to the ones that help with what you’re working toward.',
  },
  barrier: {
    title: 'What’s getting in the way?',
    intro: 'Knowing what’s holding things back helps us find resources that tackle it.',
  },
  type: {
    title: 'Which formats have worked for you before?',
    intro: 'Pick the kinds of resources your team has had success with.',
  },
  sub: {
    title: 'Which of these have worked well?',
    intro: 'Narrow it down within the formats you picked.',
  },
}

/** Under every "I don't know": it moves on without narrowing anything (user decision). */
const UNKNOWN_HINT = 'Recommendations will fit your answers so far'

/**
 * Community Partner: Help me find a resource (user story, flow and wireframes in Figma).
 * One question at a time, from set lists ("Other" opens a text box). The matches below
 * refine as the partner answers. The step and answers live in the URL; "saved" names the
 * saved search being worked on. The search saves itself from the second question on, and
 * again on every new page (user decision); the partner can rename it.
 */
export function FindPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const saveGuidedSearch = useDemoStore((s) => s.saveGuidedSearch)
  const partner = data.communityPartners.find((c) => c.id === cpId)
  const origin = useOriginVisit()

  const params = useMemo(() => new URLSearchParams(location.search), [location.search])
  const { step, answers, started } = readFind(params)
  const savedId = params.get('saved') ?? undefined
  const saved = data.guidedSearches.find((g) => g.id === savedId && g.community_partner_id === cpId)
  const results = useMemo(() => findResults(data, cpId, answers), [data, cpId, answers])

  const [requestOpen, setRequestOpen] = useState(false)
  const [saving, setSaving] = useState<SaveState>({ status: 'idle', count: 0 })
  const savingTimer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(savingTimer.current), [])

  /** Saves the search as it will be on the page shown next, with the saving animation. */
  const store = (to: FindStep, next: FindAnswers, name = autosaveName(saved, next)) => {
    const id = saveGuidedSearch({ id: saved?.id, name, search: findSearch(to, next) })
    // Saving is instant in the prototype; a short "Saving" beat makes the save visible.
    setSaving((s) => ({ status: 'saving', count: s.count + 1 }))
    window.clearTimeout(savingTimer.current)
    savingTimer.current = window.setTimeout(() => setSaving((s) => ({ ...s, status: 'saved' })), 700)
    return id
  }

  const go = (to: FindStep, next: FindAnswers, how: { replace?: boolean; animate?: boolean } = {}) => {
    // Answer changes stay on the page; a new page saves, from the second question on.
    const id = how.replace || (to === 'for' && !saved) ? saved?.id : store(to, next)
    navigate(
      { search: findSearch(to, next) + (id ? \`&saved=\${id}\` : '') },
      // Answer changes replace the entry (Back moves between questions, not clicks) and animate the matches.
      { replace: how.replace, viewTransition: how.animate, preventScrollReset: how.replace },
    )
  }
  const answer = (next: FindAnswers) => go(step, next, { replace: true, animate: true })

  // A fresh start begins with the partner's profile audiences picked (user decision).
  const profileAudiences = useMemo(() => partner?.audiences ?? [], [partner])
  useEffect(() => {
    if (!started) go('for', { ...EMPTY_ANSWERS, audiences: profileAudiences }, { replace: true })
  }, [started, profileAudiences])

  // A new question starts at the top of the page.
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    heading.current?.focus({ preventScroll: true })
  }, [step])

  /**
   * Resources with the answers as filters (user decision). The search saves first, so the results'
   * banner can lead back to it.
   */
  const toResources = () => {
    const id = store(step, answers)
    navigate({ pathname: explorePaths.resources, search: exploreSearch('browse', { ...findExploreFilters(step, answers), fromFind: id }) })
  }
  const next = () => {
    const to = nextStep(step, answers)
    // The end of the flow (the last question, "I don't know" or "None of these").
    if (to === 'results') toResources()
    else go(to, answers)
  }
  // A fresh search (not the saved one being worked on), so saving later doesn't overwrite it.
  const startOver = () => navigate({ search: findSearch('for', { ...EMPTY_ANSWERS, audiences: profileAudiences }) })
  const back = () => {
    if (step !== 'for') go(FIND_QUESTIONS[FIND_QUESTIONS.indexOf(step) - 1], answers)
  }

  const rename = (name: string) => {
    store(step, answers, name)
  }

  const exit = origin ?? { label: 'Explore', to: explorePaths.home }

  if (!partner || !started) return null

  return (
    <div className="flex flex-col gap-8 pb-20 md:pb-0">
      <div className="flex flex-col gap-3">
        <Progress step={step} answers={answers} onJump={(q) => go(q, answers)} />
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="flex min-h-8 items-center text-sm text-muted-foreground">Help me find a resource</p>
          {/* On the right, together (user decision): the name and rename, the save status, Exit. */}
          <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-1">
            {/* The name shows once the search has saved, after the saving animation. */}
            {saved && saving.status !== 'saving' && <SearchName key={saved.id} name={saved.name} onRename={rename} />}
            <SaveStatus saving={saving} saved={Boolean(saved)} />
            <Button asChild variant="ghost" size="sm">
              <Link to={exit.to}>
                <X data-icon="inline-start" />
                Exit
                <span className="sr-only">, back to {exit.label}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <FlowQuestion
        id="find-question"
        headingRef={heading}
        title={QUESTIONS[step].title}
        intro={step === 'sub' && answers.typeUnknown ? 'Pick any that have worked well for your team.' : QUESTIONS[step].intro}
        wide
        onBack={step === 'for' ? undefined : back}
        onNext={next}
        nextLabel={nextStep(step, answers) === 'results' ? 'See all results' : 'Next'}
        nextDisabled={!isAnswered(step, answers)}
        actions={
          // The last screen: start over from the profile's audiences, as a new search.
          nextStep(step, answers) === 'results' && (
            <Button size="lg" variant="outline" onClick={startOver}>
              <RotateCcw data-icon="inline-start" />
              Start over
            </Button>
          )
        }
      >
        <Options step={step} answers={answers} onAnswer={answer} onRequest={() => setRequestOpen(true)} />
      </FlowQuestion>

      <LiveResults data={data} answers={answers} results={results} onAllResults={toResources} />

      <RequestDialog open={requestOpen} onOpenChange={setRequestOpen} answers={answers} />
    </div>
  )
}

interface SaveState {
  status: 'idle' | 'saving' | 'saved'
  /** Bumps on every save, to replay the animation. */
  count: number
}

/** The autosave, beside Exit: "Saving…", then a check that pops in with "Search saved". */
function SaveStatus({ saving, saved }: { saving: SaveState; saved: boolean }) {
  return (
    <p role="status" className="flex items-center gap-1.5 text-sm text-muted-foreground">
      {saving.status === 'saving' ? (
        <>
          <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
          Saving…
        </>
      ) : saved ? (
        <span key={saving.count} className="flex items-center gap-1.5 motion-safe:animate-in motion-safe:fade-in">
          <CircleCheck
            aria-hidden
            className="size-4 text-primary motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500 motion-safe:ease-out"
          />
          Search saved
        </span>
      ) : null}
    </p>
  )
}

/** The saved search's name, which the partner can change in place. */
function SearchName({ name, onRename }: { name: string; onRename: (name: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(name)
  const id = useId()
  const edit = useRef<HTMLButtonElement>(null)
  const trimmed = draft.trim()
  const close = () => {
    setEditing(false)
    requestAnimationFrame(() => edit.current?.focus())
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!trimmed) return
    if (trimmed !== name) onRename(trimmed)
    close()
  }

  if (editing) {
    return (
      <form onSubmit={submit} className="flex items-center gap-1">
        <label htmlFor={id} className="sr-only">
          Search name
        </label>
        <Input
          id={id}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && close()}
          autoFocus
          autoComplete="off"
          className="h-8 w-56 sm:w-72"
        />
        <Button type="submit" size="icon-sm" disabled={!trimmed} aria-label="Save name">
          <Check />
        </Button>
        <Button type="button" variant="ghost" size="icon-sm" onClick={close} aria-label="Cancel">
          <X />
        </Button>
      </form>
    )
  }
  return (
    <span className="flex min-w-0 items-center gap-1 text-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-2 motion-safe:duration-300">
      <span className="truncate font-medium">{name}</span>
      <Button
        ref={edit}
        variant="ghost"
        size="icon-sm"
        onClick={() => {
          setDraft(name)
          setEditing(true)
        }}
        aria-label={\`Rename search, \${name}\`}
      >
        <Pencil />
      </Button>
    </span>
  )
}

/**
 * Five segments, one per question (no visible step names, user decision; screen readers
 * still hear them). Answered questions can be revisited.
 */
function Progress({ step, answers, onJump }: { step: FindStep; answers: FindAnswers; onJump: (q: FindQuestion) => void }) {
  return (
    <FlowProgress
      labels={FIND_QUESTIONS.map((q) => STEP_LABELS[q])}
      current={FIND_QUESTIONS.indexOf(step)}
      canJump={(i) => isAnswered(FIND_QUESTIONS[i], answers)}
      onJump={(i) => onJump(FIND_QUESTIONS[i])}
    />
  )
}

interface OptionsProps {
  step: FindQuestion
  answers: FindAnswers
  onAnswer: (next: FindAnswers) => void
  onRequest: () => void
}

/** The answers to the current question. "I don't know" and "None of these" clear the rest, and the reverse. */
function Options({ step, answers: a, onAnswer, onRequest }: OptionsProps) {
  const grid = 'grid gap-3 sm:grid-cols-2'
  const set = (patch: Partial<FindAnswers>) => onAnswer({ ...a, ...patch })

  if (step === 'for') return <AudienceOptions answers={a} onAnswer={onAnswer} />

  if (step === 'goal') {
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {COMMUNITY_GOALS.map((g) => (
            <AnswerOption key={g} selected={a.goals.includes(g)} onToggle={() => set({ goals: toggle(a.goals, g), goalUnknown: false })}>
              {g}
            </AnswerOption>
          ))}
        </div>
        <div className={grid}>
          <OtherOption
            value={a.otherGoal}
            onChange={(v) => set({ otherGoal: v, goalUnknown: v ? false : a.goalUnknown })}
            about="Goal"
            placeholder="For example, heat safety"
          />
          <AnswerOption
            selected={a.goalUnknown}
            onToggle={() => set({ goalUnknown: !a.goalUnknown, goals: [], otherGoal: '' })}
            hint={UNKNOWN_HINT}
            className="self-start"
          >
            I don’t know
          </AnswerOption>
        </div>
      </div>
    )
  }

  if (step === 'barrier') {
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {BARRIERS.map((b) => (
            <AnswerOption
              key={b}
              selected={a.barriers.includes(b)}
              onToggle={() => set({ barriers: toggle(a.barriers, b), barrierUnknown: false })}
            >
              {b}
            </AnswerOption>
          ))}
        </div>
        <div className={grid}>
          <OtherOption
            value={a.otherBarrier}
            onChange={(v) => set({ otherBarrier: v, barrierUnknown: v ? false : a.barrierUnknown })}
            about="What’s in the way"
            placeholder="For example, transportation"
          />
          <AnswerOption
            selected={a.barrierUnknown}
            onToggle={() => set({ barrierUnknown: !a.barrierUnknown, barriers: [], otherBarrier: '' })}
            hint={UNKNOWN_HINT}
            className="self-start"
          >
            I don’t know
          </AnswerOption>
        </div>
      </div>
    )
  }

  if (step === 'type') {
    const cats = Object.keys(CATEGORIES) as Category[]
    return (
      <div className="flex flex-col gap-3">
        <div className={grid}>
          {cats.map((c) => (
            <AnswerOption
              key={c}
              selected={a.categories.includes(c)}
              onToggle={() =>
                set({
                  categories: toggle(a.categories, c),
                  // Unpicking a format drops its subcategories.
                  subcategories: a.subcategories.filter((s) => categoryOf(s) !== c || !a.categories.includes(c)),
                  categoriesNone: false,
                  typeUnknown: false,
                })
              }
              hint={subcategoriesOf(c).slice(0, 3).join(', ') + (subcategoriesOf(c).length > 3 ? ' and more' : '')}
            >
              {c}
            </AnswerOption>
          ))}
        </div>
        <NoneOption
          none={a.categoriesNone}
          unknown={a.typeUnknown}
          onToggleNone={() =>
            set({ categoriesNone: !a.categoriesNone, typeUnknown: false, categories: [], subcategories: [], subcategoriesNone: false })
          }
          onToggleUnknown={() => set({ typeUnknown: !a.typeUnknown, categoriesNone: false, categories: [], subcategories: [] })}
          onRequest={onRequest}
        />
      </div>
    )
  }

  // Formats were "I don't know": show every format's subcategories.
  const formats = a.typeUnknown ? (Object.keys(CATEGORIES) as Category[]) : a.categories
  return (
    <div className="flex flex-col gap-6">
      {formats.map((c) => (
        <fieldset key={c} className="flex flex-col gap-3">
          <legend className="mb-3 text-sm font-semibold">{c}</legend>
          <div className={grid}>
            {subcategoriesOf(c).map((s) => (
              <AnswerOption
                key={s}
                selected={a.subcategories.includes(s)}
                onToggle={() => set({ subcategories: toggle(a.subcategories, s), subcategoriesNone: false, subUnknown: false })}
              >
                {s}
              </AnswerOption>
            ))}
          </div>
        </fieldset>
      ))}
      <NoneOption
        none={a.subcategoriesNone}
        unknown={a.subUnknown}
        onToggleNone={() => set({ subcategoriesNone: !a.subcategoriesNone, subUnknown: false, subcategories: [] })}
        onToggleUnknown={() => set({ subUnknown: !a.subUnknown, subcategoriesNone: false, subcategories: [] })}
        onRequest={onRequest}
      />
    </div>
  )
}

interface NoneOptionProps {
  none: boolean
  unknown: boolean
  onToggleNone: () => void
  onToggleUnknown: () => void
  onRequest: () => void
}

/**
 * "None of these have worked" (with Request something once picked, flow chart) and
 * "I don't know" (user decision), side by side under the formats or subcategories.
 */
function NoneOption({ none, unknown, onToggleNone, onToggleUnknown, onRequest }: NoneOptionProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <AnswerOption selected={none} onToggle={onToggleNone}>
          None of these have worked
        </AnswerOption>
        <AnswerOption selected={unknown} onToggle={onToggleUnknown} hint={UNKNOWN_HINT}>
          I don’t know
        </AnswerOption>
      </div>
      {none && (
        <div className="flex flex-col gap-3 rounded-xl bg-muted p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Can’t see what you need? Tell our support team and they’ll help you find it.</p>
          <Button variant="outline" size="sm" className="w-fit shrink-0 bg-background" onClick={onRequest}>
            <MessageSquarePlus data-icon="inline-start" />
            Request something
          </Button>
        </div>
      )}
    </div>
  )
}

/** Question 1: every audience, plus "Other". The profile's audiences start picked (user decision). */
function AudienceOptions({ answers: a, onAnswer }: { answers: FindAnswers; onAnswer: (next: FindAnswers) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {AUDIENCES.map((x) => (
        <AnswerOption key={x} selected={a.audiences.includes(x)} onToggle={() => onAnswer({ ...a, audiences: toggle(a.audiences, x) })}>
          {x}
        </AnswerOption>
      ))}
      <OtherOption
        value={a.otherAudience}
        onChange={(v) => onAnswer({ ...a, otherAudience: v })}
        about="Who this is for"
        placeholder="For example, Mixteco speakers"
      />
    </div>
  )
}

interface LiveResultsProps {
  data: DemoData
  answers: FindAnswers
  results: FindResults
  onAllResults: () => void
}

/** Under the question: how many resources fit so far, and the top three, refining as the partner answers. */
function LiveResults({ data, answers, results, onAllResults }: LiveResultsProps) {
  const section = useRef<HTMLElement>(null)
  const exact = results.matches.length
  // The phone bar hides once the matches themselves are on screen.
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <section ref={section} aria-labelledby="find-results" className="flex scroll-mt-20 flex-col gap-4 rounded-2xl bg-muted p-4 md:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 id="find-results" className="font-heading text-lg font-semibold">
              Best matches for you
            </h2>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {exact
                ? \`\${plural(exact, 'resource')} \${exact === 1 ? 'fits' : 'fit'} your answers\`
                : 'Nothing fits every answer yet. These come closest.'}
            </p>
          </div>
          {/* Always there, however few match (user decision). */}
          <Button variant="outline" size="sm" className="w-fit bg-background" onClick={onAllResults}>
            Go to all results
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {results.top.map((r, i) => (
            <li key={r.id} className="min-w-0">
              <MatchCard data={data} resource={r} answers={answers} rank={i + 1} />
            </li>
          ))}
        </ol>
      </section>
      {/* Phones: the matches sit below a long question, so a bar keeps the count in view. */}
      <div
        className={cn(
          'fixed inset-x-4 bottom-4 z-20 transition duration-300 ease-out md:hidden',
          inView && 'pointer-events-none translate-y-4 opacity-0',
        )}
        aria-hidden={inView}
      >
        <button
          type="button"
          tabIndex={inView ? -1 : undefined}
          onClick={() => section.current?.scrollIntoView({ behavior: 'smooth' })}
          className="flex w-full items-center justify-between gap-3 rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="font-medium tabular-nums">{exact ? \`\${plural(exact, 'match', 'matches')} so far\` : 'No exact matches yet'}</span>
          <span className="flex items-center gap-1 opacity-80">
            See top 3
            <ChevronDown className="size-4" aria-hidden />
          </span>
        </button>
      </div>
    </>
  )
}
`,Ii=`import { useState } from 'react'
import { networkPath } from '@/app/paths'
import { CurrentlyUsing, PickUp } from '@/components/home/currently-using'
import { FeedbackHighlight } from '@/components/home/feedback-highlight'
import { HomeHero } from '@/components/home/home-hero'
import { PendingBanner } from '@/components/home/pending-banner'
import { Picks } from '@/components/home/picks'
import { TileHeading } from '@/components/home/tile-heading'
import { UpdateTypeFilter } from '@/components/home/update-type-filter'
import { UpdatesFeed } from '@/components/home/updates-feed'
import { Card } from '@/components/ui/card'
import { HOME_UPDATE_KINDS, feedbackImpact, homeUpdates, type HomeUpdateKind } from '@/domain/home'
import { linkedOrganizationIds, savedRows } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData } from '@/domain/types'
import { plural } from '@/lib/format'
import { toggle } from '@/lib/toggle'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * Community Partner Home, from the home feed mockup (htlink/design exploration/16-combined.html):
 * a greeting and search; feedback waiting; Currently using beside Pick up where you left
 * off; the network's updates beside what the partner's feedback changed; then Find
 * something new and Picked for you. On phones everything stacks, with the highlight above the feed.
 */
export function HomePage() {
  const data = useDemoStore((s) => s.data)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const partner = data.communityPartners.find((c) => c.id === cpId)
  const rows = savedRows(data, cpId)
  const hasHighlight = feedbackImpact(data, cpId).length > 0

  return (
    <>
      <HomeHero data={data} partner={partner} />
      <PendingBanner rows={rows} />
      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
        <CurrentlyUsing rows={rows} className="order-1 lg:col-span-2" />
        <PickUp data={data} cpId={cpId} className="order-2" />
        <FeedbackHighlight data={data} cpId={cpId} className="order-3 lg:order-4 lg:self-start" />
        <NetworkUpdates data={data} cpId={cpId} className={cn('order-4 lg:order-3', hasHighlight ? 'lg:col-span-2' : 'lg:col-span-3')} />
        <Picks data={data} cpId={cpId} className="order-5 lg:col-span-3" />
      </div>
    </>
  )
}

/** Updates from the network, filtered by type with pills (multi-select, user decision). */
function NetworkUpdates({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const updates = homeUpdates(data, cpId)
  const [picked, setPicked] = useState<HomeUpdateKind[]>([])
  const counts = Object.fromEntries(HOME_UPDATE_KINDS.map((k) => [k, updates.filter((u) => u.kind === k).length])) as Record<HomeUpdateKind, number>
  const visible = picked.length ? updates.filter((u) => picked.includes(u.kind)) : updates
  const linked = linkedOrganizationIds(data, cpId).size

  return (
    <Card role="region" aria-labelledby="network-updates" className={className}>
      <div className="flex flex-col gap-1 px-(--card-spacing)">
        <TileHeading id="network-updates" title="Updates from your network" to={networkPath('community-partner')} linkLabel="My Links" />
        <p className="text-muted-foreground">
          {plural(updates.length, 'update')} from your {plural(linked, 'linked organization')}
        </p>
      </div>
      <div className="px-(--card-spacing)">
        <UpdateTypeFilter
          picked={picked}
          counts={counts}
          total={updates.length}
          onToggle={(kind) => setPicked((p) => toggle(p, kind))}
          onClear={() => setPicked([])}
        />
      </div>
      <div className="px-(--card-spacing)">
        {/* Keyed by the filter, so "Show more" starts again for each one. */}
        <UpdatesFeed key={picked.join()} data={data} cpId={cpId} updates={visible} filtered={picked.length > 0} />
      </div>
    </Card>
  )
}
`,Li=`import { FolderPlus, MessageSquarePlus, PackageOpen, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink } from '@/components/layout/back-link'
import { ListPanel } from '@/components/my-resources/list-panel'
import { MyReviews } from '@/components/my-resources/my-reviews'
import { MyLists, MyListsPicker, useNewList } from '@/components/my-resources/my-lists'
import { SavedResourcesTable } from '@/components/my-resources/saved-resources-table'
import { StatusOverview } from '@/components/my-resources/status-overview'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { myReviews, savedRows } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { formatDate, plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

function useSaved() {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  return { data, session, rows: savedRows(data, session.communityPartnerId) }
}

/**
 * My Resources: status totals with the latest of
 * each, then My Lists beside the selected list. Also serves "View a list"
 * (\`lists/:listId\`), which is the same page with that list selected.
 */
export function MyResourcesPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  const newList = useNewList()
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />

  const lists = data.lists.filter((l) => l.community_partner_id === session.communityPartnerId)
  const selected = lists.find((l) => l.id === params.listId) ?? lists[0]
  const counts = new Map(lists.map((l) => [l.id, rows.filter((r) => r.list.id === l.id).length]))
  const reviews = myReviews(data, session.communityPartnerId)

  return (
    <>
      <PageHeader title="My Resources" description="Everything on your organization’s lists." />
      {/* Three sections, each with its own heading, divided by a rule and generous space (layout pass). */}
      <div className="flex flex-col gap-10">
        <PageSection id="by-status" title="By status">
          <StatusOverview rows={rows} />
        </PageSection>

        <PageSection id="my-lists" title="My Lists">
          {selected ? (
            <div className="grid items-start gap-6 lg:grid-cols-12">
              <MyLists
                lists={lists}
                counts={counts}
                selectedId={selected.id}
                inSection
                className="hidden lg:col-span-3 lg:flex"
              />
              <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">
                {/* Phones and tablets: the lists as a dropdown, with New list beside it. */}
                <div className="flex gap-2 lg:hidden">
                  <MyListsPicker lists={lists} counts={counts} selectedId={selected.id} className="min-w-0 flex-1" />
                  <Button variant="outline" onClick={newList.open}>
                    <Plus data-icon="inline-start" />
                    New list
                  </Button>
                </div>
                <ListPanel key={selected.id} list={selected} rows={rows.filter((r) => r.list.id === selected.id)} />
              </div>
            </div>
          ) : (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderPlus />
                </EmptyMedia>
                <EmptyTitle>You don’t have any lists yet</EmptyTitle>
                <EmptyDescription>Lists keep your saved resources organized. Create one to start saving.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={newList.open}>Create a list</Button>
              </EmptyContent>
            </Empty>
          )}
          {newList.dialog}
        </PageSection>

        {reviews.length > 0 && (
          <PageSection id="my-reviews" title="My reviews">
            <MyReviews rows={reviews} />
          </PageSection>
        )}
      </div>
    </>
  )
}

/**
 * One of My Resources' sections: a heading a step below the page title, an optional action,
 * then its content. A rule and generous space above set each section apart.
 */
function PageSection({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6 border-t pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={id} className="font-heading text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

/** "My Resources → Resources by status" has no page of its own: the overview is on My Resources. */
export function MyResourcesRedirect() {
  return <Navigate to={myResourcesPaths.home} replace />
}

function Nothing({ text }: { text: string }) {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <PackageOpen />
        </EmptyMedia>
        <EmptyTitle>Nothing here</EmptyTitle>
        <EmptyDescription>{text}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

/** Every saved resource with one status, across all lists. */
export function StatusPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const status = params.status as Status
  const shown = rows.filter((r) => r.item.status === status)
  return (
    <>
      <div className="flex flex-col gap-3">
        {/* "Resources by status" has no page of its own, so go straight back to My Resources. */}
        <BackLink items={[{ label: 'My Resources', to: myResourcesPaths.home }, ...resolved.crumbs.slice(-1)]} />
        <PageHeader title={STATUS_LABELS[status]} description={\`\${plural(shown.length, 'resource')} across all your lists\`} />
      </div>
      {shown.length ? (
        <Card>
          <CardContent>
            <SavedResourcesTable rows={shown} showList />
          </CardContent>
        </Card>
      ) : (
        <Nothing text={\`None of your saved resources are “\${STATUS_LABELS[status]}”.\`} />
      )}
    </>
  )
}

/** Completed resources this organization hasn't given feedback on. Each opens the feedback flow. */
export function PendingFeedbackPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const { data, session, rows } = useSaved()
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const pending = rows
    .filter((r) => r.pendingFeedback)
    .sort((a, b) => b.item.status_changed_on.localeCompare(a.item.status_changed_on))
  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={resolved.crumbs} />
        <PageHeader
          title="Resources pending feedback"
          description="You’ve completed these. Tell other organizations how they went."
        />
      </div>
      {pending.length ? (
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Provider</TableHead>
                  <TableHead className="hidden sm:table-cell">List</TableHead>
                  <TableHead className="hidden md:table-cell">Completed</TableHead>
                  <TableHead className="text-right">
                    <span className="sr-only">Action</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pending.map((r) => (
                  <TableRow key={r.item.id}>
                    <TableCell className="font-medium whitespace-normal">
                      <Link to={explorePaths.resource(r.resource.id)} className="hover:underline">
                        {r.resource.name}
                      </Link>
                    </TableCell>
                    <TableCell className="hidden whitespace-normal text-muted-foreground md:table-cell">{r.providerName}</TableCell>
                    <TableCell className="hidden whitespace-normal sm:table-cell">{r.list.name}</TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">{formatDate(r.item.status_changed_on)}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm">
                        <Link to={myResourcesPaths.pendingReview(r.resource.id)}>
                          <MessageSquarePlus data-icon="inline-start" />
                          Give feedback
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Nothing text="You’ve given feedback on everything you’ve completed." />
      )}
    </>
  )
}
`,Ri=`import { Navigate } from 'react-router'
import { networkPath } from '@/app/paths'
import { PageHeader } from '@/components/layout/page-header'
import { OrganizationsView } from '@/components/network/organizations-view'
import { networkSearch } from '@/domain/network'
import type { ScreenPageProps } from './screen-page'

/**
 * My Network (user decision, December 2026): the organizations you're linked with. Finding more
 * moved to Explore's Organizations tab. The filters live in the URL.
 */
export function NetworkPage({ accountType }: ScreenPageProps) {
  return (
    <>
      <PageHeader title="My Network" description="Keep up with the Providers and Community Partners you’re linked with." />
      <OrganizationsView mode="links" accountType={accountType} />
    </>
  )
}

/** The sitemap's All organizations, My Links and type screens open the matching page and filter. */
export function NetworkRedirect({ accountType, trail }: ScreenPageProps) {
  const path = trail.map((s) => s.path).join('/')
  if (path === 'my-network/links') return <Navigate to={networkPath(accountType)} replace />
  const kinds = path === 'my-network/all/providers' ? ['provider' as const] : path === 'my-network/all/community-partners' ? ['community-partner' as const] : []
  return <Navigate to={\`/\${accountType}/explore\${networkSearch('all', { kinds }, 'organizations')}\`} replace />
}
`,zi=`import { PackageOpen } from 'lucide-react'
import { useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink } from '@/components/layout/back-link'
import { ResourceCard } from '@/components/resource/resource-card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { resourceRating } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/**
 * Another Community Partner's saved resources, filtered by status or by list.
 * Opened from "Organization's resources" on their profile. Read-only.
 * Not in the spec's sitemap; added by user decision.
 */
export function OrgResourcesPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />

  const org = data.communityPartners.find((o) => o.id === params.organizationId)
  const status = params.status as Status | undefined
  const list = params.listId ? data.lists.find((l) => l.id === params.listId) : undefined
  const items = data.listItems.filter(
    (i) => i.community_partner_id === org?.id && (status ? i.status === status : i.list_id === list?.id),
  )
  const resources = items.flatMap((i) => data.resources.filter((r) => r.id === i.resource_id))
  const title = status ? STATUS_LABELS[status] : (list?.name ?? '')

  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={resolved.crumbs} />
        <PageHeader
          title={title}
          description={\`\${org?.name}: \${plural(resources.length, 'resource')}\${status ? ' with this status' : ' on this list'}\`}
        />
      </div>
      {resources.length ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {resources.map((r) => (
            <li key={r.id}>
              <ResourceCard
                resource={r}
                provider={data.providers.find((p) => p.id === r.provider_id)}
                rating={resourceRating(data, r.id)}
                to={resourcePagePath(session, r)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageOpen />
            </EmptyMedia>
            <EmptyTitle>Nothing here</EmptyTitle>
            <EmptyDescription>This organization has no resources {status ? 'with this status' : 'on this list'}.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </>
  )
}
`,Bi=`import { Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS } from '@/app/navigation'
import { myResourcesPaths, organizationPath, resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { ActivityFeed } from '@/components/organization/activity-feed'
import { LinkButton } from '@/components/organization/link-button'
import { LinksCard } from '@/components/organization/links-card'
import { OrgDetailsCard } from '@/components/organization/org-details-card'
import { OrgProfileHeader } from '@/components/organization/org-profile-header'
import { OrgResourcesCard, type ResourceRow } from '@/components/organization/org-resources-card'
import { FeedbackEntry } from '@/components/resource/feedback-entry'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { organizationLinks, partnerActivity } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type CommunityPartnerId } from '@/domain/types'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** "View an organization" for a Community Partner, from either account type. */
export function OrganizationPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  return <CommunityPartnerProfile organizationId={params.organizationId as CommunityPartnerId} crumbs={resolved.crumbs} />
}

/** The signed-in Community Partner's own Profile: the same public page, with Edit details. */
export function OwnProfilePage() {
  const id = useDemoStore((s) => s.session.communityPartnerId)
  return <CommunityPartnerProfile organizationId={id} crumbs={[]} />
}

/**
 * A Community Partner's public profile. Content from the low-fi wireframe; layout is default shadcn.
 * Desktop: details | links and activity | resources. Tablet: two columns. Phone: stacked.
 */
function CommunityPartnerProfile({ organizationId, crumbs }: { organizationId: CommunityPartnerId; crumbs: Crumb[] }) {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const org = data.communityPartners.find((o) => o.id === organizationId)

  const view = useMemo(() => {
    if (!org) return null
    const accountType = session.accountType
    const isOwn = accountType === 'community-partner' && org.id === session.communityPartnerId
    const links = organizationLinks(data, org.id, signedInOrganization(session))

    const items = data.listItems.filter((i) => i.community_partner_id === org.id)
    const base = organizationPath(accountType, org.id)
    const byStatus: ResourceRow[] = STATUSES.map((s) => ({
      label: STATUS_LABELS[s],
      count: items.filter((i) => i.status === s).length,
      to: isOwn ? myResourcesPaths.status(s) : \`\${base}/status/\${s}\`,
    }))
    const lists: ResourceRow[] = data.lists
      .filter((l) => l.community_partner_id === org.id)
      .map((l) => ({
        label: l.name,
        count: items.filter((i) => i.list_id === l.id).length,
        to: isOwn ? myResourcesPaths.list(l.id) : \`\${base}/lists/\${l.id}\`,
      }))

    const resource = (id: string) => data.resources.find((r) => r.id === id)
    const activity = partnerActivity(data, org.id).flatMap((a) => {
      const r = resource(a.resourceId)
      return r ? [{ activity: a, resourceName: r.name, to: resourcePagePath(session, r) }] : []
    })
    const feedback = data.feedback
      .filter((f) => f.community_partner_id === org.id)
      .sort((a, b) => b.submitted_on.localeCompare(a.submitted_on))
      .flatMap((f) => {
        const r = resource(f.resource_id)
        return r ? [{ feedback: f, resourceName: r.name, to: resourcePagePath(session, r) }] : []
      })

    return {
      isOwn,
      allLinks: links.all,
      linkGroups: links.groups,
      byStatus,
      lists,
      activity,
      feedback,
    }
  }, [data, org, session])

  if (!org || !view) return <NotFoundPage back={{ label: 'Home', to: \`/\${session.accountType}/home\` }} />

  const resourcesCard = (className: string) => (
    <OrgResourcesCard byStatus={view.byStatus} lists={view.lists} className={className} />
  )

  return (
    <>
      <BackLink items={crumbs} />
      <OrgProfileHeader
        organization={org}
        typeLabel={ACCOUNT_TYPE_LABELS['community-partner']}
        links={view.allLinks}
        statement={{ label: 'Vision', text: org.vision_statement }}
        action={
          view.isOwn ? (
            <Button asChild variant="outline">
              <Link to="/community-partner/profile/edit">
                <Pencil />
                Edit details
              </Link>
            </Button>
          ) : (
            <LinkButton organizationId={org.id} organizationName={org.name} />
          )
        }
      />

      <div className="grid gap-6 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5 lg:col-span-3">
          <OrgDetailsCard organization={org} />
          {resourcesCard('lg:hidden')}
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-span-7 lg:col-span-6">
          <LinksCard groups={view.linkGroups} />
          <Card>
            <CardContent>
              <Tabs defaultValue="activity" className="gap-6">
                <TabsList variant="line">
                  <TabsTrigger value="activity">Resource use</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback and reviews</TabsTrigger>
                </TabsList>
                <TabsContent value="activity">
                  <h2 className="sr-only">Resource use</h2>
                  <ActivityFeed rows={view.activity} />
                </TabsContent>
                <TabsContent value="feedback" className="flex flex-col gap-6">
                  <h2 className="sr-only">Feedback and reviews</h2>
                  {view.feedback.length ? (
                    view.feedback.map(({ feedback, resourceName, to }, i) => (
                      <div key={feedback.id} className="flex flex-col gap-6">
                        {i > 0 && <Separator />}
                        <FeedbackEntry feedback={feedback} title={resourceName} to={to} />
                      </div>
                    ))
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyTitle>No feedback yet</EmptyTitle>
                        <EmptyDescription>Reviews this organization writes will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:col-span-3 lg:block">{resourcesCard('')}</div>
      </div>
    </>
  )
}
`,Vi=`import { Construction, SearchX } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { ScreenLinks, type ScreenLinkGroup } from '@/components/layout/screen-links'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

interface PlaceholderPageProps {
  title: string
  /** The screen type when the title is a record's name, e.g. "View a list". */
  screenName?: string
  description?: string
  /** The spec has not defined this screen's behavior yet. */
  unspecified?: boolean
  trail?: Crumb[]
  links?: ScreenLinkGroup[]
}

/** Stand-in for a screen that has not been built yet, linked to the screens around it. */
export function PlaceholderPage({
  title,
  screenName,
  description,
  unspecified,
  trail = [],
  links = [],
}: PlaceholderPageProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={trail} />
        {(screenName || unspecified) && (
          <div className="flex flex-wrap items-center gap-2">
            {screenName && <span className="text-sm text-muted-foreground">{screenName}</span>}
            {unspecified && <Badge variant="outline">Not yet specified</Badge>}
          </div>
        )}
        <PageHeader title={title} description={description} />
      </div>
      {links.length > 0 && <ScreenLinks groups={links} />}
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Construction />
          </EmptyMedia>
          <EmptyTitle>Coming soon</EmptyTitle>
          <EmptyDescription>This screen hasn't been built yet.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  )
}

interface NotFoundPageProps {
  /** Where to go instead, usually the parent screen. */
  back: Crumb
}

/** A link to a record that does not exist (for example after Restart demo). */
export function NotFoundPage({ back }: NotFoundPageProps) {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchX />
        </EmptyMedia>
        <EmptyTitle>We couldn't find that</EmptyTitle>
        <EmptyDescription>It may have been removed, or the demo was restarted.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild variant="outline">
          <Link to={back.to}>Go to {back.label}</Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}
`,Hi=`import { History, PackageOpen, Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS } from '@/app/navigation'
import { resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { LinkButton } from '@/components/organization/link-button'
import { LinksCard } from '@/components/organization/links-card'
import { OrgProfileHeader } from '@/components/organization/org-profile-header'
import { ProviderDetailsCard } from '@/components/organization/provider-details-card'
import { ProviderStatsCard } from '@/components/organization/provider-stats-card'
import { ResourceCard } from '@/components/resource/resource-card'
import { UpdateEntry } from '@/components/resource/update-entry'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { organizationLinks, resourceRating } from '@/domain/selectors'
import type { ProviderId } from '@/domain/types'
import { plural } from '@/lib/format'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** "View an organization" for a Provider, from either account type. */
export function ProviderOrganizationPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  return <ProviderProfile organizationId={params.organizationId as ProviderId} crumbs={resolved.crumbs} />
}

/** The signed-in Provider's own Profile: the same public page, with Edit details. */
export function OwnProviderProfilePage() {
  const id = useDemoStore((s) => s.session.providerId)
  return <ProviderProfile organizationId={id} crumbs={[]} />
}

/**
 * A Provider's public profile. Same frame as a Community Partner's profile, but about what they publish and maintain, not what they use.
 * Desktop: details | links, resources and updates | summary. Tablet: two columns. Phone: stacked.
 */
function ProviderProfile({ organizationId, crumbs }: { organizationId: ProviderId; crumbs: Crumb[] }) {
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const org = data.providers.find((o) => o.id === organizationId)

  const view = useMemo(() => {
    if (!org) return null
    const isOwn = session.accountType === 'provider' && org.id === session.providerId
    const resources = data.resources.filter((r) => r.provider_id === org.id)
    const ids = new Set(resources.map((r) => r.id))
    const ratings = data.feedback.filter((f) => ids.has(f.resource_id) && f.experience_rating !== null)
    const partnersAt = (status: string) =>
      new Set(data.listItems.filter((i) => ids.has(i.resource_id) && i.status === status).map((i) => i.community_partner_id)).size
    const resourceById = new Map(resources.map((r) => [r.id, r]))
    return {
      isOwn,
      links: organizationLinks(data, org.id, signedInOrganization(session)),
      resources: resources.map((r) => ({ resource: r, rating: resourceRating(data, r.id), to: resourcePagePath(session, r) })),
      updates: data.resourceUpdates
        .filter((u) => u.provider_id === org.id)
        .sort((a, b) => b.published_on.localeCompare(a.published_on))
        .map((u) => {
          const r = resourceById.get(u.resource_id)
          return { update: u, resource: r && { name: r.name, to: resourcePagePath(session, r) } }
        }),
      stats: {
        published: resources.length,
        rating: {
          average: ratings.length ? ratings.reduce((n, f) => n + (f.experience_rating ?? 0), 0) / ratings.length : null,
          count: ratings.length,
        },
        feedback: data.feedback.filter((f) => ids.has(f.resource_id)).length,
        partnersUsing: partnersAt('currently_using'),
        partnersCompleted: partnersAt('completed_use'),
      },
    }
  }, [data, org, session])

  if (!org || !view) return <NotFoundPage back={{ label: 'Home', to: \`/\${session.accountType}/home\` }} />

  const statsCard = (className: string) => <ProviderStatsCard stats={view.stats} className={className} />

  return (
    <>
      <BackLink items={crumbs} />
      <OrgProfileHeader
        organization={org}
        typeLabel={ACCOUNT_TYPE_LABELS.provider}
        links={view.links.all}
        statement={{ label: 'About', text: org.description }}
        action={
          view.isOwn ? (
            <Button asChild variant="outline">
              <Link to="/provider/profile/edit">
                <Pencil />
                Edit details
              </Link>
            </Button>
          ) : (
            <LinkButton organizationId={org.id} organizationName={org.name} />
          )
        }
      />

      <div className="grid gap-6 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5 lg:col-span-3">
          <ProviderDetailsCard organization={org} />
          {statsCard('lg:hidden')}
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-span-7 lg:col-span-6">
          <LinksCard groups={view.links.groups} />
          <Card>
            <CardContent>
              <Tabs defaultValue="resources" className="gap-6">
                <TabsList variant="line">
                  <TabsTrigger value="resources">Published resources</TabsTrigger>
                  <TabsTrigger value="updates">Updates</TabsTrigger>
                </TabsList>
                <TabsContent value="resources" className="flex flex-col gap-4">
                  <h2 className="sr-only">Published resources</h2>
                  <p className="text-sm text-muted-foreground">{plural(view.resources.length, 'resource')}</p>
                  {view.resources.length ? (
                    <ul className="grid grid-cols-2 gap-4">
                      {view.resources.map(({ resource, rating, to }) => (
                        <li key={resource.id}>
                          <ResourceCard resource={resource} rating={rating} to={to} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <PackageOpen />
                        </EmptyMedia>
                        <EmptyTitle>No resources yet</EmptyTitle>
                        <EmptyDescription>Resources this provider publishes will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
                <TabsContent value="updates" className="flex flex-col gap-4">
                  <h2 className="sr-only">Updates</h2>
                  {view.updates.length ? (
                    view.updates.map(({ update, resource }, i) => (
                      <div key={update.id} className="flex flex-col gap-4">
                        {i > 0 && <Separator />}
                        <UpdateEntry update={update} resource={resource} />
                      </div>
                    ))
                  ) : (
                    <Empty className="border border-dashed">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <History />
                        </EmptyMedia>
                        <EmptyTitle>No updates yet</EmptyTitle>
                        <EmptyDescription>Changes this provider makes to its resources will show here.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="hidden lg:col-span-3 lg:block">{statsCard('')}</div>
      </div>
    </>
  )
}
`,Ui=`import { ArrowUpRight, History, MessageSquare, type LucideIcon } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, organizationPath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { BackLink } from '@/components/layout/back-link'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { AboutProvider } from '@/components/resource/about-provider'
import { CategoryIcon } from '@/components/resource/category-icon'
import { CommunityFeedback } from '@/components/resource/community-feedback'
import { NextStep } from '@/components/resource/next-step'
import { OrgStack } from '@/components/resource/org-stack'
import { ResourceCard } from '@/components/resource/resource-card'
import { ResourceFit } from '@/components/resource/resource-fit'
import { ResourceImage } from '@/components/resource/resource-image'
import { StarRating } from '@/components/resource/star-rating'
import { UpdateEntry } from '@/components/resource/update-entry'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  feedbackSummary,
  partnersWithStatus,
  resourceFeedback,
  resourceRating,
  resourceUpdates,
  savedByCount,
} from '@/domain/selectors'
import type { CommunityPartner, DemoData, Provider, Resource, ResourceUpdate } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/** How many resources each "More by" / "More in" row shows. */
const MORE_COUNT = 4

/**
 * Community Partner: View a resource. What it is, the one next step for this partner (save it, or
 * review it once used), then whether it fits, what others said, what changed and who made it.
 */
export function ResourcePage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resource = data.resources.find((r) => r.id === params.resourceId)
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  const recordView = useDemoStore((s) => s.recordView)
  const resourceId = resource?.id
  // Opening a resource puts it in Pick up where you left off on Home.
  useEffect(() => {
    if (accountType === 'community-partner' && resourceId) recordView(resourceId)
  }, [accountType, resourceId, recordView])

  if ('notFound' in resolved || !resource) {
    return <NotFoundPage back={'notFound' in resolved ? resolved.notFound : { label: 'Explore', to: explorePaths.home }} />
  }

  return <ResourceDetail key={resource.id} resource={resource} data={data} communityPartnerId={session.communityPartnerId} crumbs={resolved.crumbs} url={resolved.url} />
}

interface ResourceDetailProps {
  resource: Resource
  data: DemoData
  communityPartnerId: CommunityPartner['id']
  crumbs: { label: string; to: string }[]
  url: string
}

function ResourceDetail({ resource, data, communityPartnerId, crumbs, url }: ResourceDetailProps) {
  const provider = data.providers.find((p) => p.id === resource.provider_id)
  const providerName = provider?.name ?? 'Unknown provider'

  const view = useMemo(() => {
    const ratingOf = (id: Resource['id']) => resourceRating(data, id)
    const others = data.resources.filter((r) => r.id !== resource.id)
    const moreByProvider = others.filter((r) => r.provider_id === resource.provider_id).slice(0, MORE_COUNT)
    return {
      rating: ratingOf(resource.id),
      feedback: resourceFeedback(data, resource.id),
      updates: resourceUpdates(data, resource.id),
      using: partnersWithStatus(data, resource.id, 'currently_using'),
      completed: partnersWithStatus(data, resource.id, 'completed_use'),
      savedBy: savedByCount(data, resource.id),
      ownFeedback: data.feedback.find(
        (f) => f.resource_id === resource.id && f.community_partner_id === communityPartnerId,
      ),
      moreByProvider,
      // Skip anything already shown in "More by", so a resource never appears twice.
      moreInCategory: others
        .filter((r) => r.category === resource.category && !moreByProvider.includes(r))
        .slice(0, MORE_COUNT),
      ratingOf,
    }
  }, [data, resource, communityPartnerId])

  const partnerById = (id: string) => data.communityPartners.find((o) => o.id === id)
  const providerOf = (r: Resource) => data.providers.find((p) => p.id === r.provider_id)

  const me = partnerById(communityPartnerId)
  const titleEnd = resource.name.split(' ').at(-1)
  const titleStart = resource.name.slice(0, resource.name.length - (titleEnd?.length ?? 0)).trimEnd()
  // In the first card, except on phones: there it follows the next step, which must show without scrolling.
  const stats = (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:gap-6">
      <div className="flex shrink-0 flex-col justify-center gap-1">
        <div className="flex items-center gap-2">
          <StarRating value={view.rating.average} />
          {view.rating.average !== null && <span className="font-semibold">{view.rating.average.toFixed(1)}</span>}
        </div>
        <span className="text-sm text-muted-foreground">
          {view.rating.count ? plural(view.rating.count, 'rating') : 'No ratings yet'}
        </span>
      </div>
      <UsageStat orgs={view.completed} label="completed use" />
      <UsageStat orgs={view.using} label="currently using this" />
    </div>
  )

  return (
    <>
      <BackLink items={crumbs} />

      {/* In order: what it is, what to do next, then the detail. From lg up the next step moves beside both and stays in view. */}
      <div className="grid gap-4 lg:grid-cols-4 lg:gap-6">
        <Card className="lg:col-span-3">
          <CardContent className="grid gap-5 sm:grid-cols-5 sm:gap-6">
            <ResourceImage src={resource.image_url} className="aspect-video rounded-2xl sm:col-span-2 sm:aspect-auto sm:min-h-64" />
            <div className="flex min-w-0 flex-col gap-4 sm:col-span-3 sm:py-2">
              {provider && (
                <Link
                  to={organizationPath('community-partner', provider.id)}
                  className="group flex w-fit items-center gap-3 rounded-md text-sm leading-snug outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-8 shrink-0" />
                  <span>
                    <span className="sr-only">Provider: </span>
                    <span className="font-medium group-hover:underline">{provider.name}</span>
                  </span>
                </Link>
              )}
              <h1 className="font-heading text-2xl leading-tight font-semibold tracking-tight text-balance lg:text-3xl">
                {/* The title opens the resource. The icon shows on hover and focus; the last word keeps it company so it never wraps alone. */}
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group/title rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {titleStart && \`\${titleStart} \`}
                  <span className="whitespace-nowrap">
                    {titleEnd}
                    <ArrowUpRight
                      aria-hidden
                      className="ml-1.5 inline size-6 align-text-bottom opacity-0 transition-opacity duration-150 group-hover/title:opacity-100 group-focus-visible/title:opacity-100"
                    />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-pretty">{resource.description}</p>
              <div className="mt-auto pt-1">
                <div className="flex items-center gap-4">
                  <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <CategoryIcon category={resource.category} size="lg" className="size-12" />
                  </span>
                  <p className="flex flex-col text-sm leading-snug">
                    <span className="font-medium">{resource.subcategory}</span>
                    <span className="text-muted-foreground">{resource.category}</span>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          <CardContent className="max-sm:hidden">
            <div className="border-t pt-5">{stats}</div>
          </CardContent>
        </Card>

        <aside aria-label="Save and review" className="lg:row-span-2">
          <div className="lg:sticky lg:top-20">
            <NextStep
              resource={resource}
              ownFeedback={view.ownFeedback}
              savedBy={view.savedBy}
              giveFeedbackPath={\`\${url}/give-feedback\`}
            />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 lg:col-span-3 lg:gap-6">
          <Card className="sm:hidden">
            <CardContent>{stats}</CardContent>
          </Card>
          <ResourceFit resource={resource} yours={me?.audiences ?? []} />
          <Card>
            <CardContent>
              <Tabs defaultValue={view.feedback.length ? 'feedback' : 'updates'} className="gap-6">
                <TabsList variant="line" className="w-full justify-start gap-4 border-b group-data-horizontal/tabs:h-11 sm:gap-6">
                  <ResourceTab value="feedback" icon={MessageSquare} label="Feedback" count={view.feedback.length} />
                  <ResourceTab value="updates" icon={History} label="Updates" count={view.updates.length} />
                </TabsList>
                <TabsContent value="feedback">
                  <CommunityFeedback
                    feedback={view.feedback}
                    summary={feedbackSummary(view.feedback)}
                    rating={view.rating}
                    partnerById={partnerById}
                  />
                </TabsContent>
                <TabsContent value="updates">
                  <Updates updates={view.updates} providerName={providerName} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          {provider && (
            <Card>
              <CardContent>
                <AboutProvider provider={provider} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* The provider is in the heading, so its cards don't repeat it. */}
      <MoreResources title={\`More by \${providerName}\`} resources={view.moreByProvider} ratingOf={view.ratingOf} />
      <MoreResources
        title={\`More in \${resource.category}\`}
        resources={view.moreInCategory}
        providerOf={providerOf}
        ratingOf={view.ratingOf}
      />
    </>
  )
}

interface ResourceTabProps {
  value: string
  icon: LucideIcon
  label: string
  count?: number
}

function ResourceTab({ value, icon: Icon, label, count }: ResourceTabProps) {
  return (
    <TabsTrigger value={value} className="flex-none px-0.5">
      <Icon aria-hidden className="max-sm:hidden" />
      {label}
      {count !== undefined && <Badge variant="secondary">{count}</Badge>}
    </TabsTrigger>
  )
}

/** The resource's changelog, newest first, as a line with a dot per update. */
function Updates({ updates, providerName }: { updates: ResourceUpdate[]; providerName: string }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="font-heading text-lg font-semibold">Updates from {providerName}</h2>
      {updates.length ? (
        <ol className="flex flex-col">
          {updates.map((u) => (
            <li key={u.id} className="group relative pb-6 pl-8 last:pb-0">
              <span aria-hidden className="absolute top-3 bottom-0 left-1.5 w-px bg-border group-last:hidden" />
              <span
                aria-hidden
                className="absolute top-1 left-0 size-3 rounded-full border-2 border-foreground bg-card group-first:bg-foreground"
              />
              <UpdateEntry update={u} />
            </li>
          ))}
        </ol>
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <History />
            </EmptyMedia>
            <EmptyTitle>No updates yet</EmptyTitle>
            <EmptyDescription>Changes the provider makes to this resource will appear here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </section>
  )
}

/** Which organizations are at a stage of use: their logos, then the count. */
function UsageStat({ orgs, label }: { orgs: CommunityPartner[]; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <OrgStack orgs={orgs} />
      <p className={cn('text-sm', !orgs.length && 'text-muted-foreground')}>
        <span className={cn('whitespace-nowrap', orgs.length > 0 && 'font-semibold')}>{plural(orgs.length, 'organization')}</span> {label}
      </p>
    </div>
  )
}

interface MoreResourcesProps {
  title: string
  resources: Resource[]
  /** Leave out when every resource is from the provider in the title. */
  providerOf?: (r: Resource) => Provider | undefined
  ratingOf: (id: Resource['id']) => { average: number | null; count: number }
}

/** A row of related resources: swiped sideways on phones and tablets, four across from lg up. */
function MoreResources({ title, resources, providerOf, ratingOf }: MoreResourcesProps) {
  if (!resources.length) return null
  return (
    <section className="mt-4 flex min-w-0 flex-col gap-4">
      <h2 className="font-heading text-lg font-semibold">{title}</h2>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 md:-mx-6 md:scroll-px-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {resources.map((r) => (
          <li key={r.id} className="w-72 shrink-0 snap-start lg:w-auto">
            <ResourceCard resource={r} provider={providerOf?.(r)} rating={ratingOf(r.id)} to={explorePaths.resource(r.id)} />
          </li>
        ))}
      </ul>
    </section>
  )
}
`,Wi=`import { ArrowLeft, Bookmark, ChevronDown, Compass, RotateCcw, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths, myResourcesPaths } from '@/app/paths'
import { ExploreSidebar } from '@/components/explore/explore-sidebar'
import { FilterChips } from '@/components/filters/filter-chips'
import { FiltersLayout } from '@/components/filters/filters-layout'
import { PageHeader } from '@/components/layout/page-header'
import { ResourceCard } from '@/components/resource/resource-card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  exploreSearch,
  filterResources,
  filterTags,
  hasFilters,
  readFilters,
  sameFilters,
  sortResources,
  type ExploreFilters,
  type ExploreNavState,
} from '@/domain/explore'
import { guidedSearchFilters } from '@/domain/guided-search'
import { resourceRating, savedByCount } from '@/domain/selectors'
import { EXPLORE_SORTS, type DemoData, type ExploreSort, type GuidedSearch, type Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * Resources for Community Partners: every resource with the full filters (type, community goal,
 * audience, what it helps with, saved searches), sort and saved searches. Split from Explore
 * (user decision, December 2026): Explore is for quick discovery, this is for people who know
 * what to filter for. Filters live in the URL.
 */
export function ResourcesPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const data = useDemoStore((s) => s.data)
  const guidedSearches = useDemoStore(
    useShallow((s) => s.data.guidedSearches.filter((x) => x.community_partner_id === s.session.communityPartnerId)),
  )
  const recordSearch = useDemoStore((s) => s.recordSearch)

  const filters = readFilters(params)
  const go = (next: Partial<ExploreFilters> = {}, state?: ExploreNavState) =>
    navigate({ search: exploreSearch('browse', { ...filters, ...next }) }, { state })

  const sidebar = (bare: boolean, onNavigate?: () => void) => (
    <ExploreSidebar data={data} filters={filters} guidedSearches={guidedSearches} bare={bare} onNavigate={onNavigate} />
  )
  // Remember the last filtered search, for "Continue your last search" on Home.
  const search = hasFilters(filters) ? exploreSearch('browse', filters).slice(1) : null
  useEffect(() => {
    if (search) recordSearch(search)
  }, [search, recordSearch])

  const activeCount =
    (filters.query ? 1 : 0) + filters.categories.length + filters.goals.length + filters.audiences.length + filters.barriers.length

  return (
    <>
      <PageHeader title="Resources" description="Every resource on The Link. Filter, sort or open a saved search." />
      <FiltersLayout
        header={(filtersButton) => (
          <ResultsHeader data={data} filters={filters} guidedSearches={guidedSearches} go={go} filtersButton={filtersButton} />
        )}
        sidebar={sidebar}
        description="Filter by type, community goal, audience or a saved search."
        activeCount={activeCount}
      >
        {() => <Browse data={data} filters={filters} guidedSearches={guidedSearches} go={go} />}
      </FiltersLayout>
    </>
  )
}

interface BrowseProps {
  data: DemoData
  filters: ExploreFilters
  guidedSearches: GuidedSearch[]
  go: (next?: Partial<ExploreFilters>, state?: ExploreNavState) => void
  filtersButton: ReactNode
}

/** The results heading (the count), top left, with sort and saved searches. */
function ResultsHeader({ data, filters, guidedSearches, go, filtersButton }: BrowseProps) {
  const location = useLocation()
  const findMoved = Boolean((location.state as ExploreNavState | null)?.findMoved)
  const count = filterResources(data, filters).length
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <h2 className="font-heading text-xl font-semibold tracking-tight" aria-live="polite">
        {plural(count, 'resource')}
      </h2>
      <div className="flex flex-wrap items-center gap-2">
        {filtersButton}
        <Select value={filters.sort} onValueChange={(v) => go({ sort: v as ExploreSort })}>
          <SelectTrigger className="w-48" aria-label="Sort by">
            <span className="text-muted-foreground">Sort:</span>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(EXPLORE_SORTS) as ExploreSort[]).map((s) => (
              <SelectItem key={s} value={s}>
                {EXPLORE_SORTS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {/* The key replays the nudge each time a search moves here. */}
            <Button key={findMoved ? location.key : 'still'} variant="outline" className={cn(findMoved && 'find-nudge')}>
              <Bookmark data-icon="inline-start" />
              Saved searches
              <ChevronDown data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {/* Searches are saved only from Help me find a resource (user decision). */}
            {guidedSearches.length === 0 ? (
              <p className="px-2 py-1.5 text-sm text-muted-foreground">No saved searches yet. Help me find a resource saves them.</p>
            ) : (
              guidedSearches.map((g) => (
                <DropdownMenuItem key={g.id} onSelect={() => go(guidedSearchFilters(g))}>
                  <Compass />
                  {g.name}
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function Browse({ data, filters, guidedSearches, go }: Omit<BrowseProps, 'filtersButton'>) {
  const location = useLocation()
  // Results from Help me find a resource just ended: point to Saved searches (user decision).
  const findMoved = Boolean((location.state as ExploreNavState | null)?.findMoved)
  const fromFind = guidedSearches.find((g) => g.id === filters.fromFind)
  const results = sortResources(data, filterResources(data, filters), filters.sort)
  const chips = filterTags(filters)
  const clearAll = { query: '', categories: [], subcategories: [], goals: [], audiences: [], barriers: [] }
  /** The removable filter chips: on the page, or inside the Help me find a resource banner. */
  const chipList = (inBanner: boolean) => (
    <FilterChips
      chips={chips.map((c) => ({ id: c.label, label: c.label, onRemove: () => go(c.clear) }))}
      onClearAll={() => go(clearAll)}
      onMuted={inBanner}
    />
  )

  return (
    <>
      {findMoved && (
        <p role="status" className="sr-only">
          Your search from Help me find a resource is under Saved searches.
        </p>
      )}

      {fromFind ? (
        <FromFindBanner
          search={fromFind}
          filters={filters}
          chips={chips.length > 0 && chipList(true)}
          onReset={() => go({ ...guidedSearchFilters(fromFind), sort: filters.sort })}
          onDismiss={() => go({ fromFind: '' }, { findMoved: true })}
        />
      ) : (
        chipList(false)
      )}

      {results.length === 0 ? (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SlidersHorizontal />
            </EmptyMedia>
            <EmptyTitle>No resources match</EmptyTitle>
            <EmptyDescription>Try removing a filter or searching for something broader.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => go(clearAll)}>
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <ResultList data={data} resources={results} />
      )}
    </>
  )
}

interface FromFindBannerProps {
  search: GuidedSearch
  filters: ExploreFilters
  chips: ReactNode
  onReset: () => void
  onDismiss: () => void
}

/**
 * Results opened from Help me find a resource (user decision): Refine search (back to that search), the
 * filters it set (folded away to start), Reset once they've changed, and Dismiss. It stays
 * while the partner edits those filters; picking one from the sidebar ends it.
 */
function FromFindBanner({ search, filters, chips, onReset, onDismiss }: FromFindBannerProps) {
  const original = guidedSearchFilters(search)
  const changed = !sameFilters(filters, { ...original, sort: filters.sort })
  const [open, setOpen] = useState('')
  return (
    <section aria-label="Your search" className="flex flex-col rounded-lg bg-muted">
      <div className="flex items-start gap-2 p-3 sm:pl-4">
        <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-sm">
            <Compass aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>
              Results from your search <span className="font-medium">{search.name}</span>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline" size="sm" className="bg-background">
              <Link to={\`\${explorePaths.find}?\${search.search}&saved=\${search.id}\`}>
                <ArrowLeft data-icon="inline-start" />
                Refine search
              </Link>
            </Button>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={onDismiss} aria-label="Dismiss, your search stays under Saved searches">
          <X />
        </Button>
      </div>
      {chips && (
        <Accordion type="single" collapsible value={open} onValueChange={setOpen} className="border-t border-background px-3 sm:px-4">
          <AccordionItem value="filters">
            <div className="flex items-center gap-2">
              <AccordionTrigger className="flex-none">
                {open ? 'Hide filters' : 'Show filters'}
                {changed && <span className="font-normal text-muted-foreground">(changed)</span>}
              </AccordionTrigger>
              {changed && (
                <Button variant="ghost" size="sm" className="motion-safe:animate-in motion-safe:fade-in" onClick={onReset}>
                  <RotateCcw data-icon="inline-start" />
                  Reset search
                </Button>
              )}
            </div>
            <AccordionContent className="pb-3">{chips}</AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </section>
  )
}

function ResultList({ data, resources }: { data: DemoData; resources: Resource[] }) {
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  return (
    <ul className="flex flex-col gap-4">
      {resources.map((r) => (
        <li key={r.id}>
          <ResourceCard
            size="lg"
            resource={r}
            provider={data.providers.find((p) => p.id === r.provider_id)}
            rating={resourceRating(data, r.id)}
            to={explorePaths.resource(r.id)}
            savedBy={savedByCount(data, r.id)}
            ownRating={data.feedback.find((f) => f.resource_id === r.id && f.community_partner_id === cpId)?.experience_rating ?? null}
            save="full"
            reviewPath={myResourcesPaths.review(r.id)}
          />
        </li>
      ))}
    </ul>
  )
}
`,Gi=`import { useParams } from 'react-router'
import { screenCrumbs } from '@/app/screen-crumbs'
import { paramSamples } from '@/app/screen-params'
import type { Screen } from '@/app/sitemap'
import type { ScreenLinkGroup } from '@/components/layout/screen-links'
import type { AccountType } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage, PlaceholderPage } from './placeholder-page'

export interface ScreenPageProps {
  accountType: AccountType
  /** The sitemap path to this screen: its section first, the screen itself last. */
  trail: Screen[]
}

/** Renders any sitemap screen as a placeholder, with real names from the seed data. */
export function ScreenPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore((s) => s.session)

  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const { crumbs, url } = resolved

  const screen = trail[trail.length - 1]
  const children = screen.children ?? []
  const staticChildren = children.filter((c) => !c.param)
  const links: ScreenLinkGroup[] = []
  if (staticChildren.length) {
    links.push({
      heading: 'Go to',
      links: staticChildren.map((c) => ({ to: \`\${url}/\${c.path}\`, title: c.title, description: c.description })),
    })
  }
  for (const child of children.filter((c) => c.param)) {
    links.push({
      heading: \`\${child.title} (examples from the demo data)\`,
      links: paramSamples(child.param!, data, session, params).map((o) => ({
        to: \`\${url}/\${encodeURIComponent(o.value)}\`,
        title: o.label,
      })),
      emptyText: 'There are no examples of this in the demo data.',
    })
  }

  return (
    <PlaceholderPage
      title={crumbs[crumbs.length - 1].label}
      screenName={screen.param ? screen.title : undefined}
      description={screen.description}
      unspecified={screen.unspecified}
      trail={crumbs}
      links={links}
    />
  )
}
`,Ki=`import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createSeed } from '@/data/seed'
import type {
  AccountType,
  CommunityPartnerId,
  DemoData,
  ListItem,
  ProviderId,
  OrganizationId,
  ResourceId,
  NotInterestedReason,
  Status,
} from '@/domain/types'
import * as workflow from '@/domain/workflow'

/**
 * Bump whenever the shape of DemoData or the seed data changes (including CSV edits).
 * Saved data with any other version is discarded and the seed is loaded.
 */
export const SCHEMA_VERSION = 16
export const STORAGE_KEY = 'htlink-demo'

export interface Session {
  accountType: AccountType
  communityPartnerId: CommunityPartnerId
  providerId: ProviderId
}

interface PersistedState {
  session: Session
  data: DemoData
}

interface DemoState extends PersistedState {
  switchAccount: (accountType: AccountType) => void
  restartDemo: () => void
  // Community Partner actions. Each one runs a function from src/domain/workflow.ts.
  saveToList: (resourceId: ResourceId, listId: string) => void
  /** Creates a list and saves the resource to it. Returns the new list's id. */
  saveToNewList: (resourceId: ResourceId, listName: string) => string
  setStatus: (resourceId: ResourceId, status: Status) => void
  removeFromList: (resourceId: ResourceId) => void
  /** Puts a resource back as it was before a save; deletes \`createdListId\`, a list made for that save. */
  undoSave: (resourceId: ResourceId, previous: ListItem | undefined, createdListId?: string) => void
  /** Creates an empty list. Returns its id. */
  createList: (name: string) => string
  renameList: (listId: string, name: string) => void
  deleteList: (listId: string) => void
  markNotInterested: (resourceId: ResourceId, reason: NotInterestedReason) => void
  /** Remembers the last Explore search (its URL query). */
  recordSearch: (search: string) => void
  /** Remembers that the partner opened a resource (Pick up where you left off). */
  recordView: (resourceId: ResourceId) => void
  /** Saves (or, with an id, updates) a Help me find a resource search. Returns its id. */
  saveGuidedSearch: (search: { id?: string; name: string; search: string }) => string
  /** Saves (or replaces) the partner's feedback on a resource. */
  saveFeedback: (resourceId: ResourceId, fields: Parameters<typeof workflow.saveFeedback>[3]) => void
  /** Without a resource, shows all of this partner's hidden recommendations again. */
  clearNotInterested: (resourceId?: ResourceId) => void
  // Either account type: link the signed-in organization with another, or unlink.
  linkWith: (organizationId: OrganizationId) => void
  unlinkFrom: (organizationId: OrganizationId) => void
}

/** The organization the demo is signed in as, for the current account type. */
export function signedInOrganization(session: Session): OrganizationId {
  return session.accountType === 'community-partner' ? session.communityPartnerId : session.providerId
}

function initialState(): PersistedState {
  const data = createSeed()
  return {
    session: {
      accountType: 'community-partner',
      communityPartnerId: data.communityPartners[0].id,
      providerId: data.providers[0].id,
    },
    data,
  }
}

/** Shallow structural check: if saved data looks wrong, fall back to the seed. */
function isValid(state: unknown): state is PersistedState {
  if (!state || typeof state !== 'object') return false
  const { session, data } = state as Partial<PersistedState>
  if (!session || !data) return false
  const keys: (keyof DemoData)[] = [
    'providers',
    'communityPartners',
    'resources',
    'feedback',
    'lists',
    'listItems',
    'usageEvents',
    'resourceUpdates',
    'links',
    'guidedSearches',
    'recentSearches',
    'recentViews',
    'notInterested',
  ]
  if (!keys.every((k) => Array.isArray(data[k]))) return false
  return (
    data.communityPartners.some((o) => o.id === session.communityPartnerId) &&
    data.providers.some((o) => o.id === session.providerId)
  )
}

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...initialState(),
      switchAccount: (accountType) =>
        set((s) => ({ session: { ...s.session, accountType } })),
      restartDemo: () => set(initialState()),
      saveToList: (resourceId, listId) =>
        set((s) => ({ data: workflow.saveToList(s.data, s.session.communityPartnerId, resourceId, listId) })),
      saveToNewList: (resourceId, listName) => {
        const { data, session } = get()
        const created = workflow.createList(data, session.communityPartnerId, listName)
        set({ data: workflow.saveToList(created.data, session.communityPartnerId, resourceId, created.list.id) })
        return created.list.id
      },
      setStatus: (resourceId, status) =>
        set((s) => ({ data: workflow.setStatus(s.data, s.session.communityPartnerId, resourceId, status) })),
      removeFromList: (resourceId) =>
        set((s) => ({ data: workflow.removeFromList(s.data, s.session.communityPartnerId, resourceId) })),
      undoSave: (resourceId, previous, createdListId) =>
        set((s) => ({ data: workflow.undoSave(s.data, s.session.communityPartnerId, resourceId, previous, createdListId) })),
      createList: (name) => {
        const { data, session } = get()
        const created = workflow.createList(data, session.communityPartnerId, name)
        set({ data: created.data })
        return created.list.id
      },
      renameList: (listId, name) =>
        set((s) => ({ data: workflow.renameList(s.data, s.session.communityPartnerId, listId, name) })),
      deleteList: (listId) =>
        set((s) => ({ data: workflow.deleteList(s.data, s.session.communityPartnerId, listId) })),
      recordSearch: (search) =>
        set((s) => {
          const data = workflow.recordSearch(s.data, s.session.communityPartnerId, search)
          return data === s.data ? s : { data }
        }),
      recordView: (resourceId) =>
        set((s) => {
          const data = workflow.recordView(s.data, s.session.communityPartnerId, resourceId)
          return data === s.data ? s : { data }
        }),
      saveGuidedSearch: (search) => {
        const { data, session } = get()
        const saved = workflow.saveGuidedSearch(data, session.communityPartnerId, search)
        set({ data: saved.data })
        return saved.id
      },
      saveFeedback: (resourceId, fields) =>
        set((s) => ({ data: workflow.saveFeedback(s.data, s.session.communityPartnerId, resourceId, fields) })),
      markNotInterested: (resourceId, reason) =>
        set((s) => ({ data: workflow.markNotInterested(s.data, s.session.communityPartnerId, resourceId, reason) })),
      clearNotInterested: (resourceId) =>
        set((s) => ({ data: workflow.clearNotInterested(s.data, s.session.communityPartnerId, resourceId) })),
      linkWith: (organizationId) =>
        set((s) => ({ data: workflow.link(s.data, signedInOrganization(s.session), organizationId) })),
      unlinkFrom: (organizationId) =>
        set((s) => ({ data: workflow.unlink(s.data, signedInOrganization(s.session), organizationId) })),
    }),
    {
      name: STORAGE_KEY,
      version: SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ session, data }) => ({ session, data }),
      // Older (or newer) saved versions are never migrated: reset to the seed.
      migrate: () => initialState(),
      merge: (persisted, current) =>
        isValid(persisted) ? { ...current, ...persisted } : { ...current, ...initialState() },
    },
  ),
)
`,qi=`// Turns any CSS colour the browser understands into sRGB, so the guide can show
// hex values and WCAG contrast ratios for the live stylesheet.

export type Rgba = [number, number, number, number]

let context: CanvasRenderingContext2D | null = null

function canvas(): CanvasRenderingContext2D {
  if (!context) {
    const el = document.createElement('canvas')
    el.width = el.height = 1
    context = el.getContext('2d', { willReadFrequently: true })!
  }
  return context
}

/** The computed colour of a CSS custom property, e.g. \`primary\`, as the browser resolves it. */
export function resolveToken(name: string, scope: Element = document.body): string {
  const probe = document.createElement('span')
  probe.style.color = \`var(--\${name})\`
  scope.appendChild(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return value
}

/** sRGB channels 0–255 and alpha 0–1. Out-of-gamut colours are clipped, as on screen. */
export function toRgba(color: string): Rgba {
  const ctx = canvas()
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  return [r, g, b, a / 255]
}

export function toHex([r, g, b, a]: Rgba): string {
  const hex = [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
  return \`#\${hex}\${a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : ''}\`.toUpperCase()
}

/** A translucent colour as it appears over an opaque one. */
function over([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1]
}

function luminance([r, g, b]: Rgba): number {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** WCAG 2 contrast ratio of a foreground colour on a background colour (1 to 21). */
export function contrastRatio(foreground: Rgba, background: Rgba): number {
  const fg = luminance(over(foreground, background))
  const bg = luminance(background)
  return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05)
}
`,Ji=`import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { contrastRatio, resolveToken, toHex, toRgba } from './color'
import { Code, Section, useMeasured } from './parts'
import { colorTokens, hasDarkTheme, stylesheetPath, utilityUsage } from './source'

const names = colorTokens.map((t) => t.name)
const has = (name: string) => names.includes(name)

/** The text colour that goes with a background token: \`card\` → \`card-foreground\`, \`background\` → \`foreground\`. */
const partnerOf = (n: string) => (n === 'background' ? 'foreground' : \`\${n}-foreground\`)

/** Base tokens with their text partner, grouped in stylesheet order. */
const families = names
  .filter((n) => !n.endsWith('foreground'))
  .map((n) => ({ base: n, foreground: has(partnerOf(n)) ? partnerOf(n) : undefined }))

const GROUPS: { title: string; description: string; match: (name: string) => boolean }[] = [
  { title: 'Surfaces', description: 'Page, card and popover backgrounds, each with its text colour.', match: (n) => ['background', 'card', 'popover'].includes(n) },
  { title: 'Actions and emphasis', description: 'Buttons, badges, selected and muted areas.', match: (n) => ['primary', 'secondary', 'muted', 'accent', 'destructive'].includes(n) },
  { title: 'Lines and focus', description: 'Borders, input outlines and the focus ring.', match: (n) => ['border', 'input', 'ring'].includes(n) },
  { title: 'Charts', description: 'Defined by the theme. No charts in the prototype yet.', match: (n) => n.startsWith('chart-') },
]
const grouped = GROUPS.map((g) => ({ ...g, families: families.filter((f) => g.match(f.base)) }))
const ungrouped = families.filter((f) => !GROUPS.some((g) => g.match(f.base)))
if (ungrouped.length) grouped.push({ title: 'Other', description: 'Tokens not yet placed in a group.', match: () => false, families: ungrouped })

type Kind = 'text' | 'large text' | 'non-text'

/** Text/background pairings the app uses, plus every token with a \`-foreground\` partner. */
interface Pair {
  fg: string
  bg: string
  kind: Kind
  note: string
}

const PAIRINGS: Pair[] = (
  [
  ...families.filter((f) => f.foreground).map((f) => ({ fg: f.foreground!, bg: f.base, kind: 'text' as Kind, note: \`Text on \${f.base}\` })),
  { fg: 'muted-foreground', bg: 'background', kind: 'text', note: 'Secondary text on the page' },
  { fg: 'muted-foreground', bg: 'card', kind: 'text', note: 'Secondary text in cards' },
  { fg: 'foreground', bg: 'muted', kind: 'text', note: 'Text in muted panels' },
  { fg: 'destructive', bg: 'background', kind: 'text', note: 'Error messages' },
  { fg: 'primary', bg: 'background', kind: 'text', note: 'Links' },
  { fg: 'ring', bg: 'background', kind: 'non-text', note: 'Focus ring (needs 3:1)' },
  { fg: 'input', bg: 'background', kind: 'non-text', note: 'Input outline (needs 3:1 to identify a field)' },
    { fg: 'border', bg: 'background', kind: 'non-text', note: 'Decorative dividers (no minimum)' },
  ] satisfies Pair[]
).filter((p) => has(p.fg) && has(p.bg))

const usage = utilityUsage(/\\b(?:bg|text|border|ring|fill|stroke|outline|decoration|from|to|via)-([a-z]+(?:-[a-z0-9]+)*)(?:\\/\\d+)?\\b/g)
const uses = (token: string) => usage.get(token) ?? 0

function grade(ratio: number, kind: Kind): { label: string; pass: boolean } {
  if (kind === 'non-text') return ratio >= 3 ? { label: '3:1 pass', pass: true } : { label: 'Under 3:1', pass: false }
  if (ratio >= 7) return { label: 'AAA', pass: true }
  if (ratio >= 4.5) return { label: 'AA', pass: true }
  if (ratio >= 3) return { label: 'AA large only', pass: false }
  return { label: 'Fail', pass: false }
}

function useResolved() {
  return useMeasured(() => Object.fromEntries(names.map((n) => [n, toRgba(resolveToken(n))])))
}

export function ColourTab() {
  const rgba = useResolved()
  return (
    <div className="flex flex-col gap-12">
      <p className="max-w-3xl text-sm text-muted-foreground">
        Every colour token in <Code>{stylesheetPath}</Code>, read from the stylesheet the prototype loads. Values and contrast ratios are
        measured live in the browser, so a change to the theme shows here straight away. The theme has no separate primitive palette yet: each
        token holds its own value.
        {hasDarkTheme && ' The stylesheet also defines dark values; the prototype doesn’t use dark mode, so they aren’t shown.'}
      </p>

      {grouped
        .filter((g) => g.families.length)
        .map((g) => (
          <Section key={g.title} title={g.title} description={g.description}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {g.families.map((f) => (
                <TokenCard key={f.base} base={f.base} foreground={f.foreground} rgba={rgba} />
              ))}
            </div>
          </Section>
        ))}

      <Section
        title="Contrast"
        description="WCAG 2 contrast for each text and background pairing, measured from the live tokens. Body text needs 4.5:1 (AA); large text (18px, or 14px bold) and non-text parts like focus rings need 3:1."
      >
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Sample</th>
                <th className="px-3 py-2 font-medium">Foreground</th>
                <th className="px-3 py-2 font-medium">Background</th>
                <th className="px-3 py-2 font-medium">Used for</th>
                <th className="px-3 py-2 font-medium">Ratio</th>
                <th className="px-3 py-2 font-medium">Result</th>
              </tr>
            </thead>
            <tbody>
              {PAIRINGS.map((p) => {
                const ratio = rgba ? contrastRatio(rgba[p.fg], rgba[p.bg]) : undefined
                const result = ratio === undefined ? undefined : grade(ratio, p.kind)
                return (
                  <tr key={\`\${p.fg}/\${p.bg}\`} className="border-t">
                    <td className="px-3 py-2">
                      <Pairing fg={p.fg} bg={p.bg} kind={p.kind} />
                    </td>
                    <td className="px-3 py-2">
                      <Code>{p.fg}</Code>
                    </td>
                    <td className="px-3 py-2">
                      <Code>{p.bg}</Code>
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{p.note}</td>
                    <td className="px-3 py-2 font-medium tabular-nums">{ratio?.toFixed(2)}:1</td>
                    <td className="px-3 py-2">
                      {result && (
                        <Badge variant={result.pass ? 'secondary' : 'destructive'} className="whitespace-nowrap">
                          {result.label}
                        </Badge>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  )
}

const swatchStyle = (token: string) => ({ background: \`var(--\${token})\` })
const textStyle = (token: string) => ({ color: \`var(--\${token})\` })

function Pairing({ fg, bg, kind }: { fg: string; bg: string; kind: Kind }) {
  return (
    <div className="flex h-10 w-24 items-center justify-center rounded-md ring-1 ring-foreground/10" style={swatchStyle(bg)}>
      {kind === 'non-text' ? (
        <span className="h-5 w-14 rounded-sm border-2 border-current" style={textStyle(fg)} />
      ) : (
        <span className="text-base font-medium" style={textStyle(fg)}>
          Aa text
        </span>
      )}
    </div>
  )
}

function TokenCard({ base, foreground, rgba }: { base: string; foreground?: string; rgba?: Record<string, ReturnType<typeof toRgba>> }) {
  const tokens = foreground ? [base, foreground] : [base]
  const ratio = rgba && foreground ? contrastRatio(rgba[foreground], rgba[base]) : undefined
  return (
    <Card className="gap-0 py-0">
      <div className="flex h-24 items-end justify-between border-b p-3" style={swatchStyle(base)}>
        {foreground && (
          <span className="text-sm font-medium" style={textStyle(foreground)}>
            Aa {ratio !== undefined && \`\${ratio.toFixed(1)}:1\`}
          </span>
        )}
      </div>
      <CardContent className="flex flex-col gap-3 py-3">
        {tokens.map((t) => {
          const raw = colorTokens.find((c) => c.name === t)!.value
          return (
            <div key={t} className="flex items-start gap-2">
              <span className="mt-0.5 size-4 shrink-0 rounded-sm ring-1 ring-foreground/10" style={swatchStyle(t)} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium">--{t}</span>
                <span className="font-mono text-xs text-muted-foreground">{rgba ? toHex(rgba[t]) : '…'}</span>
                <span className="font-mono text-xs break-all text-muted-foreground">{raw}</span>
                <span className="text-xs text-muted-foreground">
                  Classes: <Code>bg-{t}</Code> <Code>text-{t}</Code> · used {uses(t)}×
                </span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
`,Yi=`// One entry per shadcn component the prototype uses. Variant and size names are
// read from each component's source file, so a new variant shows up here by itself.
import type { ComponentProps, ReactNode } from 'react'
import { Bookmark, ChevronRight, Inbox, MoreHorizontal, Plus, Trash2, Search } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { Label } from '@/components/ui/label'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Cell, StateGrid, SubHeading, VariantTable } from './parts'
import { STATUS_LABELS } from '@/domain/types'
import { uiSource, variantKeys } from './source'

export interface ComponentEntry {
  id: string
  name: string
  /** File name in src/components/ui. */
  file: string
  usage: string
  Demo: () => ReactNode
  /** Rendered already open, in its own frame, for overlays like dialogs and menus. */
  Open?: () => ReactNode
  openHeight?: number
}

/** The values of a \`size?: "a" | "b"\` prop in a component's source. */
function unionProp(file: string, prop: string): string[] {
  const m = new RegExp(\`\${prop}\\\\?:\\\\s*([^\\\\n]+)\`).exec(uiSource(file))
  return m ? [...m[1].matchAll(/"([\\w-]+)"/g)].map((x) => x[1]) : []
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <SubHeading>{title}</SubHeading>
      {/* A light border so it's clear where the components start and end. */}
      <div className="min-w-0 rounded-xl border p-4">{children}</div>
    </div>
  )
}

const noop = () => {}
const preventDefault = (e: { preventDefault: () => void }) => e.preventDefault()

/* Button ------------------------------------------------------------------ */

type ButtonVariant = ComponentProps<typeof Button>['variant']
type ButtonSize = ComponentProps<typeof Button>['size']
const BUTTON_VARIANTS = variantKeys(uiSource('button'), 'variant')
const BUTTON_SIZES = variantKeys(uiSource('button'), 'size')

function ButtonDemo() {
  return (
    <>
      <Block title="Variants × sizes">
        <VariantTable
          rows={BUTTON_VARIANTS}
          columns={BUTTON_SIZES}
          render={(variant, size) => (
            <Button variant={variant as ButtonVariant} size={size as ButtonSize} aria-label={size.startsWith('icon') ? 'Add' : undefined}>
              {size.startsWith('icon') ? <Plus /> : 'Button'}
            </Button>
          )}
        />
      </Block>
      <Block title="With an icon">
        <div className="flex flex-wrap gap-3">
          {BUTTON_VARIANTS.map((v) => (
            <Button key={v} variant={v as ButtonVariant}>
              <Bookmark data-icon="inline-start" /> Save to list
            </Button>
          ))}
        </div>
      </Block>
      <Block title="States">
        <StateGrid
          rows={BUTTON_VARIANTS}
          states={['live', 'default', 'hover', 'focus', 'pressed', 'disabled']}
          render={(variant, { disabled }) => (
            <Button variant={variant as ButtonVariant} disabled={disabled}>
              Button
            </Button>
          )}
        />
      </Block>
    </>
  )
}

/* Badge ------------------------------------------------------------------- */

type BadgeVariant = ComponentProps<typeof Badge>['variant']
const BADGE_VARIANTS = variantKeys(uiSource('badge'), 'variant')

function BadgeDemo() {
  return (
    <>
      <Block title="Variants">
        <VariantTable rows={['badge']} columns={BADGE_VARIANTS} render={(_, v) => <Badge variant={v as BadgeVariant}>Housing</Badge>} />
      </Block>
      <Block title="States (only when the badge is a link)">
        <StateGrid
          rows={BADGE_VARIANTS}
          states={['live', 'default', 'hover', 'focus']}
          render={(v) => (
            <Badge asChild variant={v as BadgeVariant}>
              <a href="#badge" onClick={preventDefault}>
                Housing
              </a>
            </Badge>
          )}
        />
      </Block>
    </>
  )
}

/* Avatar ------------------------------------------------------------------ */

const AVATAR_SIZES = unionProp('avatar', 'size')

function AvatarDemo() {
  return (
    <>
      <Block title="Sizes (initials fallback; no logo image)">
        <div className="flex items-end gap-6">
          {AVATAR_SIZES.map((s) => (
            <Cell key={s} label={s}>
              <Avatar size={s as ComponentProps<typeof Avatar>['size']}>
                <AvatarFallback>PU</AvatarFallback>
              </Avatar>
            </Cell>
          ))}
        </div>
      </Block>
      <Block title="Organizations (as the app styles them: square corners)">
        <div className="flex items-end gap-6">
          <Cell label="rounded-md">
            <Avatar className="size-10 rounded-md after:rounded-md">
              <AvatarFallback className="rounded-md text-xs">PU</AvatarFallback>
            </Avatar>
          </Cell>
          <Cell label="AvatarGroup + count">
            <AvatarGroup>
              {['PU', 'NW', 'HF'].map((i) => (
                <Avatar key={i} className="size-9 rounded-md after:rounded-md">
                  <AvatarFallback className="rounded-md text-xs">{i}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount className="size-9 rounded-md text-xs">+6</AvatarGroupCount>
            </AvatarGroup>
          </Cell>
        </div>
      </Block>
    </>
  )
}

/* Card -------------------------------------------------------------------- */

const CARD_SIZES = unionProp('card', 'size')

function CardDemo() {
  return (
    <Block title="Sizes">
      <div className="grid gap-4 md:grid-cols-2">
        {CARD_SIZES.map((s) => (
          <Cell key={s} label={\`size="\${s}"\`}>
            <Card size={s as ComponentProps<typeof Card>['size']} className="w-full">
              <CardHeader>
                <CardTitle>Organization details</CardTitle>
                <CardDescription>Who they serve and how to reach them.</CardDescription>
                <CardAction>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent>Card content: detail lists, rows and text.</CardContent>
              <CardFooter>
                <Button size="sm">Save</Button>
              </CardFooter>
            </Card>
          </Cell>
        ))}
      </div>
    </Block>
  )
}

/* Tabs -------------------------------------------------------------------- */

type TabsVariant = ComponentProps<typeof TabsList>['variant']
const TABS_VARIANTS = variantKeys(uiSource('tabs'), 'variant')

function TabsDemo() {
  return (
    <>
      <Block title="Variants">
        <div className="grid gap-6 md:grid-cols-2">
          {TABS_VARIANTS.map((v) => (
            <Cell key={v} label={v}>
              <Tabs defaultValue="about">
                <TabsList variant={v as TabsVariant}>
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="feedback">Feedback</TabsTrigger>
                  <TabsTrigger value="updates">Updates</TabsTrigger>
                </TabsList>
                <TabsContent value="about" className="pt-2 text-sm text-muted-foreground">
                  About this resource…
                </TabsContent>
                <TabsContent value="feedback" className="pt-2 text-sm text-muted-foreground">
                  Feedback…
                </TabsContent>
                <TabsContent value="updates" className="pt-2 text-sm text-muted-foreground">
                  Updates…
                </TabsContent>
              </Tabs>
            </Cell>
          ))}
        </div>
      </Block>
      <Block title="Trigger states">
        <StateGrid
          rows={TABS_VARIANTS}
          states={['default', 'hover', 'focus', 'selected', 'disabled']}
          render={(v, { selected, disabled }) => (
            <Tabs value={selected ? 'tab' : 'other'}>
              <TabsList variant={v as TabsVariant}>
                <TabsTrigger value="tab" disabled={disabled}>
                  Feedback
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        />
      </Block>
    </>
  )
}

/* Item (list row) --------------------------------------------------------- */

type ItemVariant = ComponentProps<typeof Item>['variant']
type ItemSize = ComponentProps<typeof Item>['size']
const ITEM_VARIANTS = variantKeys(uiSource('item'), 'variant')
const ITEM_SIZES = variantKeys(uiSource('item'), 'size')

function Row({ variant, size, link }: { variant?: string; size?: string; link?: boolean }) {
  const body = (
    <>
      <ItemMedia variant="icon">
        <Bookmark />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Saved Local Campaign Coaching</ItemTitle>
        <ItemDescription>Oct 6, 2026 · Language access list</ItemDescription>
      </ItemContent>
      <ItemActions>
        <ChevronRight className="size-4 text-muted-foreground" />
      </ItemActions>
    </>
  )
  return link ? (
    <Item variant={variant as ItemVariant} size={size as ItemSize} asChild>
      <a href="#item" onClick={preventDefault}>
        {body}
      </a>
    </Item>
  ) : (
    <Item variant={variant as ItemVariant} size={size as ItemSize}>
      {body}
    </Item>
  )
}

function ItemDemo() {
  return (
    <>
      <Block title="Variants × sizes">
        <div className="grid gap-4 lg:grid-cols-3">
          {ITEM_VARIANTS.flatMap((v) =>
            ITEM_SIZES.map((s) => (
              <Cell key={\`\${v}-\${s}\`} label={\`\${v} · \${s}\`}>
                <Row variant={v} size={s} />
              </Cell>
            )),
          )}
        </div>
      </Block>
      <Block title="States (rows that are links)">
        <StateGrid
          rows={['outline']}
          states={['live', 'default', 'hover', 'focus']}
          render={(v) => (
            <div className="w-80">
              <Row variant={v} link />
            </div>
          )}
        />
      </Block>
    </>
  )
}

/* Empty ------------------------------------------------------------------- */

function EmptyDemo() {
  return (
    <Block title="As used in the app (dashed border, icon)">
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox />
          </EmptyMedia>
          <EmptyTitle>No feedback yet</EmptyTitle>
          <EmptyDescription>When organizations share feedback on this resource, it shows here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Block>
  )
}

/* Input ------------------------------------------------------------------- */

const FIELD_STATES = ['live', 'default', 'filled', 'hover', 'focus', 'disabled', 'error'] as const

function InputDemo() {
  return (
    <>
      <Block title="With a label">
        <div className="flex max-w-sm flex-col gap-2">
          <Label htmlFor="sg-list-name">List name</Label>
          <Input id="sg-list-name" placeholder="e.g. Language access" />
        </div>
      </Block>
      <Block title="States">
        <StateGrid
          rows={['input']}
          states={[...FIELD_STATES]}
          render={(_, { disabled, invalid, filled }) => (
            <Input
              className="w-48"
              aria-label="List name"
              placeholder="List name"
              defaultValue={filled ? 'Language access' : undefined}
              disabled={disabled}
              aria-invalid={invalid || undefined}
            />
          )}
        />
      </Block>
    </>
  )
}

/* Input group (search) ---------------------------------------------------- */

function InputGroupDemo() {
  return (
    <Block title="States (the search field in the top bar)">
      <StateGrid
        rows={['search']}
        states={[...FIELD_STATES]}
        render={(_, { disabled, invalid, filled }) => (
          <InputGroup className="w-56" data-disabled={disabled || undefined}>
            <InputGroupAddon>
              <Search aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              placeholder="Search"
              aria-label="Search"
              defaultValue={filled ? 'housing' : undefined}
              disabled={disabled}
              aria-invalid={invalid || undefined}
            />
          </InputGroup>
        )}
      />
    </Block>
  )
}

/* Select ------------------------------------------------------------------ */

const SELECT_SIZES = unionProp('select', 'size')
const STATUSES = Object.values(STATUS_LABELS)

function StatusSelect({ size, disabled, invalid, open }: { size?: string; disabled?: boolean; invalid?: boolean; open?: boolean }) {
  return (
    <Select defaultValue="Want to use" disabled={disabled} open={open} onOpenChange={open ? noop : undefined}>
      <SelectTrigger size={size as ComponentProps<typeof SelectTrigger>['size']} aria-label="Status" aria-invalid={invalid || undefined} className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {s}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function SelectDemo() {
  return (
    <Block title="Sizes and states (the status picker under Save to list)">
      <StateGrid
        rows={SELECT_SIZES}
        states={['live', 'default', 'hover', 'focus', 'disabled', 'error']}
        render={(size, { disabled, invalid }) => <StatusSelect size={size} disabled={disabled} invalid={invalid} />}
      />
    </Block>
  )
}

/* Label ------------------------------------------------------------------- */

function LabelDemo() {
  return (
    <Block title="Default">
      <div className="flex max-w-sm flex-col gap-2">
        <Label htmlFor="sg-label">Organization name</Label>
        <Input id="sg-label" placeholder="Promotoras Unidas of Merced" />
      </div>
    </Block>
  )
}

/* Dialog ------------------------------------------------------------------ */

function NewListDialog({ open }: { open?: boolean }) {
  return (
    <Dialog open={open} onOpenChange={open ? noop : undefined}>
      <DialogTrigger asChild>
        <Button variant="outline">New list…</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New list</DialogTitle>
          <DialogDescription>The resource is saved to the new list.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Label htmlFor="sg-new-list">List name</Label>
          <Input id="sg-new-list" placeholder="e.g. Language access" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Create list</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* Dropdown menu ----------------------------------------------------------- */

function ListMenu({ open }: { open?: boolean }) {
  return (
    <DropdownMenu open={open} onOpenChange={open ? noop : undefined} modal={!open}>
      <DropdownMenuTrigger asChild>
        <Button>
          <Bookmark data-icon="inline-start" /> Save to list
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Save to</DropdownMenuLabel>
        <DropdownMenuRadioGroup value="lst-1">
          <DropdownMenuRadioItem value="lst-1">Language access</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="lst-2" data-force={open ? 'focus' : undefined}>
            Youth programs
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="lst-3" disabled>
            Archived list
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Plus /> New list…
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">
          <Trash2 /> Remove from My Resources
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* Sheet ------------------------------------------------------------------- */

function MenuSheet({ open }: { open?: boolean }) {
  return (
    <Sheet open={open} onOpenChange={open ? noop : undefined}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menu">
          <MoreHorizontal />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Every section of the prototype.</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4 text-sm">
          {['Home', 'Explore', 'My Resources', 'My Network'].map((l) => (
            <a key={l} href="#sheet" onClick={preventDefault} className="rounded-md px-2 py-1.5 hover:bg-muted">
              {l}
            </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

/* Navigation menu --------------------------------------------------------- */

function NavLinks({ active = 'Explore' }: { active?: string }) {
  return (
    <NavigationMenu viewport={false} aria-label="Example navigation">
      <NavigationMenuList className="gap-1">
        {['Home', 'Explore', 'My Resources'].map((l) => (
          <NavigationMenuItem key={l}>
            <NavigationMenuLink href="#nav" onClick={preventDefault} active={l === active}>
              {l}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function NavigationDemo() {
  return (
    <>
      <Block title="Default styling (the top bar adds an underline for the active link)">
        <NavLinks />
      </Block>
      <Block title="Link states">
        <StateGrid
          rows={['link']}
          states={['live', 'default', 'hover', 'focus', 'selected']}
          render={(_, { selected }) => (
            <NavigationMenu viewport={false} aria-label="Example">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink href="#nav" onClick={preventDefault} active={selected}>
                    Explore
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          )}
        />
      </Block>
    </>
  )
}

/* Separator --------------------------------------------------------------- */

function SeparatorDemo() {
  return (
    <Block title="Orientations">
      <div className="flex max-w-sm flex-col gap-3 text-sm">
        <span>Feedback from Promotoras Unidas</span>
        <Separator />
        <div className="flex h-5 items-center gap-3">
          <span>4 links</span>
          <Separator orientation="vertical" />
          <span>1 in common</span>
        </div>
      </div>
    </Block>
  )
}

/* Tooltip ----------------------------------------------------------------- */

function OrgTooltip({ open }: { open?: boolean }) {
  return (
    <Tooltip open={open}>
      <TooltipTrigger asChild>
        <Avatar className="size-9 rounded-md after:rounded-md">
          <AvatarFallback className="rounded-md text-xs">PU</AvatarFallback>
        </Avatar>
      </TooltipTrigger>
      <TooltipContent>Promotoras Unidas of Merced</TooltipContent>
    </Tooltip>
  )
}

/* Accordion --------------------------------------------------------------- */

function AccordionDemo() {
  return (
    <>
      <Block title="Status groups on a list (several can be open)">
        <Accordion type="multiple" defaultValue={['want']} className="max-w-xl">
          <AccordionItem value="want">
            <AccordionTrigger>Want to use (3)</AccordionTrigger>
            <AccordionContent>The list's resources with this status.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="using">
            <AccordionTrigger>Currently using (1)</AccordionTrigger>
            <AccordionContent>The list's resources with this status.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="stopped">
            <AccordionTrigger disabled>Did not finish (0)</AccordionTrigger>
            <AccordionContent />
          </AccordionItem>
        </Accordion>
      </Block>
      <Block title="Trigger states">
        <StateGrid
          rows={['trigger']}
          states={['default', 'hover', 'focus', 'disabled']}
          render={(_, { disabled }) => (
            <Accordion type="single" collapsible className="w-56">
              <AccordionItem value="a">
                <AccordionTrigger disabled={disabled}>Completed use (7)</AccordionTrigger>
                <AccordionContent />
              </AccordionItem>
            </Accordion>
          )}
        />
      </Block>
    </>
  )
}

/* Table ------------------------------------------------------------------- */

function TableDemo() {
  const rows = [
    ['Talking About Vaccines in Rural Communities', 'Rural Health Message Center', 'Education'],
    ['Local Campaign Coaching', 'Rural Health Message Center', 'Consultation'],
    ['Plain Language Medication Guides', 'Plain Words Health Studio', 'Materials'],
  ]
  return (
    <Block title="Default (rows highlight on hover)">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Category</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([name, provider, category]) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell className="text-muted-foreground">{provider}</TableCell>
              <TableCell>{category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Block>
  )
}

/* Alert dialog ------------------------------------------------------------ */

function DeleteListDialog({ open }: { open?: boolean }) {
  return (
    <AlertDialog open={open} onOpenChange={open ? noop : undefined}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash2 data-icon="inline-start" /> Delete list
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “Language access”?</AlertDialogTitle>
          <AlertDialogDescription>
            Its 4 resources will be removed from My Resources. Your usage history and feedback are kept.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete list</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function LiveOverlay({ hint, children }: { hint: string; children: ReactNode }) {
  return (
    <Block title="Live (try it)">
      <div className="flex items-center gap-3">
        {children}
        <span className="text-sm text-muted-foreground">{hint}</span>
      </div>
    </Block>
  )
}

const centered = (node: ReactNode) => <div className="flex justify-center p-8">{node}</div>
const topLeft = (node: ReactNode) => <div className="p-4">{node}</div>

const ENTRIES: ComponentEntry[] = [
  {
    id: 'accordion',
    name: 'Accordion',
    file: 'accordion',
    usage: 'Sections that open and close in place, like the status groups on a list in My Resources. Empty groups are disabled.',
    Demo: AccordionDemo,
  },
  {
    id: 'table',
    name: 'Table',
    file: 'table',
    usage: 'Rows of resources with several columns to compare. On phones, the app shows the same rows stacked instead.',
    Demo: TableDemo,
  },
  {
    id: 'alert-dialog',
    name: 'Alert dialog',
    file: 'alert-dialog',
    usage: 'Confirming something that can’t be undone, like deleting a list. Say what will happen in plain words.',
    Demo: () => (
      <LiveOverlay hint="Opens the confirmation.">
        <DeleteListDialog />
      </LiveOverlay>
    ),
    Open: () => centered(<DeleteListDialog open />),
    openHeight: 340,
  },
  {
    id: 'button',
    name: 'Button',
    file: 'button',
    usage:
      'Any action. Use the default (filled) variant for the one main action in a view, outline or secondary for others, ghost for actions in a toolbar or bar, link for inline text actions, destructive for removing things.',
    Demo: ButtonDemo,
  },
  {
    id: 'badge',
    name: 'Badge (chip)',
    file: 'badge',
    usage: 'Short labels: a resource’s category and tags, an organization type, a status. Not for actions; use a button.',
    Demo: BadgeDemo,
  },
  {
    id: 'input',
    name: 'Input',
    file: 'input',
    usage: 'Single-line text, always with a visible label. Error state comes from aria-invalid on the field.',
    Demo: InputDemo,
  },
  {
    id: 'input-group',
    name: 'Input group',
    file: 'input-group',
    usage: 'An input with an icon or button attached. Used for the search field in the top bar.',
    Demo: InputGroupDemo,
  },
  {
    id: 'select',
    name: 'Select',
    file: 'select',
    usage: 'Picking one value from a short fixed list, like a saved resource’s status.',
    Demo: SelectDemo,
    Open: () => topLeft(<StatusSelect open />),
    openHeight: 260,
  },
  { id: 'label', name: 'Label', file: 'label', usage: 'The visible name of a form field, linked to it with htmlFor.', Demo: LabelDemo },
  {
    id: 'card',
    name: 'Card',
    file: 'card',
    usage: 'Groups related content into a block: page sections, profile panels, resource cards.',
    Demo: CardDemo,
  },
  {
    id: 'item',
    name: 'Item (list row)',
    file: 'item',
    usage: 'A row in a list: activity, screen links. Make it a link (asChild) when the whole row opens something.',
    Demo: ItemDemo,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    file: 'avatar',
    usage: 'An organization’s logo, falling back to its initials. Organizations use square corners; groups overlap with a +N count.',
    Demo: AvatarDemo,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    file: 'tabs',
    usage: 'Switching between views of the same thing. The app uses the line variant on resource and profile pages.',
    Demo: TabsDemo,
  },
  {
    id: 'navigation-menu',
    name: 'Navigation menu',
    file: 'navigation-menu',
    usage: 'The top bar’s links on desktop. The current section is marked active.',
    Demo: NavigationDemo,
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown menu',
    file: 'dropdown-menu',
    usage: 'A short list of actions or choices from a button: Save to list, the Profile menu, Unlink.',
    Demo: () => (
      <LiveOverlay hint="Opens the menu.">
        <ListMenu />
      </LiveOverlay>
    ),
    Open: () => topLeft(<ListMenu open />),
    openHeight: 300,
  },
  {
    id: 'dialog',
    name: 'Dialog (modal)',
    file: 'dialog',
    usage: 'A focused task that needs input before going back, such as naming a new list. Keep them rare.',
    Demo: () => (
      <LiveOverlay hint="Opens the dialog.">
        <NewListDialog />
      </LiveOverlay>
    ),
    Open: () => centered(<NewListDialog open />),
    openHeight: 380,
  },
  {
    id: 'sheet',
    name: 'Sheet',
    file: 'sheet',
    usage: 'A panel that slides in from the edge. The app uses it for the menu on phones and tablets.',
    Demo: () => (
      <LiveOverlay hint="Opens the sheet.">
        <MenuSheet />
      </LiveOverlay>
    ),
    Open: () => topLeft(<MenuSheet open />),
    openHeight: 380,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    file: 'tooltip',
    usage: 'The full name behind an avatar or icon, on hover or keyboard focus. Never the only place for important information.',
    Demo: () => (
      <LiveOverlay hint="Hover or tab to the avatar.">
        <OrgTooltip />
      </LiveOverlay>
    ),
    Open: () => centered(<OrgTooltip open />),
    openHeight: 140,
  },
  {
    id: 'empty',
    name: 'Empty state',
    file: 'empty',
    usage: 'When a list or tab has nothing in it yet: say what will appear and, if possible, how to get there.',
    Demo: EmptyDemo,
  },
  { id: 'separator', name: 'Separator', file: 'separator', usage: 'A thin line between groups of content.', Demo: SeparatorDemo },
]

/** Every entry, in alphabetical order. */
export const COMPONENTS = [...ENTRIES].sort((a, b) => a.name.localeCompare(b.name))
`,Xi=`import { useRef, useState } from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { COMPONENTS, type ComponentEntry } from './component-demos'
import { ClassNames, Code, DeviceFrame, OverlayFrame, SubHeading } from './parts'
import { appSources, usedIn } from './source'

const frameUrl = (id: string, open = false) => \`style-guide.html?frame=\${id}\${open ? '&open' : ''}\`

/** shadcn components in the codebase that no app screen uses, so they're left out. */
const UNUSED = Object.keys(appSources)
  .filter((p) => /^src\\/components\\/ui\\/[\\w-]+\\.tsx$/.test(p))
  .map((p) => p.slice('src/components/ui/'.length, -4))
  .filter((file) => !COMPONENTS.some((c) => c.file === file) || !usedIn(file).length)

/** The component's demos: variants, states and, for overlays, an open preview. */
export function ComponentBody({ entry }: { entry: ComponentEntry }) {
  return (
    <div className="flex flex-col gap-8">
      <entry.Demo />
      {entry.Open && (
        <div className="flex flex-col gap-3">
          <SubHeading>Open</SubHeading>
          <OverlayFrame src={frameUrl(entry.id, true)} height={entry.openHeight} />
        </div>
      )}
    </div>
  )
}

function ComponentSection({ entry }: { entry: ComponentEntry }) {
  const [view, setView] = useState('web')
  const ref = useRef<HTMLDivElement>(null)
  const files = usedIn(entry.file)
  return (
    <section id={entry.id} className="flex scroll-mt-28 flex-col gap-6 border-t pt-16 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-3xl flex-col gap-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">{entry.name}</h1>
          <p className="text-sm">{entry.usage}</p>
          <p className="text-xs text-muted-foreground">
            <Code>@/components/ui/{entry.file}</Code> · used in {files.length ? files.join(', ') : 'no app screens'}
          </p>
        </div>
        <Tabs value={view} onValueChange={setView}>
          <TabsList aria-label={\`\${entry.name} preview size\`}>
            <TabsTrigger value="web">Web</TabsTrigger>
            <TabsTrigger value="mobile">Mobile (375)</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      {view === 'web' ? (
        <>
          <div ref={ref}>
            <ComponentBody entry={entry} />
          </div>
          <ClassNames target={ref} />
        </>
      ) : (
        <DeviceFrame src={frameUrl(entry.id)} />
      )}
    </section>
  )
}

export function ComponentsTab() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <nav aria-label="Components" className="lg:col-span-3 xl:col-span-2">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:sticky lg:top-32 lg:flex-col">
          {COMPONENTS.map((c) => (
            <li key={c.id}>
              <a href={\`#\${c.id}\`} className="text-muted-foreground hover:text-foreground hover:underline">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex min-w-0 flex-col gap-16 lg:col-span-9 xl:col-span-10">
        <p className="max-w-3xl text-sm text-muted-foreground">
          The shadcn components the prototype uses, rendered from the real code. “Live” cells respond to the pointer and keyboard; the
          other state cells are frozen so you can compare them. Mobile renders the component in a 375px frame, where the app’s phone
          breakpoints apply.
          {UNUSED.length > 0 && (
            <>
              {' '}
              In the codebase but not used by any screen, so not shown: {UNUSED.map((f) => f).join(', ')}.
            </>
          )}
        </p>
        {COMPONENTS.map((c) => (
          <ComponentSection key={c.id} entry={c} />
        ))}
      </div>
    </div>
  )
}
`,Zi=`// Shows hover, focus and pressed states without a pointer.
//
// It copies the app's own stylesheet and rewrites each \`:hover\`, \`:focus\`,
// \`:focus-visible\`, \`:focus-within\` and \`:active\` so the same rule also matches
// inside an element with \`data-force="hover"\`, \`"focus"\` or \`"pressed"\`.
// The app's CSS isn't changed and nothing is copied by hand: if a component's
// hover style changes, the forced version changes with it.

export type ForcedState = 'hover' | 'focus' | 'pressed'

const force = (state: ForcedState) => \`:is([data-force~="\${state}"], [data-force~="\${state}"] *)\`

export function rewriteStates(css: string): string {
  return css
    .replace(/:focus-visible(?![-\\w])/g, force('focus'))
    .replace(/:focus-within(?![-\\w])/g, force('focus'))
    .replace(/:focus(?![-\\w])/g, force('focus'))
    .replace(/(?<!\\(hover\\s?):hover(?![-\\w])/g, force('hover'))
    .replace(/:active(?![-\\w])/g, force('pressed'))
}

async function appCss(): Promise<string> {
  const inline = [...document.querySelectorAll('style:not(#forced-states)')].map((s) => s.textContent ?? '')
  const linked = await Promise.all(
    [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].map((l) =>
      fetch(l.href).then((r) => (r.ok ? r.text() : '')),
    ),
  )
  return [...inline, ...linked].join('\\n')
}

export const STYLES_CHANGED = 'style-guide:styles-changed'

/** Adds (or refreshes) the forced-state copy of the stylesheet. */
export async function installForcedStates() {
  const css = rewriteStates(await appCss())
  let el = document.getElementById('forced-states')
  if (!el) {
    el = document.createElement('style')
    el.id = 'forced-states'
    document.head.appendChild(el)
  }
  el.textContent = css
  window.dispatchEvent(new Event(STYLES_CHANGED))
}
`,Qi=`import { useRef } from 'react'
import { Code, Section, useMeasured } from './parts'
import { appSources, radiusTokens, utilityUsage } from './source'

const spacingUsage = utilityUsage(/(?<![\\w-])-?(?:gap(?:-[xy])?|space-[xy]|[pm][xytblrse]?|inset(?:-[xy])?|top|left|right|bottom)-(\\d+(?:\\.5)?)\\b/g) // lint-tokens-ignore: a regex, not a class
const spacingSteps = [...spacingUsage.keys()].map(Number).sort((a, b) => a - b)

const roundedUsage = utilityUsage(/\\brounded(?:-[tblrse]{1,2})?-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|full)\\b/g)
const plainRounded = Object.values(appSources).reduce((n, t) => n + (t.match(/\\brounded\\b(?!-)/g)?.length ?? 0), 0)

const shadowUsage = utilityUsage(/\\bshadow(-(?:2xs|xs|sm|md|lg|xl|2xl))?\\b(?![-/])/g)
/** Written out in full so the stylesheet has each one; shown when the app uses it. */
const SHADOW_CLASSES = ['shadow-xs', 'shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl']
const shadowUses = (cls: string) => shadowUsage.get(cls.replace('shadow', '')) ?? 0
const SHADOWS = SHADOW_CLASSES.filter((c) => shadowUses(c) > 0)

/** A computed box-shadow without its empty (transparent, zero) layers. */
const visibleLayers = (shadow: string) =>
  shadow === 'none'
    ? 'none'
    : shadow
        .split(/,(?![^(]*\\))/)
        .map((l) => l.trim())
        .filter((l) => !/^rgba\\(0, 0, 0, 0\\)|0px 0px 0px 0px$/.test(l))
        .join(', ') || 'none'

const BREAKPOINTS = [
  { prefix: 'sm', min: 640, note: 'Large phones: two-column grids start' },
  { prefix: 'md', min: 768, note: 'Tablet: the top bar shows search; profile pages go to two columns' },
  { prefix: 'lg', min: 1024, note: 'Desktop: full navigation, three-column profile pages' },
  { prefix: 'xl', min: 1280, note: 'Wide desktop' },
]
const breakpointUsage = utilityUsage(/\\b(sm|md|lg|xl|2xl):/g)

const barWidth = (step: number) => ({ width: \`calc(var(--spacing) * \${step})\` })
const cornerRadius = (radius: string) => ({ borderRadius: radius })

const px = (v: string) => \`\${Math.round(parseFloat(v) * 100) / 100}px\`

export function LayoutTab() {
  const base = useMeasured(() => getComputedStyle(document.documentElement).getPropertyValue('--spacing').trim())
  const basePx = useMeasured(() => {
    const probe = document.createElement('div')
    probe.style.width = 'var(--spacing)'
    document.body.appendChild(probe)
    const w = getComputedStyle(probe).width
    probe.remove()
    return parseFloat(w)
  })
  return (
    <div className="flex flex-col gap-12">
      <Section
        title="Spacing"
        description={
          <>
            Tailwind spacing: every step is a multiple of <Code>--spacing</Code> ({base || '…'}
            {basePx ? \` = \${basePx}px\` : ''}), so <Code>gap-4</Code> is 4 × {basePx ?? '…'}px. These are the steps the app uses in
            padding, margins and gaps, with how often each appears.
          </>
        }
      >
        <div className="flex flex-col gap-2">
          {spacingSteps.map((step) => (
            <div key={step} className="grid grid-cols-12 items-center gap-3">
              <span className="col-span-3 flex gap-2 sm:col-span-2">
                <Code>{step}</Code>
              </span>
              <span className="col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1">{basePx ? \`\${step * basePx}px\` : ''}</span>
              <div className="col-span-5 sm:col-span-7">
                <div className="h-3 rounded-sm bg-primary" style={barWidth(step)} />
              </div>
              <span className="col-span-2 text-right text-xs text-muted-foreground">used {spacingUsage.get(String(step))}×</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Breakpoints" description="Where the layout changes. The app is built phone-first: unprefixed classes apply to phones, prefixed ones from that width up.">
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Prefix</th>
                <th className="px-3 py-2 font-medium">From</th>
                <th className="px-3 py-2 font-medium">In the prototype</th>
                <th className="px-3 py-2 font-medium">Uses</th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((b) => (
                <tr key={b.prefix} className="border-t">
                  <td className="px-3 py-2">
                    <Code>{b.prefix}:</Code>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{b.min}px</td>
                  <td className="px-3 py-2 text-muted-foreground">{b.note}</td>
                  <td className="px-3 py-2 tabular-nums">{breakpointUsage.get(b.prefix) ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Radius"
        description={
          <>
            Radius tokens from the stylesheet. All are calculated from <Code>--radius</Code>, so changing that one value rounds everything
            in step. Plain <Code>rounded</Code> is used {plainRounded}×.
          </>
        }
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {radiusTokens.map((t) => (
            <RadiusSample key={t.name} name={t.name} expression={t.value} />
          ))}
          {roundedUsage.has('full') && <RadiusSample name="full" expression="9999px" />}
        </div>
      </Section>

      <Section
        title="Elevation"
        description="The prototype is mostly flat. Cards use a 1px ring instead of a shadow; shadows are kept for things that float above the page: menus, popovers, dialogs and sheets."
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          <ElevationSample className="shadow-tile" label="shadow-tile" note="Cards (Card): white tiles on the light page background" />
          {SHADOWS.map((s) => (
            <ElevationSample key={s} className={s} label={s} note={\`used \${shadowUses(s)}×\`} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function RadiusSample({ name, expression }: { name: string; expression: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const value = useMeasured(() => (ref.current ? px(getComputedStyle(ref.current).borderTopLeftRadius) : undefined))
  const usage = name.startsWith('radius-') ? roundedUsage.get(name.slice(7)) : undefined
  // Tailwind inlines the @theme radius tokens instead of emitting them as variables,
  // so draw each one from its own formula in the stylesheet.
  const radius = name === 'full' ? '9999px' : expression
  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className="aspect-square w-full border-2 border-primary bg-muted" style={cornerRadius(radius)} />
      <span className="text-sm font-medium">{name === 'full' ? 'rounded-full' : \`--\${name}\`}</span>
      <span className="font-mono text-xs text-muted-foreground">{value}</span>
      <span className="font-mono text-xs break-words text-muted-foreground">{expression}</span>
      {name.startsWith('radius-') && (
        <span className="text-xs text-muted-foreground">
          <Code>rounded-{name.slice(7)}</Code> · used {usage ?? 0}×
        </span>
      )}
    </div>
  )
}

function ElevationSample({ className, label, note }: { className: string; label: string; note: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const value = useMeasured(() => (ref.current ? visibleLayers(getComputedStyle(ref.current).boxShadow) : undefined))
  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className={\`h-24 rounded-xl bg-card \${className}\`} />
      <Code className="w-fit">{label}</Code>
      <span className="text-xs text-muted-foreground">{note}</span>
      <span className="font-mono text-xs break-words text-muted-foreground">{value}</span>
    </div>
  )
}
`,$i=`import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// The prototype's own stylesheet: the style guide has no CSS of its own.
import '@/index.css'
import { TooltipProvider } from '@/components/ui/tooltip'
import { installForcedStates } from './forced-states'
import { FrameView, StyleGuide } from './style-guide'

const params = new URLSearchParams(location.search)
const frame = params.get('frame')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TooltipProvider>{frame ? <FrameView id={frame} open={params.has('open')} /> : <StyleGuide />}</TooltipProvider>
  </StrictMode>,
)

void installForcedStates()
// Keep the forced states and measured values in step when the stylesheet changes in dev.
import.meta.hot?.on('vite:afterUpdate', () => void installForcedStates())
`,ea=`import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { STYLES_CHANGED, type ForcedState } from './forced-states'

/** Re-renders when the stylesheet changes (hot reload in dev), so measured values stay live. */
export function useStylesVersion(): number {
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const bump = () => setVersion((v) => v + 1)
    window.addEventListener(STYLES_CHANGED, bump)
    return () => window.removeEventListener(STYLES_CHANGED, bump)
  }, [])
  return version
}

/** Runs \`measure\` after layout, and again whenever the stylesheet changes. */
export function useMeasured<T>(measure: () => T, deps: unknown[] = []): T | undefined {
  const version = useStylesVersion()
  const [value, setValue] = useState<T>()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => setValue(measure()), [version, ...deps])
  return value
}

export function Section({ title, description, children, id }: { title: string; description?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="flex min-w-0 scroll-mt-28 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-lg font-semibold">{title}</h2>
        {description && <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  )
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-base font-semibold text-foreground">{children}</h2>
}

/** Inline code: class names, token names, file paths. */
export function Code({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn('rounded-sm bg-muted px-1 py-0.5 font-mono text-xs break-words', className)}>{children}</code>
}

/**
 * A phone-sized device frame. It's an iframe, not a narrow box, so the app's
 * breakpoints (which respond to the window width) give the real phone layout.
 */
export function DeviceFrame({ src, width = 375, height }: { src: string; width?: number; height?: number }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [contentHeight, setContentHeight] = useState(height ?? 200)
  useEffect(() => {
    if (height) return
    const frame = ref.current
    if (!frame) return
    let observer: ResizeObserver | undefined
    const watch = () => {
      const doc = frame.contentDocument
      if (!doc?.body) return
      observer?.disconnect()
      observer = new ResizeObserver(() => setContentHeight(doc.documentElement.scrollHeight))
      observer.observe(doc.body)
    }
    frame.addEventListener('load', watch)
    watch()
    return () => {
      frame.removeEventListener('load', watch)
      observer?.disconnect()
    }
  }, [height, src])
  return (
    <div className="w-fit rounded-4xl border-8 border-foreground bg-background p-1 shadow-lg">
      <iframe ref={ref} src={src} width={width} height={height ?? contentHeight} title="Phone preview" className="block rounded-3xl" />
    </div>
  )
}

/** A full-width frame for overlays (dialogs, menus) so they open without covering the guide. */
export function OverlayFrame({ src, height = 360 }: { src: string; height?: number }) {
  return (
    <iframe src={src} height={height} title="Open preview" className="block w-full rounded-xl border border-dashed bg-background" />
  )
}

export type StateName = 'live' | 'default' | ForcedState | 'disabled' | 'error' | 'selected' | 'filled'

const STATE_LABELS: Record<StateName, string> = {
  live: 'Live (try it)',
  default: 'Default',
  hover: 'Hover',
  focus: 'Focus',
  pressed: 'Pressed',
  disabled: 'Disabled',
  error: 'Error',
  selected: 'Selected',
  filled: 'Filled',
}

export interface StateProps {
  disabled?: boolean
  invalid?: boolean
  selected?: boolean
  filled?: boolean
}

/**
 * Rows of a component in every state, side by side. Hover, focus and pressed
 * are forced with \`data-force\`; disabled and error use the real attributes.
 */
function StateCell({ state, children }: { state: StateName; children: ReactNode }) {
  return (
    <div
      data-force={state === 'hover' || state === 'focus' || state === 'pressed' ? state : undefined}
      className={cn('flex w-fit', state !== 'live' && state !== 'disabled' && 'pointer-events-none')}
      inert={state !== 'live' || undefined}
    >
      {children}
    </div>
  )
}

const stateProps = (s: StateName): StateProps => ({
  disabled: s === 'disabled',
  invalid: s === 'error',
  selected: s === 'selected',
  filled: s === 'filled' || s === 'error',
})

const headLabel = 'text-xs font-medium whitespace-nowrap text-muted-foreground'

/**
 * A component in every state, side by side. Hover, focus and pressed are forced
 * with \`data-force\`; disabled and error use the real attributes.
 * One row wraps onto new lines when it runs out of room; several rows form a
 * table with the state names along the top.
 */
export function StateGrid<R extends string>({
  rows,
  states,
  render,
}: {
  rows: readonly R[]
  states: StateName[]
  render: (row: R, props: StateProps) => ReactNode
}) {
  if (rows.length === 1) {
    return (
      <div className="flex flex-wrap gap-x-6 gap-y-5">
        {states.map((s) => (
          <div key={s} className="flex flex-col gap-2">
            <span className={headLabel}>{STATE_LABELS[s]}</span>
            <StateCell state={s}>{render(rows[0], stateProps(s))}</StateCell>
          </div>
        ))}
      </div>
    )
  }
  return (
    <VariantTable
      rows={rows}
      columns={states}
      columnLabel={(s) => STATE_LABELS[s]}
      render={(row, s) => <StateCell state={s}>{render(row, stateProps(s))}</StateCell>}
    />
  )
}

/**
 * Rows (variants) × columns (sizes or states), labels along the top and down
 * the side so every label lines up whatever the size of what's in the cell.
 */
export function VariantTable<R extends string, C extends string>({
  rows,
  columns,
  render,
  columnLabel = (c) => c,
  rowHeading = 'Variant',
}: {
  rows: readonly R[]
  columns: readonly C[]
  render: (row: R, column: C) => ReactNode
  columnLabel?: (column: C) => string
  rowHeading?: string
}) {
  const showRows = rows.length > 1
  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-x-0 border-spacing-y-0 text-left">
        <thead>
          <tr>
            {showRows && <th className={cn(headLabel, 'pr-6 pb-3')}>{rowHeading}</th>}
            {columns.map((c) => (
              <th key={c} className={cn(headLabel, 'pr-6 pb-3 align-bottom')}>
                {columnLabel(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              {showRows && (
                <th className="py-3 pr-6 align-middle text-xs font-normal whitespace-nowrap">
                  <Code>{row}</Code>
                </th>
              )}
              {columns.map((c) => (
                <td key={c} className="py-3 pr-6 align-middle">
                  {render(row, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A labelled grid cell for the variant and size grids. */
export function Cell({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {children}
      {label && <span className="text-xs text-muted-foreground">{label}</span>}
    </div>
  )
}

/**
 * Lists the class names the rendered component actually uses, read from the DOM
 * after it renders: one entry per \`data-slot\` and variant.
 */
export function ClassNames({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const entries = useMeasured(() => {
    const seen = new Map<string, string>()
    target.current?.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => {
      const slot = el.dataset.slot!
      const variant = [el.dataset.variant, el.dataset.size].filter(Boolean).join(' · ')
      const key = variant ? \`\${slot} (\${variant})\` : slot
      if (!seen.has(key)) seen.set(key, typeof el.className === 'string' ? el.className : '')
    })
    return [...seen]
  })
  if (!entries?.length) return null
  return (
    <details className="rounded-lg border">
      <summary className="cursor-pointer px-3 py-2 text-sm font-medium">Class names used ({entries.length})</summary>
      <dl className="flex flex-col gap-3 border-t px-3 py-3">
        {entries.map(([slot, classes]) => (
          <div key={slot} className="flex flex-col gap-1">
            <dt>
              <Badge variant="outline" className="font-mono">
                {slot}
              </Badge>
            </dt>
            <dd className="font-mono text-xs break-words text-muted-foreground">{classes}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
`,ta=`import { useState, type ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import { AlsoWaitingRow, NextToReview } from '@/components/home/pending-banner'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { RateResource } from '@/components/resource/rate-resource'
import { ResourceCard } from '@/components/resource/resource-card'
import { SaveToList } from '@/components/resource/save-to-list'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { resourceRating, savedByCount, savedRows } from '@/domain/selectors'
import { useDemoStore } from '@/store/demo-store'
import { Code, Section, SubHeading } from './parts'

interface Option {
  key: string
  label: string
  /** The prop it sets. */
  prop: string
  on: boolean
  /** Checking this unchecks these. */
  excludes?: string[]
}

/** One card: a checkbox for each part that can be turned on or off, beside the live card. */
function CardRow({
  title,
  description,
  options,
  width,
  widths,
  children,
}: {
  title: string
  description: ReactNode
  options: Option[]
  width?: string
  /** Show the card at several widths, each with a caption. */
  widths?: { label: string; className: string }[]
  children: (on: Record<string, boolean>) => ReactNode
}) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(options.map((o) => [o.key, o.on])))
  const toggle = (option: Option, checked: boolean) =>
    setOn((prev) => ({
      ...prev,
      ...Object.fromEntries((option.excludes ?? []).map((k) => [k, false])),
      [option.key]: checked,
    }))
  const id = (key: string) => \`\${title}-\${key}\`.replace(/\\W+/g, '-')

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <SubHeading>{title}</SubHeading>
        <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-surface p-4 lg:grid-cols-4">
        <fieldset className="flex flex-col gap-3 lg:col-span-1">
          <legend className="mb-3 text-sm font-semibold">Parts</legend>
          {options.map((o) => (
            <div key={o.key} className="flex items-center gap-2">
              <Checkbox id={id(o.key)} checked={on[o.key]} onCheckedChange={(c) => toggle(o, c === true)} />
              <Label htmlFor={id(o.key)} className="font-normal">
                {o.label} <Code>{o.prop}</Code>
              </Label>
            </div>
          ))}
        </fieldset>
        <div className="min-w-0 lg:col-span-3">
          {widths ? (
            <div className="flex flex-wrap items-start gap-6">
              {widths.map((w) => (
                <div key={w.label} className="flex flex-col gap-2">
                  <span className="text-xs text-muted-foreground">{w.label}</span>
                  <div className={w.className}>{children(on)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className={width}>{children(on)}</div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Where each size is used, and what it turns on. */
const PLACEMENTS: { place: string; size: string; on: string }[] = [
  {
    place: 'Explore: Picked for you',
    size: 'M',
    on: 'Provider, tags, rating, Save to list (button), Not interested button in the footer, status. The first pick stretches to two rows.',
  },
  {
    place: 'Home: Picked for you',
    size: 'M',
    on: 'The same, plus Why this? with Not interested inside it, in place of the footer button.',
  },
  {
    place: 'Provider profile: Published resources',
    size: 'M',
    on: 'Tags and rating. No provider, since the page is theirs.',
  },
  {
    place: 'Organization resources list, Related on the resource page',
    size: 'M',
    on: 'Provider, tags and rating. Nothing the person can change.',
  },
  {
    place: 'Explore: All resources',
    size: 'L',
    on: 'Provider, tags, published date, community rating and your review (five empty stars until reviewed), and in the tinted column Save to list, saved-by count and status. The reviews panel is dark when the status is Completed use, and the status only shows once it is on a list.',
  },
  {
    place: 'My Resources: Latest added',
    size: 'S',
    on: 'Provider, category and list name; the footer holds Save to list, the status and Review.',
  },
  {
    place: 'Home: Currently using, Pick up where you left off',
    size: 'S',
    on: 'Provider only.',
  },
  {
    place: 'Home: Updates, new resource',
    size: 'S',
    on: 'Category and description. The update already names the provider.',
  },
  {
    place: 'Home: Feedback waiting, Next to review',
    size: 'Feature',
    on: 'Label, provider, completed date and Your rating stars. Stacks under 540px.',
  },
  {
    place: 'Home: Feedback waiting, Also waiting',
    size: 'S',
    on: 'Completed date and Give feedback.',
  },
]

/**
 * One resource card, in three sizes. Every part is optional and each placement turns on the ones it
 * needs. They are the real components on seed data, so a change shows here.
 */
export function ResourceCardsTab() {
  const data = useDemoStore((s) => s.data)
  const rated = data.resources.find((r) => resourceRating(data, r.id).average !== null) ?? data.resources[0]
  const provider = data.providers.find((p) => p.id === rated.provider_id)
  const rating = resourceRating(data, rated.id)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const pendingRow = savedRows(data, cpId).find((r) => r.pendingFeedback)
  const completedRow = savedRows(data, cpId).find((r) => r.item.status === 'completed_use')
  const saveFor = (on: Record<string, boolean>) => (on.saveButton ? 'compact' : on.saveIcon ? 'icon' : undefined)

  return (
    <MemoryRouter>
      <div className="flex min-w-0 flex-col gap-12">
        <Section
          title="Resource cards"
          description={
            <>
              One component, <Code>ResourceCard</Code>, in three sizes. S is a row for lists and feeds, M is a portrait card for grids, and
              L is a wide card for search results that stacks into M below 768px. The image and title are always there. Turn the other parts
              on and off to see what each placement can show. Parts always appear in the same order: title, provider, tags, rating, then the
              reason and controls.
            </>
          }
        >
          <div className="flex flex-col gap-10">
            <CardRow
              title="S: row"
              description="For lists and feeds: My Resources, Currently using, Pick up where you left off, new resources in Updates, Also waiting."
              width="max-w-md"
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Category chip',
                  prop: 'tags',
                  on: false,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: false },
                {
                  key: 'description',
                  label: 'Description',
                  prop: 'description',
                  on: false,
                },
                { key: 'meta', label: 'Note line', prop: 'meta', on: false },
                {
                  key: 'status',
                  label: 'Status dropdown (footer, with the list button)',
                  prop: 'status',
                  on: false,
                },
                {
                  key: 'saveIcon',
                  label: 'Save to list icon',
                  prop: 'save="icon"',
                  on: false,
                },
                {
                  key: 'saveButton',
                  label: 'Save to list button',
                  prop: 'save="compact"',
                  on: false,
                  excludes: ['saveIcon'],
                },
                {
                  key: 'menu',
                  label: 'Not interested (corner, or beside the Save to list button)',
                  prop: 'menu',
                  on: false,
                },
                {
                  key: 'action',
                  label: 'Button at the end',
                  prop: 'action',
                  on: false,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="sm"
                  resource={rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  description={on.description}
                  meta={on.meta ? 'Completed use Dec 3' : undefined}
                  status={on.status}
                  save={saveFor(on)}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  action={
                    on.action ? (
                      <Button variant="outline" size="sm" className="relative z-10 shrink-0">
                        Give feedback
                      </Button>
                    ) : undefined
                  }
                />
              )}
            </CardRow>

            <CardRow
              title="M: portrait"
              description="For grids: Explore and Home picks, a provider's resources, Related. The image, the title and the tags, then Why this? with Not interested inside it, the provider beside the community rating, a full-width Review resource button, and a footer with Save to list and the status. A long list name is cut short to fit. Under 360px wide the provider and community feedback stack, one above the other, with larger type."
              widths={[
                { label: '360px and wider', className: 'w-90' },
                { label: 'Under 360px: mobile', className: 'w-72' },
              ]}
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Two category chips',
                  prop: 'tags',
                  on: true,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: true },
                {
                  key: 'reason',
                  label: 'Why this?',
                  prop: 'reason',
                  on: true,
                },
                {
                  key: 'menu',
                  label: 'Not interested button (in the reason, or the footer)',
                  prop: 'menu',
                  on: true,
                },
                {
                  key: 'saveIcon',
                  label: 'Save to list icon',
                  prop: 'save="icon"',
                  on: false,
                  excludes: ['saveButton'],
                },
                {
                  key: 'saveButton',
                  label: 'Save to list button',
                  prop: 'save="compact"',
                  on: true,
                  excludes: ['saveIcon'],
                },
                {
                  key: 'status',
                  label: 'Status dropdown',
                  prop: 'status',
                  on: true,
                },
                {
                  key: 'action',
                  label: 'Review resource button (below the provider)',
                  prop: 'action',
                  on: true,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="md"
                  resource={rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  reason={on.reason ? 'Serves communities you serve.' : undefined}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  status={on.status}
                  save={saveFor(on)}
                  action={on.action ? <Button>Review resource</Button> : undefined}
                />
              )}
            </CardRow>

            <CardRow
              title="L: wide"
              description="For search results: All resources on Explore. The image, then the provider, title, tags and published date with a lighter panel of ratings below. The tinted column on the right holds Save to list, the saved-by count and the status. When the resource is marked Completed use, the reviews panel turns dark. The status shows only once the resource is on a list."
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Two category chips',
                  prop: 'tags',
                  on: true,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: true },
                {
                  key: 'savedBy',
                  label: 'Saved-by count',
                  prop: 'savedBy',
                  on: true,
                },
                {
                  key: 'saveFull',
                  label: 'Save to list and status',
                  prop: 'save="full"',
                  on: true,
                },
                {
                  key: 'menu',
                  label: 'Not interested button (bottom of the rail)',
                  prop: 'menu',
                  on: false,
                },
                {
                  key: 'ownRating',
                  label: 'Your review',
                  prop: 'ownRating',
                  on: true,
                },
                {
                  key: 'reviewed',
                  label: 'Already reviewed (otherwise five empty stars)',
                  prop: 'ownRating',
                  on: false,
                },
                {
                  key: 'completed',
                  label: 'Status is Completed use (dark reviews panel)',
                  prop: '',
                  on: false,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="lg"
                  resource={on.completed && completedRow ? completedRow.resource : rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  savedBy={on.savedBy ? savedByCount(data, rated.id) : undefined}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  save={on.saveFull ? 'full' : undefined}
                  ownRating={on.ownRating ? (on.reviewed ? 4 : null) : undefined}
                  reviewPath="/"
                />
              )}
            </CardRow>

            <CardRow
              title="Feature: next to review"
              description="One resource leading a section: Next to review on the Home feedback banner. An image beside the label, title, provider and five stars to rate it. Under 540px wide the image moves above the details."
              widths={[
                { label: '540px and wider', className: 'w-full max-w-xl' },
                { label: 'Under 540px: stacked', className: 'w-80' },
              ]}
              options={[
                { key: 'label', label: 'Label chip', prop: 'label', on: true },
                { key: 'provider', label: 'Provider', prop: 'provider', on: true },
                { key: 'meta', label: 'Note line', prop: 'meta', on: false },
                { key: 'action', label: 'Your rating stars', prop: 'action', on: true },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="feature"
                  resource={rated}
                  to="/"
                  label={on.label ? 'Next to review' : undefined}
                  provider={on.provider ? provider : undefined}
                  meta={on.meta ? 'Completed use Nov 27, 2026' : undefined}
                  action={on.action ? <RateResource giveFeedbackPath="/" size="lg" label="Your rating" /> : undefined}
                />
              )}
            </CardRow>
          </div>
        </Section>

        {pendingRow && (
          <Section
            title="Home: feedback banner"
            description="Next to review is the feature card. The other resources waiting are small cards with Give feedback at the end of the row."
          >
            <div className="grid grid-cols-1 gap-3 rounded-3xl bg-primary p-5 lg:grid-cols-5">
              <NextToReview row={pendingRow} />
              <div className="lg:col-span-2">
                <AlsoWaitingRow row={pendingRow} />
              </div>
            </div>
          </Section>
        )}

        <Section
          title="Save to list"
          description={
            <>
              Three forms of the same control, by how much the list matters on that card. <Code>full</Code> is on the resource page and the
              wide card, <Code>compact</Code> shows the list's name in a card footer, and <Code>icon</Code> is a bookmark button for small
              cards or where the list is secondary.
            </>
          }
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {(['full', 'compact', 'icon'] as const).map((display) => (
              <div key={display} className="flex min-w-0 flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <SubHeading>{display}</SubHeading>
                  <p className="text-sm text-muted-foreground">
                    {display === 'full'
                      ? 'A button, and the status picker once it is saved.'
                      : display === 'compact'
                        ? 'A smaller button, with the list name once saved.'
                        : 'An icon button. A filled bookmark means it is saved.'}
                  </p>
                </div>
                <div className="flex max-w-56 flex-col gap-2 rounded-xl border bg-surface p-4">
                  <SaveToList resourceId={rated.id} resourceName={rated.name} display={display} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Where each size is used"
          description="The rules for each placement. Turning a part on elsewhere means changing this table first."
        >
          <div className="min-w-0 overflow-x-auto rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Placement</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Shows</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PLACEMENTS.map((p) => (
                  <TableRow key={p.place}>
                    <TableCell className="font-medium whitespace-normal">{p.place}</TableCell>
                    <TableCell>{p.size}</TableCell>
                    <TableCell className="whitespace-normal">{p.on}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      </div>
    </MemoryRouter>
  )
}
`,na=`import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ColourTab } from './colour-tab'
import { COMPONENTS } from './component-demos'
import { ComponentBody, ComponentsTab } from './components-tab'
import { LayoutTab } from './layout-tab'
import { ResourceCardsTab } from './resource-cards-tab'
import { TypographyTab } from './typography-tab'

const TABS = [
  { id: 'colour', label: 'Colour', Content: ColourTab },
  { id: 'typography', label: 'Typography', Content: TypographyTab },
  { id: 'layout', label: 'Spacing, radius, elevation', Content: LayoutTab },
  { id: 'components', label: 'Components', Content: ComponentsTab },
  { id: 'resource-cards', label: 'Resource cards', Content: ResourceCardsTab },
]

/** The tab named in the URL hash (#components, or #components/button to jump to one). */
function tabFromHash(): string {
  const [tab] = location.hash.slice(1).split('/')
  if (TABS.some((t) => t.id === tab)) return tab
  return COMPONENTS.some((c) => c.id === tab) ? 'components' : 'colour'
}

export function StyleGuide() {
  const [tab, setTab] = useState(tabFromHash)
  useEffect(() => {
    const onHash = () => setTab(tabFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const choose = (value: string) => {
    setTab(value)
    history.replaceState(null, '', \`#\${value}\`)
    window.scrollTo({ top: 0 })
  }
  return (
    <Tabs value={tab} onValueChange={choose} className="min-h-screen gap-0">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-3 px-4 pt-5 md:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">The Link: style guide</h1>
            <a href="./" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
              Open the prototype
            </a>
          </div>
          <TabsList variant="line" className="-mb-px flex-wrap justify-start gap-x-1 gap-y-2 pb-1 group-data-horizontal/tabs:h-auto">
            {TABS.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="flex-none">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </header>
      {TABS.map((t) => (
        <TabsContent key={t.id} value={t.id} className="mx-auto w-full min-w-0 max-w-screen-2xl px-4 py-8 md:px-8">
          <t.Content />
        </TabsContent>
      ))}
    </Tabs>
  )
}

/** What a device frame or overlay preview loads: one component, nothing else. */
export function FrameView({ id, open }: { id: string; open: boolean }) {
  const entry = COMPONENTS.find((c) => c.id === id)
  if (!entry) return <p className="p-4 text-sm">Unknown component: {id}</p>
  if (open && entry.Open) return <entry.Open />
  return (
    <div className="p-4">
      <ComponentBody entry={entry} />
    </div>
  )
}
`,ra=`import { useRef } from 'react'
import { Badge } from '@/components/ui/badge'
import { Code, Section, useMeasured } from './parts'
import { fontTokens, utilityUsage } from './source'

const SAMPLE = 'Find, save and share community health resources'

/**
 * The type styles the prototype uses, with the class names as they appear in the code.
 * \`phone\` and \`web\` are written out in full so the stylesheet has both; they differ
 * only where the code uses a breakpoint prefix (\`lg:text-3xl\`, \`md:text-sm\`).
 */
const ROLES: { name: string; usage: string; code: string; phone: string; web?: string }[] = [
  {
    name: 'Page title',
    usage: 'The h1 on every screen (PageHeader, resource and profile pages).',
    code: 'font-heading text-2xl font-semibold tracking-tight lg:text-3xl',
    phone: 'font-heading text-2xl font-semibold tracking-tight',
    web: 'font-heading text-3xl font-semibold tracking-tight',
  },
  {
    name: 'Page section title',
    usage: 'Headings that divide a long page into sections, below a rule (My Resources).',
    code: 'font-heading text-2xl font-semibold tracking-tight',
    phone: 'font-heading text-2xl font-semibold tracking-tight',
  },
  {
    name: 'Panel title',
    usage: 'The name of what is selected in a section, above its card: a list, a review view, a status.',
    code: 'font-heading text-xl font-semibold tracking-tight',
    phone: 'font-heading text-xl font-semibold tracking-tight',
  },
  { name: 'Section title', usage: 'Card and section headings (h2).', code: 'font-heading text-lg font-semibold', phone: 'font-heading text-lg font-semibold' },
  { name: 'Card title', usage: 'shadcn CardTitle default: resource card names.', code: 'font-heading text-base leading-snug font-medium', phone: 'font-heading text-base leading-snug font-medium' },
  { name: 'Body', usage: 'Default text inside cards, lists and menus.', code: 'text-sm', phone: 'text-sm' },
  { name: 'Lead text', usage: 'A resource’s description and quoted feedback on its page.', code: 'text-base leading-relaxed', phone: 'text-base leading-relaxed' },
  { name: 'Long-form body', usage: 'Descriptions and paragraphs of feedback.', code: 'text-sm leading-relaxed', phone: 'text-sm leading-relaxed' },
  { name: 'Emphasis', usage: 'Names and labels in lists; buttons and nav links.', code: 'text-sm font-medium', phone: 'text-sm font-medium' },
  { name: 'Secondary text', usage: 'Supporting details, counts, empty-state copy.', code: 'text-sm text-muted-foreground', phone: 'text-sm text-muted-foreground' },
  { name: 'Caption', usage: 'Dates, meta lines, helper text.', code: 'text-xs text-muted-foreground', phone: 'text-xs text-muted-foreground' },
  { name: 'Field label', usage: 'Labels above values in detail lists.', code: 'text-xs font-medium text-muted-foreground', phone: 'text-xs font-medium text-muted-foreground' },
  { name: 'Badge', usage: 'Categories, tags and status chips.', code: 'text-xs font-medium', phone: 'text-xs font-medium' },
  {
    name: 'Form input',
    usage: 'Text typed into inputs and the search field. 16px on phones stops iOS zooming in.',
    code: 'text-base md:text-sm',
    phone: 'text-base',
    web: 'text-sm',
  },
]

const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'] as const
const sizeUsage = utilityUsage(/\\btext-(xs|sm|base|lg|xl|[2-9]xl)\\b/g)
const weightUsage = utilityUsage(/\\bfont-(thin|light|normal|medium|semibold|bold|extrabold)\\b/g)
const WEIGHT_CLASS: Record<string, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}
const SIZE_CLASS: Record<(typeof SIZES)[number], string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
}

const px = (value: string) => \`\${Math.round(parseFloat(value) * 100) / 100}px\`

interface Metrics {
  family: string
  size: string
  weight: string
  lineHeight: string
  tracking: string
}

function useMetrics(ref: React.RefObject<HTMLElement | null>): Metrics | undefined {
  return useMeasured(() => {
    if (!ref.current) return undefined
    const s = getComputedStyle(ref.current)
    return {
      family: s.fontFamily.split(',')[0].replace(/['"]/g, ''),
      size: px(s.fontSize),
      weight: s.fontWeight,
      lineHeight: s.lineHeight === 'normal' ? 'normal' : px(s.lineHeight),
      tracking: s.letterSpacing === 'normal' ? '0' : s.letterSpacing,
    }
  })
}

function MetricsLine({ m }: { m?: Metrics }) {
  if (!m) return null
  return (
    <span className="font-mono text-xs text-muted-foreground">
      {m.size} / {m.lineHeight} · weight {m.weight} · tracking {m.tracking} · {m.family}
    </span>
  )
}

function Specimen({ className, label }: { className: string; label?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const m = useMetrics(ref)
  return (
    <div className="flex min-w-0 flex-col gap-1">
      {label && <Badge variant="outline">{label}</Badge>}
      <p ref={ref} className={className}>
        {SAMPLE}
      </p>
      <MetricsLine m={m} />
    </div>
  )
}

export function TypographyTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Typefaces" description="Font tokens from the @theme block of the stylesheet.">
        <div className="flex flex-col gap-2">
          {fontTokens.map((f) => (
            <p key={f.name} className="text-sm">
              <Code>--{f.name}</Code> <span className="text-muted-foreground">{f.value}</span>
            </p>
          ))}
          <p className="font-heading text-3xl font-semibold tracking-tight">Poppins and Inter Aa Bb Cc 0123456789</p>
        </div>
      </Section>

      <Section
        title="Type styles"
        description="Each style as the prototype uses it, at its real size, weight and line height. Where phone and web differ, both are shown: phone is below 768px for inputs (md) and below 1024px for page titles (lg)."
      >
        <div className="flex flex-col divide-y rounded-xl border">
          {ROLES.map((r) => (
            <div key={r.name} className="grid gap-4 p-4 lg:grid-cols-12">
              <div className="flex flex-col gap-1 lg:col-span-4">
                <span className="text-sm font-medium">{r.name}</span>
                <span className="text-sm text-muted-foreground">{r.usage}</span>
                <Code className="w-fit">{r.code}</Code>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {r.web ? (
                  <>
                    <Specimen className={r.phone} label="Phone" />
                    <Specimen className={r.web} label="Web" />
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <Specimen className={r.phone} label="Phone and web" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Size scale" description="Tailwind's text sizes. The count is how often each appears in the app's class names.">
        <div className="flex flex-col gap-4">
          {SIZES.filter((s) => sizeUsage.has(s)).map((s) => (
            <div key={s} className="grid items-baseline gap-2 sm:grid-cols-12">
              <div className="flex gap-2 sm:col-span-3">
                <Code>text-{s}</Code>
                <span className="text-xs text-muted-foreground">used {sizeUsage.get(s)}×</span>
              </div>
              <div className="sm:col-span-9">
                <Specimen className={SIZE_CLASS[s]} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Weights" description="Font weights used in the app.">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-muted-foreground">Weight · class · uses</p>
          {Object.keys(WEIGHT_CLASS)
            .filter((w) => weightUsage.has(w))
            .map((w) => (
              <div key={w} className="flex flex-wrap items-baseline gap-3">
                <span className={\`\${WEIGHT_CLASS[w]} text-lg\`}>The Link</span>
                <Code>{WEIGHT_CLASS[w]}</Code>
                <span className="text-xs text-muted-foreground">used {weightUsage.get(w)}×</span>
              </div>
            ))}
        </div>
      </Section>
    </div>
  )
}
`,ia=`/// <reference types="vite/client" />
`,aa=`@import "tailwindcss";
@import "tw-animate-css";
@import "./components/ui/shadcn.css";
@import "@fontsource-variable/inter";
@import "@fontsource/poppins/500.css";
@import "@fontsource/poppins/600.css";
@import "@fontsource/poppins/700.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
    /* The app's page content width (user decision: 1280px, matching the home feed mockup). */
    --container-page: 80rem;
    /* Poppins for headings and Inter for text (user decision). */
    --font-heading: 'Poppins', 'Avenir Next', system-ui, sans-serif;
    --font-sans: 'Inter Variable', system-ui, sans-serif;
    --color-surface: var(--surface);
    --shadow-tile: 0 1px 2px oklch(0 0 0 / 6%), 0 10px 30px -12px oklch(0 0 0 / 18%);
    --color-chart-5: var(--chart-5);
    --color-chart-4: var(--chart-4);
    --color-chart-3: var(--chart-3);
    --color-chart-2: var(--chart-2);
    --color-chart-1: var(--chart-1);
    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-accent-foreground: var(--accent-foreground);
    --color-accent: var(--accent);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-secondary: var(--secondary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary: var(--primary);
    --color-popover-foreground: var(--popover-foreground);
    --color-popover: var(--popover);
    --color-card-foreground: var(--card-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-background: var(--background);
    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);
    --radius-2xl: calc(var(--radius) * 1.8);
    --radius-3xl: calc(var(--radius) * 2.2);
    --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
    --background: oklch(1 0 0);
    --foreground: oklch(0.145 0 0);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.145 0 0);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.145 0 0);
    --primary: oklch(0.205 0 0);
    --primary-foreground: oklch(0.985 0 0);
    --secondary: oklch(0.97 0 0);
    --secondary-foreground: oklch(0.205 0 0);
    --muted: oklch(0.97 0 0);
    --muted-foreground: oklch(0.556 0 0);
    --accent: oklch(0.97 0 0);
    --accent-foreground: oklch(0.205 0 0);
    --destructive: oklch(0.577 0.245 27.325);
    --border: oklch(0.922 0 0);
    --input: oklch(0.922 0 0);
    --ring: oklch(0.708 0 0);
    --chart-1: oklch(0.87 0 0);
    --chart-2: oklch(0.556 0 0);
    --chart-3: oklch(0.439 0 0);
    --chart-4: oklch(0.371 0 0);
    --chart-5: oklch(0.269 0 0);
    --radius: 0.625rem;
    /* The page background behind the white tiles (user decision). */
    --surface: oklch(0.955 0 0);
}

.dark {
    --background: oklch(0.145 0 0);
    --foreground: oklch(0.985 0 0);
    --card: oklch(0.205 0 0);
    --card-foreground: oklch(0.985 0 0);
    --popover: oklch(0.205 0 0);
    --popover-foreground: oklch(0.985 0 0);
    --primary: oklch(0.922 0 0);
    --primary-foreground: oklch(0.205 0 0);
    --secondary: oklch(0.269 0 0);
    --secondary-foreground: oklch(0.985 0 0);
    --muted: oklch(0.269 0 0);
    --muted-foreground: oklch(0.708 0 0);
    --accent: oklch(0.269 0 0);
    --accent-foreground: oklch(0.985 0 0);
    --destructive: oklch(0.704 0.191 22.216);
    --border: oklch(1 0 0 / 10%);
    --input: oklch(1 0 0 / 15%);
    --ring: oklch(0.556 0 0);
    --chart-1: oklch(0.87 0 0);
    --chart-2: oklch(0.556 0 0);
    --chart-3: oklch(0.439 0 0);
    --chart-4: oklch(0.371 0 0);
    --chart-5: oklch(0.269 0 0);
    --surface: oklch(0.145 0 0);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
    }
  body {
    @apply bg-surface text-foreground;
    }
  html {
    @apply font-sans;
    }
}
/*
 * View transitions (Help me find a resource): only the match cards move, as the top three
 * reorder. The page itself doesn't cross-fade, and nothing moves for reduced motion.
 */
.find-match {
  /* Each card is its own transition group, named by the browser (no per-card names needed). */
  view-transition-name: match-element;
}
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
}
::view-transition-group(*) {
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}

/*
 * Explore's Saved searches button, when results from Help me find a resource end: two soft
 * pulses show where the search went (user decision). Reduced motion keeps the glow, without
 * the scale.
 */
.find-nudge {
  animation: find-nudge 1000ms cubic-bezier(0.16, 1, 0.3, 1) 250ms 2 both;
}
@keyframes find-nudge {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 50%, transparent);
  }
  40% {
    transform: scale(1.06);
    box-shadow: 0 0 0 4px color-mix(in oklab, var(--primary) 45%, transparent);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 10px color-mix(in oklab, var(--primary) 0%, transparent);
  }
}
@media (prefers-reduced-motion: reduce) {
  .find-nudge {
    animation-name: find-nudge-still;
  }
  @keyframes find-nudge-still {
    0% {
      box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 50%, transparent);
    }
    100% {
      box-shadow: 0 0 0 10px color-mix(in oklab, var(--primary) 0%, transparent);
    }
  }
}
`,U=Object.fromEntries(Object.entries(Object.assign({"/src/App.tsx":Sn,"/src/app/navigation.ts":Cn,"/src/app/paths.ts":wn,"/src/app/router.tsx":Tn,"/src/app/screen-crumbs.ts":En,"/src/app/screen-params.ts":Dn,"/src/app/sitemap.ts":On,"/src/app/visit-history.ts":kn,"/src/components/explore/audience-tiles.tsx":An,"/src/components/explore/choice-tiles.tsx":jn,"/src/components/explore/explore-picks.tsx":Mn,"/src/components/explore/explore-sidebar.tsx":Nn,"/src/components/explore/goal-tiles.tsx":Pn,"/src/components/explore/not-interested-menu.tsx":Fn,"/src/components/explore/type-tiles.tsx":In,"/src/components/filters/filter-chips.tsx":Ln,"/src/components/filters/filter-group.tsx":Rn,"/src/components/filters/filters-layout.tsx":zn,"/src/components/find/answer-option.tsx":Bn,"/src/components/find/find-dialogs.tsx":Vn,"/src/components/find/find-prompt.tsx":Hn,"/src/components/find/match-card.tsx":Un,"/src/components/flow/flow-progress.tsx":Wn,"/src/components/flow/flow-question.tsx":Gn,"/src/components/flow/flow-textarea.tsx":Kn,"/src/components/home/currently-using.tsx":qn,"/src/components/home/feedback-highlight.tsx":Jn,"/src/components/home/home-hero.tsx":Yn,"/src/components/home/pending-banner.tsx":Xn,"/src/components/home/picks.tsx":Zn,"/src/components/home/tile-heading.tsx":Qn,"/src/components/home/update-type-filter.tsx":$n,"/src/components/home/updates-feed.tsx":er,"/src/components/layout/app-shell.tsx":tr,"/src/components/layout/back-link.tsx":nr,"/src/components/layout/org-avatar.tsx":rr,"/src/components/layout/page-header.tsx":ir,"/src/components/layout/profile-menu.tsx":ar,"/src/components/layout/screen-links.tsx":or,"/src/components/layout/search-field.tsx":sr,"/src/components/layout/top-nav.tsx":cr,"/src/components/my-resources/list-name-dialog.tsx":lr,"/src/components/my-resources/list-panel.tsx":ur,"/src/components/my-resources/my-lists.tsx":dr,"/src/components/my-resources/my-reviews.tsx":fr,"/src/components/my-resources/rating-summary.tsx":pr,"/src/components/my-resources/saved-resource-actions.tsx":mr,"/src/components/my-resources/saved-resource-card.tsx":hr,"/src/components/my-resources/saved-resources-table.tsx":gr,"/src/components/my-resources/side-menu.tsx":_r,"/src/components/my-resources/status-overview.tsx":vr,"/src/components/my-resources/status-select.tsx":yr,"/src/components/network/network-sidebar.tsx":br,"/src/components/network/org-card.tsx":xr,"/src/components/network/org-result.tsx":Sr,"/src/components/network/organizations-view.tsx":Cr,"/src/components/network/recommended-orgs.tsx":wr,"/src/components/organization/activity-feed.tsx":Tr,"/src/components/organization/link-button.tsx":Er,"/src/components/organization/links-card.tsx":Dr,"/src/components/organization/org-avatar-link.tsx":Or,"/src/components/organization/org-details-card.tsx":kr,"/src/components/organization/org-profile-header.tsx":Ar,"/src/components/organization/org-resources-card.tsx":jr,"/src/components/organization/provider-details-card.tsx":Mr,"/src/components/organization/provider-stats-card.tsx":Nr,"/src/components/resource/about-provider.tsx":Pr,"/src/components/resource/category-icon.tsx":Fr,"/src/components/resource/community-feedback.tsx":Ir,"/src/components/resource/detail-list.tsx":Lr,"/src/components/resource/feedback-entry.tsx":Rr,"/src/components/resource/next-step.tsx":zr,"/src/components/resource/org-stack.tsx":Br,"/src/components/resource/rate-resource.tsx":Vr,"/src/components/resource/resource-card.tsx":Hr,"/src/components/resource/resource-fit.tsx":Ur,"/src/components/resource/resource-icons.ts":Wr,"/src/components/resource/resource-image.tsx":Gr,"/src/components/resource/save-to-list.tsx":Kr,"/src/components/resource/star-rating.tsx":qr,"/src/components/resource/update-entry.tsx":Jr,"/src/components/ui/accordion.tsx":Yr,"/src/components/ui/alert-dialog.tsx":Xr,"/src/components/ui/alert.tsx":Zr,"/src/components/ui/avatar.tsx":Qr,"/src/components/ui/badge.tsx":$r,"/src/components/ui/button.tsx":ei,"/src/components/ui/card.tsx":ti,"/src/components/ui/checkbox.tsx":ni,"/src/components/ui/dialog.tsx":ri,"/src/components/ui/dropdown-menu.tsx":ii,"/src/components/ui/empty.tsx":ai,"/src/components/ui/input-group.tsx":oi,"/src/components/ui/input.tsx":si,"/src/components/ui/item.tsx":ci,"/src/components/ui/label.tsx":li,"/src/components/ui/navigation-menu.tsx":ui,"/src/components/ui/select.tsx":di,"/src/components/ui/separator.tsx":fi,"/src/components/ui/sheet.tsx":pi,"/src/components/ui/sonner.tsx":mi,"/src/components/ui/table.tsx":hi,"/src/components/ui/tabs.tsx":gi,"/src/components/ui/textarea.tsx":_i,"/src/components/ui/tooltip.tsx":vi,"/src/data/csv.ts":yi,"/src/data/seed.ts":bi,"/src/domain/explore.ts":xi,"/src/domain/feedback-flow.ts":Si,"/src/domain/guided-search.ts":Ci,"/src/domain/home.ts":wi,"/src/domain/network.ts":Ti,"/src/domain/selectors.ts":Ei,"/src/domain/types.ts":Di,"/src/domain/workflow.ts":Oi,"/src/lib/format.ts":ki,"/src/lib/toggle.ts":Ai,"/src/lib/utils.ts":ji,"/src/main.tsx":Mi,"/src/pages/explore-page.tsx":Ni,"/src/pages/feedback-page.tsx":Pi,"/src/pages/find-page.tsx":Fi,"/src/pages/home-page.tsx":Ii,"/src/pages/my-resources-page.tsx":Li,"/src/pages/network-page.tsx":Ri,"/src/pages/org-resources-page.tsx":zi,"/src/pages/organization-page.tsx":Bi,"/src/pages/placeholder-page.tsx":Vi,"/src/pages/provider-profile-page.tsx":Hi,"/src/pages/resource-page.tsx":Ui,"/src/pages/resources-page.tsx":Wi,"/src/pages/screen-page.tsx":Gi,"/src/store/demo-store.ts":Ki,"/src/style-guide/color.ts":qi,"/src/style-guide/colour-tab.tsx":Ji,"/src/style-guide/component-demos.tsx":Yi,"/src/style-guide/components-tab.tsx":Xi,"/src/style-guide/forced-states.ts":Zi,"/src/style-guide/layout-tab.tsx":Qi,"/src/style-guide/main.tsx":$i,"/src/style-guide/parts.tsx":ea,"/src/style-guide/resource-cards-tab.tsx":ta,"/src/style-guide/style-guide.tsx":na,"/src/style-guide/typography-tab.tsx":ra,"/src/vite-env.d.ts":ia})).filter(([e])=>!e.startsWith(`/src/style-guide/`)).map(([e,t])=>[e.slice(1),t])),oa=`src/index.css`;function sa(e,t){let n=e.indexOf(`${t} {`);if(n<0)return``;let r=e.indexOf(`{`,n),i=0;for(let t=r;t<e.length;t++)if(e[t]===`{`)i++;else if(e[t]===`}`&&--i===0)return e.slice(r+1,t);return``}function ca(e){return[...e.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(e=>({name:e[1],value:e[2].trim()}))}var la=ca(sa(aa,`:root`)),ua=ca(sa(aa,`@theme inline`)),da=la.filter(e=>/^(oklch|oklab|lab|lch|rgb|hsl|#)/.test(e.value)),fa=aa.includes(`.dark {`),pa=[...la.filter(e=>e.name===`radius`),...ua.filter(e=>e.name.startsWith(`radius-`))],ma=ua.filter(e=>e.name.startsWith(`font-`));function W(e,t,n=0){let r=e.indexOf(`variants: {`,n);if(r<0)return[];let i=e.slice(r).search(RegExp(`\\b${t}:\\s*\\{`));return i<0?[]:ha(e,e.indexOf(`{`,r+i))}function ha(e,t){let n=[],r=0;for(let i=t;i<e.length;i++){let t=e[i];if(t===`"`||t===`'`||t==="`"){let a=i+1;for(;a<e.length&&(e[a]!==t||e[a-1]===`\\`);)a++;r===1&&/^\s*:/.test(e.slice(a+1,a+4))&&n.push(e.slice(i+1,a)),i=a}else if(t===`{`)r++;else if(t===`}`&&--r===0)break;else if(r===1&&/[A-Za-z_$]/.test(t)&&/[{,\s]/.test(e[i-1])){let t=/^([\w$]+)\s*:/.exec(e.slice(i,i+40));t&&(n.push(t[1]),i+=t[1].length-1)}}return n}function G(e){return U[`src/components/ui/${e}.tsx`]??``}function ga(e){return Object.entries(U).filter(([t,n])=>!t.startsWith(`src/components/ui/`)&&n.includes(`@/components/ui/${e}'`)).map(([e])=>e.replace(/^src\//,``)).sort()}function K(e){let t=new Map;for(let n of Object.values(U))for(let r of n.matchAll(e)){let e=r[1]??``;t.set(e,(t.get(e)??0)+1)}return t}var _a=da.map(e=>e.name),va=e=>_a.includes(e),ya=e=>e===`background`?`foreground`:`${e}-foreground`,ba=_a.filter(e=>!e.endsWith(`foreground`)).map(e=>({base:e,foreground:va(ya(e))?ya(e):void 0})),xa=[{title:`Surfaces`,description:`Page, card and popover backgrounds, each with its text colour.`,match:e=>[`background`,`card`,`popover`].includes(e)},{title:`Actions and emphasis`,description:`Buttons, badges, selected and muted areas.`,match:e=>[`primary`,`secondary`,`muted`,`accent`,`destructive`].includes(e)},{title:`Lines and focus`,description:`Borders, input outlines and the focus ring.`,match:e=>[`border`,`input`,`ring`].includes(e)},{title:`Charts`,description:`Defined by the theme. No charts in the prototype yet.`,match:e=>e.startsWith(`chart-`)}],Sa=xa.map(e=>({...e,families:ba.filter(t=>e.match(t.base))})),Ca=ba.filter(e=>!xa.some(t=>t.match(e.base)));Ca.length&&Sa.push({title:`Other`,description:`Tokens not yet placed in a group.`,match:()=>!1,families:Ca});var wa=[...ba.filter(e=>e.foreground).map(e=>({fg:e.foreground,bg:e.base,kind:`text`,note:`Text on ${e.base}`})),{fg:`muted-foreground`,bg:`background`,kind:`text`,note:`Secondary text on the page`},{fg:`muted-foreground`,bg:`card`,kind:`text`,note:`Secondary text in cards`},{fg:`foreground`,bg:`muted`,kind:`text`,note:`Text in muted panels`},{fg:`destructive`,bg:`background`,kind:`text`,note:`Error messages`},{fg:`primary`,bg:`background`,kind:`text`,note:`Links`},{fg:`ring`,bg:`background`,kind:`non-text`,note:`Focus ring (needs 3:1)`},{fg:`input`,bg:`background`,kind:`non-text`,note:`Input outline (needs 3:1 to identify a field)`},{fg:`border`,bg:`background`,kind:`non-text`,note:`Decorative dividers (no minimum)`}].filter(e=>va(e.fg)&&va(e.bg)),Ta=K(/\b(?:bg|text|border|ring|fill|stroke|outline|decoration|from|to|via)-([a-z]+(?:-[a-z0-9]+)*)(?:\/\d+)?\b/g),Ea=e=>Ta.get(e)??0;function Da(e,t){return t===`non-text`?e>=3?{label:`3:1 pass`,pass:!0}:{label:`Under 3:1`,pass:!1}:e>=7?{label:`AAA`,pass:!0}:e>=4.5?{label:`AA`,pass:!0}:e>=3?{label:`AA large only`,pass:!1}:{label:`Fail`,pass:!1}}function Oa(){return L(()=>Object.fromEntries(_a.map(e=>[e,cn(sn(e))])))}function ka(){let e=Oa();return(0,N.jsxs)(`div`,{className:`flex flex-col gap-12`,children:[(0,N.jsxs)(`p`,{className:`max-w-3xl text-sm text-muted-foreground`,children:[`Every colour token in `,(0,N.jsx)(B,{children:oa}),`, read from the stylesheet the prototype loads. Values and contrast ratios are measured live in the browser, so a change to the theme shows here straight away. The theme has no separate primitive palette yet: each token holds its own value.`,fa&&` The stylesheet also defines dark values; the prototype doesn’t use dark mode, so they aren’t shown.`]}),Sa.filter(e=>e.families.length).map(t=>(0,N.jsx)(R,{title:t.title,description:t.description,children:(0,N.jsx)(`div`,{className:`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`,children:t.families.map(t=>(0,N.jsx)(Na,{base:t.base,foreground:t.foreground,rgba:e},t.base))})},t.title)),(0,N.jsx)(R,{title:`Contrast`,description:`WCAG 2 contrast for each text and background pairing, measured from the live tokens. Body text needs 4.5:1 (AA); large text (18px, or 14px bold) and non-text parts like focus rings need 3:1.`,children:(0,N.jsx)(`div`,{className:`overflow-x-auto rounded-xl border`,children:(0,N.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,N.jsx)(`thead`,{className:`bg-muted/50 text-xs text-muted-foreground`,children:(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Sample`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Foreground`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Background`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Used for`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Ratio`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Result`})]})}),(0,N.jsx)(`tbody`,{children:wa.map(t=>{let n=e?fn(e[t.fg],e[t.bg]):void 0,r=n===void 0?void 0:Da(n,t.kind);return(0,N.jsxs)(`tr`,{className:`border-t`,children:[(0,N.jsx)(`td`,{className:`px-3 py-2`,children:(0,N.jsx)(Ma,{fg:t.fg,bg:t.bg,kind:t.kind})}),(0,N.jsx)(`td`,{className:`px-3 py-2`,children:(0,N.jsx)(B,{children:t.fg})}),(0,N.jsx)(`td`,{className:`px-3 py-2`,children:(0,N.jsx)(B,{children:t.bg})}),(0,N.jsx)(`td`,{className:`px-3 py-2 text-muted-foreground`,children:t.note}),(0,N.jsxs)(`td`,{className:`px-3 py-2 font-medium tabular-nums`,children:[n?.toFixed(2),`:1`]}),(0,N.jsx)(`td`,{className:`px-3 py-2`,children:r&&(0,N.jsx)(E,{variant:r.pass?`secondary`:`destructive`,className:`whitespace-nowrap`,children:r.label})})]},`${t.fg}/${t.bg}`)})})]})})})]})}var Aa=e=>({background:`var(--${e})`}),ja=e=>({color:`var(--${e})`});function Ma({fg:e,bg:t,kind:n}){return(0,N.jsx)(`div`,{className:`flex h-10 w-24 items-center justify-center rounded-md ring-1 ring-foreground/10`,style:Aa(t),children:n===`non-text`?(0,N.jsx)(`span`,{className:`h-5 w-14 rounded-sm border-2 border-current`,style:ja(e)}):(0,N.jsx)(`span`,{className:`text-base font-medium`,style:ja(e),children:`Aa text`})})}function Na({base:e,foreground:t,rgba:n}){let r=t?[e,t]:[e],i=n&&t?fn(n[t],n[e]):void 0;return(0,N.jsxs)(Ct,{className:`gap-0 py-0`,children:[(0,N.jsx)(`div`,{className:`flex h-24 items-end justify-between border-b p-3`,style:Aa(e),children:t&&(0,N.jsxs)(`span`,{className:`text-sm font-medium`,style:ja(t),children:[`Aa `,i!==void 0&&`${i.toFixed(1)}:1`]})}),(0,N.jsx)(He,{className:`flex flex-col gap-3 py-3`,children:r.map(e=>{let t=da.find(t=>t.name===e).value;return(0,N.jsxs)(`div`,{className:`flex items-start gap-2`,children:[(0,N.jsx)(`span`,{className:`mt-0.5 size-4 shrink-0 rounded-sm ring-1 ring-foreground/10`,style:Aa(e)}),(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-0.5`,children:[(0,N.jsxs)(`span`,{className:`text-sm font-medium`,children:[`--`,e]}),(0,N.jsx)(`span`,{className:`font-mono text-xs text-muted-foreground`,children:n?ln(n[e]):`…`}),(0,N.jsx)(`span`,{className:`font-mono text-xs break-all text-muted-foreground`,children:t}),(0,N.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[`Classes: `,(0,N.jsxs)(B,{children:[`bg-`,e]}),` `,(0,N.jsxs)(B,{children:[`text-`,e]}),` · used `,Ea(e),`×`]})]})]},e)})})]})}function Pa(e,t){let n=RegExp(`${t}\\?:\\s*([^\\n]+)`).exec(G(e));return n?[...n[1].matchAll(/"([\w-]+)"/g)].map(e=>e[1]):[]}function q({title:e,children:t}){return(0,N.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,N.jsx)(z,{children:e}),(0,N.jsx)(`div`,{className:`min-w-0 rounded-xl border p-4`,children:t})]})}var J=()=>{},Y=e=>e.preventDefault(),Fa=W(G(`button`),`variant`),Ia=W(G(`button`),`size`);function La(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Variants × sizes`,children:(0,N.jsx)(bn,{rows:Fa,columns:Ia,render:(e,t)=>(0,N.jsx)(T,{variant:e,size:t,"aria-label":t.startsWith(`icon`)?`Add`:void 0,children:t.startsWith(`icon`)?(0,N.jsx)(St,{}):`Button`})})}),(0,N.jsx)(q,{title:`With an icon`,children:(0,N.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:Fa.map(e=>(0,N.jsxs)(T,{variant:e,children:[(0,N.jsx)(qe,{"data-icon":`inline-start`}),` Save to list`]},e))})}),(0,N.jsx)(q,{title:`States`,children:(0,N.jsx)(V,{rows:Fa,states:[`live`,`default`,`hover`,`focus`,`pressed`,`disabled`],render:(e,{disabled:t})=>(0,N.jsx)(T,{variant:e,disabled:t,children:`Button`})})})]})}var Ra=W(G(`badge`),`variant`);function za(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Variants`,children:(0,N.jsx)(bn,{rows:[`badge`],columns:Ra,render:(e,t)=>(0,N.jsx)(E,{variant:t,children:`Housing`})})}),(0,N.jsx)(q,{title:`States (only when the badge is a link)`,children:(0,N.jsx)(V,{rows:Ra,states:[`live`,`default`,`hover`,`focus`],render:e=>(0,N.jsx)(E,{asChild:!0,variant:e,children:(0,N.jsx)(`a`,{href:`#badge`,onClick:Y,children:`Housing`})})})})]})}var Ba=Pa(`avatar`,`size`);function Va(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Sizes (initials fallback; no logo image)`,children:(0,N.jsx)(`div`,{className:`flex items-end gap-6`,children:Ba.map(e=>(0,N.jsx)(H,{label:e,children:(0,N.jsx)(j,{size:e,children:(0,N.jsx)(C,{children:`PU`})})},e))})}),(0,N.jsx)(q,{title:`Organizations (as the app styles them: square corners)`,children:(0,N.jsxs)(`div`,{className:`flex items-end gap-6`,children:[(0,N.jsx)(H,{label:`rounded-md`,children:(0,N.jsx)(j,{className:`size-10 rounded-md after:rounded-md`,children:(0,N.jsx)(C,{className:`rounded-md text-xs`,children:`PU`})})}),(0,N.jsx)(H,{label:`AvatarGroup + count`,children:(0,N.jsxs)(l,{children:[[`PU`,`NW`,`HF`].map(e=>(0,N.jsx)(j,{className:`size-9 rounded-md after:rounded-md`,children:(0,N.jsx)(C,{className:`rounded-md text-xs`,children:e})},e)),(0,N.jsx)(s,{className:`size-9 rounded-md text-xs`,children:`+6`})]})})]})})]})}var Ha=Pa(`card`,`size`);function Ua(){return(0,N.jsx)(q,{title:`Sizes`,children:(0,N.jsx)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:Ha.map(e=>(0,N.jsx)(H,{label:`size="${e}"`,children:(0,N.jsxs)(Ct,{size:e,className:`w-full`,children:[(0,N.jsxs)(Je,{children:[(0,N.jsx)(Ge,{children:`Organization details`}),(0,N.jsx)(ut,{children:`Who they serve and how to reach them.`}),(0,N.jsx)(Le,{children:(0,N.jsx)(T,{variant:`outline`,size:`sm`,children:`Edit`})})]}),(0,N.jsx)(He,{children:`Card content: detail lists, rows and text.`}),(0,N.jsx)(at,{children:(0,N.jsx)(T,{size:`sm`,children:`Save`})})]})},e))})})}var Wa=W(G(`tabs`),`variant`);function Ga(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Variants`,children:(0,N.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:Wa.map(e=>(0,N.jsx)(H,{label:e,children:(0,N.jsxs)(Xe,{defaultValue:`about`,children:[(0,N.jsxs)(y,{variant:e,children:[(0,N.jsx)(x,{value:`about`,children:`About`}),(0,N.jsx)(x,{value:`feedback`,children:`Feedback`}),(0,N.jsx)(x,{value:`updates`,children:`Updates`})]}),(0,N.jsx)(v,{value:`about`,className:`pt-2 text-sm text-muted-foreground`,children:`About this resource…`}),(0,N.jsx)(v,{value:`feedback`,className:`pt-2 text-sm text-muted-foreground`,children:`Feedback…`}),(0,N.jsx)(v,{value:`updates`,className:`pt-2 text-sm text-muted-foreground`,children:`Updates…`})]})},e))})}),(0,N.jsx)(q,{title:`Trigger states`,children:(0,N.jsx)(V,{rows:Wa,states:[`default`,`hover`,`focus`,`selected`,`disabled`],render:(e,{selected:t,disabled:n})=>(0,N.jsx)(Xe,{value:t?`tab`:`other`,children:(0,N.jsx)(y,{variant:e,children:(0,N.jsx)(x,{value:`tab`,disabled:n,children:`Feedback`})})})})})]})}var Ka=W(G(`item`),`variant`),qa=W(G(`item`),`size`);function Ja({variant:e,size:t,link:n}){let r=(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Be,{variant:`icon`,children:(0,N.jsx)(qe,{})}),(0,N.jsxs)($e,{children:[(0,N.jsx)(lt,{children:`Saved Local Campaign Coaching`}),(0,N.jsx)(xt,{children:`Oct 6, 2026 · Language access list`})]}),(0,N.jsx)(Fe,{children:(0,N.jsx)(Ve,{className:`size-4 text-muted-foreground`})})]});return n?(0,N.jsx)(gt,{variant:e,size:t,asChild:!0,children:(0,N.jsx)(`a`,{href:`#item`,onClick:Y,children:r})}):(0,N.jsx)(gt,{variant:e,size:t,children:r})}function Ya(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Variants × sizes`,children:(0,N.jsx)(`div`,{className:`grid gap-4 lg:grid-cols-3`,children:Ka.flatMap(e=>qa.map(t=>(0,N.jsx)(H,{label:`${e} · ${t}`,children:(0,N.jsx)(Ja,{variant:e,size:t})},`${e}-${t}`)))})}),(0,N.jsx)(q,{title:`States (rows that are links)`,children:(0,N.jsx)(V,{rows:[`outline`],states:[`live`,`default`,`hover`,`focus`],render:e=>(0,N.jsx)(`div`,{className:`w-80`,children:(0,N.jsx)(Ja,{variant:e,link:!0})})})})]})}function Xa(){return(0,N.jsx)(q,{title:`As used in the app (dashed border, icon)`,children:(0,N.jsx)(u,{className:`border border-dashed`,children:(0,N.jsxs)(he,{children:[(0,N.jsx)(Nt,{variant:`icon`,children:(0,N.jsx)(It,{})}),(0,N.jsx)(r,{children:`No feedback yet`}),(0,N.jsx)(se,{children:`When organizations share feedback on this resource, it shows here.`})]})})})}var Za=[`live`,`default`,`filled`,`hover`,`focus`,`disabled`,`error`];function Qa(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`With a label`,children:(0,N.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-2`,children:[(0,N.jsx)(w,{htmlFor:`sg-list-name`,children:`List name`}),(0,N.jsx)(S,{id:`sg-list-name`,placeholder:`e.g. Language access`})]})}),(0,N.jsx)(q,{title:`States`,children:(0,N.jsx)(V,{rows:[`input`],states:[...Za],render:(e,{disabled:t,invalid:n,filled:r})=>(0,N.jsx)(S,{className:`w-48`,"aria-label":`List name`,placeholder:`List name`,defaultValue:r?`Language access`:void 0,disabled:t,"aria-invalid":n||void 0})})})]})}function $a(){return(0,N.jsx)(q,{title:`States (the search field in the top bar)`,children:(0,N.jsx)(V,{rows:[`search`],states:[...Za],render:(e,{disabled:t,invalid:n,filled:r})=>(0,N.jsxs)(Dt,{className:`w-56`,"data-disabled":t||void 0,children:[(0,N.jsx)(Mt,{children:(0,N.jsx)(et,{"aria-hidden":!0})}),(0,N.jsx)(Pe,{type:`search`,placeholder:`Search`,"aria-label":`Search`,defaultValue:r?`housing`:void 0,disabled:t,"aria-invalid":n||void 0})]})})})}var eo=Pa(`select`,`size`),to=Object.values(je);function no({size:e,disabled:t,invalid:n,open:r}){return(0,N.jsxs)(ze,{defaultValue:`Want to use`,disabled:t,open:r,onOpenChange:r?J:void 0,children:[(0,N.jsx)(ht,{size:e,"aria-label":`Status`,"aria-invalid":n||void 0,className:`w-44`,children:(0,N.jsx)(Ye,{})}),(0,N.jsx)(bt,{children:to.map(e=>(0,N.jsx)(ct,{value:e,children:e},e))})]})}function ro(){return(0,N.jsx)(q,{title:`Sizes and states (the status picker under Save to list)`,children:(0,N.jsx)(V,{rows:eo,states:[`live`,`default`,`hover`,`focus`,`disabled`,`error`],render:(e,{disabled:t,invalid:n})=>(0,N.jsx)(no,{size:e,disabled:t,invalid:n})})})}function io(){return(0,N.jsx)(q,{title:`Default`,children:(0,N.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-2`,children:[(0,N.jsx)(w,{htmlFor:`sg-label`,children:`Organization name`}),(0,N.jsx)(S,{id:`sg-label`,placeholder:`Promotoras Unidas of Merced`})]})})}function ao({open:e}){return(0,N.jsxs)(xe,{open:e,onOpenChange:e?J:void 0,children:[(0,N.jsx)(Oe,{asChild:!0,children:(0,N.jsx)(T,{variant:`outline`,children:`New list…`})}),(0,N.jsxs)(ie,{children:[(0,N.jsxs)(Te,{children:[(0,N.jsx)(Ce,{children:`New list`}),(0,N.jsx)(dt,{children:`The resource is saved to the new list.`})]}),(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsx)(w,{htmlFor:`sg-new-list`,children:`List name`}),(0,N.jsx)(S,{id:`sg-new-list`,placeholder:`e.g. Language access`})]}),(0,N.jsxs)(ne,{children:[(0,N.jsx)(m,{asChild:!0,children:(0,N.jsx)(T,{variant:`outline`,children:`Cancel`})}),(0,N.jsx)(T,{children:`Create list`})]})]})]})}function oo({open:e}){return(0,N.jsxs)(ue,{open:e,onOpenChange:e?J:void 0,modal:!e,children:[(0,N.jsx)(Pt,{asChild:!0,children:(0,N.jsxs)(T,{children:[(0,N.jsx)(qe,{"data-icon":`inline-start`}),` Save to list`]})}),(0,N.jsxs)(n,{align:`start`,className:`w-56`,children:[(0,N.jsx)(ce,{children:`Save to`}),(0,N.jsxs)(le,{value:`lst-1`,children:[(0,N.jsx)(fe,{value:`lst-1`,children:`Language access`}),(0,N.jsx)(fe,{value:`lst-2`,"data-force":e?`focus`:void 0,children:`Youth programs`}),(0,N.jsx)(fe,{value:`lst-3`,disabled:!0,children:`Archived list`})]}),(0,N.jsx)(p,{}),(0,N.jsxs)(Ze,{children:[(0,N.jsx)(St,{}),` New list…`]}),(0,N.jsxs)(Ze,{variant:`destructive`,children:[(0,N.jsx)(_t,{}),` Remove from My Resources`]})]})]})}function so({open:e}){return(0,N.jsxs)(i,{open:e,onOpenChange:e?J:void 0,children:[(0,N.jsx)(h,{asChild:!0,children:(0,N.jsx)(T,{variant:`ghost`,size:`icon`,"aria-label":`Menu`,children:(0,N.jsx)(Ie,{})})}),(0,N.jsxs)(be,{side:`right`,children:[(0,N.jsxs)(ve,{children:[(0,N.jsx)(Se,{children:`Menu`}),(0,N.jsx)(g,{children:`Every section of the prototype.`})]}),(0,N.jsx)(`nav`,{className:`flex flex-col gap-1 px-4 text-sm`,children:[`Home`,`Explore`,`My Resources`,`My Network`].map(e=>(0,N.jsx)(`a`,{href:`#sheet`,onClick:Y,className:`rounded-md px-2 py-1.5 hover:bg-muted`,children:e},e))})]})]})}function co({active:e=`Explore`}){return(0,N.jsx)(oe,{viewport:!1,"aria-label":`Example navigation`,children:(0,N.jsx)(De,{className:`gap-1`,children:[`Home`,`Explore`,`My Resources`].map(t=>(0,N.jsx)(pt,{children:(0,N.jsx)(re,{href:`#nav`,onClick:Y,active:t===e,children:t})},t))})})}function lo(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Default styling (the top bar adds an underline for the active link)`,children:(0,N.jsx)(co,{})}),(0,N.jsx)(q,{title:`Link states`,children:(0,N.jsx)(V,{rows:[`link`],states:[`live`,`default`,`hover`,`focus`,`selected`],render:(e,{selected:t})=>(0,N.jsx)(oe,{viewport:!1,"aria-label":`Example`,children:(0,N.jsx)(De,{children:(0,N.jsx)(pt,{children:(0,N.jsx)(re,{href:`#nav`,onClick:Y,active:t,children:`Explore`})})})})})})]})}function uo(){return(0,N.jsx)(q,{title:`Orientations`,children:(0,N.jsxs)(`div`,{className:`flex max-w-sm flex-col gap-3 text-sm`,children:[(0,N.jsx)(`span`,{children:`Feedback from Promotoras Unidas`}),(0,N.jsx)(nt,{}),(0,N.jsxs)(`div`,{className:`flex h-5 items-center gap-3`,children:[(0,N.jsx)(`span`,{children:`4 links`}),(0,N.jsx)(nt,{orientation:`vertical`}),(0,N.jsx)(`span`,{children:`1 in common`})]})]})})}function fo({open:e}){return(0,N.jsxs)(ae,{open:e,children:[(0,N.jsx)(Ee,{asChild:!0,children:(0,N.jsx)(j,{className:`size-9 rounded-md after:rounded-md`,children:(0,N.jsx)(C,{className:`rounded-md text-xs`,children:`PU`})})}),(0,N.jsx)(ft,{children:`Promotoras Unidas of Merced`})]})}function po(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(q,{title:`Status groups on a list (several can be open)`,children:(0,N.jsxs)(o,{type:`multiple`,defaultValue:[`want`],className:`max-w-xl`,children:[(0,N.jsxs)(Qe,{value:`want`,children:[(0,N.jsx)(t,{children:`Want to use (3)`}),(0,N.jsx)(b,{children:`The list's resources with this status.`})]}),(0,N.jsxs)(Qe,{value:`using`,children:[(0,N.jsx)(t,{children:`Currently using (1)`}),(0,N.jsx)(b,{children:`The list's resources with this status.`})]}),(0,N.jsxs)(Qe,{value:`stopped`,children:[(0,N.jsx)(t,{disabled:!0,children:`Did not finish (0)`}),(0,N.jsx)(b,{})]})]})}),(0,N.jsx)(q,{title:`Trigger states`,children:(0,N.jsx)(V,{rows:[`trigger`],states:[`default`,`hover`,`focus`,`disabled`],render:(e,{disabled:n})=>(0,N.jsx)(o,{type:`single`,collapsible:!0,className:`w-56`,children:(0,N.jsxs)(Qe,{value:`a`,children:[(0,N.jsx)(t,{disabled:n,children:`Completed use (7)`}),(0,N.jsx)(b,{})]})})})})]})}function mo(){return(0,N.jsx)(q,{title:`Default (rows highlight on hover)`,children:(0,N.jsxs)(vt,{children:[(0,N.jsx)(Ae,{children:(0,N.jsxs)(k,{children:[(0,N.jsx)(D,{children:`Name`}),(0,N.jsx)(D,{children:`Provider`}),(0,N.jsx)(D,{children:`Category`})]})}),(0,N.jsx)(ot,{children:[[`Talking About Vaccines in Rural Communities`,`Rural Health Message Center`,`Education`],[`Local Campaign Coaching`,`Rural Health Message Center`,`Consultation`],[`Plain Language Medication Guides`,`Plain Words Health Studio`,`Materials`]].map(([e,t,n])=>(0,N.jsxs)(k,{children:[(0,N.jsx)(A,{className:`font-medium`,children:e}),(0,N.jsx)(A,{className:`text-muted-foreground`,children:t}),(0,N.jsx)(A,{children:n})]},e))})]})})}function ho({open:e}){return(0,N.jsxs)(wt,{open:e,onOpenChange:e?J:void 0,children:[(0,N.jsx)(c,{asChild:!0,children:(0,N.jsxs)(T,{variant:`destructive`,children:[(0,N.jsx)(_t,{"data-icon":`inline-start`}),` Delete list`]})}),(0,N.jsxs)(At,{children:[(0,N.jsxs)(Ot,{children:[(0,N.jsx)(_e,{children:`Delete “Language access”?`}),(0,N.jsx)(ge,{children:`Its 4 resources will be removed from My Resources. Your usage history and feedback are kept.`})]}),(0,N.jsxs)(a,{children:[(0,N.jsx)(Ne,{children:`Cancel`}),(0,N.jsx)(jt,{variant:`destructive`,children:`Delete list`})]})]})]})}function X({hint:e,children:t}){return(0,N.jsx)(q,{title:`Live (try it)`,children:(0,N.jsxs)(`div`,{className:`flex items-center gap-3`,children:[t,(0,N.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:e})]})})}var go=e=>(0,N.jsx)(`div`,{className:`flex justify-center p-8`,children:e}),_o=e=>(0,N.jsx)(`div`,{className:`p-4`,children:e}),Z=[{id:`accordion`,name:`Accordion`,file:`accordion`,usage:`Sections that open and close in place, like the status groups on a list in My Resources. Empty groups are disabled.`,Demo:po},{id:`table`,name:`Table`,file:`table`,usage:`Rows of resources with several columns to compare. On phones, the app shows the same rows stacked instead.`,Demo:mo},{id:`alert-dialog`,name:`Alert dialog`,file:`alert-dialog`,usage:`Confirming something that can’t be undone, like deleting a list. Say what will happen in plain words.`,Demo:()=>(0,N.jsx)(X,{hint:`Opens the confirmation.`,children:(0,N.jsx)(ho,{})}),Open:()=>go((0,N.jsx)(ho,{open:!0})),openHeight:340},{id:`button`,name:`Button`,file:`button`,usage:`Any action. Use the default (filled) variant for the one main action in a view, outline or secondary for others, ghost for actions in a toolbar or bar, link for inline text actions, destructive for removing things.`,Demo:La},{id:`badge`,name:`Badge (chip)`,file:`badge`,usage:`Short labels: a resource’s category and tags, an organization type, a status. Not for actions; use a button.`,Demo:za},{id:`input`,name:`Input`,file:`input`,usage:`Single-line text, always with a visible label. Error state comes from aria-invalid on the field.`,Demo:Qa},{id:`input-group`,name:`Input group`,file:`input-group`,usage:`An input with an icon or button attached. Used for the search field in the top bar.`,Demo:$a},{id:`select`,name:`Select`,file:`select`,usage:`Picking one value from a short fixed list, like a saved resource’s status.`,Demo:ro,Open:()=>_o((0,N.jsx)(no,{open:!0})),openHeight:260},{id:`label`,name:`Label`,file:`label`,usage:`The visible name of a form field, linked to it with htmlFor.`,Demo:io},{id:`card`,name:`Card`,file:`card`,usage:`Groups related content into a block: page sections, profile panels, resource cards.`,Demo:Ua},{id:`item`,name:`Item (list row)`,file:`item`,usage:`A row in a list: activity, screen links. Make it a link (asChild) when the whole row opens something.`,Demo:Ya},{id:`avatar`,name:`Avatar`,file:`avatar`,usage:`An organization’s logo, falling back to its initials. Organizations use square corners; groups overlap with a +N count.`,Demo:Va},{id:`tabs`,name:`Tabs`,file:`tabs`,usage:`Switching between views of the same thing. The app uses the line variant on resource and profile pages.`,Demo:Ga},{id:`navigation-menu`,name:`Navigation menu`,file:`navigation-menu`,usage:`The top bar’s links on desktop. The current section is marked active.`,Demo:lo},{id:`dropdown-menu`,name:`Dropdown menu`,file:`dropdown-menu`,usage:`A short list of actions or choices from a button: Save to list, the Profile menu, Unlink.`,Demo:()=>(0,N.jsx)(X,{hint:`Opens the menu.`,children:(0,N.jsx)(oo,{})}),Open:()=>_o((0,N.jsx)(oo,{open:!0})),openHeight:300},{id:`dialog`,name:`Dialog (modal)`,file:`dialog`,usage:`A focused task that needs input before going back, such as naming a new list. Keep them rare.`,Demo:()=>(0,N.jsx)(X,{hint:`Opens the dialog.`,children:(0,N.jsx)(ao,{})}),Open:()=>go((0,N.jsx)(ao,{open:!0})),openHeight:380},{id:`sheet`,name:`Sheet`,file:`sheet`,usage:`A panel that slides in from the edge. The app uses it for the menu on phones and tablets.`,Demo:()=>(0,N.jsx)(X,{hint:`Opens the sheet.`,children:(0,N.jsx)(so,{})}),Open:()=>_o((0,N.jsx)(so,{open:!0})),openHeight:380},{id:`tooltip`,name:`Tooltip`,file:`tooltip`,usage:`The full name behind an avatar or icon, on hover or keyboard focus. Never the only place for important information.`,Demo:()=>(0,N.jsx)(X,{hint:`Hover or tab to the avatar.`,children:(0,N.jsx)(fo,{})}),Open:()=>go((0,N.jsx)(fo,{open:!0})),openHeight:140},{id:`empty`,name:`Empty state`,file:`empty`,usage:`When a list or tab has nothing in it yet: say what will appear and, if possible, how to get there.`,Demo:Xa},{id:`separator`,name:`Separator`,file:`separator`,usage:`A thin line between groups of content.`,Demo:uo}].sort((e,t)=>e.name.localeCompare(t.name)),vo=(e,t=!1)=>`style-guide.html?frame=${e}${t?`&open`:``}`,yo=Object.keys(U).filter(e=>/^src\/components\/ui\/[\w-]+\.tsx$/.test(e)).map(e=>e.slice(18,-4)).filter(e=>!Z.some(t=>t.file===e)||!ga(e).length);function bo({entry:e}){return(0,N.jsxs)(`div`,{className:`flex flex-col gap-8`,children:[(0,N.jsx)(e.Demo,{}),e.Open&&(0,N.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,N.jsx)(z,{children:`Open`}),(0,N.jsx)(hn,{src:vo(e.id,!0),height:e.openHeight})]})]})}function xo({entry:e}){let[t,n]=(0,M.useState)(`web`),r=(0,M.useRef)(null),i=ga(e.file);return(0,N.jsxs)(`section`,{id:e.id,className:`flex scroll-mt-28 flex-col gap-6 border-t pt-16 first:border-t-0 first:pt-0`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col gap-4 md:flex-row md:items-start md:justify-between`,children:[(0,N.jsxs)(`div`,{className:`flex max-w-3xl flex-col gap-2`,children:[(0,N.jsx)(`h1`,{className:`font-heading text-2xl font-semibold tracking-tight`,children:e.name}),(0,N.jsx)(`p`,{className:`text-sm`,children:e.usage}),(0,N.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[(0,N.jsxs)(B,{children:[`@/components/ui/`,e.file]}),` · used in `,i.length?i.join(`, `):`no app screens`]})]}),(0,N.jsx)(Xe,{value:t,onValueChange:n,children:(0,N.jsxs)(y,{"aria-label":`${e.name} preview size`,children:[(0,N.jsx)(x,{value:`web`,children:`Web`}),(0,N.jsx)(x,{value:`mobile`,children:`Mobile (375)`})]})})]}),t===`web`?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`div`,{ref:r,children:(0,N.jsx)(bo,{entry:e})}),(0,N.jsx)(xn,{target:r})]}):(0,N.jsx)(mn,{src:vo(e.id)})]})}function So(){return(0,N.jsxs)(`div`,{className:`grid gap-10 lg:grid-cols-12`,children:[(0,N.jsx)(`nav`,{"aria-label":`Components`,className:`lg:col-span-3 xl:col-span-2`,children:(0,N.jsx)(`ul`,{className:`flex flex-wrap gap-x-4 gap-y-1 text-sm lg:sticky lg:top-32 lg:flex-col`,children:Z.map(e=>(0,N.jsx)(`li`,{children:(0,N.jsx)(`a`,{href:`#${e.id}`,className:`text-muted-foreground hover:text-foreground hover:underline`,children:e.name})},e.id))})}),(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-16 lg:col-span-9 xl:col-span-10`,children:[(0,N.jsxs)(`p`,{className:`max-w-3xl text-sm text-muted-foreground`,children:[`The shadcn components the prototype uses, rendered from the real code. “Live” cells respond to the pointer and keyboard; the other state cells are frozen so you can compare them. Mobile renders the component in a 375px frame, where the app’s phone breakpoints apply.`,yo.length>0&&(0,N.jsxs)(N.Fragment,{children:[` `,`In the codebase but not used by any screen, so not shown: `,yo.map(e=>e).join(`, `),`.`]})]}),Z.map(e=>(0,N.jsx)(xo,{entry:e},e.id))]})]})}var Co=K(/(?<![\w-])-?(?:gap(?:-[xy])?|space-[xy]|[pm][xytblrse]?|inset(?:-[xy])?|top|left|right|bottom)-(\d+(?:\.5)?)\b/g),wo=[...Co.keys()].map(Number).sort((e,t)=>e-t),To=K(/\brounded(?:-[tblrse]{1,2})?-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|full)\b/g),Eo=Object.values(U).reduce((e,t)=>e+(t.match(/\brounded\b(?!-)/g)?.length??0),0),Do=K(/\bshadow(-(?:2xs|xs|sm|md|lg|xl|2xl))?\b(?![-/])/g),Oo=[`shadow-xs`,`shadow-sm`,`shadow`,`shadow-md`,`shadow-lg`,`shadow-xl`],ko=e=>Do.get(e.replace(`shadow`,``))??0,Ao=Oo.filter(e=>ko(e)>0),jo=e=>e===`none`?`none`:e.split(/,(?![^(]*\))/).map(e=>e.trim()).filter(e=>!/^rgba\(0, 0, 0, 0\)|0px 0px 0px 0px$/.test(e)).join(`, `)||`none`,Mo=[{prefix:`sm`,min:640,note:`Large phones: two-column grids start`},{prefix:`md`,min:768,note:`Tablet: the top bar shows search; profile pages go to two columns`},{prefix:`lg`,min:1024,note:`Desktop: full navigation, three-column profile pages`},{prefix:`xl`,min:1280,note:`Wide desktop`}],No=K(/\b(sm|md|lg|xl|2xl):/g),Po=e=>({width:`calc(var(--spacing) * ${e})`}),Fo=e=>({borderRadius:e}),Io=e=>`${Math.round(parseFloat(e)*100)/100}px`;function Lo(){let e=L(()=>getComputedStyle(document.documentElement).getPropertyValue(`--spacing`).trim()),t=L(()=>{let e=document.createElement(`div`);e.style.width=`var(--spacing)`,document.body.appendChild(e);let t=getComputedStyle(e).width;return e.remove(),parseFloat(t)});return(0,N.jsxs)(`div`,{className:`flex flex-col gap-12`,children:[(0,N.jsx)(R,{title:`Spacing`,description:(0,N.jsxs)(N.Fragment,{children:[`Tailwind spacing: every step is a multiple of `,(0,N.jsx)(B,{children:`--spacing`}),` (`,e||`…`,t?` = ${t}px`:``,`), so `,(0,N.jsx)(B,{children:`gap-4`}),` is 4 × `,t??`…`,`px. These are the steps the app uses in padding, margins and gaps, with how often each appears.`]}),children:(0,N.jsx)(`div`,{className:`flex flex-col gap-2`,children:wo.map(e=>(0,N.jsxs)(`div`,{className:`grid grid-cols-12 items-center gap-3`,children:[(0,N.jsx)(`span`,{className:`col-span-3 flex gap-2 sm:col-span-2`,children:(0,N.jsx)(B,{children:e})}),(0,N.jsx)(`span`,{className:`col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1`,children:t?`${e*t}px`:``}),(0,N.jsx)(`div`,{className:`col-span-5 sm:col-span-7`,children:(0,N.jsx)(`div`,{className:`h-3 rounded-sm bg-primary`,style:Po(e)})}),(0,N.jsxs)(`span`,{className:`col-span-2 text-right text-xs text-muted-foreground`,children:[`used `,Co.get(String(e)),`×`]})]},e))})}),(0,N.jsx)(R,{title:`Breakpoints`,description:`Where the layout changes. The app is built phone-first: unprefixed classes apply to phones, prefixed ones from that width up.`,children:(0,N.jsx)(`div`,{className:`overflow-x-auto rounded-xl border`,children:(0,N.jsxs)(`table`,{className:`w-full text-left text-sm`,children:[(0,N.jsx)(`thead`,{className:`bg-muted/50 text-xs text-muted-foreground`,children:(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Prefix`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`From`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`In the prototype`}),(0,N.jsx)(`th`,{className:`px-3 py-2 font-medium`,children:`Uses`})]})}),(0,N.jsx)(`tbody`,{children:Mo.map(e=>(0,N.jsxs)(`tr`,{className:`border-t`,children:[(0,N.jsx)(`td`,{className:`px-3 py-2`,children:(0,N.jsxs)(B,{children:[e.prefix,`:`]})}),(0,N.jsxs)(`td`,{className:`px-3 py-2 tabular-nums`,children:[e.min,`px`]}),(0,N.jsx)(`td`,{className:`px-3 py-2 text-muted-foreground`,children:e.note}),(0,N.jsx)(`td`,{className:`px-3 py-2 tabular-nums`,children:No.get(e.prefix)??0})]},e.prefix))})]})})}),(0,N.jsx)(R,{title:`Radius`,description:(0,N.jsxs)(N.Fragment,{children:[`Radius tokens from the stylesheet. All are calculated from `,(0,N.jsx)(B,{children:`--radius`}),`, so changing that one value rounds everything in step. Plain `,(0,N.jsx)(B,{children:`rounded`}),` is used `,Eo,`×.`]}),children:(0,N.jsxs)(`div`,{className:`grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8`,children:[pa.map(e=>(0,N.jsx)(Ro,{name:e.name,expression:e.value},e.name)),To.has(`full`)&&(0,N.jsx)(Ro,{name:`full`,expression:`9999px`})]})}),(0,N.jsx)(R,{title:`Elevation`,description:`The prototype is mostly flat. Cards use a 1px ring instead of a shadow; shadows are kept for things that float above the page: menus, popovers, dialogs and sheets.`,children:(0,N.jsxs)(`div`,{className:`grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5`,children:[(0,N.jsx)(zo,{className:`shadow-tile`,label:`shadow-tile`,note:`Cards (Card): white tiles on the light page background`}),Ao.map(e=>(0,N.jsx)(zo,{className:e,label:e,note:`used ${ko(e)}×`},e))]})})]})}function Ro({name:e,expression:t}){let n=(0,M.useRef)(null),r=L(()=>n.current?Io(getComputedStyle(n.current).borderTopLeftRadius):void 0),i=e.startsWith(`radius-`)?To.get(e.slice(7)):void 0;return(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsx)(`div`,{ref:n,className:`aspect-square w-full border-2 border-primary bg-muted`,style:Fo(e===`full`?`9999px`:t)}),(0,N.jsx)(`span`,{className:`text-sm font-medium`,children:e===`full`?`rounded-full`:`--${e}`}),(0,N.jsx)(`span`,{className:`font-mono text-xs text-muted-foreground`,children:r}),(0,N.jsx)(`span`,{className:`font-mono text-xs break-words text-muted-foreground`,children:t}),e.startsWith(`radius-`)&&(0,N.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[(0,N.jsxs)(B,{children:[`rounded-`,e.slice(7)]}),` · used `,i??0,`×`]})]})}function zo({className:e,label:t,note:n}){let r=(0,M.useRef)(null),i=L(()=>r.current?jo(getComputedStyle(r.current).boxShadow):void 0);return(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsx)(`div`,{ref:r,className:`h-24 rounded-xl bg-card ${e}`}),(0,N.jsx)(B,{className:`w-fit`,children:t}),(0,N.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:n}),(0,N.jsx)(`span`,{className:`font-mono text-xs break-words text-muted-foreground`,children:i})]})}function Bo({className:e,...t}){return(0,N.jsx)(Kt,{"data-slot":`checkbox`,className:O(`peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary`,e),...t,children:(0,N.jsx)(Jt,{"data-slot":`checkbox-indicator`,className:`grid place-content-center text-current transition-none [&>svg]:size-3.5`,children:(0,N.jsx)(it,{})})})}function Q({title:e,description:t,options:n,width:r,widths:i,children:a}){let[o,s]=(0,M.useState)(()=>Object.fromEntries(n.map(e=>[e.key,e.on]))),c=(e,t)=>s(n=>({...n,...Object.fromEntries((e.excludes??[]).map(e=>[e,!1])),[e.key]:t})),l=t=>`${e}-${t}`.replace(/\W+/g,`-`);return(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-3`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,N.jsx)(z,{children:e}),(0,N.jsx)(`p`,{className:`max-w-3xl text-sm text-muted-foreground`,children:t})]}),(0,N.jsxs)(`div`,{className:`grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-surface p-4 lg:grid-cols-4`,children:[(0,N.jsxs)(`fieldset`,{className:`flex flex-col gap-3 lg:col-span-1`,children:[(0,N.jsx)(`legend`,{className:`mb-3 text-sm font-semibold`,children:`Parts`}),n.map(e=>(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(Bo,{id:l(e.key),checked:o[e.key],onCheckedChange:t=>c(e,t===!0)}),(0,N.jsxs)(w,{htmlFor:l(e.key),className:`font-normal`,children:[e.label,` `,(0,N.jsx)(B,{children:e.prop})]})]},e.key))]}),(0,N.jsx)(`div`,{className:`min-w-0 lg:col-span-3`,children:i?(0,N.jsx)(`div`,{className:`flex flex-wrap items-start gap-6`,children:i.map(e=>(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,N.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:e.label}),(0,N.jsx)(`div`,{className:e.className,children:a(o)})]},e.label))}):(0,N.jsx)(`div`,{className:r,children:a(o)})})]})]})}var Vo=[{place:`Explore: Picked for you`,size:`M`,on:`Provider, tags, rating, Save to list (button), Not interested button in the footer, status. The first pick stretches to two rows.`},{place:`Home: Picked for you`,size:`M`,on:`The same, plus Why this? with Not interested inside it, in place of the footer button.`},{place:`Provider profile: Published resources`,size:`M`,on:`Tags and rating. No provider, since the page is theirs.`},{place:`Organization resources list, Related on the resource page`,size:`M`,on:`Provider, tags and rating. Nothing the person can change.`},{place:`Explore: All resources`,size:`L`,on:`Provider, tags, published date, community rating and your review (five empty stars until reviewed), and in the tinted column Save to list, saved-by count and status. The reviews panel is dark when the status is Completed use, and the status only shows once it is on a list.`},{place:`My Resources: Latest added`,size:`S`,on:`Provider, category and list name; the footer holds Save to list, the status and Review.`},{place:`Home: Currently using, Pick up where you left off`,size:`S`,on:`Provider only.`},{place:`Home: Updates, new resource`,size:`S`,on:`Category and description. The update already names the provider.`},{place:`Home: Feedback waiting, Next to review`,size:`Feature`,on:`Label, provider, completed date and Your rating stars. Stacks under 540px.`},{place:`Home: Feedback waiting, Also waiting`,size:`S`,on:`Completed date and Give feedback.`}];function Ho(){let e=d(e=>e.data),t=e.resources.find(t=>rt(e,t.id).average!==null)??e.resources[0],n=e.providers.find(e=>e.id===t.provider_id),r=rt(e,t.id),i=d(e=>e.session.communityPartnerId),a=Tt(e,i).find(e=>e.pendingFeedback),o=Tt(e,i).find(e=>e.item.status===`completed_use`),s=e=>e.saveButton?`compact`:e.saveIcon?`icon`:void 0;return(0,N.jsx)(kt,{children:(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-12`,children:[(0,N.jsx)(R,{title:`Resource cards`,description:(0,N.jsxs)(N.Fragment,{children:[`One component, `,(0,N.jsx)(B,{children:`ResourceCard`}),`, in three sizes. S is a row for lists and feeds, M is a portrait card for grids, and L is a wide card for search results that stacks into M below 768px. The image and title are always there. Turn the other parts on and off to see what each placement can show. Parts always appear in the same order: title, provider, tags, rating, then the reason and controls.`]}),children:(0,N.jsxs)(`div`,{className:`flex flex-col gap-10`,children:[(0,N.jsx)(Q,{title:`S: row`,description:`For lists and feeds: My Resources, Currently using, Pick up where you left off, new resources in Updates, Also waiting.`,width:`max-w-md`,options:[{key:`provider`,label:`Provider`,prop:`provider`,on:!0},{key:`tags`,label:`Category chip`,prop:`tags`,on:!1},{key:`rating`,label:`Rating`,prop:`rating`,on:!1},{key:`description`,label:`Description`,prop:`description`,on:!1},{key:`meta`,label:`Note line`,prop:`meta`,on:!1},{key:`status`,label:`Status dropdown (footer, with the list button)`,prop:`status`,on:!1},{key:`saveIcon`,label:`Save to list icon`,prop:`save="icon"`,on:!1},{key:`saveButton`,label:`Save to list button`,prop:`save="compact"`,on:!1,excludes:[`saveIcon`]},{key:`menu`,label:`Not interested (corner, or beside the Save to list button)`,prop:`menu`,on:!1},{key:`action`,label:`Button at the end`,prop:`action`,on:!1}],children:e=>(0,N.jsx)(ye,{size:`sm`,resource:t,to:`/`,provider:e.provider?n:void 0,tags:e.tags,rating:e.rating?r:void 0,description:e.description,meta:e.meta?`Completed use Dec 3`:void 0,status:e.status,save:s(e),menu:e.menu?(0,N.jsx)(tt,{resource:t,labelled:!0}):void 0,action:e.action?(0,N.jsx)(T,{variant:`outline`,size:`sm`,className:`relative z-10 shrink-0`,children:`Give feedback`}):void 0})}),(0,N.jsx)(Q,{title:`M: portrait`,description:`For grids: Explore and Home picks, a provider's resources, Related. The image, the title and the tags, then Why this? with Not interested inside it, the provider beside the community rating, a full-width Review resource button, and a footer with Save to list and the status. A long list name is cut short to fit. Under 360px wide the provider and community feedback stack, one above the other, with larger type.`,widths:[{label:`360px and wider`,className:`w-90`},{label:`Under 360px: mobile`,className:`w-72`}],options:[{key:`provider`,label:`Provider`,prop:`provider`,on:!0},{key:`tags`,label:`Two category chips`,prop:`tags`,on:!0},{key:`rating`,label:`Rating`,prop:`rating`,on:!0},{key:`reason`,label:`Why this?`,prop:`reason`,on:!0},{key:`menu`,label:`Not interested button (in the reason, or the footer)`,prop:`menu`,on:!0},{key:`saveIcon`,label:`Save to list icon`,prop:`save="icon"`,on:!1,excludes:[`saveButton`]},{key:`saveButton`,label:`Save to list button`,prop:`save="compact"`,on:!0,excludes:[`saveIcon`]},{key:`status`,label:`Status dropdown`,prop:`status`,on:!0},{key:`action`,label:`Review resource button (below the provider)`,prop:`action`,on:!0}],children:e=>(0,N.jsx)(ye,{size:`md`,resource:t,to:`/`,provider:e.provider?n:void 0,tags:e.tags,rating:e.rating?r:void 0,reason:e.reason?`Serves communities you serve.`:void 0,menu:e.menu?(0,N.jsx)(tt,{resource:t,labelled:!0}):void 0,status:e.status,save:s(e),action:e.action?(0,N.jsx)(T,{children:`Review resource`}):void 0})}),(0,N.jsx)(Q,{title:`L: wide`,description:`For search results: All resources on Explore. The image, then the provider, title, tags and published date with a lighter panel of ratings below. The tinted column on the right holds Save to list, the saved-by count and the status. When the resource is marked Completed use, the reviews panel turns dark. The status shows only once the resource is on a list.`,options:[{key:`provider`,label:`Provider`,prop:`provider`,on:!0},{key:`tags`,label:`Two category chips`,prop:`tags`,on:!0},{key:`rating`,label:`Rating`,prop:`rating`,on:!0},{key:`savedBy`,label:`Saved-by count`,prop:`savedBy`,on:!0},{key:`saveFull`,label:`Save to list and status`,prop:`save="full"`,on:!0},{key:`menu`,label:`Not interested button (bottom of the rail)`,prop:`menu`,on:!1},{key:`ownRating`,label:`Your review`,prop:`ownRating`,on:!0},{key:`reviewed`,label:`Already reviewed (otherwise five empty stars)`,prop:`ownRating`,on:!1},{key:`completed`,label:`Status is Completed use (dark reviews panel)`,prop:``,on:!1}],children:i=>(0,N.jsx)(ye,{size:`lg`,resource:i.completed&&o?o.resource:t,to:`/`,provider:i.provider?n:void 0,tags:i.tags,rating:i.rating?r:void 0,savedBy:i.savedBy?We(e,t.id):void 0,menu:i.menu?(0,N.jsx)(tt,{resource:t,labelled:!0}):void 0,save:i.saveFull?`full`:void 0,ownRating:i.ownRating?i.reviewed?4:null:void 0,reviewPath:`/`})}),(0,N.jsx)(Q,{title:`Feature: next to review`,description:`One resource leading a section: Next to review on the Home feedback banner. An image beside the label, title, provider and five stars to rate it. Under 540px wide the image moves above the details.`,widths:[{label:`540px and wider`,className:`w-full max-w-xl`},{label:`Under 540px: stacked`,className:`w-80`}],options:[{key:`label`,label:`Label chip`,prop:`label`,on:!0},{key:`provider`,label:`Provider`,prop:`provider`,on:!0},{key:`meta`,label:`Note line`,prop:`meta`,on:!1},{key:`action`,label:`Your rating stars`,prop:`action`,on:!0}],children:e=>(0,N.jsx)(ye,{size:`feature`,resource:t,to:`/`,label:e.label?`Next to review`:void 0,provider:e.provider?n:void 0,meta:e.meta?`Completed use Nov 27, 2026`:void 0,action:e.action?(0,N.jsx)(pe,{giveFeedbackPath:`/`,size:`lg`,label:`Your rating`}):void 0})})]})}),a&&(0,N.jsx)(R,{title:`Home: feedback banner`,description:`Next to review is the feature card. The other resources waiting are small cards with Give feedback at the end of the row.`,children:(0,N.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 rounded-3xl bg-primary p-5 lg:grid-cols-5`,children:[(0,N.jsx)(Ue,{row:a}),(0,N.jsx)(`div`,{className:`lg:col-span-2`,children:(0,N.jsx)(Ke,{row:a})})]})}),(0,N.jsx)(R,{title:`Save to list`,description:(0,N.jsxs)(N.Fragment,{children:[`Three forms of the same control, by how much the list matters on that card. `,(0,N.jsx)(B,{children:`full`}),` is on the resource page and the wide card, `,(0,N.jsx)(B,{children:`compact`}),` shows the list's name in a card footer, and `,(0,N.jsx)(B,{children:`icon`}),` is a bookmark button for small cards or where the list is secondary.`]}),children:(0,N.jsx)(`div`,{className:`grid grid-cols-1 gap-8 md:grid-cols-3`,children:[`full`,`compact`,`icon`].map(e=>(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-3`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,N.jsx)(z,{children:e}),(0,N.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e===`full`?`A button, and the status picker once it is saved.`:e===`compact`?`A smaller button, with the list name once saved.`:`An icon button. A filled bookmark means it is saved.`})]}),(0,N.jsx)(`div`,{className:`flex max-w-56 flex-col gap-2 rounded-xl border bg-surface p-4`,children:(0,N.jsx)(ee,{resourceId:t.id,resourceName:t.name,display:e})})]},e))})}),(0,N.jsx)(R,{title:`Where each size is used`,description:`The rules for each placement. Turning a part on elsewhere means changing this table first.`,children:(0,N.jsx)(`div`,{className:`min-w-0 overflow-x-auto rounded-xl border bg-card`,children:(0,N.jsxs)(vt,{children:[(0,N.jsx)(Ae,{children:(0,N.jsxs)(k,{children:[(0,N.jsx)(D,{children:`Placement`}),(0,N.jsx)(D,{children:`Size`}),(0,N.jsx)(D,{children:`Shows`})]})}),(0,N.jsx)(ot,{children:Vo.map(e=>(0,N.jsxs)(k,{children:[(0,N.jsx)(A,{className:`font-medium whitespace-normal`,children:e.place}),(0,N.jsx)(A,{children:e.size}),(0,N.jsx)(A,{className:`whitespace-normal`,children:e.on})]},e.place))})]})})})]})})}var Uo=`Find, save and share community health resources`,Wo=[{name:`Page title`,usage:`The h1 on every screen (PageHeader, resource and profile pages).`,code:`font-heading text-2xl font-semibold tracking-tight lg:text-3xl`,phone:`font-heading text-2xl font-semibold tracking-tight`,web:`font-heading text-3xl font-semibold tracking-tight`},{name:`Page section title`,usage:`Headings that divide a long page into sections, below a rule (My Resources).`,code:`font-heading text-2xl font-semibold tracking-tight`,phone:`font-heading text-2xl font-semibold tracking-tight`},{name:`Panel title`,usage:`The name of what is selected in a section, above its card: a list, a review view, a status.`,code:`font-heading text-xl font-semibold tracking-tight`,phone:`font-heading text-xl font-semibold tracking-tight`},{name:`Section title`,usage:`Card and section headings (h2).`,code:`font-heading text-lg font-semibold`,phone:`font-heading text-lg font-semibold`},{name:`Card title`,usage:`shadcn CardTitle default: resource card names.`,code:`font-heading text-base leading-snug font-medium`,phone:`font-heading text-base leading-snug font-medium`},{name:`Body`,usage:`Default text inside cards, lists and menus.`,code:`text-sm`,phone:`text-sm`},{name:`Lead text`,usage:`A resource’s description and quoted feedback on its page.`,code:`text-base leading-relaxed`,phone:`text-base leading-relaxed`},{name:`Long-form body`,usage:`Descriptions and paragraphs of feedback.`,code:`text-sm leading-relaxed`,phone:`text-sm leading-relaxed`},{name:`Emphasis`,usage:`Names and labels in lists; buttons and nav links.`,code:`text-sm font-medium`,phone:`text-sm font-medium`},{name:`Secondary text`,usage:`Supporting details, counts, empty-state copy.`,code:`text-sm text-muted-foreground`,phone:`text-sm text-muted-foreground`},{name:`Caption`,usage:`Dates, meta lines, helper text.`,code:`text-xs text-muted-foreground`,phone:`text-xs text-muted-foreground`},{name:`Field label`,usage:`Labels above values in detail lists.`,code:`text-xs font-medium text-muted-foreground`,phone:`text-xs font-medium text-muted-foreground`},{name:`Badge`,usage:`Categories, tags and status chips.`,code:`text-xs font-medium`,phone:`text-xs font-medium`},{name:`Form input`,usage:`Text typed into inputs and the search field. 16px on phones stops iOS zooming in.`,code:`text-base md:text-sm`,phone:`text-base`,web:`text-sm`}],Go=[`xs`,`sm`,`base`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`],Ko=K(/\btext-(xs|sm|base|lg|xl|[2-9]xl)\b/g),qo=K(/\bfont-(thin|light|normal|medium|semibold|bold|extrabold)\b/g),Jo={normal:`font-normal`,medium:`font-medium`,semibold:`font-semibold`,bold:`font-bold`},Yo={xs:`text-xs`,sm:`text-sm`,base:`text-base`,lg:`text-lg`,xl:`text-xl`,"2xl":`text-2xl`,"3xl":`text-3xl`,"4xl":`text-4xl`,"5xl":`text-5xl`},Xo=e=>`${Math.round(parseFloat(e)*100)/100}px`;function Zo(e){return L(()=>{if(!e.current)return;let t=getComputedStyle(e.current);return{family:t.fontFamily.split(`,`)[0].replace(/['"]/g,``),size:Xo(t.fontSize),weight:t.fontWeight,lineHeight:t.lineHeight===`normal`?`normal`:Xo(t.lineHeight),tracking:t.letterSpacing===`normal`?`0`:t.letterSpacing}})}function Qo({m:e}){return e?(0,N.jsxs)(`span`,{className:`font-mono text-xs text-muted-foreground`,children:[e.size,` / `,e.lineHeight,` · weight `,e.weight,` · tracking `,e.tracking,` · `,e.family]}):null}function $({className:e,label:t}){let n=(0,M.useRef)(null),r=Zo(n);return(0,N.jsxs)(`div`,{className:`flex min-w-0 flex-col gap-1`,children:[t&&(0,N.jsx)(E,{variant:`outline`,children:t}),(0,N.jsx)(`p`,{ref:n,className:e,children:Uo}),(0,N.jsx)(Qo,{m:r})]})}function $o(){return(0,N.jsxs)(`div`,{className:`flex flex-col gap-12`,children:[(0,N.jsx)(R,{title:`Typefaces`,description:`Font tokens from the @theme block of the stylesheet.`,children:(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[ma.map(e=>(0,N.jsxs)(`p`,{className:`text-sm`,children:[(0,N.jsxs)(B,{children:[`--`,e.name]}),` `,(0,N.jsx)(`span`,{className:`text-muted-foreground`,children:e.value})]},e.name)),(0,N.jsx)(`p`,{className:`font-heading text-3xl font-semibold tracking-tight`,children:`Poppins and Inter Aa Bb Cc 0123456789`})]})}),(0,N.jsx)(R,{title:`Type styles`,description:`Each style as the prototype uses it, at its real size, weight and line height. Where phone and web differ, both are shown: phone is below 768px for inputs (md) and below 1024px for page titles (lg).`,children:(0,N.jsx)(`div`,{className:`flex flex-col divide-y rounded-xl border`,children:Wo.map(e=>(0,N.jsxs)(`div`,{className:`grid gap-4 p-4 lg:grid-cols-12`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col gap-1 lg:col-span-4`,children:[(0,N.jsx)(`span`,{className:`text-sm font-medium`,children:e.name}),(0,N.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:e.usage}),(0,N.jsx)(B,{className:`w-fit`,children:e.code})]}),(0,N.jsx)(`div`,{className:`grid gap-4 sm:grid-cols-2 lg:col-span-8`,children:e.web?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{className:e.phone,label:`Phone`}),(0,N.jsx)($,{className:e.web,label:`Web`})]}):(0,N.jsx)(`div`,{className:`sm:col-span-2`,children:(0,N.jsx)($,{className:e.phone,label:`Phone and web`})})})]},e.name))})}),(0,N.jsx)(R,{title:`Size scale`,description:`Tailwind's text sizes. The count is how often each appears in the app's class names.`,children:(0,N.jsx)(`div`,{className:`flex flex-col gap-4`,children:Go.filter(e=>Ko.has(e)).map(e=>(0,N.jsxs)(`div`,{className:`grid items-baseline gap-2 sm:grid-cols-12`,children:[(0,N.jsxs)(`div`,{className:`flex gap-2 sm:col-span-3`,children:[(0,N.jsxs)(B,{children:[`text-`,e]}),(0,N.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[`used `,Ko.get(e),`×`]})]}),(0,N.jsx)(`div`,{className:`sm:col-span-9`,children:(0,N.jsx)($,{className:Yo[e]})})]},e))})}),(0,N.jsx)(R,{title:`Weights`,description:`Font weights used in the app.`,children:(0,N.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,N.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground`,children:`Weight · class · uses`}),Object.keys(Jo).filter(e=>qo.has(e)).map(e=>(0,N.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-3`,children:[(0,N.jsx)(`span`,{className:`${Jo[e]} text-lg`,children:`The Link`}),(0,N.jsx)(B,{children:Jo[e]}),(0,N.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[`used `,qo.get(e),`×`]})]},e))]})})]})}var es=[{id:`colour`,label:`Colour`,Content:ka},{id:`typography`,label:`Typography`,Content:$o},{id:`layout`,label:`Spacing, radius, elevation`,Content:Lo},{id:`components`,label:`Components`,Content:So},{id:`resource-cards`,label:`Resource cards`,Content:Ho}];function ts(){let[e]=location.hash.slice(1).split(`/`);return es.some(t=>t.id===e)?e:Z.some(t=>t.id===e)?`components`:`colour`}function ns(){let[e,t]=(0,M.useState)(ts);return(0,M.useEffect)(()=>{let e=()=>t(ts());return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),(0,N.jsxs)(Xe,{value:e,onValueChange:e=>{t(e),history.replaceState(null,``,`#${e}`),window.scrollTo({top:0})},className:`min-h-screen gap-0`,children:[(0,N.jsx)(`header`,{className:`sticky top-0 z-40 border-b bg-background`,children:(0,N.jsxs)(`div`,{className:`mx-auto flex max-w-screen-2xl flex-col gap-3 px-4 pt-5 md:px-8`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2`,children:[(0,N.jsx)(`h1`,{className:`font-heading text-2xl font-semibold tracking-tight`,children:`The Link: style guide`}),(0,N.jsx)(`a`,{href:`./`,className:`text-sm text-muted-foreground hover:text-foreground hover:underline`,children:`Open the prototype`})]}),(0,N.jsx)(y,{variant:`line`,className:`-mb-px flex-wrap justify-start gap-x-1 gap-y-2 pb-1 group-data-horizontal/tabs:h-auto`,children:es.map(e=>(0,N.jsx)(x,{value:e.id,className:`flex-none`,children:e.label},e.id))})]})}),es.map(e=>(0,N.jsx)(v,{value:e.id,className:`mx-auto w-full min-w-0 max-w-screen-2xl px-4 py-8 md:px-8`,children:(0,N.jsx)(e.Content,{})},e.id))]})}function rs({id:e,open:t}){let n=Z.find(t=>t.id===e);return n?t&&n.Open?(0,N.jsx)(n.Open,{}):(0,N.jsx)(`div`,{className:`p-4`,children:(0,N.jsx)(bo,{entry:n})}):(0,N.jsxs)(`p`,{className:`p-4 text-sm`,children:[`Unknown component: `,e]})}var is=new URLSearchParams(location.search),as=is.get(`frame`);(0,$t.createRoot)(document.getElementById(`root`)).render((0,N.jsx)(M.StrictMode,{children:(0,N.jsx)(_,{children:as?(0,N.jsx)(rs,{id:as,open:is.has(`open`)}):(0,N.jsx)(ns,{})})})),rn();
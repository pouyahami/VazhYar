import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from './lib/supabase'
import CourseLibrary from './components/CourseLibrary'
import CourseSwitcher from './components/CourseSwitcher'
import CoursesPage from './components/CoursesPage'
import { syncEnglishProgress } from './lib/courses'
import { curriculumLessons } from './data/curriculum'
import { ArrowLeft, ArrowRight, Award, BarChart3, BookOpen, Brain, Check, ChevronLeft, ClipboardList, Compass, GraduationCap, Headphones, Home, Languages, LayoutDashboard, LogIn, Menu, Moon, Settings, ShieldCheck, Sparkles, Sun, Target, Trophy, User, Users, X, Zap } from 'lucide-react'

type Locale = 'fa' | 'en'
type Theme = 'light' | 'dark'
type Route = 'home'|'about'|'method'|'levels'|'features'|'faq'|'contact'|'login'|'register'|'forgot'|'verify'|'profile-setup'|'goals'|'assessment'|'result'|'dashboard'|'courses'|'path'|'practice'|'skills'|'review'|'tests'|'reports'|'achievements'|'profile'|'settings'|'admin'|'admin-users'|'admin-questions'|'admin-content'|'admin-analytics'|'admin-courses'|'owner-access'|'privacy'|'terms'
const routes: Route[] = ['home','about','method','levels','features','faq','contact','login','register','forgot','verify','profile-setup','goals','assessment','result','dashboard','courses','path','practice','skills','review','tests','reports','achievements','profile','settings','admin','admin-users','admin-questions','admin-content','admin-analytics','admin-courses','owner-access','privacy','terms']
const faNames: Record<Route,string> = {home:'خانه',about:'درباره واژیار',method:'روش یادگیری',levels:'سطوح زبان',features:'امکانات',faq:'پرسش‌های متداول',contact:'ارتباط با ما',login:'ورود',register:'ساخت حساب',forgot:'بازیابی رمز عبور',verify:'تأیید ایمیل', 'profile-setup':'تکمیل پروفایل',goals:'هدف‌گذاری یادگیری',assessment:'آزمون تعیین سطح',result:'نتیجه ارزیابی',dashboard:'نمای کلی',courses:'دوره‌های زبان',path:'مسیر یادگیری',practice:'تمرین‌ها',skills:'مهارت‌های من',review:'مرور هوشمند',tests:'آزمون‌های پیشرفت',reports:'گزارش عملکرد',achievements:'دستاوردها',profile:'پروفایل من',settings:'تنظیمات',admin:'نمای کلی مدیریت','admin-users':'مدیریت کاربران','admin-questions':'بانک سؤال','admin-content':'مدیریت محتوا','admin-analytics':'تحلیل و گزارش‌ها','admin-courses':'دوره‌ها و محتوای آموزشی','owner-access':'ورود خصوصی مدیر',privacy:'حریم خصوصی',terms:'شرایط استفاده'}
const enNames: Record<Route,string> = {home:'Home',about:'About VazhYar',method:'Our method',levels:'Language levels',features:'Features',faq:'FAQ',contact:'Contact',login:'Log in',register:'Create account',forgot:'Reset password',verify:'Email verification','profile-setup':'Profile setup',goals:'Learning goals',assessment:'Placement test',result:'Assessment result',dashboard:'Overview',courses:'Language courses',path:'Learning path',practice:'Practice',skills:'My skills',review:'Smart review',tests:'Progress tests',reports:'Reports',achievements:'Achievements',profile:'My profile',settings:'Settings',admin:'Admin overview','admin-users':'User management','admin-questions':'Question bank','admin-content':'Content management','admin-analytics':'Analytics','admin-courses':'Course library','owner-access':'Owner access',privacy:'Privacy',terms:'Terms'}
const studentNav: Route[]=['courses','dashboard','path','practice','review','skills']
const adminNav: Route[]=['admin','admin-users','admin-questions','admin-content','admin-analytics','admin-courses']
const IconMap: Record<string, any> = {dashboard:LayoutDashboard,courses:BookOpen,path:Compass,practice:Zap,skills:BarChart3,review:Brain,tests:ClipboardList,reports:BarChart3,achievements:Trophy,profile:User,settings:Settings,admin:LayoutDashboard,'admin-users':Users,'admin-questions':ClipboardList,'admin-content':BookOpen,'admin-analytics':BarChart3,'admin-courses':BookOpen}
const sampleQuestions = [{q:'Choose the correct sentence.',opts:['She go to school.','She goes to school.','She going school.','She gone to school.'],answer:1},{q:'What is the opposite of “early”?',opts:['Fast','Late','Soon','Quick'],answer:1},{q:'I have lived here ___ 2020.',opts:['for','during','since','from'],answer:2}]
function readRoute(): Route { const segment=location.pathname.slice(1).split('/')[0]; const raw=(segment==='_owner'?'owner-access':segment) as Route; return routes.includes(raw)?raw:'home' }
export default function App(){
 const [route,setRoute]=useState<Route>(readRoute); const [locale,setLocale]=useState<Locale>('fa'); const [theme,setTheme]=useState<Theme>(()=>(localStorage.getItem('vazhyar-theme') as Theme)||'light'); const [menu,setMenu]=useState(false); const [qIndex,setQIndex]=useState(0); const [answers,setAnswers]=useState<Record<number,number>>({}); const [notice,setNotice]=useState(''); const [ownerStatus,setOwnerStatus]=useState<'idle'|'checking'|'ok'>('idle')
 const rtl=locale==='fa'; const names=rtl?faNames:enNames
 useEffect(()=>{if(!adminNav.includes(route))return;const token=sessionStorage.getItem('vazhyar-owner-token');if(!token){sessionStorage.removeItem('vazhyar-owner-token');history.replaceState({},'', '/_owner');setRoute('owner-access');return}setOwnerStatus('checking');const api=(import.meta.env.VITE_ADMIN_API_URL as string|undefined)||'';if(!api){sessionStorage.removeItem('vazhyar-owner-token');history.replaceState({},'', '/_owner');setRoute('owner-access');return}fetch(api+'/auth/session',{headers:{Authorization:'Bearer '+token}}).then(r=>{if(!r.ok)throw new Error('Unauthorized');setOwnerStatus('ok')}).catch(()=>{sessionStorage.removeItem('vazhyar-owner-token');setOwnerStatus('idle');history.replaceState({},'', '/_owner');setRoute('owner-access')})},[route])
 useEffect(()=>{const onHash=()=>{setRoute(readRoute());setMenu(false);window.scrollTo(0,0)};const onLink=(event:MouseEvent)=>{const target=event.target as HTMLElement;const anchor=target.closest('a');if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||anchor.target==='_blank')return;const url=new URL(anchor.href,location.href);if(url.origin!==location.origin)return;const path=url.pathname.replace(/^\/+|\/+$/g,'');const next=((path==='_owner'?'owner-access':path)||'home') as Route;if(!routes.includes(next))return;event.preventDefault();history.pushState({},'',next==='home'?'/':'/'+next);setRoute(next);setMenu(false);window.scrollTo({top:0,behavior:'smooth'})};window.addEventListener('popstate',onHash);document.addEventListener('click',onLink);return()=>{window.removeEventListener('popstate',onHash);document.removeEventListener('click',onLink)}},[])
 useEffect(()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const selector='[data-reveal],.section-heading,.feature-card,.method-step,.level-node,.showcase-window,.learner-start-card,.stat-card,.panel,.content-panel,.info-card,.inline-cta,.auth-card,.assessment-card,.result-card,.language-course-card'
  const els=Array.from(document.querySelectorAll<HTMLElement>(selector))
  if(reduce||!('IntersectionObserver' in window)){els.forEach(el=>el.classList.add('is-in'));return}
  els.forEach(el=>el.classList.add('reveal'))
  const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-in');io.unobserve(entry.target)}})},{rootMargin:'0px 0px -2% 0px',threshold:.01})
  els.forEach(el=>{const group=el.parentElement?Array.from(el.parentElement.querySelectorAll<HTMLElement>(':scope > *')).filter(node=>node.classList.contains('reveal')):[];const index=group.indexOf(el);el.style.setProperty('--d',`${Math.max(0,Math.min(index,6))*70}ms`);io.observe(el)})
  return ()=>io.disconnect()
 },[route])
 useEffect(()=>{
  const bar=document.querySelector<HTMLElement>('.topbar')
  const onScroll=()=>bar?.classList.toggle('is-scrolled',window.scrollY>10)
  onScroll();window.addEventListener('scroll',onScroll,{passive:true})
  return ()=>window.removeEventListener('scroll',onScroll)
 },[route])
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const onMove=(event:PointerEvent)=>{
   const target=(event.target as HTMLElement)?.closest?.('.feature-card,.language-course-card') as HTMLElement|null
   if(target){const rect=target.getBoundingClientRect();target.style.setProperty('--mx',`${event.clientX-rect.left}px`);target.style.setProperty('--my',`${event.clientY-rect.top}px`)}
   const hero=document.querySelector<HTMLElement>('.hero-art')
   if(hero){const rect=hero.getBoundingClientRect();hero.style.setProperty('--mx',String((event.clientX-rect.left)/rect.width-.5));hero.style.setProperty('--my',String((event.clientY-rect.top)/rect.height-.5))}
  }
  window.addEventListener('pointermove',onMove,{passive:true})
  return ()=>window.removeEventListener('pointermove',onMove)
 },[])
 useEffect(()=>{syncEnglishProgress(curriculumLessons.length)},[])
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=rtl?'rtl':'ltr';document.documentElement.dataset.theme=theme;localStorage.setItem('vazhyar-theme',theme)},[locale,rtl,theme])
 useEffect(()=>{const title=names[route]+' | واژیار VazhYar';document.title=title;let description=document.querySelector('meta[name="description"]');if(!description){description=document.createElement('meta');description.setAttribute('name','description');document.head.appendChild(description)}description.setAttribute('content',route==='home'?'واژیار؛ مسیر هوشمند و شخصی‌سازی‌شده یادگیری زبان انگلیسی برای فارسی‌زبانان.':names[route]+'؛ '+(locale==='fa'?'تجربه یادگیری زبان انگلیسی با مسیر شخصی‌سازی‌شده.':'Personalized English learning with VazhYar.'));const privateRoute=['login','register','forgot','verify','profile-setup','goals','assessment','result',...studentNav,'profile','settings',...adminNav,'owner-access'].includes(route);let meta=document.querySelector('meta[name="robots"]');if(!meta){meta=document.createElement('meta');meta.setAttribute('name','robots');document.head.appendChild(meta)}meta.setAttribute('content',privateRoute?'noindex,nofollow':'index,follow,max-image-preview:large')},[route,locale])
 const go=(r:Route)=>{history.pushState({},'',r==='home'?'/':r==='owner-access'? '/_owner':'/'+r);setRoute(r);setMenu(false);window.scrollTo({top:0,behavior:'smooth'})}
 const text=(fa:string,en:string)=>rtl?fa:en
 return <div className={"app-shell "+(studentNav.includes(route)||adminNav.includes(route)?"workspace-mode":"")}>
 <header className="topbar"><div className="topbar-inner"><a href="/home" className="brand"><span className="brand-mark"><BookOpen/></span><span><b>واژیار</b><small>VAZHYAR</small></span></a><nav className="public-nav">{(['method','features','levels','faq'] as Route[]).map(r=><a key={r} href={'/'+r}>{names[r]}</a>)}</nav><div className="top-actions"><button className="icon-button" aria-label="Theme" onClick={()=>setTheme(theme==='light'?'dark':'light')}>{theme==='light'?<Moon/>:<Sun/>}</button><button className="locale-button" onClick={()=>setLocale(rtl?'en':'fa')}><Languages size={16}/>{rtl?'EN':'فا'}</button><a className="text-button" href="/login">{names.login}</a><a className="primary-button compact" href="/register">{names.register}<ArrowLeft size={15}/></a><button className="icon-button mobile-only" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div></div></header>
 {menu&&<nav className="mobile-menu">{(['method','features','levels','faq','login','register'] as Route[]).map(r=><a href={'/'+r} key={r}>{names[r]}</a>)}</nav>}
 {route==='owner-access'?<OwnerAccessPage rtl={rtl}/>:route==='home'?<HomePage rtl={rtl} go={go}/>:['about','method','levels','features','faq','contact','privacy','terms'].includes(route)?<PublicPage route={route} rtl={rtl} go={go}/>:['login','register','forgot','verify','profile-setup','goals'].includes(route)?<AuthPage route={route} rtl={rtl} notify={setNotice}/>:route==='assessment'?<AssessmentPage rtl={rtl} index={qIndex} setIndex={setQIndex} answers={answers} setAnswers={setAnswers} go={go}/>:route==='result'?<ResultPage rtl={rtl} go={go}/>:(adminNav.includes(route)&&ownerStatus!=='ok'?<main className="owner-loading">در حال بررسی دسترسی مدیر…</main>:<Workspace route={route} rtl={rtl} go={go}/>)}
 {notice&&<div className="toast" role="status">{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
 <footer className="site-footer"><div className="footer-inner"><a className="brand" href="/home"><span className="brand-mark"><BookOpen/></span><span><b>واژیار</b><small>VAZHYAR</small></span></a><p>{text('یادگیری عمیق‌تر، مسیر روشن‌تر.','Deeper learning. A clearer path.')}</p><div><a href="/privacy">{text('حریم خصوصی','Privacy')}</a><a href="/terms">{text('شرایط استفاده','Terms')}</a><a href="/contact">{names.contact}</a></div><small>© {new Date().getFullYear()} VazhYar</small></div></footer>
 </div>
}

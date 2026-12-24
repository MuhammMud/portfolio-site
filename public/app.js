const $=s=>document.querySelector(s), links=[...document.querySelectorAll('nav a')], resume='Muhammad-Mudassir-PM-Resume.pdf',git='https://github.com/MuhammMud/',sub='https://msmudassir.substack.com/'
const social='<div class="social"><a href="mailto:msmudassir314@gmail.com" aria-label="Email Muhammad" title="Email"><svg viewBox="0 0 24 24" fill="none"><path d="M2 4H22V20H2Z M2 5L12 13L22 5" stroke="currentColor" fill="none" stroke-width="1.8"/></svg></a><a target="_blank" rel="noopener noreferrer" href="https://linkedin.com/in/msmudassir/" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24"><path d="M2 8h4v14H2zM4 1a2.4 2.4 0 1 1 0 4.8A2.4 2.4 0 1 1 4 1M9 8h4v2q2-3 5-2.3 4 .5 4 6V22h-4v-8q0-3-2.5-3T13 14v8H9z"/></svg></a><a target="_blank" rel="noopener noreferrer" href="'+sub+'" aria-label="Substack" title="Substack"><svg viewBox="0 0 24 24"><path d="M2 1h20v2H2zM2 6h20v2H2zM2 11h20v12l-10-6-10 6z"/></svg></a><a target="_blank" rel="noopener noreferrer" href="'+git+'">GitHub</a><a target="_blank" rel="noopener noreferrer" href="'+resume+'">Résumé</a></div>'
const projects=[
['Rutgers Simulator','Walk or bike around Rutgers’ College Avenue campus in this browser game.','https://rutgers-simulator.netlify.app/','rutgers-simulator'],
['DraftIQ','A computer vision tool that reads League of Legends drafts and explains how each pick fits the team.','https://draftiq-demo.shehryar-mudassir123.chatgpt.site','DraftIQ'],
['Personal Notch','A Mac utility for music, calendars, reminders and focus sessions.','https://lnkd.in/p/eJzX3yzq'],
['Prediction Market Fees','Compare trading costs across prediction markets.','https://prediction-market-analysis.netlify.app/'],
['Bookshelf','Find books, track reading and keep notes.','https://bookshelf-beta-five.vercel.app/','bookshelf'],
['CommuterCopilot','A terminal briefing for NJ Transit riders with train updates and service advisories.',null,'commutercopilot'],
['Black Swan Index','An interactive look at market shocks, false alarms and hindsight.',null,'black-swan-index']]
const work=[
['Capital One','At Capital One, I work on model post-training and safety. I focus on anti-money laundering (AML), fraud detection, and Know Your Customer (KYC) models as part of the Capital One–Discover merger, which affects more than 10 million customers and over $20 billion in assets.','Product Manager, Data Decisions & AI'],
['Accenture','I worked as a product manager and operations liaison, focusing on early-stage startups and late-stage companies preparing to go public. One of my favorite projects was helping a large U.S. bank rebuild its compliance ledger. We cut the number of exceptions requiring manual review by 80%.','Product Manager, Venture and Tech'],
['MH Threads','I led growth and operations at MH Threads, an early-stage e-commerce startup. After interviewing 30+ merchants, I redesigned our onboarding experience, raising merchant activation from 30% to 45%. Our monthly active user base grew from 500 to 2,500.','Product Manager, Ecommerce SaaS'],
['YM','I helped grow a national youth mentorship community through outreach, introducing more young people to the program.','Youth mentorship and outreach']]
const paper=['Testing stock-trading signals after costs','Dec 2026','https://mmudassir.com/research/trading-cost-study/']
const essays=[
 [
  "Agents and the consumer market",
  "Dec 2026",
  "https://msmudassir.substack.com/p/agents-and-the-consumer-market"
 ],
 [
  "Timshel",
  "Nov 2026",
  "https://msmudassir.substack.com/p/timshel"
 ],
 [
  "What Happens When Everything Becomes a Bet (Part: 2/2)",
  "May 2026",
  "https://msmudassir.substack.com/p/what-happens-when-everything-becomes-728"
 ],
 [
  "What Happens When Everything Becomes a Bet (Part: 1/2)",
  "Apr 2026",
  "https://msmudassir.substack.com/p/what-happens-when-everything-becomes"
 ],
 [
  "Stablecoins & U.S. Banks: Why 2025 Is a Turning Point",
  "Jun 2025",
  "https://msmudassir.substack.com/p/stablecoins-and-us-banks-why-2025"
 ],
 [
  "Rebuilding Islamic Finance From the Infrastructure Layer Up",
  "Jun 2025",
  "https://msmudassir.substack.com/p/rebuilding-islamic-finance-from-the"
 ],
 [
  "Tackling Emerging Markets",
  "Feb 2025",
  "https://msmudassir.substack.com/p/tackling-emerging-markets"
 ],
 [
  "Understanding Stablecoins",
  "Nov 2024",
  "https://msmudassir.substack.com/p/understanding-stablecoins"
 ],
 [
  "Understanding Card Payments",
  "Nov 2024",
  "https://msmudassir.substack.com/p/understanding-card-payments"
 ],
 [
  "Ribā: Islamic Financial Ethics in Modern Contexts",
  "Aug 2024",
  "https://msmudassir.substack.com/p/riba-islamic-financial-ethics-in"
 ],
 [
  "How To Befriend The Next Terminator",
  "Jun 2024",
  "https://msmudassir.substack.com/p/how-to-befriend-the-next-terminator"
 ],
 [
  "A Casual Guide to Basel III's Changes",
  "Apr 2024",
  "https://msmudassir.substack.com/p/a-casual-guide-to-basel-iiis-changes"
 ],
 [
  "What's in the Name?",
  "Apr 2024",
  "https://msmudassir.substack.com/p/whats-in-the-name"
 ],
 [
  "A Look at BNPL",
  "Mar 2024",
  "https://msmudassir.substack.com/p/a-look-at-bnpl"
 ],
 [
  "Arc: From The Browser Company",
  "Mar 2024",
  "https://msmudassir.substack.com/p/arc-from-the-browser-company"
 ],
 [
  "BILT Rewards — A Look",
  "Feb 2024",
  "https://msmudassir.substack.com/p/bilt-rewards-a-look-1fd6bb5ed1aa"
 ],
 [
  "China & Luxury — A complicated story.",
  "Sep 2023",
  "https://msmudassir.substack.com/p/china-luxury-a-complicated-story-d2268912851e"
 ],
 [
  "THE PHOTOGRAPHER AND THE PICTURE",
  "Oct 2020",
  "https://msmudassir.substack.com/p/the-photographer-and-the-picture-9c2a524fe0bf"
 ]
]
const places=['Khyber Pakhtunkhwa, Pakistan','Faisal Mosque, Islamabad','Montauk Point, Long Island','Princeton, New Jersey','Rutgers University, New Brunswick','Manhattan, New York City']
let book=0,page,scene=Math.floor(Math.random()*places.length),paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let project=0
const projectScenes=[
'A playable recreation of Rutgers’ College Avenue campus',
'Drafting a balanced League of Legends team',
'Music and productivity controls in the MacBook notch',
'Comparing prediction market trading fees',
'A reading tracker and book journal',
'NJ Transit train times and service alerts',
'Market crashes and false alarms in hindsight']
let role=0
const workScenes=[
'Model safety during the Capital One–Discover merger',
'Automating payment reconciliation across five networks',
'Improving merchant onboarding and growing the user base',
'Growing a national youth mentorship network']
function portfolioIndex(isWork){
const items=isWork?work:projects
return '<div class="project-layout"><div role="group" aria-label="Select a '+(isWork?'role':'project')+'" id="project-list">'+items.map(([title],i)=>'<button class="entry"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+title+'</b></button>').join('')+'</div><div id="description" aria-live="polite"></div></div>'
}
function bindPortfolio(isWork){
const options=[...$('#project-list').children]
function selectItem(i){
if(isWork)role=i;else project=i
options.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
const [title,description,url,repo]=(isWork?work:projects)[i]
$('#description').innerHTML=isWork?'<p class="role-title">'+work[i][2]+'</p><p>'+description+'</p>':'<p>'+description+'</p><div class="access">'+(url?'<a target="_blank" rel="noopener noreferrer" href="'+url+'">View project</a>':'')+(repo?'<a target="_blank" rel="noopener noreferrer" href="'+git+repo+'">Source code</a>':'')+'</div>'
draw()
if(!isWork && innerWidth<=750){
 const row=options[i],list=row.parentElement
 if(row.offsetTop<list.scrollTop)list.scrollTop=row.offsetTop
 else if(row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop+row.offsetHeight-list.clientHeight
}
}
options.forEach((el,i)=>{
el.onclick=()=>selectItem(i)
el.onkeydown=e=>{
const index={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:options.length-1}[e.key]
if(index===undefined)return
e.preventDefault()
const next=Math.min(options.length-1,Math.max(index,0))
options[next].focus()
selectItem(next)
}
})
selectItem(isWork?role:project)
}
function projectArtwork(g,w,h){
const isWork=page.hash==='#work',index=isWork?role:project
if(isWork && index===1){
const city=imgs[7]
if(!city.naturalWidth)return
g.imageSmoothingQuality='high'
const width=Math.max(w,h*3.25)
g.drawImage(city,(w-width)/2,0,width,h)
return
}
const im=imgs[isWork?6:4]
if(!im.naturalWidth)return
const edge=isWork?[0,122,243,360,480]:[0,143,269,392,509,629,738,840],unit=im.naturalHeight/edge.at(-1)
const top=(edge[index]+1)*unit,height=(edge[index+1]-edge[index]-2)*unit
g.imageSmoothingQuality='high'
const width=Math.max(w,Math.round(h*(isWork?3.45:4.25)))
g.drawImage(im,0,top,im.naturalWidth,height,(w-width)/2,0,width,h)
}

const songs=[["Let It Happen","Tame Impala","https://open.spotify.com/track/2X485T9Z5Ly0xyaghN73ed?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=44b74e56-18c0-4b2f-b26c-cb5eff714c0d"],["Ghost Town","Kanye West, PARTYNEXTDOOR","https://open.spotify.com/track/7vgTNTaEz3CsBZ1N4YQalM?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=1d85bf03-805f-475d-b1ee-7404cb4b04af"],["Pyramids","Frank Ocean","https://open.spotify.com/track/4QhWbupniDd44EDtnh2bFJ?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=cfd3b094-2454-45e9-a0c6-b8deb296016d"],["The End Of The World","SIENNA SPIRO","https://open.spotify.com/track/5TD9DWILo3k2FG7GmxyXML?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=b5dd0cb4-3dce-4933-8470-5ec27bf88d7a"],["Sign of the Times","Harry Styles","https://open.spotify.com/track/5Ohxk2dO5COHF1krpoPigN?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=c91fc27d-c514-4fb2-bd46-326ecb75b501"],["Money Trees","Kendrick Lamar, Jay Rock","https://open.spotify.com/track/2HbKqm4o0w5wEeEFXm2sD4?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=41f8b26d-32a3-434e-8809-b3b9dfde8457"],["Meridian","Dave, Tiakola","https://open.spotify.com/track/7uilb01TiHfrsk1HGCB98V?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=15b6fcc0-032e-4c99-827e-1f8e06e0c8bc"],["Work Out","J. Cole","https://open.spotify.com/track/2wAJTrFhCnQyNSD3oUgTZO?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=9d551cc0-97bb-4adc-bc74-595fa8187a98"],["Fly Me To The Moon","Frank Sinatra, Count Basie","https://open.spotify.com/track/7FXj7Qg3YorUxdrzvrcY25?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=517c657e-75e9-4365-ab90-82e654b76525"],["Forever","Drake, Kanye West, Lil Wayne, Eminem","https://open.spotify.com/track/3qjKqmA2YeH0a8DRoKj8iy?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=49dc6436-cb4c-41b5-9f25-ff7882ca07e3"],["Smalltown Boy","Bronski Beat","https://open.spotify.com/track/5vmRQ3zELMLUQPo2FLQ76x?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=6e5b735a-21b9-484f-89f5-9ef2f9efee83"],["Take on Me","a-ha","https://open.spotify.com/track/2WfaOiMkCvy7F5fcp2zZ8L?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=a8510b05-1703-4e53-a624-4b112cb52314"],["In the Air Tonight","Phil Collins","https://open.spotify.com/track/18AXbzPzBS8Y3AkgSxzJPb?utm_source=openai&utm_medium=chatgpt&go=1&nap_web=1&request_id=b10908dd-85f7-4ff1-8b3e-1699798cb14d"]]
// Map Spotify track IDs to supplied audio files deployed alongside this page.
const previewFiles=new Map()
let leaveMusic=()=>{}
function mountPlayer(){
 const player=$('.deck'), play=$('#play-preview'), seek=$('#preview-position'), time=$('#preview-clock'), status=$('#player-status')
 let audio
 const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 function state(playing){
  player.classList.toggle('playing',playing)
  play.textContent=playing?'Pause':'Play preview'
 }
 function clear(){
  const old=audio
  audio=null
  if(old){old.pause();old.removeAttribute('src');old.load()}
  state(false)
  seek.value=0
  seek.disabled=true
  time.textContent=''
  status.textContent=''
  $('#transport').hidden=true
 }
 function failed(){
  clear()
  status.textContent='Preview unavailable'
 }
 function toggle(){
  const current=audio
  if(!current)return
  if(!current.paused){current.pause();return}
  if(current.ended)current.currentTime=0
  current.play().catch(error=>{if(current===audio&&error.name!=='AbortError')failed()})
 }
 play.onclick=toggle
 seek.oninput=()=>{if(audio)audio.currentTime=Number(seek.value)}
 leaveMusic=clear
 return function load(url,continuePlaying){
  clear()
  const file=previewFiles.get(new URL(url).pathname.split('/').pop())
  if(!file)return
  const current=audio=new Audio()
  $('#transport').hidden=false
  const on=(event,fn)=>current.addEventListener(event,()=>{if(current===audio)fn()})
  on('playing',()=>state(true))
  for(const event of ['pause','ended','waiting','seeking','emptied'])on(event,()=>state(false))
  on('error',failed)
  function update(){
   if(!Number.isFinite(current.duration)||current.duration<=0)return
   seek.disabled=false
   seek.max=current.duration
   seek.value=current.currentTime
   time.textContent=format(current.currentTime)+' / '+format(current.duration)
  }
  on('loadedmetadata',update)
  on('timeupdate',update)
  current.preload='metadata'
  current.src=file
  if(continuePlaying)toggle()
 }
}

const covers={"2X485T9Z5Ly0xyaghN73ed":["Currents","https://i.scdn.co/image/ab67616d0000b2739e1cfc756886ac782e363d79"],"7vgTNTaEz3CsBZ1N4YQalM":["ye","https://i.scdn.co/image/ab67616d0000b2730cd942c1a864afa4e92d04f2"],"5TD9DWILo3k2FG7GmxyXML":["The End Of The World (From “Avengers: Doomsday”)","https://i.scdn.co/image/ab67616d0000b27330f4e9f1df826d5d2da6af34"],"5Ohxk2dO5COHF1krpoPigN":["Harry Styles","https://i.scdn.co/image/ab67616d0000b2733f8b8a9c71b2bd2f3019940b"],"2HbKqm4o0w5wEeEFXm2sD4":["good kid, m.A.A.d city","https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797"],"7uilb01TiHfrsk1HGCB98V":["Meridian & Special","https://i.scdn.co/image/ab67616d0000b273260d61330db296a0346f2df6"],"2wAJTrFhCnQyNSD3oUgTZO":["Cole World: The Sideline Story","https://i.scdn.co/image/ab67616d0000b27399da48a530f6ca2ef86da3cc"],"4QhWbupniDd44EDtnh2bFJ":["channel ORANGE","https://i.scdn.co/image/ab67616d0000b2737aede4855f6d0d738012e2e5"],"7FXj7Qg3YorUxdrzvrcY25":["Nothing But The Best (2008 Remastered)","https://i.scdn.co/image/ab67616d0000b273b81d66d1416afa139d12767b"],"3qjKqmA2YeH0a8DRoKj8iy":["Forever","https://i.scdn.co/image/ab67616d0000b273b6f32be7f8dcbb4f00041c7d"],"5vmRQ3zELMLUQPo2FLQ76x":["The Age of Consent","https://i.scdn.co/image/ab67616d0000b2732ec4aea38b44eba9756767fa"],"2WfaOiMkCvy7F5fcp2zZ8L":["Hunting High and Low","https://i.scdn.co/image/ab67616d0000b273e8dd4db47e7177c63b0b7d53"],"18AXbzPzBS8Y3AkgSxzJPb":["Face Value (Deluxe Editon)","https://i.scdn.co/image/ab67616d0000b2738a1d7cf42a84b10bd1ff8e56"]}
let track=0
function musicPage(){
return '<div class="crate"><div class="song-window"><div class="list" role="group" aria-label="Choose a track">'+songs.map(([title,artist],i)=>'<button class="entry"><span>'+String(i+1).padStart(2,'0')+'</span><span><b>'+title+'</b> <em>'+artist+'</em></span></button>').join('')+'</div></div><div class="deck"><a class="art-link" target="_blank" rel="noopener noreferrer"></a><div class="track-info" aria-live="polite"><div id="transport" hidden><div class="progress"><input type="range" min="0" value="0" step="0.1" aria-label="Preview position" id="preview-position"><small id="preview-clock"></small></div><button id="play-preview">Play preview</button></div><div class="skip-song"><button id="prev-song">Previous</button><button id="next-song">Next</button></div><a target="_blank" rel="noopener noreferrer"></a><small id="player-status"></small></div></div></div>'
}
function bindMusic(){
const list=$('.crate .list'),rows=[...list.children]
function updateEdges(){
 list.classList.toggle('more-above',list.scrollTop>1)
 list.classList.toggle('more-below',list.scrollTop+list.clientHeight<list.scrollHeight-1)
}
list.addEventListener('scroll',updateEdges,{passive:true})
const layoutObserver=new ResizeObserver(updateEdges)
layoutObserver.observe(list)
const loadPreview=mountPlayer(),release=leaveMusic
leaveMusic=()=>{layoutObserver.disconnect();release()}
function pick(i){
const resume=$(".deck").classList.contains("playing")
track=i
rows.forEach((row,j)=>row.setAttribute('aria-pressed',j===i))
const [name,artist,url]=songs[i],a=$('.track-info a')
loadPreview(url,resume);a.href=url;a.textContent='Open on Spotify';a.setAttribute('aria-label','Open '+name+' by '+artist+' on Spotify')
const art=$('.art-link')
const [album,src]=covers[new URL(url).pathname.split('/').pop()]||[name,null]
art.href=url
art.setAttribute('aria-label','Open '+name+' by '+artist+' on Spotify')
art.textContent=name
if(src){
 const image=new Image()
 image.alt=name+' cover'
 image.referrerPolicy='no-referrer'
 image.onerror=()=>{if(art.contains(image))art.textContent=name}
 image.src=src
 art.replaceChildren(image)
}
const top=rows[i].offsetTop,bottom=top+rows[i].offsetHeight
if(top<list.scrollTop+18)list.scrollTop=Math.max(0,top-18)
else if(bottom>list.scrollTop+list.clientHeight-18)list.scrollTop=bottom-list.clientHeight+18
updateEdges()
}
rows.forEach((el,i)=>{el.onclick=()=>pick(i);el.onkeydown=e=>{
if(!['ArrowDown','ArrowUp'].includes(e.key))return
e.preventDefault()
const n=(i+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length
rows[n].focus({preventScroll:true});pick(n)
}})
$('#prev-song').onclick=()=>pick((track+rows.length-1)%rows.length)
$('#next-song').onclick=()=>pick((track+1)%rows.length)
pick(track)
}

function render(){
leaveMusic();leaveMusic=()=>{}
if(location.hash==='#princeton')scene=3
if(location.hash==='#long-island'){scene=2;flight=0}
if(['#writing','#bookshelf/essays','#bookshelf/books'].includes(location.hash)){book=location.hash==='#bookshelf/books'?0:starts[1];history.replaceState(null,'','#bookshelf')}
page=links.find(a=>a.hash===location.hash)||links[0]
links.forEach(a=>a===page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
let key=page.hash.slice(1), body='',shelf=key==='bookshelf'
if(key==='home')body='<p>I’m a data and AI product manager at <a href="#work">Capital One</a>. I work on model post-training and safety for the Discover merger.</p><p>Before that, I worked on consumer strategy at Accenture and led growth and operations at MH Threads.</p><p>Outside work, I <a href="#bookshelf/essays">write about finance</a> and build <a href="#projects">side projects</a>, including a playable version of Rutgers, where I studied biomedical science and psychology.</p><p>If you’d like to chat about anything here or just say hi, <a href="mailto:msmudassir314@gmail.com">drop me a line</a>.</p>'+social
if(key==='music')body=musicPage()
const isWork=key==='work',portfolio=isWork||key==='projects'
if(portfolio)body=portfolioIndex(isWork)+(isWork?social:'')
document.body.classList.toggle('list-page',shelf||key==='projects')
document.body.classList.toggle('music',key==='music');document.body.classList.toggle('shelf',shelf||portfolio);if(shelf)body=indexMarkup()
let title=key==='home'?'Muhammad Mudassir':page.textContent
document.title=title+(key==='home'?'':' · Muhammad Mudassir')
$('#content').innerHTML='<section><h1>'+title+'</h1>'+body+'</section>'
$('#change').hidden=shelf||portfolio
if(key==='music')bindMusic()
if(portfolio)bindPortfolio(isWork);else if(shelf)bindShelf();else draw()
scheduleScene()
window.scrollTo(0,0)
}
const catalogue=books.concat([...essays,paper].map(([title,date,url])=>[title,'Muhammad Mudassir',url.startsWith('https')?url:sub+'p/'+url,date]))
const categories=['Books','Essays','Papers'],starts=[0,books.length,books.length+essays.length]
const scenes=['The Acropolis above Athens','An oak above the Salinas Valley','A chain of blocks suspended over mountains','A central bank on a city street','A card passing through a payment terminal','London from the Thames','A mosque courtyard','A brass armillary sphere and books','A green light across the bay','A trident in a breaking wave','A castle high above a lake','An ornate portrait framed by vines','The skyline of Florence','A balloon over mountain peaks','A candle at a winter window','A snowy staircase below street level','Two paths through a valley','Dice rolling across dunes','A racehorse at the grandstand','A coin between banks','An arcade of pointed arches','Stock selection and exit timing after trading costs']
const category=i=>i<starts[1]?0:i<starts[2]?1:2
const essayArt=[22,16,17,18,19,20,23,24,25,26,27,28,29,30,31,32,33,34]
scenes.push('An AI shopping assistant','Trade and emerging markets','Stablecoins bridging two financial systems','Card payments at a coffee shop','The ethics of interest','A human and a robot shake hands','The foundations of banking regulation','A feather and a gold card','Paying in installments','Surfing the web','Rent and rewards','Luxury goods in Shanghai','A landscape through the lens')
scenes.push('Paul Graham at his computer','A startup takes flight','The power grid behind AI data centers')
scenes.push('Two lines of equal length','Guanabara Bay, Rio de Janeiro','Feynman’s safecracking days at Los Alamos')
function artIndex(){return category(book)===1?essayArt[book-starts[1]]:category(book)===2?21:(books[book][4]??35)}
function escapeText(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function indexMarkup(){
return '<div class="cats" role="group" aria-label="Browse by category">'+categories.map(c=>'<button>'+c+'</button>').join('')+'</div><div class="list" role="region" aria-label="Bookshelf index">'+catalogue.map(([title,a,,date],i)=>{const t=escapeText(title);return '<button class="entry" aria-label="'+t+' — '+a+'"><span>'+String(i-starts[category(i)]+1).padStart(2,'0')+'</span><span><b>'+t+'</b> <em>'+(category(i)===1?date:books[i]?.[4]===2?'Arvind Narayanan et al.':a)+'</em></span></button>'}).join('')+'</div><div class="access"><a target="_blank" rel="noopener noreferrer" id="open"></a></div>'
}
function bindShelf(){
const list=$('.list'),rows=[...list.children],tabs=[...$('.cats').children]
function select(i,focus=false){
book=i;let group=category(i)
tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===group))
rows.forEach((b,k)=>{b.hidden=category(k)!==group;b.setAttribute('aria-pressed',i===k);b.tabIndex=i===k?0:-1})
const row=rows[i]
if(focus)row.focus({preventScroll:true})
list.scrollTop=row.offsetTop-(list.clientHeight-row.offsetHeight)/2
$('#open').href=catalogue[i][2];$('#open').textContent=['View book','Read essay','Read paper'][group]
$('#open').setAttribute('aria-label',$('#open').textContent+' · '+catalogue[i][0])
$('#place').setAttribute('aria-live','polite')
draw()
}
tabs.forEach((b,k)=>b.onclick=()=>select(starts[k]))
rows.forEach((b,i)=>{b.onclick=()=>select(i);b.onkeydown=e=>{
const first=starts[category(i)],last=(starts[category(i)+1]??rows.length)-1
let n=({ArrowDown:i+1,ArrowUp:i-1,Home:first,End:last})[e.key]
if(n!==undefined){e.preventDefault();select(Math.max(first,Math.min(last,n)),true)}
}})
select(book)
}
// Draw into the same low-resolution sampling canvas as the landscape sheets.
function drawPortrait(g,w,h){
 // Preserve the photograph’s aspect ratio on both character grids.
 const width=w*cw*100/(h*ch)
 g.save()
 g.translate(w/2,0)
 g.scale(w/width,h/100)
  const photo=pgPhoto
  if(!photo.src)photo.src='paul-graham.jpg'
  if(photo.naturalWidth){
   const span=Math.min(width,280), height=360
   const sx=Math.max(0,Math.min(1024-span*height/100,500-span*height/200))
   const sw=Math.min(1024,height*span/100)
   g.drawImage(photo,sx,85,sw,height,-span/2,0,span,100)
   const fade=g.createLinearGradient(-span/2,0,span/2,0)
   for(const [x,a] of [[0,1],[.16,0],[.84,0],[1,1]])fade.addColorStop(x,'rgba(255,255,255,'+a+')')
   g.fillStyle=fade;g.fillRect(-span/2,0,span,100)
   const top=g.createLinearGradient(0,0,0,15)
   top.addColorStop(0,'white');top.addColorStop(1,'rgba(255,255,255,0)')
   g.fillStyle=top;g.fillRect(-span/2,0,span,15)
  }
 g.restore()
}
function bookVignette(g,w,h,id){
 const span=w*cw*100/(h*ch),edge=span/2
 const ink='#183249',gold='#efac49',rust='#c45b37',teal='#337884'
 g.save();g.translate(w/2,0);g.scale(w/span,h/100)
 function disc(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()
 }
 function line(c,size,x,y,u,v){
  g.strokeStyle=c;g.lineWidth=size;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 if(id===38){
  // Müller-Lyer illusion. The horizontal strokes are exactly equal.
  const a=Math.min(58,edge-21)
  for(const sign of [-1,1]){
   const y=47+sign*19
   line(ink,4,-a,y,a,y)
   for(const side of [-1,1])for(const dy of [-13,13])
    line(sign<0?rust:teal,4,side*a,y,side*(a+sign*14),y+dy)
  }
  for(let x=-Math.ceil(edge);x<edge;x+=5)
   line(ink,1.4,x,100,x,100-(x%25?6:13))
 }else if(id===39){
  // Guanabara Bay, with Sugarloaf and a sailing boat.
  disc(-36,28,16,'#ffca73')
  for(let x=-Math.ceil(edge);x<=edge;x++){
   const y=52+8*Math.sin(x/19)+4*Math.sin(x/8)
   line('#9ebeb9',1.2,x,y,x,70)
   const cliff=66-50*Math.exp(-Math.pow((x-28)/17,4))-13*Math.cos(x/24)+Math.sin(x*3)
   line(teal,1.2,x,cliff,x,71)
   if(cliff<60)line(ink,1.2,x,cliff+(43-x)*1.3+6,x,71)
  }
  g.fillStyle='#7eacb2';g.fillRect(-edge,70,span,30)
  for(let i=0;i<200;i++){
   const x=edge*Math.sin(i*13),y=71+i*7%30
   line(Math.abs(x+36)<10?gold:i%2?teal:'#c7ded9',1,x,y,x+4+i%7,y)
  }
  line(ink,1.6,-9,39,-9,82)
  for(let y=44;y<76;y++){
   line('#fff2ce',1.4,-11,y,-11-(y-44)*.58,y)
   line(rust,1.4,-7,y,-7+(y-44)*.44,y)
  }
  line(ink,5,-31,81,11,81);line(ink,4,-27,85,6,85)
 }else{
  // A combination lock set into a steel safe.
  for(let x=-Math.ceil(edge);x<=edge;x++){
   const y=29+6*Math.cos(x/18)
   line('#91acb8',1.2,x,y,x,100)
   line(teal,1.2,x,y+6,x,100)
  }
  for(const side of [-1,1])for(let x=58;x<edge;x+=38){
   disc(x*side,52,4,ink);disc(x*side,51,2,'#b6d2d5')
   line(ink,2,x*side,76,(x+30)*side,76)
  }
  for(const [r,c] of [[48,ink],[44,gold],[41,ink],[27,'#b6d2d5'],[23,teal],[16,ink]])disc(0,53,r,c)
  for(let i=0;i<40;i++){
   const a=i*Math.PI/20,x=Math.cos(a),y=Math.sin(a),r=i%5?35:30
   line(i%5?'#cce3de':gold,2,r*x,53+r*y,39*x,53+39*y)
  }
  line(gold,4,0,53,10,43);disc(0,53,4,gold)
 }
 g.restore()
}
function readingScene(g,w,h,id){
 if(id>=38)return bookVignette(g,w,h,id)
 if(id===35)return drawPortrait(g,w,h)
 g.save()
 g.scale(w/400,h/100)
 const ink='#192f49', blue='#407c98', gold='#efa34c', rust='#cd6545'
 function rect(x,y,a,b,c){g.fillStyle=c;g.fillRect(x,y,a,b)}
 function shape(c,...points){
  g.fillStyle=c;g.beginPath()
  for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1])
  g.closePath();g.fill()
 }
 function sun(x,y,r){g.fillStyle='#ffd380';g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 sun(id===36?112:300,33,16)
 for(let j=0;j<3;j++)for(let x=0;x<400;x++){
  const y=55+j*12+9*Math.sin(x/33+j)+5*Math.cos(x/12)+2*Math.sin(x*1.7)
  rect(x,y,1,100-y,['#c1d9d8','#80abb4',blue][j])
 }
 if(id===36){
  // Launch above the foothills.
  for(let x=0;x<400;x+=8)rect(x,93-7*Math.cos(x/23),8,20,ink)
  shape(gold,190,62,210,62,200,99)
  shape(rust,179,70,182,53,200,38,218,53,221,70,200,60)
  shape(ink,190,63,188,32,192,18,200,6,208,18,212,32,210,63)
  shape('#a9dce4',193,56,192,30,200,12,208,30,207,56)
  sun(200,34,5)
  for(let i=0;i<9;i++)for(const sign of [-1,1]){
   g.fillStyle=i%2?'#ddd7c9':'#b9c9ce';g.beginPath()
   g.arc(200+sign*i*11,92+6*Math.cos(i*2),11+i,0,Math.PI*2);g.fill()
  }
 }else{
  // Data center and power lines.
  for(const x of [40,318]){
   for(const sign of [-1,1]){
    shape(ink,x,9,x+sign*20,100,x+sign*16,100,x,22)
    for(let y=28;y<85;y+=15)shape(ink,x-sign*y/6,y,x+sign*y/6,y+15,x+sign*y/6,y+17,x-sign*y/6,y+2)
   }
   for(let y=22;y<45;y+=13)rect(x-21,y,42,2,ink)
  }
  for(let x=0;x<400;x++)for(const offset of [0,13])rect(x,22+offset+20*Math.sin((x-40)*Math.PI/278),1,1.4,ink)
  for(let i=0;i<8;i++){
   let x=92+25*i,y=50+Math.abs(4-i)*4
   rect(x,y,24,60,ink);rect(x,y,24,3,blue)
   for(let k=y+7;k<100;k+=6){rect(x+3,k,14,2,blue);rect(x+19,k,2,2,k%4?gold:'#7fffd4')}
  }
 }
 g.restore()
}
function artwork(g,w,h){
const art=artIndex()
if(art>=35)return readingScene(g,w,h,art)
if(art>=22){
const second=art>=29,im=imgs[second?9:8]
if(!im.naturalWidth)return
const cuts=second?[0,114,232,350,457,581,700]:[0,101,201,301,400,494,597,700]
const k=art-(second?29:22),scale=im.naturalHeight/700
g.imageSmoothingQuality='high'
g.drawImage(im,0,(cuts[k]+1)*scale,im.naturalWidth,(cuts[k+1]-cuts[k]-2)*scale,0,0,w,h)
return
}
const im=imgs[art<12?2:3]
if(!im.naturalWidth)return
const k=art%12,row=Math.floor(k/2),lines=art<12?[0,80,160,240,320,400,480]:[0,89,172,249,330,405,480]
const sx=im.naturalWidth/480,sy=im.naturalHeight/480
g.imageSmoothingQuality='high'
g.drawImage(im,(k%2*240+1)*sx,(lines[row]+1)*sy,238*sx,(lines[row+1]-lines[row]-2)*sy,0,0,w,h)
}

const phoneLayoutQuery=matchMedia('(pointer:coarse) and (max-height:500px) and (orientation:landscape)')
const canvas=$('canvas'),ctx=canvas.getContext('2d'),imgs=['campus.png','hudson.png','a.png','b.png','projects.png','places.png','roles.png','accenture.png','essays1.png','essays2.png','lake.png'].map(src=>{let im=new Image();im.src=src;im.onload=()=>{if(page)draw()};return im})
const pgPhoto=new Image()
pgPhoto.onload=()=>{if(page?.hash==='#bookshelf'&&artIndex()===35)draw()}
let desktopGrid=false,timer,frame=0,cells=[],cw,ch,w,h,mode
const gull=document.createElement('canvas')
gull.setAttribute('aria-hidden','true')
gull.style.cssText='position:absolute;pointer-events:none;left:0;bottom:0;width:100px;height:64px'
gull.width=200;gull.height=128
canvas.parentNode.style.overflow='hidden'
const distant=gull.cloneNode();canvas.after(gull,distant)
for(const bird of [gull,distant])bird.getContext('2d').scale(2,2)
let flight=0,raf,lastTime
function fly(now){
if(lastTime!=null&&!paused)flight+=Math.min(50,now-lastTime)/1000
lastTime=now
drawGull(gull,flight,false);drawGull(distant,flight,true)
if(!paused)raf=requestAnimationFrame(fly)
}
function drawGull(bird,t,far){
const ink=bird.getContext("2d"),W=w*cw,H=h*ch
const x=((W*(far?.76:.18)+70+t*(W+140)/(far?16:11))%(W+140))-70
const phase=(t+(far?.62:0))%3.2
const amplitude=phase<1.8?Math.sin(Math.PI*phase/1.8):0
const beat=Math.sin(phase*10.47)*amplitude
const y=H*((far?.14:.27)+.045*Math.sin(t*1.25)-.054*Math.sin(phase*2*Math.PI/3.2))+beat*1.5
bird.style.transform='translate('+(x-50)+'px,'+(y-H+32)+'px)'
ink.clearRect(0,0,100,64)
ink.save()
ink.translate(50,32)
const scale=(far?.68:1)*Math.min(1.48,Math.max(.9,W/730))
ink.scale(scale,scale)
ink.rotate(.1*Math.sin(t*1.7)+.09)
ink.font='bold 9px monospace'
ink.textBaseline='middle';ink.textAlign='center'
for(const side of [-1,1]){
 for(let j=1;j<=8;j++){
 const u=j/8,lag=amplitude*Math.sin(phase*10.47-u*.85)
 const lift=10*Math.sin(u*2.55)+u*lag*18
 ink.fillStyle=j>5?'#112c42':'#264962'
 ink.fillText('mMWv=~-. '[j-1],side*u*(side<0?36:30)*(1-.17*beat*beat),-lift)
 }
}
ink.fillStyle='#17354a';ink.fillText('~o>',1,1)
ink.restore()
}

let rotation,previous
const rotates=()=>page.hash==="#home"||page.hash==="#music"
function scheduleScene(){
clearTimeout(rotation)
if(rotates()&&!paused&&!document.hidden)rotation=setTimeout(nextScene,10000)
}
function nextScene(){
previous?.remove()
if(!paused&&canvas.width){
 const layer=document.createElement('canvas')
 layer.width=canvas.width;layer.height=canvas.height
 layer.style.cssText='position:absolute;bottom:0;left:0;width:100%;height:'+canvas.clientHeight+'px;background:white;pointer-events:none'
 layer.getContext('2d').drawImage(canvas,0,0)
 canvas.parentNode.append(layer)
 previous=layer
 const fade=layer.animate([{opacity:1},{opacity:0}],{duration:900,easing:'ease-in-out'})
 fade.onfinish=()=>layer.remove()
}
scene=(scene+1)%places.length
if(scene===2)flight=0
if(page.hash==='#home')history.replaceState(null,'',scene===2?'#long-island':'#home')
draw()
scheduleScene()
}
document.addEventListener('visibilitychange',scheduleScene)
function draw(){
if(paused||!rotates())previous?.remove()
document.body.classList.toggle('still',paused)
cancelAnimationFrame(raf);lastTime=null;gull.style.display=distant.style.display="none"
clearInterval(timer);mode=page.hash==='#bookshelf'?2:(page.hash==='#projects'||page.hash==='#work')?3:scene<4?4:scene-4
$('#place').textContent=mode===2?scenes[artIndex()]:mode===3?(page.hash==='#work'?workScenes[role]:projectScenes[project]):places[scene];$('#pause').textContent=paused?(page.hash==='#music'?'Resume motion':'Play'):(page.hash==='#music'?'Pause motion':'Pause')
const portrait=mode===2&&artIndex()===35
$('#pause').hidden=portrait
if(portrait){
 const credit=document.createElement('a')
 credit.href='https://commons.wikimedia.org/wiki/File:Paul_Graham_programming.jpg'
 credit.textContent='Gabor Cselle'
 const license=document.createElement('a')
 license.href='https://creativecommons.org/licenses/by/2.0/'
 license.textContent='CC BY 2.0'
 for(const a of [credit,license]){a.target='_blank';a.rel='noopener noreferrer'}
 $('#place').replaceChildren('Paul Graham · ASCII from ',credit,' · ',license)
}
 canvas.style.height="";if(page.hash==="#home"||mode===3)canvas.style.height=Math.max(mode>=2?165:205,Math.min(canvas.clientHeight,innerHeight-$("header").offsetHeight-$("figcaption").offsetHeight-7))+"px";let W=canvas.clientWidth,H=canvas.clientHeight,d=Math.max(W<700?3:2,devicePixelRatio)
desktopGrid=W>750 && !phoneLayoutQuery.matches
if(desktopGrid)d=Math.ceil(d)
canvas.width=W*d;canvas.height=H*d;ctx.scale(d,d)
// Keep fine strokes legible on phones and retain the desktop grid.
const pitch=W<700?Math.min(3.75,Math.max(devicePixelRatio<2?3:2.65,W/148)):4.7
w=Math.floor(W/pitch);h=Math.floor(H/(W<700?pitch*1.6:7.6));cw=W/w;ch=H/h
// Whole CSS pixels keep neighboring characters intact during selective redraws.
if(desktopGrid){
 cw=4;ch=7
 w=Math.ceil(W/cw);h=Math.ceil(H/ch)
}
let tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;let g=tmp.getContext('2d')
if(W<700||desktopGrid)g.imageSmoothingQuality='high'
g.fillStyle='white';g.fillRect(0,0,w,h)
if(mode===4&&scene===3){
const lake=imgs[10];if(!lake.naturalWidth)return
g.imageSmoothingQuality="high"
g.drawImage(lake,0,0,w,h)
}else if(mode===4){
const im=imgs[5];if(!im.naturalWidth)return
const cuts=[0,121,241,361,480],unit=im.naturalHeight/480
const width=Math.max(w,Math.round(h*4.45))
g.imageSmoothingQuality='high'
g.drawImage(im,0,(cuts[scene]+1)*unit,im.naturalWidth,(cuts[scene+1]-cuts[scene]-2)*unit,(w-width)/2,0,width,h)
if(scene===2){g.fillStyle="white";g.fillRect((w-width)/2+width*.245,h*.12,width*.096,h*.23)}
}else if(mode<2){let im=imgs[mode];if(!im.naturalWidth)return
let width=Math.max(w,h*3.65);g.drawImage(im,(w-width)/2,0,width,h)
}else if(mode===3)projectArtwork(g,w,h);else artwork(g,w,h)
const data=g.getImageData(0,0,w,h).data
ctx.font='bold '+cw*1.76+'px monospace';ctx.textBaseline='top';cells=[]
if(desktopGrid){ctx.font='bold 7px monospace';ctx.textBaseline='alphabetic'}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let idx=(y*w+x)*4,r=data[idx],b=data[idx+2],v=data[idx+1],l=(r+2*v+b)/4
if(l>235||(!mode&&y<h*.62&&b>r+18&&v>135))continue
let dark=1-l/255,seed=(Math.sin(idx+1+(mode===2?book*17:mode===3?project*23:0))*12345%1+1)%1,c=([r,v,b].map(a=>Math.max(0,Math.round(a*1.16-36))))
let alpha=Math.min(1,.25+dark*1.35)*Math.min(1,(y+1)/(mode===0?h*.22:2))
let symbols=dark<.2?'.,:;-':dark<.4?'^/i+rtv!':dark<.6?'aueoxz%?':'BW@#M08&'
let glyph=page.hash==='#work'&&role===1&&x>w*.37&&x<w*.63&&v<62&&b>195?'>':symbols[Math.floor(seed*symbols.length)]
let cell=[x*cw,y*ch,'rgba('+c.join(',')+','+alpha+')',glyph,seed]
if(desktopGrid)cell.push(false)
paint(cell,false)
if(seed<.11||mode===1&&y>h*.69&&seed<.38)cells.push(cell)
}
if(mode===4&&scene===2){gull.style.display=distant.style.display="block";fly(performance.now())}
if(!portrait&&!paused)timer=setInterval(tick,155)
}
function paint([x,y,color,glyph],alt){ctx.fillStyle=color;ctx.fillText(alt?'+':glyph,x,desktopGrid?y+5.5:y,cw)}
function tick(){if(document.hidden)return;frame++
for(let cell of cells){let [x,y,,,seed]=cell;let wave=Math.sin(x*.023+y*.046-frame*.32+seed*13)
if(mode===2&&seed>.08)continue
const alt=wave>.84
if(desktopGrid){
 if(cell[5]===alt)continue
 cell[5]=alt
}
ctx.clearRect(x,y,cw,ch);paint(cell,alt)}}
$('#change').onclick=nextScene
$('#pause').onclick=()=>{paused=!paused;draw();scheduleScene()}
window.onhashchange=render
let resize;window.onresize=()=>{clearTimeout(resize);resize=setTimeout(draw,100)}
render()

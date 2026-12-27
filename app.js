(function app(){
const $=s=>document.querySelector(s),main=$('main'),sky=$('#sky'),sound=$('#sound'),dialog=$('dialog')
let audio,enabled=true,step=0,busy=false
function fx(kind='pop'){
 if(!enabled)return
 try{
 audio??=new(window.AudioContext||window.webkitAudioContext)()
 audio.resume()
 const notes={pop:[430],spark:[740,1240,1790,2280],cut:[310,460,900],party:[520,820,1205,1620,2230,2780],page:[390,600]}[kind]
 notes.forEach((freq,i)=>{
 const t=audio.currentTime+i*.075,o=audio.createOscillator(),g=audio.createGain()
 o.frequency.setValueAtTime(freq,t)
 o.frequency.exponentialRampToValueAtTime(freq*(kind==='pop'?2:kind==='cut'?.55:1.01),t+.1)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075,t+.009)
 g.gain.exponentialRampToValueAtTime(.0001,t+(notes.length>3?1.35:.25))
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+1.4)
 })
 }catch{}
}
const song = new Audio()
song.loop = true
song.preload = 'none'
song.src = 'ye_tune_kya_kiya.mp3'
function playSong(){
 if (!enabled || step < 7 || !song.getAttribute('src')) return
 song.play().catch(()=>{if(enabled && step>=7 && song.paused)sound.click()})
}
sound.onclick=()=>{enabled=!enabled;sound.setAttribute('aria-pressed',enabled);sound.setAttribute('aria-label',enabled?'Mute sound':'Enable sound');$('#waves').setAttribute('d',enabled?'M16 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6-6 6');if(!enabled){audio?.suspend();song.pause()}else if(step>=7 && song.src)playSong();else fx()}
const colors=['#ef7695','#b599da','#f6bd58','#80d3bd','#ff9e82']
function burst(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<78;i++){
 let el=document.createElement('i')
 el.style.cssText=`position:fixed;top:-18px;left:${Math.random()*100}%;width:8px;height:13px;border-radius:3px;background:${colors[i%5]};pointer-events:none;z-index:5`
 document.body.append(el)
 el.animate([{transform:'translateY(0)'},{transform:`translate(${Math.random()*240-120}px,110vh) rotate(${Math.random()*960}deg)`,opacity:.3}],{duration:1800+Math.random()*2000,delay:Math.random()*700}).onfinish=()=>el.remove()
 }
}
const art=(i,c='art')=>`<img class="${c}" src="art${i}.webp" alt="">`
const heading=(a,b,c)=>`<header><div class="hand">${a}</div><h1>${b}</h1><p>${c}</p></header>`
const btn=s=>`<button class="cta">${s}</button>`
const captions=['Us in the snow','That smile ♡','Under the lights','Mirror selfie!','My sunshine','Pretty in pink','On the go','Simply stunning','My favourite kiss']
function cake(){
let svg='<svg viewBox="0 0 360 310"><ellipse cx="180" cy="281" rx="177" ry="22" fill="#e4c3be"/><ellipse cx="180" cy="275" rx="177" ry="21" fill="#fff"/>'
;[300,222,150].forEach((w,i)=>{
let x=180-w/2,y=203-i*67,icing=['#ed6c93','#fffdf3','#ff8ba8'][i]
svg+=`<rect x="${x}" y="${y}" width="${w}" height="76" rx="10" fill="${['#fff0d9','#bfb4e6','#ffe29e'][i]}"/><rect x="${x-3}" y="${y}" width="${w+6}" height="30" rx="9" fill="${icing}"/>`
for(let j=0;j<Math.round(w/22);j++){
let xx=x+(j+.5)*w/Math.round(w/22)
svg+=`<rect x="${xx-11.5}" y="${y+12}" width="23" height="${j%2?35:26}" rx="11" fill="${icing}"/><circle cx="${xx}" cy="${y+59}" r="3" fill="#fff"/>`
}
})
for(let x of [124,159,201,236])svg+=`<rect x="${x-5}" y="31" width="10" height="39" rx="3" fill="#ff829f"/><path d="M${x-5} 44l10-8m-10 19l10-8m-10 19l10-8" stroke="white" stroke-width="3"/><path d="M${x} 3q-17 26 0 26q16 0 0-26" fill="orange"/><circle cx="${x}" cy="22" r="5" fill="#fff3a0"/><circle cx="${x}" cy="69" r="12" fill="#cb295c"/><circle cx="${x-4}" cy="64" r="3" fill="#ffc7c5"/>`
svg+='</svg>'
return `<button aria-label="Cut the cake" class="cake">${svg+svg}</button>`
}
let pages=[
()=>heading('a little something ✦','There’s<br>something <em>for you</em>','A tiny birthday surprise, made just for you.')+`<button class="mail" aria-label="Open the envelope"><span class="card">For Pamel ♡</span>${art(0,'letter')}</button>`+btn('Open your surprise &nbsp; ✧'),
()=>art(1,'corner')+heading('Shhh...','The room is<br>waiting for you.','Someone left the lights off on purpose.')+btn('Turn on the lights &nbsp; ✦'),
()=>`<div class="flags">${Array.from({length:13},(_,i)=>`<i style="background:${colors[i%5]}"></i>`).join('')}</div>`+art(3,'corner')+art(1)+heading('look who’s having a birthday!','Happy Birthday,<br><em>Pamel!</em>','28 December')+btn('There’s more &nbsp; ♡'),
()=>heading('Cake time','Make the first cut ✨','Swipe down across the cake, or tap it to cut.')+cake(),
()=>art(2)+heading('','Close your eyes...','Make a little wish for the year ahead.')+btn('I made my wish &nbsp; ✦'),
()=>art(2)+heading('','Your wish is on its way ✨','Somewhere, a tiny star just said yes.')+btn('See our memories &nbsp; ♡'),
()=>heading('a little album for you','Some moments are<br>worth keeping <em>forever.</em>','Tap a photo to take a closer look.')+`<div class="album">${captions.map((s,i)=>`<button class="photo" data-index="${i}"><div><img src="${i}.jpg" alt="${s}" style="${i===7?'height:145%;transform:translateY(-23%)':i===3?'object-position:center 62%':''}"></div>${s}</button>`).join('')}</div>`+btn('Read your letter &nbsp; ♡'),
()=>`<article><h1>For you, <em>Pamel</em></h1>
<p>Happy birthday, my bacha ♡</p>
<p>I was picking out pictures for this little surprise, and I kept coming back to the one in the snow. All those mountains behind us, and look at us, busy looking at each other. I still get a little shy when I see the way you’re looking at me in that photo.</p>
<p>And the one where I’m kissing your forehead? If I could reach through this screen right now, that’s exactly what I’d do. Then I’d pull you a little closer and tell you what I hope you already know.</p>
<p class="promise">I lovee you a lot, my Sontu.</p>
<p>I love the days we get to go somewhere beautiful together. I love the ordinary ones just as much. Give me you, a mirror for a silly selfie and that purple backpack, and I’m happy.</p>
<p>My bacha, I’ll always be with you. When something wonderful happens, I want to hear the whole story twice, once while you’re too excited to get the words out and once when you can finally tell me every little detail. And on the days when you don’t feel like talking, I’ll sit beside you and hold your hand for as long as you need.</p>
<p>Remember that wish you just made? You can keep it a secret. Mine is to be there when yours comes true, so I get to see that smile up close.</p>
<p>Happy birthday, my beautiful girl.</p>
<div class="hand">Always yours,<br>Soumyadip ♡</div>
<footer><span>One song for you, my Sontu</span><em>Ye Tune Kya Kiya</em><p>Every time I hear it, I think of the way you looked at me in the snow.</p></footer>
</article>`+btn('One last thing &nbsp; ✧'),
()=>art(1)+heading('','Happy Birthday,<br><em>Pamel!</em>','May this year give you countless little reasons to smile.')+'<p class="hand">With love, Soumyadip ♡</p>'+btn('Replay the surprise ↻')
]
function show(n){
 step=n;busy=false
 if(n===7)playSong()
 if(n===0 && song.src){song.pause();song.currentTime=0}
 document.body.className=['intro','night','party','','','','memories','','end'][n]
 sky.innerHTML=''
 const accents=[[11,18,24],[23,36,36],[79,24,30],[88,62,44],[15,74,35],[69,85,19],[32,12,18],[93,40,16],[6,49,15],[75,56,18],[28,88,22],[56,5,15]]
 for(let i=0;i<(n===1?105:42);i++){
 const [x,y,size]=accents[i]||[Math.random()*100,Math.random()*100,4+Math.random()*6]
 let a=document.createElement('span')
 a.textContent=i<12?['✦','✧','♥','✧','♥','✦'][i%6]:'•'
 a.style.cssText=`left:${x}%;top:${y}%;font-size:${size}px;animation-delay:-${i*.41}s;color:${i%3===0?'#efba70':'#ef9bab'};transform:rotate(${i%2?12:-14}deg)`
 if(innerWidth<700&&i<12&&y>15&&y<85)a.style.left=(x<50?2:92)+'%',a.style.fontSize='18px'
 sky.append(a)
 }
 main.innerHTML='<section>'+pages[n]()+'</section>'
 scrollTo(0,0)
 if(n===2){main.insertAdjacentHTML('beforeend','<div class="flash"></div>')}
 if([2,5,8].includes(n))burst()
 if(n===3){
 const c=$('.cake')
 let y
 c.onpointerdown=e=>{y=e.clientY;c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{if(y==null)return;let d=(e.clientY-y)/c.offsetHeight;c.style.setProperty('--slice',Math.max(0,d*145)+'%');if(d>.51)cut()}
 c.onpointercancel=()=>{y=null;c.style.removeProperty('--slice')}
 c.onclick=cut
 function cut(){
 if(c.disabled)return
 y=null;c.disabled=true;c.classList.add('cut');fx('cut');burst()
 $('header').outerHTML=heading('Cake time','You did it!','The first slice is always the sweetest one.')+btn('Make a wish ✧')
 }
 }
}
main.onclick=e=>{
 const photo=e.target.closest('.photo')
 if(photo){
 fx('page');let i=photo.dataset.index
 $('dialog img').src=i+'.jpg';$('dialog img').alt=captions[i];$('dialog div').textContent=captions[i];dialog.showModal();return
 }
 if(!e.target.closest('.cta,.mail')||busy)return
 if(!step){busy=true;fx('spark');main.classList.add('open');setTimeout(()=>{main.classList.remove('open');show(1)},1700);return}
 if(step!==7 || !song.src)fx(['','party','pop','spark','spark','page','page','party','pop'][step]);show((step+1)%pages.length)
}
dialog.onclick=()=>dialog.close()
show(0)
})()

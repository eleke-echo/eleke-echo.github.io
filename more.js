{
const root=document.documentElement,en=root.dataset.lang==='en',L=en?'en':'ko',$=i=>document.getElementById(i),t=(k,e)=>en?e:k;
const el=(n,p={},...c)=>{const x=Object.assign(document.createElement(n),p);x.append(...c);return x};
const day=s=>{const[y,m,d]=s.split('-').map(Number);return en?`${d} ${['January','February','March','April','May','June','July','August','September','October','November','December'][m-1]} ${y}`:`${y}년 ${m}월 ${d}일`};
const pic=(p,big,o={})=>el('img',{src:`photos/${big?'':'s/'}${p.f}.jpg`,alt:en?p.ealt:p.kalt,width:p.w,height:p.h,...o});
const board=t('board.html','board-en.html'),find=f=>PHOTOS.find(p=>p.f===f);
// 홈: 최근 소식 셋, 사진 셋
if($('lastnews')){
 $('lastnews').append(...NEWS.slice(0,3).map(n=>el('a',{className:'last',href:board+'#'+n.id},day(n.date),el('b',{className:'bt',textContent:n[L].title}))));
 $('lastphotos').append(...PHOTOS.slice(0,3).map(p=>pic(p,0,{loading:'lazy'})));
}
// 소식 게시판
if($('board')){
 $('board').append(...NEWS.map((n,i)=>{
  const d=el('details',{className:'post',id:n.id,open:i===0}),m=el('p',{className:'msg'});m.setAttribute('role','status');
  const b=el('button',{className:'btn',type:'button',textContent:t('이 소식 주소 복사하기','Copy link to this post')});
  b.onclick=async()=>{const u=location.href.split('#')[0]+'#'+n.id;let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch{const a=el('textarea',{value:u});document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}
   m.textContent=ok?t('복사했습니다. 카카오톡 대화창에 붙여 넣어 나눠 주세요.','Copied. Paste it into a chat to share.'):t('복사하지 못했습니다. 이 주소를 직접 적어 주세요: ','Copy failed. The address is: ')+u};
  d.append(el('summary',{},el('time',{dateTime:n.date,textContent:day(n.date)}),el('h2',{textContent:n[L].title})),
   el('div',{className:'body'},...(n.photos||[]).map(find).filter(Boolean).map(p=>pic(p,1,{loading:'lazy'})),...n[L].body.map(s=>el('p',{textContent:s})),b,m));
  return d}));
 const go=()=>{const d=location.hash&&$(decodeURIComponent(location.hash.slice(1)));if(d&&d.matches('.post')){d.open=true;d.scrollIntoView()}};
 addEventListener('hashchange',go);go();
}
// 사진첩 위의 영상
if($('videos')&&window.VIDEOS){
 $('videos').append(...VIDEOS.map(v=>el('figure',{},el('video',{src:`videos/${v.f}.mp4`,poster:`videos/${v.f}.jpg`,width:v.w,height:v.h,controls:true,playsInline:true,preload:'none',ariaLabel:v[L].title}),el('figcaption',{},el('b',{className:'bt',textContent:v[L].title}),el('span',{textContent:v[L].body})))));
}
// 사진첩
if($('album')){
 const v=$('view'),im=v.querySelector('img');let k=0;
 const show=i=>{k=(i+PHOTOS.length)%PHOTOS.length;const p=PHOTOS[k];im.src=`photos/${p.f}.jpg`;im.alt=en?p.ealt:p.kalt;$('cap').textContent=p[L];$('num').textContent=`${k+1} / ${PHOTOS.length}`};
 $('album').append(...PHOTOS.map((p,i)=>el('button',{type:'button',onclick(){show(i);v.showModal();root.style.overflow='hidden'}},pic(p,0,i>3?{loading:'lazy'}:{}),el('span',{textContent:p[L]}))));
 v.onclose=()=>{root.style.overflow='';im.removeAttribute('src');$('album').children[k].focus()};
 $('x').onclick=()=>v.close();$('prev').onclick=()=>show(k-1);$('next').onclick=()=>show(k+1);
 v.onkeydown=e=>{if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)};
 let sx=0,sy=0,one=false;im.addEventListener('touchstart',e=>{one=e.touches.length===1;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 im.addEventListener('touchend',e=>{if(!one||e.touches.length||(window.visualViewport?.scale||1)>1.05)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)show(k+(x<0?1:-1))});
}
// 큰 글자와 메뉴 (홈에는 이미 있으므로 새 두 페이지에서만)
if(root.dataset.sub!==undefined){
 const big=b=>{root.classList.toggle('big',b);$('big').setAttribute('aria-pressed',b);try{localStorage.setItem('big',b?1:'')}catch{}};
 let h='';try{h=localStorage.getItem('big')}catch{}big(!!h);$('big').onclick=()=>big(!root.classList.contains('big'));
 $('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
}
}

window.initPortfolioHero = ({root,project,openShowreel}) => {
  const video = document.createElement('video');
  video.className = 'showreel-background';
  video.muted = video.defaultMuted = video.playsInline = video.loop = true;
  video.id = 'hero-video';
  video.setAttribute('aria-label','인터뷰와 제품 촬영 쇼릴 15초, 무음');
  video.poster = project.poster;
  video.preload = 'none';
  video.src = project.videoSrc;
  root.className = 'showreel-banner';
  root.append(video, document.querySelector('#about'));
  const play = root.querySelector('.dn-pause');
  const preferences = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preferences.matches || Boolean(navigator.connection?.saveData);
  let visible = false;
  const label = () => {
    play.classList.toggle('paused', video.paused);
    play.setAttribute('aria-label',video.paused ? '쇼릴 재생' : '쇼릴 일시정지');
  };
  const sync = () => {
    if (!paused && visible && !document.hidden && !document.querySelector('dialog[open]')) {
      video.play().catch(label);
    } else video.pause();
    label();
  };
  new IntersectionObserver(entries=>{
    visible = entries[0].isIntersecting; sync();
  }).observe(video);
  video.onplay = video.onpause = label;
  play.onclick = () => { paused = !video.paused; sync(); };
  root.querySelector('.reel-open').onclick = openShowreel;
  preferences.addEventListener('change',e=> {paused=e.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('film-closed',sync);
  window.addEventListener('pageshow',sync);
  window.addEventListener('pagehide',()=>video.pause());
  label();
};

(() => {
  'use strict';
  const films = {
    bubble: {
      title: '블루밍버블 사용법', name:'blooming-bubble-howto', length:'00:41',
      type:'닥터조 · 제품 사용 가이드', role:'기획, 촬영, 편집',
      summary:'정제를 한 병에 녹인 뒤 두 병에 나눠 희석하는 사용법입니다.',
      detail:'정제가 녹을 때는 기포가 보이도록 가까이 찍고, 용액을 나눌 때는 두 병을 한 화면에 담아 물의 양을 비교할 수 있게 했습니다.',
      chapters:[[0,'준비물'],[7,'정제 녹이기'],[15,'두 병으로 나눠 희석하기'],[29,'소량 사용하기']]
    },
    spray: {
      title:'분무형 식물영양제 사용법', name:'plant-nutrient-guide', length:'00:12',
      type:'닥터조 · 제품 사용 가이드',role:'기획, 촬영, 편집',
      summary:'용기를 흔들고 분무기에 덜어 잎에 뿌리기까지 12초에 담았습니다.',
      detail:'사용 전에 놓치기 쉬운 동작을 먼저 보여줍니다. 펌프를 누르는 손과 분무기 입구가 함께 보이게 찍고, 단계가 바뀔 때마다 자막을 맞췄습니다.',
      chapters:[[0,'제품 소개'],[3,'사용 전 흔들기'],[4.6,'분무기에 덜기'],[7,'잎에 분사하기']]
    },
    expert: {
      title:'5평 텃밭에 무엇을 심을까',name:'garden-crop-guide',length:'00:35',
      type:'누보농장 · 전문가 인터뷰',role:'기획, 촬영, 편집',
      summary:'전문가가 수첩에 그린 배치도를 따라 작물과 심는 간격을 설명합니다.',
      detail:'처음 농사를 짓는 사람이 실제로 밭을 나누는 데 참고할 수 있도록 스케치하는 손을 따라 촬영했습니다. 작물이 하나씩 그려지는 순간에 이름과 간격을 자막으로 짚었습니다.',
      chapters:[[0,'텃밭을 꾸미기 전'],[6,'작물 고르기'],[18,'수첩에 그린 배치도']]
    },
    place: {
      title:'에이프 식물 뽑기 체험',name:'ape',length:'00:16',
      type:'닥터조 · 현장 스케치',role:'현장 촬영, 편집',
      summary:'뽑기 기계 앞에서 시작해 뽑은 식물을 바구니에 담는 과정을 따라갑니다.',
      detail:'공간 전체를 보여준 다음 기계를 돌리는 손으로 시선을 옮겼습니다. 뽑은 종이에 적힌 식물을 찾아 바구니에 담는 순서대로 편집했습니다.',
      chapters:[[0,'공간 소개'],[3,'코인 교환과 뽑기'],[7,'내 식물 찾기']]
    },
    soil:{title:'분갈이흙',length:'AI 영상',type:'제품 영상',role:'기획, AI 영상 제작, 편집',detail:'분갈이 전후의 공간과 식물의 변화를 중심으로 제작했습니다.',media:'potting-soil',cover:'posters/potting-soil'},
    bug:{title:'버그올킬',length:'AI 영상',type:'제품 영상',role:'기획, AI 영상 제작, 편집',detail:'해충을 젤리 질감의 캐릭터로 표현했습니다.',media:'bug-all-kill',cover:'posters/bug-all-kill'},
    award:{title:'가장 나다운 순간',length:'AI 영상',type:'유쓰 AI 쇼츠 페스티벌 우수상',role:'기획, AI 영상 제작, 편집',detail:'서로 다른 취향과 서툰 순간까지 셀피 시점으로 담았습니다.',media:'lg-youth-festival',cover:'posters/lg-youth-festival'},
    idol:{title:'OUT OF FRAME',length:'AI 영상',type:'개인 프로젝트',role:'콘셉트 기획, 인물·공간 연출, AI 영상 제작, 편집',detail:'수영장과 붉은 코트, 작업실을 오가는 한 인물의 행동으로 구성한 콘셉트 트레일러입니다.',media:'out-of-frame',cover:'out-of-frame/poster'},
    reel: {title:'실사 영상 쇼릴',name:'reel',length:'00:15',type:'누보농장 · 닥터조',role:'촬영, 편집',
      summary:'인터뷰와 제품 시연, 체험 현장을 담은 15초 무음 쇼릴입니다.'}
  };
  const $ = s=>document.querySelector(s);
  const grid = $('#dn-verticals');
  const dialog = $('#dn-dialog');
  const screen = $('#dn-screen');
  const notes = $('#dn-notes');
  const time = sec=>'00:'+ String(Math.floor(sec)).padStart(2,'0');
  const list = ['bubble','spray','expert','place'];
  const base='https://nahyun1993.github.io/nahyunportfolio/';
  const guides='https://nahyun1993.github.io/nahyunportfolio-torriden/videos/';
  const url = film=>film.media ? base+'videos/'+film.media+'.mp4' :
    (['reel','ape'].includes(film.name)?'videos/field/':guides)+film.name+'.mp4';
  const poster = id=>films[id].cover?base+'images/'+films[id].cover+'.jpg':'images/field/'+id+'.jpg';
  grid.innerHTML=list.map(id=>{
    const f=films[id];
    return `<article>
      <button class="dn-card" data-film="${id}" type="button" aria-haspopup="dialog" aria-label="${f.title} 재생">
        <span class="dn-cover"><img loading="lazy" width="608" height="1080" src="${poster(id)}" alt=""><span class="dn-play" aria-hidden="true"></span><span class="dn-clock">${f.length}</span></span>
        <span class="dn-cardtitle">${f.title}</span>
      </button>
      <p class="dn-role">${f.type}</p>
      <p>${f.summary}</p>
    </article>`;
  }).join('');
  const show = id=>{
    const film=films[id];
    if(!film) return;
    $('#hero-video')?.pause();
    const reel = id==='reel';
    const v=document.createElement('video');
    v.controls=true; v.playsInline=true; v.poster=poster(id);
    v.setAttribute('aria-label',film.title);
    v.src=url(film);
    screen.replaceChildren(v);
    dialog.classList.toggle('dn-wide',reel || id==='idol');
    const chapters=film.media?'':reel?
      '<div class="dn-list">'+[['expert','텃밭 인터뷰'],['bubble','블루밍버블'],['spray','분무형 영양제'],['place','에이프 체험']].map(([key,title])=>`<button type="button" data-film="${key}">${title} ↗</button>`).join('')+'</div>':
      '<div class="dn-chapters" aria-label="주요 장면">'+film.chapters.map(([sec,label])=>`<button type="button" data-sec="${sec}"><time>${time(sec)}</time> ${label}</button>`).join('')+'</div>';
    notes.innerHTML=`<p class="dn-eyebrow">${film.type}  /  ${film.length}</p>
      <h2 id="dn-title">${film.title}</h2>
      <p class="dn-job">${film.role}</p>
      <p class="dn-explain">${film.detail||film.summary}</p>
      ${chapters}<a class="dn-fallback" href="${url(film)}" target="_blank" rel="noopener">영상만 새 창에서 보기 ↗</a>`;
    const cues=Array.from(notes.querySelectorAll('[data-sec]'));
    const mark=()=>{
      const active=cues.filter(b=>+b.dataset.sec<=v.currentTime+.035).pop();
      cues.forEach(b=>b.classList.toggle('on',b===active));
    };
    v.ontimeupdate=mark;mark();
    cues.forEach(btn=>btn.onclick=()=>{v.currentTime=+btn.dataset.sec;v.play().catch(()=>{});mark()});
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    $('.dn-close').focus({preventScroll:true});
    v.play().catch(()=>{});
  };

  document.addEventListener('click',e=>{
    const trigger=e.target.closest('[data-film]');
    if(trigger)show(trigger.dataset.film);
  });
  $('.dn-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{
    screen.replaceChildren();notes.replaceChildren();
    document.dispatchEvent(new Event('film-closed'));
  });
  document.querySelectorAll('[data-yt]').forEach(image=>{
    const backup=()=>{
      if(image.naturalWidth>=320)return;
      const id=image.dataset.yt;
      if(image.src.includes('maxresdefault')) image.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
      else {image.onerror=image.onload=null;image.hidden=true;image.parentElement.classList.add('dn-nocover');}
    };
    image.onerror=image.onload=backup;
    if(image.complete)backup();
  });
  window.initPortfolioHero({root:$('#hero'),project:{poster:poster('reel'),videoSrc:url(films.reel)},openShowreel:()=>show('reel')});
  const anchors=[...document.querySelectorAll('[data-nav]')];
  const sections=anchors.map(a=>document.getElementById(a.dataset.nav));
  function focusSection() {
    const edge=document.querySelector('.site-header').offsetHeight + innerHeight*.17;
    const inRange=sections.filter(s=>s.getBoundingClientRect().top<=edge);
    const current=scrollY+innerHeight>=document.documentElement.scrollHeight-4 ? 'archive' : (inRange.at(-1)||sections[0]).id;
    anchors.forEach(a=>{
      const active=a.dataset.nav===current;
      a.classList.toggle('is-active',active);
      if(active)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  let queued=false;
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;focusSection()})}},{passive:true});
  window.addEventListener('resize',focusSection);
  focusSection();
  document.addEventListener('DOMContentLoaded',()=>{
    const strip=document.querySelector('#motion .motion-strip');
    const motion=strip.querySelectorAll('video');
    const watch=new IntersectionObserver(items=>{
      for (const item of items) {
        const v=item.target;
        if (!item.isIntersecting) v.pause();
        else if (!v.dataset.played && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          v.dataset.played='1';
          v.play().catch(()=>{});
        }
      }
    },{threshold:.5});
    motion.forEach(v=>watch.observe(v));
  });
})();

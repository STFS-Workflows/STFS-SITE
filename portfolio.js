const projects = [
  {
    slug: 'jan-borsa',
    name: 'Jan Borsa',
    category: 'services',
    label: 'STRONA INTERNETOWA',
    theme: 'jan-borsa',
    preview: '/showcases/jan-borsa/',
    siteUrl: 'https://janborsa.pl/',
    summary: 'Strona doradcy ubezpieczeniowego z ofertą dla firm i rodzin, materiałami wideo oraz prostą ścieżką do kontaktu.',
    scope: 'Projekt strony, treści i frontend',
    tags: ['Ubezpieczenia', 'Materiały edukacyjne', 'Kontakt'],
  },
  {
    slug: 'fitbond',
    name: 'FITBOND',
    category: 'software',
    label: 'STRONA PRODUKTU',
    theme: 'fitbond',
    preview: '/showcases/fitbond/',
    siteUrl: 'https://fitbond.pl/',
    summary: 'Strona produktu, który łączy trenerów i klientów wokół planów, treningów zapisywanych na bieżąco i wspólnej historii postępów.',
    scope: 'Projekt strony, prezentacja produktu i frontend',
    tags: ['Produkt cyfrowy', 'Prezentacja funkcji', 'Responsywność'],
  },
];

function el(tag, className, text) {const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
function card(project){
  const link=el('a','project-card');link.href='/projekt.html?slug='+encodeURIComponent(project.slug);

  const art = el('div', 'project-art ' + project.theme);
  const browser = el('span', 'project-browser');
  browser.setAttribute('aria-hidden', 'true');
  const desktopImage = el('img');
  desktopImage.src = '/assets/project-' + project.theme + '-desktop.jpg';
  desktopImage.alt = '';
  desktopImage.width = 1280;
  desktopImage.height = 900;
  desktopImage.loading = 'lazy';
  desktopImage.decoding = 'async';
  browser.append(el('span', 'project-browser-bar', project.name), desktopImage);
  art.append(browser);
  const phone = el('span', 'project-phone');
  phone.setAttribute('aria-hidden', 'true');
  const mobileImage = el('img');
  mobileImage.src = '/assets/project-' + project.theme + '-mobile.jpg';
  mobileImage.alt = '';
  mobileImage.width = 390;
  mobileImage.height = 780;
  mobileImage.loading = 'lazy';
  mobileImage.decoding = 'async';
  phone.append(el('span', 'phone-buttons'), mobileImage);
  art.append(phone);
  const meta=el('div','project-meta'),copy=el('div');copy.append(el('h2','',project.name),el('p','',project.location?project.location+' · Projekt strony':project.summary));const arrow=el('span','open-arrow','↗');arrow.setAttribute('aria-hidden','true');meta.append(copy,arrow);const surface=el('div','cover-surface');surface.append(art,meta);link.append(surface);return link;
}
function setupReveal(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('motion-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(node=>observer.observe(node));
}
const grid=document.getElementById('projectGrid');
if(grid){
  const countLabel=document.querySelector('.small-label');if(countLabel)countLabel.textContent=projects.length+' PROJEKTY ↓';
  let filter='all',active=0,animations=[],scrollFrame=0;const input=document.getElementById('projectSearch');
  const previous=document.getElementById('coverPrev'),next=document.getElementById('coverNext'),position=document.getElementById('coverPosition'),controls=document.getElementById('coverflowControls');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>{scrollFrame=0;const cards=[...grid.querySelectorAll('.project-card')];if(!cards.length)return;const center=grid.getBoundingClientRect().left+grid.clientWidth/2;let closest=Infinity;cards.forEach((item,index)=>{const rect=item.getBoundingClientRect(),distance=(rect.left+rect.width/2-center)/(rect.width+12);if(Math.abs(distance)<closest){closest=Math.abs(distance);active=index;}item.style.zIndex=String(100-Math.min(99,Math.round(Math.abs(distance)*20)));if(!animations.length&&!reducedMotion.matches){const angle=Math.max(-48,Math.min(48,-distance*48));const scale=1-Math.min(.16,Math.abs(distance)*.16);item.querySelector('.cover-surface').style.transform=`rotateY(${angle}deg) scale(${scale})`;}});previous.disabled=active===0;next.disabled=active===cards.length-1;position.textContent=(active+1)+' / '+cards.length;};
  const move=index=>{const cards=[...grid.querySelectorAll('.project-card')],item=cards[Math.max(0,Math.min(cards.length-1,index))];if(!item)return;const x=grid.scrollLeft+item.getBoundingClientRect().left-grid.getBoundingClientRect().left+(item.offsetWidth-grid.clientWidth)/2;grid.scrollTo({left:x,behavior:reducedMotion.matches?'auto':'smooth'});};
  const render=()=>{const query=(input?.value || '').toLocaleLowerCase('pl');const selected=projects.filter(p=>(filter==='all'||p.category===filter)&&(p.name+' '+(p.location??'')+' '+p.tags.join(' ')).toLocaleLowerCase('pl').includes(query));animations.forEach(animation=>animation.cancel());animations=[];grid.replaceChildren(...selected.map(card));grid.scrollLeft=0;active=0;document.getElementById('emptyProjects').hidden=selected.length>0;controls.hidden=selected.length===0;grid.parentElement.hidden=selected.length===0;if(!reducedMotion.matches&&'ViewTimeline' in window){try{animations=[...grid.children].map(item=>item.querySelector('.cover-surface').animate([{transform:'rotateY(48deg) scale(.84)',offset:0},{transform:'rotateY(48deg) scale(.84)',offset:.35},{transform:'rotateY(0deg) scale(1)',offset:.5},{transform:'rotateY(-48deg) scale(.84)',offset:.65},{transform:'rotateY(-48deg) scale(.84)',offset:1}],{timeline:new ViewTimeline({subject:item,axis:'inline'}),fill:'both'}));}catch{animations.forEach(animation=>animation.cancel());animations=[];}}requestAnimationFrame(update);};
  grid.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(update);},{passive:true});previous.addEventListener('click',()=>move(active-1));next.addEventListener('click',()=>move(active+1));grid.addEventListener('keydown',event=>{if(event.target!==grid)return;if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(active+(event.key==='ArrowRight'?1:-1));}});window.addEventListener('resize',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(update);});
  let drag=null,suppressClick=false,wheelTimer;
  grid.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;drag={id:event.pointerId,startX:event.clientX,startScroll:grid.scrollLeft,moved:false};});
  grid.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const delta=event.clientX-drag.startX;if(!drag.moved&&Math.abs(delta)>6){drag.moved=true;grid.classList.add('is-dragging');grid.setPointerCapture(event.pointerId);}if(drag.moved){event.preventDefault();grid.scrollLeft=drag.startScroll-delta;}});
  const endDrag=event=>{if(!drag||event.pointerId!==drag.id)return;const moved=drag.moved;drag=null;if(!moved)return;grid.classList.remove('is-dragging');suppressClick=true;requestAnimationFrame(()=>{update();move(active);});setTimeout(()=>{suppressClick=false;},100);};
  grid.addEventListener('pointerup',endDrag);grid.addEventListener('pointercancel',endDrag);grid.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopPropagation();suppressClick=false;}},true);grid.addEventListener('dragstart',event=>event.preventDefault());
  grid.addEventListener('wheel',event=>{if(event.ctrlKey)return;const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;const max=grid.scrollWidth-grid.clientWidth;if(!delta||(delta<0&&grid.scrollLeft<=0)||(delta>0&&grid.scrollLeft>=max-1))return;event.preventDefault();grid.classList.add('is-dragging');grid.scrollLeft+=delta;clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{grid.classList.remove('is-dragging');update();move(active);},160);},{passive:false});
  document.querySelectorAll('[data-filter]').forEach(button=>{button.setAttribute('aria-pressed',String(button.classList.contains('active')));button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});render();});});input?.addEventListener('input',render);render();
}
const study=document.getElementById('caseStudy');
if(study){
  const project=projects.find(p=>p.slug===new URLSearchParams(location.search).get('slug'));
  if(!project){const intro=el('section','intro');intro.append(el('h1','','Nie znaleziono projektu.'));const back=el('a','pill','Wróć do projektów ↗');back.href='/#realizacje';intro.append(back);study.append(intro);}else{
    document.documentElement.dataset.projectTheme=project.theme;
    document.title=project.name+' | projekt STFS';
    const intro=el('section','case-intro reveal');intro.append(el('p','eyebrow',['PRZYKŁADOWY PROJEKT',project.location?.toUpperCase()].filter(Boolean).join(' / ')),el('h1','',project.name),el('p','case-lead',project.summary));
    const facts=el('dl','case-facts');[['Dla kogo',project.name],['Zakres',project.scope],['Czas realizacji',project.duration],['Status','Podgląd projektu']].filter(([,value])=>value).forEach(([label,value])=>{const pair=el('div');pair.append(el('dt','',label),el('dd','',value));facts.append(pair);});intro.append(facts);study.append(intro);
    const lead=el('div','walkthrough-lead reveal');lead.append(el('p','eyebrow','PRZEWIŃ. ZOBACZ. POZNAJ HISTORIĘ.'),el('h2','','Za każdym fragmentem stoi pomysł.'),el('p','','Przewijaj w dół i odkrywaj stronę oraz decyzje, które nadały jej charakter.'));const cue=el('div','scroll-cue');const cueArrow=el('span','scroll-cue-arrow','↓');cueArrow.setAttribute('aria-hidden','true');cue.append(cueArrow,el('span','','Przewiń i odkryj projekt'));lead.append(cue);study.append(lead);
    const walkthrough=el('section','walkthrough'),preview=el('div','walkthrough-browser'),bar=el('div','browser-bar reveal');bar.append(el('span','browser-dots','● ● ●'),el('span','','REALIZACJA / WIDOK DESKTOPOWY'));const open=el('a','','Otwórz stronę ↗');open.href=project.siteUrl??project.preview;open.target='_blank';open.rel='noopener';bar.append(open);
    const stage=el('div','project-canvas'),frame=el('iframe');frame.loading='lazy';frame.src=project.preview;frame.title='Pełny podgląd: '+project.name;frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('scrolling','no');frame.setAttribute('tabindex','-1');frame.width='1440';frame.height='900';stage.append(frame);preview.append(bar,stage);const opening=el('div','scroll-opening');opening.setAttribute('aria-hidden','true');walkthrough.append(opening,preview);const edge=el('div','sheet-edge');edge.setAttribute('aria-hidden','true');const edgeLabel=el('span','sheet-edge-label',project.name);const curl=el('span','sheet-curl');const curlFrame=el('iframe','sheet-curl-preview');curlFrame.loading='lazy';curlFrame.src=project.preview;curlFrame.title='';curlFrame.setAttribute('aria-hidden','true');curlFrame.setAttribute('tabindex','-1');curlFrame.setAttribute('sandbox','allow-scripts');curlFrame.setAttribute('scrolling','no');curl.append(curlFrame);edge.append(curl,edgeLabel);walkthrough.append(edge);
    const notesByTheme={'jan-borsa':[
      ['start','PIERWSZE WRAŻENIE','Od razu wiadomo, kto pomaga i w czym.','Portret doradcy, krótki opis i dwa przyciski pozwalają od razu przejść do oferty lub kontaktu.'],
      ['oferta','OFERTA','Ochrona dopasowana do potrzeb.','Karty rozdzielają tematy firm, zdrowia i rodziny, dzięki czemu łatwo znaleźć odpowiedni rodzaj ochrony.'],
      ['proces','WSPÓŁPRACA','Wiadomo, od czego zacząć.','Kolejne kroki pokazują, czego można się spodziewać od pierwszej rozmowy.'],
      ['media','MATERIAŁY','Przykłady zebrane w jednym miejscu.','Miniatury i konkretne tytuły pomagają wybrać film odpowiadający na dane pytanie.'],
      ['kontakt','KONTAKT','Na końcu jest miejsce na rozmowę.','Dane i kanały kontaktu zebrano w jednym bloku, do którego prowadzi przycisk z pierwszego ekranu.']
    ],fitbond:[
      ['start','PIERWSZE WRAŻENIE','Wspólny plan widać od pierwszego ekranu.','Wyraźne hasło łączy trenera i klienta, a podgląd treningu pokazuje od razu, co można zrobić w aplikacji.'],
      ['jak-to-dziala','WSPÓLNA PRACA','Od pierwszego zaproszenia do zapisu serii.','Trzy kroki porządkują drogę od znalezienia trenera do treningu, który obie strony widzą w tej samej historii.'],
      ['dla-kogo','RÓŻNE ROLE','Każdy specjalista wie, co jest dostępne.','Osobne karty opisują perspektywę klienta i trenera. Panel dietetyka jest wyraźnie oznaczony jako przygotowywany.'],
      ['plan-treningowy','SESJA W PRAKTYCE','Konkretne dane zamiast obietnic.','Podgląd pokazuje ćwiczenie, serie, powtórzenia i ciężar. Ocena wysiłku i ból domykają wpis po treningu.'],
      ['postepy','HISTORIA POSTĘPÓW','Trening ma szerszy kontekst.','Kalendarz nawyków, tygodniowe podsumowanie i odpowiedź trenerki łączą treningi z samopoczuciem oraz regeneracją.']
    ]};
    const notes=notesByTheme[project.theme]??[];
    const annotations=notes.map(([anchor,kicker,title,text],index)=>{const note=el('article','project-annotation '+(index%2?'annotation--right':'annotation--left'));note.dataset.anchor=anchor;const line=el('span','annotation-line');line.setAttribute('aria-hidden','true');const body=el('div','annotation-body');body.append(el('span','eyebrow',kicker),el('h3','',title),el('p','',text));note.append(line,body);walkthrough.append(note);return note;});
    if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      walkthrough.classList.add('annotations-animated');
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('visible',entry.isIntersecting)),{rootMargin:'-10% 0px -45% 0px',threshold:0});
      annotations.forEach(note=>observer.observe(note));
    }
    study.append(walkthrough);let layout=null,scrollUpdate=0;
    let revealed=0,expandAll=false,expanding=false,expandFrame=0;
    const expand=el('button','sheet-expand','Rozwiń całość ↓');expand.type='button';expand.setAttribute('aria-expanded','false');lead.append(expand);
    const finishExpansion=()=>{expanding=false;expandAll=true;expand.setAttribute('aria-expanded','true');expand.textContent='Cały projekt rozwinięty ✓';expand.disabled=true;queueScroll();};
    const stopExpansion=()=>{if(!expanding)return;cancelAnimationFrame(expandFrame);expanding=false;expand.disabled=false;expand.textContent='Rozwiń resztę ↓';};
    addEventListener('wheel',stopExpansion,{passive:true});addEventListener('touchstart',stopExpansion,{passive:true});
    addEventListener('keydown',event=>{if(['Escape','ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))stopExpansion();});
    expand.addEventListener('click',()=>{
      if(expanding)return;
      if(reducedPaper.matches){finishExpansion();return;}
      const total=frame.getBoundingClientRect().height,startReveal=revealed,startScroll=scrollY;
      const remaining=Math.max(0,total-startReveal);
      const duration=Math.max(2800,Math.min(12000,remaining/850*1000));
      const started=performance.now();expanding=true;expand.disabled=true;expand.textContent='Rozwijanie projektu…';
      const tick=now=>{
        if(!expanding)return;
        const t=Math.min(1,(now-started)/duration);
        const eased=t*t*(3-2*t);
        const height=frame.getBoundingClientRect().height;
        revealed=Math.min(height,startReveal+(height-startReveal)*eased);
        const stageTop=frame.getBoundingClientRect().top+scrollY;
        const target=Math.max(startScroll,stageTop+revealed-innerHeight*.7);
        const approach=Math.min(1,t*5);
        scrollTo({top:startScroll+(target-startScroll)*approach,behavior:'instant'});
        queueScroll();
        if(t<1)expandFrame=requestAnimationFrame(tick);else finishExpansion();
      };
      expandFrame=requestAnimationFrame(tick);
    });
    const reducedPaper=matchMedia('(prefers-reduced-motion: reduce)');
    let paperLastY=scrollY,paperLastTime=performance.now(),paperEnergy=0;
    const sendScroll=()=>{
      scrollUpdate=0;
      const rect=frame.getBoundingClientRect();
      const minimum=Math.min(rect.height,Math.min(280,innerHeight*.4));
      const visible=Math.max(minimum,innerHeight-rect.top-70);
      revealed=expandAll||reducedPaper.matches?rect.height:expanding?Math.min(rect.height,revealed):Math.min(rect.height,Math.max(revealed,visible));
      const revealTop=preview.offsetTop+bar.offsetHeight+revealed;
      edge.style.top=revealTop.toFixed(1)+'px';
      const remaining=Math.max(0,rect.height-revealed);
      edge.hidden=remaining<1;
      const now=performance.now(),elapsed=Math.max(16,now-paperLastTime);
      const velocity=Math.min(1,Math.abs(scrollY-paperLastY)/elapsed/2);
      paperLastY=scrollY;paperLastTime=now;
      paperEnergy+=(velocity-paperEnergy)*.22;
      const opening=Math.max(0,Math.min(1,(innerHeight-rect.top)/Math.min(innerHeight*.9,700)));
      const ending=Math.max(0,Math.min(1,remaining/180));
      const curlHeight=reducedPaper.matches?0:(14+(1-opening)*14+paperEnergy*8)*ending;
      edge.style.setProperty('--curl-height',curlHeight.toFixed(1)+'px');
      edge.style.setProperty('--paper-end',ending.toFixed(3));
      const scale=rect.width/1440;
      const slice=Math.max(0,revealed);
      curlFrame.style.height=(layout?.height || 900)+'px';
      curlFrame.style.transform=`translateY(${-slice.toFixed(1)}px) scale(${scale})`;
      curlFrame.contentWindow?.postMessage({type:'stfs-showcase-scroll',frameTop:rect.top,scale,viewportHeight:innerHeight},'*');
      edge.style.setProperty('--curl-angle',((-34-(1-opening)*20-paperEnergy*12)*ending).toFixed(1)+'deg');
      edge.style.setProperty('--curl-shadow',(curlHeight*.48).toFixed(1)+'px');
      edge.style.setProperty('--sheet-label-opacity',((1-opening)*.8).toFixed(2));
      const hidden=Math.max(0,rect.height-revealed);
      stage.style.clipPath=`inset(0 0 ${hidden.toFixed(1)}px 0)`;
      frame.contentWindow?.postMessage({type:'stfs-showcase-scroll',frameTop:rect.top,scale:rect.width/1440,viewportHeight:innerHeight},'*');
      if(paperEnergy>.01)scrollUpdate=requestAnimationFrame(sendScroll);
    };
    const queueScroll=()=>{if(!scrollUpdate)scrollUpdate=requestAnimationFrame(sendScroll);};
    const resize=()=>{const scale=stage.clientWidth/1440;if(!layout)return;frame.style.width='1440px';frame.style.height=layout.height+'px';frame.style.transform=`scale(${scale})`;stage.style.height=(layout.height*scale)+'px';annotations.forEach(note=>{const section=layout.sections[note.dataset.anchor];if(section)note.style.top=(preview.offsetTop+bar.offsetHeight+(section.y+Math.min(section.height*.22,210))*scale)+'px';});queueScroll();};
    window.addEventListener('scroll',queueScroll,{passive:true});window.addEventListener('resize',queueScroll);frame.addEventListener('load',queueScroll);queueScroll();
    window.addEventListener('message',event=>{if(event.source!==frame.contentWindow)return;const data=event.data;if(data?.type==='stfs-stage-ready'&&typeof data.key==='string'&&typeof data.ready==='boolean'){annotations.filter(note=>note.dataset.anchor===data.key).forEach(note=>note.classList.toggle('stage-ready',data.ready));return;}if(data?.type!=='stfs-showcase-layout'||!Number.isFinite(data.height)||data.height<100||data.height>60000||!data.sections||typeof data.sections!=='object')return;layout={height:data.height,sections:{}};for(const [key,section] of Object.entries(data.sections)){if(Number.isFinite(section.y)&&Number.isFinite(section.height)&&section.y>=0&&section.y<60000&&section.height>=0)layout.sections[key]=section;}walkthrough.classList.add('stage-gated');resize();});new ResizeObserver(resize).observe(stage);
    const closing=el('section','closing');closing.append(el('span','eyebrow','TWÓJ PROJEKT. TWÓJ CHARAKTER.'),el('h2','','Stwórzmy coś, co pasuje do Twojej firmy.'));const cta=el('a','pill','Porozmawiajmy ↗');cta.href='/#konsultacja';closing.append(cta);study.append(closing);setupReveal();
  }
}

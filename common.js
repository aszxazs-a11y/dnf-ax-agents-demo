// 글꼴은 화면을 막지 않게 따로 불러온다. 늦거나 막혀 있으면 기본 글꼴(맑은 고딕)로 먼저 보인다
(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css';document.head.appendChild(l)})();
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
(()=>{
document.body.innerHTML=`<div class="w"><header><a class="b" href="index.html">DNF 업무 보조 에이전트</a></header><main id="m"></main><footer>개인 포트폴리오 · 네오플 공식 서비스 아님</footer></div>`})();
const M=$('#m');let tok=0,live=false;const ping=fetch('/api/ping').then(r=>r.json()).then(j=>live=!!j.ok).catch(()=>{});
// 서버가 없는 공개판에서는 예시 결과만 열린다는 것을 먼저 알린다
ping.then(()=>{if(!live)$('header').insertAdjacentHTML('afterend','<p class="demo" role="note">공개 시연판 · 미리 실행해 둔 예시 결과만 확인 가능</p>')});
function put(h){M.innerHTML=h;scrollTo(0,0);const t=$('h1');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
async function post(u,o){let r,j;try{r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});j=await r.json()}catch(e){throw '연결 실패. 다시 시도 필요'}if(!r.ok)throw j.말||'다시 시도 필요';return j}
// 진행 화면. 서버가 지금 하는 일을 한 문장으로 알려 준다
const runv=(say,small,n)=>`<div class="run"><p id="say" role="status">${E(say)}</p><div class="stp" id="stp">${stp(1,n)}</div><small>${E(small)}</small></div>`;
const stp=(i,n)=>`<div class="sb" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i class="${k+1<i?'ok':k+1===i?'on':''}"></i>`).join('')}</div><span>전체 ${n}단계 중 ${i}단계</span>`;
async function wait(url,first,small,n,done,fail){const my=++tok;put(runv(first,small,n));let miss=0,last='1/'+n;
while(my===tok){await new Promise(r=>setTimeout(r,1200));if(my!==tok)return;let s;try{s=await(await fetch(url)).json();miss=0}catch(e){if(++miss<6)continue;return fail('연결 끊김. 다시 시도 필요')}
if(my!==tok)return;if(s.상태==='끝')return done(s.결과);if(s.상태!=='도는 중')return fail(s.말||'다시 시도 필요');const p=$('#say');if(s.말&&p.textContent!==s.말)p.textContent=s.말;const d=s.단계;if(d&&d.join('/')!==last){last=d.join('/');$('#stp').innerHTML=stp(...d)}}}

// 도트 그림: 빈 테두리를 빼고 칸에 맞게 키운다. 점 크기가 고르게 보이도록 모니터 점의 정수배로만 키우고, 함께 넘긴 그림끼리는 같은 배율을 쓴다
async function fit(boxes,px=20,py=28,bt=14){const L=[];for(const b of boxes){const i=b.querySelector('.sp2');if(!i)continue;try{await i.decode()}catch(e){i.style.visibility='';continue}const w=i.naturalWidth,h=i.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,w,h).data;let a=w,t=h,r=0,u=0;for(let y=0;y<h;y++)for(let q=0;q<w;q++)if(d[(y*w+q)*4+3]>20){a=Math.min(a,q);r=Math.max(r,q);t=Math.min(t,y);u=Math.max(u,y)}L.push({b,i,w,h,a,t,r:r+1,u:u+1})}
if(!L.length)return;const D=devicePixelRatio||1,k=Math.max(1,Math.floor(D*Math.min(...L.map(o=>Math.min((o.b.clientWidth-px)/(o.r-o.a),(o.b.clientHeight-py)/(o.u-o.t))))))/D,R=v=>Math.round(v*D)/D;for(const o of L)Object.assign(o.i.style,{width:o.w*k+'px',height:o.h*k+'px',left:R((o.b.clientWidth-(o.r-o.a)*k)/2-o.a*k)+'px',top:R(o.b.clientHeight-bt-o.u*k)+'px',visibility:''})}

/* ===== CONFIG: edit only this block to switch chain / set the CA ===== */
const CONFIG = {
  chain: "bsc",                 // "bsc" | "eth" | "base" | "sol"
  ca: "0xcomingsoon",           // paste the real contract address here
  supply: "TBA",
  tax: "TBA",
  // optional overrides (leave "" to auto-build from the chain preset)
  buyLink: "", chartLink: "", explorerLink: ""
};
const CHAINS = {
  bsc:  { name:"BSC", native:"BNB", dex:"PancakeSwap", explorerName:"BscScan", wallet:"MetaMask, Trust Wallet or Binance Wallet",
          buy:ca=>"https://pancakeswap.finance/swap?outputCurrency="+ca+"&chain=bsc", chart:ca=>"https://dexscreener.com/bsc/"+ca, explorer:ca=>"https://bscscan.com/token/"+ca,
          home:{buy:"https://pancakeswap.finance/swap?chain=bsc",chart:"https://dexscreener.com/bsc",explorer:"https://bscscan.com"} },
  eth:  { name:"Ethereum", native:"ETH", dex:"Uniswap", explorerName:"Etherscan", wallet:"MetaMask or Rabby",
          buy:ca=>"https://app.uniswap.org/swap?outputCurrency="+ca+"&chain=mainnet", chart:ca=>"https://dexscreener.com/ethereum/"+ca, explorer:ca=>"https://etherscan.io/token/"+ca,
          home:{buy:"https://app.uniswap.org/swap",chart:"https://dexscreener.com/ethereum",explorer:"https://etherscan.io"} },
  base: { name:"Base", native:"ETH", dex:"Uniswap", explorerName:"BaseScan", wallet:"MetaMask, Rabby or Coinbase Wallet",
          buy:ca=>"https://app.uniswap.org/swap?outputCurrency="+ca+"&chain=base", chart:ca=>"https://dexscreener.com/base/"+ca, explorer:ca=>"https://basescan.org/token/"+ca,
          home:{buy:"https://app.uniswap.org/swap?chain=base",chart:"https://dexscreener.com/base",explorer:"https://basescan.org"} },
  sol:  { name:"Solana", native:"SOL", dex:"Jupiter", explorerName:"Solscan", wallet:"Phantom or Solflare",
          buy:ca=>"https://jup.ag/swap/SOL-"+ca, chart:ca=>"https://dexscreener.com/solana/"+ca, explorer:ca=>"https://solscan.io/token/"+ca,
          home:{buy:"https://jup.ag",chart:"https://dexscreener.com/solana",explorer:"https://solscan.io"} }
};
/* ===================================================================== */
(function(){
  const C = CHAINS[CONFIG.chain] || CHAINS.bsc;
  const live = CONFIG.ca && !/comingsoon/i.test(CONFIG.ca);
  const links = {
    buy: CONFIG.buyLink || (live ? C.buy(CONFIG.ca) : C.home.buy),
    chart: CONFIG.chartLink || (live ? C.chart(CONFIG.ca) : C.home.chart),
    explorer: CONFIG.explorerLink || (live ? C.explorer(CONFIG.ca) : C.home.explorer)
  };
  const text = {chainName:C.name, native:C.native, dexName:C.dex, explorerName:C.explorerName, wallet:C.wallet, ca:CONFIG.ca, supply:CONFIG.supply, tax:CONFIG.tax};
  document.querySelectorAll("[data-text]").forEach(el=>{ const v=text[el.dataset.text]; if(v!=null) el.textContent=v; });
  document.querySelectorAll("[data-link]").forEach(el=>{ el.href = links[el.dataset.link]; });

  const toast = document.getElementById("toast");
  function say(m){ toast.textContent=m; toast.classList.add("on"); clearTimeout(say.t); say.t=setTimeout(()=>toast.classList.remove("on"),1600); }
  document.querySelectorAll(".copy").forEach(b=>b.addEventListener("click",()=>{
    const done=()=>say(live?"CA copied! 🐾":"CA coming soon. Copied the placeholder 🐾");
    if(navigator.clipboard) navigator.clipboard.writeText(CONFIG.ca).then(done,done); else done();
  }));

  // marquee
  const words=["哈基仙人","FROST IMMORTAL","五台山","猫仙人","WAGMI 🐾","仙猫赐福","HAJIMI","❄"];
  const mq=document.getElementById("mq"); let h="";
  for(let i=0;i<2;i++) words.concat(words).forEach(w=>{ h+='<span class="'+(/[\u4e00-\u9fff]/.test(w)?"c":"")+'">'+w+'</span><span>✦</span>'; });
  mq.innerHTML=h;

  // reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

  // snow
  const cv=document.getElementById("snow"), ctx=cv.getContext("2d"); let W,H,flakes=[],snowOn=true;
  function rs(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
  rs(); addEventListener("resize",rs);
  const N = innerWidth<700?55:110;
  for(let i=0;i<N;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.6,s:Math.random()*.8+.3,d:Math.random()*Math.PI*2,g:Math.random()<.25});
  (function loop(){
    ctx.clearRect(0,0,W,H);
    if(snowOn){ for(const f of flakes){ f.y+=f.s; f.d+=.01; f.x+=Math.sin(f.d)*.4; if(f.y>H){f.y=-5;f.x=Math.random()*W;}
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,7); ctx.fillStyle=f.g?"rgba(252,213,53,.85)":"rgba(255,255,255,.8)"; ctx.fill(); } }
    requestAnimationFrame(loop);
  })();
  const tg=document.getElementById("snowToggle");
  function toggleSnow(){ snowOn=!snowOn; tg.classList.toggle("on",snowOn); tg.setAttribute("aria-checked",snowOn); say(snowOn?"❄ Snow falls on Mount Wutai":"☀ The sun comes out"); }
  tg.addEventListener("click",toggleSnow); tg.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleSnow();} });

  // fortunes
  const F=[
    ["上上签","猫仙护体，财运亨通","The Cat Immortal shields you. Fortune flows your way."],
    ["上签","风雪不侵，心如止水","No storm can touch you. Your mind is still water."],
    ["上上签","一猫得道，钱包升天","One cat attains enlightenment, and your wallet ascends."],
    ["中签","耐心如猫，静待花开","Be patient like a cat and wait for the bloom."],
    ["上签","金光一现，好运连连","A flash of golden light, then luck after luck."],
    ["上上签","五台加持，万事顺遂","Blessed by the five terraces. All goes smoothly."],
    ["中签","莫追高，莫恐慌，喵","Don't chase pumps, don't panic. Meow."],
    ["上签","暖心一抱，寒冬不寒","A warm hug makes the winter not so cold."],
    ["上上签","仙猫点头，梦想成真","The immortal cat nods. Your dream comes true."],
    ["中签","今日宜撸猫，忌FUD","Today: pet cats. Avoid: FUD."]
  ];
  const fortune=document.getElementById("fortune"), qian=document.getElementById("qian");
  function draw(){
    qian.classList.remove("shake"); void qian.offsetWidth; qian.classList.add("shake");
    setTimeout(()=>{ const f=F[Math.floor(Math.random()*F.length)];
      fortune.innerHTML='<span class="lv">'+f[0]+'</span><div class="zh">'+f[1]+'</div><div>'+f[2]+'</div>';
      fortune.classList.remove("on"); void fortune.offsetWidth; fortune.classList.add("on"); },550);
  }
  document.getElementById("qianBtn").addEventListener("click",draw);
  qian.addEventListener("click",draw); qian.addEventListener("keydown",e=>{ if(e.key==="Enter")draw(); });
  document.getElementById("heroCat").addEventListener("click",()=>{ const f=F[Math.floor(Math.random()*F.length)]; say("🙏 "+f[1]+" · "+f[2]); });

  // pet counter
  const pet=document.getElementById("pet"), frost=document.getElementById("frost"), melt=document.getElementById("melt"), petsEl=document.getElementById("pets"), mt=document.getElementById("meltTxt");
  let pets=+(localStorage.getItem("haji_pets")||0);
  function upd(){ const p=Math.min(pets/30,1); frost.style.opacity=(1-p).toFixed(2); melt.style.width=(p*100)+"%"; petsEl.textContent=pets; mt.textContent=p>=1?"fully melted! 仙人暖了 🧡":"frost "+Math.round((1-p)*100)+"%"; if(p>=1) frost.textContent=""; }
  upd();
  pet.addEventListener("pointerdown",e=>{ pets++; localStorage.setItem("haji_pets",pets); upd();
    const h=document.createElement("div"); h.className="heart"; h.textContent=["🧡","🐾","✨","❤️"][pets%4]; h.style.left=e.clientX-12+"px"; h.style.top=e.clientY-20+"px"; document.body.appendChild(h); setTimeout(()=>h.remove(),1000);
    if(pets===30) say("🔥 You melted the frost! 仙人暖了");
  });

  // gallery: drag + lightbox
  const hand=document.getElementById("hand"); let dn=false,sx=0,sl=0,moved=false;
  hand.addEventListener("mousedown",e=>{dn=true;moved=false;sx=e.pageX;sl=hand.scrollLeft;hand.style.scrollSnapType="none";});
  addEventListener("mouseup",()=>{ if(dn){dn=false;hand.style.scrollSnapType="";} });
  hand.addEventListener("mousemove",e=>{ if(!dn)return; const dx=e.pageX-sx; if(Math.abs(dx)>4)moved=true; hand.scrollLeft=sl-dx; });
  const lb=document.getElementById("lb");
  hand.querySelectorAll("img").forEach(im=>im.addEventListener("click",()=>{ if(moved)return; lb.querySelector("img").src=im.src; lb.querySelector("img").alt=im.alt; lb.classList.add("on"); }));
  lb.addEventListener("click",()=>lb.classList.remove("on"));

  // Douyin embed (lazy): official open.douyin.com player over a poster fallback
  const dy=document.getElementById("dyScreen");
  const dio=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ dio.disconnect();
    const f=document.createElement("iframe");
    f.src="https://open.douyin.com/player/video?vid=7716148384382779995&autoplay=0";
    f.title="哈基仙人 on Douyin 抖音"; f.allow="autoplay; fullscreen; encrypted-media";
    f.referrerPolicy="unsafe-url"; f.loading="lazy";
    dy.appendChild(f); } },{rootMargin:"400px"});
  dio.observe(dy);

  // X embed: load widgets.js lazily; fallback card stays until the widget renders
  const xin=document.getElementById("xin");
  const xio=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ xio.disconnect();
    window.twttr=window.twttr||{_e:[],ready:function(f){this._e.push(f);}};
    const s=document.createElement("script"); s.src="https://platform.twitter.com/widgets.js"; s.async=true; s.charset="utf-8"; document.body.appendChild(s);
    window.twttr.ready(t=>t.events.bind("rendered",()=>xin.classList.add("done")));
  } },{rootMargin:"600px"});
  xio.observe(xin);
})();
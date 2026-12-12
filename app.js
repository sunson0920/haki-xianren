/* ===== CONFIG: edit only this block to switch chain / set the CA ===== */
const CONFIG = {
  chain: "bsc",                 // "bsc" | "eth" | "base" | "sol"
  ca: "0xbc399ec966a19195146648352b2c842f683434b5",           // paste the real contract address here
  supply: "1B",
  tax: "0%",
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
  const cv=document.getElementById("snow"), ctx=cv.getContext("2d"); let W,H,flakes=[];
  function rs(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
  rs(); addEventListener("resize",rs);
  const N = innerWidth<700?55:110;
  for(let i=0;i<N;i++) flakes.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.6+.6,s:Math.random()*.8+.3,d:Math.random()*Math.PI*2,g:Math.random()<.25});
  (function loop(){
    ctx.clearRect(0,0,W,H);
    for(const f of flakes){ f.y+=f.s; f.d+=.01; f.x+=Math.sin(f.d)*.4; if(f.y>H){f.y=-5;f.x=Math.random()*W;}
      ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,7); ctx.fillStyle=f.g?"rgba(252,213,53,.85)":"rgba(255,255,255,.8)"; ctx.fill(); }
    requestAnimationFrame(loop);
  })();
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
  document.getElementById("heroCat").addEventListener("click",()=>{ const f=F[Math.floor(Math.random()*F.length)]; say("🙏 "+f[1]+" · "+f[2]); });

  // gallery: lightbox
  const lb=document.getElementById("lb");
  function closeLb(){ lb.classList.remove("on"); }
  document.querySelectorAll(".bento .t img").forEach(im=>{ im.tabIndex=0; im.setAttribute("role","button");
    const open=()=>{ const cap=im.parentElement.querySelector("figcaption"); lb.querySelector("img").src=im.src; lb.querySelector("img").alt=im.alt; lb.querySelector("figcaption").innerHTML=cap?cap.innerHTML:""; lb.classList.add("on"); };
    im.addEventListener("click",open); im.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();open();} }); });
  lb.addEventListener("click",closeLb);
  addEventListener("keydown",e=>{ if(e.key==="Escape") closeLb(); });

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
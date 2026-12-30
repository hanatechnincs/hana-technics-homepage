(() => {
  "use strict";
  const data = window.HANA_CONTENT;
  if (!data) return;
  const nav = document.getElementById("mainNav"), toggle = document.getElementById("navToggle");
  const make = (tag, cls, str) => { const node = document.createElement(tag); if(cls)node.className=cls;if(str!==undefined)node.textContent=str;return node; };
  const emailHref = (subject) => "mailto:"+data.email+(subject?"?subject="+encodeURIComponent(subject):"");
  const add = (parent,...children)=>{parent.append(...children);return parent;};
  const icons = ["✚","⚡","◈","▥"];
  function render(lang) {
    const d=data[lang]||data.ko;
    document.documentElement.lang=lang;
    for (const elem of document.querySelectorAll("[data-t]")) {
      const key=elem.dataset.t; if (typeof d[key]==="string") elem.textContent=d[key];
    }
    document.title=lang==="ko"?"(주)하나테크닉스 | Hana Technics Corp.":"Hana Technics Corp. | EMI & EMP Filters";
    document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
    const grid=document.getElementById("productGrid");grid.replaceChildren();
    d.products.forEach(p=>{
      const card=make("article","product-card");
      const frame=make("div","product-image"), im=make("img");
      im.src=p.image;im.alt=p.alt;im.loading="eager";im.width=299;im.height=231;frame.append(im);
      const body=make("div","product-body"), tags=make("div","tags");
      p.tags.forEach(t=>tags.append(make("span","tag",t)));
      const a=make("a","text-link",d.inquire+" →");a.href=emailHref(p.name+" inquiry");
      add(body,make("h3","",p.name),make("p","product-subtitle",p.subtitle),make("p","product-description",p.desc),tags,a);
      add(card,frame,body);grid.append(card);
    });
    const featured=document.getElementById("featuredProduct");featured.replaceChildren();
    const fcopy=make("div","featured-copy");add(fcopy,make("p","section-kicker",d.productLine),make("h3","",d.featuredTitle),make("p","",d.featuredDesc));
    const mdl=make("div","featured-model");add(mdl,make("span","",d.model),make("strong","","2ES001B3X"));
    const fa=make("a","btn dark",d.inquire+" →");fa.href=emailHref("2ES001B3X inquiry");
    add(featured,fcopy,mdl,fa);
    const mg=document.getElementById("marketGrid");mg.replaceChildren();
    d.markets.forEach((m,i)=>{const n=make("article","market-card");const icon=make("span","market-icon",icons[i]);icon.setAttribute("aria-hidden","true");add(n,icon,make("p","market-en",m.en),make("h3","",m.title),make("p","",m.desc));mg.append(n);});
    const tl=document.getElementById("timeline");tl.replaceChildren();
    d.history.forEach(h=>{const li=make("li");const body=make("div","timeline-body");body.append(make("span","timeline-text",h.text));if(h.image){const link=make("a","timeline-photo");link.href=h.image;link.target="_blank";link.rel="noopener noreferrer";link.setAttribute("aria-label",h.year+" "+(lang==="ko"?"연혁 사진 확대":"historical image, open full size"));const im=make("img");im.src=h.image;im.alt=h.year+" "+h.text;im.loading="eager";link.append(im);body.append(link);}add(li,make("strong","timeline-year",h.year),body);tl.append(li);});
    document.getElementById("emailLink").textContent=data.email;
    document.getElementById("emailLink").href=emailHref("");
    document.getElementById("emailButton").href=emailHref(lang==="ko"?"하나테크닉스 제품 및 기술 문의":"Hana Technics product inquiry");
    toggle.setAttribute("aria-label",lang==="ko"?"메뉴 열기":"Open menu");
    try {localStorage.setItem("hana-language",lang)} catch {}
  }
  let lang="ko";
  try{if(localStorage.getItem("hana-language")==="en")lang="en"}catch{}
  document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>render(b.dataset.lang)));
  function closeMenu(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}
  toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")!=="true";nav.classList.toggle("open",open);toggle.setAttribute("aria-expanded",String(open));});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
  document.addEventListener("click",e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeMenu();});
  window.addEventListener("resize",()=>{if(innerWidth>900)closeMenu();});
  document.getElementById("year").textContent=new Date().getFullYear();
  render(lang);
})();
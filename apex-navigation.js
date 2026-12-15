// FALCON ONE INSIGHT — shared responsive application shell.
// Every module uses this single navigation source so the workspace stays consistent.
(() => {
  const groups = [
    [null, [["Command Centre","index.html","⌂"]]],
    ["DISCOVER", [["AI Prospect Discovery","ai-prospect-discovery.html","⌕"],["Company Intelligence","company-intelligence.html","▦"]]],
    ["RELATIONSHIPS", [["Prospects & CRM","prospects-crm.html","♙"],["Referrals & Relationships","referrals-relationships.html","♧"]]],
    ["ENGAGE", [["Outreach Studio","outreach-studio.html","➤"],["Templates Library","templates-library.html","▤"]]],
    ["CONVERT & GROW", [["Sales Pipeline","sales-pipeline.html","▽"],["Quotations","quotations.html","▧"],["Clients & Expansion","clients-expansion.html","↗"]]],
    ["OPERATIONS", [["Tasks & Follow-ups","tasks-followups.html","☷"],["Automation & Workflows","automation-workflows.html","⌘"]]],
    ["INTELLIGENCE", [["Analytics & Revenue","analytics-revenue.html","▥"],["Data & Imports","data-imports.html","⇧"]]],
    ["ADMINISTRATION", [["Team & Settings","team-settings.html","⚙"]]]
  ];
  const standard = "prospecting-intelligence-standard.md";
  const path = location.pathname.split("/").pop() || "index.html";
  const active = path === "automation-workflows.html" && location.hash === "#tasks" ? "Tasks & Follow-ups" :
    (groups.flatMap(g => g[1]).find(x => x[1] === path)?.[0] || "Command Centre");
  const activeGroupIndex = groups.findIndex(g => g[1].some(x => x[0] === active));
  const style = document.createElement("style");
  style.textContent = `
    :root{--f1-red:#e52537;--f1-blue:#1768e8;--f1-navy:#12224c;--f1-bg:#f3f6fb;--f1-line:#dce4ef;--f1-muted:#64748b;--f1-sidebar:238px}
    body{padding-left:var(--f1-sidebar)!important;background:var(--f1-bg)!important;min-width:320px}
    .insight-sidebar{position:fixed;inset:0 auto 0 0;width:var(--f1-sidebar);background:linear-gradient(180deg,#071735 0%,#0b1d42 62%,#102b5d 100%);border-right:1px solid #1d3d70;z-index:40;display:flex;flex-direction:column;padding:18px 10px 12px;overflow-y:auto;box-shadow:5px 0 24px #06142d30;color:#fff}
    .insight-sidebar-brand{padding:2px 8px 18px;border-bottom:1px solid #ffffff20;margin-bottom:8px}
    .insight-sidebar-brand-row{display:flex;flex-direction:column-reverse;align-items:center;justify-content:center;gap:9px;text-align:center}
    .insight-sidebar-brand-row strong{font-size:22px;font-weight:950;letter-spacing:.1px;color:#fff;white-space:nowrap;line-height:1.05}
    .insight-sidebar-brand-row strong span{color:#f04455}
    .insight-sidebar-emblem{width:112px;height:112px;object-fit:contain;flex:0 0 112px;filter:drop-shadow(0 5px 12px #0008)}
    .insight-sidebar-label{font-size:10px;text-transform:uppercase;letter-spacing:1.4px;color:#8fa7cc;font-weight:850;padding:13px 10px 5px}
    .insight-sidebar a{display:flex;align-items:center;gap:11px;padding:10px 12px;min-height:42px;border-radius:9px;text-decoration:none;color:#edf4ff;font-size:13px;font-weight:620;white-space:nowrap;margin:1px 0;transition:background .15s,color .15s}
    .insight-sidebar a:hover{background:#ffffff16;color:#fff}
    .insight-sidebar a.active{background:linear-gradient(100deg,#1768e8,#0752c8);color:#fff;box-shadow:0 4px 14px #1768e855}
    .insight-sidebar .insight-ico{width:20px;text-align:center;font-size:17px;flex:0 0 20px}
    .insight-group-toggle{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 12px;margin-top:4px;border:0;border-radius:9px;background:transparent;color:#dce8fb;text-align:left;font-size:11px;font-weight:850;letter-spacing:1.2px;cursor:pointer}
    .insight-group-toggle{display:grid;grid-template-columns:20px 1fr 16px;align-items:center;text-align:left}.insight-group-toggle:hover{background:#ffffff12;color:#fff}.insight-group-toggle[aria-expanded="true"]{background:linear-gradient(100deg,#e52537,#bd1027);color:#fff;box-shadow:0 4px 14px #e5253755}.insight-group-name{font-size:11px}.insight-group-chevron{justify-self:end}
    .insight-group-toggle span{font-size:16px;transition:transform .15s}
    .insight-group-toggle[aria-expanded="true"] span{transform:rotate(180deg)}
    .insight-group-links{padding-left:2px}
    .insight-sidebar-foot{margin-top:auto;border-top:1px solid #ffffff20;padding:12px 9px 3px;color:#b6c6df;font-size:10px;line-height:1.55}
    .insight-sidebar-foot a{display:inline;padding:0;min-height:0;color:#8db8ff;font-size:11px}
    .insight-mobile-toggle{display:none!important}
    body>header,body>.top{left:var(--f1-sidebar);width:calc(100vw - var(--f1-sidebar));max-width:none}
    .layout{display:block!important;min-height:calc(100vh - 60px)}
    body>main,body>.main,body .layout>.main,body .layout>main{width:100%;max-width:none!important;min-width:0}
    body .layout>aside:not(.insight-sidebar){display:none!important}
    .mobileNav,.mobile,.mobileMenu{display:none!important}
    body>header,body>.top{box-shadow:0 2px 12px #1d3c650b;background:#fff;border-bottom:1px solid var(--f1-line);min-height:58px}
    body>header .brand,body>.top .brand{display:none!important}
    body>header .subbrand,body>.top .sub,body>.top b,body>header small{border:0!important;padding-left:0!important;font-weight:800;color:var(--f1-navy)}
    body>header .right,body>.top .right{margin-left:auto}
    body>main,body>.main,body .layout>.main,body .layout>main{padding:22px 24px!important}
    body h1{letter-spacing:-.35px}
    body button,body input,body select,body textarea{font-size:14px}
    body :focus-visible{outline:3px solid #8db8ff;outline-offset:2px}
    @media(max-width:760px){body>main,body>.main,body .layout>.main,body .layout>main{padding:14px!important}.insight-sidebar-brand-row strong{font-size:20px}.insight-sidebar-emblem{width:94px;height:94px;flex-basis:94px}}
    @media(max-width:900px){:root{--f1-sidebar:224px}.insight-sidebar{padding-left:9px;padding-right:9px}}
    @media(max-width:760px){
      body{padding-left:0!important}
      body>header,body>.top{left:0;width:100vw;max-width:100vw;padding-left:58px!important}
      .insight-mobile-toggle{display:grid!important;position:fixed;top:10px;left:10px;z-index:60;width:38px;height:38px;place-items:center;border:1px solid var(--f1-line);border-radius:10px;background:#fff;color:var(--f1-navy);font-size:19px;box-shadow:0 2px 8px #1d3c6517}
      .insight-sidebar{transform:translateX(-105%);transition:transform .22s ease;width:min(292px,86vw);box-shadow:8px 0 28px #12224c26}
      body.insight-shell-open .insight-sidebar{transform:translateX(0)}
      .insight-sidebar-backdrop{display:none;position:fixed;inset:0;background:#12224c66;z-index:35}
      body.insight-shell-open .insight-sidebar-backdrop{display:block}
      body>main,body>.main,body .layout>.main,body .layout>main{padding:13px!important}
    }
  `;
  document.head.appendChild(style);
  const navItem = x => '<a href="' + x[1] + '" class="' + (x[0]===active?"active":"") + '"' + (x[0]===active?' aria-current="page"':'') + '><span class="insight-ico" aria-hidden="true">' + x[2] + '</span><span>' + x[0] + '</span></a>';
  const aside = document.createElement("aside");
  aside.className = "insight-sidebar";
  aside.setAttribute("aria-label","FALCON ONE INSIGHT main navigation");
  aside.innerHTML = '<div class="insight-sidebar-brand"><div class="insight-sidebar-brand-row"><strong>FALCON <span>ONE</span><small style="display:block;font-size:10px;letter-spacing:3px;color:#12224c;margin-top:4px">INSIGHT</small></strong><img class="insight-sidebar-emblem" src="data:image/webp;base64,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" alt="Falcon One emblem"></div></div>' +
    groups.map((g,i) => i===0 ? g[1].map(navItem).join("") : '<button type="button" class="insight-group-toggle" aria-expanded="' + (i===activeGroupIndex) + '" data-group="' + i + '" data-active="' + (i===activeGroupIndex) + '">' + ({"DISCOVER":"⌕","RELATIONSHIPS":"♙","ENGAGE":"➤","CONVERT & GROW":"▥","OPERATIONS":"☷","INTELLIGENCE":"◷","ADMINISTRATION":"⚙"}[g[0]]||"") + '<span class="insight-group-name">' + g[0] + '</span><span class="insight-group-chevron" aria-hidden="true">⌄</span></button><div class="insight-group-links" data-group-links="' + i + '" style="display:' + (i===activeGroupIndex?"block":"none") + '">' + g[1].map(navItem).join("") + '</div>').join("") +
    '<div class="insight-sidebar-foot">FALCON ONE INSIGHT<br>Business Development & Growth Intelligence<br><a href="' + standard + '">Prospecting operating standard ↗</a></div>';
  const backdrop = document.createElement("div");
  backdrop.className = "insight-sidebar-backdrop";
  backdrop.addEventListener("click",()=>{document.body.classList.remove("insight-shell-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";});
  document.body.prepend(backdrop);
  document.body.prepend(aside);
  const toggle = document.createElement("button");
  toggle.className = "insight-mobile-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label","Open navigation");
  toggle.setAttribute("aria-expanded","false");
  toggle.textContent = "☰";
  toggle.addEventListener("click",()=>{
    const open=document.body.classList.toggle("insight-shell-open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    toggle.textContent=open?"×":"☰";
  });
  aside.addEventListener("click",e=>{if(e.target.closest("a")&&matchMedia("(max-width:760px)").matches){document.body.classList.remove("insight-shell-open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}});
  aside.querySelectorAll(".insight-group-toggle").forEach(btn=>btn.addEventListener("click",()=>{const id=btn.dataset.group,links=aside.querySelector('[data-group-links="'+id+'"]'),open=btn.getAttribute("aria-expanded")!=="true";aside.querySelectorAll(".insight-group-toggle").forEach(x=>{x.setAttribute("aria-expanded","false");const panel=aside.querySelector('[data-group-links="'+x.dataset.group+'"]');if(panel)panel.style.display="none"});btn.setAttribute("aria-expanded",String(open));if(links)links.style.display=open?"block":"none"}));
  document.body.appendChild(toggle);
})();

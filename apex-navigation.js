// Shared persistent navigation for every INSIGHT module page.
(() => {
  const links = [
    ["Command Centre","index.html","⌂"],
    ["AI Prospect Discovery","ai-prospect-discovery.html","⌕"],
    ["Company Intelligence","company-intelligence.html","▦"],
    ["Prospects & CRM","prospects-crm.html","♙"],
    ["Outreach Studio","outreach-studio.html","➤"],
    ["Templates Library","templates-library.html","▤"],
    ["Sales Pipeline","sales-pipeline.html","▽"],
    ["Quotations","quotations.html","▧"],
    ["Referrals & Relationships","referrals-relationships.html","♧"],
    ["Automation & Workflows","automation-workflows.html","⌘"],
    ["Tasks & Follow-ups","automation-workflows.html#tasks","☷"],
    ["Analytics & Revenue","analytics-revenue.html","▥"],
    ["Clients & Expansion","clients-expansion.html","♧"],
    ["Data & Imports","data-imports.html","⇧"],
    ["Team & Settings","team-settings.html","⚙"]
  ];
  const path = location.pathname.split("/").pop() || "index.html";
  const active = path === "automation-workflows.html" && location.hash === "#tasks" ? "Tasks & Follow-ups" :
    ((links.find(x => x[1].split("#")[0] === path) || [])[0] || "Command Centre");
  const style = document.createElement("style");
  style.textContent = [
    "body{padding-left:232px!important}",
    ".insight-sidebar{position:fixed;inset:0 auto 0 0;width:232px;background:#fff;border-right:1px solid #d9e3f1;z-index:40;display:flex;flex-direction:column;padding:14px 9px;overflow-y:auto;box-shadow:2px 0 12px #1d3c6508}",
    ".insight-sidebar-brand{padding:5px 9px 15px;border-bottom:1px solid #edf1f7;margin-bottom:10px;line-height:1}",
    ".insight-sidebar-brand strong{font-size:19px;font-weight:950;letter-spacing:.2px;color:#1768e8}",
    ".insight-sidebar-brand strong span{color:#e52537}",
    ".insight-sidebar-brand small{display:block;font-size:10px;letter-spacing:3px;font-weight:900;color:#14264b;margin-top:5px}",
    ".insight-sidebar-label{font-size:10px;text-transform:uppercase;letter-spacing:1.1px;color:#8996aa;font-weight:800;padding:10px 10px 5px}",
    ".insight-sidebar a{display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:9px;text-decoration:none;color:#263957;font-size:12.5px;font-weight:600;white-space:nowrap;margin:1px 0}",
    ".insight-sidebar a:hover{background:#edf4ff;color:#1768e8}",
    ".insight-sidebar a.active{background:linear-gradient(90deg,#f32339,#b90d24);color:#fff;box-shadow:0 3px 10px #e5253735}",
    ".insight-sidebar .insight-ico{width:19px;text-align:center;font-size:16px;flex:0 0 19px}",
    ".insight-sidebar-foot{margin-top:auto;border-top:1px solid #edf1f7;padding:12px 9px 3px;color:#718096;font-size:10px;line-height:1.5}",
    ".insight-mobile-toggle{display:none!important}",
    "body>header,body>.top{left:0;width:100%;max-width:100%}",
    ".layout{display:block!important;min-height:calc(100vh - 60px)}",
    "body>main,body>.main,body .layout>.main,body .layout>main{width:100%;max-width:none!important}",
    "body .layout>aside:not(.insight-sidebar){display:none!important}",
    ".mobileNav{display:none!important}",
    "@media(max-width:760px){body{padding-left:0!important}body>header,body>.top{left:0;width:100%;max-width:100%;padding-left:52px!important}.insight-mobile-toggle{display:grid!important;position:fixed;top:9px;left:9px;z-index:60;width:36px;height:36px;place-items:center;border:1px solid #d9e3f1;border-radius:9px;background:#fff;color:#14264b;font-size:18px;box-shadow:0 2px 8px #1d3c6517}.insight-sidebar{transform:translateX(-105%);transition:transform .2s ease;width:min(280px,85vw);box-shadow:8px 0 28px #12224c26}body.insight-shell-open .insight-sidebar{transform:translateX(0)}.insight-sidebar-backdrop{display:none;position:fixed;inset:0;background:#12224c66;z-index:35}body.insight-shell-open .insight-sidebar-backdrop{display:block}body>main,body>.main,body .layout>.main,body .layout>main{padding:12px!important}}"
  ].join("");
  document.head.appendChild(style);
  const navItem = x => '<a href="' + x[1] + '" class="' + (x[0]===active?"active":"") + '"' + (x[0]===active?' aria-current="page"':'') + '><span class="insight-ico">' + x[2] + '</span><span>' + x[0] + '</span></a>';
  const aside = document.createElement("aside");
  aside.className = "insight-sidebar";
  aside.setAttribute("aria-label","INSIGHT main navigation");
  aside.innerHTML = '<div class="insight-sidebar-brand"><strong>FALCON <span>ONE</span></strong><small>INSIGHT</small></div><div class="insight-sidebar-label">Workspace</div>' +
    links.slice(0,6).map(navItem).join("") +
    '<div class="insight-sidebar-label">Sales & Operations</div>' +
    links.slice(6).map(navItem).join("") +
    '<div class="insight-sidebar-foot">Falcon One INSIGHT<br>Business Development & Growth Intelligence</div>';
  const backdrop = document.createElement("div");
  backdrop.className = "insight-sidebar-backdrop";
  backdrop.addEventListener("click",()=>document.body.classList.remove("insight-shell-open"));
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
    toggle.textContent=open?"×":"☰";
  });
  document.body.appendChild(toggle);
})();
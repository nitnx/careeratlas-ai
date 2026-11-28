(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function d(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=d(i);fetch(i.href,n)}})();const S={dsa:"DSA & Algorithms",typescript_web:"TypeScript / Frontend",python_ai:"Python & AI / ML",backend_apis:"Backend & APIs",databases:"SQL & Databases",cloud_devops:"Cloud & Docker/CI",security:"AppSec & Auth",system_design:"System Design"},_={dsa:"NeetCode 150 + Striver A2Z Sheet (Graphs, DP, Trees)",typescript_web:"TypeScript Handbook + React/Vite State Architecture",python_ai:"Fast.ai + HuggingFace NLP + PyTorch & RAG Evaluation",backend_apis:"Node/FastAPI Production Patterns + Rate Limiting & Queues",databases:"PostgreSQL Indexing, Transactions & Query Plans (Use The Index, Luke)",cloud_devops:"Docker Multi-Stage + GitHub Actions CI/CD + Linux Networking",security:"OWASP Top 10 + PortSwigger Web Security Academy Labs",system_design:"Designing Data-Intensive Applications + System Design Primer"},C={dsa:2.5,typescript_web:3,python_ai:2.5,backend_apis:2.5,databases:2,cloud_devops:1.5,security:1.5,system_design:1.5},T=[{id:"ai-systems-eng",title:"AI Systems & Agents Engineer",tagline:"Builds reliable LLM pipelines, eval harnesses, RAG backends, and tool-using agents.",indiaCompBand:"₹14L – ₹34L LPA",globalCompBand:"$115k – $190k",targetSkills:{dsa:3,typescript_web:3,python_ai:4.5,backend_apis:4,databases:3.5,cloud_devops:3.5,security:2.5,system_design:4},mustHaveTools:["Python","TypeScript","Vector/Postgres","Eval Benchmarks","Docker"],capstoneIdea:"Build an evaluated multi-source RAG + Citation Verifier with latency & accuracy telemetry."},{id:"fullstack-product",title:"Full-Stack Product Engineer",tagline:"Ships end-to-end interactive web apps, APIs, auth flows, and polished UX fast.",indiaCompBand:"₹12L – ₹28L LPA",globalCompBand:"$105k – $175k",targetSkills:{dsa:3,typescript_web:4.5,python_ai:2.5,backend_apis:4.2,databases:4,cloud_devops:3,security:3,system_design:3.5},mustHaveTools:["TypeScript","React/Vite","Node/REST","PostgreSQL","CI/CD"],capstoneIdea:"Build a real-time collaborative workspace with optimistic UI, Postgres indexing, and CI tests."},{id:"backend-distributed",title:"Backend & Distributed Systems Engineer",tagline:"Designs high-throughput microservices, queues, caching layers, and fault-tolerant storage.",indiaCompBand:"₹14L – ₹32L LPA",globalCompBand:"$115k – $185k",targetSkills:{dsa:4,typescript_web:2,python_ai:2,backend_apis:4.5,databases:4.5,cloud_devops:4,security:3.5,system_design:4.5},mustHaveTools:["Go / Node / Python","PostgreSQL","Redis","Docker/K8s","Load Testing"],capstoneIdea:"Implement a Raft-backed distributed job queue with idempotent retries and Prometheus metrics."},{id:"appsec-engineer",title:"Application Security & CloudSec Engineer",tagline:"Finds vulnerabilities, hardens auth/APIs, and automates secure SDLC pipelines.",indiaCompBand:"₹12L – ₹28L LPA",globalCompBand:"$110k – $180k",targetSkills:{dsa:2.5,typescript_web:3,python_ai:2.5,backend_apis:4,databases:3.5,cloud_devops:4,security:4.8,system_design:3.5},mustHaveTools:["OWASP ZAP / Burp","OAuth2/JWT","SAST/DAST CI","Linux","Docker"],capstoneIdea:"Create an automated API security scanner + JWT/RBAC vulnerability lab with remediation PRs."},{id:"devops-platform",title:"Cloud & Platform Engineer",tagline:"Automates container orchestration, observability, IaC, and zero-downtime deployments.",indiaCompBand:"₹11L – ₹26L LPA",globalCompBand:"$105k – $170k",targetSkills:{dsa:2.5,typescript_web:2,python_ai:2,backend_apis:3.5,databases:3.5,cloud_devops:4.8,security:3.8,system_design:4.2},mustHaveTools:["Docker","Kubernetes","Terraform","GitHub Actions","OpenTelemetry"],capstoneIdea:"Deploy a self-healing multi-container stack with Terraform, canary rollouts, and Grafana alerts."},{id:"data-ml-eng",title:"Data & ML Platform Engineer",tagline:"Builds clean feature pipelines, predictive models, and reproducible training workflows.",indiaCompBand:"₹12L – ₹30L LPA",globalCompBand:"$110k – $180k",targetSkills:{dsa:3.2,typescript_web:2,python_ai:4.6,backend_apis:3.5,databases:4.5,cloud_devops:3.5,security:2,system_design:3.8},mustHaveTools:["Python","SQL/DuckDB","PyTorch/Sklearn","Airflow/Prefect","Parquet"],capstoneIdea:"Build a streaming ETL + anomaly detection pipeline with automated drift alerts."}],E=[{id:"q-dsa",domain:"dsa",prompt:"When solving graph or dynamic programming problems, where are you right now?",options:[{label:"Just starting arrays & hashmaps",score:1.5},{label:"Comfortable with BFS/DFS, trees & binary search",score:3},{label:"Can solve medium/hard DP & shortest-path problems under time pressure",score:4.5}]},{id:"q-ai",domain:"python_ai",prompt:"What is your hands-on experience with Python, ML, or LLM systems?",options:[{label:"Basic Python syntax only",score:1.5},{label:"Built API-backed AI apps or trained notebooks with scikit-learn/PyTorch",score:3.2},{label:"Built evaluated RAG/agent pipelines with benchmarks & failure handling",score:4.6}]},{id:"q-db",domain:"databases",prompt:"How comfortable are you designing relational schemas and optimizing slow queries?",options:[{label:"Basic SELECT / CRUD queries",score:1.8},{label:"Comfortable with joins, foreign keys, and basic B-tree indexes",score:3.2},{label:"Use EXPLAIN ANALYZE, composite indexes, transactions & connection pooling",score:4.6}]},{id:"q-cloud",domain:"cloud_devops",prompt:"How do you ship and run your projects?",options:[{label:"Localhost dev server only",score:1.2},{label:"Deploy static/node apps with basic GitHub Actions CI",score:3},{label:"Multi-container Docker, reverse proxies, automated tests & telemetry",score:4.5}]},{id:"q-sec",domain:"security",prompt:"How do you approach authentication, validation, and security?",options:[{label:"Use default library settings without threat modeling",score:1.4},{label:"Enforce input validation, hashed passwords, CORS & JWT expiry",score:3},{label:"Audit OWASP Top 10, rate limits, RBAC, secrets hygiene & SSRF guards",score:4.6}]}],G=["dsa","typescript_web","python_ai","backend_apis","databases","cloud_devops","security","system_design"];function g(a){return Math.max(0,Math.min(5,Number(a.toFixed(1))))}function B(a,e){let d=0,s=0;const i=[],n=[];for(const r of G){const o=g(a[r]??0),l=e.targetSkills[r],b=l;s+=b;const h=l>0?Math.min(1.08,o/l):1;d+=h*b;const m=Math.max(0,Number((l-o).toFixed(1)));m<=.4&&o>=2.5&&n.push(`${S[r]} (${o}/${l})`),m>.2&&i.push({domain:r,label:S[r],current:o,target:l,deficit:m,priorityScore:Number((m*l).toFixed(2)),recommendedResource:_[r]})}i.sort((r,o)=>o.priorityScore-r.priorityScore);const c=Math.max(12,Math.min(99,Math.round(d/Math.max(1,s)*100)));return{role:e,fitPercent:c,strengths:n.slice(0,3),topGaps:i}}function P(a){return T.map(e=>B(a,e)).sort((e,d)=>d.fitPercent-e.fitPercent)}function z(a,e,d,s=8){const{topGaps:i}=B(a,e),n=Math.max(4,Math.min(40,Math.round(d))),c=i.length>0?i:[{domain:"system_design",label:S.system_design,current:a.system_design,target:e.targetSkills.system_design,deficit:.5,priorityScore:2,recommendedResource:_.system_design}],r=[];for(let o=1;o<=s;o++){if(o>=s-1){r.push({week:o,focusDomain:o===s-1?c[0].domain:"cloud_devops",title:o===s-1?"Capstone Build & Benchmarks":"Deploy, Document & Mock Interviews",hours:n,tasks:o===s-1?[`Implement core architecture for: ${e.capstoneIdea}`,"Add automated unit/integration tests and latency/accuracy benchmarks"]:["Containerize and deploy project with CI checks and crisp architecture README",`Run 2 timed mock interviews targeting ${e.title} fundamentals`],deliverable:o===s-1?"Working GitHub MVP + Test Suite":"Live Demo + Portfolio Case Study",resource:o===s-1?c[0].recommendedResource:_.system_design});continue}const l=c[(o-1)%Math.min(c.length,4)];r.push({week:o,focusDomain:l.domain,title:`Close ${l.label} Gap (${l.current} → ${l.target})`,hours:n,tasks:[`Study ${l.recommendedResource} (~${Math.round(n*.45)} hrs)`,`Build a focused hands-on mini-module applying ${l.label} to ${e.title} (~${Math.round(n*.55)} hrs)`],deliverable:`Mini-project commit + short technical notes on ${l.label}`,resource:l.recommendedResource})}return r}function D(a,e,d){return[`# CareerAtlas AI — Personalized Roadmap: ${a.role.title}`,"",`- **Role Fit:** ${a.fitPercent}%`,`- **Compensation Band:** ${a.role.indiaCompBand} (India) / ${a.role.globalCompBand} (Global)`,`- **Weekly Commitment:** ${d} hrs/week`,"","## Top Skill Gaps to Close",...a.topGaps.slice(0,5).map(i=>`- **${i.label}**: ${i.current}/5 → ${i.target}/5 (Priority ${i.priorityScore}) — *${i.recommendedResource}*`),"","## 8-Week Action Plan",...e.flatMap(i=>[`### Week ${i.week}: ${i.title} (${i.hours} hrs)`,...i.tasks.map(n=>`- [ ] ${n}`),`- **Deliverable:** ${i.deliverable}`,""])].join(`
`)}function M(a,e){const d=new Map,s={...C},i=[];let n="";for(const b of e)b.language&&d.set(b.language,(d.get(b.language)??0)+1),n+=` ${b.name??""} ${b.description??""} ${(b.topics??[]).join(" ")}`;const c=(d.get("TypeScript")??0)+(d.get("JavaScript")??0),r=d.get("Python")??0,o=(d.get("Go")??0)+(d.get("Rust")??0)+(d.get("C++")??0);c>0&&(s.typescript_web=g(2.6+c*.45)),r>0&&(s.python_ai=g(2.5+r*.45)),o>0&&(s.dsa=g(2.8+o*.4)),/\b(api|express|fastapi|server|rest|graphql|backend)\b/i.test(n)&&(s.backend_apis=g(s.backend_apis+.9),i.push("Detected backend API & server architecture repositories")),/\b(ai|ml|llm|rag|nlp|agent|pytorch|transformer|eval)\b/i.test(n)&&(s.python_ai=g(s.python_ai+1.1),i.push("Detected AI/ML/LLM agent repositories")),/\b(sql|postgres|redis|mongo|database|sqlite)\b/i.test(n)&&(s.databases=g(s.databases+1),i.push("Detected database / storage engineering work")),/\b(docker|kubernetes|ci|actions|deploy|cloud|terraform|linux)\b/i.test(n)&&(s.cloud_devops=g(s.cloud_devops+1),i.push("Detected DevOps / container / CI workflows")),/\b(auth|security|oauth|jwt|crypto|scan|ctf)\b/i.test(n)&&(s.security=g(s.security+1),i.push("Detected security / authentication engineering")),e.length>=2&&(s.system_design=g(s.system_design+.7));const l=[...d.entries()].sort((b,h)=>h[1]-b[1]).map(([b,h])=>({lang:b,count:h}));return{username:a,reposAnalyzed:e.length,topLanguages:l,inferredSkills:s,highlights:i.length>0?i:[`Analyzed ${e.length} public repositories for ${a}`]}}async function j(a){const e=new AbortController,d=setTimeout(()=>e.abort(),6e3);try{const s=await fetch(`https://api.github.com/users/${encodeURIComponent(a)}/repos?per_page=15&sort=updated`,{headers:{Accept:"application/vnd.github+json"},signal:e.signal});if(!s.ok)throw new Error(`GitHub HTTP ${s.status}`);const i=await s.json();return{live:!0,...M(a,i)}}catch(s){return{live:!1,error:s instanceof Error?s.message:String(s),...M(a,[{name:"pulselens-g2",language:"TypeScript",description:"AI decision HUD and live API server"},{name:"claimlens-ai",language:"TypeScript",description:"Neuro-symbolic NLP evaluator and REST API"}])}}finally{clearTimeout(d)}}const $=["dsa","typescript_web","python_ai","backend_apis","databases","cloud_devops","security","system_design"];function u(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function W(){try{const a=localStorage.getItem("careeratlas_tasks_v1");return a?JSON.parse(a):{}}catch{return{}}}function H(a){try{localStorage.setItem("careeratlas_tasks_v1",JSON.stringify(a))}catch{}}function N(a,e){const n=$.length,c=(h,m)=>{const f=-Math.PI/2+h*2*Math.PI/n,k=Math.max(0,Math.min(5,m))/5*112;return[Number((165+k*Math.cos(f)).toFixed(1)),Number((165+k*Math.sin(f)).toFixed(1))]},r=[1,2,3,4,5].map(h=>`<polygon points="${$.map((f,k)=>c(k,h).join(",")).join(" ")}" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="1" />`),o=$.map((h,m)=>{const[f,k]=c(m,5),[A,w]=c(m,5.85),L=S[h].split(" ")[0];return`
      <line x1="165" y1="165" x2="${f}" y2="${k}" stroke="rgba(148,163,184,0.2)" stroke-width="1" />
      <text x="${A}" y="${w}" fill="#cbd5e1" font-size="10.5" font-weight="600" text-anchor="middle" dominant-baseline="middle">${u(L)}</text>
    `}),l=$.map((h,m)=>c(m,e[h]).join(",")).join(" "),b=$.map((h,m)=>c(m,a[h]).join(",")).join(" ");return`
    <svg viewBox="0 0 330 330" width="330" height="330" role="img" aria-label="Skill gap radar chart">
      ${r.join("")}
      ${o.join("")}
      <polygon points="${l}" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 3" />
      <polygon points="${b}" fill="rgba(52,211,153,0.26)" stroke="#34d399" stroke-width="2.5" />
      <circle cx="165" cy="165" r="3" fill="#38bdf8" />
    </svg>
  `}function O(a){const e={skills:{...C},selectedRoleId:T[0].id,hoursPerWeek:14,activeTab:"paths",githubUsername:"nitnx",githubSummary:null,githubLoading:!1,completedTasks:W(),quizAnswers:{},toast:null};let d=null;const s=c=>{e.toast=c,d&&window.clearTimeout(d),n(),d=window.setTimeout(()=>{e.toast=null,n()},2600)};async function i(c){const r=c.trim().replace(/[^a-zA-Z0-9-]/g,"");if(!r){s("Enter a valid GitHub handle");return}e.githubLoading=!0,e.githubUsername=r,n();try{let o=null;try{const l=await fetch(`/api/github-profile?username=${encodeURIComponent(r)}`);l.ok&&(l.headers.get("content-type")??"").includes("application/json")&&(o=await l.json())}catch{}if(o!=null&&o.inferredSkills||(o=await j(r)),o.inferredSkills){e.githubSummary=o,e.skills={...o.inferredSkills};const l=P(e.skills);e.selectedRoleId=l[0].role.id,s(`Synced @${o.username} (${o.reposAnalyzed} repos${o.live?" via live GitHub API":" heuristic"})`)}}catch{s("Error loading GitHub telemetry")}finally{e.githubLoading=!1,n()}}function n(){var f,k,A,w,L,x,I;const c=P(e.skills),r=c.find(t=>t.role.id===e.selectedRoleId)??c[0],o=z(e.skills,r.role,e.hoursPerWeek,8),l=o.reduce((t,p)=>t+p.tasks.length,0),b=o.reduce((t,p)=>t+p.tasks.filter((y,v)=>!!e.completedTasks[`${r.role.id}-w${p.week}-t${v}`]).length,0),h=l>0?Math.round(b/l*100):0;a.innerHTML=`
      <div class="ca-shell">
        <header class="ca-topbar">
          <div class="ca-brand">
            <div class="ca-logo">CA</div>
            <div>
              <h1>CareerAtlas AI</h1>
              <p>Real-Time Career Discovery, Skill-Gap Radar &amp; Adaptive 8-Week Roadmap Architect</p>
            </div>
          </div>
          <div class="ca-badges">
            <span class="ca-pill live">Live GitHub Telemetry</span>
            <span class="ca-pill">Top Match: ${u(r.role.title)} (${r.fitPercent}%)</span>
            <span class="ca-pill">Progress: ${b}/${l} tasks (${h}%)</span>
          </div>
        </header>

        <div class="ca-grid">
          <aside>
            <section class="ca-card">
              <div class="ca-card-title">
                <span>1. Import GitHub Profile</span>
                <button class="ca-btn secondary" id="btn-open-quiz" type="button">Diagnostic Quiz</button>
              </div>
              <form id="gh-form" class="ca-row">
                <input
                  id="gh-username"
                  class="ca-input"
                  value="${u(e.githubUsername)}"
                  placeholder="GitHub handle (e.g. nitnx)"
                  aria-label="GitHub username"
                />
                <button class="ca-btn" type="submit" ${e.githubLoading?"disabled":""}>
                  ${e.githubLoading?"Scanning...":"Auto-Analyze"}
                </button>
              </form>
              ${e.githubSummary?`<div class="ca-status">
                      <strong>@${u(e.githubSummary.username)}</strong> · ${e.githubSummary.reposAnalyzed} repos analyzed
                      ${e.githubSummary.topLanguages.slice(0,4).map(t=>`${u(t.lang)} (${t.count})`).join(", ")}
                      <div style="margin-top:4px;color:#94a3b8">${u(e.githubSummary.highlights.slice(0,2).join(" · "))}</div>
                    </div>`:'<div class="ca-status">Sync public repos to auto-calibrate your 8 skill dimensions, or tune sliders below.</div>'}
            </section>

            <section class="ca-card">
              <div class="ca-card-title">
                <span>2. Your 8-Axis Skill Profile</span>
                <button class="ca-btn secondary" id="btn-reset-skills" type="button">Reset</button>
              </div>
              ${$.map(t=>`
                <div class="ca-slider-row">
                  <div class="ca-slider-head">
                    <span>${u(S[t])}</span>
                    <span class="ca-slider-val" id="val-${t}">${e.skills[t].toFixed(1)} / 5.0</span>
                  </div>
                  <input
                    class="ca-range"
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value="${e.skills[t]}"
                    data-skill="${t}"
                    aria-label="${u(S[t])}"
                  />
                </div>
              `).join("")}

              <div class="ca-slider-row" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border)">
                <div class="ca-slider-head">
                  <span>Weekly Study Budget</span>
                  <span class="ca-slider-val" id="val-hours">${e.hoursPerWeek} hrs/wk</span>
                </div>
                <input
                  id="hours-range"
                  class="ca-range"
                  type="range"
                  min="4"
                  max="40"
                  step="1"
                  value="${e.hoursPerWeek}"
                  aria-label="Weekly Study Budget"
                />
              </div>
            </section>
          </aside>

          <main>
            <div class="ca-tabs">
              <button class="ca-tab ${e.activeTab==="paths"?"active":""}" data-tab="paths" type="button">
                Career Matches (${c.length})
              </button>
              <button class="ca-tab ${e.activeTab==="gap_radar"?"active":""}" data-tab="gap_radar" type="button">
                Skill-Gap Radar
              </button>
              <button class="ca-tab ${e.activeTab==="roadmap"?"active":""}" data-tab="roadmap" type="button">
                8-Week Roadmap (${h}%)
              </button>
              <button class="ca-tab ${e.activeTab==="quiz"?"active":""}" data-tab="quiz" type="button">
                5-Min Diagnostic Quiz
              </button>
            </div>

            ${e.activeTab==="paths"?`
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Recommended Tech Career Paths</span>
                    <span style="font-size:12px;color:var(--muted)">Click any role to inspect gaps &amp; roadmap</span>
                  </div>
                  <div class="ca-role-grid">
                    ${c.map(t=>`
                      <article class="ca-role-card ${t.role.id===r.role.id?"selected":""}" data-role-id="${t.role.id}">
                        <div class="ca-role-top">
                          <span class="ca-role-title">${u(t.role.title)}</span>
                          <span class="ca-fit">${t.fitPercent}% fit</span>
                        </div>
                        <p class="ca-role-tag">${u(t.role.tagline)}</p>
                        <div class="ca-comp">${u(t.role.indiaCompBand)} · ${u(t.role.globalCompBand)}</div>
                        <div style="margin-top:8px;font-size:12px;color:#94a3b8">
                          ${t.topGaps.length>0?`Top priority: <strong style="color:#fbbf24">${u(t.topGaps[0].label)}</strong> (+${t.topGaps[0].deficit})`:"Ready for capstone & interviews"}
                        </div>
                      </article>
                    `).join("")}
                  </div>
                </section>
              `:""}

            ${e.activeTab==="gap_radar"?`
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Skill-Gap Analysis · ${u(r.role.title)} (${r.fitPercent}% Fit)</span>
                    <button class="ca-btn" id="btn-jump-roadmap" type="button">Open 8-Week Plan</button>
                  </div>
                  <div class="ca-radar-layout">
                    <div>
                      ${N(e.skills,r.role.targetSkills)}
                      <div style="display:flex;justify-content:center;gap:16px;font-size:12px;margin-top:6px">
                        <span style="color:#34d399">● Current Profile</span>
                        <span style="color:#818cf8">--- Target Role</span>
                      </div>
                    </div>
                    <div>
                      ${r.topGaps.length>0?r.topGaps.map(t=>{const p=Math.min(100,Math.round(t.current/Math.max(.1,t.target)*100));return`
                                <div class="ca-gap-item">
                                  <div class="ca-gap-head">
                                    <span>${u(t.label)}</span>
                                    <span style="font-family:var(--mono);color:#fbbf24">${t.current} / ${t.target} (deficit -${t.deficit})</span>
                                  </div>
                                  <div class="ca-gap-bar"><div class="ca-gap-fill" style="width:${p}%"></div></div>
                                  <div class="ca-gap-res">Recommended: ${u(t.recommendedResource)}</div>
                                </div>
                              `}).join(""):'<div class="ca-status">All target dimensions satisfied! Focus on shipping the role capstone.</div>'}
                    </div>
                  </div>
                </section>
              `:""}

            ${e.activeTab==="roadmap"?`
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>8-Week Adaptive Roadmap · ${u(r.role.title)} (${e.hoursPerWeek} hrs/wk)</span>
                    <div class="ca-row">
                      <button class="ca-btn secondary" id="btn-copy-md" type="button">Copy Markdown</button>
                      <button class="ca-btn emerald" id="btn-download-md" type="button">Export .md</button>
                    </div>
                  </div>
                  <div class="ca-status" style="margin-bottom:14px">
                    <strong>Capstone Goal:</strong> ${u(r.role.capstoneIdea)}
                  </div>
                  <div class="ca-week-list">
                    ${o.map(t=>`
                      <div class="ca-week">
                        <div class="ca-week-head">
                          <span class="ca-week-title">Week ${t.week}: ${u(t.title)}</span>
                          <span class="ca-pill">${t.hours} hrs · ${u(t.deliverable)}</span>
                        </div>
                        ${t.tasks.map((p,y)=>{const v=`${r.role.id}-w${t.week}-t${y}`,R=!!e.completedTasks[v];return`
                            <label class="ca-check-label ${R?"done":""}">
                              <input type="checkbox" data-task-key="${u(v)}" ${R?"checked":""} />
                              <span>${u(p)}</span>
                            </label>
                          `}).join("")}
                      </div>
                    `).join("")}
                  </div>
                </section>
              `:""}

            ${e.activeTab==="quiz"?`
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Quick Diagnostic Assessment (Auto-Calibrates Profile)</span>
                    <button class="ca-btn emerald" id="btn-apply-quiz" type="button">Apply Quiz Calibration</button>
                  </div>
                  ${E.map(t=>`
                    <div class="ca-quiz-q">
                      <h4>${u(t.prompt)}</h4>
                      ${t.options.map(p=>`
                        <label class="ca-quiz-opt">
                          <input
                            type="radio"
                            name="quiz-${t.id}"
                            value="${p.score}"
                            data-quiz-id="${t.id}"
                            ${e.quizAnswers[t.id]===p.score?"checked":""}
                          />
                          <span>${u(p.label)}</span>
                        </label>
                      `).join("")}
                    </div>
                  `).join("")}
                </section>
              `:""}
          </main>
        </div>

        ${e.toast?`<div class="ca-toast">${u(e.toast)}</div>`:""}
      </div>
    `,(f=a.querySelector("#gh-form"))==null||f.addEventListener("submit",t=>{t.preventDefault();const p=a.querySelector("#gh-username");i((p==null?void 0:p.value)??"nitnx")}),(k=a.querySelector("#btn-open-quiz"))==null||k.addEventListener("click",()=>{e.activeTab="quiz",n()}),(A=a.querySelector("#btn-reset-skills"))==null||A.addEventListener("click",()=>{e.skills={...C},e.githubSummary=null,s("Reset skill profile to 2nd-year CS baseline")}),a.querySelectorAll("[data-skill]").forEach(t=>{t.addEventListener("input",()=>{const p=t.dataset.skill;e.skills[p]=g(Number(t.value));const y=a.querySelector(`#val-${p}`);y&&(y.textContent=`${e.skills[p].toFixed(1)} / 5.0`)}),t.addEventListener("change",()=>n())});const m=a.querySelector("#hours-range");m==null||m.addEventListener("input",()=>{e.hoursPerWeek=Number(m.value);const t=a.querySelector("#val-hours");t&&(t.textContent=`${e.hoursPerWeek} hrs/wk`)}),m==null||m.addEventListener("change",()=>n()),a.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{e.activeTab=t.dataset.tab,n()})}),a.querySelectorAll("[data-role-id]").forEach(t=>{t.addEventListener("click",()=>{e.selectedRoleId=t.dataset.roleId??T[0].id,e.activeTab="gap_radar",n()})}),(w=a.querySelector("#btn-jump-roadmap"))==null||w.addEventListener("click",()=>{e.activeTab="roadmap",n()}),a.querySelectorAll("[data-task-key]").forEach(t=>{t.addEventListener("change",()=>{const p=t.dataset.taskKey;e.completedTasks[p]=t.checked,H(e.completedTasks),n()})}),(L=a.querySelector("#btn-copy-md"))==null||L.addEventListener("click",async()=>{const t=D(r,o,e.hoursPerWeek);await navigator.clipboard.writeText(t),s("Copied 8-week Markdown roadmap to clipboard")}),(x=a.querySelector("#btn-download-md"))==null||x.addEventListener("click",()=>{const t=D(r,o,e.hoursPerWeek),p=new Blob([t],{type:"text/markdown;charset=utf-8"}),y=URL.createObjectURL(p),v=document.createElement("a");v.href=y,v.download=`careeratlas-${r.role.id}-roadmap.md`,v.click(),URL.revokeObjectURL(y),s(`Exported careeratlas-${r.role.id}-roadmap.md`)}),a.querySelectorAll("[data-quiz-id]").forEach(t=>{t.addEventListener("change",()=>{e.quizAnswers[t.dataset.quizId]=Number(t.value)})}),(I=a.querySelector("#btn-apply-quiz"))==null||I.addEventListener("click",()=>{let t=0;for(const y of E){const v=e.quizAnswers[y.id];typeof v=="number"&&(e.skills[y.domain]=g(v),t++)}if(t===0){s("Select at least one answer before applying");return}const p=P(e.skills);e.selectedRoleId=p[0].role.id,e.activeTab="gap_radar",s(`Calibrated ${t} skill axes from quiz`)})}n()}const q=document.querySelector("#app");q&&O(q);

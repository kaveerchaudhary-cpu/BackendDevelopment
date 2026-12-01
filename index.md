---
layout: none
---

{::nomarkdown}
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Backend Development — Lab Report</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,400&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root{
    --ink:#07091A;
    --line:rgba(227,179,65,.16);
    --line-v:rgba(155,127,255,.20);
    --line-g:rgba(94,213,158,.20);
    --gold:#E7B33E;
    --violet:#9B7FFF;
    --green:#5ED59E;
    --text:#ECE8DD;
    --muted:#8991B4;
    --serif:"Fraunces",Georgia,"Times New Roman",serif;
    --sans:"IBM Plex Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    --mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  }
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
  body{
    margin:0;
    background:var(--ink);
    color:var(--text);
    font-family:var(--sans);
    font-size:17px;
    line-height:1.65;
  }

  .backdrop{
    position:fixed;inset:0;z-index:0;pointer-events:none;
    background:
      radial-gradient(900px 560px at 8% -8%, rgba(155,127,255,.22), transparent 60%),
      radial-gradient(760px 480px at 105% 8%, rgba(231,179,62,.12), transparent 55%);
  }
  @media (prefers-reduced-motion:no-preference){
    .backdrop{animation:drift 26s ease-in-out infinite alternate}
  }
  @keyframes drift{
    from{background-position:0 0, 0 0}
    to{background-position:40px 60px, -30px -40px}
  }

  .progress{position:fixed;top:0;left:0;height:3px;width:100%;z-index:50;background:transparent}
  .progress::after{
    content:"";display:block;height:100%;width:var(--p,0%);
    background:linear-gradient(90deg,var(--gold),var(--violet));
    transition:width .1s linear;
  }

  .frame{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:0 clamp(20px,5vw,48px)}
  .grid{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:clamp(32px,6vw,80px);padding:clamp(48px,8vw,88px) 0 100px}

  .cover{position:sticky;top:56px;align-self:start}
  .cover h1{
    font-family:var(--serif);
    font-style:italic;
    font-weight:300;
    font-size:clamp(42px,4.6vw,58px);
    line-height:.98;
    letter-spacing:-.01em;
    margin:0 0 20px;
    color:#fff;
  }
  .rule{width:64px;height:2px;border:0;margin:0 0 22px;background:linear-gradient(90deg,var(--gold),transparent)}
  .dek{color:var(--muted);font-size:15px;max-width:34ch;margin:0 0 34px}

  .facts{display:flex;flex-direction:column;gap:16px;margin-bottom:38px}
  .fact-label{font-size:12.5px;color:var(--muted)}
  .fact-value{font-size:16.5px;color:var(--text);font-weight:500;margin-top:2px}

  .jump{display:flex;flex-direction:column;gap:2px;border-left:2px solid var(--line);padding-left:0}
  .jump a{
    position:relative;
    display:flex;justify-content:space-between;align-items:center;
    padding:10px 0 10px 18px;margin-left:-2px;border-left:2px solid transparent;
    color:var(--muted);text-decoration:none;font-size:15px;
    transition:color .18s ease, border-color .18s ease;
  }
  .jump a .n{font-family:var(--mono);font-size:12px;color:var(--muted)}
  .jump a.active{color:#fff;border-left-color:var(--gold)}
  .jump a.active .n{color:var(--gold)}
  .jump a:hover{color:#fff}

  .section{scroll-margin-top:56px;padding-top:8px}
  .section + .section{margin-top:64px}
  .lab{--accent:var(--gold);--accent-line:var(--line)}
  .theory{--accent:var(--violet);--accent-line:var(--line-v)}
  .assignments{--accent:var(--green);--accent-line:var(--line-g)}

  .section-head{display:flex;align-items:baseline;gap:14px;margin-bottom:6px}
  .section-head h2{
    font-family:var(--serif);font-weight:500;font-style:italic;
    font-size:30px;letter-spacing:-.01em;margin:0;color:#fff;
  }
  .section-head .tally{font-size:13px;color:var(--muted)}
  .section-note{color:var(--muted);font-size:15px;margin:0 0 20px;max-width:60ch}

  .list{list-style:none;margin:0;padding:0;border-top:1px solid var(--accent-line)}
  .entry{border-bottom:1px solid var(--accent-line)}
  .row{
    display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:4px 20px;
    padding:18px 12px;margin:0 -12px;border-radius:8px;
    transition:background .18s ease;
  }
  .row:hover{background:rgba(155,127,255,.08)}

  .idx{font-family:var(--mono);font-size:13px;color:var(--accent)}

  .main{display:block;text-decoration:none;color:inherit;border-radius:6px}
  .main .name{display:block;font-weight:500;font-size:17.5px;color:#fff;transition:color .18s ease}
  .main .path{display:block;font-family:var(--mono);font-size:12px;color:var(--muted);word-break:break-all}
  .main:hover .name{color:var(--accent)}
  .main:hover .name::after{content:" \2197";font-size:.8em}

  .report{
    font-family:var(--mono);font-size:12.5px;letter-spacing:.02em;
    color:var(--accent);text-decoration:none;white-space:nowrap;
    border:1px solid var(--accent);border-radius:999px;padding:6px 16px;
    transition:background .18s ease, color .18s ease;
  }
  .report:hover,.report:focus-visible{background:var(--accent);color:var(--ink)}

  .main:focus-visible,.report:focus-visible{outline:2px solid var(--gold);outline-offset:3px}

  footer{margin-top:72px;padding-top:22px;border-top:1px solid var(--line);font-size:13.5px;color:var(--muted)}
  footer a{color:var(--gold);text-decoration:none}
  footer a:hover{text-decoration:underline}

  @media (prefers-reduced-motion:no-preference){
    .rise{opacity:0;transform:translateY(14px);animation:up .7s cubic-bezier(.2,.7,.3,1) forwards}
    .rise:nth-child(1){animation-delay:.02s}
    .rise:nth-child(2){animation-delay:.10s}
    .rise:nth-child(3){animation-delay:.18s}
    .rise:nth-child(4){animation-delay:.26s}
    @keyframes up{to{opacity:1;transform:none}}
  }

  @media (max-width:880px){
    .grid{grid-template-columns:1fr}
    .cover{position:static}
    .jump{flex-direction:row;flex-wrap:wrap;border-left:0;border-top:1px solid var(--line);padding-top:14px}
    .jump a{border-left:0;border-top:2px solid transparent;margin-left:0;padding:8px 14px 8px 0}
    .jump a.active{border-top-color:var(--gold)}
  }
  @media (max-width:560px){
    .row{grid-template-columns:48px 1fr;padding:16px 10px}
    .report{grid-column:2;justify-self:start;margin-top:8px}
  }

  @media print{
    .backdrop,.progress{display:none}
    body{background:#fff;color:#111}
    .cover{position:static}
    .fact-value,.name,h1,h2{color:#111}
    a[href]::after{content:" (" attr(href) ")";font-size:11px;color:#555}
  }
</style>
</head>
<body>

<div class="backdrop" aria-hidden="true"></div>
<div class="progress" id="progress" aria-hidden="true"></div>

<div class="frame">
  <div class="grid">

    <aside class="cover">
      <h1 class="rise">Backend<br>Development</h1>
      <hr class="rule">
      <p class="dek rise">Lab experiments, theory lectures, and assignments. Open the folder for the source, or Report.md for the summary and screenshots.</p>

      <div class="facts rise">
        <div>
          <div class="fact-label">Student</div>
          <div class="fact-value">Kabir Chaudhary</div>
        </div>
        <div>
          <div class="fact-label">Roll number</div>
          <div class="fact-value">590015728</div>
        </div>
        <div>
          <div class="fact-label">Programme</div>
          <div class="fact-value">B.Tech CSE, UPES</div>
        </div>
      </div>

      <nav class="jump rise" id="jump">
        <a href="#lab" data-target="lab"><span>Lab</span><span class="n">09</span></a>
        <a href="#theory" data-target="theory"><span>Theory</span><span class="n">14</span></a>
        <a href="#assignments" data-target="assignments"><span>Assignments</span><span class="n">02</span></a>
      </nav>
    </aside>

    <main>

      <!-- ================= LAB ================= -->
      <section class="section lab" id="lab">
        <div class="section-head">
          <h2>Lab</h2>
          <span class="tally">9 experiments</span>
        </div>
        <p class="section-note">Hands-on work, submitted per experiment.</p>
        <ul class="list">

          <li class="entry">
            <div class="row">
              <span class="idx">01</span>
              <a class="main" href="backend%20deveploment/lab/Exp%201/parta/index.html">
                <span class="name">Experiment 1 — Part A</span>
                <span class="path">lab / Exp 1 / parta · live page</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Exp%201/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">05</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Experiment%205">
                <span class="name">Experiment 5</span>
                <span class="path">lab / Experiment 5</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Experiment%205/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">07</span>
              <a class="main" href="backend%20deveploment/lab/Experiment07_DOM/index.html">
                <span class="name">Experiment 7 — DOM</span>
                <span class="path">lab / Experiment07_DOM · live page</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Experiment07_DOM/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">08</span>
              <a class="main" href="backend%20deveploment/lab/Experiment08/index.html">
                <span class="name">Experiment 8</span>
                <span class="path">lab / Experiment08 · live page</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Experiment08/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">12</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Exp%2012">
                <span class="name">Experiment 12</span>
                <span class="path">lab / Exp 12</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Exp%2012/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">12B</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Exp%2012B">
                <span class="name">Experiment 12B</span>
                <span class="path">lab / Exp 12B</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Exp%2012B/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">13A</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Experiment13A">
                <span class="name">Experiment 13A</span>
                <span class="path">lab / Experiment13A</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Experiment13A/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">15</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Experiment15_Django_Todo_App">
                <span class="name">Experiment 15 — Django To-Do App</span>
                <span class="path">lab / Experiment15_Django_Todo_App</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Experiment15_Django_Todo_App/report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">DN</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/lab/Docker-Notes-App">
                <span class="name">Docker Notes App</span>
                <span class="path">lab / Docker-Notes-App · Express + Docker</span>
              </a>
              <a class="report" href="backend%20deveploment/lab/Docker-Notes-App/report.html">Report.md</a>
            </div>
          </li>

        </ul>
      </section>

      <!-- ================= THEORY ================= -->
      <section class="section theory" id="theory">
        <div class="section-head">
          <h2>Theory</h2>
          <span class="tally">15 lectures</span>
        </div>
        <p class="section-note">Lecture folders, each with its own written report.</p>
        <ul class="list">

          <li class="entry">
            <div class="row">
              <span class="idx">DX</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Docker_Express_Practical">
                <span class="name">Docker and Express Practical</span>
                <span class="path">theory / Docker_Express_Practical</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Docker_Express_Practical/Report.md">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">03</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%203">
                <span class="name">Lecture 3</span>
                <span class="path">theory / lecture 3</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%203/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">04</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%204">
                <span class="name">Lecture 4</span>
                <span class="path">theory / lecture 4</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%204/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">05</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%205/FastAPI/fastapi-project">
                <span class="name">Lecture 5 — FastAPI project</span>
                <span class="path">theory / lecture 5 / FastAPI / fastapi-project</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%205/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">06</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%206">
                <span class="name">Lecture 6</span>
                <span class="path">theory / lecture 6</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%206/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">07</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%207">
                <span class="name">Lecture 7</span>
                <span class="path">theory / lecture 7</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%207/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">08</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%208">
                <span class="name">Lecture 8</span>
                <span class="path">theory / lecture 8</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%208/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">13</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%2013">
                <span class="name">Lecture 13 — MongoDB</span>
                <span class="path">theory / lecture 13</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%2013/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">14</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/lecture%2014">
                <span class="name">Lecture 14</span>
                <span class="path">theory / lecture 14</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/lecture%2014/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">15</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture15">
                <span class="name">Lecture 15</span>
                <span class="path">theory / Lecture15</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture15/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">19</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture19_RESTful_APIs">
                <span class="name">Lecture 19 — RESTful APIs</span>
                <span class="path">theory / Lecture19_RESTful_APIs</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture19_RESTful_APIs/report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">26</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture26_Django_Framework">
                <span class="name">Lecture 26 — Django Framework</span>
                <span class="path">theory / Lecture26_Django_Framework</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture26_Django_Framework/report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">29</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture29_Django_Testing_Debugging">
                <span class="name">Lecture 29 — Django Testing and Debugging</span>
                <span class="path">theory / Lecture29_Django_Testing_Debugging</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture29_Django_Testing_Debugging/report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">37</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture_37_Deployment_Environments">
                <span class="name">Lecture 37 — Deployment Environments</span>
                <span class="path">theory / Lecture_37_Deployment_Environments</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture_37_Deployment_Environments/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">39</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Lecture_39_Docker_Practical">
                <span class="name">Lecture 39 — Docker Practical</span>
                <span class="path">theory / Lecture_39_Docker_Practical</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Lecture_39_Docker_Practical/report.html">Report.md</a>
            </div>
          </li>

        </ul>
      </section>

      <!-- ================= ASSIGNMENTS ================= -->
      <section class="section assignments" id="assignments">
        <div class="section-head">
          <h2>Assignments</h2>
          <span class="tally">2 assignments</span>
        </div>
        <p class="section-note">Standalone assignment work and applications.</p>
        <ul class="list">

          <li class="entry">
            <div class="row">
              <span class="idx">A2</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Assignment/Assignment2">
                <span class="name">Assignment 2</span>
                <span class="path">theory / Assignment / Assignment2</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Assignment/Assignment2/Report.html">Report.md</a>
            </div>
          </li>

          <li class="entry">
            <div class="row">
              <span class="idx">NA</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment/tree/main/backend%20deveploment/theory/Assignment/NotesApp">
                <span class="name">NotesApp</span>
                <span class="path">theory / Assignment / NotesApp</span>
              </a>
              <a class="report" href="backend%20deveploment/theory/Assignment/NotesApp/Report.html">Report.md</a>
            </div>
          </li>

        </ul>
      </section>

      <!-- ================= PROJECT ================= -->
      <section class="section assignments" id="project">
        <div class="section-head">
          <h2>Project</h2>
          <span class="tally">1 project</span>
        </div>
        <p class="section-note">Backend development project and its documentation.</p>
        <ul class="list">

          <li class="entry">
            <div class="row">
              <span class="idx">PBL</span>
              <a class="main" href="https://github.com/kaveerchaudhary-cpu/Backend-Development-PBL">
                <span class="name">Backend Development PBL — Todo API</span>
                <span class="path">Backend-Development-PBL · GitHub repository</span>
              </a>
              <a class="report" href="https://github.com/kaveerchaudhary-cpu/Backend-Development-PBL/blob/main/README.md">README.md</a>
            </div>
          </li>

        </ul>
      </section>

      <footer>
        Maintained by Kabir Chaudhary ·
        <a href="https://github.com/kaveerchaudhary-cpu/BackendDevelopment">repository on GitHub</a>
      </footer>

    </main>
  </div>
</div>

<script>
(function(){
  var bar = document.getElementById('progress');
  function onScroll(){
    var h = document.documentElement;
    var pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.setProperty('--p', (isFinite(pct) ? pct : 0) + '%');
  }
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  var links = document.querySelectorAll('#jump a');
  var sections = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          links.forEach(function(l){
            l.classList.toggle('active', l.dataset.target === e.target.id);
          });
        }
      });
    }, {rootMargin:'-20% 0px -70% 0px'});
    sections.forEach(function(s){ obs.observe(s); });
  }
})();
</script>

</body>
</html>
{:/nomarkdown}

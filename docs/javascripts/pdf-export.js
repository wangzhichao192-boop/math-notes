/* Direct PDF export. Preview and PDF share the same native-rendered page images. */
(() => {
  "use strict";
  const KEY = "mn-pdf-layout:v1";
  const defaults = { columns: 2, orientation: "portrait", size: 10, leading: 1.35, margin: 10, gap: 7, four: false, proof: false, idea: false, intro: false, color: "color" };
  const ASSET_BASE = new URL("vendor/", document.currentScript.src).href;
  const Book=window.MathNotesPdfBook;
  const HEADER_HEIGHT=8;
  function colorStyles() {
    // Reuse only the site's semantic colors. Importing its layout rules would
    // reintroduce screen scrolling and change book pagination.
    const kinds=/\.(?:note|abstract|info|tip|success|question|warning|failure|danger|bug|example|quote|definition|notation|theorem|lemma|proposition|corollary|remark|proof|idea)\b/;
    const properties=['color','background-color','border-color','border-left-color','border-style','font-style'];
    const collect=rules=>[...rules].map(rule=>{
      if(rule.cssRules?.length)return /print|prefers-color-scheme:\s*dark/.test(rule.conditionText||'')?'':collect(rule.cssRules);
      if(!rule.selectorText?.includes('.md-typeset') || !kinds.test(rule.selectorText) || rule.selectorText.includes('slate'))return '';
      const declarations=properties.map(p=>{const value=rule.style.getPropertyValue(p);return value?`${p}:${value}!important;`:'';}).join('');
      return declarations?`${rule.selectorText}{${declarations}}`:'';
    }).join('\n');
    return [...document.styleSheets].map(sheet=>{try{return collect(sheet.cssRules);}catch(_){return '';}}).join('\n');
  }
  function cleanSource(article,baseURL) {
    const source=article.cloneNode(true);
    source.querySelectorAll("script, .mn-pdf-launch, .md-content__button, .headerlink, .md-clipboard, .mn-editor-entry, .mn-page-actions, .md-source-file").forEach(n=>n.remove());
    source.querySelectorAll("img").forEach(n=>{n.src=new URL(n.getAttribute("src"),baseURL).href;n.loading="eager";n.removeAttribute("srcset");});
    source.querySelectorAll("a[href]").forEach(n=>n.href=new URL(n.getAttribute("href"),baseURL).href);
    return source;
  }
  let dialog;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function openExport() {
    if(!Book){alert("导出组件未能载入，请刷新页面后重试。");return;}
    if (document.body.classList.contains("mn-typora-editing")) {
      alert("请先保存并退出编辑，再导出当前笔记。");
      return;
    }
    const article = document.querySelector(".md-content article.md-typeset");
    if (!article || dialog) return;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (_) {}
    const settings = { ...defaults, ...saved };
    const course=Book?.course(article);
    const source=cleanSource(article,location.href);
    const palette=colorStyles();
    const accent=getComputedStyle(article).getPropertyValue('--md-typeset-a-color').trim() || '#00897b';
    const chapterTitle=Book?.text(article.querySelector('h1')) || article.querySelector('h1')?.textContent.trim() || 'Math Notes';
    let chapterNumber=1;
    try {chapterNumber=Number(JSON.parse(document.querySelector('#mn-editor-source')?.textContent || '{}').chapterNumber)||1;}catch(_){}
    let bookMode='whole',volumeIndex=0,loaded;
    const controller=new AbortController();
    dialog = document.createElement("dialog");
    dialog.className = "mn-pdf-dialog";
    dialog.innerHTML = `<header><div><strong>${course?"导出课程书稿":"导出 PDF"}</strong><small>调整排版，先看页数再保存</small></div><button type="button" data-close aria-label="关闭">✕</button></header>
      <div class="mn-pdf-workspace"><form class="mn-pdf-controls" novalidate>
      ${course?`<fieldset class="mn-pdf-book-options"><legend>导出范围</legend><div class="mn-pdf-book-modes"><button type="button" data-book-mode="whole" aria-pressed="true">整本书</button><button type="button" data-book-mode="part" aria-pressed="false">分 Part</button><button type="button" data-book-mode="chapter" aria-pressed="false">分 Chapter</button></div><p class="mn-pdf-note">封面、目录${course.hasParts?'、分部扉页':''}；正文连续编号，章从右页开始。${course.hasParts?'':'本课程未分 Part，分 Part 将导出整门课程。'}</p></fieldset><label data-volume-label hidden>预览文件<select data-book-volume></select></label>`:''}
      <label>快捷方案<select data-preset><option value="">自定义排版</option><option value="read">舒适单栏</option><option value="compact">省纸双栏</option><option value="three">横向三栏</option><option value="four">横向四栏</option><option value="fourup">四小页拼版</option></select></label>
      <div class="mn-pdf-pair"><label>纸张方向<select name="orientation"><option value="portrait">A4 纵向</option><option value="landscape">A4 横向</option></select></label><label>正文分栏<select name="columns"><option value="1">单栏</option><option value="2">双栏</option><option value="3">三栏</option><option value="4">四栏</option></select></label></div>
      <label>字号（pt）<input name="size" type="number" min="6" max="20" step="0.5" required></label>
      <label>行距<input name="leading" type="number" min="1" max="2" step="0.05" required></label>
      <div class="mn-pdf-pair"><label>页边距（mm）<input name="margin" type="number" min="5" max="25" step="1" required></label><label>栏间距（mm）<input name="gap" type="number" min="3" max="15" step="1" required></label></div>
      <label class="mn-pdf-check"><input name="four" type="checkbox">每张纸放四个小页（2 × 2）</label>
      <fieldset><legend>导出颜色</legend><input name="color" type="hidden"><div class="mn-pdf-book-modes" role="group" aria-label="导出颜色"><button type="button" data-color-mode="color">彩色</button><button type="button" data-color-mode="monochrome">黑白</button></div></fieldset>
      <fieldset><legend>收起内容（保留标题）</legend><label class="mn-pdf-check"><input name="intro" type="checkbox">收起节前语</label><label class="mn-pdf-check"><input name="proof" type="checkbox">收起 Proof</label><label class="mn-pdf-check"><input name="idea" type="checkbox">收起 Idea</label></fieldset>
      <p class="mn-pdf-note">分栏按从上到下、从左到右阅读。长公式多时可用横向或减少栏数。四小页会把整页缩小为一半尺寸。</p>
      <button type="button" class="mn-pdf-save" disabled>生成 PDF</button><div class="mn-pdf-result" hidden><a data-open-pdf target="_blank" rel="noopener">打开 PDF</a><a data-download-pdf>下载 PDF</a></div><p class="mn-pdf-note">下载后用 PDF 阅读器打印。预览与 PDF 共用高清页面，打印时选择“实际大小”。</p>
      </form><section class="mn-pdf-preview"><nav><button type="button" data-prev aria-label="上一页">←</button><output aria-live="polite">正在排版…</output><button type="button" data-next aria-label="下一页">→</button><button type="button" data-zoom aria-pressed="false">放大预览</button></nav><p class="mn-pdf-warning" role="status"></p><div class="mn-pdf-paper-stage"><div class="mn-pdf-preview-page"><img alt="PDF 当前页预览" hidden><div class="mn-pdf-preview-links"></div></div></div></section></div>`;
    document.body.append(dialog);
    const currentDialog = dialog;
    const form = dialog.querySelector("form");
    const stage = dialog.querySelector(".mn-pdf-paper-stage");
    const previewImage = stage.querySelector("img");
    const previewLinks=stage.querySelector('.mn-pdf-preview-links');
    const frame = document.createElement("iframe");
    frame.className = "mn-pdf-renderer";
    frame.title = "PDF 排版计算";
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    currentDialog.append(frame);
    const save = dialog.querySelector(".mn-pdf-save");
    const status = dialog.querySelector("output");
    let page = 0, total = 0, logical = 0, timer, version = 0, disposed = false, state;
    let zoomed = false, printing = false, resizeFrame = 0;
    let previewRequest = 0;
    let previewDestination;
    const assetCache=new Map();
    const release=value=>{
      if(!value)return;
      for(const url of value.downloadURLs || [])URL.revokeObjectURL(url);
      for(const volume of value.volumes || [])for(const result of volume.cache.values())result.then(p=>URL.revokeObjectURL(p.url)).catch(()=>{});
    };
    const returnFocus = document.activeElement;
    dialog.addEventListener("close", () => { disposed = true; controller.abort(); version++; clearTimeout(timer); cancelAnimationFrame(resizeFrame); release(state); currentDialog.remove(); dialog = null; returnFocus?.focus(); });
    dialog.querySelector("[data-close]").onclick = () => dialog.close();
    form.onsubmit = e => e.preventDefault();
    for (const [key, value] of Object.entries(settings)) {
      const field = form.elements.namedItem(key);
      if (!field) continue;
      if (field.type === "checkbox") field.checked = !!value;
      else field.value = value;
    }
    function syncColorButtons() {
      currentDialog.querySelectorAll('[data-color-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.colorMode===form.elements.namedItem('color').value)));
    }
    syncColorButtons();
    currentDialog.querySelectorAll('[data-color-mode]').forEach(button=>button.onclick=()=>{
      if(printing)return;
      form.elements.namedItem('color').value=button.dataset.colorMode;syncColorButtons();queue();
    });
    function read() {
      const s = {};
      for (const key of Object.keys(defaults)) {
        const f = form.elements.namedItem(key);
        s[key] = f.type === "checkbox" ? f.checked : f.type === "number" || key === "columns" ? Number(f.value) : f.value;
      }
      return s;
    }
    function validLayout() {
      // Keep native spinner steps while accepting manually entered decimals.
      // Validate the numeric bounds without rejecting a step mismatch.
      return [...form.elements].every(field => field.type === "number"
        ? Number.isFinite(field.valueAsNumber) && !field.validity.rangeUnderflow && !field.validity.rangeOverflow
        : !field.willValidate || field.checkValidity());
    }
    function queue() {
      clearTimeout(timer);
      const token=++version;
      previewRequest++;
      previewLinks.replaceChildren();
      previewDestination=null;
      save.disabled = true;
      currentDialog.querySelector('[data-prev]').disabled=true;
      currentDialog.querySelector('[data-next]').disabled=true;
      if(currentDialog.querySelector('[data-book-volume]'))currentDialog.querySelector('[data-book-volume]').disabled=true;
      currentDialog.querySelector(".mn-pdf-result").hidden=true;
      if (!validLayout()) { status.textContent="请填写有效的排版参数"; return; }
      status.textContent = "正在排版…";
      timer = setTimeout(() => layout(token).catch(error => {
        if (!disposed && token===version) { status.textContent = error.message || "排版失败，请调整参数重试"; console.error(error); }
      }), 220);
    }
    form.addEventListener("input", event => { if (event.target.matches("[data-preset],[data-book-volume]")) return; form.querySelector("[data-preset]").value = ""; queue(); });
    form.querySelector("[data-preset]").onchange = e => {
      const presets = { read: {columns:1, orientation:"portrait",size:11,leading:1.5,four:false}, compact: {columns:2,orientation:"portrait",size:10,leading:1.35,four:false}, three: {columns:3,orientation:"landscape",size:10,leading:1.3,four:false}, four: {columns:4,orientation:"landscape",size:9,leading:1.3,four:false}, fourup: {columns:1,orientation:"portrait",size:12,leading:1.4,four:true} };
      for (const [key,value] of Object.entries(presets[e.target.value] || {})) {
        const f = form.elements.namedItem(key);
        if (f.type === "checkbox") f.checked = value; else f.value = value;
      }
      queue();
    };
    const ready=new Promise(resolve=>frame.onload=resolve);
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${ASSET_BASE}fonts.css"><link rel="stylesheet" href="${ASSET_BASE}katex/katex.min.css"><style id="export-style"></style><script src="${ASSET_BASE}html-to-image-1.11.13.js"></script><script src="${ASSET_BASE}jspdf-4.2.1.umd.min.js"></script></head><body data-md-color-scheme="default"><section class="sheet" id="capture"><div class="window" id="flow-window"></div><header class="running-head" data-pdf-head></header><footer class="folio" data-pdf-folio></footer></section></body></html>`;
    dialog.showModal();
    const win = frame.contentWindow;
    async function layout(token) {
      await ready;
      if(disposed || token!==version)return;
      const s=read(),signature=JSON.stringify(s),previous=state;
      try{localStorage.setItem(KEY,signature);}catch(_){}
      const w=s.orientation==='landscape'?297:210,h=s.orientation==='landscape'?210:297;
      const value={s,w,h,token,signature,chapters:[],volumes:[],downloadURLs:[]};
      state=value;release(previous);
      let entries;
      if(course) {
        status.textContent='正在载入课程章节…';
        loaded ||= Book.load(course,(n,total)=>{if(!disposed)status.textContent=`正在载入章节 ${n} / ${total}…`;},controller.signal).catch(error=>{loaded=null;throw error;});
        entries=await loaded;
      } else entries=[{article:source,title:chapterTitle,number:chapterNumber,url:location.href,part:0}];
      ensureCurrent(value);
      if(previous?.signature===signature && previous.chapters.length===entries.length && previous.chapters.every(Boolean)) {
        value.chapters=previous.chapters;
        for(const chapter of value.chapters)chapter.owner=value;
      } else for(let i=0;i<entries.length;i++) {
        ensureCurrent(value);
        status.textContent=course?`正在排版 Chapter ${i+1} / ${entries.length} · ${entries[i].title}`:'正在排版…';
        value.chapters.push(await prepareChapter(entries[i],s,token,value));
        await yieldUI();
      }
      ensureCurrent(value);
      if(course) {
        const ctx=frame.contentDocument.createElement('canvas').getContext('2d');
        const measure=(text,size,weight=400)=>{ctx.font=`${weight} ${size}pt "Fira Sans",sans-serif`;return ctx.measureText(text).width;};
        value.volumes=Book.groups(course,value.chapters,bookMode).map(group=>Book.paginate(course,group,bookMode,s,measure));
        const select=currentDialog.querySelector('[data-book-volume]');
        select.replaceChildren(...value.volumes.map((v,i)=>new Option(v.title,String(i))));
        select.disabled=false;
        currentDialog.querySelector('[data-volume-label]').hidden=value.volumes.length<2;
      } else {
        const chapter=value.chapters[0];
        value.volumes=[{title:chapter.title,cache:new Map(),pages:Array.from({length:chapter.logical},(_,index)=>({kind:'chapter',chapter,index,label:String(index+1)}))}];
      }
      selectVolume(Math.min(volumeIndex,value.volumes.length-1),false);
      currentDialog.querySelector('.mn-pdf-warning').textContent=value.chapters.some(c=>c.fitted)?'长公式已缩小适应栏宽，可减少栏数提高可读性。':s.four?'四小页打印后字号减半，建议先试印一页。':'';
      save.textContent=value.volumes.length>1?`生成 ${value.volumes.length} 个 PDF`:'生成 PDF';
      await showPage();
    }
    function selectVolume(index,reset=true) {
      volumeIndex=index;state.volume=state.volumes[index];
      if(reset)previewDestination=null;
      logical=state.logical=state.volume.pages.length;total=state.total=Math.ceil(logical/(state.s.four?4:1));
      state.cache=state.volume.cache;page=reset?0:Math.min(page,total-1);
      const select=currentDialog.querySelector('[data-book-volume]');if(select)select.value=String(index);
      if(reset)showPage();
    }
    currentDialog.querySelector('[data-book-volume]')?.addEventListener('change',e=>{if(!printing)selectVolume(Number(e.target.value));});
    currentDialog.querySelectorAll('[data-book-mode]').forEach(button=>button.onclick=()=>{
      if(printing)return;bookMode=button.dataset.bookMode;volumeIndex=0;page=0;
      currentDialog.querySelectorAll('[data-book-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));queue();
    });
    async function prepareChapter(entry,s,token,owner) {
      const source=cleanSource(entry.article,entry.url);
      const doc = frame.contentDocument;
      const w = s.orientation === "landscape" ? 297 : 210, h = s.orientation === "landscape" ? 210 : 297;
      // The preview and print share these exact fixed dimensions and column slices.
      const width = w - 2*s.margin, height = h - 2*s.margin - 6 - HEADER_HEIGHT;
      doc.querySelector("#export-style").textContent = `
        html,body{font-size:16px!important;margin:0!important;padding:0!important;background:white!important;color:#111!important;width:${w}mm!important;height:${h}mm!important;overflow:hidden!important}
        body{font-family:"Fira Sans","PingFang SC",sans-serif}h1,h2,h3,h4,h5,h6,p,figure{padding:0} .flow figure{margin:.7em 0;break-inside:avoid}.flow figcaption{text-align:center;font-size:.9em;font-style:italic;margin:.4em 0}.flow img{display:block;margin:auto}.flow summary{display:block;font-weight:700}.flow .admonition-title{font-weight:700}.flow .katex-mathml{position:absolute!important;clip:rect(1px,1px,1px,1px);overflow:hidden;width:1px;height:1px}.flow .tabbed-set>input,.flow .tabbed-labels{display:none}.flow .tabbed-block{display:block}.flow code{font-family:monospace;font-size:.9em}.flow blockquote{margin:.5em 0;padding-left:.8em;border-left:1px solid #bbb}.flow .chapter-label{display:block;font-size:.6em;font-weight:400;letter-spacing:.12em;margin-bottom:.8em}
        .running-head{position:absolute;top:${s.margin}mm;left:${s.margin}mm;right:${s.margin}mm;font:8pt/1.3 "Fira Sans","PingFang SC",sans-serif;color:#111;border-bottom:.2mm solid #ccc;padding-bottom:1.5mm;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.running-head[data-side="right"]{text-align:right}.folio[data-side="left"]{text-align:left}
        .book-front{height:100%;font-family:"Fira Sans","PingFang SC",sans-serif;color:#111}.book-cover,.book-part{height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:8mm}.book-cover h1,.book-part h1{font-size:30pt;line-height:1.25;font-weight:700;margin:8mm 0}.book-eyebrow{font-size:10pt;letter-spacing:.18em}.book-subtitle{font-size:16pt;line-height:1.4}.book-byline{font-size:11pt;line-height:1.6;white-space:pre-wrap}.book-rule{width:30mm;border-bottom:.4mm solid #555;margin:12mm 0}.book-toc h1{height:14mm;margin:0 0 6mm;font-size:22pt;line-height:1;font-weight:700}.book-toc small{font-size:10pt;font-weight:400}.book-toc-row{display:flex;align-items:baseline;gap:2mm;box-sizing:border-box;padding:1mm 0;line-height:1.45;font-size:11pt}.book-toc-row>span{max-width:calc(100% - 18mm);overflow-wrap:anywhere}.book-toc-row.section{padding-left:12mm;font-size:10pt}.book-toc-row.chapter,.book-toc-row.part{font-weight:700}.book-toc-row i{flex:1;border-bottom:1px dotted #aaa;min-width:2mm}.book-toc-row b{margin-left:auto;font-weight:400;white-space:nowrap}
        *{box-sizing:border-box} .flow.md-typeset{width:${width}mm!important;height:${height-4}mm!important;column-count:${s.columns};column-gap:${s.gap}mm;column-fill:auto;font: ${s.size}pt/${s.leading} "Fira Sans","PingFang SC","Microsoft YaHei",sans-serif!important;letter-spacing:0;overflow:visible;margin:0!important;padding:0!important;color:#111!important}
        .flow *{text-shadow:none!important;box-shadow:none!important} .flow h1{font-size:1.6em!important;font-weight:700!important}.flow h2{font-size:1.3em!important;font-weight:700!important}.flow h3{font-size:1.15em!important;font-weight:650!important}.flow h4,.flow h5,.flow h6{font-size:1em!important;font-weight:600!important}
        .flow h1,.flow h2,.flow h3,.flow h4{margin:.8em 0 .35em!important;break-after:avoid;line-height:1.2!important;break-inside:avoid!important;color:#111!important} .flow>h1:first-child{margin-top:0!important}
        .flow p{margin:.4em 0!important;orphans:2;widows:2}.flow li{margin:.15em 0!important}.flow ul,.flow ol{margin:.3em 0!important;padding-left:1.4em!important}
        .flow .admonition,.flow details{font-size:1em!important;line-height:inherit!important;background:#fff!important;color:#111!important;margin:.5em 0!important;padding:0 .65em .3em!important;border:0!important;border-left:1px solid #bbb!important;border-radius:0!important;break-inside:auto!important;overflow:visible!important;display:block!important}
        .flow .admonition-title,.flow summary{font-size:1em!important;margin:0 -.65em .25em!important;padding:.25em .65em!important;background:#f2f4f3!important;color:#111!important;break-after:avoid!important;break-inside:avoid!important;list-style:none!important;position:static!important}.flow summary:before,.flow summary:after,.flow .admonition-title:before,.flow .admonition-title:after{display:none!important}
        .flow table{display:table!important;table-layout:fixed!important;width:100%!important;font-size:.9em!important;min-width:0!important;max-width:100%!important;overflow:visible!important;break-inside:auto!important}.flow td,.flow th{min-width:0!important;padding:.25em!important;overflow-wrap:anywhere}.flow .md-typeset__scrollwrap,.flow .md-typeset__table{display:block!important;margin:0!important;padding:0!important;overflow:visible!important}
        .flow div.arithmatex{break-inside:avoid!important;margin:.4em 0!important;padding:0!important;overflow:visible!important;width:auto!important;min-width:0!important}
        .flow div.arithmatex>span{display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important;padding:0!important}
        .flow div.arithmatex .katex-display{width:100%!important;min-width:0!important;padding:0!important;margin:0!important}
        .flow pre{white-space:pre-wrap!important;overflow-wrap:anywhere;padding:.4em!important;break-inside:auto}.flow img,.flow svg{max-width:100%!important;height:auto}.flow img{max-height:${height-4}mm!important;object-fit:contain}.flow .katex-display{margin:.4em 0!important;overflow:visible!important;break-inside:avoid}.flow .katex{white-space:nowrap}.flow a{color:#111!important;text-decoration:none!important}.flow a:after{content:none!important}
        .sheet{width:${w}mm;height:${h}mm;position:relative;background:white;margin:0;overflow:hidden;box-shadow:none}.sheet:last-child{break-after:auto}.logical{position:absolute;width:${w}mm;height:${h}mm;overflow:hidden;transform-origin:top left}.window{position:absolute;left:${s.margin}mm;top:${s.margin+HEADER_HEIGHT}mm;width:${width}mm;height:${height}mm;overflow:hidden}.folio{position:absolute;bottom:${Math.max(3,s.margin/2)}mm;left:${s.margin}mm;right:${s.margin}mm;text-align:right;font:8pt sans-serif;color:#666}
      `;
      doc.querySelector('#export-style').textContent+=`\n${palette}\n
        .flow a{color:${accent}!important}.flow .mn-section-num{color:#111!important;font-variant-numeric:tabular-nums}
        .book-cover .book-eyebrow{color:${accent}}.book-cover .book-rule{border-color:${accent}}
        .book-part .book-eyebrow,.book-toc-row.part,.book-part-toc h1{color:#111}.book-part .book-rule{border-color:#111}
        .book-toc-row{display:grid;grid-template-columns:26mm minmax(0,1fr) 12mm;column-gap:3mm;align-items:baseline}
        .book-toc-row>span{max-width:none;min-width:0;overflow-wrap:anywhere}.book-toc-row b{margin:0;text-align:right}
        .book-toc-row.chapter{padding-top:4mm}.book-toc-row.section{padding-left:0}.book-toc-row.section .book-toc-prefix{text-align:right}
        .book-toc-row.part{display:flex;justify-content:center;gap:5mm;padding-top:5mm;font-size:13pt}.book-toc-row.part b{font-weight:700}
        .book-part-toc h1{font-size:16pt;text-align:center;line-height:1.3}
      `;
      // Font discovery uses the renderer's HTMLElement constructor.
      const flow = doc.importNode(source, true);
      flow.className = "flow md-typeset";
      flow.removeAttribute("style");
      const sectionHeadings=[...flow.querySelectorAll('h2')].filter(n=>!n.closest('.admonition,details'));
      sectionHeadings.forEach((heading,index)=>{
        heading.querySelector(':scope > .mn-section-num')?.remove();
        const label=doc.createElement('span');label.className='mn-section-num';label.textContent=`${entry.number}.${index+1} `;heading.prepend(label);
      });
      if(course && flow.querySelector('h1')) {
        const label=doc.createElement('span');label.className='chapter-label';label.textContent=`CHAPTER ${entry.number}`;flow.querySelector('h1').prepend(label);
      }
      if (s.intro) {
        // Introductory paragraphs precede the first formal block in a section.
        // Stop at other content so prose-only sections are preserved.
        for (const heading of flow.querySelectorAll(":scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6")) {
          const paragraphs=[];
          let next=heading.nextElementSibling;
          while(next && (next.matches("p") || next.matches("a[id]"))) {
            if(next.matches("p") && next.textContent.trim()) paragraphs.push(next);
            next=next.nextElementSibling;
          }
          if(next?.matches(".admonition, details") || (heading.matches("h1") && next?.matches("h2"))) {
            paragraphs.forEach(p=>p.remove());
          }
        }
      }

      flow.querySelectorAll("details, .admonition.proof, .admonition.idea").forEach(block => {
        const kind = block.classList.contains("proof") ? "proof" : block.classList.contains("idea") ? "idea" : "other";
        const title = block.querySelector(":scope > summary, :scope > .admonition-title");
        if (kind !== "other" && s[kind] && title) {
          // Keep reference destinations even when their bodies are collapsed.
          block.querySelectorAll('[id]').forEach(anchor=>{
            if(title.contains(anchor))return;
            const marker=doc.createElement('span');marker.id=anchor.id;title.append(marker);
          });
          [...block.childNodes].forEach(n => { if (n !== title) n.remove(); });
        }
        if (block.tagName === "DETAILS") block.open = true;
      });
      // Preserve explicit ordered-list numbering across columns.
      flow.querySelectorAll("ol").forEach(list => {
        const items = [...list.children].filter(n => n.tagName === "LI");
        let number = list.hasAttribute("start") ? Number(list.getAttribute("start")) : list.reversed ? items.length : 1;
        for (const item of items) {
          if (item.hasAttribute("value")) number = Number(item.getAttribute("value"));
          item.setAttribute("value", number);
          number += list.reversed ? -1 : 1;
        }
      });
      flow.setAttribute("data-pdf-flow", "");
      doc.querySelector("#flow-window").replaceChildren(flow);
      doc.querySelector("[data-pdf-folio]").textContent = "";
      flow.getBoundingClientRect();
      await Promise.all([doc.fonts.ready, ...[...flow.querySelectorAll("img")].map(img => img.decode?.().catch(() => {}))]);
      if (disposed || token !== version) return;
      const px = 96/25.4, columnWidth = (width-(s.columns-1)*s.gap)*px/s.columns;
      const formulaFits = [...flow.querySelectorAll(".katex-display")].map(eq => {
        const math = eq.querySelector(".katex");
        if (!math) return null;
        const html = math.querySelector(".katex-html");
        const pieces=html ? [...html.children].map(n=>n.getBoundingClientRect()).filter(r=>r.width>0) : [];
        const intrinsic=pieces.length ? Math.max(...pieces.map(r=>r.right))-Math.min(...pieces.map(r=>r.left)) : math.getBoundingClientRect().width;
        const actual=Math.max(intrinsic,html?.scrollWidth || 0);
        const available = Math.min(columnWidth, eq.clientWidth);
        const mathHeight=math.getBoundingClientRect().height;
        const heightScale=((height-4)*px-2*s.size*px*25.4/72)/mathHeight;
        const scale=Math.min(1,actual>available+1?available/actual:1,heightScale);
        return scale<1 && available>0
          ? { math, size: parseFloat(win.getComputedStyle(math).fontSize)*scale*.98 } : null;
      }).filter(Boolean);
      for (const { math, size } of formulaFits) math.style.fontSize = `${size}px`;
      const fitted = formulaFits.length;
      // Count occupied pages, not the scroll box: trailing margins, empty
      // columns and overflowing borders can enlarge scrollWidth without ink.
      const stride = (width+s.gap)*px;
      const origin=flow.getBoundingClientRect().left;
      let lastPage=0;
      const occupy=rect=>{
        if(rect.width>0 && rect.height>0) lastPage=Math.max(lastPage,Math.floor((rect.left-origin+1)/stride));
      };
      const walker=doc.createTreeWalker(flow,win.NodeFilter.SHOW_TEXT);
      const range=doc.createRange();
      while(walker.nextNode()) {
        const node=walker.currentNode;
        if(!node.textContent.trim() || node.parentElement.closest(".katex-mathml,script,style,[hidden]"))continue;
        range.selectNodeContents(node);
        for(const rect of range.getClientRects())occupy(rect);
      }
      for(const node of flow.querySelectorAll("img,svg,canvas,video,hr")) {
        if(node.closest(".katex-mathml,[hidden]"))continue;
        for(const rect of node.getClientRects())occupy(rect);
      }
      const logical=lastPage+1,total=Math.ceil(logical/(s.four?4:1));
      const sections=sectionHeadings.map((node,i)=>({title:Book.text(node),number:i+1,page:Math.max(0,Math.floor((node.getBoundingClientRect().left-origin+1)/stride))}));
      const top=flow.getBoundingClientRect().top;
      const position=rect=>{
        const page=Math.max(0,Math.floor((rect.left-origin+1)/stride));
        return {page,x:s.margin+(rect.left-origin-page*stride)/px,y:s.margin+HEADER_HEIGHT+(rect.top-top)/px,width:rect.width/px,height:rect.height/px};
      };
      const targets=[...flow.querySelectorAll('[id]')].filter(node=>!node.closest('.katex-mathml')).map(node=>{
        const block=node.closest('.admonition,details');
        const target=block?.querySelector(':scope > .admonition-title,:scope > summary') || node;
        const rect=[...target.getClientRects()].find(r=>r.width>0 && r.height>0) || target.parentElement?.getClientRects()[0];
        return rect?{id:node.id,...position(rect)}:null;
      }).filter(Boolean);
      const links=[...flow.querySelectorAll('a[href]')].flatMap(link=>[...link.getClientRects()].map(rect=>{
        const box=position(rect),x=Math.max(s.margin,box.x),y=Math.max(s.margin+HEADER_HEIGHT,box.y);
        const right=Math.min(w-s.margin,box.x+box.width),bottom=Math.min(h-s.margin-6,box.y+box.height);
        return {...box,x,y,width:right-x,height:bottom-y,url:link.href,label:Book.text(link)};
      })).filter(box=>box.width>0 && box.height>0);
      status.textContent = "正在准备高清预览…";
      if (!win.htmlToImage || !win.jspdf) throw new Error("PDF 组件未能载入，请刷新后重试。");
      // Keep the original CSS layout instead of freezing thousands of computed
      // block heights. Only the requested page is rasterized from this snapshot.
      const capture = doc.querySelector("#capture");
      const fontEmbedCSS = await win.htmlToImage.getFontEmbedCSS(capture);
      if (disposed || token !== version) return;
      const svg = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*px}" height="${h*px}" viewBox="0 0 ${w*px} ${h*px}"><foreignObject width="100%" height="100%"><html xmlns="http://www.w3.org/1999/xhtml"><head></head><body data-md-color-scheme="default"></body></html></foreignObject></svg>`, "image/svg+xml");
      const styleNode=svg.createElementNS("http://www.w3.org/1999/xhtml","style");
      // Include KaTeX's layout rules as well as embedded fonts. The local
      // renderer's linked stylesheets are not inherited by an SVG image.
      styleNode.textContent=[...doc.styleSheets].flatMap(sheet=>[...sheet.cssRules])
        .filter(rule=>rule.type!==win.CSSRule.FONT_FACE_RULE).map(rule=>rule.cssText).join("\n")+"\n"+fontEmbedCSS;
      svg.querySelector("head").append(styleNode);
      const snapshot=svg.importNode(capture,true);
      await Promise.all([...snapshot.querySelectorAll("img")].map(async img=>{
        if(img.getAttribute("src").startsWith("data:"))return;
        const url=img.getAttribute("src");
        if(!assetCache.has(url))assetCache.set(url,fetch(url).then(response=>{if(!response.ok)throw new Error("图片未能载入");return response.blob();}).then(blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);})));
        img.setAttribute("src",await assetCache.get(url));img.removeAttribute("srcset");
      }));
      if (disposed || token !== version) return;
      svg.querySelector("body").append(snapshot);
      const chapter={...entry,s,w,h,stride,svg,logical,total,token,owner,sections,targets,links,fitted};
      await trimEmptyTail(chapter);
      return chapter;
    }
    const yieldUI = () => new Promise(resolve => setTimeout(resolve,0));
    function bounded(promise,message) {
      let timeout;
      return Promise.race([promise,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error(message)),20000);})]).finally(()=>clearTimeout(timeout));
    }
    function ensureCurrent(value) {
      if (disposed || (value.owner || value) !== state || (value.owner || value).token !== version) throw new DOMException("排版已变更", "AbortError");
    }
    async function trimEmptyTail(value) {
      // SVG image layout can pack content differently from the measuring DOM.
      // Verify the rendered body itself; the folio must not make a blank page
      // look occupied. A low-resolution probe avoids rendering the whole book.
      while(value.logical>1) {
        const canvas=await chapterCanvas(value,value.logical-1,.75,{probe:true});
        const scale=canvas.width/value.w, margin=value.s.margin;
        const pixels=canvas.getContext("2d").getImageData(
          Math.ceil(margin*scale),Math.ceil((margin+HEADER_HEIGHT)*scale),
          Math.floor((value.w-2*margin)*scale),
          Math.floor((value.h-2*margin-6-HEADER_HEIGHT)*scale)
        ).data;
        let occupied=false;
        for(let i=0;i<pixels.length;i+=4) {
          if(pixels[i+3] && (pixels[i]<250 || pixels[i+1]<250 || pixels[i+2]<250)) {occupied=true;break;}
        }
        canvas.width=0;canvas.height=0;
        ensureCurrent(value);
        if(occupied)break;
        value.logical--;
        value.total=Math.ceil(value.logical/(value.s.four?4:1));
        await yieldUI();
      }
    }
    async function chapterCanvas(value,n,pixelRatio,decoration={}) {
      ensureCurrent(value);
      const svg=value.svg;
      const flow=svg.querySelector("[data-pdf-flow]");
      const originalStyle=flow.getAttribute("style") || "";
      flow.setAttribute("style",originalStyle.replace(/(?:^|;)\s*transform\s*:[^;]*/gi, "")+`;transform:translateX(${-n*value.stride}px);`);
      const label=decoration.probe?'':decoration.label || String(n+1);
      const section=value.sections.find(section=>section.page===n) || value.sections.filter(section=>section.page<n).at(-1);
      const even=Number(label)%2===0;
      svg.querySelector('[data-pdf-head]').textContent=decoration.probe?'':even?value.title:section?`${value.number}.${section.number}  ${section.title}`:value.title;
      svg.querySelector('[data-pdf-head]').setAttribute('data-side',even?'left':'right');
      svg.querySelector('[data-pdf-folio]').textContent=label;
      svg.querySelector('[data-pdf-folio]').setAttribute('data-side',even?'left':'right');
      return svgCanvas(svg,value.w,value.h,pixelRatio,value);
    }
    async function logicalCanvas(value,n,pixelRatio,volume=value.volume) {
      const descriptor=volume.pages[n];
      if(descriptor.kind==='chapter')return chapterCanvas(descriptor.chapter,descriptor.index,pixelRatio,descriptor);
      const svg=value.chapters[0].svg.cloneNode(true),window=svg.querySelector('#flow-window');
      window.replaceChildren();
      const front=svg.createElementNS('http://www.w3.org/1999/xhtml','div');front.className='book-front';front.innerHTML=Book.frontHTML(descriptor);window.append(front);
      svg.querySelector('[data-pdf-head]').textContent='';
      svg.querySelector('[data-pdf-head]').setAttribute('style','display:none');
      svg.querySelector('[data-pdf-folio]').textContent=['toc','part','part-toc'].includes(descriptor.kind)?descriptor.label:'';
      svg.querySelector('[data-pdf-folio]').setAttribute('data-side',n%2===0?'right':'left');
      return svgCanvas(svg,value.w,value.h,pixelRatio,value);
    }
    async function svgCanvas(svg,w,h,pixelRatio,value) {
      ensureCurrent(value);
      const data="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg));
      const image = new Image(); image.decoding="sync";
      await bounded(new Promise((resolve,reject) => { image.onload=resolve;image.onerror=()=>reject(new Error("页面图像生成失败"));image.src=data; }),"页面图像生成超时");
      ensureCurrent(value);
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(w*96/25.4*pixelRatio);
      canvas.height=Math.round(h*96/25.4*pixelRatio);
      const context=canvas.getContext("2d");
      context.fillStyle="#fff";context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0,canvas.width,canvas.height);
      // WebKit can defer painting embedded SVG images until a second decode.
      if (/AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Edg/.test(navigator.userAgent)) {
        await yieldUI();
        context.drawImage(image,0,0,canvas.width,canvas.height);
      }
      return canvas;
    }
    async function renderPage(value,index,volume=value.volume) {
      const ratio=2.5; // 240 dpi; math stays sharp without retaining huge canvases.
      const canvas=document.createElement("canvas");
      canvas.width=Math.round(value.w*96/25.4*ratio);canvas.height=Math.round(value.h*96/25.4*ratio);
      const context=canvas.getContext("2d");context.fillStyle="#fff";context.fillRect(0,0,canvas.width,canvas.height);
      const slots=value.s.four ? 4 : 1;
      for(let slot=0;slot<slots;slot++) {
        const n=index*slots+slot;if(n>=volume.pages.length)break;
        const part=await logicalCanvas(value,n,ratio/(value.s.four?2:1),volume);
        if(value.s.four) context.drawImage(part,(slot%2)*canvas.width/2,Math.floor(slot/2)*canvas.height/2,canvas.width/2,canvas.height/2);
        else context.drawImage(part,0,0,canvas.width,canvas.height);
        part.width=0;part.height=0;
        await yieldUI();
      }
      if(value.s.color==='monochrome') {
        // Convert the finished sheet, including figures, so preview and PDF
        // contain exactly the same neutral gray pixels.
        const pixels=context.getImageData(0,0,canvas.width,canvas.height);
        for(let i=0;i<pixels.data.length;i+=4) {
          const gray=Math.round(.2126*pixels.data[i]+.7152*pixels.data[i+1]+.0722*pixels.data[i+2]);
          pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=gray;
        }
        context.putImageData(pixels,0,0);
      }
      const blob=await bounded(new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("无法生成页面")),"image/jpeg",.98)),"页面编码超时");
      canvas.width=0;canvas.height=0;
      ensureCurrent(value);
      return {blob,url:URL.createObjectURL(blob)};
    }
    function getPage(value,index,volume=value.volume) {
      if(!volume.cache.has(index))volume.cache.set(index,renderPage(value,index,volume).catch(error=>{volume.cache.delete(index);throw error;}));
      return volume.cache.get(index);
    }
    function fitPreview() {
      if(!state || disposed) return;
      const px=96/25.4;
      const widthScale=(stage.clientWidth-32)/(state.w*px);
      const heightScale=(stage.clientHeight-32)/(state.h*px);
      const zoom=Math.max(.01,Math.min(1,widthScale,zoomed?1:heightScale));
      previewImage.style.width=`${state.w*px*zoom}px`;previewImage.style.height=`${state.h*px*zoom}px`;
      stage.classList.toggle("is-zoomed",zoomed);
      currentDialog.querySelector("[data-zoom]").textContent=zoomed?"显示整页":"放大预览";
      currentDialog.querySelector("[data-zoom]").setAttribute("aria-pressed",String(zoomed));
    }
    async function showPage() {
      if(!state?.volume || disposed || printing || state.token!==version) return;
      const value=state, target=page, request=++previewRequest;
      save.disabled=true;
      status.textContent=`正在生成第 ${target+1} / ${value.total} 张…`;
      currentDialog.querySelector("[data-prev]").disabled=target===0;
      currentDialog.querySelector("[data-next]").disabled=target===value.total-1;
      try {
        const result=await getPage(value,target);
        if(disposed || value!==state || value.token!==version || request!==previewRequest)return;
        previewImage.src=result.url;await previewImage.decode();
        if(disposed || value!==state || value.token!==version || request!==previewRequest)return;
        previewImage.hidden=false;fitPreview();
        previewLinks.replaceChildren(...Book.pageLinks(value.volume,target,value.s).map(link=>{
          const a=document.createElement('a');
          a.style.cssText=`left:${link.x/value.w*100}%;top:${link.y/value.h*100}%;width:${link.width/value.w*100}%;height:${link.height/value.h*100}%`;
          a.setAttribute('aria-label',link.label);a.title=link.label;
          if(link.target) {
            a.href='#';a.dataset.pdfPage=String(link.target.page+1);
            a.onclick=event=>{event.preventDefault();if(!printing){page=link.target.page;previewDestination=link.target;showPage();}};
          } else {a.href=link.url;a.target='_blank';a.rel='noopener';}
          return a;
        }));
        if(previewDestination?.page===target && previewDestination.width>0) {
          const marker=document.createElement('span'),rect=previewDestination;marker.className='mn-pdf-preview-target';
          marker.style.cssText=`left:${rect.x/value.w*100}%;top:${rect.y/value.h*100}%;width:${rect.width/value.w*100}%;height:${rect.height/value.h*100}%`;
          previewLinks.append(marker);
        }
        status.textContent=`第 ${target+1} / ${value.total} 张纸${value.s.four?` · ${value.logical} 个小页`:""}`;
        save.disabled=false;
      } catch(error) {
        if(error.name!=="AbortError" && !disposed && value===state && value.token===version && request===previewRequest){status.textContent="生成失败，请调整参数重试";console.error(error);}
      }
    }
    currentDialog.querySelector("[data-prev]").onclick=()=>{if(!printing&&page>0){page--;previewDestination=null;showPage();}};
    currentDialog.querySelector("[data-next]").onclick=()=>{if(!printing&&state&&page<state.total-1){page++;previewDestination=null;showPage();}};
    currentDialog.querySelector("[data-zoom]").onclick=()=>{zoomed=!zoomed;fitPreview();};
    const observer=new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(fitPreview);});
    observer.observe(stage);currentDialog.addEventListener("close",()=>observer.disconnect());
    save.onclick=async()=>{
      if(printing || !state || state.token!==version || !validLayout())return;
      const value=state;printing=true;form.inert=true;save.disabled=true;
      let failed=false;
      try {
        const results=[];
        for(const url of value.downloadURLs)URL.revokeObjectURL(url);
        value.downloadURLs=[];
        currentDialog.querySelector('.mn-pdf-result').replaceChildren();
        for(let v=0;v<value.volumes.length;v++) {
          const volume=value.volumes[v],count=Math.ceil(volume.pages.length/(value.s.four?4:1));
          const pdf=new win.jspdf.jsPDF({orientation:value.s.orientation,unit:'mm',format:[value.w,value.h],compress:true});
          pdf.setProperties({title:volume.title,creator:"Math Notes"});
          for(let i=0;i<count;i++) {
            status.textContent=`正在生成 PDF ${v+1} / ${value.volumes.length} · 第 ${i+1} / ${count} 张…`;
            const result=await getPage(value,i,volume);ensureCurrent(value);
            if(i)pdf.addPage([value.w,value.h],value.s.orientation);
            pdf.addImage(new win.Uint8Array(await result.blob.arrayBuffer()),'JPEG',0,0,value.w,value.h);
            if(volume!==value.volume || i!==page){URL.revokeObjectURL(result.url);volume.cache.delete(i);}
            for(const link of Book.pageLinks(volume,i,value.s))pdf.link(link.x,link.y,link.width,link.height,
              link.target?{pageNumber:link.target.page+1,top:Math.max(0,link.target.y-2),left:Math.max(0,link.target.x-2)*pdf.internal.scaleFactor,zoom:0}:{url:link.url});
            await yieldUI();
          }
          for(const row of volume.rows || [])if(row.kind!=='section')pdf.outline?.add(null,row.title,{pageNumber:Math.floor(row.target/(value.s.four?4:1))+1});
          ensureCurrent(value);
          const prefix=course && bookMode==='chapter'?`Chapter ${String(volume.chapters[0].number).padStart(2,'0')} - `:course && bookMode==='part'?`Part ${v+1} - `:'';
          const blob=pdf.output('blob'),name=prefix+volume.title.replace(/[\\/:*?"<>|]/g,'-').trim()+'.pdf';
          const url=URL.createObjectURL(blob);value.downloadURLs.push(url);results.push({blob,name});
          const item=document.createElement('div');item.className='mn-pdf-file';
          const title=document.createElement('strong');title.textContent=volume.title;
          const open=document.createElement('a');open.textContent='打开 PDF';open.href=url;open.target='_blank';open.rel='noopener';open.dataset.openPdf='';
          const download=document.createElement('a');download.textContent='下载 PDF';download.href=url;download.download=name;download.dataset.downloadPdf='';
          if(value.volumes.length>1)item.append(title);item.append(open,download);currentDialog.querySelector('.mn-pdf-result').append(item);
        }
        if(results.length>1) {
          status.textContent='正在打包所有 PDF…';
          const blob=await Book.zip(results);ensureCurrent(value);
          const url=URL.createObjectURL(blob);value.downloadURLs.push(url);
          const link=document.createElement('a');link.textContent='下载全部（ZIP）';link.href=url;link.download=course.title+'.zip';link.dataset.downloadZip='';currentDialog.querySelector('.mn-pdf-result').prepend(link);
        }
        currentDialog.querySelector('.mn-pdf-result').hidden=false;
      } catch(error) {
        failed=true;
        if(error.name!=="AbortError"&&!disposed){status.textContent=error.message || "PDF 生成失败，请重试";console.error(error);}
      } finally {
        if(!disposed){printing=false;form.inert=false;save.disabled=state?.token!==version || !validLayout();if(!failed)showPage();}
      }
    };
    queue();
  }
  function initialize() {
    const article = document.querySelector(".md-content article.md-typeset");
    if (!article || article.querySelector(".mn-pdf-launch")) return;
    const button=document.createElement("button"); button.type="button"; button.className="mn-pdf-launch";button.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-7m-3 3 3-3 3 3"/></svg>'; button.title=article.querySelector(".course-home")?"导出整本书":"导出 PDF"; button.setAttribute("aria-label", button.title);
    const dates = article.querySelector(".md-source-file");
    if (dates) dates.append(button);
    else article.append(button);
  }
  document.addEventListener("click", event => {
    if (event.target.closest(".mn-pdf-launch")) openExport();
  });
  if(typeof document$!=="undefined")document$.subscribe(initialize);else initialize();
})();

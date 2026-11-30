/* Course structure, book pagination and download packaging for PDF export. */
(() => {
  "use strict";
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function text(node) {
    if (!node) return "";
    const copy=node.cloneNode(true);
    copy.querySelectorAll('.katex').forEach(n=>n.replaceWith(n.querySelector('annotation')?.textContent || n.textContent));
    copy.querySelectorAll('.headerlink, .mn-section-num').forEach(n=>n.remove());
    return copy.textContent.trim();
  }
  function course(article) {
    const home=article.querySelector('.course-home');
    if(!home)return null;
    let number=0;
    const seen=new Set();
    const parts=[...home.querySelectorAll('.course-part')].map((part,index)=>({
      number:index+1,title:text(part.querySelector('h2')),
      chapters:[...part.querySelectorAll(':scope > ol > li')].map(li=>{
        const link=li.querySelector(':scope > p > a[href], :scope > a[href]');
        if(!link)return null;
        const url=new URL(link.getAttribute('href'),location.href);url.hash='';
        if(url.origin!==location.origin || /\.(?:pdf|zip)$/i.test(url.pathname) || seen.has(url.href))return null;
        seen.add(url.href);return {number:++number,title:text(link),url:url.href,part:index};
      }).filter(Boolean)
    })).filter(p=>p.chapters.length);
    if(!parts.length)return null;
    const hasParts=parts.length>1 || !/^(?:chapters?|章节)$/i.test(parts[0].title);
    const displayTitle=text(home.querySelector('h1'));
    const byline=text(home.querySelector('.course-byline')).split(/\s*[·•]\s*/);
    const englishTitle=byline[0]?.trim();
    const title=englishTitle && /[a-z]/i.test(englishTitle)?englishTitle:displayTitle;
    const credits=byline.slice(1).map(s=>s.replace(/\s*主讲\s*/g,'').trim()).filter(s=>s && !/^(已结课|进行中)$/.test(s)).join(' · ');
    return {title,displayTitle,byline:credits,parts,hasParts};
  }
  async function load(course,progress,signal) {
    const entries=course.parts.flatMap(part=>part.chapters);
    const output=new Array(entries.length);
    let cursor=0,done=0;
    async function worker() {
      while(cursor<entries.length) {
        const i=cursor++,entry=entries[i];
        const response=await fetch(entry.url,{signal});
        if(!response.ok)throw new Error(`无法载入 ${entry.title}（${response.status}）`);
        const doc=new DOMParser().parseFromString(await response.text(),'text/html');
        const article=doc.querySelector('.md-content article.md-typeset');
        if(!article)throw new Error(`${entry.title} 缺少笔记正文`);
        window.MathNotes?.renderMath?.(article);
        const numbers=window.MathNotes?.numberBlocks?.(article,{chapter:entry.number,baseURL:entry.url,crossPage:false});
        output[i]={...entry,title:text(article.querySelector('h1')) || entry.title,article,numbers};
        progress(++done,entries.length);await new Promise(resolve=>setTimeout(resolve,0));
      }
    }
    await Promise.all(Array.from({length:Math.min(3,entries.length)},worker));
    const byURL=new Map(output.map(e=>[e.url.replace(/index\.html$/,''),e.numbers]));
    for(const entry of output)for(const link of entry.article.querySelectorAll('a[href*="#"]')) {
      const url=new URL(link.getAttribute('href'),entry.url);
      const numbers=byURL.get((url.origin+url.pathname).replace(/index\.html$/,''));
      const number=numbers?.get(decodeURIComponent(url.hash.slice(1)));
      if(number)window.MathNotes?.updateNumberedReference?.(link,number);
    }
    return output;
  }
  function groups(course,chapters,mode) {
    if(mode==='chapter')return chapters.map(c=>({title:c.title,chapters:[c],partNumber:c.part}));
    if(mode==='part')return course.parts.map(p=>({title:course.hasParts?p.title:course.title,chapters:chapters.filter(c=>c.part===p.chapters[0].part)}));
    return [{title:course.title,chapters}];
  }
  function roman(n) {
    let result='';
    for(const [v,s] of [[1000,'m'],[900,'cm'],[500,'d'],[400,'cd'],[100,'c'],[90,'xc'],[50,'l'],[40,'xl'],[10,'x'],[9,'ix'],[5,'v'],[4,'iv'],[1,'i']])while(n>=v){result+=s;n-=v;}
    return result;
  }
  function paginate(course,group,mode,settings,measure) {
    const w=settings.orientation==='landscape'?297:210,h=settings.orientation==='landscape'?210:297;
    const rowHeight=row=>{
      const font=row.kind==='part'?13:row.kind==='section'?10:11;
      const available=(w-2*settings.margin-(row.kind==='part'?20:44))*96/25.4;
      const lines=Math.max(1,Math.ceil(measure(row.name || row.title,font,row.kind==='section'?400:700)/available));
      return lines*font*25.4/72*1.45+2+(row.kind==='part'?4:row.kind==='chapter'?3:0);
    };
    const splitRows=(items,capacity)=>{
      const pages=[[]];let used=0;
      for(const row of items) {
        if(used+row.height>capacity && pages.at(-1).length){pages.push([]);used=0;}
        pages.at(-1).push(row);used+=row.height;
      }
      return pages;
    };
    // Both directories share row objects, so their destinations stay identical
    // when the Part's contents occupy more than its first verso.
    const chapterRows=new Map(group.chapters.map(chapter=>{
      const items=[{kind:'chapter',title:`Chapter ${chapter.number}  ${chapter.title}`,prefix:`Chapter ${chapter.number}`,name:chapter.title,partIndex:chapter.part},
        ...chapter.sections.map(section=>({kind:'section',title:`${chapter.number}.${section.number}  ${section.title}`,prefix:`${chapter.number}.${section.number}`,name:section.title,partIndex:chapter.part}))];
      for(const row of items)row.height=rowHeight(row);
      return [chapter,items];
    }));
    const body=[],rows=[];
    const add=(page)=>{page.label=String(body.length+1);body.push(page);return body.length;};
    const recto=()=>{if(body.length%2)add({kind:'blank'});};
    let previousPart=-1;
    for(const chapter of group.chapters) {
      if(course.hasParts && mode!=='chapter' && previousPart!==chapter.part) {
        recto();
        const part=course.parts.find(p=>p.chapters[0].part===chapter.part);
        const number=add({kind:'part',title:part.title,partNumber:part.number,partIndex:chapter.part});
        const title=`Part ${roman(part.number).toUpperCase()} - ${part.title}`;
        const row={kind:'part',title,number,target:body.length-1};row.height=rowHeight(row);rows.push(row);
        const partRows=group.chapters.filter(c=>c.part===chapter.part).flatMap(c=>chapterRows.get(c));
        const lines=Math.max(1,Math.ceil(measure(title,16,700)/((w-2*settings.margin)*96/25.4)));
        const headingHeight=Math.max(14,lines*16*25.4/72*1.3),rowsTop=headingHeight+6;
        const directory=splitRows(partRows,h-2*settings.margin-20-rowsTop);
        directory.forEach((items,index)=>add({kind:'part-toc',title,partIndex:chapter.part,rows:items,rowsTop,headingHeight,continued:index>0}));
        previousPart=chapter.part;
      }
      recto();
      const start=body.length;
      for(let i=0;i<chapter.logical;i++)add({kind:'chapter',chapter,index:i});
      const items=chapterRows.get(chapter);
      Object.assign(items[0],{number:start+1,target:start});
      chapter.sections.forEach((section,i)=>{
        const index=Math.min(section.page,chapter.logical-1);
        Object.assign(items[i+1],{number:start+index+1,target:start+index});
      });
      rows.push(...items);
    }
    const toc=splitRows(rows,h-2*settings.margin-40);
    const pages=[{kind:'cover',title:group.title,subtitle:group.title===course.title?'':course.title,byline:course.byline},{kind:'blank'}];
    for(let i=0;i<toc.length;i++)pages.push({kind:'toc',rows:toc[i],rowsTop:20,label:roman(i+1),continued:i>0});
    if(pages.length%2)pages.push({kind:'blank'});
    const bodyOffset=pages.length;
    for(const row of rows)row.target+=bodyOffset;
    pages.push(...body);
    return {...group,pages,rows,bodyOffset,cache:new Map()};
  }
  function contentsRows(rows) {
    return rows.map(row=>`<div class="book-toc-row ${row.kind}" style="height:${row.height}mm">${row.kind==='part'?`<span>${escape(row.title)}</span><b>${row.number}</b>`:`<span class="book-toc-prefix">${escape(row.prefix)}</span><span class="book-toc-title">${escape(row.name)}</span><b>${row.number}</b>`}</div>`).join('');
  }
  function frontHTML(page) {
    if(page.kind==='blank')return '';
    if(page.kind==='cover')return `<div class="book-cover"><p class="book-eyebrow">MATHEMATICS · LECTURE NOTES</p><h1>${escape(page.title)}</h1>${page.subtitle?`<p class="book-subtitle">${escape(page.subtitle)}</p>`:''}<div class="book-rule"></div><p class="book-byline">${escape(page.byline)}</p></div>`;
    if(page.kind==='part')return `<div class="book-part"><p class="book-eyebrow">PART ${roman(page.partNumber).toUpperCase()}</p><h1>${escape(page.title)}</h1><div class="book-rule"></div></div>`;
    const part=page.kind==='part-toc';
    return `<div class="book-toc${part?' book-part-toc':''}"><h1${part?` style="height:${page.headingHeight}mm"`:''}>${part?escape(page.title):'Contents'}${page.continued?' <small>continued</small>':''}</h1>${contentsRows(page.rows)}</div>`;
  }
  function linkKey(href) {
    try {
      const url=new URL(href);
      return url.origin+url.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/')+'#'+decodeURIComponent(url.hash.slice(1));
    } catch(_) {return '';}
  }
  function pageLinks(volume,index,settings) {
    const w=settings.orientation==='landscape'?297:210,h=settings.orientation==='landscape'?210:297;
    const slots=settings.four?4:1,scale=settings.four?.5:1;
    if(!volume.linkTargets) {
      volume.linkTargets=new Map();
      volume.pages.forEach((page,n)=>{
        if(page.kind!=='chapter')return;
        const chapter=page.chapter;
        if(page.index===0)volume.linkTargets.set(linkKey(chapter.url),{page:n,x:0,y:0});
        for(const target of chapter.targets || [])if(target.page===page.index) {
          const url=new URL(chapter.url);url.hash=target.id;
          volume.linkTargets.set(linkKey(url.href),{...target,page:n});
        }
      });
    }
    const project=(rect,slot)=>({x:rect.x*scale+(slots===4?slot%2*w/2:0),y:rect.y*scale+(slots===4?Math.floor(slot/2)*h/2:0),width:rect.width*scale,height:rect.height*scale});
    const result=[];
    const add=(rect,slot,label,target,url)=>{
      if(target) {
        const position=project({width:0,height:0,...target},target.page%slots);
        result.push({...project(rect,slot),label,target:{...position,page:Math.floor(target.page/slots)}});
      } else if(/^(?:https?:|mailto:|tel:)/i.test(url || ''))result.push({...project(rect,slot),label,url});
    };
    for(let slot=0;slot<slots;slot++) {
      const page=volume.pages[index*slots+slot];if(!page)continue;
      if(page.kind==='chapter') {
        for(const link of page.chapter.links || [])if(link.page===page.index) {
          add(link,slot,link.label,volume.linkTargets.get(linkKey(link.url)),link.url);
        }
      } else if(['toc','part-toc'].includes(page.kind)) {
        let y=settings.margin+8+page.rowsTop;
        for(const row of page.rows) {
          add({x:settings.margin,y,width:w-2*settings.margin,height:row.height},slot,row.title,{page:row.target,x:0,y:0});
          y+=row.height;
        }
      }
    }
    return result;
  }
  // ZIP store mode: PDFs already contain compressed image streams.
  async function zip(files) {
    const enc=new TextEncoder(),parts=[],directory=[];
    const table=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
    let offset=0,size=0;
    for(const file of files) {
      const bytes=new Uint8Array(await file.blob.arrayBuffer()),name=enc.encode(file.name);
      let crc=0xffffffff;
      for(let i=0;i<bytes.length;i++){crc=table[(crc^bytes[i])&255]^(crc>>>8);if(i && i%1048576===0)await new Promise(resolve=>setTimeout(resolve,0));}
      crc=(crc^0xffffffff)>>>0;
      const local=new Uint8Array(30+name.length),view=new DataView(local.buffer);
      view.setUint32(0,0x04034b50,true);view.setUint16(4,20,true);view.setUint16(6,0x800,true);view.setUint32(14,crc,true);view.setUint32(18,bytes.length,true);view.setUint32(22,bytes.length,true);view.setUint16(26,name.length,true);local.set(name,30);
      view.setUint16(12,33,true);
      const central=new Uint8Array(46+name.length),cv=new DataView(central.buffer);
      cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint32(16,crc,true);cv.setUint32(20,bytes.length,true);cv.setUint32(24,bytes.length,true);cv.setUint16(28,name.length,true);cv.setUint32(42,offset,true);central.set(name,46);
      cv.setUint16(14,33,true);
      parts.push(local,file.blob);directory.push(central);offset+=local.length+bytes.length;size+=central.length;
    }
    const end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);
    return new Blob([...parts,...directory,end],{type:'application/zip'});
  }
  window.MathNotesPdfBook={course,load,groups,paginate,frontHTML,pageLinks,zip,text};
})();

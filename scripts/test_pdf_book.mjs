import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

const context=vm.createContext({window:{},Blob,TextEncoder,Uint8Array,Uint32Array,DataView,URL});
vm.runInContext(await readFile(new URL('../docs/javascripts/pdf-book.js',import.meta.url),'utf8'),context);
const Book=context.window.MathNotesPdfBook;
const chapters=[
  {number:1,title:'First chapter',part:0,logical:2,sections:[{number:1,title:'First section',page:0}]},
  {number:2,title:'Second chapter',part:0,logical:3,sections:[{number:1,title:'A later section',page:2}]},
  {number:3,title:'Third chapter',part:1,logical:1,sections:[]}
];
const course={title:'Course',byline:'Mathematics',hasParts:true,parts:[
  {number:1,title:'Part one',chapters:chapters.slice(0,2)},
  {number:2,title:'Part two',chapters:chapters.slice(2)}
]};
const settings={orientation:'portrait',margin:10};
const measure=(text,size)=>text.length*size*.7;

test('book opens with a cover and roman-numbered contents, then continuous Arabic pages',()=>{
  const volume=Book.paginate(course,Book.groups(course,chapters,'whole')[0],'whole',settings,measure);
  assert.equal(volume.pages[0].kind,'cover');
  assert.equal(volume.pages[0].label,undefined);
  assert.equal(volume.pages[2].kind,'toc');assert.equal(volume.pages[2].label,'i');
  for(let i=volume.bodyOffset;i<volume.pages.length;i++)assert.equal(volume.pages[i].label,String(i-volume.bodyOffset+1));
  for(const row of volume.rows) {
    assert.equal(volume.pages[row.target].label,String(row.number));
    if(row.kind!=='section')assert.equal((row.target+1)%2,1,'Part and chapter openings must be recto');
  }
  assert.equal(volume.pages.filter(p=>p.kind==='chapter').length,6,'No chapter content is lost');
});

test('split chapters retain chapter identities and each file restarts its own pagination',()=>{
  const groups=Book.groups(course,chapters,'chapter');assert.equal(groups.length,3);
  for(let i=0;i<groups.length;i++) {
    const volume=Book.paginate(course,groups[i],'chapter',settings,measure);
    const body=volume.pages.slice(volume.bodyOffset);
    assert.equal(body[0].kind,'chapter');assert.equal(body[0].label,'1');
    assert.equal(body[0].chapter.number,i+1);
    assert.equal(body.length,chapters[i].logical);
    assert.equal(volume.pages.filter(p=>p.kind==='part').length,0);
  }
});

test('Part contents begin on its verso and share chapter and section destinations with the main contents',()=>{
  const volume=Book.paginate(course,Book.groups(course,chapters,'whole')[0],'whole',settings,measure);
  const parts=volume.pages.filter(page=>page.kind==='part');
  for(const part of parts) {
    const index=volume.pages.indexOf(part),directory=volume.pages[index+1];
    assert.equal(index%2,0);assert.equal(directory.kind,'part-toc');
    assert.equal(directory.partIndex,part.partIndex);
    assert.equal(volume.pages[index+2].kind,'chapter');
    for(const row of directory.rows) {
      assert.equal(row.partIndex,part.partIndex);
      assert.equal(volume.pages[row.target].kind,'chapter');
      assert.equal(volume.pages[row.target].label,String(row.number));
      assert(volume.rows.includes(row));assert(row.height>0);
    }
    assert(!Book.frontHTML(part).includes('book-toc-row'));
    assert.match(Book.frontHTML(directory),/book-part-toc/);
  }
  const first=volume.pages[volume.pages.indexOf(parts[0])+1];
  assert.equal(first.rows.length,4);
  assert.equal(first.rows.filter(row=>row.kind==='section').length,2);
  assert(!Book.frontHTML(first).includes('Third chapter'));
});

test('long Part directories paginate safely and keep chapter starts on rectos',()=>{
  const many=[{...chapters[0],sections:Array.from({length:90},(_,i)=>({number:i+1,title:'A long mathematical section title '+i,page:0}))}];
  for(const orientation of ['portrait','landscape']) {
    const s={orientation,margin:25},volume=Book.paginate(course,{title:'Course',chapters:many},'whole',s,measure);
    const directories=volume.pages.filter(page=>page.kind==='part-toc');
    assert(directories.length>1);
    assert.equal(directories.flatMap(page=>page.rows).length,91);
    for(const page of directories) {
      const height=orientation==='landscape'?210:297;
      assert(page.rows.reduce((h,row)=>h+row.height,0)<=height-2*s.margin-20-page.rowsTop);
      for(const row of page.rows)assert.equal(volume.pages[row.target].label,String(row.number));
    }
    const first=volume.pages.findIndex(page=>page.kind==='chapter');
    assert.equal(first%2,0);
  }
});

test('split Parts contain only their own chapters; flat courses do not invent Parts',()=>{
  const groups=Book.groups(course,chapters,'part');assert.equal(groups.length,2);
  assert.equal(groups[0].chapters.length,2);assert.equal(groups[1].chapters[0].number,3);
  const flat={...course,hasParts:false,parts:[{number:1,title:'Chapters',chapters}]};
  const volume=Book.paginate(flat,Book.groups(flat,chapters,'whole')[0],'whole',settings,measure);
  assert.equal(volume.pages.filter(p=>p.kind==='part').length,0);
});

test('long contents paginate without breaking destinations',()=>{
  const many=[{...chapters[0],sections:Array.from({length:90},(_,i)=>({number:i+1,title:'A long mathematical section title '+i,page:0}))}];
  const volume=Book.paginate(course,{title:'Course',chapters:many},'chapter',settings,measure);
  assert(volume.pages.filter(p=>p.kind==='toc').length>1);
  for(const row of volume.rows)assert.equal(volume.pages[row.target].label,String(row.number));
  assert.equal(volume.bodyOffset%2,0);
});

test('body links resolve local and cross-chapter anchors and retain external destinations',()=>{
  const first={url:'https://notes.test/first/',targets:[{id:'theorem',page:1,x:12,y:80,width:75,height:6}],links:[]};
  const second={url:'https://notes.test/second/',targets:[],links:[
    {page:0,x:20,y:30,width:30,height:5,label:'Theorem 1.1.1',url:'https://notes.test/first/index.html#theorem'},
    {page:0,x:20,y:40,width:30,height:5,label:'Website',url:'https://example.com/'},
    {page:0,x:20,y:50,width:30,height:5,label:'Unsafe',url:'javascript:alert(1)'}
  ]};
  const volume={pages:[{kind:'cover'},{kind:'blank'},{kind:'chapter',chapter:first,index:0},{kind:'chapter',chapter:first,index:1},{kind:'chapter',chapter:second,index:0}]};
  const links=Book.pageLinks(volume,4,{...settings,four:false});
  assert.equal(links.length,2);
  assert.equal(links[0].target.page,3);assert.equal(links[0].target.y,80);
  assert.equal(links[1].url,'https://example.com/');
  const split={pages:[{kind:'chapter',chapter:second,index:0}]};
  assert.equal(Book.pageLinks(split,0,{...settings,four:false})[0].url,second.links[0].url);
});

test('four-up body link rectangles and destinations use their respective paper quadrants',()=>{
  const chapter={url:'https://notes.test/chapter/',targets:[{id:'target',page:3,x:12,y:80,width:75,height:6}],links:[{page:0,x:20,y:30,width:30,height:5,label:'Theorem',url:'https://notes.test/chapter/#target'}]};
  const volume={pages:Array.from({length:4},(_,index)=>({kind:'chapter',chapter,index}))};
  const link=Book.pageLinks(volume,0,{...settings,four:true})[0];
  assert.equal(link.x,10);assert.equal(link.y,15);assert.equal(link.width,15);
  assert.equal(link.target.page,0);assert.equal(link.target.x,111);assert.equal(link.target.y,188.5);
});

test('download archive has UTF-8 names, correct CRC and central-directory offsets',async()=>{
  const bytes=new Uint8Array(await (await Book.zip([{name:'第一章.pdf',blob:new Blob(['123456789'])}])).arrayBuffer());
  const view=new DataView(bytes.buffer),nameLength=view.getUint16(26,true);
  assert.equal(view.getUint32(0,true),0x04034b50);
  assert.equal(view.getUint16(6,true),0x800);
  assert.equal(view.getUint32(14,true),0xcbf43926);
  assert.equal(new TextDecoder().decode(bytes.slice(30,30+nameLength)),'第一章.pdf');
  const end=bytes.length-22,central=view.getUint32(end+16,true);
  assert.equal(view.getUint32(end,true),0x06054b50);
  assert.equal(view.getUint32(central,true),0x02014b50);
  assert.equal(view.getUint32(central+42,true),0);
  assert.equal(new TextDecoder().decode(bytes.slice(30+nameLength,central)),'123456789');
});

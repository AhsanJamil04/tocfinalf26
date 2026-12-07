// Question registry. B(topic, source, stem, answerLetter, [[option, why],...], takeaway)
window.BANK = [];
function fmt(s){
  return String(s)
    .replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>')
    .replace(/\^([*+]|\d+|[A-Za-zε])/g,'<sup>$1</sup>')
    .replace(/_\{([^}]*)\}/g,'<sub>$1</sub>')
    .replace(/_([A-Za-zε][A-Za-z]*)/g,'<sub>$1</sub>');
}
function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function examsOf(src){
  const out=new Set();
  if(/F26/.test(src)) out.add('F26 course notes');
  const re=/F(\d\d)((?:\/\d\d)*)\s*(Final|Midterm|practice)?/gi;let m;
  while((m=re.exec(src))){
    const ys=[m[1],...(m[2]?m[2].split('/').filter(Boolean):[])];
    for(const y of ys){
      if(y==='26')continue;
      let k=(m[3]||'').toLowerCase();
      if(y==='25')k='practice';
      out.add('F'+y+' '+(k==='midterm'?'Midterm':k==='practice'?'Practice':'Final'));
    }
  }
  if(!out.size) out.add('Concept questions');
  return [...out];
}
function refs(s,opts){
  return s.replace(/(?:options? )?(?<![A-Za-z])\(([a-h])\)/g,(m,l)=>{const i=l.charCodeAt(0)-97;if(i>=opts.length)return m;
    const h=fmt(opts[i][0]),plain=h.replace(/<[^>]+>/g,'');return '“'+(plain.length>46?plain.slice(0,44)+'…':h)+'”'});
}
function B(t,src,stem,ans,opts,note){
  const deep=t.endsWith('*');t=t.replace('*','');
  const a='abcdefgh'.indexOf(ans);
  BANK.push({id:hash(src+'|'+stem),t,deep,src,exams:examsOf(src),q:fmt(stem),ans:a,
    o:opts.map(([x,w])=>({x:fmt(x),w:refs(fmt(w||''),opts)})),note:refs(fmt(note||''),opts)});
}

window.safeStore = {get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}},remove(k){try{localStorage.removeItem(k)}catch{}}};
window.newSession=()=> 'hf-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
window.escapeHTML = t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.downloadText=(name,text,type='text/plain;charset=utf-8')=>{const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
window.csvCell=x=>{let s=String(x??'');if(/^[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
window.makeCSV=rows=>'\ufeff'+rows.map(r=>r.map(window.csvCell).join(',')).join('\r\n');
window.askAgent=async(messages,session,version='dev',externalSignal)=>{
 const C=window.CONFIG;const system=window.buildSystem(version);const keep=messages.slice(-Math.min(C.KEEP_TURNS*2-1,39));
 if(!keep.length||keep.at(-1).role!=='user')throw new Error('对话最后一条必须为用户问题');
 if(keep.some(m=>m.content.length>8000))throw new Error('单条消息不得超过 8000 字');
 const controller=new AbortController();let timedOut=false;
 const timeout=setTimeout(()=>{timedOut=true;controller.abort()},C.TIMEOUT_MS);
 const cancel=()=>controller.abort();if(externalSignal?.aborted)cancel();else externalSignal?.addEventListener('abort',cancel,{once:true});
 try{
 const res=await fetch(C.LAB+'/api/hw3/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({project:C.PROJECT,system,messages:keep,session,version,temperature:C.TEMPERATURE,max_tokens:C.MAX_TOKENS}),signal:controller.signal});
 let r;try{r=await res.json()}catch{throw new Error('服务器返回格式错误（HTTP '+res.status+'）')}
 if(!res.ok||!r.ok)throw new Error(r.msg||'请求失败（HTTP '+res.status+'）');
 if(typeof r.reply!=='string'||!r.reply.trim())throw new Error('服务器未返回有效回答');return r;
 }catch(e){if(e.name==='AbortError')throw new Error(timedOut?'等待超过 90 秒，连接已停止。服务端仍可能完成本次请求，请稍后重试。':'已停止等待；服务端仍可能完成请求。');if(e instanceof TypeError)throw new Error('连接模型服务失败，请检查网络后重试。');throw e}
 finally{clearTimeout(timeout);externalSignal?.removeEventListener('abort',cancel)}
};
window.labelLog=async(logId,label,note='')=>{
 const res=await fetch(CONFIG.LAB+'/api/hw3/label',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({project:CONFIG.PROJECT,log_id:logId,label,note}),signal:AbortSignal.timeout(20000)});
 let r;try{r=await res.json()}catch{throw new Error('标签服务返回格式错误')};if(!res.ok||r.ok===false)throw new Error(r.msg||'标签同步失败');return r;
};
/* Small, escaped block renderer. Only registered bibliography and tool IDs become controls. */
(()=>{
 'use strict';
 const esc=value=>window.escapeHTML(value);
 function inline(text,depth=0){
  if(depth>8)return esc(text);
  const token=/`[^`\n]+`|\*\*[^\n]+?\*\*|【LAB:[a-z]+】|【R\d{2}】/g;
  let html='',last=0;
  for(const match of String(text).matchAll(token)){
   html+=esc(text.slice(last,match.index)).replace(/\n/g,'<br>');const value=match[0];
   if(value.startsWith('`'))html+='<code>'+esc(value.slice(1,-1))+'</code>';
   else if(value.startsWith('**'))html+='<strong>'+inline(value.slice(2,-2),depth+1)+'</strong>';
   else if(value.startsWith('【LAB:'))html+=window.labInlineLink?.(value.slice(5,-1))||'';
   else {const id=value.slice(1,-1),ref=window.REFERENCES?.[id];html+=ref?'<button class="citation" data-ref="'+id+'" type="button">'+esc(ref.label)+' ↗</button>':'[参考文献未收录]'}
   last=match.index+value.length;
  }
  return html+esc(String(text).slice(last)).replace(/\n/g,'<br>');
 }
 function heading(line){
  const text=line.trim(),hash=text.match(/^(#{1,6})\s+(.+?)\s*#*$/);
  if(hash)return {level:hash[1].length<=3?3:4,text:hash[2]};
  const bold=text.match(/^\*\*(.+?)\*\*\s*[:：]?$/);
  if(bold&&bold[1].length<=90)return {level:3,text:bold[1]};
  if(/^(?:初步判断|人因分析|改进建议|设计建议|如何验证|验证方案|限制与出处|适用限制|参考文献|下一步)(?:[（(][^）)]*[）)])?\s*[:：]?$/.test(text))return {level:3,text:text.replace(/[:：]$/,'')};
  return null;
 }
 const item=line=>{const m=line.match(/^( *)(?:(\d+)[.)、]|([-+*]))\s+(.+)$/);return m?{indent:m[1].length,kind:m[2]?'ol':'ul',number:m[2]?Math.max(1,Math.min(999999,Number(m[2]))):null,text:m[4]}:null};
 const indent=line=>(line.match(/^ */)||[''])[0].length;
 const divider=line=>/^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
 const cells=line=>line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
 function blocks(lines,depth=0){
  if(depth>12)return '<p>'+inline(lines.join('\n'))+'</p>';
  let html='',i=0;
  function special(n){const line=lines[n]||'';return !line.trim()||heading(line)||item(line)||/^\s*```/.test(line)||/^\s*>/.test(line)||/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)||(line.includes('|')&&divider(lines[n+1]||''))}
  while(i<lines.length){
   const line=lines[i],trimmed=line.trim();if(!trimmed){i++;continue}
   if(/^```/.test(trimmed)){
    const code=[];i++;while(i<lines.length&&!/^\s*```/.test(lines[i]))code.push(lines[i++]);if(i<lines.length)i++;
    html+='<pre><code>'+esc(code.join('\n'))+'</code></pre>';continue;
   }
   const h=heading(line);if(h){html+='<h'+h.level+'>'+inline(h.text)+'</h'+h.level+'>';i++;continue}
   if(/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)){html+='<hr>';i++;continue}
   if(/^\s*>/.test(line)){const quote=[];while(i<lines.length&&/^\s*>/.test(lines[i]))quote.push(lines[i++].replace(/^\s*>\s?/,''));html+='<blockquote>'+blocks(quote,depth+1)+'</blockquote>';continue}
   if(line.includes('|')&&divider(lines[i+1]||'')){
    const heads=cells(line);i+=2;let rows='';while(i<lines.length&&lines[i].trim()&&lines[i].includes('|')){const row=cells(lines[i++]);rows+='<tr>'+heads.map((_,n)=>'<td>'+inline(row[n]||'')+'</td>').join('')+'</tr>'}
    html+='<div class="reply-table-wrap" role="region" aria-label="回答中的表格，可横向滚动" tabindex="0"><table><thead><tr>'+heads.map(x=>'<th scope="col">'+inline(x)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>';continue;
   }
   const first=item(line);
   if(first){
    const kind=first.kind,base=first.indent;let list='';
    while(i<lines.length){
     while(i<lines.length&&!lines[i].trim())i++;
     const current=item(lines[i]||'');if(!current||current.indent!==base||current.kind!==kind)break;
     const content=[current.text];i++;
     while(i<lines.length){
      if(!lines[i].trim()){
       let next=i;while(next<lines.length&&!lines[next].trim())next++;
       if(next===lines.length){i=next;break}
       const nextItem=item(lines[next]);
       if(indent(lines[next])<=base){i=next;break}
       content.push('');i=next;if(nextItem&&nextItem.indent<=base)break;continue;
      }
      const next=item(lines[i]);if(next&&next.indent<=base)break;
      if(heading(lines[i])&&indent(lines[i])<=base)break;
      content.push(lines[i].slice(Math.min(indent(lines[i]),base+2)));i++;
     }
     list+='<li'+(kind==='ol'?' value="'+current.number+'"':'')+'>'+blocks(content,depth+1)+'</li>';
    }
    html+='<'+kind+' class="reply-list"'+(kind==='ol'?' start="'+first.number+'"':'')+'>'+list+'</'+kind+'>';continue;
   }
   const paragraph=[line.trim()];i++;while(i<lines.length&&!special(i))paragraph.push(lines[i++].trim());html+='<p>'+inline(paragraph.join('\n'))+'</p>';
  }
  return html;
 }
 window.renderReply=text=>'<div class="reply-content">'+blocks(String(text??'').replace(/\r\n?/g,'\n').replace(/\t/g,'    ').split('\n'))+'</div>';
})();

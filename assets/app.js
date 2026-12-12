/* Google AI Income Handbook — no external dependencies, no telemetry, no API keys. */
(()=>{'use strict';
const d=window.GOOGLE_AI_HANDBOOK;
if(!d){document.body.insertAdjacentHTML('afterbegin','<p role="alert">教程数据加载失败，请刷新页面或阅读 Markdown 完整版。</p>');return;}
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const esc=(s)=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let toastTimer;const toast=(t)=>{const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),2800)};
const copy=async(t)=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t)}else{const el=document.createElement('textarea');el.value=t;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();if(!document.execCommand('copy'))throw Error('fail');el.remove()}toast('已复制到剪贴板')}catch(_){toast('复制未成功；请手动复制文字')}};
const download=(name,text,mime='text/plain;charset=utf-8')=>{const blob=new Blob([text],{type:mime});const a=document.createElement('a');const u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$$('.copy-wx').forEach(b=>b.addEventListener('click',()=>copy('AIPMAndy')));
let routeFilter='all';function showRoutes(){const list=d.routes.filter(r=>routeFilter==='all'||r.category===routeFilter);$('#route-grid').innerHTML=list.map(r=>`<article class="route-card"><div class="route-card-top"><span class="route-num">${esc(r.number)} / 08</span><span class="route-icon">${esc(r.icon)}</span></div><h3>${esc(r.name)}</h3><p><b>适合：</b>${esc(r.buyers)}</p><p><b>交付：</b>${esc(r.deliverable)}</p><div class="route-meta"><div><small>难度</small><b>${esc(r.difficulty)}</b></div><div><small>样稿周期</small><b>${esc(r.turnaround)}</b></div><div><small>主要工具</small><b>${esc(r.tools)}</b></div><div><small>交付风险</small><b>${esc(r.risk)}</b></div></div><button type="button" class="route-cta" data-route="${esc(r.id)}">查看怎么做 ↗</button></article>`).join('');$$('[data-route]').forEach(b=>b.addEventListener('click',()=>{const i=d.routes.findIndex(x=>x.id===b.dataset.route);const ix={research:5,local:6,video:7,microapp:8,workflow:9,training:10,global:11,youtube:12};if(i>=0){openChapter(ix[d.routes[i].id]);$('#lessons').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}))}
$$('.chip').forEach(b=>b.addEventListener('click',()=>{routeFilter=b.dataset.filter;$$('.chip').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});showRoutes()}));showRoutes();
$('#recommend').addEventListener('click',()=>{const s=$('#skill').value,h=Number($('#hours').value),b=$('#buyers').value;let ranked=d.routes.map(x=>({r:x,v:x.score+(x.category===s?5:0)+(h<7&&x.difficulty==='低'?3:0)+(h<7&&x.difficulty==='高'?-4:0)+(b==='yes'&&x.category==='business'?3:0)+(b==='no'&&x.category==='business'?-2:0)+(h>=12&&x.category==='technical'?2:0)-(x.paid?1:0)})).sort((a,b)=>b.v-a.v);let r=ranked[0].r;$('#recommend-result').innerHTML=`<strong>建议先验证：${esc(r.name)}</strong><br>目标买家：${esc(r.buyers)}<br>最小样稿：${esc(r.start)}<br><small>这是基于约束的启发式建议，并非收益预测。</small>`;toast('已生成优先建议');});
function chapterSearchHelp(){
  const box=document.createElement('div');
  box.className='search-help';
  const message=document.createElement('span');
  message.setAttribute('role','status');
  const button=document.createElement('button');
  button.type='button';
  button.dataset.resetSearch='';
  for(const [lang,name,text,label] of [["zh-CN", "cn", "没有匹配的章节，试试“视频”。", "清空搜索"], ["en", "en", "No chapters found. Try 视频 for video.", "Clear search"]]){
    for(const [node,value] of [[message,text],[button,label]]){
      const span=document.createElement('span');
      span.className=name;
      span.lang=lang;
      span.textContent=value;
      node.append(span);
    }
  }
  box.append(message,button);
  return box;
}
let current=0;const chapterList=$('#chapter-list');const reader=$('#chapter-article');function showChapterList(query=''){let needle=query.trim().toLowerCase();chapterList.innerHTML=d.chapters.map((c,i)=>({...c,i})).filter(c=>!needle||[c.title,c.lead,c.output,c.phase,c.steps.join(' ')].join(' ').toLowerCase().includes(needle)).map(c=>`<button type="button" class="lesson-button ${c.i===current?'active':''}" data-ch="${c.i}"><span>${esc(c.id)}</span>${esc(c.title)}</button>`).join('');if(!chapterList.children.length)chapterList.append(chapterSearchHelp());$$('[data-ch]').forEach(b=>b.addEventListener('click',()=>openChapter(+b.dataset.ch)))}
function openChapter(i){current=Math.max(0,Math.min(i,d.chapters.length-1));const c=d.chapters[current];reader.innerHTML=`<div class="chapter-breadcrumb">CHAPTER ${esc(c.id)} · ${esc(c.phase)}</div><h3>${esc(c.title)}</h3><p class="lesson-lead">${esc(c.lead)}</p>${c.tools?`<div class="lesson-extra"><b>需要的工具：</b>${esc(c.tools)}</div>`:''}<h4>照着做 · ${c.steps.length} 个步骤</h4><ol class="lesson-steps">${c.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><div class="lesson-output"><b>完成后应得到：</b>${esc(c.output)}</div><div class="lesson-risk"><b>风险红线：</b>${esc(c.redline)}</div>${c.example?`<div class="lesson-extra"><b>明确标记为虚构的示范：</b>${esc(c.example)}</div>`:''}${c.check?`<div class="lesson-extra"><b>验收：</b>${esc(c.check)}</div>`:''}<div class="chapter-nav"><button id="prev-ch" ${current===0?'disabled':''}>← 上一章</button><button id="next-ch" ${current===d.chapters.length-1?'disabled':''}>下一章 →</button></div>`;$('#prev-ch').addEventListener('click',()=>openChapter(current-1));$('#next-ch').addEventListener('click',()=>openChapter(current+1));showChapterList($('#chapter-search').value);}
$('#chapter-search').addEventListener('input',e=>showChapterList(e.target.value));openChapter(0);
function showPrompts(){const f=$('#prompt-filter').value;$('#prompt-grid').innerHTML=d.prompts.filter(p=>f==='all'||f===p.category).map(p=>`<article class="prompt-card"><div class="prompt-head"><span class="prompt-cat">${esc(p.category)}</span><small>#${String(p.id).padStart(2,'0')}</small></div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p><div class="prompt-actions"><button type="button" class="copy-prompt" data-id="${p.id}">复制 Prompt ↗</button><button type="button" class="toggle-prompt">展开全文 ↓</button></div></article>`).join('');$$('.copy-prompt').forEach(b=>b.addEventListener('click',()=>copy(d.prompts.find(x=>x.id===Number(b.dataset.id)).body)));$$('.toggle-prompt').forEach(b=>b.addEventListener('click',()=>{let c=b.closest('.prompt-card');c.classList.toggle('open');b.textContent=c.classList.contains('open')?'收起 ↑':'展开全文 ↓'}))}$('#prompt-filter').addEventListener('change',showPrompts);showPrompts();
const currencyIds=new Set(['received','refund','tools-cost','other-cost','target','ticket']);
const exampleValues={received:'1500',refund:'0','tools-cost':'60','other-cost':'40','sales-hours':'3','work-hours':'9',target:'100000',ticket:'5000','hours-per-order':'12','monthly-hours':'160'};
const val=(id)=>{
  const raw=$('#'+id).value.trim();
  if(!raw)return NaN; // Unknown is never the same as zero.
  if(currencyIds.has(id)&&!/^(?:0|[1-9]\d*)(?:\.\d{1,2})?$/.test(raw))return NaN;
  const x=Number(raw);
  if(!Number.isFinite(x)||x<0)return NaN;
  if(currencyIds.has(id)&&!Number.isSafeInteger(Math.round(x*100)))return NaN;
  return x;
};
const money=(x)=>Number.isFinite(x)?'¥'+x.toLocaleString('zh-CN',{maximumFractionDigits:2,minimumFractionDigits:0}):'请补齐输入';
function calc(){
  const recv=val('received'),refund=val('refund'),tool=val('tools-cost'),other=val('other-cost'),sales=val('sales-hours'),work=val('work-hours');
  const ready=[recv,refund,tool,other].every(Number.isFinite);
  const cents=ready?Math.round(recv*100)-Math.round(refund*100)-Math.round(tool*100)-Math.round(other*100):NaN;
  const v=Number.isSafeInteger(cents)?cents/100:NaN;
  $('#contribution').textContent=money(v);
  $('#hourly').textContent=Number.isFinite(v)&&Number.isFinite(sales)&&Number.isFinite(work)&&sales+work>0?money(v/(sales+work)):'请补齐有效工时';
  const target=val('target'),ticket=val('ticket'),hpo=val('hours-per-order'),monthly=val('monthly-hours');
  const complete=[target,ticket,hpo,monthly].every(Number.isFinite);
  const need=complete&&ticket>0?Math.ceil(Math.round(target*100)/Math.round(ticket*100)):NaN;
  const capacity=complete&&hpo>0?Math.floor(monthly/hpo):NaN;
  $('#need-orders').textContent=Number.isFinite(need)?need+' 单':'请补齐输入';
  $('#capacity').textContent=Number.isFinite(capacity)?capacity+' 单':'请补齐输入';
  $('#capacity-message').textContent=!complete?'请填写全部假设。未知数字请留空，不会被当成 0。':ticket<=0||hpo<=0?'每单实收和工时必须大于 0。':need<=capacity?'按假设产能可以覆盖收款目标，但没有保证获得订单。':'按假设工时，当前产能不足；先验证定价、交付方式和真实获客。';
}
const calcInputs=Array.from(document.querySelectorAll('.calc-fields input'));
let userEdited=false;
let lastClearedValues=null;
calcInputs.forEach(e=>e.addEventListener('input',()=>{
  userEdited=true; lastClearedValues=null; $('#undo-clear').hidden=true;
  $('#clear-example').textContent='清空当前输入';
  calc();$('#calc-mode').textContent='自定义输入 · 请确保每项数字可核验；未知成本留空，不当作 0。';
}));
$('#clear-example').addEventListener('click',()=>{
  if(userEdited&&!window.confirm('将清空本页已经填写的所有数字。确认吗？清空后可立即撤销。'))return;
  lastClearedValues=Object.fromEntries(calcInputs.map(el=>[el.id,el.value]));
  calcInputs.forEach(el=>{el.value='';});
  $('#clear-example').hidden=true;$('#restore-example').hidden=false;$('#undo-clear').hidden=false;
  $('#calc-mode').textContent='已清空输入 · 可立即撤销，或填写真实数字；未填写不计算。';
  userEdited=false;calc();$('#received').focus({preventScroll:true});
});
$('#undo-clear').addEventListener('click',()=>{
  if(!lastClearedValues)return;
  for(const [id,value] of Object.entries(lastClearedValues))$('#'+id).value=value;
  lastClearedValues=null;$('#undo-clear').hidden=true;$('#clear-example').hidden=false;$('#restore-example').hidden=true;
  $('#clear-example').textContent='清空当前输入';
  $('#calc-mode').textContent='已撤销清空 · 数据恢复到上一步；请继续复核数字。';
  userEdited=true;calc();$('#received').focus({preventScroll:true});
});
$('#restore-example').addEventListener('click',()=>{
  if(calcInputs.some(el=>el.value.trim())&&!window.confirm('恢复示例会覆盖当前填写的数字，确定继续吗？'))return;
  for(const [id,value] of Object.entries(exampleValues))$('#'+id).value=value;
  userEdited=false;lastClearedValues=null;
  $('#undo-clear').hidden=true;$('#restore-example').hidden=true;$('#clear-example').hidden=false;
  $('#clear-example').textContent='清空示例，填写真实数据';
  $('#calc-mode').textContent='当前是虚构教学演示值，不是真实订单与经营结果。';
  calc();toast('已恢复虚构教学示例。');
});
calc();
const storageKey='andy-google-ai-income-v1';let done=new Set();try{const a=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(a))done=new Set(a.filter(n=>Number.isInteger(n)&&n>=1&&n<=30))}catch(_){toast('本地进度读取不可用，仍可使用导出备份')};function persist(){try{localStorage.setItem(storageKey,JSON.stringify([...done].sort((a,b)=>a-b)))}catch(_){toast('本地存储不可用，请导出 JSON 备份')}};
function showPlan(){const grouped=new Map();d.plan.forEach(x=>{if(!grouped.has(x.phase))grouped.set(x.phase,[]);grouped.get(x.phase).push(x)});$('#plan-grid').innerHTML=d.plan.map(x=>`<label class="day-card"><span class="day-label">DAY ${String(x.day).padStart(2,'0')}</span><input type="checkbox" data-day="${x.day}" aria-label="完成第${x.day}天任务" ${done.has(x.day)?'checked':''}/><div class="day-phase">${esc(x.phase)}</div><div class="day-action">${esc(x.action)}</div><div class="day-proof">证据：${esc(x.proof)}</div></label>`).join('');$$('[data-day]').forEach(el=>el.addEventListener('change',()=>{let n=+el.dataset.day;if(el.checked)done.add(n);else done.delete(n);persist();updateProgress()}));updateProgress()};function updateProgress(){const c=done.size;$('#progress-count').textContent=c+' / 30 天';$('#progress-percent').textContent=Math.round(c/30*100)+'%';$('#progress-bar').style.width=c/30*100+'%'}showPlan();
$('#export-progress').addEventListener('click',()=>download('google-ai-income-progress.json',JSON.stringify({project:'google-ai-income-handbook',version:1,completed:[...done].sort((a,b)=>a-b),exportedAt:new Date().toISOString()},null,2),'application/json;charset=utf-8'));$('#import-progress').addEventListener('click',()=>$('#progress-file').click());$('#progress-file').addEventListener('change',async(e)=>{const f=e.target.files?.[0];if(!f)return;if(f.size>50000){toast('备份过大，已拒绝');return}try{const v=JSON.parse(await f.text());if(v.project!=='google-ai-income-handbook'||!Array.isArray(v.completed)||v.completed.some(x=>!Number.isInteger(x)||x<1||x>30))throw Error('invalid');done=new Set(v.completed);persist();showPlan();toast('进度恢复成功')}catch(_){toast('JSON 备份格式错误，未修改现有进度')}e.target.value=''});$('#reset-progress').addEventListener('click',()=>{if(window.confirm('确定清空本机 30 天完成记录吗？')){done.clear();persist();showPlan();toast('本机进度已重置')}});
$('#download-brief').addEventListener('click',()=>{const fields=[['目标买家',$('#brief-buyer').value.trim()],['业务痛点',$('#brief-problem').value.trim()],['48 小时交付',$('#brief-delivery').value.trim()],['验收标准',$('#brief-check').value.trim()]];if(fields.some(x=>!x[1])){toast('请先填写全部四项');return}const t=['Google AI 可交付服务说明（草稿）','制作：AI 酋长 Andy 的免费工具 | '+new Date().toLocaleDateString('zh-CN'),'','以下为使用者填写内容，尚未获得客户确认：',...fields.map(x=>'【'+x[0]+'】\n'+x[1]+'\n'),'【商定前待补充】','交付时间/资料授权/修改次数/报价及付款/保密条款/退款与异常处理均须双方书面确认。','','声明：仅为经营沟通草稿，非正式合同，不保证收入。'].join('\n');download('google-ai-first-offer.txt',t);toast('服务说明已生成')});
$('#sources-grid').innerHTML=d.sources.map((s,i)=>`<a class="source-card" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><small>OFFICIAL REF · ${String(i+1).padStart(2,'0')} ↗</small><b>${esc(s.title)}</b><p>${esc(s.note)}</p></a>`).join('');
$('#print-book').addEventListener('click',()=>{const w=window.open('print.html','_blank','noopener');if(!w)toast('请允许新窗口或直接访问 print.html 页面')});
})();

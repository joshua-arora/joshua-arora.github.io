const lab=document.querySelector('#lab');
if(lab){
const tick=()=>document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';
tick();setInterval(tick,30000);
const people=[
['Priya Rao','Vehicle Validation Lead','Orchid Mobility','I lead vehicle validation for a new platform. We’re onboarding graduate engineers and teaching them how to trace missing camera frames using Ethernet captures and HIL tests.','Graduate mentoring, vehicle validation','Automotive Ethernet, HIL testing','Independent diagnosis of missing camera frames','your team is onboarding graduates into vehicle validation',['Automotive Ethernet','HIL Testing']],
['Daniel Roy','Head of Learning','Lakeview Systems','I coordinate graduate onboarding across software teams. This quarter our mentors are reviewing how new hires use Python and SQL to investigate data quality issues.','Graduate onboarding, skills assessment','Python, SQL','Applying data checks to real project tasks','your mentors are reviewing how new hires investigate data quality issues',['SQL for Analytics','Python for Data Analysis']],
['Riya Sen','Manufacturing Manager','Valley Works','I run quality reviews across two production lines. Our shift leads use Six Sigma methods to investigate repeat defects and are exploring digital twins to test process changes.','Quality reviews, defect prevention','Six Sigma, digital twins','Testing hypotheses before changing the line','your shift leads are investigating recurring defects across two lines',['Six Sigma Problem Solving','Digital Twins']]
];
const catalogue={
'Automotive Ethernet':['Ethernet','compare two packet captures and locate where a camera stream drops out'],
'HIL Testing':['HIL','reproduce a sensor fault on a simulated test bench'],
'SQL for Analytics':['SQL','find duplicate orders with a grouped query'],
'Python for Data Analysis':['Python','flag inconsistent records in a sample dataset'],
'Six Sigma Problem Solving':['Six Sigma','separate possible causes of a recurring defect using process data'],
'Digital Twins':['digital twins','test a proposed line change in a virtual model']};
const labels=['Research Notes','Professional Interests','Technical Intelligence','Potential Capability Needs','Email Personalisation Angle','Suggested Programs','Last Research Date'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=id=>document.getElementById(id);
let i=0,stage=0,person,fields,mode,course,subject,body,changed,profile,confirmed;
const address=()=>person[0].split(' ')[0].toLowerCase()+'@example.org';
const button=(id,text,style='go')=>'<button type="button" class="'+style+'" id="'+id+'">'+text+'</button>';
const card=(s)=>'<div class="box"><div class="pad">'+s+'</div></div>';
const opt=(items,val)=>items.map(x=>'<option '+(x===val?'selected':'')+'>'+esc(x)+'</option>').join('');
const read=(id,label,value,rows=0)=>'<label for="'+id+'">'+label+'</label>'+(rows?'<textarea id="'+id+'" rows="'+rows+'">'+esc(value)+'</textarea>':'<input id="'+id+'" value="'+esc(value)+'">');
const err='<div class="err" id="err" role="alert"></div>';
function reset(){person=people[i];fields=null;mode='Gemini · simulated';course=person[8][0];changed=false;profile=person[3];confirmed=false;stage=0}
function compose(){
 subject=course+' exercise for '+person[2];
 body='Hi '+person[0].split(' ')[0]+',\n\nI noticed '+fields[4].replace(/[. ]+$/,'')+'.\n\nIn our '+course+' programme, participants '+catalogue[course][1]+'. Would it be useful if I shared the exercise for your team to review?\n\nRegards,\nJoshua Ayush Arora';
}
function draw(scroll=true){
 const [name,role,co,bio,interest,tech,need,angle,programs]=person;
 const identity='<b>'+name+'</b><p>'+role+' · '+co+'</p>';
 const header='<div class="pair brand">PROPUPIL <span class="tag">'+(stage<3?'Prospect Intelligence':'Email Studio')+'</span></div>';
 const plugin=s=>'<div class="box">'+header+'<div class="pad">'+s+err+'</div></div>';
 let left='',right='';
 const sample='<div class="box"><div class="stripe"></div><div class="pad"><div class="avatar">'+name.split(' ').map(x=>x[0]).join('')+'</div><div class="cap">Sample LinkedIn profile</div><h3>'+name+'</h3>'+role+' · '+co+'<div class="sep"></div><b>About</b><p>'+bio+'</p>'+tech.split(', ').map(x=>'<span class="tag">'+x+'</span>').join('')+'</div></div>';
 const message='<div class="box"><div class="letter">PROPUPIL</div><div class="pad"><div class="cap">'+(stage===5?'Gmail drafts · simulated':'HTML email preview')+'</div><p>To &nbsp; '+address()+'</p><b id="line">'+esc(subject)+'</b><div class="sep"></div><div class="mail" id="copy">'+esc(body)+'</div></div></div>';
 if(stage===0){
 left=sample;
 right=plugin('<div class="cap">01 / Existing HubSpot contacts</div><h3>Find a contact</h3><label for="who">Try a profile</label><select id="who">'+opt(people.map(x=>x[0]+' · '+x[2]),name+' · '+co)+'</select>'+read('lookup','HubSpot email or record ID',address())+button('find','Find contact →')+'<div class="tip">Only existing contacts can be updated. Try the sample email or record ID '+(1201+i)+'.</div>');
 }else if(stage===1){
 left=sample;
 right=plugin('<div class="stamp">✓ HubSpot contact found · '+(1201+i)+'</div><h3>Capture research</h3><p>In the extension I paste selected profile text. Here, use the fictional profile provided.</p>'+button('paste','Insert sample profile ↓','link')+'<textarea readonly id="source" rows="4" aria-label="Sample profile text" placeholder="Insert the profile above"></textarea><label for="method">Analysis method</label><select id="method">'+opt(['Gemini · simulated','JavaScript · keyword fallback'],mode)+'</select><p id="help">Review a prepared example of the AI output.</p>'+button('parse','Analyse profile →'));
 }else if(stage===2){
 left=card('<div class="cap">Source profile</div>'+identity+'<p>'+bio+'</p><div class="sep"></div><b>'+mode+'</b><p>'+(mode.startsWith('Java')?'The local scorer found '+programs.map(x=>catalogue[x][0]).join(' and ')+'. It suggests courses only. Fill in the personalisation angle yourself.':'These example fields distinguish facts from potential needs. Edit the angle to change the opening line of your email.')+'</p>'+button('again','← Change analysis method','link'));
 right=plugin('<h3>Review seven properties</h3><p>Check the record before saving it to the simulated CRM.</p>'+labels.map((x,k)=>k===5?'<label for="f5">'+x+' · select a recommendation</label><select id="f5">'+opt(programs,fields[5])+'</select>':k===6?'<label for="f6">'+x+'</label><input id="f6" type="date" value="'+esc(fields[k])+'">':read('f'+k,x+(k===4?' · required':''),fields[k],k===0||k===4?3:0)).join('')+button('approve','Confirm and update HubSpot →'));
 }else if(stage===3){
 left=card('<div class="stamp">✓ Seven properties reviewed</div>'+identity+labels.map((x,k)=>'<div class="cap" style="margin-top:14px">'+x+'</div>'+esc(fields[k]||'—')).join(''));
 right=plugin('<div class="cap">Approved catalogue · demo</div><h3>Choose a programme</h3><p>Use the recommendation or pick a different exercise.</p><label for="course">Suggested programmes</label><select id="course">'+opt(programs,course)+'</select><div id="match" class="tip">Participants '+catalogue[course][1]+'.</div>'+button('write','Generate email →')+button('edit','← Edit research','link'));
 }else if(stage===4){
 left=message;
 right=plugin('<h3>Review your email</h3><p>'+esc(course)+' · Introduction template</p>'+read('subject','Subject',subject)+read('body','Message',body,9)+button('export','Export to Gmail drafts →')+'<div class="pair">'+button('back','← Programme','link')+button('test','Simulate CRM change','link')+'</div><div id="hold" role="status"></div>');
 }else{
 left=message;
 right=plugin('<div class="stamp">✓ Draft created in the simulation</div><h3>Ready for human review</h3><p>The real workflow stops in Gmail Drafts. No message has been sent.</p><div class="tip">✓ Contact and research reviewed<br>✓ Programme selected<br>✓ Current record checked<br>✓ Draft prepared for '+name+'</div>'+button('new','Try another contact →'));
 }
 lab.innerHTML='<div class="bar"><b>Sales workspace</b><span>LOCAL SIMULATION</span>'+button('restart','↻ Restart','')+'</div><div class="rail">'+['Contact','Capture','Review','Match','Email','Draft'].map((x,k)=>'<div class="'+(k<stage?'done':k===stage?'active':'')+'" '+(k===stage?'aria-current="step"':'')+'>'+(k<stage?'✓ ':k+1+' ')+x+'</div>').join('')+'</div><div class="panes '+(stage>0&&stage<5?'editing':'')+'">'+left+right+'</div>';
 const on=(id,fn,event='click')=>{if($(id))$(id).addEventListener(event,fn)};
 const go=n=>{stage=n;draw()};
 const fail=x=>$('err').textContent=x;
 on('restart',()=>{reset();draw()});
 on('who',()=>{i=$('who').selectedIndex;reset();draw(false);$('who').focus()},'change');
 on('find',()=>{let key=$('lookup').value.trim().toLowerCase();let idx=people.findIndex((x,k)=>[String(1201+k),x[0].split(' ')[0].toLowerCase()+'@example.org'].includes(key));if(idx<0)return fail('No match. Use one of the three sample records.');i=idx;reset();go(1)});
 on('paste',()=>{$('source').value=profile;fail('')});
 on('method',()=>{mode=$('method').value;$('help').textContent=mode.startsWith('Java')?'Match keywords locally without using API credits.':'Review a prepared example of the AI output.'},'change');
 on('parse',()=>{
 if(!$('source').value)return fail('Insert the sample profile first.');
 const fallback=mode.startsWith('Java');
 const matches=Object.keys(catalogue).filter(k=>profile.toLowerCase().includes(catalogue[k][0].toLowerCase()));
 fields=[profile,fallback?'':interest,fallback?'':tech,fallback?'':need,fallback?'':angle,fallback?matches[0]:programs[0],new Date().toISOString().slice(0,10)];go(2)});
 on('again',()=>go(1));
 on('approve',()=>{fields=labels.map((_,k)=>$('f'+k).value.trim());if(!fields[4]||!fields[6])return fail('Add a personalisation angle and research date before approval.');course=fields[5];confirmed=true;go(3)});
 on('course',()=>{course=$('course').value;$('match').textContent='Participants '+catalogue[course][1]+'.'},'change');
 on('edit',()=>go(2));
 on('write',()=>{compose();changed=false;go(4)});
 on('subject',()=>{$('line').textContent=subject=$('subject').value},'input');
 on('body',()=>{$('copy').textContent=body=$('body').value},'input');
 on('back',()=>go(3));
 on('test',()=>{changed=true;$('hold').innerHTML='<div class="tip">The CRM title changed to “Director”. Try exporting to see the review check.</div>'});
 on('export',()=>{
 if(!confirmed||!subject.trim()||!body.trim())return fail('Complete the subject and message.');
 if(changed){$('hold').innerHTML='<div class="tip">Export paused. The contact title changed from '+role+' to Director. Your edits are preserved. Review the email before continuing.'+button('refresh','I reviewed the new title')+'</div>';on('refresh',()=>{changed=false;$('hold').textContent='Updated title reviewed. You can now export the draft.'});return}
 go(5)});
 on('new',()=>{i=(i+1)%people.length;reset();draw()});
 if(scroll){lab.focus({preventScroll:true});lab.scrollIntoView({behavior:'instant'})}
}
reset();draw(false);
}

// Read-only engineering notes for the simulated browser extension.
if(lab){
 const notes=[
 ['Lookup','The extension looks up an existing HubSpot contact by email or record ID. No match means no write.',{lookup:'priya@example.org',action:'read existing contact'}],
 ['Extract','The real extension accepts selected text. The online demo uses prepared AI responses or matches keywords locally.',{input:'vehicle validation, Ethernet',fallback:'Automotive Ethernet'}],
 ['Review','Production checks which properties are selected and compares the latest CRM timestamp with the original lookup. This demo uses editable sample fields.',{selected:['Technical Intelligence'],value:'Automotive Ethernet',onConflict:'review'}],
 ['Match','The catalogue adviser returns programme candidates. The verification step checks the course against the tool results before rendering.',{course:'Automotive Ethernet',source:'sample catalogue'}],
 ['Validate','Try Simulate CRM change, then export. The real workflow also checks existing drafts and reservation ownership. This demo tests the role-change check.',{changedTitle:true,action:'hold for review'}],
 ['Draft','The workflow records the outcome after draft creation. In the demo, the record stays in memory and never reaches Gmail.',{result:'DRAFT',sent:false}]
 ];
 const box=document.createElement('details');box.className='engineering';lab.before(box);
 box.innerHTML='<summary>Engineering view</summary><b></b><p></p><label>Illustrative example · fixed sample data</label><pre></pre>';
 function explain(){const active=lab.querySelector('[aria-current="step"]');if(!active)return;
 const [label,info,example]=notes[Number(active.textContent[0])-1];box.querySelector('b').textContent=label;box.querySelector('p').textContent=info;box.querySelector('pre').textContent=JSON.stringify(example,null,2)}
 function place(){lab.querySelector('.rail').after(box);explain()}
 const observer=new MutationObserver(()=>{if(!lab.contains(box))place()});observer.observe(lab,{childList:true});place();
}

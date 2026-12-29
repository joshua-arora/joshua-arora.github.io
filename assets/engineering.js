const el=id=>document.getElementById(id);
if(el('rank')){
 const update=()=>{el('decision').textContent=['Eligible · '+(600-100*el('rank').selectedIndex)+' priority points. Seniority breaks ties.','Hold until the retry date.','Excluded from the call list.','Skip the lower-ranked duplicate.'][el('state').selectedIndex]};
 el('state').onchange=el('rank').onchange=update;update()
}


if(el('points')){
 function route(){
  const n=Number(el('points').value), pass=n>=7, send=n>7;
  el('choice').hidden=!send;
  const status=['Waiting for the editor.','Approved. The workflow ends here.','Rejected. Return to the generator requested.'][el('reply').selectedIndex];
  el('route').textContent='Score '+n+'/10 · '+(pass?'Editorial pass':'Below editorial threshold')+' · '+(send?'Google Docs → Gmail. '+status:(pass?'Threshold mismatch. ':'')+'Return to the generator requested. No approval email.');
 }
 el('points').onchange=el('reply').onchange=route;route();
}

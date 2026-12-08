(async function(){
 const stage=document.getElementById('stage');const nav=document.getElementById('nav');nav.hidden=true;
 const token=new URLSearchParams(location.hash.slice(1)).get('session');window.TRAINING_TOKEN=token;
 function message(title,description){stage.replaceChildren();const box=document.createElement('section');box.className='screen';const h=document.createElement('h1');h.className='h-xl';h.textContent=title;const p=document.createElement('p');p.className='intro-lead';p.textContent=description;box.append(h,p);stage.append(box);return box;}
 if(!token){const box=message('Préparons votre formation.','Utilise le lien de session partagé par ton formateur pour répondre au questionnaire de ton entreprise.');const a=document.createElement('a');a.href='admin/';a.className='btn btn-primary';a.textContent='Espace formateur';box.append(a);return;}
 message('Un instant…','Nous vérifions ta session de formation.');
 try{window.TRAINING_INVITATION=await trainingRequest('invitation',{token});window.AIM_FORM_SCHEMA=window.TRAINING_INVITATION.schema;window.TrainingRouting=await import('./routing.mjs');const script=document.createElement('script');script.src='js/app.js';document.body.append(script);}
 catch(e){const box=message('Session indisponible',e.message);const b=document.createElement('button');b.className='btn btn-primary';b.textContent='Réessayer';b.onclick=()=>location.reload();box.append(b);}
})();

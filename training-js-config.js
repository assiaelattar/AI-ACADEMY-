window.TRAINING_API = 'https://xynvbugjswyorcbapxqo.supabase.co/functions/v1/training-api';
window.trainingRequest = async function(action, data, bearer) {
 const response = await fetch(window.TRAINING_API, {method:'POST',headers:{'Content-Type':'application/json',...(bearer?{Authorization:'Bearer '+bearer}:{})},body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(25000)});
 const result=await response.json();
 if(!response.ok){ const e=new Error(result.error||'Le service est indisponible.');e.status=response.status;throw e; }
 return result;
};

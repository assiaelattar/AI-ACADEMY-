// Shared by the participant UI, admin preview and server validation.
export function visible(q, answers) {
 if(q.showIf && !Object.entries(q.showIf).every(([key, values])=>values.includes(answers[key]))) return false;
 return !q.skipIf || !Object.entries(q.skipIf).some(([key,value])=>Array.isArray(answers[key])?answers[key].includes(value):answers[key]===value);
}
export function resolveQuestion(q, answers) {
 const options=q.optionsByJob?.[answers.q1_poste] || q.optionsByDepartment?.[answers.department] || q.options;
 return options===q.options?q:{...q,options};
}
export function pruneAnswers(schema, answers) {
 for(const raw of schema.questions) {
  const q=resolveQuestion(raw,answers),v=answers[q.id];
  if(!visible(q,answers) || (q.options && v!==undefined && (Array.isArray(v)?v.some(x=>!q.options.includes(x)):!q.options.includes(v)))) {
   delete answers[q.id]; delete answers[q.id+'_autre']; delete answers[q.id+'_detail'];
  }
 }
 return answers;
}
export function profile(schema, answers) {
 const department=schema.departments?.find(d=>d.label===answers.department);
 const job=schema.jobs?.find(j=>j.label===answers.q1_poste && j.department===department?.id);
 return {department_id:department?.id||null,department_label:department?.label||null,job_id:job?.id||null,job_label:job?.label||answers.q1_poste||null,custom_job_title:answers.job_other||null};
}

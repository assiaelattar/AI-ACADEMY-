export const AIM_SESSION_ID='58d0bb2a-a175-4de0-9ae9-731ab4bde622';
export const MAKERLAB_WORKSPACE_ID='ff93a8c2-7d27-4337-973e-ff73d552d5d4';
export function resourcesFor(sessionId,workspaceId){
 if(sessionId!==AIM_SESSION_ID||workspaceId!==MAKERLAB_WORKSPACE_ID)return [];
 const base='/training/resources/aim-session-01/';
 return [
  {title:'The AI-Augmented Company',description:'Présentation de la séance · 180 min · Modes Présentation et Formateur · Hero 2D',path:base,kind:'PRÉSENTATION'},
  {title:'Fatimzahra MB',description:'Product & Innovation Studio · Cahier individuel et prompts',path:base+'cahiers/fatimzahra-mb/',kind:'CAHIER PARTICIPANT'},
  {title:'Mehdi',description:'Marketing & Sales Studio · Cahier individuel et prompts',path:base+'cahiers/mehdi/',kind:'CAHIER PARTICIPANT'},
  {title:'Fatima Zahra Dakkouni',description:'Learning & Knowledge Studio · Cahier individuel et prompts',path:base+'cahiers/fatima-zahra-dakkouni/',kind:'CAHIER PARTICIPANT'},
 ];
}

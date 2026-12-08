/* AIM Performance × IA — Réunion de cadrage
   Liste des questions. Pour modifier le questionnaire, éditez uniquement ce fichier.
   Types : text, textarea, single, multi, scale, missions, level (une ligne de grille) */
window.AIM_FORM_SCHEMA = {
  id: 'makerlab-cadrage-ia',
  version: 1,
  title: 'Réunion de cadrage IA',
  sections: [
    { id: 's1', title: 'Ton rôle', intro: 'Quelques questions pour comprendre ton quotidien dans l’équipe.' },
    { id: 's2', title: 'Usage actuel de l’IA', intro: 'Où en es-tu aujourd’hui avec les outils d’IA ? Il n’y a pas de mauvaise réponse.' },
    { id: 's3', title: 'Douleurs et opportunités', intro: 'Ce qui te prend du temps, et ce que l’IA pourrait t’enlever.' },
    { id: 's4', title: 'L’équipe et les pratiques', intro: 'Comment l’équipe partage, encadre et s’entraide autour de l’IA.' },
    { id: 's5', title: 'Données, outils et contraintes', intro: 'Les outils que vous utilisez et ce qui doit rester protégé.' },
    { id: 's6', title: 'Appétence et attentes', intro: 'Ton niveau de confort et ce que tu attends de cette collaboration.' },
    { id: 's7', title: 'IA agentique', intro: 'Agents, MCP, outils de code… Réponds franchement : c’est ce qui nous permet d’adapter la formation.' }
  ],
  questions: [
    /* ---------- Section 1 ---------- */
    { id: 'prenom', section: 's1', type: 'text', title: 'Pour commencer, quel est ton prénom ?', placeholder: 'Ton prénom', required: true },
    { id: 'q1_poste', section: 's1', num: 1, type: 'text', title: 'Quel est ton poste ?', placeholder: 'Ex. consultante RH, chargé de formation…', required: true },
    { id: 'q1_anciennete', section: 's1', num: 1, type: 'single', title: 'Depuis combien de temps es-tu dans l’équipe ?',
      options: ['Moins d’un an', '1 à 3 ans', '3 à 5 ans', 'Plus de 5 ans'] },
    { id: 'q2_missions', section: 's1', num: 2, type: 'missions', title: 'Quelles sont tes 3 missions principales au quotidien ?',
      hint: 'Quelques mots suffisent pour chacune.', count: 3, required: true },
    { id: 'q3_activite', section: 's1', num: 3, type: 'single', title: 'Travailles-tu surtout sur…',
      options: ['Des clients', 'De la production de contenu', 'De l’administratif / gestion', 'Un mélange des trois'] },

    /* ---------- Section 2 ---------- */
    { id: 'q4_outils', section: 's2', num: 4, type: 'multi', title: 'Utilises-tu des outils d’IA aujourd’hui ? Lesquels ?',
      hint: 'Coche tout ce qui s’applique.',
      options: ['ChatGPT', 'Claude', 'Copilot', 'Gemini', 'Mistral / Le Chat', 'Perplexity', 'Autre', 'Aucun pour l’instant'],
      exclusive: ['Aucun pour l’instant'], other: 'Autre' },
    { id: 'q5_taches', section: 's2', num: 5, type: 'multi', title: 'Pour quelles tâches précises les utilises-tu ?',
      hint: 'Coche tout ce qui s’applique.',
      options: ['Rédaction', 'Synthèse', 'Recherche', 'Analyse de données', 'Code', 'Visuels', 'Traduction', 'Emails et messages', 'Présentations', 'Autre'],
      other: 'Autre', skipIf: { q4_outils: 'Aucun pour l’instant' } },
    { id: 'q6_frequence', section: 's2', num: 6, type: 'single', title: 'À quelle fréquence utilises-tu l’IA ?',
      options: ['Jamais', 'De temps en temps', 'Chaque semaine', 'Chaque jour'] },
    { id: 'q7_exemple', section: 's2', num: 7, type: 'textarea', title: 'As-tu un exemple concret où l’IA t’a fait gagner beaucoup de temps ?',
      placeholder: 'Raconte en quelques lignes…', optional: true, skipIf: { q6_frequence: 'Jamais' } },
    { id: 'q8_abandon', section: 's2', num: 8, type: 'single', title: 'As-tu déjà essayé l’IA et abandonné ?',
      options: ['Oui', 'Non'], followUp: { when: 'Oui', label: 'Pourquoi ?', placeholder: 'Trop compliqué, résultats décevants, pas le temps…' } },

    /* ---------- Section 3 ---------- */
    { id: 'q9_repetitive', section: 's3', num: 9, type: 'textarea', title: 'Quelle tâche répétitive te prend le plus de temps chaque semaine ?', placeholder: 'Décris la tâche…', optional: true },
    { id: 'q10_demotive', section: 's3', num: 10, type: 'textarea', title: 'Quelle tâche te démotive ou fais-tu à contrecœur ?', placeholder: 'Décris la tâche, sans information confidentielle.', optional: true },
    { id: 'q11_pertes', section: 's3', num: 11, type: 'textarea', title: 'Où perds-tu le plus d’information ou de temps entre deux personnes ou deux outils ?', placeholder: 'Ex. relances par WhatsApp, fichiers Excel en double…', optional: true },
    { id: 'q12_assistant', section: 's3', num: 12, type: 'textarea', title: 'Si tu avais un assistant IA qui fait une seule chose pour toi, ce serait quoi ?', placeholder: 'Une seule chose…', optional: true },

    /* ---------- Section 4 ---------- */
    { id: 'q13_partage', section: 's4', num: 13, type: 'single', title: 'L’équipe partage-t-elle des prompts, des modèles ou des bonnes pratiques IA entre collègues ?',
      options: ['Oui, régulièrement', 'Parfois, de façon informelle', 'Non, jamais', 'Je ne sais pas'] },
    { id: 'q14_regle', section: 's4', num: 14, type: 'single', title: 'Existe-t-il une règle écrite sur l’usage de l’IA ?',
      hint: 'Données clients, confidentialité, outils autorisés…',
      options: ['Oui, une règle écrite', 'Des consignes orales seulement', 'Non, aucune règle', 'Je ne sais pas'] },
    { id: 'q15_referent', section: 's4', num: 15, type: 'text', title: 'Qui, dans l’équipe, est le plus à l’aise avec l’IA et pourrait aider les autres ?', placeholder: 'Un prénom, ou « moi » !', optional: true },

    /* ---------- Section 5 ---------- */
    { id: 'q16_outils_metier', section: 's5', num: 16, type: 'multi', title: 'Quels outils métier utilisez-vous au quotidien ?',
      hint: 'Coche tout ce qui s’applique.',
      options: ['Gmail / Google Workspace', 'Outlook / Microsoft 365', 'WhatsApp', 'Teams ou Slack', 'Google Drive', 'OneDrive / SharePoint', 'Excel / Google Sheets', 'Un CRM', 'Notion', 'Trello, Asana ou Monday', 'ERP / comptabilité', 'Canva', 'Autre'],
      other: 'Autre' },
    { id: 'q17_sensibles', section: 's5', num: 17, type: 'textarea', title: 'Quelles données sont sensibles et ne peuvent pas sortir de l’entreprise ?', placeholder: 'Indique uniquement des catégories de données, jamais leur contenu.', optional: true },
    { id: 'q18_langues', section: 's5', num: 18, type: 'multi', title: 'Dans quelles langues produisez-vous vos contenus ou utilisez-vous vos outils ?',
      hint: 'Coche tout ce qui s’applique.',
      options: ['Français', 'Anglais', 'Arabe', 'Darija', 'Autre'], other: 'Autre' },

    /* ---------- Section 6 ---------- */
    { id: 'q19_confort', section: 's6', num: 19, type: 'scale', title: 'Quel est ton niveau de confort avec l’IA aujourd’hui ?', min: 'Pas du tout à l’aise', max: 'Très à l’aise' },
    { id: 'q20_changement', section: 's6', num: 20, type: 'scale', title: 'À quel point serais-tu prêt·e à changer ta façon de travailler pour utiliser l’IA ?', min: 'Pas prêt·e', max: 'Tout à fait prêt·e' },
    { id: 'q21_succes', section: 's6', num: 21, type: 'textarea', title: 'Qu’est-ce qui te ferait dire, dans 3 mois, que la collaboration avec nous a été utile ?', placeholder: 'Dans 3 mois, je serai content·e si…', optional: true },

    /* ---------- Section 7 ---------- */
    { id: 'q22_agents', section: 's7', num: 22, type: 'level', lead: 'As-tu déjà entendu parler de…', term: 'Agents IA', scale: 'termes' },
    { id: 'q22_mcp', section: 's7', num: 22, type: 'level', lead: 'As-tu déjà entendu parler de…', term: 'MCP', sub: 'Model Context Protocol', scale: 'termes' },
    { id: 'q22_plugins', section: 's7', num: 22, type: 'level', lead: 'As-tu déjà entendu parler de…', term: 'Plugins', scale: 'termes' },
    { id: 'q22_skills', section: 's7', num: 22, type: 'level', lead: 'As-tu déjà entendu parler de…', term: 'Skills', scale: 'termes' },
    { id: 'q22_connecteurs', section: 's7', num: 22, type: 'level', lead: 'As-tu déjà entendu parler de…', term: 'Connecteurs', scale: 'termes' },
    { id: 'q23_claude_code', section: 's7', num: 23, type: 'level', lead: 'Connais-tu cet outil ?', term: 'Claude Code', scale: 'outils' },
    { id: 'q23_codex', section: 's7', num: 23, type: 'level', lead: 'Connais-tu cet outil ?', term: 'Codex', scale: 'outils' },
    { id: 'q23_antigravity', section: 's7', num: 23, type: 'level', lead: 'Connais-tu cet outil ?', term: 'Antigravity', scale: 'outils' },
    { id: 'q23_autre_code', section: 's7', num: 23, type: 'level', lead: 'Connais-tu ces outils ?', term: 'Cursor, Copilot', sub: 'ou un autre assistant de code', scale: 'outils' },
    { id: 'q24_difference', section: 's7', num: 24, type: 'textarea',
      title: 'Sais-tu expliquer la différence entre un chatbot, un agent et un outil de code ?',
      hint: 'Chatbot : ex. ChatGPT en discussion. Agent : agit seul sur plusieurs étapes. Outil de code : travaille dans des fichiers. Explique avec tes mots.',
      placeholder: 'Avec tes mots… (tu peux écrire « je ne sais pas »)', optional: true },
    { id: 'q25_cree', section: 's7', num: 25, type: 'multi', title: 'Qu’as-tu déjà créé avec l’IA ?', hint: 'Coche tout ce qui s’applique.',
      options: ['Des emails ou messages', 'Des documents (rapports, propositions, notes)', 'Des visuels ou du design', 'Des présentations ou des tableaux', 'Une application ou un site', 'Un outil ou script installé sur mon ordinateur (en local)', 'Une automatisation (Zapier, Make, n8n…)', 'Rien pour l’instant'],
      exclusive: ['Rien pour l’instant'] },
    { id: 'q26_niveau', section: 's7', num: 26, type: 'single', title: 'Où te situes-tu ?', hint: 'Choisis la phrase qui te correspond le mieux.',
      options: ['Je l’utilise pour des tâches simples, dans une fenêtre de discussion.', 'Je l’utilise pour des tâches complètes, avec des modèles ou des méthodes que j’ai définis.', 'Je construis des outils ou des automatisations qui tournent sans moi.', 'Je n’ai pas encore commencé.'] }
  ],
  levelScales: {
    termes: ['Jamais entendu', 'J’ai entendu', 'Je sais ce que c’est', 'Je l’utilise'],
    outils: ['Jamais entendu', 'J’ai entendu', 'Je l’ai testé', 'Je l’utilise au travail']
  }
};

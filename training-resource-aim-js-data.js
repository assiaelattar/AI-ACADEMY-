window.AIM_DATA = {
prompts: {
d1: {t: 'D1 · Rapid technology discovery', x: `Act as a pragmatic technology strategist and AI solutions consultant. Conduct a short audit of my professional workflow. Ask at most five concise questions, one at a time, covering my core tasks, current tools and subscriptions, where information is stored, friction and missing capabilities, and authorized access/integration constraints. Do not ask for passwords or confidential data. Then produce a concise inventory with tool, use, plan if known, limitation, integration status (verified/unknown/not available), and proposed next action: KEEP, OPTIMIZE, CONNECT, UPGRADE or BUILD. Separate observed facts from hypotheses. Prioritize existing tools and practical business outcomes. Do not claim integrations are available unless checked against official documentation and the actual account. End with one recommended practical experiment and one fallback. Communicate in French.`},
d2a: {t: 'D2 · Prompt A (sans contexte)', x: `Create a training offer for a business.`},
d2: {t: 'D2 · Context comparison (prompt B)', x: `Act as a B2B consulting and instructional design specialist. Using the provided fictional client brief, identify the confirmed needs, unanswered questions, and a preliminary three-part training offer. Return a one-page structured proposal with learning outcomes, activities, deliverables and validation steps. Do not invent prices, client facts or guaranteed outcomes. Clearly label assumptions. Ask only essential questions. Write in French. At the end, compare the proposal against the original brief and list the items requiring human verification.`},
d3: {t: 'D3 · Connected workspace demonstration', x: `Act as a commercial intelligence analyst. Use only the authorized demonstration documents or sample prospect CSV explicitly provided for this exercise. If an approved connector is actually available, retrieve only the specified demo folder or messages; otherwise ask for the fictional file. Identify follow-up opportunities based on the stated rules: review proposals without a response after 7 days, review waiting dossiers after 10 days, and plan the next action for confirmed clients. Produce a source-traceable table of priorities and three draft follow-ups. Do not send messages, change records, or access unrelated data. Flag incomplete data and explain your reasoning. Communicate in French.`},
d4: {t: 'D4 · Reusable expertise (skill)', x: `Act as a senior knowledge engineering and AI skill design specialist. Convert the following approved fictional consulting method into reusable instructions: clarify the client objective, identify missing information, develop a proposed methodology, create the requested deliverable, compare it to the source brief, and flag items requiring human approval. Define activation criteria, inputs, ordered steps, output format, constraints, two test cases and a final checklist. Produce a concise SKILL.md draft suitable for adaptation to the actual target environment. Do not claim that it is installed or activated unless the tool confirms it. Test the method on the fictional brief and explain what would require professional judgment. Technical instructions in English; client-facing sample output in French.`},
d5: {t: 'D5 · Collaborative live build', x: `Act as a pragmatic product designer and software engineer. We are running an AIM Performance workshop. Review the three participant artifacts provided in the current project: product concept, commercial creative/message, and learning or diagnostic activity. Consolidate them into one coherent user journey. Identify missing inputs and any contradictory claims. Build ONE small functional screen: either a short fictional AI readiness questionnaire with transparent scoring and local persistence, or a service landing page with an interactive diagnostic preview, according to the trainer's choice. Reuse the existing project and design system if appropriate; otherwise use an isolated demo folder. Use synthetic data only. Avoid paid services, external APIs, authentication changes and public deployment. Prioritize a complete testable flow over infrastructure. Verify that it runs and that the primary interaction works. Clearly distinguish live, simulated and prebuilt functionality. Return local launch instructions and limitations. If time or environment prevents a functional build, deliver the consolidated product brief instead. Do not build the full AIM business OS.`},
d6: {t: 'D6 · Close and plan next session', x: `Act as an AI adoption coach. Based only on the workshop's recorded tool inventory, capability gaps, participant artifacts, verified integration availability and observed difficulties, propose the next three learning priorities. Rank them by business value, feasibility, risk and learning effort. For each, specify a practical exercise, required tools, a fallback and measurable acceptance criteria. Identify what must be verified before the next session. Do not assume the company has no particular job role or tool unless confirmed. Communicate in French.`},
brief: {t: 'Mission partagée · brief fictif', x: `Mission partagée de l’atelier — fictive, pas une offre commerciale approuvée

AIM Performance explore un nouveau service : aider les PME marocaines à identifier et adopter des capacités IA utiles, de façon sûre et progressive. L’atelier simule la conception et le lancement de ce service. Les participants peuvent choisir une autre mission partagée pendant la phase de découverte si elle est plus pertinente, en gardant les trois rôles complémentaires.

Client fictif : Atlas Industries
PME industrielle fictive de 120 salariés. Elle souhaite améliorer la coordination interne, former ses managers à un usage pratique de l’IA et mieux organiser le suivi des actions. Le client veut une première proposition avant vendredi (date relative à l’exercice).

Inconnus — ne pas les inventer : budget, périmètre exact de la formation, participants, personne qui valide, droits d’accès, délais de mise en œuvre.
Le diagnostic proposé est pédagogique, pas une certification de maturité validée.

Trois contributions reliées
- Produit : ce que le client va vivre et ce que fait un écran.
- Marketing : pourquoi l’offre a de la valeur, avec un visuel et un message crédibles.
- Apprentissage / qualité : l’activité, les questions, les retours et les règles de validation.
- Formateur : consolide les trois productions en prototype local ou en brief d’implémentation.

Tout est fictif. Aucune publication, aucun message envoyé, aucune connexion à des données réelles, aucun engagement.`},
pFM: {t: 'Product & Innovation Studio · Fatimzahra MB', x: `Act as my AI Product Innovation Team, combining product strategy, market research, UX design and pragmatic software prototyping expertise. I lead development and programs at AIM Performance. Our shared fictional mission is to design an AI transformation offer for Moroccan SMEs, with a potential digital readiness assessment.

Use my actual approved tools and context from the technology audit. Do not assume access to a coding or design integration. Ask at most three essential questions, then help me define one valuable digital product concept. Identify the target user, problem, value proposition, and three essential features. Design a single user journey with inputs, actions, outputs and acceptance criteria. Produce one annotated wireframe using an available authorized design tool if possible; otherwise produce a clear text wireframe and a concise developer brief. Do not build an entire application or invent market evidence. Label assumptions, request approval for important decisions and distinguish concepts from functioning prototypes. Communicate in French; prepare the developer handoff in English.`},
pM: {t: 'Marketing & Sales Studio · Mehdi', x: `Act as my AI Marketing and Creative Studio, combining the capabilities of a B2B marketing strategist, art director, graphic designer, copywriter and community manager. I am the Operations Director at AIM Performance. We are preparing a fictional launch of an AI transformation consulting offer for Moroccan SMEs.

Use my approved tools identified during the technology audit. Ask at most three simple questions about the audience, offer and brand direction. Propose one creative concept and a short professional message with a clear call to action. Create ONE editable social media visual using an authorized design or image tool if available. If no such tool is accessible, provide a precise layout brief with headline, composition, typography direction and copy, and guide me through reproducing it in my existing design software. Prepare one French caption and one follow-up message. Keep the brand credible, avoid generic hype, and do not invent testimonials, performance figures or prices. Never publish or contact a prospect without approval. Explain each action in plain French and make the process repeatable.`},
pFZ: {t: 'Learning & Knowledge Studio · Fatima Zahra Dakkouni', x: `Act as my AI Learning and Consulting Studio, combining instructional design, learning experience design, knowledge engineering, e-learning development and quality assurance capabilities. I am a consultant and trainer specializing in quality, organization, HR and training engineering at AIM Performance.

For our fictional AI transformation offer, help me design a short interactive AI readiness activity for SME managers. Use my approved tools and validated professional methods; do not invent AIM's internal procedures or claim compliance with any standard. Ask at most three essential questions, then define one learning objective, a short scenario, three to five questions, transparent illustrative scoring or feedback rules, and a quality checklist. Produce an interactive prototype using an available authorized tool if feasible, otherwise create a complete screen specification that a development agent can implement. Ensure the questions, feedback and learning objective align. Distinguish a pedagogical exercise from a validated professional maturity assessment. Identify all conclusions requiring human validation. Communicate with me in French; write the technical handoff in English.`}
},
notes: {
top: [
 {h: 'Bloc', t: 'Screen 01 · 00:00 · Ouverture. Bloc 1 : 00:00 – 00:10.'},
 {h: 'Say', t: 'Ouvrez directement par une question, sans présentation biographique. « Ne vous contentez pas d’utiliser l’IA pour mieux faire votre travail. Utilisez-la pour faire ce que votre entreprise ne pouvait pas faire avant. »'},
 {h: 'Do', t: 'Montrez les trois piliers en une phrase chacun, puis passez à la question de l’écran 02.'},
 {h: 'Méthode', t: 'SHOW → EXPLAIN → BUILD TOGETHER → PERSONALIZE → SHARE. Jamais plus de quelques minutes de parole sans interaction.'}
],
roadmap: [
 {h: 'Usage', t: 'Vue d’ensemble pour le formateur. Pas besoin de la commenter longuement : 180 minutes, heure de fin ferme, pause de 10 minutes.'},
 {h: 'Règle de rattrapage', t: 'Si la découverte déborde : couper les détails MCP et le build en direct (garder une démo préparée ou un brief). Protéger les 35 minutes de pratique par rôle et la clôture. Si un connecteur ou un outil de code est indisponible : fichiers fictifs locaux et méthode manuelle. Ne jamais imposer un abonnement ni utiliser des données client sensibles pour sauver une démonstration.'}
],
'ch-01': [{h: 'Bloc 1', t: '00:00 – 00:10 · The Augmented Company · Tableau blanc + discussion.'}, {h: 'Sortie requise', t: 'Une ambition partagée et des hypothèses de capacités manquantes.'}],
s02: [
 {h: 'Bloc', t: 'Screen 02 · 00:03 · Bloc 1 · Tableau blanc + discussion.'},
 {h: 'Say', t: '« Avant de parler des outils IA, imaginez que vous disposiez d’un designer, d’un développeur, d’un community manager et d’un analyste. Qu’est-ce que vous pourriez enfin réaliser chez AIM Performance ? »'},
 {h: 'Draw', t: 'Trois personnes → capacités complémentaires → nouveaux résultats business.'},
 {h: 'Do', t: 'Chaque participant donne une idée qu’il ne peut pas facilement réaliser aujourd’hui. Notez-la sur l’écran. Ne faites aucune hypothèse sur les effectifs réels. Présentez la mission fictive partagée et annoncez que chacun aura un rôle de responsable. Rappelez que le jugement professionnel reste humain.'},
 {h: 'Expected output', t: 'Chacun nomme une nouvelle capacité qu’il veut mobiliser.'}
],
'ch-02': [{h: 'Bloc 2', t: '00:10 – 00:40 · Technology Discovery · Ordinateurs des participants + tableau.'}, {h: 'Sortie requise', t: 'Trois inventaires courts et une carte partagée.'}],
s03: [
 {h: 'Bloc', t: 'Screen 03 · 00:10 · Bloc 2.'},
 {h: 'Say', t: '« Montrez-moi comment vous travaillez réellement. On va d’abord comprendre votre environnement avant de choisir des solutions. »'},
 {h: 'Draw', t: 'Personne → tâche → outil → données → passage de relais → résultat. Marquez les maillons manquants.'},
 {h: 'Do', t: '5 min : montrez les outils déclarés en privé (jamais au projecteur) et invitez les corrections. Ouvrez la fiche d’inventaire. Ne connectez aucun compte pendant l’audit, sauf s’il est déjà approuvé et utile. Captures d’écran ou données fictives si besoin.'},
 {h: 'Prompt', t: 'D1 · Rapid technology discovery (bouton vert). Cinq questions maximum.'},
 {h: 'Check', t: 'Abonnements, droits et intégrations : confirmés ou marqués « inconnu ».'}
],
s04: [
 {h: 'Bloc', t: 'Screen 04 · 00:12 · Bloc 2 · 12 min de saisie individuelle puis 10 min de restitution.'},
 {h: 'Do', t: '12 min : chacun remplit son inventaire avec D1 ou la fiche. 10 min : chacun présente en 3 minutes une tâche, ses outils, entrée / sortie, friction et capacité manquante. Reportez la carte au tableau. 3 min : on se met d’accord sur les inconnues et le problème partagé le plus prometteur.'},
 {h: 'Draw', t: 'La chaîne personne → tâche → outil → données → relais → résultat, une ligne par participant.'},
 {h: 'Expected output', t: 'Inventaire d’outils + un workflow actuel par personne + hypothèses de capacités.'},
 {h: 'Fallback', t: 'Si un participant n’a pas son ordinateur : fiche papier avec les mêmes colonnes, ou saisie par le formateur.'},
 {h: 'Attention', t: 'Aucun compte confidentiel au projecteur. Ne jamais supposer qu’un outil est disponible ou absent : « Inconnu » est la valeur par défaut.'}
],
s05: [
 {h: 'Bloc', t: 'Screen 05 · 00:30 · Bloc 2 · 10 min.'},
 {h: 'Say', t: '« Pour chaque capacité, est-ce qu’elle est maîtrisée en interne, limitée, externalisée, indisponible… ou est-ce qu’on ne sait pas encore ? »'},
 {h: 'Do', t: 'Cliquez chaque capacité pour changer son état au fil de la discussion. Notez la preuve à l’oral : qui le fait aujourd’hui, comment.'},
 {h: 'Expected output', t: 'Une première carte des capacités, avec les inconnues assumées.'},
 {h: 'Attention', t: 'Ne pas affirmer qu’AIM n’a pas de designer, de développeur ou de community manager : c’est une hypothèse à vérifier.'}
],
'ch-03': [{h: 'Bloc 3', t: '00:40 – 01:00 · AI Ecosystem · Tableau + écran live.'}, {h: 'Sortie requise', t: 'Comprendre la différence entre modèle, interface, outils et agent.'}],
s06: [
 {h: 'Bloc', t: 'Screen 06 · 00:40 · Bloc 3.'},
 {h: 'Say', t: '« Vous venez de me montrer vos outils. Regardons maintenant comment l’IA peut travailler avec eux. »'},
 {h: 'Draw', t: 'Model → Interface → Context / Knowledge + Tools → Output → Human validation. Ajoutez Agent seulement quand il y a une mission déléguée et des outils contrôlés. Expliquez l’automatisation à part : déclencheur + règles.'},
 {h: 'Do', t: 'Dessinez pendant que vous expliquez, puis une courte démo réelle sur un fichier fictif. Distinguez le modèle de l’application : une application peut exposer plusieurs capacités.'},
 {h: 'Attention', t: 'Pas de classement de modèles, pas d’affirmation sur les abonnements sans vérification.'}
],
s07: [
 {h: 'Bloc', t: 'Screen 07 · 00:46 · Bloc 3.'},
 {h: 'Say', t: '« Ce n’est pas un classement des personnes. C’est le chemin que l’on va parcourir ensemble, d’utilisateur à architecte de l’entreprise. »'},
 {h: 'Do', t: 'Cliquez « Niveau suivant » pour monter marche par marche. Demandez à chacun quelle marche il vise pour sa mission du jour.'}
],
s08: [
 {h: 'Bloc', t: 'Screen 08 · 00:52 · Bloc 3.'},
 {h: 'Do', t: 'Lancez D2 en direct : d’abord le prompt A dans une conversation neuve, puis le prompt B dans une autre conversation avec le brief fictif. Comparez.'},
 {h: 'Prompt', t: 'D2 · prompt A et prompt B (boutons). Brief fictif (bouton).'},
 {h: 'Expected output', t: 'Chacun sait expliquer pourquoi des instructions de rôle seules ne suffisent pas.'}
],
'ch-04': [{h: 'Bloc 4', t: '01:00 – 01:15 · Keep / Optimize / Connect / Upgrade / Build · Atelier collectif.'}, {h: 'Sortie requise', t: 'Deux ou trois opportunités prioritaires.'}],
s09: [
 {h: 'Bloc', t: 'Screen 09 · 01:00 · Bloc 4 · 15 min.'},
 {h: 'Say', t: '« On ne va pas changer vos logiciels juste parce qu’un nouvel outil existe. On va garder ce qui fonctionne et améliorer ce qui bloque. »'},
 {h: 'Draw', t: 'Cinq colonnes : KEEP / OPTIMIZE / CONNECT / UPGRADE / BUILD.'},
 {h: 'Do', t: 'Chaque participant place un ou deux outils ou workflows réels. Notez de 1 à 3 : valeur, faisabilité, confidentialité, effort d’apprentissage. Les scores servent à discuter, pas à calculer un ROI.'},
 {h: 'Expected output', t: 'Un chemin pratique principal par participant et une opportunité collective. Outils indisponibles marqués, avec un plan B.'}
],
pause: [{h: 'Pause', t: '01:15 – 01:25 · 10 minutes. Préparez la démonstration choisie (D3 avec connecteur approuvé ou fichier fictif).'}],
'ch-05': [{h: 'Bloc 5', t: '01:25 – 01:50 · Give AI Superpowers · Ordinateur du formateur + tableau.'}, {h: 'Sortie requise', t: 'Un outil ou une méthode réutilisable testés, plan B prêt.'}],
s11: [
 {h: 'Bloc', t: 'Screen 11 · 01:25 · Bloc 5 · 5 min au tableau.'},
 {h: 'Say', t: '« Un collaborateur compétent a besoin de ressources et d’outils. Regardons la différence entre demander une réponse et obtenir un résultat utilisable. »'},
 {h: 'Draw', t: 'Rôle + instructions + connaissances + skills + outils + permissions → résultat.'},
 {h: 'MCP', t: 'Explication de 60 secondes seulement si utile : un standard pour connecter des outils et des ressources. Ne pas installer de serveur pendant ce bloc.'}
],
s12: [
 {h: 'Bloc', t: 'Screen 12 · 01:30 · Bloc 5 · 10 min.'},
 {h: 'Do', t: 'Montrez une intégration approuvée (par exemple Drive en lecture seule) ou, à défaut, le fichier fictif de prospects. Montrez la source et relisez le résultat avec la salle.'},
 {h: 'Prompt', t: 'D3 · Connected workspace demonstration.'},
 {h: 'Expected output', t: 'Un tableau de priorités traçable et trois brouillons de relance, jamais envoyés.'},
 {h: 'Fallback', t: 'Aucun connecteur disponible : on colle le tableau fictif dans la conversation. Même méthode, même vérification.'}
],
s13: [
 {h: 'Bloc', t: 'Screen 13 · 01:40 · Bloc 5 · 7 min + 3 min.'},
 {h: 'Do', t: 'Montrez comment une procédure réutilisable (skill) rend le résultat plus régulier. Puis 3 min : chaque participant identifie un skill ou un outil pour son rôle.'},
 {h: 'Prompt', t: 'D4 · Reusable expertise (skill).'},
 {h: 'Attention', t: 'Ne dites pas qu’un fichier Markdown est installé tant que l’outil ne l’a pas réellement chargé.'},
 {h: 'Expected output', t: 'Le groupe comprend un mécanisme d’extension réel et ses limites.'}
],
'ch-06': [{h: 'Bloc 6', t: '01:50 – 02:25 · Three studios, parallel missions · Pratique en parallèle.'}, {h: 'Sortie requise', t: 'Un livrable par participant, ou un brief de repli explicite.'}],
s14: [
 {h: 'Bloc', t: 'Screen 14 · 01:50 · Bloc 6 · 5 min.'},
 {h: 'Say', t: '« Vous allez travailler sur la même offre, mais chacun va diriger une partie différente. À la fin je veux voir une production, pas seulement une conversation. »'},
 {h: 'Do', t: 'Ouvrez le brief partagé et distribuez les prompts individuels (écran suivant). Chacun garde un seul rôle de responsable. Les rôles ne sont pas des agents autonomes.'},
 {h: 'Formateur', t: 'Vous êtes mentor technique et intégrateur, pas orateur pendant trois heures.'}
],
s15: [
 {h: 'Bloc', t: 'Screen 15 · 01:55 · Bloc 6 · 20 min de création, 5 min de contrôle, 5 min de passage de relais.'},
 {h: 'Do', t: 'Création indépendante. Passez environ 5 min avec chaque participant, plus 5 min d’aide libre. Si un participant a besoin d’un démarrage guidé, commencez par un exemple court. Les extensions seulement quand la tâche principale est terminée.'},
 {h: 'Check', t: 'Contrôle qualité avec les critères du rôle (affichés à l’écran), puis sauvegarde ou export des livrables.'},
 {h: 'Expected output', t: 'Trois livrables utilisables ou des briefs de repli explicites. Ne pas exiger trois assistants configurés en 35 minutes.'}
],
'ch-07': [{h: 'Bloc 7', t: '02:25 – 02:50 · From Idea to Product · Ordinateur du formateur + décisions collectives.'}, {h: 'Sortie requise', t: 'Un brief partagé ou un écran prototype testé.'}],
s16: [
 {h: 'Bloc', t: 'Screen 16 · 02:25 · Bloc 7.'},
 {h: 'Say', t: '« Vous venez de jouer trois rôles complémentaires. Maintenant regardons comment vos productions deviennent un seul produit. »'},
 {h: 'Do', t: '5 min : rassemblez les trois livrables et choisissez un écran (landing page ou diagnostic court). 12 min : lancez D5 dans l’environnement de code local préparé, avec seulement les entrées fictives approuvées. 5 min : testez un parcours ou modifiez un détail proposé par un participant. 3 min : différence entre prototype et produit réel.'},
 {h: 'Prompt', t: 'D5 · Collaborative live build.'},
 {h: 'Fallback', t: 'Si c’est bloqué : démo préparée ou brief consolidé. Indiquez toujours le statut à l’écran (en direct, démo préparée, brief). Aucun déploiement public.'}
],
'ch-08': [{h: 'Bloc 8', t: '02:50 – 03:00 · Show Your Work & Next Steps · Tableau + restitution courte.'}, {h: 'Sortie requise', t: 'Prochaines priorités et un exercice individuel.'}],
s17: [
 {h: 'Bloc', t: 'Screen 17 · 02:50 · Bloc 8 · 2 min par participant.'},
 {h: 'Say', t: '« Qu’est-ce que vous avez réussi à faire aujourd’hui que vous ne faisiez pas facilement avant ? »'},
 {h: 'Do', t: 'Chacun montre son livrable, sa méthode et sa vérification. Notez les réponses dans les cartes.'}
],
s18: [
 {h: 'Bloc', t: 'Screen 18 · 02:56 · Bloc 8 · 4 min.'},
 {h: 'Do', t: 'Choisissez la prochaine priorité de formation, un exercice individuel et une inconnue à vérifier. Résumé partagé, aucune action externe non approuvée.'},
 {h: 'Prompt', t: 'D6 · Close and plan next session (après l’atelier, sur les éléments réellement notés).'},
 {h: 'Règle', t: 'Le prochain module se choisit après l’atelier, à partir des constats. Ce sont des options, pas un programme figé.'}
]
}
};
/* spoken script + transitions for every screen */
(function (N) {
  const S = {
top: ['Bonjour à tous. Merci d’être là. Pendant trois heures, on ne va pas faire un cours sur l’IA. On va travailler. Ma question de départ est simple : et si une petite équipe comme la vôtre pouvait faire des choses qu’elle ne pouvait pas faire avant ? Pas seulement aller plus vite sur ce que vous faites déjà, mais ajouter de nouvelles capacités à l’entreprise. Ça repose sur trois piliers : améliorer le travail de chacun, mieux utiliser et connecter vos outils, et mobiliser des expertises que vous n’avez pas forcément en interne.', 'Avant de commencer, je vous montre en trente secondes comment on va utiliser ces trois heures.'],
roadmap: ['Voici notre déroulé. La première partie, jusqu’à la pause, c’est l’audit : on regarde comment vous travaillez vraiment et avec quels outils. Je ne vais rien vous recommander avant de vous avoir écoutés. La deuxième partie, c’est la construction : chacun de vous va produire quelque chose de concret pour une mission commune, et on finira par assembler vos trois productions. Ma règle pour aujourd’hui : je montre, j’explique, on construit ensemble, vous personnalisez, et vous partagez. Je ne parlerai jamais longtemps sans vous faire participer.', 'On commence tout de suite par le premier bloc : imaginer l’entreprise augmentée.'],
'ch-01': ['Premier bloc, dix minutes. On ne parle pas encore d’outils. On parle d’ambition : ce que vous aimeriez que l’entreprise sache faire demain.', 'Et pour ça, je vais vous poser une question.'],
s02: ['Imaginez que demain matin, vous ayez à côté de vous un designer, un développeur, un community manager et un analyste. Qu’est-ce que vous pourriez enfin réaliser chez AIM Performance ? Prenez quelques secondes. Je veux une idée chacun, quelque chose que vous ne pouvez pas facilement faire aujourd’hui. Je la note ici, au tableau. Attention : on ne parle pas de recruter, et je ne suppose rien sur qui vous avez déjà en interne. On parle de capacités. Et le jugement professionnel, lui, reste le vôtre.', 'Ces idées sont intéressantes, mais pour savoir lesquelles sont réalistes, il faut d’abord comprendre comment vous travaillez aujourd’hui.'],
'ch-02': ['Deuxième bloc, trente minutes : Technology Discovery. C’est le cœur de la première partie. Je vais vous demander de me montrer vos vrais outils et votre vraie façon de travailler.', 'Commençons par une image simple de votre travail.'],
s03: ['Montrez-moi comment vous travaillez réellement. Tout travail suit à peu près cette chaîne : une personne, une tâche, un outil, des données, quelqu’un à qui on passe le relais, et un résultat. Là où ça coince, c’est souvent entre deux maillons : l’information est dans WhatsApp mais la proposition est dans Word, ou le fichier est sur un ordinateur et pas partagé. Quand vous me décrirez votre tâche, on marquera ensemble le maillon qui manque. Et si vous voulez, vous pouvez faire cet audit avec l’IA elle-même : ce prompt lui demande de vous poser cinq questions maximum.', 'Maintenant, chacun va remplir son propre inventaire.'],
s04: ['Voici votre fiche. Une ligne par outil que vous utilisez vraiment. Pour chaque outil : à quoi il sert, quel abonnement vous avez si vous le savez, où sont les données en général, ce qui vous gêne, et si l’outil est connecté à autre chose. Si vous ne savez pas, vous mettez « inconnu ». C’est une très bonne réponse : ça nous dit ce qu’il faut vérifier. Pas de mot de passe, pas de document client à l’écran. Vous avez douze minutes, ensuite chacun me présente une tâche en trois minutes.', 'On a vu les outils. Regardons maintenant les capacités de l’entreprise dans son ensemble.'],
s05: ['Ici, on ne parle plus d’outils mais de capacités. Pour chacune, posons-nous la question honnêtement : est-ce qu’on la maîtrise en interne, est-ce qu’elle est limitée, est-ce qu’on la confie à quelqu’un d’extérieur, est-ce qu’on ne l’a pas du tout… ou est-ce qu’on ne sait pas encore ? Tout commence à « inconnue ». On change l’état seulement quand quelqu’un peut dire qui le fait et comment. C’est cette carte qui nous dira où l’IA peut vraiment apporter quelque chose.', 'Pour savoir comment l’IA peut combler ces manques, il faut comprendre de quoi elle est faite. C’est le bloc suivant.'],
'ch-03': ['Troisième bloc, vingt minutes : l’écosystème IA. Vous venez de me montrer vos outils. Regardons maintenant comment l’IA peut travailler avec eux.', 'Et première idée importante : l’IA, ce n’est pas seulement un chat.'],
s06: ['Quand vous utilisez ChatGPT ou Claude, vous voyez une fenêtre de conversation. Mais derrière, il y a plusieurs pièces. Le modèle, c’est le moteur qui comprend et génère. L’interface, c’est l’application dans laquelle vous travaillez. Ensuite, le contexte et les outils : vos documents, et les outils que l’IA a le droit d’utiliser. Puis le résultat, et enfin la validation, qui reste humaine. Quand on confie une mission avec des outils contrôlés, on parle d’agent. Et quand un déclencheur lance des règles automatiquement, on parle d’automatisation, ce qui n’est pas forcément de l’IA.', 'Maîtriser ces pièces, ça se fait par étapes. Voici le chemin.'],
s07: ['Voici une progression. Ce n’est pas un classement des personnes, c’est un chemin. Au début, on pose des questions. Ensuite, on travaille avec un assistant qui connaît notre contexte. Puis on délègue des missions encadrées. Plus tard, on construit ses propres solutions. Et au bout, on repense les capacités de toute l’entreprise. Aujourd’hui, on va essayer de faire au moins une marche de plus chacun. À votre avis, vous êtes où aujourd’hui ?', 'Pour monter ces marches, la première chose qui change tout, c’est le contexte. Je vais vous le prouver.'],
s08: ['Je vais faire une expérience devant vous. Même modèle, deux conversations séparées. Dans la première, je tape une phrase courte : crée une offre de formation pour une entreprise. Dans la deuxième, je donne un rôle, le brief du client fictif, ce que je veux comme livrable, et je demande de vérifier le résultat contre le brief. Regardez la différence. Le rôle seul ne suffit pas. Ce qui rend le résultat utilisable, c’est le contexte, les ressources et la vérification.', 'Vous comprenez maintenant ce que l’IA peut faire avec vos outils. Il est temps de décider quoi faire de vos outils.'],
'ch-04': ['Quatrième bloc, quinze minutes : les décisions technologiques. C’est un atelier collectif. On va trier vos outils et vos workflows ensemble.', 'Et pour trier, on a cinq colonnes.'],
s09: ['On ne va pas changer vos logiciels juste parce qu’un nouvel outil existe. Pour chaque outil ou workflow que vous m’avez montré, on choisit une colonne. KEEP : ça marche, on garde. OPTIMIZE : on l’utilise mal, on peut mieux faire. CONNECT : il faudrait le relier à un autre outil. UPGRADE : une version supérieure serait justifiée. BUILD : ça n’existe pas, il faut le construire. Ensuite on note de un à trois la valeur, la faisabilité, la confidentialité et l’effort. Ces notes servent à discuter, pas à calculer un retour sur investissement. À la fin, chacun repart avec un chemin principal.', 'On a nos priorités. Dix minutes de pause, et après on passe à la pratique.'],
pause: ['On fait une pause de dix minutes. Après la pause, on va voir comment donner des super-pouvoirs à l’IA, et ensuite vous allez produire vous-mêmes.', 'On reprend. Bloc cinq : donner des super-pouvoirs à l’IA.'],
'ch-05': ['Cinquième bloc, vingt-cinq minutes. On passe de la question à la réponse utilisable. Je vais vous montrer ce qui fait la différence entre une IA qui discute et une IA qui travaille.', 'Commençons par ce dont un bon collaborateur a besoin.'],
s11: ['Pensez à un nouveau collaborateur très compétent. S’il arrive sans dossiers, sans méthode, sans accès aux outils, il ne peut pas faire grand-chose. Pour l’IA, c’est pareil. Elle a besoin de connaissances, c’est-à-dire vos documents de référence. De skills, c’est-à-dire des méthodes écrites. D’outils et de connecteurs pour lire ou produire des fichiers. Et surtout de permissions : ce qu’elle a le droit de faire, et ce qu’elle n’a pas le droit de faire. Le résultat doit citer sa source et passer par une validation humaine.', 'Je vous montre ça en action, sur un exemple concret.'],
s12: ['Voici un tableau de prospects fictifs. Je donne à l’IA trois règles simples : une offre sans réponse depuis sept jours, on examine une relance ; un dossier en attente depuis dix jours, on le revoit ; un client confirmé, on planifie la suite. Si un connecteur est réellement disponible et autorisé, je le montre en lecture seule. Sinon, je colle simplement le fichier. Regardez : chaque priorité renvoie à une ligne du tableau, on peut tout vérifier. Et l’IA prépare des brouillons de relance, mais elle n’envoie rien.', 'Ce que je viens de faire, je l’ai expliqué à l’IA avec une méthode. Et une méthode, on peut l’écrire une fois pour toutes.'],
s13: ['Combien de fois répétez-vous les mêmes instructions ? Un skill, c’est une méthode écrite une fois et réutilisée. Par exemple, notre méthode de conseil : clarifier l’objectif du client, identifier ce qui manque, proposer une méthodologie, produire le livrable, le comparer au brief, et signaler ce qui demande une décision humaine. On écrit aussi quand l’utiliser, le format attendu et deux cas de test. Attention : un fichier n’est pas « installé » parce qu’on l’a écrit. Il l’est seulement quand l’outil le confirme. Maintenant, je vous laisse trois minutes : quel skill serait utile pour votre rôle ?', 'Vous avez vu les outils et les méthodes. Maintenant, c’est à vous de produire.'],
'ch-06': ['Sixième bloc, trente-cinq minutes. C’est le moment le plus important de la séance : vous allez travailler en parallèle, chacun sur votre partie.', 'Voici la mission commune.'],
s14: ['Vous allez travailler sur la même offre, mais chacun va diriger une partie différente. La mission est fictive : AIM explore un service pour aider les PME marocaines à adopter l’IA de façon sûre. Le client fictif, c’est Atlas Industries, cent vingt salariés. Fatimzahra, tu diriges le studio produit : à quoi ressemble l’offre pour le client. Mehdi, le studio marketing : comment on la présente et on la vend. Fatima Zahra, le studio apprentissage et qualité : l’activité et les règles de validation. Moi, je passe vous aider. À la fin, je veux voir une production, pas seulement une conversation.', 'Chacun a maintenant son prompt et ses critères.'],
s15: ['Chacun sélectionne son onglet. Vous avez votre mission, votre livrable, vos critères de qualité et un plan B si un outil n’est pas disponible. Le prompt est en anglais, c’est volontaire, mais l’IA vous répondra en français. Copiez-le, collez-le dans votre outil, et répondez à ses questions. Vous avez vingt minutes pour créer, cinq minutes pour vérifier avec vos critères, et cinq minutes pour préparer votre fichier de passage de relais. Je lance le chrono.', 'Vos trois productions sont prêtes. Voyons comment elles deviennent un seul produit.'],
'ch-07': ['Septième bloc, vingt-cinq minutes : de l’idée au produit. Vous venez de jouer trois rôles complémentaires.', 'Maintenant, on assemble.'],
s16: ['On rassemble vos trois fichiers : le concept produit, la campagne et l’activité. Ensemble, on choisit un seul écran à construire : soit un petit questionnaire de maturité avec un score transparent, soit une page de présentation avec un aperçu du diagnostic. Ensuite, je le construis en direct sur mon ordinateur, avec un agent de code, uniquement avec des données fictives et sans rien mettre en ligne. Je vous dirai toujours si ce que vous voyez est construit en direct, préparé à l’avance, ou seulement un brief. Un prototype, ce n’est pas encore un produit.', 'Il nous reste dix minutes. C’est à vous de montrer ce que vous avez fait.'],
'ch-08': ['Dernier bloc, dix minutes. On partage et on décide de la suite.', 'Première question pour chacun.'],
s17: ['Qu’est-ce que vous avez réussi à faire aujourd’hui que vous ne faisiez pas facilement avant ? Chacun a deux minutes. Montrez ce que vous avez créé, expliquez comment vous l’avez produit, et dites ce que vous avez vérifié. Je note vos réponses ici.', 'Dernière étape : choisir ensemble la suite.'],
s18: ['La prochaine séance ne sera pas choisie dans un catalogue. Elle dépend de ce qu’on a observé aujourd’hui. Si l’information est éparpillée, on travaillera l’espace de travail connecté. Si la fiabilité des résultats pose problème, on travaillera les connaissances et les skills. Et ainsi de suite. On coche ensemble ce que l’atelier a montré. Ensuite, chacun repart avec un exercice individuel et une chose à vérifier avant la prochaine fois. Merci à tous pour votre énergie aujourd’hui.', 'Fin de la séance.']
  };
  Object.keys(S).forEach(id => {
    const arr = (N[id] = N[id] || []);
    const i = arr.findIndex(n => n.h === 'Say');
    const say = {h: 'Say', t: S[id][0]};
    if (i >= 0) arr[i] = say; else arr.splice(arr.length && /^(Bloc|Pause)/.test(arr[0].h) ? 1 : 0, 0, say);
    arr.push({h: 'Transition', t: S[id][1]});
  });
})(window.AIM_DATA.notes);

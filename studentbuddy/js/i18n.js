/* Website in meerdere talen (#39): Nederlands (standaard), Engels en Frans.
   De pagina's blijven in het Nederlands geschreven. Dit script vervangt elke Nederlandse tekst
   door de vertaling uit de lijst hieronder, ook tekst die later door JavaScript verschijnt
   (tips, oefeningen, quotes, meldingen). Elementen met translate="no" (bv. je eigen taken) blijven zoals ze zijn.
   Wordt in de <head> geladen, vóór theme.js. */
(function () {
  var KEY = 'studentbuddy-taal';
  var TALEN = ['nl', 'en', 'fr'];
  var taal = 'nl';
  try { var s = localStorage.getItem(KEY); if (TALEN.indexOf(s) > -1) taal = s; } catch (e) {}
  document.documentElement.setAttribute('lang', taal);

  // [Nederlands, Engels, Frans]
  var LIJST = [
    // Menu, header en footer
    ['nav:Start', 'Home', 'Accueil'],
    ['nav:Studietips', 'Study tips', 'Conseils'],
    ['nav:Takenlijst', 'To-do list', 'Tâches'],
    ['nav:Ontspanning', 'Relax', 'Détente'],
    ['nav:Pomodoro', 'Pomodoro', 'Pomodoro'],
    ['nav:Contact', 'Contact', 'Contact'],
    ['Inloggen', 'Log in', 'Se connecter'],
    ['Mijn account', 'My account', 'Mon compte'],
    ['Instellingen', 'Settings', 'Paramètres'],
    ['Menu openen', 'Open menu', 'Ouvrir le menu'],
    ['Menu sluiten', 'Close menu', 'Fermer le menu'],
    ['© 2026 Team Big-5. Simulatieproject UCLL.', '© 2026 Team Big-5. UCLL simulation project.', '© 2026 Team Big-5. Projet de simulation UCLL.'],

    // Paginatitels
    ['StudentBuddy | Team Big-5', 'StudentBuddy | Team Big-5', 'StudentBuddy | Team Big-5'],
    ['Studeer slimmer', 'Study smarter', 'Étudie plus malin'],
    ['Hou overzicht', 'Stay on top of things', 'Garde une vue d’ensemble'],
    ['Even tot rust komen', 'Take a moment to relax', 'Prends un moment pour te détendre'],
    ['Blijf gefocust', 'Stay focused', 'Reste concentré'],
    ['Stuur ons een bericht', 'Send us a message', 'Envoie-nous un message'],
    ['Jouw StudentBuddy', 'Your StudentBuddy', 'Ton StudentBuddy'],

    // Homepage
    ['Voor studenten, door Team Big-5', 'For students, by Team Big-5', 'Pour les étudiants, par Team Big-5'],
    ['Studeren met meer', 'Studying with more', 'Étudier avec plus de'],
    ['overzicht.', 'clarity.', 'clarté.'],
    ['StudentBuddy helpt studenten hun studie te organiseren én tijd te maken om te ontspannen.', 'StudentBuddy helps students organise their studies and make time to relax.', 'StudentBuddy aide les étudiants à organiser leurs études et à prendre le temps de se détendre.'],
    ['Probeer StudentBuddy', 'Try StudentBuddy', 'Essaie StudentBuddy'],
    ['Start een focussessie', 'Start a focus session', 'Lance une session de concentration'],
    ['Geen account nodig', 'No account needed', 'Aucun compte nécessaire'],
    ['Werkt volledig offline', 'Works fully offline', 'Fonctionne entièrement hors ligne'],
    ['Licht en donker thema', 'Light and dark theme', 'Thème clair et sombre'],
    ['Studieruimte', 'Study space', 'Espace d’étude'],
    ['Focus', 'Focus', 'Focus'],
    ['Taken', 'Tasks', 'Tâches'],
    ['Adem', 'Breathe', 'Respire'],
    ['Klaar voor een blok', 'Ready for a session', 'Prêt pour une session'],
    ['Start voorbeeld', 'Start demo', 'Lancer la démo'],
    ['Hervat voorbeeld', 'Resume demo', 'Reprendre la démo'],
    ['Pauzeer', 'Pause', 'Pause'],
    ['Gepauzeerd', 'Paused', 'En pause'],
    ['In focus', 'Focusing', 'Concentré'],
    ['Blok afgerond', 'Session complete', 'Session terminée'],
    ['Reset', 'Reset', 'Réinitialiser'],
    ['Open taken', 'Open tasks', 'Tâches ouvertes'],
    ['Blokken vandaag', 'Sessions today', 'Sessions aujourd’hui'],
    ['Hoofdstuk 3 samenvatten', 'Summarise chapter 3', 'Résumer le chapitre 3'],
    ['Klaar', 'Done', 'Fait'],
    ['Oefenvragen statistiek maken', 'Do statistics practice questions', 'Faire des exercices de statistique'],
    ['Morgen', 'Tomorrow', 'Demain'],
    ['Weekplanning bijwerken', 'Update weekly planning', 'Mettre à jour le planning'],
    ['Vrijdag', 'Friday', 'Vendredi'],
    ['Open je volledige takenlijst', 'Open your full to-do list', 'Ouvre ta liste de tâches complète'],
    ['Adem 4 seconden in, houd 7 seconden vast en adem 8 seconden rustig uit.', 'Breathe in for 4 seconds, hold for 7 seconds and breathe out slowly for 8 seconds.', 'Inspire 4 secondes, retiens 7 secondes et expire lentement 8 secondes.'],
    ['Start een ontspanningsoefening', 'Start a relaxation exercise', 'Lance un exercice de détente'],
    ['Onze missie', 'Our mission', 'Notre mission'],
    ['Wat is StudentBuddy?', 'What is StudentBuddy?', 'Qu’est-ce que StudentBuddy ?'],
    ['We ontwikkelen een eenvoudige, gebruiksvriendelijke en responsieve website die studenten helpt bij hun studie en ontspanning.', 'We are building a simple, user-friendly and responsive website that helps students with their studies and relaxation.', 'Nous développons un site simple, convivial et responsive qui aide les étudiants dans leurs études et leur détente.'],
    ['Pomodoro-timer', 'Pomodoro timer', 'Minuteur Pomodoro'],
    ['Studeer gefocust in blokken met korte pauzes. Je kiest zelf hoe lang en krijgt een melding zodra je blok voorbij is.', 'Study in focused sessions with short breaks. You choose how long and get a notification when your session ends.', 'Étudie par sessions concentrées avec de courtes pauses. Tu choisis la durée et reçois une notification à la fin.'],
    ['Studeren · 25 min', 'Study · 25 min', 'Étude · 25 min'],
    ['Pauze · 5 min', 'Break · 5 min', 'Pause · 5 min'],
    ['Eigen tijden van 1 tot 180 min en geluidsmelding', 'Custom times from 1 to 180 min and sound alert', 'Durées de 1 à 180 min et alerte sonore'],
    ['Start een blok', 'Start a session', 'Lance une session'],
    ['Overzicht', 'Overview', 'Vue d’ensemble'],
    ['Een duidelijk overzicht van taken, deadlines en wat er nog moet gebeuren.', 'A clear overview of tasks, deadlines and what still needs to be done.', 'Une vue claire des tâches, des échéances et de ce qu’il reste à faire.'],
    ['Notities nalezen', 'Review notes', 'Relire les notes'],
    ['Labo afwerken', 'Finish lab work', 'Terminer le labo'],
    ['Oude examens oefenen', 'Practise past exams', 'S’entraîner sur d’anciens examens'],
    ['Naar de takenlijst', 'Go to the to-do list', 'Vers la liste de tâches'],
    ['Rust', 'Calm', 'Calme'],
    ['Korte ademhalings- en beweegoefeningen om even tot rust te komen.', 'Short breathing and movement exercises to unwind.', 'Courts exercices de respiration et de mouvement pour se détendre.'],
    ['4-7-8 ademhaling', '4-7-8 breathing', 'Respiration 4-7-8'],
    ['4s in', '4s in', '4s inspirer'],
    ['7s vast', '7s hold', '7s retenir'],
    ['8s uit', '8s out', '8s expirer'],
    ['Ontspan even', 'Take a break', 'Détends-toi'],
    ['Methode', 'Method', 'Méthode'],
    ['Praktische tips om efficiënter te plannen, je gsm weg te leggen en gericht voor examens te studeren.', 'Practical tips to plan more efficiently, put your phone away and study for exams with purpose.', 'Des conseils pratiques pour mieux planifier, ranger ton téléphone et préparer tes examens.'],
    ['Plannen', 'Planning', 'Planifier'],
    ['Concentratie', 'Focus', 'Concentration'],
    ['Examens', 'Exams', 'Examens'],
    ['Bekijk de tips', 'View the tips', 'Voir les conseils'],
    ['Motivatie', 'Motivation', 'Motivation'],
    ['Dagelijks', 'Daily', 'Quotidien'],
    ['Even een duwtje in de rug nodig? Lees hieronder een motiverende quote.', 'Need a little push? Read a motivational quote below.', 'Besoin d’un petit coup de pouce ? Lis une citation motivante ci-dessous.'],
    ['Naar de quote', 'Go to the quote', 'Vers la citation'],
    ['Heb je feedback of een vraag? Stuur rechtstreeks een bericht naar het team.', 'Have feedback or a question? Send a message straight to the team.', 'Un retour ou une question ? Envoie directement un message à l’équipe.'],
    ['Naam en e-mailadres', 'Name and email address', 'Nom et adresse e-mail'],
    ['Stuur feedback over StudentBuddy...', 'Send feedback about StudentBuddy...', 'Envoie ton avis sur StudentBuddy...'],
    ['Stuur een bericht', 'Send a message', 'Envoyer un message'],
    ['Nieuwe quote', 'New quote', 'Nouvelle citation'],
    ['Doelstellingen', 'Goals', 'Objectifs'],
    ['Wat willen we bereiken?', 'What do we want to achieve?', 'Que voulons-nous atteindre ?'],
    ['Van een werkend MVP na twee sprints tot doordachte klantextra\'s die elke student direct kan gebruiken.', 'From a working MVP after two sprints to well-thought-out extras every student can use right away.', 'D’un MVP fonctionnel après deux sprints à des extras réfléchis que chaque étudiant peut utiliser directement.'],
    ['Sprints', 'Sprints', 'Sprints'],
    ['Functies', 'Features', 'Fonctions'],
    ['Offline', 'Offline', 'Hors ligne'],
    ['Na twee sprints een werkend MVP opleveren.', 'Deliver a working MVP after two sprints.', 'Livrer un MVP fonctionnel après deux sprints.'],
    ['Een takenlijst, studietips en ontspanningsoefeningen aanbieden.', 'Offer a to-do list, study tips and relaxation exercises.', 'Proposer une liste de tâches, des conseils d’étude et des exercices de détente.'],
    ['De website laten werken op laptop én smartphone.', 'Make the website work on laptop and smartphone.', 'Faire fonctionner le site sur ordinateur et smartphone.'],
    ['Elke sprint minstens één bruikbaar increment opleveren.', 'Deliver at least one usable increment every sprint.', 'Livrer au moins un incrément utilisable à chaque sprint.'],
    ['User stories voorzien van minstens twee acceptatiecriteria.', 'Give user stories at least two acceptance criteria.', 'Donner au moins deux critères d’acceptation à chaque user story.'],
    ['Na elke sprint een review en retrospective houden.', 'Hold a review and retrospective after every sprint.', 'Faire une revue et une rétrospective après chaque sprint.'],
    ['Extra\'s van de klant (quote, dark mode, contactformulier, deadlines en pomodoro-timer) bouwen nadat het MVP klaar is.', 'Build the client\'s extras (quote, dark mode, contact form, deadlines and pomodoro timer) once the MVP is done.', 'Construire les extras du client (citation, mode sombre, formulaire de contact, échéances et minuteur pomodoro) une fois le MVP terminé.'],
    ['Ons team', 'Our team', 'Notre équipe'],
    ['Iedereen draagt bij aan het project en leert bij.', 'Everyone contributes to the project and keeps learning.', 'Chacun contribue au projet et apprend.'],
    ['5 leden · Zelforganiserend Scrum-team', '5 members · Self-organising Scrum team', '5 membres · Équipe Scrum autonome'],
    ['Naam', 'Name', 'Nom'],
    ['Rol', 'Role', 'Rôle'],
    ['Verantwoordelijkheid', 'Responsibility', 'Responsabilité'],
    ['Beheert de product backlog, schrijft user stories en bepaalt de prioriteiten.', 'Manages the product backlog, writes user stories and sets priorities.', 'Gère le product backlog, rédige les user stories et fixe les priorités.'],
    ['Bewaakt het Scrum-proces, helpt blokkades oplossen en beheert het Kanban-bord.', 'Guards the Scrum process, helps remove blockers and manages the Kanban board.', 'Veille au processus Scrum, aide à lever les blocages et gère le tableau Kanban.'],
    ['Plant en ontwikkelt samen met het team het werk uit de sprint backlog.', 'Plans and builds the sprint backlog work together with the team.', 'Planifie et développe avec l’équipe le travail du sprint backlog.'],
    ['Denkt mee over de aanpak en werkt taken uit de sprint backlog af.', 'Helps shape the approach and completes tasks from the sprint backlog.', 'Participe à l’approche et réalise des tâches du sprint backlog.'],
    ['Werkt samen met het team aan haalbare taken en de technische uitvoering.', 'Works with the team on feasible tasks and the technical execution.', 'Travaille avec l’équipe sur des tâches réalisables et l’exécution technique.'],
    ['Aanpak', 'Approach', 'Approche'],
    ['Uitvoering', 'Execution', 'Exécution'],
    ['Kwaliteit', 'Quality', 'Qualité'],
    ['Onze waarden', 'Our values', 'Nos valeurs'],
    ['Hoe werken we samen?', 'How do we work together?', 'Comment travaillons-nous ensemble ?'],
    ['Zes afspraken die onze samenwerking helder en betrouwbaar houden.', 'Six agreements that keep our teamwork clear and reliable.', 'Six engagements qui rendent notre collaboration claire et fiable.'],
    ['Communicatie', 'Communication', 'Communication'],
    ['We vragen door bij onduidelijkheden en geven directe feedback.', 'We ask questions when things are unclear and give direct feedback.', 'Nous posons des questions en cas de doute et donnons un retour direct.'],
    ['Organisatie', 'Organisation', 'Organisation'],
    ['We respecteren afspraken en deadlines en waarschuwen op tijd.', 'We respect agreements and deadlines and give notice in time.', 'Nous respectons les accords et les échéances et prévenons à temps.'],
    ['Iedereen neemt verantwoordelijkheid voor zijn eigen afspraken.', 'Everyone takes responsibility for their own commitments.', 'Chacun est responsable de ses propres engagements.'],
    ['Vertrouwen', 'Trust', 'Confiance'],
    ['We delen ideeën en fouten zonder oordeel en durven hulp vragen.', 'We share ideas and mistakes without judgement and dare to ask for help.', 'Nous partageons idées et erreurs sans jugement et osons demander de l’aide.'],
    ['Groei', 'Growth', 'Progression'],
    ['We leren uit fouten en passen verbeterpunten toe in de volgende sprint.', 'We learn from mistakes and apply improvements in the next sprint.', 'Nous apprenons de nos erreurs et appliquons les améliorations au sprint suivant.'],
    ['Afspraken nakomen', 'Keeping agreements', 'Tenir ses engagements'],
    ['We spreken elkaar eerst rechtstreeks aan. Bij herhaling helpt de Scrum Master bemiddelen.', 'We first talk to each other directly. If it happens again, the Scrum Master helps mediate.', 'Nous nous parlons d’abord directement. En cas de récidive, le Scrum Master aide à arbitrer.'],
    ['We blijven op de hoogte', 'We stay in the loop', 'Nous restons informés'],
    ['Korte lijnen en vaste momenten zorgen ervoor dat niemand vastloopt.', 'Short lines and fixed moments make sure nobody gets stuck.', 'Une communication directe et des moments fixes évitent que quelqu’un reste bloqué.'],
    ['Antwoord binnen 24u', 'Reply within 24h', 'Réponse sous 24 h'],
    ['Ons communicatiekanaal. We antwoorden binnen 24 uur en noteren beslissingen en afspraken hier.', 'Our communication channel. We reply within 24 hours and record decisions and agreements here.', 'Notre canal de communication. Nous répondons sous 24 heures et y notons décisions et accords.'],
    ['15 min tijdens de les', '15 min during class', '15 min pendant le cours'],
    ['Een overleg van 15 minuten tijdens de les: wat heb ik gedaan, wat ga ik doen en wat blokkeert mij?', 'A 15-minute meeting during class: what did I do, what will I do and what is blocking me?', 'Une réunion de 15 minutes en cours : qu’ai-je fait, que vais-je faire et qu’est-ce qui me bloque ?'],
    ['We beheren de backlog en het Kanban-bord met de kolommen To do, Doing en Done.', 'We manage the backlog and the Kanban board with the columns To do, Doing and Done.', 'Nous gérons le backlog et le tableau Kanban avec les colonnes To do, Doing et Done.'],
    ['Onze werkwijze', 'How we work', 'Notre méthode'],
    ['Werken in sprints', 'Working in sprints', 'Travailler en sprints'],
    ['We werken als zelforganiserend Scrum-team aan een MVP in twee sprints.', 'As a self-organising Scrum team we build an MVP in two sprints.', 'En tant qu’équipe Scrum autonome, nous construisons un MVP en deux sprints.'],
    ['15/10 tot 28/10', '15/10 to 28/10', '15/10 au 28/10'],
    ['De basisfunctionaliteiten bouwen: ongeveer drie vierde van het MVP.', 'Build the core features: about three quarters of the MVP.', 'Construire les fonctions de base : environ trois quarts du MVP.'],
    ['Doel: drie vierde van het MVP', 'Goal: three quarters of the MVP', 'Objectif : trois quarts du MVP'],
    ['28/10 tot 1/11 en 30/11 tot 9/12', '28/10 to 1/11 and 30/11 to 9/12', '28/10 au 1/11 et 30/11 au 9/12'],
    ['Het MVP afwerken, de gebruikersinterface verbeteren, testen en fouten oplossen.', 'Finish the MVP, improve the user interface, test and fix bugs.', 'Terminer le MVP, améliorer l’interface, tester et corriger les bugs.'],
    ['Op 9/12: alle 10 stories gebouwd', 'On 9/12: all 10 stories built', 'Le 9/12 : les 10 stories construites'],
    ['Een user story is klaar wanneer ze aan de acceptatiecriteria voldoet, getest is op laptop en smartphone, door een ander teamlid is nagekeken, op GitHub staat en door de Product Owner is goedgekeurd.', 'A user story is done when it meets the acceptance criteria, is tested on laptop and smartphone, has been reviewed by another team member, is on GitHub and has been approved by the Product Owner.', 'Une user story est terminée lorsqu’elle remplit les critères d’acceptation, est testée sur ordinateur et smartphone, relue par un autre membre, publiée sur GitHub et approuvée par le Product Owner.'],
    ['Acceptatiecriteria', 'Acceptance criteria', 'Critères d’acceptation'],
    ['Laptop en smartphone', 'Laptop and smartphone', 'Ordinateur et smartphone'],
    ['Nagekeken door teamlid', 'Reviewed by a team member', 'Relu par un membre'],
    ['Op GitHub', 'On GitHub', 'Sur GitHub'],
    ['Goedgekeurd door PO', 'Approved by the PO', 'Approuvé par le PO'],
    ['Live voorbeeld van StudentBuddy', 'Live preview of StudentBuddy', 'Aperçu en direct de StudentBuddy'],
    ['Kies voorbeeld', 'Choose preview', 'Choisir l’aperçu'],

    // Studietips
    ['Praktische tips om beter te plannen, te focussen en je examens voor te bereiden.', 'Practical tips to plan better, focus and prepare for your exams.', 'Des conseils pratiques pour mieux planifier, te concentrer et préparer tes examens.'],
    ['Alle', 'All', 'Tous'],
    ['Filter op categorie', 'Filter by category', 'Filtrer par catégorie'],
    ['Maak een weekplanning', 'Make a weekly plan', 'Fais un planning hebdomadaire'],
    ['Plan elke zondag je studie-uren voor de komende week.', 'Every Sunday, plan your study hours for the coming week.', 'Chaque dimanche, planifie tes heures d’étude de la semaine.'],
    ['Begin vroeg', 'Start early', 'Commence tôt'],
    ['Verdeel de leerstof over meerdere dagen in plaats van alles op het einde.', 'Spread the material over several days instead of leaving it all to the end.', 'Répartis la matière sur plusieurs jours au lieu de tout faire à la fin.'],
    ['Stel kleine doelen', 'Set small goals', 'Fixe-toi de petits objectifs'],
    ['Kies per sessie 1 concreet doel, bv. hoofdstuk 3 samenvatten.', 'Pick 1 concrete goal per session, e.g. summarise chapter 3.', 'Choisis 1 objectif concret par session, p. ex. résumer le chapitre 3.'],
    ['Plan pauzes in', 'Schedule breaks', 'Prévois des pauses'],
    ['Zet rustmomenten en vrije tijd ook in je agenda.', 'Put rest and free time in your calendar too.', 'Mets aussi les moments de repos et le temps libre dans ton agenda.'],
    ['Gsm weg', 'Phone away', 'Range ton téléphone'],
    ['Leg je telefoon in een andere kamer tijdens het studeren.', 'Leave your phone in another room while studying.', 'Laisse ton téléphone dans une autre pièce pendant que tu étudies.'],
    ['Vaste studieplek', 'Fixed study spot', 'Un lieu d’étude fixe'],
    ['Een vaste, opgeruimde plek helpt je hersenen om in studeermodus te komen.', 'A fixed, tidy spot helps your brain switch into study mode.', 'Un endroit fixe et rangé aide ton cerveau à passer en mode étude.'],
    ['Werk in blokken', 'Work in blocks', 'Travaille par blocs'],
    ['Studeer 25 tot 50 minuten en neem dan 5 tot 10 minuten pauze.', 'Study for 25 to 50 minutes, then take a 5 to 10 minute break.', 'Étudie 25 à 50 minutes, puis fais une pause de 5 à 10 minutes.'],
    ['Drink water', 'Drink water', 'Bois de l’eau'],
    ['Een glas water naast je helpt om scherp te blijven.', 'A glass of water next to you helps you stay sharp.', 'Un verre d’eau à côté de toi t’aide à rester alerte.'],
    ['Test jezelf', 'Test yourself', 'Teste-toi'],
    ['Maak oefenvragen in plaats van alleen te herlezen.', 'Do practice questions instead of just rereading.', 'Fais des exercices au lieu de seulement relire.'],
    ['Leg uit aan iemand anders', 'Explain it to someone else', 'Explique à quelqu’un d’autre'],
    ['Als je het simpel kan uitleggen, snap je het echt.', 'If you can explain it simply, you really understand it.', 'Si tu peux l’expliquer simplement, c’est que tu as vraiment compris.'],
    ['Slaap voldoende', 'Get enough sleep', 'Dors suffisamment'],
    ['Een goede nachtrust voor het examen is meer waard dan een nachtje blokken.', 'A good night\'s sleep before the exam is worth more than an all-nighter.', 'Une bonne nuit avant l’examen vaut mieux qu’une nuit blanche à réviser.'],
    ['Oefen oude examens', 'Practise past exams', 'Entraîne-toi sur d’anciens examens'],
    ['Zo leer je het type vragen kennen en beheers je je tijd beter.', 'That way you learn the type of questions and manage your time better.', 'Tu apprends ainsi le type de questions et tu gères mieux ton temps.'],

    // Takenlijst
    ['Voeg taken toe, vink ze af en zie meteen wat er nog open staat. Alles blijft bewaard in je browser.', 'Add tasks, tick them off and see right away what is still open. Everything is saved in your browser.', 'Ajoute des tâches, coche-les et vois tout de suite ce qu’il reste. Tout est enregistré dans ton navigateur.'],
    ['Wat moet je nog doen?', 'What do you still need to do?', 'Que dois-tu encore faire ?'],
    ['Nieuwe taak', 'New task', 'Nouvelle tâche'],
    ['Deadline (optioneel)', 'Deadline (optional)', 'Échéance (facultatif)'],
    ['Toevoegen', 'Add', 'Ajouter'],
    ['Filter taken', 'Filter tasks', 'Filtrer les tâches'],
    ['Sorteer taken', 'Sort tasks', 'Trier les tâches'],
    ['Open', 'Open', 'Ouvertes'],
    ['Afgewerkt', 'Completed', 'Terminées'],
    ['Sorteren:', 'Sort:', 'Trier :'],
    ['Toegevoegd', 'Added', 'Ajout'],
    ['Op deadline', 'By deadline', 'Par échéance'],
    ['Nog geen taken. Voeg je eerste taak toe!', 'No tasks yet. Add your first task!', 'Pas encore de tâches. Ajoute ta première tâche !'],
    ['Geen taken in deze weergave.', 'No tasks in this view.', 'Aucune tâche dans cette vue.'],
    ['Vul eerst een taak in.', 'Enter a task first.', 'Saisis d’abord une tâche.'],

    // Ontspanning
    ['Kies een korte oefening en volg de stappen met de timer.', 'Pick a short exercise and follow the steps with the timer.', 'Choisis un court exercice et suis les étapes avec le minuteur.'],
    ['Kalmeert je zenuwstelsel, ideaal voor of na een examen.', 'Calms your nervous system, ideal before or after an exam.', 'Calme ton système nerveux, idéal avant ou après un examen.'],
    ['Open oefening', 'Open exercise', 'Ouvrir l’exercice'],
    ['Doosademhaling', 'Box breathing', 'Respiration carrée'],
    ['Een rustige, regelmatige ademhaling om te focussen.', 'Calm, steady breathing to help you focus.', 'Une respiration calme et régulière pour se concentrer.'],
    ['Nek en schouders', 'Neck and shoulders', 'Nuque et épaules'],
    ['Los de spanning na urenlang zitten.', 'Release tension after hours of sitting.', 'Relâche la tension après des heures assis.'],
    ['Mini-wandeling', 'Mini walk', 'Mini-promenade'],
    ['Even frisse lucht om je hoofd leeg te maken.', 'A breath of fresh air to clear your head.', 'Un peu d’air frais pour te vider la tête.'],
    ['Ga rechtop zitten en ontspan je schouders.', 'Sit up straight and relax your shoulders.', 'Assieds-toi droit et détends tes épaules.'],
    ['Adem 4 seconden in door je neus.', 'Breathe in through your nose for 4 seconds.', 'Inspire par le nez pendant 4 secondes.'],
    ['Houd 7 seconden je adem in.', 'Hold your breath for 7 seconds.', 'Retiens ta respiration 7 secondes.'],
    ['Adem 8 seconden uit door je mond.', 'Breathe out through your mouth for 8 seconds.', 'Expire par la bouche pendant 8 secondes.'],
    ['Herhaal tot de timer afloopt.', 'Repeat until the timer ends.', 'Répète jusqu’à la fin du minuteur.'],
    ['Adem 4 seconden in.', 'Breathe in for 4 seconds.', 'Inspire pendant 4 secondes.'],
    ['Houd 4 seconden vast.', 'Hold for 4 seconds.', 'Retiens 4 secondes.'],
    ['Adem 4 seconden uit.', 'Breathe out for 4 seconds.', 'Expire pendant 4 secondes.'],
    ['Wacht 4 seconden en begin opnieuw.', 'Wait 4 seconds and start again.', 'Attends 4 secondes et recommence.'],
    ['Laat je kin rustig naar je borst zakken.', 'Slowly lower your chin to your chest.', 'Laisse doucement descendre ton menton vers ta poitrine.'],
    ['Kantel je hoofd 15 seconden naar links, dan naar rechts.', 'Tilt your head to the left for 15 seconds, then to the right.', 'Penche la tête 15 secondes à gauche, puis à droite.'],
    ['Rol je schouders 10 keer naar achteren.', 'Roll your shoulders backwards 10 times.', 'Fais rouler tes épaules 10 fois vers l’arrière.'],
    ['Strek je armen boven je hoofd en adem diep in.', 'Stretch your arms above your head and take a deep breath.', 'Tends les bras au-dessus de la tête et inspire profondément.'],
    ['Laat je telefoon liggen.', 'Leave your phone behind.', 'Laisse ton téléphone.'],
    ['Wandel 5 minuten, binnen of buiten.', 'Walk for 5 minutes, inside or outside.', 'Marche 5 minutes, dedans ou dehors.'],
    ['Let op wat je ziet, hoort en ruikt.', 'Notice what you see, hear and smell.', 'Fais attention à ce que tu vois, entends et sens.'],
    ['Kom terug en neem een slok water.', 'Come back and have a sip of water.', 'Reviens et bois une gorgée d’eau.'],
    ['Oefening klaar. Goed gedaan.', 'Exercise done. Well done.', 'Exercice terminé. Bravo.'],
    ['Pauze', 'Break', 'Pause'],

    // Pomodoro
    ['Studeer een blok, neem een korte pauze en herhaal. Standaard is dat 25 en 5 minuten, maar je kiest de tijden zelf.', 'Study for a session, take a short break and repeat. The default is 25 and 5 minutes, but you choose the times.', 'Étudie une session, fais une courte pause et recommence. Par défaut 25 et 5 minutes, mais tu choisis la durée.'],
    ['Studeren', 'Study', 'Étude'],
    ['Start', 'Start', 'Démarrer'],
    ['Eigen bloktijden', 'Custom session times', 'Durées personnalisées'],
    ['Studeren (minuten)', 'Study (minutes)', 'Étude (minutes)'],
    ['Pauze (minuten)', 'Break (minutes)', 'Pause (minutes)'],
    ['Tijden opslaan', 'Save times', 'Enregistrer'],
    ['Resterende tijd', 'Time left', 'Temps restant'],
    ['Pauze voorbij. Tijd om opnieuw te focussen.', 'Break over. Time to focus again.', 'Pause terminée. On se reconcentre.'],
    ['Vul voor allebei een heel aantal minuten in, van 1 tot 180.', 'Enter a whole number of minutes for both, from 1 to 180.', 'Saisis un nombre entier de minutes pour les deux, de 1 à 180.'],

    // Contact
    ['Heb je feedback of een vraag over StudentBuddy? Laat het ons weten.', 'Have feedback or a question about StudentBuddy? Let us know.', 'Un retour ou une question sur StudentBuddy ? Dis-le-nous.'],
    ['E-mailadres', 'Email address', 'Adresse e-mail'],
    ['Bericht', 'Message', 'Message'],
    ['Team Big-5 antwoordt zo snel mogelijk.', 'Team Big-5 replies as soon as possible.', 'Team Big-5 répond dès que possible.'],
    ['Verstuur bericht', 'Send message', 'Envoyer le message'],
    ['Bericht verzonden', 'Message sent', 'Message envoyé'],
    ['Vul je naam in (minstens 2 tekens).', 'Enter your name (at least 2 characters).', 'Saisis ton nom (au moins 2 caractères).'],
    ['Vul je e-mailadres in.', 'Enter your email address.', 'Saisis ton adresse e-mail.'],
    ['Dit is geen geldig e-mailadres.', 'This is not a valid email address.', 'Cette adresse e-mail n’est pas valide.'],
    ['Schrijf een bericht van minstens 10 tekens.', 'Write a message of at least 10 characters.', 'Écris un message d’au moins 10 caractères.'],

    // Instellingen en inloggen
    ['Pas het thema, de taal en je account aan.', 'Change the theme, language and your account.', 'Modifie le thème, la langue et ton compte.'],
    ['Weergave', 'Appearance', 'Apparence'],
    ['Kies hoe StudentBuddy eruitziet.', 'Choose how StudentBuddy looks.', 'Choisis l’apparence de StudentBuddy.'],
    ['Thema', 'Theme', 'Thème'],
    ['Licht', 'Light', 'Clair'],
    ['Donker', 'Dark', 'Sombre'],
    ['Zoals mijn toestel', 'Same as my device', 'Comme mon appareil'],
    ['Taal', 'Language', 'Langue'],
    ['In welke taal wil je de website lezen?', 'Which language do you want to read the website in?', 'Dans quelle langue veux-tu lire le site ?'],
    ['Account', 'Account', 'Compte'],
    ['Je bent niet ingelogd. Log in om je naam te zien op StudentBuddy.', 'You are not logged in. Log in to see your name on StudentBuddy.', 'Tu n’es pas connecté. Connecte-toi pour voir ton nom sur StudentBuddy.'],
    ['Opslaan', 'Save', 'Enregistrer'],
    ['Uitloggen', 'Log out', 'Se déconnecter'],
    ['Je gegevens zijn opgeslagen.', 'Your details have been saved.', 'Tes informations ont été enregistrées.'],
    ['Gegevens', 'Data', 'Données'],
    ['Alles wordt alleen in deze browser bewaard. Hier kan je het wissen.', 'Everything is only stored in this browser. You can delete it here.', 'Tout est enregistré uniquement dans ce navigateur. Tu peux l’effacer ici.'],
    ['Alle taken wissen', 'Delete all tasks', 'Effacer toutes les tâches'],
    ['Pomodoro-instellingen wissen', 'Reset pomodoro settings', 'Réinitialiser le pomodoro'],
    ['Weet je zeker dat je al je taken wilt wissen?', 'Are you sure you want to delete all your tasks?', 'Veux-tu vraiment effacer toutes tes tâches ?'],
    ['Je taken zijn gewist.', 'Your tasks have been deleted.', 'Tes tâches ont été effacées.'],
    ['Je pomodoro-instellingen zijn gewist.', 'Your pomodoro settings have been reset.', 'Tes réglages pomodoro ont été réinitialisés.'],
    ['Log in met je naam en e-mailadres. Zo voelt StudentBuddy meteen als jouw plek.', 'Log in with your name and email address. That way StudentBuddy feels like your own place.', 'Connecte-toi avec ton nom et ton adresse e-mail. StudentBuddy devient ainsi ton espace.'],
    ['StudentBuddy begroet je met je naam.', 'StudentBuddy greets you by name.', 'StudentBuddy t’accueille par ton nom.'],
    ['Je gegevens blijven op dit toestel. Er is geen wachtwoord nodig.', 'Your details stay on this device. No password needed.', 'Tes informations restent sur cet appareil. Aucun mot de passe nécessaire.'],
    ['Je kan je gegevens altijd aanpassen of uitloggen via de instellingen.', 'You can always change your details or log out in the settings.', 'Tu peux toujours modifier tes informations ou te déconnecter dans les paramètres.'],

    // Quotes
    ['Een reis van duizend mijl begint met één stap.', 'A journey of a thousand miles begins with a single step.', 'Un voyage de mille lieues commence par un pas.'],
    ['Grote dingen worden niet in een opwelling gedaan, maar door een reeks kleine dingen bij elkaar.', 'Great things are not done by impulse, but by a series of small things brought together.', 'Les grandes choses ne se font pas par impulsion, mais par une série de petites choses réunies.'],
    ['Elk nadeel heb z\'n voordeel.', 'Every disadvantage has its advantage.', 'Chaque inconvénient a son avantage.'],
    ['Onderwijs is het krachtigste wapen om de wereld te veranderen.', 'Education is the most powerful weapon which you can use to change the world.', 'L’éducation est l’arme la plus puissante pour changer le monde.'],
    ['Het is niet omdat de dingen moeilijk zijn dat we niet durven; het is omdat we niet durven dat ze moeilijk zijn.', 'It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.', 'Ce n’est pas parce que les choses sont difficiles que nous n’osons pas, c’est parce que nous n’osons pas qu’elles sont difficiles.'],
    ['Genialiteit is één procent inspiratie en negenennegentig procent transpiratie.', 'Genius is one percent inspiration and ninety-nine percent perspiration.', 'Le génie est fait d’un pour cent d’inspiration et de quatre-vingt-dix-neuf pour cent de transpiration.'],
    ['Het leven is als fietsen: om je evenwicht te bewaren, moet je blijven bewegen.', 'Life is like riding a bicycle: to keep your balance, you must keep moving.', 'La vie, c’est comme une bicyclette : il faut avancer pour ne pas perdre l’équilibre.'],
    ['Plannen zijn waardeloos, maar plannen maken is alles.', 'Plans are worthless, but planning is everything.', 'Les plans ne sont rien, la planification est tout.'],
    ['Je mist 100% van de schoten die je niet neemt.', 'You miss 100% of the shots you don\'t take.', 'Tu rates 100 % des tirs que tu ne tentes pas.'],
    ['Ik ben keer op keer mislukt in mijn leven. En daarom slaag ik.', 'I have failed over and over again in my life. And that is why I succeed.', 'J’ai échoué encore et encore dans ma vie. Et c’est pourquoi je réussis.'],
    ['De beste manier om de toekomst te voorspellen, is haar uit te vinden.', 'The best way to predict the future is to invent it.', 'La meilleure façon de prédire l’avenir, c’est de l’inventer.']
  ];

  // Teksten met een getal of naam erin
  var PATRONEN = [
    [/^(\d+) open taken van (\d+)$/, '$1 open tasks of $2', '$1 tâches ouvertes sur $2'],
    [/^(\d+) open taak van (\d+)$/, '$1 open task of $2', '$1 tâche ouverte sur $2'],
    [/^Afgewerkte pomodoro’s vandaag: (\d+)$/, 'Pomodoros completed today: $1', 'Pomodoros terminés aujourd’hui : $1'],
    [/^Studeerblok voorbij\. Neem nu (\d+) minuten pauze\.$/, 'Study session over. Take a $1-minute break now.', 'Session terminée. Fais maintenant une pause de $1 minutes.'],
    [/^Opgeslagen: (\d+) minuten studeren en (\d+) minuten pauze\.$/, 'Saved: $1 minutes of study and $2 minutes of break.', 'Enregistré : $1 minutes d’étude et $2 minutes de pause.'],
    [/^Bedankt, (.+)\. Je bericht is verzonden naar Team Big-5\.$/, 'Thank you, $1. Your message has been sent to Team Big-5.', 'Merci, $1. Ton message a été envoyé à Team Big-5.'],
    [/^Welkom, (.+)! Je bent ingelogd\.$/, 'Welcome, $1! You are logged in.', 'Bienvenue, $1 ! Tu es connecté.'],
    [/^Welkom terug, (.+)$/, 'Welcome back, $1', 'Bon retour, $1'],
    [/^Verlopen: (.+)$/, 'Overdue: $1', 'En retard : $1'],
    [/^Afvinken: (.+)$/, 'Tick off: $1', 'Cocher : $1'],
    [/^Verwijderen: (.+)$/, 'Delete: $1', 'Supprimer : $1']
  ];

  var index = TALEN.indexOf(taal);
  var woordenboek = {};
  LIJST.forEach(function (rij) { woordenboek[rij[0]] = rij[index]; });

  function vertaal(tekst, inMenu) {
    if (taal === 'nl' || !tekst) return tekst;
    var t = tekst.trim();
    if (!t) return tekst;
    var vertaling = (inMenu && woordenboek['nav:' + t]) || woordenboek[t];
    if (!vertaling) {
      var m = t.match(/^“(.+)”$/);                       // quote tussen aanhalingstekens
      if (m && woordenboek[m[1]]) vertaling = '“' + woordenboek[m[1]] + '”';
    }
    if (!vertaling) {
      var titel = t.match(/^(.+) \| StudentBuddy$/);       // paginatitel
      if (titel && woordenboek[titel[1]]) vertaling = woordenboek[titel[1]] + ' | StudentBuddy';
    }
    if (!vertaling) {
      var klok = t.match(/^(\d+:\d\d) · (.+)$/);           // pomodoro in de tabtitel
      if (klok && woordenboek[klok[2]]) vertaling = klok[1] + ' · ' + woordenboek[klok[2]];
    }
    if (!vertaling) {
      for (var i = 0; i < PATRONEN.length; i++) {
        if (PATRONEN[i][0].test(t)) { vertaling = t.replace(PATRONEN[i][0], PATRONEN[i][index]); break; }
      }
    }
    if (!vertaling || vertaling === t) return tekst;
    return tekst.replace(t, vertaling);
  }

  function overslaan(el) {
    return !el || el.closest('[translate="no"], script, style');
  }

  function vertaalTekstknoop(knoop) {
    var ouder = knoop.parentElement;
    if (overslaan(ouder) && ouder.nodeName !== 'TITLE') return;
    var nieuw = vertaal(knoop.nodeValue, ouder && ouder.closest('.nav-links'));
    if (nieuw !== knoop.nodeValue) knoop.nodeValue = nieuw;
  }

  var ATTRIBUTEN = ['placeholder', 'aria-label', 'title', 'alt'];
  function vertaalAttributen(el) {
    if (overslaan(el)) return;
    ATTRIBUTEN.forEach(function (a) {
      var w = el.getAttribute(a);
      if (w) { var n = vertaal(w); if (n !== w) el.setAttribute(a, n); }
    });
  }

  function vertaalBoom(wortel) {
    if (wortel.nodeType === 3) { vertaalTekstknoop(wortel); return; }
    if (wortel.nodeType !== 1) return;
    vertaalAttributen(wortel);
    var w = document.createTreeWalker(wortel, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var k;
    while ((k = w.nextNode())) {
      if (k.nodeType === 3) vertaalTekstknoop(k); else vertaalAttributen(k);
    }
  }

  window.SBVertaal = function (t) { return vertaal(t); };
  window.SBTaal = {
    huidige: function () { return taal; },
    zet: function (nieuw) {
      if (TALEN.indexOf(nieuw) < 0) return;
      try { localStorage.setItem(KEY, nieuw); } catch (e) {}
      window.location.reload();
    }
  };

  if (taal === 'nl') return;

  document.addEventListener('DOMContentLoaded', function () {
    vertaalBoom(document.head);
    vertaalBoom(document.body);
    new MutationObserver(function (wijzigingen) {
      wijzigingen.forEach(function (w) {
        if (w.type === 'characterData') vertaalTekstknoop(w.target);
        else if (w.type === 'attributes') vertaalAttributen(w.target);
        else w.addedNodes.forEach(vertaalBoom);
      });
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTEN });
  });
})();

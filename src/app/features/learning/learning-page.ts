import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface LearningLevel {
  title: string;
  description: string;
  number: number;
  topics: string[];
  objective: string;
  concept: string;
  why: string;
  advantages: string[];
  limitations: string[];
  architectureFiles: string[];
  communication: string;
  exampleTitle: string;
  exampleDescription: string;
  codeTs: string;
  codeHtml: string;
  codeCss: string;
  flow: string[];
  mistakes: string[];
  practices: string[];
  quiz: QuizQuestion;
}

const learningLevels: Record<string, LearningLevel> = {
  'angular-fundamentals': {
    title: 'Fondamentaux Angular',
    description: 'Maîtrisez les composants, modèles, liaisons et le flux de contrôle moderne.',
    number: 1,
    topics: ['Introduction', 'Composants', 'Modèles', 'Liaisons de données', 'Flux de contrôle moderne'],
    objective: 'Comprendre comment Angular associe TypeScript, modèles et métadonnées pour afficher une application.',
    concept: 'Un composant contrôle une partie précise de l’interface. Il possède son état et expose un modèle mis à jour par Angular.',
    why: 'Les composants divisent l’interface en éléments réutilisables et facilement compréhensibles.',
    advantages: ['Séparation claire des responsabilités', 'Blocs d’interface réutilisables', 'Bonne intégration du modèle et de TypeScript'],
    limitations: ['Une fragmentation excessive ajoute de la complexité', 'Une classe ou un modèle volumineux devient difficile à maintenir'],
    architectureFiles: ['app.ts', 'app.html', 'app.css', 'app.routes.ts'],
    communication: 'Le démarrage crée App, qui compose son modèle et son RouterOutlet. Les composants enfants reçoivent des données et émettent des événements.',
    exampleTitle: 'Compteur avec composant',
    exampleDescription: 'Un Signal conserve la valeur du compteur et le bouton la modifie depuis le modèle.',
    codeTs: `readonly count = signal(0);\n\nincrement(): void {\n  this.count.update(value => value + 1);\n}`,
    codeHtml: `<button (click)="increment()">Incrémenter</button>\n<p>Valeur : {{ count() }}</p>`,
    codeCss: `button {\n  border-radius: 8px;\n  background: var(--accent);\n}`,
    flow: ['L’utilisateur clique sur le bouton.', 'Angular appelle increment().', 'Le Signal est mis à jour.', 'Angular planifie la mise à jour du modèle.', 'La nouvelle valeur s’affiche.'],
    mistakes: ['Écrire count au lieu de count()', 'Modifier un Signal sans update() ou set()', 'Utiliser @for sans expression track stable'],
    practices: ['Garder les composants ciblés', 'Utiliser le flux de contrôle moderne', 'Suivre chaque élément @for avec une identité stable'],
    quiz: {
      question: 'Quel est le rôle d’un composant Angular ?',
      options: ['Stocker uniquement du CSS', 'Associer un état et un modèle', 'Remplacer le routeur Angular'],
      correctIndex: 1,
      explanation: 'Un composant possède l’état TypeScript et le comportement d’une partie du modèle.',
    },
  },
  'core-concepts': {
    title: 'Concepts essentiels',
    description: 'Utilisez les directives, pipes, services, l’injection de dépendances et les hooks de cycle de vie.',
    number: 2,
    topics: ['Composants autonomes', 'Directives', 'Pipes', 'Injection de dépendances', 'Hooks de cycle de vie'],
    objective: 'Structurer les comportements réutilisables hors d’un seul composant.',
    concept: 'Les composants autonomes, directives, pipes et services sont des blocs indépendants reliés par des API et l’injection de dépendances.',
    why: 'Angular sépare l’interface, les transformations, les comportements et les données partagées.',
    advantages: ['Logique partagée testable', 'Transformations réutilisables', 'Faible couplage grâce aux services'],
    limitations: ['Surcompliquer une petite fonctionnalité', 'Créer un service pour une valeur locale'],
    architectureFiles: ['core/services/', 'shared/components/', 'shared/pipes/', 'shared/directives/'],
    communication: 'Les composants injectent les services, les directives ajoutent du comportement et les pipes transforment les valeurs affichées.',
    exampleTitle: 'Visibilité d’une fonctionnalité',
    exampleDescription: 'L’état du composant décide si le panneau d’aide est visible.',
    codeTs: `readonly visible = signal(false);\n\ntoggle(): void {\n  this.visible.update(value => !value);\n}`,
    codeHtml: `<button (click)="toggle()">Afficher l’aide</button>\n@if (visible()) { <p>Angular est modulaire.</p> }`,
    codeCss: `p {\n  border-left: 3px solid var(--accent);\n}`,
    flow: ['L’utilisateur déclenche toggle().', 'Le Signal passe de false à true.', 'Le bloc @if est évalué.', 'Angular ajoute ou retire le panneau d’aide.'],
    mistakes: ['Injecter un service sans fournisseur', 'Placer l’accès aux données dans un composant de présentation', 'Muter directement les objets au lieu de remplacer l’état'],
    practices: ['Utiliser les services root pour les dépendances globales', 'Garder les composants orientés présentation', 'Exposer des API publiques typées'],
    quiz: {
      question: 'À quoi sert l’injection de dépendances ?',
      options: ['Fournir les dépendances sans construction manuelle', 'Compiler le CSS', 'Créer les URL du routeur'],
      correctIndex: 0,
      explanation: 'L’injecteur Angular résout les dépendances et fournit aux composants ou services les objets nécessaires.',
    },
  },
  'signals-rxjs': {
    title: 'Signals et RxJS',
    description: 'Associez un état local synchrone à des flux de données asynchrones.',
    number: 3,
    topics: ['signal()', 'computed()', 'effect()', 'Observables', 'Opérateurs RxJS'],
    objective: 'Choisir les Signals pour l’état synchrone de l’interface et RxJS pour les séquences asynchrones pilotées par événements.',
    concept: 'Les Signals suivent des valeurs lisibles et notifient leurs consommateurs. Les Observables RxJS représentent des flux pouvant émettre plusieurs valeurs.',
    why: 'Les applications Angular modernes ont besoin d’un état prévisible et d’un modèle pour HTTP, événements, minuteries et transformations complexes.',
    advantages: ['Mises à jour réactives précises', 'Composition asynchrone puissante', 'Interopérabilité entre les deux modèles'],
    limitations: ['RxJS demande un apprentissage', 'Les effects ne doivent pas remplacer le flux normal des événements'],
    architectureFiles: ['*.ts', 'computed() expressions', 'RxJS services', 'AsyncPipe'],
    communication: 'Un service expose un Observable ; un composant s’abonne ou le convertit en Signal. Les composants lisent directement leurs Signals locaux.',
    exampleTitle: 'État dérivé réactif',
    exampleDescription: 'Le total est automatiquement recalculé lorsque la quantité change.',
    codeTs: `readonly quantity = signal(2);\nreadonly total = computed(() => this.quantity() * 25);\n\nchange(quantity: number): void {\n  this.quantity.set(quantity);\n}`,
    codeHtml: `<input type="number" [value]="quantity()" (input)="change(+$any($event.target).value)">\n<p>Total : {{ total() }} €</p>`,
    codeCss: `.total { font-variant-numeric: tabular-nums; }`,
    flow: ['Le Signal quantity change.', 'Le Signal computed est invalidé.', 'Angular lit total().', 'Le total affiché est recalculé.'],
    mistakes: ['Utiliser effect() pour copier un état dans un autre Signal', 'Créer des abonnements qui fuient', 'Utiliser RxJS alors qu’une valeur synchrone locale suffit'],
    practices: ['Utiliser computed pour les dérivations', 'Se désabonner ou utiliser takeUntilDestroyed()', 'Réserver les Observables aux flux et opérations asynchrones'],
    quiz: {
      question: 'Que choisir généralement pour un état local synchrone ?',
      options: ['Un Signal', 'Un BehaviorSubject dans chaque composant', 'Une requête DOM manuelle'],
      correctIndex: 0,
      explanation: 'Les Signals sont conçus pour l’état de l’interface Angular et offrent des lectures réactives directes.',
    },
  },
  routing: {
    title: 'Routage',
    description: 'Configurez la navigation, les paramètres, les vues imbriquées et le chargement paresseux.',
    number: 4,
    topics: ['Configuration des routes', 'RouterLink', 'Paramètres de route', 'Routes imbriquées', 'Chargement paresseux'],
    objective: 'Associer les URL aux composants autonomes chargés à la demande.',
    concept: 'Le routeur lit l’URL, sélectionne la définition correspondante et affiche le composant dans un RouterOutlet.',
    why: 'Le routage rend les vues accessibles par signet et permet la navigation sans recharger toute la page.',
    advantages: ['Pages enregistrables', 'Historique du navigateur', 'Chargement paresseux par fonctionnalité'],
    limitations: ['Un mauvais ordre masque certaines routes', 'Trop de sorties imbriquées deviennent difficiles à maintenir'],
    architectureFiles: ['app.routes.ts', 'app.routes.server.ts', 'app-shell.html', 'feature routes'],
    communication: 'RouterLink crée la navigation ; RouterOutlet affiche le composant actif ; ActivatedRoute fournit les paramètres.',
    exampleTitle: 'Page sensible à la route',
    exampleDescription: 'La page lit le paramètre du niveau et sélectionne le contenu correspondant.',
    codeTs: `const level = this.route.snapshot.paramMap.get('level');`,
    codeHtml: `<a routerLink="/learning/routing">Routage</a>\n<router-outlet />`,
    codeCss: `a.active { color: var(--accent); }`,
    flow: ['L’utilisateur sélectionne un RouterLink.', 'Le routeur met à jour l’URL.', 'La correspondance sélectionne la route.', 'Angular charge le composant si nécessaire.', 'RouterOutlet affiche la page.'],
    mistakes: ['Utiliser href au lieu de routerLink', 'Placer la route joker avant les routes précises', 'Oublier que les paramètres peuvent changer'],
    practices: ['Utiliser des routes paresseuses', 'Déclarer la route joker en dernier', 'Réagir aux changements de paramMap'],
    quiz: {
      question: 'Où Angular affiche-t-il le composant routé actif ?',
      options: ['Dans un RouterOutlet', 'Dans localStorage', 'Dans angular.json'],
      correctIndex: 0,
      explanation: 'RouterOutlet est l’emplacement réservé dans le modèle pour afficher la sortie des routes.',
    },
  },
  forms: {
    title: 'Formulaires',
    description: 'Créez des saisies accessibles, typées et validées.',
    number: 5,
    topics: ['Formulaires pilotés par modèle', 'Formulaires réactifs', 'FormControl', 'Validateurs', 'Gestion des erreurs'],
    objective: 'Collecter et valider les saisies avec un état explicite et des contrôles typés.',
    concept: 'Les formulaires réactifs utilisent FormControl et FormGroup comme source de vérité. Les formulaires pilotés par modèle délèguent davantage au modèle.',
    why: 'Les formulaires nécessitent validation, changements d’état, soumission et messages d’erreur accessibles.',
    advantages: ['État réactif explicite', 'Validateurs composables', 'Adaptés aux formulaires dynamiques'],
    limitations: ['Les formulaires réactifs demandent plus de configuration', 'Les formulaires pilotés deviennent difficiles à tester à grande échelle'],
    architectureFiles: ['ReactiveFormBuilder', 'FormControl', 'FormGroup', 'Custom validators'],
    communication: 'Le composant crée les contrôles, lie le formulaire, lit les valeurs et gère la soumission.',
    exampleTitle: 'Champ de nom validé',
    exampleDescription: 'Un nom est accepté seulement lorsqu’il contient au moins trois caractères.',
    codeTs: `readonly name = signal('');\n\nisValid(): boolean {\n  return this.name().trim().length >= 3;\n}`,
    codeHtml: `<input [value]="name()" (input)="name.set($any($event.target).value)" />\n@if (!isValid()) { <p>Saisissez 3 caractères.</p> }`,
    codeCss: `input[aria-invalid='true'] { border-color: var(--danger); }`,
    flow: ['L’utilisateur saisit du texte.', 'Le gestionnaire met à jour le Signal ou FormControl.', 'Angular exécute la validation.', 'L’état valide ou invalide est mis à jour.', 'Le modèle affiche le retour.'],
    mistakes: ['Se fier uniquement à la validation visuelle', 'Désactiver la soumission sans explication', 'Lire ou modifier les valeurs hors des formulaires Angular'],
    practices: ['Utiliser les éléments label', 'Conserver la validation près des définitions', 'Afficher les erreurs après interaction'],
    quiz: {
      question: 'Quel élément représente la valeur d’une saisie dans un formulaire réactif ?',
      options: ['FormControl', 'RouterOutlet', 'HttpInterceptor'],
      correctIndex: 0,
      explanation: 'FormControl suit la valeur et l’état de validation d’un seul contrôle.',
    },
  },
  'http-apis': {
    title: 'HTTP et API',
    description: 'Demandez des données au serveur et gérez chargement, succès et erreurs.',
    number: 6,
    topics: ['HttpClient', 'GET et mutations', 'Intercepteurs', 'Gestion des erreurs', 'Pagination'],
    objective: 'Utiliser HttpClient via un service typé et afficher clairement l’état de l’interface.',
    concept: 'HttpClient envoie les requêtes et retourne des Observables. Les services isolent les détails de l’API.',
    why: 'Les opérations HTTP sont asynchrones et nécessitent annulation, gestion des erreurs et indicateur de chargement.',
    advantages: ['API de service typée', 'Intercepteurs composables', 'Annulation et opérateurs Observable'],
    limitations: ['HTTP ajoute latence et risques d’échec', 'Les Observables doivent être conservés ou annulés'],
    architectureFiles: ['app.config.ts', 'core/interceptors/', 'features/*/services/', 'environment files'],
    communication: 'Un composant appelle un service. Celui-ci configure HttpClient et transforme la réponse. Le composant gère chargement et erreurs.',
    exampleTitle: 'État de chargement',
    exampleDescription: 'Un bouton simule une requête API asynchrone et affiche l’état de chargement.',
    codeTs: `readonly loading = signal(false);\n\nasync load(): Promise<void> {\n  this.loading.set(true);\n  await new Promise(resolve => setTimeout(resolve, 700));\n  this.loading.set(false);\n}`,
    codeHtml: `<button [disabled]="loading()" (click)="load()">\n  {{ loading() ? 'Chargement...' : 'Charger les données' }}\n</button>`,
    codeCss: `button:disabled { opacity: 0.6; cursor: wait; }`,
    flow: ['Le composant appelle une méthode du service.', 'HttpClient démarre la requête.', 'loading devient true.', 'Une réponse ou une erreur arrive.', 'Le modèle affiche les données ou l’erreur.'],
    mistakes: ['Afficher le succès sans gérer les erreurs', 'Déclencher des requêtes répétées sans annulation', 'Placer les URL directement dans les composants'],
    practices: ['Utiliser des modèles de réponse typés', 'Utiliser des intercepteurs fonctionnels', 'Représenter explicitement chargement, succès et erreur'],
    quiz: {
      question: 'Où placer généralement les détails de requête HttpClient ?',
      options: ['Dans un service API réutilisable', 'Directement dans chaque modèle', 'Dans le CSS'],
      correctIndex: 0,
      explanation: 'Les services API centralisent les points d’accès et permettent aux composants de rester centrés sur l’interface.',
    },
  },
  'advanced-angular': {
    title: 'Angular avancé',
    description: 'Améliorez les performances, le rendu serveur et préparez la mise en production.',
    number: 7,
    topics: ['Détection des changements', 'SSR', 'Pré-rendu', 'Tests', 'Déploiement'],
    objective: 'Construire des applications Angular maintenables et prêtes pour la production.',
    concept: 'Angular avancé associe stratégie de détection, SSR/hydratation, tests et configuration de build.',
    why: 'Une application professionnelle doit rester rapide, accessible, testable et fiable dans tous les environnements.',
    advantages: ['Meilleur premier rendu et référencement avec le SSR', 'Détection des changements plus prévisible', 'Mises en production plus sûres'],
    limitations: ['Le SSR introduit des différences serveur/navigateur', 'Le pré-rendu nécessite des routes définies'],
    architectureFiles: ['app.config.ts', 'app.config.server.ts', 'app.routes.server.ts', 'main.server.ts', 'server.ts'],
    communication: 'Le démarrage serveur fusionne les fournisseurs navigateur et serveur. Les routes choisissent pré-rendu ou rendu serveur.',
    exampleTitle: 'Vérification de compatibilité SSR',
    exampleDescription: 'Utilisez la liste pour vérifier que les API navigateur sont protégées.',
    codeTs: `if (isPlatformBrowser(this.platformId)) {\n  document.documentElement.dataset.theme = 'dark';\n}`,
    codeHtml: `<div [class.ready]="browserSafe()">Accès navigateur compatible SSR</div>`,
    codeCss: `.ready { border-color: var(--success); }`,
    flow: ['Angular démarre sur le serveur.', 'Les fournisseurs serveur préparent le rendu.', 'Les API navigateur sont protégées.', 'Le navigateur hydrate la réponse.', 'Les interactions client continuent normalement.'],
    mistakes: ['Lire window ou document pendant l’initialisation serveur', 'Pré-rendre automatiquement toutes les routes dynamiques', 'Tester uniquement la version navigateur'],
    practices: ['Protéger les API navigateur', 'Tester le SSR et le build de production', 'Utiliser des tests stables de routes et de composants'],
    quiz: {
      question: 'Pourquoi faut-il protéger l’accès direct à window ?',
      options: ['Il peut être absent pendant le rendu serveur', 'Il désactive TypeScript', 'Il est plus lent dans le CSS'],
      correctIndex: 0,
      explanation: 'window et document sont des objets navigateur absents dans un environnement d’exécution uniquement serveur.',
    },
  },
};

@Component({
  selector: 'app-learning-page',
  imports: [RouterLink],
  templateUrl: './learning-page.html',
  styleUrl: './learning-page.css',
})
export class LearningPage {
  private readonly route = inject(ActivatedRoute);

  readonly levelSlug = signal(
    this.route.snapshot.paramMap.get('level') ?? '',
  );

  constructor() {
    this.route.paramMap.subscribe((params) => {
      this.levelSlug.set(params.get('level') ?? '');
    });
  }

  readonly level = computed(
    () =>
      learningLevels[this.levelSlug()] ?? learningLevels['angular-fundamentals'],
  );

  readonly exampleValue = signal(0);
  readonly exampleActive = signal(false);
  readonly formName = signal('');
  readonly httpLoading = signal(false);
  readonly selectedAnswer = signal<number | null>(null);
  readonly quizSubmitted = signal(false);

  runExample(): void {
    if (this.levelSlug() === 'http-apis') {
      if (this.httpLoading()) {
        return;
      }

      this.httpLoading.set(true);
      setTimeout(() => {
        this.httpLoading.set(false);
        this.exampleValue.set(1);
      }, 700);
      return;
    }

    if (this.levelSlug() === 'core-concepts') {
      this.exampleActive.update((active) => !active);
      return;
    }

    this.exampleValue.update((value) => value + 1);
  }

  resetExample(): void {
    this.exampleValue.set(0);
    this.exampleActive.set(false);
    this.httpLoading.set(false);
  }

  selectAnswer(index: number): void {
    this.selectedAnswer.set(index);
    this.quizSubmitted.set(false);
  }

  submitQuiz(): void {
    this.quizSubmitted.set(true);
  }

  readonly quizIsCorrect = computed(() => {
    if (!this.quizSubmitted()) {
      return null;
    }

    return this.selectedAnswer() === this.level().quiz.correctIndex;
  });
}

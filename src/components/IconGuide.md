# Guide des Icônes TechOpportunités

## Philosophie de Design

Notre système d'icônes suit une approche moderne et professionnelle inspirée de LinkedIn, avec des icônes cohérentes et accessibles.

## Principes de Design

### 1. Cohérence
- Toutes les icônes utilisent le même style (outline)
- Taille standard : `w-5 h-5` (20px)
- Tailles spéciales : `w-4 h-4` (16px) pour les petits éléments, `w-6 h-6` (24px) pour les titres

### 2. Couleurs
- **Rouge principal** : `text-red-500` / `text-red-600` pour les actions principales
- **Gris neutre** : `text-gray-500` / `text-gray-400` pour les éléments secondaires
- **Couleurs contextuelles** :
  - Succès : `text-green-500`
  - Erreur : `text-red-500`
  - Information : `text-blue-500`
  - Avertissement : `text-yellow-500`

### 3. Utilisation par Contexte

#### Navigation
- `HomeIcon` : Page d'accueil
- `Squares2X2Icon` : Catégories
- `ChartBarIcon` : Statistiques
- `UserCircleIcon` : Profil

#### Actions
- `SearchIcon` : Recherche
- `PlusCircleIcon` : Ajouter/Créer
- `PencilSquareIcon` : Modifier
- `TrashIcon` : Supprimer

#### Données et Contenu
- `DocumentTextIcon` : Documents/CV
- `ClipboardListIcon` : Listes/Détails
- `PresentationChartBarIcon` : Graphiques
- `DatabaseIcon` : Données

#### Communication
- `EnvelopeIcon` : Email
- `PhoneIcon` : Téléphone
- `BellIcon` : Notifications
- `ChatBubbleLeftRightIcon` : Messages

#### Localisation et Temps
- `MapPinIcon` : Localisation
- `GlobeAltIcon` : International/Langue
- `CalendarIcon` : Dates
- `ClockIcon` : Temps

## Exemples d'Utilisation

```jsx
// Titre de section avec icône
<h2 className="flex items-center text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
  <ChartBarIcon className="h-6 w-6 mr-2 text-red-500" />
  Statistiques
</h2>

// Bouton avec icône
<button className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
  <PlusCircleIcon className="h-5 w-5 mr-2" />
  Ajouter
</button>

// Information avec icône
<div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
  <MapPinIcon className="h-4 w-4 mr-1" />
  Paris, France
</div>
```

## Migration des Emojis

### Avant (Emojis)
- 📋 → `ClipboardListIcon`
- 💻 → `ComputerDesktopIcon`
- 📊 → `PresentationChartBarIcon`
- 🔄 → `RefreshIcon`
- 📈 → `DatabaseIcon`

### Après (Icônes)
Les icônes modernes offrent :
- Meilleure accessibilité
- Cohérence visuelle
- Adaptation au thème sombre/clair
- Professionnalisme accru
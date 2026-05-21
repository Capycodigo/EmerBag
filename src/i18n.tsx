import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';

// ─── Types ───
type Params = Record<string, string | number>;
type TranslationFn = (key: string, params?: Params) => string;

interface LanguageContextValue {
  language: string;
  setLanguage: (lang: string) => void;
  t: TranslationFn;
}

// ─── Available languages ───
export const LANGUAGES = [
  { code: 'es', name: 'Español' },
  { code: 'en', name: 'English' },
  { code: 'ca', name: 'Català' },
  { code: 'fr', name: 'Français' },
  { code: 'pt', name: 'Português' },
  { code: 'de', name: 'Deutsch' },
];

// ─── Translations ───
const translations: Record<string, Record<string, string>> = {
  // ════════════════════════════════════════
  // ESPAÑOL
  // ════════════════════════════════════════
  es: {
    // Menu
    'menu.theme': 'Tema',
    'menu.language': 'Idioma',
    'menu.import': 'Importar datos',
    'menu.export': 'Exportar datos',
    'theme.light': 'Claro',
    'theme.dark': 'Oscuro',
    'theme.auto': 'Auto',

    // Welcome
    'welcome.title': '¡Bienvenido a EmerBag!',
    'welcome.desc': 'Gestiona tus mochilas de emergencia. Controla los productos y sus fechas de caducidad para estar siempre preparado.',
    'welcome.cta': 'Crear mi primera mochila',

    // Backpack
    'backpack.new': 'Nueva mochila',
    'backpack.add': 'Añadir mochila',
    'backpack.namePlaceholder': 'Ej: Mochila familiar',
    'backpack.icon': 'Icono',
    'backpack.color': 'Color',
    'backpack.deleteConfirm': '¿Eliminar "{name}"?',
    'backpack.products_zero': '0 productos',
    'backpack.products_one': '1 producto',
    'backpack.products_other': '{count} productos',
    'backpack.expired_one': '{count} caducado',
    'backpack.expired_other': '{count} caducados',
    'backpack.expiringSoon': '{count} por caducar',

    // Stats
    'stats.expired': 'Caducados',
    'stats.expiring': 'Por caducar',
    'stats.valid': 'Vigentes',

    // Sort & Filter
    'sort.expiry': 'Ordenar por caducidad',
    'sort.name': 'Ordenar por nombre',
    'sort.category': 'Ordenar por categoría',
    'sort.added': 'Ordenar por fecha de entrada',
    'filter.clear': 'Limpiar filtro',

    // Search
    'search.placeholder': 'Buscar productos...',
    'search.noResults': 'No se encontraron productos',

    // Empty state
    'empty.title': 'Tu mochila está vacía',
    'empty.subtitle': 'Añade productos para empezar a controlar tu mochila',

    // Product
    'product.deleteConfirm': '¿Eliminar este producto?',

    // Form
    'form.barcode': '📷 Código de barras (opcional)',
    'form.barcodePlaceholder': 'Introduce o escanea el código',
    'form.lookup': 'Buscar producto por código',
    'form.searching': 'Buscando...',
    'form.notFound': 'Producto no encontrado en la base de datos',
    'form.productName': 'Nombre del producto *',
    'form.namePlaceholder': 'Ej: Botella de agua 1.5L',
    'form.category': 'Categoría',
    'form.quantity': 'Cantidad',
    'form.expiryDate': 'Fecha de caducidad',
    'form.removeExpiry': 'Quitar fecha de caducidad',
    'form.notes': 'Notas (opcional)',
    'form.notesPlaceholder': 'Ej: Comprado en el supermercado, lote 2024...',
    'form.addProduct': 'Añadir producto',
    'form.saveChanges': 'Guardar cambios',

    // Scanner
    'scanner.title': 'Escanear código',
    'scanner.point': 'Apunta al código de barras',
    'scanner.auto': 'Se detectará automáticamente',
    'scanner.manual': 'Introducir código manualmente',
    'scanner.manualLabel': 'Introduce el código de barras manualmente:',
    'scanner.placeholder': 'Ej: 8410032002002',
    'scanner.permissionError': 'Se necesita permiso para acceder a la cámara.\nPermite el acceso en los ajustes del navegador.',
    'scanner.notFoundError': 'No se ha encontrado ninguna cámara en este dispositivo.\nPuedes introducir el código manualmente.',
    'scanner.busyError': 'La cámara está siendo usada por otra aplicación.\nCierra otras apps y vuelve a intentar.',
    'scanner.genericError': 'No se pudo iniciar la cámara.\nPuedes introducir el código manualmente.',

    // Categories
    'cat.water': 'Agua',
    'cat.food': 'Alimentación',
    'cat.medicine': 'Medicinas',
    'cat.hygiene': 'Higiene',
    'cat.tools': 'Herramientas',
    'cat.documents': 'Documentos',
    'cat.clothing': 'Ropa',
    'cat.electronics': 'Electrónica',
    'cat.other': 'Otros',

    // Expiry
    'expiry.none': 'Sin caducidad',
    'expiry.today': 'Caduca hoy',
    'expiry.tomorrow': 'Caduca mañana',
    'expiry.inDays': 'Caduca en {days} días',
    'expiry.inMonths': 'Caduca en {months} meses',
    'expiry.inYears': 'Caduca en {years} años',
    'expiry.yesterday': 'Caducó ayer',
    'expiry.daysAgo': 'Caducó hace {days} días',
    'expiry.monthsAgo': 'Caducó hace {months} meses',
    'expiry.yearsAgo': 'Caducó hace {years} años',

    // Errors
    'error.offline': 'Sin conexión a internet',
    'error.timeout': 'Tiempo de espera agotado',
    'error.server': 'Error del servidor',
    'error.connection': 'Error de conexión',
    'error.invalidFile': 'Formato de archivo inválido',
    'error.readFile': 'Error al leer el archivo',

    // Toasts
    'toast.backpackCreated': 'Mochila creada',
    'toast.backpackDeleted': 'Mochila eliminada',
    'toast.backpackUpdated': 'Mochila actualizada',
    'toast.productAdded': 'Producto añadido',
    'toast.productUpdated': 'Producto actualizado',
    'toast.productDeleted': 'Producto eliminado',
    'toast.exported': 'Datos exportados correctamente',
    'toast.noData': 'No hay datos para exportar',
    'toast.imported': 'Datos importados: {count} mochilas nuevas',
    'toast.scanned': 'Código escaneado: {code}',

    // Nav
    'nav.addProduct': 'Añadir producto',
    'nav.editProduct': 'Editar producto',

    // Common
    'common.name': 'Nombre',
    'common.cancel': 'Cancelar',
    'common.create': 'Crear',
    'common.delete': 'Eliminar',
    'common.close': 'Cerrar',

    // Offline
    'offline.message': 'Sin conexión — La app sigue funcionando',
  },

  // ════════════════════════════════════════
  // ENGLISH
  // ════════════════════════════════════════
  en: {
    'menu.theme': 'Theme',
    'menu.language': 'Language',
    'menu.import': 'Import data',
    'menu.export': 'Export data',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.auto': 'Auto',

    'welcome.title': 'Welcome to EmerBag!',
    'welcome.desc': 'Manage your emergency backpacks. Track products and expiry dates to always be prepared.',
    'welcome.cta': 'Create my first backpack',

    'backpack.new': 'New backpack',
    'backpack.add': 'Add backpack',
    'backpack.namePlaceholder': 'E.g: Family backpack',
    'backpack.icon': 'Icon',
    'backpack.color': 'Color',
    'backpack.deleteConfirm': 'Delete "{name}"?',
    'backpack.products_zero': '0 products',
    'backpack.products_one': '1 product',
    'backpack.products_other': '{count} products',
    'backpack.expired_one': '{count} expired',
    'backpack.expired_other': '{count} expired',
    'backpack.expiringSoon': '{count} expiring soon',

    'stats.expired': 'Expired',
    'stats.expiring': 'Expiring',
    'stats.valid': 'Valid',

    'sort.expiry': 'Sort by expiry',
    'sort.name': 'Sort by name',
    'sort.category': 'Sort by category',
    'sort.added': 'Sort by date added',
    'filter.clear': 'Clear filter',

    'search.placeholder': 'Search products...',
    'search.noResults': 'No products found',

    'empty.title': 'Your backpack is empty',
    'empty.subtitle': 'Add products to start managing your backpack',

    'product.deleteConfirm': 'Delete this product?',

    'form.barcode': '📷 Barcode (optional)',
    'form.barcodePlaceholder': 'Enter or scan barcode',
    'form.lookup': 'Look up product by code',
    'form.searching': 'Searching...',
    'form.notFound': 'Product not found in database',
    'form.productName': 'Product name *',
    'form.namePlaceholder': 'E.g: Water bottle 1.5L',
    'form.category': 'Category',
    'form.quantity': 'Quantity',
    'form.expiryDate': 'Expiry date',
    'form.removeExpiry': 'Remove expiry date',
    'form.notes': 'Notes (optional)',
    'form.notesPlaceholder': 'E.g: Bought at the store, batch 2024...',
    'form.addProduct': 'Add product',
    'form.saveChanges': 'Save changes',

    'scanner.title': 'Scan code',
    'scanner.point': 'Point at the barcode',
    'scanner.auto': 'It will be detected automatically',
    'scanner.manual': 'Enter code manually',
    'scanner.manualLabel': 'Enter the barcode manually:',
    'scanner.placeholder': 'E.g: 8410032002002',
    'scanner.permissionError': 'Camera permission is required.\nAllow access in your browser settings.',
    'scanner.notFoundError': 'No camera found on this device.\nYou can enter the code manually.',
    'scanner.busyError': 'Camera is being used by another app.\nClose other apps and try again.',
    'scanner.genericError': 'Could not start camera.\nYou can enter the code manually.',

    'cat.water': 'Water',
    'cat.food': 'Food',
    'cat.medicine': 'Medicine',
    'cat.hygiene': 'Hygiene',
    'cat.tools': 'Tools',
    'cat.documents': 'Documents',
    'cat.clothing': 'Clothing',
    'cat.electronics': 'Electronics',
    'cat.other': 'Other',

    'expiry.none': 'No expiry date',
    'expiry.today': 'Expires today',
    'expiry.tomorrow': 'Expires tomorrow',
    'expiry.inDays': 'Expires in {days} days',
    'expiry.inMonths': 'Expires in {months} months',
    'expiry.inYears': 'Expires in {years} years',
    'expiry.yesterday': 'Expired yesterday',
    'expiry.daysAgo': 'Expired {days} days ago',
    'expiry.monthsAgo': 'Expired {months} months ago',
    'expiry.yearsAgo': 'Expired {years} years ago',

    'error.offline': 'No internet connection',
    'error.timeout': 'Request timed out',
    'error.server': 'Server error',
    'error.connection': 'Connection error',
    'error.invalidFile': 'Invalid file format',
    'error.readFile': 'Error reading file',

    'toast.backpackCreated': 'Backpack created',
    'toast.backpackDeleted': 'Backpack deleted',
    'toast.backpackUpdated': 'Backpack updated',
    'toast.productAdded': 'Product added',
    'toast.productUpdated': 'Product updated',
    'toast.productDeleted': 'Product deleted',
    'toast.exported': 'Data exported successfully',
    'toast.noData': 'No data to export',
    'toast.imported': 'Data imported: {count} new backpacks',
    'toast.scanned': 'Code scanned: {code}',

    'nav.addProduct': 'Add product',
    'nav.editProduct': 'Edit product',

    'common.name': 'Name',
    'common.cancel': 'Cancel',
    'common.create': 'Create',
    'common.delete': 'Delete',
    'common.close': 'Close',

    'offline.message': 'No connection — App still works',
  },

  // ════════════════════════════════════════
  // CATALÀ
  // ════════════════════════════════════════
  ca: {
    'menu.theme': 'Tema',
    'menu.language': 'Idioma',
    'menu.import': 'Importar dades',
    'menu.export': 'Exportar dades',
    'theme.light': 'Clar',
    'theme.dark': 'Fosc',
    'theme.auto': 'Auto',

    'welcome.title': 'Benvingut a EmerBag!',
    'welcome.desc': 'Gestiona les teves motxilles d\'emergència. Controla els productes i les dates de caducitat per estar sempre preparat.',
    'welcome.cta': 'Crear la meva primera motxilla',

    'backpack.new': 'Nova motxilla',
    'backpack.add': 'Afegir motxilla',
    'backpack.namePlaceholder': 'Ex: Motxilla familiar',
    'backpack.icon': 'Icona',
    'backpack.color': 'Color',
    'backpack.deleteConfirm': 'Eliminar "{name}"?',
    'backpack.products_zero': '0 productes',
    'backpack.products_one': '1 producte',
    'backpack.products_other': '{count} productes',
    'backpack.expired_one': '{count} caducat',
    'backpack.expired_other': '{count} caducats',
    'backpack.expiringSoon': '{count} per caducar',

    'stats.expired': 'Caducats',
    'stats.expiring': 'Per caducar',
    'stats.valid': 'Vigents',

    'sort.expiry': 'Ordenar per caducitat',
    'sort.name': 'Ordenar per nom',
    'sort.category': 'Ordenar per categoria',
    'sort.added': 'Ordenar per data d\'entrada',
    'filter.clear': 'Netejar filtre',

    'search.placeholder': 'Cercar productes...',
    'search.noResults': 'No s\'han trobat productes',

    'empty.title': 'La teva motxilla és buida',
    'empty.subtitle': 'Afegeix productes per començar a controlar la teva motxilla',

    'product.deleteConfirm': 'Eliminar aquest producte?',

    'form.barcode': '📷 Codi de barres (opcional)',
    'form.barcodePlaceholder': 'Introdueix o escaneja el codi',
    'form.lookup': 'Cercar producte per codi',
    'form.searching': 'Cercant...',
    'form.notFound': 'Producte no trobat a la base de dades',
    'form.productName': 'Nom del producte *',
    'form.namePlaceholder': 'Ex: Ampolla d\'aigua 1.5L',
    'form.category': 'Categoria',
    'form.quantity': 'Quantitat',
    'form.expiryDate': 'Data de caducitat',
    'form.removeExpiry': 'Treure data de caducitat',
    'form.notes': 'Notes (opcional)',
    'form.notesPlaceholder': 'Ex: Comprat al supermercat, lot 2024...',
    'form.addProduct': 'Afegir producte',
    'form.saveChanges': 'Desar canvis',

    'scanner.title': 'Escanejar codi',
    'scanner.point': 'Apunta al codi de barres',
    'scanner.auto': 'Es detectarà automàticament',
    'scanner.manual': 'Introduir codi manualment',
    'scanner.manualLabel': 'Introdueix el codi de barres manualment:',
    'scanner.placeholder': 'Ex: 8410032002002',
    'scanner.permissionError': 'Cal permís per accedir a la càmera.\nPermet l\'accés a la configuració del navegador.',
    'scanner.notFoundError': 'No s\'ha trobat cap càmera en aquest dispositiu.\nPots introduir el codi manualment.',
    'scanner.busyError': 'La càmera està sent utilitzada per una altra aplicació.\nTanca les altres apps i torna-ho a provar.',
    'scanner.genericError': 'No s\'ha pogut iniciar la càmera.\nPots introduir el codi manualment.',

    'cat.water': 'Aigua',
    'cat.food': 'Alimentació',
    'cat.medicine': 'Medicaments',
    'cat.hygiene': 'Higiene',
    'cat.tools': 'Eines',
    'cat.documents': 'Documents',
    'cat.clothing': 'Roba',
    'cat.electronics': 'Electrònica',
    'cat.other': 'Altres',

    'expiry.none': 'Sense caducitat',
    'expiry.today': 'Caduca avui',
    'expiry.tomorrow': 'Caduca demà',
    'expiry.inDays': 'Caduca en {days} dies',
    'expiry.inMonths': 'Caduca en {months} mesos',
    'expiry.inYears': 'Caduca en {years} anys',
    'expiry.yesterday': 'Va caducar ahir',
    'expiry.daysAgo': 'Va caducar fa {days} dies',
    'expiry.monthsAgo': 'Va caducar fa {months} mesos',
    'expiry.yearsAgo': 'Va caducar fa {years} anys',

    'error.offline': 'Sense connexió a internet',
    'error.timeout': 'Temps d\'espera esgotat',
    'error.server': 'Error del servidor',
    'error.connection': 'Error de connexió',
    'error.invalidFile': 'Format d\'arxiu invàlid',
    'error.readFile': 'Error en llegir l\'arxiu',

    'toast.backpackCreated': 'Motxilla creada',
    'toast.backpackDeleted': 'Motxilla eliminada',
    'toast.backpackUpdated': 'Motxilla actualitzada',
    'toast.productAdded': 'Producte afegit',
    'toast.productUpdated': 'Producte actualitzat',
    'toast.productDeleted': 'Producte eliminat',
    'toast.exported': 'Dades exportades correctament',
    'toast.noData': 'No hi ha dades per exportar',
    'toast.imported': 'Dades importades: {count} motxilles noves',
    'toast.scanned': 'Codi escanejat: {code}',

    'nav.addProduct': 'Afegir producte',
    'nav.editProduct': 'Editar producte',

    'common.name': 'Nom',
    'common.cancel': 'Cancel·lar',
    'common.create': 'Crear',
    'common.delete': 'Eliminar',
    'common.close': 'Tancar',

    'offline.message': 'Sense connexió — L\'app segueix funcionant',
  },

  // ════════════════════════════════════════
  // FRANÇAIS
  // ════════════════════════════════════════
  fr: {
    'menu.theme': 'Thème',
    'menu.language': 'Langue',
    'menu.import': 'Importer les données',
    'menu.export': 'Exporter les données',
    'theme.light': 'Clair',
    'theme.dark': 'Sombre',
    'theme.auto': 'Auto',

    'welcome.title': 'Bienvenue sur EmerBag !',
    'welcome.desc': 'Gérez vos sacs à dos d\'urgence. Suivez les produits et les dates de péremption pour être toujours prêt.',
    'welcome.cta': 'Créer mon premier sac',

    'backpack.new': 'Nouveau sac',
    'backpack.add': 'Ajouter un sac',
    'backpack.namePlaceholder': 'Ex : Sac familial',
    'backpack.icon': 'Icône',
    'backpack.color': 'Couleur',
    'backpack.deleteConfirm': 'Supprimer « {name} » ?',
    'backpack.products_zero': '0 produits',
    'backpack.products_one': '1 produit',
    'backpack.products_other': '{count} produits',
    'backpack.expired_one': '{count} périmé',
    'backpack.expired_other': '{count} périmés',
    'backpack.expiringSoon': '{count} bientôt périmé(s)',

    'stats.expired': 'Périmés',
    'stats.expiring': 'Bientôt',
    'stats.valid': 'Valides',

    'sort.expiry': 'Trier par péremption',
    'sort.name': 'Trier par nom',
    'sort.category': 'Trier par catégorie',
    'sort.added': 'Trier par date d\'ajout',
    'filter.clear': 'Effacer le filtre',

    'search.placeholder': 'Rechercher des produits...',
    'search.noResults': 'Aucun produit trouvé',

    'empty.title': 'Votre sac est vide',
    'empty.subtitle': 'Ajoutez des produits pour commencer à gérer votre sac',

    'product.deleteConfirm': 'Supprimer ce produit ?',

    'form.barcode': '📷 Code-barres (optionnel)',
    'form.barcodePlaceholder': 'Entrez ou scannez le code',
    'form.lookup': 'Rechercher le produit par code',
    'form.searching': 'Recherche...',
    'form.notFound': 'Produit non trouvé dans la base de données',
    'form.productName': 'Nom du produit *',
    'form.namePlaceholder': 'Ex : Bouteille d\'eau 1,5L',
    'form.category': 'Catégorie',
    'form.quantity': 'Quantité',
    'form.expiryDate': 'Date de péremption',
    'form.removeExpiry': 'Retirer la date de péremption',
    'form.notes': 'Notes (optionnel)',
    'form.notesPlaceholder': 'Ex : Acheté au supermarché, lot 2024...',
    'form.addProduct': 'Ajouter le produit',
    'form.saveChanges': 'Enregistrer',

    'scanner.title': 'Scanner le code',
    'scanner.point': 'Pointez vers le code-barres',
    'scanner.auto': 'Il sera détecté automatiquement',
    'scanner.manual': 'Entrer le code manuellement',
    'scanner.manualLabel': 'Entrez le code-barres manuellement :',
    'scanner.placeholder': 'Ex : 8410032002002',
    'scanner.permissionError': 'L\'accès à la caméra est requis.\nAutorisez l\'accès dans les paramètres du navigateur.',
    'scanner.notFoundError': 'Aucune caméra trouvée sur cet appareil.\nVous pouvez entrer le code manuellement.',
    'scanner.busyError': 'La caméra est utilisée par une autre application.\nFermez les autres apps et réessayez.',
    'scanner.genericError': 'Impossible de démarrer la caméra.\nVous pouvez entrer le code manuellement.',

    'cat.water': 'Eau',
    'cat.food': 'Alimentation',
    'cat.medicine': 'Médicaments',
    'cat.hygiene': 'Hygiène',
    'cat.tools': 'Outils',
    'cat.documents': 'Documents',
    'cat.clothing': 'Vêtements',
    'cat.electronics': 'Électronique',
    'cat.other': 'Autres',

    'expiry.none': 'Sans péremption',
    'expiry.today': 'Périme aujourd\'hui',
    'expiry.tomorrow': 'Périme demain',
    'expiry.inDays': 'Périme dans {days} jours',
    'expiry.inMonths': 'Périme dans {months} mois',
    'expiry.inYears': 'Périme dans {years} ans',
    'expiry.yesterday': 'Périmé hier',
    'expiry.daysAgo': 'Périmé il y a {days} jours',
    'expiry.monthsAgo': 'Périmé il y a {months} mois',
    'expiry.yearsAgo': 'Périmé il y a {years} ans',

    'error.offline': 'Pas de connexion internet',
    'error.timeout': 'Délai d\'attente dépassé',
    'error.server': 'Erreur du serveur',
    'error.connection': 'Erreur de connexion',
    'error.invalidFile': 'Format de fichier invalide',
    'error.readFile': 'Erreur de lecture du fichier',

    'toast.backpackCreated': 'Sac créé',
    'toast.backpackDeleted': 'Sac supprimé',
    'toast.backpackUpdated': 'Sac mis à jour',
    'toast.productAdded': 'Produit ajouté',
    'toast.productUpdated': 'Produit mis à jour',
    'toast.productDeleted': 'Produit supprimé',
    'toast.exported': 'Données exportées avec succès',
    'toast.noData': 'Aucune donnée à exporter',
    'toast.imported': 'Données importées : {count} nouveaux sacs',
    'toast.scanned': 'Code scanné : {code}',

    'nav.addProduct': 'Ajouter un produit',
    'nav.editProduct': 'Modifier le produit',

    'common.name': 'Nom',
    'common.cancel': 'Annuler',
    'common.create': 'Créer',
    'common.delete': 'Supprimer',
    'common.close': 'Fermer',

    'offline.message': 'Hors connexion — L\'app fonctionne toujours',
  },

  // ════════════════════════════════════════
  // PORTUGUÊS
  // ════════════════════════════════════════
  pt: {
    'menu.theme': 'Tema',
    'menu.language': 'Idioma',
    'menu.import': 'Importar dados',
    'menu.export': 'Exportar dados',
    'theme.light': 'Claro',
    'theme.dark': 'Escuro',
    'theme.auto': 'Auto',

    'welcome.title': 'Bem-vindo ao EmerBag!',
    'welcome.desc': 'Gere as suas mochilas de emergência. Controle os produtos e datas de validade para estar sempre preparado.',
    'welcome.cta': 'Criar a minha primeira mochila',

    'backpack.new': 'Nova mochila',
    'backpack.add': 'Adicionar mochila',
    'backpack.namePlaceholder': 'Ex: Mochila familiar',
    'backpack.icon': 'Ícone',
    'backpack.color': 'Cor',
    'backpack.deleteConfirm': 'Eliminar "{name}"?',
    'backpack.products_zero': '0 produtos',
    'backpack.products_one': '1 produto',
    'backpack.products_other': '{count} produtos',
    'backpack.expired_one': '{count} expirado',
    'backpack.expired_other': '{count} expirados',
    'backpack.expiringSoon': '{count} a expirar',

    'stats.expired': 'Expirados',
    'stats.expiring': 'A expirar',
    'stats.valid': 'Válidos',

    'sort.expiry': 'Ordenar por validade',
    'sort.name': 'Ordenar por nome',
    'sort.category': 'Ordenar por categoria',
    'sort.added': 'Ordenar por data de entrada',
    'filter.clear': 'Limpar filtro',

    'search.placeholder': 'Pesquisar produtos...',
    'search.noResults': 'Nenhum produto encontrado',

    'empty.title': 'A sua mochila está vazia',
    'empty.subtitle': 'Adicione produtos para começar a gerir a sua mochila',

    'product.deleteConfirm': 'Eliminar este produto?',

    'form.barcode': '📷 Código de barras (opcional)',
    'form.barcodePlaceholder': 'Introduza ou digitalize o código',
    'form.lookup': 'Pesquisar produto por código',
    'form.searching': 'A pesquisar...',
    'form.notFound': 'Produto não encontrado na base de dados',
    'form.productName': 'Nome do produto *',
    'form.namePlaceholder': 'Ex: Garrafa de água 1.5L',
    'form.category': 'Categoria',
    'form.quantity': 'Quantidade',
    'form.expiryDate': 'Data de validade',
    'form.removeExpiry': 'Remover data de validade',
    'form.notes': 'Notas (opcional)',
    'form.notesPlaceholder': 'Ex: Comprado no supermercado, lote 2024...',
    'form.addProduct': 'Adicionar produto',
    'form.saveChanges': 'Guardar alterações',

    'scanner.title': 'Digitalizar código',
    'scanner.point': 'Aponte para o código de barras',
    'scanner.auto': 'Será detetado automaticamente',
    'scanner.manual': 'Introduzir código manualmente',
    'scanner.manualLabel': 'Introduza o código de barras manualmente:',
    'scanner.placeholder': 'Ex: 8410032002002',
    'scanner.permissionError': 'É necessária permissão para aceder à câmara.\nPermita o acesso nas definições do navegador.',
    'scanner.notFoundError': 'Nenhuma câmara encontrada neste dispositivo.\nPode introduzir o código manualmente.',
    'scanner.busyError': 'A câmara está a ser utilizada por outra aplicação.\nFeche as outras apps e tente novamente.',
    'scanner.genericError': 'Não foi possível iniciar a câmara.\nPode introduzir o código manualmente.',

    'cat.water': 'Água',
    'cat.food': 'Alimentação',
    'cat.medicine': 'Medicamentos',
    'cat.hygiene': 'Higiene',
    'cat.tools': 'Ferramentas',
    'cat.documents': 'Documentos',
    'cat.clothing': 'Roupa',
    'cat.electronics': 'Eletrónica',
    'cat.other': 'Outros',

    'expiry.none': 'Sem validade',
    'expiry.today': 'Expira hoje',
    'expiry.tomorrow': 'Expira amanhã',
    'expiry.inDays': 'Expira em {days} dias',
    'expiry.inMonths': 'Expira em {months} meses',
    'expiry.inYears': 'Expira em {years} anos',
    'expiry.yesterday': 'Expirou ontem',
    'expiry.daysAgo': 'Expirou há {days} dias',
    'expiry.monthsAgo': 'Expirou há {months} meses',
    'expiry.yearsAgo': 'Expirou há {years} anos',

    'error.offline': 'Sem ligação à internet',
    'error.timeout': 'Tempo de espera esgotado',
    'error.server': 'Erro do servidor',
    'error.connection': 'Erro de ligação',
    'error.invalidFile': 'Formato de ficheiro inválido',
    'error.readFile': 'Erro ao ler o ficheiro',

    'toast.backpackCreated': 'Mochila criada',
    'toast.backpackDeleted': 'Mochila eliminada',
    'toast.backpackUpdated': 'Mochila atualizada',
    'toast.productAdded': 'Produto adicionado',
    'toast.productUpdated': 'Produto atualizado',
    'toast.productDeleted': 'Produto eliminado',
    'toast.exported': 'Dados exportados com sucesso',
    'toast.noData': 'Sem dados para exportar',
    'toast.imported': 'Dados importados: {count} mochilas novas',
    'toast.scanned': 'Código digitalizado: {code}',

    'nav.addProduct': 'Adicionar produto',
    'nav.editProduct': 'Editar produto',

    'common.name': 'Nome',
    'common.cancel': 'Cancelar',
    'common.create': 'Criar',
    'common.delete': 'Eliminar',
    'common.close': 'Fechar',

    'offline.message': 'Sem ligação — A app continua a funcionar',
  },

  // ════════════════════════════════════════
  // DEUTSCH
  // ════════════════════════════════════════
  de: {
    'menu.theme': 'Design',
    'menu.language': 'Sprache',
    'menu.import': 'Daten importieren',
    'menu.export': 'Daten exportieren',
    'theme.light': 'Hell',
    'theme.dark': 'Dunkel',
    'theme.auto': 'Auto',

    'welcome.title': 'Willkommen bei EmerBag!',
    'welcome.desc': 'Verwalte deine Notfallrucksäcke. Kontrolliere Produkte und Ablaufdaten, um immer vorbereitet zu sein.',
    'welcome.cta': 'Meinen ersten Rucksack erstellen',

    'backpack.new': 'Neuer Rucksack',
    'backpack.add': 'Rucksack hinzufügen',
    'backpack.namePlaceholder': 'Z.B.: Familienrucksack',
    'backpack.icon': 'Symbol',
    'backpack.color': 'Farbe',
    'backpack.deleteConfirm': '„{name}" löschen?',
    'backpack.products_zero': '0 Produkte',
    'backpack.products_one': '1 Produkt',
    'backpack.products_other': '{count} Produkte',
    'backpack.expired_one': '{count} abgelaufen',
    'backpack.expired_other': '{count} abgelaufen',
    'backpack.expiringSoon': '{count} läuft bald ab',

    'stats.expired': 'Abgelaufen',
    'stats.expiring': 'Bald fällig',
    'stats.valid': 'Gültig',

    'sort.expiry': 'Nach Ablaufdatum',
    'sort.name': 'Nach Name',
    'sort.category': 'Nach Kategorie',
    'sort.added': 'Nach Hinzufügedatum',
    'filter.clear': 'Filter löschen',

    'search.placeholder': 'Produkte suchen...',
    'search.noResults': 'Keine Produkte gefunden',

    'empty.title': 'Dein Rucksack ist leer',
    'empty.subtitle': 'Füge Produkte hinzu, um deinen Rucksack zu verwalten',

    'product.deleteConfirm': 'Dieses Produkt löschen?',

    'form.barcode': '📷 Barcode (optional)',
    'form.barcodePlaceholder': 'Code eingeben oder scannen',
    'form.lookup': 'Produkt per Code suchen',
    'form.searching': 'Suche...',
    'form.notFound': 'Produkt nicht in der Datenbank gefunden',
    'form.productName': 'Produktname *',
    'form.namePlaceholder': 'Z.B.: Wasserflasche 1,5L',
    'form.category': 'Kategorie',
    'form.quantity': 'Menge',
    'form.expiryDate': 'Ablaufdatum',
    'form.removeExpiry': 'Ablaufdatum entfernen',
    'form.notes': 'Notizen (optional)',
    'form.notesPlaceholder': 'Z.B.: Im Supermarkt gekauft, Charge 2024...',
    'form.addProduct': 'Produkt hinzufügen',
    'form.saveChanges': 'Änderungen speichern',

    'scanner.title': 'Code scannen',
    'scanner.point': 'Auf den Barcode zeigen',
    'scanner.auto': 'Wird automatisch erkannt',
    'scanner.manual': 'Code manuell eingeben',
    'scanner.manualLabel': 'Barcode manuell eingeben:',
    'scanner.placeholder': 'Z.B.: 8410032002002',
    'scanner.permissionError': 'Kamerazugriff erforderlich.\nErlaube den Zugriff in den Browsereinstellungen.',
    'scanner.notFoundError': 'Keine Kamera auf diesem Gerät gefunden.\nDu kannst den Code manuell eingeben.',
    'scanner.busyError': 'Die Kamera wird von einer anderen App verwendet.\nSchließe andere Apps und versuche es erneut.',
    'scanner.genericError': 'Kamera konnte nicht gestartet werden.\nDu kannst den Code manuell eingeben.',

    'cat.water': 'Wasser',
    'cat.food': 'Lebensmittel',
    'cat.medicine': 'Medikamente',
    'cat.hygiene': 'Hygiene',
    'cat.tools': 'Werkzeuge',
    'cat.documents': 'Dokumente',
    'cat.clothing': 'Kleidung',
    'cat.electronics': 'Elektronik',
    'cat.other': 'Sonstiges',

    'expiry.none': 'Kein Ablaufdatum',
    'expiry.today': 'Läuft heute ab',
    'expiry.tomorrow': 'Läuft morgen ab',
    'expiry.inDays': 'Läuft in {days} Tagen ab',
    'expiry.inMonths': 'Läuft in {months} Monaten ab',
    'expiry.inYears': 'Läuft in {years} Jahren ab',
    'expiry.yesterday': 'Gestern abgelaufen',
    'expiry.daysAgo': 'Vor {days} Tagen abgelaufen',
    'expiry.monthsAgo': 'Vor {months} Monaten abgelaufen',
    'expiry.yearsAgo': 'Vor {years} Jahren abgelaufen',

    'error.offline': 'Keine Internetverbindung',
    'error.timeout': 'Zeitüberschreitung',
    'error.server': 'Serverfehler',
    'error.connection': 'Verbindungsfehler',
    'error.invalidFile': 'Ungültiges Dateiformat',
    'error.readFile': 'Fehler beim Lesen der Datei',

    'toast.backpackCreated': 'Rucksack erstellt',
    'toast.backpackDeleted': 'Rucksack gelöscht',
    'toast.backpackUpdated': 'Rucksack aktualisiert',
    'toast.productAdded': 'Produkt hinzugefügt',
    'toast.productUpdated': 'Produkt aktualisiert',
    'toast.productDeleted': 'Produkt gelöscht',
    'toast.exported': 'Daten erfolgreich exportiert',
    'toast.noData': 'Keine Daten zum Exportieren',
    'toast.imported': 'Daten importiert: {count} neue Rucksäcke',
    'toast.scanned': 'Code gescannt: {code}',

    'nav.addProduct': 'Produkt hinzufügen',
    'nav.editProduct': 'Produkt bearbeiten',

    'common.name': 'Name',
    'common.cancel': 'Abbrechen',
    'common.create': 'Erstellen',
    'common.delete': 'Löschen',
    'common.close': 'Schließen',

    'offline.message': 'Keine Verbindung — App funktioniert weiterhin',
  },
};

// ─── Context ───
const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'emerbag_language';

function detectLanguage(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {}
  const browser = navigator.language?.substring(0, 2) || 'en';
  return translations[browser] ? browser : 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLangState] = useState(detectLanguage);

  const setLanguage = useCallback((lang: string) => {
    setLangState(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
    document.documentElement.lang = lang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, []);

  const t: TranslationFn = useCallback((key: string, params?: Params) => {
    let text = translations[language]?.[key] || translations['en']?.[key] || key;
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, String(v));
      });
    }
    return text;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
}

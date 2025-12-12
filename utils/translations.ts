
import { Language } from '../types';

const dictionary: Record<string, Record<Language, string>> = {
  // Navigation & General
  "Home": { en: "Home", ar: "الرئيسية", fr: "Accueil", de: "Startseite", ru: "Главная", it: "Home", zh: "首页", hi: "होम", es: "Inicio" },
  "Back to Homepage": { en: "Back to Homepage", ar: "العودة للرئيسية", fr: "Retour à l'accueil", de: "Zurück zur Startseite", ru: "На главную", it: "Torna alla Home", zh: "返回首页", hi: "होमपेज पर वापस", es: "Volver al Inicio" },
  "Generate": { en: "Generate", ar: "توليد", fr: "Générer", de: "Generieren", ru: "Создать", it: "Genera", zh: "生成", hi: "उत्पन्न करें", es: "Generar" },
  "Save": { en: "Save", ar: "حفظ", fr: "Enregistrer", de: "Speichern", ru: "Сохранить", it: "Salva", zh: "保存", hi: "सहेजें", es: "Guardar" },
  "Export": { en: "Export", ar: "تصدير", fr: "Exporter", de: "Exportieren", ru: "Экспорт", it: "Esporta", zh: "导出", hi: "निर्यात", es: "Exportar" },
  "Copy": { en: "Copy", ar: "نسخ", fr: "Copier", de: "Kopieren", ru: "Копировать", it: "Copia", zh: "复制", hi: "कॉपी", es: "Copiar" },
  "Copied": { en: "Copied", ar: "تم النسخ", fr: "Copié", de: "Kopiert", ru: "Скопировано", it: "Copiato", zh: "已复制", hi: "कॉपी किया गया", es: "Copiado" },
  "Download": { en: "Download", ar: "تحميل", fr: "Télécharger", de: "Herunterladen", ru: "Скачать", it: "Scarica", zh: "下载", hi: "डाउनलोड", es: "Descargar" },
  "Search": { en: "Search", ar: "بحث", fr: "Rechercher", de: "Suchen", ru: "Поиск", it: "Cerca", zh: "搜索", hi: "خोजें", es: "Buscar" },
  "Clear": { en: "Clear", ar: "مسح", fr: "Effacer", de: "Leeren", ru: "Очистить", it: "Pulisci", zh: "清除", hi: "साफ़ करें", es: "Limpiar" },
  "Settings": { en: "Settings", ar: "الإعدادات", fr: "Paramètres", de: "Einstellungen", ru: "Настройки", it: "Impostazioni", zh: "设置", hi: "सेटिंग्स", es: "Ajustes" },

  // Generator / Hero
  "Describe your vision": { en: "Describe your vision", ar: "صف رؤيتك", fr: "Décrivez votre vision", de: "Beschreibe deine Vision", ru: "Опишите ваше видение", it: "Descrivi la tua visione", zh: "描述你的愿景", hi: "अपनी दृष्टि का वर्णन करें", es: "Describe tu visión" },
  "Generate with AI": { en: "Generate with AI", ar: "توليد بالذكاء الاصطناعي", fr: "Générer avec IA", de: "Mit KI generieren", ru: "Создать с ИИ", it: "Genera con IA", zh: "AI生成", hi: "AI के साथ उत्पन्न करें", es: "Generar con IA" },
  "Completely Random": { en: "Completely Random", ar: "عشوائي تماماً", fr: "Totalement Aléatoire", de: "Komplett Zufällig", ru: "Случайно", it: "Completamente Casuale", zh: "完全随机", hi: "पूरी तरह से यादृच्छिक", es: "Totalmente Aleatorio" },
  "Quick Prompts": { en: "Quick Prompts", ar: "أفكار سريعة", fr: "Suggestions Rapides", de: "Schnelle Vorschläge", ru: "Быстрые подсказки", it: "Suggerimenti Rapidi", zh: "快速提示", hi: "त्वरित संकेत", es: "Sugerencias Rápidas" },
  "Watch Tutorial": { en: "Watch Tutorial", ar: "شاهد الشرح", fr: "Voir le Tutoriel", de: "Tutorial ansehen", ru: "Смотреть туториал", it: "Guarda Tutorial", zh: "观看教程", hi: "ट्यूटोरियल देखें", es: "Ver Tutorial" },
  "Spacebar to Generate": { en: "Spacebar to Generate", ar: "المسافة للتوليد", fr: "Espace pour Générer", de: "Leertaste zum Generieren", ru: "Пробел для генерации", it: "Spazio per Generare", zh: "按空格生成", hi: "उत्पन्न करने के लिए स्पेसबार", es: "Espacio para Generar" },
  "Ready to Create": { en: "Ready to Create", ar: "جاهز للإبداع", fr: "Prêt à Créer", de: "Bereit zum Erstellen", ru: "Готов к созданию", it: "Pronto a Creare", zh: "准备创建", hi: "बनाने के लिए तैयार", es: "Listo para Crear" },

  // Gradient Tool
  "Gradient Lab": { en: "Gradient Lab", ar: "مختبر التدرجات", fr: "Labo Dégradé", de: "Verlaufs-Labor", ru: "Лаборатория градиентов", it: "Lab Sfumature", zh: "渐变实验室", hi: "ग्रेडिएंट लैब", es: "Lab de Degradados" },
  "Design with Infinite Flow.": { en: "Design with Infinite Flow.", ar: "صمم بتدفق لا نهائي.", fr: "Concevez avec un Flux Infini.", de: "Design mit unendlichem Fluss.", ru: "Дизайн с бесконечным потоком.", it: "Progetta con Flusso Infinito.", zh: "无限流设计。", hi: "अनंत प्रवाह के साथ डिज़ाइन करें।", es: "Diseña con Flujo Infinito." },
  "Choose Style": { en: "Choose Style", ar: "اختر النمط", fr: "Choisir le Style", de: "Stil wählen", ru: "Выбрать стиль", it: "Scegli Stile", zh: "选择样式", hi: "शैली चुनें", es: "Elegir Estilo" },
  "Adjust Colors": { en: "Adjust Colors", ar: "تعديل الألوان", fr: "Ajuster Couleurs", de: "Farben anpassen", ru: "Настроить цвета", it: "Regola Colori", zh: "调整颜色", hi: "रंग समायोजित करें", es: "Ajustar Colores" },
  "Export Asset": { en: "Export Asset", ar: "تصدير الملف", fr: "Exporter l'Asset", de: "Asset exportieren", ru: "Экспорт ресурса", it: "Esporta Asset", zh: "导出资源", hi: "एसेट निर्यात करें", es: "Exportar Recurso" },
  "Randomize": { en: "Randomize", ar: "عشوائي", fr: "Aléatoire", de: "Zufällig", ru: "Случайно", it: "Casuale", zh: "随机", hi: "यादृच्छिक", es: "Aleatorizar" },

  // Gallery
  "Community Gallery": { en: "Community Gallery", ar: "معرض المجتمع", fr: "Galerie Communautaire", de: "Community-Galerie", ru: "Галерея сообщества", it: "Galleria Community", zh: "社区画廊", hi: "समुदाय गैलरी", es: "Galería Comunidad" },
  "Most Popular": { en: "Most Popular", ar: "الأكثر شيوعاً", fr: "Plus Populaire", de: "Beliebteste", ru: "Популярные", it: "Più Popolari", zh: "最受欢迎", hi: "सबसे लोकप्रिय", es: "Más Populares" },
  "Newest Added": { en: "Newest Added", ar: "الأحدث", fr: "Derniers Ajouts", de: "Neueste", ru: "Новые", it: "Più Recenti", zh: "最新添加", hi: "नवीनतम", es: "Más Recientes" },
  "No palettes found": { en: "No palettes found", ar: "لم يتم العثور على لوحات", fr: "Aucune palette trouvée", de: "Keine Paletten gefunden", ru: "Палитры не найдены", it: "Nessuna palette trovata", zh: "未找到调色板", hi: "कोई पैलेट नहीं मिला", es: "No se encontraron paletas" },

  // Image Extractor
  "Color Studio": { en: "Color Studio", ar: "ستوديو الألوان", fr: "Studio Couleur", de: "Farbstudio", ru: "Цветовая студия", it: "Studio Colore", zh: "色彩工作室", hi: "कलर स्टूडियो", es: "Estudio de Color" },
  "Upload Image": { en: "Upload Image", ar: "رفع صورة", fr: "Télécharger Image", de: "Bild hochladen", ru: "Загрузить", it: "Carica Immagine", zh: "上传图片", hi: "छवि अपलोड करें", es: "Subir Imagen" },
  "Extracted Colors": { en: "Extracted Colors", ar: "الألوان المستخرجة", fr: "Couleurs Extraites", de: "Extrahierte Farben", ru: "Извлеченные цвета", it: "Colori Estratti", zh: "提取的颜色", hi: "निकाले गए रंग", es: "Colores Extraídos" },
  "Saved Colors": { en: "Saved Colors", ar: "الألوان المحفوظة", fr: "Couleurs Enregistrées", de: "Gespeicherte Farben", ru: "Сохраненные цвета", it: "Colori Salvati", zh: "保存的颜色", hi: "सहेजे गए रंग", es: "Colores Guardados" },
  
  // Navigation Items
  "Palette Generator": { en: "Palette Generator", ar: "مولد الألوان", fr: "Générateur de Palette", de: "Paletten-Generator", ru: "Генератор палитр", it: "Generatore Palette", zh: "调色板生成器", hi: "पैलेट जेनरेटर", es: "Generador de Paletas" },
  "Palette Builder": { en: "Palette Builder", ar: "باني اللوحات", fr: "Constructeur de Palette", de: "Paletten-Builder", ru: "Конструктор палитр", it: "Costruttore Palette", zh: "调色板生成器", hi: "पैलेट बिल्डर", es: "Constructor de Paletas" },
  "Gradient Creator": { en: "Gradient Creator", ar: "صانع التدرجات", fr: "Créateur de Dégradé", de: "Verlaufs-Ersteller", ru: "Создатель градиентов", it: "Creatore Sfumature", zh: "渐变创建器", hi: "ग्रेडिएंट निर्माता", es: "Creador de Degradados" },
  "Harmony Engine": { en: "Harmony Engine", ar: "محرك التناغم", fr: "Moteur d'Harmonie", de: "Harmonie-Engine", ru: "Гармония", it: "Motore Armonia", zh: "和谐引擎", hi: "हार्मनी इंजन", es: "Motor de Armonía" },
  "Image Picker": { en: "Image Picker", ar: "مستخرج الصور", fr: "Sélecteur d'Image", de: "Bild-Picker", ru: "Пипетка изображений", it: "Selettore Immagine", zh: "图片取色", hi: "छवि चयनकर्ता", es: "Selector de Imagen" },
  "My Collections": { en: "My Collections", ar: "مجموعاتي", fr: "Mes Collections", de: "Meine Sammlungen", ru: "Мои коллекции", it: "Le Mie Collezioni", zh: "我的收藏", hi: "मेरा संग्रह", es: "Mis Colecciones" },
  "History": { en: "History", ar: "السجل", fr: "Historique", de: "Verlauf", ru: "История", it: "Cronologia", zh: "历史记录", hi: "इतिहास", es: "Historial" },
  "Trending Palettes": { en: "Trending Palettes", ar: "لوحات شائعة", fr: "Palettes Tendances", de: "Beliebte Paletten", ru: "Популярные палитры", it: "Palette di Tendenza", zh: "热门调色板", hi: "ट्रेंडिंग पैलेट्स", es: "Paletas Tendencia" },
  "Popular Colors": { en: "Popular Colors", ar: "ألوان شائعة", fr: "Couleurs Populaires", de: "Beliebte Farben", ru: "Популярные цвета", it: "Colori Popolari", zh: "流行颜色", hi: "लोकप्रिय रंग", es: "Colores Populares" },
  "Trending Gradients": { en: "Trending Gradients", ar: "تدرجات شائعة", fr: "Dégradés Tendances", de: "Beliebte Verläufe", ru: "Популярные градиенты", it: "Sfumature di Tendenza", zh: "热门渐变", hi: "ट्रेंडिंग ग्रेडिएंट्स", es: "Degradados Tendencia" },
  "UI Visualizer": { en: "UI Visualizer", ar: "معاينة الواجهة", fr: "Visualiseur UI", de: "UI-Visualisierer", ru: "UI Визуализатор", it: "Visualizzatore UI", zh: "UI可视化", hi: "UI विज़ुअलाइज़र", es: "Visualizador UI" },
  "Contrast Checker": { en: "Contrast Checker", ar: "فحص التباين", fr: "Vérificateur de Contraste", de: "Kontrast-Checker", ru: "Проверка контраста", it: "Controllo Contrasto", zh: "对比度检查", hi: "कंट्रास्ट चेकर", es: "Verificador Contraste" },
  "Color Picker": { en: "Color Picker", ar: "منتقي الألوان", fr: "Sélecteur de Couleur", de: "Farbwähler", ru: "Выбор цвета", it: "Selettore Colore", zh: "颜色选择器", hi: "रंग चयनकर्ता", es: "Selector de Color" },
  "Color Bot AI": { en: "Color Bot AI", ar: "المساعد الذكي", fr: "Bot Couleur IA", de: "Farb-Bot AI", ru: "Цветовой Бот ИИ", it: "Color Bot AI", zh: "色彩机器人", hi: "कलर बॉट AI", es: "Bot de Color IA" },
  "Image Colorizer": { en: "Image Colorizer", ar: "تلوين الصور", fr: "Coloriseur d'Image", de: "Bild-Färber", ru: "Колоризация", it: "Coloratore Immagini", zh: "图片上色", hi: "इमेज कलराइज़र", es: "Colorear Imagen" },
  "SVG Recolor": { en: "SVG Recolor", ar: "تلوين SVG", fr: "Recoloration SVG", de: "SVG Umfärben", ru: "Перекраска SVG", it: "Ricolora SVG", zh: "SVG重色", hi: "SVG रिकलर", es: "Recolorear SVG" },
  "Font Tools": { en: "Font Tools", ar: "أدوات الخطوط", fr: "Outils de Police", de: "Schrift-Tools", ru: "Шрифты", it: "Strumenti Font", zh: "字体工具", hi: "फ़ॉन्ट टूल्स", es: "Herramientas Fuente" },
  "Collage Maker": { en: "Collage Maker", ar: "صانع الكولاج", fr: "Créateur de Collage", de: "Collagen-Ersteller", ru: "Коллаж", it: "Creatore Collage", zh: "拼图制作", hi: "कोलाज निर्माता", es: "Creador de Collage" },
  "Background Maker": { en: "Background Maker", ar: "صانع الخلفيات", fr: "Créateur d'Arrière-plan", de: "Hintergrund-Ersteller", ru: "Фоны", it: "Sfondi", zh: "背景制作", hi: "बैकग्राउंड निर्माता", es: "Creador de Fondos" },
  "Blend Maker": { en: "Blend Maker", ar: "مازج الألوان", fr: "Mélangeur", de: "Misch-Tool", ru: "Смешивание", it: "Miscelatore", zh: "混合制作", hi: "ब्लेंड निर्माता", es: "Mezclador" },
  "Image Converter": { en: "Image Converter", ar: "محول الصور", fr: "Convertisseur d'Image", de: "Bild-Konverter", ru: "Конвертер", it: "Convertitore Immagini", zh: "图片转换", hi: "इमेज कन्वर्टर", es: "Convertidor Imagen" },
  "Tailwind Colors": { en: "Tailwind Colors", ar: "ألوان Tailwind", fr: "Couleurs Tailwind", de: "Tailwind Farben", ru: "Цвета Tailwind", it: "Colori Tailwind", zh: "Tailwind色彩", hi: "Tailwind कलर्स", es: "Colores Tailwind" },
  "Starter Kits": { en: "Starter Kits", ar: "حزم البداية", fr: "Kits de Démarrage", de: "Starter-Kits", ru: "Наборы", it: "Kit Iniziali", zh: "入门套件", hi: "स्टार्टर किट", es: "Kits de Inicio" },
  "Quick Access": { en: "Quick Access", ar: "وصول سريع", fr: "Accès Rapide", de: "Schnellzugriff", ru: "Быстрый доступ", it: "Accesso Rapido", zh: "快速访问", hi: "त्वरित पहुँच", es: "Acceso Rápido" },
  "Saved": { en: "Saved", ar: "المحفوظات", fr: "Enregistré", de: "Gespeichert", ru: "Сохранено", it: "Salvati", zh: "已保存", hi: "सहेजा गया", es: "Guardado" },
  "Trending": { en: "Trending", ar: "شائع", fr: "Tendances", de: "Trends", ru: "В тренде", it: "Tendenze", zh: "趋势", hi: "ट्रेंडिंग", es: "Tendencias" },
  "Global Settings": { en: "Global Settings", ar: "الإعدادات العامة", fr: "Paramètres Globaux", de: "Globale Einstellungen", ru: "Настройки", it: "Impostazioni Globali", zh: "全局设置", hi: "ग्लोबल सेटिंग्स", es: "Ajustes Globales" },
  "Dark Mode": { en: "Dark Mode", ar: "الوضع الداكن", fr: "Mode Sombre", de: "Dunkelmodus", ru: "Темная тема", it: "Modalità Scura", zh: "深色模式", hi: "डार्क मोड", es: "Modo Oscuro" },
  "Light Mode": { en: "Light Mode", ar: "الوضع الفاتح", fr: "Mode Clair", de: "Heller Modus", ru: "Светлая тема", it: "Modalità Chiara", zh: "浅色模式", hi: "लाइट मोड", es: "Modo Claro" },
  "Master the Spectrum.": { en: "Master the Spectrum.", ar: "أتقن الطيف اللوني.", fr: "Maîtrisez le Spectre.", de: "Meistere das Spektrum.", ru: "Освойте спектр.", it: "Padroneggia lo Spettro.", zh: "掌握光谱。", hi: "स्पेक्ट्रम में महारत हासिल करें।", es: "Domina el Espectro." },
  "Own the Design.": { en: "Own the Design.", ar: "امتلك التصميم.", fr: "Possédez le Design.", de: "Besitze das Design.", ru: "Владейте дизайном.", it: "Possiedi il Design.", zh: "拥有设计。", hi: "डिज़ाइन अपनाएं।", es: "Dueño del Diseño." },
  "Start Generating": { en: "Start Generating", ar: "ابدأ التوليد", fr: "Commencer", de: "Generieren", ru: "Начать", it: "Inizia", zh: "开始生成", hi: "बनाना शुरू करें", es: "Empezar" },
  "Explore Palette": { en: "Explore Palette", ar: "استكشف اللوحات", fr: "Explorer", de: "Entdecken", ru: "Обзор", it: "Esplora", zh: "探索", hi: "पैलेट खोजें", es: "Explorar" },
  "Ask Color Bot": { en: "Ask Color Bot", ar: "اسأل المساعد", fr: "Demander au Bot", de: "Bot Fragen", ru: "Спросить Бота", it: "Chiedi al Bot", zh: "询问机器人", hi: "बॉट से पूछें", es: "Preguntar al Bot" },
  "AI 2.5 Powered Engine": { en: "AI 2.5 Powered Engine", ar: "مدعوم بمحرك AI 2.5", fr: "Propulsé par IA 2.5", de: "KI 2.5 Engine", ru: "Движок ИИ 2.5", it: "Motore IA 2.5", zh: "AI 2.5 驱动", hi: "AI 2.5 पावर्ड इंजन", es: "Motor IA 2.5" },
  "Power Tools": { en: "Power Tools", ar: "أدوات قوية", fr: "Outils Puissants", de: "Power-Tools", ru: "Мощные инструменты", it: "Strumenti Potenti", zh: "强力工具", hi: "पावर टूल्स", es: "Herramientas Potentes" }
};

export const t = (key: string, lang: Language): string => {
  return dictionary[key]?.[lang] || key;
};

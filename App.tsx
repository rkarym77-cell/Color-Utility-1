
import React, { useState, useEffect } from 'react';
import { ThemeMode, Palette, AppView, ToastMessage, Language } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { X } from 'lucide-react';

// Core Components
import { HeroSection } from './components/HeroSection';
import { Sidebar } from './components/Sidebar';
import { Home } from './components/Home';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Tools & Features
import { GradientTool } from './components/GradientTool';
import { PaletteGallery } from './components/PaletteGallery';
import { ImageExtractor } from './components/ImageExtractor';
import { ContrastChecker } from './components/ContrastChecker';
import { HarmonyEngine } from './components/HarmonyEngine';
import { ColorConverter } from './components/ColorConverter';
import { StarterKits } from './components/StarterKits';
import { BackgroundMaker } from './components/BackgroundMaker';
import { BlendMaker } from './components/BlendMaker';
import { ImageColorizer } from './components/ImageColorizer';
import { TailwindColors } from './components/TailwindColors';
import { ColorBot } from './components/ColorBot';
import { PaletteVisualizer } from './components/PaletteVisualizer';
import { SVGRecolor } from './components/SVGRecolor';
import { ListOfColors } from './components/ListOfColors';
import { ListOfGradients } from './components/ListOfGradients';
import { ImageConverter } from './components/ImageConverter';
import { CollageMaker } from './components/CollageMaker';
import { FontTools } from './components/FontTools';
import { PaletteBuilder } from './components/PaletteBuilder';

// Pages
import { Settings } from './components/Settings';
import { Collections } from './components/Collections';
import { AboutUs } from './components/AboutUs';
import { Careers } from './components/Careers';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';

// Backgrounds
import BackgroundDots from './components/BackgroundDots';

const App: React.FC = () => {
  const themeMode = ThemeMode.CLASSIC; 
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Global Settings
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [language, setLanguage] = useState<Language>('en');

  // Global State for "Saved" features
  const [generatedPalettes, setGeneratedPalettes] = useState<Palette[]>([]);
  const [savedPalettes, setSavedPalettes] = useState<Palette[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Shared Data for Navigation (e.g. Open Palette in Builder)
  const [sharedPalette, setSharedPalette] = useState<Palette | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
      document.documentElement.classList.add('dark');
    } else {
      document.body.classList.add('light-mode');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Handle Language Direction
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const handlePaletteGenerated = (newPalette: Palette) => {
    setGeneratedPalettes(prev => [newPalette, ...prev]);
  };

  const handleSavePalette = (palette: Palette) => {
    // Check if exists
    if (savedPalettes.some(p => JSON.stringify(p.colors) === JSON.stringify(palette.colors))) {
        addToast("Palette already saved!", 'info');
        return;
    }
    const paletteWithId = { ...palette, id: Date.now().toString(), createdAt: Date.now() };
    setSavedPalettes(prev => [paletteWithId, ...prev]);
    addToast("Palette saved to Collections", 'success');
  };

  const handleDeletePalette = (id: string) => {
    setSavedPalettes(prev => prev.filter(p => p.id !== id));
    addToast("Palette removed", 'info');
  };

  const handleNavigateWithData = (view: AppView, data?: any) => {
      if (data) {
          setSharedPalette(data);
      }
      setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      // Core Routes
      case AppView.HOME: 
        return <Home onNavigate={handleNavigateWithData} isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode(!isDarkMode)} language={language} onLanguageChange={setLanguage} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />;
      case AppView.GENERATOR: 
        return <HeroSection mode={themeMode} onPaletteGenerated={handlePaletteGenerated} onSavePalette={handleSavePalette} onGoToGallery={() => setCurrentView(AppView.COLLECTIONS)} language={language} />;
      
      // Creation Tools
      case AppView.PALETTE_BUILDER: return <PaletteBuilder onSavePalette={handleSavePalette} language={language} initialPalette={sharedPalette} onNavigate={handleNavigateWithData} />;
      case AppView.GRADIENT: return <GradientTool mode={themeMode} language={language} />;
      case AppView.BACKGROUND: return <BackgroundMaker />;
      case AppView.BLEND: return <BlendMaker />;
      case AppView.COLLAGE: return <CollageMaker />;
      case AppView.COLOR_BOT: return <ColorBot language={language} initialPalette={sharedPalette} />;
      
      // Analysis Tools
      case AppView.IMAGE_EXTRACTOR: return <ImageExtractor onBack={() => setCurrentView(AppView.HOME)} onSavePalette={handleSavePalette} language={language} />;
      case AppView.COLORIZER: return <ImageColorizer />;
      case AppView.CONTRAST_CHECKER: return <ContrastChecker initialPalette={sharedPalette} />;
      case AppView.VISUALIZER: return <PaletteVisualizer initialPalette={sharedPalette} />;
      case AppView.SVG_RECOLOR: return <SVGRecolor />;
      case AppView.IMAGE_CONVERTER: return <ImageConverter />;
      
      // Reference & Library
      case AppView.GALLERY: 
        return <PaletteGallery mode={themeMode} generatedPalettes={generatedPalettes} language={language} onNavigate={handleNavigateWithData} onSave={handleSavePalette} />;
      case AppView.CONVERTER: return <ColorConverter />;
      case AppView.TAILWIND: return <TailwindColors />;
      case AppView.STARTER_KITS: return <StarterKits />;
      case AppView.HARMONY: return <HarmonyEngine />;
      case AppView.LIST_COLORS: return <ListOfColors onNavigate={handleNavigateWithData} onSave={handleSavePalette} />;
      case AppView.LIST_GRADIENTS: return <ListOfGradients />;
      case AppView.FONTS: return <FontTools />;
      
      // Account & Settings
      case AppView.COLLECTIONS: return <Collections savedPalettes={savedPalettes} onDelete={handleDeletePalette} />;
      case AppView.SETTINGS: return <Settings language={language} onLanguageChange={setLanguage} isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode(!isDarkMode)} />;
      
      // Company Pages
      case AppView.ABOUT: return <AboutUs />;
      case AppView.CAREERS: return <Careers />;
      case AppView.PRIVACY: return <PrivacyPolicy />;
      case AppView.TERMS: return <TermsOfService />;
        
      default: return <Home onNavigate={handleNavigateWithData} isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode(!isDarkMode)} language={language} onLanguageChange={setLanguage} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="relative w-full h-screen overflow-hidden font-sans transition-colors duration-300">
        <div className="background-container">
          <div className="bg-grid"></div>
          <BackgroundDots />
        </div>
        
        {/* Toast Container */}
        <div className="fixed top-6 right-6 z-[100] flex flex-col gap-2">
          {toasts.map(toast => (
              <div key={toast.id} className={`
                  glass-card px-4 py-3 rounded-xl flex items-center gap-3 shadow-2xl animate-fade-in-up backdrop-blur-xl
                  ${toast.type === 'success' ? 'border-green-500/50 bg-green-950/30' : 'border-red-500/50 bg-red-950/30'}
              `}>
                  <div className={`w-2 h-2 rounded-full ${toast.type === 'success' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></div>
                  <span className="text-sm font-medium text-white">{toast.message}</span>
                  <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-white/40 hover:text-white transition-colors"><X size={14} /></button>
              </div>
          ))}
        </div>

        <div className="relative z-10 flex w-full h-full">
          <Sidebar 
              activeView={currentView} 
              onViewChange={setCurrentView} 
              isOpen={isSidebarOpen} 
              onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
              isDarkMode={isDarkMode}
              onToggleTheme={() => setIsDarkMode(!isDarkMode)}
              language={language}
              onLanguageChange={setLanguage}
          />
          <main className="flex-1 relative h-screen overflow-y-auto transition-all duration-300 flex flex-col scroll-smooth">
            <Header 
                view={currentView} 
                onNavigate={setCurrentView}
                isDarkMode={isDarkMode}
                onToggleTheme={() => setIsDarkMode(!isDarkMode)}
                language={language}
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            />
            <div key={currentView} className={`flex-1 w-full flex flex-col items-center animate-enter ${currentView === AppView.PALETTE_BUILDER ? '' : 'pb-12'}`}>
              {renderContent()}
            </div>
            {currentView !== AppView.PALETTE_BUILDER && (
              <Footer onNavigate={setCurrentView} language={language} />
            )}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
};

export default App;

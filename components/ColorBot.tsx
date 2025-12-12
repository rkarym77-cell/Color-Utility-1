
import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, User, Sparkles, Image as ImageIcon, Mic, X, 
  Loader2, Palette as PaletteIcon
} from 'lucide-react';
import { chatWithColorBot } from '../services/geminiService';
import { ChatMessage, Language, Palette } from '../types';

interface ColorBotProps {
  language: Language;
  initialPalette?: Palette | null;
}

export const ColorBot: React.FC<ColorBotProps> = ({ language, initialPalette }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm Color Bot. How can I help you with your color palette today?" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [contextPalette, setContextPalette] = useState<Palette | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialPalette) {
      setContextPalette(initialPalette);
    }
  }, [initialPalette]);

  const handleSendMessage = async () => {
    if ((!inputText.trim() && !selectedImage && !contextPalette) || isLoading) return;

    // If only palette is provided without text, create a default prompt
    let userText = inputText;
    if (!userText && contextPalette && !selectedImage) {
        userText = `I'm sharing this palette "${contextPalette.name}" with you. What do you think?`;
    }

    const newMessage: ChatMessage = {
      role: 'user',
      text: userText,
      image: selectedImage || undefined
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    setSelectedImage(null);
    
    // Capture context to pass to service, then clear or keep depending on UX preference.
    // Here we keep it in state until user explicitly removes it, but for the API call we pass it.
    // To allow multiple turns with same context, we don't clear contextPalette automatically here unless desired.
    // For this implementation, we'll keep context active until user closes chip.
    const activeContext = contextPalette;
    
    setIsLoading(true);

    try {
      const responseText = await chatWithColorBot(messages, newMessage, activeContext);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-4xl mx-auto h-[80vh] min-h-[600px] flex flex-col glass-card p-0 overflow-hidden relative">
         
         {/* Header */}
         <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--mid-blue)] to-[var(--dark-blue)] flex items-center justify-center text-white shadow-lg">
                    <Bot size={24} />
                </div>
                <div>
                    <h2 className="text-white font-bold">Color Bot AI</h2>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs text-white/40">Online • AI Assistant</span>
                    </div>
                </div>
            </div>
         </div>

         {/* Messages Area */}
         <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[var(--bg-deep)]/50">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1
                        ${msg.role === 'model' ? 'bg-[var(--mid-blue)] text-white' : 'bg-white text-black'}
                    `}>
                        {msg.role === 'model' ? <Sparkles size={14} /> : <User size={14} />}
                    </div>
                    
                    <div className={`max-w-[80%] space-y-2`}>
                        <div className={`
                            p-4 rounded-2xl text-sm leading-relaxed
                            ${msg.role === 'user' ? 'bg-white/10 text-white rounded-tr-none' : 'bg-[var(--bg-card)] border border-white/10 text-white/90 rounded-tl-none'}
                        `}>
                            {msg.image && (
                                <img src={msg.image} alt="User upload" className="max-w-full rounded-lg mb-3 border border-white/10" />
                            )}
                            {msg.text}
                        </div>
                    </div>
                </div>
            ))}
            {isLoading && (
                 <div className="flex gap-4">
                     <div className="w-8 h-8 rounded-full bg-[var(--mid-blue)] text-white flex items-center justify-center shrink-0 mt-1">
                        <Loader2 size={14} className="animate-spin" />
                     </div>
                     <div className="bg-[var(--bg-card)] border border-white/10 p-4 rounded-2xl rounded-tl-none">
                         <div className="flex gap-1">
                             <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0s'}}></span>
                             <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                             <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                         </div>
                     </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
         </div>

         {/* Input Area */}
         <div className="p-4 bg-[var(--bg-card)] border-t border-white/10">
             
             {/* Context Chips Area */}
             {(selectedImage || contextPalette) && (
                 <div className="flex flex-wrap items-center gap-2 mb-3 px-1">
                     {selectedImage && (
                         <div className="flex items-center gap-2 p-1.5 bg-white/5 rounded-lg border border-white/10 pr-3">
                             <img src={selectedImage} alt="Preview" className="w-8 h-8 rounded object-cover" />
                             <span className="text-xs text-white/60">Image</span>
                             <button onClick={() => setSelectedImage(null)} className="p-1 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors">
                                 <X size={12} />
                             </button>
                         </div>
                     )}
                     {contextPalette && (
                         <div className="flex items-center gap-3 p-2 bg-[var(--mid-blue)]/10 rounded-lg border border-[var(--mid-blue)]/30 pr-3 animate-in fade-in slide-in-from-bottom-1">
                             <div className="flex -space-x-1.5 pl-1">
                                 {contextPalette.colors.slice(0, 5).map((c, i) => (
                                     <div key={i} className="w-5 h-5 rounded-full ring-2 ring-black/50 shadow-sm" style={{background: c}} />
                                 ))}
                             </div>
                             <div className="flex flex-col">
                                 <span className="text-[10px] font-bold text-[var(--light-blue)] uppercase tracking-wider leading-none mb-0.5">Attached Palette</span>
                                 <span className="text-xs text-white font-medium max-w-[120px] truncate">{contextPalette.name}</span>
                             </div>
                             <button onClick={() => setContextPalette(null)} className="p-1 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors ml-1">
                                 <X size={14} />
                             </button>
                         </div>
                     )}
                 </div>
             )}
             
             <div className="flex gap-2">
                 <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors border border-white/5"
                    title="Upload Image"
                 >
                     <ImageIcon size={20} />
                 </button>
                 <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                 />
                 
                 <div className="flex-1 relative">
                     <input 
                        type="text" 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={contextPalette ? `Ask about "${contextPalette.name}"...` : "Ask about colors, palettes, or accessibility..."}
                        className="w-full h-full bg-black/20 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-[var(--mid-blue)] transition-colors placeholder-white/30"
                     />
                 </div>
                 
                 <button 
                    onClick={handleSendMessage}
                    disabled={isLoading || (!inputText.trim() && !selectedImage && !contextPalette)}
                    className="p-3 rounded-xl bg-[var(--mid-blue)] hover:bg-[var(--mid-blue)]/80 text-white transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                     <Send size={20} />
                 </button>
             </div>
         </div>
      </div>
    </div>
  );
};

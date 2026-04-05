import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Search, Bookmark, Share2, ChevronRight, Home, Activity, Info, Star, Droplets, Moon, Shirt, Heart } from 'lucide-react';
import { categories, sunnahs } from './data';

const iconMap: Record<string, React.ElementType> = {
  Droplets, Moon, Shirt, Home, Heart, Star
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [lang, setLang] = useState('EN');
  
  const filteredSunnahs = sunnahs.filter(s => s.categoryId === activeCategory);
  const featuredSunnah = sunnahs[0];
  
  return (
    <div className="min-h-screen bg-navy-900 pb-32 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-navy-900/80 border-b border-navy-700/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 -ml-2 text-gray-300 hover:text-white transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold tracking-wide text-white">1001 Sunnah</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-300 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setLang(lang === 'EN' ? 'HI' : lang === 'HI' ? 'UR' : 'EN')}
            className="text-xs font-bold tracking-widest text-gold-400 bg-navy-800 px-3 py-1.5 rounded-full border border-gold-500/20 w-12 text-center"
          >
            {lang}
          </button>
        </div>
      </header>
      
      <main className="px-6 pt-6 max-w-3xl mx-auto">
        {/* Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-navy-800 rounded-[2.5rem] p-8 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-navy-700/50 mb-10"
        >
          <div className="absolute -right-4 -bottom-10 text-[12rem] font-black text-navy-700/30 leading-none select-none pointer-events-none">
            {featuredSunnah.id.toString().padStart(3, '0')}
          </div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 text-gold-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-gold-500/20">
              <Star className="w-4 h-4 fill-gold-400" />
              Sunnah of the Day
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
              {featuredSunnah.title}
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-[90%]">
              {featuredSunnah.description}
            </p>
            
            <div className="flex items-center gap-4">
              <button className="bg-gold-500 text-navy-900 px-8 py-3.5 rounded-full font-semibold shadow-[0_0_20px_rgba(250,204,21,0.3)] hover:bg-gold-400 transition-colors">
                Track Progress
              </button>
              <button className="p-3.5 bg-navy-700 rounded-full text-gray-300 hover:text-white hover:bg-navy-600 transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
        
        {/* Categories Slider */}
        <div className="mb-8 -mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex gap-4 pb-4 w-max">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Star;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center justify-center min-w-[120px] p-4 rounded-3xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gold-500 text-navy-900 shadow-[0_0_20px_rgba(250,204,21,0.2)] scale-105' 
                      : 'bg-navy-800 text-gray-400 hover:bg-navy-700 border border-navy-700/50'
                  }`}
                >
                  <Icon className={`w-6 h-6 mb-3 ${isActive ? 'text-navy-900' : 'text-gray-400'}`} />
                  <span className="text-sm font-bold mb-1 text-center">{cat.name}</span>
                  <span className={`text-[0.65rem] tracking-widest font-semibold uppercase ${isActive ? 'text-navy-900/70' : 'text-gray-500'}`}>
                    {cat.englishName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Sunnah List */}
        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSunnahs.map((sunnah, index) => (
              <motion.div
                key={sunnah.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="bg-navy-800 rounded-3xl p-6 border border-navy-700/50 hover:border-gold-500/30 transition-colors group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-gold-400 font-mono text-sm font-semibold tracking-wider">
                    #{sunnah.id.toString().padStart(3, '0')}
                  </span>
                  <div className="flex gap-3 text-gray-400">
                    <button className="hover:text-gold-400 transition-colors"><Share2 className="w-4 h-4" /></button>
                    <button className="hover:text-gold-400 transition-colors"><Bookmark className="w-4 h-4" /></button>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{sunnah.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {sunnah.description}
                </p>
                
                <div className="flex justify-between items-center pt-4 border-t border-navy-700/50">
                  <span className="bg-navy-900 text-gold-400/80 px-3 py-1 rounded-full text-xs font-medium border border-navy-700">
                    {sunnah.reference}
                  </span>
                  <button className="flex items-center gap-1 text-sm text-gray-300 group-hover:text-gold-400 transition-colors">
                    Read More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
      
      {/* Floating Bottom Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
        <div className="backdrop-blur-xl bg-navy-800/90 border border-navy-700/50 rounded-full px-6 py-4 flex justify-between items-center shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <button className="flex flex-col items-center gap-1 text-gold-400">
            <Home className="w-5 h-5" />
            <span className="text-[0.65rem] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-200 transition-colors">
            <Bookmark className="w-5 h-5" />
            <span className="text-[0.65rem] font-medium">Saved</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-200 transition-colors">
            <Activity className="w-5 h-5" />
            <span className="text-[0.65rem] font-medium">Track</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-200 transition-colors">
            <Info className="w-5 h-5" />
            <span className="text-[0.65rem] font-medium">About</span>
          </button>
        </div>
      </div>
    </div>
  );
}

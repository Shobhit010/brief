
import React, { useState, useEffect, useCallback } from 'react';
import { Article, Category, AppState } from './types';
import { fetchNewsBrief } from './services/geminiService';
import { ArticleCard } from './components/ArticleCard';
import { CategoryFilter } from './components/CategoryFilter';
import { Skeleton } from './components/Skeleton';

const CATEGORIES: Category[] = ['All', 'AI', 'Startups', 'Big Tech', 'Programming', 'Security', 'Gadgets'];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    articles: [],
    savedArticles: [],
    activeCategory: 'All',
    isLoading: true,
    view: 'today'
  });

  // Initialize saved articles from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('brief_saved_articles');
    if (saved) {
      try {
        setState(prev => ({ ...prev, savedArticles: JSON.parse(saved) }));
      } catch (e) {
        console.error("Failed to parse saved articles", e);
      }
    }
  }, []);

  // Fetch news when category changes
  useEffect(() => {
    if (state.view === 'today') {
      const loadNews = async () => {
        setState(prev => ({ ...prev, isLoading: true }));
        const freshArticles = await fetchNewsBrief(state.activeCategory);
        setState(prev => ({ ...prev, articles: freshArticles, isLoading: false }));
      };
      loadNews();
    }
  }, [state.activeCategory, state.view]);

  const toggleSave = useCallback((article: Article) => {
    setState(prev => {
      const isSaved = prev.savedArticles.some(a => a.id === article.id);
      let updatedSaved;
      if (isSaved) {
        updatedSaved = prev.savedArticles.filter(a => a.id !== article.id);
      } else {
        updatedSaved = [...prev.savedArticles, article];
      }
      localStorage.setItem('brief_saved_articles', JSON.stringify(updatedSaved));
      return { ...prev, savedArticles: updatedSaved };
    });
  }, []);

  const setView = (view: 'today' | 'saved') => {
    setState(prev => ({ ...prev, view }));
  };

  const setCategory = (category: Category) => {
    setState(prev => ({ ...prev, activeCategory: category }));
  };

  const displayedArticles = state.view === 'today' ? state.articles : state.savedArticles;

  return (
    <div className="min-h-screen font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-parchment/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-6 md:py-8 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <h1 className="font-serif text-3xl font-bold tracking-tighter text-ink cursor-pointer" onClick={() => { setView('today'); setCategory('All'); }}>
              BRIEF
            </h1>
            <nav className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setView('today')}
                className={`text-sm font-medium tracking-wide uppercase ${state.view === 'today' ? 'text-ink' : 'text-muted hover:text-ink'} transition-colors`}
              >
                Today
              </button>
              <button 
                onClick={() => setView('saved')}
                className={`text-sm font-medium tracking-wide uppercase ${state.view === 'saved' ? 'text-ink' : 'text-muted hover:text-ink'} transition-colors`}
              >
                Saved {state.savedArticles.length > 0 && `(${state.savedArticles.length})`}
              </button>
            </nav>
          </div>
          <div className="text-xs text-muted font-medium hidden sm:block">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <section className="mb-16">
          <header className="mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-4">
              {state.view === 'today' ? "Today’s Tech Brief" : "Reading List"}
            </h2>
            <p className="text-muted text-lg max-w-xl">
              {state.view === 'today' 
                ? "Curated insights from across the technology landscape. Summarized for focus." 
                : "Your collection of saved articles for intentional reading."}
            </p>
          </header>

          {state.view === 'today' && (
            <CategoryFilter 
              categories={CATEGORIES} 
              activeCategory={state.activeCategory} 
              onSelect={setCategory} 
            />
          )}

          {state.isLoading && state.view === 'today' ? (
            <Skeleton />
          ) : (
            <div className="space-y-16">
              {displayedArticles.length > 0 ? (
                displayedArticles.map((article) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    isSaved={state.savedArticles.some(a => a.id === article.id)}
                    onToggleSave={toggleSave}
                  />
                ))
              ) : (
                <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-xl">
                  <p className="text-muted italic">
                    {state.view === 'today' 
                      ? "The world is quiet right now. Check back shortly." 
                      : "Your reading list is currently empty. Save articles to read them later."}
                  </p>
                  {state.view === 'saved' && (
                    <button 
                      onClick={() => setView('today')}
                      className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent hover:opacity-80 transition-opacity"
                    >
                      Return to today's brief
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-parchment border-t border-gray-200 py-4 px-8 flex justify-around items-center z-10 shadow-lg">
        <button 
          onClick={() => setView('today')}
          className={`flex flex-col items-center gap-1 ${state.view === 'today' ? 'text-ink' : 'text-muted'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
          </svg>
          <span className="text-[10px] uppercase font-bold tracking-tighter">Today</span>
        </button>
        <button 
          onClick={() => setView('saved')}
          className={`flex flex-col items-center gap-1 ${state.view === 'saved' ? 'text-ink' : 'text-muted'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
          <span className="text-[10px] uppercase font-bold tracking-tighter">Saved</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-20 border-t border-gray-100 mt-20 text-center">
        <div className="font-serif text-xl font-bold tracking-tighter text-gray-300 mb-4">BRIEF</div>
        <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
          The intentional reading tool for the modern professional. 
          No noise. No hype. Just the essentials.
        </p>
      </footer>
    </div>
  );
};

export default App;

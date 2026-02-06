
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (article: Article) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, isSaved, onToggleSave }) => {
  return (
    <article className="group fade-in border-b border-gray-200 pb-12 last:border-0">
      <div className="flex justify-between items-baseline mb-3">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted font-medium">
          <span>{article.source}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
          <span>{article.timestamp}</span>
        </div>
        <button 
          onClick={() => onToggleSave(article)}
          className={`transition-colors duration-300 ${isSaved ? 'text-accent' : 'text-gray-300 hover:text-gray-400'}`}
          aria-label={isSaved ? "Remove from saved" : "Save for later"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
          </svg>
        </button>
      </div>

      <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-4 text-ink leading-tight group-hover:text-accent transition-colors duration-300">
        <a href={article.url} target="_blank" rel="noopener noreferrer">
          {article.headline}
        </a>
      </h2>

      <p className="font-sans text-gray-600 leading-relaxed mb-6 max-w-2xl">
        {article.summary}
      </p>

      <div className="flex items-center">
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs font-semibold uppercase tracking-wider text-ink border-b border-ink hover:text-accent hover:border-accent transition-all duration-300"
        >
          Read full article
        </a>
      </div>
    </article>
  );
};

'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { addLocalSearchHistory, getLocalSearchHistory, clearLocalSearchHistory } from '@/lib/searchHistory';
import styles from './SearchBox.module.css';

type SearchBoxProps = {
  placeholder?: string;
  onSearch?: (query: string) => void;
};

const SearchBox: React.FC<SearchBoxProps> = ({ 
  placeholder = '搜索商品...',
  onSearch
}) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [localHistory, setLocalHistory] = useState<string[]>([]);
  const [serverHistory, setServerHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const searchQuery = searchParams.get('search') || '';
    setQuery(searchQuery);
  }, [searchParams]);

  useEffect(() => {
    setLocalHistory(getLocalSearchHistory());
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current && 
        !suggestionsRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allSuggestions = [...new Set([...localHistory, ...serverHistory])].slice(0, 8);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (e.target.value) {
      setShowSuggestions(true);
    }
  };

  const handleInputFocus = () => {
    if (allSuggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query;
    if (!finalQuery.trim()) return;

    addLocalSearchHistory(finalQuery);
    setLocalHistory(getLocalSearchHistory());

    const params = new URLSearchParams(searchParams.toString());
    params.set('search', finalQuery.trim());
    params.delete('page');

    if (onSearch) {
      onSearch(finalQuery);
    }

    router.push(`/?${params.toString()}`);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  const handleClearHistory = () => {
    clearLocalSearchHistory();
    setLocalHistory([]);
  };

  const handleClearInput = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrapper}>
        <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className={styles.input}
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button
            className={styles.clearButton}
            onClick={handleClearInput}
            aria-label="清除搜索"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}
        <button
          className={styles.searchButton}
          onClick={() => handleSearch()}
          aria-label="搜索"
        >
          搜索
        </button>
      </div>

      {showSuggestions && allSuggestions.length > 0 && (
        <div ref={suggestionsRef} className={styles.suggestions}>
          <div className={styles.suggestionsHeader}>
            <span className={styles.suggestionsTitle}>搜索历史</span>
            <button
              className={styles.clearHistoryButton}
              onClick={handleClearHistory}
            >
              清除
            </button>
          </div>
          <ul className={styles.suggestionsList}>
            {allSuggestions.map((suggestion, index) => (
              <li
                key={index}
                className={styles.suggestionItem}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <svg className={styles.clockIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBox;

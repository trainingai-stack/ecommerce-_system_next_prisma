'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import {
  getUserSearchHistory,
  addSearchHistory,
  clearSearchHistory,
  deleteSearchHistoryItem
} from '@/actions/userInteractions';

import styles from './SearchBox.module.css';

type SearchHistoryItem = {
  id: string;
  keyword: string;
  createdAt: Date;
};

type SearchBoxProps = {
  userId?: string;
};

const SearchBox: React.FC<SearchBoxProps> = ({ userId }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  const [isPending, startTransition] = useTransition();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (userId && showDropdown) {
      getUserSearchHistory(userId, 5).then(setSearchHistory);
    }
  }, [userId, showDropdown]);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    if (userId) {
      startTransition(async () => {
        await addSearchHistory(userId, searchQuery.trim());
      });
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set('search', searchQuery.trim());
    router.push(`/?${params.toString()}`);
    setShowDropdown(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  const handleHistoryClick = (keyword: string) => {
    setQuery(keyword);
    handleSearch(keyword);
  };

  const handleClearHistory = () => {
    if (userId) {
      startTransition(async () => {
        await clearSearchHistory(userId);
        setSearchHistory([]);
      });
    }
  };

  const handleDeleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (userId) {
      startTransition(async () => {
        await deleteSearchHistoryItem(id);
        setSearchHistory((prev) => prev.filter((item) => item.id !== id));
      });
    }
  };

  const handleClearSearch = () => {
    setQuery('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('search');
    const newParams = params.toString();
    router.push(newParams ? `/?${newParams}` : '/');
    inputRef.current?.focus();
  };

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputWrapper}>
          <svg
            className={styles.searchIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search products..."
            className={styles.input}
          />
          {query && (
            <button
              type="button"
              onClick={handleClearSearch}
              className={styles.clearBtn}
              aria-label="Clear search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <button type="submit" className={styles.submitBtn} disabled={isPending}>
          Search
        </button>
      </form>

      {showDropdown && userId && searchHistory.length > 0 && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHeader}>
            <span>Recent Searches</span>
            <button
              type="button"
              onClick={handleClearHistory}
              className={styles.clearHistoryBtn}
            >
              Clear All
            </button>
          </div>
          <ul className={styles.historyList}>
            {searchHistory.map((item) => (
              <li key={item.id} className={styles.historyItem}>
                <button
                  type="button"
                  onClick={() => handleHistoryClick(item.keyword)}
                  className={styles.historyBtn}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={styles.historyIcon}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                  <span>{item.keyword}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => handleDeleteItem(item.id, e)}
                  className={styles.deleteBtn}
                  aria-label="Delete"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBox;

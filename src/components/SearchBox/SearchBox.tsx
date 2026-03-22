'use client';

import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

import { addSearchHistory, getSearchSuggestions, clearSearchHistory } from '@/actions/search';

import styles from './SearchBox.module.css';

interface SearchBoxProps {
  initialValue?: string;
  searchHistory: string[];
  onSearch: (keyword: string) => void;
}

export default function SearchBox({ initialValue = '', searchHistory, onSearch }: SearchBoxProps) {
  const [keyword, setKeyword] = useState(initialValue);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [localSearchHistory, setLocalSearchHistory] = useState(searchHistory);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 获取搜索建议
  const fetchSuggestions = useCallback(async (value: string) => {
    if (value.trim().length >= 2) {
      const result = await getSearchSuggestions(value);
      setSuggestions(result);
    } else {
      setSuggestions([]);
    }
  }, []);

  // 输入变化时获取建议
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchSuggestions(keyword);
    }, 200);
    return () => clearTimeout(timeoutId);
  }, [keyword, fetchSuggestions]);

  // 处理搜索
  const handleSearch = async (searchKeyword: string) => {
    if (!searchKeyword.trim()) return;

    // 保存搜索历史到数据库
    await addSearchHistory(searchKeyword);

    setKeyword(searchKeyword);
    setShowDropdown(false);

    // 更新本地搜索历史
    setLocalSearchHistory(prev => {
      const newHistory = [searchKeyword, ...prev.filter(h => h !== searchKeyword)].slice(0, 10);
      return newHistory;
    });

    onSearch(searchKeyword);
  };

  // 表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(keyword);
  };

  // 清除搜索历史
  const handleClearHistory = async () => {
    const result = await clearSearchHistory();
    if (result.success) {
      setLocalSearchHistory([]);
    }
  };

  // 高亮匹配文本
  const highlightMatch = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <span key={i} className={styles.highlight}>{part}</span> : part
    );
  };

  // 显示下拉框的条件
  const shouldShowDropdown = showDropdown && (
    localSearchHistory.length > 0 ||
    (keyword.trim().length >= 2 && suggestions.length > 0)
  );

  return (
    <div className={styles.searchContainer} ref={containerRef}>
      <form onSubmit={handleSubmit} className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <Search size={20} />
        </span>
        <input
          ref={inputRef}
          type="text"
          className={styles.searchInput}
          placeholder="搜索商品..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setShowDropdown(true)}
        />
        {keyword && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => {
              setKeyword('');
              inputRef.current?.focus();
            }}
          >
            <X size={18} />
          </button>
        )}
        <button type="submit" className={styles.searchButton}>
          搜索
        </button>
      </form>

      {shouldShowDropdown && (
        <div className={styles.dropdown}>
          {/* 搜索建议 */}
          {keyword.trim().length >= 2 && suggestions.length > 0 && (
            <div className={styles.dropdownSection}>
              <div className={styles.dropdownTitle}>
                <span><TrendingUp size={14} /> 搜索建议</span>
              </div>
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={styles.suggestionItem}
                  onClick={() => handleSearch(suggestion)}
                >
                  <span className={styles.suggestionIcon}>
                    <Search size={16} />
                  </span>
                  <span className={styles.suggestionText}>
                    {highlightMatch(suggestion, keyword)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* 搜索历史 */}
          {localSearchHistory.length > 0 && (
            <div className={styles.dropdownSection}>
              <div className={styles.dropdownTitle}>
                <span><Clock size={14} /> 搜索历史</span>
                <button className={styles.clearHistory} onClick={handleClearHistory}>
                  清除
                </button>
              </div>
              {localSearchHistory.map((item, index) => (
                <div
                  key={index}
                  className={styles.suggestionItem}
                  onClick={() => handleSearch(item)}
                >
                  <span className={styles.suggestionIcon}>
                    <Clock size={16} />
                  </span>
                  <span className={styles.suggestionText}>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

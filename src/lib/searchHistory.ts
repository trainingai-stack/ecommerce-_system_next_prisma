'use client';

const SEARCH_HISTORY_KEY = 'search_history';
const MAX_HISTORY = 10;

export const getLocalSearchHistory = (): string[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  
  try {
    const history = localStorage.getItem(SEARCH_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('读取本地搜索历史失败:', error);
    return [];
  }
};

export const addLocalSearchHistory = (query: string): void => {
  if (typeof window === 'undefined' || !query.trim()) {
    return;
  }

  try {
    let history = getLocalSearchHistory();
    
    history = history.filter(item => item.toLowerCase() !== query.toLowerCase());
    history.unshift(query.trim());
    
    if (history.length > MAX_HISTORY) {
      history = history.slice(0, MAX_HISTORY);
    }
    
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('保存本地搜索历史失败:', error);
  }
};

export const clearLocalSearchHistory = (): void => {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch (error) {
    console.error('清除本地搜索历史失败:', error);
  }
};

import {
  getLocalSearchHistory,
  addLocalSearchHistory,
  clearLocalSearchHistory
} from '@/lib/searchHistory';

describe('Local Search History Utilities', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('getLocalSearchHistory', () => {
    it('should return empty array when no history exists', () => {
      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });

    it('should return parsed history from localStorage', () => {
      const mockHistory = ['headphone', 'keyboard', 'speaker'];
      localStorage.setItem('search_history', JSON.stringify(mockHistory));

      const result = getLocalSearchHistory();
      expect(result).toEqual(mockHistory);
    });

    it('should handle corrupted localStorage data', () => {
      localStorage.setItem('search_history', 'invalid json');

      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });
  });

  describe('addLocalSearchHistory', () => {
    it('should add new query to empty history', () => {
      addLocalSearchHistory('headphone');

      const result = getLocalSearchHistory();
      expect(result).toEqual(['headphone']);
    });

    it('should add new query to existing history', () => {
      localStorage.setItem('search_history', JSON.stringify(['keyboard']));

      addLocalSearchHistory('headphone');

      const result = getLocalSearchHistory();
      expect(result).toEqual(['headphone', 'keyboard']);
    });

    it('should move existing query to top when added again', () => {
      localStorage.setItem('search_history', JSON.stringify(['headphone', 'keyboard']));

      addLocalSearchHistory('keyboard');

      const result = getLocalSearchHistory();
      expect(result).toEqual(['keyboard', 'headphone']);
    });

    it('should be case insensitive when checking duplicates', () => {
      localStorage.setItem('search_history', JSON.stringify(['Headphone', 'Keyboard']));

      addLocalSearchHistory('headphone');

      const result = getLocalSearchHistory();
      expect(result).toEqual(['headphone', 'Keyboard']);
    });

    it('should trim whitespace from query', () => {
      addLocalSearchHistory('  headphone  ');

      const result = getLocalSearchHistory();
      expect(result).toEqual(['headphone']);
    });

    it('should not add empty query', () => {
      addLocalSearchHistory('');

      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });

    it('should not add whitespace only query', () => {
      addLocalSearchHistory('   ');

      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });

    it('should limit history to MAX_HISTORY items', () => {
      // Add 15 items
      for (let i = 0; i < 15; i++) {
        addLocalSearchHistory(`query-${i}`);
      }

      const result = getLocalSearchHistory();
      expect(result.length).toBe(10); // MAX_HISTORY = 10
      expect(result[0]).toBe('query-14'); // Most recent first
      expect(result[9]).toBe('query-5'); // Oldest kept
    });
  });

  describe('clearLocalSearchHistory', () => {
    it('should clear existing history', () => {
      localStorage.setItem('search_history', JSON.stringify(['headphone', 'keyboard']));

      clearLocalSearchHistory();

      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });

    it('should handle clearing empty history', () => {
      clearLocalSearchHistory();

      const result = getLocalSearchHistory();
      expect(result).toEqual([]);
    });
  });
});

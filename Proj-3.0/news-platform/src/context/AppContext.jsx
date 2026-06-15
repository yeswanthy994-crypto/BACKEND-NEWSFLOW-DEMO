import { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [savedArticles, setSavedArticles] = useState([]); // bookmarks
  const [readArticles, setReadArticles]   = useState([]); // reading history

  const toggleSave = useCallback((articleId) => {
    setSavedArticles(prev =>
      prev.includes(articleId)
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  }, []);

  const markRead = useCallback((articleId) => {
    setReadArticles(prev =>
      prev.includes(articleId) ? prev : [...prev, articleId]
    );
  }, []);

  const isSaved = (id) => savedArticles.includes(id);
  const isRead  = (id) => readArticles.includes(id);

  return (
    <AppContext.Provider value={{ savedArticles, toggleSave, markRead, isSaved, isRead }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

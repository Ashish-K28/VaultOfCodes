import { useEffect, useState } from 'react';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('voc_bookmarked_jobs')) || []; } catch { return []; }
  });

  useEffect(() => localStorage.setItem('voc_bookmarked_jobs', JSON.stringify(bookmarks)), [bookmarks]);

  const toggleBookmark = (id) => setBookmarks((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id]);

  return { bookmarks, toggleBookmark, isBookmarked: (id) => bookmarks.includes(id) };
}

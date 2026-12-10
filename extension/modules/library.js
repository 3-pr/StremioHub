// modules/library.js — Shared Library cache, filtering & sorting

import { StremioAPI } from './stremio-api.js';

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function isWatchedItem(item) {
  if (!item || !item.state) return false;
  const s = item.state;
  if ((s.timesWatched || 0) > 0 || (s.flaggedWatched || 0) > 0 || s.watched === true || s.watched === 1) return true;
  if (s.timeOffset && s.duration) {
    if (s.timeOffset / s.duration > 0.95) return true;
  }
  return false;
}

export function extractItemYear(item) {
  const raw = String(item?.year || item?.releaseInfo || item?.released || '');
  const match = raw.match(/\d{4}/);
  return match ? match[0] : '';
}

export function extractItemGenres(item) {
  const list = Array.isArray(item?.genres)
    ? item.genres
    : (Array.isArray(item?.genre) ? item.genre : []);
  return list.map(g => String(g).trim()).filter(Boolean);
}

export const Library = {
  /**
   * جلب المكتبة — من الكاش أو API مع دعم الفلترة والترتيب المتقدم
   */
  async get(authKey, forceRefresh = false, options = {}) {
    const {
      sortType = 'lastwatched',
      filterType = 'all',
      genreFilter = 'all',
      yearFilter = 'all',
      userId = null,
      injectedCache = null,
      dismissedNotifs = {},
      countNewEpisodes = () => 0
    } = options;

    const cache = injectedCache || (await chrome.storage.local.get(['library_cache'])).library_cache;
    const cacheMatchesUser = !userId || !cache?.userId || cache.userId === userId;
    const isValid = cache && Array.isArray(cache.movies) && Array.isArray(cache.series) &&
      cacheMatchesUser && (Date.now() - cache.lastFetch < CACHE_DURATION) && !forceRefresh;

    let movies;
    let series;
    let continueWatching;
    let totalWatched = cache?.stats?.totalWatched;

    if (isValid) {
      movies = cache.movies;
      series = cache.series;
      continueWatching = cache.continue || [];
    } else {
      const allItems = await StremioAPI.getLibrary(authKey);

      movies = allItems.filter(i => i.type === 'movie' && !i.removed);
      series = allItems.filter(i => i.type === 'series' && !i.removed);
      continueWatching = allItems
        .filter(i => {
          if (i.removed && !i.temp) return false;

          if (dismissedNotifs && dismissedNotifs[i._id]) {
            if (i.type === 'series' && countNewEpisodes(i) > 0) return true;
            const lastWatched = i.state?.lastWatched ? new Date(i.state.lastWatched).getTime() : 0;
            if (dismissedNotifs[i._id] >= lastWatched) return false;
          }

          if (i.state) {
            const offset = i.state.timeOffset || i.state.timeWatched || 0;
            const duration = i.state.duration || 0;
            if (offset > 0 && (duration <= 0 || (offset / duration) < 0.95)) return true;
          }

          if (i.type === 'series' && countNewEpisodes(i) > 0) return true;

          return false;
        })
        .sort((a, b) => {
          const ta = (a.state && a.state.lastWatched) || a._mtime || 0;
          const tb = (b.state && b.state.lastWatched) || b._mtime || 0;
          return new Date(tb).getTime() - new Date(ta).getTime();
        });

      const isStartedOrWatched = (i) =>
        isWatchedItem(i) ||
        (i.state && (i.state.overallTimeWatched > 0 || i.state.timeWatched > 0 || i.state.timeOffset > 0));
      totalWatched = allItems.filter(isStartedOrWatched).length;

      const newCache = {
        movies,
        series,
        continue: continueWatching,
        stats: { totalWatched },
        userId,
        lastFetch: Date.now()
      };
      await chrome.storage.local.set({ library_cache: newCache });
    }

    // Collect available genres & years across the library
    const genresSet = new Set();
    const yearsSet = new Set();
    for (const item of [...movies, ...series]) {
      for (const g of extractItemGenres(item)) genresSet.add(g);
      const y = extractItemYear(item);
      if (y) yearsSet.add(y);
    }

    const applyFilters = (items) => {
      let result = [...items];
      if (filterType === 'watched') {
        result = result.filter(i => isWatchedItem(i));
      } else if (filterType === 'notwatched') {
        result = result.filter(i => !isWatchedItem(i));
      }
      if (genreFilter && genreFilter !== 'all') {
        const target = genreFilter.toLowerCase();
        result = result.filter(i => extractItemGenres(i).some(g => g.toLowerCase() === target));
      }
      if (yearFilter && yearFilter !== 'all') {
        result = result.filter(i => extractItemYear(i) === yearFilter);
      }
      return result;
    };

    const sortFn = (a, b) => {
      if (sortType === 'name') return (a.name || '').localeCompare(b.name || '');
      if (sortType === 'namereverse') return (b.name || '').localeCompare(a.name || '');
      if (sortType === 'rating') {
        const ra = parseFloat(a.imdbRating) || 0;
        const rb = parseFloat(b.imdbRating) || 0;
        if (rb !== ra) return rb - ra;
      }
      if (sortType === 'year') {
        const ya = parseInt(extractItemYear(a), 10) || 0;
        const yb = parseInt(extractItemYear(b), 10) || 0;
        if (yb !== ya) return yb - ya;
      }
      return new Date(b.state?.lastWatched || b._mtime || 0).getTime() - new Date(a.state?.lastWatched || a._mtime || 0).getTime();
    };

    return {
      movies: applyFilters(movies).sort(sortFn),
      series: applyFilters(series).sort(sortFn),
      continue: continueWatching,
      genres: Array.from(genresSet).sort((a, b) => a.localeCompare(b)),
      years: Array.from(yearsSet).sort((a, b) => parseInt(b, 10) - parseInt(a, 10)),
      stats: { totalWatched: totalWatched ?? 0 }
    };
  },

  /**
   * حذف الـ cache
   */
  async invalidate() {
    await chrome.storage.local.remove(['library_cache']);
  }
};

// modules/tmdb.js — Unified TMDB API v3/v4 Client for StremioHub

const TMDB_BASE = 'https://api.themoviedb.org/3';
export const TMDB_IMG_POSTER = 'https://image.tmdb.org/t/p/w342';
export const TMDB_IMG_BACKDROP = 'https://image.tmdb.org/t/p/w780';
export const TMDB_IMG_LOGO = 'https://image.tmdb.org/t/p/w185';

function isBearerToken(key) {
  const k = (key || '').trim();
  return k.startsWith('eyJ') || k.split('.').length === 3;
}

async function tmdbRequest(path, apiKey, params = {}) {
  const key = (apiKey || '').trim();
  if (!key) throw new Error('TMDB_NO_KEY');

  const url = new URL(`${TMDB_BASE}${path}`);
  const headers = { Accept: 'application/json' };

  if (isBearerToken(key)) {
    headers.Authorization = `Bearer ${key}`;
  } else {
    url.searchParams.set('api_key', key);
  }

  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, String(v));
    }
  });

  const res = await fetch(url.toString(), { headers });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.status_message) msg = errBody.status_message;
    } catch (_) {}
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

function mapSimilarItem(raw, fallbackMediaType) {
  const mType = raw.media_type === 'tv' || fallbackMediaType === 'tv' ? 'series' : 'movie';
  const title = raw.title || raw.name || raw.original_title || raw.original_name || '';
  const dateStr = raw.release_date || raw.first_air_date || '';
  const year = dateStr ? dateStr.slice(0, 4) : '';
  return {
    tmdbId: raw.id,
    mediaType: mType,
    tmdbType: mType === 'series' ? 'tv' : 'movie',
    name: title,
    poster: raw.poster_path ? `${TMDB_IMG_POSTER}${raw.poster_path}` : '',
    year,
    rating: typeof raw.vote_average === 'number' && raw.vote_average > 0
      ? raw.vote_average.toFixed(1)
      : ''
  };
}

const TMDB_GENRE_MAP = {
  action: { movie: '28', tv: '10759' },
  drama: { movie: '18', tv: '18' },
  comedy: { movie: '35', tv: '35' },
  animation: { movie: '16', tv: '16' },
  scifi: { movie: '878', tv: '10765' },
  crime: { movie: '80', tv: '80' },
  mystery: { movie: '9648', tv: '9648' },
  horror: { movie: '27', tv: '9648' },
  romance: { movie: '10749', tv: '18' },
  documentary: { movie: '99', tv: '99' }
};

function formatYmd(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export const TMDB = {
  async testKey(apiKey) {
    const data = await tmdbRequest('/configuration', apiKey);
    return { ok: true, baseUrl: data?.images?.secure_base_url || '' };
  },

  async resolveImdbId(tmdbId, mediaType, apiKey) {
    if (!tmdbId || !apiKey) return null;
    const tmdbType = mediaType === 'series' || mediaType === 'tv' ? 'tv' : 'movie';
    const data = await tmdbRequest(`/${tmdbType}/${tmdbId}/external_ids`, apiKey);
    return data?.imdb_id || null;
  },

  async getUpcomingExplore(apiKey, lang = 'ar', prefs = {}) {
    const tmdbLang = lang === 'ar' ? 'ar-SA' : 'en-US';
    const mediaType = prefs.mediaType === 'tv' || prefs.mediaType === 'movie' ? prefs.mediaType : 'all';
    const daysWindow = Math.min(Math.max(Number(prefs.days) || 30, 1), 90);
    const genreKey = prefs.genre && prefs.genre !== 'all' ? prefs.genre : 'all';
    const originalLang = prefs.originalLang && prefs.originalLang !== 'all' ? prefs.originalLang : '';
    const minRating = Number(prefs.minRating) || 0;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const maxDate = new Date(startOfToday.getTime() + daysWindow * 24 * 60 * 60 * 1000);
    const todayStr = formatYmd(startOfToday);
    const maxDateStr = formatYmd(maxDate);

    const hasCustomFilters = genreKey !== 'all' || Boolean(originalLang) || minRating > 0;
    const genreEntry = TMDB_GENRE_MAP[genreKey] || null;

    const wantTv = mediaType === 'all' || mediaType === 'tv';
    const wantMovie = mediaType === 'all' || mediaType === 'movie';

    const tvPromise = !wantTv
      ? Promise.resolve({ results: [] })
      : (hasCustomFilters
          ? tmdbRequest('/discover/tv', apiKey, {
              language: tmdbLang,
              sort_by: 'popularity.desc',
              'air_date.gte': todayStr,
              'air_date.lte': maxDateStr,
              with_genres: genreEntry?.tv || '',
              with_original_language: originalLang,
              'vote_average.gte': minRating > 0 ? minRating : '',
              page: 1
            }).catch(() => ({ results: [] }))
          : tmdbRequest('/tv/on_the_air', apiKey, { language: tmdbLang, page: 1 }).catch(() => ({ results: [] })));

    const moviePromise = !wantMovie
      ? Promise.resolve({ results: [] })
      : (hasCustomFilters
          ? tmdbRequest('/discover/movie', apiKey, {
              language: tmdbLang,
              sort_by: 'popularity.desc',
              'primary_release_date.gte': todayStr,
              'primary_release_date.lte': maxDateStr,
              with_genres: genreEntry?.movie || '',
              with_original_language: originalLang,
              'vote_average.gte': minRating > 0 ? minRating : '',
              page: 1
            }).catch(() => ({ results: [] }))
          : tmdbRequest('/movie/upcoming', apiKey, { language: tmdbLang, page: 1 }).catch(() => ({ results: [] })));

    const [tvRes, movieRes] = await Promise.all([tvPromise, moviePromise]);

    const items = [];
    const seen = new Set();

    // Fetch next_episode_to_air details for top on-the-air / discovered series concurrently
    const tvLimit = mediaType === 'tv' ? 18 : 14;
    const topTv = (tvRes?.results || []).slice(0, tvLimit);
    const tvDetails = await Promise.all(
      topTv.map((show) =>
        tmdbRequest(`/tv/${show.id}`, apiKey, {
          language: tmdbLang,
          append_to_response: 'external_ids'
        }).catch(() => null)
      )
    );

    tvDetails.forEach((detail) => {
      if (!detail || !detail.next_episode_to_air) return;
      if (minRating > 0 && Number(detail.vote_average || 0) < minRating) return;

      const nextEp = detail.next_episode_to_air;
      const dateStr = nextEp.air_date;
      if (!dateStr) return;

      const airDate = new Date(`${dateStr}T00:00:00`);
      if (Number.isNaN(airDate.getTime())) return;
      if (airDate < startOfToday || airDate > maxDate) return;

      const dedupKey = `tv:${detail.id}:S${nextEp.season_number}E${nextEp.episode_number}`;
      if (seen.has(dedupKey)) return;
      seen.add(dedupKey);

      const dayKey = formatYmd(airDate);
      items.push({
        source: 'tmdb',
        tmdbId: detail.id,
        imdbId: detail.external_ids?.imdb_id || null,
        mediaType: 'series',
        showName: detail.name || detail.original_name || '',
        poster: detail.poster_path ? `${TMDB_IMG_POSTER}${detail.poster_path}` : '',
        season: Number(nextEp.season_number || 1),
        episode: Number(nextEp.episode_number || 1),
        epTitle: nextEp.name || '',
        airDateTs: airDate.getTime(),
        dayKey,
        rating: typeof detail.vote_average === 'number' && detail.vote_average > 0
          ? detail.vote_average.toFixed(1)
          : ''
      });
    });

    const movieLimit = mediaType === 'movie' ? 20 : 18;
    (movieRes?.results || []).slice(0, movieLimit).forEach((movie) => {
      if (minRating > 0 && Number(movie.vote_average || 0) < minRating) return;
      const dateStr = movie.release_date;
      if (!dateStr) return;
      const relDate = new Date(`${dateStr}T00:00:00`);
      if (Number.isNaN(relDate.getTime())) return;
      if (relDate < startOfToday || relDate > maxDate) return;

      const dedupKey = `movie:${movie.id}:${dateStr}`;
      if (seen.has(dedupKey)) return;
      seen.add(dedupKey);

      const dayKey = formatYmd(relDate);
      items.push({
        source: 'tmdb',
        tmdbId: movie.id,
        imdbId: null,
        mediaType: 'movie',
        showName: movie.title || movie.original_title || '',
        poster: movie.poster_path ? `${TMDB_IMG_POSTER}${movie.poster_path}` : '',
        season: 0,
        episode: 0,
        epTitle: movie.overview ? movie.overview.slice(0, 90) : '',
        airDateTs: relDate.getTime(),
        dayKey,
        rating: typeof movie.vote_average === 'number' && movie.vote_average > 0
          ? movie.vote_average.toFixed(1)
          : ''
      });
    });

    items.sort((a, b) => a.airDateTs - b.airDateTs);
    return items;
  },

  async getWorkDetailsByImdb(imdbId, mediaType, apiKey) {
    if (!imdbId || !apiKey || !/^tt\d+$/.test(imdbId)) return null;

    const findData = await tmdbRequest(`/find/${imdbId}`, apiKey, {
      external_source: 'imdb_id'
    });

    const preferTv = mediaType === 'series' || mediaType === 'tv';
    let match = null;
    let tmdbType = preferTv ? 'tv' : 'movie';

    if (preferTv && findData?.tv_results?.length) {
      match = findData.tv_results[0];
      tmdbType = 'tv';
    } else if (!preferTv && findData?.movie_results?.length) {
      match = findData.movie_results[0];
      tmdbType = 'movie';
    } else if (findData?.movie_results?.length) {
      match = findData.movie_results[0];
      tmdbType = 'movie';
    } else if (findData?.tv_results?.length) {
      match = findData.tv_results[0];
      tmdbType = 'tv';
    }

    if (!match?.id) return null;

    const [arDetail, enDetail] = await Promise.all([
      tmdbRequest(`/${tmdbType}/${match.id}`, apiKey, {
        language: 'ar-SA',
        append_to_response: 'recommendations,similar,external_ids'
      }).catch(() => null),
      tmdbRequest(`/${tmdbType}/${match.id}`, apiKey, {
        language: 'en-US',
        append_to_response: 'recommendations,similar,external_ids'
      }).catch(() => null)
    ]);

    const base = arDetail || enDetail;
    if (!base) return null;

    const arabicOverview = (arDetail?.overview || '').trim();
    const englishOverview = (enDetail?.overview || '').trim();
    const enFallback = enDetail || base;

    // Studios & Networks (prefer English/Base logos & clean names)
    const rawStudios = [];
    const seenStudios = new Set();
    const pushStudio = (entry, kind) => {
      if (!entry?.name) return;
      const k = entry.name.toLowerCase();
      if (seenStudios.has(k)) return;
      seenStudios.add(k);
      rawStudios.push({
        id: entry.id,
        name: entry.name,
        kind,
        logo: entry.logo_path ? `${TMDB_IMG_LOGO}${entry.logo_path}` : '',
        country: entry.origin_country || ''
      });
    };

    (enFallback.networks || base.networks || []).forEach((n) => pushStudio(n, 'network'));
    (enFallback.production_companies || base.production_companies || []).forEach((c) => pushStudio(c, 'studio'));

    // Recommendations first, then Similar fallback
    const recList = base.recommendations?.results?.length
      ? base.recommendations.results
      : (enFallback.recommendations?.results || []);
    const simList = base.similar?.results?.length
      ? base.similar.results
      : (enFallback.similar?.results || []);

    const combinedRaw = recList.length ? recList : simList;
    const seenSim = new Set();
    const similar = [];
    combinedRaw.forEach((raw) => {
      if (!raw?.id || raw.id === match.id || seenSim.has(raw.id)) return;
      seenSim.add(raw.id);
      similar.push(mapSimilarItem(raw, tmdbType));
    });

    const countries = (enFallback.production_countries || []).map((c) => c.name || c.iso_3166_1).filter(Boolean);
    const originCountries = (enFallback.origin_country || []).filter(Boolean);

    return {
      tmdbId: match.id,
      imdbId: base.external_ids?.imdb_id || enFallback.external_ids?.imdb_id || imdbId,
      mediaType: tmdbType === 'tv' ? 'series' : 'movie',
      arabicTitle: arDetail?.title || arDetail?.name || '',
      englishTitle: enFallback.title || enFallback.name || '',
      arabicOverview,
      englishOverview,
      tagline: (arDetail?.tagline || enFallback.tagline || '').trim(),
      status: enFallback.status || base.status || '',
      originalLanguage: (enFallback.original_language || '').toUpperCase(),
      countries: countries.length ? countries : originCountries,
      voteAverage: typeof enFallback.vote_average === 'number' && enFallback.vote_average > 0
        ? enFallback.vote_average.toFixed(1)
        : '',
      studios: rawStudios.slice(0, 8),
      similar: similar.slice(0, 12)
    };
  }
};

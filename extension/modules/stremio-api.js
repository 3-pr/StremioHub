// modules/stremio-api.js — Unified Stremio API wrapper (shared by background.js & popup.js)

const BASE_URL = 'https://api.strem.io/api';

export const StremioAPI = {
  /**
   * تسجيل الدخول — يرجع { authKey, masterKey, email, userId, parentId, user }
   */
  async login(email, password) {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, FacebookTkn: '' })
    });
    const data = await res.json();
    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || 'Login failed');
      throw new Error(errMsg);
    }
    if (data.result?.authKey) {
      const user = data.result.user || null;
      return {
        authKey: data.result.authKey,
        masterKey: data.result.authKey,
        email: user?.email || data.result.email || email,
        userId: user?._id || data.result._id || data.result.id || null,
        parentId: user?.parent_id || null,
        user
      };
    }
    return null;
  },

  /**
   * جلب بيانات المستخدم والبروفايلات
   */
  async getUser(authKey) {
    const res = await fetch(`${BASE_URL}/getUser`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ type: 'GetUser', authKey })
    });
    const data = await res.json();
    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || 'Failed to fetch user');
      throw new Error(errMsg);
    }
    return data.result || null;
  },

  /**
   * التبديل إلى بروفايل محدد والحصول على authKey خاص به
   */
  async authenticateProfile(masterAuthKey, profileId, pin = '') {
    const res = await fetch(`${BASE_URL}/premiumPrefs/authenticateProfile`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        type: 'AuthenticateProfile',
        authKey: masterAuthKey,
        profileId,
        pin: pin || ''
      })
    });
    const data = await res.json();
    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || 'Profile authentication failed');
      throw new Error(errMsg);
    }
    if (data.result?.authKey) {
      return {
        authKey: data.result.authKey,
        user: data.result.user || null
      };
    }
    throw new Error('Profile authentication failed');
  },

  /**
   * استخراج قائمة البروفايلات المرتبة من كائن المستخدم
   */
  parseUserProfiles(user) {
    const prefs = user?.premiumPrefs || user?.premium_prefs;
    const map = prefs?.userProfiles || prefs?.user_profiles;
    if (!map || typeof map !== 'object') return [];
    const currentId = user._id;
    const masterId = user.parent_id || user._id;

    return Object.entries(map)
      .map(([id, pd]) => ({
        id,
        name: pd?.name || 'Profile',
        hasPin: Boolean(pd?.hasPin),
        canManageAddons: pd?.canManageAddons !== false,
        locked: Boolean(pd?.locked),
        avatar: typeof pd?.avatar === 'number' ? pd.avatar : null,
        gravatar: pd?.gravatar || null,
        isMaster: id === masterId,
        selected: id === currentId
      }))
      .sort((a, b) => {
        if (a.isMaster !== b.isMaster) return a.isMaster ? -1 : 1;
        return a.id.localeCompare(b.id);
      });
  },

  /**
   * جلب المكتبة الكاملة
   */
  async getLibrary(authKey) {
    const res = await fetch(`${BASE_URL}/datastoreGet`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        authKey,
        collection: 'libraryItem',
        ids: [],
        all: true
      })
    });
    const data = await res.json();
    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || 'Failed to fetch library');
      throw new Error(errMsg);
    }
    return data.result || [];
  },

  /**
   * جلب الإضافات المثبتة
   */
  async getAddons(authKey) {
    const res = await fetch(`${BASE_URL}/addonCollectionGet`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ authKey, update: true })
    });
    const data = await res.json();
    if (data.error) {
      const errMsg = typeof data.error === 'string' ? data.error : (data.error.message || 'Failed to fetch addons');
      throw new Error(errMsg);
    }
    return data.result?.addons || [];
  },

  /**
   * حفظ قائمة الإضافات
   */
  async setAddons(authKey, addons) {
    const res = await fetch(`${BASE_URL}/addonCollectionSet`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ authKey, addons })
    });
    const data = await res.json();
    if (data.error) {
      throw new Error(typeof data.error === 'string' ? data.error : JSON.stringify(data.error));
    }
    return true;
  },

  /**
   * إضافة عمل للمكتبة
   */
  async addToLibrary(authKey, itemMeta) {
    const now = new Date().toISOString();
    const imdbId = itemMeta.imdb_id || itemMeta.id || itemMeta._id;
    const type = itemMeta.type || 'movie';
    const name = itemMeta.name || '';

    const libraryItem = {
      _id: imdbId,
      id: imdbId,
      imdb_id: imdbId,
      name,
      type,
      poster: itemMeta.poster || '',
      posterShape: 'poster',
      background: itemMeta.background || '',
      logo: itemMeta.logo || '',
      description: itemMeta.description || '',
      releaseInfo: String(itemMeta.releaseInfo || itemMeta.year || ''),
      year: String(itemMeta.year || itemMeta.releaseInfo || ''),
      runtime: String(itemMeta.runtime || ''),
      imdbRating: String(itemMeta.imdbRating || ''),
      genres: Array.isArray(itemMeta.genres) ? itemMeta.genres : (Array.isArray(itemMeta.genre) ? itemMeta.genre : []),
      director: Array.isArray(itemMeta.director) ? itemMeta.director : [],
      cast: Array.isArray(itemMeta.cast) ? itemMeta.cast : [],
      released: itemMeta.released ? String(itemMeta.released) : now,
      slug: itemMeta.slug || `${type}/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${imdbId}`,
      behaviorHints: {
        defaultVideoId: type === 'movie' ? imdbId : (itemMeta.behaviorHints && itemMeta.behaviorHints.defaultVideoId ? String(itemMeta.behaviorHints.defaultVideoId) : null),
        hasScheduledVideos: itemMeta.behaviorHints ? !!itemMeta.behaviorHints.hasScheduledVideos : false,
      },
      removed: false,
      temp: false,
      _ctime: itemMeta._ctime || now,
      _mtime: itemMeta._mtime || now,
      state: {
        lastWatched: now,
        timeWatched: 0,
        timeOffset: 0,
        overallTimeWatched: 0,
        timesWatched: 0,
        flaggedWatched: 0,
        duration: 0,
        video_id: type === 'movie' ? imdbId : null,
        watched: null,
        noNotif: false,
      }
    };

    if (libraryItem.type === 'movie') {
      libraryItem.videos = [];
    }

    const res = await fetch(`${BASE_URL}/datastorePut`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        authKey,
        collection: 'libraryItem',
        changes: [libraryItem]
      })
    });
    const data = await res.json();
    if (data.error) {
      console.error('addToLibrary API Error:', data.error);
      throw new Error(data.error.message || 'API Error');
    }
    return true;
  },

  /**
   * تبديل حالة "تمت المشاهدة"
   */
  async markAsWatched(authKey, libraryItem) {
    const currentState = libraryItem.state || {};
    const isWatched = (currentState.timesWatched || 0) > 0;
    const newTimesWatched = isWatched ? 0 : 1;

    const payloadItem = {
      ...libraryItem,
      _mtime: new Date().toISOString(),
      state: {
        ...currentState,
        lastWatched: new Date().toISOString(),
        timesWatched: newTimesWatched,
        watched: null
      }
    };

    const res = await fetch(`${BASE_URL}/datastorePut`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        authKey,
        collection: 'libraryItem',
        changes: [payloadItem]
      })
    });
    return { ok: res.ok, isWatched: newTimesWatched > 0 };
  },

  /**
   * حذف من المكتبة
   */
  async removeFromLibrary(authKey, libraryItem) {
    const payloadItem = {
      ...libraryItem,
      removed: true,
      removedAt: new Date().toISOString(),
      _mtime: new Date().toISOString()
    };

    if (payloadItem.releaseInfo) payloadItem.releaseInfo = String(payloadItem.releaseInfo);
    if (payloadItem.year) payloadItem.year = String(payloadItem.year);
    if (!Array.isArray(payloadItem.genres)) payloadItem.genres = [];
    if (!Array.isArray(payloadItem.cast)) payloadItem.cast = [];

    const res = await fetch(`${BASE_URL}/datastorePut`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        authKey,
        collection: 'libraryItem',
        changes: [payloadItem]
      })
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return true;
  },

  /**
   * مسح التقدم من "قيد المشاهدة"
   */
  async clearProgress(authKey, libraryItem) {
    const payloadItem = {
      ...libraryItem,
      _mtime: new Date().toISOString(),
      state: {
        ...(libraryItem.state || {}),
        timeOffset: 0,
        timeWatched: 0,
        overallTimeWatched: 0,
        video_id: null,
        lastWatched: new Date().toISOString()
      }
    };

    if (libraryItem.temp) {
      payloadItem.removed = true;
      payloadItem.temp = false;
    }

    const res = await fetch(`${BASE_URL}/datastorePut`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        authKey,
        collection: 'libraryItem',
        changes: [payloadItem]
      })
    });
    return res.ok;
  }
};

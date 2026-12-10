import { StremioAPI } from '../modules/stremio-api.js';
import { Library, isWatchedItem } from '../modules/library.js';
import { TMDB } from '../modules/tmdb.js';

const I18N = {
  ar: {
    app_title: "StremioHub",
    app_subtitle: "All-in-one",
    email_label: "البريد الإلكتروني",
    email_placeholder: "example@email.com",
    password_label: "كلمة المرور",
    password_placeholder: "••••••••",
    login_btn: "تسجيل الدخول",
    settings_title: "الإعدادات",
    account_title: "حساب Stremio",
    loading: "جاري التحميل...",
    logout_btn: "تسجيل الخروج",
    extension_settings: "إعدادات الإضافة",
    lang_title: "اللغة / Language",
    lang_desc: "تغيير لغة عرض الواجهة.",
    autosave_title: "الحفظ التلقائي في المواقع",
    autosave_desc: "حفظ العمل مباشرة في مكتبتك عند الضغط على الزر في المواقع الخارجية، دون عرض نافذة التفاصيل أولاً.",
    sort_title: "خيارات الترتيب في المكتبة",
    sort_desc: "عرض شريط ترتيب وتصفية الأعمال (آخر مشاهدة، أبجدي، شُوهد/لم يشاهد) أعلى مكتبتك.",
    open_method_title: "طريقة الفتح في Stremio",
    open_method_desc: 'كيف تفضل أن يتم فتح الأعمال عند اختيار "فتح"؟',
    open_web: "Stremio Web (المتصفح)",
    open_app: "تطبيق Stremio",
    detail_style_title: "شكل نافذة التفاصيل",
    detail_style_desc: "كيف تفضل عرض تفاصيل الأعمال (في شاشة كاملة أم بطاقة عائمة)؟",
    style_fullscreen: "شاشة كاملة",
    style_card: "بطاقة عائمة",
    meta_addon_title: "مصدر وصف العمل",
    meta_addon_desc: "اختر الإضافة المفضلة لديك لجلب تفاصيل الأعمال.",
    meta_addon_auto: "الدمج الذكي (Auto)",
    size_title: "حجم الواجهة",
    size_desc: "تخصيص أبعاد نافذة الإضافة لتناسب شاشتك المفتوحة.",
    size_default: "الافتراضي (عريض)",
    size_compact: "مدمج (أصغر)",
    size_mini: "جوال (عمودي)",
    tab_appearance: "الجماليات",
    anim_title: "تأثير البطاقات",
    anim_desc: "حركة دخول الأعمال عند فتح الإضافة.",
    anim_spring: "الانبثاق المرن",
    anim_domino: "الدومينو",
    anim_float: "الصعود والتوهج",
    anim_flip: "الكشف 3D",
    anim_none: "بدون تأثير (إلغاء)",
    theme_title: "المظهر (الثيم)",
    theme_desc: "تخصيص ألوان وشكل الواجهة.",
    theme_default: "الافتراضي",
    theme_oled: "بنفسجي OLED ناعم",
    sites_title: "المواقع المدعومة",
    sites_desc: "تحكم بظهور الأزرار في كل موقع وماذا تفعل (حفظ أو فتح).",
    action_save: "حفظ",
    action_open: "فتح",
    refresh_btn: "تحديث",
    search_btn: "بحث",
    settings_btn: "الإعدادات",
    search_placeholder: "ابحث عن فيلم أو مسلسل...",
    no_library_msg: "لا توجد أعمال في المكتبة. ابحث وأضف بعض الأعمال!",
    no_results_msg: "لا توجد نتائج مطابقة.",
    sort_last_watched: "آخر مشاهدة",
    sort_alphabetical: "A-Z",
    filter_all: "الكل",
    filter_watched: "شُوهد",
    filter_unwatched: "لم يشاهد",
    search_movies: "بحث عن فيلم",
    search_series: "بحث عن مسلسل",
    see_all: "عرض الكل",
    save_btn: "حفظ في المكتبة",
    open_btn: "فتح في Stremio",
    saving: "جاري الحفظ...",
    saved: "تم الحفظ ✓",
    opening: "جاري الفتح...",
    opened: "تم الفتح ✓",
    error: "حدث خطأ",
    tab_movies: "الأفلام",
    tab_series: "المسلسلات",
    tab_continue: "قيد المشاهدة",
    tab_general: "عام",
    tab_library: "المكتبة",
    tab_websites: "المواقع",
    sort_alphabetical_reverse: "Z-A",
    filter_placeholder: "تصفية...",
    story_title: "القصة",
    translate_btn: "ترجمة",
    translate_btn_title: "ترجمة الوصف",
    cast_title: "طاقم العمل",
    watch_now: "مشاهدة الآن",
    app_btn: "التطبيق",
    add_lib: "إضافة للمكتبة",
    remove_lib: "إزالة من المكتبة",
    mark_watched: "تحديد كمشاهد",
    marked_watched: "شُوهد",
    back_btn: "رجوع",
    translate_loading: "جاري...",
    translate_done: "تمت",
    translate_error: "خطأ",
    translate_revert: "الأصلي",

    msg_enter_credentials: "يرجى إدخال البريد الإلكتروني وكلمة المرور",
    msg_invalid_credentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    msg_network_error: "خطأ في الاتصال. تحقق من الإنترنت.",
    msg_logged_out: "تم تسجيل الخروج",
    msg_updated: "تم التحديث ✓",
    msg_session_expired: "انتهت الجلسة — سجل دخولك مرة أخرى",
    msg_library_error: "خطأ في جلب المكتبة",
    msg_added_library: "تمت الإضافة للمكتبة ✓",
    msg_add_failed: "فشلت الإضافة",
    msg_marked_watched: "تم التسجيل كمُشاهد ✓",
    msg_removed_watched: "تم إزالة المشاهدة",
    msg_removed_library: "تم الحذف من المكتبة",
    msg_remove_failed: "خطأ في الحذف",
    msg_error: "خطأ",
    dev_credits: "صُنع من مُشاهد، إلى كل المشاهدين 🍿",
    stat_watched: "شُوهدت",
    stat_addons: "إضافات",
    web_btn: "المتصفح",
    empty_movies: "مكتبة الأفلام فارغة",
    empty_series: "لا توجد مسلسلات في مكتبتك",
    empty_continue: "لا يوجد شيء قيد المشاهدة",
    next_episode: "الحلقة التالية: S{s}E{e}",
    resume_episode: "استكمال S{s}E{e}",
    new_episodes_count: "لديك {count} حلقات جديدة",
    episodes_title: "الحلقات",
    season_n: "الموسم {n}",
    play_episode: "شاهد S{s}E{e} الآن",
    mark_read_title: "تحديد كمقروء",
    unmark_read_title: "إلغاء المشاهدة",
    mark_season_watched: "مشاهدة الموسم",
    unmark_season_watched: "إلغاء مشاهدة الموسم",
    coming_soon: "قريباً",
    support_url: "https://creators.sa/i",
    support_text: "أعجبتك الإضافة؟",
    toast_enabled_title: "إشعار الحفظ في المكتبة",
    toast_enabled_desc: "عرض إشعار صغير في زاوية الشاشة للتأكيد عند حفظ عمل جديد في مكتبتك.",
    toast_position_title: "موقع إشعار الحفظ",
    toast_position_desc: "اختر في أي زاوية من الشاشة يظهر إشعار الحفظ.",
    pos_top_right: "فوق يمين",
    pos_top_left: "فوق يسار",
    pos_bottom_right: "تحت يمين",
    pos_bottom_left: "تحت يسار",
    saved_accounts: "الحسابات المحفوظة",
    save_account: "حفظ الحساب",
    account_name: "اسم الحساب (اختياري)",
    account_name_placeholder: "مثال: حسابي الأساسي",
    switch_account_btn: "تبديل الحساب",
    add_new_account: "إضافة حساب جديد",
    back_to_accounts: "الرجوع للحسابات",
    edit_account: "تعديل الحساب",
    choose_avatar: "اختر صورتك",
    cancel: "إلغاء",
    save_changes: "حفظ",

    // Addon Manager
    tab_addons: "الإضافات",
    addon_warning: "هذا القسم يُعدّل إعدادات Stremio مباشرةً. يُنصح بعمل نسخة احتياطية قبل أي تعديل.",
    addon_backup_title: "النسخ الاحتياطي والاستعادة",
    addon_backup_desc: "احفظ إعدادات إضافاتك الحالية أو أعدها من ملف سابق.",
    addon_backup_btn: "تصدير نسخة",
    addon_restore_btn: "استعادة",
    addon_install_title: "تثبيت إضافة جديدة",
    addon_install_desc: "أدخل رابط manifest.json للإضافة لتثبيتها في حسابك.",
    addon_install_btn: "تثبيت",
    addon_list_title: "الإضافات المثبتة",
    addon_list_desc: "اسحب وأفلت لإعادة الترتيب. انقر تعديل للتحكم في الكتالوجات.",
    addon_sync_btn: "مزامنة",
    addon_protected: "محمية",
    addon_edit_btn: "تعديل",
    addon_remove_btn: "حذف",
    catalog_modal_hint: "اسحب لإعادة الترتيب. عدّل الاسم أو أخفِ الكتالوج.",
    addon_backup_prompt: "تم حفظ نسخة احتياطية تلقائياً. تابع بالتعديل.",
    addon_backup_prompt_title: "هل تريد المتابعة?",
    addon_backup_and_continue: "نسخ احتياطي وتابع",
    addon_continue_anyway: "تابع بدون نسخ",
    addon_install_ok: "تم تثبيت الإضافة ✓",
    addon_remove_ok: "تم حذف الإضافة",
    addon_restore_ok: "تم الاستعادة بنجاح ✓",
    addon_sync_ok: "تمت المزامنة بنجاح ✓",
    addon_catalog_save_ok: "تم حفظ الكتالوجات ✓",
    addon_err_no_url: "أدخل رابط الإضافة",
    addon_err_fetch: "فشل جلب بيانات الإضافة",
    addon_err_save: "حدث خطأ أثناء الحفظ",
    addon_refresh_btn: "تحديث",
    addon_auto_sync_title: "المزامنة التلقائية",
    addon_auto_sync_desc: "حفظ أي تغيير فوراً على Stremio عند ترتيب أو حذف إضافة دون الحاجة لضغط المزامنة.",
    addon_disable_warning_title: "إيقاف التنبيهات",
    addon_disable_warning_desc: "عدم إظهار التذكير بالنسخ الاحتياطي عند حذف إضافة أو تعديل كتالوج.",
    addon_disable_protected_title: "تحذير الإضافات المحمية",
    addon_disable_protected_desc: "إيقاف ظهور رسالة التحذير عند محاولة حذف إضافة أساسية/محمية.",

    // Addon Update Checker
    addon_updates_title: "فحص التحديثات",
    addon_updates_desc: "تحقق من وجود إصدارات جديدة لإضافاتك المثبتة.",
    addon_updates_check_btn: "فحص الآن",
    addon_updates_checking: "جارٍ الفحص...",
    addon_updates_none: "جميع الإضافات محدّثة ✓",
    addon_updates_found: "تحديث متاح",
    addon_updates_update_btn: "تحديث",
    addon_updates_open_btn: "افتح يدوياً",
    addon_updates_update_ok: "تم التحديث بنجاح ✓",
    addon_updates_update_err: "فشل التحديث",
    addon_updates_last_check: "آخر فحص:",
    addon_updates_last_check_never: "لم يتم الفحص بعد",
    addon_updates_complex_hint: "تحتوي على إعدادات مخصصة",
    addon_updates_error: "فشل الفحص، تحقق من اتصالك",
    addon_updates_add_btn: "إضافة التحديث",
    addon_updates_paste_hint: "قم بإعداد الإضافة من الرابط، ثم انسخ رابط التثبيت (Manifest) والصقه هنا:",
    addon_updates_save_btn: "حفظ",
    addon_updates_cancel_btn: "إلغاء",
    addon_updates_invalid_url: "رابط الإضافة غير صالح",

    // Stremio Web Enhancer
    tab_webenhancer: 'ستريميو ويب',
    community_ratings_title: "تقييمات المجتمع",
    enable_ratings_title: "تفعيل التقييمات",
    enable_ratings_desc: "تظهر تقييمات RT وMetacritic وLetterboxd وغيرها بجانب شارة IMDb عند فتح أي عمل.",
    popup_ratings_title: "تقييمات المجتمع في الإضافة",
    popup_ratings_desc: "عرض تقييمات المجتمع داخل صفحة تفاصيل العمل عند النقر عليه في قسم \"الأعمال\".",
    ratings_source_title: "مصدر التقييمات",
    ratings_source_desc: "اختر الخدمة التي تجلب منها التقييمات. كلاهما يحتاج مفتاح API مجاني.",
    source_mdblist: "MDBList (موصى به)",
    api_key_placeholder: "أدخل المفتاح هنا...",
    test_api_btn: "اختبار",
    mdblist_key_desc: "احصل على مفتاح مجاني من <a href=\"https://mdblist.com/api/\" target=\"_blank\" style=\"color:var(--accent-light)\">mdblist.com/api</a>",
    publicmetadb_key_desc: "احصل على مفتاح مجاني من <a href=\"https://publicmetadb.com\" target=\"_blank\" style=\"color:var(--accent-light)\">publicmetadb.com</a><br><span style=\"opacity:0.7;font-size:10px;\">← قسم Developer</span>",
    platforms_filter_title: "تخصيص منصات التقييم",
    platforms_filter_desc: "اختر المنصات التي ترغب بظهور تقييماتها بجانب العمل.",
    web_appearance_title: "تخصيص مظهر Stremio Web",
    stremio_web_font_title: "الخط المخصص",
    stremio_web_font_desc: "يُطبَّق فوراً على Stremio Web بعد الاختيار.",
    font_default: "افتراضي (بدون تغيير)",
    stremio_web_oled_title: "ألوان OLED (أسود عميق)",
    stremio_web_oled_desc: "استبدال اللون الرمادي بالأسود الحقيقي للحفاظ على الشاشة.",
    rating_rt_critics: "Rotten Tomatoes (النقاد)",
    rating_rt_audience: "Rotten Tomatoes (الجمهور)",
    rating_meta_critics: "Metacritic (النقاد)",
    rating_meta_audience: "Metacritic (الجمهور)",
    stremio_web_accent_title: "لون مميز مخصص",
    stremio_web_accent_desc: "يغير اللون البنفسجي الافتراضي في واجهة Stremio Web.",
    btn_reset: "إعادة تعيين",
    api_test_empty: "أدخل المفتاح أولاً",
    api_test_success: "✓ يعمل — {count} مصادر تقييم",
    api_test_error: "✗ خطأ: {error}",
    api_test_no_resp: "لا يوجد رد",
    api_testing: "...",

    // User Profiles
    profiles_title: "البروفايلات",
    profile_master_badge: "أساسي",
    profile_locked: "هذا البروفايل مقفل حالياً",
    profile_pin_title: "أدخل رمز PIN",
    profile_pin_desc: "هذا البروفايل محمي برمز PIN.",
    profile_pin_placeholder: "••••",
    profile_pin_confirm: "تأكيد",
    profile_pin_required: "يرجى إدخال رمز PIN",
    profile_pin_wrong: "رمز PIN غير صحيح",
    profile_switched: "تم التبديل إلى {name} ✓",
    profile_switch_failed: "فشل تبديل البروفايل",
    profile_no_master_key: "يرجى تسجيل الدخول مجدداً لتفعيل التبديل بين البروفايلات",
    addon_restricted_msg: "هذا البروفايل لا يملك صلاحية تعديل الإضافات. بدّل إلى البروفايل الرئيسي لتعديلها.",
    active_profile_label: "البروفايل: {name}",

    // Upcoming & Library Filters & Extension Backup
    tab_upcoming: "القادم",
    sort_rating: "التقييم",
    sort_year: "السنة",
    filter_all_genres: "كل التصنيفات",
    filter_all_years: "كل السنوات",
    empty_upcoming: "لا توجد حلقات قادمة لمسلسلات مكتبتك حالياً",
    upcoming_today: "اليوم",
    upcoming_tomorrow: "غداً",
    upcoming_in_days: "بعد {days} أيام",
    upcoming_episodes_count: "{count} حلقات",
    ext_backup_title: "النسخ الاحتياطي لإعدادات الإضافة",
    ext_backup_desc: "تصدير أو استيراد جميع تفضيلات StremioHub (الثيم، المواقع، الخطوط، ومفاتيح التقييم) بدون بيانات تسجيل الدخول.",
    ext_export_btn: "تصدير الإعدادات",
    ext_import_btn: "استيراد الإعدادات",
    ext_export_ok: "تم تصدير إعدادات الإضافة ✓",
    ext_import_ok: "تم استيراد الإعدادات بنجاح ✓",
    ext_import_err: "ملف الإعدادات غير صالح",
    tmdb_key_title: "مفتاح TMDB API (اختياري)",
    tmdb_key_desc: 'يفعّل تقويم TMDB الاستكشافي، الوصف العربي، الاستوديوهات، والأعمال المشابهة. <a href="https://www.themoviedb.org/settings/api" target="_blank" style="color:var(--accent-light)">احصل على مفتاح مجاني</a>',
    tmdb_key_placeholder: "TMDB API Key أو Read Token...",
    tmdb_test_ok: "✓ مفتاح TMDB يعمل بنجاح",
    tmdb_test_err: "✗ مفتاح TMDB غير صالح: {error}",
    upcoming_src_library: "مكتبتي",
    upcoming_src_tmdb: "استكشاف TMDB",
    upcoming_tmdb_setup_title: "تفعيل تقويم استكشاف TMDB والمميزات التفصيلية",
    upcoming_tmdb_setup_desc: "أضف مفتاح TMDB المجاني لعرض الحلقات والأفلام القادمة من TMDB، بالإضافة للوصف العربي، الاستوديوهات، والأعمال المشابهة.",
    tmdb_save_activate: "حفظ وتفعيل",
    tmdb_get_key_link: "الحصول على مفتاح مجاني من TMDB ↗",
    tmdb_open_settings: "الانتقال للإعدادات",
    upcoming_movie_badge: "فيلم",
    empty_upcoming_tmdb: "لا توجد إصدارات قادمة من TMDB حالياً",
    tmdb_studios_title: "الاستوديو وشبكة العرض",
    tmdb_similar_title: "أعمال مشابهة",
    desc_show_addon: "عرض وصف الإضافة",
    desc_show_tmdb_ar: "عرض الوصف العربي (TMDB)",
    tmdb_no_imdb: "تعذّر العثور على معرف IMDb لهذا العمل",
    tmdb_status_returning: "مستمر",
    tmdb_status_ended: "منتهي",
    tmdb_status_canceled: "ملغي",
    tmdb_status_released: "صدر",
    tmdb_status_upcoming: "قادم",
    tmdb_cal_customize: "تخصيص",
    tmdb_cal_type_label: "النوع",
    tmdb_cal_type_all: "الكل (أفلام ومسلسلات)",
    tmdb_cal_type_tv: "مسلسلات فقط",
    tmdb_cal_type_movie: "أفلام فقط",
    tmdb_cal_days_label: "الفترة القادمة",
    tmdb_cal_days_7: "7 أيام",
    tmdb_cal_days_14: "14 يوماً",
    tmdb_cal_days_30: "30 يوماً",
    tmdb_cal_days_60: "60 يوماً",
    tmdb_cal_genre_label: "التصنيف",
    tmdb_genre_action: "أكشن ومغامرة",
    tmdb_genre_drama: "دراما",
    tmdb_genre_comedy: "كوميديا",
    tmdb_genre_animation: "أنمي ورسوم متحركة",
    tmdb_genre_scifi: "خيال علمي وفانتازيا",
    tmdb_genre_crime: "جريمة",
    tmdb_genre_mystery: "غموض",
    tmdb_genre_horror: "رعب",
    tmdb_genre_romance: "رومانسي",
    tmdb_genre_doc: "وثائقي",
    tmdb_cal_lang_label: "اللغة الأصلية",
    tmdb_cal_lang_all: "جميع اللغات",
    tmdb_lang_en: "الإنجليزية",
    tmdb_lang_ar: "العربية",
    tmdb_lang_ja: "اليابانية (أنمي)",
    tmdb_lang_ko: "الكورية",
    tmdb_lang_tr: "التركية",
    tmdb_lang_es: "الإسبانية",
    tmdb_cal_rating_label: "الحد الأدنى للتقييم",
    tmdb_cal_rating_all: "كل التقييمات",
    tmdb_cal_reset: "إعادة التعيين",
    whats_new_btn_title: "ما الجديد في هذا التحديث",
    wn_heading: "ما الجديد في التحديث",
    wn_s1_title: "بروفايلات Stremio وإدخال PIN الفوري",
    wn_s1_desc: "بدّل بين جميع بروفايلات حسابك مع فصل مكتبة وإضافات كل بروفايل، وفتح تلقائي بمجرد إدخال الرقم الرابع لرمز الحماية.",
    wn_s2_title: "تقويم القادم واستكشاف TMDB المخصّص",
    wn_s2_desc: "تابع مواعيد الحلقات القادمة لمسلسلات مكتبتك، أو فعّل استكشاف TMDB مع تخصيص النوع والمدة والتصنيف واللغة والتقييم.",
    wn_s3_title: "تفاصيل TMDB العربية وفلاتر المكتبة",
    wn_s3_desc: "اقرأ القصة بالعربية مع زر تبديل لوصف الإضافة، واستعرض الاستوديوهات والأعمال المشابهة، وفلتر مكتبتك بالتصنيف والسنة والتقييم.",
    wn_s4_title: "نسخ احتياطي كامل وتوافق Stremio Web",
    wn_s4_desc: "صدّر واستورد جميع تفضيلاتك بأمان بدون بيانات الدخول، مع تحديث تقييمات وثيمات Stremio Web ومؤشر البروفايل في المواقع الخارجية.",
    wn_prev: "السابق",
    wn_next: "التالي",
    wn_done: "ابدأ الاستكشاف",
    settings_wn_title: "جولة ما الجديد في التحديث",
    settings_wn_desc: "استعرض شرح الميزات الجديدة وأبرز تحسينات هذا الإصدار في أي وقت.",
    settings_wn_btn: "عرض المزايا",
    wn_s5_title: "لا تنسَ دعمي لمواصلة التطوير",
    wn_s5_desc: "إضافة StremioHub مجانية للجميع — دعمك البسيط يشجعني على الاستمرار في صيانة الإضافة وإطلاق تحديثات وميزات أقوى.",
    wn_support_cta: "ادعمني عبر دكان تب ☕",
    wn_tvt_native: "ابدأ المشاهدة",
    wn_tvt_hub_btn: "حفظ في ستريميو",
    wn_tvt_toast: "تم الحفظ (Yasser)",
    wn_tvt_title: "دعم موقع tvt.watch ومؤشر البروفايل",
    wn_tvt_desc: "أضف أو افتح الأفلام والمسلسلات مباشرة من صفحات tvt.watch بضغطة زر مع مطابقة دقيقة عبر TMDB وإظهار اسم البروفايل عند الحفظ."
  },
  en: {
    app_title: "StremioHub",
    app_subtitle: "All-in-one",
    email_label: "Email Address",
    email_placeholder: "example@email.com",
    password_label: "Password",
    password_placeholder: "••••••••",
    login_btn: "Login",
    settings_title: "Settings",
    account_title: "Stremio Account",
    loading: "Loading...",
    logout_btn: "Logout",
    extension_settings: "Extension Settings",
    lang_title: "Language / اللغة",
    lang_desc: "Change extension interface language.",
    autosave_title: "Auto-save on Sites",
    autosave_desc: "Save items directly to your library when clicking buttons on external sites, without showing details.",
    sort_title: "Library Sorting",
    sort_desc: "Show a sorting and filtering bar at the top of your library.",
    open_method_title: "Open Method",
    open_method_desc: "How would you prefer to open items when choosing 'Open'?",
    open_web: "Stremio Web (Browser)",
    open_app: "Stremio App",
    detail_style_title: "Details View Style",
    detail_style_desc: "Choose how movie and series details appear (as a full screen or a pop-up card).",
    style_fullscreen: "Full Screen",
    style_card: "Pop-up Card",
    meta_addon_title: "Metadata Source",
    meta_addon_desc: "Choose your preferred addon for fetching item details.",
    meta_addon_auto: "Smart Merge (Auto)",
    size_title: "Popup Size",
    size_desc: "Customize the extension window dimensions.",
    size_default: "Default (Wide)",
    size_compact: "Compact (Smaller)",
    size_mini: "Mini (Portrait)",
    tab_appearance: "Appearance",
    anim_title: "Card Animation",
    anim_desc: "Entrance animation for items when opening the extension.",
    anim_spring: "Soft Spring",
    anim_domino: "Domino",
    anim_float: "Float & Glow",
    anim_flip: "3D Reveal",
    anim_none: "None (Disable)",
    sites_title: "Supported Sites",
    sites_desc: "Control button visibility and action (Save or Open).",
    action_save: "Save",
    action_open: "Open",
    refresh_btn: "Refresh",
    search_btn: "Search",
    settings_btn: "Settings",
    search_placeholder: "Search for a movie or series...",
    no_library_msg: "No items in your library. Search and add some!",
    no_results_msg: "No matching results.",
    sort_last_watched: "Last Watched",
    sort_alphabetical: "A-Z",
    filter_all: "All",
    filter_watched: "Watched",
    filter_unwatched: "Unwatched",
    search_movies: "Movies Search",
    search_series: "Series Search",
    see_all: "See All",
    save_btn: "Save to Library",
    open_btn: "Open in Stremio",
    saving: "Saving...",
    saved: "Saved ✓",
    opening: "Opening...",
    opened: "Opened ✓",
    error: "Error",
    tab_movies: "Movies",
    tab_series: "Series",
    tab_continue: "Continue",
    tab_general: "General",
    tab_library: "Library",
    tab_websites: "Websites",
    sort_alphabetical_reverse: "Z-A",
    filter_placeholder: "Filter...",
    story_title: "Story",
    translate_btn: "Translate",
    translate_btn_title: "Translate description",
    cast_title: "Cast",
    watch_now: "Watch Now",
    app_btn: "App",
    add_lib: "Add to Library",
    remove_lib: "Remove from Library",
    mark_watched: "Mark as Watched",
    marked_watched: "Watched",
    back_btn: "Back",
    translate_loading: "Loading...",
    translate_done: "Done",
    translate_error: "Error",
    translate_revert: "Original",

    msg_enter_credentials: "Please enter email and password",
    msg_invalid_credentials: "Email or password incorrect",
    msg_network_error: "Connection error. Check your internet.",
    msg_logged_out: "Logged out",
    msg_updated: "Updated ✓",
    msg_session_expired: "Session expired — please log in again",
    msg_library_error: "Error fetching library",
    msg_added_library: "Added to Library ✓",
    msg_add_failed: "Failed to add",
    msg_marked_watched: "Marked as Watched ✓",
    msg_removed_watched: "Watch status removed",
    msg_removed_library: "Removed from Library",
    msg_remove_failed: "Failed to remove",
    msg_error: "Error",
    dev_credits: "Made by a viewer, for the viewers 🍿",
    stat_watched: "Watched",
    stat_addons: "Add-ons",
    web_btn: "Web",
    empty_movies: "Movie library is empty",
    empty_series: "No series in your library",
    empty_continue: "Nothing is currently being watched",
    next_episode: "Next: S{s}E{e}",
    resume_episode: "Resume S{s}E{e}",
    new_episodes_count: "{count} new episodes",
    episodes_title: "Episodes",
    season_n: "Season {n}",
    play_episode: "Watch S{s}E{e} Now",
    mark_read_title: "Mark as read",
    unmark_read_title: "Remove from history",
    mark_season_watched: "Watch Season",
    unmark_season_watched: "Unwatch Season",
    coming_soon: "Coming Soon",
    support_url: "https://ko-fi.com/i0zzw",
    support_text: "Support me on Ko-fi",
    toast_enabled_title: "Library Save Notification",
    toast_enabled_desc: "Show a small notification in the corner when successfully saving an item.",
    toast_position_title: "Notification Position",
    toast_position_desc: "Choose the corner of the screen where the notification will appear.",
    pos_top_right: "Top Right",
    pos_top_left: "Top Left",
    pos_bottom_right: "Bottom Right",
    pos_bottom_left: "Bottom Left",
    saved_accounts: "Saved Accounts",
    save_account: "Save Account",
    account_name: "Account Name (Optional)",
    account_name_placeholder: "e.g. Main Account",
    switch_account_btn: "Switch Account",
    add_new_account: "Add New Account",
    back_to_accounts: "Back to Accounts",
    edit_account: "Edit Account",
    choose_avatar: "Choose Avatar",
    cancel: "Cancel",
    save_changes: "Save",

    // Addon Manager
    tab_addons: "Add-ons",
    addon_warning: "This section modifies Stremio settings directly. It's recommended to back up before any change.",
    addon_backup_title: "Backup & Restore",
    addon_backup_desc: "Save your current addon settings or restore from a previous file.",
    addon_backup_btn: "Export Backup",
    addon_restore_btn: "Restore",
    addon_install_title: "Install New Addon",
    addon_install_desc: "Enter a manifest.json URL to install an addon to your account.",
    addon_install_btn: "Install",
    addon_list_title: "Installed Add-ons",
    addon_list_desc: "Drag & drop to reorder. Click Edit to manage catalogs.",
    addon_sync_btn: "Sync",
    addon_protected: "Protected",
    addon_edit_btn: "Edit",
    addon_remove_btn: "Remove",
    catalog_modal_hint: "Drag to reorder. Edit names or hide catalogs from your home screen.",
    addon_backup_prompt: "A backup was saved automatically. Continue with the change.",
    addon_backup_prompt_title: "Want to continue?",
    addon_backup_and_continue: "Backup & Continue",
    addon_continue_anyway: "Continue without backup",
    addon_install_ok: "Addon installed ✓",
    addon_remove_ok: "Addon removed",
    addon_restore_ok: "Restore successful ✓",
    addon_sync_ok: "Synced successfully ✓",
    addon_catalog_save_ok: "Catalogs saved ✓",
    addon_err_no_url: "Please enter an addon URL",
    addon_err_fetch: "Failed to fetch addon manifest",
    addon_err_save: "Error saving changes",
    addon_auto_sync_title: "Auto Sync",
    addon_auto_sync_desc: "Instantly save changes to Stremio when reordering or removing addons without clicking sync.",
    addon_disable_warning_title: "Disable Backup Warnings",
    addon_disable_warning_desc: "Do not show the backup reminder when removing an addon or editing catalogs.",
    addon_disable_protected_title: "Protected Addon Warning",
    addon_disable_protected_desc: "Disable the warning message when attempting to delete an official/protected addon.",

    // Addon Update Checker (EN)
    addon_updates_title: "Check for Updates",
    addon_updates_desc: "Check if newer versions are available for your installed addons.",
    addon_updates_check_btn: "Check Now",
    addon_updates_checking: "Checking...",
    addon_updates_none: "All addons are up to date ✓",
    addon_updates_found: "Update available",
    addon_updates_update_btn: "Update",
    addon_updates_open_btn: "Open Manually",
    addon_updates_update_ok: "Updated successfully ✓",
    addon_updates_update_err: "Update failed",
    addon_updates_last_check: "Last checked:",
    addon_updates_last_check_never: "Never checked",
    addon_updates_complex_hint: "Has custom settings",
    addon_updates_error: "Check failed. Verify your connection",
    addon_updates_add_btn: "Add Update",
    addon_updates_paste_hint: "Configure from the link, then paste the new Manifest URL here:",
    addon_updates_save_btn: "Save",
    addon_updates_cancel_btn: "Cancel",
    addon_updates_invalid_url: "Invalid addon URL",

    // Stremio Web Enhancer
    tab_webenhancer: 'Stremio Web',
    community_ratings_title: "Community Ratings",
    enable_ratings_title: "Enable Ratings",
    enable_ratings_desc: "Show RT, Metacritic, Letterboxd, etc. next to the IMDb badge when opening an item.",
    popup_ratings_title: "Ratings in Extension",
    popup_ratings_desc: "Show community ratings inside the item details page when clicked from the library.",
    ratings_source_title: "Ratings Source",
    ratings_source_desc: "Choose the service to fetch ratings from. Both require a free API key.",
    source_mdblist: "MDBList (Recommended)",
    api_key_placeholder: "Enter key here...",
    test_api_btn: "Test",
    mdblist_key_desc: "Get a free key from <a href=\"https://mdblist.com/api/\" target=\"_blank\" style=\"color:var(--accent-light)\">mdblist.com/api</a>",
    publicmetadb_key_desc: "Get a free key from <a href=\"https://publicmetadb.com\" target=\"_blank\" style=\"color:var(--accent-light)\">publicmetadb.com</a><br><span style=\"opacity:0.7;font-size:10px;\">← Developer section</span>",
    platforms_filter_title: "Platform Filters",
    platforms_filter_desc: "Choose which platforms' ratings you want to display next to the item.",
    web_appearance_title: "Stremio Web Appearance",
    stremio_web_font_title: "Custom Font",
    stremio_web_font_desc: "Applied instantly to Stremio Web.",
    font_default: "Default (No change)",
    stremio_web_oled_title: "OLED Black Theme",
    stremio_web_oled_desc: "Replace gray backgrounds with true black to save battery and reduce eye strain.",
    theme_title: "Appearance (Theme)",
    theme_desc: "Customize UI colors and style.",
    theme_default: "Default",
    theme_oled: "Soft OLED Purple",
    rating_rt_critics: "Rotten Tomatoes (Critics)",
    rating_rt_audience: "Rotten Tomatoes (Audience)",
    rating_meta_critics: "Metacritic (Critics)",
    rating_meta_audience: "Metacritic (Audience)",
    stremio_web_accent_title: "Custom Accent Color",
    stremio_web_accent_desc: "Changes the default purple accent in Stremio Web UI.",
    btn_reset: "Reset",
    api_test_empty: "Enter key first",
    api_test_success: "✓ Works — {count} sources",
    api_test_error: "✗ Error: {error}",
    api_test_no_resp: "No response",
    api_testing: "...",

    // User Profiles
    profiles_title: "Profiles",
    profile_master_badge: "Master",
    profile_locked: "This profile is currently locked",
    profile_pin_title: "Enter Profile PIN",
    profile_pin_desc: "This profile is protected with a PIN.",
    profile_pin_placeholder: "••••",
    profile_pin_confirm: "Unlock",
    profile_pin_required: "Please enter the PIN",
    profile_pin_wrong: "Incorrect PIN",
    profile_switched: "Switched to {name} ✓",
    profile_switch_failed: "Failed to switch profile",
    profile_no_master_key: "Please log in again to enable profile switching",
    addon_restricted_msg: "This profile cannot manage addons. Switch to the Master profile to make changes.",
    active_profile_label: "Profile: {name}",

    // Upcoming & Library Filters & Extension Backup
    tab_upcoming: "Upcoming",
    sort_rating: "Rating",
    sort_year: "Year",
    filter_all_genres: "All Genres",
    filter_all_years: "All Years",
    empty_upcoming: "No upcoming episodes for your library series",
    upcoming_today: "Today",
    upcoming_tomorrow: "Tomorrow",
    upcoming_in_days: "In {days} days",
    upcoming_episodes_count: "{count} eps",
    ext_backup_title: "Extension Settings Backup",
    ext_backup_desc: "Export or import all StremioHub preferences (theme, sites, fonts, and rating keys) without login credentials.",
    ext_export_btn: "Export Settings",
    ext_import_btn: "Import Settings",
    ext_export_ok: "Extension settings exported ✓",
    ext_import_ok: "Settings imported successfully ✓",
    ext_import_err: "Invalid settings file",
    tmdb_key_title: "TMDB API Key (Optional)",
    tmdb_key_desc: 'Unlocks TMDB upcoming calendar, Arabic overview, studios & similar works. <a href="https://www.themoviedb.org/settings/api" target="_blank" style="color:var(--accent-light)">Get free key</a>',
    tmdb_key_placeholder: "TMDB API Key or Read Token...",
    tmdb_test_ok: "✓ TMDB key is valid",
    tmdb_test_err: "✗ Invalid TMDB key: {error}",
    upcoming_src_library: "My Library",
    upcoming_src_tmdb: "Explore TMDB",
    upcoming_tmdb_setup_title: "Enable TMDB Explore Calendar & Rich Details",
    upcoming_tmdb_setup_desc: "Add a free TMDB key to browse upcoming movies & episodes from TMDB, Arabic descriptions, studios, and similar titles.",
    tmdb_save_activate: "Save & Enable",
    tmdb_get_key_link: "Get free TMDB key ↗",
    tmdb_open_settings: "Go to Settings",
    upcoming_movie_badge: "Movie",
    empty_upcoming_tmdb: "No upcoming TMDB releases found right now",
    tmdb_studios_title: "Studios & Networks",
    tmdb_similar_title: "Similar Titles",
    desc_show_addon: "Show Addon Overview",
    desc_show_tmdb_ar: "Show TMDB Arabic",
    tmdb_no_imdb: "No IMDb ID found for this title",
    tmdb_status_returning: "Returning Series",
    tmdb_status_ended: "Ended",
    tmdb_status_canceled: "Canceled",
    tmdb_status_released: "Released",
    tmdb_status_upcoming: "Upcoming",
    tmdb_cal_customize: "Customize",
    tmdb_cal_type_label: "Type",
    tmdb_cal_type_all: "All (Movies & Series)",
    tmdb_cal_type_tv: "Series Only",
    tmdb_cal_type_movie: "Movies Only",
    tmdb_cal_days_label: "Time Window",
    tmdb_cal_days_7: "Next 7 days",
    tmdb_cal_days_14: "Next 14 days",
    tmdb_cal_days_30: "Next 30 days",
    tmdb_cal_days_60: "Next 60 days",
    tmdb_cal_genre_label: "Genre",
    tmdb_genre_action: "Action & Adventure",
    tmdb_genre_drama: "Drama",
    tmdb_genre_comedy: "Comedy",
    tmdb_genre_animation: "Anime & Animation",
    tmdb_genre_scifi: "Sci-Fi & Fantasy",
    tmdb_genre_crime: "Crime",
    tmdb_genre_mystery: "Mystery",
    tmdb_genre_horror: "Horror",
    tmdb_genre_romance: "Romance",
    tmdb_genre_doc: "Documentary",
    tmdb_cal_lang_label: "Original Language",
    tmdb_cal_lang_all: "All Languages",
    tmdb_lang_en: "English",
    tmdb_lang_ar: "Arabic",
    tmdb_lang_ja: "Japanese (Anime)",
    tmdb_lang_ko: "Korean",
    tmdb_lang_tr: "Turkish",
    tmdb_lang_es: "Spanish",
    tmdb_cal_rating_label: "Min Rating",
    tmdb_cal_rating_all: "All Ratings",
    tmdb_cal_reset: "Reset",
    whats_new_btn_title: "What's New in this update",
    wn_heading: "What's New",
    wn_s1_title: "Stremio Profiles & Instant 4-Box PIN",
    wn_s1_desc: "Switch seamlessly between account profiles with isolated libraries and addon permissions, plus auto-submit on the 4th PIN digit.",
    wn_s2_title: "Upcoming Calendar & Customizable TMDB Explore",
    wn_s2_desc: "Track upcoming episodes from your library or explore TMDB releases customized by type, time window, genre, language, and rating.",
    wn_s3_title: "Rich TMDB Details & Library Filters",
    wn_s3_desc: "View Arabic overviews with quick source toggle, studios & similar works, plus filter your library by genre, year, and IMDb rating.",
    wn_s4_title: "Full Settings Backup & Stremio Web v6.2",
    wn_s4_desc: "Safely export/import all preferences without credentials, alongside updated Stremio Web themes/ratings and active profile toast.",
    wn_prev: "Back",
    wn_next: "Next",
    wn_done: "Get Started",
    settings_wn_title: "What's New Tour",
    settings_wn_desc: "Review the latest features and improvements added in this release anytime.",
    settings_wn_btn: "View Features",
    wn_s5_title: "Support StremioHub Development",
    wn_s5_desc: "StremioHub is free for everyone — buying me a coffee helps maintain the extension and bring even better updates.",
    wn_support_cta: "Buy me a coffee on Ko-fi ☕",
    wn_tvt_native: "Start Watching",
    wn_tvt_hub_btn: "Save to Stremio",
    wn_tvt_toast: "Saved (Yasser)",
    wn_tvt_title: "tvt.watch Integration & Profile Toast",
    wn_tvt_desc: "Save or open shows and movies directly from tvt.watch pages with TMDB matching and active profile confirmation."
  }
};

function applyI18N(lang) {
  const t = I18N[lang] || I18N.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (key.includes('_desc') && t[key].includes('<')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (t[key]) el.title = t[key];
  });

  const btnTranslate = document.getElementById('btn-translate');
  if (btnTranslate) {
    btnTranslate.style.display = lang === 'en' ? 'none' : '';
  }

  const supportHeaderBtn = document.getElementById('support-header-btn');
  if (supportHeaderBtn) {
    supportHeaderBtn.href = t.support_url || "https://creators.sa/i";
    supportHeaderBtn.title = t.support_text || "أعجبتك الإضافة؟";
  }

  const supportFooterBtn = document.getElementById('support-footer-btn');
  if (supportFooterBtn) {
    supportFooterBtn.href = t.support_url || "https://creators.sa/i";
    const svgIcon = supportFooterBtn.innerHTML.match(/<svg.*?<\/svg>/s)?.[0] || '';
    supportFooterBtn.innerHTML = svgIcon + ' ' + (t.support_text || "أعجبتك الإضافة؟");
  }

  const wnSupportCta = document.getElementById('wn-support-cta');
  if (wnSupportCta) {
    wnSupportCta.href = t.support_url || "https://creators.sa/i";
  }

  if (typeof setWhatsNewTvtShotLang === 'function') {
    setWhatsNewTvtShotLang(lang === 'en' ? 'en' : 'ar');
  }

  if (typeof state !== 'undefined' && state.upcomingLoadedFor) {
    renderUpcoming();
  }
  if (typeof syncTabIndicator === 'function') {
    setTimeout(() => syncTabIndicator(), 10);
  }
}

// popup.js — StremioHub Main Controller (Self-contained)

// ==================== Global Image Error Handler (CSP Safe) ====================
document.addEventListener('error', (e) => {
  if (e.target.tagName && e.target.tagName.toLowerCase() === 'img') {
    e.target.style.display = 'none';
  }
}, true);

// ==================== Shared APIs (imported from ../modules/) ====================
const CINEMETA_BASE = 'https://v3-cinemeta.strem.io';

// ==================== Universal Addon Engine ====================
const SearchEngine = {
  async search(query) {
    const encoded = encodeURIComponent(query);
    const urlsToFetch = [];

    if (!state.addons || state.addons.length === 0) {
      urlsToFetch.push(`${CINEMETA_BASE}/catalog/movie/top/search=${encoded}.json`);
      urlsToFetch.push(`${CINEMETA_BASE}/catalog/series/top/search=${encoded}.json`);
    } else {
      state.addons.forEach(addon => {
        if (!addon.manifest || !addon.manifest.catalogs) return;
        addon.manifest.catalogs.forEach(cat => {
          let supportsSearch = false;
          if (cat.extra) {
            supportsSearch = cat.extra.some(e => e.name === 'search');
          } else if (cat.extraSupported) {
            supportsSearch = cat.extraSupported.includes('search');
          }

          if (supportsSearch && (cat.type === 'movie' || cat.type === 'series')) {
            const baseUrl = addon.transportUrl.replace('/manifest.json', '');
            urlsToFetch.push(`${baseUrl}/catalog/${cat.type}/${cat.id}/search=${encoded}.json`);
          }
        });
      });
    }

    const responses = await Promise.allSettled(urlsToFetch.map(url => fetch(url).then(r => r.json())));

    let allMetas = [];
    responses.forEach(res => {
      if (res.status === 'fulfilled' && res.value && res.value.metas) {
        allMetas.push(...res.value.metas);
      }
    });

    const seen = new Set();
    const uniqueMetas = [];
    allMetas.forEach(meta => {
      const id = meta.imdb_id || meta.id;
      if (!seen.has(id)) {
        seen.add(id);
        uniqueMetas.push(meta);
      }
    });

    return uniqueMetas;
  },

  async getMeta(type, imdbId) {
    const urlsToFetch = [];

    if (state.metaAddon && state.metaAddon !== 'auto') {
      urlsToFetch.push(`${state.metaAddon}/meta/${type}/${imdbId}.json`);
    } else if (!state.addons || state.addons.length === 0) {
      urlsToFetch.push(`${CINEMETA_BASE}/meta/${type}/${imdbId}.json`);
    } else {
      state.addons.forEach(addon => {
        if (!addon.manifest || !addon.manifest.resources) return;
        let supportsMeta = false;

        if (Array.isArray(addon.manifest.resources)) {
          addon.manifest.resources.forEach(res => {
            if (typeof res === 'string' && res === 'meta') {
              if (!addon.manifest.types || addon.manifest.types.includes(type)) supportsMeta = true;
            } else if (typeof res === 'object' && res.name === 'meta') {
              if (!res.types || res.types.includes(type)) supportsMeta = true;
            }
          });
        }

        if (supportsMeta) {
          const baseUrl = addon.transportUrl.replace('/manifest.json', '');
          urlsToFetch.push(`${baseUrl}/meta/${type}/${imdbId}.json`);
        }
      });
    }

    if (!urlsToFetch.some(url => url.includes(CINEMETA_BASE))) {
      urlsToFetch.push(`${CINEMETA_BASE}/meta/${type}/${imdbId}.json`);
    }

    const responses = await Promise.allSettled(urlsToFetch.map(url => fetch(url).then(r => r.json())));

    let bestMeta = null;

    // Find Cinemeta fallback which is the last item in urlsToFetch (or anywhere it matched)
    let cinemetaMeta = null;
    responses.forEach((res, i) => {
      if (urlsToFetch[i].includes(CINEMETA_BASE) && res.status === 'fulfilled' && res.value?.meta) {
        cinemetaMeta = res.value.meta;
      }
    });

    // If user selected an addon (or we auto-selected the first one), try to get it
    if (state.metaAddon && state.metaAddon !== 'auto') {
      const selectedRes = responses[0];
      let selectedMeta = null;
      if (selectedRes.status === 'fulfilled' && selectedRes.value?.meta) {
        selectedMeta = selectedRes.value.meta;
      }

      if (cinemetaMeta && selectedMeta) {
        bestMeta = { ...cinemetaMeta, ...selectedMeta };
        // Preserve arrays/fields if the selected addon omitted them
        if (!selectedMeta.cast || selectedMeta.cast.length === 0) bestMeta.cast = cinemetaMeta.cast;
        if (!selectedMeta.director || selectedMeta.director.length === 0) bestMeta.director = cinemetaMeta.director;
        if (!selectedMeta.description) bestMeta.description = cinemetaMeta.description;
      } else {
        bestMeta = selectedMeta || cinemetaMeta;
      }
    } else {
      bestMeta = cinemetaMeta;
    }

    if (!bestMeta) throw new Error('Meta not found across addons');
    return bestMeta;
  }
};

// ==================== UI Helpers ====================
function createSkeletonCards(count = 6) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const card = document.createElement('div');
    card.className = 'item-card skeleton-card';
    card.innerHTML = `
      <div class="skeleton skeleton-poster"></div>
      <div class="item-info">
        <div class="skeleton" style="height:12px;margin-bottom:4px;"></div>
        <div class="skeleton" style="height:10px;width:50%;"></div>
      </div>
    `;
    fragment.appendChild(card);
  }
  return fragment;
}

function createSkeletonList(count = 3) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const card = document.createElement('div');
    card.className = 'continue-card';
    card.style.pointerEvents = 'none';
    card.innerHTML = `
      <div class="skeleton" style="width:50px;height:75px;border-radius:6px;flex-shrink:0;"></div>
      <div class="continue-info" style="flex:1;">
        <div class="skeleton" style="height:14px;width:70%;margin-bottom:6px;"></div>
        <div class="skeleton" style="height:10px;width:45%;margin-bottom:8px;"></div>
        <div class="skeleton" style="height:3px;width:100%;"></div>
      </div>
    `;
    fragment.appendChild(card);
  }
  return fragment;
}

function showToast(message, type = 'info', duration = 2500) {
  const existing = document.getElementById('sh-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'sh-toast';
  toast.className = `toast toast-${type}`;

  let iconHtml = '';
  if (type === 'success') {
    iconHtml = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
  } else if (type === 'error') {
    iconHtml = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
  } else {
    iconHtml = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  }

  toast.innerHTML = `
    <div class="toast-content">
      ${iconHtml}
      <span>${message}</span>
    </div>
  `;

  const container = document.getElementById('toast-container');
  if (container) {
    container.appendChild(toast);
  } else {
    document.getElementById('app').appendChild(toast);
  }

  requestAnimationFrame(() => {
    toast.classList.add('toast-visible');
  });

  setTimeout(() => {
    toast.classList.remove('toast-visible');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ==================== State ====================
const state = {
  language: 'ar',
  currentScreen: 'login',
  currentTab: 'movies',
  currentDetail: null,
  auth: null,
  profiles: [],
  pendingPinProfile: null,
  library: { movies: [], series: [], continue: [] },
  addons: [],
  searchResults: [],
  isFromSearch: false,
  searchFilter: 'all',
  showLibrarySort: true,
  popupSize: 'default',
  theme: 'default',
  cardAnimation: 'spring',
  metaAddon: 'auto',
  librarySort: 'lastwatched',
  libraryGenre: 'all',
  libraryYear: 'all',
  upcomingSource: 'library',
  upcomingEpisodes: [],
  upcomingLoadedFor: null,
  tmdbApiKey: '',
  tmdbUpcomingItems: [],
  tmdbUpcomingLoadedForKey: null,
  tmdbCalendarPrefs: {
    mediaType: 'all',
    days: '30',
    genre: 'all',
    originalLang: 'all',
    minRating: '0'
  },
  preferTmdbArabicDesc: true,
  currentTmdbDetail: null,
  currentDescMode: 'addon',
  currentSettingsTab: 'general',
  disableAddonWarning: false,
  autoSyncAddons: false,
  disableProtectedWarning: false,
  dismissedNotifs: {},
  stremioNotifications: null,
  openMethod: 'web',
  autoSave: true,
  detailMode: 'fullscreen',
  toastEnabled: true,
  toastPosition: 'bottom-right',
  siteActions: {
    google: 'save',
    letterboxd: 'save',
    imdb: 'save',
    tmdb: 'save',
    rt: 'save',
    metacritic: 'save',
    trakt: 'save',
    tvt: 'save'
  },
  sitesEnabled: {
    google: true,
    letterboxd: true,
    imdb: true,
    tmdb: true,
    rt: true,
    metacritic: true,
    trakt: true,
    tvt: true
  }
};

// ==================== DOM Cache ====================
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

// ==================== Init ====================
document.addEventListener('DOMContentLoaded', async () => {
  // Display extension version
  const versionDisplay = document.getElementById('extension-version-display');
  if (versionDisplay) {
    try {
      const manifest = chrome.runtime.getManifest();
      versionDisplay.textContent = `v${manifest.version}`;
    } catch (e) {}
  }

  // Show skeleton UI immediately before any async work (perceived speed boost)
  const moviesGrid = document.getElementById('movies-grid');
  const seriesGrid = document.getElementById('series-grid');
  const continueList = document.getElementById('continue-list');
  if (moviesGrid) moviesGrid.appendChild(createSkeletonCards(6));
  if (seriesGrid) seriesGrid.appendChild(createSkeletonCards(6));
  if (continueList) continueList.appendChild(createSkeletonList(3));

  const localCache = await chrome.storage.local.get(['stremio_auth', 'saved_accounts', 'libraryFilter', 'librarySort', 'libraryGenre', 'libraryYear', 'upcomingSource', 'tmdbApiKey', 'tmdbCalendarPrefs', 'preferTmdbArabicDesc', 'whatsNewAutoShownVersion', 'whatsNewIconDismissedVersion', 'autoSave', 'showLibrarySort', 'popupSize', 'theme', 'cardAnimation', 'detailMode', 'metaAddon', 'dismissedNotifs', 'sitesEnabled', 'openMethod', 'webSwitcher', 'siteActions', 'language', 'toastEnabled', 'toastPosition', 'library_cache', 'currentScreen', 'currentTab', 'currentDetail', 'isFromSearch', 'searchQuery', 'isSearchModalOpen', 'disableAddonWarning', 'autoSyncAddons', 'disableProtectedWarning', 'currentSettingsTab']);

  if (localCache.currentScreen) state.currentScreen = localCache.currentScreen;
  if (localCache.currentTab) state.currentTab = localCache.currentTab;
  if (localCache.currentSettingsTab) state.currentSettingsTab = localCache.currentSettingsTab;
  if (localCache.currentDetail) state.currentDetail = localCache.currentDetail;
  if (localCache.isFromSearch !== undefined) state.isFromSearch = localCache.isFromSearch;

  if (localCache.language) state.language = localCache.language;
  applyI18N(state.language);
  if ($('setting-language')) $('setting-language').value = state.language;

  if (localCache.stremio_auth) {
    state.auth = localCache.stremio_auth;
    state.profiles = Array.isArray(localCache.stremio_auth.profiles) ? localCache.stremio_auth.profiles : [];
  }
  if (localCache.saved_accounts) state.saved_accounts = localCache.saved_accounts;
  if (localCache.autoSave !== undefined) state.autoSave = localCache.autoSave;
  if (localCache.showLibrarySort !== undefined) state.showLibrarySort = localCache.showLibrarySort;
  if (localCache.libraryFilter) state.libraryFilter = localCache.libraryFilter;
  if (localCache.librarySort) state.librarySort = localCache.librarySort;
  if (localCache.libraryGenre) state.libraryGenre = localCache.libraryGenre;
  if (localCache.libraryYear) state.libraryYear = localCache.libraryYear;
  if (localCache.upcomingSource === 'tmdb' || localCache.upcomingSource === 'library') state.upcomingSource = localCache.upcomingSource;
  if (localCache.tmdbApiKey) state.tmdbApiKey = localCache.tmdbApiKey;
  if (localCache.tmdbCalendarPrefs && typeof localCache.tmdbCalendarPrefs === 'object') {
    state.tmdbCalendarPrefs = { ...state.tmdbCalendarPrefs, ...localCache.tmdbCalendarPrefs };
  }
  if (localCache.preferTmdbArabicDesc !== undefined) state.preferTmdbArabicDesc = localCache.preferTmdbArabicDesc;
  if (localCache.popupSize) state.popupSize = localCache.popupSize;
  if (localCache.theme) state.theme = localCache.theme;
  if (localCache.cardAnimation) state.cardAnimation = localCache.cardAnimation;
  if (localCache.detailMode) state.detailMode = localCache.detailMode;
  if (localCache.metaAddon) state.metaAddon = localCache.metaAddon;
  if (localCache.sitesEnabled) state.sitesEnabled = localCache.sitesEnabled;
  if (localCache.openMethod) state.openMethod = localCache.openMethod;

  if (localCache.siteActions) state.siteActions = localCache.siteActions;
  if (localCache.toastEnabled !== undefined) state.toastEnabled = localCache.toastEnabled;
  if (localCache.toastPosition) state.toastPosition = localCache.toastPosition;
  if (localCache.disableAddonWarning !== undefined) state.disableAddonWarning = localCache.disableAddonWarning;
  if (localCache.autoSyncAddons !== undefined) state.autoSyncAddons = localCache.autoSyncAddons;
  if (localCache.disableProtectedWarning !== undefined) state.disableProtectedWarning = localCache.disableProtectedWarning;

  if ($('setting-autosave')) $('setting-autosave').checked = state.autoSave;
  if ($('setting-show-sort')) $('setting-show-sort').checked = state.showLibrarySort;
  if ($('setting-toast-enabled')) $('setting-toast-enabled').checked = state.toastEnabled;
  if ($('setting-toast-position')) $('setting-toast-position').value = state.toastPosition;
  if ($('setting-popup-size')) $('setting-popup-size').value = state.popupSize || 'default';
  if ($('setting-theme')) $('setting-theme').value = state.theme || 'default';
  if ($('setting-card-anim')) $('setting-card-anim').value = state.cardAnimation || 'spring';
  if ($('setting-detail-mode')) {
    $('setting-detail-mode').value = state.detailMode || 'fullscreen';
    document.body.classList.toggle('detail-mode-card', state.detailMode === 'card');
  }
  if ($('setting-open-method')) $('setting-open-method').value = state.openMethod;
  if ($('setting-tmdb-key')) $('setting-tmdb-key').value = state.tmdbApiKey || '';
  syncTmdbCalendarFiltersUI();
  updateUpcomingSourceUI();



  if ($('setting-language')) {
    $('setting-language').addEventListener('change', (e) => {
      const newLang = e.target.value;
      state.language = newLang;
      chrome.storage.local.set({ language: newLang });
      applyI18N(newLang);
      renderUserProfilesUI();
    });
  }
  // Sync sites toggles and actions
  const sites = ['google', 'letterboxd', 'imdb', 'tmdb', 'rt', 'metacritic', 'trakt', 'tvt'];
  sites.forEach(site => {
    const el = $(`site-${site}`);
    if (el) el.checked = state.sitesEnabled[site] !== false;
    const actionEl = $(`action-${site}`);
    if (actionEl) actionEl.value = state.siteActions[site] || 'save';
  });

  if (state.popupSize === 'compact') {
    document.body.classList.add('compact-mode');
  } else if (state.popupSize === 'mini') {
    document.body.classList.add('mini-mode');
  }
  if (state.theme === 'oled') {
    document.body.classList.add('theme-oled');
  }
  document.body.classList.add('anim-' + (state.cardAnimation || 'spring'));

  state.dismissedNotifs = localCache.dismissedNotifs || {};

  updateLibrarySortUI();

  if (state.auth?.authKey) {
    showScreen(state.currentScreen === 'settings' ? 'settings' : 'main');
    await loadLibrary(false, localCache.library_cache);
    await checkPendingSearch();

    if (localCache.isSearchModalOpen) {
      const modal = $('search-modal');
      if (modal) modal.classList.remove('hidden');
      if (localCache.searchQuery) {
        const input = $('global-search-input');
        if (input) {
          input.value = localCache.searchQuery;
          performSearch(localCache.searchQuery);
        }
      }
    }

    if (state.currentDetail) {
      openDetail(state.currentDetail.libraryItem || state.currentDetail.meta || state.currentDetail);
    } else {
      setTimeout(() => {
        switchTab(state.currentTab);
      }, 50);
    }
  } else {
    showScreen('login');
    renderSavedAccounts(localCache.saved_accounts || []);
  }

  setupEventListeners();
  initAvatarPicker();
  initSettingsAvatarPicker();
  setupAddonManagerListeners();
  initWhatsNew(localCache);

  // تحديث الإضافات والبروفايلات تلقائياً في الخلفية عند كل فتح للإضافة
  if (state.auth?.authKey) {
    loadAndRenderAddons().catch(() => {});
    refreshUserProfiles().catch(() => {});
  }
});

// ==================== What's New Showcase ====================
let wnCurrentSlide = 0;
let wnOpenedSource = 'auto';
const WN_TOTAL_SLIDES = 6;

function getCurrentExtensionVersion() {
  try {
    return chrome.runtime.getManifest()?.version || '1.7.0';
  } catch (_) {
    return '1.7.0';
  }
}

function setWhatsNewSlide(index) {
  wnCurrentSlide = Math.max(0, Math.min(WN_TOTAL_SLIDES - 1, index));
  $$('#whats-new-modal .wn-slide').forEach((slide, i) => {
    slide.classList.toggle('active', i === wnCurrentSlide);
  });
  $$('#wn-dots .wn-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === wnCurrentSlide);
  });
  const progress = $('wn-progress-fill');
  if (progress) {
    progress.style.width = `${((wnCurrentSlide + 1) / WN_TOTAL_SLIDES) * 100}%`;
  }
  const prevBtn = $('wn-prev-btn');
  const nextBtn = $('wn-next-btn');
  const doneBtn = $('wn-done-btn');
  if (prevBtn) prevBtn.classList.toggle('hidden', wnCurrentSlide === 0);
  if (nextBtn) nextBtn.classList.toggle('hidden', wnCurrentSlide === WN_TOTAL_SLIDES - 1);
  if (doneBtn) doneBtn.classList.toggle('hidden', wnCurrentSlide !== WN_TOTAL_SLIDES - 1);
}

function setWhatsNewTvtShotLang(shotLang = 'ar') {
  const isEn = shotLang === 'en';
  const arImg = $('wn-tvt-shot-ar');
  const enImg = $('wn-tvt-shot-en');
  const urlEl = $('wn-tvt-shot-url');
  if (arImg) arImg.classList.toggle('active', !isEn);
  if (enImg) enImg.classList.toggle('active', isEn);
  if (urlEl) urlEl.textContent = isEn ? 'tvt.watch/show/688' : 'tvt.watch/ar/show/688';
  $$('.wn-tvt-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.wnTvtLang === (isEn ? 'en' : 'ar'));
  });
}

function openWhatsNewModal(source = 'auto') {
  wnOpenedSource = source;
  const pill = $('wn-version-pill');
  if (pill) pill.textContent = `v${getCurrentExtensionVersion()}`;
  setWhatsNewTvtShotLang(state.language === 'en' ? 'en' : 'ar');
  setWhatsNewSlide(0);
  const modal = $('whats-new-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeWhatsNewModal() {
  const modal = $('whats-new-modal');
  if (modal) modal.classList.add('hidden');

  const ver = getCurrentExtensionVersion();
  const payload = { whatsNewAutoShownVersion: ver };
  if (wnOpenedSource === 'icon') {
    payload.whatsNewIconDismissedVersion = ver;
    const headerBtn = $('whats-new-header-btn');
    if (headerBtn) headerBtn.classList.add('hidden');
    setTimeout(() => syncTabIndicator(), 10);
  }
  chrome.storage.local.set(payload);
}

function initWhatsNew(localCache = {}) {
  const ver = getCurrentExtensionVersion();
  const pill = $('wn-version-pill');
  if (pill) pill.textContent = `v${ver}`;

  const headerBtn = $('whats-new-header-btn');
  const shouldShowIcon = localCache.whatsNewIconDismissedVersion !== ver;
  if (headerBtn) {
    headerBtn.classList.toggle('hidden', !shouldShowIcon);
    if (shouldShowIcon) {
      setTimeout(() => syncTabIndicator(), 15);
    }
    headerBtn.addEventListener('click', () => {
      // Persist dismissal immediately so the icon disappears after this second look
      chrome.storage.local.set({
        whatsNewAutoShownVersion: ver,
        whatsNewIconDismissedVersion: ver
      });
      openWhatsNewModal('icon');
    });
  }

  const settingsWhatsNewBtn = $('settings-whats-new-btn');
  if (settingsWhatsNewBtn) {
    settingsWhatsNewBtn.addEventListener('click', () => openWhatsNewModal('settings'));
  }

  const versionDisplay = $('extension-version-display');
  if (versionDisplay) {
    versionDisplay.style.cursor = 'pointer';
    versionDisplay.title = I18N[state.language || 'ar']?.whats_new_btn_title || "What's New";
    versionDisplay.addEventListener('click', () => openWhatsNewModal('settings'));
  }

  const closeX = $('wn-close-x');
  const doneBtn = $('wn-done-btn');
  const prevBtn = $('wn-prev-btn');
  const nextBtn = $('wn-next-btn');
  const modal = $('whats-new-modal');

  if (closeX) closeX.addEventListener('click', closeWhatsNewModal);
  if (doneBtn) doneBtn.addEventListener('click', closeWhatsNewModal);
  if (prevBtn) prevBtn.addEventListener('click', () => setWhatsNewSlide(wnCurrentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => setWhatsNewSlide(wnCurrentSlide + 1));

  $$('#wn-dots .wn-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.wnDot || 0);
      setWhatsNewSlide(idx);
    });
  });

  $$('.wn-tvt-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setWhatsNewTvtShotLang(btn.dataset.wnTvtLang || 'ar');
    });
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeWhatsNewModal();
    });
  }

  const isSettingsTabRedirect = window.location.search.includes('settingsTab=');
  if (!isSettingsTabRedirect && localCache.whatsNewAutoShownVersion !== ver) {
    setTimeout(() => openWhatsNewModal('auto'), 120);
  }
}


// ==================== Saved Accounts Rendering ====================
function renderSavedAccounts(accounts) {
  const section = $('saved-accounts-section');
  const list = $('saved-accounts-list');
  const loginFormContainer = $('login-form-container');
  const backToAccountsBtn = $('back-to-accounts-btn');
  if (!section || !list || !loginFormContainer) return;

  if (!accounts || accounts.length === 0) {
    section.classList.add('hidden');
    loginFormContainer.classList.remove('hidden');
    if (backToAccountsBtn) backToAccountsBtn.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  loginFormContainer.classList.add('hidden');
  if (backToAccountsBtn) backToAccountsBtn.classList.remove('hidden');

  list.innerHTML = '';

  accounts.forEach((acc, index) => {
    const card = document.createElement('div');
    card.className = 'saved-account-card';

    // Fallback name if none provided
    const displayName = acc.name || acc.email;
    // Get first letter for icon
    const initial = (acc.name || acc.email || '?').charAt(0).toUpperCase();

    let avatarHtml = `<div class="saved-account-icon">${initial}</div>`;
    if (acc.avatar_id && window.AVATARS) {
      const av = window.AVATARS.find(a => a.id === acc.avatar_id);
      if (av) {
        avatarHtml = `<div class="saved-account-icon" style="background-color: ${av.bg_color}; border: none;"><img src="../assets/avatars/${av.storage_path}" alt="${av.display_name}"></div>`;
      }
    }

    card.innerHTML = `
      <div class="saved-account-info">
        ${avatarHtml}
        <div class="saved-account-details">
          <span class="saved-account-name">${displayName}</span>
        </div>
      </div>
      <div class="saved-account-actions">
        <button class="saved-account-action-btn edit" title="تعديل" data-index="${index}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
        <button class="saved-account-action-btn delete" title="حذف" data-index="${index}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;

    // Click handler for login
    card.querySelector('.saved-account-info').addEventListener('click', async () => {
      setLoginLoading(true);
      state.auth = {
        ...acc.auth,
        masterKey: acc.auth?.masterKey || (!acc.auth?.parentId ? acc.auth?.authKey : null)
      };
      state.profiles = Array.isArray(state.auth.profiles) ? state.auth.profiles : [];
      AddonManager.reset();
      await chrome.storage.local.set({ stremio_auth: state.auth });
      showScreen('main');
      await loadLibrary(true); // force refresh since we might be logging into a different account
      loadAndRenderAddons().catch(() => {});
      refreshUserProfiles().catch(() => {});
      setLoginLoading(false);
    });

    // Click handler for edit
    card.querySelector('.saved-account-action-btn.edit').addEventListener('click', (e) => {
      e.stopPropagation();
      openEditAccountModal(index);
    });

    // Click handler for delete
    card.querySelector('.saved-account-action-btn.delete').addEventListener('click', async (e) => {
      e.stopPropagation();
      const newAccounts = [...accounts];
      newAccounts.splice(index, 1);
      await chrome.storage.local.set({ saved_accounts: newAccounts });
      renderSavedAccounts(newAccounts);
    });

    list.appendChild(card);
  });
}

let editAccountActiveIndex = -1;

function openEditAccountModal(index) {
  const modal = $('edit-account-modal');
  if (!modal) return;
  const accounts = state.saved_accounts || [];
  const acc = accounts[index];
  if (!acc) return;

  editAccountActiveIndex = index;
  window.editAccountSelectedAvatarId = acc.avatar_id || null;

  const nameInput = $('edit-account-name-input');
  if (nameInput) nameInput.value = acc.name || acc.email || '';

  const container = $('edit-avatar-picker-list');
  if (container && window.AVATARS) {
    container.innerHTML = '';
    window.AVATARS.forEach(avatar => {
      const el = document.createElement('div');
      el.className = 'avatar-item';
      if (window.editAccountSelectedAvatarId === avatar.id) el.classList.add('selected');
      el.style.backgroundColor = avatar.bg_color;
      el.innerHTML = `<img src="../assets/avatars/${avatar.storage_path}" alt="${avatar.display_name}">`;
      el.addEventListener('click', () => {
        container.querySelectorAll('.avatar-item').forEach(i => i.classList.remove('selected'));
        el.classList.add('selected');
        window.editAccountSelectedAvatarId = avatar.id;
      });
      container.appendChild(el);
    });
  }

  modal.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  const closeEditBtn = $('close-edit-account-btn');
  const saveEditBtn = $('save-edit-account-btn');
  const editModal = $('edit-account-modal');

  if (closeEditBtn && editModal) {
    closeEditBtn.addEventListener('click', () => {
      editModal.classList.add('hidden');
    });
  }

  if (saveEditBtn && editModal) {
    saveEditBtn.addEventListener('click', async () => {
      if (editAccountActiveIndex === -1) return;
      const accounts = state.saved_accounts || [];
      const acc = accounts[editAccountActiveIndex];
      if (!acc) return;

      const nameInput = $('edit-account-name-input');
      if (nameInput) acc.name = nameInput.value.trim();

      acc.avatar_id = window.editAccountSelectedAvatarId;

      await chrome.storage.local.set({ saved_accounts: accounts });
      state.saved_accounts = accounts;

      // Re-render list
      renderSavedAccounts(accounts);

      editModal.classList.add('hidden');
      showToast(state.language === 'ar' ? 'تم تحديث الحساب' : 'Account updated', 'success');
    });
  }
});

// ==================== Screen Management ====================
function showScreen(name) {
  $$('.screen').forEach(s => s.classList.add('hidden'));
  $(`screen-${name}`).classList.remove('hidden');
  state.currentScreen = name;
  chrome.storage.local.set({ currentScreen: name });

  if (name === 'settings') {
    const emailEl = $('settings-user-email');
    if (emailEl) {
      emailEl.textContent = state.auth?.email || 'غير معروف';
    }

    // Initialize the tab position on screen open
    setTimeout(() => switchSettingsTab(state.currentSettingsTab || 'general'), 10);
  }

  if (name === 'main' || name === 'settings') {
    renderUserProfilesUI();
    updateAddonRestrictionUI();
  }

  if (name === 'main') {
    setTimeout(() => syncTabIndicator(), 10);
  }
}

function syncTabIndicator() {
  const btn = document.querySelector(`.tab-btn[data-tab="${state.currentTab}"]`);
  const indicator = document.querySelector('.tab-indicator');
  if (btn && indicator && btn.offsetWidth > 0) {
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
  }
}

// ==================== Stremio User Profiles ====================
function getStremioProfileAvatarUrl(profile) {
  if (!profile) return null;
  if (typeof profile.gravatar === 'string' && /^https:\/\/([a-z0-9-]+\.)?gravatar\.com\/avatar\//i.test(profile.gravatar)) {
    return profile.gravatar;
  }
  if (typeof profile.avatar === 'number' && profile.avatar >= 0 && profile.avatar <= 11) {
    return `https://www.stremio.com/images/avatars/avatar-${profile.avatar}.png`;
  }
  return null;
}

function renderProfileMiniAvatarHtml(profile) {
  const url = getStremioProfileAvatarUrl(profile);
  if (url) {
    return `<div class="profile-mini-avatar"><img src="${escapeHTML(url)}" alt="${escapeHTML(profile.name)}"></div>`;
  }
  const initial = (profile?.name || '?').charAt(0).toUpperCase();
  return `<div class="profile-mini-avatar">${escapeHTML(initial)}</div>`;
}

function getActiveStremioProfile() {
  if (!Array.isArray(state.profiles) || state.profiles.length === 0) return null;
  return state.profiles.find(p => p.selected || p.id === state.auth?.userId) || state.profiles[0];
}

function renderUserProfilesUI() {
  const lang = state.language || 'ar';
  const t = I18N[lang] || I18N.ar;
  const acc = (state.saved_accounts || []).find(a => a.email === state.auth?.email);
  const profiles = Array.isArray(state.profiles) ? state.profiles : [];
  const activeProfile = getActiveStremioProfile();
  const hasMultipleProfiles = profiles.length > 1;
  const isSubProfile = Boolean(state.auth?.parentId || (activeProfile && !activeProfile.isMaster));

  // Resolve display avatar: if on a sub-profile with its own Stremio avatar/gravatar, show it;
  // otherwise prefer saved StremioHub custom avatar, then Stremio profile avatar, then default SVG.
  const customAv = (acc && acc.avatar_id && window.AVATARS)
    ? window.AVATARS.find(a => a.id === acc.avatar_id)
    : null;
  const stremioAvUrl = activeProfile ? getStremioProfileAvatarUrl(activeProfile) : null;

  const settingsAvatarEl = document.querySelector('.account-avatar');
  if (settingsAvatarEl) {
    const editOverlayHtml = `<div class="avatar-edit-overlay" style="position: absolute; bottom: 0; left: 0; right: 0; background: rgba(0,0,0,0.6); height: 16px; display: flex; align-items: center; justify-content: center;"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></div>`;
    if (!isSubProfile && customAv) {
      settingsAvatarEl.style.backgroundColor = customAv.bg_color;
      settingsAvatarEl.innerHTML = `<img src="../assets/avatars/${customAv.storage_path}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" alt="${escapeHTML(customAv.display_name)}">` + editOverlayHtml;
    } else if (stremioAvUrl) {
      settingsAvatarEl.style.backgroundColor = '';
      settingsAvatarEl.innerHTML = `<img src="${escapeHTML(stremioAvUrl)}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" alt="${escapeHTML(activeProfile?.name || 'Profile')}">` + editOverlayHtml;
    } else if (customAv) {
      settingsAvatarEl.style.backgroundColor = customAv.bg_color;
      settingsAvatarEl.innerHTML = `<img src="../assets/avatars/${customAv.storage_path}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;" alt="${escapeHTML(customAv.display_name)}">` + editOverlayHtml;
    } else {
      settingsAvatarEl.style.backgroundColor = '';
      settingsAvatarEl.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>` + editOverlayHtml;
    }
  }

  const homeAvatar = $('home-avatar');
  const popoverAvatar = $('popover-avatar');
  if (homeAvatar && popoverAvatar) {
    if (!isSubProfile && customAv) {
      const imgHtml = `<img src="../assets/avatars/${customAv.storage_path}" style="width: 100%; height: 100%; object-fit: cover;" alt="${escapeHTML(customAv.display_name)}">`;
      homeAvatar.innerHTML = imgHtml;
      homeAvatar.style.backgroundColor = customAv.bg_color;
      popoverAvatar.innerHTML = imgHtml;
      popoverAvatar.style.backgroundColor = customAv.bg_color;
    } else if (stremioAvUrl) {
      const imgHtml = `<img src="${escapeHTML(stremioAvUrl)}" style="width: 100%; height: 100%; object-fit: cover;" alt="${escapeHTML(activeProfile?.name || 'Profile')}">`;
      homeAvatar.innerHTML = imgHtml;
      homeAvatar.style.backgroundColor = '';
      popoverAvatar.innerHTML = imgHtml;
      popoverAvatar.style.backgroundColor = '';
    } else if (customAv) {
      const imgHtml = `<img src="../assets/avatars/${customAv.storage_path}" style="width: 100%; height: 100%; object-fit: cover;" alt="${escapeHTML(customAv.display_name)}">`;
      homeAvatar.innerHTML = imgHtml;
      homeAvatar.style.backgroundColor = customAv.bg_color;
      popoverAvatar.innerHTML = imgHtml;
      popoverAvatar.style.backgroundColor = customAv.bg_color;
    } else {
      homeAvatar.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
      homeAvatar.style.backgroundColor = '';
      popoverAvatar.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
      popoverAvatar.style.backgroundColor = '';
    }
  }

  const popName = $('popover-name');
  const popEmail = $('popover-email');
  if (popName && popEmail) {
    popName.textContent = acc?.name || state.auth?.email || 'حسابي';
    popEmail.textContent = state.auth?.email || '';
  }

  const activeName = activeProfile?.name || state.auth?.profileName || '';
  const badgeText = activeName ? (t.active_profile_label || 'Profile: {name}').replace('{name}', activeName) : '';

  const popBadge = $('popover-profile-badge');
  if (popBadge) {
    if (hasMultipleProfiles && badgeText) {
      popBadge.textContent = badgeText;
      popBadge.classList.remove('hidden');
    } else {
      popBadge.classList.add('hidden');
    }
  }

  const settingsBadge = $('settings-active-profile-badge');
  if (settingsBadge) {
    if (hasMultipleProfiles && badgeText) {
      settingsBadge.textContent = badgeText;
      settingsBadge.classList.remove('hidden');
    } else {
      settingsBadge.classList.add('hidden');
    }
  }

  if (homeAvatar) {
    const accountLabel = acc?.name || state.auth?.email || 'Account';
    homeAvatar.title = (hasMultipleProfiles && activeName) ? `${accountLabel} • ${activeName}` : accountLabel;
  }

  // Render Popover Profiles List
  const popSection = $('popover-profiles-section');
  const popDivider = $('popover-profiles-divider');
  const popList = $('popover-profiles-list');
  if (popSection && popDivider && popList) {
    popList.innerHTML = '';
    if (hasMultipleProfiles) {
      popSection.classList.remove('hidden');
      popDivider.classList.remove('hidden');

      profiles.forEach((prof) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'profile-switch-item' + (prof.selected ? ' active' : '') + (prof.locked ? ' locked' : '');

        const statusIcon = prof.selected
          ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
          : (prof.locked || prof.hasPin)
            ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`
            : '';

        btn.innerHTML = `
          ${renderProfileMiniAvatarHtml(prof)}
          <div class="profile-switch-meta">
            <span class="profile-switch-name">${escapeHTML(prof.name)}</span>
            ${prof.isMaster ? `<span class="profile-master-tag">${escapeHTML(t.profile_master_badge || 'Master')}</span>` : ''}
          </div>
          ${statusIcon ? `<span class="profile-status-icon">${statusIcon}</span>` : ''}
        `;

        btn.addEventListener('click', () => switchStremioProfile(prof));
        popList.appendChild(btn);
      });
    } else {
      popSection.classList.add('hidden');
      popDivider.classList.add('hidden');
    }
  }

  // Render Settings Account Card Profiles List
  const settingsSection = $('settings-profiles-section');
  const settingsList = $('settings-profiles-list');
  if (settingsSection && settingsList) {
    settingsList.innerHTML = '';
    if (hasMultipleProfiles) {
      settingsSection.classList.remove('hidden');
      profiles.forEach((prof) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'settings-profile-pill' + (prof.selected ? ' active' : '') + (prof.locked ? ' locked' : '');
        const lockSvg = (prof.locked || prof.hasPin) && !prof.selected
          ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`
          : '';
        pill.innerHTML = `
          ${renderProfileMiniAvatarHtml(prof)}
          <span>${escapeHTML(prof.name)}</span>
          ${lockSvg}
        `;
        pill.addEventListener('click', () => switchStremioProfile(prof));
        settingsList.appendChild(pill);
      });
    } else {
      settingsSection.classList.add('hidden');
    }
  }
}

function updateAddonRestrictionUI() {
  const restricted = state.auth?.canManageAddons === false;
  const banner = $('addon-profile-restricted-banner');
  if (banner) {
    banner.classList.toggle('hidden', !restricted);
  }

  const controlsToDisable = [
    'addon-install-url',
    'addon-install-btn',
    'addon-sync-btn',
    'addon-restore-input',
    'addon-check-updates-btn'
  ];
  controlsToDisable.forEach((id) => {
    const el = $(id);
    if (el) el.disabled = restricted;
  });

  const addonsListEl = $('addons-list');
  if (addonsListEl) {
    addonsListEl.style.opacity = restricted ? '0.65' : '';
    addonsListEl.querySelectorAll('.edit-btn, .remove-btn').forEach((btn) => {
      btn.disabled = restricted;
    });
  }
}

async function refreshUserProfiles() {
  if (!state.auth?.authKey) return;
  try {
    const user = await StremioAPI.getUser(state.auth.authKey);
    if (!user) return;

    let profiles = StremioAPI.parseUserProfiles(user);
    const masterKey = state.auth.masterKey || (!user.parent_id ? state.auth.authKey : null);

    // Fallback: if currently on a sub-profile and sub-profile getUser omitted userProfiles, fetch via masterKey
    if (profiles.length === 0 && masterKey && masterKey !== state.auth.authKey) {
      try {
        const masterUser = await StremioAPI.getUser(masterKey);
        if (masterUser) {
          profiles = StremioAPI.parseUserProfiles(masterUser).map(p => ({
            ...p,
            selected: p.id === user._id
          }));
        }
      } catch (_) {}
    }

    const activeProfile = profiles.find(p => p.selected) || null;

    state.profiles = profiles;
    state.auth = {
      ...state.auth,
      masterKey,
      email: user.email || state.auth.email,
      userId: user._id || state.auth.userId,
      parentId: user.parent_id || null,
      profileName: activeProfile?.name || null,
      canManageAddons: activeProfile ? activeProfile.canManageAddons : true,
      profileAvatar: activeProfile?.avatar ?? null,
      profileGravatar: activeProfile?.gravatar || null,
      profiles
    };

    await chrome.storage.local.set({ stremio_auth: state.auth });
    renderUserProfilesUI();
    updateAddonRestrictionUI();
  } catch (err) {
    console.warn('[StremioHub] refreshUserProfiles failed:', err);
  }
}

function getPinDigitBoxes() {
  return Array.from(document.querySelectorAll('#profile-pin-boxes .pin-digit-box'));
}

function clearPinDigitBoxes() {
  const boxesContainer = $('profile-pin-boxes');
  if (boxesContainer) boxesContainer.classList.remove('error', 'shake');
  getPinDigitBoxes().forEach((box) => {
    box.value = '';
    box.disabled = false;
    box.classList.remove('filled');
  });
}

function openProfilePinModal(profile) {
  const modal = $('profile-pin-modal');
  const boxes = getPinDigitBoxes();
  const errEl = $('profile-pin-error');
  const loadingEl = $('profile-pin-loading');
  const targetEl = $('profile-pin-target');
  if (!modal || boxes.length === 0) return;

  state.pendingPinProfile = profile;
  clearPinDigitBoxes();
  if (loadingEl) loadingEl.classList.add('hidden');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
  if (targetEl) {
    targetEl.innerHTML = `
      <div class="pin-avatar-wrap">
        ${renderProfileMiniAvatarHtml(profile)}
        <span class="pin-lock-dot">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
        </span>
      </div>
      <span class="pin-target-name">${escapeHTML(profile.name)}</span>
    `;
  }
  modal.classList.remove('hidden');
  setTimeout(() => boxes[0]?.focus(), 60);
}

function setupProfilePinModal() {
  const modal = $('profile-pin-modal');
  const boxesContainer = $('profile-pin-boxes');
  const boxes = getPinDigitBoxes();
  const closeBtn = $('close-profile-pin-btn');
  const closeX = $('close-profile-pin-x');
  const errEl = $('profile-pin-error');
  const loadingEl = $('profile-pin-loading');
  if (!modal || !boxesContainer || boxes.length === 0) return;

  let isSubmitting = false;

  const closeModal = () => {
    isSubmitting = false;
    modal.classList.add('hidden');
    state.pendingPinProfile = null;
    clearPinDigitBoxes();
    if (loadingEl) loadingEl.classList.add('hidden');
    if (errEl) errEl.classList.add('hidden');
  };

  const triggerAutoSubmit = async () => {
    if (isSubmitting) return;
    const pin = boxes.map(b => b.value).join('');
    if (pin.length !== boxes.length) return;

    const profile = state.pendingPinProfile;
    if (!profile) {
      closeModal();
      return;
    }

    const t = I18N[state.language || 'ar'] || I18N.ar;
    isSubmitting = true;
    boxesContainer.classList.remove('error', 'shake');
    if (errEl) errEl.classList.add('hidden');
    if (loadingEl) loadingEl.classList.remove('hidden');
    boxes.forEach(b => { b.disabled = true; });

    try {
      const ok = await switchStremioProfile(profile, pin, true);
      if (ok) {
        closeModal();
        return;
      }

      // Wrong PIN: shake, show error, clear and refocus first box
      if (loadingEl) loadingEl.classList.add('hidden');
      if (errEl) {
        errEl.textContent = t.profile_pin_wrong || 'Incorrect PIN';
        errEl.classList.remove('hidden');
      }
      boxes.forEach(b => { b.disabled = false; });
      boxesContainer.classList.add('error', 'shake');
      setTimeout(() => {
        if (state.pendingPinProfile) {
          boxes.forEach(b => {
            b.value = '';
            b.classList.remove('filled');
          });
          boxesContainer.classList.remove('shake');
          boxes[0]?.focus();
        }
      }, 360);
    } finally {
      isSubmitting = false;
    }
  };

  boxes.forEach((box, idx) => {
    box.addEventListener('input', (e) => {
      if (isSubmitting) return;
      boxesContainer.classList.remove('error', 'shake');
      if (errEl) errEl.classList.add('hidden');

      const digits = e.target.value.replace(/\D/g, '');
      if (!digits) {
        box.value = '';
        box.classList.remove('filled');
        return;
      }

      // Handle multi-digit input (e.g. autofill/paste into a single box)
      if (digits.length > 1) {
        for (let i = 0; i < boxes.length; i++) {
          const ch = digits[i] || '';
          boxes[i].value = ch;
          boxes[i].classList.toggle('filled', Boolean(ch));
        }
        const nextEmpty = boxes.findIndex(b => !b.value);
        if (nextEmpty === -1) {
          triggerAutoSubmit();
        } else {
          boxes[nextEmpty].focus();
        }
        return;
      }

      box.value = digits;
      box.classList.add('filled');

      if (idx < boxes.length - 1) {
        boxes[idx + 1].focus();
      } else {
        triggerAutoSubmit();
      }
    });

    box.addEventListener('keydown', (e) => {
      if (isSubmitting) return;
      if (e.key === 'Backspace') {
        if (box.value) {
          box.value = '';
          box.classList.remove('filled');
          boxesContainer.classList.remove('error');
          if (errEl) errEl.classList.add('hidden');
        } else if (idx > 0) {
          boxes[idx - 1].value = '';
          boxes[idx - 1].classList.remove('filled');
          boxes[idx - 1].focus();
        }
        e.preventDefault();
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        boxes[idx - 1].focus();
        e.preventDefault();
      } else if (e.key === 'ArrowRight' && idx < boxes.length - 1) {
        boxes[idx + 1].focus();
        e.preventDefault();
      } else if (e.key === 'Escape') {
        closeModal();
      }
    });

    box.addEventListener('paste', (e) => {
      if (isSubmitting) return;
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
      const digits = pasted.replace(/\D/g, '').slice(0, boxes.length);
      if (!digits) return;
      boxesContainer.classList.remove('error', 'shake');
      if (errEl) errEl.classList.add('hidden');
      for (let i = 0; i < boxes.length; i++) {
        const ch = digits[i] || '';
        boxes[i].value = ch;
        boxes[i].classList.toggle('filled', Boolean(ch));
      }
      if (digits.length === boxes.length) {
        triggerAutoSubmit();
      } else {
        boxes[Math.min(digits.length, boxes.length - 1)].focus();
      }
    });

    box.addEventListener('focus', () => box.select());
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeX) closeX.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal && !isSubmitting) closeModal();
  });
}

async function switchStremioProfile(profile, pin = '', fromPinModal = false) {
  const t = I18N[state.language || 'ar'] || I18N.ar;
  const accountPopover = $('account-popover');

  if (!profile || profile.selected) {
    if (accountPopover) accountPopover.classList.add('hidden');
    return true;
  }

  if (profile.locked) {
    showToast(t.profile_locked || 'This profile is currently locked', 'error');
    return false;
  }

  if (profile.hasPin && !pin) {
    if (accountPopover) accountPopover.classList.add('hidden');
    openProfilePinModal(profile);
    return false;
  }

  const masterKey = state.auth?.masterKey || (!state.auth?.parentId ? state.auth?.authKey : null);
  if (!masterKey) {
    showToast(t.profile_no_master_key || 'Please log in again to enable profile switching', 'error');
    return false;
  }

  try {
    const authRes = await StremioAPI.authenticateProfile(masterKey, profile.id, pin);
    const updatedProfiles = state.profiles.map(p => ({
      ...p,
      selected: p.id === profile.id
    }));

    const newAuth = {
      ...state.auth,
      authKey: authRes.authKey,
      masterKey,
      email: authRes.user?.email || state.auth.email,
      userId: authRes.user?._id || profile.id,
      parentId: authRes.user?.parent_id || (profile.isMaster ? null : state.auth.parentId || state.auth.userId),
      profileName: profile.name,
      canManageAddons: profile.canManageAddons,
      profileAvatar: profile.avatar,
      profileGravatar: profile.gravatar,
      profiles: updatedProfiles
    };

    state.auth = newAuth;
    state.profiles = updatedProfiles;
    state.stremioNotifications = null;
    state.upcomingEpisodes = [];
    state.upcomingLoadedFor = null;
    AddonManager.reset();

    await chrome.storage.local.set({ stremio_auth: newAuth });
    await chrome.storage.local.remove(['library_cache', 'addonUpdates', 'addonUpdatesCheckedAt']);
    try {
      await chrome.action.setBadgeText({ text: '' });
    } catch (_) {}

    if (accountPopover) accountPopover.classList.add('hidden');

    renderUserProfilesUI();
    updateAddonRestrictionUI();

    await Promise.allSettled([
      loadLibrary(true),
      loadAndRenderAddons()
    ]);
    initAddonUpdatesUI();

    showToast((t.profile_switched || 'Switched to {name} ✓').replace('{name}', profile.name), 'success');
    return true;
  } catch (err) {
    console.error('[StremioHub] Profile switch error:', err);
    if (!fromPinModal) {
      showToast(err.message || t.profile_switch_failed || 'Failed to switch profile', 'error');
    }
    return false;
  }
}

function initAvatarPicker() {
  const container = document.getElementById('avatar-picker-list');
  if (!container || !window.AVATARS) return;

  container.innerHTML = '';

  window.AVATARS.forEach((avatar, index) => {
    const el = document.createElement('div');
    el.className = 'avatar-item';
    el.dataset.id = avatar.id;
    el.title = avatar.display_name;
    el.style.backgroundColor = avatar.bg_color;

    // Select the first one by default
    if (index === 0) {
      el.classList.add('selected');
      window.selectedAvatarId = avatar.id;
    }

    const img = document.createElement('img');
    img.src = `../assets/avatars/${avatar.storage_path}`;
    img.alt = avatar.display_name;

    el.appendChild(img);

    el.addEventListener('click', () => {
      document.querySelectorAll('.avatar-item').forEach(a => a.classList.remove('selected'));
      el.classList.add('selected');
      window.selectedAvatarId = avatar.id;
    });

    container.appendChild(el);
  });
}

function initSettingsAvatarPicker() {
  const container = document.getElementById('settings-avatar-picker-list');
  if (!container || !window.AVATARS) return;

  container.innerHTML = '';

  window.AVATARS.forEach((avatar, index) => {
    const el = document.createElement('div');
    el.className = 'avatar-item';
    el.dataset.id = avatar.id;
    el.title = avatar.display_name;
    el.style.backgroundColor = avatar.bg_color;

    const img = document.createElement('img');
    img.src = `../assets/avatars/${avatar.storage_path}`;
    img.alt = avatar.display_name;
    el.appendChild(img);

    el.addEventListener('click', () => {
      container.querySelectorAll('.avatar-item').forEach(a => a.classList.remove('selected'));
      el.classList.add('selected');
      window.settingsSelectedAvatarId = avatar.id;
    });

    container.appendChild(el);
  });
}

// ==================== Event Listeners ====================
function setupEventListeners() {
  const showAddAccountBtn = $('show-add-account-btn');
  const backToAccountsBtn = $('back-to-accounts-btn');
  const loginFormContainer = $('login-form-container');
  const savedAccountsSection = $('saved-accounts-section');

  if (showAddAccountBtn && loginFormContainer && savedAccountsSection) {
    showAddAccountBtn.addEventListener('click', () => {
      savedAccountsSection.classList.add('hidden');
      loginFormContainer.classList.remove('hidden');
    });
  }

  if (backToAccountsBtn && loginFormContainer && savedAccountsSection) {
    backToAccountsBtn.addEventListener('click', () => {
      loginFormContainer.classList.add('hidden');
      savedAccountsSection.classList.remove('hidden');
    });
  }

  // Account Popover Logic
  const homeAvatarBtn = $('home-avatar');
  const accountPopover = $('account-popover');
  if (homeAvatarBtn && accountPopover) {
    homeAvatarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = accountPopover.classList.contains('hidden');
      accountPopover.classList.toggle('hidden');
      if (willOpen) {
        refreshUserProfiles().catch(() => {});
      }
    });

    document.addEventListener('click', (e) => {
      if (!accountPopover.contains(e.target) && e.target !== homeAvatarBtn && !homeAvatarBtn.contains(e.target)) {
        accountPopover.classList.add('hidden');
      }
    });

    const popoverSettingsBtn = $('popover-settings-btn');
    if (popoverSettingsBtn) {
      popoverSettingsBtn.addEventListener('click', () => {
        accountPopover.classList.add('hidden');
        showScreen('settings');
      });
    }

    const popoverSwitchBtn = $('popover-switch-btn');
    if (popoverSwitchBtn) {
      popoverSwitchBtn.addEventListener('click', () => {
        accountPopover.classList.add('hidden');
        handleLogout();
      });
    }
  }

  const saveAccountCheckbox = $('save-account-checkbox');
  const accountNameGroup = $('account-name-group');
  const avatarPickerGroup = $('avatar-picker-group');
  if (saveAccountCheckbox && accountNameGroup && avatarPickerGroup) {
    saveAccountCheckbox.addEventListener('change', (e) => {
      accountNameGroup.style.display = e.target.checked ? 'flex' : 'none';
      avatarPickerGroup.style.display = e.target.checked ? 'flex' : 'none';
    });
    accountNameGroup.style.display = saveAccountCheckbox.checked ? 'flex' : 'none';
    avatarPickerGroup.style.display = saveAccountCheckbox.checked ? 'flex' : 'none';
  }


  setupProfilePinModal();

  // Change Avatar in Settings Logic
  const settingsAvatar = $('settings-avatar');
  const changeAvatarModal = $('change-avatar-modal');
  const closeAvatarModalBtn = $('close-avatar-modal-btn');
  const saveAvatarBtn = $('save-avatar-btn');

  if (settingsAvatar && changeAvatarModal) {
    settingsAvatar.addEventListener('click', async () => {
      changeAvatarModal.classList.remove('hidden');

      const { saved_accounts } = await chrome.storage.local.get(['saved_accounts']);
      const accounts = saved_accounts || [];
      const acc = accounts.find(a => a.email === state.auth?.email);
      let currentAvatarId = acc?.avatar_id;

      const container = $('settings-avatar-picker-list');
      container.querySelectorAll('.avatar-item').forEach(el => {
        el.classList.remove('selected');
        if (el.dataset.id === currentAvatarId) {
          el.classList.add('selected');
          setTimeout(() => {
            el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }, 50);
        }
      });
      window.settingsSelectedAvatarId = currentAvatarId;
    });
  }

  if (closeAvatarModalBtn && changeAvatarModal) {
    closeAvatarModalBtn.addEventListener('click', () => {
      changeAvatarModal.classList.add('hidden');
    });
  }

  if (saveAvatarBtn) {
    saveAvatarBtn.addEventListener('click', async () => {
      if (window.settingsSelectedAvatarId && state.auth?.email) {
        const { saved_accounts } = await chrome.storage.local.get(['saved_accounts']);
        let accounts = saved_accounts || [];
        const index = accounts.findIndex(a => a.email === state.auth.email);
        if (index !== -1) {
          accounts[index].avatar_id = window.settingsSelectedAvatarId;
        } else {
          // If account wasn't saved during login, save it now to store the avatar
          accounts.push({
            email: state.auth.email,
            name: state.auth.email.split('@')[0],
            auth: state.auth,
            avatar_id: window.settingsSelectedAvatarId
          });
        }
        await chrome.storage.local.set({ saved_accounts: accounts });
        state.saved_accounts = accounts;
        showScreen('settings');
      }
      changeAvatarModal.classList.add('hidden');
    });
  }

  const loginLangBtn = $('login-lang-btn');
  if (loginLangBtn) {
    loginLangBtn.addEventListener('click', () => {
      const newLang = state.language === 'ar' ? 'en' : 'ar';
      state.language = newLang;
      chrome.storage.local.set({ language: newLang });
      applyI18N(newLang);
      if ($('setting-language')) $('setting-language').value = newLang;
    });
  }

  $('login-btn').addEventListener('click', handleLogin);
  $('password-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
  });

  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $$('.settings-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchSettingsTab(btn.dataset.settingsTab));
  });

  const contentArea = document.querySelector('.content-area');
  if (contentArea) {
    contentArea.addEventListener('scroll', () => {
      const sortBar = $('library-sort-bar');
      if (sortBar) {
        if (contentArea.scrollTop > 10) {
          sortBar.classList.add('scrolled');
        } else {
          sortBar.classList.remove('scrolled');
        }
      }
    });
  }

  const searchToggle = $('search-toggle');
  if (searchToggle) searchToggle.addEventListener('click', toggleSearch);

  const closeSearchModal = $('close-search-modal');
  if (closeSearchModal) closeSearchModal.addEventListener('click', toggleSearch);

  const globalSearchInput = $('global-search-input');
  if (globalSearchInput) globalSearchInput.addEventListener('input', debounce(handleSearchInput, 450));

  const localFilterInput = $('local-filter-input');
  if (localFilterInput) {
    localFilterInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      const activeTab = document.querySelector('.tab-content.active');
      if (!activeTab) return;
      const cards = activeTab.querySelectorAll('.item-card');
      cards.forEach(card => {
        const titleEl = card.querySelector('.card-title');
        if (titleEl) {
          const title = titleEl.textContent.toLowerCase();
          if (title.includes(term)) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  }

  const backBtn = $('back-btn');
  if (backBtn) backBtn.addEventListener('click', goBack);

  const overlayBg = document.querySelector('.detail-overlay-bg');
  if (overlayBg) {
    overlayBg.addEventListener('click', () => {
      if (state.detailMode === 'card') {
        goBack();
      }
    });
  }

  const btnWeb = $('btn-web');
  if (btnWeb) btnWeb.addEventListener('click', () => {
    if (state.openMethod === 'app') openStremioApp();
    else openStremioWeb();
  });

  const btnApp = $('btn-app');
  if (btnApp) btnApp.addEventListener('click', () => {
    if (state.openMethod === 'app') openStremioWeb();
    else openStremioApp();
  });

  const btnAdd = $('btn-add');
  if (btnAdd) btnAdd.addEventListener('click', handleAddToLibrary);

  const btnWatched = $('btn-watched');
  if (btnWatched) btnWatched.addEventListener('click', handleMarkWatched);

  const btnRemove = $('btn-remove');
  if (btnRemove) btnRemove.addEventListener('click', handleRemove);

  const refreshBtnTop = $('refresh-btn');
  if (refreshBtnTop) refreshBtnTop.addEventListener('click', () => loadLibrary(true));
  const logoutBtn = $('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

  const translateBtn = $('btn-translate');
  if (translateBtn) translateBtn.addEventListener('click', handleTranslateDescription);

  $('search-toggle').addEventListener('click', toggleSearch);
  $('settings-btn').addEventListener('click', () => {
    showScreen('settings');
    refreshUserProfiles().catch(() => {});
    // تحميل الإضافات تلقائياً عند فتح الإعدادات
    // يضمن ظهور الإضافات دائماً دون الحاجة للضغط على زر ريفريش
    setTimeout(() => {
      const activeAddonTab = document.querySelector('[data-settings-tab="addons"].active') ||
                             document.getElementById('settings-tab-addons')?.classList.contains('active');
      // طلب التحميل دائماً عند فتح الإعدادات لضمان تمام التزامن
      loadAndRenderAddons();
      initAddonUpdatesUI();
    }, 50);
  });
  $('settings-back-btn').addEventListener('click', () => showScreen('main'));

  const refreshBtn = $('refresh-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.classList.add('rotating');
      loadLibrary(true).finally(() => {
        setTimeout(() => refreshBtn.classList.remove('rotating'), 500);
      });
    });
  }

  $('logout-btn').addEventListener('click', handleLogout);
  if ($('switch-account-btn')) {
    $('switch-account-btn').addEventListener('click', handleLogout);
  }

  $('setting-autosave').addEventListener('change', (e) => {
    state.autoSave = e.target.checked;
    chrome.storage.local.set({ autoSave: state.autoSave });
  });

  if ($('setting-web-switcher')) {
    $('setting-web-switcher').addEventListener('change', (e) => {
      state.webSwitcher = e.target.checked;
      chrome.storage.local.set({ webSwitcher: state.webSwitcher });
    });
  }

  if ($('setting-toast-enabled')) {
    $('setting-toast-enabled').addEventListener('change', (e) => {
      state.toastEnabled = e.target.checked;
      chrome.storage.local.set({ toastEnabled: state.toastEnabled });
    });
  }

  if ($('setting-toast-position')) {
    $('setting-toast-position').addEventListener('change', (e) => {
      state.toastPosition = e.target.value;
      chrome.storage.local.set({ toastPosition: state.toastPosition });
    });
  }

  $('setting-show-sort').addEventListener('change', (e) => {
    state.showLibrarySort = e.target.checked;
    chrome.storage.local.set({ showLibrarySort: state.showLibrarySort });
    updateLibrarySortUI();
  });

  const settingPopupSize = $('setting-popup-size');
  const settingDetailMode = $('setting-detail-mode');

  if (settingDetailMode) {
    settingDetailMode.addEventListener('change', async (e) => {
      state.detailMode = e.target.value;
      document.body.classList.toggle('detail-mode-card', state.detailMode === 'card');
      await chrome.storage.local.set({ detailMode: state.detailMode });
      updateBackBtnIcon();
    });
  }
  if (settingPopupSize) {
    settingPopupSize.addEventListener('change', (e) => {
      state.popupSize = e.target.value;
      chrome.storage.local.set({ popupSize: state.popupSize });
      document.body.classList.remove('compact-mode', 'mini-mode');
      if (state.popupSize === 'compact') {
        document.body.classList.add('compact-mode');
      } else if (state.popupSize === 'mini') {
        document.body.classList.add('mini-mode');
      }
      setTimeout(() => {
        syncTabIndicator();
        if (state.currentScreen === 'settings') {
          switchSettingsTab(state.currentSettingsTab || 'general');
        }
      }, 20);
    });
  }

  const settingTheme = $('setting-theme');
  if (settingTheme) {
    settingTheme.addEventListener('change', (e) => {
      state.theme = e.target.value;
      chrome.storage.local.set({ theme: state.theme });
      if (state.theme === 'oled') {
        document.body.classList.add('theme-oled');
      } else {
        document.body.classList.remove('theme-oled');
      }
    });
  }

  const settingCardAnim = $('setting-card-anim');
  if (settingCardAnim) {
    settingCardAnim.addEventListener('change', (e) => {
      const oldAnim = state.cardAnimation || 'spring';
      document.body.classList.remove('anim-' + oldAnim);
      state.cardAnimation = e.target.value;
      chrome.storage.local.set({ cardAnimation: state.cardAnimation });
      document.body.classList.add('anim-' + state.cardAnimation);
    });
  }

  const settingOpenMethod = $('setting-open-method');
  if ($('setting-open-method')) {
    $('setting-open-method').addEventListener('change', (e) => {
      state.openMethod = e.target.value;
      chrome.storage.local.set({ openMethod: state.openMethod });
      updateWatchButtonsUI();
    });
  }

  if ($('setting-meta-addon')) {
    $('setting-meta-addon').value = state.metaAddon;
    $('setting-meta-addon').addEventListener('change', (e) => {
      state.metaAddon = e.target.value;
      chrome.storage.local.set({ metaAddon: state.metaAddon });
    });
  }

  const sites = ['google', 'letterboxd', 'imdb', 'tmdb', 'rt', 'metacritic', 'trakt', 'tvt'];
  sites.forEach(site => {
    const el = $(`site-${site}`);
    if (el) {
      el.addEventListener('change', (e) => {
        state.sitesEnabled[site] = e.target.checked;
        chrome.storage.local.set({ sitesEnabled: state.sitesEnabled });
      });
    }
    const actionEl = $(`action-${site}`);
    if (actionEl) {
      actionEl.addEventListener('change', (e) => {
        state.siteActions[site] = e.target.value;
        chrome.storage.local.set({ siteActions: state.siteActions });
      });
    }
  });

  // Library Sort Buttons
  $$('.sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.sort-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.librarySort = btn.dataset.sort;
      chrome.storage.local.set({ librarySort: state.librarySort });
      loadLibrary(false);
    });
  });

  $$('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.libraryFilter = btn.dataset.filter;
      chrome.storage.local.set({ libraryFilter: state.libraryFilter });
      loadLibrary(false);
    });
  });

  const genreSelect = $('filter-genre-select');
  if (genreSelect) {
    genreSelect.addEventListener('change', (e) => {
      state.libraryGenre = e.target.value || 'all';
      chrome.storage.local.set({ libraryGenre: state.libraryGenre });
      loadLibrary(false);
    });
  }

  const yearSelect = $('filter-year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', (e) => {
      state.libraryYear = e.target.value || 'all';
      chrome.storage.local.set({ libraryYear: state.libraryYear });
      loadLibrary(false);
    });
  }

  const extExportBtn = $('ext-export-settings-btn');
  if (extExportBtn) {
    extExportBtn.addEventListener('click', exportExtensionSettings);
  }

  const extImportInput = $('ext-import-settings-input');
  if (extImportInput) {
    extImportInput.addEventListener('click', (e) => {
      const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
      const isFullTab = window.location.search.includes('settingsTab=');
      if (isFirefox && !isFullTab) {
        e.preventDefault();
        const t = I18N[state.language || 'ar'];
        alert(t.firefox_popup_warning || 'في متصفح فايرفوكس، سيتم فتح الإعدادات في علامة تبويب جديدة لاختيار الملف لكي لا تُغلق النافذة.');
        chrome.tabs.create({ url: chrome.runtime.getURL('popup/popup.html?settingsTab=general') });
      }
    });

    extImportInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      await importExtensionSettings(file);
      e.target.value = '';
    });
  }

  // Upcoming Calendar Source Switch (Library vs Explore TMDB)
  $$('.upcoming-source-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.upcomingSource === 'tmdb' ? 'tmdb' : 'library';
      state.upcomingSource = src;
      chrome.storage.local.set({ upcomingSource: src });
      updateUpcomingSourceUI();
      loadUpcomingActiveSource(false);
    });
  });

  // Quick TMDB key setup inside Upcoming tab
  const quickTmdbSaveBtn = $('upcoming-tmdb-save-btn');
  const quickTmdbInput = $('upcoming-tmdb-key-input');
  const handleQuickTmdbSave = async () => {
    const val = quickTmdbInput?.value?.trim() || '';
    if (!val) {
      const t = I18N[state.language || 'ar'] || I18N.ar;
      showToast(t.api_test_empty || 'أدخل المفتاح أولاً', 'error');
      return;
    }
    const ok = await saveAndVerifyTmdbKey(val, quickTmdbSaveBtn);
    if (ok) {
      loadUpcomingActiveSource(true);
    }
  };
  if (quickTmdbSaveBtn) {
    quickTmdbSaveBtn.addEventListener('click', handleQuickTmdbSave);
  }
  if (quickTmdbInput) {
    quickTmdbInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleQuickTmdbSave();
    });
  }

  const upcomingOpenSettingsBtn = $('upcoming-open-settings-btn');
  if (upcomingOpenSettingsBtn) {
    upcomingOpenSettingsBtn.addEventListener('click', () => {
      showScreen('settings');
      switchSettingsTab('general');
    });
  }

  // Settings TMDB Key input & test button
  const settingTmdbInput = $('setting-tmdb-key');
  if (settingTmdbInput) {
    let tmdbSaveTimer;
    settingTmdbInput.addEventListener('input', (e) => {
      clearTimeout(tmdbSaveTimer);
      tmdbSaveTimer = setTimeout(() => {
        const val = e.target.value.trim();
        state.tmdbApiKey = val;
        state.tmdbUpcomingLoadedForKey = null;
        chrome.storage.local.set({ tmdbApiKey: val });
        updateUpcomingSourceUI();
      }, 600);
    });
  }

  const testTmdbBtn = $('sh-test-tmdb');
  if (testTmdbBtn) {
    testTmdbBtn.addEventListener('click', async () => {
      const val = $('setting-tmdb-key')?.value?.trim() || '';
      await saveAndVerifyTmdbKey(val, testTmdbBtn, $('sh-tmdb-test-result'));
    });
  }

  // Detail description source toggle (TMDB Arabic vs Addon original)
  const descSourceBtn = $('btn-desc-source');
  if (descSourceBtn) {
    descSourceBtn.addEventListener('click', () => {
      if (!state.currentTmdbDetail?.arabicOverview) return;
      const nextMode = state.currentDescMode === 'tmdb' ? 'addon' : 'tmdb';
      state.preferTmdbArabicDesc = nextMode === 'tmdb';
      chrome.storage.local.set({ preferTmdbArabicDesc: state.preferTmdbArabicDesc });
      applyDetailDescriptionMode(nextMode);
    });
  }

  // TMDB Calendar Customize Panel
  const tmdbCustomizeBtn = $('upcoming-tmdb-customize-btn');
  const tmdbFiltersPanel = $('upcoming-tmdb-filters-panel');
  if (tmdbCustomizeBtn && tmdbFiltersPanel) {
    tmdbCustomizeBtn.addEventListener('click', () => {
      const willOpen = tmdbFiltersPanel.classList.contains('hidden');
      tmdbFiltersPanel.classList.toggle('hidden', !willOpen);
      tmdbCustomizeBtn.classList.toggle('active', willOpen);
    });
  }

  const bindTmdbCalFilter = (elId, key) => {
    const el = $(elId);
    if (!el) return;
    el.addEventListener('change', (e) => {
      state.tmdbCalendarPrefs[key] = e.target.value;
      chrome.storage.local.set({ tmdbCalendarPrefs: state.tmdbCalendarPrefs });
      syncTmdbCalendarFiltersUI();
      if (state.upcomingSource === 'tmdb' && state.tmdbApiKey) {
        fetchTmdbUpcoming(true);
      }
    });
  };
  bindTmdbCalFilter('tmdb-cal-type', 'mediaType');
  bindTmdbCalFilter('tmdb-cal-days', 'days');
  bindTmdbCalFilter('tmdb-cal-genre', 'genre');
  bindTmdbCalFilter('tmdb-cal-lang', 'originalLang');
  bindTmdbCalFilter('tmdb-cal-rating', 'minRating');

  const tmdbCalResetBtn = $('tmdb-cal-reset-btn');
  if (tmdbCalResetBtn) {
    tmdbCalResetBtn.addEventListener('click', () => {
      state.tmdbCalendarPrefs = {
        mediaType: 'all',
        days: '30',
        genre: 'all',
        originalLang: 'all',
        minRating: '0'
      };
      chrome.storage.local.set({ tmdbCalendarPrefs: state.tmdbCalendarPrefs });
      syncTmdbCalendarFiltersUI();
      if (state.upcomingSource === 'tmdb' && state.tmdbApiKey) {
        fetchTmdbUpcoming(true);
      }
    });
  }
}

function syncTmdbCalendarFiltersUI() {
  const p = state.tmdbCalendarPrefs || {};
  if ($('tmdb-cal-type')) $('tmdb-cal-type').value = p.mediaType || 'all';
  if ($('tmdb-cal-days')) $('tmdb-cal-days').value = String(p.days || '30');
  if ($('tmdb-cal-genre')) $('tmdb-cal-genre').value = p.genre || 'all';
  if ($('tmdb-cal-lang')) $('tmdb-cal-lang').value = p.originalLang || 'all';
  if ($('tmdb-cal-rating')) $('tmdb-cal-rating').value = String(p.minRating || '0');

  const hasActiveFilter = (p.mediaType && p.mediaType !== 'all')
    || (p.days && String(p.days) !== '30')
    || (p.genre && p.genre !== 'all')
    || (p.originalLang && p.originalLang !== 'all')
    || (p.minRating && String(p.minRating) !== '0');

  const dot = $('upcoming-tmdb-filter-dot');
  if (dot) dot.classList.toggle('hidden', !hasActiveFilter);
}

function updateUpcomingSourceUI() {
  $$('.upcoming-source-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.upcomingSource === (state.upcomingSource || 'library'));
  });
  const setupCard = $('upcoming-tmdb-setup');
  const listEl = $('upcoming-list');
  const customizeBtn = $('upcoming-tmdb-customize-btn');
  const filtersPanel = $('upcoming-tmdb-filters-panel');
  const isTmdbWithKey = state.upcomingSource === 'tmdb' && Boolean(state.tmdbApiKey);
  const needsKey = state.upcomingSource === 'tmdb' && !state.tmdbApiKey;

  if (customizeBtn) customizeBtn.classList.toggle('hidden', !isTmdbWithKey);
  if (filtersPanel && !isTmdbWithKey) {
    filtersPanel.classList.add('hidden');
    if (customizeBtn) customizeBtn.classList.remove('active');
  }
  if (setupCard) setupCard.classList.toggle('hidden', !needsKey);
  if (listEl && needsKey) {
    listEl.innerHTML = '';
    listEl.classList.add('hidden');
  } else if (listEl) {
    listEl.classList.remove('hidden');
  }
}

async function saveAndVerifyTmdbKey(rawKey, btnEl = null, resultBox = null) {
  const t = I18N[state.language || 'ar'] || I18N.ar;
  const key = (rawKey || '').trim();
  if (!key) {
    if (resultBox) {
      resultBox.style.display = 'block';
      resultBox.style.background = 'rgba(239,68,68,0.15)';
      resultBox.style.color = '#f87171';
      resultBox.textContent = t.api_test_empty || 'أدخل المفتاح أولاً';
      setTimeout(() => { resultBox.style.display = 'none'; }, 3000);
    } else {
      showToast(t.api_test_empty || 'أدخل المفتاح أولاً', 'error');
    }
    return false;
  }

  const prevText = btnEl ? btnEl.textContent : '';
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = t.api_testing || '...';
  }

  try {
    await TMDB.testKey(key);
    state.tmdbApiKey = key;
    state.tmdbUpcomingLoadedForKey = null;
    await chrome.storage.local.set({ tmdbApiKey: key });
    if ($('setting-tmdb-key')) $('setting-tmdb-key').value = key;
    if ($('upcoming-tmdb-key-input')) $('upcoming-tmdb-key-input').value = '';
    updateUpcomingSourceUI();

    const okMsg = t.tmdb_test_ok || '✓ مفتاح TMDB يعمل بنجاح';
    if (resultBox) {
      resultBox.style.display = 'block';
      resultBox.style.background = 'rgba(16,185,129,0.15)';
      resultBox.style.color = '#34d399';
      resultBox.textContent = okMsg;
      setTimeout(() => { resultBox.style.display = 'none'; }, 4000);
    } else {
      showToast(okMsg, 'success');
    }
    return true;
  } catch (err) {
    const errMsg = (t.tmdb_test_err || '✗ مفتاح TMDB غير صالح: {error}').replace('{error}', err.message || '');
    if (resultBox) {
      resultBox.style.display = 'block';
      resultBox.style.background = 'rgba(239,68,68,0.15)';
      resultBox.style.color = '#f87171';
      resultBox.textContent = errMsg;
      setTimeout(() => { resultBox.style.display = 'none'; }, 5000);
    } else {
      showToast(errMsg, 'error');
    }
    return false;
  } finally {
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.textContent = prevText;
    }
  }
}

function updateLibrarySortUI() {
  const bar = $('library-sort-bar');
  if (state.showLibrarySort && state.currentTab !== 'search-results' && state.currentTab !== 'upcoming') {
    bar.classList.remove('hidden');
  } else {
    bar.classList.add('hidden');
  }

  $$('.sort-btn').forEach(b => {
    if (b.dataset.sort === state.librarySort) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  $$('.filter-btn').forEach(b => {
    if (b.dataset.filter === (state.libraryFilter || 'all')) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  const genreSelect = $('filter-genre-select');
  if (genreSelect && Array.from(genreSelect.options).some(o => o.value === state.libraryGenre)) {
    genreSelect.value = state.libraryGenre;
  }
  const yearSelect = $('filter-year-select');
  if (yearSelect && Array.from(yearSelect.options).some(o => o.value === state.libraryYear)) {
    yearSelect.value = state.libraryYear;
  }
}

function populateLibraryFilterSelects(genres = [], years = []) {
  const t = I18N[state.language || 'ar'] || I18N.ar;

  const genreSelect = $('filter-genre-select');
  if (genreSelect) {
    const prev = state.libraryGenre || 'all';
    genreSelect.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.setAttribute('data-i18n', 'filter_all_genres');
    allOpt.textContent = t.filter_all_genres || 'All Genres';
    genreSelect.appendChild(allOpt);

    genres.forEach(g => {
      const opt = document.createElement('option');
      opt.value = g;
      opt.textContent = g;
      genreSelect.appendChild(opt);
    });

    if (prev !== 'all' && !genres.includes(prev)) {
      state.libraryGenre = 'all';
    }
    genreSelect.value = state.libraryGenre;
  }

  const yearSelect = $('filter-year-select');
  if (yearSelect) {
    const prev = state.libraryYear || 'all';
    yearSelect.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.setAttribute('data-i18n', 'filter_all_years');
    allOpt.textContent = t.filter_all_years || 'All Years';
    yearSelect.appendChild(allOpt);

    years.forEach(y => {
      const opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      yearSelect.appendChild(opt);
    });

    if (prev !== 'all' && !years.includes(prev)) {
      state.libraryYear = 'all';
    }
    yearSelect.value = state.libraryYear;
  }
}

// ==================== Login ====================
async function handleLogin() {
  const email = $('email-input').value.trim();
  const password = $('password-input').value;
  const saveAccount = $('save-account-checkbox').checked;
  const accountName = $('account-name-input').value.trim();

  if (!email || !password) {
    showLoginError(I18N[state.language || 'ar'].msg_enter_credentials);
    return;
  }

  setLoginLoading(true);

  try {
    const authResult = await StremioAPI.login(email, password);
    if (authResult) {
      const profiles = authResult.user ? StremioAPI.parseUserProfiles(authResult.user) : [];
      const activeProfile = profiles.find(p => p.selected) || null;
      const cleanAuth = {
        authKey: authResult.authKey,
        masterKey: authResult.masterKey || authResult.authKey,
        email: authResult.email,
        userId: authResult.userId,
        parentId: authResult.parentId || null,
        profileName: activeProfile?.name || null,
        canManageAddons: activeProfile ? activeProfile.canManageAddons : true,
        profileAvatar: activeProfile?.avatar ?? null,
        profileGravatar: activeProfile?.gravatar || null,
        profiles
      };

      if (saveAccount) {
        const { saved_accounts } = await chrome.storage.local.get(['saved_accounts']);
        let accounts = saved_accounts || [];

        // Remove existing account with same email if present
        accounts = accounts.filter(acc => acc.email !== cleanAuth.email);

        accounts.push({
          email: cleanAuth.email,
          name: accountName,
          auth: cleanAuth,
          avatar_id: window.selectedAvatarId || null
        });

        await chrome.storage.local.set({ saved_accounts: accounts });
        // Update local state copy so settings screen can find it
        state.saved_accounts = accounts;
      }

      state.auth = cleanAuth;
      state.profiles = profiles;
      await chrome.storage.local.set({ stremio_auth: cleanAuth });
      showScreen('main');
      setTimeout(() => switchTab(state.currentTab || 'movies'), 50);
      await loadLibrary(true);
      loadAndRenderAddons().catch(() => {});
      refreshUserProfiles().catch(() => {});
    } else {
      showLoginError(I18N[state.language || 'ar'].msg_invalid_credentials);
    }
  } catch (e) {
    console.error('Login error:', e);
    showLoginError(I18N[state.language || 'ar'].msg_network_error);
  }

  setLoginLoading(false);
}

function setLoginLoading(loading) {
  const btn = $('login-btn');
  btn.querySelector('.btn-text').classList.toggle('hidden', loading);
  btn.querySelector('.btn-loader').classList.toggle('hidden', !loading);
  btn.disabled = loading;
  $('email-input').disabled = loading;
  $('password-input').disabled = loading;
}

function showLoginError(msg) {
  const el = $('login-error');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 4000);
}

// ==================== Logout ====================
async function handleLogout() {
  await chrome.storage.local.remove(['stremio_auth', 'library_cache', 'addonUpdates', 'addonUpdatesCheckedAt']);
  state.auth = null;
  state.profiles = [];
  state.pendingPinProfile = null;
  state.stremioNotifications = null;
  state.upcomingEpisodes = [];
  state.upcomingLoadedFor = null;
  state.library = { movies: [], series: [], continue: [] };

  try {
    await chrome.action.setBadgeText({ text: '' });
  } catch (_) {}

  // Reset addon manager so next account loads fresh
  AddonManager.reset();

  const { saved_accounts } = await chrome.storage.local.get(['saved_accounts']);
  showScreen('login');
  renderSavedAccounts(saved_accounts || []);

  showToast(I18N[state.language || 'ar'].msg_logged_out, 'info');
}

// ==================== Library Loading ====================
async function loadLibrary(forceRefresh = false, prefetchedCache = null) {
  if (!state.auth) return;
  $('movies-grid').innerHTML = '';
  $('movies-grid').appendChild(createSkeletonCards(6));
  $('series-grid').innerHTML = '';
  $('series-grid').appendChild(createSkeletonCards(6));
  $('continue-list').innerHTML = '';
  $('continue-list').appendChild(createSkeletonList(3));

  try {
    const libraryOptions = {
      sortType: state.librarySort,
      filterType: state.libraryFilter,
      genreFilter: state.libraryGenre,
      yearFilter: state.libraryYear,
      userId: state.auth?.userId || null,
      injectedCache: prefetchedCache,
      dismissedNotifs: state.dismissedNotifs,
      countNewEpisodes
    };
    const libraryData = await Library.get(state.auth.authKey, forceRefresh, libraryOptions);
    state.library.movies = libraryData.movies;
    state.library.series = libraryData.series;
    state.library.continue = libraryData.continue;

    populateLibraryFilterSelects(libraryData.genres || [], libraryData.years || []);
    renderMovies();
    renderSeries();
    renderContinue();

    // Render Stats and fetch unfiltered series notifications / upcoming calendar
    const cachedStore = await chrome.storage.local.get(['library_cache']);
    const cache = cachedStore.library_cache;
    if (cache) {
      let wCount = 0;
      if (cache.stats && cache.stats.totalWatched !== undefined) {
        wCount = cache.stats.totalWatched;
      } else {
        const allM = cache.movies || [];
        const allS = cache.series || [];
        const isStartedOrWatched = (i) => isWatchedItem(i) || (i.state && (i.state.overallTimeWatched > 0 || i.state.timeWatched > 0 || i.state.timeOffset > 0));
        wCount = allM.filter(isStartedOrWatched).length + allS.filter(isStartedOrWatched).length;
      }
      const statWatched = $('stat-watched');
      if (statWatched) statWatched.textContent = wCount;
    }

    StremioAPI.getAddons(state.auth.authKey).then(addons => {
      state.addons = addons;
      const statAddons = $('stat-addons');
      if (statAddons) statAddons.textContent = addons.length;

      const metaSelect = $('setting-meta-addon');
      if (metaSelect) {
        metaSelect.innerHTML = '';

        addons.forEach(addon => {
          if (!addon.manifest || !addon.manifest.resources) return;
          let supportsMeta = false;
          if (Array.isArray(addon.manifest.resources)) {
            addon.manifest.resources.forEach(res => {
              if (typeof res === 'string' && res === 'meta') {
                if (!addon.manifest.types || addon.manifest.types.includes('movie') || addon.manifest.types.includes('series')) {
                  supportsMeta = true;
                }
              } else if (typeof res === 'object' && res.name === 'meta') {
                if (!res.types || res.types.includes('movie') || res.types.includes('series')) {
                  supportsMeta = true;
                }
              }
            });
          }
          if (supportsMeta) {
            const opt = document.createElement('option');
            const baseUrl = addon.transportUrl.replace('/manifest.json', '');
            opt.value = baseUrl;
            opt.textContent = addon.manifest.name || 'Unknown Addon';
            metaSelect.appendChild(opt);
          }
        });
        if ((!state.metaAddon || state.metaAddon === 'auto') && metaSelect.options.length > 0) {
          state.metaAddon = metaSelect.options[0].value;
          chrome.storage.local.set({ metaAddon: state.metaAddon });
        }
        metaSelect.value = state.metaAddon;
      }
    }).catch(err => console.error("Failed to load addons", err));

    const unfilteredItems = cache
      ? [...(cache.movies || []), ...(cache.series || []), ...(cache.continue || [])]
      : [...state.library.movies, ...state.library.series, ...state.library.continue];

    fetchNotifications(unfilteredItems).then(() => {
      // Re-filter continue watching with new episode data
      if (state.auth) {
        Library.get(state.auth.authKey, true, {
          sortType: state.librarySort,
          filterType: state.libraryFilter,
          genreFilter: state.libraryGenre,
          yearFilter: state.libraryYear,
          userId: state.auth?.userId || null,
          dismissedNotifs: state.dismissedNotifs,
          countNewEpisodes
        }).then(d => {
          state.library.continue = d.continue;
          renderContinue(true);
        });
      }
    });

    if (state.currentTab === 'upcoming' || forceRefresh) {
      const seriesList = cache?.series || state.library.series;
      fetchUpcomingEpisodes(seriesList, forceRefresh).catch(() => {});
    }

    if (forceRefresh) {
      refreshUserProfiles().catch(() => {});
      showToast(I18N[state.language || 'ar'].msg_updated, 'success');
    }
  } catch (e) {
    console.error('Library load failed:', e);
    if (e.message?.includes('NotAuthorized') || e.message?.includes('401')) {
      await handleLogout();
      showToast(I18N[state.language || 'ar'].msg_session_expired, 'error');
    } else {
      showToast(I18N[state.language || 'ar'].msg_library_error, 'error');
    }
  }
}

// ==================== Render Functions ====================
function renderMovies() {
  const grid = $('movies-grid');
  grid.innerHTML = '';

  if (!state.library.movies.length) {
    const t = I18N[state.language || 'ar'];
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <div class="empty-state-icon">🎬</div><div>${t.empty_movies || 'مكتبة الأفلام فارغة'}</div></div>`;
    return;
  }

  state.library.movies.forEach((item, index) => {
    const card = createItemCard(item);
    card.style.animationDelay = `${index * 30}ms`;
    grid.appendChild(card);
  });
}

function renderSeries() {
  const grid = $('series-grid');
  grid.innerHTML = '';

  if (!state.library.series.length) {
    const t = I18N[state.language || 'ar'];
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <div class="empty-state-icon">📺</div><div>${t.empty_series || 'لا توجد مسلسلات في مكتبتك'}</div></div>`;
    return;
  }

  state.library.series.forEach((item, index) => {
    const card = createItemCard(item);
    card.style.animationDelay = `${index * 30}ms`;
    grid.appendChild(card);
  });
}

function renderContinue(silent = false) {
  const list = $('continue-list');
  list.innerHTML = '';
  if (!state.library.continue || !state.library.continue.length) {
    const t = I18N[state.language || 'ar'];
    list.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">▶️</div><div>${t.empty_continue || 'لا يوجد شيء قيد المشاهدة'}</div></div>`;
    return;
  }
  state.library.continue.forEach((item, index) => {
    const card = createItemCard(item, true);
    if (silent) {
      card.style.animation = 'none';
      card.style.opacity = '1';
    } else {
      card.style.animationDelay = `${index * 40}ms`;
    }
    list.appendChild(card);
  });
}

// ==================== Card Creators ====================
function createItemCard(item, isCW = false) {
  let progress = 0;
  if (item.state) {
    if (item.state.timeOffset > 0 && item.state.duration > 0) {
      progress = (item.state.timeOffset / item.state.duration) * 100;
    } else if (item.state.timeWatched > 0 && item.state.duration > 0) {
      progress = (item.state.timeWatched / item.state.duration) * 100;
    } else if (item.state.timeOffset > 0 || item.state.timeWatched > 0 || item.state.overallTimeWatched > 0) {
      progress = 35;
    }
  }
  progress = Math.min(Math.max(progress, 0), 100);

  let epBadge = '';
  if (item.type === 'series' && item.state?.video_id) {
    const parts = item.state.video_id.split(':');
    if (parts.length >= 3) {
      epBadge = `S${parts[1]} E${parts[2]}`;
    }
  }

  const card = document.createElement('div');
  card.className = 'item-card';
  if (isCW) card.classList.add('continue-card');
  card.dataset.id = item._id || '';

  const isWatched = isWatchedItem(item);
  let badgeHTML = isWatched ? `<div class="watched-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></div>` : '';

  const hasNewEpsCount = countNewEpisodes(item);
  let dismissHTML = '';
  if (hasNewEpsCount > 0) {
    badgeHTML = `<div class="new-ep-badge">+${hasNewEpsCount}</div>`;
    dismissHTML = `<div class="dismiss-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></div>`;
  } else if (isCW && progress > 0) {
    dismissHTML = `<div class="dismiss-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></div>`;
  }

  card.innerHTML = `
    <img src="${item.poster || ''}" alt="${escapeHTML(item.name)}" loading="lazy">
    ${badgeHTML}
    ${dismissHTML}
    ${epBadge ? `<div class="continue-ep-badge">${epBadge}</div>` : ''}
    <div class="card-label pos-top">
      <div class="card-title">${escapeHTML(item.name)}</div>
      ${item.imdbRating ? `<div class="card-rating">★ ${item.imdbRating}</div>` : ''}
    </div>
    ${progress > 0 ? `
    <div class="poster-progress">
      <div class="poster-progress-fill" style="width:${progress.toFixed(1)}%"></div>
    </div>` : ''}
  `;
  card.addEventListener('click', (e) => {
    if (e.target.closest('.dismiss-btn')) {
      e.stopPropagation();
      dismissNotification(item, card);
      return;
    }
    openDetail(item);
  });
  return card;
}

// ==================== Detail View ====================
async function openDetail(libraryItem) {
  const screenDetail = $('screen-detail');
  screenDetail.classList.remove('card-fade-out'); // clear any exit animation

  if (state.detailMode === 'card') {
    screenDetail.classList.remove('hidden');
    screenDetail.classList.add('show-modal');
  } else {
    showScreen('detail');
    $('screen-detail').classList.remove('show-modal');
  }

  updateBackBtnIcon();

  state.isFromSearch = state.currentTab === 'search-results';

  const searchModal = $('search-modal');
  if (searchModal && !searchModal.classList.contains('hidden')) {
    searchModal.classList.add('hidden');
  }

  const imdbId = libraryItem._id || libraryItem.imdb_id || libraryItem.id;
  const type = libraryItem.type;

  renderDetailBasic(libraryItem);

  const isInLibrary = state.library.movies.some(m => m._id === imdbId) ||
    state.library.series.some(s => s._id === imdbId);

  const btnAdd = $('btn-add');
  const btnRemove = $('btn-remove');
  const btnWatched = $('btn-watched');

  btnAdd.disabled = false;
  btnRemove.disabled = false;
  btnWatched.disabled = false;

  btnAdd.classList.toggle('hidden', isInLibrary);
  btnWatched.classList.toggle('hidden', !isInLibrary);
  btnRemove.classList.toggle('hidden', !isInLibrary);

  if (isWatchedItem(libraryItem)) {
    $('btn-watched').innerHTML = `
      <div class="icon-circle" style="background: rgba(16, 185, 129, 0.2); color: #10b981;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <span style="color: #10b981;" data-i18n="marked_watched">${I18N[state.language || 'ar'].marked_watched || 'شُوهد'}</span>
    `;
  } else {
    $('btn-watched').innerHTML = `
      <div class="icon-circle">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
      <span data-i18n="mark_watched">${I18N[state.language || 'ar'].mark_watched || 'تحديد كمشاهد'}</span>
    `;
  }

  try {
    const meta = await SearchEngine.getMeta(type, imdbId);
    state.currentDetail = {
      meta: { ...meta, _id: imdbId, id: imdbId, imdb_id: imdbId, type: type || 'movie' },
      libraryItem: { ...libraryItem, _id: imdbId },
      addonDescription: meta?.description || ''
    };
    renderDetail(meta, libraryItem);
  } catch (e) {
    console.error('Cinemeta fetch failed:', e);
    state.currentDetail = {
      meta: {
        name: libraryItem.name, poster: libraryItem.poster,
        year: libraryItem.year || libraryItem.releaseInfo,
        description: '', cast: [], genres: [],
        _id: imdbId, id: imdbId, imdb_id: imdbId, type: type || 'movie'
      },
      libraryItem: { ...libraryItem, _id: imdbId },
      addonDescription: ''
    };
  }
  loadTmdbDetailEnrichment(imdbId, type, state.currentDetail.addonDescription).catch(() => {});
  chrome.storage.local.set({ currentDetail: state.currentDetail, isFromSearch: state.isFromSearch });
}

function renderDetailBasic(item) {
  const bg = document.querySelector('.detail-bg');
  bg.style.backgroundImage = `url('${item.poster || ''}')`;
  $('detail-poster').src = item.poster || '';
  $('detail-title').textContent = item.name || '';
  $('detail-year').textContent = item.year || item.releaseInfo || '';
  $('detail-runtime').textContent = '';
  fetchAndRenderPopupRatings(item);
  $('detail-genres').innerHTML = '';
  const descEl = $('detail-description');
  descEl.textContent = '';
  delete descEl.dataset.original;

  state.currentTmdbDetail = null;
  state.currentDescMode = 'addon';
  const descSourceBtn = $('btn-desc-source');
  if (descSourceBtn) descSourceBtn.classList.add('hidden');
  const tmdbMetaSec = $('detail-tmdb-meta-section');
  if (tmdbMetaSec) tmdbMetaSec.classList.add('hidden');
  const tmdbFactsEl = $('detail-tmdb-facts');
  if (tmdbFactsEl) tmdbFactsEl.innerHTML = '';
  const studiosWrap = $('detail-studios-wrap');
  if (studiosWrap) studiosWrap.classList.add('hidden');
  const studiosEl = $('detail-studios');
  if (studiosEl) studiosEl.innerHTML = '';
  const similarSec = $('detail-similar-section');
  if (similarSec) similarSec.classList.add('hidden');
  const similarEl = $('detail-similar-list');
  if (similarEl) similarEl.innerHTML = '';

  const btnTranslate = $('btn-translate');
  if (btnTranslate) {
    btnTranslate.disabled = false;
    const t = I18N[state.language || 'ar'];
    btnTranslate.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
      </svg>
      <span data-i18n="translate_btn">${t.translate_btn || 'ترجمة'}</span>
    `;
  }

  $('detail-cast').innerHTML = '';

  const progressEl = $('detail-watch-progress');
  if (progressEl) progressEl.innerHTML = '';

  updateWatchButtonsUI();
}

function updateWatchButtonsUI() {
  const isApp = state.openMethod === 'app';
  const lang = state.language || 'ar';
  const t = I18N[lang];

  const mainBtnText = $('btn-web').querySelector('span');
  if (mainBtnText) {
    if (state.currentDetail && state.currentDetail.activeVideo) {
      const v = state.currentDetail.activeVideo;
      mainBtnText.textContent = t.play_episode ? t.play_episode.replace('{s}', v.season).replace('{e}', v.episode) : `شاهد S${v.season}E${v.episode} الآن`;
    } else {
      mainBtnText.textContent = t.watch_now || "مشاهدة الآن";
    }
  }

  const secondaryBtn = $('btn-app');
  if (secondaryBtn) {
    const span = secondaryBtn.querySelector('span');
    const iconCircle = secondaryBtn.querySelector('.icon-circle');

    if (isApp) {
      secondaryBtn.title = I18N[lang].web_btn || "المتصفح";
      if (span) span.textContent = I18N[lang].web_btn || "المتصفح";
      if (iconCircle) iconCircle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
    } else {
      secondaryBtn.title = I18N[lang].app_btn || "التطبيق";
      if (span) span.textContent = I18N[lang].app_btn || "التطبيق";
      if (iconCircle) iconCircle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`;
    }
  }
}

function renderDetail(meta, libraryItem) {
  const bg = document.querySelector('.detail-bg');
  if (meta.background || meta.poster) {
    bg.style.backgroundImage = `url('${meta.background || meta.poster}')`;
  }
  $('detail-poster').src = meta.poster || libraryItem.poster || '';
  $('detail-title').textContent = meta.name || libraryItem.name || '';
  $('detail-year').textContent = meta.year || libraryItem.year || '';
  $('detail-runtime').textContent = meta.runtime || '';

  fetchAndRenderPopupRatings(meta);

  // Smart Progress Tracking & Episodes Browser
  const progressEl = $('detail-watch-progress');
  const episodesSection = $('episodes-browser-section');
  const isSeries = libraryItem.type === 'series';
  const t = I18N[state.language || 'ar'];

  if (isSeries && meta.videos && meta.videos.length > 0) {
    const sortedVideos = meta.videos.sort((a, b) => (a.season === 0 ? Infinity : a.season) - (b.season === 0 ? Infinity : b.season) || a.episode - b.episode);
    const s = libraryItem.state || {};
    const curIdx = sortedVideos.findIndex(v => v.id === s.video_id);

    let activeVideo = null;
    let activeStatus = '';

    if (curIdx !== -1) {
      const isFinished = s.timeOffset > 0 && s.duration > 0 && (s.timeOffset / s.duration) >= 0.95;
      if (!isFinished && s.timeOffset > 0) {
        activeStatus = 'resume';
        activeVideo = sortedVideos[curIdx];
      } else if (curIdx + 1 < sortedVideos.length) {
        activeStatus = 'next';
        activeVideo = sortedVideos[curIdx + 1];
      }
    }
    if (!activeVideo) {
      activeStatus = 'start';
      activeVideo = sortedVideos[0];
    }

    state.currentDetail.activeVideo = activeVideo;
    state.currentDetail.activeStatus = activeStatus;

    if (progressEl) {
      let watchInfo = '';
      if (activeStatus === 'resume') {
        const text = t.resume_episode ? t.resume_episode.replace('{s}', activeVideo.season).replace('{e}', activeVideo.episode) : `استكمال S${activeVideo.season}E${activeVideo.episode}`;
        watchInfo += `<span class="meta-chip highlight-chip" style="border-color:var(--accent);color:var(--accent-light);">${text}</span>`;
      } else if (activeStatus === 'next') {
        const text = t.next_episode ? t.next_episode.replace('{s}', activeVideo.season).replace('{e}', activeVideo.episode) : `الحلقة التالية: S${activeVideo.season}E${activeVideo.episode}`;
        watchInfo += `<span class="meta-chip highlight-chip" style="border-color:var(--success);color:var(--success);">${text}</span>`;
      } else if (s.video_id) {
        const parts = s.video_id.split(':');
        if (parts.length >= 3) {
          const seasonNum = parseInt(parts[1], 10);
          let seasonText = `الموسم ${parts[1]}`;
          if (seasonNum === 0) {
            seasonText = (state.language === 'ar' || !state.language) ? 'حلقات خاصة' : 'Specials';
          } else if (t.season_n) {
            seasonText = t.season_n.replace('{n}', parts[1]);
          }
          watchInfo += `<span class="meta-chip highlight-chip" style="border-color:var(--accent);color:var(--accent-light);">${seasonText} · الحلقة ${parts[2]}</span>`;
        }
      }

      const hasNewEpsCount = countNewEpisodes(libraryItem);
      if (hasNewEpsCount > 0) {
        const text = t.new_episodes_count ? t.new_episodes_count.replace('{count}', hasNewEpsCount) : `${hasNewEpsCount} حلقات جديدة`;
        watchInfo += `<span class="new-episodes-count-badge">
          ${text}
          <button class="mark-read-btn" title="${t.mark_read_title || 'تحديد كمقروء'}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </button>
        </span>`;
      }

      const totalMin = Math.floor((s.duration || 0) / 60000);
      const watchedMin = Math.floor((s.timeOffset || s.timeWatched || 0) / 60000);

      if (totalMin > 0 && watchedMin > 0) {
        const remainingMin = totalMin - watchedMin;
        if (remainingMin > 0) {
          watchInfo += `<span class="meta-chip">متبقي ${remainingMin} دقيقة</span>`;
        } else {
          watchInfo += `<span class="meta-chip">مكتمل</span>`;
        }
      }
      progressEl.innerHTML = watchInfo;

      const markReadBtn = progressEl.querySelector('.mark-read-btn');
      if (markReadBtn) {
        markReadBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          dismissNotification(libraryItem);
          openDetail(libraryItem); // refresh
        });
      }
    }

    // Episodes Browser
    if (episodesSection) {
      episodesSection.classList.remove('hidden');
      const seasons = [...new Set(sortedVideos.map(v => v.season))];
      const seasonSelector = $('season-selector');
      seasonSelector.innerHTML = seasons.map(s => {
        let sn;
        if (s === 0) {
          sn = (state.language === 'ar' || !state.language) ? 'حلقات خاصة' : 'Specials';
        } else {
          sn = t.season_n ? t.season_n.replace('{n}', s) : `الموسم ${s}`;
        }
        return `<option value="${s}" ${s === activeVideo.season ? 'selected' : ''}>${sn}</option>`;
      }).join('');

      const allVidIds = sortedVideos.map(vid => vid.id);
      let watchedSet = new Set();
      if (s.watched) {
        watchedSet = parseWatchedBitfield(s.watched, allVidIds);
      } else if (s.timesWatched > 0) {
        allVidIds.forEach(id => watchedSet.add(id));
      }

      const renderEpisodes = (season) => {
        const eps = sortedVideos.filter(v => v.season == season);
        const now = new Date();
        const list = $('episodes-list');
        list.innerHTML = eps.map(v => {
          const isEpWatched = (s.video_id === v.id && s.timeOffset > 0 && s.duration > 0 && (s.timeOffset / s.duration) >= 0.95) || watchedSet.has(v.id);
          const isUnreleased = v.released && new Date(v.released) > now;
          const thumbHTML = isUnreleased
            ? `<div style="width:100%;height:100%;background:linear-gradient(135deg, rgba(30,30,36,0.8), rgba(20,20,26,0.8));display:flex;flex-direction:column;justify-content:center;align-items:center;backdrop-filter:blur(4px);">
                 <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:4px;"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                 <span style="font-size:10px;font-weight:600;color:rgba(255,255,255,0.4);letter-spacing:0.5px;">${t.coming_soon || 'قريباً'}</span>
               </div>`
            : `<img src="${v.thumbnail || meta.background || meta.poster}" loading="lazy">`;

          return `
          <div class="episode-card ${v.id === activeVideo.id ? 'active' : ''} ${isUnreleased ? 'unreleased' : ''}" data-id="${v.id}">
            <div class="episode-thumb">
              ${thumbHTML}
              <div class="episode-badge">S${v.season} E${v.episode}</div>
              ${!isUnreleased ? `
              <button class="ep-mark-watched-btn ${isEpWatched ? 'watched' : ''}" title="${isEpWatched ? (t.unmark_read_title || 'إلغاء المشاهدة') : (t.mark_read_title || 'تحديد كمقروء')}" data-ep-id="${v.id}">
                <svg class="icon-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <svg class="icon-cross" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              ` : ''}
            </div>
            <div class="episode-info">
              <div class="episode-title" title="${escapeHTML(v.name || `Episode ${v.episode}`)}" ${isUnreleased ? 'style="color:rgba(255,255,255,0.5);"' : ''}>${escapeHTML(v.name || `Episode ${v.episode}`)}</div>
              <div class="episode-date" ${isUnreleased ? 'style="color:var(--accent-light);font-weight:500;"' : ''}>${v.released ? new Date(v.released).toLocaleDateString() : ''}</div>
            </div>
          </div>
          `;
        }).join('');
        list.querySelectorAll('.episode-card').forEach(card => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('.ep-mark-watched-btn')) {
              e.stopPropagation();
              const vidId = e.target.closest('.ep-mark-watched-btn').dataset.epId;
              const btn = e.target.closest('.ep-mark-watched-btn');
              const isCurrentlyWatched = btn.classList.contains('watched');
              btn.style.opacity = '0.5';
              markEpisodeWatched(libraryItem, vidId, isCurrentlyWatched);
              return;
            }
            const vid = sortedVideos.find(v => v.id === card.dataset.id);
            if (vid) {
              state.currentDetail.activeVideo = vid;
              updateWatchButtonsUI();
              list.querySelectorAll('.episode-card').forEach(c => c.classList.remove('active'));
              card.classList.add('active');
            }
          });
        });
      };

      renderEpisodes(activeVideo.season);
      seasonSelector.onchange = (e) => renderEpisodes(parseInt(e.target.value));

      const markSeasonBtn = $('mark-season-watched-btn');
      if (markSeasonBtn) {
        // Find if all episodes in current season are watched
        const checkSeasonWatchedStatus = () => {
          const currentSeason = parseInt(seasonSelector.value);
          const seasonVids = sortedVideos.filter(v => v.season === currentSeason);
          const allWatched = seasonVids.length > 0 && seasonVids.every(v => {
            return (s.video_id === v.id && s.timeOffset > 0 && s.duration > 0 && (s.timeOffset / s.duration) >= 0.95) || watchedSet.has(v.id);
          });
          if (allWatched) {
            markSeasonBtn.classList.add('watched');
            $('mark-season-text').textContent = t.unmark_season_watched || 'إلغاء مشاهدة الموسم';
            markSeasonBtn.title = t.unmark_season_watched || 'إلغاء مشاهدة الموسم';
          } else {
            markSeasonBtn.classList.remove('watched');
            $('mark-season-text').textContent = t.mark_season_watched || 'مشاهدة الموسم';
            markSeasonBtn.title = t.mark_season_watched || 'مشاهدة الموسم';
          }
        };
        checkSeasonWatchedStatus();
        seasonSelector.addEventListener('change', checkSeasonWatchedStatus);

        markSeasonBtn.onclick = (e) => {
          e.stopPropagation();
          const currentSeason = parseInt(seasonSelector.value);
          const isCurrentlyWatched = markSeasonBtn.classList.contains('watched');
          markSeasonBtn.style.opacity = '0.5';
          markSeasonWatched(libraryItem, currentSeason, isCurrentlyWatched);
        };
      }
    }
  } else {
    state.currentDetail.activeVideo = null;
    state.currentDetail.activeStatus = '';
    if (progressEl) progressEl.innerHTML = '';
    if (episodesSection) episodesSection.classList.add('hidden');
  }

  $('detail-genres').innerHTML = (meta.genres || []).map(g =>
    `<span class="genre-tag">${escapeHTML(g)}</span>`
  ).join('');

  $('detail-description').textContent = meta.description || '';

  const castEl = $('detail-cast');
  const castList = meta.cast || [];
  if (castList.length === 0) {
    castEl.innerHTML = '';
  } else if (typeof castList[0] === 'string') {
    castEl.innerHTML = castList.slice(0, 8).map((name, i) => {
      const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      return `
      <div class="cast-item">
        <div class="actor-img-placeholder" id="actor-img-${i}">
          ${initials}
        </div>
        <span>${escapeHTML(name)}</span>
      </div>
      `;
    }).join('');

    // Fetch actor images asynchronously from TVMaze API (Free, no key needed)
    castList.slice(0, 8).forEach(async (name, i) => {
      try {
        const res = await fetch(`https://api.tvmaze.com/search/people?q=${encodeURIComponent(name)}`);
        if (!res.ok) return;
        const data = await res.json();
        const imgUrl = data?.[0]?.person?.image?.medium;
        if (imgUrl) {
          const placeholder = $(`actor-img-${i}`);
          if (placeholder) {
            placeholder.innerHTML = `<img src="${imgUrl}" alt="${escapeHTML(name)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;border:none;">`;
            placeholder.style.background = 'transparent';
          }
        }
      } catch (e) { /* ignore */ }
    });
  } else {
    castEl.innerHTML = castList.slice(0, 8).map(actor => `
      <div class="cast-item">
        <img src="${actor.photo || ''}" alt="${escapeHTML(actor.name || '')}">
        <span>${escapeHTML(actor.name || '')}</span>
      </div>
    `).join('');
  }
}

// ==================== Translate API ====================
async function handleTranslateDescription() {
  const descEl = $('detail-description');
  const btn = $('btn-translate');
  if (!descEl.textContent || btn.disabled) return;

  const t = I18N[state.language || 'ar'];

  // Toggle back to original if already translated
  if (descEl.dataset.original) {
    descEl.textContent = descEl.dataset.original;
    delete descEl.dataset.original;
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
      </svg>
      <span data-i18n="translate_btn">${t.translate_btn || 'ترجمة'}</span>
    `;
    return;
  }

  const originalText = descEl.textContent;
  btn.disabled = true;
  btn.innerHTML = `<span style="display:inline-block;animation:spin 1s linear infinite;">↻</span> ${t.translate_loading || 'جاري...'}`;

  try {
    const targetLang = state.language === 'ar' ? 'ar' : 'en';
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(originalText)}&langpair=autodetect|${targetLang}`);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      descEl.dataset.original = originalText;
      descEl.textContent = data.responseData.translatedText;
      btn.innerHTML = `✓ ${t.translate_done || 'تمت'}`;
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
          </svg>
          <span data-i18n="translate_revert">${t.translate_revert || 'الأصلي'}</span>
        `;
      }, 3000);
    } else {
      throw new Error('Translation failed');
    }
  } catch (e) {
    console.error(e);
    btn.innerHTML = `✗ ${t.translate_error || 'خطأ'}`;
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
        </svg>
        <span data-i18n="translate_btn">${t.translate_btn || 'ترجمة'}</span>
      `;
    }, 3000);
  }
}

// ==================== Tab Navigation ====================
function switchTab(tabId) {
  state.currentTab = tabId;
  chrome.storage.local.set({ currentTab: tabId });
  $$('.tab-btn').forEach(b => b.classList.remove('active'));
  $$('.tab-content').forEach(c => c.classList.add('hidden'));
  const btn = document.querySelector(`[data-tab="${tabId}"]`);
  if (btn) {
    btn.classList.add('active');
    // Animate the tab indicator
    const indicator = document.querySelector('.tab-indicator');
    if (indicator) {
      indicator.style.width = `${btn.offsetWidth}px`;

      // Calculate position. Handle RTL correctly if offsetLeft behaves differently
      // In RTL, offsetLeft is still relative to offsetParent's left edge.
      indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
    }
  }
  const contentId = tabId === 'search-results' ? 'tab-search-results-content' : `tab-${tabId}`;
  const content = $(contentId);
  if (content) content.classList.remove('hidden');
  updateLibrarySortUI();

  if (tabId === 'upcoming') {
    updateUpcomingSourceUI();
    if (state.upcomingSource === 'tmdb') {
      if (state.tmdbApiKey) loadUpcomingActiveSource(false);
    } else if (state.auth) {
      loadUpcomingActiveSource(false);
    }
  }
}

function switchSettingsTab(tabId) {
  state.currentSettingsTab = tabId;
  chrome.storage.local.set({ currentSettingsTab: tabId });

  $$('.settings-tab-btn').forEach(b => b.classList.remove('active'));
  $$('.settings-tab-content').forEach(c => c.classList.add('hidden'));

  const btn = document.querySelector(`[data-settings-tab="${tabId}"]`);
  if (btn) {
    btn.classList.add('active');
    const indicator = document.querySelector('.settings-tab-indicator');
    if (indicator) {
      indicator.style.width = `${btn.offsetWidth}px`;
      indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
    }
  }

  const content = $(`settings-tab-${tabId}`);
  if (content) content.classList.remove('hidden');

  // فحص حالة الاتصال التلقائي لمنصات التقييم عند فتح هذا القسم
  if (tabId === 'webenhancer') {
    const sourceEl = document.getElementById('setting-ratings-source');
    if (sourceEl) {
      const source = sourceEl.value;
      const keyEl = document.getElementById(`setting-${source}-key`);
      if (keyEl && keyEl.value.trim() !== '') {
        testApiKey(source, keyEl.value.trim());
      }
    }
  }
}

// ==================== Search ====================
function toggleSearch() {
  const modal = $('search-modal');
  const isHidden = modal.classList.contains('hidden');
  if (isHidden) {
    modal.classList.remove('hidden');
    $('global-search-input').focus();
    chrome.storage.local.set({ isSearchModalOpen: true });
  } else {
    modal.classList.add('hidden');
    clearSearch();
  }
}

function clearSearch() {
  $('global-search-input').value = '';
  $('search-grid-movies').innerHTML = '';
  $('search-grid-series').innerHTML = '';
  $('search-results-movies').classList.add('hidden');
  $('search-results-series').classList.add('hidden');
  $('search-empty-state').classList.add('hidden');
  state.searchResults = [];
  chrome.storage.local.set({ searchQuery: '', isSearchModalOpen: false });
}

function handleSearchInput(e) {
  const query = e.target.value.trim();
  chrome.storage.local.set({ searchQuery: query });
  if (!query || query.length < 2) {
    if (!query) clearSearch();
    return;
  }
  performSearch(query);
}

async function performSearch(query) {
  $('search-grid-movies').innerHTML = '';
  $('search-grid-series').innerHTML = '';
  $('search-grid-movies').appendChild(createSkeletonCards(3));
  $('search-grid-series').appendChild(createSkeletonCards(3));
  $('search-results-movies').classList.remove('hidden');
  $('search-results-series').classList.remove('hidden');
  $('search-empty-state').classList.add('hidden');

  try {
    const results = await SearchEngine.search(query);
    state.searchResults = results;
    renderSearchResults(results);
  } catch (e) {
    console.error('Search failed:', e);
    $('search-results-movies').classList.add('hidden');
    $('search-results-series').classList.add('hidden');
    $('search-empty-state').classList.remove('hidden');
  }
}

function renderSearchResults(results) {
  const moviesGrid = $('search-grid-movies');
  const seriesGrid = $('search-grid-series');
  const moviesSection = $('search-results-movies');
  const seriesSection = $('search-results-series');
  const emptyState = $('search-empty-state');

  moviesGrid.innerHTML = '';
  seriesGrid.innerHTML = '';

  const movies = results.filter(r => r.type === 'movie');
  const series = results.filter(r => r.type === 'series');

  if (!movies.length && !series.length) {
    moviesSection.classList.add('hidden');
    seriesSection.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  if (movies.length) {
    moviesSection.classList.remove('hidden');
    movies.forEach(item => moviesGrid.appendChild(createItemCard({
      _id: item.imdb_id || item.id, name: item.name, poster: item.poster,
      year: item.releaseInfo || item.year, type: item.type, imdbRating: item.imdbRating
    })));
  } else {
    moviesSection.classList.add('hidden');
  }

  if (series.length) {
    seriesSection.classList.remove('hidden');
    series.forEach(item => seriesGrid.appendChild(createItemCard({
      _id: item.imdb_id || item.id, name: item.name, poster: item.poster,
      year: item.releaseInfo || item.year, type: item.type, imdbRating: item.imdbRating
    })));
  } else {
    seriesSection.classList.add('hidden');
  }
}

// ==================== Detail Actions ====================
function openStremioWeb() {
  if (!state.currentDetail) return;
  const { libraryItem, activeVideo } = state.currentDetail;
  const imdbId = libraryItem._id || libraryItem.imdb_id;
  const videoId = activeVideo ? activeVideo.id : null;
  chrome.runtime.sendMessage({ type: 'OPEN_STREMIO_WEB', imdbId, mediaType: libraryItem.type, videoId });
}

function openStremioApp() {
  if (!state.currentDetail) return;
  const { libraryItem, activeVideo } = state.currentDetail;
  const imdbId = libraryItem._id || libraryItem.imdb_id;
  const videoId = activeVideo ? activeVideo.id : null;
  chrome.runtime.sendMessage({ type: 'OPEN_STREMIO_APP', imdbId, mediaType: libraryItem.type, videoId });
}

async function handleAddToLibrary() {
  if (!state.currentDetail || !state.auth) return;
  const { meta } = state.currentDetail;
  const btn = $('btn-add');
  btn.disabled = true;
  try {
    const success = await StremioAPI.addToLibrary(state.auth.authKey, meta);
    if (success) {
      showToast(I18N[state.language || 'ar'].msg_added_library, 'success');
      btn.classList.add('hidden');
      $('btn-watched').classList.remove('hidden');
      $('btn-remove').classList.remove('hidden');
      await Library.invalidate();
    } else {
      showToast(I18N[state.language || 'ar'].msg_add_failed, 'error');
      btn.disabled = false;
    }
  } catch (e) {
    console.error('Add to library failed:', e);
    showToast(`${I18N[state.language || 'ar'].msg_error}: ${e.message}`, 'error');
    btn.disabled = false;
  }
}

function parseWatchedBitfield(serialized, videoIds) {
  if (!serialized || typeof serialized !== 'string') return new Set();
  const parts = serialized.split(':');
  if (parts.length < 3) return new Set();

  const base64Data = parts.pop();
  const lastLength = parseInt(parts.pop(), 10);
  const lastVideoId = parts.join(':');
  const watched = new Set();

  try {
    const binaryStr = atob(base64Data);
    const bytes = new Uint8Array(binaryStr.length);
    for (let b = 0; b < binaryStr.length; b++) bytes[b] = binaryStr.charCodeAt(b);
    const inflated = window.pako ? window.pako.inflate(bytes) : pako.inflate(bytes);

    const lastVideoIdx = videoIds.indexOf(lastVideoId);
    const offset = lastVideoIdx === -1 ? 0 : (lastLength - 1) - lastVideoIdx;

    for (let i = 0; i < inflated.length * 8; i++) {
      const byteIdx = Math.floor(i / 8);
      const bitIdx = i % 8;
      if (inflated[byteIdx] & (1 << bitIdx)) {
        const vidIdx = i - offset;
        if (vidIdx >= 0 && vidIdx < videoIds.length) {
          watched.add(videoIds[vidIdx]);
        }
      }
    }
  } catch (e) {
    console.warn('parseWatchedBitfield err:', e);
  }
  return watched;
}

function encodeWatchedBitfield(watchedVideoIds, seriesId, videoIds) {
  if (!watchedVideoIds || watchedVideoIds.size === 0) return null;
  const numBytes = Math.ceil(videoIds.length / 8);
  const bytes = new Uint8Array(numBytes);
  for (let i = 0; i < videoIds.length; i++) {
    if (watchedVideoIds.has(videoIds[i])) {
      bytes[Math.floor(i / 8)] |= (1 << (i % 8));
    }
  }
  let deflated;
  try {
    deflated = window.pako ? window.pako.deflate(bytes) : pako.deflate(bytes);
  } catch (e) {
    console.error('Bitfield compression failed:', e);
    throw new Error('Compression failed');
  }
  let binaryStr = '';
  for (let i = 0; i < deflated.length; i++) {
    binaryStr += String.fromCharCode(deflated[i]);
  }
  const base64Data = btoa(binaryStr);
  const lastVideoId = videoIds[videoIds.length - 1] || seriesId;
  const length = videoIds.length;
  return `${lastVideoId}:${length}:${base64Data}`;
}

async function saveWatchedState(item, allVideos, watchedSet, targetVideoId, tOffset, dur, isRemoved = false) {
  let watchedString = null;
  try {
    watchedString = encodeWatchedBitfield(watchedSet, item._id || item.imdb_id, allVideos);
  } catch (e) {
    showToast(I18N[state.language || 'ar'].msg_error || 'خطأ', 'error');
    console.error("Aborted saveWatchedState to prevent data loss.");
    return;
  }
  let tWatched = item.state ? item.state.timesWatched || 0 : 0;
  if (watchedSet.size === 0) tWatched = 0;
  else if (watchedSet.size === allVideos.length) tWatched = 1;

  const prevTimeWatched = item.state ? item.state.timeWatched || 0 : 0;
  const prevOverall = item.state ? item.state.overallTimeWatched || 0 : 0;

  const payloadItem = {
    ...item,
    _mtime: new Date().toISOString(),
    state: {
      ...(item.state || {}),
      video_id: targetVideoId,
      timeOffset: tOffset,
      timeWatched: Math.max(prevTimeWatched, 1),
      overallTimeWatched: Math.max(prevOverall, 1),
      duration: dur,
      watched: watchedString || null,
      timesWatched: tWatched,
      lastWatched: new Date().toISOString()
    }
  };

  if (state.auth && state.auth.authKey) {
    try {
      const resp = await fetch(`https://api.strem.io/api/datastorePut`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({
          authKey: state.auth.authKey,
          collection: 'libraryItem',
          changes: [payloadItem]
        })
      });
      const data = await resp.json();
      if (resp.ok && !data.error) {
        const msg = isRemoved
          ? (I18N[state.language || 'ar'].msg_removed_watched || 'تم إزالة المشاهدة')
          : (I18N[state.language || 'ar'].msg_marked_watched || 'تم التحديث بنجاح');
        showToast(msg, 'success');
        state.currentDetail.libraryItem = payloadItem;
        openDetail(payloadItem);
        Library.invalidate();
      } else {
        showToast(I18N[state.language || 'ar'].msg_error || 'خطأ', 'error');
      }
    } catch (e) {
      showToast(I18N[state.language || 'ar'].msg_error || 'خطأ', 'error');
    }
  }
}

async function markEpisodeWatched(item, videoId, remove = false) {
  const meta = state.currentDetail && state.currentDetail.meta ? state.currentDetail.meta : null;
  if (!meta || !meta.videos) return;
  const sorted = meta.videos.sort((a, b) => (a.season === 0 ? Infinity : a.season) - (b.season === 0 ? Infinity : b.season) || a.episode - b.episode);
  const allVideos = sorted.map(v => v.id);

  let targetVideoId = videoId;
  let tOffset = 1;
  let dur = 0;

  const curIdx = sorted.findIndex(v => v.id === videoId);
  if (remove) {
    targetVideoId = videoId;
    tOffset = 0;
    dur = 1;
  } else {
    if (curIdx !== -1 && curIdx + 1 < sorted.length) {
      targetVideoId = sorted[curIdx + 1].id;
      tOffset = 0;
      dur = 0;
    } else {
      targetVideoId = videoId;
      tOffset = 1;
      dur = 1;
    }
  }

  let watchedSet = new Set();
  if (item.state && typeof item.state.watched === 'string') {
    watchedSet = parseWatchedBitfield(item.state.watched, allVideos);
  } else if (item.state && (item.state.timesWatched || 0) > 0) {
    allVideos.forEach(v => watchedSet.add(v));
  }

  if (remove) watchedSet.delete(videoId);
  else watchedSet.add(videoId);

  await saveWatchedState(item, allVideos, watchedSet, targetVideoId, tOffset, dur);
}

async function markSeasonWatched(item, season, remove = false) {
  const meta = state.currentDetail && state.currentDetail.meta ? state.currentDetail.meta : null;
  if (!meta || !meta.videos) return;
  const sorted = meta.videos.sort((a, b) => (a.season === 0 ? Infinity : a.season) - (b.season === 0 ? Infinity : b.season) || a.episode - b.episode);
  const allVideos = sorted.map(v => v.id);

  const seasonVideos = sorted.filter(v => v.season === season);
  if (seasonVideos.length === 0) return;

  let targetVideoId = item.state ? item.state.video_id : null;
  let tOffset = 1;
  let dur = 0;

  if (remove) {
    targetVideoId = seasonVideos[0].id;
    tOffset = 0;
    dur = 1;
  } else {
    const lastEpIdx = sorted.findIndex(v => v.id === seasonVideos[seasonVideos.length - 1].id);
    if (lastEpIdx !== -1 && lastEpIdx + 1 < sorted.length) {
      targetVideoId = sorted[lastEpIdx + 1].id;
      tOffset = 0;
      dur = 0;
    } else {
      targetVideoId = seasonVideos[seasonVideos.length - 1].id;
      tOffset = 1;
      dur = 1;
    }
  }

  let watchedSet = new Set();
  if (item.state && typeof item.state.watched === 'string') {
    watchedSet = parseWatchedBitfield(item.state.watched, allVideos);
  } else if (item.state && (item.state.timesWatched || 0) > 0) {
    allVideos.forEach(v => watchedSet.add(v));
  }

  if (remove) {
    seasonVideos.forEach(v => watchedSet.delete(v.id));
  } else {
    seasonVideos.forEach(v => watchedSet.add(v.id));
  }

  await saveWatchedState(item, allVideos, watchedSet, targetVideoId, tOffset, dur);
}

async function handleMarkWatched() {
  if (!state.currentDetail || !state.auth) return;
  const { libraryItem } = state.currentDetail;
  const btn = $('btn-watched');
  btn.disabled = true;
  try {
    const result = await StremioAPI.markAsWatched(state.auth.authKey, libraryItem);
    if (result.ok) {
      if (!libraryItem.state) libraryItem.state = {};
      const newState = result.isWatched ? 1 : 0;
      btn.classList.remove('loading');
      if (newState === 1) {
        btn.innerHTML = `
          <div class="icon-circle" style="background: rgba(16, 185, 129, 0.2); color: #10b981;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span style="color: #10b981;" data-i18n="marked_watched">${I18N[state.language || 'ar'].marked_watched || 'شُوهد'}</span>
        `;
        libraryItem.state.timesWatched = 1;
        showToast(I18N[state.language || 'ar'].msg_marked_watched, 'success');
      } else {
        btn.innerHTML = `
          <div class="icon-circle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <span data-i18n="mark_watched">${I18N[state.language || 'ar'].mark_watched || 'تحديد كمشاهد'}</span>
        `;
        libraryItem.state.timesWatched = 0;
        showToast(I18N[state.language || 'ar'].msg_removed_watched, 'info');
      }
      await Library.invalidate();
    } else {
      showToast(I18N[state.language || 'ar'].msg_error, 'error');
    }
  } catch (e) {
    console.error('Mark watched failed:', e);
    showToast(I18N[state.language || 'ar'].msg_error, 'error');
  } finally {
    btn.disabled = false;
  }
}

async function handleRemove() {
  if (!state.currentDetail || !state.auth) return;
  const { libraryItem } = state.currentDetail;
  const btn = $('btn-remove');
  btn.disabled = true;
  try {
    await StremioAPI.removeFromLibrary(state.auth.authKey, libraryItem);
    showToast(I18N[state.language || 'ar'].msg_removed_library, 'info');
    await Library.invalidate();
    goBack();
    await loadLibrary(true);
  } catch (e) {
    console.error('Remove failed:', e);
    showToast(I18N[state.language || 'ar'].msg_remove_failed, 'error');
    btn.disabled = false;
  }
}

// ==================== Navigation ====================
function goBack() {
  const screenDetail = $('screen-detail');

  if (state.detailMode === 'card') {
    screenDetail.classList.add('card-fade-out');
    setTimeout(() => {
      screenDetail.classList.add('hidden');
      screenDetail.classList.remove('show-modal', 'card-fade-out');
      state.currentDetail = null;
      chrome.storage.local.remove('currentDetail');
      if (state.isFromSearch) {
        const searchModal = $('search-modal');
        if (searchModal) searchModal.classList.remove('hidden');
      }
    }, 250);
    return; // Early return since state clearing is handled in timeout
  } else {
    showScreen('main');
  }

  state.currentDetail = null;
  chrome.storage.local.remove('currentDetail');
  if (state.isFromSearch) {
    const searchModal = $('search-modal');
    if (searchModal) searchModal.classList.remove('hidden');
  }
}

// ==================== Pending Search ====================
async function checkPendingSearch() {
  try {
    const { pendingSearch } = await chrome.storage.session.get(['pendingSearch']);
    if (pendingSearch) {
      await chrome.storage.session.remove(['pendingSearch']);
      toggleSearch();
      $('global-search-input').value = pendingSearch;
      await performSearch(pendingSearch);
    }
  } catch (e) {
    console.warn('Pending search check failed:', e);
  }
}

// ==================== Helpers ====================
function escapeHTML(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ==================== Notifications & CW ====================
function countNewEpisodes(item) {
  if (item.type !== 'series') return 0;
  if (!state.stremioNotifications) return 0;
  const total = state.stremioNotifications.items?.[item._id] || 0;
  if (total === 0) return 0;
  const dismissedAt = state.dismissedNotifs[item._id];
  if (!dismissedAt) return total;
  const videos = state.stremioNotifications.videos?.[item._id];
  if (!videos) return total;
  return videos.filter(r => r > dismissedAt).length;
}

function dismissNotification(item, card) {
  const videos = state.stremioNotifications?.videos?.[item._id];
  const latestReleased = videos && videos.length > 0 ? Math.max(...videos) : Date.now();
  state.dismissedNotifs[item._id] = latestReleased;
  chrome.storage.local.set({ dismissedNotifs: state.dismissedNotifs });

  if (state.auth && state.auth.authKey) {
    StremioAPI.clearProgress(state.auth.authKey, item).catch(console.error);
  }

  if (card) {
    card.style.opacity = '0';
    setTimeout(() => {
      if (card.parentElement) card.remove();
    }, 300);
  }
}

async function fetchNotifications(libraryItems) {
  const seriesIds = libraryItems
    .filter((i) => i.type === 'series' && !i.removed && /^tt\d+$/.test(i._id))
    .map((i) => i._id);
  if (seriesIds.length === 0) {
    state.stremioNotifications = {};
    return;
  }
  const BATCH = 50;
  const batches = [];
  for (let i = 0; i < seriesIds.length; i += BATCH) batches.push(seriesIds.slice(i, i + BATCH));
  const itemMap = {};
  libraryItems.forEach((i) => { itemMap[i._id] = i; });

  const results = await Promise.all(batches.map(batch =>
    fetch(`https://v3-cinemeta.strem.io/catalog/series/last-videos/lastVideosIds=${batch.join(',')}.json`).then(r => r.json()).catch(() => ({ metasDetailed: [] }))
  ));

  const notifications = {};
  const notificationVideos = {};
  const now = new Date();

  results.forEach(result => {
    (result.metasDetailed || []).forEach(meta => {
      const item = itemMap[meta.id || meta.imdb_id];
      if (!item) return;
      const lastWatched = item.state?.lastWatched ? new Date(item.state.lastWatched) : null;
      const ctime = item._ctime ? new Date(item._ctime) : null;
      const baseline = (lastWatched && ctime && lastWatched > ctime) ? lastWatched : ctime;
      if (!baseline) return;

      const newVideos = (meta.videos || []).filter(v => {
        if (!v.released) return false;
        const released = new Date(v.released);
        if (released > now) return false;
        if (released <= baseline) return false;
        return true;
      });
      if (newVideos.length > 0) {
        notifications[meta.id || meta.imdb_id] = newVideos.length;
        notificationVideos[meta.id || meta.imdb_id] = newVideos.map(v => new Date(v.released).getTime());
      }
    });
  });

  state.stremioNotifications = { items: notifications, videos: notificationVideos, fetchedAt: Date.now() };
}

// ==================== Upcoming Episodes & TMDB Explore Calendar ====================
async function loadUpcomingActiveSource(forceRefresh = false) {
  updateUpcomingSourceUI();
  if (state.upcomingSource === 'tmdb') {
    await fetchTmdbUpcoming(forceRefresh);
  } else {
    await fetchUpcomingEpisodes(null, forceRefresh);
  }
}

async function fetchTmdbUpcoming(forceRefresh = false) {
  const listEl = $('upcoming-list');
  if (!state.tmdbApiKey) {
    updateUpcomingSourceUI();
    return;
  }

  const lang = state.language || 'ar';
  const prefsSig = JSON.stringify(state.tmdbCalendarPrefs || {});
  const cacheSig = `${state.tmdbApiKey}:${lang}:${prefsSig}`;
  if (!forceRefresh && state.tmdbUpcomingLoadedForKey === cacheSig && Array.isArray(state.tmdbUpcomingItems)) {
    renderUpcoming();
    return;
  }

  if (listEl && state.currentTab === 'upcoming') {
    listEl.classList.remove('hidden');
    listEl.innerHTML = '';
    listEl.appendChild(createSkeletonList(4));
  }

  try {
    const items = await TMDB.getUpcomingExplore(state.tmdbApiKey, lang, state.tmdbCalendarPrefs);
    state.tmdbUpcomingItems = items;
    state.tmdbUpcomingLoadedForKey = cacheSig;
    renderUpcoming();
  } catch (e) {
    console.error('[StremioHub] Failed to fetch TMDB upcoming:', e);
    state.tmdbUpcomingItems = [];
    renderUpcoming();
  }
}

async function openTmdbWork(item) {
  const t = I18N[state.language || 'ar'] || I18N.ar;
  try {
    let imdbId = item.imdbId;
    if (!imdbId && item.tmdbId && state.tmdbApiKey) {
      imdbId = await TMDB.resolveImdbId(item.tmdbId, item.mediaType, state.tmdbApiKey);
      if (imdbId) item.imdbId = imdbId;
    }
    if (!imdbId) {
      showToast(t.tmdb_no_imdb || 'تعذّر العثور على معرف IMDb لهذا العمل', 'error');
      return;
    }
    openDetail({
      _id: imdbId,
      imdb_id: imdbId,
      id: imdbId,
      type: item.mediaType === 'series' ? 'series' : 'movie',
      name: item.showName || item.name || imdbId,
      poster: item.poster || '',
      year: item.year || ''
    });
  } catch (e) {
    console.error('[StremioHub] Failed to open TMDB item:', e);
    showToast(t.tmdb_no_imdb || 'تعذّر العثور على معرف IMDb لهذا العمل', 'error');
  }
}

function formatTmdbStatusLabel(status, lang) {
  const t = I18N[lang || 'ar'] || I18N.ar;
  const s = (status || '').toLowerCase();
  if (s === 'returning series') return t.tmdb_status_returning || status;
  if (s === 'ended') return t.tmdb_status_ended || status;
  if (s === 'canceled' || s === 'cancelled') return t.tmdb_status_canceled || status;
  if (s === 'released') return t.tmdb_status_released || status;
  if (s === 'in production' || s === 'post production' || s === 'planned') return t.tmdb_status_upcoming || status;
  return status;
}

function applyDetailDescriptionMode(mode) {
  const descEl = $('detail-description');
  const btn = $('btn-desc-source');
  const btnText = $('btn-desc-source-text');
  const t = I18N[state.language || 'ar'] || I18N.ar;
  if (!descEl) return;

  delete descEl.dataset.original;
  const tmdbOverview = state.currentTmdbDetail?.arabicOverview || '';
  const addonOverview = state.currentDetail?.addonDescription || state.currentDetail?.meta?.description || '';

  if (mode === 'tmdb' && tmdbOverview) {
    state.currentDescMode = 'tmdb';
    descEl.textContent = tmdbOverview;
    if (btnText) btnText.textContent = t.desc_show_addon || 'عرض وصف الإضافة';
    if (btn) btn.classList.remove('hidden');
  } else {
    state.currentDescMode = 'addon';
    descEl.textContent = addonOverview || tmdbOverview || '';
    if (btnText) btnText.textContent = t.desc_show_tmdb_ar || 'عرض الوصف العربي (TMDB)';
    if (btn) btn.classList.toggle('hidden', !tmdbOverview);
  }
}

async function loadTmdbDetailEnrichment(imdbId, mediaType, addonDescription = '') {
  if (!state.tmdbApiKey || !imdbId || !/^tt\d+$/.test(imdbId)) return;

  try {
    const tmdb = await TMDB.getWorkDetailsByImdb(imdbId, mediaType, state.tmdbApiKey);
    if (!tmdb) return;
    // Prevent race condition if user navigated to another item
    if (state.currentDetail?.meta?.imdb_id !== imdbId) return;

    state.currentTmdbDetail = tmdb;
    if (state.currentDetail && addonDescription !== undefined && !state.currentDetail.addonDescription) {
      state.currentDetail.addonDescription = addonDescription;
    }

    // 1. Description source toggle & Arabic overview
    if (tmdb.arabicOverview) {
      const initialMode = state.preferTmdbArabicDesc !== false ? 'tmdb' : 'addon';
      applyDetailDescriptionMode(initialMode);
    }

    // 2. Studios, Networks, Status & Facts
    const metaSec = $('detail-tmdb-meta-section');
    const factsEl = $('detail-tmdb-facts');
    const studiosWrap = $('detail-studios-wrap');
    const studiosEl = $('detail-studios');
    const lang = state.language || 'ar';

    let hasAnyTmdbMeta = false;
    if (factsEl) {
      factsEl.innerHTML = '';
      const chips = [];
      if (tmdb.status) chips.push(formatTmdbStatusLabel(tmdb.status, lang));
      if (tmdb.countries?.length) chips.push(tmdb.countries.slice(0, 2).join(' · '));
      if (tmdb.originalLanguage) chips.push(tmdb.originalLanguage);
      if (tmdb.voteAverage) chips.push(`TMDB ★ ${tmdb.voteAverage}`);

      chips.forEach((text) => {
        const chip = document.createElement('span');
        chip.className = 'tmdb-fact-chip';
        chip.textContent = text;
        factsEl.appendChild(chip);
      });
      if (chips.length > 0) hasAnyTmdbMeta = true;
    }

    if (studiosWrap && studiosEl) {
      studiosEl.innerHTML = '';
      if (tmdb.studios?.length) {
        tmdb.studios.forEach((st) => {
          const chip = document.createElement('div');
          chip.className = 'studio-chip';
          chip.innerHTML = `${st.logo ? `<img src="${escapeHTML(st.logo)}" alt="${escapeHTML(st.name)}" loading="lazy">` : ''}<span>${escapeHTML(st.name)}</span>`;
          studiosEl.appendChild(chip);
        });
        studiosWrap.classList.remove('hidden');
        hasAnyTmdbMeta = true;
      } else {
        studiosWrap.classList.add('hidden');
      }
    }

    if (metaSec) metaSec.classList.toggle('hidden', !hasAnyTmdbMeta);

    // 3. Similar / Recommended Titles
    const similarSec = $('detail-similar-section');
    const similarListEl = $('detail-similar-list');
    if (similarSec && similarListEl) {
      similarListEl.innerHTML = '';
      if (tmdb.similar?.length) {
        tmdb.similar.forEach((sim) => {
          const card = document.createElement('div');
          card.className = 'similar-card';
          card.innerHTML = `
            <div class="similar-poster-wrap">
              ${sim.poster
                ? `<img src="${escapeHTML(sim.poster)}" alt="${escapeHTML(sim.name)}" loading="lazy">`
                : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:20px;">🎬</div>`}
              ${sim.rating ? `<span class="similar-rating">★ ${escapeHTML(sim.rating)}</span>` : ''}
            </div>
            <div class="similar-title" title="${escapeHTML(sim.name)}">${escapeHTML(sim.name)}</div>
            ${sim.year ? `<div class="similar-year">${escapeHTML(sim.year)}</div>` : ''}
          `;
          card.addEventListener('click', () => openTmdbWork(sim));
          similarListEl.appendChild(card);
        });
        similarSec.classList.remove('hidden');
      } else {
        similarSec.classList.add('hidden');
      }
    }
  } catch (e) {
    console.warn('[StremioHub] TMDB detail enrichment skipped:', e.message);
  }
}

async function fetchUpcomingEpisodes(seriesItems = null, forceRefresh = false) {
  const listEl = $('upcoming-list');
  if (!state.auth) return;

  const profileKey = state.auth.userId || 'default';
  if (!forceRefresh && state.upcomingLoadedFor === profileKey && Array.isArray(state.upcomingEpisodes)) {
    renderUpcoming();
    return;
  }

  let sourceSeries = Array.isArray(seriesItems) ? seriesItems : null;
  if (!sourceSeries || sourceSeries.length === 0) {
    try {
      const stored = await chrome.storage.local.get(['library_cache']);
      const cache = stored.library_cache;
      if (cache && (!cache.userId || cache.userId === state.auth.userId) && Array.isArray(cache.series)) {
        sourceSeries = cache.series;
      }
    } catch (_) {}
  }
  if (!sourceSeries) {
    sourceSeries = state.library.series || [];
  }

  const itemMap = {};
  const seriesIds = [];
  sourceSeries.forEach((item) => {
    if (item && item.type === 'series' && !item.removed && /^tt\d+$/.test(item._id) && !itemMap[item._id]) {
      itemMap[item._id] = item;
      seriesIds.push(item._id);
    }
  });

  if (seriesIds.length === 0) {
    state.upcomingEpisodes = [];
    state.upcomingLoadedFor = profileKey;
    renderUpcoming();
    return;
  }

  if (listEl && state.currentTab === 'upcoming') {
    listEl.innerHTML = '';
    listEl.appendChild(createSkeletonList(4));
  }

  const BATCH = 50;
  const batches = [];
  for (let i = 0; i < seriesIds.length; i += BATCH) {
    batches.push(seriesIds.slice(i, i + BATCH));
  }

  try {
    const results = await Promise.all(batches.map((batch) =>
      fetch(`https://v3-cinemeta.strem.io/catalog/series/calendar-videos/calendarVideosIds=${batch.join(',')}.json`)
        .then((r) => (r.ok ? r.json() : { metasDetailed: [] }))
        .catch(() => ({ metasDetailed: [] }))
    ));

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const maxDate = new Date(startOfToday.getTime() + 60 * 24 * 60 * 60 * 1000);

    const upcoming = [];
    const seenVideoIds = new Set();

    results.forEach((res) => {
      (res.metasDetailed || []).forEach((meta) => {
        const imdbId = meta.id || meta.imdb_id;
        const seriesItem = itemMap[imdbId];
        if (!imdbId || !seriesItem) return;

        (meta.videos || []).forEach((v) => {
          const season = Number(v.season || 0);
          if (season <= 0) return;

          const dateStr = v.released || v.firstAired;
          if (!dateStr) return;

          const airDate = new Date(dateStr);
          if (Number.isNaN(airDate.getTime())) return;
          if (airDate < startOfToday || airDate > maxDate) return;

          const episode = Number(v.episode ?? v.number ?? 0);
          const dedupKey = `${imdbId}:${season}:${episode}:${dateStr}`;
          if (seenVideoIds.has(dedupKey)) return;
          seenVideoIds.add(dedupKey);

          const dayKey = `${airDate.getFullYear()}-${String(airDate.getMonth() + 1).padStart(2, '0')}-${String(airDate.getDate()).padStart(2, '0')}`;
          upcoming.push({
            imdbId,
            seriesItem,
            showName: meta.name || seriesItem.name || imdbId,
            poster: meta.poster || seriesItem.poster || '',
            season,
            episode,
            epTitle: v.name || v.title || '',
            airDateTs: airDate.getTime(),
            dayKey
          });
        });
      });
    });

    upcoming.sort((a, b) => a.airDateTs - b.airDateTs || a.season - b.season || a.episode - b.episode);
    state.upcomingEpisodes = upcoming;
    state.upcomingLoadedFor = profileKey;
    renderUpcoming();
  } catch (e) {
    console.error('[StremioHub] Failed to fetch upcoming episodes:', e);
    state.upcomingEpisodes = [];
    renderUpcoming();
  }
}

function renderUpcoming() {
  const listEl = $('upcoming-list');
  if (!listEl) return;
  const lang = state.language || 'ar';
  const t = I18N[lang] || I18N.ar;
  const isTmdbMode = state.upcomingSource === 'tmdb';

  if (isTmdbMode && !state.tmdbApiKey) {
    updateUpcomingSourceUI();
    return;
  }

  listEl.classList.remove('hidden');
  const items = isTmdbMode ? (state.tmdbUpcomingItems || []) : (state.upcomingEpisodes || []);

  listEl.innerHTML = '';
  if (items.length === 0) {
    const emptyMsg = isTmdbMode
      ? (t.empty_upcoming_tmdb || 'لا توجد إصدارات قادمة من TMDB حالياً')
      : (t.empty_upcoming || 'لا توجد حلقات قادمة قريباً لمسلسلات مكتبتك');
    listEl.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">📅</div>
      <div>${escapeHTML(emptyMsg)}</div>
    </div>`;
    return;
  }

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const msPerDay = 24 * 60 * 60 * 1000;
  const locale = lang === 'ar' ? 'ar-SA' : 'en-US';
  const dateFormatter = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric' });

  const groups = new Map();
  items.forEach((ep) => {
    if (!groups.has(ep.dayKey)) groups.set(ep.dayKey, []);
    groups.get(ep.dayKey).push(ep);
  });

  groups.forEach((eps, dayKey) => {
    const [y, m, d] = dayKey.split('-').map(Number);
    const dayDate = new Date(y, m - 1, d);
    const diffDays = Math.round((dayDate.getTime() - startOfToday.getTime()) / msPerDay);

    let relLabel = '';
    if (diffDays === 0) relLabel = t.upcoming_today || 'اليوم';
    else if (diffDays === 1) relLabel = t.upcoming_tomorrow || 'غداً';
    else relLabel = (t.upcoming_in_days || 'بعد {days} أيام').replace('{days}', diffDays);

    const formattedDate = dateFormatter.format(dayDate);
    const headerTitle = (diffDays === 0 || diffDays === 1) ? `${relLabel} · ${formattedDate}` : formattedDate;
    const countLabel = (t.upcoming_episodes_count || '{count}').replace('{count}', eps.length);

    const groupEl = document.createElement('div');
    groupEl.className = 'upcoming-day-group';

    const headerEl = document.createElement('div');
    headerEl.className = 'upcoming-day-header';
    headerEl.innerHTML = `<span>${escapeHTML(headerTitle)}</span><span class="upcoming-day-count">${escapeHTML(countLabel)}</span>`;
    groupEl.appendChild(headerEl);

    const gridEl = document.createElement('div');
    gridEl.className = 'upcoming-cards-grid';

    eps.forEach((ep) => {
      const card = document.createElement('div');
      card.className = 'upcoming-card';
      const isMovie = ep.mediaType === 'movie';
      const epCode = isMovie
        ? (t.upcoming_movie_badge || 'فيلم')
        : `S${String(ep.season).padStart(2, '0')}E${String(ep.episode).padStart(2, '0')}`;
      const posterHtml = ep.poster
        ? `<img class="upcoming-poster" src="${escapeHTML(ep.poster)}" alt="${escapeHTML(ep.showName)}" loading="lazy">`
        : `<div class="upcoming-poster" style="display:flex;align-items:center;justify-content:center;font-size:18px;">${isMovie ? '🎬' : '📺'}</div>`;

      card.innerHTML = `
        ${posterHtml}
        <div class="upcoming-info">
          <div class="upcoming-show-name">${escapeHTML(ep.showName)}</div>
          <div class="upcoming-ep-meta">
            <span class="upcoming-ep-badge ${isMovie ? 'movie' : ''}">${escapeHTML(epCode)}</span>
            <span class="upcoming-countdown ${diffDays === 0 ? 'today' : ''}">${escapeHTML(relLabel)}</span>
          </div>
          ${ep.epTitle ? `<div class="upcoming-ep-title">${escapeHTML(ep.epTitle)}</div>` : ''}
        </div>
      `;

      card.addEventListener('click', () => {
        if (ep.source === 'tmdb') {
          openTmdbWork(ep);
        } else if (ep.seriesItem) {
          openDetail(ep.seriesItem);
        }
      });
      gridEl.appendChild(card);
    });

    groupEl.appendChild(gridEl);
    listEl.appendChild(groupEl);
  });
}



function updateBackBtnIcon() {
  const btn = $('back-btn');
  if (!btn) return;

  if (state.detailMode === 'card') {
    btn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
    btn.removeAttribute('style');
  } else {
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m9 18 6-6-6-6" />
      </svg>
    `;
    btn.removeAttribute('style');
  }
}

// ==================== Addon Manager ====================

const AddonManager = {
  _addons: [],         // working copy (may have unsaved changes)
  _hasChanges: false,  // track whether sync is needed
  _editingAddonIdx: -1, // index of addon being edited in catalog modal
  _catalogEdits: [],   // working copy of catalogs during edit

  t(key) {
    return I18N[state.language || 'ar'][key] || key;
  },

  // Fetch addons from Stremio API
  async fetchAddons() {
    if (!state.auth?.authKey) return [];
    const data = await StremioAPI.getAddons(state.auth.authKey);
    this._addons = JSON.parse(JSON.stringify(data)); // deep clone
    this._hasChanges = false;
    this._updateSyncBtn();
    return this._addons;
  },

  // Save addons to Stremio API
  async saveAddons(addons) {
    if (!state.auth?.authKey) throw new Error('Not logged in');
    if (state.auth?.canManageAddons === false) {
      throw new Error(this.t('addon_restricted_msg'));
    }
    if (!addons || addons.length === 0) {
      const errMsg = state.language === 'ar'
        ? 'خطأ: القائمة فارغة، أعد تحميل الإضافات أولاً'
        : 'Error: Empty addon list — please refresh addons first';
      throw new Error(errMsg);
    }
    return StremioAPI.setAddons(state.auth.authKey, addons);
  },

  // Fetch manifest from a URL and install
  async installAddon(manifestUrl) {
    const url = manifestUrl.trim();
    if (!url) throw new Error(this.t('addon_err_no_url'));

    // طبقة حماية: إذا لم تكن الإضافات محملة بعد، أعد جلبها أولاً
    // هذا يمنع حذف جميع الإضافات عند التثبيت بدون تحميل مسبق
    if (this._addons.length === 0 && state.auth?.authKey) {
      try {
        const freshData = await StremioAPI.getAddons(state.auth.authKey);
        this._addons = JSON.parse(JSON.stringify(freshData));
        this._hasChanges = false;
        this._updateSyncBtn();
        renderAddonsList(); // تحديث الواجهة أيضاً
      } catch (e) {
        console.warn('[StremioHub] installAddon: failed to pre-fetch addons', e);
      }
    }

    let manifest;
    try {
      const res = await fetch(url);
      const data = await res.json();
      manifest = data;
    } catch (e) {
      throw new Error(this.t('addon_err_fetch'));
    }
    if (!manifest || !manifest.id) throw new Error(this.t('addon_err_fetch'));
    // Check if already installed
    const exists = this._addons.some(a => a.manifest?.id === manifest.id || a.transportUrl === url);
    if (exists) {
      throw new Error(state.language === 'ar' ? 'الإضافة مثبتة مسبقاً' : 'Addon already installed');
    }
    const newAddon = {
      manifest,
      transportUrl: url,
      flags: {}
    };
    this._addons = [...this._addons, newAddon];
    this._hasChanges = true;
    this._updateSyncBtn();
    return manifest;
  },

  // Remove addon (if not protected)
  removeAddon(idx) {
    const addon = this._addons[idx];
    if (!addon) return;
    this._addons.splice(idx, 1);
    this._hasChanges = true;
    this._updateSyncBtn();
  },

  // Reorder addons
  reorder(fromIdx, toIdx) {
    if (fromIdx === toIdx) return;
    const arr = [...this._addons];
    const [moved] = arr.splice(fromIdx, 1);
    arr.splice(toIdx, 0, moved);
    this._addons = arr;
    this._hasChanges = true;
    this._updateSyncBtn();
  },

  // Save catalog edits to a specific addon
  saveCatalogEdits(addonIdx, catalogEdits) {
    const addon = this._addons[addonIdx];
    if (!addon || !addon.manifest) return;
    addon.manifest.catalogs = catalogEdits.map(edit => ({
      ...edit.original,
      name: edit.name,
      id: edit.original.id,
      extra: edit.original.extra || [],
      // Store hidden flag as behaviorHints
      behaviorHints: { ...edit.original.behaviorHints, notWebReady: !edit.visible }
    }));
    this._hasChanges = true;
    this._updateSyncBtn();
  },

  // Export backup JSON
  async backup() {
    if (!state.auth?.authKey) return;
    const data = await StremioAPI.getAddons(state.auth.authKey);
    const blob = new Blob([JSON.stringify({ addons: data, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stremio-addons-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  // Auto-backup (silent, no prompt)
  async silentBackup() {
    try {
      if (!state.auth?.authKey) return;
      const data = await StremioAPI.getAddons(state.auth.authKey);
      await chrome.storage.local.set({ addon_backup_auto: { addons: data, savedAt: new Date().toISOString() } });
    } catch (e) { /* silent */ }
  },

  // Restore from JSON data
  async restore(addons) {
    this._addons = JSON.parse(JSON.stringify(addons));
    this._hasChanges = true;
    this._updateSyncBtn();
  },

  // Sync to Stremio
  async sync() {
    await this.saveAddons(this._addons);
    this._hasChanges = false;
    this._updateSyncBtn();
    // update state.addons
    state.addons = [...this._addons];
  },

  _updateSyncBtn() {
    const btn = $('addon-sync-btn');
    if (!btn) return;
    if (this._hasChanges) {
      btn.classList.add('has-changes');
    } else {
      btn.classList.remove('has-changes');
    }
  },

  // Reset all state (call on logout / account switch)
  reset() {
    this._addons = [];
    this._hasChanges = false;
    this._editingAddonIdx = -1;
    this._catalogEdits = [];
    this._updateSyncBtn();
    // Clear the rendered list
    const list = $('addons-list');
    if (list) list.innerHTML = '';
  },

  // Show a protected addon removal warning dialog
  // Returns a promise that resolves to true (continue) or false (cancel)
  showProtectedPrompt() {
    if (state.disableProtectedWarning) return Promise.resolve(true);

    return new Promise((resolve) => {
      const lang = state.language || 'ar';
      const msg = lang === 'ar'
        ? 'هذه الإضافة محمية أو أساسية. قد يؤثر حذفها على عمل الحساب. هل أنت متأكد من الحذف؟'
        : 'This addon is protected/official. Removing it may affect your account. Are you sure?';
      const btnYes = lang === 'ar' ? 'حذف على أي حال' : 'Remove Anyway';
      const btnNo = lang === 'ar' ? 'إلغاء' : 'Cancel';

      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);font-family: "Thmanyah Sans", system-ui, sans-serif;';
      overlay.innerHTML = `
        <div style="background:rgba(20,18,36,0.98);border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:24px;max-width:320px;width:90%;box-shadow:0 24px 48px rgba(0,0,0,0.8);">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;color:#ef4444;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <h3 style="margin:0;font-size:16px;">${lang === 'ar' ? 'تحذير' : 'Warning'}</h3>
          </div>
          <p style="margin:0 0 20px 0;font-size:14px;color:var(--text-secondary);line-height:1.5;">${msg}</p>
          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button id="prot-btn-no" style="padding:8px 16px;border-radius:6px;border:none;background:rgba(255,255,255,0.1);color:white;cursor:pointer;font-weight:600;font-family:inherit;">${btnNo}</button>
            <button id="prot-btn-yes" style="padding:8px 16px;border-radius:6px;border:none;background:#ef4444;color:white;cursor:pointer;font-weight:600;font-family:inherit;">${btnYes}</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.querySelector('#prot-btn-yes').addEventListener('click', () => {
        overlay.remove();
        resolve(true);
      });
      overlay.querySelector('#prot-btn-no').addEventListener('click', () => {
        overlay.remove();
        resolve(false);
      });
    });
  },

  // Show a "backup recommended" dialog before destructive actions
  // Returns a promise that resolves when user picks an option
  showBackupPrompt() {
    if (state.disableAddonWarning) return Promise.resolve(true);

    return new Promise((resolve) => {
      const lang = state.language || 'ar';
      const msg = lang === 'ar'
        ? 'يُنصح بعمل نسخة احتياطية قبل هذا التعديل. هل تريد تصدير نسخة احتياطية أولاً؟'
        : 'It is recommended to backup before this change. Export a backup first?';
      const btnBackup = lang === 'ar' ? 'نسخ احتياطي وتابع' : 'Backup & Continue';
      const btnSkip = lang === 'ar' ? 'تابع بدون نسخ' : 'Continue without backup';

      // Create modal
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);font-family: "Thmanyah Sans", system-ui, sans-serif;';
      overlay.innerHTML = `
        <div style="background:rgba(20,18,36,0.98);border:1px solid rgba(139,92,246,0.3);border-radius:12px;padding:24px;max-width:320px;width:90%;box-shadow:0 24px 48px rgba(0,0,0,0.8);">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span style="font-size:14px;font-weight:700;color:white;">${lang === 'ar' ? 'تحذير' : 'Warning'}</span>
          </div>
          <p style="font-size:13px;color:rgba(255,255,255,0.75);line-height:1.6;margin-bottom:20px;">${msg}</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button id="bp-backup-btn" style="padding:10px;background:rgba(139,92,246,0.2);border:1px solid rgba(139,92,246,0.4);border-radius:8px;color:#a78bfa;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;">${btnBackup}</button>
            <button id="bp-skip-btn" style="padding:10px;background:transparent;border:1px solid rgba(255,255,255,0.1);border-radius:8px;color:rgba(255,255,255,0.5);font-family:inherit;font-size:13px;cursor:pointer;">${btnSkip}</button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.querySelector('#bp-backup-btn').addEventListener('click', async () => {
        overlay.remove();
        await this.backup();
        resolve('backup');
      });
      overlay.querySelector('#bp-skip-btn').addEventListener('click', () => {
        overlay.remove();
        resolve('skip');
      });
    });
  }
};

// ==================== Addon Manager UI ====================

function renderAddonsList() {
  const container = $('addons-list');
  const loading = $('addon-loading');
  if (!container) return;

  if (!AddonManager._addons || AddonManager._addons.length === 0) {
    container.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:12px;">${state.language === 'ar' ? 'لا توجد إضافات' : 'No addons found'}</div>`;
    return;
  }

  container.innerHTML = '';
  let dragSrcIdx = null;

  AddonManager._addons.forEach((addon, idx) => {
    const manifest = addon.manifest || {};
    const isProtected = addon.flags?.protected || addon.flags?.official || false;
    const restricted = state.auth?.canManageAddons === false;
    const name = manifest.name || manifest.id || 'Unknown Addon';
    const version = manifest.version ? `v${manifest.version}` : '';
    const logoUrl = manifest.logo || null;

    const card = document.createElement('div');
    card.className = 'addon-card';
    card.draggable = !restricted;
    card.dataset.idx = idx;

    const iconHtml = logoUrl
      ? `<div class="addon-icon-wrapper"><img src="${logoUrl}" alt=""></div>`
      : `<div class="addon-icon-placeholder">🧩</div>`;

    const lang = state.language || 'ar';
    const editLabel = lang === 'ar' ? 'تعديل' : 'Edit';
    const removeLabel = lang === 'ar' ? 'حذف' : 'Remove';
    const protectedLabel = lang === 'ar' ? 'محمية' : 'Protected';

    card.innerHTML = `
      <div class="addon-drag-handle" title="${lang === 'ar' ? 'اسحب لإعادة الترتيب' : 'Drag to reorder'}">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="5" r="1" fill="currentColor"/><circle cx="9" cy="12" r="1" fill="currentColor"/><circle cx="9" cy="19" r="1" fill="currentColor"/><circle cx="15" cy="5" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/><circle cx="15" cy="19" r="1" fill="currentColor"/></svg>
      </div>
      ${iconHtml}
      <div class="addon-card-info">
        <div class="addon-card-name">${escapeHTML(name)}</div>
        ${version ? `<div class="addon-card-version">${version}</div>` : ''}
        ${isProtected ? `<div class="addon-card-protected">🔒 ${protectedLabel}</div>` : ''}
      </div>
      <div class="addon-card-actions">
        <button class="addon-card-btn edit-btn">${editLabel}</button>
        <button class="addon-card-btn remove-btn">${removeLabel}</button>
      </div>
    `;

    // Edit catalogs
    card.querySelector('.edit-btn').addEventListener('click', () => openCatalogModal(idx));

    // Handle broken images securely
    const img = card.querySelector('img');
    if (img) {
      img.addEventListener('error', function() {
        this.parentElement.innerHTML = '🧩';
      });
    }

    // Remove
    const removeBtn = card.querySelector('.remove-btn');
    if (removeBtn) {
      removeBtn.addEventListener('click', async () => {
        if (isProtected) {
          const proceed = await AddonManager.showProtectedPrompt();
          if (!proceed) return;
        }

        await AddonManager.showBackupPrompt();
        try {
          AddonManager.removeAddon(idx);
          showToast(AddonManager.t('addon_remove_ok'), 'info');
          renderAddonsList();
          if (state.autoSyncAddons) {
            $('addon-sync-btn').click();
          }
        } catch (e) {
          showToast(e.message, 'error');
        }
      });
    }

    // Drag & Drop
    card.addEventListener('dragstart', (e) => {
      if (state.auth?.canManageAddons === false) {
        e.preventDefault();
        return;
      }
      dragSrcIdx = idx;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      
      // Auto sync after drag end if order changed
      if (state.autoSyncAddons && AddonManager._hasChanges) {
        $('addon-sync-btn').click();
      }
    });
    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      card.classList.add('drag-over');
    });
    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      const toIdx = parseInt(card.dataset.idx, 10);
      if (dragSrcIdx !== null && dragSrcIdx !== toIdx) {
        AddonManager.reorder(dragSrcIdx, toIdx);
        renderAddonsList();
      }
      dragSrcIdx = null;
    });

    container.appendChild(card);
  });

  updateAddonRestrictionUI();
}

function openCatalogModal(addonIdx) {
  const modal = $('catalog-edit-modal');
  if (!modal) return;
  const addon = AddonManager._addons[addonIdx];
  if (!addon) return;

  AddonManager._editingAddonIdx = addonIdx;
  const manifest = addon.manifest || {};
  const catalogs = manifest.catalogs || [];

  $('catalog-modal-addon-name').textContent = manifest.name || 'Addon';

  // Build working copy
  AddonManager._catalogEdits = catalogs.map(cat => ({
    original: cat,
    name: cat.name || cat.id,
    visible: !(cat.behaviorHints?.notWebReady)
  }));

  renderCatalogEditList();
  modal.classList.remove('hidden');
}

function renderCatalogEditList() {
  const list = $('catalog-edit-list');
  if (!list) return;
  list.innerHTML = '';

  if (!AddonManager._catalogEdits || AddonManager._catalogEdits.length === 0) {
    list.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:12px;">${state.language === 'ar' ? 'لا توجد كتالوجات' : 'No catalogs'}</div>`;
    return;
  }

  let dragSrcCatIdx = null;

  AddonManager._catalogEdits.forEach((edit, idx) => {
    const item = document.createElement('div');
    item.className = 'catalog-edit-item';
    item.draggable = true;
    item.dataset.idx = idx;

    const typeLabel = edit.original.type || '';
    const isVisible = edit.visible;
    const eyeTitle = state.language === 'ar' ? (isVisible ? 'إخفاء من الرئيسية' : 'إظهار في الرئيسية') : (isVisible ? 'Hide from home' : 'Show on home');

    item.innerHTML = `
      <div class="catalog-drag-handle">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="5" r="1" fill="currentColor"/><circle cx="9" cy="12" r="1" fill="currentColor"/><circle cx="9" cy="19" r="1" fill="currentColor"/><circle cx="15" cy="5" r="1" fill="currentColor"/><circle cx="15" cy="12" r="1" fill="currentColor"/><circle cx="15" cy="19" r="1" fill="currentColor"/></svg>
      </div>
      <input type="text" class="catalog-name-input" value="${escapeHTML(edit.name)}" placeholder="Catalog name">
      ${typeLabel ? `<span class="catalog-type-badge">${typeLabel}</span>` : ''}
      <button class="catalog-eye-btn${isVisible ? ' visible' : ''}" title="${eyeTitle}">
        ${isVisible
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
      }
      </button>
    `;

    // Update edit on name change
    const nameInput = item.querySelector('.catalog-name-input');
    nameInput.addEventListener('input', () => {
      AddonManager._catalogEdits[idx].name = nameInput.value;
    });

    // Toggle visibility
    const eyeBtn = item.querySelector('.catalog-eye-btn');
    eyeBtn.addEventListener('click', () => {
      AddonManager._catalogEdits[idx].visible = !AddonManager._catalogEdits[idx].visible;
      renderCatalogEditList();
    });

    // Catalog drag & drop
    item.addEventListener('dragstart', (e) => {
      dragSrcCatIdx = idx;
      item.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
      list.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
    });
    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      list.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      item.classList.add('drag-over');
    });
    item.addEventListener('drop', (e) => {
      e.preventDefault();
      item.classList.remove('drag-over');
      const toIdx = parseInt(item.dataset.idx, 10);
      if (dragSrcCatIdx !== null && dragSrcCatIdx !== toIdx) {
        const edits = [...AddonManager._catalogEdits];
        const [moved] = edits.splice(dragSrcCatIdx, 1);
        edits.splice(toIdx, 0, moved);
        AddonManager._catalogEdits = edits;
        renderCatalogEditList();
      }
      dragSrcCatIdx = null;
    });

    list.appendChild(item);
  });
}

// ==================== Addon Manager Event Setup ====================

async function loadAndRenderAddons() {
  const loading = $('addon-loading');
  if (loading) loading.classList.remove('hidden');
  try {
    await AddonManager.fetchAddons();
    renderAddonsList();
    updateAddonRestrictionUI();
  } catch (e) {
    showToast(e.message || AddonManager.t('addon_err_fetch'), 'error');
  } finally {
    if (loading) loading.classList.add('hidden');
  }
}

// ==================== Addon Update Checker UI ====================

/**
 * تنسيق وقت آخر فحص بشكل نسبي
 */
function formatLastCheckTime(timestamp) {
  if (!timestamp) return null;
  const lang = state.language || 'ar';
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (lang === 'ar') {
    if (mins < 1) return 'منذ لحظات';
    if (mins < 60) return `منذ ${mins} دقيقة`;
    if (hours < 24) return `منذ ${hours} ساعة`;
    return `منذ ${days} يوم`;
  } else {
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }
}

/**
 * رسم قائمة التحديثات داخل #addon-updates-list
 */
function renderAddonUpdates(updates) {
  const lang = state.language || 'ar';
  const t = (key) => I18N[lang][key] || key;
  const list = $('addon-updates-list');
  const noneEl = $('addon-updates-none');
  if (!list) return;

  list.innerHTML = '';

  if (!updates || updates.length === 0) {
    if (noneEl) {
      noneEl.style.display = 'flex';
      noneEl.classList.remove('hidden');
    }
    return;
  }

  if (noneEl) {
    noneEl.style.display = 'none';
    noneEl.classList.add('hidden');
  }

  updates.forEach((item) => {
    const row = document.createElement('div');
    row.style.cssText = `
      display: flex; align-items: center; gap: 10px;
      padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.05);
    `;

    // أيقونة الإضافة
    const iconHtml = item.logo
      ? `<img src="${item.logo}" alt="" style="width:28px;height:28px;border-radius:6px;object-fit:cover;flex-shrink:0;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
         <span style="display:none;width:28px;height:28px;border-radius:6px;background:rgba(139,92,246,0.15);align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">🧩</span>`
      : `<span style="display:flex;width:28px;height:28px;border-radius:6px;background:rgba(139,92,246,0.15);align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">🧩</span>`;

    // زر التحديث أو الفتح اليدوي
    let actionBtn;
    if (item.isComplex) {
      // إضافة معقدة → تحديث يدوي مخصص (نسخ ولصق الرابط)
      actionBtn = document.createElement('button');
      actionBtn.className = 'addon-action-btn install-btn';
      actionBtn.style.cssText = 'font-size:11px;padding:5px 10px;white-space:nowrap;flex-shrink:0;';
      actionBtn.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-inline-end:4px;"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>${t('addon_updates_add_btn')}`;
      actionBtn.title = t('addon_updates_complex_hint');
      
      actionBtn.addEventListener('click', () => {
        // استخراج رابط الإعدادات (في الغالب الرابط بدون manifest.json وأحياناً بمسار configure)
        const configUrl = item.transportUrl.replace(/\/manifest\.json$/, '/configure');
        
        row.style.flexDirection = 'column';
        row.style.alignItems = 'stretch';
        row.innerHTML = `
          <div style="font-size:12px;margin-bottom:8px;">
            <span style="color:var(--text-primary);">${t('addon_updates_paste_hint')}</span>
            <a href="${configUrl}" target="_blank" style="color:var(--accent-light);text-decoration:underline;margin-inline-start:4px;font-weight:600;">فتح صفحة إعداد ${escapeHTML(item.name)}</a>
          </div>
          <div style="display:flex;gap:8px;">
            <input type="url" class="complex-update-input text-input" placeholder="https://..." style="flex:1;min-width:0;padding:6px 10px;font-size:11px;border-radius:6px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#fff;">
            <button class="complex-update-save addon-action-btn install-btn" style="padding:6px 12px;font-size:11px;">${t('addon_updates_save_btn')}</button>
            <button class="complex-update-cancel addon-action-btn" style="padding:6px 12px;font-size:11px;background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.1);color:var(--text-secondary);">${t('addon_updates_cancel_btn')}</button>
          </div>
        `;
        
        const saveBtn = row.querySelector('.complex-update-save');
        const cancelBtn = row.querySelector('.complex-update-cancel');
        const inputEl = row.querySelector('.complex-update-input');

        saveBtn.addEventListener('click', () => handleManualComplexUpdate(item, row, inputEl.value.trim(), saveBtn));
        cancelBtn.addEventListener('click', () => {
          chrome.storage.local.get(['addonUpdates'], (data) => {
            renderAddonUpdates(data.addonUpdates);
          });
        });
      });
    } else {
      // إضافة بسيطة → تحديث مباشر
      actionBtn = document.createElement('button');
      actionBtn.className = 'addon-action-btn install-btn';
      actionBtn.style.cssText = 'font-size:11px;padding:5px 10px;white-space:nowrap;flex-shrink:0;';
      actionBtn.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-inline-end:4px;"><path d="M23 4v6h-6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/><path d="M1 20v-6h6"/></svg>${t('addon_updates_update_btn')}`;
      actionBtn.addEventListener('click', () => handleSingleAddonUpdate(item, row, actionBtn));
    }

    row.innerHTML = `
      ${iconHtml}
      <div style="flex:1;min-width:0;">
        <div style="font-size:13px;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHTML(item.name)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:2px;direction:ltr;text-align:start;">
          <span style="color:var(--text-muted);">v${escapeHTML(item.installedVersion)}</span>
          <span style="color:#8b5cf6;margin:0 4px;">→</span>
          <span style="color:#10b981;font-weight:600;">v${escapeHTML(item.latestVersion)}</span>
          ${item.isComplex ? `<span style="margin-right:6px;margin-left:6px;background:rgba(245,158,11,0.15);color:#f59e0b;padding:1px 5px;border-radius:4px;font-size:10px;">⚙️ ${t('addon_updates_complex_hint')}</span>` : ''}
        </div>
      </div>
    `;
    row.appendChild(actionBtn);
    list.appendChild(row);
  });
}

/**
 * تحديث إضافة بسيطة مباشرةً من الـ Popup
 */
async function handleSingleAddonUpdate(item, rowEl, btn) {
  const lang = state.language || 'ar';
  const t = (key) => I18N[lang][key] || key;

  btn.disabled = true;
  btn.innerHTML = '<span class="dot-loader" style="transform:scale(0.6);"></span>';

  try {
    const response = await new Promise((resolve) =>
      chrome.runtime.sendMessage({ type: 'UPDATE_SINGLE_ADDON', transportUrl: item.transportUrl }, resolve)
    );

    if (response?.success) {
      // نجح التحديث — احذف الصف بأنيميشن
      rowEl.style.transition = 'opacity 0.3s, transform 0.3s';
      rowEl.style.opacity = '0';
      rowEl.style.transform = 'translateX(10px)';
      setTimeout(() => {
        rowEl.remove();
        // إذا فرغت القائمة أظهر حالة "كل شيء محدّث"
        const list = $('addon-updates-list');
        const noneEl = $('addon-updates-none');
        if (list && list.children.length === 0 && noneEl) {
          noneEl.style.display = 'flex';
          noneEl.classList.remove('hidden');
        }
      }, 300);
      showToast(`${item.name}: ${t('addon_updates_update_ok')}`, 'success');

      // إشعار محقون في المتصفح (نفس نظام حفظ الفلم)
      injectPageToast(item.name, response.newVersion, lang);
    } else {
      throw new Error(response?.error || 'unknown');
    }
  } catch (err) {
    showToast(`${item.name}: ${t('addon_updates_update_err')}`, 'error');
    btn.disabled = false;
    btn.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 4v6h-6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/><path d="M1 20v-6h6"/></svg>${t('addon_updates_update_btn')}`;
  }
}

/**
 * تحديث إضافة معقدة بتوفير الرابط الجديد يدوياً
 */
async function handleManualComplexUpdate(item, rowEl, newUrl, btn) {
  const lang = state.language || 'ar';
  const t = (key) => I18N[lang][key] || key;

  if (!newUrl || !newUrl.startsWith('http')) {
    showToast(t('addon_updates_invalid_url'), 'error');
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<span class="dot-loader" style="transform:scale(0.6);"></span>';

  try {
    const response = await new Promise((resolve) =>
      chrome.runtime.sendMessage({ 
        type: 'UPDATE_COMPLEX_ADDON', 
        oldTransportUrl: item.transportUrl,
        newTransportUrl: newUrl 
      }, resolve)
    );

    if (response?.success) {
      rowEl.style.transition = 'opacity 0.3s, transform 0.3s';
      rowEl.style.opacity = '0';
      rowEl.style.transform = 'translateX(10px)';
      setTimeout(() => {
        rowEl.remove();
        const list = $('addon-updates-list');
        const noneEl = $('addon-updates-none');
        if (list && list.children.length === 0 && noneEl) {
          noneEl.style.display = 'flex';
          noneEl.classList.remove('hidden');
        }
      }, 300);
      showToast(`${item.name}: ${t('addon_updates_update_ok')}`, 'success');
      injectPageToast(item.name, response.newVersion, lang);
    } else {
      throw new Error(response?.error || 'unknown');
    }
  } catch (err) {
    showToast(`${item.name}: ${t('addon_updates_invalid_url')}`, 'error');
    btn.disabled = false;
    btn.textContent = t('addon_updates_save_btn');
  }
}

/**
 * حقن إشعار Toast في الصفحة الحالية (نفس نظام حفظ الفلم)
 */
function injectPageToast(addonName, newVersion, lang) {
  try {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]?.id) return;
      const msg = lang === 'ar'
        ? `تم تحديث ${addonName} إلى v${newVersion} ✓`
        : `${addonName} updated to v${newVersion} ✓`;
      chrome.tabs.sendMessage(tabs[0].id, {
        type: 'SHOW_TOAST',
        message: msg,
        toastType: 'success'
      }).catch(() => {}); // نتجاهل الخطأ إذا الصفحة لا تقبل الرسائل
    });
  } catch { /* تجاهل */ }
}

/**
 * تهيئة واجهة فحص التحديثات وربط الأحداث
 * (يستخدم فلاغ _updatesListenerBound لمنع تكرار التسجيل)
 */
function initAddonUpdatesUI() {
  const lang = state.language || 'ar';
  const t = (key) => I18N[lang][key] || key;

  const checkBtn = $('addon-check-updates-btn');
  const spinner = $('addon-updates-spinner');
  const lastCheckEl = $('addon-updates-last-check');

  // تحميل النتائج المحفوظة مسبقاً من storage (دائماً)
  chrome.storage.local.get(['addonUpdates', 'addonUpdatesCheckedAt'], ({ addonUpdates, addonUpdatesCheckedAt }) => {
    if (addonUpdatesCheckedAt) {
      const timeStr = formatLastCheckTime(addonUpdatesCheckedAt);
      if (lastCheckEl && timeStr) {
        lastCheckEl.textContent = `${t('addon_updates_last_check')} ${timeStr}`;
        lastCheckEl.style.display = 'block';
      }
    } else {
      if (lastCheckEl) {
        lastCheckEl.textContent = t('addon_updates_last_check_never');
        lastCheckEl.style.display = 'block';
      }
    }

    if (addonUpdates && addonUpdates.length >= 0) {
      renderAddonUpdates(addonUpdates);
    }
  });

  // ربط زر "فحص الآن" مرة واحدة فقط باستخدام فلاغ
  if (checkBtn && !checkBtn._updatesListenerBound) {
    checkBtn._updatesListenerBound = true;

    checkBtn.addEventListener('click', async () => {
      if (checkBtn.disabled) return;

      checkBtn.disabled = true;
      if (spinner) { spinner.classList.remove('hidden'); }

      // أنيميشن تدوير أيقونة الفحص
      const icon = $('addon-check-updates-icon');
      if (icon) icon.style.animation = 'spin 1s linear infinite';

      // مسح القائمة القديمة
      const list = $('addon-updates-list');
      const noneEl = $('addon-updates-none');
      if (list) list.innerHTML = '';
      if (noneEl) { noneEl.style.display = 'none'; noneEl.classList.add('hidden'); }

      try {
        const response = await new Promise((resolve) =>
          chrome.runtime.sendMessage({ type: 'CHECK_ADDON_UPDATES' }, resolve)
        );

        if (response?.success) {
          const updates = response.updates || [];
          renderAddonUpdates(updates);

          // تحديث نص آخر فحص
          if (lastCheckEl) {
            const currentLang = state.language || 'ar';
            const tNow = (key) => I18N[currentLang][key] || key;
            lastCheckEl.textContent = `${tNow('addon_updates_last_check')} ${formatLastCheckTime(Date.now())}`;
            lastCheckEl.style.display = 'block';
          }

          // إشعار Toast إذا وُجدت تحديثات
          if (updates.length > 0) {
            const currentLang = state.language || 'ar';
            const tNow = (key) => I18N[currentLang][key] || key;
            showToast(`${updates.length} ${tNow('addon_updates_found')}`, 'info');
          }
        } else {
          const currentLang = state.language || 'ar';
          showToast(I18N[currentLang]['addon_updates_error'] || 'Check failed', 'error');
        }
      } catch (err) {
        const currentLang = state.language || 'ar';
        showToast(I18N[currentLang]['addon_updates_error'] || 'Check failed', 'error');
      } finally {
        checkBtn.disabled = false;
        if (spinner) { spinner.classList.add('hidden'); }
        if (icon) icon.style.animation = '';
      }
    });
  }
}

function setupAddonManagerListeners() {
  // Always reload addons fresh when tab is clicked
  const addonsTabBtn = document.querySelector('[data-settings-tab="addons"]');
  if (addonsTabBtn) {
    addonsTabBtn.addEventListener('click', () => {
      loadAndRenderAddons();
      initAddonUpdatesUI();
    });
  }

  // تهيئة أولية لواجهة التحديثات عند بدء التشغيل
  initAddonUpdatesUI();

  // Refresh button — force re-fetch from server
  const refreshBtn = $('addon-refresh-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      refreshBtn.disabled = true;
      refreshBtn.classList.add('rotating');
      try {
        await loadAndRenderAddons();
        showToast(state.language === 'ar' ? 'تم تحديث الإضافات' : 'Addons refreshed', 'success');
      } catch (e) {
        showToast(e.message, 'error');
      } finally {
        refreshBtn.disabled = false;
        refreshBtn.classList.remove('rotating');
      }
    });
  }

  // Bind settings checkboxes
  const disableWarningCb = $('addon-disable-warning-checkbox');
  if (disableWarningCb) {
    disableWarningCb.checked = state.disableAddonWarning;
    disableWarningCb.addEventListener('change', (e) => {
      state.disableAddonWarning = e.target.checked;
      chrome.storage.local.set({ disableAddonWarning: state.disableAddonWarning });
    });
  }

  const disableProtectedCb = $('addon-disable-protected-warning-checkbox');
  if (disableProtectedCb) {
    disableProtectedCb.checked = state.disableProtectedWarning;
    disableProtectedCb.addEventListener('change', (e) => {
      state.disableProtectedWarning = e.target.checked;
      chrome.storage.local.set({ disableProtectedWarning: state.disableProtectedWarning });
    });
  }

  const autoSyncCb = $('addon-auto-sync-checkbox');
  if (autoSyncCb) {
    autoSyncCb.checked = state.autoSyncAddons;
    autoSyncCb.addEventListener('change', (e) => {
      state.autoSyncAddons = e.target.checked;
      chrome.storage.local.set({ autoSyncAddons: state.autoSyncAddons });
    });
  }

  // Backup button
  const backupBtn = $('addon-backup-btn');
  if (backupBtn) {
    backupBtn.addEventListener('click', async () => {
      backupBtn.disabled = true;
      try {
        await AddonManager.backup();
        showToast(state.language === 'ar' ? 'تم تصدير النسخة الاحتياطية' : 'Backup exported', 'success');
      } catch (e) {
        showToast(e.message, 'error');
      } finally {
        backupBtn.disabled = false;
      }
    });
  }

  // Restore from file
  const restoreInput = $('addon-restore-input');
  if (restoreInput) {
    restoreInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      // Prompt backup before restore
      await AddonManager.showBackupPrompt();
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const addons = parsed.addons || parsed;
        if (!Array.isArray(addons)) throw new Error(state.language === 'ar' ? 'ملف غير صالح' : 'Invalid file');
        await AddonManager.restore(addons);
        renderAddonsList();
        if (state.autoSyncAddons) {
          $('addon-sync-btn').click();
        }
        showToast(AddonManager.t('addon_restore_ok'), 'success');
      } catch (e) {
        showToast(e.message || AddonManager.t('addon_err_save'), 'error');
      }
      restoreInput.value = '';
    });
  }

  // Install addon
  const installBtn = $('addon-install-btn');
  const installUrl = $('addon-install-url');
  const installStatus = $('addon-install-status');
  if (installBtn && installUrl) {
    installBtn.addEventListener('click', async () => {
      const url = installUrl.value.trim();
      if (!url) {
        if (installStatus) {
          installStatus.textContent = AddonManager.t('addon_err_no_url');
          installStatus.className = 'addon-status-msg error';
          installStatus.classList.remove('hidden');
        }
        return;
      }
      // Prompt backup
      await AddonManager.showBackupPrompt();
      installBtn.disabled = true;
      if (installStatus) installStatus.classList.add('hidden');
      try {
        const manifest = await AddonManager.installAddon(url);
        installUrl.value = '';
        renderAddonsList();
        if (state.autoSyncAddons) {
          $('addon-sync-btn').click();
        }
        if (installStatus) {
          installStatus.textContent = AddonManager.t('addon_install_ok');
          installStatus.className = 'addon-status-msg success';
          installStatus.classList.remove('hidden');
        }
        showToast(AddonManager.t('addon_install_ok'), 'success');
      } catch (e) {
        if (installStatus) {
          installStatus.textContent = e.message;
          installStatus.className = 'addon-status-msg error';
          installStatus.classList.remove('hidden');
        }
        showToast(e.message, 'error');
      } finally {
        installBtn.disabled = false;
      }
    });
  }

  // Sync button
  const syncBtn = $('addon-sync-btn');
  if (syncBtn) {
    syncBtn.addEventListener('click', async () => {
      if (!AddonManager._hasChanges) {
        showToast(state.language === 'ar' ? 'لا يوجد تغييرات للمزامنة' : 'No changes to sync', 'info');
        return;
      }
      syncBtn.classList.add('rotating');
      syncBtn.disabled = true;
      try {
        await AddonManager.sync();
        showToast(AddonManager.t('addon_sync_ok'), 'success');
      } catch (e) {
        showToast(e.message || AddonManager.t('addon_err_save'), 'error');
      } finally {
        syncBtn.classList.remove('rotating');
        syncBtn.disabled = false;
      }
    });
  }

  // Catalog Edit Modal — close
  const closeCatalogModal = () => {
    const modal = $('catalog-edit-modal');
    if (modal) modal.classList.add('hidden');
    AddonManager._editingAddonIdx = -1;
    AddonManager._catalogEdits = [];
  };
  const closeBtn1 = $('close-catalog-modal');
  const closeBtn2 = $('close-catalog-modal-2');
  if (closeBtn1) closeBtn1.addEventListener('click', closeCatalogModal);
  if (closeBtn2) closeBtn2.addEventListener('click', closeCatalogModal);

  // Catalog Edit Modal — save
  const saveCatalogBtn = $('save-catalog-btn');
  if (saveCatalogBtn) {
    saveCatalogBtn.addEventListener('click', async () => {
      // Auto silent backup before saving catalog changes
      await AddonManager.silentBackup();
      const idx = AddonManager._editingAddonIdx;
      if (idx === -1) return;
      try {
        AddonManager.saveCatalogEdits(idx, AddonManager._catalogEdits);
        closeCatalogModal();
        renderAddonsList();
        if (state.autoSyncAddons) {
          $('addon-sync-btn').click();
        }
        showToast(AddonManager.t('addon_catalog_save_ok'), 'success');
      } catch (e) {
        showToast(e.message || AddonManager.t('addon_err_save'), 'error');
      }
    });
  }

  // ==================== Stremio Web Enhancer Settings ====================

  // تحميل القيم المحفوظة
  chrome.storage.local.get([
    'ratingsEnabled', 'popupRatingsEnabled', 'ratingsSource',
    'mdblistApiKey', 'publicmetadbApiKey',
    'webCustomFont', 'webCustomFontFile', 'webCustomFontName', 'webAccentColor',
    'webOledEnabled',
    'ratingPreferences'
  ], (saved) => {
    const el = (id) => document.getElementById(id);

    if (el('setting-ratings-enabled'))
      el('setting-ratings-enabled').checked = saved.ratingsEnabled !== false;

    if (el('setting-popup-ratings-enabled'))
      el('setting-popup-ratings-enabled').checked = saved.popupRatingsEnabled !== false;

    if (el('setting-ratings-source') && saved.ratingsSource) {
      el('setting-ratings-source').value = saved.ratingsSource;
      toggleApiKeyCards(saved.ratingsSource);
    }

    if (el('setting-mdblist-key') && saved.mdblistApiKey)
      el('setting-mdblist-key').value = saved.mdblistApiKey;

    if (el('setting-publicmetadb-key') && saved.publicmetadbApiKey)
      el('setting-publicmetadb-key').value = saved.publicmetadbApiKey;

    if (el('setting-web-font') && saved.webCustomFont) {
      el('setting-web-font').value = saved.webCustomFont;
      if (saved.webCustomFont === 'custom' && saved.webCustomFontName) {
        const displayEl = el('custom-font-name-display');
        const textEl = el('custom-font-name-text');
        const changeBtnEl = el('custom-font-change-btn');
        if (displayEl && textEl && changeBtnEl) {
          const t = I18N[state.language || 'ar'];
          textEl.textContent = (t.font_current || "الخط الحالي: ") + saved.webCustomFontName;
          changeBtnEl.textContent = t.font_change || "(تغيير)";
          displayEl.style.display = 'block';
        }
      }
    }

    if (el('setting-web-accent') && saved.webAccentColor) {
      el('setting-web-accent').value = saved.webAccentColor;
      if (el('setting-web-accent-text')) el('setting-web-accent-text').value = saved.webAccentColor.toUpperCase();
      document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.classList.toggle('active', swatch.dataset.color.toLowerCase() === saved.webAccentColor.toLowerCase());
      });
    }

    if (el('setting-web-oled'))
      el('setting-web-oled').checked = saved.webOledEnabled === true;

    // استعادة تفضيلات المنصات
    const defaultPrefs = { imdb: true, rt: true, rtaud: true, metacritic: true, mcuser: true, letterboxd: true, tmdb: true, trakt: true, ebert: true };
    const prefs = saved.ratingPreferences || defaultPrefs;
    const prefKeys = ['imdb', 'rt', 'rtaud', 'metacritic', 'mcuser', 'letterboxd', 'tmdb', 'trakt', 'ebert'];
    prefKeys.forEach(key => {
      const checkbox = el(`pref-${key}`);
      if (checkbox) checkbox.checked = prefs[key] !== false;
    });
  });

  // تفعيل/إيقاف التقييمات في صفحة Stremio Web
  const ratingsEnabledEl = $('setting-ratings-enabled');
  if (ratingsEnabledEl) {
    ratingsEnabledEl.addEventListener('change', (e) => {
      chrome.storage.local.set({ ratingsEnabled: e.target.checked });
    });
  }

  // تفعيل/إيقاف التقييمات بداخل الإضافة (popup)
  const popupRatingsEnabledEl = $('setting-popup-ratings-enabled');
  if (popupRatingsEnabledEl) {
    popupRatingsEnabledEl.addEventListener('change', (e) => {
      chrome.storage.local.set({ popupRatingsEnabled: e.target.checked });
    });
  }

  // تغيير المصدر
  const ratingsSourceEl = $('setting-ratings-source');
  if (ratingsSourceEl) {
    ratingsSourceEl.addEventListener('change', (e) => {
      const source = e.target.value;
      chrome.storage.local.set({ ratingsSource: source });
      toggleApiKeyCards(source);
    });
  }

  // MDBList Key
  const mdblistKeyEl = $('setting-mdblist-key');
  if (mdblistKeyEl) {
    let saveTimer;
    mdblistKeyEl.addEventListener('input', (e) => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        chrome.storage.local.set({ mdblistApiKey: e.target.value.trim() });
      }, 800); // debounce
    });
  }

  // PublicMetaDB Key
  const pubmetaKeyEl = $('setting-publicmetadb-key');
  if (pubmetaKeyEl) {
    let saveTimer;
    pubmetaKeyEl.addEventListener('input', (e) => {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        chrome.storage.local.set({ publicmetadbApiKey: e.target.value.trim() });
      }, 800);
    });
  }

  // زر اختبار MDBList
  const testMdblistBtn = $('sh-test-mdblist');
  if (testMdblistBtn) {
    testMdblistBtn.addEventListener('click', () => {
      const key = $('setting-mdblist-key')?.value?.trim();
      testApiKey('mdblist', key);
    });
  }

  // زر اختبار PublicMetaDB
  const testPubmetaBtn = $('sh-test-publicmetadb');
  if (testPubmetaBtn) {
    testPubmetaBtn.addEventListener('click', () => {
      const key = $('setting-publicmetadb-key')?.value?.trim();
      testApiKey('publicmetadb', key);
    });
  }

  // مستمعات تفضيلات المنصات
  const prefKeysList = ['imdb', 'rt', 'rtaud', 'metacritic', 'mcuser', 'letterboxd', 'tmdb', 'trakt', 'ebert'];
  prefKeysList.forEach(key => {
    const el = $(`pref-${key}`);
    if (el) {
      el.addEventListener('change', () => {
        chrome.storage.local.get('ratingPreferences', (data) => {
          const prefs = data.ratingPreferences || { imdb: true, rt: true, rtaud: true, metacritic: true, mcuser: true, letterboxd: true, tmdb: true, trakt: true, ebert: true };
          prefs[key] = el.checked;
          chrome.storage.local.set({ ratingPreferences: prefs });
        });
      });
    }
  });

  // اختيار الخط
  const webFontEl = $('setting-web-font');
  const customFontInput = $('custom-font-input');
  const customFontDisplay = $('custom-font-name-display');
  const customFontText = $('custom-font-name-text');
  const customFontChangeBtn = $('custom-font-change-btn');

  function handleCustomFontUpload() {
    const isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
    const isFullTab = window.location.search.includes('settingsTab=');
    if (isFirefox && !isFullTab) {
      const t = I18N[state.language || 'ar'];
      alert(t.firefox_popup_warning || 'في متصفح فايرفوكس، سيتم فتح الإعدادات في علامة تبويب جديدة لاختيار الملف لكي لا تُغلق النافذة.');
      chrome.tabs.create({ url: chrome.runtime.getURL('popup/popup.html?settingsTab=webenhancer') });
      if (webFontEl) webFontEl.value = '';
      return;
    }
    if (customFontInput) customFontInput.click();
  }

  if (webFontEl) {
    webFontEl.addEventListener('change', (e) => {
      const font = e.target.value;
      if (font === 'custom') {
        handleCustomFontUpload();
      } else {
        if (customFontDisplay) customFontDisplay.style.display = 'none';
        chrome.storage.local.set({ webCustomFont: font });
        broadcastStyleUpdate({ font });
      }
    });
  }

  if (customFontChangeBtn) {
    customFontChangeBtn.addEventListener('click', handleCustomFontUpload);
  }

  if (customFontInput) {
    customFontInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      const t = I18N[state.language || 'ar'];

      if (!file) {
        // إذا ألغى المستخدم اختيار الملف، نعود للخط الافتراضي
        webFontEl.value = '';
        chrome.storage.local.set({ webCustomFont: '' });
        broadcastStyleUpdate({ font: '' });
        return;
      }

      // التحقق من الحجم (الحد الأقصى 5 ميجابايت)
      if (file.size > 5 * 1024 * 1024) {
        alert(t.font_size_error || 'حجم الخط كبير جداً! الحد الأقصى المسموح به هو 5 ميجابايت.');
        webFontEl.value = '';
        e.target.value = ''; // Reset input
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Font = event.target.result;
        chrome.storage.local.set({ 
          webCustomFont: 'custom',
          webCustomFontFile: base64Font,
          webCustomFontName: file.name
        }, () => {
          if (chrome.runtime.lastError) {
            alert(t.font_size_error || 'فشل في حفظ الخط! يبدو أن حجم الخط كبير جداً ويتجاوز سعة التخزين المسموحة في المتصفح. يرجى اختيار خط بحجم أصغر.');
            webFontEl.value = '';
            return;
          }
          if (customFontDisplay && customFontText && customFontChangeBtn) {
            customFontText.textContent = (t.font_current || "الخط الحالي: ") + file.name;
            customFontChangeBtn.textContent = t.font_change || "(تغيير)";
            customFontDisplay.style.display = 'block';
          }
          broadcastStyleUpdate({ font: 'custom' });
        });
      };
      reader.onerror = () => {
        alert('فشل في قراءة ملف الخط!');
        webFontEl.value = '';
      };
      reader.readAsDataURL(file);
    });
  }

  // تفعيل OLED
  const webOledEl = $('setting-web-oled');
  if (webOledEl) {
    webOledEl.addEventListener('change', (e) => {
      const isOled = e.target.checked;
      chrome.storage.local.set({ webOledEnabled: isOled });
      broadcastStyleUpdate({ oled: isOled });
    });
  }

  // اللون المميز
  const webAccentEl = $('setting-web-accent');
  const webAccentText = $('setting-web-accent-text');
  const colorSwatches = document.querySelectorAll('.color-swatch');

  function updateAccentColor(color) {
    if (!color || !/^#[0-9A-Fa-f]{6}$/i.test(color)) return;
    
    // Update inputs
    if (webAccentEl) webAccentEl.value = color;
    if (webAccentText) webAccentText.value = color.toUpperCase();
    
    // Update swatches
    colorSwatches.forEach(swatch => {
      swatch.classList.toggle('active', swatch.dataset.color.toLowerCase() === color.toLowerCase());
    });

    // Save & Broadcast
    chrome.storage.local.set({ webAccentColor: color });
    broadcastStyleUpdate({ accentColor: color });
  }

  if (webAccentEl) {
    webAccentEl.addEventListener('input', (e) => {
      updateAccentColor(e.target.value);
    });
  }
  
  if (webAccentText) {
    webAccentText.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (val.length === 7 && val.startsWith('#')) {
        updateAccentColor(val);
      }
    });
  }

  colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      updateAccentColor(swatch.dataset.color);
    });
  });

  // إعادة تعيين اللون
  const resetAccentBtn = $('sh-reset-accent');
  if (resetAccentBtn) {
    resetAccentBtn.addEventListener('click', () => {
      chrome.storage.local.remove('webAccentColor');
      updateAccentColor('#7b5ea7');
      broadcastStyleUpdate({ accentColor: '' });
    });
  }
}

// ==================== Web Enhancer Helper Functions ====================

function toggleApiKeyCards(source) {
  const mdbCard     = document.getElementById('sh-mdblist-card');
  const pubmetaCard = document.getElementById('sh-publicmetadb-card');
  if (mdbCard)     mdbCard.classList.toggle('hidden',    source !== 'mdblist');
  if (pubmetaCard) pubmetaCard.classList.toggle('hidden', source !== 'publicmetadb');
}

function testApiKey(source, key) {
  const resultEl = document.getElementById('sh-api-test-result');
  const lang = typeof state !== 'undefined' && state.language ? state.language : 'ar';
  const t = I18N[lang] || I18N.ar;

  if (!key) {
    if (resultEl) {
      resultEl.style.display    = 'block';
      resultEl.style.background = 'rgba(239,68,68,0.15)';
      resultEl.style.color      = '#f87171';
      resultEl.textContent      = t.api_test_empty || 'أدخل المفتاح أولاً';
      setTimeout(() => resultEl.style.display = 'none', 3000);
    }
    return;
  }

  const btn = source === 'mdblist'
    ? document.getElementById('sh-test-mdblist')
    : document.getElementById('sh-test-publicmetadb');
  if (btn) { btn.textContent = t.api_testing || '...'; btn.disabled = true; }

  chrome.runtime.sendMessage({ type: 'TEST_RATINGS_API', source, apiKey: key }, (res) => {
    if (btn) { btn.textContent = t.test_api_btn || 'اختبار'; btn.disabled = false; }
    if (!resultEl) return;
    resultEl.style.display = 'block';
    if (res?.ok) {
      resultEl.style.background = 'rgba(16,185,129,0.15)';
      resultEl.style.color      = '#34d399';
      resultEl.textContent      = t.api_test_success ? t.api_test_success.replace('{count}', res.count) : `✓ يعمل — ${res.count} مصادر تقييم`;
    } else {
      resultEl.style.background = 'rgba(239,68,68,0.15)';
      resultEl.style.color      = '#f87171';
      resultEl.textContent      = t.api_test_error ? t.api_test_error.replace('{error}', res?.error || (t.api_test_no_resp || 'لا يوجد رد')) : `✗ خطأ: ${res?.error || 'لا يوجد رد'}`;
    }
    setTimeout(() => resultEl.style.display = 'none', 5000);
  });
}

function broadcastStyleUpdate(payload) {
  // إرسال التحديث لكل تبويبات Stremio Web المفتوحة
  chrome.tabs.query({ url: '*://web.stremio.com/*' }, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, {
        type: 'UPDATE_WEB_STYLE',
        ...payload
      }).catch(() => { /* التبويب ربما لم يُحمَّل الـ content script بعد */ });
    });
  });
}

function fetchAndRenderPopupRatings(item) {
  const ratingEl = document.getElementById('detail-rating');
  if (!ratingEl) return;
  
  ratingEl.textContent = item.imdbRating ? `⭐ ${item.imdbRating}` : '';
  
  chrome.storage.local.get(['popupRatingsEnabled', 'ratingPreferences'], (data) => {
    if (data.popupRatingsEnabled === false) return;
    
    const imdbId = item._id || item.imdb_id || item.id;
    if (!imdbId) return;

    ratingEl.innerHTML = item.imdbRating 
      ? `⭐ ${item.imdbRating} <span style="font-size:10px;opacity:0.6;margin-inline-start:5px;">جارٍ الجلب...</span>` 
      : '<span style="font-size:10px;opacity:0.6;">جارٍ جلب التقييمات...</span>';

    chrome.runtime.sendMessage({ type: 'FETCH_RATINGS', imdbId: imdbId, mediaType: item.type }, (response) => {
      if (chrome.runtime.lastError || !response || !response.ratings) {
        ratingEl.textContent = item.imdbRating ? `⭐ ${item.imdbRating}` : '';
        return;
      }
      
      const ratingsArray = response.ratings.ratings || [];
      const prefs = data.ratingPreferences || { imdb: true, rt: true, rtaud: true, metacritic: true, mcuser: true, letterboxd: true, tmdb: true, trakt: true, ebert: true };
      
      let filtered = ratingsArray.filter(r => {
        if (r.source === 'IMDb' && prefs.imdb === false) return false;
        if (r.source === 'RT' && prefs.rt === false) return false;
        if (r.source === 'RT Aud' && prefs.rtaud === false) return false;
        if (r.source === 'Metacritic' && prefs.metacritic === false) return false;
        if (r.source === 'MC User' && prefs.mcuser === false) return false;
        if (r.source === 'Letterboxd' && prefs.letterboxd === false) return false;
        if (r.source === 'TMDB' && prefs.tmdb === false) return false;
        if (r.source === 'Trakt' && prefs.trakt === false) return false;
        if (r.source === 'Ebert' && prefs.ebert === false) return false;
        return true;
      });

      if (item.type === 'series') {
        filtered = filtered.filter(r => r.source !== 'Letterboxd');
      }

      if (filtered.length === 0) {
        ratingEl.textContent = item.imdbRating ? `⭐ ${item.imdbRating}` : '';
        return;
      }

      const SVG_MAP = {
        'IMDb': '<svg viewBox="0 0 512 512" height="13" width="13"><rect width="512" height="512" rx="15%" fill="#f5c518"/><path d="M104 328V184H64v144zM189 184l-9 67-5-36-5-31h-50v144h34v-95l14 95h25l13-97v97h34V184zM256 328V184h62c15 0 26 11 26 25v94c0 14-11 25-26 25zm47-118l-9-1v94c5 0 9-1 10-3 2-2 2-8 2-18v-56-12l-3-4zM419 220h3c14 0 26 11 26 25v58c0 14-12 25-26 25h-3c-8 0-16-4-21-11l-2 9h-36V184h38v46c5-6 13-10 21-10zm-8 70v-34l-1-11c-1-2-4-3-6-3s-5 1-6 3v57c1 2 4 3 6 3s6-1 6-3l1-12z" fill="#000000"/></svg>',
        'RT': '<svg viewBox="0 0 24 24" width="13" height="13" fill="#fa320a"><path d="M5.866 0L4.335 1.262l2.082 1.8c-2.629-.989-4.842 1.4-5.012 2.338 1.384-.323 2.24-.422 3.344-.335-7.042 4.634-4.978 13.148-1.434 16.094 5.784 4.612 13.77 3.202 17.91-1.316C27.26 13.363 22.993.65 10.86 2.766c.107-1.17.633-1.503 1.243-1.602-.89-1.493-3.67-.734-4.556 1.374C7.52 2.602 5.866 0 5.866 0zM4.422 7.217H6.9c2.673 0 2.898.012 3.55.202 1.06.307 1.868.973 2.313 1.904.05.106.092.206.13.305l7.623.008.027 2.912-2.745-.024v7.549l-2.982-.016v-7.522l-2.127.016a2.92 2.92 0 0 1-1.056 1.134c-.287.176-.3.19-.254.264.127.2 2.125 3.642 2.125 3.659l-3.39.019-2.013-3.376c-.034-.047-.122-.068-.344-.084l-.297-.02.037 3.48-3.075-.038zm3.016 2.288l.024.338c.014.186.024.729.024 1.206v.867l.582-.025c.32-.013.695-.049.833-.078.694-.146 1.048-.478 1.087-1.018.027-.378-.063-.636-.303-.87-.318-.309-.761-.416-1.733-.418Z"/></svg>',
        'Trakt': '<svg viewBox="0 0 24 24" width="13" height="13" fill="#ed1c24"><path d="m15.082 15.107-.73-.73 9.578-9.583a4.499 4.499 0 0 0-.115-.575L13.662 14.382l1.08 1.08-.73.73-1.81-1.81L23.422 3.144c-.075-.15-.155-.3-.25-.44L11.508 14.377l2.154 2.155-.73.73-7.193-7.199.73-.73 4.309 4.31L22.546 1.86A5.618 5.618 0 0 0 18.362 0H5.635A5.637 5.637 0 0 0 0 5.634V18.37A5.632 5.632 0 0 0 5.635 24h12.732C21.477 24 24 21.48 24 18.37V6.19l-8.913 8.918zm-4.314-2.155L6.814 8.988l.73-.73 3.954 3.96zm1.075-1.084-3.954-3.96.73-.73 3.959 3.96zm9.853 5.688a4.141 4.141 0 0 1-4.14 4.14H6.438a4.144 4.144 0 0 1-4.139-4.14V6.438A4.141 4.141 0 0 1 6.44 2.3h10.387v1.04H6.438c-1.71 0-3.099 1.39-3.099 3.1V17.55c0 1.71 1.39 3.105 3.1 3.105h11.117c1.71 0 3.1-1.395 3.1-3.105v-1.754h1.04v1.754z"/></svg>',
        'Letterboxd': '<svg viewBox="0 0 24 24" width="13" height="13" fill="#00e054"><path d="M8.224 14.352a4.447 4.447 0 0 1-3.775 2.092C1.992 16.444 0 14.454 0 12s1.992-4.444 4.45-4.444c1.592 0 2.988.836 3.774 2.092-.427.682-.673 1.488-.673 2.352s.246 1.67.673 2.352zM15.101 12c0-.864.247-1.67.674-2.352-.786-1.256-2.183-2.092-3.775-2.092s-2.989.836-3.775 2.092c.427.682.674 1.488.674 2.352s-.247 1.67-.674 2.352c.786 1.256 2.183 2.092 3.775 2.092s2.989-.836 3.775-2.092A4.42 4.42 0 0 1 15.1 12zm4.45-4.444a4.447 4.447 0 0 0-3.775 2.092c.427.682.673 1.488.673 2.352s-.246 1.67-.673 2.352a4.447 4.447 0 0 0 3.775 2.092C22.008 16.444 24 14.454 24 12s-1.992-4.444-4.45-4.444z"/></svg>',
        'TMDB': '<svg viewBox="0 0 38 14" height="13" width="35"><text x="0" y="11" font-family="-apple-system, system-ui, sans-serif" font-weight="900" font-size="12" fill="#01b4e4">TMDB</text></svg>',
        'Metacritic': '<svg viewBox="0 0 24 24" width="13" height="13" fill="#ffcc33"><path d="M11.99 0A12 12 0 1 0 24 12v-.014A12 12 0 0 0 11.99 0Zm-.055 2.564a9.399 9.399 0 0 1 9.407 9.389v.01a9.399 9.399 0 1 1-9.408-9.399Zm-1.61 17.198 2.046-2.046-3.94-3.94c-.165-.166-.345-.373-.442-.608-.221-.47-.318-1.203.221-1.742.664-.664 1.548-.387 2.406.47l3.788 3.788 2.046-2.046-3.954-3.954a2.48 2.48 0 0 1-.456-.622c-.263-.539-.25-1.216.235-1.7.677-.678 1.562-.429 2.544.553l3.677 3.677 2.046-2.046-3.982-3.982c-2.018-2.018-3.912-1.949-5.212-.65-.498.499-.802 1.024-.954 1.618a4.026 4.026 0 0 0-.055 1.686l-.027.028c-.996-.414-2.13-.166-3 .705-1.162 1.161-1.12 2.392-.982 3.11l-.042.043-1.009-.816-1.77 1.77a64.1 64.1 0 0 1 2.213 2.1z"/></svg>',
        'MC User': '<svg viewBox="0 0 24 24" width="13" height="13" fill="#ffcc33"><path d="M11.99 0A12 12 0 1 0 24 12v-.014A12 12 0 0 0 11.99 0Zm-.055 2.564a9.399 9.399 0 0 1 9.407 9.389v.01a9.399 9.399 0 1 1-9.408-9.399Zm-1.61 17.198 2.046-2.046-3.94-3.94c-.165-.166-.345-.373-.442-.608-.221-.47-.318-1.203.221-1.742.664-.664 1.548-.387 2.406.47l3.788 3.788 2.046-2.046-3.954-3.954a2.48 2.48 0 0 1-.456-.622c-.263-.539-.25-1.216.235-1.7.677-.678 1.562-.429 2.544.553l3.677 3.677 2.046-2.046-3.982-3.982c-2.018-2.018-3.912-1.949-5.212-.65-.498.499-.802 1.024-.954 1.618a4.026 4.026 0 0 0-.055 1.686l-.027.028c-.996-.414-2.13-.166-3 .705-1.162 1.161-1.12 2.392-.982 3.11l-.042.043-1.009-.816-1.77 1.77a64.1 64.1 0 0 1 2.213 2.1z"/></svg>',
        'Ebert': '<svg viewBox="0 0 24 24" height="13" width="13" fill="#ffffff"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>'
      };

      const chips = filtered.map(r => {
        const pct = r.max === 10 ? r.score * 10 : r.max === 5 ? r.score * 20 : r.score;
        const color = pct >= 70 ? '#34d399' : pct >= 50 ? '#fbbf24' : '#f87171';
        const display = r.max === 5 ? `${r.score}/5` : r.max === 10 ? `${r.score}/10` : `${r.score}%`;
        let scoreText = display;
        if (r.source === 'MC User' || r.source === 'RT Aud') {
          const label = r.source === 'MC User' ? 'User' : 'Aud';
          scoreText += `<span style="font-size:9px; opacity:0.65; margin-inline-start:3px; font-weight:500; text-transform:uppercase;">${label}</span>`;
        }
        const iconContent = SVG_MAP[r.source] || r.icon;
        return `
          <span class="popup-rating-chip" title="${r.source}: ${display}" style="display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:20px;padding:3px 10px;font-size:12px;cursor:default;direction:ltr;">
            <span class="icon" style="display:flex;align-items:center;height:14px;">${iconContent}</span>
            <span class="score" style="color:${color};font-weight:700;letter-spacing:0.3px;">${scoreText}</span>
          </span>
        `;
      }).join('');

      ratingEl.innerHTML = chips;
      ratingEl.style.display = 'inline-flex';
      ratingEl.style.alignItems = 'center';
      ratingEl.style.gap = '6px';
      ratingEl.style.flexWrap = 'wrap';
      ratingEl.style.background = 'transparent';
      ratingEl.style.border = 'none';
      ratingEl.style.padding = '0';
    });
  });
}


// ==================== Extension Settings Backup & Restore ====================
const EXTENSION_SETTINGS_ALLOWLIST = [
  'language',
  'autoSave',
  'showLibrarySort',
  'librarySort',
  'libraryFilter',
  'libraryGenre',
  'libraryYear',
  'popupSize',
  'theme',
  'cardAnimation',
  'detailMode',
  'openMethod',
  'metaAddon',
  'sitesEnabled',
  'siteActions',
  'webSwitcher',
  'toastEnabled',
  'toastPosition',
  'disableAddonWarning',
  'disableProtectedWarning',
  'autoSyncAddons',
  'ratingsEnabled',
  'popupRatingsEnabled',
  'ratingsSource',
  'mdblistApiKey',
  'publicmetadbApiKey',
  'tmdbApiKey',
  'upcomingSource',
  'tmdbCalendarPrefs',
  'preferTmdbArabicDesc',
  'ratingPreferences',
  'webCustomFont',
  'webCustomFontFile',
  'webCustomFontName',
  'webOledEnabled',
  'webAccentColor'
];

async function exportExtensionSettings() {
  const t = I18N[state.language || 'ar'] || I18N.ar;
  try {
    const stored = await chrome.storage.local.get(EXTENSION_SETTINGS_ALLOWLIST);
    const settingsPayload = {};
    EXTENSION_SETTINGS_ALLOWLIST.forEach((key) => {
      if (stored[key] !== undefined) settingsPayload[key] = stored[key];
    });

    const backup = {
      app: 'StremioHub',
      type: 'extension-settings',
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: settingsPayload
    };

    const json = JSON.stringify(backup, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const dateStr = new Date().toISOString().slice(0, 10);
    a.download = `stremiohub-settings-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);

    showToast(t.ext_export_ok || 'تم تصدير إعدادات الإضافة ✓', 'success');
  } catch (e) {
    console.error('[StremioHub] Failed to export settings:', e);
    showToast(t.ext_import_err || 'فشل تصدير الإعدادات', 'error');
  }
}

function applyImportedSettingsToUI(s) {
  if (s.language) {
    state.language = s.language;
    applyI18N(state.language);
    if ($('setting-language')) $('setting-language').value = state.language;
  }
  if (typeof s.autoSave === 'boolean') {
    state.autoSave = s.autoSave;
    if ($('setting-autosave')) $('setting-autosave').checked = s.autoSave;
  }
  if (typeof s.showLibrarySort === 'boolean') {
    state.showLibrarySort = s.showLibrarySort;
    if ($('setting-show-sort')) $('setting-show-sort').checked = s.showLibrarySort;
  }
  if (s.librarySort) state.librarySort = s.librarySort;
  if (s.libraryFilter) state.libraryFilter = s.libraryFilter;
  if (s.libraryGenre) state.libraryGenre = s.libraryGenre;
  if (s.libraryYear) state.libraryYear = s.libraryYear;

  if (s.popupSize) {
    state.popupSize = s.popupSize;
    document.body.classList.remove('compact-mode', 'mini-mode');
    if (s.popupSize === 'compact') document.body.classList.add('compact-mode');
    else if (s.popupSize === 'mini') document.body.classList.add('mini-mode');
    if ($('setting-popup-size')) $('setting-popup-size').value = s.popupSize;
  }
  if (s.theme) {
    state.theme = s.theme;
    document.body.classList.toggle('theme-oled', s.theme === 'oled');
    if ($('setting-theme')) $('setting-theme').value = s.theme;
  }
  if (s.cardAnimation) {
    state.cardAnimation = s.cardAnimation;
    document.body.classList.remove('anim-spring', 'anim-smooth', 'anim-none');
    document.body.classList.add(`anim-${s.cardAnimation}`);
    if ($('setting-card-anim')) $('setting-card-anim').value = s.cardAnimation;
  }
  if (s.detailMode) {
    state.detailMode = s.detailMode;
    document.body.classList.toggle('detail-mode-card', s.detailMode === 'card');
    if ($('setting-detail-mode')) $('setting-detail-mode').value = s.detailMode;
  }
  if (s.openMethod) {
    state.openMethod = s.openMethod;
    if ($('setting-open-method')) $('setting-open-method').value = s.openMethod;
  }
  if (s.metaAddon) {
    state.metaAddon = s.metaAddon;
    if ($('setting-meta-addon')) $('setting-meta-addon').value = s.metaAddon;
  }
  if (typeof s.webSwitcher === 'boolean') {
    state.webSwitcher = s.webSwitcher;
    if ($('setting-web-switcher')) $('setting-web-switcher').checked = s.webSwitcher;
  }
  if (typeof s.toastEnabled === 'boolean') {
    state.toastEnabled = s.toastEnabled;
    if ($('setting-toast-enabled')) $('setting-toast-enabled').checked = s.toastEnabled;
  }
  if (s.toastPosition) {
    state.toastPosition = s.toastPosition;
    if ($('setting-toast-position')) $('setting-toast-position').value = s.toastPosition;
  }
  if (typeof s.disableAddonWarning === 'boolean') {
    state.disableAddonWarning = s.disableAddonWarning;
    if ($('setting-disable-addon-warning')) $('setting-disable-addon-warning').checked = s.disableAddonWarning;
  }
  if (typeof s.disableProtectedWarning === 'boolean') {
    state.disableProtectedWarning = s.disableProtectedWarning;
    if ($('setting-disable-protected-warning')) $('setting-disable-protected-warning').checked = s.disableProtectedWarning;
  }
  if (typeof s.autoSyncAddons === 'boolean') {
    state.autoSyncAddons = s.autoSyncAddons;
    if ($('setting-auto-sync-addons')) $('setting-auto-sync-addons').checked = s.autoSyncAddons;
  }
  if (s.sitesEnabled && typeof s.sitesEnabled === 'object') {
    state.sitesEnabled = s.sitesEnabled;
    Object.keys(s.sitesEnabled).forEach((site) => {
      const el = $(`site-${site}`);
      if (el) el.checked = s.sitesEnabled[site] !== false;
    });
  }
  if (s.siteActions && typeof s.siteActions === 'object') {
    state.siteActions = s.siteActions;
    Object.keys(s.siteActions).forEach((site) => {
      const el = $(`action-${site}`);
      if (el) el.value = s.siteActions[site] || 'save';
    });
  }

  if (typeof s.ratingsEnabled === 'boolean' && $('setting-ratings-enabled')) {
    $('setting-ratings-enabled').checked = s.ratingsEnabled;
  }
  if (typeof s.popupRatingsEnabled === 'boolean' && $('setting-popup-ratings-enabled')) {
    $('setting-popup-ratings-enabled').checked = s.popupRatingsEnabled;
  }
  if (s.ratingsSource && $('setting-ratings-source')) {
    $('setting-ratings-source').value = s.ratingsSource;
    if (typeof toggleApiKeyCards === 'function') toggleApiKeyCards(s.ratingsSource);
  }
  if (s.mdblistApiKey !== undefined && $('setting-mdblist-key')) {
    $('setting-mdblist-key').value = s.mdblistApiKey;
  }
  if (s.publicmetadbApiKey !== undefined && $('setting-publicmetadb-key')) {
    $('setting-publicmetadb-key').value = s.publicmetadbApiKey;
  }
  if (s.tmdbApiKey !== undefined) {
    state.tmdbApiKey = s.tmdbApiKey;
    state.tmdbUpcomingLoadedForKey = null;
    if ($('setting-tmdb-key')) $('setting-tmdb-key').value = s.tmdbApiKey;
  }
  if (s.upcomingSource === 'tmdb' || s.upcomingSource === 'library') {
    state.upcomingSource = s.upcomingSource;
    updateUpcomingSourceUI();
  }
  if (s.tmdbCalendarPrefs && typeof s.tmdbCalendarPrefs === 'object') {
    state.tmdbCalendarPrefs = { ...state.tmdbCalendarPrefs, ...s.tmdbCalendarPrefs };
    state.tmdbUpcomingLoadedForKey = null;
    syncTmdbCalendarFiltersUI();
  }
  if (typeof s.preferTmdbArabicDesc === 'boolean') {
    state.preferTmdbArabicDesc = s.preferTmdbArabicDesc;
  }
  if (s.ratingPreferences && typeof s.ratingPreferences === 'object') {
    Object.keys(s.ratingPreferences).forEach((key) => {
      const cb = $(`pref-${key}`);
      if (cb) cb.checked = s.ratingPreferences[key] !== false;
    });
  }
  if (s.webCustomFont !== undefined && $('setting-web-font')) {
    $('setting-web-font').value = s.webCustomFont;
  }
  if (typeof s.webOledEnabled === 'boolean' && $('setting-web-oled')) {
    $('setting-web-oled').checked = s.webOledEnabled;
  }
  if (s.webAccentColor) {
    if ($('setting-web-accent')) $('setting-web-accent').value = s.webAccentColor;
    if ($('setting-web-accent-text')) $('setting-web-accent-text').value = s.webAccentColor.toUpperCase();
    document.querySelectorAll('.color-swatch').forEach((swatch) => {
      swatch.classList.toggle('active', swatch.dataset.color.toLowerCase() === s.webAccentColor.toLowerCase());
    });
  }

  updateLibrarySortUI();
  renderUserProfilesUI();
  setTimeout(() => {
    syncTabIndicator();
    if (state.currentScreen === 'settings') {
      switchSettingsTab(state.currentSettingsTab || 'general');
    }
  }, 20);
  broadcastStyleUpdate({
    font: s.webCustomFont,
    oled: s.webOledEnabled,
    accentColor: s.webAccentColor
  });
}

async function importExtensionSettings(file) {
  const t = I18N[state.language || 'ar'] || I18N.ar;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const rawSettings = parsed && typeof parsed === 'object'
      ? (parsed.type === 'extension-settings' && parsed.settings && typeof parsed.settings === 'object'
          ? parsed.settings
          : (!Array.isArray(parsed) && parsed.app === 'StremioHub' && parsed.settings ? parsed.settings : null))
      : null;

    if (!rawSettings) {
      throw new Error('Invalid format');
    }

    const sanitized = {};
    EXTENSION_SETTINGS_ALLOWLIST.forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(rawSettings, key) && rawSettings[key] !== undefined) {
        sanitized[key] = rawSettings[key];
      }
    });

    if (Object.keys(sanitized).length === 0) {
      throw new Error('No valid settings keys');
    }

    await chrome.storage.local.set(sanitized);
    applyImportedSettingsToUI(sanitized);
    if (state.auth?.authKey) {
      loadLibrary(false).catch(() => {});
    }

    showToast(t.ext_import_ok || 'تم استيراد الإعدادات بنجاح ✓', 'success');
  } catch (e) {
    console.error('[StremioHub] Failed to import settings:', e);
    showToast(t.ext_import_err || 'ملف الإعدادات غير صالح', 'error');
  }
}

// ==================== Firefox Popup Workaround ====================
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const openSettingsTab = urlParams.get('settingsTab');
  if (openSettingsTab) {
    setTimeout(() => {
      if (state.auth?.authKey) {
        showScreen('settings');
      }
      const tabBtn = document.querySelector(`.settings-tab-btn[data-settings-tab="${openSettingsTab}"]`);
      if (tabBtn) tabBtn.click();
      else switchSettingsTab(openSettingsTab);
    }, 250);
  }
});

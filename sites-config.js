/* LP360 central site configuration — เมืองชัยนาท
 * FAST V5.1: อำเภอ 1 + ตำบล/ศูนย์ 11 + ห้องสมุด 1 + User 11
 * MAIN_EXEC_URL จากคอลัมน์ E; Student Profile และ User EXEC_URL จากคอลัมน์ F
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_6ad1ddf406274e8b942cd9ddc1112968~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 1-11: EXEC_URL จาก Excel คอลัมน์ F
  const USER_PAGES = Object.freeze({
    "1": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycby7dOAT0mAsxhGR7f9GkkUHOzILEvZhUYza510oCgI54wJzV3cn9aWSUsmxBBQqEBxM/exec",
      SEO_TITLE: "ศกร.ระดับตำบลบ้านกล้วย",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลบ้านกล้วย",
    }),
    "2": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbznBaD7owsGrGrnmmZaQvQNxhb0uIuD9C3_PHTMrP07Bd7Xtulx_mKVENEjPTfWuaNj/exec",
      SEO_TITLE: "ศกร.ระดับตำบลท่าชัย",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลท่าชัย",
    }),
    "3": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbymmi00Ftif8sk0b4TzuNB3s3vfmhqbrMdfQYmFrqnudRkwMIiUi2AzJqGO5q90NRIo/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเขาท่าพระ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเขาท่าพระ",
    }),
    "4": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbyqxO8TtMHe8m7Z_cmYCXBeAe-f1TjaYfgoBZ9Unxq9X51x_NXHqeZWVEh2QQwt8D73Zw/exec",
      SEO_TITLE: "ศกร.ระดับตำบลธรรมามูล",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลธรรมามูล",
    }),
    "5": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxAe2mpJNp6orDhdnlFFkB-ZsUi2x5RACYvMOQmq-HvKMz9Wp0cXh5qvaQD0TJpqzs/exec",
      SEO_TITLE: "ศกร.ระดับตำบลชัยนาท",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลชัยนาท",
    }),
    "6": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwvl_PoaUHLFwKvkVVG_al-KgIm1BkpJAoEFpAd7PFR0MZWMCPPTmIpHKoj5E6t0pHjVQ/exec",
      SEO_TITLE: "ศกร.ระดับตำบลนางลือ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลนางลือ",
    }),
    "7": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxOcVT6zcfg0tU7W4j-8RBcRBdkpGsqDJ7oiRiFvt8cBiEQmQ8zIF2Ea-da31cmDHkFMw/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเสือโฮก",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเสือโฮก",
    }),
    "8": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxnqv8Wx3PaAv-WDeHCPK5aU68qSOuUe_vGwpVdu-fmWLeHyv0LRJ90zRks21GKyDo5/exec",
      SEO_TITLE: "ศกร.ระดับตำบลในเมือง1",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลในเมือง1",
    }),
    "9": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbygxykIIeMuUb71s3oRKBOp5dxpKblrZ5OfeRBpLlQlwYphGoZpU1unh87jUo7Hu88Hgg/exec",
      SEO_TITLE: "ศกร.ระดับตำบลในเมือง2",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลในเมือง2",
    }),
    "10": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbx4NSIup_P6IkMCAfqWVC2Th3LG2ELqKot8xWyj_zboDBODIq5cUeG2ME6G9j7-TCBXkw/exec",
      SEO_TITLE: "ศกร.ระดับตำบลหาดท่าเสา",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลหาดท่าเสา",
    }),
    "11": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzUxDgpItjRiQPb8QeWfuXH1pW8kgJmP-i77Rs7kn7WlF7ZlwAigeDTvEbwY7Mkr5MrYw/exec",
      SEO_TITLE: "ครูผู้สอนคนพิการ",
      SEO_DESCRIPTION: "ครูผู้สอนคนพิการ",
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: "DISTRICT",
      SEO_TITLE: "เว็บไซต์ สกร.ระดับอำเภอเมืองชัยนาท",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอเมืองชัยนาท",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwCK9i7MCjF4OhyTCqUZqKxes8fcg6Hu_g3yQDZBuNQI3WJlD7HDC5hIrg3inJs5oW7/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyKFj8UQmT7slbAA_JV9dJ_Sfi4zjXCSxhEPoAqru6S8FYDl57E_GdQpVWkUsbBHjAYXQ/exec",
      CACHE_PREFIX: "LP360:DISTRICT:CHAINAT-DISTRICT:",
    }),
    "bankluai": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลบ้านกล้วย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwODz5DjpxOEQpPmzC_JmZxzf1XaXukEnTgvvIY3eJElLnyhUggOlF508BwH9JE5jyusQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby7dOAT0mAsxhGR7f9GkkUHOzILEvZhUYza510oCgI54wJzV3cn9aWSUsmxBBQqEBxM/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-BANKLUAI:",
    }),
    "thachai": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลท่าชัย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzWSwxjxOC9sEne_oqWUQ1W5coRKkbvr3-r2AHlLToTzjtXn0qiZm3eO94EzVjbiqv_/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbznBaD7owsGrGrnmmZaQvQNxhb0uIuD9C3_PHTMrP07Bd7Xtulx_mKVENEjPTfWuaNj/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-THACHAI:",
    }),
    "khaothaphra": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเขาท่าพระ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbybGt4QyzB6FEeN2AjtrwJoPwoqDtHOp7yiemV3lEwpfuo2ZbMDsnL3cCC1BoCPYU5K/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbymmi00Ftif8sk0b4TzuNB3s3vfmhqbrMdfQYmFrqnudRkwMIiUi2AzJqGO5q90NRIo/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-KHAOTHAPHRA:",
    }),
    "thammamun": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลธรรมามูล",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxvjk-E91YKVhbv1wDdREro-W-BfK6gylAZ956pxHxRLgYtsb6n_xiQMd1eRJBPiOvN0A/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyqxO8TtMHe8m7Z_cmYCXBeAe-f1TjaYfgoBZ9Unxq9X51x_NXHqeZWVEh2QQwt8D73Zw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-THAMMAMUN:",
    }),
    "chainat": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลชัยนาท",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz963UwQhYaIE6DVzNX-WbEfIC3kG1vhIqhRzCygNoV_VW5WtkAlRl4scOn2_kriCHVlQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxAe2mpJNp6orDhdnlFFkB-ZsUi2x5RACYvMOQmq-HvKMz9Wp0cXh5qvaQD0TJpqzs/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-CHAINAT:",
    }),
    "nanglue": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลนางลือ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxv47rgJCoyKokzBcac_JXX3d8bSOVv4cUIKSb4uvwfJ3pprntdENDPAaNfTlCqo1JRRw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwvl_PoaUHLFwKvkVVG_al-KgIm1BkpJAoEFpAd7PFR0MZWMCPPTmIpHKoj5E6t0pHjVQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-NANGLUE:",
    }),
    "sueahok": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเสือโฮก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxcUQNiKM6vvuKTiu7JhbEQeBf3khswl7UsJnqZPME09zkkRqiTjC3gtSThbbdCYYrA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxOcVT6zcfg0tU7W4j-8RBcRBdkpGsqDJ7oiRiFvt8cBiEQmQ8zIF2Ea-da31cmDHkFMw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-SUEAHOK:",
    }),
    "naimuang1": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลในเมือง1",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyRMoMmwHkM8BIEr2iFJBOGqbvZDMYPKgXwE7xDDyBcbqvDTXKKHvx1DRR-mhUaFxgl8Q/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxnqv8Wx3PaAv-WDeHCPK5aU68qSOuUe_vGwpVdu-fmWLeHyv0LRJ90zRks21GKyDo5/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-NAIMUANG1:",
    }),
    "naimuang2": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลในเมือง2",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzk2_U7wNE-0P-Cpta9ha_K3s2HAzwYPjOUqjl2jTT7mxAJD0geJSNxTENv7-1hVtXcdA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbygxykIIeMuUb71s3oRKBOp5dxpKblrZ5OfeRBpLlQlwYphGoZpU1unh87jUo7Hu88Hgg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-NAIMUANG2:",
    }),
    "hatthasao": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลหาดท่าเสา",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzn7j8CDKAFUTLjBmwYBHtZ84h07RBdg44N6opM3AC9jZYRe6EQ0gGPjGZ-E9lHqdBU4g/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx4NSIup_P6IkMCAfqWVC2Th3LG2ELqKot8xWyj_zboDBODIq5cUeG2ME6G9j7-TCBXkw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-HATTHASAO:",
    }),
    "educationspecial": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ครูผู้สอนคนพิการ",
      SEO_DESCRIPTION: "ครูผู้สอนคนพิการ",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzoIeQgrUIr9jjm1tuwnPyRm8iN53tWtmI8FD62LmhuoG6jxDV134EDAPQ7kAhdFJgf/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzUxDgpItjRiQPb8QeWfuXH1pW8kgJmP-i77Rs7kn7WlF7ZlwAigeDTvEbwY7Mkr5MrYw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHAINAT-educationspecial:",
    }),
    "library": Object.freeze({
      SITE_TYPE: "LIBRARY",
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอเมืองชัยนาท",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอเมืองชัยนาท",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz4T67C29uLMCm5rCahtE7UYBRfDM5q_oEzqW9An0K_75groOiPLi5HKKaT9kCGQAUaCg/exec",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:LIBRARY:CHAINAT-LIBRARY:",
    }),
  });

  // URL เพิ่มเติมของหน้า iframe เดิม (เฉพาะกรณีใช้งาน)
  // info.html ใช้ BACKOFFICE_EXEC_URL และ mode=dbadmin โดยอัตโนมัติ
  const AUX_EXEC_URLS = Object.freeze({
    LOGIN009_EXEC_URL: '',
    LOGIN512_EXEC_URL: '',
    BACKOFFICE_EXEC_URL: '',
    SUPERADMIN_EXEC_URL: '',
    PROFILE_EXEC_URL: '',
    PAGE_458753_EXEC_URL: '',
    LIBRARY_QUIZ_EXEC_URL: '',
    LIBRARY_CLASSROOM_EXEC_URL: '',
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  // Isolate data/theme/login caches from previous deployments.
  function endpointFingerprint(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(36);
  }
  const runtimePrefix = site.CACHE_PREFIX + 'V51:' + endpointFingerprint(String(site.MAIN_EXEC_URL || '') + '|' + String(site.STUDENT_PROFILE_EXEC_URL || '')) + ':';
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: site.MAIN_EXEC_URL,
    API_URL: site.MAIN_EXEC_URL,
    MAIN_EXEC_URL: site.MAIN_EXEC_URL,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: runtimePrefix,
    BASE_CACHE_PREFIX: site.CACHE_PREFIX,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_AUX_EXEC_URLS = AUX_EXEC_URLS;
  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();

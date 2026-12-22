export const liveJournal = import.meta.env.PUBLIC_JOURNAL_MODE === 'live';
export const contentOrigin = (import.meta.env.PUBLIC_CONTENT_ORIGIN || '').replace(/\/$/, '');
export const feedUrl = (lang='ko') => contentOrigin + '/rss.xml' + (lang==='ko'?'':'?lang='+lang);

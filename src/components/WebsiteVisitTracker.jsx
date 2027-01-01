'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import api from '../api/client';

const VISITOR_KEY = 'silverlink_visitor_id';
const LAST_PAGE_KEY = 'silverlink_last_page_view';
const SESSION_KEY = 'silverlink_visit_session';

function makeVisitorId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const value = Math.floor(Math.random() * 16);
    return (char === 'x' ? value : ((value & 0x3) | 0x8)).toString(16);
  });
}

export default function WebsiteVisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    let visitorId;
    try {
      visitorId = window.localStorage.getItem(VISITOR_KEY);
      if (!visitorId) {
        visitorId = makeVisitorId();
        window.localStorage.setItem(VISITOR_KEY, visitorId);
      }
    } catch {
      visitorId = makeVisitorId();
    }

    const now = Date.now();
    let sessionId;
    try {
      const session = JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || 'null');
      sessionId = session?.id && now - session.lastAt < 30 * 60 * 1000 ? session.id : makeVisitorId();
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: sessionId, lastAt: now }));
    } catch {
      sessionId = makeVisitorId();
    }

    try {
      const lastPageView = JSON.parse(window.sessionStorage.getItem(LAST_PAGE_KEY) || 'null');
      if (lastPageView?.path === pathname && now - lastPageView.at < 1500) return;
      window.sessionStorage.setItem(LAST_PAGE_KEY, JSON.stringify({ path: pathname, at: now }));
    } catch {
      // Tracking still works if browser storage is restricted.
    }

    api.post('/visits', { visitorId, sessionId, path: pathname }).catch(() => {});
  }, [pathname]);

  return null;
}

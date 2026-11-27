'use client';

import { useEffect } from 'react';

/** Switches between the `.tab` sections of a page when clicking `.tabs` links, synced with the URL hash. */
export default function Tabs() {
  useEffect(() => {
    const tabs: Record<string, HTMLAnchorElement> = {};
    let current = document.querySelector('.tab.active')?.id;

    function load(href?: string) {
      if (!href || href === current) return;
      current = href;
      location.hash = href;
      document.querySelector('.tabs .active')?.classList.remove('active');
      tabs[href]?.classList.add('active');
      document.querySelector('.tab.active')?.classList.remove('active');
      document.querySelector('.tab#' + href)?.classList.add('active');
    }

    const cleanup: (() => void)[] = [];
    for (const tab of document.querySelectorAll<HTMLAnchorElement>('.tabs a')) {
      const href = tab.href.split('#')[1];
      tabs[href] = tab;
      const onClick = () => {
        load(href);
        setTimeout(() => window.scrollTo(0, 0));
      };
      tab.addEventListener('click', onClick);
      cleanup.push(() => tab.removeEventListener('click', onClick));
    }

    const getHash = () => location.hash.slice(1) || current;
    load(getHash());

    const onPopState = () => load(getHash());
    window.addEventListener('popstate', onPopState);
    window.history.scrollRestoration = 'manual';

    return () => {
      cleanup.forEach((fn) => fn());
      window.removeEventListener('popstate', onPopState);
      window.history.scrollRestoration = 'auto';
    };
  }, []);

  return null;
}

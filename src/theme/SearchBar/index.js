// Wraps the search bar from @easyops-cn/docusaurus-search-local to fix an
// accessibility problem: its clear button (the ✕ that appears after you type)
// has no label, so screen readers read out only the symbol. This wrapper
// gives the button the label "Clear search" each time it appears.
//
// The search bar itself is unchanged, so plugin updates still apply. If a
// future version of the plugin labels the button itself, delete this folder.

import React, {useEffect, useRef} from 'react';
import SearchBar from '@theme-original/SearchBar';

const CLEAR_BUTTON = 'button[class*="searchClearButton"]';

function labelClearButton(container) {
  container.querySelectorAll(CLEAR_BUTTON).forEach((button) => {
    button.setAttribute('aria-label', 'Clear search');
    button.setAttribute('type', 'button');
  });
}

export default function SearchBarWrapper(props) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    labelClearButton(container);
    // The button is added and removed as the visitor types and clears, so
    // watch for changes and label it whenever it comes back.
    const observer = new MutationObserver(() => labelClearButton(container));
    observer.observe(container, {childList: true, subtree: true});
    return () => observer.disconnect();
  }, []);

  // display: contents keeps this wrapper out of the navbar layout.
  return (
    <div ref={containerRef} style={{display: 'contents'}}>
      <SearchBar {...props} />
    </div>
  );
}

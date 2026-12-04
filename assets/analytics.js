(() => {
  document.addEventListener('click', (event) => {
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    let destination;
    try { destination = new URL(link.href, window.location.href); } catch { return; }
    // Avoid sending query parameters or fragments that might contain personal data.
    const parameters = {
      send_to: 'G-0NZ4FK8MVG',
      link_url: destination.origin + destination.pathname,
      link_text: link.textContent.trim().replace(/\s+/g, ' ').slice(0, 100),
      transport_type: 'beacon'
    };
    if (destination.hostname === 'pay.hotmart.com') {
      window.gtag('event', 'purchase_click', parameters);
    } else if (link.hasAttribute('download') || /\.(pdf|zip|docx?|xlsx?|pptx?|csv|epub)$/i.test(destination.pathname)) {
      // Separate from GA4's automatic file_download event to avoid counting it twice.
      window.gtag('event', 'download_click', parameters);
    }
  });
})();

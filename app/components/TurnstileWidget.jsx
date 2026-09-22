'use client';

import Script from 'next/script';
import { useCallback, useEffect, useRef, useState } from 'react';

// Explicit rendering also handles client navigation when Next has already
// loaded the script. Each mounted form owns and cleans up its own widget.
export default function TurnstileWidget({ siteKey, onToken, resetKey = 0 }) {
  const container = useRef(null);
  const widget = useRef(null);
  const [message, setMessage] = useState('');
  const initialize = useCallback(() => {
    if (!container.current || !window.turnstile?.render || widget.current !== null) return;
    onToken('');
    try {
      widget.current = window.turnstile.render(container.current, {
        sitekey: siteKey,
        theme: 'light',
        size: 'flexible',
        callback: token => { onToken(token); setMessage(''); },
        'expired-callback': () => { onToken(''); setMessage('The security check expired. Please complete it again.'); },
        'timeout-callback': () => { onToken(''); setMessage('Please complete the security check again.'); },
        'error-callback': () => { onToken(''); setMessage('The security check could not finish. Please try it again.'); }
      });
    } catch {
      setMessage('The security check could not start. Please try it again.');
    }
  }, [siteKey, onToken]);

  const reset = useCallback(() => {
    onToken('');
    setMessage('');
    if (widget.current !== null && window.turnstile) {
      try { window.turnstile.reset(widget.current); } catch { setMessage('The security check is unavailable. Please check your connection.'); }
    } else initialize();
  }, [initialize, onToken]);

  useEffect(() => {
    initialize();
    return () => {
      if (widget.current !== null) {
        try { window.turnstile?.remove(widget.current); } catch {}
        widget.current = null;
      }
      onToken('');
    };
  }, [initialize, onToken]);

  useEffect(() => { if (resetKey > 0) reset(); }, [resetKey, reset]);

  return <div className="intake-security">
    <Script id="ighodalo-turnstile" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={initialize} onError={() => { onToken(''); setMessage('The security check could not load. Check your connection or contact hello@ighodalolabs.com.'); }} />
    <div ref={container} />
    {message && <div><p role="alert">{message}</p><button type="button" onClick={reset}>Retry security check</button></div>}
  </div>;
}

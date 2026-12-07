'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const SCRIPT_ID = 'cf-turnstile-explicit-script';
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let scriptPromise = null;

function loadTurnstileApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('ssr'));
  if (window.turnstile?.render) return Promise.resolve(window.turnstile);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    let settled = false;
    const finish = (err, api) => {
      if (settled) return;
      settled = true;
      clearInterval(pollTimer);
      clearTimeout(timeoutTimer);
      if (err) {
        scriptPromise = null;
        reject(err);
      } else {
        resolve(api);
      }
    };

    const checkReady = () => {
      if (window.turnstile?.render) finish(null, window.turnstile);
    };

    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.addEventListener('load', checkReady);
      script.addEventListener('error', () => {
        script.remove();
        finish(new Error('turnstile_script_failed'));
      });
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', checkReady);
    }

    const pollTimer = setInterval(checkReady, 100);
    const timeoutTimer = setTimeout(() => finish(new Error('turnstile_script_timeout')), 12000);
    checkReady();
  });

  return scriptPromise;
}

export default function TurnstileWidget({
  siteKey = '',
  action = 'submit',
  theme = 'light',
  onToken,
  onExpire,
  widgetIdRef
}) {
  const containerRef = useRef(null);
  const localWidgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  const onExpireRef = useRef(onExpire);
  const [mountNonce, setMountNonce] = useState(0);
  const [hasError, setHasError] = useState(false);

  onTokenRef.current = onToken;
  onExpireRef.current = onExpire;

  const activeWidgetRef = widgetIdRef || localWidgetIdRef;

  const handleManualRetry = useCallback(() => {
    setHasError(false);
    setMountNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!siteKey) return undefined;

    let cancelled = false;
    let retryTimer = null;
    let autoRetries = 0;

    const cleanupWidget = () => {
      clearTimeout(retryTimer);
      const id = activeWidgetRef.current;
      activeWidgetRef.current = null;
      if (id !== null && id !== undefined) {
        try {
          window.turnstile?.remove(id);
        } catch {}
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };

    loadTurnstileApi()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        cleanupWidget();
        setHasError(false);

        const widgetId = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme,
          action,
          retry: 'auto',
          'retry-interval': 2500,
          'refresh-expired': 'auto',
          'refresh-timeout': 'auto',
          callback: (token) => {
            autoRetries = 0;
            setHasError(false);
            onTokenRef.current?.(token);
          },
          'expired-callback': () => {
            onExpireRef.current?.();
          },
          'timeout-callback': () => {
            onExpireRef.current?.();
            try {
              turnstile.reset(widgetId);
            } catch {}
          },
          'error-callback': () => {
            onExpireRef.current?.();
            if (cancelled) return true;
            if (autoRetries < 3) {
              autoRetries += 1;
              retryTimer = setTimeout(() => {
                if (cancelled) return;
                try {
                  turnstile.reset(widgetId);
                } catch {
                  setMountNonce((n) => n + 1);
                }
              }, 1500 * autoRetries);
              return true;
            }
            setHasError(true);
            return true;
          }
        });

        activeWidgetRef.current = widgetId;
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      });

    return () => {
      cancelled = true;
      cleanupWidget();
    };
  }, [siteKey, action, theme, mountNonce, activeWidgetRef]);

  if (!siteKey) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div ref={containerRef} />
      {hasError ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#7A5F1E' }}>
          <span>Security check could not connect.</span>
          <button
            type="button"
            onClick={handleManualRetry}
            style={{
              background: 'none',
              border: '1px solid #183A37',
              color: '#183A37',
              padding: '4px 10px',
              borderRadius: '3px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 600
            }}
          >
            Retry check
          </button>
        </div>
      ) : null}
    </div>
  );
}

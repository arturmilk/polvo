// Hash router that respects the Android back button.
export function createRouter(render) {
  let current = null;
  let guard = null;
  const here = () => location.hash || '#/';

  function sync() {
    const next = here();
    if (next === current) return;
    if (guard && !guard(next)) {
      history.pushState(null, '', current); // stay where we were
      return;
    }
    guard = null;
    current = next;
    render(next);
  }

  addEventListener('hashchange', sync);
  addEventListener('popstate', sync);

  return {
    start: sync,
    go(to, { replace = false, state = null } = {}) {
      if (replace) history.replaceState(state, '', to);
      else if (to !== here()) history.pushState(state, '', to);
      else current = null;
      sync();
    },
    back(fallback = '#/') {
      if (history.length > 1) history.back();
      else this.go(fallback, { replace: true });
    },
    /** `fn(next)` returns false to hold the screen (and usually asks first). */
    setGuard(fn) {
      guard = fn;
    },
    clearGuard() {
      guard = null;
    },
    refresh() {
      render(current ?? here());
    },
  };
}

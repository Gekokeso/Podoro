export function createChromeStub(seed = {}) {
  const store = { ...seed };
  const sent = [];

  const pick = (keys) => {
    if (keys === undefined || keys === null) return { ...store };
    return [].concat(keys).reduce((acc, k) => (k in store ? { ...acc, [k]: store[k] } : acc), {});
  };

  return {
    storage: {
      local: {
        get: (keys) => Promise.resolve(pick(keys)),
        set: (obj) => { Object.assign(store, obj); return Promise.resolve(); },
        remove: (keys) => { [].concat(keys).forEach((k) => delete store[k]); return Promise.resolve(); },
      },
    },
    runtime: { sendMessage: (msg) => { sent.push(msg); return Promise.resolve(); } },
    __store: store, // los tests lo leen para revisar "Application > storage"
    __sent: sent,
  };
}

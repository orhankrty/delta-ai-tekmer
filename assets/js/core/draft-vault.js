const DB_NAME = 'delta_ai_tekmer_vault';
const STORE_NAME = 'keys';
const IV_BYTES = 12;

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const toBase64 = (bytes) => btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''));
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

function request(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function openDatabase() {
  const req = indexedDB.open(DB_NAME, 1);
  req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
  return request(req);
}

async function loadOrCreateKey(name) {
  const db = await openDatabase();
  try {
    const existing = await request(db.transaction(STORE_NAME).objectStore(STORE_NAME).get(name));
    if (existing) return existing;
    const fresh = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const keys = db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME);
    const winner = await request(keys.get(name));
    if (winner) return winner;
    await request(keys.put(fresh, name));
    return fresh;
  } finally {
    db.close();
  }
}

export function createDraftVault(name, legacyName) {
  let keyPromise = null;
  let queue = Promise.resolve();
  let revision = 0;

  const getKey = () => {
    keyPromise ??= loadOrCreateKey(name).catch(() => null);
    return keyPromise;
  };
  const algorithm = (iv) => ({ name: 'AES-GCM', iv, additionalData: encoder.encode(name) });
  const enqueue = (task) => {
    queue = queue.then(task).catch(() => null);
    return queue;
  };

  const write = async (payload) => {
    const text = JSON.stringify(payload);
    const key = await getKey();
    if (!key) {
      sessionStorage.setItem(name, text);
      return;
    }
    const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
    const data = new Uint8Array(await crypto.subtle.encrypt(algorithm(iv), key, encoder.encode(text)));
    localStorage.setItem(name, JSON.stringify({ iv: toBase64(iv), data: toBase64(data) }));
  };

  const read = async () => {
    const legacy = localStorage.getItem(legacyName);
    if (legacy) {
      const payload = JSON.parse(legacy);
      await write(payload);
      localStorage.removeItem(legacyName);
      return payload;
    }
    const key = await getKey();
    if (!key) return JSON.parse(sessionStorage.getItem(name) || 'null');
    const sealed = JSON.parse(localStorage.getItem(name) || 'null');
    if (!sealed) return null;
    const plain = await crypto.subtle.decrypt(algorithm(fromBase64(sealed.iv)), key, fromBase64(sealed.data));
    return JSON.parse(decoder.decode(plain));
  };

  return {
    load: () => enqueue(read),
    save(payload) {
      const current = ++revision;
      return enqueue(() => (current === revision ? write(payload) : null));
    },
    clear() {
      revision += 1;
      return enqueue(() => {
        localStorage.removeItem(name);
        localStorage.removeItem(legacyName);
        sessionStorage.removeItem(name);
      });
    }
  };
}

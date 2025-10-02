export type Callback<T = any> = (value: T) => void;

class CallbackRegistry {
  private callbacks = new Map<string, Callback<any>>();
  private timers = new Map<string, ReturnType<typeof setTimeout>>();

  /**
   * Register a one-time callback under an ID.
   * Optional ttlMs will auto-clean up if never used (prevents leaks).
   */
  register<T>(id: string, cb: Callback<T>, ttlMs = 5 * 60 * 1000) {
    this.callbacks.set(id, cb as Callback<any>);
    if (ttlMs > 0) {
      const t = setTimeout(() => this.cancel(id), ttlMs);
      this.timers.set(id, t);
    }
  }

  /** Invoke and remove the callback. Safe to call even if missing. */
  invoke<T>(id: string, value: T) {
    const cb = this.callbacks.get(id);
    if (cb) {
      try {
        cb(value);
      } finally {
        this.cleanup(id);
      }
    }
  }

  /** Manually cancel & remove a callback. */
  cancel(id: string) {
    this.cleanup(id);
  }

  private cleanup(id: string) {
    this.callbacks.delete(id);
    const t = this.timers.get(id);
    if (t) clearTimeout(t);
    this.timers.delete(id);
  }
}

export const callbackRegistry = new CallbackRegistry();

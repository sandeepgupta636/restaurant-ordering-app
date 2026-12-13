import { Injectable } from '@angular/core';

/** LocalStorage wrapper that survives private mode, quota errors and corrupt data. */
@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly prefix = 'himal.';

  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  set(key: string, value: unknown): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch {
      /* storage unavailable: the app keeps working in memory */
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(this.prefix + key);
    } catch {
      /* ignore */
    }
  }
}

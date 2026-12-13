import { ApplicationRef, Injectable, NgZone } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { BehaviorSubject, filter, first, fromEvent, map, merge, startWith } from 'rxjs';

interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/** Install prompt, update notice and online status. */
@Injectable({ providedIn: 'root' })
export class PwaService {
  private promptEvent?: InstallPromptEvent;
  readonly canInstall$ = new BehaviorSubject(false);
  readonly updateReady$ = new BehaviorSubject(false);
  readonly offline$ = merge(fromEvent(window, 'online'), fromEvent(window, 'offline')).pipe(
    startWith(null),
    map(() => !navigator.onLine),
  );

  constructor(updates: SwUpdate, appRef: ApplicationRef, zone: NgZone) {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      zone.run(() => {
        this.promptEvent = event as InstallPromptEvent;
        this.canInstall$.next(true);
      });
    });
    window.addEventListener('appinstalled', () => zone.run(() => this.canInstall$.next(false)));

    if (updates.isEnabled) {
      updates.versionUpdates
        .pipe(filter((e): e is VersionReadyEvent => e.type === 'VERSION_READY'))
        .subscribe(() => this.updateReady$.next(true));
      appRef.isStable.pipe(first(Boolean)).subscribe(() => updates.checkForUpdate().catch(() => undefined));
    }
  }

  async install(): Promise<void> {
    await this.promptEvent?.prompt();
    this.dismissInstall();
  }

  dismissInstall(): void {
    this.promptEvent = undefined;
    this.canInstall$.next(false);
  }

  reload(): void {
    document.location.reload();
  }
}

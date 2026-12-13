import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, shareReplay, throwError } from 'rxjs';
import { Menu, MenuItem } from '../models';

/** Reads the mock menu. Point `url` at a real API to replace the mock. */
@Injectable({ providedIn: 'root' })
export class MenuService {
  private readonly url = 'assets/data/menu.json';
  private cache$?: Observable<Menu>;

  constructor(private http: HttpClient) {}

  getMenu(): Observable<Menu> {
    this.cache$ ??= this.http.get<Menu>(this.url).pipe(
      catchError((error) => {
        this.cache$ = undefined; // allow a retry
        return throwError(() => error);
      }),
      shareReplay(1),
    );
    return this.cache$;
  }

  getItem(id: string): Observable<MenuItem | undefined> {
    return this.getMenu().pipe(map((menu) => menu.items.find((item) => item.id === id)));
  }
}

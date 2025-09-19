import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Racer } from '../features/racer-selection/racer';
import { Race, RaceFilterOptions } from '../features/cup-builder/models';
import { Paging } from '../components/shared/models/paging';

@Injectable({
  providedIn: 'root',
})
export class AngularKartApi {
  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3001';

  getRacers() {
    return this.httpClient.get<Racer[]>(`${this.baseUrl}/api/racers`);
  }

  getRaces(paging: Paging, filter: RaceFilterOptions | null) {
    let queryParams = this.createQueryParams(paging);

    if (filter?.difficulty) {
      queryParams = queryParams.append('difficulty_eq', filter.difficulty);
    }
    if (filter?.location) {
      queryParams = queryParams.append('locationType_eq', filter.location);
    }

    return this.httpClient.get<Race[]>(`${this.baseUrl}/api/races`, { params: queryParams });
  }

  private createQueryParams(paging: Paging) {
    const queryParams = new HttpParams();
    return queryParams.appendAll({
      page: paging.page.toString(),
      limit: paging.limit.toString(),
      sort: paging.sort,
      order: paging.order,
    });
  }
}

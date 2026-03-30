import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mission } from 'src/app/models/mission.model'; // ✅ full path = always safe

@Injectable({
  providedIn: 'root',
})
export class SpacexService {
  private apiURL = 'https://api.spacexdata.com/v3/launches';

  constructor(private http: HttpClient) {}

  // Get all missions
  getAllMissions(): Observable<Mission[]> {
    return this.http.get<Mission[]>(this.apiURL);
  }

  // Get missions by year
  getMissionsByYear(year: string): Observable<Mission[]> {
    return this.http.get<Mission[]>(`${this.apiURL}?launch_year=${year}`);
  }

  // Get mission by flight number (used for details view)
  getMissionByFlightNumber(flightNumber: number): Observable<Mission> {
    return this.http.get<Mission>(`${this.apiURL}/${flightNumber}`);
  }
}



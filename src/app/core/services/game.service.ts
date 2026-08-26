import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GameStateResponse, SubmissionRequest, SubmissionResponse } from '../models/models';

@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api';

  getRandomQuestion(): Observable<GameStateResponse> {
    return this.http.get<GameStateResponse>(`${this.API_URL}/game/question`);
  }

  submitAnswer(payload: SubmissionRequest): Observable<SubmissionResponse> {
    return this.http.post<SubmissionResponse>(`${this.API_URL}/game/submit`, payload);
  }
}
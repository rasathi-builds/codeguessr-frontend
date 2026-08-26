import { Component, OnInit, OnDestroy, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../core/services/game.service';
import { AuthService } from '../../core/services/auth.service';
import { LeaderboardService } from '../../core/services/leaderboard.service';
import { Question, SubmissionResponse, GameStateResponse, LeaderboardEntry } from '../../core/models/models';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent implements OnInit, OnDestroy {
  private gameService = inject(GameService);
  private leaderboardService = inject(LeaderboardService);
  public auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  gameState: GameStateResponse | null = null;
  question: Question | null = null;
  result: SubmissionResponse | null = null;
  showHint = false;
  
  // Leaderboard modal state
  showLeaderboard = false;
  leaderboardData: LeaderboardEntry[] = [];
  loadingLeaderboard = false;

  timerSeconds: number = 0;
  private timerSub: Subscription | null = null;
  readonly MAX_TIME_SECONDS = 180;

  ngOnInit(): void {
    this.loadNextQuestion();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  loadNextQuestion(): void {
    this.stopTimer();
    this.gameState = null;
    this.question = null;
    this.result = null;
    this.showHint = false;
    this.timerSeconds = 0;
    this.cdr.detectChanges();

    this.gameService.getRandomQuestion().subscribe({
      next: (state: GameStateResponse) => {
        this.gameState = state;

        if (!state.completed && state.question) {
          this.question = state.question;
          this.startTimer();
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load question:', err);
        this.cdr.detectChanges();
      }
    });
  }

  getOptions(): Array<{ key: string; value: string }> {
    if (!this.question || !this.question.options) return [];
    const keys = ['A', 'B', 'C', 'D'];
    return this.question.options.map((optText, index) => ({
      key: keys[index] || `${index + 1}`,
      value: optText
    }));
  }

  submit(selectedAnswerText: string): void {
    if (!this.question || this.result) return;
    this.stopTimer();

    this.gameService.submitAnswer({
      questionId: this.question.id,
      selectedAnswer: selectedAnswerText,
      timeTakenSeconds: this.timerSeconds
    }).subscribe({
      next: (res) => {
        this.result = res;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to submit answer:', err);
        this.cdr.detectChanges();
      }
    });
  }

  startTimer(): void {
    this.stopTimer();
    this.timerSeconds = 0;
    this.timerSub = timer(0, 1000).subscribe((sec) => {
      this.timerSeconds = sec;
      this.cdr.detectChanges();

      if (this.timerSeconds >= this.MAX_TIME_SECONDS) {
        this.stopTimer();
        this.submit('TIMEOUT');
      }
    });
  }

  stopTimer(): void {
    if (this.timerSub) {
      this.timerSub.unsubscribe();
      this.timerSub = null;
    }
  }

  openLeaderboard(): void {
    this.showLeaderboard = true;
    this.loadingLeaderboard = true;
    this.cdr.detectChanges();

    this.leaderboardService.getTopPlayers(10).subscribe({
      next: (data) => {
        this.leaderboardData = data;
        this.loadingLeaderboard = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load leaderboard:', err);
        this.loadingLeaderboard = false;
        this.cdr.detectChanges();
      }
    });
  }

  closeLeaderboard(): void {
    this.showLeaderboard = false;
    this.cdr.detectChanges();
  }
}
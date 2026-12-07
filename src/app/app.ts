import { Component, OnDestroy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  // ضع مسار صورة الإعلان داخل مجلد public أو assets (مثلاً: /images/ad-bakhdmatak.png)
  readonly adImageUrl = '/images/ad-bakhdmatak.png';

  readonly showAd = signal<boolean>(true);
  readonly remainingSeconds = signal<number>(6);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startTimer(6);
  }

  startTimer(seconds: number): void {
    this.clearTimer();
    this.remainingSeconds.set(seconds);
    this.showAd.set(true);

    this.intervalId = setInterval(() => {
      const next = this.remainingSeconds() - 1;
      if (next <= 0) {
        this.remainingSeconds.set(0);
        this.enterApp();
      } else {
        this.remainingSeconds.set(next);
      }
    }, 1000);
  }

  enterApp(): void {
    this.clearTimer();
    this.showAd.set(false);
  }

  replayAd(): void {
    this.startTimer(6);
  }

  private clearTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }
}
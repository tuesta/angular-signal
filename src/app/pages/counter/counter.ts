import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-counter',
  imports: [RouterLink],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  protected counter = 0;
  protected readonly counter_signal = signal(0);

  protected variation_signal(c : 1 | 0 | -1) {
    this.counter_signal.update(n => Math.max(0, c === 0 ? 0 : n + c))
  }

  protected variation(c : 1 | 0 | -1) {
    this.counter = Math.max(0, c === 0 ? 0 : this.counter + c)
  }

  protected variation_both(c : 1 | 0 | -1) {
    this.counter_signal.update(n => Math.max(0, c === 0 ? 0 : n + c))
    this.counter = Math.max(0, c === 0 ? 0 : this.counter + c)
  }
}

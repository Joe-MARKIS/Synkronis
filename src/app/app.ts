import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {FirebaseAuthService} from './core/services/firebase-auth';
import {ParticleField} from './shared/components/particle-field/particle-field';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, ParticleField],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    inject(FirebaseAuthService);
  }
}

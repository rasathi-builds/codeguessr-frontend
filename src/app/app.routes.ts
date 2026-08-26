import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { GameComponent } from './features/game/game.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'game', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'game', component: GameComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'game' }
];
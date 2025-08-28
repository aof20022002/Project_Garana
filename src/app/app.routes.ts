import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Login } from './pages/main/login/login';
import { Pagenotfound } from './pages/pagenotfound/pagenotfound';
import { Member } from './pages/member/member';
import { List } from './pages/member/list/list';
import { Profile } from './pages/member/profile/profile';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'login', component: Login },
  { path: 'member', component: Member },
  { path: 'member/list', component: List },
  { path: 'member/profile', component: Profile },
  { path: '**', component: Pagenotfound },
];

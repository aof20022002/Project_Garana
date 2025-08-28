import { Component } from '@angular/core';
import { Header } from '../../main/header/header';
import { Games } from '../../main/games/games';

@Component({
  selector: 'app-list',
  imports: [Header, Games],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {}

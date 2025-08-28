import { Component, OnInit } from '@angular/core';
import { Header } from './header/header';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Games } from './games/games';
import DataGame from '../../../assets/data/games.json';

@Component({
  selector: 'app-main',
  imports: [Header, FormsModule, CommonModule, HttpClientModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
  games: any[] = [];

  ngOnInit(): void {
    this.games = DataGame;
  }
}

import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import DataGame from '../../../../assets/data/games.json';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-games',
  imports: [FormsModule, CommonModule, HttpClientModule, RouterModule],
  templateUrl: './games.html',
  styleUrl: './games.css',
})
export class Games implements OnInit {
  games: any[] = [];
  currentUser: any = null; // ข้อมูลผู้ใช้
  selectedGame: any = null; // เกมที่เลือก

  userId: string = '';
  amount: number | null = null;
  successMessage: string = '';

  ngOnInit(): void {
    this.games = DataGame;

    // ดึงข้อมูลผู้ใช้จาก localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }
  }

  selectGame(game: any) {
    this.selectedGame = game;
    // รีเซ็ตฟอร์ม
    this.userId = '';
    this.amount = null;
    this.successMessage = '';
  }

  topup() {
    if (this.userId && this.amount && this.selectedGame) {
      this.successMessage = `ทำรายการเติมเกม "${this.selectedGame.name}" สำหรับผู้ใช้ ID ${this.userId} จำนวน ${this.amount} บาทสำเร็จ!`;

      // รีเซ็ตฟอร์ม
      this.userId = '';
      this.amount = null;

      // ซ่อน alert หลัง 3 วินาที
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    }
  }
  // games: any[] = [];
  // currentUser: any = null;
  // selectedGame: any = null; // เกมที่เลือก

  // ngOnInit(): void {
  //   this.games = DataGame;

  //   // ดึงข้อมูลผู้ใช้จาก localStorage
  //   const storedUser = localStorage.getItem('currentUser');
  //   if (storedUser) {
  //     this.currentUser = JSON.parse(storedUser);
  //   }
  // }

  // // ฟังก์ชันเรียกเมื่อคลิกเกม
  // selectGame(game: any) {
  //   this.selectedGame = game;
  // }
}

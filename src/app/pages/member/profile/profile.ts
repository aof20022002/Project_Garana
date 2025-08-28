import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Header } from '../../main/header/header';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule, RouterModule, Header],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  currentUser: any = null;

  ngOnInit(): void {
    // อ่านข้อมูลผู้ใช้ที่ login จาก localStorage
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.currentUser = JSON.parse(userData);
    }
  }
}

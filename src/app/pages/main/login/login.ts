import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { Router, RouterModule } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule, MatCardModule, Header],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router, private http: HttpClient) {}

  onLogin() {
    // เปลี่ยน path ให้ตรงกับไฟล์จริง
    this.http.get<any[]>('assets/data/members.json').subscribe({
      next: (users) => {
        const user = users.find(
          (u) => u.email === this.email && u.password === this.password
        );

        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.router.navigate(['/member/list']); // ไปหน้ารายการสมาชิก
        } else {
          this.errorMessage = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
        }
      },
      error: (err) => {
        this.errorMessage = 'โหลดไฟล์ members.json ไม่ได้';
        console.error(err);
      },
    });
  }
  // email = '';
  // password = '';
  // errorMessage = '';
  // constructor(private router: Router) {}
  // onLogin() {
  //   // ตัวอย่างตรวจสอบแบบง่าย
  //   if (this.email === 'admin@gmail.com' && this.password === '1234') {
  //     this.router.navigate(['/member/list']);
  //   } else {
  //     this.errorMessage = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
  //   }
  // }
}

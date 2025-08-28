import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  isLoggedIn = false;
  currentUser: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.isLoggedIn = true;
      this.currentUser = JSON.parse(user);
    }
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.isLoggedIn = false;
    this.currentUser = null;
    this.router.navigate(['/login']);
    alert('ออกจากระบบเรียบร้อยแล้ว');
  }
}
// }{
//   // isLoggedIn = false; // ค่าเริ่มต้น
//   // // ฟังก์ชันออกจากระบบ
//   // logout() {
//   //   this.isLoggedIn = false;
//   //   alert('ออกจากระบบเรียบร้อยแล้ว');
//   //   // สามารถเพิ่มการลบ token หรือ session storage ได้ที่นี่
//   // }
// }

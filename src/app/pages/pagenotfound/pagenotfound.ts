import { Component } from '@angular/core';

import { RouterModule } from '@angular/router';
import { Header } from '../main/header/header';

@Component({
  selector: 'app-pagenotfound',
  imports: [RouterModule, Header],
  templateUrl: './pagenotfound.html',
  styleUrl: './pagenotfound.css',
})
export class Pagenotfound {}

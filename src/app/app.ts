import { Component, signal } from '@angular/core';

import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    RouterLink,
        RouterOutlet,
  // Add this for navigation
    CommonModule,
    HttpClientModule      
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'exam-awididi-mohamed';
}

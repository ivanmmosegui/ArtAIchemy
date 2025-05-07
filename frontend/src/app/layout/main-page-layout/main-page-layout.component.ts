import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-page-layout',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './main-page-layout.component.html',
  styleUrl: './main-page-layout.component.scss'
})
export class MainPageLayoutComponent {
}

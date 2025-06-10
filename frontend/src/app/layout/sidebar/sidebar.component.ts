import { Component, EventEmitter, Output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarLinkComponent } from '../sidebar-link/sidebar-link.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  imports: [SidebarLinkComponent],
})
export class SidebarComponent {

  @Output() linkClicked = new EventEmitter<void>();

  constructor(private router: Router){
    
  }

  fireLinkClicked() {
    this.linkClicked.emit();
  }
}

import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-link',
  templateUrl: './sidebar-link.component.html',
  styleUrls: ['./sidebar-link.component.scss'],
  imports: [RouterModule]
})
export class SidebarLinkComponent {
  @Input() routerLink!: string; // The route to navigate to
  @Input() routerLinkActive: string = 'bg-primary-700 text-white'; // Active state classes
  @Input() icon!: string; // Icon class (e.g., 'pi pi-home')
  @Input() label!: string; // Link label (e.g., 'Página Principal')
}
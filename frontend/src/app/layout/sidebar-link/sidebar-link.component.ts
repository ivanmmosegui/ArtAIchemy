import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-link',
  templateUrl: './sidebar-link.component.html',
  styleUrls: ['./sidebar-link.component.scss'],
  imports: [RouterModule]
})
export class SidebarLinkComponent {
  @Input() routerLink!: string;
  @Input() routerLinkActive: string = 'bg-primary-700 text-white';
  @Input() icon!: string;
  @Input() label!: string;
}
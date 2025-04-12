import { Component } from '@angular/core';
import { Menu } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { Ripple } from 'primeng/ripple';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  constructor(private router: Router){
    
  }

  items: MenuItem[] = [];

  ngOnInit() {

    this.items = [
      {
        label: 'Favoritos',
        items: [
          {
            label: 'Página principal', 
            icon: 'pi pi-home', 
            command: () => {
              this.router.navigate(['/different-route']);
            }
          },
          {
            label: 'About', 
            icon: 'pi pi-question-circle', 
            command: (event) => {
              this.router.navigate(['/different-route']);
            }
          }
        ]
      },
      {
        label: 'Operaciones',
        items: [
          {
            label: 'Stickers', 
            icon: 'pi pi-palette', 
            command: () => {
              this.router.navigate(['/different-route']);
            }
          },
          {
            label: 'Estereografía', 
            icon: 'pi pi-images', 
            command: () => {
              this.router.navigate(['/different-route']);
            }
          },
          {
            label: 'Animar retratos', 
            icon: 'pi pi-user-edit', 
            command: () => {
              this.router.navigate(['/different-route']);
            }
          }
        ]
      }
    ]
  }
}

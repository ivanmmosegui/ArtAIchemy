import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image.service';
import { ImageModule } from 'primeng/image';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { ProgressBarModule } from 'primeng/progressbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.scss'],
  imports : [ButtonModule, ImageModule, Menu, ProgressBarModule, CommonModule]
})
export class WorkspaceComponent implements OnInit {

  items: MenuItem[] | undefined;;
  imageService: ImageService;
  currentBase64: string = '';
  loading: boolean = false;

  constructor(
    imageService: ImageService,
    private cdr: ChangeDetectorRef
  ) { 
    this.imageService = imageService;
  }

  ngOnInit() {
    this.items = [
      {
        label: 'Quitar fondo', 
        icon: 'pi pi-fw pi-trash', 
        command: () => {
          this.removeBackground();
        }
      },
      {
        label: 'NST', 
        icon: 'pi pi-arrows-h', 
        command: () => {
          console.log("NST");
        }
      }
    ]
  }

  removeBackground() {
    console.log("removeBackground");
    this.loading = true;
    this.imageService.getCroppedImage(this.currentBase64).subscribe(
      (response) => {
        this.loading = false;
        if (response.base64) {
          console.log("response.base64");
          this.loadImage(response.base64);
        }
      }
    );
  }

  loadImage(imageBase64: string) {
    this.currentBase64 = imageBase64;
    this.cdr.detectChanges(); 
  }



}

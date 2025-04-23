import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image.service';
import { ImageModule } from 'primeng/image';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { ProgressBarModule } from 'primeng/progressbar';
import { CommonModule } from '@angular/common';
import { Popover, PopoverModule } from 'primeng/popover';
import { Image } from '../../models/image.model';
import { Stickers2Component } from '../../components/stickers2/stickers2.component';
import { UploadComponent } from '../../components/upload/upload.component';
import { FormsModule } from '@angular/forms';
import { ImageContainerComponent } from "../../components/image-container/image-container.component";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-editor',
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.scss'],
  imports: [ImageContainerComponent, ButtonModule, ImageModule, Menu, ProgressBarModule, CommonModule, FormsModule, PopoverModule, UploadComponent, Stickers2Component, ImageContainerComponent]
})
export class EditorComponent implements OnInit {

  items: MenuItem[] | undefined;;
  imageService: ImageService;
  currentBase64: string = '';
  loading: boolean = false;
  @ViewChild('nstPopover') nstPopover!: Popover;
  @ViewChild('stickersDialog') stickersDialog!: Stickers2Component;
  @ViewChild('imageContainer') imageContainer!: ImageContainerComponent;
  
  removeBackground = (imageBase64: string): Observable<Image> => {
    return this.imageService.getCroppedImage(imageBase64);
  };

  getNSTImage = (imageBase64: string, nstImageBase64: string): Observable<Image> => {
    return this.imageService.getNSTImage(imageBase64, nstImageBase64);
  };

  constructor(
    imageService: ImageService,
    private cdr: ChangeDetectorRef
  ) { 
    this.imageService = imageService;
  }

  ngOnInit() {
    this.items = [
      {
        label: 'Opciones',
        items: [
          {
            label: 'Quitar fondo', 
            icon: 'pi pi-fw pi-trash', 
            command: () => {
              this.imageContainer.updateImage(this.removeBackground);
            }

          },
          {
            label: 'NST', 
            icon: 'pi pi-arrows-h', 
            command: (event) => {
              this.nstPopover.toggle(event.originalEvent);
            }
          },
          {
            label: 'Stickers', 
            icon: 'pi pi-images', 
            command: () => {
              this.stickersDialog.showStickersDialog(this.imageContainer.currentBase64);
            }
          }
        ]
      }
    ]
  }

  loadImage(imageBase64: string) {
    this.currentBase64 = imageBase64;
    this.cdr.detectChanges(); 
  }

  onNSTFileUpload(event: any) {
    const nstImageBase64 = event.imageBase64;
    this.imageContainer.updateImage(this.getNSTImage, nstImageBase64);
  }

}

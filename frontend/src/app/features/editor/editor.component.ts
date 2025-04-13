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
import { StickersComponent } from "../../components/stickers/stickers.component";
import { UploadComponent } from '../../components/upload/upload.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editor',
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.scss'],
  imports: [ButtonModule, ImageModule, Menu, ProgressBarModule, CommonModule, FormsModule, PopoverModule, UploadComponent, StickersComponent]
})
export class EditorComponent implements OnInit {

  items: MenuItem[] | undefined;;
  imageService: ImageService;
  currentBase64: string = '';
  loading: boolean = false;
  @ViewChild('nstPopover') nstPopover!: Popover;
  @ViewChild('stickersDialog') stickersDialog!: StickersComponent;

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
              this.removeBackground();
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
              this.stickersDialog.showStickersDialog(this.currentBase64);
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

  private handleImageResponse(response: Image) {
    this.loading = false;
    if (response.base64) {
      this.loadImage(response.base64);
    }
  }

  removeBackground() {
    this.loading = true;
    this.imageService.getCroppedImage(this.currentBase64).subscribe(
      (response) => this.handleImageResponse(response)
    );
  }

  onNSTFileUpload(event: any) {
    this.loading = true;
    const nstImageBase64 = event.imageBase64;
    this.imageService.getNSTImage(this.currentBase64, nstImageBase64).subscribe(
      (response) => this.handleImageResponse(response)
    );
  }

}

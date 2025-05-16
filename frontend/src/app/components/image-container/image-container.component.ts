import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { UploadComponent } from '../upload/upload.component';
import { ProgressBarModule } from 'primeng/progressbar';
import { CommonModule } from '@angular/common';
import { finalize, Observable } from 'rxjs';
import { Image } from '../../models/image.model';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-image-container',
  standalone: true,
  imports: [CommonModule, UploadComponent, ProgressBarModule, ButtonModule],
  templateUrl: './image-container.component.html',
  styleUrl: './image-container.component.scss'
})
export class ImageContainerComponent {

  @Input() isVideo: boolean = false;
  currentBase64: string = '';
  loading: boolean = false;

  constructor(private cdr: ChangeDetectorRef) {}

  loadImage(imageBase64: string) {
    this.currentBase64 = imageBase64;
    this.cdr.detectChanges(); 
  }

  getImage(): string {
    return this.currentBase64; 
  }

  clearImage() {
    this.currentBase64 = '';
    this.cdr.detectChanges(); 
  }

  updateImage(imageLoader: (...args: any[]) => Observable<Image>, ...args: any[]): void {
    console.log('Current Base64:', this.currentBase64);
    console.log('Args:', args);
    console.log('Args Length:', args.length);
    console.log('Args[0]:', args[0]);
    console.log(imageLoader(this.currentBase64, ...args))
    if (!imageLoader) {
      console.error('No imageLoader function provided!');
      return;
    }

    this.loading = true;

    imageLoader(this.currentBase64, ...args)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (response) => {
          this.currentBase64 = response.base64; // Assuming the backend returns a base64 string
        },
        error: (err) => {
          console.error('Error loading image:', err);
        }
      });
  }
}

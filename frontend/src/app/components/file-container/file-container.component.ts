import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { UploadComponent } from '../upload/upload.component';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CommonModule } from '@angular/common';
import { finalize, Observable } from 'rxjs';
import { Image } from '../../models/image.model';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-file-container',
  standalone: true,
  imports: [CommonModule, UploadComponent, ProgressSpinnerModule, ButtonModule],
  providers: [MessageService],
  templateUrl: './file-container.component.html',
  styleUrl: './file-container.component.scss'
})
export class FileContainerComponent {
  @Input() isVideo: boolean = false;
  @Input() testId?: string;
  @Input() altText: string = 'Imagen subida por el usuario';
  @Output() onImageLoaded = new EventEmitter<string>();
  @Output() onImageCleared = new EventEmitter<void>();
  currentBase64: string = '';
  loading: boolean = false;

  constructor(private cdr: ChangeDetectorRef, private messageService: MessageService) {}

  loadImage(imageBase64: string) {
    this.currentBase64 = imageBase64;
    this.onImageLoaded.emit(imageBase64);
    this.cdr.detectChanges(); 
  }

  getImage(): string {
    return this.currentBase64; 
  }

  clearFile() {
    this.currentBase64 = '';
    this.onImageCleared.emit();
    this.cdr.detectChanges(); 
  }

  updateImage(imageLoader: (...args: any[]) => Observable<Image>, ...args: any[]): void {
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
          this.messageService.add({severity: 'error', summary: 'Error en el procesamiento', detail: `Por favor, inténtelo de nuevo más tarde'}`})
        }
      });
  }
}

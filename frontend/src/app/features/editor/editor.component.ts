import { Component, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image/image.service';
import { ImageModule } from 'primeng/image';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CommonModule } from '@angular/common';
import { Popover, PopoverModule } from 'primeng/popover';
import { ColorPickerModule } from 'primeng/colorpicker';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CheckboxModule } from 'primeng/checkbox';
import { AccordionModule } from 'primeng/accordion';
import { Image } from '../../models/image.model';
import { FormsModule } from '@angular/forms';
import { FileContainerComponent } from "../../components/file-container/file-container.component";
import { Observable } from 'rxjs';

@Component({
  selector: 'app-editor',
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.scss'],
  imports: [FileContainerComponent, ButtonModule, ImageModule, ProgressSpinnerModule, CommonModule, FormsModule, PopoverModule, ColorPickerModule, SelectButtonModule, CheckboxModule, AccordionModule]
})
export class EditorComponent {
  selectedColor: any = { r: 255, g: 255, b: 255 };
  selectedScale: number = 2;
  upscalingEnabled: boolean = false;
  isProcessing: boolean = false;
  originalImageBase64: string = '';
  hasPerformedOperation: boolean = false;
  
  scaleOptions = [
    { label: 'x2', value: 2 },
    { label: 'x3', value: 3 },
    { label: 'x4', value: 4 }
  ];

  presetFilters = [
    { name: 'Sepia', value: 'sepia', description: 'Vintage, old photo', darkColor: '#2e1c0b', lightColor: '#d2b48c' },
    { name: 'Arctic Blue', value: 'arctic_blue', description: 'Cool, modern', darkColor: '#000000', lightColor: '#a7d4ff' },
    { name: 'Rose Pink', value: 'rose_pink', description: 'Soft, feminine, dreamy', darkColor: '#2a0000', lightColor: '#ff99cc' },
    { name: 'Emerald', value: 'emerald', description: 'Natural, fresh', darkColor: '#001f00', lightColor: '#a0ffc0' },
    { name: 'Sunset', value: 'sunset', description: 'Warm, sunset glow', darkColor: '#331000', lightColor: '#ffae42' },
    { name: 'Purple Haze', value: 'purple_haze', description: 'Surreal, dreamy vibe', darkColor: '#1a001a', lightColor: '#d4a6ff' },
    { name: 'Classic Gray', value: 'classic_gray', description: 'Clean grayscale tint', darkColor: '#000000', lightColor: '#cccccc' },
    { name: 'Gold Dust', value: 'gold_dust', description: 'Elegant, striking', darkColor: '#2c1a00', lightColor: '#ffd700' }
  ];
  
  @ViewChild('colorPopover') colorPopover!: Popover;
  @ViewChild('presetsPopover') presetsPopover!: Popover;
  @ViewChild('imageContainer') imageContainer!: FileContainerComponent;
  
  constructor(private imageService: ImageService) { }

  onImageLoaded(imageBase64: string) {
    this.originalImageBase64 = imageBase64;
    this.hasPerformedOperation = false;
  }

  onImageCleared() {
    this.originalImageBase64 = '';
    this.hasPerformedOperation = false;
  }

  removeBackground = (imageBase64: string): Observable<Image> => {
    this.markOperationPerformed();
    return this.imageService.getCroppedImage(imageBase64);
  };

  markOperationPerformed() {
    if (!this.hasPerformedOperation && this.imageContainer && this.imageContainer.currentBase64) {
      this.originalImageBase64 = this.imageContainer.currentBase64;
      this.hasPerformedOperation = true;
    }
  }

  applyBackgroundColor() {
    this.markOperationPerformed();
    const setBackgroundColorWithColor = (imageBase64: string): Observable<Image> => {
      const rgbColor = `${this.selectedColor.r},${this.selectedColor.g},${this.selectedColor.b}`;
      return this.imageService.setBackgroundColor(imageBase64, rgbColor);
    };
    
    this.imageContainer.updateImage(setBackgroundColorWithColor);
    this.colorPopover.hide();
  }

  applyFilter(filterType: string) {
    this.markOperationPerformed();
    const applyImageFilter = (imageBase64: string): Observable<Image> => {
      return this.imageService.applyFilter(imageBase64, filterType);
    };
    
    this.imageContainer.updateImage(applyImageFilter);
  }

  applyPresetFilter(filterValue: string) {
    if (filterValue) {
      this.applyFilter(filterValue);
    }
  }

  generateImage() {
    if (this.upscalingEnabled) {
      this.isProcessing = true;
      const callUpscale = (imageBase64: string): Observable<Image> => {
        return this.imageService.getUpscaledImage(imageBase64, this.selectedScale);
      };
      
      this.imageContainer.updateImage(callUpscale);
      setTimeout(() => {
        const checkLoading = setInterval(() => {
          if (!this.imageContainer.loading) {
            this.isProcessing = false;
            clearInterval(checkLoading);
            this.downloadCurrentImage();
          }
        }, 500);
      }, 1000);
    } 
    else {
      this.downloadCurrentImage();
    }
  }

  private downloadCurrentImage() {
    if (this.imageContainer && this.imageContainer.currentBase64) {
      const isPng = this.imageContainer.currentBase64.startsWith('data:image/png');
      const extension = isPng ? 'png' : 'jpg';
      const link = document.createElement('a');
      link.href = this.imageContainer.currentBase64;
      link.download = `imagen-editada.${extension}`;
      link.click();
    }
  }

  resetToOriginal() {
    if (this.originalImageBase64 && this.imageContainer) {
      this.imageContainer.currentBase64 = this.originalImageBase64;
      this.hasPerformedOperation = false;
    }
  }

  hasOriginalImage(): boolean {
    return this.hasPerformedOperation && !!this.originalImageBase64;
  }
}

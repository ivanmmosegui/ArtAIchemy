import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ImagePickerComponent, PickableImage } from '../image-picker/image-picker.component';
import { SingleImageViewerComponent } from '../single-image-viewer/single-image-viewer.component';
import { CommonModule } from '@angular/common';

export enum ResultFileType {
  PNG = 'png',
  JPEG = 'jpg',
  GIF = 'gif',
  MP4 = 'mp4'
}

@Component({
  selector: 'app-image-selector-wrapper',
  imports: [SingleImageViewerComponent, ImagePickerComponent, CommonModule],
  templateUrl: './image-selector-wrapper.component.html',
  styleUrl: './image-selector-wrapper.component.scss'
})
export class ImageSelectorWrapperComponent implements OnChanges {
  
  @Input() images: string[] = [];
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  mappedImages: PickableImage[] = []; // Adjust type as needed

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['images'] && changes['images'].currentValue) {
      this.mappedImages = this.images.map((imageBase64, index) => ({
        id: `img-${index}`,
        base64: imageBase64,
        selected: false 
      }));
    }
  }

  onPickConfirmed(pickedImages: PickableImage[]) {
    console.log('Imágenes seleccionadas:', pickedImages);
    
  }
}

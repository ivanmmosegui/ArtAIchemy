import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ImagePickerComponent, PickableFile } from '../image-picker/image-picker.component';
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
  
  @Input() files: string[] = [];
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  mappedFiles: PickableFile[] = []; // Adjust type as needed

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['files'] && changes['files'].currentValue) {
      console.log('Archivos recibidos:', changes['files'].currentValue);
      this.mappedFiles = this.files.map((imageBase64, index) => ({
        id: `file-${index}`,
        base64: imageBase64,
        selected: false 
      }));
    }
  }

  onPickConfirmed(pickedImages: PickableFile[]) {
    console.log('Imágenes seleccionadas:', pickedImages);
    
  }
}

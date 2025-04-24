import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export interface PickableImage {
  id: string;
  base64: string;
  selected: boolean;
  name?: string;
}

@Component({
  selector: 'app-image-picker',
  imports: [CommonModule, FormsModule],
  templateUrl: './image-picker.component.html',
  styleUrl: './image-picker.component.scss'
})
export class ImagePickerComponent {

    @Input() images: PickableImage[] = [];
    @Input() fileType: string = "";
    @Output() confirmedSelection = new EventEmitter<PickableImage[]>();
  
    pickImage(img: PickableImage): void {
      img.selected = !img.selected;
    }
  
    confirmPick(): void {
      const selectedImages = this.images.filter((img) => img.selected);
      this.confirmedSelection.emit(selectedImages);
    }
    
    async downloadPick() {
      const zip = new JSZip();
      const seleccionadas = this.images.filter(img => img.selected);
  
      seleccionadas.forEach((img, index) => {
        const base64Data = img.base64.replace(/^data:image\/\w+;base64,/, '');
        const nombre = (img.name?.trim() || img.id || `img-${index}`) + '.' + this.fileType;
        zip.file(nombre, base64Data, { base64: true });
      });
  
      const blob = await zip.generateAsync({ type: 'blob' });
      saveAs(blob, 'imagenes_seleccionadas.zip');
    }
  
    downloadPickedImage(img: PickableImage) {
      const name = img.name?.trim() || img.id;
      const link = document.createElement('a');
      link.href = img.base64;
      link.download = `${name}.${this.fileType}`;
      link.click();
    }
  
}

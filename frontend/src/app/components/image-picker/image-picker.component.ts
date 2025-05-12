import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export interface PickableFile {
  id: string;
  base64: string;
  selected: boolean;
  name?: string;
  isVideo?: boolean;
}

@Component({
  selector: 'app-image-picker',
  imports: [CommonModule, FormsModule],
  templateUrl: './image-picker.component.html',
  styleUrl: './image-picker.component.scss'
})
export class ImagePickerComponent {

    @Input() files: PickableFile[] = [];
    @Input() fileType: string = "";
    @Output() confirmedSelection = new EventEmitter<PickableFile[]>();
  
    pickFile(img: PickableFile): void {
      img.selected = !img.selected;
    }
  
    confirmPick(): void {
      const selectedImages = this.files.filter((img) => img.selected);
      this.confirmedSelection.emit(selectedImages);
    }
    
    async downloadPick() {
      const zip = new JSZip();
      const seleccionadas = this.files.filter(img => img.selected);
  
      seleccionadas.forEach((img, index) => {
        // const prefixFileType = img.isVideo ? 'video' : 'image';
        // const prefixAlias = img.isVideo ? 'mp4' : 'img';
        const base64Data = img.base64.replace(new RegExp(`^data:image\/\\w+;base64,`), '');
        const filename = (img.name?.trim() || img.id || `image-${index}`) + '.' + this.fileType;
        zip.file(filename, base64Data, { base64: true });
      });
  
      const blob = await zip.generateAsync({ type: 'blob' });
      saveAs(blob, 'imagenes_seleccionadas.zip');
    }
  
    downloadPickedFile(file: PickableFile) {
      const name = file.name?.trim() || file.id;
      const link = document.createElement('a');
      link.href = file.base64;
      link.download = `${name}.${this.fileType}`;
      link.click();
    }
  
}

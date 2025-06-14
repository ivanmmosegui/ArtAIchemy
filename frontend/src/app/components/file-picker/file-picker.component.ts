import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { PickableFile, ResultFileType } from '../../api/types';
import { ImageModule } from 'primeng/image';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'app-file-picker',
  imports: [CommonModule, FormsModule, ImageModule, CheckboxModule],
  templateUrl: './file-picker.component.html',
  styleUrl: './file-picker.component.scss'
})
export class FilePickerComponent {

    @Input() files: PickableFile[] = [];
    @Input() fileType: ResultFileType = ResultFileType.PNG;
  
    pickFile(file: PickableFile): void {
      file.selected = !file.selected;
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

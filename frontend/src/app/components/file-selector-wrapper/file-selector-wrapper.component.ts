import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FilePickerComponent } from '../file-picker/file-picker.component';
import { SingleFileViewerComponent } from '../single-file-viewer/single-file-viewer.component';
import { CommonModule } from '@angular/common';
import { PickableFile, ResultFileType } from '../../api/types';

@Component({
  selector: 'app-file-selector-wrapper',
  imports: [SingleFileViewerComponent, FilePickerComponent, CommonModule],
  templateUrl: './file-selector-wrapper.component.html',
  styleUrl: './file-selector-wrapper.component.scss'
})
export class FileSelectorWrapperComponent implements OnChanges {
  
  @Input() files: string[] = [];
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  @Input() filename = "";
  @Input() isFilenameGiven: boolean = false;
  mappedFiles: PickableFile[] = [];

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
}

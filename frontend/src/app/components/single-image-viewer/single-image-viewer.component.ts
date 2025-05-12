import { Component, Input, OnInit } from '@angular/core';
import { PickableFile } from '../image-picker/image-picker.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ResultFileType } from '../image-selector-wrapper/image-selector-wrapper.component';

@Component({
  selector: 'app-single-image-viewer',
  imports: [FormsModule, CommonModule],
  templateUrl: './single-image-viewer.component.html',
  styleUrl: './single-image-viewer.component.scss'
})
export class SingleImageViewerComponent implements OnInit{
  @Input() file!: PickableFile;
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  filename: string = 'imagen';
  isVideo: boolean = false;

  ngOnInit() {
    if (this.file) {
      this.isVideo = this.fileType === ResultFileType.MP4;
      console.log(this.isVideo ? 'Es un video' : 'No es un video');
      console.log(this.file);
    }
  }

  downloadFile() {
    const link = document.createElement('a');
    link.href = this.file.base64;
    link.download = `${this.filename || this.file.id}.${this.fileType}`;
    link.click();
  }
}

import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ResultFileType } from '../image-selector-wrapper/image-selector-wrapper.component';
import { PickableFile } from '../../api/types';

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
    }
  }

  downloadFile() {
    const link = document.createElement('a');
    link.href = this.file.base64;
    link.download = `${this.filename || this.file.id}.${this.fileType}`;
    link.click();
  }
}

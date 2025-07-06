import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ImageModule } from 'primeng/image';
import { PickableFile, ResultFileType } from '../../api/types';

@Component({
  selector: 'app-single-file-viewer',
  imports: [FormsModule, CommonModule, ImageModule],
  templateUrl: './single-file-viewer.component.html',
  styleUrl: './single-file-viewer.component.scss'
})
export class SingleFileViewerComponent implements OnInit{
  @Input() file!: PickableFile;
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  @Input() inputFilename?: string;
  @Input() isFilenameGiven : boolean = false;
  filename: string = 'imagen';
  isVideo: boolean = false;

  ngOnInit() {
    if (this.file) {
      this.isVideo = this.fileType === ResultFileType.MP4;
    }
    if (this.inputFilename) {
      console.log("Inputfilename: ", this.inputFilename)
      this.filename = this.inputFilename;
    }
  }

  downloadFile() {
    const link = document.createElement('a');
    link.href = this.file.base64;
    link.download = `${this.filename || this.file.id}.${this.fileType}`;
    link.click();
  }
}
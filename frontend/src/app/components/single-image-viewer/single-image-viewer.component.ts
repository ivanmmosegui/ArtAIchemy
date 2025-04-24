import { Component, Input } from '@angular/core';
import { PickableImage } from '../image-picker/image-picker.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-single-image-viewer',
  imports: [FormsModule],
  templateUrl: './single-image-viewer.component.html',
  styleUrl: './single-image-viewer.component.scss'
})
export class SingleImageViewerComponent {
  @Input() image!: PickableImage;
  @Input() fileType: string = "";
  imageName: string = 'imagen';

  downloadImage() {
    const link = document.createElement('a');
    link.href = this.image.base64;
    link.download = `${this.imageName || this.image.id}.${this.fileType}`;
    link.click();
  }
}

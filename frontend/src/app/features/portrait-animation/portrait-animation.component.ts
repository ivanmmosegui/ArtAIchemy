import { Component, ViewChild } from '@angular/core';
import { ImageContainerComponent } from '../../components/image-container/image-container.component';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SplitterModule } from 'primeng/splitter';
import { ImageSelectorWrapperComponent, ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image.service';
import { first } from 'rxjs';

@Component({
  selector: 'app-portrait-animation',
  imports: [ImageContainerComponent, DialogModule, ProgressSpinnerModule, SplitterModule, ImageSelectorWrapperComponent, ButtonModule],
  templateUrl: './portrait-animation.component.html',
  styleUrl: './portrait-animation.component.scss'
})
export class PortraitAnimationComponent {

  @ViewChild('imageContainer1') imageContainer1!: ImageContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: ImageContainerComponent;

  previewDialogVisible: boolean = false;
  loadingResults: boolean = false;
  resultBase64: string = '';
  resultFileType : ResultFileType = ResultFileType.MP4;

  constructor(private imageService: ImageService) { }

  showPreviewDialog(show: boolean) {
    if (show) {
      this.previewDialogVisible = true;
      this.loadingResults = true;
      this.imageService.generatePortraitAnimation(this.imageContainer1.currentBase64, this.imageContainer2.currentBase64).pipe(first()).subscribe((response) => {
        this.loadingResults = false;
        this.resultBase64 = response.base64;
      });
    }
    else {
      this.previewDialogVisible = false;
      this.resultBase64 = '';
    }
  }

  generateAnimation() {
    this.showPreviewDialog(true);
  }
}

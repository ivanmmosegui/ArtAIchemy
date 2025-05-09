import { Component, ViewChild } from '@angular/core';
import { ImageContainerComponent } from '../../components/image-container/image-container.component';
import { SplitterModule } from 'primeng/splitter';
import { ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image.service';
import { Observable } from 'rxjs';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';

@Component({
  selector: 'app-portrait-animation',
  imports: [
    ImageContainerComponent,
    SplitterModule,
    ButtonModule,
    ResultsDialogComponent
  ],
  templateUrl: './portrait-animation.component.html',
  styleUrl: './portrait-animation.component.scss'
})
export class PortraitAnimationComponent {

  @ViewChild('imageContainer1') imageContainer1!: ImageContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: ImageContainerComponent;

  previewDialogVisible: boolean = false;
  resultFileType: ResultFileType = ResultFileType.MP4;
  serviceCall: Observable<any> | null = null;

  constructor(private imageService: ImageService) { }

  generateAnimation() {
    this.previewDialogVisible = true;
    this.serviceCall = this.imageService.generatePortraitAnimation(
      this.imageContainer1.currentBase64, 
      this.imageContainer2.currentBase64
    );
  }
}

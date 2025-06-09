import { Component, ViewChild } from '@angular/core';
import { FileContainerComponent } from '../../components/file-container/file-container.component';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image/image.service';
import { Observable } from 'rxjs';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';
import { ResultFileType } from '../../api/types';

@Component({
  selector: 'app-portrait-animation',
  imports: [
    FileContainerComponent,
    ButtonModule,
    ResultsDialogComponent
  ],
  templateUrl: './portrait-animation.component.html',
  styleUrl: './portrait-animation.component.scss'
})
export class PortraitAnimationComponent {

  @ViewChild('imageContainer1') imageContainer1!: FileContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: FileContainerComponent;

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

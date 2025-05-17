import { Component, ViewChild } from '@angular/core';
import { ImageContainerComponent } from '../../components/image-container/image-container.component';
import { SplitterModule } from 'primeng/splitter';
import { ButtonModule } from 'primeng/button';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';
import { ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';
import { Observable } from 'rxjs';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-nst',
  imports: [
      ImageContainerComponent,
      SplitterModule,
      ButtonModule,
      ResultsDialogComponent
  ],
  templateUrl: './nst.component.html',
  styleUrl: './nst.component.scss'
})
export class NstComponent {

  @ViewChild('imageContainer1') imageContainer1!: ImageContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: ImageContainerComponent;

  previewDialogVisible: boolean = false;
  resultFileType: ResultFileType = ResultFileType.PNG;
  serviceCall: Observable<any> | null = null;

  constructor(private imageService: ImageService) { }

  applyNST() {
    this.previewDialogVisible = true;
    this.serviceCall = this.imageService.getNSTImage(
      this.imageContainer1.currentBase64, 
      this.imageContainer2.currentBase64
    );
  }

}

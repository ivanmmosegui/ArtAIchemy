import { Component, ViewChild } from '@angular/core';
import { FileContainerComponent } from '../../components/file-container/file-container.component';
import { ButtonModule } from 'primeng/button';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';
import { ResultFileType } from '../../api/types';
import { Observable } from 'rxjs';
import { ImageService } from '../../services/image/image.service';

@Component({
  selector: 'app-nst',
  imports: [
      FileContainerComponent,
      ButtonModule,
      ResultsDialogComponent
  ],
  templateUrl: './nst.component.html',
  styleUrl: './nst.component.scss'
})
export class NstComponent {

  @ViewChild('imageContainer1') imageContainer1!: FileContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: FileContainerComponent;

  previewDialogVisible: boolean = false;
  resultFileType: ResultFileType = ResultFileType.PNG;
  serviceCall: Observable<any> | null = null;

  constructor(private imageService: ImageService) { }

  applyNST() {
    this.previewDialogVisible = true;
    this.serviceCall = this.imageService.generateNSTImage(
      this.imageContainer1.currentBase64, 
      this.imageContainer2.currentBase64
    );
  }

}

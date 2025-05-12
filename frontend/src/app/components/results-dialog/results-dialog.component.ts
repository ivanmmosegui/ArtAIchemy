import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ButtonModule } from 'primeng/button';
import { Observable } from 'rxjs';
import { ImageService } from '../../services/image.service';
import { ResultFileType, ImageSelectorWrapperComponent } from '../image-selector-wrapper/image-selector-wrapper.component';

@Component({
  selector: 'app-results-dialog',
  imports: [CommonModule, DialogModule, ProgressSpinnerModule, ButtonModule, ImageSelectorWrapperComponent],
  templateUrl: './results-dialog.component.html',
  styleUrl: './results-dialog.component.scss'
})
export class ResultsDialogComponent {
  @Input() visible: boolean = false;
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  @Input() dialogTitle: string = 'Resultado';
  @Input() width: string = '80vw';
  @Input() height: string = '80vh';
  
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() resultGenerated = new EventEmitter<string | string[]>();

  loading: boolean = false;
  resultBase64List: string[] = [];
  
  get resultBase64(): string {
    return this.resultBase64List.length > 0 ? this.resultBase64List[0] : '';
  }

  constructor(private imageService: ImageService) {}

  @Input() set executeService(serviceCall: Observable<any> | null) {
    if (serviceCall) {
      this.loading = true;
      this.resultBase64List = [];
      
      serviceCall.subscribe({
        next: (response) => {
          this.loading = false;
          
          if (response.base64) {
            // Single image response
            console.log("hi");
            this.resultBase64List = [response.base64];
            this.resultGenerated.emit(response.base64);
          } else if (response.base64List && response.base64List.length > 0) {
            // Multiple images response
            this.resultBase64List = response.base64List;
            this.resultGenerated.emit(response.base64List);
          }
        },
        error: (error) => {
          console.error('Error generating result:', error);
          this.loading = false;
        }
      });
    }
  }

  closeDialog() {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  // confirmDialog() {
  //   this.closeDialog();
  // }
}

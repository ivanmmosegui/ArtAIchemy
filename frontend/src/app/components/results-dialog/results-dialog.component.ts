import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ButtonModule } from 'primeng/button';
import { Observable } from 'rxjs';
import { FileSelectorWrapperComponent } from '../file-selector-wrapper/file-selector-wrapper.component';
import { ResultFileType } from '../../api/types';

@Component({
  selector: 'app-results-dialog',
  imports: [CommonModule, DialogModule, ProgressSpinnerModule, ButtonModule, FileSelectorWrapperComponent],
  templateUrl: './results-dialog.component.html',
  styleUrl: './results-dialog.component.scss'
})
export class ResultsDialogComponent {
  @Input() visible: boolean = false;
  @Input() fileType: ResultFileType = ResultFileType.PNG;
  @Input() dialogTitle: string = 'Resultado';
  @Input() width: string = '80vw';
  @Input() height: string = '80vh';
  @Input() filename: string = 'archivo';
  @Input() isFilenameGiven: boolean = false;
  
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() resultGenerated = new EventEmitter<string | string[]>();

  loading: boolean = false;
  resultBase64List: string[] = [];
  errorMessage: string | null = null;

  constructor() {}

  @Input() set executeService(serviceCall: Observable<any> | null) {
    if (serviceCall) {
      this.loading = true;
      this.resultBase64List = [];
      this.errorMessage = null;
      serviceCall.subscribe({
        next: (response) => {
          this.loading = false;
          this.errorMessage = null;
          if (response.base64) {
            this.resultBase64List = [response.base64];
            this.resultGenerated.emit(response.base64);
          } else if (response.base64List && response.base64List.length > 0) {
            this.resultBase64List = response.base64List;
            this.resultGenerated.emit(response.base64List);
          }
        },
        error: (error) => {
          console.error('Error generating result:', error);
          this.loading = false;
          this.resultBase64List = [];
          this.errorMessage = 'No se pudo generar el resultado. Inténtalo de nuevo.';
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

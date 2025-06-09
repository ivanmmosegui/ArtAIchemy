import { Component } from '@angular/core';
import { StereoscopyComponent } from './stereoscopy.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ImageService } from '../../services/image/image.service';
import { StereoscopyForm } from '../../api/types';
import { Observable } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-stereoscopy-test-wrapper',
  template: '', // No need to render anything for testing
  imports: [ReactiveFormsModule],
})
export class StereoscopyTestWrapperComponent extends StereoscopyComponent {
  
  override previewDialogVisible = false;
  override serviceCall: Observable<any> | null = null;

  constructor(
    protected override fb: FormBuilder, 
    protected override imageService: ImageService
  ) {
    super(fb, imageService);
  }

  override showPreviewDialog(show: boolean): void {
    if (show) {
      this.previewDialogVisible = true;
      const stereoscopyForm = this.createStereoscopyForm(this.form.value);
      this.serviceCall = this.imageService.generateStereoscopy(
        this.imageContainer1.currentBase64, 
        this.imageContainer2.currentBase64, 
        stereoscopyForm
      );
    } else {
      this.previewDialogVisible = false;
      this.serviceCall = null;
    }
  }

  override createStereoscopyForm(formValue: any): StereoscopyForm {
    return {
      firstStep: {
        fileType: formValue.firstStep.fileType,
        borderColor: formValue.firstStep.borderColor,
        borderColorAlpha: formValue.firstStep.borderColorAlpha,
        borderWidth: formValue.firstStep.borderWidth,
      },
      sideBySide: formValue.sideBySide ? {
        type: formValue.sideBySide.type,
        squash: formValue.sideBySide.squash,
        dividerWidth: formValue.sideBySide.dividerWidth,
      } : undefined,
      anaglyph: formValue.anaglyph ? {
        method: formValue.anaglyph.method,
        colorScheme: formValue.anaglyph.colorScheme,
        lumaCoding: formValue.anaglyph.lumaCoding,
      } : undefined,
      wiggleGif: formValue.wiggleGif ? {
        duration: formValue.wiggleGif.duration,
      } : undefined,
      finalStep: {
        outputFilename: formValue.finalStep.outputFilename,
        outputFormat: formValue.finalStep.outputFormat,
      },
    };
  }
}

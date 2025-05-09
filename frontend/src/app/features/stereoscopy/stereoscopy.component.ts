import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectChangeEvent, SelectModule } from 'primeng/select';
import { SplitterModule } from 'primeng/splitter';
import { StepList, StepperModule } from 'primeng/stepper';
import { ColorPickerModule } from 'primeng/colorpicker';
import { SliderModule } from 'primeng/slider';
import { ImageContainerComponent } from "../../components/image-container/image-container.component";
import { first } from 'rxjs';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { DialogModule } from 'primeng/dialog';
import { ImageService } from '../../services/image.service';
import { StereoscopyForm } from '../../api/types';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ImageSelectorWrapperComponent } from "../../components/image-selector-wrapper/image-selector-wrapper.component";
import { Observable } from 'rxjs';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';

@Component({
  selector: 'app-stereoscopy',
  imports: [
    SplitterModule, 
    InputGroupModule, 
    InputGroupAddonModule, 
    StepperModule, 
    SelectButtonModule, 
    SelectModule, 
    CommonModule, 
    ReactiveFormsModule, 
    CheckboxModule, 
    InputTextModule, 
    ButtonModule, 
    InputNumberModule, 
    ColorPickerModule, 
    SliderModule, 
    ImageContainerComponent,
    ResultsDialogComponent
  ],
  templateUrl: './stereoscopy.component.html',
  styleUrl: './stereoscopy.component.scss'
})
export class StereoscopyComponent {

  @ViewChild('imageContainer1') imageContainer1!: ImageContainerComponent;
  @ViewChild('imageContainer2') imageContainer2!: ImageContainerComponent;

  previewDialogVisible: boolean = false;
  serviceCall: Observable<any> | null = null;

  readonly GIF_FILETYPE_VALUE = 'wiggle-gif';
  readonly GIF_FORMAT_VALUE = 'gif';

  form!: FormGroup;
  selectedFileType!: FormSelectOption;
  fileTypes!: FormSelectOption[];

  selectedOutputFormat!: FormSelectOption;
  outputFormats!: FormSelectOption[];

  selectedViewType!: FormSelectOption;
  viewTypes!: FormSelectOption[];

  selectedMethod!: FormSelectOption;
  methods!: FormSelectOption[];

  selectedColorScheme!: FormSelectOption;
  colorSchemes!: FormSelectOption[];

  selectedLumaCoding!: FormSelectOption;
  lumaCodings!: FormSelectOption[];

  constructor(private fb: FormBuilder, private imageService: ImageService) {}

  ngOnInit() {
    this.form = this.fb.group({

      firstStep: this.fb.group({
        fileType: ['side-by-side', Validators.required],
        borderColor: [{ r: 0, g: 0, b: 0 }, Validators.required],
        borderColorAlpha: [1, Validators.required],
        borderWidth: [1, Validators.required],
      }),

      sideBySide: this.fb.group({
        type: ['parallel', Validators.required],
        squash: [false],
        dividerWidth: [0, Validators.required],
      }),

      anaglyph: this.fb.group({
        method: ['gray', Validators.required],
        colorScheme: ['red-cyan', Validators.required],
        lumaCoding: ['rgb', Validators.required],
      }),

      wiggleGif: this.fb.group({
        duration: [1000, Validators.required],
      }),

      finalStep: this.fb.group({
        outputFilename: ['output', Validators.required],
        outputFormat: ['png', Validators.required]
      }),

    });

    
    this.fileTypes = [
      { label: 'Lado a lado', value: 'side-by-side' },
      { label: 'Anaglifo (método Dubois)', value: 'anaglyph' },
      { label: 'Wiggle GIF', value: this.GIF_FILETYPE_VALUE }
    ];

    
    this.outputFormats = [
      { label: 'PNG', value: 'png' },
      { label: 'JPG', value: 'jpg' },
      { label: 'GIF', value: this.GIF_FORMAT_VALUE }
    ];

    
    this.viewTypes = [
      { label: 'Entrelazado horizontal', value: 'cross-eye' },
      { label: 'Paralelo', value: 'parallel' },
      { label: 'Arriba-abajo', value: 'over-under' },
      { label: 'Entrelazado vertical', value: 'under-over' }
    ];

    this.methods = [
      { label: 'Gris', value: 'gray' },
      { label: 'Color', value: 'color' },
      { label: 'Medio color', value: 'half-color' },
      { label: 'Wimmer', value: 'wimmer' },
      { label: 'Dubois', value: 'dubois' }
    ];

    this.colorSchemes = [
      // { label: 'Red-Green', value: 'red-green' },
      // { label: 'Red-Blue', value: 'red-blue' },
      { label: 'Red-Cyan', value: 'red-cyan' },
      { label: 'Green-Magenta', value: 'green-magenta' },
      { label: 'Amber-Blue', value: 'amber-blue' }
      // { label: 'Magenta-Cyan', value: 'magenta-cyan' }
    ];

    this.lumaCodings = [
      { label: 'RGB', value: 'rgb' },
      { label: 'Rec-601', value: 'rec601' },
      { label: 'Rec709', value: 'rec709' }
    ];

    this.selectedFileType = this.fileTypes[0];
    this.selectedOutputFormat = this.outputFormats[0];
    this.selectedViewType = this.viewTypes[0];
    this.selectedMethod = this.methods[0];
    this.selectedColorScheme = this.colorSchemes[0];
    this.selectedLumaCoding = this.lumaCodings[0];
    this.selectedViewType = this.viewTypes[0];
  }

  submit() {
    console.log('Form submitted:', this.form.value);
  }
  
  get firstStepGroup(): FormGroup {
    return this.form.get('firstStep') as FormGroup;
  }
  
  get sideBySideGroup(): FormGroup {
    return this.form.get('sideBySide') as FormGroup;
  }
  
  get anaglyphGroup(): FormGroup {
    return this.form.get('anaglyph') as FormGroup;
  }
  
  get wiggleGifGroup(): FormGroup {
    return this.form.get('wiggleGif') as FormGroup;
  }
  
  get finalStepGroup(): FormGroup {
    return this.form.get('finalStep') as FormGroup;
  }
  
  get imageOutputFormats(): FormSelectOption[] {
    return this.outputFormats.filter(format => format.value !== this.GIF_FORMAT_VALUE);
  }

  onFileTypeChange(event: SelectChangeEvent) {
    if (event.value.value === this.GIF_FILETYPE_VALUE) {
      this.finalStepGroup.get('outputFormat')?.setValue(this.GIF_FORMAT_VALUE);
    }
    else {
      if (this.finalStepGroup.get('outputFormat')?.value === this.GIF_FORMAT_VALUE) {
        this.finalStepGroup.get('outputFormat')?.setValue('png');
      }
    }
  }

  showPreviewDialog(show: boolean) {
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

  createStereoscopyForm(formValue: any): StereoscopyForm {
    const newStereoscopyForm: StereoscopyForm = {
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
    return newStereoscopyForm;
  }
}

export interface FormSelectOption { 
  label: string;
  value: string | number;
}

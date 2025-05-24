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

  // Centralized literal data for reusability and maintainability
  readonly literalData = {
    form: {
      firstStep: {
        fileType: 'side-by-side',
        borderColor: { r: 0, g: 0, b: 0 },
        borderColorAlpha: 1,
        borderWidth: 1
      },
      sideBySide: {
        type: 'parallel',
        squash: false,
        dividerWidth: 0
      },
      anaglyph: {
        method: 'gray',
        colorScheme: 'red-cyan',
        lumaCoding: 'rgb'
      },
      wiggleGif: {
        duration: 1000
      },
      finalStep: {
        outputFilename: 'output',
        outputFormat: 'png'
      }
    },
    options: {
      fileTypes: [
        { label: 'Lado a lado', value: 'side-by-side' },
        { label: 'Anaglifo (método Dubois)', value: 'anaglyph' },
        { label: 'Wiggle GIF', value: 'wiggle-gif' }
      ],
      outputFormats: [
        { label: 'PNG', value: 'png' },
        { label: 'JPG', value: 'jpg' },
        { label: 'GIF', value: 'gif' }
      ],
      viewTypes: [
        { label: 'Entrelazado horizontal', value: 'cross-eye' },
        { label: 'Paralelo', value: 'parallel' },
        { label: 'Arriba-abajo', value: 'over-under' },
        { label: 'Entrelazado vertical', value: 'under-over' }
      ],
      methods: [
        { label: 'Gris', value: 'gray' },
        { label: 'Color', value: 'color' },
        { label: 'Medio color', value: 'half-color' },
        { label: 'Wimmer', value: 'wimmer' },
        { label: 'Dubois', value: 'dubois' }
      ],
      colorSchemes: [
        { label: 'Red-Cyan', value: 'red-cyan' },
        { label: 'Green-Magenta', value: 'green-magenta' },
        { label: 'Amber-Blue', value: 'amber-blue' }
      ],
      lumaCodings: [
        { label: 'RGB', value: 'rgb' },
        { label: 'Rec-601', value: 'rec601' },
        { label: 'Rec709', value: 'rec709' }
      ]
    }
  };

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

  constructor(protected fb: FormBuilder, protected imageService: ImageService) {}

  ngOnInit() {
    this.form = this.fb.group({

      firstStep: this.fb.group({
        fileType: [this.literalData.form.firstStep.fileType, Validators.required],
        borderColor: [this.literalData.form.firstStep.borderColor, Validators.required],
        borderColorAlpha: [this.literalData.form.firstStep.borderColorAlpha, Validators.required],
        borderWidth: [this.literalData.form.firstStep.borderWidth, Validators.required],
      }),

      sideBySide: this.fb.group({
        type: [this.literalData.form.sideBySide.type, Validators.required],
        squash: [this.literalData.form.sideBySide.squash],
        dividerWidth: [this.literalData.form.sideBySide.dividerWidth, Validators.required],
      }),

      anaglyph: this.fb.group({
        method: [this.literalData.form.anaglyph.method, Validators.required],
        colorScheme: [this.literalData.form.anaglyph.colorScheme, Validators.required],
        lumaCoding: [this.literalData.form.anaglyph.lumaCoding, Validators.required],
      }),

      wiggleGif: this.fb.group({
        duration: [this.literalData.form.wiggleGif.duration, Validators.required],
      }),

      finalStep: this.fb.group({
        outputFilename: [this.literalData.form.finalStep.outputFilename, Validators.required],
        outputFormat: [this.literalData.form.finalStep.outputFormat, Validators.required]
      }),

    });

    // Use option values from literalData
    this.fileTypes = this.literalData.options.fileTypes;
    this.outputFormats = this.literalData.options.outputFormats;
    this.viewTypes = this.literalData.options.viewTypes;
    this.methods = this.literalData.options.methods;
    this.colorSchemes = this.literalData.options.colorSchemes;
    this.lumaCodings = this.literalData.options.lumaCodings;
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

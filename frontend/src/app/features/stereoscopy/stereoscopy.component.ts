import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { SplitterModule } from 'primeng/splitter';
import { StepperModule } from 'primeng/stepper';

@Component({
  selector: 'app-stereoscopy',
  imports: [SplitterModule, StepperModule, SelectModule, CommonModule, ReactiveFormsModule, CheckboxModule, InputTextModule, ButtonModule, InputNumberModule],
  templateUrl: './stereoscopy.component.html',
  styleUrl: './stereoscopy.component.scss'
})
export class StereoscopyComponent {
  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      fileType: ['side-by-side'],
      outputFilename: ['output'],
      outputFormat: ['png'],
      borderColor: ['rgba(0,0,0,1)'],
      borderWidth: [1],

      sideBySide: this.fb.group({
        type: ['parallel'],
        squash: [false],
        dividerWidth: [0],
      }),

      anaglyph: this.fb.group({
        method: ['gray'],
        colorScheme: ['red-cyan'],
        lumaCoding: ['rgb'],
      }),

      wiggleGif: this.fb.group({
        duration: [1000],
      }),
    });
  }

  submit() {
    console.log('Form submitted:', this.form.value);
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
  
}

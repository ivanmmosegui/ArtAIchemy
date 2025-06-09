jest.mock('primeng/splitter', () => ({}));
jest.mock('primeng/stepper', () => ({}));
jest.mock('primeng/colorpicker', () => ({}));
jest.mock('primeng/inputnumber', () => ({}));
jest.mock('primeng/inputtext', () => ({}));
jest.mock('primeng/checkbox', () => ({}));
jest.mock('primeng/select', () => ({}));
jest.mock('primeng/selectbutton', () => ({}));
jest.mock('primeng/button', () => ({}));
jest.mock('primeng/inputgroup', () => ({}));
jest.mock('primeng/inputgroupaddon', () => ({}));
jest.mock('primeng/dialog', () => ({}));
jest.mock('primeng/progressspinner', () => ({}));

import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ImageService } from '../../services/image/image.service';
import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { StereoscopyTestWrapperComponent } from './stereoscopy-test-wrapper.component';
import { FileContainerComponent } from '../../components/file-container/file-container.component';

describe('SteroscopyComponent', () => {
  let spectator: Spectator<StereoscopyTestWrapperComponent>;
  let imageServiceMock: jest.Mocked<ImageService>;

  const mockLeftImageBase64 = 'data:image/png;base64,LeftBase64String';
  const mockRightImageBase64 = 'data:image/png;base64,RightBase64String';
  const mockResultBase64 = 'data:image/png;base64,ResultBase64String';
  
  const createComponent = createComponentFactory({
    component: StereoscopyTestWrapperComponent,
    shallow: true,
    mocks: [ImageService],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
    imageServiceMock = TestBed.inject(ImageService) as jest.Mocked<ImageService>;
    
    imageServiceMock.generateStereoscopy.mockReturnValue(of({
      base64: mockResultBase64
    }));
    spectator.component.imageContainer1 = { currentBase64: mockLeftImageBase64 } as FileContainerComponent;
    spectator.component.imageContainer2 = { currentBase64: mockRightImageBase64 } as FileContainerComponent;
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería inicializar con los valores predeterminados', () => {
    expect(spectator.component.previewDialogVisible).toBeFalsy();
    expect(spectator.component.serviceCall).toBeNull();
  });
  
  it('debería inicializar todas los valores de cada combobox correctamente', () => {
    const literalData = spectator.component.literalData;
    
    expect(spectator.component.fileTypes.length).toBe(literalData.options.fileTypes.length);
    literalData.options.fileTypes.forEach((fileType, index) => {
      expect(spectator.component.fileTypes[index].value).toBe(fileType.value);
    });
    
    expect(spectator.component.outputFormats.length).toBe(literalData.options.outputFormats.length);
    literalData.options.outputFormats.forEach((format, index) => {
      expect(spectator.component.outputFormats[index].value).toBe(format.value);
    });
    
    expect(spectator.component.viewTypes.length).toBe(literalData.options.viewTypes.length);
    literalData.options.viewTypes.forEach((viewType, index) => {
      expect(spectator.component.viewTypes[index].value).toBe(viewType.value);
    });

    expect(spectator.component.methods.length).toBe(literalData.options.methods.length);
    literalData.options.methods.forEach((method, index) => {
      expect(spectator.component.methods[index].value).toBe(method.value);
    });

    expect(spectator.component.colorSchemes.length).toBe(literalData.options.colorSchemes.length);
    literalData.options.colorSchemes.forEach((colorScheme, index) => {
      expect(spectator.component.colorSchemes[index].value).toBe(colorScheme.value);
    });

    expect(spectator.component.lumaCodings.length).toBe(literalData.options.lumaCodings.length);
    literalData.options.lumaCodings.forEach((lumaCoding, index) => {
      expect(spectator.component.lumaCodings[index].value).toBe(lumaCoding.value);
    });
  });

  it('debería inicializar el formulario con los grupos y valores correctos', () => {
    expect(spectator.component.form.get('firstStep')).toBeTruthy();
    expect(spectator.component.form.get('sideBySide')).toBeTruthy();
    expect(spectator.component.form.get('anaglyph')).toBeTruthy();
    expect(spectator.component.form.get('wiggleGif')).toBeTruthy();
    expect(spectator.component.form.get('finalStep')).toBeTruthy();
    
    const literalData = spectator.component.literalData;
    
    const firstStep = spectator.component.firstStepGroup.value;
    expect(firstStep.fileType).toBe(literalData.form.firstStep.fileType);
    expect(firstStep.borderColor).toBe(literalData.form.firstStep.borderColor);
    expect(firstStep.borderColorAlpha).toBe(literalData.form.firstStep.borderColorAlpha);
    expect(firstStep.borderWidth).toBe(literalData.form.firstStep.borderWidth);
    
    const sideBySide = spectator.component.sideBySideGroup.value;
    expect(sideBySide.type).toBe(literalData.form.sideBySide.type);
    expect(sideBySide.squash).toBe(literalData.form.sideBySide.squash);
    expect(sideBySide.dividerWidth).toBe(literalData.form.sideBySide.dividerWidth);
    
    const anaglyph = spectator.component.anaglyphGroup.value;
    expect(anaglyph.method).toBe(literalData.form.anaglyph.method);
    expect(anaglyph.colorScheme).toBe(literalData.form.anaglyph.colorScheme);
    expect(anaglyph.lumaCoding).toBe(literalData.form.anaglyph.lumaCoding);
    
    const wiggleGif = spectator.component.wiggleGifGroup.value;
    expect(wiggleGif.duration).toBe(literalData.form.wiggleGif.duration);
    
    const finalStep = spectator.component.finalStepGroup.value;
    expect(finalStep.outputFilename).toBe(literalData.form.finalStep.outputFilename);
    expect(finalStep.outputFormat).toBe(literalData.form.finalStep.outputFormat);
  });

  it('debería mostrar y ocultar el diálogo de resultados correctamente', () => {
    spectator.component.showPreviewDialog(true);
    expect(spectator.component.previewDialogVisible).toBeTruthy();
    
    spectator.component.showPreviewDialog(false);
    expect(spectator.component.previewDialogVisible).toBeFalsy();
  });

  it('debería obtener el estereograma tras llamar al servicio', () => {
    let capturedResult: string | undefined;
    spectator.component.showPreviewDialog(true);
    const serviceCall = spectator.component.serviceCall;
    if (serviceCall) {
      serviceCall.subscribe(result => {
        capturedResult = result.base64;
      });
    }
    expect(capturedResult).toBe(mockResultBase64);
    
  });

  it('debería ofrecer formatos de imagen para el estereograma generado (cuando no es wiggly GIF), sin incluir GIF', () => {
    const imageFormats = spectator.component.imageOutputFormats;
    expect(imageFormats.length).toBe(2);
    expect(imageFormats.map(format => format.value)).toContain('png');
    expect(imageFormats.map(format => format.value)).toContain('jpg');
    expect(imageFormats.map(format => format.value)).not.toContain(spectator.component.GIF_FORMAT_VALUE);
  });

  it('debería actualizar el formato de imagen cuando se cambia el tipo de archivo', () => {
    const gifEvent = { value: { value: spectator.component.GIF_FILETYPE_VALUE }, originalEvent: new Event('change') };
    spectator.component.onFileTypeChange(gifEvent);
    expect(spectator.component.finalStepGroup.get('outputFormat')?.value).toBe(spectator.component.GIF_FORMAT_VALUE);
    
    const nonGifEvent = { value: { value: 'side-by-side' }, originalEvent: new Event('change') };
    spectator.component.onFileTypeChange(nonGifEvent);
    expect(spectator.component.finalStepGroup.get('outputFormat')?.value).toBe('png');
  });
});

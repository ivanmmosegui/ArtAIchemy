import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { NstComponent } from './nst.component';
import { ImageService } from '../../services/image.service';
import { ImageContainerComponent } from '../../components/image-container/image-container.component';
import { ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';
import { of } from 'rxjs';
import { TestBed } from '@angular/core/testing';

describe('NstComponent', () => {
  let spectator: Spectator<NstComponent>;
  let imageServiceMock: jest.Mocked<ImageService>;

  const mockImageBase64 = 'data:image/png;base64,TestBase64String';
  const mockStyleBase64 = 'data:image/png;base64,StyleBase64String';
  const mockResultBase64 = 'data:image/png;base64,ResultBase64String';
  
  const createComponent = createComponentFactory({
    component: NstComponent,
    imports: [ImageContainerComponent],
    mocks: [ImageService],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
    imageServiceMock = TestBed.inject(ImageService) as jest.Mocked<ImageService>;
    
    imageServiceMock.getNSTImage.mockReturnValue(of({
      base64: mockResultBase64
    }));
        
    spectator.component.imageContainer1.currentBase64 = mockImageBase64;
    spectator.component.imageContainer2.currentBase64 = mockStyleBase64;
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería inicializar con los valores predeterminados', () => {
    expect(spectator.component.previewDialogVisible).toBeFalsy();
    expect(spectator.component.resultFileType).toBe(ResultFileType.PNG);
    expect(spectator.component.serviceCall).toBeNull();
  });

  it('debería llamar al servicio con los parámetros correctos para aplicar NST', () => {
    spectator.component.applyNST();
    expect(imageServiceMock.getNSTImage).toHaveBeenCalledWith(
      mockImageBase64,
      mockStyleBase64
    );
    expect(spectator.component.serviceCall).toBeDefined();
  });

  it('debería mostrar el diálogo de vista previa de resultados cuando se llama a la función de aplicar NST', () => {
    expect(spectator.component.previewDialogVisible).toBeFalsy();
    spectator.component.applyNST();
    expect(spectator.component.previewDialogVisible).toBeTruthy();
  });

  it('debería obtener la imagen NST tras llamar al servicio', () => {
    let capturedResult: string | undefined;
    spectator.component.applyNST();
    const serviceCall = spectator.component.serviceCall;
    if (serviceCall) {
      serviceCall.subscribe(result => {
        capturedResult = result.base64;
      });
    }
    expect(capturedResult).toBe(mockResultBase64);
    
  });
});

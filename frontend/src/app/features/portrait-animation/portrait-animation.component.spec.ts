import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortraitAnimationComponent } from './portrait-animation.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { ImageService } from '../../services/image.service';
import { ImageContainerComponent } from '../../components/image-container/image-container.component';
import { of } from 'rxjs';
import { ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';

describe('PortraitAnimationComponent', () => {
  let spectator: Spectator<PortraitAnimationComponent>;
  let imageServiceMock: jest.Mocked<ImageService>;

  const mockPortraitBase64 = 'data:image/png;base64,TestBase64String';
  const mockVideoBase64 = 'data:video/mp4;base64,VideoBase64String';
  const mockResultBase64 = 'data:video/mp4;base64,ResultBase64String';
  
  const createComponent = createComponentFactory({
    component: PortraitAnimationComponent,
    imports: [ImageContainerComponent],
    mocks: [ImageService],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
    imageServiceMock = TestBed.inject(ImageService) as jest.Mocked<ImageService>;
    
    imageServiceMock.generatePortraitAnimation.mockReturnValue(of({
      base64: mockResultBase64
    }));
        
    spectator.component.imageContainer1.currentBase64 = mockPortraitBase64;
    spectator.component.imageContainer2.currentBase64 = mockVideoBase64;
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería inicializar con los valores predeterminados', () => {
    expect(spectator.component.previewDialogVisible).toBeFalsy();
    expect(spectator.component.resultFileType).toBe(ResultFileType.MP4);
    expect(spectator.component.serviceCall).toBeNull();
  });

  it('debería llamar al servicio con los parámetros correctos para generar el retrato', () => {
    spectator.component.generateAnimation();
    expect(imageServiceMock.generatePortraitAnimation).toHaveBeenCalledWith(
      mockPortraitBase64,
      mockVideoBase64
    );
    expect(spectator.component.serviceCall).toBeDefined();
  });

  it('debería mostrar el diálogo de vista previa de resultados cuando se llama a la función de animar retrato', () => {
    expect(spectator.component.previewDialogVisible).toBeFalsy();
    spectator.component.generateAnimation();
    expect(spectator.component.previewDialogVisible).toBeTruthy();
  });

  it('debería obtener el video animado tras llamar al servicio', () => {
    let capturedResult: string | undefined;
    spectator.component.generateAnimation();
    const serviceCall = spectator.component.serviceCall;
    if (serviceCall) {
      serviceCall.subscribe(result => {
        capturedResult = result.base64;
      });
    }
    expect(capturedResult).toBe(mockResultBase64);
    
  });
});

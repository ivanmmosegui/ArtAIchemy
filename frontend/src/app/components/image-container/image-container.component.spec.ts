import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageContainerComponent } from './image-container.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';

describe('ImageContainerComponent', () => {
  let spectator: Spectator<ImageContainerComponent>;

  const mockImage = 'data:image/png;base64,TestImageString';
  const mockImage2 = 'data:image/png;base64,TestImageString2';

  const createComponent = createComponentFactory({
    component: ImageContainerComponent,
    imports: [],
    providers: [],
    mocks: [],
    detectChanges: true
  })

  beforeEach(async () => {
    spectator = createComponent();
    spectator.component.loadImage(mockImage);
  });

  it('should create', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería cargar la imagen correctamente', () => {
    spectator.component.currentBase64 = '';
    expect(spectator.component.currentBase64).toBe('');
    spectator.component.loadImage(mockImage);
    expect(spectator.component.currentBase64).toBe(mockImage);
  });

  it('debería permitir obtener correctamente la imagen que contiene', () => {
    expect(spectator.component.getImage()).toBe(mockImage);
  });

  it('debería permitir borrar correctamente la imagen que contiene', () => {
    spectator.component.clearFile();
    expect(spectator.component.currentBase64).toBe('');
  });

  it('debería reaccionar correctamente a que se intente actualizar la imagen sin ofrecer la función de carga', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    spectator.component.updateImage(undefined as any);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });

  it('debería actualizar correctamente la imagen, dada la función correspondiente', () => {
    spectator.component.updateImage(() => {
      return new Observable((observer) => {
        observer.next({ base64: mockImage2 });
        expect(spectator.component.loading).toBeTruthy();
        observer.complete();
      });
    });
    expect(spectator.component.loading).toBeFalsy();
    expect(spectator.component.currentBase64).toBe(mockImage2);
  });
});

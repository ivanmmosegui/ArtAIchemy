import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultsDialogComponent } from './results-dialog.component';
import { FileSelectorWrapperComponent } from '../file-selector-wrapper/file-selector-wrapper.component';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ButtonModule } from 'primeng/button';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { of, throwError } from 'rxjs';
import { ResultFileType } from '../../api/types';

describe('ResultsDialogComponent', () => {
  let spectator: Spectator<ResultsDialogComponent>;

  const mockBase64 = 'data:image/png;base64,mockBase64Data';
  const mockBase64List = ['data:image/png;base64,mockBase64Data1', 'data:image/png;base64,mockBase64Data2'];

  const createComponent = createComponentFactory({
    component: ResultsDialogComponent,
    imports: [CommonModule, DialogModule, ProgressSpinnerModule, ButtonModule],
    componentMocks: [FileSelectorWrapperComponent],
    mocks: [],
    detectChanges: false
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería iniciar con valores predeterminados correctos', () => {
    expect(spectator.component.visible).toBe(false);
    expect(spectator.component.fileType).toBe(ResultFileType.PNG);
    expect(spectator.component.dialogTitle).toBe('Resultado');
    expect(spectator.component.width).toBe('80vw');
    expect(spectator.component.height).toBe('80vh');
    expect(spectator.component.loading).toBe(false);
    expect(spectator.component.resultBase64List).toEqual([]);
  });

  it('debería cerrar el diálogo correctamente y actualizar su estado de forma acorde', () => {
    const visibleChangeSpy = jest.spyOn(spectator.component.visibleChange, 'emit');
    spectator.component.closeDialog();
    expect(spectator.component.visible).toBe(false);
    expect(visibleChangeSpy).toHaveBeenCalledWith(false);
  });

  it('debería manejar correctamente la ejecución sin errores de la llamada al servicio con una imagen', () => {
    const mockResponse = { base64: mockBase64 };
    const mockServiceCall = of(mockResponse);
    spectator.component.executeService = mockServiceCall;
    expect(spectator.component.loading).toBe(false);
    expect(spectator.component.resultBase64List).toEqual([mockBase64]);
  });

  it('debería manejar correctamente la ejecución sin errores de la llamada al servicio con más de una imagen', () => {
    const mockResponse = { base64List: mockBase64List };
    const mockServiceCall = of(mockResponse);
    spectator.component.executeService = mockServiceCall;
    expect(spectator.component.loading).toBe(false);
    expect(spectator.component.resultBase64List).toEqual(mockBase64List);
  });

  it('debería manejar correctamente la ejecución sin errores de la llamada al servicio', () => {
    const mockResponse = { base64: mockBase64 };
    const mockServiceCall = of(mockResponse);
    spectator.component.executeService = mockServiceCall;
    expect(spectator.component.loading).toBe(false);
    expect(spectator.component.resultBase64List).toEqual([mockBase64]);
  });

  it('debería manejar correctamente un error en la ejecución de la llamada al servicio', () => {
    const mockError = new Error('Test error');
    const errorSpy = jest.spyOn(console, 'error').mockImplementation();
    spectator.component.executeService = throwError(() => mockError);
    expect(errorSpy).toHaveBeenCalled();
    expect(spectator.component.loading).toBe(false);
  });
});

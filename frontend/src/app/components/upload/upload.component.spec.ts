import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { UploadComponent } from './upload.component';
import { CommonModule } from '@angular/common';

describe('UploadComponent', () => {
  let spectator: Spectator<UploadComponent>;

  let dummyDragEvent : DragEvent = undefined as unknown as DragEvent;

  const createComponent = createComponentFactory({
    component: UploadComponent,
    imports: [CommonModule],
    detectChanges: false
  });

  beforeEach(() => {
    spectator = createComponent();
    spectator.detectChanges();
    dummyDragEvent = {
      preventDefault: jest.fn(),
      stopPropagation: jest.fn(),
      currentElement: null,
      relatedTarget: null,
      dataTransfer: null
    } as unknown as DragEvent
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería configurar adecuadamente el tipo de archivo aceptado al inicializarse', () => {
    expect(spectator.component.accept).toBe('image/*');

    spectator.component.isVideo = true;
    spectator.component.ngOnInit();
    expect(spectator.component.accept).toBe('video/*');
  });

  it('debería activar el estado de arrastre al entrar en la zona para depositar (drop) el archivo, y prevenir el comportamiento por defecto', () => {
    spectator.component.onDragEnter(dummyDragEvent);

    expect(dummyDragEvent.preventDefault).toHaveBeenCalled();
    expect(dummyDragEvent.stopPropagation).toHaveBeenCalled();
    expect(spectator.component.isDragActive).toBe(true);
  });

  it('debería prevenir el comportamiento por defecto al arrastrar por encima de la zona', () => {
    spectator.component.onDragOver(dummyDragEvent);

    expect(dummyDragEvent.preventDefault).toHaveBeenCalled();
    expect(dummyDragEvent.stopPropagation).toHaveBeenCalled();
  });

  it('debería prevenir el comportamiento por defecto al arrastrar fuera de la zona (en realidad, mover el arrastre)', () => {
    spectator.component.onDragLeave(dummyDragEvent);

    expect(dummyDragEvent.preventDefault).toHaveBeenCalled();
    expect(dummyDragEvent.stopPropagation).toHaveBeenCalled();
  });

  it('debería desactivar el estado de arrastre al arrastrar fuera de la zona', () => {
    spectator.component.isDragActive = true;

    const dropZone = document.createElement('div');
    const outside = document.createElement('div');

    Object.defineProperty(dummyDragEvent, 'currentTarget', { value: dropZone });
    Object.defineProperty(dummyDragEvent, 'relatedTarget', { value: outside });
    jest.spyOn(dummyDragEvent, 'preventDefault');
    jest.spyOn(dummyDragEvent, 'stopPropagation');

    spectator.component.onDragLeave(dummyDragEvent);
    expect(spectator.component.isDragActive).toBe(false);
  });
  
  it('debería mantener el estado de arrastre activado al mover el arrastre a un elemento que está dentro de la zona de arrastre', () => {
    spectator.component.isDragActive = true;
    
    const dropZone = document.createElement('div');
    const inside = document.createElement('div');
    dropZone.appendChild(inside);

    Object.defineProperty(dummyDragEvent, 'currentTarget', { value: dropZone });
    Object.defineProperty(dummyDragEvent, 'relatedTarget', { value: inside });
    jest.spyOn(dummyDragEvent, 'preventDefault');
    jest.spyOn(dummyDragEvent, 'stopPropagation');

    spectator.component.onDragLeave(dummyDragEvent);
    expect(spectator.component.isDragActive).toBe(true);
  });

  it('debería prevenir el comportamiento por defecto al soltar el archivo, y eliminar el estado de arrastre ', () => {
    spectator.component.onDrop(dummyDragEvent);

    expect(dummyDragEvent.preventDefault).toHaveBeenCalled();
    expect(dummyDragEvent.stopPropagation).toHaveBeenCalled();
    expect(spectator.component.isDragActive).toBe(false);
  });

  it('debería prevenir el comportamiento por defecto al soltar el archivo, y eliminar el estado de arrastre ', () => {
    spectator.component.onDrop(dummyDragEvent);

    expect(dummyDragEvent.preventDefault).toHaveBeenCalled();
    expect(dummyDragEvent.stopPropagation).toHaveBeenCalled();
    expect(spectator.component.isDragActive).toBe(false);
  });

  it('debería procesar correctamente una imagen', () => {
    const mockFile = new File(['test'], 'test.png', { type: 'image/png' });
    Object.defineProperty(dummyDragEvent, 'dataTransfer', {
        value: { files: [mockFile] }
    });
    const mockFileReader = {
      onload: jest.fn(),
      onerror: jest.fn(),
      readAsDataURL: jest.fn()
    };
    jest.spyOn(window, 'FileReader').mockImplementation(() => mockFileReader as unknown as FileReader);
    const errorSuccessSpy = jest.spyOn(spectator.component.onUploadError, 'emit');

    spectator.component.onDrop(dummyDragEvent);
    expect(errorSuccessSpy).not.toHaveBeenCalled();
  });

  it('debería procesar correctamente un video', () => {
    spectator.component.isVideo = true;
    const mockFile = new File(['test'], 'test.mp4', { type: 'video/mp4' });
    Object.defineProperty(dummyDragEvent, 'dataTransfer', {
        value: { files: [mockFile] }
    });
    const mockFileReader = {
      onload: jest.fn(),
      onerror: jest.fn(),
      readAsDataURL: jest.fn()
    };
    jest.spyOn(window, 'FileReader').mockImplementation(() => mockFileReader as unknown as FileReader);
    const errorSuccessSpy = jest.spyOn(spectator.component.onUploadError, 'emit');

    spectator.component.onDrop(dummyDragEvent);
    expect(errorSuccessSpy).not.toHaveBeenCalled();
  });

  it('debería informar de un archivo inválido', () => {
    const mockFile = new File(['test'], 'test.mp4', { type: 'video/mp4' });
    Object.defineProperty(dummyDragEvent, 'dataTransfer', {
        value: { files: [mockFile] }
    });
    const mockFileReader = {
      onload: jest.fn(),
      onerror: jest.fn(),
      readAsDataURL: jest.fn()
    };
    jest.spyOn(window, 'FileReader').mockImplementation(() => mockFileReader as unknown as FileReader);
    const errorSuccessSpy = jest.spyOn(spectator.component.onUploadError, 'emit');

    spectator.component.onDrop(dummyDragEvent);
    expect(errorSuccessSpy).toHaveBeenCalled();
  });

});
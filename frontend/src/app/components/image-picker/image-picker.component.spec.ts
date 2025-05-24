import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagePickerComponent } from './image-picker.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateAsync } from 'jszip';
import { createTestPickableFile } from '../../api/types';
import { saveAs } from 'file-saver';

jest.mock('file-saver', () => ({
  saveAs: jest.fn()
}));

const mockJSZipInstance = {
  file: jest.fn().mockReturnThis(), // Return this to allow chaining
  generateAsync: jest.fn().mockResolvedValue(new Blob(['test'])) // Return a Promise resolving to a Blob
};

jest.mock('jszip', () => {
  return jest.fn().mockImplementation(() => mockJSZipInstance);
});

describe('ImagePickerComponent', () => {
  let spectator: Spectator<ImagePickerComponent>;

  const mockImage = 'data:image/png;base64,TestImageString';
  const mockImage2 = 'data:image/png;base64,TestImageString2';
  const mockFileType = 'png';
  const mockPickableFiles = () => [mockImage, mockImage2].map((file: string) => 
    createTestPickableFile(file)
  );

  const createComponent = createComponentFactory({
    component: ImagePickerComponent,
    imports: [],
    providers: [],
    mocks: [],
    detectChanges: true
  });

  beforeEach(async () => {
    spectator = createComponent();
    spectator.component.files = mockPickableFiles();
    spectator.component.fileType = mockFileType;
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería poder seleccionar un archivo', () => {
    const file = spectator.component.files[0];
    expect(file.selected).toBeFalsy();
    spectator.component.pickFile(file);
    expect(file.selected).toBeTruthy();
  });

  it('debería poder descargar los archivos seleccionados', async () => {
    const file = spectator.component.files[0];
    expect(file.selected).toBeFalsy();
    spectator.component.pickFile(file);
    await spectator.component.downloadPick();
    expect(mockJSZipInstance.file).toHaveBeenCalledWith(
      expect.stringContaining(file.name as string),
      expect.stringContaining(file.base64.split(',')[1]),
      expect.objectContaining({ base64: true })
    );
    expect(mockJSZipInstance.generateAsync).toHaveBeenCalledWith({ type: 'blob' });
    expect(saveAs).toHaveBeenCalledWith(
      expect.any(Blob),
      expect.stringContaining('.zip')
    );
    expect(saveAs).toHaveBeenCalledTimes(1);
  });

  it('debería poder descargar un archivo individual', async () => {
    const mockLink = {
      href: '',
      download: '',
      click: jest.fn()
    };
    const createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as unknown as HTMLElement);

    const file = spectator.component.files[0];
    spectator.component.downloadPickedFile(file);
    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(mockLink.href).toBe(file.base64);
    expect(mockLink.download).toBe(`${file.name}.${spectator.component.fileType}`);
    expect(mockLink.click).toHaveBeenCalled();
  });
});

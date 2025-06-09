import { FileSelectorWrapperComponent } from './file-selector-wrapper.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

describe('ImageSelectorWrapperComponent', () => {
  let spectator: Spectator<FileSelectorWrapperComponent>;

  const mockImage = 'data:image/png;base64,TestImageString';
  const mockImage2 = 'data:image/png;base64,TestImageString2';
  const mockFileList = [mockImage, mockImage2];

  const createComponent = createComponentFactory({
    component: FileSelectorWrapperComponent,
    imports: [],
    providers: [],
    mocks: [],
    detectChanges: false
  });

  beforeEach(async () => {
    spectator = createComponent();
  });

  it('deberia crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('deberia mapear la lista de archivos recibidos al formato correcto para ser mostratos en la vista previa de resultados', () => {
    spectator.setInput('files', mockFileList);
    spectator.detectChanges();
    expect(spectator.component.mappedFiles.length).toBe(mockFileList.length);
    spectator.component.mappedFiles.forEach((file, index) => {
      expect(file.base64).toBe(mockFileList[index]);
    });
  });
});

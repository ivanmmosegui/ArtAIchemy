import { SingleFileViewerComponent } from './single-file-viewer.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { createTestPickableFile, ResultFileType } from '../../api/types';

describe('SingleImageViewerComponent', () => {
  let spectator: Spectator<SingleFileViewerComponent>;

  const mockImage = 'data:image/png;base64,TestImageString';
  const mockFile = createTestPickableFile(mockImage);

  const createComponent = createComponentFactory({
    component: SingleFileViewerComponent,
    imports: [],
    providers: [],
    mocks: [],
    detectChanges: false
  });

  beforeEach(async () => {
    spectator = createComponent();
    spectator.component.file = mockFile;
    spectator.component.fileType = ResultFileType.PNG;
    spectator.detectChanges();
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería actualizar su estado para albergar vídeo si así lo requiere el input al inicializarse', () => {
    spectator.component.fileType = ResultFileType.MP4;
    spectator.component.ngOnInit();
    expect(spectator.component.isVideo).toBeTruthy();
  });

  it('debería poder descargar un archivo individual', () => {
    const mockLink = {
      href: '',
      download: '',
      click: jest.fn()
    };
    const createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as unknown as HTMLElement);
    spectator.component.downloadFile();
    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(mockLink.href).toBe(mockFile.base64);
    expect(mockLink.download).toBe(`${spectator.component.filename}.${spectator.component.fileType}`);
    expect(mockLink.click).toHaveBeenCalled();
    createElementSpy.mockRestore();
  });

  it('debería poder descargar un archivo individual aún no teniendo nombre', () => {
    spectator.component.filename = '';
    const mockLink = {
      href: '',
      download: '',
      click: jest.fn()
    };
    const createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as unknown as HTMLElement);
    spectator.component.downloadFile();
    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(mockLink.href).toBe(mockFile.base64);
    expect(mockLink.download).toBe(`${mockFile.id}.${spectator.component.fileType}`);
    expect(mockLink.click).toHaveBeenCalled();
    createElementSpy.mockRestore();
  });
});

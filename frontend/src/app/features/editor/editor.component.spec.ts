import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { EditorComponent } from './editor.component';
import { ImageService } from '../../services/image/image.service';
import { of } from 'rxjs';
import { Image } from '../../models/image.model';
import { ButtonModule } from 'primeng/button';
import { ImageModule } from 'primeng/image';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { PopoverModule } from 'primeng/popover';
import { ColorPickerModule } from 'primeng/colorpicker';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CheckboxModule } from 'primeng/checkbox';
import { AccordionModule } from 'primeng/accordion';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FileContainerComponent } from '../../components/file-container/file-container.component';

describe('EditorComponent', () => {
  let spectator: Spectator<EditorComponent>;
  let imageServiceMock: jest.Mocked<ImageService>;

  const mockImageBase64 = 'data:image/png;base64,TestBase64String';
  const mockImageResponse: Image = { base64: 'data:image/png;base64,ProcessedBase64String' };

  const createComponent = createComponentFactory({
    component: EditorComponent,
    imports: [
      CommonModule,
      FormsModule,
      ButtonModule,
      ImageModule,
      ProgressSpinnerModule,
      PopoverModule,
      ColorPickerModule,
      SelectButtonModule,
      CheckboxModule,
      AccordionModule,
      FileContainerComponent
    ],
    mocks: [ImageService],
    detectChanges: false
  });
  
  beforeEach(() => {
    spectator = createComponent();
    imageServiceMock = spectator.inject(ImageService);
    
    imageServiceMock.getCroppedImage.mockReturnValue(of(mockImageResponse));
    imageServiceMock.setBackgroundColor.mockReturnValue(of(mockImageResponse));
    imageServiceMock.applyFilter.mockReturnValue(of(mockImageResponse));
    imageServiceMock.getUpscaledImage.mockReturnValue(of(mockImageResponse));
    
    spectator.detectChanges();
  });

  describe('Renderizado de componentes', () => {
    it('debería crear el componente', () => {
      expect(spectator.component).toBeTruthy();
    });

    it('debería renderizar el contenedor del espacio de trabajo', () => {
      const workspace = spectator.query('#workspace');
      expect(workspace).toBeTruthy();
    });

    it('debería renderizar el contenedor de imagen', () => {
      const imageContainer = spectator.query('#editor-image-container');
      expect(imageContainer).toBeTruthy();
    });

    it('debería renderizar el menú acordeón', () => {
      const accordion = spectator.query('#editor-accordion');
      expect(accordion).toBeTruthy();
    });

    it('debería renderizar el botón de reiniciar', () => {
      const resetButton = spectator.query('#reset-button');
      expect(resetButton).toBeTruthy();
      expect(resetButton).toContainText('Reiniciar');
    });

    it('debería renderizar el botón de descargar', () => {
      const downloadButton = spectator.query('#download-button');
      expect(downloadButton).toBeTruthy();
      expect(downloadButton).toContainText('Descargar');
    });

    it('debería mostrar la superposición sin imagen cuando no hay imagen cargada', () => {
      const overlay = spectator.query('#no-image-overlay');
      expect(overlay).toBeTruthy();
      expect(overlay).toContainText('Sube una imagen para comenzar');
    });

    it('debería renderizar los botones de edición de fondo', () => {
      const removeBackgroundButton = spectator.query('#remove-background-button');
      const changeBackgroundColorButton = spectator.query('#change-background-color-button');
      
      expect(removeBackgroundButton).toBeTruthy();
      expect(changeBackgroundColorButton).toBeTruthy();
    });

    it('debería renderizar los botones de filtros', () => {
      const blurButton = spectator.query('#blur-filter-button');
      const sharpenButton = spectator.query('#sharpen-filter-button');
      const grayscaleButton = spectator.query('#grayscale-filter-button');
      const invertButton = spectator.query('#invert-filter-button');
      
      expect(blurButton).toBeTruthy();
      expect(sharpenButton).toBeTruthy();
      expect(grayscaleButton).toBeTruthy();
      expect(invertButton).toBeTruthy();
    });

    it('debería renderizar los controles de escalado', () => {
      const upscalingCheckbox = spectator.query('#upscaling-checkbox');
      const scaleSelector = spectator.query('#scale-selector');
      
      expect(upscalingCheckbox).toBeTruthy();
      expect(scaleSelector).toBeTruthy();
    });
  });
  
  describe('Estados de botones', () => {
    it('debería deshabilitar el botón de restaurar cuando no existe imagen original', () => {
      spectator.component.originalImageBase64 = '';
      spectator.component.hasPerformedOperation = false;
      spectator.detectChanges();

      const resetButton = spectator.query('#reset-button');
      expect(resetButton).toBeDisabled();
    });

    it('debería habilitar el botón de restaurar cuando existe imagen original y se realizó operación', () => {
      spectator.component.originalImageBase64 = mockImageBase64;
      spectator.component.hasPerformedOperation = true;
      spectator.detectChanges();

      const resetButton = spectator.query('#reset-button');
      expect(resetButton).not.toBeDisabled();
    });

    it('debería mostrar estado de procesamiento en el botón de descarga', () => {
      spectator.component.isProcessing = true;
      spectator.detectChanges();

      const downloadButton = spectator.query('#download-button');
      expect(downloadButton).toContainText('Procesando...');
    });
  });

  describe('Funcionalidad básica', () => {
    it('debería inicializar con valores predeterminados', () => {
      expect(spectator.component.selectedColor).toEqual({ r: 255, g: 255, b: 255 });
      expect(spectator.component.selectedScale).toBe(2);
      expect(spectator.component.upscalingEnabled).toBe(false);
      expect(spectator.component.isProcessing).toBe(false);
      expect(spectator.component.originalImageBase64).toBe('');
      expect(spectator.component.hasPerformedOperation).toBe(false);
    });

    it('debería manejar el evento de imagen cargada', () => {
      spectator.component.onImageLoaded(mockImageBase64);

      expect(spectator.component.originalImageBase64).toBe(mockImageBase64);
      expect(spectator.component.hasPerformedOperation).toBe(false);
    });

    it('debería manejar el evento de imagen eliminada', () => {
      spectator.component.onImageLoaded(mockImageBase64);
      spectator.component.onImageCleared();

      expect(spectator.component.originalImageBase64).toBe('');
      expect(spectator.component.hasPerformedOperation).toBe(false);
    });

    it('debería asegurar que la imagen original se guarda', () => {
      expect(spectator.component.hasOriginalImage()).toBe(false);

      spectator.component.originalImageBase64 = mockImageBase64;
      expect(spectator.component.hasOriginalImage()).toBe(false);

      spectator.component.hasPerformedOperation = true;
      expect(spectator.component.hasOriginalImage()).toBe(true);
    });
  });
  
  describe('Funcionalidad de descarga', () => {
    let mockLink: any;

    beforeEach(() => {
      spectator.component.imageContainer = {
        currentBase64: mockImageBase64,
        updateImage: jest.fn(),
        loading: false
      } as any;
      
      mockLink = {
        href: '',
        download: '',
        click: jest.fn()
      };
      jest.spyOn(document, 'createElement').mockReturnValue(mockLink);
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('debería descargar imagen directamente sin escalado', () => {
      spectator.component.upscalingEnabled = false;

      spectator.component.generateImage();

      expect(document.createElement).toHaveBeenCalledWith('a');
      expect(mockLink.href).toBe(mockImageBase64);
      expect(mockLink.download).toBe('imagen-editada.png');
      expect(mockLink.click).toHaveBeenCalled();
    });

    it('debería procesar escalado cuando está habilitado', () => {
      spectator.component.upscalingEnabled = true;
      spectator.component.selectedScale = 3;

      spectator.component.generateImage();

      expect(spectator.component.isProcessing).toBe(true);
      expect(spectator.component.imageContainer.updateImage).toHaveBeenCalled();
    });
  });

  describe('Funcionalidad de restaurar', () => {
    beforeEach(() => {
      spectator.component.imageContainer = {
        currentBase64: 'data:image/png;base64,ProcessedBase64String',
        updateImage: jest.fn(),
        loading: false
      } as any;
    });

    it('debería restaurar a la imagen original cuando existe', () => {
      spectator.component.originalImageBase64 = mockImageBase64;
      spectator.component.hasPerformedOperation = true;

      spectator.component.resetToOriginal();

      expect(spectator.component.imageContainer.currentBase64).toBe(mockImageBase64);
      expect(spectator.component.hasPerformedOperation).toBe(false);
    });

    it('no debería hacer nada si no existe imagen original', () => {
      const originalCurrentBase64 = spectator.component.imageContainer.currentBase64;
      spectator.component.originalImageBase64 = '';
      spectator.component.hasPerformedOperation = true;

      spectator.component.resetToOriginal();

      expect(spectator.component.imageContainer.currentBase64).toBe(originalCurrentBase64);
      expect(spectator.component.hasPerformedOperation).toBe(true);
    });

    it('debería verificar correctamente si tiene imagen original', () => {
      // Sin imagen original
      spectator.component.originalImageBase64 = '';
      spectator.component.hasPerformedOperation = false;
      expect(spectator.component.hasOriginalImage()).toBe(false);

      // Con imagen original pero sin operación realizada
      spectator.component.originalImageBase64 = mockImageBase64;
      spectator.component.hasPerformedOperation = false;
      expect(spectator.component.hasOriginalImage()).toBe(false);

      // Con imagen original y operación realizada
      spectator.component.originalImageBase64 = mockImageBase64;
      spectator.component.hasPerformedOperation = true;
      expect(spectator.component.hasOriginalImage()).toBe(true);

      // Con operación realizada pero sin imagen original
      spectator.component.originalImageBase64 = '';
      spectator.component.hasPerformedOperation = true;
      expect(spectator.component.hasOriginalImage()).toBe(false);
    });
  });

  describe('Funcionalidad de operaciones de imagen', () => {
    beforeEach(() => {
      spectator.component.imageContainer = {
        currentBase64: mockImageBase64,
        updateImage: jest.fn(),
        loading: false
      } as any;
      spectator.component.originalImageBase64 = '';
      spectator.component.hasPerformedOperation = false;
    });

    it('debería marcar la operación como realizada', () => {
      spectator.component.markOperationPerformed();

      expect(spectator.component.hasPerformedOperation).toBe(true);
      expect(spectator.component.originalImageBase64).toBe(mockImageBase64);
    });

    it('debería eliminar el fondo', () => {
      const result = spectator.component.removeBackground(mockImageBase64);

      expect(result).toBeTruthy();
      expect(imageServiceMock.getCroppedImage).toHaveBeenCalledWith(mockImageBase64);
      expect(spectator.component.hasPerformedOperation).toBe(true);
    });

    it('debería aplicar color de fondo', () => {
      spectator.component.colorPopover = { hide: jest.fn() } as any;

      spectator.component.applyBackgroundColor();

      expect(spectator.component.imageContainer.updateImage).toHaveBeenCalled();
      expect(spectator.component.colorPopover.hide).toHaveBeenCalled();
      expect(spectator.component.hasPerformedOperation).toBe(true);
    });

    it('debería aplicar filtros preestablecidos válidos', () => {
      jest.spyOn(spectator.component, 'applyFilter');
      
      spectator.component.applyPresetFilter('sepia');
      
      expect(spectator.component.applyFilter).toHaveBeenCalledWith('sepia');
      expect(spectator.component.hasPerformedOperation).toBe(true);
    });

    it('no debería aplicar filtros preestablecidos inválidos', () => {
      jest.spyOn(spectator.component, 'applyFilter');
      
      spectator.component.applyPresetFilter('');
      spectator.component.applyPresetFilter(null as any);
      
      expect(spectator.component.applyFilter).not.toHaveBeenCalled();
    });
  });
});
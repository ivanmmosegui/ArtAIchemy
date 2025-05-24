import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { StickersComponent } from './stickers.component';
import { ImageService } from '../../services/image.service';
import { of } from 'rxjs';
import { ResultFileType } from '../../components/image-selector-wrapper/image-selector-wrapper.component';
import { TestBed } from '@angular/core/testing';
import { CanvasComponent } from '../../components/canvas/canvas.component';
import { createFileListResponse } from '../../api/types';

describe('StickersComponent', () => {
    let spectator: Spectator<StickersComponent>;
    let imageServiceMock: jest.Mocked<ImageService>;
    
    const mockImageBase64 = 'data:image/png;base64,TestImageString';
    const mockStickers = ['sticker1Base64', 'sticker2Base64'];

    const pointsIndex = 0;
    const boxesIndex = 1;
    const undoIndex = 2;
    const redoIndex = 3;
    
    const createComponent = createComponentFactory({
        component: StickersComponent,
        providers: [],
        mocks: [ImageService],
        detectChanges: true
    });

    beforeEach(() => {
        spectator = createComponent();
        imageServiceMock = TestBed.inject(ImageService) as jest.Mocked<ImageService>;
        
        imageServiceMock.generateStickers.mockReturnValue(of({ base64List: mockStickers }));
        
        spectator.component.canvasComponent = {
            getRecalculatedObjects: jest.fn().mockReturnValue([
                { type: 'rect', left: 10, top: 20, width: 30, height: 40 },
                { type: 'circle', fill: 'green', left: 15, top: 25 },
                { type: 'circle', fill: 'red', left: 35, top: 45 }
            ]),
            isPointsMode: false,
            undo: jest.fn(),
            redo: jest.fn()
        } as unknown as CanvasComponent;
        
        spectator.component.imageBase64 = mockImageBase64;
    });

    it('debería crear el componente', () => {
        expect(spectator.component).toBeTruthy();
    });

    it('debería inicializar con los valores predeterminados', () => {
        expect(spectator.component.previewDialogVisible).toBeFalsy();
        expect(spectator.component.imageBase64).toBe(mockImageBase64);
        expect(spectator.component.stickers).toEqual([]);
        expect(spectator.component.serviceCall).toBeNull();
        expect(spectator.component.resultFileType).toBe(ResultFileType.PNG);
    });

    it('debería configurar correctamente los elementos del menú del canvas en ngOnInit', () => {
        expect(spectator.component.items.length).toBe(4);
        expect(spectator.component.items[pointsIndex].label).toBe('Dibujar puntos');
        expect(spectator.component.items[boxesIndex].label).toBe('Dibujar cajas');
        expect(spectator.component.items[undoIndex].label).toBe('Deshacer');
        expect(spectator.component.items[redoIndex].label).toBe('Dibujar cajas');
    });

    it('debería actualizar imageBase64 cuando se carga una imagen', () => {
        const newImageData = 'data:image/png;base64,NewTestImage';
        spectator.component.loadImage(newImageData);
        expect(spectator.component.imageBase64).toBe(newImageData);
    });

    describe('cuando llama a la función de generar stickers', () => {
        it('debería mostrar el diálogo de resultados al generar stickers', () => {
            expect(spectator.component.previewDialogVisible).toBeFalsy();
            spectator.component.generateStickers();
            expect(spectator.component.previewDialogVisible).toBeTruthy();
        });

        it('debería llamar al servicio con los parámetros correctos para generar stickers', () => {
            spectator.component.generateStickers();
            
            expect(spectator.component.serviceCall).toBeDefined();
            
            expect(imageServiceMock.generateStickers).toHaveBeenCalledWith({
                mainImage: mockImageBase64,
                greenPoints: [[15, 25]],
                redPoints: [[35, 45]],
                boxes: [[10, 20, 40, 60]]
            });
        });

        it('debería recibir los stickers tras llamar al servicio', () => {
            let capturedResults: string[] | undefined;
            
            spectator.component.generateStickers();
            
            const serviceCall = spectator.component.serviceCall;
            if (serviceCall) {
                serviceCall.subscribe(results => {
                    capturedResults = results;
                });
            }
            
            expect(capturedResults).toEqual(createFileListResponse(mockStickers));
        });
    });

    describe('tiene un canvas que', () => {
        it('debería activar el modo de puntos cuando se selecciona esa opción del menú', () => {
            spectator.component.canvasComponent.isPointsMode = false;
            spectator.component.items[pointsIndex].command!({} as any);
            expect(spectator.component.canvasComponent.isPointsMode).toBe(true);
        });

        it('debería desactivar el modo de puntos cuando se selecciona dibujar cajas', () => {
            spectator.component.canvasComponent.isPointsMode = true;
            spectator.component.items[boxesIndex].command!({} as any);
            expect(spectator.component.canvasComponent.isPointsMode).toBe(false);
        });

        it('debería llamar a undo cuando se selecciona la opción deshacer', () => {
            spectator.component.items[undoIndex].command!({} as any);
            expect(spectator.component.canvasComponent.undo).toHaveBeenCalled();
        });

        it('debería llamar a redo cuando se selecciona la opción rehacer', () => {
            spectator.component.items[redoIndex].command!({} as any);
            expect(spectator.component.canvasComponent.redo).toHaveBeenCalled();
        });
    });
});
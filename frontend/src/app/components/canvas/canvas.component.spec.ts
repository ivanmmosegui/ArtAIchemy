import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { CanvasComponent } from './canvas.component';
import { FabricImage } from 'fabric';
import { CanvasObject } from '../../models/canvas-object.model';

jest.mock('fabric', () => {
  const mockFabricImage = {
    fromURL: jest.fn().mockResolvedValue({
      set: jest.fn().mockReturnThis(),
      scaleToWidth: jest.fn().mockReturnThis(),
      scaleToHeight: jest.fn().mockReturnThis()
    })
  };

  const mockCanvas = jest.fn().mockImplementation(() => ({
    add: jest.fn(),
    remove: jest.fn(),
    on: jest.fn(),
    sendObjectToBack: jest.fn(),
    centerObject: jest.fn(),
    setActiveObject: jest.fn(),
    requestRenderAll: jest.fn(),
    upperCanvasEl: {
      addEventListener: jest.fn()
    },
    isDrawingMode: false
  }));

  return {
    Canvas: mockCanvas,
    FabricImage: mockFabricImage,
    Circle: jest.fn(),
    Rect: jest.fn()
  };
});

describe('CanvasComponent', () => {
  let spectator: Spectator<CanvasComponent>;

  const mockImageBase64 = 'data:image/png;base64,mockImageData';

  const createComponent = createComponentFactory({
    component: CanvasComponent,
    detectChanges: false
  });

  beforeEach(() => {
    spectator = createComponent();
    spectator.component.imageBase64 = mockImageBase64;

    const mockCanvasElement = document.createElement('canvas');
    const mockParentElement = document.createElement('div');
    mockParentElement.appendChild(mockCanvasElement);
    
    spectator.component.canvasRef = { nativeElement: mockCanvasElement } as any;
  });

  it('debería crearse correctamente', () => {
    expect(spectator.component).toBeTruthy();
  });

  describe('Inicialización del canvas', () => {
    it('debería inicializar el canvas después de ver la vista', () => {
      expect(spectator.component.initialized).toBe(false);
      spectator.component.ngAfterViewChecked();
      expect(spectator.component.initialized).toBe(true);
      expect(spectator.component.canvas).toBeDefined();
    });

    it('debería cargar la imagen en el canvas', () => {
      spectator.component.ngAfterViewChecked();
      expect(FabricImage.fromURL).toHaveBeenCalledWith(mockImageBase64);
    });
  });

  describe('Modos de dibujo', () => {
    it('debería inicializarse en modo puntos', () => {
      expect(spectator.component.isPointsMode).toBe(true);
    });

    it('debería cambiar al modo puntos', () => {
      spectator.component.isPointsMode = false;
      spectator.component.setPointsMode();
      expect(spectator.component.isPointsMode).toBe(true);
    });

    it('debería cambiar al modo rectángulos', () => {
      spectator.component.setRectMode();
      expect(spectator.component.isPointsMode).toBe(false);
    });
  });  
  
  describe('Operaciones del historial', () => {
    beforeEach(() => {
      spectator.component.ngAfterViewChecked();
      
      const mockObject1 = { id: 'object1' };
      const mockObject2 = { id: 'object2' };
      
      spectator.component.canvasObjects = [mockObject1, mockObject2] as any[];
      spectator.component.removedObjects = [];
    });

    it('debería deshacer la última acción', () => {
      expect(spectator.component.canvasObjects.length).toBe(2);
      
      spectator.component.undo();
      
      expect(spectator.component.canvasObjects.length).toBe(1);
      expect(spectator.component.removedObjects.length).toBe(1);
      expect(spectator.component.canvas.remove).toHaveBeenCalled();
    });
    
    it('debería rehacer la última acción deshecha', () => {
      // Perform undo first
      spectator.component.undo();
      expect(spectator.component.canvasObjects.length).toBe(1);
      expect(spectator.component.removedObjects.length).toBe(1);
      
      spectator.component.redo();
      
      expect(spectator.component.canvasObjects.length).toBe(2);
      expect(spectator.component.removedObjects.length).toBe(0);
      expect(spectator.component.canvas.add).toHaveBeenCalled();
    });
  });
});
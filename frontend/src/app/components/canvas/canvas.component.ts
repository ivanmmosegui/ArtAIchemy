import { AfterViewChecked, AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';

import {Canvas, Rect, Circle, FabricObject, FabricImage, TPointerEventInfo, TPointerEvent} from 'fabric';
import { CanvasObject } from '../../models/canvas-object.model';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent implements AfterViewChecked {

  POINT_RADIUS = 5;
  POINT_BORDER_COLOR = 'rgb(0, 0, 0)';
  POINT_BORDER_WIDTH = 1;
  RECT_FILL_COLOR = 'rgba(0, 235, 252, 0.56)';
  RECT_BORDER_WIDTH = 2;
  RECT_BORDER_COLOR = 'rgb(0, 13, 252)';
  MIN_RECT_SIDE_LENGTH = 10;

  initialized = false;
  
  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @Input() imageBase64!: string; // Imagen en base64
  isPointsMode = true;

  canvas!: Canvas; // Objeto del Canvas
  points: Circle[] = [];
  boxes: Rect[] = [];
  canvasObjects: FabricObject[] = [];
  removedObjects: FabricObject[] = [];
  currentObject: FabricObject | null = null;
  currentRectangle: FabricObject | null = null;
  startX = 0;
  startY = 0;

  isMouseDown = false;

  constructor() { }

  ngAfterViewChecked() {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    const canvasElement = this.canvasRef.nativeElement;
    const parentElement = canvasElement.parentElement;
    if (parentElement) {
      this.canvas = new Canvas(canvasElement, {width: parentElement.clientWidth, height: parentElement.clientHeight, fireRightClick: true});
      this.loadImage();
      this.canvas.isDrawingMode = true;
      this.canvas.on('mouse:down', (event: TPointerEventInfo<TPointerEvent>) => {this.isMouseDown = true; this.onMouseDown(event.e as MouseEvent)});
      this.canvas.on('mouse:move', (event: TPointerEventInfo<TPointerEvent>) => this.onMouseMove(event.e as MouseEvent));
      this.canvas.on('mouse:up', (event: TPointerEventInfo<TPointerEvent>) => {this.isMouseDown = false; this.onMouseUp(event.e as MouseEvent)});
    }
    this.canvas.upperCanvasEl.addEventListener('contextmenu', (event) => {
      event.preventDefault();
    });
  }

  loadImage() {
    FabricImage.fromURL(this.imageBase64).then((img) => {
      img.set({selectable: false});
      img.scaleToWidth(this.canvas.width);
      img.scaleToHeight(this.canvas.height);
      this.canvas.add(img);
      this.canvas.isDrawingMode = true;
      this.canvas.sendObjectToBack(img);
      this.canvas.centerObject(img);
    });
  }

  setPointsMode() {
    this.isPointsMode = true;
  }

  setRectMode() {
    this.isPointsMode = false;
  }

  onMouseDown(event: MouseEvent) {
    this.addCanvasObject(event);
  }

  onMouseMove(event: MouseEvent) {
    this.updateCanvasObject(event);
  }

  onMouseUp(event: MouseEvent) {
    this.confirmCanvasObject(event);
  }

  addCanvasObject(event: MouseEvent) {
    const pos = this.canvas.getViewportPoint(event);
    this.startX = pos.x;
    this.startY = pos.y;
    const wasLeftClick = event.button === 0;

    const newCanvasObject = this.isPointsMode ? 
    new Circle({
        radius: this.POINT_RADIUS/this.canvas.getZoom(),
        fill: wasLeftClick ? 'green' : 'red',
        left: pos.x,
        top: pos.y,
        originX: 'center',
        originY: 'center',
        hasControls: false,
        hasBorders: false
    }) : 
    new Rect({
        left: pos.x,
        top: pos.y,
        fill: this.RECT_FILL_COLOR,
        width: 0,
        height: 0,
        selectable: false,
        hasControls: false,
        hasBorders: false
    });
    if (! this.isPointsMode) {
        this.currentRectangle = newCanvasObject
    }
    this.canvasObjects.push(newCanvasObject);
    this.canvas.add(newCanvasObject);
    this.canvas.setActiveObject(newCanvasObject);
  }

  updateCanvasObject(event: MouseEvent) {
    if (!this.isMouseDown) {
      return;
    }
    const pointer = this.canvas.getViewportPoint(event);
    let currentObject = this.canvas.getActiveObject();
    if (currentObject instanceof Circle) {
      currentObject && currentObject.set({
          left: pointer.x,
          top: pointer.y,
      })
    }
    else {
      currentObject && currentObject.set({
          left: Math.min(pointer.x, this.startX),
          top: Math.min(pointer.y, this.startY),
          width: Math.abs(this.startX - pointer.x),
          height: Math.abs(this.startY - pointer.y)
      })
    }
    
    this.canvas.requestRenderAll(); 
  }

  confirmCanvasObject(event: MouseEvent) {
    let currentObject = this.canvas.getActiveObject();
    if (currentObject) {
      if (this.isPointsMode) {
        currentObject.set({stroke: this.POINT_BORDER_COLOR, strokeWidth: this.POINT_BORDER_WIDTH});
        this.points.push(currentObject as Circle);
      }
      else {
        if (currentObject.width < this.MIN_RECT_SIDE_LENGTH || currentObject.height < this.MIN_RECT_SIDE_LENGTH) {
          this.canvas.remove(currentObject);
          return;
        }
        currentObject.set({stroke: this.RECT_BORDER_COLOR, strokeWidth: this.RECT_BORDER_WIDTH});
        this.boxes.push(currentObject as Rect);
      }
    }
    this.removedObjects = [];
    this.canvas.requestRenderAll();
  }

  undo() {
    let lastAddedObject = this.canvasObjects.pop();
    if (lastAddedObject) {
      this.canvas.remove(lastAddedObject);
      this.removedObjects.push(lastAddedObject);
    }
  }

  redo() {
    let lastRemovedObject = this.removedObjects.pop();
    if (lastRemovedObject) {
      this.canvas.add(lastRemovedObject);
      this.canvasObjects.push(lastRemovedObject);
    }
    this.canvas.requestRenderAll();
  }

  getRecalculatedObjects(): CanvasObject[] {
    return this.canvas.getObjects().filter((object) => ! (object instanceof FabricImage)).map((object) => {
      const relativeDimensions = this.getRelativeDimensions(object);
      const newObject = new CanvasObject(object.type, relativeDimensions.left, relativeDimensions.top, object.fill as string, relativeDimensions.width, relativeDimensions.height);
      return newObject;
    });
  }
  
  private getRelativeDimensions(object: FabricObject) {
    const image = this.canvas.getObjects()[0] as FabricImage;
    const objectLeft = object.left! - image.left!;
    const objectTop = object.top! - image.top!;
    const scaleX = image.scaleX || 1;
    const scaleY = image.scaleY || 1;

    return {
      left: objectLeft / scaleX,
      top: objectTop / scaleY,
      width: object.width! / scaleX,
      height: object.height! / scaleY
    };
  }

}

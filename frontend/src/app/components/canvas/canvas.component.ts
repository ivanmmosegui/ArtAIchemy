import { AfterViewChecked, AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';

import {Canvas, Rect, Circle, FabricObject, FabricImage, TPointerEventInfo, TPointerEvent} from 'fabric';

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

  initialized = false;
  
  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;
  @Input() imageBase64!: string; // Imagen en base64
  isPointsMode = true;

  private canvas!: Canvas; // Objeto del Canvas
  points: Circle[] = [];
  boxes: Rect[] = [];
  canvasObjects: FabricObject[] = [];
  currentObject: FabricObject | null = null;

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
      this.canvas = new Canvas(canvasElement, {width: parentElement.clientWidth, height: parentElement.clientHeight});
      this.loadImage();
      this.canvas.isDrawingMode = true;
      this.canvas.on('mouse:down', (event: TPointerEventInfo<TPointerEvent>) => {this.isMouseDown = true; this.onMouseDown(event.e as MouseEvent)});
      this.canvas.on('mouse:move', (event: TPointerEventInfo<TPointerEvent>) => this.onMouseMove(event.e as MouseEvent));
      this.canvas.on('mouse:up', (event: TPointerEventInfo<TPointerEvent>) => {this.isMouseDown = false; this.onMouseUp(event.e as MouseEvent)});
    }
  }

  loadImage() {
    console.log(this.imageBase64);
    FabricImage.fromURL(this.imageBase64).then((img) => {
      img.set({selectable: false});
      img.scaleToWidth(this.canvas.width);
      img.scaleToHeight(this.canvas.height);
      this.canvas.add(img);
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
    const x = event.x;
    const y = event.y;
    const pos = this.canvas.getViewportPoint(event);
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
    console.log("Adding object", newCanvasObject);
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
          left: Math.min(pointer.x, currentObject.left),
          top: Math.min(pointer.y, currentObject.top),
          width: Math.abs(currentObject.left - pointer.x),
          height: Math.abs(currentObject.top - pointer.y)
      })
      console.log(currentObject?.width, currentObject?.height);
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
        currentObject.set({stroke: this.RECT_BORDER_COLOR, strokeWidth: this.RECT_BORDER_WIDTH});
        this.boxes.push(currentObject as Rect);
      }
    }
    this.canvas.requestRenderAll();
  }



}

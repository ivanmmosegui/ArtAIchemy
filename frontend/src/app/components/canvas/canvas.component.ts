import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';

import {Canvas, Rect, Point, FabricImage} from 'fabric';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent implements AfterViewInit {
  
  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private canvas!: Canvas; // Objeto del Canvas
  @Input() imageBase64!: string; // Imagen en base64

  points: Point[] = [];
  boxes: Rect[] = [];

  constructor() { }

  ngAfterViewInit() {
    const canvasElement = this.canvasRef.nativeElement;
    const parentElement = canvasElement.parentElement;
    if (parentElement) {
      this.canvas = new Canvas(canvasElement, {width: parentElement.clientWidth, height: parentElement.clientHeight});
      this.loadImage();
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

}

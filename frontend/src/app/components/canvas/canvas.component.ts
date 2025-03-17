import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';

import {Canvas, Rect, Point, FabricImage} from 'fabric';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent implements AfterViewInit {
  
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private image! : FabricImage; //Imagen a cargar en el canvas
  private canvas!: Canvas; // Objeto del Canvas
  @Input() imageBase64!: string; // Imagen en base64
  @Input() width!: number;
  @Input() height!: number;

  points: Point[] = [];
  boxes: Rect[] = [];

  constructor() { }

  ngAfterViewInit() {
    const canvasElement = this.canvasRef.nativeElement;
    this.canvas = new Canvas(canvasElement, {width: canvasElement.width, height: canvasElement.height});
    this.loadImage();
  }

  loadImage() {
    console.log(this.imageBase64);
    FabricImage.fromURL(this.imageBase64).then((img) => {
      img.scaleToWidth(this.canvas.width);
      img.scaleToHeight(this.canvas.height);
      this.canvas.add(img);
      this.canvas.sendObjectToBack(img);
    });
  }

}

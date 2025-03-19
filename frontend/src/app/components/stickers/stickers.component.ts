import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DockModule } from 'primeng/dock';
import { CanvasComponent } from '../canvas/canvas.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stickers',
  templateUrl: './stickers.component.html',
  standalone: true,
  styleUrls: ['./stickers.component.scss'],
  imports: [DialogModule, DockModule, ButtonModule, CanvasComponent, CommonModule]
})
export class StickersComponent implements OnInit {

  display: boolean = false;
  imageBase64: string = "";
  items: MenuItem[] = [];
  @ViewChild('stickers_canvas', { static: false }) stickersCanvas!: ElementRef<HTMLDivElement>;
  @ViewChild(CanvasComponent, { static: false }) canvasComponent!: CanvasComponent;

  constructor() { }

  ngOnInit() {
    this.items = [
      { label: 'Dibujar puntos', icon: 'pi pi-pencil', command: () => this.canvasComponent.isPointsMode = true },
      { label: 'Dibujar cajas', icon: 'pi pi-stop', command: () => this.canvasComponent.isPointsMode = false }
    ];
  }

  showStickersDialog(imageBase64: string) {
    this.imageBase64 = imageBase64;
    this.display = true;
  }



}

import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DockModule } from 'primeng/dock';
import { CanvasComponent } from '../canvas/canvas.component';
import { CommonModule } from '@angular/common';
import { StickersService } from '../../services/stickers.service';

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
  selectedItem!: MenuItem;
  @ViewChild('stickers_canvas', { static: false }) stickersCanvas!: ElementRef<HTMLDivElement>;
  @ViewChild(CanvasComponent, { static: false }) canvasComponent!: CanvasComponent;

  constructor(private stickersService: StickersService) { }

  ngOnInit() {
    this.items = [
      { label: 'Dibujar puntos', icon: 'pi pi-pencil', command: () => this.canvasComponent.isPointsMode = true },
      { label: 'Dibujar cajas', icon: 'pi pi-stop', command: () => this.canvasComponent.isPointsMode = false },
      { label: 'Deshacer', icon: 'pi pi-undo', command: () => this.canvasComponent.undo() },
      { label: 'Dibujar cajas', icon: 'pi pi-refresh', command: () => this.canvasComponent.redo() }
    ];
  }

  showStickersDialog(imageBase64: string) {
    this.imageBase64 = imageBase64;
    this.display = true;
  }

  generateStickers() {
    const canvasObjects = this.canvasComponent.getRecalculatedObjects();
    const boxes = canvasObjects.filter(obj => obj.type === 'rect')
      .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!), Math.floor(obj.left! + obj.width!), Math.floor(obj.top! + obj.height!)]);
    const greenPoints = canvasObjects.filter(obj => obj.type === 'circle' && obj.fill === 'green')
        .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!)]);
    const redPoints = canvasObjects.filter(obj => obj.type === 'circle' && obj.fill === 'red')
        .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!)]);
    this.stickersService.getStickers(this.imageBase64, greenPoints, redPoints, boxes).subscribe((response) => {
      this.display = false;
    });
  }



}

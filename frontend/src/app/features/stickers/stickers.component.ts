import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DockModule } from 'primeng/dock';
import { CanvasComponent } from '../../components/canvas/canvas.component';
import { CommonModule } from '@angular/common';
import { ImageService } from '../../services/image/image.service';
import { UploadComponent } from '../../components/upload/upload.component';
import { Observable } from 'rxjs';
import { ResultsDialogComponent } from '../../components/results-dialog/results-dialog.component';
import { ResultFileType } from '../../api/types';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-stickers',
  templateUrl: './stickers.component.html',
  styleUrls: ['./stickers.component.scss'],
  imports: [
    UploadComponent, 
    DockModule, 
    ButtonModule, 
    CanvasComponent, 
    CommonModule, 
    ResultsDialogComponent,
    TooltipModule
  ]
})
export class StickersComponent implements OnInit {

  previewDialogVisible: boolean = false;
  imageBase64: string = "";
  items: MenuItem[] = [];
  selectedItem!: MenuItem;
  serviceCall: Observable<any> | null = null;
  resultFileType: ResultFileType = ResultFileType.PNG;
  
  @ViewChild('stickers_canvas', { static: false }) stickersCanvas!: ElementRef<HTMLDivElement>;
  @ViewChild(CanvasComponent, { static: false }) canvasComponent!: CanvasComponent;

  constructor(private imageService: ImageService) { }

  ngOnInit() {
    this.items = [
      { label: 'Dibujar puntos', icon: 'pi pi-pencil', tooltip: 'Modo puntos', command: () => this.canvasComponent.isPointsMode = true },
      { label: 'Dibujar cajas', icon: 'pi pi-stop', tooltip: 'Modo cajas', command: () => this.canvasComponent.isPointsMode = false },
      { label: 'Deshacer', icon: 'pi pi-undo', tooltip: 'Deshacer', command: () => this.canvasComponent.undo() },
      { label: 'Dibujar cajas', icon: 'pi pi-refresh', tooltip: 'Rehacer', command: () => this.canvasComponent.redo() }
    ];
  }

  loadImage(imageBase64: string) {
    this.imageBase64 = imageBase64;
  }

  generateStickers() {
    this.previewDialogVisible = true;
    const canvasObjects = this.canvasComponent.getRecalculatedObjects();
    const boxes = canvasObjects.filter(obj => obj.type === 'rect')
      .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!), Math.floor(obj.left! + obj.width!), Math.floor(obj.top! + obj.height!)]);
    const greenPoints = canvasObjects.filter(obj => obj.type === 'circle' && obj.fill === 'green')
        .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!)]);
    const redPoints = canvasObjects.filter(obj => obj.type === 'circle' && obj.fill === 'red')
        .map(obj => [Math.floor(obj.left!), Math.floor(obj.top!)]);
    
    this.serviceCall = this.imageService.generateStickers({
      mainImage: this.imageBase64, 
      greenPoints: greenPoints, 
      redPoints: redPoints, 
      boxes: boxes
    });
  }
}
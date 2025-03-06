import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css'],
  imports : [ButtonModule]
})
export class WorkspaceComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  removeBackground() {
    console.log('Removing background');
  }

  loadImage(imageBase64: string) {
    const canvas = document.getElementById('image') as HTMLCanvasElement;
    const context = canvas.getContext('2d');
    if (context) {
      const image = new Image();
      image.onload = () => {
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      };
      image.src = imageBase64;
    } else {
      console.error('Failed to get 2D context');
    }
  }



}

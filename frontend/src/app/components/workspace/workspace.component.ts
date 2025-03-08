import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css'],
  imports : [ButtonModule]
})
export class WorkspaceComponent implements OnInit {

  imageService: ImageService;
  currentBase64: string = '';

  constructor(
    imageService: ImageService
  ) { 
    this.imageService = imageService;
  }

  ngOnInit() {
  }

  removeBackground() {
    console.log("removeBackground");
    this.imageService.getCroppedImage(this.currentBase64).subscribe(
      (response) => {
        if (response.base64) {
          console.log("response.base64");
          this.loadImage(response.base64);
        }
      }
    );
  }

  loadImage(imageBase64: string) {
    const canvas = document.getElementById('image') as HTMLCanvasElement;
    const context = canvas.getContext('2d');
    if (context) {
      console.log("context");
      const image = new Image();
      image.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      };
      image.src = imageBase64;
      this.currentBase64 = imageBase64;
    } else {
      console.error('Failed to get 2D context');
    }
  }



}

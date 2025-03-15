import { AfterViewChecked, Component, OnInit, ViewChild } from '@angular/core';
import { UploadModule } from "../../components/upload/upload.module";
import { WorkspaceModule } from '../../components/workspace/workspace.module';
import { CommonModule } from '@angular/common';
import { WorkspaceComponent } from '../../components/workspace/workspace.component';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ["./main-page.component.scss"],
  imports: [CommonModule, UploadModule, WorkspaceModule]
})
export class MainPageComponent implements OnInit, AfterViewChecked {

	@ViewChild(WorkspaceComponent) workspace!: WorkspaceComponent;
  
	imageBase64 : string = "";
	imageName!: string;
	isFileLoaded : boolean = false;

	constructor()  {}

	ngOnInit(): void {
	}

	ngAfterViewChecked() {
		if (this.workspace && this.isFileLoaded) {
			this.isFileLoaded = false;
			this.workspace.loadImage(this.imageBase64);
		}
	}

	handleFileUpload({ imageBase64, imageName }: { imageBase64: string, imageName: string }) {
		this.imageBase64 = imageBase64;
		this.imageName = imageName;
		this.isFileLoaded = true;
	}
	
	
	handleUploadError(error: any) {
		console.error('Error al cargar la imagen');
	}

}

import { AfterViewChecked, Component, OnInit, ViewChild } from '@angular/core';
import { UploadModule } from "../../components/upload/upload.module";
import { CommonModule } from '@angular/common';
import { EditorComponent } from '../editor/editor.component';
import { HeaderComponent } from '../../layout/header/header.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ["./home.component.scss"],
  imports: [CommonModule, UploadModule, EditorComponent]
})
export class HomeComponent implements OnInit, AfterViewChecked {

	@ViewChild(EditorComponent) workspace!: EditorComponent;
  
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

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MessageService } from 'primeng/api';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
    selector: 'app-file-upload',
    templateUrl: './upload.component.html',
    providers: [MessageService],
    standalone: true,
    imports: [FileUploadModule, CommonModule]
})
export class UploadComponent implements OnInit {

	@Input() uploadUrl: string = '';
	@Input() accept: string = 'image/*';
	@Input() maxFileSize: number = 1000000;
	@Input() autoUpload: boolean = true;

	@Output() onUploadSuccess = new EventEmitter<any>();
	@Output() onUploadError = new EventEmitter<any>();

    constructor(
    ) { }

    ngOnInit(): void {
    }

	onBasicUploadAuto(event: any) {
		const imageFile = event.files[0];
    	//console.log('File uploaded:', imageFile);
		const reader = new FileReader();
		reader.onload = (e: any) => {
			const imageBase64 = e.target.result;
			this.onUploadSuccess.emit({imageBase64: imageBase64, imageName: imageFile.name})
		};

		reader.onerror = (error) => {
			console.error('Error reading file:', error);
		};
		reader.readAsDataURL(imageFile);
	}

	onUploadFail(event: any) {
		this.onUploadError.emit(event);
	}
}
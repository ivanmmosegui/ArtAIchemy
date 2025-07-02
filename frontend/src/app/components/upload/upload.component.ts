import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
    selector: 'app-file-upload',
    templateUrl: './upload.component.html',
    styleUrl: './upload.component.scss',
    standalone: true,
    imports: [CommonModule, ToastModule],
	providers: [MessageService]
})
export class UploadComponent implements OnInit {
    @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

    @Input() accept: string | undefined;
    @Input() isVideo: boolean = false;
    @Input() testId?: string;

    @Output() onUploadSuccess = new EventEmitter<any>();
    @Output() onUploadError = new EventEmitter<any>();

    isDragActive: boolean = false;
    inputId: string = '';

    constructor(private messageService: MessageService) { }

    ngOnInit(): void {
        this.accept = this.isVideo ? 'video/*' : 'image/*';
        this.inputId = this.testId ? this.testId : `file-input-${Math.random().toString(36).substr(2, 9)}`;
    }

	onDragEnter(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDragActive = true;
	}

	onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
	}

	onDragLeave(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		
		const currentTarget = event.currentTarget as HTMLElement;
		const relatedTarget = event.relatedTarget as Node | null;
		
		if (relatedTarget && !currentTarget.contains(relatedTarget)) {
			this.isDragActive = false;
		}
	}

	onDrop(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDragActive = false;

		const dataTransfer = event.dataTransfer;
		if (dataTransfer && dataTransfer.files && dataTransfer.files.length > 0) {
			const file = dataTransfer.files[0];
			
			if (this.isValidFileType(file)) {
				this.processFile(file);
			} 
			else {
				this.messageService.add({severity: 'error', summary: 'Tipo de archivo inválido', detail: `Por favor, suba ${this.isVideo ? 'un video' : 'una imagen'}`});
				// this.onUploadError.emit({
				// 	error: 'Invalid file type',
				// 	message: 'Please upload an ' + (this.isVideo ? 'video' : 'image') + ' file.'
				// });
			}
		}
	}

	onFileSelected(event: Event): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			const file = input.files[0];
			this.processFile(file);
			input.value = '';
		}
	}

	private processFile(file: File): void {
		const reader = new FileReader();
		reader.onload = (e: any) => {
			const fileBase64 = e.target.result;
			this.onUploadSuccess.emit({
                imageBase64: fileBase64, 
                fileName: file.name,
                fileType: file.type,
                isVideo: this.isVideo
            });
		};

		reader.onerror = (error) => {
			console.error('Error reading file:', error);
			this.onUploadError.emit(error);
		};
		reader.readAsDataURL(file);
	}

	private isValidFileType(file: File): boolean {
		if (this.isVideo) {
			return file.type.startsWith('video/');
		} else {
			return file.type.startsWith('image/');
		}
	}
}
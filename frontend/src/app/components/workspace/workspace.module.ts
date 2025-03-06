import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FileUploadModule } from 'primeng/fileupload';
import { RouterModule, Routes } from '@angular/router';
import { UploadModule } from "../../components/upload/upload.module";
import { WorkspaceComponent } from './workspace.component';

const routes: Routes = [{ path: '', component: WorkspaceComponent }];

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        FileUploadModule,
        RouterModule.forChild(routes),
        UploadModule,
        WorkspaceComponent
    ],
    exports: [WorkspaceComponent],
})
export class WorkspaceModule { }

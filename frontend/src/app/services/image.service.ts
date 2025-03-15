import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Image } from '../models/image.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ImageService {

  constructor(private http: HttpClient) {}

  getCroppedImage(image: string): Observable<Image> {
    return this.http.post<Image>(environment.apiUrl + '/bg_remove', { mainImage: image });
  }

  getNSTImage(baseImage: string, styleImage: string): Observable<Image> {
    return this.http.post<Image>(environment.apiUrl + '/nst', { mainImage: baseImage, styleImage: styleImage });
  }
}
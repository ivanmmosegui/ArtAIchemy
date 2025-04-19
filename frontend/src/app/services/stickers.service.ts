import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Image } from '../models/image.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StickersService {

  constructor(private http: HttpClient) { }
  
  getStickers(imageBase64: string, greenPoints: number[][], redPoints: number[][], boxes: number[][]): Observable<Image> {
    return this.http.post<Image>(environment.backendUrl + '/stickers', { mainImage: imageBase64, greenPoints: greenPoints, redPoints: redPoints, boxes: boxes });
  }
}

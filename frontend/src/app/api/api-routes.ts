import { environment } from '../../environments/environment';

const BASE_URL = `${environment.backendUrl}/api`;

export const ApiRoutes = {
  backgroundRemoval: () => `${BASE_URL}/bg_remove`,
  neuralStyleTransfer: () => `${BASE_URL}/nst`,
  upscaling: () => `${BASE_URL}/ups`,
  stickers: () => `${BASE_URL}/stickers`,
  stereoscopy: () => `${BASE_URL}/stereoscopy`,
  portraitAnimation: () => `${BASE_URL}/portrait_animation`,
  setBackgroundColor: () => `${BASE_URL}/set_bg_color`,
  applyFilter: () => `${BASE_URL}/filter`,
  //getPing: () => `${BASE_URL}/data` // para testear conectividad
};
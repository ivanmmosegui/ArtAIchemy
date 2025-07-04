import { createServiceFactory, SpectatorService } from '@ngneat/spectator/jest';
import { ImageService } from './image.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiRoutes } from '../../api/api-routes';
import { mapStereoscopyFormToDto } from '../../features/stereoscopy/stereoscopy.mapper';
import { StereoscopyForm } from '../../api/types';
import { createFileResponse, createFileListResponse } from '../../api/types';

jest.mock('../../features/stereoscopy/stereoscopy.mapper');

describe('ImageService', () => {
    let spectator: SpectatorService<ImageService>;
    let httpMock: HttpTestingController;

    const MOCK_IMAGE = 'mockImage';
    const MOCK_CONTENT_IMAGE = 'mockContentImage';
    const MOCK_STYLE_IMAGE = 'mockStyleImage';
    const MOCK_PAIR_IMAGE = 'mockPairImage';
    const MOCK_PORTRAIT_IMAGE = 'mockPortraitImage';
    const MOCK_VIDEO = 'mockVideoBase64';
    
    const mockBase64Response = createFileResponse('mockBase64');
    const mockNSTResponse = createFileResponse('mockResultBase64');
    const mockUpscaledResponse = createFileResponse('mockUpscaledBase64');
    const mockStickersResponse = createFileListResponse(['sticker1', 'sticker2']);
    const mockStereoscopyResponse = createFileResponse('mockStereoscopyBase64');
    const mockPortraitResponse = createFileResponse('mockAnimatedPortraitBase64');

    const createService = createServiceFactory({
        service: ImageService,
        imports: [HttpClientTestingModule],
    });

    beforeEach(() => {
        spectator = createService();
        httpMock = spectator.inject(HttpTestingController);
        (mapStereoscopyFormToDto as jest.Mock).mockReset();
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('debería estar creado correctamente', () => {
        expect(spectator.service).toBeTruthy();
    });

    it('debería hacer la llamada para quitar fondo y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.getCroppedImage(MOCK_IMAGE).subscribe(res => {
            expect(res).toEqual(mockBase64Response);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.backgroundRemoval());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ mainImage: MOCK_IMAGE });
        req.flush(mockBase64Response);
    });

    it('debería hacer la llamada para aplicar NST y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.generateNSTImage(MOCK_CONTENT_IMAGE, MOCK_STYLE_IMAGE).subscribe(res => {
            expect(res).toEqual(mockNSTResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.neuralStyleTransfer());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ 
            mainImage: MOCK_CONTENT_IMAGE, 
            styleImage: MOCK_STYLE_IMAGE 
        });
        req.flush(mockNSTResponse);
    });

    it('debería hacer la llamada para aplicar upscaling y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.getUpscaledImage(MOCK_IMAGE, 2).subscribe(res => {
            expect(res).toEqual(mockUpscaledResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.upscaling());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ mainImage: MOCK_IMAGE, scale: 2 });
        req.flush(mockUpscaledResponse);
    });

    it('debería hacer la llamada para cambiar color de fondo y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.setBackgroundColor(MOCK_IMAGE, '255,0,0').subscribe(res => {
            expect(res).toEqual(mockUpscaledResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.setBackgroundColor());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ mainImage: MOCK_IMAGE, color: '255,0,0' });
        req.flush(mockUpscaledResponse);
    });

    it('debería hacer la llamada para aplicar filtro y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.applyFilter(MOCK_IMAGE, 'grayscale').subscribe(res => {
            expect(res).toEqual(mockUpscaledResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.applyFilter());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ mainImage: MOCK_IMAGE, filterType: 'grayscale' });
        req.flush(mockUpscaledResponse);
    });


    it('debería hacer la llamada para generar stickers y gestionar la respuesta adecuadamente', (done) => {
        const stickersRequest = {
            mainImage: MOCK_IMAGE,
            greenPoints: [[10, 20]],
            redPoints: [[30, 40]],
            boxes: [[50, 60, 70, 80]]
        };

        spectator.service.generateStickers(stickersRequest).subscribe(res => {
            expect(res).toEqual(mockStickersResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.stickers());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(stickersRequest);
        req.flush(mockStickersResponse);
    });
    
    it('debería hacer la llamada para generar estereogramas y gestionar la respuesta adecuadamente', (done) => {
        const mockForm : StereoscopyForm = {
            firstStep: {
                fileType: { label: 'Lado a lado', value: 'side-by-side' }
            },
            sideBySide: {
                borderColor: { r: 0, g: 0, b: 0 },
                borderColorAlpha: 1,
                borderWidth: 1,
                type: { label: 'Paralelo', value: 'parallel' },
                squash: false,
                dividerWidth: 0
            },
            anaglyph: {
                method: 'dubois',
                colorScheme: 'red-cyan',
                lumaCoding: 'rgb'
            },
            wiggleGif: {
                duration: 1000
            },
            finalStep: {
                outputFilename: 'output',
                outputFormat: 'png'
            }
        };

        const mockDto = {
            fileType: 'side-by-side',
            outputFormat: 'png',
            outputFilename: 'output',
            border: {
                width: 1,
                color: { r: 0, g: 0, b: 0, a: 1 }
            },
            mode: 'parallel',
            squash: false,
            dividerWidth: 0
        };

        (mapStereoscopyFormToDto as jest.Mock).mockReturnValue(mockDto);

        spectator.service.generateStereoscopy(MOCK_IMAGE, MOCK_PAIR_IMAGE, mockForm).subscribe(res => {
            expect(res).toEqual(mockStereoscopyResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.stereoscopy());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({
            mainImage: MOCK_IMAGE,
            pairImage: MOCK_PAIR_IMAGE,
            ...mockDto
        });
        expect(mapStereoscopyFormToDto).toHaveBeenCalledWith(mockForm);
        req.flush(mockStereoscopyResponse);
    });

    it('debería hacer la llamada para animar retratos y gestionar la respuesta adecuadamente', (done) => {
        spectator.service.generatePortraitAnimation(MOCK_PORTRAIT_IMAGE, MOCK_VIDEO).subscribe(res => {
            expect(res).toEqual(mockPortraitResponse);
            done();
        });

        const req = httpMock.expectOne(ApiRoutes.portraitAnimation());
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({ 
            mainImage: MOCK_PORTRAIT_IMAGE, 
            animationVideo: MOCK_VIDEO 
        });
        req.flush(mockPortraitResponse);
    });
});


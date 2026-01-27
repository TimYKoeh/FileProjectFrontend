import { TestBed } from '@angular/core/testing';

import { AlbumService } from './album.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserGroupService } from '../user-group/user-group.service';
import { Album } from './model/album.model';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('AlbumService', () => {
  let service: AlbumService;
  let controller: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [UserGroupService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(AlbumService);
    controller = TestBed.inject(HttpTestingController);6
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  afterEach(() => {
    controller.verify(); 
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

   it('should fetch all albums', () => {
      const mockData: Album[] = [
          { uuid: '35cb4f11-f4f0-4546-9b52-2c61bf02c83f', name: 'Katzen' },
          { uuid: '35c5f1d1-f4f0-4546-9b52-2c61bf02c83f', name: 'Land der Sonne' },
          { uuid: 'a22dd643-a68b-4b37-8a9d-5d0ae4b95bcc', name: 'Civan ist schlau' },
          { uuid: 'c121969e-cb0c-43bd-9f31-6cb69d184e35', name: 'hhh' }
        ];


        service.getAll().subscribe(data => {
          expect(data.length).toBe(4);
          expect(data).toEqual(mockData);
        });

        const req = controller.expectOne('http://localhost:8080/album');
        expect(req.request.method).toBe('GET');
        req.flush(mockData);
      });

      it('should submit an album application', () => {
        const testName = 'neuesAlbum';
        const mockResponse: Album = {
          uuid: '12345',
          name: testName
        };

        service.submitApplication(testName).subscribe(data => {
          expect(data).toBeTruthy();
          expect(data.name).toBe(testName);
          expect(typeof data.uuid).toBe('string');
        });

        const req = controller.expectOne(`http://localhost:8080/album`);
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual({name: testName});
        req.flush(mockResponse);
      });


      it('should handle error when submitApplication fails', () => {
        const testName = 'neuesAlbum';
    
        service.submitApplication(testName).subscribe({
          next: () => fail('should have failed with 400 error'),
          error: (err) => {
            expect(err.status).toBe(400);
            expect(err.statusText).toBe('Bad Request');
          }
        });
    
        const req = controller.expectOne('http://localhost:8080/album');
        req.flush('Bad Request', { status: 400, statusText: 'Bad Request' });
      });


      it('should delete a album by UUID', () => {
        const mockResponse: Album = {
          uuid: '54321',
          name: 'zumLöschen'
        };

        const uuidToDelete = mockResponse.uuid;

        service.delete(uuidToDelete).subscribe(data =>{
          expect(data).toBeTruthy();
          expect(Response).toBeUndefined();

      });

      const req = controller.expectOne(`http://localhost:8080/album/${uuidToDelete}`);
      expect(req.request.method).toBe('DELETE');
      req.flush(mockResponse);
      })

      it('should handle error when delete fails', () => {
        const uuidToDelete = '54321';
    
        service.delete(uuidToDelete).subscribe({
          next: () => fail('should have failed with 404 error'),
          error: (err) => {
            expect(err.status).toBe(404);
            expect(err.statusText).toBe('Not Found');
          }
        });
    
        const req = controller.expectOne(`http://localhost:8080/album/${uuidToDelete}`);
        req.flush('Not Found', { status: 404, statusText: 'Not Found' });
      });
});

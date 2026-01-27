import { TestBed } from '@angular/core/testing';
import { UserGroupService } from './user-group.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserGroup } from './model/user-group';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'; // Ensure this is the correct path

describe('UserGroupService', () => {
  let service: UserGroupService;
  let controller: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [UserGroupService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(UserGroupService);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all user groups', () => {
    const mockData: UserGroup[] = [
        { uuid: '975eb1c0-8ba4-4911-b06d-89279c4bbc34', name: 'admin' },
        { uuid: '599eced8-3629-4da8-910c-577937f46d0b', name: 'allgemein' },
        { uuid: '59meced8-3629-4da8-910c-577937f46d0b', name: 'katzenliebhaber' },
        { uuid: '0678175e-5891-44a5-99a7-d58be920166c', name: 'TestGruppe' },
        { uuid: '8996e3c8-80c2-4d06-b553-38679ed63b6d', name: 'Hallo' },
        { uuid: '19e62f72-a5b3-4e37-8f2a-b2be0c3b3829', name: 'Hallo' },
        { uuid: 'e27df492-6258-43ca-9f35-3df513064599', name: 'sadasd' },
        { uuid: 'fc9e810f-d5bf-41b2-bff1-cc1ba6fd20ac', name: 'sadaa' }
      ];
      

    service.getAll().subscribe(data => {
      expect(data.length).toBe(8);
      expect(data).toEqual(mockData);
    });

    const req = controller.expectOne('http://localhost:8080/user_groups');
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });

  
  it('should submit a user group application', () => {
    const testName = 'neueGruppe';
    const mockResponse: UserGroup = {
      uuid: '12345',
      name: testName
    };
  
    service.submitApplication(testName).subscribe(data => {
      expect(data).toBeTruthy();
      expect(data.name).toBe(testName);
      expect(typeof data.uuid).toBe('string');
    });
  
    const req = controller.expectOne('http://localhost:8080/user_groups');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ name: testName });
    req.flush(mockResponse);
  });

  it('should handle error when submitting user group application fails', () => {
    const testName = 'neueGruppe';

    service.submitApplication(testName).subscribe({
      next: () => fail('should have failed with 400 error'),
      error: (err) => {
        expect(err.status).toBe(400);
        expect(err.statusText).toBe('Bad Request');
      }
    });

    const req = controller.expectOne('http://localhost:8080/user_groups');
    req.flush('Bad Request', { status: 400, statusText: 'Bad Request' });
  });

  it('should delete a user group by UUID', async () => {
    const mockResponse: UserGroup = {
      uuid: '54321',
      name: 'zumLöschen'
    };
    const uuidToDelete = mockResponse.uuid;
  
    service.delete(uuidToDelete)
    .subscribe(data => {
      expect(data).toBeTruthy();
      expect(data.name).toBe('zumLöschen');
    });
  
    const req = controller.expectOne(`http://localhost:8080/user_groups/${uuidToDelete}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });

  it('should handle error when deleting user group fails', () => {
    const uuidToDelete = '54321';

    service.delete(uuidToDelete).subscribe({
      next: () => fail('should have failed with 404 error'),
      error: (err) => {
        expect(err.status).toBe(404);
        expect(err.statusText).toBe('Not Found');
      }
    });

    const req = controller.expectOne(`http://localhost:8080/user_groups/${uuidToDelete}`);
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });

  });
});

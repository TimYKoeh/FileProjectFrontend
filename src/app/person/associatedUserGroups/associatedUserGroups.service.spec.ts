import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { UserGroup } from "src/app/user-group/model/user-group";
import { associatedUserGroupsService } from "./associatedUserGroups.service";
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";


describe('associatedUserGroupsService', () => {
  let service: associatedUserGroupsService;
  let controller: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [associatedUserGroupsService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(associatedUserGroupsService);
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
      { uuid: '1', name: 'admin' },
      { uuid: '2', name: 'general' }
    ];

    service.getAll().subscribe(data => {
      expect(data.length).toBe(2);
      expect(data).toEqual(mockData);
    });

    const req = controller.expectOne('http://localhost:8080/user_groups');
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });

  it('should fetch groups associated to a user', () => {
    const userId = 'user-123';
    const mockData: UserGroup[] = [
      { uuid: '10', name: 'teamA' },
      { uuid: '20', name: 'teamB' }
    ];

    service.getGroupsAssociatedToUser(userId).subscribe(data => {
      expect(data.length).toBe(2);
      expect(data[0].name).toBe('teamA')
      expect(data[1].uuid).toBe('20');
    });

    const req = controller.expectOne(`http://localhost:8080/user/${userId}/usergroups`);
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });

  it('should update user groups for a user', () => {
    const userId = 'user-456';
    const groupsToAssociate = ['group1', 'group2'];
    const mockResponse = { success: true };

    service.updateUserGroup(userId, groupsToAssociate).subscribe(data => {
      expect(data).toEqual(mockResponse);
    });

    const req = controller.expectOne(`http://localhost:8080/user/${userId}/usergroups`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(groupsToAssociate);
    req.flush(mockResponse);
  });


  it('should handle error when fetching all user groups fails', () => {
    service.getAll().subscribe({
      next: () => fail('should have failed with 500 error'),
      error: (err) => {
        expect(err.status).toBe(500);
        expect(err.statusText).toBe('Internal Server Error');
      }
    });

    const req = controller.expectOne('http://localhost:8080/user_groups');
    req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
  });

  it('should handle error when fetching groups associated to a user fails', () => {
    const userId = 'user-123';

    service.getGroupsAssociatedToUser(userId).subscribe({
      next: () => fail('should have failed with 404 error'),
      error: (err) => {
        expect(err.status).toBe(404);
        expect(err.statusText).toBe('Not Found');
      }
    });

    const req = controller.expectOne(`http://localhost:8080/user/${userId}/usergroups`);
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
  });

  it('should handle error when updating user groups fails', () => {
    const userId = 'user-456';
    const groupsToAssociate = ['group1', 'group2'];

    service.updateUserGroup(userId, groupsToAssociate).subscribe({
      next: () => fail('should have failed with 400 error'),
      error: (err) => {
        expect(err.status).toBe(400);
        expect(err.statusText).toBe('Bad Request');
      }
    });

    const req = controller.expectOne(`http://localhost:8080/user/${userId}/usergroups`);
    req.flush('Bad Request', { status: 400, statusText: 'Bad Request' });
  });
});

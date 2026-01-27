import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter, withComponentInputBinding, withDebugTracing } from '@angular/router';
import routeConfig from './routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { withNgxsReduxDevtoolsPlugin } from '@ngxs/devtools-plugin';
import { NgxsModule } from '@ngxs/store';
import { UserGroupState } from './app/user-group/user-group.state';
import { UserState } from './app/user/user.state';
import { associatedUserGroupsState } from './app/person/associatedUserGroups/associatedUserGroups.state';
import { AlbumState } from './app/album/album.state';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routeConfig, withDebugTracing(), withComponentInputBinding()),
    provideAnimations(),
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom( NgxsModule.forRoot([UserGroupState, AlbumState, UserState, associatedUserGroupsState], {
      developmentMode: true
    })),
    withNgxsReduxDevtoolsPlugin(),

  ]
}).catch((err: any) => console.error(err));

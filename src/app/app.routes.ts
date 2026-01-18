import { Routes } from '@angular/router';
import * as PageLayoutModule from './page-layout/page-layout';
import * as NavComponent from './nav/nav';
import * as AccessControlsModule from './access-controls/access-controls';

const PageLayoutComponent = (PageLayoutModule as any).PageLayoutComponent || (PageLayoutModule as any).PageLayout || (PageLayoutModule as any).default;
const AccessControlsComponent = (AccessControlsModule as any).AccessControlsComponent || (AccessControlsModule as any).AccessControls || (AccessControlsModule as any).default;

export const routes: Routes = [
  {
    path: 'page-layout',
    component: PageLayoutComponent,

  },

];

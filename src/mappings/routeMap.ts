import { RouteMap } from '../types';

/*
 * Curated `mfeId -> routeRoles` map. Role constants are duplicated from each
 * frontend-base port's `src/constants.ts` to keep this package dep-free.
 */
export const defaultRouteMap: RouteMap = {
  account: [
    'org.openedx.frontend.role.account',
    'org.openedx.frontend.role.idVerification',
  ],
  'admin-console': [
    'org.openedx.frontend.role.adminConsole',
  ],
  authn: [
    'org.openedx.frontend.role.login',
    'org.openedx.frontend.role.register',
    'org.openedx.frontend.role.resetPassword',
    'org.openedx.frontend.role.confirmPassword',
    'org.openedx.frontend.role.welcome',
  ],
  catalog: [
    'org.openedx.frontend.role.catalog',
    'org.openedx.frontend.role.courses',
    'org.openedx.frontend.role.courseAbout',
  ],
  communications: [
    'org.openedx.frontend.role.communications',
  ],
  gradebook: [
    'org.openedx.frontend.role.gradebook',
  ],
  'learner-dashboard': [
    'org.openedx.frontend.role.dashboard',
  ],
  /* Every Learning route nests under the `learning` role's route. */
  learning: [
    'org.openedx.frontend.role.learning',
  ],
  profile: [
    'org.openedx.frontend.role.profile',
  ],
};

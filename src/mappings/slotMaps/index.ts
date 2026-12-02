import { SlotMap } from '../../types';

import { accountSlotMap } from './account';
import { authnSlotMap } from './authn';
import { catalogSlotMap } from './catalog';
import { footerSlotMap } from './footer';
import { headerSlotMap } from './header';
import { learnerDashboardSlotMap } from './learnerDashboard';
import { learningSlotMap } from './learning';
import { profileSlotMap } from './profile';

export { accountSlotMap } from './account';
export { authnSlotMap } from './authn';
export { catalogSlotMap } from './catalog';
export { footerSlotMap } from './footer';
export { headerSlotMap } from './header';
export { learnerDashboardSlotMap } from './learnerDashboard';
export { learningSlotMap } from './learning';
export { profileSlotMap } from './profile';

/* Per-app slot maps. Add new apps here; on legacy-id collision the later entry wins. */
export const slotMaps: SlotMap[] = [
  headerSlotMap,
  footerSlotMap,
  authnSlotMap,
  learnerDashboardSlotMap,
  catalogSlotMap,
  learningSlotMap,
  accountSlotMap,
  profileSlotMap,
];

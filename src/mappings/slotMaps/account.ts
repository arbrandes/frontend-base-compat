import { SlotMap } from '../../types';

/*
 * frontend-app-account: `legacy-mfe` slot ids -> frontend-base port ids.
 * Defaults come from JSX children (or there are none), so
 * synthetic-defaultContent removal is enough.
 */
export const accountSlotMap: SlotMap = {
  'org.openedx.frontend.account.additional_profile_fields.v1': {
    targetSlotId: 'org.openedx.frontend.slot.account.additionalProfileFields.v1',
  },
  'org.openedx.frontend.account.id_verification_page.v1': {
    sourceAliases: ['id_verification_page_plugin'],
    targetSlotId: 'org.openedx.frontend.slot.account.idVerificationPage.v1',
  },
};

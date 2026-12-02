import { SlotMap, SlotMappingEntry } from '../../types';

const learningAppId = 'org.openedx.frontend.app.learning';
const headerAppId = 'org.openedx.frontend.app.header';

const auxiliarySidebarSlotId = 'org.openedx.frontend.slot.learning.auxiliarySidebar.v1';
const auxiliarySidebarTriggerSlotId = 'org.openedx.frontend.slot.learning.auxiliarySidebarTrigger.v1';
const courseNavigationBarSlotId = 'org.openedx.frontend.slot.header.courseNavigationBar.v1';
const courseNavigationBarExtraContentSlotId = 'org.openedx.frontend.slot.header.courseNavigationBar.extraContent.v1';

const slotId = (leaf: string) => `org.openedx.frontend.slot.learning.${leaf}.v1`;

/* A 1:1 rename whose default comes from JSX children, so synthetic-defaultContent removal is enough. */
const renamed = (leaf: string, sourceAliases?: string[]): SlotMappingEntry => ({
  ...(sourceAliases ? { sourceAliases } : {}),
  targetSlotId: slotId(leaf),
});

/*
 * frontend-app-learning: `legacy-mfe` slot ids -> frontend-base port ids.
 * Mostly 1:1 renames, snake_case to camelCase leaves. The exceptions are
 * commented in place.
 *
 * Deliberately unmapped, because the port has no equivalent (ops on them are
 * skipped with a warning):
 *   - `upgrade_panel.v1` (and its `notification_tray` aliases): the port
 *     dropped the upgrade panel from the sidebar.
 *
 * The legacy `header_learning.v1` and `footer.v1` slots are mapped by the
 * global header and footer maps.
 */
export const learningSlotMap: SlotMap = {
  /* ----- Course outline tab ----- */
  'org.openedx.frontend.learning.course_home_section_outline.v1':
    renamed('courseHomeSectionOutline', ['course_home_section_outline_slot']),
  'org.openedx.frontend.learning.course_outline_tab_notifications.v1':
    renamed('courseOutlineTabNotifications', ['outline_tab_notifications_slot']),

  /* ----- Dates tab ----- */
  'org.openedx.frontend.learning.banner_dates_upgrade.v1': renamed('bannerDatesUpgrade'),

  /* ----- Progress tab ----- */
  'org.openedx.frontend.learning.progress_certificate_status.v1':
    renamed('progressCertificateStatus', ['progress_certificate_status_slot']),
  'org.openedx.frontend.learning.progress_tab_certificate_status_main_body.v1':
    renamed('progressTabCertificateStatusMainBody', ['progress_tab_certificate_status_main_body_slot']),
  'org.openedx.frontend.learning.progress_tab_certificate_status_side_panel.v1':
    renamed('progressTabCertificateStatusSidePanel', ['progress_tab_certificate_status_side_panel_slot']),
  'org.openedx.frontend.learning.progress_tab_course_completion.v1': renamed('progressTabCourseCompletion'),
  'org.openedx.frontend.learning.progress_tab_course_grade.v1':
    renamed('progressTabCourseGrade', ['progress_tab_course_grade_slot']),
  'org.openedx.frontend.learning.progress_tab_grade_breakdown.v1':
    renamed('progressTabGradeBreakdown', ['progress_tab_grade_breakdown_slot']),
  'org.openedx.frontend.learning.progress_tab_related_links.v1':
    renamed('progressTabRelatedLinks', ['progress_tab_related_links_slot']),

  /* ----- Courseware: sequence and unit ----- */
  'org.openedx.frontend.learning.course_breadcrumbs.v1': renamed('courseBreadcrumbs', ['course_breadcrumbs_slot']),
  'org.openedx.frontend.learning.sequence_navigation.v1': renamed('sequenceNavigation'),
  'org.openedx.frontend.learning.unit_title.v1': renamed('unitTitle', ['unit_title_slot']),
  'org.openedx.frontend.learning.next_unit_top_nav_trigger.v1':
    renamed('nextUnitTopNavTrigger', ['next_unit_top_nav_trigger_slot']),
  'org.openedx.frontend.learning.gated_unit_content_message.v1':
    renamed('gatedUnitContentMessage', ['gated_unit_content_message_slot']),
  'org.openedx.frontend.learning.content_iframe_loader.v1':
    renamed('contentIFrameLoader', ['content_iframe_loader_slot']),
  'org.openedx.frontend.learning.content_iframe_error.v1': renamed('contentIFrameError'),
  'org.openedx.frontend.learning.sequence_bottom_navigation.v1': renamed('sequenceBottomNavigation'),
  'org.openedx.frontend.learning.sequence_container.v1': renamed('sequenceContainer', ['sequence_container_slot']),
  'org.openedx.frontend.learning.learner_tools.v1': renamed('learnerTools', ['learner_tools_slot']),
  'org.openedx.frontend.special_exams.submitted_timed_exam_instructions.v1':
    renamed('submittedTimedExamInstructions'),

  /* ----- Courseware: navigation sidebar ----- */
  'org.openedx.frontend.learning.course_outline_sidebar.v1':
    renamed('courseOutlineSidebar', ['course_outline_sidebar_slot']),
  'org.openedx.frontend.learning.course_outline_sidebar_trigger.v1':
    renamed('courseOutlineSidebarTrigger', ['course_outline_sidebar_trigger_slot']),
  'org.openedx.frontend.learning.course_outline_mobile_sidebar_trigger.v1':
    renamed('courseOutlineMobileSidebarTrigger', ['course_outline_mobile_sidebar_trigger_slot']),
  'org.openedx.frontend.learning.course_outline_sidebar_heading.v1': renamed('courseOutlineSidebarHeading'),
  'org.openedx.frontend.learning.course_outline_sidebar_completion_icon.v1':
    renamed('courseOutlineSidebarCompletionIcon'),
  'org.openedx.frontend.learning.course_outline_sidebar_unit.v1': renamed('courseOutlineSidebarUnit'),

  /*
   * ----- Courseware: right (now auxiliary) sidebar -----
   * The port's slots have no JSX default: Learning registers the discussions
   * panel and trigger as widgets. A legacy `Insert` lands as a bare widget,
   * which the port only renders when paired by id with a widget in the other
   * slot (see Learning's sidebar README).
   */
  'org.openedx.frontend.learning.right_sidebar.v1': {
    sourceAliases: [
      'right_sidebar_slot',
      'notifications_discussions_sidebar_slot',
      'org.openedx.frontend.learning.notifications_discussions_sidebar.v1',
    ],
    targetSlotId: auxiliarySidebarSlotId,
    targetDefaultContent: {
      slotIds: [auxiliarySidebarSlotId],
      fromAppIds: [learningAppId],
    },
  },
  'org.openedx.frontend.learning.right_sidebar_trigger.v1': {
    sourceAliases: [
      'right_sidebar_trigger_slot',
      'notifications_discussions_sidebar_trigger_slot',
      'org.openedx.frontend.learning.notifications_discussions_sidebar_trigger.v1',
    ],
    targetSlotId: auxiliarySidebarTriggerSlotId,
    targetDefaultContent: {
      slotIds: [auxiliarySidebarTriggerSlotId],
      fromAppIds: [learningAppId],
    },
  },

  /*
   * ----- Course tabs: now the shell's course navigation bar -----
   * The shell renders the tab links itself, from the course home API, so
   * there is no slot holding just the links. Inserts on `course_tab_links`
   * land right after them, and Hide on its defaults is a no-op.
   */
  'org.openedx.frontend.learning.course_tabs_navigation.v1': {
    targetSlotId: courseNavigationBarSlotId,
    targetDefaultContent: {
      slotIds: [courseNavigationBarSlotId],
      fromAppIds: [headerAppId],
    },
  },
  'org.openedx.frontend.learning.course_tab_links.v1': {
    targetSlotId: courseNavigationBarExtraContentSlotId,
  },

  /* ----- Course exit page ----- */
  'org.openedx.frontend.learning.course_exit_view_courses.v1': renamed('courseExitViewCourses'),
  'org.openedx.frontend.learning.course_recommendations.v1':
    renamed('courseRecommendations', ['course_recommendations_slot']),
  'org.openedx.frontend.learning.course_exit_dashboard_footnote_link.v1':
    renamed('courseExitDashboardFootnoteLink'),
};

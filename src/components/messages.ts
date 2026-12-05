import { defineMessages } from 'react-intl';

export const labels = defineMessages({
  roiAppleAds: { id: 'label.roi-apple-ads', defaultMessage: 'Apple Ads (App Store)' },
  roiAppleInstalls: { id: 'label.roi-apple-installs', defaultMessage: 'Signed up' },
  roiApplePaying: { id: 'label.roi-apple-paying', defaultMessage: 'Paying' },
  roiRateAlongBottom: {
    id: 'label.roi-rate-along-bottom',
    defaultMessage: 'Rate along the bottom',
  },
  roiChannel: { id: 'label.roi-channel', defaultMessage: 'Channel' },
  roiSpent100: { id: 'label.roi-spent-100', defaultMessage: '$100 spent' },
  roiWhenAdsPayOff: {
    id: 'label.roi-when-ads-pay-off',
    defaultMessage: 'At what rate do ads pay off?',
  },
  roiCostPerAdVisitor: {
    id: 'label.roi-cost-per-ad-visitor',
    defaultMessage: 'Cost per ad visitor',
  },
  roiCustomerValue12: {
    id: 'label.roi-customer-value-12',
    defaultMessage: 'What a new customer brings in 12 months',
  },
  roiBreakEvenMarker: { id: 'label.roi-break-even-marker', defaultMessage: 'break-even' },
  roiFunnelSpend: { id: 'label.roi-funnel-spend', defaultMessage: 'Ad spend' },
  roiFunnelVisitors: { id: 'label.roi-funnel-visitors', defaultMessage: 'Visitors' },
  roiFunnelTrials: { id: 'label.roi-funnel-trials', defaultMessage: 'Trials' },
  roiFunnelPaying: { id: 'label.roi-funnel-paying', defaultMessage: 'Paying' },
  roiFunnelEarned: { id: 'label.roi-funnel-earned', defaultMessage: 'Earned in 12 months' },
  roiWhatItTakes: { id: 'label.roi-what-it-takes', defaultMessage: 'What it takes to break even' },
  roiHowMuchToSpend: { id: 'label.roi-how-much-to-spend', defaultMessage: 'How much to spend' },
  roiToday: { id: 'label.roi-today', defaultMessage: 'Today' },
  roiSameAsToday: { id: 'label.roi-same-as-today', defaultMessage: 'Same as today' },
  roiTodayMarker: { id: 'label.roi-today-marker', defaultMessage: 'today' },
  roiTodayLine: { id: 'label.roi-today-line', defaultMessage: 'Today (current spend and rates)' },
  roiYourScenario: { id: 'label.roi-your-scenario', defaultMessage: 'Your scenario' },
  roiAdVisitorsStartTrial: {
    id: 'label.roi-ad-visitors-start-trial',
    defaultMessage: 'Ad visitors who start a trial',
  },
  roiTrialsThatPay: {
    id: 'label.roi-trials-that-pay',
    defaultMessage: 'Trials that become paying',
  },
  roiAdVisitorsWhoPay: {
    id: 'label.roi-ad-visitors-who-pay',
    defaultMessage: 'Ad visitors who pay',
  },
  roiNeededToBreakEven: {
    id: 'label.roi-needed-to-break-even',
    defaultMessage: 'Needed to break even',
  },
  roiAllAds: { id: 'label.roi-all-ads', defaultMessage: 'All ads' },
  roiAbove: { id: 'label.roi-above', defaultMessage: 'Above' },
  roiBelow: { id: 'label.roi-below', defaultMessage: 'Below' },
  roiPayoffTitle: { id: 'label.roi-payoff-title', defaultMessage: 'Do ads pay off?' },
  roiExtraOverYear: {
    id: 'label.roi-extra-over-year',
    defaultMessage: 'Extra money over the next 12 months',
  },
  roiLast30Days: { id: 'label.roi-last-30-days', defaultMessage: 'Last 30 days' },
  roiBlended: { id: 'label.roi-blended', defaultMessage: 'Blended' },
  roiProfitable: { id: 'label.roi-profitable', defaultMessage: 'Profitable' },
  roiNotYet: { id: 'label.roi-not-yet', defaultMessage: 'Not yet' },
  roiNotEnoughData: { id: 'label.roi-not-enough-data', defaultMessage: 'Not enough data' },
  roiMeasured: { id: 'label.roi-measured', defaultMessage: 'Measured' },
  roiEstimated: { id: 'label.roi-estimated', defaultMessage: 'Estimated' },
  roiEstimatedShort: { id: 'label.roi-estimated-short', defaultMessage: 'est.' },
  roiBreakEvenTitle: {
    id: 'label.roi-break-even-title',
    defaultMessage: 'Break-even: when do ads pay for themselves?',
  },
  roiPaybackWithin: { id: 'label.roi-payback-within', defaultMessage: 'Pay back within' },
  roiBeChannel: { id: 'label.roi-be-channel', defaultMessage: 'Channel' },
  roiBeCostPerVisit: { id: 'label.roi-be-cost-per-visit', defaultMessage: 'Cost per visit' },
  roiBeNeeded1: { id: 'label.roi-be-needed-1', defaultMessage: 'Break-even (1 month)' },
  roiBeNeeded12: { id: 'label.roi-be-needed-12', defaultMessage: 'Break-even (12 months)' },
  roiBeCurrent: { id: 'label.roi-be-current', defaultMessage: 'Current rate' },
  roiBeMaxCac: { id: 'label.roi-be-max-cac', defaultMessage: 'Max cost per customer (12 months)' },
  roiBeActualCac: { id: 'label.roi-be-actual-cac', defaultMessage: 'Actual cost per customer' },
  roiBeRoas12: { id: 'label.roi-be-roas-12', defaultMessage: 'Return on ad spend (12 months)' },
  roiBeStatus: { id: 'label.roi-be-status', defaultMessage: 'Status' },
  roiNoneTracedYet: { id: 'label.roi-none-traced-yet', defaultMessage: 'None traced yet' },
  roiBeChartTitle: {
    id: 'label.roi-be-chart-title',
    defaultMessage: 'Net income per $100 of ads within 12 months (blended)',
  },
  roiBreakEven: { id: 'label.roi-break-even', defaultMessage: 'Break-even' },
  roiYouAreHere: { id: 'label.roi-you-are-here', defaultMessage: 'You' },
  roiBeChartSeries: { id: 'label.roi-be-chart-series', defaultMessage: 'Net income per $100' },
  roiBeMoveTitle: { id: 'label.roi-be-move-title', defaultMessage: 'What would move the bar' },
  roiOtherCostsPerCustomer: {
    id: 'label.roi-other-costs-per-customer',
    defaultMessage: 'Other costs per paying customer',
  },
  roiPerMonthShort: { id: 'label.roi-per-month-short', defaultMessage: 'a month' },
  roiFixedCosts: { id: 'label.roi-fixed-costs', defaultMessage: 'Fixed costs' },
  roiTapToSignup: { id: 'label.roi-tap-to-signup', defaultMessage: 'Store tap → app signup' },
  roiAppUsers: { id: 'label.roi-app-users', defaultMessage: 'Web app users' },
  roiNetNextMonth: { id: 'label.roi-net-next-month', defaultMessage: 'Net income next month' },
  roiNetMonth12: { id: 'label.roi-net-month-12', defaultMessage: 'Net income in month 12' },
  roiExtra12: { id: 'label.roi-extra-12', defaultMessage: 'Extra net income over 12 months' },
  roiExtraPaying12: {
    id: 'label.roi-extra-paying-12',
    defaultMessage: 'Extra paying customers by month 12',
  },
  roiAtTodaySpend: { id: 'label.roi-at-today-spend', defaultMessage: "At today's ad spend" },
  roiWhatIf: { id: 'label.roi-what-if', defaultMessage: 'What if you spent more on ads?' },
  roiBasedOn: { id: 'label.roi-based-on', defaultMessage: 'Based on the last' },
  roiReset: { id: 'label.roi-reset', defaultMessage: 'Reset' },
  roiMetaPerMonth: { id: 'label.roi-meta-per-month', defaultMessage: 'Meta ads per month' },
  roiGooglePerMonth: { id: 'label.roi-google-per-month', defaultMessage: 'Google ads per month' },
  roiThisMonth: { id: 'label.roi-this-month', defaultMessage: 'This month' },
  roiLastMonth: { id: 'label.roi-last-month', defaultMessage: 'Last month' },
  roiLast3Months: { id: 'label.roi-last-3-months', defaultMessage: 'Last 3 months' },
  roiLast12Months: { id: 'label.roi-last-12-months', defaultMessage: 'Last 12 months' },
  roiStripe: { id: 'label.roi-stripe', defaultMessage: 'Stripe' },
  roiAppStores: { id: 'label.roi-app-stores', defaultMessage: 'App Store and Google Play' },
  roiAppStoresShort: { id: 'label.roi-app-stores-short', defaultMessage: 'App stores' },
  roiMetaAds: { id: 'label.roi-meta-ads', defaultMessage: 'Meta ads' },
  roiGoogleAds: { id: 'label.roi-google-ads', defaultMessage: 'Google ads' },
  roiMeta: { id: 'label.roi-meta', defaultMessage: 'Meta' },
  roiGoogle: { id: 'label.roi-google', defaultMessage: 'Google' },
  roiNetIncome: { id: 'label.roi-net-income', defaultMessage: 'Net income' },
  roiMonth: { id: 'label.roi-month', defaultMessage: 'Month' },
  roiVisitors: { id: 'label.roi-visitors', defaultMessage: 'Visitors' },
  roiTrials: { id: 'label.roi-trials', defaultMessage: 'Trials' },
  roiNewPaying: { id: 'label.roi-new-paying', defaultMessage: 'New paying' },
  roiVisitedSite: { id: 'label.roi-visited-site', defaultMessage: 'Visited the website' },
  roiStartedTrial: { id: 'label.roi-started-trial', defaultMessage: 'Started a trial' },
  roiNewPayingCustomers: {
    id: 'label.roi-new-paying-customers',
    defaultMessage: 'New paying customers',
  },
  roiUnavailable: { id: 'label.roi-unavailable', defaultMessage: 'unavailable' },
  roiNotConnected: { id: 'label.roi-not-connected', defaultMessage: 'not connected' },
  roiSyncNow: { id: 'label.roi-sync-now', defaultMessage: 'Sync now' },
  roiSyncing: { id: 'label.roi-syncing', defaultMessage: 'Syncing…' },
  roiFlowsTitle: {
    id: 'label.roi-flows-title',
    defaultMessage: 'Money in and ad spend, month by month',
  },
  roiNetTitle: { id: 'label.roi-net-title', defaultMessage: 'Net income, month by month' },
  roiFunnelTitle: {
    id: 'label.roi-funnel-title',
    defaultMessage: 'From website visitor to paying customer',
  },
  roiAllMonths: { id: 'label.roi-all-months', defaultMessage: 'All months' },
  ok: { id: 'label.ok', defaultMessage: 'OK' },
  unknown: { id: 'label.unknown', defaultMessage: 'Unknown' },
  required: { id: 'label.required', defaultMessage: 'Required' },
  save: { id: 'label.save', defaultMessage: 'Save' },
  cancel: { id: 'label.cancel', defaultMessage: 'Cancel' },
  continue: { id: 'label.continue', defaultMessage: 'Continue' },
  delete: { id: 'label.delete', defaultMessage: 'Delete' },
  leave: { id: 'label.leave', defaultMessage: 'Leave' },
  users: { id: 'label.users', defaultMessage: 'Users' },
  createUser: { id: 'label.create-user', defaultMessage: 'Create user' },
  deleteUser: { id: 'label.delete-user', defaultMessage: 'Delete user' },
  username: { id: 'label.username', defaultMessage: 'Username' },
  password: { id: 'label.password', defaultMessage: 'Password' },
  role: { id: 'label.role', defaultMessage: 'Role' },
  user: { id: 'label.user', defaultMessage: 'User' },
  viewOnly: { id: 'label.view-only', defaultMessage: 'View only' },
  manage: { id: 'label.manage', defaultMessage: 'Manage' },
  admin: { id: 'label.admin', defaultMessage: 'Admin' },
  confirm: { id: 'label.confirm', defaultMessage: 'Confirm' },
  details: { id: 'label.details', defaultMessage: 'Details' },
  website: { id: 'label.website', defaultMessage: 'Website' },
  websites: { id: 'label.websites', defaultMessage: 'Websites' },
  myWebsites: { id: 'label.my-websites', defaultMessage: 'My websites' },
  teamWebsites: { id: 'label.team-websites', defaultMessage: 'Team websites' },
  created: { id: 'label.created', defaultMessage: 'Created' },
  createdBy: { id: 'label.created-by', defaultMessage: 'Created By' },
  edit: { id: 'label.edit', defaultMessage: 'Edit' },
  name: { id: 'label.name', defaultMessage: 'Name' },
  manager: { id: 'label.manager', defaultMessage: 'Manager' },
  member: { id: 'label.member', defaultMessage: 'Member' },
  members: { id: 'label.members', defaultMessage: 'Members' },
  accessCode: { id: 'label.access-code', defaultMessage: 'Access code' },
  teamId: { id: 'label.team-id', defaultMessage: 'Team ID' },
  team: { id: 'label.team', defaultMessage: 'Team' },
  teamName: { id: 'label.team-name', defaultMessage: 'Team name' },
  regenerate: { id: 'label.regenerate', defaultMessage: 'Regenerate' },
  remove: { id: 'label.remove', defaultMessage: 'Remove' },
  join: { id: 'label.join', defaultMessage: 'Join' },
  createTeam: { id: 'label.create-team', defaultMessage: 'Create team' },
  joinTeam: { id: 'label.join-team', defaultMessage: 'Join team' },
  settings: { id: 'label.settings', defaultMessage: 'Settings' },
  owner: { id: 'label.owner', defaultMessage: 'Owner' },
  teamOwner: { id: 'label.team-owner', defaultMessage: 'Team owner' },
  teamManager: { id: 'label.team-manager', defaultMessage: 'Team manager' },
  teamMember: { id: 'label.team-member', defaultMessage: 'Team member' },
  teamViewOnly: { id: 'label.team-view-only', defaultMessage: 'Team view only' },
  enableShareUrl: { id: 'label.enable-share-url', defaultMessage: 'Enable share URL' },
  data: { id: 'label.data', defaultMessage: 'Data' },
  trackingCode: { id: 'label.tracking-code', defaultMessage: 'Tracking code' },
  shareUrl: { id: 'label.share-url', defaultMessage: 'Share URL' },
  action: { id: 'label.action', defaultMessage: 'Action' },
  actions: { id: 'label.actions', defaultMessage: 'Actions' },
  domain: { id: 'label.domain', defaultMessage: 'Domain' },
  websiteId: { id: 'label.website-id', defaultMessage: 'Website ID' },
  resetWebsite: { id: 'label.reset-website', defaultMessage: 'Reset website' },
  deleteWebsite: { id: 'label.delete-website', defaultMessage: 'Delete website' },
  transferWebsite: { id: 'label.transfer-website', defaultMessage: 'Transfer website' },
  deleteReport: { id: 'label.delete-report', defaultMessage: 'Delete report' },
  reset: { id: 'label.reset', defaultMessage: 'Reset' },
  addWebsite: { id: 'label.add-website', defaultMessage: 'Add website' },
  addMember: { id: 'label.add-member', defaultMessage: 'Add member' },
  editMember: { id: 'label.edit-member', defaultMessage: 'Edit member' },
  removeMember: { id: 'label.remove-member', defaultMessage: 'Remove member' },
  addDescription: { id: 'label.add-description', defaultMessage: 'Add description' },
  changePassword: { id: 'label.change-password', defaultMessage: 'Change password' },
  currentPassword: { id: 'label.current-password', defaultMessage: 'Current password' },
  newPassword: { id: 'label.new-password', defaultMessage: 'New password' },
  confirmPassword: { id: 'label.confirm-password', defaultMessage: 'Confirm password' },
  timezone: { id: 'label.timezone', defaultMessage: 'Timezone' },
  defaultDateRange: { id: 'label.default-date-range', defaultMessage: 'Default date range' },
  language: { id: 'label.language', defaultMessage: 'Language' },
  theme: { id: 'label.theme', defaultMessage: 'Theme' },
  profile: { id: 'label.profile', defaultMessage: 'Profile' },
  profiles: { id: 'label.profiles', defaultMessage: 'Profiles' },
  dashboard: { id: 'label.dashboard', defaultMessage: 'Dashboard' },
  more: { id: 'label.more', defaultMessage: 'More' },
  realtime: { id: 'label.realtime', defaultMessage: 'Realtime' },
  queries: { id: 'label.queries', defaultMessage: 'Queries' },
  teams: { id: 'label.teams', defaultMessage: 'Teams' },
  teamSettings: { id: 'label.team-settings', defaultMessage: 'Team settings' },
  analytics: { id: 'label.analytics', defaultMessage: 'Analytics' },
  login: { id: 'label.login', defaultMessage: 'Login' },
  logout: { id: 'label.logout', defaultMessage: 'Logout' },
  singleDay: { id: 'label.single-day', defaultMessage: 'Single day' },
  dateRange: { id: 'label.date-range', defaultMessage: 'Date range' },
  viewDetails: { id: 'label.view-details', defaultMessage: 'View details' },
  deleteTeam: { id: 'label.delete-team', defaultMessage: 'Delete team' },
  leaveTeam: { id: 'label.leave-team', defaultMessage: 'Leave team' },
  refresh: { id: 'label.refresh', defaultMessage: 'Refresh' },
  page: { id: 'label.page', defaultMessage: 'Page' },
  pages: { id: 'label.pages', defaultMessage: 'Pages' },
  entry: { id: 'label.entry', defaultMessage: 'Entry' },
  exit: { id: 'label.exit', defaultMessage: 'Exit' },
  referrers: { id: 'label.referrers', defaultMessage: 'Referrers' },
  screen: { id: 'label.screen', defaultMessage: 'Screen' },
  screens: { id: 'label.screens', defaultMessage: 'Screens' },
  browsers: { id: 'label.browsers', defaultMessage: 'Browsers' },
  os: { id: 'label.os', defaultMessage: 'OS' },
  devices: { id: 'label.devices', defaultMessage: 'Devices' },
  countries: { id: 'label.countries', defaultMessage: 'Countries' },
  languages: { id: 'label.languages', defaultMessage: 'Languages' },
  tags: { id: 'label.tags', defaultMessage: 'Tags' },
  segments: { id: 'label.segments', defaultMessage: 'Segments' },
  cohorts: { id: 'label.cohorts', defaultMessage: 'Cohorts' },
  count: { id: 'label.count', defaultMessage: 'Count' },
  average: { id: 'label.average', defaultMessage: 'Average' },
  sum: { id: 'label.sum', defaultMessage: 'Sum' },
  event: { id: 'label.event', defaultMessage: 'Event' },
  events: { id: 'label.events', defaultMessage: 'Events' },
  eventName: { id: 'label.event-name', defaultMessage: 'Event name' },
  query: { id: 'label.query', defaultMessage: 'Query' },
  queryParameters: { id: 'label.query-parameters', defaultMessage: 'Query parameters' },
  back: { id: 'label.back', defaultMessage: 'Back' },
  visitors: { id: 'label.visitors', defaultMessage: 'Visitors' },
  visits: { id: 'label.visits', defaultMessage: 'Visits' },
  filterCombined: { id: 'label.filter-combined', defaultMessage: 'Combined' },
  filterRaw: { id: 'label.filter-raw', defaultMessage: 'Raw' },
  views: { id: 'label.views', defaultMessage: 'Views' },
  none: { id: 'label.none', defaultMessage: 'None' },
  clearAll: { id: 'label.clear-all', defaultMessage: 'Clear all' },
  property: { id: 'label.property', defaultMessage: 'Property' },
  today: { id: 'label.today', defaultMessage: 'Today' },
  lastHours: { id: 'label.last-hours', defaultMessage: 'Last {x} hours' },
  yesterday: { id: 'label.yesterday', defaultMessage: 'Yesterday' },
  thisWeek: { id: 'label.this-week', defaultMessage: 'This week' },
  lastDays: { id: 'label.last-days', defaultMessage: 'Last {x} days' },
  lastMonths: { id: 'label.last-months', defaultMessage: 'Last {x} months' },
  thisMonth: { id: 'label.this-month', defaultMessage: 'This month' },
  thisYear: { id: 'label.this-year', defaultMessage: 'This year' },
  allTime: { id: 'label.all-time', defaultMessage: 'All time' },
  customRange: { id: 'label.custom-range', defaultMessage: 'Custom range' },
  selectWebsite: { id: 'label.select-website', defaultMessage: 'Select website' },
  selectRole: { id: 'label.select-role', defaultMessage: 'Select role' },
  selectDate: { id: 'label.select-date', defaultMessage: 'Select date' },
  selectFilter: { id: 'label.select-filter', defaultMessage: 'Select filter' },
  all: { id: 'label.all', defaultMessage: 'All' },
  session: { id: 'label.session', defaultMessage: 'Session' },
  sessions: { id: 'label.sessions', defaultMessage: 'Sessions' },
  distinctId: { id: 'label.distinct-id', defaultMessage: 'Distinct ID' },
  pageNotFound: { id: 'message.page-not-found', defaultMessage: 'Page not found' },
  activity: { id: 'label.activity', defaultMessage: 'Activity' },
  dismiss: { id: 'label.dismiss', defaultMessage: 'Dismiss' },
  poweredBy: { id: 'label.powered-by', defaultMessage: 'Powered by {name}' },
  pageViews: { id: 'label.page-views', defaultMessage: 'Page views' },
  uniqueVisitors: { id: 'label.unique-visitors', defaultMessage: 'Unique visitors' },
  bounceRate: { id: 'label.bounce-rate', defaultMessage: 'Bounce rate' },
  viewsPerVisit: { id: 'label.views-per-visit', defaultMessage: 'Views per visit' },
  visitDuration: { id: 'label.visit-duration', defaultMessage: 'Visit duration' },
  desktop: { id: 'label.desktop', defaultMessage: 'Desktop' },
  laptop: { id: 'label.laptop', defaultMessage: 'Laptop' },
  tablet: { id: 'label.tablet', defaultMessage: 'Tablet' },
  mobile: { id: 'label.mobile', defaultMessage: 'Mobile' },
  toggleCharts: { id: 'label.toggle-charts', defaultMessage: 'Toggle charts' },
  editDashboard: { id: 'label.edit-dashboard', defaultMessage: 'Edit dashboard' },
  title: { id: 'label.title', defaultMessage: 'Title' },
  view: { id: 'label.view', defaultMessage: 'View' },
  cities: { id: 'label.cities', defaultMessage: 'Cities' },
  regions: { id: 'label.regions', defaultMessage: 'Regions' },
  reports: { id: 'label.reports', defaultMessage: 'Reports' },
  eventData: { id: 'label.event-data', defaultMessage: 'Event data' },
  sessionData: { id: 'label.session-data', defaultMessage: 'Session data' },
  funnel: { id: 'label.funnel', defaultMessage: 'Funnel' },
  funnels: { id: 'label.funnels', defaultMessage: 'Funnels' },
  funnelDescription: {
    id: 'label.funnel-description',
    defaultMessage: 'Understand the conversion and drop-off rate of users.',
  },
  revenue: { id: 'label.revenue', defaultMessage: 'Revenue' },
  revenueDescription: {
    id: 'label.revenue-description',
    defaultMessage: 'Look into your revenue data and how users are spending.',
  },
  attribution: { id: 'label.attribution', defaultMessage: 'Attribution' },
  attributionDescription: {
    id: 'label.attribution-description',
    defaultMessage: 'See how users engage with your marketing and what drives conversions.',
  },
  currency: { id: 'label.currency', defaultMessage: 'Currency' },
  model: { id: 'label.model', defaultMessage: 'Model' },
  path: { id: 'label.path', defaultMessage: 'Path' },
  paths: { id: 'label.paths', defaultMessage: 'Paths' },
  add: { id: 'label.add', defaultMessage: 'Add' },
  update: { id: 'label.update', defaultMessage: 'Update' },
  window: { id: 'label.window', defaultMessage: 'Window' },
  runQuery: { id: 'label.run-query', defaultMessage: 'Run query' },
  field: { id: 'label.field', defaultMessage: 'Field' },
  fields: { id: 'label.fields', defaultMessage: 'Fields' },
  createReport: { id: 'label.create-report', defaultMessage: 'Create report' },
  description: { id: 'label.description', defaultMessage: 'Description' },
  untitled: { id: 'label.untitled', defaultMessage: 'Untitled' },
  type: { id: 'label.type', defaultMessage: 'Type' },
  filter: { id: 'label.filter', defaultMessage: 'Filter' },
  filters: { id: 'label.filters', defaultMessage: 'Filters' },
  breakdown: { id: 'label.breakdown', defaultMessage: 'Breakdown' },
  true: { id: 'label.true', defaultMessage: 'True' },
  false: { id: 'label.false', defaultMessage: 'False' },
  is: { id: 'label.is', defaultMessage: 'Is' },
  isNot: { id: 'label.is-not', defaultMessage: 'Is not' },
  isSet: { id: 'label.is-set', defaultMessage: 'Is set' },
  isNotSet: { id: 'label.is-not-set', defaultMessage: 'Is not set' },
  greaterThan: { id: 'label.greater-than', defaultMessage: 'Greater than' },
  lessThan: { id: 'label.less-than', defaultMessage: 'Less than' },
  greaterThanEquals: { id: 'label.greater-than-equals', defaultMessage: 'Greater than or equals' },
  lessThanEquals: { id: 'label.less-than-equals', defaultMessage: 'Less than or equals' },
  contains: { id: 'label.contains', defaultMessage: 'Contains' },
  doesNotContain: { id: 'label.does-not-contain', defaultMessage: 'Does not contain' },
  includes: { id: 'label.includes', defaultMessage: 'Includes' },
  doesNotInclude: { id: 'label.does-not-include', defaultMessage: 'Does not include' },
  before: { id: 'label.before', defaultMessage: 'Before' },
  after: { id: 'label.after', defaultMessage: 'After' },
  isTrue: { id: 'label.is-true', defaultMessage: 'Is true' },
  isFalse: { id: 'label.is-false', defaultMessage: 'Is false' },
  exists: { id: 'label.exists', defaultMessage: 'Exists' },
  doesNotExist: { id: 'label.doest-not-exist', defaultMessage: 'Does not exist' },
  total: { id: 'label.total', defaultMessage: 'Total' },
  min: { id: 'label.min', defaultMessage: 'Min' },
  max: { id: 'label.max', defaultMessage: 'Max' },
  unique: { id: 'label.unique', defaultMessage: 'Unique' },
  value: { id: 'label.value', defaultMessage: 'Value' },
  overview: { id: 'label.overview', defaultMessage: 'Overview' },
  totalRecords: { id: 'label.total-records', defaultMessage: 'Total records' },
  insight: { id: 'label.insight', defaultMessage: 'Insight' },
  insights: { id: 'label.insights', defaultMessage: 'Insights' },
  insightsDescription: {
    id: 'label.insights-description',
    defaultMessage: 'Dive deeper into your data by using segments and filters.',
  },
  retention: { id: 'label.retention', defaultMessage: 'Retention' },
  retentionDescription: {
    id: 'label.retention-description',
    defaultMessage: 'Measure your website stickiness by tracking how often users return.',
  },
  dropoff: { id: 'label.dropoff', defaultMessage: 'Dropoff' },
  referrer: { id: 'label.referrer', defaultMessage: 'Referrer' },
  hostname: { id: 'label.hostname', defaultMessage: 'Hostname' },
  country: { id: 'label.country', defaultMessage: 'Country' },
  region: { id: 'label.region', defaultMessage: 'Region' },
  city: { id: 'label.city', defaultMessage: 'City' },
  browser: { id: 'label.browser', defaultMessage: 'Browser' },
  device: { id: 'label.device', defaultMessage: 'Device' },
  pageTitle: { id: 'label.pageTitle', defaultMessage: 'Page title' },
  tag: { id: 'label.tag', defaultMessage: 'Tag' },
  segment: { id: 'label.segment', defaultMessage: 'Segment' },
  cohort: { id: 'label.cohort', defaultMessage: 'Cohort' },
  day: { id: 'label.day', defaultMessage: 'Day' },
  date: { id: 'label.date', defaultMessage: 'Date' },
  pageOf: { id: 'label.page-of', defaultMessage: 'Page {current} of {total}' },
  create: { id: 'label.create', defaultMessage: 'Create' },
  search: { id: 'label.search', defaultMessage: 'Search' },
  numberOfRecords: {
    id: 'label.number-of-records',
    defaultMessage: '{x} {x, plural, one {record} other {records}}',
  },
  select: { id: 'label.select', defaultMessage: 'Select' },
  myAccount: { id: 'label.my-account', defaultMessage: 'My account' },
  transfer: { id: 'label.transfer', defaultMessage: 'Transfer' },
  transactions: { id: 'label.transactions', defaultMessage: 'Transactions' },
  uniqueCustomers: { id: 'label.uniqueCustomers', defaultMessage: 'Unique Customers' },
  viewedPage: {
    id: 'message.viewed-page',
    defaultMessage: 'Viewed page',
  },
  collectedData: {
    id: 'message.collected-data',
    defaultMessage: 'Collected data',
  },
  triggeredEvent: {
    id: 'message.triggered-event',
    defaultMessage: 'Triggered event',
  },
  utm: { id: 'label.utm', defaultMessage: 'UTM' },
  utmDescription: {
    id: 'label.utm-description',
    defaultMessage: 'Track your campaigns through UTM parameters.',
  },
  conversionStep: { id: 'label.conversion-step', defaultMessage: 'Conversion step' },
  conversionRate: { id: 'label.conversion-rate', defaultMessage: 'Conversion rate' },
  steps: { id: 'label.steps', defaultMessage: 'Steps' },
  startStep: { id: 'label.start-step', defaultMessage: 'Start Step' },
  endStep: { id: 'label.end-step', defaultMessage: 'End Step' },
  addStep: { id: 'label.add-step', defaultMessage: 'Add step' },
  goal: { id: 'label.goal', defaultMessage: 'Goal' },
  goals: { id: 'label.goals', defaultMessage: 'Goals' },
  goalsDescription: {
    id: 'label.goals-description',
    defaultMessage: 'Track your goals for pageviews and events.',
  },
  journey: { id: 'label.journey', defaultMessage: 'Journey' },
  journeys: { id: 'label.journeys', defaultMessage: 'Journeys' },
  journeyDescription: {
    id: 'label.journey-description',
    defaultMessage: 'Understand how users navigate through your website.',
  },
  compareDates: { id: 'label.compare-dates', defaultMessage: 'Compare dates' },
  compare: { id: 'label.compare', defaultMessage: 'Compare' },
  current: { id: 'label.current', defaultMessage: 'Current' },
  previous: { id: 'label.previous', defaultMessage: 'Previous' },
  previousPeriod: { id: 'label.previous-period', defaultMessage: 'Previous period' },
  previousYear: { id: 'label.previous-year', defaultMessage: 'Previous year' },
  lastSeen: { id: 'label.last-seen', defaultMessage: 'Last seen' },
  firstSeen: { id: 'label.first-seen', defaultMessage: 'First seen' },
  properties: { id: 'label.properties', defaultMessage: 'Properties' },
  channel: { id: 'label.channel', defaultMessage: 'Channel' },
  channels: { id: 'label.channels', defaultMessage: 'Channels' },
  sources: { id: 'label.sources', defaultMessage: 'Sources' },
  medium: { id: 'label.medium', defaultMessage: 'Medium' },
  campaigns: { id: 'label.campaigns', defaultMessage: 'Campaigns' },
  content: { id: 'label.content', defaultMessage: 'Content' },
  terms: { id: 'label.terms', defaultMessage: 'Terms' },
  direct: { id: 'label.direct', defaultMessage: 'Direct' },
  referral: { id: 'label.referral', defaultMessage: 'Referral' },
  affiliate: { id: 'label.affiliate', defaultMessage: 'Affiliate' },
  email: { id: 'label.email', defaultMessage: 'Email' },
  sms: { id: 'label.sms', defaultMessage: 'SMS' },
  organicSearch: { id: 'label.organic-search', defaultMessage: 'Organic search' },
  organicSocial: { id: 'label.organic-social', defaultMessage: 'Organic social' },
  organicShopping: { id: 'label.organic-shopping', defaultMessage: 'Organic shopping' },
  organicVideo: { id: 'label.organic-video', defaultMessage: 'Organic video' },
  paidAds: { id: 'label.paid-ads', defaultMessage: 'Paid ads' },
  paidSearch: { id: 'label.paid-search', defaultMessage: 'Paid search' },
  paidSocial: { id: 'label.paid-social', defaultMessage: 'Paid social' },
  paidShopping: { id: 'label.paid-shopping', defaultMessage: 'Paid shopping' },
  paidVideo: { id: 'label.paid-video', defaultMessage: 'Paid video' },
  grouped: { id: 'label.grouped', defaultMessage: 'Grouped' },
  other: { id: 'label.other', defaultMessage: 'Other' },
  boards: { id: 'label.boards', defaultMessage: 'Boards' },
  apply: { id: 'label.apply', defaultMessage: 'Apply' },
  link: { id: 'label.link', defaultMessage: 'Link' },
  links: { id: 'label.links', defaultMessage: 'Links' },
  pixel: { id: 'label.pixel', defaultMessage: 'Pixel' },
  pixels: { id: 'label.pixels', defaultMessage: 'Pixels' },
  addBoard: { id: 'label.add-board', defaultMessage: 'Add board' },
  addLink: { id: 'label.add-link', defaultMessage: 'Add link' },
  addPixel: { id: 'label.add-pixel', defaultMessage: 'Add pixel' },
  maximize: { id: 'label.maximize', defaultMessage: 'Maximize' },
  remaining: { id: 'label.remaining', defaultMessage: 'Remaining' },
  conversion: { id: 'label.conversion', defaultMessage: 'Conversion' },
  firstClick: { id: 'label.first-click', defaultMessage: 'First click' },
  lastClick: { id: 'label.last-click', defaultMessage: 'Last click' },
  online: { id: 'label.online', defaultMessage: 'Online' },
  preferences: { id: 'label.preferences', defaultMessage: 'Preferences' },
  location: { id: 'label.location', defaultMessage: 'Location' },
  chart: { id: 'label.chart', defaultMessage: 'Chart' },
  table: { id: 'label.table', defaultMessage: 'Table' },
  download: { id: 'label.download', defaultMessage: 'Download' },
  traffic: { id: 'label.traffic', defaultMessage: 'Traffic' },
  behavior: { id: 'label.behavior', defaultMessage: 'Behavior' },
  growth: { id: 'label.growth', defaultMessage: 'Growth' },
  account: { id: 'label.account', defaultMessage: 'Account' },
  application: { id: 'label.application', defaultMessage: 'Application' },
  saveSegment: { id: 'label.save-segment', defaultMessage: 'Save as segment' },
  saveCohort: { id: 'label.save-cohort', defaultMessage: 'Save as cohort' },
  analysis: { id: 'label.analysis', defaultMessage: 'Analysis' },
  destinationUrl: { id: 'label.destination-url', defaultMessage: 'Destination URL' },
  audience: { id: 'label.audience', defaultMessage: 'Audience' },
  invalidUrl: { id: 'label.invalid-url', defaultMessage: 'Invalid URL' },
  environment: { id: 'label.environment', defaultMessage: 'Environment' },
  criteria: { id: 'label.criteria', defaultMessage: 'Criteria' },
  share: { id: 'label.share', defaultMessage: 'Share' },
  support: { id: 'label.support', defaultMessage: 'Support' },
  documentation: { id: 'label.documentation', defaultMessage: 'Documentation' },
  switchAccount: { id: 'label.switch-account', defaultMessage: 'Switch account' },
  savedViews: { id: 'label.saved-views', defaultMessage: 'Saved views' },
  saveView: { id: 'label.save-view', defaultMessage: 'Save view' },
  rename: { id: 'label.rename', defaultMessage: 'Rename' },
  trial: { id: 'label.trial', defaultMessage: 'Trial' },
  signupWindow: { id: 'label.signup-window', defaultMessage: 'Signup window' },
  platform: { id: 'label.platform', defaultMessage: 'Platform' },
  allPlatforms: { id: 'label.all-platforms', defaultMessage: 'All platforms' },
  excludeInternalUsers: {
    id: 'label.exclude-internal-users',
    defaultMessage: 'Exclude internal users',
  },
  trialStarts: { id: 'label.trial-starts', defaultMessage: 'Trial starts' },
  activated: { id: 'label.activated', defaultMessage: 'Activated' },
  activeDaysAtLeast: { id: 'label.active-days-at-least', defaultMessage: '{x}+ active days' },
  pushOptIn: { id: 'label.push-opt-in', defaultMessage: 'Push opt-in' },
  convertedToPaid: { id: 'label.converted-to-paid', defaultMessage: 'Converted to paid' },
  trialJourney: { id: 'label.trial-journey', defaultMessage: 'Trial journey' },
  milestone: { id: 'label.milestone', defaultMessage: 'Milestone' },
  reached: { id: 'label.reached', defaultMessage: 'Reached' },
  dailyActive: {
    id: 'label.daily-active',
    defaultMessage: 'Share of users active on each trial day',
  },
  daysActivePerUser: {
    id: 'label.days-active-per-user',
    defaultMessage: 'How many days each user was active',
  },
  trialDay: { id: 'label.trial-day', defaultMessage: 'Trial day' },
  axisDaysActive: { id: 'label.axis-days-active', defaultMessage: 'Number of days active' },
  axisDayOfTrial: { id: 'label.axis-day-of-trial', defaultMessage: 'Day of the trial' },
  activeDays: { id: 'label.active-days', defaultMessage: 'Active days' },
  weeklyCohorts: { id: 'label.weekly-cohorts', defaultMessage: 'Weekly cohorts' },
  signupWeek: { id: 'label.signup-week', defaultMessage: 'Signup week' },
  inProgress: { id: 'label.in-progress', defaultMessage: 'In progress' },
  trialUsers: { id: 'label.trial-users', defaultMessage: 'Trial users' },
  userId: { id: 'label.user-id', defaultMessage: 'User ID' },
  trialStart: { id: 'label.trial-start', defaultMessage: 'Trial start' },
  ended: { id: 'label.ended', defaultMessage: 'Ended' },
  engagement: { id: 'label.engagement', defaultMessage: 'Actions' },
  subscription: { id: 'label.subscription', defaultMessage: 'Subscription' },
  trialSettings: { id: 'label.trial-settings', defaultMessage: 'Trial settings' },
  trialStartEvent: { id: 'label.trial-start-event', defaultMessage: 'Trial start event' },
  trialLengthDays: { id: 'label.trial-length-days', defaultMessage: 'Trial length (days)' },
  activeDayEvent: { id: 'label.active-day-event', defaultMessage: 'Active day event' },
  openDayEvent: {
    id: 'label.open-day-event',
    defaultMessage: 'App open event (also counts as active; empty = edits only)',
  },
  activationEvent: { id: 'label.activation-event', defaultMessage: 'Activation event' },
  milestones: { id: 'label.milestones', defaultMessage: 'Milestones' },
  engagementEvents: { id: 'label.engagement-events', defaultMessage: 'Engagement events' },
  pushEvent: { id: 'label.push-event', defaultMessage: 'Push opt-in event' },
  pushAnswerProperty: { id: 'label.push-answer-property', defaultMessage: 'Push answer property' },
  pushAnswerValue: { id: 'label.push-answer-value', defaultMessage: 'Push answer value' },
  pushGrantedProperty: {
    id: 'label.push-granted-property',
    defaultMessage: 'Push granted property',
  },
  conversionEvents: { id: 'label.conversion-events', defaultMessage: 'Conversion events' },
  statusProperty: { id: 'label.status-property', defaultMessage: 'Subscription status property' },
  paidStatuses: { id: 'label.paid-statuses', defaultMessage: 'Paid status values' },
  internalProperty: { id: 'label.internal-property', defaultMessage: 'Internal user property' },
  userIdProperty: { id: 'label.user-id-property', defaultMessage: 'User ID property' },
  platformProperty: { id: 'label.platform-property', defaultMessage: 'Platform property' },
  excludeInternalByDefault: {
    id: 'label.exclude-internal-by-default',
    defaultMessage: 'Exclude internal users by default',
  },
  conversionProperty: {
    id: 'label.conversion-property',
    defaultMessage: 'Conversion property (empty = no requirement)',
  },
  conversionPropertyValue: {
    id: 'label.conversion-property-value',
    defaultMessage: 'Conversion property value',
  },
  conversionWindowDays: {
    id: 'label.conversion-window-days',
    defaultMessage: 'Conversion window (days after trial start, 0 = any time)',
  },
  conversionSettleDays: {
    id: 'label.conversion-settle-days',
    defaultMessage: 'Days after trial end until a trial counts as completed',
  },
  convertedCompletedTrials: {
    id: 'label.converted-completed-trials',
    defaultMessage: 'Converted (completed trials, n={n})',
  },
  medianTimeFromStart: {
    id: 'label.median-time-from-start',
    defaultMessage: 'Median time from trial start',
  },
  lastSignupWeeks: { id: 'label.last-signup-weeks', defaultMessage: 'Last {x} signup weeks' },
  billingSettling: { id: 'label.billing-settling', defaultMessage: 'Billing settling' },
  trialStartMode: { id: 'label.trial-start-mode', defaultMessage: 'Trial start definition' },
  trialStartModeExpires: {
    id: 'label.trial-start-mode-expires',
    defaultMessage: 'Trial expiry minus trial length (fallback: start event)',
  },
  trialStartModeEvent: {
    id: 'label.trial-start-mode-event',
    defaultMessage: 'First trial start event',
  },
  trialExpiresProperty: {
    id: 'label.trial-expires-property',
    defaultMessage: 'Trial expiry property',
  },
  daysSinceSignupProperty: {
    id: 'label.days-since-signup-property',
    defaultMessage: 'Days since signup property',
  },
  retrialThresholdDays: {
    id: 'label.retrial-threshold-days',
    defaultMessage: 'Re-trial threshold (days beyond trial length)',
  },
  excludeRetrials: {
    id: 'label.exclude-retrials',
    defaultMessage: 'Exclude re-trials of long-time users',
  },
  promptShown: { id: 'label.prompt-shown', defaultMessage: 'Shown, not opted in' },
  pushShownEvent: { id: 'label.push-shown-event', defaultMessage: 'Push prompt shown event' },
  pushRequireGranted: {
    id: 'label.push-require-granted',
    defaultMessage: 'Push opt-in also requires granted = true',
  },
  beforeTracking: { id: 'label.before-tracking', defaultMessage: 'Before tracking' },
  excludeLateAttached: {
    id: 'label.exclude-late-attached',
    defaultMessage: 'Exclude trials whose expiry was first seen at or after trial end',
  },
  roi: { id: 'label.roi', defaultMessage: 'ROI' },
  netRevenueWindow: { id: 'label.net-revenue-window', defaultMessage: 'Net revenue ({days}d)' },
  saving: { id: 'label.saving', defaultMessage: 'Saving…' },
  plan: { id: 'label.plan', defaultMessage: 'Plan' },
  risk: { id: 'label.risk', defaultMessage: 'Risk' },
  trialEnd: { id: 'label.trial-end', defaultMessage: 'Trial end' },
  calibration: { id: 'label.calibration', defaultMessage: 'Calibration' },
  inTrial: { id: 'label.in-trial', defaultMessage: 'In trial' },
  trialEnded: { id: 'label.trial-ended-not-bought', defaultMessage: 'Trial ended, not bought yet' },
  nextDays: { id: 'label.next-x-days', defaultMessage: 'Next {x} days' },
  activeDaysFirstX: {
    id: 'label.active-days-first-x',
    defaultMessage: 'Active days in the first {x} days',
  },
  trialExpiredNotBought: {
    id: 'label.trial-expired-not-bought',
    defaultMessage: 'Trial ended, not bought',
  },
  lowEngagement: { id: 'label.low-engagement', defaultMessage: 'Low engagement' },
  notActivated: { id: 'label.not-activated', defaultMessage: 'Not activated' },
  projectedConversions: {
    id: 'label.projected-conversions',
    defaultMessage: 'Projected conversions',
  },
  likelyBuyers: {
    id: 'label.likely-buyers',
    defaultMessage: 'Most likely to buy in the next 14 days',
  },
  trialsEndingSoon: { id: 'label.trials-ending-soon', defaultMessage: 'Trials ending soon' },
  trialStatus: { id: 'label.trial-status', defaultMessage: 'Status' },
  probability14: { id: 'label.probability-14', defaultMessage: 'Chance to buy (next 14 days)' },
  eventually: { id: 'label.eventually', defaultMessage: 'eventually' },
  whatPredictsConversion: {
    id: 'label.what-predicts-conversion',
    defaultMessage: 'What predicts conversion',
  },
  activeRecently: { id: 'label.active-recently', defaultMessage: 'active in the last 2 days' },
  usersForecast: { id: 'label.users-forecast', defaultMessage: 'Users in the forecast' },
  byTrialStatus: { id: 'label.by-trial-status', defaultMessage: 'By trial status' },
  byPlatform: { id: 'label.by-platform', defaultMessage: 'By platform' },
  snapshotNow: { id: 'label.snapshot-now', defaultMessage: 'Save snapshot now' },
  howPIsSet: { id: 'label.how-p-is-set', defaultMessage: 'How the chance is set' },
  firstPayment: { id: 'label.first-payment', defaultMessage: 'First payment' },
  backtestInRange: { id: 'label.backtest-in-range', defaultMessage: 'Back-test: in range' },
  backtestOutOfRange: {
    id: 'label.backtest-out-of-range',
    defaultMessage: 'Back-test: outside range',
  },
  notActiveRecently: {
    id: 'label.not-active-recently',
    defaultMessage: 'not active in the last 2 days',
  },
  forecastAccuracyLabel: { id: 'label.forecast-accuracy', defaultMessage: 'Accuracy' },
  noBillingData: { id: 'label.no-billing-data', defaultMessage: 'Why no billing data' },
  aboutTheseNumbers: { id: 'label.about-these-numbers', defaultMessage: 'About these numbers' },
  howCalculated: { id: 'label.how-calculated', defaultMessage: 'How this is calculated' },
  trialsEndingSoonCount: {
    id: 'label.trials-ending-soon-count',
    defaultMessage: 'Trials ending soon ({n})',
  },
  moreInformation: { id: 'label.more-information', defaultMessage: 'More information' },
});

export const messages = defineMessages({
  roiAppleAdsNote: {
    id: 'message.roi-apple-ads-note',
    defaultMessage:
      'People who installed from an Apple ad, matched by Apple through RevenueCat, from app 1.23.0 on. Return per $100 shows once Apple Ads spend is connected.',
  },
  roiAppleAdsNone: {
    id: 'message.roi-apple-ads-none',
    defaultMessage:
      'No Apple Ads installs matched yet. Matching starts with app 1.23.0; new signups appear within about an hour.',
  },
  roiPayingSince: {
    id: 'message.roi-paying-since',
    defaultMessage:
      'Today: {paid} of {trials} trials started since {since} became paying. That is when app store purchases could first be matched to a trial. A small sample, so expect it to move.',
  },
  roiGaugeGreen: {
    id: 'message.roi-gauge-green',
    defaultMessage: 'In the green. Break-even is {be}.',
  },
  roiGaugeAlone: {
    id: 'message.roi-gauge-alone',
    defaultMessage: 'This lever cannot do it alone. It would need {be}.',
  },
  roiGaugeDrop: {
    id: 'message.roi-gauge-drop',
    defaultMessage: 'Needs to drop to {be}. That is {gap} cheaper.',
  },
  roiGaugeValue: {
    id: 'message.roi-gauge-value',
    defaultMessage: 'Needs to reach {be}. That is {gap} more per customer.',
  },
  roiGaugePoints: {
    id: 'message.roi-gauge-points',
    defaultMessage: 'Needs to reach {be}. That is {gap} points more.',
  },
  roiGaugeProven: { id: 'message.roi-gauge-proven', defaultMessage: 'proven {value}' },
  roiGaugeLegend: {
    id: 'message.roi-gauge-legend',
    defaultMessage:
      'Red: ads lose money. Green: ads pay for themselves. Drag a marker to see what it takes to get every bar into the green.',
  },
  roiGraphBreakEven: { id: 'message.roi-graph-break-even', defaultMessage: 'Break-even {rate}' },
  roiGraphBack: { id: 'message.roi-graph-back', defaultMessage: '{amount} back' },
  roiWhatTrial: { id: 'message.roi-what-trial', defaultMessage: 'of ad visitors start a trial' },
  roiWhatPaying: { id: 'message.roi-what-paying', defaultMessage: 'of trials become paying' },
  roiGraphShort: {
    id: 'message.roi-graph-short',
    defaultMessage:
      'Ads pay off once {be} {what}. You are at {lo} to {hi}, so {gap} points short at best.',
  },
  roiGraphEdge: {
    id: 'message.roi-graph-edge',
    defaultMessage: 'Ads pay off once {be} {what}. You are at {lo} to {hi}, so right on the edge.',
  },
  roiGraphAbove: {
    id: 'message.roi-graph-above',
    defaultMessage: 'Ads pay off once {be} {what}. You are at {lo} to {hi}, so above it.',
  },
  roiGraphNever: {
    id: 'message.roi-graph-never',
    defaultMessage: 'Ads cannot pay off on this rate alone. Another lever has to move too.',
  },
  roiHereTrial: {
    id: 'message.roi-here-trial',
    defaultMessage:
      'You are here: from measured website signups only, up to including estimated app signups',
  },
  roiHerePaying: {
    id: 'message.roi-here-paying',
    defaultMessage: 'You are here: the likely range given only {trials} trials to judge from',
  },
  roiGraphHint: {
    id: 'message.roi-graph-hint',
    defaultMessage:
      'Red: ads lose money. Green: ads pay for themselves. The levers below move the green line.',
  },
  roiBreakEvenValue: { id: 'message.roi-break-even-value', defaultMessage: 'break-even {value}' },
  roiGapBelow: {
    id: 'message.roi-gap-below',
    defaultMessage:
      '{per} of every 100 ad visitors become paying customers. You need {need}, so {x}× better across these levers combined.',
  },
  roiGapAbove: {
    id: 'message.roi-gap-above',
    defaultMessage:
      '{per} of every 100 ad visitors become paying customers. Break-even is {need}, so ads pay for themselves.',
  },
  roiLeverLegend: {
    id: 'message.roi-lever-legend',
    defaultMessage:
      'Grey mark: today. Green mark: where that lever has to be to break even, if the others stay where they are.',
  },
  roiSpendNote: {
    id: 'message.roi-spend-note',
    defaultMessage:
      'Spending more grows the result. It does not change whether each $100 pays off.',
  },
  roiPayoffPerChannelGap: {
    id: 'message.roi-payoff-per-channel-gap',
    defaultMessage:
      'Meta: {meta} back, {metaPer} of 100 pay, need {metaNeed}. Google: {google} back, {googlePer} of 100 pay, need {googleNeed}.',
  },
  roiTrialSplit: {
    id: 'message.roi-trial-split',
    defaultMessage:
      'Today: {web} sign up on the website (measured) + {app} via the app stores (estimated: {taps} tap a store button, and about 1 in {n} of them is assumed to sign up in the app).',
  },
  roiPayingSplit: {
    id: 'message.roi-paying-split',
    defaultMessage:
      'Today: of {trials} trials in the last 6 months that are old enough to tell, {paid} paid within {days} days (measured).',
  },
  roiTodayValue: { id: 'message.roi-today-value', defaultMessage: 'today {value}' },
  roiPayoffAnswer: {
    id: 'message.roi-payoff-answer',
    defaultMessage: 'Every $100 on ads brings back about {amount} within a year.',
  },
  roiPayoffPerChannel: {
    id: 'message.roi-payoff-per-channel',
    defaultMessage: 'Meta {meta} · Google {google}, per $100',
  },
  roiPayoffNoData: {
    id: 'message.roi-payoff-no-data',
    defaultMessage: 'Not enough ad traffic in this period to tell yet.',
  },
  roiPayoffBreakEven: {
    id: 'message.roi-payoff-break-even',
    defaultMessage:
      "To break even, about 1 in {need} ad visitors needs to become a paying customer. Right now it's about 1 in {have}.",
  },
  roiTheLastNMonths: { id: 'message.roi-the-last-n-months', defaultMessage: 'the last {n} months' },
  roiPayoffHowVisits: {
    id: 'message.roi-payoff-how-visits',
    defaultMessage:
      'Ad money buys website visits at what a visit from each ad cost in {period}: Meta {meta}, Google {google}.',
  },
  roiPayoffHowConvert: {
    id: 'message.roi-payoff-how-convert',
    defaultMessage:
      'About 1 in {meta} Meta visitors and 1 in {google} Google visitors become paying customers. That comes from what ad visitors did: signed up on the website, or tapped an App Store or Google Play button (assuming 1 in {taps} of those sign up in the app), times the share of trials that end up paying ({paying}%).',
  },
  roiPayoffHowValue: {
    id: 'message.roi-payoff-how-value',
    defaultMessage:
      'A paying customer brings in about {value} in their first year, after fees: {yearly}% pay for a year up front, the rest pay monthly while they stay ({m12}% are still paying after 12 months).',
  },
  roiPayoffHowToday: {
    id: 'message.roi-payoff-how-today',
    defaultMessage:
      'The sliders only change new customers from ads; everyone already paying stays as is. Only {n, plural, one {# month has} other {# months have}} had real ad spend so far, so expect these numbers to move.',
  },
  roiTheLast30Days: { id: 'message.roi-the-last-30-days', defaultMessage: 'the last 30 days' },
  roiBeRollingNote: {
    id: 'message.roi-be-rolling-note',
    defaultMessage:
      'Paid visits, ad spend, store taps and signups cover the last 30 days, so this month counts too. Customer value, trial-to-paying and the "What if" baseline (money in, other visitors) only exist per month, so they come from completed months.',
  },
  roiBeHeadline: {
    id: 'message.roi-be-headline',
    defaultMessage:
      "Your ads pay for themselves within {window} if at least {need} of ad visitors become paying customers. You're at {have} ({source}).",
  },
  roiBeNoSpend: {
    id: 'message.roi-be-no-spend',
    defaultMessage:
      'No paid website visits with ad spend in these months, so there is no break-even to show yet.',
  },
  roiBeVisits: { id: 'message.roi-be-visits', defaultMessage: '{n} paid visits' },
  roiOneIn: { id: 'message.roi-one-in', defaultMessage: '1 in {n}' },
  roiBeMeasuredN: {
    id: 'message.roi-be-measured-n',
    defaultMessage: '{n, plural, one {# payer} other {# payers}}',
  },
  roiBeImmature: {
    id: 'message.roi-be-immature',
    defaultMessage: 'Includes visits under {days} days old (immature)',
  },
  roiBeMargin: { id: 'message.roi-be-margin', defaultMessage: 'needs {need}, currently {have}' },
  roiBeMeasuredHow: {
    id: 'message.roi-be-measured-how',
    defaultMessage:
      'Measured: {payers, plural, one {# paying customer} other {# paying customers}} traced back to a paid click (the UTMs their signup recorded, then their first payment on the web or in the app stores), out of {visits} paid visits at least {days} days old, long enough for the trial and first billing to play out. It replaces the estimate once {min} paying customers are traced. App signups from iOS never carry UTMs, so this undercounts until more customers sign up on the web or on Android.',
  },
  roiBeEstimateHow: {
    id: 'message.roi-be-estimate-how',
    defaultMessage:
      'Estimated: paid visits × (web signups + store taps × tap-to-signup) ÷ visits × trial-to-paying.',
  },
  roiBeEstimateWeb: {
    id: 'message.roi-be-estimate-web',
    defaultMessage: '{rate} of paid visits signed up on the web (observed).',
  },
  roiBeEstimateTaps: {
    id: 'message.roi-be-estimate-taps',
    defaultMessage:
      "{rate} of paid visits tapped an App Store or Google Play badge (observed), and {tapToSignup} of taps are taken to end in an app signup ({assumed, select, yes {assumed default; all traffic's app signups ÷ taps is {ceiling}, but that counts installs from store search too} other {your setting}}).",
  },
  roiBeEstimatePaying: {
    id: 'message.roi-be-estimate-paying',
    defaultMessage:
      '{rate} of trials became paying customers over the last {months} completed months (observed, all trials; a shorter window swings because recent trials have not all had the chance to pay).',
  },
  roiBeChartNote: {
    id: 'message.roi-be-chart-note',
    defaultMessage:
      'Each paying customer is worth about {value} within 12 months. Left of the break-even line, $100 of ads brings in less than $100 within a year.',
  },
  roiBeMoveCost: {
    id: 'message.roi-be-move-cost',
    defaultMessage:
      'Cutting {channel} cost per visit to {cost} lowers its break-even rate to {rate} (now {now}).',
  },
  roiBeMoveYearly: {
    id: 'message.roi-be-move-yearly',
    defaultMessage:
      'Raising the yearly plan share from {from}% to {to}% lowers the blended break-even to {rate} (now {now}).',
  },
  roiOtherCostsTip: {
    id: 'message.roi-other-costs-tip',
    defaultMessage:
      'Hosting, email and other costs per paying customer per month. Subtracted from what a customer is worth, so they raise the break-even rate.',
  },
  roiFixedCostsTip: {
    id: 'message.roi-fixed-costs-tip',
    defaultMessage:
      'Costs you pay every month regardless of customers. They don\'t change the break-even rate per visit; they\'re taken off net income in the "What if" outlook.',
  },
  roiTapToSignupTip: {
    id: 'message.roi-tap-to-signup-tip',
    defaultMessage:
      "Share of store-badge taps that end in an app signup. Leave empty for the default (20%: about 30% of store page visits install, about 65% of installs sign up). All traffic's app signups ÷ taps is {ceiling}, but that includes people who found the app in store search.",
  },
  roiBeFewMonths: {
    id: 'message.roi-be-few-months',
    defaultMessage:
      'Only {n, plural, one {# month has} other {# months have}} had meaningful ad spend so far, so these rates will move as more months come in.',
  },
  roiBeValueHow: {
    id: 'message.roi-be-value-how',
    defaultMessage:
      'A new paying customer brings in about {v1} in the first month and {v12} within 12 months: {yearly}% choose yearly ({yearlyNet} after fees, up front), the rest pay {monthlyNet} a month while they stay ({m6}% still paying after 6 months, {m12}% after 12, from {n} past monthly customers). Yearly renewals ({renewal}%) only come in month 13, so they are not counted.',
  },
  roiBeAdRetention: {
    id: 'message.roi-be-ad-retention',
    defaultMessage:
      'Ad-acquired customers ({n} with 3+ months of history) keep paying like this: {m6}% after 6 months, {m12}% after 12.',
  },
  roiBeAdRetentionPending: {
    id: 'message.roi-be-ad-retention-pending',
    defaultMessage:
      'The retention curve is from all past customers, not ad-acquired ones: {n} customers are traced to ads so far, {three} with 3+ months of history; their own curve shows once {min} have.',
  },
  roiBeCostsIncluded: {
    id: 'message.roi-be-costs-included',
    defaultMessage: 'Break-even includes other costs of {amount} per paying customer a month.',
  },
  roiBeCostsExcluded: {
    id: 'message.roi-be-costs-excluded',
    defaultMessage: 'Break-even does not include other costs (none set).',
  },
  roiBePaidVisitsHow: {
    id: 'message.roi-be-paid-visits-how',
    defaultMessage:
      "Paid visits are the first page of a session on the marketing site from a Google ad (gclid, or tagged google / cpc) or a Meta ad (tagged utm_medium=paid from Facebook, Instagram, Audience Network, Threads or Messenger), leaving out bots and logged-in app sessions. Cost per visit is that channel's website-campaign spend over its paid visits; app-install campaigns are left out because their clicks go straight to the stores.",
  },
  roiProjPaid: {
    id: 'message.roi-proj-paid',
    defaultMessage:
      'At {spend} a month in ads, about {paid} of the {visitors} monthly website visitors would come from ads. Ad visitors become paying customers at about 1 in {meta} (Meta) and 1 in {google} (Google), {source}, rather than the 1 in {all} of all visitors, so that would be about {customers} new paying customers a month.',
  },
  roiPer100: {
    id: 'message.roi-per-100',
    defaultMessage:
      'Each extra $100 on Meta returns about {meta} within 12 months; on Google about {google}.',
  },
  roiProjCosts: {
    id: 'message.roi-proj-costs',
    defaultMessage:
      'Includes other costs of {perCustomer} per paying customer a month and {fixed} of fixed costs a month.',
  },
  roiOutlookHowPaid: {
    id: 'message.roi-outlook-how-paid',
    defaultMessage:
      "How this works: ad dollars buy paid website visits at what a paid visit cost in {months} (Meta {meta}, Google {google}), and those visits become paying customers at their channel's rate from the break-even panel. Today's money in, from all your current customers, stays flat. Extra customers keep paying: {yearly}% choose yearly and pay {yearlyPrice} up front; the rest pay {monthly} a month, and like your past monthly customers {m6}% are still paying after 6 months and {m12}% after 12. Yearly renewals fall after month 12 ({renewal}% of {renewalN} past yearly customers renewed).",
  },
  roiPaybackIn: { id: 'message.roi-payback-in', defaultMessage: 'Pays for itself by month {n}' },
  roiPaybackNone: {
    id: 'message.roi-payback-none',
    defaultMessage: "Doesn't pay for itself within 12 months",
  },
  roiVsTodaySpend: {
    id: 'message.roi-vs-today-spend',
    defaultMessage: "Compared with today's ad spend",
  },
  roiPerMonthNew: {
    id: 'message.roi-per-month-new',
    defaultMessage: '{n} new paying customers a month',
  },
  roiMonthN: { id: 'message.roi-month-n', defaultMessage: 'Month {n}' },
  roiAtSpend: { id: 'message.roi-at-spend', defaultMessage: 'At {spend} a month' },
  roiOutlookHow: {
    id: 'message.roi-outlook-how',
    defaultMessage:
      "How this works: ad dollars buy website visits at what a click cost before ({months}: Meta {meta}, Google {google}). Every visit, from ads or not, becomes a paying customer at your past rate. Today's money in, from all your current customers, stays flat. Extra customers keep paying: {yearly}% choose yearly and pay {yearlyPrice} up front; the rest pay {monthly} a month, and like your past monthly customers {m6}% are still paying after 6 months and {m12}% after 12. Yearly renewals fall after month 12 ({renewal}% of {renewalN} past yearly customers renewed).",
  },
  roiProjSimple: {
    id: 'message.roi-proj-simple',
    defaultMessage:
      'At {spend} a month in ads, about {visitors} people would visit the website each month. In the past, 1 in {n} visitors became a paying customer, so that would be about {customers} new paying customers a month.',
  },
  roiMonthsN: {
    id: 'message.roi-months-n',
    defaultMessage: '{n, plural, one {# month} other {# months}}',
  },
  roiVsToday: { id: 'message.roi-vs-today', defaultMessage: '{delta} vs today' },
  roiProjBeyond: {
    id: 'message.roi-proj-beyond',
    defaultMessage:
      "This is more than 3× anything you've spent before, so treat it as a rough guess.",
  },
  roiProjThin: {
    id: 'message.roi-proj-thin',
    defaultMessage:
      'Only {n, plural, one {# of these months} other {# of these months}} had ad spend, so these numbers will move as more months come in.',
  },
  roiNetIncomeFor: { id: 'message.roi-net-income-for', defaultMessage: 'Net income, {period}' },
  roiSummary: {
    id: 'message.roi-summary',
    defaultMessage: '{moneyIn} came in from customers and {spend} went to ads.',
  },
  roiSummaryShare: {
    id: 'message.roi-summary-share',
    defaultMessage:
      '{moneyIn} came in from customers and {spend} went to ads, so ads cost {share}¢ of every dollar that came in.',
  },
  roiStripeSub: { id: 'message.roi-stripe-sub', defaultMessage: 'Web, after Stripe fees' },
  roiAppStoresSub: {
    id: 'message.roi-app-stores-sub',
    defaultMessage: 'Via RevenueCat, after store cut',
  },
  roiYearlySub: {
    id: 'message.roi-yearly-sub',
    defaultMessage: '{amount} of money in from yearly plans',
  },
  roiFlowsNote: {
    id: 'message.roi-flows-note',
    defaultMessage:
      'Solid lines are money coming in, dashed lines are money going to ads. The shaded area is {period}. * = month so far.',
  },
  roiNetNote: {
    id: 'message.roi-net-note',
    defaultMessage: 'Money in minus ad spend for each month. Brighter bars are {period}.',
  },
  roiCostPerCustomer: {
    id: 'message.roi-cost-per-customer',
    defaultMessage: '{amount} of ad spend per new paying customer.',
  },
  roiNoSpendPeriod: {
    id: 'message.roi-no-spend-period',
    defaultMessage: 'No ad spend in this period.',
  },
  roiFunnelNote: {
    id: 'message.roi-funnel-note',
    defaultMessage:
      'Visitors are people who land on the marketing pages of {hostname}. Bot traffic (sessions from {bots}) and logged-in sessions in the web app are left out; web app users are shown separately in the table. A new paying customer is someone whose first payment fell in this period.',
  },
  roiSoFar: { id: 'message.roi-so-far', defaultMessage: '{month} (so far)' },
  roiFooter: {
    id: 'message.roi-footer',
    defaultMessage:
      'Money in is everything Stripe, the App Store and Google Play paid out, after fees, commission, tax and refunds. Ad spend is Meta and Google as billed. Months are UTC calendar months.',
  },
  roiUpdated: { id: 'message.roi-updated', defaultMessage: 'Updated {date}.' },
  roiStale: {
    id: 'message.roi-stale',
    defaultMessage: '{source} last synced {date}, so its numbers may be out of date.',
  },
  roiFxGapsWarning: {
    id: 'message.roi-fx-gaps-warning',
    defaultMessage: '{n} ad spend rows have no exchange rate and count as $0.',
  },
  roiSyncFailed: {
    id: 'message.roi-sync-failed',
    defaultMessage: '{source} sync failed: {message}',
  },
  error: { id: 'message.error', defaultMessage: 'Something went wrong.' },
  saved: { id: 'message.saved', defaultMessage: 'Saved successfully.' },
  noUsers: { id: 'message.no-users', defaultMessage: 'There are no users.' },
  userDeleted: { id: 'message.user-deleted', defaultMessage: 'User deleted.' },
  noDataAvailable: { id: 'message.no-data-available', defaultMessage: 'No data available.' },
  nothingSelected: { id: 'message.nothing-selected', defaultMessage: 'Nothing selected.' },
  confirmReset: {
    id: 'message.confirm-reset',
    defaultMessage: 'Are you sure you want to reset {target}?',
  },
  confirmDelete: {
    id: 'message.confirm-delete',
    defaultMessage: 'Are you sure you want to delete {target}?',
  },
  confirmRemove: {
    id: 'message.confirm-remove',
    defaultMessage: 'Are you sure you want to remove {target}?',
  },
  confirmLeave: {
    id: 'message.confirm-leave',
    defaultMessage: 'Are you sure you want to leave {target}?',
  },
  minPasswordLength: {
    id: 'message.min-password-length',
    defaultMessage: 'Minimum length of {n} characters',
  },
  noTeams: {
    id: 'message.no-teams',
    defaultMessage: 'You have not created any teams.',
  },
  shareUrl: {
    id: 'message.share-url',
    defaultMessage: 'Your website stats are publicly available at the following URL:',
  },
  trackingCode: {
    id: 'message.tracking-code',
    defaultMessage:
      'To track stats for this website, place the following code in the <head>...</head> section of your HTML.',
  },
  joinTeamWarning: {
    id: 'message.team-already-member',
    defaultMessage: 'You are already a member of the team.',
  },
  actionConfirmation: {
    id: 'message.action-confirmation',
    defaultMessage: 'Type {confirmation} in the box below to confirm.',
  },
  resetWebsite: {
    id: 'message.reset-website',
    defaultMessage: 'To reset this website, type {confirmation} in the box below to confirm.',
  },
  invalidDomain: {
    id: 'message.invalid-domain',
    defaultMessage: 'Invalid domain. Do not include http/https.',
  },
  resetWebsiteWarning: {
    id: 'message.reset-website-warning',
    defaultMessage:
      'All statistics for this website will be deleted, but your settings will remain intact.',
  },
  deleteWebsiteWarning: {
    id: 'message.delete-website-warning',
    defaultMessage: 'All website data will be deleted.',
  },
  deleteTeamWarning: {
    id: 'message.delete-team-warning',
    defaultMessage: 'Deleting a team will also delete all team websites.',
  },
  noResultsFound: {
    id: 'message.no-results-found',
    defaultMessage: 'No results found.',
  },
  noWebsitesConfigured: {
    id: 'message.no-websites-configured',
    defaultMessage: 'You do not have any websites configured.',
  },
  noTeamWebsites: {
    id: 'message.no-team-websites',
    defaultMessage: 'This team does not have any websites.',
  },
  teamWebsitesInfo: {
    id: 'message.team-websites-info',
    defaultMessage: 'Websites can be viewed by anyone on the team.',
  },
  noMatchPassword: { id: 'message.no-match-password', defaultMessage: 'Passwords do not match.' },
  goToSettings: {
    id: 'message.go-to-settings',
    defaultMessage: 'Go to settings',
  },
  activeUsers: {
    id: 'message.active-users',
    defaultMessage: '{x} current {x, plural, one {visitor} other {visitors}}',
  },
  teamNotFound: {
    id: 'message.team-not-found',
    defaultMessage: 'Team not found.',
  },
  visitorLog: {
    id: 'message.visitor-log',
    defaultMessage: 'Visitor from {country} using {browser} on {os} {device}',
  },
  eventLog: {
    id: 'message.event-log',
    defaultMessage: '{event} on {url}',
  },
  incorrectUsernamePassword: {
    id: 'message.incorrect-username-password',
    defaultMessage: 'Incorrect username and/or password.',
  },
  noEventData: {
    id: 'message.no-event-data',
    defaultMessage: 'No event data is available.',
  },
  newVersionAvailable: {
    id: 'message.new-version-available',
    defaultMessage: 'A new version of Umami {version} is available!',
  },
  transferWebsite: {
    id: 'message.transfer-website',
    defaultMessage: 'Transfer website ownership to your account or another team.',
  },
  transferTeamWebsiteToUser: {
    id: 'message.transfer-team-website-to-user',
    defaultMessage: 'Transfer this website to your account?',
  },
  transferUserWebsiteToTeam: {
    id: 'message.transfer-user-website-to-team',
    defaultMessage: 'Select the team to transfer this website to.',
  },
  unauthorized: {
    id: 'message.unauthorized',
    defaultMessage: 'Unauthorized',
  },
  badRequest: {
    id: 'message.bad-request',
    defaultMessage: 'Bad request',
  },
  forbidden: {
    id: 'message.forbidden',
    defaultMessage: 'Forbidden',
  },
  notFound: {
    id: 'message.not-found',
    defaultMessage: 'Not found',
  },
  serverError: {
    id: 'message.sever-error',
    defaultMessage: 'Server error',
  },
  noDataForEvent: { id: 'message.no-data-for-event', defaultMessage: 'No data yet for {event}' },
  usersWithNoActiveDay: {
    id: 'message.users-with-no-active-day',
    defaultMessage: '{x} users had no active day',
  },
  activeOfEligibleShort: {
    id: 'message.active-of-eligible-short',
    defaultMessage: '{active} of {eligible}',
  },
  paidSoFar: { id: 'message.paid-so-far', defaultMessage: '{n} paid so far' },
  activeOfEligible: {
    id: 'message.active-of-eligible',
    defaultMessage: '{active} of {eligible} users whose trial reached this day',
  },
  changeVsPrevious: { id: 'message.change-vs-previous', defaultMessage: 'vs. previous {x} days' },
  milestonesHint: {
    id: 'message.milestones-hint',
    defaultMessage: 'One milestone per line, in order. Separate alternative events with |.',
  },
  commaSeparatedHint: { id: 'message.comma-separated-hint', defaultMessage: 'Comma-separated.' },
  internalUsersExcluded: {
    id: 'message.internal-users-excluded',
    defaultMessage: '{x} internal users excluded.',
  },
  trialUserEvents: {
    id: 'message.trial-user-events',
    defaultMessage: 'Events for {userId} from one day before trial start (max 1,000).',
  },
  trialsNotFinished: {
    id: 'message.trials-not-finished',
    defaultMessage: 'Trials not finished yet',
  },
  noComparisonTrackingStarted: {
    id: 'message.no-comparison-tracking-started',
    defaultMessage: 'No comparison: tracking started {date}',
  },
  noComparisonNoData: {
    id: 'message.no-comparison-no-data',
    defaultMessage: 'No comparison: no data yet',
  },
  lowSampleDays: {
    id: 'message.low-sample-days',
    defaultMessage: 'Days with fewer than {x} users are greyed out.',
  },
  noComparisonPreviousUnfinished: {
    id: 'message.no-comparison-previous-unfinished',
    defaultMessage: 'No comparison: previous trials not finished yet',
  },
  noUserIdForEvent: {
    id: 'message.no-user-id-for-event',
    defaultMessage: '{event} has data but no {property} property, so no trial starts can be found',
  },
  trialStartSources: {
    id: 'message.trial-start-sources',
    defaultMessage: 'Starts: {derived} from {property}, {event} from {startEvent}',
  },
  excludedRetrials: {
    id: 'message.excluded-retrials',
    defaultMessage: '{x} re-trials of long-time users excluded',
  },
  notObservedDuringTrial: {
    id: 'message.not-observed-during-trial',
    defaultMessage: '{x} first seen after their trial ended',
  },
  noPushPromptYet: {
    id: 'message.no-push-prompt-yet',
    defaultMessage: 'No push prompt recorded yet',
  },
  noTrialStartsSince: {
    id: 'message.no-trial-starts-since',
    defaultMessage: 'No trial starts since {date}',
  },
  noOneSawPrompt: {
    id: 'message.no-one-saw-prompt',
    defaultMessage: 'No trial starter has seen the prompt yet',
  },
  pushSince: { id: 'message.push-since', defaultMessage: 'Since {date}' },
  sawPrompt: {
    id: 'message.saw-prompt',
    defaultMessage: 'Saw prompt: {pct} of trial starters ({n})',
  },
  pushNotEligible: {
    id: 'message.push-not-eligible',
    defaultMessage: 'Trial started before the first push prompt was shown',
  },
  rateN: { id: 'message.rate-n', defaultMessage: 'n = {n}' },
  excludedLateAttached: {
    id: 'message.excluded-late-attached',
    defaultMessage: '{x} with trial expiry attached only after the trial excluded',
  },
  roiHeadline: {
    id: 'message.roi-headline',
    defaultMessage: 'Last {days} days: every $1 of ad spend returned {roas} within {window} days.',
  },
  roiHeadlineNoSpend: {
    id: 'message.roi-headline-no-spend',
    defaultMessage: 'Last {days} days: no ad spend recorded yet.',
  },
  roiSpendNeeded: {
    id: 'message.roi-spend-needed',
    defaultMessage: 'To earn {target} you would need to spend about {spend} at current efficiency.',
  },
  roiHeadlineImmature: {
    id: 'message.roi-headline-immature',
    defaultMessage:
      'Immature: some trials started less than {days} days ago, so revenue is still coming in.',
  },
  roiImmature: {
    id: 'message.roi-immature',
    defaultMessage: 'immature: {mature} of {n} trials past {days} days',
  },
  roiLtvNote: {
    id: 'message.roi-ltv-note',
    defaultMessage: 'projected: {arpu}/month per payer ÷ {churn} monthly churn (n = {n})',
  },
  roiSyncError: { id: 'message.roi-sync-error', defaultMessage: 'Last sync failed: {message}' },
  roiLastSync: { id: 'message.roi-last-sync', defaultMessage: 'Last successful sync: {date}' },
  roiFunnelHeadline: {
    id: 'message.roi-funnel-headline',
    defaultMessage:
      'Last {days} days: {spend} on ads, {visitors} website visitors, {trials} trials, {customers} paying customers, {revenue} net revenue from them so far.',
  },
  roiReturn: {
    id: 'message.roi-return',
    defaultMessage: 'Every $1 of ad spend has brought back {roas} so far.',
  },
  roiStillRunning: {
    id: 'message.roi-still-running',
    defaultMessage:
      '{n} of these trials are still running, so customers and revenue will still grow.',
  },
  roiOfVisitors: {
    id: 'message.roi-of-visitors',
    defaultMessage: '{rate} of visitors',
  },
  roiOfCompletedTrials: {
    id: 'message.roi-of-completed-trials',
    defaultMessage: '{rate} of {n} completed trials',
  },
  roiCashInNote: {
    id: 'message.roi-cash-in-note',
    defaultMessage:
      'Stripe net {stripe} + RevenueCat proceeds {revenuecat}, from all customers, not only this funnel.',
  },
  roiUnmatched: {
    id: 'message.roi-unmatched',
    defaultMessage: '{n} Stripe transactions not matched to a user',
  },
  roiSpendFxGaps: {
    id: 'message.roi-spend-fx-gaps',
    defaultMessage: '{n} spend rows without an FX rate',
  },
  roiSessionsOn: {
    id: 'message.roi-sessions-on',
    defaultMessage: 'Sessions on {hostname}',
  },
  roiRevenueSince: {
    id: 'message.roi-revenue-since',
    defaultMessage: 'Revenue events since {date}',
  },
  roiFxGaps: {
    id: 'message.roi-fx-gaps',
    defaultMessage: 'FX gaps: {revenue} revenue, {spend} spend rows',
  },
  forecastScope: {
    id: 'message.forecast-scope',
    defaultMessage:
      'Users currently in their trial or up to {days} days after it ended, when most purchases happen. The signup-window filter does not apply here; platform and internal filters do.',
  },
  snapshotSaved: {
    id: 'message.forecast-snapshot-saved',
    defaultMessage: "Saved today's forecast snapshot.",
  },
  snapshotAlreadySaved: {
    id: 'message.forecast-snapshot-exists',
    defaultMessage: 'Today’s snapshot already exists; outcomes were updated.',
  },
  snapshotFailed: {
    id: 'message.forecast-snapshot-failed',
    defaultMessage: 'Could not save the snapshot: {message}',
  },
  forecastRevenuePartial: {
    id: 'message.forecast-revenue-partial',
    defaultMessage:
      'Expected first payment per new customer: {app} in the apps, {web} on the web ({monthly} choose monthly). Only one of Stripe and RevenueCat has synced transactions, so the other platform is at gross list price.',
  },
  forecastHeadline: {
    id: 'message.forecast-headline',
    defaultMessage:
      'Likely new paying customers: {a7}–{b7} in the next 7 days and {a14}–{b14} in the next 14 days (most likely about {x} and {y}), about {revenue} in first payments.',
  },
  forecastRange: {
    id: 'message.forecast-range',
    defaultMessage: 'Most likely about {x}',
  },
  forecastRevenue: {
    id: 'message.forecast-revenue',
    defaultMessage: '{amount} first-payment revenue ({low}–{high})',
  },
  forecastRevenueNet: {
    id: 'message.forecast-revenue-net',
    defaultMessage:
      'Expected first payment per new customer: {app} in the apps, {web} on the web ({monthly} choose monthly), net of store and Stripe fees from synced transactions.',
  },
  forecastRevenueGross: {
    id: 'message.forecast-revenue-gross',
    defaultMessage:
      'Expected first payment per new customer: {app} ({monthly} choose monthly). Gross list price: no Stripe or RevenueCat transactions synced yet, so fees are not deducted.',
  },
  forecastModel: {
    id: 'message.forecast-model',
    defaultMessage:
      'Behavior model: what each user has done so far (active days, counting edits and app opens, whether they were active in the last 2 days, and whether they activated), read at trial days 3, 5, 7, 9, 11 and the last day and compared with past users at the same point. Small groups are pulled toward similar users. {rate} of trials convert, based on {n} trials since {since} with {conversions} conversions. Open trials count partially.',
  },
  forecastBillingNote: {
    id: 'message.forecast-billing-note',
    defaultMessage:
      'Billing status is not used: the 14-day trial is the app’s own trial with no payment method on file, so nothing is charged automatically.',
  },
  forecastBacktestIn: {
    id: 'message.forecast-backtest-in',
    defaultMessage:
      'Back-test: for {n} trials that ended in the last 14 days, a forecast made 3 days before trial end predicted {predicted} conversions (range {low}–{high}); {actual} happened. Within range.',
  },
  forecastBacktestOut: {
    id: 'message.forecast-backtest-out',
    defaultMessage:
      'Back-test: for {n} trials that ended in the last 14 days, a forecast made 3 days before trial end predicted {predicted} conversions (range {low}–{high}); {actual} happened. Outside the range.',
  },
  forecastRanking: {
    id: 'message.forecast-ranking',
    defaultMessage:
      'Ranking check on {n} trials that ended in the last {days} days ({conversions} bought): {auc} for this model vs {previous} for the old first-3-days model (0.5 = coin flip, 1 = perfect).',
  },
  forecastAccuracy: {
    id: 'message.forecast-accuracy',
    defaultMessage:
      'Forecast accuracy, last {weeks} weeks: predicted {predicted} conversions within 7 days, actual {actual}',
  },
  forecastAccuracyPending: {
    id: 'message.forecast-accuracy-pending',
    defaultMessage:
      'Forecast accuracy: snapshots are saved nightly; the first comparison appears once a snapshot is 7 days old.',
  },
  forecastInsightNote: {
    id: 'message.forecast-insight-note',
    defaultMessage:
      'Conversion rate by behavior over {n} completed trials (raw, not smoothed). Grey bars have fewer than 10 users. Late purchases can still add to recent trials.',
  },
  forecastNoTracking: {
    id: 'message.forecast-no-tracking',
    defaultMessage:
      'No forecast yet: the conversion, active-day and activation events must all be tracked.',
  },
  forecastNoTraining: {
    id: 'message.forecast-no-training',
    defaultMessage:
      'No forecast yet: no trials have passed their first 3 days since tracking started.',
  },
  trialDayX: { id: 'message.trial-day-x', defaultMessage: 'Trial day {x}' },
  endedDaysAgo: { id: 'message.ended-days-ago', defaultMessage: 'Ended {x} d ago' },
  forecastHow1: {
    id: 'message.forecast-how-1',
    defaultMessage:
      'Each of the {n} users gets a chance of buying. It comes from past trial users who had done about the same by the same point in their trial: how many days they were active (edits or app opens), whether they were active in the last 2 days, and whether they activated. Small groups are pulled toward similar users so they don’t swing to extremes; overall, {rate} of trials convert.',
  },
  forecastHow2: {
    id: 'message.forecast-how-2',
    defaultMessage:
      'That chance is spread over time by when people usually buy: a few during the trial, most in the days right after it ends, and a tail up to {days} days later. Someone 10 days past their trial end has used up most of their buying window, so their chance for the next 7 days is small.',
  },
  forecastHow3: {
    id: 'message.forecast-how-3',
    defaultMessage:
      'The headline adds up everyone’s chances: 20 users at 10% each make 2 expected customers. {x} in the next 7 days is that sum; it can be a fraction because it is an average.',
  },
  forecastHow4: {
    id: 'message.forecast-how-4',
    defaultMessage:
      'The range comes from simulating {runs} possible outcomes (each user buys or not, with their chance) and taking the middle 80%.',
  },
  forecastRangeTip: {
    id: 'message.forecast-range-tip',
    defaultMessage:
      'The range is the middle 80% of {runs} simulated outcomes; “most likely” is their average. With only a few buyers a week, the real number naturally swings within this range.',
  },
  forecastPTip: {
    id: 'message.forecast-p-tip',
    defaultMessage:
      'Chance this user buys in the next 14 days. Tap or hover a value for the 7-day chance, the chance of buying at all, and the user’s behavior group.',
  },
  forecastRiskTip: {
    id: 'message.forecast-risk-tip',
    defaultMessage:
      'Trial ended, not bought: access stopped and they haven’t paid yet. Low engagement: at most 1 active day so far. Not activated: never reached activation_complete.',
  },
  forecastScopeShort: {
    id: 'message.forecast-scope-short',
    defaultMessage: 'Current trials · not filtered by signup window',
  },
  forecastPDetail: {
    id: 'message.forecast-p-detail',
    defaultMessage:
      'Next 7 days: {p7} · next 14 days: {p14} · buys at all: {total}. Behavior group: {segment}.',
  },
  forecastSegment: {
    id: 'message.forecast-segment',
    defaultMessage: 'By day {day}: {days} active days · {activated} · {recent}',
  },
  forecastSimilarBought: {
    id: 'message.forecast-similar-bought',
    defaultMessage: '{x} of {n} like them bought',
  },
});

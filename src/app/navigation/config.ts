import type { ProfileRole } from '@/shared/api/contracts/session';
import type { NavNode, RoleNav } from './types';

const leaf = (
  id: string,
  labelKey: NavNode['labelKey'],
  module: NavNode['module'],
  extra: Partial<NavNode> = {},
): NavNode => ({ id, labelKey, module, segment: id, ...extra });

/**
 * Меню предпринимателя — по макетам руководителя (8 групп). Отличается от приложения А ТЗ группировкой;
 * состав разделов и номера модулей сохранены. Расхождение зафиксировано в docs/PERPLEXITY_BRIEF.md.
 */
const entrepreneur: RoleNav = {
  mobileSlots: ['home', 'tasks', 'messages'],
  tree: [
    {
      id: 'workspace', labelKey: 'nav.workspace', module: 'M02', segment: 'workspace',
      children: [
        { id: 'home', labelKey: 'nav.home', module: 'M02', segment: '', icon: 'home', miniApp: true },
        leaf('roadmap', 'nav.roadmap', 'M05', { icon: 'map' }),
        leaf('tasks', 'nav.tasks', 'M17', { icon: 'check-square', miniApp: true }),
        leaf('goals', 'nav.goals', 'M18', { icon: 'target' }),
        leaf('calendar', 'nav.calendar', 'M14', { icon: 'clock' }),
        leaf('messages', 'nav.messages', 'M32', { icon: 'chat', miniApp: true }),
        leaf('contacts', 'nav.contacts', 'M11', { icon: 'users' }),
      ],
    },
    {
      id: 'research', labelKey: 'nav.research', module: 'M06', segment: 'research',
      children: [
        leaf('market', 'nav.market', 'M06'),
        leaf('demand', 'nav.demand', 'M07'),
        leaf('idea', 'nav.idea', 'M07', { paths: ['startup'] }),
        leaf('suppliers', 'nav.suppliers', 'M29'),
      ],
    },
    {
      id: 'launch', labelKey: 'nav.launch', module: 'M08', segment: 'launch',
      children: [
        leaf('strategy', 'nav.strategy', 'M08'),
        leaf('budget', 'nav.budget', 'M08'),
        leaf('financial-model', 'nav.financialModel', 'M09'),
        leaf('documents', 'nav.documents', 'M12'),
        leaf('taxes', 'nav.taxes', 'M13'),
        leaf('technology', 'nav.technology', 'M10', { paths: ['startup', 'it'] }),
      ],
    },
    {
      id: 'sales', labelKey: 'nav.salesAndMarketing', module: 'M22', segment: 'sales',
      children: [
        leaf('marketing', 'nav.marketing', 'M22'),
        leaf('advertising', 'nav.advertising', 'M30'),
        leaf('sites', 'nav.sites', 'M19'),
        leaf('design', 'nav.design', 'M21'),
        leaf('crm', 'nav.crm', 'M23'),
        leaf('card', 'nav.card', 'M31'),
      ],
    },
    {
      id: 'money', labelKey: 'nav.money', module: 'M27', segment: 'money',
      children: [leaf('funding', 'nav.funding', 'M27'), leaf('banks', 'nav.banks', 'M28')],
    },
    {
      id: 'team-resources', labelKey: 'nav.teamResources', module: 'M34', segment: 'team-resources',
      children: [
        leaf('ai-employees', 'nav.aiEmployees', 'M34', { miniApp: true }),
        leaf('team', 'nav.team', 'M16'),
        leaf('hiring', 'nav.hiring', 'M15'),
        leaf('experts', 'nav.experts', 'M38'),
        leaf('exchange', 'nav.exchange', 'M20', { miniApp: true }),
      ],
    },
    {
      id: 'growth', labelKey: 'nav.growth', module: 'M24', segment: 'growth',
      children: [
        leaf('analytics', 'nav.analytics', 'M24'),
        leaf('monitoring', 'nav.competitors', 'M25'),
        leaf('scaling', 'nav.scaling', 'M26'),
        leaf('sell-or-close', 'nav.sellOrClose', 'M37'),
      ],
    },
    {
      id: 'more-group', labelKey: 'nav.moreGroup', module: 'M36', segment: 'more-group',
      children: [
        leaf('learning', 'nav.learning', 'M36'),
        leaf('safety', 'nav.safety', 'M33'),
        leaf('plans', 'nav.plans', 'M40'),
        leaf('settings', 'nav.settings', 'M01'),
      ],
    },
  ],
};

const home = (module: NavNode['module'] = 'M39'): NavNode => ({
  id: 'home', labelKey: 'nav.home', module, segment: '', icon: 'home', miniApp: true,
});
const messages = (): NavNode => leaf('messages', 'nav.messages', 'M32', { icon: 'chat', miniApp: true });
const section = (id: string, key: NavNode['labelKey'], extra: Partial<NavNode> = {}): NavNode =>
  leaf(id, key, 'M39', extra);

/** М39: меню остальных ролей. */
const roles: Record<Exclude<ProfileRole, 'entrepreneur'>, RoleNav> = {
  investor: {
    mobileSlots: ['home', 'search-projects', 'messages'],
    tree: [
      home(),
      section('search-projects', 'nav.searchProjects', { icon: 'search' }),
      section('deal-funnel', 'nav.dealFunnel', { icon: 'trend' }),
      section('portfolio', 'nav.portfolio', { icon: 'coins' }),
      messages(),
      section('investor-profile', 'nav.profile', { icon: 'user' }),
      section('plan', 'nav.plan', { icon: 'sliders' }),
    ],
  },
  franchisor: {
    mobileSlots: ['home', 'applications', 'messages'],
    tree: [
      home(),
      section('my-franchises', 'nav.myFranchises', { icon: 'grid' }),
      section('applications', 'nav.applications', { icon: 'check-square' }),
      section('my-network', 'nav.myNetwork', { icon: 'users' }),
      section('promotion', 'nav.promotion', { icon: 'megaphone' }),
      section('statistics', 'nav.statistics', { icon: 'chart' }),
      section('plan', 'nav.plan', { icon: 'sliders' }),
      messages(),
    ],
  },
  advertiser: {
    mobileSlots: ['home', 'applications', 'messages'],
    tree: [
      home(),
      section('profile', 'nav.profile', { icon: 'user' }),
      section('applications', 'nav.applications', { icon: 'check-square' }),
      section('businesses', 'nav.businesses', { icon: 'grid' }),
      section('promotion', 'nav.promotion', { icon: 'megaphone' }),
      section('statistics', 'nav.statistics', { icon: 'chart' }),
      messages(),
    ],
  },
  jobseeker: {
    mobileSlots: ['home', 'vacancies', 'messages'],
    tree: [
      home(),
      section('resume', 'nav.resume', { icon: 'user' }),
      section('vacancies', 'nav.vacancies', { icon: 'search' }),
      section('responses', 'nav.responses', { icon: 'check-square' }),
      section('invitations', 'nav.invitations', { icon: 'chat' }),
      section('learning', 'nav.learning', { icon: 'book' }),
      messages(),
    ],
  },
  partner: {
    mobileSlots: ['home', 'search-projects', 'messages'],
    tree: [
      home(),
      section('profile', 'nav.profile', { icon: 'user' }),
      section('search-projects', 'nav.searchProjects', { icon: 'search' }),
      section('responses', 'nav.responses', { icon: 'check-square' }),
      messages(),
      section('plan', 'nav.plan', { icon: 'sliders' }),
    ],
  },
  contractor: {
    mobileSlots: ['home', 'orders', 'messages'],
    tree: [
      home(),
      section('orders', 'nav.orders', { icon: 'search', miniApp: true }),
      section('my-responses', 'nav.myResponses', { icon: 'check-square', miniApp: true }),
      section('my-deals', 'nav.myDeals', { icon: 'coins', miniApp: true }),
      section('portfolio', 'nav.portfolioWorks', { icon: 'grid' }),
      section('payouts', 'nav.payouts', { icon: 'coins' }),
      section('profile', 'nav.profile', { icon: 'user' }),
      messages(),
    ],
  },
  expert: {
    mobileSlots: ['home', 'consultations', 'messages'],
    tree: [
      home(),
      section('schedule', 'nav.schedule', { icon: 'clock' }),
      section('consultations', 'nav.consultations', { icon: 'chat' }),
      section('payouts', 'nav.payouts', { icon: 'coins' }),
      section('profile', 'nav.profile', { icon: 'user' }),
      messages(),
    ],
  },
};

export const NAV_BY_ROLE: Record<ProfileRole, RoleNav> = { entrepreneur, ...roles };

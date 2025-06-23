export enum NavigationRouter {
  Client = 'client',
  CompanyData = 'company-data',
  Category = 'category',
  Currency = 'currency',
  Task = 'task',
  VPAnnouncement = 'vp-notification',
  LeadTracking = 'lead-tracking',
  Pipeline = 'pipeline',
  Supplier = 'supplier',
  ResourceRequest = 'resource-request',
}

export const PageTitle = [
  {
    router: NavigationRouter.Client,
    title: 'Client',
  },
  {
    router: NavigationRouter.CompanyData,
    title: 'Company Data',
  },
  {
    router: NavigationRouter.Category,
    title: 'Category',
  },
  {
    router: NavigationRouter.Currency,
    title: 'Currency',
  },
  {
    router: NavigationRouter.Task,
    title: 'Task',
  },
  {
    router: NavigationRouter.VPAnnouncement,
    title: 'VP Notification',
  },
  {
    router: NavigationRouter.LeadTracking,
    title: 'Lead Tracking',
  },
  {
    router: NavigationRouter.Pipeline,
    title: 'Pipeline',
  },
  {
    router: NavigationRouter.Supplier,
    title: 'Supplier DB',
  },
  {
    router: NavigationRouter.ResourceRequest,
    title: 'Resource Request',
  },
];

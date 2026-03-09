import { Routes } from '@angular/router';

// ALL ROUTES ARE PUBLIC FOR DEV TESTING
// TODO: Uncomment authGuard and roleGuard for production

export const routes: Routes = [
  // Auth Routes
  {
    path: 'auth',
    loadComponent: () => import('./pages/auth/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      {
        path: 'login',
        loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'verify-email',
        loadComponent: () => import('./pages/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./pages/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
      },
      {
        path: 'reset-password',
        loadComponent: () => import('./pages/auth/reset-password/reset-password.component').then(m => m.ResetPasswordComponent)
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  },

  // Main Layout
  {
    path: '',
    loadComponent: () => import('./components/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      // Marketplace
      {
        path: 'marketplace',
        loadComponent: () => import('./pages/marketplace/marketplace.component').then(m => m.MarketplaceComponent)
      },
      {
        path: 'tickets/:id',
        loadComponent: () => import('./pages/marketplace/ticket-detail/ticket-detail.component').then(m => m.TicketDetailComponent)
      },

      // Cart & Checkout
      {
        path: 'cart',
        loadComponent: () => import('./pages/marketplace/cart/cart.component').then(m => m.CartComponent)
      },
      {
        path: 'checkout',
        loadComponent: () => import('./pages/marketplace/checkout/checkout.component').then(m => m.CheckoutComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('./pages/marketplace/orders/orders.component').then(m => m.OrdersComponent)
      },
      {
        path: 'orders/:id',
        loadComponent: () => import('./pages/marketplace/order-detail/order-detail.component').then(m => m.OrderDetailComponent)
      },

      // Dashboard
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/shared/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },

      // Seller Routes
      {
        path: 'seller',
        children: [
          {
            path: 'onboarding',
            loadComponent: () => import('./pages/seller/onboarding/onboarding.component').then(m => m.OnboardingComponent)
          },
          {
            path: 'tickets',
            loadComponent: () => import('./pages/seller/tickets/tickets.component').then(m => m.TicketsComponent)
          },
          {
            path: 'tickets/create',
            loadComponent: () => import('./pages/seller/tickets/create-ticket/create-ticket.component').then(m => m.CreateTicketComponent)
          },
          {
            path: 'tickets/edit/:id',
            loadComponent: () => import('./pages/seller/tickets/edit-ticket/edit-ticket.component').then(m => m.EditTicketComponent)
          },
          {
            path: 'sales',
            loadComponent: () => import('./pages/seller/sales/sales.component').then(m => m.SalesComponent)
          },
          {
            path: 'payouts',
            loadComponent: () => import('./pages/seller/payouts/payouts.component').then(m => m.PayoutsComponent)
          },
          {
            path: 'subscription',
            loadComponent: () => import('./pages/seller/subscription/subscription.component').then(m => m.SubscriptionComponent)
          },
          { path: '', redirectTo: 'tickets', pathMatch: 'full' }
        ]
      },

      // Admin Routes
      {
        path: 'admin',
        children: [
          {
            path: 'dashboard',
            loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.AdminDashboardComponent)
          },
          {
            path: 'users',
            loadComponent: () => import('./pages/admin/users/users.component').then(m => m.UsersComponent)
          },
          {
            path: 'sellers',
            loadComponent: () => import('./pages/admin/sellers/sellers.component').then(m => m.SellersComponent)
          },
          {
            path: 'tickets',
            loadComponent: () => import('./pages/admin/tickets/tickets.component').then(m => m.AdminTicketsComponent)
          },
          {
            path: 'ads',
            loadComponent: () => import('./pages/admin/ads/ads.component').then(m => m.AdminAdsComponent)
          },
          {
            path: 'reports',
            loadComponent: () => import('./pages/admin/reports/reports.component').then(m => m.ReportsComponent)
          },
          {
            path: 'settings',
            loadComponent: () => import('./pages/admin/settings/settings.component').then(m => m.SettingsComponent)
          },
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
      },

      // Ads Agent Routes
      {
        path: 'ads',
        children: [
          {
            path: 'dashboard',
            loadComponent: () => import('./pages/ads-agent/dashboard/dashboard.component').then(m => m.AdsDashboardComponent)
          },
          {
            path: 'campaigns',
            loadComponent: () => import('./pages/ads-agent/campaigns/campaigns.component').then(m => m.CampaignsComponent)
          },
          {
            path: 'campaigns/create',
            loadComponent: () => import('./pages/ads-agent/campaigns/create-campaign/create-campaign.component').then(m => m.CreateCampaignComponent)
          },
          {
            path: 'analytics',
            loadComponent: () => import('./pages/ads-agent/analytics/analytics.component').then(m => m.AdsAnalyticsComponent)
          },
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
      },

      // Profile & Settings
      {
        path: 'profile',
        loadComponent: () => import('./pages/shared/profile/profile.component').then(m => m.ProfileComponent)
      },
      {
        path: 'notifications',
        loadComponent: () => import('./pages/shared/notifications/notifications.component').then(m => m.NotificationsComponent)
      },

      // Default redirect
      { path: '', redirectTo: 'marketplace', pathMatch: 'full' }
    ]
  },

  // 404
  {
    path: '**',
    loadComponent: () => import('./pages/shared/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];


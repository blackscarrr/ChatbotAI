# Ticket Marketplace - Design Document

## Part 1: Visual Design System

### Overview

A refined corporate light theme that combines editorial gravitas with modern professionalism. The design philosophy centers on:

- **Warm, tactile aesthetic**: Uses warm off-whites and linens rather than pure white, creating a paper-like quality
- **Editorial authority**: Premium newspaper/annual report feel with substantial typography
- **Corporate clarity**: Clean layouts with generous spacing that avoids clutter
- **Sophisticated color palette**: Deep forest green and warm gold create distinctive brand identity
- **Visual hierarchy**: Strong left-to-right hierarchy with fixed sidebar + scrollable content

### Color Palette

**Primary Colors**
- `--color-primary: #1a4e3a` (Deep Forest Green) - Sidebar, primary buttons, active states, price text
- `--color-accent: #c8a84b` (Warm Gold) - Premium tiers, highlights, logo mark, active sidebar indicator
- `--color-background: #f5f4f0` (Warm Linen) - Main background, softer than pure white

**Neutral Colors (Warm Greyscale)**
- `--color-ink-100: #1a1814` - Primary text, headings
- `--color-ink-90: #3d3a34` - Secondary headings
- `--color-ink-80: #57544d` - Body text
- `--color-ink-70: #716d65` - Muted text
- `--color-ink-60: #8b867d` - Placeholder text
- `--color-ink-50: #9b9892` - Disabled text, borders
- `--color-ink-40: #b8b5b0` - Light borders
- `--color-ink-30: #d4d2ce` - Divider lines
- `--color-ink-20: #e8e7e4` - Subtle backgrounds
- `--color-ink-10: #f5f4f0` - Warm linen background

**Functional Colors**
- `--color-success: #2d6a4f` - Success states, active items (with `--color-success-bg: #d4edda`)
- `--color-warning: #b7913d` - Pending states (with `--color-warning-bg: #fff3cd`)
- `--color-danger: #c0392b` - Alerts, expired items (with `--color-danger-bg: #f8d7da`)
- `--color-info: #2c5282` - Scheduled states, info (with `--color-info-bg: #d1ecf1`)
- `--color-enterprise: #6b4c7f` - Enterprise tier exclusive (with `--color-enterprise-bg: #e6e0eb`)

**Color Usage Patterns**
- Sidebar: Deep forest green (#1a4e3a) with white text at reduced opacity
- Cards: White background with 1px warm-border (#e8e7e4) and subtle shadows
- Status indicators: Leading colored dot + text, paired with tinted backgrounds
- Tier differentiation: Neutral (Basic), Gold (Premium), Purple gradient (Enterprise)

### Typography System

**Font Families**
- Headings/Numbers: `Playfair Display` (serif, weights 600-800)
- Body/UI Text: `Outfit` (sans-serif, weights 300-700)

**Type Scale**

| Element | Font | Size | Weight | Line Height | Letter Spacing |
|---------|------|------|--------|-------------|----------------|
| H1 | Playfair Display | 32px | 700 | 1.2 | -0.02em |
| H2 | Playfair Display | 28px | 700 | 1.25 | -0.01em |
| H3 | Playfair Display | 22px | 600 | 1.3 | 0 |
| H4 | Playfair Display | 18px | 600 | 1.35 | 0 |
| Stat Value | Playfair Display | 36px | 700 | 1.1 | -0.02em |
| Price | Playfair Display | 24px | 700 | 1.2 | -0.01em |
| Body Large | Outfit | 16px | 400 | 1.6 | 0 |
| Body | Outfit | 14px | 400 | 1.5 | 0 |
| Body Small | Outfit | 12px | 400 | 1.5 | 0.01em |
| Label | Outfit | 11px | 600 | 1.4 | 0.05em (uppercase) |
| Button | Outfit | 14px | 600 | 1 | 0.02em |
| Nav Item | Outfit | 14px | 500 | 1 | 0 |

### Spacing System

**Base Unit**: 4px

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Tight spacing, icon gaps |
| space-2 | 8px | Inline elements, small gaps |
| space-3 | 12px | Form field gaps |
| space-4 | 16px | Card padding, section gaps |
| space-5 | 20px | Large card padding |
| space-6 | 24px | Section margins |
| space-8 | 32px | Major section spacing |
| space-10 | 40px | Page section gaps |
| space-12 | 48px | Large section breaks |

**Layout Spacing**
- Sidebar width: 248px (fixed)
- Main content margin-left: 248px
- Page padding: 24px
- Card padding: 16px-20px
- Grid gaps: 14px-22px

### Common Components

**Buttons**

*Primary Button*
- Background: #1a4e3a
- Text: white
- Padding: 12px 24px
- Border-radius: 8px
- Font: Outfit 14px weight 600
- Hover: darken 10%, translateY(-1px)
- Active: darken 15%

*Secondary Button*
- Background: transparent
- Border: 1px solid #1a4e3a
- Text: #1a4e3a
- Hover: background rgba(26, 78, 58, 0.05)

*Gold/Accent Button*
- Background: #c8a84b
- Text: #1a1814
- Used for: Premium actions, upgrade prompts

**Cards**

*Standard Card*
- Background: white
- Border: 1px solid #e8e7e4
- Border-radius: 12px
- Box-shadow: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)
- Padding: 16px-20px

*Hover State*
- Transform: translateY(-2px)
- Box-shadow: 0 4px 12px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06)

*Stat Card*
- Icon tile (40x40px, rounded 8px, color-coded)
- Trend badge (top-right)
- Large number (Playfair 36px)
- Label (Outfit 12px uppercase)
- Optional progress bar

**Forms/Inputs**

*Text Input*
- Background: white
- Border: 1px solid #d4d2ce
- Border-radius: 8px
- Padding: 12px 16px
- Font: Outfit 14px
- Focus: border-color #1a4e3a, box-shadow 0 0 0 3px rgba(26,78,58,0.1)
- Placeholder: #9b9892

*Select/Dropdown*
- Same styling as text input
- Custom arrow icon
- Dropdown menu: white background, subtle shadow

**Status Pills**
- Inline display with leading colored dot (6px)
- Padding: 4px 10px
- Border-radius: 12px (pill shape)
- Font: Outfit 12px weight 500
- Background: tinted version of status color

**Tables**
- Header: background #f5f4f0, text #57544d, font-weight 600
- Row border: 1px solid #e8e7e4
- Row hover: background rgba(26,78,58,0.02)
- Padding: 14px 16px per cell

**Sidebar Navigation**
- Width: 248px fixed
- Background: #1a4e3a
- Nav item padding: 12px 16px
- Nav item color: rgba(255,255,255,0.7)
- Active color: white
- Active indicator: 3px gold bar on right edge
- Hover: background rgba(255,255,255,0.05)

**Modals**
- Backdrop: rgba(26,24,20,0.6) with blur(4px)
- Content background: white
- Border-radius: 16px
- Entry animation: scale(0.98) translateY(12px) → scale(1) translateY(0)
- Exit animation: reverse
- Duration: 200ms
- Easing: cubic-bezier(0.16, 1, 0.3, 1)

**Ticket Poster Cards**
- Aspect ratio: 3:4 (27"×36" poster standard)
- Poster area: gradient color-wash background
- Placeholder: large centered emoji/image
- Category badge: top-left, green background
- Urgency badge: top-right (if applicable)
- Card body: category (small caps), title (Playfair), metadata, price

**Ad Tier Cards**
- Border color indicates tier
- Floating badge above card top edge
- Feature list with checkmarks
- Price prominently displayed
- CTA button at bottom

---

## Part 2: Global Animations & Interactions

### Animation Philosophy
- **Subtle and refined**: Animations enhance without distracting
- **Physical feel**: Easing curves that mimic real-world objects
- **Consistent timing**: Most interactions use 200-300ms duration
- **Purpose-driven**: Every animation serves UX (feedback, wayfinding, delight)

### Global Scroll Behavior
- Standard browser scroll (no custom scroll hijacking)
- Smooth scroll for anchor links: `scroll-behavior: smooth`
- Content area scrolls independently of fixed sidebar

### Navigation Interactions

*Sidebar Navigation*
- Hover: background rgba(255,255,255,0.05), transition 150ms ease
- Active: gold indicator slides in from right (200ms ease-out)
- Click: subtle scale(0.98) feedback (100ms)

*Top Navigation*
- Link hover: color transition 150ms
- Underline animation: width 0 → 100% from left (200ms ease-out)

### Common Transitions

*Page Transitions*
- Fade in on load: opacity 0 → 1, 300ms ease-out
- Content sections: staggered fade-in with 50ms delay between items

*Card Hover Effects*
- Transform: translateY(-2px)
- Shadow enhancement: shadow depth increases
- Duration: 200ms
- Easing: cubic-bezier(0.16, 1, 0.3, 1)

*Button Interactions*
- Hover: background darken, translateY(-1px), 150ms ease
- Active: scale(0.98), 100ms ease
- Focus: ring animation (box-shadow 0 0 0 3px)

*Modal Animations*
- Backdrop: fade in 200ms ease-out
- Content: scale(0.98) translateY(12px) → scale(1) translateY(0)
- Easing: cubic-bezier(0.16, 1, 0.3, 1)
- Duration: 200ms

*Dropdown/Select*
- Open: opacity 0 → 1, translateY(-8px) → translateY(0)
- Duration: 150ms ease-out
- Close: reverse, 100ms ease-in

### Loading States
- Skeleton screens: pulsing gradient animation
- Duration: 1.5s infinite
- Background: linear-gradient(90deg, #f5f4f0 25%, #e8e7e4 50%, #f5f4f0 75%)
- Background-size: 200% 100%

### Performance Notes
- All animations use transform and opacity (GPU-accelerated)
- will-change applied sparingly to animated elements
- Respect prefers-reduced-motion media query
- No layout-triggering animations

---

## Part 3: Content Sections

### Section: Authentication Pages

**Layout & Style:**
- Full-page centered layout
- Background: warm linen (#f5f4f0)
- Card: white, max-width 440px, centered
- Logo at top: forest green with gold accent
- Form fields: full-width, 12px gap
- Submit button: full-width primary

**Interactions:**
- Form field focus: border color transition, ring animation
- Button hover: lift effect
- Link hover: underline animation
- Error shake: translateX(-4px) → translateX(4px) → 0, 300ms

**Content:**
- Login: email, password, remember me, forgot password link
- Register: name, email, password, confirm password, terms checkbox
- Verification: success message, resend link
- Password reset: email input, confirmation message

---

### Section: Sidebar Navigation

**Layout & Style:**
- Fixed position, left side
- Width: 248px
- Height: 100vh
- Background: #1a4e3a
- Logo area: padding 24px, white/gold logo
- Nav sections: separated by 24px gap
- Nav items: 12px 16px padding, 8px gap between icon and text

**Interactions:**
- Hover: background rgba(255,255,255,0.05), 150ms ease
- Active: white text, gold right-edge indicator (3px)
- Indicator animation: slides in from right, 200ms ease-out
- Collapse/expand: rotate chevron icon, 200ms ease

**Content:**
- Logo: "TicketMarket" with gold accent
- Main nav: Dashboard, Marketplace, My Tickets, Orders, Payouts
- Seller nav: Ticket Management, Sales Analytics, Subscription
- Admin nav: User Management, Ticket Moderation, Ads Manager, Reports, Settings
- Ads Agent nav: My Campaigns, Create Ad, Analytics
- Bottom: Notifications, Profile, Logout

---

### Section: Dashboard (Role-Based)

**Layout & Style:**
- Page header: title + action buttons
- Stats grid: 4 columns on desktop, 2 on tablet, 1 on mobile
- Gap: 20px
- Cards below: 2-column layout for charts and activity

**Interactions:**
- Stat cards: hover lift effect
- Numbers: count-up animation on load (500ms ease-out)
- Progress bars: width animation from 0 (800ms ease-out)
- Chart: line draw animation on load

**Content:**

*Seller Dashboard:*
- Stats: Active Tickets, Total Sales, Revenue, Pending Payout
- Charts: Sales over time, Ticket performance
- Recent orders table
- Quick actions: Create Ticket, View Analytics

*Admin Dashboard:*
- Stats: Total Users, Active Sellers, Daily Revenue, Pending Approvals
- Charts: User signups, Revenue breakdown
- Recent activity feed
- Quick actions: Approve Sellers, Moderate Tickets

*Buyer Dashboard:*
- Stats: Orders Placed, Tickets Owned, Total Spent
- Recent purchases
- Recommended tickets

---

### Section: Marketplace (Ticket Listings)

**Layout & Style:**
- Search bar: full-width with filters button
- Filter chips: horizontal scroll on mobile
- Grid: 3 columns desktop, 2 tablet, 1 mobile
- Gap: 20px
- Ticket cards: 3:4 aspect ratio poster area + body

**Interactions:**
- Search: debounced input (300ms)
- Filter chips: toggle active state, background transition
- Ticket cards: hover lift + shadow enhancement
- Poster: subtle scale(1.02) on card hover
- Load more: infinite scroll or pagination

**Content:**
- Search placeholder: "Search events, concerts, flights, holidays..."
- Filters: Category, Price Range, Date, Location, Availability
- Categories: Events & Concerts, Flights, Holiday Trips, Sports, Theater
- Ticket card: poster image, category badge, title, date/location, price, seller info

---

### Section: Ticket Detail

**Layout & Style:**
- 2-column layout: poster (left), details (right)
- Poster: large 3:4 display
- Details: title, description, price, quantity selector, CTA
- Seller info card below
- Related tickets carousel at bottom

**Interactions:**
- Image gallery: swipe/click to navigate
- Quantity: +/- buttons with smooth value transition
- Add to cart: button ripple effect, success toast
- Tab content: fade transition (200ms)

**Content:**
- Title, category, status badge
- Full description
- Price (prominent)
- Availability: quantity remaining
- Date/Time, Location
- Seller: name, rating, tier badge
- Terms & conditions
- Related tickets

---

### Section: Seller Ticket Management

**Layout & Style:**
- Header: title + "Create Ticket" button
- Table: columns for ticket info, status, actions
- Status pills with colored dots
- Action buttons: edit, delete, view

**Interactions:**
- Row hover: background highlight
- Status change: pill color transition (200ms)
- Delete: confirmation modal
- Bulk actions: checkbox selection, toolbar appears

**Content:**
- Columns: Image, Title, Category, Price, Quantity, Status, Date, Actions
- Status options: Draft, Pending, Active, Expired, Sold Out, Archived
- Filters: by status, date range
- Empty state: illustration + CTA

---

### Section: Create/Edit Ticket

**Layout & Style:**
- Multi-step form or single long form
- Image upload: drag-drop area with preview
- Form sections: Basic Info, Pricing, Availability, Images
- Sticky action bar at bottom

**Interactions:**
- Image upload: drag-over highlight, progress animation
- Preview: fade in on load
- Form validation: real-time with shake on error
- Auto-save: subtle indicator
- Submit: loading state on button

**Content:**
- Title, Description (rich text)
- Category dropdown
- Price, Currency
- Total Quantity
- Start/End Date & Time
- Location
- Images (multiple)
- Tags
- Submit for approval checkbox

---

### Section: Cart & Checkout

**Layout & Style:**
- 2-column: cart items (left), summary (right)
- Cart items: image + details + quantity + price
- Summary: subtotal, fees, total
- Checkout form: card details, billing info

**Interactions:**
- Quantity change: smooth price update
- Remove item: slide-out animation (200ms)
- Empty cart: illustration + CTA
- Payment processing: loading spinner, progress steps
- Success: confetti animation + confirmation

**Content:**
- Cart items: ticket image, title, date, quantity, price
- Summary: Subtotal, Platform Fee, Total
- Payment: Stripe Elements integration
- Billing: name, email, phone
- Order confirmation: order ID, tickets, download button

---

### Section: Admin User Management

**Layout & Style:**
- Filter tabs: All, Sellers, Buyers, Ads Agents, Pending
- Table with user info, role, status, actions
- Role badges: color-coded
- Action dropdown: view, edit, suspend, delete

**Interactions:**
- Tab switch: content fade (200ms)
- Row hover: highlight
- Role change: badge color transition
- Bulk actions: selection + toolbar

**Content:**
- Columns: User, Email, Role, Status, Joined, Actions
- Filters: role, status, date
- Search: by name/email
- Actions: approve/reject sellers, change role, suspend

---

### Section: Admin Ticket Moderation

**Layout & Style:**
- Tabs: Pending, Approved, Rejected, All
- Ticket cards with preview
- Approve/Reject buttons prominently
- Quick view modal

**Interactions:**
- Card hover: lift effect
- Approve/Reject: immediate feedback, card slides away
- Modal: smooth open/close

**Content:**
- Ticket preview: image, title, seller, price
- Status: pending/approved/rejected
- Actions: Approve, Reject with reason, View Details

---

### Section: Subscription Tiers

**Layout & Style:**
- 3-column card layout
- Cards: border color by tier
- Floating badge: tier name
- Feature list with checkmarks
- Price: large, prominent
- CTA button

**Interactions:**
- Card hover: lift + border color intensify
- Feature list: stagger fade-in
- Current plan: "Current Plan" badge
- Upgrade: modal confirmation

**Content:**

*Free Tier:*
- Up to 3 active tickets
- Basic listing
- Standard support
- Price: Free

*Basic Tier:*
- Up to 20 active tickets
- Priority listing
- Email support
- Lower platform fee
- Price: $19/month

*Premium Tier:*
- Unlimited tickets
- Featured listings
- Priority support
- Lowest platform fee
- Analytics dashboard
- Price: $49/month

*Enterprise Tier:*
- Everything in Premium
- Dedicated account manager
- API access
- Custom integrations
- Priority Ads placement
- Price: Contact Sales

---

### Section: Ads Manager

**Layout & Style:**
- Header: title + "Create Campaign" button
- Stats row: impressions, clicks, spend
- Campaign cards/table
- Status indicators

**Interactions:**
- Campaign card: hover lift
- Status toggle: smooth switch animation
- Create: modal with form
- Preview: ad placement preview

**Content:**
- Campaign: name, creative, target URL, dates, budget, status
- Stats: impressions, clicks, CTR, spend
- Ad tiers: Basic (2 days), Premium (7 days), Enterprise (30 days)
- Placements: Homepage Banner, Search Results, Listing Pages

---

### Section: Create Ad Campaign

**Layout & Style:**
- Multi-step form
- Image upload for creative
- Preview panel showing ad placement
- Budget and duration settings

**Interactions:**
- Image upload: drag-drop with preview
- Preview: real-time update
- Duration: slider or preset buttons
- Submit: loading state

**Content:**
- Campaign name
- Creative image (specs by placement)
- Target URL
- Placement selection
- Duration: 2 days, 7 days, 30 days
- Budget: calculated by tier
- Target audience (optional)

---

### Section: Notifications

**Layout & Style:**
- Dropdown or dedicated page
- Notification items: icon + message + time
- Unread indicator: dot
- Group by date

**Interactions:**
- New notification: slide in from top
- Mark read: fade out dot
- Clear all: confirmation + slide away

**Content:**
- Types: order, payout, approval, system, ad campaign
- Messages: "Your ticket was approved", "New order received", "Payout processed"
- Time: relative ("2 hours ago")

---

### Section: Profile Settings

**Layout & Style:**
- Tabs: Profile, Security, Payout Settings, Notifications
- Form fields in each tab
- Avatar upload
- Save button

**Interactions:**
- Tab switch: content fade
- Avatar: upload preview
- Form: auto-save indicator
- Save: success toast

**Content:**
- Profile: name, email, phone, avatar, business name (sellers)
- Security: change password, 2FA
- Payout: bank details, PayPal, Stripe Connect
- Notifications: email preferences, in-app settings

---

## Part 4: Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, sidebar becomes hamburger menu |
| Tablet | 640-1024px | 2-column grids, collapsed sidebar |
| Desktop | 1024-1440px | Full layout, 3-4 column grids |
| Large | > 1440px | Max-width container, centered content |

---

## Part 5: Technical Implementation Notes

### Fonts Loading
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet">
```

### CSS Variables
```css
:root {
  --color-primary: #1a4e3a;
  --color-accent: #c8a84b;
  --color-background: #f5f4f0;
  --color-ink-100: #1a1814;
  --color-ink-80: #57544d;
  --color-ink-60: #8b867d;
  --color-success: #2d6a4f;
  --color-warning: #b7913d;
  --color-danger: #c0392b;
  --color-info: #2c5282;
  
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Outfit', sans-serif;
  
  --shadow-resting: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04);
  --shadow-hover: 0 4px 12px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06);
  
  --transition-fast: 150ms ease;
  --transition-normal: 200ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Animation Easing
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-in-expo: cubic-bezier(0.7, 0, 0.84, 0);
--ease-out-back: cubic-bezier(0.34, 1.56, 0.64, 1);
```

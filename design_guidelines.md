# HR Assistant Application - Design Guidelines

## Design Approach
**System**: Material Design with productivity app influences (Linear, Notion, Asana)
**Rationale**: Data-heavy enterprise application requiring clear information hierarchy, efficient workflows, and familiar UI patterns for daily productivity use.

## Core Design Principles
1. **Information Density**: Maximize useful data visibility while maintaining readability
2. **Efficiency First**: Minimize clicks, prioritize quick access to frequent tasks
3. **Bilingual Support**: Seamless switching between English and Arabic (RTL support)
4. **Scan-ability**: Clear visual hierarchy for quick information parsing

---

## Typography System

### Font Families
- **Primary**: Inter (body, UI elements, data)
- **Display**: Inter (headings, emphasis)
- **Monospace**: JetBrains Mono (IDs, document numbers, data codes)

### Type Scale
- **Hero/Page Titles**: text-3xl font-semibold (dashboard headers)
- **Section Headers**: text-xl font-semibold (card titles, panel headers)
- **Subsections**: text-lg font-medium (list headers, form sections)
- **Body/Default**: text-base (main content, descriptions)
- **Secondary/Meta**: text-sm (timestamps, helper text, labels)
- **Micro**: text-xs (badges, counts, tags)

### Hierarchy Patterns
- Page title + breadcrumb navigation at top
- Section cards with clear header separation
- Data labels (text-sm font-medium) above values (text-base)
- Consistent use of font-semibold for interactive elements

---

## Layout System

### Spacing Primitives (Tailwind)
**Core Units**: 2, 4, 6, 8, 12, 16, 20
- Micro spacing: p-2, gap-2 (tight elements, chips, badges)
- Standard spacing: p-4, gap-4 (card padding, form fields)
- Section spacing: p-6, gap-6 (between content blocks)
- Large spacing: p-8, gap-8 (panel separation, page margins)
- Extra spacing: p-12, p-16, p-20 (major section breaks)

### Grid Structure
```
Dashboard Layout:
- Sidebar: w-64 (fixed navigation)
- Main Content: flex-1 max-w-7xl mx-auto
- Content Padding: p-8
- Card Grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

### Container Strategy
- **Full App**: min-h-screen with sidebar + main content flex layout
- **Content Areas**: max-w-7xl for wide dashboards, max-w-4xl for forms
- **Cards**: Contained units with rounded-lg and consistent padding (p-6)

---

## Component Library

### Navigation
**Sidebar** (Primary):
- Fixed left panel (w-64)
- Logo/app name at top (p-6)
- Navigation sections with headers (text-xs font-semibold uppercase tracking-wider)
- Nav items: flex items-center gap-3 p-3 rounded-md
- Icons (w-5 h-5) from Heroicons
- Active state: font-medium
- Collapsible sections for nested items

**Top Bar**:
- Search bar (max-w-md) with icon
- User profile dropdown (right)
- Notification bell with badge
- Language toggle (EN/AR)

### Dashboard Cards
**Stat Cards** (3-4 across):
- Icon in rounded square (w-12 h-12)
- Large number (text-3xl font-bold)
- Label below (text-sm)
- Trend indicator (small badge with arrow)

**Info Cards**:
- Header with title + action button
- Content area (divide-y for list items)
- Footer with "View all" link

### Data Display

**Employee List/Table**:
- Header row with sortable columns
- Row hover states
- Inline actions (3-dot menu)
- Avatar + name + metadata pattern
- Pagination at bottom

**Document Grid**:
- Card layout (grid-cols-2 lg:grid-cols-4)
- Document icon/preview thumbnail
- Filename (truncate with ellipsis)
- Metadata row (date, size)
- Status badge (top-right corner)

**Email List**:
- Dense list layout (divide-y)
- Unread indicator (dot or bold)
- Sender + subject + preview (text-sm truncated)
- Timestamp (text-xs, right-aligned)
- Attachment indicator icon

### Forms & Inputs

**Standard Form**:
- Label above input (text-sm font-medium mb-1)
- Input fields: px-3 py-2 rounded-md
- Helper text below (text-xs)
- Required indicator (asterisk)
- Error states with message

**File Upload**:
- Dashed border dropzone
- Icon + "Drop files or click to upload"
- File list below with remove buttons
- Progress bars for uploads

**Search**:
- Prominent search bar with icon (left)
- Clear button when filled (right)
- Dropdown suggestions panel
- Recent searches section

### AI Assistant Chat

**Chat Interface**:
- Fixed bottom-right bubble launcher (w-14 h-14 rounded-full)
- Expanding panel (w-96 max-h-[600px])
- Message bubbles (user vs assistant distinction)
- Input bar at bottom with send button
- Suggested actions as chips above input

### Actions & Buttons

**Primary Actions**: px-4 py-2 rounded-md font-medium
**Secondary Actions**: Border with transparent background
**Icon Buttons**: p-2 rounded-md (hover states)
**FAB** (Floating): Fixed position with shadow-lg, rounded-full

### Alerts & Notifications

**Toast Notifications**: 
- Top-right corner stack
- Icon + message + dismiss
- Auto-dismiss after 5s

**Alert Banners**:
- Full-width at page top
- Icon + message + action button
- Dismissible

**Status Badges**:
- Rounded-full px-3 py-1 text-xs font-medium
- Semantic states: success, warning, error, info, neutral

---

## Special Features

### Bilingual Interface
- Automatic RTL layout flip for Arabic
- Maintain consistent spacing in both directions
- Icon positions adjust for RTL
- Keep numeric data LTR even in Arabic context

### Document Preview
- Modal overlay with document viewer
- Sidebar with metadata and actions
- Zoom controls for images/PDFs
- Download and translate buttons

### Missing Documents Indicator
- Visual checklist in employee profile
- Red/yellow/green status indicators
- Quick action to upload missing items

### To-Do List
- Checkbox + task text + metadata
- Drag handles for reordering
- Due date badges
- Source indicator (manual vs email-extracted)

---

## Images
No large hero images needed. This is a productivity dashboard application.

**Use images for**:
- Employee profile photos (rounded-full, w-10 h-10 in lists, w-24 h-24 in profiles)
- Document thumbnails (aspect-square, rounded)
- Empty states (small illustration + message)
- Avatar placeholders with initials

---

## Animations
**Minimal, purposeful only**:
- Sidebar expand/collapse transition
- Dropdown/modal fade-in
- Toast slide-in from top-right
- Loading spinners for async operations
- Smooth scroll for anchor links

**No**: Page transitions, scroll-triggered effects, decorative animations
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  exact?: boolean;
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeAllMenus()',
  },
  template: `
    <div class="cp-shell d-flex min-vh-100">
      <!-- Mobile sidebar backdrop -->
      @if (mobileSidebarOpen()) {
        <button
          type="button"
          class="cp-backdrop d-lg-none border-0 p-0"
          aria-label="Close navigation menu"
          (click)="mobileSidebarOpen.set(false)"
        ></button>
      }

      <!-- Sidebar Navigation -->
      <aside
        class="cp-sidebar d-flex flex-column bg-white border-end"
        [class.is-open]="mobileSidebarOpen()"
        aria-label="Main navigation"
      >
        <div class="cp-sidebar-brand d-flex align-items-center justify-content-between px-4 border-bottom">
          <a
            routerLink="/dashboard"
            class="d-flex align-items-center gap-2 text-decoration-none"
            (click)="mobileSidebarOpen.set(false)"
          >
            <span
              class="d-inline-flex align-items-center justify-content-center rounded-2 text-white"
              style="width: 30px; height: 30px; background-color: var(--cp-navy);"
            >
              <i class="bi bi-compass-fill small" aria-hidden="true"></i>
            </span>
            <span class="cp-display fw-bold fs-6 text-dark">CareerPilot</span>
          </a>

          <button
            type="button"
            class="btn btn-sm d-lg-none border-0 text-secondary p-1"
            aria-label="Close sidebar"
            (click)="mobileSidebarOpen.set(false)"
          >
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>

        <nav class="flex-grow-1 p-3 d-flex flex-column gap-1" aria-label="Workspace sections">
          @for (item of navItems; track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="is-active"
              [routerLinkActiveOptions]="{ exact: !!item.exact }"
              class="cp-nav-link d-flex align-items-center gap-3 text-decoration-none"
              (click)="mobileSidebarOpen.set(false)"
            >
              <i class="bi {{ item.icon }}" aria-hidden="true"></i>
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>

        <div class="p-3 border-top">
          <div class="px-2 py-2">
            <div class="small fw-semibold text-truncate">{{ userDisplayName() }}</div>
            <div class="text-secondary text-truncate" style="font-size: 0.78rem;">
              {{ authService.currentUser()?.email || 'Student Account' }}
            </div>
          </div>
          <button
            type="button"
            class="cp-nav-link w-100 border-0 bg-transparent text-start d-flex align-items-center gap-3 mt-1"
            style="color: var(--cp-danger);"
            [disabled]="loggingOut()"
            (click)="onLogout()"
          >
            <i class="bi bi-box-arrow-right" aria-hidden="true"></i>
            <span>{{ loggingOut() ? 'Signing out…' : 'Sign Out' }}</span>
          </button>
        </div>
      </aside>

      <!-- Main Workspace Column -->
      <div class="cp-main-wrap flex-grow-1 d-flex flex-column min-w-0">
        <!-- Top Navigation Header -->
        <header
          class="cp-topbar bg-white border-bottom px-3 px-lg-4 d-flex align-items-center justify-content-between gap-3 sticky-top"
        >
          <div class="d-flex align-items-center gap-3 min-w-0">
            <button
              type="button"
              class="btn btn-sm d-lg-none border cp-icon-btn"
              aria-label="Open navigation menu"
              [attr.aria-expanded]="mobileSidebarOpen()"
              (click)="mobileSidebarOpen.set(!mobileSidebarOpen())"
            >
              <i class="bi bi-list fs-5" aria-hidden="true"></i>
            </button>

            <div class="d-flex align-items-center gap-2 min-w-0">
              <span class="small text-secondary d-none d-sm-inline">CareerPilot</span>
              <span class="small text-secondary d-none d-sm-inline" aria-hidden="true">/</span>
              <span class="fw-semibold text-dark text-truncate">{{ pageTitle() }}</span>
            </div>
          </div>

          <div class="d-flex align-items-center gap-2 flex-shrink-0">
            <!-- Notifications Dropdown -->
            <div class="position-relative">
              <button
                type="button"
                class="cp-icon-btn position-relative"
                aria-label="View notifications"
                [attr.aria-expanded]="notificationsOpen()"
                (click)="toggleNotifications()"
              >
                <i class="bi bi-bell" aria-hidden="true"></i>
                @if (notificationService.history().length > 0) {
                  <span
                    class="cp-notif-count cp-mono"
                    aria-label="Active notifications count"
                  >
                    {{ notificationService.history().length }}
                  </span>
                }
              </button>

              @if (notificationsOpen()) {
                <div class="cp-dropdown cp-card p-3 shadow-sm" style="width: 300px;">
                  <div class="d-flex align-items-center justify-content-between pb-2 mb-2 border-bottom">
                    <span class="small fw-semibold">Notifications</span>
                    <div class="d-flex align-items-center gap-2">
                      @if (notificationService.history().length > 0) {
                        <button
                          type="button"
                          class="btn btn-link btn-sm p-0 text-decoration-none small text-secondary"
                          (click)="notificationService.clearHistory()"
                        >
                          Clear
                        </button>
                      }
                      <button
                        type="button"
                        class="btn btn-link btn-sm p-0 text-decoration-none small"
                        (click)="notificationsOpen.set(false)"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                  @if (notificationService.history().length === 0) {
                    <p class="small text-secondary mb-0 py-2">
                      You have no notifications right now.
                    </p>
                  } @else {
                    <div class="d-flex flex-column gap-2" style="max-height: 260px; overflow-y: auto;">
                      @for (item of notificationService.history(); track item.id) {
                        <div class="p-2 rounded-2" style="background-color: var(--cp-canvas);">
                          <div class="small fw-medium">{{ item.title || 'Update' }}</div>
                          <div class="text-secondary" style="font-size: 0.78rem;">
                            {{ item.message }}
                          </div>
                        </div>
                      }
                    </div>
                  }
                </div>
              }
            </div>

            <!-- User Profile Menu -->
            <div class="position-relative">
              <button
                type="button"
                class="cp-profile-trigger d-flex align-items-center gap-2"
                aria-label="Open account menu"
                [attr.aria-expanded]="profileMenuOpen()"
                (click)="toggleProfileMenu()"
              >
                <span class="cp-avatar">{{ userInitials() }}</span>
                <span class="small fw-medium d-none d-md-inline text-truncate" style="max-width: 150px;">
                  {{ userDisplayName() }}
                </span>
                <i class="bi bi-chevron-down small text-secondary" aria-hidden="true"></i>
              </button>

              @if (profileMenuOpen()) {
                <div class="cp-dropdown cp-card p-2 shadow-sm" style="width: 220px;">
                  <div class="px-2 py-2 border-bottom mb-1">
                    <div class="small fw-semibold text-truncate">{{ userDisplayName() }}</div>
                    <div class="text-secondary text-truncate" style="font-size: 0.78rem;">
                      {{ authService.currentUser()?.email }}
                    </div>
                  </div>
                  <a
                    routerLink="/profile"
                    class="cp-menu-item d-flex align-items-center gap-2 text-decoration-none"
                    (click)="profileMenuOpen.set(false)"
                  >
                    <i class="bi bi-person" aria-hidden="true"></i>
                    <span>Student Profile</span>
                  </a>
                  <a
                    routerLink="/skills"
                    class="cp-menu-item d-flex align-items-center gap-2 text-decoration-none"
                    (click)="profileMenuOpen.set(false)"
                  >
                    <i class="bi bi-sliders" aria-hidden="true"></i>
                    <span>Manage Skills</span>
                  </a>
                  <button
                    type="button"
                    class="cp-menu-item w-100 border-0 bg-transparent text-start d-flex align-items-center gap-2"
                    style="color: var(--cp-danger);"
                    [disabled]="loggingOut()"
                    (click)="onLogout()"
                  >
                    <i class="bi bi-box-arrow-right" aria-hidden="true"></i>
                    <span>{{ loggingOut() ? 'Signing out…' : 'Sign Out' }}</span>
                  </button>
                </div>
              }
            </div>
          </div>
        </header>

        <!-- Page Content -->
        <main class="flex-grow-1 p-3 p-md-4 p-xl-5">
          <div class="cp-content-container mx-auto">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [
    `
      .cp-sidebar {
        width: 256px;
        flex-shrink: 0;
        position: sticky;
        top: 0;
        height: 100vh;
        z-index: 1040;
      }

      .cp-sidebar-brand,
      .cp-topbar {
        height: 60px;
      }

      .cp-nav-link {
        padding: 0.6rem 0.85rem;
        border-radius: 8px;
        color: var(--cp-ink-secondary);
        font-size: 0.9rem;
        font-weight: 500;
        transition: background-color 140ms ease, color 140ms ease;
      }

      .cp-nav-link:hover {
        background-color: var(--cp-surface-subtle);
        color: var(--cp-ink);
      }

      .cp-nav-link.is-active {
        background-color: var(--cp-indigo-soft);
        color: var(--cp-indigo);
        font-weight: 600;
      }

      .cp-icon-btn {
        width: 38px;
        height: 38px;
        border-radius: 8px;
        border: 1px solid var(--cp-border);
        background: var(--cp-surface);
        color: var(--cp-ink-secondary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color 140ms ease, color 140ms ease;
      }

      .cp-icon-btn:hover {
        background-color: var(--cp-surface-subtle);
        color: var(--cp-ink);
      }

      .cp-notif-count {
        position: absolute;
        top: -4px;
        right: -4px;
        min-width: 17px;
        height: 17px;
        padding: 0 4px;
        border-radius: 999px;
        background-color: var(--cp-indigo);
        color: #ffffff;
        font-size: 0.68rem;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .cp-profile-trigger {
        height: 38px;
        padding: 0 0.65rem 0 0.35rem;
        border-radius: 8px;
        border: 1px solid var(--cp-border);
        background: var(--cp-surface);
        color: var(--cp-ink);
        transition: background-color 140ms ease;
      }

      .cp-profile-trigger:hover {
        background-color: var(--cp-surface-subtle);
      }

      .cp-avatar {
        width: 28px;
        height: 28px;
        border-radius: 6px;
        background-color: var(--cp-navy);
        color: #ffffff;
        font-size: 0.75rem;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .cp-dropdown {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        z-index: 1060;
      }

      .cp-menu-item {
        padding: 0.5rem 0.65rem;
        border-radius: 6px;
        font-size: 0.875rem;
        color: var(--cp-ink);
        transition: background-color 120ms ease;
      }

      .cp-menu-item:hover {
        background-color: var(--cp-surface-subtle);
      }

      .cp-content-container {
        max-width: 1200px;
      }

      .cp-backdrop {
        position: fixed;
        inset: 0;
        background-color: rgba(15, 23, 42, 0.45);
        z-index: 1035;
      }

      @media (max-width: 991.98px) {
        .cp-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          transform: translateX(-100%);
          visibility: hidden;
          pointer-events: none;
          transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), visibility 200ms ease;
        }

        .cp-sidebar.is-open {
          transform: translateX(0);
          visibility: visible;
          pointer-events: auto;
        }
      }
    `,
  ],
})
export class DashboardLayout {
  protected readonly authService = inject(AuthService);
  protected readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);

  protected readonly mobileSidebarOpen = signal(false);
  protected readonly notificationsOpen = signal(false);
  protected readonly profileMenuOpen = signal(false);
  protected readonly loggingOut = signal(false);
  protected readonly currentUrl = signal(this.router.url);

  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'bi-grid-1x2', exact: true },
    { label: 'Student Profile', route: '/profile', icon: 'bi-person' },
    { label: 'Skills', route: '/skills', icon: 'bi-layers' },
    { label: 'Resume Analyzer', route: '/resume', icon: 'bi-file-earmark-text' },
    { label: 'Jobs & Matching', route: '/jobs', icon: 'bi-briefcase' },
    { label: 'Mock Interview', route: '/interview', icon: 'bi-mic', exact: true },
    { label: 'Interview History', route: '/interview/history', icon: 'bi-clock-history' },
  ];

  protected readonly userDisplayName = computed(
    () => this.authService.currentUser()?.fullName || 'Student',
  );

  protected readonly userInitials = computed(() => {
    const name = this.userDisplayName().trim();
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'ST';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  });

  protected readonly pageTitle = computed(() => {
    const url = this.currentUrl();
    if (url.startsWith('/profile')) return 'Student Profile';
    if (url.startsWith('/skills')) return 'Skills Management';
    if (url.startsWith('/resume')) return 'Resume Analyzer';
    if (url.startsWith('/jobs/matches')) return 'Job Match Analysis';
    if (url.startsWith('/jobs/')) return 'Job Details';
    if (url.startsWith('/jobs')) return 'Jobs & Matching';
    if (url.startsWith('/interview/history')) return 'Interview History';
    if (url.startsWith('/interview/result')) return 'Interview Result';
    if (url.startsWith('/interview')) return 'Mock Interview';
    return 'Dashboard';
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.closeAllMenus();
      });
  }

  protected toggleNotifications(): void {
    this.profileMenuOpen.set(false);
    this.notificationsOpen.update((v) => !v);
  }

  protected toggleProfileMenu(): void {
    this.notificationsOpen.set(false);
    this.profileMenuOpen.update((v) => !v);
  }

  protected closeAllMenus(): void {
    this.mobileSidebarOpen.set(false);
    this.notificationsOpen.set(false);
    this.profileMenuOpen.set(false);
  }

  protected onLogout(): void {
    if (this.loggingOut()) return;
    this.loggingOut.set(true);
    this.closeAllMenus();
    this.authService.logout(true).subscribe({
      complete: () => {
        this.loggingOut.set(false);
        this.notificationService.info('You have been signed out.');
      },
    });
  }
}

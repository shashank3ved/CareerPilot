import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-vh-100 d-flex flex-column flex-lg-row">
      <!-- Left Editorial Brand Panel -->
      <section
        class="cp-auth-hero d-flex flex-column justify-content-between p-4 p-lg-5 text-white"
        aria-label="About CareerPilot"
      >
        <div>
          <a
            routerLink="/login"
            class="d-inline-flex align-items-center gap-2 text-decoration-none text-white"
          >
            <span
              class="d-inline-flex align-items-center justify-content-center rounded-2"
              style="width: 34px; height: 34px; background-color: rgba(255, 255, 255, 0.12);"
            >
              <i class="bi bi-compass-fill" aria-hidden="true"></i>
            </span>
            <span class="cp-display fw-bold fs-5 text-white">CareerPilot</span>
          </a>
        </div>

        <div class="my-4 my-lg-0" style="max-width: 440px;">
          <h1 class="cp-display text-white fw-bold mb-3" style="font-size: clamp(1.75rem, 2.8vw, 2.5rem); line-height: 1.18;">
            Prepare for your next role with structured clarity.
          </h1>
          <p class="mb-4" style="color: #cbd5e1; font-size: 0.98rem;">
            Track your technical skills, review resumes with structured feedback, match against
            real openings, and practice mock interviews in one workspace.
          </p>

          <ul class="list-unstyled d-none d-lg-flex flex-column gap-3 mb-0" style="color: #e2e8f0; font-size: 0.9rem;">
            <li class="d-flex align-items-start gap-3">
              <i class="bi bi-check2 mt-1" style="color: #a5b4fc;" aria-hidden="true"></i>
              <span>Centralized student profile and skill proficiency tracking</span>
            </li>
            <li class="d-flex align-items-start gap-3">
              <i class="bi bi-check2 mt-1" style="color: #a5b4fc;" aria-hidden="true"></i>
              <span>PDF &amp; DOCX resume upload with AI-powered gap analysis</span>
            </li>
            <li class="d-flex align-items-start gap-3">
              <i class="bi bi-check2 mt-1" style="color: #a5b4fc;" aria-hidden="true"></i>
              <span>Skill-based job matching and guided mock interviews</span>
            </li>
          </ul>
        </div>

        <div class="d-none d-lg-block small" style="color: #94a3b8;">
          CareerPilot &middot; Student Career Readiness Platform
        </div>
      </section>

      <!-- Right Form Panel -->
      <main
        class="flex-grow-1 d-flex align-items-center justify-content-center p-3 p-sm-4 p-lg-5"
        style="background-color: var(--cp-canvas);"
      >
        <div class="w-100" style="max-width: 460px;">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [
    `
      .cp-auth-hero {
        background: linear-gradient(160deg, #0f172a 0%, #1e1b4b 100%);
      }

      @media (min-width: 992px) {
        .cp-auth-hero {
          width: 44%;
          max-width: 560px;
          min-height: 100vh;
        }
      }
    `,
  ],
})
export class AuthLayout {}

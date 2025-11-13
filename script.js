/*
  PROJECT UNIFY - MASTER TEMPLATE V2.03
  =====================================
  This script provides a minimal client-side router, theme and handedness
  toggles, a loading screen with rotating messages, and a toast controller.
  Extend the Pages object below with your own rendering functions and
  update the navigation markup to reflect your app's sections.
*/

const ToastController = {
  show(message, type = 'info', duration = 3000) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    const toast = document.createElement('div');
    toast.classList.add('toast', type);
    toast.textContent = message;
    host.appendChild(toast);
    setTimeout(() => { toast.classList.add('hide'); setTimeout(() => toast.remove(), 300); }, duration);
  }
};

const Pages = {
  home() {
    renderLoading();
    // Simulate async work; replace with your own fetch or data loading
    setTimeout(() => {
      const main = document.getElementById('project-canvas');
      if (!main) return;
      main.innerHTML = `
        <div class="container">
          <h1>Welcome</h1>
          <p>This template provides a modern app shell with responsive navigation, theming, handedness, and immersive mode. Use it as a starting point for your own projects.</p>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <div class="pref-title">Getting Started</div>
                <div class="pref-desc">Explore the pages via the navigation bar above. The sample pages demonstrate how to lay out content using containers and cards, and how to structure headings, paragraphs and actions on both desktop and mobile.</div>
              </div>
            </div>
            <div class="pref-row">
              <div class="pref-info">
                <div class="pref-title">Key Features</div>
                <div class="pref-desc">Learn how to leverage theming, handedness and immersive mode via the Settings menu. Visit the Features page to dive deeper into individual capabilities.</div>
              </div>
              <div class="pref-control">
                <a href="#features" class="btn btn-primary">Explore Features</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }, 300);
  },
  /**
   * Features overview page. Introduces your app's features and
   * provides quick links to individual feature pages. Use this
   * page as a landing point for all capabilities your application
   * offers.
   */
  features() {
    renderLoading();
    setTimeout(() => {
      const main = document.getElementById('project-canvas');
      if (!main) return;
      main.innerHTML = `
        <div class="container">
          <h1>Features</h1>
          <p>Explore the core capabilities of your application. Each feature demonstrates a powerful pattern or component you can reuse in your own projects.</p>
          <!-- Show each feature in its own card -->
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-feature1"></use></svg>
                <div class="pref-title">Feature 1: Interactive UIs</div>
                <div class="pref-desc">A concise description of your first feature goes here. Explain what it does and why users should care. For example, use this feature to show dynamic content such as forms, tables and galleries.</div>
              </div>
              <div class="pref-control">
                <a href="#feature1" class="btn btn-primary">View Feature 1</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-feature2"></use></svg>
                <div class="pref-title">Feature 2: Theming &amp; Preferences</div>
                <div class="pref-desc">Highlight the second feature here. Describe its purpose and link to the dedicated page for more details. This feature illustrates how to handle light/dark mode, handedness and other user preferences.</div>
              </div>
              <div class="pref-control">
                <a href="#feature2" class="btn btn-primary">View Feature 2</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-containers"></use></svg>
                <div class="pref-title">Design Exploration</div>
                <div class="pref-desc">Looking for building blocks? Head over to the Design menu to discover containers, forms, navigation, toggles and miscellaneous components complete with sample usage and guidance.</div>
              </div>
              <div class="pref-control">
                <a href="#design" class="btn btn-secondary">View Design Elements</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }, 300);
  },
  feature1() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Feature One</h1>
        <p>Feature pages illustrate how you might present key functionality or content modules in your own app.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Sample Module</div>
              <div class="pref-desc">Use cards like this to highlight individual modules or features. You can include text, lists, images or forms inside.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  feature2() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Feature Two</h1>
        <p>This page continues the demonstration of how to structure content. Use multiple cards to organise content into sections.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Section A</div>
              <div class="pref-desc">This section could contain details, steps or additional information relevant to your second feature.</div>
            </div>
          </div>
        </div>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Section B</div>
              <div class="pref-desc">Here’s another card to demonstrate multiple sections on a single page. Feel free to customise the layout.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  about() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>About This Template</h1>
        <p>This template was built to help you kickstart your own web projects. It includes responsive navigation, dropdowns, toggles, immersive mode, loading messages and sample components.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Credits</div>
              <div class="pref-desc">Created with ♥ by your team. Feel free to customise this section to include credits or acknowledgements.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  design() {
    renderLoading();
    setTimeout(() => {
      const main = document.getElementById('project-canvas');
      if (!main) return;
      main.innerHTML = `
        <div class="container">
          <h1>Design Overview</h1>
          <p>Browse all of the design elements included in this template. Each section shows a component category along with a brief description.</p>
          <!-- Present each category in its own card for clarity -->
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-containers"></use></svg>
                <div class="pref-title">Containers &amp; Cards</div>
                <div class="pref-desc">Centered layouts and elevated card patterns.</div>
              </div>
              <div class="pref-control">
                <a href="#design-containers" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-buttons"></use></svg>
                <div class="pref-title">Buttons &amp; Forms</div>
                <div class="pref-desc">Inputs, controls and call‑to‑actions.</div>
              </div>
              <div class="pref-control">
                <a href="#design-buttons" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-navigation"></use></svg>
                <div class="pref-title">Navigation &amp; Menus</div>
                <div class="pref-desc">Navbars, menus and dropdown patterns.</div>
              </div>
              <div class="pref-control">
                <a href="#design-navigation" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-toggles"></use></svg>
                <div class="pref-title">Toggles &amp; Switches</div>
                <div class="pref-desc">State controls like switches and sliders.</div>
              </div>
              <div class="pref-control">
                <a href="#design-toggles" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-icons"></use></svg>
                <div class="pref-title">Icons &amp; Symbols</div>
                <div class="pref-desc">The icon set used across the template.</div>
              </div>
              <div class="pref-control">
                <a href="#design-icons" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-design-misc"></use></svg>
                <div class="pref-title">Misc Components</div>
                <div class="pref-desc">Loaders, toasts and other helpers.</div>
              </div>
              <div class="pref-control">
                <a href="#design-misc" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }, 300);
  },

  settings() {
    renderLoading();
    setTimeout(() => {
      const main = document.getElementById('project-canvas');
      if (!main) return;
      main.innerHTML = `
        <div class="container">
          <h1>Settings Overview</h1>
          <p>Manage your preferences, track progress and handle your data. Use the links below to jump into a specific settings page.</p>
          <!-- Separate cards for each settings section -->
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-settings-progress"></use></svg>
                <div class="pref-title">Progress &amp; Difficulty</div>
                <div class="pref-desc">View your level and stats.</div>
              </div>
              <div class="pref-control">
                <a href="#settings-progress" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-settings-data"></use></svg>
                <div class="pref-title">Data Management</div>
                <div class="pref-desc">Import or export your saved data.</div>
              </div>
              <div class="pref-control">
                <a href="#settings-data" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-settings-preferences"></use></svg>
                <div class="pref-title">Preferences</div>
                <div class="pref-desc">Adjust theme, handedness and layout.</div>
              </div>
              <div class="pref-control">
                <a href="#settings-preferences" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-settings-about"></use></svg>
                <div class="pref-title">About</div>
                <div class="pref-desc">Template credits and information.</div>
              </div>
              <div class="pref-control">
                <a href="#settings-about" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
          <div class="pref-card" style="margin-top: var(--space-md);">
            <div class="pref-row">
              <div class="pref-info">
                <svg width="32" height="32" aria-hidden="true" style="color: var(--color-accent); margin-bottom: var(--space-xs);"><use href="#icon-settings-immersive"></use></svg>
                <div class="pref-title">Immersive Mode</div>
                <div class="pref-desc">Enter or exit full‑screen mode.</div>
              </div>
              <div class="pref-control">
                <a href="#settings-immersive" class="btn btn-secondary">View</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }, 300);
  },
  'settings-preferences'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container preferences-container">
        <h1>Preferences</h1>
        <div class="pref-card">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Theme</div>
              <div class="pref-desc">Switch between light and dark mode.</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="pref-theme-wrapper">
                <span class="toggle-label">Light</span>
                <div class="toggle-switch" id="pref-theme-toggle"></div>
                <span class="toggle-label">Dark</span>
              </div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Handedness</div>
              <div class="pref-desc">Position controls for left or right handed use.</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="pref-handed-wrapper">
                <span class="toggle-label">Left</span>
                <div class="toggle-switch" id="pref-handed-toggle"></div>
                <span class="toggle-label">Right</span>
              </div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Auth Buttons</div>
              <div class="pref-desc">Show or hide the sign up and log in buttons.</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="pref-auth-wrapper">
                <span class="toggle-label">Hide</span>
                <div class="toggle-switch-standard" id="pref-auth-toggle"></div>
                <span class="toggle-label">Show</span>
              </div>
            </div>
          </div>
            <div class="pref-row">
              <div class="pref-info">
                <div class="pref-title">Layout Width</div>
                <div class="pref-desc">Set the maximum width of the content and header.</div>
              </div>
              <div class="pref-control">
                <div class="segment-control" id="pref-width-control">
                  <button class="segment-option" data-width="640px" type="button">Narrow</button>
                  <button class="segment-option" data-width="960px" type="button">Medium</button>
                  <button class="segment-option" data-width="1400px" type="button">Wide</button>
                  <button class="segment-option" data-width="100%" type="button">Full</button>
                </div>
              </div>
            </div>
        </div>
      </div>
    `;
    // Initialize preferences page toggles. Delay binding to ensure that
    // DOM elements exist and the global AppShell has been assigned.
    setTimeout(() => {
      // Rebind preference toggles after the DOM has rendered.
      if (window.AppShell && typeof AppShell.initPreferencesPage === 'function') {
        AppShell.initPreferencesPage();
      }
      // Explicitly synchronise and bind theme, handedness and auth toggles.
      {
        const wrapper = document.getElementById('pref-theme-wrapper');
        const toggle = document.getElementById('pref-theme-toggle');
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        if (toggle) toggle.classList.toggle('on', current === 'dark');
        if (wrapper) {
          wrapper.onclick = null;
          wrapper.addEventListener('click', () => {
            const curr = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = curr === 'dark' ? 'light' : 'dark';
            if (window.AppShell) window.AppShell.setTheme(next);
          });
        }
      }
      {
        const wrapper = document.getElementById('pref-handed-wrapper');
        const toggle = document.getElementById('pref-handed-toggle');
        let handed = 'right';
        try { handed = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
        if (toggle) toggle.classList.toggle('on', handed === 'right');
        if (wrapper) {
          wrapper.onclick = null;
          wrapper.addEventListener('click', () => {
            let currHanded = 'right';
            try { currHanded = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
            const next = currHanded === 'left' ? 'right' : 'left';
            if (window.AppShell) window.AppShell.setHanded(next);
          });
        }
      }
      {
        const wrapper = document.getElementById('pref-auth-wrapper');
        const toggle = document.getElementById('pref-auth-toggle');
        let showAuth = 'true';
        try { showAuth = localStorage.getItem('project-unify-auth-visible'); } catch (e) {}
        if (showAuth === null || showAuth === undefined) showAuth = 'true';
        if (toggle) toggle.classList.toggle('on', showAuth === 'true');
        if (wrapper) {
          wrapper.onclick = null;
          wrapper.addEventListener('click', () => {
            let currentVal = 'true';
            try { currentVal = localStorage.getItem('project-unify-auth-visible') || 'true'; } catch (e) {}
            const nextVal = currentVal === 'true' ? 'false' : 'true';
            if (window.AppShell) window.AppShell.setShowAuthButtons(nextVal === 'true');
          });
        }
      }
    }, 0);
  },
  'settings-about'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1 style="font-size: 2.5rem; font-weight: 800; margin-bottom: var(--space-xl); letter-spacing: 0.01em;">About</h1>
        
        <div class="pref-card" style="margin-bottom: var(--space-xl);">
          <div class="pref-row" style="padding: var(--space-lg);">
            <p style="text-align: center; color: var(--color-text-secondary); font-size: 1.125rem; line-height: 1.8; width: 100%;">
              Made with ❤️ by 
              <a href="https://perssonify.com/" target="_blank" rel="noopener noreferrer" style="color: var(--color-accent); text-decoration: none;">Perssonify</a>
              &amp;
              <a href="https://www.virallens.com/" target="_blank" rel="noopener noreferrer" style="color: var(--color-accent); text-decoration: none;">Virallens</a>
              <br>
              with help from some great repositories listed below.
            </p>
          </div>
        </div>

        <div class="pref-card">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Credits</div>
            </div>
          </div>
          <div class="pref-row" style="display: block; line-height: 1.8;">
            <h3 style="color: var(--color-text-primary); font-size: 1.125rem; margin-bottom: var(--space-xs);">Sample Repository Credit</h3>
            <p style="font-size: 0.9375rem; margin-bottom: var(--space-sm); color: var(--color-text-secondary);">
              This is where the descrition of what the repo is doing in this project goes.
            </p>
            <p style="font-size: 0.8125rem; font-family: var(--font-mono); opacity: 0.8;">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" style="color: var(--color-text-muted); text-decoration: none;">https://github.com/</a><br>
              Copyright (c) 2025, GitHub. (MIT License)
            </p>
          </div>
          </div>
      </div>
    `;
  }
  ,
  'settings-immersive'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Immersive Mode</h1>
        <p>Immersive mode hides the header and disables page scrolling for a full‑screen experience. Use the buttons below to enter or exit immersive mode.</p>
        <div style="display:flex; gap: var(--space-sm); margin-top: var(--space-md);">
          <button class="btn btn-primary" id="immersive-enter-btn">Enter Immersive Mode</button>
          <button class="btn btn-secondary" id="immersive-exit-btn">Exit Immersive Mode</button>
        </div>
      </div>
    `;
    const enterBtn = document.getElementById('immersive-enter-btn');
    if (enterBtn) enterBtn.addEventListener('click', () => AppShell.setImmersiveMode(true));
    const exitBtn = document.getElementById('immersive-exit-btn');
    if (exitBtn) exitBtn.addEventListener('click', () => AppShell.setImmersiveMode(false));
  }
  ,
  // Design pages showing sample components for different categories
  'design-containers'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Containers & Cards</h1>
        <p>This page demonstrates container layouts and cards you can use in your project. Containers center your content and provide responsive margins, while cards add subtle elevation and padding.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Card Title</div>
              <div class="pref-desc">This is a sample card using the same styling as the preferences panel. Use cards to group related information.</div>
            </div>
          </div>
        </div>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Another Card</div>
              <div class="pref-desc">Cards can contain any content: text, images, lists, or forms. They expand to fit their content and maintain consistent spacing.</div>
            </div>
          </div>
        </div>
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Design Guidelines</div>
              <div class="pref-desc">
                <ul style="padding-left: 1.25rem; list-style: disc;">
                  <li>Use <strong>containers</strong> to keep content aligned and centred on larger screens.</li>
                  <li>Wrap related content in <strong>cards</strong> to provide a sense of grouping and elevation.</li>
                  <li>Combine containers and cards to organise complex pages without clutter.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * Settings: Progress & Difficulty page. Displays a placeholder for user
   * progress metrics and difficulty settings. In a real application
   * this would be populated with charts and level information.
   */
  'settings-progress'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Progress &amp; Difficulty</h1>
        <p>Track your level, accuracy and overall progress. This page is a placeholder for future analytics.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Current Level</div>
              <div class="pref-desc">Level 1 (Beginner) – unlocked modules and streaks appear here.</div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Upcoming Challenges</div>
              <div class="pref-desc">As you advance, more modules and higher difficulties will be unlocked.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * Settings: Data Management page. Provides guidance on importing and
   * exporting user data. Replace this content with real functionality as needed.
   */
  'settings-data'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Data Management</h1>
        <p>Import or export your saved data. Use this page to back up your progress or restore from a file.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Import Data</div>
              <div class="pref-desc">Select a previously saved file to restore your progress.</div>
            </div>
            <div class="pref-control">
              <button class="btn btn-secondary" disabled>Coming Soon</button>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Export Data</div>
              <div class="pref-desc">Download your current progress as a file.</div>
            </div>
            <div class="pref-control">
              <button class="btn btn-secondary" disabled>Coming Soon</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * Design: Icons & Symbols page. Showcases the icons used throughout the
   * template along with their names for easy reference. Feel free to
   * customise or add your own icon assets here.
   */
  'design-icons'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Icons &amp; Symbols</h1>
        <p>Here are the icons used across this template. Use these as a reference for your own designs.</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--space-md); margin-top: var(--space-md);">
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-settings-progress"></use></svg>
            <span>Progress &amp; Difficulty</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-settings-data"></use></svg>
            <span>Data Management</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-settings-about"></use></svg>
            <span>About</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-settings-preferences"></use></svg>
            <span>Preferences</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-containers"></use></svg>
            <span>Containers</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-buttons"></use></svg>
            <span>Buttons &amp; Forms</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-navigation"></use></svg>
            <span>Navigation &amp; Menus</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-toggles"></use></svg>
            <span>Toggles &amp; Switches</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-misc"></use></svg>
            <span>Misc Components</span>
          </div>
          <div class="pref-card" style="padding: var(--space-md); display:flex; flex-direction: column; align-items:center; gap: var(--space-sm);">
            <svg width="32" height="32" aria-hidden="true"><use href="#icon-design-icons"></use></svg>
            <span>Icons &amp; Symbols</span>
          </div>
        </div>
      </div>
    `;
  },
  'design-buttons'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Buttons & Forms</h1>
        <p>This page showcases the various button styles available in the template along with basic form controls.</p>
        <div style="margin-top: var(--space-md); display: flex; flex-wrap: wrap; gap: var(--space-sm);">
          <button class="btn btn-primary">Primary Button</button>
          <button class="btn btn-secondary">Secondary Button</button>
          <button class="btn btn-link">Link Button</button>
          <button class="btn btn-danger">Danger Button</button>
        </div>
        <form style="margin-top: var(--space-lg); max-width: 400px;">
          <label style="display: block; margin-bottom: var(--space-xs);">Text Input</label>
          <input type="text" class="form-input" placeholder="Enter text" style="width: 100%; margin-bottom: var(--space-sm); padding: var(--space-xs); border-radius: var(--radius-sm); border: 1px solid var(--color-border); background: var(--color-surface-elevated); color: var(--color-text-primary);" />
          <label style="display: block; margin-bottom: var(--space-xs);">Select</label>
          <select class="form-select" style="width: 100%; padding: var(--space-xs); border-radius: var(--radius-sm); border: 1px solid var(--color-border); background: var(--color-surface-elevated); color: var(--color-text-primary);">
            <option>Option 1</option>
            <option>Option 2</option>
            <option>Option 3</option>
          </select>
          <div style="margin-top: var(--space-md);">
            <button type="submit" class="btn btn-primary">Submit</button>
          </div>
        </form>
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Button Styles</div>
              <div class="pref-desc">
                <ul style="padding-left: 1.25rem; list-style: disc;">
                  <li><strong>Primary Button</strong>: Use for primary actions.</li>
                  <li><strong>Secondary Button</strong>: Use for secondary or less prominent actions.</li>
                  <li><strong>Link Button</strong>: Use for inline actions or navigation. Appears as a text link.</li>
                  <li><strong>Danger Button</strong>: Use for destructive actions such as delete.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <!-- Mobile auth buttons demonstration card -->
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Mobile Auth Buttons</div>
              <div class="pref-desc">Compact Sign&nbsp;Up and Log&nbsp;In buttons used in the mobile navigation footer.</div>
            </div>
            <div class="pref-control demo-mobile-controls" style="display:flex; gap: var(--space-sm); flex-wrap: wrap;">
              <button class="btn btn-primary btn-auth">Sign&nbsp;Up</button>
              <button class="btn btn-secondary btn-auth">Log&nbsp;In</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  'design-navigation'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Navigation & Menus</h1>
        <p>This section demonstrates navigation bars and dropdown menus as used in this template.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Navigation Bar</div>
              <div class="pref-desc">The header contains a responsive navigation bar with dropdown menus and action buttons.</div>
            </div>
          </div>
        </div>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Dropdown Menu</div>
              <div class="pref-desc">Dropdown menus reveal additional links on hover (desktop) or tap (mobile). You can nest lists or provide descriptions.</div>
            </div>
          </div>
        </div>
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Navigation Elements</div>
              <div class="pref-desc">
                <ul style="padding-left: 1.25rem; list-style: disc;">
                  <li><strong>Desktop Nav</strong>: Horizontal bar with dropdowns, active states and selected memory.</li>
                  <li><strong>Mobile Nav</strong>: Slide-out menu with collapsible sections and a footer.</li>
                  <li><strong>Dropdown Menus</strong>: Provide nested navigation for secondary pages; support icons and descriptions.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile navigation footer demonstration -->
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Mobile Navigation Footer</div>
              <div class="pref-desc">A compact footer for mobile navigation featuring mini toggles and auth buttons.</div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-control" style="width: 100%;">
              <div class="mobile-nav-footer">
                <div class="mobile-footer-grid">
                  <div class="grid-item label-item">Theme</div>
                  <div class="grid-item label-item">Handed</div>
                  <div class="grid-item label-item"></div>
                  <div class="grid-item label-item"></div>
                  <div class="grid-item theme-control">
                    <div id="demo-nav-mobile-theme-toggle" class="dual-toggle-mini">
                      <div class="option light-option">
                        <svg aria-hidden="true"><use href="#icon-sun"></use></svg>
                      </div>
                      <div class="option dark-option">
                        <svg aria-hidden="true"><use href="#icon-moon"></use></svg>
                      </div>
                    </div>
                  </div>
                  <div class="grid-item handed-control">
                    <div id="demo-nav-mobile-handed-toggle" class="dual-toggle-mini">
                      <div class="option left-option">L</div>
                      <div class="option right-option">R</div>
                    </div>
                  </div>
                  <button class="btn btn-primary btn-auth grid-item sign-up">Sign Up</button>
                  <button class="btn btn-secondary btn-auth grid-item log-in">Log In</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    `;
    // Attach handlers for the mini toggles in the navigation demo.  These controls
    // should behave exactly like the toggles in the actual mobile footer
    // (switching theme and handedness).  Sync the initial state based on
    // current preferences and update both the UI and AppShell on click.
    {
      const themeToggle = document.getElementById('demo-nav-mobile-theme-toggle');
      if (themeToggle) {
        const opts = themeToggle.querySelectorAll('.option');
        const currTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        if (opts.length === 2) {
          opts[0].classList.toggle('active', currTheme === 'light');
          opts[1].classList.toggle('active', currTheme === 'dark');
        }
        themeToggle.onclick = null;
        themeToggle.addEventListener('click', () => {
          const c = document.documentElement.getAttribute('data-theme') || 'dark';
          const next = c === 'dark' ? 'light' : 'dark';
          if (window.AppShell) window.AppShell.setTheme(next);
          if (opts.length === 2) {
            opts[0].classList.toggle('active', next === 'light');
            opts[1].classList.toggle('active', next === 'dark');
          }
        });
      }
      const handedToggle = document.getElementById('demo-nav-mobile-handed-toggle');
      if (handedToggle) {
        const opts = handedToggle.querySelectorAll('.option');
        let currHand = 'right';
        try { currHand = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
        if (opts.length === 2) {
          opts[0].classList.toggle('active', currHand === 'left');
          opts[1].classList.toggle('active', currHand === 'right');
        }
        handedToggle.onclick = null;
        handedToggle.addEventListener('click', () => {
          let ch = 'right';
          try { ch = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) { ch = 'right'; }
          const nextHand = ch === 'left' ? 'right' : 'left';
          if (window.AppShell) window.AppShell.setHanded(nextHand);
          if (opts.length === 2) {
            opts[0].classList.toggle('active', nextHand === 'left');
            opts[1].classList.toggle('active', nextHand === 'right');
          }
        });
      }
    }
  },
  'design-toggles'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Toggles &amp; Switches</h1>
        <p>Toggle switches provide an intuitive way to switch between two states. Use labels to clarify what each state represents.</p>
        <div class="pref-card" style="margin-top: var(--space-md);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Theme Toggle</div>
              <div class="pref-desc">Light / Dark</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="demo-theme-wrapper">
                <span class="toggle-label">Light</span>
                <div class="toggle-switch" id="demo-theme-toggle"></div>
                <span class="toggle-label">Dark</span>
              </div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Handed Toggle</div>
              <div class="pref-desc">Left / Right</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="demo-handed-wrapper">
                <span class="toggle-label">Left</span>
                <div class="toggle-switch" id="demo-handed-toggle"></div>
                <span class="toggle-label">Right</span>
              </div>
            </div>
          </div>
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Auth Buttons Toggle</div>
              <div class="pref-desc">Hide / Show</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="demo-auth-wrapper">
                <span class="toggle-label">Hide</span>
                <div class="toggle-switch" id="demo-auth-toggle"></div>
                <span class="toggle-label">Show</span>
              </div>
            </div>
          </div>
        </div>
        <!-- Simple toggle demonstration card -->
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Simple Toggle</div>
              <div class="pref-desc">A standalone toggle with on/off states. This control does not affect theme or handedness; it simply demonstrates the on/off styling.</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="demo-simple-wrapper">
                <span class="toggle-label">Off</span>
                <div class="toggle-switch" id="demo-simple-toggle"></div>
                <span class="toggle-label">On</span>
              </div>
            </div>
          </div>
        </div>
        <!-- Standard toggle demonstration card -->
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Standard Toggle</div>
              <div class="pref-desc">A classic on/off toggle whose track changes colour when activated.</div>
            </div>
            <div class="pref-control">
              <div class="toggle-wrapper" id="demo-standard-wrapper">
                <span class="toggle-label">Off</span>
                <div class="toggle-switch-standard" id="demo-standard-toggle"></div>
                <span class="toggle-label">On</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mini toggles demonstration card -->
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Mobile Mini Toggles</div>
              <div class="pref-desc">Compact theme and handedness toggles used in the mobile navigation footer.</div>
            </div>
            <div class="pref-control demo-mobile-controls">
              <!-- Use a 4‑column grid to mirror the mobile footer layout.  First row shows labels
                   for the first two columns, leaving the remaining columns blank to reserve
                   the same width that the Sign Up and Log In buttons would occupy.  The second
                   row places the mini toggles in the first two columns, again leaving the
                   remaining columns empty so the toggles match the mobile navigation width. -->
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: auto auto; gap: var(--space-xs); row-gap: var(--space-xxs); align-items: center;">
                <div style="font-size: 0.6rem; color: var(--color-text-secondary); text-align: center;">Theme</div>
                <div style="font-size: 0.6rem; color: var(--color-text-secondary); text-align: center;">Handed</div>
                <div></div>
                <div></div>
                <div>
                  <div id="demo-mobile-theme-toggle" class="dual-toggle-mini">
                    <div class="option light-option">
                      <svg aria-hidden="true"><use href="#icon-sun"></use></svg>
                    </div>
                    <div class="option dark-option">
                      <svg aria-hidden="true"><use href="#icon-moon"></use></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <div id="demo-mobile-handed-toggle" class="dual-toggle-mini">
                    <div class="option left-option">L</div>
                    <div class="option right-option">R</div>
                  </div>
                </div>
                <div></div>
                <div></div>
              </div>
            </div>
          </div>
        </div>

        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Toggle Types</div>
              <div class="pref-desc">
                <ul style="padding-left: 1.25rem; list-style: disc;">
                  <li><strong>Theme Toggle</strong>: Switches between light and dark colour schemes.</li>
                  <li><strong>Handedness Toggle</strong>: Moves header controls for left- or right-handed use.</li>
                  <li><strong>Auth Buttons Toggle</strong>: Shows or hides the Log In and Sign Up buttons.</li>
                  <li><strong>Simple Toggle</strong>: Demonstrates the same styling as other toggles without side effects.</li>
                  <li><strong>Standard Toggle</strong>: Demonstrates a classic on/off switch with a changing track colour.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    // Attach custom toggle handlers for the design samples page
    // Theme toggle: sync initial state and toggle theme on click
    {
      const wrapper = document.getElementById('demo-theme-wrapper');
      const toggle = document.getElementById('demo-theme-toggle');
      if (wrapper && toggle && window.AppShell) {
        const currTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        toggle.classList.toggle('on', currTheme === 'dark');
        wrapper.onclick = null;
        wrapper.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('data-theme') || 'dark';
          const next = current === 'dark' ? 'light' : 'dark';
          window.AppShell.setTheme(next);
          toggle.classList.toggle('on', next === 'dark');
        });
      }
    }
    // Handedness toggle: sync initial state and toggle handedness on click
    {
      const wrapper = document.getElementById('demo-handed-wrapper');
      const toggle = document.getElementById('demo-handed-toggle');
      if (wrapper && toggle && window.AppShell) {
        let handed = 'right';
        try { handed = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) { handed = 'right'; }
        toggle.classList.toggle('on', handed === 'right');
        wrapper.onclick = null;
        wrapper.addEventListener('click', () => {
          let current;
          try { current = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) { current = 'right'; }
          const next = current === 'left' ? 'right' : 'left';
          window.AppShell.setHanded(next);
          toggle.classList.toggle('on', next === 'right');
        });
      }
    }
    // Auth buttons visibility toggle: sync initial state and toggle auth visibility
    {
      const wrapper = document.getElementById('demo-auth-wrapper');
      const toggle = document.getElementById('demo-auth-toggle');
      if (wrapper && toggle && window.AppShell) {
        let show = 'true';
        try { show = localStorage.getItem('project-unify-auth-visible'); } catch (e) { show = 'true'; }
        if (show === null || show === undefined) show = 'true';
        toggle.classList.toggle('on', show === 'true');
        wrapper.onclick = null;
        wrapper.addEventListener('click', () => {
          const current = localStorage.getItem('project-unify-auth-visible') || 'true';
          const nextVal = current === 'true' ? 'false' : 'true';
          window.AppShell.setShowAuthButtons(nextVal === 'true');
          toggle.classList.toggle('on', nextVal === 'true');
        });
      }
    }
    // Simple standalone toggle demonstration
    {
      const wrapper = document.getElementById('demo-simple-wrapper');
      const toggle = document.getElementById('demo-simple-toggle');
      if (wrapper && toggle) {
        wrapper.onclick = null;
        wrapper.addEventListener('click', () => {
          toggle.classList.toggle('on');
        });
      }
    }
    // Standard toggle demonstration
    {
      const wrapper = document.getElementById('demo-standard-wrapper');
      const toggle = document.getElementById('demo-standard-toggle');
      if (wrapper && toggle) {
        wrapper.onclick = null;
        wrapper.addEventListener('click', () => {
          toggle.classList.toggle('on');
        });
      }
    }
    // Mini mobile toggle demonstration
    {
      const themeToggle = document.getElementById('demo-mobile-theme-toggle');
      if (themeToggle) {
        const opts = themeToggle.querySelectorAll('.option');
        const currTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        if (opts.length === 2) {
          opts[0].classList.toggle('active', currTheme === 'light');
          opts[1].classList.toggle('active', currTheme === 'dark');
        }
        themeToggle.onclick = null;
        themeToggle.addEventListener('click', () => {
          const c = document.documentElement.getAttribute('data-theme') || 'dark';
          const next = c === 'dark' ? 'light' : 'dark';
          if (window.AppShell) window.AppShell.setTheme(next);
          if (opts.length === 2) {
            opts[0].classList.toggle('active', next === 'light');
            opts[1].classList.toggle('active', next === 'dark');
          }
        });
      }
      const handedToggle = document.getElementById('demo-mobile-handed-toggle');
      if (handedToggle) {
        const opts = handedToggle.querySelectorAll('.option');
        let currHand = 'right';
        try { currHand = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
        if (opts.length === 2) {
          opts[0].classList.toggle('active', currHand === 'left');
          opts[1].classList.toggle('active', currHand === 'right');
        }
        handedToggle.onclick = null;
        handedToggle.addEventListener('click', () => {
          let ch = 'right';
          try { ch = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) { ch = 'right'; }
          const nextHand = ch === 'left' ? 'right' : 'left';
          if (window.AppShell) window.AppShell.setHanded(nextHand);
          if (opts.length === 2) {
            opts[0].classList.toggle('active', nextHand === 'left');
            opts[1].classList.toggle('active', nextHand === 'right');
          }
        });
      }
    }
  },
  'design-misc'() {
    const main = document.getElementById('project-canvas');
    main.innerHTML = `
      <div class="container">
        <h1>Miscellaneous Components</h1>
        <p>Here are some additional UI elements, like the loading spinner and toast notifications.</p>
        <div style="margin-top: var(--space-md); display: flex; align-items: center; gap: var(--space-md);">
          <div class="loading-spinner" style="width:40px; height:40px;"></div>
          <button class="btn btn-primary" id="demo-toast-btn">Show Toast</button>
        </div>
        <div class="pref-card" style="margin-top: var(--space-lg);">
          <div class="pref-row">
            <div class="pref-info">
              <div class="pref-title">Misc Elements</div>
              <div class="pref-desc">
                <ul style="padding-left: 1.25rem; list-style: disc;">
                  <li><strong>Loading Spinner</strong>: Use <code>.loading-spinner</code> to indicate loading states.</li>
                  <li><strong>Toast Notifications</strong>: Call <code>ToastController.show(message, type)</code> to display transient messages.</li>
                  <li><strong>Alerts & Badges</strong>: Extend this section with your own badges, alerts or chips.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    // attach toast demo handler
    const btn = document.getElementById('demo-toast-btn');
    if (btn) btn.addEventListener('click', () => ToastController.show('This is a sample toast!'));
  }
};

const ProjectLoader = {
    routes: {
    home: 'home',
    about: 'about',
    feature1: 'feature1',
    feature2: 'feature2',
    features: 'features',
    // Default settings route now points to the overview page
    settings: 'settings',
    'settings-progress': 'settings-progress',
    'settings-data': 'settings-data',
    'settings-preferences': 'settings-preferences',
    'settings-about': 'settings-about',
    'settings-immersive': 'settings-immersive',
    // map top-level immersive route to the same immersive settings page
    immersive: 'settings-immersive',
    // design overview route maps to the overview page
    design: 'design',
    'design-containers': 'design-containers',
    'design-buttons': 'design-buttons',
    'design-navigation': 'design-navigation',
    'design-toggles': 'design-toggles',
    'design-icons': 'design-icons',
    'design-misc': 'design-misc'
  },
  loadPage(hash) {
    const pageKey = this.routes[hash] || this.routes.home;
    const renderFn = Pages[pageKey];
    if (typeof renderFn === 'function') {
      renderFn();
    } else {
      const main = document.getElementById('project-canvas');
      main.innerHTML = `<div class="container"><h1>Page Not Found</h1><p>The page '${hash}' could not be found.</p></div>`;
    }
  }
};

function renderLoading() {
  const main = document.getElementById('project-canvas');
  if (!main) return;
  main.innerHTML = `
    <div class="loading">
      <div class="loading-spinner"></div>
      <div class="loading-text" id="loading-msg">Loading...</div>
    </div>
  `;
  // Friendly, general-purpose loading messages to give users feedback while your app initialises
  const messages = [
    'Waking up the app…',
    'Polishing your experience…',
    'Gathering resources…',
    'Setting up your workspace…',
    'Almost ready to start…'
  ];
  let idx = 0;
  const msgEl = document.getElementById('loading-msg');
  msgEl.textContent = messages[idx];
  if (renderLoading._interval) clearInterval(renderLoading._interval);
  if (renderLoading._timeout) clearTimeout(renderLoading._timeout);
  renderLoading._interval = setInterval(() => {
    idx = (idx + 1) % messages.length;
    msgEl.textContent = messages[idx];
  }, 2500);
  renderLoading._timeout = setTimeout(() => {
    msgEl.textContent = 'Hmm, this is taking a long time to load, something might be wrong.';
  }, 20000);
}

const AppShell = {
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.initTheme();
    this.initHandedness();
    this.initShowAuth();
    // Initialise container width preference. This applies the saved width
    // to the CSS variable and updates any active states before the page
    // content renders. Without this call the header and content might
    // render at the wrong width until the preferences page is visited.
    if (typeof this.initContainerWidth === 'function') {
      this.initContainerWidth();
    }
  },
  cacheDOM() {
    this.navLinks = document.querySelectorAll('.header-nav .nav-item');
    this.mobileMenuToggle = document.getElementById('mobile-menu-toggle-btn');
    this.mobileMenu = document.getElementById('mobile-nav-menu');
    this.mobileOverlay = document.getElementById('mobile-nav-overlay');
    this.mobileCloseBtn = document.getElementById('mobile-menu-close-btn');
    // Toggle switches for theme and handedness in the mobile nav. These
    // replace the previous segmented buttons. Each toggle has an
    // associated wrapper which listens for clicks and toggles the state.
    this.mobileThemeToggle = document.getElementById('mobile-theme-toggle');
    this.mobileHandedToggle = document.getElementById('mobile-handed-toggle');
    this.themeToggleBtn = document.getElementById('theme-toggle-btn');
    this.themeIconSun = document.querySelector('.theme-icon-sun');
    this.themeIconMoon = document.querySelector('.theme-icon-moon');
    this.headerActions = document.getElementById('header-actions');
    this.mobileNavFooter = document.getElementById('mobile-nav-footer');
  },
  bindEvents() {
    window.addEventListener('hashchange', () => this.handleRouteChange());
    if (this.mobileMenuToggle) {
      this.mobileMenuToggle.addEventListener('click', () => {
        this.mobileMenu.classList.add('active');
        this.mobileOverlay.classList.add('active');
        // Initialise mobile footer toggles when opening the menu
        if (typeof this.initMobileFooter === 'function') {
          this.initMobileFooter();
        }
      });
    }
    if (this.mobileOverlay) {
      this.mobileOverlay.addEventListener('click', () => {
        this.mobileMenu.classList.remove('active');
        this.mobileOverlay.classList.remove('active');
      });
    }
    if (this.mobileCloseBtn) {
      this.mobileCloseBtn.addEventListener('click', () => {
        this.mobileMenu.classList.remove('active');
        this.mobileOverlay.classList.remove('active');
      });
    }
    // The old segmented buttons for theme and handedness have been removed in
    // favour of toggle switches. Their events are bound in initMobileFooter().
    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        this.setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
    // Preferences page toggle handlers will be bound on page load in initPreferencesPage()

    // Setup mobile nav accordions: allow tapping headers to expand/collapse
    const mobileAccordions = document.querySelectorAll('.mobile-nav-accordion');
    mobileAccordions.forEach(acc => {
      const header = acc.querySelector('.accordion-header');
      if (header) {
        header.addEventListener('click', () => {
          acc.classList.toggle('open');
        });
      }
    });
  },
  handleRouteChange() {
    const hash = window.location.hash.slice(1) || 'home';
    ProjectLoader.loadPage(hash);
    this.updateNavActive(hash);
    if (this.mobileMenu) this.mobileMenu.classList.remove('active');
    if (this.mobileOverlay) this.mobileOverlay.classList.remove('active');
    // Initialise preferences toggles when visiting the main settings page or preferences page
    // The hash may be either "settings" (mapped to settings-preferences) or explicitly
    // "settings-preferences". Ensure the toggles are bound in both cases.
    if ((hash === 'settings' || hash.startsWith('settings-preferences')) && typeof this.initPreferencesPage === 'function') {
      // slight delay to ensure DOM is ready
      setTimeout(() => this.initPreferencesPage(), 0);
    }
  },
  updateNavActive(hash) {
    const current = hash || 'home';
    const currentHref = `#${current}`; // Full hash like #settings-data

    // --- 1. Reset all active states ---
    this.navLinks.forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.nav-dropdown-menu .dropdown-item').forEach(item => {
      item.classList.remove('active', 'selected'); // Also remove selected here initially
    });

    // --- 2. Find the active elements ---
    let activeDropdownItem = document.querySelector(`.nav-dropdown-menu .dropdown-item[href="${currentHref}"]`);
    let activeTopLevelItem = null;

    if (activeDropdownItem) {
      // --- 3. Handle Submenu Item Active ---
      activeDropdownItem.classList.add('active'); // Highlight the specific submenu item

      // Find and highlight its parent top-level nav item
      const parentWrapper = activeDropdownItem.closest('.nav-item-wrapper');
      activeTopLevelItem = parentWrapper?.querySelector('.nav-item');
      if (activeTopLevelItem) {
        activeTopLevelItem.classList.add('active'); // Keep parent highlighted
      }
    } else {
      // --- 4. Handle Top-Level Item Active (or fallback) ---
      activeTopLevelItem = document.querySelector(`.header-nav > .nav-item[href="${currentHref}"], .header-nav > .nav-item-wrapper > .nav-item[href="${currentHref}"]`);
      
      // Fallback: If direct match fails, check if the hash belongs to a group's default
      if (!activeTopLevelItem) {
          const pageKey = ProjectLoader.routes[current];
          if (pageKey && pageKey !== current) {
              // Find the default dropdown item for the group (e.g., #settings-progress for #settings)
              activeDropdownItem = document.querySelector(`.nav-dropdown-menu .dropdown-item[href="#${pageKey}"]`);
              if (activeDropdownItem) {
                  activeDropdownItem.classList.add('selected'); // Mark default as selected if navigating to base group hash
                  const parentWrapper = activeDropdownItem.closest('.nav-item-wrapper');
                  activeTopLevelItem = parentWrapper?.querySelector('.nav-item');
              } else {
                  // Maybe the default is a top-level item itself
                  activeTopLevelItem = document.querySelector(`.header-nav > .nav-item[href="#${pageKey}"], .header-nav > .nav-item-wrapper > .nav-item[href="#${pageKey}"]`);
              }
          }
      }
       // Final fallback to home if nothing else matches
       if (!activeTopLevelItem) {
          activeTopLevelItem = document.querySelector('.header-nav > a.nav-item[href="#home"]');
       }

      // Apply active class to the determined top-level item
      if (activeTopLevelItem) {
        activeTopLevelItem.classList.add('active');
      }
    }
    
    // --- 5. Apply .selected state based on localStorage (for sections not currently active) ---
    // This logic helps remember the last visited page in *other* sections.
    try {
        const groups = ['settings', 'features', 'design']; // Define parent groups
        const currentParentHref = activeTopLevelItem?.getAttribute('href')?.replace('#', '');

        groups.forEach(group => {
            // Only apply .selected if the current active parent is NOT this group
            if (currentParentHref !== group) { 
                const lastVisited = localStorage.getItem(`project-unify-last-${group}`);
                if (lastVisited) {
                    // Find the corresponding dropdown item based on the stored hash (e.g., #settings-data)
                    const selectedItem = document.querySelector(`.nav-dropdown-menu .dropdown-item[href="#${lastVisited}"]`);
                    if (selectedItem) {
                       selectedItem.classList.add('selected');
                    }
                }
            } else {
                 // If we ARE in the current group, store the specific page visited
                 localStorage.setItem(`project-unify-last-${group}`, current);
            }
        });
    } catch(e) { console.error("Error handling nav state persistence:", e); }
  },

  /**
   * Enable or disable immersive mode. When enabled, the header is hidden and
   * the canvas stops scrolling. Use this for full-screen experiences.
   * @param {boolean} isImmersive
   */
  setImmersiveMode(isImmersive) {
    const header = document.getElementById('main-header');
    if (header) {
      header.classList.toggle('immersive-mode', isImmersive);
    }
    const canvas = document.getElementById('project-canvas');
    if (canvas) {
      canvas.style.overflow = isImmersive ? 'hidden' : 'auto';
    }
  },
  initTheme() {
    let theme;
    try {
      theme = localStorage.getItem('project-unify-theme');
    } catch (e) {}
    if (!theme) {
      try {
        theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      } catch (e) { theme = 'dark'; }
    }
    this.setTheme(theme);
  },
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('project-unify-theme', theme); } catch (e) {}
    if (this.themeIconSun && this.themeIconMoon) {
      // Always show the icon representing the opposite theme: when the
      // current theme is light we display the moon (to switch to dark),
      // and when the theme is dark we display the sun (to switch to light).
      if (theme === 'light') {
        this.themeIconSun.style.display = 'none';
        this.themeIconMoon.style.display = 'block';
      } else {
        this.themeIconSun.style.display = 'block';
        this.themeIconMoon.style.display = 'none';
      }
    }
    if (this.mobileThemeLight && this.mobileThemeDark) {
      this.mobileThemeLight.classList.toggle('active', theme === 'light');
      this.mobileThemeDark.classList.toggle('active', theme === 'dark');
    }
    // Sync the mobile nav toggle switch: when the theme is 'dark' the toggle
    // slides to the right (on state), otherwise it sits to the left.
    const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
    if (mobileThemeToggle) {
      // Update mini dual toggle active states: first option for light, second for dark
      const opts = mobileThemeToggle.querySelectorAll('.option');
      if (opts.length === 2) {
        opts[0].classList.toggle('active', theme === 'light');
        opts[1].classList.toggle('active', theme === 'dark');
      }
    }
    // Update preferences theme toggle if present
    const prefThemeToggle = document.getElementById('pref-theme-toggle');
    if (prefThemeToggle) {
      prefThemeToggle.classList.toggle('on', theme === 'dark');
    }
  },
  initHandedness() {
    let handed;
    try {
      handed = localStorage.getItem('project-unify-handed');
    } catch (e) {}
    handed = handed || 'right';
    this.setHanded(handed);
  },
  setHanded(handed) {
    document.body.classList.toggle('hand-left', handed === 'left');
    try { localStorage.setItem('project-unify-handed', handed); } catch (e) {}
    if (this.mobileHandedLeft && this.mobileHandedRight) {
      this.mobileHandedLeft.classList.toggle('active', handed === 'left');
      this.mobileHandedRight.classList.toggle('active', handed === 'right');
    }
    // Sync the mobile nav handedness toggle: 'right' maps to on state (knob to
    // the right) and 'left' to off.
    const mobileHandedToggle = document.getElementById('mobile-handed-toggle');
    if (mobileHandedToggle) {
      // Update mini dual toggle active states: first option for left, second for right
      const opts = mobileHandedToggle.querySelectorAll('.option');
      if (opts.length === 2) {
        opts[0].classList.toggle('active', handed === 'left');
        opts[1].classList.toggle('active', handed === 'right');
      }
    }
    // Update preferences switch
    const prefHandedToggle = document.getElementById('pref-handed-toggle');
    if (prefHandedToggle) {
      prefHandedToggle.classList.toggle('on', handed === 'right');
    }
  }
  ,
  /**
   * Initialise auth buttons visibility from storage.
   */
  initShowAuth() {
    let show;
    try {
      show = localStorage.getItem('project-unify-auth-visible');
    } catch (e) {}
    if (show === null || show === undefined) show = 'true';
    this.setShowAuthButtons(show === 'true');
  },

  /**
   * Show or hide authentication buttons (Log In/Sign Up) in header and mobile nav.
   * @param {boolean} show
   */
  setShowAuthButtons(show) {
    // Persist preference
    try { localStorage.setItem('project-unify-auth-visible', show ? 'true' : 'false'); } catch (e) {}
    // Show/hide auth buttons in header and mobile nav
    if (this.headerActions) {
      const authBtns = this.headerActions.querySelectorAll('.btn-auth');
      authBtns.forEach(btn => {
        btn.style.display = show ? '' : 'none';
      });
    }
    if (this.mobileNavFooter) {
      const mobileAuthBtns = this.mobileNavFooter.querySelectorAll('.btn-auth');
      mobileAuthBtns.forEach(btn => {
        btn.style.display = show ? '' : 'none';
      });
    }
    // Update preferences toggle
    const prefAuthToggle = document.getElementById('pref-auth-toggle');
    if (prefAuthToggle) {
      prefAuthToggle.classList.toggle('on', show);
    }
  },

  /**
   * Initialise and bind the mobile footer toggles.
   *
   * When the mobile menu is opened this method synchronises the
   * theme and handedness toggle states based on the current
   * preferences and attaches click handlers to switch between
   * light/dark mode and left/right handedness. Wrappers are used
   * instead of the tiny knob itself so the user can tap anywhere on
   * the control to toggle.
   */
  initMobileFooter() {
    const themeToggle = document.getElementById('mobile-theme-toggle');
    const handedToggle = document.getElementById('mobile-handed-toggle');
    // Determine current theme and handedness
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    let currentHanded = 'right';
    try { currentHanded = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
    // Initialise and bind the mini dual theme toggle
    if (themeToggle) {
      const options = themeToggle.querySelectorAll('.option');
      if (options.length === 2) {
        // Set active classes based on current theme
        options[0].classList.toggle('active', currentTheme === 'light');
        options[1].classList.toggle('active', currentTheme === 'dark');
      }
      // Remove previously bound click handler to avoid duplicate toggles
      themeToggle.onclick = null;
      // Clicking anywhere on the toggle flips between light and dark modes
      themeToggle.addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = curr === 'dark' ? 'light' : 'dark';
        this.setTheme(next);
      });
    }
    // Initialise and bind the mini dual handedness toggle
    if (handedToggle) {
      const options = handedToggle.querySelectorAll('.option');
      if (options.length === 2) {
        // Set active classes based on current handedness
        options[0].classList.toggle('active', currentHanded === 'left');
        options[1].classList.toggle('active', currentHanded === 'right');
      }
      handedToggle.onclick = null;
      // Clicking anywhere on the toggle flips between left and right handed modes
      handedToggle.addEventListener('click', () => {
        let currHand = 'right';
        try { currHand = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
        const nextHand = currHand === 'left' ? 'right' : 'left';
        this.setHanded(nextHand);
      });
    }
  },

  /**
   * Initialise the container width from local storage and apply it to
   * the document. Defaults to 1400px if no preference has been stored.
   */
  initContainerWidth() {
    let width;
    try {
      width = localStorage.getItem('project-unify-container-width');
    } catch (e) {}
    if (!width) {
      width = '1400px';
    }
    this.setContainerWidth(width);
  },

  /**
   * Set the maximum container width. This updates a CSS custom property
   * so the header and page containers respect the selected width. It
   * persists the preference in local storage and toggles the active
   * states in the segmented control on the preferences page.
   * @param {string} width The new width value (e.g. "960px" or "100%")
   */
  setContainerWidth(width) {
    // Apply width to CSS variable controlling max container size
    document.documentElement.style.setProperty('--max-container-width', width);
    // Persist preference
    try { localStorage.setItem('project-unify-container-width', width); } catch (e) {}
    // Update active class in preferences segmented control
    const widthControl = document.getElementById('pref-width-control');
    if (widthControl) {
      const buttons = widthControl.querySelectorAll('.segment-option');
      buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.width === width);
      });
    }
  },

  /**
   * Initialise toggles on the preferences (and design toggles) pages. This method
   * attaches event listeners to the toggle wrappers rather than the tiny
   * switch itself, making them easier to click. It also synchronises the
   * visual state of each toggle based on stored preferences.
   */
  initPreferencesPage() {
    // Sync theme state
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const themeToggle = document.getElementById('pref-theme-toggle');
    if (themeToggle) {
      themeToggle.classList.toggle('on', currentTheme === 'dark');
    }
    const themeWrapper = document.getElementById('pref-theme-wrapper');
    if (themeWrapper) {
      // Remove any existing listeners to avoid duplicate handlers
      themeWrapper.onclick = null;
      themeWrapper.addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = curr === 'dark' ? 'light' : 'dark';
        this.setTheme(next);
      });
    }
    // Sync handedness state
    let handed = 'right';
    try { handed = localStorage.getItem('project-unify-handed') || 'right'; } catch (e) {}
    const handedToggle = document.getElementById('pref-handed-toggle');
    if (handedToggle) {
      handedToggle.classList.toggle('on', handed === 'right');
    }
    const handedWrapper = document.getElementById('pref-handed-wrapper');
    if (handedWrapper) {
      handedWrapper.onclick = null;
      handedWrapper.addEventListener('click', () => {
        const curr = (localStorage.getItem('project-unify-handed') || 'right');
        const next = curr === 'left' ? 'right' : 'left';
        this.setHanded(next);
      });
    }
    // Sync auth buttons visibility state
    let showAuth = 'true';
    try { showAuth = localStorage.getItem('project-unify-auth-visible'); } catch (e) {}
    if (showAuth === null || showAuth === undefined) showAuth = 'true';
    const authToggle = document.getElementById('pref-auth-toggle');
    if (authToggle) {
      authToggle.classList.toggle('on', showAuth === 'true');
    }
    const authWrapper = document.getElementById('pref-auth-wrapper');
    if (authWrapper) {
      authWrapper.onclick = null;
      authWrapper.addEventListener('click', () => {
        const current = localStorage.getItem('project-unify-auth-visible') || 'true';
        const nextVal = current === 'true' ? 'false' : 'true';
        this.setShowAuthButtons(nextVal === 'true');
      });
    }

    // Sync container width state and bind segmented control events
    const widthControl = document.getElementById('pref-width-control');
    if (widthControl) {
      let savedWidth;
      try {
        savedWidth = localStorage.getItem('project-unify-container-width');
      } catch (e) {}
      if (!savedWidth) {
        savedWidth = '1400px';
      }
      const buttons = widthControl.querySelectorAll('.segment-option');
      buttons.forEach(btn => {
        // Highlight the active option
        btn.classList.toggle('active', btn.dataset.width === savedWidth);
        // Remove any previous listener to prevent duplicates
        btn.onclick = null;
        btn.addEventListener('click', () => {
          this.setContainerWidth(btn.dataset.width);
        });
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  AppShell.init();
  AppShell.handleRouteChange();
});

// Expose AppShell on the window for external access
// Some utility functions (e.g. the design toggles page) refer to window.AppShell.
// Without this assignment those references will be undefined because AppShell is
// declared as a module‑local constant. Assigning here makes it globally available.
window.AppShell = AppShell;

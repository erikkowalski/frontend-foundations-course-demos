(() => {
  const modules = {
    html: {
      label: "HTML",
      lessons: [
        { file: "01-semantic-structure.html", short: "01", title: "Semantic Structure" },
        { file: "02-text-links-lists.html", short: "02", title: "Text, Links, Lists" },
        { file: "03-media-tables-forms.html", short: "03", title: "Media, Tables, Forms" },
        { file: "04-accessibility-basics.html", short: "04", title: "Accessibility Basics" },
        { file: "05-document-head-seo-meta.html", short: "05", title: "Head, SEO, Meta" },
        { file: "06-semantic-patterns.html", short: "06", title: "Semantic Patterns" },
        { file: "07-forms-deep-dive.html", short: "07", title: "Forms Deep Dive" },
        { file: "08-debugging-html.html", short: "08", title: "Debugging HTML" }
      ]
    },
    css: {
      label: "CSS",
      lessons: [
        { file: "01-selectors-box-model.html", short: "01", title: "Selectors + Box Model" },
        { file: "02-layout-flexbox-grid.html", short: "02", title: "Layout: Flexbox + Grid" },
        { file: "03-responsive-breakpoints.html", short: "03", title: "Responsive Breakpoints" },
        { file: "04-normal-flow-block-inline.html", short: "04", title: "Normal Flow + Display" },
        { file: "05-positioning-models.html", short: "05", title: "Positioning Models" },
        { file: "06-flexbox-deep-dive.html", short: "06", title: "Flexbox Deep Dive" },
        { file: "07-grid-deep-dive.html", short: "07", title: "Grid Deep Dive" },
        { file: "08-layout-patterns.html", short: "08", title: "Layout Patterns" },
        { file: "09-css-variables.html", short: "09", title: "CSS Variables" }
      ]
    },
    bootstrap: {
      label: "Bootstrap",
      lessons: [
        { file: "01-bootstrap-starter.html", short: "01", title: "Bootstrap Starter" },
        { file: "02-layout-utilities.html", short: "02", title: "Layout + Utilities" },
        { file: "03-components-patterns.html", short: "03", title: "Components + Patterns" },
        { file: "04-navigation-options.html", short: "04", title: "Navigation Options" },
        { file: "05-travel-site-structure.html", short: "05", title: "Travel Site Structure" },
        { file: "travel-site-starter/index.html", short: "06", title: "Travel Starter" }
      ]
    }
  };

  const ensureStyles = () => {
    if (document.getElementById("module-nav-styles")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "module-nav-styles";
    style.textContent = `
      .module-nav {
        position: relative;
        width: 100vw;
        margin: 0;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        margin-bottom: 1rem;
        z-index: 20;
        background: #0f172a;
        color: #e2e8f0;
        border-bottom: 1px solid #334155;
        box-shadow: 0 8px 16px rgba(15, 23, 42, 0.15);
        font-family: "Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }

      body.module-nav-enabled {
        margin-top: 0 !important;
      }

      body.module-nav-enabled .module-nav + * {
        margin-top: 0 !important;
      }

      .module-nav__inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 0.7rem 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }

      .module-nav__home,
      .module-nav__crumb,
      .module-nav__crumb--text {
        color: #bfdbfe;
        text-decoration: none;
        font-size: 0.88rem;
        font-weight: 600;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }

      .module-nav__top {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.35rem 0.9rem;
      }

      .module-nav__crumb--text {
        opacity: 0.9;
      }

      .module-nav__home:hover,
      .module-nav__crumb:hover {
        color: #ffffff;
        text-decoration: underline;
      }

      .module-nav__links {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .module-nav__label {
        margin: 0;
        font-size: 0.78rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        opacity: 0.78;
      }

      .module-nav__list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        align-items: center;
      }

      .module-nav__link {
        display: inline-flex;
        align-items: center;
        gap: 0.3rem;
        text-decoration: none;
        color: #e2e8f0;
        border: 1px solid #475569;
        border-radius: 999px;
        padding: 0.24rem 0.58rem;
        font-size: 0.81rem;
        line-height: 1.25;
        white-space: nowrap;
      }

      .module-nav__link:hover {
        color: #ffffff;
        border-color: #93c5fd;
        background: rgba(59, 130, 246, 0.16);
      }

      .module-nav__link.is-active {
        background: #f8fafc;
        color: #0f172a;
        border-color: #f8fafc;
        font-weight: 700;
      }

      .module-nav__num {
        font-variant-numeric: tabular-nums;
        opacity: 0.85;
      }

      @media (max-width: 740px) {
        .module-nav__inner {
          padding: 0.65rem 0.8rem;
        }
      }
    `;
    document.head.appendChild(style);
  };

  const mountNav = ({
    ariaLabel,
    homeHref,
    homeLabel,
    crumbHref,
    crumbLabel,
    labelText,
    linksHtml
  }) => {
    const nav = document.createElement("div");
    nav.className = "module-nav";
    nav.setAttribute("role", "navigation");
    nav.setAttribute("aria-label", ariaLabel);

    const crumbMarkup = crumbHref
      ? `<a class="module-nav__crumb" href="${crumbHref}">${crumbLabel}</a>`
      : `<span class="module-nav__crumb--text">${crumbLabel}</span>`;

    nav.innerHTML = `
      <div class="module-nav__inner">
        <div class="module-nav__top">
          <a class="module-nav__home" href="${homeHref}">${homeLabel}</a>
          ${crumbMarkup}
        </div>
        <div class="module-nav__links">
          <h2 class="module-nav__label">${labelText}</h2>
          <ul class="module-nav__list">${linksHtml}</ul>
        </div>
      </div>
    `;

    document.body.classList.add("module-nav-enabled");
    document.body.insertBefore(nav, document.body.firstChild);
  };

  const segments = window.location.pathname.split("/").filter(Boolean);
  const demosIndex = segments.lastIndexOf("demos");
  const partsAfterRoot = demosIndex === -1 ? segments.slice() : segments.slice(demosIndex + 1);
  ensureStyles();

  const isDemosIndex =
    partsAfterRoot.length === 0 ||
    (partsAfterRoot.length === 1 && partsAfterRoot[0] === "index.html");

  if (isDemosIndex) {
    const indexLinks = [
      { short: "01", title: "HTML Module", href: "#html-demos" },
      { short: "02", title: "CSS Module", href: "#css-demos" },
      { short: "03", title: "Bootstrap Module", href: "#bootstrap-demos" }
    ]
      .map(
        (item) =>
          `<li><a class="module-nav__link" href="${item.href}"><span class="module-nav__num">${item.short}</span><span>${item.title}</span></a></li>`
      )
      .join("");

    mountNav({
      ariaLabel: "Demo module navigation",
      homeHref: "index.html",
      homeLabel: "Course Demos",
      crumbHref: null,
      crumbLabel: "Start here",
      labelText: "Choose a module",
      linksHtml: indexLinks
    });
    return;
  }

  if (partsAfterRoot.length < 2) {
    return;
  }

  const moduleName = partsAfterRoot[0];
  const moduleConfig = modules[moduleName];
  if (!moduleConfig) {
    return;
  }

  const currentLessonPath = partsAfterRoot.slice(1).join("/");
  if (moduleName === "bootstrap" && currentLessonPath.startsWith("travel-site-starter/")) {
    return;
  }

  const activeLessonPath = currentLessonPath;
  const knownLesson = moduleConfig.lessons.some((lesson) => lesson.file === activeLessonPath);
  if (!knownLesson) {
    return;
  }

  const toRoot = "../".repeat(Math.max(partsAfterRoot.length - 1, 0));
  const toModuleRoot = `${toRoot}${moduleName}/`;

  const lessonLinks = moduleConfig.lessons
    .map((lesson) => {
      const isActive = lesson.file === activeLessonPath ? " is-active" : "";
      return `<li><a class="module-nav__link${isActive}" href="${toModuleRoot}${lesson.file}"><span class="module-nav__num">${lesson.short}</span><span>${lesson.title}</span></a></li>`;
    })
    .join("");

  mountNav({
    ariaLabel: `${moduleConfig.label} lesson navigation`,
    homeHref: `${toRoot}index.html`,
    homeLabel: "Back to modules",
    crumbHref: null,
    crumbLabel: `You are in ${moduleConfig.label}`,
    labelText: "Choose a lesson",
    linksHtml: lessonLinks
  });
})();

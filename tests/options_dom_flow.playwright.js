async page => {
  const baseUrl = "http://127.0.0.1:8765";
  const optionsUrl = `${baseUrl}/extension/options/options.html`;
  const [englishResponse, frenchResponse] = await Promise.all([
    page.request.get(`${baseUrl}/extension/_locales/en/messages.json`),
    page.request.get(`${baseUrl}/extension/_locales/fr/messages.json`)
  ]);
  if (!englishResponse.ok() || !frenchResponse.ok()) {
    throw new Error(`Unable to load locale catalogs: en=${englishResponse.status()} fr=${frenchResponse.status()}`);
  }
  const localeMessages = {en: await englishResponse.json(), fr: await frenchResponse.json()};

  await page.goto(baseUrl);
  await page.evaluate(() => localStorage.clear());
  await page.addInitScript(({localeMessages}) => {
    const STORAGE_KEY = "mailperch-options-dom-persisted";
    const META_KEY = "mailperch-options-dom-meta";
    const clone = value => JSON.parse(JSON.stringify(value));
    const accounts = [
      {key: "account1", name: "A = server1", email: "a@example.test", color: "#0f6cbd", defaultColor: "#0f6cbd", protocol: "none", provider: "test", inboxes: [{uri: "mailbox://synthetic/Inbox", name: "Synthetic inbox", enabled: true}]},
      {key: "account2", name: "B = server2", email: "b@example.test", color: "#107c10", defaultColor: "#107c10", protocol: "none", provider: "test", inboxes: [{uri: "mailbox://work/Inbox", name: "Work inbox", enabled: true}]},
      {key: "account3", name: "C = server3", email: "c@example.test", color: "#8764b8", defaultColor: "#8764b8", protocol: "none", provider: "test", inboxes: [{uri: "mailbox://support/Inbox", name: "Support inbox", enabled: true}]}
    ];
    const initial = {
      settings: {},
      groups: [{id: "group-test", name: "Synthetic group", color: "#6264a7", updatedAt: 1}],
      rules: [],
      cases: [],
      templates: []
    };
    globalThis.__mailperchCalendarCreates = [];
    globalThis.__mailperchExternalUrls = [];
    globalThis.__mailperchFailExternalOpen = false;
    const readPersisted = () => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || clone(initial); }
      catch { return clone(initial); }
    };
    const writePersisted = value => localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    const readMeta = () => {
      try { return JSON.parse(localStorage.getItem(META_KEY)) || {gets: 0, setAttempts: 0, writes: 0, failSave: false}; }
      catch { return {gets: 0, setAttempts: 0, writes: 0, failSave: false}; }
    };
    const writeMeta = value => localStorage.setItem(META_KEY, JSON.stringify(value));
    const initializationMode = () => sessionStorage.getItem("mailperch-options-initialization-mode") || "normal";
    globalThis.__mailperchSetInitializationMode = mode => {
      const value = String(mode);
      sessionStorage.setItem("mailperch-options-initialization-mode", value);
      if (value === "api-absent") delete globalThis.messenger?.pinInbox;
      else if (globalThis.messenger && typeof pinInbox !== "undefined") globalThis.messenger.pinInbox = pinInbox;
    };
    const configuration = () => {
      const value = {
        ...clone(readPersisted()),
        accounts: clone(accounts),
        stats: {pinned: 0, waiting: 0, overdue: 0, history: 0},
        storage: {backend: "test", database: "synthetic.sqlite", schemaVersion: 5},
        compatibility: {mode: "test", missing: []},
        providerMatrix: {checkedAt: 0, accounts: [], providers: [], calendars: []},
        performance: {renders: 0, averageRenderMs: 0, maxRenderMs: 0}
      };
      if (initializationMode() === "normalization-throw") {
        value.settings = new Proxy({}, {
          get() { throw new TypeError("synthetic normalization failure"); }
        });
      }
      return value;
    };

    globalThis.__mailperchPointerEvents = {pointerdown: 0, pointerup: 0, click: 0};
    for (const type of Object.keys(globalThis.__mailperchPointerEvents)) {
      document.addEventListener(type, () => { globalThis.__mailperchPointerEvents[type] += 1; }, true);
    }

    const pinInbox = new Proxy({}, {
        get(_target, name) {
          if (name === "getConfiguration") {
            return async () => {
              const meta = readMeta();
              meta.gets += 1;
              writeMeta(meta);
              if (initializationMode() === "configuration-never") return new Promise(() => {});
              if (initializationMode() === "configuration-reject") throw new Error("échec de configuration synthétique");
              return configuration();
            };
          }
          if (name === "setConfiguration") {
            return async requested => {
              const meta = readMeta();
              meta.setAttempts += 1;
              writeMeta(meta);
              if (meta.failSave) throw new Error("échec API synthétique");
              writePersisted({
                settings: clone(requested.settings),
                groups: clone(requested.groups),
                rules: clone(requested.rules),
                cases: clone(requested.cases),
                templates: clone(requested.templates)
              });
              meta.writes += 1;
              writeMeta(meta);
              return configuration();
            };
          }
          if (name === "getCalendars") {
            if (initializationMode() === "calendar-never") return () => new Promise(() => {});
            return async () => [{
              id: "calendar-test",
              name: "Synthetic calendar",
              type: "memory",
              writable: true,
              taskCompatible: true,
              eventCompatible: true,
              reason: ""
            }];
          }
          if (name === "createCaseCalendarItem") {
            return async (...args) => {
              globalThis.__mailperchCalendarCreates.push(args);
              return {created: true, calendarId: args[2], itemId: "calendar-item-test", itemType: args[1]};
            };
          }
          if (name === "getBackupStatus" || name === "getHealthReport") return async () => null;
          return async () => ({});
        }
      });
    const localizedText = (key, substitutions = []) => {
      const language = sessionStorage.getItem("mailperch-options-test-locale") === "en" ? "en" : "fr";
      const source = localeMessages[language]?.[key]?.message || "";
      const values = Array.isArray(substitutions) ? substitutions : [substitutions];
      return values.length
        ? source.replace(/\$(\d+)/g, (match, index) => values[Number(index) - 1] === undefined ? match : String(values[Number(index) - 1]))
        : source;
    };
    globalThis.messenger = {
      commands: {
        getAll: async () => [{name: "toggle-pin-selected", shortcut: "Alt+P"}],
        update: async () => {}
      },
      runtime: {
        getManifest: () => ({version: "1.1.1"}),
        getURL: path => path
      },
      i18n: {
        getUILanguage: () => sessionStorage.getItem("mailperch-options-test-locale") || "fr",
        getMessage: localizedText
      },
      tabs: {create: async ({url}) => {
        globalThis.__mailperchExternalUrls.push(url);
        if (globalThis.__mailperchFailExternalOpen) throw new Error("synthetic external-open failure");
        return {};
      }}
    };
    if (initializationMode() === "api-delayed") {
      setTimeout(() => { globalThis.messenger.pinInbox = pinInbox; }, 150);
    } else if (initializationMode() !== "api-absent") {
      globalThis.messenger.pinInbox = pinInbox;
    }
  }, {localeMessages});

  const assert = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const assertRulesHeaderGeometry = async locale => {
    for (const [width, zoom] of [
      [360, 1], [420, 1], [520, 1], [720, 1], [721, 1], [760, 1], [820, 1], [1000, 1], [1200, 1],
      [1000, 1.25], [1200, 2]
    ]) {
      await page.setViewportSize({width, height: 900});
      const geometry = await page.evaluate(value => {
        document.documentElement.style.zoom = String(value);
        const header = document.querySelector(".subsection-header-with-actions");
        header.scrollIntoView({block: "center"});
        const copy = header.firstElementChild.getBoundingClientRect();
        const actions = header.querySelector(".button-row").getBoundingClientRect();
        const helps = [...header.querySelectorAll(".button-help-wrap")].map(item => item.getBoundingClientRect().width);
        return {copy, actions, helps, scrollWidth: header.scrollWidth, clientWidth: header.clientWidth};
      }, zoom);
      assert(geometry.copy.width >= 180, `${locale}/${width}/${zoom}: custom-rules copy must not collapse vertically`);
      // workspace.css stacks the rules header through 720px and uses a row above it.
      if (width <= 720) {
        assert(geometry.actions.top >= geometry.copy.bottom - 1, `${locale}/${width}/${zoom}: actions must remain below the explanatory copy`);
      } else {
        assert(geometry.actions.left >= geometry.copy.right - 1, `${locale}/${width}/${zoom}: actions must remain beside the explanatory copy without overlap`);
      }
      assert(geometry.helps.every(value => value >= 110), `${locale}/${width}/${zoom}: action help must retain a readable measure`);
      assert(geometry.scrollWidth <= geometry.clientWidth + 1, `${locale}/${width}/${zoom}: custom-rules header must not overflow horizontally`);
    }
    await page.evaluate(() => { document.documentElement.style.zoom = ""; });
    await page.setViewportSize({width: 1440, height: 900});
  };
  const waitReady = async () => {
    await page.waitForSelector("body[data-configuration-ready]");
    await page.waitForFunction(() => document.querySelector("#settings-form")?.hidden === false);
  };
  const waitStartupError = async () => {
    await page.waitForFunction(() => {
      const loading = document.querySelector("#settings-loading");
      const error = document.querySelector("#settings-error");
      const form = document.querySelector("#settings-form");
      return loading?.hidden && !error?.hidden && form?.hidden &&
        document.body.dataset.initializationState === "error";
    }, null, {timeout: 12_000});
  };
  const startupState = () => page.evaluate(() => ({
    trace: globalThis.MailPinOptionsStartup?.getTrace?.() || [],
    stage: document.body.dataset.optionsStartupStage || "",
    failureStage: document.body.dataset.optionsStartupFailureStage || "",
    diagnostic: document.querySelector("#settings-error-diagnostic")?.textContent || ""
  }));
  const dockState = () => page.evaluate(() => {
    const dock = document.querySelector("#save-dock");
    const save = document.querySelector("#save-all-floating");
    const discard = document.querySelector("#discard-changes");
    const style = getComputedStyle(dock);
    const rect = dock.getBoundingClientRect();
    const saveRect = save.getBoundingClientRect();
    const point = saveRect.width && saveRect.height
      ? document.elementFromPoint(saveRect.left + saveRect.width / 2, saveRect.top + saveRect.height / 2)
      : null;
    return {
      dirty: document.body.hasAttribute("data-dirty"),
      hidden: dock.hidden,
      ariaHidden: dock.getAttribute("aria-hidden"),
      display: style.display,
      visibility: style.visibility,
      opacity: style.opacity,
      pointerEvents: style.pointerEvents,
      rect: {top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height},
      viewportHeight: innerHeight,
      saveDisabled: save.disabled,
      saveAriaDisabled: save.getAttribute("aria-disabled"),
      discardDisabled: discard.disabled,
      discardAriaDisabled: discard.getAttribute("aria-disabled"),
      saveCursor: getComputedStyle(save).cursor,
      saveHit: point === save || save.contains(point)
    };
  });
  const meta = () => page.evaluate(() => JSON.parse(localStorage.getItem("mailperch-options-dom-meta")));
  const setMeta = values => page.evaluate(values => {
    const key = "mailperch-options-dom-meta";
    const current = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({...current, ...values}));
  }, values);
  const setPersisted = value => page.evaluate(value => {
    localStorage.setItem("mailperch-options-dom-persisted", JSON.stringify(value));
  }, value);

  await page.goto(optionsUrl);
  assert(await page.locator("#import-file").count() === 1,
    "Localization must not remove the nested restore file input");
  await waitReady();
  const successfulStartup = await startupState();
  for (const stage of [
    "html:loaded", "bootstrap:loaded", "settings:requested", "settings:loaded",
    "main:requested", "main:evaluated", "dom:ready", "options:init:start",
    "api:namespace-present", "api:getConfiguration:start",
    "options:getConfiguration:resolved", "ui:ready"
  ]) {
    assert(successfulStartup.trace.includes(stage), `Successful startup must report ${stage}`);
  }

  await page.setViewportSize({width: 720, height: 900});
  const responsiveOverflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  assert(responsiveOverflow.scrollWidth <= responsiveOverflow.clientWidth + 1,
    `Options must not overflow horizontally at 720px: ${JSON.stringify(responsiveOverflow)}`);
  await page.setViewportSize({width: 1440, height: 900});
  await page.screenshot({path: "output/playwright/options-fr.png", fullPage: true});

  const initial = await page.evaluate(() => ({
    formHidden: document.querySelector("#settings-form").hidden,
    loadingHidden: document.querySelector("#settings-loading").hidden,
    showSearch: document.querySelector("#showSearch").checked,
    showQuickActions: document.querySelector("#showQuickActions").checked,
    enableGlobalDashboard: document.querySelector("#enableGlobalDashboard").checked,
    enableAutomaticRules: document.querySelector("#enableAutomaticRules").checked,
    safeMode: document.querySelector("#safeMode").checked,
    registered: document.querySelectorAll("#settings-form [data-setting-key]").length,
    missingMetadata: [...document.querySelectorAll("#settings-form [data-setting-key]")]
      .filter(control => !control.dataset.settingType || !control.dataset.settingMigration).map(control => control.id)
  }));
  assert(!initial.formHidden && initial.loadingHidden, "The initialized form must replace the loading state");
  assert(initial.showSearch && initial.showQuickActions && initial.enableGlobalDashboard,
    "A missing settings object must display safe recommendations as active");
  assert(!initial.enableAutomaticRules && !initial.safeMode,
    "Opt-in automation and safe mode must keep their recommended values");
  assert(initial.registered >= 90 && initial.missingMetadata.length === 0,
    "Every registered DOM control must expose type and migration metadata");

  let state = await dockState();
  assert(!state.dirty && state.hidden && state.ariaHidden === "true", "The initial draft must be clean");

  // Support links are inert until clicked, then use the controlled tab mock
  // rather than navigating to PayPal or GitHub during the test.
  assert((await page.evaluate(() => globalThis.__mailperchExternalUrls.length)) === 0,
    "Support links must not open automatically");
  await page.locator("#support-paypal").click();
  assert((await page.evaluate(() => globalThis.__mailperchExternalUrls.at(-1))) === "https://paypal.me/ussmarinesdot",
    "The PayPal support link must open only after an explicit click");
  await page.evaluate(() => { globalThis.__mailperchFailExternalOpen = true; });
  await page.locator("#support-paypal").click();
  const supportOpenFailure = await page.evaluate(() => messenger.i18n.getMessage("supportOpenFailed"));
  assert((await page.locator("#status-message").textContent()).includes(supportOpenFailure),
    "A controlled external-open failure must leave an accessible localized error");
  await page.evaluate(() => { globalThis.__mailperchFailExternalOpen = false; });

  // Selected-account scope is immediately understandable, keeps an explicit
  // draft, and remains intact when the scope or Recommended mode changes.
  const selectedAccountSetting = page.locator("#selected-accounts-setting");
  assert(await selectedAccountSetting.isHidden(), "Selected-account controls must stay hidden outside their scope");
  await page.locator("#panelScope").selectOption("selectedAccounts");
  assert(!(await selectedAccountSetting.isHidden()), "Selected-account controls must appear with their scope");
  assert(await page.evaluate(() => {
    const selected = document.querySelector("#selected-accounts-setting");
    const volume = document.querySelector(".volume-guidance");
    return Boolean(selected?.compareDocumentPosition(volume) & Node.DOCUMENT_POSITION_FOLLOWING);
  }), "Selected-account controls must appear before the recommended-volume guidance");
  const selectedAccountInputs = page.locator("#selected-accounts-list input[type='checkbox']");
  assert(await selectedAccountInputs.count() === 3, "Each compatible Thunderbird account must have one checkbox");
  assert((await page.locator("#selected-accounts-list").textContent()).includes("A = server1"), "Account labels must prefer readable names");
  assert(await selectedAccountInputs.evaluateAll(inputs => inputs.every(input => !input.checked)), "A new profile must start with no selected account");
  assert((await page.locator("#selected-accounts-summary").textContent()) === "Aucun compte sélectionné", "The zero-selection count must be localized and explicit");
  assert(await page.locator("#selected-accounts-unavailable").isHidden(), "Available A/B/C accounts must not be reported as missing");

  await selectedAccountInputs.nth(0).check();
  assert((await page.locator("#selected-accounts-summary").textContent()) === "1 compte sélectionné", "A alone must count as one selected account");
  await selectedAccountInputs.nth(0).uncheck();
  await selectedAccountInputs.nth(1).check();
  assert((await page.locator("#selected-accounts-summary").textContent()) === "1 compte sélectionné", "B alone must count as one selected account");
  await selectedAccountInputs.nth(1).uncheck();
  await selectedAccountInputs.nth(2).check();
  assert((await page.locator("#selected-accounts-summary").textContent()) === "1 compte sélectionné", "C alone must count as one selected account");
  await selectedAccountInputs.nth(0).check();
  assert(await selectedAccountInputs.nth(0).isChecked() && !(await selectedAccountInputs.nth(1).isChecked()) && await selectedAccountInputs.nth(2).isChecked(), "A+C must check A and C only");
  assert((await page.locator("#selected-accounts-summary").textContent()) === "2 comptes sélectionnés", "A+C must count as two selected accounts");
  await selectedAccountInputs.nth(1).check();
  assert((await page.locator("#selected-accounts-summary").textContent()) === "3 comptes sélectionnés", "A+B+C must count as three selected accounts");
  await selectedAccountInputs.nth(1).uncheck();

  await page.locator("#panelScope").selectOption("global");
  assert(await selectedAccountSetting.isHidden(), "Other scopes must hide selected-account controls");
  await page.locator("#panelScope").selectOption("selectedAccounts");
  assert(await selectedAccountInputs.nth(0).isChecked() && !(await selectedAccountInputs.nth(1).isChecked()) && await selectedAccountInputs.nth(2).isChecked(), "Changing scope must not erase the A+C draft");
  await page.locator("#apply-recommended-settings").click();
  await page.locator("#panelScope").selectOption("selectedAccounts");
  assert(await selectedAccountInputs.nth(0).isChecked() && !(await selectedAccountInputs.nth(1).isChecked()) && await selectedAccountInputs.nth(2).isChecked(), "Recommended mode must preserve A+C in the draft");
  assert(!/\b(?:null|undefined|NaN)\b/.test(await page.locator("#selected-accounts-setting").textContent()), "Selected-account UI must never expose invalid counter text");

  await page.locator("#save-all-floating").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);
  await page.reload();
  await waitReady();
  assert(await selectedAccountInputs.nth(0).isChecked() && !(await selectedAccountInputs.nth(1).isChecked()) && await selectedAccountInputs.nth(2).isChecked(), "A+C must survive save and Options reload");

  const persistedSelection = async selectedAccountKeys => {
    const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem("mailperch-options-dom-persisted")));
    persisted.settings.panelScope = "selectedAccounts";
    persisted.settings.selectedAccountKeys = selectedAccountKeys;
    await setPersisted(persisted);
    await page.reload();
    await waitReady();
  };
  await persistedSelection(["account1", "account-missing"]);
  assert(await selectedAccountInputs.nth(0).isChecked() && !(await selectedAccountInputs.nth(1).isChecked()) && !(await selectedAccountInputs.nth(2).isChecked()), "Only the available saved account must be checked");
  assert(!(await page.locator("#selected-accounts-unavailable").isHidden()), "A genuinely missing saved account must be reported");
  assert((await page.locator("#selected-accounts-unavailable").textContent()).includes("1 compte enregistré"), "The unavailable-account message must use the real missing count");
  await persistedSelection(["account1", "account2", "account3"]);
  assert(await selectedAccountInputs.evaluateAll(inputs => inputs.every(input => input.checked)), "A/B/C canonical keys must check all three available accounts");
  assert((await page.locator("#selected-accounts-summary").textContent()) === "3 comptes sélectionnés", "A+B+C must remain exactly three after reload");
  assert(await page.locator("#selected-accounts-unavailable").isHidden(), "No available A/B/C account may be reported as unavailable");

  // A setting card has one visual source of truth: the native checkbox. The
  // label click and keyboard activation must keep the draft and card in sync.
  const rulesToggle = page.locator("#enableAutomaticRules");
  const rulesCard = rulesToggle.locator("xpath=ancestor::label[contains(@class, 'setting-toggle')]");
  assert(await rulesCard.getAttribute("data-enabled") === "false", "Unchecked setting cards must be visibly inactive");
  await rulesToggle.focus();
  await page.keyboard.press("Space");
  assert(await rulesToggle.isChecked() && await rulesCard.getAttribute("data-enabled") === "true",
    "Keyboard checkbox activation must activate exactly the matching card");
  await rulesCard.click();
  assert(!(await rulesToggle.isChecked()) && await rulesCard.getAttribute("data-enabled") === "false",
    "Clicking a card must perform one native checkbox change and restore the inactive appearance");

  // Generated case/template/rule fields use visible labels and real bounds.
  await page.locator("#add-case").click();
  await page.locator("#add-template").click();
  await page.locator("#add-rule").click();
  const dynamicFields = page.locator(".case-editor-row input, .case-editor-row select, .template-row input, .template-row select, .rule-row input, .rule-row select");
  const missingDynamicNames = await dynamicFields.evaluateAll(nodes => nodes.filter(control => {
    const labelled = control.getAttribute("aria-label") || control.labels?.[0]?.textContent?.trim();
    return !labelled;
  }).map(control => control.outerHTML));
  assert(missingDynamicNames.length === 0, "Every generated model, rule and case field must have an accessible visible name");
  const caseAgenda = page.locator('.case-editor-row button[data-action="case-calendar"]');
  await caseAgenda.click();
  assert((await page.evaluate(() => globalThis.__mailperchCalendarCreates.length)) === 0,
    "A case without a due date must not call the Calendar API");
  await page.locator("#simulate-rules").click();
  const simulationGeometry = await page.evaluate(() => {
    const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const result = document.querySelector("#rule-simulation").getBoundingClientRect();
    return [...document.querySelectorAll("#simulate-rules, #simulate-rules + .button-help, #clear-rule-log, #add-rule")]
      .map(node => node.getBoundingClientRect()).some(rect => overlaps(result, rect));
  });
  assert(!simulationGeometry, "The simulation result must not overlap its button, help or actions");
  await assertRulesHeaderGeometry("fr");
  await page.locator("#discard-changes").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);

  // Dynamic labels must use a non-empty English translation, not a French
  // source literal, after the document is reconstructed in English.
  await page.evaluate(() => sessionStorage.setItem("mailperch-options-test-locale", "en"));
  await page.reload();
  await waitReady();
  for (const selector of ["#add-group", "#add-case", "#add-template", "#add-rule"]) {
    await page.locator(selector).click();
  }
  assert(await page.locator(".template-row .entity-field > span").first().textContent() === "Name",
    "Generated fields must render their non-empty English translation");
  const frenchLeaks = await page.locator("body *:not(noscript)").evaluateAll(elements => {
    const pattern = /[éèêàùçœ]|\b(Aucun|Aucune|Choisir|Supprimer|Nom|Affaire|Groupe|Règle|Compte|Dossiers|Paramètres|Enregistrer|Annuler|Raccourci|Sauvegarde|Réparation|Vérification|Nouveau|Lecture|Archivage|Réponse|Déplacement|Conserver|Arrêter)\b/i;
    return elements.filter(element => {
      const style = getComputedStyle(element);
      if (style.display === "none" || style.visibility === "hidden") return false;
      const ownText = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join(" ");
      return pattern.test([ownText, element.getAttribute("aria-label") || "", element.getAttribute("title") || "", element.getAttribute("placeholder") || ""].join(" "));
    }).map(element => element.outerHTML.slice(0, 240));
  });
  assert(frenchLeaks.length === 0, `English UI must not expose French dynamic text: ${frenchLeaks.join(" | ")}`);
  await assertRulesHeaderGeometry("en");
  await page.locator("#discard-changes").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);

  // Use a real select interaction and a real save-button click. The visible
  // click path must issue one write, read it back and persist after reload.
  await page.locator("#settingsExperience").selectOption("advanced");
  state = await dockState();
  assert(state.dirty && !state.hidden && state.ariaHidden === "false", "A real change must show the save dock");
  assert(state.display !== "none" && state.visibility === "visible" && state.opacity === "1",
    "The save dock must be visibly rendered");
  assert(state.pointerEvents === "auto" && state.rect.bottom <= state.viewportHeight && state.rect.height > 0,
    "The save dock must remain inside the viewport and pointer-accessible");
  assert(!state.saveDisabled && !state.discardDisabled && state.saveHit,
    "Save and Cancel must be enabled and hit-testable");
  assert(state.saveAriaDisabled === "false" && state.discardAriaDisabled === "false" && state.saveCursor === "pointer",
    "Interactive semantics and cursor must match the enabled controls");
  const beforeSave = await meta();
  await page.locator("#save-all-floating").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);
  const afterSave = await meta();
  assert(afterSave.setAttempts - beforeSave.setAttempts === 1, "One click must invoke one save handler");
  assert(afterSave.writes - beforeSave.writes === 1, "One click must produce exactly one successful write");
  assert(afterSave.gets - beforeSave.gets >= 1, "Save must read the persisted configuration back");
  const savedFeedback = await page.evaluate(() => ({
    toast: document.querySelector("#status-message").textContent,
    local: [...document.querySelectorAll(".control-feedback[data-active='true']")].map(item => item.textContent),
    pointer: globalThis.__mailperchPointerEvents
  }));
  assert(savedFeedback.toast === "Settings saved.", "Save must show a truthful localized success notification");
  assert(savedFeedback.pointer.pointerdown > 0 && savedFeedback.pointer.pointerup > 0 && savedFeedback.pointer.click > 0,
    "The test must exercise pointerdown, pointerup and click events");

  await page.reload();
  await waitReady();
  assert(await page.locator("#settingsExperience").inputValue() === "advanced",
    "The saved setting must survive page reconstruction");
  assert((await dockState()).hidden, "Reloaded persisted settings must start clean");
  const advancedSummaries = page.locator("details.advanced-group > summary");
  for (let index = 0; index < await advancedSummaries.count(); index += 1) {
    const summary = advancedSummaries.nth(index);
    if (!await summary.evaluate(node => node.parentElement.open)) await summary.click();
  }

  const mutate = async (locator, control) => {
    const tag = await locator.evaluate(node => node.tagName);
    const type = await locator.getAttribute("type") || "";
    if (type === "checkbox") {
      const checked = await locator.isChecked();
      await locator.setChecked(!checked);
      return () => locator.setChecked(checked);
    }
    if (type === "color") {
      const original = await locator.inputValue();
      const changed = original.toLowerCase() === "#123456" ? "#654321" : "#123456";
      await locator.fill(changed);
      return () => locator.fill(original);
    }
    if (tag === "SELECT") {
      const original = await locator.inputValue();
      const alternative = await locator.evaluate((node, current) =>
        [...node.options].find(option => !option.disabled && option.value !== current)?.value ?? null, original);
      assert(alternative !== null, `Select ${control.id} needs an alternative test option`);
      await locator.selectOption(alternative);
      return () => locator.selectOption(original);
    }
    if (type === "number") {
      const original = await locator.inputValue();
      const bounds = await locator.evaluate(node => ({min: Number(node.min), max: Number(node.max)}));
      const numeric = Number(original);
      const changed = numeric < bounds.max ? numeric + 1 : numeric - 1;
      await locator.fill(String(changed));
      return () => locator.fill(original);
    }
    const original = await locator.inputValue();
    await locator.fill(`${original}${original ? "\n" : ""}valeur-synthétique`);
    return () => locator.fill(original);
  };

  // Every configurable, dirty-participating DOM control is changed one at a
  // time using Playwright's actual form interactions. Returning manually to
  // the persisted value must hide the dock without writing.
  const controls = await page.evaluate(() => [...document.querySelectorAll("#settings-form [data-setting-key][data-setting-dirty='true']")]
    .map((control, index) => ({id: control.id, index, key: control.dataset.settingKey}))
    .sort((left, right) => Number(left.key === "settingsExperience") - Number(right.key === "settingsExperience")));
  const writesBeforeMatrix = (await meta()).writes;
  for (const control of controls) {
    const locator = control.id
      ? page.locator(`#${control.id}`).first()
      : page.locator("#settings-form [data-setting-key][data-setting-dirty='true']").nth(control.index);
    const restore = await mutate(locator, control);
    assert(!(await dockState()).hidden, `Changing ${control.key} must show the save dock`);
    await restore();
    await page.waitForFunction(() => document.querySelector("#save-dock").hidden);
  }
  assert((await meta()).writes === writesBeforeMatrix,
    "Manual return to every persisted value must not write");

  // Combined sections and generated entities are restored by a real Cancel
  // click without calling setConfiguration.
  await page.locator("#showSearch").uncheck();
  await page.locator("#enableAutomaticRules").check();
  await page.locator("#backupRetention").fill("12");
  await page.locator("#add-template").click();
  const templatesBeforeCancel = await page.locator("#templates-list .template-row").count();
  assert(templatesBeforeCancel > 0 && !(await dockState()).hidden,
    "Combined and dynamic edits must share the dirty state");
  const beforeCancel = await meta();
  await page.locator("#discard-changes").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);
  const afterCancel = await meta();
  assert(afterCancel.writes === beforeCancel.writes && afterCancel.setAttempts === beforeCancel.setAttempts,
    "Cancel must not write");
  assert(await page.locator("#showSearch").isChecked(), "Cancel must restore static controls");
  assert(await page.locator("#templates-list .template-row").count() === 0,
    "Cancel must restore generated components");

  // A failed write keeps the draft and dock, re-enables both actions and does
  // not display a success message.
  await setMeta({failSave: true});
  await page.locator("#showSearch").uncheck();
  const beforeFailure = await meta();
  await page.locator("#save-all-floating").click();
  await page.waitForFunction(() => document.querySelector("#status-message").textContent === "Unable to save settings (Error)");
  state = await dockState();
  const afterFailure = await meta();
  assert(afterFailure.setAttempts - beforeFailure.setAttempts === 1 && afterFailure.writes === beforeFailure.writes,
    "A failed save must be attempted once and must not count as a write");
  assert(state.dirty && !state.hidden && !state.saveDisabled && !state.discardDisabled,
    "A failed save must keep an actionable draft");
  assert(!(await page.locator("#status-message").textContent()).includes("Settings saved"),
    "A failed save must never report success");
  await setMeta({failSave: false});
  await page.locator("#discard-changes").click();
  await page.waitForFunction(() => document.querySelector("#save-dock").hidden);

  // Partial, explicit-false, older and invalid configurations are rendered by
  // the production normalizer. No test-side defaults are supplied.
  await setPersisted({settings: {schemaVersion: 5, showSearch: false}, groups: [], rules: [], cases: [], templates: []});
  await page.reload();
  await waitReady();
  assert(!(await page.locator("#showSearch").isChecked()), "An explicit false from an older version must be preserved");
  assert(await page.locator("#showQuickActions").isChecked(), "A missing key must receive its recommendation");
  await setPersisted({settings: {showSearch: "false", pinMode: "invalid"}, groups: [], rules: [], cases: [], templates: []});
  await page.reload();
  await waitReady();
  assert(await page.locator("#showSearch").isChecked(), "An invalid boolean must fall back to the recommendation");
  assert(await page.locator("#pinMode").inputValue() === "independent", "An invalid enum must be normalized");

  // The actual page must leave the loader after an API promise never settles,
  // then allow a user-driven retry without reconstructing the document.
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("configuration-never"));
  await page.reload();
  await waitStartupError();
  assert(await page.locator("#settings-error-diagnostic").textContent() === "options:init:timeout:configuration",
    "A non-settling configuration promise must produce a non-sensitive timeout diagnostic");

  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normal"));
  await page.locator("#retry-settings-load").click();
  await waitReady();
  assert(await page.locator("#settings-error").isHidden(), "Retry must return the same document to the ready state");

  // The namespace can be absent, delayed or immediately available. Absence is
  // terminal and retryable; a delayed Experiment registration must still reach
  // the same complete startup trace.
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("api-absent"));
  await page.reload();
  await waitStartupError();
  assert((await startupState()).diagnostic === "options:init:timeout:api-namespace",
    "A missing Experiment namespace must end with a bounded diagnostic");
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normal"));
  await page.locator("#retry-settings-load").click();
  await waitReady();

  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("api-delayed"));
  await page.reload();
  await waitReady();
  assert((await startupState()).trace.includes("api:namespace-present"),
    "A delayed Experiment namespace must be observed before configuration");

  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("configuration-reject"));
  await page.reload();
  await waitStartupError();
  assert((await startupState()).diagnostic === "options:init:error:Error",
    "A rejected configuration request must become a visible error");
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normal"));
  await page.locator("#retry-settings-load").click();
  await waitReady();

  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normalization-throw"));
  await page.reload();
  await waitStartupError();
  assert((await startupState()).diagnostic === "options:init:error:TypeError",
    "A normalization exception must become a visible error");
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normal"));
  await page.locator("#retry-settings-load").click();
  await waitReady();

  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("calendar-never"));
  await page.reload();
  await waitReady();
  assert(!(await page.locator("#settings-loading").isVisible()),
    "A non-settling optional calendar request must not hold the primary form");
  await page.evaluate(() => globalThis.__mailperchSetInitializationMode("normal"));

  // Bootstrap failures are tested against the production HTML and bootstrap.
  // Only the requested dependency response is fault-injected.
  const missingMain = route => route.fulfill({status: 404, contentType: "text/plain", body: "missing"});
  await page.route("**/options.js", missingMain);
  await page.goto(`${optionsUrl}?startup=main-absent`);
  await waitStartupError();
  let bootFailure = await startupState();
  assert(bootFailure.failureStage === "main-load" && bootFailure.trace.includes("bootstrap:loaded") &&
    !bootFailure.trace.includes("main:evaluated"),
  "A missing main module must remain diagnosable from the standalone bootstrap");
  await page.unroute("**/options.js", missingMain);
  await page.locator("#retry-settings-load").click();
  await waitReady();

  const rejectedImport = route => route.abort("failed");
  await page.route("**/options.js", rejectedImport);
  await page.goto(`${optionsUrl}?startup=import-rejected`);
  await waitStartupError();
  bootFailure = await startupState();
  assert(bootFailure.failureStage === "main-load" && bootFailure.diagnostic.startsWith("options:startup:main-load:"),
    "A rejected dynamic import must show a terminal module diagnostic");
  await page.unroute("**/options.js", rejectedImport);

  const throwingMain = route => route.fulfill({
    status: 200,
    contentType: "application/javascript",
    body: "throw new TypeError('synthetic top-level failure');"
  });
  await page.route("**/options.js", throwingMain);
  await page.goto(`${optionsUrl}?startup=top-level-exception`);
  await waitStartupError();
  bootFailure = await startupState();
  assert(bootFailure.failureStage === "main-load" && bootFailure.diagnostic.endsWith(":TypeError"),
    "A top-level module exception must show its expurgated error type");
  await page.unroute("**/options.js", throwingMain);

  const missingSettings = route => route.abort("failed");
  await page.route("**/settings.js", missingSettings);
  await page.goto(`${optionsUrl}?startup=settings-absent`);
  await waitStartupError();
  bootFailure = await startupState();
  assert(bootFailure.failureStage === "settings-load" && bootFailure.trace.includes("settings:requested") &&
    !bootFailure.trace.includes("main:requested"),
  "A missing settings registry must fail before the main module is requested");
  await page.unroute("**/settings.js", missingSettings);
  await page.locator("#retry-settings-load").click();
  await waitReady();

  return {
    controlsExercised: controls.length,
    finalMeta: await meta(),
    startupStages: (await startupState()).trace.length,
    responsiveOverflow,
    initialRecommended: {
      showSearch: initial.showSearch,
      showQuickActions: initial.showQuickActions,
      enableGlobalDashboard: initial.enableGlobalDashboard
    }
  };
}

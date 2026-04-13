const TARGET_SELECTOR = "#blocking-modal";
let removalQueued = false;

function deleteBlockingModal() {
  const elements = document.querySelectorAll(TARGET_SELECTOR);

  for (const element of elements) {
    element.remove();
  }
}

function scheduleDeleteBlockingModal() {
  if (removalQueued) {
    return;
  }

  removalQueued = true;
  requestAnimationFrame(() => {
    removalQueued = false;
    deleteBlockingModal();
  });
}

function wireSpaNavigationHooks() {
  if (window.__blockingModalNavHooksInstalled) {
    return;
  }

  window.__blockingModalNavHooksInstalled = true;

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function (...args) {
    const result = originalPushState.apply(this, args);
    window.dispatchEvent(new Event("locationchange"));
    return result;
  };

  history.replaceState = function (...args) {
    const result = originalReplaceState.apply(this, args);
    window.dispatchEvent(new Event("locationchange"));
    return result;
  };

  window.addEventListener("popstate", scheduleDeleteBlockingModal, true);
  window.addEventListener("hashchange", scheduleDeleteBlockingModal, true);
  window.addEventListener("locationchange", scheduleDeleteBlockingModal, true);
}

deleteBlockingModal();
wireSpaNavigationHooks();

const observer = new MutationObserver(scheduleDeleteBlockingModal);
observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
});

// Fallback for late async injections that do not produce useful mutation records.
setInterval(deleteBlockingModal, 1000);


import { BOOT_STORAGE_KEY } from "@/data/system";

/**
 * localStorage access for the boot sequence. Both helpers swallow storage
 * errors (private mode, quota, disabled storage) so the page is never blocked.
 */

/** True once the intro has played or been skipped in this browser. */
export function hasBooted(): boolean {
  try {
    return window.localStorage.getItem(BOOT_STORAGE_KEY) !== null;
  } catch {
    // Cannot tell: treat as booted so the overlay never blocks the page.
    return true;
  }
}

export function markBooted() {
  try {
    window.localStorage.setItem(BOOT_STORAGE_KEY, "1");
  } catch {
    // Storage unavailable: the intro simply plays again next visit.
  }
}

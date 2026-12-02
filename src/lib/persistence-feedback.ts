import {
  getActiveStorageFailures,
  getStorageFailureMessage,
  STORAGE_WARNING_TOAST_ID,
} from "@/lib/safe-storage";

import { sileo } from "sileo";

export function notifyPersistedMutation(
  message: string,
  variant: "success" | "info" = "success",
): void {
  const failures = getActiveStorageFailures();

  if (failures.length > 0) {
    sileo.error({
      id: STORAGE_WARNING_TOAST_ID,
      title: getStorageFailureMessage(failures),
      duration: 3000,
    });

    return;
  }

  if (variant === "info") {
    sileo.info({
      title: message,
      duration: 3000,
    });
  } else {
    sileo.success({
      title: message,
      duration: 3000,
    });
  }
}

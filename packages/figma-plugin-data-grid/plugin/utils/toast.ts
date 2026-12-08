/**
 * Shows a Figma notification / toast.
 */
export function showToast(message: string | Error) {
  const msg = typeof message === "string" ? message : message.message;

  figma.notify(msg, {
    timeout: 6_000,
    error: message instanceof Error,
  });
}

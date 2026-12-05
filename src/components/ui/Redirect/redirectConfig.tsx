export interface RedirectConfig {
  param: string;
  value: string | number;
  type: "bug-report" | "text-redirect";
  title: string;
  message: string;
  yesButtonText?: string;
  noButtonText?: string;
  yesRedirect?: string;
  textBeforeLoader?: string;
}

// Define all redirect configurations here
export const REDIRECT_CONFIGS: RedirectConfig[] = [
  {
    param: "vaultOps",
    value: "1",
    type: "bug-report",
    title: "vaultOps",
    message:
      "Hello there, are you here to report a bug or suggest a feature for vaultOps?",
    yesButtonText: "Yes",
    noButtonText: "No (stay here)",
    yesRedirect:
      "https://github.com/infpdev/gtao-heist-toolkit/issues/new/choose",
  },
  {
    param: "vaultOps",
    value: "2",
    type: "text-redirect",
    title: "vaultOps",
    message: "Redirecting to vaultOps → update page",
    yesRedirect:
      "https://github.com/infpdev/gtao-heist-toolkit/blob/main/HOW-TO-UPDATE.md",
  },
  {
    param: "vaultOps",
    value: "3",
    type: "text-redirect",
    title: "vaultOps",
    message: "Redirecting to vaultOps → standalone update page",
    yesRedirect:
      "https://github.com/infpdev/gtao-heist-toolkit/blob/main/lib/standalone%20scripts/HOW-TO-UPDATE-STANDALONE.md",
  },
  {
    param: "vaultOps",
    value: "4",
    type: "text-redirect",
    title: "vaultOps",
    message: "Redirecting to vaultOps → NoSave tutorials",
    yesRedirect:
      "https://github.com/infpdev/gtao-heist-toolkit#nosave-tutorials",
  },
  {
    param: "vaultOps",
    value: "5",
    type: "text-redirect",
    title: "vaultOps",
    message: "Redirecting to vaultOps → Discord Rich Presence tutorial",
    yesRedirect:
      "https://github.com/infpdev/gtao-heist-toolkit/releases/tag/v4.69.69",
  },
  {
    param: "wingman",
    value: "1",
    type: "text-redirect",
    title: "wingman",
    message: "Redirecting to wingman → suggestion / bug report page",
    yesRedirect: "https://github.com/infpdev/wardogs-wingman/issues/new/choose",
  },
];

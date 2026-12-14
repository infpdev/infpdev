export interface VirusTotalConfig {
  project: string;
  repository: string;
  executable: string;
}

export const VIRUSTOTAL_CONFIGS: VirusTotalConfig[] = [
  {
    project: "vaultOps",
    repository: "https://github.com/infpdev/gtao-heist-toolkit",
    executable: "vaultOps-Setup.exe",
  },
  {
    project: "wingman",
    repository: "https://github.com/infpdev/wardogs-wingman",
    executable: "Wingman-Setup.exe",
  },
  {
    project: "hellafast",
    repository: "https://github.com/infpdev/HellaFast",
    executable: "HellaFast.zip",
  },
];

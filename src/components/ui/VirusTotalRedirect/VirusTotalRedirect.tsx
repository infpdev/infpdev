import { useEffect } from "react";
import { VIRUSTOTAL_CONFIGS } from "./virusTotalConfig";

const VIRUSTOTAL_PARAM = "vt";

interface GithubReleaseAsset {
  name: string;
  digest?: string | null;
}

interface GithubRelease {
  assets?: GithubReleaseAsset[];
}

const VirusTotalRedirect = () => {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const config = VIRUSTOTAL_CONFIGS.find(
      (item) => params.get(VIRUSTOTAL_PARAM) === item.project,
    );

    if (!config) return;

    const controller = new AbortController();

    const resolveAndRedirect = async () => {
      try {
        const repositoryUrl = new URL(config.repository);
        const [owner, repository] = repositoryUrl.pathname
          .split("/")
          .filter(Boolean);

        if (
          repositoryUrl.hostname !== "github.com" ||
          !owner ||
          !repository
        ) {
          throw new Error(`Invalid GitHub repository URL: ${config.repository}`);
        }

        const response = await fetch(
          `https://api.github.com/repos/${owner}/${repository}/releases/latest`,
          {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          },
        );

        if (!response.ok) {
          throw new Error(
            `GitHub release request failed with status ${response.status}`,
          );
        }

        const release = (await response.json()) as GithubRelease;
        const asset = release.assets?.find(
          (item) => item.name === config.executable,
        );
        const sha256 = asset?.digest?.match(/^sha256:([a-f\d]{64})$/i)?.[1];

        if (!sha256) {
          throw new Error(
            `No SHA-256 digest found for ${config.executable} in the latest release`,
          );
        }

        window.location.replace(
          `https://www.virustotal.com/gui/file/${sha256}`,
        );
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("VirusTotal redirect failed:", error);
        }
      }
    };

    void resolveAndRedirect();

    return () => controller.abort();
  }, []);

  return null;
};

export default VirusTotalRedirect;

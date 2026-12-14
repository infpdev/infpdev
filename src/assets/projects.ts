import wybmv from "@/assets/wybmv.png";
import orbs from "@/assets/orbsh.png";
import { Project } from "@/components/Projects";

export const projects: Project[] = [
  {
    title: "vaultOps",
    description:
      "a toolkit for gtao heists - nosave, fingerprint solvers, ledge-grab, discord rich presence, etc",
    github: "https://github.com/infpdev/gtao-heist-toolkit",
    hasVideo: true,
    videoId: "j44mYY3tC10",
    githubRepoNameForDownloadCounter: "gtao-heist-toolkit",
  },
  {
    title: "hellafast",
    description:
      "automates fitgirl downloads and skips countdowns with direct link extraction for download managers",
    github: "https://github.com/infpdev/HellaFast",
    screenshot:
      "https://i.vimeocdn.com/video/2237050173-9315e285ad468aeb0c8ce401ebbd621259af15879db03d6c067aebae58712e7d-d_1280x720.jpg",
    href: "https://vimeo.com/1255055710?share=copy&fl=sv&fe=ci",
    hasVideo: false,
    githubRepoNameForDownloadCounter: "HellaFast",
  },
  {
    title: "will you be my valentine?",
    description: "a page to ask someone out\nsimple, quiet, and a little cute",
    github: "https://github.com/infpdev/wybmv",
    screenshot: wybmv,
    href: "https://wybmv-hehe.netlify.app/",
    hasVideo: false,
  },
  {
    title: "bingeboo",
    description: "a tiny remote for netflix\nmade for long-distance nights",
    videoId: "SD39LjpOwfA",
    github: "https://github.com/infpdev/bingeboo",
    hasVideo: true,
  },
  {
    title: "orbshacker",
    description:
      "a tool that fakes games to finish discord quests to save your time and sanity",
    screenshot: orbs,
    github: "https://github.com/pannenkoekissus/orbshacker",
    contributor: true,
    hasVideo: false,
  },
];

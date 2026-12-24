import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import fs from "fs";
import path from "path";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "UNANI",
  // tagline: "Dinosaurs are cool",
  // favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://unani0528.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "Unani0528", // Usually your GitHub org/user name.
  projectName: "unani0528.github.io", // Usually your repo name.
  trailingSlash: false,

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: false,
        /*
        {
          sidebarPath: "./sidebars.ts",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
        },
        */
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/Unani0528/unani0528.github.io/tree/edit(web)",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
          blogSidebarTitle: "Posts", // 선택: 기본값 'Recent posts'에서 제목 변경
          blogSidebarCount: "ALL", // 블로그 사이드바에 모든 글 표시
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    toc: {
      maxHeadingLevel: 4,
    },
    // Replace with your project's social card
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Unani Notes",
      /*
      logo: {
        alt: "Unani's Notes",
        src: "img/logo.svg",
      },
      */
      items: [
        { to: "/blog", label: "\'Blog\'", position: "left" },
        { to: "/project", label: "\'Projects\'", position: "left" },
        {
          to: "/paper_and_standard",
          label: "\'Paper & Standard\'",
          position: "left",
        },
        {
          href: "https://www.github.com/unani0528",
          label: "GitHub",
          position: "right",
        },
        {
          href: "https://linkedin.com/in/unani0528/",
          label: "LinkedIn",
          position: "right",
        },
        {
          href: "mailto:ok0528ok0@gmail.com",
          label: "Email",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Career & Me",
          items: [
            /*
            {
              label: "Portfolio",
              to: "/portfolio",
            },
            {
              // 이력서?
              label: "Resume / CV",
              to: "/resume",
            },
            */
            {
              label: "Projects",
              to: "/project", // Career 또는 Blog 카테고리 중 적절한 위치로 배치
            },
          ],
        },
        {
          title: "Blog & Content",
          items: [
            {
              label: "Tech Notes",
              to: "/blog",
            },
            {
              label: "Paper Review",
              to: "/paper_and_standard",
            },
            {
              label: "Tags & Topics",
              to: "/blog/tags", // 작성 글이 쌓일 때 주제별로 찾아보기 용이
            },
            /*
            {
              label: "RSS Feed",
              href: "/rss.xml", // 기술 블로그 필수 요소 (구독용)
            },
            */
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/unani0528",
            },
            {
              label: "LinkedIn",
              href: "https://linkedin.com/in/unani0528/", // http -> https 수정
            },
            {
              label: "Email",
              href: "mailto:ok0528ok0@gmail.com",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],

  customFields: {
    aboutMe: {
      avatarUrl: "path",
      name: "Jeong YunHwan",
      bio: "- 시스템 프로그래밍, 최적화, 그리고 보안 분야에 깊은 관심을 갖고, 좋은 아키텍처와 설계 구조를 고민하며 공부하고 있습니다. \n- 주로 Docker와 터미널(LazyVim) 환경에서 개발을 합니다. \n- 오픈소스 보안 진단 로직(SCA)을 설계, 개발하고 이를 기반으로 동작하는 LLM 기반으로 동작하는 보안 진단 에이전트 관련 프로젝트를 구축해 왔으며, 앞으로는 저수준 시스템 프로그래밍과 성능 최적화 영역까지 경험을 넓혀가고자 합니다.",
      location: "Seoul",
      workAt: "HCI Lab",
      interest: ["시스템 최적화", "시스템 프로그래밍", "시스템 보안", "AI", "Cloud", "Network"],
      email: "ok0528ok0@gmail.com",
      githubId: "unani0528",
      linkedinId: "unani0528",
      // 언어 및 기술
      skills: [
        { category: "Frontend", items: ["React", "TypeScript"] },
        { category: "Backend", items: ["Rust", "Python", "C++", "Java"] },
        { category: "Cloud", items: ["Kubernetes", "AWS", "Naver Cloud"] },
        {
          category: "Tools",
          items: ["Docker", "Neovim", "Lazyvim", "Lazygit"],
        },
        { category: "OA", items: ["한글", "Word", "PowerPoint", "Execel"] },
      ],
      awards: [
        // 2026
        {
          id: "2026년도 한국산업정보학회 춘계학술대회",
          title: "우수논문상",
          competition: "2026년도 한국산업정보학회 춘계학술대회",
          host: "한국산업정보학회",
          date: "2026-05-29",
          description: "AI Agent의 투명성 기반 보안 분석 아키텍처",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["AI", "Agent", "Security Agent", "SCA", "Vulnerability", "OSS", "ODOC Agent"],
        },

        // 2025
        {
          id: "2025년도 카카오·한국정보과학회 AI 에이전트 경진대회",
          title: "장려상",
          competition: "카카오X한국정보과학회 AI 에이전트 경진대회",
          host: "카카오, 한국산업정보학회",
          date: "2025-12-17",
          description: "오픈소스 프로젝트 분석, 온보딩 Agent를 개발.",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["AI", "Multi-Agent", "Orchestration", "Onboarding", "Security", "SCA"],
        },
        {
          id: "2025년 오픈소스 개발자대회",
          title: "은상(3위)",
          competition: "2025년 오픈소스 개발자대회",
          host: "과학기술정보통신부 & 정보통신산업진흥원",
          date: "2025-12-05",
          description:
            "오픈소스 건강도, 보안 분석 및 오픈소스 생태계 활성화 플랫폼 개발. 한국오픈소스협회와 NIPA(정보통신산업진흥원)과의 협력.",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["Opensource", "OSS", "SCA"],
        },
        {
          id: "2025 AI·SW Agent 해커톤 경진대회",
          title: "최우수상",
          competition: "2025 AI·SW Agent 해커톤 경진대회",
          host: "경북대학교 소프트웨어교육원",
          date: "2025-11-25",
          description: "",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["AI", "Agent", "Hackathon", "Upstage AI", "LLM", "n8n"],
        },
        {
          id: "2025년도(사) 한국재활복지공학회 제19회 정기학술대회 학부생 논문경진대회",
          title: "우수상",
          competition: "2025 한국재활복지공학회 제19회 정기학술대회 학부생 논문경진대회",
          host: "한국재활복지공학회",
          date: "2025-10-31",
          description:
            "'컴퓨터기반 인지 재활의 생태학적 효용성이 떨어지는 문제를 해결하기 위해 VR 기반의 인지재활 개발으로 우수상을 수상.",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["HCI", "CBCR", "VRCR"],
        },

        // 2024
        {
          id: "2024 기업문제 해결형 아이디어 해커톤",
          title: "장려상",
          competition: "2024 기업문제 해결형 아이디어 해커톤",
          host: "DU 지역혁신 친환경배터리사업단",
          date: "2024-10-11",
          description: "기업문제 해결형 아이디어 해커톤에서 장려상 수상",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: [],
        },
        {
          id: "2024년도(사) 한국재활복지공학회 제18회 정기학술대회 학부생 논문경진대회",
          title: "우수상",
          competition: "2024 한국재활복지공학회 제18회 정기학술대회 학부생 논문경진대회",
          host: "한국재활복지공학회",
          date: "2024-11-1",
          description:
            "근전도(EMG) 신호를 반영한 '효과적인 직업훈련 향상을 위한 악력 반영 VR인터페이스기반 세차훈련 콘텐츠 개발'의 논문으로 우수상을 수상.",
          projectUrl: "",
          sourceUrl: "",
          liveUrl: "",
          tags: ["HCI", "EMG", "Hardware", "VR", "Unity"],
        },
      ],
    },
    // DB로 관리? 혹은 어떤식으로 보여줄지 고민
    projectShowcase: [{ projName: "" }],
    paper_and_standard_stats: getDeepDirectoryStats("paper_and_standard"),
  },

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "paper_and_standard",
        path: "paper_and_standard",
        routeBasePath: "paper_and_standard",
        sidebarPath: require.resolve("./src/sidebars/PaperAndStandard.ts"),
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "project",
        path: "project",
        routeBasePath: "project",
        sidebarPath: require.resolve("./sidebars.ts"),
      },
    ],
  ],
};

// 폴더수(카테고리) 포스트 수를 세는 함수
function getDeepDirectoryStats(targetDirPath: string) {
  let folderCount = 0;
  let totalPosts = 0;

  try {
    const resolvedDir = path.resolve(__dirname, targetDirPath);

    if (fs.existsSync(resolvedDir)) {
      // 1. 최상위 경로 바로 아래의 1단계 폴더 개수 카운팅
      const rootEntries = fs.readdirSync(resolvedDir, { withFileTypes: true });
      folderCount = rootEntries.filter((entry) => entry.isDirectory()).length;

      // 2. 깊이 제한 없이 모든 하위 폴더와 파일을 재귀적으로 순회하는 함수
      function traverseDirectory(currentDir: string) {
        const items = fs.readdirSync(currentDir, { withFileTypes: true });

        for (const item of items) {
          const fullPath = path.join(currentDir, item.name);

          if (item.isDirectory()) {
            // 하위 폴더를 만나면 깊이와 상관없이 다시 이 함수를 호출 (재귀)
            traverseDirectory(fullPath);
          } else if (item.isFile()) {
            // 파일 확장자가 .md 또는 .mdx인지 확인
            const ext = path.extname(item.name).toLowerCase();
            if (ext === ".md" || ext === ".mdx") {
              totalPosts++;
            }
          }
        }
      }

      // 탐색 시작
      traverseDirectory(resolvedDir);
    }
  } catch (e) {
    console.error(`Failed to read directory (${targetDirPath}):`, e);
  }

  return { folderCount, totalPosts };
}

export default config;

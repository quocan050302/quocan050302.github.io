import type { TechStack } from "../types/tech-stack"

const t = (
  title: string,
  href: string,
  category: string,
  key = title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
): TechStack => ({ key, title, href, categories: [category] })

export const TECH_STACK: TechStack[] = [
  t("JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "Languages"),
  t("TypeScript", "https://www.typescriptlang.org", "Languages"),

  t("React", "https://react.dev", "Frontend"),
  t("Next.js", "https://nextjs.org", "Frontend"),
  t("React Native", "https://reactnative.dev", "Frontend"),
  t("Vite", "https://vite.dev", "Frontend"),
  t("React Router", "https://reactrouter.com", "Frontend"),

  t("Redux Toolkit", "https://redux-toolkit.js.org", "State & data"),
  t("Redux-Saga", "https://redux-saga.js.org", "State & data"),
  t("TanStack Query", "https://tanstack.com/query", "State & data"),
  t("RTK Query", "https://redux-toolkit.js.org/rtk-query/overview", "State & data"),

  t("Ant Design", "https://ant.design", "UI & forms"),
  t("Material UI", "https://mui.com", "UI & forms"),
  t("Tailwind CSS", "https://tailwindcss.com", "UI & forms"),
  t("Sass", "https://sass-lang.com", "UI & forms"),
  t("Formik", "https://formik.org", "UI & forms"),
  t("Yup", "https://github.com/jquense/yup", "UI & forms"),

  t("jsPDF", "https://github.com/parallax/jsPDF", "Documents & export"),
  t("pdf-lib", "https://pdf-lib.js.org", "Documents & export"),
  t("XLSX", "https://sheetjs.com", "Documents & export"),
  t("DOCX", "https://docx.js.org", "Documents & export"),

  t("Node.js", "https://nodejs.org", "Backend & database"),
  t("Express.js", "https://expressjs.com", "Backend & database"),
  t("MongoDB", "https://www.mongodb.com", "Backend & database"),
  t("SQL Server", "https://www.microsoft.com/sql-server", "Backend & database"),

  t("Git", "https://git-scm.com", "Tools"),
  t("GitHub", "https://github.com", "Tools"),
  t("GitLab", "https://about.gitlab.com", "Tools"),
]

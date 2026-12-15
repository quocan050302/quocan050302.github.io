import {
  CV_URL,
  LICENSE,
  SOURCE_CODE_GITHUB_URL,
  TEMPLATE_URL,
} from "@/config/site"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export function SiteFooterCad() {
  return (
    <footer className="max-w-screen overflow-x-clip px-2 pb-24 sm:pb-0">
      <div className="mx-auto border-x border-x-line md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="font-medium">{USER.displayName}</span>
            <span className="text-muted-foreground">{USER.jobTitle}</span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Resume">
              <FooterLink href={CV_URL}>cv.pdf</FooterLink>
            </Field>
            <Field label="GitHub">
              <FooterLink href={SOCIAL.github.href}>
                {SOCIAL.github.handle}
              </FooterLink>
            </Field>
            <Field label="LinkedIn">
              <FooterLink href={SOCIAL.linkedin.href}>Profile</FooterLink>
            </Field>
            <Field label="Source">
              <FooterLink href={SOURCE_CODE_GITHUB_URL}>Repository</FooterLink>
            </Field>
          </dl>

          <p className="screen-line-top px-4 py-3 text-xs text-muted-foreground">
            Built on the{" "}
            <a className="link" href={TEMPLATE_URL} target="_blank" rel="noopener">
              chanhdai.com
            </a>{" "}
            open-source template ({LICENSE.name}).
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http")
  return (
    <a
      className="link"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-background px-4 py-2 text-xs">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="truncate text-sm">{children}</dd>
    </div>
  )
}

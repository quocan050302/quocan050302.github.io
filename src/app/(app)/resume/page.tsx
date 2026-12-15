import type { Metadata } from "next"

import { CV_URL } from "@/config/site"
import { Button } from "@/components/ui/button"
import { Panel, PanelContent } from "@/features/portfolio/components/panel"

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume/" },
}

export default function ResumePage() {
  return (
    <div className="mx-auto md:max-w-3xl">
      <Panel>
        <PanelContent className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-medium tracking-tight">Resume</h1>
          <div className="flex gap-2">
            <Button
              variant="eink"
              size="sm"
              nativeButton={false}
              render={<a href={CV_URL}>Open PDF</a>}
            />
            <Button
              variant="eink"
              size="sm"
              nativeButton={false}
              render={
                <a href={CV_URL} download="Nguyen-Quoc-An-Resume.pdf">
                  Download
                </a>
              }
            />
          </div>
        </PanelContent>
      </Panel>

      <div className="border-x border-x-line">
        <object
          data={CV_URL}
          type="application/pdf"
          aria-label="Nguyen Quoc An resume (PDF)"
          className="block h-[80svh] w-full max-md:hidden"
        >
          <p className="p-4 text-sm text-muted-foreground">
            Your browser cannot display the PDF inline.{" "}
            <a className="link" href={CV_URL}>
              Open the resume PDF
            </a>
            .
          </p>
        </object>
        <p className="p-4 text-sm text-muted-foreground md:hidden">
          Inline PDF preview is not reliable on mobile browsers. Use{" "}
          <a className="link" href={CV_URL}>
            Open PDF
          </a>{" "}
          above to view the resume.
        </p>
      </div>
    </div>
  )
}

import { addQueryParams } from "@/utils/url"

import { CV_URL, UTM_PARAMS } from "@/config/site"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Panel, PanelContent } from "@/features/portfolio/components/panel"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

export function SocialLinks() {
  return (
    <Panel className="screen-line-bottom-none screen-line-top-none">
      <h2 className="sr-only">Resume and social links</h2>

      <PanelContent className="flex flex-wrap items-center gap-2">
        <Button
          variant="eink"
          size="sm"
          nativeButton={false}
          render={<a href={CV_URL}>View CV</a>}
        />
        <Button
          variant="eink"
          size="sm"
          nativeButton={false}
          render={
            <a href={CV_URL} download="Nguyen-Quoc-An-Resume.pdf">
              Download CV
            </a>
          }
        />

        <ul className="flex flex-wrap gap-2 sm:ml-auto">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.name}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      className="[&_svg:not([class*='size-'])]:size-4.5"
                      variant="eink"
                      size="icon-sm"
                      nativeButton={false}
                      render={
                        <a
                          href={addQueryParams(item.href, UTM_PARAMS)}
                          target="_blank"
                          rel="noopener"
                        >
                          {SOCIAL_ICONS[item.name]}
                          <span className="sr-only">{item.title}</span>
                        </a>
                      }
                    />
                  }
                />
                <TooltipContent>
                  {item.title} ({item.handle})
                </TooltipContent>
              </Tooltip>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  )
}

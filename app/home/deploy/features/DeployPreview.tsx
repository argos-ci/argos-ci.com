import { GlobeIcon, LockKeyholeIcon } from "lucide-react";

import { ArgosEmblem } from "@/components/ArgosEmblem";
import { BrowserCard } from "@/components/BrowserCard";
import { ProductShot } from "@/components/ProductShot";

/**
 * The same build at two addresses: the pull request's preview asks for an
 * Argos login, production is open to everyone.
 */
export function DeployPreview() {
  return (
    <div className="relative grid w-full max-w-3xl animate-slide-up-fade items-center px-5 animate-duration-500 fill-mode-both motion-reduce:animate-fade-in sm:grid-cols-[1fr_1fr]">
      <BrowserCard
        url="storybook-product-image-acme.argos-ci.live"
        icon={<LockKeyholeIcon className="text-(--teal-11)" />}
        className="max-sm:mr-8 max-sm:-mb-20 sm:-mr-8 sm:mb-16"
      >
        <div className="relative">
          <ProductShot state="fixed" className="w-full opacity-50 blur-[3px]" />
          <div className="absolute inset-0 flex items-start justify-center pt-[9%] sm:items-center sm:pt-0">
            <div className="flex flex-col items-center gap-2 rounded-xl border-[0.5px] bg-app px-5 py-4 text-center shadow-lg/10">
              <ArgosEmblem className="size-6 text-(--primary-9)" />
              <span className="text-xs font-medium">Sign in to view</span>
              <span className="text-xxs text-low">
                This preview is private to your team
              </span>
            </div>
          </div>
        </div>
      </BrowserCard>
      <BrowserCard
        url="snkr.shop"
        icon={<GlobeIcon className="text-(--success-11)" />}
        className="relative max-sm:ml-8 sm:mt-16"
      >
        <ProductShot state="fixed" />
      </BrowserCard>
    </div>
  );
}

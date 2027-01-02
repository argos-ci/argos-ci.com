"use client";

import clsx from "clsx";
import { GlobeIcon, LockKeyholeIcon, LockKeyholeOpenIcon } from "lucide-react";
import { useState } from "react";

import { ArgosEmblem } from "@/components/ArgosEmblem";
import { BrowserCard } from "@/components/BrowserCard";
import { ProductShot } from "@/components/ProductShot";

/**
 * The same build at two addresses: the pull request's preview asks for an
 * Argos login, production is open to everyone. Signing in shows the preview.
 */
export function DeployPreview() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  return (
    <div className="relative grid w-full max-w-180 animate-slide-up-fade items-center animate-duration-500 fill-mode-both motion-reduce:animate-fade-in sm:grid-cols-[1fr_1fr]">
      <BrowserCard
        url="storybook-product-image-acme.argos-ci.live"
        icon={
          isSignedIn ? (
            <LockKeyholeOpenIcon className="text-(--teal-11)" />
          ) : (
            <LockKeyholeIcon className="text-(--teal-11)" />
          )
        }
        className={clsx(
          "max-sm:mr-8 max-sm:-mb-14 sm:-mr-4 sm:mb-12",
          // In front, once there is something to see.
          isSignedIn && "z-10",
        )}
      >
        <button
          type="button"
          aria-label={isSignedIn ? "Sign out of the preview" : "Sign in"}
          onClick={() => setIsSignedIn(!isSignedIn)}
          className="group relative block w-full cursor-pointer text-left"
        >
          <ProductShot
            state="fixed"
            className={clsx(
              "w-full transition-[filter,opacity] duration-500",
              isSignedIn ? null : "opacity-50 blur-[3px]",
            )}
          />
          <span
            className={clsx(
              "absolute inset-0 flex items-start justify-center pt-[9%] transition duration-300 sm:items-center sm:pt-0",
              isSignedIn && "scale-95 opacity-0",
            )}
          >
            <span className="flex flex-col items-center gap-1.5 rounded-xl border-[0.5px] bg-app px-5 py-4 text-center shadow-lg/10">
              <ArgosEmblem className="size-6 text-(--primary-9)" />
              <span className="text-xs font-medium">
                This preview is private to your team
              </span>
              <span className="mt-1.5 rounded-md bg-(--primary-9) px-3 py-1 text-xs font-medium text-white transition group-hover:bg-(--primary-10) group-active:scale-95">
                Sign in to view
              </span>
            </span>
          </span>
        </button>
      </BrowserCard>
      <BrowserCard
        url="snkr.shop"
        icon={<GlobeIcon className="text-(--success-11)" />}
        className="relative max-sm:ml-8 sm:mt-12 sm:-ml-4"
      >
        <ProductShot state="fixed" />
      </BrowserCard>
    </div>
  );
}

import { Tooltip as TooltipPopup, TooltipAnchor, useTooltipStore } from "@ariakit/react";
import type { ReactElement, ReactNode } from "react";

type TooltipProps = {
  trigger: ReactElement;
  children: ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  showOnClick?: boolean;
};

export function Tooltip({
  trigger,
  children,
  placement = "top",
  showOnClick = false,
}: TooltipProps) {
  const store = useTooltipStore({ placement, type: "description" });

  return (
    <>
      <TooltipAnchor
        store={store}
        render={trigger}
        onClick={
          showOnClick
            ? (event) => {
                store.setAnchorElement(event.currentTarget);
                store.show();
              }
            : undefined
        }
      />
      <TooltipPopup
        store={store}
        portal
        className="z-30 max-w-[calc(100vw-2rem)] rounded-md bg-forest-deep px-3 py-2 text-sm text-cream shadow-md"
      >
        {children}
      </TooltipPopup>
    </>
  );
}

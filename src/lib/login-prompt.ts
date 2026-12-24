import { toast } from "sonner";
import { loginPath } from "@/lib/redirect";

// For visitors who press a button that needs an account: a message with a Log in button.
// After login the visitor comes back to the page they were on.
export function promptLogin(router: { push: (href: string) => void }, message = "Log in to save films") {
  toast(message, {
    action: {
      label: "Log in",
      onClick: () => {
        const here = window.location.pathname + window.location.search;
        router.push(here === "/" ? loginPath() : loginPath(here));
      },
    },
  });
}

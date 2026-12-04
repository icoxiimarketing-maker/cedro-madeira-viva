import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

// Google Tag Manager fires the WhatsApp click trigger on the js-whatsapp class,
// so every link that opens the conversation must carry it.
describe("WhatsApp click tracking", () => {
  it("marks every WhatsApp link with the js-whatsapp class and data-gtm", () => {
    const Page = Route.options.component as unknown as ComponentType;
    const { container } = render(<Page />);

    const links = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me"]'),
    );

    expect(links.length).toBeGreaterThanOrEqual(6);
    for (const link of links) {
      expect(link.classList.contains("js-whatsapp")).toBe(true);
      expect(link.getAttribute("data-gtm")).toBe("whatsapp");
    }
  });
});

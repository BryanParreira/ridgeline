"use client";

import { useEffect } from "react";

type ModelContext = {
  registerTool?: (tool: {
    name: string;
    description: string;
    inputSchema: object;
    execute: (args: Record<string, unknown>) => Promise<{ content: { type: "text"; text: string }[] }>;
  }) => unknown;
};

// WebMCP: lets in-browser AI agents request a free roof inspection on a visitor's behalf.
// Posts to the same /api/quote endpoint as the on-page forms (honeypot and validation apply).
export default function WebMcp() {
  useEffect(() => {
    const mc = (navigator as unknown as { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    try {
      mc.registerTool({
        name: "request_free_roof_inspection",
        description:
          "Request a free roof inspection and written quote from RidgeLine Roofing (Austin, MN; serves southern Minnesota and north Iowa). The business calls the customer back. Only call this after the user has given their name, phone number and city.",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Customer's full name" },
            phone: { type: "string", description: "Best callback phone number" },
            city: { type: "string", description: "City where the roof is located" },
            email: { type: "string", description: "Optional email address" },
            service: { type: "string", enum: ["inspection", "repair", "replacement", "storm", "commercial"], description: "Type of help needed" },
            notes: { type: "string", description: "Optional details such as roof age, damage or insurance claim" },
          },
          required: ["name", "phone", "city"],
        },
        async execute(args) {
          const res = await fetch("/api/quote", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ service: "inspection", timing: "Requested via AI agent", ...args, notes: `[Sent via AI agent] ${args.notes ?? ""}` }),
          });
          const text = res.ok
            ? "Request sent. RidgeLine Roofing will call to schedule the free inspection. For storm emergencies call (507) 440-8756."
            : "The request could not be sent. Ask the customer to call (507) 440-8756.";
          return { content: [{ type: "text", text }] };
        },
      });
    } catch {
      /* already registered or unsupported */
    }
  }, []);
  return null;
}

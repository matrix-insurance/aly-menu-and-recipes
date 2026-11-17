import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolsShelf } from "@/components/home/ToolsShelf";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Kitchen Tools and Calculators",
  description: "Free cooking calculators: turkey size and roasting times, ingredient substitutes, baking pan sizes, oven temperatures, cups to grams, recipe scaling, meat cooking times, a fast food order calculator and a tip calculator.",
  alternates: { canonical: "/tools/" },
};

export default function ToolsIndex() {
  return (
    <>
      <div className="container page" style={{ paddingBottom: 0 }}>
        <Breadcrumbs items={[{ name: "Kitchen Tools", href: "/tools/" }]} />
        <h1>Kitchen tools</h1>
        <p className="lead">Small, free calculators for the questions that come up halfway through a recipe. They work on your phone, need no sign up, and nothing you type leaves your browser.</p>
      </div>
      <ToolsShelf items={tools} hideHead />
    </>
  );
}

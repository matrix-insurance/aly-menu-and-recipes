import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolsShelf } from "@/components/home/ToolsShelf";
import { tools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Kitchen Tools and Calculators",
  description: "Free cooking calculators: scale any recipe, convert cups to grams, turn oven times into air fryer settings and plan a week of dinners with one shopping list.",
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

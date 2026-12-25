import { MessagePanel, PageCard } from "@/components/layout";
import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "There’s nothing at this address. Head back to the form to choose your plan.";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Page not found`,
  description,
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <PageCard>
      <div className="v-sidebar" />
      <MessagePanel>
        <p className="mb-6 grid size-14 place-items-center rounded-full bg-light-blue font-bold sm:mb-8 sm:size-20 sm:text-heading-sm forced-colors:border">
          404
        </p>
        <h1 className="text-heading-sm sm:text-heading">Page not found</h1>
        <p className="mt-2.25 text-balance text-cool-gray sm:mt-3.5">
          {description}
        </p>
        <Link
          href="/"
          className="mt-6 grid v-button place-items-center sm:mt-8"
        >
          Back to the form
        </Link>
      </MessagePanel>
    </PageCard>
  );
}

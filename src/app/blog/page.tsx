import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SoroBlogEmbed } from "@/components/blog/SoroBlogEmbed";

export const metadata: Metadata = {
  title: "Blog | ATL Enterprise Ltd",
  description:
    "News, updates and insights from ATL Enterprise. Stay informed about our latest courier service innovations and industry insights.",
  openGraph: {
    title: "Blog | ATL Enterprise Ltd",
    description:
      "News, updates and insights from ATL Enterprise. Stay informed about our latest courier service innovations and industry insights.",
    type: "website",
    url: "https://atlenterpriseltd.com/blog",
  },
};

export default function BlogPage() {
  return (
    <div>
      <PageHeader
        title="Our Blog"
        highlight="Blog"
        description="News, updates and insights from ATL Enterprise."
      />

      <SoroBlogEmbed />
    </div>
  );
}

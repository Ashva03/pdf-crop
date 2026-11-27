import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

/**
 * Retrieves the true last-modified date for a source file.
 * Prioritizes the latest git commit timestamp of the file,
 * falling back to the filesystem mtime, then fallbackDate.
 */
function getFileLastModified(relativeFilePath: string, fallbackDate?: Date): Date {
  const fullPath = path.join(process.cwd(), relativeFilePath);

  // 1. Try git log to retrieve the true last commit timestamp
  try {
    const gitDate = execSync(`git log -1 --format=%cI -- "${relativeFilePath}"`, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "ignore"],
    }).trim();

    if (gitDate) {
      const parsedDate = new Date(gitDate);
      if (!isNaN(parsedDate.getTime())) {
        return parsedDate;
      }
    }
  } catch {
    // Git unavailable or file not committed yet
  }

  // 2. Fall back to filesystem modification time
  try {
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      return stats.mtime;
    }
  } catch {
    // Filesystem read error
  }

  // 3. Fallback date
  return fallbackDate || new Date("2026-10-25");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pdfcrop.co.in";

  // All public, indexable static routes mapped to their primary source files
  const publicRoutes: Array<{ route: string; sourceFile: string }> = [
    // Main landing
    { route: "", sourceFile: "src/app/page.tsx" },

    // Institutional / Static pages
    { route: "/about", sourceFile: "src/app/about/page.tsx" },
    { route: "/contact", sourceFile: "src/app/contact/page.tsx" },
    { route: "/faq", sourceFile: "src/app/faq/page.tsx" },
    { route: "/privacy-policy", sourceFile: "src/app/privacy-policy/page.tsx" },
    { route: "/terms", sourceFile: "src/app/terms/page.tsx" },
    { route: "/documentation", sourceFile: "src/app/documentation/page.tsx" },

    // Marketplace label croppers
    { route: "/flipkart-label", sourceFile: "src/app/flipkart-label/page.tsx" },
    { route: "/amazon-label", sourceFile: "src/app/amazon-label/page.tsx" },
    { route: "/meesho-label", sourceFile: "src/app/meesho-label/page.tsx" },
    { route: "/snapdeal-label", sourceFile: "src/app/snapdeal-label/page.tsx" },
    { route: "/myntra-label", sourceFile: "src/app/myntra-label/page.tsx" },

    // Utility PDF tools
    { route: "/compress-pdf", sourceFile: "src/app/compress-pdf/page.tsx" },
    { route: "/edit-pdf", sourceFile: "src/app/edit-pdf/page.tsx" },
    { route: "/images-to-pdf", sourceFile: "src/app/images-to-pdf/page.tsx" },
    { route: "/merge-pdf", sourceFile: "src/app/merge-pdf/page.tsx" },
    { route: "/pdf-to-jpg", sourceFile: "src/app/pdf-to-jpg/page.tsx" },

    // Tutorials hub & subpages
    { route: "/tutorials", sourceFile: "src/app/tutorials/page.tsx" },
    {
      route: "/tutorials/getting-started",
      sourceFile: "src/app/tutorials/getting-started/page.tsx",
    },
    {
      route: "/tutorials/interface-overview",
      sourceFile: "src/app/tutorials/interface-overview/page.tsx",
    },
    {
      route: "/tutorials/basic-cropping",
      sourceFile: "src/app/tutorials/basic-cropping/page.tsx",
    },
    {
      route: "/tutorials/advanced-cropping",
      sourceFile: "src/app/tutorials/advanced-cropping/page.tsx",
    },
    {
      route: "/tutorials/batch-processing",
      sourceFile: "src/app/tutorials/batch-processing/page.tsx",
    },
    {
      route: "/tutorials/custom-templates",
      sourceFile: "src/app/tutorials/custom-templates/page.tsx",
    },
    {
      route: "/tutorials/quality-settings",
      sourceFile: "src/app/tutorials/quality-settings/page.tsx",
    },
    {
      route: "/tutorials/saving-exporting",
      sourceFile: "src/app/tutorials/saving-exporting/page.tsx",
    },

    // Blog hub
    { route: "/blog", sourceFile: "src/app/blog/page.tsx" },
  ];

  // Build static route entries with real lastModified and without changefreq/priority
  const staticEntries: MetadataRoute.Sitemap = publicRoutes.map(({ route, sourceFile }) => ({
    url: `${baseUrl}${route}`,
    lastModified: getFileLastModified(sourceFile),
  }));

  // Build dynamic blog post entries
  const blogEntries: MetadataRoute.Sitemap = [];
  const registryPath = path.join(process.cwd(), "src", "content", "blog-registry.json");

  try {
    if (fs.existsSync(registryPath)) {
      const data = fs.readFileSync(registryPath, "utf8");
      const posts = JSON.parse(data);

      posts.forEach((post: { slug: string; date?: string }) => {
        const mdSourceFile = `src/content/blog/${post.slug}.md`;
        const postFallbackDate = post.date ? new Date(post.date) : undefined;

        blogEntries.push({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: getFileLastModified(mdSourceFile, postFallbackDate),
        });
      });
    }
  } catch (error) {
    console.error("Error reading blog registry for sitemap:", error);
  }

  return [...staticEntries, ...blogEntries];
}

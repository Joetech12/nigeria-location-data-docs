import { getPackageInfo } from "@/lib/location";
import { site } from "@/lib/site";

export function SiteFooter() {
  const version = getPackageInfo().replace("nigeria-location-data is ready. Version ", "");

  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} {version} · MIT · {site.author}
        </p>
        <div className="flex gap-4">
          <a href={site.npm} className="hover:text-foreground">
            npm
          </a>
          <a href={site.github} className="hover:text-foreground">
            GitHub
          </a>
          <a href={site.issues} className="hover:text-foreground">
            Issues
          </a>
        </div>
      </div>
    </footer>
  );
}

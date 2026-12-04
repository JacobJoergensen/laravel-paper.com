export interface DocsVersion {
    id: string;
    label: string;
    branch: string;
    prerelease?: string;
}

export const docsVersions: DocsVersion[] = [
    { id: "2.x", label: "2.x (alpha)", branch: "dev/2.0.0", prerelease: "alpha" },
    { id: "1.x", label: "1.x", branch: "main" },
];

export const defaultVersion = docsVersions.find((v) => !v.prerelease)?.id ?? docsVersions[0]?.id ?? "";

export function docsUrl(version: string, slug: string): string {
    return `/docs/${version}/${slug}`;
}

export function splitDocsId(id: string): { version: string; slug: string } {
    const [version = defaultVersion, ...rest] = id.split("/");

    return { version, slug: rest.join("/") };
}

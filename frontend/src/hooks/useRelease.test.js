import { normalizeGitHub } from "./useRelease";

describe("normalizeGitHub", () => {
  it("selects the highest-version APK instead of the first asset", () => {
    const release = normalizeGitHub({
      tag_name: "v1.0.3",
      name: "Mudoo 1.0.3",
      published_at: "2026-06-12T18:08:05Z",
      body: "- Stable release",
      assets: [
        {
          name: "mudoo-1.0.3.apk",
          browser_download_url: "https://example.com/mudoo-1.0.3.apk",
          created_at: "2026-06-22T14:00:13Z",
        },
        {
          name: "mudoo-1.0.4.apk",
          browser_download_url: "https://example.com/mudoo-1.0.4.apk",
          created_at: "2026-06-22T19:27:36Z",
        },
      ],
    });

    expect(release.version).toBe("1.0.4");
    expect(release.title).toBe("Mudoo 1.0.4");
    expect(release.released_at).toBe("2026-06-22T19:27:36Z");
    expect(release.download_url).toBe("https://example.com/mudoo-1.0.4.apk");
  });

  it("falls back to the release tag when no versioned APK is present", () => {
    const release = normalizeGitHub({
      tag_name: "v2.1.0",
      assets: [{ name: "readme.txt", browser_download_url: "https://example.com/readme.txt" }],
    });

    expect(release.version).toBe("2.1.0");
    expect(release.download_url).toBeNull();
  });

  it("returns a safe empty shape when GitHub provides no release assets", () => {
    const release = normalizeGitHub({});

    expect(release.version).toBe("");
    expect(release.download_url).toBeNull();
    expect(release.changelog).toHaveLength(1);
  });
});

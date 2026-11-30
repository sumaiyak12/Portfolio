// Finds every picture in src/assets/images by its file name (no extension).
const files = import.meta.glob("./assets/images/**/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

const byName = {};
Object.entries(files).forEach(([path, url]) => {
  const name = path.split("/").pop().replace(/\.[^.]+$/, "").toLowerCase();
  byName[name] = url;
});

export const img = (name) => (name ? byName[name.toLowerCase()] || null : null);

export const imgsWithPrefix = (prefix) =>
  Object.keys(byName)
    .filter((k) => k.startsWith(prefix))
    .sort()
    .map((k) => ({ name: k, src: byName[k] }));

// Auto screenshot of a live site (free third-party service), used when you haven't added your own.
export const thumb = (url) => `https://image.thum.io/get/width/1400/crop/860/${url}`;
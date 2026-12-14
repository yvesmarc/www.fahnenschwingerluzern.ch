import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  const md = markdownIt({ html: true, breaks: true, linkify: true });
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.ignores.add("src/admin/**");
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects" });
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });
  eleventyConfig.addPassthroughCopy({ "src/assets/img/favicon.png": "favicon.png" });

  // Markdown-Text aus dem Dashboard als HTML ausgeben
  eleventyConfig.addFilter("md", (content = "") => md.render(content || ""));
  // Datum auf Deutsch, z.B. "12. April 2023"
  const monate = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  eleventyConfig.addFilter("datumDe", (d) => {
    if (!d) return "";
    const x = d instanceof Date ? d : new Date(d);
    if (isNaN(x)) return d;
    return `${x.getUTCDate()}. ${monate[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  // Beiträge, die älter als zwei Jahre sind, gelten als Archiv
  eleventyConfig.addFilter("istArchiv", (d) =>
    d instanceof Date && (Date.now() - d.getTime()) > 2 * 365 * 24 * 3600 * 1000);

  // News: aktuell = jünger als 2 Jahre und nicht von Hand ins Archiv gelegt
  eleventyConfig.addFilter("newsAktuell", (liste) => (liste || []).filter(p =>
    !p.data.archiv && !((Date.now() - p.date.getTime()) > 2 * 365 * 24 * 3600 * 1000)));
  eleventyConfig.addFilter("newsArchiv", (liste) => (liste || []).filter(p =>
    p.data.archiv || (Date.now() - p.date.getTime()) > 2 * 365 * 24 * 3600 * 1000));
  eleventyConfig.addFilter("jahr", (d) => d instanceof Date ? d.getFullYear() : "");

  eleventyConfig.addFilter("istAktiv", (link, url) =>
    typeof url !== "string" ? false : link === "/" ? url === "/" : url.startsWith(link));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}

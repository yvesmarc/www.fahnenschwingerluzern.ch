export default {
  layout: "beitrag.njk",
  tags: "news",
  eleventyComputed: {
    // Entwürfe (entwurf: true) erscheinen nicht auf der Homepage
    permalink: (data) => (data.entwurf ? false : data.permalink),
    eleventyExcludeFromCollections: (data) => !!data.entwurf,
  },
};

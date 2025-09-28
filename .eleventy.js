const { DateTime } = require("luxon");

module.exports = function(eleventyConfig) {
    // ------------------------------------
    // Custom Collections
    // ------------------------------------
    
    // Assumes courses files are in a 'courses' folder with front matter tag `tags: course`
    eleventyConfig.addCollection("courses", function(collectionApi) {
        return collectionApi.getFilteredByTag("course");
    });

    // Assumes services files are in a 'services' folder with front matter tag `tags: service`
    eleventyConfig.addCollection("services", function(collectionApi) {
        return collectionApi.getFilteredByTag("service");
    });
    
    // Assumes posts files are in a 'posts' folder with front matter tag `tags: post`
    eleventyConfig.addCollection("posts", function(collectionApi) {
        return collectionApi.getFilteredByTag("post");
    });

    // ------------------------------------
    // Custom Filters
    // ------------------------------------

    // 1. Date Formatting Filter (for Jekyll's `date: "%b %-d, %Y"`)
    eleventyConfig.addFilter("postDate", (dateObj) => {
        // Luxon is recommended for date handling in Eleventy
        return DateTime.fromJSDate(dateObj, {zone: 'utc'}).toFormat('MMM d, yyyy');
    });

    // 2. Year Filter (for Jekyll's `site.time | date: '%Y'`)
    eleventyConfig.addFilter("year", () => {
        return DateTime.now().toFormat('yyyy');
    });

    // 3. Nunjucks Array Slicing (Liquid-style, already covered by Nunjucks' built-in `slice`)

    // 4. `includes` Filter for checking if a string contains another (used in list.njk)
    eleventyConfig.addFilter("includes", (text, substring) => {
        return text.includes(substring);
    });
    
    // 5. Filters for Previous/Next Post Navigation (for post.njk)
    eleventyConfig.addFilter("getCollectionIndex", (collection, currentUrl) => {
        return collection.findIndex(item => item.url === currentUrl);
    });

    eleventyConfig.addFilter("getCollectionItem", (collection, index) => {
        if (index >= 0 && index < collection.length) {
            return collection[index];
        }
        return null;
    });
    
    // 6. Add a "slice" filter in-case Nunjucks built-in `slice` fails
    eleventyConfig.addNunjucksFilter("slice", function(array, start, end) {
        if (!Array.isArray(array)) return [];
        return array.slice(start, end);
    });


    // ------------------------------------
    // Configuration
    // ------------------------------------
    
    // Copy the assets folder to the build directory
    eleventyConfig.addPassthroughCopy("assets");

    // Optional: Set Eleventy site configuration (accessible as `site` in templates)
    eleventyConfig.addGlobalData("site", {
        title: "Hybrid Business"
        // Add other site-wide data here (e.g., author, description)
    });

    return {
        dir: {
            input: ".",
            includes: "_includes",
            layouts: "_includes/layouts",
            output: "_site"
        },
        // Use Nunjucks for all template types
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};
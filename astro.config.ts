import { satteri } from "@astrojs/markdown-satteri";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  markdown: {
    processor: satteri({
      hastPlugins: [
        {
          name: "scrollable-markdown",
          element: {
            filter: ["table", "pre"],
            visit(node, context) {
              if (node.tagName === "pre") {
                context.setProperty(node, "tabIndex", 0);
                return;
              }

              const isPolish =
                context.fileURL?.pathname.includes("/src/blog/pl/");
              const caption = node.children.find(
                (child) =>
                  child.type === "element" && child.tagName === "caption",
              );
              context.wrapNode(node, {
                type: "element",
                tagName: "div",
                properties: {
                  className: ["markdown-table"],
                  tabIndex: 0,
                  role: "region",
                  ariaLabel:
                    (caption && context.textContent(caption).trim()) ||
                    (isPolish ? "Tabela" : "Table"),
                },
                children: [],
              });
            },
          },
        },
      ],
    }),
  },
  vite: { plugins: [tailwindcss()] },
  site: process.env.PAGES_SITE,
  base: process.env.PAGES_BASE_PATH || "/",
});

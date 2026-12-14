export default function inlineCss() {
return {
    name: 'inline-css',
    apply: 'build',
    transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
        return html.replace(
        /<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g,
        (tag, file) => {
            const asset = ctx.bundle?.[file];
            return asset ? `<style>${asset.source}</style>` : tag;
        }
        );
    }
    }
};
}
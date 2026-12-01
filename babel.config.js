/**
 * Babel config used only by Jest (via babel-jest).
 *
 * Purpose:
 * - Transpiles modern JS so Jest can execute it in a Node environment
 * - Only applies during unit tests (not used by Vite or production builds)
 *
 * - Required for current Jest + Vue SFC test setup
 * - Vue files are handled separately by @vue/vue3-jest
 *
 * Can be removed when:
 * - Migrating tests to Vitest, or
 * - Removing Jest / babel-jest from the project
 */

module.exports = {
    presets: ['@babel/preset-env'],
    // Bootstrap Vue 1.2.5 externalizes VueUse and reka-ui's ESM dependency ohash.
    // Keep this allowlist aligned with Jest's transformIgnorePatterns.
    ignore: [/node_modules[\\/](?!(bootstrap-vue|bootstrap-vue-next|pinia|@pinia[\\/]testing|@vue[\\/]devtools-api|@vue[\\/]devtools-kit|@vue[\\/]devtools-shared|nostics|@vueuse|ohash)[\\/])/],
    env: {
        test: {
            presets: ['@babel/preset-env'],
        },
    },
};

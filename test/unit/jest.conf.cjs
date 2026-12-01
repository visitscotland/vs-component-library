/* global require, module, __dirname */
const path = require('path');

module.exports = {
    rootDir: path.resolve(__dirname, '../../'),
    roots: ['<rootDir>/src'],
    testEnvironment: 'jsdom',
    testEnvironmentOptions: {
        customExportConditions: ['node', 'node-addons'],
    },
    testMatch: ['**/?(*.)jest.spec.js?(x)'],
    modulePaths: ['<rootDir>'],
    moduleFileExtensions: ['js', 'mjs', 'json', 'vue', 'ts'],
    moduleNameMapper: {
        '^@components/(.*)$': '<rootDir>/src/components/$1',
        '\\.svg$': '<rootDir>/test/unit/mocks/svgMock.js',
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@test/(.*)$': '<rootDir>/test/$1',
        '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
            '<rootDir>/test/unit/mocks/fileMock.js',
    },
    transform: {
        '^.+\\.m?js$': '<rootDir>/node_modules/babel-jest',
        '^.+\\.[jt]sx?$': '<rootDir>/node_modules/ts-jest',
        '.*\\.vue$': '<rootDir>/node_modules/@vue/vue3-jest',
    },
    transformIgnorePatterns: [
        // Match Babel's allowlist for Bootstrap Vue's external ESM dependencies.
        '<rootDir>/node_modules/(?!(bootstrap-vue|bootstrap-vue-next|pinia|@pinia/testing|@vue/devtools-api|@vue/devtools-kit|@vue/devtools-shared|nostics|@vueuse|ohash)/)',
    ],
    snapshotSerializers: ['<rootDir>/node_modules/jest-serializer-vue'],
    coverageDirectory: '<rootDir>/test/unit/coverage',
    collectCoverageFrom: [
        '<rootDir>/src/**/*.{js,vue}',
        '!<rootDir>/cypress/**/*.{js,vue}',
        '!<rootDir>/**/*.spec.js',
        '!<rootDir>/src/main.js',
        '!<rootDir>/node_modules/**',
        '!<rootDir>/src/system.js',
        '!<rootDir>/src/system-components.js',
        '!<rootDir>/docs/**/*',
    ],
    setupFilesAfterEnv: ['<rootDir>/test/unit/setup.js'],
};

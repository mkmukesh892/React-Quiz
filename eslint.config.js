import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
    {
        ignores: ["dist", "build", "node_modules"],
    },
    {
        files: ["**/*.{js,jsx}"],

        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                window: "readonly",
                document: "readonly",
                console: "readonly",
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },

        settings: {
            react: {
                version: "detect",
            },
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "react-refresh": reactRefresh,
        },

        rules: {
            // Base JS rules
            ...js.configs.recommended.rules,

            // React rules
            ...react.configs.recommended.rules,

            // Hooks rules
            ...reactHooks.configs.recommended.rules,

            // React Fast Refresh (Vite / CRA)
            "react-refresh/only-export-components": [
                "warn",
                { allowConstantExport: true },
            ],

            // React 17+
            "react/react-in-jsx-scope": "off",

            // Quality-of-life
            "no-console": "warn",
            "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
            "react/prop-types": "off",
        },
    },
];

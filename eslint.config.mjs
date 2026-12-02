import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    eslintConfigPrettier,
    {
        rules: {
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/ban-ts-comment': 'error',
            '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
            'react/jsx-no-useless-fragment': 'error'
        }
    },
    {
        // Dashboard screens load data and sync form state from fetched records inside effects by design.
        files: ['src/components/dashboard/**', 'src/lib/admin-api/**', 'src/app/(admin)/**'],
        rules: { 'react-hooks/set-state-in-effect': 'off' }
    },
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'scripts/**'])
]);

export default eslintConfig;

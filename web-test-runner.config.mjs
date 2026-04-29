import { esbuildPlugin } from '@web/dev-server-esbuild';

export default {
  files: 'src/test/**/*.test.ts',
  nodeResolve: true,
  plugins: [
    esbuildPlugin({
      ts: true,
      tsconfig: './tsconfig.json',
      define: {
        'import.meta.env.VITE_FIREBASE_API_KEY': '"test"',
        'import.meta.env.VITE_FIREBASE_AUTH_DOMAIN': '"test"',
        'import.meta.env.VITE_FIREBASE_PROJECT_ID': '"test"',
        'import.meta.env.VITE_FIREBASE_STORAGE_BUCKET': '"test"',
        'import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID': '"test"',
        'import.meta.env.VITE_FIREBASE_APP_ID': '"test"',
        'import.meta.env.VITE_GA_MEASUREMENT_ID': '"test"',
        'import.meta.env.DEV': 'false',
      },
    }),
  ],
};

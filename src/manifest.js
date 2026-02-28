import { defineManifest } from '@crxjs/vite-plugin';
export default defineManifest({
    manifest_version: 3,
    name: 'X Listen',
    version: '1.0.0',
    description: 'Injects a listen button on X/Twitter articles and plays generated audio.',
    permissions: ['storage'],
    host_permissions: ['https://twitter.com/*', 'https://x.com/*'],
    background: {
        service_worker: 'src/background/index.ts',
        type: 'module'
    },
    content_scripts: [
        {
            matches: ['https://twitter.com/*', 'https://x.com/*'],
            js: ['src/content/main.tsx'],
            run_at: 'document_idle'
        }
    ],
    action: {
        default_title: 'X Listen'
    }
});

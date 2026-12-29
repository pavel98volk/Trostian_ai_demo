/**
 * Lightweight static registry of in-repo exclusive-mode extensions.
 *
 * CRITICAL RULE:
 *   NEVER add static imports of extension implementation modules here.
 *   Only metadata and dynamic `() => import('./<id>/index.js')` thunks are allowed.
 *   Run `npm run check-extensions` to verify isolation.
 */

/** @type {import('./types.js').ExtensionManifest[]} */
export const EXTENSION_REGISTRY = [
  {
    id: 'editor',
    label: 'Editor',
    urlParams: ['editor'],
    bootSkipSim: true,
    bootSkipHouses: true,
    syncUrl: true,
    menu: {
      label: 'Editor',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>`,
    },
    async beforeBoot({ params, loaderEl }) {
      const raw = params.get('editor');
      if (raw === 'houses' || raw === 'popups') {
        return { kind: raw };
      }
      if (loaderEl) loaderEl.style.visibility = 'hidden';
      const { showEditorChooser } = await import('./editor/editorChooser.js');
      const kind = await showEditorChooser({ allowCancel: true });
      if (loaderEl) loaderEl.style.visibility = '';

      const nextUrl = new URL(window.location.href);
      if (!kind) {
        nextUrl.searchParams.delete('editor');
        nextUrl.searchParams.delete('ext');
        window.history.replaceState(null, '', nextUrl.toString());
        return null;
      }
      nextUrl.searchParams.delete('ext');
      nextUrl.searchParams.set('editor', kind);
      window.history.replaceState(null, '', nextUrl.toString());
      return { kind };
    },
    load: () => import('./editor/index.js'),
  },
  {
    id: 'fpv',
    label: 'FPV Drone',
    urlParams: ['fpv'],
    syncUrl: true,
    menu: {
      label: 'FPV Drone',
      iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="5.5" cy="5.5" r="3" />
        <circle cx="18.5" cy="5.5" r="3" />
        <circle cx="5.5" cy="18.5" r="3" />
        <circle cx="18.5" cy="18.5" r="3" />
        <path d="M8 8l8 8M16 8l-8 8" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1.2" />
      </svg>`,
    },
    contextMenuEntries: [
      {
        id: 'fpv-fly-here',
        label: 'Fly Drone Here',
        payload: {},
        when: (info) => Boolean(info.hitPoint),
      },
    ],
    load: () => import('./fpv/index.js'),
  },
];

/**
 * Look up an extension manifest by id.
 * @param {string} id
 * @returns {import('./types.js').ExtensionManifest | null}
 */
export function getExtensionManifest(id) {
  if (!id) return null;
  for (let i = 0; i < EXTENSION_REGISTRY.length; i++) {
    if (EXTENSION_REGISTRY[i].id === id) return EXTENSION_REGISTRY[i];
  }
  return null;
}

/**
 * Resolve an extension manifest from URL search parameters.
 * Supports canonical `?ext=<id>` as well as manifest `urlParams` aliases (e.g. `?editor=houses`).
 * @param {URLSearchParams} searchParams
 * @returns {{ manifest: import('./types.js').ExtensionManifest, paramKey: string, paramValue: string } | null}
 */
export function matchExtensionFromUrl(searchParams) {
  if (!searchParams) return null;

  const extId = searchParams.get('ext');
  if (extId) {
    const manifest = getExtensionManifest(extId);
    if (manifest) {
      return { manifest, paramKey: 'ext', paramValue: extId };
    }
  }

  for (let i = 0; i < EXTENSION_REGISTRY.length; i++) {
    const manifest = EXTENSION_REGISTRY[i];
    const aliases = manifest.urlParams || [];
    for (let j = 0; j < aliases.length; j++) {
      const key = aliases[j];
      if (searchParams.has(key)) {
        return { manifest, paramKey: key, paramValue: searchParams.get(key) || '' };
      }
    }
  }
  return null;
}

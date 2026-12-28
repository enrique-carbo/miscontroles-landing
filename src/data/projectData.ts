export const REPO_URL = 'https://github.com/enrique-carbo/mis-controles';
export const RELEASE_VERSION = '0.1.1';
export const RELEASE_TAG = `v${RELEASE_VERSION}`;
export const RELEASES_URL = `${REPO_URL}/releases/tag/${RELEASE_TAG}`;
export const ALL_RELEASES_URL = `${REPO_URL}/releases`;
export const GUIDE_URL = `${REPO_URL}/blob/main/docs/GUIAUSUARIO.md`;
export const DONATE_URL = 'https://cafecito.app/adiseniar';
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;

const imageSrcSet = (basePath: string, widths: number[]) =>
  widths.map((width) => `${basePath}-${width}.webp ${width}w`).join(', ');

export const HERO_IMAGE = '/src/assets/images/hero-caregiver-tablet-960.webp';
export const HERO_IMAGE_SRCSET = imageSrcSet(
  '/src/assets/images/hero-caregiver-tablet',
  [640, 960, 1376],
);
export const HERO_IMAGE_WIDTH = 1376;
export const HERO_IMAGE_HEIGHT = 768;

export const VAULT_IMAGE = '/src/assets/images/feature-encrypted-vault-960.webp';
export const VAULT_IMAGE_SRCSET = imageSrcSet(
  '/src/assets/images/feature-encrypted-vault',
  [640, 960, 1200],
);
export const VAULT_IMAGE_WIDTH = 1200;
export const VAULT_IMAGE_HEIGHT = 896;

export interface ReleaseAsset {
  platform: string;
  fileName: string;
  size: string;
  requirements: string;
  url: string;
}

export const RELEASE_INFO = {
  tag: RELEASE_TAG,
  date: '2026-12-28',
};

const releaseAssetUrl = (fileName: string) =>
  `${REPO_URL}/releases/download/${RELEASE_TAG}/${fileName}`;

export const RELEASE_ASSETS: ReleaseAsset[] = [
  {
    platform: 'Android (teléfonos y tablets)',
    fileName: 'app-arm64-release.apk',
    size: '47.9 MB',
    requirements: 'Android 9 o superior. Activá la instalación desde fuentes desconocidas.',
    url: releaseAssetUrl('app-arm64-release.apk'),
  },
  {
    platform: 'Windows (.exe)',
    fileName: `MisControles_${RELEASE_VERSION}_x64-setup.exe`,
    size: '13.5 MB',
    requirements: 'Instalador simple para Windows 10 y 11.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_x64-setup.exe`),
  },
  {
    platform: 'Linux (.deb)',
    fileName: `MisControles_${RELEASE_VERSION}_amd64.deb`,
    size: '20.3 MB',
    requirements: 'Para Ubuntu, Debian y derivados (x64).',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_amd64.deb`),
  },
  {
    platform: 'Linux (.AppImage)',
    fileName: `MisControles_${RELEASE_VERSION}_amd64.AppImage`,
    size: '98.3 MB',
    requirements: 'Ejecutable directo para Linux x64 sin instalación.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_amd64.AppImage`),
  },
  {
    platform: 'Windows (.msi)',
    fileName: `MisControles_${RELEASE_VERSION}_x64_en-US.msi`,
    size: '18.5 MB',
    requirements: 'Paquete instalador alternativo para Windows 10 y 11.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_x64_en-US.msi`),
  },
  {
    platform: 'Verificación de archivo',
    fileName: 'SHA256SUMS.txt',
    size: '481 B',
    requirements: 'Huellas SHA-256 para comprobar la descarga.',
    url: releaseAssetUrl('SHA256SUMS.txt'),
  },
];

export interface ReleaseChecksum {
  fileName: string;
  sha256: string;
}

export const RELEASE_CHECKSUMS: ReleaseChecksum[] = [
  {
    fileName: `MisControles_${RELEASE_VERSION}_amd64.AppImage`,
    sha256: '97acd5bc6b6450e36a41d981668fe20d29ad3910c5156fb34a88abb8402ee570',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_amd64.deb`,
    sha256: '81ada6f1ff7b95203c4b4cdeb54e306d64a65bad1c39082424338ef6c4fa6762',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64-setup.exe`,
    sha256: '8d91551bf80f72728cbd13d537f35290b522e4e340ab6a547d7af8500e9fda98',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64_en-US.msi`,
    sha256: '84fbd643b6534b783ab0b5bbfcf91e2ce441aaf00925aba3f6e927dcda74db12',
  },
  {
    fileName: 'app-arm64-release.apk',
    sha256: '350f060429413f5bc78fc49dbd86d9ec81b3a417943790774d0c8c4e95d61cdb',
  },
];

export const DEV_COMMANDS = `pnpm install
pnpm test
pnpm build
cargo test --workspace
pnpm tauri dev`;

export const REPO_URL = 'https://github.com/enrique-carbo/mis-controles';
export const RELEASE_VERSION = '0.1.0-alpha.2';
export const RELEASE_TAG = `v${RELEASE_VERSION}`;
export const RELEASES_URL = `${REPO_URL}/releases/tag/${RELEASE_TAG}`;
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
  date: '2026-12-19',
};

const releaseAssetUrl = (fileName: string) =>
  `${REPO_URL}/releases/download/${RELEASE_TAG}/${fileName}`;

export const RELEASE_ASSETS: ReleaseAsset[] = [
  {
    platform: 'Android (teléfonos y tablets)',
    fileName: 'app-arm64-release.apk',
    size: '45.3 MB',
    requirements: 'Android 9 o superior. Activá la instalación desde fuentes desconocidas.',
    url: releaseAssetUrl('app-arm64-release.apk'),
  },
  {
    platform: 'Windows (.exe)',
    fileName: `MisControles_${RELEASE_VERSION}_x64-setup.exe`,
    size: '12.8 MB',
    requirements: 'Instalador simple para Windows 10 y 11.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_x64-setup.exe`),
  },
  {
    platform: 'Linux (.deb)',
    fileName: `MisControles_${RELEASE_VERSION}_amd64.deb`,
    size: '18.7 MB',
    requirements: 'Para Ubuntu, Debian y derivados (x64).',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_amd64.deb`),
  },
  {
    platform: 'Linux (.AppImage)',
    fileName: `MisControles_${RELEASE_VERSION}_amd64.AppImage`,
    size: '96.8 MB',
    requirements: 'Ejecutable directo para Linux x64 sin instalación.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_amd64.AppImage`),
  },
  {
    platform: 'Windows (.msi)',
    fileName: `MisControles_${RELEASE_VERSION}_x64_en-US.msi`,
    size: '17.5 MB',
    requirements: 'Paquete instalador alternativo para Windows 10 y 11.',
    url: releaseAssetUrl(`MisControles_${RELEASE_VERSION}_x64_en-US.msi`),
  },
  {
    platform: 'Verificación de archivo',
    fileName: 'SHA256SUMS.txt',
    size: '513 B',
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
    sha256: 'de62358db78a3b5b9119014f7661a23847b2108f29b4179e90715f2a17892dd0',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_amd64.deb`,
    sha256: 'dc960cc9b3d69c670294677409c1716419b4fcf07bc3be1302a8340032afbdd4',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64-setup.exe`,
    sha256: '632b7e8645188710569a9b3ad50f06d01d007b55158e3eca3075bfe8e6cf6b03',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64_en-US.msi`,
    sha256: 'ac05e9bedee5448fe4a723b07218812fc0198a83bce76bfec82828d7d0c0f5ac',
  },
  {
    fileName: 'app-arm64-release.apk',
    sha256: '22584b7b3f205b421675d2c5fce4a683db87ccf9e4b1a6c02803398e4d07d1dc',
  },
];

export const DEV_COMMANDS = `pnpm install
pnpm test
pnpm build
cargo test --workspace
pnpm tauri dev`;

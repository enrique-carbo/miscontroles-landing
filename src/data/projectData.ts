export const REPO_URL = 'https://github.com/enrique-carbo/mis-controles';
export const RELEASE_VERSION = '0.1.0';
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
  date: '2026-12-21',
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
    sha256: '2e5a13b8825aab3ac79b7868c2f9906fed32c2eff0f86c6d9ee99531cd5623f9',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_amd64.deb`,
    sha256: '5e11e061a5194d7286ae1065a69f6498ed175b4ab20bf91585886afd490d7099',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64-setup.exe`,
    sha256: '44068e90a7601c21797d8b82edc34be4c29ec0fb845168c362d94df39cc62af4',
  },
  {
    fileName: `MisControles_${RELEASE_VERSION}_x64_en-US.msi`,
    sha256: 'aaac55720ce47d8e4b285c10ed100356e794f240f11381dd355d3721b3d7c979',
  },
  {
    fileName: 'app-arm64-release.apk',
    sha256: 'd3c31fdc35124173e9e1f5873992228a4ec303f3c28ade6e7b1d283f34dbf46a',
  },
];

export const DEV_COMMANDS = `pnpm install
pnpm test
pnpm build
cargo test --workspace
pnpm tauri dev`;

/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL: string;
    // boshqa VITE_ o'zgaruvchilari shu yerga qo'shilsin
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

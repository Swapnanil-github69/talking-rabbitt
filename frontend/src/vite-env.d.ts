/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  readonly VITE_MONGO_URI?: string
  readonly VITE_DATABASE_URI?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

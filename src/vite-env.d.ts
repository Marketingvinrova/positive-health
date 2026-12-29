interface ImportMetaEnv {
  /** Where the forms POST their JSON. Empty means preview mode: nothing is sent. */
  readonly VITE_FORM_ENDPOINT?: string
  /** 'true' gives /doctors style addresses; needs a server rule. See README.md. */
  readonly VITE_CLEAN_URLS?: string
}

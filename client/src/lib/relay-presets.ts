// 中转服务器的预设：设置 → 服务器里一键切换（见 SettingsView.tsx 的 ServerPage）。
// 地址和指纹是编译进程序的默认值（构建时的 AIRHAND_SERVER / AIRHAND_SERVER_FP，见 config.rs），
// 和 Android 的 core/RelayPresets.kt 保持一致，改一处就要改另一处。

export interface RelayPreset {
  /** 界面文案的键：`server.preset.<id>` */
  id: "self" | "public";
  /** `host:port`（UDP） */
  server: string;
  /** 固定的证书指纹（64 位小写十六进制） */
  fingerprint: string;
}

export const RELAY_PRESETS: RelayPreset[] = [
  {
    id: "self",
    server: "airhand.fnosliu.de5.net:52141",
    fingerprint: "a27582a2522417fe6058e545592ec289fedcf67a0575909783441c897ecb2abf",
  },
  {
    id: "public",
    server: "39.105.40.56:4433",
    fingerprint: "5c1e5ad85089bfa938b8b7f5008076c42ad6dfe3aee5e623300ef93d0efa8fbe",
  },
];

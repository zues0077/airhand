package app.airhand.android.core

/**
 * 中转服务器的预设：设置 → 网络与本机里一键切换（见 ui/phone/SettingsTab.kt）。
 * 地址和指纹和桌面版的 client/src/lib/relay-presets.ts 保持一致，改一处就要改另一处。
 */
data class RelayPreset(val key: String, val server: String, val fp: String)

object RelayPresets {
    /** 自建中转 */
    val self = RelayPreset(
        key = "self",
        server = "airhand.fnosliu.de5.net:52141",
        fp = "a27582a2522417fe6058e545592ec289fedcf67a0575909783441c897ecb2abf",
    )

    /** 公共中转 */
    val public = RelayPreset(
        key = "public",
        server = "39.105.40.56:4433",
        fp = "5c1e5ad85089bfa938b8b7f5008076c42ad6dfe3aee5e623300ef93d0efa8fbe",
    )

    val entries = listOf(self, public)
}

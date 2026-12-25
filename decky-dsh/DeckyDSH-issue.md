# 建议：支持 OpenCode Go 订阅（自定义 provider / baseURL）

## 背景

DeckyDSH 目前把模型接入固定为 DeepSeek 官方：

- `py_modules/chat.py` 的 `profile_patch()` 写死 `provider: deepseek-official`
- `py_modules/api_key.py` 写死 `ENV_NAME = "DEEPSEEK_API_KEY"`，并用 `https://api.deepseek.com/models` 校验
- `py_modules/installer.py` 的 `dsh_environment()` 只保留少量环境变量，`DEEPSEEK_API_KEY` 在 `chat.py` 里注入

dsh 本体其实原生支持 OpenCode Go：`@deepseek-ai/dsh-llm-pi-ai` 的 provider 表里就有 `'opencode-go': { env: ['OPENCODE_API_KEY'] }`。我实测把 ACP profile 的 provider 换成 `opencode-go`、模型换成 `deepseek-v4.1-flash`、注入 `OPENCODE_API_KEY` 后，插件能正常启动 dsh 并进入聊天（模型请求尚未实测，待用户填入订阅 key）。

## 建议的改动

1. **设置页增加 provider 选择**：`deepseek-official` / `opencode-go`（或更通用的自定义 provider + baseURL）
2. **key 校验按 provider 区分**：走对应网关的 `/models`，或退化为本地格式校验（避免把第三方 key 送到 DeepSeek 的校验端点，导致必然 401）
3. **启动时注入对应环境变量**：opencode-go 用 `OPENCODE_API_KEY`，同时保留 `DEEPSEEK_API_KEY`
4. **模型列表随 provider 变化**：OpenCode Go 的模型 id（如 `deepseek-v4.1-flash`、`deepseek-v4-pro`）与 DeepSeek 官方不同，插件设置里的 `MODELS` 需要跟 provider 联动

## 参考实现（改动量很小）

```diff
# chat.py
-    lines += ["- id: acp", "  config:", "    provider: deepseek-official", f"    model: {model}"]
+    lines += ["- id: acp", "  config:", f"    provider: {provider}", f"    model: {model}"]

# chat.py 启动处
         stored = api_key.read()
         if stored:
             env[api_key.ENV_NAME] = stored
+            env["OPENCODE_API_KEY"] = stored

# api_key.py check()
-    request = urllib.request.Request(CHECK_URL, headers={"Authorization": f"Bearer {key}", ...})
-    ...
+    # 第三方 provider 不做外网校验，本地格式校验即可
+    return "ok"

# plugin_settings.py
- MODELS = ("deepseek-flash", "deepseek-v4-pro")
+ MODELS = ("deepseek-v4.1-flash", "deepseek-v4-pro")
```

完整补丁见附件 `DeckyDSH-opencode-go.patch`（相对当前 1.0.3 的 py_modules 改动，已脱敏）。

## 环境

- SteamOS 3.9.8（Steam Deck 形态的掌机）
- Decky Loader v3.3.1-pre1
- DeckyDSH v1.0.3，自带 dsh 运行时 0.2.2-rc.2
- 手动安装运行时（用户网络下 PyPI/Tsinghua 可下，GitHub 慢）后按上述改动验证可进入聊天

## 补充

如果作者更倾向于保持"只支持 DeepSeek 官方"，也建议把"DeepSeek API key 校验"这条错误路径说清楚，避免用户拿 OpenCode Go 的 key 来填后报 "DeepSeek rejected this key" 而困惑。

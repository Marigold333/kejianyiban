#!/bin/sh
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo "请先到 https://nodejs.org 安装 Node.js，再双击这个文件。"; read -r _; exit 1; fi
node server.cjs

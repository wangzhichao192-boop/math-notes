#!/bin/bash

# Double-click this file to validate and publish the maths notes website.
set -u

cd -- "$(dirname -- "$0")" || exit 1

pause_before_exit() {
  printf '\n按回车关闭窗口…'
  read -r _
}

fail() {
  printf '\n上传未完成：%s\n' "$1" >&2
  pause_before_exit
  exit 1
}

command -v git >/dev/null 2>&1 || fail "没有找到 Git。"
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || fail "当前文件夹不是 Git 仓库。"

remote="origin"
branch="$(git branch --show-current)"
remote_url="$(git remote get-url "$remote" 2>/dev/null || true)"

[ -n "$branch" ] || fail "当前没有选中的 Git 分支。"
[ -n "$remote_url" ] || fail "没有找到 GitHub 远程仓库 origin。"

printf '准备上传数学笔记\n'
printf '仓库：%s\n' "$remote_url"
printf '分支：%s\n\n' "$branch"

publish_paths=(
  ".github/workflows/ci.yml"
  ".gitignore"
  ".vscode"
  "docs"
  "hooks"
  "mkdocs.yml"
  "requirements.txt"
  "scripts"
  "启动数学笔记.command"
  "上传到GitHub.command"
)

printf '正在列出已跟踪文件的改动和可上传的新文件…\n'
snapshot="$(mktemp -d "${TMPDIR:-/tmp}/math-notes-upload.XXXXXX")" ||
  fail "无法创建临时改动清单。"
trap 'rm -f -- "$snapshot/status" "$snapshot/new" "$snapshot/stage"; rmdir -- "$snapshot"' EXIT
git status --porcelain=v1 -z --no-renames --untracked-files=no > "$snapshot/status" ||
  fail "无法读取 Git 状态。"
git ls-files -z --others --exclude-standard -- "${publish_paths[@]}" > "$snapshot/new" ||
  fail "无法列出新增的网站文件。"

while IFS= read -r -d '' entry; do
  path="${entry:3}"
  printf '%s %s\n' "${entry:0:2}" "${path//$'\n'/\\n}"
  if [ "${entry:1:1}" != " " ]; then
    printf '%s\0' "$path" >&3
  fi
done < "$snapshot/status" 3> "$snapshot/stage"
while IFS= read -r -d '' path; do
  printf '?? %s\n' "${path//$'\n'/\\n}"
  printf '%s\0' "$path" >&3
done < "$snapshot/new" 3>> "$snapshot/stage"

printf '\n输入 y 快速上传，或输入 f 先在本地完整构建并检查网站，再上传。其他输入取消：'
read -r answer
case "$answer" in
  y|Y|yes|YES|Yes) ;;
  f|F)
    [ -x "./.venv/bin/mkdocs" ] || fail "完整检查需要项目的 MkDocs 环境。"
    printf '\n正在本地完整构建网站…\n'
    ./.venv/bin/mkdocs build --strict || fail "网站检查失败，请先修正上面的错误。"
    ;;
  *)
    printf '\n已取消，没有提交或上传。\n'
    pause_before_exit
    exit 0
    ;;
esac

if [ -s "$snapshot/stage" ]; then
  if [ "$(uname -s)" = "Darwin" ]; then
    while IFS= read -r -d '' path; do
      flags="$(/usr/bin/stat -f '%Sf' "./$path" 2>/dev/null || true)"
      case ",$flags," in
        *,dataless,*) printf '暂存时需从云端读取 %s\n' "${path//$'\n'/\\n}" ;;
      esac
    done < "$snapshot/stage"
  fi
  printf '\n正在暂存上面列出的改动…\n'
  git --literal-pathspecs add -A -v --pathspec-from-file="$snapshot/stage" --pathspec-file-nul ||
    fail "无法暂存改动。"
fi

if ! git diff --cached --quiet; then
  printf '\n请输入这次更新的说明（直接回车使用默认说明）：\n> '
  read -r message
  if [ -z "$message" ]; then
    message="更新数学笔记 $(date '+%Y-%m-%d %H:%M')"
  fi
  git commit -m "$message" || fail "无法创建 Git 提交。"
else
  printf '\n没有需要创建提交的网站改动，将检查是否有尚未上传的提交。\n'
fi

printf '\n正在上传到 GitHub…\n'
if git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}' >/dev/null 2>&1; then
  git push --progress || fail "GitHub 推送失败，请检查网络或登录状态。"
else
  git push --progress -u "$remote" "$branch" || fail "GitHub 推送失败，请检查网络或登录状态。"
fi

printf '\n上传成功。GitHub Pages 正在自动更新网站，通常需要一两分钟。\n'
pause_before_exit

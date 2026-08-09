#!/bin/bash
# ============================================================
#  老头日记 · 国内访问部署脚本
#  用法：./deploy-china.sh [cf|github|netlify]
#  前提：确保网络/代理正常（能访问外网）
# ============================================================

set -e
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_DIR="$PROJECT_DIR/out"
SITE_NAME="laotou-diary"

echo "📖 老头日记 — 国内部署工具"
echo "================================"

# 检查构建产物
if [ ! -f "$OUT_DIR/index.html" ]; then
    echo "⚠️  未找到构建产物，先执行 npm run build ..."
    cd "$PROJECT_DIR"
    npm install
    npm run build
fi

echo "✅ 构建产物就绪 ($OUT_DIR, $(du -sh $OUT_DIR | cut -f1))"

DEPLOY_TARGET="${1:-cf}"

case "$DEPLOY_TARGET" in
    cf|cloudflare)
        echo ""
        echo "🔵 部署到 Cloudflare Pages（推荐，国内大部分地区可直连）"
        echo "----------------------------------------"
        
        # 检查/安装 wrangler
        if ! command -v wrangler &> /dev/null; then
            echo "📦 安装 Wrangler CLI ..."
            npm install -g wrangler
        fi
        
        # 检查登录状态
        if ! wrangler whoami &> /dev/null; then
            echo ""
            echo "❗ 需要先登录 Cloudflare："
            echo "   运行: wrangler login"
            echo "   浏览器会弹出授权页面，授权完成后回来重新运行此脚本"
            exit 1
        fi
        
        echo "🚀 开始部署到 Cloudflare Pages ..."
        wrangler pages deploy "$OUT_DIR" --project-name="$SITE_NAME"
        
        echo ""
        echo "✅ 部署完成！"
        echo "   国内访问地址: https://$SITE_NAME.pages.dev"
        echo "   （DNS 生效可能需要几分钟）"
        ;;

    gh|github)
        echo ""
        echo "🐙 部署到 GitHub Pages"
        echo "----------------------------------------"
        
        if ! command -v gh &> /dev/null; then
            echo "📦 安装 GitHub CLI ..."
            brew install gh
        fi
        
        if ! gh auth status &> /dev/null; then
            echo "❗ 需要先登录 GitHub："
            echo "   运行: gh auth login"
            exit 1
        fi
        
        # 创建仓库（如果不存在）
        if ! gh repo view "$SITE_NAME" &> /dev/null; then
            echo "📁 创建 GitHub 仓库: $SITE_NAME ..."
            gh repo create "$SITE_NAME" --public --source="$PROJECT_DIR" --push || true
        fi
        
        # 配置 GitHub Pages
        echo "🚀 推送并启用 GitHub Pages ..."
        cd "$PROJECT_DIR"
        
        # 确保 out 目录被提交（临时修改 .gitignore）
        echo "!.gitignore" > .gitignore.deploy-backup
        # 将 /out/ 从 gitignore 中移除
        sed -i '' '/^\/out\/$/d' .gitignore 2>/dev/null || true
        
        git add -A
        git commit -m "deploy: static export for GitHub Pages" || true
        git push origin main || git push origin master || true
        
        # 启用 Pages
        gh api repos/:owner/$SITE_NAME/pages \
            -X POST \
            -f build_branch=main \
            -f source '{"branch":"main","path":"/out"}' || \
        echo "⚠️  请手动在仓库 Settings → Pages 中设置：Source=Deploy from branch, Branch=main, Path=/out"
        
        # 恢复 .gitignore
        git checkout .gitignore 2>/dev/null || true
        
        echo ""
        echo "✅ 部署完成！"
        echo "   访问地址: https://$(gh repo view $SITE_NAME --json nameWithOwner -q '.nameWithOwner').github.io/"
        ;;

    netlify)
        echo ""
        echo "🟢 部署到 Netlify"
        echo "----------------------------------------"
        
        if ! command -v netlify &> /dev/null; then
            echo "📦 安装 Netlify CLI ..."
            npm install -g netlify-cli
        fi
        
        echo "🚀 开始部署 ..."
        cd "$OUT_DIR"
        netlify deploy --prod --site="$SITE_NAME" --dir="."
        
        echo ""
        echo "✅ 部署完成！"
        echo "   访问地址见上方输出"
        ;;

    *)
        echo ""
        echo "用法: ./deploy-china.sh [cf|github|netlify]"
        echo ""
        echo "  cf      → Cloudflare Pages（推荐，国内最稳）"
        echo "  github  → GitHub Pages（免费，较慢但可用）"
        echo "  netlify → Netlify（免费，类似 CF）"
        echo ""
        echo "默认使用: cf"
        exit 1
        ;;
esac

echo ""
echo "💡 提示："
echo "   - 如果 CF Pages 在你所在地区还是打不开，可以绑定自定义域名"
echo "   - 绑定自定义域名后，CF 会自动分配国内优化节点"
echo "   - 自定义域名需要在 CF Dashboard → 你的项目 → Custom domains 中添加"

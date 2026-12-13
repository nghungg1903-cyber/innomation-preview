#!/usr/bin/env bash
# Đưa web tĩnh lên innomation.vn (VPS 125.212.218.205).
# Cách chạy: bash tools/deploy.sh            (đồng bộ web, sinh nội dung Sanity)
#            bash tools/deploy.sh --infra    (thêm: cài cấu hình nginx + timer systemd)
# Next.js cũ ở /opt/innomation-web vẫn chạy, chỉ để phục vụ /api/agentflow/*.
set -euo pipefail

HOST="root@125.212.218.205"
PORT=22451
DIR="/var/www/innomation-site"
KEY="${DEPLOY_KEY:-$HOME/.ssh/id_ed25519}"
APP_USER="web"
SSH=(ssh -i "$KEY" -p "$PORT" -o ConnectTimeout=15)
cd "$(dirname "$0")/.."

echo "==> Bản: $(git rev-parse --abbrev-ref HEAD) @ $(git rev-parse --short HEAD)"
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "!! Còn thay đổi chưa commit. Commit trước khi deploy." >&2
  exit 1
fi

echo "==> Kiểm tra SSH"
"${SSH[@]}" "$HOST" 'echo ok'

echo "==> Đồng bộ web vào $DIR"
"${SSH[@]}" "$HOST" "mkdir -p $DIR"
# Trang do build-content.mjs sinh (blog/<slug>/, tuyen-dung/<slug>/, sitemap.xml, llms.txt, manifest) được giữ lại
rsync -az --delete -e "ssh -i $KEY -p $PORT" \
  --exclude .git --exclude .gitignore --exclude .DS_Store --exclude .claude --exclude 'g5/proposals/' \
  --exclude CNAME --exclude README.md \
  --filter 'P /blog/*/' --filter 'P /tuyen-dung/*/' --filter 'P /sitemap.xml' --filter 'P /llms.txt' --filter 'P /.content-manifest.json' \
  ./ "$HOST:$DIR/"
"${SSH[@]}" "$HOST" "chown -R $APP_USER:$APP_USER $DIR && chmod -R u=rwX,go=rX $DIR"

if [ "${1:-}" = "--infra" ]; then
  echo "==> Cài nginx + timer"
  "${SSH[@]}" "$HOST" "set -e
    cp /etc/nginx/sites-available/innomation-vn /root/innomation-vn.nginx.bak-\$(date +%Y%m%d-%H%M%S)
    cp $DIR/infra/nginx/innomation-vn.conf /etc/nginx/sites-available/innomation-vn
    cp $DIR/infra/systemd/innomation-content.service $DIR/infra/systemd/innomation-content.timer /etc/systemd/system/
    systemctl daemon-reload
    systemctl enable --now innomation-content.timer"
fi

echo "==> Sinh nội dung từ Sanity"
"${SSH[@]}" "$HOST" 'systemctl start innomation-content.service && journalctl -u innomation-content.service -n 1 --no-pager -o cat'

echo "==> Kiểm tra và nạp lại nginx"
"${SSH[@]}" "$HOST" 'nginx -t && systemctl reload nginx'

echo "==> Kiểm tra trang"
for p in / /blog/ /tuyen-dung/ /demo/ /ve-innomation/ /sitemap.xml /llms.txt /robots.txt; do
  code=$("${SSH[@]}" "$HOST" "curl -s -o /dev/null -w '%{http_code}' --resolve innomation.vn:443:127.0.0.1 https://innomation.vn$p")
  echo "   $code  $p"
done
echo "==> Xong"

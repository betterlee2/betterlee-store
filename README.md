# Lee Naeun Profile Site

GitHub Pages로 바로 배포할 수 있도록 정리한 정적 사이트입니다.

## Files

- `index.html`
- `styles.css`
- `script.js`
- `CNAME`
- `.nojekyll`

## GitHub Pages 배포 방법

1. 이 폴더를 GitHub 저장소에 업로드합니다.
2. GitHub에서 `Settings > Pages`로 이동합니다.
3. `Build and deployment`를 `GitHub Actions`로 설정합니다.
4. 기본 브랜치에 push 하면 자동으로 배포됩니다.

## Custom Domain

- `CNAME` 파일에 `www.betterlee.store`가 포함되어 있습니다.
- GitHub Pages 설정 화면에서도 custom domain을 `www.betterlee.store`로 확인해 주세요.
- 도메인 DNS에서는 `www`를 GitHub Pages에 연결해야 합니다.

## Notes

- 이 프로젝트는 별도 빌드 없이 동작하는 정적 HTML 사이트입니다.
- GitHub Actions는 사이트에 필요한 파일만 골라서 Pages에 배포하도록 설정되어 있습니다.

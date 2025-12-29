# 배포 가이드

프로젝트가 완전히 준비되었습니다! 아래 방법 중 하나를 선택해서 배포하세요.

## 🚀 방법 1: GitHub Pages (권장)

### A. 완전 자동 배포 (가장 쉬움)

```bash
cd /home/user/engineer-progress-tracker
./auto-deploy.sh
```

**필요한 것:**
- GitHub Personal Access Token
  - https://github.com/settings/tokens/new
  - 권한: `repo` (모든 항목 체크)
  - 생성 후 토큰을 복사해두세요

**배포 후:**
- 1-2분 후 `https://YOUR_USERNAME.github.io/engineer-progress-tracker/` 에서 접속 가능

### B. 수동 배포

1. **GitHub에서 저장소 생성**
   ```
   https://github.com/new
   ```
   - Repository name: `engineer-progress-tracker`
   - Public 선택
   - **README, .gitignore, license 추가하지 않기**

2. **코드 푸시**
   ```bash
   cd /home/user/engineer-progress-tracker
   git remote add origin https://github.com/YOUR_USERNAME/engineer-progress-tracker.git
   git push -u origin main
   ```

3. **GitHub Pages 설정**
   - 저장소 페이지 > Settings > Pages
   - Source: "GitHub Actions" 선택
   - 자동으로 배포됩니다

4. **접속**
   - 1-2분 후: `https://YOUR_USERNAME.github.io/engineer-progress-tracker/`

---

## 🌐 방법 2: Vercel (대안)

```bash
cd /home/user/engineer-progress-tracker
vercel
```

- 로그인 프롬프트가 나타나면 GitHub/GitLab/Bitbucket 선택
- 프로젝트 설정 확인
- 배포 완료 후 URL 자동 생성 (예: `https://engineer-progress-tracker-xxx.vercel.app`)

---

## 🎯 방법 3: Netlify (대안)

```bash
cd /home/user/engineer-progress-tracker
npm run build
npx netlify-cli deploy --prod --dir=dist
```

- 로그인 프롬프트가 나타나면 계정 연결
- 배포 완료 후 URL 자동 생성

---

## ✅ 준비 완료 항목

- ✅ Vite + React + TypeScript 프로젝트
- ✅ Tailwind CSS 스타일링
- ✅ 진도 체크 기능 완성
- ✅ 회독 관리 시스템
- ✅ LocalStorage 자동 저장
- ✅ GitHub Actions 자동 배포 워크플로우
- ✅ 자동 배포 스크립트
- ✅ 빌드 완료 (dist 폴더)
- ✅ Git 저장소 초기화

---

## 📝 로컬에서 테스트

```bash
cd /home/user/engineer-progress-tracker
npm run dev
```

로컬 개발 서버: http://localhost:5173

---

## 🔧 문제 해결

### 푸시 실패 시

```bash
git remote -v  # Remote 확인
git remote set-url origin https://github.com/YOUR_USERNAME/engineer-progress-tracker.git
git push -u origin main
```

### 빌드 오류 시

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

**모든 것이 준비되었습니다!** 위 방법 중 하나를 선택해서 배포하세요.

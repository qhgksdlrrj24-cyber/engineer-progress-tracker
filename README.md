# 기술사 시험 진도 체크

기술사 시험 학습을 위한 진도 관리 웹 애플리케이션입니다.

## 주요 기능

- **범위별 학습 관리**: 1~10, 11~20 등 10개 단위로 학습 범위 관리
- **학습하기/문제풀기**: 각 범위별로 학습과 문제풀이 완료 체크
- **회독 관리**: 모든 범위 완료 시 자동으로 다음 회독 시작
- **자동 저장**: LocalStorage를 활용한 진도 자동 저장
- **진행률 시각화**: 범위별 진행률을 한눈에 확인

## 기술 스택

- React 18 + TypeScript
- Vite
- Tailwind CSS

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

## GitHub에 배포하기

### 방법 1: 완전 자동 배포 (권장)

```bash
./auto-deploy.sh
```

이 스크립트는 다음을 자동으로 수행합니다:
- GitHub 저장소 자동 생성
- 코드 자동 푸시
- GitHub Pages 자동 설정

**필요한 것:**
- GitHub Personal Access Token ([생성하기](https://github.com/settings/tokens/new))
  - 권한: `repo` (모든 권한 체크)

### 방법 2: 수동 배포

1. GitHub에서 저장소 생성
   - https://github.com/new 접속
   - Repository name: `engineer-progress-tracker`
   - Public 선택
   - README, .gitignore, license 추가하지 않기

2. 코드 푸시
```bash
git remote add origin https://github.com/YOUR_USERNAME/engineer-progress-tracker.git
git push -u origin main
```

3. GitHub Pages 설정
   - 저장소 Settings > Pages
   - Source를 "GitHub Actions"로 설정
   - 자동으로 배포됩니다

4. 접속
   - 약 1-2분 후: `https://YOUR_USERNAME.github.io/engineer-progress-tracker/`

## 사용 방법

1. **학습하기/문제풀기 체크**: 각 범위별로 학습과 문제풀이 완료 시 체크박스 클릭
2. **회독 완료**: 모든 범위의 학습과 문제풀이를 완료하면 "다음 회독 시작하기" 버튼이 표시됩니다
3. **초기화**: 전체 진도를 초기화하려면 "전체 초기화" 버튼을 클릭

## 라이선스

MIT

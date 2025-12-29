#!/bin/bash

echo "========================================"
echo "기술사 시험 진도 체크 앱 배포"
echo "========================================"
echo ""

# GitHub 저장소가 생성되었는지 확인
read -p "GitHub 저장소를 생성하셨나요? (y/n): " answer
if [ "$answer" != "y" ]; then
    echo ""
    echo "먼저 GitHub에서 저장소를 생성해주세요:"
    echo "1. https://github.com/new 접속"
    echo "2. Repository name: engineer-progress-tracker"
    echo "3. Public 선택"
    echo "4. README, .gitignore, license 추가하지 않기"
    echo "5. 'Create repository' 클릭"
    echo ""
    echo "저장소 생성 후 다시 이 스크립트를 실행해주세요."
    exit 1
fi

echo ""
echo "GitHub에 푸시 중..."

# Remote가 이미 설정되어 있는지 확인
if git remote get-url origin &> /dev/null; then
    echo "Remote가 이미 설정되어 있습니다."
else
    read -p "GitHub 사용자명을 입력하세요: " username
    git remote add origin "https://github.com/$username/engineer-progress-tracker.git"
fi

# 푸시
if git push -u origin main; then
    echo ""
    echo "✓ 코드 푸시 완료!"
    echo ""
    echo "이제 GitHub Pages 설정을 완료해주세요:"
    echo "1. GitHub 저장소 페이지로 이동"
    echo "2. Settings > Pages 메뉴 선택"
    echo "3. Source를 'GitHub Actions'로 설정"
    echo "4. 잠시 기다리면 자동으로 배포됩니다"
    echo ""
    echo "배포 완료 후 접속 URL:"
    read -p "GitHub 사용자명을 입력하세요: " username
    echo "https://$username.github.io/engineer-progress-tracker/"
    echo ""
    echo "✓ 모든 설정 완료!"
else
    echo ""
    echo "✗ 푸시 실패. Remote URL을 확인해주세요."
    echo ""
    echo "수동으로 푸시하려면:"
    echo "git remote set-url origin https://github.com/YOUR_USERNAME/engineer-progress-tracker.git"
    echo "git push -u origin main"
    exit 1
fi

#!/bin/bash

echo "========================================"
echo "기술사 시험 진도 체크 앱 자동 배포"
echo "========================================"
echo ""
echo "이 스크립트는 GitHub 저장소를 자동으로 생성하고 배포합니다."
echo ""

# GitHub 사용자명 입력
read -p "GitHub 사용자명을 입력하세요: " username

# GitHub Personal Access Token 입력
echo ""
echo "GitHub Personal Access Token이 필요합니다."
echo "토큰 생성: https://github.com/settings/tokens/new"
echo "권한: repo (모든 권한 체크)"
echo ""
read -sp "GitHub Personal Access Token을 입력하세요: " token
echo ""
echo ""

if [ -z "$token" ]; then
    echo "✗ 토큰이 입력되지 않았습니다."
    exit 1
fi

# GitHub API로 저장소 생성
echo "저장소 생성 중..."
response=$(curl -s -X POST \
    -H "Authorization: token $token" \
    -H "Accept: application/vnd.github.v3+json" \
    https://api.github.com/user/repos \
    -d "{\"name\":\"engineer-progress-tracker\",\"description\":\"기술사 시험 학습 진도 관리 웹 애플리케이션\",\"private\":false}")

# 저장소 생성 성공 확인
if echo "$response" | grep -q "\"full_name\""; then
    echo "✓ 저장소 생성 완료!"
elif echo "$response" | grep -q "name already exists"; then
    echo "✓ 저장소가 이미 존재합니다."
else
    echo "✗ 저장소 생성 실패:"
    echo "$response" | grep -o "\"message\":\"[^\"]*\""
    exit 1
fi

echo ""
echo "코드 푸시 중..."

# Remote 설정
git remote remove origin 2>/dev/null
git remote add origin "https://$token@github.com/$username/engineer-progress-tracker.git"

# 푸시
if git push -u origin main; then
    echo ""
    echo "✓ 코드 푸시 완료!"
    echo ""

    # GitHub Pages API로 자동 설정
    echo "GitHub Pages 설정 중..."
    pages_response=$(curl -s -X POST \
        -H "Authorization: token $token" \
        -H "Accept: application/vnd.github.v3+json" \
        "https://api.github.com/repos/$username/engineer-progress-tracker/pages" \
        -d '{"source":{"branch":"main","path":"/"}}')

    echo ""
    echo "========================================"
    echo "✓ 모든 배포 작업 완료!"
    echo "========================================"
    echo ""
    echo "배포 진행 상황: https://github.com/$username/engineer-progress-tracker/actions"
    echo ""
    echo "약 1-2분 후 다음 URL에서 접속 가능합니다:"
    echo "https://$username.github.io/engineer-progress-tracker/"
    echo ""
else
    echo ""
    echo "✗ 푸시 실패. 다시 시도해주세요."
    exit 1
fi

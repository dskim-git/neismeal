# Netlify 배포 가이드

이 문서는 NEIS 급식 조회 웹앱을 Netlify에 배포하는 방법을 안내합니다.

## 📋 사전 준비

1. **GitHub 계정** - 코드를 GitHub 저장소에 업로드
2. **Netlify 계정** - https://www.netlify.com 에서 무료로 가입 가능 (GitHub 계정으로 로그인 가능)

## 🚀 배포 단계

### 1단계: GitHub 저장소에 코드 업로드

#### 방법 1: GitHub Desktop 사용 (초보자 권장)
1. GitHub Desktop 다운로드: https://desktop.github.com
2. GitHub Desktop 실행 후 로그인
3. "File" > "Add Local Repository" 선택
4. 프로젝트 폴더 선택: `c:\git-practice\neismeal`
5. "Publish repository" 버튼 클릭
6. 저장소 이름 입력 (예: `neismeal-app`)
7. "Publish repository" 클릭

#### 방법 2: Git CLI 사용
```bash
# GitHub에서 새 저장소 생성 후 (예: neismeal-app)
git remote add origin https://github.com/사용자이름/neismeal-app.git
git branch -M main
git push -u origin main
```

### 2단계: Netlify에 배포

#### A. Netlify에서 직접 배포 (권장)

1. **Netlify 로그인**
   - https://app.netlify.com 접속
   - "Log in" 클릭 → GitHub 계정으로 로그인

2. **새 사이트 추가**
   - "Add new site" 버튼 클릭
   - "Import an existing project" 선택

3. **GitHub 연결**
   - "Deploy with GitHub" 선택
   - GitHub 저장소 권한 승인
   - 배포할 저장소 선택 (예: `neismeal-app`)

4. **빌드 설정 확인**
   - Netlify가 자동으로 `netlify.toml` 파일을 감지합니다
   - 설정이 자동으로 채워짐:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - "Deploy site" 버튼 클릭

5. **배포 완료**
   - 약 1-2분 후 배포 완료
   - 자동 생성된 URL로 접속 가능 (예: `https://random-name-123456.netlify.app`)
   - "Site settings" > "Domain management"에서 사이트 이름 변경 가능

#### B. Netlify CLI 사용 (선택사항)

```bash
# Netlify CLI 설치
npm install -g netlify-cli

# Netlify 로그인
ntl login

# 프로젝트 초기화 및 배포
ntl init
ntl deploy --prod
```

## 🔧 배포 후 설정

### 커스텀 도메인 설정 (선택사항)
1. Netlify 대시보드에서 사이트 선택
2. "Domain settings" 클릭
3. "Add custom domain" 클릭
4. 도메인 입력 및 DNS 설정 안내에 따라 진행

### 자동 배포 설정
- GitHub 저장소에 코드를 푸시하면 자동으로 재배포됩니다
- 별도 설정 불필요 (이미 netlify.toml에 설정됨)

## 📝 주요 파일 설명

### `netlify.toml`
Netlify 배포 설정 파일입니다:
- 빌드 명령어: `npm run build`
- 배포 디렉토리: `dist`
- SPA 라우팅 설정 포함
- Node.js 버전: 18

### `.gitignore`
Git에 커밋하지 않을 파일 목록:
- `node_modules/`
- `dist/`
- `.env.local`

## 🔍 문제 해결

### 빌드 실패 시
1. Netlify 배포 로그 확인
2. 로컬에서 `npm run build` 실행하여 빌드 오류 확인
3. `package-lock.json` 또는 `npm-lock.json`이 저장소에 있는지 확인

### 사이트가 표시되지 않을 때
1. Netlify 배포 로그에서 "Published" 상태 확인
2. 브라우저 캐시 삭제 후 재시도
3. 개발자 도구(F12) 콘솔에서 에러 확인

### CORS 오류
- NEIS API는 공개 API이므로 CORS 문제가 없어야 합니다
- 문제 발생 시 NEIS API 키 확인

## 📞 지원

- Netlify 문서: https://docs.netlify.com
- Netlify 커뮤니티: https://answers.netlify.com
- NEIS API 문서: https://open.neis.go.kr

## ✅ 체크리스트

배포 전 확인사항:
- [ ] GitHub 저장소에 코드 업로드 완료
- [ ] Netlify 계정 생성 완료
- [ ] GitHub와 Netlify 연결 완료
- [ ] 배포 성공 및 사이트 접속 확인

배포 후 확인사항:
- [ ] 웹사이트가 정상적으로 로드되는지 확인
- [ ] 교육청 선택 기능 작동 확인
- [ ] 학교 검색 기능 작동 확인
- [ ] 급식 정보 조회 기능 작동 확인
- [ ] 모바일에서도 정상 작동 확인

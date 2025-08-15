## JUJU Calendar — 나만의 캘린더 웹

하루 Todo로 동기부여하고, 캘린더에 내 일상을 기록하는 개인용 웹 애플리케이션입니다.<br/>
월/주/일 캘린더 보기, 할 일 관리, 간단한 일기/메모, 프로필 관리, 카카오/일반 로그인 등의 기능을 제공합니다.

> 본 프로젝트는 React(Create React App) 기반 프론트엔드, Node.js(Express) 서버로 구성되어 있습니다.

### 주요 기능
- **캘린더**: FullCalendar 기반 월/주/일 보기, 오늘 강조, 일정/기록 관리
- **Todo**: 할 일 추가/수정/삭제, 완료 체크, 색상/기간 설정
- **일기/메모**: 날짜별 메모 작성(간단 기록)
- **계정/프로필**:
    - 일반 로그인/회원가입, 비밀번호 찾기(이메일 발송)
    - 닉네임/비밀번호 변경
    - 프로필 사진 업로드(Multer, 정적 `/uploads` 제공)
- **소셜 로그인(실험)**: 카카오 로그인 UI 흐름 포함
- **친구(실험)**: 친구 추가/모달 등 UI 구성 요소 포함

### 기술 스택
- **Frontend**: React 18, React Router, Axios, Styled-Components, React Hook Form, FullCalendar, Framer Motion, React-Toastify 등
- **Backend(샘플 서버)**: Node.js, Express, CORS, Multer(업로드), Nodemailer(이메일), dotenv

## 빠른 시작

### 1) 프론트엔드 실행
필수 요건: Node.js 18+ / npm

```bash
npm install
npm start
```

- 개발 서버: `http://localhost:3000`

### 2) 백엔드(샘플 API 서버) 실행
`server/` 폴더에는 간단한 Express 서버가 포함되어 있습니다. 메모리 저장 방식으로 동작하므로 학습/개발용입니다.

1) 의존성 설치
```bash
cd server
npm install express cors multer nodemailer dotenv
```

2) 환경 변수 파일 생성(`server/.env`)
```bash
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

3) 서버 실행
```bash
node app.js
```

- API 서버: `http://localhost:8080`

참고: 현재 프론트엔드 일부 요청은 `http://localhost:8080`으로 하드코딩되어 있습니다.<br/>
필요 시 프록시 설정(CRA의 `proxy`) 또는 환경 변수를 도입해 변경할 수 있습니다.

## 스크립트
- **개발**: `npm start`
- **테스트**: `npm test`
- **빌드**: `npm run build`

## 폴더 구조(요약)
```
JUJU_project_frontend/
├─ public/               # 정적 리소스
├─ src/                  # React 소스
│  ├─ pages/             # 라우팅 페이지(메인, 설정, 로그인, 다이어리 등)
│  ├─ components/        # 컴포넌트(캘린더/모달/설정/친구 등)
│  └─ assets/            # 이미지/폰트 등
└─ server/               # 샘플 Express 서버(업로드/인증/이메일/ToDo 등)
```

## API 개요(샘플 서버)
- **인증/계정**
    - `POST /api/register` 회원가입
    - `POST /api/login` 로그인
    - `POST /api/forgot-password` 비밀번호 찾기(임시 비밀번호 이메일 발송)
    - `POST /api/send-email-verification` 이메일 인증 코드 발송
    - `POST /api/verify-email-code` 이메일 인증 코드 검증
    - `POST /api/changePassword` 비밀번호 변경
    - `POST /api/changeNickname` 닉네임 변경
- **프로필**
    - `POST /api/uploadProfilePicture` 프로필 사진 업로드(FormData, 필드명: `profilePicture`)
    - `GET /uploads/...` 업로드된 파일 정적 제공
- **할 일(Todo)**
    - `GET /api/todo` 목록 조회
    - `POST /api/todo` 생성
    - `PUT /api/todo/:id` 수정
    - `DELETE /api/todo/:id` 삭제

## 빌드 및 배포
프론트엔드 정적 빌드:
```bash
npm run build
```
생성된 `build/` 폴더를 정적 호스팅(Vercel, Netlify, GitHub Pages 등)에 배포할 수 있습니다.
<br/>백엔드 서버는 별도의 호스팅/배포가 필요합니다.

## 라이선스
사내/개인 학습용 예제로 사용 중입니다. 별도 고지 전까지 외부 배포/상용 사용을 지양해 주세요.

## 커밋 예시
```bash
git add README.md
git commit -m "docs: 프로젝트 README 정리"
git push origin <YOUR_BRANCH_NAME>
```

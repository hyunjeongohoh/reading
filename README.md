# Reading Link

고1 영어 독해 수업용 React + Vite 앱입니다. 학습 코드와 점수는 브라우저 메모리에만 존재합니다. 새로고침하면 사라집니다. 제출이나 교사 대시보드는 없습니다.

## 처음 배포하기

GitHub는 수업 자료와 코드를 보관하고, Netlify는 그 자료로 학생이 접속할 웹사이트를 만듭니다. 아래 방법은 PC에 개발 프로그램을 설치할 필요가 없습니다.

1. [GitHub 저장소](https://github.com/hyunjeongohoh/reading)에 로그인합니다. 왼쪽 위 브랜치가 **main**인지, 파일 목록에 `package.json`, `package-lock.json`, `netlify.toml`, `passages.json`이 있는지 확인합니다. 이미 있는 저장소를 그대로 사용합니다.
2. [Netlify](https://app.netlify.com/)에 가입하거나 로그인합니다. 팀의 **Projects → Add new project → Import an existing project**를 선택합니다.
3. **GitHub**를 선택합니다. 접근 권한을 요청하면 **Only select repositories**에서 **hyunjeongohoh/reading**만 허용합니다. 저장소 목록에서 **reading**을 클릭합니다. 목록에 없다면 GitHub 계정과 Netlify의 저장소 접근 권한을 확인합니다.
4. 프로젝트 이름을 정하고 아래 설정을 확인합니다. 저장소의 `netlify.toml`에 빌드 명령과 출력 폴더가 지정되어 있습니다.

| 설정 | 값 |
| --- | --- |
| Branch to deploy | `main` |
| Base directory | 비워 두기 (저장소 최상위) |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js | 설정 파일에서 24 지정 |
| API 키와 추가 환경 변수 | 입력할 값 없음 |

5. **Deploy** 버튼을 누르고 **Deploys**에서 최신 배포가 **Published** 상태가 될 때까지 기다립니다. 실패하면 해당 배포의 로그에서 첫 오류와 위 설정을 확인합니다.
6. 프로젝트의 **Production URL**을 열고 임의 코드로 한 문항을 풀어 봅니다. 학생에게는 이 주소를 공유합니다. 프로젝트 관리 화면이나 GitHub 편집 주소는 교사용입니다.

공식 안내는 [Netlify 프로젝트 가져오기](https://docs.netlify.com/manage/projects/add-new-project/)와 [Vite 설정](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/)에서 확인할 수 있습니다.

## 지문을 고치고 같은 주소로 재배포하기

1. GitHub의 [passages.json](https://github.com/hyunjeongohoh/reading/blob/main/passages.json)을 열고 연필 모양 **Edit this file**을 누릅니다. 아래 자료 작성 규칙에 맞게 수정합니다.
2. **Commit changes**를 누르고 변경 설명을 적습니다. 예를 들어 `1학년 3월 수업 지문 교체`라고 입력합니다. main에 직접 저장할 수 있다면 해당 옵션을 선택하고 확정합니다. 보호된 브랜치라면 새 브랜치에 저장한 뒤 Pull Request를 열고 관리자가 main에 병합해야 합니다. [GitHub 파일 편집 안내](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files)
3. GitHub와 연결된 Netlify에서 자동 배포가 켜져 있으면 main 변경으로 다시 빌드됩니다. **Deploys**에서 방금 적은 변경 설명과 배포 성공 여부를 확인합니다. 새 배포가 없다면 연결된 저장소와 배포 브랜치를 확인합니다.
4. 기존 수업 주소를 새 창에서 열고 지문 제목, 문항 수, 정답을 확인합니다. JSON 문법 오류가 있어도 빌드 자체는 성공할 수 있습니다. 자료 경고가 보이면 아래 규칙에 맞게 수정해 다시 저장합니다. 새로고침하면 학생의 진행 기록이 사라지므로 수업 전에 수정하세요.

## PC에서 빌드하거나 오프라인으로 사용하기

[Node.js 24](https://nodejs.org/)와 함께 설치되는 npm을 사용합니다. [GitHub 저장소](https://github.com/hyunjeongohoh/reading)의 **Code → Download ZIP**으로 내려받아 압축을 풀고 `package.json`이 있는 폴더에서 터미널을 엽니다. 처음에는 `npm ci`로 패키지를 설치합니다. 개발 화면은 `npm run dev`로 실행합니다.

수업 자료를 수정한 뒤 다음 명령을 순서대로 실행합니다.

```sh
npm run build
node offline.mjs
```

학생에게는 새로 생성된 **dist/Reading-Link.html** 한 파일을 전달하세요. 브라우저로 열면 인터넷 없이 작동합니다. 이전에 배포한 HTML에는 수정 내용이 자동 반영되지 않습니다.

## 지문 추가 및 교체

1. 루트의 [passages.json](./passages.json)을 UTF-8로 엽니다. 가장 바깥의 대괄호 안에 지문들이 순서대로 들어 있습니다.
2. 추가할 때는 기존 지문 객체 전체를 복제하고 앞 지문과 쉼표로 구분합니다. 교체할 때는 해당 객체만 수정합니다. 마지막 항목 뒤에는 쉼표를 붙이지 않습니다.
3. 지문마다 고유한 문자열 `id`, 선택 메뉴에 표시할 `title`, 전체 영어 지문 `text`, 문항 배열 `questions`를 채웁니다. 전체 지문에는 출제하지 않을 문장도 포함할 수 있습니다.
4. 문항은 두 개 이상 필요합니다. 아래 형식으로 작성하고 영어 문장은 대소문자, 공백, 문장부호까지 전체 지문에서 그대로 복사합니다. 같은 지문 안에서 문항 ID, 영어 문장, 해석은 각각 중복되지 않아야 합니다.

```json
{
  "id": "garden-1",
  "english": "Our school turned an empty parking lot into a small garden.",
  "korean": "우리 학교는 빈 주차장을 작은 정원으로 바꾸었다.",
  "hint": "turn A into B는 A를 B로 바꾼다는 뜻이에요.",
  "explanation": "주차장이 정원으로 바뀌었어요.",
  "reviewed": false
}
```

5. **교사가 단서와 해설을 모두 확인한 문항만** `"reviewed": true`로 변경합니다. 내용을 고칠 때는 다시 false로 바꾸고 재검토합니다. 예시 문항은 모두 미검토 상태입니다. 검토 여부는 교사가 직접 지정하며 인증 절차는 없습니다.
6. 필수 텍스트 누락이나 중복이 있으면 해당 지문이 제외됩니다. JSON 문법이 잘못되면 전체 목록을 읽을 수 없습니다. 시작 화면에서 안내 문구와 지문 수를 확인하세요.

## 채점

- 영어와 한국어 중 어느 쪽을 먼저 선택해도 됩니다. 첫 오답에는 영어 문장이 선택된 상태로 남습니다. 두 번째 오답에는 정답을 공개합니다. 단서와 해설은 검토가 완료된 문항에만 표시합니다.
- 최초 정답률은 첫 시도에 맞힌 문항 수를 전체 문항 수로 나눈 백분율입니다. 재시도해서 맞힌 문항도 최초 오답 목록에 포함됩니다.
- 오답만 다시 풀기는 매번 최초 오답 전체를 대상으로 합니다. 오답이 하나이면 다른 해석 하나를 보기로 추가합니다. 재도전 점수는 이번 재도전에서 첫 시도에 맞힌 비율입니다. 전체 다시 풀기는 최초 점수도 초기화합니다.

## 검증

배포 준비 시 기본 자료로 진행한 검사 결과입니다.

| 항목 | 결과 |
| --- | --- |
| Windows, Node 24, npm 11에서 새 폴더에 npm ci 후 npm run build | 통과, dist 생성 |
| npm test | 채점 및 오류 처리 3개 통과 |
| Chrome 375px에서 정적 배포본과 오프라인 파일 | 지문 선택, 오답 재도전, 점수 구분, 초기화, 가로 넘침 검사 통과 |
| 배포본에 netlify.toml의 콘텐츠 보안 정책을 모의 적용 | 테스트 중 허용된 정적 파일 외 요청 없음. 결과 화면에서 쿠키, 로컬·세션 저장소, IndexedDB 비어 있음 |
| 앱 소스 점검 | API 키, 학습 정보 저장·전송 코드, 별도 서버 의존성 발견되지 않음 |
| Netlify 실제 빌드, 운영 주소 접속, 운영 헤더, 자동 재배포 | 미확인 |
| 실제 스마트폰 및 다른 브라우저, 호스팅 업체 로그 설정 | 미확인 |

`npm test`로 채점 로직을 검사합니다. Chrome이 설치된 환경에서 빌드 후 `node mobile.mjs --dist`로 배포 파일을, 오프라인 파일 생성 후 `node mobile.mjs`로 단일 파일을 검사합니다. 이 테스트는 두 번째 예시 지문이 미검토 상태인 기본 자료를 사용합니다.

## 개인정보와 공개 범위

앱은 React와 Vite로 만든 정적 파일만 사용합니다. Node.js는 빌드 도구입니다. 별도 앱 서버, DB, 로그인, AI 서비스 키가 필요하지 않습니다. 학생에게 실명, 학번, 연락처 대신 임의 코드를 사용하도록 안내하세요. 학습 코드를 주소에 넣지 마세요.

지문과 정답, 미검토 단서와 해설도 빌드 파일에 포함됩니다. 검토 표시는 수업 화면에서만 노출을 제어합니다. 공개 가능한 자료만 입력하세요. 사이트 접속 시 파일을 받기 위한 요청은 호스팅 업체에 전달됩니다. 호스팅 업체의 접속 로그는 앱의 학습 기록과 별개입니다.

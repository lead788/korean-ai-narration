# korean-ai-narration — 한국어 AI 내레이션(TTS) 음성 생성 (Korean AI narration text-to-speech)

[![npm](https://img.shields.io/npm/v/korean-ai-narration.svg)](https://www.npmjs.com/package/korean-ai-narration) [![license](https://img.shields.io/npm/l/korean-ai-narration.svg)](LICENSE)

**한국어 글을 자연스러운 내레이션 음성(MP3)과 자막으로 만드는 Node.js 라이브러리.** Turn Korean text into natural narration audio (MP3) with subtitles.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration) · [개발가이드](https://apick.app/dev_guide/ttsjobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-ai-narration
```

```js
const { createNarration } = require('korean-ai-narration');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await createNarration({ text: 'sample-text' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await createNarration({ text: 'sample-text' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**내레이션 음성 생성 접수** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/tts/jobs/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"sample-text"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/tts/jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"sample-text"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [내레이션 음성 생성 접수 개발가이드](https://apick.app/dev_guide/ttsjobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-ai-narration` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-ai-narration').createNarration({'text':'sample-text'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { createNarration } = require('korean-ai-narration');

const result = await createNarration({ text: 'sample-text' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `createNarration()` | 내레이션 음성 생성 접수 | 글자 수 기준 견적, 실제 사용량만 차감 |
| `getNarration()` | 내레이션 작업 상태 조회 | 개발가이드 참고 |
| `downloadNarrationAudio()` | 완성된 MP3 음성 내려받기 | 개발가이드 참고 |
| `downloadNarrationSubtitles()` | 완성된 자막(ASS) 내려받기 | 개발가이드 참고 |
| `waitForNarration(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `createNarration(input, options?)` — 내레이션 음성 생성 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 조건부 | 읽을 대본입니다. `text`와 `utterances` 중 하나만 보냅니다. |
| `voice_id` | string | 선택 | 목소리 ID입니다. 생략하면 엔진 기본 목소리입니다. |
| `style` | string | 선택 | 낭독 스타일 문장(최대 1,000자)입니다. |
| `emotion` | string | 선택 | 감정 표현입니다. 허용값은 위 옵션 표를 보세요. |
| `tone` | string | 선택 | 용도·톤입니다. |
| `accent` | string | 선택 | 억양입니다. 기본 `standard`. |
| `pace` | number | 선택 | 말 속도 배율 0.5~2.0, 기본 1. |
| `pitch` | number | 선택 | 음높이 -12~12 반음, 기본 0. |
| `volume_gain_db` | number | 선택 | 음량 보정 -12~12 dB, 기본 0. |
| `normalize_text` | boolean | 선택 | 표기 정규화 사용 여부입니다. 기본 `true`. |
| `multi_speaker` | boolean | 선택 | `true`이면 `speakers`의 화자 2명 이상으로 대화를 만듭니다. JSON 본문으로 보내세요. |
| `speakers` | object | 선택 | 화자 이름 → `{voice_id, style, emotion, tone, accent, pace, pitch, volume_gain_db}`. 최대 8명. JSON 본문으로 보내세요. |
| `utterances` | array | 조건부 | 발화 목록(1~100개)입니다. `text`와 함께 보내지 않습니다. |

### `getNarration(input, options?)` — 내레이션 작업 상태 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

### `downloadNarrationAudio(input, options?)` — 완성된 MP3 음성 내려받기

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

응답 예시:

```json
// audio/mpeg 파일 본문(Buffer)을 돌려줍니다.
```

### `downloadNarrationSubtitles(input, options?)` — 완성된 자막(ASS) 내려받기

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |

응답 예시:

```json
// 자막 파일 본문을 돌려줍니다.
```

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 접수형 작업 기다리기 — `waitForNarration`

```js
const { createNarration, waitForNarration } = require('korean-ai-narration');
const accepted = await createNarration({ text: 'sample-text' });
const result = await waitForNarration(accepted.data.job_id);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

`createNarration` 으로 글과 목소리를 보내 작업을 접수하면 job_id 를 받습니다. `waitForNarration` 이 작업이 끝날 때까지 기다린 뒤 결과를 돌려주고, `downloadNarrationAudio` 로 MP3 를 받습니다.

**어떤 상황에 쓰나요?**

영상 내레이션, 안내 방송, 오디오북, 뉴스 낭독처럼 한국어 글을 음성 파일로 만들어야 할 때 씁니다.

**요금은 어떻게 정해지나요?**

글자 수와 선택 옵션으로 견적이 정해지고, 실제 사용량만 차감됩니다. 자세한 내용은 개발가이드를 참고하세요.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-stt | [npm](https://www.npmjs.com/package/korean-stt) | [GitHub](https://github.com/lead788/korean-stt) |
| korean-text-summary | [npm](https://www.npmjs.com/package/korean-text-summary) | [GitHub](https://github.com/lead788/korean-text-summary) |

## 링크

- [개발가이드](https://apick.app/dev_guide/ttsjobs?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ai-narration)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT

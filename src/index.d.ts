export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CreateNarrationInput {
	/** 읽을 대본입니다. `text`와 `utterances` 중 하나만 보냅니다. */
	text?: string;
	/** 목소리 ID입니다. 생략하면 엔진 기본 목소리입니다. */
	voice_id?: string;
	/** 낭독 스타일 문장(최대 1,000자)입니다. */
	style?: string;
	/** 감정 표현입니다. 허용값은 위 옵션 표를 보세요. */
	emotion?: string;
	/** 용도·톤입니다. */
	tone?: string;
	/** 억양입니다. 기본 `standard`. */
	accent?: string;
	/** 말 속도 배율 0.5~2.0, 기본 1. */
	pace?: number;
	/** 음높이 -12~12 반음, 기본 0. */
	pitch?: number;
	/** 음량 보정 -12~12 dB, 기본 0. */
	volume_gain_db?: number;
	/** 표기 정규화 사용 여부입니다. 기본 `true`. */
	normalize_text?: boolean;
	/** `true`이면 `speakers`의 화자 2명 이상으로 대화를 만듭니다. JSON 본문으로 보내세요. */
	multi_speaker?: boolean;
	/** 화자 이름 → `{voice_id, style, emotion, tone, accent, pace, pitch, volume_gain_db}`. 최대 8명. JSON 본문으로 보내세요. */
	speakers?: unknown;
	/** 발화 목록(1~100개)입니다. `text`와 함께 보내지 않습니다. */
	utterances?: unknown;
}
/** 내레이션 음성 생성 접수 */
export function createNarration(input: CreateNarrationInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNarrationInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 내레이션 작업 상태 조회 */
export function getNarration(input: GetNarrationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface DownloadNarrationAudioInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 완성된 MP3 음성 내려받기 */
export function downloadNarrationAudio(input: DownloadNarrationAudioInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DownloadNarrationSubtitlesInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 완성된 자막(ASS) 내려받기 */
export function downloadNarrationSubtitles(input: DownloadNarrationSubtitlesInput, options?: ApickOptions): Promise<ApickResponse>;

export function waitForNarration(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	createNarration(input: CreateNarrationInput, options?: ApickOptions): Promise<ApickResponse>;
	getNarration(input: GetNarrationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	downloadNarrationAudio(input: DownloadNarrationAudioInput, options?: ApickOptions): Promise<ApickResponse>;
	downloadNarrationSubtitles(input: DownloadNarrationSubtitlesInput, options?: ApickOptions): Promise<ApickResponse>;
	waitForNarration(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof createNarration;
export default main;

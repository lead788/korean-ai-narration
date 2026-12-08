'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	createNarration: { path: "/rest/tts/jobs", method: "POST" },
	getNarration: { path: "/rest/tts/jobs/{job_id}", method: "GET" },
	downloadNarrationAudio: { path: "/rest/tts/jobs/{job_id}/result", method: "GET" },
	downloadNarrationSubtitles: { path: "/rest/tts/jobs/{job_id}/subtitles", method: "GET" },
};

/** 내레이션 음성 생성 접수 */
function createNarration(input, options) {
	return request(OPS.createNarration, input, options);
}

/** 내레이션 작업 상태 조회 */
function getNarration(input, options) {
	return request(OPS.getNarration, input, options);
}

/** 완성된 MP3 음성 내려받기 */
function downloadNarrationAudio(input, options) {
	return request(OPS.downloadNarrationAudio, input, options);
}

/** 완성된 자막(ASS) 내려받기 */
function downloadNarrationSubtitles(input, options) {
	return request(OPS.downloadNarrationSubtitles, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNarration(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNarration({ job_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		createNarration: bind(createNarration),
		getNarration: bind(getNarration),
		downloadNarrationAudio: bind(downloadNarrationAudio),
		downloadNarrationSubtitles: bind(downloadNarrationSubtitles),
		waitForNarration: function (id, options) { return waitForNarration(id, Object.assign({}, base, options)); },
	};
}

module.exports = createNarration;
module.exports.default = createNarration;
Object.assign(module.exports, { createNarration, getNarration, downloadNarrationAudio, downloadNarrationSubtitles, waitForNarration, createClient, ApickError });

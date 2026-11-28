import * as e from "react";
import t, { cloneElement as n, createContext as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useImperativeHandle as c, useLayoutEffect as l, useRef as u, useState as d } from "react";
import { createPortal as f } from "react-dom";
import { ArrowRightFromLineIcon as p, ArrowRightLeftIcon as m, BookIcon as h, BookmarkIcon as g, BrainCircuitIcon as _, BugIcon as v, CalculatorIcon as y, CalendarIcon as b, CalendarsIcon as x, CarIcon as S, CheckIcon as C, ChevronDownIcon as w, ChevronRightIcon as T, CircleQuestionMarkIcon as E, ClockIcon as D, CodeIcon as O, CopyIcon as k, ExternalLinkIcon as A, EyeIcon as j, FileIcon as M, FilmIcon as N, FlagIcon as P, FolderIcon as F, Gamepad2Icon as I, GemIcon as L, GlobeIcon as R, GpuIcon as ee, HistoryIcon as z, HomeIcon as B, LayersIcon as V, LayoutListIcon as H, LoaderCircleIcon as U, MenuIcon as te, Minimize2Icon as W, MusicIcon as ne, PaletteIcon as re, PanelLeftCloseIcon as ie, PanelLeftOpenIcon as ae, PenIcon as oe, PenToolIcon as se, PlusIcon as ce, SearchIcon as le, SettingsIcon as ue, SquareIcon as de, TableIcon as fe, TerminalIcon as pe, TextAlignJustifyIcon as me, TrashIcon as he, XIcon as ge, ZapIcon as _e } from "lucide-react";
// \0rolldown/runtime.js
var ve = Object.create, ye = Object.defineProperty, be = Object.getOwnPropertyDescriptor, xe = Object.getOwnPropertyNames, Se = Object.getPrototypeOf, Ce = Object.prototype.hasOwnProperty, we = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Te = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) ye(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || ye(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, Ee = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of xe(t)) !Ce.call(e, i) && i !== n && (r = be(t, i), ye(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, De = (e, t, n) => (n = e == null ? {} : ve(Se(e)), Ee(t || !e || !e.__esModule || !Ce.call(e, "default") ? ye(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Oe = /* @__PURE__ */ we(((t, n) => {
	n.exports = Object.prototype.hasOwnProperty.call(e, "module.exports") ? e["module.exports"] : { ...e };
})), ke = /* @__PURE__ */ we(((e) => {
	var t = Oe().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	e.c = function(e) {
		return t.H.useMemoCache(e);
	};
})), Ae = /* @__PURE__ */ we(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = Oe().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		e.c = function(e) {
			var n = t.H;
			return n === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), n.useMemoCache(e);
		};
	})();
})), G = (/* @__PURE__ */ we(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? ke() : Ae();
})))(), je = {
	View: "intuition_View_6AQqW",
	fadeIn: "intuition_fadeIn_rQbgx",
	tooltip: "intuition_tooltip_qcoA5",
	borderOnFocus: "intuition_borderOnFocus_iqTYm",
	horizontal: "intuition_horizontal_GaOhD",
	absolute: "intuition_absolute_zIDXR",
	sticky: "intuition_sticky_AmtlT",
	opacityOnPress: "intuition_opacityOnPress_4Lu0X",
	zindex_1: "intuition_zindex_1_ghv61",
	zindex_2: "intuition_zindex_2_sBlyw",
	zindex_3: "intuition_zindex_3_BFAiL",
	flex: "intuition_flex_zTRZM",
	wrap: "intuition_wrap_urSKj",
	heavyShadow: "intuition_heavyShadow_sYUt8",
	shadow: "intuition_shadow_WwfxE",
	pointer: "intuition_pointer_CrxDy"
}, Me = {
	"red-0": "intuition_red-0_jhGdH",
	"red-1": "intuition_red-1_yUDwc",
	"red-2": "intuition_red-2_-VgZm",
	"red-3": "intuition_red-3_xULBD",
	"red-4": "intuition_red-4_4jQqw",
	"red-5": "intuition_red-5_BwFqi",
	"red-6": "intuition_red-6_1T5RH",
	"red-7": "intuition_red-7_C8VSh",
	"red-8": "intuition_red-8_48Ear",
	"red-9": "intuition_red-9_Ra6sk",
	"pink-0": "intuition_pink-0_KToEp",
	"pink-1": "intuition_pink-1_7KiDL",
	"pink-2": "intuition_pink-2_Uiwde",
	"pink-3": "intuition_pink-3_Ek1n7",
	"pink-4": "intuition_pink-4_pOlV3",
	"pink-5": "intuition_pink-5_0RBCx",
	"pink-6": "intuition_pink-6_pfnr7",
	"pink-7": "intuition_pink-7_XgfDW",
	"pink-8": "intuition_pink-8_1AHxd",
	"pink-9": "intuition_pink-9_6uFMp",
	"grape-0": "intuition_grape-0_37-77",
	"grape-1": "intuition_grape-1_3Drf3",
	"grape-2": "intuition_grape-2_FeM6I",
	"grape-3": "intuition_grape-3_fFwmN",
	"grape-4": "intuition_grape-4_PS8Hc",
	"grape-5": "intuition_grape-5_OXjCg",
	"grape-6": "intuition_grape-6_qvMwe",
	"grape-7": "intuition_grape-7_JMfnN",
	"grape-8": "intuition_grape-8_mOTrr",
	"grape-9": "intuition_grape-9_Upl-C",
	"violet-0": "intuition_violet-0_-eBAz",
	"violet-1": "intuition_violet-1_EPNeY",
	"violet-2": "intuition_violet-2_Gj3Id",
	"violet-3": "intuition_violet-3_zBIMB",
	"violet-4": "intuition_violet-4_H559v",
	"violet-5": "intuition_violet-5_goMrU",
	"violet-6": "intuition_violet-6_Lr7Ac",
	"violet-7": "intuition_violet-7_-UUV9",
	"violet-8": "intuition_violet-8_cLbXb",
	"violet-9": "intuition_violet-9_yPgcq",
	"indigo-0": "intuition_indigo-0_IKdhW",
	"indigo-1": "intuition_indigo-1_Gg6i0",
	"indigo-2": "intuition_indigo-2_b4Nz7",
	"indigo-3": "intuition_indigo-3_p5mug",
	"indigo-4": "intuition_indigo-4_XiJDJ",
	"indigo-5": "intuition_indigo-5_sFrUH",
	"indigo-6": "intuition_indigo-6_XJEpS",
	"indigo-7": "intuition_indigo-7_s0brS",
	"indigo-8": "intuition_indigo-8_H1PPL",
	"indigo-9": "intuition_indigo-9_dxosF",
	"blue-0": "intuition_blue-0_wYMES",
	"blue-1": "intuition_blue-1_w0CLj",
	"blue-2": "intuition_blue-2_OvAbV",
	"blue-3": "intuition_blue-3_gqH-K",
	"blue-4": "intuition_blue-4_fHrAa",
	"blue-5": "intuition_blue-5_WsXQB",
	"blue-6": "intuition_blue-6_Iy51H",
	"blue-7": "intuition_blue-7_cR8oP",
	"blue-8": "intuition_blue-8_oSJTy",
	"blue-9": "intuition_blue-9_Z-Dxm",
	"cyan-0": "intuition_cyan-0_78-8V",
	"cyan-1": "intuition_cyan-1_F0aBY",
	"cyan-2": "intuition_cyan-2_avZQd",
	"cyan-3": "intuition_cyan-3_oFaHM",
	"cyan-4": "intuition_cyan-4_uZ19N",
	"cyan-5": "intuition_cyan-5_yRZCr",
	"cyan-6": "intuition_cyan-6_UTwI3",
	"cyan-7": "intuition_cyan-7_-idvv",
	"cyan-8": "intuition_cyan-8_TuY4L",
	"cyan-9": "intuition_cyan-9_yer0z",
	"teal-0": "intuition_teal-0_AWFps",
	"teal-1": "intuition_teal-1_nIyZn",
	"teal-2": "intuition_teal-2_NPdHu",
	"teal-3": "intuition_teal-3_pNiWN",
	"teal-4": "intuition_teal-4_wSIKe",
	"teal-5": "intuition_teal-5_OwKpZ",
	"teal-6": "intuition_teal-6_pF5jP",
	"teal-7": "intuition_teal-7_zEMrF",
	"teal-8": "intuition_teal-8_ds2ug",
	"teal-9": "intuition_teal-9_ouRx0",
	"green-0": "intuition_green-0_tUSTX",
	"green-1": "intuition_green-1_3W1uD",
	"green-2": "intuition_green-2_gb9Hv",
	"green-3": "intuition_green-3_Z--vA",
	"green-4": "intuition_green-4_G1TFI",
	"green-5": "intuition_green-5_Wk-JR",
	"green-6": "intuition_green-6_LZWbv",
	"green-7": "intuition_green-7_mu6vt",
	"green-8": "intuition_green-8_CrMRP",
	"green-9": "intuition_green-9_q08eY",
	"lime-0": "intuition_lime-0_3Cthn",
	"lime-1": "intuition_lime-1_hkoQy",
	"lime-2": "intuition_lime-2_9ib1B",
	"lime-3": "intuition_lime-3_nEnqH",
	"lime-4": "intuition_lime-4_ujvjZ",
	"lime-5": "intuition_lime-5_ftGMX",
	"lime-6": "intuition_lime-6_jHREM",
	"lime-7": "intuition_lime-7_NnIVK",
	"lime-8": "intuition_lime-8_3qaPe",
	"lime-9": "intuition_lime-9_61h3B",
	"yellow-0": "intuition_yellow-0_-l-3r",
	"yellow-1": "intuition_yellow-1_Or8Om",
	"yellow-2": "intuition_yellow-2_RXXPj",
	"yellow-3": "intuition_yellow-3_tw-A4",
	"yellow-4": "intuition_yellow-4_8XYoV",
	"yellow-5": "intuition_yellow-5_1osHc",
	"yellow-6": "intuition_yellow-6_0S2aP",
	"yellow-7": "intuition_yellow-7_pHoh5",
	"yellow-8": "intuition_yellow-8_N6hG6",
	"yellow-9": "intuition_yellow-9_LliBL",
	"orange-0": "intuition_orange-0_eWWzv",
	"orange-1": "intuition_orange-1_hYzhr",
	"orange-2": "intuition_orange-2_zVcWN",
	"orange-3": "intuition_orange-3_ZWUgV",
	"orange-4": "intuition_orange-4_m-giT",
	"orange-5": "intuition_orange-5_OnRSj",
	"orange-6": "intuition_orange-6_bpZ7K",
	"orange-7": "intuition_orange-7_X-uts",
	"orange-8": "intuition_orange-8_L4-ID",
	"orange-9": "intuition_orange-9_a7P7g",
	primary: "intuition_primary_s-a4c",
	content: "intuition_content_BN7L-",
	panel: "intuition_panel_fBl9j",
	gutter: "intuition_gutter_OKVXG",
	icon: "intuition_icon_jFwkM",
	divider: "intuition_divider_fFRlb",
	selected: "intuition_selected_NKdwV",
	highlight: "intuition_highlight_fdlLN",
	black: "intuition_black_A7jCG",
	white: "intuition_white_SeOJx",
	transparent: "intuition_transparent_XGFPp",
	"gray-0": "intuition_gray-0_cNbkJ",
	"gray-1": "intuition_gray-1_SZKzT",
	"gray-2": "intuition_gray-2_3JetF",
	"gray-3": "intuition_gray-3_HFEgY",
	"gray-4": "intuition_gray-4_LOWCM",
	"gray-5": "intuition_gray-5_PuUxt",
	"gray-6": "intuition_gray-6_ck02v",
	"gray-7": "intuition_gray-7_I-f9x",
	"gray-8": "intuition_gray-8_iu9vd",
	"gray-9": "intuition_gray-9_qnZ5u"
}, Ne = {
	_0px: "intuition__0px_bYrmY",
	_1px: "intuition__1px_fJLSW",
	_2px: "intuition__2px_hLI9L",
	_4px: "intuition__4px_foWKi",
	_8px: "intuition__8px_ib1gh",
	_12px: "intuition__12px_4fma8",
	_16px: "intuition__16px_cqo2h",
	_24px: "intuition__24px_BBVNI",
	_32px: "intuition__32px_xH1yq",
	_0px_0px: "intuition__0px_0px_OCiFV",
	_0px_1px: "intuition__0px_1px_hNhPT",
	_0px_2px: "intuition__0px_2px_UQQc5",
	_0px_4px: "intuition__0px_4px_dRlHK",
	_0px_8px: "intuition__0px_8px_cdIC2",
	_0px_12px: "intuition__0px_12px_v4L3J",
	_0px_16px: "intuition__0px_16px_MSDYY",
	_0px_24px: "intuition__0px_24px_zcVHw",
	_0px_32px: "intuition__0px_32px_zdzFk",
	_1px_0px: "intuition__1px_0px_uZdzF",
	_1px_1px: "intuition__1px_1px_-bWfN",
	_1px_2px: "intuition__1px_2px_Ml35W",
	_1px_4px: "intuition__1px_4px_jr2jj",
	_1px_8px: "intuition__1px_8px_pgsjW",
	_1px_12px: "intuition__1px_12px_9ROkF",
	_1px_16px: "intuition__1px_16px_YZBnZ",
	_1px_24px: "intuition__1px_24px_rD-Pb",
	_1px_32px: "intuition__1px_32px_D99fO",
	_2px_0px: "intuition__2px_0px_-LWP4",
	_2px_1px: "intuition__2px_1px_WFuRp",
	_2px_2px: "intuition__2px_2px_eAXfd",
	_2px_4px: "intuition__2px_4px_jEPtn",
	_2px_8px: "intuition__2px_8px_ml3P7",
	_2px_12px: "intuition__2px_12px_-p2Cb",
	_2px_16px: "intuition__2px_16px_4XUkT",
	_2px_24px: "intuition__2px_24px_1crvU",
	_2px_32px: "intuition__2px_32px_vwsmA",
	_4px_0px: "intuition__4px_0px_ovhBh",
	_4px_1px: "intuition__4px_1px_na46Q",
	_4px_2px: "intuition__4px_2px_yejSx",
	_4px_4px: "intuition__4px_4px_xd7RB",
	_4px_8px: "intuition__4px_8px_xUfE1",
	_4px_12px: "intuition__4px_12px_0sBH7",
	_4px_16px: "intuition__4px_16px_poncj",
	_4px_24px: "intuition__4px_24px_NUZ6T",
	_4px_32px: "intuition__4px_32px_Y6y9e",
	_8px_0px: "intuition__8px_0px_ovVKE",
	_8px_1px: "intuition__8px_1px_cZe-U",
	_8px_2px: "intuition__8px_2px_oqXdV",
	_8px_4px: "intuition__8px_4px_1EWew",
	_8px_8px: "intuition__8px_8px_wUYW3",
	_8px_12px: "intuition__8px_12px_-bcrU",
	_8px_16px: "intuition__8px_16px_l9s5R",
	_8px_24px: "intuition__8px_24px_oqv5s",
	_8px_32px: "intuition__8px_32px_Dn7TZ",
	_12px_0px: "intuition__12px_0px_3V1wW",
	_12px_1px: "intuition__12px_1px_P---c",
	_12px_2px: "intuition__12px_2px_MR1RH",
	_12px_4px: "intuition__12px_4px_45t73",
	_12px_8px: "intuition__12px_8px_JDpAc",
	_12px_12px: "intuition__12px_12px_jXv0y",
	_12px_16px: "intuition__12px_16px_Ea-F1",
	_12px_24px: "intuition__12px_24px_X0y5l",
	_12px_32px: "intuition__12px_32px_gLIvJ",
	_16px_0px: "intuition__16px_0px_hJo-e",
	_16px_1px: "intuition__16px_1px_PsHmY",
	_16px_2px: "intuition__16px_2px_nm94w",
	_16px_4px: "intuition__16px_4px_A53b0",
	_16px_8px: "intuition__16px_8px_QfPuP",
	_16px_12px: "intuition__16px_12px_AV15x",
	_16px_16px: "intuition__16px_16px_Bo4v3",
	_16px_24px: "intuition__16px_24px_RgMSS",
	_16px_32px: "intuition__16px_32px_KDejT",
	_24px_0px: "intuition__24px_0px_ilg04",
	_24px_1px: "intuition__24px_1px_jwGqd",
	_24px_2px: "intuition__24px_2px_znT-O",
	_24px_4px: "intuition__24px_4px_5ll7k",
	_24px_8px: "intuition__24px_8px_9Nm7R",
	_24px_12px: "intuition__24px_12px_Nz5dW",
	_24px_16px: "intuition__24px_16px_cOBAh",
	_24px_24px: "intuition__24px_24px_njhS9",
	_24px_32px: "intuition__24px_32px_NHSdL",
	_32px_0px: "intuition__32px_0px_8woTP",
	_32px_1px: "intuition__32px_1px_MYEIV",
	_32px_2px: "intuition__32px_2px_1sNzL",
	_32px_4px: "intuition__32px_4px_Hzg7h",
	_32px_8px: "intuition__32px_8px_dpzZi",
	_32px_12px: "intuition__32px_12px_P4I-7",
	_32px_16px: "intuition__32px_16px_UzG5L",
	_32px_24px: "intuition__32px_24px_q6eBr",
	_32px_32px: "intuition__32px_32px_ga1Kr"
}, Pe = {
	_0px: "intuition__0px_Rv6vt",
	_1px: "intuition__1px_3FO6W",
	_2px: "intuition__2px_k48n7",
	_4px: "intuition__4px_-aSKz",
	_8px: "intuition__8px_YukcA",
	_12px: "intuition__12px_1UEph",
	_16px: "intuition__16px_CeEiq",
	_20px: "intuition__20px_IUJ5J",
	_24px: "intuition__24px_iuCg1",
	_32px: "intuition__32px_2oKG1",
	_0px_0px: "intuition__0px_0px_nPbbP",
	_0px_1px: "intuition__0px_1px_VRnqm",
	_0px_2px: "intuition__0px_2px_ys96H",
	_0px_4px: "intuition__0px_4px_TxMj2",
	_0px_8px: "intuition__0px_8px_Qmg6I",
	_0px_12px: "intuition__0px_12px_pPyHM",
	_0px_16px: "intuition__0px_16px_32lAC",
	_0px_20px: "intuition__0px_20px_ZHFXX",
	_0px_24px: "intuition__0px_24px_eyA4p",
	_0px_32px: "intuition__0px_32px_s1YJ5",
	_1px_0px: "intuition__1px_0px_6PvSm",
	_1px_1px: "intuition__1px_1px_oM3lT",
	_1px_2px: "intuition__1px_2px_cvVdz",
	_1px_4px: "intuition__1px_4px_MVgIb",
	_1px_8px: "intuition__1px_8px_eTzFf",
	_1px_12px: "intuition__1px_12px_D5JOp",
	_1px_16px: "intuition__1px_16px_k0Tr8",
	_1px_20px: "intuition__1px_20px_Zps8a",
	_1px_24px: "intuition__1px_24px_mt98o",
	_1px_32px: "intuition__1px_32px_eXmWW",
	_2px_0px: "intuition__2px_0px_MduDZ",
	_2px_1px: "intuition__2px_1px_GjOrF",
	_2px_2px: "intuition__2px_2px_2N54M",
	_2px_4px: "intuition__2px_4px_QYYul",
	_2px_8px: "intuition__2px_8px_SQv1q",
	_2px_12px: "intuition__2px_12px_BQYfe",
	_2px_16px: "intuition__2px_16px_e99RO",
	_2px_20px: "intuition__2px_20px_P7Ta4",
	_2px_24px: "intuition__2px_24px_7iH1H",
	_2px_32px: "intuition__2px_32px_CtX-2",
	_4px_0px: "intuition__4px_0px_WKw-z",
	_4px_1px: "intuition__4px_1px_cJ6L-",
	_4px_2px: "intuition__4px_2px_BXvol",
	_4px_4px: "intuition__4px_4px_JySk6",
	_4px_8px: "intuition__4px_8px_CMh8g",
	_4px_12px: "intuition__4px_12px_eX4RE",
	_4px_16px: "intuition__4px_16px_Ucu2W",
	_4px_20px: "intuition__4px_20px_Imhpf",
	_4px_24px: "intuition__4px_24px_sxrce",
	_4px_32px: "intuition__4px_32px_EWLM3",
	_8px_0px: "intuition__8px_0px_ZmcWW",
	_8px_1px: "intuition__8px_1px_ReIRZ",
	_8px_2px: "intuition__8px_2px_-1yDZ",
	_8px_4px: "intuition__8px_4px_dJO30",
	_8px_8px: "intuition__8px_8px_8IZ8-",
	_8px_12px: "intuition__8px_12px_Ff0fa",
	_8px_16px: "intuition__8px_16px_ofL2J",
	_8px_20px: "intuition__8px_20px_f44yO",
	_8px_24px: "intuition__8px_24px_ghGiC",
	_8px_32px: "intuition__8px_32px_hcB-D",
	_12px_0px: "intuition__12px_0px_0xaRD",
	_12px_1px: "intuition__12px_1px_AMQ1o",
	_12px_2px: "intuition__12px_2px_keQIu",
	_12px_4px: "intuition__12px_4px_Uw7V4",
	_12px_8px: "intuition__12px_8px_pVY-9",
	_12px_12px: "intuition__12px_12px_aWQts",
	_12px_16px: "intuition__12px_16px_ylEu1",
	_12px_20px: "intuition__12px_20px_p99hA",
	_12px_24px: "intuition__12px_24px_rpY1-",
	_12px_32px: "intuition__12px_32px_PzkrL",
	_16px_0px: "intuition__16px_0px_YsEjh",
	_16px_1px: "intuition__16px_1px_TCT6G",
	_16px_2px: "intuition__16px_2px_Jnf8Q",
	_16px_4px: "intuition__16px_4px_fhTAi",
	_16px_8px: "intuition__16px_8px_VSQgr",
	_16px_12px: "intuition__16px_12px_HLhFK",
	_16px_16px: "intuition__16px_16px_Y3S3Q",
	_16px_20px: "intuition__16px_20px_Pqbi6",
	_16px_24px: "intuition__16px_24px_VbJBB",
	_16px_32px: "intuition__16px_32px_rN74C",
	_20px_0px: "intuition__20px_0px_YkAcM",
	_20px_1px: "intuition__20px_1px_I6PoR",
	_20px_2px: "intuition__20px_2px_TEE-l",
	_20px_4px: "intuition__20px_4px_pqXt4",
	_20px_8px: "intuition__20px_8px_0CRpX",
	_20px_12px: "intuition__20px_12px_LPoyq",
	_20px_16px: "intuition__20px_16px_1GTbb",
	_20px_20px: "intuition__20px_20px_XFO-1",
	_20px_24px: "intuition__20px_24px_a0qui",
	_20px_32px: "intuition__20px_32px_KA49t",
	_24px_0px: "intuition__24px_0px_QESMd",
	_24px_1px: "intuition__24px_1px_ZjusK",
	_24px_2px: "intuition__24px_2px_FCqDV",
	_24px_4px: "intuition__24px_4px_2gTrb",
	_24px_8px: "intuition__24px_8px_8Flvi",
	_24px_12px: "intuition__24px_12px_zvVvD",
	_24px_16px: "intuition__24px_16px_lyBI2",
	_24px_20px: "intuition__24px_20px_7iS7i",
	_24px_24px: "intuition__24px_24px_qsLpl",
	_24px_32px: "intuition__24px_32px_0i09u",
	_32px_0px: "intuition__32px_0px_zl60d",
	_32px_1px: "intuition__32px_1px_g7-MA",
	_32px_2px: "intuition__32px_2px_oumfO",
	_32px_4px: "intuition__32px_4px_JvGAZ",
	_32px_8px: "intuition__32px_8px_ljVaC",
	_32px_12px: "intuition__32px_12px_zHoeQ",
	_32px_16px: "intuition__32px_16px_qIJ-m",
	_32px_20px: "intuition__32px_20px_hTWjX",
	_32px_24px: "intuition__32px_24px_RLRVU",
	_32px_32px: "intuition__32px_32px_tW-R-"
}, Fe = {
	top: "intuition_top_99pO4",
	negative: "intuition_negative_pu7O-",
	bottom: "intuition_bottom_Q8--x",
	left: "intuition_left_Z41Ey",
	right: "intuition_right_1VFwX",
	top_bottom: "intuition_top_bottom_1X6Pe",
	top_right_bottom_left: "intuition_top_right_bottom_left_5KilU",
	none: "intuition_none_O96-o"
}, Ie = {
	_max: "intuition__max_zJyU-",
	_0px: "intuition__0px_thl5s",
	_1px: "intuition__1px_tTrNE",
	_2px: "intuition__2px_-l9qL",
	_4px: "intuition__4px_DLC9z",
	_8px: "intuition__8px_Cn68V",
	_12px: "intuition__12px_iezV-",
	_16px: "intuition__16px_9hafA",
	_24px: "intuition__24px_0n-2R",
	_32px: "intuition__32px_4AJZQ",
	_48px: "intuition__48px_VJYHH"
}, Le = {
	left: "intuition_left_lBtdU",
	right: "intuition_right_GIf75",
	top: "intuition_top_Qzlxt",
	bottom: "intuition_bottom_E281x",
	top_left: "intuition_top_left_HwlIc",
	top_center: "intuition_top_center_xOdXq",
	top_right: "intuition_top_right_ny-r-",
	top_justify: "intuition_top_justify_vdAjU",
	middle_left: "intuition_middle_left_g-LQe",
	middle_center: "intuition_middle_center_PR0Oh",
	middle_right: "intuition_middle_right_oiLp0",
	middle_justify: "intuition_middle_justify_g19gJ",
	bottom_left: "intuition_bottom_left_y-8dI",
	bottom_center: "intuition_bottom_center_Y83MC",
	bottom_right: "intuition_bottom_right_ZNEJQ",
	bottom_justify: "intuition_bottom_justify_-cvH-"
}, Re = {
	left: "intuition_left_Rvtwr",
	right: "intuition_right_-m6bb",
	top: "intuition_top_p9hzO",
	bottom: "intuition_bottom_bSXIO",
	top_left: "intuition_top_left_QXaXK",
	top_center: "intuition_top_center_3xvSp",
	top_right: "intuition_top_right_IkhKg",
	middle_left: "intuition_middle_left_9dtae",
	middle_center: "intuition_middle_center_fWemA",
	middle_right: "intuition_middle_right_gqmaR",
	bottom_left: "intuition_bottom_left_GG3pW",
	bottom_center: "intuition_bottom_center_C80Re",
	bottom_right: "intuition_bottom_right_eusYV"
}, ze = {
	"red-0": "intuition_red-0_kepoe",
	"red-1": "intuition_red-1_179Uw",
	"red-2": "intuition_red-2_bstqi",
	"red-3": "intuition_red-3_4G4-X",
	"red-4": "intuition_red-4_vPBHS",
	"red-5": "intuition_red-5_2eAj-",
	"red-6": "intuition_red-6_KfyNz",
	"red-7": "intuition_red-7_3W8GK",
	"red-8": "intuition_red-8_SSiBA",
	"red-9": "intuition_red-9_W1PPL",
	"pink-0": "intuition_pink-0_ZdKTb",
	"pink-1": "intuition_pink-1_sxwAL",
	"pink-2": "intuition_pink-2_qT3Is",
	"pink-3": "intuition_pink-3_xBmX-",
	"pink-4": "intuition_pink-4_TUHgl",
	"pink-5": "intuition_pink-5_Lfo1Y",
	"pink-6": "intuition_pink-6_gA-Jm",
	"pink-7": "intuition_pink-7_V61hY",
	"pink-8": "intuition_pink-8_XwtR6",
	"pink-9": "intuition_pink-9_JCDDa",
	"grape-0": "intuition_grape-0_RDxCn",
	"grape-1": "intuition_grape-1_wabjb",
	"grape-2": "intuition_grape-2_ZsYe-",
	"grape-3": "intuition_grape-3_b-luT",
	"grape-4": "intuition_grape-4_4xU3j",
	"grape-5": "intuition_grape-5_YpbvG",
	"grape-6": "intuition_grape-6_--8bU",
	"grape-7": "intuition_grape-7_-2thl",
	"grape-8": "intuition_grape-8_z-Lu-",
	"grape-9": "intuition_grape-9_VBknP",
	"violet-0": "intuition_violet-0_U9-f-",
	"violet-1": "intuition_violet-1_8JqDy",
	"violet-2": "intuition_violet-2_dyi6a",
	"violet-3": "intuition_violet-3_hlCMA",
	"violet-4": "intuition_violet-4_GCRiJ",
	"violet-5": "intuition_violet-5_Qzskq",
	"violet-6": "intuition_violet-6_c7A33",
	"violet-7": "intuition_violet-7_8IfrD",
	"violet-8": "intuition_violet-8_xrvIP",
	"violet-9": "intuition_violet-9_YNu09",
	"indigo-0": "intuition_indigo-0_oVDtg",
	"indigo-1": "intuition_indigo-1_DnF7-",
	"indigo-2": "intuition_indigo-2_8hu1t",
	"indigo-3": "intuition_indigo-3_oWcHc",
	"indigo-4": "intuition_indigo-4_HQ--s",
	"indigo-5": "intuition_indigo-5_m3gIL",
	"indigo-6": "intuition_indigo-6_nXAvN",
	"indigo-7": "intuition_indigo-7_JjYCn",
	"indigo-8": "intuition_indigo-8_j0j42",
	"indigo-9": "intuition_indigo-9_8I75l",
	"blue-0": "intuition_blue-0_nCFZm",
	"blue-1": "intuition_blue-1_xm8fd",
	"blue-2": "intuition_blue-2_zaQJO",
	"blue-3": "intuition_blue-3_Dj1BL",
	"blue-4": "intuition_blue-4_2S37-",
	"blue-5": "intuition_blue-5_bPCqL",
	"blue-6": "intuition_blue-6_MtODt",
	"blue-7": "intuition_blue-7_Zsi0C",
	"blue-8": "intuition_blue-8_WtggH",
	"blue-9": "intuition_blue-9_VgP8-",
	"cyan-0": "intuition_cyan-0_vKZJy",
	"cyan-1": "intuition_cyan-1_ZzYgD",
	"cyan-2": "intuition_cyan-2_LVDnF",
	"cyan-3": "intuition_cyan-3_0ax5b",
	"cyan-4": "intuition_cyan-4_d24Mt",
	"cyan-5": "intuition_cyan-5_IeVzQ",
	"cyan-6": "intuition_cyan-6_fbnu-",
	"cyan-7": "intuition_cyan-7_hYUpo",
	"cyan-8": "intuition_cyan-8_qUMZs",
	"cyan-9": "intuition_cyan-9_-tZB5",
	"teal-0": "intuition_teal-0_wsb8b",
	"teal-1": "intuition_teal-1_BY7oZ",
	"teal-2": "intuition_teal-2_eqz8A",
	"teal-3": "intuition_teal-3_i5a0k",
	"teal-4": "intuition_teal-4_WLqMz",
	"teal-5": "intuition_teal-5_HZe5J",
	"teal-6": "intuition_teal-6_1MriN",
	"teal-7": "intuition_teal-7_y-dfr",
	"teal-8": "intuition_teal-8_Q4zTb",
	"teal-9": "intuition_teal-9_kEmxZ",
	"green-0": "intuition_green-0_1hs--",
	"green-1": "intuition_green-1_y9P0k",
	"green-2": "intuition_green-2_bJ5JR",
	"green-3": "intuition_green-3_-Xq7l",
	"green-4": "intuition_green-4_hkPuz",
	"green-5": "intuition_green-5_pVYH0",
	"green-6": "intuition_green-6_X8zBj",
	"green-7": "intuition_green-7_B5L0p",
	"green-8": "intuition_green-8_Cz0Kl",
	"green-9": "intuition_green-9_9qyKt",
	"lime-0": "intuition_lime-0_1gP0o",
	"lime-1": "intuition_lime-1_DT6un",
	"lime-2": "intuition_lime-2_3p8nI",
	"lime-3": "intuition_lime-3_QzBvt",
	"lime-4": "intuition_lime-4_Kq8sS",
	"lime-5": "intuition_lime-5_qsFvQ",
	"lime-6": "intuition_lime-6_ZKOcq",
	"lime-7": "intuition_lime-7_U8sDu",
	"lime-8": "intuition_lime-8_UNQ2T",
	"lime-9": "intuition_lime-9_qGiZH",
	"yellow-0": "intuition_yellow-0_3O5fp",
	"yellow-1": "intuition_yellow-1_EcR3z",
	"yellow-2": "intuition_yellow-2_RMpuY",
	"yellow-3": "intuition_yellow-3_0DEeb",
	"yellow-4": "intuition_yellow-4_RZHRg",
	"yellow-5": "intuition_yellow-5_jhSz5",
	"yellow-6": "intuition_yellow-6_9at6E",
	"yellow-7": "intuition_yellow-7_0krUx",
	"yellow-8": "intuition_yellow-8_hw22P",
	"yellow-9": "intuition_yellow-9_dbj8F",
	"orange-0": "intuition_orange-0_f-wDw",
	"orange-1": "intuition_orange-1_ZfOu6",
	"orange-2": "intuition_orange-2_dlmBI",
	"orange-3": "intuition_orange-3_WGq1m",
	"orange-4": "intuition_orange-4_kFrOw",
	"orange-5": "intuition_orange-5_IOvRK",
	"orange-6": "intuition_orange-6_X7mDp",
	"orange-7": "intuition_orange-7_kB3UY",
	"orange-8": "intuition_orange-8_LxaM3",
	"orange-9": "intuition_orange-9_J8pIu",
	primary: "intuition_primary_Obpgx",
	panel: "intuition_panel_cDvWc",
	divider: "intuition_divider_5ZVQ9",
	gutter: "intuition_gutter_Zs0-C",
	selected: "intuition_selected_dssRO",
	highlight: "intuition_highlight_VM6hc",
	transparent: "intuition_transparent_-IhEN",
	"gray-0": "intuition_gray-0_gq2kw",
	"gray-1": "intuition_gray-1_FmiDf",
	"gray-2": "intuition_gray-2_KYZNn",
	"gray-3": "intuition_gray-3_qkCMy",
	"gray-4": "intuition_gray-4_2wOcT",
	"gray-5": "intuition_gray-5_cARjd",
	"gray-6": "intuition_gray-6_ihKbc",
	"gray-7": "intuition_gray-7_aAN3D",
	"gray-8": "intuition_gray-8_LF-5e",
	"gray-9": "intuition_gray-9_orod-"
}, Be = /* @__PURE__ */ we(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Ve = /* @__PURE__ */ we(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === k ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case _: return "Fragment";
				case y: return "Profiler";
				case v: return "StrictMode";
				case C: return "Suspense";
				case w: return "SuspenseList";
				case D: return "Activity";
				case O: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case g: return "Portal";
				case x: return e.displayName || "Context";
				case b: return (e._context.displayName || "Context") + ".Consumer";
				case S:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case T: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case E:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === _) return "<>";
			if (typeof e == "object" && e && e.$$typeof === E) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = A.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (j.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				P || (P = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return F[e] || (F[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function u(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: h,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: l
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function d(e, n, i, o, l, d) {
			var p = n.children;
			if (p !== void 0) {
				if (o) {
					if (M(p)) {
						for (o = 0; o < p.length; o++) f(p[o]);
						Object.freeze && Object.freeze(p);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else f(p);
			}
			if (j.call(n, "key")) {
				p = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", R[p + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, p, m, p), R[p + o] = !0);
			}
			if (p = null, i !== void 0 && (r(i), p = "" + i), s(n) && (r(n.key), p = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return p && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, p, i, a(), l, d);
		}
		function f(e) {
			p(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === E && (e._payload.status === "fulfilled" ? p(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function p(e) {
			return typeof e == "object" && !!e && e.$$typeof === h;
		}
		var m = Oe(), h = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), y = Symbol.for("react.profiler"), b = Symbol.for("react.consumer"), x = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), D = Symbol.for("react.activity"), O = Symbol.for("react.view_transition"), k = Symbol.for("react.client.reference"), A = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Object.prototype.hasOwnProperty, M = Array.isArray, N = console.createTask ? console.createTask : function() {
			return null;
		};
		m = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var P, F = {}, I = m.react_stack_bottom_frame.bind(m, o)(), L = N(i(o)), R = {};
		e.Fragment = _, e.jsx = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = I;
			return d(e, t, n, !1, o, r ? N(i(e)) : L);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = I;
			return d(e, t, n, !0, o, r ? N(i(e)) : L);
		};
	})();
})), K = (/* @__PURE__ */ we(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? Be() : Ve();
})))(), He = t.createContext({ parentFillColor: void 0 });
function q(e) {
	let t = (0, G.c)(80), n, r, i, a, s, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
	if (t[0] !== e) {
		let { ref: o, as: c, flex: l, wrap: u, horizontal: d, absolute: f, sticky: P, active: F, opacityOnPress: I, zIndex: L, shadow: R, cursor: ee, padding: z, spacing: B, border: V, borderOnFocus: H, negativeBorder: U, align: te, fillColor: W, borderColor: ne, cornerRadius: re, tooltip: ie, tooltipAnchor: ae, tooltipOffset: oe, className: se, children: ce, ...le } = e;
		T = o, i = c, y = l, M = u, b = d, n = f, O = P, S = I, N = L, E = R, _ = ee, C = z, D = B, a = V, p = H, x = U, r = te, v = W, s = ne, g = re, j = ie, k = ae, A = oe, h = se, m = ce, w = le, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = s, t[6] = p, t[7] = m, t[8] = h, t[9] = g, t[10] = _, t[11] = v, t[12] = y, t[13] = b, t[14] = x, t[15] = S, t[16] = C, t[17] = w, t[18] = T, t[19] = E, t[20] = D, t[21] = O, t[22] = k, t[23] = A, t[24] = j, t[25] = M, t[26] = N;
	} else n = t[1], r = t[2], i = t[3], a = t[4], s = t[5], p = t[6], m = t[7], h = t[8], g = t[9], _ = t[10], v = t[11], y = t[12], b = t[13], x = t[14], S = t[15], C = t[16], w = t[17], T = t[18], E = t[19], D = t[20], O = t[21], k = t[22], A = t[23], j = t[24], M = t[25], N = t[26];
	let P = k === void 0 ? "top" : k, [F, I] = d(!1), L = u(null), R = u(null), { parentFillColor: ee } = o(He), z;
	t[27] === j ? z = t[28] : (z = () => {
		j && I(!0);
	}, t[27] = j, t[28] = z);
	let B = z, V;
	t[29] === j ? V = t[30] : (V = () => {
		j && I(!1);
	}, t[29] = j, t[30] = V);
	let H = V, U;
	t[31] === Symbol.for("react.memo_cache_sentinel") ? (U = () => L.current, t[31] = U) : U = t[31], c(T, U);
	let te, W;
	t[32] !== F || t[33] !== P ? (te = () => {
		let e = L.current?.closest("#window")?.querySelector("#overlay");
		if (F && L.current && R.current) {
			let t = L.current.getBoundingClientRect(), n = R.current.getBoundingClientRect(), r = e.getBoundingClientRect();
			P === "top" ? (R.current.style.left = `${t.left - (n.width - t.width) / 2 - r.left}px`, R.current.style.top = `${t.top - n.height - 8}px`) : P === "right" && (R.current.style.left = `${t.right + 8 - r.left}px`, R.current.style.top = `${t.top - (n.height - t.height) / 2}px`);
		}
	}, W = [F, P], t[32] = F, t[33] = P, t[34] = te, t[35] = W) : (te = t[34], W = t[35]), l(te, W);
	let ne = i ?? "div", re = y && je.flex, ie = M && je.wrap, ae = n && je.absolute, oe = O && je.sticky, se = S && je.opacityOnPress, ce = N && je[`zindex_${N}`], le = b && je.horizontal, ue = E === "heavy" ? je.heavyShadow : E && je.shadow, de = _ && je[_], fe = C && Ne[`_${C.replace(/ /, "_")}`], pe = D && Pe[`_${D.replace(/ /, "_")}`], me = a && Fe[a === !0 ? "top_right_bottom_left" : a.replace(/ /, "_")], he = p && je.borderOnFocus, ge = x && Fe.negative, _e = r && (b ? Le[r.replace(/ /, "_")] : Re[r.replace(/ /, "_")]), ve = v && Me[v], ye = g && Ie[`_${g}`], be = s && ze[s], xe;
	t[36] !== h || t[37] !== ae || t[38] !== oe || t[39] !== se || t[40] !== ce || t[41] !== le || t[42] !== ue || t[43] !== de || t[44] !== fe || t[45] !== pe || t[46] !== me || t[47] !== he || t[48] !== ge || t[49] !== _e || t[50] !== ve || t[51] !== ye || t[52] !== be || t[53] !== re || t[54] !== ie ? (xe = [
		je.View,
		re,
		ie,
		ae,
		oe,
		se,
		ce,
		le,
		ue,
		de,
		fe,
		pe,
		me,
		he,
		ge,
		_e,
		ve,
		ye,
		be,
		h
	].filter(Ue), t[36] = h, t[37] = ae, t[38] = oe, t[39] = se, t[40] = ce, t[41] = le, t[42] = ue, t[43] = de, t[44] = fe, t[45] = pe, t[46] = me, t[47] = he, t[48] = ge, t[49] = _e, t[50] = ve, t[51] = ye, t[52] = be, t[53] = re, t[54] = ie, t[55] = xe) : xe = t[55];
	let Se = xe.join(" "), Ce = v || ee, we;
	t[56] === Ce ? we = t[57] : (we = { parentFillColor: Ce }, t[56] = Ce, t[57] = we);
	let Te = we, Ee;
	if (t[58] !== ne || t[59] !== m || t[60] !== B || t[61] !== H || t[62] !== F || t[63] !== w || t[64] !== j || t[65] !== Se || t[66] !== Te) {
		let e = document.querySelector("#overlay"), n;
		t[68] === j ? n = t[69] : (n = /* @__PURE__ */ (0, K.jsx)("div", {
			ref: R,
			className: je.tooltip,
			children: j
		}), t[68] = j, t[69] = n);
		let r = n, i;
		t[70] !== ne || t[71] !== m || t[72] !== B || t[73] !== H || t[74] !== w || t[75] !== Se ? (i = /* @__PURE__ */ (0, K.jsx)(ne, {
			ref: L,
			className: Se,
			onPointerEnter: B,
			onPointerLeave: H,
			...w,
			children: m
		}), t[70] = ne, t[71] = m, t[72] = B, t[73] = H, t[74] = w, t[75] = Se, t[76] = i) : i = t[76];
		let a;
		t[77] !== i || t[78] !== Te ? (a = /* @__PURE__ */ (0, K.jsx)(He, {
			value: Te,
			children: i
		}), t[77] = i, t[78] = Te, t[79] = a) : a = t[79], Ee = /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [a, F && e && f(r, e)] }), t[58] = ne, t[59] = m, t[60] = B, t[61] = H, t[62] = F, t[63] = w, t[64] = j, t[65] = Se, t[66] = Te, t[67] = Ee;
	} else Ee = t[67];
	return Ee;
}
function Ue(e) {
	return e;
}
var We = {
	Text: "intuition_Text_N3t1U",
	select: "intuition_select_ky1qN",
	light: "intuition_light_IbzVh",
	lighter: "intuition_lighter_DTRvS",
	caps: "intuition_caps_Gy2yt",
	ellipsis: "intuition_ellipsis_31RAb",
	noWrap: "intuition_noWrap_-IJTe",
	highlight: "intuition_highlight_qQTd3"
}, Ge = {
	_12px: "intuition__12px_BF6bk",
	_14px: "intuition__14px_3aMJ0",
	_18px: "intuition__18px_XtZG-",
	_24px: "intuition__24px_fwBNW",
	_32px: "intuition__32px_mh4EG"
}, Ke = {
	_300: "intuition__300_imdej",
	_350: "intuition__350_rju-U",
	_400: "intuition__400_9-vuA",
	_500: "intuition__500_9rCUP",
	_600: "intuition__600_8vDNo",
	_700: "intuition__700_4dk7T"
}, qe = {
	"red-0": "intuition_red-0_ohhOJ",
	"red-1": "intuition_red-1_-8gTp",
	"red-2": "intuition_red-2_1RT8M",
	"red-3": "intuition_red-3_J-Lsh",
	"red-4": "intuition_red-4_ng-uw",
	"red-5": "intuition_red-5_aeTce",
	"red-6": "intuition_red-6_pRy1L",
	"red-7": "intuition_red-7_cUSb2",
	"red-8": "intuition_red-8_MNcDP",
	"red-9": "intuition_red-9_coBAk",
	"pink-0": "intuition_pink-0_2WyxE",
	"pink-1": "intuition_pink-1_VAG-V",
	"pink-2": "intuition_pink-2_O0Nps",
	"pink-3": "intuition_pink-3_6yLx-",
	"pink-4": "intuition_pink-4_psqoi",
	"pink-5": "intuition_pink-5_BqA-1",
	"pink-6": "intuition_pink-6_nBFdd",
	"pink-7": "intuition_pink-7_4Uv1o",
	"pink-8": "intuition_pink-8_0Pn9A",
	"pink-9": "intuition_pink-9_jj94-",
	"grape-0": "intuition_grape-0_2c6jt",
	"grape-1": "intuition_grape-1_xuJs5",
	"grape-2": "intuition_grape-2_6rLFx",
	"grape-3": "intuition_grape-3_qkOjE",
	"grape-4": "intuition_grape-4_Vu5AE",
	"grape-5": "intuition_grape-5_LVn5Z",
	"grape-6": "intuition_grape-6_bd5jW",
	"grape-7": "intuition_grape-7_KnWwZ",
	"grape-8": "intuition_grape-8_ECNug",
	"grape-9": "intuition_grape-9_iEcHT",
	"violet-0": "intuition_violet-0_LzfZ2",
	"violet-1": "intuition_violet-1_Qo7Ee",
	"violet-2": "intuition_violet-2_Rb1tU",
	"violet-3": "intuition_violet-3_BhXxQ",
	"violet-4": "intuition_violet-4_V-D7a",
	"violet-5": "intuition_violet-5_1-MxP",
	"violet-6": "intuition_violet-6_zpmVE",
	"violet-7": "intuition_violet-7_VwzyU",
	"violet-8": "intuition_violet-8_Mc5DJ",
	"violet-9": "intuition_violet-9_lqU8X",
	"indigo-0": "intuition_indigo-0_vMX-q",
	"indigo-1": "intuition_indigo-1_9TEc6",
	"indigo-2": "intuition_indigo-2_FI4N-",
	"indigo-3": "intuition_indigo-3_gFNc6",
	"indigo-4": "intuition_indigo-4_vZJ3E",
	"indigo-5": "intuition_indigo-5_wwsYp",
	"indigo-6": "intuition_indigo-6_o3GU8",
	"indigo-7": "intuition_indigo-7_64-eR",
	"indigo-8": "intuition_indigo-8_hwsZe",
	"indigo-9": "intuition_indigo-9_rsowW",
	"blue-0": "intuition_blue-0_e6xWd",
	"blue-1": "intuition_blue-1_QALXE",
	"blue-2": "intuition_blue-2_9hso7",
	"blue-3": "intuition_blue-3_jC4G1",
	"blue-4": "intuition_blue-4_BC6ZQ",
	"blue-5": "intuition_blue-5_t3PoA",
	"blue-6": "intuition_blue-6_d-1gM",
	"blue-7": "intuition_blue-7_6lxlV",
	"blue-8": "intuition_blue-8_zKVmw",
	"blue-9": "intuition_blue-9_X3gQe",
	"cyan-0": "intuition_cyan-0_kNzSi",
	"cyan-1": "intuition_cyan-1_tJiyg",
	"cyan-2": "intuition_cyan-2_3YTrs",
	"cyan-3": "intuition_cyan-3_Jb4p7",
	"cyan-4": "intuition_cyan-4_ewydl",
	"cyan-5": "intuition_cyan-5_dPgDT",
	"cyan-6": "intuition_cyan-6_JBOlM",
	"cyan-7": "intuition_cyan-7_aqkeU",
	"cyan-8": "intuition_cyan-8_ubmn0",
	"cyan-9": "intuition_cyan-9_DfU2l",
	"teal-0": "intuition_teal-0_E6BgF",
	"teal-1": "intuition_teal-1_AWJ-T",
	"teal-2": "intuition_teal-2_jHoty",
	"teal-3": "intuition_teal-3_JoUgq",
	"teal-4": "intuition_teal-4_0oi3v",
	"teal-5": "intuition_teal-5_0fSpW",
	"teal-6": "intuition_teal-6_vZbpw",
	"teal-7": "intuition_teal-7_pu5Or",
	"teal-8": "intuition_teal-8_voI2m",
	"teal-9": "intuition_teal-9_2OiI-",
	"green-0": "intuition_green-0_Uc9An",
	"green-1": "intuition_green-1_7oUqm",
	"green-2": "intuition_green-2_wXIee",
	"green-3": "intuition_green-3_ctgKC",
	"green-4": "intuition_green-4_Nb9c2",
	"green-5": "intuition_green-5_oAm9v",
	"green-6": "intuition_green-6_58sIS",
	"green-7": "intuition_green-7_0jI75",
	"green-8": "intuition_green-8_6s4dA",
	"green-9": "intuition_green-9_7ZTgL",
	"lime-0": "intuition_lime-0_-e9n5",
	"lime-1": "intuition_lime-1_G77e8",
	"lime-2": "intuition_lime-2_FphIV",
	"lime-3": "intuition_lime-3_H6TLo",
	"lime-4": "intuition_lime-4_vzvxh",
	"lime-5": "intuition_lime-5_ypZPK",
	"lime-6": "intuition_lime-6_D-QtP",
	"lime-7": "intuition_lime-7_77XKb",
	"lime-8": "intuition_lime-8_kVW2m",
	"lime-9": "intuition_lime-9_uLz-X",
	"yellow-0": "intuition_yellow-0_MR2nj",
	"yellow-1": "intuition_yellow-1_P-Utx",
	"yellow-2": "intuition_yellow-2_4-qEy",
	"yellow-3": "intuition_yellow-3_DpKxw",
	"yellow-4": "intuition_yellow-4_TxgEQ",
	"yellow-5": "intuition_yellow-5_1aJ4Z",
	"yellow-6": "intuition_yellow-6_Mii-H",
	"yellow-7": "intuition_yellow-7_1MLHR",
	"yellow-8": "intuition_yellow-8_zMyAk",
	"yellow-9": "intuition_yellow-9_z3-m-",
	"orange-0": "intuition_orange-0_xuha2",
	"orange-1": "intuition_orange-1_RcjZs",
	"orange-2": "intuition_orange-2_oTE83",
	"orange-3": "intuition_orange-3_MLHYk",
	"orange-4": "intuition_orange-4_vZWWW",
	"orange-5": "intuition_orange-5_1deqd",
	"orange-6": "intuition_orange-6_L9EBr",
	"orange-7": "intuition_orange-7_nDWRi",
	"orange-8": "intuition_orange-8_NlinS",
	"orange-9": "intuition_orange-9_GuTyA",
	text: "intuition_text_ir-25",
	primary: "intuition_primary_2fg9l",
	content: "intuition_content_j0S5i",
	panel: "intuition_panel_fk5GD",
	gutter: "intuition_gutter_SO5Of",
	icon: "intuition_icon_jO3Re",
	divider: "intuition_divider_FX32N",
	selected: "intuition_selected_MEcb-",
	highlight: "intuition_highlight_i7woj",
	black: "intuition_black_Kk3sT",
	white: "intuition_white_fi2iy",
	transparent: "intuition_transparent_EFDgW",
	"gray-0": "intuition_gray-0_B2s7p",
	"gray-1": "intuition_gray-1_qm8JY",
	"gray-2": "intuition_gray-2_as6tW",
	"gray-3": "intuition_gray-3_f6hVZ",
	"gray-4": "intuition_gray-4_pTthK",
	"gray-5": "intuition_gray-5_GUxiA",
	"gray-6": "intuition_gray-6_oi-dI",
	"gray-7": "intuition_gray-7_rSy7P",
	"gray-8": "intuition_gray-8_JlZRp",
	"gray-9": "intuition_gray-9_goyha"
}, Je = t.createContext({ textParent: !1 });
function J(e) {
	let t = (0, G.c)(49), n, r, i, a, s, c, l, u, d, f, p, m, h, g;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = t[9], f = t[10], p = t[11], m = t[12], h = t[13], g = t[14]) : ({as: n, light: f, caps: i, bold: r, select: h, ellipsis: s, noWrap: p, fontSize: c, fontWeight: l, textColor: g, highlight: u, innerStyle: d, children: a, ...m} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = s, t[6] = c, t[7] = l, t[8] = u, t[9] = d, t[10] = f, t[11] = p, t[12] = m, t[13] = h, t[14] = g);
	let { textParent: _ } = o(Je), v = r && Ke._600, y = f && We.light, b = i && We.caps, x = c && Ge[`_${c}`], S = l && Ke[`_${l}`], C = g && qe[g], w = u && We.highlight, T;
	t[15] !== v || t[16] !== y || t[17] !== b || t[18] !== x || t[19] !== S || t[20] !== C || t[21] !== w ? (T = [
		v,
		y,
		b,
		x,
		S,
		C,
		w
	].filter(Xe), t[15] = v, t[16] = y, t[17] = b, t[18] = x, t[19] = S, t[20] = C, t[21] = w, t[22] = T) : T = t[22];
	let E = T.join(" ");
	if (_) {
		let e = n ?? "span", r;
		return t[23] !== e || t[24] !== a || t[25] !== m || t[26] !== E ? (r = /* @__PURE__ */ (0, K.jsx)(e, {
			className: E,
			...m,
			children: a
		}), t[23] = e, t[24] = a, t[25] = m, t[26] = E, t[27] = r) : r = t[27], r;
	}
	let D = h && We.select, O = s && We.ellipsis, k = p && We.noWrap, A = f && c === "18px" ? We.lighter : f && We.light, j = i && We.caps, M = r && Ke._600, N = c && Ge[`_${c}`] || Ge._14px, P = l && Ke[`_${l}`], F = g && qe[g] || qe.text, I;
	t[28] !== O || t[29] !== k || t[30] !== A || t[31] !== j || t[32] !== M || t[33] !== N || t[34] !== P || t[35] !== F || t[36] !== D ? (I = [
		We.Text,
		D,
		O,
		k,
		A,
		j,
		M,
		N,
		P,
		F
	].filter(Ye), t[28] = O, t[29] = k, t[30] = A, t[31] = j, t[32] = M, t[33] = N, t[34] = P, t[35] = F, t[36] = D, t[37] = I) : I = t[37];
	let L = I.join(" "), R = n, ee = L + " " + E, z;
	t[38] === Symbol.for("react.memo_cache_sentinel") ? (z = { textParent: !0 }, t[38] = z) : z = t[38];
	let B;
	t[39] === a ? B = t[40] : (B = /* @__PURE__ */ (0, K.jsx)(Je, {
		value: z,
		children: a
	}), t[39] = a, t[40] = B);
	let V;
	t[41] !== d || t[42] !== ee || t[43] !== B ? (V = /* @__PURE__ */ (0, K.jsx)("span", {
		className: ee,
		style: d,
		children: B
	}), t[41] = d, t[42] = ee, t[43] = B, t[44] = V) : V = t[44];
	let H;
	return t[45] !== m || t[46] !== R || t[47] !== V ? (H = /* @__PURE__ */ (0, K.jsx)(q, {
		as: R,
		...m,
		children: V
	}), t[45] = m, t[46] = R, t[47] = V, t[48] = H) : H = t[48], H;
}
function Ye(e) {
	return e;
}
function Xe(e) {
	return e;
}
var Ze = {
	Icon: "intuition_Icon_AM9LP",
	light: "intuition_light_UV5Le",
	bleed: "intuition_bleed_ScqI9"
};
// src/components/icon/Icon.tsx
function Qe(e) {
	let t = (0, G.c)(18), n, r, i, a, o, s, c;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7]) : ({light: a, icon: n, color: c, size: s, bleed: r, className: i, ...o} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c);
	let l = c === void 0 ? "text" : c, u = l && qe[l], d = a && Ze.light, f = r && Ze.bleed, p;
	t[8] !== i || t[9] !== u || t[10] !== d || t[11] !== f ? (p = [
		Ze.Icon,
		u,
		d,
		f,
		i
	].filter($e), t[8] = i, t[9] = u, t[10] = d, t[11] = f, t[12] = p) : p = t[12];
	let m = p.join(" "), h;
	return t[13] !== n || t[14] !== m || t[15] !== o || t[16] !== s ? (h = /* @__PURE__ */ (0, K.jsx)(n, {
		size: s,
		className: m,
		...o
	}), t[13] = n, t[14] = m, t[15] = o, t[16] = s, t[17] = h) : h = t[17], h;
}
function $e(e) {
	return e;
}
var et = {
	Button: "intuition_Button_ftEjZ",
	bleed: "intuition_bleed_aNrHD",
	hover: "intuition_hover_UcV77",
	selected: "intuition_selected_yMaHo",
	primary: "intuition_primary_xVJV9",
	solid: "intuition_solid_Im0Cd"
}, tt = ({ parentFillColor: e, solid: t, primary: n, hover: r, selected: i }) => {
	switch (!0) {
		case i: return "selected";
		case !r && t && n: return "primary";
		case t: return "icon";
		case r: return;
	}
}, nt = ({ primary: e, solid: t }) => {
	switch (!0) {
		case t && e: return "white";
		case e: return "primary";
	}
	return "text";
};
function rt(e) {
	let t = (0, G.c)(71), n, r, i, a, s, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
	if (t[0] !== e) {
		let { ref: o, type: c, bleed: l, solid: u, primary: E, hover: D, active: O, icon: k, iconColor: A, iconFill: j, iconSize: M, rightIcon: N, round: P, bold: F, titleColor: I, fontWeight: L, selected: R, opacityOnPress: ee, className: z, children: B, ...V } = e;
		v = o, C = c, r = l, S = u, g = E, d = D, n = O, f = k, p = A, m = j, h = M, y = N, b = P, w = F, T = I, s = L, x = R, a = z, i = B, _ = V, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = s, t[6] = d, t[7] = f, t[8] = p, t[9] = m, t[10] = h, t[11] = g, t[12] = _, t[13] = v, t[14] = y, t[15] = b, t[16] = x, t[17] = S, t[18] = C, t[19] = w, t[20] = T;
	} else n = t[1], r = t[2], i = t[3], a = t[4], s = t[5], d = t[6], f = t[7], p = t[8], m = t[9], h = t[10], g = t[11], _ = t[12], v = t[13], y = t[14], b = t[15], x = t[16], S = t[17], C = t[18], w = t[19], T = t[20];
	let E = C === void 0 ? "button" : C, D = w === void 0 || w, O = u(null), k = (S || n) && et.solid, A = g && et.primary, j = d && et.hover, M = x && et.selected, N = r && et.bleed, P;
	t[21] !== a || t[22] !== k || t[23] !== A || t[24] !== j || t[25] !== M || t[26] !== N ? (P = [
		et.Button,
		k,
		A,
		j,
		M,
		N,
		a
	].filter(it), t[21] = a, t[22] = k, t[23] = A, t[24] = j, t[25] = M, t[26] = N, t[27] = P) : P = t[27];
	let F = P.join(" "), { parentFillColor: I } = o(He), L;
	t[28] !== d || t[29] !== I || t[30] !== g || t[31] !== x || t[32] !== S ? (L = tt({
		parentFillColor: I,
		solid: S,
		primary: g,
		hover: d,
		selected: x
	}), t[28] = d, t[29] = I, t[30] = g, t[31] = x, t[32] = S, t[33] = L) : L = t[33];
	let R = L, ee;
	t[34] !== d || t[35] !== g || t[36] !== x || t[37] !== S || t[38] !== T ? (ee = T ?? nt({
		solid: S,
		primary: g,
		hover: d,
		selected: x
	}), t[34] = d, t[35] = g, t[36] = x, t[37] = S, t[38] = T, t[39] = ee) : ee = t[39];
	let z = ee, B;
	t[40] === Symbol.for("react.memo_cache_sentinel") ? (B = () => O.current, t[40] = B) : B = t[40], c(v, B);
	let V;
	t[41] === Symbol.for("react.memo_cache_sentinel") ? (V = () => {
		O.current && O.current.style.setProperty("--hover-color", "var(--icon-color)");
	}, t[41] = V) : V = t[41];
	let H;
	t[42] !== R || t[43] !== I ? (H = [R, I], t[42] = R, t[43] = I, t[44] = H) : H = t[44], l(V, H);
	let U = i ? "8px 12px" : "8px", te = b ? "max" : "2px", W;
	t[45] !== i || t[46] !== f || t[47] !== p || t[48] !== m || t[49] !== h || t[50] !== z ? (W = f && /* @__PURE__ */ (0, K.jsx)(Qe, {
		bleed: !0,
		absoluteStrokeWidth: !0,
		strokeWidth: 1.5,
		icon: f,
		size: h ?? 16,
		color: p ?? z,
		fill: m ? "currentColor" : "none",
		style: i ? void 0 : {
			marginLeft: -1,
			marginRight: -1
		}
	}), t[45] = i, t[46] = f, t[47] = p, t[48] = m, t[49] = h, t[50] = z, t[51] = W) : W = t[51];
	let ne;
	t[52] !== D || t[53] !== i || t[54] !== s || t[55] !== z ? (ne = typeof i == "string" ? /* @__PURE__ */ (0, K.jsx)(J, {
		bold: !s && D,
		fontWeight: s,
		textColor: z,
		style: { textAlign: "left" },
		children: i
	}) : i, t[52] = D, t[53] = i, t[54] = s, t[55] = z, t[56] = ne) : ne = t[56];
	let re;
	t[57] !== i || t[58] !== y || t[59] !== z ? (re = y && /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		align: "middle right",
		children: /* @__PURE__ */ (0, K.jsx)(Qe, {
			bleed: !0,
			icon: y,
			size: 16,
			color: z,
			strokeWidth: 2.5,
			style: {
				marginRight: i ? -3 : 0,
				justifySelf: "flex-end"
			}
		})
	}), t[57] = i, t[58] = y, t[59] = z, t[60] = re) : re = t[60];
	let ie;
	return t[61] !== F || t[62] !== R || t[63] !== _ || t[64] !== U || t[65] !== te || t[66] !== W || t[67] !== ne || t[68] !== re || t[69] !== E ? (ie = /* @__PURE__ */ (0, K.jsxs)(q, {
		ref: O,
		horizontal: !0,
		as: "button",
		type: E,
		cursor: "pointer",
		padding: U,
		spacing: "8px",
		align: "middle center",
		cornerRadius: te,
		fillColor: R,
		className: F,
		..._,
		children: [
			W,
			ne,
			re
		]
	}), t[61] = F, t[62] = R, t[63] = _, t[64] = U, t[65] = te, t[66] = W, t[67] = ne, t[68] = re, t[69] = E, t[70] = ie) : ie = t[70], ie;
}
function it(e) {
	return e;
}
rt.Menu = function({ solid: e, cornerRadius: t, children: n, ...r }) {
	return /* @__PURE__ */ (0, K.jsx)(Y, {
		anchor: "bottom left",
		...r,
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			solid: e,
			rightIcon: w,
			cornerRadius: t,
			children: n
		})
	});
}, rt.Group = function({ children: e, ...n }) {
	let r = t.Children.toArray(e);
	return /* @__PURE__ */ (0, K.jsx)(q, {
		horizontal: !0,
		...n,
		children: r.map((e, n) => t.isValidElement(e) && t.cloneElement(e, { style: {
			...e.props.style,
			marginLeft: e.props.solid ? 1 : -1,
			borderTopLeftRadius: n > 0 ? 0 : void 0,
			borderBottomLeftRadius: n > 0 ? 0 : void 0,
			borderTopRightRadius: n < r.length - 1 ? 0 : void 0,
			borderBottomRightRadius: n < r.length - 1 ? 0 : void 0
		} }))
	});
};
var at = {
	Input: "intuition_Input_puyHL",
	top_right_bottom_left: "intuition_top_right_bottom_left_SiJeV",
	bottom: "intuition_bottom_dlMLY",
	borderOnFocus: "intuition_borderOnFocus_Pdc1y",
	flush: "intuition_flush_-OGa9"
}, ot = (e) => {
	let t = (0, G.c)(66), n, r, i, a, o, s, f, p, m, h, g, _, v, y, b, x, S, C, w;
	if (t[0] !== e) {
		let { type: c, label: l, value: u, lines: d, border: T, flush: E, borderOnFocus: D, multiline: O, icon: k, inputRef: A, hidden: j, placeholder: M, autoFocus: N, name: P, changeOnEnter: F, innerStyle: I, onKeyDown: L, onChange: R, onValueChange: ee, ...z } = e;
		w = c, h = l, n = u, C = T, o = E, i = D, g = O, f = k, m = A, s = j, x = M, r = N, _ = P, a = F, p = I, y = L, v = R, b = ee, S = z, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = f, t[8] = p, t[9] = m, t[10] = h, t[11] = g, t[12] = _, t[13] = v, t[14] = y, t[15] = b, t[16] = x, t[17] = S, t[18] = C, t[19] = w;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], f = t[7], p = t[8], m = t[9], h = t[10], g = t[11], _ = t[12], v = t[13], y = t[14], b = t[15], x = t[16], S = t[17], C = t[18], w = t[19];
	let T = C === void 0 || C, [E, D] = d(n), [O, k] = d(n), A = u(null), j;
	t[20] === Symbol.for("react.memo_cache_sentinel") ? (j = () => A.current, t[20] = j) : j = t[20], c(m, j), n !== O && (k(E), D(n));
	let M;
	t[21] !== y || t[22] !== b || t[23] !== E ? (M = (e) => {
		y?.(e), e.key === "Enter" && E !== void 0 && b?.(E);
	}, t[21] = y, t[22] = b, t[23] = E, t[24] = M) : M = t[24];
	let N = M, P;
	t[25] !== a || t[26] !== b || t[27] !== E ? (P = (e) => {
		let t = e.currentTarget;
		a === !0 && e.key === "Enter" && E !== void 0 && (e.preventDefault(), b?.(E), t.value = "");
	}, t[25] = a, t[26] = b, t[27] = E, t[28] = P) : P = t[28];
	let F = P, I;
	t[29] === v ? I = t[30] : (I = (e) => {
		D(e.currentTarget.value), v?.(e);
	}, t[29] = v, t[30] = I);
	let L = I, R;
	t[31] !== n || t[32] !== b || t[33] !== E ? (R = () => {
		E !== void 0 && E !== n && b?.(E);
	}, t[31] = n, t[32] = b, t[33] = E, t[34] = R) : R = t[34];
	let ee = R, z;
	t[35] === g ? z = t[36] : (z = () => {
		g === !0 && A.current && (A.current.style.height = "", A.current.style.height = `${A.current.scrollHeight}px`);
	}, t[35] = g, t[36] = z), l(z);
	let B = o === !0 && at.flush, V = T && at[T === !0 ? "top_right_bottom_left" : T.replace(/ /, "_")], H = i && at.borderOnFocus, U;
	t[37] !== H || t[38] !== B || t[39] !== V ? (U = [
		at.Input,
		B,
		V,
		H
	].filter(st), t[37] = H, t[38] = B, t[39] = V, t[40] = U) : U = t[40];
	let te = U.join(" "), W;
	t[41] !== r || t[42] !== ee || t[43] !== L || t[44] !== N || t[45] !== F || t[46] !== p || t[47] !== g || t[48] !== _ || t[49] !== x || t[50] !== w || t[51] !== E ? (W = g === !0 ? /* @__PURE__ */ (0, K.jsx)("textarea", {
		ref: A,
		name: _,
		value: E,
		autoFocus: r,
		placeholder: x,
		style: {
			background: "transparent",
			...p
		},
		onKeyDown: F,
		onChange: L,
		onBlur: ee
	}) : /* @__PURE__ */ (0, K.jsx)("input", {
		ref: A,
		type: w,
		name: _,
		value: E,
		autoFocus: r,
		placeholder: x,
		style: {
			background: "transparent",
			...p
		},
		onKeyDown: N,
		onChange: L,
		onBlur: ee
	}), t[41] = r, t[42] = ee, t[43] = L, t[44] = N, t[45] = F, t[46] = p, t[47] = g, t[48] = _, t[49] = x, t[50] = w, t[51] = E, t[52] = W) : W = t[52];
	let ne = W, re = w === "date", ie;
	t[53] === f ? ie = t[54] : (ie = f && /* @__PURE__ */ (0, K.jsx)(Qe, {
		icon: f,
		size: 16
	}), t[53] = f, t[54] = ie);
	let ae;
	t[55] !== T || t[56] !== te || t[57] !== ne || t[58] !== S || t[59] !== ie ? (ae = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: T,
		align: "middle left",
		spacing: "4px",
		className: te,
		...S,
		children: [ie, ne]
	}), t[55] = T, t[56] = te, t[57] = ne, t[58] = S, t[59] = ie, t[60] = ae) : ae = t[60];
	let oe;
	return t[61] !== s || t[62] !== h || t[63] !== re || t[64] !== ae ? (oe = /* @__PURE__ */ (0, K.jsx)(Ct, {
		flex: !0,
		label: h,
		hidden: s,
		chevron: re,
		children: ae
	}), t[61] = s, t[62] = h, t[63] = re, t[64] = ae, t[65] = oe) : oe = t[65], oe;
};
function st(e) {
	return e !== !1;
}
// src/components/toggle/Toggle.tsx
function ct(e) {
	let t = (0, G.c)(14), { value: n, icon: r, iconColor: i, children: a, onValueChange: o } = e, s;
	t[0] !== o || t[1] !== n ? (s = () => {
		o?.(!n);
	}, t[0] = o, t[1] = n, t[2] = s) : s = t[2];
	let c = s, l = !n, u = n ? i : void 0, d;
	t[3] !== r || t[4] !== l || t[5] !== u ? (d = /* @__PURE__ */ (0, K.jsx)(Qe, {
		bleed: !0,
		light: l,
		icon: r,
		size: 14,
		color: u
	}), t[3] = r, t[4] = l, t[5] = u, t[6] = d) : d = t[6];
	let f = !n, p;
	t[7] !== a || t[8] !== f ? (p = /* @__PURE__ */ (0, K.jsx)(J, {
		light: f,
		ellipsis: !0,
		children: a
	}), t[7] = a, t[8] = f, t[9] = p) : p = t[9];
	let m;
	return t[10] !== c || t[11] !== d || t[12] !== p ? (m = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		opacityOnPress: !0,
		spacing: "4px",
		align: "middle left",
		cursor: "pointer",
		onClick: c,
		children: [d, p]
	}), t[10] = c, t[11] = d, t[12] = p, t[13] = m) : m = t[13], m;
}
// src/components/divider/Divider.tsx
function lt(e) {
	let t = (0, G.c)(22), n, r, i;
	if (t[0] === e ? (n = t[1], r = t[2], i = t[3]) : ({size: r, style: i, ...n} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i), r) {
		let e;
		t[4] === r ? e = t[5] : (e = /* @__PURE__ */ (0, K.jsx)(q, { padding: r }), t[4] = r, t[5] = e);
		let a;
		t[6] === i ? a = t[7] : (a = {
			...i,
			minWidth: 1,
			minHeight: 1,
			alignSelf: "stretch"
		}, t[6] = i, t[7] = a);
		let o;
		t[8] !== n || t[9] !== a ? (o = /* @__PURE__ */ (0, K.jsx)(q, {
			fillColor: "divider",
			style: a,
			...n
		}), t[8] = n, t[9] = a, t[10] = o) : o = t[10];
		let s;
		t[11] === r ? s = t[12] : (s = /* @__PURE__ */ (0, K.jsx)(q, { padding: r }), t[11] = r, t[12] = s);
		let c;
		return t[13] !== e || t[14] !== o || t[15] !== s ? (c = /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [
			e,
			o,
			s
		] }), t[13] = e, t[14] = o, t[15] = s, t[16] = c) : c = t[16], c;
	}
	let a;
	t[17] === i ? a = t[18] : (a = {
		...i,
		minWidth: 1,
		minHeight: 1,
		alignSelf: "stretch"
	}, t[17] = i, t[18] = a);
	let o;
	return t[19] !== n || t[20] !== a ? (o = /* @__PURE__ */ (0, K.jsx)(q, {
		fillColor: "divider",
		style: a,
		...n
	}), t[19] = n, t[20] = a, t[21] = o) : o = t[21], o;
}
var ut = { List: "intuition_List_1TxLl" };
// src/components/list/List.tsx
function dt(e) {
	let n = (0, G.c)(8), r, i;
	n[0] === e ? (r = n[1], i = n[2]) : ({children: r, ...i} = e, n[0] = e, n[1] = r, n[2] = i);
	let a;
	n[3] === r ? a = n[4] : (a = t.Children.map(r, ft), n[3] = r, n[4] = a);
	let o;
	return n[5] !== i || n[6] !== a ? (o = /* @__PURE__ */ (0, K.jsx)(q, {
		border: !0,
		spacing: "1px",
		fillColor: "divider",
		cornerRadius: "4px",
		className: ut.List,
		...i,
		children: a
	}), n[5] = i, n[6] = a, n[7] = o) : o = n[7], o;
}
function ft(e, n) {
	return t.isValidElement(e) && e;
}
// src/components/popover/Popover.tsx
function pt({ ref: e, content: n, isVisible: r, anchor: i = "bottom left", offsetTop: a = 0, noPortal: o, children: s, style: d, ...p }) {
	let m = u(null), h = u(null);
	c(e, () => m.current), l(() => {
		let e = m.current?.closest("#window")?.querySelector("#overlay");
		if (o && r && m.current && h.current) {
			let t = m.current.getBoundingClientRect(), n = h.current.getBoundingClientRect(), r = e.getBoundingClientRect();
			i === "top right" ? (h.current.style.left = `${t.width}px`, h.current.style.top = `${t.top - n.top}px`) : (h.current.style.left = `${t.left + 0 - r.left}px`, h.current.style.top = `${t.bottom + 0 - r.top}px`);
		} else if (r && m.current && h.current) {
			let t = m.current.getBoundingClientRect(), n = h.current.getBoundingClientRect(), r = e.getBoundingClientRect();
			i === "top right" ? (h.current.style.left = `${t.right - r.left}px`, h.current.style.top = `${t.top - 8 - r.top + a}px`) : i === "bottom right" ? (h.current.style.left = `${t.right - n.width}px`, h.current.style.top = `${t.top + t.height + a}px`) : i === "bottom left" && (h.current.style.left = `${t.left + 0 - r.left}px`, h.current.style.top = `${t.bottom + 0 - r.top + a}px`);
		}
	}, [
		i,
		r,
		o,
		a
	]);
	let g = m.current?.closest("#window")?.querySelector("#overlay"), _ = t.Children.only(s), v = /* @__PURE__ */ (0, K.jsx)(q, {
		ref: h,
		absolute: !0,
		shadow: !0,
		fillColor: "content",
		cornerRadius: "4px",
		style: {
			pointerEvents: "auto",
			...d
		},
		...p,
		children: n
	});
	return /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [
		t.isValidElement(_) && t.cloneElement(_, {
			ref: m,
			opacityOnPress: !0
		}),
		o && r && g && v,
		!o && r && g && f(v, g)
	] });
}
function Y(e) {
	let r = (0, G.c)(39), a, o, c, l, f, p, m, h;
	r[0] === e ? (a = r[1], o = r[2], c = r[3], l = r[4], f = r[5], p = r[6], m = r[7], h = r[8]) : ({items: l, header: c, footer: o, style: h, children: a, onItemSelect: f, onVisibilityChange: p, ...m} = e, r[0] = e, r[1] = a, r[2] = o, r[3] = c, r[4] = l, r[5] = f, r[6] = p, r[7] = m, r[8] = h);
	let [g, _] = d(!1), v = u(null), y;
	r[9] === f ? y = r[10] : (y = (e) => {
		_(!1), f?.(e);
	}, r[9] = f, r[10] = y);
	let b = y, x;
	r[11] === Symbol.for("react.memo_cache_sentinel") ? (x = (e) => {
		v.current && v.current !== e.target && !v.current?.contains(e.target) && _(!1);
	}, r[11] = x) : x = r[11];
	let S = x, C, w;
	r[12] === Symbol.for("react.memo_cache_sentinel") ? (C = () => (document.addEventListener("pointerdown", S), () => {
		document.removeEventListener("pointerdown", S);
	}), w = [S], r[12] = C, r[13] = w) : (C = r[12], w = r[13]), s(C, w);
	let T, E;
	r[14] !== g || r[15] !== p ? (T = () => {
		p?.(g);
	}, E = [g, p], r[14] = g, r[15] = p, r[16] = T, r[17] = E) : (T = r[16], E = r[17]), s(T, E);
	let D;
	r[18] === c ? D = r[19] : (D = c && /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [c, /* @__PURE__ */ (0, K.jsx)(lt, {})] }), r[18] = c, r[19] = D);
	let O;
	if (r[20] !== b || r[21] !== l) {
		let e;
		r[23] === b ? e = r[24] : (e = (e, t) => i(e) && n(e, {
			key: t,
			onSelect: (...t) => {
				let n = t;
				b(...n), e.props.onSelect?.(...n);
			}
		}), r[23] = b, r[24] = e), O = l.map(e), r[20] = b, r[21] = l, r[22] = O;
	} else O = r[22];
	let k;
	r[25] === O ? k = r[26] : (k = /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "8px 0px",
		children: O
	}), r[25] = O, r[26] = k);
	let A;
	r[27] === o ? A = r[28] : (A = o && /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [/* @__PURE__ */ (0, K.jsx)(lt, {}), o] }), r[27] = o, r[28] = A);
	let j;
	r[29] !== A || r[30] !== D || r[31] !== k ? (j = /* @__PURE__ */ (0, K.jsxs)(q, {
		ref: v,
		children: [
			D,
			k,
			A
		]
	}), r[29] = A, r[30] = D, r[31] = k, r[32] = j) : j = r[32];
	let M = j, N;
	if (r[33] !== a || r[34] !== g || r[35] !== M || r[36] !== m || r[37] !== h) {
		let e = t.Children.only(a);
		N = /* @__PURE__ */ (0, K.jsx)(pt, {
			isVisible: g,
			content: M,
			...m,
			children: t.isValidElement(e) && t.cloneElement(e, {
				style: {
					...e.props.style,
					...h
				},
				cursor: "pointer",
				onClick: (t) => {
					_(mt), e.props.onClick?.(t);
				}
			})
		}), r[33] = a, r[34] = g, r[35] = M, r[36] = m, r[37] = h, r[38] = N;
	} else N = r[38];
	return N;
}
function mt(e) {
	return !e;
}
Y.Item = function(e) {
	let t = (0, G.c)(19), n, r, i, a, o, s, c;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7]) : ({title: s, value: c, style: o, children: n, onClick: r, onSelect: i, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c);
	let l;
	t[8] !== r || t[9] !== i || t[10] !== c ? (l = (e) => {
		r?.(e), e.isPropagationStopped() || i?.(c);
	}, t[8] = r, t[9] = i, t[10] = c, t[11] = l) : l = t[11];
	let u = l, d;
	t[12] === o ? d = t[13] : (d = {
		whiteSpace: "nowrap",
		...o
	}, t[12] = o, t[13] = d);
	let f = s ?? n, p;
	return t[14] !== u || t[15] !== a || t[16] !== d || t[17] !== f ? (p = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		align: "middle left",
		fontWeight: "400",
		cornerRadius: "0px",
		tooltipAnchor: "right",
		style: d,
		onClick: u,
		...a,
		children: f
	}), t[14] = u, t[15] = a, t[16] = d, t[17] = f, t[18] = p) : p = t[18], p;
}, Y.Divider = function() {
	let e = (0, G.c)(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, K.jsx)(lt, { style: { margin: "8px 12px" } }), e[0] = t) : t = e[0], t;
}, Y.Group = function(e) {
	let t = (0, G.c)(4), { label: n } = e, r, i;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = { margin: "8px 12px" }, i = {
		fontSize: 11,
		lineHeight: "17px",
		whiteSpace: "nowrap"
	}, t[0] = r, t[1] = i) : (r = t[0], i = t[1]);
	let a;
	return t[2] === n ? a = t[3] : (a = /* @__PURE__ */ (0, K.jsx)(J, {
		light: !0,
		caps: !0,
		style: r,
		innerStyle: i,
		children: n
	}), t[2] = n, t[3] = a), a;
};
var ht = { Checkbox: "intuition_Checkbox_KUpB2" };
// src/components/checkbox/Checkbox.tsx
function gt(e) {
	let t = (0, G.c)(32), n, r, i, a, o, s, c, l;
	if (t[0] !== e) {
		let { ref: u, label: d, value: f, icon: p, opacityOnPress: m, fillColor: h, onValueChange: g, onClick: _, ...v } = e;
		s = u, r = d, l = f, n = p, c = h, a = g, i = _, o = v, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c, t[8] = l;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7], l = t[8];
	let u = c === void 0 ? "primary" : c, d;
	t[9] === a ? d = t[10] : (d = (e) => {
		a?.(e.currentTarget.checked);
	}, t[9] = a, t[10] = d);
	let f = d, p = l ? u : void 0, m = !l, h;
	t[11] !== f || t[12] !== o || t[13] !== l ? (h = /* @__PURE__ */ (0, K.jsx)(q, {
		absolute: !0,
		as: "input",
		type: "checkbox",
		checked: l,
		className: ht.Checkbox,
		onChange: f,
		...o
	}), t[11] = f, t[12] = o, t[13] = l, t[14] = h) : h = t[14];
	let g;
	t[15] !== n || t[16] !== l ? (g = l && /* @__PURE__ */ (0, K.jsx)(Qe, {
		icon: n ?? C,
		size: 20,
		color: "white"
	}), t[15] = n, t[16] = l, t[17] = g) : g = t[17];
	let _;
	t[18] !== p || t[19] !== m || t[20] !== h || t[21] !== g ? (_ = /* @__PURE__ */ (0, K.jsxs)(q, {
		border: m,
		borderColor: "gray-4",
		fillColor: p,
		cornerRadius: "2px",
		align: "middle center",
		className: ht.Checkbox,
		children: [h, g]
	}), t[18] = p, t[19] = m, t[20] = h, t[21] = g, t[22] = _) : _ = t[22];
	let v;
	t[23] === r ? v = t[24] : (v = r && /* @__PURE__ */ (0, K.jsx)(J, { children: r }), t[23] = r, t[24] = v);
	let y;
	t[25] !== i || t[26] !== s || t[27] !== _ || t[28] !== v ? (y = /* @__PURE__ */ (0, K.jsxs)(q, {
		ref: s,
		horizontal: !0,
		opacityOnPress: !0,
		spacing: "8px",
		align: "middle left",
		onClick: i,
		children: [_, v]
	}), t[25] = i, t[26] = s, t[27] = _, t[28] = v, t[29] = y) : y = t[29];
	let b = y;
	if (!r) return b;
	let x;
	return t[30] === b ? x = t[31] : (x = /* @__PURE__ */ (0, K.jsx)(q, {
		as: "label",
		children: b
	}), t[30] = b, t[31] = x), x;
}
// src/components/select/Select.tsx
function _t(e) {
	let t = (0, G.c)(12), n, r, i, a;
	if (t[0] !== e) {
		let { label: o, value: s, onClick: c, onSelect: l, ...u } = e;
		n = o, a = s, r = l, i = u, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a;
	} else n = t[1], r = t[2], i = t[3], a = t[4];
	let o;
	t[5] !== r || t[6] !== a ? (o = () => {
		r?.(a);
	}, t[5] = r, t[6] = a, t[7] = o) : o = t[7];
	let s = o, c;
	return t[8] !== s || t[9] !== n || t[10] !== i ? (c = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: n,
		onClick: s,
		...i
	}), t[8] = s, t[9] = n, t[10] = i, t[11] = c) : c = t[11], c;
}
function vt({ label: e, value: t, options: n = [], multiple: r, flipped: i, fallback: a, onValueChange: o, ...s }) {
	let c = (e) => {
		if (r) {
			if (Array.isArray(t)) {
				let n = t.includes(e) ? t.filter((t) => t !== e) : [...t, e];
				o?.(n.length === 0 ? void 0 : n);
			} else e === void 0 ? o?.(e) : o?.([e]);
		} else e !== t && o?.(e);
	}, l = n.flatMap((e, r) => "options" in e == 1 ? [
		e.divider && r !== 0 && /* @__PURE__ */ (0, K.jsx)(Y.Divider, {}),
		...e.label ? [/* @__PURE__ */ (0, K.jsx)(Y.Group, { label: e.label })] : [],
		...e.options.map((e) => /* @__PURE__ */ (0, K.jsx)(_t, {
			selected: Array.isArray(t) ? t.includes(e.value) : e.value === t,
			icon: e.icon,
			iconColor: e.iconColor,
			iconFill: e.iconFill,
			label: e.label,
			value: e.value,
			tooltip: e.tooltip,
			onSelect: c
		})),
		e.divider && r !== n.length - 1 && /* @__PURE__ */ (0, K.jsx)(Y.Divider, {})
	].filter((e) => e !== !1) : /* @__PURE__ */ (0, K.jsx)(_t, {
		selected: e.value === t,
		icon: e.icon,
		iconColor: e.iconColor,
		iconFill: e.iconFill,
		label: e.label,
		value: e.value,
		tooltip: e.tooltip,
		onSelect: c
	})).filter((e) => e !== void 0), u = n.flatMap((e) => "options" in e ? e.options : [e]).filter((e) => Array.isArray(t) ? t.includes(e.value) : e.value === t);
	return /* @__PURE__ */ (0, K.jsx)(q, { children: /* @__PURE__ */ (0, K.jsx)(Y, {
		items: l,
		offsetTop: 8,
		anchor: i ? "bottom right" : void 0,
		...s,
		children: /* @__PURE__ */ (0, K.jsx)(Ct, {
			chevron: !0,
			label: e,
			flipped: i,
			children: u.length > 0 ? /* @__PURE__ */ (0, K.jsx)(q, {
				horizontal: !0,
				spacing: "12px",
				children: u.map((e) => /* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					spacing: "4px",
					align: "middle left",
					children: [e.icon && /* @__PURE__ */ (0, K.jsx)(Qe, {
						icon: e.icon,
						color: e.iconColor,
						fill: e.iconFill ? "currentColor" : "none",
						size: 14,
						style: { margin: "-2px 0" }
					}), /* @__PURE__ */ (0, K.jsx)(J, {
						noWrap: !0,
						children: e.label
					})]
				}, String(e.value)))
			}) : /* @__PURE__ */ (0, K.jsxs)(q, {
				horizontal: !0,
				spacing: "4px",
				align: "middle left",
				children: [a?.icon && /* @__PURE__ */ (0, K.jsx)(Qe, {
					icon: a.icon,
					color: a.iconColor,
					fill: a.iconFill ? "currentColor" : "none",
					size: 14,
					style: { margin: "-2px 0" }
				}), /* @__PURE__ */ (0, K.jsx)(J, {
					noWrap: !0,
					children: a?.label
				})]
			})
		})
	}) });
}
// src/components/form/Form.tsx
function yt() {}
var bt = r({
	fields: {},
	placeholders: {},
	onFieldChange: () => void 0
});
function xt(e) {
	let n = (0, G.c)(9), { name: r, children: i } = e, { fields: a, placeholders: s, onFieldChange: c } = o(bt), l;
	n[0] !== r || n[1] !== c ? (l = (e) => {
		c(r, e);
	}, n[0] = r, n[1] = c, n[2] = l) : l = n[2];
	let u = l, d;
	if (n[3] !== i || n[4] !== a || n[5] !== u || n[6] !== r || n[7] !== s) {
		let e = t.Children.only(i);
		d = t.isValidElement(e) && t.cloneElement(e, {
			value: a[r],
			placeholder: s?.[r] ?? e.props.placeholder,
			onValueChange: u
		}), n[3] = i, n[4] = a, n[5] = u, n[6] = r, n[7] = s, n[8] = d;
	} else d = n[8];
	return d;
}
xt.withComponent = (e) => ({ name: t, ...n }) => /* @__PURE__ */ (0, K.jsx)(St.Field, {
	name: t,
	children: /* @__PURE__ */ (0, K.jsx)(e, {
		name: t,
		...n
	})
});
function St(e) {
	let t = (0, G.c)(16), n, r, i, a, o;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5]) : ({fields: r, children: n, placeholders: i, onFieldChange: o, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o);
	let s = o === void 0 ? yt : o, c;
	t[6] !== r || t[7] !== s || t[8] !== i ? (c = {
		fields: r,
		placeholders: i,
		onFieldChange: s
	}, t[6] = r, t[7] = s, t[8] = i, t[9] = c) : c = t[9];
	let l = c, u;
	t[10] !== n || t[11] !== a ? (u = /* @__PURE__ */ (0, K.jsx)(q, {
		as: "form",
		...a,
		children: n
	}), t[10] = n, t[11] = a, t[12] = u) : u = t[12];
	let d;
	return t[13] !== l || t[14] !== u ? (d = /* @__PURE__ */ (0, K.jsx)(bt, {
		value: l,
		children: u
	}), t[13] = l, t[14] = u, t[15] = d) : d = t[15], d;
}
St.Field = xt;
// src/components/label/Label.tsx
function Ct(e) {
	let t = (0, G.c)(33), n, r, i, a, o, s, c, l, u, d, f;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7], l = t[8], u = t[9], d = t[10], f = t[11]) : ({flex: i, label: s, labelProps: c, chevron: n, flipped: a, hidden: o, children: r, style: f, onPointerDown: u, onClick: l, ...d} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c, t[8] = l, t[9] = u, t[10] = d, t[11] = f);
	let p;
	t[12] !== n || t[13] !== a || t[14] !== s || t[15] !== c ? (p = s && /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "4px",
		align: "middle left",
		style: a ? { flexDirection: "row-reverse" } : void 0,
		children: [/* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			caps: !0,
			noWrap: !0,
			fontSize: "12px",
			innerStyle: {
				fontSize: 11,
				lineHeight: "17px"
			},
			...c,
			children: s
		}), n && /* @__PURE__ */ (0, K.jsx)(Qe, {
			icon: w,
			size: 16,
			style: {
				opacity: .6,
				margin: -4,
				strokeWidth: 1
			}
		})]
	}), t[12] = n, t[13] = a, t[14] = s, t[15] = c, t[16] = p) : p = t[16];
	let m = a ? "row-reverse" : void 0, h;
	t[17] !== f || t[18] !== m ? (h = {
		...f,
		flexDirection: m
	}, t[17] = f, t[18] = m, t[19] = h) : h = t[19];
	let g;
	t[20] !== r || t[21] !== d || t[22] !== h ? (g = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		...d,
		style: h,
		children: r
	}), t[20] = r, t[21] = d, t[22] = h, t[23] = g) : g = t[23];
	let _;
	return t[24] !== i || t[25] !== o || t[26] !== l || t[27] !== u || t[28] !== d.cursor || t[29] !== d.opacityOnPress || t[30] !== p || t[31] !== g ? (_ = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: i,
		spacing: "8px",
		cursor: d.cursor,
		hidden: o,
		opacityOnPress: d.opacityOnPress,
		onPointerDown: u,
		onClick: l,
		children: [p, g]
	}), t[24] = i, t[25] = o, t[26] = l, t[27] = u, t[28] = d.cursor, t[29] = d.opacityOnPress, t[30] = p, t[31] = g, t[32] = _) : _ = t[32], _;
}
var wt = {
	Image: "intuition_Image_JImG7",
	border: "intuition_border_H7F-R",
	Stack: "intuition_Stack_fV6S0",
	StackItem: "intuition_StackItem_VPbNX"
};
// src/components/avatar/Avatar.tsx
function Tt(e) {
	let t = (0, G.c)(39), n, r, i, a, o, s, c, l, u, d;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7], l = t[8], u = t[9], d = t[10]) : ({name: l, label: c, badge: n, chevron: r, flipped: i, imageOnly: o, imageBorder: a, imageFillColor: d, imageTextColor: s, ...u} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c, t[8] = l, t[9] = u, t[10] = d);
	let f = d === void 0 ? "icon" : d, p;
	t[11] === l ? p = t[12] : (p = l?.split(" ").map(Dt).join(""), t[11] = l, t[12] = p);
	let m = p, h = a && wt.border, g;
	t[13] === h ? g = t[14] : (g = [wt.Image, h].filter(Et), t[13] = h, t[14] = g);
	let _ = g.join(" "), v;
	t[15] === i ? v = t[16] : (v = i ? { flexDirection: "row-reverse" } : void 0, t[15] = i, t[16] = v);
	let y;
	t[17] !== s || t[18] !== m ? (y = /* @__PURE__ */ (0, K.jsx)(J, {
		fontSize: "12px",
		fontWeight: "600",
		textColor: s,
		children: m
	}), t[17] = s, t[18] = m, t[19] = y) : y = t[19];
	let b;
	t[20] === n ? b = t[21] : (b = n && /* @__PURE__ */ (0, K.jsx)(Qe, {
		icon: n,
		size: 14,
		color: "primary",
		fill: "white",
		style: {
			position: "absolute",
			top: -1,
			left: -1
		}
	}), t[20] = n, t[21] = b);
	let x;
	t[22] !== a || t[23] !== _ || t[24] !== f || t[25] !== y || t[26] !== b ? (x = /* @__PURE__ */ (0, K.jsxs)(q, {
		border: a,
		borderColor: "primary",
		cornerRadius: "max",
		fillColor: f,
		align: "middle center",
		className: _,
		children: [y, b]
	}), t[22] = a, t[23] = _, t[24] = f, t[25] = y, t[26] = b, t[27] = x) : x = t[27];
	let S;
	t[28] !== r || t[29] !== i || t[30] !== o || t[31] !== c || t[32] !== l ? (S = !o && /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "8px",
		align: i ? "middle right" : "middle left",
		children: [/* @__PURE__ */ (0, K.jsxs)(q, {
			horizontal: !0,
			spacing: "4px",
			align: "middle left",
			style: i ? { flexDirection: "row-reverse" } : void 0,
			children: [/* @__PURE__ */ (0, K.jsx)(J, {
				noWrap: !0,
				children: l
			}), r && /* @__PURE__ */ (0, K.jsx)(Qe, {
				icon: w,
				size: 16,
				style: {
					margin: -4,
					strokeWidth: 1
				}
			})]
		}), c && /* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			noWrap: !0,
			fontSize: "12px",
			children: c
		})]
	}), t[28] = r, t[29] = i, t[30] = o, t[31] = c, t[32] = l, t[33] = S) : S = t[33];
	let C;
	return t[34] !== u || t[35] !== v || t[36] !== x || t[37] !== S ? (C = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "8px",
		align: "middle left",
		...u,
		style: v,
		children: [x, S]
	}), t[34] = u, t[35] = v, t[36] = x, t[37] = S, t[38] = C) : C = t[38], C;
}
function Et(e) {
	return e;
}
function Dt(e) {
	return e[0]?.toUpperCase();
}
Tt.Empty = function({ ...e }) {
	return /* @__PURE__ */ (0, K.jsx)(q, {
		cornerRadius: "max",
		className: [wt.Image, wt.StackItem].join(" "),
		style: { border: "1.5px dashed var(--divider-color)" },
		...e
	});
}, Tt.Stack = function({ children: e, ...n }) {
	let r = t.Children.toArray(e);
	return /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		className: wt.Stack,
		...n,
		children: [t.Children.map(e, (e) => t.isValidElement(e) && t.cloneElement(e, { className: wt.StackItem })), r.length === 0 && /* @__PURE__ */ (0, K.jsx)(Tt.Empty, {})]
	});
};
var Ot = { text: "intuition_text_-bQVx" };
// src/components/chip/Chip.tsx
function kt(e) {
	let t = (0, G.c)(48), n, r, i, a, o, c, l, d, f, p, m, h, g, _, v, y, b;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], c = t[6], l = t[7], d = t[8], f = t[9], p = t[10], m = t[11], h = t[12], g = t[13], _ = t[14], v = t[15], y = t[16], b = t[17]) : ({ref: g, as: n, to: y, icon: o, fontSize: a, iconSize: d, iconColor: c, iconLight: l, fillColor: i, outlineColor: v, tooltip: b, opacityOnPress: m, children: r, style: _, onPointerDown: p, onClick: f, ...h} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = c, t[7] = l, t[8] = d, t[9] = f, t[10] = p, t[11] = m, t[12] = h, t[13] = g, t[14] = _, t[15] = v, t[16] = y, t[17] = b);
	let x = v === void 0 ? "content" : v, S = u(null), C, w;
	t[18] !== i || t[19] !== x ? (C = () => {
		S.current && i && S.current.style.setProperty("--outline-color", `var(--${x}-color)`);
	}, w = [i, x], t[18] = i, t[19] = x, t[20] = C, t[21] = w) : (C = t[20], w = t[21]), s(C, w);
	let T = n, E;
	t[22] === Symbol.for("react.memo_cache_sentinel") ? (E = { textDecoration: "none" }, t[22] = E) : E = t[22];
	let D;
	t[23] !== o || t[24] !== c || t[25] !== l || t[26] !== d ? (D = o && /* @__PURE__ */ (0, K.jsx)(Qe, {
		bleed: !0,
		icon: o,
		size: d ?? 14,
		color: c,
		style: { opacity: l ? .6 : void 0 }
	}), t[23] = o, t[24] = c, t[25] = l, t[26] = d, t[27] = D) : D = t[27];
	let O = i ? a === "12px" ? "2px 4px" : "4px" : void 0, k = i ? a === "12px" ? "-2px 0" : "-4px 0" : void 0, A;
	t[28] !== _ || t[29] !== k ? (A = {
		margin: k,
		..._
	}, t[28] = _, t[29] = k, t[30] = A) : A = t[30];
	let j;
	t[31] !== r || t[32] !== i || t[33] !== a || t[34] !== h || t[35] !== O || t[36] !== A ? (j = /* @__PURE__ */ (0, K.jsx)(J, {
		ref: S,
		fontSize: a,
		fillColor: i,
		cornerRadius: "2px",
		padding: O,
		className: Ot.text,
		style: A,
		...h,
		children: r
	}), t[31] = r, t[32] = i, t[33] = a, t[34] = h, t[35] = O, t[36] = A, t[37] = j) : j = t[37];
	let M;
	return t[38] !== f || t[39] !== p || t[40] !== m || t[41] !== g || t[42] !== j || t[43] !== T || t[44] !== D || t[45] !== y || t[46] !== b ? (M = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		ref: g,
		as: T,
		to: y,
		spacing: "4px",
		align: "middle left",
		tooltip: b,
		style: E,
		opacityOnPress: m,
		onPointerDown: p,
		onClick: f,
		children: [D, j]
	}), t[38] = f, t[39] = p, t[40] = m, t[41] = g, t[42] = j, t[43] = T, t[44] = D, t[45] = y, t[46] = b, t[47] = M) : M = t[47], M;
}
// src/components/tabs/Tabs.tsx
function At(e) {
	let t = (0, G.c)(22), n, r, i, a, o, s;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6]) : ({index: i, badge: n, selected: s, children: r, onTabSelect: a, ...o} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s);
	let c;
	t[7] !== i || t[8] !== a ? (c = () => {
		a?.(i);
	}, t[7] = i, t[8] = a, t[9] = c) : c = t[9];
	let l = c, u = s ? "primary" : "transparent", d;
	t[10] === Symbol.for("react.memo_cache_sentinel") ? (d = {
		paddingBottom: 8,
		borderWidth: 1.5
	}, t[10] = d) : d = t[10];
	let f = !s, p;
	t[11] !== r || t[12] !== o || t[13] !== f ? (p = /* @__PURE__ */ (0, K.jsx)(J, {
		light: f,
		fontSize: "18px",
		...o,
		children: r
	}), t[11] = r, t[12] = o, t[13] = f, t[14] = p) : p = t[14];
	let m;
	t[15] === n ? m = t[16] : (m = n && /* @__PURE__ */ (0, K.jsx)(kt, {
		bold: !0,
		fontSize: "14px",
		fillColor: "highlight",
		children: n
	}), t[15] = n, t[16] = m);
	let h;
	return t[17] !== l || t[18] !== u || t[19] !== p || t[20] !== m ? (h = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		opacityOnPress: !0,
		spacing: "4px",
		align: "middle left",
		negativeBorder: !0,
		border: "bottom",
		borderColor: u,
		style: d,
		cursor: "pointer",
		onClick: l,
		children: [p, m]
	}), t[17] = l, t[18] = u, t[19] = p, t[20] = m, t[21] = h) : h = t[21], h;
}
function jt(e) {
	let t = (0, G.c)(15), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4]) : ({selectedTabIndex: a, children: n, onTabSelect: r, ...i} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a);
	let o;
	if (t[5] !== n || t[6] !== r || t[7] !== a) {
		let e;
		t[9] !== r || t[10] !== a ? (e = (e, t) => {
			let { title: n, badge: i } = e;
			return /* @__PURE__ */ (0, K.jsx)(At, {
				index: t,
				badge: i,
				selected: t === a,
				onTabSelect: r,
				children: n
			}, t);
		}, t[9] = r, t[10] = a, t[11] = e) : e = t[11], o = n.map(e), t[5] = n, t[6] = r, t[7] = a, t[8] = o;
	} else o = t[8];
	let s;
	return t[12] !== i || t[13] !== o ? (s = /* @__PURE__ */ (0, K.jsx)(q, {
		horizontal: !0,
		spacing: "16px",
		...i,
		children: o
	}), t[12] = i, t[13] = o, t[14] = s) : s = t[14], s;
}
jt.Panel = function({ active: e = !0, children: t, ...n }) {
	return /* @__PURE__ */ (0, K.jsx)(q, {
		style: {
			flexShrink: 0,
			flexBasis: "100%",
			overflowY: "auto",
			scrollSnapAlign: "start"
		},
		...n,
		children: e && t
	});
};
// node_modules/comma-separated-tokens/index.js
function Mt(e, t) {
	let n = t || {};
	return (e[e.length - 1] === "" ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")).trim();
}
// node_modules/estree-util-is-identifier-name/lib/index.js
var Nt = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Pt = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, Ft = {};
function It(e, t) {
	return ((t || Ft).jsx ? Pt : Nt).test(e);
}
// node_modules/hast-util-whitespace/lib/index.js
var Lt = /[ \t\n\f\r]/g;
function Rt(e) {
	return typeof e == "object" ? e.type === "text" && zt(e.value) : zt(e);
}
function zt(e) {
	return e.replace(Lt, "") === "";
}
// node_modules/property-information/lib/util/schema.js
var Bt = class {
	constructor(e, t, n) {
		this.normal = t, this.property = e, n && (this.space = n);
	}
};
Bt.prototype.normal = {}, Bt.prototype.property = {}, Bt.prototype.space = void 0;
// node_modules/property-information/lib/util/merge.js
function Vt(e, t) {
	let n = {}, r = {};
	for (let t of e) Object.assign(n, t.property), Object.assign(r, t.normal);
	return new Bt(n, r, t);
}
// node_modules/property-information/lib/normalize.js
function Ht(e) {
	return e.toLowerCase();
}
// node_modules/property-information/lib/util/info.js
var Ut = class {
	constructor(e, t) {
		this.attribute = t, this.property = e;
	}
};
Ut.prototype.attribute = "", Ut.prototype.booleanish = !1, Ut.prototype.boolean = !1, Ut.prototype.commaOrSpaceSeparated = !1, Ut.prototype.commaSeparated = !1, Ut.prototype.defined = !1, Ut.prototype.mustUseProperty = !1, Ut.prototype.number = !1, Ut.prototype.overloadedBoolean = !1, Ut.prototype.property = "", Ut.prototype.spaceSeparated = !1, Ut.prototype.space = void 0;
// node_modules/property-information/lib/util/types.js
var Wt = /* @__PURE__ */ Te({
	boolean: () => X,
	booleanish: () => Kt,
	commaOrSpaceSeparated: () => Xt,
	commaSeparated: () => Yt,
	number: () => Z,
	overloadedBoolean: () => qt,
	spaceSeparated: () => Jt
}), Gt = 0, X = Zt(), Kt = Zt(), qt = Zt(), Z = Zt(), Jt = Zt(), Yt = Zt(), Xt = Zt();
function Zt() {
	return 2 ** ++Gt;
}
// node_modules/property-information/lib/util/defined-info.js
var Qt = Object.keys(Wt), $t = class extends Ut {
	constructor(e, t, n, r) {
		let i = -1;
		if (super(e, t), en(this, "space", r), typeof n == "number") for (; ++i < Qt.length;) {
			let e = Qt[i];
			en(this, Qt[i], (n & Wt[e]) === Wt[e]);
		}
	}
};
$t.prototype.defined = !0;
function en(e, t, n) {
	n && (e[t] = n);
}
// node_modules/property-information/lib/util/create.js
function tn(e) {
	let t = {}, n = {};
	for (let [r, i] of Object.entries(e.properties)) {
		let a = new $t(r, e.transform(e.attributes || {}, r), i, e.space);
		e.mustUseProperty && e.mustUseProperty.includes(r) && (a.mustUseProperty = !0), t[r] = a, n[Ht(r)] = r, n[Ht(a.attribute)] = r;
	}
	return new Bt(t, n, e.space);
}
// node_modules/property-information/lib/aria.js
var nn = tn({
	properties: {
		ariaActiveDescendant: null,
		ariaAtomic: Kt,
		ariaAutoComplete: null,
		ariaBusy: Kt,
		ariaChecked: Kt,
		ariaColCount: Z,
		ariaColIndex: Z,
		ariaColSpan: Z,
		ariaControls: Jt,
		ariaCurrent: null,
		ariaDescribedBy: Jt,
		ariaDetails: null,
		ariaDisabled: Kt,
		ariaDropEffect: Jt,
		ariaErrorMessage: null,
		ariaExpanded: Kt,
		ariaFlowTo: Jt,
		ariaGrabbed: Kt,
		ariaHasPopup: null,
		ariaHidden: Kt,
		ariaInvalid: null,
		ariaKeyShortcuts: null,
		ariaLabel: null,
		ariaLabelledBy: Jt,
		ariaLevel: Z,
		ariaLive: null,
		ariaModal: Kt,
		ariaMultiLine: Kt,
		ariaMultiSelectable: Kt,
		ariaOrientation: null,
		ariaOwns: Jt,
		ariaPlaceholder: null,
		ariaPosInSet: Z,
		ariaPressed: Kt,
		ariaReadOnly: Kt,
		ariaRelevant: null,
		ariaRequired: Kt,
		ariaRoleDescription: Jt,
		ariaRowCount: Z,
		ariaRowIndex: Z,
		ariaRowSpan: Z,
		ariaSelected: Kt,
		ariaSetSize: Z,
		ariaSort: null,
		ariaValueMax: Z,
		ariaValueMin: Z,
		ariaValueNow: Z,
		ariaValueText: null,
		role: null
	},
	transform(e, t) {
		return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
	}
});
// node_modules/property-information/lib/util/case-sensitive-transform.js
function rn(e, t) {
	return t in e ? e[t] : t;
}
// node_modules/property-information/lib/util/case-insensitive-transform.js
function an(e, t) {
	return rn(e, t.toLowerCase());
}
// node_modules/property-information/lib/html.js
var on = tn({
	attributes: {
		acceptcharset: "accept-charset",
		classname: "class",
		htmlfor: "for",
		httpequiv: "http-equiv"
	},
	mustUseProperty: [
		"checked",
		"multiple",
		"muted",
		"selected"
	],
	properties: {
		abbr: null,
		accept: Yt,
		acceptCharset: Jt,
		accessKey: Jt,
		action: null,
		allow: null,
		allowFullScreen: X,
		allowPaymentRequest: X,
		allowUserMedia: X,
		alpha: X,
		alt: null,
		as: null,
		async: X,
		autoCapitalize: null,
		autoComplete: Jt,
		autoFocus: X,
		autoPlay: X,
		blocking: Jt,
		capture: null,
		charSet: null,
		checked: X,
		cite: null,
		className: Jt,
		closedBy: null,
		colorSpace: null,
		cols: Z,
		colSpan: Z,
		command: null,
		commandFor: null,
		content: null,
		contentEditable: Kt,
		controls: X,
		controlsList: Jt,
		coords: Z | Yt,
		crossOrigin: null,
		data: null,
		dateTime: null,
		decoding: null,
		default: X,
		defer: X,
		dir: null,
		dirName: null,
		disabled: X,
		download: qt,
		draggable: Kt,
		encType: null,
		enterKeyHint: null,
		fetchPriority: null,
		form: null,
		formAction: null,
		formEncType: null,
		formMethod: null,
		formNoValidate: X,
		formTarget: null,
		headers: Jt,
		height: Z,
		hidden: qt,
		high: Z,
		href: null,
		hrefLang: null,
		htmlFor: Jt,
		httpEquiv: Jt,
		id: null,
		imageSizes: null,
		imageSrcSet: null,
		inert: X,
		inputMode: null,
		integrity: null,
		is: null,
		isMap: X,
		itemId: null,
		itemProp: Jt,
		itemRef: Jt,
		itemScope: X,
		itemType: Jt,
		kind: null,
		label: null,
		lang: null,
		language: null,
		list: null,
		loading: null,
		loop: X,
		low: Z,
		manifest: null,
		max: null,
		maxLength: Z,
		media: null,
		method: null,
		min: null,
		minLength: Z,
		multiple: X,
		muted: X,
		name: null,
		nonce: null,
		noModule: X,
		noValidate: X,
		onAbort: null,
		onAfterPrint: null,
		onAuxClick: null,
		onBeforeMatch: null,
		onBeforePrint: null,
		onBeforeToggle: null,
		onBeforeUnload: null,
		onBlur: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onContextLost: null,
		onContextMenu: null,
		onContextRestored: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFormData: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLanguageChange: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadEnd: null,
		onLoadStart: null,
		onMessage: null,
		onMessageError: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRejectionHandled: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onScrollEnd: null,
		onSecurityPolicyViolation: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onSlotChange: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnhandledRejection: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onWheel: null,
		open: X,
		optimum: Z,
		pattern: null,
		ping: Jt,
		placeholder: null,
		playsInline: X,
		popover: null,
		popoverTarget: null,
		popoverTargetAction: null,
		poster: null,
		preload: null,
		readOnly: X,
		referrerPolicy: null,
		rel: Jt,
		required: X,
		reversed: X,
		rows: Z,
		rowSpan: Z,
		sandbox: Jt,
		scope: null,
		scoped: X,
		seamless: X,
		selected: X,
		shadowRootClonable: X,
		shadowRootCustomElementRegistry: X,
		shadowRootDelegatesFocus: X,
		shadowRootMode: null,
		shadowRootSerializable: X,
		shape: null,
		size: Z,
		sizes: null,
		slot: null,
		span: Z,
		spellCheck: Kt,
		src: null,
		srcDoc: null,
		srcLang: null,
		srcSet: null,
		start: Z,
		step: null,
		style: null,
		tabIndex: Z,
		target: null,
		title: null,
		translate: null,
		type: null,
		typeMustMatch: X,
		useMap: null,
		value: Kt,
		width: Z,
		wrap: null,
		writingSuggestions: null,
		align: null,
		aLink: null,
		archive: Jt,
		axis: null,
		background: null,
		bgColor: null,
		border: Z,
		borderColor: null,
		bottomMargin: Z,
		cellPadding: null,
		cellSpacing: null,
		char: null,
		charOff: null,
		classId: null,
		clear: null,
		code: null,
		codeBase: null,
		codeType: null,
		color: null,
		compact: X,
		declare: X,
		event: null,
		face: null,
		frame: null,
		frameBorder: null,
		hSpace: Z,
		leftMargin: Z,
		link: null,
		longDesc: null,
		lowSrc: null,
		marginHeight: Z,
		marginWidth: Z,
		noResize: X,
		noHref: X,
		noShade: X,
		noWrap: X,
		object: null,
		profile: null,
		prompt: null,
		rev: null,
		rightMargin: Z,
		rules: null,
		scheme: null,
		scrolling: Kt,
		standby: null,
		summary: null,
		text: null,
		topMargin: Z,
		valueType: null,
		version: null,
		vAlign: null,
		vLink: null,
		vSpace: Z,
		allowTransparency: null,
		autoCorrect: null,
		autoSave: null,
		credentialless: X,
		disablePictureInPicture: X,
		disableRemotePlayback: X,
		exportParts: Yt,
		part: Jt,
		prefix: null,
		property: null,
		results: Z,
		security: null,
		unselectable: null
	},
	space: "html",
	transform: an
}), sn = tn({
	attributes: {
		accentHeight: "accent-height",
		alignmentBaseline: "alignment-baseline",
		arabicForm: "arabic-form",
		baselineShift: "baseline-shift",
		capHeight: "cap-height",
		className: "class",
		clipPath: "clip-path",
		clipRule: "clip-rule",
		colorInterpolation: "color-interpolation",
		colorInterpolationFilters: "color-interpolation-filters",
		colorProfile: "color-profile",
		colorRendering: "color-rendering",
		crossOrigin: "crossorigin",
		dataType: "datatype",
		dominantBaseline: "dominant-baseline",
		enableBackground: "enable-background",
		fillOpacity: "fill-opacity",
		fillRule: "fill-rule",
		floodColor: "flood-color",
		floodOpacity: "flood-opacity",
		fontFamily: "font-family",
		fontSize: "font-size",
		fontSizeAdjust: "font-size-adjust",
		fontStretch: "font-stretch",
		fontStyle: "font-style",
		fontVariant: "font-variant",
		fontWeight: "font-weight",
		glyphName: "glyph-name",
		glyphOrientationHorizontal: "glyph-orientation-horizontal",
		glyphOrientationVertical: "glyph-orientation-vertical",
		hrefLang: "hreflang",
		horizAdvX: "horiz-adv-x",
		horizOriginX: "horiz-origin-x",
		horizOriginY: "horiz-origin-y",
		imageRendering: "image-rendering",
		letterSpacing: "letter-spacing",
		lightingColor: "lighting-color",
		markerEnd: "marker-end",
		markerMid: "marker-mid",
		markerStart: "marker-start",
		maskType: "mask-type",
		navDown: "nav-down",
		navDownLeft: "nav-down-left",
		navDownRight: "nav-down-right",
		navLeft: "nav-left",
		navNext: "nav-next",
		navPrev: "nav-prev",
		navRight: "nav-right",
		navUp: "nav-up",
		navUpLeft: "nav-up-left",
		navUpRight: "nav-up-right",
		onAbort: "onabort",
		onActivate: "onactivate",
		onAfterPrint: "onafterprint",
		onBeforePrint: "onbeforeprint",
		onBegin: "onbegin",
		onCancel: "oncancel",
		onCanPlay: "oncanplay",
		onCanPlayThrough: "oncanplaythrough",
		onChange: "onchange",
		onClick: "onclick",
		onClose: "onclose",
		onCopy: "oncopy",
		onCueChange: "oncuechange",
		onCut: "oncut",
		onDblClick: "ondblclick",
		onDrag: "ondrag",
		onDragEnd: "ondragend",
		onDragEnter: "ondragenter",
		onDragExit: "ondragexit",
		onDragLeave: "ondragleave",
		onDragOver: "ondragover",
		onDragStart: "ondragstart",
		onDrop: "ondrop",
		onDurationChange: "ondurationchange",
		onEmptied: "onemptied",
		onEnd: "onend",
		onEnded: "onended",
		onError: "onerror",
		onFocus: "onfocus",
		onFocusIn: "onfocusin",
		onFocusOut: "onfocusout",
		onHashChange: "onhashchange",
		onInput: "oninput",
		onInvalid: "oninvalid",
		onKeyDown: "onkeydown",
		onKeyPress: "onkeypress",
		onKeyUp: "onkeyup",
		onLoad: "onload",
		onLoadedData: "onloadeddata",
		onLoadedMetadata: "onloadedmetadata",
		onLoadStart: "onloadstart",
		onMessage: "onmessage",
		onMouseDown: "onmousedown",
		onMouseEnter: "onmouseenter",
		onMouseLeave: "onmouseleave",
		onMouseMove: "onmousemove",
		onMouseOut: "onmouseout",
		onMouseOver: "onmouseover",
		onMouseUp: "onmouseup",
		onMouseWheel: "onmousewheel",
		onOffline: "onoffline",
		onOnline: "ononline",
		onPageHide: "onpagehide",
		onPageShow: "onpageshow",
		onPaste: "onpaste",
		onPause: "onpause",
		onPlay: "onplay",
		onPlaying: "onplaying",
		onPopState: "onpopstate",
		onProgress: "onprogress",
		onRateChange: "onratechange",
		onRepeat: "onrepeat",
		onReset: "onreset",
		onResize: "onresize",
		onScroll: "onscroll",
		onSeeked: "onseeked",
		onSeeking: "onseeking",
		onSelect: "onselect",
		onShow: "onshow",
		onStalled: "onstalled",
		onStorage: "onstorage",
		onSubmit: "onsubmit",
		onSuspend: "onsuspend",
		onTimeUpdate: "ontimeupdate",
		onToggle: "ontoggle",
		onUnload: "onunload",
		onVolumeChange: "onvolumechange",
		onWaiting: "onwaiting",
		onZoom: "onzoom",
		overlinePosition: "overline-position",
		overlineThickness: "overline-thickness",
		paintOrder: "paint-order",
		panose1: "panose-1",
		pointerEvents: "pointer-events",
		referrerPolicy: "referrerpolicy",
		renderingIntent: "rendering-intent",
		shapeRendering: "shape-rendering",
		stopColor: "stop-color",
		stopOpacity: "stop-opacity",
		strikethroughPosition: "strikethrough-position",
		strikethroughThickness: "strikethrough-thickness",
		strokeDashArray: "stroke-dasharray",
		strokeDashOffset: "stroke-dashoffset",
		strokeLineCap: "stroke-linecap",
		strokeLineJoin: "stroke-linejoin",
		strokeMiterLimit: "stroke-miterlimit",
		strokeOpacity: "stroke-opacity",
		strokeWidth: "stroke-width",
		tabIndex: "tabindex",
		textAnchor: "text-anchor",
		textDecoration: "text-decoration",
		textRendering: "text-rendering",
		transformOrigin: "transform-origin",
		typeOf: "typeof",
		underlinePosition: "underline-position",
		underlineThickness: "underline-thickness",
		unicodeBidi: "unicode-bidi",
		unicodeRange: "unicode-range",
		unitsPerEm: "units-per-em",
		vAlphabetic: "v-alphabetic",
		vHanging: "v-hanging",
		vIdeographic: "v-ideographic",
		vMathematical: "v-mathematical",
		vectorEffect: "vector-effect",
		vertAdvY: "vert-adv-y",
		vertOriginX: "vert-origin-x",
		vertOriginY: "vert-origin-y",
		wordSpacing: "word-spacing",
		writingMode: "writing-mode",
		xHeight: "x-height",
		playbackOrder: "playbackorder",
		timelineBegin: "timelinebegin"
	},
	properties: {
		about: Xt,
		accentHeight: Z,
		accumulate: null,
		additive: null,
		alignmentBaseline: null,
		alphabetic: Z,
		amplitude: Z,
		arabicForm: null,
		ascent: Z,
		attributeName: null,
		attributeType: null,
		azimuth: Z,
		bandwidth: null,
		baselineShift: null,
		baseFrequency: null,
		baseProfile: null,
		bbox: null,
		begin: null,
		bias: Z,
		by: null,
		calcMode: null,
		capHeight: Z,
		className: Jt,
		clip: null,
		clipPath: null,
		clipPathUnits: null,
		clipRule: null,
		color: null,
		colorInterpolation: null,
		colorInterpolationFilters: null,
		colorProfile: null,
		colorRendering: null,
		content: null,
		contentScriptType: null,
		contentStyleType: null,
		crossOrigin: null,
		cursor: null,
		cx: null,
		cy: null,
		d: null,
		dataType: null,
		defaultAction: null,
		descent: Z,
		diffuseConstant: Z,
		direction: null,
		display: null,
		dur: null,
		divisor: Z,
		dominantBaseline: null,
		download: X,
		dx: null,
		dy: null,
		edgeMode: null,
		editable: null,
		elevation: Z,
		enableBackground: null,
		end: null,
		event: null,
		exponent: Z,
		externalResourcesRequired: null,
		fill: null,
		fillOpacity: Z,
		fillRule: null,
		filter: null,
		filterRes: null,
		filterUnits: null,
		floodColor: null,
		floodOpacity: null,
		focusable: null,
		focusHighlight: null,
		fontFamily: null,
		fontSize: null,
		fontSizeAdjust: null,
		fontStretch: null,
		fontStyle: null,
		fontVariant: null,
		fontWeight: null,
		format: null,
		fr: null,
		from: null,
		fx: null,
		fy: null,
		g1: Yt,
		g2: Yt,
		glyphName: Yt,
		glyphOrientationHorizontal: null,
		glyphOrientationVertical: null,
		glyphRef: null,
		gradientTransform: null,
		gradientUnits: null,
		handler: null,
		hanging: Z,
		hatchContentUnits: null,
		hatchUnits: null,
		height: null,
		href: null,
		hrefLang: null,
		horizAdvX: Z,
		horizOriginX: Z,
		horizOriginY: Z,
		id: null,
		ideographic: Z,
		imageRendering: null,
		initialVisibility: null,
		in: null,
		in2: null,
		intercept: Z,
		k: Z,
		k1: Z,
		k2: Z,
		k3: Z,
		k4: Z,
		kernelMatrix: Xt,
		kernelUnitLength: null,
		keyPoints: null,
		keySplines: null,
		keyTimes: null,
		kerning: null,
		lang: null,
		lengthAdjust: null,
		letterSpacing: null,
		lightingColor: null,
		limitingConeAngle: Z,
		local: null,
		markerEnd: null,
		markerMid: null,
		markerStart: null,
		markerHeight: null,
		markerUnits: null,
		markerWidth: null,
		mask: null,
		maskContentUnits: null,
		maskType: null,
		maskUnits: null,
		mathematical: null,
		max: null,
		media: null,
		mediaCharacterEncoding: null,
		mediaContentEncodings: null,
		mediaSize: Z,
		mediaTime: null,
		method: null,
		min: null,
		mode: null,
		name: null,
		navDown: null,
		navDownLeft: null,
		navDownRight: null,
		navLeft: null,
		navNext: null,
		navPrev: null,
		navRight: null,
		navUp: null,
		navUpLeft: null,
		navUpRight: null,
		numOctaves: null,
		observer: null,
		offset: null,
		onAbort: null,
		onActivate: null,
		onAfterPrint: null,
		onBeforePrint: null,
		onBegin: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnd: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFocusIn: null,
		onFocusOut: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadStart: null,
		onMessage: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onMouseWheel: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRepeat: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onShow: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onZoom: null,
		opacity: null,
		operator: null,
		order: null,
		orient: null,
		orientation: null,
		origin: null,
		overflow: null,
		overlay: null,
		overlinePosition: Z,
		overlineThickness: Z,
		paintOrder: null,
		panose1: null,
		path: null,
		pathLength: Z,
		patternContentUnits: null,
		patternTransform: null,
		patternUnits: null,
		phase: null,
		ping: Jt,
		pitch: null,
		playbackOrder: null,
		pointerEvents: null,
		points: null,
		pointsAtX: Z,
		pointsAtY: Z,
		pointsAtZ: Z,
		preserveAlpha: null,
		preserveAspectRatio: null,
		primitiveUnits: null,
		propagate: null,
		property: Xt,
		r: null,
		radius: null,
		referrerPolicy: null,
		refX: null,
		refY: null,
		rel: Xt,
		rev: Xt,
		renderingIntent: null,
		repeatCount: null,
		repeatDur: null,
		requiredExtensions: Xt,
		requiredFeatures: Xt,
		requiredFonts: Xt,
		requiredFormats: Xt,
		resource: null,
		restart: null,
		result: null,
		rotate: null,
		rx: null,
		ry: null,
		scale: null,
		seed: null,
		shapeRendering: null,
		side: null,
		slope: null,
		snapshotTime: null,
		specularConstant: Z,
		specularExponent: Z,
		spreadMethod: null,
		spacing: null,
		startOffset: null,
		stdDeviation: null,
		stemh: null,
		stemv: null,
		stitchTiles: null,
		stopColor: null,
		stopOpacity: null,
		strikethroughPosition: Z,
		strikethroughThickness: Z,
		string: null,
		stroke: null,
		strokeDashArray: Xt,
		strokeDashOffset: null,
		strokeLineCap: null,
		strokeLineJoin: null,
		strokeMiterLimit: Z,
		strokeOpacity: Z,
		strokeWidth: null,
		style: null,
		surfaceScale: Z,
		syncBehavior: null,
		syncBehaviorDefault: null,
		syncMaster: null,
		syncTolerance: null,
		syncToleranceDefault: null,
		systemLanguage: Xt,
		tabIndex: Z,
		tableValues: null,
		target: null,
		targetX: Z,
		targetY: Z,
		textAnchor: null,
		textDecoration: null,
		textRendering: null,
		textLength: null,
		timelineBegin: null,
		title: null,
		transformBehavior: null,
		type: null,
		typeOf: Xt,
		to: null,
		transform: null,
		transformOrigin: null,
		u1: null,
		u2: null,
		underlinePosition: Z,
		underlineThickness: Z,
		unicode: null,
		unicodeBidi: null,
		unicodeRange: null,
		unitsPerEm: Z,
		values: null,
		vAlphabetic: Z,
		vMathematical: Z,
		vectorEffect: null,
		vHanging: Z,
		vIdeographic: Z,
		version: null,
		vertAdvY: Z,
		vertOriginX: Z,
		vertOriginY: Z,
		viewBox: null,
		viewTarget: null,
		visibility: null,
		width: null,
		widths: null,
		wordSpacing: null,
		writingMode: null,
		x: null,
		x1: null,
		x2: null,
		xChannelSelector: null,
		xHeight: Z,
		y: null,
		y1: null,
		y2: null,
		yChannelSelector: null,
		z: null,
		zoomAndPan: null
	},
	space: "svg",
	transform: rn
}), cn = tn({
	properties: {
		xLinkActuate: null,
		xLinkArcRole: null,
		xLinkHref: null,
		xLinkRole: null,
		xLinkShow: null,
		xLinkTitle: null,
		xLinkType: null
	},
	space: "xlink",
	transform(e, t) {
		return "xlink:" + t.slice(5).toLowerCase();
	}
}), ln = tn({
	attributes: { xmlnsxlink: "xmlns:xlink" },
	properties: {
		xmlnsXLink: null,
		xmlns: null
	},
	space: "xmlns",
	transform: an
}), un = tn({
	properties: {
		xmlBase: null,
		xmlLang: null,
		xmlSpace: null
	},
	space: "xml",
	transform(e, t) {
		return "xml:" + t.slice(3).toLowerCase();
	}
}), dn = {
	classId: "classID",
	dataType: "datatype",
	itemId: "itemID",
	strokeDashArray: "strokeDasharray",
	strokeDashOffset: "strokeDashoffset",
	strokeLineCap: "strokeLinecap",
	strokeLineJoin: "strokeLinejoin",
	strokeMiterLimit: "strokeMiterlimit",
	typeOf: "typeof",
	xLinkActuate: "xlinkActuate",
	xLinkArcRole: "xlinkArcrole",
	xLinkHref: "xlinkHref",
	xLinkRole: "xlinkRole",
	xLinkShow: "xlinkShow",
	xLinkTitle: "xlinkTitle",
	xLinkType: "xlinkType",
	xmlnsXLink: "xmlnsXlink"
}, fn = /[A-Z]/g, pn = /-[a-z]/g, mn = /^data[-\w.:]+$/i;
function hn(e, t) {
	let n = Ht(t), r = t, i = Ut;
	if (n in e.normal) return e.property[e.normal[n]];
	if (n.length > 4 && n.slice(0, 4) === "data" && mn.test(t)) {
		if (t.charAt(4) === "-") {
			let e = t.slice(5).replace(pn, _n);
			r = "data" + e.charAt(0).toUpperCase() + e.slice(1);
		} else {
			let e = t.slice(4);
			if (!pn.test(e)) {
				let n = e.replace(fn, gn);
				n.charAt(0) !== "-" && (n = "-" + n), t = "data" + n;
			}
		}
		i = $t;
	}
	return new i(r, t);
}
function gn(e) {
	return "-" + e.toLowerCase();
}
function _n(e) {
	return e.charAt(1).toUpperCase();
}
// node_modules/property-information/index.js
var vn = Vt([
	nn,
	on,
	cn,
	ln,
	un
], "html"), yn = Vt([
	nn,
	sn,
	cn,
	ln,
	un
], "svg");
// node_modules/space-separated-tokens/index.js
function bn(e) {
	return e.join(" ").trim();
}
// node_modules/inline-style-parser/esm/index.mjs
var xn = /\/\*(?:[^*]|\*(?!\/))*\*\//g, Sn = /\n/g, Cn = /^\s*/, wn = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, Tn = /^:\s*/, En = /^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/, Dn = /^[;\s]*/, On = "\n", kn = "/", An = "*", jn = "", Mn = "comment", Nn = "declaration";
function Pn(e, t) {
	if (typeof e != "string") throw TypeError("First argument must be a string");
	if (!e) return [];
	t ||= {};
	var n = 1, r = 1;
	function i(e) {
		var t = e.match(Sn);
		t && (n += t.length);
		var i = e.lastIndexOf(On);
		r = ~i ? e.length - i : r + e.length;
	}
	function a() {
		var e = {
			line: n,
			column: r
		};
		return function(t) {
			return t.position = new o(e), l(), t;
		};
	}
	function o(e) {
		this.start = e, this.end = {
			line: n,
			column: r
		}, this.source = t.source;
	}
	o.prototype.content = e;
	function s(i) {
		var a = /* @__PURE__ */ Error(t.source + ":" + n + ":" + r + ": " + i);
		if (a.reason = i, a.filename = t.source, a.line = n, a.column = r, a.source = e, !t.silent) throw a;
	}
	function c(t) {
		var n = t.exec(e);
		if (n) {
			var r = n[0];
			return i(r), e = e.slice(r.length), n;
		}
	}
	function l() {
		c(Cn);
	}
	function u(e) {
		for (var t; t = d();) e.push(t);
		return e;
	}
	function d() {
		var t = a();
		if (kn == e.charAt(0) && An == e.charAt(1)) {
			for (var n = 2; jn != e.charAt(n) && (An != e.charAt(n) || kn != e.charAt(n + 1));) ++n;
			if (n += 2, jn === e.charAt(n - 1)) return s("End of comment missing");
			var o = e.slice(2, n - 2);
			return r += 2, i(o), e = e.slice(n), r += 2, t({
				type: Mn,
				comment: o
			});
		}
	}
	function f() {
		var e = a(), t = c(wn);
		if (t) {
			if (d(), !c(Tn)) return s("property missing ':'");
			var n = c(En), r = e({
				type: Nn,
				property: t[0].replace(xn, jn).trim(),
				value: n ? n[0].replace(xn, jn).trim() : jn
			});
			return c(Dn), r;
		}
	}
	function p() {
		var e = [];
		u(e);
		for (var t; t = f();) e.push(t), u(e);
		return e;
	}
	return l(), p();
}
// node_modules/style-to-object/esm/index.mjs
function Fn(e, t) {
	let n = null;
	if (!e || typeof e != "string") return n;
	let r = Pn(e), i = typeof t == "function";
	return r.forEach((e) => {
		if (e.type !== "declaration") return;
		let { property: r, value: a } = e;
		i ? t(r, a, e) : a && (n ??= {}, n[r] = a);
	}), n;
}
// node_modules/unist-util-position/lib/index.js
var In = Rn("end"), Ln = Rn("start");
function Rn(e) {
	return t;
	function t(t) {
		let n = t && t.position && t.position[e] || {};
		if (typeof n.line == "number" && n.line > 0 && typeof n.column == "number" && n.column > 0) return {
			line: n.line,
			column: n.column,
			offset: typeof n.offset == "number" && n.offset > -1 ? n.offset : void 0
		};
	}
}
function zn(e) {
	let t = Ln(e), n = In(e);
	if (t && n) return {
		start: t,
		end: n
	};
}
// node_modules/unist-util-stringify-position/lib/index.js
function Bn(e) {
	return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? Hn(e.position) : "start" in e || "end" in e ? Hn(e) : "line" in e || "column" in e ? Vn(e) : "";
}
function Vn(e) {
	return Un(e && e.line) + ":" + Un(e && e.column);
}
function Hn(e) {
	return Vn(e && e.start) + "-" + Vn(e && e.end);
}
function Un(e) {
	return e && typeof e == "number" ? e : 1;
}
// node_modules/vfile-message/lib/index.js
var Wn = class extends Error {
	constructor(e, t, n) {
		super(), typeof t == "string" && (n = t, t = void 0);
		let r = "", i = {}, a = !1;
		if (t && (i = "line" in t && "column" in t || "start" in t && "end" in t ? { place: t } : "type" in t ? {
			ancestors: [t],
			place: t.position
		} : { ...t }), typeof e == "string" ? r = e : !i.cause && e && (a = !0, r = e.message, i.cause = e), !i.ruleId && !i.source && typeof n == "string") {
			let e = n.indexOf(":");
			e === -1 ? i.ruleId = n : (i.source = n.slice(0, e), i.ruleId = n.slice(e + 1));
		}
		if (!i.place && i.ancestors) {
			let e = i.ancestors[i.ancestors.length - 1];
			e && (i.place = e.position);
		}
		let o = i.place && "start" in i.place ? i.place.start : i.place;
		this.ancestors = i.ancestors || void 0, this.cause = i.cause || void 0, this.column = o ? o.column : void 0, this.fatal = void 0, this.file = "", this.message = r, this.line = o ? o.line : void 0, this.name = Bn(i.place) || "1:1", this.place = i.place || void 0, this.reason = this.message, this.ruleId = i.ruleId || void 0, this.source = i.source || void 0, this.stack = a && i.cause && typeof i.cause.stack == "string" ? i.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
	}
};
Object.defineProperties(Wn.prototype, {
	file: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	name: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	reason: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	message: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	stack: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	column: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	line: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	ancestors: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	cause: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	fatal: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	place: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	ruleId: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	source: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	}
});
// node_modules/hast-util-to-jsx-runtime/lib/index.js
var Gn = {}.hasOwnProperty, Kn = /* @__PURE__ */ new Map(), qn = /[A-Z]/g, Jn = /-([a-z])/g, Yn = /* @__PURE__ */ new Set([
	"table",
	"tbody",
	"thead",
	"tfoot",
	"tr"
]), Xn = /* @__PURE__ */ new Set(["td", "th"]), Zn = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function Qn(e, t) {
	if (!t || t.Fragment === void 0) throw TypeError("Expected `Fragment` in options");
	let n = t.filePath || void 0, r;
	if (t.development) {
		if (typeof t.jsxDEV != "function") throw TypeError("Expected `jsxDEV` in options when `development: true`");
		r = lr(n, t.jsxDEV);
	} else {
		if (typeof t.jsx != "function") throw TypeError("Expected `jsx` in production options");
		if (typeof t.jsxs != "function") throw TypeError("Expected `jsxs` in production options");
		r = cr(n, t.jsx, t.jsxs);
	}
	let i = {
		Fragment: t.Fragment,
		ancestors: [],
		components: t.components || {},
		create: r,
		elementAttributeNameCase: t.elementAttributeNameCase || "react",
		evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
		filePath: n,
		ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
		passKeys: t.passKeys !== !1,
		passNode: t.passNode || !1,
		schema: t.space === "svg" ? yn : vn,
		stylePropertyNameCase: t.stylePropertyNameCase || "dom",
		tableCellAlignToStyle: t.tableCellAlignToStyle !== !1
	}, a = $n(i, e, void 0);
	return a && typeof a != "string" ? a : i.create(e, i.Fragment, { children: a || void 0 }, void 0);
}
function $n(e, t, n) {
	if (t.type === "element") return er(e, t, n);
	if (t.type === "mdxFlowExpression" || t.type === "mdxTextExpression") return tr(e, t);
	if (t.type === "mdxJsxFlowElement" || t.type === "mdxJsxTextElement") return rr(e, t, n);
	if (t.type === "mdxjsEsm") return nr(e, t);
	if (t.type === "root") return ir(e, t, n);
	if (t.type === "text") return ar(e, t);
}
function er(e, t, n) {
	let r = e.schema, i = r;
	t.tagName.toLowerCase() === "svg" && r.space === "html" && (i = yn, e.schema = i), e.ancestors.push(t);
	let a = hr(e, t.tagName, !1), o = ur(e, t), s = fr(e, t);
	return Yn.has(t.tagName) && (s = s.filter(function(e) {
		return typeof e != "string" || !Rt(e);
	})), or(e, o, a, t), sr(o, s), e.ancestors.pop(), e.schema = r, e.create(t, a, o, n);
}
function tr(e, t) {
	if (t.data && t.data.estree && e.evaluater) {
		let n = t.data.estree.body[0];
		return n.type, e.evaluater.evaluateExpression(n.expression);
	}
	gr(e, t.position);
}
function nr(e, t) {
	if (t.data && t.data.estree && e.evaluater) return e.evaluater.evaluateProgram(t.data.estree);
	gr(e, t.position);
}
function rr(e, t, n) {
	let r = e.schema, i = r;
	t.name === "svg" && r.space === "html" && (i = yn, e.schema = i), e.ancestors.push(t);
	let a = t.name === null ? e.Fragment : hr(e, t.name, !0), o = dr(e, t), s = fr(e, t);
	return or(e, o, a, t), sr(o, s), e.ancestors.pop(), e.schema = r, e.create(t, a, o, n);
}
function ir(e, t, n) {
	let r = {};
	return sr(r, fr(e, t)), e.create(t, e.Fragment, r, n);
}
function ar(e, t) {
	return t.value;
}
function or(e, t, n, r) {
	typeof n != "string" && n !== e.Fragment && e.passNode && (t.node = r);
}
function sr(e, t) {
	if (t.length > 0) {
		let n = t.length > 1 ? t : t[0];
		n && (e.children = n);
	}
}
function cr(e, t, n) {
	return r;
	function r(e, r, i, a) {
		let o = Array.isArray(i.children) ? n : t;
		return a ? o(r, i, a) : o(r, i);
	}
}
function lr(e, t) {
	return n;
	function n(n, r, i, a) {
		let o = Array.isArray(i.children), s = Ln(n);
		return t(r, i, a, o, {
			columnNumber: s ? s.column - 1 : void 0,
			fileName: e,
			lineNumber: s ? s.line : void 0
		}, void 0);
	}
}
function ur(e, t) {
	let n = {}, r, i;
	for (i in t.properties) if (i !== "children" && Gn.call(t.properties, i)) {
		let a = pr(e, i, t.properties[i]);
		if (a) {
			let [i, o] = a;
			e.tableCellAlignToStyle && i === "align" && typeof o == "string" && Xn.has(t.tagName) ? r = o : n[i] = o;
		}
	}
	if (r) {
		let t = n.style ||= {};
		t[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r;
	}
	return n;
}
function dr(e, t) {
	let n = {};
	for (let r of t.attributes) if (r.type === "mdxJsxExpressionAttribute") {
		if (r.data && r.data.estree && e.evaluater) {
			let t = r.data.estree.body[0];
			t.type;
			let i = t.expression;
			i.type;
			let a = i.properties[0];
			a.type, Object.assign(n, e.evaluater.evaluateExpression(a.argument));
		} else gr(e, t.position);
	} else {
		let { name: i } = r, a;
		if (r.value && typeof r.value == "object") {
			if (r.value.data && r.value.data.estree && e.evaluater) {
				let t = r.value.data.estree.body[0];
				t.type, a = e.evaluater.evaluateExpression(t.expression);
			} else gr(e, t.position);
		} else a = r.value === null || r.value;
		n[i] = a;
	}
	return n;
}
function fr(e, t) {
	let n = [], r = -1, i = e.passKeys ? /* @__PURE__ */ new Map() : Kn;
	for (; ++r < t.children.length;) {
		let a = t.children[r], o;
		if (e.passKeys) {
			let e = a.type === "element" ? a.tagName : a.type === "mdxJsxFlowElement" || a.type === "mdxJsxTextElement" ? a.name : void 0;
			if (e) {
				let t = i.get(e) || 0;
				o = e + "-" + t, i.set(e, t + 1);
			}
		}
		let s = $n(e, a, o);
		s !== void 0 && n.push(s);
	}
	return n;
}
function pr(e, t, n) {
	if (n == null || typeof n == "number" && Number.isNaN(n)) return;
	let r = hn(e.schema, t);
	return Array.isArray(n) && (n = r.commaSeparated ? Mt(n) : bn(n)), r.property === "style" ? ["style", typeof n == "object" ? e.stylePropertyNameCase === "dom" ? n : _r(n) : mr(e, String(n))] : [e.elementAttributeNameCase === "react" && r.space ? dn[r.property] || r.property : r.attribute, n];
}
function mr(e, t) {
	let n = {};
	try {
		Fn(t, function(t, r) {
			if (t && r) {
				let i = t;
				i.slice(0, 2) !== "--" && (i = i.toLowerCase(), e.stylePropertyNameCase === "dom" && (i.slice(0, 4) === "-ms-" && (i = i.slice(1)), i = i.replace(Jn, br))), n[i] = r;
			}
		});
	} catch (t) {
		if (e.ignoreInvalidStyle) return {};
		let n = t, r = new Wn("Cannot parse `style` attribute", {
			ancestors: e.ancestors,
			cause: n,
			ruleId: "style",
			source: "hast-util-to-jsx-runtime"
		});
		throw r.file = e.filePath || void 0, r.url = Zn + "#cannot-parse-style-attribute", r;
	}
	return n;
}
function hr(e, t, n) {
	let r;
	if (!n) r = {
		type: "Literal",
		value: t
	};
	else if (t.includes(".")) {
		let e = t.split("."), n = -1, i;
		for (; ++n < e.length;) {
			let t = It(e[n]) ? {
				type: "Identifier",
				name: e[n]
			} : {
				type: "Literal",
				value: e[n]
			};
			i = i ? {
				type: "MemberExpression",
				object: i,
				property: t,
				computed: !!(n && t.type === "Literal"),
				optional: !1
			} : t;
		}
		r = i;
	} else r = It(t) && !/^[a-z]/.test(t) ? {
		type: "Identifier",
		name: t
	} : {
		type: "Literal",
		value: t
	};
	if (r.type === "Literal") {
		let t = r.value;
		return Gn.call(e.components, t) ? e.components[t] : t;
	}
	if (e.evaluater) return e.evaluater.evaluateExpression(r);
	gr(e);
}
function gr(e, t) {
	let n = new Wn("Cannot handle MDX estrees without `createEvaluater`", {
		ancestors: e.ancestors,
		place: t,
		ruleId: "mdx-estree",
		source: "hast-util-to-jsx-runtime"
	});
	throw n.file = e.filePath || void 0, n.url = Zn + "#cannot-handle-mdx-estrees-without-createevaluater", n;
}
function _r(e) {
	let t = {}, n;
	for (n in e) Gn.call(e, n) && (t[vr(n)] = e[n]);
	return t;
}
function vr(e) {
	if (e.slice(0, 2) === "--") return e;
	let t = e.replace(qn, yr);
	return t.slice(0, 3) === "ms-" && (t = "-" + t), t;
}
function yr(e) {
	return "-" + e.toLowerCase();
}
function br(e, t) {
	return t.toUpperCase();
}
// node_modules/html-url-attributes/lib/index.js
var xr = {
	action: ["form"],
	cite: [
		"blockquote",
		"del",
		"ins",
		"q"
	],
	data: ["object"],
	formAction: ["button", "input"],
	href: [
		"a",
		"area",
		"base",
		"link"
	],
	icon: ["menuitem"],
	itemId: null,
	manifest: ["html"],
	ping: ["a", "area"],
	poster: ["video"],
	src: [
		"audio",
		"embed",
		"iframe",
		"img",
		"input",
		"script",
		"source",
		"track",
		"video"
	]
}, Sr = {};
function Cr(e, t) {
	let n = t || Sr;
	return wr(e, typeof n.includeImageAlt != "boolean" || n.includeImageAlt, typeof n.includeHtml != "boolean" || n.includeHtml);
}
function wr(e, t, n) {
	if (Er(e)) {
		if ("value" in e) return e.type === "html" && !n ? "" : e.value;
		if (t && "alt" in e && e.alt) return e.alt;
		if ("children" in e) return Tr(e.children, t, n);
	}
	return Array.isArray(e) ? Tr(e, t, n) : "";
}
function Tr(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) r[i] = wr(e[i], t, n);
	return r.join("");
}
function Er(e) {
	return !!(e && typeof e == "object");
}
// node_modules/decode-named-character-reference/index.dom.js
var Dr = document.createElement("i");
function Or(e) {
	let t = "&" + e + ";";
	Dr.innerHTML = t;
	let n = Dr.textContent;
	return n.charCodeAt(n.length - 1) === 59 && e !== "semi" ? !1 : n !== t && n;
}
// node_modules/micromark-util-chunked/index.js
function kr(e, t, n, r) {
	let i = e.length, a = 0, o;
	if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) o = Array.from(r), o.unshift(t, n), e.splice(...o);
	else for (n && e.splice(t, n); a < r.length;) o = r.slice(a, a + 1e4), o.unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4;
}
function Ar(e, t) {
	return e.length > 0 ? (kr(e, e.length, 0, t), e) : t;
}
// node_modules/micromark-util-combine-extensions/index.js
var jr = {}.hasOwnProperty;
function Mr(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) Nr(t, e[n]);
	return t;
}
function Nr(e, t) {
	let n;
	for (n in t) {
		let r = (jr.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) {
			jr.call(r, a) || (r[a] = []);
			let e = i[a];
			Pr(r[a], Array.isArray(e) ? e : e ? [e] : []);
		}
	}
}
function Pr(e, t) {
	let n = -1, r = [];
	for (; ++n < t.length;) (t[n].add === "after" ? e : r).push(t[n]);
	kr(e, 0, 0, r);
}
// node_modules/micromark-util-decode-numeric-character-reference/index.js
function Fr(e, t) {
	let n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 || (n & 65535) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n);
}
// node_modules/micromark-util-normalize-identifier/index.js
function Ir(e) {
	return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
// node_modules/micromark-util-character/index.js
var Lr = Jr(/[A-Za-z]/), Rr = Jr(/[\dA-Za-z]/), zr = Jr(/[#-'*+\--9=?A-Z^-~]/);
function Br(e) {
	return e !== null && (e < 32 || e === 127);
}
var Vr = Jr(/\d/), Hr = Jr(/[\dA-Fa-f]/), Ur = Jr(/[!-/:-@[-`{-~]/);
function Q(e) {
	return e !== null && e < -2;
}
function Wr(e) {
	return e !== null && (e < 0 || e === 32);
}
function Gr(e) {
	return e === -2 || e === -1 || e === 32;
}
var Kr = Jr(/\p{P}|\p{S}/u), qr = Jr(/\s/);
function Jr(e) {
	return t;
	function t(t) {
		return t !== null && t > -1 && e.test(String.fromCharCode(t));
	}
}
// node_modules/micromark-util-sanitize-uri/index.js
function Yr(e) {
	let t = [], n = -1, r = 0, i = 0;
	for (; ++n < e.length;) {
		let a = e.charCodeAt(n), o = "";
		if (a === 37 && Rr(e.charCodeAt(n + 1)) && Rr(e.charCodeAt(n + 2))) i = 2;
		else if (a < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a)) || (o = String.fromCharCode(a));
		else if (a > 55295 && a < 57344) {
			let t = e.charCodeAt(n + 1);
			a < 56320 && t > 56319 && t < 57344 ? (o = String.fromCharCode(a, t), i = 1) : o = "�";
		} else o = String.fromCharCode(a);
		o &&= (t.push(e.slice(r, n), encodeURIComponent(o)), r = n + i + 1, ""), i &&= (n += i, 0);
	}
	return t.join("") + e.slice(r);
}
// node_modules/micromark-factory-space/index.js
function Xr(e, t, n, r) {
	let i = r ? r - 1 : 1e400, a = 0;
	return o;
	function o(r) {
		return Gr(r) ? (e.enter(n), s(r)) : t(r);
	}
	function s(r) {
		return Gr(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r));
	}
}
function Zr(e, t, n, r, i, a) {
	let o = 0;
	return s;
	function s(t) {
		return a > 0 && Gr(t) ? (e.enter(r), c(t)) : l(t);
	}
	function c(t) {
		return Gr(t) && o < a ? (e.consume(t), o++, c) : (e.exit(r), l(t));
	}
	function l(e) {
		return o >= i ? t(e) : n(e);
	}
}
// node_modules/micromark/lib/initialize/content.js
var Qr = { tokenize: $r };
function $r(e) {
	let t = e.attempt(this.parser.constructs.contentInitial, r, i), n;
	return t;
	function r(n) {
		if (n === null) e.consume(n);
		else return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), Xr(e, t, "linePrefix");
	}
	function i(t) {
		return e.enter("paragraph"), a(t);
	}
	function a(t) {
		let r = e.enter("chunkText", {
			contentType: "text",
			previous: n
		});
		return n && (n.next = r), n = r, o(t);
	}
	function o(t) {
		if (t === null) e.exit("chunkText"), e.exit("paragraph"), e.consume(t);
		else return Q(t) ? (e.consume(t), e.exit("chunkText"), a) : (e.consume(t), o);
	}
}
// node_modules/micromark-util-edit-map/index.js
var ei = class {
	constructor() {
		this.index = /* @__PURE__ */ new Map(), this.map = [];
	}
	add(e, t, n) {
		ti(this, e, t, n, !1);
	}
	addBefore(e, t, n) {
		ti(this, e, t, n, !0);
	}
	consume(e) {
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function ti(e, t, n, r, i) {
	if (n === 0 && r.length === 0) return;
	let a = e.index.get(t);
	if (a) {
		a[1] += n, i ? (r.push(...a[2]), a[2] = r) : a[2].push(...r);
		return;
	}
	let o = [
		t,
		n,
		r
	];
	e.map.push(o), e.index.set(t, o);
}
// node_modules/micromark/lib/initialize/document.js
var ni = { tokenize: ii }, ri = { tokenize: ai };
function ii(e) {
	let t = this, n = [], r = 0, i, a, o;
	return s;
	function s(i) {
		if (r < n.length) {
			let a = n[r];
			return t.containerState = a[1], e.attempt(a[0].continuation, c, l)(i);
		}
		return l(i);
	}
	function c(e) {
		if (r++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, i && v();
			let n = t.events.length, a = n, o;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				o = t.events[a][1].end;
				break;
			}
			_(r);
			let s = n;
			for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++;
			let c = new ei();
			return c.add(a + 1, 0, t.events.slice(n)), c.add(n, s - n, []), c.consume(t.events), l(e);
		}
		return s(e);
	}
	function l(a) {
		if (r === n.length) {
			if (!i) return f(a);
			if (i.currentConstruct && i.currentConstruct.concrete) return m(a);
			t.interrupt = !(!i.currentConstruct || i._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(ri, u, d)(a);
	}
	function u(e) {
		return i && v(), _(r), f(e);
	}
	function d(e) {
		return t.parser.lazy[t.now().line] = r !== n.length, o = t.now().offset, m(e);
	}
	function f(n) {
		return t.containerState = {}, e.attempt(ri, p, m)(n);
	}
	function p(e) {
		return r++, n.push([t.currentConstruct, t.containerState]), f(e);
	}
	function m(n) {
		if (n === null) i && v(), _(0), e.consume(n);
		else return i ||= t.parser.flow(t.now()), e.enter("chunkFlow", {
			_tokenizer: i,
			contentType: "flow",
			previous: a
		}), h(n);
	}
	function h(n) {
		if (n === null) g(e.exit("chunkFlow"), !0), _(0), e.consume(n);
		else return Q(n) ? (e.consume(n), g(e.exit("chunkFlow")), r = 0, t.interrupt = void 0, s) : (e.consume(n), h);
	}
	function g(e, n) {
		let s = t.sliceStream(e);
		if (n && s.push(null), e.previous = a, a && (a.next = e), a = e, i.defineSkip(e.start), i.write(s), t.parser.lazy[e.start.line]) {
			let e = i.events.length;
			for (; e--;) if (i.events[e][1].start.offset < o && (!i.events[e][1].end || i.events[e][1].end.offset > o)) return;
			let n = t.events.length, a = n, s, c;
			for (; a--;) if (t.events[a][0] === "exit" && t.events[a][1].type === "chunkFlow") {
				if (s) {
					c = t.events[a][1].end;
					break;
				}
				s = !0;
			}
			for (_(r), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++;
			let l = new ei();
			l.add(a + 1, 0, t.events.slice(n)), l.add(n, e - n, []), l.consume(t.events);
		}
	}
	function _(r) {
		let i = n.length;
		for (; i-- > r;) {
			let r = n[i];
			t.containerState = r[1], r[0].exit.call(t, e);
		}
		n.length = r;
	}
	function v() {
		i.write([null]), a = void 0, i = void 0, t.containerState._closeFlow = void 0;
	}
}
function ai(e, t, n) {
	return Xr(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
// node_modules/micromark-util-classify-character/index.js
function oi(e) {
	if (e === null || Wr(e) || qr(e)) return 1;
	if (Kr(e)) return 2;
}
// node_modules/micromark-util-resolve-all/index.js
function si(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) {
		let a = e[i].resolveAll;
		a && !r.includes(a) && (t = a(t, n), r.push(a));
	}
	return t;
}
// node_modules/micromark-core-commonmark/lib/attention.js
var ci = {
	name: "attention",
	resolveAll: li,
	tokenize: ui
};
function li(e, t) {
	let n = -1, r;
	for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
		let i = n;
		for (; i--;) if (e[i][0] === "exit" && e[i][1].type === "attentionSequence" && e[i][1]._open && t.sliceSerialize(e[i][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
			if ((e[i][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[i][1].end.offset - e[i][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
			let a = e[i][1].end.offset - e[i][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1, o = { ...e[i][1].end }, s = { ...e[n][1].start };
			di(o, -a), di(s, a);
			let c = {
				type: a > 1 ? "strongSequence" : "emphasisSequence",
				start: o,
				end: { ...e[i][1].end }
			}, l = {
				type: a > 1 ? "strongSequence" : "emphasisSequence",
				start: { ...e[n][1].start },
				end: s
			}, u = {
				type: a > 1 ? "strongText" : "emphasisText",
				start: { ...e[i][1].end },
				end: { ...e[n][1].start }
			}, d = {
				type: a > 1 ? "strong" : "emphasis",
				start: { ...c.start },
				end: { ...l.end }
			};
			e[i][1].end = { ...c.start }, e[n][1].start = { ...l.end }, r = [], e[i][1].end.offset - e[i][1].start.offset && (r = Ar(r, [[
				"enter",
				e[i][1],
				t
			], [
				"exit",
				e[i][1],
				t
			]])), r = Ar(r, [
				[
					"enter",
					d,
					t
				],
				[
					"enter",
					c,
					t
				],
				[
					"exit",
					c,
					t
				],
				[
					"enter",
					u,
					t
				]
			]), r = Ar(r, si(t.parser.constructs.insideSpan.null, e.slice(i + 1, n), t)), r = Ar(r, [
				[
					"exit",
					u,
					t
				],
				[
					"enter",
					l,
					t
				],
				[
					"exit",
					l,
					t
				],
				[
					"exit",
					d,
					t
				]
			]);
			let f = 0;
			e[n][1].end.offset - e[n][1].start.offset && (f = 2, r = Ar(r, [[
				"enter",
				e[n][1],
				t
			], [
				"exit",
				e[n][1],
				t
			]])), kr(e, i - 1, n - i + 3, r), n = i + r.length - f - 2;
			break;
		}
	}
	for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
	return e;
}
function ui(e, t) {
	let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = oi(r), a;
	return o;
	function o(t) {
		return a = t, e.enter("attentionSequence"), s(t);
	}
	function s(o) {
		if (o === a) return e.consume(o), s;
		let c = e.exit("attentionSequence"), l = oi(o), u = !l || l === 2 && i || n.includes(o) && o !== 42 && o !== 95, d = !i || i === 2 && l || n.includes(r) && r !== 42 && r !== 95;
		return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(o);
	}
}
function di(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
// node_modules/micromark-core-commonmark/lib/autolink.js
var fi = {
	name: "autolink",
	tokenize: pi
};
function pi(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), a;
	}
	function a(t) {
		return Lr(t) ? (e.consume(t), o) : t === 64 ? n(t) : l(t);
	}
	function o(e) {
		return e === 43 || e === 45 || e === 46 || Rr(e) ? (r = 1, s(e)) : l(e);
	}
	function s(t) {
		return t === 58 ? (e.consume(t), r = 0, c) : (t === 43 || t === 45 || t === 46 || Rr(t)) && r++ < 32 ? (e.consume(t), s) : (r = 0, l(t));
	}
	function c(r) {
		return r === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(r), e.exit("autolinkMarker"), e.exit("autolink"), t) : r === null || r === 32 || r === 60 || Br(r) ? n(r) : (e.consume(r), c);
	}
	function l(t) {
		return t === 64 ? (e.consume(t), u) : zr(t) ? (e.consume(t), l) : n(t);
	}
	function u(e) {
		return Rr(e) ? d(e) : n(e);
	}
	function d(n) {
		return n === 46 ? (e.consume(n), r = 0, u) : n === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(n), e.exit("autolinkMarker"), e.exit("autolink"), t) : f(n);
	}
	function f(t) {
		if ((t === 45 || Rr(t)) && r++ < 63) {
			let n = t === 45 ? f : d;
			return e.consume(t), n;
		}
		return n(t);
	}
}
// node_modules/micromark-core-commonmark/lib/blank-line.js
var mi = {
	partial: !0,
	tokenize: hi
};
function hi(e, t, n) {
	return r;
	function r(t) {
		return Gr(t) ? Xr(e, i, "linePrefix")(t) : i(t);
	}
	function i(e) {
		return e === null || Q(e) ? t(e) : n(e);
	}
}
// node_modules/micromark-core-commonmark/lib/block-quote.js
var gi = {
	continuation: { tokenize: vi },
	exit: yi,
	name: "blockQuote",
	tokenize: _i
};
function _i(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		if (t === 62) {
			let n = r.containerState;
			return n.open ||= (e.enter("blockQuote", { _container: !0 }), !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), a;
		}
		return n(t);
	}
	function a(n) {
		return Gr(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n));
	}
}
function vi(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return Gr(t) ? Xr(e, a, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : a(t);
	}
	function a(r) {
		return e.attempt(gi, t, n)(r);
	}
}
function yi(e) {
	e.exit("blockQuote");
}
// node_modules/micromark-core-commonmark/lib/character-escape.js
var bi = {
	name: "characterEscape",
	tokenize: xi
};
function xi(e, t, n) {
	return r;
	function r(t) {
		return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), i;
	}
	function i(r) {
		return Ur(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r);
	}
}
// node_modules/micromark-core-commonmark/lib/character-reference.js
var Si = {
	name: "characterReference",
	tokenize: Ci
};
function Ci(e, t, n) {
	let r = this, i = 0, a, o;
	return s;
	function s(t) {
		return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), c;
	}
	function c(t) {
		return t === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(t), e.exit("characterReferenceMarkerNumeric"), l) : (e.enter("characterReferenceValue"), a = 31, o = Rr, u(t));
	}
	function l(t) {
		return t === 88 || t === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), a = 6, o = Hr, u) : (e.enter("characterReferenceValue"), a = 7, o = Vr, u(t));
	}
	function u(s) {
		if (s === 59 && i) {
			let i = e.exit("characterReferenceValue");
			return o === Rr && !Or(r.sliceSerialize(i)) ? n(s) : (e.enter("characterReferenceMarker"), e.consume(s), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
		}
		return o(s) && i++ < a ? (e.consume(s), u) : n(s);
	}
}
// node_modules/micromark-core-commonmark/lib/partial-non-lazy-continuation.js
var wi = {
	partial: !0,
	tokenize: Ti
};
function Ti(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t === null ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a);
	}
	function a(e) {
		return r.parser.lazy[r.now().line] ? n(e) : t(e);
	}
}
// node_modules/micromark-core-commonmark/lib/code-fenced.js
var Ei = {
	concrete: !0,
	name: "codeFenced",
	tokenize: Di
};
function Di(e, t, n) {
	let r = this, i = {
		partial: !0,
		tokenize: x
	}, a = 0, o = 0, s;
	return c;
	function c(e) {
		return l(e);
	}
	function l(t) {
		let n = r.events[r.events.length - 1];
		return a = n && n[1].type === "linePrefix" ? n[2].sliceSerialize(n[1], !0).length : 0, s = t, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), u(t);
	}
	function u(t) {
		return t === s ? (o++, e.consume(t), u) : o < 3 ? n(t) : (e.exit("codeFencedFenceSequence"), Gr(t) ? Xr(e, d, "whitespace")(t) : d(t));
	}
	function d(n) {
		return n === null || Q(n) ? (e.exit("codeFencedFence"), r.interrupt ? t(n) : e.check(wi, h, b)(n)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), f(n));
	}
	function f(t) {
		return t === null || Q(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), d(t)) : Gr(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), Xr(e, p, "whitespace")(t)) : t === 96 && t === s ? n(t) : (e.consume(t), f);
	}
	function p(t) {
		return t === null || Q(t) ? d(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), m(t));
	}
	function m(t) {
		return t === null || Q(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), d(t)) : t === 96 && t === s ? n(t) : (e.consume(t), m);
	}
	function h(t) {
		return e.attempt(i, b, g)(t);
	}
	function g(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), _;
	}
	function _(t) {
		return a > 0 && Gr(t) ? Xr(e, v, "linePrefix", a + 1)(t) : v(t);
	}
	function v(t) {
		return t === null || Q(t) ? e.check(wi, h, b)(t) : (e.enter("codeFlowValue"), y(t));
	}
	function y(t) {
		return t === null || Q(t) ? (e.exit("codeFlowValue"), v(t)) : (e.consume(t), y);
	}
	function b(n) {
		return e.exit("codeFenced"), t(n);
	}
	function x(e, t, n) {
		let i = 0;
		return a;
		function a(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c;
		}
		function c(t) {
			return e.enter("codeFencedFence"), Gr(t) ? Xr(e, l, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : l(t);
		}
		function l(t) {
			return t === s ? (e.enter("codeFencedFenceSequence"), u(t)) : n(t);
		}
		function u(t) {
			return t === s ? (i++, e.consume(t), u) : i >= o ? (e.exit("codeFencedFenceSequence"), Gr(t) ? Xr(e, d, "whitespace")(t) : d(t)) : n(t);
		}
		function d(r) {
			return r === null || Q(r) ? (e.exit("codeFencedFence"), t(r)) : n(r);
		}
	}
}
// node_modules/micromark-core-commonmark/lib/code-indented.js
var Oi = {
	name: "codeIndented",
	tokenize: Ai
}, ki = {
	partial: !0,
	tokenize: ji
};
function Ai(e, t, n) {
	return r;
	function r(t) {
		return e.enter("codeIndented"), Zr(e, i, n, "linePrefix", 4, 4)(t);
	}
	function i(t) {
		return t === null ? o(t) : Q(t) ? e.attempt(ki, i, o)(t) : (e.enter("codeFlowValue"), a(t));
	}
	function a(t) {
		return t === null || Q(t) ? (e.exit("codeFlowValue"), i(t)) : (e.consume(t), a);
	}
	function o(n) {
		return e.exit("codeIndented"), t(n);
	}
}
function ji(e, t, n) {
	let r = this;
	return i;
	function i(o) {
		return r.parser.lazy[r.now().line] ? n(o) : Q(o) ? (e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), i) : Zr(e, t, a, "linePrefix", 4, 4)(o);
	}
	function a(e) {
		return Q(e) ? i(e) : n(e);
	}
}
// node_modules/micromark-core-commonmark/lib/code-text.js
var Mi = {
	name: "codeText",
	previous: Pi,
	resolve: Ni,
	tokenize: Fi
};
function Ni(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "codeTextData") {
			e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function Pi(e) {
	return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function Fi(e, t, n) {
	let r = 0, i, a;
	return o;
	function o(t) {
		return e.enter("codeText"), e.enter("codeTextSequence"), s(t);
	}
	function s(t) {
		return t === 96 ? (e.consume(t), r++, s) : (e.exit("codeTextSequence"), c(t));
	}
	function c(t) {
		return t === null ? n(t) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), c) : t === 96 ? (a = e.enter("codeTextSequence"), i = 0, u(t)) : Q(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c) : (e.enter("codeTextData"), l(t));
	}
	function l(t) {
		return t === null || t === 32 || t === 96 || Q(t) ? (e.exit("codeTextData"), c(t)) : (e.consume(t), l);
	}
	function u(n) {
		return n === 96 ? (e.consume(n), i++, u) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n)) : (a.type = "codeTextData", l(n));
	}
}
// node_modules/micromark-util-subtokenize/lib/splice-buffer.js
var Ii = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		let n = t ?? 1e400;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		let r = t || 0;
		this.setCursor(Math.trunc(e));
		let i = this.right.splice(this.right.length - r, 1e400);
		return n && Li(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(1e400), this.left.pop();
	}
	push(e) {
		this.setCursor(1e400), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(1e400), Li(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), Li(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
			if (e < this.left.length) {
				let t = this.left.splice(e, 1e400);
				Li(this.right, t.reverse());
			} else {
				let t = this.right.splice(this.left.length + this.right.length - e, 1e400);
				Li(this.left, t.reverse());
			}
		}
	}
};
function Li(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
// node_modules/micromark-util-subtokenize/index.js
function Ri(e) {
	let t = {}, n = -1, r, i, a, o, s, c, l, u = new Ii(e);
	for (; ++n < u.length;) {
		for (; n in t;) n = t[n];
		if (r = u.get(n), n && r[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (c = r[1]._tokenizer.events, a = 0, a < c.length && c[a][1].type === "lineEndingBlank" && (a += 2), a < c.length && c[a][1].type === "content")) for (; ++a < c.length && c[a][1].type !== "content";) c[a][1].type === "chunkText" && (c[a][1]._isInFirstContentOfListItem = !0, a++);
		if (r[0] === "enter") r[1].contentType && (Object.assign(t, zi(u, n)), n = t[n], l = !0);
		else if (r[1]._container) {
			for (a = n, i = void 0; a--;) if (o = u.get(a), o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (i && (u.get(i)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", i = a);
			else if (o[1].type !== "linePrefix" && o[1].type !== "listItemIndent") break;
			i && (r[1].end = { ...u.get(i)[1].start }, s = u.slice(i, n), s.unshift(r), u.splice(i, n - i + 1, s));
		}
	}
	return kr(e, 0, 1e400, u.slice(0)), !l;
}
function zi(e, t) {
	let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer;
	o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
	let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h];
	for (; p;) {
		for (; e.get(++i)[1] !== p;);
		a.push(i), p._tokenizer || (u = r.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
	}
	for (p = n; ++f < s.length;) s[f][0] === "exit" && s[f - 1][0] === "enter" && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line && (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next);
	for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
		let t = s.slice(g[f], g[f + 1]), n = a.pop();
		c.push([n, n + t.length - 1]), e.splice(n, 2, t);
	}
	for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1;
	return l;
}
// node_modules/micromark-core-commonmark/lib/content.js
var Bi = {
	resolve: Hi,
	tokenize: Ui
}, Vi = {
	partial: !0,
	tokenize: Wi
};
function Hi(e) {
	return Ri(e), e;
}
function Ui(e, t) {
	let n;
	return r;
	function r(t) {
		return e.enter("content"), n = e.enter("chunkContent", { contentType: "content" }), i(t);
	}
	function i(t) {
		return t === null ? a(t) : Q(t) ? e.check(Vi, o, a)(t) : (e.consume(t), i);
	}
	function a(n) {
		return e.exit("chunkContent"), e.exit("content"), t(n);
	}
	function o(t) {
		return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
			contentType: "content",
			previous: n
		}), n = n.next, i;
	}
}
function Wi(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), Xr(e, a, "linePrefix");
	}
	function a(i) {
		if (i === null || Q(i)) return n(i);
		let a = r.events[r.events.length - 1];
		return !r.parser.constructs.disable.null.includes("codeIndented") && a && a[1].type === "linePrefix" && a[2].sliceSerialize(a[1], !0).length >= 4 ? t(i) : e.interrupt(r.parser.constructs.flow, n, t)(i);
	}
}
// node_modules/micromark-factory-destination/index.js
function Gi(e, t, n, r, i, a, o, s, c) {
	let l = c || 1e400, u = 0;
	return d;
	function d(t) {
		return t === 60 ? (e.enter(r), e.enter(i), e.enter(a), e.consume(t), e.exit(a), f) : t === null || t === 32 || t === 41 || Br(t) ? n(t) : (e.enter(r), e.enter(o), e.enter(s), e.enter("chunkString", { contentType: "string" }), h(t));
	}
	function f(n) {
		return n === 62 ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), e.exit(r), t) : (e.enter(s), e.enter("chunkString", { contentType: "string" }), p(n));
	}
	function p(t) {
		return t === 62 ? (e.exit("chunkString"), e.exit(s), f(t)) : t === null || t === 60 || Q(t) ? n(t) : (e.consume(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 60 || t === 62 || t === 92 ? (e.consume(t), p) : p(t);
	}
	function h(i) {
		return !u && (i === null || i === 41 || Wr(i)) ? (e.exit("chunkString"), e.exit(s), e.exit(o), e.exit(r), t(i)) : u < l && i === 40 ? (e.consume(i), u++, h) : i === 41 ? (e.consume(i), u--, h) : i === null || i === 32 || i === 40 || Br(i) ? n(i) : (e.consume(i), i === 92 ? g : h);
	}
	function g(t) {
		return t === 40 || t === 41 || t === 92 ? (e.consume(t), h) : h(t);
	}
}
// node_modules/micromark-factory-label/index.js
function Ki(e, t, n, r, i, a) {
	let o = this, s = 0, c;
	return l;
	function l(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(a), u;
	}
	function u(l) {
		return s > 999 || l === null || l === 91 || l === 93 && !c || 
		/* c8 ignore next 3 */
		l === 94 && !s && "_hiddenFootnoteSupport" in o.parser.constructs ? n(l) : l === 93 ? (e.exit(a), e.enter(i), e.consume(l), e.exit(i), e.exit(r), t) : Q(l) ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), u) : (e.enter("chunkString", { contentType: "string" }), d(l));
	}
	function d(t) {
		return t === null || t === 91 || t === 93 || Q(t) || s++ > 999 ? (e.exit("chunkString"), u(t)) : (e.consume(t), c ||= !Gr(t), t === 92 ? f : d);
	}
	function f(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, d) : d(t);
	}
}
// node_modules/micromark-factory-title/index.js
function qi(e, t, n, r, i, a) {
	let o;
	return s;
	function s(t) {
		return t === 34 || t === 39 || t === 40 ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), o = t === 40 ? 41 : t, c) : n(t);
	}
	function c(n) {
		return n === o ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), l(n));
	}
	function l(t) {
		return t === o ? (e.exit(a), c(o)) : t === null ? n(t) : Q(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), Xr(e, l, "linePrefix")) : (e.enter("chunkString", { contentType: "string" }), u(t));
	}
	function u(t) {
		return t === o || t === null || Q(t) ? (e.exit("chunkString"), l(t)) : (e.consume(t), t === 92 ? d : u);
	}
	function d(t) {
		return t === o || t === 92 ? (e.consume(t), u) : u(t);
	}
}
// node_modules/micromark-factory-whitespace/index.js
function Ji(e, t) {
	let n;
	return r;
	function r(i) {
		return Q(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : Gr(i) ? Xr(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i);
	}
}
// node_modules/micromark-core-commonmark/lib/definition.js
var Yi = {
	name: "definition",
	tokenize: Zi
}, Xi = {
	partial: !0,
	tokenize: Qi
};
function Zi(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("definition"), o(t);
	}
	function o(t) {
		return Ki.call(r, e, s, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(t);
	}
	function s(t) {
		return i = Ir(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), c) : n(t);
	}
	function c(t) {
		return Wr(t) ? Ji(e, l)(t) : l(t);
	}
	function l(t) {
		return Gi(e, u, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t);
	}
	function u(t) {
		return e.attempt(Xi, d, d)(t);
	}
	function d(t) {
		return Gr(t) ? Xr(e, f, "whitespace")(t) : f(t);
	}
	function f(a) {
		return a === null || Q(a) ? (e.exit("definition"), r.parser.defined.push(i), t(a)) : n(a);
	}
}
function Qi(e, t, n) {
	return r;
	function r(t) {
		return Wr(t) ? Ji(e, i)(t) : n(t);
	}
	function i(t) {
		return qi(e, a, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t);
	}
	function a(t) {
		return Gr(t) ? Xr(e, o, "whitespace")(t) : o(t);
	}
	function o(e) {
		return e === null || Q(e) ? t(e) : n(e);
	}
}
// node_modules/micromark-core-commonmark/lib/hard-break-escape.js
var $i = {
	name: "hardBreakEscape",
	tokenize: ea
};
function ea(e, t, n) {
	return r;
	function r(t) {
		return e.enter("hardBreakEscape"), e.consume(t), i;
	}
	function i(r) {
		return Q(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r);
	}
}
// node_modules/micromark-core-commonmark/lib/heading-atx.js
var ta = {
	name: "headingAtx",
	resolve: na,
	tokenize: ra
};
function na(e, t) {
	let n = e.length - 2, r = 3;
	if (e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r) {
		let i = {
			type: "atxHeadingText",
			start: e[r][1].start,
			end: e[n][1].end
		}, a = {
			type: "chunkText",
			start: e[r][1].start,
			end: e[n][1].end,
			contentType: "text"
		};
		kr(e, r, n - r + 1, [
			[
				"enter",
				i,
				t
			],
			[
				"enter",
				a,
				t
			],
			[
				"exit",
				a,
				t
			],
			[
				"exit",
				i,
				t
			]
		]);
	}
	return e;
}
function ra(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return e.enter("atxHeading"), a(t);
	}
	function a(t) {
		return e.enter("atxHeadingSequence"), o(t);
	}
	function o(t) {
		return t === 35 && r++ < 6 ? (e.consume(t), o) : t === null || Wr(t) ? (e.exit("atxHeadingSequence"), s(t)) : n(t);
	}
	function s(n) {
		return n === 35 ? (e.enter("atxHeadingSequence"), c(n)) : n === null || Q(n) ? (e.exit("atxHeading"), t(n)) : Gr(n) ? Xr(e, s, "whitespace")(n) : (e.enter("atxHeadingText"), l(n));
	}
	function c(t) {
		return t === 35 ? (e.consume(t), c) : (e.exit("atxHeadingSequence"), s(t));
	}
	function l(t) {
		return t === null || t === 35 || Wr(t) ? (e.exit("atxHeadingText"), s(t)) : (e.consume(t), l);
	}
}
// node_modules/micromark-util-html-tag-name/index.js
var ia = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), aa = [
	"pre",
	"script",
	"style",
	"textarea"
], oa = {
	concrete: !0,
	name: "htmlFlow",
	resolveTo: ca,
	tokenize: la
}, sa = {
	partial: !0,
	tokenize: ua
};
function ca(e) {
	let t = e.length;
	for (; t-- && (e[t][0] !== "enter" || e[t][1].type !== "htmlFlow"););
	return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function la(e, t, n) {
	let r = this, i, a, o, s, c;
	return l;
	function l(e) {
		return u(e);
	}
	function u(t) {
		return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), d;
	}
	function d(s) {
		return s === 33 ? (e.consume(s), f) : s === 47 ? (e.consume(s), a = !0, h) : s === 63 ? (e.consume(s), i = 3, r.interrupt ? t : I) : Lr(s) ? (e.consume(s), o = String.fromCharCode(s), g) : n(s);
	}
	function f(a) {
		return a === 45 ? (e.consume(a), i = 2, p) : a === 91 ? (e.consume(a), i = 5, s = 0, m) : Lr(a) ? (e.consume(a), i = 4, r.interrupt ? t : I) : n(a);
	}
	function p(i) {
		return i === 45 ? (e.consume(i), r.interrupt ? t : I) : n(i);
	}
	function m(i) {
		return i === "CDATA[".charCodeAt(s++) ? (e.consume(i), s === 6 ? r.interrupt ? t : O : m) : n(i);
	}
	function h(t) {
		return Lr(t) ? (e.consume(t), o = String.fromCharCode(t), g) : n(t);
	}
	function g(s) {
		if (s === null || s === 47 || s === 62 || Wr(s)) {
			let c = s === 47, l = o.toLowerCase();
			return !c && !a && aa.includes(l) ? (i = 1, r.interrupt ? t(s) : O(s)) : ia.includes(o.toLowerCase()) ? (i = 6, c ? (e.consume(s), _) : r.interrupt ? t(s) : O(s)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(s) : a ? v(s) : y(s));
		}
		return s === 45 || Rr(s) ? (e.consume(s), o += String.fromCharCode(s), g) : n(s);
	}
	function _(i) {
		return i === 62 ? (e.consume(i), r.interrupt ? t : O) : n(i);
	}
	function v(t) {
		return Gr(t) ? (e.consume(t), v) : E(t);
	}
	function y(t) {
		return t === 47 ? (e.consume(t), E) : t === 58 || t === 95 || Lr(t) ? (e.consume(t), b) : Gr(t) ? (e.consume(t), y) : E(t);
	}
	function b(t) {
		return t === 45 || t === 46 || t === 58 || t === 95 || Rr(t) ? (e.consume(t), b) : x(t);
	}
	function x(t) {
		return t === 61 ? (e.consume(t), S) : Gr(t) ? (e.consume(t), x) : y(t);
	}
	function S(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), c = t, C) : Gr(t) ? (e.consume(t), S) : w(t);
	}
	function C(t) {
		return t === c ? (e.consume(t), c = null, T) : t === null || Q(t) ? n(t) : (e.consume(t), C);
	}
	function w(t) {
		return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || Wr(t) ? x(t) : (e.consume(t), w);
	}
	function T(e) {
		return e === 47 || e === 62 || Gr(e) ? y(e) : n(e);
	}
	function E(t) {
		return t === 62 ? (e.consume(t), D) : n(t);
	}
	function D(t) {
		return t === null || Q(t) ? O(t) : Gr(t) ? (e.consume(t), D) : n(t);
	}
	function O(t) {
		return t === 45 && i === 2 ? (e.consume(t), M) : t === 60 && i === 1 ? (e.consume(t), N) : t === 62 && i === 4 ? (e.consume(t), L) : t === 63 && i === 3 ? (e.consume(t), I) : t === 93 && i === 5 ? (e.consume(t), F) : Q(t) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(sa, R, k)(t)) : t === null || Q(t) ? (e.exit("htmlFlowData"), k(t)) : (e.consume(t), O);
	}
	function k(t) {
		return e.check(wi, A, R)(t);
	}
	function A(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), j;
	}
	function j(t) {
		return t === null || Q(t) ? k(t) : (e.enter("htmlFlowData"), O(t));
	}
	function M(t) {
		return t === 45 ? (e.consume(t), I) : O(t);
	}
	function N(t) {
		return t === 47 ? (e.consume(t), o = "", P) : O(t);
	}
	function P(t) {
		if (t === 62) {
			let n = o.toLowerCase();
			return aa.includes(n) ? (e.consume(t), L) : O(t);
		}
		return Lr(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), P) : O(t);
	}
	function F(t) {
		return t === 93 ? (e.consume(t), I) : O(t);
	}
	function I(t) {
		return t === 62 ? (e.consume(t), L) : t === 45 && i === 2 ? (e.consume(t), I) : O(t);
	}
	function L(t) {
		return t === null || Q(t) ? (e.exit("htmlFlowData"), R(t)) : (e.consume(t), L);
	}
	function R(n) {
		return e.exit("htmlFlow"), t(n);
	}
}
function ua(e, t, n) {
	return r;
	function r(r) {
		return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(mi, t, n);
	}
}
// node_modules/micromark-core-commonmark/lib/html-text.js
var da = {
	name: "htmlText",
	tokenize: fa
};
function fa(e, t, n) {
	let r = this, i, a, o;
	return s;
	function s(t) {
		return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), c;
	}
	function c(t) {
		return t === 33 ? (e.consume(t), l) : t === 47 ? (e.consume(t), x) : t === 63 ? (e.consume(t), y) : Lr(t) ? (e.consume(t), w) : n(t);
	}
	function l(t) {
		return t === 45 ? (e.consume(t), u) : t === 91 ? (e.consume(t), a = 0, m) : Lr(t) ? (e.consume(t), v) : n(t);
	}
	function u(t) {
		return t === 45 ? (e.consume(t), p) : n(t);
	}
	function d(t) {
		return t === null ? n(t) : t === 45 ? (e.consume(t), f) : Q(t) ? (o = d, N(t)) : (e.consume(t), d);
	}
	function f(t) {
		return t === 45 ? (e.consume(t), p) : d(t);
	}
	function p(e) {
		return e === 62 ? M(e) : e === 45 ? f(e) : d(e);
	}
	function m(t) {
		return t === "CDATA[".charCodeAt(a++) ? (e.consume(t), a === 6 ? h : m) : n(t);
	}
	function h(t) {
		return t === null ? n(t) : t === 93 ? (e.consume(t), g) : Q(t) ? (o = h, N(t)) : (e.consume(t), h);
	}
	function g(t) {
		return t === 93 ? (e.consume(t), _) : h(t);
	}
	function _(t) {
		return t === 62 ? M(t) : t === 93 ? (e.consume(t), _) : h(t);
	}
	function v(t) {
		return t === null || t === 62 ? M(t) : Q(t) ? (o = v, N(t)) : (e.consume(t), v);
	}
	function y(t) {
		return t === null ? n(t) : t === 63 ? (e.consume(t), b) : Q(t) ? (o = y, N(t)) : (e.consume(t), y);
	}
	function b(e) {
		return e === 62 ? M(e) : y(e);
	}
	function x(t) {
		return Lr(t) ? (e.consume(t), S) : n(t);
	}
	function S(t) {
		return t === 45 || Rr(t) ? (e.consume(t), S) : C(t);
	}
	function C(t) {
		return Q(t) ? (o = C, N(t)) : Gr(t) ? (e.consume(t), C) : M(t);
	}
	function w(t) {
		return t === 45 || Rr(t) ? (e.consume(t), w) : t === 47 || t === 62 || Wr(t) ? T(t) : n(t);
	}
	function T(t) {
		return t === 47 ? (e.consume(t), M) : t === 58 || t === 95 || Lr(t) ? (e.consume(t), E) : Q(t) ? (o = T, N(t)) : Gr(t) ? (e.consume(t), T) : M(t);
	}
	function E(t) {
		return t === 45 || t === 46 || t === 58 || t === 95 || Rr(t) ? (e.consume(t), E) : D(t);
	}
	function D(t) {
		return t === 61 ? (e.consume(t), O) : Q(t) ? (o = D, N(t)) : Gr(t) ? (e.consume(t), D) : T(t);
	}
	function O(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), i = t, k) : Q(t) ? (o = O, N(t)) : Gr(t) ? (e.consume(t), O) : (e.consume(t), A);
	}
	function k(t) {
		return t === i ? (e.consume(t), i = void 0, j) : t === null ? n(t) : Q(t) ? (o = k, N(t)) : (e.consume(t), k);
	}
	function A(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? n(t) : t === 47 || t === 62 || Wr(t) ? T(t) : (e.consume(t), A);
	}
	function j(e) {
		return e === 47 || e === 62 || Wr(e) ? T(e) : n(e);
	}
	function M(r) {
		return r === 62 ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(r);
	}
	function N(t) {
		return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), P;
	}
	function P(t) {
		return Gr(t) ? Xr(e, F, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : F(t);
	}
	function F(t) {
		return e.enter("htmlTextData"), o(t);
	}
}
// node_modules/micromark-core-commonmark/lib/label-end.js
var pa = {
	name: "labelEnd",
	resolveAll: _a,
	resolveTo: va,
	tokenize: ya
}, ma = { tokenize: ba }, ha = { tokenize: xa }, ga = { tokenize: Sa };
function _a(e) {
	let t = -1, n = [];
	for (; ++t < e.length;) {
		let r = e[t][1];
		if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
			let e = r.type === "labelImage" ? 4 : 2;
			r.type = "data", t += e;
		}
	}
	return e.length !== n.length && kr(e, 0, e.length, n), e;
}
function va(e, t) {
	let n = e.length, r = 0, i, a, o;
	for (; n--;) {
		let t = e[n][1];
		if (i) {
			if (t.type === "link" || t.type === "labelLink" && t._inactive) break;
			e[n][0] === "enter" && t.type === "labelLink" && (t._inactive = !0);
		} else if (a) {
			if (e[n][0] === "enter" && (t.type === "labelImage" || t.type === "labelLink") && !t._balanced && (i = n, t.type !== "labelLink")) {
				r = 2;
				break;
			}
		} else t.type === "labelEnd" && (a = n);
	}
	let s = {
		type: e[i][1].type === "labelLink" ? "link" : "image",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	}, c = {
		type: "label",
		start: { ...e[i][1].start },
		end: { ...e[a][1].end }
	}, l = {
		type: "labelText",
		start: { ...e[i + r + 2][1].end },
		end: { ...e[a - 2][1].start }
	};
	return o = [[
		"enter",
		s,
		t
	], [
		"enter",
		c,
		t
	]], o = Ar(o, e.slice(i + 1, i + r + 3)), o = Ar(o, [[
		"enter",
		l,
		t
	]]), o = Ar(o, si(t.parser.constructs.insideSpan.null, e.slice(i + r + 4, a - 3), t)), o = Ar(o, [
		[
			"exit",
			l,
			t
		],
		e[a - 2],
		e[a - 1],
		[
			"exit",
			c,
			t
		]
	]), o = Ar(o, e.slice(a + 1)), o = Ar(o, [[
		"exit",
		s,
		t
	]]), kr(e, i, e.length, o), e;
}
function ya(e, t, n) {
	let r = this, i = r._labelStarts, a, o;
	if (i) {
		for (; i.length > 0 && i[i.length - 1]._balanced;) i.pop();
		a = i[i.length - 1];
	}
	return s;
	function s(t) {
		return a ? a._inactive ? d(t) : (o = r.parser.defined.includes(Ir(r.sliceSerialize({
			start: a.end,
			end: r.now()
		}))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), c) : n(t);
	}
	function c(t) {
		return t === 40 ? e.attempt(ma, u, o ? u : d)(t) : t === 91 ? e.attempt(ha, u, o ? l : d)(t) : o ? u(t) : d(t);
	}
	function l(t) {
		return e.attempt(ga, u, d)(t);
	}
	function u(e) {
		return i.pop(), t(e);
	}
	function d(e) {
		return a._balanced = !0, n(e);
	}
}
function ba(e, t, n) {
	return r;
	function r(t) {
		return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), i;
	}
	function i(t) {
		return Wr(t) ? Ji(e, a)(t) : a(t);
	}
	function a(t) {
		return t === 41 ? u(t) : Gi(e, o, s, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t);
	}
	function o(t) {
		return Wr(t) ? Ji(e, c)(t) : u(t);
	}
	function s(e) {
		return n(e);
	}
	function c(t) {
		return t === 34 || t === 39 || t === 40 ? qi(e, l, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : u(t);
	}
	function l(t) {
		return Wr(t) ? Ji(e, u)(t) : u(t);
	}
	function u(r) {
		return r === 41 ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r);
	}
}
function xa(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return Ki.call(r, e, a, o, "reference", "referenceMarker", "referenceString")(t);
	}
	function a(e) {
		return r.parser.defined.includes(Ir(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e);
	}
	function o(e) {
		return n(e);
	}
}
function Sa(e, t, n) {
	return r;
	function r(t) {
		return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), i;
	}
	function i(r) {
		return r === 93 ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r);
	}
}
// node_modules/micromark-core-commonmark/lib/label-start-image.js
var Ca = {
	name: "labelStartImage",
	resolveAll: pa.resolveAll,
	tokenize: wa
};
function wa(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), o;
	}
	function o(t) {
		return t === 91 ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), i = e.exit("labelImage"), s) : n(t);
	}
	function s(e) {
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
	}
}
// node_modules/micromark-core-commonmark/lib/label-start-link.js
var Ta = {
	name: "labelStartLink",
	resolveAll: pa.resolveAll,
	tokenize: Ea
};
function Ea(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), i = e.exit("labelLink"), o;
	}
	function o(e) {
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e));
	}
}
// node_modules/micromark-core-commonmark/lib/line-ending.js
var Da = {
	name: "lineEnding",
	tokenize: Oa
};
function Oa(e, t) {
	return n;
	function n(n) {
		return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), Xr(e, t, "linePrefix");
	}
}
// node_modules/micromark-core-commonmark/lib/thematic-break.js
var ka = {
	name: "thematicBreak",
	tokenize: Aa
};
function Aa(e, t, n) {
	let r = 0, i;
	return a;
	function a(t) {
		return e.enter("thematicBreak"), o(t);
	}
	function o(e) {
		return i = e, s(e);
	}
	function s(a) {
		return a === i ? (e.enter("thematicBreakSequence"), c(a)) : r >= 3 && (a === null || Q(a)) ? (e.exit("thematicBreak"), t(a)) : n(a);
	}
	function c(t) {
		return t === i ? (e.consume(t), r++, c) : (e.exit("thematicBreakSequence"), Gr(t) ? Xr(e, s, "whitespace")(t) : s(t));
	}
}
// node_modules/micromark-core-commonmark/lib/list.js
var ja = {
	continuation: { tokenize: Fa },
	exit: La,
	name: "list",
	tokenize: Pa
}, Ma = {
	partial: !0,
	tokenize: Ra
}, Na = {
	partial: !0,
	tokenize: Ia
};
function Pa(e, t, n) {
	let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
	return s;
	function s(t) {
		let i = r.containerState.type || (t === 42 || t === 43 || t === 45 ? "listUnordered" : "listOrdered");
		if (i === "listUnordered" ? !r.containerState.marker || t === r.containerState.marker : Vr(t)) {
			if (r.containerState.type || (r.containerState.type = i, e.enter(i, { _container: !0 })), i === "listUnordered") return e.enter("listItemPrefix"), t === 42 || t === 45 ? e.check(ka, n, l)(t) : l(t);
			if (!r.interrupt || t === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), c(t);
		}
		return n(t);
	}
	function c(t) {
		return Vr(t) && ++o < 10 ? (e.consume(t), c) : (!r.interrupt || o < 2) && (r.containerState.marker ? t === r.containerState.marker : t === 41 || t === 46) ? (e.exit("listItemValue"), l(t)) : n(t);
	}
	function l(t) {
		return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || t, e.check(mi, r.interrupt ? n : u, e.attempt(Ma, f, d));
	}
	function u(e) {
		return r.containerState.initialBlankLine = !0, a++, f(e);
	}
	function d(t) {
		return Gr(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), f) : n(t);
	}
	function f(n) {
		return r.containerState.size = a + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n);
	}
}
function Fa(e, t, n) {
	let r = this;
	return r.containerState._closeFlow = void 0, e.check(mi, i, a);
	function i(n) {
		return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, Xr(e, t, "listItemIndent", r.containerState.size + 1)(n);
	}
	function a(n) {
		return r.containerState.furtherBlankLines || !Gr(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, o(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(Na, t, o)(n));
	}
	function o(i) {
		return r.containerState._closeFlow = !0, r.interrupt = void 0, Xr(e, e.attempt(ja, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i);
	}
}
function Ia(e, t, n) {
	let r = this;
	return Xr(e, i, "listItemIndent", r.containerState.size + 1);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "listItemIndent" && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e);
	}
}
function La(e) {
	e.exit(this.containerState.type);
}
function Ra(e, t, n) {
	let r = this;
	return Xr(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return !Gr(e) && i && i[1].type === "listItemPrefixWhitespace" ? t(e) : n(e);
	}
}
// node_modules/micromark-core-commonmark/lib/setext-underline.js
var za = {
	name: "setextUnderline",
	resolveTo: Ba,
	tokenize: Va
};
function Ba(e, t) {
	let n = new ei(), r = e.length, i, a, o;
	for (; r--;) if (e[r][0] === "enter") {
		if (e[r][1].type === "content") {
			i = r;
			break;
		}
		e[r][1].type === "paragraph" && (a = r);
	} else e[r][1].type === "content" && n.add(r, 1, []), !o && e[r][1].type === "definition" && (o = r);
	let s = {
		type: "setextHeading",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	};
	return e[a][1].type = "setextHeadingText", o ? (n.add(a, 0, [[
		"enter",
		s,
		t
	]]), n.add(o + 1, 0, [[
		"exit",
		e[i][1],
		t
	]]), e[i][1].end = { ...e[o][1].end }) : e[i][1] = s, n.add(e.length, 0, [[
		"exit",
		s,
		t
	]]), n.consume(e), e;
}
function Va(e, t, n) {
	let r = this, i;
	return a;
	function a(t) {
		let a = r.events.length, s;
		for (; a--;) if (r.events[a][1].type !== "lineEnding" && r.events[a][1].type !== "linePrefix" && r.events[a][1].type !== "content") {
			s = r.events[a][1].type === "paragraph";
			break;
		}
		return !r.parser.lazy[r.now().line] && (r.interrupt || s) ? (e.enter("setextHeadingLine"), i = t, o(t)) : n(t);
	}
	function o(t) {
		return e.enter("setextHeadingLineSequence"), s(t);
	}
	function s(t) {
		return t === i ? (e.consume(t), s) : (e.exit("setextHeadingLineSequence"), Gr(t) ? Xr(e, c, "lineSuffix")(t) : c(t));
	}
	function c(r) {
		return r === null || Q(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r);
	}
}
// node_modules/micromark/lib/initialize/flow.js
var Ha = { tokenize: Ua };
function Ua(e) {
	let t = this, n = e.attempt(mi, r, e.attempt(this.parser.constructs.flowInitial, i, Xr(e, e.attempt(this.parser.constructs.flow, i, e.attempt(Bi, i)), "linePrefix")));
	return n;
	function r(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEndingBlank"), e.consume(r), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
	}
	function i(r) {
		if (r === null) e.consume(r);
		else return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), t.currentConstruct = void 0, n;
	}
}
// node_modules/micromark/lib/initialize/text.js
var Wa = { resolveAll: Ja() }, Ga = qa("string"), Ka = qa("text");
function qa(e) {
	return {
		resolveAll: Ja(e === "text" ? Ya : void 0),
		tokenize: t
	};
	function t(t) {
		let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o);
		return a;
		function a(e) {
			return c(e) ? i(e) : o(e);
		}
		function o(e) {
			if (e === null) t.consume(e);
			else return t.enter("data"), t.consume(e), s;
		}
		function s(e) {
			return c(e) ? (t.exit("data"), i(e)) : (t.consume(e), s);
		}
		function c(e) {
			if (e === null) return !0;
			let t = r[e], i = -1;
			if (t) for (; ++i < t.length;) {
				let e = t[i];
				if (!e.previous || e.previous.call(n, n.previous)) return !0;
			}
			return !1;
		}
	}
}
function Ja(e) {
	return t;
	function t(t, n) {
		let r = -1, i;
		for (; ++r <= t.length;) i === void 0 ? t[r] && t[r][1].type === "data" && (i = r, r++) : t[r] && t[r][1].type === "data" || (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0);
		return e ? e(t, n) : t;
	}
}
function Ya(e, t) {
	let n = new ei(), r = 0;
	for (; ++r <= e.length;) if ((r === e.length || e[r][1].type === "lineEnding") && e[r - 1][1].type === "data") {
		let i = e[r - 1][1], a = t.sliceStream(i), o = a.length, s = -1, c = 0, l;
		for (; o--;) {
			let e = a[o];
			if (typeof e == "string") {
				for (s = e.length; e.charCodeAt(s - 1) === 32;) c++, s--;
				if (s) break;
				s = -1;
			} else if (e === -2) l = !0, c++;
			else if (e !== -1) {
				o++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && r === e.length && (c = 0), c) {
			let a = {
				type: r === e.length || l || c < 2 ? "lineSuffix" : "hardBreakTrailing",
				start: {
					_bufferIndex: o ? s : i.start._bufferIndex + s,
					_index: i.start._index + o,
					line: i.end.line,
					column: i.end.column - c,
					offset: i.end.offset - c
				},
				end: { ...i.end }
			};
			i.end = { ...a.start }, i.start.offset === i.end.offset ? Object.assign(i, a) : n.add(r, 0, [[
				"enter",
				a,
				t
			], [
				"exit",
				a,
				t
			]]);
		}
		r++;
	}
	return n.consume(e), e;
}
// node_modules/micromark/lib/constructs.js
var Xa = /* @__PURE__ */ Te({
	attentionMarkers: () => io,
	contentInitial: () => Qa,
	disable: () => ao,
	document: () => Za,
	flow: () => eo,
	flowInitial: () => $a,
	insideSpan: () => ro,
	string: () => to,
	text: () => no
}), Za = {
	42: ja,
	43: ja,
	45: ja,
	48: ja,
	49: ja,
	50: ja,
	51: ja,
	52: ja,
	53: ja,
	54: ja,
	55: ja,
	56: ja,
	57: ja,
	62: gi
}, Qa = { 91: Yi }, $a = {
	[-2]: Oi,
	[-1]: Oi,
	32: Oi
}, eo = {
	35: ta,
	42: ka,
	45: [za, ka],
	60: oa,
	61: za,
	95: ka,
	96: Ei,
	126: Ei
}, to = {
	38: Si,
	92: bi
}, no = {
	[-5]: Da,
	[-4]: Da,
	[-3]: Da,
	33: Ca,
	38: Si,
	42: ci,
	60: [fi, da],
	91: Ta,
	92: [$i, bi],
	93: pa,
	95: ci,
	96: Mi
}, ro = { null: [ci, Wa] }, io = { null: [42, 95] }, ao = { null: [] };
// node_modules/micromark/lib/create-tokenizer.js
function oo(e, t, n) {
	let r = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	}, i = {}, a = [], o = [], s = [], c = {
		attempt: C(x),
		check: C(S),
		consume: v,
		enter: y,
		exit: b,
		interrupt: C(S, { interrupt: !0 })
	}, l = {
		code: null,
		containerState: {},
		defineSkip: h,
		events: [],
		now: m,
		parser: e,
		previous: null,
		sliceSerialize: f,
		sliceStream: p,
		write: d
	}, u = t.tokenize.call(l, c);
	return t.resolveAll && a.push(t), l;
	function d(e) {
		return o = Ar(o, e), g(), o[o.length - 1] === null ? (w(t, 0), l.events = si(a, l.events, l), l.events) : [];
	}
	function f(e, t) {
		return co(p(e), t);
	}
	function p(e) {
		return so(o, e);
	}
	function m() {
		let { _bufferIndex: e, _index: t, line: n, column: i, offset: a } = r;
		return {
			_bufferIndex: e,
			_index: t,
			line: n,
			column: i,
			offset: a
		};
	}
	function h(e) {
		i[e.line] = e.column, E();
	}
	function g() {
		for (; r._index < o.length;) {
			let e = o[r._index];
			if (typeof e == "string") {
				let t = r._index;
				for (r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === t && r._bufferIndex < e.length;) _(e.charCodeAt(r._bufferIndex));
			} else _(e);
		}
	}
	function _(e) {
		u = u(e);
	}
	function v(e) {
		Q(e) ? (r.line++, r.column = 1, r.offset += e === -3 ? 2 : 1, E()) : e !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === o[r._index].length && (r._bufferIndex = -1, r._index++)), l.previous = e;
	}
	function y(e, t) {
		let n = t || {};
		return n.type = e, n.start = m(), l.events.push([
			"enter",
			n,
			l
		]), s.push(n), n;
	}
	function b(e) {
		let t = s.pop();
		return t.end = m(), l.events.push([
			"exit",
			t,
			l
		]), t;
	}
	function x(e, t) {
		w(e, t.from);
	}
	function S(e, t) {
		t.restore();
	}
	function C(e, t) {
		return n;
		function n(n, r, i) {
			let a, o, s, u;
			return Array.isArray(n) ? f(n) : "tokenize" in n ? f([n]) : d(n);
			function d(e) {
				return t;
				function t(t) {
					let n = t !== null && e[t], r = t !== null && e.null;
					return f([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t);
				}
			}
			function f(e) {
				return a = e, o = 0, e.length === 0 ? i : p(e[o]);
			}
			function p(e) {
				return n;
				function n(n) {
					return u = T(), s = e, e.partial || (l.currentConstruct = e), e.name && l.parser.constructs.disable.null.includes(e.name) ? h(n) : e.tokenize.call(t ? Object.assign(Object.create(l), t) : l, c, m, h)(n);
				}
			}
			function m(t) {
				return e(s, u), r;
			}
			function h(e) {
				return u.restore(), ++o < a.length ? p(a[o]) : i;
			}
		}
	}
	function w(e, t) {
		e.resolveAll && !a.includes(e) && a.push(e), e.resolve && kr(l.events, t, l.events.length - t, e.resolve(l.events.slice(t), l)), e.resolveTo && (l.events = e.resolveTo(l.events, l));
	}
	function T() {
		let e = m(), t = l.previous, n = l.currentConstruct, i = l.events.length, a = Array.from(s);
		return {
			from: i,
			restore: o
		};
		function o() {
			r = e, l.previous = t, l.currentConstruct = n, l.events.length = i, s = a, E();
		}
	}
	function E() {
		r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
	}
}
function so(e, t) {
	let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o;
	if (n === i) o = [e[n].slice(r, a)];
	else {
		if (o = e.slice(n, i), r > -1) {
			let e = o[0];
			typeof e == "string" ? o[0] = e.slice(r) : o.shift();
		}
		a > 0 && o.push(e[i].slice(0, a));
	}
	return o;
}
function co(e, t) {
	let n = -1, r = [], i;
	for (; ++n < e.length;) {
		let a = e[n], o;
		if (typeof a == "string") o = a;
		else switch (a) {
			case -5:
				o = "\r";
				break;
			case -4:
				o = "\n";
				break;
			case -3:
				o = "\r\n";
				break;
			case -2:
				o = t ? " " : "	";
				break;
			case -1:
				if (!t && i) continue;
				o = " ";
				break;
			default: o = String.fromCharCode(a);
		}
		i = a === -2, r.push(o);
	}
	return r.join("");
}
// node_modules/micromark/lib/parse.js
function lo(e) {
	let t = {
		constructs: Mr([Xa, ...(e || {}).extensions || []]),
		content: n(Qr),
		defined: [],
		document: n(ni),
		flow: n(Ha),
		lazy: {},
		string: n(Ga),
		text: n(Ka)
	};
	return t;
	function n(e) {
		return n;
		function n(n) {
			return oo(t, e, n);
		}
	}
}
// node_modules/micromark/lib/postprocess.js
function uo(e) {
	for (; !Ri(e););
	return e;
}
// node_modules/micromark/lib/preprocess.js
var fo = /[\0\t\n\r]/g;
function po() {
	let e = 1, t = "", n = !0, r;
	return i;
	function i(i, a, o) {
		i = t + (typeof i == "string" ? i.toString() : new TextDecoder(a || void 0).decode(i));
		let s = [], c = 0;
		for (t = "", n &&= (i.charCodeAt(0) === 65279 && c++, void 0); c < i.length;) {
			fo.lastIndex = c;
			let n = fo.exec(i), a = n && n.index !== void 0 ? n.index : i.length, o = i.charCodeAt(a);
			if (!n) {
				t = i.slice(c);
				break;
			}
			if (o === 10 && c === a && r) s.push(-3), r = void 0;
			else switch (r &&= (s.push(-5), void 0), c < a && (s.push(i.slice(c, a)), e += a - c), o) {
				case 0:
					s.push(65533), e++;
					break;
				case 9: {
					let t = Math.ceil(e / 4) * 4;
					for (s.push(-2); e++ < t;) s.push(-1);
					break;
				}
				case 10:
					s.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			c = a + 1;
		}
		return o && (r && s.push(-5), t && s.push(t), s.push(null)), s;
	}
}
// node_modules/micromark-util-decode-string/index.js
var mo = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function ho(e) {
	return e.replace(mo, go);
}
function go(e, t, n) {
	if (t) return t;
	if (n.charCodeAt(0) === 35) {
		let e = n.charCodeAt(1), t = e === 120 || e === 88;
		return Fr(n.slice(t ? 2 : 1), t ? 16 : 10);
	}
	return Or(n) || e;
}
// node_modules/mdast-util-from-markdown/lib/index.js
var _o = {}.hasOwnProperty;
function vo(e, t, n) {
	return t && typeof t == "object" && (n = t, t = void 0), yo(n)(uo(lo(n).document().write(po()(e, t, !0))));
}
function yo(e) {
	let t = {
		afterExit: [],
		beforeEnter: [],
		transforms: [],
		canContainEols: [
			"emphasis",
			"fragment",
			"heading",
			"paragraph",
			"strong"
		],
		enter: {
			autolink: o(de),
			autolinkProtocol: E,
			autolinkEmail: E,
			atxHeading: o(se),
			blockQuote: o(ne),
			characterEscape: E,
			characterReference: E,
			codeFenced: o(re),
			codeFencedFenceInfo: s,
			codeFencedFenceMeta: s,
			codeIndented: o(re, s),
			codeText: o(ie, s),
			codeTextData: E,
			data: E,
			codeFlowValue: E,
			definition: o(ae),
			definitionDestinationString: s,
			definitionLabelString: s,
			definitionTitleString: s,
			emphasis: o(oe),
			hardBreakEscape: o(ce),
			hardBreakTrailing: o(ce),
			htmlFlow: o(le, s),
			htmlFlowData: E,
			htmlText: o(le, s),
			htmlTextData: E,
			image: o(ue),
			label: s,
			link: o(de),
			listItem: o(pe),
			listItemValue: p,
			listOrdered: o(fe, f),
			listUnordered: o(fe),
			paragraph: o(me),
			reference: z,
			referenceString: s,
			resourceDestinationString: s,
			resourceTitleString: s,
			setextHeading: o(se),
			strong: o(he),
			thematicBreak: o(_e)
		},
		exit: {
			atxHeading: l(),
			atxHeadingSequence: S,
			autolink: l(),
			autolinkEmail: W,
			autolinkProtocol: te,
			blockQuote: l(),
			characterEscapeValue: D,
			characterReferenceMarkerHexadecimal: V,
			characterReferenceMarkerNumeric: V,
			characterReferenceValue: H,
			characterReference: U,
			codeFenced: l(_),
			codeFencedFence: g,
			codeFencedFenceInfo: m,
			codeFencedFenceMeta: h,
			codeFlowValue: D,
			codeIndented: l(v),
			codeText: l(M),
			codeTextData: D,
			data: D,
			definition: l(),
			definitionDestinationString: x,
			definitionLabelString: y,
			definitionTitleString: b,
			emphasis: l(),
			hardBreakEscape: l(k),
			hardBreakTrailing: l(k),
			htmlFlow: l(A),
			htmlFlowData: D,
			htmlText: l(j),
			htmlTextData: D,
			image: l(P),
			label: I,
			labelText: F,
			lineEnding: O,
			link: l(N),
			listItem: l(),
			listOrdered: l(),
			listUnordered: l(),
			paragraph: l(),
			referenceString: B,
			resourceDestinationString: L,
			resourceTitleString: R,
			resource: ee,
			setextHeading: l(T),
			setextHeadingLineSequence: w,
			setextHeadingText: C,
			strong: l(),
			thematicBreak: l()
		}
	};
	xo(t, (e || {}).mdastExtensions || []);
	let n = {};
	return r;
	function r(e) {
		let r = {
			type: "root",
			children: [],
			position: void 0
		}, o = {
			stack: [r],
			tokenStack: [],
			config: t,
			enter: c,
			exit: u,
			buffer: s,
			resume: d,
			data: n
		}, l = [], f = [], p = -1;
		for (; ++p < e.length;) f.push(e[p]), (e[p][1].type === "listOrdered" || e[p][1].type === "listUnordered") && (e[p][0] === "enter" ? l.push(f.length - 1) : a(f, l.pop()));
		for (e = f, p = -1; ++p < e.length;) {
			let n = t[e[p][0]];
			e[p][0] === "enter" && t.beforeEnter.length > 0 && i(t.beforeEnter, {
				...o,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]), _o.call(n, e[p][1].type) && n[e[p][1].type].call({
				...o,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]), e[p][0] === "exit" && t.afterExit.length > 0 && i(t.afterExit, {
				...o,
				sliceSerialize: e[p][2].sliceSerialize
			}, e[p][1]);
		}
		if (o.tokenStack.length > 0) {
			let e = o.tokenStack[o.tokenStack.length - 1];
			(e[1] || Co).call(o, void 0, e[0]);
		}
		for (r.position = {
			start: bo(e.length > 0 ? e[0][1].start : {
				line: 1,
				column: 1,
				offset: 0
			}),
			end: bo(e.length > 0 ? e[e.length - 2][1].end : {
				line: 1,
				column: 1,
				offset: 0
			})
		}, p = -1; ++p < t.transforms.length;) r = t.transforms[p](r) || r;
		return r;
	}
	function i(e, t, n) {
		let r = -1;
		for (; ++r < e.length;) e[r].call(t, n);
	}
	function a(e, t) {
		let n = e.length - 1, r = t - 1, i = -1, a = !1, o, s, c, l, u = [];
		for (; ++r <= n;) {
			let t = e[r];
			switch (t[1].type) {
				case "listUnordered":
				case "listOrdered":
				case "blockQuote":
					t[0] === "enter" ? i++ : i--, l = void 0;
					break;
				case "lineEndingBlank":
					t[0] === "enter" && (o && !l && !i && !c && (c = r), l = void 0);
					break;
				case "linePrefix":
				case "listItemValue":
				case "listItemMarker":
				case "listItemPrefix":
				case "listItemPrefixWhitespace": break;
				default: l = void 0;
			}
			if (!i && t[0] === "enter" && t[1].type === "listItemPrefix" || i === -1 && t[0] === "exit" && (t[1].type === "listUnordered" || t[1].type === "listOrdered")) {
				if (o) {
					let n = r;
					for (s = void 0; n--;) {
						let t = e[n];
						if (t[1].type === "lineEnding" || t[1].type === "lineEndingBlank") {
							if (t[0] === "exit") continue;
							s && (e[s][1].type = "lineEndingBlank", a = !0), t[1].type = "lineEnding", s = n;
						} else if (t[1].type !== "linePrefix" && t[1].type !== "blockQuotePrefix" && t[1].type !== "blockQuotePrefixWhitespace" && t[1].type !== "blockQuoteMarker" && t[1].type !== "listItemIndent") break;
					}
					c && (!s || c < s) && (o._spread = !0), o.end = Object.assign({}, s ? e[s][1].start : t[1].end), u.push({
						at: s || r,
						event: [
							"exit",
							o,
							t[2]
						]
					});
				}
				if (t[1].type === "listItemPrefix") {
					let e = {
						type: "listItem",
						_spread: !1,
						start: Object.assign({}, t[1].start),
						end: void 0
					};
					o = e, u.push({
						at: r,
						event: [
							"enter",
							e,
							t[2]
						]
					}), c = void 0, l = !0;
				}
			}
		}
		let d = e.splice(t), f = 0;
		for (r = -1; ++r < d.length;) {
			for (; f < u.length && u[f].at === t + r;) e.push(u[f++].event);
			e.push(d[r]);
		}
		e[t][1]._spread = a;
	}
	function o(e, t) {
		return n;
		function n(n) {
			c.call(this, e(n), n), t && t.call(this, n);
		}
	}
	function s() {
		this.stack.push({
			type: "fragment",
			children: []
		});
	}
	function c(e, t, n) {
		this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n || void 0]), e.position = {
			start: bo(t.start),
			end: void 0
		};
	}
	function l(e) {
		return t;
		function t(t) {
			e && e.call(this, t), u.call(this, t);
		}
	}
	function u(e, t) {
		let n = this.stack.pop(), r = this.tokenStack.pop();
		if (!r) throw Error("Cannot close `" + e.type + "` (" + Bn({
			start: e.start,
			end: e.end
		}) + "): it’s not open");
		r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || Co).call(this, e, r[0])), n.position.end = bo(e.end);
	}
	function d() {
		return Cr(this.stack.pop());
	}
	function f() {
		this.data.expectingFirstListItemValue = !0;
	}
	function p(e) {
		if (this.data.expectingFirstListItemValue) {
			let t = this.stack[this.stack.length - 2];
			t.start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0;
		}
	}
	function m() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.lang = e;
	}
	function h() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.meta = e;
	}
	function g() {
		this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
	}
	function _() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
	}
	function v() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e.replace(/(\r?\n|\r)$/g, "");
	}
	function y(e) {
		let t = this.resume(), n = this.stack[this.stack.length - 1];
		n.label = t, n.identifier = Ir(this.sliceSerialize(e)).toLowerCase();
	}
	function b() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.title = e;
	}
	function x() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.url = e;
	}
	function S(e) {
		let t = this.stack[this.stack.length - 1];
		t.depth ||= this.sliceSerialize(e).length;
	}
	function C() {
		this.data.setextHeadingSlurpLineEnding = !0;
	}
	function w(e) {
		let t = this.stack[this.stack.length - 1];
		t.depth = this.sliceSerialize(e).codePointAt(0) === 61 ? 1 : 2;
	}
	function T() {
		this.data.setextHeadingSlurpLineEnding = void 0;
	}
	function E(e) {
		let t = this.stack[this.stack.length - 1].children, n = t[t.length - 1];
		n && n.type === "text" || (n = ge(), n.position = {
			start: bo(e.start),
			end: void 0
		}, t.push(n)), this.stack.push(n);
	}
	function D(e) {
		let t = this.stack.pop();
		t.value += this.sliceSerialize(e), t.position.end = bo(e.end);
	}
	function O(e) {
		let n = this.stack[this.stack.length - 1];
		if (this.data.atHardBreak) {
			let t = n.children[n.children.length - 1];
			t.position.end = bo(e.end), this.data.atHardBreak = void 0;
		} else !this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(n.type) && (E.call(this, e), D.call(this, e));
	}
	function k() {
		this.data.atHardBreak = !0;
	}
	function A() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function j() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function M() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function N() {
		let e = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			let t = this.data.referenceType || "shortcut";
			e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
		} else delete e.identifier, delete e.label;
		this.data.referenceType = void 0;
	}
	function P() {
		let e = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			let t = this.data.referenceType || "shortcut";
			e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
		} else delete e.identifier, delete e.label;
		this.data.referenceType = void 0;
	}
	function F(e) {
		let t = this.sliceSerialize(e), n = this.stack[this.stack.length - 2];
		n.label = ho(t), n.identifier = Ir(t).toLowerCase();
	}
	function I() {
		let e = this.stack[this.stack.length - 1], t = this.resume(), n = this.stack[this.stack.length - 1];
		this.data.inReference = !0, n.type === "link" ? n.children = e.children : n.alt = t;
	}
	function L() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.url = e;
	}
	function R() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.title = e;
	}
	function ee() {
		this.data.inReference = void 0;
	}
	function z() {
		this.data.referenceType = "collapsed";
	}
	function B(e) {
		let t = this.resume(), n = this.stack[this.stack.length - 1];
		n.label = t, n.identifier = Ir(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = "full";
	}
	function V(e) {
		this.data.characterReferenceType = e.type;
	}
	function H(e) {
		let t = this.sliceSerialize(e), n = this.data.characterReferenceType, r;
		n ? (r = Fr(t, n === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : r = Or(t);
		let i = this.stack[this.stack.length - 1];
		i.value += r;
	}
	function U(e) {
		let t = this.stack.pop();
		t.position.end = bo(e.end);
	}
	function te(e) {
		D.call(this, e);
		let t = this.stack[this.stack.length - 1];
		t.url = this.sliceSerialize(e);
	}
	function W(e) {
		D.call(this, e);
		let t = this.stack[this.stack.length - 1];
		t.url = "mailto:" + this.sliceSerialize(e);
	}
	function ne() {
		return {
			type: "blockquote",
			children: [],
			position: void 0
		};
	}
	function re() {
		return {
			type: "code",
			lang: null,
			meta: null,
			value: "",
			position: void 0
		};
	}
	function ie() {
		return {
			type: "inlineCode",
			value: "",
			position: void 0
		};
	}
	function ae() {
		return {
			type: "definition",
			identifier: "",
			label: null,
			title: null,
			url: "",
			position: void 0
		};
	}
	function oe() {
		return {
			type: "emphasis",
			children: [],
			position: void 0
		};
	}
	function se() {
		return {
			type: "heading",
			depth: 0,
			children: [],
			position: void 0
		};
	}
	function ce() {
		return {
			type: "break",
			position: void 0
		};
	}
	function le() {
		return {
			type: "html",
			value: "",
			position: void 0
		};
	}
	function ue() {
		return {
			type: "image",
			title: null,
			url: "",
			alt: null,
			position: void 0
		};
	}
	function de() {
		return {
			type: "link",
			title: null,
			url: "",
			children: [],
			position: void 0
		};
	}
	function fe(e) {
		return {
			type: "list",
			ordered: e.type === "listOrdered",
			start: null,
			spread: e._spread,
			children: [],
			position: void 0
		};
	}
	function pe(e) {
		return {
			type: "listItem",
			spread: e._spread,
			checked: null,
			children: [],
			position: void 0
		};
	}
	function me() {
		return {
			type: "paragraph",
			children: [],
			position: void 0
		};
	}
	function he() {
		return {
			type: "strong",
			children: [],
			position: void 0
		};
	}
	function ge() {
		return {
			type: "text",
			value: "",
			position: void 0
		};
	}
	function _e() {
		return {
			type: "thematicBreak",
			position: void 0
		};
	}
}
function bo(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function xo(e, t) {
	let n = -1;
	for (; ++n < t.length;) {
		let r = t[n];
		Array.isArray(r) ? xo(e, r) : So(e, r);
	}
}
function So(e, t) {
	let n;
	for (n in t) if (_o.call(t, n)) switch (n) {
		case "canContainEols":
		case "transforms": {
			let r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "afterExit":
		case "beforeEnter": {
			let r = t[n];
			r && e[n].push(r);
			break;
		}
		case "enter":
		case "exit": {
			let r = t[n];
			r && Object.assign(e[n], r);
			break;
		}
	}
}
function Co(e, t) {
	throw Error(e ? "Cannot close `" + e.type + "` (" + Bn({
		start: e.start,
		end: e.end
	}) + "): a different token (`" + t.type + "`, " + Bn({
		start: t.start,
		end: t.end
	}) + ") is open" : "Cannot close document, a token (`" + t.type + "`, " + Bn({
		start: t.start,
		end: t.end
	}) + ") is still open");
}
// node_modules/remark-parse/lib/index.js
function wo(e) {
	let t = this;
	t.parser = n;
	function n(n) {
		return vo(n, {
			...t.data("settings"),
			...e,
			extensions: t.data("micromarkExtensions") || [],
			mdastExtensions: t.data("fromMarkdownExtensions") || []
		});
	}
}
// node_modules/mdast-util-to-hast/lib/handlers/blockquote.js
function To(e, t) {
	let n = {
		type: "element",
		tagName: "blockquote",
		properties: {},
		children: e.wrap(e.all(t), !0)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/break.js
function Eo(e, t) {
	let n = {
		type: "element",
		tagName: "br",
		properties: {},
		children: []
	};
	return e.patch(t, n), [e.applyData(t, n), {
		type: "text",
		value: "\n"
	}];
}
// node_modules/mdast-util-to-hast/lib/handlers/code.js
function Do(e, t) {
	let n = t.value ? t.value + "\n" : "", r = {}, i = t.lang ? t.lang.split(/\s+/) : [];
	i.length > 0 && (r.className = ["language-" + i[0]]);
	let a = {
		type: "element",
		tagName: "code",
		properties: r,
		children: [{
			type: "text",
			value: n
		}]
	};
	return t.meta && (a.data = { meta: t.meta }), e.patch(t, a), a = e.applyData(t, a), a = {
		type: "element",
		tagName: "pre",
		properties: {},
		children: [a]
	}, e.patch(t, a), a;
}
// node_modules/mdast-util-to-hast/lib/handlers/delete.js
function Oo(e, t) {
	let n = {
		type: "element",
		tagName: "del",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/emphasis.js
function ko(e, t) {
	let n = {
		type: "element",
		tagName: "em",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/footnote-reference.js
function Ao(e, t) {
	let n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", r = String(t.identifier).toUpperCase(), i = Yr(r.toLowerCase()), a = e.footnoteOrder.indexOf(r), o, s = e.footnoteCounts.get(r);
	s === void 0 ? (s = 0, e.footnoteOrder.push(r), o = e.footnoteOrder.length) : o = a + 1, s += 1, e.footnoteCounts.set(r, s);
	let c = {
		type: "element",
		tagName: "a",
		properties: {
			href: "#" + n + "fn-" + i,
			id: n + "fnref-" + i + (s > 1 ? "-" + s : ""),
			dataFootnoteRef: !0,
			ariaDescribedBy: ["footnote-label"]
		},
		children: [{
			type: "text",
			value: String(o)
		}]
	};
	e.patch(t, c);
	let l = {
		type: "element",
		tagName: "sup",
		properties: {},
		children: [c]
	};
	return e.patch(t, l), e.applyData(t, l);
}
// node_modules/mdast-util-to-hast/lib/handlers/heading.js
function jo(e, t) {
	let n = {
		type: "element",
		tagName: "h" + t.depth,
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/html.js
function Mo(e, t) {
	if (e.options.allowDangerousHtml) {
		let n = {
			type: "raw",
			value: t.value
		};
		return e.patch(t, n), e.applyData(t, n);
	}
}
// node_modules/mdast-util-to-hast/lib/revert.js
function No(e, t) {
	let n = t.referenceType, r = "]";
	if (n === "collapsed" ? r += "[]" : n === "full" && (r += "[" + (t.label || t.identifier) + "]"), t.type === "imageReference") return [{
		type: "text",
		value: "![" + t.alt + r
	}];
	let i = e.all(t), a = i[0];
	a && a.type === "text" ? a.value = "[" + a.value : i.unshift({
		type: "text",
		value: "["
	});
	let o = i[i.length - 1];
	return o && o.type === "text" ? o.value += r : i.push({
		type: "text",
		value: r
	}), i;
}
// node_modules/mdast-util-to-hast/lib/handlers/image-reference.js
function Po(e, t) {
	let n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
	if (!r) return No(e, t);
	let i = { src: Yr(r.url || "") };
	t.alt !== null && t.alt !== void 0 && (i.alt = t.alt), r.title !== null && r.title !== void 0 && (i.title = r.title);
	let a = {
		type: "element",
		tagName: "img",
		properties: i,
		children: []
	};
	return e.patch(t, a), e.applyData(t, a);
}
// node_modules/mdast-util-to-hast/lib/handlers/image.js
function Fo(e, t) {
	let n = { src: Yr(t.url) };
	t.alt !== null && t.alt !== void 0 && (n.alt = t.alt), t.title !== null && t.title !== void 0 && (n.title = t.title);
	let r = {
		type: "element",
		tagName: "img",
		properties: n,
		children: []
	};
	return e.patch(t, r), e.applyData(t, r);
}
// node_modules/mdast-util-to-hast/lib/handlers/inline-code.js
function Io(e, t) {
	let n = {
		type: "text",
		value: t.value.replace(/\r?\n|\r/g, " ")
	};
	e.patch(t, n);
	let r = {
		type: "element",
		tagName: "code",
		properties: {},
		children: [n]
	};
	return e.patch(t, r), e.applyData(t, r);
}
// node_modules/mdast-util-to-hast/lib/handlers/link-reference.js
function Lo(e, t) {
	let n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
	if (!r) return No(e, t);
	let i = { href: Yr(r.url || "") };
	r.title !== null && r.title !== void 0 && (i.title = r.title);
	let a = {
		type: "element",
		tagName: "a",
		properties: i,
		children: e.all(t)
	};
	return e.patch(t, a), e.applyData(t, a);
}
// node_modules/mdast-util-to-hast/lib/handlers/link.js
function Ro(e, t) {
	let n = { href: Yr(t.url) };
	t.title !== null && t.title !== void 0 && (n.title = t.title);
	let r = {
		type: "element",
		tagName: "a",
		properties: n,
		children: e.all(t)
	};
	return e.patch(t, r), e.applyData(t, r);
}
// node_modules/mdast-util-to-hast/lib/handlers/list-item.js
function zo(e, t, n) {
	let r = e.all(t), i = n ? Bo(n) : Vo(t), a = {}, o = [];
	if (typeof t.checked == "boolean") {
		let e = r[0], n;
		e && e.type === "element" && e.tagName === "p" ? n = e : (n = {
			type: "element",
			tagName: "p",
			properties: {},
			children: []
		}, r.unshift(n)), n.children.length > 0 && n.children.unshift({
			type: "text",
			value: " "
		}), n.children.unshift({
			type: "element",
			tagName: "input",
			properties: {
				type: "checkbox",
				checked: t.checked,
				disabled: !0
			},
			children: []
		}), a.className = ["task-list-item"];
	}
	let s = -1;
	for (; ++s < r.length;) {
		let e = r[s];
		(i || s !== 0 || e.type !== "element" || e.tagName !== "p") && o.push({
			type: "text",
			value: "\n"
		}), e.type === "element" && e.tagName === "p" && !i ? o.push(...e.children) : o.push(e);
	}
	let c = r[r.length - 1];
	c && (i || c.type !== "element" || c.tagName !== "p") && o.push({
		type: "text",
		value: "\n"
	});
	let l = {
		type: "element",
		tagName: "li",
		properties: a,
		children: o
	};
	return e.patch(t, l), e.applyData(t, l);
}
function Bo(e) {
	let t = !1;
	if (e.type === "list") {
		t = e.spread || !1;
		let { children: n } = e, r = -1;
		for (; !t && ++r < n.length;) t = Vo(n[r]);
	}
	return t;
}
function Vo(e) {
	let { spread: t } = e;
	return t ?? e.children.length > 1;
}
// node_modules/mdast-util-to-hast/lib/handlers/list.js
function Ho(e, t) {
	let n = {}, r = e.all(t), i = -1;
	for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++i < r.length;) {
		let e = r[i];
		if (e.type === "element" && e.tagName === "li" && e.properties && Array.isArray(e.properties.className) && e.properties.className.includes("task-list-item")) {
			n.className = ["contains-task-list"];
			break;
		}
	}
	let a = {
		type: "element",
		tagName: t.ordered ? "ol" : "ul",
		properties: n,
		children: e.wrap(r, !0)
	};
	return e.patch(t, a), e.applyData(t, a);
}
// node_modules/mdast-util-to-hast/lib/handlers/paragraph.js
function Uo(e, t) {
	let n = {
		type: "element",
		tagName: "p",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/root.js
function Wo(e, t) {
	let n = {
		type: "root",
		children: e.wrap(e.all(t))
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/strong.js
function Go(e, t) {
	let n = {
		type: "element",
		tagName: "strong",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/table.js
function Ko(e, t) {
	let n = e.all(t), r = n.shift(), i = [];
	if (r) {
		let n = {
			type: "element",
			tagName: "thead",
			properties: {},
			children: e.wrap([r], !0)
		};
		e.patch(t.children[0], n), i.push(n);
	}
	if (n.length > 0) {
		let r = {
			type: "element",
			tagName: "tbody",
			properties: {},
			children: e.wrap(n, !0)
		}, a = Ln(t.children[1]), o = In(t.children[t.children.length - 1]);
		a && o && (r.position = {
			start: a,
			end: o
		}), i.push(r);
	}
	let a = {
		type: "element",
		tagName: "table",
		properties: {},
		children: e.wrap(i, !0)
	};
	return e.patch(t, a), e.applyData(t, a);
}
// node_modules/mdast-util-to-hast/lib/handlers/table-row.js
function qo(e, t, n) {
	let r = n ? n.children : void 0, i = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td", a = n && n.type === "table" ? n.align : void 0, o = a ? a.length : t.children.length, s = -1, c = [];
	for (; ++s < o;) {
		let n = t.children[s], r = {}, o = a ? a[s] : void 0;
		o && (r.align = o);
		let l = {
			type: "element",
			tagName: i,
			properties: r,
			children: []
		};
		n && (l.children = e.all(n), e.patch(n, l), l = e.applyData(n, l)), c.push(l);
	}
	let l = {
		type: "element",
		tagName: "tr",
		properties: {},
		children: e.wrap(c, !0)
	};
	return e.patch(t, l), e.applyData(t, l);
}
// node_modules/mdast-util-to-hast/lib/handlers/table-cell.js
function Jo(e, t) {
	let n = {
		type: "element",
		tagName: "td",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/trim-lines/index.js
var Yo = 9, Xo = 32;
function Zo(e) {
	let t = String(e), n = /\r?\n|\r/g, r = n.exec(t), i = 0, a = [];
	for (; r;) a.push(Qo(t.slice(i, r.index), i > 0, !0), r[0]), i = r.index + r[0].length, r = n.exec(t);
	return a.push(Qo(t.slice(i), i > 0, !1)), a.join("");
}
function Qo(e, t, n) {
	let r = 0, i = e.length;
	if (t) {
		let t = e.codePointAt(r);
		for (; t === Yo || t === Xo;) r++, t = e.codePointAt(r);
	}
	if (n) {
		let t = e.codePointAt(i - 1);
		for (; t === Yo || t === Xo;) i--, t = e.codePointAt(i - 1);
	}
	return i > r ? e.slice(r, i) : "";
}
// node_modules/mdast-util-to-hast/lib/handlers/text.js
function $o(e, t) {
	let n = {
		type: "text",
		value: Zo(String(t.value))
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/thematic-break.js
function es(e, t) {
	let n = {
		type: "element",
		tagName: "hr",
		properties: {},
		children: []
	};
	return e.patch(t, n), e.applyData(t, n);
}
// node_modules/mdast-util-to-hast/lib/handlers/index.js
var ts = {
	blockquote: To,
	break: Eo,
	code: Do,
	delete: Oo,
	emphasis: ko,
	footnoteReference: Ao,
	heading: jo,
	html: Mo,
	imageReference: Po,
	image: Fo,
	inlineCode: Io,
	linkReference: Lo,
	link: Ro,
	listItem: zo,
	list: Ho,
	paragraph: Uo,
	root: Wo,
	strong: Go,
	table: Ko,
	tableCell: Jo,
	tableRow: qo,
	text: $o,
	thematicBreak: es,
	toml: ns,
	yaml: ns,
	definition: ns,
	footnoteDefinition: ns
};
function ns() {}
// node_modules/@ungap/structured-clone/esm/deserialize.js
var { defineProperty: rs } = Object, is = typeof self == "object" ? self : globalThis, as = (e, t) => {
	switch (e) {
		case "Function":
		case "SharedWorker":
		case "Worker":
		case "eval":
		case "setInterval":
		case "setTimeout": throw TypeError("unable to deserialize " + e);
	}
	return new is[e](t);
}, os = (e, t) => {
	let n = (t, n) => (e.set(n, t), t), r = (i) => {
		if (e.has(i)) return e.get(i);
		let [a, o] = t[i];
		switch (a) {
			case 0:
			case -1: return n(o, i);
			case 1: {
				let e = n([], i);
				for (let t of o) e.push(r(t));
				return e;
			}
			case 2: {
				let e = n({}, i);
				for (let [t, n] of o) {
					let i = r(t), a = r(n);
					i === "__proto__" ? rs(e, i, {
						value: a,
						configurable: !0,
						enumerable: !0,
						writable: !0
					}) : e[i] = a;
				}
				return e;
			}
			case 3: return n(new Date(o), i);
			case 4: {
				let { source: e, flags: t } = o;
				return n(new RegExp(e, t), i);
			}
			case 5: {
				let e = n(/* @__PURE__ */ new Map(), i);
				for (let [t, n] of o) e.set(r(t), r(n));
				return e;
			}
			case 6: {
				let e = n(/* @__PURE__ */ new Set(), i);
				for (let t of o) e.add(r(t));
				return e;
			}
			case 7: {
				let { name: e, message: t } = o;
				return n(typeof is[e] == "function" ? as(e, t) : Error(t), i);
			}
			case 8: return n(BigInt(o), i);
			case "BigInt": return n(Object(BigInt(o)), i);
			case "ArrayBuffer": return n(new Uint8Array(o).buffer, o);
			case "DataView": {
				let { buffer: e } = new Uint8Array(o);
				return n(new DataView(e), o);
			}
			case "-0": return -0;
		}
		return n(as(a, o), i);
	};
	return r;
}, ss = (e) => os(/* @__PURE__ */ new Map(), e)(0), cs = "", { toString: ls } = {}, { keys: us, is: ds } = Object, fs = (e) => {
	let t = typeof e;
	if (t !== "object" || !e) return [0, t];
	let n = ls.call(e).slice(8, -1);
	switch (n) {
		case "Array": return [1, cs];
		case "Object": return [2, cs];
		case "Date": return [3, cs];
		case "RegExp": return [4, cs];
		case "Map": return [5, cs];
		case "Set": return [6, cs];
		case "DataView": return [1, n];
	}
	return n.includes("Array") ? [1, n] : e instanceof Error ? [7, e.name || "Error"] : [2, n];
}, ps = ([e, t]) => e === 0 && (t === "function" || t === "symbol"), ms = (e, t, n, r) => {
	let i = (e, t) => {
		let i = r.push(e) - 1;
		return n.set(t, i), i;
	}, a = (o) => {
		if (n.has(o)) return n.get(o);
		let [s, c] = fs(o);
		switch (s) {
			case 0: {
				let t = o;
				switch (c) {
					case "bigint":
						s = 8, t = o.toString();
						break;
					case "number":
						if (!o && ds(o, -0)) return r.push(["-0"]) - 1;
						break;
					case "function":
					case "symbol":
						if (e) throw TypeError("unable to serialize " + c);
						t = null;
						break;
					case "undefined": return i([-1], o);
				}
				return i([s, t], o);
			}
			case 1: {
				if (c) {
					let e = o;
					return c === "DataView" ? e = new Uint8Array(o.buffer) : c === "ArrayBuffer" && (e = new Uint8Array(o)), i([c, [...e]], o);
				}
				let e = [], t = i([s, e], o);
				for (let t of o) e.push(a(t));
				return t;
			}
			case 2: {
				if (c) switch (c) {
					case "BigInt": return i([c, o.toString()], o);
					case "Boolean":
					case "Number":
					case "String": return i([c, o.valueOf()], o);
				}
				if (t && "toJSON" in o) return a(o.toJSON());
				let n = [], r = i([s, n], o);
				for (let t of us(o)) (e || !ps(fs(o[t]))) && n.push([a(t), a(o[t])]);
				return r;
			}
			case 3: return i([s, isNaN(o.getTime()) ? cs : o.toISOString()], o);
			case 4: {
				let { source: e, flags: t } = o;
				return i([s, {
					source: e,
					flags: t
				}], o);
			}
			case 5: {
				let t = [], n = i([s, t], o);
				for (let [n, r] of o) (e || !(ps(fs(n)) || ps(fs(r)))) && t.push([a(n), a(r)]);
				return n;
			}
			case 6: {
				let t = [], n = i([s, t], o);
				for (let n of o) (e || !ps(fs(n))) && t.push(a(n));
				return n;
			}
		}
		let { message: l } = o;
		return i([s, {
			name: c,
			message: l
		}], o);
	};
	return a;
}, hs = (e, { json: t, lossy: n } = {}) => {
	let r = [];
	return ms(!(t || n), !!t, /* @__PURE__ */ new Map(), r)(e), r;
}, gs = typeof structuredClone == "function" ? 
/* c8 ignore start */
(e, t) => t && ("json" in t || "lossy" in t) ? ss(hs(e, t)) : structuredClone(e) : (e, t) => ss(hs(e, t));
// node_modules/mdast-util-to-hast/lib/footer.js
function _s(e, t) {
	let n = [{
		type: "text",
		value: "↩"
	}];
	return t > 1 && n.push({
		type: "element",
		tagName: "sup",
		properties: {},
		children: [{
			type: "text",
			value: String(t)
		}]
	}), n;
}
function vs(e, t) {
	return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function ys(e) {
	let t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", n = e.options.footnoteBackContent || _s, r = e.options.footnoteBackLabel || vs, i = e.options.footnoteLabel || "Footnotes", a = e.options.footnoteLabelTagName || "h2", o = e.options.footnoteLabelProperties || { className: ["sr-only"] }, s = [], c = [], l = -1;
	for (; ++l < e.footnoteOrder.length;) {
		let t = e.footnoteById.get(e.footnoteOrder[l]);
		t && (s[l] = e.all(t));
	}
	for (l = -1; ++l < e.footnoteOrder.length;) {
		let i = e.footnoteById.get(e.footnoteOrder[l]);
		if (!i) continue;
		let a = s[l], o = String(i.identifier).toUpperCase(), u = Yr(o.toLowerCase()), d = 0, f = [], p = e.footnoteCounts.get(o);
		for (; p !== void 0 && ++d <= p;) {
			f.length > 0 && f.push({
				type: "text",
				value: " "
			});
			let e = typeof n == "string" ? n : n(l, d);
			typeof e == "string" && (e = {
				type: "text",
				value: e
			}), f.push({
				type: "element",
				tagName: "a",
				properties: {
					href: "#" + t + "fnref-" + u + (d > 1 ? "-" + d : ""),
					dataFootnoteBackref: "",
					ariaLabel: typeof r == "string" ? r : r(l, d),
					className: ["data-footnote-backref"]
				},
				children: Array.isArray(e) ? e : [e]
			});
		}
		let m = a[a.length - 1];
		if (m && m.type === "element" && m.tagName === "p") {
			let e = m.children[m.children.length - 1];
			e && e.type === "text" ? e.value += " " : m.children.push({
				type: "text",
				value: " "
			}), m.children.push(...f);
		} else a.push(...f);
		let h = {
			type: "element",
			tagName: "li",
			properties: { id: t + "fn-" + u },
			children: e.wrap(a, !0)
		};
		e.patch(i, h), c.push(h);
	}
	if (c.length !== 0) return {
		type: "element",
		tagName: "section",
		properties: {
			dataFootnotes: !0,
			className: ["footnotes"]
		},
		children: [
			{
				type: "element",
				tagName: a,
				properties: {
					...gs(o),
					id: "footnote-label"
				},
				children: [{
					type: "text",
					value: i
				}]
			},
			{
				type: "text",
				value: "\n"
			},
			{
				type: "element",
				tagName: "ol",
				properties: {},
				children: e.wrap(c, !0)
			},
			{
				type: "text",
				value: "\n"
			}
		]
	};
}
// node_modules/unist-util-is/lib/index.js
var bs = (function(e) {
	if (e == null) return Ts;
	if (typeof e == "function") return ws(e);
	if (typeof e == "object") return Array.isArray(e) ? xs(e) : Ss(e);
	if (typeof e == "string") return Cs(e);
	throw Error("Expected function, string, or object as test");
});
function xs(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t[n] = bs(e[n]);
	return ws(r);
	function r(...e) {
		let n = -1;
		for (; ++n < t.length;) if (t[n].apply(this, e)) return !0;
		return !1;
	}
}
function Ss(e) {
	let t = e;
	return ws(n);
	function n(n) {
		let r = n, i;
		for (i in e) if (r[i] !== t[i]) return !1;
		return !0;
	}
}
function Cs(e) {
	return ws(t);
	function t(t) {
		return t && t.type === e;
	}
}
function ws(e) {
	return t;
	function t(t, n, r) {
		return !!(Es(t) && e.call(this, t, typeof n == "number" ? n : void 0, r || void 0));
	}
}
function Ts() {
	return !0;
}
function Es(e) {
	return typeof e == "object" && !!e && "type" in e;
}
// node_modules/unist-util-visit-parents/lib/color.js
function Ds(e) {
	return e;
}
// node_modules/unist-util-visit-parents/lib/index.js
var Os = [];
function ks(e, t, n, r) {
	if (!e || typeof e != "object") throw Error("Unexpected value `" + e + "` for `tree`, expected node");
	let i = !0, a, o, s, c;
	if (typeof n == "function" || n && typeof n == "object" ? (a = t, o = n, r && (i = !1)) : (o = t, n && (i = !1)), typeof o == "function") s = o;
	else if (o && typeof o == "object") {
		if (o.enter !== null && o.enter !== void 0) {
			if (typeof o.enter == "function") s = o.enter;
			else throw Error("Unexpected value `" + o.enter + "` for `visitors.enter`, expected optional visitor");
		}
		if (typeof o.exit == "function") c = o.exit;
		else throw Error("Unexpected value `" + o.exit + "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)");
	} else throw Error("Unexpected value `" + o + "` for `enter` or `visitors`, expected visitor or object with visitors");
	let l = bs(a), u = i ? 1 : -1;
	d(e, void 0, [])();
	function d(e, t, n) {
		let r = e && typeof e == "object" ? e : {};
		if (typeof r.type == "string") {
			let t = typeof r.tagName == "string" ? r.tagName : typeof r.name == "string" ? r.name : void 0;
			Object.defineProperty(o, "name", { value: "node (" + Ds(e.type + (t ? "<" + t + ">" : "")) + ")" });
		}
		return o;
		function o() {
			let r = !a || l(e, t, n[n.length - 1] || void 0), o = Os;
			if (s && r && (o = As(s(e, n, t)), o[0] === !1)) return o;
			if ("children" in e && e.children) {
				let t = e;
				if (t.children && o[0] !== "skip") {
					let e = (i ? -1 : t.children.length) + u, r = [...n, t];
					for (; e > -1 && e < t.children.length;) {
						let n = d(t.children[e], e, r)();
						if (n[0] === !1) return n;
						e = typeof n[1] == "number" ? n[1] : e + u;
					}
				}
			}
			if (c && r) {
				let r = As(c(e, n, t));
				if (r[0] === "skip") throw Error("Unexpected value `" + r[0] + "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");
				if (r[0] === !1 || typeof r[1] == "number") return r;
			}
			return o;
		}
	}
}
function As(e) {
	return Array.isArray(e) ? e : typeof e == "number" ? [!0, e] : e == null ? Os : [e];
}
// node_modules/unist-util-visit/lib/index.js
function js(e, t, n, r) {
	let i, a, o;
	typeof n == "function" || n && typeof n == "object" ? (i = t, a = n, o = r) : (a = t, o = n), typeof a == "function" ? ks(e, i, Ns(a), o) : ks(e, i, Ms(a), o);
}
function Ms(e) {
	return !e || typeof e != "object" ? e : {
		enter: typeof e.enter == "function" ? Ns(e.enter) : e.enter,
		exit: typeof e.exit == "function" ? Ns(e.exit) : e.exit
	};
}
function Ns(e) {
	return t;
	function t(t, n, r) {
		return e(t, r, n[n.length - 1]);
	}
}
// node_modules/mdast-util-to-hast/lib/state.js
var Ps = {}.hasOwnProperty, Fs = {};
function Is(e, t) {
	let n = t || Fs, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = {
		all: s,
		applyData: Rs,
		definitionById: r,
		footnoteById: i,
		footnoteCounts: /* @__PURE__ */ new Map(),
		footnoteOrder: [],
		handlers: {
			...ts,
			...n.handlers
		},
		one: o,
		options: n,
		patch: Ls,
		wrap: Bs
	};
	return js(e, function(e) {
		if (e.type === "definition" || e.type === "footnoteDefinition") {
			let t = String(e.identifier).toUpperCase();
			e.type === "definition" ? r.has(t) || r.set(t, e) : i.has(t) || i.set(t, e);
		}
	}), a;
	function o(e, t) {
		let { type: n } = e, r = a.handlers[n];
		if (Ps.call(a.handlers, n) && r) return r(a, e, t);
		if (a.options.passThrough && a.options.passThrough.includes(n)) {
			if ("children" in e) {
				let { children: t, ...n } = e;
				return {
					...gs(n),
					children: a.all(e)
				};
			}
			return gs(e);
		}
		return (a.options.unknownHandler || zs)(a, e, t);
	}
	function s(e) {
		let t = [];
		if ("children" in e) {
			let n = e.children, r = -1;
			for (; ++r < n.length;) {
				let i = a.one(n[r], e);
				if (i) {
					if (r && n[r - 1].type === "break" && (!Array.isArray(i) && i.type === "text" && (i.value = Vs(i.value)), !Array.isArray(i) && i.type === "element")) {
						let e = i.children[0];
						e && e.type === "text" && (e.value = Vs(e.value));
					}
					Array.isArray(i) ? t.push(...i) : t.push(i);
				}
			}
		}
		return t;
	}
}
function Ls(e, t) {
	e.position && (t.position = zn(e));
}
function Rs(e, t) {
	let n = t;
	if (e && e.data) {
		let { hChildren: t, hName: r, hProperties: i } = e.data;
		typeof r == "string" && (n.type === "element" ? n.tagName = r : n = {
			type: "element",
			tagName: r,
			properties: {},
			children: "children" in n ? n.children : [n]
		}), n.type === "element" && i && Object.assign(n.properties, gs(i)), "children" in n && n.children && t != null && (n.children = t);
	}
	return n;
}
function zs(e, t) {
	let n = t.data || {}, r = "value" in t && !(Ps.call(n, "hProperties") || Ps.call(n, "hChildren")) ? {
		type: "text",
		value: t.value
	} : {
		type: "element",
		tagName: "div",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, r), e.applyData(t, r);
}
function Bs(e, t) {
	let n = [], r = -1;
	for (t && n.push({
		type: "text",
		value: "\n"
	}); ++r < e.length;) r && n.push({
		type: "text",
		value: "\n"
	}), n.push(e[r]);
	return t && e.length > 0 && n.push({
		type: "text",
		value: "\n"
	}), n;
}
function Vs(e) {
	let t = 0, n = e.charCodeAt(t);
	for (; n === 9 || n === 32;) t++, n = e.charCodeAt(t);
	return e.slice(t);
}
// node_modules/mdast-util-to-hast/lib/index.js
function Hs(e, t) {
	let n = Is(e, t), r = n.one(e, void 0), i = ys(n), a = Array.isArray(r) ? {
		type: "root",
		children: r
	} : r || {
		type: "root",
		children: []
	};
	return i && ("children" in a, a.children.push({
		type: "text",
		value: "\n"
	}, i)), a;
}
// node_modules/remark-rehype/lib/index.js
function Us(e, t) {
	return e && "run" in e ? async function(n, r) {
		let i = Hs(n, {
			file: r,
			...t
		});
		await e.run(i, r);
	} : function(n, r) {
		return Hs(n, {
			file: r,
			...e || t
		});
	};
}
// node_modules/bail/index.js
function Ws(e) {
	if (e) throw e;
}
// node_modules/extend/index.js
var Gs = /* @__PURE__ */ we(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = Object.prototype.toString, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = function(e) {
		return typeof Array.isArray == "function" ? Array.isArray(e) : r.call(e) === "[object Array]";
	}, s = function(e) {
		if (!e || r.call(e) !== "[object Object]") return !1;
		var t = n.call(e, "constructor"), i = e.constructor && e.constructor.prototype && n.call(e.constructor.prototype, "isPrototypeOf");
		if (e.constructor && !t && !i) return !1;
		for (var a in e);
		return a === void 0 || n.call(e, a);
	}, c = function(e, t) {
		i && t.name === "__proto__" ? i(e, t.name, {
			enumerable: !0,
			configurable: !0,
			value: t.newValue,
			writable: !0
		}) : e[t.name] = t.newValue;
	}, l = function(e, t) {
		if (t === "__proto__") {
			if (!n.call(e, t)) return;
			if (a) return a(e, t).value;
		}
		return e[t];
	};
	t.exports = function e() {
		var t, n, r, i, a, u, d = arguments[0], f = 1, p = arguments.length, m = !1;
		for (typeof d == "boolean" && (m = d, d = arguments[1] || {}, f = 2), (d == null || typeof d != "object" && typeof d != "function") && (d = {}); f < p; ++f) if (t = arguments[f], t != null) for (n in t) r = l(d, n), i = l(t, n), d !== i && (m && i && (s(i) || (a = o(i))) ? (a ? (a = !1, u = r && o(r) ? r : []) : u = r && s(r) ? r : {}, c(d, {
			name: n,
			newValue: e(m, u, i)
		})) : i !== void 0 && c(d, {
			name: n,
			newValue: i
		}));
		return d;
	};
}));
// node_modules/is-plain-obj/index.js
function Ks(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
// node_modules/trough/lib/index.js
function qs() {
	let e = [], t = {
		run: n,
		use: r
	};
	return t;
	function n(...t) {
		let n = -1, r = t.pop();
		if (typeof r != "function") throw TypeError("Expected function as last argument, not " + r);
		i(null, ...t);
		function i(a, ...o) {
			let s = e[++n], c = -1;
			if (a) r(a);
			else {
				for (; ++c < t.length;) (o[c] === null || o[c] === void 0) && (o[c] = t[c]);
				t = o, s ? Js(s, i)(...o) : r(null, ...o);
			}
		}
	}
	function r(n) {
		if (typeof n != "function") throw TypeError("Expected `middelware` to be a function, not " + n);
		return e.push(n), t;
	}
}
function Js(e, t) {
	let n;
	return r;
	function r(...t) {
		let r = e.length > t.length, o;
		r && t.push(i);
		try {
			o = e.apply(this, t);
		} catch (e) {
			let t = e;
			if (r && n) throw t;
			return i(t);
		}
		r || (o && o.then && typeof o.then == "function" ? o.then(a, i) : o instanceof Error ? i(o) : a(o));
	}
	function i(e, ...r) {
		n || (n = !0, t(e, ...r));
	}
	function a(e) {
		i(null, e);
	}
}
// node_modules/vfile/lib/minpath.browser.js
var Ys = {
	basename: Xs,
	dirname: Zs,
	extname: Qs,
	join: $s,
	sep: "/"
};
function Xs(e, t) {
	if (t !== void 0 && typeof t != "string") throw TypeError("\"ext\" argument must be a string");
	nc(e);
	let n = 0, r = -1, i = e.length, a;
	if (t === void 0 || t.length === 0 || t.length > e.length) {
		for (; i--;) if (e.codePointAt(i) === 47) {
			if (a) {
				n = i + 1;
				break;
			}
		} else r < 0 && (a = !0, r = i + 1);
		return r < 0 ? "" : e.slice(n, r);
	}
	if (t === e) return "";
	let o = -1, s = t.length - 1;
	for (; i--;) if (e.codePointAt(i) === 47) {
		if (a) {
			n = i + 1;
			break;
		}
	} else o < 0 && (a = !0, o = i + 1), s > -1 && (e.codePointAt(i) === t.codePointAt(s--) ? s < 0 && (r = i) : (s = -1, r = o));
	return n === r ? r = o : r < 0 && (r = e.length), e.slice(n, r);
}
function Zs(e) {
	if (nc(e), e.length === 0) return ".";
	let t = -1, n = e.length, r;
	for (; --n;) if (e.codePointAt(n) === 47) {
		if (r) {
			t = n;
			break;
		}
	} else r ||= !0;
	return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t);
}
function Qs(e) {
	nc(e);
	let t = e.length, n = -1, r = 0, i = -1, a = 0, o;
	for (; t--;) {
		let s = e.codePointAt(t);
		if (s === 47) {
			if (o) {
				r = t + 1;
				break;
			}
		} else n < 0 && (o = !0, n = t + 1), s === 46 ? i < 0 ? i = t : a !== 1 && (a = 1) : i > -1 && (a = -1);
	}
	return i < 0 || n < 0 || a === 0 || a === 1 && i === n - 1 && i === r + 1 ? "" : e.slice(i, n);
}
function $s(...e) {
	let t = -1, n;
	for (; ++t < e.length;) nc(e[t]), e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
	return n === void 0 ? "." : ec(n);
}
function ec(e) {
	nc(e);
	let t = e.codePointAt(0) === 47, n = tc(e, !t);
	return n.length === 0 && !t && (n = "."), n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"), t ? "/" + n : n;
}
function tc(e, t) {
	let n = "", r = 0, i = -1, a = 0, o = -1, s, c;
	for (; ++o <= e.length;) {
		if (o < e.length) s = e.codePointAt(o);
		else if (s === 47) break;
		else s = 47;
		if (s === 47) {
			if (i !== o - 1 && a !== 1) {
				if (i !== o - 1 && a === 2) {
					if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
						if (n.length > 2) {
							if (c = n.lastIndexOf("/"), c !== n.length - 1) {
								c < 0 ? (n = "", r = 0) : (n = n.slice(0, c), r = n.length - 1 - n.lastIndexOf("/")), i = o, a = 0;
								continue;
							}
						} else if (n.length > 0) {
							n = "", r = 0, i = o, a = 0;
							continue;
						}
					}
					t && (n = n.length > 0 ? n + "/.." : "..", r = 2);
				} else n.length > 0 ? n += "/" + e.slice(i + 1, o) : n = e.slice(i + 1, o), r = o - i - 1;
			}
			i = o, a = 0;
		} else s === 46 && a > -1 ? a++ : a = -1;
	}
	return n;
}
function nc(e) {
	if (typeof e != "string") throw TypeError("Path must be a string. Received " + JSON.stringify(e));
}
// node_modules/vfile/lib/minproc.browser.js
var rc = { cwd: ic };
function ic() {
	return "/";
}
// node_modules/vfile/lib/minurl.shared.js
function ac(e) {
	return !!(typeof e == "object" && e && "href" in e && e.href && "protocol" in e && e.protocol && e.auth === void 0);
}
// node_modules/vfile/lib/minurl.browser.js
function oc(e) {
	if (typeof e == "string") e = new URL(e);
	else if (!ac(e)) {
		let t = /* @__PURE__ */ TypeError("The \"path\" argument must be of type string or an instance of URL. Received `" + e + "`");
		throw t.code = "ERR_INVALID_ARG_TYPE", t;
	}
	if (e.protocol !== "file:") {
		let e = /* @__PURE__ */ TypeError("The URL must be of scheme file");
		throw e.code = "ERR_INVALID_URL_SCHEME", e;
	}
	return sc(e);
}
function sc(e) {
	if (e.hostname !== "") {
		let e = /* @__PURE__ */ TypeError("File URL host must be \"localhost\" or empty on darwin");
		throw e.code = "ERR_INVALID_FILE_URL_HOST", e;
	}
	let t = e.pathname, n = -1;
	for (; ++n < t.length;) if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
		let e = t.codePointAt(n + 2);
		if (e === 70 || e === 102) {
			let e = /* @__PURE__ */ TypeError("File URL path must not include encoded / characters");
			throw e.code = "ERR_INVALID_FILE_URL_PATH", e;
		}
	}
	return decodeURIComponent(t);
}
// node_modules/vfile/lib/index.js
var cc = [
	"history",
	"path",
	"basename",
	"stem",
	"extname",
	"dirname"
], lc = class {
	constructor(e) {
		let t;
		t = e ? ac(e) ? { path: e } : typeof e == "string" || pc(e) ? { value: e } : e : {}, this.cwd = "cwd" in t ? "" : rc.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
		let n = -1;
		for (; ++n < cc.length;) {
			let e = cc[n];
			e in t && t[e] !== void 0 && t[e] !== null && (this[e] = e === "history" ? [...t[e]] : t[e]);
		}
		let r;
		for (r in t) cc.includes(r) || (this[r] = t[r]);
	}
	get basename() {
		return typeof this.path == "string" ? Ys.basename(this.path) : void 0;
	}
	set basename(e) {
		dc(e, "basename"), uc(e, "basename"), this.path = Ys.join(this.dirname || "", e);
	}
	get dirname() {
		return typeof this.path == "string" ? Ys.dirname(this.path) : void 0;
	}
	set dirname(e) {
		fc(this.basename, "dirname"), this.path = Ys.join(e || "", this.basename);
	}
	get extname() {
		return typeof this.path == "string" ? Ys.extname(this.path) : void 0;
	}
	set extname(e) {
		if (uc(e, "extname"), fc(this.dirname, "extname"), e) {
			if (e.codePointAt(0) !== 46) throw Error("`extname` must start with `.`");
			if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots");
		}
		this.path = Ys.join(this.dirname, this.stem + (e || ""));
	}
	get path() {
		return this.history[this.history.length - 1];
	}
	set path(e) {
		ac(e) && (e = oc(e)), dc(e, "path"), this.path !== e && this.history.push(e);
	}
	get stem() {
		return typeof this.path == "string" ? Ys.basename(this.path, this.extname) : void 0;
	}
	set stem(e) {
		dc(e, "stem"), uc(e, "stem"), this.path = Ys.join(this.dirname || "", e + (this.extname || ""));
	}
	fail(e, t, n) {
		let r = this.message(e, t, n);
		throw r.fatal = !0, r;
	}
	info(e, t, n) {
		let r = this.message(e, t, n);
		return r.fatal = void 0, r;
	}
	message(e, t, n) {
		let r = new Wn(e, t, n);
		return this.path && (r.name = this.path + ":" + r.name, r.file = this.path), r.fatal = !1, this.messages.push(r), r;
	}
	toString(e) {
		return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
	}
};
function uc(e, t) {
	if (e && e.includes(Ys.sep)) throw Error("`" + t + "` cannot be a path: did not expect `" + Ys.sep + "`");
}
function dc(e, t) {
	if (!e) throw Error("`" + t + "` cannot be empty");
}
function fc(e, t) {
	if (!e) throw Error("Setting `" + t + "` requires `path` to be set too");
}
function pc(e) {
	return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
// node_modules/unified/lib/callable-instance.js
var mc = (function(e) {
	let t = this.constructor.prototype, n = t[e], r = function() {
		return n.apply(r, arguments);
	};
	return Object.setPrototypeOf(r, t), r;
}), hc = /* @__PURE__ */ De(Gs(), 1), gc = {}.hasOwnProperty, _c = new class e extends mc {
	constructor() {
		super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = qs();
	}
	copy() {
		let t = new e(), n = -1;
		for (; ++n < this.attachers.length;) {
			let e = this.attachers[n];
			t.use(...e);
		}
		return t.data((0, hc.default)(!0, {}, this.namespace)), t;
	}
	data(e, t) {
		return typeof e == "string" ? arguments.length === 2 ? (bc("data", this.frozen), this.namespace[e] = t, this) : gc.call(this.namespace, e) && this.namespace[e] || void 0 : e ? (bc("data", this.frozen), this.namespace = e, this) : this.namespace;
	}
	freeze() {
		if (this.frozen) return this;
		let e = this;
		for (; ++this.freezeIndex < this.attachers.length;) {
			let [t, ...n] = this.attachers[this.freezeIndex];
			if (n[0] === !1) continue;
			n[0] === !0 && (n[0] = void 0);
			let r = t.call(e, ...n);
			typeof r == "function" && this.transformers.use(r);
		}
		return this.frozen = !0, this.freezeIndex = 1e400, this;
	}
	parse(e) {
		this.freeze();
		let t = Cc(e), n = this.parser || this.Parser;
		return vc("parse", n), n(String(t), t);
	}
	process(e, t) {
		let n = this;
		return this.freeze(), vc("process", this.parser || this.Parser), yc("process", this.compiler || this.Compiler), t ? r(void 0, t) : new Promise(r);
		function r(r, i) {
			let a = Cc(e), o = n.parse(a);
			n.run(o, a, function(e, t, r) {
				if (e || !t || !r) return s(e);
				let i = t, a = n.stringify(i, r);
				Tc(a) ? r.value = a : r.result = a, s(e, r);
			});
			function s(e, n) {
				e || !n ? i(e) : r ? r(n) : t(void 0, n);
			}
		}
	}
	processSync(e) {
		let t = !1, n;
		return this.freeze(), vc("processSync", this.parser || this.Parser), yc("processSync", this.compiler || this.Compiler), this.process(e, r), Sc("processSync", "process", t), n;
		function r(e, r) {
			t = !0, Ws(e), n = r;
		}
	}
	run(e, t, n) {
		xc(e), this.freeze();
		let r = this.transformers;
		return !n && typeof t == "function" && (n = t, t = void 0), n ? i(void 0, n) : new Promise(i);
		function i(i, a) {
			let o = Cc(t);
			r.run(e, o, s);
			function s(t, r, o) {
				let s = r || e;
				t ? a(t) : i ? i(s) : n(void 0, s, o);
			}
		}
	}
	runSync(e, t) {
		let n = !1, r;
		return this.run(e, t, i), Sc("runSync", "run", n), r;
		function i(e, t) {
			Ws(e), r = t, n = !0;
		}
	}
	stringify(e, t) {
		this.freeze();
		let n = Cc(t), r = this.compiler || this.Compiler;
		return yc("stringify", r), xc(e), r(e, n);
	}
	use(e, ...t) {
		let n = this.attachers, r = this.namespace;
		if (bc("use", this.frozen), e != null) {
			if (typeof e == "function") s(e, t);
			else if (typeof e == "object") Array.isArray(e) ? o(e) : a(e);
			else throw TypeError("Expected usable value, not `" + e + "`");
		}
		return this;
		function i(e) {
			if (typeof e == "function") s(e, []);
			else if (typeof e == "object") {
				if (Array.isArray(e)) {
					let [t, ...n] = e;
					s(t, n);
				} else a(e);
			} else throw TypeError("Expected usable value, not `" + e + "`");
		}
		function a(e) {
			if (!("plugins" in e) && !("settings" in e)) throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
			o(e.plugins), e.settings && (r.settings = (0, hc.default)(!0, r.settings, e.settings));
		}
		function o(e) {
			let t = -1;
			if (e != null) {
				if (Array.isArray(e)) for (; ++t < e.length;) i(e[t]);
				else throw TypeError("Expected a list of plugins, not `" + e + "`");
			}
		}
		function s(e, t) {
			let r = -1, i = -1;
			for (; ++r < n.length;) if (n[r][0] === e) {
				i = r;
				break;
			}
			if (i === -1) n.push([e, ...t]);
			else if (t.length > 0) {
				let [r, ...a] = t, o = n[i][1];
				Ks(o) && Ks(r) && (r = (0, hc.default)(!0, o, r)), n[i] = [
					e,
					r,
					...a
				];
			}
		}
	}
}().freeze();
function vc(e, t) {
	if (typeof t != "function") throw TypeError("Cannot `" + e + "` without `parser`");
}
function yc(e, t) {
	if (typeof t != "function") throw TypeError("Cannot `" + e + "` without `compiler`");
}
function bc(e, t) {
	if (t) throw Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function xc(e) {
	if (!Ks(e) || typeof e.type != "string") throw TypeError("Expected node, got `" + e + "`");
}
function Sc(e, t, n) {
	if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead");
}
function Cc(e) {
	return wc(e) ? e : new lc(e);
}
function wc(e) {
	return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function Tc(e) {
	return typeof e == "string" || Ec(e);
}
function Ec(e) {
	return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
// node_modules/react-markdown/lib/index.js
var Dc = [], Oc = { allowDangerousHtml: !0 }, kc = /^(https?|ircs?|mailto|xmpp)$/i, Ac = [
	{
		from: "astPlugins",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "allowDangerousHtml",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "allowNode",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "allowElement"
	},
	{
		from: "allowedTypes",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "allowedElements"
	},
	{
		from: "className",
		id: "remove-classname"
	},
	{
		from: "disallowedTypes",
		id: "replace-allownode-allowedtypes-and-disallowedtypes",
		to: "disallowedElements"
	},
	{
		from: "escapeHtml",
		id: "remove-buggy-html-in-markdown-parser"
	},
	{
		from: "includeElementIndex",
		id: "#remove-includeelementindex"
	},
	{
		from: "includeNodeIndex",
		id: "change-includenodeindex-to-includeelementindex"
	},
	{
		from: "linkTarget",
		id: "remove-linktarget"
	},
	{
		from: "plugins",
		id: "change-plugins-to-remarkplugins",
		to: "remarkPlugins"
	},
	{
		from: "rawSourcePos",
		id: "#remove-rawsourcepos"
	},
	{
		from: "renderers",
		id: "change-renderers-to-components",
		to: "components"
	},
	{
		from: "source",
		id: "change-source-to-children",
		to: "children"
	},
	{
		from: "sourcePos",
		id: "#remove-sourcepos"
	},
	{
		from: "transformImageUri",
		id: "#add-urltransform",
		to: "urlTransform"
	},
	{
		from: "transformLinkUri",
		id: "#add-urltransform",
		to: "urlTransform"
	}
];
function jc(e) {
	let t = Mc(e), n = Nc(e);
	return Pc(t.runSync(t.parse(n), n), e);
}
function Mc(e) {
	let t = e.rehypePlugins || Dc, n = e.remarkPlugins || Dc, r = e.remarkRehypeOptions ? {
		...e.remarkRehypeOptions,
		...Oc
	} : Oc;
	return _c().use(wo).use(n).use(Us, r).use(t);
}
function Nc(e) {
	let t = e.children || "", n = new lc();
	return typeof t == "string" ? n.value = t : "" + t, n;
}
function Pc(e, t) {
	let n = t.allowedElements, r = t.allowElement, i = t.components, a = t.disallowedElements, o = t.skipHtml, s = t.unwrapDisallowed, c = t.urlTransform || Fc;
	for (let e of Ac) Object.hasOwn(t, e.from) && "" + e.from + (e.to ? "use `" + e.to + "` instead" : "remove it") + e.id;
	return js(e, l), Qn(e, {
		Fragment: K.Fragment,
		components: i,
		ignoreInvalidStyle: !0,
		jsx: K.jsx,
		jsxs: K.jsxs,
		passKeys: !0,
		passNode: !0
	});
	function l(e, t, i) {
		if (e.type === "raw" && i && typeof t == "number") return o ? i.children.splice(t, 1) : i.children[t] = {
			type: "text",
			value: e.value
		}, t;
		if (e.type === "element") {
			let t;
			for (t in xr) if (Object.hasOwn(xr, t) && Object.hasOwn(e.properties, t)) {
				let n = e.properties[t], r = xr[t];
				(r === null || r.includes(e.tagName)) && (e.properties[t] = c(String(n || ""), t, e));
			}
		}
		if (e.type === "element") {
			let o = n ? !n.includes(e.tagName) : a ? a.includes(e.tagName) : !1;
			if (!o && r && typeof t == "number" && (o = !r(e, t, i)), o && i && typeof t == "number") return s && e.children ? i.children.splice(t, 1, ...e.children) : i.children.splice(t, 1), t;
		}
	}
}
function Fc(e) {
	let t = e.indexOf(":"), n = e.indexOf("?"), r = e.indexOf("#"), i = e.indexOf("/");
	return t === -1 || i !== -1 && t > i || n !== -1 && t > n || r !== -1 && t > r || kc.test(e.slice(0, t)) ? e : "";
}
var Ic = { Markdown: "intuition_Markdown_aCByZ" }, Lc = {
	h1({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			as: "h1",
			fontSize: "32px",
			fontWeight: "300",
			children: n
		});
	},
	h2({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			as: "h2",
			fontSize: "24px",
			fontWeight: "600",
			children: n
		});
	},
	h3({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			as: "h2",
			fontSize: "18px",
			fontWeight: "500",
			children: n
		});
	},
	p({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			as: "p",
			children: n
		});
	},
	ul({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(q, {
			as: "ul",
			children: n
		});
	},
	li({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			as: "li",
			children: n
		});
	},
	code({ node: e, className: t, children: n, ...r }) {
		return /* @__PURE__ */ (0, K.jsx)(J, {
			border: !0,
			as: "code",
			fillColor: "panel",
			cornerRadius: "2px",
			padding: "16px",
			children: n
		});
	}
};
function Rc() {
	let e = (0, G.c)(3), [t, n] = d(), r;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
		(async () => {
			let e = await fetch("https://webdav.mike-austin.com/Learning Kopi.md");
			n(await e.text());
		})();
	}, e[0] = r) : r = e[0], s(r);
	let i;
	return e[1] === t ? i = e[2] : (i = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		padding: "16px",
		className: Ic.Markdown,
		children: /* @__PURE__ */ (0, K.jsx)(jc, {
			components: Lc,
			children: t
		})
	}), e[1] = t, e[2] = i), i;
}
function zc(e, n) {
	return t.cloneElement(e, { key: n });
}
function Bc(e) {
	let t = (0, G.c)(10), n, r, i;
	t[0] === e ? (n = t[1], r = t[2], i = t[3]) : ({style: i, children: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i);
	let a;
	t[4] === i ? a = t[5] : (a = {
		minWidth: 0,
		minHeight: 0,
		...i
	}, t[4] = i, t[5] = a);
	let o;
	return t[6] !== n || t[7] !== r || t[8] !== a ? (o = /* @__PURE__ */ (0, K.jsx)(q, {
		style: a,
		...r,
		children: n
	}), t[6] = n, t[7] = r, t[8] = a, t[9] = o) : o = t[9], o;
}
Bc.Header = function(e) {
	let t = (0, G.c)(12), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4]) : ({title: a, actions: n, children: r, ...i} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a);
	let o;
	t[5] !== n || t[6] !== a ? (o = a && /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		align: "top justify",
		children: [/* @__PURE__ */ (0, K.jsx)(q, {
			spacing: "8px",
			children: /* @__PURE__ */ (0, K.jsx)(J, {
				as: "h1",
				fontSize: "24px",
				fontWeight: "400",
				children: a
			})
		}), /* @__PURE__ */ (0, K.jsx)(q, {
			horizontal: !0,
			spacing: "8px",
			style: {
				marginTop: 8,
				marginBottom: -8
			},
			children: n?.map(zc)
		})]
	}), t[5] = n, t[6] = a, t[7] = o) : o = t[7];
	let s;
	return t[8] !== r || t[9] !== i || t[10] !== o ? (s = /* @__PURE__ */ (0, K.jsxs)(q, {
		negativeBorder: !0,
		border: "bottom",
		padding: "8px 16px",
		spacing: "16px",
		fillColor: "panel",
		zIndex: 3,
		...i,
		children: [o, r]
	}), t[8] = r, t[9] = i, t[10] = o, t[11] = s) : s = t[11], s;
}, Bc.Content = function(e) {
	let t = (0, G.c)(10), n, r, i;
	t[0] === e ? (n = t[1], r = t[2], i = t[3]) : ({children: n, style: i, ...r} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i);
	let a;
	t[4] === i ? a = t[5] : (a = {
		overflowY: "auto",
		minWidth: 0,
		minHeight: 0,
		...i
	}, t[4] = i, t[5] = a);
	let o;
	return t[6] !== n || t[7] !== r || t[8] !== a ? (o = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		style: a,
		...r,
		children: n
	}), t[6] = n, t[7] = r, t[8] = a, t[9] = o) : o = t[9], o;
};
var Vc = {
	Overlay: "intuition_Overlay_D3ZWD",
	fadeIn: "intuition_fadeIn_u43Jh",
	fadeOut: "intuition_fadeOut_rJphc",
	close: "intuition_close_td59H",
	Modal: "intuition_Modal_q6-yC",
	slideIn: "intuition_slideIn_--OSZ",
	slideOut: "intuition_slideOut_nEEB4"
};
// src/components/modal/Modal.tsx
function Hc({ title: e, children: n, actions: r, onRequestClose: i, ...a }) {
	let o = u(null), s = u(null), c = () => {
		o.current && s.current && (o.current.classList.add(Vc.close), s.current.classList.add(Vc.close));
	}, l = (e) => {
		e.animationName === Vc.slideOut && i?.();
	}, d = typeof e == "string" ? /* @__PURE__ */ (0, K.jsx)(J, {
		fontSize: "24px",
		children: e
	}) : e, p = document.querySelector("#overlay"), m = /* @__PURE__ */ (0, K.jsxs)(q, {
		absolute: !0,
		align: "top center",
		style: { inset: 0 },
		children: [/* @__PURE__ */ (0, K.jsx)(q, {
			absolute: !0,
			ref: o,
			className: Vc.Overlay
		}), /* @__PURE__ */ (0, K.jsxs)(q, {
			ref: s,
			fillColor: "gutter",
			className: Vc.Modal,
			onAnimationEnd: l,
			style: { minHeight: 0 },
			...a,
			children: [
				/* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					align: "middle justify",
					border: "bottom",
					padding: "12px 16px",
					spacing: "16px",
					fillColor: "content",
					children: [d, /* @__PURE__ */ (0, K.jsx)(rt, {
						solid: !0,
						bleed: !0,
						icon: ge,
						cornerRadius: "max",
						onClick: c
					})]
				}),
				/* @__PURE__ */ (0, K.jsx)(q, {
					style: { minHeight: 0 },
					children: n
				}),
				r && /* @__PURE__ */ (0, K.jsx)(q, {
					horizontal: !0,
					padding: "12px 16px",
					align: "middle center",
					fillColor: "panel",
					border: "top",
					children: r?.map((e, n) => t.cloneElement(e, {
						key: n,
						onClick: () => (e.props.onClick(), c())
					}))
				})
			]
		})]
	});
	if (p) return f(m, p);
}
// src/components/frame/Frame.tsx
var Uc = {
	NONE: 0,
	TOP: 1,
	BOTTOM: 3
}, Wc = {
	NONE: 0,
	LEFT: 4,
	RIGHT: 2
}, Gc = (e, t, n, r) => {
	let i = Uc.NONE, a = Wc.NONE;
	switch (!0) {
		case t < 48:
			i = Uc.TOP;
			break;
		case t > r - 48: i = Uc.BOTTOM;
	}
	switch (!0) {
		case e < 48:
			a = Wc.LEFT;
			break;
		case e > n - 48: a = Wc.RIGHT;
	}
	return [i, a];
}, Kc = (e, t) => {
	switch (!0) {
		case e === Uc.TOP && t === Wc.LEFT || e === Uc.BOTTOM && t === Wc.RIGHT: return "nwse-resize";
		case e === Uc.TOP && t === Wc.RIGHT || e === Uc.BOTTOM && t === Wc.LEFT: return "nesw-resize";
		case e === Uc.TOP || e === Uc.BOTTOM: return "ns-resize";
		case t === Wc.LEFT || t === Wc.RIGHT: return "ew-resize";
		default: return "";
	}
};
function qc(e) {
	let t = (0, G.c)(10), { onStart: n, onUpdate: r } = e, i = u(null), a;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = [Uc.NONE, Wc.NONE], t[0] = a) : a = t[0];
	let o = u(a), s = u(null), c;
	t[1] === n ? c = t[2] : (c = (e) => {
		if (e.currentTarget.setPointerCapture(e.pointerId), s.current) {
			let { clientX: t, clientY: n } = e, { offsetLeft: r, offsetTop: a } = s.current;
			i.current = {
				clientX: t,
				clientY: n,
				offsetLeft: r,
				offsetTop: a
			};
		}
		let t = e.currentTarget.getBoundingClientRect(), [r, a] = Gc(e.clientX - t.left, e.clientY - t.top, t.width, t.height);
		o.current = [r, a], n();
	}, t[1] = n, t[2] = c);
	let l = c, d;
	t[3] === r ? d = t[4] : (d = (e) => {
		if (i.current) o.current[0] === Uc.BOTTOM && o.current[1] === Wc.RIGHT ? r(e.clientX - i.current.clientX, e.clientY - i.current.clientY) : o.current[1] === Wc.RIGHT ? r(e.clientX - i.current.clientX, 0) : o.current[0] === Uc.BOTTOM && r(0, e.clientY - i.current.clientY);
		else {
			let t = e.currentTarget.getBoundingClientRect(), [n, r] = Gc(e.clientX - t.left, e.clientY - t.top, t.width, t.height);
			e.currentTarget.style.cursor = Kc(n, r);
		}
	}, t[3] = r, t[4] = d);
	let f = d, p;
	t[5] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
		i.current = null, o.current = [Uc.NONE, Wc.NONE];
	}, t[5] = p) : p = t[5];
	let m = p, h;
	t[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {
		inset: -8,
		borderRadius: 8
	}, t[6] = h) : h = t[6];
	let g;
	return t[7] !== l || t[8] !== f ? (g = /* @__PURE__ */ (0, K.jsx)(q, {
		ref: s,
		absolute: !0,
		style: h,
		onPointerDown: l,
		onPointerMove: f,
		onPointerUp: m
	}), t[7] = l, t[8] = f, t[9] = g) : g = t[9], g;
}
var Jc = {
	element: "intuition_element_RDMM3",
	fadeIn: "intuition_fadeIn_OorLQ",
	close: "intuition_close_hSTnb",
	fadeOut: "intuition_fadeOut_8Vrrk",
	minimize: "intuition_minimize_2jI6C",
	slideOut: "intuition_slideOut_Q-3oG"
};
// src/components/window/Window.tsx
function Yc(e) {
	let t = (0, G.c)(56), { id: n, title: r, children: i, position: a, size: o, order: s, minimized: c, onLayout: d, onUpdate: f, onFocus: p, onRequestClose: m, onRequestMinimize: h } = e, g = u(null), _ = u(null), v = u(null), y;
	t[0] !== n || t[1] !== p ? (y = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId), v.current && (g.current = {
			clientX: e.clientX,
			clientY: e.clientY,
			offsetLeft: e.clientX - v.current.offsetLeft,
			offsetTop: e.clientY - v.current.offsetTop
		}, v.current.style.willChange = "left, top"), p?.(n);
	}, t[0] = n, t[1] = p, t[2] = y) : y = t[2];
	let b = y, x;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (x = (e) => {
		v.current && g.current && (Math.abs(e.clientX - g.current.clientX) > 1 || Math.abs(e.clientY - g.current.clientY) > 1) && (v.current.style.left = `${e.clientX - g.current.offsetLeft}px`, v.current.style.top = `${e.clientY - g.current.offsetTop}px`);
	}, t[3] = x) : x = t[3];
	let S = x, C;
	t[4] !== n || t[5] !== f ? (C = () => {
		v.current && g.current && (g.current = null, v.current.style.left = `${Math.round(v.current.offsetLeft / 15) * 15}px`, v.current.style.top = `${Math.round(v.current.offsetTop / 15) * 15}px`, f?.(n, v.current.offsetLeft, v.current.offsetTop), v.current.style.willChange = "left, top");
	}, t[4] = n, t[5] = f, t[6] = C) : C = t[6];
	let w = C, T;
	t[7] !== n || t[8] !== m ? (T = (e) => {
		v.current && Jc.close && (v.current.addEventListener("animationend", () => {
			m?.(n);
		}), v.current.classList.add(Jc.close));
	}, t[7] = n, t[8] = m, t[9] = T) : T = t[9];
	let E = T, D;
	t[10] !== n || t[11] !== h ? (D = (e) => {
		v.current && Jc.minimize && h?.(n);
	}, t[10] = n, t[11] = h, t[12] = D) : D = t[12];
	let O = D, k;
	t[13] === Symbol.for("react.memo_cache_sentinel") ? (k = () => {
		v.current && (_.current = v.current.getBoundingClientRect());
	}, t[13] = k) : k = t[13];
	let A = k, j;
	t[14] === Symbol.for("react.memo_cache_sentinel") ? (j = (e, t) => {
		v.current && _.current && (v.current.style.width = `${_.current.width + e}px`, v.current.style.height = `${_.current.height + t}px`);
	}, t[14] = j) : j = t[14];
	let M = j, N, P;
	t[15] !== n || t[16] !== d ? (N = () => {
		d?.(n, v.current);
	}, P = [n, d], t[15] = n, t[16] = d, t[17] = N, t[18] = P) : (N = t[17], P = t[18]), l(N, P);
	let F, I;
	t[19] === c ? (F = t[20], I = t[21]) : (F = () => {
		c && v.current && Jc.minimize ? v.current.classList.add(Jc.minimize) : !c && v.current && Jc.minimize && v.current.classList.remove(Jc.minimize);
	}, I = [c], t[19] = c, t[20] = F, t[21] = I), l(F, I);
	let L = a?.x, R = a?.y, ee;
	t[22] !== s || t[23] !== o.height || t[24] !== o.width || t[25] !== L || t[26] !== R ? (ee = {
		left: L,
		top: R,
		width: o.width,
		height: o.height,
		zIndex: s
	}, t[22] = s, t[23] = o.height, t[24] = o.width, t[25] = L, t[26] = R, t[27] = ee) : ee = t[27];
	let z, B;
	t[28] === Symbol.for("react.memo_cache_sentinel") ? (z = /* @__PURE__ */ (0, K.jsx)(q, {
		id: "overlay",
		absolute: !0,
		style: {
			zIndex: 1e3,
			inset: 0,
			top: 30,
			pointerEvents: "none"
		}
	}), B = /* @__PURE__ */ (0, K.jsx)(qc, {
		onStart: A,
		onUpdate: M
	}), t[28] = z, t[29] = B) : (z = t[28], B = t[29]);
	let V;
	t[30] === Symbol.for("react.memo_cache_sentinel") ? (V = {
		borderTopLeftRadius: 4,
		borderTopRightRadius: 4,
		paddingTop: 2,
		paddingBottom: 1
	}, t[30] = V) : V = t[30];
	let H;
	t[31] === Symbol.for("react.memo_cache_sentinel") ? (H = {
		padding: 6,
		marginLeft: 4
	}, t[31] = H) : H = t[31];
	let U;
	t[32] === E ? U = t[33] : (U = /* @__PURE__ */ (0, K.jsx)(q, {
		horizontal: !0,
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			icon: ge,
			style: H,
			onClick: E
		})
	}), t[32] = E, t[33] = U);
	let te;
	t[34] === Symbol.for("react.memo_cache_sentinel") ? (te = {
		textAlign: "center",
		marginBottom: -1
	}, t[34] = te) : te = t[34];
	let ne;
	t[35] === r ? ne = t[36] : (ne = /* @__PURE__ */ (0, K.jsx)(J, {
		flex: !0,
		fontWeight: "700",
		style: te,
		children: r
	}), t[35] = r, t[36] = ne);
	let re;
	t[37] !== b || t[38] !== w || t[39] !== ne ? (re = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		horizontal: !0,
		padding: "8px 16px",
		onPointerDown: b,
		onPointerMove: S,
		onPointerUp: w,
		children: ne
	}), t[37] = b, t[38] = w, t[39] = ne, t[40] = re) : re = t[40];
	let ie;
	t[41] === Symbol.for("react.memo_cache_sentinel") ? (ie = {
		padding: 6,
		marginRight: 4
	}, t[41] = ie) : ie = t[41];
	let ae;
	t[42] === O ? ae = t[43] : (ae = /* @__PURE__ */ (0, K.jsx)(q, {
		horizontal: !0,
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			icon: W,
			style: ie,
			onClick: O
		})
	}), t[42] = O, t[43] = ae);
	let oe;
	t[44] !== U || t[45] !== re || t[46] !== ae ? (oe = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: "bottom",
		borderColor: "divider",
		fillColor: "icon",
		align: "middle justify",
		style: V,
		children: [
			U,
			re,
			ae
		]
	}), t[44] = U, t[45] = re, t[46] = ae, t[47] = oe) : oe = t[47];
	let se;
	t[48] === Symbol.for("react.memo_cache_sentinel") ? (se = {
		borderBottomLeftRadius: 4,
		borderBottomRightRadius: 4,
		overflow: "hidden"
	}, t[48] = se) : se = t[48];
	let ce;
	t[49] === i ? ce = t[50] : (ce = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		id: "content",
		fillColor: "content",
		style: se,
		children: i
	}), t[49] = i, t[50] = ce);
	let le;
	return t[51] !== n || t[52] !== ee || t[53] !== oe || t[54] !== ce ? (le = /* @__PURE__ */ (0, K.jsxs)(q, {
		id: "window",
		"data-window-id": n,
		ref: v,
		absolute: !0,
		shadow: "heavy",
		cornerRadius: "4px",
		className: Jc.element,
		style: ee,
		children: [
			z,
			B,
			oe,
			ce
		]
	}), t[51] = n, t[52] = ee, t[53] = oe, t[54] = ce, t[55] = le) : le = t[55], le;
}
// src/assets/wallpaper.jpg
var Xc = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAYABgAAD/4QDKRXhpZgAATU0AKgAAAAgABwESAAMAAAABAAEAAAEaAAUAAAABAAAAYgEbAAUAAAABAAAAagEoAAMAAAABAAIAAAExAAIAAAARAAAAcgEyAAIAAAAUAAAAhIdpAAQAAAABAAAAmAAAAAAAAABgAAAAAQAAAGAAAAABUGl4ZWxtYXRvciAzLjkuNwAAMjAyMTowNjoyNSAxNzowNjo3MwAAA6ABAAMAAAABAAEAAKACAAQAAAABAAANcKADAAQAAAABAAAFoAAAAAD/4Qn2aHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLwA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/PiA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJYTVAgQ29yZSA1LjQuMCI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bXA6Q3JlYXRvclRvb2w9IlBpeGVsbWF0b3IgMy45LjciIHhtcDpNb2RpZnlEYXRlPSIyMDIxLTA2LTI1VDE3OjA2OjczIj4gPGRjOnN1YmplY3Q+IDxyZGY6QmFnLz4gPC9kYzpzdWJqZWN0PiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAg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", Zc = [/* @__PURE__ */ (0, K.jsx)(Y.Item, {
	title: "About Desktop",
	value: "about",
	fontWeight: "500"
})], Qc = [
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Clock",
		value: "clock",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Calendar",
		value: "calendar",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Calculator",
		value: "calculator",
		fontWeight: "600"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Terminal",
		value: "terminal",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Browser",
		value: "browser",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Markdown",
		value: "markdown",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Eyes",
		value: "eyes",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Divider, {}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Styleguide",
		value: "styleguide",
		fontWeight: "500"
	})
], $c = (e) => [
	/* @__PURE__ */ (0, K.jsx)(Y.Group, { label: "Applications" }),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Bestest Movies Ever",
		value: "bestest-movies-ever",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Stereo System",
		value: "virtual-stereo",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "FT86 Part Picker",
		value: "ft86-part-picker",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Vector Draw",
		value: "vector-draw",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Virtual Machine",
		value: "virtual-machine",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "GEMTASK Mock",
		value: "gemtask",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Divider, {}),
	/* @__PURE__ */ (0, K.jsx)(Y.Group, { label: "Games & Visuals" }),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Strategic Asteroids",
		value: "strategic-asteroids",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "React Asteroids",
		value: "react-asteroids",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Snakey Snake",
		value: "p5-snake",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Bouncy Bounce",
		value: "p5-bounce",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Line Segments",
		value: "p5-segments",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Imploding Sphere",
		value: "imploding-sphere",
		fontWeight: "500"
	}),
	/* @__PURE__ */ (0, K.jsx)(Y.Divider, {}),
	/* @__PURE__ */ (0, K.jsx)(Y, {
		noPortal: !0,
		anchor: "top right",
		onItemSelect: e,
		items: [
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				title: "Let's Code!",
				value: "p5-lets-code",
				fontWeight: "500"
			}),
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				title: "Asteroids",
				value: "p5-asteroids",
				fontWeight: "500"
			}),
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				title: "Fountain",
				value: "p5-fountain",
				fontWeight: "500"
			})
		],
		children: /* @__PURE__ */ (0, K.jsx)(Y.Item, {
			title: "p5 Tutorials",
			rightIcon: T,
			fontWeight: "500"
		})
	})
];
function el(e, n, r) {
	let i = e[n];
	if (console.log("client", i), i) return {
		...i,
		client: t.cloneElement(i.client, { args: r })
	};
	throw Error("Client does not exist");
}
function tl(e) {
	let t = (0, G.c)(57), { clients: n, startupClients: r } = e, i;
	t[0] === r ? i = t[1] : (i = location.pathname !== "/" || !r ? [] : r.map(il), t[0] = r, t[1] = i);
	let [a, o] = d(i), c;
	t[2] === a ? c = t[3] : (c = a.map(rl), t[2] = a, t[3] = c);
	let [l, u] = d(c), f;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = (e) => {
		let t = crypto.randomUUID();
		o((n) => [...n, {
			id: t,
			...e
		}]), u((e) => [...e, t]);
	}, t[4] = f) : f = t[4];
	let p = f, m;
	t[5] === n ? m = t[6] : (m = (e) => {
		if (typeof e != "string") return;
		let t = el(n, e);
		t && p(t);
	}, t[5] = n, t[6] = m);
	let h = m, g = nl, _;
	t[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = (e, t, n) => {
		o((r) => r.map((r) => r.id === e ? {
			...r,
			position: {
				x: t,
				y: n
			}
		} : r));
	}, t[7] = _) : _ = t[7];
	let v = _, y;
	t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = (e) => {
		u((t) => t.at(-1) === e ? t : [...t.filter((t) => t !== e), e]);
	}, t[8] = y) : y = t[8];
	let b = y, x;
	t[9] === Symbol.for("react.memo_cache_sentinel") ? (x = (e) => {
		u((t) => [e, ...t.filter((t) => t !== e)]);
	}, t[9] = x) : x = t[9];
	let S = x, C;
	t[10] === Symbol.for("react.memo_cache_sentinel") ? (C = (e) => {
		o((t) => t.filter((t) => t.id !== e)), u((t) => t.filter((t) => t !== e));
	}, t[10] = C) : C = t[10];
	let w = C, T;
	t[11] === Symbol.for("react.memo_cache_sentinel") ? (T = (e) => {
		o((t) => t.map((t) => t.id === e ? {
			...t,
			minimized: !0
		} : t));
	}, t[11] = T) : T = t[11];
	let E = T, D;
	t[12] === Symbol.for("react.memo_cache_sentinel") ? (D = (e) => {
		o((t) => t.map((t) => t.id === e ? {
			...t,
			minimized: !1
		} : t)), u((t) => [...t.filter((t) => t !== e), e]);
	}, t[12] = D) : D = t[12];
	let O = D, k;
	t[13] === Symbol.for("react.memo_cache_sentinel") ? (k = (e, t) => {
		o((n) => n.map((n) => n.id !== e || n.position ? n : {
			...n,
			position: {
				x: (document.body.offsetWidth - t.offsetWidth - 240) / 2,
				y: (document.body.offsetHeight - t.offsetHeight - 32) / 2
			}
		}));
	}, t[13] = k) : k = t[13];
	let j = k, M, N;
	t[14] === n ? (M = t[15], N = t[16]) : (M = () => {
		let e = (e) => {
			if (e.data.action === "START_CLIENT") {
				let t = el(n, e.data.client, e.data.args);
				t && p(t);
			} else if (e.data.action === "WINDOW_TO_FRONT") {
				let t = Array.from(document.querySelectorAll("iframe")).find((t) => t.contentWindow === e.source)?.closest("#window")?.getAttribute("data-window-id");
				t && b(t);
			}
		};
		return window.addEventListener("message", e), setTimeout(() => {
			let e = location.pathname.slice(1).split("/").at(-1);
			if (e) {
				let t = new URLSearchParams(window.location.search), r = Object.fromEntries(t.entries()), i = el(n, e, r);
				i && p(i);
			}
		}), () => {
			window.removeEventListener("message", e);
		};
	}, N = [n], t[14] = n, t[15] = M, t[16] = N), s(M, N);
	let P;
	t[17] === Symbol.for("react.memo_cache_sentinel") ? (P = {
		height: "100vh",
		overflow: "hidden"
	}, t[17] = P) : P = t[17];
	let F;
	t[18] === Symbol.for("react.memo_cache_sentinel") ? (F = /* @__PURE__ */ (0, K.jsx)(q, {
		id: "overlay",
		absolute: !0,
		style: {
			zIndex: 1e3,
			inset: 0,
			pointerEvents: "none"
		}
	}), t[18] = F) : F = t[18];
	let I;
	t[19] === Symbol.for("react.memo_cache_sentinel") ? (I = {
		zIndex: 2,
		minHeight: 32
	}, t[19] = I) : I = t[19];
	let L;
	t[20] === Symbol.for("react.memo_cache_sentinel") ? (L = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Desktop",
		padding: "8px",
		fontWeight: "700"
	}), t[20] = L) : L = t[20];
	let R;
	t[21] === h ? R = t[22] : (R = /* @__PURE__ */ (0, K.jsx)(Y, {
		onItemSelect: h,
		items: Zc,
		children: L
	}), t[21] = h, t[22] = R);
	let ee;
	t[23] === Symbol.for("react.memo_cache_sentinel") ? (ee = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Utilities",
		padding: "8px",
		fontWeight: "500"
	}), t[23] = ee) : ee = t[23];
	let z;
	t[24] === h ? z = t[25] : (z = /* @__PURE__ */ (0, K.jsx)(Y, {
		onItemSelect: h,
		items: Qc,
		children: ee
	}), t[24] = h, t[25] = z);
	let B;
	t[26] === h ? B = t[27] : (B = $c(h), t[26] = h, t[27] = B);
	let V;
	t[28] === Symbol.for("react.memo_cache_sentinel") ? (V = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		title: "Programs",
		padding: "8px",
		fontWeight: "500"
	}), t[28] = V) : V = t[28];
	let H;
	t[29] !== h || t[30] !== B ? (H = /* @__PURE__ */ (0, K.jsx)(Y, {
		onItemSelect: h,
		items: B,
		children: V
	}), t[29] = h, t[30] = B, t[31] = H) : H = t[31];
	let U;
	t[32] === Symbol.for("react.memo_cache_sentinel") ? (U = /* @__PURE__ */ (0, K.jsx)(Y, {
		onItemSelect: g,
		items: [
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				icon: A,
				title: "My GitHub Repos",
				value: "https://github.com/mikeaustin",
				fontWeight: "500"
			}),
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				icon: A,
				title: "Older React Desktop",
				value: "https://mike-austin.com/react-desktop",
				fontWeight: "500"
			}),
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				icon: A,
				title: "Learning React",
				value: "https://codepen.io/collection/dbOKez",
				fontWeight: "500"
			}),
			/* @__PURE__ */ (0, K.jsx)(Y.Item, {
				icon: A,
				title: "My Old Resume (2017)",
				value: "https://mike-austin.com",
				fontWeight: "500"
			})
		],
		children: /* @__PURE__ */ (0, K.jsx)(Y.Item, {
			title: "Links",
			padding: "8px"
		})
	}), t[32] = U) : U = t[32];
	let te;
	t[33] !== R || t[34] !== z || t[35] !== H ? (te = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		shadow: !0,
		padding: "0px 8px",
		fillColor: "content",
		style: I,
		children: [
			R,
			z,
			H,
			U
		]
	}), t[33] = R, t[34] = z, t[35] = H, t[36] = te) : te = t[36];
	let ne;
	t[37] === Symbol.for("react.memo_cache_sentinel") ? (ne = { background: `url('${Xc}') center center / cover` }, t[37] = ne) : ne = t[37];
	let re;
	t[38] === Symbol.for("react.memo_cache_sentinel") ? (re = {
		top: 0,
		right: 0,
		bottom: 0,
		width: 240,
		padding: 15,
		background: "hsla(0, 0%, 100%, 0.2)",
		backdropFilter: "blur(10px)",
		boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 16px"
	}, t[38] = re) : re = t[38];
	let ie;
	if (t[39] !== l || t[40] !== a) {
		let e;
		t[42] === l ? e = t[43] : (e = (e) => /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			selected: e.id === l.at(-1),
			icon: e.icon,
			rightIcon: e.minimized ? W : void 0,
			align: "middle left",
			cornerRadius: "0px",
			onClick: () => O(e.id),
			children: e.title
		}, e.id), t[42] = l, t[43] = e), ie = a.map(e), t[39] = l, t[40] = a, t[41] = ie;
	} else ie = t[41];
	let ae;
	t[44] === ie ? ae = t[45] : (ae = /* @__PURE__ */ (0, K.jsx)(q, {
		absolute: !0,
		style: re,
		children: /* @__PURE__ */ (0, K.jsx)(q, {
			padding: "8px 0px",
			fillColor: "content",
			cornerRadius: "2px",
			children: ie
		})
	}), t[44] = ie, t[45] = ae);
	let oe;
	if (t[46] !== l || t[47] !== a) {
		let e;
		t[49] === l ? e = t[50] : (e = (e) => {
			let { id: t, title: n, position: r, size: i, client: a, minimized: o } = e;
			return /* @__PURE__ */ (0, K.jsx)(Yc, {
				id: t,
				title: n,
				position: r,
				size: i,
				order: l.indexOf(t),
				minimized: !!o,
				onUpdate: v,
				onFocus: b,
				onSendToBack: S,
				onRequestClose: w,
				onRequestMinimize: E,
				onLayout: j,
				children: a
			}, t);
		}, t[49] = l, t[50] = e), oe = a.map(e), t[46] = l, t[47] = a, t[48] = oe;
	} else oe = t[48];
	let se;
	t[51] !== ae || t[52] !== oe ? (se = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		fillColor: "panel",
		style: ne,
		children: [ae, oe]
	}), t[51] = ae, t[52] = oe, t[53] = se) : se = t[53];
	let ce;
	return t[54] !== te || t[55] !== se ? (ce = /* @__PURE__ */ (0, K.jsxs)(q, {
		id: "window",
		style: P,
		children: [
			F,
			te,
			se
		]
	}), t[54] = te, t[55] = se, t[56] = ce) : ce = t[56], ce;
}
function nl(e) {
	typeof e == "string" && window.open(e);
}
function rl(e) {
	return e.id;
}
function il(e) {
	return {
		id: crypto.randomUUID(),
		...e
	};
}
// src/components/desktop/clients/about/About.tsx
var al = { color: "var(--primary-color)" };
function ol() {
	let e = (0, G.c)(4), t;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "12px",
		align: "middle center",
		children: [/* @__PURE__ */ (0, K.jsx)(J, {
			select: !0,
			fontSize: "24px",
			children: "React Desktop"
		}), /* @__PURE__ */ (0, K.jsx)(J, {
			select: !0,
			light: !0,
			fontSize: "12px",
			children: "2022 – 2026 Mike Austin"
		})]
	}), e[0] = t) : t = e[0];
	let n;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = { textAlign: "center" }, e[1] = n) : n = e[1];
	let r;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = /* @__PURE__ */ (0, K.jsxs)(J, {
		select: !0,
		innerStyle: n,
		children: [
			"A React-based desktop environment, component library,",
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			"and integrated programming language"
		]
	}), e[2] = r) : r = e[2];
	let i;
	return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		padding: "16px",
		spacing: "24px",
		align: "middle center",
		fillColor: "panel",
		children: [
			t,
			r,
			/* @__PURE__ */ (0, K.jsxs)(q, {
				wrap: !0,
				horizontal: !0,
				spacing: "12px",
				children: [
					/* @__PURE__ */ (0, K.jsx)(J, {
						as: "a",
						href: "https://react.dev",
						target: "_blank",
						textColor: "primary",
						style: al,
						children: "react"
					}),
					/* @__PURE__ */ (0, K.jsx)(J, {
						as: "a",
						href: "https://github.com/GEMTASK/onyx-ui",
						target: "_blank",
						textColor: "primary",
						style: al,
						children: "lucide-react"
					}),
					/* @__PURE__ */ (0, K.jsx)(J, {
						as: "a",
						href: "https://github.com/GEMTASK/onyx-ui",
						target: "_blank",
						textColor: "primary",
						style: al,
						children: "onyx-ui"
					}),
					/* @__PURE__ */ (0, K.jsx)(J, {
						as: "a",
						href: "https://github.com/GEMTASK/onyx-ui",
						target: "_blank",
						textColor: "primary",
						style: al,
						children: "kopi-language"
					})
				]
			})
		]
	}), e[3] = i) : i = e[3], i;
}
// src/components/desktop/clients/calculator/Calculator.tsx
var sl = (e) => {
	let t = (0, G.c)(13), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4]) : ({value: a, children: n, onClick: r, ...i} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a);
	let o;
	t[5] !== r || t[6] !== a ? (o = (e) => {
		r?.(e, a);
	}, t[5] = r, t[6] = a, t[7] = o) : o = t[7];
	let s = o, c;
	t[8] === Symbol.for("react.memo_cache_sentinel") ? (c = {
		minWidth: 40,
		minHeight: 32
	}, t[8] = c) : c = t[8];
	let l;
	return t[9] !== n || t[10] !== s || t[11] !== i ? (l = /* @__PURE__ */ (0, K.jsx)(rt, {
		solid: !0,
		style: c,
		...i,
		onClick: s,
		children: n
	}), t[9] = n, t[10] = s, t[11] = i, t[12] = l) : l = t[12], l;
}, cl = {
	Noop: (e, t) => t,
	Add: (e, t) => e + t,
	Sub: (e, t) => e - t
};
function ll() {
	let e = (0, G.c)(63), [t, n] = d(0), [r, i] = d(0), [a, o] = d(dl), [s, c] = d(!1), l;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
		o(ul), n(0), i(0), c(!0);
	}, e[0] = l) : l = e[0];
	let u = l, f;
	e[1] === s ? f = e[2] : (f = (e, t) => {
		t && (s && (n(0), c(!1)), n((e) => e * 10 + Number(t)));
	}, e[1] = s, e[2] = f);
	let p = f, m;
	e[3] !== t || e[4] !== a || e[5] !== s || e[6] !== r ? (m = (e, l) => {
		if (l) {
			if (s) i(t);
			else {
				let e = a(r, t);
				i(e), n(e);
			}
			o(() => l), c(!0);
		}
	}, e[3] = t, e[4] = a, e[5] = s, e[6] = r, e[7] = m) : m = e[7];
	let h = m, g;
	e[8] !== t || e[9] !== a || e[10] !== s || e[11] !== r ? (g = () => {
		if (!s) {
			let e = a(r, t);
			i(0), n(e), c(!0);
		}
	}, e[8] = t, e[9] = a, e[10] = s, e[11] = r, e[12] = g) : g = e[12];
	let _ = g, v;
	e[13] === p ? v = e[14] : (v = { onClick: p }, e[13] = p, e[14] = v);
	let y = v, b;
	e[15] === t ? b = e[16] : (b = t.toLocaleString(), e[15] = t, e[16] = b);
	let x;
	e[17] === b ? x = e[18] : (x = /* @__PURE__ */ (0, K.jsx)(J, {
		select: !0,
		border: "bottom",
		fontSize: "32px",
		padding: "16px",
		align: "middle right",
		children: b
	}), e[17] = b, e[18] = x);
	let S, C, w, T;
	e[19] === Symbol.for("react.memo_cache_sentinel") ? (C = {
		display: "grid",
		gridTemplateColumns: "repeat(4, 1fr)"
	}, w = /* @__PURE__ */ (0, K.jsx)(sl, {
		onClick: u,
		children: "C"
	}), T = /* @__PURE__ */ (0, K.jsx)(sl, { children: "÷" }), S = /* @__PURE__ */ (0, K.jsx)(sl, { children: "×" }), e[19] = S, e[20] = C, e[21] = w, e[22] = T) : (S = e[19], C = e[20], w = e[21], T = e[22]);
	let E;
	e[23] === h ? E = e[24] : (E = /* @__PURE__ */ (0, K.jsx)(sl, {
		value: cl.Sub,
		onClick: h,
		children: "−"
	}), e[23] = h, e[24] = E);
	let D, O, k;
	e[25] === y ? (D = e[26], O = e[27], k = e[28]) : (D = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 7,
		...y,
		children: "7"
	}), O = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 8,
		...y,
		children: "8"
	}), k = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 9,
		...y,
		children: "9"
	}), e[25] = y, e[26] = D, e[27] = O, e[28] = k);
	let A;
	e[29] === Symbol.for("react.memo_cache_sentinel") ? (A = {
		gridColumnStart: 4,
		gridRow: "2 / 4"
	}, e[29] = A) : A = e[29];
	let j;
	e[30] === h ? j = e[31] : (j = /* @__PURE__ */ (0, K.jsx)(sl, {
		value: cl.Add,
		style: A,
		onClick: h,
		children: "+"
	}), e[30] = h, e[31] = j);
	let M, N, P, F, I, L;
	e[32] === y ? (M = e[33], N = e[34], P = e[35], F = e[36], I = e[37], L = e[38]) : (M = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 4,
		...y,
		children: "4"
	}), N = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 5,
		...y,
		children: "5"
	}), P = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 6,
		...y,
		children: "6"
	}), F = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 1,
		...y,
		children: "1"
	}), I = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 2,
		...y,
		children: "2"
	}), L = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 3,
		...y,
		children: "3"
	}), e[32] = y, e[33] = M, e[34] = N, e[35] = P, e[36] = F, e[37] = I, e[38] = L);
	let R;
	e[39] === Symbol.for("react.memo_cache_sentinel") ? (R = {
		gridColumnStart: 4,
		gridRow: "4 / 6"
	}, e[39] = R) : R = e[39];
	let ee;
	e[40] === _ ? ee = e[41] : (ee = /* @__PURE__ */ (0, K.jsx)(sl, {
		onClick: _,
		style: R,
		children: "="
	}), e[40] = _, e[41] = ee);
	let z;
	e[42] === Symbol.for("react.memo_cache_sentinel") ? (z = { gridColumn: "1 / 3" }, e[42] = z) : z = e[42];
	let B;
	e[43] === y ? B = e[44] : (B = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		value: 0,
		...y,
		style: z,
		children: "0"
	}), e[43] = y, e[44] = B);
	let V;
	e[45] === Symbol.for("react.memo_cache_sentinel") ? (V = /* @__PURE__ */ (0, K.jsx)(sl, {
		bold: !0,
		children: "."
	}), e[45] = V) : V = e[45];
	let H;
	e[46] !== E || e[47] !== D || e[48] !== O || e[49] !== k || e[50] !== j || e[51] !== M || e[52] !== N || e[53] !== P || e[54] !== F || e[55] !== I || e[56] !== L || e[57] !== ee || e[58] !== B ? (H = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		horizontal: !0,
		padding: "8px",
		spacing: "8px",
		fillColor: "panel",
		style: C,
		children: [
			w,
			T,
			S,
			E,
			D,
			O,
			k,
			j,
			M,
			N,
			P,
			F,
			I,
			L,
			ee,
			B,
			V
		]
	}), e[46] = E, e[47] = D, e[48] = O, e[49] = k, e[50] = j, e[51] = M, e[52] = N, e[53] = P, e[54] = F, e[55] = I, e[56] = L, e[57] = ee, e[58] = B, e[59] = H) : H = e[59];
	let U;
	return e[60] !== H || e[61] !== x ? (U = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [x, H]
	}), e[60] = H, e[61] = x, e[62] = U) : U = e[62], U;
}
function ul() {
	return cl.Noop;
}
function dl() {
	return cl.Add;
}
// node_modules/@aws-sdk/checksums/dist-es/submodules/flexible-checksums/constants.js
var fl = {
	WHEN_SUPPORTED: "WHEN_SUPPORTED",
	WHEN_REQUIRED: "WHEN_REQUIRED"
}, pl = fl.WHEN_SUPPORTED, ml = fl.WHEN_SUPPORTED, hl;
(function(e) {
	e.MD5 = "MD5", e.CRC32 = "CRC32", e.CRC32C = "CRC32C", e.CRC64NVME = "CRC64NVME", e.SHA1 = "SHA1", e.SHA256 = "SHA256";
})(hl ||= {});
var gl;
(function(e) {
	e.HEADER = "header", e.TRAILER = "trailer";
})(gl ||= {}), hl.CRC32;
// node_modules/@aws-sdk/core/dist-es/submodules/client/setCredentialFeature.js
function _l(e, t, n) {
	return e.$source ||= {}, e.$source[t] = n, e;
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/setFeature.js
function vl(e, t, n) {
	e.__aws_sdk_context ? e.__aws_sdk_context.features || (e.__aws_sdk_context.features = {}) : e.__aws_sdk_context = { features: {} }, e.__aws_sdk_context.features[t] = n;
}
// node_modules/@smithy/core/dist-es/submodules/serde/util-base64/constants-for-browser.js
var yl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bl = Object.entries(yl).reduce((e, [t, n]) => (e[n] = Number(t), e), {}), xl = yl.split(""), Sl = (e) => {
	let t = e.length / 4 * 3;
	e.slice(-2) === "==" ? t -= 2 : e.slice(-1) === "=" && t--;
	let n = new ArrayBuffer(t), r = new DataView(n);
	for (let t = 0; t < e.length; t += 4) {
		let n = 0, i = 0;
		for (let r = t, a = t + 3; r <= a; r++) if (e[r] !== "=") {
			if (!(e[r] in bl)) throw TypeError(`Invalid character ${e[r]} in base64 string.`);
			n |= bl[e[r]] << (a - r) * 6, i += 6;
		} else n >>= 6;
		let a = t / 4 * 3;
		n >>= i % 8;
		let o = Math.floor(i / 8);
		for (let e = 0; e < o; e++) {
			let t = (o - e - 1) * 8;
			r.setUint8(a + e, (n & 255 << t) >> t);
		}
	}
	return new Uint8Array(n);
}, Cl = (e) => new TextEncoder().encode(e);
// node_modules/@smithy/core/dist-es/submodules/serde/util-base64/toBase64.browser.js
function wl(e) {
	let t;
	t = typeof e == "string" ? Cl(e) : e;
	let n = typeof t == "object" && typeof t.length == "number", r = typeof t == "object" && typeof t.byteOffset == "number" && typeof t.byteLength == "number";
	if (!n && !r) throw Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
	let i = "";
	for (let e = 0; e < t.length; e += 3) {
		let n = 0, r = 0;
		for (let i = e, a = Math.min(e + 3, t.length); i < a; i++) n |= t[i] << (a - i - 1) * 8, r += 8;
		let a = Math.ceil(r / 6);
		n <<= a * 6 - r;
		for (let e = 1; e <= a; e++) {
			let t = (a - e) * 6;
			i += xl[(n & 63 << t) >> t];
		}
		i += "==".slice(0, 4 - a);
	}
	return i;
}
// node_modules/@smithy/core/dist-es/submodules/serde/util-stream/blob/Uint8ArrayBlobAdapter.js
function Tl(e, t, n, r) {
	return class i extends Uint8Array {
		static fromString(e, n = "utf-8") {
			if (typeof e == "string") return n === "base64" ? i.mutate(r(e)) : i.mutate(t(e));
			throw Error(`Unsupported conversion from ${typeof e} to Uint8ArrayBlobAdapter.`);
		}
		static mutate(e) {
			return Object.setPrototypeOf(e, i.prototype), e;
		}
		transformToString(t = "utf-8") {
			return t === "base64" ? n(this) : e(this);
		}
	};
}
// node_modules/@smithy/core/dist-es/submodules/serde/util-utf8/toUtf8.browser.js
var El = (e) => {
	if (typeof e == "string") return e;
	if (typeof e != "object" || typeof e.byteOffset != "number" || typeof e.byteLength != "number") throw Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
	return new TextDecoder("utf-8").decode(e);
}, Dl = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ol(e) {
	return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? () => crypto.randomUUID() : () => {
		let t = /* @__PURE__ */ new Uint8Array(16);
		return e(t), t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128, Dl[t[0]] + Dl[t[1]] + Dl[t[2]] + Dl[t[3]] + "-" + Dl[t[4]] + Dl[t[5]] + "-" + Dl[t[6]] + Dl[t[7]] + "-" + Dl[t[8]] + Dl[t[9]] + "-" + Dl[t[10]] + Dl[t[11]] + Dl[t[12]] + Dl[t[13]] + Dl[t[14]] + Dl[t[15]];
	};
}
// node_modules/@smithy/types/dist-es/endpoint.js
var kl;
(function(e) {
	e.HTTP = "http", e.HTTPS = "https";
})(kl ||= {});
// node_modules/@smithy/types/dist-es/extensions/checksum.js
var Al;
(function(e) {
	e.MD5 = "md5", e.CRC32 = "crc32", e.CRC32C = "crc32c", e.SHA1 = "sha1", e.SHA256 = "sha256";
})(Al ||= {});
// node_modules/@smithy/types/dist-es/middleware.js
var jl = "__smithy_context", Ml = (e) => e.__smithy_context ||= {};
// node_modules/@smithy/core/dist-es/submodules/transport/hasOwn.js
function Nl(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
// node_modules/@smithy/core/dist-es/submodules/transport/httpRequest.js
var Pl = class e {
	method;
	protocol;
	hostname;
	port;
	path;
	query;
	headers;
	username;
	password;
	fragment;
	body;
	constructor(e) {
		this.method = e.method || "GET", this.hostname = e.hostname || "localhost", this.port = e.port, this.query = e.query || {}, this.headers = e.headers || {}, this.body = e.body, this.protocol = e.protocol ? e.protocol.slice(-1) === ":" ? e.protocol : `${e.protocol}:` : "https:", this.path = e.path ? e.path.charAt(0) === "/" ? e.path : `/${e.path}` : "/", this.username = e.username, this.password = e.password, this.fragment = e.fragment;
	}
	static clone(t) {
		let n = new e({
			...t,
			headers: { ...t.headers }
		});
		return n.query &&= Fl(n.query), n;
	}
	static isInstance(e) {
		if (!e) return !1;
		let t = e;
		return "method" in t && "protocol" in t && "hostname" in t && "path" in t && typeof t.query == "object" && typeof t.headers == "object";
	}
	clone() {
		return e.clone(this);
	}
};
function Fl(e) {
	return Object.keys(e).reduce((t, n) => {
		let r = e[n];
		return {
			...t,
			[n]: Array.isArray(r) ? [...r] : r
		};
	}, {});
}
// node_modules/@smithy/core/dist-es/submodules/transport/httpResponse.js
var Il = class {
	statusCode;
	reason;
	headers;
	body;
	constructor(e) {
		this.statusCode = e.statusCode, this.reason = e.reason, this.headers = e.headers || {}, this.body = e.body;
	}
	static isInstance(e) {
		if (!e) return !1;
		let t = e;
		return typeof t.statusCode == "number" && typeof t.headers == "object";
	}
}, Ll = /* @__PURE__ */ RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$"), Rl = (e, t = !1) => {
	if (!t) return Ll.test(e);
	let n = e.split(".");
	for (let e of n) if (!Rl(e)) return !1;
	return !0;
};
// node_modules/@smithy/core/dist-es/submodules/transport/isValidHostname.js
function zl(e) {
	return /^[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(e);
}
// node_modules/@smithy/core/dist-es/submodules/transport/normalizeProvider.js
var Bl = (e) => {
	if (typeof e == "function") return e;
	let t = Promise.resolve(e);
	return () => t;
};
// node_modules/@smithy/core/dist-es/submodules/transport/parseQueryString.js
function Vl(e) {
	let t = {};
	if (e = e.replace(/^\?/, ""), e) for (let n of e.split("&")) {
		let [e, r = null] = n.split("=");
		e = decodeURIComponent(e), r &&= decodeURIComponent(r), e in t ? Array.isArray(t[e]) ? t[e].push(r) : t[e] = [t[e], r] : t[e] = r;
	}
	return t;
}
// node_modules/@smithy/core/dist-es/submodules/transport/parseUrl.js
var Hl = (e) => {
	if (typeof e == "string") return Hl(new URL(e));
	let { hostname: t, pathname: n, port: r, protocol: i, search: a } = e, o;
	return a && (o = Vl(a)), {
		hostname: t,
		port: r ? parseInt(r) : void 0,
		protocol: i,
		path: n,
		query: o
	};
}, Ul = (e) => {
	if (typeof e == "object") {
		if ("url" in e) {
			let t = Hl(e.url);
			if (e.headers) {
				t.headers = {};
				for (let n in e.headers) Nl(e.headers, n) && (t.headers[n.toLowerCase()] = e.headers[n].join(", "));
			}
			return t;
		}
		return e;
	}
	return Hl(e);
}, Wl = (e) => {
	if (e != null) {
		if (typeof e == "string") {
			let t = parseFloat(e);
			if (!Number.isNaN(t)) return String(t) !== String(e) && iu.warn(ru(`Expected number but observed string: ${e}`)), t;
		}
		if (typeof e == "number") return e;
		throw TypeError(`Expected number, got ${typeof e}: ${e}`);
	}
}, Gl = Math.ceil(2 ** 127 * (2 - 2 ** -23)), Kl = (e) => {
	let t = Wl(e);
	if (t !== void 0 && !Number.isNaN(t) && t !== 1e400 && t !== -1e400 && Math.abs(t) > Gl) throw TypeError(`Expected 32-bit float, got ${e}`);
	return t;
}, ql = (e) => {
	if (e != null) {
		if (Number.isInteger(e) && !Number.isNaN(e)) return e;
		throw TypeError(`Expected integer, got ${typeof e}: ${e}`);
	}
}, Jl = (e) => Xl(e, 16), Yl = (e) => Xl(e, 8), Xl = (e, t) => {
	let n = ql(e);
	if (n !== void 0 && Zl(n, t) !== n) throw TypeError(`Expected ${t}-bit integer, got ${e}`);
	return n;
}, Zl = (e, t) => {
	switch (t) {
		case 32: return Int32Array.of(e)[0];
		case 16: return Int16Array.of(e)[0];
		case 8: return Int8Array.of(e)[0];
	}
}, Ql = (e) => Kl(typeof e == "string" ? eu(e) : e), $l = /(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)|(-?Infinity)|(NaN)/g, eu = (e) => {
	let t = e.match($l);
	if (t === null || t[0].length !== e.length) throw TypeError("Expected real number, got implicit NaN");
	return parseFloat(e);
}, tu = (e) => Jl(typeof e == "string" ? eu(e) : e), nu = (e) => Yl(typeof e == "string" ? eu(e) : e), ru = (e) => String(TypeError(e).stack || e).split("\n").slice(0, 5).filter((e) => !e.includes("stackTraceWarning")).join("\n"), iu = { warn: console.warn }, au = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
], ou = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function su(e) {
	let t = e.getUTCFullYear(), n = e.getUTCMonth(), r = e.getUTCDay(), i = e.getUTCDate(), a = e.getUTCHours(), o = e.getUTCMinutes(), s = e.getUTCSeconds(), c = i < 10 ? `0${i}` : `${i}`, l = a < 10 ? `0${a}` : `${a}`, u = o < 10 ? `0${o}` : `${o}`, d = s < 10 ? `0${s}` : `${s}`;
	return `${au[r]}, ${c} ${ou[n]} ${t} ${l}:${u}:${d} GMT`;
}
var cu = /* @__PURE__ */ new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/), lu = /* @__PURE__ */ new RegExp(/^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? GMT$/), uu = /* @__PURE__ */ new RegExp(/^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( [1-9]|\d{2}) (\d{1,2}):(\d{2}):(\d{2})(?:\.(\d+))? (\d{4})$/), du = (e) => {
	if (e == null) return;
	if (typeof e != "string") throw TypeError("RFC-7231 date-times must be expressed as strings");
	let t = cu.exec(e);
	if (t) {
		let [e, n, r, i, a, o, s, c] = t;
		return fu(tu(Su(i)), gu(r), bu(n, "day", 1, 31), {
			hours: a,
			minutes: o,
			seconds: s,
			fractionalMilliseconds: c
		});
	}
	if (t = lu.exec(e), t) {
		let [e, n, r, i, a, o, s, c] = t;
		return hu(fu(pu(i), gu(r), bu(n, "day", 1, 31), {
			hours: a,
			minutes: o,
			seconds: s,
			fractionalMilliseconds: c
		}));
	}
	if (t = uu.exec(e), t) {
		let [e, n, r, i, a, o, s, c] = t;
		return fu(tu(Su(c)), gu(n), bu(r.trimLeft(), "day", 1, 31), {
			hours: i,
			minutes: a,
			seconds: o,
			fractionalMilliseconds: s
		});
	}
	throw TypeError("Invalid RFC-7231 date-time value");
}, fu = (e, t, n, r) => {
	let i = t - 1;
	return vu(e, i, n), new Date(Date.UTC(e, i, n, bu(r.hours, "hour", 0, 23), bu(r.minutes, "minute", 0, 59), bu(r.seconds, "seconds", 0, 60), xu(r.fractionalMilliseconds)));
}, pu = (e) => {
	let t = (/* @__PURE__ */ new Date()).getUTCFullYear(), n = Math.floor(t / 100) * 100 + tu(Su(e));
	return n < t ? n + 100 : n;
}, mu = 15768e8, hu = (e) => e.getTime() - (/* @__PURE__ */ new Date()).getTime() > mu ? new Date(Date.UTC(e.getUTCFullYear() - 100, e.getUTCMonth(), e.getUTCDate(), e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), e.getUTCMilliseconds())) : e, gu = (e) => {
	let t = ou.indexOf(e);
	if (t < 0) throw TypeError(`Invalid month: ${e}`);
	return t + 1;
}, _u = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], vu = (e, t, n) => {
	let r = _u[t];
	if (t === 1 && yu(e) && (r = 29), n > r) throw TypeError(`Invalid day for ${ou[t]} in ${e}: ${n}`);
}, yu = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), bu = (e, t, n, r) => {
	let i = nu(Su(e));
	if (i < n || i > r) throw TypeError(`${t} must be between ${n} and ${r}, inclusive`);
	return i;
}, xu = (e) => e == null ? 0 : Ql("0." + e) * 1e3, Su = (e) => {
	let t = 0;
	for (; t < e.length - 1 && e.charAt(t) === "0";) t++;
	return t === 0 ? e : e.slice(t);
}, Cu = function(e) {
	return Object.assign(new String(e), {
		deserializeJSON() {
			return JSON.parse(String(e));
		},
		toString() {
			return String(e);
		},
		toJSON() {
			return String(e);
		}
	});
};
Cu.from = (e) => e && typeof e == "object" && (e instanceof Cu || "deserializeJSON" in e) ? e : typeof e == "string" || Object.getPrototypeOf(e) === String.prototype ? Cu(String(e)) : Cu(JSON.stringify(e)), Cu.fromObject = Cu.from;
// node_modules/@smithy/core/dist-es/submodules/serde/quote-header.js
function wu(e) {
	return (e.includes(",") || e.includes("\"")) && (e = `"${e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`), e;
}
// node_modules/@smithy/core/dist-es/submodules/serde/schema-serde-lib/schema-date-utils.js
var Tu = "(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:[ne|u?r]?s?day)?", Eu = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)", Du = "(\\d?\\d):(\\d{2}):(\\d{2})(?:\\.(\\d+))?", Ou = "(\\d?\\d)", ku = "(\\d{4})", Au = /* @__PURE__ */ new RegExp(/^(\d{4})-(\d\d)-(\d\d)[tT](\d\d):(\d\d):(\d\d)(\.(\d+))?(([-+]\d\d:\d\d)|[zZ])$/), ju = /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (?:0[1-9]|[12]\d|3[01]) (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) [1-9]\d{3} (?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d GMT$/, Mu = RegExp(`^${Tu}, ${Ou} ${Eu} ${ku} ${Du} GMT$`), Nu = RegExp(`^${Tu}, ${Ou}-${Eu}-(\\d\\d) ${Du} GMT$`), Pu = RegExp(`^${Tu} ${Eu} ( [1-9]|\\d\\d) ${Du} ${ku}$`), Fu = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
], Iu = (e) => {
	if (e == null) return;
	let t = NaN;
	if (typeof e == "number") t = e;
	else if (typeof e == "string") {
		if (!/^-?\d*\.?\d+$/.test(e)) throw TypeError("parseEpochTimestamp - numeric string invalid.");
		t = Number.parseFloat(e);
	} else typeof e == "object" && e.tag === 1 && (t = e.value);
	if (isNaN(t) || Math.abs(t) === 1e400) throw TypeError("Epoch timestamps must be valid finite numbers.");
	return new Date(Math.round(t * 1e3));
}, Lu = (e) => {
	if (e == null) return;
	if (typeof e != "string") throw TypeError("RFC3339 timestamps must be strings");
	let t = Au.exec(e);
	if (!t) throw TypeError(`Invalid RFC3339 timestamp format ${e}`);
	let [, n, r, i, a, o, s, , c, l] = t;
	zu(r, 1, 12), zu(i, 1, 31), zu(a, 0, 23), zu(o, 0, 59), zu(s, 0, 60);
	let u = new Date(Date.UTC(Number(n), Number(r) - 1, Number(i), Number(a), Number(o), Number(s), Number(c) ? Math.round(parseFloat(`0.${c}`) * 1e3) : 0));
	if (u.setUTCFullYear(Number(n)), l.toUpperCase() != "Z") {
		let [, e, t, n] = /([+-])(\d\d):(\d\d)/.exec(l) || [
			void 0,
			"+",
			0,
			0
		], r = e === "-" ? 1 : -1;
		u.setTime(u.getTime() + r * (Number(t) * 60 * 60 * 1e3 + Number(n) * 60 * 1e3));
	}
	return u;
}, Ru = (e) => {
	if (e == null) return;
	if (typeof e != "string") throw TypeError("RFC7231 timestamps must be strings.");
	if (ju.test(e)) return new Date(e);
	let t, n, r, i, a, o, s, c;
	if ((c = Mu.exec(e)) ? [, t, n, r, i, a, o, s] = c : (c = Nu.exec(e)) ? ([, t, n, r, i, a, o, s] = c, r = (Number(r) + 1900).toString()) : (c = Pu.exec(e)) && ([, n, t, i, a, o, s, r] = c), r && o) {
		let e = Date.UTC(Number(r), Fu.indexOf(n), Number(t), Number(i), Number(a), Number(o), s ? Math.round(parseFloat(`0.${s}`) * 1e3) : 0);
		zu(t, 1, 31), zu(i, 0, 23), zu(a, 0, 59), zu(o, 0, 60);
		let c = new Date(e);
		return c.setUTCFullYear(Number(r)), c;
	}
	throw TypeError(`Invalid RFC7231 date-time value ${e}.`);
};
function zu(e, t, n) {
	let r = Number(e);
	if (r < t || r > n) throw Error(`Value ${r} out of range [${t}, ${n}]`);
}
// node_modules/@smithy/core/dist-es/submodules/serde/split-every.js
function Bu(e, t, n) {
	if (n <= 0 || !Number.isInteger(n)) throw Error("Invalid number of delimiters (" + n + ") for splitEvery.");
	let r = e.split(t);
	if (n === 1) return r;
	let i = [], a = "";
	for (let e = 0; e < r.length; e++) a === "" ? a = r[e] : a += t + r[e], (e + 1) % n === 0 && (i.push(a), a = "");
	return a !== "" && i.push(a), i;
}
// node_modules/@smithy/core/dist-es/submodules/serde/split-header.js
var Vu = (e) => {
	let t = e.length, n = [], r = !1, i = !1, a = 0;
	for (let o = 0; o < t; ++o) {
		let t = e[o];
		switch (t) {
			case "\"":
				i || (r = !r);
				break;
			case ",": r || (n.push(e.slice(a, o)), a = o + 1);
		}
		i = t === "\\" && !i;
	}
	return n.push(e.slice(a)), n.map((e) => {
		e = e.trim();
		let t = e.length;
		return t < 2 ? e : e[0] === "\"" && e[t - 1] === "\"" ? (e = e.slice(1, t - 1), e.replace(/\\(["\\])/g, "$1")) : e.replace(/\\"/g, "\"");
	});
}, Hu = /^-?((0|[1-9]\d*)(\.\d+)?|\.\d+)([eE][+-]?\d+)?$/, Uu = class e {
	string;
	type;
	constructor(e, t) {
		if (this.string = e, this.type = t, !Hu.test(e)) throw Error(`@smithy/core/serde - NumericValue string must conform to the Smithy bigDecimal format. Received: "${e}"`);
	}
	toString() {
		return this.string;
	}
	static [Symbol.hasInstance](t) {
		if (!t || typeof t != "object") return !1;
		let n = t;
		return e.prototype.isPrototypeOf(t) || n.type === "bigDecimal" && Hu.test(n.string);
	}
}, Wu = {}, Gu = {};
for (let e = 0; e < 256; e++) {
	let t = e.toString(16).toLowerCase();
	t.length === 1 && (t = `0${t}`), Wu[e] = t, Gu[t] = e;
}
function Ku(e) {
	if (e.length % 2 != 0) throw Error("Hex encoded strings must have an even number length");
	let t = new Uint8Array(e.length / 2);
	for (let n = 0; n < e.length; n += 2) {
		let r = e.slice(n, n + 2).toLowerCase();
		if (r in Gu) t[n / 2] = Gu[r];
		else throw Error(`Cannot decode unrecognized sequence ${r} as hexadecimal`);
	}
	return t;
}
function qu(e) {
	let t = "";
	for (let n = 0; n < e.byteLength; n++) t += Wu[e[n]];
	return t;
}
// node_modules/@smithy/core/dist-es/submodules/serde/util-body-length/calculateBodyLength.browser.js
var Ju = typeof TextEncoder == "function" ? new TextEncoder() : null, Yu = (e) => {
	if (typeof e == "string") {
		if (Ju) return Ju.encode(e).byteLength;
		let t = e.length;
		for (let n = t - 1; n >= 0; n--) {
			let r = e.charCodeAt(n);
			r > 127 && r <= 2047 ? t++ : r > 2047 && r <= 65535 && (t += 2), r >= 56320 && r <= 57343 && n--;
		}
		return t;
	}
	if (typeof e.byteLength == "number") return e.byteLength;
	if (typeof e.size == "number") return e.size;
	throw Error(`Body Length computation failed for ${e}`);
}, Xu = (e) => e instanceof Uint8Array ? e : typeof e == "string" ? Cl(e) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength / Uint8Array.BYTES_PER_ELEMENT) : new Uint8Array(e);
// node_modules/@smithy/core/dist-es/submodules/serde/concatBytes.js
function Zu(e, t) {
	if (t === void 0) {
		t = 0;
		for (let n of e) t += n.byteLength;
	}
	let n = new Uint8Array(t), r = 0;
	for (let t of e) n.set(t, r), r += t.byteLength;
	return n;
}
// node_modules/@smithy/core/dist-es/submodules/serde/is-array-buffer/is-array-buffer.js
var Qu = (e) => typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || Object.prototype.toString.call(e) === "[object ArrayBuffer]", $u = async (e) => void 0, ed = async (e) => {
	let t = e?.Bucket || "";
	if (typeof e.Bucket == "string" && (e.Bucket = t.replace(/#/g, "%23").replace(/\?/g, "%3F")), ad(t)) {
		if (e.ForcePathStyle === !0) throw Error("Path-style addressing cannot be used with ARN buckets");
	} else (!id(t) || t.indexOf(".") !== -1 && !String(e.Endpoint).startsWith("http:") || t.toLowerCase() !== t || t.length < 3) && (e.ForcePathStyle = !0);
	return e.DisableMultiRegionAccessPoints && (e.disableMultiRegionAccessPoints = !0, e.DisableMRAP = !0), e;
}, td = /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/, nd = /(\d+\.){3}\d+/, rd = /\.\./, id = (e) => td.test(e) && !nd.test(e) && !rd.test(e), ad = (e) => {
	let [t, n, r, , , i] = e.split(":"), a = t === "arn" && e.split(":").length >= 6, o = !!(a && n && r && i);
	if (a && !o) throw Error(`Invalid ARN: ${e} was an invalid ARN.`);
	return o;
}, od = (e, t, n, r = !1) => {
	let i = async () => {
		let i;
		return i = r ? n.clientContextParams?.[e] ?? n[e] ?? n[t] : n[e] ?? n[t], typeof i == "function" ? i() : i;
	};
	return e === "credentialScope" || t === "CredentialScope" ? async () => {
		let e = typeof n.credentials == "function" ? await n.credentials() : n.credentials;
		return e?.credentialScope ?? e?.CredentialScope;
	} : e === "accountId" || t === "AccountId" ? async () => {
		let e = typeof n.credentials == "function" ? await n.credentials() : n.credentials;
		return e?.accountId ?? e?.AccountId;
	} : e === "endpoint" || t === "endpoint" ? async () => {
		if (n.isCustomEndpoint === !1) return;
		let e = await i();
		if (e && typeof e == "object") {
			if ("url" in e) return e.url.href;
			if ("hostname" in e) {
				let { protocol: t, hostname: n, port: r, path: i } = e;
				return `${t}//${n}${r ? ":" + r : ""}${i}`;
			}
		}
		return e;
	} : i;
};
// node_modules/@smithy/core/dist-es/submodules/endpoints/middleware-endpoint/adaptors/getEndpointFromInstructions.js
function sd(e) {
	return async (t, n, r, i) => {
		if (!r.isCustomEndpoint && !r.ignoreConfiguredEndpointUrls) {
			let t;
			t = r.serviceConfiguredEndpoint ? await r.serviceConfiguredEndpoint() : await e(r.serviceId), t && (r.endpoint = () => Promise.resolve(Ul(t)), r.isCustomEndpoint = !0, i?.logger?.debug?.(`@smithy/core/endpoints - resolved endpoint from config: ${t}`));
		}
		let a = await cd(t, n, r);
		if (typeof r.endpointProvider != "function") throw Error("config.endpointProvider is not set.");
		let o = r.endpointProvider(a, i);
		if (r.isCustomEndpoint && r.endpoint) {
			let e = await r.endpoint();
			if (e?.headers) {
				o.headers ??= {};
				for (let [t, n] of Object.entries(e.headers)) o.headers[t] = Array.isArray(n) ? n : [n];
			}
		}
		return o;
	};
}
var cd = async (e, t, n) => {
	let r = {}, i = t?.getEndpointParameterInstructions?.() || {};
	for (let [t, a] of Object.entries(i)) switch (a.type) {
		case "staticContextParams":
			r[t] = a.value;
			break;
		case "contextParams":
			r[t] = e[a.name];
			break;
		case "clientContextParams":
		case "builtInParams":
			r[t] = await od(a.name, t, n, a.type !== "builtInParams")();
			break;
		case "operationContextParams":
			r[t] = a.get(e);
			break;
		default: throw Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(a));
	}
	return Object.keys(i).length === 0 && Object.assign(r, n), String(n.serviceId).toLowerCase() === "s3" && await ed(r), r;
};
// node_modules/@smithy/core/dist-es/submodules/endpoints/middleware-endpoint/endpointMiddleware.js
function ld(e, t, n) {
	e.__smithy_context ? e.__smithy_context.features || (e.__smithy_context.features = {}) : e.__smithy_context = { features: {} }, e.__smithy_context.features[t] = n;
}
function ud(e) {
	let t = sd(e);
	return ({ config: e, instructions: n }) => (r, i) => async (a) => {
		e.isCustomEndpoint && ld(i, "ENDPOINT_OVERRIDE", "N");
		let o = await t(a.input, { getEndpointParameterInstructions() {
			return n;
		} }, { ...e }, i);
		i.endpointV2 = o, i.authSchemes = o.properties?.authSchemes;
		let s = i.authSchemes?.[0];
		if (s) {
			i.signing_region = s.signingRegion, i.signing_service = s.signingName;
			let e = Ml(i)?.selectedHttpAuthScheme?.httpAuthOption;
			e && (e.signingProperties = Object.assign(e.signingProperties || {}, {
				signing_region: s.signingRegion,
				signingRegion: s.signingRegion,
				signing_service: s.signingName,
				signingName: s.signingName,
				signingRegionSet: s.signingRegionSet
			}, s.properties));
		}
		return r({ ...a });
	};
}
var dd = {
	step: "serialize",
	tags: [
		"ENDPOINT_PARAMETERS",
		"ENDPOINT_V2",
		"ENDPOINT"
	],
	name: "endpointV2Middleware",
	override: !0,
	relation: "before",
	toMiddleware: {
		name: "serializerMiddleware",
		step: "serialize",
		tags: ["SERIALIZER"],
		override: !0
	}.name
};
function fd(e) {
	let t = ud(e);
	return (e, n) => ({ applyToStack: (r) => {
		r.addRelativeTo(t({
			config: e,
			instructions: n
		}), dd);
	} });
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/middleware-endpoint/resolveEndpointConfig.js
function pd(e) {
	return (t) => {
		let n = t.tls ?? !0, { endpoint: r, useDualstackEndpoint: i, useFipsEndpoint: a } = t, o = Object.assign(t, {
			endpoint: r == null ? void 0 : async () => Ul(await Bl(r)()),
			tls: n,
			isCustomEndpoint: !!r,
			useDualstackEndpoint: Bl(i ?? !1),
			useFipsEndpoint: Bl(a ?? !1),
			ignoreConfiguredEndpointUrls: !!t.ignoreConfiguredEndpointUrls
		}), s;
		return o.serviceConfiguredEndpoint = async () => (t.serviceId && !s && (s = e(t.serviceId)), s), o;
	};
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/bdd/BinaryDecisionDiagram.js
var md = class e {
	nodes;
	root;
	conditions;
	results;
	constructor(e, t, n, r) {
		this.nodes = e, this.root = t, this.conditions = n, this.results = r;
	}
	static from(t, n, r, i) {
		return new e(t, n, r, i);
	}
}, hd = class {
	capacity;
	data = /* @__PURE__ */ new Map();
	parameters = [];
	constructor({ size: e, params: t }) {
		this.capacity = e ?? 50, t && (this.parameters = t);
	}
	get(e, t) {
		let n = this.hash(e);
		if (n === !1) return t();
		if (!this.data.has(n)) {
			if (this.data.size > this.capacity + 10) {
				let e = this.data.keys(), t = 0;
				for (;;) {
					let { value: n, done: r } = e.next();
					if (this.data.delete(n), r || ++t > 10) break;
				}
			}
			this.data.set(n, t());
		}
		return this.data.get(n);
	}
	size() {
		return this.data.size;
	}
	hash(e) {
		let t = "", { parameters: n } = this;
		if (n.length === 0) return !1;
		for (let r of n) {
			let n = e[r], i = n == null ? "\0" : String(n);
			if (i.includes("|;")) return !1;
			t += i + "|;";
		}
		return t;
	}
}, gd = class extends Error {
	constructor(e) {
		super(e), this.name = "EndpointError";
	}
}, _d = "endpoints";
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/debug/toDebugString.js
function vd(e) {
	return typeof e != "object" || !e ? e : "ref" in e ? `$${vd(e.ref)}` : "fn" in e ? `${e.fn}(${(e.argv || []).map(vd).join(", ")})` : JSON.stringify(e, null, 2);
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/utils/customEndpointFunctions.js
var yd = {}, bd = (e, t) => e === t;
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/lib/coalesce.js
function xd(...e) {
	for (let t of e) if (t != null) return t;
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/lib/getAttrPathList.js
var Sd = (e) => {
	let t = e.split("."), n = [];
	for (let r of t) {
		let t = r.indexOf("[");
		if (t !== -1) {
			if (r.indexOf("]") !== r.length - 1) throw new gd(`Path: '${e}' does not end with ']'`);
			let i = r.slice(t + 1, -1);
			if (Number.isNaN(parseInt(i))) throw new gd(`Invalid array index: '${i}' in path: '${e}'`);
			t !== 0 && n.push(r.slice(0, t)), n.push(i);
		} else n.push(r);
	}
	return n;
}, Cd = (e, t) => Sd(t).reduce((n, r) => {
	if (typeof n != "object") throw new gd(`Index '${r}' in '${t}' not found in '${JSON.stringify(e)}'`);
	if (Array.isArray(n)) {
		let e = parseInt(r);
		return n[e < 0 ? n.length + e : e];
	}
	return n[r];
}, e), wd = (e) => e != null;
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/lib/ite.js
function Td(e, t, n) {
	return e ? t : n;
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/lib/not.js
var Ed = (e) => !e, Dd = /* @__PURE__ */ RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$"), Od = (e) => Dd.test(e) || e.startsWith("[") && e.endsWith("]"), kd = {
	[kl.HTTP]: 80,
	[kl.HTTPS]: 443
}, Ad = (e) => {
	let t = (() => {
		try {
			if (e instanceof URL) return e;
			if (typeof e == "object" && "hostname" in e) {
				let { hostname: t, port: n, protocol: r = "", path: i = "", query: a = {} } = e, o = new URL(`${r}//${t}${n ? `:${n}` : ""}${i}`);
				return o.search = Object.entries(a).map(([e, t]) => `${e}=${t}`).join("&"), o;
			}
			return new URL(e);
		} catch {
			return null;
		}
	})();
	if (!t) return console.error(`Unable to parse ${JSON.stringify(e)} as a whatwg URL.`), null;
	let n = t.href, { host: r, hostname: i, pathname: a, protocol: o, search: s } = t;
	if (s) return null;
	let c = o.slice(0, -1);
	if (!Object.values(kl).includes(c)) return null;
	let l = Od(i);
	return {
		scheme: c,
		authority: `${r}${n.includes(`${r}:${kd[c]}`) || typeof e == "string" && e.includes(`${r}:${kd[c]}`) ? `:${kd[c]}` : ""}`,
		path: a,
		normalizedPath: a.endsWith("/") ? a : `${a}/`,
		isIp: l
	};
};
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/lib/split.js
function jd(e, t, n) {
	if (n === 1) return [e];
	if (e === "") return [""];
	let r = e.split(t);
	return n === 0 ? r : r.slice(0, n - 1).concat(r.slice(1).join(t));
}
// node_modules/@smithy/core/dist-es/submodules/endpoints/util-endpoints/utils/endpointFunctions.js
var Md = {
	booleanEquals: bd,
	coalesce: xd,
	getAttr: Cd,
	isSet: wd,
	isValidHostLabel: Rl,
	ite: Td,
	not: Ed,
	parseURL: Ad,
	split: jd,
	stringEquals: (e, t) => e === t,
	substring: (e, t, n, r) => e == null || t >= n || e.length < n || /[^\u0000-\u007f]/.test(e) ? null : r ? e.substring(e.length - n, e.length - t) : e.substring(t, n),
	uriEncode: (e) => encodeURIComponent(e).replace(/[!*'()]/g, (e) => `%${e.charCodeAt(0).toString(16).toUpperCase()}`)
}, Nd = (e, t) => {
	let n = [], { referenceRecord: r, endpointParams: i } = t, a = 0;
	for (; a < e.length;) {
		let t = e.indexOf("{", a);
		if (t === -1) {
			n.push(e.slice(a));
			break;
		}
		n.push(e.slice(a, t));
		let o = e.indexOf("}", t);
		if (o === -1) {
			n.push(e.slice(t));
			break;
		}
		e[t + 1] === "{" && e[o + 1] === "}" && (n.push(e.slice(t + 1, o)), a = o + 2);
		let s = e.substring(t + 1, o);
		if (s.includes("#")) {
			let [e, t] = s.split("#");
			n.push(Cd(r[e] ?? i[e], t));
		} else n.push(r[s] ?? i[s]);
		a = o + 1;
	}
	return n.join("");
}, Pd = ({ ref: e }, t) => t.referenceRecord[e] ?? t.endpointParams[e], Fd = (e, t, n) => {
	if (typeof e == "string") return Nd(e, n);
	if (e.fn) return Ld.callFunction(e, n);
	if (e.ref) return Pd(e, n);
	throw new gd(`'${t}': ${String(e)} is not a string, function or reference.`);
}, Id = ({ fn: e, argv: t }, n) => {
	let r = Array(t.length);
	for (let e = 0; e < r.length; ++e) {
		let i = t[e];
		typeof i == "boolean" || typeof i == "number" ? r[e] = i : r[e] = Ld.evaluateExpression(i, "arg", n);
	}
	let i = e.indexOf(".");
	if (i !== -1) {
		let t = yd[e.slice(0, i)]?.[e.slice(i + 1)];
		if (typeof t == "function") return t(...r);
	}
	let a = Md[e];
	if (typeof a == "function") return a(...r);
	throw Error(`function ${e} not loaded in endpointFunctions.`);
}, Ld = {
	evaluateExpression: Fd,
	callFunction: Id
}, Rd = (e, t) => {
	let { assign: n } = e;
	if (n && n in t.referenceRecord) throw new gd(`'${n}' is already defined in Reference Record.`);
	let r = Id(e, t);
	t.logger?.debug?.(`${_d} evaluateCondition: ${vd(e)} = ${vd(r)}`);
	let i = r === "" || !!r;
	return n == null ? { result: i } : {
		result: i,
		toAssign: {
			name: n,
			value: r
		}
	};
}, zd = (e, t) => Object.entries(e ?? {}).reduce((e, [n, r]) => (e[n] = r.map((e) => {
	let r = Fd(e, "Header value entry", t);
	if (typeof r != "string") throw new gd(`Header '${n}' value '${r}' is not a string`);
	return r;
}), e), {}), Bd = (e, t) => Object.entries(e).reduce((e, [n, r]) => (e[n] = Hd.getEndpointProperty(r, t), e), {}), Vd = (e, t) => {
	if (Array.isArray(e)) return e.map((e) => Vd(e, t));
	switch (typeof e) {
		case "string": return Nd(e, t);
		case "object":
			if (e === null) throw new gd(`Unexpected endpoint property: ${e}`);
			return Hd.getEndpointProperties(e, t);
		case "boolean": return e;
		default: throw new gd(`Unexpected endpoint property type: ${typeof e}`);
	}
}, Hd = {
	getEndpointProperty: Vd,
	getEndpointProperties: Bd
}, Ud = (e, t) => {
	let n = Fd(e, "Endpoint URL", t);
	if (typeof n == "string") try {
		return new URL(n);
	} catch (e) {
		throw console.error(`Failed to construct URL with ${n}`, e), e;
	}
	throw new gd(`Endpoint URL must be a string, got ${typeof n}`);
}, Wd = 1e8, Gd = (e, t) => {
	let { nodes: n, root: r, results: i, conditions: a } = e, o = r, s = {}, c = {
		referenceRecord: s,
		endpointParams: t.endpointParams,
		logger: t.logger
	};
	for (; o !== 1 && o !== -1 && o < Wd;) {
		let e = 3 * (Math.abs(o) - 1), [t, r, i] = [
			n[e],
			n[e + 1],
			n[e + 2]
		], [l, u, d] = a[t], f = Rd({
			fn: l,
			assign: d,
			argv: u
		}, c);
		if (f.toAssign) {
			let { name: e, value: t } = f.toAssign;
			s[e] = t;
		}
		o = o >= 0 === f.result ? r : i;
	}
	if (o >= Wd) {
		let e = i[o - Wd];
		if (e[0] === -1) {
			let [, t] = e;
			throw new gd(Fd(t, "Error", c));
		}
		let [t, n, r] = e;
		return {
			url: Ud(t, c),
			properties: Bd(n, c),
			headers: zd(r ?? {}, c)
		};
	}
	throw new gd("No matching endpoint.");
}, Kd = pd($u);
ud($u);
var qd = fd($u), Jd = (e) => typeof ReadableStream == "function" && (e?.constructor?.name === ReadableStream.name || e instanceof ReadableStream), Yd = (e) => typeof Blob == "function" && (e?.constructor?.name === Blob.name || e instanceof Blob), Xd = (e, t) => {
	let { base64Encoder: n, bodyLengthChecker: r, checksumAlgorithmFn: i, checksumLocationName: a, streamHasher: o } = t, s = n !== void 0 && r !== void 0 && i !== void 0 && a !== void 0 && o !== void 0, c = s ? o(i, e) : void 0;
	Promise.resolve(c).catch(() => {});
	let l = e.getReader();
	return new ReadableStream({ async pull(e) {
		let { value: t, done: i } = await l.read();
		if (i) {
			if (e.enqueue("0\r\n"), s) {
				let t = n(await c);
				e.enqueue(`${a}:${t}\r\n`), e.enqueue("\r\n");
			}
			e.close();
		} else e.enqueue(`${(r(t) || 0).toString(16)}\r\n${t}\r\n`);
	} });
}, Zd = async (e) => Yd(e) ? Qd(e) : $d(e);
async function Qd(e) {
	return e.arrayBuffer().then((e) => new Uint8Array(e));
}
async function $d(e) {
	let t = [], n = e.getReader(), r = 0;
	for (;;) {
		let { done: e, value: i } = await n.read();
		if (i && (t.push(i), r += i.length), e) break;
	}
	return Zu(t, r);
}
// node_modules/@smithy/core/dist-es/submodules/serde/util-stream/sdk-stream-mixin.browser.js
var ef = "The stream has already been transformed.", tf = (e) => {
	if (!nf(e) && !Jd(e)) {
		let t = e?.__proto__?.constructor?.name || e;
		throw Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${t}`);
	}
	let t = !1, n = async () => {
		if (t) throw Error(ef);
		return t = !0, await Zd(e);
	}, r = (e) => {
		if (typeof e.stream != "function") throw Error("Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.\nIf you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body");
		return e.stream();
	};
	return Object.assign(e, {
		transformToByteArray: n,
		transformToString: async (e) => {
			let t = await n();
			if (e === "base64") return wl(t);
			if (e === "hex") return qu(t);
			if (e === void 0 || e === "utf8" || e === "utf-8") return El(t);
			if (typeof TextDecoder == "function") return new TextDecoder(e).decode(t);
			throw Error("TextDecoder is not available, please make sure polyfill is provided.");
		},
		transformToWebStream: () => {
			if (t) throw Error(ef);
			if (t = !0, nf(e)) return r(e);
			if (Jd(e)) return e;
			throw Error(`Cannot transform payload to web stream, got ${e}`);
		}
	});
}, nf = (e) => typeof Blob == "function" && e instanceof Blob;
// node_modules/@smithy/core/dist-es/submodules/serde/writeKey.js
function rf(e) {
	Object.defineProperty(e, "__proto__", {
		value: void 0,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
// node_modules/@smithy/core/dist-es/submodules/serde/index.browser.js
var af = class extends Tl(El, Cl, wl, Sl) {}, of = Ol((e) => crypto.getRandomValues(e)), sf = of, cf = async (e = /* @__PURE__ */ new Uint8Array(), t) => {
	if (e instanceof Uint8Array) return af.mutate(e);
	if (!e) return af.mutate(/* @__PURE__ */ new Uint8Array());
	let n = t.streamCollector(e);
	return af.mutate(await n);
};
// node_modules/@smithy/core/dist-es/submodules/protocols/extended-encode-uri-component.js
function lf(e) {
	return /^[\w.~-]+$/.test(e) ? e : encodeURIComponent(e).replace(/[!'()*]/g, function(e) {
		return "%" + e.charCodeAt(0).toString(16).toUpperCase();
	});
}
// node_modules/@smithy/core/dist-es/submodules/schema/deref.js
var uf = (e) => typeof e == "function" ? e() : e, df = (e, t, n, r, i) => ({
	name: t,
	namespace: e,
	traits: n,
	input: r,
	output: i
}), ff = (e) => (t, n) => async (r) => {
	let { response: i } = await t(r), { operationSchema: a } = Ml(n), [, o, s, c, l, u] = a ?? [];
	try {
		return {
			response: i,
			output: await e.protocol.deserializeResponse(df(o, s, c, l, u), {
				...e,
				...n
			}, i)
		};
	} catch (e) {
		if (Object.defineProperty(e, "$response", {
			value: i,
			enumerable: !1,
			writable: !1,
			configurable: !1
		}), !("$metadata" in e)) {
			let t = "Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.";
			try {
				e.message += "\n  " + t;
			} catch {
				!n.logger || n.logger?.constructor?.name === "NoOpLogger" ? console.warn(t) : n.logger?.warn?.(t);
			}
			e.$responseBodyText !== void 0 && e.$response && (e.$response.body = e.$responseBodyText);
			try {
				if (Il.isInstance(i)) {
					let { headers: t = {}, statusCode: n } = i, r = Object.entries(t);
					e.$metadata = {
						httpStatusCode: n,
						requestId: pf(/^x-[\w-]+-request-?id$/, r),
						extendedRequestId: pf(/^x-[\w-]+-id-2$/, r),
						cfId: pf(/^x-[\w-]+-cf-id$/, r)
					};
				}
			} catch {}
		}
		throw e;
	}
}, pf = (e, t) => (t.find(([t]) => t.match(e)) || [void 0, void 0])[1], mf = (e) => (t, n) => async (r) => {
	let { operationSchema: i } = Ml(n), [, a, o, s, c, l] = i ?? [], u = n.endpointV2 ? async () => Ul(n.endpointV2) : e.endpoint, d = await e.protocol.serializeRequest(df(a, o, s, c, l), r.input, {
		...e,
		...n,
		endpoint: u
	});
	return t({
		...r,
		request: d
	});
}, hf = {
	name: "deserializerMiddleware",
	step: "deserialize",
	tags: ["DESERIALIZER"],
	override: !0
}, gf = {
	name: "serializerMiddleware",
	step: "serialize",
	tags: ["SERIALIZER"],
	override: !0
};
function _f(e) {
	return { applyToStack: (t) => {
		t.add(mf(e), gf), t.add(ff(e), hf), e.protocol.setSerdeContext(e);
	} };
}
// node_modules/@smithy/core/dist-es/submodules/schema/schemas/translateTraits.js
var vf = [];
function yf(e) {
	if (typeof e == "object") return e;
	if (e |= 0, vf[e]) return vf[e];
	let t = {}, n = 0;
	for (let r of [
		"httpLabel",
		"idempotent",
		"idempotencyToken",
		"sensitive",
		"httpPayload",
		"httpResponseCode",
		"httpQueryParams"
	]) (e >> n++ & 1) == 1 && (t[r] = 1);
	return vf[e] = t;
}
// node_modules/@smithy/core/dist-es/submodules/schema/schemas/NormalizedSchema.js
var bf = {
	it: Symbol.for("@smithy/nor-struct-it"),
	ns: Symbol.for("@smithy/ns")
}, xf = [], Sf = {}, Cf = class e {
	ref;
	memberName;
	static symbol = Symbol.for("@smithy/nor");
	symbol = e.symbol;
	name;
	schema;
	_isMemberSchema;
	traits;
	memberTraits;
	normalizedTraits;
	constructor(t, n) {
		this.ref = t, this.memberName = n;
		let r = [], i = t, a = t;
		for (this._isMemberSchema = !1; Tf(i);) r.push(i[1]), i = i[0], a = uf(i), this._isMemberSchema = !0;
		if (r.length > 0) {
			this.memberTraits = {};
			for (let e = r.length - 1; e >= 0; --e) {
				let t = r[e];
				Object.assign(this.memberTraits, yf(t));
			}
		} else this.memberTraits = 0;
		if (a instanceof e) {
			let e = this.memberTraits;
			Object.assign(this, a), this.memberTraits = Object.assign({}, e, a.getMemberTraits(), this.getMemberTraits()), this.normalizedTraits = void 0, this.memberName = n ?? a.memberName;
		} else if (this.schema = uf(a), Ef(this.schema) ? (this.name = `${this.schema[1]}#${this.schema[2]}`, this.traits = this.schema[3]) : (this.name = this.memberName ?? String(a), this.traits = 0), this._isMemberSchema && !n) throw Error(`@smithy/core/schema - NormalizedSchema member init ${this.getName(!0)} missing member name.`);
	}
	static [Symbol.hasInstance](e) {
		let t = this.prototype.isPrototypeOf(e);
		return !t && typeof e == "object" && e ? e.symbol === this.symbol : t;
	}
	static of(t) {
		let n = typeof t == "function" || typeof t == "object" && !!t;
		if (typeof t == "number") {
			if (xf[t]) return xf[t];
		} else if (typeof t == "string") {
			if (Sf[t]) return Sf[t];
		} else if (n && t[bf.ns]) return t[bf.ns];
		let r = uf(t);
		if (r instanceof e) return r;
		if (Tf(r)) {
			let [n, i] = r;
			if (n instanceof e) return Object.assign(n.getMergedTraits(), yf(i)), n;
			throw Error(`@smithy/core/schema - may not init unwrapped member schema=${JSON.stringify(t, null, 2)}.`);
		}
		let i = new e(r);
		return n ? t[bf.ns] = i : typeof r == "string" ? Sf[r] = i : typeof r == "number" ? xf[r] = i : i;
	}
	getSchema() {
		let e = this.schema;
		return Array.isArray(e) && e[0] === 0 ? e[4] : e;
	}
	getName(e = !1) {
		let { name: t } = this;
		return !e && t && t.includes("#") ? t.split("#")[1] : t || void 0;
	}
	getMemberName() {
		return this.memberName;
	}
	isMemberSchema() {
		return this._isMemberSchema;
	}
	isListSchema() {
		let e = this.getSchema();
		return typeof e == "number" ? e >= 64 && e < 128 : e[0] === 1;
	}
	isMapSchema() {
		let e = this.getSchema();
		return typeof e == "number" ? e >= 128 && e <= 255 : e[0] === 2;
	}
	isStructSchema() {
		let e = this.getSchema();
		if (typeof e != "object") return !1;
		let t = e[0];
		return t === 3 || t === -3 || t === 4;
	}
	isUnionSchema() {
		let e = this.getSchema();
		return typeof e == "object" && e[0] === 4;
	}
	isBlobSchema() {
		let e = this.getSchema();
		return e === 21 || e === 42;
	}
	isTimestampSchema() {
		let e = this.getSchema();
		return typeof e == "number" && e >= 4 && e <= 7;
	}
	isUnitSchema() {
		return this.getSchema() === "unit";
	}
	isDocumentSchema() {
		return this.getSchema() === 15;
	}
	isStringSchema() {
		return this.getSchema() === 0;
	}
	isBooleanSchema() {
		return this.getSchema() === 2;
	}
	isNumericSchema() {
		return this.getSchema() === 1;
	}
	isBigIntegerSchema() {
		return this.getSchema() === 17;
	}
	isBigDecimalSchema() {
		return this.getSchema() === 19;
	}
	isStreaming() {
		let { streaming: e } = this.getMergedTraits();
		return !!e || this.getSchema() === 42;
	}
	isIdempotencyToken() {
		return !!this.getMergedTraits().idempotencyToken;
	}
	getMergedTraits() {
		return this.normalizedTraits ??= {
			...this.getOwnTraits(),
			...this.getMemberTraits()
		};
	}
	getMemberTraits() {
		return yf(this.memberTraits);
	}
	getOwnTraits() {
		return yf(this.traits);
	}
	getKeySchema() {
		let [e, t] = [this.isDocumentSchema(), this.isMapSchema()];
		if (!e && !t) throw Error(`@smithy/core/schema - cannot get key for non-map: ${this.getName(!0)}`);
		let n = this.getSchema();
		return wf([e ? 15 : n[4] ?? 0, 0], "key");
	}
	getValueSchema() {
		let e = this.getSchema(), [t, n, r] = [
			this.isDocumentSchema(),
			this.isMapSchema(),
			this.isListSchema()
		], i = typeof e == "number" ? 63 & e : e && typeof e == "object" && (n || r) ? e[3 + e[0]] : t ? 15 : void 0;
		if (i != null) return wf([i, 0], n ? "value" : "member");
		throw Error(`@smithy/core/schema - ${this.getName(!0)} has no value member.`);
	}
	getMemberSchema(e) {
		let t = this.getSchema();
		if (this.isStructSchema() && t[4].includes(e)) {
			let n = t[4].indexOf(e), r = t[5][n];
			return wf(Tf(r) ? r : [r, 0], e);
		}
		if (this.isDocumentSchema()) return wf([15, 0], e);
		throw Error(`@smithy/core/schema - ${this.getName(!0)} has no member=${e}.`);
	}
	getMemberSchemas() {
		let e = {};
		try {
			for (let [t, n] of this.structIterator()) e[t] = n;
		} catch {}
		return e;
	}
	getEventStreamMember() {
		if (this.isStructSchema()) {
			for (let [e, t] of this.structIterator()) if (t.isStreaming() && t.isStructSchema()) return e;
		}
		return "";
	}
	*structIterator() {
		if (this.isUnitSchema()) return;
		if (!this.isStructSchema()) throw Error("@smithy/core/schema - cannot iterate non-struct schema.");
		let e = this.getSchema(), t = e[4].length, n = e[bf.it];
		if (n && t === n.length) yield* n;
		else {
			n = Array(t);
			for (let r = 0; r < t; ++r) {
				let t = e[4][r], i = wf([e[5][r], 0], t);
				yield n[r] = [t, i];
			}
			e[bf.it] = n;
		}
	}
};
function wf(e, t) {
	return e instanceof Cf ? Object.assign(e, {
		memberName: t,
		_isMemberSchema: !0
	}) : new Cf(e, t);
}
var Tf = (e) => Array.isArray(e) && e.length === 2, Ef = (e) => Array.isArray(e) && e.length >= 5, Df = class e {
	namespace;
	schemas;
	exceptions;
	static registries = /* @__PURE__ */ new Map();
	constructor(t, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map()) {
		this.namespace = t, this.schemas = n, this.exceptions = r, e.registries.has(t) || e.registries.set(t, this);
	}
	static for(t) {
		return e.registries.get(t) ?? new e(t);
	}
	copyFrom(e) {
		let { schemas: t, exceptions: n } = this;
		for (let [n, r] of e.schemas) t.has(n) || t.set(n, r);
		for (let [t, r] of e.exceptions) n.has(t) || n.set(t, r);
	}
	register(t, n) {
		let r = this.normalizeShapeId(t);
		for (let t of [this, e.for(r.split("#")[0])]) t.schemas.has(r) || t.schemas.set(r, n);
	}
	getSchema(e) {
		let t = this.normalizeShapeId(e);
		if (!this.schemas.has(t)) {
			if (!e.includes("#")) {
				let t = "#" + e, n = [];
				for (let [e, r] of this.schemas.entries()) e.endsWith(t) && n.push(r);
				if (n.length === 1) return n[0];
			}
			throw Error(`@smithy/core/schema - schema not found for ${t}`);
		}
		return this.schemas.get(t);
	}
	registerError(t, n) {
		let r = t, i = r[1], a = i + "#" + r[2];
		n.hasOwnProperty?.("shapeId") || (n.shapeId = a);
		for (let t of [this, e.for(i)]) !t.schemas.has(a) && !t.exceptions.has(r) && (t.schemas.set(a, r), t.exceptions.set(r, n));
	}
	getErrorCtor(t) {
		let n = t;
		return this.exceptions.has(n) ? this.exceptions.get(n) : e.for(n[1]).exceptions.get(n);
	}
	getBaseException() {
		for (let e of this.exceptions.keys()) if (Array.isArray(e)) {
			let [, t, n] = e, r = t + "#" + n;
			if (r.startsWith("smithy.ts.sdk.synthetic.") && r.endsWith("ServiceException")) return e;
		}
	}
	find(e) {
		for (let t of this.schemas.values()) if (e(t)) return t;
	}
	clear() {
		this.schemas.clear(), this.exceptions.clear();
	}
	normalizeShapeId(e) {
		return e.includes("#") ? e : this.namespace + "#" + e;
	}
}, Of = Symbol.for("@smithy/schema-x"), kf = class e extends Cf {
	static identity = Symbol.for("@smithy/HttpBindingNormalizedSchema");
	identity = e.identity;
	bindings;
	constructor(e) {
		super(e);
	}
	static of(t) {
		let n = Cf.of(t);
		if (n.identity === e.identity) return n;
		let r = n.isMemberSchema() ? n : n.getSchema(), i = typeof r == "object" && r ? r : n;
		return i[Of] ??= new e(n);
	}
	getHttpBindingLocation(e) {
		return e.httpPayload ? 36 : e.httpLabel ? 33 : e.httpHeader ? 38 : typeof e.httpPrefixHeaders == "string" ? 39 : e.httpQuery ? 34 : e.httpQueryParams ? 35 : e.httpResponseCode ? 37 : 32;
	}
	getHttpBindingValue(e, t, n = !1) {
		let r = this.getSchema(), i = typeof r == "number" ? r & 255 : this.isListSchema() ? 64 : 255, a = e & 7, o = t.mediaType ? t.mediaType === "application/json" || t.mediaType.endsWith("+json") ? 2 : 1 : 0, s = t.streaming || i === 42 ? this.isStructSchema() ? 2 : 1 : 0, c = i >= 4 && i <= 7 ? a >= 6 ? 2 : +(a > 0 && a < 4) : 0, l = i | o << 8 | !!t.idempotencyToken << 10 | s << 11 | !!t.sparse << 13 | c << 14 | !!t.hostLabel << 17 | (e === 36 && typeof r != "object") << 18, u = i & 192, d = a & 2 && (u === 64 || !n && a & 1) ? this.getHttpBindingCollectionValue(e, t) : void 0, f = (d?.[1] ?? 0) & 255;
		return l |= (a >= 6 && (f === 4 || f === 6)) << 16, [
			this,
			l,
			d
		];
	}
	getHttpBindingCollectionValue(t, n = this.getMergedTraits()) {
		let r = e.of(this.getValueSchema());
		return r.getHttpBindingValue(t, {
			...r.getMergedTraits(),
			...n
		}, !0);
	}
	getHttpBindings() {
		let e = this.getSchema();
		return typeof e != "object" || !e ? Nf : this.bindings ??= Af(this);
	}
}, Af = (e) => {
	let t = [], n = [], r = [], i = [], a = [], o = {}, s = {}, c = [], l = {
		headers: s,
		prefixHeaders: c
	}, u = {
		request: {
			memberBindings: a,
			byName: o
		},
		response: {
			bodyMemberNames: t,
			bindings: l
		}
	}, { request: d, response: f } = u;
	for (let [u, f] of e.structIterator()) {
		let e = kf.of(f), p = e.getMergedTraits(), m = e.getHttpBindingLocation(p), h = p.httpHeader?.toLowerCase() ?? p.httpPrefixHeaders?.toLowerCase() ?? p.httpQuery, g = e.getHttpBindingValue(m, p), _ = [
			u,
			g,
			m,
			h
		];
		u === "__proto__" && rf(o), o[u] = _, g[1] >> 10 & 1 && (d.hasIdempotency = !0), a.push(_);
		let v = m & 7;
		if (v === 0 && (r.push(u), i.push(f)), !(v & 4)) t.push(u), n.push(f);
		else if ((v & 6) == 4) {
			if (v & 1) l.statusCode = _;
			else {
				l.payload = _;
				let e = g[1] & 255;
				d.contentTypeInstruction = p.mediaType ?? (e === 0 ? "text/plain" : e === 21 || e === 42 ? "application/octet-stream" : null);
			}
		} else v & 1 ? (d.hasPrefixHeaders = !0, c.push(_)) : (h === "__proto__" && rf(s), s[h] = _);
	}
	return d.contentTypeInstruction === void 0 && r.length && (d.contentTypeInstruction = null), d.syntheticBodySchema = Ff(e, r, i), f.syntheticBodySchema = Ff(e, t, n), u;
}, jf = (e) => {
	let t = [], n = 0;
	for (let r of e.matchAll(/\{([^{}+]+)(\+)?\}/g)) r.index > n && t.push([e.slice(n, r.index), 0]), t.push([r[1], r[2] ? 2 : 1]), n = r.index + r[0].length;
	return t.length && n < e.length && t.push([e.slice(n), 0]), t.length ? t : void 0;
}, Mf = (e) => {
	let { http: t, endpoint: n } = yf(e.traits ?? {}), [r, i] = t?.[1].split("?") ?? [];
	return [
		t?.[0],
		r,
		i ? [...new URLSearchParams(i)] : [],
		r ? jf(r) : void 0,
		n?.[0]
	];
}, Nf = {
	request: {
		memberBindings: [],
		byName: {}
	},
	response: {
		bodyMemberNames: [],
		bindings: {
			headers: {},
			prefixHeaders: []
		}
	}
}, Pf = (e) => e[Of] ??= Mf(e), Ff = (e, t, n) => {
	if (!t.length) return;
	let r = e.getSchema(), i = [
		3,
		r[1],
		r[2],
		e.getMergedTraits(),
		t,
		n
	], a = r[6], o = a && t.reduce((e, t) => e + +(r[4].indexOf(t) < a), 0);
	return o && (i[6] = o), i;
}, If = class {
	serdeContext;
	setSerdeContext(e) {
		this.serdeContext = e;
	}
}, Lf = class extends If {
	options;
	compositeErrorRegistry;
	constructor(e) {
		super(), this.options = e, this.compositeErrorRegistry = new Df(e.defaultNamespace);
		for (let t of e.errorTypeRegistries ?? []) this.compositeErrorRegistry.copyFrom(t);
	}
	getRequestType() {
		return Pl;
	}
	getResponseType() {
		return Il;
	}
	setSerdeContext(e) {
		this.serdeContext = e, this.serializer.setSerdeContext(e), this.deserializer.setSerdeContext(e), this.getPayloadCodec() && this.getPayloadCodec().setSerdeContext(e);
	}
	updateServiceEndpoint(e, t) {
		if ("url" in t) {
			e.protocol = t.url.protocol, e.hostname = t.url.hostname, e.port = t.url.port ? Number(t.url.port) : void 0, e.path = t.url.pathname, e.fragment = t.url.hash || void 0, e.username = t.url.username || void 0, e.password = t.url.password || void 0, e.query ||= {};
			for (let [n, r] of t.url.searchParams.entries()) e.query[n] = r;
			if (t.headers) for (let n in t.headers) Nl(t.headers, n) && (e.headers[n] = t.headers[n].join(", "));
			return e;
		}
		if (e.protocol = t.protocol, e.hostname = t.hostname, e.port = t.port ? Number(t.port) : void 0, e.path = t.path, e.query = { ...t.query }, t.headers) for (let n in t.headers) Nl(t.headers, n) && (e.headers[n] = t.headers[n]);
		return e;
	}
	setHostPrefix(e, t, n, r = Pf(t)) {
		if (this.serdeContext?.disableHostPrefix) return;
		let i = r[4];
		if (typeof i != "string") return;
		let a = i;
		for (let [e, [, r]] of kf.of(t.input).getHttpBindings().request.memberBindings) {
			if (!(r >> 17 & 1)) continue;
			let t = n[e];
			if (typeof t != "string") throw Error(`@smithy/core/schema - ${e} in input must be a string as hostLabel.`);
			a = a.replace(`{${e}}`, t);
		}
		if (e.hostname = a + e.hostname, !zl(e.hostname)) throw Error(`[${e.hostname}] is not a valid hostname.`);
	}
	deserializeMetadata(e) {
		return {
			httpStatusCode: e.statusCode,
			requestId: e.headers["x-amzn-requestid"] ?? e.headers["x-amzn-request-id"] ?? e.headers["x-amz-request-id"],
			extendedRequestId: e.headers["x-amz-id-2"],
			cfId: e.headers["x-amz-cf-id"]
		};
	}
	resolveError(e, t, n) {
		let r = [
			-3,
			"",
			"Error",
			0,
			[],
			[],
			0
		], i;
		for (let r of n) for (let n of t) try {
			i = n === "*" ? r.getSchema(e) : r.getSchema(n + "#" + e);
			let t = r.getErrorCtor(i);
			if (t) return [
				i,
				t,
				"modeled"
			];
			{
				let e = r.getBaseException();
				if (e) {
					let t = r.getErrorCtor(e);
					if (t) return [
						i,
						t,
						"synthetic"
					];
				}
			}
		} catch {}
		for (let e of n) {
			let t = e.getBaseException();
			if (t) {
				let n = e.getErrorCtor(t);
				if (n) return [
					t,
					n,
					"synthetic"
				];
			}
		}
		return [
			r,
			Error,
			"native"
		];
	}
	async serializeEventStream({ eventStream: e, requestSchema: t, initialRequest: n }) {
		return (await this.loadEventStreamCapability()).serializeEventStream({
			eventStream: e,
			requestSchema: t,
			initialRequest: n
		});
	}
	async deserializeEventStream({ response: e, responseSchema: t, initialResponseContainer: n }) {
		return (await this.loadEventStreamCapability()).deserializeEventStream({
			response: e,
			responseSchema: t,
			initialResponseContainer: n
		});
	}
	async loadEventStreamCapability() {
		let { EventStreamSerde: e, eventStreamSerdeProvider: t } = await Promise.resolve().then(() => u1);
		return new e({
			marshaller: this.resolveEventStreamMarshaller(t),
			serializer: this.serializer,
			deserializer: this.deserializer,
			serdeContext: this.serdeContext,
			defaultContentType: this.getDefaultContentType(),
			compositeErrorRegistry: this.compositeErrorRegistry
		});
	}
	getDefaultContentType() {
		throw Error(`@smithy/core/protocols - ${this.constructor.name} getDefaultContentType() implementation missing.`);
	}
	async deserializeHttpMessage(e, t, n, r, i) {
		return [];
	}
	getEventStreamMarshaller() {
		let e = this.serdeContext;
		if (!e.eventStreamMarshaller) throw Error("@smithy/core - HttpProtocol: eventStreamMarshaller missing in serdeContext.");
		return e.eventStreamMarshaller;
	}
	resolveEventStreamMarshaller(e) {
		let t = this.serdeContext;
		return t.eventStreamMarshaller ? t.eventStreamMarshaller : e(this.serdeContext);
	}
}, Rf = class extends Lf {
	async serializeRequest(e, t, n) {
		let r = t && typeof t == "object" ? t : {}, i = {}, a = {}, o = await n.endpoint(), s = kf.of(e?.input), c = s.getHttpBindings().request, l = Pf(e), u = new Pl({
			query: i,
			headers: a
		});
		if (o) {
			this.updateServiceEndpoint(u, o), this.setHostPrefix(u, e, r, l);
			let [t, n, a] = l;
			if (t) {
				u.method = t, u.path = u.path === "/" ? n : u.path + n;
				for (let [e, t] of a) i[e] = t;
			}
		}
		u.query = i;
		let d = this.serializeHttpBindings(r, u, c, l);
		return d && (u.body = await this.serializeEventStream({
			eventStream: d,
			requestSchema: s
		})), u;
	}
	serializeHttpBindings(e, t, n, r) {
		let i = this.serializer, a = typeof i.writeCodec == "function" ? i : void 0, o = t.query, s = t.headers, c = n.syntheticBodySchema, l = !1, u, d, f, p = Object.getOwnPropertyNames(e), m = Object.getPrototypeOf(e), h = (m === Object.prototype || m === null) && !n.hasIdempotency && !n.hasPrefixHeaders && p.length * 2 < n.memberBindings.length, g = h ? p.length : n.memberBindings.length;
		for (let t = 0; t < g; ++t) {
			let r = h ? Nl(n.byName, p[t]) ? n.byName[p[t]] : void 0 : n.memberBindings[t];
			if (!r) continue;
			let c = r[1], m = r[0], g = c[0], _ = c[1], v = c[2], y = r[2], b = r[3], x = e[m];
			if (x != null || _ >> 10 & 1) {
				if (y === 36) {
					let e = _ >> 11 & 3;
					e ? e === 2 ? d = x || void 0 : u = x : (a ? a.writeCodec(g, x) : i.write(g, x), u = i.flush());
				} else if (y === 33 || y === 38) {
					let e = this.serializeHttpValue(c, x, y, a);
					y === 33 ? (f ??= Object.create(null))[m] = e : s[b] = e;
				} else if (y === 39) for (let e in x) {
					if (!Nl(x, e)) continue;
					let t = b + e;
					s[t.toLowerCase()] = this.serializeHttpValue(v, x[e], 38, a, a ? v[0] : [v[0], { httpHeader: t }]);
				}
				else (y & 62) == 34 ? this.serializeQuery(c, x, b, o, a) : l = !0;
			}
		}
		let _ = r[1], v = r[3];
		return _ && v && t.path.endsWith(_) && (t.path = t.path.slice(0, -_.length) + this.serializePath(v, f, n)), l && c && (a ? a.writeCodec(c, e) : i.write(c, e), u = i.flush()), t.body = u, d;
	}
	serializeQuery(e, t, n, r, i) {
		let [a, o, s] = e, c = i ? void 0 : a.getMergedTraits();
		if (n === void 0) for (let e in t) !Nl(t, e) || e in r || (i || Object.assign(s[0].getMergedTraits(), {
			...c,
			httpQuery: e,
			httpQueryParams: void 0
		}), this.serializeQuery(s, t[e], e, r, i));
		else if ((o & 192) == 64) {
			let e = [];
			for (let n of t) {
				let t = this.serializeHttpValue(s, n, 34, i, i ? s[0] : [s[0], c]);
				(o >> 13 & 1 || t !== void 0) && e.push(t);
			}
			r[n] = e;
		} else r[n] = this.serializeHttpValue(e, t, 34, i, i ? a : [a, c]);
	}
	serializeHttpValue(e, t, n, r, i = e[0]) {
		let a = e[1], o = a & 255;
		return r && !(a & 1792) && (o <= 2 || o === 17 || o === 19) ? String(t) : (r ? r.writeHttpBinding(e, t, n) : this.serializer.write(i, t), this.serializer.flush());
	}
	serializePath(e, t, n) {
		let r = "";
		for (let [i, a] of e) {
			if (a === 0) {
				r += i;
				continue;
			}
			let e = t?.[i];
			if (e === void 0) {
				if (Nl(n.byName, i) && n.byName[i][2] === 33) throw Error(`No value provided for input HTTP label: ${i}.`);
				r += `{${i}${a === 2 ? "+" : ""}}`;
			} else r += a === 2 ? e.split("/").map(lf).join("/") : lf(e);
		}
		return r;
	}
	async deserializeResponse(e, t, n) {
		let r = this.deserializer, i = typeof r.readCodec == "function" ? r : void 0, a = kf.of(e.output), o = a.getHttpBindings().response, s = {};
		if (n.statusCode >= 300) {
			let i = await cf(n.body, t);
			throw i.byteLength > 0 && Object.assign(s, await r.read(15, i)), await this.handleError(e, t, n, s, this.deserializeMetadata(n)), Error("@smithy/core/protocols - HTTP Protocol error handler failed to throw.");
		}
		let c = await this.deserializeHttpMessage(a, t, n, s);
		if (c.length) {
			let e = await cf(n.body, t);
			if (e.byteLength > 0) {
				let t = await (i ? i.readCodec(o.syntheticBodySchema, e) : r.read(o.syntheticBodySchema, e));
				for (let e of c) t[e] != null && (s[e] = t[e]);
			}
		} else o.bindings.payload || await cf(n.body, t);
		return s.$metadata = this.deserializeMetadata(n), s;
	}
	async deserializeHttpMessage(e, t, n, r, i) {
		let a = r instanceof Set ? i : r, o = this.deserializer, s = typeof o.readCodec == "function" ? o : void 0, c = kf.of(e), { bodyMemberNames: l, bindings: { payload: u, statusCode: d, headers: f, prefixHeaders: p } } = c.getHttpBindings().response, m = n.headers;
		if (u) {
			let [e, r] = u, [i, l] = r, d = l >> 11 & 3;
			if (d) a[e] = d === 2 ? await this.deserializeEventStream({
				response: n,
				responseSchema: c
			}) : tf(n.body);
			else if (n.body) {
				let c = await cf(n.body, t);
				c.byteLength > 0 && (a[e] = await (s ? s.readPayload(r, c) : o.read(i, c)));
			}
		}
		for (let e in m) {
			if (!Nl(m, e)) continue;
			let t = e.toLowerCase(), n = m[e];
			t !== e && (delete m[e], m[t] = n);
			let r = Nl(f, t) ? f[t] : void 0;
			if (!r) continue;
			let [i, [c, l, u], , d] = r;
			if (u) {
				let e = l >> 16 & 1 ? Bu(n, ",", 2) : Vu(n), t = [];
				for (let n of e) t.push(s ? s.readHttpBinding(u, n.trim(), 38) : await o.read([u[0], { httpHeader: d }], n.trim()));
				a[i] = t;
			} else a[i] = s ? s.readHttpBinding(r[1], n, 38) : await o.read(c, n);
		}
		for (let [e, [, , t], , n] of p) {
			a[e] = {};
			for (let r in m) {
				if (!Nl(m, r) || !r.startsWith(n)) continue;
				let i = m[r];
				a[e][r.slice(n.length)] = s ? s.readHttpBinding(t, i, 38) : await o.read([t[0], { httpHeader: r }], i);
			}
		}
		return d && (a[d[0]] = n.statusCode), l;
	}
}, zf = class extends If {
	settings;
	constructor(e) {
		super(), this.settings = e;
	}
	read(e, t) {
		let n = kf.of(e), r = n.getMergedTraits(), i = n.getHttpBindingLocation(r);
		return this.readHttpBinding(n.getHttpBindingValue(i, r), t, i);
	}
	readHttpBinding([e, t, n], r, i) {
		let a = t & 255;
		if ((a & 192) == 64) return n ??= e.getHttpBindingCollectionValue(i), Vu(r).map((e) => this.readHttpBinding(n, e, i));
		switch (a) {
			case 21:
			case 42: return (this.serdeContext?.base64Decoder ?? Sl)(r);
			case 4:
			case 5:
			case 6:
			case 7: {
				let e = this.settings.httpBindings ? t >> 14 & 3 : 0;
				switch (this.settings.timestampFormat.useTrait && a > 4 ? a : e ? e + 4 : this.settings.timestampFormat.default) {
					case 5: return Lu(r);
					case 6: return Ru(r);
					case 7: return Iu(r);
					default: return console.warn("Missing timestamp format, parsing value with Date constructor:", r), new Date(r);
				}
			}
			case 0: {
				let e = t >> 8 & 3;
				if (!e) return r;
				let n = r;
				return (i & 6) == 6 && (n = (this.serdeContext?.utf8Encoder ?? El)((this.serdeContext?.base64Decoder ?? Sl)(n))), e === 2 ? Cu.from(n) : n;
			}
			case 1: return Number(r);
			case 2: return r.toLowerCase() === "true";
			case 17: return BigInt(r);
			case 19: return new Uu(r, "bigDecimal");
			default: return r;
		}
	}
}, Bf = class extends If {
	codecDeserializer;
	stringDeserializer;
	constructor(e, t) {
		super(), this.codecDeserializer = e, this.stringDeserializer = new zf(t);
	}
	setSerdeContext(e) {
		this.stringDeserializer.setSerdeContext(e), this.codecDeserializer.setSerdeContext(e), this.serdeContext = e;
	}
	read(e, t) {
		let n = kf.of(e), r = n.getMergedTraits();
		if (r.httpHeader || r.httpResponseCode) {
			let e = n.getHttpBindingValue(38, r);
			return this.readHttpBinding(e, t, 38);
		}
		return r.httpPayload ? this.readPayload(n.getHttpBindingValue(36, r), t) : this.readCodec(n, t);
	}
	readHttpBinding(e, t, n) {
		let r = typeof t == "string" ? t : (this.serdeContext?.utf8Encoder ?? El)(t);
		return this.stringDeserializer.readHttpBinding(e, r, n);
	}
	readPayload([e, t], n) {
		let r = t & 255;
		return r === 21 || r === 42 ? typeof n == "string" ? (this.serdeContext?.utf8Decoder ?? Cl)(n) : n : r === 0 ? typeof n == "string" ? n : (this.serdeContext?.utf8Encoder ?? El)(n) : this.readCodec(e, n);
	}
	readCodec(e, t) {
		return this.codecDeserializer.read(e, t);
	}
}, Vf = class extends If {
	settings;
	stringBuffer = "";
	constructor(e) {
		super(), this.settings = e;
	}
	write(e, t) {
		let n = kf.of(e), r = n.getMergedTraits(), i = n.getHttpBindingLocation(r);
		this.writeHttpBinding(n.getHttpBindingValue(i, r), t, i);
	}
	writeHttpBinding([e, t, n], r, i) {
		let a = t & 255;
		switch (typeof r) {
			case "object":
				if (r === null) {
					this.stringBuffer = "null";
					return;
				}
				if (a >= 4 && a <= 7) {
					if (!(r instanceof Date)) throw Error(`@smithy/core/protocols - received non-Date value ${r} when schema expected Date in ${e.getName(!0)}`);
					let n = this.settings.httpBindings ? t >> 14 & 3 : 0;
					switch (this.settings.timestampFormat.useTrait && a > 4 ? a : n ? n + 4 : this.settings.timestampFormat.default) {
						case 5:
							this.stringBuffer = r.toISOString().replace(".000Z", "Z");
							break;
						case 6:
							this.stringBuffer = su(r);
							break;
						case 7:
							this.stringBuffer = String(r.getTime() / 1e3);
							break;
						default: console.warn("Missing timestamp format, using epoch seconds", r), this.stringBuffer = String(r.getTime() / 1e3);
					}
					return;
				}
				if ((a === 21 || a === 42) && "byteLength" in r) {
					this.stringBuffer = (this.serdeContext?.base64Encoder ?? wl)(r);
					return;
				}
				if ((a & 192) == 64 && Array.isArray(r)) {
					n ??= e.getHttpBindingCollectionValue(i);
					let t = n[1] & 255, a = t >= 4 && t <= 7, o = "";
					for (let e of r) {
						this.writeHttpBinding(n, e, i);
						let t = this.flush();
						o && (o += ", "), o += a ? t : wu(t);
					}
					this.stringBuffer = o;
					return;
				}
				this.stringBuffer = JSON.stringify(r, null, 2);
				break;
			case "string":
				let o = t >> 8 & 3, s = r;
				if (o === 2 && (s = Cu.from(s)), o && (i & 6) == 6) {
					this.stringBuffer = (this.serdeContext?.base64Encoder ?? wl)(s.toString());
					return;
				}
				this.stringBuffer = r;
				break;
			default: this.stringBuffer = t >> 10 & 1 ? sf() : String(r);
		}
	}
	flush() {
		let e = this.stringBuffer;
		return this.stringBuffer = "", e;
	}
}, Hf = class {
	codecSerializer;
	stringSerializer;
	buffer;
	constructor(e, t, n = new Vf(t)) {
		this.codecSerializer = e, this.stringSerializer = n;
	}
	setSerdeContext(e) {
		this.codecSerializer.setSerdeContext(e), this.stringSerializer.setSerdeContext(e);
	}
	write(e, t) {
		let n = kf.of(e), r = n.getMergedTraits();
		if (r.httpHeader || r.httpLabel || r.httpQuery) {
			let e = n.getHttpBindingLocation(r);
			this.writeHttpBinding(n.getHttpBindingValue(e, r), t, e);
		} else this.writeCodec(n, t);
	}
	writeHttpBinding(e, t, n) {
		this.stringSerializer.writeHttpBinding(e, t, n), this.buffer = this.stringSerializer.flush();
	}
	writeCodec(e, t) {
		this.codecSerializer.write(e, t);
	}
	flush() {
		if (this.buffer !== void 0) {
			let e = this.buffer;
			return this.buffer = void 0, e;
		}
		return this.codecSerializer.flush();
	}
};
// node_modules/@smithy/core/dist-es/submodules/protocols/serde/determineTimestampFormat.js
function Uf(e, t) {
	if (t.timestampFormat.useTrait) {
		let t = e.getSchema();
		if (t === 5 || t === 6 || t === 7) return t;
	}
	let { httpLabel: n, httpPrefixHeaders: r, httpHeader: i, httpQuery: a } = e.getMergedTraits();
	return (t.httpBindings ? typeof r == "string" || i ? 6 : a || n ? 5 : void 0 : void 0) ?? t.timestampFormat.default;
}
// node_modules/@smithy/core/dist-es/submodules/protocols/protocol-http/extensions/httpExtensionConfiguration.js
var Wf = (e) => (e.logger && e.logger.constructor?.name !== "NoOpLogger" && e.requestHandler?.updateHttpClientConfig?.(Symbol.for("logger"), e.logger), e.defaultSocketTimeout && e.requestHandler?.updateHttpClientConfig?.(Symbol.for("@smithy/defaultSocketTimeout"), e.defaultSocketTimeout), {
	setHttpHandler(t) {
		e.requestHandler = t;
	},
	httpHandler() {
		return e.requestHandler;
	},
	updateHttpClientConfig(t, n) {
		e.requestHandler?.updateHttpClientConfig(t, n);
	},
	httpHandlerConfigs() {
		return e.requestHandler.httpHandlerConfigs();
	}
}), Gf = (e) => ({ requestHandler: e.httpHandler() }), Kf = "content-length";
function qf(e) {
	return (t) => async (n) => {
		let r = n.request;
		if (Pl.isInstance(r)) {
			let { body: t, headers: n } = r;
			if (t && Object.keys(n).map((e) => e.toLowerCase()).indexOf(Kf) === -1) try {
				let n = e(t);
				n != null && (r.headers = {
					...r.headers,
					[Kf]: String(n)
				});
			} catch {}
		}
		return t({
			...n,
			request: r
		});
	};
}
var Jf = {
	step: "build",
	tags: ["SET_CONTENT_LENGTH", "CONTENT_LENGTH"],
	name: "contentLengthMiddleware",
	override: !0
}, Yf = (e) => ({ applyToStack: (t) => {
	t.add(qf(e.bodyLengthChecker), Jf);
} }), Xf = (e) => encodeURIComponent(e).replace(/[!'()*]/g, Zf), Zf = (e) => `%${e.charCodeAt(0).toString(16).toUpperCase()}`;
// node_modules/@smithy/core/dist-es/submodules/protocols/querystring-builder/buildQueryString.js
function Qf(e) {
	let t = [];
	for (let n of Object.keys(e).sort()) {
		let r = e[n];
		if (n = Xf(n), Array.isArray(r)) for (let e = 0, i = r.length; e < i; e++) t.push(`${n}=${Xf(r[e])}`);
		else {
			let e = n;
			(r || typeof r == "string") && (e += `=${Xf(r)}`), t.push(e);
		}
	}
	return t.join("&");
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/middleware-host-header/hostHeaderMiddleware.js
function $f(e) {
	return e;
}
var ep = (e) => (t) => async (n) => {
	if (!Pl.isInstance(n.request)) return t(n);
	let { request: r } = n, { handlerProtocol: i = "" } = e.requestHandler.metadata || {};
	if (i.indexOf("h2") >= 0 && !r.headers[":authority"]) delete r.headers.host, r.headers[":authority"] = r.hostname + (r.port ? ":" + r.port : "");
	else if (!r.headers.host) {
		let e = r.hostname;
		r.port != null && (e += `:${r.port}`), r.headers.host = e;
	}
	return t(n);
}, tp = {
	name: "hostHeaderMiddleware",
	step: "build",
	priority: "low",
	tags: ["HOST"],
	override: !0
}, np = (e) => ({ applyToStack: (t) => {
	t.add(ep(e), tp);
} }), rp = (e, t) => {
	let n = [];
	if (e && n.push(e), t) for (let e of t) n.push(e);
	return n;
}, ip = (e, t) => `${e || "anonymous"}${t && t.length > 0 ? ` (a.k.a. ${t.join(",")})` : ""}`, ap = () => {
	let e = [], t = [], n = !1, r = /* @__PURE__ */ new Set(), i = (e) => e.sort((e, t) => op[t.step] - op[e.step] || sp[t.priority || "normal"] - sp[e.priority || "normal"]), a = (n) => {
		let i = !1, a = (e) => {
			let t = rp(e.name, e.aliases);
			if (t.includes(n)) {
				i = !0;
				for (let e of t) r.delete(e);
				return !1;
			}
			return !0;
		};
		return e = e.filter(a), t = t.filter(a), i;
	}, o = (n) => {
		let i = !1, a = (e) => {
			if (e.middleware === n) {
				i = !0;
				for (let t of rp(e.name, e.aliases)) r.delete(t);
				return !1;
			}
			return !0;
		};
		return e = e.filter(a), t = t.filter(a), i;
	}, s = (n) => (e.forEach((e) => {
		n.add(e.middleware, { ...e });
	}), t.forEach((e) => {
		n.addRelativeTo(e.middleware, { ...e });
	}), n.identifyOnResolve?.(u.identifyOnResolve()), n), c = (e) => {
		let t = [];
		return e.before.forEach((e) => {
			e.before.length === 0 && e.after.length === 0 ? t.push(e) : t.push(...c(e));
		}), t.push(e), e.after.reverse().forEach((e) => {
			e.before.length === 0 && e.after.length === 0 ? t.push(e) : t.push(...c(e));
		}), t;
	}, l = (n = !1) => {
		let r = [], a = [], o = {};
		return e.forEach((e) => {
			let t = {
				...e,
				before: [],
				after: []
			};
			for (let e of rp(t.name, t.aliases)) o[e] = t;
			r.push(t);
		}), t.forEach((e) => {
			let t = {
				...e,
				before: [],
				after: []
			};
			for (let e of rp(t.name, t.aliases)) o[e] = t;
			a.push(t);
		}), a.forEach((e) => {
			if (e.toMiddleware) {
				let t = o[e.toMiddleware];
				if (t === void 0) {
					if (n) return;
					throw Error(`${e.toMiddleware} is not found when adding ${ip(e.name, e.aliases)} middleware ${e.relation} ${e.toMiddleware}`);
				}
				e.relation === "after" && t.after.push(e), e.relation === "before" && t.before.push(e);
			}
		}), i(r).map(c).reduce((e, t) => (e.push(...t), e), []);
	}, u = {
		add: (t, n = {}) => {
			let { name: i, override: a, aliases: o } = n, s = {
				step: "initialize",
				priority: "normal",
				middleware: t,
				...n
			}, c = rp(i, o);
			if (c.length > 0) {
				if (c.some((e) => r.has(e))) {
					if (!a) throw Error(`Duplicate middleware name '${ip(i, o)}'`);
					for (let t of c) {
						let n = e.findIndex((e) => e.name === t || e.aliases?.some((e) => e === t));
						if (n === -1) continue;
						let r = e[n];
						if (r.step !== s.step || s.priority !== r.priority) throw Error(`"${ip(r.name, r.aliases)}" middleware with ${r.priority} priority in ${r.step} step cannot be overridden by "${ip(i, o)}" middleware with ${s.priority} priority in ${s.step} step.`);
						e.splice(n, 1);
					}
				}
				for (let e of c) r.add(e);
			}
			e.push(s);
		},
		addRelativeTo: (e, n) => {
			let { name: i, override: a, aliases: o } = n, s = {
				middleware: e,
				...n
			}, c = rp(i, o);
			if (c.length > 0) {
				if (c.some((e) => r.has(e))) {
					if (!a) throw Error(`Duplicate middleware name '${ip(i, o)}'`);
					for (let e of c) {
						let n = t.findIndex((t) => t.name === e || t.aliases?.some((t) => t === e));
						if (n === -1) continue;
						let r = t[n];
						if (r.toMiddleware !== s.toMiddleware || r.relation !== s.relation) throw Error(`"${ip(r.name, r.aliases)}" middleware ${r.relation} "${r.toMiddleware}" middleware cannot be overridden by "${ip(i, o)}" middleware ${s.relation} "${s.toMiddleware}" middleware.`);
						t.splice(n, 1);
					}
				}
				for (let e of c) r.add(e);
			}
			t.push(s);
		},
		clone: () => s(ap()),
		use: (e) => {
			e.applyToStack(u);
		},
		remove: (e) => typeof e == "string" ? a(e) : o(e),
		removeByTag: (n) => {
			let i = !1, a = (e) => {
				let { tags: t, name: a, aliases: o } = e;
				if (t && t.includes(n)) {
					let e = rp(a, o);
					for (let t of e) r.delete(t);
					return i = !0, !1;
				}
				return !0;
			};
			return e = e.filter(a), t = t.filter(a), i;
		},
		concat: (e) => {
			let t = s(ap());
			return t.use(e), t.identifyOnResolve(n || t.identifyOnResolve() || (e.identifyOnResolve?.() ?? !1)), t;
		},
		applyToStack: s,
		identify: () => l(!0).map((e) => {
			let t = e.step ?? e.relation + " " + e.toMiddleware;
			return ip(e.name, e.aliases) + " - " + t;
		}),
		identifyOnResolve(e) {
			return typeof e == "boolean" && (n = e), n;
		},
		resolve: (e, t) => {
			for (let n of l().map((e) => e.middleware).reverse()) e = n(e, t);
			return n && console.log(u.identify()), e;
		}
	};
	return u;
}, op = {
	initialize: 5,
	serialize: 4,
	build: 3,
	finalizeRequest: 2,
	deserialize: 1
}, sp = {
	high: 3,
	normal: 2,
	low: 1
}, cp = (e) => () => Promise.reject(e), lp = class {
	config;
	middlewareStack = ap();
	initConfig;
	handlers;
	constructor(e) {
		this.config = e;
		let { protocol: t, protocolSettings: n } = e;
		n && typeof t == "function" && (e.protocol = new t(n));
	}
	send(e, t, n) {
		let r = typeof t == "function" ? void 0 : t, i = typeof t == "function" ? t : n, a = r === void 0 && this.config.cacheMiddleware === !0, o;
		if (a) {
			this.handlers ||= /* @__PURE__ */ new WeakMap();
			let t = this.handlers;
			t.has(e.constructor) ? o = t.get(e.constructor) : (o = e.resolveMiddleware(this.middlewareStack, this.config, r), t.set(e.constructor, o));
		} else delete this.handlers, o = e.resolveMiddleware(this.middlewareStack, this.config, r);
		if (i) o(e).then((e) => i(null, e.output), (e) => i(e)).catch(() => {});
		else return o(e).then((e) => e.output);
	}
	destroy() {
		this.config?.requestHandler?.destroy?.(), delete this.handlers;
	}
}, up = "***SensitiveInformation***";
function dp(e, t) {
	if (t == null) return t;
	let n = Cf.of(e);
	if (n.getMergedTraits().sensitive) return up;
	if (n.isListSchema()) {
		let e = n.getValueSchema();
		if (e.getMergedTraits().sensitive) return up;
		if (Array.isArray(t)) return t.map((t) => dp(e, t));
	} else if (n.isMapSchema()) {
		let e = n.getValueSchema();
		if (n.getKeySchema().getMergedTraits().sensitive || e.getMergedTraits().sensitive) return up;
		if (typeof t == "object") return Object.fromEntries(Object.entries(t).map(([t, n]) => [t, dp(e, n)]));
	} else if (n.isStructSchema() && typeof t == "object") {
		let e = t, r = {};
		for (let [t, i] of n.structIterator()) e[t] != null && (r[t] = dp(i, e[t]));
		return r;
	}
	return t;
}
// node_modules/@smithy/core/dist-es/submodules/client/smithy-client/command.js
var fp = Symbol.for("@smithy/op-event-stream"), pp = class {
	middlewareStack = ap();
	schema;
	static classBuilder() {
		return new mp();
	}
	resolveMiddlewareWithContext(e, t, n, { middlewareFn: r, clientName: i, commandName: a, inputFilterSensitiveLog: o, outputFilterSensitiveLog: s, smithyContext: c, additionalContext: l, CommandCtor: u }) {
		for (let i of r.bind(this)(u, e, t, n)) this.middlewareStack.use(i);
		let d = e.concat(this.middlewareStack), { logger: f } = t, p = l[jl], m = {
			logger: f,
			clientName: i,
			commandName: a,
			inputFilterSensitiveLog: o,
			outputFilterSensitiveLog: s,
			...l,
			[jl]: {
				...p,
				commandInstance: this,
				...c,
				...n?.metricsRecorder === void 0 ? {} : { metricsRecorder: n.metricsRecorder },
				...n?.abortSignal === void 0 ? {} : { abortSignal: n.abortSignal }
			}
		}, { requestHandler: h } = t, g = n ?? {};
		g.metricsRecorder && (g = { ...g }, delete g.metricsRecorder);
		let _, v = this.schema, y = v?.[fp];
		if (y !== void 0) _ = y;
		else if (v && Array.isArray(v) && v[0] === 9) {
			let [, , , , e, t] = v;
			_ = v[fp] = !!(Cf.of(e).getEventStreamMember() || Cf.of(t).getEventStreamMember());
		}
		return _ && (g = {
			isEventStream: _,
			...g
		}), d.resolve((e) => h.handle(e.request, g), m);
	}
}, mp = class {
	_init = () => {};
	_ep = {};
	_middlewareFn = () => [];
	_commandName = "";
	_clientName = "";
	_additionalContext = {};
	_smithyContext = {};
	_inputFilterSensitiveLog = void 0;
	_outputFilterSensitiveLog = void 0;
	_serializer = null;
	_deserializer = null;
	_operationSchema;
	init(e) {
		this._init = e;
	}
	ep(e) {
		return this._ep = e, this;
	}
	m(e) {
		return this._middlewareFn = e, this;
	}
	s(e, t, n = {}) {
		return this._smithyContext = {
			service: e,
			operation: t,
			...n
		}, this;
	}
	c(e = {}) {
		return this._additionalContext = e, this;
	}
	n(e, t) {
		return this._clientName = e, this._commandName = t, this;
	}
	f(e = (e) => e, t = (e) => e) {
		return this._inputFilterSensitiveLog = e, this._outputFilterSensitiveLog = t, this;
	}
	ser(e) {
		return this._serializer = e, this;
	}
	de(e) {
		return this._deserializer = e, this;
	}
	sc(e) {
		return this._operationSchema = e, this._smithyContext.operationSchema = e, this;
	}
	build() {
		let e = this, t;
		return t = class extends pp {
			input;
			static getEndpointParameterInstructions() {
				return e._ep;
			}
			constructor(...[t]) {
				super(), this.input = t ?? {}, e._init(this), this.schema = e._operationSchema;
			}
			resolveMiddleware(n, r, i) {
				let a = e._operationSchema, o = a?.[4] ?? a?.input, s = a?.[5] ?? a?.output;
				return this.resolveMiddlewareWithContext(n, r, i, {
					CommandCtor: t,
					middlewareFn: e._middlewareFn,
					clientName: e._clientName,
					commandName: e._commandName,
					inputFilterSensitiveLog: e._inputFilterSensitiveLog ?? (a ? dp.bind(null, o) : (e) => e),
					outputFilterSensitiveLog: e._outputFilterSensitiveLog ?? (a ? dp.bind(null, s) : (e) => e),
					smithyContext: e._smithyContext,
					additionalContext: e._additionalContext
				});
			}
			serialize = e._serializer;
			deserialize = e._deserializer;
		};
	}
}, hp = class e extends Error {
	static shapeId = "smithy.ts.sdk.synthetic.nonamespace.client#ServiceException";
	$fault;
	$response;
	$retryable;
	$metadata;
	constructor(e) {
		super(e.message), Object.setPrototypeOf(this, Object.getPrototypeOf(this).constructor.prototype), this.name = e.name, this.$fault = e.$fault, this.$metadata = e.$metadata;
	}
	static isInstance(t) {
		if (!t) return !1;
		let n = t;
		return e.prototype.isPrototypeOf(n) || !!n.$fault && !!n.$metadata && (n.$fault === "client" || n.$fault === "server");
	}
	static [Symbol.hasInstance](t) {
		if (!t) return !1;
		let n = t;
		if (this === e) return e.isInstance(t);
		if (e.isInstance(t)) {
			if (this.prototype.isPrototypeOf(t)) return !0;
			let r = Object.prototype.hasOwnProperty.call(this, "shapeId") ? this.shapeId : void 0, i = !1;
			if (r) {
				let t = Object.getPrototypeOf(n);
				for (; t && t !== Object.prototype;) {
					let n = t.constructor, a = n !== e && Object.prototype.hasOwnProperty.call(n, "shapeId") ? n?.shapeId : void 0;
					if (a && (i = !0, a === r)) return !0;
					t = Object.getPrototypeOf(t);
				}
			}
			if (r && i) return !1;
			let a = this.name;
			if (a && a.length >= 6) {
				if (n.name === a) return !0;
				let e = Object.getPrototypeOf(n);
				for (; e && e !== Object.prototype;) {
					let t = e.constructor?.name;
					if (t && t !== "Error" && t === a) return !0;
					e = Object.getPrototypeOf(e);
				}
			}
		}
		return !1;
	}
}, gp = (e, t = {}) => (Object.entries(t).filter(([, e]) => e !== void 0).forEach(([t, n]) => {
	(e[t] == null || e[t] === "") && (e[t] = n);
}), e.message = e.message || e.Message || "UnknownError", delete e.Message, e), _p = (e) => {
	switch (e) {
		case "standard": return {
			retryMode: "standard",
			connectionTimeout: 3100
		};
		case "in-region": return {
			retryMode: "standard",
			connectionTimeout: 1100
		};
		case "cross-region": return {
			retryMode: "standard",
			connectionTimeout: 3100
		};
		case "mobile": return {
			retryMode: "standard",
			connectionTimeout: 3e4
		};
		default: return {};
	}
}, vp = Object.values(Al), yp = (e) => {
	let t = [];
	for (let n in Al) {
		if (!Nl(Al, n)) continue;
		let r = Al[n];
		e[r] !== void 0 && t.push({
			algorithmId: () => r,
			checksumConstructor: () => e[r]
		});
	}
	for (let [n, r] of Object.entries(e.checksumAlgorithms ?? {})) t.push({
		algorithmId: () => n,
		checksumConstructor: () => r
	});
	return {
		addChecksumAlgorithm(n) {
			e.checksumAlgorithms = e.checksumAlgorithms ?? {};
			let r = n.algorithmId(), i = n.checksumConstructor();
			vp.includes(r) ? e.checksumAlgorithms[r.toUpperCase()] = i : e.checksumAlgorithms[r] = i, t.push(n);
		},
		checksumAlgorithms() {
			return t;
		}
	};
}, bp = (e) => {
	let t = {};
	return e.checksumAlgorithms().forEach((e) => {
		let n = e.algorithmId();
		vp.includes(n) && (t[n] = e.checksumConstructor());
	}), t;
}, xp = (e) => ({
	setRetryStrategy(t) {
		e.retryStrategy = t;
	},
	retryStrategy() {
		return e.retryStrategy;
	}
}), Sp = (e) => {
	let t = {};
	return t.retryStrategy = e.retryStrategy(), t;
}, Cp = (e) => Object.assign(yp(e), xp(e)), wp = (e) => Object.assign(bp(e), Sp(e)), Tp = (e) => {
	let t = "#text";
	for (let n in e) Nl(e, n) && (e[n][t] === void 0 ? typeof e[n] == "object" && e[n] !== null && (e[n] = Tp(e[n])) : e[n] = e[n][t]);
	return e;
}, Ep = class {
	trace() {}
	debug() {}
	info() {}
	warn() {}
	error() {}
};
// node_modules/@smithy/core/dist-es/submodules/client/smithy-client/client-command-builder.js
function Dp(e, t, n, r) {
	return function(i, a, o, s, c = {}) {
		let l = Object.assign({}, e, i);
		return pp.classBuilder().ep(l).m(function(e, t, n, i) {
			let o = a.call(this, e, t, n, i);
			return o.unshift(r(n, e.getEndpointParameterInstructions())), o;
		}).s(t, o, c).n(n, o.charAt(0).toUpperCase() + o.slice(1) + "Command").sc(s).build();
	};
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/middleware-logger/loggerMiddleware.js
var Op = () => (e, t) => async (n) => {
	try {
		let r = await e(n), { logger: i } = t, a = i instanceof Ep;
		if (i && !a) {
			let { clientName: e, commandName: a, dynamoDbDocumentClientOptions: o = {} } = t, { overrideInputFilterSensitiveLog: s, overrideOutputFilterSensitiveLog: c } = o, l = s ?? t.inputFilterSensitiveLog, u = c ?? t.outputFilterSensitiveLog, { $metadata: d, ...f } = r.output;
			i.info?.({
				clientName: e,
				commandName: a,
				input: l(n.input),
				output: u(f),
				metadata: d
			});
		}
		return r;
	} catch (e) {
		let { clientName: r, commandName: i, logger: a, dynamoDbDocumentClientOptions: o = {} } = t, { overrideInputFilterSensitiveLog: s } = o, c = s ?? t.inputFilterSensitiveLog;
		throw a?.error?.({
			clientName: r,
			commandName: i,
			input: c(n.input),
			error: e,
			metadata: e.$metadata
		}), e;
	}
}, kp = {
	name: "loggerMiddleware",
	tags: ["LOGGER"],
	step: "initialize",
	override: !0
}, Ap = (e) => ({ applyToStack: (e) => {
	e.add(Op(), kp);
} }), jp = (e) => ({ applyToStack: (e) => {} }), Mp = (e, t) => {
	if (!t || t.length === 0) return e;
	let n = [];
	for (let r of t) for (let t of e) t.schemeId.split("#")[1] === r && n.push(t);
	for (let t of e) n.find(({ schemeId: e }) => e === t.schemeId) || n.push(t);
	return n;
};
// node_modules/@smithy/core/dist-es/legacy-root-exports/middleware-http-auth-scheme/httpAuthSchemeMiddleware.js
function Np(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n.schemeId, n);
	return t;
}
var Pp = (e, t) => (n, r) => async (i) => {
	let a = Mp(e.httpAuthSchemeProvider(await t.httpAuthSchemeParametersProvider(e, r, i.input)), e.authSchemePreference ? await e.authSchemePreference() : []), o = Np(e.httpAuthSchemes), s = Ml(r), c = [];
	for (let n of a) {
		let i = o.get(n.schemeId);
		if (!i) {
			c.push(`HttpAuthScheme \`${n.schemeId}\` was not enabled for this service.`);
			continue;
		}
		let a = i.identityProvider(await t.identityProviderConfigProvider(e));
		if (!a) {
			c.push(`HttpAuthScheme \`${n.schemeId}\` did not have an IdentityProvider configured.`);
			continue;
		}
		let { identityProperties: l = {}, signingProperties: u = {} } = n.propertiesExtractor?.(e, r) || {};
		n.identityProperties = Object.assign(n.identityProperties || {}, l), n.signingProperties = Object.assign(n.signingProperties || {}, u), s.selectedHttpAuthScheme = {
			httpAuthOption: n,
			identity: await a(n.identityProperties),
			signer: i.signer
		};
		break;
	}
	if (!s.selectedHttpAuthScheme) throw Error(c.join("\n"));
	return n(i);
}, Fp = {
	step: "serialize",
	tags: ["HTTP_AUTH_SCHEME"],
	name: "httpAuthSchemeMiddleware",
	override: !0,
	relation: "before",
	toMiddleware: "endpointV2Middleware"
}, Ip = (e, { httpAuthSchemeParametersProvider: t, identityProviderConfigProvider: n }) => ({ applyToStack: (r) => {
	r.addRelativeTo(Pp(e, {
		httpAuthSchemeParametersProvider: t,
		identityProviderConfigProvider: n
	}), Fp);
} }), Lp = (e) => (e) => {
	throw e;
}, Rp = (e, t) => {}, zp = (e) => (e, t) => async (n) => {
	if (!Pl.isInstance(n.request)) return e(n);
	let r = Ml(t).selectedHttpAuthScheme;
	if (!r) throw Error("No HttpAuthScheme was selected: unable to sign request");
	let { httpAuthOption: { signingProperties: i = {} }, identity: a, signer: o } = r, s = await e({
		...n,
		request: await o.sign(n.request, a, i)
	}).catch((o.errorHandler || Lp)(i));
	return (o.successHandler || Rp)(s.response, i), s;
}, Bp = {
	step: "finalizeRequest",
	tags: ["HTTP_SIGNING"],
	name: "httpSigningMiddleware",
	aliases: [
		"apiKeyMiddleware",
		"tokenMiddleware",
		"awsAuthMiddleware"
	],
	override: !0,
	relation: "after",
	toMiddleware: "retryMiddleware"
}, Vp = (e) => ({ applyToStack: (t) => {
	t.addRelativeTo(zp(e), Bp);
} }), Hp = (e) => {
	if (typeof e == "function") return e;
	let t = Promise.resolve(e);
	return () => t;
}, Up = class {
	authSchemes = /* @__PURE__ */ new Map();
	constructor(e) {
		for (let t in e) {
			if (!Nl(e, t)) continue;
			let n = e[t];
			n !== void 0 && this.authSchemes.set(t, n);
		}
	}
	getIdentityProvider(e) {
		return this.authSchemes.get(e);
	}
}, Wp = ((e) => function(t) {
	return Gp(t) && t.expiration.getTime() - Date.now() < e;
})(3e5), Gp = (e) => e.expiration !== void 0, Kp = (e, t, n) => {
	if (e === void 0) return;
	let r = typeof e == "function" ? e : async () => Promise.resolve(e), i, a, o, s = !1, c = async (e) => {
		a ||= r(e);
		try {
			i = await a, o = !0, s = !1;
		} finally {
			a = void 0;
		}
		return i;
	};
	return t === void 0 ? async (e) => ((!o || e?.forceRefresh) && (i = await c(e)), i) : async (e) => ((!o || e?.forceRefresh) && (i = await c(e)), s ? i : n(i) ? (t(i) && await c(e), i) : (s = !0, i));
};
function qp(e) {
	return e === void 0 || typeof e == "string" && e.length <= 50;
}
function Jp(e) {
	let t = Hp(e.userAgentAppId ?? void 0), { customUserAgent: n } = e;
	return Object.assign(e, {
		customUserAgent: typeof n == "string" ? [[n]] : n,
		userAgentAppId: async () => {
			let n = await t();
			if (!qp(n)) {
				let t = e.logger?.constructor?.name === "NoOpLogger" || !e.logger ? console : e.logger;
				typeof n == "string" ? n.length > 50 && t?.warn("The provided userAgentAppId exceeds the maximum length of 50 characters.") : t?.warn("userAgentAppId must be a string or undefined.");
			}
			return n;
		}
	});
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/util-endpoints/lib/aws/partition.js
var Yp = {
	partitions: [
		{
			id: "aws",
			outputs: {
				dnsSuffix: "amazonaws.com",
				dualStackDnsSuffix: "api.aws",
				implicitGlobalRegion: "us-east-1",
				name: "aws",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$",
			regions: {
				"af-south-1": { description: "Africa (Cape Town)" },
				"ap-east-1": { description: "Asia Pacific (Hong Kong)" },
				"ap-east-2": { description: "Asia Pacific (Taipei)" },
				"ap-northeast-1": { description: "Asia Pacific (Tokyo)" },
				"ap-northeast-2": { description: "Asia Pacific (Seoul)" },
				"ap-northeast-3": { description: "Asia Pacific (Osaka)" },
				"ap-south-1": { description: "Asia Pacific (Mumbai)" },
				"ap-south-2": { description: "Asia Pacific (Hyderabad)" },
				"ap-southeast-1": { description: "Asia Pacific (Singapore)" },
				"ap-southeast-2": { description: "Asia Pacific (Sydney)" },
				"ap-southeast-3": { description: "Asia Pacific (Jakarta)" },
				"ap-southeast-4": { description: "Asia Pacific (Melbourne)" },
				"ap-southeast-5": { description: "Asia Pacific (Malaysia)" },
				"ap-southeast-6": { description: "Asia Pacific (New Zealand)" },
				"ap-southeast-7": { description: "Asia Pacific (Thailand)" },
				"aws-global": { description: "aws global region" },
				"ca-central-1": { description: "Canada (Central)" },
				"ca-west-1": { description: "Canada West (Calgary)" },
				"eu-central-1": { description: "Europe (Frankfurt)" },
				"eu-central-2": { description: "Europe (Zurich)" },
				"eu-north-1": { description: "Europe (Stockholm)" },
				"eu-south-1": { description: "Europe (Milan)" },
				"eu-south-2": { description: "Europe (Spain)" },
				"eu-west-1": { description: "Europe (Ireland)" },
				"eu-west-2": { description: "Europe (London)" },
				"eu-west-3": { description: "Europe (Paris)" },
				"il-central-1": { description: "Israel (Tel Aviv)" },
				"me-central-1": { description: "Middle East (UAE)" },
				"me-south-1": { description: "Middle East (Bahrain)" },
				"me-west-1": { description: "Middle East (Saudi Arabia)" },
				"mx-central-1": { description: "Mexico (Central)" },
				"sa-east-1": { description: "South America (Sao Paulo)" },
				"sa-west-1": { description: "South America (Chile)" },
				"us-east-1": { description: "US East (N. Virginia)" },
				"us-east-2": { description: "US East (Ohio)" },
				"us-west-1": { description: "US West (N. California)" },
				"us-west-2": { description: "US West (Oregon)" }
			}
		},
		{
			id: "aws-cn",
			outputs: {
				dnsSuffix: "amazonaws.com.cn",
				dualStackDnsSuffix: "api.amazonwebservices.com.cn",
				implicitGlobalRegion: "cn-northwest-1",
				name: "aws-cn",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^cn\\-\\w+\\-\\d+$",
			regions: {
				"aws-cn-global": { description: "aws-cn global region" },
				"cn-north-1": { description: "China (Beijing)" },
				"cn-northwest-1": { description: "China (Ningxia)" }
			}
		},
		{
			id: "aws-eusc",
			outputs: {
				dnsSuffix: "amazonaws.eu",
				dualStackDnsSuffix: "api.amazonwebservices.eu",
				implicitGlobalRegion: "eusc-de-east-1",
				name: "aws-eusc",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^eusc\\-(de)\\-\\w+\\-\\d+$",
			regions: { "eusc-de-east-1": { description: "AWS European Sovereign Cloud (Germany)" } }
		},
		{
			id: "aws-iso",
			outputs: {
				dnsSuffix: "c2s.ic.gov",
				dualStackDnsSuffix: "api.aws.ic.gov",
				implicitGlobalRegion: "us-iso-east-1",
				name: "aws-iso",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^us\\-iso\\-\\w+\\-\\d+$",
			regions: {
				"aws-iso-global": { description: "aws-iso global region" },
				"us-iso-east-1": { description: "US ISO East" },
				"us-iso-west-1": { description: "US ISO WEST" }
			}
		},
		{
			id: "aws-iso-b",
			outputs: {
				dnsSuffix: "sc2s.sgov.gov",
				dualStackDnsSuffix: "api.aws.scloud",
				implicitGlobalRegion: "us-isob-east-1",
				name: "aws-iso-b",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^us\\-isob\\-\\w+\\-\\d+$",
			regions: {
				"aws-iso-b-global": { description: "aws-iso-b global region" },
				"us-isob-east-1": { description: "US ISOB East (Ohio)" },
				"us-isob-west-1": { description: "US ISOB West" }
			}
		},
		{
			id: "aws-iso-e",
			outputs: {
				dnsSuffix: "cloud.adc-e.uk",
				dualStackDnsSuffix: "api.cloud-aws.adc-e.uk",
				implicitGlobalRegion: "eu-isoe-west-1",
				name: "aws-iso-e",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^eu\\-isoe\\-\\w+\\-\\d+$",
			regions: {
				"aws-iso-e-global": { description: "aws-iso-e global region" },
				"eu-isoe-west-1": { description: "EU ISOE West" }
			}
		},
		{
			id: "aws-iso-f",
			outputs: {
				dnsSuffix: "csp.hci.ic.gov",
				dualStackDnsSuffix: "api.aws.hci.ic.gov",
				implicitGlobalRegion: "us-isof-south-1",
				name: "aws-iso-f",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^us\\-isof\\-\\w+\\-\\d+$",
			regions: {
				"aws-iso-f-global": { description: "aws-iso-f global region" },
				"us-isof-east-1": { description: "US ISOF EAST" },
				"us-isof-south-1": { description: "US ISOF SOUTH" }
			}
		},
		{
			id: "aws-us-gov",
			outputs: {
				dnsSuffix: "amazonaws.com",
				dualStackDnsSuffix: "api.aws",
				implicitGlobalRegion: "us-gov-west-1",
				name: "aws-us-gov",
				supportsDualStack: !0,
				supportsFIPS: !0
			},
			regionRegex: "^us\\-gov\\-\\w+\\-\\d+$",
			regions: {
				"aws-us-gov-global": { description: "aws-us-gov global region" },
				"us-gov-east-1": { description: "AWS GovCloud (US-East)" },
				"us-gov-west-1": { description: "AWS GovCloud (US-West)" }
			}
		}
	],
	version: "1.1"
}, Xp = "", Zp = (e) => {
	let { partitions: t } = Yp;
	for (let n of t) {
		let { regions: t, outputs: r } = n;
		for (let [n, i] of Object.entries(t)) if (n === e) return {
			...r,
			...i
		};
	}
	for (let n of t) {
		let { regionRegex: t, outputs: r } = n;
		if (new RegExp(t).test(e)) return { ...r };
	}
	let n = t.find((e) => e.id === "aws");
	if (!n) throw Error("Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.");
	return { ...n.outputs };
}, Qp = () => Xp, $p = (e) => e?.body instanceof ReadableStream, em = [
	"BandwidthLimitExceeded",
	"EC2ThrottledException",
	"LimitExceededException",
	"PriorRequestNotComplete",
	"ProvisionedThroughputExceededException",
	"RequestLimitExceeded",
	"RequestThrottled",
	"RequestThrottledException",
	"SlowDown",
	"ThrottledException",
	"Throttling",
	"ThrottlingException",
	"TooManyRequestsException",
	"TransactionInProgressException"
], tm = [
	"TimeoutError",
	"RequestTimeout",
	"RequestTimeoutException"
], nm = [
	500,
	502,
	503,
	504
], rm = [
	"ECONNRESET",
	"ECONNREFUSED",
	"EPIPE",
	"ETIMEDOUT"
], im = [
	"EHOSTUNREACH",
	"ENETUNREACH",
	"ENOTFOUND",
	"EAI_AGAIN"
], am = (e) => e?.$retryable !== void 0, om = (e) => e.$metadata?.clockSkewCorrected, sm = (e) => {
	let t = /* @__PURE__ */ new Set([
		"Failed to fetch",
		"NetworkError when attempting to fetch resource",
		"The Internet connection appears to be offline",
		"Load failed",
		"Network request failed"
	]);
	return e && e instanceof TypeError ? t.has(e.message) : !1;
}, cm = (e) => e.$metadata?.httpStatusCode === 429 || em.includes(e.name) || e.$retryable?.throttling == 1, lm = (e, t = 0) => e?.name !== "AbortError" && (am(e) || om(e) || e.name === "InvalidSignatureException" && e.message?.includes("Signature expired") || tm.includes(e.name) || rm.includes(e?.code || "") || im.includes(e?.code || "") || nm.includes(e.$metadata?.httpStatusCode || 0) || sm(e) || dm(e) || e.cause !== void 0 && t <= 10 && lm(e.cause, t + 1)), um = (e) => {
	if (e.$metadata?.httpStatusCode !== void 0) {
		let t = e.$metadata.httpStatusCode;
		return 500 <= t && t <= 599 && !lm(e);
	}
	return !1;
};
function dm(e) {
	return e.code === "ERR_HTTP2_STREAM_ERROR" && e.message.includes("NGHTTP2_REFUSED_STREAM");
}
// node_modules/@smithy/core/dist-es/submodules/retry/util-retry/race.js
var fm = (e, t) => {
	if (!t) return e;
	let n = () => {}, r = new Promise((e, r) => {
		let i = () => r(pm(t));
		t.aborted ? i() : typeof t.addEventListener == "function" ? (t.addEventListener("abort", i, { once: !0 }), n = () => t.removeEventListener("abort", i)) : t.onabort = i;
	});
	return Promise.race([e, r]).finally(n);
}, pm = (e) => {
	let t = e.reason;
	return t instanceof Error ? Object.assign(/* @__PURE__ */ Error("Request aborted"), {
		name: "AbortError",
		cause: t
	}) : Object.assign(Error(t ? String(t) : "Request aborted"), { name: "AbortError" });
}, mm = (e) => typeof e == "object" && !!e && "name" in e && e.name === "AbortError", hm = 2e4, gm = "amz-sdk-invocation-id", _m = "amz-sdk-request";
// node_modules/@smithy/core/dist-es/submodules/retry/middleware-retry/parseRetryAfterHeader.js
function vm(e, t) {
	if (Il.isInstance(e)) for (let n in e.headers) {
		if (!Nl(e.headers, n)) continue;
		let r = n.toLowerCase();
		if (r === "retry-after") {
			let r = e.headers[n], i = NaN;
			if (r.endsWith("GMT")) try {
				i = (du(r).getTime() - Date.now()) / 1e3;
			} catch (e) {
				t?.trace?.("Failed to parse retry-after header"), t?.trace?.(e);
			}
			else r.match(/ GMT, ((\d+)|(\d+\.\d+))$/) ? i = Number(r.match(/ GMT, ([\d.]+)$/)?.[1]) : r.match(/^((\d+)|(\d+\.\d+))$/) ? i = Number(r) : Date.parse(r) >= Date.now() && (i = (Date.parse(r) - Date.now()) / 1e3);
			return isNaN(i) ? void 0 : new Date(Date.now() + i * 1e3);
		}
		if (r === "x-amz-retry-after") {
			let r = e.headers[n], i = Number(r);
			if (isNaN(i)) {
				t?.trace?.(`Failed to parse x-amz-retry-after=${r}`);
				return;
			}
			return new Date(Date.now() + i);
		}
	}
}
// node_modules/@smithy/core/dist-es/submodules/retry/middleware-retry/util.js
var ym = (e) => e instanceof Error ? e : e instanceof Object ? Object.assign(/* @__PURE__ */ Error(), e) : Error(typeof e == "string" ? e : `AWS SDK error wrapper for ${e}`);
// node_modules/@smithy/core/dist-es/submodules/retry/middleware-retry/retryMiddleware.js
function bm(e) {
	return (t) => (n, r) => async (i) => {
		let a = await t.retryStrategy(), o = await t.maxAttempts(), s = r[jl]?.abortSignal;
		if (xm(a)) {
			a = a;
			let c = (r.partition_id ?? "") + (r.__retryLongPoll ? ":longpoll" : ""), l = await fm(a.acquireInitialRetryToken(c), s), u = /* @__PURE__ */ Error(), d = 0, f = 0, { request: p } = i, m = Pl.isInstance(p);
			for (m && (p.headers[gm] = of());;) try {
				m && (p.headers[_m] = `attempt=${d + 1}; max=${o}`);
				let { response: e, output: t } = await n(i);
				return a.recordSuccess(l), t.$metadata.attempts = d + 1, t.$metadata.totalRetryDelay = f, {
					response: e,
					output: t
				};
			} catch (n) {
				let i = Sm(n, t.logger);
				if (u = ym(n), m && e(p)) throw (r.logger instanceof Ep ? console : r.logger)?.warn("An error was encountered in a non-retryable streaming request."), u;
				try {
					if (s?.aborted) throw u;
					l = await fm(a.refreshRetryTokenForRetry(l, i), s);
				} catch (e) {
					throw e !== u && s?.aborted && mm(e) ? e : (u.$metadata || (u.$metadata = {}), u.$metadata.attempts = d + 1, u.$metadata.totalRetryDelay = f, u);
				}
				d = l.getRetryCount();
				let o = l.getRetryDelay();
				f += (l?.$retryLog?.acquisitionDelay ?? 0) + o, o > 0 && await fm(new Promise((e) => setTimeout(e, o)), s);
			}
		} else return a = a, a?.mode && (r.userAgent = [...r.userAgent || [], ["cfg/retry-mode", a.mode]]), a.retry(n, i);
	};
}
var xm = (e) => e.acquireInitialRetryToken !== void 0 && e.refreshRetryTokenForRetry !== void 0 && e.recordSuccess !== void 0, Sm = (e, t) => {
	let n = {
		error: e,
		errorType: Cm(e)
	}, r = vm(e.$response, t);
	return r && (n.retryAfterHint = r), n;
}, Cm = (e) => cm(e) ? "THROTTLING" : lm(e) ? "TRANSIENT" : um(e) ? "SERVER_ERROR" : "CLIENT_ERROR", wm = {
	name: "retryMiddleware",
	tags: ["RETRY"],
	step: "finalizeRequest",
	priority: "high",
	override: !0
};
function Tm(e) {
	let t = bm(e);
	return (e) => ({ applyToStack: (n) => {
		n.add(t(e), wm);
	} });
}
// node_modules/@smithy/core/dist-es/submodules/retry/util-retry/DefaultRateLimiter.js
var Em = class e {
	static setTimeoutFn = (e, t) => setTimeout(e, t);
	beta;
	minCapacity;
	minFillRate;
	scaleConstant;
	smooth;
	enabled = !1;
	availableTokens = 0;
	lastMaxRate = 0;
	measuredTxRate = 0;
	requestCount = 0;
	fillRate;
	lastThrottleTime;
	lastTimestamp = 0;
	lastTxRateBucket;
	maxCapacity;
	timeWindow = 0;
	constructor(e) {
		this.beta = e?.beta ?? .7, this.minCapacity = e?.minCapacity ?? 1, this.minFillRate = e?.minFillRate ?? .5, this.scaleConstant = e?.scaleConstant ?? .4, this.smooth = e?.smooth ?? .8, this.lastThrottleTime = this.getCurrentTimeInSeconds(), this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds()), this.fillRate = this.minFillRate, this.maxCapacity = this.minCapacity;
	}
	async getSendToken() {
		return this.acquireTokenBucket(1);
	}
	updateClientSendingRate(e) {
		let t;
		this.updateMeasuredRate();
		let n = e;
		if (n?.errorType === "THROTTLING" || cm(n?.error ?? e)) {
			let e = this.enabled ? Math.min(this.measuredTxRate, this.fillRate) : this.measuredTxRate;
			this.lastMaxRate = e, this.calculateTimeWindow(), this.lastThrottleTime = this.getCurrentTimeInSeconds(), t = this.cubicThrottle(e), this.enableTokenBucket();
		} else this.calculateTimeWindow(), t = this.cubicSuccess(this.getCurrentTimeInSeconds());
		let r = Math.min(t, 2 * this.measuredTxRate);
		this.updateTokenBucketRate(r);
	}
	getCurrentTimeInSeconds() {
		return Date.now() / 1e3;
	}
	async acquireTokenBucket(t) {
		if (this.enabled) {
			for (this.refillTokenBucket(); t > this.availableTokens;) {
				let n = (t - this.availableTokens) / this.fillRate * 1e3;
				await new Promise((t) => e.setTimeoutFn(t, n)), this.refillTokenBucket();
			}
			this.availableTokens -= t;
		}
	}
	refillTokenBucket() {
		let e = this.getCurrentTimeInSeconds();
		if (!this.lastTimestamp) {
			this.lastTimestamp = e;
			return;
		}
		let t = (e - this.lastTimestamp) * this.fillRate;
		this.availableTokens = Math.min(this.maxCapacity, this.availableTokens + t), this.lastTimestamp = e;
	}
	calculateTimeWindow() {
		this.timeWindow = this.getPrecise((this.lastMaxRate * (1 - this.beta) / this.scaleConstant) ** (1 / 3));
	}
	cubicThrottle(e) {
		return this.getPrecise(e * this.beta);
	}
	cubicSuccess(e) {
		return this.getPrecise(this.scaleConstant * (e - this.lastThrottleTime - this.timeWindow) ** 3 + this.lastMaxRate);
	}
	enableTokenBucket() {
		this.enabled = !0;
	}
	updateTokenBucketRate(e) {
		this.refillTokenBucket(), this.fillRate = Math.max(e, this.minFillRate), this.maxCapacity = Math.max(e, this.minCapacity), this.availableTokens = Math.min(this.availableTokens, this.maxCapacity);
	}
	updateMeasuredRate() {
		let e = this.getCurrentTimeInSeconds(), t = Math.floor(e * 2) / 2;
		if (this.requestCount++, t > this.lastTxRateBucket) {
			let e = this.requestCount / (t - this.lastTxRateBucket);
			this.measuredTxRate = this.getPrecise(e * this.smooth + this.measuredTxRate * (1 - this.smooth)), this.requestCount = 0, this.lastTxRateBucket = t;
		}
	}
	getPrecise(e) {
		return parseFloat(e.toFixed(8));
	}
}, Dm = class {
	static v2026 = !0;
	static delay() {
		return 50;
	}
	static throttlingDelay() {
		return 1e3;
	}
	static cost() {
		return 14;
	}
	static throttlingCost() {
		return 5;
	}
	static modifiedCostType() {
		return "THROTTLING";
	}
}, Om = class {
	x = Dm.delay();
	computeNextBackoffDelay(e) {
		let t = Math.random() * Math.min(this.x * 2 ** e, hm);
		return Math.floor(t);
	}
	setDelayBase(e) {
		this.x = e;
	}
}, km = class {
	delay;
	count;
	cost;
	longPoll;
	$retryLog = { acquisitionDelay: 0 };
	constructor(e, t, n, r) {
		this.delay = e, this.count = t, this.cost = n, this.longPoll = r;
	}
	getRetryCount() {
		return this.count;
	}
	getRetryDelay() {
		return Math.min(hm, this.delay);
	}
	getRetryCost() {
		return this.cost;
	}
	isLongPoll() {
		return this.longPoll;
	}
}, Am;
(function(e) {
	e.STANDARD = "standard", e.ADAPTIVE = "adaptive";
})(Am ||= {});
var jm = Am.STANDARD, Mm = {
	incompatible: 1,
	attempts: 2,
	capacity: 3
}, Nm = class {
	mode = Am.STANDARD;
	retryBackoffStrategy;
	capacity = 500;
	maxAttemptsProvider;
	baseDelay;
	constructor(e) {
		typeof e == "number" ? this.maxAttemptsProvider = async () => e : typeof e == "function" ? this.maxAttemptsProvider = e : e && typeof e == "object" && (this.maxAttemptsProvider = async () => e.maxAttempts, this.baseDelay = e.baseDelay, this.retryBackoffStrategy = e.backoff), this.maxAttemptsProvider ??= async () => 3, this.baseDelay ??= Dm.delay(), this.retryBackoffStrategy ??= new Om();
	}
	async acquireInitialRetryToken(e) {
		return new km(Dm.delay(), 0, void 0, e.includes(":longpoll"));
	}
	async refreshRetryTokenForRetry(e, t) {
		let n = await this.getMaxAttempts(), r = this.retryCode(e, t, n), i = r === 0, a = e.isLongPoll?.();
		if (i || a) {
			let n = t.errorType;
			this.retryBackoffStrategy.setDelayBase(n === "THROTTLING" ? Dm.throttlingDelay() : this.baseDelay);
			let o = this.retryBackoffStrategy.computeNextBackoffDelay(e.getRetryCount()), s = o;
			if (t.retryAfterHint instanceof Date && (s = Math.max(o, Math.min(t.retryAfterHint.getTime() - Date.now(), o + 5e3))), i) {
				let t = this.getCapacityCost(n);
				this.capacity -= t;
				let r = new km(0, e.getRetryCount() + 1, t, e.isLongPoll?.() ?? !1);
				return await new Promise((e) => setTimeout(e, s)), r.$retryLog.acquisitionDelay = s, r;
			}
			{
				let e = r === Mm.capacity && a ? s : 0;
				e > 0 && await new Promise((t) => setTimeout(t, e));
			}
		}
		throw Error("No retry token available");
	}
	recordSuccess(e) {
		this.capacity = Math.min(500, this.capacity + (e.getRetryCost() ?? 1));
	}
	getCapacity() {
		return this.capacity;
	}
	async maxAttempts() {
		return this.maxAttemptsProvider();
	}
	async getMaxAttempts() {
		try {
			return await this.maxAttemptsProvider();
		} catch {
			return console.warn("Max attempts provider could not resolve. Using default of 3"), 3;
		}
	}
	retryCode(e, t, n) {
		let r = e.getRetryCount() + 1, i = this.isRetryableError(t.errorType) ? 0 : Mm.incompatible, a = r < n ? 0 : Mm.attempts, o = this.capacity >= this.getCapacityCost(t.errorType) ? 0 : Mm.capacity;
		return i || a || o;
	}
	getCapacityCost(e) {
		return e === Dm.modifiedCostType() ? Dm.throttlingCost() : Dm.cost();
	}
	isRetryableError(e) {
		return e === "THROTTLING" || e === "TRANSIENT";
	}
}, Pm = class {
	mode = Am.ADAPTIVE;
	rateLimiter;
	standardRetryStrategy;
	constructor(e, t) {
		let { rateLimiter: n } = t ?? {};
		this.rateLimiter = n ?? new Em(), this.standardRetryStrategy = t ? new Nm({
			maxAttempts: typeof e == "number" ? e : 3,
			...t
		}) : new Nm(e);
	}
	async acquireInitialRetryToken(e) {
		let t = await this.standardRetryStrategy.acquireInitialRetryToken(e);
		return await this.rateLimiter.getSendToken(), t;
	}
	async refreshRetryTokenForRetry(e, t) {
		this.rateLimiter.updateClientSendingRate(t);
		let n = await this.standardRetryStrategy.refreshRetryTokenForRetry(e, t);
		return await this.rateLimiter.getSendToken(), n;
	}
	recordSuccess(e) {
		this.rateLimiter.updateClientSendingRate({}), this.standardRetryStrategy.recordSuccess(e);
	}
	async maxAttemptsProvider() {
		return this.standardRetryStrategy.maxAttempts();
	}
}, Fm = (e, t) => {
	let { retryStrategy: n, retryMode: r } = e, { defaultMaxAttempts: i = 3, defaultBaseDelay: a = Dm.delay() } = t ?? {}, o = Bl(e.maxAttempts ?? i), s = n ? Promise.resolve(n) : void 0, c = async () => {
		let e = await o();
		return await Bl(r)() === Am.ADAPTIVE ? new Pm(o, {
			maxAttempts: e,
			baseDelay: a
		}) : new Nm({
			maxAttempts: e,
			baseDelay: a
		});
	};
	return Object.assign(e, {
		maxAttempts: o,
		retryStrategy: () => s ??= c()
	});
}, Im = Tm($p), Lm = /\d{12}\.ddb/;
async function Rm(e, t, n) {
	if (n.request?.headers?.["smithy-protocol"] === "rpc-v2-cbor" && vl(e, "PROTOCOL_RPC_V2_CBOR", "M"), typeof t.retryStrategy == "function") {
		let n = await t.retryStrategy();
		if (typeof n.mode == "string") switch (n.mode) {
			case Am.ADAPTIVE:
				vl(e, "RETRY_MODE_ADAPTIVE", "F");
				break;
			case Am.STANDARD: vl(e, "RETRY_MODE_STANDARD", "E");
		}
	}
	if (typeof t.accountIdEndpointMode == "function") {
		let n = e.endpointV2;
		switch (String(n?.url?.hostname).match(Lm) && vl(e, "ACCOUNT_ID_ENDPOINT", "O"), await t.accountIdEndpointMode?.()) {
			case "disabled":
				vl(e, "ACCOUNT_ID_MODE_DISABLED", "Q");
				break;
			case "preferred":
				vl(e, "ACCOUNT_ID_MODE_PREFERRED", "P");
				break;
			case "required": vl(e, "ACCOUNT_ID_MODE_REQUIRED", "R");
		}
	}
	let r = e.__smithy_context?.selectedHttpAuthScheme?.identity;
	if (r?.$source) {
		let t = r;
		t.accountId && vl(e, "RESOLVED_ACCOUNT_ID", "T");
		for (let [n, r] of Object.entries(t.$source ?? {})) vl(e, n, r);
	}
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/middleware-user-agent/constants.js
var zm = "user-agent", Bm = "x-amz-user-agent", Vm = /[^!$%&'*+\-.^_`|~\w]/g, Hm = /[^!$%&'*+\-.^_`|~\w#]/g, Um = 1024;
function Wm(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		if (t.length + r.length + 1 <= Um) t.length ? t += "," + r : t += r;
		else break;
	}
	return t;
}
// node_modules/@aws-sdk/core/dist-es/submodules/client/middleware-user-agent/user-agent-middleware.js
var Gm = (e) => (t, n) => async (r) => {
	let { request: i } = r;
	if (!Pl.isInstance(i)) return t(r);
	let { headers: a } = i, o = n?.userAgent?.map(Km) || [], s = (await e.defaultUserAgentProvider()).map(Km);
	await Rm(n, e, r);
	let c = n;
	s.push(`m/${Wm(Object.assign({}, n.__smithy_context?.features, c.__aws_sdk_context?.features))}`);
	let l = e?.customUserAgent?.map(Km) || [], u = await e.userAgentAppId();
	u && s.push(Km(["app", `${u}`]));
	let d = Qp(), f = (d ? [d] : []).concat([
		...s,
		...o,
		...l
	]).join(" "), p = [...s.filter((e) => e.startsWith("aws-sdk-")), ...l].join(" ");
	return e.runtime === "browser" ? a[Bm] = f : (p && (a[Bm] = a["x-amz-user-agent"] ? `${a[zm]} ${p}` : p), a[zm] = f), t({
		...r,
		request: i
	});
}, Km = (e) => {
	let t = e[0].split("/").map((e) => e.replace(Vm, "-")).join("/"), n = e[1]?.replace(Hm, "-"), r = t.indexOf("/"), i = t.substring(0, r), a = t.substring(r + 1);
	return i === "api" && (a = a.toLowerCase()), [
		i,
		a,
		n
	].filter((e) => e && e.length > 0).reduce((e, t, n) => {
		switch (n) {
			case 0: return t;
			case 1: return `${e}/${t}`;
			default: return `${e}#${t}`;
		}
	}, "");
}, qm = {
	name: "getUserAgentMiddleware",
	step: "build",
	priority: "low",
	tags: ["SET_USER_AGENT", "USER_AGENT"],
	override: !0
}, Jm = (e) => ({ applyToStack: (t) => {
	t.add(Gm(e), qm);
} }), Ym = ({ serviceId: e, clientVersion: t }) => async (n) => {
	let r = typeof window < "u" ? window.navigator : void 0, i = r?.userAgent ?? "", a = r?.userAgentData?.platform ?? Xm.os(i) ?? "other", o = r?.userAgentData?.brands ?? [], s = o[o.length - 1], c = s?.brand ?? Xm.browser(i) ?? "unknown", l = s?.version ?? "unknown", u = [
		["aws-sdk-js", t],
		["ua", "2.1"],
		[`os/${a}`, void 0],
		["lang/js"],
		["md/browser", `${c}_${l}`]
	];
	e && u.push([`api/${e}`, t]);
	let d = await n?.userAgentAppId?.();
	return d && u.push([`app/${d}`]), u;
}, Xm = {
	os(e) {
		if (/iPhone|iPad|iPod/.test(e)) return "iOS";
		if (/Macintosh|Mac OS X/.test(e)) return "macOS";
		if (/Windows NT/.test(e)) return "Windows";
		if (/Android/.test(e)) return "Android";
		if (/Linux/.test(e)) return "Linux";
	},
	browser(e) {
		if (/EdgiOS|EdgA|Edg\//.test(e)) return "Microsoft Edge";
		if (/Firefox\//.test(e)) return "Firefox";
		if (/Chrome\//.test(e)) return "Chrome";
		if (/Safari\//.test(e)) return "Safari";
	}
}, Zm = (e, t = !1) => {
	if (t) {
		for (let t of e.split(".")) if (!Zm(t)) return !1;
		return !0;
	}
	return !(!Rl(e) || e.length < 3 || e.length > 63 || e !== e.toLowerCase() || Od(e));
}, Qm = ":", $m = "/", eh = {
	isVirtualHostableS3Bucket: Zm,
	parseArn: (e) => {
		let t = e.split(Qm);
		if (t.length < 6) return null;
		let [n, r, i, a, o, ...s] = t;
		return n !== "arn" || r === "" || i === "" || s.join(Qm) === "" ? null : {
			partition: r,
			service: i,
			region: a,
			accountId: o,
			resourceId: s.map((e) => e.split($m)).flat()
		};
	},
	partition: Zp
};
yd.aws = eh;
// node_modules/@smithy/core/dist-es/submodules/config/property-provider/memoize.js
var th = (e, t, n) => {
	let r, i, a, o = !1, s = async () => {
		i ||= e();
		try {
			r = await i, a = !0, o = !1;
		} finally {
			i = void 0;
		}
		return r;
	};
	return t === void 0 ? async (e) => ((!a || e?.forceRefresh) && (r = await s()), r) : async (e) => ((!a || e?.forceRefresh) && (r = await s()), o ? r : n && !n(r) ? (o = !0, r) : (t(r) && await s(), r));
}, nh = /* @__PURE__ */ new Set(), rh = (e, t = Rl) => {
	if (!nh.has(e) && !t(e)) {
		if (e === "*") console.warn("@smithy/config-resolver WARN - Please use the caller region instead of \"*\". See \"sigv4a\" in https://github.com/aws/aws-sdk-js-v3/blob/main/supplemental-docs/CLIENTS.md.");
		else throw Error(`Region not accepted: region="${e}" is not a valid hostname component.`);
	} else nh.add(e);
}, ih = (e) => typeof e == "string" && (e.startsWith("fips-") || e.endsWith("-fips")), ah = (e) => ih(e) ? ["fips-aws-global", "aws-fips"].includes(e) ? "us-east-1" : e.replace(/fips-(dkr-|prod-)?|-fips/, "") : e, oh = (e) => {
	let { region: t, useFipsEndpoint: n } = e;
	if (!t) throw Error("Region is missing");
	return Object.assign(e, {
		region: async () => {
			let e = ah(typeof t == "function" ? await t() : t);
			return rh(e), e;
		},
		useFipsEndpoint: async () => ih(typeof t == "string" ? t : await t()) ? !0 : typeof n == "function" ? n() : Promise.resolve(!!n)
	});
}, sh = [
	"in-region",
	"cross-region",
	"mobile",
	"standard",
	"legacy"
], ch = ({ defaultsMode: e } = {}) => th(async () => {
	let t = typeof e == "function" ? await e() : e;
	switch (t?.toLowerCase()) {
		case "auto": return Promise.resolve(lh() ? "mobile" : "standard");
		case "mobile":
		case "in-region":
		case "cross-region":
		case "standard":
		case "legacy": return Promise.resolve(t?.toLocaleLowerCase());
		case void 0: return Promise.resolve("legacy");
		default: throw Error(`Invalid parameter for "defaultsMode", expect ${sh.join(", ")}, got ${t}`);
	}
}), lh = () => {
	let e = window?.navigator;
	if (e?.connection) {
		let { effectiveType: t, rtt: n, downlink: r } = e.connection;
		if (typeof t == "string" && t !== "4g" || Number(n) > 100 || Number(r) < 10) return !0;
	}
	return e?.userAgentData?.mobile || typeof e?.maxTouchPoints == "number" && e?.maxTouchPoints > 1;
}, uh = (e) => ({
	setRegion(t) {
		e.region = t;
	},
	region() {
		return e.region;
	}
}), dh = (e) => ({ region: e.region() });
// node_modules/@smithy/core/dist-es/submodules/checksum/chunked-blob-reader/chunked-blob-reader.js
async function fh(e, t, n = 1048576) {
	let r = e.size, i = 0;
	for (; i < r;) {
		let a = e.slice(i, Math.min(r, i + n));
		t(new Uint8Array(await a.arrayBuffer())), i += a.size;
	}
}
// node_modules/@smithy/core/dist-es/submodules/checksum/hash-blob-browser/blobHasher.js
var ph = async function(e, t) {
	let n = new e();
	return await fh(t, (e) => {
		n.update(e);
	}), n.digest();
}, mh = class {
	digestLength = 16;
	state = Uint32Array.from(hh);
	writeBuffer = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(64));
	bufferLength = 0;
	bytesHashed = 0;
	update(e) {
		let t = Xu(e), n = 0, r = t.byteLength;
		for (this.bytesHashed += r; r > 0;) this.writeBuffer.setUint8(this.bufferLength++, t[n++]), --r, this.bufferLength === 64 && (yh(this.state, this.writeBuffer), this.bufferLength = 0);
	}
	async digest() {
		let e = Uint32Array.from(this.state), t = new DataView(this.writeBuffer.buffer.slice(0)), n = this.bufferLength, r = this.bytesHashed * 8;
		if (t.setUint8(n++, 128), this.bufferLength % 64 >= 56) {
			for (let e = n; e < 64; ++e) t.setUint8(e, 0);
			yh(e, t), n = 0;
		}
		for (let e = n; e < 56; ++e) t.setUint8(e, 0);
		t.setUint32(56, r >>> 0, !0), t.setUint32(60, Math.floor(r / 2 ** 32), !0), yh(e, t);
		let i = /* @__PURE__ */ new Uint8Array(16), a = new DataView(i.buffer);
		for (let t = 0; t < 4; ++t) a.setUint32(t * 4, e[t], !0);
		return i;
	}
	reset() {
		this.state.set(hh), this.writeBuffer = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(64)), this.bufferLength = 0, this.bytesHashed = 0;
	}
}, hh = [
	0x67452301,
	0xefcdab89,
	0x98badcfe,
	271733878
], gh = 0xffffffff, _h = Uint8Array.of(7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21), vh = Array.from({ length: 64 }, (e, t) => Math.abs(Math.sin(t + 1)) * 2 ** 32 >>> 0);
function yh(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3];
	for (let e = 0; e < 64; ++e) {
		let o, s;
		e < 16 ? (o = r & i | ~r & a, s = e) : e < 32 ? (o = a & r | i & ~a, s = (5 * e + 1) % 16) : e < 48 ? (o = r ^ i ^ a, s = (3 * e + 5) % 16) : (o = i ^ (r | ~a), s = 7 * e % 16);
		let c = t.getUint32(s * 4, !0), l = a;
		a = i, i = r;
		let u = _h[(e >> 4) * 4 + (e & 3)], d = (n + o & gh) + (c + vh[e] & gh) & gh;
		r = r + ((d << u | d >>> 32 - u) >>> 0) & gh, n = l;
	}
	e[0] = e[0] + n & gh, e[1] = e[1] + r & gh, e[2] = e[2] + i & gh, e[3] = e[3] + a & gh;
}
// node_modules/@smithy/core/dist-es/submodules/checksum/crc32/Crc32Js.js
var bh = /* @__PURE__ */ new Uint32Array(256);
for (let e = 0; e < 256; ++e) {
	let t = e;
	for (let e = 0; e < 8; ++e) t = t & 1 ? 0xedb88320 ^ t >>> 1 : t >>> 1;
	bh[e] = t >>> 0;
}
var xh = 0xffffffff, Sh = class {
	digestLength = 4;
	checksum = xh;
	update(e) {
		for (let t = 0; t < e.length; ++t) this.checksum = this.checksum >>> 8 ^ bh[(this.checksum ^ e[t]) & 255];
	}
	digestSync() {
		return (this.checksum ^ xh) >>> 0;
	}
	async digest() {
		let e = this.digestSync(), t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e, !1), t;
	}
	reset() {
		this.checksum = xh;
	}
}, Ch = 64, wh = 32, Th = 2 ** 53 - 1, Eh = class e {
	digestLength = wh;
	state = Int32Array.from(Dh);
	w;
	buffer = /* @__PURE__ */ new Uint8Array(64);
	bufferLength = 0;
	bytesHashed = 0;
	finished = !1;
	inner;
	outer;
	constructor(t) {
		if (t) {
			let n = e.normalizeKey(t);
			this.inner = new e(), this.outer = new e();
			let { inner: r, outer: i } = this, a = /* @__PURE__ */ new Uint8Array(128);
			for (let e = 0; e < Ch; ++e) a[e] = 54 ^ n[e], a[e + Ch] = 92 ^ n[e];
			r.update(a.subarray(0, Ch)), i.update(a.subarray(Ch));
		}
	}
	update(e) {
		if (this.finished) throw Error("Attempted to update an already finished HMAC.");
		if (this.inner) {
			this.inner.update(e);
			return;
		}
		let t = Xu(e), n = 0, { byteLength: r } = t;
		if (this.bytesHashed += r, this.bytesHashed * 8 > Th) throw Error("Cannot hash more than 2^53 - 1 bits");
		for (; r > 0;) this.buffer[this.bufferLength++] = t[n++], r--, this.bufferLength === Ch && (this.hashBuffer(), this.bufferLength = 0);
	}
	async digest() {
		let { inner: e, outer: t } = this;
		if (e && t) {
			if (this.finished) throw Error("Attempted to digest an already finished HMAC.");
			this.finished = !0;
			let n = e.digestSync();
			return t.update(n), t.digestSync();
		}
		return this.digestSync();
	}
	reset() {
		this.state = Int32Array.from(Dh), this.buffer = /* @__PURE__ */ new Uint8Array(64), this.bufferLength = 0, this.bytesHashed = 0;
	}
	digestSync() {
		let e = this.state.slice(), t = this.buffer.slice(), n = this.bufferLength, r = this.bytesHashed * 8, i = new DataView(t.buffer, t.byteOffset, t.byteLength);
		if (i.setUint8(n++, 128), (n - 1) % Ch >= 56) {
			for (let e = n; e < Ch; ++e) i.setUint8(e, 0);
			this.hashBufferWith(e, t), n = 0;
		}
		for (let e = n; e < 56; ++e) i.setUint8(e, 0);
		i.setUint32(56, Math.floor(r / 4294967296), !1), i.setUint32(60, r, !1), this.hashBufferWith(e, t);
		let a = new Uint8Array(wh);
		for (let t = 0; t < 8; ++t) a[t * 4] = e[t] >>> 24 & 255, a[t * 4 + 1] = e[t] >>> 16 & 255, a[t * 4 + 2] = e[t] >>> 8 & 255, a[t * 4 + 3] = e[t] >>> 0 & 255;
		return a;
	}
	static normalizeKey(t) {
		let n = Xu(t);
		if (n.byteLength > Ch) {
			let t = new e();
			t.update(n);
			let r = t.digestSync(), i = new Uint8Array(Ch);
			return i.set(r), i;
		}
		if (n.byteLength < Ch) {
			let e = new Uint8Array(Ch);
			return e.set(n), e;
		}
		return n;
	}
	hashBuffer() {
		this.hashBufferWith(this.state, this.buffer);
	}
	hashBufferWith(e, t) {
		let n = this.w ??= /* @__PURE__ */ new Int32Array(64), r = e[0], i = e[1], a = e[2], o = e[3], s = e[4], c = e[5], l = e[6], u = e[7];
		for (let e = 0; e < Ch; ++e) {
			if (e < 16) n[e] = (t[e * 4] & 255) << 24 | (t[e * 4 + 1] & 255) << 16 | (t[e * 4 + 2] & 255) << 8 | t[e * 4 + 3] & 255;
			else {
				let t = n[e - 2], r = (t >>> 17 | t << 15) ^ (t >>> 19 | t << 13) ^ t >>> 10;
				t = n[e - 15];
				let i = (t >>> 7 | t << 25) ^ (t >>> 18 | t << 14) ^ t >>> 3;
				n[e] = (r + n[e - 7] | 0) + (i + n[e - 16] | 0);
			}
			let d = (((s >>> 6 | s << 26) ^ (s >>> 11 | s << 21) ^ (s >>> 25 | s << 7)) + (s & c ^ ~s & l) | 0) + (u + (Oh[e] + n[e] | 0) | 0) | 0, f = ((r >>> 2 | r << 30) ^ (r >>> 13 | r << 19) ^ (r >>> 22 | r << 10)) + (r & i ^ r & a ^ i & a) | 0;
			u = l, l = c, c = s, s = o + d | 0, o = a, a = i, i = r, r = d + f | 0;
		}
		e[0] += r, e[1] += i, e[2] += a, e[3] += o, e[4] += s, e[5] += c, e[6] += l, e[7] += u;
	}
}, Dh = new Int32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), Oh = new Int32Array([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), { digest: kh, sign: Ah, importKey: jh } = globalThis?.crypto?.subtle ?? {}, Mh = typeof kh == "function" && typeof Ah == "function" && typeof jh == "function" ? globalThis.crypto.subtle : void 0, Nh = 8388608, Ph = class {
	digestLength = 32;
	secret;
	pending = [];
	pendingBytes = 0;
	fallback;
	finished = !1;
	constructor(e) {
		e && (this.secret = Xu(e));
	}
	update(e) {
		if (this.finished) throw Error("Attempted to update an already finished HMAC.");
		this.fallback ? this.fallback.update(e) : (this.pending.push(e.slice()), this.pendingBytes += e.byteLength, this.pendingBytes >= Nh && this.switchToFallback());
	}
	async digest() {
		if (this.fallback) return this.fallback.digest();
		if (this.secret && this.finished) throw Error("Attempted to digest an already finished HMAC.");
		let e = Zu(this.pending);
		if (Mh) {
			if (this.secret) {
				this.finished = !0;
				let t = await Mh.importKey("raw", this.secret, {
					name: "HMAC",
					hash: "SHA-256"
				}, !1, ["sign"]), n = await Mh.sign("HMAC", t, e);
				return new Uint8Array(n);
			}
			let t = await Mh.digest("SHA-256", e);
			return new Uint8Array(t);
		}
		let t = new Eh(this.secret);
		return t.update(e), t.digest();
	}
	reset() {
		this.pending = [], this.pendingBytes = 0, this.fallback = void 0, this.finished = !1;
	}
	switchToFallback() {
		let e = new Eh(this.secret);
		for (let t of this.pending) e.update(t);
		this.fallback = e, this.pending = [], this.pendingBytes = 0;
	}
}, Fh = (e) => {
	let { requestChecksumCalculation: t, responseChecksumValidation: n, requestStreamBufferSize: r } = e;
	return Object.assign(e, {
		requestChecksumCalculation: Bl(t ?? pl),
		responseChecksumValidation: Bl(n ?? ml),
		requestStreamBufferSize: Number(r ?? 0),
		checksumAlgorithms: e.checksumAlgorithms ?? {}
	});
}, Ih = (e) => (t, n) => async (r) => {
	let i = await e.region(), a = e.region, o = () => {};
	n.__s3RegionRedirect && (Object.defineProperty(e, "region", {
		writable: !1,
		value: async () => n.__s3RegionRedirect
	}), o = () => Object.defineProperty(e, "region", {
		writable: !0,
		value: a
	}));
	try {
		let a = await t(r);
		if (n.__s3RegionRedirect && (o(), i !== await e.region())) throw Error("Region was not restored following S3 region redirect.");
		return a;
	} catch (e) {
		throw o(), e;
	}
}, Lh = {
	tags: ["REGION_REDIRECT", "S3"],
	name: "regionRedirectEndpointMiddleware",
	override: !0,
	relation: "before",
	toMiddleware: "endpointV2Middleware"
};
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/middleware-region-redirect/region-redirect-middleware.js
function Rh(e) {
	return (t, n) => async (r) => {
		try {
			return await t(r);
		} catch (i) {
			if (e.followRegionRedirects) {
				let a = i?.$metadata?.httpStatusCode, o = n.commandName === "HeadBucketCommand", s = i?.$response?.headers?.["x-amz-bucket-region"];
				if (s && (a === 301 || a === 400 && (i?.name === "IllegalLocationConstraintException" || o))) {
					try {
						let t = s;
						n.logger?.debug(`Redirecting from ${await e.region()} to ${t}`), n.__s3RegionRedirect = t, vl(n, "S3_REGION_REDIRECT", "Ah");
					} catch (e) {
						throw Error("Region redirect failed: " + e);
					}
					return t(r);
				}
			}
			throw i;
		}
	};
}
var zh = {
	step: "initialize",
	tags: ["REGION_REDIRECT", "S3"],
	name: "regionRedirectMiddleware",
	override: !0
}, Bh = (e) => ({ applyToStack: (t) => {
	t.add(Rh(e), zh), t.addRelativeTo(Ih(e), Lh);
} }), Vh = class e {
	data;
	lastPurgeTime = Date.now();
	static EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = 3e4;
	constructor(e = {}) {
		this.data = e;
	}
	get(e) {
		let t = this.data[e];
		if (t) return t;
	}
	set(e, t) {
		return this.data[e] = t, t;
	}
	delete(e) {
		delete this.data[e];
	}
	clear() {
		this.data = {};
	}
	async purgeExpired() {
		let t = Date.now();
		if (this.lastPurgeTime + e.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS > t) return;
		let n = this.data;
		for (let e in n) {
			let r = n[e];
			if (!r.isRefreshing) {
				let i = await r.identity;
				i.expiration && i.expiration.getTime() < t && n[e] === r && delete n[e];
			}
		}
	}
}, Hh = class {
	_identity;
	isRefreshing;
	accessed;
	constructor(e, t = !1, n = Date.now()) {
		this._identity = e, this.isRefreshing = t, this.accessed = n;
	}
	get identity() {
		return this.accessed = Date.now(), this._identity;
	}
}, Uh = class e {
	createSessionFn;
	cache;
	static REFRESH_WINDOW_MS = 6e4;
	accessKeyId;
	cacheGeneration = 0;
	constructor(e, t = new Vh()) {
		this.createSessionFn = e, this.cache = t;
	}
	async getS3ExpressIdentity(t, n) {
		let r = n.Bucket, { cache: i } = this;
		t.accessKeyId !== this.accessKeyId && (this.accessKeyId = t.accessKeyId, this.cacheGeneration++, i.clear());
		let a = this.cacheGeneration, o = i.get(r);
		return o ? o.identity.then((t) => (t.expiration?.getTime() ?? 0) < Date.now() ? i.set(r, new Hh(this.getIdentity(r))).identity : ((t.expiration?.getTime() ?? 0) < Date.now() + e.REFRESH_WINDOW_MS && !o.isRefreshing && (o.isRefreshing = !0, this.getIdentity(r).then((e) => {
			a === this.cacheGeneration && i.set(r, new Hh(Promise.resolve(e)));
		})), t)) : i.set(r, new Hh(this.getIdentity(r))).identity;
	}
	async getIdentity(e) {
		await this.cache.purgeExpired().catch((e) => {
			console.warn("Error while clearing expired entries in S3ExpressIdentityCache: \n" + e);
		});
		let t = await this.createSessionFn(e);
		if (!t.Credentials?.AccessKeyId || !t.Credentials?.SecretAccessKey) throw Error("s3#createSession response credential missing AccessKeyId or SecretAccessKey.");
		return {
			accessKeyId: t.Credentials.AccessKeyId,
			secretAccessKey: t.Credentials.SecretAccessKey,
			sessionToken: t.Credentials.SessionToken,
			expiration: t.Credentials.Expiration ? new Date(t.Credentials.Expiration) : void 0
		};
	}
}, Wh = (e, { session: t }) => {
	let [n, r] = t, { forcePathStyle: i, useAccelerateEndpoint: a, disableMultiregionAccessPoints: o, followRegionRedirects: s, s3ExpressIdentityProvider: c, bucketEndpoint: l, expectContinueHeader: u } = e;
	return Object.assign(e, {
		forcePathStyle: i ?? !1,
		useAccelerateEndpoint: a ?? !1,
		disableMultiregionAccessPoints: o ?? !1,
		followRegionRedirects: s ?? !1,
		s3ExpressIdentityProvider: c ?? new Uh(async (e) => n().send(new r({ Bucket: e }))),
		bucketEndpoint: l ?? !1,
		expectContinueHeader: u ?? 2097152
	});
}, Gh = class {
	format(e) {
		let t = [];
		for (let n in e) {
			if (!Nl(e, n)) continue;
			let r = Cl(n);
			t.push(Uint8Array.from([r.byteLength]), r, this.formatHeaderValue(e[n]));
		}
		let n = new Uint8Array(t.reduce((e, t) => e + t.byteLength, 0)), r = 0;
		for (let e of t) n.set(e, r), r += e.byteLength;
		return n;
	}
	formatHeaderValue(e) {
		switch (e.type) {
			case "boolean": return Uint8Array.from([+!e.value]);
			case "byte": return Uint8Array.from([2, e.value]);
			case "short":
				let t = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(3));
				return t.setUint8(0, 3), t.setInt16(1, e.value, !1), new Uint8Array(t.buffer);
			case "integer":
				let n = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(5));
				return n.setUint8(0, 4), n.setInt32(1, e.value, !1), new Uint8Array(n.buffer);
			case "long":
				let r = /* @__PURE__ */ new Uint8Array(9);
				return r[0] = 5, r.set(e.value.bytes, 1), r;
			case "binary":
				let i = new DataView(new ArrayBuffer(3 + e.value.byteLength));
				i.setUint8(0, 6), i.setUint16(1, e.value.byteLength, !1);
				let a = new Uint8Array(i.buffer);
				return a.set(e.value, 3), a;
			case "string":
				let o = Cl(e.value), s = new DataView(new ArrayBuffer(3 + o.byteLength));
				s.setUint8(0, 7), s.setUint16(1, o.byteLength, !1);
				let c = new Uint8Array(s.buffer);
				return c.set(o, 3), c;
			case "timestamp":
				let l = /* @__PURE__ */ new Uint8Array(9);
				return l[0] = 8, l.set(Jh.fromNumber(e.value.valueOf()).bytes, 1), l;
			case "uuid":
				if (!qh.test(e.value)) throw Error(`Invalid UUID received: ${e.value}`);
				let u = /* @__PURE__ */ new Uint8Array(17);
				return u[0] = 9, u.set(Ku(e.value.replace(/-/g, "")), 1), u;
		}
	}
}, Kh;
(function(e) {
	e[e.boolTrue = 0] = "boolTrue", e[e.boolFalse = 1] = "boolFalse", e[e.byte = 2] = "byte", e[e.short = 3] = "short", e[e.integer = 4] = "integer", e[e.long = 5] = "long", e[e.byteArray = 6] = "byteArray", e[e.string = 7] = "string", e[e.timestamp = 8] = "timestamp", e[e.uuid = 9] = "uuid";
})(Kh ||= {});
var qh = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/, Jh = class e {
	bytes;
	constructor(e) {
		if (this.bytes = e, e.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes");
	}
	static fromNumber(t) {
		if (t > 0x8000000000000000 || t < -0x8000000000000000) throw Error(`${t} is too large (or, if negative, too small) to represent as an Int64`);
		let n = /* @__PURE__ */ new Uint8Array(8);
		for (let e = 7, r = Math.abs(Math.round(t)); e > -1 && r > 0; e--, r /= 256) n[e] = r;
		return t < 0 && Yh(n), new e(n);
	}
	valueOf() {
		let e = this.bytes.slice(0), t = e[0] & 128;
		return t && Yh(e), parseInt(qu(e), 16) * (t ? -1 : 1);
	}
	toString() {
		return String(this.valueOf());
	}
};
function Yh(e) {
	for (let t = 0; t < 8; t++) e[t] ^= 255;
	for (let t = 7; t > -1 && (e[t]++, e[t] === 0); t--);
}
// node_modules/@smithy/signature-v4/dist-es/constants.js
var Xh = "X-Amz-Algorithm", Zh = "X-Amz-Credential", Qh = "X-Amz-Date", $h = "X-Amz-SignedHeaders", eg = "X-Amz-Expires", tg = "X-Amz-Signature", ng = "X-Amz-Security-Token", rg = "authorization", ig = Qh.toLowerCase(), ag = [
	rg,
	ig,
	"date"
];
tg.toLowerCase();
var og = "x-amz-content-sha256", sg = ng.toLowerCase(), cg = {
	authorization: !0,
	"cache-control": !0,
	connection: !0,
	expect: !0,
	from: !0,
	"keep-alive": !0,
	"max-forwards": !0,
	pragma: !0,
	referer: !0,
	te: !0,
	trailer: !0,
	"transfer-encoding": !0,
	upgrade: !0,
	"user-agent": !0,
	"x-amzn-trace-id": !0
}, lg = /^proxy-/, ug = /^sec-/, dg = "AWS4-HMAC-SHA256", fg = "AWS4-HMAC-SHA256-PAYLOAD", pg = "UNSIGNED-PAYLOAD", mg = "aws4_request", hg = ({ query: e = {} }) => {
	let t = [], n = {};
	for (let r in e) {
		if (!Nl(e, r) || r.toLowerCase() === "x-amz-signature") continue;
		let i = Xf(r);
		t.push(i);
		let a = e[r];
		typeof a == "string" ? n[i] = `${i}=${Xf(a)}` : Array.isArray(a) && (n[i] = a.slice(0).reduce((e, t) => e.concat([`${i}=${Xf(t)}`]), []).sort().join("&"));
	}
	return t.sort().map((e) => n[e]).filter((e) => e).join("&");
}, gg = (e) => _g(e).toISOString().replace(/\.\d{3}Z$/, "Z"), _g = (e) => typeof e == "number" ? /* @__PURE__ */ new Date(e * 1e3) : typeof e == "string" ? Number(e) ? /* @__PURE__ */ new Date(Number(e) * 1e3) : new Date(e) : e, vg = class {
	service;
	regionProvider;
	credentialProvider;
	sha256;
	uriEscapePath;
	applyChecksum;
	constructor({ applyChecksum: e, credentials: t, region: n, service: r, sha256: i, uriEscapePath: a = !0 }) {
		this.service = r, this.sha256 = i, this.uriEscapePath = a, this.applyChecksum = typeof e != "boolean" || e, this.regionProvider = Bl(n), this.credentialProvider = Bl(t);
	}
	createCanonicalRequest(e, t, n) {
		let r = Object.keys(t).sort();
		return `${e.method}
${this.getCanonicalPath(e)}
${hg(e)}
${r.map((e) => `${e}:${t[e]}`).join("\n")}

${r.join(";")}
${n}`;
	}
	async createStringToSign(e, t, n, r) {
		let i = new this.sha256();
		return i.update(Xu(n)), `${r}
${e}
${t}
${qu(await i.digest())}`;
	}
	getCanonicalPath({ path: e }) {
		if (this.uriEscapePath) {
			let t = [];
			for (let n of e.split("/")) n?.length !== 0 && n !== "." && (n === ".." ? t.pop() : t.push(n));
			return Xf(`${e?.startsWith("/") ? "/" : ""}${t.join("/")}${t.length > 0 && e?.endsWith("/") ? "/" : ""}`).replace(/%2F/g, "/");
		}
		return e;
	}
	validateResolvedCredentials(e) {
		if (typeof e != "object" || typeof e.accessKeyId != "string" || typeof e.secretAccessKey != "string") throw Error("Resolved credential object is not valid");
	}
	formatDate(e) {
		let t = gg(e).replace(/[-:]/g, "");
		return {
			longDate: t,
			shortDate: t.slice(0, 8)
		};
	}
	getCanonicalHeaderList(e) {
		return Object.keys(e).sort().join(";");
	}
}, yg = {}, bg = [], xg = (e, t, n) => `${e}/${t}/${n}/${mg}`, Sg = async (e, t, n, r, i) => {
	let a = `${n}:${r}:${i}:${qu(await Cg(e, t.secretAccessKey, t.accessKeyId))}:${t.sessionToken}`;
	if (a in yg) return yg[a];
	for (bg.push(a); bg.length > 50;) delete yg[bg.shift()];
	let o = `AWS4${t.secretAccessKey}`;
	for (let t of [
		n,
		r,
		i,
		mg
	]) o = await Cg(e, o, t);
	return yg[a] = o;
}, Cg = (e, t, n) => {
	let r = new e(t);
	return r.update(Xu(n)), r.digest();
}, wg = ({ headers: e }, t, n) => {
	let r = {};
	for (let i of Object.keys(e).sort()) {
		if (e[i] == null) continue;
		let a = i.toLowerCase();
		(Nl(cg, a) || t?.has(a) || lg.test(a) || ug.test(a)) && (!n || n && !n.has(a)) || (a === "__proto__" && rf(r), r[a] = e[i].replace(/[\r\n]/g, " ").replace(/[ \t]+/g, " ").replace(/^ | $/g, ""));
	}
	return r;
}, Tg = async ({ headers: e, body: t }, n) => {
	for (let t in e) if (Nl(e, t) && t.toLowerCase() === "x-amz-content-sha256") return e[t];
	if (t == null) return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
	if (typeof t == "string" || ArrayBuffer.isView(t) || Qu(t)) {
		let e = new n();
		return e.update(Xu(t)), qu(await e.digest());
	}
	return pg;
}, Eg = (e, t) => {
	e = e.toLowerCase();
	for (let n in t) if (Nl(t, n) && e === n.toLowerCase()) return !0;
	return !1;
}, Dg = (e, t = {}) => {
	let { headers: n, query: r = {} } = Pl.clone(e);
	for (let e in n) {
		if (!Nl(n, e)) continue;
		let i = e.toLowerCase();
		(i.slice(0, 6) === "x-amz-" && !t.unhoistableHeaders?.has(i) || t.hoistableHeaders?.has(i)) && (r[e] = n[e], delete n[e]);
	}
	return {
		...e,
		headers: n,
		query: r
	};
}, Og = (e) => {
	e = Pl.clone(e);
	for (let t in e.headers) Nl(e.headers, t) && ag.indexOf(t.toLowerCase()) > -1 && delete e.headers[t];
	return e;
}, kg = class extends vg {
	headerFormatter = new Gh();
	constructor({ applyChecksum: e, credentials: t, region: n, service: r, sha256: i, uriEscapePath: a = !0 }) {
		super({
			applyChecksum: e,
			credentials: t,
			region: n,
			service: r,
			sha256: i,
			uriEscapePath: a
		});
	}
	async presign(e, t = {}) {
		let { signingDate: n = /* @__PURE__ */ new Date(), expiresIn: r = 3600, unsignableHeaders: i, unhoistableHeaders: a, signableHeaders: o, hoistableHeaders: s, signingRegion: c, signingService: l } = t, u = await this.credentialProvider();
		this.validateResolvedCredentials(u);
		let d = c ?? await this.regionProvider(), { longDate: f, shortDate: p } = this.formatDate(n);
		if (r > 604800) return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
		let m = xg(p, d, l ?? this.service), h = Dg(Og(e), {
			unhoistableHeaders: a,
			hoistableHeaders: s
		});
		u.sessionToken && (h.query[ng] = u.sessionToken), h.query[Xh] = dg, h.query[Zh] = `${u.accessKeyId}/${m}`, h.query[Qh] = f, h.query[eg] = r.toString(10);
		let g = wg(h, i, o);
		return h.query[$h] = this.getCanonicalHeaderList(g), h.query[tg] = await this.getSignature(f, m, this.getSigningKey(u, d, p, l), this.createCanonicalRequest(h, g, await Tg(e, this.sha256))), h;
	}
	async sign(e, t) {
		return typeof e == "string" ? this.signString(e, t) : e.headers && e.payload ? this.signEvent(e, t) : e.message ? this.signMessage(e, t) : this.signRequest(e, t);
	}
	async signEvent({ headers: e, payload: t }, { signingDate: n = /* @__PURE__ */ new Date(), priorSignature: r, signingRegion: i, signingService: a, eventStreamCredentials: o }) {
		let s = i ?? await this.regionProvider(), { shortDate: c, longDate: l } = this.formatDate(n), u = xg(c, s, a ?? this.service), d = await Tg({
			headers: {},
			body: t
		}, this.sha256), f = new this.sha256();
		f.update(e);
		let p = [
			fg,
			l,
			u,
			r,
			qu(await f.digest()),
			d
		].join("\n");
		return this.signString(p, {
			signingDate: n,
			signingRegion: s,
			signingService: a,
			eventStreamCredentials: o
		});
	}
	async signMessage(e, { signingDate: t = /* @__PURE__ */ new Date(), signingRegion: n, signingService: r, eventStreamCredentials: i }) {
		return this.signEvent({
			headers: this.headerFormatter.format(e.message.headers),
			payload: e.message.body
		}, {
			signingDate: t,
			signingRegion: n,
			signingService: r,
			priorSignature: e.priorSignature,
			eventStreamCredentials: i
		}).then((t) => ({
			message: e.message,
			signature: t
		}));
	}
	async signString(e, { signingDate: t = /* @__PURE__ */ new Date(), signingRegion: n, signingService: r, eventStreamCredentials: i } = {}) {
		let a = i ?? await this.credentialProvider();
		this.validateResolvedCredentials(a);
		let o = n ?? await this.regionProvider(), { shortDate: s } = this.formatDate(t), c = new this.sha256(await this.getSigningKey(a, o, s, r));
		return c.update(Xu(e)), qu(await c.digest());
	}
	async signRequest(e, { signingDate: t = /* @__PURE__ */ new Date(), signableHeaders: n, unsignableHeaders: r, signingRegion: i, signingService: a } = {}) {
		let o = await this.credentialProvider();
		this.validateResolvedCredentials(o);
		let s = i ?? await this.regionProvider(), c = Og(e), { longDate: l, shortDate: u } = this.formatDate(t), d = xg(u, s, a ?? this.service);
		c.headers[ig] = l, o.sessionToken && (c.headers[sg] = o.sessionToken);
		let f = await Tg(c, this.sha256);
		!Eg("x-amz-content-sha256", c.headers) && this.applyChecksum && (c.headers[og] = f);
		let p = wg(c, r, n), m = await this.getSignature(l, d, this.getSigningKey(o, s, u, a), this.createCanonicalRequest(c, p, f));
		return c.headers[rg] = `${dg} Credential=${o.accessKeyId}/${d}, SignedHeaders=${this.getCanonicalHeaderList(p)}, Signature=${m}`, c;
	}
	async getSignature(e, t, n, r) {
		let i = await this.createStringToSign(e, t, r, dg), a = new this.sha256(await n);
		return a.update(Xu(i)), qu(await a.digest());
	}
	getSigningKey(e, t, n, r) {
		return Sg(this.sha256, e, n, t, r || this.service);
	}
}, Ag = { SignatureV4a: null }, jg = { CrtSignerV4: null }, Mg = "X-Amz-S3session-Token", Ng = Mg.toLowerCase(), Pg = class extends kg {
	async signWithCredentials(e, t, n) {
		let r = Fg(t);
		e.headers[Ng] = t.sessionToken;
		let i = this;
		return Ig(i, r), i.signRequest(e, n ?? {});
	}
	async presignWithCredentials(e, t, n) {
		let r = Fg(t);
		return delete e.headers[Ng], e.headers[Mg] = t.sessionToken, e.query = e.query ?? {}, e.query[Mg] = t.sessionToken, Ig(this, r), this.presign(e, n);
	}
};
function Fg(e) {
	return {
		accessKeyId: e.accessKeyId,
		secretAccessKey: e.secretAccessKey,
		expiration: e.expiration
	};
}
function Ig(e, t) {
	let n = e.credentialProvider;
	e.credentialProvider = () => (e.credentialProvider = n, Promise.resolve(t));
}
// node_modules/@aws-sdk/signature-v4-multi-region/dist-es/SignatureV4MultiRegion.js
var Lg = class {
	sigv4aSigner;
	sigv4Signer;
	signerOptions;
	static sigv4aDependency() {
		return typeof jg.CrtSignerV4 == "function" ? "crt" : typeof Ag.SignatureV4a == "function" ? "js" : "none";
	}
	constructor(e) {
		this.sigv4Signer = new Pg(e), this.signerOptions = e;
	}
	async sign(e, t = {}) {
		return t.signingRegion === "*" ? this.getSigv4aSigner().sign(e, t) : this.sigv4Signer.sign(e, t);
	}
	async signWithCredentials(e, t, n = {}) {
		if (n.signingRegion === "*") {
			let r = this.getSigv4aSigner(), i = jg.CrtSignerV4;
			if (i && r instanceof i) return r.signWithCredentials(e, t, n);
			throw Error("signWithCredentials with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt. Please check whether you have installed the \"@aws-sdk/signature-v4-crt\" package explicitly. You must also register the package by calling [require(\"@aws-sdk/signature-v4-crt\");] or an ESM equivalent such as [import \"@aws-sdk/signature-v4-crt\";]. For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt");
		}
		return this.sigv4Signer.signWithCredentials(e, t, n);
	}
	async presign(e, t = {}) {
		if (t.signingRegion === "*") {
			let n = this.getSigv4aSigner(), r = jg.CrtSignerV4;
			if (r && n instanceof r) return n.presign(e, t);
			throw Error("presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt. Please check whether you have installed the \"@aws-sdk/signature-v4-crt\" package explicitly. You must also register the package by calling [require(\"@aws-sdk/signature-v4-crt\");] or an ESM equivalent such as [import \"@aws-sdk/signature-v4-crt\";]. For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt");
		}
		return this.sigv4Signer.presign(e, t);
	}
	async presignWithCredentials(e, t, n = {}) {
		if (n.signingRegion === "*") throw Error("Method presignWithCredentials is not supported for [signingRegion=*].");
		return this.sigv4Signer.presignWithCredentials(e, t, n);
	}
	getSigv4aSigner() {
		if (!this.sigv4aSigner) {
			let e = jg.CrtSignerV4, t = Ag.SignatureV4a;
			if (this.signerOptions.runtime === "node") {
				if (!e && !t) throw Error("Neither CRT nor JS SigV4a implementation is available. Please load either @aws-sdk/signature-v4-crt or @aws-sdk/signature-v4a. For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt");
				if (e && typeof e == "function") this.sigv4aSigner = new e({
					...this.signerOptions,
					signingAlgorithm: 1
				});
				else if (t && typeof t == "function") this.sigv4aSigner = new t({ ...this.signerOptions });
				else throw Error("Available SigV4a implementation is not a valid constructor. Please ensure you've properly imported @aws-sdk/signature-v4-crt or @aws-sdk/signature-v4a.For more information please go to https://github.com/aws/aws-sdk-js-v3#functionality-requiring-aws-common-runtime-crt");
			} else {
				if (!t || typeof t != "function") throw Error("JS SigV4a implementation is not available or not a valid constructor. Please check whether you have installed the @aws-sdk/signature-v4a package explicitly. The CRT implementation is not available for browsers. You must also register the package by calling [require('@aws-sdk/signature-v4a');] or an ESM equivalent such as [import '@aws-sdk/signature-v4a';]. For more information please go to https://github.com/aws/aws-sdk-js-v3#using-javascript-non-crt-implementation-of-sigv4a");
				this.sigv4aSigner = new t({ ...this.signerOptions });
			}
		}
		return this.sigv4aSigner;
	}
}, Rg = "sigv4-s3express", zg = "x-amz-s3session-token", Bg = (e) => (t, n) => async (r) => {
	if (n.endpointV2) {
		let t = n.endpointV2, i = t.properties?.authSchemes?.[0]?.name === Rg;
		if ((t.properties?.backend === "S3Express" || t.properties?.bucketType === "Directory") && (vl(n, "S3_EXPRESS_BUCKET", "J"), n.isS3ExpressBucket = !0), i) {
			let t = r.input.Bucket;
			if (t) {
				let i = await e.s3ExpressIdentityProvider.getS3ExpressIdentity(await e.credentials(), { Bucket: t });
				n.s3ExpressIdentity = i, Pl.isInstance(r.request) && i.sessionToken && (r.request.headers[zg] = i.sessionToken);
			}
		}
	}
	return t(r);
}, Vg = {
	name: "s3ExpressMiddleware",
	step: "build",
	tags: ["S3", "S3_EXPRESS"],
	override: !0
}, Hg = (e) => ({ applyToStack: (t) => {
	t.add(Bg(e), Vg);
} }), Ug = async (e, t, n, r) => {
	let i = await r.signWithCredentials(n, e, {});
	if (i.headers["X-Amz-Security-Token"] || i.headers["x-amz-security-token"]) throw Error("X-Amz-Security-Token must not be set for s3-express requests.");
	return i;
}, Wg = (e) => (e) => {
	throw e;
}, Gg = (e, t) => {}, Kg = (e) => (t, n) => async (r) => {
	if (!Pl.isInstance(r.request)) return t(r);
	let i = Ml(n).selectedHttpAuthScheme;
	if (!i) throw Error("No HttpAuthScheme was selected: unable to sign request");
	let { httpAuthOption: { signingProperties: a = {} }, identity: o, signer: s } = i, c;
	c = n.s3ExpressIdentity ? await Ug(n.s3ExpressIdentity, a, r.request, await e.signer()) : await s.sign(r.request, o, a);
	let l = await t({
		...r,
		request: c
	}).catch((s.errorHandler || Wg)(a));
	return (s.successHandler || Gg)(l.response, a), l;
}, qg = (e) => ({ applyToStack: (t) => {
	t.addRelativeTo(Kg(e), Bp);
} });
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/to-stream/toStream.browser.js
function Jg(e) {
	return new ReadableStream({ start(t) {
		t.enqueue(e), t.close();
	} });
}
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/middleware-throw-200-exceptions/throw-200-exceptions.js
var Yg = {
	CopyObjectCommand: !0,
	UploadPartCopyCommand: !0,
	CompleteMultipartUploadCommand: !0
}, Xg = (e) => (t, n) => async (r) => {
	let i = await t(r), { response: a } = i;
	if (!Il.isInstance(a)) return i;
	let { statusCode: o, body: s } = a;
	if (o < 200 || o >= 300) return i;
	let c = await Zg(s, e);
	if (a.body = Jg(c), c.length === 0 && Yg[n.commandName]) {
		let e = /* @__PURE__ */ Error("S3 aborted request");
		throw e.$metadata = { httpStatusCode: 503 }, e.name = "InternalError", e;
	}
	let l = e.utf8Encoder(c.subarray(c.length - 16));
	return l && l.endsWith("</Error>") && (a.statusCode = 503), i;
}, Zg = (e = /* @__PURE__ */ new Uint8Array(), t) => e instanceof Uint8Array ? Promise.resolve(e) : t.streamCollector(e) || Promise.resolve(/* @__PURE__ */ new Uint8Array()), Qg = {
	relation: "after",
	toMiddleware: "deserializerMiddleware",
	tags: ["THROW_200_EXCEPTIONS", "S3"],
	name: "throw200ExceptionsMiddleware",
	override: !0
}, $g = (e) => ({ applyToStack: (t) => {
	t.addRelativeTo(Xg(e), Qg);
} }), e_ = (e) => typeof e == "string" && e.indexOf("arn:") === 0 && e.split(":").length >= 6;
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/middleware-region-redirect/bucket-endpoint-middleware.js
function t_(e) {
	return (t, n) => async (r) => {
		if (e.bucketEndpoint) {
			let e = n.endpointV2;
			if (e) {
				let t = r.input.Bucket;
				if (typeof t == "string") try {
					let r = new URL(t);
					n.endpointV2 = {
						...e,
						url: r
					};
				} catch (e) {
					let r = `@aws-sdk/middleware-sdk-s3: bucketEndpoint=true was set but Bucket=${t} could not be parsed as URL.`;
					throw n.logger?.constructor?.name === "NoOpLogger" ? console.warn(r) : n.logger?.warn?.(r), e;
				}
			}
		}
		return t(r);
	};
}
var n_ = {
	name: "bucketEndpointMiddleware",
	override: !0,
	relation: "after",
	toMiddleware: "endpointV2Middleware"
};
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/middleware-validate-bucket-name/validate-bucket-name.js
function r_({ bucketEndpoint: e }) {
	return (t) => async (n) => {
		let { input: { Bucket: r } } = n;
		if (!e && typeof r == "string" && !e_(r) && r.indexOf("/") >= 0) {
			let e = /* @__PURE__ */ Error(`Bucket name shouldn't contain '/', received '${r}'`);
			throw e.name = "InvalidBucketName", e;
		}
		return t({ ...n });
	};
}
var i_ = {
	step: "initialize",
	tags: ["VALIDATE_BUCKET_NAME"],
	name: "validateBucketNameMiddleware",
	override: !0
}, a_ = (e) => ({ applyToStack: (t) => {
	t.add(r_(e), i_), t.addRelativeTo(t_(e), n_);
} }), o_ = class {
	queryCompat;
	errorRegistry;
	constructor(e = !1) {
		this.queryCompat = e;
	}
	resolveRestContentType(e, t) {
		let n = t.getMemberSchemas(), r = Object.values(n).find((e) => !!e.getMergedTraits().httpPayload);
		if (r) return r.getMergedTraits().mediaType || (r.isStringSchema() ? "text/plain" : r.isBlobSchema() ? "application/octet-stream" : e);
		if (!t.isUnitSchema() && Object.values(n).find((e) => {
			let { httpQuery: t, httpQueryParams: n, httpHeader: r, httpLabel: i, httpPrefixHeaders: a } = e.getMergedTraits();
			return !t && !n && !r && !i && a === void 0;
		})) return e;
	}
	async getErrorSchemaOrThrowBaseException(e, t, n, r, i, a) {
		let o = e;
		e.includes("#") && ([, o] = e.split("#"));
		let s = {
			$metadata: i,
			$fault: n.statusCode < 500 ? "client" : "server"
		};
		if (!this.errorRegistry) throw Error("@aws-sdk/core/protocols - error handler not initialized.");
		try {
			return {
				errorSchema: a?.(this.errorRegistry, o) ?? this.errorRegistry.getSchema(e),
				errorMetadata: s
			};
		} catch {
			r.message = r.message ?? r.Message ?? "UnknownError";
			let e = this.errorRegistry, t = e.getBaseException();
			if (t) {
				let n = e.getErrorCtor(t) ?? Error;
				throw this.decorateServiceException(Object.assign(new n({ name: o }), s), r);
			}
			let n = r, i = n?.message ?? n?.Message ?? n?.Error?.Message ?? n?.Error?.message;
			throw this.decorateServiceException(Object.assign(Error(i), { name: o }, s), r);
		}
	}
	compose(e, t, n) {
		let r = n;
		t.includes("#") && ([r] = t.split("#"));
		let i = Df.for(r), a = Df.for("smithy.ts.sdk.synthetic." + n);
		e.copyFrom(i), e.copyFrom(a), this.errorRegistry = e;
	}
	decorateServiceException(e, t = {}) {
		if (this.queryCompat) {
			let n = e.Message ?? t.Message, r = gp(e, t);
			n && (r.message = n);
			let i = r.Error ?? {};
			i.Type = r.Error?.Type, i.Code = r.Error?.Code, i.Message = r.Error?.message ?? r.Error?.Message ?? n, r.Error = i;
			let a = r.$metadata.requestId;
			return a && (r.RequestId = a), r;
		}
		return gp(e, t);
	}
	setQueryCompatError(e, t) {
		let n = t.headers?.["x-amzn-query-error"];
		if (e !== void 0 && n != null) {
			let [t, r] = n.split(";"), i = Object.keys(e), a = {
				Code: t,
				Type: r
			};
			e.Code = t, e.Type = r;
			for (let t = 0; t < i.length; t++) {
				let n = i[t];
				a[n === "message" ? "Message" : n] = e[n];
			}
			delete a.__type, e.Error = a;
		}
	}
	queryCompatOutput(e, t) {
		e.Error && (t.Error = e.Error), e.Type && (t.Type = e.Type), e.Code && (t.Code = e.Code);
	}
	findQueryCompatibleError(e, t) {
		try {
			return e.getSchema(t);
		} catch {
			return e.find((e) => Cf.of(e).getMergedTraits().awsQueryError?.[0] === t);
		}
	}
}, s_ = /[&<>"]/g, c_ = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
};
function l_(e) {
	return e.replace(s_, (e) => c_[e]);
}
// node_modules/@aws-sdk/xml-builder/dist-es/escape-element.js
var u_ = /[&"'<>\r\n\u0085\u2028]/g, d_ = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&apos;",
	"<": "&lt;",
	">": "&gt;",
	"\r": "&#x0D;",
	"\n": "&#x0A;",
	"": "&#x85;",
	"\u2028": "&#x2028;"
};
function f_(e) {
	return e.replace(u_, (e) => d_[e]);
}
// node_modules/@aws-sdk/xml-builder/dist-es/XmlText.js
var p_ = class {
	value;
	constructor(e) {
		this.value = e;
	}
	toString() {
		return f_("" + this.value);
	}
}, m_ = class e {
	name;
	children;
	attributes = {};
	static of(t, n, r) {
		let i = new e(t);
		return n !== void 0 && i.addChildNode(new p_(n)), r !== void 0 && i.withName(r), i;
	}
	constructor(e, t = []) {
		this.name = e, this.children = t;
	}
	withName(e) {
		return this.name = e, this;
	}
	addAttribute(e, t) {
		return this.attributes[e] = t, this;
	}
	addChildNode(e) {
		return this.children.push(e), this;
	}
	removeAttribute(e) {
		return delete this.attributes[e], this;
	}
	n(e) {
		return this.name = e, this;
	}
	c(e) {
		return this.children.push(e), this;
	}
	a(e, t) {
		return t != null && (this.attributes[e] = t), this;
	}
	cc(t, n, r = n) {
		if (t[n] != null) {
			let i = e.of(n, t[n]).withName(r);
			this.c(i);
		}
	}
	l(e, t, n, r) {
		e[t] != null && r().map((e) => {
			e.withName(n), this.c(e);
		});
	}
	lc(t, n, r, i) {
		if (t[n] != null) {
			let t = i(), n = new e(r);
			t.map((e) => {
				n.c(e);
			}), this.c(n);
		}
	}
	toString() {
		let e = !!this.children.length, t = `<${this.name}`, n = this.attributes;
		for (let e of Object.keys(n)) {
			let r = n[e];
			r != null && (t += ` ${e}="${l_("" + r)}"`);
		}
		return t += e ? `>${this.children.map((e) => e.toString()).join("")}</${this.name}>` : "/>";
	}
}, h_;
function g_(e) {
	h_ ||= new DOMParser();
	let t = h_.parseFromString(e, "application/xml");
	if (t.getElementsByTagName("parsererror").length > 0) throw Error("DOMParser XML parsing error.");
	let n = (e) => {
		if (e.nodeType === Node.TEXT_NODE && e.textContent?.trim()) return e.textContent;
		if (e.nodeType === Node.ELEMENT_NODE) {
			let t = e;
			if (t.attributes.length === 0 && t.childNodes.length === 0) return "";
			let r = {}, i = Array.from(t.attributes);
			for (let e of i) r[`${e.name}`] = e.value;
			let a = Array.from(t.childNodes);
			for (let e of a) {
				let o = n(e);
				if (o != null) {
					let t = e.nodeName;
					if (a.length === 1 && i.length === 0 && t === "#text") return o;
					t in r ? Array.isArray(r[t]) ? r[t].push(o) : r[t] = [r[t], o] : r[t] = o;
				} else if (a.length === 1 && i.length === 0) return t.textContent;
			}
			return r;
		}
		return null;
	};
	return { [t.documentElement.nodeName]: n(t.documentElement) };
}
// node_modules/@aws-sdk/core/dist-es/submodules/protocols/ConfigurableSerdeContext.js
var __ = class {
	serdeContext;
	setSerdeContext(e) {
		this.serdeContext = e;
	}
}, v_ = class {
	from;
	to;
	keys;
	constructor(e, t) {
		this.from = e, this.to = t;
		let n = Object.keys(this.from), r = new Set(n);
		r.delete("__type"), this.keys = r;
	}
	mark(e) {
		this.keys.delete(e);
	}
	hasUnknown() {
		return this.keys.size === 1 && Object.keys(this.to).length === 0;
	}
	writeUnknown() {
		if (this.hasUnknown()) {
			let e = this.keys.values().next().value, t = this.from[e];
			this.to.$unknown = [e, t];
		}
	}
};
// node_modules/@aws-sdk/core/dist-es/submodules/protocols/writeKey.js
function y_(e) {
	Object.defineProperty(e, "__proto__", {
		value: void 0,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
// node_modules/@aws-sdk/core/dist-es/submodules/protocols/xml/XmlShapeDeserializer.js
var b_ = class extends __ {
	settings;
	stringDeserializer;
	constructor(e) {
		super(), this.settings = e, this.stringDeserializer = new zf(e);
	}
	setSerdeContext(e) {
		this.serdeContext = e, this.stringDeserializer.setSerdeContext(e);
	}
	read(e, t, n) {
		let r = Cf.of(e), i = r.getMemberSchemas();
		if (r.isStructSchema() && r.isMemberSchema() && Object.values(i).find((e) => !!e.getMemberTraits().eventPayload)) {
			let e = {}, n = Object.keys(i)[0];
			return e[n] = i[n].isBlobSchema() ? t : this.read(i[n], t), e;
		}
		let a = (this.serdeContext?.utf8Encoder ?? El)(t), o = this.parseXml(a);
		return this.readSchema(e, n ? o[n] : o);
	}
	readSchema(e, t) {
		let n = Cf.of(e);
		if (n.isUnitSchema()) return;
		let r = n.getMergedTraits();
		if (n.isListSchema() && !Array.isArray(t)) return this.readSchema(n, [t]);
		if (t == null) return t;
		if (typeof t == "object") {
			let e = !!r.xmlFlattened;
			if (n.isListSchema()) {
				let r = n.getValueSchema(), i = [], a = r.getMergedTraits().xmlName ?? "member", o = e ? t : (t[0] ?? t)[a];
				if (o == null) return i;
				let s = Array.isArray(o) ? o : [o];
				for (let e of s) i.push(this.readSchema(r, e));
				return i;
			}
			let i = {};
			if (n.isMapSchema()) {
				let r = n.getKeySchema(), a = n.getValueSchema(), o;
				o = e ? Array.isArray(t) ? t : [t] : Array.isArray(t.entry) ? t.entry : [t.entry];
				let s = r.getMergedTraits().xmlName ?? "key", c = a.getMergedTraits().xmlName ?? "value";
				for (let e of o) {
					let t = e[s], n = e[c];
					t === "__proto__" && y_(i), i[t] = this.readSchema(a, n);
				}
				return i;
			}
			if (n.isStructSchema()) {
				let e = n.isUnionSchema(), r;
				e && (r = new v_(t, i));
				for (let [a, o] of n.structIterator()) {
					let n = o.getMergedTraits(), s = n.httpPayload ? n.xmlName ?? o.getName() : o.getMemberTraits().xmlName ?? a;
					e && r.mark(s), t[s] != null && (i[a] = this.readSchema(o, t[s]));
				}
				return e && r.writeUnknown(), i;
			}
			if (n.isDocumentSchema()) return t;
			throw Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${n.getName(!0)}`);
		}
		return n.isListSchema() ? [] : n.isMapSchema() || n.isStructSchema() ? {} : this.stringDeserializer.read(n, t);
	}
	parseXml(e) {
		if (e.length) {
			let t;
			try {
				t = g_(e);
			} catch (t) {
				throw t && typeof t == "object" && Object.defineProperty(t, "$responseBodyText", { value: e }), t;
			}
			let n = "#text", r = Object.keys(t)[0], i = t[r];
			return i[n] && (i[r] = i[n], delete i[n]), Tp(i);
		}
		return {};
	}
}, x_ = (e, t) => {
	if (t?.Error?.Code !== void 0) return t.Error.Code;
	if (t?.Code !== void 0) return t.Code;
	if (e.statusCode == 404) return "NotFound";
}, S_ = class extends __ {
	settings;
	stringBuffer;
	byteBuffer;
	buffer;
	constructor(e) {
		super(), this.settings = e;
	}
	write(e, t) {
		let n = Cf.of(e);
		if (n.isStringSchema() && typeof t == "string") this.stringBuffer = t;
		else if (n.isBlobSchema()) this.byteBuffer = "byteLength" in t ? t : (this.serdeContext?.base64Decoder ?? Sl)(t);
		else {
			this.buffer = this.writeStruct(n, t, void 0);
			let e = n.getMergedTraits();
			e.httpPayload && !e.xmlName && this.buffer.withName(n.getName());
		}
	}
	flush() {
		if (this.byteBuffer !== void 0) {
			let e = this.byteBuffer;
			return delete this.byteBuffer, e;
		}
		if (this.stringBuffer !== void 0) {
			let e = this.stringBuffer;
			return delete this.stringBuffer, e;
		}
		let e = this.buffer;
		return this.settings.xmlNamespace && (e?.attributes?.xmlns || e.addAttribute("xmlns", this.settings.xmlNamespace)), delete this.buffer, e.toString();
	}
	writeStruct(e, t, n) {
		let r = e.getMergedTraits(), i = e.isMemberSchema() && !r.httpPayload ? e.getMemberTraits().xmlName ?? e.getMemberName() : r.xmlName ?? e.getName();
		if (!i || !e.isStructSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${e.getName(!0)}.`);
		let a = m_.of(i), [o, s] = this.getXmlnsAttribute(e, n);
		for (let [n, r] of e.structIterator()) {
			let e = t[n];
			if (e != null || r.isIdempotencyToken()) {
				if (r.getMergedTraits().xmlAttribute) {
					a.addAttribute(r.getMergedTraits().xmlName ?? n, this.writeSimple(r, e));
					continue;
				}
				if (r.isListSchema()) this.writeList(r, e, a, s);
				else if (r.isMapSchema()) this.writeMap(r, e, a, s);
				else if (r.isStructSchema()) a.addChildNode(this.writeStruct(r, e, s));
				else {
					let t = m_.of(r.getMergedTraits().xmlName ?? r.getMemberName());
					this.writeSimpleInto(r, e, t, s), a.addChildNode(t);
				}
			}
		}
		let { $unknown: c } = t;
		if (c && e.isUnionSchema() && Array.isArray(c) && Object.keys(t).length === 1) {
			let [e, n] = c, r = m_.of(e);
			if (typeof n != "string") {
				if (t instanceof m_ || t instanceof p_) a.addChildNode(t);
				else throw Error("@aws-sdk - $unknown union member in XML requires value of type string, @aws-sdk/xml-builder::XmlNode or XmlText.");
			}
			this.writeSimpleInto(0, n, r, s), a.addChildNode(r);
		}
		return s && a.addAttribute(o, s), a;
	}
	writeList(e, t, n, r) {
		if (!e.isMemberSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${e.getName(!0)}`);
		let i = e.getMergedTraits(), a = e.getValueSchema(), o = a.getMergedTraits(), s = !!o.sparse, c = !!i.xmlFlattened, [l, u] = this.getXmlnsAttribute(e, r), d = (t, n) => {
			if (a.isListSchema()) this.writeList(a, Array.isArray(n) ? n : [n], t, u);
			else if (a.isMapSchema()) this.writeMap(a, n, t, u);
			else if (a.isStructSchema()) {
				let r = this.writeStruct(a, n, u);
				t.addChildNode(r.withName(c ? i.xmlName ?? e.getMemberName() : o.xmlName ?? "member"));
			} else {
				let r = m_.of(c ? i.xmlName ?? e.getMemberName() : o.xmlName ?? "member");
				this.writeSimpleInto(a, n, r, u), t.addChildNode(r);
			}
		};
		if (c) for (let e of t) (s || e != null) && d(n, e);
		else {
			let r = m_.of(i.xmlName ?? e.getMemberName());
			u && r.addAttribute(l, u);
			for (let e of t) (s || e != null) && d(r, e);
			n.addChildNode(r);
		}
	}
	writeMap(e, t, n, r, i = !1) {
		if (!e.isMemberSchema()) throw Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${e.getName(!0)}`);
		let a = e.getMergedTraits(), o = e.getKeySchema(), s = o.getMergedTraits().xmlName ?? "key", c = e.getValueSchema(), l = c.getMergedTraits(), u = l.xmlName ?? "value", d = !!l.sparse, f = !!a.xmlFlattened, [p, m] = this.getXmlnsAttribute(e, r), h = (e, t, n) => {
			let r = m_.of(s, t), [i, a] = this.getXmlnsAttribute(o, m);
			a && r.addAttribute(i, a), e.addChildNode(r);
			let l = m_.of(u);
			c.isListSchema() ? this.writeList(c, n, l, m) : c.isMapSchema() ? this.writeMap(c, n, l, m, !0) : c.isStructSchema() ? l = this.writeStruct(c, n, m) : this.writeSimpleInto(c, n, l, m), e.addChildNode(l);
		};
		if (f) for (let r in t) {
			let i = t[r];
			if (d || i != null) {
				let t = m_.of(a.xmlName ?? e.getMemberName());
				h(t, r, i), n.addChildNode(t);
			}
		}
		else {
			let r;
			i || (r = m_.of(a.xmlName ?? e.getMemberName()), m && r.addAttribute(p, m), n.addChildNode(r));
			for (let e in t) {
				let a = t[e];
				if (d || a != null) {
					let t = m_.of("entry");
					h(t, e, a), (i ? n : r).addChildNode(t);
				}
			}
		}
	}
	writeSimple(e, t) {
		if (t === null) throw Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
		let n = Cf.of(e), r = null;
		if (t && typeof t == "object") {
			if (n.isBlobSchema()) r = (this.serdeContext?.base64Encoder ?? wl)(t);
			else if (n.isTimestampSchema() && t instanceof Date) switch (Uf(n, this.settings)) {
				case 5:
					r = t.toISOString().replace(".000Z", "Z");
					break;
				case 6:
					r = su(t);
					break;
				case 7:
					r = String(t.getTime() / 1e3);
					break;
				default: console.warn("Missing timestamp format, using http date", t), r = su(t);
			}
			else if (n.isBigDecimalSchema() && t) return t instanceof Uu ? t.string : String(t);
			else if (n.isMapSchema() || n.isListSchema()) throw Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.");
			else throw Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${n.getName(!0)}`);
		}
		if ((n.isBooleanSchema() || n.isNumericSchema() || n.isBigIntegerSchema() || n.isBigDecimalSchema()) && (r = String(t)), n.isStringSchema() && (r = t === void 0 && n.isIdempotencyToken() ? sf() : String(t)), r === null) throw Error(`Unhandled schema-value pair ${n.getName(!0)}=${t}`);
		return r;
	}
	writeSimpleInto(e, t, n, r) {
		let i = this.writeSimple(e, t), a = Cf.of(e), o = new p_(i), [s, c] = this.getXmlnsAttribute(a, r);
		c && n.addAttribute(s, c), n.addChildNode(o);
	}
	getXmlnsAttribute(e, t) {
		let [n, r] = e.getMergedTraits().xmlNamespace ?? [];
		return r && r !== t ? [n ? `xmlns:${n}` : "xmlns", r] : [void 0, void 0];
	}
}, C_ = class extends __ {
	settings;
	constructor(e) {
		super(), this.settings = e;
	}
	createSerializer() {
		let e = new S_(this.settings);
		return e.setSerdeContext(this.serdeContext), e;
	}
	createDeserializer() {
		let e = new b_(this.settings);
		return e.setSerdeContext(this.serdeContext), e;
	}
}, w_ = class extends Rf {
	codec;
	serializer;
	deserializer;
	mixin = new o_();
	constructor(e) {
		super(e);
		let t = {
			timestampFormat: {
				useTrait: !0,
				default: 5
			},
			httpBindings: !0,
			xmlNamespace: e.xmlNamespace,
			serviceNamespace: e.defaultNamespace
		};
		this.codec = new C_(t), this.serializer = new Hf(this.codec.createSerializer(), t), this.deserializer = new Bf(this.codec.createDeserializer(), t);
	}
	getPayloadCodec() {
		return this.codec;
	}
	getShapeId() {
		return "aws.protocols#restXml";
	}
	async serializeRequest(e, t, n) {
		let r = await super.serializeRequest(e, t, n), i = Cf.of(e.input);
		if (!r.headers["content-type"]) {
			let e = this.mixin.resolveRestContentType(this.getDefaultContentType(), i);
			e && (r.headers["content-type"] = e);
		}
		return typeof r.body == "string" && r.headers["content-type"] === this.getDefaultContentType() && !r.body.startsWith("<?xml ") && !this.hasUnstructuredPayloadBinding(i) && (r.body = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>" + r.body), r;
	}
	async deserializeResponse(e, t, n) {
		return super.deserializeResponse(e, t, n);
	}
	async handleError(e, t, n, r, i) {
		let a = x_(n, r) ?? "Unknown";
		if (this.mixin.compose(this.compositeErrorRegistry, a, this.options.defaultNamespace), r.Error && typeof r.Error == "object") for (let e of Object.keys(r.Error)) r[e] = r.Error[e], e.toLowerCase() === "message" && (r.message = r.Error[e]);
		r.RequestId && !i.requestId && (i.requestId = r.RequestId);
		let { errorSchema: o, errorMetadata: s } = await this.mixin.getErrorSchemaOrThrowBaseException(a, this.options.defaultNamespace, n, r, i), c = Cf.of(o), l = r.Error?.message ?? r.Error?.Message ?? r.message ?? r.Message ?? "UnknownError", u = new ((this.compositeErrorRegistry.getErrorCtor(o)) ?? Error)({});
		await this.deserializeHttpMessage(o, t, n, r);
		let d = {}, f = this.codec.createDeserializer();
		for (let [e, t] of c.structIterator()) {
			let n = t.getMergedTraits().xmlName ?? e, i = r.Error?.[n] ?? r[n];
			d[e] = f.readSchema(t, i);
		}
		throw this.mixin.decorateServiceException(Object.assign(u, s, {
			$fault: c.getMergedTraits().error,
			message: l
		}, d), r);
	}
	getDefaultContentType() {
		return "application/xml";
	}
	hasUnstructuredPayloadBinding(e) {
		for (let [, t] of e.structIterator()) if (t.getMergedTraits().httpPayload) return !(t.isStructSchema() || t.isMapSchema() || t.isListSchema());
		return !1;
	}
}, T_ = class extends w_ {
	async serializeRequest(e, t, n) {
		let r = await super.serializeRequest(e, t, n), i = Cf.of(e.input), a = i.getSchema(), o = 0, s = a[6] ?? 0;
		if (t && typeof t == "object") for (let [e, n] of i.structIterator()) {
			if (++o > s) break;
			if (e === "Bucket") {
				if (!t.Bucket && n.getMergedTraits().httpLabel) throw Error("No value provided for input HTTP label: Bucket.");
				break;
			}
		}
		return r;
	}
};
// node_modules/@aws-sdk/middleware-sdk-s3/dist-es/submodules/s3/middleware-expect-continue/middleware-expect-continue.js
function E_(e) {
	return (t) => async (n) => {
		let { request: r } = n;
		if (e.expectContinueHeader !== !1 && Pl.isInstance(r) && r.body && e.runtime === "node" && e.requestHandler?.constructor?.name !== "FetchHttpHandler") {
			let t = !0;
			if (typeof e.expectContinueHeader == "number") try {
				t = (Number(r.headers?.["content-length"]) ?? e.bodyLengthChecker?.(r.body) ?? 1e400) >= e.expectContinueHeader;
			} catch {}
			else t = !!e.expectContinueHeader;
			t && (r.headers.Expect = "100-continue");
		}
		return t({
			...n,
			request: r
		});
	};
}
var D_ = {
	step: "build",
	tags: ["SET_EXPECT_HEADER", "EXPECT_HEADER"],
	name: "addExpectContinueMiddleware",
	override: !0
}, O_ = (e) => ({ applyToStack: (t) => {
	t.add(E_(e), D_);
} }), k_ = class e {
	bytes;
	constructor(e) {
		if (this.bytes = e, e.byteLength !== 8) throw Error("Int64 buffers must be exactly 8 bytes");
	}
	static fromNumber(t) {
		if (t > 0x8000000000000000 || t < -0x8000000000000000) throw Error(`${t} is too large (or, if negative, too small) to represent as an Int64`);
		let n = /* @__PURE__ */ new Uint8Array(8);
		for (let e = 7, r = Math.abs(Math.round(t)); e > -1 && r > 0; e--, r /= 256) n[e] = r;
		return t < 0 && A_(n), new e(n);
	}
	valueOf() {
		let e = this.bytes.slice(0), t = e[0] & 128;
		return t && A_(e), parseInt(qu(e), 16) * (t ? -1 : 1);
	}
	toString() {
		return String(this.valueOf());
	}
};
function A_(e) {
	for (let t = 0; t < 8; t++) e[t] ^= 255;
	for (let t = 7; t > -1 && (e[t]++, e[t] === 0); t--);
}
// node_modules/@smithy/core/dist-es/submodules/event-streams/eventstream-codec/HeaderMarshaller.js
var j_ = class {
	toUtf8;
	fromUtf8;
	constructor(e, t) {
		this.toUtf8 = e, this.fromUtf8 = t;
	}
	format(e) {
		let t = [];
		for (let n in e) {
			if (!Nl(e, n)) continue;
			let r = this.fromUtf8(n);
			if (r.byteLength > 255) throw Error(`@smithy/core/event-streams - header name exceeds 255 bytes: ${r.byteLength}`);
			t.push(Uint8Array.from([r.byteLength]), r, this.formatHeaderValue(e[n]));
		}
		let n = new Uint8Array(t.reduce((e, t) => e + t.byteLength, 0)), r = 0;
		for (let e of t) n.set(e, r), r += e.byteLength;
		return n;
	}
	formatHeaderValue(e) {
		switch (e.type) {
			case "boolean": return Uint8Array.from([+!e.value]);
			case "byte": return Uint8Array.from([2, e.value]);
			case "short":
				let t = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(3));
				return t.setUint8(0, 3), t.setInt16(1, e.value, !1), new Uint8Array(t.buffer);
			case "integer":
				let n = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(5));
				return n.setUint8(0, 4), n.setInt32(1, e.value, !1), new Uint8Array(n.buffer);
			case "long":
				let r = /* @__PURE__ */ new Uint8Array(9);
				return r[0] = 5, r.set(e.value.bytes, 1), r;
			case "binary":
				if (e.value.byteLength > U_) throw Error(`@smithy/core/event-streams - header value (binary) exceeds ${U_} bytes: ${e.value.byteLength}`);
				let i = new DataView(new ArrayBuffer(3 + e.value.byteLength));
				i.setUint8(0, 6), i.setUint16(1, e.value.byteLength, !1);
				let a = new Uint8Array(i.buffer);
				return a.set(e.value, 3), a;
			case "string":
				let o = this.fromUtf8(e.value);
				if (o.byteLength > U_) throw Error(`@smithy/core/event-streams - header value (string) exceeds ${U_} bytes: ${o.byteLength}`);
				let s = new DataView(new ArrayBuffer(3 + o.byteLength));
				s.setUint8(0, 7), s.setUint16(1, o.byteLength, !1);
				let c = new Uint8Array(s.buffer);
				return c.set(o, 3), c;
			case "timestamp":
				let l = /* @__PURE__ */ new Uint8Array(9);
				return l[0] = 8, l.set(k_.fromNumber(e.value.valueOf()).bytes, 1), l;
			case "uuid":
				if (!H_.test(e.value)) throw Error(`Invalid UUID received: ${e.value}`);
				let u = /* @__PURE__ */ new Uint8Array(17);
				return u[0] = 9, u.set(Ku(e.value.replace(/-/g, "")), 1), u;
		}
	}
	parse(e) {
		let t = {}, n = 0;
		for (; n < e.byteLength;) {
			let r = e.getUint8(n++), i = this.toUtf8(new Uint8Array(e.buffer, e.byteOffset + n, r));
			switch (n += r, e.getUint8(n++)) {
				case 0:
					t[i] = {
						type: N_,
						value: !0
					};
					break;
				case 1:
					t[i] = {
						type: N_,
						value: !1
					};
					break;
				case 2:
					t[i] = {
						type: P_,
						value: e.getInt8(n++)
					};
					break;
				case 3:
					t[i] = {
						type: F_,
						value: e.getInt16(n, !1)
					}, n += 2;
					break;
				case 4:
					t[i] = {
						type: I_,
						value: e.getInt32(n, !1)
					}, n += 4;
					break;
				case 5:
					t[i] = {
						type: L_,
						value: new k_(new Uint8Array(e.buffer, e.byteOffset + n, 8))
					}, n += 8;
					break;
				case 6:
					let r = e.getUint16(n, !1);
					n += 2, t[i] = {
						type: R_,
						value: new Uint8Array(e.buffer, e.byteOffset + n, r)
					}, n += r;
					break;
				case 7:
					let a = e.getUint16(n, !1);
					n += 2, t[i] = {
						type: z_,
						value: this.toUtf8(new Uint8Array(e.buffer, e.byteOffset + n, a))
					}, n += a;
					break;
				case 8:
					t[i] = {
						type: B_,
						value: new Date(new k_(new Uint8Array(e.buffer, e.byteOffset + n, 8)).valueOf())
					}, n += 8;
					break;
				case 9:
					let o = new Uint8Array(e.buffer, e.byteOffset + n, 16);
					n += 16, t[i] = {
						type: V_,
						value: `${qu(o.subarray(0, 4))}-${qu(o.subarray(4, 6))}-${qu(o.subarray(6, 8))}-${qu(o.subarray(8, 10))}-${qu(o.subarray(10))}`
					};
					break;
				default: throw Error("Unrecognized header type tag");
			}
		}
		return t;
	}
}, M_;
(function(e) {
	e[e.boolTrue = 0] = "boolTrue", e[e.boolFalse = 1] = "boolFalse", e[e.byte = 2] = "byte", e[e.short = 3] = "short", e[e.integer = 4] = "integer", e[e.long = 5] = "long", e[e.byteArray = 6] = "byteArray", e[e.string = 7] = "string", e[e.timestamp = 8] = "timestamp", e[e.uuid = 9] = "uuid";
})(M_ ||= {});
var N_ = "boolean", P_ = "byte", F_ = "short", I_ = "integer", L_ = "long", R_ = "binary", z_ = "string", B_ = "timestamp", V_ = "uuid", H_ = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/, U_ = 32767, W_ = 4, G_ = 8, K_ = 4, q_ = 16;
function J_({ byteLength: e, byteOffset: t, buffer: n }) {
	if (e < q_) throw Error("Provided message too short to accommodate event stream message overhead");
	let r = new DataView(n, t, e), i = r.getUint32(0, !1);
	if (e !== i) throw Error("Reported message length does not match received message length");
	let a = r.getUint32(W_, !1), o = r.getUint32(G_, !1), s = r.getUint32(e - K_, !1), c = new Sh();
	if (c.update(new Uint8Array(n, t, G_)), o !== c.digestSync()) throw Error(`The prelude checksum specified in the message (${o}) does not match the calculated CRC32 checksum (${c.digestSync()})`);
	if (c.update(new Uint8Array(n, t + G_, e - 12)), s !== c.digestSync()) throw Error(`The message checksum (${c.digestSync()}) did not match the expected value of ${s}`);
	return {
		headers: new DataView(n, t + G_ + K_, a),
		body: new Uint8Array(n, t + G_ + K_ + a, i - a - 16)
	};
}
// node_modules/@smithy/core/dist-es/submodules/event-streams/eventstream-codec/EventStreamCodec.js
var Y_ = class {
	headerMarshaller;
	messageBuffer;
	isEndOfStream;
	constructor(e, t) {
		this.headerMarshaller = new j_(e, t), this.messageBuffer = [], this.isEndOfStream = !1;
	}
	feed(e) {
		this.messageBuffer.push(this.decode(e));
	}
	endOfStream() {
		this.isEndOfStream = !0;
	}
	getMessage() {
		let e = this.messageBuffer.pop(), t = this.isEndOfStream;
		return {
			getMessage() {
				return e;
			},
			isEndOfStream() {
				return t;
			}
		};
	}
	getAvailableMessages() {
		let e = this.messageBuffer;
		this.messageBuffer = [];
		let t = this.isEndOfStream;
		return {
			getMessages() {
				return e;
			},
			isEndOfStream() {
				return t;
			}
		};
	}
	encode({ headers: e, body: t }) {
		let n = this.headerMarshaller.format(e), r = n.byteLength + t.byteLength + 16, i = new Uint8Array(r), a = new DataView(i.buffer, i.byteOffset, i.byteLength), o = new Sh();
		return a.setUint32(0, r, !1), a.setUint32(4, n.byteLength, !1), o.update(i.subarray(0, 8)), a.setUint32(8, o.digestSync(), !1), i.set(n, 12), i.set(t, n.byteLength + 12), o.update(i.subarray(8, r - 4)), a.setUint32(r - 4, o.digestSync(), !1), i;
	}
	decode(e) {
		let { headers: t, body: n } = J_(e);
		return {
			headers: this.headerMarshaller.parse(t),
			body: n
		};
	}
	formatHeaders(e) {
		return this.headerMarshaller.format(e);
	}
}, X_ = class {
	options;
	constructor(e) {
		this.options = e;
	}
	[Symbol.asyncIterator]() {
		return this.asyncIterator();
	}
	async *asyncIterator() {
		for await (let e of this.options.inputStream) yield this.options.decoder.decode(e);
	}
}, Z_ = class {
	options;
	constructor(e) {
		this.options = e;
	}
	[Symbol.asyncIterator]() {
		return this.asyncIterator();
	}
	async *asyncIterator() {
		for await (let e of this.options.messageStream) yield this.options.encoder.encode(e);
		this.options.includeEndFrame && (yield /* @__PURE__ */ new Uint8Array());
	}
}, Q_ = class {
	options;
	constructor(e) {
		this.options = e;
	}
	[Symbol.asyncIterator]() {
		return this.asyncIterator();
	}
	async *asyncIterator() {
		for await (let e of this.options.messageStream) {
			let t = await this.options.deserializer(e);
			t !== void 0 && (yield t);
		}
	}
}, $_ = class {
	options;
	constructor(e) {
		this.options = e;
	}
	[Symbol.asyncIterator]() {
		return this.asyncIterator();
	}
	async *asyncIterator() {
		for await (let e of this.options.inputStream) yield this.options.serializer(e);
	}
};
// node_modules/@smithy/core/dist-es/submodules/event-streams/eventstream-serde-universal/getChunkedStream.js
function e1(e) {
	let t = 0, n = 0, r = null, i = null, a = (e) => {
		if (typeof e != "number") throw Error("Attempted to allocate an event message where size was not a number: " + e);
		t = e, n = 4, r = new Uint8Array(e), new DataView(r.buffer).setUint32(0, e, !1);
	}, o = async function* () {
		let o = e[Symbol.asyncIterator]();
		for (;;) {
			let { value: e, done: s } = await o.next();
			if (s) {
				if (!t) return;
				if (t === n) yield r;
				else throw Error("Truncated event message received.");
				return;
			}
			let c = e.length, l = 0;
			for (; l < c;) {
				if (!r) {
					let t = c - l;
					i ||= /* @__PURE__ */ new Uint8Array(4);
					let r = Math.min(4 - n, t);
					if (i.set(e.slice(l, l + r), n), n += r, l += r, n < 4) break;
					a(new DataView(i.buffer).getUint32(0, !1)), i = null;
				}
				let o = Math.min(t - n, c - l);
				r.set(e.slice(l, l + o), n), n += o, l += o, t && t === n && (yield r, r = null, t = 0, n = 0);
			}
		}
	};
	return { [Symbol.asyncIterator]: o };
}
// node_modules/@smithy/core/dist-es/submodules/event-streams/eventstream-serde-universal/getUnmarshalledStream.js
function t1(e, t) {
	return async function(n) {
		let { value: r } = n.headers[":message-type"];
		if (r === "error") {
			let e = Error(n.headers[":error-message"].value || "UnknownError");
			throw e.name = n.headers[":error-code"].value, e;
		}
		if (r === "exception") {
			let r = n.headers[":exception-type"].value, i = await e({ [r]: n });
			if (i.$unknown) {
				let e = Error(t(n.body));
				throw e.name = r, e;
			}
			throw i[r];
		}
		if (r === "event") {
			let t = await e({ [n.headers[":event-type"].value]: n });
			return t.$unknown ? void 0 : t;
		}
		throw Error(`Unrecognizable event type: ${n.headers[":event-type"].value}`);
	};
}
// node_modules/@smithy/core/dist-es/submodules/event-streams/eventstream-serde-universal/EventStreamMarshaller.js
var n1 = class {
	eventStreamCodec;
	utfEncoder;
	constructor({ utf8Encoder: e, utf8Decoder: t }) {
		this.eventStreamCodec = new Y_(e, t), this.utfEncoder = e;
	}
	deserialize(e, t) {
		return new Q_({
			messageStream: new X_({
				inputStream: e1(e),
				decoder: this.eventStreamCodec
			}),
			deserializer: t1(t, this.utfEncoder)
		});
	}
	serialize(e, t) {
		return new Z_({
			messageStream: new $_({
				inputStream: e,
				serializer: t
			}),
			encoder: this.eventStreamCodec,
			includeEndFrame: !0
		});
	}
}, r1 = (e) => ({ [Symbol.asyncIterator]: async function* () {
	let t = e.getReader();
	try {
		for (;;) {
			let { done: e, value: n } = await t.read();
			if (e) return;
			yield n;
		}
	} finally {
		t.releaseLock();
	}
} }), i1 = (e) => {
	let t = e[Symbol.asyncIterator]();
	return new ReadableStream({ async pull(e) {
		let { done: n, value: r } = await t.next();
		if (n) return e.close();
		e.enqueue(r);
	} });
}, a1 = class {
	universalMarshaller;
	constructor({ utf8Encoder: e, utf8Decoder: t }) {
		this.universalMarshaller = new n1({
			utf8Decoder: t,
			utf8Encoder: e
		});
	}
	deserialize(e, t) {
		let n = o1(e) ? r1(e) : e;
		return this.universalMarshaller.deserialize(n, t);
	}
	serialize(e, t) {
		let n = this.universalMarshaller.serialize(e, t);
		return typeof ReadableStream == "function" ? i1(n) : n;
	}
}, o1 = (e) => typeof ReadableStream == "function" && e instanceof ReadableStream, s1 = (e) => new a1(e), c1 = (e) => Object.assign(e, { eventStreamMarshaller: e.eventStreamSerdeProvider(e) }), l1 = class {
	marshaller;
	serializer;
	deserializer;
	serdeContext;
	defaultContentType;
	compositeErrorRegistry;
	constructor({ marshaller: e, serializer: t, deserializer: n, serdeContext: r, defaultContentType: i, compositeErrorRegistry: a }) {
		this.marshaller = e, this.serializer = t, this.deserializer = n, this.serdeContext = r, this.defaultContentType = i, this.compositeErrorRegistry = a;
	}
	async serializeEventStream({ eventStream: e, requestSchema: t, initialRequest: n, initialMessageType: r }) {
		let i = this.marshaller, a = t.getEventStreamMember(), o = t.getMemberSchema(a), s = this.serializer, c = this.defaultContentType, l = Symbol("initialRequestMarker"), u = { async *[Symbol.asyncIterator]() {
			if (n) {
				let e = {
					":event-type": {
						type: "string",
						value: r ?? "initial-request"
					},
					":message-type": {
						type: "string",
						value: "event"
					},
					":content-type": {
						type: "string",
						value: c
					}
				};
				s.write(t, n);
				let i = s.flush();
				yield {
					[l]: !0,
					headers: e,
					body: i
				};
			}
			for await (let t of e) yield t;
		} };
		return i.serialize(u, (e) => {
			if (e[l]) return {
				headers: e.headers,
				body: e.body
			};
			let t = "";
			for (let n in e) if (Nl(e, n) && n !== "__type") {
				t = n;
				break;
			}
			let { additionalHeaders: n, body: r, eventType: i, explicitPayloadContentType: a } = this.writeEventBody(t, o, e);
			return {
				headers: {
					":event-type": {
						type: "string",
						value: i
					},
					":message-type": {
						type: "string",
						value: "event"
					},
					":content-type": {
						type: "string",
						value: a ?? c
					},
					...n
				},
				body: r
			};
		});
	}
	async deserializeEventStream({ response: e, responseSchema: t, initialResponseContainer: n, initialMessageType: r }) {
		let i = this.marshaller, a = t.getEventStreamMember(), o = t.getMemberSchema(a).getMemberSchemas(), s = Symbol("initialResponseMarker"), c = i.deserialize(e.body, async (e) => {
			let n = "";
			for (let t in e) if (Nl(e, t) && t !== "__type") {
				n = t;
				break;
			}
			let i = e[n].body;
			if (n === (r ?? "initial-response")) {
				let e = await this.deserializer.read(t, i);
				return delete e[a], {
					[s]: !0,
					...e
				};
			}
			if (n in o) {
				let t = o[n];
				if (t.isStructSchema()) {
					let r = {}, a = !1;
					for (let [o, s] of t.structIterator()) {
						let { eventHeader: t, eventPayload: c } = s.getMergedTraits();
						if (a ||= !!(t || c), c) s.isBlobSchema() ? r[o] = i : s.isStringSchema() ? r[o] = (this.serdeContext?.utf8Encoder ?? El)(i) : s.isStructSchema() && (r[o] = await this.deserializer.read(s, i));
						else if (t) {
							let t = e[n].headers[o]?.value;
							t != null && (r[o] = s.isNumericSchema() ? t && typeof t == "object" && "bytes" in t ? BigInt(t.toString()) : Number(t) : t);
						}
					}
					return { [n]: await this.readEventMember(t, i, a, r) };
				}
				return { [n]: await this.deserializer.read(t, i) };
			}
			return { $unknown: e };
		}), l = c[Symbol.asyncIterator](), u = await l.next();
		if (u.done) return c;
		if (u.value?.[s]) {
			if (!t) throw Error("@smithy::core/protocols - initial-response event encountered in event stream but no response schema given.");
			for (let e in u.value) Nl(u.value, e) && (n[e] = u.value[e]);
		}
		return { async *[Symbol.asyncIterator]() {
			for (u?.value?.[s] || (yield u.value);;) {
				let { done: e, value: t } = await l.next();
				if (e) break;
				yield t;
			}
		} };
	}
	async readEventMember(e, t, n, r) {
		let i, a = e.getSchema();
		if (Array.isArray(a) && a[0] === -3) {
			let e = a[1], t = Df.for(e);
			this.compositeErrorRegistry?.copyFrom(t), i = (this.compositeErrorRegistry ?? t)?.getErrorCtor(a);
		}
		let o = n ? r : t.byteLength === 0 ? {} : await this.deserializer.read(e, t);
		if (i) {
			let t = o.message ?? o.Message ?? "Unknown", n = {}, r = e.getMergedTraits().error;
			return r && (n.$fault = r), Object.assign(new i({}), n, { message: t }, o);
		}
		return o;
	}
	writeEventBody(e, t, n) {
		let r = this.serializer, i = e, a = null, o, s = t.getSchema()[4].includes(e), c = {};
		if (s) {
			let i = t.getMemberSchema(e);
			if (i.isStructSchema()) {
				for (let [t, r] of i.structIterator()) {
					let { eventHeader: i, eventPayload: o } = r.getMergedTraits();
					if (o) a = t;
					else if (i) {
						let i = n[e][t], a = "binary";
						r.isNumericSchema() ? a = (-2) ** 31 <= i && i <= 2 ** 31 - 1 ? "integer" : "long" : r.isTimestampSchema() ? a = "timestamp" : r.isStringSchema() ? a = "string" : r.isBooleanSchema() && (a = "boolean"), i != null && (c[t] = {
							type: a,
							value: i
						}, delete n[e][t]);
					}
				}
				if (a !== null) {
					let t = i.getMemberSchema(a);
					t.isBlobSchema() ? o = "application/octet-stream" : t.isStringSchema() && (o = "text/plain"), r.write(t, n[e][a]);
				} else r.write(i, n[e]);
			} else if (i.isUnitSchema()) r.write(i, {});
			else throw Error("@smithy/core/event-streams - non-struct member not supported in event stream union.");
		} else {
			let [t, a] = n[e];
			i = t, r.write(15, a);
		}
		let l = r.flush() ?? /* @__PURE__ */ new Uint8Array();
		return {
			body: typeof l == "string" ? (this.serdeContext?.utf8Decoder ?? Cl)(l) : l,
			eventType: i,
			explicitPayloadContentType: o,
			additionalHeaders: c
		};
	}
}, u1 = /* @__PURE__ */ Te({
	EventStreamSerde: () => l1,
	eventStreamSerdeProvider: () => s1
}), d1 = (e) => Il.isInstance(e) ? e.headers?.date ?? e.headers?.Date : void 0, f1 = (e) => Il.isInstance(e) ? e.headers?.age ?? e.headers?.Age : void 0, p1 = (e) => new Date(Date.now() + e), m1 = (e, t, n, r) => {
	if (r !== void 0) return t;
	let i = Date.parse(e);
	if (Number.isNaN(i)) return t;
	let a = Date.now();
	return n !== void 0 && a - n > 9e5 ? t : i - a;
}, h1 = (e, t) => {
	if (!t) throw Error(`Property \`${e}\` is not resolved for AWS SDK SigV4Auth`);
	return t;
}, g1 = (e) => e.context?.[jl]?.eventStream?.output === !0, _1 = async (e) => {
	let t = h1("context", e.context), n = h1("config", e.config), r = t.endpointV2?.properties?.authSchemes?.[0];
	return {
		config: n,
		signer: await h1("signer", n.signer)(r),
		signingRegion: e?.signingRegion,
		signingRegionSet: e?.signingRegionSet,
		signingName: e?.signingName
	};
}, v1 = class {
	async sign(e, t, n) {
		if (!Pl.isInstance(e)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
		let r = await _1(n), { config: i, signer: a } = r, { signingRegion: o, signingName: s } = r, c = n.context;
		if (c?.authSchemes?.length ?? !1) {
			let [e, t] = c.authSchemes;
			e?.name === "sigv4a" && t?.name === "sigv4" && (o = t?.signingRegion ?? o, s = t?.signingName ?? s);
		}
		let l = await i.disableClockSkewCorrection?.() === !0;
		n._disableClockSkewCorrection = l;
		let u = l || g1(n);
		return n._skipClockSkewSampling = u, u || (n._preRequestSystemClockOffset = i.systemClockOffset, n._requestSentAt = Date.now()), await a.sign(e, {
			signingDate: l ? /* @__PURE__ */ new Date() : p1(i.systemClockOffset),
			signingRegion: o,
			signingService: s
		});
	}
	errorHandler(e) {
		return (t) => {
			let n = t;
			if (!e._skipClockSkewSampling && !e._disableClockSkewCorrection) {
				let t = n.ServerTime ?? d1(n.$response);
				if (t) {
					let r = h1("config", e.config), i = e._preRequestSystemClockOffset, a = e._requestSentAt, o = f1(n.$response), s = m1(t, r.systemClockOffset, a, o);
					r.systemClockOffset = s, Math.abs(s) >= 24e4 && (s !== i || i !== void 0 && i !== s) && n.$metadata && (n.$metadata.clockSkewCorrected = !0);
				}
			}
			throw t;
		};
	}
	successHandler(e, t) {
		if (t._skipClockSkewSampling || t._disableClockSkewCorrection) return;
		let n = d1(e);
		if (n) {
			let r = h1("config", t.config), i = t._requestSentAt, a = f1(e);
			r.systemClockOffset = m1(n, r.systemClockOffset, i, a);
		}
	}
}, y1 = class extends v1 {
	async sign(e, t, n) {
		if (!Pl.isInstance(e)) throw Error("The request is not an instance of `HttpRequest` and cannot be signed");
		let { config: r, signer: i, signingRegion: a, signingRegionSet: o, signingName: s } = await _1(n), c = (await r.sigv4aSigningRegionSet?.() ?? o ?? [a]).join(","), l = await r.disableClockSkewCorrection?.() === !0;
		return n._disableClockSkewCorrection = l, l || (n._preRequestSystemClockOffset = r.systemClockOffset, n._requestSentAt = Date.now()), await i.sign(e, {
			signingDate: l ? /* @__PURE__ */ new Date() : p1(r.systemClockOffset),
			signingRegion: c,
			signingService: s
		});
	}
}, b1 = (e) => (e.sigv4aSigningRegionSet = Hp(e.sigv4aSigningRegionSet), e), x1 = (e) => (t) => {
	let n = t.credentials, r = !!t.credentials, i;
	Object.defineProperty(t, "credentials", {
		set(e) {
			e && e !== n && e !== i && (r = !0), n = e;
			let a = C1(t, S1(t, {
				credentials: n,
				credentialDefaultProvider: t.credentialDefaultProvider
			}));
			if (r && !a.attributed) {
				let e = typeof n == "object" && !!n;
				i = async (t) => {
					let n = await a(t);
					return e && (!n.$source || Object.keys(n.$source).length === 0) ? _l(n, "CREDENTIALS_CODE", "e") : n;
				}, i.memoized = a.memoized, i.configBound = a.configBound, i.attributed = !0;
			} else i = a;
		},
		get() {
			return i;
		},
		enumerable: !0,
		configurable: !0
	}), t.credentials = n;
	let { signingEscapePath: a = !0, systemClockOffset: o = t.systemClockOffset || 0, sha256: s } = t, c;
	return c = t.signer ? Hp(t.signer) : t.regionInfoProvider ? () => Hp(t.region)().then(async (e) => [await t.regionInfoProvider(e, {
		useFipsEndpoint: await t.useFipsEndpoint(),
		useDualstackEndpoint: await t.useDualstackEndpoint()
	}) || {}, e]).then(([e, n]) => {
		let { signingRegion: r, signingService: i } = e;
		t.signingRegion = t.signingRegion || r || n, t.signingName = t.signingName || i || t.serviceId;
		let o = {
			...t,
			credentials: t.credentials,
			region: t.signingRegion,
			service: t.signingName,
			sha256: s,
			uriEscapePath: a
		};
		return new (t.signerConstructor || kg)(o);
	}) : async (e) => {
		e = Object.assign({}, {
			name: "sigv4",
			signingName: t.signingName || t.defaultSigningName,
			signingRegion: await Hp(t.region)(),
			properties: {}
		}, e);
		let n = e.signingRegion, r = e.signingName;
		t.signingRegion = t.signingRegion || n, t.signingName = t.signingName || r || t.serviceId;
		let i = {
			...t,
			credentials: t.credentials,
			region: t.signingRegion,
			service: t.signingName,
			sha256: s,
			uriEscapePath: a
		};
		return new (t.signerConstructor || kg)(i);
	}, Object.assign(t, {
		systemClockOffset: o,
		signingEscapePath: a,
		signer: c,
		disableClockSkewCorrection: Hp(t.disableClockSkewCorrection ?? e)
	});
};
function S1(e, { credentials: t, credentialDefaultProvider: n }) {
	let r;
	return r = t ? t?.memoized ? t : Kp(t, Wp, Gp) : n ? Hp(n(Object.assign({}, e, { parentClientConfig: e }))) : async () => {
		throw Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.");
	}, r.memoized = !0, r;
}
function C1(e, t) {
	if (t.configBound) return t;
	let n = async (n) => t({
		...n,
		callerClientConfig: e
	});
	return n.memoized = t.memoized, n.configBound = !0, n;
}
// node_modules/@aws-sdk/core/dist-es/submodules/httpAuthSchemes/index.browser.js
var w1 = x1(!1), T1 = "ref", E1 = "argv", D1 = "backend", O1 = "authSchemes", k1 = "disableDoubleEncoding", A1 = "signingName", j1 = "signingRegion", M1 = "signingRegionSet", $ = -1, N1 = !0, P1 = !1, F1 = "isSet", I1 = "booleanEquals", L1 = "stringEquals", R1 = "coalesce", z1 = "substring", B1 = "", V1 = "aws.partition", H1 = "partitionResult", U1 = "accessPointSuffix", W1 = "regionPrefix", G1 = (e) => "outpostId_ssa_" + e + B1, K1 = "hardwareType", q1 = "ite", J1 = "isValidHostLabel", Y1 = "sigv4", X1 = "aws.isVirtualHostableS3Bucket", Z1 = "url", Q1 = "getAttr", $1 = "bucketArn", e0 = "--", t0 = "arnType", n0 = "accesspoint", r0 = (e) => "accessPointName_ssa_" + e + B1, i0 = "s3-object-lambda", a0 = "s3-outposts", o0 = "bucketPartition", s0 = "us-east-1", c0 = "outpostType", l0 = "name", u0 = "s3", d0 = "{url#scheme}://{Bucket}.{url#authority}{url#path}", f0 = "{url#scheme}://{url#authority}{url#path}", p0 = "{url#scheme}://{url#authority}{url#normalizedPath}{Bucket}", m0 = "https://{Bucket}.s3-accelerate.{partitionResult#dnsSuffix}", h0 = "https://{Bucket}.s3.{partitionResult#dnsSuffix}", g0 = (e) => "{url#scheme}://{accessPointName_ssa_" + e + "}-{bucketArn#accountId}.{url#authority}{url#path}", _0 = (e) => "Invalid ARN: The access point name may only contain a-z, A-Z, 0-9 and `-`. Found: `{accessPointName_ssa_" + e + "}`", v0 = "sigv4a", y0 = "{url#scheme}://{url#authority}{url#normalizedPath}{uri_encoded_bucket}", b0 = "https://s3.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", x0 = "https://s3.{partitionResult#dnsSuffix}", S0 = { [T1]: "UseFIPS" }, C0 = { [T1]: "UseDualStack" }, w0 = { [T1]: "Bucket" }, T0 = {
	fn: Q1,
	[E1]: [{ [T1]: H1 }, l0]
}, E0 = { [T1]: Z1 }, D0 = { [T1]: "Region" }, O0 = { [T1]: $1 }, k0 = { [T1]: t0 }, A0 = { [T1]: "accessPointName_ssa_1" }, j0 = {
	fn: Q1,
	[E1]: [O0, "region"]
}, M0 = { [T1]: K1 }, N0 = {
	fn: Q1,
	[E1]: [O0, "service"]
}, P0 = {
	fn: Q1,
	[E1]: [O0, "accountId"]
}, F0 = {
	[D1]: "S3Express",
	[O1]: [{
		[k1]: !0,
		[l0]: "{_s3e_auth}",
		[A1]: "s3express",
		[j1]: "{Region}"
	}]
}, I0 = {
	[D1]: "S3Express",
	[O1]: [{
		[k1]: !0,
		[l0]: Y1,
		[A1]: "s3express",
		[j1]: "{Region}"
	}]
}, L0 = { [O1]: [{
	[k1]: !0,
	[l0]: v0,
	[A1]: a0,
	[M1]: ["*"]
}, {
	[k1]: !0,
	[l0]: Y1,
	[A1]: a0,
	[j1]: "{Region}"
}] }, R0 = { [O1]: [{
	[k1]: !0,
	[l0]: Y1,
	[A1]: u0,
	[j1]: s0
}] }, z0 = { [O1]: [{
	[k1]: !0,
	[l0]: Y1,
	[A1]: u0,
	[j1]: "{Region}"
}] }, B0 = { [O1]: [{
	[k1]: !0,
	[l0]: Y1,
	[A1]: i0,
	[j1]: "{bucketArn#region}"
}] }, V0 = { [O1]: [{
	[k1]: !0,
	[l0]: Y1,
	[A1]: u0,
	[j1]: "{bucketArn#region}"
}] }, H0 = { [O1]: [{
	[k1]: !0,
	[l0]: v0,
	[A1]: a0,
	[M1]: ["*"]
}, {
	[k1]: !0,
	[l0]: Y1,
	[A1]: a0,
	[j1]: "{bucketArn#region}"
}] }, U0 = { [O1]: [{
	[k1]: !0,
	[l0]: Y1,
	[A1]: i0,
	[j1]: "{Region}"
}] }, W0 = [D0], G0 = [{ [T1]: "Endpoint" }], K0 = [w0], q0 = [
	w0,
	0,
	7,
	!0
], J0 = [O0, "resourceId[1]"], Y0 = ["*"], X0 = {
	conditions: [
		[F1, W0],
		[I1, [{ [T1]: "Accelerate" }, N1]],
		[I1, [S0, N1]],
		[I1, [C0, N1]],
		[F1, G0],
		[F1, K0],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					0,
					6,
					N1
				]
			}, B1]
		}, "--x-s3"]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: q0
			}, B1]
		}, "--xa-s3"]],
		[
			V1,
			W0,
			H1
		],
		[
			z1,
			q0,
			U1
		],
		[L1, [{ [T1]: U1 }, "--op-s3"]],
		[
			z1,
			[
				w0,
				8,
				12,
				N1
			],
			W1
		],
		[
			z1,
			[
				w0,
				32,
				49,
				N1
			],
			G1(2)
		],
		[
			z1,
			[
				w0,
				49,
				50,
				N1
			],
			K1
		],
		[I1, [{ [T1]: "ForcePathStyle" }, N1]],
		[L1, [T0, "aws-cn"]],
		[
			q1,
			[
				C0,
				".dualstack",
				B1
			],
			"_s3e_ds"
		],
		[J1, [{ [T1]: G1(2) }, P1]],
		[
			q1,
			[
				S0,
				"-fips",
				B1
			],
			"_s3e_fips"
		],
		[
			q1,
			[
				{
					fn: R1,
					[E1]: [{ [T1]: "DisableS3ExpressSessionAuth" }, P1]
				},
				Y1,
				"sigv4-s3express"
			],
			"_s3e_auth"
		],
		[X1, [w0, P1]],
		[
			"parseURL",
			G0,
			Z1
		],
		[I1, [{
			fn: R1,
			[E1]: [{ [T1]: "UseS3ExpressControlEndpoint" }, P1]
		}, N1]],
		[X1, [w0, N1]],
		[L1, [{
			fn: Q1,
			[E1]: [E0, "scheme"]
		}, "http"]],
		[J1, [D0, P1]],
		[
			"aws.parseArn",
			K0,
			$1
		],
		[
			Q1,
			[{
				fn: "split",
				[E1]: [
					w0,
					e0,
					0
				]
			}, "[-2]"],
			"s3expressAvailabilityZoneId"
		],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					0,
					4,
					P1
				]
			}, B1]
		}, "arn:"]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					16,
					18,
					N1
				]
			}, B1]
		}, e0]],
		[I1, [{
			fn: Q1,
			[E1]: [E0, "isIp"]
		}, N1]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					21,
					23,
					N1
				]
			}, B1]
		}, e0]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					27,
					29,
					N1
				]
			}, B1]
		}, e0]],
		[L1, [{ [T1]: W1 }, "beta"]],
		[
			"uriEncode",
			K0,
			"uri_encoded_bucket"
		],
		[J1, [D0, N1]],
		[I1, [{
			fn: R1,
			[E1]: [{ [T1]: "UseObjectLambdaEndpoint" }, P1]
		}, N1]],
		[
			Q1,
			[O0, "resourceId[0]"],
			t0
		],
		[L1, [k0, B1]],
		[L1, [k0, n0]],
		[
			Q1,
			J0,
			r0(1)
		],
		[L1, [A0, B1]],
		[L1, [j0, B1]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					14,
					16,
					N1
				]
			}, B1]
		}, e0]],
		[L1, [M0, "e"]],
		[L1, [M0, "o"]],
		[L1, [D0, "aws-global"]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					19,
					21,
					N1
				]
			}, B1]
		}, e0]],
		[L1, [N0, i0]],
		[I1, [{
			fn: R1,
			[E1]: [{ [T1]: "DisableAccessPoints" }, P1]
		}, N1]],
		[L1, [N0, a0]],
		[
			V1,
			[j0],
			o0
		],
		[J1, [A0, N1]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					26,
					28,
					N1
				]
			}, B1]
		}, e0]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					15,
					17,
					N1
				]
			}, B1]
		}, e0]],
		[Q1, [O0, "resourceId[4]"]],
		[L1, [{
			fn: R1,
			[E1]: [{
				fn: z1,
				[E1]: [
					w0,
					20,
					22,
					N1
				]
			}, B1]
		}, e0]],
		[I1, [{ [T1]: "UseGlobalEndpoint" }, N1]],
		[L1, [D0, s0]],
		[
			Q1,
			J0,
			G1(1)
		],
		[I1, [{
			fn: R1,
			[E1]: [{ [T1]: "UseArnRegion" }, N1]
		}, N1]],
		[J1, [{ [T1]: G1(1) }, P1]],
		[
			Q1,
			[O0, "resourceId[2]"],
			c0
		],
		[L1, [D0, j0]],
		[L1, [{
			fn: Q1,
			[E1]: [{ [T1]: o0 }, l0]
		}, T0]],
		[I1, [{ [T1]: "DisableMultiRegionAccessPoints" }, N1]],
		[J1, [j0, N1]],
		[L1, [{
			fn: Q1,
			[E1]: [O0, "partition"]
		}, T0]],
		[L1, [P0, B1]],
		[L1, [N0, u0]],
		[J1, [P0, P1]],
		[
			Q1,
			[O0, "resourceId[3]"],
			r0(2)
		],
		[J1, [A0, P1]],
		[L1, [{ [T1]: c0 }, n0]],
		[J1, [{ [T1]: r0(2) }, P1]]
	],
	results: [
		[$],
		[$, "Accelerate cannot be used with FIPS"],
		[$, "Cannot set dual-stack in combination with a custom endpoint."],
		[$, "A custom endpoint cannot be combined with FIPS"],
		[$, "A custom endpoint cannot be combined with S3 Accelerate"],
		[$, "Partition does not support FIPS"],
		[$, "S3Express does not support S3 Accelerate."],
		["{url#scheme}://{url#authority}/{uri_encoded_bucket}{url#path}", F0],
		[d0, F0],
		[$, "S3Express bucket name is not a valid virtual hostable name."],
		["https://s3express-control{_s3e_fips}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", I0],
		["https://{Bucket}.s3express{_s3e_fips}-{s3expressAvailabilityZoneId}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}", F0],
		[$, "Unrecognized S3Express bucket name format."],
		[f0, F0],
		["https://s3express-control{_s3e_fips}{_s3e_ds}.{Region}.{partitionResult#dnsSuffix}", I0],
		[$, "Expected a endpoint to be specified but no endpoint was found"],
		["https://{Bucket}.ec2.{url#authority}", L0],
		["https://{Bucket}.ec2.s3-outposts.{Region}.{partitionResult#dnsSuffix}", L0],
		["https://{Bucket}.op-{outpostId_ssa_2}.{url#authority}", L0],
		["https://{Bucket}.op-{outpostId_ssa_2}.s3-outposts.{Region}.{partitionResult#dnsSuffix}", L0],
		[$, "Unrecognized hardware type: \"Expected hardware type o or e but got {hardwareType}\""],
		[$, "Invalid Outposts Bucket alias - it must be a valid bucket name."],
		[$, "Invalid ARN: The outpost Id must only contain a-z, A-Z, 0-9 and `-`."],
		[$, "Custom endpoint `{Endpoint}` was not a valid URI"],
		[$, "S3 Accelerate cannot be used in this region"],
		["https://{Bucket}.s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://{Bucket}.s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}", z0],
		["https://{Bucket}.s3-fips.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://{Bucket}.s3-fips.{Region}.{partitionResult#dnsSuffix}", z0],
		["https://{Bucket}.s3-accelerate.dualstack.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://{Bucket}.s3-accelerate.dualstack.{partitionResult#dnsSuffix}", z0],
		["https://{Bucket}.s3.dualstack.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://{Bucket}.s3.dualstack.{Region}.{partitionResult#dnsSuffix}", z0],
		[p0, R0],
		[d0, R0],
		[p0, z0],
		[d0, z0],
		[m0, R0],
		[m0, z0],
		[h0, R0],
		[h0, z0],
		["https://{Bucket}.s3.{Region}.{partitionResult#dnsSuffix}", z0],
		[$, "Invalid region: region was not a valid DNS name."],
		[$, "S3 Object Lambda does not support Dual-stack"],
		[$, "S3 Object Lambda does not support S3 Accelerate"],
		[$, "Access points are not supported for this operation"],
		[$, "Invalid configuration: region from ARN `{bucketArn#region}` does not match client region `{Region}` and UseArnRegion is `false`"],
		[$, "Invalid ARN: Missing account id"],
		[g0(1), B0],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-object-lambda-fips.{bucketArn#region}.{bucketPartition#dnsSuffix}", B0],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-object-lambda.{bucketArn#region}.{bucketPartition#dnsSuffix}", B0],
		[$, _0(1)],
		[$, "Invalid ARN: The account id may only contain a-z, A-Z, 0-9 and `-`. Found: `{bucketArn#accountId}`"],
		[$, "Invalid region in ARN: `{bucketArn#region}` (invalid DNS name)"],
		[$, "Client was configured for partition `{partitionResult#name}` but ARN (`{Bucket}`) has `{bucketPartition#name}`"],
		[$, "Invalid ARN: The ARN may only contain a single resource component after `accesspoint`."],
		[$, "Invalid ARN: bucket ARN is missing a region"],
		[$, "Invalid ARN: Expected a resource of the format `accesspoint:<accesspoint name>` but no name was provided"],
		[$, "Invalid ARN: Object Lambda ARNs only support `accesspoint` arn types, but found: `{arnType}`"],
		[$, "Access Points do not support S3 Accelerate"],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint-fips.dualstack.{bucketArn#region}.{bucketPartition#dnsSuffix}", V0],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint-fips.{bucketArn#region}.{bucketPartition#dnsSuffix}", V0],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint.dualstack.{bucketArn#region}.{bucketPartition#dnsSuffix}", V0],
		[g0(1), V0],
		["https://{accessPointName_ssa_1}-{bucketArn#accountId}.s3-accesspoint.{bucketArn#region}.{bucketPartition#dnsSuffix}", V0],
		[$, "Invalid ARN: The ARN was not for the S3 service, found: {bucketArn#service}"],
		[$, "S3 MRAP does not support dual-stack"],
		[$, "S3 MRAP does not support FIPS"],
		[$, "S3 MRAP does not support S3 Accelerate"],
		[$, "Invalid configuration: Multi-Region Access Point ARNs are disabled."],
		["https://{accessPointName_ssa_1}.accesspoint.s3-global.{partitionResult#dnsSuffix}", { [O1]: [{
			[k1]: N1,
			name: v0,
			[A1]: u0,
			[M1]: Y0
		}] }],
		[$, "Client was configured for partition `{partitionResult#name}` but bucket referred to partition `{bucketArn#partition}`"],
		[$, "Invalid Access Point Name"],
		[$, "S3 Outposts does not support Dual-stack"],
		[$, "S3 Outposts does not support FIPS"],
		[$, "S3 Outposts does not support S3 Accelerate"],
		[$, "Invalid Arn: Outpost Access Point ARN contains sub resources"],
		["https://{accessPointName_ssa_2}-{bucketArn#accountId}.{outpostId_ssa_1}.{url#authority}", H0],
		["https://{accessPointName_ssa_2}-{bucketArn#accountId}.{outpostId_ssa_1}.s3-outposts.{bucketArn#region}.{bucketPartition#dnsSuffix}", H0],
		[$, _0(2)],
		[$, "Expected an outpost type `accesspoint`, found {outpostType}"],
		[$, "Invalid ARN: expected an access point name"],
		[$, "Invalid ARN: Expected a 4-component resource"],
		[$, "Invalid ARN: The outpost Id may only contain a-z, A-Z, 0-9 and `-`. Found: `{outpostId_ssa_1}`"],
		[$, "Invalid ARN: The Outpost Id was not set"],
		[$, "Invalid ARN: Unrecognized format: {Bucket} (type: {arnType})"],
		[$, "Invalid ARN: No ARN type specified"],
		[$, "Invalid ARN: `{Bucket}` was not a valid ARN"],
		[$, "Path-style addressing cannot be used with ARN buckets"],
		["https://s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", R0],
		["https://s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", z0],
		["https://s3-fips.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", R0],
		["https://s3-fips.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", z0],
		["https://s3.dualstack.us-east-1.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", R0],
		["https://s3.dualstack.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", z0],
		[y0, R0],
		[y0, z0],
		[b0, R0],
		[b0, z0],
		["https://s3.{Region}.{partitionResult#dnsSuffix}/{uri_encoded_bucket}", z0],
		[$, "Path-style addressing cannot be used with S3 Accelerate"],
		[f0, U0],
		["https://s3-object-lambda-fips.{Region}.{partitionResult#dnsSuffix}", U0],
		["https://s3-object-lambda.{Region}.{partitionResult#dnsSuffix}", U0],
		["https://s3-fips.dualstack.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://s3-fips.dualstack.{Region}.{partitionResult#dnsSuffix}", z0],
		["https://s3-fips.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://s3-fips.{Region}.{partitionResult#dnsSuffix}", z0],
		["https://s3.dualstack.us-east-1.{partitionResult#dnsSuffix}", R0],
		["https://s3.dualstack.{Region}.{partitionResult#dnsSuffix}", z0],
		[f0, R0],
		[f0, z0],
		[x0, R0],
		[x0, z0],
		["https://s3.{Region}.{partitionResult#dnsSuffix}", z0],
		[$, "A region must be set when sending requests to S3."]
	]
}, Z0 = 2, Q0 = new Int32Array([
	-1,
	1,
	-1,
	0,
	3,
	0x5f5e173,
	1,
	424,
	4,
	2,
	272,
	5,
	3,
	233,
	6,
	4,
	85,
	7,
	5,
	15,
	8,
	8,
	9,
	0x5f5e173,
	16,
	10,
	13,
	18,
	11,
	13,
	19,
	12,
	13,
	22,
	0x5f5e10e,
	13,
	35,
	14,
	0x5f5e12a,
	36,
	0x5f5e167,
	435,
	6,
	271,
	16,
	7,
	270,
	17,
	8,
	19,
	18,
	14,
	501,
	106,
	9,
	20,
	24,
	10,
	21,
	24,
	11,
	22,
	24,
	12,
	23,
	24,
	13,
	547,
	24,
	14,
	77,
	25,
	20,
	73,
	26,
	26,
	27,
	78,
	37,
	28,
	0x5f5e156,
	38,
	0x5f5e156,
	29,
	39,
	47,
	30,
	48,
	0x5f5e13a,
	31,
	50,
	32,
	0x5f5e155,
	51,
	33,
	136,
	55,
	0x5f5e14c,
	34,
	59,
	35,
	0x5f5e154,
	60,
	39,
	36,
	61,
	37,
	0x5f5e153,
	62,
	38,
	146,
	63,
	41,
	0x5f5e12e,
	61,
	40,
	0x5f5e153,
	62,
	41,
	150,
	64,
	42,
	0x5f5e136,
	66,
	43,
	0x5f5e135,
	70,
	44,
	0x5f5e134,
	71,
	45,
	0x5f5e151,
	73,
	46,
	0x5f5e150,
	74,
	0x5f5e14e,
	0x5f5e14f,
	40,
	48,
	0x5f5e139,
	41,
	0x5f5e139,
	49,
	42,
	185,
	50,
	48,
	62,
	51,
	49,
	0x5f5e12d,
	52,
	51,
	53,
	526,
	60,
	56,
	54,
	62,
	0x5f5e137,
	55,
	63,
	57,
	0x5f5e12e,
	62,
	0x5f5e137,
	57,
	64,
	58,
	0x5f5e136,
	66,
	59,
	0x5f5e135,
	69,
	60,
	0x5f5e141,
	70,
	61,
	0x5f5e134,
	72,
	0x5f5e140,
	0x5f5e133,
	49,
	0x5f5e12d,
	63,
	51,
	64,
	526,
	60,
	67,
	65,
	62,
	0x5f5e137,
	66,
	63,
	68,
	0x5f5e12e,
	62,
	0x5f5e137,
	68,
	64,
	69,
	0x5f5e136,
	66,
	70,
	0x5f5e135,
	68,
	0x5f5e12f,
	71,
	70,
	72,
	0x5f5e134,
	72,
	0x5f5e132,
	0x5f5e133,
	25,
	74,
	0x5f5e12a,
	46,
	0x5f5e127,
	75,
	57,
	76,
	0x5f5e129,
	58,
	0x5f5e128,
	0x5f5e129,
	26,
	0x5f5e158,
	78,
	28,
	0x5f5e157,
	79,
	34,
	82,
	80,
	35,
	81,
	545,
	36,
	0x5f5e167,
	0x5f5e173,
	46,
	0x5f5e161,
	83,
	57,
	84,
	0x5f5e163,
	58,
	0x5f5e162,
	0x5f5e163,
	5,
	101,
	86,
	8,
	87,
	0x5f5e173,
	16,
	88,
	89,
	18,
	91,
	89,
	19,
	90,
	92,
	21,
	97,
	95,
	19,
	93,
	92,
	21,
	98,
	95,
	21,
	97,
	94,
	22,
	0x5f5e10e,
	95,
	35,
	96,
	0x5f5e12a,
	36,
	0x5f5e167,
	0x5f5e12a,
	22,
	0x5f5e10d,
	98,
	35,
	99,
	0x5f5e12a,
	36,
	0x5f5e165,
	100,
	46,
	0x5f5e16e,
	0x5f5e16f,
	6,
	214,
	102,
	7,
	208,
	103,
	8,
	119,
	104,
	14,
	118,
	105,
	21,
	106,
	0x5f5e117,
	26,
	107,
	502,
	37,
	108,
	0x5f5e156,
	38,
	0x5f5e156,
	109,
	39,
	112,
	110,
	48,
	0x5f5e13a,
	111,
	50,
	136,
	0x5f5e155,
	40,
	113,
	0x5f5e139,
	41,
	0x5f5e139,
	114,
	42,
	115,
	500,
	48,
	0x5f5e138,
	116,
	52,
	117,
	0x5f5e148,
	65,
	0x5f5e145,
	0x5f5e148,
	21,
	501,
	0x5f5e117,
	9,
	120,
	124,
	10,
	121,
	124,
	11,
	122,
	124,
	12,
	123,
	124,
	13,
	202,
	124,
	14,
	195,
	125,
	20,
	190,
	126,
	21,
	127,
	0x5f5e117,
	23,
	128,
	129,
	24,
	189,
	129,
	26,
	130,
	197,
	37,
	131,
	0x5f5e156,
	38,
	0x5f5e156,
	132,
	39,
	159,
	133,
	48,
	0x5f5e13a,
	134,
	50,
	135,
	0x5f5e155,
	51,
	141,
	136,
	55,
	0x5f5e14c,
	137,
	59,
	138,
	0x5f5e154,
	60,
	0x5f5e153,
	139,
	61,
	140,
	0x5f5e153,
	63,
	0x5f5e153,
	0x5f5e12e,
	55,
	0x5f5e14c,
	142,
	59,
	143,
	0x5f5e154,
	60,
	148,
	144,
	61,
	145,
	0x5f5e153,
	62,
	147,
	146,
	63,
	150,
	0x5f5e12e,
	63,
	153,
	0x5f5e12e,
	61,
	149,
	0x5f5e153,
	62,
	153,
	150,
	64,
	151,
	0x5f5e136,
	66,
	152,
	0x5f5e135,
	70,
	0x5f5e152,
	0x5f5e134,
	64,
	154,
	0x5f5e136,
	66,
	155,
	0x5f5e135,
	70,
	156,
	0x5f5e134,
	71,
	157,
	0x5f5e151,
	73,
	158,
	0x5f5e150,
	74,
	0x5f5e14d,
	0x5f5e14f,
	40,
	160,
	0x5f5e139,
	41,
	0x5f5e139,
	161,
	42,
	185,
	162,
	48,
	174,
	163,
	49,
	0x5f5e12d,
	164,
	51,
	165,
	526,
	60,
	168,
	166,
	62,
	0x5f5e137,
	167,
	63,
	169,
	0x5f5e12e,
	62,
	0x5f5e137,
	169,
	64,
	170,
	0x5f5e136,
	66,
	171,
	0x5f5e135,
	69,
	172,
	0x5f5e141,
	70,
	173,
	0x5f5e134,
	72,
	0x5f5e13f,
	0x5f5e133,
	49,
	0x5f5e12d,
	175,
	51,
	176,
	526,
	60,
	179,
	177,
	62,
	0x5f5e137,
	178,
	63,
	180,
	0x5f5e12e,
	62,
	0x5f5e137,
	180,
	64,
	181,
	0x5f5e136,
	66,
	182,
	0x5f5e135,
	68,
	0x5f5e12f,
	183,
	70,
	184,
	0x5f5e134,
	72,
	0x5f5e130,
	0x5f5e133,
	48,
	0x5f5e138,
	186,
	52,
	187,
	0x5f5e148,
	65,
	0x5f5e145,
	188,
	67,
	0x5f5e146,
	0x5f5e147,
	25,
	0x5f5e124,
	0x5f5e12a,
	21,
	191,
	0x5f5e117,
	25,
	192,
	0x5f5e12a,
	30,
	194,
	193,
	46,
	0x5f5e122,
	0x5f5e124,
	46,
	0x5f5e121,
	0x5f5e123,
	21,
	196,
	0x5f5e117,
	26,
	0x5f5e158,
	197,
	28,
	0x5f5e157,
	198,
	34,
	201,
	199,
	35,
	200,
	545,
	36,
	0x5f5e165,
	0x5f5e173,
	46,
	0x5f5e15f,
	0x5f5e160,
	17,
	203,
	0x5f5e116,
	20,
	204,
	0x5f5e115,
	21,
	205,
	550,
	33,
	206,
	550,
	44,
	0x5f5e110,
	207,
	45,
	0x5f5e112,
	0x5f5e114,
	8,
	209,
	215,
	16,
	210,
	220,
	18,
	211,
	220,
	19,
	212,
	224,
	20,
	213,
	227,
	21,
	231,
	401,
	8,
	218,
	215,
	19,
	216,
	0x5f5e109,
	20,
	217,
	227,
	21,
	231,
	0x5f5e109,
	16,
	219,
	220,
	18,
	223,
	220,
	19,
	221,
	224,
	20,
	222,
	227,
	21,
	231,
	0x5f5e10c,
	19,
	226,
	224,
	20,
	225,
	0x5f5e109,
	21,
	0x5f5e109,
	0x5f5e10c,
	20,
	230,
	227,
	21,
	228,
	0x5f5e109,
	30,
	229,
	0x5f5e109,
	34,
	0x5f5e107,
	0x5f5e109,
	21,
	231,
	415,
	30,
	232,
	0x5f5e108,
	34,
	0x5f5e107,
	0x5f5e108,
	4,
	0x5f5e102,
	234,
	5,
	235,
	480,
	6,
	271,
	236,
	7,
	270,
	237,
	8,
	238,
	491,
	9,
	239,
	243,
	10,
	240,
	243,
	11,
	241,
	243,
	12,
	242,
	243,
	13,
	547,
	243,
	14,
	266,
	244,
	20,
	264,
	245,
	26,
	246,
	267,
	37,
	247,
	0x5f5e156,
	38,
	0x5f5e156,
	248,
	39,
	249,
	518,
	40,
	250,
	0x5f5e139,
	41,
	0x5f5e139,
	251,
	42,
	538,
	252,
	48,
	0x5f5e12b,
	253,
	49,
	0x5f5e12d,
	254,
	51,
	255,
	526,
	60,
	258,
	256,
	62,
	0x5f5e137,
	257,
	63,
	259,
	0x5f5e12e,
	62,
	0x5f5e137,
	259,
	64,
	260,
	0x5f5e136,
	66,
	261,
	0x5f5e135,
	69,
	262,
	0x5f5e141,
	70,
	263,
	0x5f5e134,
	72,
	0x5f5e13e,
	0x5f5e133,
	25,
	265,
	0x5f5e12a,
	46,
	0x5f5e11f,
	0x5f5e120,
	26,
	0x5f5e158,
	267,
	28,
	0x5f5e157,
	268,
	34,
	269,
	544,
	46,
	0x5f5e15d,
	0x5f5e15e,
	8,
	397,
	0x5f5e109,
	8,
	407,
	0x5f5e109,
	3,
	346,
	273,
	4,
	0x5f5e103,
	274,
	5,
	284,
	275,
	8,
	276,
	0x5f5e173,
	15,
	0x5f5e105,
	277,
	16,
	278,
	281,
	18,
	279,
	281,
	19,
	280,
	281,
	22,
	0x5f5e10e,
	281,
	35,
	282,
	0x5f5e12a,
	36,
	0x5f5e166,
	283,
	46,
	0x5f5e16a,
	0x5f5e16b,
	6,
	405,
	285,
	7,
	395,
	286,
	8,
	295,
	287,
	14,
	501,
	288,
	26,
	289,
	502,
	37,
	290,
	0x5f5e156,
	38,
	0x5f5e156,
	291,
	39,
	292,
	307,
	40,
	293,
	0x5f5e139,
	41,
	0x5f5e139,
	294,
	42,
	335,
	500,
	9,
	296,
	300,
	10,
	297,
	300,
	11,
	298,
	300,
	12,
	299,
	300,
	13,
	394,
	300,
	14,
	339,
	301,
	15,
	0x5f5e105,
	302,
	20,
	337,
	303,
	26,
	304,
	341,
	37,
	305,
	0x5f5e156,
	38,
	0x5f5e156,
	306,
	39,
	309,
	307,
	48,
	0x5f5e13a,
	308,
	50,
	0x5f5e14a,
	0x5f5e155,
	40,
	310,
	0x5f5e139,
	41,
	0x5f5e139,
	311,
	42,
	335,
	312,
	48,
	324,
	313,
	49,
	0x5f5e12d,
	314,
	51,
	315,
	526,
	60,
	318,
	316,
	62,
	0x5f5e137,
	317,
	63,
	319,
	0x5f5e12e,
	62,
	0x5f5e137,
	319,
	64,
	320,
	0x5f5e136,
	66,
	321,
	0x5f5e135,
	69,
	322,
	0x5f5e141,
	70,
	323,
	0x5f5e134,
	72,
	0x5f5e13d,
	0x5f5e133,
	49,
	0x5f5e12d,
	325,
	51,
	326,
	526,
	60,
	329,
	327,
	62,
	0x5f5e137,
	328,
	63,
	330,
	0x5f5e12e,
	62,
	0x5f5e137,
	330,
	64,
	331,
	0x5f5e136,
	66,
	332,
	0x5f5e135,
	68,
	0x5f5e12f,
	333,
	70,
	334,
	0x5f5e134,
	72,
	0x5f5e131,
	0x5f5e133,
	48,
	0x5f5e138,
	336,
	52,
	0x5f5e143,
	0x5f5e148,
	25,
	338,
	0x5f5e12a,
	46,
	0x5f5e11b,
	0x5f5e11c,
	15,
	0x5f5e105,
	340,
	26,
	0x5f5e158,
	341,
	28,
	0x5f5e157,
	342,
	34,
	345,
	343,
	35,
	344,
	545,
	36,
	0x5f5e166,
	0x5f5e173,
	46,
	0x5f5e15b,
	0x5f5e15c,
	4,
	0x5f5e102,
	347,
	5,
	357,
	348,
	8,
	349,
	0x5f5e173,
	15,
	0x5f5e105,
	350,
	16,
	351,
	354,
	18,
	352,
	354,
	19,
	353,
	354,
	22,
	0x5f5e10e,
	354,
	35,
	355,
	0x5f5e12a,
	36,
	0x5f5e12b,
	356,
	46,
	0x5f5e168,
	0x5f5e169,
	6,
	405,
	358,
	7,
	395,
	359,
	8,
	360,
	491,
	9,
	361,
	365,
	10,
	362,
	365,
	11,
	363,
	365,
	12,
	364,
	365,
	13,
	394,
	365,
	14,
	389,
	366,
	15,
	0x5f5e105,
	367,
	20,
	387,
	368,
	26,
	369,
	391,
	37,
	370,
	0x5f5e156,
	38,
	0x5f5e156,
	371,
	39,
	372,
	518,
	40,
	373,
	0x5f5e139,
	41,
	0x5f5e139,
	374,
	42,
	538,
	375,
	48,
	0x5f5e12b,
	376,
	49,
	0x5f5e12d,
	377,
	51,
	378,
	526,
	60,
	381,
	379,
	62,
	0x5f5e137,
	380,
	63,
	382,
	0x5f5e12e,
	62,
	0x5f5e137,
	382,
	64,
	383,
	0x5f5e136,
	66,
	384,
	0x5f5e135,
	69,
	385,
	0x5f5e141,
	70,
	386,
	0x5f5e134,
	72,
	0x5f5e13c,
	0x5f5e133,
	25,
	388,
	0x5f5e12a,
	46,
	0x5f5e119,
	0x5f5e11a,
	15,
	0x5f5e105,
	390,
	26,
	0x5f5e158,
	391,
	28,
	0x5f5e157,
	392,
	34,
	393,
	544,
	46,
	0x5f5e159,
	0x5f5e15a,
	15,
	0x5f5e105,
	547,
	8,
	396,
	0x5f5e109,
	15,
	0x5f5e105,
	397,
	16,
	398,
	410,
	18,
	399,
	410,
	19,
	400,
	410,
	20,
	401,
	0x5f5e109,
	27,
	402,
	0x5f5e10c,
	29,
	0x5f5e10b,
	403,
	31,
	0x5f5e10b,
	404,
	32,
	0x5f5e10b,
	422,
	8,
	406,
	0x5f5e109,
	15,
	0x5f5e105,
	407,
	16,
	408,
	410,
	18,
	409,
	410,
	19,
	411,
	410,
	20,
	0x5f5e10c,
	0x5f5e109,
	20,
	414,
	412,
	22,
	413,
	0x5f5e109,
	34,
	0x5f5e10a,
	0x5f5e109,
	22,
	416,
	415,
	27,
	419,
	0x5f5e10c,
	27,
	418,
	417,
	34,
	0x5f5e10a,
	0x5f5e10c,
	34,
	0x5f5e10a,
	419,
	43,
	0x5f5e10b,
	420,
	47,
	0x5f5e10b,
	421,
	53,
	0x5f5e10b,
	422,
	54,
	0x5f5e10b,
	423,
	56,
	0x5f5e10b,
	0x5f5e10c,
	2,
	0x5f5e101,
	425,
	3,
	478,
	426,
	4,
	0x5f5e104,
	427,
	5,
	438,
	428,
	8,
	429,
	0x5f5e173,
	16,
	430,
	433,
	18,
	431,
	433,
	19,
	432,
	433,
	22,
	0x5f5e10e,
	433,
	35,
	434,
	0x5f5e12a,
	36,
	0x5f5e12c,
	435,
	46,
	0x5f5e170,
	436,
	57,
	437,
	0x5f5e172,
	58,
	0x5f5e171,
	0x5f5e172,
	6,
	0x5f5e106,
	439,
	7,
	0x5f5e106,
	440,
	8,
	450,
	441,
	14,
	501,
	442,
	26,
	443,
	502,
	37,
	444,
	0x5f5e156,
	38,
	0x5f5e156,
	445,
	39,
	446,
	465,
	40,
	447,
	0x5f5e139,
	41,
	0x5f5e139,
	448,
	42,
	471,
	449,
	48,
	0x5f5e12c,
	500,
	9,
	451,
	455,
	10,
	452,
	455,
	11,
	453,
	455,
	12,
	454,
	455,
	13,
	547,
	455,
	14,
	473,
	456,
	15,
	460,
	457,
	20,
	458,
	461,
	25,
	459,
	0x5f5e12a,
	46,
	0x5f5e125,
	0x5f5e126,
	20,
	540,
	461,
	26,
	462,
	474,
	37,
	463,
	0x5f5e156,
	38,
	0x5f5e156,
	464,
	39,
	467,
	465,
	48,
	0x5f5e13a,
	466,
	50,
	0x5f5e14b,
	0x5f5e155,
	40,
	468,
	0x5f5e139,
	41,
	0x5f5e139,
	469,
	42,
	471,
	470,
	48,
	0x5f5e12c,
	524,
	48,
	0x5f5e12c,
	472,
	52,
	0x5f5e144,
	0x5f5e148,
	26,
	0x5f5e158,
	474,
	28,
	0x5f5e157,
	475,
	34,
	0x5f5e164,
	476,
	35,
	477,
	545,
	36,
	0x5f5e12c,
	0x5f5e173,
	4,
	0x5f5e102,
	479,
	5,
	488,
	480,
	8,
	481,
	0x5f5e173,
	16,
	482,
	485,
	18,
	483,
	485,
	19,
	484,
	485,
	22,
	0x5f5e10e,
	485,
	35,
	486,
	0x5f5e12a,
	36,
	0x5f5e12b,
	487,
	46,
	0x5f5e16c,
	0x5f5e16d,
	6,
	0x5f5e106,
	489,
	7,
	0x5f5e106,
	490,
	8,
	503,
	491,
	14,
	501,
	492,
	26,
	493,
	502,
	37,
	494,
	0x5f5e156,
	38,
	0x5f5e156,
	495,
	39,
	496,
	518,
	40,
	497,
	0x5f5e139,
	41,
	0x5f5e139,
	498,
	42,
	538,
	499,
	48,
	0x5f5e12b,
	500,
	49,
	0x5f5e12d,
	526,
	26,
	0x5f5e158,
	502,
	28,
	0x5f5e157,
	0x5f5e173,
	9,
	504,
	508,
	10,
	505,
	508,
	11,
	506,
	508,
	12,
	507,
	508,
	13,
	547,
	508,
	14,
	541,
	509,
	15,
	513,
	510,
	20,
	511,
	514,
	25,
	512,
	0x5f5e12a,
	46,
	0x5f5e11d,
	0x5f5e11e,
	20,
	540,
	514,
	26,
	515,
	542,
	37,
	516,
	0x5f5e156,
	38,
	0x5f5e156,
	517,
	39,
	520,
	518,
	48,
	0x5f5e13a,
	519,
	50,
	0x5f5e149,
	0x5f5e155,
	40,
	521,
	0x5f5e139,
	41,
	0x5f5e139,
	522,
	42,
	538,
	523,
	48,
	0x5f5e12b,
	524,
	49,
	0x5f5e12d,
	525,
	51,
	529,
	526,
	60,
	0x5f5e137,
	527,
	62,
	0x5f5e137,
	528,
	63,
	0x5f5e137,
	0x5f5e12e,
	60,
	532,
	530,
	62,
	0x5f5e137,
	531,
	63,
	533,
	0x5f5e12e,
	62,
	0x5f5e137,
	533,
	64,
	534,
	0x5f5e136,
	66,
	535,
	0x5f5e135,
	69,
	536,
	0x5f5e141,
	70,
	537,
	0x5f5e134,
	72,
	0x5f5e13b,
	0x5f5e133,
	48,
	0x5f5e12b,
	539,
	52,
	0x5f5e142,
	0x5f5e148,
	25,
	0x5f5e118,
	0x5f5e12a,
	26,
	0x5f5e158,
	542,
	28,
	0x5f5e157,
	543,
	34,
	0x5f5e164,
	544,
	35,
	546,
	545,
	36,
	0x5f5e12a,
	0x5f5e173,
	36,
	0x5f5e12b,
	0x5f5e173,
	17,
	548,
	0x5f5e116,
	20,
	549,
	0x5f5e115,
	33,
	552,
	550,
	44,
	0x5f5e111,
	551,
	45,
	0x5f5e113,
	0x5f5e114,
	44,
	0x5f5e10f,
	553,
	45,
	0x5f5e10f,
	0x5f5e114
]), $0 = md.from(Q0, Z0, X0.conditions, X0.results), ev = new hd({
	size: 50,
	params: [
		"Accelerate",
		"Bucket",
		"DisableAccessPoints",
		"DisableMultiRegionAccessPoints",
		"DisableS3ExpressSessionAuth",
		"Endpoint",
		"ForcePathStyle",
		"Region",
		"UseArnRegion",
		"UseDualStack",
		"UseFIPS",
		"UseGlobalEndpoint",
		"UseObjectLambdaEndpoint",
		"UseS3ExpressControlEndpoint"
	]
}), tv = (e, t = {}) => ev.get(e, () => Gd($0, {
	endpointParams: e,
	logger: t.logger
}));
yd.aws = eh;
var nv = ((e) => async (t, n, r) => {
	if (!r) throw Error("Could not find `input` for `defaultEndpointRuleSetHttpAuthSchemeParametersProvider`");
	let i = await e(t, n, r), a = Ml(n)?.commandInstance?.constructor?.getEndpointParameterInstructions;
	if (!a) throw Error(`getEndpointParameterInstructions() is not defined on '${n.commandName}'`);
	let o = await cd(r, { getEndpointParameterInstructions: a }, t);
	return Object.assign(i, o);
})(async (e, t, n) => ({
	operation: Ml(t).operation,
	region: await Bl(e.region)() || (() => {
		throw Error("expected `region` to be configured for `aws.auth#sigv4`");
	})()
}));
function rv(e) {
	return {
		schemeId: "aws.auth#sigv4",
		signingProperties: {
			name: "s3",
			region: e.region
		},
		propertiesExtractor: (e, t) => ({ signingProperties: {
			config: e,
			context: t
		} })
	};
}
function iv(e) {
	return {
		schemeId: "aws.auth#sigv4a",
		signingProperties: {
			name: "s3",
			region: e.region
		},
		propertiesExtractor: (e, t) => ({ signingProperties: {
			config: e,
			context: t
		} })
	};
}
var av = ((e, t, n) => (r) => {
	let i = e(r).properties?.authSchemes;
	if (!i) return t(r);
	let a = [];
	for (let e of i) {
		let { name: t, properties: o = {}, ...s } = e, c = t.toLowerCase();
		t !== c && console.warn(`HttpAuthScheme has been normalized with lowercasing: '${t}' to '${c}'`);
		let l;
		if (c === "sigv4a") {
			l = "aws.auth#sigv4a";
			let e = i.find((e) => {
				let t = e.name.toLowerCase();
				return t !== "sigv4a" && t.startsWith("sigv4");
			});
			if (Lg.sigv4aDependency() === "none" && e) continue;
		} else if (c.startsWith("sigv4")) l = "aws.auth#sigv4";
		else throw Error(`Unknown HttpAuthScheme found in '@smithy.rules#endpointRuleSet': '${c}'`);
		let u = n[l];
		if (!u) throw Error(`Could not find HttpAuthOption create function for '${l}'`);
		let d = u(r);
		d.schemeId = l, d.signingProperties = {
			...d.signingProperties || {},
			...s,
			...o
		}, a.push(d);
	}
	return a;
})(tv, (e) => {
	let t = [];
	return e.operation, t.push(rv(e)), t.push(iv(e)), t;
}, {
	"aws.auth#sigv4": rv,
	"aws.auth#sigv4a": iv
}), ov = (e) => {
	let t = b1(w1(e));
	return Object.assign(t, { authSchemePreference: Bl(e.authSchemePreference ?? []) });
}, sv = (e) => Object.assign(e, {
	useFipsEndpoint: e.useFipsEndpoint ?? !1,
	useDualstackEndpoint: e.useDualstackEndpoint ?? !1,
	forcePathStyle: e.forcePathStyle ?? !1,
	useAccelerateEndpoint: e.useAccelerateEndpoint ?? !1,
	useGlobalEndpoint: e.useGlobalEndpoint ?? !1,
	disableMultiregionAccessPoints: e.disableMultiregionAccessPoints ?? !1,
	defaultSigningName: "s3",
	clientContextParams: e.clientContextParams ?? {}
}), cv = Dp({
	ForcePathStyle: {
		type: "clientContextParams",
		name: "forcePathStyle"
	},
	UseArnRegion: {
		type: "clientContextParams",
		name: "useArnRegion"
	},
	DisableMultiRegionAccessPoints: {
		type: "clientContextParams",
		name: "disableMultiregionAccessPoints"
	},
	Accelerate: {
		type: "clientContextParams",
		name: "useAccelerateEndpoint"
	},
	DisableS3ExpressSessionAuth: {
		type: "clientContextParams",
		name: "disableS3ExpressSessionAuth"
	},
	UseGlobalEndpoint: {
		type: "builtInParams",
		name: "useGlobalEndpoint"
	},
	UseFIPS: {
		type: "builtInParams",
		name: "useFipsEndpoint"
	},
	Endpoint: {
		type: "builtInParams",
		name: "endpoint"
	},
	Region: {
		type: "builtInParams",
		name: "region"
	},
	UseDualStack: {
		type: "builtInParams",
		name: "useDualstackEndpoint"
	}
}, "AmazonS3", "S3Client", qd), lv = {
	DisableS3ExpressSessionAuth: {
		type: "staticContextParams",
		value: !0
	},
	Bucket: {
		type: "contextParams",
		name: "Bucket"
	}
}, uv = {
	Bucket: {
		type: "contextParams",
		name: "Bucket"
	},
	Prefix: {
		type: "contextParams",
		name: "Prefix"
	}
}, dv = (e, t, n, r) => [$g(n)], fv = class e extends hp {
	static shapeId = "smithy.ts.sdk.synthetic.com.amazonaws.s3#S3ServiceException";
	constructor(t) {
		super(t), Object.setPrototypeOf(this, e.prototype);
	}
}, pv = class e extends fv {
	static shapeId = "com.amazonaws.s3#NoSuchUpload";
	name = "NoSuchUpload";
	$fault = "client";
	constructor(t) {
		super({
			name: "NoSuchUpload",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, mv = class e extends fv {
	static shapeId = "com.amazonaws.s3#AccessDenied";
	name = "AccessDenied";
	$fault = "client";
	constructor(t) {
		super({
			name: "AccessDenied",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, hv = class e extends fv {
	static shapeId = "com.amazonaws.s3#ObjectNotInActiveTierError";
	name = "ObjectNotInActiveTierError";
	$fault = "client";
	constructor(t) {
		super({
			name: "ObjectNotInActiveTierError",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, gv = class e extends fv {
	static shapeId = "com.amazonaws.s3#BucketAlreadyExists";
	name = "BucketAlreadyExists";
	$fault = "client";
	constructor(t) {
		super({
			name: "BucketAlreadyExists",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, _v = class e extends fv {
	static shapeId = "com.amazonaws.s3#BucketAlreadyOwnedByYou";
	name = "BucketAlreadyOwnedByYou";
	$fault = "client";
	constructor(t) {
		super({
			name: "BucketAlreadyOwnedByYou",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, vv = class e extends fv {
	static shapeId = "com.amazonaws.s3#NoSuchBucket";
	name = "NoSuchBucket";
	$fault = "client";
	constructor(t) {
		super({
			name: "NoSuchBucket",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, yv = class e extends fv {
	static shapeId = "com.amazonaws.s3#NoSuchKey";
	name = "NoSuchKey";
	$fault = "client";
	constructor(t) {
		super({
			name: "NoSuchKey",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, bv = class e extends fv {
	static shapeId = "com.amazonaws.s3#InvalidObjectState";
	name = "InvalidObjectState";
	$fault = "client";
	StorageClass;
	AccessTier;
	constructor(t) {
		super({
			name: "InvalidObjectState",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype), this.StorageClass = t.StorageClass, this.AccessTier = t.AccessTier;
	}
}, xv = class e extends fv {
	static shapeId = "com.amazonaws.s3#NoSuchAnnotation";
	name = "NoSuchAnnotation";
	$fault = "client";
	constructor(t) {
		super({
			name: "NoSuchAnnotation",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Sv = class e extends fv {
	static shapeId = "com.amazonaws.s3#NotFound";
	name = "NotFound";
	$fault = "client";
	constructor(t) {
		super({
			name: "NotFound",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Cv = class e extends fv {
	static shapeId = "com.amazonaws.s3#InvalidPrefix";
	name = "InvalidPrefix";
	$fault = "client";
	constructor(t) {
		super({
			name: "InvalidPrefix",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, wv = class e extends fv {
	static shapeId = "com.amazonaws.s3#EncryptionTypeMismatch";
	name = "EncryptionTypeMismatch";
	$fault = "client";
	constructor(t) {
		super({
			name: "EncryptionTypeMismatch",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Tv = class e extends fv {
	static shapeId = "com.amazonaws.s3#InvalidRequest";
	name = "InvalidRequest";
	$fault = "client";
	constructor(t) {
		super({
			name: "InvalidRequest",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Ev = class e extends fv {
	static shapeId = "com.amazonaws.s3#InvalidWriteOffset";
	name = "InvalidWriteOffset";
	$fault = "client";
	constructor(t) {
		super({
			name: "InvalidWriteOffset",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Dv = class e extends fv {
	static shapeId = "com.amazonaws.s3#TooManyParts";
	name = "TooManyParts";
	$fault = "client";
	constructor(t) {
		super({
			name: "TooManyParts",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Ov = class e extends fv {
	static shapeId = "com.amazonaws.s3#AnnotationLimitExceeded";
	name = "AnnotationLimitExceeded";
	$fault = "client";
	constructor(t) {
		super({
			name: "AnnotationLimitExceeded",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, kv = class e extends fv {
	static shapeId = "com.amazonaws.s3#AnnotationNameTooLong";
	name = "AnnotationNameTooLong";
	$fault = "client";
	constructor(t) {
		super({
			name: "AnnotationNameTooLong",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Av = class e extends fv {
	static shapeId = "com.amazonaws.s3#InvalidAnnotationName";
	name = "InvalidAnnotationName";
	$fault = "client";
	constructor(t) {
		super({
			name: "InvalidAnnotationName",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, jv = class e extends fv {
	static shapeId = "com.amazonaws.s3#UnsupportedMediaType";
	name = "UnsupportedMediaType";
	$fault = "client";
	constructor(t) {
		super({
			name: "UnsupportedMediaType",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Mv = class e extends fv {
	static shapeId = "com.amazonaws.s3#IdempotencyParameterMismatch";
	name = "IdempotencyParameterMismatch";
	$fault = "client";
	constructor(t) {
		super({
			name: "IdempotencyParameterMismatch",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Nv = class e extends fv {
	static shapeId = "com.amazonaws.s3#ObjectAlreadyInActiveTierError";
	name = "ObjectAlreadyInActiveTierError";
	$fault = "client";
	constructor(t) {
		super({
			name: "ObjectAlreadyInActiveTierError",
			$fault: "client",
			...t
		}), Object.setPrototypeOf(this, e.prototype);
	}
}, Pv = "AccessDenied", Fv = "AccessKeyId", Iv = "AnnotationLimitExceeded", Lv = "AnnotationNameTooLong", Rv = "AccessTier", zv = "Bucket", Bv = "BucketAlreadyExists", Vv = "BucketAlreadyOwnedByYou", Hv = "BucketKeyEnabled", Uv = "ChecksumAlgorithm", Wv = "CommonPrefix", Gv = "CommonPrefixList", Kv = "CommonPrefixes", qv = "CreateSessionOutput", Jv = "CreateSessionResult", Yv = "CreateSessionRequest", Xv = "CreateSession", Zv = "ChecksumType", Qv = "ContinuationToken", $v = "Contents", ey = "Credentials", ty = "DisplayName", ny = "Delimiter", ry = "ExpectedBucketOwner", iy = "ETag", ay = "EncryptionTypeMismatch", oy = "EncodingType", sy = "Expiration", cy = "FetchOwner", ly = "InvalidAnnotationName", uy = "ID", dy = "InvalidObjectState", fy = "InvalidPrefix", py = "IdempotencyParameterMismatch", my = "InvalidRequest", hy = "IsRestoreInProgress", gy = "IsTruncated", _y = "InvalidWriteOffset", vy = "Key", yy = "KeyCount", by = "ListBucketResult", xy = "LastModified", Sy = "ListObjectsV2", Cy = "ListObjectsV2Output", wy = "ListObjectsV2Request", Ty = "MaxKeys", Ey = "Name", Dy = "NextContinuationToken", Oy = "NotFound", ky = "NoSuchAnnotation", Ay = "NoSuchBucket", jy = "NoSuchKey", My = "NoSuchUpload", Ny = "Owner", Py = "ObjectAlreadyInActiveTierError", Fy = "ObjectList", Iy = "ObjectNotInActiveTierError", Ly = "OptionalObjectAttributes", Ry = "Object", zy = "Prefix", By = "RequestCharged", Vy = "RestoreExpiryDate", Hy = "RequestPayer", Uy = "RestoreStatus", Wy = "StartAfter", Gy = "SecretAccessKey", Ky = "StorageClass", qy = "SessionCredentialValue", Jy = "SessionCredentials", Yy = "SessionMode", Xy = "ServerSideEncryption", Zy = "SSEKMSEncryptionContext", Qy = "SSEKMSKeyId", $y = "SessionToken", e2 = "Size", t2 = "TooManyParts", n2 = "UnsupportedMediaType", r2 = "client", i2 = "continuation-token", a2 = "delimiter", o2 = "error", s2 = "encoding-type", c2 = "fetch-owner", l2 = "http", u2 = "httpError", d2 = "httpHeader", f2 = "httpQuery", p2 = "max-keys", m2 = "prefix", h2 = "smithy.ts.sdk.synthetic.com.amazonaws.s3", g2 = "start-after", _2 = "xmlFlattened", v2 = "xmlName", y2 = "x-amz-create-session-mode", b2 = "x-amz-expected-bucket-owner", x2 = "x-amz-optional-object-attributes", S2 = "x-amz-request-charged", C2 = "x-amz-request-payer", w2 = "x-amz-server-side-encryption", T2 = "x-amz-server-side-encryption-aws-kms-key-id", E2 = "x-amz-server-side-encryption-bucket-key-enabled", D2 = "x-amz-server-side-encryption-context", O2 = "com.amazonaws.s3", k2 = new Df(h2), A2 = [
	-3,
	h2,
	"S3ServiceException",
	0,
	[],
	[]
];
k2.registerError(A2, fv);
var j2 = new Df(O2), M2 = [
	-3,
	O2,
	Pv,
	{
		[o2]: r2,
		[u2]: 403
	},
	[],
	[]
];
j2.registerError(M2, mv);
var N2 = [
	-3,
	O2,
	Iv,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(N2, Ov);
var P2 = [
	-3,
	O2,
	Lv,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(P2, kv);
var F2 = [
	-3,
	O2,
	Bv,
	{
		[o2]: r2,
		[u2]: 409
	},
	[],
	[]
];
j2.registerError(F2, gv);
var I2 = [
	-3,
	O2,
	Vv,
	{
		[o2]: r2,
		[u2]: 409
	},
	[],
	[]
];
j2.registerError(I2, _v);
var L2 = [
	-3,
	O2,
	ay,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(L2, wv);
var R2 = [
	-3,
	O2,
	py,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(R2, Mv);
var z2 = [
	-3,
	O2,
	ly,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(z2, Av);
var B2 = [
	-3,
	O2,
	dy,
	{
		[o2]: r2,
		[u2]: 403
	},
	[Ky, Rv],
	[0, 0]
];
j2.registerError(B2, bv);
var V2 = [
	-3,
	O2,
	fy,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(V2, Cv);
var H2 = [
	-3,
	O2,
	my,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(H2, Tv);
var U2 = [
	-3,
	O2,
	_y,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(U2, Ev);
var W2 = [
	-3,
	O2,
	ky,
	{
		[o2]: r2,
		[u2]: 404
	},
	[],
	[]
];
j2.registerError(W2, xv);
var G2 = [
	-3,
	O2,
	Ay,
	{
		[o2]: r2,
		[u2]: 404
	},
	[],
	[]
];
j2.registerError(G2, vv);
var K2 = [
	-3,
	O2,
	jy,
	{
		[o2]: r2,
		[u2]: 404
	},
	[],
	[]
];
j2.registerError(K2, yv);
var q2 = [
	-3,
	O2,
	My,
	{
		[o2]: r2,
		[u2]: 404
	},
	[],
	[]
];
j2.registerError(q2, pv);
var J2 = [
	-3,
	O2,
	Oy,
	{ [o2]: r2 },
	[],
	[]
];
j2.registerError(J2, Sv);
var Y2 = [
	-3,
	O2,
	Py,
	{
		[o2]: r2,
		[u2]: 403
	},
	[],
	[]
];
j2.registerError(Y2, Nv);
var X2 = [
	-3,
	O2,
	Iy,
	{
		[o2]: r2,
		[u2]: 403
	},
	[],
	[]
];
j2.registerError(X2, hv);
var Z2 = [
	-3,
	O2,
	t2,
	{
		[o2]: r2,
		[u2]: 400
	},
	[],
	[]
];
j2.registerError(Z2, Dv);
var Q2 = [
	-3,
	O2,
	n2,
	{
		[o2]: r2,
		[u2]: 415
	},
	[],
	[]
];
j2.registerError(Q2, jv);
var $2 = [k2, j2], e4 = [
	0,
	O2,
	qy,
	8,
	0
], t4 = [
	0,
	O2,
	Zy,
	8,
	0
], n4 = [
	0,
	O2,
	Qy,
	8,
	0
], r4 = [
	3,
	O2,
	Wv,
	0,
	[zy],
	[0]
], i4 = [
	3,
	O2,
	qv,
	{ [v2]: Jv },
	[
		ey,
		Xy,
		Qy,
		Zy,
		Hv
	],
	[
		[() => d4, { [v2]: ey }],
		[0, { [d2]: w2 }],
		[() => n4, { [d2]: T2 }],
		[() => t4, { [d2]: D2 }],
		[2, { [d2]: E2 }]
	],
	1
], a4 = [
	3,
	O2,
	Yv,
	0,
	[
		zv,
		Yy,
		Xy,
		Qy,
		Zy,
		Hv
	],
	[
		[0, 1],
		[0, { [d2]: y2 }],
		[0, { [d2]: w2 }],
		[() => n4, { [d2]: T2 }],
		[() => t4, { [d2]: D2 }],
		[2, { [d2]: E2 }]
	],
	1
], o4 = [
	3,
	O2,
	Cy,
	{ [v2]: by },
	[
		gy,
		$v,
		Ey,
		zy,
		ny,
		Ty,
		Kv,
		oy,
		yy,
		Qv,
		Dy,
		Wy,
		By
	],
	[
		2,
		[() => p4, { [_2]: 1 }],
		0,
		0,
		0,
		1,
		[() => f4, { [_2]: 1 }],
		0,
		1,
		0,
		0,
		0,
		[0, { [d2]: S2 }]
	]
], s4 = [
	3,
	O2,
	wy,
	0,
	[
		zv,
		ny,
		oy,
		Ty,
		zy,
		Qv,
		cy,
		Wy,
		Hy,
		ry,
		Ly
	],
	[
		[0, 1],
		[0, { [f2]: a2 }],
		[0, { [f2]: s2 }],
		[1, { [f2]: p2 }],
		[0, { [f2]: m2 }],
		[0, { [f2]: i2 }],
		[2, { [f2]: c2 }],
		[0, { [f2]: g2 }],
		[0, { [d2]: C2 }],
		[0, { [d2]: b2 }],
		[64, { [d2]: x2 }]
	],
	1
], c4 = [
	3,
	O2,
	Ry,
	0,
	[
		vy,
		xy,
		iy,
		Uv,
		Zv,
		e2,
		Ky,
		Ny,
		Uy
	],
	[
		0,
		4,
		0,
		[64, { [_2]: 1 }],
		0,
		1,
		0,
		() => l4,
		() => u4
	]
], l4 = [
	3,
	O2,
	Ny,
	0,
	[ty, uy],
	[0, 0]
], u4 = [
	3,
	O2,
	Uy,
	0,
	[hy, Vy],
	[2, 4]
], d4 = [
	3,
	O2,
	Jy,
	0,
	[
		Fv,
		Gy,
		$y,
		sy
	],
	[
		[0, { [v2]: Fv }],
		[() => e4, { [v2]: Gy }],
		[() => e4, { [v2]: $y }],
		[4, { [v2]: sy }]
	],
	4
], f4 = [
	1,
	O2,
	Gv,
	0,
	() => r4
], p4 = [
	1,
	O2,
	Fy,
	0,
	[() => c4, 0]
], m4 = [
	9,
	O2,
	Xv,
	{ [l2]: [
		"GET",
		"/?session",
		200
	] },
	() => a4,
	() => i4
], h4 = [
	9,
	O2,
	Sy,
	{ [l2]: [
		"GET",
		"/?list-type=2",
		200
	] },
	() => s4,
	() => o4
], g4 = class extends cv(lv, dv, "CreateSession", m4) {}, _4 = {
	name: "@aws-sdk/client-s3",
	version: "3.1179.0",
	description: "AWS SDK for JavaScript S3 Client for Node.js, Browser and React Native",
	homepage: "https://github.com/aws/aws-sdk-js-v3/tree/main/clients/client-s3",
	license: "Apache-2.0",
	author: {
		name: "AWS SDK for JavaScript Team",
		url: "https://aws.amazon.com/sdk-for-javascript/"
	},
	repository: {
		type: "git",
		url: "https://github.com/aws/aws-sdk-js-v3.git",
		directory: "clients/client-s3"
	},
	files: ["dist-*/**"],
	sideEffects: !1,
	main: "./dist-cjs/index.js",
	module: "./dist-es/index.js",
	browser: { "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.browser" },
	types: "./dist-types/index.d.ts",
	typesVersions: { "<4.5": { "dist-types/*": ["dist-types/ts3.4/*"] } },
	"react-native": { "./dist-es/runtimeConfig": "./dist-es/runtimeConfig.native" },
	scripts: {
		build: "concurrently 'yarn:build:types' 'yarn:build:es' && yarn build:cjs",
		"build:cjs": "node ../../scripts/compilation/inline",
		"build:es": "premove dist-es && tsc -p tsconfig.es.json",
		"build:include:deps": "yarn g:turbo run build -F=\"$npm_package_name\"",
		"build:types": "premove dist-types && tsc -p tsconfig.types.json",
		"build:types:downlevel": "downlevel-dts dist-types dist-types/ts3.4",
		clean: "premove dist-cjs dist-es dist-types",
		"extract:docs": "api-extractor run --local",
		"generate:client": "node ../../scripts/generate-clients/single-service",
		test: "yarn g:vitest run --passWithNoTests",
		"test:watch": "yarn g:vitest watch --passWithNoTests",
		"test:integration": "yarn g:vitest run --passWithNoTests -c vitest.config.integ.mts",
		"test:integration:watch": "yarn g:vitest watch --passWithNoTests -c vitest.config.integ.mts",
		"test:e2e": "yarn g:vitest run -c vitest.config.e2e.mts",
		"test:e2e:watch": "yarn g:vitest watch -c vitest.config.e2e.mts",
		"test:browser": "yarn g:vitest run -c vitest.config.browser.mts",
		"test:browser:watch": "yarn g:vitest watch -c vitest.config.browser.mts",
		"test:index": "tsc -p tsconfig.test.json && node ./test/index-objects.spec.mjs"
	},
	dependencies: {
		"@aws-sdk/checksums": "^3.1002.7",
		"@aws-sdk/core": "^3.981.2",
		"@aws-sdk/credential-provider-node": "^3.972.99",
		"@aws-sdk/middleware-sdk-s3": "^3.972.92",
		"@aws-sdk/signature-v4-multi-region": "^3.996.52",
		"@aws-sdk/types": "^3.975.1",
		"@smithy/core": "^3.41.1",
		"@smithy/fetch-http-handler": "^5.8.1",
		"@smithy/node-http-handler": "^4.14.2",
		"@smithy/types": "^4.20.0",
		tslib: "^2.6.2"
	},
	devDependencies: {
		"@aws-sdk/signature-v4-crt": "3.1179.0",
		"@smithy/snapshot-testing": "^2.4.0",
		"@tsconfig/node20": "20.1.8",
		"@types/node": "^20.14.8",
		concurrently: "7.0.0",
		"downlevel-dts": "0.10.1",
		premove: "4.0.0",
		typescript: "~7.0.2",
		vitest: "^4.0.17"
	},
	engines: { node: ">=20.0.0" }
};
// node_modules/@smithy/fetch-http-handler/dist-es/create-request.js
function v4(e, t) {
	return new Request(e, t);
}
// node_modules/@smithy/fetch-http-handler/dist-es/request-timeout.js
function y4(e = 0) {
	let t;
	return {
		promise: new Promise((n, r) => {
			e && (t = setTimeout(() => {
				let t = /* @__PURE__ */ Error(`Request did not complete within ${e} ms`);
				t.name = "TimeoutError", r(t);
			}, e));
		}),
		cancel: () => clearTimeout(t)
	};
}
// node_modules/@smithy/fetch-http-handler/dist-es/fetch-http-handler.js
var b4 = { supported: void 0 }, x4 = class e {
	config;
	configProvider;
	static create(t) {
		return typeof t?.handle == "function" ? t : new e(t);
	}
	constructor(e) {
		typeof e == "function" ? this.configProvider = e().then((e) => e || {}) : (this.config = e ?? {}, this.configProvider = Promise.resolve(this.config)), b4.supported === void 0 && (b4.supported = typeof Request < "u" && "keepalive" in v4("https://[::1]"));
	}
	destroy() {}
	async handle(e, { abortSignal: t, requestTimeout: n } = {}) {
		this.config ||= await this.configProvider;
		let r = n ?? this.config.requestTimeout, i = this.config.keepAlive === !0, a = this.config.credentials, o = this.config.customFetch ?? fetch;
		if (t?.aborted) {
			let e = S4(t);
			return Promise.reject(e);
		}
		let s = e.path, c = Qf(e.query || {});
		c && (s += `?${c}`), e.fragment && (s += `#${e.fragment}`);
		let l = "";
		(e.username != null || e.password != null) && (l = `${e.username ?? ""}:${e.password ?? ""}@`);
		let { port: u, method: d } = e, f = `${e.protocol}//${l}${e.hostname}${u ? `:${u}` : ""}${s}`, p = d === "GET" || d === "HEAD" ? void 0 : e.body, m = {
			body: p,
			headers: new Headers(e.headers),
			method: d,
			credentials: a
		};
		this.config?.cache && (m.cache = this.config.cache), p && (m.duplex = "half"), typeof AbortController < "u" && (m.signal = t), b4.supported && (m.keepalive = i), typeof this.config.requestInit == "function" && Object.assign(m, this.config.requestInit(e));
		let h = () => {}, g = y4(r), _ = [o(v4(f, m)).then((e) => {
			let t = e.headers, n = {};
			for (let e of t.entries()) n[e[0]] = e[1];
			return e.body == null ? e.blob().then((t) => ({ response: new Il({
				headers: n,
				reason: e.statusText,
				statusCode: e.status,
				body: t
			}) })) : { response: new Il({
				headers: n,
				reason: e.statusText,
				statusCode: e.status,
				body: e.body
			}) };
		}), g.promise];
		return t && _.push(new Promise((e, n) => {
			let r = () => {
				n(S4(t));
			};
			if (typeof t.addEventListener == "function") {
				let e = t;
				e.addEventListener("abort", r, { once: !0 }), h = () => e.removeEventListener("abort", r);
			} else t.onabort = r;
		})), Promise.race(_).finally(() => {
			g.cancel(), h();
		});
	}
	updateHttpClientConfig(e, t) {
		this.config = void 0, this.configProvider = this.configProvider.then((n) => (n[e] = t, n));
	}
	httpHandlerConfigs() {
		return this.config ?? {};
	}
};
function S4(e) {
	let t = e && typeof e == "object" && "reason" in e ? e.reason : void 0;
	if (t) {
		if (t instanceof Error) {
			let e = /* @__PURE__ */ Error("Request aborted");
			return e.name = "AbortError", e.cause = t, e;
		}
		let e = Error(String(t));
		return e.name = "AbortError", e;
	}
	let n = /* @__PURE__ */ Error("Request aborted");
	return n.name = "AbortError", n;
}
// node_modules/@aws-sdk/checksums/dist-es/submodules/sha/sha1/Sha1Js.js
var C4 = 64, w4 = 20, T4 = new Int32Array([
	0x67452301,
	0xefcdab89,
	0x98badcfe,
	271733878,
	0xc3d2e1f0
]), E4 = new Int32Array([
	0x5a827999,
	0x6ed9eba1,
	0x8f1bbcdc,
	0xca62c1d6
]), D4 = class e {
	digestLength = w4;
	state = Int32Array.from(T4);
	w;
	buffer = new Uint8Array(C4);
	bufferLength = 0;
	bytesHashed = 0;
	finished = !1;
	inner;
	outer;
	constructor(t) {
		if (t) {
			let n = e.normalizeKey(t);
			this.inner = new e(), this.outer = new e();
			let r = /* @__PURE__ */ new Uint8Array(128);
			for (let e = 0; e < C4; ++e) r[e] = 54 ^ n[e], r[e + C4] = 92 ^ n[e];
			this.inner.update(r.subarray(0, C4)), this.outer.update(r.subarray(C4));
		}
	}
	update(e) {
		if (this.finished) throw Error("Attempted to update an already finished HMAC.");
		if (this.inner) {
			this.inner.update(e);
			return;
		}
		let t = 0, { length: n } = e;
		if (this.bytesHashed += n, this.bufferLength > 0) {
			for (; n > 0 && this.bufferLength < C4;) this.buffer[this.bufferLength++] = e[t++], --n;
			this.bufferLength === C4 && (this.hashBuffer(this.buffer, 0), this.bufferLength = 0);
		}
		for (; n >= C4;) this.hashBuffer(e, t), t += C4, n -= C4;
		for (; n > 0;) this.buffer[this.bufferLength++] = e[t++], --n;
	}
	async digest() {
		if (this.inner && this.outer) {
			if (this.finished) throw Error("Attempted to digest an already finished HMAC.");
			this.finished = !0;
			let e = this.inner.digestSync();
			return this.outer.update(e), this.outer.digestSync();
		}
		return this.digestSync();
	}
	reset() {
		this.state = Int32Array.from(T4), this.buffer = new Uint8Array(C4), this.bufferLength = 0, this.bytesHashed = 0;
	}
	digestSync() {
		let e = this.state.slice(), t = this.buffer.slice(), n = this.bufferLength, r = this.bytesHashed / 536870912 | 0, i = this.bytesHashed << 3;
		if (t[n++] = 128, n > 56) {
			for (let e = n; e < C4; ++e) t[e] = 0;
			this.hashBufferWith(e, t, 0), n = 0;
		}
		for (let e = n; e < 56; ++e) t[e] = 0;
		let a = new DataView(t.buffer, t.byteOffset, C4);
		a.setUint32(56, r, !1), a.setUint32(60, i, !1), this.hashBufferWith(e, t, 0);
		let o = new Uint8Array(w4);
		return o[0] = e[0] >>> 24 & 255, o[1] = e[0] >>> 16 & 255, o[2] = e[0] >>> 8 & 255, o[3] = e[0] & 255, o[4] = e[1] >>> 24 & 255, o[5] = e[1] >>> 16 & 255, o[6] = e[1] >>> 8 & 255, o[7] = e[1] & 255, o[8] = e[2] >>> 24 & 255, o[9] = e[2] >>> 16 & 255, o[10] = e[2] >>> 8 & 255, o[11] = e[2] & 255, o[12] = e[3] >>> 24 & 255, o[13] = e[3] >>> 16 & 255, o[14] = e[3] >>> 8 & 255, o[15] = e[3] & 255, o[16] = e[4] >>> 24 & 255, o[17] = e[4] >>> 16 & 255, o[18] = e[4] >>> 8 & 255, o[19] = e[4] & 255, o;
	}
	static normalizeKey(t) {
		let n = Xu(t);
		if (n.byteLength > C4) {
			let t = new e();
			t.update(n);
			let r = t.digestSync(), i = new Uint8Array(C4);
			return i.set(r), i;
		}
		let r = new Uint8Array(C4);
		return r.set(n), r;
	}
	hashBuffer(e, t) {
		this.hashBufferWith(this.state, e, t);
	}
	hashBufferWith(e, t, n) {
		let r = this.w ??= /* @__PURE__ */ new Int32Array(80), i = e[0], a = e[1], o = e[2], s = e[3], c = e[4];
		for (let e = 0; e < 16; ++e) r[e] = (t[n + e * 4] & 255) << 24 | (t[n + e * 4 + 1] & 255) << 16 | (t[n + e * 4 + 2] & 255) << 8 | t[n + e * 4 + 3] & 255;
		for (let e = 16; e < 80; ++e) {
			let t = r[e - 3] ^ r[e - 8] ^ r[e - 14] ^ r[e - 16];
			r[e] = t << 1 | t >>> 31;
		}
		for (let e = 0; e < 80; ++e) {
			let t = e < 20 ? 0 : e < 40 ? 1 : e < 60 ? 2 : 3, n = ((i << 5 | i >>> 27) + (t === 0 ? a & o ^ ~a & s : t === 2 ? a & o ^ a & s ^ o & s : a ^ o ^ s) | 0) + (c + (E4[t] + r[e] | 0) | 0) | 0;
			c = s, s = o, o = a << 30 | a >>> 2, a = i, i = n;
		}
		e[0] = e[0] + i | 0, e[1] = e[1] + a | 0, e[2] = e[2] + o | 0, e[3] = e[3] + s | 0, e[4] = e[4] + c | 0;
	}
}, O4 = (e) => ({
	apiVersion: "2006-03-01",
	base64Decoder: e?.base64Decoder ?? Sl,
	base64Encoder: e?.base64Encoder ?? wl,
	disableHostPrefix: e?.disableHostPrefix ?? !1,
	endpointProvider: e?.endpointProvider ?? tv,
	extensions: e?.extensions ?? [],
	getAwsChunkedEncodingStream: e?.getAwsChunkedEncodingStream ?? Xd,
	httpAuthSchemeProvider: e?.httpAuthSchemeProvider ?? av,
	httpAuthSchemes: e?.httpAuthSchemes ?? [{
		schemeId: "aws.auth#sigv4",
		identityProvider: (e) => e.getIdentityProvider("aws.auth#sigv4"),
		signer: new v1()
	}, {
		schemeId: "aws.auth#sigv4a",
		identityProvider: (e) => e.getIdentityProvider("aws.auth#sigv4a"),
		signer: new y1()
	}],
	logger: e?.logger ?? new Ep(),
	md5: e?.md5 ?? mh,
	protocol: e?.protocol ?? T_,
	protocolSettings: e?.protocolSettings ?? {
		defaultNamespace: "com.amazonaws.s3",
		errorTypeRegistries: $2,
		xmlNamespace: "http://s3.amazonaws.com/doc/2006-03-01/",
		version: "2006-03-01",
		serviceTarget: "AmazonS3"
	},
	sdkStreamMixin: e?.sdkStreamMixin ?? tf,
	serviceId: e?.serviceId ?? "S3",
	sha1: e?.sha1 ?? D4,
	sha256: e?.sha256 ?? Ph,
	signerConstructor: e?.signerConstructor ?? Lg,
	signingEscapePath: e?.signingEscapePath ?? !1,
	urlParser: e?.urlParser ?? Hl,
	useArnRegion: e?.useArnRegion ?? void 0,
	utf8Decoder: e?.utf8Decoder ?? Cl,
	utf8Encoder: e?.utf8Encoder ?? El
}), k4 = (e) => {
	let t = ch(e), n = () => t().then(_p), r = O4(e);
	return {
		...r,
		...e,
		runtime: "browser",
		defaultsMode: t,
		bodyLengthChecker: e?.bodyLengthChecker ?? Yu,
		credentialDefaultProvider: e?.credentialDefaultProvider ?? ((e) => () => Promise.reject(/* @__PURE__ */ Error("Credential is missing"))),
		defaultUserAgentProvider: e?.defaultUserAgentProvider ?? Ym({
			serviceId: r.serviceId,
			clientVersion: _4.version
		}),
		eventStreamSerdeProvider: e?.eventStreamSerdeProvider ?? s1,
		maxAttempts: e?.maxAttempts ?? 3,
		region: e?.region ?? cp("Region is missing"),
		requestHandler: x4.create(e?.requestHandler ?? n),
		retryMode: e?.retryMode ?? (async () => (await n()).retryMode || jm),
		streamCollector: e?.streamCollector ?? Zd,
		streamHasher: e?.streamHasher ?? ph,
		useDualstackEndpoint: e?.useDualstackEndpoint ?? (() => Promise.resolve(!1)),
		useFipsEndpoint: e?.useFipsEndpoint ?? (() => Promise.resolve(!1))
	};
}, A4 = (e) => {
	let t = e.httpAuthSchemes, n = e.httpAuthSchemeProvider, r = e.credentials;
	return {
		setHttpAuthScheme(e) {
			let n = t.findIndex((t) => t.schemeId === e.schemeId);
			n === -1 ? t.push(e) : t.splice(n, 1, e);
		},
		httpAuthSchemes() {
			return t;
		},
		setHttpAuthSchemeProvider(e) {
			n = e;
		},
		httpAuthSchemeProvider() {
			return n;
		},
		setCredentials(e) {
			r = e;
		},
		credentials() {
			return r;
		}
	};
}, j4 = (e) => ({
	httpAuthSchemes: e.httpAuthSchemes(),
	httpAuthSchemeProvider: e.httpAuthSchemeProvider(),
	credentials: e.credentials()
}), M4 = (e, t) => {
	let n = Object.assign(uh(e), Cp(e), Wf(e), A4(e));
	return t.forEach((e) => e.configure(n)), Object.assign(e, dh(n), wp(n), Gf(n), j4(n));
}, N4 = class extends lp {
	config;
	constructor(...[e]) {
		let t = k4(e || {});
		super(t), this.initConfig = t;
		let n = M4(Wh(ov(c1(Kd($f(oh(Fm(Fh(Jp(sv(t))))))))), { session: [() => this, g4] }), e?.extensions || []);
		this.config = n, this.middlewareStack.use(_f(this.config)), this.middlewareStack.use(Jm(this.config)), this.middlewareStack.use(Im(this.config)), this.middlewareStack.use(Yf(this.config)), this.middlewareStack.use(np(this.config)), this.middlewareStack.use(Ap(this.config)), this.middlewareStack.use(jp(this.config)), this.middlewareStack.use(Ip(this.config, {
			httpAuthSchemeParametersProvider: nv,
			identityProviderConfigProvider: async (e) => new Up({
				"aws.auth#sigv4": e.credentials,
				"aws.auth#sigv4a": e.credentials
			})
		})), this.middlewareStack.use(Vp(this.config)), this.middlewareStack.use(a_(this.config)), this.middlewareStack.use(O_(this.config)), this.middlewareStack.use(Bh(this.config)), this.middlewareStack.use(Hg(this.config)), this.middlewareStack.use(qg(this.config));
	}
	destroy() {
		super.destroy();
	}
}, P4 = class extends cv(uv, dv, "ListObjectsV2", h4) {}, F4 = (e) => {
	let t = ((e.getHours() + e.getMinutes() / 60) * 30 + 180) * (Math.PI / 180), n = ((e.getMinutes() + e.getSeconds() / 60) * 6 + 180) * (Math.PI / 180), r = (e.getSeconds() * 6 + 180) * (Math.PI / 180);
	return {
		hour: {
			x: Math.cos(t) * 0 - Math.sin(t) * 85,
			y: Math.cos(t) * 85 + Math.sin(t) * 0
		},
		minute: {
			x: Math.cos(n) * 0 - Math.sin(n) * 85,
			y: Math.cos(n) * 85 + Math.sin(n) * 0
		},
		second: {
			x: Math.cos(r) * 0 - Math.sin(r) * 85,
			y: Math.cos(r) * 85 + Math.sin(r) * 0
		}
	};
}, I4 = ({ ...e }) => {
	let [t, n] = d(/* @__PURE__ */ new Date()), r = u(0), i = a(() => {
		let e = /* @__PURE__ */ new Date();
		n(e), r.current = window.setTimeout(() => {
			i();
		}, 1e3 - e.getMilliseconds());
	}, []);
	s(() => (i(), () => {
		clearTimeout(r.current);
	}), [i]);
	let o = F4(t);
	return /* @__PURE__ */ (0, K.jsxs)(q, {
		as: "svg",
		viewBox: "0 0 200 200",
		flex: !0,
		...e,
		children: [
			Array.from({ length: 12 }, (e, t, n = (t * 30 + 180) * (Math.PI / 180)) => /* @__PURE__ */ (0, K.jsx)("line", {
				x1: (Math.cos(n) * 0 - Math.sin(n) * 85) / 1.075 + 100,
				y1: (Math.cos(n) * 85 + Math.sin(n) * 0) / 1.075 + 100,
				x2: Math.cos(n) * 0 - Math.sin(n) * 85 + 100,
				y2: Math.cos(n) * 85 + Math.sin(n) * 0 + 100,
				stroke: "#343a40",
				strokeWidth: 2
			}, t)),
			/* @__PURE__ */ (0, K.jsx)("line", {
				x1: -(o.hour.x / 5) + 100,
				y1: -(o.hour.y / 5) + 100,
				x2: o.hour.x / 1.5 + 100,
				y2: o.hour.y / 1.5 + 100,
				stroke: "#343a40",
				strokeWidth: 7,
				style: { filter: "drop-shadow(0 0 1px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ (0, K.jsx)("line", {
				x1: -(o.minute.x / 5) + 100,
				y1: -(o.minute.y / 5) + 100,
				x2: o.minute.x + 100,
				y2: o.minute.y + 100,
				stroke: "#343a40",
				strokeWidth: 5,
				style: { filter: "drop-shadow(0 0 2px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ (0, K.jsx)("line", {
				x1: -(o.second.x / 5) + 100,
				y1: -(o.second.y / 5) + 100,
				x2: o.second.x + 100,
				y2: o.second.y + 100,
				stroke: "#adb5bd",
				strokeWidth: 1,
				style: { filter: "drop-shadow(0 0 3px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ (0, K.jsx)("circle", {
				cx: "100",
				cy: "100",
				r: "2",
				fill: "white"
			})
		]
	});
}, L4 = (e, t) => {
	if (!e) throw Error(t || "Assertion failed");
}, R4 = class {
	static type;
}, z4 = class extends R4 {}, B4 = class extends z4 {}, V4 = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		function l(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}
		function u(e) {
			return e ? "\"" + a(e) + "\"" : "end of input";
		}
		return "Expected " + l(e) + " but " + u(t) + " found.";
	}
};
function H4(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { Block: me }, a = me, o = /^[+\-]/, s = /^[0-9]/, c = /^[^"]/, l = /^[_a-zA-Z]/, u = /^[_a-zA-Z0-9]/, d = /^[\r?\n]/, f = ae("=", !1), p = oe(["+", "-"], !1, !1, !1), m = ae("(", !1), h = ae(")", !1), g = ae(",", !1), _ = le("number"), v = oe([["0", "9"]], !1, !1, !1), y = ae(".", !1), b = le("string"), x = ae("\"", !1), S = oe(["\""], !0, !1, !1), C = le("identifier"), w = oe([
		"_",
		["a", "z"],
		["A", "Z"]
	], !1, !1, !1), T = oe([
		"_",
		["a", "z"],
		["A", "Z"],
		["0", "9"]
	], !1, !1, !1), E = ae(" ", !1), D = le("comment"), O = ae("#", !1), k = se(), A = oe([
		"\r",
		"?",
		"\n"
	], !1, !1, !1);
	function j(e, t) {
		return {
			type: "BlockExpression",
			statements: t.reduce((e, [, , t]) => [...e, t], e ? [e] : [])
		};
	}
	function M(e, t) {
		return {
			type: "Assignment",
			pattern: e,
			expression: t
		};
	}
	function N(e, t) {
		return t.reduce((e, [, t, , n]) => ({
			type: "OperatorExpression",
			operator: t,
			leftExpression: e,
			rightExpression: n,
			location: re()
		}), e);
	}
	function P(e, t) {
		return t.reduce((e, [, t]) => ({
			type: "ApplyExpression",
			expression: e,
			argumentExpression: t
		}), e);
	}
	function F(e) {
		return e || {
			type: "TupleExpression",
			expressions: []
		};
	}
	function I(e, t) {
		return {
			type: "TupleExpression",
			expressions: t.reduce((e, [, , , t]) => [...e, t], [e])
		};
	}
	function L(e) {
		return {
			type: "NumericLiteral",
			value: Number(`${e[0].join("")}.${e[1] ? e[1][2].join("") : ""}`),
			location: re()
		};
	}
	function R(e) {
		return {
			type: "StringLiteral",
			value: e.join(""),
			location: re()
		};
	}
	function ee(e) {
		return {
			type: "Identifier",
			name: e[0] + e[1].join("")
		};
	}
	function z(e) {
		return {
			type: "IdentifierPattern",
			name: e.name,
			defaultExpression: null
		};
	}
	let B = t.peg$currPos | 0, V = B, H = [{
		line: 1,
		column: 1
	}], U = B, te = t.peg$maxFailExpected || [], W = t.peg$silentFails | 0, ne;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function re() {
		return de(V, B);
	}
	function ie(t = B) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function ae(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function oe(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function se() {
		return { type: "any" };
	}
	function ce() {
		return { type: "end" };
	}
	function le(e) {
		return {
			type: "other",
			description: e
		};
	}
	function ue(t) {
		let n = H[t], r;
		if (n) return n;
		if (t >= H.length) r = H.length - 1;
		else for (r = t; !H[--r];);
		for (n = H[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return H[t] = n, n;
	}
	function de(e, t, n) {
		let i = ue(e), a = ue(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function fe(e) {
		B < U || (B > U && (U = B, te = []), te.push(e));
	}
	function pe(e, t, n) {
		return new V4(V4.buildMessage(e, t), e, t, n);
	}
	function me() {
		let e, t, r, i, a, o, s, c, l;
		if (e = B, Te(), t = he(), t === n && (t = null), r = [], i = B, a = Ce(), o = [], s = B, c = De(), c === n ? (B = s, s = n) : (l = Ce(), c = [c, l], s = c), s !== n) for (; s !== n;) o.push(s), s = B, c = De(), c === n ? (B = s, s = n) : (l = Ce(), c = [c, l], s = c);
		else o = n;
		for (o === n ? (B = i, i = n) : (s = he(), s === n ? (B = i, i = n) : (a = [
			a,
			o,
			s
		], i = a)); i !== n;) {
			if (r.push(i), i = B, a = Ce(), o = [], s = B, c = De(), c === n ? (B = s, s = n) : (l = Ce(), c = [c, l], s = c), s !== n) for (; s !== n;) o.push(s), s = B, c = De(), c === n ? (B = s, s = n) : (l = Ce(), c = [c, l], s = c);
			else o = n;
			o === n ? (B = i, i = n) : (s = he(), s === n ? (B = i, i = n) : (a = [
				a,
				o,
				s
			], i = a));
		}
		return i = Te(), V = e, e = j(t, r), e;
	}
	function he() {
		let e;
		return e = ge(), e === n && (e = _e()), e;
	}
	function ge() {
		let t, r, i, a;
		return t = B, r = we(), r === n ? (B = t, t = n) : (Ce(), e.charCodeAt(B) === 61 ? (i = "=", B++) : (i = n, W === 0 && fe(f)), i === n ? (B = t, t = n) : (Ce(), a = _e(), a === n ? (B = t, t = n) : (V = t, t = M(r, a)))), t;
	}
	function _e() {
		let t, r, i, a, s, c, l, u;
		if (t = B, r = ve(), r !== n) {
			for (i = [], a = B, s = Ce(), c = e.charAt(B), o.test(c) ? B++ : (c = n, W === 0 && fe(p)), c === n ? (B = a, a = n) : (l = Ce(), u = ve(), u === n ? (B = a, a = n) : (s = [
				s,
				c,
				l,
				u
			], a = s)); a !== n;) i.push(a), a = B, s = Ce(), c = e.charAt(B), o.test(c) ? B++ : (c = n, W === 0 && fe(p)), c === n ? (B = a, a = n) : (l = Ce(), u = ve(), u === n ? (B = a, a = n) : (s = [
				s,
				c,
				l,
				u
			], a = s));
			V = t, t = N(r, i);
		} else B = t, t = n;
		return t;
	}
	function ve() {
		let e, t, r, i, a, o;
		if (e = B, t = ye(), t !== n) {
			for (r = [], i = B, a = Ce(), o = ye(), o === n ? (B = i, i = n) : (a = [a, o], i = a); i !== n;) r.push(i), i = B, a = Ce(), o = ye(), o === n ? (B = i, i = n) : (a = [a, o], i = a);
			V = e, e = P(t, r);
		} else B = e, e = n;
		return e;
	}
	function ye() {
		let t, r, i, a, o, s, c, l, u;
		if (t = B, e.charCodeAt(B) === 40 ? (r = "(", B++) : (r = n, W === 0 && fe(m)), r === n ? (B = t, t = n) : (i = Ce(), a = _e(), a === n && (a = null), o = Ce(), e.charCodeAt(B) === 41 ? (s = ")", B++) : (s = n, W === 0 && fe(h)), s === n ? (B = t, t = n) : (V = t, t = F(a))), t === n) {
			if (t = B, e.charCodeAt(B) === 40 ? (r = "(", B++) : (r = n, W === 0 && fe(m)), r !== n) {
				if (i = _e(), i !== n) {
					for (a = [], o = B, s = Ce(), e.charCodeAt(B) === 44 ? (c = ",", B++) : (c = n, W === 0 && fe(g)), c === n ? (B = o, o = n) : (l = Ce(), u = _e(), u === n ? (B = o, o = n) : (s = [
						s,
						c,
						l,
						u
					], o = s)); o !== n;) a.push(o), o = B, s = Ce(), e.charCodeAt(B) === 44 ? (c = ",", B++) : (c = n, W === 0 && fe(g)), c === n ? (B = o, o = n) : (l = Ce(), u = _e(), u === n ? (B = o, o = n) : (s = [
						s,
						c,
						l,
						u
					], o = s));
					e.charCodeAt(B) === 41 ? (o = ")", B++) : (o = n, W === 0 && fe(h)), o === n ? (B = t, t = n) : (V = t, t = I(i, a));
				} else B = t, t = n;
			} else B = t, t = n;
			t === n && (t = be(), t === n && (t = xe(), t === n && (t = Se())));
		}
		return t;
	}
	function be() {
		let t, r, i, a, o, c, l, u;
		if (W++, t = B, r = B, i = [], a = e.charAt(B), s.test(a) ? B++ : (a = n, W === 0 && fe(v)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(B), s.test(a) ? B++ : (a = n, W === 0 && fe(v));
		else i = n;
		if (i !== n) {
			if (a = B, e.charCodeAt(B) === 46 ? (o = ".", B++) : (o = n, W === 0 && fe(y)), o !== n) {
				if (c = B, W++, e.charCodeAt(B) === 46 ? (l = ".", B++) : (l = n, W === 0 && fe(y)), W--, l === n ? c = void 0 : (B = c, c = n), c !== n) {
					if (l = [], u = e.charAt(B), s.test(u) ? B++ : (u = n, W === 0 && fe(v)), u !== n) for (; u !== n;) l.push(u), u = e.charAt(B), s.test(u) ? B++ : (u = n, W === 0 && fe(v));
					else l = n;
					l === n ? (B = a, a = n) : (o = [
						o,
						c,
						l
					], a = o);
				} else B = a, a = n;
			} else B = a, a = n;
			a === n && (a = null), i = [i, a], r = i;
		} else B = r, r = n;
		return r !== n && (V = t, r = L(r)), t = r, W--, t === n && (r = n, W === 0 && fe(_)), t;
	}
	function xe() {
		let t, r, i, a;
		if (W++, t = B, Ce(), e.charCodeAt(B) === 34 ? (r = "\"", B++) : (r = n, W === 0 && fe(x)), r !== n) {
			for (i = [], a = e.charAt(B), c.test(a) ? B++ : (a = n, W === 0 && fe(S)); a !== n;) i.push(a), a = e.charAt(B), c.test(a) ? B++ : (a = n, W === 0 && fe(S));
			e.charCodeAt(B) === 34 ? (a = "\"", B++) : (a = n, W === 0 && fe(x)), a === n ? (B = t, t = n) : (Ce(), V = t, t = R(i));
		} else B = t, t = n;
		return W--, t === n && W === 0 && fe(b), t;
	}
	function Se() {
		let t, r, i, a, o;
		if (W++, t = B, Ce(), r = B, i = e.charAt(B), l.test(i) ? B++ : (i = n, W === 0 && fe(w)), i !== n) {
			for (a = [], o = e.charAt(B), u.test(o) ? B++ : (o = n, W === 0 && fe(T)); o !== n;) a.push(o), o = e.charAt(B), u.test(o) ? B++ : (o = n, W === 0 && fe(T));
			i = [i, a], r = i;
		} else B = r, r = n;
		return r === n ? (B = t, t = n) : (i = Ce(), V = t, t = ee(r)), W--, t === n && W === 0 && fe(C), t;
	}
	function Ce() {
		let t, r;
		for (W++, t = [], e.charCodeAt(B) === 32 ? (r = " ", B++) : (r = n, W === 0 && fe(E)); r !== n;) t.push(r), e.charCodeAt(B) === 32 ? (r = " ", B++) : (r = n, W === 0 && fe(E));
		return W--, t;
	}
	function we() {
		let e, t;
		return e = B, t = Se(), t !== n && (V = e, t = z(t)), e = t, e;
	}
	function Te() {
		let t, r;
		for (W++, t = [], e.charCodeAt(B) === 32 ? (r = " ", B++) : (r = n, W === 0 && fe(E)), r === n && (r = De()); r !== n;) t.push(r), e.charCodeAt(B) === 32 ? (r = " ", B++) : (r = n, W === 0 && fe(E)), r === n && (r = De());
		return W--, t;
	}
	function Ee() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 35 ? (r = "#", B++) : (r = n, W === 0 && fe(O)), r !== n) {
			for (i = [], a = B, o = B, W++, s = De(), W--, s === n ? o = void 0 : (B = o, o = n), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && fe(k)), s === n ? (B = a, a = n) : (o = [o, s], a = o)); a !== n;) i.push(a), a = B, o = B, W++, s = De(), W--, s === n ? o = void 0 : (B = o, o = n), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && fe(k)), s === n ? (B = a, a = n) : (o = [o, s], a = o));
			r = [r, i], t = r;
		} else B = t, t = n;
		return W--, t === n && (r = n, W === 0 && fe(D)), t;
	}
	function De() {
		let t, r, i;
		return t = B, r = Ee(), r === n && (r = null), i = e.charAt(B), d.test(i) ? B++ : (i = n, W === 0 && fe(A)), i === n ? (B = t, t = n) : (r = [r, i], t = r), t;
	}
	ne = a();
	let Oe = ne !== n && B === e.length;
	function ke() {
		throw ne !== n && B < e.length && fe(ce()), pe(te, U < e.length ? ie(U) : null, U < e.length ? de(U, U + 1) : de(U, U));
	}
	if (t.peg$library) return {
		peg$result: ne,
		peg$currPos: B,
		peg$FAILED: n,
		peg$maxFailExpected: te,
		peg$maxFailPos: U,
		peg$success: Oe,
		peg$throw: Oe ? void 0 : ke
	};
	if (Oe) return ne;
	ke();
}
// src/components/desktop/clients/terminal/kopi/kopi-types/KopiNumberConstructor.ts
var U4 = class e extends R4 {
	static symbol = Symbol("KopiNumber");
	apply(t, [n, r]) {
		let i = n.constructor.type.symbol;
		return console.log(i), r[i][e.symbol](n);
	}
	async inspect() {
		return "Number";
	}
}, W4 = class extends R4 {
	static type = U4;
	static methods;
	value;
	constructor(e) {
		super(), this.value = e;
	}
	async inspect() {
		return this.value.toString();
	}
};
W4.methods = {
	"+": (e, t) => (L4(e instanceof W4 && t instanceof W4), new W4(e.value + t.value)),
	[U4.symbol]: (e, t) => e
};
// src/components/desktop/clients/terminal/kopi/kopi-types/KopiString.ts
var G4 = class extends R4 {
	static symbol = Symbol("KopiString");
	static methods;
	value;
	constructor(e) {
		super(), this.value = e;
	}
	async inspect() {
		return this.value;
	}
};
G4.methods = {
	"+": (e, t) => (L4(e instanceof G4 && t instanceof G4), new G4(e.value + t.value)),
	[G4.symbol]: (e, t) => e
};
// src/components/desktop/clients/terminal/kopi/kopi-types/KopiTuple.ts
var K4 = class e extends R4 {
	static empty = new e([], !0);
	elements;
	constructor(t, n = !1) {
		if (super(), this.elements = t, t.length === 0 && !n) return e.empty;
	}
	async inspect() {
		return `(${(await Promise.all(this.elements.map(async (e, t) => (await e).inspect()))).join(", ")})`;
	}
}, q4 = class extends z4 {
	statements;
	constructor({ statements: e }) {
		super(), this.statements = e;
	}
	async inspect() {
		return "BlockExpression";
	}
	async evaluate(e) {
		let t = (t) => {
			e = {
				...e,
				...t
			};
		};
		return await this.statements.reduce(async (n, r) => (await n, await r.evaluate(e, t)), Promise.resolve(K4.empty));
	}
}, J4 = class extends z4 {
	pattern;
	expression;
	constructor({ pattern: e, expression: t }) {
		super(), this.pattern = e, this.expression = t;
	}
	async inspect() {
		return "Assignment";
	}
	async evaluate(e, t) {
		let n = await this.expression.evaluate(e, t), r = this.pattern.match2(n, e, t);
		return r && t(r), K4.empty;
	}
}, Y4 = class extends z4 {
	operator;
	leftExpression;
	rightExpression;
	constructor({ operator: e, leftExpression: t, rightExpression: n }) {
		super(), this.operator = e, this.leftExpression = t, this.rightExpression = n;
	}
	async inspect() {
		return "OperatorExpression";
	}
	async evaluate(e, t) {
		let [n, r] = await Promise.all([this.leftExpression.evaluate(e, t), this.rightExpression.evaluate(e, t)]), i = e[n.constructor.type.symbol][this.operator];
		if (typeof i != "function") throw Error(`'${n.toString()}' of type ${n.constructor.name} doesn't have an operator method '${this.operator}'`);
		return i.apply(void 0, [n, r]);
	}
}, X4 = class extends z4 {
	expression;
	argumentExpression;
	constructor({ expression: e, argumentExpression: t }) {
		super(), this.expression = e, this.argumentExpression = t;
	}
	async inspect() {
		return "ApplyExpression";
	}
	async evaluate(e, t) {
		return (await this.expression.evaluate(e, t)).apply(void 0, [await this.argumentExpression.evaluate(e, t), e]);
	}
}, Z4 = class extends z4 {
	expressions;
	constructor({ expressions: e }) {
		super(), this.expressions = e;
	}
	async inspect() {
		return "TupleExpression";
	}
	async evaluate(e, t) {
		return new K4(this.expressions.map((n) => n.evaluate(e, t)));
	}
}, Q4 = class extends z4 {
	value;
	constructor({ value: e }) {
		super(), this.value = new W4(e);
	}
	async inspect() {
		return "NumericLiteral";
	}
	async evaluate() {
		return this.value;
	}
}, $4 = class extends z4 {
	value;
	constructor({ value: e }) {
		super(), this.value = new G4(e);
	}
	async inspect() {
		return "StringLiteral";
	}
	async evaluate() {
		return this.value;
	}
}, e3 = class extends z4 {
	name;
	constructor({ name: e }) {
		super(), this.name = e;
	}
	async inspect() {
		return "Identifier";
	}
	async evaluate(e) {
		let t = e[this.name];
		if (!t) throw Error(`Variable ${this.name} not found in current scope`);
		return t;
	}
}, t3 = class extends B4 {
	name;
	constructor({ name: e }) {
		super(), this.name = e;
	}
	async inspect() {
		return "IdentifierPattern";
	}
	async evaluate(e, t) {
		return K4.empty;
	}
	async match(e, t, n) {
		return { [this.name]: e };
	}
	match2(e, t, n) {
		return { [this.name]: e };
	}
}, n3 = (e) => {
	switch (e.type) {
		case "BlockExpression": return new q4({ statements: e.statements.map((e) => n3(e)) });
		case "Assignment": return new J4({
			pattern: n3(e.pattern),
			expression: n3(e.expression)
		});
		case "OperatorExpression": return new Y4({
			operator: e.operator,
			leftExpression: n3(e.leftExpression),
			rightExpression: n3(e.rightExpression)
		});
		case "ApplyExpression": return new X4({
			expression: n3(e.expression),
			argumentExpression: n3(e.argumentExpression)
		});
		case "TupleExpression": return new Z4({ expressions: e.expressions.map((e) => n3(e)) });
		case "NumericLiteral": return new Q4({ value: e.value });
		case "StringLiteral": return new $4({ value: e.value });
		case "Identifier": return new e3({ name: e.name });
		case "IdentifierPattern": return new t3({ name: e.name });
	}
	throw Error(`No transform found for '${e.type}'`);
}, r3 = class extends R4 {
	_function;
	constructor(e) {
		super(), this._function = e;
	}
	async apply(e, t) {
		return this._function.apply(void 0, t);
	}
	async inspect() {
		return "Function";
	}
}, i3 = (e) => new Promise((t) => setTimeout(() => t(e), e * 1e3)), a3 = {
	a: new W4(5),
	sleep: new r3(async (e) => (L4(e instanceof W4, "Argument to sleep() must be a number"), new W4(await i3(e.value)))),
	[U4.symbol]: W4.methods,
	[G4.symbol]: G4.methods,
	Number: new U4(),
	typeof: new r3(async (e) => ({ async inspect() {
		return e.constructor.name.toString();
	} }))
}, o3 = (e) => n3(H4(e)), s3 = {
	spin: "intuition_spin_zKfqZ",
	Input: "intuition_Input_3esKd",
	flush: "intuition_flush_2-HIE"
}, c3 = new N4({
	region: "us-east-1",
	credentials: {
		accessKeyId: "AKIATDBOG2D7WLWY5KE7",
		secretAccessKey: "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"
	}
}), l3 = class e extends R4 {
	path;
	constructor(e = "") {
		super(), this.path = e;
	}
	async inspect() {
		let e = new P4({
			Bucket: "mike-austin",
			Delimiter: "/",
			Prefix: this.path
		}), t = await c3.send(e);
		return (t && [...t.CommonPrefixes.map(({ Prefix: e }) => ({ name: e.split("/").at(-2).padEnd(15) })), ...t.Contents.filter((e) => e.Key !== this.path).map(({ Key: e, Size: t }) => ({ name: e?.split("/").at(-1).replaceAll("-", "‑").padEnd(15) }))])?.map((e) => e.name).join("");
	}
	apply(t, [n]) {
		return L4(n instanceof G4), new e(String(n.value));
	}
}, u3 = class extends R4 {
	async inspect() {
		return console.log(c3), "mike-austin.s3.amazonaws";
	}
}, d3 = (e) => {
	let t = (0, G.c)(37), n, r, i, a, o, s, c, f, p, m;
	if (t[0] !== e) {
		let { label: l, value: u, lines: d, border: h, flush: g, icon: _, placeholder: v, changeOnEnter: y, innerStyle: b, onValueChange: x, ...S } = e;
		s = l, n = u, m = h, i = g, a = _, f = v, r = y, o = b, c = x, p = S, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c, t[8] = f, t[9] = p, t[10] = m;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7], f = t[8], p = t[9], m = t[10];
	let h = m === void 0 || m, [g, _] = d(n), v = u(null), y;
	t[11] !== r || t[12] !== c || t[13] !== g ? (y = (e) => {
		let t = e.currentTarget;
		r && e.key === "Enter" && g && (e.preventDefault(), c?.(g), t.value = "");
	}, t[11] = r, t[12] = c, t[13] = g, t[14] = y) : y = t[14];
	let b = y, x;
	t[15] === Symbol.for("react.memo_cache_sentinel") ? (x = (e) => {
		_(e.currentTarget.value);
	}, t[15] = x) : x = t[15];
	let S = x, C;
	t[16] === Symbol.for("react.memo_cache_sentinel") ? (C = () => {
		v.current && (v.current.style.height = "", v.current.style.height = `${v.current.scrollHeight}px`);
	}, t[16] = C) : C = t[16], l(C);
	let w = i && s3.flush, T;
	t[17] === w ? T = t[18] : (T = [s3.Input, w].filter(g3), t[17] = w, t[18] = T);
	let E = T.join(" "), D;
	t[19] === a ? D = t[20] : (D = a && /* @__PURE__ */ (0, K.jsx)(Qe, {
		icon: a,
		size: 20
	}), t[19] = a, t[20] = D);
	let O;
	t[21] === o ? O = t[22] : (O = {
		background: "transparent",
		...o
	}, t[21] = o, t[22] = O);
	let k;
	t[23] !== b || t[24] !== f || t[25] !== O || t[26] !== g ? (k = /* @__PURE__ */ (0, K.jsx)("textarea", {
		ref: v,
		value: g,
		name: "textarea",
		placeholder: f,
		style: O,
		onKeyDown: b,
		onChange: S
	}), t[23] = b, t[24] = f, t[25] = O, t[26] = g, t[27] = k) : k = t[27];
	let A;
	t[28] !== h || t[29] !== E || t[30] !== p || t[31] !== D || t[32] !== k ? (A = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: h,
		align: "middle left",
		padding: "4px 8px",
		spacing: "4px",
		className: E,
		...p,
		children: [D, k]
	}), t[28] = h, t[29] = E, t[30] = p, t[31] = D, t[32] = k, t[33] = A) : A = t[33];
	let j;
	return t[34] !== s || t[35] !== A ? (j = /* @__PURE__ */ (0, K.jsx)(Ct, {
		flex: !0,
		label: s,
		children: A
	}), t[34] = s, t[35] = A, t[36] = j) : j = t[36], j;
}, f3 = {
	...a3,
	clock: { async inspect() {
		return /* @__PURE__ */ (0, K.jsx)(I4, { style: {
			width: 300,
			height: 300
		} });
	} },
	ls: new l3(),
	pwd: new u3()
}, p3 = (e) => {
	f3 = {
		...f3,
		...e
	};
}, m3 = (e) => {
	let t = (0, G.c)(5), n;
	t[0] === e ? n = t[1] : ({...n} = e, t[0] = e, t[1] = n);
	let r;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
		fontFamily: "JetBrains Mono",
		whiteSpace: "pre-wrap"
	}, t[2] = r) : r = t[2];
	let i;
	return t[3] === n ? i = t[4] : (i = /* @__PURE__ */ (0, K.jsx)(J, {
		innerStyle: r,
		...n
	}), t[3] = n, t[4] = i), i;
}, h3 = () => {
	let e = (0, G.c)(7);
	d("");
	let n;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = [/* @__PURE__ */ (0, K.jsx)(m3, {
		select: !0,
		padding: "4px 0px",
		children: "Kopi shell – a simple, immutable, async programming langauge."
	}, -1)], e[0] = n) : n = e[0];
	let [r, i] = d(n), a;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = (e) => {
		let n = o3(e);
		for (let r of n.statements) i((n) => [...n, /* @__PURE__ */ (0, K.jsxs)(t.Fragment, { children: [/* @__PURE__ */ (0, K.jsxs)(q, {
			horizontal: !0,
			padding: "0px 0px",
			align: "middle left",
			children: [/* @__PURE__ */ (0, K.jsx)(Qe, {
				icon: T,
				size: 20,
				style: {
					marginLeft: -6,
					marginBottom: -1
				}
			}), /* @__PURE__ */ (0, K.jsx)(m3, {
				select: !0,
				padding: "4px 0px",
				children: e
			})]
		}), /* @__PURE__ */ (0, K.jsx)(t.Suspense, {
			fallback: /* @__PURE__ */ (0, K.jsx)(Qe, {
				icon: U,
				size: 14,
				className: s3.spin,
				style: {
					padding: "3px 0",
					marginLeft: -2
				}
			}),
			children: (async (e) => (e = await (await r.evaluate(f3, p3)).inspect(), typeof e == "string" ? /* @__PURE__ */ (0, K.jsx)(m3, {
				select: !0,
				padding: "4px 0px",
				children: e
			}) : e))()
		})] }, n.length)]);
	}, e[1] = a) : a = e[1];
	let o = a, s;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = { overflowY: "auto" }, e[2] = s) : s = e[2];
	let c;
	e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = { paddingBottom: 0 }, e[3] = c) : c = e[3];
	let l;
	e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = /* @__PURE__ */ (0, K.jsx)(d3, {
		border: "none",
		changeOnEnter: !0,
		icon: _3,
		padding: "4px 0px",
		style: { marginTop: -4 },
		innerStyle: { fontFamily: "JetBrains Mono" },
		onValueChange: o
	}), e[4] = l) : l = e[4];
	let u;
	return e[5] === r ? u = e[6] : (u = /* @__PURE__ */ (0, K.jsx)(q, {
		style: s,
		children: /* @__PURE__ */ (0, K.jsxs)(q, {
			padding: "8px",
			style: c,
			children: [r, l]
		})
	}), e[5] = r, e[6] = u), u;
};
function g3(e) {
	return e;
}
function _3(e) {
	return /* @__PURE__ */ (0, K.jsx)(T, {
		...e,
		style: { margin: "0 -4px 0 -6px" }
	});
}
// src/components/desktop/clients/styleguide/Styleguide.tsx
var v3 = St.Field.withComponent(vt), y3 = St.Field.withComponent(gt);
function b3() {
	let e = (0, G.c)(28), t;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {
		itemType: "TO_DO",
		sendSpam: !0
	}, e[0] = t) : t = e[0];
	let [n, r] = d(t), i;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = (e, t) => r((n) => ({
		...n,
		[e]: t
	})), e[1] = i) : i = e[1];
	let a = i, o;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
		label: "Any",
		value: void 0
	}, e[2] = o) : o = e[2];
	let s;
	e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = [o, {
		label: "",
		value: "",
		options: [
			{
				icon: h,
				label: "Story",
				value: "STORY"
			},
			{
				icon: ue,
				label: "Chore",
				value: "BACKLOG"
			},
			{
				icon: v,
				label: "Defect",
				value: "TO_DO"
			},
			{
				icon: D,
				label: "Spike",
				value: "IN_PROGRESS"
			},
			{
				icon: V,
				label: "Epic",
				value: "IN_REVIEW"
			}
		]
	}], e[3] = s) : s = e[3];
	let c = s, l;
	e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = {
		label: "Any",
		value: void 0
	}, e[4] = l) : l = e[4];
	let u;
	e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = [l, {
		label: "",
		value: "",
		options: [
			{
				icon: de,
				label: "Conceptual",
				value: "CONCEPT"
			},
			{
				icon: de,
				label: "Backlog",
				value: "BACKLOG"
			},
			{
				icon: de,
				label: "To Do",
				value: "TO_DO"
			},
			{
				icon: de,
				label: "In Progress",
				value: "IN_PROGRESS"
			},
			{
				icon: de,
				label: "In Review",
				value: "IN_REVIEW"
			},
			{
				icon: de,
				label: "Done",
				value: "DONE"
			}
		]
	}], e[5] = u) : u = e[5];
	let f = u, _;
	e[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
		borderBottomLeftRadius: 4,
		borderBottomRightRadius: 4
	}, e[6] = _) : _ = e[6];
	let y;
	e[7] === Symbol.for("react.memo_cache_sentinel") ? (y = /* @__PURE__ */ (0, K.jsx)(J, {
		fontSize: "32px",
		children: "Page Heading"
	}), e[7] = y) : y = e[7];
	let b, x;
	e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "16px",
		align: "middle justify",
		children: [y, /* @__PURE__ */ (0, K.jsx)(rt, {
			style: { minHeight: 32 },
			children: "Action Button"
		})]
	}), x = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[8] = b, e[9] = x) : (b = e[8], x = e[9]);
	let S, C;
	e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = /* @__PURE__ */ (0, K.jsxs)(q, { children: [
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		}),
		/* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "32px",
			children: "32px"
		}),
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		}),
		/* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "24px",
			children: "24px"
		}),
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		}),
		/* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "18px",
			children: "18px"
		}),
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		}),
		/* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "14px",
			children: "14px"
		}),
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		}),
		/* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "12px",
			children: "12px"
		}),
		/* @__PURE__ */ (0, K.jsx)(q, {
			padding: "4px",
			fillColor: "divider"
		})
	] }), C = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[10] = S, e[11] = C) : (S = e[10], C = e[11]);
	let E;
	e[12] === Symbol.for("react.memo_cache_sentinel") ? (E = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "8px",
		children: [
			/* @__PURE__ */ (0, K.jsx)(rt, {
				hover: !0,
				children: "Hover"
			}),
			/* @__PURE__ */ (0, K.jsx)(rt, { children: "Default" }),
			/* @__PURE__ */ (0, K.jsx)(rt, {
				solid: !0,
				children: "Solid"
			}),
			/* @__PURE__ */ (0, K.jsx)(rt, {
				primary: !0,
				children: "Primary"
			}),
			/* @__PURE__ */ (0, K.jsx)(rt, {
				solid: !0,
				primary: !0,
				children: "Primary Solid"
			})
		]
	}), e[12] = E) : E = e[12];
	let O, A;
	e[13] === Symbol.for("react.memo_cache_sentinel") ? (O = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "16px",
		children: [
			S,
			C,
			/* @__PURE__ */ (0, K.jsxs)(q, {
				flex: !0,
				spacing: "8px",
				align: "middle center",
				children: [E, /* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					spacing: "8px",
					children: [
						/* @__PURE__ */ (0, K.jsx)(rt, {
							round: !0,
							solid: !0,
							icon: B,
							children: "Left Icon"
						}),
						/* @__PURE__ */ (0, K.jsx)(rt, {
							round: !0,
							solid: !0,
							icon: B
						}),
						/* @__PURE__ */ (0, K.jsx)(rt, {
							round: !0,
							solid: !0,
							rightIcon: w,
							children: "Right Icon"
						})
					]
				})]
			})
		]
	}), A = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[13] = O, e[14] = A) : (O = e[13], A = e[14]);
	let j;
	e[15] === Symbol.for("react.memo_cache_sentinel") ? (j = /* @__PURE__ */ (0, K.jsx)(J, {
		as: "a",
		href: "/",
		textColor: "primary",
		style: { textDecoration: "none" },
		children: "Content"
	}), e[15] = j) : j = e[15];
	let M, N;
	e[16] === Symbol.for("react.memo_cache_sentinel") ? (M = /* @__PURE__ */ (0, K.jsxs)(J, { children: [
		"Click",
		" ",
		/* @__PURE__ */ (0, K.jsx)(J, {
			as: "a",
			href: "/",
			textColor: "primary",
			children: "here"
		}),
		"!"
	] }), N = /* @__PURE__ */ (0, K.jsx)(Qe, {
		icon: B,
		color: "primary"
	}), e[16] = M, e[17] = N) : (M = e[16], N = e[17]);
	let P, F;
	e[18] === Symbol.for("react.memo_cache_sentinel") ? (P = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "8px",
		align: "middle justify",
		children: [/* @__PURE__ */ (0, K.jsxs)(q, {
			spacing: "8px",
			children: [/* @__PURE__ */ (0, K.jsx)(J, { children: "Title" }), /* @__PURE__ */ (0, K.jsx)(J, {
				light: !0,
				fontSize: "12px",
				children: "Subtitle"
			})]
		}), /* @__PURE__ */ (0, K.jsx)(rt, { children: "Button" })]
	}), F = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[18] = P, e[19] = F) : (P = e[18], F = e[19]);
	let I;
	e[20] === Symbol.for("react.memo_cache_sentinel") ? (I = /* @__PURE__ */ (0, K.jsx)(pt, {
		isVisible: !0,
		content: /* @__PURE__ */ (0, K.jsx)(q, {
			padding: "8px 0px",
			children: /* @__PURE__ */ (0, K.jsx)(rt, {
				hover: !0,
				children: "Hello"
			})
		}),
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			solid: !0,
			rightIcon: w,
			children: "Popover"
		})
	}), e[20] = I) : I = e[20];
	let L, R;
	e[21] === Symbol.for("react.memo_cache_sentinel") ? (L = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		icon: k,
		title: "Clone Item"
	}), R = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		icon: g,
		title: "Bookmark Item"
	}), e[21] = L, e[22] = R) : (L = e[21], R = e[22]);
	let ee;
	e[23] === Symbol.for("react.memo_cache_sentinel") ? (ee = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "8px",
		children: [
			I,
			/* @__PURE__ */ (0, K.jsx)(Y, {
				items: [
					L,
					R,
					/* @__PURE__ */ (0, K.jsx)(Y, {
						noPortal: !0,
						anchor: "top right",
						items: [/* @__PURE__ */ (0, K.jsx)(Y.Item, {
							icon: p,
							title: "Blocked By"
						})],
						children: /* @__PURE__ */ (0, K.jsx)(Y.Item, {
							icon: m,
							title: "Related To",
							rightIcon: T
						})
					}),
					/* @__PURE__ */ (0, K.jsx)(Y.Divider, {}),
					/* @__PURE__ */ (0, K.jsx)(Y.Group, { label: "Group" }),
					/* @__PURE__ */ (0, K.jsx)(Y.Item, {
						icon: he,
						title: "Delete Item"
					})
				],
				children: /* @__PURE__ */ (0, K.jsx)(rt, {
					solid: !0,
					rightIcon: w,
					children: "Menu"
				})
			}),
			/* @__PURE__ */ (0, K.jsx)(d3, {
				cornerRadius: "2px",
				value: "Hello"
			})
		]
	}), e[23] = ee) : ee = e[23];
	let z;
	e[24] === Symbol.for("react.memo_cache_sentinel") ? (z = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "16px",
		children: [/* @__PURE__ */ (0, K.jsx)(v3, {
			label: "Status",
			name: "status",
			options: c
		}), /* @__PURE__ */ (0, K.jsx)(v3, {
			label: "Status",
			name: "status",
			options: f
		})]
	}), e[24] = z) : z = e[24];
	let H;
	e[25] === Symbol.for("react.memo_cache_sentinel") ? (H = /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "8px",
		children: [/* @__PURE__ */ (0, K.jsx)(St.Field, {
			name: "sendSpam",
			children: /* @__PURE__ */ (0, K.jsx)(gt, { label: "Yes, send me spam" })
		}), /* @__PURE__ */ (0, K.jsx)(y3, {
			label: "Yes, send me spam",
			name: "sendSpam"
		})]
	}), e[25] = H) : H = e[25];
	let U;
	return e[26] === n ? U = e[27] : (U = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		fillColor: "content",
		padding: "16px",
		spacing: "16px",
		style: _,
		children: [
			b,
			x,
			O,
			A,
			j,
			M,
			N,
			P,
			F,
			ee,
			/* @__PURE__ */ (0, K.jsx)(q, { children: /* @__PURE__ */ (0, K.jsxs)(St, {
				fields: n,
				spacing: "16px",
				onFieldChange: a,
				children: [z, H]
			}) })
		]
	}), e[26] = n, e[27] = U), U;
}
// src/components/desktop/clients/explorer/Explorer.tsx
var x3 = new N4({
	region: "us-east-1",
	credentials: {
		accessKeyId: "AKIATDBOG2D7WLWY5KE7",
		secretAccessKey: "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"
	}
});
function S3(e) {
	let t = (0, G.c)(22), { name: n, path: r, level: i, children: a, selectedPath: o, onSelect: s } = e, c = i === void 0 ? 0 : i, l;
	t[0] !== s || t[1] !== r ? (l = () => {
		s?.(r);
	}, t[0] = s, t[1] = r, t[2] = l) : l = t[2];
	let u = l, d = r === o, f = c * 8 + 16, p;
	t[3] === f ? p = t[4] : (p = { paddingLeft: f }, t[3] = f, t[4] = p);
	let m;
	t[5] !== n || t[6] !== d || t[7] !== p ? (m = /* @__PURE__ */ (0, K.jsx)(Y.Item, {
		hover: !0,
		icon: F,
		title: n,
		selected: d,
		style: p
	}), t[5] = n, t[6] = d, t[7] = p, t[8] = m) : m = t[8];
	let h;
	t[9] !== u || t[10] !== m ? (h = /* @__PURE__ */ (0, K.jsx)(q, {
		spacing: "4px",
		onClick: u,
		children: m
	}), t[9] = u, t[10] = m, t[11] = h) : h = t[11];
	let g;
	t[12] !== a || t[13] !== c || t[14] !== s || t[15] !== o ? (g = a?.filter(C3).map((e) => /* @__PURE__ */ (0, K.jsx)(S3, {
		level: c + 1,
		name: e.name,
		path: e.path,
		children: e.children,
		selectedPath: o,
		onSelect: s
	}, e.path)), t[12] = a, t[13] = c, t[14] = s, t[15] = o, t[16] = g) : g = t[16];
	let _;
	t[17] === g ? _ = t[18] : (_ = /* @__PURE__ */ (0, K.jsx)(q, { children: g }), t[17] = g, t[18] = _);
	let v;
	return t[19] !== h || t[20] !== _ ? (v = /* @__PURE__ */ (0, K.jsxs)(q, { children: [h, _] }), t[19] = h, t[20] = _, t[21] = v) : v = t[21], v;
}
function C3(e) {
	return e.type === "folder";
}
function w3(e) {
	let t = (0, G.c)(17), { detailsView: n, type: r, name: i, size: a } = e;
	if (n) {
		let e = r === "folder" ? F : M, n;
		t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = { textAlign: "left" }, t[0] = n) : n = t[0];
		let o;
		t[1] === i ? o = t[2] : (o = /* @__PURE__ */ (0, K.jsx)(J, {
			style: n,
			children: i
		}), t[1] = i, t[2] = o);
		let s;
		t[3] === Symbol.for("react.memo_cache_sentinel") ? (s = { textAlign: "left" }, t[3] = s) : s = t[3];
		let c;
		t[4] === a ? c = t[5] : (c = a.toLocaleString(), t[4] = a, t[5] = c);
		let l;
		t[6] === c ? l = t[7] : (l = /* @__PURE__ */ (0, K.jsxs)(J, {
			light: !0,
			fontSize: "12px",
			style: s,
			children: [c, " Bytes"]
		}), t[6] = c, t[7] = l);
		let u;
		t[8] !== o || t[9] !== l ? (u = /* @__PURE__ */ (0, K.jsxs)(q, {
			spacing: "8px",
			children: [o, l]
		}), t[8] = o, t[9] = l, t[10] = u) : u = t[10];
		let d;
		return t[11] !== e || t[12] !== u ? (d = /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			icon: e,
			padding: "8px 12px",
			align: "top left",
			children: u
		}), t[11] = e, t[12] = u, t[13] = d) : d = t[13], d;
	}
	let o = r === "folder" ? F : M, s;
	return t[14] !== i || t[15] !== o ? (s = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: o,
		padding: "8px 12px",
		align: "top left",
		children: i
	}), t[14] = i, t[15] = o, t[16] = s) : s = t[16], s;
}
function T3(e) {
	let t = (0, G.c)(5), { items: n } = e, r;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
		alignItems: "flex-start",
		gridAutoRows: "min-content"
	}, t[0] = r) : r = t[0];
	let i;
	t[1] === n ? i = t[2] : (i = n && n.map(E3), t[1] = n, t[2] = i);
	let a;
	return t[3] === i ? a = t[4] : (a = /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "8px",
		style: r,
		children: i
	}), t[3] = i, t[4] = a), a;
}
function E3(e) {
	let { type: t, name: n, path: r, size: i } = e;
	return /* @__PURE__ */ (0, K.jsx)(w3, {
		type: t,
		name: n,
		path: n,
		size: i
	}, r);
}
function D3(e) {
	let t = (0, G.c)(5), { items: n } = e, r;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
		display: "grid",
		gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
		alignItems: "flex-start",
		gridAutoRows: "min-content"
	}, t[0] = r) : r = t[0];
	let i;
	t[1] === n ? i = t[2] : (i = n && n.map(O3), t[1] = n, t[2] = i);
	let a;
	return t[3] === i ? a = t[4] : (a = /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "8px",
		style: r,
		children: i
	}), t[3] = i, t[4] = a), a;
}
function O3(e) {
	let { type: t, name: n, path: r, size: i } = e;
	return /* @__PURE__ */ (0, K.jsx)(w3, {
		detailsView: !0,
		type: t,
		name: n,
		path: n,
		size: i
	}, r);
}
function k3(e) {
	let t = (0, G.c)(7), { items: n } = e, r;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = { paddingBottom: 8 }, t[0] = r) : r = t[0];
	let i;
	t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = /* @__PURE__ */ (0, K.jsx)(J, {
		fontWeight: "600",
		style: { width: 232 },
		children: "Name"
	}), t[1] = i) : i = t[1];
	let a;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "16px",
		border: "bottom",
		style: r,
		children: [i, /* @__PURE__ */ (0, K.jsx)(J, {
			fontWeight: "600",
			style: { width: 200 },
			children: "Size"
		})]
	}), t[2] = a) : a = t[2];
	let o;
	t[3] === n ? o = t[4] : (o = n?.map(A3), t[3] = n, t[4] = o);
	let s;
	return t[5] === o ? s = t[6] : (s = /* @__PURE__ */ (0, K.jsxs)(q, { children: [a, /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "8px 0px",
		children: o
	})] }), t[5] = o, t[6] = s), s;
}
function A3(e) {
	let { name: t, path: n, size: r } = e;
	return /* @__PURE__ */ (0, K.jsxs)(Y.Item, {
		icon: F,
		children: [/* @__PURE__ */ (0, K.jsx)(J, {
			style: {
				width: 200,
				textAlign: "left"
			},
			children: t
		}), /* @__PURE__ */ (0, K.jsxs)(J, {
			style: {
				width: 200,
				textAlign: "left"
			},
			children: [r.toLocaleString(), " bytes"]
		})]
	}, n);
}
var j3 = {
	Icon: T3,
	List: T3,
	Details: D3,
	Table: k3
};
function M3() {
	let e = (0, G.c)(49), [t, n] = d(), [r, i] = d(), [a, o] = d(""), [s, c] = d("List"), u;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = (e) => {
		o(e);
	}, e[0] = u) : u = e[0];
	let f = u, p, m;
	e[1] === a ? (p = e[2], m = e[3]) : (p = () => {
		(async () => {
			let e = new P4({
				Bucket: "mike-austin",
				Delimiter: "/",
				Prefix: a
			}), t = await x3.send(e), r = [...t.CommonPrefixes?.map(P3) ?? [], ...t.Contents?.filter((e) => e.Key !== a)?.map(N3) ?? []];
			i(r);
			let o = (e, t, n) => e?.map((e) => ({
				...e,
				children: e.path === t && e.children === void 0 ? n : o(e.children, t, n)
			}));
			n((e) => a === "" && e === void 0 ? r : o(e, a, r));
		})();
	}, m = [a], e[1] = a, e[2] = p, e[3] = m), l(p, m);
	let h = j3[s], g;
	e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		align: "left",
		fillColor: "panel",
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			icon: B,
			style: {
				minWidth: 32,
				minHeight: 32
			}
		})
	}), e[4] = g) : g = e[4];
	let _ = s === "Icon", v, y;
	e[5] === Symbol.for("react.memo_cache_sentinel") ? (v = () => c("Icon"), y = {
		minWidth: 32,
		minHeight: 32
	}, e[5] = v, e[6] = y) : (v = e[5], y = e[6]);
	let b;
	e[7] === _ ? b = e[8] : (b = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: de,
		solid: _,
		onClick: v,
		style: y
	}), e[7] = _, e[8] = b);
	let x = s === "List", S, C;
	e[9] === Symbol.for("react.memo_cache_sentinel") ? (C = () => c("List"), S = {
		minWidth: 32,
		minHeight: 32
	}, e[9] = S, e[10] = C) : (S = e[9], C = e[10]);
	let w;
	e[11] === x ? w = e[12] : (w = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: me,
		solid: x,
		onClick: C,
		style: S
	}), e[11] = x, e[12] = w);
	let T = s === "Details", E, D;
	e[13] === Symbol.for("react.memo_cache_sentinel") ? (E = () => c("Details"), D = {
		minWidth: 32,
		minHeight: 32
	}, e[13] = E, e[14] = D) : (E = e[13], D = e[14]);
	let O;
	e[15] === T ? O = e[16] : (O = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: H,
		solid: T,
		onClick: E,
		style: D
	}), e[15] = T, e[16] = O);
	let k = s === "Table", A, j;
	e[17] === Symbol.for("react.memo_cache_sentinel") ? (A = () => c("Table"), j = {
		minWidth: 32,
		minHeight: 32
	}, e[17] = A, e[18] = j) : (A = e[17], j = e[18]);
	let M;
	e[19] === k ? M = e[20] : (M = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: fe,
		solid: k,
		onClick: A,
		style: j
	}), e[19] = k, e[20] = M);
	let N;
	e[21] !== w || e[22] !== O || e[23] !== M || e[24] !== b ? (N = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		fillColor: "panel",
		children: [
			b,
			w,
			O,
			M
		]
	}), e[21] = w, e[22] = O, e[23] = M, e[24] = b, e[25] = N) : N = e[25];
	let P;
	e[26] === Symbol.for("react.memo_cache_sentinel") ? (P = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		align: "right",
		fillColor: "panel",
		children: /* @__PURE__ */ (0, K.jsx)(rt, {
			hover: !0,
			icon: B,
			style: {
				minWidth: 32,
				minHeight: 32
			}
		})
	}), e[26] = P) : P = e[26];
	let F;
	e[27] === N ? F = e[28] : (F = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: "bottom",
		padding: "8px",
		spacing: "16px",
		fillColor: "panel",
		children: [
			g,
			N,
			P
		]
	}), e[27] = N, e[28] = F);
	let I;
	e[29] === Symbol.for("react.memo_cache_sentinel") ? (I = { width: 160 }, e[29] = I) : I = e[29];
	let L;
	e[30] !== t || e[31] !== a ? (L = t && /* @__PURE__ */ (0, K.jsx)(S3, {
		name: "/",
		path: "",
		children: t,
		selectedPath: a,
		onSelect: f
	}), e[30] = t, e[31] = a, e[32] = L) : L = e[32];
	let R;
	e[33] === L ? R = e[34] : (R = /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "8px 0px",
		style: I,
		children: L
	}), e[33] = L, e[34] = R);
	let ee;
	e[35] === Symbol.for("react.memo_cache_sentinel") ? (ee = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[35] = ee) : ee = e[35];
	let z;
	e[36] !== h || e[37] !== r ? (z = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		children: /* @__PURE__ */ (0, K.jsx)(h, { items: r })
	}), e[36] = h, e[37] = r, e[38] = z) : z = e[38];
	let V;
	e[39] !== R || e[40] !== z ? (V = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		horizontal: !0,
		children: [
			R,
			ee,
			z
		]
	}), e[39] = R, e[40] = z, e[41] = V) : V = e[41];
	let U;
	e[42] === Symbol.for("react.memo_cache_sentinel") ? (U = { marginBottom: -6 }, e[42] = U) : U = e[42];
	let te;
	e[43] === a ? te = e[44] : (te = /* @__PURE__ */ (0, K.jsx)(q, {
		border: "top",
		padding: "8px",
		fillColor: "panel",
		children: /* @__PURE__ */ (0, K.jsxs)(J, {
			light: !0,
			fontSize: "12px",
			innerStyle: U,
			children: ["mike-austin.s3.amazonaws.com/", a]
		})
	}), e[43] = a, e[44] = te);
	let W;
	return e[45] !== F || e[46] !== V || e[47] !== te ? (W = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [
			F,
			V,
			te
		]
	}), e[45] = F, e[46] = V, e[47] = te, e[48] = W) : W = e[48], W;
}
function N3(e) {
	let { Key: t, Size: n } = e;
	return {
		type: "file",
		name: t?.split("/").at(-1),
		path: t,
		size: n,
		children: void 0
	};
}
function P3(e) {
	let { Prefix: t } = e;
	return {
		type: "folder",
		name: t?.split("/").at(-2),
		path: t,
		size: 0,
		children: void 0
	};
}
// src/components/desktop/clients/browser/Browser.tsx
function F3(e) {
	let t = (0, G.c)(26), { args: n } = e, [r, i] = d(n?.url ?? "https://gemtask.github.io"), [a, o] = d(!1), s;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = (e) => {
		e.key === "Enter" && (e.preventDefault(), i(e.target.value));
	}, t[0] = s) : s = t[0];
	let c = s, l;
	t[1] === a ? l = t[2] : (l = a && /* @__PURE__ */ (0, K.jsxs)(q, {
		border: "right",
		style: { width: 256 },
		children: [/* @__PURE__ */ (0, K.jsxs)(q, {
			horizontal: !0,
			padding: "8px",
			border: "bottom",
			align: "middle justify",
			fillColor: "panel",
			children: [
				/* @__PURE__ */ (0, K.jsx)(rt, {
					hover: !0,
					icon: te,
					style: {
						minHeight: 32,
						padding: "8px 10px"
					}
				}),
				/* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					fillColor: "panel",
					children: [
						/* @__PURE__ */ (0, K.jsx)(rt, {
							hover: !0,
							icon: x,
							style: {
								minHeight: 32,
								padding: "8px 10px"
							}
						}),
						/* @__PURE__ */ (0, K.jsx)(rt, {
							solid: !0,
							icon: g,
							style: {
								minHeight: 32,
								padding: "8px 10px"
							}
						}),
						/* @__PURE__ */ (0, K.jsx)(rt, {
							hover: !0,
							icon: z,
							style: {
								minHeight: 32,
								padding: "8px 10px"
							}
						})
					]
				}),
				/* @__PURE__ */ (0, K.jsx)(rt, {
					hover: !0,
					icon: ce,
					style: {
						minHeight: 32,
						padding: "8px 10px"
					}
				})
			]
		}), /* @__PURE__ */ (0, K.jsx)(q, {
			padding: "8px 0px",
			children: /* @__PURE__ */ (0, K.jsx)(Y.Item, {
				icon: g,
				title: "GEMTASK – Agile, Simplified"
			})
		})]
	}), t[1] = a, t[2] = l);
	let u;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = { paddingRight: 16 }, t[3] = u) : u = t[3];
	let f = a ? ie : ae, p, m;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
		minHeight: 32,
		padding: "8px 10px"
	}, m = () => o(I3), t[4] = p, t[5] = m) : (p = t[4], m = t[5]);
	let h;
	t[6] !== a || t[7] !== f ? (h = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		solid: a,
		icon: f,
		style: p,
		onClick: m
	}), t[6] = a, t[7] = f, t[8] = h) : h = t[8];
	let _;
	t[9] === Symbol.for("react.memo_cache_sentinel") ? (_ = /* @__PURE__ */ (0, K.jsx)(rt, {
		hover: !0,
		icon: B,
		style: {
			minHeight: 32,
			padding: "8px 10px"
		}
	}), t[9] = _) : _ = t[9];
	let v;
	t[10] === h ? v = t[11] : (v = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		children: [h, _]
	}), t[10] = h, t[11] = v);
	let y;
	t[12] === Symbol.for("react.memo_cache_sentinel") ? (y = { minHeight: 32 }, t[12] = y) : y = t[12];
	let b;
	t[13] === r ? b = t[14] : (b = /* @__PURE__ */ (0, K.jsx)(d3, {
		flex: !0,
		border: !0,
		value: r,
		fillColor: "content",
		cornerRadius: "2px",
		style: y,
		onKeyDown: c
	}), t[13] = r, t[14] = b);
	let S;
	t[15] !== b || t[16] !== v ? (S = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: "bottom",
		padding: "8px",
		spacing: "8px",
		align: "middle left",
		fillColor: "panel",
		style: u,
		children: [v, b]
	}), t[15] = b, t[16] = v, t[17] = S) : S = t[17];
	let C;
	t[18] === r ? C = t[19] : (C = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		as: "iframe",
		src: r
	}), t[18] = r, t[19] = C);
	let w;
	t[20] !== S || t[21] !== C ? (w = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [S, C]
	}), t[20] = S, t[21] = C, t[22] = w) : w = t[22];
	let T;
	return t[23] !== w || t[24] !== l ? (T = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		horizontal: !0,
		children: [l, w]
	}), t[23] = w, t[24] = l, t[25] = T) : T = t[25], T;
}
function I3(e) {
	return !e;
}
// src/components/desktop/clients/calendar/Calendar.tsx
var L3 = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
], R3 = () => {
	let [e, t] = d(/* @__PURE__ */ new Date()), n = new Date(e.getFullYear(), e.getMonth(), 1).getDay(), r = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
	return /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [/* @__PURE__ */ (0, K.jsxs)(q, {
			fillColor: "panel",
			border: "bottom",
			children: [/* @__PURE__ */ (0, K.jsx)(q, {
				horizontal: !0,
				padding: "16px",
				fillColor: "panel",
				style: { paddingBottom: 8 },
				children: /* @__PURE__ */ (0, K.jsxs)(J, {
					fontSize: "24px",
					children: [
						/* @__PURE__ */ (0, K.jsx)(J, {
							fontWeight: "700",
							children: e.toLocaleDateString(void 0, { month: "long" })
						}),
						" ",
						/* @__PURE__ */ (0, K.jsx)(J, { children: e.toLocaleDateString(void 0, { year: "numeric" }) })
					]
				})
			}), /* @__PURE__ */ (0, K.jsx)(q, {
				horizontal: !0,
				padding: "8px",
				children: Array.from({ length: 7 }, (e, t) => /* @__PURE__ */ (0, K.jsx)(J, {
					flex: !0,
					light: !0,
					fontSize: "12px",
					fontWeight: "600",
					style: {
						textAlign: "right",
						paddingRight: 7
					},
					children: L3[t]?.toUpperCase()
				}, t))
			})]
		}), /* @__PURE__ */ (0, K.jsxs)(q, {
			flex: !0,
			padding: "8px",
			style: {
				display: "grid",
				gridTemplateColumns: "repeat(7, 1fr)"
			},
			children: [Array.from({ length: n }, (e, t) => /* @__PURE__ */ (0, K.jsx)(q, {}, -t)), Array.from({ length: r }, (t, n, r = n + 1 === e.getDate()) => /* @__PURE__ */ (0, K.jsx)(q, {
				cornerRadius: "2px",
				padding: "8px",
				fillColor: r && "primary",
				children: /* @__PURE__ */ (0, K.jsx)(J, {
					style: { textAlign: "right" },
					textColor: r && "white",
					fontWeight: r && "700",
					children: n + 1
				})
			}, n + 1))]
		})]
	});
};
// src/components/desktop/clients/markdown/Markdown.tsx
function z3() {
	let e = (0, G.c)(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		style: { minHeight: 0 },
		children: /* @__PURE__ */ (0, K.jsx)(Rc, {})
	}), e[0] = t) : t = e[0], t;
}
// src/components/desktop/clients/eyes/Eyes.tsx
var B3 = (e) => {
	let t = (0, G.c)(29), n;
	t[0] === e ? n = t[1] : ({...n} = e, t[0] = e, t[1] = n);
	let r = u(null), [i, a] = d(0), [o, c] = d(0), [l, f] = d(0), [p, m] = d(0), h;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = (e) => {
		if (r.current) {
			let t = r.current.getBoundingClientRect(), n = Math.atan2(e.clientY - t.top - t.height * .5, e.clientX - t.left - t.width * .25), i = Math.sqrt((e.clientX - t.left - t.width * .25) ** 2 + (e.clientY - t.top - t.height * .5) ** 2) / 2.5;
			a(n - Math.PI / 2), c(i);
			let o = Math.atan2(e.clientY - t.top - t.height * .5, e.clientX - t.left - t.width * .75), s = Math.sqrt((e.clientX - t.left - t.width * .75) ** 2 + (e.clientY - t.top - t.height * .5) ** 2) / 2.5;
			f(o - Math.PI / 2), m(s);
		}
	}, t[2] = h) : h = t[2];
	let g = h, _, v;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => (document.addEventListener("pointermove", g), () => {
		document.removeEventListener("pointermove", g);
	}), v = [], t[3] = _, t[4] = v) : (_ = t[3], v = t[4]), s(_, v);
	let y;
	t[5] === i ? y = t[6] : (y = Math.sin(i), t[5] = i, t[6] = y);
	let b = -y * Math.min(o, 10), x = Math.cos(i) * Math.min(o, 10), S;
	t[7] !== b || t[8] !== x ? (S = {
		x: b,
		y: x
	}, t[7] = b, t[8] = x, t[9] = S) : S = t[9];
	let C = S, w;
	t[10] === l ? w = t[11] : (w = Math.sin(l), t[10] = l, t[11] = w);
	let T = -w * Math.min(p, 10), E = Math.cos(l) * Math.min(p, 10), D;
	t[12] !== E || t[13] !== T ? (D = {
		x: T,
		y: E
	}, t[12] = E, t[13] = T, t[14] = D) : D = t[14];
	let O = D, k, A;
	t[15] === Symbol.for("react.memo_cache_sentinel") ? (k = /* @__PURE__ */ (0, K.jsx)("circle", {
		cx: 25,
		cy: 25,
		r: 20,
		fill: "transparent",
		stroke: "#343a40",
		strokeWidth: 2
	}), A = /* @__PURE__ */ (0, K.jsx)("circle", {
		cx: 75,
		cy: 25,
		r: 20,
		fill: "transparent",
		stroke: "#343a40",
		strokeWidth: 2
	}), t[15] = k, t[16] = A) : (k = t[15], A = t[16]);
	let j = C.x + 25, M = C.y + 25, N;
	t[17] !== j || t[18] !== M ? (N = /* @__PURE__ */ (0, K.jsx)("circle", {
		cx: j,
		cy: M,
		r: 5,
		fill: "#343a40"
	}), t[17] = j, t[18] = M, t[19] = N) : N = t[19];
	let P = O.x + 75, F = O.y + 25, I;
	t[20] !== P || t[21] !== F ? (I = /* @__PURE__ */ (0, K.jsx)("circle", {
		cx: P,
		cy: F,
		r: 5,
		fill: "#343a40"
	}), t[20] = P, t[21] = F, t[22] = I) : I = t[22];
	let L;
	t[23] !== N || t[24] !== I ? (L = /* @__PURE__ */ (0, K.jsxs)(q, {
		as: "svg",
		flex: !0,
		viewBox: "0 0 100 50",
		children: [
			k,
			A,
			N,
			I
		]
	}), t[23] = N, t[24] = I, t[25] = L) : L = t[25];
	let R;
	return t[26] !== n || t[27] !== L ? (R = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		as: "svg",
		ref: r,
		fillColor: "white",
		...n,
		children: L
	}), t[26] = n, t[27] = L, t[28] = R) : R = t[28], R;
};
// src/components/desktop/clients/gemtask/DetailsTab.tsx
function V3() {
	let e = (0, G.c)(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "16px",
		children: [
			/* @__PURE__ */ (0, K.jsx)(d3, {
				flush: !0,
				label: "Summary",
				border: "none",
				value: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness."
			}),
			/* @__PURE__ */ (0, K.jsx)(d3, {
				flush: !0,
				label: "Criteria",
				border: "none",
				value: "But I must explain to you"
			}),
			/* @__PURE__ */ (0, K.jsx)(d3, {
				flush: !0,
				label: "Out of Scope",
				border: "none",
				value: ""
			})
		]
	}), e[0] = t) : t = e[0], t;
}
// src/components/desktop/clients/gemtask/CommentsTab.tsx
function H3(e) {
	let t = (0, G.c)(11), n, r;
	t[0] === e ? (n = t[1], r = t[2]) : ({children: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r);
	let i = n ? 16 : 0, a;
	t[3] === i ? a = t[4] : (a = { paddingTop: i }, t[3] = i, t[4] = a);
	let o;
	t[5] === n ? o = t[6] : (o = n && /* @__PURE__ */ (0, K.jsx)(J, {
		light: !0,
		caps: !0,
		innerStyle: { fontSize: 11 },
		children: n
	}), t[5] = n, t[6] = o);
	let s;
	return t[7] !== r || t[8] !== a || t[9] !== o ? (s = /* @__PURE__ */ (0, K.jsx)(q, {
		sticky: !0,
		negativeBorder: !0,
		border: "top bottom",
		padding: "8px 16px",
		fillColor: "gutter",
		zIndex: 2,
		style: a,
		...r,
		children: o
	}), t[7] = r, t[8] = a, t[9] = o, t[10] = s) : s = t[10], s;
}
function U3() {
	let e = (0, G.c)(3), t, n;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = { paddingBottom: 0 }, n = /* @__PURE__ */ (0, K.jsx)(Tt, { imageOnly: !0 }), e[0] = t, e[1] = n) : (t = e[0], n = e[1]);
	let r;
	return e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "16px",
		spacing: "8px",
		style: t,
		children: [n, /* @__PURE__ */ (0, K.jsxs)(q, {
			padding: "8px 16px",
			spacing: "8px",
			fillColor: "icon",
			cornerRadius: "4px",
			children: [/* @__PURE__ */ (0, K.jsx)(J, { children: "Green" }), /* @__PURE__ */ (0, K.jsx)(J, {
				light: !0,
				fontSize: "12px",
				children: "Sarah Connor \xA0·\xA0 Wed, Nov 27, 2024"
			})]
		})]
	}), e[2] = r) : r = e[2], r;
}
function W3(e) {
	let t = (0, G.c)(8), { replies: n } = e, r;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "8px 16px",
		children: [/* @__PURE__ */ (0, K.jsx)(Tt, {
			flex: !0,
			name: "Sarah Connor",
			label: "Quality Assurance"
		}), /* @__PURE__ */ (0, K.jsx)(rt, {
			cornerRadius: "max",
			rightIcon: w,
			children: "Actions"
		})]
	}), t[0] = r) : r = t[0];
	let i;
	t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = /* @__PURE__ */ (0, K.jsx)(lt, { style: { marginLeft: 16 } }), t[1] = i) : i = t[1];
	let a;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "16px",
		spacing: "16px",
		style: { paddingBottom: 0 },
		children: /* @__PURE__ */ (0, K.jsx)(J, { children: "What color is the background?" })
	}), t[2] = a) : a = t[2];
	let o;
	t[3] === n ? o = t[4] : (o = n.map(G3), t[3] = n, t[4] = o);
	let s;
	t[5] === Symbol.for("react.memo_cache_sentinel") ? (s = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "8px 16px",
		align: "bottom left",
		children: [/* @__PURE__ */ (0, K.jsx)(d3, {
			flex: !0,
			border: "none",
			padding: "4px 0px",
			placeholder: "Reply to comment..."
		}), /* @__PURE__ */ (0, K.jsx)(rt, {
			solid: !0,
			primary: !0,
			cornerRadius: "max",
			children: "Add Reply"
		})]
	}), t[5] = s) : s = t[5];
	let c;
	return t[6] === o ? c = t[7] : (c = /* @__PURE__ */ (0, K.jsxs)(q, {
		border: "top bottom",
		fillColor: "content",
		children: [
			r,
			i,
			a,
			o,
			s
		]
	}), t[6] = o, t[7] = c), c;
}
function G3(e) {
	return /* @__PURE__ */ (0, K.jsx)(U3, {});
}
function K3() {
	let e = (0, G.c)(5), t;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = { overflowY: "auto" }, e[0] = t) : t = e[0];
	let n, r;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "8px 16px",
		border: "bottom",
		align: "bottom left",
		fillColor: "content",
		children: [/* @__PURE__ */ (0, K.jsx)(d3, {
			flex: !0,
			border: "none",
			padding: "4px 0px",
			placeholder: "Add a comment..."
		}), /* @__PURE__ */ (0, K.jsx)(rt, {
			primary: !0,
			cornerRadius: "max",
			children: "Add Comment"
		})]
	}), r = /* @__PURE__ */ (0, K.jsx)(H3, { children: "All Comments" }), e[1] = n, e[2] = r) : (n = e[1], r = e[2]);
	let i;
	e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = /* @__PURE__ */ (0, K.jsx)(W3, { replies: ["One", "Two"] }), e[3] = i) : i = e[3];
	let a;
	return e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		style: t,
		children: [
			n,
			r,
			/* @__PURE__ */ (0, K.jsxs)(q, {
				spacing: "8px",
				fillColor: "gutter",
				children: [i, /* @__PURE__ */ (0, K.jsx)(W3, { replies: [] })]
			}),
			/* @__PURE__ */ (0, K.jsx)(H3, {})
		]
	}), e[4] = a) : a = e[4], a;
}
// src/components/desktop/clients/gemtask/UpdatesTab.tsx
function q3() {
	let e = (0, G.c)(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ (0, K.jsx)(Ct, {
		label: "Updates",
		children: /* @__PURE__ */ (0, K.jsxs)(J, { children: [
			"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness.",
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			/* @__PURE__ */ (0, K.jsx)("br", {}),
			"Asdf"
		] })
	}), e[0] = t) : t = e[0], t;
}
// src/components/desktop/clients/gemtask/GEMTASK.tsx
function J3(e) {
	let t = (0, G.c)(10), n, r;
	t[0] === e ? (n = t[1], r = t[2]) : ({children: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r);
	let i;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (i = { paddingTop: 16 }, t[3] = i) : i = t[3];
	let a;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = { fontSize: 11 }, t[4] = a) : a = t[4];
	let o;
	t[5] === n ? o = t[6] : (o = /* @__PURE__ */ (0, K.jsx)(J, {
		light: !0,
		caps: !0,
		innerStyle: a,
		children: n
	}), t[5] = n, t[6] = o);
	let s;
	return t[7] !== r || t[8] !== o ? (s = /* @__PURE__ */ (0, K.jsx)(q, {
		sticky: !0,
		negativeBorder: !0,
		border: "top bottom",
		padding: "8px 16px",
		fillColor: "gutter",
		zIndex: 2,
		style: i,
		...r,
		children: o
	}), t[7] = r, t[8] = o, t[9] = s) : s = t[9], s;
}
function Y3() {
	let e = (0, G.c)(7), [t, n] = d(!1), r;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
		n(X3);
	}, e[0] = r) : r = e[0];
	let i = r, a;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = {
		top: 36,
		marginBottom: -1
	}, e[1] = a) : a = e[1];
	let o;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = /* @__PURE__ */ (0, K.jsxs)(q, {
		sticky: !0,
		cursor: "pointer",
		border: "top bottom",
		padding: "8px 16px",
		spacing: "8px",
		fillColor: "content",
		style: a,
		onClick: i,
		children: [/* @__PURE__ */ (0, K.jsx)(J, {
			bold: !0,
			children: "Sprint 1"
		}), /* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			fontSize: "12px",
			children: "5 items"
		})]
	}), e[2] = o) : o = e[2];
	let s;
	e[3] === t ? s = e[4] : (s = t && /* @__PURE__ */ (0, K.jsxs)(K.Fragment, { children: [/* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: "bottom",
		padding: "8px 16px",
		align: "middle justify",
		fillColor: "panel",
		children: [/* @__PURE__ */ (0, K.jsx)(q, { children: /* @__PURE__ */ (0, K.jsx)(kt, {
			light: !0,
			fontSize: "12px",
			fillColor: "icon",
			children: "Basic Authentication"
		}) }), /* @__PURE__ */ (0, K.jsx)(rt, {
			cornerRadius: "max",
			rightIcon: w,
			style: { minHeight: 30 },
			children: "Actions"
		})]
	}), /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "16px",
		fillColor: "gutter",
		children: /* @__PURE__ */ (0, K.jsxs)(dt, { children: [/* @__PURE__ */ (0, K.jsx)(Z3, { teamKeySeqId: "ENG-1" }), /* @__PURE__ */ (0, K.jsx)(Z3, { teamKeySeqId: "ENG-2" })] })
	})] }), e[3] = t, e[4] = s);
	let c;
	return e[5] === s ? c = e[6] : (c = /* @__PURE__ */ (0, K.jsxs)(q, { children: [o, s] }), e[5] = s, e[6] = c), c;
}
function X3(e) {
	return !e;
}
function Z3(e) {
	let t = (0, G.c)(12), { teamKeySeqId: n, selected: r, onItemSelect: i } = e, a;
	t[0] !== i || t[1] !== n ? (a = () => {
		i?.(n);
	}, t[0] = i, t[1] = n, t[2] = a) : a = t[2];
	let o = a, s = r ? "selected" : "content", c;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = /* @__PURE__ */ (0, K.jsx)(J, {
		bold: !0,
		style: { marginBottom: 4 },
		innerStyle: { lineHeight: "16px" },
		children: "An application can be filled out to become a Certified Scrum Trainer"
	}), t[3] = c) : c = t[3];
	let l;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		spacing: "8px",
		children: [c, /* @__PURE__ */ (0, K.jsxs)(q, {
			horizontal: !0,
			spacing: "12px",
			align: "middle left",
			children: [
				/* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					spacing: "4px",
					align: "middle left",
					children: [/* @__PURE__ */ (0, K.jsx)(Qe, {
						icon: h,
						size: 14,
						style: {
							marginTop: -4,
							marginBottom: -4,
							color: "#748ffc"
						}
					}), /* @__PURE__ */ (0, K.jsx)(J, {
						light: !0,
						bold: !0,
						fontSize: "12px",
						children: "ENG-2"
					})]
				}),
				/* @__PURE__ */ (0, K.jsx)(kt, {
					light: !0,
					fontSize: "12px",
					fillColor: "icon",
					children: "Basic Authentication"
				}),
				/* @__PURE__ */ (0, K.jsx)(kt, {
					light: !0,
					bold: !0,
					icon: b,
					fontSize: "12px",
					fillColor: "highlight",
					children: "Apr 15"
				}),
				/* @__PURE__ */ (0, K.jsx)(Qe, {
					light: !0,
					icon: he,
					size: 14
				})
			]
		})]
	}), t[4] = l) : l = t[4];
	let u;
	t[5] === Symbol.for("react.memo_cache_sentinel") ? (u = /* @__PURE__ */ (0, K.jsxs)(Tt.Stack, { children: [/* @__PURE__ */ (0, K.jsx)(Tt, { imageOnly: !0 }), /* @__PURE__ */ (0, K.jsx)(Tt, { imageOnly: !0 })] }), t[5] = u) : u = t[5];
	let d;
	t[6] === Symbol.for("react.memo_cache_sentinel") ? (d = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "4px",
		align: "middle left",
		children: [/* @__PURE__ */ (0, K.jsx)(Qe, {
			icon: de,
			size: 14,
			color: "primary",
			fill: "currentColor",
			style: {
				margin: "-2px 0",
				color: "#a5d8ff"
			}
		}), /* @__PURE__ */ (0, K.jsx)(J, {
			bold: !0,
			children: "In Progress"
		})]
	}), t[6] = d) : d = t[6];
	let f;
	t[7] === Symbol.for("react.memo_cache_sentinel") ? (f = /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "8px",
		children: [d, /* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			fontSize: "12px",
			style: { paddingLeft: 18 },
			children: "2 of 2 done"
		})]
	}), t[7] = f) : f = t[7];
	let p;
	t[8] === Symbol.for("react.memo_cache_sentinel") ? (p = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "12px",
		children: [
			u,
			f,
			/* @__PURE__ */ (0, K.jsxs)(q, {
				spacing: "8px",
				align: "middle center",
				children: [/* @__PURE__ */ (0, K.jsx)(J, {
					bold: !0,
					children: "10"
				}), /* @__PURE__ */ (0, K.jsx)(J, {
					light: !0,
					fontSize: "12px",
					children: "points"
				})]
			})
		]
	}), t[8] = p) : p = t[8];
	let m;
	return t[9] !== o || t[10] !== s ? (m = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		padding: "8px 16px",
		fillColor: s,
		onClick: o,
		children: [l, p]
	}), t[9] = o, t[10] = s, t[11] = m) : m = t[11], m;
}
var Q3 = [
	{
		teamKeySeqId: "ENG-0",
		title: "ENG-0"
	},
	{
		teamKeySeqId: "ENG-1",
		title: "ENG-1"
	},
	{
		teamKeySeqId: "ENG-2",
		title: "ENG-2"
	},
	{
		teamKeySeqId: "ENG-3",
		title: "ENG-3"
	},
	{
		teamKeySeqId: "ENG-4",
		title: "ENG-4"
	}
], $3 = [
	{ title: "Sprint 1" },
	{ title: "Sprint 2" },
	{ title: "Sprint 3" }
];
function e6() {
	let e = (0, G.c)(30), [t, n] = d(null), r;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = (e) => {
		n(e);
	}, e[0] = r) : r = e[0];
	let i = r, a;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = [{ options: [{
		label: "Any",
		value: void 0
	}] }, { options: [
		{
			icon: h,
			label: "Story",
			value: "STORY"
		},
		{
			icon: ue,
			label: "Chore",
			value: "CHORE"
		},
		{
			icon: v,
			label: "Defect",
			value: "TO_DO"
		},
		{
			icon: D,
			label: "Spike",
			value: "SPIKE"
		},
		{
			icon: V,
			label: "Epic",
			value: "EPIC"
		}
	] }], e[1] = a) : a = e[1];
	let o = a, s;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = [{ options: [{
		label: "Any",
		value: void 0
	}, {
		label: "None",
		value: null
	}] }, { options: [
		{
			icon: h,
			label: "Conceptual",
			value: "STORY"
		},
		{
			icon: ue,
			label: "Backlog",
			value: "BACKLOG"
		},
		{
			icon: v,
			label: "To Do",
			value: "TO_DO"
		},
		{
			icon: D,
			label: "In Progress",
			value: "IN_PROGRESS"
		},
		{
			icon: V,
			label: "In Review",
			value: "IN_REVIEW"
		},
		{
			icon: V,
			label: "Done",
			value: "DONE"
		}
	] }], e[2] = s) : s = e[2];
	let c = s, l;
	e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = { minHeight: 0 }, e[3] = l) : l = e[3];
	let u;
	e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = { paddingBottom: 8 }, e[4] = u) : u = e[4];
	let f;
	e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = /* @__PURE__ */ (0, K.jsxs)(q, {
		spacing: "8px",
		children: [/* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			fontSize: "12px",
			children: "ENG – Engineering"
		}), /* @__PURE__ */ (0, K.jsx)(J, {
			fontSize: "24px",
			children: "Backlog"
		})]
	}), e[5] = f) : f = e[5];
	let p;
	e[6] === Symbol.for("react.memo_cache_sentinel") ? (p = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		align: "top justify",
		fillColor: "panel",
		children: [f, /* @__PURE__ */ (0, K.jsx)(rt, {
			solid: !0,
			cornerRadius: "max",
			style: { minHeight: 30 },
			children: "Create Sprint"
		})]
	}), e[6] = p) : p = e[6];
	let m;
	e[7] === Symbol.for("react.memo_cache_sentinel") ? (m = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "16px",
		children: [/* @__PURE__ */ (0, K.jsx)(vt, {
			label: "Type",
			value: "STORY",
			options: o
		}), /* @__PURE__ */ (0, K.jsx)(vt, {
			label: "Status",
			value: "BACKLOG",
			options: c
		})]
	}), e[7] = m) : m = e[7];
	let g;
	e[8] === Symbol.for("react.memo_cache_sentinel") ? (g = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "4px",
		align: "middle left",
		cursor: "pointer",
		children: [/* @__PURE__ */ (0, K.jsx)(Qe, {
			icon: P,
			size: 14
		}), /* @__PURE__ */ (0, K.jsx)(J, { children: "Flagged Items" })]
	}), e[8] = g) : g = e[8];
	let _;
	e[9] === Symbol.for("react.memo_cache_sentinel") ? (_ = /* @__PURE__ */ (0, K.jsxs)(q, {
		negativeBorder: !0,
		border: "bottom",
		padding: "16px",
		spacing: "16px",
		fillColor: "panel",
		zIndex: 3,
		style: u,
		children: [
			p,
			m,
			/* @__PURE__ */ (0, K.jsxs)(q, {
				horizontal: !0,
				spacing: "16px",
				children: [g, /* @__PURE__ */ (0, K.jsxs)(q, {
					horizontal: !0,
					spacing: "4px",
					align: "middle left",
					cursor: "pointer",
					children: [/* @__PURE__ */ (0, K.jsx)(Qe, {
						icon: _e,
						size: 14
					}), /* @__PURE__ */ (0, K.jsx)(J, { children: "Unpointed Items" })]
				})]
			})
		]
	}), e[9] = _) : _ = e[9];
	let y;
	e[10] === Symbol.for("react.memo_cache_sentinel") ? (y = { overflow: "scroll" }, e[10] = y) : y = e[10];
	let b;
	e[11] === Symbol.for("react.memo_cache_sentinel") ? (b = /* @__PURE__ */ (0, K.jsx)(J3, { children: "Active Sprints" }), e[11] = b) : b = e[11];
	let x;
	e[12] === Symbol.for("react.memo_cache_sentinel") ? (x = /* @__PURE__ */ (0, K.jsxs)(q, { children: [b, /* @__PURE__ */ (0, K.jsx)(q, { children: $3.map(t6) })] }), e[12] = x) : x = e[12];
	let S;
	e[13] === Symbol.for("react.memo_cache_sentinel") ? (S = /* @__PURE__ */ (0, K.jsx)(J3, { children: "Product Backlog" }), e[13] = S) : S = e[13];
	let C;
	e[14] === Symbol.for("react.memo_cache_sentinel") ? (C = { overflow: "hidden" }, e[14] = C) : C = e[14];
	let w;
	e[15] === t ? w = e[16] : (w = Q3.map((e, n) => {
		let { teamKeySeqId: r } = e;
		return /* @__PURE__ */ (0, K.jsx)(Z3, {
			teamKeySeqId: r,
			selected: r === t,
			onItemSelect: i
		}, n);
	}), e[15] = t, e[16] = w);
	let T;
	e[17] === w ? T = e[18] : (T = /* @__PURE__ */ (0, K.jsxs)(q, { children: [S, /* @__PURE__ */ (0, K.jsx)(q, {
		padding: "16px",
		children: /* @__PURE__ */ (0, K.jsx)(dt, {
			style: C,
			children: w
		})
	})] }), e[17] = w, e[18] = T);
	let E;
	e[19] === Symbol.for("react.memo_cache_sentinel") ? (E = /* @__PURE__ */ (0, K.jsx)(J, {
		padding: "16px",
		align: "middle center",
		style: { paddingTop: 0 },
		children: "The product backlog is a prioritized list of items with the most valuable at the top"
	}), e[19] = E) : E = e[19];
	let O;
	e[20] === T ? O = e[21] : (O = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [_, /* @__PURE__ */ (0, K.jsxs)(q, {
			flex: !0,
			fillColor: "gutter",
			style: y,
			children: [
				x,
				T,
				E
			]
		})]
	}), e[20] = T, e[21] = O);
	let k;
	e[22] === Symbol.for("react.memo_cache_sentinel") ? (k = /* @__PURE__ */ (0, K.jsx)(lt, {}), e[22] = k) : k = e[22];
	let A;
	e[23] === t ? A = e[24] : (A = Q3.find((e) => e.teamKeySeqId === t)?.title ?? "", e[23] = t, e[24] = A);
	let j;
	e[25] === A ? j = e[26] : (j = /* @__PURE__ */ (0, K.jsx)(r6, { title: A }), e[25] = A, e[26] = j);
	let M;
	return e[27] !== O || e[28] !== j ? (M = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		horizontal: !0,
		style: l,
		children: [
			O,
			k,
			j
		]
	}), e[27] = O, e[28] = j, e[29] = M) : M = e[29], M;
}
function t6(e, t) {
	return /* @__PURE__ */ (0, K.jsx)(Y3, {}, t);
}
var n6 = [
	{
		id: "item-overview-details",
		title: "Details"
	},
	{
		id: "item-overview-comments",
		title: "Comments"
	},
	{
		id: "item-overview-updates",
		title: "Updates"
	}
];
function r6(e) {
	let t = (0, G.c)(42), { title: n } = e, [r, i] = d(0), a = i6, o;
	t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = (e) => {
		i(Math.round(e.currentTarget.scrollLeft / (e.currentTarget.scrollWidth - e.currentTarget.clientWidth) * 2));
	}, t[0] = o) : o = t[0];
	let s = o, c;
	t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = { paddingBottom: 0 }, t[1] = c) : c = t[1];
	let l;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = /* @__PURE__ */ (0, K.jsx)(q, {
		horizontal: !0,
		fillColor: "panel",
		align: "top justify",
		children: /* @__PURE__ */ (0, K.jsxs)(q, {
			spacing: "8px",
			children: [/* @__PURE__ */ (0, K.jsxs)(q, {
				horizontal: !0,
				spacing: "12px",
				children: [/* @__PURE__ */ (0, K.jsx)(kt, {
					icon: h,
					children: "ENG-2"
				}), /* @__PURE__ */ (0, K.jsx)(kt, {
					bold: !0,
					icon: b,
					fontSize: "12px",
					fillColor: "highlight",
					children: "Apr 15"
				})]
			}), /* @__PURE__ */ (0, K.jsx)(J, {
				light: !0,
				fontSize: "12px",
				children: "Updated Sat, Mar 21, 2026"
			})]
		})
	}), t[2] = l) : l = t[2];
	let u;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = {}, t[3] = u) : u = t[3];
	let f;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = {
		fontSize: 18,
		height: 22
	}, t[4] = f) : f = t[4];
	let p;
	t[5] === n ? p = t[6] : (p = /* @__PURE__ */ (0, K.jsx)(ot, {
		flush: !0,
		border: "none",
		value: n,
		innerStyle: f
	}, n), t[5] = n, t[6] = p);
	let m;
	t[7] === Symbol.for("react.memo_cache_sentinel") ? (m = /* @__PURE__ */ (0, K.jsx)(vt, {
		label: "Type",
		value: "STORY",
		options: [{
			value: "STORY",
			label: "Story"
		}]
	}), t[7] = m) : m = t[7];
	let g;
	t[8] === Symbol.for("react.memo_cache_sentinel") ? (g = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		spacing: "16px",
		children: [m, /* @__PURE__ */ (0, K.jsx)(vt, {
			label: "Status",
			value: "BACKLOG",
			options: [{
				value: "BACKLOG",
				label: "Backlog"
			}]
		})]
	}), t[8] = g) : g = t[8];
	let _;
	t[9] === p ? _ = t[10] : (_ = /* @__PURE__ */ (0, K.jsxs)(St, {
		fields: u,
		spacing: "16px",
		children: [p, g]
	}), t[9] = p, t[10] = _);
	let v;
	t[11] === Symbol.for("react.memo_cache_sentinel") ? (v = (e) => a(e), t[11] = v) : v = t[11];
	let y;
	t[12] === r ? y = t[13] : (y = /* @__PURE__ */ (0, K.jsx)(jt, {
		selectedTabIndex: r,
		onTabSelect: v,
		children: n6
	}), t[12] = r, t[13] = y);
	let x;
	t[14] !== y || t[15] !== _ ? (x = /* @__PURE__ */ (0, K.jsxs)(q, {
		padding: "16px",
		spacing: "16px",
		border: "bottom",
		fillColor: "panel",
		style: c,
		children: [
			l,
			_,
			y
		]
	}), t[14] = y, t[15] = _, t[16] = x) : x = t[16];
	let S;
	t[17] === Symbol.for("react.memo_cache_sentinel") ? (S = {
		overflowX: "auto",
		scrollSnapType: "x mandatory"
	}, t[17] = S) : S = t[17];
	let C;
	t[18] === Symbol.for("react.memo_cache_sentinel") ? (C = {
		flexShrink: 0,
		flexBasis: "100%",
		overflowY: "auto",
		scrollSnapAlign: "start"
	}, t[18] = C) : C = t[18];
	let w;
	t[19] === r ? w = t[20] : (w = r === 0 && /* @__PURE__ */ (0, K.jsx)(V3, {}), t[19] = r, t[20] = w);
	let T;
	t[21] === w ? T = t[22] : (T = /* @__PURE__ */ (0, K.jsx)(q, {
		id: "item-overview-details",
		padding: "16px",
		style: C,
		children: w
	}), t[21] = w, t[22] = T);
	let E;
	t[23] === Symbol.for("react.memo_cache_sentinel") ? (E = /* @__PURE__ */ (0, K.jsx)(lt, {}), t[23] = E) : E = t[23];
	let D;
	t[24] === Symbol.for("react.memo_cache_sentinel") ? (D = {
		flexShrink: 0,
		flexBasis: "100%",
		overflowY: "auto",
		scrollSnapAlign: "start"
	}, t[24] = D) : D = t[24];
	let O;
	t[25] === r ? O = t[26] : (O = r === 1 && /* @__PURE__ */ (0, K.jsx)(K3, {}), t[25] = r, t[26] = O);
	let k;
	t[27] === O ? k = t[28] : (k = /* @__PURE__ */ (0, K.jsx)(q, {
		id: "item-overview-comments",
		style: D,
		children: O
	}), t[27] = O, t[28] = k);
	let A;
	t[29] === Symbol.for("react.memo_cache_sentinel") ? (A = /* @__PURE__ */ (0, K.jsx)(lt, {}), t[29] = A) : A = t[29];
	let j;
	t[30] === Symbol.for("react.memo_cache_sentinel") ? (j = {
		flexShrink: 0,
		flexBasis: "100%",
		overflowY: "auto",
		scrollSnapAlign: "start"
	}, t[30] = j) : j = t[30];
	let M;
	t[31] === r ? M = t[32] : (M = r === 2 && /* @__PURE__ */ (0, K.jsx)(q3, {}), t[31] = r, t[32] = M);
	let N;
	t[33] === M ? N = t[34] : (N = /* @__PURE__ */ (0, K.jsx)(q, {
		id: "item-overview-updates",
		padding: "16px",
		style: j,
		children: M
	}), t[33] = M, t[34] = N);
	let P;
	t[35] !== T || t[36] !== k || t[37] !== N ? (P = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		horizontal: !0,
		style: S,
		onScrollEnd: s,
		children: [
			T,
			E,
			k,
			A,
			N
		]
	}), t[35] = T, t[36] = k, t[37] = N, t[38] = P) : P = t[38];
	let F;
	return t[39] !== x || t[40] !== P ? (F = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		children: [x, P]
	}), t[39] = x, t[40] = P, t[41] = F) : F = t[41], F;
}
function i6(e) {
	document.querySelector(`#${n6[e]?.id}`)?.scrollIntoView();
}
function a6() {
	let e = (0, G.c)(5), t;
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = { minHeight: 0 }, e[0] = t) : t = e[0];
	let n;
	e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		spacing: "8px",
		children: [/* @__PURE__ */ (0, K.jsx)(J, { children: "GEMTASK" }), /* @__PURE__ */ (0, K.jsx)(J, {
			light: !0,
			fontSize: "12px",
			children: "Agile, simplified"
		})]
	}), e[1] = n) : n = e[1];
	let r;
	e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = /* @__PURE__ */ (0, K.jsx)(q, {
		style: {
			flexBasis: "100%",
			maxWidth: 300
		},
		children: /* @__PURE__ */ (0, K.jsx)(ot, {
			icon: le,
			fillColor: "gutter",
			cornerRadius: "max"
		})
	}), e[2] = r) : r = e[2];
	let i;
	e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = /* @__PURE__ */ (0, K.jsxs)(q, {
		horizontal: !0,
		border: "bottom",
		padding: "8px 16px",
		align: "middle justify",
		fillColor: "white",
		children: [
			n,
			r,
			/* @__PURE__ */ (0, K.jsx)(q, {
				flex: !0,
				align: "right",
				children: /* @__PURE__ */ (0, K.jsx)(Tt, {
					name: "Sarah Connor",
					label: "Quality Assurance"
				})
			})
		]
	}), e[3] = i) : i = e[3];
	let a;
	return e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = /* @__PURE__ */ (0, K.jsxs)(q, {
		flex: !0,
		style: t,
		children: [i, /* @__PURE__ */ (0, K.jsx)(q, {
			flex: !0,
			horizontal: !0,
			style: { minHeight: 0 },
			children: /* @__PURE__ */ (0, K.jsx)(e6, {})
		})]
	}), e[4] = a) : a = e[4], a;
}
// src/components/desktop/clients.tsx
var o6 = {
	"lets-code": "https://code.mike-austin.com/lets-code",
	asteroids: "https://editor.p5js.org/mike_ekim1024/full/q8nWdZV0U",
	fountain: "https://code.mike-austin.com/fountain",
	snake: "https://editor.p5js.org/mike_ekim1024/full/8c5ovMThX",
	bounce: "https://editor.p5js.org/mike_ekim1024/full/1eTmKDLpo",
	segments: "https://editor.p5js.org/mike_ekim1024/full/HM5JTspTa",
	"virtual-stereo": "https://mike-austin.com/music-player",
	"bestest-movies-ever": "https://bestestmoviesever.com",
	"ft86-part-picker": "https://wheels.ft86partpicker.com",
	"vector-draw": "https://mike-austin.com/draw-2",
	"react-asteroids": "https://codepen.io/mikeaustin/embed/mdpYMym?default-tab=js%2Cresult",
	"strategic-asteroids": "https://code.mike-austin.com/asteroids",
	"imploding-sphere": "https://editor.p5js.org/mike_ekim1024/full/shcbRaIS8",
	"virtual-machine": "https://mike-austin.com/react-desktop-old/clients/vmachine"
};
function s6(e) {
	let t = (0, G.c)(2), { name: n } = e, r = o6[n], i;
	return t[0] === r ? i = t[1] : (i = /* @__PURE__ */ (0, K.jsx)(q, {
		flex: !0,
		as: "iframe",
		src: r
	}), t[0] = r, t[1] = i), i;
}
var c6 = {
	about: {
		icon: E,
		title: "About",
		size: {
			width: 500,
			height: 255
		},
		client: /* @__PURE__ */ (0, K.jsx)(ol, {})
	},
	calendar: {
		icon: b,
		title: "Calendar",
		size: {
			width: 360,
			height: 330
		},
		client: /* @__PURE__ */ (0, K.jsx)(R3, {})
	},
	clock: {
		icon: D,
		title: "Clock",
		size: {
			width: 300,
			height: 330
		},
		client: /* @__PURE__ */ (0, K.jsx)(I4, {})
	},
	calculator: {
		icon: y,
		title: "Calculator",
		size: {
			width: 255,
			height: 330
		},
		client: /* @__PURE__ */ (0, K.jsx)(ll, {})
	},
	terminal: {
		icon: pe,
		title: "Terminal",
		size: {
			width: 700,
			height: 525
		},
		client: /* @__PURE__ */ (0, K.jsx)(h3, {})
	},
	eyes: {
		icon: j,
		title: "Eyes",
		size: {
			width: 255,
			height: 165
		},
		client: /* @__PURE__ */ (0, K.jsx)(B3, {})
	},
	styleguide: {
		icon: re,
		title: "Styleguide",
		size: {
			width: 645,
			height: void 0
		},
		client: /* @__PURE__ */ (0, K.jsx)(b3, {})
	},
	markdown: {
		icon: oe,
		title: "Markdown",
		size: {
			width: 800,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(z3, {})
	},
	"bestest-movies-ever": {
		icon: N,
		title: "Bestest Movies Ever",
		size: {
			width: 960,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "bestest-movies-ever" })
	},
	"virtual-stereo": {
		icon: ne,
		title: "Stereo System",
		size: {
			width: 1500,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "virtual-stereo" })
	},
	"s3-explorer": {
		icon: F,
		title: "Explorer",
		size: {
			width: 675,
			height: 525
		},
		client: /* @__PURE__ */ (0, K.jsx)(M3, {})
	},
	"ft86-part-picker": {
		icon: S,
		title: "FT86 Part Picker",
		size: {
			width: 1056,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "ft86-part-picker" })
	},
	"strategic-asteroids": {
		icon: I,
		title: "Strategic Asteroids",
		size: {
			width: 800,
			height: 872
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "asteroids" })
	},
	"react-asteroids": {
		icon: I,
		title: "React Asteroids",
		size: {
			width: 1400,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "react-asteroids" })
	},
	browser: {
		icon: R,
		title: "Browser",
		size: {
			width: 1500,
			height: 1100
		},
		client: /* @__PURE__ */ (0, K.jsx)(F3, {})
	},
	"p5-lets-code": {
		icon: O,
		title: "p5 Let's Code!",
		size: {
			width: 1680,
			height: 1100
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "lets-code" })
	},
	"p5-fountain": {
		icon: O,
		title: "p5 Fountain",
		size: {
			width: 1680,
			height: 1100
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "fountain" })
	},
	"p5-asteroids": {
		icon: O,
		title: "p5 Asteroids",
		size: {
			width: 1680,
			height: 1100
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "strategic-asteroids" })
	},
	"p5-snake": {
		icon: I,
		title: "Snakey Snake",
		size: {
			width: 400,
			height: 473
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "snake" })
	},
	"p5-bounce": {
		icon: ee,
		title: "Bounce!",
		size: {
			width: 720,
			height: 473
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "bounce" })
	},
	"p5-segments": {
		icon: ee,
		title: "Segments",
		size: {
			width: 710,
			height: 473
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "segments" })
	},
	"vector-draw": {
		icon: se,
		title: "Vector Draw",
		size: {
			width: 1340,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "vector-draw" })
	},
	"imploding-sphere": {
		icon: ee,
		title: "Imploding Sphere",
		size: {
			width: 800,
			height: 872
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "imploding-sphere" })
	},
	"virtual-machine": {
		icon: _,
		title: "Virtual Machine",
		size: {
			width: 435,
			height: 870
		},
		client: /* @__PURE__ */ (0, K.jsx)(s6, { name: "virtual-machine" })
	},
	gemtask: {
		icon: L,
		title: "GEMTASK Mock",
		size: {
			width: 1600,
			height: 900
		},
		client: /* @__PURE__ */ (0, K.jsx)(a6, {})
	}
};
export { Tt as Avatar, rt as Button, gt as Checkbox, kt as Chip, tl as Desktop, lt as Divider, St as Form, Qe as Icon, ot as Input, Ct as Label, dt as List, Rc as Markdown, Y as Menu, Hc as Modal, Bc as Page, pt as Popover, vt as Select, jt as Tabs, J as Text, ct as Toggle, q as View, c6 as clients };

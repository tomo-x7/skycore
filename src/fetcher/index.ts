import { Agent, CredentialSession } from "@atproto/api";
import type { SavedFeed } from "@atproto/api/dist/client/types/app/bsky/actor/defs";
import type { GeneratorView } from "@atproto/api/dist/client/types/app/bsky/feed/defs";
import { DidResolver } from "@atproto/identity";
import { getDidCache } from "../caches";
import { CHANGE_USER_KEY, resumeSession } from "./auth";
import { getCurrentSession, getSavedSession, listSavedSessions, type SessionData, setCurrentDid } from "./session";
import type { CacheGetMethod, NoCacheGetMethod, ResolvedDid } from "./types";
import {
	createCacheGetter,
	createCacheXRPCGetter,
	createNoCacheGetter,
	createNoCacheXRPCGetter,
	createResolveDid,
} from "./util";

export interface Fetcher {
	getTimeline: NoCacheGetMethod<Agent["getTimeline"]>;
	getProfile: CacheGetMethod<Agent["getProfile"]>;
	getSavedFeeds: CacheGetMethod<() => Promise<(SavedFeed & { data: { displayName: string } })[]>>;
	resolveDid: (did: string) => Promise<ResolvedDid>;
	rawAgent: Agent;
	did: string;
}
interface SessionManager {
	listSavedSessions: () => SessionData[] | null;
	changeUser: (did: string) => void;
	signOutAll: () => void;
}
export async function createFetcher() {
	const agent = new Agent(new CredentialSession(new URL("https://public.api.bsky.app")));
	const didResolver = new DidResolver({ didCache: getDidCache(), timeout: 10 * 1000 });
	// 読み込み時に実行されることを期待してここに書いておく
	// 誤作動防止処置
	sessionStorage.removeItem(CHANGE_USER_KEY);

	const fetcher: Fetcher = {
		did: "did:plc:rds4kt3d4huwqwwuv73zntwp",
		getProfile: createNoCacheGetter(async () => ({
			did: "did:plc:rds4kt3d4huwqwwuv73zntwp",
			handle: "test2.tomo-x.win",
			displayName: "test2",
			avatar: "https://cdn.bsky.app/img/avatar/plain/did:plc:rds4kt3d4huwqwwuv73zntwp/bafkreiasybcypa73hb7ul2ionjbpmf66ilkdrwfuysnzjkt32xpnx77y2u@jpeg",
			createdAt: "2025-08-21T03:00:19.400Z",
			indexedAt: "2025-08-21T03:00:19.400Z",
			followersCount: 1,
			followsCount: 1,
			postsCount: 0,
		})),
		getSavedFeeds: createNoCacheGetter(async () => [
			{
				type: "timeline",
				value: "following",
				pinned: true,
				id: "3lwux72i35e2b",
				data: {
					displayName: "following",
				},
			},
		]),
		getTimeline: createNoCacheXRPCGetter(async () => {
			return {
				data: {
					feed: [
						{
							post: {
								uri: "at://did:plc:wyttllpwwxtqgtfzhyvgevus/app.bsky.feed.post/3lxxeknkwzc22",
								cid: "bafyreie5embigpf5kzehv5youczoyv3y436mkxnr5fqnfwkix4da744st4",
								author: {
									did: "did:plc:wyttllpwwxtqgtfzhyvgevus",
									handle: "test1.tomo-x.win",
									displayName: "test1",
									avatar: "https://cdn.bsky.app/img/avatar/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreigwrjedzb7jvmowkn6fbe2atbnlwecsa4ouk5wpz54eg6rqkvayrq@jpeg",
									createdAt: "2025-04-30T02:17:00.374Z",
								},
								record: {
									$type: "app.bsky.feed.post",
									createdAt: "2025-09-03T19:29:56.737Z",
									embed: {
										$type: "app.bsky.embed.external",
										external: {
											description:
												"Chrome is the official web browser from Google, built to be fast, secure, and customizable. Download now and make it yours.",
											thumb: {
												$type: "blob",
												ref: {
													$link: "bafkreidystlde4eujwqycgzkyx7y5fl62xujfhj32ibtlpeycyy2bm4kam",
												},
												mimeType: "image/jpeg",
												size: 488247,
											},
											title: "Google Chrome - The Fast & Secure Web Browser Built to be Yours",
											uri: "https://www.google.com/chrome/",
										},
									},
									langs: ["ja"],
									text: "www.google.com/chrome/",
								},
								embed: {
									$type: "app.bsky.embed.external#view",
									external: {
										uri: "https://www.google.com/chrome/",
										title: "Google Chrome - The Fast & Secure Web Browser Built to be Yours",
										description:
											"Chrome is the official web browser from Google, built to be fast, secure, and customizable. Download now and make it yours.",
										thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreidystlde4eujwqycgzkyx7y5fl62xujfhj32ibtlpeycyy2bm4kam@jpeg",
									},
								},
								indexedAt: "2025-09-03T19:29:59.009Z",
							},
						},
						{
							post: {
								uri: "at://did:plc:wyttllpwwxtqgtfzhyvgevus/app.bsky.feed.post/3lxxctblwwc22",
								cid: "bafyreiez2fernktdylt4gsvtn2ap7pkkkgstq4exafaiczgeiubzr3c7uu",
								author: {
									did: "did:plc:wyttllpwwxtqgtfzhyvgevus",
									handle: "test1.tomo-x.win",
									displayName: "test1",
									avatar: "https://cdn.bsky.app/img/avatar/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreigwrjedzb7jvmowkn6fbe2atbnlwecsa4ouk5wpz54eg6rqkvayrq@jpeg",
									createdAt: "2025-04-30T02:17:00.374Z",
								},
								record: {
									$type: "app.bsky.feed.post",
									createdAt: "2025-09-03T18:58:58.693Z",
									embed: {
										$type: "app.bsky.embed.external",
										external: {
											description: "YouTube video by GoogleChromeJapan",
											thumb: {
												$type: "blob",
												ref: {
													$link: "bafkreifuqt43grmun2csj6zo26qimsad55lcjxafewillgq4qa5243dily",
												},
												mimeType: "image/jpeg",
												size: 889287,
											},
											title: "Google Chrome : Hatsune Miku (初音ミク)",
											uri: "https://youtu.be/MGt25mv4-2Q",
										},
									},
									langs: ["ja"],
									text: "youtu.be/MGt25mv4-2Q",
								},
								embed: {
									$type: "app.bsky.embed.external#view",
									external: {
										uri: "https://youtu.be/MGt25mv4-2Q",
										title: "Google Chrome : Hatsune Miku (初音ミク)",
										description: "YouTube video by GoogleChromeJapan",
										thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreifuqt43grmun2csj6zo26qimsad55lcjxafewillgq4qa5243dily@jpeg",
									},
								},
								indexedAt: "2025-09-03T18:59:02.103Z",
							},
						},
						{
							post: {
								uri: "at://did:plc:wyttllpwwxtqgtfzhyvgevus/app.bsky.feed.post/3lxxclnnwwk22",
								cid: "bafyreieioavfxde5d3rxoe4zkudbhvxql4lylarpvxcqrwwc4w62aikuu4",
								author: {
									did: "did:plc:wyttllpwwxtqgtfzhyvgevus",
									handle: "test1.tomo-x.win",
									displayName: "test1",
									avatar: "https://cdn.bsky.app/img/avatar/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreigwrjedzb7jvmowkn6fbe2atbnlwecsa4ouk5wpz54eg6rqkvayrq@jpeg",
									createdAt: "2025-04-30T02:17:00.374Z",
								},
								record: {
									$type: "app.bsky.feed.post",
									createdAt: "2025-09-03T18:54:42.623Z",
									embed: {
										$type: "app.bsky.embed.images",
										images: [
											{
												alt: "",
												aspectRatio: {
													height: 1335,
													width: 2000,
												},
												image: {
													$type: "blob",
													ref: {
														$link: "bafkreicmuhleodlom3kxqodvkvil7m3zcklrwhk36u4vseyou5xd3mxkbm",
													},
													mimeType: "image/jpeg",
													size: 999503,
												},
											},
											{
												alt: "",
												aspectRatio: {
													height: 1334,
													width: 2000,
												},
												image: {
													$type: "blob",
													ref: {
														$link: "bafkreihmpdu62lk3longltwrzoawddsgxltosgudfsvybm3a3a7mjxhjtu",
													},
													mimeType: "image/jpeg",
													size: 966898,
												},
											},
											{
												alt: "",
												aspectRatio: {
													height: 1192,
													width: 2000,
												},
												image: {
													$type: "blob",
													ref: {
														$link: "bafkreiffmidcxzykzo2xexesiuwjzzowyisnaswcstxk3pfxskuemkay3a",
													},
													mimeType: "image/jpeg",
													size: 966951,
												},
											},
											{
												alt: "",
												aspectRatio: {
													height: 1202,
													width: 2000,
												},
												image: {
													$type: "blob",
													ref: {
														$link: "bafkreiemqokjfnaf6acyzkppiunie66idpn6bm4p5voaxzie35t36xw4zu",
													},
													mimeType: "image/jpeg",
													size: 965406,
												},
											},
										],
									},
									langs: ["ja"],
									text: "画像テスト",
								},
								embed: {
									$type: "app.bsky.embed.images#view",
									images: [
										{
											thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreicmuhleodlom3kxqodvkvil7m3zcklrwhk36u4vseyou5xd3mxkbm@jpeg",
											fullsize:
												"https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreicmuhleodlom3kxqodvkvil7m3zcklrwhk36u4vseyou5xd3mxkbm@jpeg",
											alt: "",
											aspectRatio: {
												height: 1335,
												width: 2000,
											},
										},
										{
											thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreihmpdu62lk3longltwrzoawddsgxltosgudfsvybm3a3a7mjxhjtu@jpeg",
											fullsize:
												"https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreihmpdu62lk3longltwrzoawddsgxltosgudfsvybm3a3a7mjxhjtu@jpeg",
											alt: "",
											aspectRatio: {
												height: 1334,
												width: 2000,
											},
										},
										{
											thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreiffmidcxzykzo2xexesiuwjzzowyisnaswcstxk3pfxskuemkay3a@jpeg",
											fullsize:
												"https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreiffmidcxzykzo2xexesiuwjzzowyisnaswcstxk3pfxskuemkay3a@jpeg",
											alt: "",
											aspectRatio: {
												height: 1192,
												width: 2000,
											},
										},
										{
											thumb: "https://cdn.bsky.app/img/feed_thumbnail/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreiemqokjfnaf6acyzkppiunie66idpn6bm4p5voaxzie35t36xw4zu@jpeg",
											fullsize:
												"https://cdn.bsky.app/img/feed_fullsize/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreiemqokjfnaf6acyzkppiunie66idpn6bm4p5voaxzie35t36xw4zu@jpeg",
											alt: "",
											aspectRatio: {
												height: 1202,
												width: 2000,
											},
										},
									],
								},
								indexedAt: "2025-09-03T18:58:31.611Z",
							},
						},
						{
							post: {
								uri: "at://did:plc:wyttllpwwxtqgtfzhyvgevus/app.bsky.feed.post/3lx56jsyojsu4",
								cid: "bafyreihxeutm2jn4hreub2pt2yvtwozpnhpjvccxn5vhyeoi2dce2t4wxi",
								author: {
									did: "did:plc:wyttllpwwxtqgtfzhyvgevus",
									handle: "test1.tomo-x.win",
									displayName: "test1",
									avatar: "https://cdn.bsky.app/img/avatar/plain/did:plc:wyttllpwwxtqgtfzhyvgevus/bafkreigwrjedzb7jvmowkn6fbe2atbnlwecsa4ouk5wpz54eg6rqkvayrq@jpeg",
									createdAt: "2025-04-30T02:17:00.374Z",
								},
								record: {
									$type: "app.bsky.feed.post",
									createdAt: "2025-08-24T09:32:53.231Z",
									embed: {
										$type: "app.bsky.embed.external",
										external: {
											description: "伏せていない投稿を参照する。",
											title: "Skyblur",
											uri: "https://skyblur.uk/post/did:plc:wyttllpwwxtqgtfzhyvgevus/3lx56jsyojsu4",
										},
									},
									langs: ["ja"],
									text: "skyblurのtest\n○○○○○○○○○○○",
									"uk.skyblur.post.uri":
										"at://did:plc:wyttllpwwxtqgtfzhyvgevus/uk.skyblur.post/3lx56jsyojsu4",
									"uk.skyblur.post.visibility": "public",
									via: "Skyblur",
								},
								embed: {
									$type: "app.bsky.embed.external#view",
									external: {
										uri: "https://skyblur.uk/post/did:plc:wyttllpwwxtqgtfzhyvgevus/3lx56jsyojsu4",
										title: "Skyblur",
										description: "伏せていない投稿を参照する。",
									},
								},
								indexedAt: "2025-08-24T09:32:53.604Z",
							},
						},
					],
				},
				headers: {
					"cache-control": "private",
					"content-type": "application/json; charset=utf-8",
				},
				success: true,
			};
		}),
		resolveDid: createResolveDid(didResolver),
		rawAgent: agent,
	};
	return fetcher;
}

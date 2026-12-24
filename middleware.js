import { rewrite } from "@vercel/edge";

const IOS_STORE = "https://apps.apple.com/app/id6804007750";
const ANDROID_STORE =
  "https://play.google.com/store/apps/details?id=gn.theloop.app";

function isIOS(ua) {
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  if (/(CriOS|FxiOS|EdgiOS)/i.test(ua)) return true;
  if (/Macintosh/i.test(ua) && /Mobile/i.test(ua)) return true;
  return false;
}

export default function middleware(request) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "") || "/";
  const ua = request.headers.get("user-agent") || "";

  if (path === "/app") {
    if (isIOS(ua)) {
      return Response.redirect(IOS_STORE, 307);
    }
    if (/Android/i.test(ua)) {
      return Response.redirect(ANDROID_STORE, 307);
    }
    return;
  }

  if (host === "pass.theloop-app.com" && path === "/") {
    return rewrite(new URL("/pass", request.url));
  }
}

export const config = {
  matcher: ["/", "/app", "/app/"],
};
// Google Wallet & Samsung Wallet pass token builders using native Web Crypto (zero dependencies).
import { EVENT, SESSIONS } from "../public/content.js";

const utf8 = new TextEncoder();

export function base64UrlEncode(input) {
  const bytes = typeof input === "string" ? utf8.encode(input) : input;
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function pemToDer(pem) {
  const clean = String(pem || "")
    .replace(/\\n/g, "\n")
    .replace(/-----BEGIN [^-]+-----/g, "")
    .replace(/-----END [^-]+-----/g, "")
    .replace(/\s+/g, "");
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function readDerTlv(bytes, offset) {
  if (offset + 2 > bytes.length) throw new Error("Truncated DER element");
  const tag = bytes[offset];
  const lenByte = bytes[offset + 1];
  let len = 0;
  let headerLen = 2;
  if ((lenByte & 0x80) === 0) {
    len = lenByte;
  } else {
    const numOctets = lenByte & 0x7f;
    if (numOctets === 0 || numOctets > 4 || offset + 2 + numOctets > bytes.length) {
      throw new Error("Unsupported DER length");
    }
    headerLen = 2 + numOctets;
    for (let i = 0; i < numOctets; i++) {
      len = (len << 8) | bytes[offset + 2 + i];
    }
  }
  const start = offset + headerLen;
  const end = start + len;
  if (end > bytes.length) throw new Error("DER length exceeds buffer");
  return { tag, headerLen, len, start, end };
}

export function extractSpkiFromCertDer(certDer) {
  const cert = readDerTlv(certDer, 0);
  const tbs = readDerTlv(certDer, cert.start);
  let pos = tbs.start;

  // Optional [0] EXPLICIT Version field in X.509 TBSCertificate
  if (pos < tbs.end && certDer[pos] === 0xa0) {
    pos = readDerTlv(certDer, pos).end;
  }

  // Walk past serialNumber, signature, issuer, validity, subject
  for (let i = 0; i < 5; i++) {
    pos = readDerTlv(certDer, pos).end;
  }

  const spki = readDerTlv(certDer, pos);
  return certDer.slice(pos, spki.end);
}

async function importPrivateKeyRS256(pem) {
  return crypto.subtle.importKey(
    "pkcs8",
    pemToDer(pem),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

async function importPublicKeyRsaOaep(pem) {
  const rawDer = pemToDer(pem);
  const isCert = /BEGIN CERTIFICATE/i.test(String(pem || ""));
  const spkiDer = isCert ? extractSpkiFromCertDer(rawDer) : rawDer;
  return crypto.subtle.importKey(
    "spki",
    spkiDer,
    { name: "RSA-OAEP", hash: "SHA-1" },
    false,
    ["encrypt"]
  );
}

async function signJws(headerObj, payloadString, privateKey) {
  const headerB64 = base64UrlEncode(JSON.stringify(headerObj));
  const payloadB64 = base64UrlEncode(payloadString);
  const signingInput = utf8.encode(`${headerB64}.${payloadB64}`);
  const sigBuf = await crypto.subtle.sign({ name: "RSASSA-PKCS1-v1_5" }, privateKey, signingInput);
  return `${headerB64}.${payloadB64}.${base64UrlEncode(new Uint8Array(sigBuf))}`;
}

export function isGoogleWalletConfigured(env) {
  return Boolean(
    env?.GOOGLE_WALLET_ISSUER_ID &&
      env?.GOOGLE_WALLET_SA_EMAIL &&
      env?.GOOGLE_WALLET_SA_PRIVATE_KEY
  );
}

export function isSamsungWalletConfigured(env) {
  return Boolean(
    env?.SAMSUNG_WALLET_PARTNER_ID &&
      env?.SAMSUNG_WALLET_CARD_ID &&
      env?.SAMSUNG_WALLET_CERT_ID &&
      env?.SAMSUNG_WALLET_PRIVATE_KEY &&
      env?.SAMSUNG_WALLET_SAMSUNG_PUBLIC_KEY
  );
}

function getSessionText(sessionId, lang = "en") {
  const found = SESSIONS.find((s) => s.id === sessionId) || SESSIONS[0];
  return found.shortLabel?.[lang] || found.label?.[lang] || sessionId;
}

export async function buildGoogleWalletUrl(reg, env, requestOrigin) {
  const issuerId = String(env.GOOGLE_WALLET_ISSUER_ID).trim();
  const classSuffix = String(env.GOOGLE_WALLET_CLASS_SUFFIX || "gi_openhouse_2027").trim();
  const classId = `${issuerId}.${classSuffix}`;
  const objectId = `${issuerId}.gi2027_${String(reg.code).toLowerCase()}`;
  const sessionLabel = getSessionText(reg.session, "en");

  const eventClass = {
    id: classId,
    issuerName: "Global Health Innovation Major",
    reviewStatus: "UNDER_REVIEW",
    eventName: {
      defaultValue: { language: "en-US", value: "GI Open House 2027" },
    },
    venue: {
      name: { defaultValue: { language: "en-US", value: EVENT.shortVenue.en } },
      address: { defaultValue: { language: "en-US", value: EVENT.address.en } },
    },
    hexBackgroundColor: "#2a5178",
  };

  if (EVENT.startsAt && !Number.isNaN(Date.parse(EVENT.startsAt))) {
    eventClass.dateTime = { start: EVENT.startsAt };
  }

  const eventObject = {
    id: objectId,
    classId,
    state: "ACTIVE",
    ticketHolderName: reg.name,
    ticketNumber: reg.code,
    hexBackgroundColor: "#2a5178",
    barcode: {
      type: "QR_CODE",
      value: reg.code,
      alternateText: reg.code,
    },
    textModulesData: [
      { id: "entry_group", header: "ENTRY GROUP", body: sessionLabel },
      { id: "group_size", header: "GROUP SIZE", body: `${reg.guests} visitor(s)` },
      { id: "check_in", header: "CHECK-IN", body: "GI Check-In Desk" },
      { id: "event_date", header: "DATE", body: EVENT.dateText.en },
    ],
  };

  const claims = {
    iss: String(env.GOOGLE_WALLET_SA_EMAIL).trim(),
    aud: "google",
    typ: "savetowallet",
    iat: Math.floor(Date.now() / 1000),
    origins: requestOrigin ? [requestOrigin] : [],
    payload: {
      eventTicketClasses: [eventClass],
      eventTicketObjects: [eventObject],
    },
  };

  const privateKey = await importPrivateKeyRS256(env.GOOGLE_WALLET_SA_PRIVATE_KEY);
  const jwt = await signJws({ alg: "RS256", typ: "JWT" }, JSON.stringify(claims), privateKey);
  return `https://pay.google.com/gp/v/save/${jwt}`;
}

export async function buildSamsungWalletUrl(reg, env) {
  const nowMs = Date.now();
  const lang = reg.lang === "th" ? "th" : "en";
  const sessionLabel = getSessionText(reg.session, "en");

  const cardPayload = {
    card: {
      type: "ticket",
      subType: "entrances",
      data: [
        {
          refId: `gi2027-${reg.code}`,
          createdAt: nowMs,
          updatedAt: nowMs,
          language: lang,
          attributes: {
            title: "GI Open House 2027",
            subtitle1: sessionLabel,
            subtitle2: `${reg.name} · Group of ${reg.guests}`,
            eventId: "GI-OH-2027",
            orderId: reg.code,
            barcode: {
              value: reg.code,
              serialType: "QRCODE",
              ptFormat: "QRCODE",
              ptSubFormat: "QR_CODE",
              errorCorrectionLevel: "M",
            },
            location: {
              name: EVENT.shortVenue.en,
              address: EVENT.address.en,
            },
          },
        },
      ],
    },
  };

  // Encrypt inner JWE (RSA-OAEP + A128GCM)
  const jweHeaderB64 = base64UrlEncode(JSON.stringify({ alg: "RSA-OAEP", enc: "A128GCM" }));
  const cekBytes = crypto.getRandomValues(new Uint8Array(16));
  const ivBytes = crypto.getRandomValues(new Uint8Array(12));

  const [samsungPubKey, aesKey, partnerPrivKey] = await Promise.all([
    importPublicKeyRsaOaep(env.SAMSUNG_WALLET_SAMSUNG_PUBLIC_KEY),
    crypto.subtle.importKey("raw", cekBytes, { name: "AES-GCM" }, false, ["encrypt"]),
    importPrivateKeyRS256(env.SAMSUNG_WALLET_PRIVATE_KEY),
  ]);

  const [wrappedCekBuf, sealedBuf] = await Promise.all([
    crypto.subtle.encrypt({ name: "RSA-OAEP" }, samsungPubKey, cekBytes),
    crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: ivBytes,
        additionalData: utf8.encode(jweHeaderB64),
        tagLength: 128,
      },
      aesKey,
      utf8.encode(JSON.stringify(cardPayload))
    ),
  ]);

  const sealedBytes = new Uint8Array(sealedBuf);
  const ciphertext = sealedBytes.slice(0, -16);
  const authTag = sealedBytes.slice(-16);

  const jweCompact = [
    jweHeaderB64,
    base64UrlEncode(new Uint8Array(wrappedCekBuf)),
    base64UrlEncode(ivBytes),
    base64UrlEncode(ciphertext),
    base64UrlEncode(authTag),
  ].join(".");

  // Wrap JWE inside outer RS256 JWS per Samsung Wallet ATW v3 specification
  const cdata = await signJws(
    {
      alg: "RS256",
      cty: "CARD",
      ver: "3",
      certificateId: String(env.SAMSUNG_WALLET_CERT_ID).trim(),
      partnerId: String(env.SAMSUNG_WALLET_PARTNER_ID).trim(),
      utc: Date.now(),
    },
    jweCompact,
    partnerPrivKey
  );

  const baseUrl = String(env.SAMSUNG_WALLET_BASE_URL || "https://a.swallet.link/atw/v3").replace(/\/+$/, "");
  return `${baseUrl}/${encodeURIComponent(String(env.SAMSUNG_WALLET_CARD_ID).trim())}#Clip?cdata=${encodeURIComponent(cdata)}`;
}

// Voz para Yachay: lectura en voz alta (TTS) y dictado (reconocimiento de voz).
// En el celular usa los plugins nativos; en el navegador, la Web Speech API si existe.
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

const nativo = () => Capacitor.isNativePlatform();

// ---------- Hablar ----------
export async function hablar(texto: string, locale: string): Promise<void> {
  const limpio = texto.replace(/[«»“”"]/g, '');
  try {
    if (nativo()) {
      await TextToSpeech.speak({ text: limpio, lang: locale, rate: 1.0, pitch: 1.0, volume: 1.0, queueStrategy: 1 });
      return;
    }
    const ss = (window as any).speechSynthesis as SpeechSynthesis | undefined;
    if (!ss) return;
    await new Promise<void>((res) => {
      const u = new SpeechSynthesisUtterance(limpio);
      u.lang = locale;
      u.onend = () => res();
      u.onerror = () => res();
      ss.speak(u);
    });
  } catch {
    /* sin voz disponible: se ignora */
  }
}

export async function callar() {
  try {
    if (nativo()) await TextToSpeech.stop();
    else (window as any).speechSynthesis?.cancel();
  } catch {
    /* nada */
  }
}

// ---------- Escuchar ----------
export type ErrorVoz = 'sin_soporte' | 'sin_permiso' | 'no_entendi';

export async function puedeEscuchar(): Promise<boolean> {
  try {
    if (nativo()) return (await SpeechRecognition.available()).available;
    return !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  } catch {
    return false;
  }
}

let webRec: any = null;

/** Escucha una frase y devuelve el texto reconocido. Lanza ErrorVoz si falla. */
export async function escuchar(locale: string): Promise<string> {
  if (nativo()) {
    const disp = await SpeechRecognition.available().catch(() => ({ available: false }));
    if (!disp.available) throw 'sin_soporte' as ErrorVoz;
    let perm = await SpeechRecognition.checkPermissions();
    if (perm.speechRecognition !== 'granted') perm = await SpeechRecognition.requestPermissions();
    if (perm.speechRecognition !== 'granted') throw 'sin_permiso' as ErrorVoz;
    try {
      const r = await SpeechRecognition.start({ language: locale, maxResults: 1, partialResults: false, popup: false });
      const t = r.matches?.[0]?.trim();
      if (!t) throw 'no_entendi';
      return t;
    } catch (e) {
      if (e === 'sin_permiso') throw e;
      throw 'no_entendi' as ErrorVoz;
    }
  }

  const Rec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!Rec) throw 'sin_soporte' as ErrorVoz;
  return new Promise<string>((res, rej) => {
    const rec = new Rec();
    webRec = rec;
    rec.lang = locale;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let ok = false;
    rec.onresult = (ev: any) => {
      ok = true;
      res(String(ev.results[0][0].transcript || '').trim());
    };
    rec.onerror = (ev: any) => rej((ev.error === 'not-allowed' ? 'sin_permiso' : 'no_entendi') as ErrorVoz);
    rec.onend = () => {
      webRec = null;
      if (!ok) rej('no_entendi' as ErrorVoz);
    };
    rec.start();
  });
}

export async function dejarDeEscuchar() {
  try {
    if (nativo()) await SpeechRecognition.stop();
    else webRec?.stop();
  } catch {
    /* nada */
  }
}

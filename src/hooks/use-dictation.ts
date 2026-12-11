'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { toast } from 'sonner';

/** The part of the browser's speech-to-text (Web Speech API) we use. TypeScript has no type for it yet. */
interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: SpeechRecognitionResultList }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionCtor = new () => Recognition;

const recognitionCtor = (): RecognitionCtor | undefined => {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const noSubscribe = () => () => {};

/**
 * Voice typing: the person speaks and the words come back as text.
 * Free, done by the browser itself (Chrome, Edge, Safari); not in Firefox, where `supported` is false.
 * Stops on its own after a pause. Needs the internet: the browser's speech service does the work.
 */
export function useDictation() {
  const supported = useSyncExternalStore(noSubscribe, () => !!recognitionCtor(), () => false);
  const [listening, setListening] = useState(false);
  const rec = useRef<Recognition | null>(null);

  useEffect(() => () => rec.current?.abort(), []);

  /** Stop listening and keep what was heard. */
  const stop = useCallback(() => rec.current?.stop(), []);
  /** Stop listening and drop anything not yet passed on (e.g. the question was just sent). */
  const cancel = useCallback(() => rec.current?.abort(), []);

  /** Start listening. `onText` gets everything heard so far, again after each new word. */
  const start = useCallback((onText: (spoken: string) => void) => {
    const Ctor = recognitionCtor();
    if (!Ctor || rec.current) return;
    if (!navigator.onLine) return void toast.error('You’re offline. Voice typing needs the internet.');
    const r = new Ctor();
    r.lang = navigator.language?.toLowerCase().startsWith('hi') ? 'hi-IN' : 'en-IN';
    r.interimResults = true;
    r.continuous = false;
    r.onresult = (e) => {
      let said = '';
      for (let i = 0; i < e.results.length; i++) said += e.results[i][0].transcript;
      onText(said.trim());
    };
    r.onerror = (e) => {
      if (e.error === 'not-allowed') toast.error('Allow the microphone for RepUp in your browser settings to use voice typing.');
      else if (e.error === 'service-not-allowed') toast.error('Voice typing isn’t available in this browser. Please type instead.');
      else if (e.error === 'network') toast.error('Voice typing needs the internet. Please try again.');
      else if (e.error === 'no-speech') toast('Didn’t hear anything. Tap the mic and speak.');
      else if (e.error !== 'aborted') toast.error('Voice typing stopped. Please try again.');
    };
    r.onend = () => {
      rec.current = null;
      setListening(false);
    };
    rec.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      rec.current = null;
    }
  }, []);

  return { supported, listening, start, stop, cancel };
}

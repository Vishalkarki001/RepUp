'use client';

import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowUp, BotMessageSquare, History, Loader2, Mic, SquarePen, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useDictation } from '@/hooks/use-dictation';
import { COACH_DAILY, MAX_QUESTION } from '@/lib/coach';
import { useAppState } from '@/lib/store';
import { cn } from '@/lib/utils';
import { confirmDialog } from './Confirm';
import { Modal } from './Modal';

interface Msg {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatSummary {
  id: string;
  /** Its first question. */
  title: string;
  lastAt: string;
}

/** A new chat's id (a random UUID; also works where crypto.randomUUID is missing). */
function newChatId(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** "Today, 4:30 pm", "Yesterday", "8 Dec" for the History list. */
function whenLabel(iso: string): string {
  const d = new Date(iso);
  const day = (x: Date) => x.toDateString();
  const now = new Date();
  const yesterday = new Date(now.getTime() - 86_400_000);
  if (day(d) === day(now)) return `Today, ${d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}`;
  if (day(d) === day(yesterday)) return 'Yesterday';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...(d.getFullYear() !== now.getFullYear() && { year: 'numeric' }) });
}

/** Ideas to start with, by the mode the person uses most. */
const STARTERS: Record<string, string[]> = {
  workout: ['Why is my bench press stuck?', 'How much protein should I eat?', 'What should I improve this week?'],
  running: ['How do I run 5 km without stopping?', 'How can I run faster?', 'What should I eat before a run?'],
  food: ['How do I get enough protein as a vegetarian?', 'Is my calorie target right?', 'Healthy Indian snacks for fat loss?'],
};

/** **bold** and "- " bullets, the only formatting the coach uses. */
function Rich({ text }: { text: string }) {
  const bold = (line: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') && part.endsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>));
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`u${out.length}`} className="my-1 list-disc space-y-1 pl-5">{list.map((l, i) => <li key={i}>{bold(l)}</li>)}</ul>);
    list = [];
  };
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*[-•*]\s+(.*)$/);
    if (m) list.push(m[1]);
    else {
      flush();
      if (line.trim()) out.push(<p key={`p${out.length}`}>{bold(line)}</p>);
    }
  }
  flush();
  return <div className="flex flex-col gap-1.5">{out}</div>;
}

/**
 * "Ask Coach": a chat with RepUp's AI coach about training, running and food.
 * It sees a summary of the person's own data, answers only fitness questions,
 * and allows 20 questions a day. Only they see their chats.
 * Opening it always starts a new chat; History (top) lists earlier chats to
 * open and continue, New chat (top) starts over.
 */
export function CoachSheet({ onClose }: { onClose: () => void }) {
  const { settings } = useAppState();
  const [chatId, setChatId] = useState(newChatId);
  /** null while an earlier chat is loading. */
  const [msgs, setMsgs] = useState<Msg[] | null>([]);
  const [view, setView] = useState<'chat' | 'history'>('chat');
  /** History list; null while loading. */
  const [chats, setChats] = useState<ChatSummary[] | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [ready, setReady] = useState(true);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  /** The latest chat or list asked for, so a slow answer for an older one is ignored. */
  const latest = useRef(0);
  const voice = useDictation();

  useEffect(() => {
    fetch('/api/coach', { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { left: number; ready: boolean }) => {
        setLeft(d.left);
        setReady(d.ready);
      })
      .catch(() => {
        if (!navigator.onLine) toast.error('You’re offline. Coach needs the internet.');
      });
  }, []);

  useEffect(() => {
    if (view === 'chat') end.current?.scrollIntoView({ block: 'end' });
  }, [msgs, view]);

  const newChat = () => {
    latest.current++;
    voice.cancel();
    setChatId(newChatId());
    setMsgs([]);
    setText('');
    setView('chat');
  };

  const showHistory = async () => {
    const token = ++latest.current;
    voice.cancel();
    setView('history');
    setChats(null);
    try {
      const res = await fetch('/api/coach?chats=1', { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      const d = (await res.json()) as { chats: ChatSummary[] };
      if (token === latest.current) setChats(d.chats);
    } catch {
      if (token !== latest.current) return;
      setChats([]);
      toast.error(navigator.onLine ? 'Couldn’t load your chats. Please try again.' : 'You’re offline. Coach needs the internet.');
    }
  };

  const openChat = async (id: string) => {
    const token = ++latest.current;
    setChatId(id);
    setMsgs(null);
    setText('');
    setView('chat');
    try {
      const res = await fetch(`/api/coach?chat=${id}`, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      const d = (await res.json()) as { messages: Msg[] };
      if (token === latest.current) setMsgs(d.messages.map((m) => ({ role: m.role, content: m.content })));
    } catch {
      if (token !== latest.current) return;
      toast.error(navigator.onLine ? 'Couldn’t open that chat. Please try again.' : 'You’re offline. Coach needs the internet.');
      void showHistory();
    }
  };

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    if (!navigator.onLine) return void toast.error('You’re offline. Coach needs the internet.');
    voice.cancel(); // a late word must not land in the emptied box
    setBusy(true);
    setText('');
    setMsgs((m) => [...(m ?? []), { role: 'user', content: q }, { role: 'assistant', content: '' }]);
    try {
      const res = await fetch('/api/coach', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, chat: chatId }) });
      if (!res.ok || !res.body) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Couldn’t reach Coach. Please try again.');
      }
      const leftHeader = res.headers.get('X-Coach-Left');
      if (leftHeader !== null) setLeft(Number(leftHeader));
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        const now = answer;
        setMsgs((m) => (m ? [...m.slice(0, -1), { role: 'assistant', content: now }] : m));
      }
    } catch (e) {
      setMsgs((m) => (m ? m.slice(0, -2) : m)); // take the question back out
      setText(q);
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const deleteChat = async () => {
    if (!(await confirmDialog({ title: 'Delete this chat?', message: 'Its messages with Coach are deleted. This can’t be undone.', confirmLabel: 'Delete', danger: true }))) return;
    const res = await fetch(`/api/coach?chat=${chatId}`, { method: 'DELETE' }).catch(() => null);
    if (!res?.ok) return void toast.error('Couldn’t delete the chat. Please try again.');
    newChat();
  };

  /** Mic button: speak and the words are typed into the box (after anything already there), ready to check and send. */
  const talk = () => {
    if (voice.listening) return voice.stop();
    const before = text.trimEnd();
    voice.start((said) => setText(`${before}${before && said ? ' ' : ''}${said}`.slice(0, MAX_QUESTION)));
  };

  const starters = STARTERS[settings.mode] ?? STARTERS.workout;
  const out = left !== null && left <= 0;
  const fresh = view === 'chat' && msgs !== null && msgs.length === 0;

  return (
    <Modal
      title="Ask Coach"
      description="Training, running and food help, based on your own data"
      onClose={onClose}
      className="sm:h-[80dvh] max-sm:h-[92dvh]"
      actions={
        <>
          <Button
            variant={view === 'history' ? 'secondary' : 'ghost'}
            size="icon-sm"
            onClick={() => (view === 'history' ? setView('chat') : void showHistory())}
            disabled={busy}
            aria-label="Your earlier chats"
            aria-pressed={view === 'history'}
            title="History"
          >
            <History />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={newChat} disabled={busy || fresh} aria-label="New chat" title="New chat">
            <SquarePen />
          </Button>
        </>
      }
      footer={
        view === 'chat' ? (
          <form
            className="flex flex-col gap-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              void ask(text);
            }}
          >
            <div className="flex items-end gap-2">
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, MAX_QUESTION))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void ask(text);
                  }
                }}
                placeholder={out ? 'No questions left today' : voice.listening ? 'Listening… speak now' : 'Ask about training, running or food'}
                aria-label="Your question"
                rows={1}
                disabled={out || !ready || msgs === null}
                readOnly={voice.listening}
                className="max-h-32 min-h-11 resize-none text-base"
              />
              {voice.supported && ready && (
                <Button
                  type="button"
                  size="icon"
                  variant={voice.listening ? 'default' : 'outline'}
                  className={cn('size-11 shrink-0 rounded-full', voice.listening && 'animate-pulse')}
                  disabled={busy || out || msgs === null}
                  onClick={talk}
                  aria-label={voice.listening ? 'Stop voice typing' : 'Speak your question'}
                  aria-pressed={voice.listening}
                >
                  <Mic />
                </Button>
              )}
              <Button type="submit" size="icon" className="size-11 shrink-0 rounded-full" disabled={!text.trim() || busy || out || !ready || msgs === null} aria-label="Send">
                {busy ? <Loader2 className="animate-spin" /> : <ArrowUp />}
              </Button>
            </div>
            <p className="text-center text-[11px] text-muted-foreground">
              {left !== null && `${left} of ${COACH_DAILY} questions left today · `}General fitness advice, not medical advice
            </p>
          </form>
        ) : undefined
      }
    >
      {view === 'history' ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" className="-ml-2 h-8" onClick={() => setView('chat')}>
              <ArrowLeft /> Back
            </Button>
            <p className="text-sm font-semibold">Your chats</p>
          </div>
          {chats === null ? (
            <div className="flex justify-center py-10">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
          ) : chats.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No chats yet. Ask Coach something and it shows up here.</p>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {chats.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => void openChat(c.id)}
                    className={cn(
                      'flex w-full flex-col gap-0.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                      c.id === chatId && 'border-primary/50 bg-accent/50',
                    )}
                  >
                    <span className="line-clamp-2 text-sm font-medium [overflow-wrap:anywhere]">{c.title}</span>
                    <span className="text-xs text-muted-foreground">{whenLabel(c.lastAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : msgs === null ? (
        <div className="flex flex-1 items-center justify-center py-10">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      ) : msgs.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
            <BotMessageSquare className="size-7" />
          </span>
          <div>
            <p className="text-base font-semibold">Hi, I’m your RepUp Coach</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {ready ? 'I can see your workouts, runs and food, so my answers fit you. Ask in English, Hindi or Hinglish.' : 'Coach isn’t switched on yet. Please check back soon.'}
            </p>
          </div>
          {ready && (
            <div className="flex w-full flex-col gap-2">
              {starters.map((s) => (
                <Button key={s} variant="outline" className="h-auto justify-start py-2.5 text-left whitespace-normal" disabled={busy || out} onClick={() => void ask(s)}>
                  {s}
                </Button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" className="-my-1 h-7 text-xs text-muted-foreground" onClick={() => void deleteChat()} disabled={busy}>
              <Trash2 /> Delete chat
            </Button>
          </div>
          {msgs.map((m, i) => (
            <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed [overflow-wrap:anywhere]',
                  m.role === 'user' ? 'rounded-br-md bg-primary text-primary-foreground whitespace-pre-wrap' : 'rounded-bl-md bg-muted',
                )}
              >
                {m.role === 'user' ? (
                  m.content
                ) : m.content ? (
                  <Rich text={m.content} />
                ) : (
                  <span className="flex items-center gap-1.5 text-muted-foreground" aria-label="Coach is typing">
                    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-current" />
                  </span>
                )}
              </div>
            </div>
          ))}
          <div ref={end} />
        </div>
      )}
    </Modal>
  );
}

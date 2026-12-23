import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';

interface OtpInputProps {
  /** Mã đã nhập theo vị trí ô; ô trống là dấu cách (bỏ cách ở cuối). Đủ mã = `length` chữ số liền. */
  value: string;
  onChange: (value: string) => void;
  length: number;
  label: string;
  invalid?: boolean;
}

/**
 * Ô nhập mã OTP dạng `length` ô một chữ số, theo prototype AUTH-03 (`.otp`, nhãn "Số 1"…"Số 6").
 * - Gõ một số → sang ô kế; Backspace ở ô trống → về ô trước; mũi tên trái/phải để di chuyển.
 * - Dán cả mã, hoặc điện thoại tự điền `one-time-code` vào ô đầu → chia đều vào các ô.
 */
export function OtpInput({ value, onChange, length, label, invalid }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => (value[i] ?? '').trim());
  const emit = (next: string[]) =>
    onChange(
      next
        .map((x) => x || ' ')
        .join('')
        .trimEnd(),
    );
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus();

  function fill(from: number, input: string) {
    const typed = input.replace(/\D/g, '');
    if (!typed) return;
    const next = digits.slice();
    for (let k = 0; k < typed.length && from + k < length; k++) next[from + k] = typed[k]!;
    emit(next);
    focus(from + typed.length);
  }

  function onKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const next = digits.slice();
      if (next[i]) next[i] = '';
      else if (i > 0) {
        next[i - 1] = '';
        focus(i - 1);
      }
      emit(next);
    } else if (e.key === 'ArrowLeft') focus(i - 1);
    else if (e.key === 'ArrowRight') focus(i + 1);
  }

  function onPaste(i: number, e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    fill(i, e.clipboardData.getData('text'));
  }

  return (
    <div role="group" aria-label={label} className="grid grid-cols-6 gap-2">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          aria-label={`Số ${i + 1}`}
          aria-invalid={invalid || undefined}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          // Ô đầu nhận cả mã khi điện thoại tự điền; các ô khác 1 ký tự
          maxLength={i === 0 ? length : 1}
          value={d}
          onChange={(e) => {
            const typed = e.target.value.replace(/\D/g, '');
            if (!typed) {
              const next = digits.slice();
              next[i] = '';
              emit(next);
            } else if (d && typed.length === 2) {
              // Ô đầu đang có số mà gõ thêm: lấy số vừa gõ, không coi là dán mã
              fill(i, typed.startsWith(d) ? typed.slice(1) : typed.slice(0, 1));
            } else fill(i, typed);
          }}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={(e) => onPaste(i, e)}
          onFocus={(e) => e.target.select()}
          className="border-line bg-surface rounded-control focus:outline-brand aria-invalid:border-error h-14 min-h-11 w-full border text-center text-2xl font-semibold focus:outline-2"
        />
      ))}
    </div>
  );
}

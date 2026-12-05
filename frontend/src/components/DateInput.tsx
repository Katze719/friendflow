import { CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { parseDateKey, toDateKey } from "../lib/date";
import { formatDate, parseDisplayDate } from "../lib/format";
import MonthCalendar from "./MonthCalendar";

interface DateInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  "aria-label"?: string;
  min?: string;
  required?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  commitOnBlur?: boolean;
}

export default function DateInput({ value, onChange, min, commitOnBlur, ...inputProps }: DateInputProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<{ text: string; date: string } | null>(null);
  const [month, setMonth] = useState<Date | null>(null);
  const [showError, setShowError] = useState(false);
  const picker = useRef<HTMLDialogElement>(null);
  const text = draft?.date === value ? draft.text : formatDate(value);
  const parsed = parseDisplayDate(text);
  const pickerLabel = t("calendar.grid.pickDate");
  let validationMessage = "";
  if (text && !parsed) {
    validationMessage = t("common.invalidDate");
  } else if (min && parsed && parsed < min) {
    validationMessage = t("common.earliestDate", { date: formatDate(min) });
  }

  useEffect(() => {
    const dialog = picker.current;
    if (month && dialog && !dialog.open) dialog.showModal();
  }, [month]);

  return (
    <div className="min-w-0">
      <div className="relative">
        <input
          {...inputProps}
          ref={(input) => { input?.setCustomValidity(validationMessage); }}
          type="text"
          className="input pr-11 tabular-nums"
          autoComplete="off"
          placeholder={t("common.dateFormat")}
          value={text}
          onChange={(event) => {
            const text = event.target.value;
            const date = parseDisplayDate(text) ?? "";
            setShowError(false);
            setDraft({ text, date: commitOnBlur ? value : date });
            if (!commitOnBlur) onChange(date);
          }}
          onBlur={() => {
            setShowError(Boolean(validationMessage));
            if (commitOnBlur && !validationMessage) {
              setDraft(null);
              onChange(parsed ?? "");
            }
          }}
          aria-invalid={showError && validationMessage ? true : undefined}
        />
        <button
          type="button"
          className="btn-ghost absolute inset-y-0 right-0 px-3"
          aria-label={pickerLabel}
          aria-haspopup="dialog"
          disabled={inputProps.disabled}
          onClick={() => setMonth(parseDateKey(value || min || "") ?? new Date())}
        >
          <CalendarDays className="h-4 w-4" />
        </button>
      </div>
      {showError && validationMessage && (
        <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">{validationMessage}</p>
      )}
      {month && (
        <dialog
          ref={picker}
          aria-label={pickerLabel}
          onClose={() => setMonth(null)}
          className="card m-auto w-[calc(100%-2rem)] max-w-sm p-4 backdrop:bg-slate-950/50"
        >
          <MonthCalendar
            month={month}
            onMonthChange={setMonth}
            selected={parseDateKey(value)}
            min={min}
            compact
            onSelectDay={(day) => {
              setDraft(null);
              setShowError(false);
              onChange(toDateKey(day));
              picker.current?.close();
            }}
          />
          <button type="button" className="btn-ghost mt-3" onClick={() => picker.current?.close()}>
            {t("common.close")}
          </button>
        </dialog>
      )}
    </div>
  );
}

export function DateTimeInput({ value, onChange, ...inputProps }: DateInputProps) {
  const { t } = useTranslation();
  const [date, time = ""] = value.split("T");

  return (
    <div className="flex flex-wrap gap-2">
      <div className="min-w-0 flex-[2_1_10rem]">
        <DateInput {...inputProps} value={date} onChange={(date) => onChange(`${date}T${time}`)} />
      </div>
      <input
        type="time"
        className="input min-w-0 flex-1 basis-32 tabular-nums"
        aria-label={t("common.time")}
        value={time}
        required={inputProps.required}
        disabled={inputProps.disabled}
        onChange={(event) => onChange(`${date}T${event.target.value}`)}
      />
    </div>
  );
}

"use client";

import type { ChangeEvent } from "react";
import { useRef, useState } from "react";
import { formatNumberWithCommas, parseNumber } from "@/lib/formatMoney";

type SalaryInputProps = {
  defaultValue: number;
};

function countDigits(value: string) {
  return value.replace(/\D/g, "").length;
}

function findCursorFromDigitIndex(value: string, digitIndex: number) {
  if (digitIndex <= 0) {
    return 0;
  }

  let seenDigits = 0;

  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index])) {
      seenDigits += 1;
    }

    if (seenDigits === digitIndex) {
      return index + 1;
    }
  }

  return value.length;
}

export default function SalaryInput({ defaultValue }: SalaryInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [displayValue, setDisplayValue] = useState(formatNumberWithCommas(defaultValue));
  const [numericValue, setNumericValue] = useState(String(defaultValue));

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    const selectionStart = event.target.selectionStart ?? rawValue.length;
    const digitsBeforeCursor = countDigits(rawValue.slice(0, selectionStart));
    const nextNumericValue = parseNumber(rawValue);

    if (rawValue.trim() === "") {
      setDisplayValue("");
      setNumericValue("");
      return;
    }

    const nextDisplayValue = formatNumberWithCommas(nextNumericValue);

    setDisplayValue(nextDisplayValue);
    setNumericValue(String(nextNumericValue));

    requestAnimationFrame(() => {
      const input = inputRef.current;

      if (!input) {
        return;
      }

      const nextCursor = findCursorFromDigitIndex(nextDisplayValue, digitsBeforeCursor);
      input.setSelectionRange(nextCursor, nextCursor);
    });
  };

  return (
    <>
      <input type="hidden" name="salary" value={numericValue} />
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        pattern="[0-9,]*"
        autoComplete="off"
        value={displayValue}
        onChange={handleChange}
        placeholder="예: 84,000,000"
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-lg font-semibold text-ink outline-none transition focus:border-ocean focus:ring-4 focus:ring-teal-100"
      />
    </>
  );
}

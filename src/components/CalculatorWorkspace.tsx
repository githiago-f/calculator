import { useMemo, useState } from "react";
import type { CalculatorDefinition } from "../App";
export type Calculator = CalculatorDefinition;

export default function CalculatorWorkspace({ calculator }: { calculator: CalculatorDefinition }) {
  const [values, setValues] = useState<Record<string, number>>(() => Object.fromEntries(calculator.fields.map((field) => [field.id, field.initial])));
  const result = useMemo(() => calculator.calculate(values), [calculator, values]);
  return <section className="mx-auto max-w-xl px-5 pb-20 pt-18 sm:px-8 sm:pt-24"><header className="mb-10"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9b9ca0]">{calculator.category}</p><h1 className="mt-3 text-4xl font-semibold tracking-[-0.055em]">{calculator.name}</h1><p className="mt-2 text-sm text-[#8e8f94]">{calculator.description}</p></header><div className="space-y-5">{calculator.fields.map((field) => <label key={field.id} className="block"><span className="mb-2 block text-xs font-semibold text-[#65666b]">{field.label}</span><div className="flex h-14 items-center border-b border-[#dcdcdf]"><input type="number" value={values[field.id]} onChange={(event) => setValues((current) => ({ ...current, [field.id]: Number(event.target.value) }))} className="min-w-0 flex-1 bg-transparent text-2xl font-medium tracking-[-0.04em] outline-none"/><span className="font-mono text-xs text-[#a1a2a6]">{field.unit}</span></div></label>)}</div><div className="mt-14 border-t border-[#202126] pt-5"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#98999d]">Resultado</p><output className="mt-3 block text-5xl font-semibold tracking-[-0.065em] sm:text-6xl">{result}</output></div></section>;
}

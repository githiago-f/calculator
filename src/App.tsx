import { useMemo, useState } from "react";
import CalculatorLibrary from "./components/CalculatorLibrary";
import CalculatorWorkspace, { type Calculator } from "./components/CalculatorWorkspace";

export type Field = { id: string; label: string; unit?: string; initial: number };
export type CalculatorDefinition = Calculator & { fields: Field[]; calculate: (values: Record<string, number>) => string };

// Modelo simples: para adicionar uma página, defina nome, tipo, campos e a função de cálculo.
export const calculators: CalculatorDefinition[] = [
  { id: "imc", name: "IMC", category: "Saúde", description: "Peso e altura", fields: [{ id: "peso", label: "Peso", unit: "kg", initial: 70 }, { id: "altura", label: "Altura", unit: "cm", initial: 170 }], calculate: ({ peso, altura }) => `${(peso / (altura / 100) ** 2).toFixed(1)} IMC` },
  { id: "tinta", name: "Tinta", category: "Construção", description: "Litros para pintar uma área", fields: [{ id: "area", label: "Área", unit: "m²", initial: 45 }], calculate: ({ area }) => `${(area / 10).toFixed(1)} L` },
  { id: "concreto", name: "Concreto", category: "Construção", description: "Volume de uma laje", fields: [{ id: "area", label: "Área", unit: "m²", initial: 30 }, { id: "espessura", label: "Espessura", unit: "cm", initial: 10 }], calculate: ({ area, espessura }) => `${(area * (espessura / 100)).toFixed(2)} m³` },
  { id: "peso", name: "Peso", category: "Conversão", description: "Quilos para libras", fields: [{ id: "valor", label: "Quilos", unit: "kg", initial: 1 }], calculate: ({ valor }) => `${(valor * 2.20462).toFixed(2)} lb` },
  { id: "temperatura", name: "Temperatura", category: "Conversão", description: "Celsius para Fahrenheit", fields: [{ id: "valor", label: "Celsius", unit: "°C", initial: 20 }], calculate: ({ valor }) => `${((valor * 9) / 5 + 32).toFixed(1)} °F` },
  { id: "velocidade", name: "Velocidade", category: "Física", description: "Distância por tempo", fields: [{ id: "distancia", label: "Distância", unit: "km", initial: 10 }, { id: "tempo", label: "Tempo", unit: "h", initial: 1 }], calculate: ({ distancia, tempo }) => `${(distancia / tempo).toFixed(1)} km/h` },
];

export default function App() {
  const [openTabs, setOpenTabs] = useState<CalculatorDefinition[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const active = useMemo(() => openTabs.find((item) => item.id === activeId) ?? null, [activeId, openTabs]);
  const open = (calculator: CalculatorDefinition) => { setOpenTabs((tabs) => tabs.some((tab) => tab.id === calculator.id) ? tabs : [...tabs, calculator]); setActiveId(calculator.id); };
  const close = (id: string) => setOpenTabs((tabs) => { const next = tabs.filter((tab) => tab.id !== id); if (id === activeId) setActiveId(next.at(-1)?.id ?? null); return next; });
  const togglePin = (id: string) => setPinnedIds((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);

  return <main className="min-h-screen bg-[#fbfbfa] text-[#202126]"><nav className="sticky top-0 z-20 border-b border-[#e8e8e8] bg-[#fbfbfa]/95 backdrop-blur"><div className="mx-auto flex h-15 max-w-5xl items-center gap-4 px-5 sm:px-8"><button onClick={() => setActiveId(null)} className="font-mono text-sm font-medium tracking-[-0.06em]">calcu<span className="text-[#a4a5a9]">lar</span></button><div className="h-4 w-px bg-[#dedee0]"/><div className="flex min-w-0 flex-1 gap-1 overflow-x-auto py-2 [scrollbar-width:none]">{openTabs.length === 0 ? <span className="px-2 py-1 text-xs text-[#9c9da1]">Escolha uma calculadora para começar</span> : openTabs.map((tab) => <div key={tab.id} className={`group flex shrink-0 items-center rounded-lg text-xs ${activeId === tab.id ? "bg-white text-[#202126] shadow-sm" : "text-[#88898e]"}`}><button onClick={() => setActiveId(tab.id)} className="px-3 py-2 font-semibold">{tab.name}</button><button onClick={() => close(tab.id)} className="px-2 py-2 opacity-40 transition hover:opacity-100" aria-label={`Fechar ${tab.name}`}>×</button></div>)}</div></div></nav>{active ? <CalculatorWorkspace calculator={active} /> : <CalculatorLibrary calculators={calculators} pinnedIds={pinnedIds} onOpen={open} onTogglePin={togglePin} />}</main>;
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, Scale, Timer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TOOLS_SECTION } from "@/data/home/reference";
import { toFaDigits } from "@/lib/utils";

const MALE_CLASSES = [54, 58, 63, 68, 74, 80, 87];
const FEMALE_CLASSES = [46, 49, 53, 57, 62, 67, 73];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${toFaDigits(minutes)}:${toFaDigits(seconds).padStart(2, "۰")}`;
}

function RoundTimer() {
  const [roundSeconds, setRoundSeconds] = useState(120);
  const [restSeconds, setRestSeconds] = useState(60);
  const [timer, setTimer] = useState({ phase: "round" as "round" | "rest" | "done", remaining: 120, round: 1 });
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setTimer((current) => {
        if (current.remaining > 1) return { ...current, remaining: current.remaining - 1 };
        if (current.phase === "round" && current.round < 3) {
          return { phase: "rest", remaining: restSeconds, round: current.round };
        }
        if (current.phase === "rest") {
          return { phase: "round", remaining: roundSeconds, round: current.round + 1 };
        }
        return { phase: "done", remaining: 0, round: current.round };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [restSeconds, roundSeconds, running]);

  function reset(nextRound = roundSeconds, nextRest = restSeconds) {
    setRunning(false);
    setRoundSeconds(nextRound);
    setRestSeconds(nextRest);
    setTimer({ phase: "round", remaining: nextRound, round: 1 });
  }

  const { phase, remaining, round } = timer;
  const isRunning = running && phase !== "done";
  const phaseLabel = phase === "round" ? TOOLS_SECTION.timer.round : phase === "rest" ? TOOLS_SECTION.timer.rest : TOOLS_SECTION.timer.done;

  return (
    <Card className="border-slate-800 bg-slate-950 text-white shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Timer aria-hidden="true" className="size-5 text-[#F2A7AD]" />
          {TOOLS_SECTION.timer.title}
        </CardTitle>
        <CardDescription className="leading-7 text-slate-300">{TOOLS_SECTION.timer.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge className={phase === "rest" ? "bg-[#0047A0] text-white" : "bg-[#CD2E3A] text-white"}>
              {phaseLabel} {phase !== "done" ? toFaDigits(round) : ""}
            </Badge>
            <p dir="ltr" className="mt-3 text-6xl font-black tabular-nums tracking-tight">{formatTime(remaining)}</p>
          </div>
          <div className="flex gap-2">
            <Button type="button" size="lg" onClick={() => phase === "done" ? reset() : setRunning((value) => !value)} className="bg-white text-slate-950 hover:bg-slate-200">
              {isRunning ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              {isRunning ? TOOLS_SECTION.timer.pause : TOOLS_SECTION.timer.start}
            </Button>
            <Button type="button" size="lg" variant="outline" onClick={() => reset()} className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <RotateCcw aria-hidden="true" />
              {TOOLS_SECTION.timer.reset}
            </Button>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="round-length" className="text-slate-200">{TOOLS_SECTION.timer.roundLabel}</Label>
            <Select value={String(roundSeconds)} onValueChange={(value) => reset(Number(value), restSeconds)}>
              <SelectTrigger id="round-length" className="w-full border-white/20 bg-white/5 text-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="60">۱ دقیقه</SelectItem>
                <SelectItem value="90">۱:۳۰ دقیقه</SelectItem>
                <SelectItem value="120">۲ دقیقه</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="rest-length" className="text-slate-200">{TOOLS_SECTION.timer.restLabel}</Label>
            <Select value={String(restSeconds)} onValueChange={(value) => reset(roundSeconds, Number(value))}>
              <SelectTrigger id="rest-length" className="w-full border-white/20 bg-white/5 text-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="30">۳۰ ثانیه</SelectItem>
                <SelectItem value="60">۱ دقیقه</SelectItem>
                <SelectItem value="90">۱:۳۰ دقیقه</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function WeightClass() {
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("68");
  const result = useMemo(() => {
    const value = Number(weight.replace(",", "."));
    if (!Number.isFinite(value) || value < 30 || value > 200) return null;
    const classes = gender === "male" ? MALE_CLASSES : FEMALE_CLASSES;
    const limit = classes.find((item) => value <= item);
    return limit ? `زیر ${toFaDigits(limit)} کیلوگرم` : `بالای ${toFaDigits(classes[classes.length - 1])} کیلوگرم`;
  }, [gender, weight]);

  return (
    <Card className="border-slate-200 bg-white shadow-[0_20px_44px_-30px_rgba(15,23,42,0.4)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-slate-900">
          <Scale aria-hidden="true" className="size-5 text-[#0047A0]" />
          {TOOLS_SECTION.weight.title}
        </CardTitle>
        <CardDescription className="leading-7">{TOOLS_SECTION.weight.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="weight-gender">{TOOLS_SECTION.weight.genderLabel}</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger id="weight-gender" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">{TOOLS_SECTION.weight.male}</SelectItem>
                <SelectItem value="female">{TOOLS_SECTION.weight.female}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="body-weight">{TOOLS_SECTION.weight.weightLabel}</Label>
            <Input id="body-weight" inputMode="decimal" value={weight} onChange={(event) => setWeight(event.target.value)} className="h-10" />
          </div>
        </div>
        <div className="mt-6 rounded-2xl bg-[#0047A0]/5 p-5 text-center">
          <p className="text-xs font-bold text-slate-500">{TOOLS_SECTION.weight.resultLabel}</p>
          <p className="mt-2 text-2xl font-black text-[#0047A0]">{result ?? TOOLS_SECTION.weight.invalid}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function ReferenceTools() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <RoundTimer />
      <WeightClass />
    </div>
  );
}

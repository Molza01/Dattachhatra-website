"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

import { towerLevels, towerOverview, type TowerLevelId } from "@/data/tower-explorer";

import styles from "../sections/tower-explorer.module.css";
import { TowerModel } from "./tower-model";

const overviewYaw = 35;

function equivalentAngle(angle: number, near: number) {
  return angle + 360 * Math.round((near - angle) / 360);
}

export function TowerControls() {
  const [selected, setSelected] = useState<TowerLevelId | null>(null);
  const [preview, setPreview] = useState<TowerLevelId | null>(null);
  const [yaw, setYaw] = useState(overviewYaw);
  const model = useRef<HTMLDivElement>(null);
  const targetYaw = useRef(overviewYaw);
  const active = towerLevels.find((level) => level.id === selected);
  const details = active ?? towerOverview;

  function select(id: TowerLevelId | null) {
    if (id === selected) return;
    // Read only on input. CSS interpolates from the in-flight transform.
    const transform = model.current && getComputedStyle(model.current).transform;
    const matrix = transform && transform !== "none" ? new DOMMatrixReadOnly(transform) : null;
    const displayed = matrix
      ? equivalentAngle(Math.atan2(matrix.m31, matrix.m11) * 180 / Math.PI, targetYaw.current)
      : targetYaw.current;

    targetYaw.current = id ? displayed + 65 : equivalentAngle(overviewYaw, displayed);
    setYaw(targetYaw.current);
    setSelected(id);
    setPreview(null);
  }

  return (
    <div className={styles.composition}>
      <TowerModel modelRef={model} yaw={yaw} selected={selected} preview={preview} onSelect={select} onPreview={setPreview} />
      <div className={styles.controls} role="group" aria-label="Tower levels">
        {[...towerLevels].reverse().map((level) => (
          <button key={level.id} type="button" className={styles.control} aria-pressed={selected === level.id}
            aria-controls="tower-details" onClick={() => select(level.id)}>
            <span>{level.label}</span>
            <strong>{level.name}</strong>
          </button>
        ))}
        <button type="button" className={styles.reset} aria-controls="tower-details" onClick={() => select(null)}>
          <RotateCcw size={15} aria-hidden="true" />
          <span>Reset view <small>Building overview</small></span>
        </button>
      </div>
      <div id="tower-details" className={styles.details}>
        {[towerOverview, ...towerLevels].map((entry) => (
          <div className={styles.detailPanel} key={entry.heading} aria-hidden={entry !== details}>
            <p className={styles.eyebrow}>{entry.eyebrow}</p>
            <h2>{entry.heading}</h2>
            <p>{entry.description}</p>
          </div>
        ))}
        <p className="sr-only" role="status">{details.eyebrow}. {details.heading} {details.description}</p>
      </div>
    </div>
  );
}

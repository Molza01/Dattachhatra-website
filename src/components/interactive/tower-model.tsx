import type { CSSProperties, Ref } from "react";

import { towerLevels, type TowerLevelId } from "@/data/tower-explorer";

import styles from "../sections/tower-explorer.module.css";

const faces = ["front", "right", "back", "left"] as const;

function volume(width: number, depth: number, height: number, center: number) {
  return { "--w": width, "--d": depth, "--h": height, "--y": center } as CSSProperties;
}

function Solid({ width, depth, height, center, kind }: {
  width: number;
  depth: number;
  height: number;
  center: number;
  kind: "base" | "band" | "roof" | "core";
}) {
  return (
    <div className={styles.volume} style={volume(width, depth, height, center)} data-solid={kind}>
      {faces.map((face) => <span className={styles.face} data-face={face} key={face} />)}
      <span className={styles.cap} />
      <span className={styles.cap} data-bottom />
    </div>
  );
}

export function TowerModel({ modelRef, yaw, selected, preview, onSelect, onPreview }: {
  modelRef: Ref<HTMLDivElement>;
  yaw: number;
  selected: TowerLevelId | null;
  preview: TowerLevelId | null;
  onSelect: (id: TowerLevelId) => void;
  onPreview: (id: TowerLevelId | null) => void;
}) {
  const active = towerLevels.find((level) => level.id === selected);
  const style = {
    "--yaw": yaw + "deg",
    "--focus": active ? -active.center * 0.52 : 0,
    "--zoom": active ? 0.98 : 0.87,
  } as CSSProperties;

  return (
    <figure className={styles.figure}>
      <div className={styles.stage}>
        <span className={styles.viewIndicator}>{active?.label ?? "Building overview"}</span>
        <div className={styles.shadow} aria-hidden="true" />
        <div className={styles.perspective} aria-hidden="true">
          <div className={styles.model} style={style} ref={modelRef}>
            <Solid width={192} depth={137} height={9} center={142} kind="base" />
            <Solid width={179} depth={126} height={5} center={135} kind="band" />
            {towerLevels.map((level) => (
              <div className={styles.volume} style={volume(166, 114, level.height, level.center)}
                data-level={level.id} data-selected={selected === level.id} data-preview={preview === level.id} key={level.id}>
                {faces.map((face, index) => (
                  <div key={face} className={styles.face} data-face={face}
                    onClick={() => onSelect(level.id)}
                    onPointerEnter={(event) => { if (event.pointerType === "mouse") onPreview(level.id); }}
                    onPointerLeave={() => onPreview(null)}>
                    {level.id === "ground" && <span className={styles.sign}>RETAIL · SHOWROOMS</span>}
                    <div className={styles.glazing}>
                      {Array.from({ length: index % 2 === 0 ? 6 : 4 }, (_, bay) => (
                        <span className={styles.pane} key={bay}><i /></span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
            {[67, 17, -33, -83].map((center) => (
              <Solid width={170} depth={118} height={3} center={center} kind="band" key={center} />
            ))}
            <Solid width={174} depth={122} height={6} center={-135} kind="roof" />
            <Solid width={148} depth={96} height={3} center={-139} kind="band" />
            <Solid width={69} depth={48} height={12} center={-146} kind="core" />
          </div>
        </div>
      </div>
      <figcaption>Conceptual architectural model</figcaption>
    </figure>
  );
}

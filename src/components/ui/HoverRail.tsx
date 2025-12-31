import { useMemo, useRef } from "react";
import type { ProcessedWork } from "../../hooks/useWorks";
import { works } from "../../data/works";
import { css } from "../../../styled-system/css";

interface HoverRailProps {
  work: ProcessedWork | null;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function HoverRail({ work }: HoverRailProps) {
  const { minYear, maxYear, uniqueYears } = useMemo(() => {
    const years = works.map((item) => item.year);
    const distinct = Array.from(new Set(years)).sort((a, b) => a - b);
    return {
      minYear: Math.min(...years),
      maxYear: Math.max(...years),
      uniqueYears: distinct,
    };
  }, []);

  const lastProgressRef = useRef({ progress: 0, year: minYear });
  const progress = work
    ? clamp01((work.year - minYear) / (maxYear - minYear || 1))
    : null;

  const bufferPercent = 8;
  const positionWithinTrack = (value: number) =>
    bufferPercent + value * (100 - bufferPercent * 2);

  if (progress !== null && progress !== lastProgressRef.current.progress) {
    lastProgressRef.current = {
      progress,
      year: work?.year ?? lastProgressRef.current.year,
    };
  } else if (progress !== null && work?.year !== lastProgressRef.current.year) {
    lastProgressRef.current.year = work?.year ?? lastProgressRef.current.year;
  }

  return (
    <div
      className={css({
        position: "fixed",
        top: "50%",
        right: "2rem",
        transform: "translateY(-50%)",
        display: "flex",
        justifyContent: "center",
        width: "120px",
        height: "70vh",
        pointerEvents: "none",
      })}
    >
      <div
        className={css({
          position: "relative",
          width: "3px",
          height: "100%",
          borderRadius: "999px",
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.65))",
        })}
      >
        {uniqueYears.map((year) => {
          const ratio = clamp01((year - minYear) / (maxYear - minYear || 1));
          return (
            <div
              key={year}
              className={css({
                position: "absolute",
                left: "50%",
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "#fff",
                transform: "translate(-50%, -50%)",
                zIndex: 0,
                _after: {
                  display: "none",
                },
                "& span": {
                  display: "none",
                },
              })}
              style={{ top: `${positionWithinTrack(1 - ratio)}%` }}
            >
              <span>{year}</span>
            </div>
          );
        })}
        <div
          className={css({
            position: "absolute",
            left: "50%",
            width: "78px",
            height: "78px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.25)",
            transform: "translate(-50%, -50%)",
            opacity: 1,
            transition: "top 280ms cubic-bezier(0.4, 0.04, 0.24, 1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
            _after: {
              content: `''`,
              position: "absolute",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#fff",
            },
          })}
          style={{
            top: `${positionWithinTrack(1 - lastProgressRef.current.progress)}%`,
          }}
        >
          <span
            className={css({
              position: "relative",
              fontSize: "1.05rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#c20f37",
              zIndex: 1,
            })}
          >
            {lastProgressRef.current.year}
          </span>
        </div>
      </div>
    </div>
  );
}

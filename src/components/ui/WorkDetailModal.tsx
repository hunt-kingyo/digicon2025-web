import type { ProcessedWork } from "../../hooks/useWorks";
import fallbackDetailImage from "../../assets/thumbnails/fallback_image.png?url";
import { css } from "../../../styled-system/css";

const detailImageModules = import.meta.glob(
  "../../assets/images/*.{png,jpg,JPG}",
  {
    eager: true,
    import: "default",
    query: { url: true },
  }
) as Record<string, string>;

const detailImageMap = Object.entries(detailImageModules).reduce<
  Record<string, string>
>((acc, [path, url]) => {
  const fileNameWithExt = path.split("/").pop() ?? "";

  // 最後のドット以降（拡張子）を取り除く
  const id = fileNameWithExt.replace(/\.[^/.]+$/, "");
  acc[id] = url;
  return acc;
}, {});

interface WorkDetailModalProps {
  work: ProcessedWork | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WorkDetailModal({
  work,
  isOpen,
  onClose,
}: WorkDetailModalProps) {
  if (!isOpen || !work) return null;

  const detailImage =
    detailImageMap[String(work.studentId)] ??
    work.resolvedThumbnailUrl ??
    fallbackDetailImage;
  const description = work.longDescription || work.shortDescription;

  return (
    <div
      className={css({
        position: "fixed",
        inset: 0,
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(187, 28, 53, 0.4)",
        opacity: 0,
        animation: "fadeIn 0.25s forwards",
        display: "grid",
        gridTemplateColumns: { base: "1fr", sm: "1fr max-content" },
        gap: { base: 12, sm: 20 },
        padding: { base: "140px 20px", sm: "100px 40px" },
        alignItems: "center",
        overflowY: "scroll",
      })}
      onClick={onClose}
    >
      <div
        className={css({
          display: "grid",
          gap: 12,
          color: "white",
          gridRow: { base: "2", sm: "auto" },
        })}
      >
        <div>
          <h1
            className={css({
              fontSize: 32,
            })}
          >
            {work.title}
          </h1>
          <p
            className={css({
              fontSize: 20,
            })}
          >
            {work.author}
          </p>
        </div>
        <p
          className={css({
            lineHeight: 1.7,
            whiteSpace: "pre-wrap",
          })}
        >
          {description}
        </p>
        <button
          className={css({
            fontSize: 44,
            display: { base: "inline-block", sm: "none" },
          })}
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <img
        src={detailImage}
        alt={`${work.title}の作品画像`}
        loading="lazy"
        className={css({
          borderRadius: "4px",
          display: "block",
          aspectRatio: "1 / 1",
          objectFit: "contain",
          height: "full",
          maxWidth: { base: "full", sm: "40vw" },
          gridRow: { base: "1", sm: "auto" },
        })}
      />
    </div>
  );
}

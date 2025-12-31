import { useMemo } from 'react';
import { works, type Work } from '../data/works';
import fallbackImage from '../assets/thumbnails/fallback_image.png?url'

// 出力用の型定義
export interface ProcessedWork extends Work {
  resolvedThumbnailUrl: string;
  aspectRatio: number;
}

// 画像の読み込み
const thumbnailModules = import.meta.glob('../assets/thumbnails/*_tmb.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: { url: true },
});

export const useWorks = () => {
  const processedWorks = useMemo(() => {
    const data = works.map((work) => {

      const expectedFileNamePart = `/${work.studentId}_tmb.`;

      // 学籍番号を使って画像とオブジェクトを関連付け
      const imagePath = Object.keys(thumbnailModules).find((path) => 
        path.includes(expectedFileNamePart)
      );

      // 画像が見つかればそのURLを、なければフォールバック用の画像のURLを設定
      const resolvedUrl = imagePath 
        ? (thumbnailModules[imagePath] as string)
        : fallbackImage;

      return {
        ...work,
        resolvedThumbnailUrl: resolvedUrl,
        aspectRatio: 4 / 3, 
      };
    });

    // ソート処理（西暦降順 -> 学籍番号昇順）
    return data.sort((a, b) => {
      if (a.year !== b.year) {
        return b.year - a.year; // 西暦降順
      }
      return a.studentId - b.studentId; // 学籍番号昇順
    });
  }, []);

  return processedWorks;
};
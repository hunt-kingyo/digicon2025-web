import { useEffect, useState, type FC } from "react";
import { css, cx } from "../../styled-system/css";
import { visuallyHidden } from "../../styled-system/patterns";
import { token } from "../../styled-system/tokens";

export const Header: FC = () => {
  const [isConceptOpen, setIsConceptOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isConceptOpen) return;

    const body = document.body;
    const scrollY = window.scrollY;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      const y = Math.abs(parseInt(body.style.top || "0", 10));
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";

      window.scrollTo(0, y);
    };
  }, [isConceptOpen]);

  return (
    <>
      <header>
        <div
          className={css({
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "brand.red",
            fontWeight: "bold",
            padding: "40px 20px",
            position: "fixed",
            top: 0,
            width: "full",
            background:
              "linear-gradient(to bottom, rgba(217, 217, 217, 1), rgba(217, 217, 217, 0))",
            zIndex: 300,
            alignItems: "center",
            transitionDuration: "300ms",
          })}
        >
          <a
            href={`${import.meta.env.BASE_URL}/`}
            className={css({ fontSize: { base: 14, sm: 20 } })}
          >
            ディジタルコンテンツ表現実習 作品展示会
          </a>
          <button
            className={css({
              bg: "rgba(217, 217, 217, 0.25)",
              border: "1px solid rgba(255, 255, 255, 0.7)",
              rounded: "full",
              display: { base: "flex", sm: "none" },
              gap: 1,
              width: "60px",
              aspectRatio: "1 / 1",
              zIndex: 400,
              flexShrink: 0,
              justifyContent: "center",
              alignItems: "center",
            })}
            onClick={() => {
              setIsMenuOpen((prev) => !prev);
            }}
            style={{
              borderColor: isMenuOpen ? token("colors.brand.red") : undefined,
            }}
          >
            <div className={css({
              width: 8,
              aspectRatio: "2 / 1",
              position: "relative",
            })}>
              <span
                className={css({
                  width: "full",
                  marginInline: "auto",
                  height: "1px",
                  bg: "white",
                  position: "absolute",
                  left: 0,
                  transition: "all 0.3s",

                })}
                style={{
                  transform: isMenuOpen ? "rotate(45deg)" : undefined,
                  top: isMenuOpen ? "50%" : "0%",
                  backgroundColor: isMenuOpen
                    ? token("colors.brand.red")
                    : undefined,
                }}
              ></span>
              <span
                className={css({ width: "full", height: "1px", bg: "white", position: "absolute", top: "50%", left: 0, transition: "all 0.3s", })}
                style={{ opacity: isMenuOpen ? 0 : 1 }}
              ></span>
              <span
                className={css({
                  width: "full",
                  height: "1px",
                  bg: "white",
                  position: "absolute",
                  left: 0,
                  transition: "all 0.3s",
                })}
                style={{
                  transform: isMenuOpen ? "rotate(-45deg)" : undefined,
                  top: isMenuOpen ? "50%" : "100%",
                  backgroundColor: isMenuOpen
                    ? token("colors.brand.red")
                    : undefined,
                }}
              ></span>
            </div>
          </button>
          <nav
            className={cx(
              isMenuOpen ? "open" : "",
              css({
                display: { base: "none", sm: "block" },
                "&.open": {
                  base: {
                    padding: 10,
                    display: "block",
                    position: "fixed",
                    bg: `linear-gradient(
                        to bottom,
                        rgba(255, 255, 255, 0) 100%,
                        rgba(255, 255, 255, 0.2) 70%,
                        rgba(255, 255, 255, 0.2) 70%
                      ),
                      rgba(217, 217, 217, 0.7)`,
                    inset: 0,
                  },
                },
              })
            )}
          >
            <ul
              className={css({
                display: "flex",
                gap: { base: 8, sm: "120px" },
                flexDir: { base: "column", sm: "row" },
              })}
            >
              <li>
                <a href={`${import.meta.env.BASE_URL}/`}>Home</a>
              </li>
              <li>
                <label className={css({ cursor: "pointer" })}>
                  <input
                    name="concept-modal"
                    type="checkbox"
                    className={visuallyHidden()}
                    checked={isConceptOpen}
                    onChange={() => {
                      setIsConceptOpen((prev) => !prev);
                      setIsMenuOpen(false);
                    }}
                  />
                  Concept
                </label>
              </li>
              <li>
                <a href={`${import.meta.env.BASE_URL}/credits`}>Credits</a>
              </li>
            </ul>
          </nav>
        </div >
      </header >
      {isConceptOpen && (
        <div
          className={css({
            position: "fixed",
            inset: 0,
            background: "brand.red",
            zIndex: 200,
            display: "grid",
            placeItems: "center",
            padding: 5,
          })}
        >
          <button
            onClick={() => {
              setIsConceptOpen(false);
            }}
            className={css({
              cursor: "pointer",
              fontSize: 44,
              position: "fixed",
              left: "50%",
              bottom: { base: "10vh", sm: "auto" },
              transform: { base: "translateX(-50%)", sm: "none" },
              sm: { left: "25vw", top: "20vh", bottom: "auto" },
              color: "white",
            })}
          >
            ×
          </button>
          <div
            className={css({
              color: "white",
              fontSize: { base: 12, sm: 16 },
              lineHeight: 2.0,
              maxWidth: "540px",
              marginInline: "auto",
              width: "full",
            })}
          >
            <h1 className={css({ fontSize: { base: 48, sm: 64 } })}>
              Siiiince
            </h1>
            <div className={css({ display: "grid", gap: 4 })}>
              <p>あなたの「好き」は、いつ生まれましたか？ </p>
              <p>
                ある人は小学生のとき、あこがれたアニメのキャラクターから。
                ある人は中学生のとき、ひとり見つけたミュージックビデオから。
                ある人は幼稚園のとき、いつも食卓にあったジュースから。{" "}
              </p>
              <p>
                誰もが持っている「好きなもの」。
                その小さな種が心に蒔かれた瞬間、
                きっと忘れられない記憶の花へと成長をはじめます。
                大学、高校、中学校、小学校、さらにはその前まで、
                時を遡りながら並ぶ作品たち。
                作家たちの物語を通して、自分自身の「好き」の起源も思い出してみて。
                すべての創造は、小さな「好き」から始まるのです。
              </p>
            </div>
          </div>
          <img
            src={`${import.meta.env.BASE_URL}/concept.png`}
            className={css({
              width: "full",
              position: "fixed",
              bottom: "-35%",
            })}
          />
        </div>
      )}
    </>
  );
};

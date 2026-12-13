import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

// Shared motion for tab switches: a pill that slides to the active tab and a
// panel whose height follows its content. Only transform and height animate.
export function useTabIndicator(active: number) {
  const list = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({ opacity: 0 });
  const placed = useRef(false);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    const place = () => {
      const tab = element.querySelectorAll<HTMLElement>('[role="tab"]')[active];
      if (!tab) return;
      setStyle({
        width: tab.offsetWidth,
        height: tab.offsetHeight,
        transform: `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`,
        // The first placement jumps into position; later ones slide.
        transition: placed.current ? undefined : "none",
      });
      placed.current = true;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    return () => observer.disconnect();
  }, [active]);

  return { list, indicator: <span className="mk-tab-pill" style={style} /> };
}

export function TabStage({
  id,
  direction,
  children,
}: {
  id: string;
  direction: number;
  children: ReactNode;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const element = inner.current;
    if (!element) return;
    const measure = () => setHeight(element.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mk-tab-stage" style={{ height }}>
      <div ref={inner}>
        <div
          key={id}
          className="mk-tab-enter"
          data-direction={direction < 0 ? "back" : "forward"}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

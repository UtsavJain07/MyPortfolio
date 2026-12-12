import { useEffect, useRef, useState } from "react";
import { TbCode, TbTestPipe } from "react-icons/tb";
import { ABOUT, METRICS, SKILLS, type Metric } from "../data";
import AgentConsole from "./AgentConsole";
import "../styles/About.css";

const CountUp = ({ metric }: { metric: Metric }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(metric.value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        setValue(metric.value * (1 - Math.pow(1 - t, 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [metric.value]);

  return (
    <span ref={ref}>
      {metric.prefix && <small>{metric.prefix}</small>}
      {value.toLocaleString("en-US", {
        minimumFractionDigits: metric.decimals,
        maximumFractionDigits: metric.decimals,
      })}
      {metric.suffix}
    </span>
  );
};

const icons = { build: TbCode, evaluate: TbTestPipe };

const About = () => (
  <section className="section" id="about">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="mono">01</span>
        <h2>
          If it isn't measured, <em>it isn't shipped.</em>
        </h2>
      </div>

      <div className="bento">
        <article className="bento-about card" data-reveal>
          <p className="bento-label mono">// whoami</p>
          <p className="bento-about-text">{ABOUT}</p>
        </article>

        <div className="bento-console" data-reveal style={{ "--delay": "0.1s" } as React.CSSProperties}>
          <AgentConsole />
        </div>

        {METRICS.map((metric, index) => (
          <div
            className="bento-metric card"
            key={metric.label}
            data-reveal
            style={{ "--delay": `${index * 0.08}s` } as React.CSSProperties}
          >
            <CountUp metric={metric} />
            <p>{metric.label}</p>
          </div>
        ))}

        {SKILLS.map((skill, index) => {
          const Icon = icons[skill.key as keyof typeof icons];
          return (
            <article
              className="bento-skill card"
              key={skill.key}
              data-reveal
              style={{ "--delay": `${index * 0.1}s` } as React.CSSProperties}
            >
              <div className="bento-skill-head">
                <Icon />
                <h3>{skill.title}</h3>
                <span className="mono">~/{skill.key}.py</span>
              </div>
              <p>{skill.description}</p>
              <div className="bento-tags">
                {skill.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default About;

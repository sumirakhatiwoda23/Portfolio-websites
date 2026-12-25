import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" style={{ background: "var(--bg-soft)" }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">Where I work</div>
          <div className="sec-title">Experience</div>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <div className="t-item reveal" key={item.title}>
              <div className="t-dot">★</div>
              <div className="t-card">
                <div className="t-duration">{item.duration}</div>
                <div className="t-title">{item.title}</div>
                <div className="t-sub">{item.sub}</div>
                {item.desc.length > 0 && (
                  <ul className="t-desc">
                    {item.desc.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

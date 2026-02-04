import type { ReactNode } from 'react';

type SectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

const SectionCard = ({ title, description, children }: SectionCardProps) => {
  return (
    <section className="section-card">
      <div className="section-card-header">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <button className="ghost-button" type="button">
          Detayları Gör
        </button>
      </div>
      <div className="section-card-body">{children}</div>
    </section>
  );
};

export default SectionCard;

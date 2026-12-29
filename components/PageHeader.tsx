interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl font-semibold tracking-tight text-racing-green">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

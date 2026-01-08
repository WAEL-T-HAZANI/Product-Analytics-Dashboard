import { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  title?: string;
  description?: string;
  actions?: ReactNode;
}

export function PageShell({
  children,
  title,
  description,
  actions,
}: PageShellProps) {
  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-6">
        {(title || description || actions) && (
          <div className="flex items-start justify-between gap-4">
            <div>
              {title && (
                <h1 className="text-2xl font-bold text-text mb-2">{title}</h1>
              )}
              {description && (
                <p className="text-sm text-muted">{description}</p>
              )}
            </div>
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

import type { ReactNode } from 'react'

interface PageHeadingProps {
  title: string
  note?: string
  /** Buttons or links shown beside the title. */
  children?: ReactNode
}

function PageHeading({ title, note, children }: PageHeadingProps) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        {note && <p className="muted">{note}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </div>
  )
}

export default PageHeading

import { Link } from 'react-router'

interface NotFoundPageProps {
  title?: string
}

function NotFoundPage({ title = 'Page not found' }: NotFoundPageProps) {
  return (
    <div className="message">
      <title>{title}</title>
      <h1>{title}</h1>
      <Link to="/products">See all products</Link>
    </div>
  )
}

export default NotFoundPage

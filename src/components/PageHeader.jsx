export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="page-header">
      <div className="container">
        {eyebrow && <span className="eyebrow fade-up">{eyebrow}</span>}
        <h1 className="fade-up d1">{title}</h1>
        {children && <p className="fade-up d2">{children}</p>}
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'

export default function Breadcrumbs({ items = [], centered = false }) {
  if (!items || items.length === 0) return null

  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-4 ${centered ? 'flex justify-center' : ''}`}
    >
      <ol className="m-0 p-0 list-none inline-flex items-center flex-wrap gap-1.5 text-[12px] font-medium text-[#64748b]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.to} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <span className="text-[#cbd5e1] select-none" aria-hidden="true">
                  /
                </span>
              )}
              {isLast ? (
                <span className="text-[#111827] font-semibold" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="text-[#475569] no-underline transition-colors duration-150 hover:text-[#1664ff]"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

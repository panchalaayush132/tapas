import Link from 'next/link'
import { CaretRight } from '@phosphor-icons/react'

export default function Breadcrumbs({ items = [] }) {
    if (!items.length) return null

    return (
        <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-muted">
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1
                    return (
                        <li key={item.path} className="inline-flex items-center gap-1.5">
                            {idx > 0 && (
                                <CaretRight
                                    size={11}
                                    weight="regular"
                                    aria-hidden="true"
                                    className="text-[var(--border-strong)]"
                                />
                            )}
                            {isLast ? (
                                <span aria-current="page" className="text-[var(--text)]">
                                    {item.name}
                                </span>
                            ) : (
                                <Link
                                    href={item.path}
                                    className="hover:text-[var(--text)] transition-colors"
                                >
                                    {item.name}
                                </Link>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}

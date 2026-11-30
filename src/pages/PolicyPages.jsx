import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import './PolicyPages.css'

const PolicyDocument = ({ source, title, eyebrow }) => {
    const [blocks, setBlocks] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        let active = true

        fetch(source)
            .then((response) => {
                if (!response.ok) throw new Error('Policy document could not be loaded')
                return response.text()
            })
            .then((text) => {
                if (!active) return

                const rendered = []
                let paragraph = []

                const flush = () => {
                    if (paragraph.length) {
                        rendered.push({ type: 'paragraph', text: paragraph.join(' ') })
                        paragraph = []
                    }
                }

                text.split(/\r?\n/).forEach((line) => {
                    const trimmed = line.trim()
                    if (!trimmed) {
                        flush()
                        return
                    }
                    if (/^#{1,6}\s/.test(trimmed)) {
                        flush()
                        rendered.push({ type: 'heading', text: trimmed.replace(/^#{1,6}\s/, '') })
                        return
                    }
                    if (/^\d+(?:\.\d+)*\s+/.test(trimmed) || /^(CONTENTS|Effective Date):/.test(trimmed)) {
                        flush()
                        rendered.push({ type: 'heading', text: trimmed })
                        return
                    }
                    paragraph.push(trimmed)
                })
                flush()
                setBlocks(rendered)
            })
            .catch(() => {
                if (active) setError('This policy could not be loaded. Please try again or contact info@enyconsulting.ca.')
            })

        return () => {
            active = false
        }
    }, [source])

    return (
        <PageShell>
            <section className="policy-hero">
                <div className="container policy-hero-inner">
                    <p className="policy-eyebrow">{eyebrow}</p>
                    <h1>{title}</h1>
                    <p>Clear terms. Responsible data practices. Transparent client commitments.</p>
                </div>
            </section>
            <section className="policy-content">
                <div className="container policy-layout">
                    <aside className="policy-aside">
                        <p className="policy-aside-label">Legal</p>
                        <nav aria-label="Policy pages">
                            <Link to="/privacy-policy">Privacy Policy</Link>
                            <Link to="/terms-of-use">Terms of Use</Link>
                            <Link to="/refund-policy">Refund Policy</Link>
                        </nav>
                        <a className="policy-contact" href="mailto:info@enyconsulting.ca">
                            <span>Questions?</span>
                            info@enyconsulting.ca
                        </a>
                    </aside>
                    <article className="policy-document" aria-live="polite">
                        {error ? (
                            <p className="policy-error">{error}</p>
                        ) : blocks.length ? (
                            blocks.map((block, index) =>
                                block.type === 'heading' ? (
                                    <h2 key={`${block.text}-${index}`}>{block.text}</h2>
                                ) : (
                                    <p key={`${block.text}-${index}`}>{block.text}</p>
                                ),
                            )
                        ) : (
                            <p className="policy-loading">Loading policy…</p>
                        )}
                    </article>
                </div>
            </section>
        </PageShell>
    )
}

export const PrivacyPolicyPage = () => (
    <PolicyDocument
        source="/privacy-policy.md"
        title="Privacy Policy"
        eyebrow="Data protection & privacy"
    />
)

export const TermsOfUsePage = () => (
    <PolicyDocument
        source="/terms-of-use.md"
        title="Terms of Use"
        eyebrow="Website terms"
    />
)

export const RefundPolicyPage = () => (
    <PageShell>
        <section className="policy-hero refund-hero">
            <div className="container policy-hero-inner">
                <p className="policy-eyebrow">Purchases & enrolments</p>
                <h1>Refund Policy</h1>
                <p>Effective 30 November 2026 · Part of our Terms of Use</p>
            </div>
        </section>
        <section className="policy-content">
            <div className="container policy-layout">
                <aside className="policy-aside">
                    <p className="policy-aside-label">Legal</p>
                    <nav aria-label="Policy pages">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/terms-of-use">Terms of Use</Link>
                        <Link to="/refund-policy">Refund Policy</Link>
                    </nav>
                    <a className="policy-contact" href="mailto:info@enyconsulting.ca">
                        <span>Refund requests</span>
                        info@enyconsulting.ca
                    </a>
                </aside>
                <article className="refund-document">
                    <div className="refund-summary">
                        <p className="refund-summary-label">Refund eligibility</p>
                        <h2>Two conditions must be met</h2>
                        <div className="refund-conditions">
                            <div><span>01</span><p>The class or programme has not yet started.</p></div>
                            <div><span>02</span><p>Portal access has not been granted.</p></div>
                        </div>
                        <p className="refund-note">A request made after either point is not eligible for a refund.</p>
                    </div>

                    <section className="refund-section">
                        <h2>What this policy covers</h2>
                        <p>All services and products offered by ENY Consulting, including consulting and advisory services, coaching and mentoring programmes, training and workshops, and digital courses or downloads.</p>
                        <p>Separate, signed agreements take precedence where applicable.</p>
                    </section>

                    <section className="refund-section">
                        <h2>After portal access</h2>
                        <p>Once portal access is granted, the purchase is treated as digital content. At that point, the sale is final and no refund will be issued, except where otherwise required by law.</p>
                    </section>

                    <section className="refund-section">
                        <h2>Refund requests</h2>
                        <p>Provide written notification before the class or programme starts and before portal access is granted. Include the purchase or programme, confirmation of eligibility, and the reason for the request.</p>
                        <div className="refund-timeline">
                            <div><strong>45 business days</strong><span>Request outcome</span></div>
                            <div><strong>15–30 business days</strong><span>Approved refund processing</span></div>
                        </div>
                    </section>

                    <section className="refund-section">
                        <h2>Requests are not accepted for</h2>
                        <ul>
                            <li>Change of mind or personal circumstances after commencement or portal access</li>
                            <li>Dissatisfaction with outcomes where the product or service was delivered as described</li>
                            <li>Missed or incomplete sessions</li>
                            <li>Failure to provide information, access, or cooperation</li>
                            <li>Device, browser, connectivity, or other user-side technical issues</li>
                        </ul>
                    </section>

                    <section className="refund-contact-card">
                        <p>Submit a refund request</p>
                        <h2>Contact Compliance</h2>
                        <a href="mailto:info@enyconsulting.ca">info@enyconsulting.ca</a>
                        <address>Enelo Omeje, Compliance Officer<br />246 Stewart Green SW Unit #6164<br />Calgary, AB T3H 3C8, Canada</address>
                    </section>
                </article>
            </div>
        </section>
    </PageShell>
)

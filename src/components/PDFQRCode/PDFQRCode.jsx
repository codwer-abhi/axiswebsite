
import { useMemo, useState } from 'react'
import {
  Search,
  FileText,
  Download,
  ExternalLink,
  QrCode,
  ShieldCheck,
  ScanLine,
  FolderOpen,
  ArrowUpRight,
  Building2,
  Hotel,
  BriefcaseBusiness,
  BookOpen,
  X
} from 'lucide-react'

import { QRCodeSVG } from 'qrcode.react'
import { pdfDocuments } from '../../data/pdfDocuments'

import './PDFQRCode.css'

const iconMap = {
  building: Building2,
  hotel: Hotel,
  briefcase: BriefcaseBusiness,
  book: BookOpen
}

function PDFQRCode() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Documents')
  const [selectedPDF, setSelectedPDF] = useState(null)

  // Generate direct PDF URL
  const getPDFUrl = (fileName) => {
    return `${window.location.origin}/pdfs/${encodeURIComponent(fileName)}`
  }

  // Categories
  const categories = [
    'All Documents',
    ...new Set(pdfDocuments.map((item) => item.category))
  ]

  // Search and category filtering
  const filteredPDFs = useMemo(() => {
    return pdfDocuments.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory =
        activeCategory === 'All Documents' ||
        item.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, activeCategory])

  const totalDocuments = pdfDocuments.length

  return (
    <main className="pdf-qr-page">

      {/* HERO SECTION */}

      <section className="pdf-qr-hero">

        <div className="pdf-qr-hero__glow"></div>
        <div className="pdf-qr-hero__grid"></div>

        <div className="container pdf-qr-hero__inner">

          <div className="pdf-qr-hero__content">

            <div className="pdf-qr-eyebrow">
              <span></span>
              Digital Document Library
            </div>

            <h1>
              Documents at
              <span> your fingertips.</span>
            </h1>

            <p>
              Access official Axis IT Info documents instantly.
              Scan the QR code using your smartphone and open
              your required PDF anytime, anywhere.
            </p>

            <div className="pdf-qr-trust">
              <ShieldCheck size={17} />
              Official Axis IT Info Document Portal
            </div>

            <div className="pdf-qr-hero__stats">

              <div>
                <strong>{totalDocuments.toString().padStart(2, '0')}</strong>
                <span>Available Documents</span>
              </div>

              <div>
                <strong>QR</strong>
                <span>Instant Access</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Online Access</span>
              </div>

            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="pdf-qr-hero__visual">

            <div className="pdf-qr-orbit pdf-qr-orbit--one"></div>
            <div className="pdf-qr-orbit pdf-qr-orbit--two"></div>

            <div className="pdf-qr-hero-card">

              <div className="pdf-qr-hero-card__top">
                <QrCode size={25} />
                <span>AXIS / DOCUMENTS</span>
              </div>

              <div className="pdf-qr-hero-card__code">
                <QRCodeSVG
                  value={`${window.location.origin}/`}
                  size={175}
                  level="H"
                  includeMargin
                />
              </div>

              <div className="pdf-qr-hero-card__text">
                <strong>Scan. Access. Explore.</strong>
                <span>YOUR DOCUMENTS, ONE SCAN AWAY</span>
              </div>

              <div className="pdf-qr-hero-card__bottom">
                <span>AXIS IT INFO</span>
                <ShieldCheck size={20} />
              </div>

            </div>

            <div className="pdf-qr-floating-tag">
              <ScanLine size={16} />
              Instant PDF Access
            </div>

          </div>

        </div>
      </section>

      {/* DOCUMENT LIBRARY */}

      <section className="pdf-qr-library">

        <div className="container">

          <div className="pdf-qr-heading">

            <div className="pdf-qr-eyebrow pdf-qr-eyebrow--dark">
              <span></span>
              Explore Our Resources
            </div>

            <h2>
              Your document
              <span> library.</span>
            </h2>

            <p>
              Select a document, scan its unique QR code
              or open the PDF directly.
            </p>

          </div>

          {/* SEARCH */}

          <div className="pdf-qr-toolbar">

            <div className="pdf-qr-search">

              <Search size={20} />

              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}

            </div>

            <div className="pdf-qr-count">
              <FolderOpen size={17} />
              {filteredPDFs.length} Documents Found
            </div>

          </div>

          {/* CATEGORY FILTER */}

          <div className="pdf-qr-categories">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? 'pdf-qr-category active'
                    : 'pdf-qr-category'
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>

          {/* PDF GRID */}

          {filteredPDFs.length > 0 ? (

            <div className="pdf-qr-grid">

              {filteredPDFs.map((pdf, index) => {

                const Icon = iconMap[pdf.icon] || FileText
                const pdfUrl = getPDFUrl(pdf.fileName)

                return (

                  <article
                    className="pdf-qr-card"
                    key={pdf.id}
                    style={{ '--card-index': index }}
                  >

                    <div className="pdf-qr-card__header">

                      <div className="pdf-qr-card__icon">
                        <Icon size={24} />
                      </div>

                      <span className="pdf-qr-card__badge">
                        PDF DOCUMENT
                      </span>

                    </div>

                    <div className="pdf-qr-card__info">

                      <span className="pdf-qr-card__category">
                        {pdf.category}
                      </span>

                      <h3>{pdf.title}</h3>

                      <p>{pdf.description}</p>

                    </div>

                    {/* QR CODE */}

                    <div className="pdf-qr-code-wrapper">

                      <div className="pdf-qr-code">

                        <QRCodeSVG
                          value={pdfUrl}
                          size={150}
                          level="H"
                          includeMargin
                        />

                      </div>

                      <span>SCAN TO OPEN PDF</span>

                    </div>

                    {/* ACTIONS */}

                    <div className="pdf-qr-card__actions">

                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pdf-qr-open-btn"
                      >
                        Open PDF
                        <ExternalLink size={16} />
                      </a>

                      <a
                        href={pdfUrl}
                        download={pdf.fileName}
                        className="pdf-qr-download-btn"
                        aria-label={`Download ${pdf.title}`}
                      >
                        <Download size={18} />
                      </a>

                    </div>

                    <div className="pdf-qr-card__footer">
                      <ShieldCheck size={14} />
                      Secure Document Access
                    </div>

                  </article>

                )
              })}

            </div>

          ) : (

            <div className="pdf-qr-empty">

              <Search size={35} />

              <h3>No Documents Found</h3>

              <p>
                Try searching with a different document name.
              </p>

              <button
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All Documents')
                }}
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

      {/* BOTTOM INFORMATION */}

      <section className="pdf-qr-info">

        <div className="container pdf-qr-info__grid">

          <div>
            <div className="pdf-qr-info__icon">
              <QrCode size={23} />
            </div>
            <h3>Unique QR Codes</h3>
            <p>
              Every document has its own QR code
              for quick and easy access.
            </p>
          </div>

          <div>
            <div className="pdf-qr-info__icon">
              <ScanLine size={23} />
            </div>
            <h3>Instant Access</h3>
            <p>
              Scan using your smartphone and
              access documents instantly.
            </p>
          </div>

          <div>
            <div className="pdf-qr-info__icon">
              <ShieldCheck size={23} />
            </div>
            <h3>Official Documents</h3>
            <p>
              Access the official PDF resources
              published by Axis IT Info.
            </p>
          </div>

        </div>

      </section>

    </main>
  )
}

export default PDFQRCode

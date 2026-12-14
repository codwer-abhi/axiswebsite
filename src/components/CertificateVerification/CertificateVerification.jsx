import { useState } from 'react'
import {
  Search,
  ShieldCheck,
  ShieldX,
  Award,
  CalendarDays,
  UserRound,
  FileCheck2,
  ArrowUpRight,
  Fingerprint,
  CheckCircle2,
  LockKeyhole
} from 'lucide-react'

import { certificates } from '../../data/certificatesData'
import './CertificateVerification.css'

function CertificateVerification() {

  const [certificateId, setCertificateId] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const handleVerify = (e) => {
    e.preventDefault()

    if (!certificateId.trim()) return

    const certificate = certificates.find(
      (item) =>
        item.certificateId.toLowerCase() ===
        certificateId.trim().toLowerCase()
    )

    setResult(certificate || null)
    setSearched(true)
  }

  const handleReset = () => {
    setCertificateId('')
    setResult(null)
    setSearched(false)
  }

  return (
    <main className="certificate-page">

      {/* HERO SECTION */}

      <section className="certificate-hero">

        <div className="certificate-hero__glow"></div>
        <div className="certificate-hero__grid"></div>

        <div className="container certificate-hero__inner">

          <div className="certificate-hero__content">

            <div className="certificate-eyebrow">
              <span></span>
              Certificate Authentication
            </div>

            <h1>
              Verify your
              <span> achievements.</span>
            </h1>

            <p>
              Validate certificates issued by Axis IT Info.
              Enter your unique Certificate ID to verify
              its authenticity and view the certification details.
            </p>

            <div className="certificate-hero__trust">
              <ShieldCheck size={17} />
              Official Certificate Verification Portal
            </div>

          </div>

          <div className="certificate-hero__visual">

            <div className="certificate-orbit certificate-orbit--one"></div>
            <div className="certificate-orbit certificate-orbit--two"></div>

            <div className="certificate-visual-card">

              <div className="certificate-visual-card__top">
                <Fingerprint size={27} />
                <span>AXIS / VERIFIED</span>
              </div>

              <div className="certificate-visual-card__icon">
                <Award size={58} />
              </div>

              <div className="certificate-visual-card__line"></div>

              <div className="certificate-visual-card__text">
                <span>CERTIFICATE OF COMPLETION</span>
                <strong>Authenticity Matters.</strong>
              </div>

              <div className="certificate-visual-card__bottom">
                <span>AXIS IT INFO</span>
                <ShieldCheck size={22} />
              </div>

            </div>

            <div className="certificate-floating-tag">
              <CheckCircle2 size={15} />
              Trusted Verification
            </div>

          </div>

        </div>

      </section>


      {/* VERIFICATION SECTION */}

      <section className="certificate-verify-section">

        <div className="container">

          <div className="certificate-verify-heading">

            <div className="certificate-eyebrow certificate-eyebrow--dark">
              <span></span>
              Verification Portal
            </div>

            <h2>
              Check your
              <span> certificate.</span>
            </h2>

            <p>
              Enter the Certificate ID mentioned on your
              Axis IT Info certificate.
            </p>

          </div>


          {/* SEARCH CARD */}

          <div className="certificate-search-card">

            <div className="certificate-search-icon">
              <Search size={25} />
            </div>

            <h3>Certificate ID Verification</h3>

            <p>
              Your Certificate ID is printed on your
              certificate document.
            </p>

            <form onSubmit={handleVerify}>

              <div className="certificate-input-wrapper">

                <Fingerprint size={20} />

                <input
                  type="text"
                  placeholder="Example: AXI-INT-2026-0001"
                  value={certificateId}
                  onChange={(e) => {
                    setCertificateId(e.target.value)
                    setSearched(false)
                    setResult(null)
                  }}
                  aria-label="Certificate ID"
                  required
                />

              </div>

              <button type="submit" className="certificate-search-btn">
                Verify Certificate
                <ArrowUpRight size={18} />
              </button>

            </form>

            <div className="certificate-search-note">
              <LockKeyhole size={14} />
              Verification is based on the official Axis IT Info records.
            </div>

          </div>


          {/* VALID RESULT */}

          {searched && result && (

            <div className="certificate-result certificate-result--valid">

              <div className="certificate-result__header">

                <div className="certificate-result__status-icon">
                  <ShieldCheck size={30} />
                </div>

                <div>
                  <span className="certificate-result__label">
                    VERIFICATION RESULT
                  </span>

                  <h3>Certificate Verified</h3>

                  <p>
                    This certificate matches an official Axis IT Info record.
                  </p>
                </div>

                <span className="certificate-status">
                  <CheckCircle2 size={14} />
                  VALID
                </span>

              </div>


              <div className="certificate-result__divider"></div>


              <div className="certificate-details">

                <div className="certificate-detail">
                  <span>
                    <UserRound size={16} />
                    Candidate Name
                  </span>
                  <strong>{result.studentName}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <Fingerprint size={16} />
                    Certificate ID
                  </span>
                  <strong>{result.certificateId}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <Award size={16} />
                    Program
                  </span>
                  <strong>{result.program}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <FileCheck2 size={16} />
                    Certificate Type
                  </span>
                  <strong>{result.certificateType}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <CalendarDays size={16} />
                    Start Date
                  </span>
                  <strong>{result.startDate}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <CalendarDays size={16} />
                    Completion Date
                  </span>
                  <strong>{result.endDate}</strong>
                </div>

                <div className="certificate-detail">
                  <span>
                    <CalendarDays size={16} />
                    Issue Date
                  </span>
                  <strong>{result.issueDate}</strong>
                </div>

              </div>


              <div className="certificate-result__footer">

                <span>
                  Issued by <strong>Axis IT Info</strong>
                </span>

                {result.pdfUrl && (
                  <a
                    href={result.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-download-link"
                  >
                    View Certificate
                    <ArrowUpRight size={17} />
                  </a>
                )}

              </div>

            </div>

          )}


          {/* INVALID RESULT */}

          {searched && !result && (

            <div className="certificate-result certificate-result--invalid">

              <div className="certificate-result__header">

                <div className="certificate-result__status-icon">
                  <ShieldX size={30} />
                </div>

                <div>
                  <span className="certificate-result__label">
                    VERIFICATION RESULT
                  </span>

                  <h3>Certificate Not Found</h3>

                  <p>
                    No matching certificate was found in our records.
                    Please check your Certificate ID.
                  </p>
                </div>

                <span className="certificate-status certificate-status--invalid">
                  NOT FOUND
                </span>

              </div>

            </div>

          )}


          {searched && (
            <button
              className="certificate-reset-btn"
              onClick={handleReset}
              type="button"
            >
              Verify Another Certificate
            </button>
          )}

        </div>

      </section>


      {/* BOTTOM TRUST SECTION */}

      <section className="certificate-info-section">

        <div className="container certificate-info-grid">

          <div>
            <div className="certificate-info-icon">
              <ShieldCheck size={23} />
            </div>

            <h3>Authentic Records</h3>

            <p>
              Verify certificates against the records maintained
              by Axis IT Info.
            </p>
          </div>

          <div>
            <div className="certificate-info-icon">
              <Fingerprint size={23} />
            </div>

            <h3>Unique Certificate ID</h3>

            <p>
              Every issued certificate has its own unique
              identification number.
            </p>
          </div>

          <div>
            <div className="certificate-info-icon">
              <FileCheck2 size={23} />
            </div>

            <h3>Easy Verification</h3>

            <p>
              Check certificate details anytime using
              the online verification portal.
            </p>
          </div>

        </div>

      </section>

    </main>
  )
}

export default CertificateVerification
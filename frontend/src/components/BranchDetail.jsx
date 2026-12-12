import { Link, useParams } from 'react-router-dom';
import {
  TbArrowLeft,
  TbArrowRight,
  TbBuildingBank,
  TbCompass,
  TbExternalLink,
  TbSparkles,
  TbWorld,
} from 'react-icons/tb';
import starIcon from '../assets/star.png';
import { BRANCHES } from '../constants/branches';
import CseExperience from './CseExperience';
import BiotechExperience from './BiotechExperience';
import ChemicalExperience from './ChemicalExperience';
import ChemistryExperience from './ChemistryExperience';
import DepartmentExperience from './departments/DepartmentExperience';
import { DEPT_CONFIGS_PART1 } from './departments/deptConfigsPart1';
import { DEPT_CONFIGS_PART2 } from './departments/deptConfigsPart2';

const SORTED_BRANCHES = [...BRANCHES].sort((a, b) =>
  a.name.localeCompare(b.name)
);

function splitHeadingAccent(title) {
  const words = title.trim().split(' ');
  if (words.length <= 1) {
    return { lead: '', accent: title };
  }
  const splitAt = words.length > 3 ? words.length - 2 : words.length - 1;
  return {
    lead: words.slice(0, splitAt).join(' '),
    accent: words.slice(splitAt).join(' '),
  };
}

export default function BranchDetail() {
  const { branchShortName } = useParams();
  const normalized = branchShortName?.toLowerCase();
  const branchIndex = SORTED_BRANCHES.findIndex(
    (item) => item.shortName === normalized
  );
  const branch = branchIndex >= 0 ? SORTED_BRANCHES[branchIndex] : null;

  if (!branch) {
    return (
      <section className="branch-detail-page">
        <div className="branch-ambient-glow branch-ambient-glow--top" />
        <div className="branch-not-found-card">
          <h1>Department Not Found</h1>
          <p className="branch-detail-desc">
            We couldn&apos;t find a department matching &ldquo;{branchShortName}&rdquo;.
          </p>
          <Link to="/branch-simulator" className="branch-pill-btn">
            <TbArrowLeft size={18} />
            <span>Back to All Departments</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevBranch =
    SORTED_BRANCHES[
      (branchIndex - 1 + SORTED_BRANCHES.length) % SORTED_BRANCHES.length
    ];
  const nextBranch =
    SORTED_BRANCHES[(branchIndex + 1) % SORTED_BRANCHES.length];

  const displayTitle = branch.fullTitle || branch.name;
  const { lead, accent } = splitHeadingAccent(displayTitle);

  if (branch.shortName === 'cse') {
    return (
      <CseExperience
        branch={branch}
        displayTitle={displayTitle}
        lead={lead}
        accent={accent}
        prevBranch={prevBranch}
        nextBranch={nextBranch}
      />
    );
  }

  if (branch.shortName === 'bb') {
    return (
      <BiotechExperience
        branch={branch}
        displayTitle={displayTitle}
        lead={lead}
        accent={accent}
        prevBranch={prevBranch}
        nextBranch={nextBranch}
      />
    );
  }

  if (branch.shortName === 'che') {
    return (
      <ChemicalExperience
        branch={branch}
        displayTitle={displayTitle}
        lead={lead}
        accent={accent}
        prevBranch={prevBranch}
        nextBranch={nextBranch}
      />
    );
  }

  if (branch.shortName === 'chem') {
    return (
      <ChemistryExperience
        branch={branch}
        displayTitle={displayTitle}
        lead={lead}
        accent={accent}
        prevBranch={prevBranch}
        nextBranch={nextBranch}
      />
    );
  }

  if (
    DEPT_CONFIGS_PART1[branch.shortName] ||
    DEPT_CONFIGS_PART2[branch.shortName]
  ) {
    return (
      <DepartmentExperience
        branch={branch}
        displayTitle={displayTitle}
        lead={lead}
        accent={accent}
        prevBranch={prevBranch}
        nextBranch={nextBranch}
      />
    );
  }

  return (
    <div className="branch-detail-page">
      <div className="branch-ambient-glow branch-ambient-glow--top" />
      <div className="branch-ambient-glow branch-ambient-glow--side" />

      <div className="branch-detail-shell">
        <div className="branch-topbar">
          <Link to="/branch-simulator" className="branch-pill-btn">
            <TbArrowLeft size={18} />
            <span>All Departments</span>
          </Link>
        </div>

        {/* Hero Section */}
        <section key={branch.shortName} className="branch-hero">
          <div className="branch-hero-text">
            <div className="branch-eyebrow">
              <TbSparkles size={15} />
              <span>IIT Delhi Department</span>
            </div>

            <h1 className="branch-hero-title">
              {lead && <>{lead} </>}
              <span>{accent}</span>
            </h1>

            <p className="branch-hero-lead">
              {branch.heroDescription || branch.description}
            </p>
          </div>

          <div className="branch-hero-visual">
            <div className="branch-emblem-card">
              {branch.logo ? (
                <div className="branch-emblem-frame">
                  <img
                    src={branch.logo}
                    alt={`${displayTitle} Logo`}
                    className="branch-emblem-img"
                  />
                </div>
              ) : (
                <div className="branch-emblem-fallback">
                  <TbBuildingBank size={44} />
                  <span>{branch.name}</span>
                </div>
              )}
              <div className="branch-emblem-footer">
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Institute</span>
                  <span className="branch-emblem-stat-value">IIT Delhi</span>
                </div>
                <div className="branch-emblem-divider" />
                <div className="branch-emblem-stat">
                  <span className="branch-emblem-stat-label">Department</span>
                  <span className="branch-emblem-stat-value">{branch.name}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Research Areas Section */}
        {branch.highlights?.length > 0 && (
          <section
            key={`${branch.shortName}-pillars`}
            className="branch-pillars-section"
          >
            <div className="branch-section-heading">
              <img src={starIcon} alt="" className="dil-star" />
              <div>
                <h2>Research Areas</h2>
                <p>Featured research projects and innovations in {branch.name}</p>
              </div>
            </div>

            <div className="branch-pillars-grid">
              {branch.highlights.map((item, idx) => {
                const isObject = typeof item === 'object' && item !== null;
                const title = isObject ? item.title : item;
                const summary = isObject ? item.summary : null;
                const faculty = isObject ? item.faculty : null;

                return (
                  <div key={title} className="branch-pillar-card">
                    <div className="branch-pillar-icon">
                      <TbCompass size={22} />
                    </div>
                    <span className="branch-pillar-step">0{idx + 1}</span>
                    <h3>{title}</h3>
                    {summary && <p>{summary}</p>}
                    {faculty && (
                      <div className="branch-pillar-faculty">
                        <span>Faculty:</span> {faculty}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Photos Section */}
        {branch.photos?.length > 0 && (
          <section
            key={`${branch.shortName}-photos`}
            className="branch-photos-section"
          >
            <div className="branch-section-heading">
              <img src={starIcon} alt="" className="dil-star" />
              <div>
                <h2>Photos</h2>
                <p>Research prototypes and innovations from {branch.name}</p>
              </div>
            </div>

            <div className="branch-photos-grid">
              {branch.photos.map((photo) => (
                <figure key={photo.caption} className="branch-photo-card">
                  <div className="branch-photo-frame">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="branch-photo-img"
                    />
                  </div>
                  <figcaption className="branch-photo-caption">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Official Website Link */}
        {branch.website && (
          <section className="branch-website-card">
            <div className="branch-website-info">
              <div className="branch-website-icon">
                <TbWorld size={24} />
              </div>
              <div>
                <h2>Official Department Website</h2>
                <p>
                  Visit the official portal for faculty, curriculum, and latest
                  updates from {displayTitle}.
                </p>
              </div>
            </div>
            <a
              href={branch.website}
              target="_blank"
              rel="noopener noreferrer"
              className="branch-website-btn"
            >
              <span>{branch.websiteLabel || branch.website}</span>
              <TbExternalLink size={18} />
            </a>
          </section>
        )}

        {/* Bottom Prev / Next Department Switcher */}
        <nav className="branch-pager" aria-label="Department navigation">
          <Link
            to={`/branch-simulator/${prevBranch.shortName}`}
            className="branch-pager-card"
          >
            <span className="branch-pager-label">
              <TbArrowLeft size={16} /> Previous Department
            </span>
            <span className="branch-pager-name">{prevBranch.name}</span>
          </Link>

          <Link
            to={`/branch-simulator/${nextBranch.shortName}`}
            className="branch-pager-card branch-pager-card--next"
          >
            <span className="branch-pager-label">
              Next Department <TbArrowRight size={16} />
            </span>
            <span className="branch-pager-name">{nextBranch.name}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}

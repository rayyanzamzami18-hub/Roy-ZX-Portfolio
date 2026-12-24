
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const projectCategories = [
  {
  id: 'diniyyah',
  number: '01',
  title: 'DINIYYAH',
  subtitle: 'Religious studies & assignments',
  description: 'Dokumentasi tugas dan kegiatan pembelajaran diniyyah.',
  icon: '◈',
  projects: [
    {
      id: 'diniyyah-01',
      title: 'Video setoran Juz 28',
      type: 'VIDEO ASSIGNMENT',
      description:
        'Dokumentasi video tugas pembelajaran diniyyah.',
      technologies: [],
      video:
        'https://drive.google.com/file/d/1vAaGwDHtz1Yi4s4zeacdEvLTyauOx_Lx/preview',
      image: '',
      link:
        'https://drive.google.com/file/d/1vAaGwDHtz1Yi4s4zeacdEvLTyauOx_Lx/view',
    },
  ],
},
  {
    id: 'english',
    number: '02',
    title: 'BAHASA INGGRIS',
    subtitle: 'English learning archive',
    description: 'Kumpulan tugas, latihan, dan video pembelajaran Bahasa Inggris.',
    icon: '文',
    projects: [
      {
        id: 'english-01',
        title: 'English Video 01',
        type: 'VIDEO ASSIGNMENT',
        description:
          'Dokumentasi tugas pembelajaran Bahasa Inggris.',
        video:
          'https://drive.google.com/file/d/15pxjVWYlzNCFM--jh8aaFaaQIC6caBIG/preview',
        image: '',
        link: 'https://drive.google.com/file/d/15pxjVWYlzNCFM--jh8aaFaaQIC6caBIG/view',
      },
      {
        id: 'english-02',
        title: 'English Video 02',
        type: 'VIDEO ASSIGNMENT',
        description:
          'Dokumentasi tugas pembelajaran Bahasa Inggris.',
        video:
          'https://drive.google.com/file/d/1eAotw2nkyk8X7IiGNdEOkRpn3HECKwx1/preview',
        image: '',
        link: 'https://drive.google.com/file/d/1eAotw2nkyk8X7IiGNdEOkRpn3HECKwx1/view',
      },
      ...[3, 4, 5, 6, 7, 8].map((number) => ({
        id: `english-${String(number).padStart(2, '0')}`,
        title: `English Video ${String(number).padStart(2, '0')}`,
        type: 'VIDEO ASSIGNMENT',
        description:
          'Dokumentasi tugas Bahasa Inggris belum ditambahkan.',
        video: '',
        image: '',
        link: '',
      })),
    ],
  },
  {
    id: 'development',
    number: '03',
    title: 'IT & DEVELOPMENT',
    subtitle: 'Programming & digital projects',
    description: 'Kumpulan project coding, tugas IT, dan eksperimen teknologi.',
    icon: '</>',
    projects: [
     {
  id: 'studyflow',
  title: 'StudyFlow — Study Planner',
  type: 'REACT PROJECT',
  description:
    'StudyFlow merupakan aplikasi Study Planner yang dibuat menggunakan React. Project ini dikembangkan sebagai tugas akhir pembelajaran React, dengan fitur pengelolaan tugas dan dashboard.',
  technologies: ['React', 'JavaScript', 'Tailwind CSS'],
  video: '',
  image: '',
  link: 'https://react-vibe-coding-studyflow-royzx.vercel.app/',
},
      
{
  id: 'neo-kitchen',
  title: 'Neo Kitchen — Recipe Book',
  type: 'REACT WEB APPLICATION',
  description:
    'Neo Kitchen adalah aplikasi buku resep digital pribadi dengan desain Neobrutalism. Aplikasi ini memungkinkan pengguna mengelola koleksi resep, mencari dan memfilter resep, menyimpan favorit, mengikuti panduan memasak step-by-step, serta mengatur data resep secara mandiri.',
  technologies: [
    'React 19',
    'JavaScript',
    'Tailwind CSS 4',
    'React Router',
    'Vite',
    'Local Storage',
  ],
  video: '',
  image: '',
  link: 'https://neo-kitchen-royzx.vercel.app/',
},

      {
        id: 'data-manipulation',
        title: 'Data Manipulation',
        type: 'JAVASCRIPT CHALLENGE',
        description:
          'Latihan JavaScript yang berfokus pada manipulasi dan pengolahan data.',
        technologies: ['JavaScript'],
        video: '',
        image: '',
        link: '',
      },
    ],
  },
]

function Projects() {
  const [activeCategory, setActiveCategory] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  const closeModal = () => {
    setActiveCategory(null)
    setSelectedProject(null)
  }

  const openCategory = (category) => {
    setActiveCategory(category)
    setSelectedProject(null)
  }

  useEffect(() => {
    if (!activeCategory) return

    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (selectedProject) {
          setSelectedProject(null)
        } else {
          closeModal()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [activeCategory, selectedProject])

  return (
    <section id="projects" className="projects-section">
      <div className="projects-background-grid" />
      <div className="projects-glow projects-glow-left" />
      <div className="projects-glow projects-glow-right" />

      <div className="projects-container">
        {/* SECTION HEADER */}
        <div className="section-heading projects-heading">
          <div className="section-eyebrow">
            <span className="section-line" />
            <span>SELECTED WORKS</span>
            <span className="section-code">RZX / 004</span>
          </div>

          <h2 className="section-title">
            MY <span>PROJECTS.</span>
          </h2>

          <p className="section-description">
            A collection of assignments, learning experiences, and
            projects throughout my journey.
          </p>
        </div>

        {/* PROJECT DIRECTORY */}
        <div className="projects-directory">
          <div className="directory-header">
            <div>
              <span className="directory-label">PROJECT DATABASE</span>
              <h3>EXPLORE MY WORKS / ROY_ZX</h3>
            </div>

            <div className="directory-status">
              <span className="directory-status-dot" />
              ARCHIVE AVAILABLE
            </div>
          </div>

          {/* CATEGORY CARDS */}
          <div className="project-category-grid">
            {projectCategories.map((category) => (
              <article className="project-category-card" key={category.id}>
                <div className="category-card-top">
                  <span>DIRECTORY / {category.number}</span>
                  <span className="category-icon">{category.icon}</span>
                </div>

                <div className="category-card-content">
                  <h3>{category.title}</h3>

                  <span className="category-subtitle">
                    {category.subtitle}
                  </span>

                  <p>{category.description}</p>
                </div>

                <div className="category-card-bottom">
                  <span>
                    {String(category.projects.length).padStart(2, '0')} ITEMS
                  </span>

                  <button
                    className="see-projects-button"
                    onClick={() => openCategory(category)}
                  >
                    SEE THE PROJECTS
                    <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="projects-footer-line">
          <span>END OF DIRECTORY</span>
          <span>RZX_ARCHIVE_004</span>
        </div>
      </div>

      {/* PROJECT MODAL */}
      {activeCategory &&
        createPortal(
          <div
            className="project-modal-backdrop"
            onClick={closeModal}
          >
            <div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${activeCategory.title} projects`}
              onClick={(event) => event.stopPropagation()}
            >
              {/* MODAL HEADER */}
              <div className="project-modal-header">
                <div>
                  <span className="modal-eyebrow">
                    PROJECT DATABASE / {activeCategory.number}
                  </span>

                  <h2>{activeCategory.title}</h2>
                </div>

                <button
                  className="modal-close-button"
                  onClick={closeModal}
                  aria-label="Close popup"
                >
                  ×
                </button>
              </div>

              {/* PROJECT DETAIL */}
              {selectedProject ? (
                <div className="project-detail">
                  <button
                    className="project-back-button"
                    onClick={() => setSelectedProject(null)}
                  >
                    ← BACK TO PROJECT LIST
                  </button>

                  <span className="project-detail-type">
                    {selectedProject.type}
                  </span>

                  <h3>{selectedProject.title}</h3>

                  <p className="project-detail-description">
                    {selectedProject.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  {selectedProject.technologies?.length > 0 && (
                    <div className="project-technologies">
                      {selectedProject.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  )}

                  {/* VIDEO PLAYER */}
                  {selectedProject.video && (
                    <div className="project-media-block">
                      <span className="media-label">
                        VIDEO DOCUMENTATION
                      </span>

                      <div className="project-video-wrapper">
                        <iframe
                          src={selectedProject.video}
                          title={selectedProject.title}
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}

                  {/* IMAGE */}
                  {selectedProject.image && (
                    <div className="project-media-block">
                      <span className="media-label">
                        IMAGE DOCUMENTATION
                      </span>

                      <img
                        className="project-detail-image"
                        src={selectedProject.image}
                        alt={selectedProject.title}
                      />
                    </div>
                  )}

                  {/* EXTERNAL LINK */}
                  {selectedProject.link && (
                    <a
                      className="project-external-link"
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      OPEN PROJECT / EXTERNAL LINK
                      <span>↗</span>
                    </a>
                  )}

                  {/* EMPTY MEDIA */}
                  {!selectedProject.video &&
                    !selectedProject.image &&
                    !selectedProject.link && (
                      <div className="project-no-media">
                        <span>MEDIA NOT ATTACHED</span>

                        <p>
                          Dokumentasi untuk tugas ini belum ditambahkan.
                        </p>
                      </div>
                    )}
                </div>
              ) : (
                /* PROJECT LIST */
                <div className="project-list-view">
                  <div className="project-list-intro">
                    <span>AVAILABLE RECORDS</span>

                    <span>
                      {String(activeCategory.projects.length).padStart(2, '0')}{' '}
                      PROJECTS
                    </span>
                  </div>

                  {activeCategory.projects.length > 0 ? (
                    <div className="project-list">
                      {activeCategory.projects.map((project, index) => (
                        <button
                          className="project-list-item"
                          key={project.id}
                          onClick={() => setSelectedProject(project)}
                        >
                          <span className="project-list-number">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="project-list-info">
                            <strong>{project.title}</strong>
                            <small>{project.type}</small>
                          </span>

                          <span className="project-list-arrow">↗</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="project-empty-state">
                      <span className="empty-state-symbol">◈</span>
                      <h3>NO RECORDS FOUND</h3>

                      <p>
                        Belum ada tugas yang ditambahkan ke kategori ini.
                        Dokumentasi akan ditampilkan di sini setelah tersedia.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* MODAL FOOTER */}
              <div className="project-modal-footer">
                <span>ROY ZX / PERSONAL ARCHIVE</span>
                <span>RZX_{activeCategory.number}_DB</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  )
}

export default Projects

import { employmentHistory, formatEmploymentRange } from '../data/employment'

const Experience = () => (
  <section id="experience" className="experience">
    <div className="container">
      <h2>Experience</h2>
      <div className="tl">
        {employmentHistory.map((job) => (
          <div className="job" key={job.id}>
            <h6 className="when">{formatEmploymentRange(job)}</h6>
            <h3>{job.company} <span>· {job.designation}</span></h3>
            <ul><li>{job.description}</li></ul>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Experience

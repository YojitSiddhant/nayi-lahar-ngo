import { PageShell, SectionIntro } from "../components";
import { teamMembers } from "../site-data";

export default function TeamPage() {
  return (
    <PageShell className="team-page-shell">
      <section className="section-block team-section">
        <SectionIntro
          eyebrow="Our Team"
          title="Experienced educators, counsellors, and development professionals."
          body="Meet the educators, mentors, counsellors, and development professionals guiding the mission and shaping the organisation's work."
        />
        <div className="team-intro-strip">
          <p className="team-intro-chip">Guided by educators and professionals</p>
          <p className="team-intro-note">
            Each profile reflects the experience, credentials, and community commitment behind Nayi Lahar's programs.
          </p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <article className="team-card team-profile-card" key={member.name}>
              <div className="team-photo" />
              <div className="team-card-body">
                <p className="team-role">{member.role}</p>
                <h3>{member.name}</h3>
                <p className="team-credentials">{member.credentials}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

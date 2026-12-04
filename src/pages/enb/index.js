import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { meta } from "../../content_option";
import useGoogleAnalytics from "../../hooks/useGoogleAnalytics ";
import { usePageToc } from "../../hooks/usePageToc";
import { PageTocDesktop, PageTocMobile } from "../../components/page-toc";
import { PageBreadcrumb } from "../../components/page-breadcrumb";
import {
  extendNavTrail,
  navState,
  resolveNavTrail,
} from "../../utils/navTrail";

const PAGE_DESCRIPTION =
  "eNotebook is a personalized study companion that turns lecture notes, tutoring, and practice into one loop — built for students who want to learn better, teachers who want to extend their reach, and education founders ready to scale support without scaling payroll.";

const TOC_ITEMS = [
  { id: "enb-gap", label: "The gap" },
  { id: "enb-loop", label: "One study loop" },
  { id: "enb-signup", label: "Before you sign up" },
  { id: "enb-tools", label: "Tools you can use" },
  { id: "enb-personalization", label: "Personalization" },
  { id: "enb-students", label: "For students" },
  { id: "enb-teachers", label: "For teachers" },
  { id: "enb-founders", label: "For founders" },
  { id: "enb-try", label: "Try it" },
];

export const Enb = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");
  const toc = usePageToc(TOC_ITEMS);
  const location = useLocation();
  const trail = resolveNavTrail(location, "my-work");
  const developerState = navState(
    extendNavTrail(
      location,
      { label: "eNotebook", to: "/enb" },
      "my-work"
    )
  );

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> eNotebook | {meta.title} </title>
          <meta name="description" content={PAGE_DESCRIPTION} />
        </Helmet>

        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <PageBreadcrumb trail={trail} current="eNotebook" />
            <h1 className="display-4 mb-4" style={{ fontSize: "3.8rem" }}>
              eNotebook
            </h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="12">
            <p className="enb-lead">
              <b>Your Notes Deserve a Tutor Who Never Leaves the Room</b>
            </p>
            <p className="enb-lead">{PAGE_DESCRIPTION}</p>
            <p className="enb-byline">
              By Jason Clark &amp; Quincy Clark · Built by Theodore Ja &amp; Toby
              Thaung
              <br />
              Live at{" "}
              <a
                href="https://enotebook.ai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                enotebook.ai
              </a>
            </p>
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="12">
            <div className="enb-btn-row">
              <a
                href="https://enotebook.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text_2"
              >
                <div
                  id="button_p"
                  className="ac_btn btn"
                  style={{ fontSize: "1.5rem" }}
                >
                  Visit eNotebook
                  <div className="ring one"></div>
                  <div className="ring two"></div>
                  <div className="ring three"></div>
                </div>
              </a>
              <Link
                to="/enb-developer-page"
                state={developerState}
                className="text_2"
              >
                <div
                  id="button_h"
                  className="ac_btn btn"
                  style={{ fontSize: "1.5rem" }}
                >
                  For Developers
                  <div className="ring one"></div>
                  <div className="ring two"></div>
                  <div className="ring three"></div>
                </div>
              </Link>
            </div>
          </Col>
        </Row>

        <PageTocMobile toc={toc} />

        <Row className="page-toc-content-row">
          <Col lg="9" className="enb-content-main">
            <section id="enb-gap" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                The gap
              </h3>
              <p className="enb-body">
                Most learners already take notes. Many pay for tutoring. Almost
                everyone crams with flashcards the night before an exam. The
                problem is rarely a lack of tools — it is that those tools live
                in different tabs, different apps, and different moments of the
                week. A patient human tutor cannot sit beside every student
                after every lecture. A stack of notes does not quiz itself.
                Practice decks rarely know what you struggled with in class.
              </p>
              <p className="enb-body">
                That gap — between <em>owning</em> the content and{" "}
                <em>retaining</em> it — is where eNotebook lives.
              </p>
            </section>

            <section id="enb-loop" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                One product, one study loop
              </h3>
              <p className="enb-body">
                eNotebook is a browser-based learning companion that keeps three
                things together:
              </p>
              <ol className="enb-list">
                <li>
                  <b>A personalized AI tutor</b> you can talk to in real time
                </li>
                <li>
                  <b>Your own notes</b> — written, drawn, tagged, and reviewable
                </li>
                <li>
                  <b>Practice built from that work</b> — study guides,
                  flashcards, and quizzes
                </li>
              </ol>
              <p className="enb-body">
                The loop is simple: take notes, talk them through with a tutor,
                then practice what you just learned. A calendar on the dashboard
                helps you keep deadlines and study sessions in view. Everything
                stays in one place, so the conversation about a concept and the
                practice that reinforces it are not split across five apps.
              </p>
            </section>

            <section id="enb-signup" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                What you see before you sign up
              </h3>
              <p className="enb-body">
                Visit{" "}
                <a
                  href="https://enotebook.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  enotebook.ai
                </a>{" "}
                and you land on the public marketing site first — the front door
                for conference visitors, parents, and school partners.
              </p>
              <p className="enb-body">
                The home page opens with a clear promise:{" "}
                <b>Your Personalized Note-Taking Companion.</b> A short product
                demo shows the experience in motion. A feature carousel walks
                through AI tutoring, note review, study guides, practice tests,
                flashcards, curated resources, and in-app note-taking. Pricing
                sits on the same page so you can see what joining costs before
                you create an account.
              </p>
              <p className="enb-body">
                Alongside home, the site includes Contact (for schools and
                partners), FAQ, and an AI Disclosure page that explains when
                generative AI is used, which providers power those features, and
                what that means for your notes and conversations. The marketing
                site&apos;s job is straightforward: explain the product, show the
                price, and give educators a way to reach the team.
              </p>
            </section>

            <section id="enb-tools" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                The tools you can use today
              </h3>
              <p className="enb-body">
                These are the parts of eNotebook that are live for learners right
                now.
              </p>

              <h4 className="enb-h4">
                Chat tutors: one-on-one help that stays with you
              </h4>
              <p className="enb-body">
                Chat is the heart of the product: focused, one-on-one tutoring
                sessions with named AI tutors — <b>Jarvis, Leo, Luka, Luna, and
                Ada</b>. Each tutor has a personality, so learners can pick a
                voice that matches how they like to study. Optional spoken
                replies are available when you want to listen instead of only
                reading.
              </p>
              <p className="enb-body">
                In a session you can upload images, turn a PDF or spreadsheet
                into a conversation, and see math and code rendered clearly in
                the thread. The tutor can work with the notes you already have
                in eNotebook, so the chat is grounded in <em>your</em> material
                — not a generic textbook chapter.
              </p>
              <p className="enb-body">
                Focus mode (one-to-one) is the experience available today. Group
                and lecture-style chat modes are part of the longer roadmap, not
                something we claim as live for every user yet.
              </p>

              <h4 className="enb-h4">
                Notes: your work lives where the tutor lives
              </h4>
              <p className="enb-body">
                Notes stay inside the same product as the tutor. Create as many
                as you need. Use <b>Cornell Notes</b> or <b>Mind Map</b>{" "}
                templates when you want structure, or open the drawing board when
                a diagram says it better than text. Tag notes so you can find
                them later. During chat, the tutor can read those notes with you
                — which turns &quot;I wrote this in lecture&quot; into
                &quot;help me understand what I wrote.&quot;
              </p>

              <h4 className="enb-h4">Study: practice from your material</h4>
              <p className="enb-body">
                The Study area turns notes and conversations into something you
                can rehearse:
              </p>
              <ul className="enb-list">
                <li>
                  <b>Study guides</b> generated from the topics and material you
                  care about
                </li>
                <li>
                  <b>Flashcard decks</b> you can create, import, and export
                </li>
                <li>
                  <b>Practice quizzes</b> scored against your answers
                </li>
              </ul>
              <p className="enb-body">
                This practice is part of the paid experience. It is designed to
                reinforce <em>your</em> weak spots and <em>your</em> notes — not
                a one-size-fits-all question bank.
              </p>

              <h4 className="enb-h4">Dashboard &amp; resources</h4>
              <p className="enb-body">
                The <b>Dashboard</b> calendar helps you track tasks and
                deadlines. <b>Resources</b> offers a curated set of study links
                you can pin for quick return. Together they keep planning and
                discovery next to tutoring and notes, instead of buried in
                another bookmark folder.
              </p>
            </section>

            <section
              id="enb-personalization"
              className="sec_sp page-toc-section"
            >
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                Personalization that starts on day one
              </h3>
              <p className="enb-body">
                When you join, onboarding asks three things that shape the
                experience:
              </p>
              <ul className="enb-list">
                <li>
                  <b>Education level</b> — from elementary through graduate
                  school (and &quot;other&quot;)
                </li>
                <li>
                  <b>Subjects</b> — English, math, science, history, computer
                  science, and more
                </li>
                <li>
                  <b>Starting tutor</b> — which personality you want in the room
                  first
                </li>
              </ul>
              <p className="enb-body">
                That setup is only the beginning. Later sessions draw on your
                notes, conversation history, and quiz attempts. Study guides,
                decks, and quizzes grow out of <em>your</em> work. Choosing a
                tutor is a real learning-style choice — not a cosmetic skin. The
                product adapts to how you study because it is built around the
                material you produce.
              </p>
            </section>

            <section id="enb-students" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                For students: a study habit you can keep
              </h3>
              <p className="enb-body">
                If you are a student — high school, college, or graduate —
                eNotebook is built to sit beside your courses, not replace them.
              </p>
              <p className="enb-body">
                Use it after lecture to clarify a confusing paragraph. Use it
                before an exam to generate a quiz from the notes you already
                took. Use it mid-week when you need someone to walk through a
                problem without waiting for office hours. The same place where
                you jot ideas is the place where you get explanations and
                practice. That continuity is what turns scattered effort into a
                habit.
              </p>

              <div className="enb-callout">
                <h4 className="enb-h4 enb-callout-title">
                  Early Access — available now
                </h4>
                <p className="enb-body">
                  <b>$7.99 / month</b> (currently offered at 50% off as the most
                  popular plan on the site)
                </p>
                <p className="enb-body">Early Access includes:</p>
                <ul className="enb-list">
                  <li>
                    Personalized learning with AI tutors and customizable
                    personalities
                  </li>
                  <li>
                    Notes you can review collaboratively with your tutor
                  </li>
                  <li>
                    Unlimited flashcards and quizzes based on your knowledge
                  </li>
                  <li>Unlimited note creation</li>
                  <li>AI-powered chat tutor</li>
                  <li>Sync across devices</li>
                </ul>
                <p className="enb-body">
                  Ready to try it? Create an account at{" "}
                  <a
                    href="https://enotebook.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    enotebook.ai
                  </a>{" "}
                  and join Early Access.
                </p>
              </div>
            </section>

            <section id="enb-teachers" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                For teachers: extend your reach after the bell
              </h3>
              <p className="enb-body">
                Teachers already do the hardest part — designing the learning.
                eNotebook helps you stretch that work after class without being
                in every student&apos;s inbox at midnight.
              </p>
              <p className="enb-body">
                <b>What you can do with the live tools today:</b> prepare notes
                in Cornell or mind-map form, walk a topic with a tutor the way a
                student would, and generate a quiz or flashcard deck from that
                material. Use it to draft explanations, stress-test a lesson, or
                build practice before you hand it to a class.
              </p>
              <p className="enb-body">
                <b>
                  What we are building for instructors as a partnership
                </b>{" "}
                — listed on the site at <b>$100 / month</b>, marked Coming Soon
                as a self-serve plan:
              </p>
              <ul className="enb-list">
                <li>
                  Custom solutions designed so instructors can integrate AI into
                  a course
                </li>
                <li>
                  Private class spaces where you upload your own notes,
                  textbooks, and learning goals
                </li>
                <li>
                  Monitoring and adjustment of coursework based on student
                  progress
                </li>
                <li>
                  Up to <b>40 student seats</b> registered to your class space
                  (about $300 in listed value)
                </li>
              </ul>
              <p className="enb-body">
                That instructor offer is the conversation to have with our team
                — not a button you click and finish alone. <b>Closed Beta</b> is
                also invite-only for selected students, instructors, and
                universities who want full access early. If that describes you,
                reach out through Contact or use an access code if you already
                have one.
              </p>
            </section>

            <section id="enb-founders" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                For founders and education business owners
              </h3>
              <p className="enb-body">
                If you are starting a tutoring company, an after-school program,
                a micro-school, or a campus learning lab, you are probably asking
                the same questions: How do we give every learner one-to-one help
                without hiring a tutor for every seat? How do we keep practice
                tied to <em>our</em> curriculum? How do we grow from a pilot
                class to a school-wide license?
              </p>
              <p className="enb-body">
                eNotebook&apos;s pricing page already sketches that path — with a
                clear line between what is live and what is next.
              </p>

              <div className="enb-table-wrap">
                <table className="enb-table">
                  <thead>
                    <tr>
                      <th>Offer</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>What it is for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Early Access</b>
                      </td>
                      <td>$7.99 / month</td>
                      <td>
                        <b>Live</b>
                      </td>
                      <td>Individual learners — full core product</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Student</b>
                      </td>
                      <td>$14.99 / month</td>
                      <td>Coming Soon</td>
                      <td>
                        Everything in Early Access, plus AI study groups and
                        lectures, popular course materials, and faster responses
                        for advanced topics
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Instructor</b>
                      </td>
                      <td>$100 / month</td>
                      <td>Coming Soon (partnership)</td>
                      <td>
                        Class spaces, teacher materials, progress monitoring, up
                        to 40 student seats
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Closed Beta</b>
                      </td>
                      <td>Invite only</td>
                      <td>Available by invitation</td>
                      <td>
                        Full access for selected students, instructors, and
                        universities
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>University</b>
                      </td>
                      <td>Prorated / custom</td>
                      <td>Contact us</td>
                      <td>
                        Site-wide license, dedicated onboarding, custom
                        integrations
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="enb-body">
                <b>Why this matters for a new education business:</b>
              </p>
              <ul className="enb-list">
                <li>
                  <b>One-to-one support at a student price.</b> Early Access puts
                  personalized tutoring and practice in reach for individual
                  learners while you validate demand.
                </li>
                <li>
                  <b>Practice tied to your material.</b> Notes, chats, guides,
                  and quizzes stay grounded in what <em>your</em> learners are
                  studying — not a generic bank you cannot control.
                </li>
                <li>
                  <b>A ladder from class to campus.</b> Instructor seats cover a
                  cohort; University licensing covers a site with onboarding and
                  integrations. You can start small and grow without rebuilding
                  your stack.
                </li>
              </ul>
              <p className="enb-body">
                We are not inventing revenue projections for you. We are offering
                a product shape you can pilot with real learners, then expand
                when the classroom or campus is ready.
              </p>
            </section>

            <section id="enb-try" className="sec_sp page-toc-section">
              <h3 className="color_sec py-4 enb-h3" style={{ fontSize: "2rem" }}>
                Try it. Talk to us.
              </h3>
              <p className="enb-body">
                <b>Students</b> — register at{" "}
                <a
                  href="https://enotebook.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  enotebook.ai
                </a>
                , pick your subjects and tutor, and start Early Access.
              </p>
              <p className="enb-body">
                <b>Teachers, founders, and universities</b> — use{" "}
                <a
                  href="https://enotebook.ai/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact
                </a>{" "}
                to tell us about your course, program, or campus. If you have a
                closed-beta code, bring it. If you want a class space or a site
                license, that conversation starts there.
              </p>

              <div className="enb-closing">
                <p>
                  Notes without a tutor go cold. Tutoring without practice fades.
                  Practice without your own material feels random. eNotebook
                  keeps all three in one loop — so learners keep learning after
                  the room empties, and education teams can scale support without
                  pretending every student gets the same hour of human attention.
                </p>
                <p>
                  We would love to meet you at the conference — and online at{" "}
                  <a
                    href="https://enotebook.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    enotebook.ai
                  </a>
                  .
                </p>
              </div>
            </section>
          </Col>

          <Col lg="3" className="page-toc-col d-none d-lg-block">
            <PageTocDesktop toc={toc} />
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};

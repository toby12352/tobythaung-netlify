import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { meta } from "../../content_option";
import useGoogleAnalytics from "../../hooks/useGoogleAnalytics ";
import { usePageToc } from "../../hooks/usePageToc";
import { PageTocDesktop, PageTocMobile } from "../../components/page-toc";
import { PageBreadcrumb } from "../../components/page-breadcrumb";
import { resolveNavTrail } from "../../utils/navTrail";
import muditaLogo from "../../assets/mudita/logo.png";
import imgBilling from "../../assets/mudita/screenshots/Billing.png";
import imgUserManagement from "../../assets/mudita/screenshots/user_management.png";
import imgIpdPortal from "../../assets/mudita/screenshots/IPD portal.png";
import imgDashboard from "../../assets/mudita/screenshots/dashboard.png";
import imgMaintenance from "../../assets/mudita/screenshots/Maintenance.png";
import imgPatientCharts from "../../assets/mudita/screenshots/patient_charts.png";
import imgPatientHistory from "../../assets/mudita/screenshots/patient_history.png";
import imgHospitalPersonalization from "../../assets/mudita/screenshots/hospital personalization.png";

const TOC_ITEMS = [
  { id: "mudita-morning", label: "The morning" },
  { id: "mudita-what", label: "What it is" },
  { id: "mudita-hospital", label: "The hospital" },
  { id: "mudita-patients", label: "Patients & families" },
  { id: "mudita-staff", label: "How staff work" },
  { id: "mudita-personal", label: "Personal to each hospital" },
  { id: "mudita-roles", label: "Roles & access" },
  { id: "mudita-day", label: "A day, end to end" },
  { id: "mudita-scope", label: "What it is & is not" },
  { id: "mudita-closing", label: "Closing" },
];

export const Mudita = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");
  const toc = usePageToc(TOC_ITEMS);
  const location = useLocation();
  const trail = resolveNavTrail(location, "my-work");

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Mudita Hospital | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <PageBreadcrumb trail={trail} current="Mudita Hospital" />
            <div className="mudita-title-row">
              <img
                className="mudita-title-logo"
                src={muditaLogo}
                alt="Mudita Hospital logo"
              />
              <h1 className="display-4 mb-4" style={{ fontSize: "3.8rem" }}>
                Mudita Hospital
              </h1>
            </div>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="12">
            <p className="mudita-lead">
              <b>One Network, Every Desk, Clear Accountability</b>
            </p>
            <p className="mudita-lead">
              A practical look at offline LAN clinic software built for
              day-to-day billing, stock, inpatient stays, and staff permissions
              — written for hospital leaders and technology partners who want
              operations that stay local, personal, and under the hospital’s
              control.
            </p>
          </Col>
        </Row>

        <PageTocMobile toc={toc} />

        <Row className="page-toc-content-row">
          <Col lg="9">
            <section id="mudita-morning" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                The morning that decides whether the day will hold
              </h3>
              <p className="mudita-body">
                Morning in a busy hospital rarely starts with a single queue.
                Outpatient is already printing consults. The pharmacy is
                checking what left the shelf yesterday. Theatre staff need
                cupboard stock that matches what was transferred from the main
                store. On the ward, a family asks what is still owed on an open
                stay. Somewhere between those desks, one patient may have been
                seen in more than one place before lunch.
              </p>
              <p className="mudita-body">
                If each desk keeps its own notebook, the hospital discovers gaps
                only when the cash drawer does not match, a medicine is short,
                or a discharge balance surprises everyone. Mudita Hospital is
                built for that morning: one always-on hospital server on the
                local network, desk PCs that bill and print without the public
                internet, and a permission model that gives each person only the
                work they are meant to do.
              </p>
            </section>

            <section id="mudita-what" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                What Mudita Hospital is
              </h3>
              <p className="mudita-body">
                Mudita Hospital is offline LAN clinic software for day-to-day
                hospital desks. Staff work once the hospital server is on the
                local network. The public internet is not required for ordinary
                billing, stock, inpatient work, or reports.
              </p>
              <p className="mudita-body">
                Architecturally, the hospital runs three pieces that share one
                API and one SQLite database on the server:
              </p>
              <div className="mudita-table-wrap">
                <table className="mudita-table">
                  <thead>
                    <tr>
                      <th>Piece</th>
                      <th>Who uses it</th>
                      <th>What it is for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Clinic app</b>
                      </td>
                      <td>Desk staff and Admin</td>
                      <td>Billing, charts, stays, catalogs, settings</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Admin dashboard</b>
                      </td>
                      <td>Leadership with access</td>
                      <td>
                        Overview, revenue, stock, daily report, audit, master
                        data
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Server</b>
                      </td>
                      <td>Always-on Windows PC</td>
                      <td>Auth, business rules, receipts, backups</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mudita-body">
                Clients never open the database themselves. Permissions are
                enforced on the server. Hiding a menu on the screen is a
                courtesy; the API still refuses what the account is not allowed
                to do.
              </p>
            </section>

            <section id="mudita-hospital" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                How it helps the hospital
              </h3>

              <h4 className="mudita-h4">
                One source of truth on the hospital’s own network
              </h4>
              <p className="mudita-body">
                All records live on the hospital’s server PC. Desk machines
                connect over the LAN. When the building has power and the local
                network is up, the hospital can keep working even if the wider
                internet does not. Backups stay on that machine, with a USB copy
                as the off-machine safety net. The hospital keeps custody of its
                operational data.
              </p>

              <h4 className="mudita-h4">
                Desks that match how the hospital already works
              </h4>
              <p className="mudita-body">
                Mudita covers the desks that move money, stock, and patient
                status through a typical day:
              </p>
              <ul className="mudita-list">
                <li>
                  <b>OPD</b> — outpatient services, consults, and cash billing
                </li>
                <li>
                  <b>Operating theatre (OT)</b> — case bills and cupboard stock
                </li>
                <li>
                  <b>Pharmacy</b> — sales, returns, purchases, transfer to OT,
                  and inventory
                </li>
                <li>
                  <b>Lab</b> — lab services and billing
                </li>
                <li>
                  <b>Patient charts</b> — the shared patient record and visit
                  history
                </li>
                <li>
                  <b>IPD</b> — admissions, deposits, ward charges, daily bills,
                  and discharge
                </li>
                <li>
                  <b>Expenses</b> — money out, grouped so admin reports stay
                  clear
                </li>
              </ul>
              <p className="mudita-body">
                Each billing desk sees <b>its own bills</b> and{" "}
                <b>its own daily cash</b>. Money that is charged to an inpatient
                stay is <b>not</b> counted as that desk’s drawer cash. That
                split is deliberate: the clerk can finish the clinical charge
                without pretending the cash was already collected at the
                counter.
              </p>

              <h4 className="mudita-h4">
                Stock that follows the medicine, not the rumour
              </h4>
              <p className="mudita-body">
                Pharmacy tracks purchase, sale, return-in, and transfer into the
                theatre cupboard. Saleable stock comes off the main store by
                earliest expiry first. Transfers to OT are confirmed slips that
                move quantity into the cupboard; they are not pharmacy cash.
                Low-stock and near-expiry views help Admin and pharmacy catch
                problems before a shelf goes empty or a batch expires unnoticed.
              </p>
              <img
                className="mudita-img"
                src={imgMaintenance}
                alt="Pharmacy Drug Setup maintenance screen with stock levels and low-stock warnings"
              />

              <h4 className="mudita-h4">
                Leadership visibility without mixing every drawer
              </h4>
              <p className="mudita-body">
                The admin dashboard is the day book for the whole hospital.
                Leadership can review income, expenses, stock risk, and an audit
                of who changed what. A clinic desk does not open another
                portal’s bills. Cash reconciliation stays possible because desk
                totals and inpatient cash movements are defined clearly: desk
                cash on one side, IPD deposits, collections, and refunds on the
                other.
              </p>
              <img
                className="mudita-img"
                src={imgDashboard}
                alt="Admin daily report dashboard showing income, expenses, and desk totals"
              />
            </section>

            <section id="mudita-patients" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                How it helps patients and families
              </h3>

              <h4 className="mudita-h4">A chart is the patient</h4>
              <div className="mudita-img-pair">
                <img
                  className="mudita-img"
                  src={imgPatientCharts}
                  alt="Patient Charts list with chart numbers and search"
                />
                <img
                  className="mudita-img"
                  src={imgPatientHistory}
                  alt="Patient chart history across visits and desks"
                />
              </div>
              <p className="mudita-body">
                In Mudita, a <b>patient chart</b> is the record. A name typed
                freely on a bill is not a chart. When staff open a chart, they
                see visit history across OPD, pharmacy, theatre, lab, and the
                ward, together with notes and whether an inpatient stay is still
                open or settled.
              </p>
              <p className="mudita-body">
                That matters for the patient journey. The same person can move
                from outpatient to pharmacy to theatre without becoming three
                disconnected names on three slips. Clerks can attach a bill that
                was written before a chart existed; attachment sets the patient
                link only. Totals, stock, and cash do not get rewritten by
                guesswork.
              </p>

              <h4 className="mudita-h4">Inpatient stays that close cleanly</h4>
              <p className="mudita-body">
                An inpatient has <b>one open stay per chart</b>. Staff can take
                deposits, post ward charges, and charge desk bills onto that
                stay when the chart is linked. Families can work with a{" "}
                <b>daily bill</b>: pay that day, pay later, or reopen when
                needed. <b>Discharge</b> is final. The system settles the whole
                stay: refund the remainder, collect what is owed, or close at
                zero when the balance is already clear. After discharge, further
                deposits and charges are refused, so the stay does not keep
                collecting surprises.
              </p>
              <p className="mudita-body">
                For the family, the benefit is a clearer path from “still open”
                to “settled.” For the hospital, the benefit is one ledger for
                the stay instead of scattered paper that only the last clerk
                understands.
              </p>
            </section>

            <section id="mudita-staff" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                How staff actually work
              </h3>

              <h4 className="mudita-h4">
                Named people, not anonymous shared keys
              </h4>
              <p className="mudita-body">
                Staff sign in with their own accounts. The home screen greets
                them by <b>display name</b>. The language control switches the
                whole clinic between <b>English</b> and <b>မြန်မာ</b>, so the
                same desk can serve a multilingual floor without a second
                product.
              </p>

              <h4 className="mudita-h4">The same bill rail across desks</h4>
              <p className="mudita-body">
                OPD, OT, pharmacy sale, expense, and related flows share a
                familiar rail so training transfers:
              </p>
              <div className="mudita-table-wrap">
                <table className="mudita-table">
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Action</th>
                      <th>Effect</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <kbd className="mudita-kbd">F5</kbd>
                      </td>
                      <td>Save draft</td>
                      <td>Bill stays editable. No cash. No stock.</td>
                    </tr>
                    <tr>
                      <td>
                        <kbd className="mudita-kbd">F6</kbd>
                      </td>
                      <td>Print</td>
                      <td>
                        Receipt opens. Bill can still be edited until it is
                        finalized.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <kbd className="mudita-kbd">F7</kbd>
                      </td>
                      <td>Mark Paid</td>
                      <td>
                        Desk cash. Bill locks. Pharmacy and OT stock move when
                        that desk’s rules say they should.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <kbd className="mudita-kbd">F9</kbd>
                      </td>
                      <td>History</td>
                      <td>That desk’s bills only</td>
                    </tr>
                    <tr>
                      <td>
                        <kbd className="mudita-kbd">Ctrl+F8</kbd>
                      </td>
                      <td>Void Bills</td>
                      <td>Reason required, then confirm</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <img
                className="mudita-img"
                src={imgBilling}
                alt="Pharmacy Return in Bills screen with F-key bill rail actions"
              />
              <p className="mudita-body">
                <b>Charge to IPD</b> appears when a linked chart has an open
                stay. It is intentionally <b>not desk cash</b>. Staff learn one
                muscle memory for “save, print, finalize,” and a clear second
                path for “put this on the stay.”
              </p>
              <img
                className="mudita-img"
                src={imgIpdPortal}
                alt="IPD patient stay ledger with deposits, charges, and discharge"
              />

              <h4 className="mudita-h4">Focus and safety on a busy floor</h4>
              <p className="mudita-body">
                If a desk sits idle for about <b>fifteen minutes</b>, the app
                returns to sign-in. A dead or expired session does the same.
                Staff do not need another desk’s cash screen to finish their own
                work. Help and laminated cheat sheets exist so new hires can
                relearn the rail without inventing procedures under pressure.
              </p>
            </section>

            <section id="mudita-personal" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                Personal to each hospital
              </h3>
              <img
                className="mudita-img"
                src={imgHospitalPersonalization}
                alt="Hospital settings with bill header identity and print preview"
              />
              <p className="mudita-body">
                Mudita is the same product shape for every site, and the content
                is the hospital’s own.
              </p>

              <h4 className="mudita-h4">Hospital identity on every receipt</h4>
              <p className="mudita-body">Admin settings store:</p>
              <ul className="mudita-list">
                <li>Hospital name</li>
                <li>Address</li>
                <li>Two phone numbers</li>
                <li>Logo</li>
              </ul>
              <p className="mudita-body">
                Those details print on receipts, so patients see the hospital
                they walked into, not a generic software label.
              </p>

              <h4 className="mudita-h4">Catalogs the hospital owns</h4>
              <p className="mudita-body">
                Each hospital maintains its own:
              </p>
              <ul className="mudita-list">
                <li>Doctors</li>
                <li>OPD services and prices</li>
                <li>OT services</li>
                <li>Lab services</li>
                <li>
                  Pharmacy items, packing, purchase and sale prices (kyat; sale
                  prices snap to the nearest 50 for cash notes)
                </li>
                <li>Expense categories</li>
              </ul>
              <p className="mudita-body">
                Past bills keep the <b>name and price that were saved</b> at the
                time. Renaming a service later does not rewrite history. That is
                how personalization stays useful without rewriting yesterday’s
                cash.
              </p>

              <h4 className="mudita-h4">Language and staff presentation</h4>
              <p className="mudita-body">
                English / Myanmar is a first-class switch, not an afterthought.
                Display names appear in greetings and staff lists so the
                software talks about people the way the ward already does.
              </p>
            </section>

            <section id="mudita-roles" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                Roles and the user management system
              </h3>
              <p className="mudita-body">
                Accountability in a hospital is not only about money. It is
                about <b>who may see, create, change, or remove</b> operational
                records.
              </p>
              <img
                className="mudita-img"
                src={imgUserManagement}
                alt="Create User screen with module grant matrix for Read Create Update Delete"
              />

              <h4 className="mudita-h4">Admin stays the key holder</h4>
              <p className="mudita-body">
                Only an <b>Admin</b> account can:
              </p>
              <ul className="mudita-list">
                <li>Change hospital settings</li>
                <li>Create and manage users</li>
                <li>Run backup and restore</li>
              </ul>
              <p className="mudita-body">
                Admin has full clinic access and can open Settings. That
                separation keeps “change the hospital” and “bill a patient” from
                collapsing into one casual login.
              </p>

              <h4 className="mudita-h4">
                Everyone else is a named person with grants
              </h4>
              <p className="mudita-body">
                Other accounts are personal. Admin builds access with a{" "}
                <b>grant matrix</b>: for each clinic module, tick{" "}
                <b>Read</b>, <b>Create</b>, <b>Update</b>, and <b>Delete</b>.
              </p>
              <p className="mudita-body">Modules include:</p>
              <ul className="mudita-list">
                <li>Patient charts</li>
                <li>IPD</li>
                <li>OPD</li>
                <li>OT</li>
                <li>Pharmacy</li>
                <li>Lab</li>
                <li>Expenses</li>
              </ul>
              <p className="mudita-body">
                Rules that keep the matrix honest:
              </p>
              <ul className="mudita-list">
                <li>
                  Create, Update, or Delete <b>requires Read</b> on that module
                </li>
                <li>
                  IPD has <b>no Delete</b> grant
                </li>
                <li>
                  Settings and user management are <b>not</b> given out as
                  ordinary ticks — they stay with Admin
                </li>
                <li>
                  A separate <b>Dashboard</b> tick opens the admin analytics app
                  and does <b>not</b> open clinic Settings
                </li>
              </ul>
              <p className="mudita-body">
                The clinic sidebar shows only the modules that account can read.
                A pharmacy clerk with pharmacy grants lands in pharmacy work. A
                person with patient-chart create may see{" "}
                <b>Create New Patient</b>; someone without that grant does not.
                Multi-module staff get a unified sidebar instead of juggling
                several shared passwords.
              </p>

              <h4 className="mudita-h4">Why this helps leadership</h4>
              <div className="mudita-table-wrap">
                <table className="mudita-table">
                  <thead>
                    <tr>
                      <th>Concern</th>
                      <th>How Mudita answers</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Too many people see every desk</td>
                      <td>Grant only the modules each role needs</td>
                    </tr>
                    <tr>
                      <td>Shared passwords after staff leave</td>
                      <td>Deactivate or rewrite a named account</td>
                    </tr>
                    <tr>
                      <td>Dashboard for finance, Settings for Admin</td>
                      <td>Dashboard grant is separate from Settings</td>
                    </tr>
                    <tr>
                      <td>“The screen hid it, so it was safe”</td>
                      <td>Server still enforces permissions</td>
                    </tr>
                    <tr>
                      <td>Audit questions</td>
                      <td>
                        Dashboard audit and catalog history show who changed
                        what
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mudita-body">
                In short: <b>Admin designs the hospital’s access. Each staff
                member receives a personal login. The server enforces the
                design.</b>
              </p>
            </section>

            <section id="mudita-day" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                A day, end to end
              </h3>
              <ol className="mudita-day-steps">
                <li>Patient arrives</li>
                <li>Chart found or created</li>
                <li>OPD / Lab / Pharmacy / OT bills as needed</li>
                <li>Optional Charge to IPD on an open stay</li>
                <li>
                  Pharmacy stock moves on paid sales / confirmed transfers
                </li>
                <li>IPD deposits, daily bills, discharge settlement</li>
                <li>Each desk reconciles its cash</li>
                <li>Admin reviews the hospital day and backups</li>
              </ol>
              <p className="mudita-body">
                That path is ordinary hospital work. Mudita’s job is to keep the
                path continuous: one chart, clear cash vs stay charges, stock
                that moves with confirmed actions, and staff accounts that match
                real jobs.
              </p>
            </section>

            <section id="mudita-scope" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                What Mudita is — and what it is not
              </h3>
              <p className="mudita-body">
                Mudita is built for{" "}
                <b>
                  reliable day-to-day billing, stock, inpatient cash, and
                  operational reports
                </b>{" "}
                on a closed hospital LAN.
              </p>
              <div className="mudita-split">
                <div className="mudita-split-card">
                  <h4 className="mudita-h4">It is</h4>
                  <ul className="mudita-list">
                    <li>Offline-capable after install</li>
                    <li>
                      Desk-shaped for OPD, OT, pharmacy, lab, patients, IPD, and
                      expenses
                    </li>
                    <li>
                      Personalized to the hospital’s identity and catalogs
                    </li>
                    <li>
                      Permissioned through Admin-managed grants on the server
                    </li>
                    <li>Backed up under the hospital’s own custody</li>
                  </ul>
                </div>
                <div className="mudita-split-card">
                  <h4 className="mudita-h4">It is not</h4>
                  <ul className="mudita-list">
                    <li>A certified medical device</li>
                    <li>
                      A full electronic health record or clinical
                      decision-support system
                    </li>
                    <li>
                      A cloud product that holds the hospital’s database on
                      someone else’s servers
                    </li>
                  </ul>
                </div>
              </div>
              <p className="mudita-body">
                Clinical judgment stays with the staff. Software reduces
                operational fog — mismatched cash, lost stock, unclear stays,
                shared passwords — so the hospital can spend attention on care.
              </p>
            </section>

            <section id="mudita-closing" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 mudita-h3"
                style={{ fontSize: "2rem" }}
              >
                Closing invitation
              </h3>
              <div className="mudita-closing">
                <p>
                  If your hospital still stitches the day together with separate
                  books, shared logins, and end-of-day surprises, Mudita
                  Hospital is a concrete alternative:{" "}
                  <b>
                    one local network, personalized catalogs and receipts,
                    patient charts that travel with the person, desks that own
                    their cash, and a user system that makes accountability
                    personal.
                  </b>
                </p>
                <p>
                  For technology partners and peer hospitals, the interesting
                  part is not a fashion stack. It is a design that respects how
                  a hospital floor already moves — and then makes that movement
                  visible, printable, and assignable to the people who do the
                  work.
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

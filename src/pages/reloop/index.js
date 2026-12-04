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
import { WaveLink } from "../../components/wave-link";
import {
  extendNavTrail,
  navState,
  resolveNavTrail,
} from "../../utils/navTrail";
import AccordionGallery from "../../components/accordion-gallery/AccordionGallery";
import reloopLogo from "../../assets/reloop/Reloop Logo.png";
import customerHome from "../../assets/reloop/screenshots/customer-home.PNG";
import customerStore from "../../assets/reloop/screenshots/customer-store.PNG";
import customerOrders from "../../assets/reloop/screenshots/customer-orders.PNG";
import customerReceipt from "../../assets/reloop/screenshots/customer-receipt.PNG";
import partnerHome from "../../assets/reloop/screenshots/partner-home.PNG";
import partnerNewlisting from "../../assets/reloop/screenshots/partner-newlisting.PNG";
import partnerListings from "../../assets/reloop/screenshots/partner-listings.PNG";
import partnerOrders from "../../assets/reloop/screenshots/partner-orders.PNG";
import partnerStoreEdit from "../../assets/reloop/screenshots/partner-storeEdit.PNG";

const CUSTOMER_SCREENSHOTS = [
  { image: customerHome, label: "Home", alt: "Home" },
  { image: customerStore, label: "Store", alt: "Store" },
  { image: customerOrders, label: "Orders", alt: "Orders" },
  { image: customerReceipt, label: "Receipt", alt: "Receipt" },
];

const PARTNER_SCREENSHOTS = [
  { image: partnerHome, label: "Home", alt: "Home" },
  { image: partnerNewlisting, label: "New listing", alt: "New listing" },
  { image: partnerListings, label: "Listings", alt: "Listings" },
  { image: partnerOrders, label: "Orders", alt: "Orders" },
  { image: partnerStoreEdit, label: "Store edit", alt: "Store edit" },
];

const SCREENSHOT_ASPECT = 2622 / 1206;

const TOC_ITEMS = [
  { id: "reloop-closing-time", label: "Closing time" },
  { id: "reloop-three-doors", label: "Three doors" },
  { id: "reloop-customers", label: "Customers" },
  { id: "reloop-stores", label: "Stores" },
  { id: "reloop-store-team", label: "Store team" },
  { id: "reloop-staff", label: "Reloop staff" },
  { id: "reloop-personal", label: "Personal" },
  { id: "reloop-website", label: "Website" },
  { id: "reloop-new-business", label: "New businesses" },
  { id: "reloop-join", label: "Join" },
];

export const ReLoop = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");
  const toc = usePageToc(TOC_ITEMS);
  const location = useLocation();
  const trail = resolveNavTrail(location, "my-work");
  const developerState = navState(
    extendNavTrail(location, { label: "Reloop", to: "/reloop" }, "my-work")
  );

  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Reloop | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <PageBreadcrumb trail={trail} current="Reloop" />
            <div className="reloop2-title-row">
              <img
                className="reloop2-title-logo"
                src={reloopLogo}
                alt="Reloop logo"
              />
              <h1 className="display-4 mb-4" style={{ fontSize: "3.8rem" }}>
                Reloop
              </h1>
            </div>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="12">
            <p className="reloop2-lead">
              The last trays of the day do not have to be the end of the story
            </p>
            <p className="reloop2-lead">
              <b>Save More. Waste Less.</b>
            </p>
            <p className="reloop2-lead">
              Reloop is a surplus marketplace for Vientiane: cafés, bakeries, and
              shops turn good leftover food into reserved bags people can afford,
              while stores recover value they would have thrown away. Neighbors
              browse, reserve, pay in LAK, and pick up in person. Stores list,
              fulfill, and run a small team from one partner app. Around them sit
              a public website that tells the story, and a staff console that
              keeps the marketplace trusted.
            </p>
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="12">
            <Link
              to="/reloop-architecture"
              state={developerState}
              className="text_2"
            >
              <div
                id="button_p"
                className="ac_btn btn"
                style={{ fontSize: "1.5rem" }}
              >
                Architecture
                <div className="ring one"></div>
                <div className="ring two"></div>
                <div className="ring three"></div>
              </div>
            </Link>
          </Col>
        </Row>

        <PageTocMobile toc={toc} />

        <Row className="page-toc-content-row">
          <Col lg="9">
            <section
              id="reloop-closing-time"
              className="sec_sp page-toc-section"
            >
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Closing time, trays still full
              </h3>
              <p className="reloop2-body">
                It is near the end of service. The kitchen did its work. The
                counters look fine. Then someone looks at what is left: pastries
                that will not sell tomorrow, prepared food that is still good
                tonight, grocery that sits one day closer to write-off.
              </p>
              <p className="reloop2-body">
                In many cities that surplus becomes waste, or a last-minute
                scramble on social media. Reloop exists so a food business can
                turn that moment into a simple, trusted loop: list a bag, set a
                pickup window, and meet a customer who already wants a better
                deal nearby.
              </p>
              <p className="reloop2-body">
                That loop is the product. Everything else — two phone apps, a
                bilingual website, store roles, and Reloop’s own operator desk —
                exists to make that loop feel personal, fair, and easy to run.
              </p>
            </section>

            <section
              id="reloop-three-doors"
              className="sec_sp page-toc-section"
            >
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                One platform, three doors
              </h3>
              <p className="reloop2-body">
                Reloop is one marketplace with clear doors for each person in
                the room.
              </p>
              <div className="reloop2-table-wrap">
                <table className="reloop2-table">
                  <thead>
                    <tr>
                      <th>Door</th>
                      <th>Who it is for</th>
                      <th>What it does</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Reloop</b>
                      </td>
                      <td>Customers</td>
                      <td>
                        Discover surplus nearby, reserve a bag, pay, and collect
                        it at the store
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Reloop Partner</b>
                      </td>
                      <td>Owners and store teams</td>
                      <td>
                        List surplus, manage orders, and hand bags over at the
                        counter
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Public website</b>
                      </td>
                      <td>Neighbors and partners discovering the brand</td>
                      <td>
                        Story, how it works, impact, partner invitation,
                        contact, and legal pages — in English and Lao
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Staff console</b>
                      </td>
                      <td>Reloop operators</td>
                      <td>
                        Keep the marketplace healthy from a private operations
                        desk, separate from the marketing site and phone apps
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="reloop2-body">
                The same person may shop on Reloop and also belong to a store on
                Reloop Partner. A login alone does not open a store’s records.
                Membership in that store does. Shoppers see approved stores and
                live bags. Store teams see only the stores they belong to.
                Reloop staff see the marketplace through roles that the phone
                apps cannot grant.
              </p>
            </section>

            <section id="reloop-customers" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Built for the people who reserve a bag
              </h3>
              <p className="reloop2-body">
                For customers, Reloop is a short path from “I want something good
                for less” to “I am picking it up tonight.”
              </p>
              <div className="reloop2-accordion-gallery">
                <AccordionGallery
                  items={CUSTOMER_SCREENSHOTS}
                  defaultIndex={1}
                  aspectRatio={SCREENSHOT_ASPECT}
                />
              </div>
              <p className="reloop2-body">
                They browse nearby surplus and open a listing to see the price,
                the discount story, and the pickup window. They reserve, pay in
                LAK the way people already pay — through a bank-app flow that
                fits Laos — and receive a QR code that belongs to their
                order. Favorites keep the bags and stores they care about close.
                Order status walks with them from payment through ready for
                pickup to collected.
              </p>
              <p className="reloop2-body">
                English and Lao are both first-class. The product speaks the
                language someone prefers, on screens written for that choice, so
                the marketplace feels local rather than translated as an
                afterthought.
              </p>
              <p className="reloop2-body">
                The result is personal: a bag near their neighborhood, a window
                that fits their evening, a code that proves the order is theirs,
                and a reminder when it is time to collect.
              </p>
            </section>

            <section id="reloop-stores" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Built for the kitchens and counters that create the surplus
              </h3>
              <p className="reloop2-body">
                For cafés, bakeries, groceries, and other food businesses, Reloop
                Partner is the store’s side of the same loop.
              </p>
              <div className="reloop2-accordion-gallery">
                <AccordionGallery
                  items={PARTNER_SCREENSHOTS}
                  defaultIndex={2}
                  aspectRatio={SCREENSHOT_ASPECT}
                />
              </div>
              <p className="reloop2-body">
                A store presents itself with a name, address, photos, and a
                pickup pin people can find. The team lists end-of-day bags and
                grocery surplus, sets quantity, price in LAK, and a clear pickup
                window, then watches who is coming. When a customer arrives, the
                counter confirms the order and hands the bag over.
              </p>
              <p className="reloop2-body">
                The counter stays simple on purpose: who reserved, when they
                should arrive, and that this order is theirs to release. That is
                how surplus becomes revenue instead of write-off — without
                turning closing time into another full delivery operation.
              </p>
              <p className="reloop2-body">
                Merchants who want to join meet a marketplace designed around
                local pickup, local payments, and bilingual trust. They are not
                asked to become a logistics company. They are asked to list what
                is left and welcome the people who reserved it.
              </p>
            </section>

            <section id="reloop-store-team" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                How a store manages its people
              </h3>
              <p className="reloop2-body">
                A food business rarely runs on one login forever. Reloop treats
                the store as a team with roles.
              </p>
              <div className="reloop2-table-wrap">
                <table className="reloop2-table">
                  <thead>
                    <tr>
                      <th>Role</th>
                      <th>What they can do</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Owner</b>
                      </td>
                      <td>
                        Creates the store and holds the full keys; invites
                        managers and staff; keeps sensitive bank payout details
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Manager</b>
                      </td>
                      <td>Helps run listings and orders for the store</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Staff</b>
                      </td>
                      <td>
                        Focuses on fulfillment and handover at the counter
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="reloop2-body">
                Membership is the gate. Signing into Reloop Partner is not
                enough; a person only sees a store’s listings and orders when
                they are a member of that store. A new store is approved before
                it appears to shoppers, so trust on the customer side starts with
                a real partner, not an anonymous listing.
              </p>
              <p className="reloop2-body">
                That model lets a founder keep control, a manager keep the day
                moving, and a front-of-house person fulfill without needing the
                whole business account. The store stays one place in the
                marketplace, with several people who each see what their role
                requires.
              </p>
            </section>

            <section id="reloop-staff" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                How Reloop manages its own staff
              </h3>
              <p className="reloop2-body">
                Running a two-sided marketplace also means Reloop has an
                internal desk: people who watch orders, support partners, and
                keep the room fair.
              </p>
              <p className="reloop2-body">
                That work lives in a dedicated <b>staff console</b> — a private
                web desk, not a page on the marketing site and not a third phone
                app. Operators sign in with a username on that host. Access comes
                from Reloop’s staff allowlist and roles. A shopping account on
                the phone apps does not open this desk.
              </p>
              <div className="reloop2-table-wrap">
                <table className="reloop2-table">
                  <thead>
                    <tr>
                      <th>Who</th>
                      <th>What they see</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Shopper</b>
                      </td>
                      <td>Approved stores and live bags in the customer app</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Store member</b>
                      </td>
                      <td>
                        Only the stores they belong to, through Reloop Partner
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Reloop staff</b>
                      </td>
                      <td>
                        Marketplace operations through the staff console,
                        limited to the portals their custom role grants
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Superadmin</b>
                      </td>
                      <td>
                        The whole console — the protected role that can open
                        every portal
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="reloop2-body">
                Around the superadmin role, <b>custom roles</b> receive only the
                portals they need. Each portal can be granted as view, create,
                update, or delete. Authorization is enforced in the system
                itself; a button on the screen is not the permission.
              </p>
              <div className="reloop2-table-wrap">
                <table className="reloop2-table">
                  <thead>
                    <tr>
                      <th>Portal</th>
                      <th>Grant levels</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Dashboard</b>
                      </td>
                      <td>View, create, update, delete</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Orders</b>
                      </td>
                      <td>View, create, update, delete</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Customers</b>
                      </td>
                      <td>View, create, update, delete</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Vendors</b>
                      </td>
                      <td>View, create, update, delete</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Payroll</b>
                      </td>
                      <td>View, create, update, delete</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="reloop2-body">
                Sessions stay private to the console. Administrative actions are
                recorded. The desk is built so founders can give a teammate a
                focused job — reading the order report, working Orders,
                supporting vendors — without handing them every key in the
                building.
              </p>
              <p className="reloop2-body">
                That is Reloop’s user-management story at the platform layer:
                clear roles, least privilege, and a separation between “I shop,”
                “I work at a store,” and “I operate Reloop.”
              </p>
            </section>

            <section id="reloop-personal" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Personal, on purpose
              </h3>
              <p className="reloop2-body">
                Surplus marketplaces fail when they feel generic. Reloop is
                designed to feel like it knows where you are and what you need
                tonight.
              </p>
              <p className="reloop2-body">
                A person meets the product in <b>Lao or English</b>. Discovery is
                rooted in <b>Vientiane</b> — nearby stores, readable addresses, a
                pickup pin that belongs to a real counter. Saved bags and stores
                make return visits faster. Push messages follow <b>their</b>{" "}
                order: paid, ready for pickup, collected.
              </p>
              <p className="reloop2-body">
                A store meets the product as <b>itself</b>: its name, its story,
                its logo and banner, its hours of pickup, its own team. The
                marketplace does not flatten every partner into the same card. It
                presents the place people will walk into.
              </p>
              <p className="reloop2-body">
                Impact is personal too. Money stays in a household that paid less
                for something good. Food stays out of the bin. The brand line is
                not decoration — <b>Save More. Waste Less.</b> is the daily
                outcome of a reserved bag that gets picked up.
              </p>
            </section>

            <section id="reloop-website" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                The marketing website: the story before the download
              </h3>
              <p className="reloop2-body">
                Before someone opens an app, they meet Reloop on the public
                website.
              </p>
              <p className="reloop2-body">
                The site is the brand’s front door: home, our story, how it
                works, impact, for businesses, contact, and legal pages —
                available in English and Lao. It explains the mission, shows how
                the loop works, invites stores to partner, and gives neighbors a
                clear path to the apps. Legal pages sit in the open so trust is
                readable, not buried.
              </p>
              <p className="reloop2-body">
                Checkout and store operations stay in the phone apps. The
                website’s job is invitation and clarity: what Reloop is, who it
                is for, and how to join. For a conference room full of founders
                and merchants, that public story is the handshake; the apps are
                the handshake that continues after they leave.
              </p>
            </section>

            <section
              id="reloop-new-business"
              className="sec_sp page-toc-section"
            >
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Why this helps a new food business
              </h3>
              <p className="reloop2-body">
                If you are opening a café, bakery, cloud kitchen, or grocery
                concept, Reloop is a practical second channel for the food that
                did not sell the first time.
              </p>
              <p className="reloop2-body">
                You recover revenue from surplus that would have been a loss. You
                waste less, which matters for cost and for the story you tell
                your city. You reach people who already want a nearby deal,
                without building a delivery fleet. You run the counter with a
                small team — owner, manager, staff — each with a role that fits
                the floor. You sit inside a bilingual product built for Laos:
                LAK, local payment habits, Lao and English, and pickup that
                matches how people already move through Vientiane.
              </p>
              <p className="reloop2-body">
                Customers get a trusted way to save. Merchants get a trusted way
                to clear the last trays. Reloop’s own staff keep the marketplace
                honest through a role-based console. The website carries the
                invitation. The apps carry the work.
              </p>
            </section>

            <section id="reloop-join" className="sec_sp page-toc-section">
              <h3
                className="color_sec py-4 reloop2-h3"
                style={{ fontSize: "2rem" }}
              >
                Come join the loop
              </h3>
              <div className="reloop2-closing">
                <p>
                  If you run a food business, Reloop is where your surplus finds
                  a second chance with a customer who wants it tonight.
                </p>
                <p>
                  If you are a neighbor looking for better value, Reloop is where
                  a reserved bag waits at a store near you.
                </p>
                <p>
                  If you are building something new in this room — a concept, a
                  brand, a first location — Reloop is a platform shaped for that
                  reality: local, bilingual, role-aware, and built so good food
                  keeps moving.
                </p>
                <p>
                  <b>Start here:</b>{" "}
                  <WaveLink
                    href="https://reloop.lbylimited.com"
                    className="wave-link--inline"
                  >
                    https://reloop.lbylimited.com
                  </WaveLink>
                </p>
                <p>
                  <b>Talk to us:</b>{" "}
                  <WaveLink
                    href="mailto:admin@lbylimited.com"
                    className="wave-link--inline"
                  >
                    admin@lbylimited.com
                  </WaveLink>
                </p>
              </div>
              <p className="reloop2-tagline">
                Reloop — Save More. Waste Less.
              </p>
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

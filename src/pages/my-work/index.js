import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { datafeatured, dataresumeCard, datapersonal, meta } from "../../content_option";
import useGoogleAnalytics from "../../hooks/useGoogleAnalytics ";
import { Link } from "react-router-dom";
import { entryTrail, navState } from "../../utils/navTrail";
import TiltedCard, { TiltedCardLayer } from "../../components/tilted-card/TiltedCard";

const MY_WORK_STATE = navState(entryTrail("my-work"));
const ACTION_TONES = ["blue", "green", "amber", "red", "violet"];

const WorkCards = ({ items, keyPrefix, landscape = false }) => (
  <div className="work_cards">
    {items.map((data, i) => {
      const label = data.title || data.description || "Work card";
      const height = landscape ? "200px" : "280px";
      const viewTone = ACTION_TONES[i % ACTION_TONES.length];
      const primaryTone = ACTION_TONES[(i + 1) % ACTION_TONES.length];
      const secondaryTone = ACTION_TONES[(i + 2) % ACTION_TONES.length];
      return (
        <div
          key={`${keyPrefix}-${i}`}
          className={`work_card_wrap${landscape ? " work_card_wrap--landscape" : ""}${
            data.imageFit === "contain" ? " work_card_wrap--contain" : ""
          }`}
        >
          <TiltedCard
            imageSrc={data.img}
            altText={label}
            captionText={label}
            showTooltip={false}
            containerHeight={height}
            containerWidth="100%"
            imageHeight={height}
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.04}
            glare={0.45}
            shadow={0.45}
            introDelay={i * 120}
            backContent={
              <div className="work_card_back">
                <p className="work_card_description">{data.description}</p>
                <div className="work_card_actions">
                  {data.link && data.link.startsWith("/") ? (
                    <Link
                      to={data.link}
                      state={MY_WORK_STATE}
                      className="po_btn action-btn"
                      data-tone={primaryTone}
                      data-no-flip=""
                    >
                      {data.linkLabel || "Read More"}
                    </Link>
                  ) : (
                    data.link && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={data.link}
                        className="po_btn action-btn"
                        data-tone={primaryTone}
                        data-no-flip=""
                      >
                        {data.linkLabel || "Visit Site"}
                      </a>
                    )
                  )}
                  {data.website && (
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={data.website}
                      className="po_btn action-btn"
                      data-tone={secondaryTone}
                      data-no-flip=""
                    >
                      {data.websiteLabel || "Visit Site"}
                    </a>
                  )}
                </div>
              </div>
            }
          >
            <TiltedCardLayer depth={28}>
              <div className="work_card_front">
                <h3 className="work_card_title">{data.title || label}</h3>
                <span
                  className="po_btn work_card_view action-btn action-btn--static"
                  data-tone={viewTone}
                  aria-hidden="true"
                >
                  View
                </span>
              </div>
            </TiltedCardLayer>
          </TiltedCard>
        </div>
      );
    })}
  </div>
);

export const MyWork = () => {
  useGoogleAnalytics("G-ZVC52HVG8Q");

  return (
    <HelmetProvider>
      <Container className="About-header my-work-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title> My Work | {meta.title} </title>{" "}
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4" style={{ fontSize: "3.8rem" }}>
              {" "}
              My Work{" "}
            </h1>{" "}
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <WorkCards items={datafeatured} keyPrefix="featured" />

        <Row className="sec_sp">
          <Col lg="8">
            <h3
              className="color_sec py-4 po_section_title"
              style={{ fontSize: "2rem" }}
            >
              Resume
            </h3>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <WorkCards items={dataresumeCard} keyPrefix="resume" landscape />

        <Row className="sec_sp">
          <Col lg="8">
            <h3
              className="color_sec py-4 po_section_title"
              style={{ fontSize: "2rem" }}
            >
              Personal Projects
            </h3>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <WorkCards items={datapersonal} keyPrefix="personal" />
      </Container>
    </HelmetProvider>
  );
};

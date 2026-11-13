// Renders a card from the rows the content API returns in `parsed`. The markup
// and class names match the HTML the API also sends, so the content-card styles
// apply; that HTML is never injected, so no remote markup runs in the page.
import { Fragment } from "react";
import capitalize from "lodash/capitalize";

const withUtmSource = (url) => {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("utm_source", "pulse_extension");
    return parsed.toString();
  } catch {
    return url;
  }
};

// "https://www.example.com/" -> "example.com"
const toDisplayUrl = (url = "") =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");

const TagHeader = ({ tags }) => (
  <div className="header">
    {tags.filter(Boolean).map((tag, idx) => (
      <Fragment key={idx}>
        {idx > 0 && " • "}
        <span className="tag">{tag}</span>
      </Fragment>
    ))}
  </div>
);

const LinkPreview = ({ url, preview }) => {
  const { title, description, image, favicon, domain } = preview;
  return (
    <a
      className="link-preview"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {image && <img className="link-preview-image" src={image} alt="" />}
      <div className="link-preview-body">
        <div className="link-preview-site">
          {favicon && <img src={favicon} alt="" />}
          <span>{domain}</span>
        </div>
        <div className="link-preview-title">{title}</div>
        {description && (
          <div className="link-preview-description">{description}</div>
        )}
      </div>
    </a>
  );
};

// "⌘ + Shift + M" -> ⌘ + Shift + M as keys; alternatives are split by "//"
const Shortcut = ({ shortcut }) =>
  shortcut
    .split("//")
    .map((combo) => combo.trim())
    .filter(Boolean)
    .map((combo, comboIdx) => (
      <Fragment key={comboIdx}>
        {comboIdx > 0 && (
          <>
            {" "}
            <span className="shortcut-separator">or</span>{" "}
          </>
        )}
        {combo.split("+").map((key, keyIdx) => (
          <Fragment key={keyIdx}>
            {keyIdx > 0 && " + "}
            <span className="key">{key.trim()}</span>
          </Fragment>
        ))}
      </Fragment>
    ));

const VocabCard = ({ name, description, ex }) => (
  <div className="card">
    <h6>Word</h6>
    <h4>{capitalize(name)}</h4>
    <h6 style={{ marginTop: "0.8em" }}>Definition</h6>
    <p>{description}</p>
    <h6 style={{ marginTop: "0.8em" }}>Example</h6>
    <p>{ex}</p>
  </div>
);

const TechCard = ({ url, L0, tags, title, description, preview }) => {
  const trackedUrl = withUtmSource(url);
  return (
    <div className="card">
      <TagHeader tags={[L0, ...(tags || [])]} />
      <h4>{capitalize(title)}</h4>
      {description && <p>{description}</p>}
      {preview ? (
        <LinkPreview url={trackedUrl} preview={preview} />
      ) : (
        <a href={trackedUrl} target="_blank" rel="noopener noreferrer">
          {toDisplayUrl(url)}
        </a>
      )}
    </div>
  );
};

const KeybindingCard = ({ mac, windows, title, description, group }) => (
  <div className="card">
    <TagHeader tags={[group]} />
    <h4>{capitalize(title)}</h4>
    {description && <p>{description}</p>}
    {mac && (
      <div className="shortcut-container">
        <div className="platform">MACOS</div> <Shortcut shortcut={mac} />
      </div>
    )}
    {windows && (
      <div className="shortcut-container">
        <div className="platform">WINDOWS</div> <Shortcut shortcut={windows} />
      </div>
    )}
  </div>
);

const CARDS = {
  vocab: VocabCard,
  code404: TechCard,
  keybindings: KeybindingCard,
};

export default function CardContent({ entityId, rows = [] }) {
  const Card = CARDS[entityId];
  if (!Card) return null;
  return rows.map((row, idx) => <Card key={row.id || idx} {...row} />);
}

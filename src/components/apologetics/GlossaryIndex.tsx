import { Link } from "react-router-dom";
import { STUDIES, topicById } from "@/data/apologetics-library";
import { glossaryIndex } from "@/lib/apologetics-glossary-index";
import { apColor as color, studyUrl } from "@/lib/apologetics-links";
import { plural } from "@/lib/site-format";
import { useSiteLanguage } from "@/lib/language";
import "./glossary-index.css";

const INDEX = glossaryIndex(STUDIES);

/**
 * The question library's glossary index (plan APOLOGETICS-FIELDS job 13.1), between the fields and the search: the
 * glossaries as words with their field's dot, then every term A–Z behind one closed row, each a link to its entry. The
 * letters show only on the English page: the page translator swaps the terms in the other languages, where the A–Z
 * order no longer holds (the glossary page hides its letters there too).
 */
export function GlossaryIndex() {
  const english = useSiteLanguage() === "en";
  return <section className="ap-glossary-index" aria-label="Glossary index">
    <p className="ap-eyebrow">Glossary index</p>
    <ul className="ap-glossary-sources">{INDEX.glossaries.map(({ study, count }) => <li key={study.id} style={color(topicById(study.topic)!.color)}>
      <Link to={studyUrl(study.id)}><i aria-hidden="true" />{study.title}</Link><small>{plural(count, "{n} term", "{n} terms")}</small></li>)}</ul>
    <details className="ap-glossary-all"><summary><strong>{plural(INDEX.count, "All {n} terms, A to Z", "All {n} terms, A to Z")}</strong><span aria-hidden="true" /></summary>
      <div className="ap-glossary-letters">{INDEX.letters.map(({ letter, terms }) => <section key={letter} aria-label={english ? letter : undefined}>
        {english && <h3>{letter}</h3>}
        <ul>{terms.map((term) => { const topic = topicById(term.topic)!; return <li key={term.key} style={color(topic.color)}>
          <Link to={studyUrl(term.glossary) + "#term-" + term.termId}><i aria-hidden="true" />{term.term}</Link>{term.shared && <small>{topic.short}</small>}</li>; })}</ul>
      </section>)}</div>
    </details>
  </section>;
}

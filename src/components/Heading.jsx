export default function Heading({ kicker, title, ghost }) {
  return (
    <div className="heading">
      {ghost && <b className="ghost" aria-hidden="true" dir="ltr">{ghost}</b>}
      <span className="kicker" dir="auto">// {kicker}</span>
      <h2>{title.split(' ').map((w, i) => <span className="word" key={i}><span>{w}</span></span>)}</h2>
    </div>
  );
}

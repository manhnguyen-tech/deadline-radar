import type {Notice} from "../lib/feed";

export function Sources({notice}:{notice:Notice}) {
  return <>{notice.references?.map(({source,url,published,excerpt},index)=>
    <span key={index}>{index>0 && " · "}
      {url?<a href={url} target="_blank" rel="noreferrer">{source}</a>:source}
      {published && " · "+published}{excerpt && " (trích đoạn)"}
    </span>)}</>;
}

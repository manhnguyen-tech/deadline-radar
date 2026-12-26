import { famiUrl } from "../../../fixtures/demo";

const listing="https://fami.hust.edu.vn/thong-bao-sinh-vien/";

export async function GET() {
  const signal=AbortSignal.timeout(8000);
  async function load(url:string) {
    const response=await fetch(url,{signal,cache:"no-store",redirect:"error"});
    if (!response.ok) throw new Error("FAMI");
    return response.text();
  }
  try {
    const index=await load(listing);
    const entry=index.split('<h2 class="article-title">').find(s=>s.startsWith('<a href="'+famiUrl+'">'));
    const published=entry?.match(/^<a [^>]*>[^<]+<\/a><\/h2>\s*<div class="date-repeat-instance">(\d\d\/\d\d\/\d{4})<\/div>/)?.[1];
    if (!published) throw new Error("Danh sách");
    const html=await load(famiUrl);
    const title=html.match(/<h1>([^<]+)<\/h1>/)?.[1];
    const body=html.match(/<div class="article-content">([\s\S]*?)<\/div>/)?.[1];
    if (!title || !body) throw new Error("Bài đăng");
    // Send text only. Drop the contact line, including the email address.
    const text=body.replace(/<\/(?:li|p)>/g,"\n").replace(/<[^>]*>/g,"")
      .split(/\r?\n/).map(line=>line.trim()).filter(line=>line && !line.includes("@")).join("\n");
    return Response.json({title,published,text},{headers:{"Cache-Control":"no-store"}});
  } catch {
    return Response.json({error:"Không đọc được bài FAMI."},{status:502});
  }
}

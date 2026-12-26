import { useState } from "react";
import { Check, FlaskConical, Plus, Trash2, Undo2 } from "lucide-react";
import { blankCourse, type Profile as Data, type Course } from "../lib/domain";
import { profileError } from "../lib/validate";
import { Sheet } from "./Sheet";

export function Profile({value,change,close,save,demo,error}:{
  value:Data;change:(p:Data)=>void;close:()=>void;save:(p:Data)=>void;demo:()=>void;error:string
}) {
  const [problem,setProblem] = useState("");
  const [undo,setUndo] = useState<Course>();
  function update(part:Partial<Data>) {
    change({...value,...part});
    setProblem("");
  }
  function edit(index:number,part:Partial<Course>) {
    update({courses:value.courses.map((c,i)=>i===index?{...c,...part}:c)});
  }
  return <Sheet title="Lớp của tôi" close={close}>
    <p className="intro">Thêm lớp để Radar lọc đúng thông báo và hạn nộp của bạn.</p>
    <form onSubmit={e=>{
      e.preventDefault();
      const data={...value,cohort:value.cohort.trim(),faculty:value.faculty.trim(),
        courses:value.courses.map(c=>({...c,name:c.name.trim(),code:c.code.trim()}))};
      const message=profileError(data);
      if(message) setProblem(message); else save(data);
    }}>
      <div className="profileGrid">
        <label>Khóa<input required placeholder="K69" list="cohorts" value={value.cohort} onChange={e=>update({cohort:e.target.value})}/></label>
        <datalist id="cohorts">{["K66","K67","K68","K69","K70","K71"].map(k=><option key={k}>{k}</option>)}</datalist>
        <label>Khoa<input required placeholder="Tên khoa hoặc trường" value={value.faculty} onChange={e=>update({faculty:e.target.value})}/></label>
        <label>Học kỳ<input required value={value.term} onChange={e=>update({term:e.target.value})}/></label>
      </div>
      <div className="courses">
        <h3>Học phần đang học</h3>
        {value.courses.map((course,i)=><div className="courseGrid" key={i}>
          <label>Học phần<input required list="subjects" placeholder="Đồ án 2" value={course.name} onChange={e=>edit(i,{name:e.target.value})}/></label>
          <label>Mã lớp<input required inputMode="numeric" placeholder="162345" value={course.section} onChange={e=>edit(i,{section:e.target.value.trim()})}/></label>
          <label>Mã HP<input placeholder="Nếu có" value={course.code} onChange={e=>edit(i,{code:e.target.value})}/></label>
          {value.courses.length>1 && <button type="button" title={"Bỏ lớp "+(i+1)} aria-label={"Bỏ lớp "+(i+1)} className="square plain" onClick={()=>{
            setUndo(course);update({courses:value.courses.filter((_,j)=>i!==j)});
          }}><Trash2/></button>}
        </div>)}
        <datalist id="subjects">{["Đồ án 1","Đồ án 2","Thực tập kỹ thuật"].map(x=><option key={x}>{x}</option>)}</datalist>
        <div className="row">
          <button type="button" className="plain accent" onClick={()=>update({courses:[...value.courses,blankCourse]})}><Plus/>Thêm học phần</button>
          {undo && <button type="button" className="plain" onClick={()=>{update({courses:[...value.courses,undo]});setUndo(undefined);}}><Undo2/>Hoàn tác</button>}
        </div>
      </div>
      {(problem || error) && <p role="alert">{problem || error}</p>}
      <div className="row actions">
        <button type="button" className="plain" onClick={demo}><FlaskConical/>Dùng hồ sơ mẫu</button>
        <button className="primary"><Check/>Lưu hồ sơ</button>
      </div>
    </form>
  </Sheet>;
}
